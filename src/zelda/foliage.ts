import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  ADMIN_CENTER_ORIGIN,
  BRIDGE_XS,
  NORTH_PENINSULA_ORIGIN,
  PENINSULA_WATERFRONT_SPECS,
  PLAZA_POS,
  WEST_WATERFRONT_SPECS,
  getAllUrbanBuildingSpecs,
  getShoreSignedDistance,
  getSouthPromenadeZ,
  isFlatZone,
  northShoreZ,
  southShoreZ,
} from './layout';
import { getGroundHeight } from './terrain';
import { toonMat } from './toon';
import { loadCC0GlbTemplate } from './assets';
import type { TimeOfDayState } from './sky';
import { blendSeasonColor, type SeasonState } from './season';

export interface TreeSpec {
  x: number;
  z: number;
  scale?: number;
  kind?: 'broadleaf' | 'willow' | 'autumn';
}

export interface FoliageHandle {
  group: THREE.Group;
  aoSkipObjects: THREE.Object3D[];
  treeSpecs: TreeSpec[];
  setDensity: (ratio: number) => void;
  update: (
    elapsed: number,
    tod: TimeOfDayState,
    camPos: THREE.Vector3,
    season?: SeasonState,
    playerPos?: THREE.Vector3 | null
  ) => void;
}

/** 规范化可合并几何（非索引 + 确保有 position/normal/uv） */
function prepGeo(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const out = g.index ? g.toNonIndexed() : g;
  if (!out.attributes.uv) {
    const count = out.attributes.position.count;
    out.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  out.computeVertexNormals();
  return out;
}

/** 生成饱满柔和手绘油画风叶簇 Alpha 贴图（密实叶片外缘，告别零碎纸片感） */
function createPainterlyLeafTexture(style: 'broadleaf' | 'willow' | 'pine'): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const cx = size * 0.5;
  const cy = size * 0.5;

  if (style === 'willow') {
    // 丰满垂柳枝叶幕
    for (let s = 0; s < 16; s++) {
      const sx = cx + (s - 7.5) * 22 + Math.sin(s * 2.1) * 8;
      const topY = 36 + Math.abs(s - 7.5) * 8;
      const len = 360 - Math.abs(s - 7.5) * 16;
      ctx.strokeStyle = '#eef6df';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(sx, topY);
      ctx.quadraticCurveTo(sx + Math.sin(s) * 16, topY + len * 0.55, sx + Math.sin(s * 1.4) * 10, topY + len);
      ctx.stroke();

      for (let k = 0; k < 18; k++) {
        const t = k / 17;
        const lx = sx + Math.sin(s + t * 2.2) * 10 + (k % 2 === 0 ? -11 : 11);
        const ly = topY + t * len;
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate((k % 2 === 0 ? 0.32 : -0.32) + Math.sin(s + k) * 0.14);
        ctx.fillStyle = k % 3 === 0 ? '#ffffff' : k % 3 === 1 ? '#f1f8e5' : '#e0f0ce';
        ctx.beginPath();
        ctx.ellipse(0, 0, 10, 24, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  } else if (style === 'pine') {
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2 + (i % 3) * 0.14;
      const dist = 36 + ((i * 37) % 138);
      const lx = cx + Math.cos(a) * dist;
      const ly = cy + Math.sin(a) * dist * 0.85;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(a + Math.PI * 0.5);
      ctx.fillStyle = i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#e8f2df' : '#d2e4c8';
      ctx.beginPath();
      ctx.moveTo(0, -36);
      ctx.lineTo(20, 18);
      ctx.lineTo(0, 10);
      ctx.lineTo(-20, 18);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#edf3e6';
    ctx.beginPath();
    ctx.arc(cx, cy, 98, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // 油画厚涂阔叶簇：中心实心团簇 + 外围层叠锯齿大叶片，杜绝纸片透风缝隙
    ctx.fillStyle = '#edf4e2';
    ctx.beginPath();
    ctx.arc(cx, cy, 128, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 84; i++) {
      const ring = i < 24 ? 0.34 : i < 54 ? 0.64 : 0.90;
      const a = i * 2.39996;
      const r = ring * 175 + ((i * 19) % 24);
      const lx = cx + Math.cos(a) * r;
      const ly = cy + Math.sin(a) * r * 0.92;
      const rx = 28 + ((i * 13) % 22);
      const ry = 40 + ((i * 17) % 24);

      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(a + (i % 2 === 0 ? 0.42 : -0.42));
      ctx.fillStyle = i % 4 === 0 ? '#ffffff' : i % 4 === 1 ? '#f6faf0' : i % 4 === 2 ? '#e8f1dc' : '#dae8ce';
      ctx.beginPath();
      ctx.moveTo(0, -ry);
      ctx.quadraticCurveTo(rx * 1.15, -ry * 0.2, rx * 0.78, ry * 0.68);
      ctx.quadraticCurveTo(0, ry * 1.05, -rx * 0.78, ry * 0.68);
      ctx.quadraticCurveTo(-rx * 1.15, -ry * 0.2, 0, -ry);
      ctx.fill();
      ctx.restore();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** 构造自然收拢分叉树干（枝干内收于树冠核心中，避免生硬戳出树冠） */
function buildOrganicTrunkGeo(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const main = new THREE.CylinderGeometry(0.14, 0.36, 3.65, 8);
  main.translate(0, 1.8, 0);
  parts.push(prepGeo(main));

  const branches: Array<[number, number, number, number]> = [
    [0.6, 3.25, -0.28, 0.96],
    [2.7, 3.32, 0.26, 0.94],
    [4.6, 3.18, -0.25, 0.90],
  ];
  for (const [ang, yOff, tilt, len] of branches) {
    const b = new THREE.CylinderGeometry(0.06, 0.12, len, 6);
    b.rotateZ(tilt);
    b.rotateY(ang);
    b.translate(Math.cos(ang) * 0.20, yOff, Math.sin(ang) * 0.20);
    parts.push(prepGeo(b));
  }
  return mergeGeometries(parts, false)!;
}

/** 树冠内部阴影蓬松核心体（防止叶片面片之间透空，提供柔和暗部蓝绿体积） */
function buildCanopyCoreGeo(centerY: number, radiusX: number, radiusY: number): THREE.BufferGeometry {
  const lobes: Array<[number, number, number, number]> = [
    [0, centerY, 0, 1.0],
    [radiusX * 0.45, centerY - radiusY * 0.18, radiusX * 0.25, 0.68],
    [-radiusX * 0.45, centerY - radiusY * 0.15, radiusX * 0.28, 0.68],
    [0.05, centerY - radiusY * 0.12, -radiusX * 0.42, 0.66],
    [0, centerY + radiusY * 0.38, 0, 0.65],
  ];
  const parts = lobes.map(([lx, ly, lz, sc]) => {
    const g = new THREE.IcosahedronGeometry(1.0, 1);
    g.scale(radiusX * sc, radiusY * sc, radiusX * sc);
    g.translate(lx, ly, lz);
    return prepGeo(g);
  });
  const merged = mergeGeometries(parts, false)!;
  const pos = merged.attributes.position as THREE.BufferAttribute;
  const norm = merged.attributes.normal as THREE.BufferAttribute;
  const cols = new Float32Array(pos.count * 3);
  const center = new THREE.Vector3(0, centerY, 0);
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();
  const cBot = new THREE.Color('#345f4f');
  const cTop = new THREE.Color('#649244');
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    n.subVectors(v, center);
    n.y += 0.45;
    n.normalize();
    norm.setXYZ(i, n.x, n.y, n.z);

    const t = THREE.MathUtils.clamp((v.y - (centerY - radiusY)) / (radiusY * 2.0), 0, 1);
    tmp.copy(cBot).lerp(cTop, t);
    cols[i * 3] = tmp.r;
    cols[i * 3 + 1] = tmp.g;
    cols[i * 3 + 2] = tmp.b;
  }
  merged.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return merged;
}

/** 构造双层外包 44 片手绘叶片簇蓬松树冠（球面放射法线 + 顶暖黄绿→底深翠蓝紫渐变） */
function buildPainterlyBroadleafCrownGeo(): THREE.BufferGeometry {
  const cards: THREE.BufferGeometry[] = [];
  const center = new THREE.Vector3(0, 4.85, 0);
  const cardCount = 44;

  for (let i = 0; i < cardCount; i++) {
    const t = i / cardCount;
    const phi = Math.acos(1 - 2 * ((i + 0.5) / cardCount));
    const theta = i * 2.39996;
    const rad = 1.25 + (i % 4) * 0.36;

    const px = Math.sin(phi) * Math.cos(theta) * rad * 1.15;
    const py = center.y + Math.cos(phi) * rad * 0.90 + (t < 0.25 ? 0.45 : 0);
    const pz = Math.sin(phi) * Math.sin(theta) * rad * 1.15;

    const cardSize = 2.15 + (i % 3) * 0.35;
    const g1 = new THREE.PlaneGeometry(cardSize, cardSize);
    g1.rotateX((i % 5 - 2) * 0.30);
    g1.rotateY(theta + 0.4);
    g1.rotateZ((i % 3 - 1) * 0.25);
    g1.translate(px, py, pz);
    cards.push(prepGeo(g1));
  }

  const merged = mergeGeometries(cards, false)!;
  const pos = merged.attributes.position as THREE.BufferAttribute;
  const norm = merged.attributes.normal as THREE.BufferAttribute;
  const cols = new Float32Array(pos.count * 3);

  const vtx = new THREE.Vector3();
  const nrm = new THREE.Vector3();
  const topCol = new THREE.Color('#ffffff');
  const midCol = new THREE.Color('#cbeec8');
  const shadCol = new THREE.Color('#547e88');
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    vtx.fromBufferAttribute(pos, i);
    nrm.subVectors(vtx, center);
    nrm.y += 0.55;
    nrm.normalize();
    norm.setXYZ(i, nrm.x, nrm.y, nrm.z);

    const hT = THREE.MathUtils.clamp((vtx.y - 2.6) / 4.5, 0, 1);
    if (hT < 0.5) {
      tmp.copy(shadCol).lerp(midCol, hT * 2.0);
    } else {
      tmp.copy(midCol).lerp(topCol, (hT - 0.5) * 2.0);
    }
    cols[i * 3] = tmp.r;
    cols[i * 3 + 1] = tmp.g;
    cols[i * 3 + 2] = tmp.b;
  }
  merged.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return merged;
}

/** 构造垂柳轻盈悬垂柳帘叶片簇面片（球面放射法线 + 无折痕） */
function buildPainterlyWillowCrownGeo(): THREE.BufferGeometry {
  const cards: THREE.BufferGeometry[] = [];
  const center = new THREE.Vector3(0, 4.2, 0);

  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * Math.PI * 2;
    const rad = i < 10 ? 0.72 : 1.48 + (i % 3) * 0.28;
    const h = i < 10 ? 2.55 : 3.75;
    const w = i < 10 ? 2.3 : 2.1;
    const g = new THREE.PlaneGeometry(w, h);
    g.rotateY(a + (i % 2 === 0 ? 0.22 : -0.22));
    g.rotateX(i < 10 ? 0.42 : 0.14);
    g.translate(Math.cos(a) * rad, i < 10 ? 5.15 : 3.45, Math.sin(a) * rad);
    cards.push(prepGeo(g));
  }

  const merged = mergeGeometries(cards, false)!;
  const pos = merged.attributes.position as THREE.BufferAttribute;
  const norm = merged.attributes.normal as THREE.BufferAttribute;
  const cols = new Float32Array(pos.count * 3);
  const cTop = new THREE.Color('#ffffff');
  const cBot = new THREE.Color('#648d8e');
  const c = new THREE.Color();
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    n.subVectors(v, center);
    n.y += 0.5;
    n.normalize();
    norm.setXYZ(i, n.x, n.y, n.z);

    c.copy(cBot).lerp(cTop, THREE.MathUtils.clamp((v.y - 1.9) / 4.2, 0, 1));
    cols[i * 3] = c.r;
    cols[i * 3 + 1] = c.g;
    cols[i * 3 + 2] = c.b;
  }
  merged.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return merged;
}

/** 远山松林分层叶簇面片 */
function buildPainterlyPineGeo(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let tier = 0; tier < 3; tier++) {
    const r = 2.6 - tier * 0.55;
    const y = 2.6 + tier * 2.05;
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI + tier * 0.4;
      const p = new THREE.PlaneGeometry(r * 2.1, r * 1.4);
      p.rotateY(a);
      p.rotateX(0.32);
      p.translate(0, y, 0);
      parts.push(prepGeo(p));
    }
  }
  return mergeGeometries(parts, false)!;
}

/** 构造球面外推法线的多层叶簇灌木丛（无黑线折痕） */
function buildPainterlyBushGeo(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const rad = i < 4 ? 0.16 : 0.44;
    const sz = i < 4 ? 1.22 : 0.96;
    const p = new THREE.PlaneGeometry(sz, sz);
    p.rotateX((i % 3 - 1) * 0.42);
    p.rotateY(a);
    p.translate(Math.cos(a) * rad, 0.48 + (i % 2) * 0.12, Math.sin(a) * rad);
    parts.push(prepGeo(p));
  }
  const merged = mergeGeometries(parts, false)!;
  const pos = merged.attributes.position as THREE.BufferAttribute;
  const norm = merged.attributes.normal as THREE.BufferAttribute;
  const cols = new Float32Array(pos.count * 3);
  const center = new THREE.Vector3(0, 0.35, 0);
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    n.subVectors(v, center);
    n.y += 0.35;
    n.normalize();
    norm.setXYZ(i, n.x, n.y, n.z);
    const t = THREE.MathUtils.clamp(v.y / 1.15, 0, 1);
    cols[i * 3] = 0.56 + t * 0.44;
    cols[i * 3 + 1] = 0.68 + t * 0.32;
    cols[i * 3 + 2] = 0.66 + t * 0.34;
  }
  merged.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return merged;
}

