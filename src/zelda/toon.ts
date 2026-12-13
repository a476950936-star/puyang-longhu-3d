import * as THREE from 'three';
import type { TimeOfDayState } from './sky';
import type { SeasonState } from './season';

export type StylizedMaterial = THREE.MeshStandardMaterial;

export const toonUniforms = {
  uTime: { value: 0 },
  uSunDir: { value: new THREE.Vector3(-0.7, 0.35, 0.6).normalize() },
  uRimColor: { value: new THREE.Color('#ffe6a8') },
  uRimStrength: { value: 0.45 },
  uNight: { value: 0 },
  uSnow: { value: 0 },
  uLandTint: { value: new THREE.Color('#ffffff') },
  uLandTintMix: { value: 0 },
  uCloudShadowStrength: { value: 1.0 },
};

const DAY_RIM = new THREE.Color('#ffe6a8');
const SUNSET_RIM = new THREE.Color('#ffa860');
const NIGHT_RIM = new THREE.Color('#7aa8f0');

/** 随昼夜、雨雪与四季同步全局卡通着色参数 */
export function updateToonUniforms(
  tod: TimeOfDayState,
  elapsed: number,
  season?: SeasonState,
  rainFactor = 0
): void {
  toonUniforms.uTime.value = elapsed;
  toonUniforms.uSunDir.value.copy(tod.sunDirection);
  toonUniforms.uNight.value = tod.nightFactor;

  toonUniforms.uRimColor.value
    .copy(DAY_RIM)
    .lerp(SUNSET_RIM, tod.sunsetFactor * 0.9)
    .lerp(NIGHT_RIM, tod.nightFactor);

  const dayStr = THREE.MathUtils.lerp(0.42, 0.58, tod.sunsetFactor);
  toonUniforms.uRimStrength.value = THREE.MathUtils.lerp(dayStr, 0.28, tod.nightFactor);
  toonUniforms.uCloudShadowStrength.value =
    (1.0 - tod.nightFactor) * (1.0 - tod.sunsetFactor * 0.45) * (1.0 - rainFactor * 0.85);

  if (season) {
    toonUniforms.uSnow.value = season.snowAmount;
    toonUniforms.uLandTint.value.copy(season.landTint);
    toonUniforms.uLandTintMix.value = season.landTintMix;
  }
}

export interface ToonMatOptions {
  color?: THREE.ColorRepresentation;
  map?: THREE.Texture | null;
  vertexColors?: boolean;
  emissive?: THREE.ColorRepresentation;
  emissiveMap?: THREE.Texture | null;
  emissiveIntensity?: number;
  aoMap?: THREE.Texture | null;
  aoMapIntensity?: number;
  side?: THREE.Side;
  transparent?: boolean;
  opacity?: number;
  alphaTest?: number;
  rim?: number;
  roofMask?: boolean;
  snow?: boolean;
  seasonLand?: boolean;
  wind?: 'none' | 'tree' | 'bush';
  fog?: boolean;
  warmCool?: boolean;
  foliageSSS?: boolean;
  meadow?: boolean;
  cloudShadow?: boolean;
  roughness?: number;
  roughnessMap?: THREE.Texture | null;
  metalness?: number;
  envMapIntensity?: number;
  normalMap?: THREE.Texture | null;
  normalScale?: THREE.Vector2;
  bumpMap?: THREE.Texture | null;
  bumpScale?: number;
}

const GLSL_NOISE_HELPERS = /* glsl */ `
float zHash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float zNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(zHash21(i), zHash21(i + vec2(1.0, 0.0)), f.x),
    mix(zHash21(i + vec2(0.0, 1.0)), zHash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float zFbm2(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 3; i++) {
    v += amp * zNoise2(p);
    p *= 2.04;
    amp *= 0.5;
  }
  return v;
}
`;

/**
 * 创建柔光 PBR 微缩模型风格材质（MeshStandardMaterial + 天空环境光反射 + 暖光冷影 + 草地/飘云/雪景/风摆着色）
 */
