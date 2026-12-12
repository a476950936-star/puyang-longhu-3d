import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BOAT_ROUTES_POINTS, DRAGON_RAFT_ROUTE_POINTS } from './layout';
import { toonMat } from './toon';
import { loadZeldaAsset } from './assets';

const boatHullMat = toonMat({ color: '#f4f0e6', rim: 0.9, roofMask: false });
const boatDeckMat = toonMat({ color: '#b48b5e', rim: 0.5, roofMask: false });
const boatTrimMat = toonMat({ color: '#385c78', rim: 0.7, roofMask: false });

const duckBodyMat = toonMat({ color: '#ffd43b', rim: 0.9, roofMask: false });
const duckWingMat = toonMat({ color: '#f6bc24', rim: 0.85, roofMask: false });
const duckBillMat = toonMat({ color: '#ff7b24', rim: 0.7, roofMask: false });
const duckEyeMat = toonMat({ color: '#1b2230', rim: 0.1, roofMask: false, warmCool: false });
const duckEyeGlintMat = toonMat({ color: '#ffffff', rim: 0.0, roofMask: false, warmCool: false, snow: false });

const swanBodyMat = toonMat({ color: '#fafcff', rim: 0.95, roofMask: false });
const swanWingMat = toonMat({ color: '#edf3fa', rim: 0.9, roofMask: false });
const swanBeakMat = toonMat({ color: '#f47b26', rim: 0.65, roofMask: false });

/** 圆润可爱小黄鸭脚踏游船（朝 +Z 前进） */
export function createYellowDuckBoatMesh(cabinLightMat: THREE.MeshStandardMaterial): THREE.Group {
  const duck = new THREE.Group();

  // 圆润鹅卵石感鸭身浮体
  const body = new THREE.Mesh(new THREE.SphereGeometry(1.45, 14, 12), duckBodyMat);
  body.scale.set(0.95, 0.56, 1.85);
  body.position.set(0, 0.42, -0.15);
  body.castShadow = true;
  duck.add(body);

  // 微微上翘的鸭尾
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.15, 8), duckWingMat);
  tail.rotation.x = -Math.PI * 0.34;
  tail.position.set(0, 0.96, -2.55);
  tail.castShadow = true;
  duck.add(tail);

  // 两侧圆润小翅膀
  for (const sx of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.SphereGeometry(0.65, 10, 8), duckWingMat);
    wing.scale.set(0.32, 0.55, 1.45);
    wing.rotation.z = sx * 0.22;
    wing.position.set(sx * 1.28, 0.72, -0.25);
    wing.castShadow = true;
    duck.add(wing);
  }

  // 抬起的小黄鸭脖与圆润鸭头（前侧 +Z）
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.62, 1.05, 12), duckBodyMat);
  neck.rotation.x = 0.16;
  neck.position.set(0, 1.28, 1.55);
  neck.castShadow = true;
  duck.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.66, 14, 12), duckBodyMat);
  head.scale.set(1.02, 0.96, 1.06);
  head.position.set(0, 2.02, 1.72);
  head.castShadow = true;
  duck.add(head);

  // 扁橘色鸭嘴
  const bill = new THREE.Mesh(new RoundedBoxGeometry(0.66, 0.24, 0.62, 2, 0.1), duckBillMat);
  bill.position.set(0, 1.88, 2.38);
  bill.castShadow = true;
  duck.add(bill);

  // 双眼与白色高光点
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), duckEyeMat);
    eye.position.set(sx * 0.36, 2.15, 2.18);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), duckEyeGlintMat);
    glint.position.set(sx * 0.39, 2.20, 2.26);
    duck.add(eye, glint);
  }

  // 座舱长椅与船头微暖小灯
  const cockpit = new THREE.Mesh(new RoundedBoxGeometry(1.18, 0.45, 1.75, 2, 0.1), cabinLightMat);
  cockpit.position.set(0, 0.95, -0.45);
  duck.add(cockpit);

  const bowLamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), cabinLightMat);
  bowLamp.position.set(0, 0.72, 2.48);
  duck.add(bowLamp);

  duck.traverse((o) => o.layers.set(1));
  return duck;
}

