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

/** 干净风格化城市公路贴图（双黄线 + 白实边线 + 白虚线） */
export function createStylizedRoadTexture(repeatX = 1, repeatY = 28): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#4a5562';
  ctx.fillRect(0, 0, w, h);

  // 轻微手绘笔触色条
  for (let i = 0; i < 16; i++) {
    const y = (i * 53) % h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(20,28,38,0.03)';
    ctx.fillRect(0, y, w, 26);
  }

  // 白色路缘边线
  ctx.fillStyle = '#dde2e8';
  ctx.fillRect(22, 0, 8, h);
  ctx.fillRect(w - 30, 0, 8, h);

  // 中央鲜明双黄线
  ctx.fillStyle = '#f0bf3e';
  ctx.fillRect(w / 2 - 9, 0, 6, h);
  ctx.fillRect(w / 2 + 3, 0, 6, h);

  // 车道白色虚线
  ctx.fillStyle = 'rgba(225, 230, 236, 0.9)';
  for (let y = 18; y < h; y += 96) {
    ctx.fillRect(w * 0.25 - 3, y, 6, 48);
    ctx.fillRect(w * 0.75 - 3, y, 6, 48);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/** 奶油石板广场手绘纹理 */
export function createStylizedPlazaTexture(repeat = 12): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#e2d6bd';
  ctx.fillRect(0, 0, size, size);

  const grid = 6;
  const step = size / grid;
  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < grid; x++) {
      const shade = ((x * 17 + y * 31) % 10) - 5;
      ctx.fillStyle = `rgb(${224 + shade}, ${212 + shade}, ${186 + shade})`;
      ctx.fillRect(x * step + 2, y * step + 2, step - 4, step - 4);
    }
  }
  ctx.strokeStyle = 'rgba(155, 140, 114, 0.32)';
  ctx.lineWidth = 2.5;
  for (let i = 0; i <= grid; i++) {
    ctx.beginPath();
    ctx.moveTo(i * step, 0);
    ctx.lineTo(i * step, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * step);
    ctx.lineTo(size, i * step);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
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

  const grassBright = new THREE.Color('#7cc648');
  const grassDeep = new THREE.Color('#4f9a3c');
  const sandCol = new THREE.Color('#e3d7a8');
  const shallowBed = new THREE.Color('#3a8f8a');
  const deepBed = new THREE.Color('#2a6f86');
  const mountainCol = new THREE.Color('#6b96a4'); // 空气透视淡青蓝远山，拉开景深层次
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

  // 道路与广场材质（带微粒凹凸纹理 + polygonOffset 防止与平坦地形 Z-fighting）
  const roadTex = createStylizedRoadTexture(1, 28);
  const roadMat = toonMat({
    color: '#ffffff',
    map: roadTex,
    roughness: 0.78,
    metalness: 0.02,
    rim: 0.06,
    roofMask: false,
  });
  roadMat.polygonOffset = true;
  roadMat.polygonOffsetFactor = -2;
  roadMat.polygonOffsetUnits = -2;

  const plazaTex = createStylizedPlazaTexture(12);
  const plazaMat = toonMat({
    color: '#ffffff',
    map: plazaTex,
    bumpMap: createMicroBumpTexture(10),
    bumpScale: 0.03,
    roughness: 0.86,
    metalness: 0.02,
    rim: 0.12,
    roofMask: false,
  });
  plazaMat.polygonOffset = true;
  plazaMat.polygonOffsetFactor = -1;
  plazaMat.polygonOffsetUnits = -1;

  const roadY = ROAD_Y;

  // 北侧东西向公路 (z = -148)
  const northRoad = new THREE.Mesh(new THREE.PlaneGeometry(16, 920), roadMat);
  northRoad.rotation.x = -Math.PI / 2;
  northRoad.rotation.z = Math.PI / 2;
  northRoad.position.set(10, roadY, -148);
  northRoad.receiveShadow = true;
  group.add(northRoad);

  // 南侧双向主干道（北幅 z=102，南幅 z=118）+ 中央绿化带（z=110）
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

  const medianMat = toonMat({ color: '#58a842', rim: 0.25, roofMask: false });
  const roadMedian = new THREE.Mesh(new THREE.BoxGeometry(840, 0.26, 3.0), medianMat);
  roadMedian.position.set(35, LAND_Y + 0.13, 110);
  roadMedian.receiveShadow = true;
  group.add(roadWestbound, roadEastbound, roadMedian);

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

  // 南岸弧形观景小广场
  const southPlaza = new THREE.Mesh(new THREE.CylinderGeometry(14.5, 15.0, 0.24, 48), plazaMat);
  southPlaza.position.set(PLAZA_POS.x, LAND_Y + 0.12, PLAZA_POS.z);
  southPlaza.receiveShadow = true;
  group.add(southPlaza);

  const dryRoadCol = new THREE.Color('#ffffff');
  const wetRoadCol = new THREE.Color('#a4b4c6');
  const medianSpring = new THREE.Color('#74cc54');
  const medianSummer = new THREE.Color('#58a842');
  const medianAutumn = new THREE.Color('#d6a23e');
  const medianWinter = new THREE.Color('#e6f1fc');

  return {
    group,
    roadMat,
    plazaMat,
    roadTex,
    setRainFactor(rain: number) {
      roadMat.color.copy(dryRoadCol).lerp(wetRoadCol, rain);
    },
    setSeason(season: SeasonState) {
      blendSeasonColor(medianMat.color, medianSpring, medianSummer, medianAutumn, medianWinter, season.weights);
    },
  };
}
