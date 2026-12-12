import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { PLAZA_POS, WATER_LEVEL, northShoreZ, southShoreZ } from './layout';
import { getGroundHeight } from './terrain';
import { toonMat } from './toon';

export interface LakesideNpcsHandle {
  readonly group: THREE.Group;
  update: (elapsed: number, dt: number, nightFactor: number, rainFactor: number) => void;
}

interface MiniFigure {
  root: THREE.Group;
  head: THREE.Mesh;
  armL: THREE.Mesh;
  armR: THREE.Mesh;
  legL: THREE.Mesh;
  legR: THREE.Mesh;
}

function buildMiniFigure(
  coatColor: string,
  skinMat: THREE.Material,
  hairMat: THREE.Material,
  pantsMat: THREE.Material,
  seated = false
): MiniFigure {
  const root = new THREE.Group();
  const coatMat = toonMat({ color: coatColor, roughness: 0.72, rim: 0.55, roofMask: false, snow: false });

  const body = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.54, 0.26, 2, 0.08), coatMat);
  body.position.y = seated ? 0.62 : 0.88;
  body.castShadow = true;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 8), skinMat);
  head.position.y = seated ? 1.08 : 1.34;
  head.castShadow = true;

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.198, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat
  );
  hair.position.set(0, 0.03, -0.02);
  head.add(hair);

  const armGeo = new RoundedBoxGeometry(0.12, 0.42, 0.12, 1, 0.04);
  armGeo.translate(0, -0.18, 0);
  const armL = new THREE.Mesh(armGeo, coatMat);
  const armR = new THREE.Mesh(armGeo, coatMat);
  armL.position.set(0.28, seated ? 0.84 : 1.1, 0);
  armR.position.set(-0.28, seated ? 0.84 : 1.1, 0);

  const legGeo = new RoundedBoxGeometry(0.15, 0.52, 0.15, 1, 0.04);
  legGeo.translate(0, -0.24, 0);
  const legL = new THREE.Mesh(legGeo, pantsMat);
  const legR = new THREE.Mesh(legGeo, pantsMat);
  legL.position.set(0.11, seated ? 0.42 : 0.62, 0);
  legR.position.set(-0.11, seated ? 0.42 : 0.62, 0);
  if (seated) {
    legL.rotation.x = -Math.PI * 0.45;
    legR.rotation.x = -Math.PI * 0.45;
  }

  root.add(body, head, armL, armR, legL, legR);
  return { root, head, armL, armR, legL, legR };
}

interface WalkerAgent {
  fig: MiniFigure;
  shore: 'south' | 'north';
  minX: number;
  maxX: number;
  zOffset: number;
  x: number;
  dir: 1 | -1;
  speed: number;
  phase: number;
}

interface AnglerAgent {
  fig: MiniFigure;
  bobber: THREE.Mesh;
  line: THREE.Line;
  lineArr: Float32Array;
  rodTipWorld: THREE.Vector3;
  waterPos: THREE.Vector3;
  phase: number;
}

interface KiteFlierAgent {
  fig: MiniFigure;
  kiteGroup: THREE.Group;
  line: THREE.Line;
  lineArr: Float32Array;
  handWorld: THREE.Vector3;
  baseX: number;
  baseZ: number;
  phase: number;
}

/**
 * 龙湖沿岸微缩休闲游人：
 * - 6 位绿道漫步/慢跑游客
 * - 2 位水岸垂钓大爷
 * - 2 位草坪放风筝游人
 * - 4 位长椅歇脚游人
 */
