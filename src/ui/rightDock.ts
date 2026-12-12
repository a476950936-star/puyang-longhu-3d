import { SEASON_LABELS, SEASON_ORDER } from '../zelda/season';

export type QualityTier = 'smooth' | 'standard' | 'high' | 'ultra';

export const QUALITY_TIER_LABELS: Record<QualityTier, { label: string; hint: string }> = {
  smooth: { label: '流畅', hint: '流畅档 (DPR <= 1.5 · 1024 阴影)' },
  standard: { label: '标准', hint: '标准档 (2048 阴影 · 平衡)' },
  high: { label: '高清', hint: '高清档 (2048 阴影 · 柔和景深)' },
  ultra: { label: '极致', hint: '极致档 (4096 Shadow Map · 满粒子 · 高清倒影)' },
};

export interface RightDockPresetItem {
  key: string;
  label: string;
  mobileLabel: string;
}

export interface RightDockCallbacks {
  onSelectPreset: (key: string) => void;
  onToggleDroneMode: () => void;
  onToggleBikeMode: () => void;
  onToggleBoatMode: () => void;
  onOpenLanternModal: () => void;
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

export interface RightDockState {
  activePreset: string;
  droneMode: boolean;
  bikeMode: boolean;
  boatMode: boolean;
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
 * 河南濮阳龙湖 · 屏幕右侧垂直居中极简毛玻璃操控栏（电脑端 + 手机竖屏同步靠右）
 * 包含：放飞无人机、骑共享单车、自由游玩、快捷视角、24h 日照、四季、雾效、画质、景深、雨雪、音乐、隐UI(H)、录屏
 */
export class RightControlDock {
  private readonly presetButtons = new Map<string, HTMLButtonElement>();
  private readonly droneBtn: HTMLButtonElement;
  private readonly bikeBtn: HTMLButtonElement;
  private readonly boatBtn: HTMLButtonElement;
  private readonly lanternBtn: HTMLButtonElement;
  private readonly playModeBtn: HTMLButtonElement;
  private readonly mobileRailDroneBtn: HTMLButtonElement;
  private readonly mobileRailBikeBtn: HTMLButtonElement;
  private readonly mobileRailPlayBtn: HTMLButtonElement;
  private readonly mobileRailLanternBtn: HTMLButtonElement;
  private readonly mobileExpandBtn: HTMLButtonElement;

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

