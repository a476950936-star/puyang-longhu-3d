import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  DOCK_POS,
  WATER_LEVEL,
  getAllUrbanBuildingSpecs,
  getShoreSignedDistance,
  isInsideIsland,
} from './layout';
import { getGroundHeight, getWalkableHeight, isOnWalkableStructure } from './terrain';
import { toonMat } from './toon';
import type { FireworkStyle, FireworkSystem } from './fireworks';
import type { BoatsAndDragonHandle } from './boats';
import type { AmbientAudioController } from '../core/ambientAudio';

export type PlayerActivity = 'run' | 'swim' | 'row' | 'ferry' | 'ride_dragon' | 'fish';
export type FishPhase = 'idle' | 'waiting' | 'bite' | 'caught';

export interface FishCatchItem {
  name: string;
  rarity: string;
  color: string;
}

export interface PlayerContextAction {
  id: 'fish' | 'board_rowboat' | 'disembark' | 'ferry' | 'board_dragon' | 'pull_fish';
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
  fishPhase: FishPhase;
  lastCatch: FishCatchItem | null;
  totalFishCaught: number;
  fireworkStyle: FireworkStyle;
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
 * 河南濮阳龙湖《塞尔达》Q 版小人 + 跑步/游泳/划船/渡船/登游龙/钓鱼/放烟花完整状态机
 */
export class PlayerController {
  public readonly group = new THREE.Group();
  public readonly heroGroup = new THREE.Group();
  public readonly rowboatGroup = new THREE.Group();
  public readonly ferryGroup = new THREE.Group();

  private playMode = false;
  private activity: PlayerActivity = 'run';
  private fireworkStyle: FireworkStyle = 'dragon';

  // 小人运动学状态
  public readonly position = new THREE.Vector3(78, 1.3, 66);
  private velocityY = 0;
  private grounded = true;
  private yaw = Math.PI; // 默认面朝北(-Z)湖面
  private walkPhase = 0;
  private celebrateTimer = 0;

  // 自动点击寻路目标
  private moveTarget: THREE.Vector3 | null = null;

  // 划船状态
  private readonly rowboatPos = new THREE.Vector3(93, 0.08, 43);
  private rowboatYaw = -0.35;
  private rowboatSpeed = 0;
  private oarPhase = 0;
  private rowSfxCooldown = 0;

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
  private swimWakeStrength = 0;

  // Q 版小人关节与配件引用
  private readonly bodyPivot = new THREE.Group();
  private readonly headPivot = new THREE.Group();
  private readonly armL = new THREE.Group();
  private readonly armR = new THREE.Group();
  private readonly legL = new THREE.Group();
  private readonly legR = new THREE.Group();
  private readonly scarfTail: THREE.Mesh;
  private readonly rodGroup = new THREE.Group();
  private readonly bobberMesh: THREE.Group;
  private readonly fishingLine: THREE.Line;
  private readonly linePosArr = new Float32Array(6);

  private readonly oarL: THREE.Group;
  private readonly oarR: THREE.Group;

  // 复用临时向量（零每帧分配）
  private readonly prevTrackPos = new THREE.Vector3();
  private readonly camFwd = new THREE.Vector3();
  private readonly camRight = new THREE.Vector3();
  private readonly moveDir = new THREE.Vector3();
  private readonly tmpVec = new THREE.Vector3();
  private readonly tmpWake = new THREE.Vector4(0, 0, 0, 0);
  private readonly buildingSpecs = getAllUrbanBuildingSpecs();
  private audioRef: AmbientAudioController | null = null;

  private readonly onKeyDownBound: (e: KeyboardEvent) => void;
  private readonly onKeyUpBound: (e: KeyboardEvent) => void;
  private readonly onBlurBound: () => void;

