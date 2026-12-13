import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  DOCK_POS,
  WATER_LEVEL,
  getAllBuildingColliders,
  getAllPiers,
  getShoreSignedDistance,
  isInsideIsland,
  isOnBridgeRoad,
} from './layout';
import {
  getBridgeSurfaceY,
  getDockHeight,
  getGroundHeight,
  getWalkableHeight,
} from './terrain';
import { toonMat } from './toon';
import { HeroCharacter, type HeroAnimState, type HeroDuoPose } from './heroModel';
import { SharedBicycleSystem } from './bicycles';
import type { FireworkStyle, FireworkSystem } from './fireworks';
import {
  createWhiteSwanBoatMesh,
  createYellowDuckBoatMesh,
  type BoatsAndDragonHandle,
} from './boats';
import type { CicadaCatchResult, CicadaHuntHandle } from './cicadaHunt';
import type { AmbientAudioController } from '../core/ambientAudio';

export type PlayerActivity = 'run' | 'swim' | 'bike' | 'row' | 'boat_passenger' | 'ferry' | 'ride_dragon' | 'fish';
export type FishPhase = 'idle' | 'waiting' | 'bite' | 'caught';
export type DrivableBoatKind = 'duck' | 'swan';

export interface FishCatchItem {
  name: string;
  rarity: string;
  color: string;
}

export interface NearbyPeerHint {
  id: string;
  name: string;
  dist: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  act: HeroAnimState;
}

export interface PlayerContextAction {
  id:
    | 'fish'
    | 'catch_cicada'
    | 'highfive'
    | 'hold_hand'
    | 'release_hand'
    | 'duo_pose'
    | 'board_coop_boat'
    | 'boost_coop_boat'
    | 'board_rowboat'
    | 'disembark'
    | 'ferry'
    | 'board_dragon'
    | 'wait_dragon'
    | 'pull_fish'
    | 'mount_bike'
    | 'dismount_bike';
  keyHint: string;
  label: string;
  highlight?: boolean;
}

export interface PlayerSnapshot {
  playMode: boolean;
  activity: PlayerActivity;
  locationName: string;
  onIsland: boolean;
  nearDock: 'south' | 'island' | null;
  nearWater: boolean;
  nearBike: boolean;
  fishPhase: FishPhase;
  lastCatch: FishCatchItem | null;
  totalFishCaught: number;
  cicadaCount: number;
  flashlightOn: boolean;
  fireworkStyle: FireworkStyle;
  boatKind: DrivableBoatKind;
  showActive: boolean;
  actions: PlayerContextAction[];
  pos: { x: number; y: number; z: number };
}

const FISH_TABLE: Array<FishCatchItem & { weight: number }> = [
  { name: '龙湖红锦鲤', rarity: '吉祥', color: '#ff7052', weight: 22 },
  { name: '濮阳大鲫鱼', rarity: '肥美', color: '#c8d67a', weight: 28 },
  { name: '清波白湖鲢', rarity: '常见', color: '#9ed8f2', weight: 24 },
  { name: '翡翠小鳜鱼', rarity: '稀有', color: '#58d8a2', weight: 14 },
  { name: '传说金龙鱼', rarity: '传说', color: '#ffd24a', weight: 6 },
  { name: '搞怪旧草鞋', rarity: '彩蛋', color: '#c8a678', weight: 6 },
];

const FISH_STORAGE_KEY = 'puyang_longhu_fish_v1';

const FERRY_ROUTE_PTS = [
  new THREE.Vector3(73, 0.08, 38),
  new THREE.Vector3(114, 0.08, 12),
  new THREE.Vector3(178, 0.08, -14),
  new THREE.Vector3(236.5, 0.08, -36),
];

const ISLAND_DOCK_DROP = new THREE.Vector3(247.5, 0.96, -36);
const SOUTH_DOCK_DROP = new THREE.Vector3(78, 0.96, 48);
const ISLAND_PLAZA_FIREWORK = new THREE.Vector3(274, 1.85, -44);

function pickRandomFish(): FishCatchItem {
  const total = FISH_TABLE.reduce((acc, f) => acc + f.weight, 0);
  let r = Math.random() * total;
  for (const item of FISH_TABLE) {
    r -= item.weight;
    if (r <= 0) return { name: item.name, rarity: item.rarity, color: item.color };
  }
  return FISH_TABLE[0];
}