/** 优雅白天鹅游船（S 形修长天鹅颈 + 层叠白羽翼，朝 +Z 前进） */
export function createWhiteSwanBoatMesh(cabinLightMat: THREE.MeshStandardMaterial): THREE.Group {
  const swan = new THREE.Group();

  // 流线白色天鹅船体
  const body = new THREE.Mesh(new THREE.SphereGeometry(1.42, 14, 12), swanBodyMat);
  body.scale.set(0.88, 0.52, 2.02);
  body.position.set(0, 0.42, -0.1);
  body.castShadow = true;
  swan.add(body);

  // 优雅 S 形弯曲天鹅颈
  const neckCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.75, 1.85),
    new THREE.Vector3(0, 1.48, 2.32),
    new THREE.Vector3(0, 2.25, 1.98),
    new THREE.Vector3(0, 2.68, 2.38),
  ]);
  const neck = new THREE.Mesh(new THREE.TubeGeometry(neckCurve, 14, 0.25, 10, false), swanBodyMat);
  neck.castShadow = true;
  swan.add(neck);

  // 精巧天鹅头部 + 橘色扁喙 + 黑眼
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), swanBodyMat);
  head.scale.set(0.88, 0.9, 1.18);
  head.position.set(0, 2.72, 2.52);
  head.castShadow = true;
  swan.add(head);

  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.56, 8), swanBeakMat);
  beak.rotation.x = Math.PI * 0.54;
  beak.position.set(0, 2.62, 2.98);
  swan.add(beak);

  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), duckEyeMat);
  knob.position.set(0, 2.76, 2.82);
  swan.add(knob);

  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), duckEyeMat);
    eye.position.set(sx * 0.24, 2.78, 2.66);
    swan.add(eye);

    // 两侧收拢层叠白羽翼
    const wingOuter = new THREE.Mesh(new THREE.SphereGeometry(0.76, 12, 8), swanWingMat);
    wingOuter.scale.set(0.28, 0.68, 1.78);
    wingOuter.rotation.set(-0.16, 0, sx * 0.18);
    wingOuter.position.set(sx * 1.18, 0.96, -0.32);
    wingOuter.castShadow = true;

    const wingTip = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.25, 6), swanBodyMat);
    wingTip.rotation.x = -Math.PI * 0.42;
    wingTip.rotation.z = sx * 0.14;
    wingTip.position.set(sx * 0.98, 1.32, -2.18);
    swan.add(wingOuter, wingTip);
  }

  // 上翘白尾羽与座舱微暖座椅灯
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.44, 1.25, 6), swanBodyMat);
  tail.rotation.x = -Math.PI * 0.32;
  tail.position.set(0, 1.02, -2.75);
  swan.add(tail);

  const cockpit = new THREE.Mesh(new RoundedBoxGeometry(1.12, 0.42, 1.85, 2, 0.1), cabinLightMat);
  cockpit.position.set(0, 0.92, -0.35);
  swan.add(cockpit);

  swan.traverse((o) => o.layers.set(1));
  return swan;
}

