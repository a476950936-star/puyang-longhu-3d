import * as THREE from 'three';
import { FOUNTAIN_ORIGIN, getShoreSignedDistance } from '../zelda/layout';

/**
 * 极简五声音阶古韵湖风氛围音合成器（零外部音频文件依赖）
 * - 开启「音乐」后淡入轻柔五声旋律 + 空间环境音景（近岸水波、喷泉水幕、昼间鸟鸣、夏夜虫鸣）
 */
export class AmbientAudioController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private spatialGain: GainNode | null = null;
  private noteTimer: number | null = null;
  private enabled = false;
  private step = 0;

  // 空间环境音节点
  private noiseSource: AudioBufferSourceNode | null = null;
  private waterGain: GainNode | null = null;
  private fountainGain: GainNode | null = null;
  private bioCooldown = 1.6;
  private cicadaPhase = 0;

  // 中国传统宫商角徵羽五声音阶频率（D调温润音域）
  private readonly scaleHz = [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
  private readonly melodyPattern = [0, 2, 4, 3, 5, 4, 2, 1, 0, 2, 3, 4, 6, 5, 4, 2];

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (this.enabled) {
      this.stop();
    } else {
      this.start();
    }
    return this.enabled;
  }

  private ensureAudioContext(): AudioContext | null {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);

      this.spatialGain = this.ctx.createGain();
      this.spatialGain.gain.value = 0.0001;
      this.spatialGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public start(): void {
    if (this.enabled) return;
    const ctx = this.ensureAudioContext();
    if (!ctx || !this.masterGain) return;

    this.enabled = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(0.08, now + 0.65);

    if (this.spatialGain) {
      this.spatialGain.gain.cancelScheduledValues(now);
      this.spatialGain.gain.setValueAtTime(Math.max(0.0001, this.spatialGain.gain.value), now);
      this.spatialGain.gain.linearRampToValueAtTime(0.24, now + 0.65);
    }

    this.scheduleNextNote();
    this.startSpatialLoops();
    this.noteTimer = window.setInterval(() => {
      if (this.enabled) this.scheduleNextNote();
    }, 1750);
  }

  private startSpatialLoops(): void {
    if (!this.ctx || !this.spatialGain || this.noiseSource) return;
    const ctx = this.ctx;
    const sampleRate = ctx.sampleRate;
    const len = sampleRate * 2;
    const buf = ctx.createBuffer(1, len, sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 2.8;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const waterLp = ctx.createBiquadFilter();
    waterLp.type = 'lowpass';
    waterLp.frequency.value = 440;
    this.waterGain = ctx.createGain();
    this.waterGain.gain.value = 0.0;

    const fountainBp = ctx.createBiquadFilter();
    fountainBp.type = 'bandpass';
    fountainBp.frequency.value = 950;
    fountainBp.Q.value = 0.8;
    this.fountainGain = ctx.createGain();
    this.fountainGain.gain.value = 0.0;

    src.connect(waterLp).connect(this.waterGain).connect(this.spatialGain);
    src.connect(fountainBp).connect(this.fountainGain).connect(this.spatialGain);
    src.start();
    this.noiseSource = src;
  }

  private stopSpatialLoops(): void {
    if (this.noiseSource) {
      try {
        this.noiseSource.stop();
        this.noiseSource.disconnect();
      } catch {
        // 忽略已停止异常
      }
      this.noiseSource = null;
    }
    this.waterGain = null;
    this.fountainGain = null;
  }

  public updateSpatial(cameraPos: THREE.Vector3, nightFactor: number, rainFactor: number, elapsed = 0): void {
    if (!this.enabled || !this.ctx || !this.spatialGain) return;
    const now = this.ctx.currentTime;
    const altAtten = THREE.MathUtils.clamp(1 - (cameraPos.y - 6) / 76, 0.14, 1);

    // 1. 湖水拍岸声
    if (this.waterGain) {
      const sd = getShoreSignedDistance(cameraPos.x, cameraPos.z);
      const nearLake = sd <= 0 ? 1.0 : THREE.MathUtils.clamp(1 - sd / 46, 0.08, 1);
      const waveLfo = 0.72 + 0.28 * Math.sin(elapsed * 1.35);
      const targetWater = nearLake * altAtten * waveLfo * 0.42;
      this.waterGain.gain.setTargetAtTime(targetWater, now, 0.12);
    }

    // 2. 喷泉水柱声
    if (this.fountainGain) {
      const distF = Math.hypot(cameraPos.x - FOUNTAIN_ORIGIN.x, cameraPos.z - FOUNTAIN_ORIGIN.z);
      const fWeight = THREE.MathUtils.clamp(1 - distF / 95, 0, 1);
      this.fountainGain.gain.setTargetAtTime(fWeight * altAtten * 0.48, now, 0.12);
    }

    // 3. 白天轻脆鸟鸣 / 夏夜知了蝉鸣与蟋蟀虫吟
    this.bioCooldown -= 0.016;
    if (this.bioCooldown <= 0 && rainFactor < 0.4) {
      if (nightFactor < 0.45) {
        this.bioCooldown = 2.4 + Math.random() * 2.4;
        this.triggerBirdChirp(altAtten);
      } else {
        this.bioCooldown = 2.1 + Math.random() * 1.9;
        this.cicadaPhase++;
        if (this.cicadaPhase % 2 === 0) {
          this.triggerSummerCicada(altAtten);
        } else {
          this.triggerCricketPulse(altAtten);
        }
      }
    }
  }

  private triggerBirdChirp(atten: number): void {
    if (!this.ctx || !this.spatialGain) return;
    const now = this.ctx.currentTime;
    const baseHz = 2450 + Math.random() * 1250;
    [0, 0.11].forEach((off, idx) => {
      if (!this.ctx || !this.spatialGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseHz + idx * 320, now + off);
      osc.frequency.exponentialRampToValueAtTime(baseHz + 580, now + off + 0.07);
      g.gain.setValueAtTime(0.0001, now + off);
      g.gain.linearRampToValueAtTime(0.16 * atten, now + off + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.09);
      osc.connect(g).connect(this.spatialGain);
      osc.start(now + off);
      osc.stop(now + off + 0.1);
    });
  }

  private triggerCricketPulse(atten: number): void {
    if (!this.ctx || !this.spatialGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(4250, now);
    g.gain.setValueAtTime(0.0001, now);
    for (let k = 0; k < 4; k++) {
      const t = now + k * 0.065;
      g.gain.linearRampToValueAtTime(0.095 * atten, t + 0.015);
      g.gain.linearRampToValueAtTime(0.004, t + 0.05);
    }
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    osc.connect(g).connect(this.spatialGain);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  /** 夏夜树梢柔和知了/金蝉鸣叫声「知了—知了—」 */
  private triggerSummerCicada(atten: number): void {
    if (!this.ctx || !this.spatialGain) return;
    const now = this.ctx.currentTime;
    [0, 0.24].forEach((off, idx) => {
      if (!this.ctx || !this.spatialGain) return;
      const osc = this.ctx.createOscillator();
      const mod = this.ctx.createOscillator();
      const modGain = this.ctx.createGain();
      const g = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(idx === 0 ? 5200 : 4950, now + off);
      mod.type = 'sine';
      mod.frequency.setValueAtTime(28, now + off);
      modGain.gain.setValueAtTime(320, now + off);
      mod.connect(modGain).connect(osc.frequency);

      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(4800, now + off);
      bp.Q.setValueAtTime(2.5, now + off);

      g.gain.setValueAtTime(0.0001, now + off);
      g.gain.linearRampToValueAtTime(0.075 * atten, now + off + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.19);

      osc.connect(bp).connect(g).connect(this.spatialGain);
      osc.start(now + off);
      mod.start(now + off);
      osc.stop(now + off + 0.21);
      mod.stop(now + off + 0.21);
    });
  }

  /** 找金蝉靠近树干时的提示蝉鸣（即使背景音乐未开也有微弱反馈） */
  public playCicadaCue(proximity = 0.7): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = THREE.MathUtils.clamp(proximity, 0.25, 1.0) * 0.042;
    [0, 0.16].forEach((off, idx) => {
      const osc = ctx.createOscillator();
      const bp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(idx === 0 ? 5350 : 5020, now + off);
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(4900, now + off);
      bp.Q.setValueAtTime(2.4, now + off);
      g.gain.setValueAtTime(0.0001, now + off);
      g.gain.linearRampToValueAtTime(vol, now + off + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.14);
      osc.connect(bp).connect(g).connect(ctx.destination);
      osc.start(now + off);
      osc.stop(now + off + 0.15);
    });
  }

  private scheduleNextNote(): void {
    if (!this.ctx || !this.masterGain || !this.enabled) return;
    const now = this.ctx.currentTime;
    const idx = this.melodyPattern[this.step % this.melodyPattern.length];
    const freq = this.scaleHz[idx];
    this.step++;

    // 柔和古筝/钟磬余韵音色（基频正弦 + 轻柔八度泛音）
    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(freq * 0.5, now);

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.22;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.32, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

    osc.connect(env);
    subOsc.connect(subGain);
    subGain.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + 2.7);
    subOsc.stop(now + 2.7);
  }

  public stop(): void {
    this.enabled = false;
    if (this.noteTimer !== null) {
      clearInterval(this.noteTimer);
      this.noteTimer = null;
    }
    this.stopSpatialLoops();
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }
    if (this.ctx && this.spatialGain) {
      const now = this.ctx.currentTime;
      this.spatialGain.gain.cancelScheduledValues(now);
      this.spatialGain.gain.setValueAtTime(this.spatialGain.gain.value, now);
      this.spatialGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }
  }

  public playFireworkLaunch(): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.42);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.04, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.48);
  }

  public playFireworkBurst(): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.34);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  public playSplash(): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.16);
    g.gain.setValueAtTime(0.06, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  public playRowStroke(): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.14);
    g.gain.setValueAtTime(0.028, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  public playBiteAlert(): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [659.25, 880].forEach((hz, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(hz, now + i * 0.08);
      g.gain.setValueAtTime(0.06, now + i * 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.22);
      osc.connect(g).connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.24);
    });
  }

  public playCatchChime(): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [392.0, 440.0, 523.25, 659.25].forEach((hz, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(hz, now + i * 0.075);
      g.gain.setValueAtTime(0.07, now + i * 0.075);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.075 + 0.38);
      osc.connect(g).connect(ctx.destination);
      osc.start(now + i * 0.075);
      osc.stop(now + i * 0.075 + 0.4);
    });
  }

  /** 清脆金属共享单车铃声（叮铃叮铃） */
  public playBikeBell(): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.14].forEach((offset) => {
      [2480, 3720].forEach((hz, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(hz, now + offset);
        g.gain.setValueAtTime(idx === 0 ? 0.075 : 0.035, now + offset);
        g.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.34);
        osc.connect(g).connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.36);
      });
    });
  }

  /** 无人机起飞/返航清亮电子提示音 */
  public playDroneChime(takeoff = true): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = takeoff ? [523.25, 659.25, 783.99] : [783.99, 659.25, 523.25];
    notes.forEach((hz, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(hz, now + i * 0.065);
      g.gain.setValueAtTime(0.05, now + i * 0.065);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.065 + 0.24);
      osc.connect(g).connect(ctx.destination);
      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 0.26);
    });
  }

  /** 放河灯/孔明灯柔美五声琵琶刮奏音 */
  public playLanternChime(): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [392.0, 440.0, 523.25, 587.33, 659.25].forEach((hz, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(hz, now + i * 0.06);
      g.gain.setValueAtTime(0.0001, now + i * 0.06);
      g.gain.linearRampToValueAtTime(0.06, now + i * 0.06 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.65);
      osc.connect(g).connect(ctx.destination);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.68);
    });
  }

  /** 岸边抛鱼食三连轻脆落水声 */
  public playFeedSplash(): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.11, 0.22].forEach((off, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420 + idx * 70, now + off);
      osc.frequency.exponentialRampToValueAtTime(160, now + off + 0.12);
      g.gain.setValueAtTime(0.055, now + off);
      g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.14);
      osc.connect(g).connect(ctx.destination);
      osc.start(now + off);
      osc.stop(now + off + 0.15);
    });
  }

  /** 多人联机表情/聊天/好友加入轻脆双音提示（仅在开启音乐后播放） */
  public playSocialPing(): void {
    if (!this.enabled || !this.ctx) return;
    const ctx = this.ctx;
    if (ctx.state === 'suspended') return;
    const now = ctx.currentTime;
    [587.33, 880.0].forEach((hz, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(hz, now + i * 0.075);
      g.gain.setValueAtTime(0.032, now + i * 0.075);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.075 + 0.22);
      osc.connect(g).connect(ctx.destination);
      osc.start(now + i * 0.075);
      osc.stop(now + i * 0.075 + 0.24);
    });
  }

  /** 好友击掌欢快明朗上升和弦提示音 */
  public playHighFiveChime(): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((hz, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(hz, now + i * 0.055);
      g.gain.setValueAtTime(0.055, now + i * 0.055);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.28);
      osc.connect(g).connect(ctx.destination);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.3);
    });
  }

  /** 全房集结号角清朗双音钟铃 */
  public playRallyHorn(): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [440.0, 587.33, 880.0].forEach((hz, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(hz, now + i * 0.09);
      g.gain.setValueAtTime(0.055, now + i * 0.09);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.45);
      osc.connect(g).connect(ctx.destination);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 0.48);
    });
  }

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
