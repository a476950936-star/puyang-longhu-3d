import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  BIKE_BB_POS,
  BIKE_CRANK_RADIUS,
  BIKE_GRIP_IN_STEER,
  BIKE_HEAD_POS,
  BIKE_SADDLE_POS,
} from './bicycles';
import { toonMat } from './toon';

export type HeroAnimState =
  | 'idle'
  | 'run'
  | 'swim'
  | 'bike'
  | 'drone'
  | 'row'
  | 'ferry'
  | 'ride_dragon'
  | 'fish';

export interface HeroPalette {
  yoke: string;
  cap: string;
  accent: string;
  shoeTrim: string;
}

export interface HeroPoseParams {
  elapsed: number;
  walkPhase: number;
  sprinting: boolean;
  celebrating: boolean;
  waving?: boolean;
  oarPhase: number;
  fishBite: boolean;
  pedalAngle: number;
  steerAngle: number;
  bikeSpeedRatio: number;
  droneLookPitch: number;
}

/**
 * 现代城市航拍旅人主角（圆润细腻卡通人体 + 棒球帽/深色短发 + 夹克卫衣 + 双肩包 + 手持无人机遥控器）
 * 严禁使用积木方块拼凑与任何绿色帽子
 */
export class HeroCharacter {
  public readonly root = new THREE.Group();
  public readonly bodyPivot = new THREE.Group();
  public readonly headPivot = new THREE.Group();
  public readonly armL = new THREE.Group();
  public readonly armR = new THREE.Group();
  public readonly forearmL = new THREE.Group();
  public readonly forearmR = new THREE.Group();
  public readonly legL = new THREE.Group();
  public readonly legR = new THREE.Group();
  public readonly shinL = new THREE.Group();
  public readonly shinR = new THREE.Group();
  public readonly rodGroup = new THREE.Group();
  public readonly controllerGroup = new THREE.Group();
  private readonly controllerChestGroup = new THREE.Group();
  private readonly yokeBlueMat: THREE.MeshStandardMaterial;
  private readonly capNavyMat: THREE.MeshStandardMaterial;
  private readonly accentCoralMat: THREE.MeshStandardMaterial;
  private readonly shoeTrimMat: THREE.MeshStandardMaterial;

