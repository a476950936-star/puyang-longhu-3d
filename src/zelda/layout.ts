import * as THREE from 'three';

export const WATER_LEVEL = 0;
export const LAND_Y = 1.3;
export const ROAD_Y = LAND_Y + 0.04;

export const BRIDGE_XS = [-255, -165, -70, 32] as const;

export const ADMIN_CENTER_ORIGIN = new THREE.Vector3(-42, LAND_Y, -196);
export const NORTH_PENINSULA_ORIGIN = new THREE.Vector3(106, LAND_Y, -62);
export const FOUNTAIN_ORIGIN = new THREE.Vector3(152, 0, 34);
export const PAVILION_POS = new THREE.Vector3(71, LAND_Y + 0.1, 61.5);
export const DOCK_POS = new THREE.Vector3(78, 0.72, 49.5);
export const DOCK_ROT_Y = 0.28;
export const PLAZA_POS = new THREE.Vector3(78, LAND_Y + 0.06, 74);

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** 龙湖北岸有机岸线 Z(x)（-Z = 北，+Z = 南） */
export function northShoreZ(x: number): number {
  const westNorth = -54.0 + 2.2 * Math.sin(x * 0.016);
  const peninsulaBulge = 11.5 * Math.sin(smoothstep(35.0, 155.0, x) * Math.PI);
  const eastBayOpen = -120.0 * smoothstep(125.0, 265.0, x);
  return westNorth + peninsulaBulge + eastBayOpen;
}

/** 龙湖南岸有机岸线 Z(x) */
export function southShoreZ(x: number): number {
  const westSouth = 54.0 + 2.0 * Math.sin(x * 0.015);
  const eastWiden = 28.0 * smoothstep(38.0, 260.0, x);
  return westSouth + eastWiden;
}

/** 龙湖南岸亲水青石漫步/骑行绿道中心线 Z(x) */
export function getSouthPromenadeZ(x: number): number {
  return southShoreZ(x) + 12.6;
}

/** 湖心岛内部判断（中心 (285, -46)，半径 (43, 21)） */
export function isInsideIsland(x: number, z: number): boolean {
  const dx = x - 285.0;
  const dz = z + 46.0;
  if (Math.abs(dx) > 56 || Math.abs(dz) > 30) return false;
  const a = Math.atan2(dz, dx);
  const mod = 1.0 + 0.14 * Math.sin(a * 3.0) + 0.08 * Math.cos(a * 5.0);
  const nx = dx / (43.0 * mod);
  const nz = dz / (21.0 * mod);
  return nx * nx + nz * nz <= 1.0;
}

/** 判断世界坐标 (x, z) 是否位于龙湖水域内 */
export function isWater(x: number, z: number): boolean {
  if (x < -360 || x > 485) return false;
  if (z <= northShoreZ(x) || z >= southShoreZ(x)) return false;
  if (isInsideIsland(x, z)) return false;
  return true;
}

/** 获取桥梁南北引桥起止 Z 与水域岸线 Z（含两侧 22m 缓坡引桥，与地面公路零落差平顺衔接） */
export function getBridgeZBounds(bx: number): { zMin: number; zMax: number; nShore: number; sShore: number } {
  const nShore = northShoreZ(bx);
  const sShore = southShoreZ(bx);
  return {
    nShore,
    sShore,
    zMin: nShore - 22,
    zMax: sShore + 22,
  };
}

/** 跨湖拱桥 + 引桥连续平滑高度曲线（两端精确归平至 ROAD_Y = 1.34，零断层台阶） */
export function getBridgeDeckY(bx: number, z: number): number {
  const { zMin, zMax } = getBridgeZBounds(bx);
  if (z <= zMin || z >= zMax) return ROAD_Y;
  const t = (z - zMin) / (zMax - zMin);
  return ROAD_Y + 4.85 * Math.pow(Math.sin(t * Math.PI), 1.35);
}

/** 判断坐标 (x, z) 是否位于任意跨湖拱桥及引桥路面上（用于单车与行人无阻上桥） */
export function isOnBridgeRoad(x: number, z: number): boolean {
  for (const bx of BRIDGE_XS) {
    if (Math.abs(x - bx) <= 5.6) {
      const { zMin, zMax } = getBridgeZBounds(bx);
      if (z >= zMin && z <= zMax) return true;
    }
  }
  return false;
}