/** 平滑细分圆润青苔卵石（告别多面体棱角石头） */
function buildSmoothMossyPebbleGeo(): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(0.95, 3);
  g.scale(1.42, 0.64, 1.12);

  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    const organic = 1.0 + Math.sin(vx * 1.9 + vz * 1.4) * 0.08 + Math.cos(vz * 2.1 - vx * 1.3) * 0.06;
    const flatBottom = vy < -0.1 ? -0.1 + (vy + 0.1) * 0.25 : vy;
    pos.setXYZ(i, vx * organic, flatBottom, vz * organic);
  }
  g.computeVertexNormals();

  const norm = g.attributes.normal as THREE.BufferAttribute;
  const cols = new Float32Array(pos.count * 3);
  const stoneWarm = new THREE.Color('#7f8384');
  const stoneDeep = new THREE.Color('#4d5768');
  const mossRich = new THREE.Color('#437032');
  const mossLight = new THREE.Color('#6a983e');
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    const ny = norm.getY(i);
    const mossNoise = Math.sin(vx * 3.8 + vz * 4.3) * 0.5 + 0.5;
    const mossMask = THREE.MathUtils.smoothstep(ny, 0.32, 0.78) * THREE.MathUtils.smoothstep(mossNoise, 0.25, 0.72);
    const shadeT = THREE.MathUtils.clamp((vy + 0.2) / 0.85, 0, 1);

    tmp.copy(stoneDeep).lerp(stoneWarm, shadeT);
    if (mossMask > 0.01) {
      const mCol = mossRich.clone().lerp(mossLight, mossNoise);
      tmp.lerp(mCol, mossMask * 0.88);
    }
    cols[i * 3] = tmp.r;
    cols[i * 3 + 1] = tmp.g;
    cols[i * 3 + 2] = tmp.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return g;
}

/** 构造纤细柔和 7 叶片自然草丛原型（细长叶丝与野花齐平，彻底告别宽三角尖刺） */
function buildGrassClumpGeo(): THREE.BufferGeometry {
  const blades: THREE.BufferGeometry[] = [];
  const segs = 3;
  const bladeCount = 7;

  for (let b = 0; b < bladeCount; b++) {
    const ang = (b / bladeCount) * Math.PI * 2 + 0.35;
    const ox = Math.cos(ang) * 0.14;
    const oz = Math.sin(ang) * 0.14;
    const wBase = 0.058;
    const hTotal = 0.28 + (b % 3) * 0.045;
    const lean = 0.12 + (b % 2) * 0.05;

    const positions: number[] = [];
    const indices: number[] = [];
    const normals: number[] = [];
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);

    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      const w = wBase * (1.0 - t * 0.92);
      const y = t * hTotal;
      const bend = t * t * lean;
      const cx = ox + cosA * bend;
      const cz = oz + sinA * bend;
      const px = -sinA * w * 0.5;
      const pz = cosA * w * 0.5;
      positions.push(cx - px, y, cz - pz, cx + px, y, cz + pz);
      normals.push(0, 1, 0, 0, 1, 0);
    }
    for (let s = 0; s < segs; s++) {
      const i0 = s * 2;
      indices.push(i0, i0 + 1, i0 + 2, i0 + 1, i0 + 3, i0 + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    g.setIndex(indices);
    blades.push(prepGeo(g));
  }
  return mergeGeometries(blades, false)!;
}

