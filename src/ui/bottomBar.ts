import { SEASON_LABELS, SEASON_ORDER } from '../zelda/season';

export type QualityTier = 'smooth' | 'standard' | 'high' | 'ultra';

export const QUALITY_TIER_LABELS: Record<QualityTier, { label: string; hint: string }> = {
  smooth: { label: '流畅', hint: '流畅档 (DPR <= 1.5 · 1024 阴影)' },
  standard: { label: '标准', hint: '标准档 (2048 阴影 · 平衡)' },
  high: { label: '高清', hint: '高清档 (2048 阴影 · 柔和景深)' },
  ultra: { label: '极致', hint: '极致档 (4096 Shadow Map · 满粒子 · 高清倒影)' },
};

export interface BottomBarPresetItem {
  key: string;
  label: string;
  mobileLabel: string;
}

export interface BottomBarCallbacks {
  onSelectPreset: (key: string) => void;
  onTogglePlayMode: () => void;
  onTimeChange: (hours: number) => void;
  onToggleTimePlay: () => void;
  onSeasonChange: (seasonValue: number) => void;
  onCycleSeason: () => void;
  onFogChange: (scale: number) => void;
  onToggleDof: () => void;
  onToggleRain: () => void;
  onToggleCinema: () => void;
  onCycleQuality: () => void;
  onToggleBgm: () => void;
  onToggleHideUi: () => void;
  onToggleRecord: () => void;
}

export interface BottomBarState {
  activePreset: string;
  playMode: boolean;
  hours: number;
  timePlaying: boolean;
  seasonValue: number;
  fogScale: number;
  dofEnabled: boolean;
  rainEnabled: boolean;
  cinemaEnabled: boolean;
  qualityTier: QualityTier;
  bgmEnabled: boolean;
  recording: boolean;
}

