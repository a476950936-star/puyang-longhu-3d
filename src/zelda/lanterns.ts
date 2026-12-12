import * as THREE from 'three';
import { BRIDGE_XS, WATER_LEVEL, getShoreSignedDistance } from './layout';
import { getGroundHeight } from './terrain';

export type LanternKind = 'river' | 'sky';
export type LanternStyleIndex = 0 | 1 | 2;

export interface SharedLanternPayload {
  k: LanternKind;
  s: LanternStyleIndex;
  m: string;
  a?: string;
  x: number;
  z: number;
  h: number;
}

export interface FeaturedLanternView {
  id: string;
  kind: LanternKind;
  message: string;
  author?: string;
  worldPos: THREE.Vector3;
  isShared: boolean;
}

export interface ReleaseLanternOptions {
  kind: LanternKind;
  style: LanternStyleIndex;
  message: string;
  author?: string;
  originPos: THREE.Vector3;
  yaw: number;
  hours: number;
  isShared?: boolean;
  exactPos?: { x: number; z: number };
}

export interface ReleaseLanternResult {
  lanternId: string;
  worldPos: THREE.Vector3;
  shareUrl: string;
  payload: SharedLanternPayload;
}

export interface LanternSystemHandle {
  readonly group: THREE.Group;
  readonly aoSkipObjects: THREE.Object3D[];
  releaseLantern: (opts: ReleaseLanternOptions) => ReleaseLanternResult;
  getFeaturedLanterns: () => FeaturedLanternView[];
  getLanternCameraPose: (id: string, outPos: THREE.Vector3, outTarget: THREE.Vector3) => boolean;
  getShareUrl: () => string;
  update: (elapsed: number, dt: number, nightFactor: number) => void;
}

export const RIVER_STYLE_LABELS = ['粉荷花', '金莲灯', '青玉莲'] as const;
export const SKY_STYLE_LABELS = ['暖橘金', '胭脂红', '天青金'] as const;

const RIVER_COLORS = ['#ff8db8', '#ffd15c', '#6be8d4'] as const;
const SKY_COLORS = ['#ff9e44', '#ff5c6c', '#7ad6ff'] as const;

