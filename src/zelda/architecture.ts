import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  ADMIN_CENTER_ORIGIN,
  BRIDGE_XS,
  DOCK_POS,
  DOCK_ROT_Y,
  LAND_Y,
  NORTH_PENINSULA_ORIGIN,
  PAVILION_POS,
  PENINSULA_WATERFRONT_SPECS,
  WEST_WATERFRONT_SPECS,
  getAllUrbanBuildingSpecs,
  getBridgeDeckY,
  northShoreZ,
  southShoreZ,
} from './layout';
import { getGroundHeight, createStylizedRoadTexture } from './terrain';
import { paintNoiseTexture, toonMat } from './toon';
import { getHandDrawnWindowTextures, loadZeldaAsset } from './assets';
import { createBoatMesh } from './boats';

function prepGeo(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const out = g.index ? g.toNonIndexed() : g;
  if (!out.attributes.uv) {
    const count = out.attributes.position.count;
    out.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  out.computeVertexNormals();
  return out;
}

function setVertexColor(g: THREE.BufferGeometry, hex: string): THREE.BufferGeometry {
  const col = new THREE.Color(hex);
  const count = g.attributes.position.count;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = col.r;
    arr[i * 3 + 1] = col.g;
    arr[i * 3 + 2] = col.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

/** 移植高清透明背景中文牌匾 Canvas 纹理（用于「濮阳市政服务中心」招牌） */
function createChineseSignTexture(options: {
  text: string;
  width?: number;
  height?: number;
  color: string;
  glowColor?: string;
  strokeColor?: string;
  fontSize?: number;
  letterSpacing?: number;
}): THREE.CanvasTexture {
  const w = options.width ?? 1280;
  const h = options.height ?? 220;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  const fontSize = options.fontSize ?? 110;
  ctx.font = `800 ${fontSize}px "Microsoft YaHei", "PingFang SC", "Noto Sans SC", "SimHei", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const centerY = h * 0.52;

  if (options.glowColor) {
    ctx.shadowColor = options.glowColor;
    ctx.shadowBlur = 14;
  }

  const chars = Array.from(options.text);
  const spacing = options.letterSpacing ?? 16;
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalW = widths.reduce((a, b) => a + b, 0) + spacing * Math.max(0, chars.length - 1);
  let cursorX = (w - totalW) * 0.5;

  for (let i = 0; i < chars.length; i++) {
    const cx = cursorX + widths[i] * 0.5;
    if (options.strokeColor) {
      ctx.lineWidth = 8;
      ctx.strokeStyle = options.strokeColor;
      ctx.strokeText(chars[i], cx, centerY);
    }
    ctx.fillStyle = options.color;
    ctx.fillText(chars[i], cx, centerY);
    cursorX += widths[i] + spacing;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createLampPoolTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, 'rgba(255, 232, 178, 0.96)');
  g.addColorStop(0.32, 'rgba(255, 192, 98, 0.65)');
  g.addColorStop(0.70, 'rgba(255, 152, 58, 0.24)');
  g.addColorStop(1.0, 'rgba(255, 130, 40, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface ArchitectureHandle {
  group: THREE.Group;
  setNightFactor: (night: number) => void;
}

/** 创建全套塞尔达手绘玩具感城市建筑、4 座石拱桥、市政服务中心、红顶亭、游船码头与路灯 */
export function createZeldaArchitecture(): ArchitectureHandle {
  const group = new THREE.Group();
  const winTex = getHandDrawnWindowTextures();

  // 4 组主建筑合并材质
  const wallMat = toonMat({ vertexColors: true, map: paintNoiseTexture(1), rim: 0.9, roofMask: false });
  const winMat = toonMat({
    color: '#ffffff',
    map: winTex.map,
    emissive: '#ffd182',
    emissiveMap: winTex.emissiveMap,
    emissiveIntensity: 0,
    rim: 0.6,
    roofMask: true,
    snow: false,
  });
  const roofMat = toonMat({ vertexColors: true, rim: 0.95, roofMask: false });
  const trimMat = toonMat({ color: '#f4efe4', rim: 0.85, roofMask: false });

  const wallGeos: THREE.BufferGeometry[] = [];
  const winGeos: THREE.BufferGeometry[] = [];
  const roofGeos: THREE.BufferGeometry[] = [];
  const trimGeos: THREE.BufferGeometry[] = [];

  const mat4 = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const posV = new THREE.Vector3();
  const scaleOne = new THREE.Vector3(1, 1, 1);

  const pushGeo = (
    bucket: THREE.BufferGeometry[],
    rawGeo: THREE.BufferGeometry,
    tx: number,
    ty: number,
    tz: number,
    m: THREE.Matrix4,
    vColor?: string
  ) => {
    const g = prepGeo(rawGeo);
    g.translate(tx, ty, tz);
    g.applyMatrix4(m);
    if (vColor) setVertexColor(g, vColor);
    bucket.push(g);
  };

  // 为立面生成 0.15m 厚略凸出的窗板（仅贴前后左右 4 个竖直立面，禁止水平屋顶贴窗）
  const pushFacadePanels = (
    w: number,
    h: number,
    d: number,
    cx: number,
    cy: number,
    cz: number,
    m: THREE.Matrix4,
    uOff: number,
    vOff: number
  ) => {
    const faces: Array<{ fw: number; fh: number; px: number; py: number; pz: number; ry: number }> = [
      { fw: Math.max(2, w - 1.8), fh: Math.max(2, h - 1.6), px: cx, py: cy, pz: cz + d * 0.5 + 0.04, ry: 0 },
      { fw: Math.max(2, w - 1.8), fh: Math.max(2, h - 1.6), px: cx, py: cy, pz: cz - d * 0.5 - 0.04, ry: Math.PI },
      { fw: Math.max(2, d - 1.8), fh: Math.max(2, h - 1.6), px: cx + w * 0.5 + 0.04, py: cy, pz: cz, ry: Math.PI * 0.5 },
      { fw: Math.max(2, d - 1.8), fh: Math.max(2, h - 1.6), px: cx - w * 0.5 - 0.04, py: cy, pz: cz, ry: -Math.PI * 0.5 },
    ];
    for (const f of faces) {
      const pg = prepGeo(new THREE.BoxGeometry(f.fw, f.fh, 0.14));
      const uv = pg.attributes.uv as THREE.BufferAttribute;
      const uScale = f.fw / 3.6 / 16;
      const vScale = f.fh / 3.2 / 16;
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, uv.getX(i) * uScale + uOff / 16, uv.getY(i) * vScale + vOff / 16);
      }
      pg.rotateY(f.ry);
      pg.translate(f.px, f.py, f.pz);
      pg.applyMatrix4(m);
      winGeos.push(pg);
    }
  };

  // --- 1. 全部城市住宅与塔楼（圆角厚实玩具感体块 + 手绘大窗 + 彩色坡顶/冠顶）---
  const buildingSpecs = getAllUrbanBuildingSpecs();
  const warmWalls = ['#f1ebdc', '#edd7b8', '#ebd0be'];
  const roofPalette = ['#d0603e', '#4fa7a0', '#5b7fb0'];

  buildingSpecs.forEach((b, idx) => {
    const gy = getGroundHeight(b.x, b.z);
    posV.set(b.x, gy, b.z);
    quat.setFromEuler(new THREE.Euler(0, b.rotY ?? 0, 0));
    mat4.compose(posV, quat, scaleOne);

    const isGlassOffice = b.style === 'glass-office';
    const isGrey = b.style === 'grey-residential';
    const wallHex = isGrey ? '#e3e8ee' : warmWalls[idx % warmWalls.length];
    const baseHex = isGrey ? '#c8d2de' : '#d6bea0';
    const roofHex = isGlassOffice ? '#4fa7a0' : isGrey ? '#4fa7a0' : roofPalette[idx % 2 === 0 ? 0 : 2];
    const uOff = (idx * 3) % 16;
    const vOff = (idx * 5) % 16;

    // 底部基座带
    const baseH = Math.min(6.4, b.h * 0.14);
    pushGeo(wallGeos, new RoundedBoxGeometry(b.w + 0.8, baseH, b.d + 0.8, 2, 0.55), 0, baseH * 0.5, 0, mat4, baseHex);
    pushGeo(trimGeos, new RoundedBoxGeometry(b.w + 1.4, 0.72, b.d + 1.4, 2, 0.25), 0, baseH + 0.25, 0, mat4);

    if (b.variant === 'stepped-tower' && !isGlassOffice) {
      const lowH = b.h * 0.68;
      pushGeo(wallGeos, new RoundedBoxGeometry(b.w, lowH, b.d, 2, 0.85), 0, lowH * 0.5, 0, mat4, wallHex);
      pushFacadePanels(b.w, lowH - baseH, b.d, 0, baseH + (lowH - baseH) * 0.5, 0, mat4, uOff, vOff);
      pushGeo(trimGeos, new RoundedBoxGeometry(b.w + 0.9, 0.75, b.d + 0.9, 2, 0.28), 0, lowH + 0.2, 0, mat4);

      const topH = b.h - lowH;
      pushGeo(wallGeos, new RoundedBoxGeometry(b.w * 0.74, topH, b.d * 0.8, 2, 0.75), -b.w * 0.08, lowH + topH * 0.5, 0, mat4, wallHex);
      pushFacadePanels(b.w * 0.74, topH - 1.0, b.d * 0.8, -b.w * 0.08, lowH + topH * 0.5, 0, mat4, uOff + 2, vOff);
      pushGeo(trimGeos, new RoundedBoxGeometry(b.w * 0.78 + 0.7, 0.75, b.d * 0.84 + 0.7, 2, 0.28), -b.w * 0.08, b.h + 0.2, 0, mat4);

      const hipRoof = new THREE.ConeGeometry(Math.max(b.w, b.d) * 0.56, 4.2, 4);
      hipRoof.rotateY(Math.PI * 0.25);
      hipRoof.scale(b.w * 0.78 / (Math.max(b.w, b.d) * 0.8), 1, b.d * 0.84 / (Math.max(b.w, b.d) * 0.8));
      pushGeo(roofGeos, hipRoof, -b.w * 0.08, b.h + 2.4, 0, mat4, roofHex);
    } else if (b.variant === 'l-wing' && !isGlassOffice) {
      pushGeo(wallGeos, new RoundedBoxGeometry(b.w, b.h, b.d * 0.64, 2, 0.85), 0, b.h * 0.5, -b.d * 0.14, mat4, wallHex);
      pushFacadePanels(b.w, b.h - baseH, b.d * 0.64, 0, baseH + (b.h - baseH) * 0.5, -b.d * 0.14, mat4, uOff, vOff);
      pushGeo(wallGeos, new RoundedBoxGeometry(b.w * 0.5, b.h * 0.82, b.d * 0.54, 2, 0.75), b.w * 0.22, b.h * 0.41, b.d * 0.22, mat4, wallHex);
      pushFacadePanels(b.w * 0.5, b.h * 0.82 - baseH, b.d * 0.54, b.w * 0.22, baseH + (b.h * 0.82 - baseH) * 0.5, b.d * 0.22, mat4, uOff + 4, vOff);
      pushGeo(trimGeos, new RoundedBoxGeometry(b.w + 0.9, 0.78, b.d * 0.64 + 0.9, 2, 0.28), 0, b.h + 0.2, -b.d * 0.14, mat4);
      const hipRoof = new THREE.ConeGeometry(b.w * 0.66, 4.4, 4);
      hipRoof.rotateY(Math.PI * 0.25);
      hipRoof.scale(1, 1, (b.d * 0.68) / b.w);
      pushGeo(roofGeos, hipRoof, 0, b.h + 2.5, -b.d * 0.14, mat4, roofHex);
    } else {
      pushGeo(wallGeos, new RoundedBoxGeometry(b.w, b.h, b.d, 2, 0.9), 0, b.h * 0.5, 0, mat4, wallHex);
      pushFacadePanels(
        isGlassOffice ? b.w + 0.4 : b.w,
        b.h - (isGlassOffice ? 4.2 : baseH),
        isGlassOffice ? b.d + 0.4 : b.d,
        0,
        (isGlassOffice ? 4.2 : baseH) + (b.h - (isGlassOffice ? 4.2 : baseH)) * 0.5,
        0,
        mat4,
        uOff,
        vOff
      );
      // 竖向白色装饰线条
      if (idx % 2 === 0 && !isGlassOffice) {
        for (const sx of [-b.w * 0.28, b.w * 0.28]) {
          pushGeo(trimGeos, new RoundedBoxGeometry(0.95, b.h, b.d + 0.55, 1, 0.22), sx, b.h * 0.5, 0, mat4);
        }
      }
      pushGeo(trimGeos, new RoundedBoxGeometry(b.w + 1.0, 0.85, b.d + 1.0, 2, 0.3), 0, b.h + 0.2, 0, mat4);

      if (b.variant === 'twin-crown') {
        pushGeo(roofGeos, new RoundedBoxGeometry(b.w * 0.34, 3.6, b.d * 0.68, 2, 0.5), -b.w * 0.24, b.h + 2.0, 0, mat4, roofHex);
        pushGeo(roofGeos, new RoundedBoxGeometry(b.w * 0.34, 2.5, b.d * 0.68, 2, 0.5), b.w * 0.24, b.h + 1.5, 0, mat4, roofHex);
      } else {
        const hipRoof = new THREE.ConeGeometry(Math.max(b.w, b.d) * 0.72, 4.6, 4);
        hipRoof.rotateY(Math.PI * 0.25);
        hipRoof.scale(b.w / Math.max(b.w, b.d), 1, b.d / Math.max(b.w, b.d));
        pushGeo(roofGeos, hipRoof, 0, b.h + 2.6, 0, mat4, roofHex);
      }
    }
  });

  // --- 2. 西段北岸临湖低层退台（6 组）+ 半岛圆柱塔 + 北岸半岛 5 组退台 ---
  const shopGlowMat = toonMat({
    color: '#ffe0a2',
    emissive: '#ffb84d',
    emissiveIntensity: 0,
    rim: 0.5,
    roofMask: false,
    snow: false,
  });

  WEST_WATERFRONT_SPECS.forEach((wb, idx) => {
    const sz = northShoreZ(wb.x) - 16;
    const gy = getGroundHeight(wb.x, sz);
    posV.set(wb.x, gy, sz);
    quat.setFromEuler(new THREE.Euler(0, wb.yaw, 0));
    mat4.compose(posV, quat, scaleOne);

    for (let t = 0; t < wb.tiers; t++) {
      const tw = wb.w - t * 5.0;
      const td = wb.d - t * 2.6;
      const th = 3.8;
      const tz = -t * 1.1;
      pushGeo(wallGeos, new RoundedBoxGeometry(tw, th, td, 2, 0.6), 0, t * th + th * 0.5, tz, mat4, '#f1ebdc');
      pushFacadePanels(tw, th - 0.5, td, 0, t * th + th * 0.5, tz, mat4, idx * 2 + t, t);
      pushGeo(trimGeos, new RoundedBoxGeometry(tw + 1.5, 0.76, td + 1.5, 2, 0.28), 0, (t + 1) * th, tz, mat4);
      if (t === wb.tiers - 1) {
        pushGeo(roofGeos, new RoundedBoxGeometry(tw * 0.7, 0.9, td * 0.7, 2, 0.3), 0, (t + 1) * th + 0.5, tz, mat4, '#4fa7a0');
      }
    }
    const ribbon = new THREE.Mesh(new RoundedBoxGeometry(wb.w - 1.2, 0.45, 0.45, 1, 0.12), shopGlowMat);
    ribbon.position.set(wb.x, gy + 3.35, sz + wb.d * 0.5 + 0.16);
    ribbon.rotation.y = wb.yaw;
    group.add(ribbon);
  });

  PENINSULA_WATERFRONT_SPECS.forEach((pw, idx) => {
    const wx = NORTH_PENINSULA_ORIGIN.x + pw.lx;
    const wz = NORTH_PENINSULA_ORIGIN.z + pw.lz;
    const gy = getGroundHeight(wx, wz);
    posV.set(wx, gy, wz);
    quat.setFromEuler(new THREE.Euler(0, pw.yaw, 0));
    mat4.compose(posV, quat, scaleOne);

    for (let t = 0; t < pw.tiers; t++) {
      const tw = pw.w - t * 4.4;
      const td = pw.d - t * 2.4;
      const th = 3.9;
      const tz = -t * 1.0;
      pushGeo(wallGeos, new RoundedBoxGeometry(tw, th, td, 2, 0.65), 0, t * th + th * 0.5, tz, mat4, '#f1ebdc');
      pushFacadePanels(tw, th - 0.5, td, 0, t * th + th * 0.5, tz, mat4, idx * 3 + t, t);
      pushGeo(trimGeos, new RoundedBoxGeometry(tw + 1.5, 0.76, td + 1.5, 2, 0.28), 0, (t + 1) * th, tz, mat4);
      if (t === pw.tiers - 1) {
        pushGeo(roofGeos, new RoundedBoxGeometry(tw * 0.65, 0.9, td * 0.65, 2, 0.3), 0, (t + 1) * th + 0.5, tz, mat4, '#d0603e');
      }
    }
    const strip = new THREE.Mesh(new RoundedBoxGeometry(pw.w * 0.9, 0.42, 0.45, 1, 0.12), shopGlowMat);
    strip.position.set(wx, gy + 3.4, wz + pw.d * 0.52);
    strip.rotation.y = pw.yaw;
    group.add(strip);
  });

  // 半岛圆弧塔楼 (52, -72)
  posV.set(52, getGroundHeight(52, -72), -72);
  quat.identity();
  mat4.compose(posV, quat, scaleOne);
  const roundGlassGeo = prepGeo(new THREE.CylinderGeometry(12.5, 13.0, 56, 32));
  const rgUv = roundGlassGeo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < rgUv.count; i++) rgUv.setXY(i, rgUv.getX(i) * 1.2, rgUv.getY(i) * 0.95);
  pushGeo(winGeos, roundGlassGeo, 0, 28, 0, mat4);
  for (let f = 1; f <= 16; f++) {
    pushGeo(trimGeos, new THREE.CylinderGeometry(13.3, 13.3, 0.72, 32), 0, f * 3.35, 0, mat4);
  }
  pushGeo(roofGeos, new THREE.CylinderGeometry(12.8, 13.2, 1.5, 32), 0, 56.5, 0, mat4, '#5b7fb0');

  // 合并全部城市建筑 Mesh（仅 4 次 Draw Call）
  if (wallGeos.length > 0) {
    const m = new THREE.Mesh(mergeGeometries(wallGeos, false)!, wallMat);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  if (winGeos.length > 0) {
    const m = new THREE.Mesh(mergeGeometries(winGeos, false)!, winMat);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  if (roofGeos.length > 0) {
    const m = new THREE.Mesh(mergeGeometries(roofGeos, false)!, roofMat);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  if (trimGeos.length > 0) {
    const m = new THREE.Mesh(mergeGeometries(trimGeos, false)!, trimMat);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }

  // --- 3. 濮阳市政服务中心容器 (-42, 1.3, -196)：Blender GLB + 永不卸载的前端红字招牌 ---
  const adminContainer = new THREE.Group();
  adminContainer.position.copy(ADMIN_CENTER_ORIGIN);
  group.add(adminContainer);

  const adminFallback = new THREE.Group();
  adminContainer.add(adminFallback);
  const fbWhite = toonMat({ color: '#f1ebdc', rim: 0.85, roofMask: false });
  const fbGlass = winMat;

  const fbRotunda = new THREE.Mesh(new THREE.CylinderGeometry(15.6, 15.8, 13.2, 36), fbGlass);
  fbRotunda.position.set(-26, 6.6, 12);
  fbRotunda.castShadow = true;
  adminFallback.add(fbRotunda);
  for (let f = 0; f < 4; f++) {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(17.5 - f * 0.2, 17.5, 1.0, 36), fbWhite);
    s.position.set(-26, 3.0 + f * 3.35, 12);
    adminFallback.add(s);
  }
  const fbSail = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 12.6, 58, 28), fbGlass);
  fbSail.position.set(14, 39, -6);
  fbSail.castShadow = true;
  adminFallback.add(fbSail);
  const fbAnnex = new THREE.Mesh(new RoundedBoxGeometry(17.2, 44, 15.6, 2, 0.6), fbGlass);
  fbAnnex.position.set(36, 22, -8);
  fbAnnex.castShadow = true;
  adminFallback.add(fbAnnex);

  let adminNightMats: THREE.MeshToonMaterial[] = [];
  loadZeldaAsset('admin_center', adminContainer, adminFallback, {
    onLoaded(_root, mats) {
      adminNightMats = mats;
    },
  });

  // 红字招牌「濮阳市政服务中心」永远由前端挂载在圆盘裙楼南缘
  const signTex = createChineseSignTexture({
    text: '濮阳市政服务中心',
    width: 1280,
    height: 220,
    color: '#d42a2a',
    strokeColor: '#fff8ec',
    glowColor: '#ff524a',
    fontSize: 106,
    letterSpacing: 16,
  });
  const signMat = toonMat({
    color: '#ffffff',
    map: signTex,
    emissive: '#ff423c',
    emissiveMap: signTex,
    emissiveIntensity: 0,
    transparent: true,
    side: THREE.DoubleSide,
    rim: 0.2,
    roofMask: false,
    snow: false,
  });
  signMat.alphaTest = 0.08;
  const signGeo = new THREE.CylinderGeometry(17.95, 17.95, 2.5, 32, 1, true, -Math.PI * 0.42, Math.PI * 0.68);
  const signMesh = new THREE.Mesh(signGeo, signMat);
  signMesh.position.set(-26, 14.3, 12);
  adminContainer.add(signMesh);

  // --- 4. 4 座白色石拱桥（5 孔镂空 ExtrudeGeometry + 路面双黄线 + 栏杆立柱 + 夜间暖金灯带）---
  const bridgeStoneMat = toonMat({ color: '#f1ebdc', rim: 0.85, roofMask: false });
  const bridgeRoadTex = createStylizedRoadTexture(1, 14);
  const bridgeRoadMat = toonMat({ color: '#ffffff', map: bridgeRoadTex, rim: 0.08, roofMask: false });
  const bridgeGlowMat = toonMat({
    color: '#ffe09c',
    emissive: '#ffbe55',
    emissiveIntensity: 0,
    rim: 0.4,
    roofMask: false,
    snow: false,
  });

  const postPositions: Array<{ x: number; y: number; z: number }> = [];
  for (const bx of BRIDGE_XS) {
    const nz = northShoreZ(bx) - 3;
    const sz = southShoreZ(bx) + 3;
    const spanLen = sz - nz;
    const centerZ = (nz + sz) * 0.5;

    const getArchDeck = (z: number) => getBridgeDeckY(bx, z) - 0.52;

    // 用 Shape 在 Z-Y 平面勾勒桥侧并挖 5 个拱洞（桥墩稳固扎入湖底 y=-2.2）
    const shape = new THREE.Shape();
    const steps = 36;
    shape.moveTo(nz, -2.2);
    for (let i = 0; i <= steps; i++) {
      const z = THREE.MathUtils.lerp(nz, sz, i / steps);
      shape.lineTo(z, getArchDeck(z));
    }
    shape.lineTo(sz, -2.2);

    const holeSpecs = [
      { u0: -0.46, u1: -0.35, h: 2.6 },
      { u0: -0.31, u1: -0.175, h: 3.6 },
      { u0: -0.135, u1: 0.135, h: 4.9 },
      { u0: 0.175, u1: 0.31, h: 3.6 },
      { u0: 0.35, u1: 0.46, h: 2.6 },
    ];
    for (let hi = holeSpecs.length - 1; hi >= 0; hi--) {
      const hs = holeSpecs[hi];
      const z0 = centerZ + hs.u0 * spanLen;
      const z1 = centerZ + hs.u1 * spanLen;
      shape.lineTo(z1, -2.2);
      const archSegs = 12;
      for (let ai = 0; ai <= archSegs; ai++) {
        const t = ai / archSegs;
        const z = THREE.MathUtils.lerp(z1, z0, t);
        const y = Math.sin(t * Math.PI) * hs.h;
        shape.lineTo(z, Math.max(-2.2, y));
      }
      shape.lineTo(z0, -2.2);
    }
    shape.closePath();

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 11.4,
      bevelEnabled: true,
      bevelThickness: 0.24,
      bevelSize: 0.22,
      bevelSegments: 2,
    });
    // Shape X=Z, Y=Y, Extrude Z=depth -> 旋转到世界：X 方向为桥宽
    extrudeGeo.rotateY(Math.PI * 0.5);
    extrudeGeo.translate(bx - 5.7, 0, 0);
    // 确认 extrudeGeo 旋转方向：rotateY(+PI/2) 把 (x, y, z) 变成 (z, y, -x)，所以 X=z_ext∈[0,11.4]，Z=-x_shape!
    // 为避免镜像错误，直接用矩阵精确交换：worldX = bx - 5.7 + extrudeZ, worldY = shapeY, worldZ = shapeX
    const extPos = extrudeGeo.attributes.position as THREE.BufferAttribute;
    // 先重算：重新构造未旋转的几何更干净！
    extrudeGeo.dispose();

    const cleanGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 11.4,
      bevelEnabled: true,
      bevelThickness: 0.24,
      bevelSize: 0.22,
      bevelSegments: 2,
    });
    const cPos = cleanGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < cPos.count; i++) {
      const sZ = cPos.getX(i);
      const sY = cPos.getY(i);
      const sExt = cPos.getZ(i);
      cPos.setXYZ(i, bx - 5.7 + sExt, sY, sZ);
    }
    cleanGeo.computeVertexNormals();
    const bridgeMesh = new THREE.Mesh(cleanGeo, bridgeStoneMat);
    bridgeMesh.castShadow = true;
    bridgeMesh.receiveShadow = true;
    group.add(bridgeMesh);

    // 桥面弧形路面条带与两侧暖金灯带
    const segs = 22;
    const segLen = spanLen / segs;
    for (let i = 0; i < segs; i++) {
      const u = (i + 0.5) / segs - 0.5;
      const zc = centerZ + u * spanLen;
      const dy = getBridgeDeckY(bx, zc);
      const slope = -8.0 * u * (2.35 / spanLen);

      const rSeg = new THREE.Mesh(new THREE.PlaneGeometry(8.8, segLen + 0.2), bridgeRoadMat);
      rSeg.rotation.x = -Math.PI / 2 - slope;
      rSeg.position.set(bx, dy + 0.04, zc);
      rSeg.receiveShadow = true;
      group.add(rSeg);

      for (const sideX of [-5.85, 5.85]) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, segLen + 0.22), bridgeGlowMat);
        strip.position.set(bx + sideX, dy - 0.55, zc);
        strip.rotation.x = -slope;
        group.add(strip);
      }
    }

    for (let z = nz + 3; z <= sz - 3; z += 4.5) {
      const dy = getBridgeDeckY(bx, z);
      postPositions.push({ x: bx - 5.2, y: dy + 0.42, z });
      postPositions.push({ x: bx + 5.2, y: dy + 0.42, z });
    }
  }

  // 桥面粗短圆角栏杆立柱 InstancedMesh
  const postGeo = new RoundedBoxGeometry(0.36, 0.92, 0.36, 1, 0.08);
  const postInst = new THREE.InstancedMesh(postGeo, bridgeStoneMat, Math.max(1, postPositions.length));
  const pDummy = new THREE.Object3D();
  postPositions.forEach((p, idx) => {
    pDummy.position.set(p.x, p.y, p.z);
    pDummy.updateMatrix();
    postInst.setMatrixAt(idx, pDummy.matrix);
  });
  postInst.castShadow = true;
  group.add(postInst);

  // --- 5. 红顶双重檐亭 (71, 61.5) ---
  const redWoodMat = toonMat({ color: '#b8452f', rim: 0.9, roofMask: false });
  const redTileMat = toonMat({ color: '#d04632', rim: 0.95, roofMask: false });
  const goldMat = toonMat({ color: '#efc048', rim: 1.0, roofMask: false });
  const stoneBaseMat = toonMat({ color: '#e6dece', rim: 0.7, roofMask: false });

  const pavGroup = new THREE.Group();
  pavGroup.position.set(PAVILION_POS.x, getGroundHeight(PAVILION_POS.x, PAVILION_POS.z), PAVILION_POS.z);
  const pavBase = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.9, 0.52, 6), stoneBaseMat);
  pavBase.position.y = 0.26;
  pavBase.receiveShadow = true;
  pavGroup.add(pavBase);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.85, 8), redWoodMat);
    col.position.set(Math.cos(a) * 2.55, 1.82, Math.sin(a) * 2.55);
    col.castShadow = true;
    pavGroup.add(col);
  }
  const pavBody = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 1.75, 6), trimMat);
  pavBody.position.y = 1.32;
  pavBody.castShadow = true;
  pavGroup.add(pavBody);

  const makeEavesRoof = (radius: number, height: number, yPos: number) => {
    const rg = new THREE.Group();
    rg.position.y = yPos;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 6), redTileMat);
    cone.castShadow = true;
    rg.add(cone);
    // 6 个上翘檐角三角饰片
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 4), redTileMat);
      tip.position.set(Math.cos(a) * (radius * 0.92), -height * 0.36, Math.sin(a) * (radius * 0.92));
      tip.rotation.order = 'YXZ';
      tip.rotation.y = -a + Math.PI * 0.5;
      tip.rotation.x = Math.PI * 0.36;
      rg.add(tip);
    }
    return rg;
  };
  pavGroup.add(makeEavesRoof(4.0, 1.2, 3.55));
  pavGroup.add(makeEavesRoof(2.55, 1.1, 4.48));
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), goldMat);
  finial.position.y = 5.15;
  pavGroup.add(finial);
  group.add(pavGroup);

  // --- 6. 游船码头 (78, 0.72, 49.5) + 4 艘停靠黄顶游船 ---
  const dockWoodMat = toonMat({ color: '#b0875a', rim: 0.65, roofMask: false });
  const dockLampMat = toonMat({
    color: '#fff2cf',
    emissive: '#ffbe5c',
    emissiveIntensity: 0,
    rim: 0.4,
    roofMask: false,
    snow: false,
  });

  const dockGroup = new THREE.Group();
  dockGroup.position.copy(DOCK_POS);
  dockGroup.rotation.y = DOCK_ROT_Y;

  const approach = new THREE.Mesh(new RoundedBoxGeometry(4.4, 0.38, 13.5, 1, 0.1), dockWoodMat);
  approach.position.set(0, 0, 4.5);
  approach.castShadow = true;
  approach.receiveShadow = true;

  const pierMain = new THREE.Mesh(new RoundedBoxGeometry(26, 0.44, 4.4, 1, 0.1), dockWoodMat);
  pierMain.position.set(0, 0, -4.2);
  pierMain.castShadow = true;
  pierMain.receiveShadow = true;
  dockGroup.add(approach, pierMain);

  // 红色迎宾牌坊
  for (const ax of [-2.05, 2.05]) {
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 3.6, 8), redWoodMat);
    pil.position.set(ax, 1.85, 8.8);
    pil.castShadow = true;
    dockGroup.add(pil);
  }
  const archBeam = new THREE.Mesh(new RoundedBoxGeometry(5.2, 0.38, 0.5, 1, 0.08), redWoodMat);
  archBeam.position.set(0, 3.45, 8.8);
  const archRoof = new THREE.Mesh(new RoundedBoxGeometry(5.8, 0.3, 1.2, 1, 0.08), redTileMat);
  archRoof.position.set(0, 3.85, 8.8);
  dockGroup.add(archBeam, archRoof);

  for (const px of [-11.5, -4, 4, 11.5]) {
    const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 2.3, 8), dockWoodMat);
    pile.position.set(px, 0.3, -6.2);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 10), dockLampMat);
    bulb.position.set(px, 1.5, -6.2);
    dockGroup.add(pile, bulb);
  }

  const mooredBoatLightMat = toonMat({
    color: '#ffe8b8',
    emissive: '#ffc46b',
    emissiveIntensity: 0,
    rim: 0.4,
    roofMask: false,
    snow: false,
  });
  for (let b = 0; b < 4; b++) {
    const moored = createBoatMesh('#f0c04a', mooredBoatLightMat);
    moored.scale.setScalar(0.95);
    moored.position.set(-9.5 + b * 6.4, -0.5, -8.5);
    moored.rotation.y = Math.PI * 0.5;
    dockGroup.add(moored);
  }
  group.add(dockGroup);

  // --- 6b. 生态湖心岛登岛码头 (x∈[240,255], z=-36) + 烟花观景石台 (274, -44) ---
  const islandDock = new THREE.Group();
  islandDock.position.set(247.5, 0.72, -36);
  const islandDeck = new THREE.Mesh(new RoundedBoxGeometry(15.0, 0.44, 4.6, 1, 0.12), dockWoodMat);
  islandDeck.castShadow = true;
  islandDeck.receiveShadow = true;
  islandDock.add(islandDeck);
  for (const ix of [-6.4, 1.5]) {
    for (const iz of [-2.0, 2.0]) {
      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 2.1, 8), dockWoodMat);
      pil.position.set(ix, 0.35, iz);
      islandDock.add(pil);
      if (ix < 0) {
        const lBulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), dockLampMat);
        lBulb.position.set(ix, 1.52, iz);
        islandDock.add(lBulb);
      }
    }
  }
  group.add(islandDock);

  // 湖心岛圆形石板烟花观景台 + 4 盏石灯笼 + 红色卡通烟花发射箱
  const islandPlaza = new THREE.Group();
  const islandPlazaY = getGroundHeight(274, -44);
  islandPlaza.position.set(274, islandPlazaY, -44);
  const islandStage = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 8.0, 0.36, 32), stoneBaseMat);
  islandStage.position.y = 0.18;
  islandStage.receiveShadow = true;
  islandPlaza.add(islandStage);

  const stageRing = new THREE.Mesh(new THREE.TorusGeometry(7.2, 0.14, 8, 36), stoneBaseMat);
  stageRing.rotation.x = Math.PI * 0.5;
  stageRing.position.y = 0.36;
  islandPlaza.add(stageRing);

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const lx = Math.cos(a) * 6.5;
    const lz = Math.sin(a) * 6.5;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.45, 6), stoneBaseMat);
    post.position.set(lx, 0.9, lz);
    const lan = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 10), dockLampMat);
    lan.position.set(lx, 1.75, lz);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.34, 6), redTileMat);
    cap.position.set(lx, 2.08, lz);
    islandPlaza.add(post, lan, cap);
  }

  // 烟花发射箱
  const launcherGroup = new THREE.Group();
  launcherGroup.position.set(0, 0.36, 0);
  const lBox = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.72, 1.5, 2, 0.1), redWoodMat);
  lBox.position.y = 0.36;
  lBox.castShadow = true;
  launcherGroup.add(lBox);
  for (const ox of [-0.36, 0.36]) {
    for (const oz of [-0.36, 0.36]) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.85, 8), goldMat);
      tube.position.set(ox, 0.82, oz);
      launcherGroup.add(tube);
    }
  }
  islandPlaza.add(launcherGroup);
  group.add(islandPlaza);

  // --- 7. 路灯（Instanced 灯柱/灯球 + Layer 1 地面暖光池）+ 严格 ≤ 6 盏定点 PointLight ---
  const lampSpecs: Array<{ x: number; y: number; z: number; h: number; pool: number }> = [];
  for (let x = -250; x <= 340; x += 26) {
    lampSpecs.push({ x, y: getGroundHeight(x, 95.5), z: 95.5, h: 7.4, pool: 30 });
    lampSpecs.push({ x, y: getGroundHeight(x, 110.0), z: 110.0, h: 7.8, pool: 36 });
    lampSpecs.push({ x, y: getGroundHeight(x, 124.5), z: 124.5, h: 7.4, pool: 30 });
    const sz = southShoreZ(x) + 3.2;
    lampSpecs.push({ x, y: getGroundHeight(x, sz), z: sz, h: 4.8, pool: 18 });
    const nz = northShoreZ(x) - 3.6;
    lampSpecs.push({ x, y: getGroundHeight(x, nz), z: nz, h: 5.0, pool: 22 });
    lampSpecs.push({ x, y: getGroundHeight(x, -143.0), z: -143.0, h: 7.2, pool: 28 });
  }
  for (const bx of BRIDGE_XS) {
    for (const bz of [-36, -12, 12, 36]) {
      const dy = getBridgeDeckY(bx, bz);
      lampSpecs.push({ x: bx - 5.2, y: dy + 0.4, z: bz, h: 5.8, pool: 16 });
      lampSpecs.push({ x: bx + 5.2, y: dy + 0.4, z: bz, h: 5.8, pool: 16 });
    }
  }

  const poleMat = toonMat({ color: '#cfd8e2', rim: 0.5, roofMask: false });
  const bulbMat = toonMat({ color: '#fff3d2', emissive: '#ffca6e', emissiveIntensity: 0, rim: 0.2, roofMask: false, snow: false });
  const poleInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.14, 1, 8), poleMat, lampSpecs.length);
  const bulbInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.28, 10, 10), bulbMat, lampSpecs.length);

  const poolTex = createLampPoolTexture();
  const poolGeo = new THREE.PlaneGeometry(1, 1);
  poolGeo.rotateX(-Math.PI / 2);
  const poolMat = new THREE.MeshBasicMaterial({
    map: poolTex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const poolInst = new THREE.InstancedMesh(poolGeo, poolMat, lampSpecs.length);
  poolInst.layers.set(1);
  poolInst.visible = false;

  lampSpecs.forEach((ls, idx) => {
    pDummy.position.set(ls.x, ls.y + ls.h * 0.5, ls.z);
    pDummy.rotation.set(0, 0, 0);
    pDummy.scale.set(1, ls.h, 1);
    pDummy.updateMatrix();
    poleInst.setMatrixAt(idx, pDummy.matrix);

    pDummy.position.set(ls.x, ls.y + ls.h + 0.14, ls.z);
    pDummy.scale.setScalar(1);
    pDummy.updateMatrix();
    bulbInst.setMatrixAt(idx, pDummy.matrix);

    pDummy.position.set(ls.x, ls.y + 0.18, ls.z);
    pDummy.scale.set(ls.pool, 1, ls.pool);
    pDummy.updateMatrix();
    poolInst.setMatrixAt(idx, pDummy.matrix);
  });
  poleInst.instanceMatrix.needsUpdate = true;
  bulbInst.instanceMatrix.needsUpdate = true;
  poolInst.instanceMatrix.needsUpdate = true;
  group.add(poleInst, bulbInst, poolInst);

  // 严格控制全场景 PointLight 数量（此处 6 盏 + boats.ts 2 盏 = 共 8 盏）
  const keyPointLights: THREE.PointLight[] = [];
  const lightConfigs: Array<[number, number, number, string, number, number]> = [
    [ADMIN_CENTER_ORIGIN.x - 26, LAND_Y + 18, ADMIN_CENTER_ORIGIN.z + 32, '#ffe0a8', 75, 55],
    [ADMIN_CENTER_ORIGIN.x + 14, LAND_Y + 32, ADMIN_CENTER_ORIGIN.z + 18, '#dcecff', 95, 65],
    [152, 6, 34, '#ffca78', 75, 45],
    [DOCK_POS.x, 5, DOCK_POS.z, '#ffc472', 55, 42],
    [-70, 9, 0, '#ffd488', 65, 45],
    [32, 9, 0, '#ffd488', 65, 45],
  ];
  const targetIntensities = lightConfigs.map((c) => c[5]);
  for (const [lx, ly, lz, lcol, ldist] of lightConfigs) {
    const pl = new THREE.PointLight(lcol, 0, ldist, 1.5);
    pl.position.set(lx, ly, lz);
    group.add(pl);
    keyPointLights.push(pl);
  }

  return {
    group,
    setNightFactor(night: number) {
      const glow = THREE.MathUtils.smoothstep(night, 0.16, 0.92);
      winMat.emissiveIntensity = glow * 1.15;
      shopGlowMat.emissiveIntensity = glow * 1.4;
      signMat.emissiveIntensity = glow * 1.5;
      bridgeGlowMat.emissiveIntensity = glow * 2.0;
      dockLampMat.emissiveIntensity = glow * 2.2;
      mooredBoatLightMat.emissiveIntensity = glow * 1.6;
      bulbMat.emissiveIntensity = glow * 2.4;
      poolMat.opacity = glow * 0.9;
      poolInst.visible = glow > 0.01;

      for (const m of adminNightMats) {
        m.emissiveIntensity = glow * 1.0;
      }
      for (let i = 0; i < keyPointLights.length; i++) {
        keyPointLights[i].intensity = glow * targetIntensities[i];
      }
    },
  };
}
