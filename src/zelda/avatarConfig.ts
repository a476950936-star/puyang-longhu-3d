export type AvatarGender = 'boy' | 'girl';
export type AvatarHairColorId = 'ink' | 'chestnut' | 'honey' | 'berry' | 'slate';
export type AvatarHatId = 'none' | 'cap' | 'straw' | 'beret' | 'dragon';
export type AvatarGlassesId = 'none' | 'round' | 'sunglasses' | 'star' | 'goggles';
export type AvatarOutfitId = 'jacket' | 'hoodie' | 'hanfu' | 'resort';
export type AvatarShoesId = 'sneaker' | 'boots' | 'loafers' | 'glow';
export type AvatarAccessoryId = 'backpack' | 'camera' | 'scarf' | 'wings' | 'balloon';

export interface AvatarConfig {
  gender: AvatarGender;
  hairColor: AvatarHairColorId;
  hat: AvatarHatId;
  glasses: AvatarGlassesId;
  outfit: AvatarOutfitId;
  colorIdx: number;
  shoes: AvatarShoesId;
  accessory: AvatarAccessoryId;
}

export interface AvatarOptionItem<T extends string> {
  id: T;
  icon: string;
  label: string;
  desc: string;
  badge?: string;
}

export const AVATAR_HAIR_COLORS: Array<{ id: AvatarHairColorId; name: string; hex: string }> = [
  { id: 'ink', name: '墨黑', hex: '#262a34' },
  { id: 'chestnut', name: '栗棕', hex: '#5d3d29' },
  { id: 'honey', name: '蜜茶金', hex: '#ba8048' },
  { id: 'berry', name: '樱桃红', hex: '#bd4a60' },
  { id: 'slate', name: '雾霾蓝', hex: '#46628c' },
];

export const AVATAR_HATS: AvatarOptionItem<AvatarHatId>[] = [
  { id: 'cap', icon: '🧢', label: '拼色棒球帽', desc: '清爽百搭运动风' },
  { id: 'none', icon: '💇', label: '不戴帽', desc: '完整展示精致发型' },
  { id: 'straw', icon: '👒', label: '龙湖草编帽', desc: '宽檐夏日丝带草帽' },
  { id: 'beret', icon: '🎨', label: '法式贝雷帽', desc: '文艺微倾小帽冠' },
  { id: 'dragon', icon: '🐉', label: '中华第一龙帽', desc: '红金萌趣龙角造型', badge: '濮阳限定' },
];

export const AVATAR_GLASSES: AvatarOptionItem<AvatarGlassesId>[] = [
  { id: 'none', icon: '👀', label: '不戴眼镜', desc: '清澈明亮自然眼眸' },
  { id: 'round', icon: '👓', label: '细金圆框镜', desc: '复古书卷文艺风' },
  { id: 'sunglasses', icon: '🕶️', label: '湖畔潮流墨镜', desc: '晴日游湖酷感拉满' },
  { id: 'star', icon: '🌟', label: '派对星光镜', desc: '烟花夜游人气神器', badge: '人气' },
  { id: 'goggles', icon: '🥽', label: '航拍护目镜', desc: '科技蓝光飞行镜片' },
];

export const AVATAR_OUTFITS: AvatarOptionItem<AvatarOutfitId>[] = [
  { id: 'jacket', icon: '🧥', label: '航拍拼色夹克', desc: '轻便机能户外套装' },
  { id: 'hoodie', icon: '👕', label: '休闲连帽卫衣', desc: '宽松袋鼠兜运动感' },
  { id: 'hanfu', icon: '🏮', label: '新中式国风衫', desc: '立领盘扣龙韵穿搭', badge: '国风' },
  { id: 'resort', icon: '🏖️', label: '湖畔假日套装', desc: '清爽度假短衫/百褶裙' },
];