  constructor(
    private readonly container: HTMLElement,
    presets: RightDockPresetItem[],
    initialState: RightDockState,
    callbacks: RightDockCallbacks
  ) {
    // 1. 移动端右侧极简竖向图标轨（默认收起主面板，避免遮挡画面）
    const rail = document.createElement('div');
    rail.className = 'mobile-right-rail';

    this.mobileExpandBtn = document.createElement('button');
    this.mobileExpandBtn.type = 'button';
    this.mobileExpandBtn.className = 'rail-btn rail-expand-btn';
    this.mobileExpandBtn.innerHTML = '<span>☰</span><small>控制</small>';
    this.mobileExpandBtn.setAttribute('aria-expanded', 'false');
    this.mobileExpandBtn.addEventListener('click', () => {
      const expanded = this.container.classList.toggle('mobile-expanded');
      this.mobileExpandBtn.setAttribute('aria-expanded', String(expanded));
      this.mobileExpandBtn.classList.toggle('active', expanded);
    });

    this.mobileRailDroneBtn = document.createElement('button');
    this.mobileRailDroneBtn.type = 'button';
    this.mobileRailDroneBtn.className = 'rail-btn rail-drone';
    this.mobileRailDroneBtn.innerHTML = '<span>✈</span><small>航拍</small>';
    this.mobileRailDroneBtn.addEventListener('click', () => callbacks.onToggleDroneMode());

    this.mobileRailBikeBtn = document.createElement('button');
    this.mobileRailBikeBtn.type = 'button';
    this.mobileRailBikeBtn.className = 'rail-btn rail-bike';
    this.mobileRailBikeBtn.innerHTML = '<span>🚲</span><small>单车</small>';
    this.mobileRailBikeBtn.addEventListener('click', () => callbacks.onToggleBikeMode());

    this.mobileRailPlayBtn = document.createElement('button');
    this.mobileRailPlayBtn.type = 'button';
    this.mobileRailPlayBtn.className = 'rail-btn rail-play';
    this.mobileRailPlayBtn.innerHTML = '<span>🏃</span><small>游玩</small>';
    this.mobileRailPlayBtn.addEventListener('click', () => callbacks.onTogglePlayMode());

    this.mobileRailLanternBtn = document.createElement('button');
    this.mobileRailLanternBtn.type = 'button';
    this.mobileRailLanternBtn.className = 'rail-btn rail-lantern';
    this.mobileRailLanternBtn.innerHTML = '<span>🏮</span><small>放灯</small>';
    this.mobileRailLanternBtn.addEventListener('click', () => callbacks.onOpenLanternModal());

    const railHideBtn = document.createElement('button');
    railHideBtn.type = 'button';
    railHideBtn.className = 'rail-btn';
    railHideBtn.innerHTML = '<span>👁</span><small>隐UI</small>';
    railHideBtn.addEventListener('click', () => callbacks.onToggleHideUi());

    rail.append(
      this.mobileExpandBtn,
      this.mobileRailDroneBtn,
      this.mobileRailBikeBtn,
      this.mobileRailPlayBtn,
      this.mobileRailLanternBtn,
      railHideBtn
    );
    this.container.appendChild(rail);

    // 2. 右侧主竖向毛玻璃面板
    const panel = document.createElement('div');
    panel.className = 'right-dock-panel';

    // 2a. 核心游玩与互动模式（醒目突出）
    const modeSection = document.createElement('div');
    modeSection.className = 'dock-modes';

    this.droneBtn = document.createElement('button');
    this.droneBtn.type = 'button';
    this.droneBtn.className = 'pill-btn dock-hero-btn drone-btn';
    this.droneBtn.textContent = '✈ 放飞无人机';
    this.droneBtn.title = '从身边垂直起飞四旋翼无人机，支持跟飞与 FPV 航拍';
    this.droneBtn.addEventListener('click', () => callbacks.onToggleDroneMode());

    this.bikeBtn = document.createElement('button');
    this.bikeBtn.type = 'button';
    this.bikeBtn.className = 'pill-btn dock-hero-btn bike-btn';
    this.bikeBtn.textContent = '🚲 骑共享单车';
    this.bikeBtn.title = '骑上湖边共享单车沿绿道和拱桥兜风（B 键响铃）';
    this.bikeBtn.addEventListener('click', () => callbacks.onToggleBikeMode());

    this.playModeBtn = document.createElement('button');
    this.playModeBtn.type = 'button';
    this.playModeBtn.className = 'pill-btn dock-hero-btn play-mode-btn';
    this.playModeBtn.textContent = '🏃 自由游玩';
    this.playModeBtn.title = '切换第三人称开放世界自由探索（跑步/游泳/划船/钓鱼/烟花）';
    this.playModeBtn.addEventListener('click', () => callbacks.onTogglePlayMode());

    const modeRow2 = document.createElement('div');
    modeRow2.className = 'dock-modes-row-2';

    this.boatBtn = document.createElement('button');
    this.boatBtn.type = 'button';
    this.boatBtn.className = 'pill-btn dock-sub-btn boat-btn';
    this.boatBtn.textContent = '🦆 开小黄鸭';
    this.boatBtn.title = '亲自驾驶小黄鸭 / 白天鹅 / 游龙竹筏畅游龙湖';
    this.boatBtn.addEventListener('click', () => callbacks.onToggleBoatMode());

    this.lanternBtn = document.createElement('button');
    this.lanternBtn.type = 'button';
    this.lanternBtn.className = 'pill-btn dock-sub-btn lantern-btn';
    this.lanternBtn.textContent = '🏮 放祈愿灯';
    this.lanternBtn.title = '放荷花河灯或孔明灯并生成专属祝福链接分享好友';
    this.lanternBtn.addEventListener('click', () => callbacks.onOpenLanternModal());

    modeRow2.append(this.boatBtn, this.lanternBtn);
    modeSection.append(this.droneBtn, this.bikeBtn, this.playModeBtn, modeRow2);
    panel.appendChild(modeSection);

    const div1 = document.createElement('div');
    div1.className = 'dock-divider';
    panel.appendChild(div1);

    // 2b. 快捷机位网格（2 列紧凑排列）
    const presetGrid = document.createElement('div');
    presetGrid.className = 'dock-grid-2';
    for (const p of presets) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill-btn';
      btn.innerHTML = `<span class="label-desktop">${p.mobileLabel}</span><span class="label-mobile">${p.mobileLabel}</span>`;
      btn.title = p.label;
      const active = p.key === initialState.activePreset;
      btn.setAttribute('aria-pressed', String(active));
      if (active) btn.classList.add('active');
      btn.addEventListener('click', () => callbacks.onSelectPreset(p.key));
      presetGrid.appendChild(btn);
      this.presetButtons.set(p.key, btn);
    }

    this.cinemaBtn = document.createElement('button');
    this.cinemaBtn.type = 'button';
    this.cinemaBtn.className = 'pill-btn';
    this.cinemaBtn.textContent = '运镜';
    this.cinemaBtn.classList.toggle('active', initialState.cinemaEnabled);
    this.cinemaBtn.addEventListener('click', () => callbacks.onToggleCinema());
    presetGrid.appendChild(this.cinemaBtn);
    panel.appendChild(presetGrid);

    const div2 = document.createElement('div');
    div2.className = 'dock-divider';
    panel.appendChild(div2);

    // 2c. 24h 日照 / 四季 / 雾浓度滑块组
    const slidersSection = document.createElement('div');
    slidersSection.className = 'dock-sliders';

    const timeGroup = document.createElement('div');
    timeGroup.className = 'slider-group';
    this.playBtn = document.createElement('button');
    this.playBtn.type = 'button';
    this.playBtn.className = 'pill-btn icon-only';
    this.playBtn.title = '自动播放昼夜流转';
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

