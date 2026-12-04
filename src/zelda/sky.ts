import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { SeasonState } from './season';

export type ShadowResolution = 1024 | 2048 | 4096;

export interface TimeOfDayState {
  hours: number;
  sunDirection: THREE.Vector3;
  sunColor: THREE.Color;
  skyTintColor: THREE.Color;
  fogColor: THREE.Color;
  fogDensity: number;
  nightFactor: number;
  sunsetFactor: number;
  sunElevationDeg: number;
  recommendedExposure: number;
}

/**
 * 塞尔达开放世界天空、3D 卡通积云团、日月星野与昼夜空气透视系统
 */
export class TimeOfDaySystem {
  public readonly skyDome: THREE.Mesh;
  public readonly cloudRing: THREE.Group;
  public readonly sunLight: THREE.DirectionalLight;
  public readonly moonLight: THREE.DirectionalLight;
  public readonly hemiLight: THREE.HemisphereLight;
  public readonly fog: THREE.FogExp2;
  public readonly starField: THREE.Points;

  private readonly cloudLightMat: THREE.MeshToonMaterial;
  private readonly cloudColor = new THREE.Color('#ffffff');

  private fogDensityScale = 1.0;
  private rainFactor = 0.0;
  private shadowSpan = 270;
  private currentShadowSize: ShadowResolution = 2048;

  private readonly seasonFogTint = new THREE.Color('#bcdff5');
  private seasonFogMix = 0.0;
  private seasonSkyWarmth = 0.0;
  private seasonWinter = 0.0;

