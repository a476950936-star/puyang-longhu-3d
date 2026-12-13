import { FIREWORK_STYLE_LABELS, type FireworkStyle } from './fireworks';
import type { DrivableBoatKind, PlayerActivity, PlayerContextAction, PlayerSnapshot } from './player';

const ACTIVITY_LABELS: Record<PlayerActivity, string> = {
  run: '步行探索',
  swim: '湖中游泳',
  bike: '骑行兜风',
  row: '开船游湖',
  boat_passenger: '双人同乘游船',
  ferry: '摆渡游湖',
  ride_dragon: '乘游龙竹筏',
  fish: '湖边垂钓',
};

const BOAT_LABELS: Record<DrivableBoatKind, string> = {
  duck: '驾驶小黄鸭船',
  swan: '驾驶白天鹅船',
};

const FIREWORK_STYLES: FireworkStyle[] = ['willow', 'heart', 'peony', 'dragon'];

export interface PlayHudCallbacks {
  onExecuteAction: (id: PlayerContextAction['id']) => void;
  onFeedFishBirds: () => void;
  onCycleLightShow: () => void;
  onFireworkSingle: () => void;
  onFireworkShow: () => void;
  onSelectFireworkStyle: (style: FireworkStyle) => void;
  onTeleport: (place: 'dock' | 'island') => void;
  onRecallBoat: () => void;
  onNightFireworkView: () => void;
  onSetNightTime: () => void;
  onOpenWorldMap: () => void;
  onJoystickMove: (nx: number, ny: number) => void;
  onJump: () => void;
  onBikeBell: () => void;
}

/**
 * 游玩模式专属极简悬浮 HUD：
 * - 右上角状态胶囊（位置 + 状态 + 鱼获 + 码头/湖心岛/召小船/切夜景快捷芯片）
 * - 底部胶囊上方语境交互条（钓鱼/上船/摆渡/登龙/放烟花/4造型选择）
 * - 鱼获收集弹出卡 & 手机触屏虚拟摇杆
 */
export class PlayHud {
  private readonly root: HTMLDivElement;
  private readonly statusText: HTMLSpanElement;
  private readonly fishCountText: HTMLSpanElement;
  private readonly cicadaCountText: HTMLSpanElement;
  private readonly contextRow: HTMLDivElement;
  private readonly styleButtons = new Map<FireworkStyle, HTMLButtonElement>();
  private readonly showBtn: HTMLButtonElement;
  private readonly fishToast: HTMLDivElement;
  private readonly noticeToast: HTMLDivElement;
  private noticeTimer: number | null = null;
  private lastActionSig = '';
  private lastCatchShownName = '';
  private lastCatchCount = -1;

  constructor(parent: HTMLElement, private readonly callbacks: PlayHudCallbacks) {
    this.root = document.createElement('div');
    this.root.id = 'play-hud';

    // 1. 右上角状态与快捷传送胶囊
    const topRight = document.createElement('div');
    topRight.className = 'play-top-card';

    const statusLine = document.createElement('div');
    statusLine.className = 'play-status-line';
    this.statusText = document.createElement('span');
    this.statusText.className = 'play-status-text';
    this.fishCountText = document.createElement('span');
    this.fishCountText.className = 'play-fish-badge';
    this.cicadaCountText = document.createElement('span');
    this.cicadaCountText.className = 'play-cicada-badge';
    statusLine.append(this.statusText, this.fishCountText, this.cicadaCountText);

    const quickRow = document.createElement('div');
    quickRow.className = 'play-quick-row';

    const mkQuick = (label: string, title: string, onClick: () => void) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'play-chip-btn';
      b.textContent = label;
      b.title = title;
      b.addEventListener('click', onClick);
      return b;
    };

    const mapChip = mkQuick('🗺 舆图 [M]', '打开濮阳龙湖 3D 俯瞰舆图，一键瞬移全湖地标或好友 (快捷键 M)', () =>
      callbacks.onOpenWorldMap()
    );
    mapChip.classList.add('map-chip');