function sanitizeText(raw: string, maxLen: number): string {
  return raw.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

/** 将最多 3 盏河灯/孔明灯祝福打包编码为无后端 Base64URL 参数 */
export function encodeLanternsToParam(list: SharedLanternPayload[]): string {
  try {
    const trimmed = list.slice(-3).map((item) => ({
      k: item.k === 'sky' ? 'sky' : 'river',
      s: item.s === 1 || item.s === 2 ? item.s : 0,
      m: sanitizeText(item.m || '愿岁岁平安，龙湖晚风温柔', 36),
      ...(item.a ? { a: sanitizeText(item.a, 12) } : {}),
      x: Math.round(item.x * 10) / 10,
      z: Math.round(item.z * 10) / 10,
      h: Math.round(THREE.MathUtils.clamp(item.h, 0, 24) * 10) / 10,
    }));
    const json = JSON.stringify(trimmed);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch {
    return '';
  }
}

/** 解码网址参数中的 ?lantern= 祈愿列表 */
export function decodeLanternsFromParam(raw: string): SharedLanternPayload[] {
  if (!raw || raw.length > 2048) return [];
  try {
    let b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4 !== 0) b64 += '=';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as unknown;
    if (!Array.isArray(parsed)) return [];
    const out: SharedLanternPayload[] = [];
    for (const item of parsed.slice(0, 3)) {
      if (!item || typeof item !== 'object') continue;
      const obj = item as Record<string, unknown>;
      const kind: LanternKind = obj.k === 'sky' ? 'sky' : 'river';
      const styleRaw = Number(obj.s);
      const style: LanternStyleIndex = styleRaw === 1 ? 1 : styleRaw === 2 ? 2 : 0;
      const msg = sanitizeText(typeof obj.m === 'string' ? obj.m : '', 36);
      if (!msg) continue;
      const author = typeof obj.a === 'string' ? sanitizeText(obj.a, 12) : undefined;
      const x = Number.isFinite(Number(obj.x)) ? THREE.MathUtils.clamp(Number(obj.x), -320, 440) : 76;
      const z = Number.isFinite(Number(obj.z)) ? THREE.MathUtils.clamp(Number(obj.z), -160, 120) : 26;
      const h = Number.isFinite(Number(obj.h)) ? THREE.MathUtils.clamp(Number(obj.h), 0, 24) : 21;
      out.push({ k: kind, s: style, m: msg, ...(author ? { a: author } : {}), x, z, h });
    }
    return out;
  } catch {
    return [];
  }
}

/** 构造柔和径向发光光晕贴图 */
function createGlowHaloTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(255, 244, 200, 0.95)');
  g.addColorStop(0.35, 'rgba(255, 198, 108, 0.45)');
  g.addColorStop(1, 'rgba(255, 160, 60, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

interface RiverLanternAgent {
  id: string;
  mesh: THREE.Group;
  haloMat: THREE.MeshBasicMaterial;
  x: number;
  z: number;
  vx: number;
  vz: number;
  phase: number;
  scale: number;
  featured: boolean;
  isShared: boolean;
  message: string;
  author?: string;
}

interface SkyLanternAgent {
  id: string;
  mesh: THREE.Group;
  shellMat: THREE.MeshStandardMaterial;
  haloMat: THREE.MeshBasicMaterial;
  x: number;
  y: number;
  z: number;
  spawnX: number;
  spawnZ: number;
  vy: number;
  maxY: number;
  phase: number;
  scale: number;
  featured: boolean;
  isShared: boolean;
  message: string;
  author?: string;
}

/**
 * 龙湖河灯（荷花灯）+ 孔明灯双祈愿系统 + 零后端 URL 分享链
 */
export function createLanternSystem(): LanternSystemHandle {
  const group = new THREE.Group();
  const ambientRiverGroup = new THREE.Group();
  const skyGroup = new THREE.Group();
  const featuredRiverGroup = new THREE.Group();
  group.add(ambientRiverGroup, skyGroup, featuredRiverGroup);

  const haloTex = createGlowHaloTexture();
  const lilyPadMat = new THREE.MeshStandardMaterial({
    color: '#2e7d52',
    roughness: 0.72,
    metalness: 0.02,
  });
  const candleCoreMat = new THREE.MeshStandardMaterial({
    color: '#fff6d6',
    emissive: '#ffbe55',
    emissiveIntensity: 1.85,
    roughness: 0.35,
  });
  const bambooFrameMat = new THREE.MeshStandardMaterial({
    color: '#3a2b1c',
    roughness: 0.85,
  });

  const padGeo = new THREE.CylinderGeometry(0.46, 0.44, 0.04, 14);
  const petalGeo = new THREE.SphereGeometry(0.16, 8, 6);
  petalGeo.scale(0.65, 1.35, 0.32);
  const candleGeo = new THREE.CylinderGeometry(0.06, 0.07, 0.14, 8);
  const riverHaloGeo = new THREE.PlaneGeometry(1.75, 1.75);
  riverHaloGeo.rotateX(-Math.PI * 0.5);

  const skyShellGeo = new THREE.CylinderGeometry(0.46, 0.28, 0.88, 8, 1, true);
  const skyTopGeo = new THREE.CircleGeometry(0.46, 8);
  skyTopGeo.rotateX(-Math.PI * 0.5);
  const skyRimGeo = new THREE.TorusGeometry(0.28, 0.022, 6, 8);
  skyRimGeo.rotateX(Math.PI * 0.5);
  const skyFlameGeo = new THREE.SphereGeometry(0.09, 8, 8);
  const skyHaloGeo = new THREE.PlaneGeometry(1.85, 1.85);

  function buildRiverLanternMesh(styleIdx: LanternStyleIndex, scale = 1.0): {
    mesh: THREE.Group;
    haloMat: THREE.MeshBasicMaterial;
  } {
    const g = new THREE.Group();
    const petalColor = RIVER_COLORS[styleIdx];
    const petalMat = new THREE.MeshStandardMaterial({
      color: petalColor,
      emissive: petalColor,
      emissiveIntensity: 0.52,
      roughness: 0.45,
      side: THREE.DoubleSide,
    });

    const pad = new THREE.Mesh(padGeo, lilyPadMat);
    pad.position.y = 0.02;
    g.add(pad);

    // 两层错位荷花花瓣
    for (let ring = 0; ring < 2; ring++) {
      const count = 6;
      const tilt = ring === 0 ? 0.88 : 0.48;
      const rad = ring === 0 ? 0.25 : 0.16;
      const h = ring === 0 ? 0.12 : 0.17;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + ring * 0.52;
        const pPivot = new THREE.Group();
        pPivot.rotation.y = ang;
        const petal = new THREE.Mesh(petalGeo, petalMat);
        petal.position.set(0, h, rad);
        petal.rotation.x = tilt;
        pPivot.add(petal);
        g.add(pPivot);
      }
    }

    const candle = new THREE.Mesh(candleGeo, candleCoreMat);
    candle.position.y = 0.16;
    g.add(candle);

    const haloMat = new THREE.MeshBasicMaterial({
      map: haloTex,
      color: '#ffcf70',
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const halo = new THREE.Mesh(riverHaloGeo, haloMat);
    halo.position.y = 0.035;
    g.add(halo);

    g.scale.setScalar(scale);
    g.traverse((o) => o.layers.set(1));
    return { mesh: g, haloMat };
  }

  function buildSkyLanternMesh(styleIdx: LanternStyleIndex, scale = 1.0): {
    mesh: THREE.Group;
    shellMat: THREE.MeshStandardMaterial;
    haloMat: THREE.MeshBasicMaterial;
  } {
    const g = new THREE.Group();
    const baseColor = SKY_COLORS[styleIdx];
    const shellMat = new THREE.MeshStandardMaterial({
      color: baseColor,
      emissive: baseColor,
      emissiveIntensity: 1.35,
      roughness: 0.62,
      transparent: true,
      opacity: 0.94,
      side: THREE.DoubleSide,
    });

    const shell = new THREE.Mesh(skyShellGeo, shellMat);
    shell.position.y = 0.46;
    const cap = new THREE.Mesh(skyTopGeo, shellMat);
    cap.position.y = 0.90;
    const rim = new THREE.Mesh(skyRimGeo, bambooFrameMat);
    rim.position.y = 0.02;
    const flame = new THREE.Mesh(skyFlameGeo, candleCoreMat);
    flame.position.y = 0.14;

    const haloMat = new THREE.MeshBasicMaterial({
      map: haloTex,
      color: '#ffbe62',
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const halo = new THREE.Mesh(skyHaloGeo, haloMat);
    halo.position.y = 0.36;
    const haloCross = new THREE.Mesh(skyHaloGeo, haloMat);
    haloCross.rotation.y = Math.PI * 0.5;
    haloCross.position.y = 0.36;

    g.add(shell, cap, rim, flame, halo, haloCross);
    g.scale.setScalar(scale);
    g.traverse((o) => o.layers.set(1));
    return { mesh: g, shellMat, haloMat };
  }

  const riverLanterns: RiverLanternAgent[] = [];
  const skyLanterns: SkyLanternAgent[] = [];
  const sharedChain: SharedLanternPayload[] = [];
  let idSeq = 1;

  // 预布 8 盏氛围荷花河灯（入夜渐亮飘荡在开阔水面）
  const ambientRiverSpots: Array<[number, number]> = [
    [62, 18], [94, 12], [116, -6], [48, -14],
    [-24, 12], [138, 16], [176, -12], [208, -22],
  ];
  ambientRiverSpots.forEach(([rx, rz], idx) => {
    const built = buildRiverLanternMesh((idx % 3) as LanternStyleIndex, 1.05);
    built.mesh.position.set(rx, WATER_LEVEL + 0.04, rz);
    ambientRiverGroup.add(built.mesh);
    riverLanterns.push({
      id: `amb-r-${idx}`,
      mesh: built.mesh,
      haloMat: built.haloMat,
      x: rx,
      z: rz,
      vx: Math.cos(idx * 1.4) * 0.22,
      vz: Math.sin(idx * 1.4) * 0.22,
      phase: idx * 0.85,
      scale: 1.05,
      featured: false,
      isShared: false,
      message: '',
    });
  });

  // 预布 10 盏夜间慢升孔明灯
  const ambientSkySpots: Array<[number, number]> = [
    [45, -18], [88, 4], [122, -26], [168, -32], [218, -38],
    [-16, -24], [12, 22], [104, -52], [254, -46], [68, -68],
  ];
  ambientSkySpots.forEach(([sx, sz], idx) => {
    const built = buildSkyLanternMesh((idx % 3) as LanternStyleIndex, 1.15);
    const startY = 8 + (idx * 7.5) % 62;
    built.mesh.position.set(sx, startY, sz);
    skyGroup.add(built.mesh);
    skyLanterns.push({
      id: `amb-s-${idx}`,
      mesh: built.mesh,
      shellMat: built.shellMat,
      haloMat: built.haloMat,
      x: sx,
      y: startY,
      z: sz,
      spawnX: sx,
      spawnZ: sz,
      vy: 1.35 + (idx % 4) * 0.22,
      maxY: 78 + (idx % 4) * 8,
      phase: idx * 1.1,
      scale: 1.15,
      featured: false,
      isShared: false,
      message: '',
    });
  });

  function resolveWaterReleasePoint(originPos: THREE.Vector3, yaw: number): { x: number; z: number } {
    const tx = originPos.x + Math.sin(yaw) * 4.5;
    const tz = originPos.z + Math.cos(yaw) * 4.5;
    if (getShoreSignedDistance(tx, tz) <= -1.8) {
      return { x: tx, z: tz };
    }
    const px = originPos.x;
    const pz = originPos.z;
    const gx = getShoreSignedDistance(px + 2, pz) - getShoreSignedDistance(px - 2, pz);
    const gz = getShoreSignedDistance(px, pz + 2) - getShoreSignedDistance(px, pz - 2);
    const len = Math.hypot(gx, gz);
    if (len > 0.01) {
      const nx = -gx / len;
      const nz = -gz / len;
      for (let d = 4; d <= 34; d += 2) {
        const cx = px + nx * d;
        const cz = pz + nz * d;
        if (getShoreSignedDistance(cx, cz) <= -2.2) {
          return { x: cx, z: cz };
        }
      }
    }
    return { x: 76, z: 34 };
  }

  function buildShareUrl(): string {
    const base = `${window.location.origin}${window.location.pathname}`;
    const token = encodeLanternsToParam(sharedChain);
    return token ? `${base}?lantern=${token}` : base;
  }

  function releaseLantern(opts: ReleaseLanternOptions): ReleaseLanternResult {
    const cleanMsg = sanitizeText(opts.message || '愿岁岁平安，龙湖晚风温柔', 36);
    const cleanAuthor = opts.author ? sanitizeText(opts.author, 12) : undefined;
    const id = `wish-${idSeq++}`;

    if (opts.kind === 'river') {
      const pt = opts.exactPos
        ? { x: opts.exactPos.x, z: opts.exactPos.z }
        : resolveWaterReleasePoint(opts.originPos, opts.yaw);
      const built = buildRiverLanternMesh(opts.style, 1.38);
      built.mesh.position.set(pt.x, WATER_LEVEL + 0.05, pt.z);
      featuredRiverGroup.add(built.mesh);

      const gx = getShoreSignedDistance(pt.x + 2, pt.z) - getShoreSignedDistance(pt.x - 2, pt.z);
      const gz = getShoreSignedDistance(pt.x, pt.z + 2) - getShoreSignedDistance(pt.x, pt.z - 2);
      const glen = Math.hypot(gx, gz) || 1;
      const agent: RiverLanternAgent = {
        id,
        mesh: built.mesh,
        haloMat: built.haloMat,
        x: pt.x,
        z: pt.z,
        vx: (-gx / glen) * 0.42,
        vz: (-gz / glen) * 0.42,
        phase: Math.random() * Math.PI * 2,
        scale: 1.38,
        featured: true,
        isShared: Boolean(opts.isShared),
        message: cleanMsg,
        author: cleanAuthor,
      };
      riverLanterns.push(agent);

      const payload: SharedLanternPayload = {
        k: 'river',
        s: opts.style,
        m: cleanMsg,
        ...(cleanAuthor ? { a: cleanAuthor } : {}),
        x: pt.x,
        z: pt.z,
        h: opts.hours,
      };
      sharedChain.push(payload);
      if (sharedChain.length > 3) sharedChain.shift();

      return {
        lanternId: id,
        worldPos: built.mesh.position.clone(),
        shareUrl: buildShareUrl(),
        payload,
      };
    }

    // 放飞孔明灯
    const sx = opts.exactPos ? opts.exactPos.x : opts.originPos.x + Math.sin(opts.yaw) * 2.2;
    const sz = opts.exactPos ? opts.exactPos.z : opts.originPos.z + Math.cos(opts.yaw) * 2.2;
    const groundY = Math.max(WATER_LEVEL + 0.6, getGroundHeight(sx, sz));
    const sy = opts.exactPos ? groundY + 4.5 : groundY + 1.5;

    const built = buildSkyLanternMesh(opts.style, 1.48);
    built.mesh.position.set(sx, sy, sz);
    skyGroup.add(built.mesh);

    const agent: SkyLanternAgent = {
      id,
      mesh: built.mesh,
      shellMat: built.shellMat,
      haloMat: built.haloMat,
      x: sx,
      y: sy,
      z: sz,
      spawnX: sx,
      spawnZ: sz,
      vy: 1.65,
      maxY: 88,
      phase: Math.random() * Math.PI * 2,
      scale: 1.48,
      featured: true,
      isShared: Boolean(opts.isShared),
      message: cleanMsg,
      author: cleanAuthor,
    };
    skyLanterns.push(agent);

    const payload: SharedLanternPayload = {
      k: 'sky',
      s: opts.style,
      m: cleanMsg,
      ...(cleanAuthor ? { a: cleanAuthor } : {}),
      x: sx,
      z: sz,
      h: opts.hours,
    };
    sharedChain.push(payload);
    if (sharedChain.length > 3) sharedChain.shift();

    return {
      lanternId: id,
      worldPos: built.mesh.position.clone(),
      shareUrl: buildShareUrl(),
      payload,
    };
  }

  function update(elapsed: number, dt: number, nightFactor: number): void {
    const ambAlpha = THREE.MathUtils.smoothstep(nightFactor, 0.22, 0.72);
    ambientRiverGroup.visible = ambAlpha > 0.02;

    const skyActive = ambAlpha > 0.02 || skyLanterns.some((s) => s.featured);
    skyGroup.visible = skyActive;

    candleCoreMat.emissiveIntensity = 1.45 + Math.sin(elapsed * 9.5) * 0.25 + ambAlpha * 0.9;

    for (let i = 0; i < riverLanterns.length; i++) {
      const r = riverLanterns[i];
      if (!r.featured && ambAlpha <= 0.02) continue;

      const candX = r.x + (r.vx + Math.sin(elapsed * 0.35 + r.phase) * 0.14) * dt;
      const candZ = r.z + (r.vz + Math.cos(elapsed * 0.28 + r.phase) * 0.14) * dt;
      const sd = getShoreSignedDistance(candX, candZ);
      if (sd < -1.4) {
        r.x = candX;
        r.z = candZ;
      } else {
        // 碰到浅滩或对岸柔和折返漂回湖心
        const gx = getShoreSignedDistance(r.x + 2, r.z) - getShoreSignedDistance(r.x - 2, r.z);
        const gz = getShoreSignedDistance(r.x, r.z + 2) - getShoreSignedDistance(r.x, r.z - 2);
        const glen = Math.hypot(gx, gz) || 1;
        r.vx = (-gx / glen) * 0.35;
        r.vz = (-gz / glen) * 0.35;
      }

      // 微小阻尼保留持续轻漂速度
      const speed = Math.hypot(r.vx, r.vz);
      if (speed > 0.28) {
        r.vx *= 1 - Math.min(0.4, dt * 0.18);
        r.vz *= 1 - Math.min(0.4, dt * 0.18);
      }

      r.mesh.position.set(r.x, WATER_LEVEL + 0.045 + Math.sin(elapsed * 2.1 + r.phase) * 0.03, r.z);
      r.mesh.rotation.y = elapsed * 0.18 + r.phase;
      r.mesh.rotation.z = Math.sin(elapsed * 1.6 + r.phase) * 0.045;
      const glowMult = r.featured ? Math.max(0.65, ambAlpha) : ambAlpha;
      r.haloMat.opacity = glowMult * (0.5 + 0.14 * Math.sin(elapsed * 4.5 + r.phase));
    }

    for (let i = 0; i < skyLanterns.length; i++) {
      const s = skyLanterns[i];
      const vis = s.featured || ambAlpha > 0.02;
      s.mesh.visible = vis;
      if (!vis) continue;

      if (s.y < s.maxY) {
        s.y += s.vy * dt;
        s.x += Math.sin(elapsed * 0.45 + s.phase) * 0.65 * dt + 0.22 * dt;
        s.z += Math.cos(elapsed * 0.38 + s.phase) * 0.52 * dt;
      } else if (!s.featured) {
        // 氛围孔明灯高空渐隐后在原点重新起飞循环
        s.x = s.spawnX;
        s.z = s.spawnZ;
        s.y = 4.5;
      } else {
        // 用户祈愿孔明灯升至高位后缓缓盘旋悬停
        s.x += Math.sin(elapsed * 0.4 + s.phase) * 0.45 * dt;
        s.z += Math.cos(elapsed * 0.35 + s.phase) * 0.45 * dt;
      }

      s.mesh.position.set(s.x, s.y + Math.sin(elapsed * 1.7 + s.phase) * 0.12, s.z);
      s.mesh.rotation.y = elapsed * 0.16 + s.phase;
      s.mesh.rotation.z = Math.sin(elapsed * 1.4 + s.phase) * 0.05;

      const flicker = 0.88 + 0.14 * Math.sin(elapsed * 8.0 + s.phase * 2.0);
      const lum = (s.featured ? Math.max(0.75, ambAlpha) : ambAlpha) * flicker;
      s.shellMat.emissiveIntensity = 1.15 * lum + 0.35;
      s.haloMat.opacity = 0.42 * lum;
    }
  }

  function getFeaturedLanterns(): FeaturedLanternView[] {
    const out: FeaturedLanternView[] = [];
    for (const r of riverLanterns) {
      if (r.featured) {
        out.push({
          id: r.id,
          kind: 'river',
          message: r.message,
          author: r.author,
          worldPos: r.mesh.position,
          isShared: r.isShared,
        });
      }
    }
    for (const s of skyLanterns) {
      if (s.featured) {
        out.push({
          id: s.id,
          kind: 'sky',
          message: s.message,
          author: s.author,
          worldPos: s.mesh.position,
          isShared: s.isShared,
        });
      }
    }
    return out;
  }

  function getLanternCameraPose(id: string, outPos: THREE.Vector3, outTarget: THREE.Vector3): boolean {
    const found = getFeaturedLanterns().find((f) => f.id === id);
    if (!found) return false;
    const p = found.worldPos;
    outTarget.set(p.x, p.y + 0.65, p.z);
    // 若灯靠近任意跨湖桥，镜头自动向远离桥体的一侧偏移避免被桥拱遮挡
    let sideSign = 1;
    for (const bx of BRIDGE_XS) {
      if (Math.abs(p.x - bx) < 16) {
        sideSign = p.x >= bx ? 1 : -1;
        break;
      }
    }
    if (found.kind === 'river') {
      outPos.set(p.x + sideSign * 6.5, p.y + 4.2, p.z + 9.2);
    } else {
      outPos.set(p.x + sideSign * 8.5, Math.max(4.5, p.y + 1.8), p.z + 11.5);
    }
    return true;
  }

  return {
    group,
    aoSkipObjects: [skyGroup, ambientRiverGroup, featuredRiverGroup],
    releaseLantern,
    getFeaturedLanterns,
    getLanternCameraPose,
    getShareUrl: buildShareUrl,
    update,
  };
}
