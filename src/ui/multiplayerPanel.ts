import * as THREE from 'three';
import {
  HERO_PALETTES,
  MP_EMOTES,
  MP_ROOM_PRESETS,
  generatePrivateRoomId,
  type ChatFeedItem,
  type MpEmoteId,
  type MultiplayerSnapshot,
  type RemotePeerSummary,
} from '../multiplayer/multiplayerClient';
import type { HeroAnimState } from '../zelda/heroModel';
import type { ProjectedPeerLabel } from '../zelda/remotePlayers';

export interface MultiplayerPanelCallbacks {
  onToggleEnabled: (enabled: boolean) => void;
  onUpdateProfile: (name: string, colorIdx: number) => void;
  onSwitchRoom: (roomId: string) => void;
  onCopyInviteUrl: () => string;
  onSendChat: (message: string) => void;
  onSendEmote: (emote: MpEmoteId) => void;
  onWarpToPeer: (peerId: string) => void;
  onWarpToPoint: (x: number, z: number, label: string) => void;
  onHighFivePeerById: (peerId: string) => void;
  onHoldHandById: (peerId: string) => void;
  onDuoPoseById: (peerId: string) => void;
  onBoardCoopBoatById: (peerId: string) => void;
  onSyncEnvToRoom: () => void;
  onTriggerRally: () => void;
  onTriggerCountdownFireworks: () => void;
  onCapturePostcard: () => void;
  onOpenWardrobe: () => void;
  getSelfStats: () => { fc: number; cc: number; hf: number };
  getSelfWorldPos: () => THREE.Vector3;
  getLatestSnapshot?: () => MultiplayerSnapshot;
}

const ACT_SHORT_LABELS: Record<HeroAnimState, string> = {
  idle: '漫步中',
  run: '步行探索',
  swim: '湖中游泳',
  bike: '骑共享单车',
  drone: '放飞无人机',
  row: '开船游湖',
  boat_passenger: '双人同乘游船',
  ferry: '乘摆渡船',
  ride_dragon: '乘游龙竹筏',
  fish: '湖边垂钓',
};

/**
 * 多人联机 UI 面板：
 * - 顶部在线状态胶囊
 * - 左下角可折叠实时聊天与表情浮窗
 * - 原生 <dialog closedby="any"> 房间/换装/找好友弹窗（带 Safari closedBy 降级）
 * - 3D 玩家头顶昵称与聊天/表情气泡投影池
 */
export class MultiplayerPanel {
  private readonly statusPill: HTMLDivElement;
  private readonly dotEl: HTMLSpanElement;
  private readonly statusOnlineText: HTMLSpanElement;
  private readonly statusRoomText: HTMLSpanElement;
  private readonly chatToggleBtn: HTMLButtonElement;
  private readonly unreadBadge: HTMLSpanElement;

  private readonly chatDrawer: HTMLElement;
  private readonly chatList: HTMLDivElement;
  private readonly chatInput: HTMLInputElement;
  private chatCollapsed: boolean;
  private unreadCount = 0;

  private readonly dialog: HTMLDialogElement;
  private readonly connText: HTMLSpanElement;
  private readonly connToggleBtn: HTMLButtonElement;
  private readonly nameInput: HTMLInputElement;
  private readonly paletteButtons: HTMLButtonElement[] = [];
  private readonly roomButtons = new Map<string, HTMLButtonElement>();
  private readonly customRoomInput: HTMLInputElement;
  private readonly copyInviteBtn: HTMLButtonElement;
  private readonly peerListEl: HTMLDivElement;
  private copyTimer: number | null = null;

  private readonly rallyBanner: HTMLDivElement;
  private readonly rallyTextEl: HTMLSpanElement;
  private rallyTarget: { x: number; z: number; label: string } | null = null;
  private rallyHideTimer: number | null = null;

  private readonly poseBanner: HTMLDivElement;
  private readonly poseTextEl: HTMLSpanElement;
  private poseHideTimer: number | null = null;

  private readonly countdownOverlay: HTMLDivElement;
  private readonly countdownNumEl: HTMLDivElement;
  private readonly countdownSubEl: HTMLDivElement;
  private countdownTimers: number[] = [];

  private readonly labelLayer: HTMLDivElement;
  private readonly labelPool: Array<{
    wrap: HTMLDivElement;
    bubble: HTMLDivElement;
    tag: HTMLDivElement;
    dot: HTMLSpanElement;
    nameSpan: HTMLSpanElement;
  }> = [];
  private readonly tmpProj = new THREE.Vector3();
  private readonly selfLabelPos = new THREE.Vector3();

  private selfBubbleText: string | null = null;
  private selfBubbleUntil = 0;
  private lastSnap: MultiplayerSnapshot | null = null;
  private selectedColorIdx = 0;

