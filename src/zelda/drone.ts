import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { WATER_LEVEL } from './layout';
import { getBridgeSurfaceY, getGroundHeight } from './terrain';
import { toonMat } from './toon';
import type { AmbientAudioController } from '../core/ambientAudio';

export type DroneCameraMode = 'chase' | 'fpv';

export interface DroneSnapshot {
  active: boolean;
  cameraMode: DroneCameraMode;
  returning: boolean;
  altitude: number;
  speed: number;
  distanceToPlayer: number;
  pos: { x: number; y: number; z: number };
}

/**
 * 河南濮阳龙湖「放飞无人机」航拍控制器（支持第三人称跟飞 / 第一人称 FPV / 惯性压坡 / 返航 / 限高防穿模）
 */
export class DroneController {
  public readonly group = new THREE.Group();
  private readonly craftPivot = new THREE.Group();
  private readonly gimbalPivot = new THREE.Group();
  private readonly rotors: THREE.Group[] = [];
  private readonly rotorDiscs: THREE.Mesh[] = [];
  private readonly navLedMats: THREE.MeshBasicMaterial[] = [];

  private active = false;
  private cameraMode: DroneCameraMode = 'chase';
  private returning = false;
  private takeoffTimer = 0;

  public readonly position = new THREE.Vector3(68, 6.5, 64);
  private readonly velocity = new THREE.Vector3();
  private yaw = Math.PI;
  private gimbalPitch = -0.22;
  private bodyPitch = 0;
  private bodyRoll = 0;

  // 输入状态（键盘 + 手机虚拟摇杆 + 画布云台拖拽）
  private readonly keys = new Set<string>();
  private joyX = 0;
  private joyY = 0;
  private mobileVert = 0;
  private draggingLook = false;
  private dragStartX = 0;
  private dragStartY = 0;

  // 复用临时向量（零每帧分配）
  private readonly homePos = new THREE.Vector3(68, 1.3, 66);
  private readonly desiredCamPos = new THREE.Vector3();
  private readonly desiredLook = new THREE.Vector3();
  private readonly fwd = new THREE.Vector3();
  private readonly right = new THREE.Vector3();
  private readonly accel = new THREE.Vector3();
  private audioRef: AmbientAudioController | null = null;
  private onExitCallback: (() => void) | null = null;

  private readonly onKeyDownBound: (e: KeyboardEvent) => void;
  private readonly onKeyUpBound: (e: KeyboardEvent) => void;
  private readonly onBlurBound: () => void;

