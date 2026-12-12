import * as THREE from 'three';
import { WATER_LEVEL, getShoreSignedDistance } from './layout';
import type { AmbientAudioController } from '../core/ambientAudio';

export interface FeedHotspot {
  x: number;
  z: number;
  strength: number;
}

export interface FeedingSystemHandle {
  readonly group: THREE.Group;
  readonly aoSkipObjects: THREE.Object3D[];
  throwFood: (originPos: THREE.Vector3, yaw: number, audio?: AmbientAudioController) => { x: number; z: number };
  getActiveHotspot: () => FeedHotspot | null;
  update: (dt: number, elapsed: number) => void;
}

interface CrumbParticle {
  mesh: THREE.Mesh;
  active: boolean;
  startX: number;
  startY: number;
  startZ: number;
  endX: number;
  endZ: number;
  age: number;
  life: number;
  flightTime: number;
  phase: number;
  splashed: boolean;
}

interface RippleRing {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  active: boolean;
  age: number;
  life: number;
}

const MAX_CRUMBS = 24;
const MAX_RIPPLES = 16;
const FLIGHT_DUR = 0.55;
const FLOAT_DUR = 9.0;

/**
 * 湖畔喂鱼与喂水鸟抛食系统：
 * - 自动按面朝方向或岸线负梯度把金黄鱼食颗粒抛入最近湖水
 * - 落水瞬间生成柔和白水波纹环，并持续提供 9 秒热点吸引浅水鱼群与湖心岛白鸟聚拢
 */