export function toonMat(opts: ToonMatOptions = {}): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    color: opts.color ?? '#ffffff',
    map: opts.map ?? null,
    vertexColors: opts.vertexColors ?? false,
    emissive: opts.emissive ?? '#000000',
    emissiveMap: opts.emissiveMap ?? null,
    emissiveIntensity: opts.emissiveIntensity ?? 1.0,
    aoMap: opts.aoMap ?? null,
    aoMapIntensity: opts.aoMapIntensity ?? 0.85,
    normalMap: opts.normalMap ?? null,
    normalScale: opts.normalScale ?? new THREE.Vector2(1, 1),
    bumpMap: opts.bumpMap ?? null,
    bumpScale: opts.bumpScale ?? 0.035,
    roughness: opts.roughness ?? 0.82,
    roughnessMap: opts.roughnessMap ?? null,
    metalness: opts.metalness ?? 0.02,
    envMapIntensity: opts.envMapIntensity ?? 0.62,
    side: opts.side ?? THREE.FrontSide,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1.0,
    alphaTest: opts.alphaTest ?? 0,
    fog: opts.fog ?? true,
  });

  const rim = opts.rim ?? 0.72;
  const roofMask = opts.roofMask ?? true;
  const snow = opts.snow ?? true;
  const seasonLand = opts.seasonLand ?? false;
  const wind = opts.wind ?? 'none';
  const warmCool = opts.warmCool ?? true;
  const foliageSSS = opts.foliageSSS ?? false;
  const meadow = opts.meadow ?? false;
  const cloudShadow = opts.cloudShadow ?? false;

  const cacheKey = `pbr-diorama-${rim.toFixed(2)}-${roofMask ? 1 : 0}-${snow ? 1 : 0}-${seasonLand ? 1 : 0}-${wind}-${warmCool ? 1 : 0}-${foliageSSS ? 1 : 0}-${meadow ? 1 : 0}-${cloudShadow ? 1 : 0}`;
  mat.customProgramCacheKey = () => cacheKey;

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uZTime = toonUniforms.uTime;
    shader.uniforms.uZSunDir = toonUniforms.uSunDir;
    shader.uniforms.uZRimColor = toonUniforms.uRimColor;
    shader.uniforms.uZRimStrength = toonUniforms.uRimStrength;
    shader.uniforms.uZNight = toonUniforms.uNight;
    shader.uniforms.uZSnow = toonUniforms.uSnow;
    shader.uniforms.uZLandTint = toonUniforms.uLandTint;
    shader.uniforms.uZLandTintMix = toonUniforms.uLandTintMix;
    shader.uniforms.uZCloudShadow = toonUniforms.uCloudShadowStrength;

    const windUniform = wind !== 'none' ? 'uniform float uZTime;' : '';
    const windCode =
      wind === 'tree'
        ? `
          #ifdef USE_INSTANCING
            vec4 zInstO = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          #else
            vec4 zInstO = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          #endif
          float zSwayH = smoothstep(1.5, 5.2, position.y);
          float zPhase = zInstO.x * 0.14 + zInstO.z * 0.19 + position.y * 0.35;
          transformed.x += sin(uZTime * 1.65 + zPhase) * 0.16 * zSwayH;
          transformed.z += cos(uZTime * 1.32 + zPhase * 0.85) * 0.12 * zSwayH;
        `
        : wind === 'bush'
          ? `
            #ifdef USE_INSTANCING
              vec4 zInstO = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            #else
              vec4 zInstO = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            #endif
            float zSwayH = smoothstep(0.18, 1.25, position.y);
            float zPhase = zInstO.x * 0.22 + zInstO.z * 0.24;
            transformed.x += sin(uZTime * 1.9 + zPhase) * 0.08 * zSwayH;
            transformed.z += cos(uZTime * 1.55 + zPhase) * 0.05 * zSwayH;
          `
          : '';

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        ${windUniform}
        varying vec3 vZWorldNormal;
        varying vec3 vZWorldPos;`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        vec3 zObjN = objectNormal;
        #ifdef USE_INSTANCING
          zObjN = mat3(instanceMatrix) * zObjN;
        #endif
        vZWorldNormal = normalize(mat3(modelMatrix) * zObjN);`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        ${windCode}`
      )
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>
        vec4 zWPos = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          zWPos = instanceMatrix * zWPos;
        #endif
        zWPos = modelMatrix * zWPos;
        vZWorldPos = zWPos.xyz;`
      );

    const roofMaskCode = roofMask
      ? `totalEmissiveRadiance *= smoothstep(0.62, 0.25, abs(vZWorldNormal.y));`
      : '';

    const meadowCode = meadow
      ? `
        float zGrassGreenMask = step(0.65, vZWorldPos.y)
          * (1.0 - smoothstep(660.0, 920.0, length(vZWorldPos.xz - vec2(60.0, -10.0))))
          * smoothstep(0.01, 0.08, diffuseColor.g - diffuseColor.b);
        if (zGrassGreenMask > 0.01) {
          float zN1 = zFbm2(vZWorldPos.xz * 0.016 + vec2(3.1, -5.7));
          float zN2 = zFbm2(vZWorldPos.xz * 0.058 - vec2(11.3, 7.9));
          vec3 zColBright = vec3(0.545, 0.698, 0.275); // #8bb246 暖阳橄榄草绿
          vec3 zColFresh  = vec3(0.314, 0.525, 0.224); // #508639 绘本苔藓绿
          vec3 zColDeep   = vec3(0.176, 0.365, 0.192); // #2d5d31 深荫松草绿
          vec3 zMeadowCol = mix(zColDeep, zColFresh, smoothstep(0.24, 0.62, zN1));
          zMeadowCol = mix(zMeadowCol, zColBright, smoothstep(0.46, 0.84, zN1 * 0.62 + zN2 * 0.38));
          // 风浪扫过草野的柔暖高光带
          float zWavePhase = dot(vZWorldPos.xz, normalize(vec2(0.85, 0.52))) * 0.055 - uZTime * 1.35;
          float zWaveBand = smoothstep(0.28, 0.92, sin(zWavePhase) * 0.5 + 0.5);
          zMeadowCol += vec3(0.085, 0.095, 0.015) * zWaveBand * (1.0 - uZNight * 0.85);
          diffuseColor.rgb = mix(diffuseColor.rgb, zMeadowCol, zGrassGreenMask * 0.93);
        }
      `
      : '';

    const seasonLandCode = seasonLand
      ? `
        float zLandMask = smoothstep(0.18, 1.05, vZWorldPos.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * uZLandTint, zLandMask * uZLandTintMix);
      `
      : '';

    const snowCode = snow
      ? seasonLand
        ? `
          float zSnowMask = smoothstep(0.42, 0.78, vZWorldNormal.y) * smoothstep(0.22, 1.05, vZWorldPos.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.96, 1.0), zSnowMask * uZSnow * 0.90);
        `
        : `
          float zSnowMask = smoothstep(0.48, 0.82, vZWorldNormal.y) * smoothstep(0.2, 0.9, vZWorldPos.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.96, 1.0), zSnowMask * uZSnow * 0.84);
        `
      : '';

    const warmCoolCode = warmCool
      ? `
        vec3 zWN = normalize(vZWorldNormal);
        vec3 zWL = normalize(uZSunDir);
        float zSunLit = smoothstep(-0.16, 0.48, dot(zWN, zWL));
        vec3 zCoolShadow = mix(vec3(0.71, 0.79, 1.10), vec3(0.86, 0.91, 1.06), uZNight);
        vec3 zWarmLit = mix(vec3(1.10, 1.02, 0.89), vec3(0.96, 1.00, 1.06), uZNight);
        reflectedLight.indirectDiffuse *= mix(zCoolShadow, zWarmLit, zSunLit);
        reflectedLight.directDiffuse *= mix(vec3(0.84, 0.89, 1.08), zWarmLit, zSunLit);
      `
      : '';

    const cloudShadowCode = cloudShadow
      ? `
        float zCF = zFbm2(vZWorldPos.xz * 0.0052 - vec2(uZTime * 0.022, uZTime * 0.009));
        float zCloudMask = smoothstep(0.50, 0.70, zCF) * uZCloudShadow;
        reflectedLight.directDiffuse *= mix(vec3(1.0), vec3(0.58, 0.70, 0.92), zCloudMask * 0.56);
        reflectedLight.indirectDiffuse *= mix(vec3(1.0), vec3(0.82, 0.89, 1.02), zCloudMask * 0.28);
      `
      : '';

    const sssCode = foliageSSS
      ? `
        vec3 zVsss = normalize(cameraPosition - vZWorldPos);
        vec3 zLsss = normalize(uZSunDir);
        float zBack = pow(clamp(dot(-zVsss, zLsss), 0.0, 1.0), 3.0);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.94, 0.52) * (zBack * 0.44 * (1.0 - uZNight));
      `
      : '';

    const keepDoubleSideNormal = foliageSSS
      ? `#include <normal_fragment_begin>
        normal = normalize(vNormal);`
      : `#include <normal_fragment_begin>`;

    const rimCode =
      rim > 0.001
        ? `
          vec3 zN = normalize(vZWorldNormal);
          vec3 zV = normalize(cameraPosition - vZWorldPos);
          vec3 zL = normalize(uZSunDir);
          float zRim = pow(1.0 - clamp(dot(zN, zV), 0.0, 1.0), 3.0);
          float zSunFace = smoothstep(-0.2, 0.7, dot(zN, zL));
          float zVis = mix(zSunFace, 0.55, uZNight);
          reflectedLight.directDiffuse += diffuseColor.rgb * uZRimColor * (zRim * zVis * uZRimStrength * ${rim.toFixed(3)});
        `
        : '';

    const needNoiseHelpers = meadow || cloudShadow;

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uZTime;
        uniform vec3 uZSunDir;
        uniform vec3 uZRimColor;
        uniform float uZRimStrength;
        uniform float uZNight;
        uniform float uZSnow;
        uniform vec3 uZLandTint;
        uniform float uZLandTintMix;
        uniform float uZCloudShadow;
        varying vec3 vZWorldNormal;
        varying vec3 vZWorldPos;
        ${needNoiseHelpers ? GLSL_NOISE_HELPERS : ''}`
      )
      .replace(
        '#include <normal_fragment_begin>',
        keepDoubleSideNormal
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        ${meadowCode}
        ${seasonLandCode}
        ${snowCode}`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        ${roofMaskCode}`
      )
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
        ${warmCoolCode}
        ${cloudShadowCode}
        ${sssCode}
        ${rimCode}`
      );
  };

  mat.needsUpdate = true;
  return mat;
}