  constructor(private readonly domElement: HTMLElement) {
    this.group.visible = false;
    this.group.add(this.craftPivot);

    const hullMat = toonMat({ color: '#f7f9fc', rim: 0.72, roofMask: false, snow: false });
    const carbonMat = toonMat({ color: '#232934', rim: 0.45, roofMask: false, snow: false });
    const trimCyanMat = toonMat({ color: '#38bdf8', rim: 0.75, roofMask: false, snow: false });
    const lensMat = toonMat({ color: '#111824', emissive: '#38bdf8', emissiveIntensity: 0.35, rim: 0.2, roofMask: false, snow: false });

    // 主机身
    const hull = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.14, 0.48, 2, 0.055), hullMat);
    hull.castShadow = true;
    const batteryCap = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.05, 0.34, 2, 0.02), trimCyanMat);
    batteryCap.position.y = 0.085;
    this.craftPivot.add(hull, batteryCap);

    // 前置云台相机
    this.gimbalPivot.position.set(0, -0.05, 0.27);
    const camBox = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.09, 0.1, 2, 0.02), carbonMat);
    const camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.04, 12), lensMat);
    camLens.rotation.x = Math.PI * 0.5;
    camLens.position.z = 0.05;
    this.gimbalPivot.add(camBox, camLens);
    this.craftPivot.add(this.gimbalPivot);

    // 4 根机臂 + 电机 + 高速旋转桨叶 + 动态模糊桨盘 + 前白后红绿航行灯
    const armConfigs: Array<{ x: number; z: number; front: boolean; ledCol: string }> = [
      { x: -0.34, z: 0.30, front: true, ledCol: '#ffffff' },
      { x: 0.34, z: 0.30, front: true, ledCol: '#ffffff' },
      { x: -0.34, z: -0.30, front: false, ledCol: '#ff3b3b' },
      { x: 0.34, z: -0.30, front: false, ledCol: '#24e068' },
    ];

    const discGeo = new THREE.CircleGeometry(0.23, 20);
    discGeo.rotateX(-Math.PI * 0.5);

    armConfigs.forEach((ac, idx) => {
      const armDir = new THREE.Vector3(ac.x, 0.02, ac.z);
      const len = armDir.length();
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, len, 8), carbonMat);
      arm.position.copy(armDir).multiplyScalar(0.5);
      arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), armDir.clone().normalize());
      arm.castShadow = true;
      this.craftPivot.add(arm);

      const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.065, 12), carbonMat);
      motor.position.set(ac.x, 0.045, ac.z);
      this.craftPivot.add(motor);

      const ledMat = new THREE.MeshBasicMaterial({ color: ac.ledCol });
      this.navLedMats.push(ledMat);
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), ledMat);
      led.position.set(ac.x, 0.01, ac.z);
      this.craftPivot.add(led);

      const rotorGroup = new THREE.Group();
      rotorGroup.position.set(ac.x, 0.088, ac.z);
      const bladeA = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.012, 0.042, 1, 0.004), hullMat);
      const bladeB = new THREE.Mesh(new RoundedBoxGeometry(0.042, 0.012, 0.42, 1, 0.004), hullMat);
      rotorGroup.add(bladeA, bladeB);
      this.craftPivot.add(rotorGroup);
      this.rotors.push(rotorGroup);

      const discMat = new THREE.MeshBasicMaterial({
        color: '#dceeff',
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const disc = new THREE.Mesh(discGeo, discMat);
      disc.position.set(ac.x, 0.09, ac.z);
      disc.rotation.y = idx * 0.4;
      this.craftPivot.add(disc);
      this.rotorDiscs.push(disc);
    });

    this.group.traverse((obj) => {
      obj.layers.set(1);
    });

    // 鼠标/触屏在画布上拖拽调节航向与云台俯仰
    this.domElement.addEventListener('pointerdown', (e) => {
      if (!this.active || e.button !== 0) return;
      this.draggingLook = true;
      this.dragStartX = e.clientX;
      this.dragStartY = e.clientY;
    });
    window.addEventListener('pointermove', (e) => {
      if (!this.active || !this.draggingLook) return;
      const dx = e.clientX - this.dragStartX;
      const dy = e.clientY - this.dragStartY;
      this.dragStartX = e.clientX;
      this.dragStartY = e.clientY;
      this.yaw -= dx * 0.0055;
      this.gimbalPitch = THREE.MathUtils.clamp(this.gimbalPitch - dy * 0.0045, -1.25, 0.35);
    });
    window.addEventListener('pointerup', () => {
      this.draggingLook = false;
    });

    this.onKeyDownBound = (e: KeyboardEvent) => {
      if (!this.active) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const code = e.code;
      if (
        code === 'KeyW' || code === 'KeyA' || code === 'KeyS' || code === 'KeyD' ||
        code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight' ||
        code === 'KeyE' || code === 'KeyQ' || code === 'ShiftLeft' || code === 'ShiftRight'
      ) {
        this.keys.add(code);
        this.returning = false;
      } else if (code === 'Space') {
        e.preventDefault();
        this.keys.add(code);
        this.returning = false;
      } else if (code === 'KeyV') {
        this.toggleCameraMode();
      } else if (code === 'KeyR') {
        this.startReturnHome();
      }
    };
    this.onKeyUpBound = (e: KeyboardEvent) => {
      this.keys.delete(e.code);
    };
    this.onBlurBound = () => {
      this.keys.clear();
      this.joyX = 0;
      this.joyY = 0;
      this.mobileVert = 0;
      this.draggingLook = false;
    };
    window.addEventListener('keydown', this.onKeyDownBound);
    window.addEventListener('keyup', this.onKeyUpBound);
    window.addEventListener('blur', this.onBlurBound);
  }

  public bindAudio(audio: AmbientAudioController): void {
    this.audioRef = audio;
  }

  public setOnExit(cb: () => void): void {
    this.onExitCallback = cb;
  }

  public isActive(): boolean {
    return this.active;
  }

  public getCameraMode(): DroneCameraMode {
    return this.cameraMode;
  }

  public setCameraMode(mode: DroneCameraMode): void {
    this.cameraMode = mode;
    this.craftPivot.visible = mode !== 'fpv';
  }

  public toggleCameraMode(): DroneCameraMode {
    const next: DroneCameraMode = this.cameraMode === 'chase' ? 'fpv' : 'chase';
    this.setCameraMode(next);
    return next;
  }

  public setJoystick(nx: number, ny: number): void {
    this.joyX = THREE.MathUtils.clamp(nx, -1, 1);
    this.joyY = THREE.MathUtils.clamp(ny, -1, 1);
    if (Math.hypot(nx, ny) > 0.1) this.returning = false;
  }

  public setVerticalInput(v: number): void {
    this.mobileVert = THREE.MathUtils.clamp(v, -1, 1);
    if (Math.abs(v) > 0.05) this.returning = false;
  }

  public launchFrom(playerPos: THREE.Vector3, playerYaw: number): void {
    this.active = true;
    this.returning = false;
    this.takeoffTimer = 0.85;
    this.cameraMode = 'chase';
    this.craftPivot.visible = true;
    this.group.visible = true;

    this.homePos.copy(playerPos);
    this.yaw = playerYaw;
    this.gimbalPitch = -0.24;
    this.bodyPitch = 0;
    this.bodyRoll = 0;
    this.velocity.set(0, 7.5, 0);

    // 从人物身旁平滑垂直起飞
    this.position.set(
      playerPos.x + Math.cos(playerYaw) * 1.4,
      Math.max(WATER_LEVEL + 1.2, playerPos.y + 0.6),
      playerPos.z - Math.sin(playerYaw) * 1.4
    );
    this.group.position.copy(this.position);
    this.audioRef?.playDroneChime(true);
  }

  public landAndExit(): void {
    if (!this.active) return;
    this.active = false;
    this.returning = false;
    this.keys.clear();
    this.joyX = 0;
    this.joyY = 0;
    this.mobileVert = 0;
    this.group.visible = false;
    this.audioRef?.playDroneChime(false);
  }

  public startReturnHome(): void {
    if (!this.active) return;
    this.returning = true;
    this.audioRef?.playDroneChime(false);
  }

  public update(
    dt: number,
    elapsed: number,
    camera: THREE.PerspectiveCamera,
    targetToFollow: THREE.Vector3,
    playerPos: THREE.Vector3
  ): void {
    if (!this.active) return;

    this.homePos.copy(playerPos);

    // 4 组螺旋桨高速旋转
    const spinSpeed = 38;
    for (let i = 0; i < this.rotors.length; i++) {
      const dir = i === 0 || i === 3 ? 1 : -1;
      this.rotors[i].rotation.y += dir * spinSpeed * dt;
      this.rotorDiscs[i].rotation.y -= dir * 12 * dt;
    }

    // 1. 计算飞行控制输入（right = fwd × up，确保 D/→ 右飞、A/← 左飞符合屏幕方向）
    this.fwd.set(Math.sin(this.yaw), 0, Math.cos(this.yaw)).normalize();
    this.right.set(-this.fwd.z, 0, this.fwd.x).normalize();

    let inFwd = 0;
    let inRight = 0;
    let inUp = 0;

    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) inFwd += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) inFwd -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) inRight += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) inRight -= 1;
    if (this.keys.has('Space') || this.keys.has('KeyE')) inUp += 1;
    if (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.keys.has('KeyQ')) inUp -= 1;

    inRight += this.joyX;
    inFwd -= this.joyY;
    inUp += this.mobileVert;

    if (this.takeoffTimer > 0) {
      this.takeoffTimer -= dt;
      inUp = Math.max(inUp, 0.72);
    }

    // 2. 自动返航状态机
    if (this.returning) {
      const targetHoverY = Math.max(playerPos.y + 6.5, 16.0);
      const dx = this.homePos.x - this.position.x;
      const dz = this.homePos.z - this.position.z;
      const distXZ = Math.hypot(dx, dz);

      if (distXZ > 3.5) {
        const dirX = dx / distXZ;
        const dirZ = dz / distXZ;
        this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, dirX * 26, Math.min(1, dt * 3.0));
        this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, dirZ * 26, Math.min(1, dt * 3.0));
        const cruiseY = Math.max(targetHoverY, this.position.y);
        this.velocity.y = THREE.MathUtils.lerp(this.velocity.y, (cruiseY - this.position.y) * 1.8, Math.min(1, dt * 4));
        const targetYaw = Math.atan2(dirX, dirZ);
        let diff = targetYaw - this.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.yaw += diff * Math.min(1, dt * 4);
      } else {
        // 抵达主角正上方，平滑降落并退出无人机模式
        this.velocity.x *= Math.exp(-6 * dt);
        this.velocity.z *= Math.exp(-6 * dt);
        this.velocity.y = -6.5;
        if (this.position.y <= playerPos.y + 2.2) {
          this.landAndExit();
          this.onExitCallback?.();
          return;
        }
      }
    } else {
      // 手动航拍物理（惯性阻尼）
      const horizSpeed = 28.0;
      const vertSpeed = 14.5;
      this.accel.set(0, 0, 0);
      this.accel.addScaledVector(this.fwd, inFwd);
      this.accel.addScaledVector(this.right, inRight);
      if (this.accel.lengthSq() > 1) this.accel.normalize();

      const targetVx = this.accel.x * horizSpeed;
      const targetVz = this.accel.z * horizSpeed;
      const targetVy = THREE.MathUtils.clamp(inUp, -1, 1) * vertSpeed;

      const kH = Math.min(1, dt * 4.2);
      const kV = Math.min(1, dt * 5.2);
      this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, targetVx, kH);
      this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, targetVz, kH);
      this.velocity.y = THREE.MathUtils.lerp(this.velocity.y, targetVy, kV);
    }

    this.position.addScaledVector(this.velocity, dt);

    // 最低限高防穿模（地形/水面/桥面 + 1.8m）与飞行空域限制
    this.position.x = THREE.MathUtils.clamp(this.position.x, -420, 520);
    this.position.z = THREE.MathUtils.clamp(this.position.z, -300, 260);
    const groundY = getGroundHeight(this.position.x, this.position.z);
    const bridgeY = getBridgeSurfaceY(this.position.x, this.position.z) ?? 0;
    const minAlt = Math.max(WATER_LEVEL, groundY, bridgeY) + 1.85;
    if (this.position.y < minAlt) {
      this.position.y = minAlt;
      if (this.velocity.y < 0) this.velocity.y = 0;
    }
    if (this.position.y > 185) {
      this.position.y = 185;
      if (this.velocity.y > 0) this.velocity.y = 0;
    }

    // 悬停微浮与飞行姿态压坡倾角（前进前倾、侧移压坡）
    const hoverBob = Math.sin(elapsed * 4.2) * 0.04;
    const localFwdVel = this.velocity.x * this.fwd.x + this.velocity.z * this.fwd.z;
    const localRightVel = this.velocity.x * this.right.x + this.velocity.z * this.right.z;

    this.bodyPitch = THREE.MathUtils.lerp(this.bodyPitch, THREE.MathUtils.clamp(localFwdVel * 0.013, -0.34, 0.34), Math.min(1, dt * 8));
    this.bodyRoll = THREE.MathUtils.lerp(this.bodyRoll, THREE.MathUtils.clamp(localRightVel * 0.015, -0.36, 0.36), Math.min(1, dt * 8));

    this.group.position.set(this.position.x, this.position.y + hoverBob, this.position.z);
    this.group.rotation.y = this.yaw;
    this.craftPivot.rotation.set(this.bodyPitch, 0, this.bodyRoll);
    this.gimbalPivot.rotation.x = -this.gimbalPitch * 0.65;

    // 3. 更新跟飞 / FPV 航拍相机
    const cosP = Math.cos(this.gimbalPitch);
    const sinP = Math.sin(this.gimbalPitch);
    const lookDirX = Math.sin(this.yaw) * cosP;
    const lookDirY = sinP;
    const lookDirZ = Math.cos(this.yaw) * cosP;

    if (this.cameraMode === 'fpv') {
      this.desiredCamPos.set(
        this.position.x + Math.sin(this.yaw) * 0.35,
        this.position.y + hoverBob - 0.04,
        this.position.z + Math.cos(this.yaw) * 0.35
      );
      this.desiredLook.set(
        this.desiredCamPos.x + lookDirX * 36,
        this.desiredCamPos.y + lookDirY * 36,
        this.desiredCamPos.z + lookDirZ * 36
      );
      camera.position.lerp(this.desiredCamPos, Math.min(1, dt * 16));
      targetToFollow.lerp(this.desiredLook, Math.min(1, dt * 16));
      camera.lookAt(targetToFollow);
    } else {
      const followBack = 4.6;
      const followUp = 1.65;
      this.desiredCamPos.set(
        this.position.x - Math.sin(this.yaw) * followBack,
        Math.max(minAlt + 0.4, this.position.y + followUp - sinP * 2.2),
        this.position.z - Math.cos(this.yaw) * followBack
      );
      this.desiredLook.set(
        this.position.x + lookDirX * 26,
        this.position.y + lookDirY * 26,
        this.position.z + lookDirZ * 26
      );
      camera.position.lerp(this.desiredCamPos, Math.min(1, dt * 8.5));
      targetToFollow.lerp(this.desiredLook, Math.min(1, dt * 10.5));
      camera.lookAt(targetToFollow);
    }
  }

  public getSnapshot(): DroneSnapshot {
    const groundY = Math.max(WATER_LEVEL, getGroundHeight(this.position.x, this.position.z));
    return {
      active: this.active,
      cameraMode: this.cameraMode,
      returning: this.returning,
      altitude: Math.max(0, this.position.y - groundY),
      speed: this.velocity.length(),
      distanceToPlayer: this.position.distanceTo(this.homePos),
      pos: { x: this.position.x, y: this.position.y, z: this.position.z },
    };
  }

  public dispose(): void {
    window.removeEventListener('keydown', this.onKeyDownBound);
    window.removeEventListener('keyup', this.onKeyUpBound);
    window.removeEventListener('blur', this.onBlurBound);
  }
}
