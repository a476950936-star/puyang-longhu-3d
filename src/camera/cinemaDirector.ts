import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { LonghuWorldModule } from '../zelda/world';

/**
 * 龙湖全自由摄影机与电影运镜导演
 * - 支持全自由阻尼 OrbitControls（超近景 6m ~ 高空 760m，低角度平视 ~ 俯瞰）
 * - 支持「点哪里看哪里」：单击场景任意建筑/水面/船只/桥梁平滑转向聚焦，双击近距离飞抵细看
 * - 支持 W/A/S/D（或方向键）+ Q/E 自由漫游飞行（按住 Shift 加速）
 * - 支持快捷视角平滑过渡（flyTo）、「游龙竹筏」实时跟拍（followRaft）与自动环游运镜
 */
export class CinemaDirector {
  public readonly controls: OrbitControls;
  private autoCinema = false;
  private followRaft = false;
  private playMode = false;
  private droneMode = false;
  private cinemaClock = 0;

  // 平滑过渡飞行状态
  private flyActive = false;
  private flyElapsed = 0;
  private flyDuration = 0.85;
  private readonly flyFromPos = new THREE.Vector3();
  private readonly flyToPos = new THREE.Vector3();
  private readonly flyFromTarget = new THREE.Vector3();
  private readonly flyToTarget = new THREE.Vector3();

  // 键盘自由飞行状态
  private readonly pressedKeys = new Set<string>();
  private readonly onKeyDownBound: (e: KeyboardEvent) => void;
  private readonly onKeyUpBound: (e: KeyboardEvent) => void;
  private readonly onBlurBound: () => void;

  // 复用临时向量，零每帧分配
  private readonly tmpPos = new THREE.Vector3();
  private readonly tmpTarget = new THREE.Vector3();
  private readonly raftPos = new THREE.Vector3();
  private readonly raftTarget = new THREE.Vector3();
  private readonly moveForward = new THREE.Vector3();
  private readonly moveRight = new THREE.Vector3();
  private readonly moveDelta = new THREE.Vector3();
  private readonly focusOffset = new THREE.Vector3();

