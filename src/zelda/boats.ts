import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BOAT_ROUTES_POINTS, DRAGON_RAFT_ROUTE_POINTS } from './layout';
import { toonMat } from './toon';
import { loadZeldaAsset } from './assets';

const boatHullMat = toonMat({ color: '#f4f0e6', rim: 0.9, roofMask: false });
const boatDeckMat = toonMat({ color: '#b48b5e', rim: 0.5, roofMask: false });
const boatTrimMat = toonMat({ color: '#385c78', rim: 0.7, roofMask: false });

/** 圆润玩具感小游船（用于 3 艘巡航游船及码头停靠游船） */
export function createBoatMesh(canopyColor: string, cabinLightMat: THREE.MeshToonMaterial): THREE.Group {
  const boat = new THREE.Group();

  const hull = new THREE.Mesh(new RoundedBoxGeometry(2.15, 0.72, 5.1, 2, 0.28), boatHullMat);
  hull.position.set(0, 0.34, 0);
  hull.castShadow = true;
  boat.add(hull);

  const bow = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.85, 8), boatHullMat);
  bow.rotation.x = Math.PI * 0.5;
  bow.scale.set(1.0, 1.0, 0.58);
  bow.position.set(0, 0.38, 3.25);
  bow.castShadow = true;
  boat.add(bow);

  const deck = new THREE.Mesh(new RoundedBoxGeometry(1.82, 0.16, 4.5, 1, 0.06), boatDeckMat);
  deck.position.set(0, 0.72, 0.02);
  boat.add(deck);

  const cabin = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.82, 2.7, 2, 0.14), cabinLightMat);
  cabin.position.set(0, 1.15, -0.15);
  cabin.castShadow = true;
  boat.add(cabin);

  const canopyMat = toonMat({ color: canopyColor, rim: 1.0, roofMask: false });
  const roof = new THREE.Mesh(new RoundedBoxGeometry(1.96, 0.28, 3.55, 2, 0.12), canopyMat);
  roof.position.set(0, 1.66, -0.15);
  roof.castShadow = true;
  boat.add(roof);

  const stripe = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.14, 4.9, 1, 0.05), boatTrimMat);
  stripe.position.set(0, 0.58, 0);
  boat.add(stripe);

  const bowLamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), cabinLightMat);
  bowLamp.position.set(0, 0.78, 3.85);
  boat.add(bowLamp);

  return boat;
}

/** 游龙龙头前端简化兜底（仅当 Blender GLB 加载前/失败时显示，短竹排无护栏） */
function createDragonHeadFallback(
  goldMat: THREE.Material,
  redMat: THREE.Material,
  bambooMat: THREE.Material,
  pearlMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  for (let i = -3; i <= 3; i++) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 2.8, 8), bambooMat);
    pole.rotation.x = Math.PI * 0.5;
    pole.position.set(i * 0.28, 0.14, 0.0);
    g.add(pole);
  }
  const neckCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.35, -0.45),
    new THREE.Vector3(0, 1.1, 0.45),
    new THREE.Vector3(0, 2.15, 1.45),
    new THREE.Vector3(0, 2.65, 2.05),
  ]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(neckCurve, 14, 0.48, 10, false), goldMat));
  const head = new THREE.Mesh(new RoundedBoxGeometry(1.05, 0.85, 1.35, 2, 0.25), goldMat);
  head.position.set(0, 2.75, 2.45);
  const jaw = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.3, 0.9, 2, 0.1), redMat);
  jaw.position.set(0, 2.25, 3.0);
  jaw.rotation.x = 0.25;
  const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), pearlMat);
  pearl.position.set(0, 2.6, 3.4);
  g.add(head, jaw, pearl);
  return g;
}

