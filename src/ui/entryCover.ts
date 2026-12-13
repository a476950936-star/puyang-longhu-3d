import { HERO_PALETTES, type MultiplayerSnapshot } from '../multiplayer/multiplayerClient';
import { formatAvatarSummary, type AvatarConfig } from '../zelda/avatarConfig';

export interface EntryCoverCallbacks {
  onStartPlay: (nickname: string) => void;
  onStartOverview: (nickname: string) => void;
  onOpenWardrobe: (nickname: string) => void;
  onRandomizeAvatar: () => void;
  onNicknameChange: (nickname: string) => void;
}

/**
 * 游戏级实时 3D 进入封面（浮于动态龙湖全景之上，无需静态背景图）
 */
export class EntryCover {
  private readonly root: HTMLDivElement;
  private readonly statusBadge: HTMLDivElement;
  private readonly inviteNote: HTMLDivElement;
  private readonly colorDot: HTMLSpanElement;
  private readonly nameInput: HTMLInputElement;
  private readonly summaryText: HTMLDivElement;
  private visible = false;

  constructor(
    parent: HTMLElement,
    private readonly isInviteRoom: boolean,
    private readonly callbacks: EntryCoverCallbacks
  ) {
    this.root = document.createElement('div');
    this.root.id = 'entry-cover';
    this.root.hidden = true;

    const card = document.createElement('div');
    card.className = 'cover-hero-card';

    // 顶部实时联机状态与邀请提示
    const badgeRow = document.createElement('div');
    badgeRow.className = 'cover-badge-row';

    this.statusBadge = document.createElement('div');
    this.statusBadge.className = 'cover-online-pill';
    this.statusBadge.textContent = '🟢 龙湖公共大厅 · 在线 1人';

    this.inviteNote = document.createElement('div');
    this.inviteNote.className = 'cover-invite-pill';
    this.inviteNote.hidden = !isInviteRoom;
    this.inviteNote.textContent = '🎉 收到好友联机邀请';

    badgeRow.append(this.statusBadge, this.inviteNote);

    // 主标题区
    const eyebrow = document.createElement('div');
    eyebrow.className = 'cover-eyebrow';
    eyebrow.textContent = 'HENAN PUYANG · 3D OPEN WORLD';

    const title = document.createElement('h1');
    title.className = 'cover-title';
    title.innerHTML = '濮阳 <span class="cover-title-dot">·</span> 龙湖漫游记';

    const subtitle = document.createElement('p');
    subtitle.className = 'cover-subtitle';
    subtitle.textContent = '乘 11 截游龙竹筏 · 夏夜打手电照金蝉 · 自由换装 · 多人齐放烟花';

    // 旅人快速名片条（昵称 + 当前穿搭预览 + 一键随机装扮）
    const profileBox = document.createElement('div');
    profileBox.className = 'cover-profile-box';

    const nameRow = document.createElement('div');
    nameRow.className = 'cover-name-row';

    this.colorDot = document.createElement('span');
    this.colorDot.className = 'cover-color-dot';

    this.nameInput = document.createElement('input');
    this.nameInput.type = 'text';
    this.nameInput.maxLength = 12;
    this.nameInput.className = 'cover-name-input';
    this.nameInput.placeholder = '输入你的旅人昵称';
    this.nameInput.setAttribute('aria-label', '旅人昵称');
    this.nameInput.addEventListener('change', () => {
      this.callbacks.onNicknameChange(this.nameInput.value);
    });

    const randomBtn = document.createElement('button');
    randomBtn.type = 'button';
    randomBtn.className = 'cover-mini-btn';
    randomBtn.textContent = '🎲 随机穿搭';
    randomBtn.title = '随机搭配一套 3D 旅人装扮';
    randomBtn.addEventListener('click', () => this.callbacks.onRandomizeAvatar());

    nameRow.append(this.colorDot, this.nameInput, randomBtn);

    this.summaryText = document.createElement('div');
    this.summaryText.className = 'cover-avatar-summary';

    profileBox.append(nameRow, this.summaryText);

    // 三个核心操作按钮
    const ctaRow = document.createElement('div');
    ctaRow.className = 'cover-cta-row';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'cover-btn primary';
    playBtn.textContent = isInviteRoom ? '🚀 立刻进房与好友同游' : '🚀 进入龙湖自由游玩';
    playBtn.addEventListener('click', () => {
      this.callbacks.onStartPlay(this.nameInput.value);
    });

    const wardrobeBtn = document.createElement('button');
    wardrobeBtn.type = 'button';
    wardrobeBtn.className = 'cover-btn secondary';
    wardrobeBtn.textContent = '👗 3D 换装间';
    wardrobeBtn.title = '360° 自由定制性别、发型、帽子、眼镜、服饰、鞋子与配饰';
    wardrobeBtn.addEventListener('click', () => {
      this.callbacks.onOpenWardrobe(this.nameInput.value);
    });

    const overviewBtn = document.createElement('button');
    overviewBtn.type = 'button';
    overviewBtn.className = 'cover-btn ghost';
    overviewBtn.textContent = '🗺 全景鸟瞰游览';
    overviewBtn.addEventListener('click', () => {
      this.callbacks.onStartOverview(this.nameInput.value);
    });

    ctaRow.append(playBtn, wardrobeBtn, overviewBtn);

    const footerHint = document.createElement('div');
    footerHint.className = 'cover-footer-hint';
    footerHint.textContent = '零下载网页即玩 · 支持电脑键盘 / 手机触控 / 邀请好友实时联机';

    card.append(badgeRow, eyebrow, title, subtitle, profileBox, ctaRow, footerHint);
    this.root.appendChild(card);
    parent.appendChild(this.root);
  }

  public isVisible(): boolean {
    return this.visible;
  }

  public show(): void {
    this.visible = true;
    this.root.hidden = false;
    document.body.classList.add('cover-mode-active');
  }

  public hide(): void {
    this.visible = false;
    this.root.hidden = true;
    document.body.classList.remove('cover-mode-active');
  }

  public sync(snap: MultiplayerSnapshot, avatar: AvatarConfig): void {
    const dot = !snap.enabled ? '⚪' : snap.mqttState === 'connected' ? '🟢' : '🟡';
    this.statusBadge.textContent = `${dot} ${snap.roomLabel} · 当前在线 ${snap.onlineCount}人`;
    if (this.isInviteRoom) {
      this.inviteNote.hidden = false;
      this.inviteNote.textContent = `🎉 好友邀你加入「${snap.roomLabel}」`;
    }
    const pal = HERO_PALETTES[avatar.colorIdx] ?? HERO_PALETTES[0];
    this.colorDot.style.background = pal.swatch;
    if (document.activeElement !== this.nameInput) {
      this.nameInput.value = snap.selfName;
    }
    this.summaryText.textContent = `当前装扮：${formatAvatarSummary(avatar)}`;
  }
}
