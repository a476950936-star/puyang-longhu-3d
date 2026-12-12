export interface PostcardMeta {
  roomLabel: string;
  timeLabel: string;
  seasonLabel: string;
  locationName: string;
  selfName: string;
  companionNames: string[];
}

export interface PostcardModalCallbacks {
  onGetInviteUrl: () => string;
}

/**
 * 濮阳龙湖 3D 同游打卡明信片合成与原生 <dialog> 预览下载器
 * - 合成 16:9 高清拍立得纪念照（3D 实时同框 + 暖金底栏 + 同游旅人名单 + 日期水印）
 * - 严格使用原生 <dialog closedby="any"> + Safari 降级，点击外部遮罩即可 light-dismiss
 */
export class PostcardModal {
  private readonly dialog: HTMLDialogElement;
  private readonly imgEl: HTMLImageElement;
  private readonly captionEl: HTMLDivElement;
  private readonly downloadBtn: HTMLButtonElement;
  private readonly copyLinkBtn: HTMLButtonElement;
  private latestDataUrl = '';
  private copyTimer: number | null = null;

  constructor(parent: HTMLElement, private readonly callbacks: PostcardModalCallbacks) {
    this.dialog = document.createElement('dialog');
    this.dialog.className = 'postcard-dialog';
    this.dialog.setAttribute('closedby', 'any');
    this.dialog.setAttribute('aria-labelledby', 'postcard-dialog-title');

    this.dialog.addEventListener('close', () => {
      this.dialog.returnValue = '';
    });

    // Safari 降级支持 light-dismiss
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

    const head = document.createElement('div');
    head.className = 'mp-dlg-head';
    const title = document.createElement('h1');
    title.id = 'postcard-dialog-title';
    title.className = 'mp-dlg-title';
    title.textContent = '📸 濮阳龙湖 · 同游打卡明信片';

    const closeForm = document.createElement('form');
    closeForm.method = 'dialog';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'submit';
    closeBtn.className = 'mp-close-btn';
    closeBtn.setAttribute('aria-label', '关闭打卡明信片弹窗');
    closeBtn.textContent = '×';
    closeForm.appendChild(closeBtn);
    head.append(title, closeForm);

    const frame = document.createElement('div');
    frame.className = 'postcard-preview-frame';
    this.imgEl = document.createElement('img');
    this.imgEl.className = 'postcard-preview-img';
    this.imgEl.alt = '河南濮阳龙湖 3D 同游打卡明信片';
    frame.appendChild(this.imgEl);

    this.captionEl = document.createElement('div');
    this.captionEl.className = 'postcard-caption';

    const actions = document.createElement('div');
    actions.className = 'postcard-actions';

    this.downloadBtn = document.createElement('button');
    this.downloadBtn.type = 'button';
    this.downloadBtn.autofocus = true;
    this.downloadBtn.className = 'mp-invite-btn';
    this.downloadBtn.textContent = '📥 保存高清打卡照 (PNG)';
    this.downloadBtn.addEventListener('click', () => this.downloadPng());

    this.copyLinkBtn = document.createElement('button');
    this.copyLinkBtn.type = 'button';
    this.copyLinkBtn.className = 'mp-chip-btn';
    this.copyLinkBtn.textContent = '📋 复制同游邀请链接';
    this.copyLinkBtn.addEventListener('click', () => void this.copyInvite());

    actions.append(this.downloadBtn, this.copyLinkBtn);
    this.dialog.append(head, frame, this.captionEl, actions);
    parent.appendChild(this.dialog);
  }

