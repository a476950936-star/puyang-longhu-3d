import * as THREE from 'three';
import type { TimeOfDayState } from './sky';
import type { SeasonState } from './season';
import { SHORE_TEX_BOUNDS, createShoreDistanceTexture } from './layout';

export interface LakeWaterOptions {
  width: number;
  depth: number;
  segments?: number;
  pierPositions?: THREE.Vector2[];
}

export interface LakeWaterHandle {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  setReflectionResolution: (res: number, frameSkip?: number) => void;
  update: (
    elapsed: number,
    tod: TimeOfDayState,
    fountainLights?: THREE.Vector3[],
    dragonRaftLights?: THREE.Vector3[],
    boatWakes?: THREE.Vector4[],
    rainFactor?: number,
    season?: SeasonState
  ) => void;
  renderPlanarReflection: (
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    hideMeshes?: THREE.Object3D[]
  ) => void;
  dispose: () => void;
}

/**
 * 吉卜力 /《塞尔达》清透分档卡通龙湖水体：
 * - 采样 layout 提供的 1m 有符号岸线距离场贴图（零重复数学公式）
 * - 浅水(#7fe0cf) / 中水(#2fb4c4) / 深水(#1f7fb8) 分档色块与有机弯曲边界
 * - 稀疏手绘白色波纹等值线 + 岸边与 16 桥墩清晰白色泡沫环
 * - 太阳镜面走廊星点波光 + 4 级量化克制平面倒影 + Kelvin V 字白色尾波 + 稀疏雨滴涟漪
 */
