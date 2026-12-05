import type { DroneCameraMode, DroneSnapshot } from './drone';

export interface DroneHudCallbacks {
  onToggleCameraMode: () => void;
  onReturnHome: () => void;
  onExitDrone: () => void;
  onJoystickMove: (nx: number, ny: number) => void;
  onVerticalInput: (v: number) => void;
}

/**
 * 无人机航拍取景框 HUD：
 * - 四角极简半透明航拍角标 + 顶部遥测胶囊（ALT / SPD / DIST / REC）
 * - 底部切视角/返航/收起按钮 + 手机左下角摇杆 & 右下偏内侧升降键（避让右侧控制栏）
 */
export class DroneHud {
  private readonly root: HTMLDivElement;
  private readonly telemetryEl: HTMLSpanElement;
  private readonly camModeBtn: HTMLButtonElement;
  private readonly rthBtn: HTMLButtonElement;

  constructor(parent: HTMLElement, callbacks: DroneHudCallbacks) {
    this.root = document.createElement('div');
    this.root.id = 'drone-hud';

    // 1. 四角极简航拍取景框线
    const frame = document.createElement('div');
    frame.className = 'drone-viewfinder';
    for (const cls of ['tl', 'tr', 'bl', 'br']) {
      const corner = document.createElement('span');
      corner.className = `vf-corner ${cls}`;
      frame.appendChild(corner);
    }
    const cross = document.createElement('span');
    cross.className = 'vf-crosshair';
    frame.appendChild(cross);
    this.root.appendChild(frame);

    // 2. 顶部遥测信息胶囊
    const topTelemetry = document.createElement('div');
    topTelemetry.className = 'drone-telemetry-pill';
    const recDot = document.createElement('span');
    recDot.className = 'drone-rec-dot';
    this.telemetryEl = document.createElement('span');
    this.telemetryEl.textContent = 'ALT 0.0m · SPD 0.0m/s · DIST 0m · REC';
    topTelemetry.append(recDot, this.telemetryEl);
    this.root.appendChild(topTelemetry);

    // 3. 底部居中模式开关 + 按键提示
    const bottomWrap = document.createElement('div');
    bottomWrap.className = 'drone-bottom-wrap';

    const btnRow = document.createElement('div');
    btnRow.className = 'drone-btn-row';

    this.camModeBtn = document.createElement('button');
    this.camModeBtn.type = 'button';
    this.camModeBtn.className = 'play-action-btn highlight';
    this.camModeBtn.textContent = '[V] 切换 FPV 航拍';
    this.camModeBtn.addEventListener('click', () => callbacks.onToggleCameraMode());

    this.rthBtn = document.createElement('button');
    this.rthBtn.type = 'button';
    this.rthBtn.className = 'play-action-btn';
    this.rthBtn.textContent = '[R] 一键返航';
    this.rthBtn.addEventListener('click', () => callbacks.onReturnHome());

    const exitBtn = document.createElement('button');
    exitBtn.type = 'button';
    exitBtn.className = 'play-action-btn';
    exitBtn.textContent = '收起无人机';
    exitBtn.addEventListener('click', () => callbacks.onExitDrone());

    btnRow.append(this.camModeBtn, this.rthBtn, exitBtn);

    const hint = document.createElement('div');
    hint.className = 'play-hint-line';
    hint.textContent = 'WASD 飞行 · Space/E 上升 · Shift/Q 下降 · 拖拽调云台 · V 切视角 · R 返航 · H 隐UI';

    bottomWrap.append(btnRow, hint);
    this.root.appendChild(bottomWrap);

    // 4. 手机端左下角飞行摇杆 + 右下角偏内侧升降键（绝不与右侧操控栏重合）
    const touchWrap = document.createElement('div');
    touchWrap.className = 'drone-touch-controls';

    const joyBase = document.createElement('div');
    joyBase.className = 'joy-base drone-joy';
    const joyKnob = document.createElement('div');
    joyKnob.className = 'joy-knob';
    joyBase.appendChild(joyKnob);

    let joyId: number | null = null;
    const resetJoy = () => {
      joyId = null;
      joyKnob.style.transform = 'translate(0px, 0px)';
      callbacks.onJoystickMove(0, 0);
    };
    const updateJoy = (cxIn: number, cyIn: number) => {
      const rect = joyBase.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const maxR = rect.width * 0.38;
      let dx = cxIn - cx;
      let dy = cyIn - cy;
      const len = Math.hypot(dx, dy);
      if (len > maxR && len > 0) {
        dx = (dx / len) * maxR;
        dy = (dy / len) * maxR;
      }
      joyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      callbacks.onJoystickMove(dx / maxR, dy / maxR);
    };
    joyBase.addEventListener('pointerdown', (e) => {
      joyId = e.pointerId;
      joyBase.setPointerCapture(e.pointerId);
      updateJoy(e.clientX, e.clientY);
    });
    joyBase.addEventListener('pointermove', (e) => {
      if (e.pointerId === joyId) updateJoy(e.clientX, e.clientY);
    });
    joyBase.addEventListener('pointerup', (e) => {
      if (e.pointerId === joyId) resetJoy();
    });
    joyBase.addEventListener('pointercancel', resetJoy);

    const elevCol = document.createElement('div');
    elevCol.className = 'drone-elev-col';

    const mkElevBtn = (label: string, val: number) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'drone-elev-btn';
      b.textContent = label;
      b.addEventListener('pointerdown', () => callbacks.onVerticalInput(val));
      b.addEventListener('pointerup', () => callbacks.onVerticalInput(0));
      b.addEventListener('pointercancel', () => callbacks.onVerticalInput(0));
      b.addEventListener('pointerleave', () => callbacks.onVerticalInput(0));
      return b;
    };
    elevCol.append(mkElevBtn('▲ 升', 1), mkElevBtn('▼ 降', -1));

    touchWrap.append(joyBase, elevCol);
    this.root.appendChild(touchWrap);

    parent.appendChild(this.root);
  }

  public sync(snap: DroneSnapshot): void {
    document.body.classList.toggle('drone-mode-active', snap.active);
    if (!snap.active) return;

    this.telemetryEl.textContent = `ALT ${snap.altitude.toFixed(1)}m · SPD ${snap.speed.toFixed(1)}m/s · DIST ${Math.round(snap.distanceToPlayer)}m · REC`;
    const modeLabel: Record<DroneCameraMode, string> = {
      chase: '[V] 切换 FPV 航拍',
      fpv: '[V] 切回第三人称跟飞',
    };
    this.camModeBtn.textContent = modeLabel[snap.cameraMode];
    this.rthBtn.classList.toggle('active', snap.returning);
    this.rthBtn.textContent = snap.returning ? '正在自动返航...' : '[R] 一键返航';
  }
}
