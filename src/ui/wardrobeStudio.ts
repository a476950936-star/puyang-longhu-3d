import { HERO_PALETTES } from '../multiplayer/multiplayerClient';
import {
  AVATAR_ACCESSORIES,
  AVATAR_GLASSES,
  AVATAR_HAIR_COLORS,
  AVATAR_HATS,
  AVATAR_OUTFITS,
  AVATAR_SHOES,
  randomizeAvatarConfig,
  type AvatarConfig,
  type AvatarGender,
  type AvatarOptionItem,
} from '../zelda/avatarConfig';

export type WardrobeTabId = 'hat' | 'glasses' | 'outfit' | 'shoes' | 'accessory';

export interface WardrobeStudioCallbacks {
  onChangeAvatar: (next: AvatarConfig, nickname: string) => void;
  onTabChange?: (tabId: WardrobeTabId) => void;
  onRotateDelta: (deltaRad: number) => void;
  onFlipBack: () => void;
  onResetFullView?: () => void;
  onPreviewEmote: () => void;
  onConfirm: (avatar: AvatarConfig, nickname: string, fromCover: boolean) => void;
  onCancel: (fromCover: boolean) => void;
}

const TAB_SPECS: Array<{ id: WardrobeTabId; icon: string; label: string }> = [
  { id: 'hat', icon: '🧢', label: '帽子' },
  { id: 'glasses', icon: '🕶️', label: '眼镜' },
  { id: 'outfit', icon: '🧥', label: '衣服' },
  { id: 'shoes', icon: '👟', label: '鞋子' },
  { id: 'accessory', icon: '🎒', label: '配饰' },
];

/**
 * 3D 实时旅人换装间（左侧 360° 实景 3D 角色展示 + 右侧毛玻璃换装面板）
 * - 部位切换标签严格遵循 WAI-ARIA Tabs + horizontal scroll + border-block-end 指示 + hidden="until-found" 规范
 */
export class WardrobeStudio {
  private readonly root: HTMLDivElement;
  private readonly nameInput: HTMLInputElement;
  private readonly genderBtns: Record<AvatarGender, HTMLButtonElement>;
  private readonly hairBtns: HTMLButtonElement[] = [];
  private readonly colorBtns: HTMLButtonElement[] = [];
  private readonly tabButtons = new Map<WardrobeTabId, HTMLButtonElement>();
  private readonly tabPanels = new Map<WardrobeTabId, HTMLDivElement>();
  private readonly optionButtons = new Map<string, HTMLButtonElement>();
  private readonly confirmBtn: HTMLButtonElement;

  private activeTab: WardrobeTabId = 'hat';
  private currentAvatar: AvatarConfig;
  private currentName: string;
  private openedFromCover = false;
  private open = false;

  constructor(
    parent: HTMLElement,
    initialAvatar: AvatarConfig,
    initialName: string,
    private readonly callbacks: WardrobeStudioCallbacks
  ) {
    this.currentAvatar = { ...initialAvatar };
    this.currentName = initialName;

    this.root = document.createElement('div');
    this.root.id = 'wardrobe-studio';
    this.root.hidden = true;

    // 1. 左侧 3D 角色展示区底部转台控制条
    const stageBar = document.createElement('div');
    stageBar.className = 'wardrobe-stage-bar';

    const stageHint = document.createElement('div');
    stageHint.className = 'wardrobe-stage-hint';
    stageHint.textContent = '✨ 拖动画面可 360° 旋转欣赏你的 3D 龙湖旅人';

    const stageBtns = document.createElement('div');
    stageBtns.className = 'wardrobe-stage-btns';

    const mkStageBtn = (text: string, title: string, onClick: () => void) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'wardrobe-stage-btn';
      b.textContent = text;
      b.title = title;
      b.addEventListener('click', onClick);
      return b;
    };