    const seasonGroup = document.createElement('div');
    seasonGroup.className = 'slider-group';
    this.seasonLabelBtn = document.createElement('button');
    this.seasonLabelBtn.type = 'button';
    this.seasonLabelBtn.className = 'pill-btn icon-only season-pill';
    this.seasonLabelBtn.title = '点击切换春夏秋冬四季';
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

    const fogGroup = document.createElement('div');
    fogGroup.className = 'slider-group';
    const fogTxt = document.createElement('span');
    fogTxt.className = 'slider-label';
    fogTxt.style.minWidth = '24px';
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

    slidersSection.append(timeGroup, seasonGroup, fogGroup);
    panel.appendChild(slidersSection);

    const div3 = document.createElement('div');
    div3.className = 'dock-divider';
    panel.appendChild(div3);

    // 2d. 功能开关 2 列网格
    const utilGrid = document.createElement('div');
    utilGrid.className = 'dock-grid-2';

    this.qualityBtn = document.createElement('button');
    this.qualityBtn.type = 'button';
    this.qualityBtn.className = 'pill-btn';
    this.applyQualityVisual(initialState.qualityTier);
    this.qualityBtn.addEventListener('click', () => callbacks.onCycleQuality());

    this.dofBtn = document.createElement('button');
    this.dofBtn.type = 'button';
    this.dofBtn.className = 'pill-btn';
    this.dofBtn.textContent = '景深';
    this.dofBtn.classList.toggle('active', initialState.dofEnabled);
    this.dofBtn.addEventListener('click', () => callbacks.onToggleDof());

    this.rainBtn = document.createElement('button');
    this.rainBtn.type = 'button';
    this.rainBtn.className = 'pill-btn';
    this.rainBtn.textContent = initialState.seasonValue >= 2.5 ? '雪景' : '雨景';
    this.rainBtn.addEventListener('click', () => callbacks.onToggleRain());

    this.bgmBtn = document.createElement('button');
    this.bgmBtn.type = 'button';
    this.bgmBtn.className = 'pill-btn';
    this.bgmBtn.textContent = '音乐';
    this.bgmBtn.classList.toggle('active', initialState.bgmEnabled);
    this.bgmBtn.addEventListener('click', () => callbacks.onToggleBgm());

    this.hideUiBtn = document.createElement('button');
    this.hideUiBtn.type = 'button';
    this.hideUiBtn.className = 'pill-btn';
    this.hideUiBtn.textContent = '隐UI';
    this.hideUiBtn.title = '一键隐藏界面 (快捷键 H)';
    this.hideUiBtn.addEventListener('click', () => callbacks.onToggleHideUi());

    this.recordBtn = document.createElement('button');
    this.recordBtn.type = 'button';
    this.recordBtn.className = 'pill-btn rec-btn';
    this.recordBtn.textContent = '● 录屏';
    this.recordBtn.addEventListener('click', () => callbacks.onToggleRecord());

    utilGrid.append(this.qualityBtn, this.dofBtn, this.rainBtn, this.bgmBtn, this.hideUiBtn, this.recordBtn);
    panel.appendChild(utilGrid);

    this.container.appendChild(panel);
    this.sync(initialState);
  }

  private applyQualityVisual(tier: QualityTier): void {
    const meta = QUALITY_TIER_LABELS[tier];
    this.qualityBtn.textContent = meta.label;
    this.qualityBtn.title = meta.hint;
    this.qualityBtn.classList.toggle('active', tier === 'high' || tier === 'ultra');
  }

  public sync(state: Partial<RightDockState>): void {
    if (typeof state.activePreset === 'string') {
      this.presetButtons.forEach((btn, key) => {
        const active = key === state.activePreset;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    if (typeof state.droneMode === 'boolean') {
      this.droneBtn.classList.toggle('active', state.droneMode);
      this.droneBtn.textContent = state.droneMode ? '✈ 收起无人机' : '✈ 放飞无人机';
      this.mobileRailDroneBtn.classList.toggle('active', state.droneMode);
    }
    if (typeof state.bikeMode === 'boolean') {
      this.bikeBtn.classList.toggle('active', state.bikeMode);
      this.bikeBtn.textContent = state.bikeMode ? '🚲 下车停放' : '🚲 骑共享单车';
      this.mobileRailBikeBtn.classList.toggle('active', state.bikeMode);
    }
    if (typeof state.boatMode === 'boolean') {
      this.boatBtn.classList.toggle('active', state.boatMode);
      this.boatBtn.textContent = state.boatMode ? '🦆 靠岸下船' : '🦆 开小黄鸭';
    }
    if (typeof state.playMode === 'boolean') {
      this.playModeBtn.classList.toggle('active', state.playMode);
      this.playModeBtn.textContent = state.playMode ? '🏃 退出游玩' : '🏃 自由游玩';
      this.mobileRailPlayBtn.classList.toggle('active', state.playMode);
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
