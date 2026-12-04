import * as THREE from 'three';
import type { TimeOfDayState } from './sky';
import type { SeasonState } from './season';

// 共享 3 档卡通梯度贴图（暗部 105、中调 185、亮部 255，Nearest 过滤产生干净硬边层次）
const GRADIENT_DATA = new Uint8Array([105, 185, 255]);
const sharedGradientMap = new THREE.DataTexture(GRADIENT_DATA, 3, 1, THREE.RedFormat);
sharedGradientMap.minFilter = THREE.NearestFilter;
sharedGradientMap.magFilter = THREE.NearestFilter;
sharedGradientMap.generateMipmaps = false;
sharedGradientMap.needsUpdate = true;

export const toonUniforms = {
  uTime: { value: 0 },
  uSunDir: { value: new THREE.Vector3(-0.7, 0.35, 0.6).normalize() },
  uRimColor: { value: new THREE.Color('#ffe6a8') },
  uRimStrength: { value: 0.45 },
  uNight: { value: 0 },
  uSnow: { value: 0 },
  uLandTint: { value: new THREE.Color('#ffffff') },
  uLandTintMix: { value: 0 },
};

const DAY_RIM = new THREE.Color('#ffe6a8');
const SUNSET_RIM = new THREE.Color('#ffa860');
const NIGHT_RIM = new THREE.Color('#7aa8f0');

/** 随昼夜与四季同步全局卡通着色参数 */
export function updateToonUniforms(tod: TimeOfDayState, elapsed: number, season?: SeasonState): void {
  toonUniforms.uTime.value = elapsed;
  toonUniforms.uSunDir.value.copy(tod.sunDirection);
  toonUniforms.uNight.value = tod.nightFactor;

  toonUniforms.uRimColor.value
    .copy(DAY_RIM)
    .lerp(SUNSET_RIM, tod.sunsetFactor * 0.9)
    .lerp(NIGHT_RIM, tod.nightFactor);

  const dayStr = THREE.MathUtils.lerp(0.45, 0.6, tod.sunsetFactor);
  toonUniforms.uRimStrength.value = THREE.MathUtils.lerp(dayStr, 0.3, tod.nightFactor);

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
  rim?: number;
  roofMask?: boolean;
  snow?: boolean;
  seasonLand?: boolean;
  wind?: 'none' | 'tree' | 'bush';
  fog?: boolean;
}

/**
 * 创建塞尔达风格 MeshToonMaterial：
 * - 单次 onBeforeCompile 注入：InstancedMesh 世界法线与坐标、树冠微风摆动、屋顶防夜间光点、冬季顶面奶油积雪、地形四季调色、暖色太阳边缘光
 */
export function toonMat(opts: ToonMatOptions = {}): THREE.MeshToonMaterial {
  const mat = new THREE.MeshToonMaterial({
    color: opts.color ?? '#ffffff',
    gradientMap: sharedGradientMap,
    map: opts.map ?? null,
    vertexColors: opts.vertexColors ?? false,
    emissive: opts.emissive ?? '#000000',
    emissiveMap: opts.emissiveMap ?? null,
    emissiveIntensity: opts.emissiveIntensity ?? 1.0,
    aoMap: opts.aoMap ?? null,
    aoMapIntensity: opts.aoMapIntensity ?? 0.85,
    side: opts.side ?? THREE.FrontSide,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1.0,
    fog: opts.fog ?? true,
  });

  const rim = opts.rim ?? 1.0;
  const roofMask = opts.roofMask ?? true;
  const snow = opts.snow ?? true;
  const seasonLand = opts.seasonLand ?? false;
  const wind = opts.wind ?? 'none';

  const cacheKey = `zelda-toon-${rim.toFixed(2)}-${roofMask ? 1 : 0}-${snow ? 1 : 0}-${seasonLand ? 1 : 0}-${wind}`;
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
          transformed.x += sin(uZTime * 1.5 + zPhase) * 0.14 * zSwayH;
          transformed.z += cos(uZTime * 1.25 + zPhase * 0.85) * 0.10 * zSwayH;
        `
        : wind === 'bush'
          ? `
            #ifdef USE_INSTANCING
              vec4 zInstO = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            #else
              vec4 zInstO = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            #endif
            float zSwayH = smoothstep(0.25, 1.4, position.y);
            float zPhase = zInstO.x * 0.22 + zInstO.z * 0.24;
            transformed.x += sin(uZTime * 1.8 + zPhase) * 0.06 * zSwayH;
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

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uZSunDir;
        uniform vec3 uZRimColor;
        uniform float uZRimStrength;
        uniform float uZNight;
        uniform float uZSnow;
        uniform vec3 uZLandTint;
        uniform float uZLandTintMix;
        varying vec3 vZWorldNormal;
        varying vec3 vZWorldPos;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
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
