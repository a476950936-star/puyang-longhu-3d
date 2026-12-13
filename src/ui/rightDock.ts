import { SEASON_LABELS, SEASON_ORDER } from '../zelda/season';
import type { DrivableBoatKind } from '../zelda/player';

export type QualityTier = 'smooth' | 'standard' | 'high' | 'ultra';
export type DockSection = 'overview' | 'play';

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
  onSelectSection: (section: DockSection) => void;
  onSelectPreset: (key: string) => void;
  onWalkMode: () => void;
  onToggleDroneMode: () => void;
  onToggleBikeMode: () => void;
  onSelectBoatKind: (kind: DrivableBoatKind) => void;
  onWaitOrBoardDragon: () => void;
  onOpenLanternModal: () => void;
  onFeedFishBirds: () => void;
  onToggleFlashlight: () => void;
  onOpenWardrobe: () => void;
  onOpenWorldMap: () => void;
  onOpenMultiplayer: () => void;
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
  activeSection: DockSection;
  activePreset: string;
  droneMode: boolean;
  bikeMode: boolean;
  boatMode: boolean;
  ridingDragon: boolean;
  flashlightOn: boolean;
  activeBoatKind: DrivableBoatKind;
  playMode: boolean;
  onlineCount: number;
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
 * 河南濮阳龙湖 · 屏幕右侧极简双板块毛玻璃操控栏（电脑端 + 手机竖屏同步靠右）
 * - 板块 1【区域总览】：龙湖各经典机位视角与全景运镜浏览
 * - 板块 2【自由游玩】：步行探索、放飞无人机、骑共享单车、小黄鸭/白天鹅/游龙竹筏、放河灯/孔明灯、喂鱼喂鸟
 */
export class RightControlDock {
  private readonly tabOverviewBtn: HTMLButtonElement;
  private readonly tabPlayBtn: HTMLButtonElement;
  private readonly overviewBody: HTMLDivElement;
  private readonly playBody: HTMLDivElement;

  private readonly presetButtons = new Map<string, HTMLButtonElement>();
  private readonly walkBtn: HTMLButtonElement;
  private readonly droneBtn: HTMLButtonElement;
  private readonly bikeBtn: HTMLButtonElement;
  private readonly dragonRideBtn: HTMLButtonElement;
  private readonly flashlightBtn: HTMLButtonElement;
  private readonly multiplayerBtn: HTMLButtonElement;
  private readonly boatKindButtons = new Map<DrivableBoatKind, HTMLButtonElement>();

  private readonly mobileRailOverviewBtn: HTMLButtonElement;
  private readonly mobileRailPlayBtn: HTMLButtonElement;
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

  private currentState: RightDockState;

