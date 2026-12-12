import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  BRIDGE_XS,
  DOCK_POS,
  DOCK_ROT_Y,
  NORTH_PENINSULA_ORIGIN,
  PENINSULA_WATERFRONT_SPECS,
  PLAZA_POS,
  WEST_WATERFRONT_SPECS,
  getBridgeZBounds,
  northShoreZ,
  southShoreZ,
} from './layout';
import { getGroundHeight } from './terrain';
import { toonMat } from './toon';

export interface MiniaturePropsHandle {
  group: THREE.Group;
  setNightFactor: (night: number) => void;
}

/**
 * 湖畔微缩生活感微道具（纯 InstancedMesh，零性能损耗）：
 * - 滨湖木石长椅
 * - 圆广场与北岸亲水露台彩色遮阳伞茶座
 * - 夜晚自动点亮的低矮花岗岩庭院柱灯
 * - 码头红白救生圈与系船柱
 */
export function createMiniatureProps(): MiniaturePropsHandle {
  const group = new THREE.Group();
  const dummy = new THREE.Object3D();

  // --- 1. 滨湖休闲木石长椅 ---
  const woodMat = toonMat({ color: '#c4864b', roughness: 0.68, metalness: 0.02, rim: 0.4, roofMask: false });
  const stoneLegMat = toonMat({ color: '#c8cdd4', roughness: 0.84, metalness: 0.04, rim: 0.35, roofMask: false });

  const seatGeo = new RoundedBoxGeometry(1.9, 0.14, 0.56, 1, 0.04);
  const backGeo = new RoundedBoxGeometry(1.9, 0.42, 0.10, 1, 0.03);
  const legGeo = new THREE.BoxGeometry(0.14, 0.42, 0.48);

  const benchSpecs: Array<{ x: number; z: number; rotY: number }> = [];
  for (let x = -225; x <= 325; x += 28) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 11)) continue;
    if (Math.abs(x - PLAZA_POS.x) < 18) continue;
    benchSpecs.push({ x, z: southShoreZ(x) + 3.6, rotY: Math.PI });
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 1.15 - Math.PI * 0.58;
    benchSpecs.push({
      x: PLAZA_POS.x + Math.cos(a) * 12.2,
      z: PLAZA_POS.z + Math.sin(a) * 12.2,
      rotY: -a - Math.PI * 0.5,
    });
  }

  const benchSeatInst = new THREE.InstancedMesh(seatGeo, woodMat, benchSpecs.length);
  const benchBackInst = new THREE.InstancedMesh(backGeo, woodMat, benchSpecs.length);
  const benchLegInst = new THREE.InstancedMesh(legGeo, stoneLegMat, benchSpecs.length * 2);
  benchSeatInst.castShadow = true;
  benchSeatInst.receiveShadow = true;
  benchBackInst.castShadow = true;

  benchSpecs.forEach((b, idx) => {
    const gy = getGroundHeight(b.x, b.z);
    const cs = Math.cos(b.rotY);
    const sn = Math.sin(b.rotY);

    dummy.position.set(b.x, gy + 0.46, b.z);
    dummy.rotation.set(0, b.rotY, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    benchSeatInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(b.x - sn * 0.24, gy + 0.72, b.z - cs * 0.24);
    dummy.rotation.set(-0.14, b.rotY, 0);
    dummy.updateMatrix();
    benchBackInst.setMatrixAt(idx, dummy.matrix);

    for (let li = 0; li < 2; li++) {
      const side = li === 0 ? -0.74 : 0.74;
      dummy.position.set(b.x + cs * side, gy + 0.21, b.z - sn * side);
      dummy.rotation.set(0, b.rotY, 0);
      dummy.updateMatrix();
      benchLegInst.setMatrixAt(idx * 2 + li, dummy.matrix);
    }
  });
  benchSeatInst.instanceMatrix.needsUpdate = true;
  benchBackInst.instanceMatrix.needsUpdate = true;
  benchLegInst.instanceMatrix.needsUpdate = true;
  group.add(benchSeatInst, benchBackInst, benchLegInst);

  // --- 2. 亲水露台与广场彩色遮阳伞茶座 ---
  const parasolGeo = new THREE.ConeGeometry(1.55, 0.62, 8);
  const poleGeo = new THREE.CylinderGeometry(0.045, 0.045, 2.25, 6);
  const tableGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.08, 12);

  const parasolMat = toonMat({ roughness: 0.72, metalness: 0.02, rim: 0.45, roofMask: false });
  const poleMat = toonMat({ color: '#e6eaef', roughness: 0.35, metalness: 0.55, envMapIntensity: 1.0, rim: 0.3, roofMask: false });
  const tableMat = toonMat({ color: '#f7f3ea', roughness: 0.58, metalness: 0.05, rim: 0.3, roofMask: false });

  const parasolSpots: Array<{ x: number; y: number; z: number }> = [];
  // 南岸观景圆广场四周遮阳伞茶座
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.35;
    const px = PLAZA_POS.x + Math.cos(a) * 8.4;
    const pz = PLAZA_POS.z + Math.sin(a) * 8.4;
    parasolSpots.push({ x: px, y: getGroundHeight(px, pz), z: pz });
  }
  // 北岸滨水露台与半岛露台外摆遮阳伞
  for (const wb of WEST_WATERFRONT_SPECS) {
    const sz = getBridgeZBounds(wb.x).nShore - 16;
    const baseZ = sz + wb.d * 0.5 + 1.45;
    const y = getGroundHeight(wb.x, baseZ) + 0.38;
    parasolSpots.push({ x: wb.x - wb.w * 0.24, y, z: baseZ });
    parasolSpots.push({ x: wb.x + wb.w * 0.24, y, z: baseZ });
  }
  for (const pw of PENINSULA_WATERFRONT_SPECS) {
    const wx = NORTH_PENINSULA_ORIGIN.x + pw.lx;
    const wz = NORTH_PENINSULA_ORIGIN.z + pw.lz + pw.d * 0.5 + 1.45;
    parasolSpots.push({ x: wx, y: getGroundHeight(wx, wz) + 0.38, z: wz });
  }

  const parasolColors = ['#f07868', '#f5f0e2', '#64b29c', '#5ca2db', '#f2b852'];
  const parasolInst = new THREE.InstancedMesh(parasolGeo, parasolMat, parasolSpots.length);
  const poleInst = new THREE.InstancedMesh(poleGeo, poleMat, parasolSpots.length);
  const tableInst = new THREE.InstancedMesh(tableGeo, tableMat, parasolSpots.length);
  parasolInst.castShadow = true;
  tableInst.castShadow = true;

  const tmpCol = new THREE.Color();
  parasolSpots.forEach((p, idx) => {
    dummy.position.set(p.x, p.y + 2.28, p.z);
    dummy.rotation.set(0, idx * 0.65, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    parasolInst.setMatrixAt(idx, dummy.matrix);
    tmpCol.set(parasolColors[idx % parasolColors.length]);
    parasolInst.setColorAt(idx, tmpCol);

    dummy.position.set(p.x, p.y + 1.12, p.z);
    dummy.updateMatrix();
    poleInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(p.x, p.y + 0.72, p.z);
    dummy.updateMatrix();
    tableInst.setMatrixAt(idx, dummy.matrix);
  });
  parasolInst.instanceMatrix.needsUpdate = true;
  if (parasolInst.instanceColor) parasolInst.instanceColor.needsUpdate = true;
  poleInst.instanceMatrix.needsUpdate = true;
  tableInst.instanceMatrix.needsUpdate = true;
  group.add(parasolInst, poleInst, tableInst);

  // --- 3. 湖畔暖光低矮石材庭院柱灯（夜间自动柔和亮起）---
  const bollardBodyMat = toonMat({ color: '#7e8690', roughness: 0.78, metalness: 0.12, rim: 0.35, roofMask: false });
  const bollardGlowMat = toonMat({
    color: '#fff1cc',
    emissive: '#ffbd58',
    emissiveIntensity: 0,
    roughness: 0.3,
    rim: 0.2,
    roofMask: false,
    snow: false,
  });

  const bollardBodyGeo = new RoundedBoxGeometry(0.24, 0.72, 0.24, 1, 0.04);
  const bollardLanternGeo = new THREE.BoxGeometry(0.20, 0.18, 0.20);
  const bollardSpots: Array<[number, number]> = [];
  for (let x = -236; x <= 332; x += 22) {
    if (BRIDGE_XS.some((bx) => Math.abs(x - bx) < 9.5)) continue;
    bollardSpots.push([x, southShoreZ(x) + 1.85]);
    bollardSpots.push([x + 6, northShoreZ(x) - 2.05]);
  }

  const bollardBodyInst = new THREE.InstancedMesh(bollardBodyGeo, bollardBodyMat, bollardSpots.length);
  const bollardLanternInst = new THREE.InstancedMesh(bollardLanternGeo, bollardGlowMat, bollardSpots.length);
  bollardBodyInst.castShadow = true;

  bollardSpots.forEach(([bx, bz], idx) => {
    const gy = getGroundHeight(bx, bz);
    dummy.position.set(bx, gy + 0.36, bz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    bollardBodyInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(bx, gy + 0.80, bz);
    dummy.updateMatrix();
    bollardLanternInst.setMatrixAt(idx, dummy.matrix);
  });
  bollardBodyInst.instanceMatrix.needsUpdate = true;
  bollardLanternInst.instanceMatrix.needsUpdate = true;
  group.add(bollardBodyInst, bollardLanternInst);

  // --- 4. 码头红白救生圈与铁艺系船桩 ---
  const ringMat = toonMat({ color: '#e6523e', roughness: 0.48, metalness: 0.04, rim: 0.5, roofMask: false });
  const ironMat = toonMat({ color: '#39414a', roughness: 0.42, metalness: 0.65, envMapIntensity: 1.1, rim: 0.35, roofMask: false });
  const lifeRingGeo = new THREE.TorusGeometry(0.32, 0.09, 8, 16);
  const cleatGeo = new THREE.CylinderGeometry(0.11, 0.14, 0.42, 8);

  const dockGroup = new THREE.Group();
  dockGroup.position.copy(DOCK_POS);
  dockGroup.rotation.y = DOCK_ROT_Y;
  for (const bx of [-10.5, -3.5, 3.5, 10.5]) {
    const cleat = new THREE.Mesh(cleatGeo, ironMat);
    cleat.position.set(bx, 0.38, -2.3);
    dockGroup.add(cleat);
  }
  for (const lx of [-8.0, 8.0]) {
    const ring = new THREE.Mesh(lifeRingGeo, ringMat);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(lx, 0.28, -5.8);
    dockGroup.add(ring);
  }
  group.add(dockGroup);

  group.traverse((o) => o.layers.set(1));

  return {
    group,
    setNightFactor(night: number) {
      bollardGlowMat.emissiveIntensity = THREE.MathUtils.smoothstep(night, 0.18, 0.88) * 1.9;
    },
  };
}
