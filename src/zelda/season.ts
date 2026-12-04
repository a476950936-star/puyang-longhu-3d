import * as THREE from 'three';

export type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';

export const SEASON_ORDER: SeasonId[] = ['spring', 'summer', 'autumn', 'winter'];
export const SEASON_LABELS: Record<SeasonId, string> = {
  spring: '春',
  summer: '夏',
  autumn: '秋',
  winter: '冬',
};

export interface SeasonWeights {
  spring: number;
  summer: number;
  autumn: number;
  winter: number;
}

export interface SeasonState {
  value: number; // 0=春, 1=夏, 2=秋, 3=冬
  activeId: SeasonId;
  label: string;
  weights: SeasonWeights;
  snowAmount: number;
  landTint: THREE.Color;
  landTintMix: number;
  grassRootCol: THREE.Color;
  grassTipCol: THREE.Color;
  grassHeightScale: number;
  skyWarmth: number;
  fogTint: THREE.Color;
  fogTintMix: number;
}

const LAND_TINTS: Record<SeasonId, THREE.Color> = {
  spring: new THREE.Color('#eefcd8'),
  summer: new THREE.Color('#ffffff'),
  autumn: new THREE.Color('#e8c47a'),
  winter: new THREE.Color('#eff6ff'),
};

const LAND_MIX: Record<SeasonId, number> = {
  spring: 0.35,
  summer: 0.0,
  autumn: 0.62,
  winter: 0.72,
};

const GRASS_ROOT: Record<SeasonId, THREE.Color> = {
  spring: new THREE.Color('#4ca842'),
  summer: new THREE.Color('#3e8a35'),
  autumn: new THREE.Color('#8f6c28'),
  winter: new THREE.Color('#b6cce0'),
};

const GRASS_TIP: Record<SeasonId, THREE.Color> = {
  spring: new THREE.Color('#d8f278'),
  summer: new THREE.Color('#c8e46a'),
  autumn: new THREE.Color('#f4c454'),
  winter: new THREE.Color('#f0f7ff'),
};

const GRASS_SCALE: Record<SeasonId, number> = {
  spring: 0.96,
  summer: 1.0,
  autumn: 0.88,
  winter: 0.45,
};

const FOG_TINTS: Record<SeasonId, THREE.Color> = {
  spring: new THREE.Color('#d4edff'),
  summer: new THREE.Color('#bcdff5'),
  autumn: new THREE.Color('#eed4ad'),
  winter: new THREE.Color('#d6ebfc'),
};

const FOG_MIX: Record<SeasonId, number> = {
  spring: 0.25,
  summer: 0.0,
  autumn: 0.38,
  winter: 0.48,
};

export function parseSeasonId(raw: string | number | null | undefined): SeasonId {
  if (typeof raw === 'number') {
    const idx = Math.round(THREE.MathUtils.clamp(raw, 0, 3));
    return SEASON_ORDER[idx];
  }
  const s = (raw ?? '').toLowerCase();
  if (s === 'spring' || s === '0' || s === '春') return 'spring';
  if (s === 'autumn' || s === 'fall' || s === '2' || s === '秋') return 'autumn';
  if (s === 'winter' || s === '3' || s === '冬') return 'winter';
  return 'summer';
}

export function seasonIdToValue(id: SeasonId): number {
  return SEASON_ORDER.indexOf(id);
}

/** 按四季权重零分配混合颜色 */
export function blendSeasonColor(
  out: THREE.Color,
  sp: THREE.Color,
  su: THREE.Color,
  au: THREE.Color,
  wi: THREE.Color,
  w: SeasonWeights
): THREE.Color {
  return out.setRGB(
    sp.r * w.spring + su.r * w.summer + au.r * w.autumn + wi.r * w.winter,
    sp.g * w.spring + su.g * w.summer + au.g * w.autumn + wi.g * w.winter,
    sp.b * w.spring + su.b * w.summer + au.b * w.autumn + wi.b * w.winter
  );
}