let cachedPaintTex: THREE.CanvasTexture | null = null;

/** 低对比大尺度柔和手绘水彩笔触纹理（严禁高频噪点，用于地形与建筑墙面极淡调制） */
export function paintNoiseTexture(repeat = 1): THREE.CanvasTexture {
  if (!cachedPaintTex) {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#f8f8f6';
    ctx.fillRect(0, 0, size, size);

    // 仅绘制大尺度柔和笔触斑块（无缝环绕）
    for (let i = 0; i < 64; i++) {
      const x = (i * 137) % size;
      const y = (i * 223) % size;
      const r = 64 + (i % 4) * 24;
      const light = i % 2 === 0;
      const col = light ? 'rgba(255, 255, 250, 0.08)' : 'rgba(218, 224, 214, 0.08)';
      for (const ox of [-size, 0, size]) {
        for (const oy of [-size, 0, size]) {
          if (x + ox + r < 0 || x + ox - r > size || y + oy + r < 0 || y + oy - r > size) continue;
          const g = ctx.createRadialGradient(x + ox, y + oy, 8, x + ox, y + oy, r);
          g.addColorStop(0, col);
          g.addColorStop(1, 'rgba(248, 248, 246, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    const base = new THREE.CanvasTexture(canvas);
    base.colorSpace = THREE.SRGBColorSpace;
    base.wrapS = THREE.RepeatWrapping;
    base.wrapT = THREE.RepeatWrapping;
    base.needsUpdate = true;
    cachedPaintTex = base;
  }

  if (repeat === 1) return cachedPaintTex;
  const cloned = cachedPaintTex.clone();
  cloned.repeat.set(repeat, repeat);
  cloned.needsUpdate = true;
  return cloned;
}

let cachedBumpTex: THREE.CanvasTexture | null = null;

/** 细腻微缩建筑石膏/石材微粒凹凸贴图（PBR 表面触感） */
export function createMicroBumpTexture(repeat = 1): THREE.CanvasTexture {
  if (!cachedBumpTex) {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const h1 = Math.sin(x * 0.245 + Math.cos(y * 0.196) * 2.1);
        const h2 = Math.cos(y * 0.343 - Math.sin(x * 0.294) * 1.7);
        const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        const fine = (n - Math.floor(n)) - 0.5;
        const val = Math.max(0, Math.min(255, Math.round(128 + h1 * 18 + h2 * 16 + fine * 28)));
        const idx = (y * size + x) * 4;
        data[idx] = val;
        data[idx + 1] = val;
        data[idx + 2] = val;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.NoColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    cachedBumpTex = tex;
  }

  if (repeat === 1) return cachedBumpTex;
  const cloned = cachedBumpTex.clone();
  cloned.repeat.set(repeat, repeat);
  cloned.needsUpdate = true;
  return cloned;
}