    quickRow.append(
      mapChip,
      mkQuick('南岸码头', '传送至南岸游船码头', () => callbacks.onTeleport('dock')),
      mkQuick('湖心岛', '传送至生态湖心岛烟花台', () => callbacks.onTeleport('island')),
      mkQuick('召小船', '将游船召回岸边水域', () => callbacks.onRecallBoat()),
      mkQuick('蓝调夜景', '切换至 21:00 蓝调夜景赏烟花与灯光秀', () => callbacks.onSetNightTime()),
      mkQuick('切灯光秀', '切换市政服务中心夜景幕墙节目', () => callbacks.onCycleLightShow()),
      mkQuick('赏景机位', '切到对岸全景看湖心岛烟花', () => callbacks.onNightFireworkView())
    );
    topRight.append(statusLine, quickRow);
    this.root.appendChild(topRight);

    // 2. 底部交互提示条（置于底部控制台正上方）
    const actionWrap = document.createElement('div');
    actionWrap.className = 'play-action-wrap';

    this.contextRow = document.createElement('div');
    this.contextRow.className = 'play-context-row';

    const fwRow = document.createElement('div');
    fwRow.className = 'play-fw-row';

    const feedBtn = document.createElement('button');
    feedBtn.type = 'button';
    feedBtn.className = 'play-action-btn feed-btn';
    feedBtn.textContent = '🍞 喂鱼喂鸟 [C]';
    feedBtn.title = '向湖中抛洒鱼食，吸引浅水鱼群与湖心岛白鸟聚拢';
    feedBtn.addEventListener('click', () => callbacks.onFeedFishBirds());

    const launchBtn = document.createElement('button');
    launchBtn.type = 'button';
    launchBtn.className = 'play-action-btn fw-btn';
    launchBtn.textContent = '[E] 放烟花';
    launchBtn.addEventListener('click', () => callbacks.onFireworkSingle());

    this.showBtn = document.createElement('button');
    this.showBtn.type = 'button';
    this.showBtn.className = 'play-action-btn fw-show-btn';
    this.showBtn.textContent = '[R] 烟花连发秀';
    this.showBtn.addEventListener('click', () => callbacks.onFireworkShow());

    const fwLabel = document.createElement('span');
    fwLabel.className = 'play-fw-label';
    fwLabel.textContent = '🎆 烟花造型：';

    fwRow.append(feedBtn, launchBtn, this.showBtn, fwLabel);
    for (const style of FIREWORK_STYLES) {
      const sb = document.createElement('button');
      sb.type = 'button';
      sb.className = 'play-style-chip';
      sb.textContent = FIREWORK_STYLE_LABELS[style];
      sb.title = `点击立刻燃放「${FIREWORK_STYLE_LABELS[style]}」造型烟花`;
      sb.addEventListener('click', () => callbacks.onSelectFireworkStyle(style));
      this.styleButtons.set(style, sb);
      fwRow.appendChild(sb);
    }

    const hintLine = document.createElement('div');
    hintLine.className = 'play-hint-line';
    hintLine.textContent = 'WASD 移动 · F 互动(单车/船/同乘/游龙/捉蝉) · V 击掌 · X 牵手 · Z 双人合拍 · M 舆图 · Y 聊天';

    actionWrap.append(this.contextRow, fwRow, hintLine);
    this.root.appendChild(actionWrap);

    // 3. 鱼获与操作轻提示条
    this.fishToast = document.createElement('div');
    this.fishToast.className = 'play-fish-toast';
    this.fishToast.hidden = true;
    this.root.appendChild(this.fishToast);

    this.noticeToast = document.createElement('div');
    this.noticeToast.className = 'play-notice-toast';
    this.noticeToast.hidden = true;
    this.root.appendChild(this.noticeToast);

    // 4. 移动端触屏虚拟摇杆 + 跳跃键
    const touchWrap = document.createElement('div');
    touchWrap.className = 'play-touch-controls';

    const joyBase = document.createElement('div');
    joyBase.className = 'joy-base';
    const joyKnob = document.createElement('div');
    joyKnob.className = 'joy-knob';
    joyBase.appendChild(joyKnob);