  constructor(palette?: HeroPalette) {
    const skinMat = toonMat({ color: '#ffdfc4', rim: 0.48, roofMask: false, snow: false });
    const hairMat = toonMat({ color: '#262a34', rim: 0.45, roofMask: false, snow: false });
    const capCreamMat = toonMat({ color: '#f4f1e8', rim: 0.65, roofMask: false, snow: false });
    const capNavyMat = toonMat({ color: palette?.cap ?? '#26436e', rim: 0.72, roofMask: false, snow: false });
    const jacketMat = toonMat({ color: '#f4f3ef', rim: 0.72, roofMask: false, snow: false });
    const yokeBlueMat = toonMat({ color: palette?.yoke ?? '#457db8', rim: 0.78, roofMask: false, snow: false });
    const accentCoralMat = toonMat({ color: palette?.accent ?? '#eb6e4b', rim: 0.75, roofMask: false, snow: false });
    const pantsMat = toonMat({ color: '#37475e', rim: 0.55, roofMask: false, snow: false });
    const shoeMat = toonMat({ color: '#f7f8fa', rim: 0.60, roofMask: false, snow: false });
    const shoeTrimMat = toonMat({ color: palette?.shoeTrim ?? '#3b6cb5', rim: 0.55, roofMask: false, snow: false });
    this.capNavyMat = capNavyMat;
    this.yokeBlueMat = yokeBlueMat;
    this.accentCoralMat = accentCoralMat;
    this.shoeTrimMat = shoeTrimMat;
    const packMat = toonMat({ color: '#2b3648', rim: 0.65, roofMask: false, snow: false });
    const packTanMat = toonMat({ color: '#c48954', rim: 0.60, roofMask: false, snow: false });
    const eyeMat = toonMat({ color: '#1a202c', rim: 0.0, roofMask: false, snow: false });
    const whiteMat = toonMat({ color: '#ffffff', rim: 0.0, roofMask: false, snow: false });
    const blushMat = toonMat({ color: '#ff9e9e', rim: 0.0, roofMask: false, snow: false });
    const ctrlBodyMat = toonMat({ color: '#262d3a', rim: 0.5, roofMask: false, snow: false });
    const ctrlScreenMat = toonMat({
      color: '#5ce1ff',
      emissive: '#38c8f5',
      emissiveIntensity: 0.9,
      rim: 0.2,
      roofMask: false,
      snow: false,
    });

    this.root.add(this.bodyPivot);

    // 1. 圆润流线型休闲夹克躯干（LatheGeometry 细腻腰肩过渡）
    const torsoProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.24, 0.02),
      new THREE.Vector2(0.27, 0.22),
      new THREE.Vector2(0.25, 0.42),
      new THREE.Vector2(0.28, 0.64),
      new THREE.Vector2(0.21, 0.78),
      new THREE.Vector2(0.11, 0.83),
      new THREE.Vector2(0.0, 0.83),
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoProfile, 20);
    torsoGeo.scale(1.06, 1.0, 0.76);
    const torso = new THREE.Mesh(torsoGeo, jacketMat);
    torso.position.y = 0.68;
    torso.castShadow = true;
    this.bodyPivot.add(torso);

    // 夹克肩部藏蓝拼色 + 领口连帽 + 前拉链装饰
    const yokeGeo = new THREE.SphereGeometry(0.295, 20, 14, 0, Math.PI * 2, 0.12, Math.PI * 0.42);
    yokeGeo.scale(1.04, 0.82, 0.76);
    const yoke = new THREE.Mesh(yokeGeo, yokeBlueMat);
    yoke.position.y = 1.25;
    yoke.castShadow = true;
    this.bodyPivot.add(yoke);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.052, 10, 20), yokeBlueMat);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(0, 1.46, 0.01);
    this.bodyPivot.add(collar);

    const hoodBack = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), yokeBlueMat);
    hoodBack.scale.set(1.15, 0.65, 0.72);
    hoodBack.position.set(0, 1.42, -0.17);
    this.bodyPivot.add(hoodBack);

    const zipper = new THREE.Mesh(new RoundedBoxGeometry(0.045, 0.56, 0.04, 1, 0.015), accentCoralMat);
    zipper.position.set(0, 1.06, 0.215);
    this.bodyPivot.add(zipper);

    // 2. 双肩背包（藏灰主包 + 浅棕皮质包底 + 前袋 + 双肩带）
    const backpack = new THREE.Group();
    backpack.position.set(0, 1.08, -0.25);
    const packMain = new THREE.Mesh(new RoundedBoxGeometry(0.38, 0.46, 0.2, 3, 0.075), packMat);
    packMain.castShadow = true;
    const packBase = new THREE.Mesh(new RoundedBoxGeometry(0.37, 0.12, 0.195, 2, 0.04), packTanMat);
    packBase.position.y = -0.18;
    const packPocket = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.2, 0.08, 2, 0.035), packMat);
    packPocket.position.set(0, -0.07, -0.1);
    backpack.add(packMain, packBase, packPocket);

    for (const sx of [-0.14, 0.14]) {
      const strap = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.46, 0.04, 1, 0.015), packMat);
      strap.position.set(sx, 0.06, 0.34);
      strap.rotation.x = 0.12;
      backpack.add(strap);
    }
    this.bodyPivot.add(backpack);

    // 3. 头部（细腻圆润脸庞 + 深咖短发 + 米白/藏蓝棒球帽，绝无绿色帽子）
    this.headPivot.position.set(0, 1.50, 0.01);
    this.bodyPivot.add(this.headPivot);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.14, 12), skinMat);
    neck.position.y = 0.02;
    this.headPivot.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 20), skinMat);
    head.scale.set(1.0, 1.04, 0.96);
    head.position.y = 0.25;
    head.castShadow = true;
    this.headPivot.add(head);

    // 双耳与小巧鼻尖
    for (const sx of [-0.27, 0.27]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), skinMat);
      ear.scale.set(0.55, 0.85, 0.7);
      ear.position.set(sx, 0.23, -0.01);
      this.headPivot.add(ear);
    }
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), skinMat);
    nose.position.set(0, 0.22, 0.275);
    this.headPivot.add(nose);

    // 眼睛、高光、眉毛与腮红
    for (const sx of [-0.095, 0.095]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), eyeMat);
      eye.scale.set(0.9, 1.15, 0.65);
      eye.position.set(sx, 0.25, 0.25);

      const glint = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 8), whiteMat);
      glint.position.set(sx + 0.012, 0.264, 0.268);

      const brow = new THREE.Mesh(new RoundedBoxGeometry(0.078, 0.018, 0.02, 1, 0.008), hairMat);
      brow.position.set(sx, 0.315, 0.245);
      brow.rotation.z = sx < 0 ? 0.08 : -0.08;

      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), blushMat);
      cheek.scale.set(1.25, 0.58, 0.38);
      cheek.position.set(sx * 1.68, 0.185, 0.23);

      this.headPivot.add(eye, glint, brow, cheek);
    }

    // 清爽深色短发（后脑勺 + 鬓角 + 层次刘海）
    const backHair = new THREE.Mesh(new THREE.SphereGeometry(0.292, 20, 16, 0, Math.PI * 2, 0.25, Math.PI * 0.58), hairMat);
    backHair.position.set(0, 0.26, -0.02);
    backHair.rotation.x = -0.18;
    this.headPivot.add(backHair);

    for (const [bx, by, bz, rz] of [
      [-0.12, 0.37, 0.20, 0.34],
      [0.0, 0.39, 0.215, 0.06],
      [0.12, 0.37, 0.20, -0.34],
    ] as Array<[number, number, number, number]>) {
      const lock = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.14, 8), hairMat);
      lock.position.set(bx, by, bz);
      lock.rotation.set(Math.PI * 0.78, 0, rz);
      this.headPivot.add(lock);
    }

    // 时尚米白 + 藏青拼色棒球帽（绝非绿帽）
    const capGroup = new THREE.Group();
    capGroup.position.set(0, 0.345, -0.01);
    capGroup.rotation.x = -0.1;

    const capDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.296, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.52),
      capCreamMat
    );
    capDome.scale.set(1.02, 0.9, 1.04);
    capDome.castShadow = true;

    const capFrontPanel = new THREE.Mesh(
      new THREE.SphereGeometry(0.299, 18, 12, -Math.PI * 0.28, Math.PI * 0.56, 0.08, Math.PI * 0.44),
      capNavyMat
    );
    capFrontPanel.rotation.y = Math.PI * 0.5;
    capFrontPanel.scale.set(1.02, 0.9, 1.04);

    // 弧形弯帽檐
    const brimGeo = new THREE.CylinderGeometry(0.29, 0.31, 0.032, 20, 1, false, -Math.PI * 0.34, Math.PI * 0.68);
    brimGeo.scale(0.95, 1.0, 1.25);
    const brim = new THREE.Mesh(brimGeo, capNavyMat);
    brim.position.set(0, 0.015, 0.14);
    brim.rotation.x = 0.16;
    brim.castShadow = true;

    const capButton = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), capNavyMat);
    capButton.position.y = 0.27;
    capGroup.add(capDome, capFrontPanel, brim, capButton);
    this.headPivot.add(capGroup);

    // 4. 分段关节手臂（上臂 + 前臂 + 手掌）
    const upperArmGeo = new THREE.CylinderGeometry(0.072, 0.064, 0.28, 12);
    upperArmGeo.translate(0, -0.14, 0);
    const forearmGeo = new THREE.CylinderGeometry(0.06, 0.052, 0.26, 12);
    forearmGeo.translate(0, -0.13, 0);
    const handGeo = new THREE.SphereGeometry(0.058, 12, 10);
    handGeo.translate(0, -0.27, 0);

    const buildArm = (pivot: THREE.Group, forearm: THREE.Group, xPos: number) => {
      pivot.position.set(xPos, 1.37, 0.01);
      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.078, 12, 10), yokeBlueMat);
      const upper = new THREE.Mesh(upperArmGeo, jacketMat);
      upper.castShadow = true;
      forearm.position.set(0, -0.27, 0);
      const lower = new THREE.Mesh(forearmGeo, jacketMat);
      lower.castShadow = true;
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.053, 0.015, 8, 14), yokeBlueMat);
      cuff.rotation.x = Math.PI * 0.5;
      cuff.position.y = -0.24;
      const hand = new THREE.Mesh(handGeo, skinMat);
      forearm.add(lower, cuff, hand);
      pivot.add(shoulder, upper, forearm);
      this.bodyPivot.add(pivot);
    };
    buildArm(this.armL, this.forearmL, -0.32);
    buildArm(this.armR, this.forearmR, 0.32);

    // 5. 手持无人机遥控器（带双摇杆 + 折叠双天线 + 发光遥测屏）
    const buildController = (target: THREE.Group) => {
      const body = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.048, 0.14, 2, 0.018), ctrlBodyMat);
      const screen = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.012, 0.075, 1, 0.004), ctrlScreenMat);
      screen.position.set(0, 0.025, 0.015);
      for (const sx of [-0.08, 0.08]) {
        const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.032, 8), whiteMat);
        stick.position.set(sx, 0.036, 0.01);
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.007, 0.11, 6), ctrlBodyMat);
        ant.position.set(sx * 0.68, 0.055, -0.065);
        ant.rotation.x = -0.35;
        target.add(stick, ant);
      }
      target.add(body, screen);
    };
    // 胸前双手握持用遥控器（放飞无人机时显示）
    buildController(this.controllerChestGroup);
    this.controllerChestGroup.position.set(0, 1.13, 0.34);
    this.controllerChestGroup.rotation.x = 0.28;
    this.controllerChestGroup.visible = false;
    this.bodyPivot.add(this.controllerChestGroup);

    // 平时右手中轻提的迷你遥控器
    buildController(this.controllerGroup);
    this.controllerGroup.scale.setScalar(0.82);
    this.controllerGroup.position.set(0, -0.28, 0.06);
    this.controllerGroup.rotation.set(Math.PI * 0.48, 0, 0);
    this.forearmR.add(this.controllerGroup);

    // 6. 分段关节双腿（大腿 + 小腿 + 运动鞋）
    const thighGeo = new THREE.CylinderGeometry(0.095, 0.078, 0.34, 12);
    thighGeo.translate(0, -0.17, 0);
    const shinGeo = new THREE.CylinderGeometry(0.076, 0.064, 0.34, 12);
    shinGeo.translate(0, -0.17, 0);

    const buildLeg = (pivot: THREE.Group, shin: THREE.Group, xPos: number) => {
      pivot.position.set(xPos, 0.70, 0);
      const hip = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), pantsMat);
      const thigh = new THREE.Mesh(thighGeo, pantsMat);
      thigh.castShadow = true;

      shin.position.set(0, -0.34, 0);
      const calf = new THREE.Mesh(shinGeo, pantsMat);
      calf.castShadow = true;

      const shoeUpper = new THREE.Mesh(new RoundedBoxGeometry(0.145, 0.1, 0.25, 2, 0.04), shoeTrimMat);
      shoeUpper.position.set(0, -0.34, 0.04);
      const shoeSole = new THREE.Mesh(new RoundedBoxGeometry(0.155, 0.04, 0.265, 2, 0.02), shoeMat);
      shoeSole.position.set(0, -0.38, 0.045);

      shin.add(calf, shoeUpper, shoeSole);
      pivot.add(hip, thigh, shin);
      this.bodyPivot.add(pivot);
    };
    buildLeg(this.legL, this.shinL, -0.13);
    buildLeg(this.legR, this.shinR, 0.13);

    // 7. 钓鱼竹竿挂点
    const rodPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.04, 2.45, 8),
      toonMat({ color: '#c49648', snow: false, roofMask: false })
    );
    rodPole.rotation.x = Math.PI * 0.36;
    rodPole.position.set(0, 0.28, 0.96);
    this.rodGroup.add(rodPole);
    this.rodGroup.position.set(0, -0.24, 0.06);
    this.rodGroup.visible = false;
    this.forearmR.add(this.rodGroup);

    // 全部主体节点放入 Layer 1，保留纯净柔和彩色卡通着色、无生硬黑边
    this.root.traverse((obj) => {
      obj.layers.set(1);
    });
  }

  public setPalette(palette: HeroPalette): void {
    this.yokeBlueMat.color.set(palette.yoke);
    this.capNavyMat.color.set(palette.cap);
    this.accentCoralMat.color.set(palette.accent);
    this.shoeTrimMat.color.set(palette.shoeTrim);
  }

  public updatePose(state: HeroAnimState, dt: number, params: HeroPoseParams): void {
    const { elapsed, walkPhase, sprinting, celebrating, waving, oarPhase, fishBite, pedalAngle, steerAngle, bikeSpeedRatio, droneLookPitch } = params;
    const lerpK = Math.min(1, dt * 14);

    // 重置基础朝向与遥控器显示
    this.controllerChestGroup.visible = state === 'drone';
    this.controllerGroup.visible = state === 'idle' || state === 'run';

    if (state === 'swim') {
      this.bodyPivot.rotation.set(Math.PI * 0.39, 0, 0);
      this.bodyPivot.position.set(0, 0.42, 0);
      this.headPivot.rotation.set(-Math.PI * 0.26, 0, 0);
      this.armL.rotation.set(-Math.PI * 0.52 + Math.sin(elapsed * 7.2) * 0.72, 0, -0.16);
      this.armR.rotation.set(-Math.PI * 0.52 - Math.sin(elapsed * 7.2) * 0.72, 0, 0.16);
      this.forearmL.rotation.set(-0.28, 0, 0);
      this.forearmR.rotation.set(-0.28, 0, 0);
      this.legL.rotation.set(Math.sin(elapsed * 8.2) * 0.45, 0, 0);
      this.legR.rotation.set(-Math.sin(elapsed * 8.2) * 0.45, 0, 0);
      this.shinL.rotation.set(0.25, 0, 0);
      this.shinR.rotation.set(0.25, 0, 0);
      return;
    }

    if (state === 'bike') {
      // 共享单车 2-Bone 精确解析 IK：臀部紧贴鞍座、双手紧握车把、双脚紧踩脚踏
      const leanX = 0.26 + bikeSpeedRatio * 0.08;
      const swayZ = Math.sin(pedalAngle) * 0.025 * bikeSpeedRatio;
      const saddleBob = Math.abs(Math.sin(pedalAngle)) * 0.012 * bikeSpeedRatio;
      const sinLean = Math.sin(leanX);
      const cosLean = Math.cos(leanX);

      // 将骨骼髋部中心 (0, 0.70, 0) 精确锚定在车座顶面 (0, saddleY + 0.02, saddleZ + 0.02)
      const seatTopY = BIKE_SADDLE_POS.y + 0.02 + saddleBob;
      const seatTopZ = BIKE_SADDLE_POS.z + 0.02;
      const bodyPosY = seatTopY - 0.70 * cosLean;
      const bodyPosZ = seatTopZ - 0.70 * sinLean;

      this.bodyPivot.rotation.set(leanX, 0, swayZ);
      this.bodyPivot.position.set(0, bodyPosY, bodyPosZ);
      this.headPivot.rotation.set(-leanX * 0.78, steerAngle * 0.48, 0);

      // 1. 双腿 2-Bone IK（L1=0.34 大腿, L2=0.36 小腿到脚底）
      const L1 = 0.34;
      const L2 = 0.36;
      const solveLeg = (leg: THREE.Group, shin: THREE.Group, side: -1 | 1, theta: number) => {
        // crankGroup.rotation.x = pedalAngle，局部 (-0.135/+0.135) 随转动
        const pedalY = BIKE_BB_POS.y + side * BIKE_CRANK_RADIUS * Math.cos(theta);
        const pedalZ = BIKE_BB_POS.z + side * BIKE_CRANK_RADIUS * Math.sin(theta);

        // 从鞍座上髋关节指向脚踏的向量（车体坐标系 -> 旋转 -leanX 转换至 bodyPivot 局部坐标）
        const wy = pedalY - seatTopY;
        const wz = pedalZ - seatTopZ;
        const localY = wy * cosLean + wz * sinLean;
        const localZ = -wy * sinLean + wz * cosLean;

        const fwd = localZ;
        const down = -localY;
        const d = THREE.MathUtils.clamp(Math.hypot(fwd, down), Math.abs(L1 - L2) + 0.02, L1 + L2 - 0.012);
        const baseAng = Math.atan2(fwd, down);
        const cosHip = THREE.MathUtils.clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1);
        const cosKnee = THREE.MathUtils.clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1);
        const hipBend = Math.acos(cosHip);
        const kneeFlex = Math.PI - Math.acos(cosKnee);

        leg.rotation.set(-(baseAng + hipBend), 0, side * 0.04);
        shin.rotation.set(kneeFlex, 0, 0);
      };
      solveLeg(this.legL, this.shinL, -1, pedalAngle);
      solveLeg(this.legR, this.shinR, 1, pedalAngle);

      // 2. 双臂 2-Bone IK（A1=0.27 上臂, A2=0.27 前臂+手掌，严格锁死在旋转中的车把握把点）
      const A1 = 0.27;
      const A2 = 0.27;
      const cosSteer = Math.cos(steerAngle);
      const sinSteer = Math.sin(steerAngle);
      const solveArm = (arm: THREE.Group, forearm: THREE.Group, side: -1 | 1) => {
        const localGx = side * BIKE_GRIP_IN_STEER.x;
        const localGy = BIKE_GRIP_IN_STEER.y;
        const localGz = BIKE_GRIP_IN_STEER.z;
        const gx = BIKE_HEAD_POS.x + localGx * cosSteer + localGz * sinSteer;
        const gy = BIKE_HEAD_POS.y + localGy;
        const gz = BIKE_HEAD_POS.z - localGx * sinSteer + localGz * cosSteer;

        // 车体坐标系中的肩关节世界位置
        const sx = side * 0.32;
        const sy = bodyPosY + 1.37 * cosLean - 0.01 * sinLean;
        const sz = bodyPosZ + 1.37 * sinLean + 0.01 * cosLean;

        const wdx = gx - sx;
        const wdy = gy - sy;
        const wdz = gz - sz;

        // 转换到 bodyPivot 局部坐标系
        const dx = wdx;
        const dy = wdy * cosLean + wdz * sinLean;
        const dz = -wdy * sinLean + wdz * cosLean;

        const fwd = dz;
        const down = -dy;
        const dPlane = Math.hypot(fwd, down);
        const d = THREE.MathUtils.clamp(Math.hypot(dx, dy, dz), Math.abs(A1 - A2) + 0.02, A1 + A2 - 0.012);
        const baseAng = Math.atan2(fwd, down);
        const cosArm = THREE.MathUtils.clamp((A1 * A1 + d * d - A2 * A2) / (2 * A1 * d), -1, 1);
        const cosElb = THREE.MathUtils.clamp((A1 * A1 + A2 * A2 - d * d) / (2 * A1 * A2), -1, 1);
        const armBend = Math.acos(cosArm);
        const elbowFlex = Math.PI - Math.acos(cosElb);
        const inwardZ = Math.atan2(dx, Math.max(0.24, dPlane));

        arm.rotation.set(-(baseAng - armBend), 0, inwardZ);
        forearm.rotation.set(-elbowFlex, 0, 0);
      };
      solveArm(this.armL, this.forearmL, -1);
      solveArm(this.armR, this.forearmR, 1);
      return;
    }

    if (state === 'drone') {
      // 放飞无人机时双手持遥控器，抬头仰望无人机方向
      this.bodyPivot.rotation.set(0, 0, 0);
      this.bodyPivot.position.set(0, Math.sin(elapsed * 2.0) * 0.015, 0);
      this.headPivot.rotation.set(THREE.MathUtils.clamp(droneLookPitch, -0.58, 0.18), 0, 0);
      this.armL.rotation.set(-0.78, 0.28, 0.16);
      this.armR.rotation.set(-0.78, -0.28, -0.16);
      this.forearmL.rotation.set(-0.85, 0.22, 0);
      this.forearmR.rotation.set(-0.85, -0.22, 0);
      this.legL.rotation.set(0, 0, 0);
      this.legR.rotation.set(0, 0, 0);
      this.shinL.rotation.set(0, 0, 0);
      this.shinR.rotation.set(0, 0, 0);
      return;
    }

    if (state === 'row' || state === 'ferry' || state === 'ride_dragon') {
      this.bodyPivot.rotation.set(0, 0, 0);
      this.bodyPivot.position.set(0, -0.16, 0);
      this.headPivot.rotation.set(0, 0, 0);
      const rowOsc = state === 'row' ? Math.sin(oarPhase) * 0.34 : 0;
      this.armL.rotation.set(-0.62 + rowOsc, 0, 0.08);
      this.armR.rotation.set(-0.62 + rowOsc, 0, -0.08);
      this.forearmL.rotation.set(-0.45, 0, 0);
      this.forearmR.rotation.set(-0.45, 0, 0);
      this.legL.rotation.set(-Math.PI * 0.45, 0, 0);
      this.legR.rotation.set(-Math.PI * 0.45, 0, 0);
      this.shinL.rotation.set(Math.PI * 0.45, 0, 0);
      this.shinR.rotation.set(Math.PI * 0.45, 0, 0);
      return;
    }

    if (state === 'fish') {
      this.bodyPivot.rotation.set(0, 0, 0);
      this.bodyPivot.position.set(0, -0.2, 0);
      this.headPivot.rotation.set(fishBite ? -0.18 : 0.1, 0, 0);
      this.armL.rotation.set(-0.25, 0, 0.1);
      this.armR.rotation.set(fishBite ? -0.95 + Math.sin(elapsed * 18) * 0.15 : -0.68, 0, -0.08);
      this.forearmL.rotation.set(-0.25, 0, 0);
      this.forearmR.rotation.set(-0.35, 0, 0);
      this.legL.rotation.set(-Math.PI * 0.45, 0, 0);
      this.legR.rotation.set(-Math.PI * 0.45, 0, 0);
      this.shinL.rotation.set(Math.PI * 0.45, 0, 0);
      this.shinR.rotation.set(Math.PI * 0.45, 0, 0);
      return;
    }

    // 陆地站立 / 步行 / 奔跑 / 欢呼
    const isMoving = state === 'run';
    const swing = isMoving ? Math.sin(walkPhase) * (sprinting ? 0.85 : 0.68) : 0;
    const bounce = isMoving ? Math.abs(Math.sin(walkPhase)) * (sprinting ? 0.095 : 0.065) : Math.sin(elapsed * 2.2) * 0.022;

    this.bodyPivot.rotation.x = THREE.MathUtils.lerp(this.bodyPivot.rotation.x, isMoving ? (sprinting ? 0.16 : 0.08) : 0, lerpK);
    this.bodyPivot.rotation.z = 0;
    this.bodyPivot.position.set(0, bounce, 0);
    this.headPivot.rotation.set(celebrating ? -0.32 : 0, 0, 0);

    this.legL.rotation.set(swing, 0, 0);
    this.legR.rotation.set(-swing, 0, 0);
    this.shinL.rotation.set(isMoving ? Math.max(0, -Math.sin(walkPhase + 0.5)) * 0.72 : 0.04, 0, 0);
    this.shinR.rotation.set(isMoving ? Math.max(0, Math.sin(walkPhase + 0.5)) * 0.72 : 0.04, 0, 0);

    if (celebrating) {
      this.armL.rotation.set(-2.35 + Math.sin(elapsed * 10) * 0.25, 0, 0.2);
      this.armR.rotation.set(-2.35 - Math.sin(elapsed * 10) * 0.25, 0, -0.2);
      this.forearmL.rotation.set(-0.2, 0, 0);
      this.forearmR.rotation.set(-0.2, 0, 0);
    } else if (waving) {
      this.armL.rotation.set(-swing * 0.78, 0, 0.06);
      this.forearmL.rotation.set(isMoving ? -0.32 : -0.18, 0, 0);
      this.armR.rotation.set(-2.25, 0, -0.32 + Math.sin(elapsed * 12) * 0.24);
      this.forearmR.rotation.set(-0.35 + Math.sin(elapsed * 12) * 0.18, 0, 0);
    } else {
      this.armL.rotation.set(-swing * 0.78, 0, 0.06);
      this.armR.rotation.set(isMoving ? swing * 0.78 : -0.12, 0, -0.06);
      this.forearmL.rotation.set(isMoving ? -0.32 : -0.18, 0, 0);
      this.forearmR.rotation.set(isMoving ? -0.36 : -0.28, 0, 0);
    }
  }
}