  constructor(
    private readonly container: HTMLElement,
    presets: RightDockPresetItem[],
    initialState: RightDockState,
    callbacks: RightDockCallbacks
  ) {
    this.currentState = { ...initialState };

    // 1. 移动端右侧 5 键竖向图标轨（总览 / 游玩 直切 + 放灯 + 控制抽屉）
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

    this.mobileRailOverviewBtn = document.createElement('button');
    this.mobileRailOverviewBtn.type = 'button';
    this.mobileRailOverviewBtn.className = 'rail-btn rail-overview';
    this.mobileRailOverviewBtn.innerHTML = '<span>🗺</span><small>总览</small>';
    this.mobileRailOverviewBtn.addEventListener('click', () => callbacks.onSelectSection('overview'));

    this.mobileRailPlayBtn = document.createElement('button');
    this.mobileRailPlayBtn.type = 'button';
    this.mobileRailPlayBtn.className = 'rail-btn rail-play';
    this.mobileRailPlayBtn.innerHTML = '<span>🎮</span><small>游玩</small>';
    this.mobileRailPlayBtn.addEventListener('click', () => callbacks.onSelectSection('play'));

    const mobileRailLanternBtn = document.createElement('button');
    mobileRailLanternBtn.type = 'button';
    mobileRailLanternBtn.className = 'rail-btn rail-lantern';
    mobileRailLanternBtn.innerHTML = '<span>🏮</span><small>放灯</small>';
    mobileRailLanternBtn.addEventListener('click', () => callbacks.onOpenLanternModal());

    const railHideBtn = document.createElement('button');
    railHideBtn.type = 'button';
    railHideBtn.className = 'rail-btn';
    railHideBtn.innerHTML = '<span>👁</span><small>隐UI</small>';
    railHideBtn.addEventListener('click', () => callbacks.onToggleHideUi());

    rail.append(
      this.mobileExpandBtn,
      this.mobileRailOverviewBtn,
      this.mobileRailPlayBtn,
      mobileRailLanternBtn,
      railHideBtn
    );
    this.container.appendChild(rail);

    // 2. 右侧主竖向毛玻璃面板
    const panel = document.createElement('div');
    panel.className = 'right-dock-panel';

    // 2a. 顶部双板块切换栏：【区域总览】 / 【自由游玩】
    const sectionTabs = document.createElement('div');
    sectionTabs.className = 'dock-section-tabs';

    this.tabOverviewBtn = document.createElement('button');
    this.tabOverviewBtn.type = 'button';
    this.tabOverviewBtn.className = 'dock-tab-btn';
    this.tabOverviewBtn.textContent = '🗺 区域总览';
    this.tabOverviewBtn.title = '切换至龙湖各景点视角与全景游览';
    this.tabOverviewBtn.addEventListener('click', () => callbacks.onSelectSection('overview'));

    this.tabPlayBtn = document.createElement('button');
    this.tabPlayBtn.type = 'button';
    this.tabPlayBtn.className = 'dock-tab-btn';
    this.tabPlayBtn.textContent = '🎮 自由游玩';
    this.tabPlayBtn.title = '进入自由探索：无人机、单车、小黄鸭/白天鹅、放河灯、喂鱼喂鸟';
    this.tabPlayBtn.addEventListener('click', () => callbacks.onSelectSection('play'));

    sectionTabs.append(this.tabOverviewBtn, this.tabPlayBtn);
    panel.appendChild(sectionTabs);

    // 2b. 板块 1：【区域总览】机位角度网格
    this.overviewBody = document.createElement('div');
    this.overviewBody.className = 'dock-overview-body';

    const presetGrid = document.createElement('div');
    presetGrid.className = 'dock-grid-2';
    for (const p of presets) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill-btn';
      btn.innerHTML = `<span class="label-desktop">${p.mobileLabel}</span><span class="label-mobile">${p.mobileLabel}</span>`;
      btn.title = p.label;
      btn.addEventListener('click', () => callbacks.onSelectPreset(p.key));
      presetGrid.appendChild(btn);
      this.presetButtons.set(p.key, btn);
    }

    this.cinemaBtn = document.createElement('button');
    this.cinemaBtn.type = 'button';
    this.cinemaBtn.className = 'pill-btn';
    this.cinemaBtn.textContent = '运镜';
    this.cinemaBtn.addEventListener('click', () => callbacks.onToggleCinema());
    presetGrid.appendChild(this.cinemaBtn);
    this.overviewBody.appendChild(presetGrid);
    panel.appendChild(this.overviewBody);

    // 2c. 板块 2：【自由游玩】全交互子系统（步行、无人机、单车、鸭鹅龙船、放灯、喂鱼喂鸟）
    this.playBody = document.createElement('div');
    this.playBody.className = 'dock-play-body';

    const modeSection = document.createElement('div');
    modeSection.className = 'dock-modes';

    this.walkBtn = document.createElement('button');
    this.walkBtn.type = 'button';
    this.walkBtn.className = 'pill-btn dock-hero-btn play-mode-btn';
    this.walkBtn.textContent = '🚶 步行探索';
    this.walkBtn.title = '第三人称步行/水中自动游泳/钓鱼/烟花';
    this.walkBtn.addEventListener('click', () => callbacks.onWalkMode());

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