/**
 * 四季连续平滑插值系统（0=春, 1=夏, 2=秋, 3=冬）
 * 零每帧内存分配，供天空、水体、植被、雪景与 HUD 共用
 */
export class SeasonSystem {
  private currentVal = 1.0;
  private targetVal = 1.0;

  private readonly state: SeasonState = {
    value: 1.0,
    activeId: 'summer',
    label: '夏',
    weights: { spring: 0, summer: 1, autumn: 0, winter: 0 },
    snowAmount: 0,
    landTint: new THREE.Color('#ffffff'),
    landTintMix: 0,
    grassRootCol: new THREE.Color('#3e8a35'),
    grassTipCol: new THREE.Color('#c8e46a'),
    grassHeightScale: 1.0,
    skyWarmth: 0,
    fogTint: new THREE.Color('#bcdff5'),
    fogTintMix: 0,
  };

  constructor(initial: SeasonId | number = 'summer') {
    const v = typeof initial === 'number' ? THREE.MathUtils.clamp(initial, 0, 3) : seasonIdToValue(initial);
    this.currentVal = v;
    this.targetVal = v;
    this.recomputeState();
  }

  public setTarget(valOrId: SeasonId | number): void {
    const v = typeof valOrId === 'number' ? THREE.MathUtils.clamp(valOrId, 0, 3) : seasonIdToValue(valOrId);
    this.targetVal = v;
  }

  public snap(valOrId: SeasonId | number): SeasonState {
    const v = typeof valOrId === 'number' ? THREE.MathUtils.clamp(valOrId, 0, 3) : seasonIdToValue(valOrId);
    this.targetVal = v;
    this.currentVal = v;
    this.recomputeState();
    return this.state;
  }

  public getTargetValue(): number {
    return this.targetVal;
  }

  public getState(): SeasonState {
    return this.state;
  }

  public update(dt: number): SeasonState {
    if (Math.abs(this.currentVal - this.targetVal) > 0.0005) {
      const alpha = Math.min(1, dt * 3.6);
      this.currentVal = THREE.MathUtils.lerp(this.currentVal, this.targetVal, alpha);
      if (Math.abs(this.currentVal - this.targetVal) <= 0.0005) {
        this.currentVal = this.targetVal;
      }
      this.recomputeState();
    }
    return this.state;
  }

  private recomputeState(): void {
    const v = THREE.MathUtils.clamp(this.currentVal, 0, 3);
    this.state.value = v;

    const i0 = Math.min(2, Math.floor(v));
    const i1 = i0 + 1;
    const t = v - i0;
    const id0 = SEASON_ORDER[i0];
    const id1 = SEASON_ORDER[i1];

    const w = this.state.weights;
    w.spring = 0;
    w.summer = 0;
    w.autumn = 0;
    w.winter = 0;
    w[id0] = 1 - t;
    w[id1] = t;

    const nearest = SEASON_ORDER[Math.round(v)];
    this.state.activeId = nearest;
    this.state.label = SEASON_LABELS[nearest];

    this.state.snowAmount = THREE.MathUtils.smoothstep(w.winter, 0.22, 0.92);
    this.state.landTint.copy(LAND_TINTS[id0]).lerp(LAND_TINTS[id1], t);
    this.state.landTintMix = THREE.MathUtils.lerp(LAND_MIX[id0], LAND_MIX[id1], t);

    this.state.grassRootCol.copy(GRASS_ROOT[id0]).lerp(GRASS_ROOT[id1], t);
    this.state.grassTipCol.copy(GRASS_TIP[id0]).lerp(GRASS_TIP[id1], t);
    this.state.grassHeightScale = THREE.MathUtils.lerp(GRASS_SCALE[id0], GRASS_SCALE[id1], t);

    this.state.skyWarmth = w.autumn * 0.45 - w.winter * 0.35 + w.spring * 0.1;
    this.state.fogTint.copy(FOG_TINTS[id0]).lerp(FOG_TINTS[id1], t);
    this.state.fogTintMix = THREE.MathUtils.lerp(FOG_MIX[id0], FOG_MIX[id1], t);
  }
}