/** 生成场景全部树坐标 */
function collectTreeSpecs(): TreeSpec[] {
  const trees: TreeSpec[] = [];

  for (let x = -255; x <= 360; x += 7.4) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 9.5)) continue;
    const sz = southShoreZ(x);
    const jx = Math.sin(x * 0.37) * 1.4;
    const jz = Math.cos(x * 0.53) * 1.3;
    const scMod = 0.94 + (Math.abs(Math.round(x * 3)) % 5) * 0.11;
    if (Math.abs(x - 76) > 16) {
      trees.push({ x: x + jx, z: sz + 4.8 + jz * 0.6, scale: 1.08 * scMod, kind: 'willow' });
    }
    const bandWidth = 92 - sz;
    if (bandWidth > 12) {
      const tz = sz + 4.8 + bandWidth * (0.45 + 0.18 * Math.sin(x * 0.29));
      if (!(Math.abs(x - 78) < 17 && tz < 90)) {
        trees.push({
          x: x + 2.5 - jx * 0.8,
          z: tz,
          scale: 1.06 * scMod + (Math.abs(Math.round(x)) % 3) * 0.1,
          kind: Math.abs(Math.round(x)) % 7 === 0 ? 'autumn' : 'broadleaf',
        });
      }
    }
  }

  for (let x = -250; x <= 350; x += 14) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 10)) continue;
    const j = Math.sin(x * 0.41) * 0.9;
    trees.push({ x: x + j, z: 94.5, scale: 0.96 + (Math.abs(x) % 3) * 0.08 });
    trees.push({ x: x + 6 - j, z: 126.5, scale: 0.98 + (Math.abs(x) % 4) * 0.06 });
  }

  for (let x = -250; x <= 320; x += 11) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 10)) continue;
    const nz = northShoreZ(x);
    const j = Math.sin(x * 0.31) * 1.4;
    if (!(x > -62 && x < -14) && !(x > 64 && x < 146)) {
      trees.push({ x: x + j, z: nz - 5.2 - Math.abs(j) * 0.4, scale: 1.04 + (Math.abs(x) % 4) * 0.1, kind: 'willow' });
    }
    trees.push({ x: x + 4 - j * 0.5, z: -142.5, scale: 1.05 + (Math.abs(x) % 3) * 0.08 });
  }

  for (let x = -112; x <= 38; x += 14) {
    trees.push({ x: x + Math.sin(x * 0.5) * 1.2, z: -144, scale: 1.08 });
    trees.push({ x: x - Math.cos(x * 0.4) * 1.4, z: -248, scale: 1.18 });
  }

  for (let a = 0; a < 28; a++) {
    const ang = (a / 28) * Math.PI * 2;
    const rad = 11 + (a % 4) * 6.5;
    const tx = 285 + Math.cos(ang) * rad * 1.45;
    const tz = -46 + Math.sin(ang) * rad * 0.65;
    if (Math.hypot(tx - 274, tz + 44) < 11.5) continue;
    if (tx < 260 && Math.abs(tz + 36) < 5.5) continue;
    trees.push({
      x: tx,
      z: tz,
      scale: 1.18 + (a % 3) * 0.16,
      kind: a % 4 === 0 ? 'willow' : a % 9 === 0 ? 'autumn' : 'broadleaf',
    });
  }

  for (let z = -230; z <= 240; z += 15) {
    const jx = Math.sin(z * 0.27) * 9.0;
    const jz = Math.cos(z * 0.33) * 3.5;
    trees.push({ x: 494 + jx, z: z + jz, scale: 1.55 + (Math.abs(z) % 4) * 0.22, kind: Math.abs(z) % 9 === 0 ? 'autumn' : 'broadleaf' });
    trees.push({ x: 516 - jx * 0.7, z: z + 7 - jz, scale: 1.72 });
    trees.push({ x: -365 + jx * 0.6, z: z + 4 + jz, scale: 1.52 });
  }

  return trees;
}

function createSoftMoteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  g.addColorStop(0.42, 'rgba(255, 255, 255, 0.78)');
  g.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 构造风格化 3D 向日葵几何（橄榄绿花茎 + 双叶 + 焦糖褐花盘 + 12 片暖金花瓣，顶点着色单次合批渲染） */
function buildSunflowerGeo(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const paintPart = (g: THREE.BufferGeometry, hex: string): THREE.BufferGeometry => {
    const out = prepGeo(g);
    const col = new THREE.Color(hex);
    const count = out.attributes.position.count;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = col.r;
      arr[i * 3 + 1] = col.g;
      arr[i * 3 + 2] = col.b;
    }
    out.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    return out;
  };

  // 花茎（略带自然微弯感）
  const stem = new THREE.CylinderGeometry(0.022, 0.036, 0.92, 5);
  stem.translate(0, 0.46, 0);
  parts.push(paintPart(stem, '#447232'));

  // 两片舒展向日葵叶片
  for (const [side, ly, rotY] of [
    [1, 0.34, 0.4],
    [-1, 0.50, 3.4],
  ] as const) {
    const leaf = new THREE.ConeGeometry(0.11, 0.24, 4);
    leaf.scale(1.0, 1.0, 0.28);
    leaf.rotateZ(-side * 1.08);
    leaf.rotateY(rotY);
    leaf.translate(Math.cos(rotY) * 0.08 * side, ly, Math.sin(rotY) * 0.08);
    parts.push(paintPart(leaf, '#548438'));
  }

  // 微微朝向暖阳倾斜的花盘与 12 片金黄花瓣
  const headTilt = 0.42;
  const headY = 0.94;
  const headZ = 0.05;

  const calyx = new THREE.ConeGeometry(0.15, 0.08, 8);
  calyx.rotateX(-Math.PI * 0.5 + headTilt);
  calyx.translate(0, headY - 0.01, headZ - 0.03);
  parts.push(paintPart(calyx, '#3f682d'));

  const disc = new THREE.CylinderGeometry(0.135, 0.14, 0.055, 10);
  disc.rotateX(Math.PI * 0.5 + headTilt);
  disc.translate(0, headY, headZ);
  parts.push(paintPart(disc, '#4f3018'));

  const petalCount = 12;
  for (let p = 0; p < petalCount; p++) {
    const ang = (p / petalCount) * Math.PI * 2;
    const petal = new THREE.ConeGeometry(0.052, 0.175, 4);
    petal.scale(1.0, 1.0, 0.32);
    petal.translate(0, 0.17, 0);
    petal.rotateZ(ang);
    petal.rotateX(headTilt);
    petal.translate(0, headY, headZ + 0.01);
    parts.push(paintPart(petal, p % 2 === 0 ? '#f6c830' : '#eaad24'));
  }

  return mergeGeometries(parts, false)!;
}