    modeSection.append(this.walkBtn, this.droneBtn, this.bikeBtn);

    const boatTitle = document.createElement('div');
    boatTitle.className = 'dock-sub-title';
    boatTitle.textContent = '游船体验';

    const boatList = document.createElement('div');
    boatList.className = 'dock-boat-col';
    const boatSpecs: Array<{ kind: DrivableBoatKind; text: string }> = [
      { kind: 'duck', text: '🦆 开小黄鸭船' },
      { kind: 'swan', text: '🦢 开白天鹅船' },
    ];
    for (const bs of boatSpecs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill-btn dock-sub-btn boat-btn';
      btn.textContent = bs.text;
      btn.addEventListener('click', () => callbacks.onSelectBoatKind(bs.kind));
      this.boatKindButtons.set(bs.kind, btn);
      boatList.appendChild(btn);
    }

    this.dragonRideBtn = document.createElement('button');
    this.dragonRideBtn.type = 'button';
    this.dragonRideBtn.className = 'pill-btn dock-sub-btn boat-btn';
    this.dragonRideBtn.textContent = '🐉 码头乘游龙';
    this.dragonRideBtn.title = '前往南岸码头等候或直接登上 11 截游龙竹筏游湖';
    this.dragonRideBtn.addEventListener('click', () => callbacks.onWaitOrBoardDragon());
    boatList.appendChild(this.dragonRideBtn);

    const lakeRow = document.createElement('div');
    lakeRow.className = 'dock-modes-row-2';

    const lanternBtn = document.createElement('button');
    lanternBtn.type = 'button';
    lanternBtn.className = 'pill-btn dock-sub-btn lantern-btn';
    lanternBtn.textContent = '🏮 放河灯';
    lanternBtn.title = '放荷花河灯或孔明灯并生成专属祝福链接分享好友';
    lanternBtn.addEventListener('click', () => callbacks.onOpenLanternModal());

    const feedBtn = document.createElement('button');
    feedBtn.type = 'button';
    feedBtn.className = 'pill-btn dock-sub-btn feed-dock-btn';
    feedBtn.textContent = '🍞 喂鱼鸟';
    feedBtn.title = '向湖中抛洒鱼食，吸引浅水鱼群与湖心岛白鸟聚拢 (快捷键 C)';
    feedBtn.addEventListener('click', () => callbacks.onFeedFishBirds());

    lakeRow.append(lanternBtn, feedBtn);

    this.flashlightBtn = document.createElement('button');
    this.flashlightBtn.type = 'button';
    this.flashlightBtn.className = 'pill-btn dock-sub-btn flashlight-btn';
    this.flashlightBtn.textContent = '🔦 夏夜照金蝉';
    this.flashlightBtn.title = '打开手电筒照向湖边树干寻找金蝉（知了猴），按 F 捉住 (快捷键 L)';
    this.flashlightBtn.addEventListener('click', () => callbacks.onToggleFlashlight());

    this.multiplayerBtn = document.createElement('button');
    this.multiplayerBtn.type = 'button';
    this.multiplayerBtn.className = 'pill-btn dock-sub-btn';
    this.multiplayerBtn.textContent = `🌐 多人联机 · ${initialState.onlineCount}人`;
    this.multiplayerBtn.title = '打开多人联机大厅、换装、房间频道与邀请好友同游';
    this.multiplayerBtn.addEventListener('click', () => callbacks.onOpenMultiplayer());

    const utilRow = document.createElement('div');
    utilRow.className = 'dock-modes-row-2';

