import * as THREE from 'three';
import {
  RIVER_STYLE_LABELS,
  SKY_STYLE_LABELS,
  type FeaturedLanternView,
  type LanternKind,
  type LanternStyleIndex,
} from '../zelda/lanterns';

export interface LanternModalSubmitData {
  kind: LanternKind;
  style: LanternStyleIndex;
  message: string;
  author?: string;
  switchToNight: boolean;
}

export interface LanternModalCallbacks {
  getCurrentHours: () => number;
  onSubmit: (data: LanternModalSubmitData) => void;
  onFocusLantern: (lanternId: string) => void;
  onGetShareUrl: () => string;
}

const PRESET_WISHES = [
  '愿岁岁平安，龙湖晚风温柔',
  '前程似锦，天天开心顺遂',
  '河南濮阳越来越好 ✨',
  '和喜欢的人一起来龙湖散步',
];

/**
 * 河灯 / 孔明灯祈愿弹窗 + 专属链接分享浮卡 + 3D 灯盏头顶轻气泡
 */
export class LanternModal {
  private readonly modalBackdrop: HTMLDivElement;
  private readonly kindButtons: Record<LanternKind, HTMLButtonElement>;
  private readonly styleChips: HTMLButtonElement[] = [];
  private readonly messageInput: HTMLInputElement;
  private readonly authorInput: HTMLInputElement;
  private readonly nightCheck: HTMLInputElement;
  private readonly submitBtn: HTMLButtonElement;

  private readonly shareToast: HTMLDivElement;
  private readonly toastTitle: HTMLDivElement;
  private readonly toastBody: HTMLDivElement;
  private readonly copyBtn: HTMLButtonElement;
  private readonly followBtn: HTMLButtonElement;

  private readonly bubbleLayer: HTMLDivElement;
  private readonly bubblePool: HTMLDivElement[] = [];
  private readonly tmpProj = new THREE.Vector3();

  private currentKind: LanternKind = 'river';
  private currentStyle: LanternStyleIndex = 0;
  private activeLanternId: string | null = null;
  private currentShareUrl = '';
  private copyResetTimer: number | null = null;