  constructor(private readonly camera: THREE.PerspectiveCamera, domElement: HTMLElement) {
    this.controls = new OrbitControls(camera, domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.maxPolarAngle = Math.PI * 0.495;
    this.controls.minPolarAngle = 0.04;
    this.controls.minDistance = 6;
    this.controls.maxDistance = 760;
    this.controls.panSpeed = 1.15;
    this.controls.rotateSpeed = 0.85;
    this.controls.zoomSpeed = 1.15;
    this.controls.screenSpacePanning = true;

    // 用户手动拖拽或滚轮时自动交还控制权
    this.controls.addEventListener('start', () => {
      this.autoCinema = false;
      this.followRaft = false;
      this.flyActive = false;
    });

    this.onKeyDownBound = (e: KeyboardEvent) => {
      if (this.playMode || this.droneMode) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const code = e.code;
      if (
        code === 'KeyW' || code === 'KeyA' || code === 'KeyS' || code === 'KeyD' ||
        code === 'KeyQ' || code === 'KeyE' || code === 'ShiftLeft' || code === 'ShiftRight' ||
        code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight'
      ) {
        this.pressedKeys.add(code);
        this.autoCinema = false;
        this.followRaft = false;
        this.flyActive = false;
      }
    };
    this.onKeyUpBound = (e: KeyboardEvent) => {
      this.pressedKeys.delete(e.code);
    };
    this.onBlurBound = () => {
      this.pressedKeys.clear();
    };
    window.addEventListener('keydown', this.onKeyDownBound);
    window.addEventListener('keyup', this.onKeyUpBound);
    window.addEventListener('blur', this.onBlurBound);
  }

  public snapToPose(pos: THREE.Vector3, target: THREE.Vector3): void {
    this.flyActive = false;
    this.camera.position.copy(pos);
    this.controls.target.copy(target);
    this.controls.update();
  }

  public flyToPose(pos: THREE.Vector3, target: THREE.Vector3, duration = 0.85): void {
    this.flyFromPos.copy(this.camera.position);
    this.flyFromTarget.copy(this.controls.target);
    this.flyToPos.copy(pos);
    this.flyToTarget.copy(target);
    this.flyDuration = duration;
    this.flyElapsed = 0;
    this.flyActive = true;
  }

  /**
   * 点哪里看哪里：
   * - closeUp = false（单击）：平滑将焦点转向点击处，距离过远时顺势拉近到舒适观察距离
   * - closeUp = true（双击）：飞抵该建筑/船只/水岸近景细看
   */
  public focusOnPoint(point: THREE.Vector3, closeUp = false): void {
    this.autoCinema = false;
    this.followRaft = false;

    const clampedTarget = this.tmpTarget.set(
      THREE.MathUtils.clamp(point.x, -380, 480),
      THREE.MathUtils.clamp(point.y, 0.5, 95),
      THREE.MathUtils.clamp(point.z, -280, 260)
    );

    this.focusOffset.subVectors(this.camera.position, this.controls.target);
    const currentDist = Math.max(8, this.focusOffset.length());
    const dir = this.focusOffset.normalize();

    let desiredDist: number;
    if (closeUp) {
      desiredDist = 36;
      dir.y = THREE.MathUtils.clamp(dir.y, 0.28, 0.52);
      dir.normalize();
    } else {
      // 单击：保持自然观察距离（若原本很远则优雅拉近至 ~110m，原本较近则维持当前距离）
      desiredDist = currentDist > 135 ? Math.max(95, currentDist * 0.62) : Math.max(22, currentDist);
    }

    this.tmpPos.copy(clampedTarget).addScaledVector(dir, desiredDist);
    const minY = Math.max(4.5, clampedTarget.y + 3.5);
    if (this.tmpPos.y < minY) this.tmpPos.y = minY;

    this.flyToPose(this.tmpPos, clampedTarget, closeUp ? 0.85 : 0.68);
  }

  public setFollowRaft(enabled: boolean): void {
    this.followRaft = enabled;
    if (enabled) {
      this.autoCinema = false;
      this.flyActive = false;
    }
  }

  public isFollowRaft(): boolean {
    return this.followRaft;
  }

  public setAutoCinema(enabled: boolean): void {
    this.autoCinema = enabled;
    if (enabled) {
      this.followRaft = false;
      this.flyActive = false;
      this.cinemaClock = 0;
    }
  }

  public setPlayMode(enabled: boolean): void {
    this.playMode = enabled;
    this.pressedKeys.clear();
    if (enabled) {
      this.autoCinema = false;
      this.followRaft = false;
      this.flyActive = false;
      this.controls.minDistance = 5.5;
      this.controls.maxDistance = 68;
      this.controls.maxPolarAngle = Math.PI * 0.475;
    } else {
      this.controls.minDistance = 6;
      this.controls.maxDistance = 760;
      this.controls.maxPolarAngle = Math.PI * 0.495;
    }
  }

  public setDroneMode(enabled: boolean): void {
    this.droneMode = enabled;
    this.pressedKeys.clear();
    this.controls.enabled = !enabled;
    if (enabled) {
      this.autoCinema = false;
      this.followRaft = false;
      this.flyActive = false;
    }
  }

  public isPlayMode(): boolean {
    return this.playMode;
  }

  public isAutoCinema(): boolean {
    return this.autoCinema;
  }

  public update(dt: number, longhuScene: LonghuWorldModule): void {
    if (this.droneMode) {
      return;
    }
    // WASD / 方向键 + Q/E 自由漫游飞行（仅在非游玩模式下接管）
    if (!this.playMode && this.pressedKeys.size > 0) {
      this.camera.getWorldDirection(this.moveForward);
      this.moveForward.y = 0;
      if (this.moveForward.lengthSq() > 0.0001) this.moveForward.normalize();
      this.moveRight.crossVectors(this.moveForward, THREE.Object3D.DEFAULT_UP).normalize();

      this.moveDelta.set(0, 0, 0);
      if (this.pressedKeys.has('KeyW') || this.pressedKeys.has('ArrowUp')) this.moveDelta.add(this.moveForward);
      if (this.pressedKeys.has('KeyS') || this.pressedKeys.has('ArrowDown')) this.moveDelta.sub(this.moveForward);
      if (this.pressedKeys.has('KeyD') || this.pressedKeys.has('ArrowRight')) this.moveDelta.add(this.moveRight);
      if (this.pressedKeys.has('KeyA') || this.pressedKeys.has('ArrowLeft')) this.moveDelta.sub(this.moveRight);
      if (this.pressedKeys.has('KeyE')) this.moveDelta.y += 0.75;
      if (this.pressedKeys.has('KeyQ')) this.moveDelta.y -= 0.75;

      if (this.moveDelta.lengthSq() > 0.0001) {
        const boost = this.pressedKeys.has('ShiftLeft') || this.pressedKeys.has('ShiftRight') ? 2.2 : 1.0;
        const speed = THREE.MathUtils.clamp(this.camera.position.y * 0.85, 28, 120) * boost;
        this.moveDelta.normalize().multiplyScalar(speed * dt);
        this.camera.position.add(this.moveDelta);
        this.controls.target.add(this.moveDelta);
        if (this.camera.position.y < 3.0) {
          const lift = 3.0 - this.camera.position.y;
          this.camera.position.y = 3.0;
          this.controls.target.y += lift;
        }
      }
    }

    if (this.flyActive) {
      this.flyElapsed += dt;
      const t = Math.min(1, this.flyElapsed / this.flyDuration);
      const eased = t * t * (3 - 2 * t);
      this.camera.position.lerpVectors(this.flyFromPos, this.flyToPos, eased);
      this.controls.target.lerpVectors(this.flyFromTarget, this.flyToTarget, eased);
      if (t >= 1) this.flyActive = false;
      this.controls.update();
      return;
    }

    if (this.followRaft) {
      longhuScene.getDragonRaftCameraPose(this.raftPos, this.raftTarget);
      const alpha = Math.min(1, dt * 3.2);
      this.camera.position.lerp(this.raftPos, alpha);
      this.controls.target.lerp(this.raftTarget, alpha);
      this.controls.update();
      return;
    }

    if (this.autoCinema) {
      this.cinemaClock += dt;
      const pingPong = 0.5 - 0.5 * Math.cos(this.cinemaClock * 0.24);
      this.tmpPos.lerpVectors(longhuScene.cinemaArc.startPos, longhuScene.cinemaArc.endPos, pingPong);
      this.tmpTarget.lerpVectors(longhuScene.cinemaArc.startTarget, longhuScene.cinemaArc.endTarget, pingPong);
      this.camera.position.lerp(this.tmpPos, Math.min(1, dt * 2.2));
      this.controls.target.lerp(this.tmpTarget, Math.min(1, dt * 2.2));
    }

    this.controls.update();
  }

  public dispose(): void {
    window.removeEventListener('keydown', this.onKeyDownBound);
    window.removeEventListener('keyup', this.onKeyUpBound);
    window.removeEventListener('blur', this.onBlurBound);
    this.controls.dispose();
  }
}