  constructor(parent: HTMLElement, private readonly callbacks: MultiplayerPanelCallbacks) {
    this.chatCollapsed = window.innerWidth <= 960;

    // 1. 3D 玩家头顶昵称与气泡投影层
    this.labelLayer = document.createElement('div');
    this.labelLayer.className = 'mp-label-layer';
    parent.appendChild(this.labelLayer);

    // 2. 顶部紧凑在线状态胶囊
    this.statusPill = document.createElement('div');
    this.statusPill.className = 'mp-status-pill';

    const roomOpenBtn = document.createElement('button');
    roomOpenBtn.type = 'button';
    roomOpenBtn.className = 'mp-status-main-btn';
    roomOpenBtn.title = '打开多人联机房间、换装与好友列表';
    roomOpenBtn.addEventListener('click', () => this.openDialog());

    this.dotEl = document.createElement('span');
    this.dotEl.className = 'mp-conn-dot connecting';

    this.statusOnlineText = document.createElement('span');
    this.statusOnlineText.className = 'mp-online-text';
    this.statusOnlineText.textContent = '在线 1人';

    this.statusRoomText = document.createElement('span');
    this.statusRoomText.className = 'mp-room-chip';
    this.statusRoomText.textContent = '公共大厅';

    roomOpenBtn.append(this.dotEl, this.statusOnlineText, this.statusRoomText);

    this.chatToggleBtn = document.createElement('button');
    this.chatToggleBtn.type = 'button';
    this.chatToggleBtn.className = 'mp-chat-toggle-btn';
    this.chatToggleBtn.title = '展开或收起龙湖实时聊天';
    this.chatToggleBtn.innerHTML = '💬';
    this.unreadBadge = document.createElement('span');
    this.unreadBadge.className = 'mp-unread-badge';
    this.unreadBadge.hidden = true;
    this.chatToggleBtn.appendChild(this.unreadBadge);
    this.chatToggleBtn.addEventListener('click', () => this.setChatCollapsed(!this.chatCollapsed));

    this.statusPill.append(roomOpenBtn, this.chatToggleBtn);
    parent.appendChild(this.statusPill);

    // 3. 左下角可折叠实时聊天与快捷表情浮窗
    this.chatDrawer = document.createElement('section');
    this.chatDrawer.className = 'mp-chat-drawer';
    this.chatDrawer.setAttribute('aria-label', '龙湖多人实时聊天');

    const chatHead = document.createElement('div');
    chatHead.className = 'mp-chat-head';
    const chatTitle = document.createElement('span');
    chatTitle.textContent = '🌐 龙湖同行频道';
    const chatHeadBtns = document.createElement('div');
    chatHeadBtns.className = 'mp-chat-head-btns';

    const wardrobeMiniBtn = document.createElement('button');
    wardrobeMiniBtn.type = 'button';
    wardrobeMiniBtn.className = 'mp-mini-btn';
    wardrobeMiniBtn.textContent = '👗换装';
    wardrobeMiniBtn.addEventListener('click', () => this.callbacks.onOpenWardrobe());

    const roomMiniBtn = document.createElement('button');
    roomMiniBtn.type = 'button';
    roomMiniBtn.className = 'mp-mini-btn';
    roomMiniBtn.textContent = '换房';
    roomMiniBtn.addEventListener('click', () => this.openDialog());

    const foldBtn = document.createElement('button');
    foldBtn.type = 'button';
    foldBtn.className = 'mp-mini-btn';
    foldBtn.textContent = '收起';
    foldBtn.addEventListener('click', () => this.setChatCollapsed(true));

    chatHeadBtns.append(wardrobeMiniBtn, roomMiniBtn, foldBtn);
    chatHead.append(chatTitle, chatHeadBtns);

    this.chatList = document.createElement('div');
    this.chatList.className = 'mp-chat-list';
    this.chatList.setAttribute('aria-live', 'polite');

    const groupActionRow = document.createElement('div');
    groupActionRow.className = 'mp-group-action-row';

    const rallyBtn = document.createElement('button');
    rallyBtn.type = 'button';
    rallyBtn.className = 'mp-group-btn';
    rallyBtn.textContent = '📣 召唤集结';
    rallyBtn.title = '在当前位置升起冲天光柱，召唤全房旅人一键汇合';
    rallyBtn.addEventListener('click', () => this.callbacks.onTriggerRally());

    const countdownBtn = document.createElement('button');
    countdownBtn.type = 'button';
    countdownBtn.className = 'mp-group-btn';
    countdownBtn.textContent = '🎇 倒计时烟花';
    countdownBtn.title = '发起全房同步 3-2-1 烟花大齐放';
    countdownBtn.addEventListener('click', () => this.callbacks.onTriggerCountdownFireworks());

    const photoBtn = document.createElement('button');
    photoBtn.type = 'button';
    photoBtn.className = 'mp-group-btn highlight';
    photoBtn.textContent = '📸 同行合影';
    photoBtn.title = '拍摄并生成濮阳龙湖 3D 同游纪念明信片';
    photoBtn.addEventListener('click', () => this.callbacks.onCapturePostcard());

    groupActionRow.append(rallyBtn, countdownBtn, photoBtn);

    const emoteRow = document.createElement('div');
    emoteRow.className = 'mp-emote-row';
    for (const em of MP_EMOTES) {
      const eb = document.createElement('button');
      eb.type = 'button';
      eb.className = 'mp-emote-btn';
      eb.textContent = em.icon;
      eb.title = em.label;
      eb.setAttribute('aria-label', em.label);
      eb.addEventListener('click', () => this.callbacks.onSendEmote(em.id));
      emoteRow.appendChild(eb);
    }

    const inputRow = document.createElement('form');
    inputRow.className = 'mp-chat-form';
    this.chatInput = document.createElement('input');
    this.chatInput.type = 'text';
    this.chatInput.maxLength = 60;
    this.chatInput.className = 'mp-chat-input';
    this.chatInput.placeholder = '打招呼或约好友看烟花 (Y键输入)';
    this.chatInput.setAttribute('aria-label', '输入聊天消息');

    const sendBtn = document.createElement('button');
    sendBtn.type = 'submit';
    sendBtn.className = 'mp-send-btn';
    sendBtn.textContent = '发送';

    inputRow.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = this.chatInput.value.trim();
      if (!text) return;
      this.chatInput.value = '';
      this.callbacks.onSendChat(text);
    });
    inputRow.append(this.chatInput, sendBtn);

    this.chatDrawer.append(chatHead, this.chatList, groupActionRow, emoteRow, inputRow);
    parent.appendChild(this.chatDrawer);
    this.applyChatCollapsedState();

    // 3b. 顶部全房集结通知横幅
    this.rallyBanner = document.createElement('div');
    this.rallyBanner.className = 'mp-rally-banner';
    this.rallyBanner.hidden = true;
    this.rallyTextEl = document.createElement('span');
    this.rallyTextEl.className = 'mp-rally-text';
    const rallyGoBtn = document.createElement('button');
    rallyGoBtn.type = 'button';
    rallyGoBtn.className = 'mp-warp-btn';
    rallyGoBtn.textContent = '🎯 一键汇合';
    rallyGoBtn.addEventListener('click', () => {
      if (!this.rallyTarget) return;
      const t = this.rallyTarget;
      this.rallyBanner.hidden = true;
      this.callbacks.onWarpToPoint(t.x, t.z, t.label);
    });
    const rallyCloseBtn = document.createElement('button');
    rallyCloseBtn.type = 'button';
    rallyCloseBtn.className = 'mp-rally-close';
    rallyCloseBtn.setAttribute('aria-label', '关闭集结提醒');
    rallyCloseBtn.textContent = '×';
    rallyCloseBtn.addEventListener('click', () => {
      this.rallyBanner.hidden = true;
    });
    this.rallyBanner.append(this.rallyTextEl, rallyGoBtn, rallyCloseBtn);
    parent.appendChild(this.rallyBanner);

    // 3b-2. 双人合拍定格快捷拍照横幅
    this.poseBanner = document.createElement('div');
    this.poseBanner.className = 'mp-rally-banner mp-pose-banner';
    this.poseBanner.hidden = true;
    this.poseTextEl = document.createElement('span');
    this.poseTextEl.className = 'mp-rally-text';
    const posePhotoBtn = document.createElement('button');
    posePhotoBtn.type = 'button';
    posePhotoBtn.className = 'mp-warp-btn';
    posePhotoBtn.textContent = '📸 定格拍明信片';
    posePhotoBtn.addEventListener('click', () => {
      this.poseBanner.hidden = true;
      this.callbacks.onCapturePostcard();
    });
    const poseCloseBtn = document.createElement('button');
    poseCloseBtn.type = 'button';
    poseCloseBtn.className = 'mp-rally-close';
    poseCloseBtn.setAttribute('aria-label', '关闭合拍提示');
    poseCloseBtn.textContent = '×';
    poseCloseBtn.addEventListener('click', () => {
      this.poseBanner.hidden = true;
    });
    this.poseBanner.append(this.poseTextEl, posePhotoBtn, poseCloseBtn);
    parent.appendChild(this.poseBanner);

    // 3c. 全房同步烟花倒计时中央动效
    this.countdownOverlay = document.createElement('div');
    this.countdownOverlay.className = 'mp-countdown-overlay';
    this.countdownOverlay.hidden = true;
    this.countdownNumEl = document.createElement('div');
    this.countdownNumEl.className = 'mp-countdown-num';
    this.countdownSubEl = document.createElement('div');
    this.countdownSubEl.className = 'mp-countdown-sub';
    this.countdownOverlay.append(this.countdownNumEl, this.countdownSubEl);
    parent.appendChild(this.countdownOverlay);

    // 4. 原生 <dialog closedby="any"> 多人房间与形象弹窗
    this.dialog = document.createElement('dialog');
    this.dialog.className = 'mp-dialog';
    this.dialog.setAttribute('closedby', 'any');
    this.dialog.setAttribute('aria-labelledby', 'mp-dialog-title');

    this.dialog.addEventListener('close', () => {
      this.dialog.returnValue = '';
    });

    // Safari 等不支持 closedby="any" 的浏览器降级 light-dismiss
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = this.dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      this.dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      this.dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) {
          this.dialog.close();
        }
      });
    }

    const dlgHead = document.createElement('div');
    dlgHead.className = 'mp-dlg-head';
    const dlgTitle = document.createElement('h1');
    dlgTitle.id = 'mp-dialog-title';
    dlgTitle.className = 'mp-dlg-title';
    dlgTitle.textContent = '🌐 龙湖多人联机大厅';

    const closeForm = document.createElement('form');
    closeForm.method = 'dialog';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'submit';
    closeBtn.className = 'mp-close-btn';
    closeBtn.setAttribute('aria-label', '关闭多人联机弹窗');
    closeBtn.textContent = '×';
    closeForm.appendChild(closeBtn);
    dlgHead.append(dlgTitle, closeForm);

    // 连接状态条
    const connBar = document.createElement('div');
    connBar.className = 'mp-conn-bar';
    this.connText = document.createElement('span');
    this.connText.className = 'mp-conn-label';
    this.connToggleBtn = document.createElement('button');
    this.connToggleBtn.type = 'button';
    this.connToggleBtn.className = 'mp-chip-btn';
    this.connToggleBtn.addEventListener('click', () => {
      const enabled = this.lastSnap?.enabled ?? true;
      this.callbacks.onToggleEnabled(!enabled);
    });
    connBar.append(this.connText, this.connToggleBtn);

    // 我的形象与昵称
    const profileSec = document.createElement('div');
    profileSec.className = 'mp-dlg-section';
    const profileLabel = document.createElement('div');
    profileLabel.className = 'mp-sec-label';
    profileLabel.textContent = '我的旅人形象';

    const profileRow = document.createElement('div');
    profileRow.className = 'mp-profile-row';
    this.nameInput = document.createElement('input');
    this.nameInput.type = 'text';
    this.nameInput.maxLength = 12;
    this.nameInput.autofocus = true;
    this.nameInput.className = 'mp-text-input';
    this.nameInput.placeholder = '输入昵称 (最多12字)';
    this.nameInput.setAttribute('aria-label', '旅人昵称');

    const saveNameBtn = document.createElement('button');
    saveNameBtn.type = 'button';
    saveNameBtn.className = 'mp-chip-btn primary';
    saveNameBtn.textContent = '更新昵称';
    saveNameBtn.addEventListener('click', () => {
      this.callbacks.onUpdateProfile(this.nameInput.value, this.selectedColorIdx);
    });
    this.nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.callbacks.onUpdateProfile(this.nameInput.value, this.selectedColorIdx);
      }
    });
    profileRow.append(this.nameInput, saveNameBtn);

    const paletteRow = document.createElement('div');
    paletteRow.className = 'mp-palette-row';
    HERO_PALETTES.forEach((pal, idx) => {
      const pb = document.createElement('button');
      pb.type = 'button';
      pb.className = 'mp-swatch-btn';
      pb.style.setProperty('--swatch', pal.swatch);
      pb.title = pal.name;
      pb.setAttribute('aria-label', `配色：${pal.name}`);
      pb.addEventListener('click', () => {
        this.selectedColorIdx = idx;
        this.callbacks.onUpdateProfile(this.nameInput.value, idx);
      });
      this.paletteButtons.push(pb);
      paletteRow.appendChild(pb);
    });
    const openWardrobeBtn = document.createElement('button');
    openWardrobeBtn.type = 'button';
    openWardrobeBtn.className = 'mp-chip-btn primary';
    openWardrobeBtn.textContent = '👗 进入 3D 换装间（定制性别/帽/镜/衣/鞋/配饰）';
    openWardrobeBtn.addEventListener('click', () => {
      this.closeDialog();
      this.callbacks.onOpenWardrobe();
    });

    profileSec.append(profileLabel, profileRow, paletteRow, openWardrobeBtn);

    // 房间切换与邀请链接
    const roomSec = document.createElement('div');
    roomSec.className = 'mp-dlg-section';
    const roomLabel = document.createElement('div');
    roomLabel.className = 'mp-sec-label';
    roomLabel.textContent = '房间频道与邀请好友';

    const roomPresetRow = document.createElement('div');
    roomPresetRow.className = 'mp-room-preset-row';
    for (const rp of MP_ROOM_PRESETS) {
      const rb = document.createElement('button');
      rb.type = 'button';
      rb.className = 'mp-chip-btn';
      rb.textContent = rp.name;
      rb.addEventListener('click', () => this.callbacks.onSwitchRoom(rp.id));
      this.roomButtons.set(rp.id, rb);
      roomPresetRow.appendChild(rb);
    }

    const privBtn = document.createElement('button');
    privBtn.type = 'button';
    privBtn.className = 'mp-chip-btn';
    privBtn.textContent = '✨ 新建私密房';
    privBtn.addEventListener('click', () => {
      this.callbacks.onSwitchRoom(generatePrivateRoomId());
    });
    roomPresetRow.appendChild(privBtn);

    const customRoomRow = document.createElement('div');
    customRoomRow.className = 'mp-profile-row';
    this.customRoomInput = document.createElement('input');
    this.customRoomInput.type = 'text';
    this.customRoomInput.maxLength = 24;
    this.customRoomInput.className = 'mp-text-input';
    this.customRoomInput.placeholder = '输入房号快速汇合 (如 lh-2026)';
    this.customRoomInput.setAttribute('aria-label', '自定义房号');

    const joinRoomBtn = document.createElement('button');
    joinRoomBtn.type = 'button';
    joinRoomBtn.className = 'mp-chip-btn';
    joinRoomBtn.textContent = '加入房间';
    joinRoomBtn.addEventListener('click', () => {
      const val = this.customRoomInput.value.trim();
      if (val) this.callbacks.onSwitchRoom(val);
    });
    customRoomRow.append(this.customRoomInput, joinRoomBtn);

    this.copyInviteBtn = document.createElement('button');
    this.copyInviteBtn.type = 'button';
    this.copyInviteBtn.className = 'mp-invite-btn';
    this.copyInviteBtn.textContent = '📋 复制联机邀请链接（发给好友即刻同游）';
    this.copyInviteBtn.addEventListener('click', () => void this.copyInvite());

    const envSyncBtn = document.createElement('button');
    envSyncBtn.type = 'button';
    envSyncBtn.className = 'mp-chip-btn';
    envSyncBtn.textContent = '🌤 同步当前昼夜/四季/天气给全房（个人仍可随时自调）';
    envSyncBtn.addEventListener('click', () => {
      this.closeDialog();
      this.callbacks.onSyncEnvToRoom();
    });

    roomSec.append(roomLabel, roomPresetRow, customRoomRow, this.copyInviteBtn, envSyncBtn);

    // 在线玩家列表
    const peersSec = document.createElement('div');
    peersSec.className = 'mp-dlg-section';
    const peersLabel = document.createElement('div');
    peersLabel.className = 'mp-sec-label';
    peersLabel.textContent = '🏆 本房同游小擂台（钓鱼 · 照金蝉 · 击掌默契）';

    this.peerListEl = document.createElement('div');
    this.peerListEl.className = 'mp-peer-list';
    peersSec.append(peersLabel, this.peerListEl);

    this.dialog.append(dlgHead, connBar, profileSec, roomSec, peersSec);
    parent.appendChild(this.dialog);
  }

  public openDialog(): void {
    if (!this.dialog.open) {
      const fresh = this.callbacks.getLatestSnapshot?.() ?? this.lastSnap;
      if (fresh) this.syncSnapshot(fresh);
      this.dialog.showModal();
    }
  }

  public closeDialog(): void {
    if (this.dialog.open) {
      this.dialog.close();
    }
  }

  public focusChatInput(): void {
    this.setChatCollapsed(false);
    this.chatInput.focus();
  }

  public setChatCollapsed(collapsed: boolean): void {
    this.chatCollapsed = collapsed;
    if (!collapsed) {
      this.unreadCount = 0;
      this.unreadBadge.hidden = true;
    }
    this.applyChatCollapsedState();
  }

  private applyChatCollapsedState(): void {
    this.chatDrawer.classList.toggle('collapsed', this.chatCollapsed);
    this.chatToggleBtn.classList.toggle('active', !this.chatCollapsed);
  }

  public showSelfBubble(text: string, durationMs = 4500): void {
    this.selfBubbleText = text;
    this.selfBubbleUntil = performance.now() + durationMs;
  }

  public showRallyBanner(opts: { senderName: string; placeName: string; x: number; z: number }): void {
    this.rallyTarget = { x: opts.x, z: opts.z, label: `${opts.senderName} · ${opts.placeName}` };
    this.rallyTextEl.textContent = `📣「${opts.senderName}」在【${opts.placeName}】发起了全房集结！`;
    this.rallyBanner.hidden = false;
    if (this.rallyHideTimer !== null) window.clearTimeout(this.rallyHideTimer);
    this.rallyHideTimer = window.setTimeout(() => {
      this.rallyBanner.hidden = true;
    }, 16000);
  }

  public showDuoPoseBanner(text: string): void {
    this.poseTextEl.textContent = text;
    this.poseBanner.hidden = false;
    if (this.poseHideTimer !== null) window.clearTimeout(this.poseHideTimer);
    this.poseHideTimer = window.setTimeout(() => {
      this.poseBanner.hidden = true;
    }, 7000);
  }

  public runFireworkCountdown(senderName: string, placeName: string, onFire: () => void): void {
    this.countdownTimers.forEach((id) => window.clearTimeout(id));
    this.countdownTimers = [];
    this.countdownOverlay.hidden = false;
    const steps: Array<{ delay: number; num: string; sub: string; fire?: boolean }> = [
      { delay: 0, num: '3', sub: `🎇「${senderName}」邀请全房在【${placeName}】齐放烟花` },
      { delay: 950, num: '2', sub: '抬头望向龙湖夜空，准备欢呼…' },
      { delay: 1900, num: '1', sub: '即将绽放！' },
      { delay: 2850, num: '🎆', sub: '龙湖烟花全房齐放！', fire: true },
    ];
    for (const s of steps) {
      const tid = window.setTimeout(() => {
        this.countdownNumEl.textContent = s.num;
        this.countdownSubEl.textContent = s.sub;
        this.countdownNumEl.classList.remove('pop');
        void this.countdownNumEl.offsetWidth;
        this.countdownNumEl.classList.add('pop');
        if (s.fire) onFire();
      }, s.delay);
      this.countdownTimers.push(tid);
    }
    const hideTid = window.setTimeout(() => {
      this.countdownOverlay.hidden = true;
    }, 4300);
    this.countdownTimers.push(hideTid);
  }

  private async copyInvite(): Promise<void> {
    const url = this.callbacks.onCopyInviteUrl();
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }
    this.copyInviteBtn.textContent = ok
      ? '✅ 已复制联机链接！好友点开即可直接进入同一房间'
      : '⚠️ 请复制浏览器地址栏链接分享';
    if (this.copyTimer !== null) window.clearTimeout(this.copyTimer);
    this.copyTimer = window.setTimeout(() => {
      this.copyInviteBtn.textContent = '📋 复制联机邀请链接（发给好友即刻同游）';
    }, 3000);
  }

  public syncSnapshot(snap: MultiplayerSnapshot): void {
    this.lastSnap = snap;
    this.selectedColorIdx = snap.selfColorIdx;

    // 顶部在线胶囊
    this.dotEl.className = 'mp-conn-dot';
    if (!snap.enabled) {
      this.dotEl.classList.add('offline');
      this.connText.textContent = '⚪ 离线单人模式';
      this.connToggleBtn.textContent = '开启联机';
    } else if (snap.mqttState === 'connected') {
      this.dotEl.classList.add('connected');
      this.connText.textContent = `🟢 云端联机 (${snap.brokerLabel}) + 本地多窗同步`;
      this.connToggleBtn.textContent = '切为离线';
    } else if (snap.mqttState === 'connecting') {
      this.dotEl.classList.add('connecting');
      this.connText.textContent = `🟡 正在连接云端 (${snap.brokerLabel}) · 本地多窗已就绪`;
      this.connToggleBtn.textContent = '切为离线';
    } else {
      this.dotEl.classList.add('local');
      this.connText.textContent = '🟡 本地多窗实时同步 (云端重连中)';
      this.connToggleBtn.textContent = '切为离线';
    }

    this.statusOnlineText.textContent = `在线 ${snap.onlineCount}人`;
    this.statusRoomText.textContent = snap.roomShortLabel;

    if (document.activeElement !== this.nameInput) {
      this.nameInput.value = snap.selfName;
    }
    this.paletteButtons.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === snap.selfColorIdx);
    });
    this.roomButtons.forEach((btn, id) => {
      btn.classList.toggle('active', id === snap.roomId);
    });
    if (document.activeElement !== this.customRoomInput) {
      this.customRoomInput.placeholder = `当前房号：${snap.roomId}`;
    }

    // 渲染在线旅人列表
    this.renderPeerList(snap);
  }

  private renderPeerList(snap: MultiplayerSnapshot): void {
    this.peerListEl.innerHTML = '';
    const selfStats = this.callbacks.getSelfStats();
    const selfPos = this.callbacks.getSelfWorldPos();

    type BoardEntry = {
      id: string;
      name: string;
      colorIdx: number;
      isSelf: boolean;
      act: HeroAnimState;
      actLabel: string;
      dist: number;
      fc: number;
      cc: number;
      hf: number;
      score: number;
    };

    const entries: BoardEntry[] = [
      {
        id: snap.selfId,
        name: snap.selfName,
        colorIdx: snap.selfColorIdx,
        isSelf: true,
        act: 'idle',
        actLabel: '当前房内',
        dist: 0,
        fc: selfStats.fc,
        cc: selfStats.cc,
        hf: selfStats.hf,
        score: selfStats.fc + selfStats.cc + selfStats.hf * 2,
      },
      ...snap.peers.map((peer: RemotePeerSummary) => ({
        id: peer.id,
        name: peer.name,
        colorIdx: peer.colorIdx,
        isSelf: false,
        act: peer.act,
        actLabel: ACT_SHORT_LABELS[peer.act] ?? '游览',
        dist: Math.round(Math.hypot(peer.x - selfPos.x, peer.z - selfPos.z)),
        fc: peer.fc ?? 0,
        cc: peer.cc ?? 0,
        hf: peer.hf ?? 0,
        score: (peer.fc ?? 0) + (peer.cc ?? 0) + (peer.hf ?? 0) * 2,
      })),
    ];
    entries.sort((a, b) => b.score - a.score);

    entries.forEach((entry, rankIdx) => {
      const pal = HERO_PALETTES[entry.colorIdx] ?? HERO_PALETTES[0];
      const row = document.createElement('div');
      row.className = `mp-peer-row${entry.isSelf ? ' self' : ''}`;

      const rankBadge = document.createElement('span');
      rankBadge.className = 'mp-rank-badge';
      rankBadge.textContent = rankIdx === 0 ? '🥇' : rankIdx === 1 ? '🥈' : rankIdx === 2 ? '🥉' : `${rankIdx + 1}`;

      const dot = document.createElement('span');
      dot.className = 'mp-peer-dot';
      dot.style.background = pal.swatch;

      const info = document.createElement('div');
      info.className = 'mp-peer-info';
      const nameEl = document.createElement('div');
      nameEl.className = 'mp-peer-name';
      nameEl.innerHTML = entry.isSelf
        ? `${this.escapeHtml(entry.name)} <em>(我)</em>`
        : this.escapeHtml(entry.name);

      const metaEl = document.createElement('div');
      metaEl.className = 'mp-peer-meta';
      const distText = entry.isSelf ? entry.actLabel : `${entry.actLabel} · 距我 ${entry.dist}m`;
      metaEl.textContent = `${distText}  |  🐟${entry.fc} 🪲${entry.cc} 🤝${entry.hf}`;
      info.append(nameEl, metaEl);

      row.append(rankBadge, dot, info);

      if (!entry.isSelf) {
        const btnWrap = document.createElement('div');
        btnWrap.className = 'mp-peer-actions';

        const hfBtn = document.createElement('button');
        hfBtn.type = 'button';
        hfBtn.className = 'mp-hf-btn';
        hfBtn.textContent = '🤝';
        hfBtn.title = `与 ${entry.name} 击掌欢呼`;
        hfBtn.addEventListener('click', () => {
          this.closeDialog();
          this.callbacks.onHighFivePeerById(entry.id);
        });

        const holdBtn = document.createElement('button');
        holdBtn.type = 'button';
        holdBtn.className = 'mp-hf-btn';
        holdBtn.textContent = entry.act === 'row' ? '🦆' : '🫶';
        holdBtn.title = entry.act === 'row' ? `登上 ${entry.name} 的游船同乘` : `与 ${entry.name} 牵手跟跑`;
        holdBtn.addEventListener('click', () => {
          this.closeDialog();
          if (entry.act === 'row') this.callbacks.onBoardCoopBoatById(entry.id);
          else this.callbacks.onHoldHandById(entry.id);
        });

        const poseBtn = document.createElement('button');
        poseBtn.type = 'button';
        poseBtn.className = 'mp-hf-btn';
        poseBtn.textContent = '💞';
        poseBtn.title = `与 ${entry.name} 双人拼爱心合拍`;
        poseBtn.addEventListener('click', () => {
          this.closeDialog();
          this.callbacks.onDuoPoseById(entry.id);
        });

        const warpBtn = document.createElement('button');
        warpBtn.type = 'button';
        warpBtn.className = 'mp-warp-btn';
        warpBtn.textContent = '🎯 去找TA';
        warpBtn.addEventListener('click', () => {
          this.closeDialog();
          this.callbacks.onWarpToPeer(entry.id);
        });

        btnWrap.append(hfBtn, holdBtn, poseBtn, warpBtn);
        row.appendChild(btnWrap);
      }
      this.peerListEl.appendChild(row);
    });

    if (snap.peers.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'mp-peer-empty';
      empty.textContent = '暂无其他旅人，可复制上方链接邀请好友，或新开浏览器标签页测试同游';
      this.peerListEl.appendChild(empty);
    }
  }

  public syncChatFeed(items: ChatFeedItem[], bumpUnread = false): void {
    if (bumpUnread && this.chatCollapsed) {
      this.unreadCount = Math.min(99, this.unreadCount + 1);
      this.unreadBadge.textContent = String(this.unreadCount);
      this.unreadBadge.hidden = false;
    }
    this.chatList.innerHTML = '';
    for (const item of items) {
      const row = document.createElement('div');
      row.className = `mp-chat-item${item.isSystem ? ' system' : ''}${item.isSelf ? ' self' : ''}`;
      if (item.isSystem) {
        row.textContent = `• ${item.text}`;
      } else {
        const pal = HERO_PALETTES[item.colorIdx] ?? HERO_PALETTES[0];
        const nameEl = document.createElement('span');
        nameEl.className = 'mp-chat-sender';
        nameEl.style.color = pal.swatch;
        nameEl.textContent = `${item.senderName}：`;
        const txtEl = document.createElement('span');
        txtEl.textContent = item.text;
        row.append(nameEl, txtEl);
      }
      this.chatList.appendChild(row);
    }
    this.chatList.scrollTop = this.chatList.scrollHeight;
  }

  public updateProjectedLabels(
    camera: THREE.PerspectiveCamera,
    peers: ProjectedPeerLabel[],
    selfPos: THREE.Vector3,
    selfName: string,
    selfColorIdx: number,
    showSelfTag: boolean
  ): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const now = performance.now();
    const hasSelfBubble = Boolean(this.selfBubbleText && now < this.selfBubbleUntil);
    const totalNeeded = peers.length + (showSelfTag || hasSelfBubble ? 1 : 0);

    while (this.labelPool.length < totalNeeded) {
      const wrap = document.createElement('div');
      wrap.className = 'mp-world-anchor';
      const bubble = document.createElement('div');
      bubble.className = 'mp-world-bubble';
      const tag = document.createElement('div');
      tag.className = 'mp-world-tag';
      const dot = document.createElement('span');
      dot.className = 'mp-world-dot';
      const nameSpan = document.createElement('span');
      tag.append(dot, nameSpan);
      wrap.append(bubble, tag);
      this.labelLayer.appendChild(wrap);
      this.labelPool.push({ wrap, bubble, tag, dot, nameSpan });
    }

    let slotIdx = 0;
    const projectEntry = (
      worldPos: THREE.Vector3,
      name: string,
      swatch: string,
      bubbleTxt: string | null,
      isSelf: boolean
    ) => {
      const slot = this.labelPool[slotIdx++];
      this.tmpProj.copy(worldPos);
      this.tmpProj.project(camera);
      if (this.tmpProj.z < -1 || this.tmpProj.z > 1) {
        slot.wrap.style.display = 'none';
        return;
      }
      const rawSx = (this.tmpProj.x * 0.5 + 0.5) * w;
      const sy = (-this.tmpProj.y * 0.5 + 0.5) * h;
      if (rawSx < -60 || rawSx > w + 60 || sy < -40 || sy > h + 40) {
        slot.wrap.style.display = 'none';
        return;
      }
      const isNarrow = w <= 768;
      const sx = THREE.MathUtils.clamp(rawSx, isNarrow ? 64 : 90, Math.max(120, w - (isNarrow ? 80 : 285)));
      slot.dot.style.background = swatch;
      slot.nameSpan.textContent = isSelf ? `${name} (我)` : name;
      if (bubbleTxt) {
        slot.bubble.textContent = bubbleTxt;
        slot.bubble.style.display = 'block';
      } else {
        slot.bubble.style.display = 'none';
      }
      slot.wrap.style.display = 'flex';
      slot.wrap.style.transform = `translate(-50%, -100%) translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
    };

    for (const peer of peers) {
      const msg = peer.bubbleText ?? peer.emoteIcon;
      projectEntry(peer.worldPos, peer.name, peer.colorSwatch, msg, false);
    }

    if (showSelfTag || hasSelfBubble) {
      const pal = HERO_PALETTES[selfColorIdx] ?? HERO_PALETTES[0];
      this.selfLabelPos.set(selfPos.x, selfPos.y + 2.45, selfPos.z);
      projectEntry(this.selfLabelPos, selfName, pal.swatch, hasSelfBubble ? this.selfBubbleText : null, true);
    }

    for (let i = slotIdx; i < this.labelPool.length; i++) {
      this.labelPool[i].wrap.style.display = 'none';
    }
  }

  private escapeHtml(str: string): string {
    return str.replace(/[&<>"']/g, (ch) => {
      switch (ch) {
        case '&':
          return '&amp;';
        case '<':
          return '&lt;';
        case '>':
          return '&gt;';
        case '"':
          return '&quot;';
        default:
          return '&#39;';
      }
    });
  }
}
