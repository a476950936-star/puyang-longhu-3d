import {
  ADMIN_CENTER_ORIGIN,
  BRIDGE_XS,
  DOCK_POS,
  DRAGON_RAFT_ROUTE_POINTS,
  FOUNTAIN_ORIGIN,
  PAVILION_POS,
  PLAZA_POS,
  getBridgeZBounds,
  getShoreSignedDistance,
  getSouthPromenadeZ,
  isInsideIsland,
  isWater,
} from '../zelda/layout';
import type { RemotePeerSummary } from '../multiplayer/multiplayerClient';

export interface WorldMapLandmark {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  x: number;
  z: number;
  color: string;
  badge: string;
}

export const LONGHU_MAP_LANDMARKS: WorldMapLandmark[] = [
  {
    id: 'promenade',
    code: '01',
    name: '南岸青石绿道',
    subtitle: '向日葵花坡 · 骑行漫步石板道',
    x: -18,
    z: getSouthPromenadeZ(-18),
    color: '#f2c15a',
    badge: '新晋花海',
  },
  {
    id: 'south_dock',
    code: '02',
    name: '南岸游船码头',
    subtitle: '小黄鸭/白天鹅 · 11 截游龙竹筏',
    x: DOCK_POS.x + 1.2,
    z: 57.6,
    color: '#67d4b4',
    badge: '人气起点',
  },
  {
    id: 'arch_bridge',
    code: '03',
    name: '跨湖石拱长桥',
    subtitle: '俯瞰龙湖双岸与水上航线',
    x: BRIDGE_XS[3],
    z: 6,
    color: '#8cc4ff',
    badge: '绝佳机位',
  },
  {
    id: 'admin_plaza',
    code: '04',
    name: '市政服务中心广场',
    subtitle: '北岸地标 · 夜晚建筑幕墙灯光秀',
    x: ADMIN_CENTER_ORIGIN.x + 4,
    z: ADMIN_CENTER_ORIGIN.z + 36,
    color: '#f48fa8',
    badge: '夜景地标',
  },
  {
    id: 'fountain_shore',
    code: '05',
    name: '音乐喷泉观景岸',
    subtitle: '水幕光影 · 垂钓喂鱼好去处',
    x: FOUNTAIN_ORIGIN.x,
    z: getSouthPromenadeZ(FOUNTAIN_ORIGIN.x),
    color: '#5ecbff',
    badge: '赏泉打卡',
  },
  {
    id: 'eco_island',
    code: '06',
    name: '生态湖心岛',
    subtitle: '隐世花岛 · 烟花观景石台',
    x: 274,
    z: -44,
    color: '#9ee07a',
    badge: '烟花秘境',
  },
];

export interface WorldMapCallbacks {
  getSelfPos: () => { x: number; z: number };
  getPeers: () => RemotePeerSummary[];
  onTeleportToLandmark: (lm: WorldMapLandmark) => void;
  onTeleportToPoint: (x: number, z: number, label: string) => void;
}

// 地图投影世界边界（覆盖全部龙湖水域、四座跨湖桥、北岸市政厅与东侧生态湖心岛）
const MAP_X_MIN = -310;
const MAP_X_MAX = 390;
const MAP_Z_MIN = -245;
const MAP_Z_MAX = 155;

let supportsDisplayTransitionCache: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransitionCache = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransitionCache;
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

/**
 * 河南濮阳「龙湖」3D 俯瞰风格化交互舆图（按 M 或按钮呼出）：
 * - 原生 <dialog closedby="any"> + Safari 点击遮罩关闭降级 + 顶层进出场过渡降级
 * - 实时绘制精确龙湖水岸、青石绿道、4 座跨湖桥、游龙航线、6 大地标与全房在线旅人光点
 * - 点击任意地标列表项或画布地标图钉即可一键传送
 */
export class WorldMapModal {
  private readonly dialog: HTMLDialogElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly baseLayerCanvas: HTMLCanvasElement;
  private readonly landmarkBtns = new Map<string, HTMLButtonElement>();
  private readonly peerCountEl: HTMLSpanElement;
  private selectedId = LONGHU_MAP_LANDMARKS[0].id;
  private hitTargets: Array<{ kind: 'landmark' | 'peer'; id: string; label: string; x: number; z: number; cx: number; cy: number }> = [];
  private animFrameId: number | null = null;