  public renderFromCanvas(webglCanvas: HTMLCanvasElement, meta: PostcardMeta): void {
    const outW = 1280;
    const photoH = 620;
    const footerH = 116;
    const outH = photoH + footerH;

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. 精致明信片底色与拍立得边框
    ctx.fillStyle = '#0f1724';
    ctx.fillRect(0, 0, outW, outH);

    // 居中裁剪填充 WebGL 实景帧（保持宽高比不拉伸）
    const srcW = Math.max(1, webglCanvas.width);
    const srcH = Math.max(1, webglCanvas.height);
    const srcAspect = srcW / srcH;
    const dstAspect = outW / photoH;
    let sx = 0;
    let sy = 0;
    let sw = srcW;
    let sh = srcH;
    if (srcAspect > dstAspect) {
      sw = srcH * dstAspect;
      sx = (srcW - sw) * 0.5;
    } else {
      sh = srcW / dstAspect;
      sy = (srcH - sh) * 0.5;
    }
    ctx.drawImage(webglCanvas, sx, sy, sw, sh, 0, 0, outW, photoH);

    // 画面下沿柔和过渡渐暗
    const fadeGrad = ctx.createLinearGradient(0, photoH - 72, 0, photoH);
    fadeGrad.addColorStop(0, 'rgba(15, 23, 36, 0)');
    fadeGrad.addColorStop(1, 'rgba(15, 23, 36, 0.92)');
    ctx.fillStyle = fadeGrad;
    ctx.fillRect(0, photoH - 72, outW, 72);

    // 2. 底部暖金质感信息条
    const barGrad = ctx.createLinearGradient(0, photoH, outW, outH);
    barGrad.addColorStop(0, '#121b2b');
    barGrad.addColorStop(1, '#1a2538');
    ctx.fillStyle = barGrad;
    ctx.fillRect(0, photoH, outW, footerH);

    ctx.fillStyle = 'rgba(244, 184, 106, 0.55)';
    ctx.fillRect(36, photoH, outW - 72, 2);

    // 左侧品牌与景点信息
    ctx.fillStyle = '#fff8e8';
    ctx.font = '600 30px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('Puyang · 河南濮阳龙湖 3D', 40, photoH + 48);

    ctx.fillStyle = 'rgba(255, 224, 166, 0.9)';
    ctx.font = '500 18px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(
      `${meta.locationName}  ·  ${meta.seasonLabel}季 ${meta.timeLabel}  ·  ${meta.roomLabel}`,
      40,
      photoH + 84
    );

    // 右侧同游旅人名单与日期邮戳
    const allNames = [meta.selfName, ...meta.companionNames.slice(0, 4)];
    const extra = meta.companionNames.length > 4 ? ` 等${1 + meta.companionNames.length}人` : '';
    const companionLine =
      allNames.length > 1
        ? `同游旅人：${allNames.join(' × ')}${extra}`
        : `打卡旅人：${meta.selfName}`;

    const now = new Date();
    const dateLine = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')} · 龙湖纪念邮戳`;

    ctx.textAlign = 'right';
    ctx.fillStyle = '#fff5dc';
    ctx.font = '600 19px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(companionLine, outW - 40, photoH + 48);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
    ctx.font = '400 16px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(dateLine, outW - 40, photoH + 84);
    ctx.textAlign = 'left';

    this.latestDataUrl = canvas.toDataURL('image/png');
    this.imgEl.src = this.latestDataUrl;
    this.captionEl.textContent = `${companionLine} · 点击图片外区域或按 Esc 即可返回龙湖`;

    if (!this.dialog.open) {
      this.dialog.showModal();
    }
  }

  private downloadPng(): void {
    if (!this.latestDataUrl) return;
    const link = document.createElement('a');
    link.href = this.latestDataUrl;
    const stamp = new Date().toISOString().slice(0, 10);
    link.download = `puyang-longhu-${stamp}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  private async copyInvite(): Promise<void> {
    const url = this.callbacks.onGetInviteUrl();
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        ok = true;
      }
    } catch {
      ok = false;
    }
    this.copyLinkBtn.textContent = ok ? '✅ 已复制链接' : '⚠️ 请复制地址栏';
    if (this.copyTimer !== null) window.clearTimeout(this.copyTimer);
    this.copyTimer = window.setTimeout(() => {
      this.copyLinkBtn.textContent = '📋 复制同游邀请链接';
    }, 2400);
  }
}