function loadFishCount(): number {
  try {
    const raw = localStorage.getItem(FISH_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { count?: number };
    return typeof parsed.count === 'number' ? parsed.count : 0;
  } catch {
    return 0;
  }
}

function saveFishCount(count: number, lastName: string): void {
  try {
    localStorage.setItem(FISH_STORAGE_KEY, JSON.stringify({ count, lastName }));
  } catch {
    // 隐私模式下忽略写入异常
  }
}

/**
 * 河南濮阳龙湖现代航拍旅人 + 步行/游泳(修好桥洞不吸上桥面)/共享单车/划船/渡船/登游龙/钓鱼/烟花状态机
 */
export class PlayerController {
  public readonly group = new THREE.Group();
  public readonly hero = new HeroCharacter();
  public readonly heroGroup = this.hero.root;
  public readonly bicycles = new SharedBicycleSystem();
  public readonly rowboatGroup = new THREE.Group();
  public readonly ferryGroup = new THREE.Group();

  private playMode = false;
  private dronePiloting = false;
  private wardrobePreview = false;
  private droneLookPitch = -0.25;
  private activity: PlayerActivity = 'run';
  private fireworkStyle: FireworkStyle = 'dragon';

  // 小人运动学状态
  public readonly position = new THREE.Vector3(68, 1.3, 66);
  private velocityY = 0;
  private grounded = true;
  private onBridge = false;
  private yaw = Math.PI; // 默认面朝北(-Z)湖面
  private walkPhase = 0;
  private celebrateTimer = 0;
  private waveTimer = 0;
  private lastMoving = false;

  // 共享单车骑行状态
  private bikeSpeed = 0;
  private bikeSteer = 0;
  private bikeLean = 0;
  private bikePitch = 0;
  private pedalAngle = 0;

  // 自动点击寻路目标
  private moveTarget: THREE.Vector3 | null = null;

  // 可驾驶趣味游船状态（小黄鸭 / 白天鹅，11 截游龙竹筏改为码头候船登乘）
  private boatKind: DrivableBoatKind = 'duck';
  private readonly rowboatCabinMat: THREE.MeshStandardMaterial;
  private readonly duckBoatMesh: THREE.Group;
  private readonly swanBoatMesh: THREE.Group;
  private readonly rowboatPos = new THREE.Vector3(94, 0.08, 41);
  private rowboatYaw = -0.35;
  private rowboatSpeed = 0;
  private rowboatTurnLean = 0;
  private oarPhase = 0;
  private rowSfxCooldown = 0;
  private feedHandler: (() => void) | null = null;

  // 渡船状态（0=南岸码头，1=湖心岛码头）
  private readonly ferryCurve = new THREE.CatmullRomCurve3(FERRY_ROUTE_PTS, false, 'catmullrom', 0.4);
  private ferryFrac = 0;
  private ferryTargetFrac = 0;
  private ferryMoving = false;

  // 钓鱼小游戏状态
  private fishPhase: FishPhase = 'idle';
  private fishTimer = 0;
  private lastCatch: FishCatchItem | null = null;
  private totalFishCaught = loadFishCount();
  private readonly bobberPos = new THREE.Vector3();

  // 外部输入（键盘 + 手机虚拟摇杆）
  private readonly keys = new Set<string>();
  private joyX = 0;
  private joyY = 0;

  // 钓鱼配件
  private readonly bobberMesh: THREE.Group;
  private readonly fishingLine: THREE.Line;
  private readonly linePosArr = new Float32Array(6);

  // 复用临时向量（零每帧分配）
  private readonly prevTrackPos = new THREE.Vector3();
  private readonly camFwd = new THREE.Vector3();
  private readonly camRight = new THREE.Vector3();
  private readonly moveDir = new THREE.Vector3();
  private readonly tmpVec = new THREE.Vector3();
  private readonly tmpWake = new THREE.Vector4(0, 0, 0, 0);
  private readonly buildingColliders = getAllBuildingColliders();
  private readonly bridgePiers = getAllPiers();
  private audioRef: AmbientAudioController | null = null;
  private cicadaCatchHandler: ((res: CicadaCatchResult) => void) | null = null;
  private flashlightToggleHandler: (() => void) | null = null;
  private mpEventHandlers: {
    onFirework?: (pos: THREE.Vector3, style: FireworkStyle) => void;
    onFireworkShow?: (pos: THREE.Vector3) => void;
    onBikeBell?: (pos: THREE.Vector3) => void;
    onHighFivePeer?: (peer: NearbyPeerHint) => void;
    onFishCatch?: (fish: FishCatchItem) => void;
    onToggleHoldHand?: (peer: NearbyPeerHint | null) => void;
    onTriggerDuoPose?: (peer: NearbyPeerHint) => void;
    onBoardCoopBoat?: (peer: NearbyPeerHint) => void;
    onLeaveCoopBoat?: (captainId: string) => void;
    onBoostCoopBoat?: (captainId: string) => void;
  } | null = null;
  private dragonSeatSlot = 1;
  private nearestPeer: NearbyPeerHint | null = null;

  // 亲密结伴状态：牵手跟跑 / 双人同船 / 双人合拍 Pose
  private holdingLeaderId: string | null = null;
  private holdingLeaderName = '';
  private holdingFollowerId: string | null = null;
  private coopCaptainId: string | null = null;
  private coopCaptainName = '';
  private coopBoostTimer = 0;
  private coopBoostCooldown = 0;
  private duoPose: HeroDuoPose = 'none';
  private duoPoseTimer = 0;

  private readonly onKeyDownBound: (e: KeyboardEvent) => void;
  private readonly onKeyUpBound: (e: KeyboardEvent) => void;
  private readonly onBlurBound: () => void;

  constructor(
    private readonly fireworks: FireworkSystem,
    private readonly boats: BoatsAndDragonHandle,
    private readonly cicadaHunt: CicadaHuntHandle
  ) {
    this.heroGroup.visible = true;
    this.position.set(68, getWalkableHeight(68, 66, { allowBridge: false }), 66);
    this.heroGroup.position.copy(this.position);
    this.heroGroup.rotation.y = this.yaw;
    this.group.add(this.heroGroup);
    this.group.add(this.bicycles.group);

    // 浮标与钓线
    const scarfMat = toonMat({ color: '#eb5846', rim: 0.7, roofMask: false, snow: false });
    const whiteMat = toonMat({ color: '#f4f2eb', rim: 0.5, roofMask: false, snow: false });
    this.bobberMesh = new THREE.Group();
    const bobTop = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), scarfMat);
    bobTop.position.y = 0.08;
    const bobBot = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), whiteMat);
    bobBot.position.y = -0.06;
    this.bobberMesh.add(bobTop, bobBot);
    this.bobberMesh.visible = false;
    this.group.add(this.bobberMesh);

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(this.linePosArr, 3));
    this.fishingLine = new THREE.Line(
      lineGeo,
      new THREE.LineBasicMaterial({ color: '#eef7ff', transparent: true, opacity: 0.78 })
    );
    this.fishingLine.layers.set(1);
    this.fishingLine.visible = false;
    this.group.add(this.fishingLine);

    // --- 2. 玩家可驾驶趣味游船（小黄鸭 / 白天鹅双款切换）---
    this.rowboatCabinMat = toonMat({
      color: '#ffe8b8',
      emissive: '#ffbf58',
      emissiveIntensity: 0,
      rim: 0.4,
      roofMask: false,
      snow: false,
    });
    this.duckBoatMesh = createYellowDuckBoatMesh(this.rowboatCabinMat);
    this.swanBoatMesh = createWhiteSwanBoatMesh(this.rowboatCabinMat);
    this.rowboatGroup.add(this.duckBoatMesh, this.swanBoatMesh);
    this.syncBoatVariantVisibility();
    this.rowboatGroup.position.copy(this.rowboatPos);
    this.rowboatGroup.rotation.y = this.rowboatYaw;
    this.rowboatGroup.traverse((o) => o.layers.set(1));
    this.group.add(this.rowboatGroup);

    // --- 3. 南岸码头 <-> 湖心岛自动摆渡游船（Ferry）---
    const woodMat = toonMat({ color: '#b47844', rim: 0.75, roofMask: false });
    const fHull = new THREE.Mesh(new RoundedBoxGeometry(2.5, 0.78, 5.8, 2, 0.3), toonMat({ color: '#f6f2e8', rim: 0.85, roofMask: false }));
    fHull.position.set(0, 0.36, 0);
    fHull.castShadow = true;
    const fCanopy = new THREE.Mesh(new RoundedBoxGeometry(2.25, 0.24, 3.8, 2, 0.1), toonMat({ color: '#e66448', rim: 0.9, roofMask: false }));
    fCanopy.position.set(0, 2.15, -0.2);
    fCanopy.castShadow = true;
    const fDeck = new THREE.Mesh(new RoundedBoxGeometry(2.1, 0.14, 5.1, 1, 0.05), woodMat);
    fDeck.position.set(0, 0.76, 0);
    for (const px of [-0.95, 0.95]) {
      for (const pz of [-1.8, 1.3]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 6), woodMat);
        post.position.set(px, 1.42, pz);
        this.ferryGroup.add(post);
      }
    }
    const fLantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 10, 10),
      toonMat({ color: '#fff4cf', emissive: '#ffbd55', emissiveIntensity: 1.5, snow: false, roofMask: false })
    );
    fLantern.position.set(0, 1.92, 1.72);
    this.ferryGroup.add(fHull, fDeck, fCanopy, fLantern);
    this.ferryGroup.traverse((o) => o.layers.set(1));
    this.syncFerryPose();
    this.group.add(this.ferryGroup);

    // 键盘监听（游玩模式生效，无人机或换装间接管时让出 WASD）
    this.onKeyDownBound = (e: KeyboardEvent) => {
      if (!this.playMode || this.dronePiloting || this.wardrobePreview) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const code = e.code;
      if (
        code === 'KeyW' || code === 'KeyA' || code === 'KeyS' || code === 'KeyD' ||
        code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight' ||
        code === 'ShiftLeft' || code === 'ShiftRight'
      ) {
        this.keys.add(code);
        this.moveTarget = null;
      } else if (code === 'Space') {
        e.preventDefault();
        this.handleSpaceKey();
      } else if (code === 'KeyF') {
        this.triggerPrimaryAction();
      } else if (code === 'KeyB') {
        this.ringBikeBell();
      } else if (code === 'KeyG') {
        this.triggerFerry();
      } else if (code === 'KeyL') {
        this.flashlightToggleHandler?.();
      } else if (code === 'KeyC') {
        this.feedHandler?.();
      } else if (code === 'KeyE') {
        this.triggerFirework();
      } else if (code === 'KeyR') {
        this.triggerFireworkShow();
      } else if (code === 'KeyV') {
        this.triggerHighFive();
      } else if (code === 'KeyX') {
        this.triggerToggleHoldHand();
      } else if (code === 'KeyZ') {
        this.triggerDuoPose();
      }
    };
    this.onKeyUpBound = (e: KeyboardEvent) => {
      this.keys.delete(e.code);
    };
    this.onBlurBound = () => {
      this.keys.clear();
      this.joyX = 0;
      this.joyY = 0;
    };
    window.addEventListener('keydown', this.onKeyDownBound);
    window.addEventListener('keyup', this.onKeyUpBound);
    window.addEventListener('blur', this.onBlurBound);
  }

  private syncBoatVariantVisibility(): void {
    this.duckBoatMesh.visible = this.boatKind === 'duck';
    this.swanBoatMesh.visible = this.boatKind === 'swan';
  }

  public setFeedHandler(handler: () => void): void {
    this.feedHandler = handler;
  }

  public setCicadaCatchHandler(handler: (res: CicadaCatchResult) => void): void {
    this.cicadaCatchHandler = handler;
  }

  public setFlashlightToggleHandler(handler: () => void): void {
    this.flashlightToggleHandler = handler;
  }

  public setMultiplayerEventHandlers(handlers: {
    onFirework?: (pos: THREE.Vector3, style: FireworkStyle) => void;
    onFireworkShow?: (pos: THREE.Vector3) => void;
    onBikeBell?: (pos: THREE.Vector3) => void;
    onHighFivePeer?: (peer: NearbyPeerHint) => void;
    onFishCatch?: (fish: FishCatchItem) => void;
    onToggleHoldHand?: (peer: NearbyPeerHint | null) => void;
    onTriggerDuoPose?: (peer: NearbyPeerHint) => void;
    onBoardCoopBoat?: (peer: NearbyPeerHint) => void;
    onLeaveCoopBoat?: (captainId: string) => void;
    onBoostCoopBoat?: (captainId: string) => void;
  }): void {
    this.mpEventHandlers = handlers;
  }

  public triggerToggleHoldHand(): boolean {
    if (this.holdingLeaderId) {
      this.mpEventHandlers?.onToggleHoldHand?.(null);
      return true;
    }
    if (this.nearestPeer && this.nearestPeer.dist <= 7.5 && this.nearestPeer.act !== 'row') {
      this.mpEventHandlers?.onToggleHoldHand?.(this.nearestPeer);
      return true;
    }
    return false;
  }

  public triggerDuoPose(): boolean {
    if (this.nearestPeer && this.nearestPeer.dist <= 7.5 && this.activity === 'run') {
      this.mpEventHandlers?.onTriggerDuoPose?.(this.nearestPeer);
      return true;
    }
    return false;
  }

  public triggerBoardCoopBoat(): boolean {
    if (this.nearestPeer && this.nearestPeer.act === 'row' && this.nearestPeer.dist <= 13.5) {
      this.mpEventHandlers?.onBoardCoopBoat?.(this.nearestPeer);
      return true;
    }
    return false;
  }

  public triggerCoopBoatBoost(): boolean {
    if (this.activity !== 'boat_passenger' || !this.coopCaptainId || this.coopBoostCooldown > 0) return false;
    this.coopBoostCooldown = 1.3;
    this.oarPhase += 2.2;
    this.audioRef?.playSplash();
    this.mpEventHandlers?.onBoostCoopBoat?.(this.coopCaptainId);
    return true;
  }

  public applyCoopBoatBoost(): void {
    this.coopBoostTimer = 2.6;
    this.audioRef?.playSplash();
  }

  public setHoldingLeader(leaderId: string | null, leaderName = ''): void {
    this.holdingLeaderId = leaderId;
    this.holdingLeaderName = leaderName;
    if (leaderId) {
      this.duoPose = 'none';
      this.duoPoseTimer = 0;
      this.moveTarget = null;
      if (this.activity === 'bike') this.dismountBike();
      if (this.activity === 'row' || this.activity === 'ferry' || this.activity === 'ride_dragon' || this.activity === 'boat_passenger') {
        this.disembarkBoat();
      }
      this.stopFishing();
    }
  }

  public setHoldingFollower(followerId: string | null): void {
    this.holdingFollowerId = followerId;
  }

  public getHoldingLeaderId(): string | null {
    return this.holdingLeaderId;
  }

  public getHoldingFollowerId(): string | null {
    return this.holdingFollowerId;
  }

  public enterCoopBoatPassenger(captainId: string, captainName: string): void {
    if (this.activity === 'bike') this.dismountBike();
    if (this.activity === 'row' || this.activity === 'ferry' || this.activity === 'ride_dragon') {
      this.disembarkBoat();
    }
    this.stopFishing();
    this.holdingLeaderId = null;
    this.duoPose = 'none';
    this.duoPoseTimer = 0;
    this.moveTarget = null;
    this.onBridge = false;
    this.coopCaptainId = captainId;
    this.coopCaptainName = captainName;
    this.activity = 'boat_passenger';
    this.audioRef?.playRowStroke();
  }

  public leaveCoopBoatPassenger(): void {
    if (this.activity !== 'boat_passenger') return;
    const prevCap = this.coopCaptainId;
    this.coopCaptainId = null;
    this.coopCaptainName = '';
    const sd = getShoreSignedDistance(this.position.x, this.position.z);
    if (sd > -9.0) {
      this.position.set(SOUTH_DOCK_DROP.x, SOUTH_DOCK_DROP.y, SOUTH_DOCK_DROP.z);
      this.activity = 'run';
      this.grounded = true;
    } else {
      this.position.set(this.position.x + 2.2, WATER_LEVEL - 0.58, this.position.z);
      this.activity = 'swim';
      this.audioRef?.playSplash();
    }
    if (prevCap) this.mpEventHandlers?.onLeaveCoopBoat?.(prevCap);
  }

  public getCoopCaptainId(): string | null {
    return this.coopCaptainId;
  }

  public startDuoPose(pose: 'heart_left' | 'heart_right' | 'peace', faceYaw: number, snapPos?: THREE.Vector3): void {
    if (this.activity === 'bike') this.dismountBike();
    if (this.activity === 'row' || this.activity === 'ferry' || this.activity === 'ride_dragon' || this.activity === 'boat_passenger') {
      this.disembarkBoat();
    }
    this.stopFishing();
    this.moveTarget = null;
    this.holdingLeaderId = null;
    if (snapPos) {
      const safe = this.resolveBuildingCollision(snapPos.x, snapPos.z);
      this.position.set(safe.x, getWalkableHeight(safe.x, safe.z, { allowBridge: this.onBridge, currentY: this.position.y }), safe.z);
    }
    this.yaw = faceYaw;
    this.duoPose = pose;
    this.duoPoseTimer = 6.8;
    this.activity = 'run';
    this.grounded = true;
  }

  public isInDuoPose(): boolean {
    return this.duoPoseTimer > 0 && (this.duoPose === 'heart_left' || this.duoPose === 'heart_right' || this.duoPose === 'peace');
  }

  public syncFollowLeaderPose(leaderPos: THREE.Vector3, leaderYaw: number, dt: number): void {
    if (!this.holdingLeaderId || !this.playMode || this.wardrobePreview || this.dronePiloting) return;
    // 站在队长右侧约 1.08m 处并肩漫步/游泳
    const rightX = Math.cos(leaderYaw);
    const rightZ = -Math.sin(leaderYaw);
    const targetX = leaderPos.x + rightX * 1.08;
    const targetZ = leaderPos.z + rightZ * 1.08;
    const dx = targetX - this.position.x;
    const dz = targetZ - this.position.z;
    const dist = Math.hypot(dx, dz);

    const k = 1 - Math.exp(-9.5 * dt);
    if (dist > 14) {
      this.position.set(targetX, leaderPos.y, targetZ);
    } else if (dist > 0.08) {
      const next = this.resolveBuildingCollision(
        THREE.MathUtils.lerp(this.position.x, targetX, k),
        THREE.MathUtils.lerp(this.position.z, targetZ, k)
      );
      this.position.x = next.x;
      this.position.z = next.z;
      this.walkPhase += dt * Math.min(14, 7.5 + dist * 2.5);
      this.lastMoving = dist > 0.22;
    } else {
      this.lastMoving = false;
    }

    let diff = leaderYaw - this.yaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.yaw += diff * Math.min(1, dt * 10);

    const walkY = getWalkableHeight(this.position.x, this.position.z, { allowBridge: true, currentY: leaderPos.y });
    if (leaderPos.y < WATER_LEVEL - 0.2) {
      this.activity = 'swim';
      this.position.y = WATER_LEVEL - 0.58;
    } else {
      this.activity = 'run';
      this.position.y = THREE.MathUtils.lerp(this.position.y, walkY, Math.min(1, dt * 16));
      this.grounded = true;
    }
  }

  public syncCoopBoatPose(captainPos: THREE.Vector3, captainYaw: number, dt: number): void {
    if (this.activity !== 'boat_passenger' || !this.coopCaptainId) return;
    // 坐在好友小黄鸭/白天鹅游船的后舱副驾座位
    const backX = -Math.sin(captainYaw) * 0.92;
    const backZ = -Math.cos(captainYaw) * 0.92;
    const tx = captainPos.x + backX;
    const tz = captainPos.z + backZ;
    const k = 1 - Math.exp(-14 * dt);
    this.position.x = THREE.MathUtils.lerp(this.position.x, tx, k);
    this.position.z = THREE.MathUtils.lerp(this.position.z, tz, k);
    this.position.y = WATER_LEVEL + 0.92;
    this.yaw = captainYaw;
    this.oarPhase += dt * 4.8;
  }

  public setDragonSeatSlot(slot: number): void {
    this.dragonSeatSlot = Math.abs(Math.floor(slot)) % 9;
  }

  public setNearestPeerHint(peer: NearbyPeerHint | null): void {
    this.nearestPeer = peer;
  }

  public triggerHighFive(): boolean {
    if (!this.nearestPeer) return false;
    const dx = this.nearestPeer.x - this.position.x;
    const dz = this.nearestPeer.z - this.position.z;
    if (Math.hypot(dx, dz) > 0.15 && this.activity === 'run') {
      this.yaw = Math.atan2(dx, dz);
    }
    this.triggerSocialEmote('highfive');
    this.mpEventHandlers?.onHighFivePeer?.(this.nearestPeer);
    return true;
  }

  public getYaw(): number {
    return this.yaw;
  }

  public getHeroAnimState(): HeroAnimState {
    if (!this.playMode) return 'idle';
    if (this.dronePiloting) return 'drone';
    if (this.activity === 'run') return this.lastMoving ? 'run' : 'idle';
    return this.activity;
  }

  public triggerSocialEmote(emote: 'wave' | 'cheer' | 'highfive'): void {
    if (emote === 'wave') {
      this.waveTimer = 2.2;
    } else if (emote === 'highfive') {
      this.celebrateTimer = Math.max(this.celebrateTimer, 1.85);
      if (this.activity === 'run' && this.grounded) {
        this.velocityY = 6.2;
        this.grounded = false;
      }
    } else {
      this.celebrateTimer = Math.max(this.celebrateTimer, 2.0);
    }
  }

  public teleportNear(tx: number, tz: number): void {
    if (this.activity === 'bike') this.dismountBike();
    if (this.activity === 'boat_passenger') this.leaveCoopBoatPassenger();
    if (this.activity === 'row' || this.activity === 'ferry' || this.activity === 'ride_dragon') {
      this.disembarkBoat();
    }
    this.stopFishing();
    this.moveTarget = null;
    this.velocityY = 0;
    this.onBridge = false;

    // 若目标点正位于跨湖拱桥桥面/引桥上，直接精准落位桥面（绝不掉进桥下水面）
    if (isOnBridgeRoad(tx, tz)) {
      const bridgeY = getWalkableHeight(tx, tz, { allowBridge: true });
      this.onBridge = true;
      this.activity = 'run';
      this.grounded = true;
      this.position.set(tx, bridgeY, tz);
      this.yaw = Math.PI;
      this.heroGroup.position.copy(this.position);
      this.heroGroup.rotation.set(0, this.yaw, 0);
      return;
    }

    // 若目标点就在木栈道码头上，直接落位码头
    const directDockY = getDockHeight(tx, tz);
    if (directDockY !== null) {
      this.activity = 'run';
      this.grounded = true;
      this.position.set(tx, directDockY, tz);
      this.yaw = Math.PI;
      this.heroGroup.position.copy(this.position);
      this.heroGroup.rotation.set(0, this.yaw, 0);
      return;
    }

    let bestX = tx;
    let bestZ = tz + 2.8;
    let bestScore = -999;
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const cx = tx + Math.cos(ang) * 2.8;
      const cz = tz + Math.sin(ang) * 2.8;
      const cleared = this.resolveBuildingCollision(cx, cz);
      const sd = getShoreSignedDistance(cleared.x, cleared.z);
      const score = sd >= -0.4 ? 10 + sd : sd;
      if (score > bestScore) {
        bestScore = score;
        bestX = cleared.x;
        bestZ = cleared.z;
      }
    }

    const sd = getShoreSignedDistance(bestX, bestZ);
    if (sd < -0.5 && getDockHeight(bestX, bestZ) === null) {
      this.activity = 'swim';
      this.grounded = false;
      this.position.set(bestX, WATER_LEVEL - 0.58, bestZ);
    } else {
      this.activity = 'run';
      this.grounded = true;
      this.position.set(bestX, getWalkableHeight(bestX, bestZ, { allowBridge: false }), bestZ);
    }
    this.yaw = Math.atan2(tx - bestX, tz - bestZ);
    this.heroGroup.position.copy(this.position);
    this.heroGroup.rotation.set(0, this.yaw, 0);
  }

  public isFlashlightOn(): boolean {
    return this.cicadaHunt.isFlashlightOn();
  }

  public setFlashlightOn(on: boolean): void {
    this.cicadaHunt.setFlashlightOn(on);
  }

  public bindAudio(audio: AmbientAudioController): void {
    this.audioRef = audio;
  }

  public isPlayMode(): boolean {
    return this.playMode;
  }

  public isRidingBike(): boolean {
    return this.activity === 'bike';
  }

  public isDrivingBoat(): boolean {
    return this.activity === 'row';
  }

  public isRidingDragon(): boolean {
    return this.activity === 'ride_dragon';
  }

  public getBoatKind(): DrivableBoatKind {
    return this.boatKind;
  }

  public setBoatKind(kind: DrivableBoatKind): void {
    this.boatKind = kind;
    this.syncBoatVariantVisibility();
  }

  public toggleBoatFromToolbar(kind?: DrivableBoatKind): boolean {
    if (this.activity === 'row' && (!kind || kind === this.boatKind)) {
      this.disembarkBoat();
      return false;
    }
    if (kind) {
      this.setBoatKind(kind);
    }
    if (this.activity === 'bike') {
      this.dismountBike();
    }
    if (this.activity === 'ferry' || this.activity === 'ride_dragon') {
      this.disembarkBoat();
    }
    this.stopFishing();

    const distToBoat = Math.hypot(this.position.x - this.rowboatPos.x, this.position.z - this.rowboatPos.z);
    if (distToBoat > 24 && this.activity !== 'swim') {
      this.recallRowboat();
    }
    this.activity = 'row';
    this.onBridge = false;
    this.moveTarget = null;
    this.rowboatSpeed = 0;
    this.rowboatTurnLean = 0;
    this.position.set(this.rowboatPos.x, WATER_LEVEL + 0.86, this.rowboatPos.z);
    this.yaw = this.rowboatYaw;
    this.audioRef?.playRowStroke();
    return true;
  }

  /** 前往南岸码头候船，若 11 截游龙竹筏就在附近则直接登船 */
  public goWaitOrBoardDragonRaft(): 'boarded' | 'waiting' | 'disembarked' {
    if (this.activity === 'ride_dragon') {
      this.disembarkBoat();
      return 'disembarked';
    }
    if (this.activity === 'bike') {
      this.dismountBike();
    }
    if (this.activity === 'row' || this.activity === 'ferry') {
      this.disembarkBoat();
    }
    this.stopFishing();
    this.moveTarget = null;
    this.onBridge = false;
    this.velocityY = 0;

    if (this.boats.getNearestRaftSegmentDistance(this.position.x, this.position.z) < 24.0) {
      this.activity = 'ride_dragon';
      this.audioRef?.playSplash();
      return 'boarded';
    }

    // 先呼唤 11 截游龙竹筏从南岸码头西侧 ~34m 处缓缓驶来
    this.boats.summonRaftApproachPier();

    // 站立在南岸游船码头北沿等候 11 截游龙竹筏驶过
    this.position.set(78, 0.96, 44.5);
    this.yaw = Math.PI;
    this.activity = 'run';
    this.grounded = true;
    this.heroGroup.position.copy(this.position);
    this.heroGroup.rotation.set(0, this.yaw, 0);

    if (this.boats.getNearestRaftSegmentDistance(this.position.x, this.position.z) < 24.0) {
      this.activity = 'ride_dragon';
      this.audioRef?.playSplash();
      return 'boarded';
    }
    return 'waiting';
  }

  public setWardrobePreview(active: boolean, previewYaw?: number): void {
    this.wardrobePreview = active;
    if (active) {
      this.keys.clear();
      this.joyX = 0;
      this.joyY = 0;
      this.moveTarget = null;
      if (this.activity === 'bike') this.dismountBike();
      if (this.activity === 'row' || this.activity === 'ferry' || this.activity === 'ride_dragon') {
        this.disembarkBoat();
      }
      this.stopFishing();
      if (this.activity === 'swim') {
        this.position.set(68, getWalkableHeight(68, 66, { allowBridge: false }), 66);
        this.activity = 'run';
        this.grounded = true;
      } else {
        this.position.y = getWalkableHeight(this.position.x, this.position.z, { allowBridge: this.onBridge, currentY: this.position.y });
      }
      if (typeof previewYaw === 'number') {
        this.yaw = previewYaw;
      }
    }
  }

  public setPreviewYaw(yaw: number): void {
    this.yaw = yaw;
  }

  public setDronePiloting(active: boolean, droneWorldPos?: THREE.Vector3): void {
    this.dronePiloting = active;
    if (active) {
      this.keys.clear();
      this.joyX = 0;
      this.joyY = 0;
      this.moveTarget = null;
      if (droneWorldPos) {
        const dx = droneWorldPos.x - this.position.x;
        const dz = droneWorldPos.z - this.position.z;
        const horiz = Math.hypot(dx, dz);
        if (horiz > 0.5) {
          this.yaw = Math.atan2(dx, dz);
        }
        this.droneLookPitch = -Math.atan2(Math.max(0.5, droneWorldPos.y - (this.position.y + 1.6)), Math.max(1.5, horiz));
      }
    }
  }

  public setPlayMode(enabled: boolean): void {
    if (this.playMode === enabled) return;
    this.playMode = enabled;
    this.keys.clear();
    this.joyX = 0;
    this.joyY = 0;
    this.moveTarget = null;
    if (!enabled) {
      if (this.activity === 'bike') {
        this.dismountBike();
      }
      this.fishPhase = 'idle';
      this.bobberMesh.visible = false;
      this.fishingLine.visible = false;
      this.hero.rodGroup.visible = false;
      if (this.activity === 'fish') this.activity = 'run';
    } else {
      if (this.activity === 'run') {
        const y = getWalkableHeight(this.position.x, this.position.z, { allowBridge: this.onBridge, currentY: this.position.y });
        this.position.y = Math.max(y, WATER_LEVEL - 0.1);
        this.grounded = true;
      }
      this.prevTrackPos.copy(this.position);
    }
  }

  public setJoystick(nx: number, ny: number): void {
    this.joyX = THREE.MathUtils.clamp(nx, -1, 1);
    this.joyY = THREE.MathUtils.clamp(ny, -1, 1);
    if (Math.hypot(nx, ny) > 0.1) this.moveTarget = null;
  }

  public setFireworkStyle(style: FireworkStyle): void {
    this.fireworkStyle = style;
  }

  public setMoveTarget(point: THREE.Vector3): void {
    if (!this.playMode || this.dronePiloting) return;
    if (this.activity === 'fish') this.stopFishing();
    if (this.activity === 'run' || this.activity === 'swim' || this.activity === 'bike') {
      this.moveTarget = point.clone();
    }
  }

  public teleportTo(place: 'dock' | 'island' | 'plaza'): void {
    if (this.activity === 'bike') this.dismountBike();
    this.activity = 'run';
    this.onBridge = false;
    this.fishPhase = 'idle';
    this.bobberMesh.visible = false;
    this.fishingLine.visible = false;
    this.hero.rodGroup.visible = false;
    this.moveTarget = null;
    this.velocityY = 0;
    this.grounded = true;

    if (place === 'island') {
      this.position.set(270, getGroundHeight(270, -40), -40);
      this.yaw = -Math.PI * 0.65;
    } else if (place === 'dock') {
      this.position.copy(SOUTH_DOCK_DROP);
      this.yaw = Math.PI + 0.25;
    } else {
      this.position.set(68, getWalkableHeight(68, 66, { allowBridge: false }), 66);
      this.yaw = Math.PI;
    }
    this.heroGroup.position.copy(this.position);
    this.heroGroup.rotation.y = this.yaw;
  }

  /** 自动化测试或演示专用：直接置入岸边/水中测试位置（含游泳过桥洞验证） */
  public setPositionForTest(x: number, z: number, mode: 'run' | 'swim' | 'bike' = 'run'): void {
    if (this.activity === 'bike' && mode !== 'bike') this.dismountBike();
    this.moveTarget = null;
    this.velocityY = 0;
    if (mode === 'swim') {
      this.activity = 'swim';
      this.onBridge = false;
      this.grounded = false;
      this.position.set(x, WATER_LEVEL - 0.58, z);
    } else if (mode === 'bike') {
      const nearest = this.bicycles.findNearestBike(new THREE.Vector3(x, getGroundHeight(x, z), z), 999);
      if (nearest) {
        this.bicycles.mountBike(nearest.index);
      }
      this.activity = 'bike';
      this.onBridge = false;
      this.grounded = true;
      this.bikeSpeed = 0;
      this.position.set(x, getWalkableHeight(x, z, { allowBridge: false }), z);
    } else {
      this.activity = 'run';
      this.onBridge = false;
      this.grounded = true;
      this.position.set(x, getWalkableHeight(x, z, { allowBridge: true }), z);
    }
    this.heroGroup.position.copy(this.position);
  }

  /** 快捷点击「骑共享单车」：正在骑则下车；否则自动上最近单车（若在水中或太远则定位到南岸绿道单车旁） */
  public toggleBikeFromToolbar(): boolean {
    if (this.activity === 'bike') {
      this.dismountBike();
      return false;
    }
    if (this.activity === 'row' || this.activity === 'ferry' || this.activity === 'ride_dragon') {
      this.disembarkBoat();
    }
    this.stopFishing();

    const near = this.bicycles.findNearestBike(this.position, 22);
    if (near && this.activity !== 'swim') {
      this.mountBikeByIndex(near.index);
      return true;
    }

    // 若玩家已在陆地/绿道/拱桥上，直接就地召来一辆单车开骑，不把玩家传送离开当前景点
    if (this.activity !== 'swim') {
      const anyBike = this.bicycles.findNearestBike(this.position, 999);
      if (anyBike) {
        const stayPos = this.position.clone();
        const stayBridge = this.onBridge || isOnBridgeRoad(stayPos.x, stayPos.z);
        this.mountBikeByIndex(anyBike.index);
        this.position.copy(stayPos);
        this.onBridge = stayBridge;
        this.position.y = getWalkableHeight(stayPos.x, stayPos.z, {
          allowBridge: stayBridge,
          currentY: stayPos.y,
        });
        this.heroGroup.position.copy(this.position);
        return true;
      }
    }

    const fallback = this.bicycles.findNearestBike(new THREE.Vector3(65, 1.3, 65), 999);
    if (fallback) {
      this.mountBikeByIndex(fallback.index);
      return true;
    }
    return false;
  }

  private mountBikeByIndex(index: number): void {
    const bikePos = this.bicycles.mountBike(index);
    if (!bikePos) return;
    this.position.copy(bikePos);
    this.activity = 'bike';
    this.onBridge = false;
    this.grounded = true;
    this.velocityY = 0;
    this.bikeSpeed = 0;
    this.bikeSteer = 0;
    this.bikeLean = 0;
    this.moveTarget = null;
    this.audioRef?.playBikeBell();
  }

  public dismountBike(): void {
    if (this.activity !== 'bike') return;
    this.bicycles.dismountActiveBike(this.position, this.yaw);
    this.activity = 'run';
    this.bikeSpeed = 0;
    this.bikeSteer = 0;
    this.bikeLean = 0;
    // 下车站在单车左侧
    this.position.x -= Math.cos(this.yaw) * 0.85;
    this.position.z += Math.sin(this.yaw) * 0.85;
    this.grounded = true;
  }

  public ringBikeBell(): void {
    if (this.activity === 'bike') {
      this.audioRef?.playBikeBell();
      this.mpEventHandlers?.onBikeBell?.(this.position);
    }
  }

  public recallRowboat(): void {
    if (this.activity === 'row') return;
    if (isInsideIsland(this.position.x, this.position.z) || this.position.x > 220) {
      this.rowboatPos.set(238, 0.08, -44);
      this.rowboatYaw = -Math.PI * 0.5;
    } else {
      this.rowboatPos.set(94, 0.08, 41);
      this.rowboatYaw = -0.35;
    }
    this.rowboatSpeed = 0;
    this.rowboatGroup.position.copy(this.rowboatPos);
    this.rowboatGroup.rotation.y = this.rowboatYaw;
  }

  public jump(): void {
    this.handleSpaceKey();
  }

  private handleSpaceKey(): void {
    if (this.activity === 'boat_passenger') {
      this.triggerCoopBoatBoost();
      return;
    }
    if (this.activity === 'fish') {
      this.pullFishingRod();
      return;
    }
    if (this.activity === 'bike') {
      this.ringBikeBell();
      return;
    }
    if (this.activity === 'run' && this.grounded) {
      this.velocityY = 8.4;
      this.grounded = false;
    } else if (this.activity === 'swim') {
      this.audioRef?.playSplash();
    }
  }

  public triggerPrimaryAction(): void {
    if (!this.playMode || this.dronePiloting) return;
    if (this.activity === 'fish') {
      this.pullFishingRod();
      return;
    }
    if (this.activity === 'bike') {
      this.dismountBike();
      return;
    }
    if (this.activity === 'boat_passenger') {
      this.leaveCoopBoatPassenger();
      return;
    }
    if (this.activity === 'row' || this.activity === 'ride_dragon' || this.activity === 'ferry') {
      this.disembarkBoat();
      return;
    }
    if (this.nearestPeer && this.nearestPeer.act === 'row' && this.nearestPeer.dist <= 13.5) {
      this.triggerBoardCoopBoat();
      return;
    }

    // 陆地/游泳状态优先级：捉金蝉 -> 共享单车(陆地) -> 游龙 -> 划船 -> 钓鱼
    if (this.activity === 'run') {
      const catchable = this.cicadaHunt.getNearestCatchable(this.position, this.yaw);
      if (catchable && (catchable.illuminated || catchable.distance <= 3.8)) {
        const res = this.cicadaHunt.catchCicada(catchable.id, this.audioRef);
        if (res) {
          this.celebrateTimer = 1.25;
          this.cicadaCatchHandler?.(res);
          return;
        }
      }
      const nearBike = this.bicycles.findNearestBike(this.position, 5.2);
      if (nearBike) {
        this.mountBikeByIndex(nearBike.index);
        return;
      }
    }

    if (this.boats.getNearestRaftSegmentDistance(this.position.x, this.position.z) < 24.0) {
      this.activity = 'ride_dragon';
      this.onBridge = false;
      this.moveTarget = null;
      this.audioRef?.playSplash();
      return;
    }

    if (Math.hypot(this.position.x - this.rowboatPos.x, this.position.z - this.rowboatPos.z) < 12.5) {
      this.activity = 'row';
      this.onBridge = false;
      this.moveTarget = null;
      this.rowboatSpeed = 0;
      this.audioRef?.playRowStroke();
      return;
    }

    if (this.activity === 'run' && this.canFishHere()) {
      this.startFishing();
    }
  }

  public triggerFerry(): void {
    if (!this.playMode || this.dronePiloting) return;
    if (this.activity === 'ferry') {
      this.disembarkBoat();
      return;
    }
    if (this.activity === 'bike') {
      this.dismountBike();
    }
    const nearSouth = Math.hypot(this.position.x - DOCK_POS.x, this.position.z - DOCK_POS.z) < 28;
    const nearIsland = Math.hypot(this.position.x - ISLAND_DOCK_DROP.x, this.position.z - ISLAND_DOCK_DROP.z) < 28;
    if (!nearSouth && !nearIsland) return;

    this.stopFishing();
    this.moveTarget = null;
    this.onBridge = false;
    this.activity = 'ferry';
    if (nearSouth) {
      this.ferryFrac = 0;
      this.ferryTargetFrac = 1;
    } else {
      this.ferryFrac = 1;
      this.ferryTargetFrac = 0;
    }
    this.ferryMoving = true;
    this.syncFerryPose();
    this.audioRef?.playRowStroke();
  }

  public triggerFirework(style?: FireworkStyle): void {
    const s = style ?? this.fireworkStyle;
    const onIsl = isInsideIsland(this.position.x, this.position.z) || Math.hypot(this.position.x - 274, this.position.z + 44) < 35;
    const launchPos = onIsl
      ? ISLAND_PLAZA_FIREWORK.clone()
      : new THREE.Vector3(
          this.position.x + Math.sin(this.yaw) * 26.0,
          Math.max(WATER_LEVEL + 0.5, this.position.y + 0.8),
          this.position.z + Math.cos(this.yaw) * 26.0
        );
    this.fireworks.launch(launchPos, s, this.audioRef ?? undefined);
    this.celebrateTimer = 1.1;
    this.mpEventHandlers?.onFirework?.(launchPos, s);
  }

  public triggerFireworkShow(): void {
    const onIsl = isInsideIsland(this.position.x, this.position.z) || Math.hypot(this.position.x - 274, this.position.z + 44) < 35;
    const launchPos = onIsl
      ? ISLAND_PLAZA_FIREWORK.clone()
      : new THREE.Vector3(
          this.position.x + Math.sin(this.yaw) * 26.0,
          Math.max(WATER_LEVEL + 0.5, this.position.y + 0.8),
          this.position.z + Math.cos(this.yaw) * 26.0
        );
    this.fireworks.startShow(launchPos, this.audioRef ?? undefined);
    this.celebrateTimer = 1.6;
    this.mpEventHandlers?.onFireworkShow?.(launchPos);
  }

  private disembarkBoat(): void {
    this.onBridge = false;
    if (this.activity === 'row') {
      const sd = getShoreSignedDistance(this.rowboatPos.x, this.rowboatPos.z);
      if (sd > -9.0) {
        let bestX = this.rowboatPos.x;
        let bestZ = this.rowboatPos.z;
        let bestSd = -999;
        for (let r = 2.0; r <= 9.5; r += 2.5) {
          for (let a = 0; a < 8; a++) {
            const ang = (a / 8) * Math.PI * 2;
            const tx = this.rowboatPos.x + Math.cos(ang) * r;
            const tz = this.rowboatPos.z + Math.sin(ang) * r;
            const tsd = getShoreSignedDistance(tx, tz);
            if (tsd > bestSd) {
              bestSd = tsd;
              bestX = tx;
              bestZ = tz;
            }
          }
        }
        if (bestSd > -0.5) {
          this.position.set(bestX, getWalkableHeight(bestX, bestZ, { allowBridge: false }), bestZ);
          this.activity = 'run';
          this.grounded = true;
          this.velocityY = 0;
          return;
        }
      }
      this.position.set(this.rowboatPos.x + 2.2, WATER_LEVEL - 0.58, this.rowboatPos.z);
      this.activity = 'swim';
      this.audioRef?.playSplash();
      return;
    }

    if (this.activity === 'ferry') {
      this.ferryMoving = false;
      if (this.ferryFrac > 0.78) {
        this.position.copy(ISLAND_DOCK_DROP);
        this.activity = 'run';
      } else if (this.ferryFrac < 0.22) {
        this.position.copy(SOUTH_DOCK_DROP);
        this.activity = 'run';
      } else {
        this.position.set(this.ferryGroup.position.x, WATER_LEVEL - 0.58, this.ferryGroup.position.z + 2.5);
        this.activity = 'swim';
        this.audioRef?.playSplash();
      }
      this.grounded = true;
      return;
    }

    if (this.activity === 'ride_dragon') {
      if (Math.hypot(this.position.x - SOUTH_DOCK_DROP.x, this.position.z - SOUTH_DOCK_DROP.z) < 28) {
        this.position.copy(SOUTH_DOCK_DROP);
        this.activity = 'run';
        this.grounded = true;
      } else if (Math.hypot(this.position.x - ISLAND_DOCK_DROP.x, this.position.z - ISLAND_DOCK_DROP.z) < 28) {
        this.position.copy(ISLAND_DOCK_DROP);
        this.activity = 'run';
        this.grounded = true;
      } else {
        this.position.set(this.position.x, WATER_LEVEL - 0.58, this.position.z + 2.6);
        this.activity = 'swim';
        this.audioRef?.playSplash();
      }
    }
  }

  private canFishHere(): boolean {
    if (this.activity !== 'run') return false;
    if (this.position.y > 2.6) return false;
    const sd = getShoreSignedDistance(this.position.x, this.position.z);
    if (sd >= -1.2 && sd <= 8.5) return true;
    const nearSouthDock = Math.hypot(this.position.x - DOCK_POS.x, this.position.z - DOCK_POS.z) < 16;
    const nearIslandDock = Math.hypot(this.position.x - ISLAND_DOCK_DROP.x, this.position.z - ISLAND_DOCK_DROP.z) < 12;
    return nearSouthDock || nearIslandDock;
  }

  private startFishing(): void {
    const px = this.position.x;
    const pz = this.position.z;
    const gx = getShoreSignedDistance(px + 1, pz) - getShoreSignedDistance(px - 1, pz);
    const gz = getShoreSignedDistance(px, pz + 1) - getShoreSignedDistance(px, pz - 1);
    if (Math.hypot(gx, gz) > 0.05) {
      this.yaw = Math.atan2(-gx, -gz);
    }
    this.activity = 'fish';
    this.fishPhase = 'waiting';
    this.fishTimer = 2.4 + Math.random() * 2.6;
    this.bobberPos.set(px + Math.sin(this.yaw) * 6.0, WATER_LEVEL + 0.02, pz + Math.cos(this.yaw) * 6.0);
    this.bobberMesh.position.copy(this.bobberPos);
    this.bobberMesh.visible = true;
    this.fishingLine.visible = true;
    this.hero.rodGroup.visible = true;
    this.audioRef?.playSplash();
  }

  private stopFishing(): void {
    this.fishPhase = 'idle';
    this.bobberMesh.visible = false;
    this.fishingLine.visible = false;
    this.hero.rodGroup.visible = false;
    if (this.activity === 'fish') this.activity = 'run';
  }

  private pullFishingRod(): void {
    if (this.fishPhase === 'bite') {
      const fish = pickRandomFish();
      this.lastCatch = fish;
      this.totalFishCaught++;
      saveFishCount(this.totalFishCaught, fish.name);
      this.fishPhase = 'caught';
      this.fishTimer = 2.6;
      this.celebrateTimer = 1.4;
      this.audioRef?.playCatchChime();
      this.mpEventHandlers?.onFishCatch?.(fish);
      this.bobberMesh.visible = false;
      this.fishingLine.visible = false;
      this.hero.rodGroup.visible = false;
      this.activity = 'run';
    } else {
      this.stopFishing();
    }
  }

  private syncFerryPose(): void {
    const p = this.ferryCurve.getPointAt(this.ferryFrac);
    const t = this.ferryCurve.getTangentAt(this.ferryFrac);
    this.ferryGroup.position.set(p.x, WATER_LEVEL + 0.06, p.z);
    this.ferryGroup.rotation.y = Math.atan2(t.x, t.z);
  }

  private resolveBuildingCollision(x: number, z: number): { x: number; z: number } {
    let rx = THREE.MathUtils.clamp(x, -340, 460);
    let rz = THREE.MathUtils.clamp(z, -245, 175);
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < this.buildingColliders.length; i++) {
        const c = this.buildingColliders[i];
        if (c.kind === 'circle') {
          const dx = rx - c.x;
          const dz = rz - c.z;
          const dSq = dx * dx + dz * dz;
          if (dSq < c.r * c.r) {
            const d = Math.sqrt(dSq) || 0.001;
            const push = c.r - d;
            rx += (dx / d) * push;
            rz += (dz / d) * push;
          }
          continue;
        }
        const dx = rx - c.x;
        const dz = rz - c.z;
        if (!c.rotY) {
          if (Math.abs(dx) < c.hw && Math.abs(dz) < c.hd) {
            const penX = c.hw - Math.abs(dx);
            const penZ = c.hd - Math.abs(dz);
            if (penX < penZ) rx += dx >= 0 ? penX : -penX;
            else rz += dz >= 0 ? penZ : -penZ;
          }
        } else {
          const cos = Math.cos(c.rotY);
          const sin = Math.sin(c.rotY);
          const lx = dx * cos - dz * sin;
          const lz = dx * sin + dz * cos;
          if (Math.abs(lx) < c.hw && Math.abs(lz) < c.hd) {
            const penX = c.hw - Math.abs(lx);
            const penZ = c.hd - Math.abs(lz);
            const plx = penX < penZ ? (lx >= 0 ? penX : -penX) : 0;
            const plz = penX < penZ ? 0 : (lz >= 0 ? penZ : -penZ);
            rx += plx * cos + plz * sin;
            rz += -plx * sin + plz * cos;
          }
        }
      }
    }
    return { x: rx, z: rz };
  }

  /** 游泳时仅与水中 16 座桥墩做水平推开碰撞，允许直接从桥洞下畅游穿过 */
  private resolveBridgePierCollision(x: number, z: number): { x: number; z: number } {
    let rx = x;
    let rz = z;
    const hw = 6.0;
    const hd = 2.4;
    for (let i = 0; i < this.bridgePiers.length; i++) {
      const pier = this.bridgePiers[i];
      const dx = rx - pier.x;
      const dz = rz - pier.y;
      if (Math.abs(dx) < hw && Math.abs(dz) < hd) {
        const penX = hw - Math.abs(dx);
        const penZ = hd - Math.abs(dz);
        if (penX < penZ) rx += dx >= 0 ? penX : -penX;
        else rz += dz >= 0 ? penZ : -penZ;
      }
    }
    return { x: rx, z: rz };
  }

  public update(
    dt: number,
    elapsed: number,
    camera: THREE.PerspectiveCamera,
    targetToFollow: THREE.Vector3,
    nightFactor = 0
  ): THREE.Vector4 {
    this.tmpWake.set(0, 0, 0, 0);
    this.bicycles.updateNightLights(nightFactor);
    this.rowboatCabinMat.emissiveIntensity = THREE.MathUtils.smoothstep(nightFactor, 0.16, 0.92) * 1.6;

    // 自由更新摆渡船动画
    if (this.activity !== 'ferry') {
      this.ferryGroup.position.y = WATER_LEVEL + 0.06 + Math.sin(elapsed * 1.9) * 0.04;
    }

    // 更新夏夜手电筒与树干金蝉（知了）检测
    this.cicadaHunt.update(
      dt,
      elapsed,
      this.position,
      this.yaw,
      this.playMode && this.activity === 'run' && !this.dronePiloting,
      this.audioRef
    );

    // 非游玩 / 无人机 / 换装间展示态，主角保持站立并允许试做挥手欢呼动作
    if (!this.playMode || this.dronePiloting || this.wardrobePreview) {
      if (this.celebrateTimer > 0) this.celebrateTimer = Math.max(0, this.celebrateTimer - dt);
      if (this.waveTimer > 0) this.waveTimer = Math.max(0, this.waveTimer - dt);
      const animState: HeroAnimState = this.dronePiloting ? 'drone' : 'idle';
      this.heroGroup.rotation.order = 'XYZ';
      this.heroGroup.position.copy(this.position);
      this.heroGroup.rotation.set(0, this.yaw, 0);
      this.hero.updatePose(animState, dt, {
        elapsed,
        walkPhase: 0,
        sprinting: false,
        celebrating: this.celebrateTimer > 0,
        waving: this.waveTimer > 0,
        oarPhase: 0,
        fishBite: false,
        pedalAngle: 0,
        steerAngle: 0,
        bikeSpeedRatio: 0,
        droneLookPitch: this.droneLookPitch,
      });
      return this.tmpWake;
    }

    this.prevTrackPos.copy(this.position);

    camera.getWorldDirection(this.camFwd);
    this.camFwd.y = 0;
    if (this.camFwd.lengthSq() > 0.0001) this.camFwd.normalize();
    this.camRight.crossVectors(this.camFwd, THREE.Object3D.DEFAULT_UP).normalize();

    let inForward = 0;
    let inRight = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) inForward += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) inForward -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) inRight += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) inRight -= 1;
    inRight += this.joyX;
    inForward -= this.joyY;
    const sprinting = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

    let isMovingNow = false;

    // --- 状态机更新 ---
    if (this.activity === 'run' || this.activity === 'swim') {
      this.moveDir.set(0, 0, 0);
      if (Math.abs(inForward) > 0.05 || Math.abs(inRight) > 0.05) {
        this.moveDir.addScaledVector(this.camFwd, inForward).addScaledVector(this.camRight, inRight);
        // 玩家主动方向键移动时优雅松开牵手与退出合拍 Pose
        if (this.holdingLeaderId) {
          this.mpEventHandlers?.onToggleHoldHand?.(null);
        }
        if (this.duoPoseTimer > 0) {
          this.duoPoseTimer = 0;
          this.duoPose = 'none';
        }
      } else if (this.moveTarget) {
        const dx = this.moveTarget.x - this.position.x;
        const dz = this.moveTarget.z - this.position.z;
        if (Math.hypot(dx, dz) > 0.9) {
          this.moveDir.set(dx, 0, dz);
        } else {
          this.moveTarget = null;
        }
      }

      isMovingNow = this.moveDir.lengthSq() > 0.001;
      if (isMovingNow) {
        this.moveDir.normalize();
        const targetYaw = Math.atan2(this.moveDir.x, this.moveDir.z);
        let diff = targetYaw - this.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.yaw += diff * Math.min(1, dt * 12);

        const speed =
          this.activity === 'swim'
            ? sprinting
              ? 8.8
              : 5.6
            : sprinting
              ? 13.5
              : 7.4;

        let next = this.resolveBuildingCollision(
          this.position.x + this.moveDir.x * speed * dt,
          this.position.z + this.moveDir.z * speed * dt
        );
        if (this.activity === 'swim') {
          next = this.resolveBridgePierCollision(next.x, next.z);
        }
        this.position.x = next.x;
        this.position.z = next.z;
        this.walkPhase += dt * (sprinting ? 14 : 9.5);
      }

      if (this.activity === 'run') {
        const bridgeY = getBridgeSurfaceY(this.position.x, this.position.z);
        if (bridgeY !== null && (this.onBridge || Math.abs(bridgeY - this.position.y) <= 2.4)) {
          this.onBridge = true;
        } else {
          this.onBridge = false;
        }

        const walkY = getWalkableHeight(this.position.x, this.position.z, {
          allowBridge: this.onBridge,
          currentY: this.position.y,
        });
        const onDock = getDockHeight(this.position.x, this.position.z) !== null;

        if (!this.grounded) {
          this.velocityY -= 24.0 * dt;
          this.position.y += this.velocityY * dt;
          if (this.position.y <= walkY) {
            this.position.y = walkY;
            this.velocityY = 0;
            this.grounded = true;
          }
        } else {
          this.position.y = THREE.MathUtils.lerp(this.position.y, walkY, Math.min(1, dt * 18));
        }

        // 入水判定（非桥梁且非码头且脚下水深足够深）
        if (!this.onBridge && !onDock && walkY < -0.35 && this.position.y <= WATER_LEVEL - 0.28) {
          this.activity = 'swim';
          this.onBridge = false;
          this.grounded = false;
          this.velocityY = 0;
          this.position.y = WATER_LEVEL - 0.58;
          this.audioRef?.playSplash();
        }
      } else {
        // 游泳态：高度强制锁定在水面，绝对忽略桥面高度，允许直穿桥洞！
        this.onBridge = false;
        this.position.y = WATER_LEVEL - 0.58 + Math.sin(elapsed * 4.0) * 0.04;
        if (isMovingNow) {
          this.tmpWake.set(
            this.position.x + Math.sin(this.yaw) * 0.8,
            this.position.z + Math.cos(this.yaw) * 0.8,
            Math.sin(this.yaw),
            Math.cos(this.yaw)
          );
        }
        // 游上自然岸边斜坡或低矮码头台阶才切回陆地行走
        const groundY = getGroundHeight(this.position.x, this.position.z);
        const dockY = getDockHeight(this.position.x, this.position.z);
        if (groundY > 0.22 || dockY !== null) {
          this.activity = 'run';
          this.position.y = dockY ?? groundY;
          this.grounded = true;
          this.audioRef?.playSplash();
        }
      }
    } else if (this.activity === 'bike') {
      // 共享单车骑行物理（明快速度、转向压弯、防落水岸线保护）
      this.moveDir.set(0, 0, 0);
      if (Math.abs(inForward) > 0.05 || Math.abs(inRight) > 0.05) {
        this.moveDir.addScaledVector(this.camFwd, inForward).addScaledVector(this.camRight, inRight);
      } else if (this.moveTarget) {
        const dx = this.moveTarget.x - this.position.x;
        const dz = this.moveTarget.z - this.position.z;
        if (Math.hypot(dx, dz) > 1.2) {
          this.moveDir.set(dx, 0, dz);
        } else {
          this.moveTarget = null;
        }
      }

      isMovingNow = this.moveDir.lengthSq() > 0.001;
      const topSpeed = sprinting ? 19.5 : 14.5;
      let steerTarget = 0;

      if (isMovingNow) {
        this.moveDir.normalize();
        const targetYaw = Math.atan2(this.moveDir.x, this.moveDir.z);
        let diff = targetYaw - this.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const turnStep = diff * Math.min(1, dt * 6.5);
        this.yaw += turnStep;
        steerTarget = THREE.MathUtils.clamp(diff * 0.65, -0.45, 0.45);
        this.bikeSpeed = THREE.MathUtils.lerp(this.bikeSpeed, topSpeed, Math.min(1, dt * 4.5));
      } else {
        this.bikeSpeed *= Math.exp(-3.4 * dt);
      }

      this.bikeSteer = THREE.MathUtils.lerp(this.bikeSteer, steerTarget, Math.min(1, dt * 10));
      const speedNorm = THREE.MathUtils.clamp(this.bikeSpeed / 19.5, 0, 1);
      this.bikeLean = THREE.MathUtils.lerp(this.bikeLean, -this.bikeSteer * speedNorm * 0.48, Math.min(1, dt * 9));

      if (this.bikeSpeed > 0.15) {
        const stepX = Math.sin(this.yaw) * this.bikeSpeed * dt;
        const stepZ = Math.cos(this.yaw) * this.bikeSpeed * dt;
        const cand = this.resolveBuildingCollision(this.position.x + stepX, this.position.z + stepZ);

        // 只要处于任意桥梁路面范围（含引桥缓坡）内，直接放行并贴合拱桥弧度；仅在非桥梁区拦截深水岸线
        const onBridgeArea = isOnBridgeRoad(cand.x, cand.z);
        const candBridgeY = getBridgeSurfaceY(cand.x, cand.z);
        const canUseBridge = onBridgeArea || (candBridgeY !== null && (this.onBridge || Math.abs(candBridgeY - this.position.y) <= 2.8));
        const candDock = getDockHeight(cand.x, cand.z) !== null;
        const candSd = getShoreSignedDistance(cand.x, cand.z);

        if (canUseBridge || candDock || candSd >= 0.85) {
          this.position.x = cand.x;
          this.position.z = cand.z;
          this.onBridge = canUseBridge;
        } else {
          // 沿岸滑移并减速防落入湖中
          const tryX = this.resolveBuildingCollision(this.position.x + stepX, this.position.z);
          const tryZ = this.resolveBuildingCollision(this.position.x, this.position.z + stepZ);
          if (isOnBridgeRoad(tryX.x, tryX.z) || getShoreSignedDistance(tryX.x, tryX.z) >= 0.85) {
            this.position.x = tryX.x;
            this.onBridge = isOnBridgeRoad(tryX.x, tryX.z);
          } else if (isOnBridgeRoad(tryZ.x, tryZ.z) || getShoreSignedDistance(tryZ.x, tryZ.z) >= 0.85) {
            this.position.z = tryZ.z;
            this.onBridge = isOnBridgeRoad(tryZ.x, tryZ.z);
          } else {
            this.bikeSpeed *= 0.25;
          }
        }
      }

      if (isOnBridgeRoad(this.position.x, this.position.z)) {
        this.onBridge = true;
      }

      const bikeGroundY = getWalkableHeight(this.position.x, this.position.z, {
        allowBridge: this.onBridge,
        currentY: this.position.y,
      });
      this.position.y = THREE.MathUtils.lerp(this.position.y, bikeGroundY, Math.min(1, dt * 22));

      const aheadX = this.position.x + Math.sin(this.yaw) * 0.9;
      const aheadZ = this.position.z + Math.cos(this.yaw) * 0.9;
      const aheadY = getWalkableHeight(aheadX, aheadZ, {
        allowBridge: this.onBridge || isOnBridgeRoad(aheadX, aheadZ),
        currentY: this.position.y,
      });
      const pitchSlope = THREE.MathUtils.clamp(Math.atan2(this.position.y - aheadY, 0.9), -0.32, 0.32);
      this.bikePitch = THREE.MathUtils.lerp(this.bikePitch, pitchSlope, Math.min(1, dt * 12));

      this.pedalAngle = this.bicycles.updateActiveBike(
        this.position,
        this.yaw,
        this.bikeSpeed,
        this.bikeSteer,
        this.bikeLean,
        this.bikePitch,
        dt
      );
    } else if (this.activity === 'row') {
      const turnInput = -inRight;
      this.rowboatYaw += turnInput * 2.0 * dt;
      const boostMul = this.coopBoostTimer > 0 ? 1.48 : 1.0;
      if (Math.abs(inForward) > 0.05) {
        const accel = inForward * (sprinting ? 15.0 : 10.6) * boostMul;
        this.rowboatSpeed = THREE.MathUtils.lerp(this.rowboatSpeed, accel, Math.min(1, dt * 3.4));
        this.oarPhase += dt * (inForward > 0 ? 7.5 * boostMul : -6.0);
        this.rowSfxCooldown -= dt;
        if (this.rowSfxCooldown <= 0) {
          this.rowSfxCooldown = 0.72;
          this.audioRef?.playRowStroke();
        }
      } else if (this.coopBoostTimer > 0) {
        // 副驾踩踏板加速即使船长松开油门也向前推进
        this.rowboatSpeed = THREE.MathUtils.lerp(this.rowboatSpeed, 13.5, Math.min(1, dt * 3.2));
        this.oarPhase += dt * 9.5;
      } else {
        this.rowboatSpeed *= Math.exp(-2.6 * dt);
      }

      const fwdX = Math.sin(this.rowboatYaw);
      const fwdZ = Math.cos(this.rowboatYaw);
      const candX = this.rowboatPos.x + fwdX * this.rowboatSpeed * dt;
      const candZ = this.rowboatPos.z + fwdZ * this.rowboatSpeed * dt;

      if (getShoreSignedDistance(candX, candZ) <= -1.2 && getDockHeight(candX, candZ) === null) {
        const cleared = this.resolveBridgePierCollision(candX, candZ);
        this.rowboatPos.x = cleared.x;
        this.rowboatPos.z = cleared.z;
      } else {
        this.rowboatSpeed *= 0.2;
      }

      const speedRatio = THREE.MathUtils.clamp(Math.abs(this.rowboatSpeed) / 14.0, 0, 1);
      this.rowboatTurnLean = THREE.MathUtils.lerp(this.rowboatTurnLean, turnInput * speedRatio * 0.14, Math.min(1, dt * 6));
      this.rowboatGroup.position.set(this.rowboatPos.x, WATER_LEVEL + 0.08 + Math.sin(elapsed * 2.2) * 0.04, this.rowboatPos.z);
      this.rowboatGroup.rotation.set(0, this.rowboatYaw, this.rowboatTurnLean);

      this.position.set(this.rowboatPos.x, WATER_LEVEL + 0.86, this.rowboatPos.z);
      this.yaw = this.rowboatYaw;

      if (Math.abs(this.rowboatSpeed) > 0.6) {
        this.tmpWake.set(this.rowboatPos.x + fwdX * 2.7, this.rowboatPos.z + fwdZ * 2.7, fwdX, fwdZ);
      }
    } else if (this.activity === 'boat_passenger') {
      if (inForward > 0.5) {
        this.triggerCoopBoatBoost();
      }
    } else if (this.activity === 'ferry') {
      if (this.ferryMoving) {
        const dir = this.ferryTargetFrac > this.ferryFrac ? 1 : -1;
        this.ferryFrac = THREE.MathUtils.clamp(this.ferryFrac + dir * dt * 0.082, 0, 1);
        this.syncFerryPose();
        const t = this.ferryCurve.getTangentAt(this.ferryFrac);
        const len = Math.hypot(t.x, t.z) || 1;
        this.tmpWake.set(
          this.ferryGroup.position.x + (t.x / len) * 2.9 * dir,
          this.ferryGroup.position.z + (t.z / len) * 2.9 * dir,
          (t.x / len) * dir,
          (t.z / len) * dir
        );
        this.position.set(this.ferryGroup.position.x, WATER_LEVEL + 0.85, this.ferryGroup.position.z);
        this.yaw = Math.atan2((t.x / len) * dir, (t.z / len) * dir);

        if ((dir > 0 && this.ferryFrac >= 0.999) || (dir < 0 && this.ferryFrac <= 0.001)) {
          this.ferryMoving = false;
          this.disembarkBoat();
        }
      }
    } else if (this.activity === 'ride_dragon') {
      const rYaw = this.boats.getDragonRaftRiderPose(this.tmpVec, this.dragonSeatSlot);
      this.position.copy(this.tmpVec);
      this.yaw = rYaw;
    } else if (this.activity === 'fish') {
      this.fishTimer -= dt;
      if (this.fishPhase === 'waiting') {
        this.bobberMesh.position.set(
          this.bobberPos.x,
          WATER_LEVEL + Math.sin(elapsed * 3.5) * 0.04,
          this.bobberPos.z
        );
        if (this.fishTimer <= 0) {
          this.fishPhase = 'bite';
          this.fishTimer = 2.1;
          this.audioRef?.playBiteAlert();
          this.audioRef?.playSplash();
        }
      } else if (this.fishPhase === 'bite') {
        this.bobberMesh.position.set(
          this.bobberPos.x + Math.sin(elapsed * 28) * 0.08,
          WATER_LEVEL - 0.16 + Math.sin(elapsed * 24) * 0.07,
          this.bobberPos.z
        );
        if (this.fishTimer <= 0) {
          this.fishPhase = 'waiting';
          this.fishTimer = 2.6 + Math.random() * 2.4;
        }
      }
    }

    if (this.fishPhase === 'caught') {
      this.fishTimer -= dt;
      if (this.fishTimer <= 0) this.fishPhase = 'idle';
    }
    if (this.celebrateTimer > 0) this.celebrateTimer = Math.max(0, this.celebrateTimer - dt);
    if (this.waveTimer > 0) this.waveTimer = Math.max(0, this.waveTimer - dt);
    if (this.coopBoostTimer > 0) this.coopBoostTimer = Math.max(0, this.coopBoostTimer - dt);
    if (this.coopBoostCooldown > 0) this.coopBoostCooldown = Math.max(0, this.coopBoostCooldown - dt);
    if (this.duoPoseTimer > 0) {
      this.duoPoseTimer = Math.max(0, this.duoPoseTimer - dt);
      if (this.duoPoseTimer <= 0) this.duoPose = 'none';
    }
    if (!this.holdingLeaderId) {
      this.lastMoving = isMovingNow;
    }

    const activeDuoPose: HeroDuoPose =
      this.duoPoseTimer > 0
        ? this.duoPose
        : this.holdingLeaderId
          ? 'holding_left'
          : this.holdingFollowerId
            ? 'holding_right'
            : 'none';

    // --- 同步现代航拍旅人位置与骨骼姿态（骑车时严格共用单车 tiltGroup 坐标系）---
    if (this.activity === 'bike') {
      this.heroGroup.rotation.order = 'YXZ';
      this.heroGroup.position.copy(this.position);
      this.heroGroup.rotation.set(this.bikePitch, this.yaw, this.bikeLean);
    } else {
      this.heroGroup.rotation.order = 'XYZ';
      this.heroGroup.position.copy(this.position);
      this.heroGroup.rotation.set(0, this.yaw, 0);
    }

    const animState: HeroAnimState =
      this.activity === 'run'
        ? this.lastMoving
          ? 'run'
          : 'idle'
        : this.activity;

    this.hero.updatePose(animState, dt, {
      elapsed,
      walkPhase: this.walkPhase,
      sprinting,
      celebrating: this.celebrateTimer > 0,
      waving: this.waveTimer > 0,
      duoPose: activeDuoPose,
      oarPhase: this.oarPhase,
      fishBite: this.fishPhase === 'bite',
      pedalAngle: this.pedalAngle,
      steerAngle: this.bikeSteer,
      bikeSpeedRatio: THREE.MathUtils.clamp(this.bikeSpeed / 19.5, 0, 1),
      droneLookPitch: this.droneLookPitch,
    });

    if (this.activity === 'fish') {
      const rodTipX = this.position.x + Math.sin(this.yaw) * 2.15;
      const rodTipY = this.position.y + 1.95;
      const rodTipZ = this.position.z + Math.cos(this.yaw) * 2.15;
      this.linePosArr[0] = rodTipX;
      this.linePosArr[1] = rodTipY;
      this.linePosArr[2] = rodTipZ;
      this.linePosArr[3] = this.bobberMesh.position.x;
      this.linePosArr[4] = this.bobberMesh.position.y + 0.15;
      this.linePosArr[5] = this.bobberMesh.position.z;
      (this.fishingLine.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    // 第三人称平滑跟随
    const dx = this.position.x - this.prevTrackPos.x;
    const dy = this.position.y - this.prevTrackPos.y;
    const dz = this.position.z - this.prevTrackPos.z;
    camera.position.x += dx;
    camera.position.y += dy;
    camera.position.z += dz;
    targetToFollow.set(this.position.x, this.position.y + 1.75, this.position.z);

    return this.tmpWake;
  }

  public getSnapshot(): PlayerSnapshot {
    const px = this.position.x;
    const pz = this.position.z;
    const onIsl = isInsideIsland(px, pz) || Math.hypot(px - 274, pz + 44) < 35;
    const nearSouthDock = Math.hypot(px - DOCK_POS.x, pz - DOCK_POS.z) < 28;
    const nearIslandDock = Math.hypot(px - ISLAND_DOCK_DROP.x, pz - ISLAND_DOCK_DROP.z) < 28;
    const nearDock = nearSouthDock ? 'south' : nearIslandDock ? 'island' : null;
    const nearWater = this.canFishHere();
    const nearBikeObj = this.activity === 'run' ? this.bicycles.findNearestBike(this.position, 5.2) : null;
    const nearBike = Boolean(nearBikeObj);

    let locationName = '龙湖南岸绿道';
    if (this.activity === 'swim' || this.activity === 'row' || this.activity === 'boat_passenger' || this.activity === 'ferry' || this.activity === 'ride_dragon') {
      locationName = '龙湖水域';
    } else if (onIsl) {
      locationName = '生态湖心岛';
    } else if (nearSouthDock) {
      locationName = '南岸游船码头';
    } else if (pz < -52) {
      locationName = '龙湖北岸风景区';
    } else if (Math.abs(pz) < 55 && Math.abs(px) < 100) {
      locationName = '跨湖拱桥';
    }

    const actions: PlayerContextAction[] = [];
    if (this.activity === 'bike') {
      actions.push({ id: 'dismount_bike', keyHint: 'F', label: '下车停好共享单车', highlight: true });
    } else if (this.activity === 'fish') {
      if (this.fishPhase === 'bite') {
        actions.push({ id: 'pull_fish', keyHint: 'Space / F', label: '⚡ 咬钩了！立即提竿！', highlight: true });
      } else {
        actions.push({ id: 'pull_fish', keyHint: 'F', label: '收竿结束钓鱼' });
      }
    } else if (this.activity === 'boat_passenger') {
      actions.push(
        { id: 'boost_coop_boat', keyHint: 'Space', label: `⚡ 与「${this.coopCaptainName}」同心加速`, highlight: true },
        { id: 'disembark', keyHint: 'F', label: '离开好友游船' }
      );
    } else if (this.activity === 'row' || this.activity === 'ferry' || this.activity === 'ride_dragon') {
      actions.push({ id: 'disembark', keyHint: 'F', label: getShoreSignedDistance(px, pz) > -9.0 ? '靠岸下船' : '跳入湖中' });
    } else {
      if (this.holdingLeaderId) {
        actions.push({
          id: 'release_hand',
          keyHint: 'X',
          label: `✋ 松开「${this.holdingLeaderName}」的手`,
          highlight: true,
        });
      }
      if (this.nearestPeer && this.nearestPeer.act === 'row' && this.nearestPeer.dist <= 13.5) {
        actions.push({
          id: 'board_coop_boat',
          keyHint: 'F',
          label: `🦆 登上「${this.nearestPeer.name}」的游船同乘`,
          highlight: true,
        });
      } else if (this.nearestPeer && this.nearestPeer.dist <= 6.8) {
        actions.push({
          id: 'highfive',
          keyHint: 'V',
          label: `🤝 与「${this.nearestPeer.name}」击掌`,
          highlight: true,
        });
        if (!this.holdingLeaderId) {
          actions.push({
            id: 'hold_hand',
            keyHint: 'X',
            label: `🫶 牵手跟跑`,
            highlight: true,
          });
        }
        if (this.activity === 'run') {
          actions.push({
            id: 'duo_pose',
            keyHint: 'Z',
            label: `💞 双人合拍`,
            highlight: true,
          });
        }
      }
      if (this.activity === 'run') {
        const catchable = this.cicadaHunt.getNearestCatchable(this.position, this.yaw);
        if (catchable && (catchable.illuminated || catchable.distance <= 3.8)) {
          actions.push({
            id: 'catch_cicada',
            keyHint: 'F',
            label: catchable.illuminated
              ? `🔦 照到了！捉住【${catchable.tier.name}】`
              : `🪲 发现【${catchable.tier.name}】，按 F 捉住`,
            highlight: true,
          });
        }
      }
      if (nearBike) {
        actions.push({ id: 'mount_bike', keyHint: 'F', label: '骑上共享单车兜风', highlight: true });
      }
      const raftDist = this.boats.getNearestRaftSegmentDistance(px, pz);
      if (raftDist < 24.0) {
        actions.push({ id: 'board_dragon', keyHint: 'F', label: '登上 11 截游龙竹筏', highlight: true });
      } else if (nearDock === 'south') {
        actions.push({
          id: 'wait_dragon',
          keyHint: '候船',
          label: `游龙竹筏正驶来（距码头 ${Math.round(raftDist)}m），靠近按 F 上船`,
        });
      }
      if (Math.hypot(px - this.rowboatPos.x, pz - this.rowboatPos.z) < 12.5) {
        const boatLabel = this.boatKind === 'duck' ? '上船开小黄鸭' : '上船开白天鹅';
        actions.push({ id: 'board_rowboat', keyHint: 'F', label: boatLabel, highlight: true });
      }
      if (nearDock) {
        actions.push({
          id: 'ferry',
          keyHint: 'G',
          label: nearDock === 'south' ? '乘摆渡游船去湖心岛' : '乘摆渡游船回南岸',
          highlight: true,
        });
      }
      if (nearWater) {
        actions.push({ id: 'fish', keyHint: 'F', label: '湖边坐下钓鱼' });
      }
    }

    return {
      playMode: this.playMode,
      activity: this.activity,
      locationName,
      onIsland: onIsl,
      nearDock,
      nearWater,
      nearBike,
      fishPhase: this.fishPhase,
      lastCatch: this.lastCatch,
      totalFishCaught: this.totalFishCaught,
      cicadaCount: this.cicadaHunt.getTotalCaught(),
      flashlightOn: this.cicadaHunt.isFlashlightOn(),
      fireworkStyle: this.fireworkStyle,
      boatKind: this.boatKind,
      showActive: this.fireworks.isShowActive(),
      actions,
      pos: { x: px, y: this.position.y, z: pz },
    };
  }

  public dispose(): void {
    window.removeEventListener('keydown', this.onKeyDownBound);
    window.removeEventListener('keyup', this.onKeyUpBound);
    window.removeEventListener('blur', this.onBlurBound);
  }
}