    stageBtns.append(
      mkStageBtn('⟲ 左转', '向左旋转 45°', () => this.callbacks.onRotateDelta(-Math.PI * 0.28)),
      mkStageBtn('⟳ 右转', '向右旋转 45°', () => this.callbacks.onRotateDelta(Math.PI * 0.28)),
      mkStageBtn('🔄 看背饰', '切换正面 / 背面视角检查背包、围巾与光翼', () => this.callbacks.onFlipBack()),
      mkStageBtn('🔍 全身', '切回全身展示镜头', () => this.callbacks.onResetFullView?.()),
      mkStageBtn('🎲 随机盲盒', '随机生成一整套创意造型', () => this.applyRandom()),
      mkStageBtn('👋 试做动作', '预览角色欢呼挥手姿态', () => this.callbacks.onPreviewEmote())
    );
    stageBar.append(stageHint, stageBtns);
    this.root.appendChild(stageBar);

    // 2. 右侧毛玻璃换装主面板
    const panel = document.createElement('aside');
    panel.className = 'wardrobe-panel';
    panel.setAttribute('aria-label', '3D 旅人换装间');

    const head = document.createElement('div');
    head.className = 'wardrobe-head';
    const title = document.createElement('h2');
    title.className = 'wardrobe-title';
    title.textContent = '👗 3D 旅人换装间';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'mp-close-btn';
    closeBtn.setAttribute('aria-label', '关闭换装间');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => this.closeAndCancel());
    head.append(title, closeBtn);

    // 基础设定：昵称 + 性别 + 发色 + 服装主色
    const baseSec = document.createElement('div');
    baseSec.className = 'wardrobe-base-sec';

    const nameRow = document.createElement('div');
    nameRow.className = 'wardrobe-name-row';
    this.nameInput = document.createElement('input');
    this.nameInput.type = 'text';
    this.nameInput.maxLength = 12;
    this.nameInput.className = 'mp-text-input';
    this.nameInput.placeholder = '输入旅人昵称 (最多12字)';
    this.nameInput.setAttribute('aria-label', '旅人昵称');
    this.nameInput.value = initialName;
    this.nameInput.addEventListener('input', () => {
      this.currentName = this.nameInput.value;
    });
    this.nameInput.addEventListener('change', () => this.emitAvatarChange());

    const genderWrap = document.createElement('div');
    genderWrap.className = 'wardrobe-gender-seg';
    const boyBtn = document.createElement('button');
    boyBtn.type = 'button';
    boyBtn.className = 'wardrobe-gender-btn';
    boyBtn.textContent = '👦 少年';
    boyBtn.addEventListener('click', () => this.updateField('gender', 'boy'));

    const girlBtn = document.createElement('button');
    girlBtn.type = 'button';
    girlBtn.className = 'wardrobe-gender-btn';
    girlBtn.textContent = '👧 少女';
    girlBtn.addEventListener('click', () => this.updateField('gender', 'girl'));
    genderWrap.append(boyBtn, girlBtn);
    this.genderBtns = { boy: boyBtn, girl: girlBtn };
    nameRow.append(this.nameInput, genderWrap);

    // 发色 & 主色两排圆点
    const swatchGrid = document.createElement('div');
    swatchGrid.className = 'wardrobe-swatch-rows';

    const hairRow = document.createElement('div');
    hairRow.className = 'wardrobe-swatch-line';
    const hairLbl = document.createElement('span');
    hairLbl.className = 'wardrobe-mini-lbl';
    hairLbl.textContent = '发色';
    hairRow.appendChild(hairLbl);
    AVATAR_HAIR_COLORS.forEach((hc) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'wardrobe-dot-btn';
      b.style.setProperty('--swatch', hc.hex);
      b.title = `发色：${hc.name}`;
      b.setAttribute('aria-label', `发色：${hc.name}`);
      b.addEventListener('click', () => this.updateField('hairColor', hc.id));
      this.hairBtns.push(b);
      hairRow.appendChild(b);
    });

    const colorRow = document.createElement('div');
    colorRow.className = 'wardrobe-swatch-line';
    const colorLbl = document.createElement('span');
    colorLbl.className = 'wardrobe-mini-lbl';
    colorLbl.textContent = '主色';
    colorRow.appendChild(colorLbl);
    HERO_PALETTES.forEach((pal, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'wardrobe-dot-btn';
      b.style.setProperty('--swatch', pal.swatch);
      b.title = `主色：${pal.name}`;
      b.setAttribute('aria-label', `服装主色：${pal.name}`);
      b.addEventListener('click', () => this.updateField('colorIdx', idx));
      this.colorBtns.push(b);
      colorRow.appendChild(b);
    });

    swatchGrid.append(hairRow, colorRow);
    baseSec.append(nameRow, swatchGrid);

    // 部位切换单行可横向滚动 Tablist（严格遵循 accessible tabs 规范）
    const tablist = document.createElement('div');
    tablist.className = 'wardrobe-tablist';
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-label', '装扮部位分类');

    const tabsOrder: WardrobeTabId[] = TAB_SPECS.map((t) => t.id);

    for (const spec of TAB_SPECS) {
      const tabBtn = document.createElement('button');
      tabBtn.type = 'button';
      tabBtn.id = `wardrobe-tab-${spec.id}`;
      tabBtn.className = 'wardrobe-tab-btn';
      tabBtn.setAttribute('role', 'tab');
      tabBtn.setAttribute('aria-selected', String(spec.id === this.activeTab));
      tabBtn.tabIndex = spec.id === this.activeTab ? 0 : -1;
      tabBtn.textContent = `${spec.icon} ${spec.label}`;
      tabBtn.addEventListener('click', () => this.selectTab(spec.id, false));
      tabBtn.addEventListener('keydown', (e) => {
        const curIdx = tabsOrder.indexOf(spec.id);
        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = (curIdx + 1) % tabsOrder.length;
        else if (e.key === 'ArrowLeft') nextIdx = (curIdx - 1 + tabsOrder.length) % tabsOrder.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabsOrder.length - 1;
        if (nextIdx >= 0) {
          e.preventDefault();
          this.selectTab(tabsOrder[nextIdx], true);
        }
      });
      this.tabButtons.set(spec.id, tabBtn);
      tablist.appendChild(tabBtn);
    }

    // Tab panels 容器（无 gap，隐藏面板使用 hidden="until-found"，样式仅写在内部包装元素上）
    const panelsHost = document.createElement('div');
    panelsHost.className = 'wardrobe-panels-host';

    const buildPanel = <T extends string>(tabId: WardrobeTabId, field: keyof AvatarConfig, items: AvatarOptionItem<T>[]) => {
      const tp = document.createElement('div');
      tp.setAttribute('role', 'tabpanel');
      tp.setAttribute('aria-labelledby', `wardrobe-tab-${tabId}`);
      tp.className = 'wardrobe-tabpanel';
      if (tabId !== this.activeTab) {
        tp.setAttribute('hidden', 'until-found');
      }
      tp.addEventListener('beforematch', () => {
        this.selectTab(tabId, false);
      });

      const inner = document.createElement('div');
      inner.className = 'wardrobe-option-grid';
      for (const item of items) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'wardrobe-opt-card';
        const badgeHtml = item.badge ? `<span class="wardrobe-opt-badge">${item.badge}</span>` : '';
        card.innerHTML = `
          <div class="wardrobe-opt-top"><span class="wardrobe-opt-icon">${item.icon}</span>${badgeHtml}</div>
          <div class="wardrobe-opt-name">${item.label}</div>
          <div class="wardrobe-opt-desc">${item.desc}</div>
        `;
        card.addEventListener('click', () => {
          this.updateField(field, item.id as never);
          if (tabId === 'accessory' && (item.id === 'backpack' || item.id === 'wings' || item.id === 'balloon' || item.id === 'scarf')) {
            this.callbacks.onPreviewEmote();
          }
        });
        this.optionButtons.set(`${tabId}:${item.id}`, card);
        inner.appendChild(card);
      }
      tp.appendChild(inner);
      this.tabPanels.set(tabId, tp);
      panelsHost.appendChild(tp);
    };

    buildPanel('hat', 'hat', AVATAR_HATS);
    buildPanel('glasses', 'glasses', AVATAR_GLASSES);
    buildPanel('outfit', 'outfit', AVATAR_OUTFITS);
    buildPanel('shoes', 'shoes', AVATAR_SHOES);
    buildPanel('accessory', 'accessory', AVATAR_ACCESSORIES);

    // 底部确认栏
    const foot = document.createElement('div');
    foot.className = 'wardrobe-foot';
    this.confirmBtn = document.createElement('button');
    this.confirmBtn.type = 'button';
    this.confirmBtn.className = 'cover-btn primary wardrobe-confirm-btn';
    this.confirmBtn.textContent = '✅ 保存装扮并进入龙湖';
    this.confirmBtn.addEventListener('click', () => {
      const fromCover = this.openedFromCover;
      this.close();
      this.callbacks.onConfirm({ ...this.currentAvatar }, this.nameInput.value, fromCover);
    });
    foot.appendChild(this.confirmBtn);

    panel.append(head, baseSec, tablist, panelsHost, foot);
    this.root.appendChild(panel);
    parent.appendChild(this.root);

    this.syncVisualState();
  }

  private selectTab(tabId: WardrobeTabId, focusTab: boolean): void {
    this.activeTab = tabId;
    this.tabButtons.forEach((btn, id) => {
      const selected = id === tabId;
      btn.setAttribute('aria-selected', String(selected));
      btn.tabIndex = selected ? 0 : -1;
      if (selected) {
        btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        if (focusTab) btn.focus();
      }
    });
    this.tabPanels.forEach((tp, id) => {
      if (id === tabId) {
        tp.removeAttribute('hidden');
      } else {
        tp.setAttribute('hidden', 'until-found');
      }
    });
    this.callbacks.onTabChange?.(tabId);
  }

  private updateField<K extends keyof AvatarConfig>(field: K, value: AvatarConfig[K]): void {
    this.currentAvatar = { ...this.currentAvatar, [field]: value };
    this.syncVisualState();
    this.emitAvatarChange();
  }

  private applyRandom(): void {
    this.currentAvatar = randomizeAvatarConfig();
    this.syncVisualState();
    this.emitAvatarChange();
    this.callbacks.onPreviewEmote();
  }

  private emitAvatarChange(): void {
    this.callbacks.onChangeAvatar({ ...this.currentAvatar }, this.nameInput.value);
  }

  private syncVisualState(): void {
    const a = this.currentAvatar;
    this.genderBtns.boy.classList.toggle('active', a.gender === 'boy');
    this.genderBtns.girl.classList.toggle('active', a.gender === 'girl');
    AVATAR_HAIR_COLORS.forEach((hc, idx) => {
      this.hairBtns[idx]?.classList.toggle('active', hc.id === a.hairColor);
    });
    this.colorBtns.forEach((b, idx) => {
      b.classList.toggle('active', idx === a.colorIdx);
    });

    const activeMap: Record<WardrobeTabId, string> = {
      hat: a.hat,
      glasses: a.glasses,
      outfit: a.outfit,
      shoes: a.shoes,
      accessory: a.accessory,
    };
    this.optionButtons.forEach((btn, key) => {
      const [tab, id] = key.split(':') as [WardrobeTabId, string];
      btn.classList.toggle('active', activeMap[tab] === id);
    });
  }

  public isOpen(): boolean {
    return this.open;
  }

  public show(avatar: AvatarConfig, nickname: string, fromCover: boolean): void {
    this.currentAvatar = { ...avatar };
    this.currentName = nickname;
    this.nameInput.value = nickname;
    this.openedFromCover = fromCover;
    this.confirmBtn.textContent = fromCover ? '✅ 保存装扮并进入龙湖' : '✅ 保存装扮返回游玩';
    this.syncVisualState();
    this.open = true;
    this.root.hidden = false;
    document.body.classList.add('wardrobe-mode-active');
    this.callbacks.onTabChange?.(this.activeTab);
  }

  public close(): void {
    this.open = false;
    this.root.hidden = true;
    document.body.classList.remove('wardrobe-mode-active');
  }

  private closeAndCancel(): void {
    const fromCover = this.openedFromCover;
    this.close();
    this.callbacks.onCancel(fromCover);
  }
}
