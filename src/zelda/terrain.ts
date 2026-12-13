import * as THREE from 'three';
import {
  BRIDGE_XS,
  DOCK_POS,
  DOCK_ROT_Y,
  LAND_Y,
  PLAZA_POS,
  ROAD_Y,
  getBridgeDeckY,
  getBridgeZBounds,
  getShoreSignedDistance,
  getSouthPromenadeZ,
  isFlatZone,
  northShoreZ,
  smoothstep,
  southShoreZ,
} from './layout';
import { createMicroBumpTexture, paintNoiseTexture, toonMat } from './toon';
import { blendSeasonColor, type SeasonState } from './season';

function hash2(x: number, z: number): number {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function valueNoise(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

function fbm(x: number, z: number): number {
  let v = 0;
  let amp = 0.5;
  let freq = 1.0;
  for (let i = 0; i < 4; i++) {
    v += amp * valueNoise(x * freq, z * freq);
    freq *= 2.03;
    amp *= 0.5;
  }
  return v;
}

/** 获取世界坐标 (x, z) 处精确地表高度（与地形网格顶点 100% 一致） */
export function getGroundHeight(x: number, z: number): number {
  const d = getShoreSignedDistance(x, z);
  const base = THREE.MathUtils.lerp(-3.0, LAND_Y, smoothstep(-7.0, 2.5, d));

  // 道路、广场、建筑占地强制平坦（只保留岸坡过渡）
  let height = base;
  if (d > 6.0 && !isFlatZone(x, z)) {
    const gentle = (fbm(x * 0.015, z * 0.015) - 0.35) * 1.15;
    height += Math.max(0, gentle) * smoothstep(6.0, 14.0, d);
  }

  // 远景真实连绵起伏蓝色远山（距中心 680~1150m+）
  const distFromCenter = Math.hypot(x - 60, z + 10);
  if (distFromCenter > 680) {
    const mWeight = smoothstep(680, 1150, distFromCenter);
    const ridge = fbm(x * 0.004, z * 0.004);
    const detail = fbm(x * 0.009 + 17.3, z * 0.009 - 9.1);
    height += mWeight * (48 + 112 * (ridge * 0.72 + detail * 0.28));
  }

  return height;
}

const COS_DOCK = Math.cos(DOCK_ROT_Y);
const SIN_DOCK = Math.sin(DOCK_ROT_Y);

/** 获取南岸码头或湖心岛登岛栈桥表面高度（不在码头/栈桥上返回 null） */
export function getDockHeight(x: number, z: number): number | null {
  const dx = x - DOCK_POS.x;
  const dz = z - DOCK_POS.z;
  const lx = dx * COS_DOCK - dz * SIN_DOCK;
  const lz = dx * SIN_DOCK + dz * COS_DOCK;
  if ((Math.abs(lx) <= 2.4 && lz >= -2.5 && lz <= 11.8) || (Math.abs(lx) <= 13.4 && lz >= -6.6 && lz <= -1.8)) {
    return DOCK_POS.y + 0.24;
  }
  if (x >= 240 && x <= 255 && z >= -38.5 && z <= -33.5) {
    return 0.96;
  }
  return null;
}

/** 获取跨湖拱桥桥面及引桥连续高度（未在桥面投影范围内返回 null） */
export function getBridgeSurfaceY(x: number, z: number): number | null {
  for (const bx of BRIDGE_XS) {
    if (Math.abs(x - bx) <= 5.6) {
      const { zMin, zMax } = getBridgeZBounds(bx);
      if (z >= zMin && z <= zMax) {
        return getBridgeDeckY(bx, z);
      }
    }
  }
  return null;
}

/** 判断坐标是否位于拱桥、南岸码头或湖心岛登岛栈桥等可通行人工结构上 */
export function isOnWalkableStructure(x: number, z: number): boolean {
  return getBridgeSurfaceY(x, z) !== null || getDockHeight(x, z) !== null;
}

export interface WalkableHeightOptions {
  allowBridge?: boolean;
  currentY?: number;
}

/** 获取南岸弧形观景广场或市政服务中心大广场顶面高度（防止人物脚部与鞋履沉入广场石砖） */
export function getPlazaHeight(x: number, z: number): number | null {
  if (Math.hypot(x - PLAZA_POS.x, z - PLAZA_POS.z) <= 14.8) {
    return LAND_Y + 0.24;
  }
  if (Math.abs(x + 36) <= 73 && Math.abs(z + 196) <= 48) {
    return LAND_Y + 0.28;
  }
  return null;
}

/** 获取小人/物体可站立通行高度（严格区分水上游泳与桥面行走，并贴合码头与观景广场顶面） */
export function getWalkableHeight(x: number, z: number, options: WalkableHeightOptions = {}): number {
  const allowBridge = options.allowBridge ?? true;
  if (allowBridge) {
    const bridgeY = getBridgeSurfaceY(x, z);
    if (bridgeY !== null) {
      if (options.currentY === undefined || Math.abs(bridgeY - options.currentY) <= 2.4) {
        return bridgeY;
      }
    }
  }
  const dockY = getDockHeight(x, z);
  if (dockY !== null) return dockY;
  const plazaY = getPlazaHeight(x, z);
  if (plazaY !== null) return Math.max(plazaY, getGroundHeight(x, z));
  return getGroundHeight(x, z);
}

export interface ProceduralPbrMaps {
  map: THREE.CanvasTexture;
  normalMap: THREE.DataTexture;
  roughnessMap: THREE.DataTexture;
}

/** 从无缝平铺高度场生成切线空间法线贴图（Sobel 梯度） */
function buildNormalMapFromHeight(
  height: Float32Array,
  w: number,
  h: number,
  strength: number,
  repeatX: number,
  repeatY: number
): THREE.DataTexture {
  const data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    const ym = (y - 1 + h) % h;
    const yp = (y + 1) % h;
    for (let x = 0; x < w; x++) {
      const xm = (x - 1 + w) % w;
      const xp = (x + 1) % w;
      const tl = height[ym * w + xm];
      const t = height[ym * w + x];
      const tr = height[ym * w + xp];
      const l = height[y * w + xm];
      const r = height[y * w + xp];
      const bl = height[yp * w + xm];
      const b = height[yp * w + x];
      const br = height[yp * w + xp];
      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      let nx = -dx;
      let ny = dy;
      let nz = 1.0;
      const invLen = 1 / Math.hypot(nx, ny, nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;
      const idx = (y * w + x) * 4;
      data[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/** 从灰度数组生成粗糙度 DataTexture */
function buildRoughnessMapFromValues(
  rough: Float32Array,
  w: number,
  h: number,
  repeatX: number,
  repeatY: number
): THREE.DataTexture {
  const data = new Uint8Array(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const v = Math.round(THREE.MathUtils.clamp(rough[i], 0.05, 1.0) * 255);
    data[i * 4] = v;
    data[i * 4 + 1] = v;
    data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/** 高质感 PBR 沥青公路贴图套装（细矿物骨料 + 车辙微反光 + 排水石沟 + 做旧双黄线与白虚线 + 切线法线 + 粗糙度） */
export function createStylizedRoadMaps(repeatX = 1, repeatY = 28): ProceduralPbrMaps {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  const px = img.data;
  const height = new Float32Array(w * h);
  const rough = new Float32Array(w * h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      const u = x / w;

      // 两侧暖灰排水路缘石沟带（x < 22 或 x > 490）
      const isGutter = x < 20 || x >= w - 20;
      const coarse = valueNoise(x * 0.045, y * 0.045);
      const grain = hash2(x * 1.13 + 7.1, y * 1.13 + 3.7);
      const micro = hash2(x * 2.37 + 19.3, y * 2.37 + 11.9);

      if (isGutter) {
        const blockJoint = y % 64 < 3 || x === 19 || x === w - 20;
        const blockTint = (hash2(Math.floor(y / 64) * 3.1, x < 24 ? 1 : 2) - 0.5) * 18;
        const base = blockJoint ? 76 : 148 + blockTint + (grain - 0.5) * 14;
        px[idx * 4] = THREE.MathUtils.clamp(Math.round(base * 1.03), 0, 255);
        px[idx * 4 + 1] = THREE.MathUtils.clamp(Math.round(base * 0.99), 0, 255);
        px[idx * 4 + 2] = THREE.MathUtils.clamp(Math.round(base * 0.93), 0, 255);
        px[idx * 4 + 3] = 255;
        height[idx] = blockJoint ? 0.22 : 0.78 + (grain - 0.5) * 0.08;
        rough[idx] = blockJoint ? 0.96 : 0.82;
        continue;
      }

      // 4 条温和车辙打磨微光带（让斜阳顺着车道泛出柔和油润感）
      const trackCenters = [0.16, 0.34, 0.66, 0.84];
      let trackFactor = 0;
      for (const tc of trackCenters) {
        const dist = Math.abs(u - tc);
        if (dist < 0.075) {
          trackFactor = Math.max(trackFactor, Math.cos((dist / 0.075) * Math.PI * 0.5));
        }
      }

      // 细微横向伸缩缝
      const seamDist = Math.min(y % 256, 256 - (y % 256));
      const isSeam = seamDist < 1.5;

      // 沉稳暖灰青沥青基色 + 矿物骨料微粒
      const lum = 63 + (coarse - 0.5) * 14 + (grain - 0.5) * 18 + (micro - 0.5) * 9 - trackFactor * 9 - (isSeam ? 18 : 0);
      const r = lum * 0.96;
      const g = lum * 1.01;
      const b = lum * 1.10;
      px[idx * 4] = THREE.MathUtils.clamp(Math.round(r), 0, 255);
      px[idx * 4 + 1] = THREE.MathUtils.clamp(Math.round(g), 0, 255);
      px[idx * 4 + 2] = THREE.MathUtils.clamp(Math.round(b), 0, 255);
      px[idx * 4 + 3] = 255;

      height[idx] = (isSeam ? 0.25 : 0.52) + (coarse - 0.5) * 0.14 + (grain - 0.5) * 0.26 + (micro - 0.5) * 0.12;
      rough[idx] = THREE.MathUtils.clamp(0.86 - trackFactor * 0.22 + (grain - 0.5) * 0.08 + (isSeam ? 0.12 : 0), 0.52, 0.96);
    }
  }
  ctx.putImageData(img, 0, 0);

  // 叠加柔和标线（微磨损颗粒融合，杜绝塑料贴纸感）
  const paintLine = (x0: number, y0: number, lw: number, lh: number, col: string) => {
    ctx.fillStyle = col;
    ctx.fillRect(x0, y0, lw, lh);
    for (let y = Math.max(0, Math.floor(y0)); y < Math.min(h, Math.ceil(y0 + lh)); y++) {
      for (let x = Math.max(0, Math.floor(x0)); x < Math.min(w, Math.ceil(x0 + lw)); x++) {
        const idx = y * w + x;
        height[idx] += 0.07;
        rough[idx] = Math.min(rough[idx], 0.62);
      }
    }
  };

  // 暖白边缘实线
  paintLine(24, 0, 7, h, 'rgba(238, 232, 218, 0.92)');
  paintLine(w - 31, 0, 7, h, 'rgba(238, 232, 218, 0.92)');
  // 中央暖金双黄线
  paintLine(w / 2 - 9, 0, 6, h, 'rgba(238, 190, 68, 0.95)');
  paintLine(w / 2 + 3, 0, 6, h, 'rgba(238, 190, 68, 0.95)');
  // 车道白色虚线
  for (let y = 18; y < h; y += 96) {
    paintLine(w * 0.25 - 3, y, 6, 48, 'rgba(236, 232, 222, 0.88)');
    paintLine(w * 0.75 - 3, y, 6, 48, 'rgba(236, 232, 222, 0.88)');
  }

  // 标线轻微磨损细粒
  ctx.fillStyle = 'rgba(60, 68, 78, 0.14)';
  for (let i = 0; i < 420; i++) {
    const wx = Math.floor(hash2(i * 1.7, 3.1) * w);
    const wy = Math.floor(hash2(i * 2.9, 9.7) * h);
    ctx.fillRect(wx, wy, 2, 2);
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 8;
  map.needsUpdate = true;

  const normalMap = buildNormalMapFromHeight(height, w, h, 2.2, repeatX, repeatY);
  const roughnessMap = buildRoughnessMapFromValues(rough, w, h, repeatX, repeatY);
  return { map, normalMap, roughnessMap };
}

/** 兼容旧调用：仅返回公路漫反射贴图 */
export function createStylizedRoadTexture(repeatX = 1, repeatY = 28): THREE.CanvasTexture {
  return createStylizedRoadMaps(repeatX, repeatY).map;
}

/** 《云海四境》式手工错缝青砂岩铺装石板 PBR 套装（倒角法线 + 砖缝暗角 + 石面微高光 + 暖灰/砂黄自然色差） */
export function createStylizedPlazaMaps(repeatX = 12, repeatY = 12): ProceduralPbrMaps {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const px = img.data;
  const height = new Float32Array(size * size);
  const rough = new Float32Array(size * size);

  const rows = 8;
  const rowH = size / rows; // 64px per stone course

  // 每行生成错缝无缝衔接的石板 X 分割表
  const rowCuts: number[][] = [];
  for (let r = 0; r < rows; r++) {
    const count = r % 2 === 0 ? 4 : 5;
    const baseStep = size / count;
    const offset = (r % 2 === 1 ? baseStep * 0.48 : 0) + ((r * 37) % 29);
    const cuts: number[] = [];
    for (let c = 0; c < count; c++) {
      const jitter = (hash2(r * 13.7, c * 29.3) - 0.5) * (baseStep * 0.22);
      cuts.push(((offset + c * baseStep + jitter) % size + size) % size);
    }
    cuts.sort((a, b) => a - b);
    rowCuts.push(cuts);
  }

  // 丰富柔和的暖灰砂岩/青石色板（在暖阳下透出蜜金暖意、在树荫下冷蓝清透）
  const stonePalette: Array<[number, number, number]> = [
    [220, 206, 182], // 暖米砂岩
    [206, 196, 178], // 温润青灰岩
    [228, 208, 172], // 蜜色石板
    [198, 190, 176], // 浅石板灰
    [216, 196, 166], // 浅陶暖石
    [204, 194, 174], // 风化石青
  ];

  for (let y = 0; y < size; y++) {
    const r = Math.floor(y / rowH);
    const localY = y - r * rowH;
    const distY = Math.min(localY, rowH - localY);
    const cuts = rowCuts[r];
    const nCuts = cuts.length;

    for (let x = 0; x < size; x++) {
      // 查当前像素位于本行哪一块石板内（支持 x=0/512 无缝环绕）
      let stoneIdx = nCuts - 1;
      for (let c = 0; c < nCuts; c++) {
        if (x >= cuts[c]) stoneIdx = c;
      }
      const xStart = cuts[stoneIdx];
      const xEnd = stoneIdx + 1 < nCuts ? cuts[stoneIdx + 1] : cuts[0] + size;
      const xWrapped = x < xStart ? x + size : x;
      const distX = Math.min(xWrapped - xStart, xEnd - xWrapped);

      const edgeDist = Math.min(distX, distY);
      const idx = y * size + x;
      const nCoarse = valueNoise(x * 0.04 + r * 3.1, y * 0.04 + stoneIdx * 5.7);
      const nFine = hash2(x * 1.19 + 4.3, y * 1.19 + 8.1);

      // 2.2px 深邃灰褐砖缝 + 6px 平滑石板斜角倒边
      const jointHalf = 2.0 + (nCoarse - 0.5) * 0.8;
      const bevelW = 6.5;

      if (edgeDist < jointHalf) {
        // 砖缝暗槽（低高度 + 高粗糙度 + 深暖灰）
        const jt = 78 + (nFine - 0.5) * 18;
        px[idx * 4] = Math.round(jt * 1.05);
        px[idx * 4 + 1] = Math.round(jt * 0.99);
        px[idx * 4 + 2] = Math.round(jt * 0.91);
        px[idx * 4 + 3] = 255;
        height[idx] = 0.08 + nFine * 0.06;
        rough[idx] = 0.96;
      } else {
        const pal = stonePalette[(r * 7 + stoneIdx * 11) % stonePalette.length];
        const toneShift = (hash2(r * 19.3, stoneIdx * 41.7) - 0.5) * 18;
        const bevelT = THREE.MathUtils.clamp((edgeDist - jointHalf) / bevelW, 0, 1);
        const smoothBevel = bevelT * bevelT * (3 - 2 * bevelT);

        // 砖缝旁轻微 AO 压暗 + 倒角顶棱极微亮边 + 石面天然肌理
        const edgeShade = 0.84 + smoothBevel * 0.16;
        const bevelRim = bevelT > 0.55 && bevelT < 0.98 ? 5.5 : 0;
        const surfaceVar = (nCoarse - 0.5) * 16 + (nFine - 0.5) * 9;

        px[idx * 4] = THREE.MathUtils.clamp(Math.round((pal[0] + toneShift + surfaceVar + bevelRim) * edgeShade), 0, 255);
        px[idx * 4 + 1] = THREE.MathUtils.clamp(Math.round((pal[1] + toneShift + surfaceVar + bevelRim) * edgeShade), 0, 255);
        px[idx * 4 + 2] = THREE.MathUtils.clamp(Math.round((pal[2] + toneShift + surfaceVar + bevelRim * 0.9) * edgeShade), 0, 255);
        px[idx * 4 + 3] = 255;

        const slabElevation = 0.86 + (hash2(r * 5.3, stoneIdx * 17.1) - 0.5) * 0.10;
        height[idx] = 0.14 + smoothBevel * (slabElevation - 0.14) + (nCoarse - 0.5) * 0.06 + (nFine - 0.5) * 0.025;
        // 石面磨光缎面粗糙度（0.58~0.76），斜阳下能折射出温暖光泽
        rough[idx] = THREE.MathUtils.clamp(
          0.66 + (1 - smoothBevel) * 0.24 + (nCoarse - 0.5) * 0.14,
          0.54,
          0.92
        );
      }
    }
  }
  ctx.putImageData(img, 0, 0);

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 8;
  map.needsUpdate = true;

  const normalMap = buildNormalMapFromHeight(height, size, size, 4.4, repeatX, repeatY);
  const roughnessMap = buildRoughnessMapFromValues(rough, size, size, repeatX, repeatY);
  return { map, normalMap, roughnessMap };
}

/** 兼容旧调用：仅返回广场石板漫反射贴图 */
export function createStylizedPlazaTexture(repeat = 12): THREE.CanvasTexture {
  return createStylizedPlazaMaps(repeat, repeat).map;
}

/** 码头与临水木栈道温润木板 PBR 贴图套装（木纹肌理 + 错缝木板倒角 + 铁钉点 + 粗糙度） */
export function createStylizedWoodDockMaps(repeatX = 3, repeatY = 6): ProceduralPbrMaps {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const px = img.data;
  const height = new Float32Array(size * size);
  const rough = new Float32Array(size * size);

  const planks = 10;
  const plankW = size / planks;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = y * size + x;
      const pIdx = Math.floor(x / plankW);
      const lx = x - pIdx * plankW;
      const distX = Math.min(lx, plankW - lx);

      const endJointY = ((pIdx * 173 + 91) % size);
      const distY = Math.min(Math.abs(y - endJointY), size - Math.abs(y - endJointY));
      const edgeDist = Math.min(distX, distY);

      const woodStreak = valueNoise(x * 0.24 + pIdx * 7.1, y * 0.028);
      const fineGrain = valueNoise(x * 0.55, y * 0.06);
      const plankShift = (hash2(pIdx * 11.3, y > endJointY ? 2.1 : 5.7) - 0.5) * 26;

      if (edgeDist < 2.1) {
        px[idx * 4] = 56;
        px[idx * 4 + 1] = 40;
        px[idx * 4 + 2] = 28;
        px[idx * 4 + 3] = 255;
        height[idx] = 0.08;
        rough[idx] = 0.96;
      } else {
        const bevelT = THREE.MathUtils.clamp((edgeDist - 2.1) / 4.5, 0, 1);
        const sBevel = bevelT * bevelT * (3 - 2 * bevelT);
        const grainDelta = (woodStreak - 0.5) * 24 + (fineGrain - 0.5) * 12;
        const shade = 0.85 + sBevel * 0.15;
        px[idx * 4] = THREE.MathUtils.clamp(Math.round((168 + plankShift + grainDelta) * shade), 0, 255);
        px[idx * 4 + 1] = THREE.MathUtils.clamp(Math.round((124 + plankShift * 0.78 + grainDelta * 0.78) * shade), 0, 255);
        px[idx * 4 + 2] = THREE.MathUtils.clamp(Math.round((82 + plankShift * 0.55 + grainDelta * 0.55) * shade), 0, 255);
        px[idx * 4 + 3] = 255;
        height[idx] = 0.16 + sBevel * 0.72 + (woodStreak - 0.5) * 0.09;
        rough[idx] = THREE.MathUtils.clamp(0.66 + (1 - sBevel) * 0.22 + (woodStreak - 0.5) * 0.12, 0.52, 0.92);
      }
    }
  }
  ctx.putImageData(img, 0, 0);

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = 8;
  map.needsUpdate = true;

  const normalMap = buildNormalMapFromHeight(height, size, size, 3.6, repeatX, repeatY);
  const roughnessMap = buildRoughnessMapFromValues(rough, size, size, repeatX, repeatY);
  return { map, normalMap, roughnessMap };
}

/** 生成沿南岸线蜿蜒的青石绿道曲带 + 两侧立体石路缘石与暖金导引边线 */
function buildSouthPromenadeGeometry(xStart: number, xEnd: number, width: number, stepX = 2.5): {
  deckGeo: THREE.BufferGeometry;
  curbGeo: THREE.BufferGeometry;
  trimGeo: THREE.BufferGeometry;
} {
  const hw = width * 0.5;
  const curbW = 0.34;
  const curbH = 0.16;
  const trimW = 0.13;
  const deckPos: number[] = [];
  const deckUv: number[] = [];
  const deckIdx: number[] = [];
  const curbPos: number[] = [];
  const curbIdx: number[] = [];
  const trimPos: number[] = [];
  const trimIdx: number[] = [];

  const pushStripSegment = (xs: number[]) => {
    if (xs.length < 2) return;
    let distAcc = 0;
    const baseDeckV = deckPos.length / 3;
    const baseTrimV = trimPos.length / 3;

    const pts: Array<{ x: number; z: number; nx: number; nz: number; y: number; dist: number }> = [];
    for (let i = 0; i < xs.length; i++) {
      const x = xs[i];
      const z = getSouthPromenadeZ(x);
      const xPrev = xs[Math.max(0, i - 1)];
      const xNext = xs[Math.min(xs.length - 1, i + 1)];
      const tx = xNext - xPrev || 1;
      const tz = getSouthPromenadeZ(xNext) - getSouthPromenadeZ(xPrev);
      const tLen = Math.hypot(tx, tz) || 1;
      // 垂直于前进方向的法向（指向 +Z 南侧）
      const nx = -tz / tLen;
      const nz = tx / tLen;
      if (i > 0) {
        distAcc += Math.hypot(x - xs[i - 1], z - getSouthPromenadeZ(xs[i - 1]));
      }
      const y = LAND_Y + 0.055;
      pts.push({ x, z, nx, nz, y, dist: distAcc });
    }

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const vCoord = p.dist / 4.2;
      deckPos.push(p.x - p.nx * hw, p.y, p.z - p.nz * hw, p.x + p.nx * hw, p.y, p.z + p.nz * hw);
      deckUv.push(0, vCoord, 1.1, vCoord);

      // 两侧贴近路缘石的暖金细边线（如《云海四境》石路金色边线）
      for (const side of [-1, 1]) {
        const inner = hw - 0.16 - trimW;
        const outer = hw - 0.16;
        const ty = p.y + 0.012;
        trimPos.push(
          p.x + p.nx * side * inner, ty, p.z + p.nz * side * inner,
          p.x + p.nx * side * outer, ty, p.z + p.nz * side * outer
        );
      }
    }

    for (let i = 0; i < pts.length - 1; i++) {
      const i0 = baseDeckV + i * 2;
      deckIdx.push(i0, i0 + 1, i0 + 2, i0 + 1, i0 + 3, i0 + 2);

      // 两条暖金细线各 2 顶点/步，每步 4 顶点
      const t0 = baseTrimV + i * 4;
      const t1 = baseTrimV + (i + 1) * 4;
      // 北侧边线
      trimIdx.push(t0, t1, t0 + 1, t0 + 1, t1, t1 + 1);
      // 南侧边线
      trimIdx.push(t0 + 2, t0 + 3, t1 + 2, t0 + 3, t1 + 3, t1 + 2);

      // 两侧立体路缘石块面（顶面 + 外侧立面 + 内侧立面）
      const p0 = pts[i];
      const p1 = pts[i + 1];
      for (const side of [-1, 1]) {
        const rIn = hw;
        const rOut = hw + curbW;
        const yBot = LAND_Y - 0.06;
        const yTop = p0.y + curbH;
        const b = curbPos.length / 3;
        curbPos.push(
          p0.x + p0.nx * side * rIn, yBot, p0.z + p0.nz * side * rIn,
          p0.x + p0.nx * side * rIn, yTop, p0.z + p0.nz * side * rIn,
          p0.x + p0.nx * side * rOut, yTop, p0.z + p0.nz * side * rOut,
          p0.x + p0.nx * side * rOut, yBot, p0.z + p0.nz * side * rOut,
          p1.x + p1.nx * side * rIn, yBot, p1.z + p1.nz * side * rIn,
          p1.x + p1.nx * side * rIn, yTop, p1.z + p1.nz * side * rIn,
          p1.x + p1.nx * side * rOut, yTop, p1.z + p1.nz * side * rOut,
          p1.x + p1.nx * side * rOut, yBot, p1.z + p1.nz * side * rOut
        );
        if (side > 0) {
          // 顶面、内面、外面
          curbIdx.push(b + 1, b + 2, b + 5, b + 2, b + 6, b + 5);
          curbIdx.push(b + 0, b + 1, b + 4, b + 1, b + 5, b + 4);
          curbIdx.push(b + 2, b + 3, b + 6, b + 3, b + 7, b + 6);
        } else {
          curbIdx.push(b + 1, b + 5, b + 2, b + 2, b + 5, b + 6);
          curbIdx.push(b + 0, b + 4, b + 1, b + 1, b + 4, b + 5);
          curbIdx.push(b + 2, b + 6, b + 3, b + 3, b + 6, b + 7);
        }
      }
    }
  };

  // 按跨湖桥与南岸圆广场自动断开成多段干净平滑绿道
  let currentSeg: number[] = [];
  for (let x = xStart; x <= xEnd; x += stepX) {
    const z = getSouthPromenadeZ(x);
    const hitBridge = BRIDGE_XS.some((bx) => Math.abs(x - bx) < 6.4);
    const hitPlaza = Math.hypot(x - PLAZA_POS.x, z - PLAZA_POS.z) < 14.3;
    if (hitBridge || hitPlaza) {
      if (currentSeg.length >= 2) pushStripSegment(currentSeg);
      currentSeg = [];
    } else {
      currentSeg.push(x);
    }
  }
  if (currentSeg.length >= 2) pushStripSegment(currentSeg);

  const deckGeo = new THREE.BufferGeometry();
  deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(deckPos, 3));
  deckGeo.setAttribute('uv', new THREE.Float32BufferAttribute(deckUv, 2));
  deckGeo.setIndex(deckIdx);
  deckGeo.computeVertexNormals();

  const curbGeo = new THREE.BufferGeometry();
  curbGeo.setAttribute('position', new THREE.Float32BufferAttribute(curbPos, 3));
  curbGeo.setIndex(curbIdx);
  curbGeo.computeVertexNormals();

  const trimGeo = new THREE.BufferGeometry();
  trimGeo.setAttribute('position', new THREE.Float32BufferAttribute(trimPos, 3));
  trimGeo.setIndex(trimIdx);
  trimGeo.computeVertexNormals();

  return { deckGeo, curbGeo, trimGeo };
}

export interface TerrainHandle {
  group: THREE.Group;
  roadMat: THREE.MeshStandardMaterial;
  plazaMat: THREE.MeshStandardMaterial;
  roadTex: THREE.CanvasTexture;
  setRainFactor: (rain: number) => void;
  setSeason: (season: SeasonState) => void;
}

/** 构建统一连续的 2600x2600 塞尔达风格化地形 + 起伏远山 + 公路与广场 */
export function createZeldaTerrain(): TerrainHandle {
  const group = new THREE.Group();

  const size = 2600;
  const segs = 260;
  const geo = new THREE.PlaneGeometry(size, size, segs, segs);
  geo.rotateX(-Math.PI / 2);
  geo.translate(60, 0, -10);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);

  const grassBright = new THREE.Color('#6f9640');
  const grassDeep = new THREE.Color('#3b6834');
  const sandCol = new THREE.Color('#d6c89e');
  const shallowBed = new THREE.Color('#32807e');
  const deepBed = new THREE.Color('#245f78');
  const mountainCol = new THREE.Color('#5a7e92'); // 空气透视淡靛蓝远山，拉开景深层次
  const tmpCol = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = getGroundHeight(x, z);
    pos.setY(i, y);

    const d = getShoreSignedDistance(x, z);
    const patch = fbm(x * 0.012 + 3.1, z * 0.012 - 5.7);

    if (d < 0) {
      const deepT = smoothstep(-2.0, -14.0, d);
      tmpCol.copy(shallowBed).lerp(deepBed, deepT);
    } else if (d < 4.5) {
      const sandT = smoothstep(0.4, 4.5, d);
      tmpCol.copy(sandCol).lerp(grassBright, sandT);
    } else {
      tmpCol.copy(grassDeep).lerp(grassBright, smoothstep(0.28, 0.72, patch));
      const rDist = Math.hypot(x - 60, z + 10);
      if (rDist > 620) {
        tmpCol.lerp(mountainCol, smoothstep(620, 980, rDist) * 0.88);
      }
    }

    colors[i * 3] = tmpCol.r;
    colors[i * 3 + 1] = tmpCol.g;
    colors[i * 3 + 2] = tmpCol.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const terrainMat = toonMat({
    vertexColors: true,
    map: paintNoiseTexture(40),
    rim: 0.15,
    roofMask: false,
    snow: true,
    seasonLand: true,
    meadow: true,
    cloudShadow: true,
  });
  const terrainMesh = new THREE.Mesh(geo, terrainMat);
  terrainMesh.layers.set(1);
  terrainMesh.receiveShadow = true;
  group.add(terrainMesh);

  // 道路与广场高清 PBR 法线+粗糙度材质（带 polygonOffset 防止与平坦地形 Z-fighting）
  const roadMaps = createStylizedRoadMaps(1, 28);
  const roadTex = roadMaps.map;
  const roadMat = toonMat({
    color: '#ffffff',
    map: roadMaps.map,
    normalMap: roadMaps.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: roadMaps.roughnessMap,
    roughness: 0.92,
    metalness: 0.04,
    envMapIntensity: 0.72,
    rim: 0.08,
    roofMask: false,
  });
  roadMat.polygonOffset = true;
  roadMat.polygonOffsetFactor = -2;
  roadMat.polygonOffsetUnits = -2;

  const plazaMaps = createStylizedPlazaMaps(10, 10);
  const plazaMat = toonMat({
    color: '#ffffff',
    map: plazaMaps.map,
    normalMap: plazaMaps.normalMap,
    normalScale: new THREE.Vector2(1.15, 1.15),
    roughnessMap: plazaMaps.roughnessMap,
    roughness: 0.90,
    metalness: 0.04,
    envMapIntensity: 0.82,
    rim: 0.14,
    roofMask: false,
  });
  plazaMat.polygonOffset = true;
  plazaMat.polygonOffsetFactor = -1;
  plazaMat.polygonOffsetUnits = -1;

  // 南岸亲水石板绿道专用材质（按 1:1 比例平铺错缝大砂岩板）
  const promenadeMaps = createStylizedPlazaMaps(1, 1);
  const promenadeMat = toonMat({
    color: '#ffffff',
    map: promenadeMaps.map,
    normalMap: promenadeMaps.normalMap,
    normalScale: new THREE.Vector2(1.25, 1.25),
    roughnessMap: promenadeMaps.roughnessMap,
    roughness: 0.88,
    metalness: 0.04,
    envMapIntensity: 0.86,
    rim: 0.16,
    roofMask: false,
  });
  promenadeMat.polygonOffset = true;
  promenadeMat.polygonOffsetFactor = -2;
  promenadeMat.polygonOffsetUnits = -2;

  const curbMat = toonMat({
    color: '#c2b9a9',
    bumpMap: createMicroBumpTexture(12),
    bumpScale: 0.04,
    roughness: 0.78,
    metalness: 0.03,
    rim: 0.28,
    roofMask: false,
  });
  const goldTrimMat = toonMat({
    color: '#efc252',
    roughness: 0.38,
    metalness: 0.32,
    rim: 0.45,
    roofMask: false,
    snow: false,
  });

  const roadY = ROAD_Y;

  // 北侧东西向公路 (z = -148) + 双侧石质路缘石
  const northRoad = new THREE.Mesh(new THREE.PlaneGeometry(16, 920), roadMat);
  northRoad.rotation.x = -Math.PI / 2;
  northRoad.rotation.z = Math.PI / 2;
  northRoad.position.set(10, roadY, -148);
  northRoad.receiveShadow = true;
  group.add(northRoad);
  for (const cz of [-148 - 8.22, -148 + 8.22]) {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(920, 0.22, 0.42), curbMat);
    curb.position.set(10, LAND_Y + 0.11, cz);
    curb.receiveShadow = true;
    curb.castShadow = true;
    group.add(curb);
  }

  // 南侧双向主干道（北幅 z=102，南幅 z=118）+ 路缘石 + 中央绿化带（z=110）
  const roadWestbound = new THREE.Mesh(new THREE.PlaneGeometry(10.6, 840), roadMat);
  roadWestbound.rotation.x = -Math.PI / 2;
  roadWestbound.rotation.z = Math.PI / 2;
  roadWestbound.position.set(35, roadY, 102);
  roadWestbound.receiveShadow = true;

  const roadEastbound = new THREE.Mesh(new THREE.PlaneGeometry(10.6, 840), roadMat);
  roadEastbound.rotation.x = -Math.PI / 2;
  roadEastbound.rotation.z = Math.PI / 2;
  roadEastbound.position.set(35, roadY, 118);
  roadEastbound.receiveShadow = true;

  for (const cz of [102 - 5.52, 102 + 5.52, 118 - 5.52, 118 + 5.52]) {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(840, 0.22, 0.40), curbMat);
    curb.position.set(35, LAND_Y + 0.11, cz);
    curb.receiveShadow = true;
    group.add(curb);
  }

  const medianMat = toonMat({ color: '#4c7f38', rim: 0.22, roofMask: false });
  const roadMedian = new THREE.Mesh(new THREE.BoxGeometry(840, 0.26, 3.0), medianMat);
  roadMedian.position.set(35, LAND_Y + 0.13, 110);
  roadMedian.receiveShadow = true;
  group.add(roadWestbound, roadEastbound, roadMedian);

  // 南岸蜿蜒亲水青石绿道（带两侧立体路缘石与暖金导引细线）
  const prom = buildSouthPromenadeGeometry(-245, 225, 4.4, 2.5);
  const promDeck = new THREE.Mesh(prom.deckGeo, promenadeMat);
  promDeck.receiveShadow = true;
  const promCurbs = new THREE.Mesh(prom.curbGeo, curbMat);
  promCurbs.castShadow = true;
  promCurbs.receiveShadow = true;
  const promTrim = new THREE.Mesh(prom.trimGeo, goldTrimMat);
  promTrim.receiveShadow = true;
  group.add(promDeck, promCurbs, promTrim);

  // 4 座跨湖桥南北地面引道（精确对接桥面引桥起止点 zMax/zMin，零落差无缝衔接）
  for (const bx of BRIDGE_XS) {
    const { zMin, zMax } = getBridgeZBounds(bx);
    if (102 > zMax) {
      const sLen = 102 - zMax + 0.8;
      const southLink = new THREE.Mesh(new THREE.PlaneGeometry(10.6, sLen), roadMat);
      southLink.rotation.x = -Math.PI / 2;
      southLink.position.set(bx, roadY + 0.004, zMax - 0.4 + sLen * 0.5);
      southLink.receiveShadow = true;
      group.add(southLink);
    }
    if (zMin > -148) {
      const nLen = zMin - (-148) + 0.8;
      const northLink = new THREE.Mesh(new THREE.PlaneGeometry(10.6, nLen), roadMat);
      northLink.rotation.x = -Math.PI / 2;
      northLink.position.set(bx, roadY + 0.004, -148 + nLen * 0.5 - 0.4);
      northLink.receiveShadow = true;
      group.add(northLink);
    }
  }

  // 市政服务中心广场台地（放大至 146x96 以衬托北岸宏伟政务大厅）
  const adminPlaza = new THREE.Mesh(new THREE.BoxGeometry(146, 0.28, 96), plazaMat);
  adminPlaza.position.set(-36, LAND_Y + 0.14, -196);
  adminPlaza.receiveShadow = true;
  group.add(adminPlaza);

  // 南岸弧形观景小广场（外圈立体石缘石 + 暖金镶嵌环）
  const southPlaza = new THREE.Mesh(new THREE.CylinderGeometry(14.5, 15.0, 0.24, 48), plazaMat);
  southPlaza.position.set(PLAZA_POS.x, LAND_Y + 0.12, PLAZA_POS.z);
  southPlaza.receiveShadow = true;
  const southPlazaCurb = new THREE.Mesh(new THREE.TorusGeometry(14.55, 0.20, 8, 56), curbMat);
  southPlazaCurb.rotation.x = Math.PI * 0.5;
  southPlazaCurb.position.set(PLAZA_POS.x, LAND_Y + 0.22, PLAZA_POS.z);
  southPlazaCurb.receiveShadow = true;
  const southPlazaGoldRing = new THREE.Mesh(new THREE.RingGeometry(13.65, 13.85, 56), goldTrimMat);
  southPlazaGoldRing.rotation.x = -Math.PI * 0.5;
  southPlazaGoldRing.position.set(PLAZA_POS.x, LAND_Y + 0.248, PLAZA_POS.z);
  group.add(southPlaza, southPlazaCurb, southPlazaGoldRing);

  const dryRoadCol = new THREE.Color('#ffffff');
  const wetRoadCol = new THREE.Color('#92a3b8');
  const medianSpring = new THREE.Color('#5fa344');
  const medianSummer = new THREE.Color('#4c7f38');
  const medianAutumn = new THREE.Color('#c29038');
  const medianWinter = new THREE.Color('#dde9f5');

  return {
    group,
    roadMat,
    plazaMat,
    roadTex,
    setRainFactor(rain: number) {
      roadMat.color.copy(dryRoadCol).lerp(wetRoadCol, rain);
      roadMat.roughness = THREE.MathUtils.lerp(0.92, 0.40, rain);
      plazaMat.roughness = THREE.MathUtils.lerp(0.90, 0.42, rain);
      promenadeMat.roughness = THREE.MathUtils.lerp(0.88, 0.40, rain);
    },
    setSeason(season: SeasonState) {
      blendSeasonColor(medianMat.color, medianSpring, medianSummer, medianAutumn, medianWinter, season.weights);
    },
  };
}