/** 圆润玩具感小游船（用于常规巡航游船及码头停靠游船） */
export function createBoatMesh(canopyColor: string, cabinLightMat: THREE.MeshStandardMaterial): THREE.Group {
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

/** 单人可驾驶灵动游龙小竹筏（精致金龙头 + 龙珠 + 双层竹排 + 暖橙彩伞，朝 +Z 前进） */
export function createDrivableDragonRaftMesh(cabinLightMat: THREE.MeshStandardMaterial): THREE.Group {
  const g = new THREE.Group();
  const bambooMat = toonMat({ color: '#c4984c', rim: 0.72, roofMask: false });
  const goldMat = toonMat({ color: '#f2b238', roughness: 0.34, metalness: 0.45, envMapIntensity: 1.05, rim: 0.9, roofMask: false });
  const redMat = toonMat({ color: '#df422c', rim: 0.85, roofMask: false });
  const umbrellaMat = toonMat({ color: '#f28c2c', emissive: '#ff9632', emissiveIntensity: 0.15, rim: 0.85, roofMask: false });

  for (let i = -3; i <= 3; i++) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 4.4, 8), bambooMat);
    pole.rotation.x = Math.PI * 0.5;
    pole.position.set(i * 0.25, 0.12, 0);
    pole.castShadow = true;
    g.add(pole);
  }
  const deck = new THREE.Mesh(new RoundedBoxGeometry(1.75, 0.12, 3.7, 1, 0.04), bambooMat);
  deck.position.set(0, 0.22, -0.1);
  g.add(deck);

  // 船首金色龙颈 + 龙头 + 明珠 (+Z)
  const neckCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.28, 1.3),
    new THREE.Vector3(0, 0.92, 1.88),
    new THREE.Vector3(0, 1.68, 2.25),
    new THREE.Vector3(0, 2.02, 2.68),
  ]);
  const neck = new THREE.Mesh(new THREE.TubeGeometry(neckCurve, 12, 0.28, 8, false), goldMat);
  neck.castShadow = true;
  g.add(neck);

  const head = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.62, 0.96, 2, 0.18), goldMat);
  head.position.set(0, 2.06, 2.95);
  head.castShadow = true;
  const jaw = new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.22, 0.68, 2, 0.08), redMat);
  jaw.position.set(0, 1.72, 3.25);
  jaw.rotation.x = 0.2;
  const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.20, 10, 10), cabinLightMat);
  pearl.position.set(0, 2.02, 3.65);
  g.add(head, jaw, pearl);

  for (const sx of [-0.22, 0.22]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.42, 6), goldMat);
    horn.rotation.x = -0.5;
    horn.position.set(sx, 2.48, 2.75);
    g.add(horn);
  }

  // 尾部彩伞 + 座舱暖灯
  const poleH = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.75, 8), bambooMat);
  poleH.position.set(0, 1.05, -0.85);
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.18, 0.44, 8), umbrellaMat);
  canopy.position.set(0, 1.98, -0.85);
  canopy.castShadow = true;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), cabinLightMat);
  bulb.position.set(0, 1.66, -0.85);
  const seat = new THREE.Mesh(new RoundedBoxGeometry(1.06, 0.22, 0.95, 2, 0.06), cabinLightMat);
  seat.position.set(0, 0.36, -0.15);
  const sternTail = new THREE.Mesh(new THREE.ConeGeometry(0.58, 0.95, 4), goldMat);
  sternTail.rotation.x = -Math.PI * 0.38;
  sternTail.scale.set(0.35, 1, 1.1);
  sternTail.position.set(0, 0.82, -2.35);
  g.add(poleH, canopy, bulb, seat, sternTail);

  g.traverse((o) => o.layers.set(1));
  return g;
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

/** 创建 6 艘多造型巡航游船（2 小黄鸭 + 2 白天鹅 + 2 经典游船）+ 1 条 11 截游龙竹筏 */
export function createZeldaBoatsAndDragonRaft(): BoatsAndDragonHandle {
  const group = new THREE.Group();

  // --- 1. 6 艘巡航游船（每条航线 2 艘，半圈错峰，避免碰撞）---
  const boatCabinLightMat = toonMat({
    color: '#ffe8b8',
    emissive: '#ffc46b',
    emissiveIntensity: 0,
    rim: 0.4,
    roofMask: false,
  });

  const boatRoutes = BOAT_ROUTES_POINTS.map((pts) => new THREE.CatmullRomCurve3(pts, true));
  const boatSpecs: Array<{
    routeIdx: number;
    kind: 'duck' | 'swan' | 'classic';
    canopyColor?: string;
    speed: number;
    phase: number;
  }> = [
    { routeIdx: 0, kind: 'duck', speed: 0.0105, phase: 0.08 },
    { routeIdx: 0, kind: 'classic', canopyColor: '#e0604c', speed: 0.0105, phase: 0.58 },
    { routeIdx: 1, kind: 'swan', speed: 0.0115, phase: 0.18 },
    { routeIdx: 1, kind: 'duck', speed: 0.0115, phase: 0.68 },
    { routeIdx: 2, kind: 'classic', canopyColor: '#4f8fd0', speed: 0.0095, phase: 0.12 },
    { routeIdx: 2, kind: 'swan', speed: 0.0095, phase: 0.62 },
  ];

  const cruisingBoats = boatSpecs.map((spec) => {
    const mesh =
      spec.kind === 'duck'
        ? createYellowDuckBoatMesh(boatCabinLightMat)
        : spec.kind === 'swan'
          ? createWhiteSwanBoatMesh(boatCabinLightMat)
          : createBoatMesh(spec.canopyColor ?? '#f0c04a', boatCabinLightMat);
    group.add(mesh);
    return {
      mesh,
      curve: boatRoutes[spec.routeIdx],
      speed: spec.speed,
      phase: spec.phase,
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
  let dragonHeadNightMats: THREE.MeshStandardMaterial[] = [];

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

  const boatWakes: THREE.Vector4[] = Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 0, 0));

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

    // 龙头前端 2.1m 处发出柔和尾波（第 7 号槽位）
    boatWakes[6].set(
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