  constructor(
    private readonly fireworks: FireworkSystem,
    private readonly boats: BoatsAndDragonHandle
  ) {
    this.heroGroup.visible = false;
    this.group.add(this.heroGroup);

    // --- 1. 拼装 Q 版海拉鲁小人（snow: false，Layer 0 享柔和描边）---
    const skinMat = toonMat({ color: '#ffdfc0', rim: 0.55, roofMask: false, snow: false });
    const hairMat = toonMat({ color: '#d89b44', rim: 0.7, roofMask: false, snow: false });
    const tunicMat = toonMat({ color: '#2b86d4', rim: 0.9, roofMask: false, snow: false });
    const pantsMat = toonMat({ color: '#f0e7d4', rim: 0.5, roofMask: false, snow: false });
    const bootMat = toonMat({ color: '#7a4b2c', rim: 0.5, roofMask: false, snow: false });
    const scarfMat = toonMat({ color: '#e65442', rim: 0.85, roofMask: false, snow: false });
    const hatMat = toonMat({ color: '#42a858', rim: 0.9, roofMask: false, snow: false });
    const eyeMat = toonMat({ color: '#1b2434', rim: 0.1, roofMask: false, snow: false });
    const blushMat = toonMat({ color: '#ff9696', rim: 0.1, roofMask: false, snow: false });

    this.bodyPivot.position.y = 0.0;
    this.heroGroup.add(this.bodyPivot);

    // 躯干
    const torso = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.72, 0.42, 2, 0.16), tunicMat);
    torso.position.y = 1.02;
    torso.castShadow = true;
    this.bodyPivot.add(torso);

    const belt = new THREE.Mesh(new RoundedBoxGeometry(0.66, 0.12, 0.45, 1, 0.04), bootMat);
    belt.position.y = 0.76;
    this.bodyPivot.add(belt);

