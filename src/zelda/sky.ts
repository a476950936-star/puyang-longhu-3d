import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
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

interface DriftCloudItem {
  mesh: THREE.Mesh;
  baseX: number;
  baseY: number;
  baseZ: number;
  speedX: number;
  phase: number;
}

/**
 * 宫崎骏夏日湛蓝晴空、蓬松立体白云团、日月星野与高通透昼夜大气系统
 */
export class TimeOfDaySystem {
  public readonly skyDome: THREE.Mesh;
  public readonly cloudRing: THREE.Group;
  public readonly sunLight: THREE.DirectionalLight;
  public readonly moonLight: THREE.DirectionalLight;
  public readonly hemiLight: THREE.HemisphereLight;
  public readonly fog: THREE.FogExp2;
  public readonly starField: THREE.Points;

  private readonly cloudShaderMat: THREE.ShaderMaterial;
  private readonly driftClouds: DriftCloudItem[] = [];
  private readonly pmremGen: THREE.PMREMGenerator;
  private readonly envDayRT: THREE.WebGLRenderTarget;
  private readonly envSunsetRT: THREE.WebGLRenderTarget;
  private readonly envNightRT: THREE.WebGLRenderTarget;
  private readonly starUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uPixelRatio: { value: 1 },
  };
  private readonly starShaderMat: THREE.ShaderMaterial;
  private readonly meteorMesh: THREE.Mesh;
  private readonly meteorMat: THREE.ShaderMaterial;
  private readonly meteorUniforms = {
    uProgress: { value: 0 },
  };
  private readonly meteorStart = new THREE.Vector3();
  private readonly meteorEnd = new THREE.Vector3();
  private meteorCooldown = 2.2;
  private meteorActive = false;
  private meteorElapsed = 0;
  private meteorSide = 1;
  private lastElapsedSec = -1;
  private readonly tmpCamFwd = new THREE.Vector3();
  private readonly tmpCamRight = new THREE.Vector3();
  private readonly tmpCamUp = new THREE.Vector3();
  private readonly tmpHead = new THREE.Vector3();
  private readonly tmpTail = new THREE.Vector3();
  private readonly tmpMid = new THREE.Vector3();
  private readonly tmpAxisX = new THREE.Vector3();
  private readonly tmpAxisY = new THREE.Vector3();
  private readonly tmpAxisZ = new THREE.Vector3();
  private readonly tmpBasisMat = new THREE.Matrix4();

  private fogDensityScale = 1.0;
  private rainFactor = 0.0;
  private shadowSpan = 270;
  private currentShadowSize: ShadowResolution = 2048;

  private readonly seasonFogTint = new THREE.Color('#a6dcff');
  private seasonFogMix = 0.0;
  private seasonSkyWarmth = 0.0;
  private seasonWinter = 0.0;

  private readonly domeUniforms = {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(-0.35, 0.65, 0.68).normalize() },
    uNightFactor: { value: 0 },
    uSunsetFactor: { value: 0 },
    uRainFactor: { value: 0 },
    uSkyWarmth: { value: 0 },
    uWinterFactor: { value: 0 },
  };

  private readonly cloudUniforms = {
    uSunDir: { value: new THREE.Vector3(-0.35, 0.65, 0.68).normalize() },
    uNightFactor: { value: 0 },
    uSunsetFactor: { value: 0 },
    uRainFactor: { value: 0 },
  };

  private readonly state: TimeOfDayState = {
    hours: 10.0,
    sunDirection: new THREE.Vector3(0.32, 0.62, 0.71).normalize(),
    sunColor: new THREE.Color('#fff5e0'),
    skyTintColor: new THREE.Color('#6ec0ff'),
    fogColor: new THREE.Color('#a6dcff'),
    fogDensity: 0.00038,
    nightFactor: 0,
    sunsetFactor: 0,
    sunElevationDeg: 38,
    recommendedExposure: 1.0,
  };

  constructor(private readonly renderer: THREE.WebGLRenderer, private readonly scene: THREE.Scene) {
    this.pmremGen = new THREE.PMREMGenerator(renderer);
    this.pmremGen.compileCubemapShader();
    this.envDayRT = this.bakeSkyEnvironment('#1f73eb', '#65bcfa', '#d8f0ff', '#87a86a', '#fffbe6');
    this.envSunsetRT = this.bakeSkyEnvironment('#2c4d84', '#ef8f64', '#ffc796', '#72564a', '#ffd29e');
    this.envNightRT = this.bakeSkyEnvironment('#0a1632', '#173262', '#264980', '#182438', '#90b8f0');
    this.scene.environment = this.envDayRT.texture;
    this.scene.environmentIntensity = 0.82;

    this.skyDome = this.createSkyDome();
    this.skyDome.layers.set(1);
    this.scene.add(this.skyDome);

    this.cloudShaderMat = this.createCloudShaderMaterial();
    this.cloudRing = this.createCartoonClouds();
    this.scene.add(this.cloudRing);

    const stars = this.createStarField();
    this.starField = stars.points;
    this.starShaderMat = stars.mat;
    this.starField.layers.set(1);
    this.scene.add(this.starField);

    const meteor = this.createMeteorStreak();
    this.meteorMesh = meteor.mesh;
    this.meteorMat = meteor.mat;
    this.meteorMesh.layers.set(1);
    this.scene.add(this.meteorMesh);

    // 主太阳平行光（低角度暖金斜阳 + 清晰柔和斑驳长影）
    this.sunLight = new THREE.DirectionalLight('#ffefd0', 2.72);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.setShadowCoverage(270, 15, -10);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 920;
    this.sunLight.shadow.bias = -0.00035;
    this.sunLight.shadow.normalBias = 0.036;
    this.sunLight.shadow.radius = 2.4;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // 夜晚宝石蓝月光补光
    this.moonLight = new THREE.DirectionalLight('#76a4eb', 0.0);
    this.moonLight.position.set(-140, 150, 110);
    this.scene.add(this.moonLight);

    // 半球天光（清透蔚蓝天顶 + 干净冷靛蓝阴影补光，塑造电影级暖阳冷影层次）
    this.hemiLight = new THREE.HemisphereLight('#7ebaf8', '#485b74', 0.78);
    this.scene.add(this.hemiLight);

    this.fog = new THREE.FogExp2('#a6dcff', 0.00038);
    this.scene.fog = this.fog;
    this.scene.background = this.fog.color.clone();

    this.update(15.75, true);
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

          // 1. 宫崎骏夏日高通透湛蓝渐变晴空
          vec3 dayZenith  = vec3(0.118, 0.435, 0.910); // #1E6FE8 深钴蓝
          vec3 dayMid     = vec3(0.302, 0.659, 0.961); // #4DA8F5 清澈天蓝
          vec3 dayHorizon = vec3(0.710, 0.910, 0.996); // #B5E8FE 微淡天青
          vec3 daySky = mix(dayHorizon, mix(dayMid, dayZenith, smoothstep(0.10, 0.62, h)), smoothstep(0.0, 0.22, h));

          // 2. 暖琥珀桃粉黄昏晚霞
          vec3 sunsetZenith = vec3(0.18, 0.36, 0.68);
          vec3 sunsetMid = vec3(0.90, 0.56, 0.44);
          vec3 sunsetHorizon = vec3(0.99, 0.70, 0.45);
          vec3 sunsetSky = mix(sunsetHorizon, mix(sunsetMid, sunsetZenith, smoothstep(0.12, 0.66, h)), smoothstep(0.0, 0.24, h));
          sunsetSky += vec3(1.0, 0.62, 0.32) * pow(sunDot, 10.0) * 0.36;

          // 3. 通透深邃宝石蓝调夜空（兼顾低空繁星与银河层次）
          vec3 nightZenith = vec3(0.038, 0.088, 0.215);
          vec3 nightMid = vec3(0.068, 0.148, 0.325);
          vec3 nightHorizon = vec3(0.115, 0.225, 0.425);
          vec3 nightSky = mix(nightHorizon, mix(nightMid, nightZenith, smoothstep(0.14, 0.68, h)), smoothstep(0.0, 0.22, h));

          vec3 col = mix(daySky, sunsetSky, uSunsetFactor * 0.90);
          vec3 autumnHor = vec3(0.94, 0.85, 0.70);
          vec3 winterHor = vec3(0.82, 0.92, 0.99);
          float hBand = 1.0 - smoothstep(0.0, 0.30, h);
          col = mix(col, autumnHor, max(0.0, uSkyWarmth) * hBand * (1.0 - uNightFactor) * 0.36);
          col = mix(col, winterHor, uWinterFactor * hBand * (1.0 - uNightFactor) * 0.36);
          col = mix(col, nightSky, uNightFactor);

          // 轻薄丝絮高云纹（主视觉由蓬松 3D 大白云承担）
          if (dir.y > 0.10) {
            vec2 cuv = dir.xz / (dir.y + 0.38) * 1.35 + vec2(uTime * 0.004, 0.0);
            float wisp = smoothstep(0.60, 0.78, noise(cuv) * 0.65 + noise(cuv * 2.3) * 0.35);
            float fade = smoothstep(0.10, 0.30, dir.y);
            vec3 wispCol = mix(vec3(0.98, 0.99, 1.0), vec3(1.0, 0.82, 0.66), uSunsetFactor);
            wispCol = mix(wispCol, vec3(0.24, 0.38, 0.60), uNightFactor);
            col = mix(col, wispCol, wisp * fade * mix(0.22, 0.12, uNightFactor));
          }

          // 太阳圆盘 + 柔光晕
          float sunDisc = smoothstep(0.9978, 0.9990, sunDot);
          float sunHalo = pow(sunDot, 22.0) * 0.20;
          vec3 sunGlowCol = mix(vec3(1.0, 0.97, 0.86), vec3(1.0, 0.68, 0.35), uSunsetFactor);
          col += sunGlowCol * (sunDisc * 0.95 + sunHalo) * (1.0 - uNightFactor) * (1.0 - uRainFactor * 0.85);

          // 夜间清澄月亮圆盘
          vec3 moonDir = normalize(vec3(-0.46, 0.45, 0.76));
          float moonDot = max(dot(dir, moonDir), 0.0);
          float moonDisc = smoothstep(0.9984, 0.9992, moonDot);
          float moonHalo = pow(moonDot, 45.0) * 0.22;
          col += vec3(0.84, 0.92, 1.0) * (moonDisc * 0.9 + moonHalo) * uNightFactor * (1.0 - uRainFactor * 0.7);

          if (uRainFactor > 0.01) {
            vec3 rainDay = mix(vec3(0.50, 0.58, 0.68), vec3(0.32, 0.40, 0.52), pow(h, 0.6));
            vec3 rainNight = vec3(0.10, 0.16, 0.27);
            col = mix(col, mix(rainDay, rainNight, uNightFactor), uRainFactor * 0.80);
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = -3;
    return mesh;
  }

  /** 预烘焙轻量化天空半球 PBR 环境反射贴图（白昼 / 晚霞 / 夜空） */
  private bakeSkyEnvironment(
    zenithHex: string,
    midHex: string,
    horizonHex: string,
    groundHex: string,
    sunGlowHex: string
  ): THREE.WebGLRenderTarget {
    const tmpScene = new THREE.Scene();
    const sphereGeo = new THREE.SphereGeometry(20, 24, 16);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {
        uZenith: { value: new THREE.Color(zenithHex) },
        uMid: { value: new THREE.Color(midHex) },
        uHorizon: { value: new THREE.Color(horizonHex) },
        uGround: { value: new THREE.Color(groundHex) },
        uSunGlow: { value: new THREE.Color(sunGlowHex) },
      },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uZenith;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uGround;
        uniform vec3 uSunGlow;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0.0, 1.0);
          vec3 sky = mix(uHorizon, mix(uMid, uZenith, smoothstep(0.12, 0.72, h)), smoothstep(0.0, 0.24, h));
          float gT = smoothstep(-0.02, -0.35, d.y);
          vec3 col = mix(sky, uGround, gT);
          float sunHighlight = pow(max(dot(d, normalize(vec3(-0.35, 0.58, 0.68))), 0.0), 10.0);
          col += uSunGlow * sunHighlight * 0.75;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const sphere = new THREE.Mesh(sphereGeo, mat);
    tmpScene.add(sphere);
    const rt = this.pmremGen.fromScene(tmpScene, 0.04);
    sphereGeo.dispose();
    mat.dispose();
    return rt;
  }

  /** 蓬松柔光积云着色器：平滑渐变受光面 + Fresnel 边缘柔化羽化 + 逆光银边 */
  private createCloudShaderMaterial(): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      uniforms: this.cloudUniforms,
      transparent: true,
      depthWrite: false,
      fog: false,
      vertexShader: /* glsl */ `
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uSunDir;
        uniform float uNightFactor;
        uniform float uSunsetFactor;
        uniform float uRainFactor;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;

        void main() {
          vec3 n = normalize(vWorldNormal);
          vec3 l = normalize(uSunDir);
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float ndl = dot(n, l) * 0.5 + 0.5;
          float upMask = smoothstep(-0.32, 0.65, n.y);
          float lit = smoothstep(0.22, 0.82, ndl * 0.58 + upMask * 0.42);

          vec3 dayLit = vec3(1.00, 0.992, 0.976);
          vec3 dayShadow = vec3(0.66, 0.80, 0.96);

          vec3 sunsetLit = vec3(1.00, 0.88, 0.74);
          vec3 sunsetShadow = vec3(0.64, 0.54, 0.72);

          vec3 nightLit = vec3(0.28, 0.42, 0.68);
          vec3 nightShadow = vec3(0.14, 0.23, 0.42);

          vec3 litCol = mix(dayLit, sunsetLit, uSunsetFactor * 0.85);
          vec3 shadCol = mix(dayShadow, sunsetShadow, uSunsetFactor * 0.85);
          litCol = mix(litCol, nightLit, uNightFactor);
          shadCol = mix(shadCol, nightShadow, uNightFactor);

          vec3 col = mix(shadCol, litCol, lit);
          float ndv = abs(dot(n, viewDir));
          // 柔和轮廓羽化 + 太阳边缘银边光晕
          float silverRim = pow(max(dot(-viewDir, l), 0.0), 5.0) * (1.0 - ndv) * 0.30 * (1.0 - uNightFactor);
          col += litCol * silverRim;

          if (uRainFactor > 0.01) {
            vec3 rainCol = mix(vec3(0.58, 0.66, 0.76), vec3(0.76, 0.82, 0.90), lit);
            col = mix(col, rainCol, uRainFactor * 0.65);
          }

          float edgeSoft = smoothstep(0.06, 0.44, ndv);
          float alpha = mix(0.94, 0.38, uNightFactor) * edgeSoft;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
  }

  /** 生成高细分柔和蓬松立体白云（彻底告别多边形切面棱角） */
  private buildCumulusGeometry(seed: number, puffCount: number, scaleMult = 1.0): THREE.BufferGeometry {
    const puffs: THREE.BufferGeometry[] = [];
    for (let p = 0; p < puffCount; p++) {
      const raw = new THREE.IcosahedronGeometry(1.0, 3);
      const g = mergeVertices(raw, 1e-4);
      const isCenter = p === Math.floor(puffCount / 2);
      const rx = (34 + ((seed * 19 + p * 29) % 44)) * (isCenter ? 1.25 : 1.0) * scaleMult;
      const ry = rx * (isCenter ? 0.76 : 0.52 + ((p * 5) % 3) * 0.08);
      const rz = rx * (0.74 + ((seed + p) % 3) * 0.11);

      const pos = g.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const vz = pos.getZ(i);
        const billow = 1.0 + 0.08 * Math.sin(vx * 3.2 + seed) * Math.cos(vz * 2.8 + p);
        pos.setXYZ(i, vx * rx * billow, vy * ry * billow, vz * rz * billow);
      }

      const ox = (p - (puffCount - 1) * 0.5) * 34 * scaleMult + Math.sin(seed + p * 1.7) * 14 * scaleMult;
      const oy = (isCenter ? 20 : ((p % 2 === 0 ? 1 : -1) * 7)) * scaleMult;
      const oz = Math.cos(seed * 2.1 + p * 1.3) * 22 * scaleMult;
      g.translate(ox, oy, oz);

      const minFloor = -12 * scaleMult;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        if (y < minFloor) {
          pos.setY(i, minFloor + (y - minFloor) * 0.25);
        }
      }
      g.computeVertexNormals();
      puffs.push(g.index ? g.toNonIndexed() : g);
    }
    return mergeGeometries(puffs, false)!;
  }

  /** 创建 14 团环天大白云 + 6 团高空巡游主视觉立体白云 */
  private createCartoonClouds(): THREE.Group {
    const group = new THREE.Group();
    const clusterCount = 14;

    for (let c = 0; c < clusterCount; c++) {
      const puffCount = 6 + (c % 4);
      const merged = this.buildCumulusGeometry(c + 1, puffCount, 1.05);
      const cloudMesh = new THREE.Mesh(merged, this.cloudShaderMat);
      cloudMesh.layers.set(1);

      const angle = (c / clusterCount) * Math.PI * 2 + (c % 3) * 0.11;
      const radius = 840 + (c % 4) * 165;
      const height = 210 + (c % 5) * 32;
      cloudMesh.position.set(60 + Math.cos(angle) * radius, height, -10 + Math.sin(angle) * radius);
      cloudMesh.rotation.y = -angle + Math.PI * 0.5;
      group.add(cloudMesh);
    }

    // 6 朵天际线附近饱满主景大白云（东西缓飘，晴空最出片）
    const heroSpecs: Array<[number, number, number, number]> = [
      [-180, 178, -320, 0.85],
      [90, 194, -360, 0.96],
      [340, 185, -260, 0.88],
      [-240, 190, 220, 0.82],
      [140, 202, 270, 0.92],
      [420, 182, 85, 0.86],
    ];
    heroSpecs.forEach(([x, y, z, sc], idx) => {
      const geo = this.buildCumulusGeometry(idx + 31, 7, sc);
      const m = new THREE.Mesh(geo, this.cloudShaderMat);
      m.layers.set(1);
      m.position.set(x, y, z);
      m.rotation.y = idx * 0.65;
      group.add(m);
      this.driftClouds.push({
        mesh: m,
        baseX: x,
        baseY: y,
        baseZ: z,
        speedX: 2.2 + (idx % 3) * 0.65,
        phase: idx * 1.3,
      });
    });

    return group;
  }

  private createStarField(): { points: THREE.Points; mat: THREE.ShaderMaterial } {
    const count = 1550;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const speeds = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const starCols = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#b8dcff'),
      new THREE.Color('#ffe6b5'),
      new THREE.Color('#d8ceff'),
      new THREE.Color('#d8efff'),
    ];
    const tmpV = new THREE.Vector3();

    for (let i = 0; i < count; i++) {
      const u = ((i * 0.75487766) % 1 + 1) % 1;
      const v = ((i * 0.56984029 + (i % 7) * 0.13) % 1 + 1) % 1;
      const isMilkyBand = i >= 1150;
      let theta = u * Math.PI * 2;
      let phi = Math.acos(0.03 + v * 0.95);

      if (isMilkyBand) {
        const bandT = (i - 1150) / (count - 1150);
        theta = bandT * Math.PI * 2.0 - 0.8;
        const elev = 0.08 + 0.34 * Math.sin(bandT * Math.PI) + (u - 0.5) * 0.14;
        phi = Math.acos(THREE.MathUtils.clamp(elev, 0.04, 0.94));
      }

      const r = 1850;
      tmpV.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
      positions[i * 3] = tmpV.x;
      positions[i * 3 + 1] = tmpV.y;
      positions[i * 3 + 2] = tmpV.z;

      const isBright = i < 180 && i % 2 === 0;
      sizes[i] = isBright ? 6.8 + (i % 5) * 0.9 : isMilkyBand ? 2.6 + (i % 3) * 0.6 : 2.9 + (i % 4) * 0.75;
      phases[i] = i * 2.31;
      // 缓慢呼吸闪烁周期（约 7~15 秒一个明暗周期）
      speeds[i] = 0.42 + ((i * 37) % 17) * 0.028;

      const c = starCols[i % starCols.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.ShaderMaterial({
      uniforms: this.starUniforms,
      transparent: true,
      depthWrite: false,
      fog: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uPixelRatio;
        attribute float aSize;
        attribute float aPhase;
        attribute float aSpeed;
        attribute vec3 aColor;
        varying vec3 vColor;
        varying float vTwinkle;
        varying float vSize;

        void main() {
          vColor = aColor;
          vSize = aSize;
          float wave = 0.5 + 0.5 * sin(uTime * aSpeed + aPhase);
          vTwinkle = 0.22 + 0.78 * pow(wave, 1.35);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (0.65 + 0.45 * vTwinkle) * uPixelRatio;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vTwinkle;
        varying float vSize;

        void main() {
          vec2 d = gl_PointCoord - vec2(0.5);
          float r = length(d) * 2.0;
          if (r > 1.0) discard;
          float core = exp(-r * r * 2.6);
          float crossGlow = vSize > 6.0
            ? (exp(-abs(d.x) * 13.0) * exp(-abs(d.y) * 3.2) + exp(-abs(d.y) * 13.0) * exp(-abs(d.x) * 3.2)) * 0.68
            : 0.0;
          float alpha = clamp((core + crossGlow) * uOpacity * vTwinkle * 1.18, 0.0, 1.0);
          gl_FragColor = vec4(vColor * (1.35 + crossGlow * 0.85), alpha);
        }
      `,
    });

    const pts = new THREE.Points(geo, mat);
    pts.renderOrder = -2;
    pts.frustumCulled = false;
    return { points: pts, mat };
  }

  private createMeteorStreak(): { mesh: THREE.Mesh; mat: THREE.ShaderMaterial } {
    const geo = new THREE.PlaneGeometry(1, 1);
    const mat = new THREE.ShaderMaterial({
      uniforms: this.meteorUniforms,
      transparent: true,
      depthWrite: false,
      fog: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uProgress;
        varying vec2 vUv;
        void main() {
          float along = clamp(vUv.x, 0.0, 1.0);
          float crossDist = abs(vUv.y - 0.5) * 2.0;
          float tailFade = pow(along, 1.85);
          float widthProfile = mix(0.16, 0.85, along);
          float core = exp(-pow(crossDist / max(0.05, widthProfile * 0.30), 2.0));
          float brightHead = exp(-pow((1.0 - along) * 11.0, 2.0)) * exp(-crossDist * crossDist * 9.0);
          float lifeFade = smoothstep(0.0, 0.14, uProgress) * (1.0 - smoothstep(0.76, 1.0, uProgress));
          float alpha = clamp((tailFade * core * 0.88 + brightHead * 1.35) * lifeFade, 0.0, 1.0);
          vec3 col = mix(vec3(0.55, 0.84, 1.0), vec3(1.0, 0.99, 0.94), clamp(along * 0.85 + brightHead * 0.5, 0.0, 1.0));
          gl_FragColor = vec4(col * (1.05 + brightHead * 0.65), alpha);
        }
      `,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = -1;
    mesh.frustumCulled = false;
    mesh.visible = false;
    return { mesh, mat };
  }

  private updateMeteor(dt: number, nightFactor: number, camera?: THREE.Camera): void {
    if (nightFactor <= 0.42 || !camera) {
      this.meteorMesh.visible = false;
      this.meteorActive = false;
      this.meteorCooldown = Math.min(this.meteorCooldown, 2.2);
      return;
    }

    if (!this.meteorActive) {
      this.meteorCooldown -= dt;
      if (this.meteorCooldown <= 0) {
        camera.getWorldDirection(this.tmpCamFwd);
        this.tmpCamRight.crossVectors(this.tmpCamFwd, THREE.Object3D.DEFAULT_UP);
        if (this.tmpCamRight.lengthSq() < 0.0001) this.tmpCamRight.set(1, 0, 0);
        this.tmpCamRight.normalize();
        this.tmpCamUp.crossVectors(this.tmpCamRight, this.tmpCamFwd).normalize();

        const side = this.meteorSide;
        this.meteorSide *= -1;

        const dirStart = new THREE.Vector3()
          .copy(this.tmpCamFwd)
          .addScaledVector(this.tmpCamRight, side * 0.24)
          .addScaledVector(this.tmpCamUp, 0.28);
        dirStart.y = Math.max(dirStart.y, 0.22);
        dirStart.normalize();

        const dirEnd = new THREE.Vector3()
          .copy(this.tmpCamFwd)
          .addScaledVector(this.tmpCamRight, -side * 0.16)
          .addScaledVector(this.tmpCamUp, 0.10);
        dirEnd.y = Math.max(dirEnd.y, 0.10);
        dirEnd.normalize();

        const r = 1400;
        this.meteorStart.copy(camera.position).addScaledVector(dirStart, r);
        this.meteorEnd.copy(camera.position).addScaledVector(dirEnd, r);
        this.meteorActive = true;
        this.meteorElapsed = 0;
        this.meteorCooldown = 10.0;
      }
    }

    if (!this.meteorActive) {
      this.meteorMesh.visible = false;
      return;
    }

    const duration = 1.4;
    this.meteorElapsed += dt;
    const p = this.meteorElapsed / duration;
    if (p >= 1.0) {
      this.meteorActive = false;
      this.meteorMesh.visible = false;
      return;
    }

    const tailFrac = Math.max(0.0, p - 0.34);
    this.tmpHead.copy(this.meteorStart).lerp(this.meteorEnd, p);
    this.tmpTail.copy(this.meteorStart).lerp(this.meteorEnd, tailFrac);
    const len = this.tmpHead.distanceTo(this.tmpTail);
    if (len < 1.0) {
      this.meteorMesh.visible = false;
      return;
    }

    this.tmpMid.copy(this.tmpTail).add(this.tmpHead).multiplyScalar(0.5);
    this.tmpAxisX.copy(this.tmpHead).sub(this.tmpTail).normalize();
    this.tmpAxisZ.copy(camera.position).sub(this.tmpMid).normalize();
    this.tmpAxisY.crossVectors(this.tmpAxisZ, this.tmpAxisX).normalize();
    this.tmpAxisZ.crossVectors(this.tmpAxisX, this.tmpAxisY).normalize();

    this.tmpBasisMat.makeBasis(this.tmpAxisX, this.tmpAxisY, this.tmpAxisZ);
    this.meteorMesh.quaternion.setFromRotationMatrix(this.tmpBasisMat);
    this.meteorMesh.position.copy(this.tmpMid);
    this.meteorMesh.scale.set(len, 7.5, 1);
    this.meteorUniforms.uProgress.value = p;
    this.meteorMesh.visible = true;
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
    this.cloudUniforms.uRainFactor.value = this.rainFactor;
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
      return 8 + Math.sin(t * Math.PI * 0.5) * 38;
    }
    if (hours <= 16.5) {
      const t = (hours - 12.0) / 4.5;
      return THREE.MathUtils.lerp(46, 16, Math.pow(t, 1.06));
    }
    if (hours <= 19.25) {
      const t = (hours - 16.5) / 2.75;
      return THREE.MathUtils.lerp(16.0, 1.2, Math.pow(t, 0.92));
    }
    if (hours <= 20.3) {
      const t = (hours - 19.25) / 1.05;
      return THREE.MathUtils.lerp(1.2, -12.0, t * t * (3 - 2 * t));
    }
    return -14;
  }

  private updateFogDensity(): void {
    // 大幅减轻白天雾感，让远山、建筑与湖面通透清亮
    const base = THREE.MathUtils.lerp(0.00038, 0.00068, this.state.nightFactor);
    const sunsetHaze = this.state.sunsetFactor * 0.00018;
    const rainHaze = this.rainFactor * 0.00075;
    const d = (base + sunsetHaze + rainHaze) * this.fogDensityScale;
    this.fog.density = d;
    this.state.fogDensity = d;
  }

  public update(hoursRaw: number, _forcePmrem = false, elapsedSec = 0, camera?: THREE.Camera): TimeOfDayState {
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

    this.cloudUniforms.uSunDir.value.copy(this.state.sunDirection);
    this.cloudUniforms.uNightFactor.value = nightFactor;
    this.cloudUniforms.uSunsetFactor.value = lowSunBand;

    // 缓慢旋转远景云环 & 横向飘动主景大白云
    this.cloudRing.rotation.y = elapsedSec * 0.0022;
    for (let i = 0; i < this.driftClouds.length; i++) {
      const dc = this.driftClouds[i];
      const wrapped = (((dc.baseX + 550 + elapsedSec * dc.speedX) % 1100) + 1100) % 1100 - 550;
      dc.mesh.position.x = wrapped;
      dc.mesh.position.y = dc.baseY + Math.sin(elapsedSec * 0.25 + dc.phase) * 2.5;
    }

    // Neutral 色调映射下的曝光值
    this.state.recommendedExposure = THREE.MathUtils.lerp(1.02, 1.1, nightFactor);

    const warmWhite = new THREE.Color('#ffeed0');
    const amberGold = new THREE.Color('#ffa24e');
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

    const noonFog = new THREE.Color('#a6dcff');
    const sunsetFog = new THREE.Color('#e7a77a');
    const nightFog = new THREE.Color('#1e3762');
    const rainFogDay = new THREE.Color('#7b90a6');
    const rainFogNight = new THREE.Color('#192840');

    const fogColor = noonFog.clone().lerp(sunsetFog, lowSunBand * 0.90);
    if (this.seasonFogMix > 0.005) {
      fogColor.lerp(this.seasonFogTint, this.seasonFogMix * 0.72 * (1.0 - lowSunBand * 0.55));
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
      const baseInt = THREE.MathUtils.lerp(2.72, 2.82, lowSunBand) * (1.0 - this.rainFactor * 0.48);
      this.sunLight.intensity = baseInt * (1.0 - nightFactor);
      this.sunLight.castShadow = true;
    } else {
      this.sunLight.position.set(-140, 165, 110);
      this.sunLight.color.set('#7da8e6');
      this.sunLight.intensity = 0.46;
      this.sunLight.castShadow = true;
    }

    this.moonLight.intensity = nightFactor * 0.56;

    const hemiSkyDay = new THREE.Color('#7ebaf8');
    const hemiSkySunset = new THREE.Color('#e8ab82');
    const hemiSkyNight = new THREE.Color('#4d78ba');
    const hemiGroundDay = new THREE.Color('#485b74');
    const hemiGroundSunset = new THREE.Color('#5a4856');
    const hemiGroundNight = new THREE.Color('#243554');

    const skyTint = hemiSkyDay.clone().lerp(hemiSkySunset, lowSunBand * 0.78).lerp(hemiSkyNight, nightFactor);
    this.state.skyTintColor.copy(skyTint);
    this.hemiLight.color.copy(skyTint);
    this.hemiLight.groundColor
      .copy(hemiGroundDay)
      .lerp(hemiGroundSunset, lowSunBand * 0.72)
      .lerp(hemiGroundNight, nightFactor);
    this.hemiLight.intensity = THREE.MathUtils.lerp(0.78, 0.54, nightFactor);

    const dt = this.lastElapsedSec >= 0 ? THREE.MathUtils.clamp(elapsedSec - this.lastElapsedSec, 0, 0.1) : 0;
    this.lastElapsedSec = elapsedSec;

    this.starUniforms.uTime.value = elapsedSec;
    this.starUniforms.uPixelRatio.value = Math.min(this.renderer.getPixelRatio(), 2);
    this.starUniforms.uOpacity.value =
      THREE.MathUtils.smoothstep(nightFactor, 0.30, 0.90) * (1.0 - this.rainFactor * 0.55);

    this.scene.environment =
      nightFactor > 0.55
        ? this.envNightRT.texture
        : lowSunBand > 0.42
          ? this.envSunsetRT.texture
          : this.envDayRT.texture;
    this.scene.environmentIntensity =
      THREE.MathUtils.lerp(0.82, 0.34, nightFactor) * (1.0 - this.rainFactor * 0.35);

    this.updateMeteor(dt, nightFactor, camera);

    return this.state;
  }

  public dispose(): void {
    this.cloudShaderMat.dispose();
    this.starShaderMat.dispose();
    this.meteorMat.dispose();
    this.envDayRT.dispose();
    this.envSunsetRT.dispose();
    this.envNightRT.dispose();
    this.pmremGen.dispose();
  }
}