export const AVATAR_SHOES: AvatarOptionItem<AvatarShoesId>[] = [
  { id: 'sneaker', icon: '👟', label: '撞色运动鞋', desc: '轻盈厚底跑鞋' },
  { id: 'boots', icon: '🥾', label: '复古马丁靴', desc: '焦糖色中筒短靴' },
  { id: 'loafers', icon: '👞', label: '学院乐福鞋', desc: '精致金扣小皮鞋' },
  { id: 'glow', icon: '✨', label: '夏夜荧光跑鞋', desc: '暗夜自发光霓虹鞋底', badge: '夜光' },
];

export const AVATAR_ACCESSORIES: AvatarOptionItem<AvatarAccessoryId>[] = [
  { id: 'backpack', icon: '🎒', label: '旅行双肩包', desc: '经典皮底探索背包' },
  { id: 'camera', icon: '📷', label: '斜挎微单相机', desc: '龙湖旅拍必备单品' },
  { id: 'scarf', icon: '🧣', label: '暖意飘逸围巾', desc: '颈间针织双尾围巾' },
  { id: 'wings', icon: '🦋', label: '轻柔精灵光翼', desc: '半透明微闪扇动羽翼', badge: '梦幻' },
  { id: 'balloon', icon: '🎈', label: '龙湖萌鸭气球', desc: '随风轻晃漂浮气球', badge: '趣味' },
];

export const DEFAULT_AVATAR_CONFIG: AvatarConfig = {
  gender: 'boy',
  hairColor: 'ink',
  hat: 'cap',
  glasses: 'none',
  outfit: 'jacket',
  colorIdx: 0,
  shoes: 'sneaker',
  accessory: 'backpack',
};

const AVATAR_STORAGE_KEY = 'puyang_longhu_avatar_v1';

const GENDERS: AvatarGender[] = ['boy', 'girl'];
const HAIR_IDS: AvatarHairColorId[] = AVATAR_HAIR_COLORS.map((h) => h.id);
const HAT_IDS: AvatarHatId[] = AVATAR_HATS.map((h) => h.id);
const GLASSES_IDS: AvatarGlassesId[] = AVATAR_GLASSES.map((g) => g.id);
const OUTFIT_IDS: AvatarOutfitId[] = AVATAR_OUTFITS.map((o) => o.id);
const SHOE_IDS: AvatarShoesId[] = AVATAR_SHOES.map((s) => s.id);
const ACC_IDS: AvatarAccessoryId[] = AVATAR_ACCESSORIES.map((a) => a.id);

export function sanitizeAvatarConfig(raw: Partial<AvatarConfig> | null | undefined, fallbackColor = 0): AvatarConfig {
  const r = raw ?? {};
  return {
    gender: r.gender && GENDERS.includes(r.gender) ? r.gender : DEFAULT_AVATAR_CONFIG.gender,
    hairColor: r.hairColor && HAIR_IDS.includes(r.hairColor) ? r.hairColor : DEFAULT_AVATAR_CONFIG.hairColor,
    hat: r.hat && HAT_IDS.includes(r.hat) ? r.hat : DEFAULT_AVATAR_CONFIG.hat,
    glasses: r.glasses && GLASSES_IDS.includes(r.glasses) ? r.glasses : DEFAULT_AVATAR_CONFIG.glasses,
    outfit: r.outfit && OUTFIT_IDS.includes(r.outfit) ? r.outfit : DEFAULT_AVATAR_CONFIG.outfit,
    colorIdx:
      typeof r.colorIdx === 'number' && Number.isFinite(r.colorIdx)
        ? Math.max(0, Math.min(5, Math.floor(r.colorIdx)))
        : Math.max(0, Math.min(5, Math.floor(fallbackColor))),
    shoes: r.shoes && SHOE_IDS.includes(r.shoes) ? r.shoes : DEFAULT_AVATAR_CONFIG.shoes,
    accessory: r.accessory && ACC_IDS.includes(r.accessory) ? r.accessory : DEFAULT_AVATAR_CONFIG.accessory,
  };
}