    // 红色飘带围巾
    const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.08, 8, 18), scarfMat);
    scarfRing.rotation.x = Math.PI * 0.5;
    scarfRing.position.y = 1.38;
    this.bodyPivot.add(scarfRing);

    this.scarfTail = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.48, 0.08, 1, 0.03), scarfMat);
    this.scarfTail.position.set(0.08, 1.24, -0.26);
    this.scarfTail.rotation.x = 0.45;
    this.bodyPivot.add(this.scarfTail);

    // 头部与海拉鲁小绿帽
    this.headPivot.position.y = 1.48;
    this.bodyPivot.add(this.headPivot);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 14), skinMat);
    head.position.y = 0.28;
    head.castShadow = true;
    this.headPivot.add(head);

    const hairBangs = new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.22, 0.48, 2, 0.1), hairMat);
    hairBangs.position.set(0, 0.44, 0.04);
    this.headPivot.add(hairBangs);

    const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.65, 12), hatMat);
    hatCone.position.set(0, 0.68, -0.14);
    hatCone.rotation.x = -0.38;
    hatCone.castShadow = true;
    this.headPivot.add(hatCone);

    for (const sx of [-0.12, 0.12]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), eyeMat);
      eye.position.set(sx, 0.27, 0.33);
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), blushMat);
      cheek.scale.set(1.2, 0.65, 0.4);
      cheek.position.set(sx * 1.65, 0.2, 0.3);
      this.headPivot.add(eye, cheek);
    }

    // 手臂
    const armGeo = new RoundedBoxGeometry(0.18, 0.56, 0.18, 2, 0.07);
    armGeo.translate(0, -0.24, 0);
    const armMeshL = new THREE.Mesh(armGeo, tunicMat);
    const armMeshR = new THREE.Mesh(armGeo, tunicMat);
    armMeshL.castShadow = true;
    armMeshR.castShadow = true;
    this.armL.position.set(-0.4, 1.32, 0);
    this.armR.position.set(0.4, 1.32, 0);
    this.armL.add(armMeshL);
    this.armR.add(armMeshR);
    this.bodyPivot.add(this.armL, this.armR);

    // 腿脚
    const legGeo = new RoundedBoxGeometry(0.22, 0.44, 0.22, 2, 0.07);
    legGeo.translate(0, -0.22, 0);
    const bootGeo = new RoundedBoxGeometry(0.24, 0.22, 0.32, 2, 0.07);
    bootGeo.translate(0, -0.5, 0.05);
    this.legL.position.set(-0.16, 0.64, 0);
    this.legR.position.set(0.16, 0.64, 0);
    this.legL.add(new THREE.Mesh(legGeo, pantsMat), new THREE.Mesh(bootGeo, bootMat));
    this.legR.add(new THREE.Mesh(legGeo, pantsMat), new THREE.Mesh(bootGeo, bootMat));
    this.bodyPivot.add(this.legL, this.legR);

    // 手持竹钓竿 + 浮标 + 钓线
    const rodPole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.045, 2.5, 6), toonMat({ color: '#c49648', snow: false, roofMask: false }));
    rodPole.rotation.x = Math.PI * 0.36;
    rodPole.position.set(0, 0.32, 0.98);
    this.rodGroup.add(rodPole);
    this.rodGroup.position.set(0, -0.45, 0.08);
    this.rodGroup.visible = false;
    this.armR.add(this.rodGroup);

    this.bobberMesh = new THREE.Group();
    const bobTop = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), scarfMat);
    bobTop.position.y = 0.08;
    const bobBot = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), pantsMat);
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

    // --- 2. 玩家自由卡通划船（Rowboat）---
    const woodMat = toonMat({ color: '#b47844', rim: 0.75, roofMask: false });
    const trimBlueMat = toonMat({ color: '#3b82b8', rim: 0.85, roofMask: false });
    const hull = new THREE.Mesh(new RoundedBoxGeometry(2.05, 0.66, 4.6, 2, 0.28), woodMat);
    hull.position.set(0, 0.32, 0);
    hull.castShadow = true;
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.05, 1.5, 8), woodMat);
    bow.rotation.x = Math.PI * 0.5;
    bow.scale.set(1, 1, 0.55);
    bow.position.set(0, 0.36, 2.8);
    const rimStrip = new THREE.Mesh(new RoundedBoxGeometry(2.12, 0.14, 4.4, 1, 0.05), trimBlueMat);
    rimStrip.position.set(0, 0.62, 0);
    const bench = new THREE.Mesh(new RoundedBoxGeometry(1.72, 0.14, 0.65, 1, 0.05), woodMat);
    bench.position.set(0, 0.58, -0.2);
    const bowLamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 8, 8),
      toonMat({ color: '#fff3c4', emissive: '#ffbf58', emissiveIntensity: 1.4, snow: false, roofMask: false })
    );
    bowLamp.position.set(0, 0.8, 3.25);

    this.oarL = this.createOar(-1, woodMat, trimBlueMat);
    this.oarR = this.createOar(1, woodMat, trimBlueMat);
    this.rowboatGroup.add(hull, bow, rimStrip, bench, bowLamp, this.oarL, this.oarR);
    this.rowboatGroup.position.copy(this.rowboatPos);
    this.rowboatGroup.rotation.y = this.rowboatYaw;
    this.group.add(this.rowboatGroup);

    // --- 3. 南岸码头 <-> 湖心岛自动摆渡游船（Ferry）---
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
    this.syncFerryPose();
    this.group.add(this.ferryGroup);

    // 键盘监听（仅在游玩模式生效）
    this.onKeyDownBound = (e: KeyboardEvent) => {
      if (!this.playMode) return;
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
      } else if (code === 'KeyG') {
        this.triggerFerry();
      } else if (code === 'KeyE') {
        this.triggerFirework();
      } else if (code === 'KeyR') {
        this.triggerFireworkShow();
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

  private createOar(side: -1 | 1, woodMat: THREE.Material, bladeMat: THREE.Material): THREE.Group {
    const g = new THREE.Group();
    g.position.set(side * 1.04, 0.72, 0.25);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.2, 6), woodMat);
    shaft.rotation.z = side * Math.PI * 0.36;
    shaft.position.set(side * 0.85, -0.32, 0);
    const blade = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.58, 0.28, 1, 0.03), bladeMat);
    blade.rotation.z = side * Math.PI * 0.36;
    blade.position.set(side * 1.65, -0.68, 0);
    g.add(shaft, blade);
    return g;
  }

  public bindAudio(audio: AmbientAudioController): void {
    this.audioRef = audio;
  }

  public isPlayMode(): boolean {
    return this.playMode;
  }

  public setPlayMode(enabled: boolean): void {
    if (this.playMode === enabled) return;
    this.playMode = enabled;
    this.heroGroup.visible = enabled;
    this.keys.clear();
    this.joyX = 0;
    this.joyY = 0;
    this.moveTarget = null;
    if (!enabled) {
      this.fishPhase = 'idle';
      this.bobberMesh.visible = false;
      this.fishingLine.visible = false;
      this.rodGroup.visible = false;
      this.swimWakeStrength = 0;
      if (this.activity === 'fish') this.activity = 'run';
    } else {
      if (this.activity === 'run') {
        const y = getWalkableHeight(this.position.x, this.position.z);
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
    if (!this.playMode) return;
    if (this.activity === 'fish') this.stopFishing();
    if (this.activity === 'run' || this.activity === 'swim') {
      this.moveTarget = point.clone();
    }
  }

  public teleportTo(place: 'dock' | 'island' | 'plaza'): void {
    this.activity = 'run';
    this.fishPhase = 'idle';
    this.bobberMesh.visible = false;
    this.fishingLine.visible = false;
    this.rodGroup.visible = false;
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
      this.position.set(78, getGroundHeight(78, 66), 66);
      this.yaw = Math.PI;
    }
    this.heroGroup.position.copy(this.position);
  }

  public recallRowboat(): void {
    if (this.activity === 'row') return;
    if (isInsideIsland(this.position.x, this.position.z) || this.position.x > 220) {
      this.rowboatPos.set(238, 0.08, -44);
      this.rowboatYaw = -Math.PI * 0.5;
    } else {
      this.rowboatPos.set(93, 0.08, 43);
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
    if (this.activity === 'fish') {
      this.pullFishingRod();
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
    if (!this.playMode) return;
    if (this.activity === 'fish') {
      this.pullFishingRod();
      return;
    }
    if (this.activity === 'row' || this.activity === 'ride_dragon' || this.activity === 'ferry') {
      this.disembarkBoat();
      return;
    }
    // 陆地/游泳状态优先级：靠近游龙 -> 靠近划船 -> 靠水钓鱼
    const dragonPos = new THREE.Vector3();
    this.boats.getDragonRaftRiderPose(dragonPos);
    if (Math.hypot(this.position.x - dragonPos.x, this.position.z - dragonPos.z) < 14.5) {
      this.activity = 'ride_dragon';
      this.moveTarget = null;
      this.audioRef?.playSplash();
      return;
    }

    if (Math.hypot(this.position.x - this.rowboatPos.x, this.position.z - this.rowboatPos.z) < 12.5) {
      this.activity = 'row';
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
    if (!this.playMode) return;
    if (this.activity === 'ferry') {
      this.disembarkBoat();
      return;
    }
    const nearSouth = Math.hypot(this.position.x - DOCK_POS.x, this.position.z - DOCK_POS.z) < 28;
    const nearIsland = Math.hypot(this.position.x - ISLAND_DOCK_DROP.x, this.position.z - ISLAND_DOCK_DROP.z) < 28;
    if (!nearSouth && !nearIsland) return;

    this.stopFishing();
    this.moveTarget = null;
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
          this.position.x + Math.sin(this.yaw) * 6.0,
          Math.max(WATER_LEVEL + 0.5, this.position.y + 0.8),
          this.position.z + Math.cos(this.yaw) * 6.0
        );
    this.fireworks.launch(launchPos, s, this.audioRef ?? undefined);
    this.celebrateTimer = 1.1;
  }

  public triggerFireworkShow(): void {
    const onIsl = isInsideIsland(this.position.x, this.position.z) || Math.hypot(this.position.x - 274, this.position.z + 44) < 35;
    const launchPos = onIsl
      ? ISLAND_PLAZA_FIREWORK.clone()
      : new THREE.Vector3(
          this.position.x + Math.sin(this.yaw) * 8.0,
          Math.max(WATER_LEVEL + 0.5, this.position.y + 0.8),
          this.position.z + Math.cos(this.yaw) * 8.0
        );
    this.fireworks.startShow(launchPos, this.audioRef ?? undefined);
    this.celebrateTimer = 1.6;
  }

  private disembarkBoat(): void {
    if (this.activity === 'row') {
      const sd = getShoreSignedDistance(this.rowboatPos.x, this.rowboatPos.z);
      if (sd > -9.0) {
        // 寻找 8 方向上最近的陆地安全站立点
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
          this.position.set(bestX, getWalkableHeight(bestX, bestZ), bestZ);
          this.activity = 'run';
          this.grounded = true;
          this.velocityY = 0;
          return;
        }
      }
      // 深水区则跳入水中游泳
      this.position.set(this.rowboatPos.x + 2.2, WATER_LEVEL - 0.55, this.rowboatPos.z);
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
        this.position.set(this.ferryGroup.position.x, WATER_LEVEL - 0.55, this.ferryGroup.position.z + 2.5);
        this.activity = 'swim';
        this.audioRef?.playSplash();
      }
      this.grounded = true;
      return;
    }

    if (this.activity === 'ride_dragon') {
      this.position.set(this.position.x, WATER_LEVEL - 0.55, this.position.z + 2.6);
      this.activity = 'swim';
      this.audioRef?.playSplash();
    }
  }

  private canFishHere(): boolean {
    if (this.activity !== 'run') return false;
    // 在桥梁高拱顶（y > 3.0）上不钓鱼，岸边/草坡/码头均可
    if (this.position.y > 2.6) return false;
    const sd = getShoreSignedDistance(this.position.x, this.position.z);
    if (sd >= -1.2 && sd <= 8.5) return true;
    const nearSouthDock = Math.hypot(this.position.x - DOCK_POS.x, this.position.z - DOCK_POS.z) < 16;
    const nearIslandDock = Math.hypot(this.position.x - ISLAND_DOCK_DROP.x, this.position.z - ISLAND_DOCK_DROP.z) < 12;
    return nearSouthDock || nearIslandDock;
  }

  private startFishing(): void {
    // 依据岸线有符号距离梯度自动面向水面
    const px = this.position.x;
    const pz = this.position.z;
    const gx = getShoreSignedDistance(px + 1, pz) - getShoreSignedDistance(px - 1, pz);
    const gz = getShoreSignedDistance(px, pz + 1) - getShoreSignedDistance(px, pz - 1);
    if (Math.hypot(gx, gz) > 0.05) {
      // 负梯度方向指向水深处
      this.yaw = Math.atan2(-gx, -gz);
    }
    this.activity = 'fish';
    this.fishPhase = 'waiting';
    this.fishTimer = 2.4 + Math.random() * 2.6;
    this.bobberPos.set(px + Math.sin(this.yaw) * 6.0, WATER_LEVEL + 0.02, pz + Math.cos(this.yaw) * 6.0);
    this.bobberMesh.position.copy(this.bobberPos);
    this.bobberMesh.visible = true;
    this.fishingLine.visible = true;
    this.rodGroup.visible = true;
    this.audioRef?.playSplash();
  }

  private stopFishing(): void {
    this.fishPhase = 'idle';
    this.bobberMesh.visible = false;
    this.fishingLine.visible = false;
    this.rodGroup.visible = false;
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
      this.bobberMesh.visible = false;
      this.fishingLine.visible = false;
      this.rodGroup.visible = false;
      this.activity = 'run';
    } else {
      // 提前收竿取消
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
    for (let i = 0; i < this.buildingSpecs.length; i++) {
      const b = this.buildingSpecs[i];
      const hw = b.w * 0.52 + 0.65;
      const hd = b.d * 0.52 + 0.65;
      const dx = rx - b.x;
      const dz = rz - b.z;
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
    targetToFollow: THREE.Vector3
  ): THREE.Vector4 {
    this.tmpWake.set(0, 0, 0, 0);

    // 自由更新摆渡船动画（即便是观赏/非搭乘时也在起点静静微晃）
    if (this.activity !== 'ferry') {
      this.ferryGroup.position.y = WATER_LEVEL + 0.06 + Math.sin(elapsed * 1.9) * 0.04;
    }

    if (!this.playMode) {
      return this.tmpWake;
    }

    this.prevTrackPos.copy(this.position);

    // 计算相对相机水平方向的输入向量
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
    inForward -= this.joyY; // 摇杆向上为 negative Y
    const sprinting = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

    // --- 状态机更新 ---
    if (this.activity === 'run' || this.activity === 'swim') {
      this.moveDir.set(0, 0, 0);
      if (Math.abs(inForward) > 0.05 || Math.abs(inRight) > 0.05) {
        this.moveDir.addScaledVector(this.camFwd, inForward).addScaledVector(this.camRight, inRight);
      } else if (this.moveTarget) {
        const dx = this.moveTarget.x - this.position.x;
        const dz = this.moveTarget.z - this.position.z;
        if (Math.hypot(dx, dz) > 0.9) {
          this.moveDir.set(dx, 0, dz);
        } else {
          this.moveTarget = null;
        }
      }

      const moving = this.moveDir.lengthSq() > 0.001;
      if (moving) {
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
              : 5.4
            : sprinting
              ? 13.5
              : 7.4;

        const next = this.resolveBuildingCollision(
          this.position.x + this.moveDir.x * speed * dt,
          this.position.z + this.moveDir.z * speed * dt
        );
        this.position.x = next.x;
        this.position.z = next.z;
        this.walkPhase += dt * (sprinting ? 14 : 9.5);
      }

      const walkY = getWalkableHeight(this.position.x, this.position.z);
      const onStructure = isOnWalkableStructure(this.position.x, this.position.z);

      if (this.activity === 'run') {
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
        // 入水判定（非桥梁/码头且脚下水深足够深）
        if (!onStructure && walkY < -0.35 && this.position.y <= WATER_LEVEL - 0.28) {
          this.activity = 'swim';
          this.grounded = false;
          this.velocityY = 0;
          this.position.y = WATER_LEVEL - 0.55;
          this.audioRef?.playSplash();
        }
      } else {
        // 游泳状态
        this.position.y = WATER_LEVEL - 0.58 + Math.sin(elapsed * 4.0) * 0.04;
        if (moving) {
          this.swimWakeStrength = Math.min(1, this.swimWakeStrength + dt * 4);
          this.tmpWake.set(
            this.position.x + Math.sin(this.yaw) * 0.8,
            this.position.z + Math.cos(this.yaw) * 0.8,
            Math.sin(this.yaw),
            Math.cos(this.yaw)
          );
        }
        // 游回浅滩或踏上码头台阶时自动起身
        if (walkY > 0.25) {
          this.activity = 'run';
          this.position.y = walkY;
          this.grounded = true;
          this.audioRef?.playSplash();
        }
      }
    } else if (this.activity === 'row') {
      // 玩家划船物理与转向
      const turnInput = -inRight;
      this.rowboatYaw += turnInput * 1.9 * dt;
      if (Math.abs(inForward) > 0.05) {
        const accel = inForward * (sprinting ? 14.5 : 10.2);
        this.rowboatSpeed = THREE.MathUtils.lerp(this.rowboatSpeed, accel, Math.min(1, dt * 3.0));
        this.oarPhase += dt * (inForward > 0 ? 7.5 : -6.0);
        this.rowSfxCooldown -= dt;
        if (this.rowSfxCooldown <= 0) {
          this.rowSfxCooldown = 0.72;
          this.audioRef?.playRowStroke();
        }
      } else {
        this.rowboatSpeed *= Math.exp(-2.8 * dt);
      }

      const fwdX = Math.sin(this.rowboatYaw);
      const fwdZ = Math.cos(this.rowboatYaw);
      const candX = this.rowboatPos.x + fwdX * this.rowboatSpeed * dt;
      const candZ = this.rowboatPos.z + fwdZ * this.rowboatSpeed * dt;

      // 保持在可航行水域（sd <= -1.2）
      if (getShoreSignedDistance(candX, candZ) <= -1.2) {
        this.rowboatPos.x = candX;
        this.rowboatPos.z = candZ;
      } else {
        this.rowboatSpeed *= 0.2;
      }

      this.rowboatGroup.position.set(this.rowboatPos.x, WATER_LEVEL + 0.08 + Math.sin(elapsed * 2.2) * 0.04, this.rowboatPos.z);
      this.rowboatGroup.rotation.y = this.rowboatYaw;
      this.oarL.rotation.x = Math.sin(this.oarPhase) * 0.48;
      this.oarR.rotation.x = Math.sin(this.oarPhase) * 0.48;

      this.position.set(this.rowboatPos.x, WATER_LEVEL + 0.56, this.rowboatPos.z);
      this.yaw = this.rowboatYaw;

      if (Math.abs(this.rowboatSpeed) > 0.6) {
        this.tmpWake.set(this.rowboatPos.x + fwdX * 2.7, this.rowboatPos.z + fwdZ * 2.7, fwdX, fwdZ);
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
      const rYaw = this.boats.getDragonRaftRiderPose(this.tmpVec);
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
        // 咬钩剧烈下沉抖动
        this.bobberMesh.position.set(
          this.bobberPos.x + Math.sin(elapsed * 28) * 0.08,
          WATER_LEVEL - 0.16 + Math.sin(elapsed * 24) * 0.07,
          this.bobberPos.z
        );
        if (this.fishTimer <= 0) {
          // 错过提竿重新抛竿等待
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

    // --- 更新 Q 版小人姿态动画 ---
    this.heroGroup.position.copy(this.position);
    this.heroGroup.rotation.y = this.yaw;

    if (this.activity === 'swim') {
      this.bodyPivot.rotation.set(Math.PI * 0.38, 0, 0);
      this.bodyPivot.position.y = 0.45;
      this.headPivot.rotation.x = -Math.PI * 0.25;
      this.armL.rotation.x = -Math.PI * 0.5 + Math.sin(elapsed * 7.5) * 0.7;
      this.armR.rotation.x = -Math.PI * 0.5 - Math.sin(elapsed * 7.5) * 0.7;
      this.legL.rotation.x = Math.sin(elapsed * 8.0) * 0.45;
      this.legR.rotation.x = -Math.sin(elapsed * 8.0) * 0.45;
    } else if (this.activity === 'row' || this.activity === 'ferry' || this.activity === 'ride_dragon') {
      this.bodyPivot.rotation.set(0, 0, 0);
      this.bodyPivot.position.y = -0.18;
      this.headPivot.rotation.x = 0;
      const rowOsc = this.activity === 'row' ? Math.sin(this.oarPhase) * 0.32 : 0;
      this.armL.rotation.x = -0.55 + rowOsc;
      this.armR.rotation.x = -0.55 + rowOsc;
      this.legL.rotation.x = -Math.PI * 0.45;
      this.legR.rotation.x = -Math.PI * 0.45;
    } else if (this.activity === 'fish') {
      this.bodyPivot.rotation.set(0, 0, 0);
      this.bodyPivot.position.y = -0.22;
      this.headPivot.rotation.x = this.fishPhase === 'bite' ? -0.18 : 0.1;
      this.armL.rotation.x = -0.2;
      this.armR.rotation.x = this.fishPhase === 'bite' ? -0.95 + Math.sin(elapsed * 18) * 0.15 : -0.68;
      this.legL.rotation.x = -Math.PI * 0.45;
      this.legR.rotation.x = -Math.PI * 0.45;

      // 更新钓竿尖端到浮标的连线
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
    } else {
      // 陆地站立/奔跑/欢呼
      this.bodyPivot.rotation.set(0, 0, 0);
      this.headPivot.rotation.x = this.celebrateTimer > 0 ? -0.35 : 0;
      const isRunMoving = this.keys.size > 0 || Math.hypot(this.joyX, this.joyY) > 0.1 || this.moveTarget !== null;
      const swing = isRunMoving ? Math.sin(this.walkPhase) * 0.72 : 0;
      this.bodyPivot.position.y = isRunMoving ? Math.abs(Math.sin(this.walkPhase)) * 0.09 : Math.sin(elapsed * 2.2) * 0.025;
      this.legL.rotation.x = swing;
      this.legR.rotation.x = -swing;
      if (this.celebrateTimer > 0) {
        this.armL.rotation.x = -2.4 + Math.sin(elapsed * 10) * 0.25;
        this.armR.rotation.x = -2.4 - Math.sin(elapsed * 10) * 0.25;
      } else {
        this.armL.rotation.x = -swing * 0.85;
        this.armR.rotation.x = swing * 0.85;
      }
    }
    this.scarfTail.rotation.x = 0.4 + Math.sin(elapsed * 5.2) * 0.18 + (this.keys.size > 0 ? 0.35 : 0);

    // --- 相机第三人称平滑跟随（仅将本帧玩家位移量叠加给相机与 OrbitControls target，保留 360° 自由拖转）---
    const dx = this.position.x - this.prevTrackPos.x;
    const dy = this.position.y - this.prevTrackPos.y;
    const dz = this.position.z - this.prevTrackPos.z;
    camera.position.x += dx;
    camera.position.y += dy;
    camera.position.z += dz;
    targetToFollow.set(this.position.x, this.position.y + 1.85, this.position.z);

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

    let locationName = '龙湖南岸绿道';
    if (this.activity === 'swim' || this.activity === 'row' || this.activity === 'ferry' || this.activity === 'ride_dragon') {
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
    if (this.activity === 'fish') {
      if (this.fishPhase === 'bite') {
        actions.push({ id: 'pull_fish', keyHint: 'Space / F', label: '⚡ 咬钩了！立即提竿！', highlight: true });
      } else {
        actions.push({ id: 'pull_fish', keyHint: 'F', label: '收竿结束钓鱼' });
      }
    } else if (this.activity === 'row' || this.activity === 'ferry' || this.activity === 'ride_dragon') {
      actions.push({ id: 'disembark', keyHint: 'F', label: getShoreSignedDistance(px, pz) > -9.0 ? '靠岸下船' : '跳入湖中' });
    } else {
      const dragonPos = new THREE.Vector3();
      this.boats.getDragonRaftRiderPose(dragonPos);
      if (Math.hypot(px - dragonPos.x, pz - dragonPos.z) < 14.5) {
        actions.push({ id: 'board_dragon', keyHint: 'F', label: '登上游龙竹筏', highlight: true });
      }
      if (Math.hypot(px - this.rowboatPos.x, pz - this.rowboatPos.z) < 12.5) {
        actions.push({ id: 'board_rowboat', keyHint: 'F', label: '上船自己划桨', highlight: true });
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
      fishPhase: this.fishPhase,
      lastCatch: this.lastCatch,
      totalFishCaught: this.totalFishCaught,
      fireworkStyle: this.fireworkStyle,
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