/** 单节独立游龙竹排（无两侧护栏、短节距清晰分离、中轴细牵引竹绳 + 暖橙/金黄彩伞灯笼） */
function createDragonBodySegment(
  bambooMat: THREE.Material,
  goldMat: THREE.Material,
  umbrellaMat: THREE.Material,
  lanternMat: THREE.Material,
  bulbMat: THREE.Material,
  isTail = false
): THREE.Group {
  const seg = new THREE.Group();
  const len = isTail ? 2.35 : 2.45;

  for (let i = -3; i <= 3; i++) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, len, 8), bambooMat);
    pole.rotation.x = Math.PI * 0.5;
    pole.position.set(i * 0.28, 0.14, 0);
    pole.castShadow = true;
    seg.add(pole);
  }
  const deck = new THREE.Mesh(new RoundedBoxGeometry(1.9, 0.11, len * 0.84, 1, 0.04), bambooMat);
  deck.position.set(0, 0.23, 0);
  seg.add(deck);

  // 中轴细连接绳，节间保留 ~1.7m 水面空隙
  const hitch = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.55, 6), bambooMat);
  hitch.rotation.x = Math.PI * 0.5;
  hitch.position.set(0, 0.19, len * 0.5 + 0.72);
  seg.add(hitch);

  // 紧贴竹排边缘的微弱暖灯边条（严禁任何两侧护栏/立柱）
  for (const sx of [-0.94, 0.94]) {
    const edgeGlow = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, len * 0.8), lanternMat);
    edgeGlow.position.set(sx, 0.24, 0);
    seg.add(edgeGlow);
  }

  if (!isTail) {
    const poleH = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.9, 8), bambooMat);
    poleH.position.set(0, 1.08, 0);
    seg.add(poleH);

    const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.24, 0.46, 8), umbrellaMat);
    canopy.position.set(0, 2.06, 0);
    canopy.castShadow = true;
    seg.add(canopy);

    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), goldMat);
    finial.position.set(0, 2.31, 0);
    seg.add(finial);

    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 10), bulbMat);
    bulb.position.set(0, 1.72, 0);
    seg.add(bulb);
  } else {
    const tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.3, 0.8),
      new THREE.Vector3(0, 1.05, -0.2),
      new THREE.Vector3(0, 2.28, -1.45),
    ]);
    const spine = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 14, 0.26, 8, false), goldMat);
    spine.castShadow = true;
    seg.add(spine);

    const fin = new THREE.Mesh(new THREE.ConeGeometry(1.04, 1.28, 4), umbrellaMat);
    fin.rotation.x = -Math.PI * 0.36;
    fin.scale.set(0.35, 1.0, 1.25);
    fin.position.set(0, 2.5, -1.62);
    seg.add(fin);
  }

  return seg;
}

export interface BoatsAndDragonHandle {
  group: THREE.Group;
  raftWorldPositions: THREE.Vector3[];
  boatWakes: THREE.Vector4[];
  raftSegmentCount: number;
  boatCount: number;
  getDragonRaftCameraPose: (outPos: THREE.Vector3, outTarget: THREE.Vector3) => void;
  getDragonRaftRiderPose: (outPos: THREE.Vector3) => number;
  update: (elapsed: number, nightFactor: number, sunsetFactor: number) => void;
}