  constructor(parent: HTMLElement, private readonly callbacks: LanternModalCallbacks) {
    // 1. 屏幕空间 3D 灯盏祝福轻气泡层
    this.bubbleLayer = document.createElement('div');
    this.bubbleLayer.className = 'lantern-bubble-layer';
    parent.appendChild(this.bubbleLayer);

    // 2. 毛玻璃放灯祈愿弹窗
    this.modalBackdrop = document.createElement('div');
    this.modalBackdrop.className = 'lantern-modal-backdrop';
    this.modalBackdrop.hidden = true;
    this.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === this.modalBackdrop) this.close();
    });

    const card = document.createElement('div');
    card.className = 'lantern-modal-card';

    const header = document.createElement('div');
    header.className = 'lantern-modal-header';
    const title = document.createElement('span');
    title.textContent = '✨ 龙湖祈愿 · 放河灯 / 孔明灯';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'lantern-close-btn';
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => this.close());
    header.append(title, closeBtn);

    // 灯型切换
    const kindRow = document.createElement('div');
    kindRow.className = 'lantern-kind-row';
    const riverBtn = document.createElement('button');
    riverBtn.type = 'button';
    riverBtn.className = 'lantern-seg-btn active';
    riverBtn.textContent = '🪷 荷花河灯';
    riverBtn.addEventListener('click', () => this.setKind('river'));

    const skyBtn = document.createElement('button');
    skyBtn.type = 'button';
    skyBtn.className = 'lantern-seg-btn';
    skyBtn.textContent = '🏮 孔明灯';
    skyBtn.addEventListener('click', () => this.setKind('sky'));
    kindRow.append(riverBtn, skyBtn);
    this.kindButtons = { river: riverBtn, sky: skyBtn };

    // 3 种配色样式
    const styleRow = document.createElement('div');
    styleRow.className = 'lantern-style-row';
    for (let i = 0; i < 3; i++) {
      const idx = i as LanternStyleIndex;
      const sb = document.createElement('button');
      sb.type = 'button';
      sb.className = `lantern-chip-btn${i === 0 ? ' active' : ''}`;
      sb.addEventListener('click', () => this.setStyle(idx));
      this.styleChips.push(sb);
      styleRow.appendChild(sb);
    }
    this.refreshStyleLabels();

    // 祝福语输入框 + 快捷词
    this.messageInput = document.createElement('input');
    this.messageInput.type = 'text';
    this.messageInput.maxLength = 36;
    this.messageInput.className = 'lantern-input';
    this.messageInput.placeholder = '写下一句祈愿祝福（最多 36 字）';
    this.messageInput.value = PRESET_WISHES[0];

    const quickRow = document.createElement('div');
    quickRow.className = 'lantern-quick-wishes';
    for (const wish of PRESET_WISHES) {
      const qb = document.createElement('button');
      qb.type = 'button';
      qb.className = 'lantern-wish-pill';
      qb.textContent = wish;
      qb.addEventListener('click', () => {
        this.messageInput.value = wish;
      });
      quickRow.appendChild(qb);
    }

    // 署名 + 夜色切换
    this.authorInput = document.createElement('input');
    this.authorInput.type = 'text';
    this.authorInput.maxLength = 12;
    this.authorInput.className = 'lantern-input';
    this.authorInput.placeholder = '署名（选填，最多 12 字）';

    const nightLabel = document.createElement('label');
    nightLabel.className = 'lantern-night-opt';
    this.nightCheck = document.createElement('input');
    this.nightCheck.type = 'checkbox';
    this.nightCheck.checked = true;
    const nightText = document.createElement('span');
    nightText.textContent = '自动切至浪漫夜景 (21:00) 点亮灯火';
    nightLabel.append(this.nightCheck, nightText);

    this.submitBtn = document.createElement('button');
    this.submitBtn.type = 'button';
    this.submitBtn.className = 'lantern-submit-btn';
    this.submitBtn.textContent = '🪷 放入龙湖并生成分享链接';
    this.submitBtn.addEventListener('click', () => {
      const msg = this.messageInput.value.trim() || PRESET_WISHES[0];
      const author = this.authorInput.value.trim();
      this.close();
      this.callbacks.onSubmit({
        kind: this.currentKind,
        style: this.currentStyle,
        message: msg,
        ...(author ? { author } : {}),
        switchToNight: this.nightCheck.checked,
      });
    });

    card.append(
      header,
      kindRow,
      styleRow,
      this.messageInput,
      quickRow,
      this.authorInput,
      nightLabel,
      this.submitBtn
    );
    this.modalBackdrop.appendChild(card);
    parent.appendChild(this.modalBackdrop);

    // 3. 放灯成功 / 收到好友链接浮卡
    this.shareToast = document.createElement('div');
    this.shareToast.className = 'lantern-share-toast';
    this.shareToast.hidden = true;

    const toastTop = document.createElement('div');
    toastTop.className = 'lantern-toast-top';
    this.toastTitle = document.createElement('div');
    this.toastTitle.className = 'lantern-toast-title';
    const toastClose = document.createElement('button');
    toastClose.type = 'button';
    toastClose.className = 'lantern-close-btn';
    toastClose.textContent = '×';
    toastClose.addEventListener('click', () => {
      this.shareToast.hidden = true;
    });
    toastTop.append(this.toastTitle, toastClose);

    this.toastBody = document.createElement('div');
    this.toastBody.className = 'lantern-toast-body';

    const toastBtns = document.createElement('div');
    toastBtns.className = 'lantern-toast-btns';

    this.copyBtn = document.createElement('button');
    this.copyBtn.type = 'button';
    this.copyBtn.className = 'lantern-action-chip primary';
    this.copyBtn.textContent = '📋 复制专属分享链接';
    this.copyBtn.addEventListener('click', () => void this.copyShareUrl());

    this.followBtn = document.createElement('button');
    this.followBtn.type = 'button';
    this.followBtn.className = 'lantern-action-chip';
    this.followBtn.textContent = '🎯 跟随这盏灯';
    this.followBtn.addEventListener('click', () => {
      if (this.activeLanternId) this.callbacks.onFocusLantern(this.activeLanternId);
    });

    const relayBtn = document.createElement('button');
    relayBtn.type = 'button';
    relayBtn.className = 'lantern-action-chip';
    relayBtn.textContent = '✨ 我也放一盏';
    relayBtn.addEventListener('click', () => this.open());

    toastBtns.append(this.copyBtn, this.followBtn, relayBtn);
    this.shareToast.append(toastTop, this.toastBody, toastBtns);
    parent.appendChild(this.shareToast);
  }

  private setKind(kind: LanternKind): void {
    this.currentKind = kind;
    this.kindButtons.river.classList.toggle('active', kind === 'river');
    this.kindButtons.sky.classList.toggle('active', kind === 'sky');
    this.refreshStyleLabels();
    this.submitBtn.textContent =
      kind === 'river' ? '🪷 放入龙湖并生成分享链接' : '🏮 放飞夜空并生成分享链接';
  }

  private setStyle(style: LanternStyleIndex): void {
    this.currentStyle = style;
    this.styleChips.forEach((btn, i) => btn.classList.toggle('active', i === style));
  }

  private refreshStyleLabels(): void {
    const labels = this.currentKind === 'river' ? RIVER_STYLE_LABELS : SKY_STYLE_LABELS;
    this.styleChips.forEach((btn, i) => {
      btn.textContent = labels[i];
    });
  }

  public open(defaultKind?: LanternKind): void {
    if (defaultKind) this.setKind(defaultKind);
    const h = this.callbacks.getCurrentHours();
    this.nightCheck.checked = h >= 6.5 && h <= 17.5;
    this.modalBackdrop.hidden = false;
  }

  public close(): void {
    this.modalBackdrop.hidden = true;
  }

  public showShareCard(opts: {
    lanternId: string;
    kind: LanternKind;
    message: string;
    author?: string;
    shareUrl: string;
    fromFriend?: boolean;
  }): void {
    this.activeLanternId = opts.lanternId;
    this.currentShareUrl = opts.shareUrl || this.callbacks.onGetShareUrl();
    const icon = opts.kind === 'river' ? '🪷' : '🏮';
    this.toastTitle.textContent = opts.fromFriend
      ? `${icon} 收到来自龙湖的一盏祈愿灯`
      : `${icon} 已点亮并生成专属分享链接`;
    const byLine = opts.author ? ` —— ${opts.author}` : '';
    this.toastBody.textContent = `“${opts.message}”${byLine}`;
    this.copyBtn.textContent = '📋 复制专属分享链接';
    this.shareToast.hidden = false;
  }

  private async copyShareUrl(): Promise<void> {
    const url = this.currentShareUrl || this.callbacks.onGetShareUrl();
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
    this.copyBtn.textContent = ok ? '✅ 已复制链接，快发给朋友' : '⚠️ 请复制地址栏链接';
    if (this.copyResetTimer !== null) window.clearTimeout(this.copyResetTimer);
    this.copyResetTimer = window.setTimeout(() => {
      this.copyBtn.textContent = '📋 复制专属分享链接';
    }, 2800);
  }

  public updateProjectedLabels(camera: THREE.PerspectiveCamera, lanterns: FeaturedLanternView[]): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    while (this.bubblePool.length < lanterns.length) {
      const el = document.createElement('div');
      el.className = 'lantern-world-label';
      this.bubbleLayer.appendChild(el);
      this.bubblePool.push(el);
    }
    for (let i = 0; i < this.bubblePool.length; i++) {
      const el = this.bubblePool[i];
      const item = lanterns[i];
      if (!item) {
        el.style.display = 'none';
        continue;
      }
      this.tmpProj.set(item.worldPos.x, item.worldPos.y + (item.kind === 'sky' ? 1.55 : 0.95), item.worldPos.z);
      this.tmpProj.project(camera);
      if (this.tmpProj.z < -1 || this.tmpProj.z > 1) {
        el.style.display = 'none';
        continue;
      }
      const rawSx = (this.tmpProj.x * 0.5 + 0.5) * w;
      const sy = (-this.tmpProj.y * 0.5 + 0.5) * h;
      if (rawSx < -60 || rawSx > w + 60 || sy < -40 || sy > h + 40) {
        el.style.display = 'none';
        continue;
      }
      const isNarrow = w <= 768;
      const sx = THREE.MathUtils.clamp(rawSx, isNarrow ? 96 : 130, Math.max(120, w - (isNarrow ? 156 : 310)));
      const icon = item.kind === 'river' ? '🪷' : '🏮';
      const who = item.author ? ` · ${item.author}` : '';
      el.textContent = `${icon} ${item.message}${who}`;
      el.style.display = 'block';
      el.style.transform = `translate(-50%, -100%) translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
    }
  }
}