/** 获取指定桥梁及前后地面道路的连续高度（供过桥车辆与单车使用） */
export function getContinuousBridgeRoadY(bx: number, z: number): number {
  return getBridgeDeckY(bx, z);
}

/** 获取全部 4 座跨湖桥的 16 个水中桥墩坐标 */
export function getAllPiers(): THREE.Vector2[] {
  const piers: THREE.Vector2[] = [];
  const pierOffsets = [-0.33, -0.155, 0.155, 0.33];
  for (const bx of BRIDGE_XS) {
    const nz = northShoreZ(bx) - 2;
    const sz = southShoreZ(bx) + 2;
    const spanLen = sz - nz;
    const centerZ = (nz + sz) * 0.5;
    for (const pf of pierOffsets) {
      piers.push(new THREE.Vector2(bx, centerZ + pf * spanLen));
    }
  }
  return piers;
}

// ============================================================================
// 1m 分辨率两遍 Chamfer 有符号距离场（陆地为正，水域为负，截断 ±40m）
// ============================================================================
const SDF_X_MIN = -440;
const SDF_X_MAX = 580;
const SDF_Z_MIN = -320;
const SDF_Z_MAX = 240;
const SDF_W = SDF_X_MAX - SDF_X_MIN + 1; // 1021
const SDF_H = SDF_Z_MAX - SDF_Z_MIN + 1; // 561
const SDF_CLAMP = 40;

let cachedSdfField: Float32Array | null = null;

function computeChamferDistance(mask: Uint8Array, w: number, h: number): Float32Array {
  const dist = new Float32Array(w * h);
  const INF = 1e6;
  for (let i = 0; i < w * h; i++) {
    dist[i] = mask[i] ? 0 : INF;
  }
  const diag = 1.41421356;
  // Pass 1: top-left -> bottom-right
  for (let y = 0; y < h; y++) {
    const row = y * w;
    for (let x = 0; x < w; x++) {
      const idx = row + x;
      let d = dist[idx];
      if (d === 0) continue;
      if (x > 0) d = Math.min(d, dist[idx - 1] + 1);
      if (y > 0) {
        d = Math.min(d, dist[idx - w] + 1);
        if (x > 0) d = Math.min(d, dist[idx - w - 1] + diag);
        if (x < w - 1) d = Math.min(d, dist[idx - w + 1] + diag);
      }
      dist[idx] = d;
    }
  }
  // Pass 2: bottom-right -> top-left
  for (let y = h - 1; y >= 0; y--) {
    const row = y * w;
    for (let x = w - 1; x >= 0; x--) {
      const idx = row + x;
      let d = dist[idx];
      if (d === 0) continue;
      if (x < w - 1) d = Math.min(d, dist[idx + 1] + 1);
      if (y < h - 1) {
        d = Math.min(d, dist[idx + w] + 1);
        if (x > 0) d = Math.min(d, dist[idx + w - 1] + diag);
        if (x < w - 1) d = Math.min(d, dist[idx + w + 1] + diag);
      }
      dist[idx] = d;
    }
  }
  return dist;
}

function getSdfField(): Float32Array {
  if (cachedSdfField) return cachedSdfField;
  const total = SDF_W * SDF_H;
  const waterMask = new Uint8Array(total);
  const landMask = new Uint8Array(total);
  for (let iz = 0; iz < SDF_H; iz++) {
    const z = SDF_Z_MIN + iz;
    const row = iz * SDF_W;
    for (let ix = 0; ix < SDF_W; ix++) {
      const x = SDF_X_MIN + ix;
      const wFlag = isWater(x, z) ? 1 : 0;
      waterMask[row + ix] = wFlag;
      landMask[row + ix] = wFlag ? 0 : 1;
    }
  }
  const distToWater = computeChamferDistance(waterMask, SDF_W, SDF_H);
  const distToLand = computeChamferDistance(landMask, SDF_W, SDF_H);
  const signed = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    const s = waterMask[i] ? -distToLand[i] : distToWater[i];
    signed[i] = THREE.MathUtils.clamp(s, -SDF_CLAMP, SDF_CLAMP);
  }
  cachedSdfField = signed;
  return signed;
}

