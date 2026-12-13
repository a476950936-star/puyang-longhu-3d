import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { HERO_PALETTES, MP_EMOTES, type MpEmoteId, type RemotePeerSummary } from '../multiplayer/multiplayerClient';
import {
  BIKE_BB_POS,
  BIKE_CRANK_RADIUS,
  BIKE_GRIP_IN_STEER,
  BIKE_HEAD_POS,
  BIKE_SADDLE_POS,
} from './bicycles';
import { createWhiteSwanBoatMesh, createYellowDuckBoatMesh } from './boats';
import { HeroCharacter, type HeroAnimState, type HeroDuoPose } from './heroModel';
import type { DrivableBoatKind } from './player';
import { toonMat } from './toon';

export interface ProjectedPeerLabel {
  id: string;
  name: string;
  colorSwatch: string;
  worldPos: THREE.Vector3;
  bubbleText: string | null;
  emoteIcon: string | null;
}

interface RemoteBikeVisual {
  root: THREE.Group;
  steerGroup: THREE.Group;
  frontWheel: THREE.Group;
  rearWheel: THREE.Group;
  crankGroup: THREE.Group;
}

interface RemotePeerVisual {
  id: string;
  name: string;
  colorIdx: number;
  avPacked: string;
  root: THREE.Group;
  hero: HeroCharacter;
  ringMesh: THREE.Mesh;
  ringMat: THREE.MeshBasicMaterial;
  bikeVisual: RemoteBikeVisual;
  boatHolder: THREE.Group;
  duckMesh: THREE.Group;
  swanMesh: THREE.Group;
  flashlightCone: THREE.Mesh;
  flashlightTip: THREE.Mesh;
  labelWorldPos: THREE.Vector3;

  targetPos: THREE.Vector3;
  currentPos: THREE.Vector3;
  targetYaw: number;
  currentYaw: number;
  act: HeroAnimState;
  boatKind: DrivableBoatKind;
  flashlightOn: boolean;

  walkPhase: number;
  pedalAngle: number;
  oarPhase: number;
  waveTimer: number;
  cheerTimer: number;
  duoPose: HeroDuoPose;
  duoPoseTimer: number;
  handHoldSide: 'none' | 'holding_left' | 'holding_right';
  bubbleText: string | null;
  bubbleTimer: number;
  emoteIcon: string | null;
  emoteTimer: number;
}

function addBikeTube(
  parent: THREE.Object3D,
  p1: THREE.Vector3,
  p2: THREE.Vector3,
  radius: number,
  mat: THREE.Material
): void {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  if (len < 0.001) return;
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 8), mat);
  tube.position.copy(p1).addScaledVector(dir, 0.5);
  tube.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  tube.castShadow = true;
  parent.add(tube);
}

function createSimpleWheel(tireMat: THREE.Material, rimMat: THREE.Material): THREE.Group {
  const wheel = new THREE.Group();
  const radius = 0.34;
  const tire = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.042, 8, 20), tireMat);
  tire.rotation.y = Math.PI * 0.5;
  tire.castShadow = true;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius - 0.036, 0.015, 6, 18), rimMat);
  rim.rotation.y = Math.PI * 0.5;
  wheel.add(tire, rim);
  for (let i = 0; i < 4; i++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, radius * 1.85, 5), rimMat);
    spoke.rotation.x = (i / 4) * Math.PI;
    wheel.add(spoke);
  }
  return wheel;
}