export function createLonghuWater(options: LakeWaterOptions): LakeWaterHandle {
  const seg = options.segments ?? 200;
  const geo = new THREE.PlaneGeometry(options.width, options.depth, seg, seg);
  geo.rotateX(-Math.PI / 2);

  const shoreTex = createShoreDistanceTexture();

  const piers: THREE.Vector2[] = [];
  for (let i = 0; i < 16; i++) {
    piers.push(options.pierPositions?.[i]?.clone() ?? new THREE.Vector2(9999, 9999));
  }

  const fountainPts: THREE.Vector3[] = [];
  for (let i = 0; i < 6; i++) fountainPts.push(new THREE.Vector3(0, -100, 0));

  const dragonPts: THREE.Vector3[] = [];
  for (let i = 0; i < 12; i++) dragonPts.push(new THREE.Vector3(0, -100, 0));

  const boatWakePts: THREE.Vector4[] = [];
  for (let i = 0; i < 8; i++) boatWakePts.push(new THREE.Vector4(0, 0, 0, 0));

  let currentReflRes = 512;
  let reflFrameSkip = 1;
  let frameCounter = 0;

  let reflTarget = new THREE.WebGLRenderTarget(currentReflRes, currentReflRes, {
    type: THREE.HalfFloatType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: true,
  });

  const reflCam = new THREE.PerspectiveCamera();
  const clipPlane = [new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.08)];
  const reflViewProj = new THREE.Matrix4();
  const tmpLookDir = new THREE.Vector3();
  const tmpTarget = new THREE.Vector3();

  const uniforms = {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(-0.7, 0.35, 0.6).normalize() },
    uSunColor: { value: new THREE.Color('#fff0d2') },
    uSkyColor: { value: new THREE.Color('#80c8f8') },
    uFogColor: { value: new THREE.Color('#bcdff5') },
    uFogDensity: { value: 0.00085 },
    uNightFactor: { value: 0 },
    uSunsetFactor: { value: 0 },
    uRainFactor: { value: 0 },
    uWinterFactor: { value: 0 },
    uAutumnFactor: { value: 0 },
    uShoreMap: { value: shoreTex },
    uShoreBounds: {
      value: new THREE.Vector4(
        SHORE_TEX_BOUNDS.xMin,
        SHORE_TEX_BOUNDS.xMax,
        SHORE_TEX_BOUNDS.zMin,
        SHORE_TEX_BOUNDS.zMax
      ),
    },
    uPiers: { value: piers },
    uFountainLights: { value: fountainPts },
    uDragonLights: { value: dragonPts },
    uBoatWakes: { value: boatWakePts },
    uReflectionMap: { value: reflTarget.texture },
    uHasReflection: { value: 0.0 },
    uReflViewProj: { value: reflViewProj },
  };

  const vertexShader = /* glsl */ `
    uniform float uTime;
    varying vec3 vWorldPos;

    float waveFunc(vec2 p, float t) {
      float w = 0.0;
      w += sin(p.x * 0.22 + t * 1.1) * 0.025;
      w += sin(p.y * 0.28 - t * 0.9 + p.x * 0.12) * 0.020;
      return w;
    }

    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      wp.y += waveFunc(wp.xz, uTime);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `;

  const fragmentShader = /* glsl */ `
    uniform float uTime;
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    uniform vec3 uSkyColor;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    uniform float uNightFactor;
    uniform float uSunsetFactor;
    uniform float uRainFactor;
    uniform float uWinterFactor;
    uniform float uAutumnFactor;
    uniform sampler2D uShoreMap;
    uniform vec4 uShoreBounds;
    uniform vec2 uPiers[16];
    uniform vec3 uFountainLights[6];
    uniform vec3 uDragonLights[12];
    uniform vec4 uBoatWakes[8];
    uniform sampler2D uReflectionMap;
    uniform float uHasReflection;
    uniform mat4 uReflViewProj;

    varying vec3 vWorldPos;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float amp = 0.5;
      for (int i = 0; i < 3; i++) {
        v += amp * noise(p);
        p *= 2.04;
        amp *= 0.5;
      }
      return v;
    }

    float sampleShoreDist(vec2 xz) {
      vec2 suv = vec2(
        (xz.x - uShoreBounds.x) / (uShoreBounds.y - uShoreBounds.x),
        (xz.y - uShoreBounds.z) / (uShoreBounds.w - uShoreBounds.z)
      );
      float r = texture2D(uShoreMap, clamp(suv, 0.001, 0.999)).r;
      float signedDist = (r - 0.5) * 64.0;
      return max(0.0, -signedDist);
    }

    vec3 computeWaterNormal(vec2 p, float t) {
      float eps = 0.22;
      float n0 = fbm(p * 0.22 + vec2(t * 0.14, -t * 0.10));
      float nx = fbm((p + vec2(eps, 0.0)) * 0.22 + vec2(t * 0.14, -t * 0.10));
      float nz = fbm((p + vec2(0.0, eps)) * 0.22 + vec2(t * 0.14, -t * 0.10));
      return normalize(vec3((n0 - nx) * 0.36, 1.0, (n0 - nz) * 0.36));
    }

    void main() {
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      vec3 normal = computeWaterNormal(vWorldPos.xz, uTime);
      float shoreDist = sampleShoreDist(vWorldPos.xz);

      // 有机偏移让分档色块边界自然弯曲
      float bandWarp = (fbm(vWorldPos.xz * 0.06 + vec2(uTime * 0.02, -uTime * 0.015)) - 0.5) * 2.2;
      float dBand = shoreDist + bandWarp;

      vec3 colShallow = vec3(0.498, 0.878, 0.812); // #7fe0cf
      vec3 colMid     = vec3(0.184, 0.706, 0.769); // #2fb4c4
      vec3 colDeep    = vec3(0.122, 0.498, 0.722); // #1f7fb8

      // 秋季微深澄澈青、冬季冰青清透调色
      colShallow = mix(colShallow, vec3(0.44, 0.80, 0.78), uAutumnFactor * 0.45);
      colShallow = mix(colShallow, vec3(0.70, 0.92, 0.96), uWinterFactor * 0.75);
      colMid     = mix(colMid,     vec3(0.32, 0.70, 0.84), uWinterFactor * 0.65);
      colDeep    = mix(colDeep,    vec3(0.16, 0.44, 0.66), uWinterFactor * 0.55);

      float tMid = smoothstep(3.6, 4.2, dBand);
      float tDeep = smoothstep(13.5, 14.3, dBand);
      vec3 dayWater = mix(mix(colShallow, colMid, tMid), colDeep, tDeep);

      // 黄昏柔化色调 & 夜晚蓝调映射 (#163a6e -> #0c2246)
      vec3 sunsetTint = mix(vec3(0.36, 0.62, 0.68), vec3(0.18, 0.38, 0.58), tDeep);
      dayWater = mix(dayWater, sunsetTint, uSunsetFactor * 0.55);

      vec3 nightWater = mix(vec3(0.086, 0.227, 0.431), vec3(0.047, 0.133, 0.275), tDeep);
      vec3 waterBody = mix(dayWater, nightWater, uNightFactor);

      // 平面倒影（柔和水波微颤混合，最高 0.24，保持水体清透）
      float cosTheta = clamp(dot(viewDir, normal), 0.0, 1.0);
      float fresnel = 0.06 + 0.58 * pow(1.0 - cosTheta, 3.0);
      vec3 envRefl = mix(uFogColor, uSkyColor, 0.5);
      if (uHasReflection > 0.5) {
        vec4 reflClip = uReflViewProj * vec4(vWorldPos.x, 0.0, vWorldPos.z, 1.0);
        if (reflClip.w > 0.0) {
          vec2 reflUv = reflClip.xy / reflClip.w * 0.5 + 0.5 + normal.xz * 0.026;
          float edgeFade = smoothstep(0.0, 0.08, reflUv.x) * smoothstep(1.0, 0.92, reflUv.x)
                         * smoothstep(0.0, 0.08, reflUv.y) * smoothstep(1.0, 0.92, reflUv.y);
          vec3 planar = texture2D(uReflectionMap, clamp(reflUv, 0.002, 0.998)).rgb;
          envRefl = mix(envRefl, planar, edgeFade * 0.85);
        }
      }
      float reflWeight = min(0.24, fresnel * 0.34);
      vec3 color = mix(waterBody, envRefl, reflWeight);

      float camDist = length(cameraPosition - vWorldPos);

      // 浅水阳光焦散微光（岸边浅水区随波轻晃的晶莹亮纹，衬托 PBR 通透水感）
      float shallowVis = (1.0 - smoothstep(1.0, 10.5, shoreDist)) * (1.0 - smoothstep(90.0, 260.0, camDist));
      if (shallowVis > 0.01) {
        float c1 = noise(vWorldPos.xz * 1.15 + vec2(uTime * 0.28, -uTime * 0.22));
        float c2 = noise(vWorldPos.xz * 1.42 - vec2(uTime * 0.24, uTime * 0.30));
        float caustics = pow(max(0.0, 1.0 - abs(c1 - c2) * 5.2), 3.0);
        color += vec3(0.45, 0.92, 0.98) * caustics * shallowVis * 0.14 * (1.0 - uNightFactor * 0.9) * (1.0 - uRainFactor * 0.85);
      }

      // 岸边柔和泡沫 + 碎裂微澜 + 16 个桥墩柔化水环（无生硬实心正圆环）
      float nFoam = noise(vWorldPos.xz * 0.55 + vec2(uTime * 0.18, -uTime * 0.14));
      float shoreSolid = (1.0 - smoothstep(0.55, 1.0, shoreDist + (nFoam - 0.5) * 0.55)) * 0.72;
      float ringPhase = fract(shoreDist * 0.52 - uTime * 0.40);
      float ringLine = 1.0 - smoothstep(0.08, 0.20, abs(ringPhase - 0.5));
      float ringBreak = smoothstep(0.42, 0.64, noise(vWorldPos.xz * 0.48 + uTime * 0.1));
      float shoreDashed = ringLine * ringBreak * smoothstep(1.0, 1.35, shoreDist) * (1.0 - smoothstep(2.3, 2.9, shoreDist)) * 0.65;

      float pierFoam = 0.0;
      for (int i = 0; i < 16; i++) {
        float pd = length(vWorldPos.xz - uPiers[i]);
        float pWarp = (nFoam - 0.5) * 0.95;
        float pSolid = (1.0 - smoothstep(1.65, 2.45, pd + pWarp)) * 0.45;
        float pRing = (1.0 - smoothstep(0.12, 0.34, abs(pd + pWarp * 0.45 - (2.6 + fract(uTime * 0.36) * 0.6)))) * ringBreak * 0.4;
        pierFoam = max(pierFoam, max(pSolid, pRing) * 0.36);
      }

      // 太阳镜面收窄走廊：细腻零星闪烁波光（告别大面积硬白斑块）
      vec3 sunDir = normalize(uSunDir);
      vec3 halfVec = normalize(sunDir + viewDir);
      float ndh = max(dot(normal, halfVec), 0.0);
      float corridor = pow(ndh, 58.0);
      float glints = noise(vWorldPos.xz * 3.8 + vec2(uTime * 0.85, -uTime * 0.65))
                   * noise(vWorldPos.xz * 5.2 - vec2(uTime * 0.6, uTime * 0.95));
      float sparkle = smoothstep(0.42, 0.60, glints) * corridor * 0.95 * (1.0 - uNightFactor * 0.9) * (1.0 - uRainFactor * 0.92);
      color += uSunColor * sparkle;

      // 飘动白云在湖面投下的淡淡移动云影（与草地云影同频同向）
      float cloudFbm = fbm(vWorldPos.xz * 0.0052 - vec2(uTime * 0.022, uTime * 0.009));
      float cloudShadow = smoothstep(0.50, 0.70, cloudFbm) * (1.0 - uNightFactor) * (1.0 - uRainFactor * 0.85) * (1.0 - uSunsetFactor * 0.45);
      color *= mix(vec3(1.0), vec3(0.76, 0.86, 0.98), cloudShadow * 0.36);

      // 夜间：喷泉水下彩光 + 11 截游龙竹筏暖金碎光倒影
      if (uNightFactor > 0.05) {
        float waterBreakup = fbm(vWorldPos.xz * 0.7 + vec2(uTime * 0.22, -uTime * 0.34));
        float spk = mix(0.65, 1.25, smoothstep(0.28, 0.76, waterBreakup));
        for (int i = 0; i < 6; i++) {
          vec3 lp = uFountainLights[i];
          if (lp.y < -50.0) continue;
          float dist = length(vWorldPos.xz - lp.xz);
          float glow = exp(-dist * 0.15) * spk * uNightFactor;
          vec3 glowCol = (i < 3) ? vec3(1.0, 0.72, 0.28) : (i == 4 ? vec3(0.92, 0.32, 0.58) : vec3(0.26, 0.78, 1.0));
          color += glowCol * glow * 0.32;
        }
        vec2 toCam = normalize(cameraPosition.xz - vWorldPos.xz + vec2(0.0001));
        for (int j = 0; j < 12; j++) {
          vec3 dp = uDragonLights[j];
          if (dp.y < -50.0) continue;
          vec2 diff = vWorldPos.xz - dp.xz;
          float alongCam = dot(diff, toCam);
          float perpCam = length(diff - toCam * alongCam);
          float alongScale = alongCam > 0.0 ? 0.14 : 0.42;
          float localFade = exp(-perpCam * 0.60 - abs(alongCam) * alongScale);
          color += vec3(1.0, 0.68, 0.22) * localFade * spk * uNightFactor * 0.30;
        }
      }

      // 船头劈波向斜后方扩散的自然流动泡沫尾迹（双层 FBM 噪声打散 + 船尾淡拖痕，告别生硬直线白杠）
      float wakeFoam = 0.0;
      for (int k = 0; k < 8; k++) {
        vec4 bw = uBoatWakes[k];
        if (dot(bw.zw, bw.zw) < 0.1) continue;
        vec2 fwd = normalize(bw.zw);
        vec2 right = vec2(-fwd.y, fwd.x);
        vec2 rel = vWorldPos.xz - bw.xy;
        float behind = -dot(rel, fwd);
        float side = abs(dot(rel, right));
        if (behind > -0.4 && behind < 22.0 && side < 11.0) {
          float armSide = 0.35 + max(behind, 0.0) * 0.34;
          float armWidth = 0.28 + max(behind, 0.0) * 0.15;
          float distFromArm = abs(side - armSide);
          float bowFade = smoothstep(-0.4, 0.9, behind);
          float tailFade = exp(-max(behind, 0.0) * 0.115);
          float wNoise = fbm(vec2(side * 1.15 - uTime * 1.35, behind * 0.52 - uTime * 1.85));
          float armMask = exp(-(distFromArm * distFromArm) / max(0.08, armWidth * armWidth));
          float vFoam = armMask * smoothstep(0.26, 0.82, wNoise) * bowFade * tailFade * 0.52;
          float sternWash = exp(-side * 1.7) * bowFade * tailFade * smoothstep(0.32, 0.85, wNoise) * 0.22;
          wakeFoam = max(wakeFoam, min(0.46, max(vFoam, sternWash)));
        }
      }

      // 雨滴稀疏自然涟漪（仅约 22% 门控触发，冬季飘雪不触发雨圈）
      float rainRipple = 0.0;
      float activeRain = uRainFactor * (1.0 - uWinterFactor);
      if (activeRain > 0.02) {
        for (int layer = 0; layer < 2; layer++) {
          float scale = (layer == 0) ? 0.14 : 0.095;
          vec2 offset = (layer == 0) ? vec2(0.0, 0.0) : vec2(7.3, 13.9);
          vec2 rainGrid = vWorldPos.xz * scale + offset;
          vec2 cell = floor(rainGrid);
          vec2 f = fract(rainGrid) - 0.5;
          float h0 = hash21(cell);
          float tSlot = uTime * (layer == 0 ? 0.95 : 0.78) + h0 * 11.3;
          float cycleId = floor(tSlot);
          float phase = fract(tSlot);
          float dropGate = step(0.78, hash21(cell + cycleId * 17.31));
          if (dropGate > 0.5) {
            vec2 jitter = vec2(hash21(cell + cycleId * 3.7 + 13.7), hash21(cell + cycleId * 5.1 + 29.1)) - 0.5;
            float d = length(f - jitter * 0.42);
            float ringR = phase * 0.36;
            float ring = exp(-abs(d - ringR) * 30.0) * pow(1.0 - phase, 1.35);
            rainRipple += ring * activeRain * 0.55;
          }
        }
      }

      // 冬季岸边薄霜冰边效果
      float winterFrost = uWinterFactor * (1.0 - smoothstep(1.6, 3.8, shoreDist + (nFoam - 0.5) * 0.8)) * 0.38;

      float totalWhite = clamp(
        max(max(shoreSolid, shoreDashed), max(pierFoam, wakeFoam)) + rainRipple + winterFrost,
        0.0,
        0.86
      );
      vec3 foamCol = mix(vec3(0.95, 0.98, 0.99), vec3(0.58, 0.75, 0.92), uNightFactor);
      color = mix(color, foamCol, totalWhite);

      // 空气透视雾融合
      float fogFactor = 1.0 - exp(-pow(camDist * uFogDensity, 2.0));
      color = mix(color, uFogColor, clamp(fogFactor, 0.0, 1.0));

      // 浅至中浅水域保持清透，可隐约透视水下游鱼
      float alpha = mix(0.62, 0.91, clamp(smoothstep(0.0, 9.5, shoreDist) * 0.72 + fresnel * 0.32, 0.0, 1.0));
      gl_FragColor = vec4(color, alpha);
    }
  `;

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: true,
  });

  const mesh = new THREE.Mesh(geo, material);
  mesh.layers.set(1);
  mesh.receiveShadow = true;

  return {
    mesh,
    material,
    setReflectionResolution(res: number, frameSkip = 1) {
      reflFrameSkip = Math.max(1, frameSkip);
      if (res === currentReflRes) return;
      currentReflRes = res;
      const old = reflTarget;
      reflTarget = new THREE.WebGLRenderTarget(res, res, {
        type: THREE.HalfFloatType,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: true,
      });
      uniforms.uReflectionMap.value = reflTarget.texture;
      old.dispose();
    },
    update(
      elapsed: number,
      tod: TimeOfDayState,
      fountainLights?: THREE.Vector3[],
      dragonRaftLights?: THREE.Vector3[],
      boatWakes?: THREE.Vector4[],
      rainFactor = 0,
      season?: SeasonState
    ) {
      uniforms.uTime.value = elapsed;
      uniforms.uSunDir.value.copy(tod.sunDirection);
      uniforms.uSunColor.value.copy(tod.sunColor);
      uniforms.uSkyColor.value.copy(tod.skyTintColor);
      uniforms.uFogColor.value.copy(tod.fogColor);
      uniforms.uFogDensity.value = tod.fogDensity;
      uniforms.uNightFactor.value = tod.nightFactor;
      uniforms.uSunsetFactor.value = tod.sunsetFactor;
      uniforms.uRainFactor.value = rainFactor;
      if (season) {
        uniforms.uWinterFactor.value = season.weights.winter;
        uniforms.uAutumnFactor.value = season.weights.autumn;
      }
      if (fountainLights) {
        for (let i = 0; i < 6; i++) {
          if (i < fountainLights.length) uniforms.uFountainLights.value[i].copy(fountainLights[i]);
          else uniforms.uFountainLights.value[i].set(0, -100, 0);
        }
      }
      if (dragonRaftLights) {
        for (let i = 0; i < 12; i++) {
          if (i < dragonRaftLights.length) uniforms.uDragonLights.value[i].copy(dragonRaftLights[i]);
          else uniforms.uDragonLights.value[i].set(0, -100, 0);
        }
      }
      if (boatWakes) {
        for (let i = 0; i < 8; i++) {
          if (i < boatWakes.length) uniforms.uBoatWakes.value[i].copy(boatWakes[i]);
          else uniforms.uBoatWakes.value[i].set(0, 0, 0, 0);
        }
      }
    },
    renderPlanarReflection(
      renderer: THREE.WebGLRenderer,
      scene: THREE.Scene,
      camera: THREE.PerspectiveCamera,
      hideMeshes: THREE.Object3D[] = []
    ) {
      if (camera.position.y <= 0.2) return;
      frameCounter++;
      if (reflFrameSkip > 1 && frameCounter % reflFrameSkip !== 1) return;

      reflCam.fov = camera.fov;
      reflCam.aspect = camera.aspect;
      reflCam.near = camera.near;
      reflCam.far = camera.far;
      reflCam.layers.enableAll();
      reflCam.position.set(camera.position.x, -camera.position.y, camera.position.z);

      camera.getWorldDirection(tmpLookDir);
      tmpLookDir.y = -tmpLookDir.y;
      tmpTarget.copy(reflCam.position).addScaledVector(tmpLookDir, 50);
      reflCam.up.set(0, 1, 0);
      reflCam.lookAt(tmpTarget);
      reflCam.updateMatrixWorld();
      reflCam.updateProjectionMatrix();

      reflViewProj.multiplyMatrices(reflCam.projectionMatrix, reflCam.matrixWorldInverse);
      uniforms.uHasReflection.value = 1.0;

      const prevVis = mesh.visible;
      mesh.visible = false;
      const hiddenStates = hideMeshes.map((m) => {
        const v = m.visible;
        m.visible = false;
        return v;
      });

      const prevRenderTarget = renderer.getRenderTarget();
      const prevToneMapping = renderer.toneMapping;
      const prevClipping = renderer.clippingPlanes;

      renderer.toneMapping = THREE.NoToneMapping;
      renderer.clippingPlanes = clipPlane;
      renderer.setRenderTarget(reflTarget);
      renderer.clear();
      renderer.render(scene, reflCam);

      renderer.clippingPlanes = prevClipping;
      renderer.toneMapping = prevToneMapping;
      renderer.setRenderTarget(prevRenderTarget);

      mesh.visible = prevVis;
      hideMeshes.forEach((m, idx) => {
        m.visible = hiddenStates[idx];
      });
    },
    dispose() {
      geo.dispose();
      material.dispose();
      shoreTex.dispose();
      reflTarget.dispose();
    },
  };
}
