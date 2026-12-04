import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  BRIDGE_XS,
  PLAZA_POS,
  getShoreSignedDistance,
  isFlatZone,
  northShoreZ,
  southShoreZ,
} from './layout';
import { getGroundHeight } from './terrain';
import { toonMat } from './toon';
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
  out.computeVertexNormals();
  return out;
}

/** 构造带略弯树干与 2 根粗枝的阔叶树干原型 */
function buildBroadleafTrunkGeo(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const main = new THREE.CylinderGeometry(0.16, 0.34, 3.8, 7);
  main.translate(0, 1.9, 0);
  parts.push(prepGeo(main));

  for (let i = 0; i < 2; i++) {
    const a = i === 0 ? 0.5 : 3.6;
    const b = new THREE.CylinderGeometry(0.08, 0.14, 1.9, 6);
    b.rotateZ(i === 0 ? -0.58 : 0.54);
    b.rotateY(a);
    b.translate(Math.cos(a) * 0.45, 2.75 + i * 0.25, Math.sin(a) * 0.45);
    parts.push(prepGeo(b));
  }
  return mergeGeometries(parts, false)!;
}

/** 构造塞尔达海拉鲁双色调团块阔叶树冠（4~6 个圆润团块 + 球面软法线 + 上亮黄绿下暗青绿顶点色） */
function buildBroadleafCrownGeo(): THREE.BufferGeometry {
  const puffs: Array<[number, number, number, number]> = [
    [0.0, 5.1, 0.0, 1.85],
    [1.25, 4.3, 0.52, 1.42],
    [-1.22, 4.38, 0.58, 1.44],
    [0.32, 4.25, -1.25, 1.38],
    [-0.78, 4.78, -0.82, 1.28],
    [0.12, 6.0, 0.08, 1.26],
  ];
  const geos = puffs.map(([x, y, z, r]) => {
    const g = new THREE.IcosahedronGeometry(r, 1);
    g.translate(x, y, z);
    return prepGeo(g);
  });
  const merged = mergeGeometries(geos, false)!;
  const pos = merged.attributes.position as THREE.BufferAttribute;
  const norm = merged.attributes.normal as THREE.BufferAttribute;
  const cols = new Float32Array(pos.count * 3);

  const center = new THREE.Vector3(0, 4.65, 0);
  const vtx = new THREE.Vector3();
  const nrm = new THREE.Vector3();
  const litCol = new THREE.Color('#ffffff');
  const shadCol = new THREE.Color('#80948a');
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    vtx.fromBufferAttribute(pos, i);
    nrm.subVectors(vtx, center);
    nrm.y += 0.65;
    nrm.normalize();
    norm.setXYZ(i, nrm.x, nrm.y, nrm.z);

    const t = THREE.MathUtils.clamp((vtx.y - 3.1) / 3.9, 0, 1);
    tmp.copy(shadCol).lerp(litCol, t);
    cols[i * 3] = tmp.r;
    cols[i * 3 + 1] = tmp.g;
    cols[i * 3 + 2] = tmp.b;
  }
  merged.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return merged;
}

/** 构造垂柳下垂淡黄绿叶团 */
function buildWillowCrownGeo(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const drapes: Array<[number, number, number, number, number]> = [
    [0, 4.5, 0, 2.1, 2.2],
    [1.1, 3.8, 0.5, 1.1, 2.0],
    [-1.0, 3.8, 0.6, 1.1, 2.0],
    [0.2, 3.8, -1.1, 1.1, 2.0],
  ];
  for (const [x, y, z, rx, ry] of drapes) {
    const g = new THREE.IcosahedronGeometry(1.0, 1);
    g.scale(rx, ry, rx);
    g.translate(x, y, z);
    parts.push(prepGeo(g));
  }
  const merged = mergeGeometries(parts, false)!;
  const pos = merged.attributes.position as THREE.BufferAttribute;
  const norm = merged.attributes.normal as THREE.BufferAttribute;
  const cols = new Float32Array(pos.count * 3);
  const cTop = new THREE.Color('#ffffff');
  const cBot = new THREE.Color('#889c92');
  const c = new THREE.Color();
  const center = new THREE.Vector3(0, 4.0, 0);
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    n.subVectors(v, center);
    n.y += 0.4;
    n.normalize();
    norm.setXYZ(i, n.x, n.y, n.z);

    c.copy(cBot).lerp(cTop, THREE.MathUtils.clamp((v.y - 2.0) / 4.2, 0, 1));
    cols[i * 3] = c.r;
    cols[i * 3 + 1] = c.g;
    cols[i * 3 + 2] = c.b;
  }
  merged.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return merged;
}