  constructor(parent: HTMLElement, private readonly callbacks: WorldMapCallbacks) {
    this.dialog = document.createElement('dialog');
    this.dialog.className = 'world-map-dialog';
    this.dialog.setAttribute('closedby', 'any');
    this.dialog.setAttribute('aria-labelledby', 'world-map-title');

    // Safari 等不支持 closedby="any" 的浏览器的标准轻关降级
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      this.dialog.addEventListener('click', (event) => {
        if (event.target !== this.dialog) return;
        const rect = this.dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) void this.close();
      });
    }

    // Firefox / Safari 顶层离场动画降级：拦截原生 cancel，播完渐隐后再 close()
    this.dialog.addEventListener('cancel', (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        void this.close();
      }
    });
    this.dialog.addEventListener('close', () => {
      this.stopLoop();
    });

    // 顶栏
    const head = document.createElement('div');
    head.className = 'wm-head';
    const titleWrap = document.createElement('div');
    titleWrap.className = 'wm-title-wrap';
    const title = document.createElement('h2');
    title.id = 'world-map-title';
    title.className = 'wm-title';
    title.textContent = '🗺 濮阳龙湖 · 俯瞰舆图';
    const sub = document.createElement('span');
    sub.className = 'wm-sub';
    sub.textContent = '点击任意景点或好友光点一键瞬移 · 按 M / Esc 关闭';
    titleWrap.append(title, sub);

    const headRight = document.createElement('div');
    headRight.className = 'wm-head-right';
    this.peerCountEl = document.createElement('span');
    this.peerCountEl.className = 'wm-online-chip';
    this.peerCountEl.textContent = '在线 1人';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'mp-close-btn';
    closeBtn.setAttribute('aria-label', '关闭龙湖舆图');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => void this.close());

    headRight.append(this.peerCountEl, closeBtn);
    head.append(titleWrap, headRight);

    // 主体：左景点列表 + 右高清舆图画布
    const body = document.createElement('div');
    body.className = 'wm-body';

    const sidebar = document.createElement('div');
    sidebar.className = 'wm-sidebar';
    for (const lm of LONGHU_MAP_LANDMARKS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wm-lm-btn';
      btn.innerHTML = `
        <span class="wm-lm-code" style="color:${lm.color}">${lm.code}</span>
        <span class="wm-lm-info">
          <span class="wm-lm-name">${lm.name} <em>${lm.badge}</em></span>
          <span class="wm-lm-sub">${lm.subtitle}</span>
        </span>
        <span class="wm-lm-go">前往 →</span>
      `;
      btn.addEventListener('mouseenter', () => {
        this.selectedId = lm.id;
        this.syncSelectedButtons();
      });
      btn.addEventListener('click', () => {
        this.selectedId = lm.id;
        void this.close();
        this.callbacks.onTeleportToLandmark(lm);
      });
      this.landmarkBtns.set(lm.id, btn);
      sidebar.appendChild(btn);
    }

    const canvasWrap = document.createElement('div');
    canvasWrap.className = 'wm-canvas-wrap';
    this.canvas = document.createElement('canvas');
    this.canvas.width = 720;
    this.canvas.height = 420;
    this.canvas.className = 'wm-canvas';
    this.ctx = this.canvas.getContext('2d')!;

    this.baseLayerCanvas = this.prerenderTerrainBase(720, 420);

    const legend = document.createElement('div');
    legend.className = 'wm-legend';
    legend.innerHTML =
      '<span><i style="background:#f5c85b"></i>南岸青石绿道</span>' +
      '<span><i style="background:#ff7446"></i>我的位置</span>' +
      '<span><i style="background:#6ee7b7"></i>同房好友</span>' +
      '<span><i style="background:#ffd875;opacity:0.75"></i>11截游龙航线</span>';

    canvasWrap.append(this.canvas, legend);
    body.append(sidebar, canvasWrap);
    this.dialog.append(head, body);
    parent.appendChild(this.dialog);

    this.canvas.addEventListener('click', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * this.canvas.width;
      const my = ((e.clientY - rect.top) / rect.height) * this.canvas.height;
      for (const ht of this.hitTargets) {
        if (Math.hypot(mx - ht.cx, my - ht.cy) <= 22) {
          void this.close();
          if (ht.kind === 'landmark') {
            const lm = LONGHU_MAP_LANDMARKS.find((item) => item.id === ht.id);
            if (lm) this.callbacks.onTeleportToLandmark(lm);
          } else {
            this.callbacks.onTeleportToPoint(ht.x, ht.z, `${ht.label} 身旁`);
          }
          return;
        }
      }
      // 点击非标注区域：若落在陆地则直接传送至该处
      const wx = MAP_X_MIN + (mx / this.canvas.width) * (MAP_X_MAX - MAP_X_MIN);
      const wz = MAP_Z_MIN + (my / this.canvas.height) * (MAP_Z_MAX - MAP_Z_MIN);
      if (!isWater(wx, wz) || isInsideIsland(wx, wz)) {
        void this.close();
        this.callbacks.onTeleportToPoint(wx, wz, '舆图选点位置');
      }
    });

    this.syncSelectedButtons();
  }

  private worldToCanvas(wx: number, wz: number, w: number, h: number): [number, number] {
    const u = (wx - MAP_X_MIN) / (MAP_X_MAX - MAP_X_MIN);
    const v = (wz - MAP_Z_MIN) / (MAP_Z_MAX - MAP_Z_MIN);
    return [u * w, v * h];
  }

  /** 离屏一次性烘焙龙湖地形、水深等高线、道路、青石绿道与 4 座跨湖石桥底图 */
  private prerenderTerrainBase(w: number, h: number): HTMLCanvasElement {
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const ctx = off.getContext('2d')!;
    const img = ctx.createImageData(w, h);
    const px = img.data;

    for (let py = 0; py < h; py++) {
      const wz = MAP_Z_MIN + (py / h) * (MAP_Z_MAX - MAP_Z_MIN);
      for (let pxIdx = 0; pxIdx < w; pxIdx++) {
        const wx = MAP_X_MIN + (pxIdx / w) * (MAP_X_MAX - MAP_X_MIN);
        const sd = getShoreSignedDistance(wx, wz);
        const i = (py * w + pxIdx) * 4;
        const grain = Math.sin(wx * 0.08 + wz * 0.06) * 5 + Math.cos(wx * 0.17 - wz * 0.14) * 3;

        if (sd < 0) {
          // 湖水深度分层配色（岸边清碧青绿 → 深水沉静靛青）
          const deep = Math.min(1, Math.max(0, -sd / 22));
          const contour = Math.abs(((-sd) % 5) - 2.5) < 0.25 ? 7 : 0;
          px[i] = Math.round(30 + (1 - deep) * 32 + contour);
          px[i + 1] = Math.round(92 + (1 - deep) * 52 + contour);
          px[i + 2] = Math.round(118 + (1 - deep) * 38 + contour);
          px[i + 3] = 255;
        } else {
          // 陆地绘本苔藓绿 + 柔和等高线与沙岸过渡
          const shoreBand = Math.min(1, sd / 4.5);
          const elevLine = Math.abs((sd % 9) - 4.5) < 0.28 ? 6 : 0;
          const r = 136 * (1 - shoreBand) + (68 + grain + elevLine) * shoreBand;
          const g = 132 * (1 - shoreBand) + (112 + grain + elevLine) * shoreBand;
          const b = 102 * (1 - shoreBand) + (62 + grain * 0.5 + elevLine) * shoreBand;
          px[i] = Math.max(0, Math.min(255, Math.round(r)));
          px[i + 1] = Math.max(0, Math.min(255, Math.round(g)));
          px[i + 2] = Math.max(0, Math.min(255, Math.round(b)));
          px[i + 3] = 255;
        }
      }
    }
    ctx.putImageData(img, 0, 0);

    // 市政服务中心广场
    const [ax0, az0] = this.worldToCanvas(-109, -244, w, h);
    const [ax1, az1] = this.worldToCanvas(37, -148, w, h);
    ctx.fillStyle = 'rgba(216, 206, 186, 0.72)';
    ctx.fillRect(ax0, az0, ax1 - ax0, az1 - az0);

    // 南北主干道
    ctx.strokeStyle = 'rgba(78, 92, 108, 0.9)';
    ctx.lineWidth = 7;
    for (const rz of [-148, 102, 118]) {
      const [x0, y0] = this.worldToCanvas(MAP_X_MIN, rz, w, h);
      const [x1, y1] = this.worldToCanvas(MAP_X_MAX, rz, w, h);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }

    // 4 座跨湖拱桥
    ctx.strokeStyle = '#ece3d0';
    ctx.lineWidth = 6;
    for (const bx of BRIDGE_XS) {
      const { zMin, zMax } = getBridgeZBounds(bx);
      const [x0, y0] = this.worldToCanvas(bx, zMin, w, h);
      const [x1, y1] = this.worldToCanvas(bx, zMax, w, h);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }

    // 南岸蜿蜒青石绿道（醒目暖金色路线）
    ctx.strokeStyle = '#f5c85b';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    let started = false;
    for (let x = -245; x <= 225; x += 6) {
      const [cx, cy] = this.worldToCanvas(x, getSouthPromenadeZ(x), w, h);
      if (!started) {
        ctx.moveTo(cx, cy);
        started = true;
      } else {
        ctx.lineTo(cx, cy);
      }
    }
    ctx.stroke();

    // 南岸观景圆广场 & 红顶亭
    const [plazaX, plazaY] = this.worldToCanvas(PLAZA_POS.x, PLAZA_POS.z, w, h);
    ctx.fillStyle = '#e5d4b0';
    ctx.beginPath();
    ctx.arc(plazaX, plazaY, 11, 0, Math.PI * 2);
    ctx.fill();
    const [pvx, pvy] = this.worldToCanvas(PAVILION_POS.x, PAVILION_POS.z, w, h);
    ctx.fillStyle = '#d94e38';
    ctx.beginPath();
    ctx.arc(pvx, pvy, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // 11 截游龙竹筏闭环航线虚线
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 218, 122, 0.72)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    DRAGON_RAFT_ROUTE_POINTS.forEach((pt, idx) => {
      const [rx, ry] = this.worldToCanvas(pt.x, pt.z, w, h);
      if (idx === 0) ctx.moveTo(rx, ry);
      else ctx.lineTo(rx, ry);
    });
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    return off;
  }

  private renderDynamicOverlay(nowMs: number): void {
    const w = this.canvas.width;
    const h = this.canvas.height;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(this.baseLayerCanvas, 0, 0);

    const pulse = 0.5 + 0.5 * Math.sin(nowMs * 0.0055);
    this.hitTargets = [];

    // 1. 6 大景点胶囊图钉
    for (const lm of LONGHU_MAP_LANDMARKS) {
      const [cx, cy] = this.worldToCanvas(lm.x, lm.z, w, h);
      const active = lm.id === this.selectedId;
      this.hitTargets.push({ kind: 'landmark', id: lm.id, label: lm.name, x: lm.x, z: lm.z, cx, cy });

      if (active) {
        ctx.strokeStyle = lm.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 11 + pulse * 5, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = '#141d2e';
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = lm.color;
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();

      // 迷你胶囊名牌
      ctx.font = '600 11.5px "Microsoft YaHei", "PingFang SC", sans-serif';
      const tw = ctx.measureText(lm.name).width;
      const pillW = tw + 14;
      const pillH = 20;
      const px = Math.max(6, Math.min(w - pillW - 6, cx - pillW * 0.5));
      const py = cy < 34 ? cy + 12 : cy - 30;
      ctx.fillStyle = active ? 'rgba(244, 198, 96, 0.94)' : 'rgba(14, 22, 36, 0.86)';
      ctx.strokeStyle = active ? '#fff8e2' : 'rgba(244, 198, 96, 0.5)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(px, py, pillW, pillH, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = active ? '#182032' : '#f8f2e4';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lm.name, px + pillW * 0.5, py + pillH * 0.5 + 0.5);
    }

    // 2. 同房在线好友实时绿光点
    const peers = this.callbacks.getPeers();
    this.peerCountEl.textContent = `在线 ${1 + peers.length}人`;
    for (const p of peers) {
      const [px, py] = this.worldToCanvas(p.x, p.z, w, h);
      this.hitTargets.push({ kind: 'peer', id: p.id, label: p.name, x: p.x, z: p.z, cx: px, cy: py });
      ctx.fillStyle = 'rgba(110, 231, 183, 0.35)';
      ctx.beginPath();
      ctx.arc(px, py, 9 + pulse * 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#34d399';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 3. 玩家自身橘红脉冲坐标点
    const selfPos = this.callbacks.getSelfPos();
    const [sx, sy] = this.worldToCanvas(selfPos.x, selfPos.z, w, h);
    ctx.fillStyle = 'rgba(255, 116, 70, 0.32)';
    ctx.beginPath();
    ctx.arc(sx, sy, 12 + pulse * 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff6b3d';
    ctx.strokeStyle = '#fff9ec';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(sx, sy, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  private syncSelectedButtons(): void {
    this.landmarkBtns.forEach((btn, id) => {
      btn.classList.toggle('active', id === this.selectedId);
    });
  }

  private startLoop(): void {
    this.stopLoop();
    const tick = (t: number) => {
      if (!this.dialog.open) return;
      this.renderDynamicOverlay(t);
      this.animFrameId = requestAnimationFrame(tick);
    };
    this.animFrameId = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
  }

  public isOpen(): boolean {
    return this.dialog.open;
  }

  public open(): void {
    if (this.dialog.open) return;
    this.dialog.removeAttribute('data-closing');
    this.dialog.showModal();
    this.startLoop();
  }

  public toggle(): void {
    if (this.dialog.open) {
      void this.close();
    } else {
      this.open();
    }
  }

  public async close(): Promise<void> {
    if (!this.dialog.open) return;
    if (!supportsTopLayerExit()) {
      this.dialog.setAttribute('data-closing', '');
      const anims = this.dialog.getAnimations({ subtree: true });
      if (anims.length > 0) {
        await Promise.race([
          Promise.allSettled(anims.map((a) => a.finished)),
          new Promise<void>((r) => window.setTimeout(r, 400)),
        ]);
      }
      if (!this.dialog.hasAttribute('data-closing')) return;
      this.dialog.removeAttribute('data-closing');
    }
    if (this.dialog.open) {
      this.dialog.close();
    }
  }
}