export function createFeedingSystem(): FeedingSystemHandle {
  const group = new THREE.Group();

  const crumbGeo = new THREE.DodecahedronGeometry(0.11, 0);
  const crumbMat = new THREE.MeshStandardMaterial({
    color: '#ffcf6e',
    emissive: '#ffb238',
    emissiveIntensity: 0.25,
    roughness: 0.55,
  });

  const crumbs: CrumbParticle[] = [];
  for (let i = 0; i < MAX_CRUMBS; i++) {
    const mesh = new THREE.Mesh(crumbGeo, crumbMat);
    mesh.visible = false;
    mesh.layers.set(1);
    group.add(mesh);
    crumbs.push({
      mesh,
      active: false,
      startX: 0,
      startY: 1,
      startZ: 0,
      endX: 0,
      endZ: 0,
      age: 0,
      life: FLIGHT_DUR + FLOAT_DUR,
      flightTime: FLIGHT_DUR,
      phase: i * 0.7,
      splashed: false,
    });
  }

  const rippleGeo = new THREE.RingGeometry(0.22, 0.36, 20);
  rippleGeo.rotateX(-Math.PI * 0.5);
  const ripples: RippleRing[] = [];
  for (let i = 0; i < MAX_RIPPLES; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: '#f2fbff',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(rippleGeo, mat);
    mesh.visible = false;
    mesh.layers.set(1);
    group.add(mesh);
    ripples.push({ mesh, mat, active: false, age: 0, life: 1.3 });
  }

  let crumbCursor = 0;
  let rippleCursor = 0;

  let hotspotX = 0;
  let hotspotZ = 0;
  let hotspotRemaining = 0;
  let hotspotElapsed = 0;

  function spawnRipple(x: number, z: number): void {
    const r = ripples[rippleCursor % MAX_RIPPLES];
    rippleCursor++;
    r.active = true;
    r.age = 0;
    r.life = 1.25;
    r.mesh.position.set(x, WATER_LEVEL + 0.04, z);
    r.mesh.scale.setScalar(0.5);
    r.mat.opacity = 0.72;
    r.mesh.visible = true;
  }

  function resolveWaterTarget(originPos: THREE.Vector3, yaw: number): { x: number; z: number } {
    let tx = originPos.x + Math.sin(yaw) * 6.5;
    let tz = originPos.z + Math.cos(yaw) * 6.5;
    if (getShoreSignedDistance(tx, tz) <= -1.4) {
      return { x: tx, z: tz };
    }

    // 使用负岸线距离梯度寻向最近深水区
    const px = originPos.x;
    const pz = originPos.z;
    const gx = getShoreSignedDistance(px + 1.5, pz) - getShoreSignedDistance(px - 1.5, pz);
    const gz = getShoreSignedDistance(px, pz + 1.5) - getShoreSignedDistance(px, pz - 1.5);
    const len = Math.hypot(gx, gz);
    if (len > 0.01) {
      const nx = -gx / len;
      const nz = -gz / len;
      for (let dist = 4; dist <= 26; dist += 2) {
        const cx = px + nx * dist;
        const cz = pz + nz * dist;
        if (getShoreSignedDistance(cx, cz) <= -2.0) {
          return { x: cx, z: cz };
        }
      }
    }

    // 兜底指向南岸码头前方宽阔水域
    if (getShoreSignedDistance(px, pz - 10) <= -2.0) {
      return { x: px, z: pz - 10 };
    }
    return { x: 76, z: 36 };
  }

  function throwFood(originPos: THREE.Vector3, yaw: number, audio?: AmbientAudioController): { x: number; z: number } {
    const target = resolveWaterTarget(originPos, yaw);
    hotspotX = target.x;
    hotspotZ = target.z;
    hotspotRemaining = FLOAT_DUR + FLIGHT_DUR;
    hotspotElapsed = 0;

    for (let i = 0; i < 12; i++) {
      const c = crumbs[crumbCursor % MAX_CRUMBS];
      crumbCursor++;
      const ang = (i / 12) * Math.PI * 2 + Math.random() * 0.5;
      const rad = 0.4 + Math.random() * 2.2;
      c.active = true;
      c.startX = originPos.x + Math.sin(yaw) * 0.45;
      c.startY = Math.max(WATER_LEVEL + 0.9, originPos.y + 1.25);
      c.startZ = originPos.z + Math.cos(yaw) * 0.45;
      c.endX = target.x + Math.cos(ang) * rad;
      c.endZ = target.z + Math.sin(ang) * rad;
      c.age = -i * 0.025;
      c.flightTime = FLIGHT_DUR + Math.random() * 0.14;
      c.life = c.flightTime + FLOAT_DUR;
      c.phase = Math.random() * Math.PI * 2;
      c.splashed = false;
      c.mesh.position.set(c.startX, c.startY, c.startZ);
      c.mesh.scale.setScalar(0.85 + Math.random() * 0.45);
      c.mesh.visible = true;
    }

    audio?.playFeedSplash();
    return target;
  }

  function update(dt: number, elapsed: number): void {
    if (hotspotRemaining > 0) {
      hotspotRemaining = Math.max(0, hotspotRemaining - dt);
      hotspotElapsed += dt;
    }

    for (let i = 0; i < crumbs.length; i++) {
      const c = crumbs[i];
      if (!c.active) continue;
      c.age += dt;
      if (c.age < 0) continue;
      if (c.age >= c.life) {
        c.active = false;
        c.mesh.visible = false;
        continue;
      }

      if (c.age < c.flightTime) {
        const t = c.age / c.flightTime;
        const x = THREE.MathUtils.lerp(c.startX, c.endX, t);
        const z = THREE.MathUtils.lerp(c.startZ, c.endZ, t);
        const arc = Math.sin(t * Math.PI) * 2.35;
        const y = THREE.MathUtils.lerp(c.startY, WATER_LEVEL + 0.04, t) + arc;
        c.mesh.position.set(x, y, z);
        c.mesh.rotation.set(elapsed * 5 + c.phase, elapsed * 4, 0);
      } else {
        if (!c.splashed) {
          c.splashed = true;
          spawnRipple(c.endX, c.endZ);
        }
        const floatAge = c.age - c.flightTime;
        const fadeOut = floatAge > FLOAT_DUR - 1.2 ? Math.max(0, (FLOAT_DUR - floatAge) / 1.2) : 1;
        c.mesh.position.set(
          c.endX + Math.sin(elapsed * 1.4 + c.phase) * 0.14,
          WATER_LEVEL + 0.04 + Math.sin(elapsed * 3.4 + c.phase) * 0.035,
          c.endZ + Math.cos(elapsed * 1.2 + c.phase) * 0.14
        );
        c.mesh.scale.setScalar(fadeOut);
      }
    }

    for (let i = 0; i < ripples.length; i++) {
      const r = ripples[i];
      if (!r.active) continue;
      r.age += dt;
      if (r.age >= r.life) {
        r.active = false;
        r.mesh.visible = false;
        continue;
      }
      const p = r.age / r.life;
      r.mesh.scale.setScalar(0.55 + p * 5.2);
      r.mat.opacity = (1 - p) * 0.65;
    }
  }

  return {
    group,
    aoSkipObjects: [group],
    throwFood,
    getActiveHotspot() {
      if (hotspotRemaining <= 0) return null;
      const rampIn = THREE.MathUtils.clamp(hotspotElapsed / 0.8, 0, 1);
      const rampOut = THREE.MathUtils.clamp(hotspotRemaining / 1.4, 0, 1);
      return {
        x: hotspotX,
        z: hotspotZ,
        strength: rampIn * rampOut,
      };
    },
    update,
  };
}