/** 远山 3 层圆锥针叶松树 */
function buildPineGeo(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 3; i++) {
    const r = 2.6 - i * 0.55;
    const h = 3.6 - i * 0.45;
    const c = new THREE.ConeGeometry(r, h, 7);
    c.translate(0, 3.0 + i * 2.1, 0);
    parts.push(prepGeo(c));
  }
  return mergeGeometries(parts, false)!;
}

/** 构造立体 5 叶片灌木/草海单丛原型（每片 3 段弯曲叶，高 0.95m） */
function buildGrassClumpGeo(): THREE.BufferGeometry {
  const blades: THREE.BufferGeometry[] = [];
  const segs = 3;
  const bladeCount = 5;

  for (let b = 0; b < bladeCount; b++) {
    const ang = (b / bladeCount) * Math.PI * 2 + 0.3;
    const ox = Math.cos(ang) * 0.16;
    const oz = Math.sin(ang) * 0.16;
    const wBase = 0.13;
    const hTotal = 0.85 + (b % 3) * 0.14;
    const lean = 0.24 + (b % 2) * 0.08;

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

  // 1. 南岸带状滨湖公园树林（Z: southShore + 4.5 ~ 92，加自然微扰）
  for (let x = -255; x <= 360; x += 7.4) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 9.5)) continue;
    const sz = southShoreZ(x);
    const jx = Math.sin(x * 0.37) * 1.4;
    const jz = Math.cos(x * 0.53) * 1.3;
    const scMod = 0.92 + (Math.abs(Math.round(x * 3)) % 5) * 0.11;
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
          scale: 1.05 * scMod + (Math.abs(Math.round(x)) % 3) * 0.1,
          kind: Math.abs(Math.round(x)) % 7 === 0 ? 'autumn' : 'broadleaf',
        });
      }
    }
  }

  // 2. 南侧公路行道树
  for (let x = -250; x <= 350; x += 14) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 10)) continue;
    const j = Math.sin(x * 0.41) * 0.9;
    trees.push({ x: x + j, z: 94.5, scale: 0.96 + (Math.abs(x) % 3) * 0.08 });
    trees.push({ x: x + 6 - j, z: 126.5, scale: 0.98 + (Math.abs(x) % 4) * 0.06 });
  }

  // 3. 北岸临水绿廊垂柳与北路绿树
  for (let x = -250; x <= 320; x += 11) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 10)) continue;
    const nz = northShoreZ(x);
    const j = Math.sin(x * 0.31) * 1.4;
    if (!(x > -62 && x < -14) && !(x > 64 && x < 146)) {
      trees.push({ x: x + j, z: nz - 5.2 - Math.abs(j) * 0.4, scale: 1.04 + (Math.abs(x) % 4) * 0.1, kind: 'willow' });
    }
    trees.push({ x: x + 4 - j * 0.5, z: -142.5, scale: 1.05 + (Math.abs(x) % 3) * 0.08 });
  }

  // 4. 市政服务中心周边绿树
  for (let x = -112; x <= 34; x += 13) {
    trees.push({ x: x + Math.sin(x * 0.5) * 1.2, z: -156, scale: 1.08 });
    trees.push({ x: x - Math.cos(x * 0.4) * 1.4, z: -236, scale: 1.18 });
  }

  // 5. 生态湖心小岛林木 (285, -46)，避开烟花观景石台 (274, -44) 与西侧登岛码头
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

  // 6. 东西远端岸线林带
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

function createWildflowerTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);
  const cx = size / 2;
  const cy = size / 2;
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 12, cy + Math.sin(a) * 12, 11, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#ffd84e';
  ctx.beginPath();
  ctx.arc(cx, cy, 7, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 创建全套塞尔达植被：团块阔叶树、垂柳、远山松林、灌木、70000 立体风吹草海、岸边芦苇、野花与浮游光尘 */
export function createZeldaFoliage(): FoliageHandle {
  const group = new THREE.Group();
  const trees = collectTreeSpecs();

  const broadleaf = trees.filter((t) => t.kind !== 'willow');
  const willows = trees.filter((t) => t.kind === 'willow');

  // --- 1. 阔叶团块树 + 垂柳（Layer 0 参与柔和卡通描边）---
  const trunkMat = toonMat({ color: '#8a6142', rim: 0.45, roofMask: false });
  const broadleafCrownMat = toonMat({ vertexColors: true, rim: 1.2, wind: 'tree', roofMask: false });
  const willowCrownMat = toonMat({ vertexColors: true, rim: 1.1, wind: 'tree', roofMask: false });

  const trunkGeo = buildBroadleafTrunkGeo();
  const broadleafCrownGeo = buildBroadleafCrownGeo();
  const willowCrownGeo = buildWillowCrownGeo();

  const dummy = new THREE.Object3D();
  const tintCol = new THREE.Color();

  // 分季树冠调色板（顶点色已归一为明暗灰度渐变，instanceColor 直接给出纯净色彩）
  const spGreen = [new THREE.Color('#9ce456'), new THREE.Color('#88d84c'), new THREE.Color('#b0ec68')];
  const spSakura = [new THREE.Color('#ffb8d2'), new THREE.Color('#ffd0e2'), new THREE.Color('#ffa4c4')];
  const suGreen = [new THREE.Color('#9cd64c'), new THREE.Color('#8bc844'), new THREE.Color('#78ba48'), new THREE.Color('#aad854')];
  const suAccent = [new THREE.Color('#f4a242'), new THREE.Color('#e88a3c'), new THREE.Color('#f2b846')];
  const auColors = [new THREE.Color('#f8c23c'), new THREE.Color('#ee8832'), new THREE.Color('#e25634'), new THREE.Color('#ffd04e')];
  const wiBroad = [new THREE.Color('#7ea296'), new THREE.Color('#8aa8b4'), new THREE.Color('#74948c')];

  const willowSp = new THREE.Color('#a4ea66');
  const willowSu = new THREE.Color('#b4e068');
  const willowAu = new THREE.Color('#edc04c');
  const willowWi = new THREE.Color('#8ca8b8');

  const pineSu = new THREE.Color('#397a54');
  const pineSp = new THREE.Color('#448c58');
  const pineAu = new THREE.Color('#587646');
  const pineWi = new THREE.Color('#5a7a7e');

  const bushSu = new THREE.Color('#6ec44a');
  const bushSp = new THREE.Color('#8ae058');
  const bushAu = new THREE.Color('#d89c3e');
  const bushWi = new THREE.Color('#9cb4c2');

  const reedSu = new THREE.Color('#9ab858');
  const reedSp = new THREE.Color('#8ec852');
  const reedAu = new THREE.Color('#d6b25c');
  const reedWi = new THREE.Color('#b8c4ce');

  const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, trees.length);
  trunkInst.castShadow = true;
  trunkInst.receiveShadow = true;

  const broadleafInst = new THREE.InstancedMesh(broadleafCrownGeo, broadleafCrownMat, Math.max(1, broadleaf.length));
  broadleafInst.castShadow = true;
  broadleafInst.receiveShadow = true;

  const willowInst = new THREE.InstancedMesh(willowCrownGeo, willowCrownMat, Math.max(1, willows.length));
  willowInst.castShadow = true;
  willowInst.receiveShadow = true;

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
      willowInst.setMatrixAt(wIdx, dummy.matrix);
      willowInst.setColorAt(wIdx, willowSu);
      wIdx++;
    } else {
      broadleafInst.setMatrixAt(bIdx, dummy.matrix);
      const isAccent = spec.kind === 'autumn' || bIdx % 4 === 1;
      broadleafKinds.push(isAccent ? 'accent' : 'normal');
      const pal = spec.kind === 'autumn' ? suAccent : suGreen;
      broadleafInst.setColorAt(bIdx, pal[bIdx % pal.length]);
      bIdx++;
    }
  }
  trunkInst.instanceMatrix.needsUpdate = true;
  broadleafInst.instanceMatrix.needsUpdate = true;
  willowInst.instanceMatrix.needsUpdate = true;
  if (broadleafInst.instanceColor) broadleafInst.instanceColor.needsUpdate = true;
  if (willowInst.instanceColor) willowInst.instanceColor.needsUpdate = true;
  group.add(trunkInst, broadleafInst, willowInst);

  // --- 2. 远山针叶松林（500~1050m 坡地，不投阴影）---
  const pineCount = 460;
  const pineGeo = buildPineGeo();
  const pineMat = toonMat({ color: '#397a54', rim: 0.5, roofMask: false });
  const pineInst = new THREE.InstancedMesh(pineGeo, pineMat, pineCount);
  let pFilled = 0;
  for (let i = 0; i < pineCount * 2 && pFilled < pineCount; i++) {
    const a = ((i * 2.39996) % (Math.PI * 2));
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

  // --- 3. 路边与广场灌木团 ---
  const bushParts: THREE.BufferGeometry[] = [];
  for (const [bx, by, bz, br] of [
    [0, 0.55, 0, 0.72],
    [0.5, 0.42, 0.25, 0.52],
    [-0.48, 0.44, -0.22, 0.54],
  ]) {
    const bg = new THREE.IcosahedronGeometry(br, 1);
    bg.translate(bx, by, bz);
    bushParts.push(prepGeo(bg));
  }
  const bushGeo = mergeGeometries(bushParts, false)!;
  const bushMat = toonMat({ color: '#6ec44a', rim: 0.9, wind: 'bush', roofMask: false });
  const bushSpots: Array<[number, number, number]> = [
    [PLAZA_POS.x - 12, PLAZA_POS.z, 1.4],
    [PLAZA_POS.x + 12, PLAZA_POS.z, 1.4],
    [PLAZA_POS.x, PLAZA_POS.z + 11, 1.4],
  ];
  for (let x = -220; x <= 320; x += 22) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 10)) continue;
    bushSpots.push([x, southShoreZ(x) + 2.8, 0.95 + (Math.abs(x) % 3) * 0.15]);
    bushSpots.push([x + 8, northShoreZ(x) - 3.2, 0.9 + (Math.abs(x) % 3) * 0.14]);
  }
  const bushInst = new THREE.InstancedMesh(bushGeo, bushMat, bushSpots.length);
  bushInst.castShadow = true;
  bushInst.receiveShadow = true;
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

  // --- 4. 70000 实例风吹立体草海（Layer 1 不描边，支持四季色彩/高度与主角踩草压弯）---
  const MAX_GRASS = 70000;
  const grassGeo = buildGrassClumpGeo();
  const grassUniforms = THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      uTime: { value: 0 },
      uSunColor: { value: new THREE.Color('#fff4dc') },
      uSkyColor: { value: new THREE.Color('#9fd0ff') },
      uNight: { value: 0 },
      uGrassRoot: { value: new THREE.Color('#3e8a35') },
      uGrassTip: { value: new THREE.Color('#c8e46a') },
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

      void main() {
        vTip = clamp(position.y / 0.95, 0.0, 1.0);
        vec4 worldBase = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        vec2 windDir = normalize(vec2(0.85, 0.52));
        float waveArg = dot(worldBase.xz, windDir) * 0.08 - uTime * 1.65;
        float gust = sin(waveArg) * 0.55 + sin(waveArg * 2.1 + worldBase.x * 0.07) * 0.25 + 0.25;
        vWaveLight = clamp(gust, 0.0, 1.0);

        vec3 p = position;
        p.y *= uGrassHeightScale;
        float bend = vTip * vTip * gust * 0.58 * uGrassHeightScale;
        p.x += windDir.x * bend;
        p.z += windDir.y * bend;
        p.y -= abs(bend) * 0.14;

        // 游玩模式小人踩踏压草（水平向外压倒）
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
      uniform vec3 uSunColor;
      uniform vec3 uSkyColor;
      uniform float uNight;
      uniform vec3 uGrassRoot;
      uniform vec3 uGrassTip;
      varying float vTip;
      varying float vWaveLight;

      void main() {
        vec3 baseCol = mix(uGrassRoot, uGrassTip, smoothstep(0.05, 0.95, vTip));

        // BotW 标志性风浪扫过草尖的暖阳高光
        vec3 litTint = mix(uSkyColor * 0.55 + vec3(0.45), uSunColor, 0.55);
        vec3 col = baseCol * mix(0.72, 1.06, vTip) * litTint;
        col += vec3(0.16, 0.20, 0.04) * vWaveLight * vTip * (1.0 - uNight * 0.85);

        vec3 nightCol = baseCol * vec3(0.22, 0.34, 0.52);
        col = mix(col, nightCol, uNight);

        gl_FragColor = vec4(col, 1.0);
        #include <fog_fragment>
      }
    `,
  });

  const grassInst = new THREE.InstancedMesh(grassGeo, grassMat, MAX_GRASS);
  grassInst.layers.set(1);
  grassInst.frustumCulled = false;

  // 在核心两岸公园、北岸绿廊、湖心岛与市政周边高密度播撒 70000 丛草海
  let gCount = 0;
  const maxAttempts = MAX_GRASS * 3;
  for (let k = 0; k < maxAttempts && gCount < MAX_GRASS; k++) {
    const rx = ((k * 0.6180339887) % 1);
    const rz = ((k * 0.3819660113 + Math.sin(k * 0.13) * 0.15 + 10) % 1);
    const gx = -285 + rx * 680;
    const gz = -235 + rz * 373;

    const sd = getShoreSignedDistance(gx, gz);
    if (sd < 1.1 || sd > 32) continue;
    if (isFlatZone(gx, gz)) continue;

    let nearTree = false;
    for (let ti = 0; ti < trees.length; ti += 3) {
      const t = trees[ti];
      if (Math.abs(gx - t.x) < 1.0 && Math.abs(gz - t.z) < 1.0) {
        nearTree = true;
        break;
      }
    }
    if (nearTree) continue;

    const gy = getGroundHeight(gx, gz);
    const sc = 1.08 + (k % 5) * 0.16;
    dummy.position.set(gx, gy - 0.04, gz);
    dummy.rotation.set(0, (k % 628) * 0.01, 0);
    dummy.scale.set(sc, sc * (0.95 + (k % 3) * 0.15), sc);
    dummy.updateMatrix();
    grassInst.setMatrixAt(gCount++, dummy.matrix);
  }
  grassInst.count = gCount;
  grassInst.instanceMatrix.needsUpdate = true;
  group.add(grassInst);

  // --- 5. 岸边芦苇 (d ∈ [-1.5, 1.0]) + 野花 (3000 株) ---
  const reedGeo = new THREE.ConeGeometry(0.06, 1.45, 4);
  reedGeo.translate(0, 0.72, 0);
  const reedMat = toonMat({ color: '#9ab858', rim: 0.75, wind: 'bush', roofMask: false });
  const reedPositions: Array<[number, number, number]> = [];
  for (let x = -300; x <= 440; x += 3.5) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 7)) continue;
    for (const sz of [northShoreZ(x) + 0.6, southShoreZ(x) - 0.6]) {
      const sd = getShoreSignedDistance(x, sz);
      if (sd >= -1.5 && sd <= 1.2 && (Math.abs(Math.round(x * 7)) % 3 !== 0)) {
        reedPositions.push([x + Math.sin(x) * 0.8, sz, 0.85 + (Math.abs(x) % 4) * 0.15]);
      }
    }
  }
  const reedInst = new THREE.InstancedMesh(reedGeo, reedMat, Math.max(1, reedPositions.length));
  reedInst.layers.set(1);
  reedPositions.forEach(([rx, rz, rs], idx) => {
    dummy.position.set(rx, Math.max(-0.2, getGroundHeight(rx, rz)), rz);
    dummy.rotation.set(0.08 * Math.sin(idx), idx * 0.7, 0.06 * Math.cos(idx));
    dummy.scale.setScalar(rs);
    dummy.updateMatrix();
    reedInst.setMatrixAt(idx, dummy.matrix);
  });
  reedInst.instanceMatrix.needsUpdate = true;
  group.add(reedInst);

  const flowerCount = 2600;
  const fPlaneA = new THREE.PlaneGeometry(0.46, 0.46);
  fPlaneA.rotateX(-Math.PI / 2);
  fPlaneA.translate(0, 0.22, 0);
  const flowerMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    map: createWildflowerTexture(),
    alphaTest: 0.45,
    side: THREE.DoubleSide,
  });
  const flowerInst = new THREE.InstancedMesh(fPlaneA, flowerMat, flowerCount);
  flowerInst.layers.set(1);
  const fPalette = ['#fff8d6', '#ffe478', '#ffb2c8', '#ffffff'];
  let fCount = 0;
  for (let k = 0; k < flowerCount * 3 && fCount < flowerCount; k++) {
    const rx = ((k * 0.754877) % 1);
    const rz = ((k * 0.569840 + 0.3) % 1);
    const fx = -280 + rx * 660;
    const fz = -220 + rz * 340;
    const sd = getShoreSignedDistance(fx, fz);
    if (sd < 2.2 || sd > 32 || isFlatZone(fx, fz)) continue;
    dummy.position.set(fx, getGroundHeight(fx, fz), fz);
    dummy.rotation.set(0, k * 0.9, 0);
    dummy.scale.setScalar(0.85 + (k % 3) * 0.22);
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

  // --- 6. 360 颗随风浮游光尘 / 春樱落瓣 / 秋叶 / 冬雪微粒（Layer 1）---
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

    // 1. 阔叶树 & 樱花/银杏/霜松树冠实例色
    for (let i = 0; i < bIdx; i++) {
      const spC = broadleafKinds[i] === 'accent' ? spSakura[i % spSakura.length] : spGreen[i % spGreen.length];
      const suC = broadleafKinds[i] === 'accent' && i % 7 === 0 ? suAccent[i % suAccent.length] : suGreen[i % suGreen.length];
      const auC = auColors[i % auColors.length];
      const wiC = wiBroad[i % wiBroad.length];

      blendSeasonColor(tintCol, spC, suC, auC, wiC, w);
      broadleafInst.setColorAt(i, tintCol);
    }
    if (broadleafInst.instanceColor) broadleafInst.instanceColor.needsUpdate = true;

    // 2. 垂柳树冠
    blendSeasonColor(tmpWillowCol, willowSp, willowSu, willowAu, willowWi, w);
    for (let i = 0; i < wIdx; i++) {
      willowInst.setColorAt(i, tmpWillowCol);
    }
    if (willowInst.instanceColor) willowInst.instanceColor.needsUpdate = true;

    // 3. 远山松林 / 灌木 / 芦苇
    blendSeasonColor(pineMat.color, pineSp, pineSu, pineAu, pineWi, w);
    blendSeasonColor(bushMat.color, bushSp, bushSu, bushAu, bushWi, w);
    blendSeasonColor(reedMat.color, reedSp, reedSu, reedAu, reedWi, w);

    flowerInst.visible = w.winter < 0.72;
  }

  return {
    group,
    setDensity(ratio: number) {
      currentDensity = THREE.MathUtils.clamp(ratio, 0.25, 1.0);
      grassInst.count = Math.floor(gCount * currentDensity);
      flowerInst.count = Math.floor(fCount * currentDensity);
    },
    update(elapsed: number, tod: TimeOfDayState, camPos: THREE.Vector3, season?: SeasonState, playerPos?: THREE.Vector3 | null) {
      grassUniforms.uTime.value = elapsed;
      grassUniforms.uSunColor.value.copy(tod.sunColor);
      grassUniforms.uSkyColor.value.copy(tod.skyTintColor);
      grassUniforms.uNight.value = tod.nightFactor;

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
    },
  };
}