  private readonly domeUniforms = {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(-0.7, 0.35, 0.6).normalize() },
    uNightFactor: { value: 0 },
    uSunsetFactor: { value: 0 },
    uRainFactor: { value: 0 },
    uSkyWarmth: { value: 0 },
    uWinterFactor: { value: 0 },
  };

  private readonly state: TimeOfDayState = {
    hours: 16.5,
    sunDirection: new THREE.Vector3(-0.76, 0.26, 0.59).normalize(),
    sunColor: new THREE.Color('#fff0d2'),
    skyTintColor: new THREE.Color('#7fc6f5'),
    fogColor: new THREE.Color('#bcdff5'),
    fogDensity: 0.00085,
    nightFactor: 0,
    sunsetFactor: 0.4,
    sunElevationDeg: 15,
    recommendedExposure: 1.0,
  };

  constructor(_renderer: THREE.WebGLRenderer, private readonly scene: THREE.Scene) {
    this.scene.environment = null;

    this.skyDome = this.createSkyDome();
    this.skyDome.layers.set(1);
    this.scene.add(this.skyDome);

    const cloudGrad = new THREE.DataTexture(new Uint8Array([178, 255]), 2, 1, THREE.RedFormat);
    cloudGrad.minFilter = THREE.NearestFilter;
    cloudGrad.magFilter = THREE.NearestFilter;
    cloudGrad.generateMipmaps = false;
    cloudGrad.needsUpdate = true;

    this.cloudLightMat = new THREE.MeshToonMaterial({
      color: '#ffffff',
      gradientMap: cloudGrad,
      emissive: new THREE.Color('#d8e6f8'),
      emissiveIntensity: 0.22,
      transparent: true,
      opacity: 0.96,
      fog: false,
    });
    this.cloudRing = this.createCartoonClouds();
    this.scene.add(this.cloudRing);

    this.starField = this.createStarField();
    this.starField.layers.set(1);
    this.scene.add(this.starField);

    // 主太阳平行光（斜向清晰阴影）
    this.sunLight = new THREE.DirectionalLight('#fff4dc', 2.4);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.setShadowCoverage(270, 15, -10);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 920;
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.04;
    this.sunLight.shadow.radius = 2.0;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // 夜晚宝石蓝月光补光
    this.moonLight = new THREE.DirectionalLight('#76a4eb', 0.0);
    this.moonLight.position.set(-140, 150, 110);
    this.scene.add(this.moonLight);

    // 半球天光（带清透冷青影调）
    this.hemiLight = new THREE.HemisphereLight('#9fd0ff', '#6f8a4f', 0.88);
    this.scene.add(this.hemiLight);

    this.fog = new THREE.FogExp2('#bcdff5', 0.00085);
    this.scene.fog = this.fog;
    this.scene.background = this.fog.color.clone();

    this.update(16.5, true);
  }

  private createSkyDome(): THREE.Mesh {
    const geo = new THREE.SphereGeometry(2600, 40, 28);
    const mat = new THREE.ShaderMaterial({
      uniforms: this.domeUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform float uNightFactor;
        uniform float uSunsetFactor;
        uniform float uRainFactor;
        uniform float uSkyWarmth;
        uniform float uWinterFactor;
        varying vec3 vDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(127.1, 311.7));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        void main() {
          vec3 dir = normalize(vDir);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 sunDir = normalize(uSunDir);
          float sunDot = max(dot(dir, sunDir), 0.0);

          // 1. 高饱和海拉鲁青蓝晴空
          vec3 dayZenith = vec3(0.184, 0.561, 0.910);   // #2f8fe8
          vec3 dayMid = vec3(0.37, 0.75, 0.96);
          vec3 dayHorizon = vec3(0.749, 0.902, 0.984);  // #bfe6fb
          vec3 daySky = mix(dayHorizon, mix(dayMid, dayZenith, smoothstep(0.14, 0.72, h)), smoothstep(0.0, 0.25, h));

          // 2. 暖琥珀桃粉黄昏晚霞
          vec3 sunsetZenith = vec3(0.20, 0.36, 0.66);
          vec3 sunsetMid = vec3(0.88, 0.54, 0.44);
          vec3 sunsetHorizon = vec3(0.99, 0.68, 0.42);
          vec3 sunsetSky = mix(sunsetHorizon, mix(sunsetMid, sunsetZenith, smoothstep(0.14, 0.68, h)), smoothstep(0.0, 0.26, h));
          sunsetSky += vec3(1.0, 0.62, 0.32) * pow(sunDot, 10.0) * 0.38;

          // 3. 通透宝石蓝调夜空
          vec3 nightZenith = vec3(0.059, 0.129, 0.278);  // #0f2147
          vec3 nightMid = vec3(0.11, 0.22, 0.44);
          vec3 nightHorizon = vec3(0.169, 0.310, 0.525); // #2b4f86
          vec3 nightSky = mix(nightHorizon, mix(nightMid, nightZenith, smoothstep(0.18, 0.72, h)), smoothstep(0.0, 0.24, h));

          vec3 col = mix(daySky, sunsetSky, uSunsetFactor * 0.92);
          // 四季微调（秋染暖金地平、冬呈冷冽冰蓝）
          vec3 autumnHor = vec3(0.95, 0.84, 0.68);
          vec3 winterHor = vec3(0.84, 0.92, 0.99);
          float hBand = 1.0 - smoothstep(0.0, 0.36, h);
          col = mix(col, autumnHor, max(0.0, uSkyWarmth) * hBand * (1.0 - uNightFactor) * 0.45);
          col = mix(col, winterHor, uWinterFactor * hBand * (1.0 - uNightFactor) * 0.45);
          col = mix(col, nightSky, uNightFactor);

          // 极淡高空手绘卷云纹（主云体由 3D 卡通积云团担当）
          if (dir.y > 0.08) {
            vec2 cuv = dir.xz / (dir.y + 0.35) * 1.4 + vec2(uTime * 0.004, 0.0);
            float wisp = smoothstep(0.56, 0.74, noise(cuv) * 0.65 + noise(cuv * 2.3) * 0.35);
            float fade = smoothstep(0.08, 0.28, dir.y);
            vec3 wispCol = mix(vec3(0.96, 0.98, 1.0), vec3(1.0, 0.80, 0.64), uSunsetFactor);
            wispCol = mix(wispCol, vec3(0.24, 0.38, 0.60), uNightFactor);
            col = mix(col, wispCol, wisp * fade * mix(0.28, 0.14, uNightFactor));
          }

          // 太阳圆盘 + 柔光晕
          float sunDisc = smoothstep(0.9978, 0.9990, sunDot);
          float sunHalo = pow(sunDot, 22.0) * 0.22;
          vec3 sunGlowCol = mix(vec3(1.0, 0.97, 0.86), vec3(1.0, 0.68, 0.35), uSunsetFactor);
          col += sunGlowCol * (sunDisc * 0.95 + sunHalo) * (1.0 - uNightFactor) * (1.0 - uRainFactor * 0.85);

          // 夜间清澄月亮圆盘
          vec3 moonDir = normalize(vec3(-0.46, 0.45, 0.76));
          float moonDot = max(dot(dir, moonDir), 0.0);
          float moonDisc = smoothstep(0.9984, 0.9992, moonDot);
          float moonHalo = pow(moonDot, 45.0) * 0.22;
          col += vec3(0.84, 0.92, 1.0) * (moonDisc * 0.9 + moonHalo) * uNightFactor * (1.0 - uRainFactor * 0.7);

          if (uRainFactor > 0.01) {
            vec3 rainDay = mix(vec3(0.48, 0.56, 0.65), vec3(0.30, 0.38, 0.48), pow(h, 0.6));
            vec3 rainNight = vec3(0.10, 0.16, 0.27);
            col = mix(col, mix(rainDay, rainNight, uNightFactor), uRainFactor * 0.82);
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = -3;
    return mesh;
  }

  /** 创建 14 团巨大蓬松的 3D 卡通积云（非噪点贴图云） */
  private createCartoonClouds(): THREE.Group {
    const group = new THREE.Group();
    const clusterCount = 14;

    for (let c = 0; c < clusterCount; c++) {
      const puffCount = 6 + (c % 5);
      const puffs: THREE.BufferGeometry[] = [];
      for (let p = 0; p < puffCount; p++) {
        const g = new THREE.IcosahedronGeometry(1.0, 2);
        const rx = 42 + ((c * 17 + p * 31) % 68);
        const ry = rx * (0.56 + ((p * 7) % 3) * 0.10);
        const rz = rx * (0.72 + ((c + p) % 3) * 0.12);
        g.scale(rx, ry, rz);
        const ox = (p - (puffCount - 1) * 0.5) * 44 + Math.sin(c + p * 1.7) * 18;
        const oy = ((p % 2 === 0 ? 1 : -1) * 12) + (p === Math.floor(puffCount / 2) ? 24 : 0);
        const oz = Math.cos(c * 2.1 + p * 1.3) * 28;
        g.translate(ox, oy, oz);
        puffs.push(g);
      }
      const merged = mergeGeometries(puffs, false)!;
      const cloudMesh = new THREE.Mesh(merged, this.cloudLightMat);
      cloudMesh.layers.set(1);

      const angle = (c / clusterCount) * Math.PI * 2 + (c % 3) * 0.11;
      const radius = 920 + (c % 4) * 180;
      const height = 225 + (c % 5) * 36;
      cloudMesh.position.set(60 + Math.cos(angle) * radius, height, -10 + Math.sin(angle) * radius);
      cloudMesh.rotation.y = -angle + Math.PI * 0.5;
      group.add(cloudMesh);
    }

    return group;
  }

  private createStarField(): THREE.Points {
    const count = 480;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = ((i * 73.13) % 1 + 1) % 1;
      const v = ((i * 191.37) % 1 + 1) % 1;
      const theta = u * Math.PI * 2;
      const phi = Math.acos(0.18 + v * 0.82);
      const r = 1850;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: '#dceeff',
      size: 2.6,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: false,
    });
    const pts = new THREE.Points(geo, mat);
    pts.renderOrder = -2;
    return pts;
  }

  public setShadowMapSize(size: ShadowResolution): void {
    if (this.currentShadowSize === size) return;
    this.currentShadowSize = size;
    if (this.sunLight.shadow.map) {
      this.sunLight.shadow.map.dispose();
      this.sunLight.shadow.map = null;
    }
    this.sunLight.shadow.mapSize.set(size, size);
    this.sunLight.shadow.needsUpdate = true;
  }

  public getShadowMapSize(): ShadowResolution {
    return this.currentShadowSize;
  }

  public setShadowCoverage(halfSpan: number, centerX = 0, centerZ = 0): void {
    this.shadowSpan = halfSpan;
    this.sunLight.shadow.camera.left = -halfSpan;
    this.sunLight.shadow.camera.right = halfSpan;
    this.sunLight.shadow.camera.top = halfSpan;
    this.sunLight.shadow.camera.bottom = -halfSpan;
    this.sunLight.shadow.camera.updateProjectionMatrix();
    this.sunLight.target.position.set(centerX, 0, centerZ);
    this.sunLight.target.updateMatrixWorld();
  }

  public setFogDensityScale(scale: number): void {
    this.fogDensityScale = THREE.MathUtils.clamp(scale, 0, 2.2);
    this.updateFogDensity();
  }

  public setRainFactor(factor: number): void {
    this.rainFactor = THREE.MathUtils.clamp(factor, 0, 1);
    this.domeUniforms.uRainFactor.value = this.rainFactor;
    this.updateFogDensity();
  }

  public setSeason(season: SeasonState): void {
    this.seasonFogTint.copy(season.fogTint);
    this.seasonFogMix = season.fogTintMix;
    this.seasonSkyWarmth = season.skyWarmth;
    this.seasonWinter = season.weights.winter;
    this.domeUniforms.uSkyWarmth.value = this.seasonSkyWarmth;
    this.domeUniforms.uWinterFactor.value = this.seasonWinter;
  }

  public getState(): TimeOfDayState {
    return this.state;
  }

  private computeSunElevationDeg(hours: number): number {
    if (hours < 5.2) return -14;
    if (hours < 6.5) {
      const t = (hours - 5.2) / 1.3;
      return THREE.MathUtils.lerp(-8, 8, t * t * (3 - 2 * t));
    }
    if (hours <= 12.0) {
      const t = (hours - 6.5) / 5.5;
      return 8 + Math.sin(t * Math.PI * 0.5) * 34;
    }
    if (hours <= 16.5) {
      const t = (hours - 12.0) / 4.5;
      return THREE.MathUtils.lerp(42, 15, Math.pow(t, 1.06));
    }
    if (hours <= 19.25) {
      const t = (hours - 16.5) / 2.75;
      return THREE.MathUtils.lerp(15.0, 1.2, Math.pow(t, 0.92));
    }
    if (hours <= 20.3) {
      const t = (hours - 19.25) / 1.05;
      return THREE.MathUtils.lerp(1.2, -12.0, t * t * (3 - 2 * t));
    }
    return -14;
  }

  private updateFogDensity(): void {
    const base = THREE.MathUtils.lerp(0.00085, 0.00095, this.state.nightFactor);
    const sunsetHaze = this.state.sunsetFactor * 0.00022;
    const rainHaze = this.rainFactor * 0.0008;
    const d = (base + sunsetHaze + rainHaze) * this.fogDensityScale;
    this.fog.density = d;
    this.state.fogDensity = d;
  }

  public update(hoursRaw: number, _forcePmrem = false, elapsedSec = 0): TimeOfDayState {
    const hours = ((hoursRaw % 24) + 24) % 24;
    this.state.hours = hours;

    const sunElevDeg = this.computeSunElevationDeg(hours);
    const sunElevRad = THREE.MathUtils.degToRad(sunElevDeg);
    this.state.sunElevationDeg = sunElevDeg;

    let azimuthDeg = -34;
    if (hours <= 12.0) {
      azimuthDeg = THREE.MathUtils.lerp(78, -34, THREE.MathUtils.clamp((hours - 5.5) / 6.5, 0, 1));
    } else if (hours <= 16.5) {
      azimuthDeg = THREE.MathUtils.lerp(-34, -58, THREE.MathUtils.clamp((hours - 12.0) / 4.5, 0, 1));
    } else {
      azimuthDeg = THREE.MathUtils.lerp(-58, -94, THREE.MathUtils.clamp((hours - 16.5) / 3.0, 0, 1));
    }
    const azimuthRad = THREE.MathUtils.degToRad(azimuthDeg);

    const cosE = Math.cos(sunElevRad);
    this.state.sunDirection
      .set(Math.sin(azimuthRad) * cosE, Math.sin(sunElevRad), Math.cos(azimuthRad) * cosE)
      .normalize();

    const nightFactor = 1.0 - THREE.MathUtils.smoothstep(sunElevDeg, -7.0, 2.5);
    const lowSunBand =
      THREE.MathUtils.smoothstep(sunElevDeg, -2.0, 4.5) *
      (1.0 - THREE.MathUtils.smoothstep(sunElevDeg, 10.5, 22.0));
    this.state.nightFactor = nightFactor;
    this.state.sunsetFactor = lowSunBand;

    this.domeUniforms.uTime.value = elapsedSec;
    this.domeUniforms.uSunDir.value.copy(this.state.sunDirection);
    this.domeUniforms.uNightFactor.value = nightFactor;
    this.domeUniforms.uSunsetFactor.value = lowSunBand;

    // 缓慢旋转 3D 卡通积云环并随昼夜着桃金/通透月蓝（告别夜间黑云团）
    this.cloudRing.rotation.y = elapsedSec * 0.0028;
    this.cloudColor
      .set('#f8fbff')
      .lerp(new THREE.Color('#ffd3a8'), lowSunBand * 0.85)
      .lerp(new THREE.Color('#3b6098'), nightFactor);
    if (this.rainFactor > 0.01) {
      this.cloudColor.lerp(new THREE.Color('#7f92a8'), this.rainFactor * 0.65);
    }
    this.cloudLightMat.color.copy(this.cloudColor);
    this.cloudLightMat.emissive.copy(this.cloudColor).multiplyScalar(THREE.MathUtils.lerp(0.65, 0.95, nightFactor));
    this.cloudLightMat.emissiveIntensity = THREE.MathUtils.lerp(0.32, 0.45, nightFactor);
    this.cloudLightMat.opacity = THREE.MathUtils.lerp(0.96, 0.34, nightFactor);

    // Neutral 色调映射下的曝光值
    this.state.recommendedExposure = THREE.MathUtils.lerp(1.0, 1.1, nightFactor);

    const warmWhite = new THREE.Color('#fff4dc');
    const amberGold = new THREE.Color('#ffa858');
    const sunsetCrimson = new THREE.Color('#ff6a3d');
    const sunColor = new THREE.Color();
    if (sunElevDeg >= 9.5) {
      const t = 1.0 - THREE.MathUtils.clamp((sunElevDeg - 9.5) / 11.5, 0, 1);
      sunColor.copy(warmWhite).lerp(amberGold, t);
    } else {
      const t = 1.0 - THREE.MathUtils.clamp((sunElevDeg - 1.8) / 7.7, 0, 1);
      sunColor.copy(amberGold).lerp(sunsetCrimson, t);
    }
    this.state.sunColor.copy(sunColor);
    this.sunLight.color.copy(sunColor);

    const noonFog = new THREE.Color('#bcdff5');
    const sunsetFog = new THREE.Color('#e7a77a');
    const nightFog = new THREE.Color('#1e3762');
    const rainFogDay = new THREE.Color('#7b90a6');
    const rainFogNight = new THREE.Color('#192840');

    const fogColor = noonFog.clone().lerp(sunsetFog, lowSunBand * 0.92);
    if (this.seasonFogMix > 0.005) {
      fogColor.lerp(this.seasonFogTint, this.seasonFogMix * (1.0 - lowSunBand * 0.55));
    }
    fogColor.lerp(nightFog, nightFactor);
    if (this.rainFactor > 0.01) {
      fogColor.lerp(rainFogDay.clone().lerp(rainFogNight, nightFactor), this.rainFactor * 0.78);
    }
    this.state.fogColor.copy(fogColor);
    this.fog.color.copy(fogColor);
    if (this.scene.background instanceof THREE.Color) {
      this.scene.background.copy(fogColor);
    } else {
      this.scene.background = fogColor.clone();
    }
    this.updateFogDensity();

    const sunDist = Math.max(360, this.shadowSpan * 1.95);
    if (nightFactor < 0.92) {
      const targetPos = this.sunLight.target.position;
      this.sunLight.position.copy(this.state.sunDirection).multiplyScalar(sunDist).add(targetPos);
      const minShadowY = Math.sin(THREE.MathUtils.degToRad(4.5)) * sunDist;
      if (this.sunLight.position.y < minShadowY) this.sunLight.position.y = minShadowY;
      const baseInt = THREE.MathUtils.lerp(2.45, 2.55, lowSunBand) * (1.0 - this.rainFactor * 0.48);
      this.sunLight.intensity = baseInt * (1.0 - nightFactor);
      this.sunLight.castShadow = true;
    } else {
      this.sunLight.position.set(-140, 165, 110);
      this.sunLight.color.set('#7da8e6');
      this.sunLight.intensity = 0.46;
      this.sunLight.castShadow = true;
    }

    this.moonLight.intensity = nightFactor * 0.56;

    const hemiSkyDay = new THREE.Color('#9fd0ff');
    const hemiSkySunset = new THREE.Color('#eab08a');
    const hemiSkyNight = new THREE.Color('#4d78ba');
    const hemiGroundDay = new THREE.Color('#6f8a4f');
    const hemiGroundSunset = new THREE.Color('#6a4e42');
    const hemiGroundNight = new THREE.Color('#283a58');

    const skyTint = hemiSkyDay.clone().lerp(hemiSkySunset, lowSunBand * 0.8).lerp(hemiSkyNight, nightFactor);
    this.state.skyTintColor.copy(skyTint);
    this.hemiLight.color.copy(skyTint);
    this.hemiLight.groundColor
      .copy(hemiGroundDay)
      .lerp(hemiGroundSunset, lowSunBand * 0.72)
      .lerp(hemiGroundNight, nightFactor);
    this.hemiLight.intensity = THREE.MathUtils.lerp(0.88, 0.56, nightFactor);

    const starMat = this.starField.material as THREE.PointsMaterial;
    starMat.opacity = THREE.MathUtils.smoothstep(nightFactor, 0.4, 0.95) * 0.8;

    return this.state;
  }

  public dispose(): void {
    this.cloudLightMat.dispose();
  }
}