export function createLakesideNpcs(): LakesideNpcsHandle {
  const group = new THREE.Group();

  const skinMat = toonMat({ color: '#ffdfc4', roughness: 0.72, rim: 0.4, roofMask: false, snow: false });
  const hairDarkMat = toonMat({ color: '#262b36', roughness: 0.78, rim: 0.3, roofMask: false, snow: false });
  const hairSilverMat = toonMat({ color: '#cfd6de', roughness: 0.78, rim: 0.35, roofMask: false, snow: false });
  const pantsMat = toonMat({ color: '#39465a', roughness: 0.78, rim: 0.35, roofMask: false, snow: false });
  const coatPalette = ['#e86f5c', '#5a96d4', '#f2ebd9', '#9d7ad4', '#e5a64b', '#3e587a'];

  // --- 1. 6 位滨湖漫步 / 慢跑游人 ---
  const walkerSpecs: Array<{
    shore: 'south' | 'north';
    minX: number;
    maxX: number;
    zOffset: number;
    speed: number;
    startFrac: number;
  }> = [
    { shore: 'south', minX: -108, maxX: -12, zOffset: 3.6, speed: 2.3, startFrac: 0.25 },
    { shore: 'south', minX: 46, maxX: 138, zOffset: 4.5, speed: 3.1, startFrac: 0.55 },
    { shore: 'south', minX: -52, maxX: 26, zOffset: 4.8, speed: 2.0, startFrac: 0.78 },
    { shore: 'south', minX: 88, maxX: 152, zOffset: 3.5, speed: 2.8, startFrac: 0.15 },
    { shore: 'north', minX: -78, maxX: 20, zOffset: -3.6, speed: 2.2, startFrac: 0.42 },
    { shore: 'north', minX: -36, maxX: 58, zOffset: -3.8, speed: 2.7, startFrac: 0.85 },
  ];

  const walkers: WalkerAgent[] = walkerSpecs.map((ws, idx) => {
    const fig = buildMiniFigure(coatPalette[idx % coatPalette.length], skinMat, hairDarkMat, pantsMat);
    const startX = THREE.MathUtils.lerp(ws.minX, ws.maxX, ws.startFrac);
    group.add(fig.root);
    return {
      fig,
      shore: ws.shore,
      minX: ws.minX,
      maxX: ws.maxX,
      zOffset: ws.zOffset,
      x: startX,
      dir: idx % 2 === 0 ? 1 : -1,
      speed: ws.speed,
      phase: idx * 1.4,
    };
  });

  // --- 2. 2 位湖岸垂钓老人 ---
  const rodMat = toonMat({ color: '#7a5230', roughness: 0.72, roofMask: false });
  const bobberMat = toonMat({ color: '#ef5340', emissive: '#ff6448', emissiveIntensity: 0.3, roofMask: false, snow: false });
  const lineMat = new THREE.LineBasicMaterial({ color: '#eaf5ff', transparent: true, opacity: 0.65 });
  const anglers: AnglerAgent[] = [];

  [
    { x: -26, coat: '#3e587a' },
    { x: 126, coat: '#e5a64b' },
  ].forEach((cfg, idx) => {
    const z = southShoreZ(cfg.x) + 1.55;
    const gy = getGroundHeight(cfg.x, z);
    const fig = buildMiniFigure(cfg.coat, skinMat, hairSilverMat, pantsMat, true);
    fig.root.position.set(cfg.x, gy, z);
    fig.root.rotation.y = Math.PI; // 面朝北面湖水 (-Z)
    fig.armR.rotation.x = -0.82;
    fig.armL.rotation.x = -0.35;

    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.032, 2.8, 6), rodMat);
    rod.rotation.x = Math.PI * 0.34;
    rod.position.set(0, 0.32, 1.15);
    fig.armR.add(rod);
    group.add(fig.root);

    const bobber = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), bobberMat);
    const waterZ = southShoreZ(cfg.x) - 3.6;
    bobber.position.set(cfg.x, WATER_LEVEL + 0.04, waterZ);
    group.add(bobber);

    const lineArr = new Float32Array(6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(lineArr, 3));
    const line = new THREE.Line(lineGeo, lineMat);
    group.add(line);

    anglers.push({
      fig,
      bobber,
      line,
      lineArr,
      rodTipWorld: new THREE.Vector3(cfg.x - 0.28, gy + 1.9, z - 2.3),
      waterPos: new THREE.Vector3(cfg.x, WATER_LEVEL + 0.04, waterZ),
      phase: idx * 2.1,
    });
  });

  // --- 3. 2 位南岸草坪放风筝游人 ---
  const kiteColors = ['#ff6d6d', '#58b8ff'];
  const kiteFliers: KiteFlierAgent[] = [
    { x: 18, z: 72, coat: '#e86f5c' },
    { x: 148, z: 82, coat: '#9d7ad4' },
  ].map((kf, idx) => {
    const gy = getGroundHeight(kf.x, kf.z);
    const fig = buildMiniFigure(kf.coat, skinMat, hairDarkMat, pantsMat, false);
    fig.root.position.set(kf.x, gy, kf.z);
    fig.root.rotation.y = Math.PI * 0.92;
    fig.armR.rotation.x = -1.25;
    group.add(fig.root);

    const kiteGroup = new THREE.Group();
    const kiteMat = toonMat({
      color: kiteColors[idx],
      roughness: 0.52,
      rim: 0.6,
      side: THREE.DoubleSide,
      roofMask: false,
      snow: false,
    });
    const diamond = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.35), kiteMat);
    diamond.rotation.z = Math.PI * 0.25;
    diamond.rotation.x = -0.35;
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.45, 4), kiteMat);
    tail.position.set(0, -1.05, 0.2);
    kiteGroup.add(diamond, tail);
    group.add(kiteGroup);

    const lineArr = new Float32Array(6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(lineArr, 3));
    const line = new THREE.Line(lineGeo, lineMat);
    group.add(line);

    return {
      fig,
      kiteGroup,
      line,
      lineArr,
      handWorld: new THREE.Vector3(kf.x - 0.28, gy + 1.32, kf.z - 0.35),
      baseX: kf.x,
      baseZ: kf.z,
      phase: idx * 2.4,
    };
  });

  // --- 4. 4 位长椅歇脚游人 ---
  const benchVisitors: MiniFigure[] = [];
  const benchSpots = [-141, -85, 85, 141];
  benchSpots.forEach((bx, idx) => {
    if (Math.abs(bx - PLAZA_POS.x) < 18) return;
    const bz = southShoreZ(bx) + 3.5;
    const gy = getGroundHeight(bx, bz);
    const fig = buildMiniFigure(coatPalette[(idx + 2) % coatPalette.length], skinMat, hairDarkMat, pantsMat, true);
    fig.root.position.set(bx, gy + 0.14, bz);
    fig.root.rotation.y = Math.PI;
    group.add(fig.root);
    benchVisitors.push(fig);
  });

  group.traverse((o) => o.layers.set(1));

  function update(elapsed: number, dt: number, nightFactor: number, rainFactor: number): void {
    const kiteVisible = nightFactor < 0.65 && rainFactor < 0.4;

    // 1. 步履漫步者更新
    for (let i = 0; i < walkers.length; i++) {
      const w = walkers[i];
      w.x += w.dir * w.speed * dt;
      if (w.x >= w.maxX) {
        w.x = w.maxX;
        w.dir = -1;
      } else if (w.x <= w.minX) {
        w.x = w.minX;
        w.dir = 1;
      }
      const z = (w.shore === 'south' ? southShoreZ(w.x) : northShoreZ(w.x)) + w.zOffset;
      const gy = getGroundHeight(w.x, z);
      w.fig.root.position.set(w.x, gy, z);
      w.fig.root.rotation.y = w.dir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;

      const stride = Math.sin(elapsed * (w.speed * 3.1) + w.phase);
      w.fig.legL.rotation.x = stride * 0.58;
      w.fig.legR.rotation.x = -stride * 0.58;
      w.fig.armL.rotation.x = -stride * 0.45;
      w.fig.armR.rotation.x = stride * 0.45;
    }

    // 2. 垂钓大爷浮标微颤
    for (let i = 0; i < anglers.length; i++) {
      const a = anglers[i];
      const twitch = Math.sin(elapsed * 2.2 + a.phase) > 0.88 ? Math.sin(elapsed * 18) * 0.08 : 0;
      const by = a.waterPos.y + Math.sin(elapsed * 2.8 + a.phase) * 0.03 + twitch;
      a.bobber.position.y = by;
      a.fig.head.rotation.x = 0.12 + Math.sin(elapsed * 0.9 + a.phase) * 0.05;

      a.lineArr[0] = a.rodTipWorld.x;
      a.lineArr[1] = a.rodTipWorld.y;
      a.lineArr[2] = a.rodTipWorld.z;
      a.lineArr[3] = a.waterPos.x;
      a.lineArr[4] = by + 0.08;
      a.lineArr[5] = a.waterPos.z;
      (a.line.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    // 3. 放风筝动态
    for (let i = 0; i < kiteFliers.length; i++) {
      const kf = kiteFliers[i];
      kf.kiteGroup.visible = kiteVisible;
      kf.line.visible = kiteVisible;
      if (!kiteVisible) continue;

      const kx = kf.baseX + Math.sin(elapsed * 0.65 + kf.phase) * 5.2;
      const ky = 16.5 + Math.sin(elapsed * 1.15 + kf.phase) * 2.1;
      const kz = kf.baseZ - 14.0 + Math.cos(elapsed * 0.52 + kf.phase) * 3.5;
      kf.kiteGroup.position.set(kx, ky, kz);
      kf.kiteGroup.rotation.set(
        Math.sin(elapsed * 2.2 + kf.phase) * 0.12,
        Math.cos(elapsed * 0.8 + kf.phase) * 0.25,
        Math.sin(elapsed * 1.6 + kf.phase) * 0.18
      );
      kf.fig.head.rotation.x = -0.35;
      kf.fig.armR.rotation.x = -1.25 + Math.sin(elapsed * 1.8 + kf.phase) * 0.12;

      kf.lineArr[0] = kf.handWorld.x;
      kf.lineArr[1] = kf.handWorld.y;
      kf.lineArr[2] = kf.handWorld.z;
      kf.lineArr[3] = kx;
      kf.lineArr[4] = ky;
      kf.lineArr[5] = kz;
      (kf.line.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    // 4. 长椅游客轻晃
    for (let i = 0; i < benchVisitors.length; i++) {
      benchVisitors[i].head.rotation.y = Math.sin(elapsed * 0.7 + i * 1.5) * 0.28;
    }
  }

  update(0, 0.016, 0, 0);

  return {
    group,
    update,
  };
}