/** 生成 256×256 空气飘浮蒲公英种子透明羽绒伞贴图（清晰白绒伞冠 + 细梗 + 暖褐小种子） */
function createDandelionSeedTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const cx = size * 0.5;
  const crownY = 86;

  // 柔和逆光白金羽绒晕圈
  const aura = ctx.createRadialGradient(cx, crownY, 8, cx, crownY, 74);
  aura.addColorStop(0.0, 'rgba(255, 253, 242, 0.92)');
  aura.addColorStop(0.45, 'rgba(255, 250, 236, 0.44)');
  aura.addColorStop(0.82, 'rgba(255, 248, 228, 0.14)');
  aura.addColorStop(1.0, 'rgba(255, 248, 228, 0.0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, crownY, 74, 0, Math.PI * 2);
  ctx.fill();

  // 24 根放射状细白冠毛绒丝（略微上翘呈伞形）
  ctx.lineCap = 'round';
  for (let i = 0; i < 24; i++) {
    const t = i / 23;
    const ang = -Math.PI * 0.92 + t * Math.PI * 0.84;
    const len = 46 + (i % 3) * 11;
    const ex = cx + Math.cos(ang) * len;
    const ey = crownY + Math.sin(ang) * len * 0.82;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 255, 252, 0.96)' : 'rgba(255, 248, 228, 0.78)';
    ctx.lineWidth = i % 3 === 0 ? 2.4 : 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, crownY + 8);
    ctx.quadraticCurveTo(cx + Math.cos(ang) * len * 0.45, crownY + Math.sin(ang) * len * 0.25, ex, ey);
    ctx.stroke();

    // 绒丝末端细绒点
    ctx.fillStyle = 'rgba(255, 255, 250, 0.88)';
    ctx.beginPath();
    ctx.arc(ex, ey, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 纤细冠柄
  ctx.strokeStyle = 'rgba(245, 236, 210, 0.92)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(cx, crownY + 6);
  ctx.lineTo(cx, 198);
  ctx.stroke();

  // 底部暖褐小瘦果（种子尖点）
  ctx.fillStyle = '#c49658';
  ctx.beginPath();
  ctx.ellipse(cx, 206, 5.5, 13.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f6dfb0';
  ctx.beginPath();
  ctx.ellipse(cx - 1.5, 203, 2.0, 6.0, 0, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createWildflowerTuftTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  // 底部柔和草叶丛托底
  ctx.lineCap = 'round';
  for (const [bx, tx, ty, w] of [
    [128, 62, 168, 7],
    [128, 92, 152, 6],
    [128, 166, 150, 6],
    [128, 196, 170, 7],
  ]) {
    ctx.strokeStyle = '#3d6d30';
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(bx, 248);
    ctx.quadraticCurveTo((bx + tx) * 0.5, 204, tx, ty);
    ctx.stroke();
  }

  // 5 枝高低错落的绘本风多瓣野花（中心 1 朵主花 + 4 朵伴花）
  const blooms: Array<[number, number, number, number]> = [
    [128, 52, 108, 22],
    [128, 128, 68, 28],
    [128, 202, 114, 21],
    [128, 86, 146, 17],
    [128, 172, 144, 18],
  ];
  for (const [sx, tx, ty, rad] of blooms) {
    ctx.strokeStyle = '#4e7f34';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(sx, 246);
    ctx.quadraticCurveTo((sx + tx) * 0.52, (246 + ty) * 0.52, tx, ty);
    ctx.stroke();

    // 6 片略带层次阴暗的花瓣（保留白色供 instanceColor 染色）
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.25;
      ctx.save();
      ctx.translate(tx + Math.cos(a) * rad * 0.58, ty + Math.sin(a) * rad * 0.58);
      ctx.rotate(a);
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#f2efe6';
      ctx.beginPath();
      ctx.ellipse(0, 0, rad * 0.52, rad * 0.34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // 暖金花蕊中心
    ctx.fillStyle = '#e8a824';
    ctx.beginPath();
    ctx.arc(tx, ty, rad * 0.30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff0a0';
    ctx.beginPath();
    ctx.arc(tx - rad * 0.08, ty - rad * 0.08, rad * 0.14, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** 创建全套塞尔达/吉卜力植被：双层球法线树冠（绝无纸片折痕）、圆润青苔卵石、建筑绿篱、4倍高密度风吹草海与花海 */
export function createZeldaFoliage(): FoliageHandle {
  const group = new THREE.Group();
  const trees = collectTreeSpecs();

  const broadleaf = trees.filter((t) => t.kind !== 'willow');
  const willows = trees.filter((t) => t.kind === 'willow');

  const broadleafLeafTex = createPainterlyLeafTexture('broadleaf');
  const willowLeafTex = createPainterlyLeafTexture('willow');
  const pineLeafTex = createPainterlyLeafTexture('pine');

  // --- 1. 双层蓬松手绘叶片簇大树 + 垂柳（保留枝干内收与柔光芯体，receiveShadow = false 无折痕）---
  const trunkMat = toonMat({ color: '#7a5438', rim: 0.45, roofMask: false });
  const coreMat = toonMat({ vertexColors: true, rim: 0.25, roofMask: false, wind: 'tree' });
  const broadleafCrownMat = toonMat({
    map: broadleafLeafTex,
    alphaTest: 0.40,
    side: THREE.DoubleSide,
    vertexColors: true,
    foliageSSS: true,
    rim: 0.9,
    wind: 'tree',
    roofMask: false,
  });
  const willowCrownMat = toonMat({
    map: willowLeafTex,
    alphaTest: 0.36,
    side: THREE.DoubleSide,
    vertexColors: true,
    foliageSSS: true,
    rim: 0.85,
    wind: 'tree',
    roofMask: false,
  });

  const trunkGeo = buildOrganicTrunkGeo();
  const broadleafCoreGeo = buildCanopyCoreGeo(4.85, 1.15, 1.05);
  const willowCoreGeo = buildCanopyCoreGeo(4.45, 0.98, 1.05);
  const broadleafCrownGeo = buildPainterlyBroadleafCrownGeo();
  const willowCrownGeo = buildPainterlyWillowCrownGeo();

  const dummy = new THREE.Object3D();
  const tintCol = new THREE.Color();

  const spGreen = [new THREE.Color('#74a846'), new THREE.Color('#629640'), new THREE.Color('#86b850')];
  const spSakura = [new THREE.Color('#f4acc6'), new THREE.Color('#f8c6d8'), new THREE.Color('#ee96b8')];
  const suGreen = [new THREE.Color('#5c8c3c'), new THREE.Color('#467434'), new THREE.Color('#6b9944'), new THREE.Color('#3b6832')];
  const suAccent = [new THREE.Color('#df963e'), new THREE.Color('#d27e36'), new THREE.Color('#e6ae44')];
  const auColors = [new THREE.Color('#e6af36'), new THREE.Color('#dc7b2e'), new THREE.Color('#cc4e2c'), new THREE.Color('#eebc46')];
  const wiBroad = [new THREE.Color('#6c8c84'), new THREE.Color('#7694a0'), new THREE.Color('#627e7a')];

  const willowSp = new THREE.Color('#7cb04c');
  const willowSu = new THREE.Color('#689842');
  const willowAu = new THREE.Color('#d8ac42');
  const willowWi = new THREE.Color('#7c98a8');

  const pineSu = new THREE.Color('#2c5d42');
  const pineSp = new THREE.Color('#366d48');
  const pineAu = new THREE.Color('#4a643c');
  const pineWi = new THREE.Color('#4e6c72');

  const bushSu = new THREE.Color('#4a7f36');
  const bushSp = new THREE.Color('#649c42');
  const bushAu = new THREE.Color('#c68c36');
  const bushWi = new THREE.Color('#8ca4b2');

  const reedSu = new THREE.Color('#7b9648');
  const reedSp = new THREE.Color('#74a046');
  const reedAu = new THREE.Color('#c4a04e');
  const reedWi = new THREE.Color('#a8b4be');

  const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, trees.length);
  trunkInst.layers.set(1);
  trunkInst.castShadow = true;
  trunkInst.receiveShadow = false;

  const broadleafCoreInst = new THREE.InstancedMesh(broadleafCoreGeo, coreMat, Math.max(1, broadleaf.length));
  broadleafCoreInst.layers.set(1);
  broadleafCoreInst.castShadow = false;
  broadleafCoreInst.receiveShadow = false;

  const willowCoreInst = new THREE.InstancedMesh(willowCoreGeo, coreMat, Math.max(1, willows.length));
  willowCoreInst.layers.set(1);
  willowCoreInst.castShadow = false;
  willowCoreInst.receiveShadow = false;

  const broadleafInst = new THREE.InstancedMesh(broadleafCrownGeo, broadleafCrownMat, Math.max(1, broadleaf.length));
  broadleafInst.layers.set(1);
  broadleafInst.castShadow = true;
  broadleafInst.receiveShadow = false;

  const willowInst = new THREE.InstancedMesh(willowCrownGeo, willowCrownMat, Math.max(1, willows.length));
  willowInst.layers.set(1);
  willowInst.castShadow = true;
  willowInst.receiveShadow = false;

  const broadleafKinds: Array<'normal' | 'accent'> = [];

  let tIdx = 0;
  let bIdx = 0;
  let wIdx = 0;

  for (let i = 0; i < trees.length; i++) {
    const spec = trees[i];
    const y = getGroundHeight(spec.x, spec.z);
    const s = spec.scale ?? 1.0;
    const rotY = ((i * 137.5) % 360) * (Math.PI / 180);

    dummy.position.set(spec.x, y, spec.z);
    dummy.rotation.set(0, rotY, 0);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();

    trunkInst.setMatrixAt(tIdx++, dummy.matrix);
    if (spec.kind === 'willow') {
      willowCoreInst.setMatrixAt(wIdx, dummy.matrix);
      willowInst.setMatrixAt(wIdx, dummy.matrix);
      willowInst.setColorAt(wIdx, willowSu);
      wIdx++;
    } else {
      broadleafCoreInst.setMatrixAt(bIdx, dummy.matrix);
      broadleafInst.setMatrixAt(bIdx, dummy.matrix);
      const isAccent = spec.kind === 'autumn' || bIdx % 4 === 1;
      broadleafKinds.push(isAccent ? 'accent' : 'normal');
      const pal = spec.kind === 'autumn' ? suAccent : suGreen;
      broadleafInst.setColorAt(bIdx, pal[bIdx % pal.length]);
      bIdx++;
    }
  }
  trunkInst.instanceMatrix.needsUpdate = true;
  broadleafCoreInst.instanceMatrix.needsUpdate = true;
  willowCoreInst.instanceMatrix.needsUpdate = true;
  broadleafInst.instanceMatrix.needsUpdate = true;
  willowInst.instanceMatrix.needsUpdate = true;
  if (broadleafInst.instanceColor) broadleafInst.instanceColor.needsUpdate = true;
  if (willowInst.instanceColor) willowInst.instanceColor.needsUpdate = true;
  group.add(trunkInst, broadleafCoreInst, willowCoreInst, broadleafInst, willowInst);

  // --- 2. 远山针叶松林 ---
  const pineCount = 460;
  const pineGeo = buildPainterlyPineGeo();
  const pineMat = toonMat({
    color: '#397a54',
    map: pineLeafTex,
    alphaTest: 0.4,
    side: THREE.DoubleSide,
    foliageSSS: true,
    rim: 0.4,
    roofMask: false,
  });
  const pineInst = new THREE.InstancedMesh(pineGeo, pineMat, pineCount);
  pineInst.layers.set(1);
  pineInst.receiveShadow = false;
  let pFilled = 0;
  for (let i = 0; i < pineCount * 2 && pFilled < pineCount; i++) {
    const a = (i * 2.39996) % (Math.PI * 2);
    const r = 520 + ((i * 37.7) % 480);
    const px = 60 + Math.cos(a) * r;
    const pz = -10 + Math.sin(a) * r;
    if (getShoreSignedDistance(px, pz) < 30) continue;
    const py = getGroundHeight(px, pz);
    const ps = 2.2 + (i % 5) * 0.45;
    dummy.position.set(px, py - 0.3, pz);
    dummy.rotation.set(0, a, 0);
    dummy.scale.setScalar(ps);
    dummy.updateMatrix();
    pineInst.setMatrixAt(pFilled++, dummy.matrix);
  }
  pineInst.count = pFilled;
  pineInst.instanceMatrix.needsUpdate = true;
  group.add(pineInst);

  // --- 3. 路边、广场与全建筑周边低矮灌木花坛 ---
  const bushGeo = buildPainterlyBushGeo();
  const bushMat = toonMat({
    color: '#64c444',
    map: broadleafLeafTex,
    alphaTest: 0.40,
    side: THREE.DoubleSide,
    vertexColors: true,
    foliageSSS: true,
    rim: 0.85,
    wind: 'bush',
    roofMask: false,
  });
  const bushSpots: Array<[number, number, number]> = [
    [PLAZA_POS.x - 12, PLAZA_POS.z, 1.4],
    [PLAZA_POS.x + 12, PLAZA_POS.z, 1.4],
    [PLAZA_POS.x, PLAZA_POS.z + 11, 1.4],
  ];
  for (let x = -220; x <= 320; x += 16) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 10)) continue;
    bushSpots.push([x, southShoreZ(x) + 2.8, 0.98 + (Math.abs(x) % 3) * 0.16]);
    bushSpots.push([x + 7, northShoreZ(x) - 3.2, 0.95 + (Math.abs(x) % 3) * 0.14]);
  }
  // 建筑基座四周环绕低矮灌木花坛带（消除硬插草皮感）
  const allBuildings = getAllUrbanBuildingSpecs();
  for (let i = 0; i < allBuildings.length; i++) {
    const b = allBuildings[i];
    const hw = b.w * 0.5 + 3.6;
    const hd = b.d * 0.5 + 3.4;
    bushSpots.push([b.x - hw, b.z + hd, 1.25]);
    bushSpots.push([b.x + hw, b.z + hd, 1.25]);
    bushSpots.push([b.x - hw, b.z - hd, 1.25]);
    bushSpots.push([b.x + hw, b.z - hd, 1.25]);
    bushSpots.push([b.x, b.z + hd + 0.6, 1.3]);
    bushSpots.push([b.x, b.z - hd - 0.6, 1.3]);
  }
  for (const wb of WEST_WATERFRONT_SPECS) {
    const sz = northShoreZ(wb.x) - 16;
    bushSpots.push([wb.x - wb.w * 0.45, sz + wb.d * 0.5 + 2.6, 1.25]);
    bushSpots.push([wb.x + wb.w * 0.45, sz + wb.d * 0.5 + 2.6, 1.25]);
  }
  for (const pw of PENINSULA_WATERFRONT_SPECS) {
    const wx = NORTH_PENINSULA_ORIGIN.x + pw.lx;
    const wz = NORTH_PENINSULA_ORIGIN.z + pw.lz;
    bushSpots.push([wx - pw.w * 0.45, wz + pw.d * 0.5 + 2.6, 1.2]);
    bushSpots.push([wx + pw.w * 0.45, wz + pw.d * 0.5 + 2.6, 1.2]);
  }
  for (const ax of [-102, -72, 2, 30]) {
    bushSpots.push([ax, ADMIN_CENTER_ORIGIN.z + 50, 1.45]);
  }

  const bushInst = new THREE.InstancedMesh(bushGeo, bushMat, bushSpots.length);
  bushInst.layers.set(1);
  bushInst.castShadow = true;
  bushInst.receiveShadow = false;
  bushSpots.forEach(([bx, bz, bs], idx) => {
    const by = getGroundHeight(bx, bz);
    dummy.position.set(bx, by, bz);
    dummy.rotation.set(0, idx * 1.1, 0);
    dummy.scale.setScalar(bs);
    dummy.updateMatrix();
    bushInst.setMatrixAt(idx, dummy.matrix);
  });
  bushInst.instanceMatrix.needsUpdate = true;
  group.add(bushInst);

  // --- 3b. 平滑细分圆润青苔卵石（替代原棱角多面体灰石）---
  const pebbleGeo = buildSmoothMossyPebbleGeo();
  const pebbleMat = toonMat({ vertexColors: true, rim: 0.4, roofMask: false, snow: true });
  const pebbleSpots: Array<[number, number, number]> = [];
  for (let x = -240; x <= 340; x += 22) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 10)) continue;
    pebbleSpots.push([x + 3, southShoreZ(x) + 1.5, 0.72 + (Math.abs(x) % 3) * 0.34]);
    pebbleSpots.push([x + 8, southShoreZ(x) + 2.1, 0.52 + (Math.abs(x) % 2) * 0.25]);
    pebbleSpots.push([x - 5, northShoreZ(x) - 1.7, 0.78 + (Math.abs(x) % 4) * 0.28]);
  }
  // 沿南岸青石绿道两侧与观景广场外缘点缀《云海四境》式圆润青灰大岩块（柔化路缘过渡）
  for (let x = -238; x <= 218; x += 15) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 9.5)) continue;
    const pz = getSouthPromenadeZ(x);
    if (Math.hypot(x - PLAZA_POS.x, pz - PLAZA_POS.z) < 17.5) continue;
    const side = ((Math.abs(Math.round(x)) / 15) | 0) % 2 === 0 ? -1 : 1;
    const rOff = 3.4 + (Math.abs(x * 7) % 30) * 0.08;
    pebbleSpots.push([x + Math.sin(x) * 1.4, pz + side * rOff, 0.78 + (Math.abs(x) % 3) * 0.24]);
    if (Math.abs(x) % 30 < 15) {
      pebbleSpots.push([x + 1.3, pz + side * (rOff + 0.85), 0.44 + (Math.abs(x) % 2) * 0.16]);
    }
  }
  for (let a = 0; a < 10; a++) {
    const ang = (a / 10) * Math.PI * 2 + 0.2;
    const rx = PLAZA_POS.x + Math.cos(ang) * 16.4;
    const rz = PLAZA_POS.z + Math.sin(ang) * 16.4;
    if (rz > southShoreZ(rx) + 2.5 && Math.abs(rz - getSouthPromenadeZ(rx)) > 3.2) {
      pebbleSpots.push([rx, rz, 0.72 + (a % 3) * 0.22]);
    }
  }
  for (let a = 0; a < 14; a++) {
    const ang = (a / 14) * Math.PI * 2;
    pebbleSpots.push([285 + Math.cos(ang) * 38, -46 + Math.sin(ang) * 18, 0.92 + (a % 3) * 0.32]);
  }
  const pebbleInst = new THREE.InstancedMesh(pebbleGeo, pebbleMat, pebbleSpots.length);
  pebbleInst.layers.set(1);
  pebbleInst.castShadow = true;
  pebbleInst.receiveShadow = true;
  pebbleSpots.forEach(([rx, rz, rs], idx) => {
    dummy.position.set(rx, Math.max(0.14, getGroundHeight(rx, rz)), rz);
    dummy.rotation.set(0, idx * 1.7, 0);
    dummy.scale.setScalar(rs);
    dummy.updateMatrix();
    pebbleInst.setMatrixAt(idx, dummy.matrix);
  });
  pebbleInst.instanceMatrix.needsUpdate = true;
  group.add(pebbleInst);

  // 异步补充加载 CC0 精致花丛（跳过棱角岩石，关闭树叶自阴影）
  const natureSpots: Array<{ asset: string; x: number; z: number; scale: number; rotY: number }> = [
    { asset: 'nature/plant_bushDetailed.glb', x: 68, z: 68, scale: 1.8, rotY: 0.3 },
    { asset: 'nature/plant_bushDetailed.glb', x: 88, z: 68, scale: 1.8, rotY: 1.9 },
    { asset: 'nature/flower_redA.glb', x: 70, z: 64, scale: 2.3, rotY: 0.2 },
    { asset: 'nature/flower_yellowA.glb', x: 84, z: 65, scale: 2.3, rotY: 1.1 },
    { asset: 'nature/flower_purpleA.glb', x: 75, z: 84, scale: 2.3, rotY: 2.3 },
    { asset: 'nature/flower_redA.glb', x: 58, z: 61, scale: 2.3, rotY: 1.4 },
    { asset: 'nature/flower_yellowA.glb', x: 62, z: 64, scale: 2.3, rotY: 0.6 },
  ];
  for (const ns of natureSpots) {
    void loadCC0GlbTemplate(ns.asset).then((tpl) => {
      if (!tpl) return;
      const inst = tpl.clone();
      inst.traverse((c) => {
        if (c instanceof THREE.Mesh) c.receiveShadow = false;
      });
      inst.position.set(ns.x, getGroundHeight(ns.x, ns.z), ns.z);
      inst.rotation.y = ns.rotY;
      inst.scale.setScalar(ns.scale);
      group.add(inst);
    });
  }

  // --- 4. 4 倍密度风吹立体草海（220,000 株，草根颜色无缝融入地面 FBM 草块，遮住光秃绿地）---
  const MAX_GRASS = 220000;
  const grassGeo = buildGrassClumpGeo();
  const grassUniforms = THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      uTime: { value: 0 },
      uSunColor: { value: new THREE.Color('#fff5e0') },
      uSkyColor: { value: new THREE.Color('#88ccff') },
      uNight: { value: 0 },
      uCloudShadowStrength: { value: 1.0 },
      uGrassRoot: { value: new THREE.Color('#2d5d31') },
      uGrassTip: { value: new THREE.Color('#96ba48') },
      uGrassHeightScale: { value: 1.0 },
      uPlayerPos: { value: new THREE.Vector3(0, -100, 0) },
      uPlayerActive: { value: 0.0 },
    },
  ]);

  const grassMat = new THREE.ShaderMaterial({
    uniforms: grassUniforms,
    side: THREE.DoubleSide,
    fog: true,
    vertexShader: /* glsl */ `
      #include <fog_pars_vertex>
      uniform float uTime;
      uniform float uGrassHeightScale;
      uniform vec3 uPlayerPos;
      uniform float uPlayerActive;
      varying float vTip;
      varying float vWaveLight;
      varying vec2 vWorldXZ;

      void main() {
        vTip = clamp(position.y / 0.36, 0.0, 1.0);
        vec4 worldBase = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        vWorldXZ = worldBase.xz;

        vec2 windDir = normalize(vec2(0.85, 0.52));
        float waveArg = dot(worldBase.xz, windDir) * 0.055 - uTime * 1.45;
        float gust = sin(waveArg) * 0.55 + sin(waveArg * 2.1 + worldBase.x * 0.06) * 0.25 + 0.25;
        vWaveLight = clamp(gust, 0.0, 1.0);

        vec3 p = position;
        p.y *= uGrassHeightScale;
        float bend = vTip * vTip * gust * 0.24 * uGrassHeightScale;
        p.x += windDir.x * bend;
        p.z += windDir.y * bend;
        p.y -= abs(bend) * 0.14;

        if (uPlayerActive > 0.5) {
          vec2 toGrass = worldBase.xz - uPlayerPos.xz;
          float d = length(toGrass);
          if (d < 1.85 && abs(worldBase.y - uPlayerPos.y) < 2.2) {
            float push = (1.0 - smoothstep(0.25, 1.85, d)) * vTip;
            vec2 dirOut = d > 0.01 ? toGrass / d : vec2(1.0, 0.0);
            p.x += dirOut.x * push * 0.72;
            p.z += dirOut.y * push * 0.72;
            p.y *= (1.0 - push * 0.52);
          }
        }

        vec4 wp = modelMatrix * instanceMatrix * vec4(p, 1.0);
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      #include <fog_pars_fragment>
      uniform float uTime;
      uniform vec3 uSunColor;
      uniform vec3 uSkyColor;
      uniform float uNight;
      uniform float uCloudShadowStrength;
      uniform vec3 uGrassRoot;
      uniform vec3 uGrassTip;
      varying float vTip;
      varying float vWaveLight;
      varying vec2 vWorldXZ;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm2(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += a * noise2(p);
          p *= 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        // 与脚下草地 100% 同源的世界 FBM 色块，确保草根与地面无缝融为一体
        float n1 = fbm2(vWorldXZ * 0.016 + vec2(3.1, -5.7));
        float n2 = fbm2(vWorldXZ * 0.058 - vec2(11.3, 7.9));
        vec3 groundBright = vec3(0.545, 0.698, 0.275);
        vec3 groundFresh  = vec3(0.314, 0.525, 0.224);
        vec3 groundDeep   = vec3(0.176, 0.365, 0.192);
        vec3 groundCol = mix(groundDeep, groundFresh, smoothstep(0.24, 0.62, n1));
        groundCol = mix(groundCol, groundBright, smoothstep(0.46, 0.84, n1 * 0.62 + n2 * 0.38));

        vec3 seasonMix = mix(uGrassRoot, uGrassTip, smoothstep(0.08, 0.95, vTip));
        vec3 baseCol = mix(groundCol, seasonMix, smoothstep(0.05, 0.88, vTip));

        vec3 litTint = mix(uSkyColor * 0.42 + vec3(0.54), uSunColor * 1.06, 0.60);
        vec3 col = baseCol * mix(0.86, 1.12, vTip) * litTint;
        col += vec3(0.10, 0.11, 0.02) * vWaveLight * vTip * (1.0 - uNight * 0.85);

        float cf = fbm2(vWorldXZ * 0.0052 - vec2(uTime * 0.022, uTime * 0.009));
        float cMask = smoothstep(0.50, 0.70, cf) * uCloudShadowStrength;
        col *= mix(vec3(1.0), vec3(0.60, 0.72, 0.94), cMask * 0.52);

        vec3 nightCol = baseCol * vec3(0.24, 0.36, 0.54);
        col = mix(col, nightCol, uNight);

        gl_FragColor = vec4(col, 1.0);
        #include <fog_fragment>
      }
    `,
  });

  const grassInst = new THREE.InstancedMesh(grassGeo, grassMat, MAX_GRASS);
  grassInst.layers.set(1);
  grassInst.frustumCulled = false;

  let gCount = 0;
  const maxAttempts = MAX_GRASS * 10;
  for (let k = 0; k < maxAttempts && gCount < MAX_GRASS; k++) {
    // 使用 R2 低差异序列避免黄金角互补对造成的对角带状聚集，确保 220,000 株均匀铺满全岸草坪
    const rx = (k * 0.7548776662) % 1;
    const rz = (k * 0.5698402910) % 1;
    const gx = -285 + rx * 680;
    const gz = -235 + rz * 375;

    const sd = getShoreSignedDistance(gx, gz);
    if (sd < 0.75 || sd > 48) continue;
    if (isFlatZone(gx, gz)) continue;

    const gy = getGroundHeight(gx, gz);
    const sc = 0.88 + (k % 5) * 0.08;
    dummy.position.set(gx, gy - 0.03, gz);
    dummy.rotation.set(0, (k % 628) * 0.01, 0);
    // 细长柔草丛（高约 0.24~0.38m），与野花高度自然齐平
    dummy.scale.set(sc, sc * (0.90 + (k % 3) * 0.12), sc);
    dummy.updateMatrix();
    grassInst.setMatrixAt(gCount++, dummy.matrix);
  }
  grassInst.count = gCount;
  grassInst.instanceMatrix.needsUpdate = true;
  group.add(grassInst);

  // --- 5. 岸边芦苇 + 4 倍密度 14,400 株多彩野花丛（红/黄/白/紫）---
  const reedGeo = new THREE.ConeGeometry(0.06, 1.45, 4);
  reedGeo.translate(0, 0.72, 0);
  const reedMat = toonMat({ color: '#9ab858', rim: 0.75, wind: 'bush', roofMask: false });
  const reedPositions: Array<[number, number, number]> = [];
  for (let x = -300; x <= 440; x += 3.2) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 7)) continue;
    for (const sz of [northShoreZ(x) + 0.6, southShoreZ(x) - 0.6]) {
      const sd = getShoreSignedDistance(x, sz);
      if (sd >= -1.5 && sd <= 1.2 && Math.abs(Math.round(x * 7)) % 3 !== 0) {
        reedPositions.push([x + Math.sin(x) * 0.8, sz, 0.85 + (Math.abs(x) % 4) * 0.15]);
      }
    }
  }
  const reedInst = new THREE.InstancedMesh(reedGeo, reedMat, Math.max(1, reedPositions.length));
  reedInst.layers.set(1);
  reedInst.receiveShadow = false;
  reedPositions.forEach(([rx, rz, rs], idx) => {
    dummy.position.set(rx, Math.max(-0.2, getGroundHeight(rx, rz)), rz);
    dummy.rotation.set(0.08 * Math.sin(idx), idx * 0.7, 0.06 * Math.cos(idx));
    dummy.scale.setScalar(rs);
    dummy.updateMatrix();
    reedInst.setMatrixAt(idx, dummy.matrix);
  });
  reedInst.instanceMatrix.needsUpdate = true;
  group.add(reedInst);

  const flowerCount = 6200;
  const f1 = new THREE.PlaneGeometry(0.42, 0.42);
  f1.translate(0, 0.20, 0);
  const f2 = new THREE.PlaneGeometry(0.42, 0.42);
  f2.rotateY(Math.PI * 0.5);
  f2.translate(0, 0.20, 0);
  const flowerGeo = mergeGeometries([prepGeo(f1), prepGeo(f2)], false)!;
  const flowerMat = toonMat({
    color: '#ffffff',
    map: createWildflowerTuftTexture(),
    alphaTest: 0.38,
    side: THREE.DoubleSide,
    foliageSSS: true,
    rim: 0.42,
    wind: 'bush',
    roofMask: false,
    snow: false,
  });
  const flowerInst = new THREE.InstancedMesh(flowerGeo, flowerMat, flowerCount);
  flowerInst.layers.set(1);
  flowerInst.receiveShadow = false;
  // 克制而明亮的绘本野花色板：奶白、金黄、虞美人红、淡粉樱、淡紫与暖杏
  const fPalette = ['#fff9eb', '#f5d24c', '#e65442', '#f2a4b8', '#d6c2f2', '#ffd480'];
  let fCount = 0;

  // 第一批：高密度路缘花带（紧贴南岸青石绿道与观景广场两侧，自然过渡路面与草坡）
  for (let k = 0; k < 2800 && fCount < 2200; k++) {
    const fx = -242 + ((k * 0.7548776662) % 1) * 464;
    const pz = getSouthPromenadeZ(fx);
    const side = k % 2 === 0 ? -1 : 1;
    const distFromEdge = 2.95 + Math.pow(((k * 0.569840291) % 1), 1.45) * 6.8;
    const fz = pz + side * distFromEdge;
    const sd = getShoreSignedDistance(fx, fz);
    if (sd < 1.2 || isFlatZone(fx, fz)) continue;
    dummy.position.set(fx, getGroundHeight(fx, fz) - 0.02, fz);
    dummy.rotation.set(0, k * 1.13, 0);
    dummy.scale.setScalar(0.86 + (k % 5) * 0.09);
    dummy.updateMatrix();
    flowerInst.setMatrixAt(fCount, dummy.matrix);
    tintCol.set(fPalette[fCount % fPalette.length]);
    flowerInst.setColorAt(fCount, tintCol);
    fCount++;
  }

  // 第二批：全湖岸坡自然成簇野花海
  for (let k = 0; k < flowerCount * 14 && fCount < flowerCount; k++) {
    const rx = (k * 0.754877) % 1;
    const rz = (k * 0.569840 + 0.3) % 1;
    const fx = -280 + rx * 660;
    const fz = -225 + rz * 355;
    const sd = getShoreSignedDistance(fx, fz);
    if (sd < 1.3 || sd > 48 || isFlatZone(fx, fz)) continue;
    const cluster = Math.sin(fx * 0.082 + 1.1) * Math.cos(fz * 0.078 - 0.6) + 0.55 * Math.sin(fx * 0.13 - fz * 0.11);
    if (cluster < 0.36) continue;
    dummy.position.set(fx, getGroundHeight(fx, fz) - 0.02, fz);
    dummy.rotation.set(0, k * 0.9, 0);
    dummy.scale.setScalar(0.82 + (k % 4) * 0.10);
    dummy.updateMatrix();
    flowerInst.setMatrixAt(fCount, dummy.matrix);
    tintCol.set(fPalette[fCount % fPalette.length]);
    flowerInst.setColorAt(fCount, tintCol);
    fCount++;
  }
  flowerInst.count = fCount;
  flowerInst.instanceMatrix.needsUpdate = true;
  if (flowerInst.instanceColor) flowerInst.instanceColor.needsUpdate = true;
  group.add(flowerInst);

  // --- 5b. 路缘与坡地 3D 向日葵花海（780 株，单次合批渲染，高度还原《云海四境》标志性暖阳花坡）---
  const sunflowerMax = 780;
  const sunflowerGeo = buildSunflowerGeo();
  const sunflowerMat = toonMat({
    vertexColors: true,
    side: THREE.DoubleSide,
    foliageSSS: true,
    rim: 0.58,
    wind: 'bush',
    roofMask: false,
    snow: false,
  });
  const sunflowerInst = new THREE.InstancedMesh(sunflowerGeo, sunflowerMat, sunflowerMax);
  sunflowerInst.layers.set(1);
  sunflowerInst.castShadow = true;
  sunflowerInst.receiveShadow = false;
  let sfCount = 0;
  for (let k = 0; k < 2400 && sfCount < sunflowerMax; k++) {
    const isPromenade = k < 1500;
    let sx: number;
    let sz: number;
    if (isPromenade) {
      sx = -238 + ((k * 0.6180339887) % 1) * 458;
      const pz = getSouthPromenadeZ(sx);
      // 聚团生长（沿路留有错落呼吸感，不死板成排）
      if (Math.sin(sx * 0.065 + 0.8) < -0.25) continue;
      const side = k % 2 === 0 ? -1 : 1;
      sz = pz + side * (3.1 + Math.pow(((k * 0.381966) % 1), 1.3) * 8.2);
    } else {
      // 湖心岛 + 南岸广场周边向日葵簇
      const t = (k - 1500) / 900;
      if (k % 3 === 0) {
        const ang = t * Math.PI * 2 * 13;
        const rad = 16.5 + ((k * 17) % 10);
        sx = PLAZA_POS.x + Math.cos(ang) * rad;
        sz = PLAZA_POS.z + Math.sin(ang) * rad;
      } else {
        const ang = t * Math.PI * 2 * 19;
        sx = 285 + Math.cos(ang) * (12 + (k % 22));
        sz = -46 + Math.sin(ang) * (6 + (k % 10));
      }
    }
    const sd = getShoreSignedDistance(sx, sz);
    if (sd < 1.6 || sd > 46 || isFlatZone(sx, sz)) continue;
    const sc = 0.82 + (k % 5) * 0.13;
    dummy.position.set(sx, getGroundHeight(sx, sz) - 0.03, sz);
    // 多数花盘轻轻朝向西南暖阳方向，带自然角度微差
    dummy.rotation.set(0, -0.75 + Math.sin(k * 2.1) * 0.55, 0);
    dummy.scale.set(sc, sc * (0.92 + (k % 3) * 0.12), sc);
    dummy.updateMatrix();
    sunflowerInst.setMatrixAt(sfCount++, dummy.matrix);
  }
  sunflowerInst.count = sfCount;
  sunflowerInst.instanceMatrix.needsUpdate = true;
  group.add(sunflowerInst);

  // --- 5c. 空气中漂浮的少量蒲公英种子（78 朵白绒小伞，柔和跟拍区域内轻盈旋浮，诗意不杂乱）---
  const DANDELION_COUNT = 78;
  const dPlane1 = new THREE.PlaneGeometry(0.28, 0.34);
  const dPlane2 = new THREE.PlaneGeometry(0.28, 0.34);
  dPlane2.rotateY(Math.PI * 0.5);
  const dandelionGeo = mergeGeometries([prepGeo(dPlane1), prepGeo(dPlane2)], false)!;
  const dandelionMat = new THREE.MeshBasicMaterial({
    map: createDandelionSeedTexture(),
    color: '#fffdf2',
    transparent: true,
    opacity: 0.86,
    side: THREE.DoubleSide,
    depthWrite: false,
    fog: true,
  });
  const dandelionInst = new THREE.InstancedMesh(dandelionGeo, dandelionMat, DANDELION_COUNT);
  dandelionInst.layers.set(1);
  dandelionInst.frustumCulled = false;

  interface DandelionSeed {
    ox: number;
    oy: number;
    oz: number;
    driftSpeed: number;
    riseSpeed: number;
    swayAmp: number;
    phase: number;
    scale: number;
  }
  const dandelionSeeds: DandelionSeed[] = [];
  for (let i = 0; i < DANDELION_COUNT; i++) {
    dandelionSeeds.push({
      ox: (((i * 0.7548776662) % 1) - 0.5) * 56,
      oy: 0.7 + ((i * 0.569840291) % 1) * 8.2,
      oz: (((i * 0.381966011) % 1) - 0.5) * 56,
      driftSpeed: 0.55 + (i % 5) * 0.16,
      riseSpeed: 0.10 + (i % 4) * 0.04,
      swayAmp: 0.55 + (i % 4) * 0.24,
      phase: i * 1.37,
      scale: 0.72 + (i % 5) * 0.14,
    });
  }
  group.add(dandelionInst);

  // --- 6. 360 颗随风浮游光尘 / 春樱落瓣 / 秋叶 / 冬雪微粒 ---
  const moteCount = 360;
  const motePos = new Float32Array(moteCount * 3);
  const moteOrigin = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    const mx = (((i * 73.13) % 1 + 1) % 1 - 0.5) * 180;
    const my = 1.5 + (((i * 191.37) % 1 + 1) % 1) * 18;
    const mz = (((i * 317.71) % 1 + 1) % 1 - 0.5) * 180;
    moteOrigin[i * 3] = mx;
    moteOrigin[i * 3 + 1] = my;
    moteOrigin[i * 3 + 2] = mz;
    motePos[i * 3] = mx;
    motePos[i * 3 + 1] = my;
    motePos[i * 3 + 2] = mz;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    map: createSoftMoteTexture(),
    color: '#ffe694',
    size: 0.9,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  motes.layers.set(1);
  motes.frustumCulled = false;
  group.add(motes);

  const dayMoteCol = new THREE.Color('#ffe89a');
  const nightMoteCol = new THREE.Color('#b8ff88');
  const spMoteCol = new THREE.Color('#ffb4cf');
  const auMoteCol = new THREE.Color('#f49844');
  const wiMoteCol = new THREE.Color('#e8f4ff');
  const tmpWillowCol = new THREE.Color();
  const tmpC0 = new THREE.Color();
  const tmpC1 = new THREE.Color();
  let lastSeasonBucket = -1;
  let currentDensity = 1.0;

  function applySeasonColors(season: SeasonState): void {
    const w = season.weights;

    for (let i = 0; i < bIdx; i++) {
      const spC = broadleafKinds[i] === 'accent' ? spSakura[i % spSakura.length] : spGreen[i % spGreen.length];
      const suC = broadleafKinds[i] === 'accent' && i % 7 === 0 ? suAccent[i % suAccent.length] : suGreen[i % suGreen.length];
      const auC = auColors[i % auColors.length];
      const wiC = wiBroad[i % wiBroad.length];

      blendSeasonColor(tintCol, spC, suC, auC, wiC, w);
      broadleafInst.setColorAt(i, tintCol);
    }
    if (broadleafInst.instanceColor) broadleafInst.instanceColor.needsUpdate = true;

    blendSeasonColor(tmpWillowCol, willowSp, willowSu, willowAu, willowWi, w);
    for (let i = 0; i < wIdx; i++) {
      willowInst.setColorAt(i, tmpWillowCol);
    }
    if (willowInst.instanceColor) willowInst.instanceColor.needsUpdate = true;

    blendSeasonColor(pineMat.color, pineSp, pineSu, pineAu, pineWi, w);
    blendSeasonColor(bushMat.color, bushSp, bushSu, bushAu, bushWi, w);
    blendSeasonColor(reedMat.color, reedSp, reedSu, reedAu, reedWi, w);

    flowerInst.visible = w.winter < 0.72;
    sunflowerInst.visible = w.winter < 0.68;
    dandelionInst.visible = w.winter < 0.70;
  }

  const dandelionDayCol = new THREE.Color('#fffdf2');
  const dandelionSunsetCol = new THREE.Color('#ffdfa8');
  const dandelionNightCol = new THREE.Color('#bcd8ff');

  return {
    group,
    aoSkipObjects: [broadleafInst, willowInst, pineInst, bushInst, grassInst, flowerInst, sunflowerInst, dandelionInst, motes],
    treeSpecs: trees,
    setDensity(ratio: number) {
      currentDensity = THREE.MathUtils.clamp(ratio, 0.35, 1.0);
      grassInst.count = Math.floor(gCount * currentDensity);
      flowerInst.count = Math.floor(fCount * currentDensity);
      sunflowerInst.count = Math.floor(sfCount * currentDensity);
      dandelionInst.count = Math.max(32, Math.floor(DANDELION_COUNT * currentDensity));
    },
    update(elapsed: number, tod: TimeOfDayState, camPos: THREE.Vector3, season?: SeasonState, playerPos?: THREE.Vector3 | null) {
      grassUniforms.uTime.value = elapsed;
      grassUniforms.uSunColor.value.copy(tod.sunColor);
      grassUniforms.uSkyColor.value.copy(tod.skyTintColor);
      grassUniforms.uNight.value = tod.nightFactor;
      grassUniforms.uCloudShadowStrength.value =
        (1.0 - tod.nightFactor) * (1.0 - tod.sunsetFactor * 0.45);

      if (playerPos) {
        grassUniforms.uPlayerPos.value.copy(playerPos);
        grassUniforms.uPlayerActive.value = 1.0;
      } else {
        grassUniforms.uPlayerActive.value = 0.0;
      }

      if (season) {
        grassUniforms.uGrassRoot.value.copy(season.grassRootCol);
        grassUniforms.uGrassTip.value.copy(season.grassTipCol);
        grassUniforms.uGrassHeightScale.value = season.grassHeightScale;

        const bucket = Math.round(season.value * 40);
        if (bucket !== lastSeasonBucket) {
          lastSeasonBucket = bucket;
          applySeasonColors(season);
        }

        const sw = season.weights;
        blendSeasonColor(tmpC0, spMoteCol, dayMoteCol, auMoteCol, wiMoteCol, sw);
        tmpC1.copy(tmpC0).lerp(nightMoteCol, tod.nightFactor * (1.0 - sw.winter * 0.75));
        moteMat.color.copy(tmpC1);
        moteMat.size = THREE.MathUtils.lerp(0.58, 0.92, Math.max(sw.spring, Math.max(sw.autumn, sw.winter)));
      } else {
        moteMat.color.copy(dayMoteCol).lerp(nightMoteCol, tod.nightFactor);
      }

      moteMat.opacity = THREE.MathUtils.lerp(0.48, 0.85, tod.nightFactor);

      const fallDrift = season ? season.weights.spring * 0.4 + season.weights.autumn * 1.1 + season.weights.winter * 0.8 : 0;
      const attr = moteGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < moteCount; i++) {
        const bx = camPos.x + moteOrigin[i * 3];
        const baseY = moteOrigin[i * 3 + 1];
        const by =
          fallDrift > 0.1
            ? 1.5 + (((baseY - elapsed * (0.9 + (i % 4) * 0.35) * fallDrift) % 18) + 18) % 18
            : baseY + Math.sin(elapsed * 0.9 + i) * 0.9;
        const bz = camPos.z + moteOrigin[i * 3 + 2];
        attr.setXYZ(i, bx + Math.sin(elapsed * 0.6 + i * 0.7) * 1.6, by, bz + Math.cos(elapsed * 0.5 + i) * 1.6);
      }
      attr.needsUpdate = true;

      // 空气中漂浮的少量蒲公英种子：环绕玩家/镜头 56m 空间内随暖风轻盈旋浮
      if (dandelionInst.visible) {
        const anchorX = playerPos ? playerPos.x : camPos.x;
        const anchorY = playerPos ? playerPos.y : 1.3;
        const anchorZ = playerPos ? playerPos.z : camPos.z;
        const span = 56;
        const halfSpan = span * 0.5;
        const hSpan = 9.0;

        dandelionMat.color
          .copy(dandelionDayCol)
          .lerp(dandelionSunsetCol, tod.sunsetFactor * 0.85)
          .lerp(dandelionNightCol, tod.nightFactor * 0.75);
        dandelionMat.opacity = THREE.MathUtils.lerp(0.88, 0.52, tod.nightFactor);

        const activeSeeds = dandelionInst.count;
        for (let i = 0; i < activeSeeds; i++) {
          const ds = dandelionSeeds[i];
          const wxRaw = ds.ox + elapsed * ds.driftSpeed * 0.88 - anchorX;
          const wzRaw = ds.oz + elapsed * ds.driftSpeed * 0.42 - anchorZ;
          const relX = (((wxRaw + halfSpan) % span) + span) % span - halfSpan;
          const relZ = (((wzRaw + halfSpan) % span) + span) % span - halfSpan;
          const relY = (((ds.oy + elapsed * ds.riseSpeed) % hSpan) + hSpan) % hSpan;

          const x = anchorX + relX + Math.sin(elapsed * 0.85 + ds.phase) * ds.swayAmp;
          const y = Math.max(1.2, anchorY + 0.55 + relY + Math.sin(elapsed * 1.25 + ds.phase * 1.4) * 0.38);
          const z = anchorZ + relZ + Math.cos(elapsed * 0.72 + ds.phase * 0.9) * ds.swayAmp;

          dummy.position.set(x, y, z);
          dummy.rotation.set(
            Math.sin(elapsed * 1.1 + ds.phase) * 0.24 + 0.14,
            elapsed * 0.55 + ds.phase,
            Math.cos(elapsed * 0.95 + ds.phase) * 0.22 - 0.12
          );
          dummy.scale.setScalar(ds.scale);
          dummy.updateMatrix();
          dandelionInst.setMatrixAt(i, dummy.matrix);
        }
        dandelionInst.instanceMatrix.needsUpdate = true;
      }
    },
  };
}
