import * as THREE from 'three';
import { toonMat } from './toon';
import type { FeedHotspot } from './feeding';

export interface IslandBirdsHandle {
  group: THREE.Group;
  setFeedHotspot: (target: FeedHotspot | null) => void;
  update: (elapsed: number, nightFactor?: number, dt?: number) => void;
}

interface BirdSpec {
  group: THREE.Group;
  leftWing: THREE.Group;
  rightWing: THREE.Group;
  cx: number;
  cz: number;
  rx: number;
  rz: number;
  baseY: number;
  speed: number;
  phase: number;
  direction: 1 | -1;
  px: number;
  py: number;
  pz: number;
  yaw: number;
}

/** 创建湖心岛上空盘旋滑翔的白鹭/湖鸥群（8 只，扑翼与滑翔交替） */
export function createIslandBirds(): IslandBirdsHandle {
  const group = new THREE.Group();

  const whiteMat = toonMat({ color: '#fbfdff', rim: 0.7, roofMask: false, snow: false });
  const tipMat = toonMat({ color: '#4c5e72', rim: 0.3, roofMask: false, snow: false });
  const beakMat = toonMat({ color: '#f48628', rim: 0.4, roofMask: false, snow: false });

  const bodyGeo = new THREE.SphereGeometry(0.24, 8, 6);
  bodyGeo.scale(0.62, 0.54, 2.05);

  const tailGeo = new THREE.ConeGeometry(0.18, 0.56, 4);
  tailGeo.scale(1.1, 1.0, 0.28);
  tailGeo.rotateX(-Math.PI * 0.5);

  const beakGeo = new THREE.ConeGeometry(0.06, 0.26, 4);
  beakGeo.rotateX(Math.PI * 0.5);

  const innerWingGeo = new THREE.BoxGeometry(0.86, 0.055, 0.38);
  const outerWingGeo = new THREE.ConeGeometry(0.19, 0.72, 4);
  outerWingGeo.scale(0.32, 1.0, 0.9);
  outerWingGeo.rotateZ(-Math.PI * 0.5);

  const birdConfigs: Array<{
    cx: number;
    cz: number;
    rx: number;
    rz: number;
    y: number;
    speed: number;
    phase: number;
    dir: 1 | -1;
    scale: number;
  }> = [
    { cx: 285, cz: -46, rx: 32, rz: 22, y: 17.5, speed: 0.22, phase: 0.0, dir: 1, scale: 1.12 },
    { cx: 282, cz: -44, rx: 36, rz: 24, y: 19.2, speed: 0.21, phase: 0.45, dir: 1, scale: 1.05 },
    { cx: 289, cz: -48, rx: 28, rz: 19, y: 15.8, speed: 0.24, phase: 1.35, dir: 1, scale: 1.0 },
    { cx: 278, cz: -42, rx: 48, rz: 30, y: 23.0, speed: 0.17, phase: 2.2, dir: -1, scale: 1.18 },
    { cx: 292, cz: -50, rx: 44, rz: 28, y: 24.8, speed: 0.18, phase: 2.75, dir: -1, scale: 1.08 },
    { cx: 285, cz: -46, rx: 58, rz: 34, y: 27.5, speed: 0.15, phase: 3.9, dir: 1, scale: 1.22 },
    { cx: 274, cz: -38, rx: 24, rz: 17, y: 14.0, speed: 0.26, phase: 4.8, dir: 1, scale: 0.96 },
    { cx: 296, cz: -52, rx: 38, rz: 25, y: 21.4, speed: 0.19, phase: 5.5, dir: -1, scale: 1.1 },
  ];

  const birds: BirdSpec[] = birdConfigs.map((cfg) => {
    const bird = new THREE.Group();

    const body = new THREE.Mesh(bodyGeo, whiteMat);
    const tail = new THREE.Mesh(tailGeo, tipMat);
    tail.position.set(0, 0.02, -0.56);
    const beak = new THREE.Mesh(beakGeo, beakMat);
    beak.position.set(0, 0.01, 0.54);
    bird.add(body, tail, beak);

    const leftWing = new THREE.Group();
    leftWing.position.set(0.11, 0.04, 0.04);
    const lwInner = new THREE.Mesh(innerWingGeo, whiteMat);
    lwInner.position.set(0.42, 0, 0);
    const lwTip = new THREE.Mesh(outerWingGeo, tipMat);
    lwTip.position.set(1.12, 0, -0.05);
    leftWing.add(lwInner, lwTip);

    const rightWing = new THREE.Group();
    rightWing.position.set(-0.11, 0.04, 0.04);
    const rwInner = new THREE.Mesh(innerWingGeo, whiteMat);
    rwInner.position.set(-0.42, 0, 0);
    const rwTip = new THREE.Mesh(outerWingGeo, tipMat);
    rwTip.rotation.z = Math.PI * 0.5;
    rwTip.position.set(-1.12, 0, -0.05);
    rightWing.add(rwInner, rwTip);

    bird.add(leftWing, rightWing);
    bird.scale.setScalar(cfg.scale);
    bird.traverse((o) => o.layers.set(1));
    group.add(bird);

    return {
      group: bird,
      leftWing,
      rightWing,
      cx: cfg.cx,
      cz: cfg.cz,
      rx: cfg.rx,
      rz: cfg.rz,
      baseY: cfg.y,
      speed: cfg.speed,
      phase: cfg.phase,
      direction: cfg.dir,
      px: cfg.cx + Math.cos(cfg.phase) * cfg.rx,
      py: cfg.y,
      pz: cfg.cz + Math.sin(cfg.phase) * cfg.rz,
      yaw: 0,
    };
  });

  let feedHotspot: FeedHotspot | null = null;

  function update(elapsed: number, nightFactor = 0, dt = 0.016): void {
    // 夜晚归巢仅保留少量隐约轮廓或大幅降低可见度
    const visibleAtNight = nightFactor < 0.78;
    group.visible = visibleAtNight;
    if (!visibleAtNight) return;

    const stepDt = Math.min(0.05, Math.max(0.001, dt));
    const lerpMove = Math.min(1, stepDt * 2.4);

    for (let i = 0; i < birds.length; i++) {
      const b = birds[i];
      const isFeedingSwoop = Boolean(feedHotspot && feedHotspot.strength > 0.05 && i % 2 === 0);

      let tx: number;
      let ty: number;
      let tz: number;
      if (isFeedingSwoop && feedHotspot) {
        const swoopAng = elapsed * (0.95 + (i % 3) * 0.14) + b.phase;
        const swoopR = 5.5 + (i % 3) * 2.2;
        tx = THREE.MathUtils.lerp(b.cx + Math.cos(b.phase) * b.rx, feedHotspot.x + Math.cos(swoopAng) * swoopR, feedHotspot.strength);
        tz = THREE.MathUtils.lerp(b.cz + Math.sin(b.phase) * b.rz, feedHotspot.z + Math.sin(swoopAng) * swoopR, feedHotspot.strength);
        ty = THREE.MathUtils.lerp(b.baseY, 2.8 + (i % 4) * 0.65 + Math.sin(elapsed * 2.8 + b.phase) * 0.55, feedHotspot.strength);
      } else {
        const ang = (elapsed * b.speed * b.direction) + b.phase;
        tx = b.cx + Math.cos(ang) * b.rx;
        tz = b.cz + Math.sin(ang) * b.rz;
        ty = b.baseY + Math.sin(elapsed * 1.1 + b.phase * 2.0) * 1.1;
      }

      const prevX = b.px;
      const prevZ = b.pz;
      if (elapsed > 0) {
        b.px = THREE.MathUtils.lerp(b.px, tx, lerpMove);
        b.py = THREE.MathUtils.lerp(b.py, ty, lerpMove);
        b.pz = THREE.MathUtils.lerp(b.pz, tz, lerpMove);
      } else {
        b.px = tx;
        b.py = ty;
        b.pz = tz;
      }

      const vx = b.px - prevX;
      const vz = b.pz - prevZ;
      if (Math.hypot(vx, vz) > 0.004) {
        const desiredYaw = Math.atan2(vx, vz);
        let diff = desiredYaw - b.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        b.yaw += diff * Math.min(1, stepDt * 6.5);
      }

      // 交替「扑翼爬升 3~4 下 → 滑翔 3 秒」（俯冲觅食时加大振翅频次）
      const cycle = (elapsed * 0.35 + b.phase * 0.4) % 2.4;
      const isFlapping = isFeedingSwoop || cycle < 1.15;
      const flapAmp = isFeedingSwoop ? 0.92 : isFlapping ? Math.sin((cycle / 1.15) * Math.PI) : 0.06;
      const wingAngle = isFlapping
        ? Math.sin(elapsed * (isFeedingSwoop ? 14.5 : 11.5) + b.phase * 3.0) * 0.58 * flapAmp
        : 0.14 + Math.sin(elapsed * 2.0 + b.phase) * 0.04;

      b.leftWing.rotation.z = wingAngle;
      b.rightWing.rotation.z = -wingAngle;

      b.group.position.set(b.px, b.py + (isFlapping ? 0.25 : -0.1), b.pz);
      b.group.rotation.y = b.yaw;
      b.group.rotation.z = -(isFeedingSwoop ? 1 : b.direction) * 0.20;
      b.group.rotation.x = isFlapping ? -0.06 : 0.04;
    }
  }

  update(0, 0, 0.016);

  return {
    group,
    setFeedHotspot(target: FeedHotspot | null) {
      feedHotspot = target;
    },
    update,
  };
}
