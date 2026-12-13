import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { getGroundHeight } from './terrain';
import { toonMat } from './toon';

export interface BikeSpawnSpec {
  x: number;
  z: number;
  yaw: number;
  color: 'cyan' | 'yellow';
}

export const BIKE_BB_POS = new THREE.Vector3(0, 0.36, -0.04);
export const BIKE_CRANK_RADIUS = 0.135;
export const BIKE_SADDLE_POS = new THREE.Vector3(0, 0.84, -0.24);
export const BIKE_HEAD_POS = new THREE.Vector3(0, 0.82, 0.34);
/** 车把握把中心在 steerGroup 局部坐标系中的精确位置（与 HeroCharacter 手部 IK 严格对齐） */
export const BIKE_GRIP_IN_STEER = new THREE.Vector3(0.27, 0.26, -0.14);

const BIKE_SPAWN_SPECS: BikeSpawnSpec[] = [
  { x: 65, z: 65, yaw: 1.38, color: 'cyan' },
  { x: 91, z: 72, yaw: -1.42, color: 'yellow' },
  { x: -16, z: 66.2, yaw: 1.52, color: 'cyan' },
  { x: 39, z: 62, yaw: 0.15, color: 'cyan' },
  { x: -62, z: 60, yaw: 0.22, color: 'yellow' },
  { x: 136, z: 79, yaw: 1.65, color: 'cyan' },
  { x: 152, z: 81.8, yaw: -1.52, color: 'yellow' },
  { x: 186, z: 86, yaw: -1.55, color: 'yellow' },
];

interface BikeInstance {
  root: THREE.Group;
  tiltGroup: THREE.Group;
  steerGroup: THREE.Group;
  frontWheel: THREE.Group;
  rearWheel: THREE.Group;
  crankGroup: THREE.Group;
  pedalL: THREE.Group;
  pedalR: THREE.Group;
  kickstand: THREE.Mesh;
  headlightCone: THREE.Mesh;
  headlightBulbMat: THREE.MeshStandardMaterial;
  position: THREE.Vector3;
  yaw: number;
  wheelAngle: number;
  pedalAngle: number;
  ridden: boolean;
}

function createWheelMesh(tireMat: THREE.Material, rimMat: THREE.Material, spokeMat: THREE.Material): THREE.Group {
  const wheel = new THREE.Group();
  const radius = 0.34;
  const tire = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.042, 10, 24), tireMat);
  tire.rotation.y = Math.PI * 0.5;
  tire.castShadow = true;

  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius - 0.036, 0.016, 8, 24), rimMat);
  rim.rotation.y = Math.PI * 0.5;

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.09, 10), rimMat);
  hub.rotation.z = Math.PI * 0.5;

  wheel.add(tire, rim, hub);

  for (let i = 0; i < 6; i++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, radius * 1.85, 6), spokeMat);
    spoke.rotation.x = (i / 6) * Math.PI;
    wheel.add(spoke);
  }
  return wheel;
}