export function loadAvatarConfig(fallbackColor = 0): AvatarConfig {
  try {
    const raw = localStorage.getItem(AVATAR_STORAGE_KEY);
    if (raw) {
      return sanitizeAvatarConfig(JSON.parse(raw) as Partial<AvatarConfig>, fallbackColor);
    }
  } catch {
    // ignore
  }
  return sanitizeAvatarConfig({ colorIdx: fallbackColor }, fallbackColor);
}

export function saveAvatarConfig(cfg: AvatarConfig): void {
  try {
    localStorage.setItem(AVATAR_STORAGE_KEY, JSON.stringify(cfg));
  } catch {
    // ignore
  }
}

/** 紧凑编码供多人实时同步（仅约 15 字节，例如 "1.2.4.2.2.3.3.3"） */
export function packAvatarConfig(cfg: AvatarConfig): string {
  const g = Math.max(0, GENDERS.indexOf(cfg.gender));
  const hc = Math.max(0, HAIR_IDS.indexOf(cfg.hairColor));
  const hat = Math.max(0, HAT_IDS.indexOf(cfg.hat));
  const gl = Math.max(0, GLASSES_IDS.indexOf(cfg.glasses));
  const out = Math.max(0, OUTFIT_IDS.indexOf(cfg.outfit));
  const col = Math.max(0, Math.min(5, Math.floor(cfg.colorIdx)));
  const sh = Math.max(0, SHOE_IDS.indexOf(cfg.shoes));
  const acc = Math.max(0, ACC_IDS.indexOf(cfg.accessory));
  return `${g}.${hc}.${hat}.${gl}.${out}.${col}.${sh}.${acc}`;
}

export function unpackAvatarConfig(packed: string | undefined, fallbackColor = 0): AvatarConfig {
  if (!packed || typeof packed !== 'string') {
    return sanitizeAvatarConfig({ colorIdx: fallbackColor }, fallbackColor);
  }
  const parts = packed.split('.').map((p) => parseInt(p, 10));
  if (parts.length < 8 || parts.some((n) => !Number.isFinite(n))) {
    return sanitizeAvatarConfig({ colorIdx: fallbackColor }, fallbackColor);
  }
  return sanitizeAvatarConfig(
    {
      gender: GENDERS[parts[0]],
      hairColor: HAIR_IDS[parts[1]],
      hat: HAT_IDS[parts[2]],
      glasses: GLASSES_IDS[parts[3]],
      outfit: OUTFIT_IDS[parts[4]],
      colorIdx: parts[5],
      shoes: SHOE_IDS[parts[6]],
      accessory: ACC_IDS[parts[7]],
    },
    fallbackColor
  );
}

export function randomizeAvatarConfig(): AvatarConfig {
  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
  return {
    gender: pick(GENDERS),
    hairColor: pick(HAIR_IDS),
    hat: pick(HAT_IDS),
    glasses: pick(GLASSES_IDS),
    outfit: pick(OUTFIT_IDS),
    colorIdx: Math.floor(Math.random() * 6),
    shoes: pick(SHOE_IDS),
    accessory: pick(ACC_IDS),
  };
}

export function formatAvatarSummary(cfg: AvatarConfig): string {
  const genderLbl = cfg.gender === 'girl' ? '元气少女' : '阳光少年';
  const hatLbl = AVATAR_HATS.find((x) => x.id === cfg.hat)?.label ?? '';
  const outfitLbl = AVATAR_OUTFITS.find((x) => x.id === cfg.outfit)?.label ?? '';
  const accLbl = AVATAR_ACCESSORIES.find((x) => x.id === cfg.accessory)?.label ?? '';
  const parts = [genderLbl, outfitLbl];
  if (cfg.hat !== 'none' && hatLbl) parts.push(hatLbl);
  if (accLbl) parts.push(accLbl);
  return parts.join(' · ');
}