/** 创建 3 艘独立航道糖果色游船 + 1 条 11 截清晰分离、无护栏游龙竹筏 */
export function createZeldaBoatsAndDragonRaft(): BoatsAndDragonHandle {
  const group = new THREE.Group();

  // --- 1. 3 艘独立航道游船 ---
  const canopyColors = ['#f0c04a', '#4f8fd0', '#e0604c'];
  const boatCabinLightMat = toonMat({
    color: '#ffe8b8',
    emissive: '#ffc46b',
    emissiveIntensity: 0,
    rim: 0.4,
    roofMask: false,
  });

  const boatRoutes = BOAT_ROUTES_POINTS.map((pts) => new THREE.CatmullRomCurve3(pts, true));
  const cruisingBoats = boatRoutes.map((curve, idx) => {
    const mesh = createBoatMesh(canopyColors[idx], boatCabinLightMat);
    group.add(mesh);
    return {
      mesh,
      curve,
      speed: 0.01 + idx * 0.002,
      phase: idx * 0.31,
    };
  });

  // --- 2. 11 截游龙竹筏 ---
  const raftRoute = new THREE.CatmullRomCurve3(DRAGON_RAFT_ROUTE_POINTS, true, 'catmullrom', 0.45);
  const raftTotalArc = raftRoute.getLength();
  const raftSegmentCount = 11;
  const segmentSpacingMeters = 4.18;
  const segmentArcStep = segmentSpacingMeters / raftTotalArc;

  const bambooMat = toonMat({ color: '#be9244', rim: 0.75, roofMask: false });
  const goldMat = toonMat({ color: '#f0aa2e', rim: 1.1, roofMask: false });
  const redMat = toonMat({ color: '#dd3c26', rim: 1.0, roofMask: false });
  const pearlMat = toonMat({
    color: '#80d4ff',
    emissive: '#70d0ff',
    emissiveIntensity: 0.35,
    rim: 0.6,
    roofMask: false,
  });
  const umbrellaOrangeMat = toonMat({
    color: '#f28c2c',
    emissive: '#ff9632',
    emissiveIntensity: 0,
    rim: 0.95,
    roofMask: false,
  });
  const umbrellaGoldMat = toonMat({
    color: '#f5b23c',
    emissive: '#ffba42',
    emissiveIntensity: 0,
    rim: 0.95,
    roofMask: false,
  });
  const lanternMat = toonMat({
    color: '#ffca4c',
    emissive: '#ffae38',
    emissiveIntensity: 0,
    rim: 0.4,
    roofMask: false,
  });
  const bulbMat = toonMat({
    color: '#fff2cf',
    emissive: '#ffdf9a',
    emissiveIntensity: 0,
    rim: 0.2,
    roofMask: false,
  });

  const raftSegments: THREE.Group[] = [];
  const raftWorldPositions: THREE.Vector3[] = [];
  let dragonHeadNightMats: THREE.MeshToonMaterial[] = [];

  const headSlot = new THREE.Group();
  const headFallback = createDragonHeadFallback(goldMat, redMat, bambooMat, pearlMat);
  headSlot.add(headFallback);
  loadZeldaAsset('dragon_raft_head', headSlot, headFallback, {
    rotY: Math.PI,
    onLoaded(_root, mats) {
      dragonHeadNightMats = mats;
    },
  });
  group.add(headSlot);
  raftSegments.push(headSlot);
  raftWorldPositions.push(new THREE.Vector3());

  for (let i = 1; i < raftSegmentCount; i++) {
    const seg = createDragonBodySegment(
      bambooMat,
      goldMat,
      i % 2 === 1 ? umbrellaOrangeMat : umbrellaGoldMat,
      lanternMat,
      bulbMat,
      i === raftSegmentCount - 1
    );
    group.add(seg);
    raftSegments.push(seg);
    raftWorldPositions.push(new THREE.Vector3());
  }

  // 2 盏随龙点光源（加 architecture 6 盏，总计 8 盏）
  const raftFollowLights: THREE.PointLight[] = [];
  for (let i = 0; i < 2; i++) {
    const pl = new THREE.PointLight('#ffb248', 0, 30, 1.7);
    group.add(pl);
    raftFollowLights.push(pl);
  }

  const boatWakes: THREE.Vector4[] = [
    new THREE.Vector4(0, 0, 0, 0),
    new THREE.Vector4(0, 0, 0, 0),
    new THREE.Vector4(0, 0, 0, 0),
    new THREE.Vector4(0, 0, 0, 0),
    new THREE.Vector4(0, 0, 0, 0),
  ];

  const tmpPt = new THREE.Vector3();
  const tmpTan = new THREE.Vector3();
  const boatPos = new THREE.Vector3();
  const boatTan = new THREE.Vector3();

  function update(elapsed: number, nightFactor: number, sunsetFactor: number): void {
    const nightGlow = THREE.MathUtils.smoothstep(nightFactor, 0.16, 0.92);
    const raftGlow = Math.max(nightGlow, sunsetFactor * 0.42);

    const headFrac = (0.36 + elapsed * 0.0085) % 1.0;
    let headFwdX = 1;
    let headFwdZ = 0;

    for (let i = 0; i < raftSegmentCount; i++) {
      const segFrac = (((headFrac - i * segmentArcStep) % 1.0) + 1.0) % 1.0;
      raftRoute.getPointAt(segFrac, tmpPt);
      raftRoute.getTangentAt(segFrac, tmpTan);

      if (i === 0) {
        const hLen = Math.hypot(tmpTan.x, tmpTan.z) || 1;
        headFwdX = tmpTan.x / hLen;
        headFwdZ = tmpTan.z / hLen;
      }

      const bob = Math.sin(elapsed * 2.2 - i * 0.65) * 0.05;
      const seg = raftSegments[i];
      seg.position.set(tmpPt.x, 0.08 + bob, tmpPt.z);
      seg.rotation.set(Math.sin(elapsed * 1.9 - i * 0.5) * 0.025, Math.atan2(tmpTan.x, tmpTan.z), 0);
      raftWorldPositions[i].copy(seg.position);
    }

    // 龙头前端 2.1m 处发出 Kelvin V 字尾波
    boatWakes[3].set(
      raftWorldPositions[0].x + headFwdX * 2.1,
      raftWorldPositions[0].z + headFwdZ * 2.1,
      headFwdX,
      headFwdZ
    );

    boatCabinLightMat.emissiveIntensity = nightGlow * 1.6;
    lanternMat.emissiveIntensity = raftGlow * 2.2;
    bulbMat.emissiveIntensity = raftGlow * 2.6;
    umbrellaOrangeMat.emissiveIntensity = raftGlow * 0.62;
    umbrellaGoldMat.emissiveIntensity = raftGlow * 0.62;
    for (const dm of dragonHeadNightMats) {
      dm.emissiveIntensity = raftGlow * 1.15;
    }

    const followIndices = [0, 5];
    for (let k = 0; k < 2; k++) {
      const rp = raftWorldPositions[followIndices[k]];
      raftFollowLights[k].position.set(rp.x, rp.y + 2.6, rp.z);
      raftFollowLights[k].intensity = nightGlow * 20.0;
    }

    for (let b = 0; b < cruisingBoats.length; b++) {
      const cb = cruisingBoats[b];
      const frac = (elapsed * cb.speed + cb.phase) % 1.0;
      cb.curve.getPointAt(frac, boatPos);
      cb.curve.getTangentAt(frac, boatTan);
      cb.mesh.position.set(boatPos.x, 0.06 + Math.sin(elapsed * 2.0 + b) * 0.04, boatPos.z);
      cb.mesh.rotation.y = Math.atan2(boatTan.x, boatTan.z);
      const bLen = Math.hypot(boatTan.x, boatTan.z) || 1;
      const bFwdX = boatTan.x / bLen;
      const bFwdZ = boatTan.z / bLen;
      boatWakes[b].set(boatPos.x + bFwdX * 3.1, boatPos.z + bFwdZ * 3.1, bFwdX, bFwdZ);
    }
  }

  update(0, 0, 0);

  return {
    group,
    raftWorldPositions,
    boatWakes,
    raftSegmentCount,
    boatCount: cruisingBoats.length,
    getDragonRaftCameraPose(outPos: THREE.Vector3, outTarget: THREE.Vector3) {
      const head = raftWorldPositions[0];
      const mid = raftWorldPositions[2];
      const dirX = head.x - mid.x;
      const dirZ = head.z - mid.z;
      const len = Math.hypot(dirX, dirZ) || 1;
      const nx = dirX / len;
      const nz = dirZ / len;
      outTarget.set(head.x - nx * 3.5, 2.0, head.z - nz * 3.5);
      outPos.set(head.x + nx * 13.0 - nz * 11.5, 6.6, head.z + nz * 13.0 + nx * 11.5);
    },
    getDragonRaftRiderPose(outPos: THREE.Vector3): number {
      const seg = raftSegments[2];
      outPos.set(seg.position.x, seg.position.y + 0.32, seg.position.z);
      return seg.rotation.y;
    },
    update,
  };
}