    const mapBtn = document.createElement('button');
    mapBtn.type = 'button';
    mapBtn.className = 'pill-btn dock-sub-btn';
    mapBtn.textContent = '🗺 舆图';
    mapBtn.title = '打开濮阳龙湖 3D 俯瞰舆图与景点一键传送 (快捷键 M)';
    mapBtn.addEventListener('click', () => callbacks.onOpenWorldMap());

    const wardrobeBtn = document.createElement('button');
    wardrobeBtn.type = 'button';
    wardrobeBtn.className = 'pill-btn dock-sub-btn';
    wardrobeBtn.textContent = '👗 换装';
    wardrobeBtn.title = '打开 360° 3D 换装间，定制性别、帽子、眼镜、服饰、鞋履与配饰';
    wardrobeBtn.addEventListener('click', () => callbacks.onOpenWardrobe());

    utilRow.append(mapBtn, wardrobeBtn);

    this.playBody.append(modeSection, boatTitle, boatList, lakeRow, this.flashlightBtn, utilRow, this.multiplayerBtn);
    panel.appendChild(this.playBody);

    const div2 = document.createElement('div');
    div2.className = 'dock-divider';
    panel.appendChild(div2);

    // 2d. 共享环境与画质控制（日照 / 四季 / 雾 / 画质）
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
    Object.assign(this.currentState, state);
    const s = this.currentState;

    const isOverview = s.activeSection === 'overview';
    this.tabOverviewBtn.classList.toggle('active', isOverview);
    this.tabPlayBtn.classList.toggle('active', !isOverview);
    this.overviewBody.hidden = !isOverview;
    this.playBody.hidden = isOverview;
    this.mobileRailOverviewBtn.classList.toggle('active', isOverview);
    this.mobileRailPlayBtn.classList.toggle('active', !isOverview);

    this.presetButtons.forEach((btn, key) => {
      const active = key === s.activePreset && isOverview;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const isWalking = s.playMode && !s.droneMode && !s.bikeMode && !s.boatMode;
    this.walkBtn.classList.toggle('active', isWalking);

    this.droneBtn.classList.toggle('active', s.droneMode);
    this.droneBtn.textContent = s.droneMode ? '✈ 收起无人机' : '✈ 放飞无人机';

    this.bikeBtn.classList.toggle('active', s.bikeMode);
    this.bikeBtn.textContent = s.bikeMode ? '🚲 下车停放' : '🚲 骑共享单车';

    const boatTitles: Record<DrivableBoatKind, string> = {
      duck: '🦆 开小黄鸭船',
      swan: '🦢 开白天鹅船',
    };
    this.boatKindButtons.forEach((btn, kind) => {
      const isDrivingThis = s.boatMode && s.activeBoatKind === kind;
      btn.classList.toggle('active', isDrivingThis);
      btn.textContent = isDrivingThis ? '⚓ 靠岸下船' : boatTitles[kind];
    });
    this.dragonRideBtn.classList.toggle('active', s.ridingDragon);
    this.dragonRideBtn.textContent = s.ridingDragon ? '⚓ 离开游龙竹筏' : '🐉 码头乘游龙';

    this.flashlightBtn.classList.toggle('active', s.flashlightOn);
    this.flashlightBtn.textContent = s.flashlightOn ? '🔦 收起手电筒' : '🔦 夏夜照金蝉';
    this.multiplayerBtn.classList.toggle('active', s.onlineCount > 1);
    this.multiplayerBtn.textContent = `🌐 多人联机 · ${s.onlineCount}人`;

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
    this.dofBtn.classList.toggle('active', s.dofEnabled);
    this.rainBtn.classList.toggle('active', s.rainEnabled);
    this.cinemaBtn.classList.toggle('active', s.cinemaEnabled);
    if (state.qualityTier) {
      this.applyQualityVisual(state.qualityTier);
    }
    this.bgmBtn.classList.toggle('active', s.bgmEnabled);
    this.recordBtn.textContent = s.recording ? '■ 停止' : '● 录屏';
    this.recordBtn.classList.toggle('active', s.recording);
  }
}