function addTubeBetween(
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

/**
 * 龙湖南岸绿道「风格化共享单车」系统（6 辆亮青蓝/明黄色可骑行单车）
 * 支持：近距离提示骑行、旋转车轮与脚踏、车把转向压弯、夜间自动亮前车灯
 */
export class SharedBicycleSystem {
  public readonly group = new THREE.Group();
  private readonly bikes: BikeInstance[] = [];
  private activeIndex = -1;

  private readonly darkTireMat = toonMat({ color: '#202630', rim: 0.35, roofMask: false, snow: false });
  private readonly rimMetalMat = toonMat({ color: '#d8e0ea', rim: 0.65, roofMask: false, snow: false });
  private readonly seatDarkMat = toonMat({ color: '#2b323d', rim: 0.4, roofMask: false, snow: false });
  private readonly basketMat = toonMat({ color: '#394557', rim: 0.55, roofMask: false, snow: false });
  private readonly frameCyanMat = toonMat({ color: '#19b5fe', rim: 0.85, roofMask: false, snow: false });
  private readonly frameYellowMat = toonMat({ color: '#ffd026', rim: 0.85, roofMask: false, snow: false });
  private readonly brassMat = toonMat({ color: '#f2c14e', rim: 0.8, roofMask: false, snow: false });

  constructor() {
    BIKE_SPAWN_SPECS.forEach((spec) => {
      const y = getGroundHeight(spec.x, spec.z);
      const inst = this.createBicycle(spec.color === 'cyan' ? this.frameCyanMat : this.frameYellowMat);
      inst.position.set(spec.x, y, spec.z);
      inst.yaw = spec.yaw;
      inst.root.position.copy(inst.position);
      inst.root.rotation.y = spec.yaw;
      this.bikes.push(inst);
      this.group.add(inst.root);
    });
  }

  private createBicycle(frameMat: THREE.Material): BikeInstance {
    const root = new THREE.Group();
    const tiltGroup = new THREE.Group();
    root.add(tiltGroup);

    const wheelY = 0.34;
    const rearZ = -0.54;
    const bbPos = BIKE_BB_POS;
    const seatTop = new THREE.Vector3(0, 0.74, -0.22);
    const headTop = BIKE_HEAD_POS;
    const headBot = new THREE.Vector3(0, 0.60, 0.40);
    const rearHub = new THREE.Vector3(0, wheelY, rearZ);

    // 车架管件（城市休闲车几何比例）
    addTubeBetween(tiltGroup, bbPos, seatTop, 0.032, frameMat);
    addTubeBetween(tiltGroup, bbPos, headBot, 0.036, frameMat);
    addTubeBetween(tiltGroup, new THREE.Vector3(0, 0.66, -0.18), headTop, 0.030, frameMat);
    addTubeBetween(tiltGroup, headTop, headBot, 0.034, frameMat);
    for (const sx of [-0.048, 0.048]) {
      addTubeBetween(tiltGroup, new THREE.Vector3(sx * 0.4, bbPos.y, bbPos.z), new THREE.Vector3(sx, rearHub.y, rearHub.z), 0.018, frameMat);
      addTubeBetween(tiltGroup, new THREE.Vector3(sx * 0.4, 0.66, -0.18), new THREE.Vector3(sx, rearHub.y, rearHub.z), 0.016, frameMat);
    }

    // 坐管与宽软车座
    addTubeBetween(tiltGroup, seatTop, BIKE_SADDLE_POS, 0.022, this.rimMetalMat);
    const saddle = new THREE.Mesh(new RoundedBoxGeometry(0.20, 0.068, 0.28, 2, 0.028), this.seatDarkMat);
    saddle.position.copy(BIKE_SADDLE_POS);
    saddle.castShadow = true;
    tiltGroup.add(saddle);

    // 后轮 + 后泥瓦
    const rearWheel = createWheelMesh(this.darkTireMat, this.rimMetalMat, this.rimMetalMat);
    rearWheel.position.copy(rearHub);
    tiltGroup.add(rearWheel);

    const rearFender = new THREE.Mesh(
      new THREE.TorusGeometry(0.39, 0.024, 6, 16, Math.PI * 0.75),
      frameMat
    );
    rearFender.rotation.y = Math.PI * 0.5;
    rearFender.rotation.z = Math.PI * 0.12;
    rearFender.position.copy(rearHub);
    tiltGroup.add(rearFender);

    // 曲柄牙盘与左右脚踏板
    const crankGroup = new THREE.Group();
    crankGroup.position.copy(bbPos);
    const chainRing = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.025, 16), this.rimMetalMat);
    chainRing.rotation.z = Math.PI * 0.5;
    crankGroup.add(chainRing);

    const mkPedal = (side: -1 | 1) => {
      const arm = new THREE.Mesh(new RoundedBoxGeometry(0.025, BIKE_CRANK_RADIUS + 0.02, 0.032, 1, 0.01), this.rimMetalMat);
      arm.position.set(side * 0.085, side * BIKE_CRANK_RADIUS * 0.5, 0);
      crankGroup.add(arm);

      const pedal = new THREE.Group();
      pedal.position.set(side * 0.145, side * BIKE_CRANK_RADIUS, 0);
      const pad = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.03, 0.088, 1, 0.01), this.seatDarkMat);
      pedal.add(pad);
      crankGroup.add(pedal);
      return pedal;
    };
    const pedalL = mkPedal(-1);
    const pedalR = mkPedal(1);
    tiltGroup.add(crankGroup);

    // 前转向总成（前叉 + 前轮 + 后掠式城市车把 + 铃铛 + 车筐 + 夜间车灯）
    const steerGroup = new THREE.Group();
    steerGroup.position.copy(headTop);
    tiltGroup.add(steerGroup);

    const forkPivot = new THREE.Group();
    forkPivot.rotation.x = -0.24; // 前倾叉角
    steerGroup.add(forkPivot);

    for (const sx of [-0.05, 0.05]) {
      const forkLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.015, 0.48, 8), frameMat);
      forkLeg.position.set(sx, -0.28, 0.02);
      forkPivot.add(forkLeg);
    }

    const frontWheel = createWheelMesh(this.darkTireMat, this.rimMetalMat, this.rimMetalMat);
    frontWheel.position.set(0, -0.49, 0.04);
    forkPivot.add(frontWheel);

    // 舒适后掠式立管与弯把（精确对齐 BIKE_GRIP_IN_STEER）
    const stemTop = new THREE.Vector3(0, 0.24, -0.06);
    addTubeBetween(steerGroup, new THREE.Vector3(0, 0, 0), stemTop, 0.02, this.rimMetalMat);
    for (const sx of [-1, 1]) {
      const shoulderPt = new THREE.Vector3(sx * 0.16, 0.26, -0.085);
      const gripInner = new THREE.Vector3(sx * 0.22, BIKE_GRIP_IN_STEER.y, -0.115);
      const gripOuter = new THREE.Vector3(sx * 0.32, BIKE_GRIP_IN_STEER.y, -0.165);
      addTubeBetween(steerGroup, stemTop, shoulderPt, 0.015, this.rimMetalMat);
      addTubeBetween(steerGroup, shoulderPt, gripInner, 0.015, this.rimMetalMat);
      addTubeBetween(steerGroup, gripInner, gripOuter, 0.024, this.seatDarkMat);
    }
    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), this.brassMat);
    bell.position.set(0.15, 0.28, -0.085);
    steerGroup.add(bell);

    // 前车筐
    const basket = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.19, 0.22, 2, 0.03), this.basketMat);
    basket.position.set(0, 0.07, 0.18);
    basket.castShadow = true;
    const basketRim = new THREE.Mesh(new RoundedBoxGeometry(0.30, 0.03, 0.24, 1, 0.01), this.rimMetalMat);
    basketRim.position.set(0, 0.16, 0.18);
    forkPivot.add(basket, basketRim);

    // 夜间自动亮起的前车灯与光束锥
    const headlightBulbMat = toonMat({
      color: '#fff6d6',
      emissive: '#ffe07d',
      emissiveIntensity: 0,
      rim: 0.2,
      roofMask: false,
      snow: false,
    });
    const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.044, 0.08, 10), this.seatDarkMat);
    lampHousing.rotation.x = Math.PI * 0.5;
    lampHousing.position.set(0, -0.06, 0.14);
    const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 8), headlightBulbMat);
    lampBulb.position.set(0, -0.06, 0.18);

    const coneGeo = new THREE.ConeGeometry(0.95, 3.6, 16, 1, true);
    coneGeo.translate(0, -1.8, 0);
    coneGeo.rotateX(-Math.PI * 0.55);
    const coneMat = new THREE.MeshBasicMaterial({
      color: '#fff2b8',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const headlightCone = new THREE.Mesh(coneGeo, coneMat);
    headlightCone.position.set(0, -0.06, 0.20);
    headlightCone.visible = false;
    forkPivot.add(lampHousing, lampBulb, headlightCone);

    // 停放支架（静止撑地，骑行收起）
    const kickstand = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.01, 0.36, 6), this.rimMetalMat);
    kickstand.position.set(-0.08, 0.18, -0.14);
    kickstand.rotation.z = 0.28;
    tiltGroup.add(kickstand);

    // 全部网格置入 Layer 1，无黑框生硬描边
    root.traverse((obj) => {
      obj.layers.set(1);
    });

    return {
      root,
      tiltGroup,
      steerGroup,
      frontWheel,
      rearWheel,
      crankGroup,
      pedalL,
      pedalR,
      kickstand,
      headlightCone,
      headlightBulbMat,
      position: new THREE.Vector3(),
      yaw: 0,
      wheelAngle: 0,
      pedalAngle: 0,
      ridden: false,
    };
  }

  public isRiding(): boolean {
    return this.activeIndex >= 0;
  }

  public findNearestBike(pos: THREE.Vector3, maxDist: number): { index: number; dist: number; position: THREE.Vector3 } | null {
    let bestIdx = -1;
    let bestDist = maxDist;
    for (let i = 0; i < this.bikes.length; i++) {
      if (this.bikes[i].ridden) continue;
      const d = Math.hypot(pos.x - this.bikes[i].position.x, pos.z - this.bikes[i].position.z);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    if (bestIdx < 0) return null;
    return { index: bestIdx, dist: bestDist, position: this.bikes[bestIdx].position };
  }

  public mountBike(index: number): THREE.Vector3 | null {
    if (index < 0 || index >= this.bikes.length) return null;
    if (this.activeIndex >= 0 && this.activeIndex !== index) {
      this.bikes[this.activeIndex].ridden = false;
    }
    this.activeIndex = index;
    const b = this.bikes[index];
    b.ridden = true;
    b.kickstand.visible = false;
    return b.position;
  }

  public dismountActiveBike(pos: THREE.Vector3, yaw: number): void {
    if (this.activeIndex < 0) return;
    const b = this.bikes[this.activeIndex];
    b.ridden = false;
    b.position.copy(pos);
    b.yaw = yaw;
    b.root.position.copy(pos);
    b.root.rotation.y = yaw;
    b.tiltGroup.rotation.z = 0;
    b.tiltGroup.rotation.x = 0;
    b.steerGroup.rotation.y = 0;
    b.kickstand.visible = true;
    this.activeIndex = -1;
  }

  public updateActiveBike(
    pos: THREE.Vector3,
    yaw: number,
    forwardSpeed: number,
    steerAngle: number,
    leanAngle: number,
    pitchAngle: number,
    dt: number
  ): number {
    if (this.activeIndex < 0) return 0;
    const b = this.bikes[this.activeIndex];
    b.position.copy(pos);
    b.yaw = yaw;
    b.root.position.copy(pos);
    b.root.rotation.y = yaw;

    b.tiltGroup.rotation.z = leanAngle;
    b.tiltGroup.rotation.x = pitchAngle;
    b.steerGroup.rotation.y = steerAngle;

    const wheelRadius = 0.34;
    const dAngle = (forwardSpeed * dt) / wheelRadius;
    b.wheelAngle += dAngle;
    b.frontWheel.rotation.x = b.wheelAngle;
    b.rearWheel.rotation.x = b.wheelAngle;

    b.pedalAngle += dAngle * 0.72;
    b.crankGroup.rotation.x = b.pedalAngle;
    b.pedalL.rotation.x = -b.pedalAngle;
    b.pedalR.rotation.x = -b.pedalAngle;

    return b.pedalAngle;
  }

  public updateNightLights(nightFactor: number): void {
    const nightOn = THREE.MathUtils.smoothstep(nightFactor, 0.25, 0.72);
    for (let i = 0; i < this.bikes.length; i++) {
      const b = this.bikes[i];
      b.headlightBulbMat.emissiveIntensity = nightOn * (b.ridden ? 2.6 : 0.85);
      const coneActive = b.ridden && nightOn > 0.08;
      b.headlightCone.visible = coneActive;
      if (coneActive) {
        (b.headlightCone.material as THREE.MeshBasicMaterial).opacity = nightOn * 0.24;
      }
    }
  }
}