    let joyActiveId: number | null = null;
    const resetJoy = () => {
      joyActiveId = null;
      joyKnob.style.transform = 'translate(0px, 0px)';
      callbacks.onJoystickMove(0, 0);
    };
    const updateJoy = (clientX: number, clientY: number) => {
      const rect = joyBase.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const maxR = rect.width * 0.38;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const len = Math.hypot(dx, dy);
      if (len > maxR && len > 0) {
        dx = (dx / len) * maxR;
        dy = (dy / len) * maxR;
      }
      joyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      callbacks.onJoystickMove(dx / maxR, dy / maxR);
    };
    joyBase.addEventListener('pointerdown', (e) => {
      joyActiveId = e.pointerId;
      joyBase.setPointerCapture(e.pointerId);
      updateJoy(e.clientX, e.clientY);
    });
    joyBase.addEventListener('pointermove', (e) => {
      if (e.pointerId === joyActiveId) updateJoy(e.clientX, e.clientY);
    });
    joyBase.addEventListener('pointerup', (e) => {
      if (e.pointerId === joyActiveId) resetJoy();
    });
    joyBase.addEventListener('pointercancel', resetJoy);

    const jumpBtn = document.createElement('button');
    jumpBtn.type = 'button';
    jumpBtn.className = 'touch-jump-btn';
    jumpBtn.textContent = '跳 / 提竿';
    jumpBtn.addEventListener('click', () => callbacks.onJump());

    const bellBtn = document.createElement('button');
    bellBtn.type = 'button';
    bellBtn.className = 'touch-bell-btn';
    bellBtn.textContent = '🔔 车铃';
    bellBtn.addEventListener('click', () => callbacks.onBikeBell());

    touchWrap.append(joyBase, jumpBtn, bellBtn);
    this.root.appendChild(touchWrap);

    parent.appendChild(this.root);
  }

  public showNotice(text: string): void {
    this.noticeToast.textContent = text;
    this.noticeToast.hidden = false;
    if (this.noticeTimer !== null) window.clearTimeout(this.noticeTimer);
    this.noticeTimer = window.setTimeout(() => {
      this.noticeToast.hidden = true;
    }, 2400);
  }

  public sync(snap: PlayerSnapshot): void {
    document.body.classList.toggle('play-mode-active', snap.playMode);
    document.body.classList.toggle('bike-mode-active', snap.playMode && snap.activity === 'bike');
    if (!snap.playMode) return;

    const actText = snap.activity === 'row' ? BOAT_LABELS[snap.boatKind] : ACTIVITY_LABELS[snap.activity];
    this.statusText.textContent = `${snap.locationName} · ${actText}`;
    this.fishCountText.textContent = `🐟 ${snap.totalFishCaught}`;
    this.cicadaCountText.textContent = `🪲 ${snap.cicadaCount}`;

    this.styleButtons.forEach((btn, style) => {
      btn.classList.toggle('active', style === snap.fireworkStyle);
    });
    this.showBtn.classList.toggle('active', snap.showActive);

    const sig = snap.actions.map((a) => `${a.id}:${a.label}:${Boolean(a.highlight)}`).join('|');
    if (sig !== this.lastActionSig) {
      this.lastActionSig = sig;
      this.contextRow.innerHTML = '';
      for (const act of snap.actions) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `play-action-btn${act.highlight ? ' highlight' : ''}`;
        b.textContent = `[${act.keyHint}] ${act.label}`;
        b.addEventListener('click', () => this.callbacks.onExecuteAction(act.id));
        this.contextRow.appendChild(b);
      }
    }

    if (snap.fishPhase === 'caught' && snap.lastCatch) {
      if (snap.totalFishCaught !== this.lastCatchCount || snap.lastCatch.name !== this.lastCatchShownName) {
        this.lastCatchCount = snap.totalFishCaught;
        this.lastCatchShownName = snap.lastCatch.name;
        this.fishToast.innerHTML = `<span class="fish-tag" style="color:${snap.lastCatch.color}">【${snap.lastCatch.rarity}】</span> 钓到了 <strong>${snap.lastCatch.name}</strong>！（累计 ${snap.totalFishCaught} 条）`;
      }
      this.fishToast.hidden = false;
    } else {
      this.fishToast.hidden = true;
    }
  }
}
