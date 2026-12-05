/**
 * 极简五声音阶古韵湖风氛围音合成器（零外部音频文件依赖）
 * 默认静音，点击控制栏「音乐」开关后柔和淡入，营造中原龙湖漫步意境
 */
export class AmbientAudioController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noteTimer: number | null = null;
  private enabled = false;
  private step = 0;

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

    this.scheduleNextNote();
    this.noteTimer = window.setInterval(() => {
      if (this.enabled) this.scheduleNextNote();
    }, 1750);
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
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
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

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