function formatHours(hours: number): string {
  const norm = ((hours % 24) + 24) % 24;
  const h = Math.floor(norm);
  const m = Math.floor((norm - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function syncSliderVars(input: HTMLInputElement, textValue?: string): void {
  input.style.setProperty('--attr-min', input.min || '0');
  input.style.setProperty('--attr-max', input.max || '100');
  input.style.setProperty('--control-value', input.value);
  if (textValue) {
    input.setAttribute('aria-valuetext', textValue);
  }
}

/**
 * 河南濮阳龙湖 · 产品级极简底部悬浮胶囊控制台
 * 包含：快捷视角、24h 日照、雾效、4档画质、景深、运镜、BGM、一键隐藏UI(H)、30s 9:16 竖屏录制
 */
export class BottomCapsuleBar {
  private readonly presetButtons = new Map<string, HTMLButtonElement>();
  private readonly playModeBtn: HTMLButtonElement;
  private readonly timeSlider: HTMLInputElement;
  private readonly timeLabel: HTMLSpanElement;
  private readonly playBtn: HTMLButtonElement;
  private readonly seasonSlider: HTMLInputElement;
  private readonly seasonLabelBtn: HTMLButtonElement;
  private readonly fogSlider: HTMLInputElement;
  private readonly dofBtn: HTMLButtonElement;
  private readonly rainBtn: HTMLButtonElement;
  private readonly cinemaBtn: HTMLButtonElement;
  private readonly qualityBtn: HTMLButtonElement;
  private readonly bgmBtn: HTMLButtonElement;
  private readonly hideUiBtn: HTMLButtonElement;
  private readonly recordBtn: HTMLButtonElement;
  private readonly mobileToggleBtn: HTMLButtonElement;

  constructor(
    private readonly container: HTMLElement,
    presets: BottomBarPresetItem[],
    initialState: BottomBarState,
    callbacks: BottomBarCallbacks
  ) {
    const bar = document.createElement('div');
    bar.className = 'capsule-bar';

    // 1. 龙湖快捷视角切换胶囊组
    const scenePills = document.createElement('div');
    scenePills.className = 'scene-pills';
    for (const p of presets) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill-btn';
      btn.innerHTML = `<span class="label-desktop">${p.label}</span><span class="label-mobile">${p.mobileLabel}</span>`;
      const active = p.key === initialState.activePreset;
      btn.setAttribute('aria-pressed', String(active));
      if (active) btn.classList.add('active');
      btn.addEventListener('click', () => callbacks.onSelectPreset(p.key));
      scenePills.appendChild(btn);
      this.presetButtons.set(p.key, btn);
    }

    // 预设自动运镜按钮也融入主胶囊，手机单行同样可见
    this.cinemaBtn = document.createElement('button');
    this.cinemaBtn.type = 'button';
    this.cinemaBtn.className = 'pill-btn';
    this.cinemaBtn.textContent = '运镜';
    this.cinemaBtn.classList.toggle('active', initialState.cinemaEnabled);
    this.cinemaBtn.addEventListener('click', () => callbacks.onToggleCinema());
    scenePills.appendChild(this.cinemaBtn);

    // 游玩模式切换按钮（第三人称 Q 版小人跑步/游泳/划船/钓鱼/放烟花）
    this.playModeBtn = document.createElement('button');
    this.playModeBtn.type = 'button';
    this.playModeBtn.className = 'pill-btn play-mode-btn';
    this.playModeBtn.textContent = '游玩';
    this.playModeBtn.title = '切换 Q 版小人互动游玩模式（跑步/游泳/划船/钓鱼/放烟花）';
    this.playModeBtn.classList.toggle('active', initialState.playMode);
    this.playModeBtn.addEventListener('click', () => callbacks.onTogglePlayMode());
    scenePills.appendChild(this.playModeBtn);

    bar.appendChild(scenePills);

    // 手机端收起/展开控制抽屉按钮
    this.mobileToggleBtn = document.createElement('button');
    this.mobileToggleBtn.type = 'button';
    this.mobileToggleBtn.className = 'pill-btn mobile-toggle-btn';
    this.mobileToggleBtn.textContent = '控制';
    this.mobileToggleBtn.setAttribute('aria-expanded', 'false');
    this.mobileToggleBtn.addEventListener('click', () => {
      const expanded = this.container.classList.toggle('mobile-expanded');
      this.mobileToggleBtn.setAttribute('aria-expanded', String(expanded));
      this.mobileToggleBtn.classList.toggle('active', expanded);
    });
    bar.appendChild(this.mobileToggleBtn);

    const div1 = document.createElement('span');
    div1.className = 'capsule-divider desktop-divider';
    bar.appendChild(div1);

    // 2. 可折叠扩展控制区
    const drawer = document.createElement('div');
    drawer.className = 'controls-drawer';

    // 24 小时日照播放 + 滑块
    const timeGroup = document.createElement('div');
    timeGroup.className = 'slider-group';

    this.playBtn = document.createElement('button');
    this.playBtn.type = 'button';
    this.playBtn.className = 'pill-btn icon-only';
    this.playBtn.title = '自动播放昼夜流转';
    this.playBtn.setAttribute('aria-label', '自动播放昼夜流转');
    this.playBtn.textContent = initialState.timePlaying ? '⏸' : '▶';
    this.playBtn.addEventListener('click', () => callbacks.onToggleTimePlay());

    this.timeSlider = document.createElement('input');
    this.timeSlider.type = 'range';
    this.timeSlider.id = 'time-of-day-slider';
    this.timeSlider.className = 'capsule-slider';
    this.timeSlider.min = '0';
    this.timeSlider.max = '24';
    this.timeSlider.step = '0.05';
    this.timeSlider.value = String(initialState.hours);
    this.timeSlider.setAttribute('aria-label', '24小时日照时间');

    this.timeLabel = document.createElement('span');
    this.timeLabel.className = 'slider-label';
    this.timeLabel.textContent = formatHours(initialState.hours);
    syncSliderVars(this.timeSlider, this.timeLabel.textContent);

    this.timeSlider.addEventListener('input', () => {
      const v = parseFloat(this.timeSlider.value);
      const formatted = formatHours(v);
      this.timeLabel.textContent = formatted;
      syncSliderVars(this.timeSlider, formatted);
      callbacks.onTimeChange(v);
    });

    timeGroup.append(this.playBtn, this.timeSlider, this.timeLabel);
    drawer.appendChild(timeGroup);

    // 春夏秋冬四季连续切换（点季节字可循环跳转，拖滑块平滑渐变）
    const seasonGroup = document.createElement('div');
    seasonGroup.className = 'slider-group';

    this.seasonLabelBtn = document.createElement('button');
    this.seasonLabelBtn.type = 'button';
    this.seasonLabelBtn.className = 'pill-btn icon-only season-pill';
    this.seasonLabelBtn.title = '点击切换 春/夏/秋/冬 四季（或拖动右侧滑块平滑过渡）';
    this.seasonLabelBtn.addEventListener('click', () => callbacks.onCycleSeason());

    this.seasonSlider = document.createElement('input');
    this.seasonSlider.type = 'range';
    this.seasonSlider.id = 'season-slider';
    this.seasonSlider.className = 'capsule-slider season-slider';
    this.seasonSlider.min = '0';
    this.seasonSlider.max = '3';
    this.seasonSlider.step = '0.02';
    this.seasonSlider.value = String(initialState.seasonValue);
    this.seasonSlider.setAttribute('aria-label', '春夏秋冬四季');

    const initSeasonName = SEASON_LABELS[SEASON_ORDER[Math.round(initialState.seasonValue)] ?? 'summer'];
    this.seasonLabelBtn.textContent = initSeasonName;
    syncSliderVars(this.seasonSlider, initSeasonName);

    this.seasonSlider.addEventListener('input', () => {
      const v = parseFloat(this.seasonSlider.value);
      const label = SEASON_LABELS[SEASON_ORDER[Math.round(v)] ?? 'summer'];
      this.seasonLabelBtn.textContent = label;
      syncSliderVars(this.seasonSlider, label);
      this.rainBtn.textContent = v >= 2.5 ? '雪景' : '雨景';
      callbacks.onSeasonChange(v);
    });

    seasonGroup.append(this.seasonLabelBtn, this.seasonSlider);
    drawer.appendChild(seasonGroup);

    // 雾气浓度微调
    const fogGroup = document.createElement('div');
    fogGroup.className = 'slider-group';
    const fogTxt = document.createElement('span');
    fogTxt.className = 'slider-label';
    fogTxt.style.minWidth = '18px';
    fogTxt.textContent = '雾';

    this.fogSlider = document.createElement('input');
    this.fogSlider.type = 'range';
    this.fogSlider.id = 'fog-density-slider';
    this.fogSlider.className = 'capsule-slider fog-slider';
    this.fogSlider.min = '0';
    this.fogSlider.max = '2';
    this.fogSlider.step = '0.05';
    this.fogSlider.value = String(initialState.fogScale);
    this.fogSlider.setAttribute('aria-label', '大气雾浓度');
    syncSliderVars(this.fogSlider, `${Math.round(initialState.fogScale * 100)}%`);

    this.fogSlider.addEventListener('input', () => {
      const v = parseFloat(this.fogSlider.value);
      syncSliderVars(this.fogSlider, `${Math.round(v * 100)}%`);
      callbacks.onFogChange(v);
    });
    fogGroup.append(fogTxt, this.fogSlider);
    drawer.appendChild(fogGroup);

    // 4 档画质切换（流畅 / 标准 / 高清 / 极致 4096）
    this.qualityBtn = document.createElement('button');
    this.qualityBtn.type = 'button';
    this.qualityBtn.className = 'pill-btn';
    this.applyQualityVisual(initialState.qualityTier);
    this.qualityBtn.addEventListener('click', () => callbacks.onCycleQuality());
    drawer.appendChild(this.qualityBtn);

    // 景深开关
    this.dofBtn = document.createElement('button');
    this.dofBtn.type = 'button';
    this.dofBtn.className = 'pill-btn';
    this.dofBtn.textContent = '景深';
    this.dofBtn.classList.toggle('active', initialState.dofEnabled);
    this.dofBtn.addEventListener('click', () => callbacks.onToggleDof());
    drawer.appendChild(this.dofBtn);

    // 雨/雪景开关（冬季显示雪景）
    this.rainBtn = document.createElement('button');
    this.rainBtn.type = 'button';
    this.rainBtn.className = 'pill-btn';
    this.rainBtn.textContent = initialState.seasonValue >= 2.5 ? '雪景' : '雨景';
    this.rainBtn.title = '切换湖面落雨 / 冬季漫天飘雪';
    this.rainBtn.classList.toggle('active', initialState.rainEnabled);
    this.rainBtn.addEventListener('click', () => callbacks.onToggleRain());
    drawer.appendChild(this.rainBtn);

    // 极简 BGM 开关
    this.bgmBtn = document.createElement('button');
    this.bgmBtn.type = 'button';
    this.bgmBtn.className = 'pill-btn';
    this.bgmBtn.textContent = '音乐';
    this.bgmBtn.classList.toggle('active', initialState.bgmEnabled);
    this.bgmBtn.addEventListener('click', () => callbacks.onToggleBgm());
    drawer.appendChild(this.bgmBtn);

    // 一键隐藏 UI（同步快捷键 H）
    this.hideUiBtn = document.createElement('button');
    this.hideUiBtn.type = 'button';
    this.hideUiBtn.className = 'pill-btn';
    this.hideUiBtn.textContent = '隐UI';
    this.hideUiBtn.title = '一键隐藏界面 (快捷键 H)';
    this.hideUiBtn.addEventListener('click', () => callbacks.onToggleHideUi());
    drawer.appendChild(this.hideUiBtn);

    // 手动自由横屏录屏（不限时长，录制期间自由切换视角与参数）
    this.recordBtn = document.createElement('button');
    this.recordBtn.type = 'button';
    this.recordBtn.className = 'pill-btn rec-btn';
    this.recordBtn.textContent = '● 录屏';
    this.recordBtn.title = '开始/停止整页横屏录屏（完整录入底部按钮、滑块与鼠标操作，不限时长）';
    this.recordBtn.addEventListener('click', () => callbacks.onToggleRecord());
    drawer.appendChild(this.recordBtn);

    bar.appendChild(drawer);
    this.container.appendChild(bar);
  }

  private applyQualityVisual(tier: QualityTier): void {
    const meta = QUALITY_TIER_LABELS[tier];
    this.qualityBtn.textContent = meta.label;
    this.qualityBtn.title = meta.hint;
    this.qualityBtn.classList.toggle('active', tier === 'high' || tier === 'ultra');
  }

  public sync(state: Partial<BottomBarState>): void {
    if (typeof state.activePreset === 'string') {
      this.presetButtons.forEach((btn, key) => {
        const active = key === state.activePreset;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    if (typeof state.playMode === 'boolean') {
      this.playModeBtn.classList.toggle('active', state.playMode);
      this.playModeBtn.textContent = '游玩';
    }
    if (typeof state.hours === 'number') {
      const formatted = formatHours(state.hours);
      this.timeSlider.value = state.hours.toFixed(2);
      this.timeLabel.textContent = formatted;
      syncSliderVars(this.timeSlider, formatted);
    }
    if (typeof state.timePlaying === 'boolean') {
      this.playBtn.textContent = state.timePlaying ? '⏸' : '▶';
      this.playBtn.classList.toggle('active', state.timePlaying);
    }
    if (typeof state.seasonValue === 'number') {
      const label = SEASON_LABELS[SEASON_ORDER[Math.round(state.seasonValue)] ?? 'summer'];
      this.seasonSlider.value = state.seasonValue.toFixed(2);
      this.seasonLabelBtn.textContent = label;
      syncSliderVars(this.seasonSlider, label);
      this.rainBtn.textContent = state.seasonValue >= 2.5 ? '雪景' : '雨景';
    }
    if (typeof state.dofEnabled === 'boolean') {
      this.dofBtn.classList.toggle('active', state.dofEnabled);
    }
    if (typeof state.rainEnabled === 'boolean') {
      this.rainBtn.classList.toggle('active', state.rainEnabled);
    }
    if (typeof state.cinemaEnabled === 'boolean') {
      this.cinemaBtn.classList.toggle('active', state.cinemaEnabled);
    }
    if (state.qualityTier) {
      this.applyQualityVisual(state.qualityTier);
    }
    if (typeof state.bgmEnabled === 'boolean') {
      this.bgmBtn.classList.toggle('active', state.bgmEnabled);
    }
    if (typeof state.recording === 'boolean') {
      this.recordBtn.textContent = state.recording ? '■ 停止' : '● 录屏';
      this.recordBtn.classList.toggle('active', state.recording);
    }
  }
}
