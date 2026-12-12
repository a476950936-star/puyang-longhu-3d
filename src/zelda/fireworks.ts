import * as THREE from 'three';
import type { AmbientAudioController } from '../core/ambientAudio';

export type FireworkStyle = 'willow' | 'heart' | 'peony' | 'dragon';

export const FIREWORK_STYLE_LABELS: Record<FireworkStyle, string> = {
  willow: '金色垂柳',
  heart: '浪漫爱心',
  peony: '彩虹牡丹',
  dragon: '中华金龙',
};

const MAX_ROCKETS = 12;
const MAX_SPARKS = 3600;

interface RocketSlot {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  age: number;
  fuse: number;
  style: FireworkStyle;
  color: THREE.Color;
  trailAccum: number;
}

function createSparkTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  g.addColorStop(0.28, 'rgba(255, 245, 215, 0.92)');
  g.addColorStop(0.65, 'rgba(255, 210, 140, 0.35)');
  g.addColorStop(1.0, 'rgba(255, 180, 90, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 龙湖 3D 卡通烟花与盛大烟花秀系统（Layer 1，自然接入平面倒影）
 * - 零每帧内存分配的定长对象池：12 枚升空火箭 + 3600 颗星粒 + 1 盏共享爆闪点光源
 * - 支持 4 种造型：金色垂柳 / 浪漫爱心 / 彩虹牡丹 / 中华金龙
 */
export class FireworkSystem {
  public readonly group = new THREE.Group();

  private readonly rockets: RocketSlot[] = [];
  private readonly sparkPos = new Float32Array(MAX_SPARKS * 3);
  private readonly sparkVel = new Float32Array(MAX_SPARKS * 3);
  private readonly sparkCol = new Float32Array(MAX_SPARKS * 3);
  private readonly sparkBaseCol = new Float32Array(MAX_SPARKS * 3);
  private readonly sparkAge = new Float32Array(MAX_SPARKS);
  private readonly sparkLife = new Float32Array(MAX_SPARKS);
  private readonly sparkGravity = new Float32Array(MAX_SPARKS);
  private readonly sparkDrag = new Float32Array(MAX_SPARKS);
  private readonly sparkGeo: THREE.BufferGeometry;
  private readonly sparkPoints: THREE.Points;
  private sparkCursor = 0;

  private readonly burstLight: THREE.PointLight;
  private burstLightDecay = 0;
  private audioRef: AmbientAudioController | null = null;

  // 烟花连发秀队列
  private showActive = false;
  private showElapsed = 0;
  private showNextIndex = 0;
  private readonly showOrigin = new THREE.Vector3(274, 1.8, -44);
  private readonly showSchedule: Array<{ time: number; ox: number; oz: number; style: FireworkStyle }> = [
    { time: 0.0, ox: 0, oz: 0, style: 'willow' },
    { time: 0.55, ox: -6, oz: 3, style: 'peony' },
    { time: 1.15, ox: 6, oz: -3, style: 'heart' },
    { time: 2.0, ox: 0, oz: 0, style: 'dragon' },
    { time: 2.85, ox: -8, oz: -2, style: 'willow' },
    { time: 3.4, ox: 8, oz: 2, style: 'willow' },
    { time: 4.3, ox: 0, oz: 2, style: 'heart' },
    { time: 5.1, ox: -5, oz: -4, style: 'peony' },
    { time: 5.8, ox: 5, oz: 4, style: 'peony' },
    { time: 6.7, ox: 0, oz: 0, style: 'dragon' },
    { time: 7.7, ox: -7, oz: 3, style: 'heart' },
    { time: 8.4, ox: 7, oz: -3, style: 'willow' },
    { time: 9.3, ox: -3, oz: 0, style: 'dragon' },
    { time: 9.65, ox: 3, oz: 0, style: 'peony' },
  ];

  private readonly tmpCol = new THREE.Color();
  private readonly tmpLaunchPos = new THREE.Vector3();

  constructor() {
    for (let i = 0; i < MAX_ROCKETS; i++) {
      this.rockets.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        age: 0,
        fuse: 1.1,
        style: 'peony',
        color: new THREE.Color('#ffd86b'),
        trailAccum: 0,
      });
    }

    for (let i = 0; i < MAX_SPARKS; i++) {
      this.sparkAge[i] = 999;
      this.sparkLife[i] = 1;
      this.sparkPos[i * 3 + 1] = -9999;
    }

    this.sparkGeo = new THREE.BufferGeometry();
    this.sparkGeo.setAttribute('position', new THREE.BufferAttribute(this.sparkPos, 3));
    this.sparkGeo.setAttribute('color', new THREE.BufferAttribute(this.sparkCol, 3));

    const mat = new THREE.PointsMaterial({
      map: createSparkTexture(),
      size: 3.15,
      vertexColors: true,
      transparent: true,
      opacity: 1.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      fog: false,
    });

    this.sparkPoints = new THREE.Points(this.sparkGeo, mat);
    this.sparkPoints.layers.set(1);
    this.sparkPoints.frustumCulled = false;
    this.sparkPoints.renderOrder = 32;
    this.group.add(this.sparkPoints);

    this.burstLight = new THREE.PointLight('#ffd288', 0, 180, 1.4);
    this.group.add(this.burstLight);
  }

  public isShowActive(): boolean {
    return this.showActive;
  }

  public launch(origin: THREE.Vector3, style: FireworkStyle = 'peony', audio?: AmbientAudioController): void {
    if (audio) this.audioRef = audio;
    const slot = this.rockets.find((r) => !r.active);
    if (!slot) return;

    slot.active = true;
    slot.pos.copy(origin);
    slot.age = 0;
    slot.fuse = style === 'dragon' ? 0.72 : 0.66 + Math.random() * 0.1;
    slot.style = style;
    slot.trailAccum = 0;

    const upSpeed = 17.5 + Math.random() * 2.5;
    slot.vel.set((Math.random() - 0.5) * 3.0, upSpeed, (Math.random() - 0.5) * 3.0);

    if (style === 'willow') slot.color.set('#ffd978');
    else if (style === 'heart') slot.color.set('#ff5c96');
    else if (style === 'dragon') slot.color.set('#ffb838');
    else slot.color.setHSL(Math.random(), 0.92, 0.65);

    this.audioRef?.playFireworkLaunch();
  }

  public startShow(origin: THREE.Vector3, audio?: AmbientAudioController): void {
    if (audio) this.audioRef = audio;
    this.showOrigin.copy(origin);
    this.showActive = true;
    this.showElapsed = 0;
    this.showNextIndex = 0;
  }

  private spawnSpark(
    px: number,
    py: number,
    pz: number,
    vx: number,
    vy: number,
    vz: number,
    r: number,
    g: number,
    b: number,
    life: number,
    gravity: number,
    drag: number
  ): void {
    const idx = this.sparkCursor;
    this.sparkCursor = (this.sparkCursor + 1) % MAX_SPARKS;
    const i3 = idx * 3;
    this.sparkPos[i3] = px;
    this.sparkPos[i3 + 1] = py;
    this.sparkPos[i3 + 2] = pz;
    this.sparkVel[i3] = vx;
    this.sparkVel[i3 + 1] = vy;
    this.sparkVel[i3 + 2] = vz;
    this.sparkBaseCol[i3] = r;
    this.sparkBaseCol[i3 + 1] = g;
    this.sparkBaseCol[i3 + 2] = b;
    this.sparkCol[i3] = r;
    this.sparkCol[i3 + 1] = g;
    this.sparkCol[i3 + 2] = b;
    this.sparkAge[idx] = 0;
    this.sparkLife[idx] = life;
    this.sparkGravity[idx] = gravity;
    this.sparkDrag[idx] = drag;
  }

  private burstRocket(r: RocketSlot): void {
    const px = r.pos.x;
    const py = r.pos.y;
    const pz = r.pos.z;

    this.burstLight.position.set(px, py, pz);
    this.burstLight.color.copy(r.color);
    this.burstLight.intensity = 110;
    this.burstLightDecay = 1.0;
    this.audioRef?.playFireworkBurst();

    if (r.style === 'willow') {
      const count = 175;
      for (let i = 0; i < count; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i + Math.random() * 0.15;
        const speed = 13 + Math.random() * 11;
        this.tmpCol.setHSL(0.11 + Math.random() * 0.04, 0.92, 0.68 + Math.random() * 0.2);
        this.spawnSpark(
          px,
          py,
          pz,
          Math.sin(phi) * Math.cos(theta) * speed,
          Math.cos(phi) * speed + 3.0,
          Math.sin(phi) * Math.sin(theta) * speed,
          this.tmpCol.r,
          this.tmpCol.g,
          this.tmpCol.b,
          2.1 + Math.random() * 0.85,
          7.8,
          1.45
        );
      }
      return;
    }

    if (r.style === 'heart') {
      const count = 135;
      const yaw = Math.random() * Math.PI;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      for (let i = 0; i < count; i++) {
        const t = (i / count) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        const sc = 1.05 + (i % 2) * 0.18;
        const vx = hx * cosY * sc;
        const vy = hy * sc + 3.5;
        const vz = hx * sinY * sc + (Math.random() - 0.5) * 2.4;
        this.tmpCol.setHSL(0.93 + (Math.random() - 0.5) * 0.05, 0.95, 0.65);
        this.spawnSpark(px, py, pz, vx, vy, vz, this.tmpCol.r, this.tmpCol.g, this.tmpCol.b, 1.85 + Math.random() * 0.45, 5.2, 1.35);
      }
      return;
    }

    if (r.style === 'dragon') {
      // 双螺旋金红中华龙腾图案
      const count = 190;
      const baseAngle = Math.random() * Math.PI * 2;
      for (let i = 0; i < count; i++) {
        const u = i / count;
        const spiral = baseAngle + u * Math.PI * 5.0;
        const rad = 6.0 + u * 22.0;
        const vx = Math.cos(spiral) * rad;
        const vz = Math.sin(spiral) * rad;
        const vy = (u - 0.3) * 18.0 + Math.sin(u * Math.PI * 4) * 5.0;
        const isCore = i % 3 === 0;
        if (isCore) this.tmpCol.set('#ff4e32');
        else this.tmpCol.set('#ffd24a');
        this.spawnSpark(px, py, pz, vx, vy, vz, this.tmpCol.r, this.tmpCol.g, this.tmpCol.b, 2.0 + Math.random() * 0.5, 5.6, 1.25);
      }
      return;
    }

    // 彩虹牡丹（内外双层球壳）
    const hueA = Math.random();
    const hueB = (hueA + 0.42) % 1.0;
    const count = 185;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const outer = i % 3 !== 0;
      const speed = outer ? 18 + Math.random() * 6 : 9.5 + Math.random() * 4;
      this.tmpCol.setHSL(outer ? (hueA + (i % 5) * 0.05) % 1.0 : hueB, 0.95, 0.66);
      this.spawnSpark(
        px,
        py,
        pz,
        Math.sin(phi) * Math.cos(theta) * speed,
        Math.cos(phi) * speed + 2.0,
        Math.sin(phi) * Math.sin(theta) * speed,
        this.tmpCol.r,
        this.tmpCol.g,
        this.tmpCol.b,
        1.65 + Math.random() * 0.55,
        6.5,
        1.5
      );
    }
  }

  public update(dt: number): void {
    // 1. 烟花连发秀调度
    if (this.showActive) {
      this.showElapsed += dt;
      while (this.showNextIndex < this.showSchedule.length && this.showElapsed >= this.showSchedule[this.showNextIndex].time) {
        const item = this.showSchedule[this.showNextIndex++];
        this.tmpLaunchPos.set(this.showOrigin.x + item.ox, this.showOrigin.y, this.showOrigin.z + item.oz);
        this.launch(this.tmpLaunchPos, item.style);
      }
      if (this.showNextIndex >= this.showSchedule.length && this.showElapsed > 12.2) {
        this.showActive = false;
      }
    }

    // 2. 更新升空火箭与拖尾火花
    for (const r of this.rockets) {
      if (!r.active) continue;
      r.age += dt;
      r.vel.y -= 9.5 * dt;
      r.pos.addScaledVector(r.vel, dt);

      r.trailAccum += dt;
      if (r.trailAccum >= 0.022) {
        r.trailAccum = 0;
        this.spawnSpark(
          r.pos.x + (Math.random() - 0.5) * 0.25,
          r.pos.y,
          r.pos.z + (Math.random() - 0.5) * 0.25,
          (Math.random() - 0.5) * 1.4,
          -3.0,
          (Math.random() - 0.5) * 1.4,
          1.0,
          0.84,
          0.48,
          0.38,
          4.0,
          1.2
        );
      }

      if (r.age >= r.fuse) {
        r.active = false;
        this.burstRocket(r);
      }
    }

    // 3. 爆闪灯光衰减
    if (this.burstLightDecay > 0) {
      this.burstLightDecay = Math.max(0, this.burstLightDecay - dt * 2.4);
      this.burstLight.intensity = 110 * this.burstLightDecay * this.burstLightDecay;
    }

    // 4. 更新全部星粒
    let anyDirty = false;
    for (let i = 0; i < MAX_SPARKS; i++) {
      const age = this.sparkAge[i];
      const life = this.sparkLife[i];
      if (age >= life) continue;
      anyDirty = true;
      const nextAge = age + dt;
      this.sparkAge[i] = nextAge;
      const i3 = i * 3;
      if (nextAge >= life) {
        this.sparkPos[i3 + 1] = -9999;
        this.sparkCol[i3] = 0;
        this.sparkCol[i3 + 1] = 0;
        this.sparkCol[i3 + 2] = 0;
        continue;
      }

      const damp = Math.exp(-this.sparkDrag[i] * dt);
      this.sparkVel[i3] *= damp;
      this.sparkVel[i3 + 1] = this.sparkVel[i3 + 1] * damp - this.sparkGravity[i] * dt;
      this.sparkVel[i3 + 2] *= damp;

      this.sparkPos[i3] += this.sparkVel[i3] * dt;
      this.sparkPos[i3 + 1] += this.sparkVel[i3 + 1] * dt;
      this.sparkPos[i3 + 2] += this.sparkVel[i3 + 2] * dt;

      const t = nextAge / life;
      const fade = Math.pow(Math.max(0, 1.0 - t), 1.45);
      this.sparkCol[i3] = this.sparkBaseCol[i3] * fade;
      this.sparkCol[i3 + 1] = this.sparkBaseCol[i3 + 1] * fade;
      this.sparkCol[i3 + 2] = this.sparkBaseCol[i3 + 2] * fade;
    }

    if (anyDirty) {
      (this.sparkGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (this.sparkGeo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    }
  }
}