function shortestAngleDiff(from: number, to: number): number {
  let diff = (to - from) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

/**
 * 龙湖多人联机远端旅人 3D 模型与载具动作管理器
 * - 复用主角精致卡通骨骼，支持换装配色、平滑插值、共享单车 IK、鸭鹅游船、手电光锥与挥手/欢呼表情
 */
export class RemotePlayersManager {
  public readonly group = new THREE.Group();
  public readonly aoSkipObjects: THREE.Object3D[] = [];

  private readonly peers = new Map<string, RemotePeerVisual>();
  private readonly projectedScratch: ProjectedPeerLabel[] = [];

  // 共享轻量化材质与几何
  private readonly tireMat = toonMat({ color: '#202630', rim: 0.35, roofMask: false, snow: false });
  private readonly rimMat = toonMat({ color: '#d8e0ea', rim: 0.65, roofMask: false, snow: false });
  private readonly seatMat = toonMat({ color: '#2b323d', rim: 0.4, roofMask: false, snow: false });
  private readonly bikeFrameMat = toonMat({ color: '#19b5fe', rim: 0.85, roofMask: false, snow: false });
  private readonly boatCabinMat = toonMat({
    color: '#ffe8b8',
    emissive: '#ffbf58',
    emissiveIntensity: 0,
    rim: 0.4,
    roofMask: false,
    snow: false,
  });
  private readonly coneMat = new THREE.MeshBasicMaterial({
    color: '#fff0b8',
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  private readonly tipMat = new THREE.MeshBasicMaterial({ color: '#fff7d4' });
  private readonly ringGeo = new THREE.RingGeometry(0.42, 0.58, 24);
  private readonly coneGeo = new THREE.ConeGeometry(2.1, 10.5, 16, 1, true);

  constructor() {
    this.coneGeo.translate(0, -5.25, 0);
    this.coneGeo.rotateX(-Math.PI * 0.5);
  }

  private createBikeVisual(): RemoteBikeVisual {
    const root = new THREE.Group();
    const bb = BIKE_BB_POS;
    const seatTop = new THREE.Vector3(0, 0.74, -0.22);
    const headTop = BIKE_HEAD_POS;
    const headBot = new THREE.Vector3(0, 0.60, 0.40);
    const rearHub = new THREE.Vector3(0, 0.34, -0.54);

    addBikeTube(root, bb, seatTop, 0.03, this.bikeFrameMat);
    addBikeTube(root, bb, headBot, 0.034, this.bikeFrameMat);
    addBikeTube(root, new THREE.Vector3(0, 0.66, -0.18), headTop, 0.028, this.bikeFrameMat);
    addBikeTube(root, headTop, headBot, 0.032, this.bikeFrameMat);
    addBikeTube(root, seatTop, BIKE_SADDLE_POS, 0.02, this.rimMat);

    const saddle = new THREE.Mesh(new RoundedBoxGeometry(0.20, 0.068, 0.28, 2, 0.028), this.seatMat);
    saddle.position.copy(BIKE_SADDLE_POS);
    root.add(saddle);

    const rearWheel = createSimpleWheel(this.tireMat, this.rimMat);
    rearWheel.position.copy(rearHub);
    root.add(rearWheel);

    const crankGroup = new THREE.Group();
    crankGroup.position.copy(bb);
    for (const side of [-1, 1] as const) {
      const arm = new THREE.Mesh(new RoundedBoxGeometry(0.024, BIKE_CRANK_RADIUS + 0.02, 0.03, 1, 0.01), this.rimMat);
      arm.position.set(side * 0.085, side * BIKE_CRANK_RADIUS * 0.5, 0);
      const pad = new THREE.Mesh(new RoundedBoxGeometry(0.10, 0.028, 0.082, 1, 0.01), this.seatMat);
      pad.position.set(side * 0.145, side * BIKE_CRANK_RADIUS, 0);
      crankGroup.add(arm, pad);
    }
    root.add(crankGroup);

    const steerGroup = new THREE.Group();
    steerGroup.position.copy(headTop);
    root.add(steerGroup);

    const forkPivot = new THREE.Group();
    forkPivot.rotation.x = -0.24;
    steerGroup.add(forkPivot);
    const frontWheel = createSimpleWheel(this.tireMat, this.rimMat);
    frontWheel.position.set(0, -0.49, 0.04);
    forkPivot.add(frontWheel);

    const stemTop = new THREE.Vector3(0, 0.24, -0.06);
    addBikeTube(steerGroup, new THREE.Vector3(0, 0, 0), stemTop, 0.018, this.rimMat);
    for (const sx of [-1, 1]) {
      const shoulder = new THREE.Vector3(sx * 0.16, 0.26, -0.085);
      const gripOuter = new THREE.Vector3(sx * 0.31, BIKE_GRIP_IN_STEER.y, -0.16);
      addBikeTube(steerGroup, stemTop, shoulder, 0.014, this.rimMat);
      addBikeTube(steerGroup, shoulder, gripOuter, 0.02, this.seatMat);
    }

    root.visible = false;
    root.traverse((o) => o.layers.set(1));
    return { root, steerGroup, frontWheel, rearWheel, crankGroup };
  }

  private getOrCreatePeer(summary: RemotePeerSummary): RemotePeerVisual {
    const existing = this.peers.get(summary.id);
    if (existing) {
      existing.name = summary.name;
      if (existing.avPacked !== summary.avPacked || existing.colorIdx !== summary.colorIdx) {
        existing.avPacked = summary.avPacked;
        existing.colorIdx = summary.colorIdx;
        const pal = HERO_PALETTES[summary.colorIdx] ?? HERO_PALETTES[0];
        existing.hero.applyAvatar(summary.avatar);
        existing.ringMat.color.set(pal.swatch);
      }
      return existing;
    }

    const pal = HERO_PALETTES[summary.colorIdx] ?? HERO_PALETTES[0];
    const root = new THREE.Group();
    const hero = new HeroCharacter(pal);
    hero.applyAvatar(summary.avatar);
    root.add(hero.root);

    const ringMat = new THREE.MeshBasicMaterial({
      color: pal.swatch,
      transparent: true,
      opacity: 0.62,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ringMesh = new THREE.Mesh(this.ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI * 0.5;
    ringMesh.position.y = 0.06;
    ringMesh.layers.set(1);
    root.add(ringMesh);

    const bikeVisual = this.createBikeVisual();
    root.add(bikeVisual.root);

    const boatHolder = new THREE.Group();
    boatHolder.position.y = -0.78;
    const duckMesh = createYellowDuckBoatMesh(this.boatCabinMat);
    const swanMesh = createWhiteSwanBoatMesh(this.boatCabinMat);
    boatHolder.add(duckMesh, swanMesh);
    boatHolder.visible = false;
    root.add(boatHolder);

    const flashlightTip = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), this.tipMat);
    flashlightTip.position.set(0, -0.28, 0.08);
    flashlightTip.visible = false;
    flashlightTip.layers.set(1);

    const flashlightCone = new THREE.Mesh(this.coneGeo, this.coneMat);
    flashlightCone.position.set(0, -0.28, 0.1);
    flashlightCone.visible = false;
    flashlightCone.layers.set(1);
    hero.forearmR.add(flashlightTip, flashlightCone);

    root.position.set(summary.x, summary.y, summary.z);
    root.rotation.y = summary.yaw;
    this.group.add(root);
    this.aoSkipObjects.push(ringMesh, flashlightCone, ...hero.aoSkipObjects);

    const visual: RemotePeerVisual = {
      id: summary.id,
      name: summary.name,
      colorIdx: summary.colorIdx,
      avPacked: summary.avPacked,
      root,
      hero,
      ringMesh,
      ringMat,
      bikeVisual,
      boatHolder,
      duckMesh,
      swanMesh,
      flashlightCone,
      flashlightTip,
      labelWorldPos: new THREE.Vector3(summary.x, summary.y + 2.35, summary.z),
      targetPos: new THREE.Vector3(summary.x, summary.y, summary.z),
      currentPos: new THREE.Vector3(summary.x, summary.y, summary.z),
      targetYaw: summary.yaw,
      currentYaw: summary.yaw,
      act: summary.act,
      boatKind: summary.bk ?? 'duck',
      flashlightOn: Boolean(summary.fl),
      walkPhase: 0,
      pedalAngle: 0,
      oarPhase: 0,
      waveTimer: 0,
      cheerTimer: 0,
      duoPose: 'none',
      duoPoseTimer: 0,
      handHoldSide: 'none',
      bubbleText: null,
      bubbleTimer: 0,
      emoteIcon: null,
      emoteTimer: 0,
    };
    this.peers.set(summary.id, visual);
    return visual;
  }

  public syncPeerState(summary: RemotePeerSummary): void {
    const p = this.getOrCreatePeer(summary);
    p.targetPos.set(summary.x, summary.y, summary.z);
    p.targetYaw = summary.yaw;
    p.act = summary.act;
    p.boatKind = summary.bk ?? 'duck';
    p.flashlightOn = Boolean(summary.fl);
  }

  public triggerPeerEmote(peerId: string, emote: MpEmoteId): void {
    const p = this.peers.get(peerId);
    if (!p) return;
    const spec = MP_EMOTES.find((e) => e.id === emote);
    p.emoteIcon = spec ? `${spec.icon} ${spec.label}` : '👋';
    p.emoteTimer = 3.6;
    if (emote === 'wave') p.waveTimer = 2.2;
    if (emote === 'cheer' || emote === 'firework') p.cheerTimer = 2.2;
  }

  public setPeerChat(peerId: string, message: string): void {
    const p = this.peers.get(peerId);
    if (!p) return;
    p.bubbleText = message;
    p.bubbleTimer = 5.5;
  }

  public triggerPeerDuoPose(peerId: string, pose: 'heart_left' | 'heart_right' | 'peace', durationSec = 6.8): void {
    const p = this.peers.get(peerId);
    if (!p) return;
    p.duoPose = pose;
    p.duoPoseTimer = durationSec;
  }

  public setPeerHandHold(peerId: string, side: 'none' | 'holding_left' | 'holding_right'): void {
    const p = this.peers.get(peerId);
    if (!p) return;
    p.handHoldSide = side;
  }

  public getPeerTransform(peerId: string, outPos = new THREE.Vector3()): { pos: THREE.Vector3; yaw: number; act: HeroAnimState } | null {
    const p = this.peers.get(peerId);
    if (!p) return null;
    return { pos: outPos.copy(p.currentPos), yaw: p.currentYaw, act: p.act };
  }

  public removePeer(peerId: string): void {
    const p = this.peers.get(peerId);
    if (!p) return;
    this.group.remove(p.root);
    const skipSet = new Set<THREE.Object3D>([p.ringMesh, p.flashlightCone, ...p.hero.aoSkipObjects]);
    for (let i = this.aoSkipObjects.length - 1; i >= 0; i--) {
      if (skipSet.has(this.aoSkipObjects[i])) {
        this.aoSkipObjects.splice(i, 1);
      }
    }
    this.peers.delete(peerId);
  }

  public clearAll(): void {
    for (const id of Array.from(this.peers.keys())) {
      this.removePeer(id);
    }
  }

  public getPeerPosition(peerId: string, out = new THREE.Vector3()): THREE.Vector3 | null {
    const p = this.peers.get(peerId);
    if (!p) return null;
    return out.copy(p.currentPos);
  }

  public update(dt: number, elapsed: number, nightFactor: number): void {
    this.boatCabinMat.emissiveIntensity = THREE.MathUtils.lerp(0.0, 0.92, nightFactor);
    const smoothK = 1 - Math.exp(-12 * dt);

    this.peers.forEach((p) => {
      const dx = p.targetPos.x - p.currentPos.x;
      const dz = p.targetPos.z - p.currentPos.z;
      const horizDist = Math.hypot(dx, dz);

      if (horizDist > 26) {
        p.currentPos.copy(p.targetPos);
        p.currentYaw = p.targetYaw;
      } else {
        p.currentPos.lerp(p.targetPos, smoothK);
        p.currentYaw += shortestAngleDiff(p.currentYaw, p.targetYaw) * smoothK;
      }

      const speed = horizDist / Math.max(dt, 0.016);
      const isMoving = speed > 0.25;

      p.root.position.copy(p.currentPos);
      p.root.rotation.y = p.currentYaw;

      const isBike = p.act === 'bike';
      const isBoat = p.act === 'row';
      const isPassenger = p.act === 'boat_passenger';
      p.bikeVisual.root.visible = isBike;
      p.boatHolder.visible = isBoat;
      p.duckMesh.visible = isBoat && p.boatKind === 'duck';
      p.swanMesh.visible = isBoat && p.boatKind === 'swan';

      p.ringMesh.visible = p.act !== 'swim' && !isBoat && !isPassenger;
      p.ringMesh.scale.setScalar(1 + Math.sin(elapsed * 3.0) * 0.05);

      const showFlash = p.flashlightOn && !isBike && !isBoat && !isPassenger && p.act !== 'swim';
      p.flashlightTip.visible = showFlash;
      p.flashlightCone.visible = showFlash;

      if (isMoving) {
        p.walkPhase += dt * Math.min(16, 6.5 + speed * 0.7);
        p.pedalAngle += dt * Math.min(18, 4.5 + speed * 0.9);
        p.oarPhase += dt * 7.0;
      }

      if (isBike) {
        p.bikeVisual.frontWheel.rotation.x = p.pedalAngle * 1.4;
        p.bikeVisual.rearWheel.rotation.x = p.pedalAngle * 1.4;
        p.bikeVisual.crankGroup.rotation.x = p.pedalAngle;
      }

      if (p.waveTimer > 0) p.waveTimer = Math.max(0, p.waveTimer - dt);
      if (p.cheerTimer > 0) p.cheerTimer = Math.max(0, p.cheerTimer - dt);
      if (p.duoPoseTimer > 0) {
        p.duoPoseTimer = Math.max(0, p.duoPoseTimer - dt);
        if (p.duoPoseTimer <= 0) p.duoPose = 'none';
      }
      if (p.bubbleTimer > 0) {
        p.bubbleTimer = Math.max(0, p.bubbleTimer - dt);
        if (p.bubbleTimer <= 0) p.bubbleText = null;
      }
      if (p.emoteTimer > 0) {
        p.emoteTimer = Math.max(0, p.emoteTimer - dt);
        if (p.emoteTimer <= 0) p.emoteIcon = null;
      }

      const animState: HeroAnimState =
        p.act === 'run' || p.act === 'idle' ? (isMoving ? 'run' : 'idle') : p.act;

      const activeDuoPose: HeroDuoPose = p.duoPoseTimer > 0 ? p.duoPose : p.handHoldSide;

      p.hero.updatePose(animState, dt, {
        elapsed,
        walkPhase: p.walkPhase,
        sprinting: speed > 8.5,
        celebrating: p.cheerTimer > 0,
        waving: p.waveTimer > 0,
        duoPose: activeDuoPose,
        oarPhase: p.oarPhase,
        fishBite: false,
        pedalAngle: p.pedalAngle,
        steerAngle: 0,
        bikeSpeedRatio: isBike ? THREE.MathUtils.clamp(speed / 16, 0, 1) : 0,
        droneLookPitch: -0.25,
      });

      const labelH = isBoat ? 2.55 : p.act === 'swim' ? 1.85 : 2.35;
      p.labelWorldPos.set(p.currentPos.x, p.currentPos.y + labelH, p.currentPos.z);
    });
  }

  public getProjectedPeers(): ProjectedPeerLabel[] {
    this.projectedScratch.length = 0;
    this.peers.forEach((p) => {
      const pal = HERO_PALETTES[p.colorIdx] ?? HERO_PALETTES[0];
      this.projectedScratch.push({
        id: p.id,
        name: p.name,
        colorSwatch: pal.swatch,
        worldPos: p.labelWorldPos,
        bubbleText: p.bubbleText,
        emoteIcon: p.emoteIcon,
      });
    });
    return this.projectedScratch;
  }
}
