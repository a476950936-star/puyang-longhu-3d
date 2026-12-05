/**
 * 零弹窗高可靠整页合成横屏录屏器（60fps · 不限时长 · 100% 录入 3D 画面 + 左上角字标 + 底部全部按钮与滑块 + 鼠标操作轨迹）
 * - 使用离屏 2D 合成画布在每帧渲染完成后立即叠加 WebGL 3D 帧与实时 DOM 控件状态，
 *   无需浏览器屏幕共享权限弹窗，在普通浏览器与内置浏览器中均稳定生效。
 */

export interface VideoRecorderHost {
  onStatusChange: (recording: boolean, text: string) => void;
}

function formatDuration(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function fillRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function getVisibleButtonText(btn: HTMLButtonElement): string {
  const spans = btn.querySelectorAll<HTMLElement>('.label-desktop, .label-mobile');
  if (spans.length > 0) {
    for (const sp of spans) {
      if (sp.getBoundingClientRect().width > 0) {
        return (sp.textContent ?? '').trim();
      }
    }
  }
  return (btn.innerText || btn.textContent || '').trim();
}

export class LandscapeVideoRecorder {
  private readonly compCanvas: HTMLCanvasElement;
  private readonly compCtx: CanvasRenderingContext2D;
  private recorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private isRecording = false;
  private elapsedTimer: number | null = null;
  private startTs = 0;

  // 实时鼠标坐标与点击涟漪记录（用于在录屏中清晰展示操作过程）
  private pointerX = -999;
  private pointerY = -999;
  private pointerDown = false;
  private clickRipples: Array<{ x: number; y: number; ts: number }> = [];

  constructor(private readonly webglCanvas: HTMLCanvasElement, private readonly host: VideoRecorderHost) {
    this.compCanvas = document.createElement('canvas');
    this.compCanvas.width = 1920;
    this.compCanvas.height = 1080;
    this.compCtx = this.compCanvas.getContext('2d')!;

    window.addEventListener('pointermove', (e) => {
      this.pointerX = e.clientX;
      this.pointerY = e.clientY;
    }, { passive: true });
    window.addEventListener('pointerdown', (e) => {
      this.pointerX = e.clientX;
      this.pointerY = e.clientY;
      this.pointerDown = true;
      if (this.isRecording) {
        this.clickRipples.push({ x: e.clientX, y: e.clientY, ts: performance.now() });
        if (this.clickRipples.length > 6) this.clickRipples.shift();
      }
    }, { passive: true });
    window.addEventListener('pointerup', () => {
      this.pointerDown = false;
    }, { passive: true });
  }

  public get active(): boolean {
    return this.isRecording;
  }

  private pickMimeType(): { mimeType: string; ext: string } {
    const candidates = [
      { mimeType: 'video/mp4;codecs=avc1.42E01E', ext: 'mp4' },
      { mimeType: 'video/mp4', ext: 'mp4' },
      { mimeType: 'video/webm;codecs=vp9', ext: 'webm' },
      { mimeType: 'video/webm;codecs=vp8', ext: 'webm' },
      { mimeType: 'video/webm', ext: 'webm' },
    ];
    for (const c of candidates) {
      if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(c.mimeType)) {
        return c;
      }
    }
    return { mimeType: '', ext: 'webm' };
  }

  public toggle(): void {
    if (this.isRecording) {
      this.stop();
    } else {
      this.start();
    }
  }

  public start(): void {
    if (this.isRecording) return;
    if (typeof MediaRecorder === 'undefined' || typeof this.compCanvas.captureStream !== 'function') {
      this.host.onStatusChange(false, '当前浏览器不支持录屏');
      return;
    }

    // 按当前横屏视口比例锁定高清偶数分辨率（宽固定 1920，保证 1:1 零拉伸且所有 UI 精确对齐）
    const vw = Math.max(320, window.innerWidth);
    const vh = Math.max(180, window.innerHeight);
    const outW = 1920;
    const rawH = vw >= vh ? Math.round((outW * vh) / vw) : 1080;
    const outH = Math.max(720, Math.min(1200, Math.floor(rawH / 2) * 2));
    this.compCanvas.width = outW;
    this.compCanvas.height = outH;

    this.isRecording = true;
    this.chunks = [];
    this.clickRipples = [];

    // 先合成首帧，避免编码器开头出现黑帧
    this.captureFrame();

    const { mimeType, ext } = this.pickMimeType();
    const stream = this.compCanvas.captureStream(60);

    try {
      this.recorder = mimeType
        ? new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 12_000_000 })
        : new MediaRecorder(stream);
    } catch {
      this.recorder = new MediaRecorder(stream);
    }

    this.recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) {
        this.chunks.push(ev.data);
      }
    };

    this.recorder.onstop = () => {
      if (this.chunks.length > 0) {
        const blob = new Blob(this.chunks, { type: mimeType || 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Puyang_Longhu_UI_${Date.now()}.${ext}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 10_000);
      }
      this.cleanup();
    };

    this.recorder.start(250);
    this.startTs = performance.now();
    this.host.onStatusChange(true, '整页录屏(含标题与按钮) 00:00（点击停止保存）');

    this.elapsedTimer = window.setInterval(() => {
      const sec = Math.max(0, Math.floor((performance.now() - this.startTs) / 1000));
      this.host.onStatusChange(true, `整页录屏(含标题与按钮) ${formatDuration(sec)}（点击停止保存）`);
    }, 500);
  }

  /**
   * 必须在每帧 postPipeline.render() 之后立即同步调用，
   * 将当前帧 WebGL 3D 画面 + 左上角字标 + 底部开关按钮/滑块 + 鼠标操作轨迹合成至录制画布
   */
  public captureFrame(): void {
    if (!this.isRecording) return;

    const ctx = this.compCtx;
    const outW = this.compCanvas.width;
    const outH = this.compCanvas.height;
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);

    // 1. 绘制 3D WebGL 画面（保持完整画面铺满）
    ctx.clearRect(0, 0, outW, outH);
    ctx.drawImage(this.webglCanvas, 0, 0, outW, outH);

    const sx = outW / vw;
    const sy = outH / vh;
    const s = Math.min(sx, sy);

    // 2. 若未主动隐藏 UI，则按实时 DOM 坐标与高亮状态精准叠加左上角标题与右侧悬浮操控栏
    if (!document.body.classList.contains('ui-hidden')) {
      this.drawBrandHeader(ctx, sx, sy, s);
      this.drawRightDock(ctx, sx, sy, s);
    }

    // 3. 绘制实时鼠标点击涟漪与光标指针（让观众直观看到操作了哪些按钮/位置）
    this.drawPointerAndRipples(ctx, sx, sy, s);
  }

  private drawBrandHeader(ctx: CanvasRenderingContext2D, sx: number, sy: number, s: number): void {
    const header = document.getElementById('brand-header');
    if (!header) return;
    const rect = header.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const titleEl = header.querySelector<HTMLElement>('.brand-title');
    const fontSizeCss = titleEl ? parseFloat(getComputedStyle(titleEl).fontSize) || 20 : 20;
    const fontPx = Math.round(fontSizeCss * s);

    ctx.save();
    ctx.font = `600 ${fontPx}px "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`;
    ctx.textBaseline = 'top';
    ctx.shadowColor = 'rgba(8, 12, 20, 0.85)';
    ctx.shadowBlur = 12 * s;
    ctx.shadowOffsetY = 2 * s;

    let x = rect.left * sx;
    const y = rect.top * sy;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    const part1 = 'Puyang ';
    ctx.fillText(part1, x, y);
    x += ctx.measureText(part1).width;

    ctx.fillStyle = '#f0b65a';
    const part2 = '· ';
    ctx.fillText(part2, x, y);
    x += ctx.measureText(part2).width;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.fillText('河南濮阳', x, y);
    ctx.restore();
  }

  private drawRightDock(ctx: CanvasRenderingContext2D, sx: number, sy: number, s: number): void {
    const bar = document.querySelector<HTMLElement>('#right-dock .right-dock-panel');
    if (!bar) return;
    const barRect = bar.getBoundingClientRect();
    if (barRect.width <= 0 || barRect.height <= 0) return;

    const bx = barRect.left * sx;
    const by = barRect.top * sy;
    const bw = barRect.width * sx;
    const bh = barRect.height * sy;

    ctx.save();

    // 右侧毛玻璃竖向面板底座
    ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
    ctx.shadowBlur = 24 * s;
    ctx.shadowOffsetY = 8 * s;
    fillRoundRect(ctx, bx, by, bw, bh, 18 * s);
    ctx.fillStyle = 'rgba(13, 19, 30, 0.78)';
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.lineWidth = Math.max(1, 1.2 * s);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.stroke();

    // 分隔线
    const dividers = bar.querySelectorAll<HTMLElement>('.dock-divider');
    for (const div of dividers) {
      const dr = div.getBoundingClientRect();
      if (dr.width <= 0 || dr.height <= 0) continue;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.fillRect(dr.left * sx, dr.top * sy, Math.max(1, dr.width * sx), Math.max(1, dr.height * sy));
    }

    // 所有可见按钮（视角、运镜、播放、画质、景深、雨景、音乐、隐UI、停止录屏）
    const buttons = bar.querySelectorAll<HTMLButtonElement>('button');
    for (const btn of buttons) {
      const r = btn.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;

      const x = r.left * sx;
      const y = r.top * sy;
      const w = r.width * sx;
      const h = r.height * sy;
      const isActive = btn.classList.contains('active');
      const isRec = btn.classList.contains('rec-btn');
      const isHovered = btn.matches(':hover');

      fillRoundRect(ctx, x, y, w, h, h * 0.5);
      if (isRec && isActive) {
        ctx.fillStyle = 'rgba(229, 77, 77, 0.36)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 118, 118, 0.9)';
        ctx.lineWidth = Math.max(1, 1.2 * s);
        ctx.stroke();
      } else if (isActive) {
        ctx.fillStyle = 'rgba(240, 182, 90, 0.26)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(240, 182, 90, 0.85)';
        ctx.lineWidth = Math.max(1, 1.2 * s);
        ctx.stroke();
      } else if (isHovered) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.fill();
      }

      const label = getVisibleButtonText(btn);
      if (label) {
        const fontPx = Math.round(12.2 * s);
        ctx.font = `${isActive ? 600 : 500} ${fontPx}px "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`;
        ctx.fillStyle = isRec && isActive
          ? '#ffd4d4'
          : isActive
            ? '#ffe9be'
            : 'rgba(235, 240, 248, 0.92)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, x + w * 0.5, y + h * 0.52);
      }
    }

    // 滑块（24小时日照时间、大气雾浓度）
    const sliders = bar.querySelectorAll<HTMLInputElement>('input[type="range"]');
    for (const sl of sliders) {
      const r = sl.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;

      const min = parseFloat(sl.min || '0');
      const max = parseFloat(sl.max || '100');
      const val = parseFloat(sl.value || '0');
      const ratio = max > min ? Math.max(0, Math.min(1, (val - min) / (max - min))) : 0;

      const x = r.left * sx;
      const cy = (r.top + r.height * 0.5) * sy;
      const w = r.width * sx;
      const trackH = Math.max(3, 4 * s);

      // 背景轨道
      fillRoundRect(ctx, x, cy - trackH * 0.5, w, trackH, trackH * 0.5);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fill();

      // 已填充暖金进度条
      const fillW = Math.max(trackH, w * ratio);
      fillRoundRect(ctx, x, cy - trackH * 0.5, fillW, trackH, trackH * 0.5);
      ctx.fillStyle = '#f0b65a';
      ctx.fill();

      // 滑块圆点
      const thumbX = x + w * ratio;
      const thumbR = 6.2 * s;
      ctx.beginPath();
      ctx.arc(thumbX, cy, thumbR, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = Math.max(1, 1.5 * s);
      ctx.strokeStyle = '#f0b65a';
      ctx.stroke();
    }

    // 滑块旁数值标签（16:30、雾）
    const labels = bar.querySelectorAll<HTMLElement>('.slider-label');
    for (const lb of labels) {
      const r = lb.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      const txt = (lb.textContent ?? '').trim();
      if (!txt) continue;

      const fontPx = Math.round(11.5 * s);
      ctx.font = `500 ${fontPx}px "SF Mono", "Consolas", "PingFang SC", "Microsoft YaHei", sans-serif`;
      ctx.fillStyle = 'rgba(232, 238, 246, 0.9)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, (r.left + r.width * 0.5) * sx, (r.top + r.height * 0.52) * sy);
    }

    ctx.restore();
  }

  private drawPointerAndRipples(ctx: CanvasRenderingContext2D, sx: number, sy: number, s: number): void {
    const now = performance.now();

    // 绘制点击扩散金环
    for (let i = this.clickRipples.length - 1; i >= 0; i--) {
      const rip = this.clickRipples[i];
      const age = (now - rip.ts) / 420;
      if (age >= 1) {
        this.clickRipples.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.beginPath();
      ctx.arc(rip.x * sx, rip.y * sy, (8 + age * 22) * s, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 210, 122, ${(1 - age) * 0.92})`;
      ctx.lineWidth = Math.max(1.5, 2.4 * s);
      ctx.stroke();
      ctx.restore();
    }

    if (this.pointerX < 0 || this.pointerY < 0) return;

    const px = this.pointerX * sx;
    const py = this.pointerY * sy;
    const curScale = (this.pointerDown ? 0.9 : 1.0) * s;

    ctx.save();
    ctx.translate(px, py);
    ctx.scale(curScale, curScale);
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 1.5;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 18);
    ctx.lineTo(4.6, 13.8);
    ctx.lineTo(8.4, 21);
    ctx.lineTo(11.2, 19.6);
    ctx.lineTo(7.4, 12.6);
    ctx.lineTo(13.2, 12.6);
    ctx.closePath();

    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#141a24';
    ctx.stroke();
    ctx.restore();
  }

  public stop(): void {
    if (!this.isRecording) return;
    if (this.recorder && this.recorder.state !== 'inactive') {
      this.recorder.stop();
    } else {
      this.cleanup();
    }
  }

  private cleanup(): void {
    this.isRecording = false;
    if (this.elapsedTimer !== null) {
      clearInterval(this.elapsedTimer);
      this.elapsedTimer = null;
    }
    this.host.onStatusChange(false, '');
    this.recorder = null;
  }
}