/** 双线性采样岸线有符号距离（陆地 > 0，水体 < 0，网格外返回 +40） */
export function getShoreSignedDistance(x: number, z: number): number {
  if (x <= SDF_X_MIN || x >= SDF_X_MAX || z <= SDF_Z_MIN || z >= SDF_Z_MAX) {
    return SDF_CLAMP;
  }
  const field = getSdfField();
  const fx = x - SDF_X_MIN;
  const fz = z - SDF_Z_MIN;
  const x0 = Math.floor(fx);
  const z0 = Math.floor(fz);
  const x1 = Math.min(SDF_W - 1, x0 + 1);
  const z1 = Math.min(SDF_H - 1, z0 + 1);
  const tx = fx - x0;
  const tz = fz - z0;
  const d00 = field[z0 * SDF_W + x0];
  const d10 = field[z0 * SDF_W + x1];
  const d01 = field[z1 * SDF_W + x0];
  const d11 = field[z1 * SDF_W + x1];
  const d0 = d00 + (d10 - d00) * tx;
  const d1 = d01 + (d11 - d01) * tx;
  return d0 + (d1 - d0) * tz;
}

/** 为水体着色器生成岸线有符号距离场贴图（R = clamp(d, -32, 32) / 64 + 0.5） */
export const SHORE_TEX_BOUNDS = {
  xMin: SDF_X_MIN,
  xMax: SDF_X_MAX,
  zMin: SDF_Z_MIN,
  zMax: SDF_Z_MAX,
};

export function createShoreDistanceTexture(): THREE.DataTexture {
  const field = getSdfField();
  const data = new Uint8Array(SDF_W * SDF_H * 4);
  for (let i = 0; i < SDF_W * SDF_H; i++) {
    const norm = THREE.MathUtils.clamp(field[i], -32, 32) / 64 + 0.5;
    const v = Math.round(norm * 255);
    data[i * 4] = v;
    data[i * 4 + 1] = v;
    data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, SDF_W, SDF_H, THREE.RGBAFormat);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.flipY = false;
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// 建筑布局数据结构（严守参考图 14 张校对后的空间坐标）
// ============================================================================
export interface BuildingSpec {
  x: number;
  z: number;
  w: number;
  h: number;
  d: number;
  style: 'warm-residential' | 'grey-residential' | 'glass-office';
  variant: 'slab' | 'stepped-tower' | 'l-wing' | 'twin-crown';
  rotY?: number;
}

export const WEST_WATERFRONT_SPECS: Array<{ x: number; w: number; d: number; tiers: number; yaw: number }> = [
  { x: -242, w: 32, d: 17, tiers: 3, yaw: 0.04 },
  { x: -206, w: 28, d: 15, tiers: 2, yaw: -0.02 },
  { x: -138, w: 34, d: 17, tiers: 3, yaw: 0.03 },
  { x: -102, w: 28, d: 16, tiers: 3, yaw: -0.04 },
  { x: -46, w: 32, d: 15, tiers: 2, yaw: 0.0 },
  { x: -10, w: 26, d: 15, tiers: 2, yaw: 0.04 },
];

export const PENINSULA_WATERFRONT_SPECS: Array<{ lx: number; lz: number; yaw: number; w: number; d: number; tiers: number }> = [
  { lx: -46, lz: 4, yaw: -0.14, w: 26, d: 15, tiers: 3 },
  { lx: -20, lz: -2, yaw: 0.04, w: 24, d: 14, tiers: 2 },
  { lx: 6, lz: -4, yaw: 0.16, w: 28, d: 15, tiers: 3 },
  { lx: 34, lz: 4, yaw: 0.34, w: 25, d: 15, tiers: 4 },
  { lx: 58, lz: -14, yaw: 0.52, w: 24, d: 14, tiers: 3 },
];

export const NORTH_SHORE_TOWER_SPECS: BuildingSpec[] = [
  { x: -232, z: -108, w: 24, h: 48, d: 12, style: 'warm-residential', variant: 'stepped-tower' },
  { x: -198, z: -116, w: 22, h: 56, d: 13, style: 'warm-residential', variant: 'l-wing' },
  { x: -160, z: -108, w: 25, h: 58, d: 12, style: 'warm-residential', variant: 'twin-crown' },
  { x: -124, z: -116, w: 22, h: 46, d: 12, style: 'warm-residential', variant: 'slab' },
  { x: 14, z: -102, w: 24, h: 54, d: 13, style: 'warm-residential', variant: 'stepped-tower' },
  { x: 86, z: -98, w: 24, h: 66, d: 15, style: 'glass-office', variant: 'twin-crown', rotY: -0.15 },
  { x: 118, z: -108, w: 23, h: 58, d: 14, style: 'warm-residential', variant: 'l-wing', rotY: -0.25 },
  { x: 148, z: -122, w: 26, h: 70, d: 16, style: 'glass-office', variant: 'twin-crown', rotY: -0.35 },
  { x: 178, z: -146, w: 24, h: 56, d: 13, style: 'warm-residential', variant: 'stepped-tower', rotY: -0.42 },
  { x: 132, z: -138, w: 22, h: 50, d: 12, style: 'warm-residential', variant: 'slab' },
  { x: 96, z: -134, w: 22, h: 48, d: 13, style: 'warm-residential', variant: 'l-wing' },
];

export const FAR_NORTH_TOWER_SPECS: BuildingSpec[] = [
  { x: -210, z: -242, w: 24, h: 46, d: 12, style: 'warm-residential', variant: 'slab' },
  { x: -165, z: -246, w: 25, h: 54, d: 13, style: 'warm-residential', variant: 'stepped-tower' },
  { x: 46, z: -240, w: 24, h: 56, d: 12, style: 'warm-residential', variant: 'twin-crown' },
  { x: 94, z: -244, w: 26, h: 60, d: 13, style: 'warm-residential', variant: 'l-wing' },
  { x: 146, z: -242, w: 24, h: 50, d: 12, style: 'warm-residential', variant: 'stepped-tower' },
];

export function buildSouthResidentialSpecs(): BuildingSpec[] {
  const specs: BuildingSpec[] = [];
  const variants: Array<BuildingSpec['variant']> = ['stepped-tower', 'l-wing', 'twin-crown', 'slab'];
  const southRowsZ = [144, 182, 220];
  for (let rIdx = 0; rIdx < southRowsZ.length; rIdx++) {
    const rz = southRowsZ[rIdx];
    for (let x = -235; x <= 325; x += 44) {
      const staggerX = x + (rIdx % 2) * 20;
      const hash = Math.abs(x * 13 + rIdx * 29);
      const height = 46 + (hash % 7) * 5.2;
      const w = 21 + (hash % 4) * 2.6;
      const d = 10.5 + ((hash >> 2) % 3) * 1.4;
      specs.push({
        x: staggerX,
        z: rz + (x % 3) * 3.5,
        w,
        h: height,
        d,
        style: hash % 9 === 0 ? 'glass-office' : 'warm-residential',
        variant: variants[(hash + rIdx) % variants.length],
        rotY: ((hash % 3) - 1) * 0.05,
      });
    }
  }
  return specs;
}

const ALL_BUILDING_SPECS_CACHE: BuildingSpec[] = [
  ...NORTH_SHORE_TOWER_SPECS,
  ...FAR_NORTH_TOWER_SPECS,
  ...buildSouthResidentialSpecs(),
];

export function getAllUrbanBuildingSpecs(): BuildingSpec[] {
  return ALL_BUILDING_SPECS_CACHE;
}

export interface CC0CityPlacement {
  asset: string;
  x: number;
  z: number;
  scale: number;
  rotY: number;
  plinthW: number;
  plinthD: number;
  tint: string;
}

export const CC0_CITY_PLACEMENTS: CC0CityPlacement[] = [
  { asset: 'city/commercial/building-a.glb', x: -176, z: -76, scale: 8.5, rotY: 0.02, plinthW: 18, plinthD: 18, tint: '#f4f7fa' },
  { asset: 'city/commercial/building-c.glb', x: -72, z: -74, scale: 8.5, rotY: -0.05, plinthW: 18, plinthD: 18, tint: '#e8b8a2' },
  { asset: 'city/commercial/building-d.glb', x: 18, z: -72, scale: 8.5, rotY: 0.04, plinthW: 18, plinthD: 18, tint: '#dce5ec' },
  { asset: 'city/commercial/building-e.glb', x: 184, z: -102, scale: 9.2, rotY: -0.32, plinthW: 20, plinthD: 20, tint: '#f5f7fa' },
  { asset: 'city/commercial/building-g.glb', x: 214, z: -120, scale: 9.0, rotY: -0.45, plinthW: 20, plinthD: 20, tint: '#f7f4ec' },
  { asset: 'city/commercial/building-skyscraper-a.glb', x: 238, z: -158, scale: 11.5, rotY: -0.25, plinthW: 22, plinthD: 22, tint: '#dde6ef' },
  { asset: 'city/commercial/building-skyscraper-b.glb', x: 274, z: -162, scale: 11.5, rotY: 0.12, plinthW: 22, plinthD: 22, tint: '#eef3ee' },
  { asset: 'city/commercial/building-skyscraper-e.glb', x: -274, z: -108, scale: 10.5, rotY: 0.08, plinthW: 20, plinthD: 20, tint: '#dce5ec' },
  { asset: 'city/suburban/building-type-a.glb', x: -282, z: 146, scale: 6.4, rotY: 0.0, plinthW: 17, plinthD: 17, tint: '#faf7f0' },
  { asset: 'city/suburban/building-type-b.glb', x: 356, z: 146, scale: 6.4, rotY: -0.15, plinthW: 17, plinthD: 17, tint: '#e8b8a2' },
  { asset: 'city/suburban/building-type-f.glb', x: 382, z: 150, scale: 6.6, rotY: 0.08, plinthW: 17, plinthD: 17, tint: '#f4f7fa' },
  { asset: 'city/suburban/building-type-h.glb', x: 368, z: 182, scale: 6.8, rotY: 0.0, plinthW: 18, plinthD: 18, tint: '#dce5ec' },
];

export type BuildingCollider =
  | { kind: 'box'; x: number; z: number; hw: number; hd: number; rotY?: number }
  | { kind: 'circle'; x: number; z: number; r: number };

let cachedColliders: BuildingCollider[] | null = null;

/** 返回全场景全部建筑实体碰撞体（含 2 层裙楼、滨水商业群、半岛圆楼、CC0 建筑、市政中心与凉亭） */
export function getAllBuildingColliders(): BuildingCollider[] {
  if (cachedColliders) return cachedColliders;
  const list: BuildingCollider[] = [];

  for (const b of ALL_BUILDING_SPECS_CACHE) {
    // 主楼底座含外扩 2 层商业裙楼（w+3.8, d+3.4）
    list.push({
      kind: 'box',
      x: b.x,
      z: b.z,
      hw: (b.w + 3.8) * 0.5 + 0.85,
      hd: (b.d + 3.4) * 0.5 + 0.85,
      rotY: b.rotY,
    });
  }

  for (const wb of WEST_WATERFRONT_SPECS) {
    const sz = getBridgeZBounds(wb.x).nShore - 16;
    list.push({ kind: 'box', x: wb.x, z: sz, hw: wb.w * 0.5 + 1.0, hd: wb.d * 0.5 + 1.0, rotY: wb.yaw });
  }

  for (const pw of PENINSULA_WATERFRONT_SPECS) {
    list.push({
      kind: 'box',
      x: NORTH_PENINSULA_ORIGIN.x + pw.lx,
      z: NORTH_PENINSULA_ORIGIN.z + pw.lz,
      hw: pw.w * 0.5 + 1.0,
      hd: pw.d * 0.5 + 1.0,
      rotY: pw.yaw,
    });
  }

  // 半岛圆弧玻璃塔楼
  list.push({ kind: 'circle', x: 52, z: -72, r: 14.2 });

  // CC0 城建与别墅资产
  for (const cp of CC0_CITY_PLACEMENTS) {
    list.push({
      kind: 'box',
      x: cp.x,
      z: cp.z,
      hw: cp.plinthW * 0.44 + 0.6,
      hd: cp.plinthD * 0.44 + 0.6,
      rotY: cp.rotY,
    });
  }

  // 市政服务中心（1.28x 容器：圆厅 + 主塔附楼）
  list.push({
    kind: 'circle',
    x: ADMIN_CENTER_ORIGIN.x - 26 * 1.28,
    z: ADMIN_CENTER_ORIGIN.z + 12 * 1.28,
    r: 22.5,
  });
  list.push({
    kind: 'box',
    x: ADMIN_CENTER_ORIGIN.x + 20 * 1.28,
    z: ADMIN_CENTER_ORIGIN.z - 6 * 1.28,
    hw: 28,
    hd: 22,
  });

  // 南岸红顶双檐亭
  list.push({ kind: 'circle', x: PAVILION_POS.x, z: PAVILION_POS.z, r: 3.8 });

  cachedColliders = list;
  return list;
}

/** 判定点 (x, z) 是否位于道路、广场、建筑占地或桥头平地（强制平滑 LAND_Y 并剔除立体草） */
export function isFlatZone(x: number, z: number): boolean {
  // 北侧东西向公路 (z = -148, 宽 16)
  if (x >= -450 && x <= 470 && Math.abs(z + 148) <= 10.5) return true;
  // 南侧双向城市主干道与中央绿化带 (z ∈ [94, 126])
  if (x >= -390 && x <= 460 && z >= 93 && z <= 127) return true;
  // 4 座跨湖桥南北引桥
  for (const bx of BRIDGE_XS) {
    if (Math.abs(x - bx) <= 8.5 && z >= -152 && z <= 108) return true;
  }
  // 市政服务中心广场台地 (center: -36, -196, 146x96)
  if (Math.abs(x + 36) <= 78 && Math.abs(z + 196) <= 52) return true;
  // 南岸亲水青石绿道（沿南岸线蜿蜒，宽 4.6m）
  if (x >= -245 && x <= 225 && Math.abs(z - getSouthPromenadeZ(x)) <= 2.95) return true;
  // 南岸观景圆广场 (78, 74, r=15) 及亭/码头周边
  if (Math.hypot(x - 78, z - 74) <= 17.5) return true;
  if (Math.hypot(x - 71, z - 61.5) <= 6.5) return true;
  // 半岛圆柱塔 (52, -72)
  if (Math.hypot(x - 52, z + 72) <= 16.5) return true;
  // 西段北岸临湖低层
  for (const wb of WEST_WATERFRONT_SPECS) {
    const sz = northShoreZ(wb.x) - 16;
    if (Math.abs(x - wb.x) <= wb.w * 0.6 + 3 && Math.abs(z - sz) <= wb.d * 0.65 + 3) return true;
  }
  // 北岸半岛退台群
  for (const pw of PENINSULA_WATERFRONT_SPECS) {
    const wx = NORTH_PENINSULA_ORIGIN.x + pw.lx;
    const wz = NORTH_PENINSULA_ORIGIN.z + pw.lz;
    if (Math.abs(x - wx) <= pw.w * 0.65 + 3 && Math.abs(z - wz) <= pw.d * 0.7 + 3) return true;
  }
  // 全部高层塔楼及住宅区占地
  for (const b of ALL_BUILDING_SPECS_CACHE) {
    if (Math.abs(x - b.x) <= b.w * 0.6 + 2.5 && Math.abs(z - b.z) <= b.d * 0.6 + 2.5) return true;
  }
  return false;
}

// ============================================================================
// 船只与游龙竹筏航线、音乐喷泉参数
// ============================================================================
export const BOAT_ROUTES_POINTS: THREE.Vector3[][] = [
  [
    new THREE.Vector3(-225, 0.08, -26),
    new THREE.Vector3(-125, 0.08, -30),
    new THREE.Vector3(-24, 0.08, -24),
    new THREE.Vector3(-115, 0.08, -21),
    new THREE.Vector3(-200, 0.08, -22),
  ],
  [
    new THREE.Vector3(-220, 0.08, 28),
    new THREE.Vector3(-130, 0.08, 24),
    new THREE.Vector3(-26, 0.08, 27),
    new THREE.Vector3(-110, 0.08, 33),
    new THREE.Vector3(-195, 0.08, 33),
  ],
  [
    new THREE.Vector3(236, 0.08, 12),
    new THREE.Vector3(315, 0.08, 24),
    new THREE.Vector3(398, 0.08, -8),
    new THREE.Vector3(375, 0.08, -96),
    new THREE.Vector3(260, 0.08, -114),
    new THREE.Vector3(238, 0.08, -32),
  ],
];

export const DRAGON_RAFT_ROUTE_POINTS: THREE.Vector3[] = [
  new THREE.Vector3(-112, 0.08, -2),
  new THREE.Vector3(-70, 0.08, 0),
  new THREE.Vector3(-18, 0.08, -2),
  new THREE.Vector3(32, 0.08, 4),
  new THREE.Vector3(56, 0.08, 22),
  new THREE.Vector3(78, 0.08, 30),
  new THREE.Vector3(106, 0.08, 24),
  new THREE.Vector3(156, 0.08, 10),
  new THREE.Vector3(204, 0.08, 0),
  new THREE.Vector3(206, 0.08, -14),
  new THREE.Vector3(145, 0.08, -12),
  new THREE.Vector3(32, 0.08, -6),
  new THREE.Vector3(-70, 0.08, -4),
  new THREE.Vector3(-112, 0.08, -11),
];

export const FOUNTAIN_SPINE_POINTS: THREE.Vector3[] = [
  new THREE.Vector3(-42, 0.22, 8),
  new THREE.Vector3(-28, 0.22, -2),
  new THREE.Vector3(-12, 0.22, 7),
  new THREE.Vector3(4, 0.22, -4),
  new THREE.Vector3(20, 0.22, 6),
  new THREE.Vector3(34, 0.22, -5),
  new THREE.Vector3(45, 0.22, 2),
];

export const FOUNTAIN_RING_SPECS = [
  { pos: new THREE.Vector3(-26, 0.2, 1), r: 5.5, height: 12.0, color: '#3bc4ff' },
  { pos: new THREE.Vector3(-6, 0.2, 2), r: 6.8, height: 15.5, color: '#38beff' },
  { pos: new THREE.Vector3(16, 0.2, 2), r: 5.6, height: 13.0, color: '#ee4c90' },
  { pos: new THREE.Vector3(35, 0.2, -1), r: 4.5, height: 10.5, color: '#42ccff' },
];

export const FOUNTAIN_WATER_LIGHTS: THREE.Vector3[] = [
  new THREE.Vector3(114, 0.5, 38),
  new THREE.Vector3(136, 0.5, 34),
  new THREE.Vector3(158, 0.5, 36),
  new THREE.Vector3(182, 0.5, 32),
  new THREE.Vector3(168, 0.5, 36),
  new THREE.Vector3(144, 0.5, 35),
];

export interface CameraPresetSpec {
  key: 'panorama' | 'east_to_west' | 'admin' | 'fountain' | 'raft';
  label: string;
  mobileLabel: string;
  pos: THREE.Vector3;
  target: THREE.Vector3;
}

export const CAMERA_PRESETS: CameraPresetSpec[] = [
  {
    key: 'panorama',
    label: '西向东全景',
    mobileLabel: '西向东',
    pos: new THREE.Vector3(-318, 86, 12),
    target: new THREE.Vector3(32, 10, -20),
  },
  {
    key: 'east_to_west',
    label: '东向西全景',
    mobileLabel: '东向西',
    pos: new THREE.Vector3(372, 88, 18),
    target: new THREE.Vector3(24, 10, -26),
  },
  {
    key: 'admin',
    label: '市政服务中心',
    mobileLabel: '市政厅',
    pos: new THREE.Vector3(-114, 50, -76),
    target: new THREE.Vector3(-34, 25, -194),
  },
  {
    key: 'fountain',
    label: '音乐喷泉与码头',
    mobileLabel: '喷泉码头',
    pos: new THREE.Vector3(38, 30, 88),
    target: new THREE.Vector3(134, 5, 26),
  },
  {
    key: 'raft',
    label: '游龙竹筏跟拍',
    mobileLabel: '游龙',
    pos: new THREE.Vector3(78, 16, 32),
    target: new THREE.Vector3(114, 2, 10),
  },
];
