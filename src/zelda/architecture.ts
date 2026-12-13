import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  ADMIN_CENTER_ORIGIN,
  BRIDGE_XS,
  CC0_CITY_PLACEMENTS,
  DOCK_POS,
  DOCK_ROT_Y,
  LAND_Y,
  NORTH_PENINSULA_ORIGIN,
  PAVILION_POS,
  PENINSULA_WATERFRONT_SPECS,
  WEST_WATERFRONT_SPECS,
  getAllUrbanBuildingSpecs,
  getBridgeDeckY,
  getBridgeZBounds,
} from './layout';
import {
  getGroundHeight,
  createStylizedRoadMaps,
  createStylizedPlazaMaps,
  createStylizedWoodDockMaps,
} from './terrain';
import { createMicroBumpTexture, paintNoiseTexture, toonMat } from './toon';
import { loadCC0GlbTemplate, loadZeldaAsset } from './assets';
import { createBoatMesh } from './boats';

function prepGeo(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const out = g.index ? g.toNonIndexed() : g;
  if (!out.attributes.uv) {
    const count = out.attributes.position.count;
    out.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  out.computeVertexNormals();
  return out;
}

function setVertexColor(g: THREE.BufferGeometry, hex: string): THREE.BufferGeometry {
  const col = new THREE.Color(hex);
  const count = g.attributes.position.count;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = col.r;
    arr[i * 3 + 1] = col.g;
    arr[i * 3 + 2] = col.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

/** 建筑水平幕墙/条带玻璃纹理（浅灰蓝天空反射渐变 + 夜间整层暖金透光窗带，告别卡通格子贴图） */
function createArchitecturalGlassTextures(): {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
} {
  const size = 512;
  const cMap = document.createElement('canvas');
  cMap.width = size;
  cMap.height = size;
  const ctx = cMap.getContext('2d')!;

  const cEmit = document.createElement('canvas');
  cEmit.width = size;
  cEmit.height = size;
  const eCtx = cEmit.getContext('2d')!;

  // 白天使用接近纯白的清亮天空反射渐变，避免顶点着色相乘后窗户发暗沉重
  const gDay = ctx.createLinearGradient(0, 0, 0, size);
  gDay.addColorStop(0, '#ffffff');
  gDay.addColorStop(0.5, '#e8f2fa');
  gDay.addColorStop(1, '#cde0ee');
  ctx.fillStyle = gDay;
  ctx.fillRect(0, 0, size, size);

  // 细微建筑斜向天空反光带
  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.beginPath();
  ctx.moveTo(size * 0.12, 0);
  ctx.lineTo(size * 0.42, 0);
  ctx.lineTo(size * 0.14, size);
  ctx.lineTo(-size * 0.16, size);
  ctx.closePath();
  ctx.fill();

  // 水平楼层微弱层间分隔与竖向玻璃胶缝
  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, size, size);

  const bands = 8;
  const bandH = size / bands;
  for (let b = 0; b < bands; b++) {
    const by = b * bandH;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.fillRect(0, by, size, 5);

    const cols = 6;
    const colW = size / cols;
    for (let c = 0; c < cols; c++) {
      ctx.fillStyle = 'rgba(60, 82, 108, 0.22)';
      ctx.fillRect(c * colW, by, 3, bandH);

      const h = Math.sin((b + 1.1) * 31.7 + (c + 0.3) * 57.3) * 43758.5453;
      if (h - Math.floor(h) > 0.56) {
        const eg = eCtx.createLinearGradient(0, by + 6, 0, by + bandH - 4);
        eg.addColorStop(0, '#ffe4a8');
        eg.addColorStop(1, '#d99648');
        eCtx.fillStyle = eg;
        eCtx.fillRect(c * colW + 4, by + 7, colW - 8, bandH - 12);
      }
    }
  }

  const map = new THREE.CanvasTexture(cMap);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;
  map.needsUpdate = true;

  const emissiveMap = new THREE.CanvasTexture(cEmit);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.wrapS = THREE.RepeatWrapping;
  emissiveMap.wrapT = THREE.RepeatWrapping;
  emissiveMap.anisotropy = 8;
  emissiveMap.needsUpdate = true;

  return { map, emissiveMap };
}

/** 高清透明背景中文牌匾 Canvas 纹理（用于「濮阳市政服务中心」招牌） */
function createChineseSignTexture(options: {
  text: string;
  width?: number;
  height?: number;
  color: string;
  glowColor?: string;
  strokeColor?: string;
  fontSize?: number;
  letterSpacing?: number;
}): THREE.CanvasTexture {
  const w = options.width ?? 1280;
  const h = options.height ?? 220;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  const fontSize = options.fontSize ?? 110;
  ctx.font = `800 ${fontSize}px "Microsoft YaHei", "PingFang SC", "Noto Sans SC", "SimHei", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const centerY = h * 0.52;

  if (options.glowColor) {
    ctx.shadowColor = options.glowColor;
    ctx.shadowBlur = 14;
  }

  const chars = Array.from(options.text);
  const spacing = options.letterSpacing ?? 16;
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalW = widths.reduce((a, b) => a + b, 0) + spacing * Math.max(0, chars.length - 1);
  let cursorX = (w - totalW) * 0.5;

  for (let i = 0; i < chars.length; i++) {
    const cx = cursorX + widths[i] * 0.5;
    if (options.strokeColor) {
      ctx.lineWidth = 8;
      ctx.strokeStyle = options.strokeColor;
      ctx.strokeText(chars[i], cx, centerY);
    }
    ctx.fillStyle = options.color;
    ctx.fillText(chars[i], cx, centerY);
    cursorX += widths[i] + spacing;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function createLampPoolTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, 'rgba(255, 232, 178, 0.96)');
  g.addColorStop(0.32, 'rgba(255, 192, 98, 0.65)');
  g.addColorStop(0.70, 'rgba(255, 152, 58, 0.24)');
  g.addColorStop(1.0, 'rgba(255, 130, 40, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 生成从 zMin 到 zMax 连续平滑铺设的拱桥路面曲带（与地面柏油路零落差无缝对接） */
function createContinuousBridgeRoadGeometry(bx: number, width: number, zMin: number, zMax: number, segs = 40): THREE.BufferGeometry {
  const hw = width * 0.5;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const totalLen = zMax - zMin;

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const z = THREE.MathUtils.lerp(zMin, zMax, t);
    const y = getBridgeDeckY(bx, z) + 0.015;
    const vCoord = (t * totalLen) / 8.0;
    positions.push(bx - hw, y, z, bx + hw, y, z);
    uvs.push(0, vCoord, 1, vCoord);
  }
  for (let i = 0; i < segs; i++) {
    const i0 = i * 2;
    indices.push(i0, i0 + 2, i0 + 1, i0 + 1, i0 + 2, i0 + 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export interface ArchitectureHandle {
  group: THREE.Group;
  setNightFactor: (night: number) => void;
}

/** 创建全套暖光冷影 3D 立体建筑群、零断层连续拱桥、市政服务中心、红顶亭、码头与路灯 */
export function createZeldaArchitecture(): ArchitectureHandle {
  const group = new THREE.Group();
  const archGlass = createArchitecturalGlassTextures();

  // 5 组 PBR 建筑核心材质（哑光石膏墙面 + 高反射玻璃幕墙 + 细腻石材微粒凹凸基座）
  const wallBump = createMicroBumpTexture(4);
  const wallMat = toonMat({
    vertexColors: true,
    map: paintNoiseTexture(1),
    bumpMap: wallBump,
    bumpScale: 0.035,
    roughness: 0.85,
    metalness: 0.02,
    envMapIntensity: 0.55,
    rim: 0.45,
    roofMask: false,
  });
  const glassMat = toonMat({
    color: '#ffffff',
    vertexColors: true,
    map: archGlass.map,
    emissive: '#ffd286',
    emissiveMap: archGlass.emissiveMap,
    emissiveIntensity: 0,
    roughness: 0.14,
    metalness: 0.28,
    envMapIntensity: 1.55,
    rim: 0.35,
    roofMask: true,
    snow: false,
  });
  const trimMat = toonMat({
    vertexColors: true,
    bumpMap: wallBump,
    bumpScale: 0.025,
    roughness: 0.82,
    metalness: 0.04,
    rim: 0.4,
    roofMask: false,
  });
  const accentMat = toonMat({
    vertexColors: true,
    bumpMap: wallBump,
    bumpScale: 0.03,
    roughness: 0.80,
    metalness: 0.03,
    rim: 0.45,
    roofMask: false,
  });
  const plinthMaps = createStylizedPlazaMaps(3, 3);
  const plinthMat = toonMat({
    color: '#f2ece0',
    map: plinthMaps.map,
    normalMap: plinthMaps.normalMap,
    normalScale: new THREE.Vector2(0.95, 0.95),
    roughnessMap: plinthMaps.roughnessMap,
    roughness: 0.90,
    metalness: 0.03,
    rim: 0.18,
    roofMask: false,
  });

  const wallGeos: THREE.BufferGeometry[] = [];
  const glassGeos: THREE.BufferGeometry[] = [];
  const trimGeos: THREE.BufferGeometry[] = [];
  const accentGeos: THREE.BufferGeometry[] = [];
  const plinthGeos: THREE.BufferGeometry[] = [];

  const mat4 = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const posV = new THREE.Vector3();
  const scaleOne = new THREE.Vector3(1, 1, 1);

  const pushGeo = (
    bucket: THREE.BufferGeometry[],
    rawGeo: THREE.BufferGeometry,
    tx: number,
    ty: number,
    tz: number,
    m: THREE.Matrix4,
    vColor?: string
  ) => {
    const g = prepGeo(rawGeo);
    g.translate(tx, ty, tz);
    g.applyMatrix4(m);
    const needsColor = bucket !== plinthGeos;
    if (vColor) setVertexColor(g, vColor);
    else if (needsColor && !g.attributes.color) setVertexColor(g, '#f6f0e4');
    bucket.push(g);
  };

  type RoofKind = 'parapet' | 'pitched' | 'crown' | 'pergola';
  interface ArchPalette {
    wall: string;
    accent: string;
    trim: string;
    glass: string;
    roofHex: string;
    roof: RoofKind;
    baySpacing: number;
  }

  const ARCH_PALETTES: Record<string, ArchPalette> = {
    'ocean-office': {
      wall: '#f6f9fc',
      accent: '#dce5f0',
      trim: '#e8eff6',
      glass: '#72b2e6',
      roofHex: '#7aa3c8',
      roof: 'crown',
      baySpacing: 4.8,
    },
    'chinese-slate': {
      wall: '#fbf8f2',
      accent: '#7c8691',
      trim: '#6b7580',
      glass: '#799bb4',
      roofHex: '#5e6a77',
      roof: 'pitched',
      baySpacing: 5.8,
    },
    'terracotta-apt': {
      wall: '#e8b29b',
      accent: '#d4927a',
      trim: '#fbf3e8',
      glass: '#7ea2b3',
      roofHex: '#876862',
      roof: 'pitched',
      baySpacing: 5.2,
    },
    'pearl-azure': {
      wall: '#f5f7fa',
      accent: '#d6e2ec',
      trim: '#edf2f7',
      glass: '#64a4d6',
      roofHex: '#8cb0cc',
      roof: 'pergola',
      baySpacing: 4.7,
    },
    'slate-modern': {
      wall: '#dce4ea',
      accent: '#aebdc8',
      trim: '#f4f7f9',
      glass: '#6f99bc',
      roofHex: '#92a4b2',
      roof: 'parapet',
      baySpacing: 5.5,
    },
    'ivory-mint': {
      wall: '#f7f4ea',
      accent: '#cfd9cf',
      trim: '#fcfbf7',
      glass: '#72aab6',
      roofHex: '#9ab0a8',
      roof: 'pergola',
      baySpacing: 6.0,
    },
  };

  /**
   * 创建宽檐低坡歇山/双坡屋面几何（约 18° 缓坡 + 深挑檐，绝非彩色尖顶金字塔）
   */
  const createLowPitchedRoofGeo = (w: number, d: number, peakH: number): THREE.BufferGeometry => {
    const hw = w * 0.5 + 1.1;
    const hd = d * 0.5 + 1.1;
    const shape = new THREE.Shape();
    shape.moveTo(-hd, 0);
    shape.lineTo(0, peakH);
    shape.lineTo(hd, 0);
    shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, { depth: hw * 2, bevelEnabled: false });
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const sx = pos.getX(i); // -hd .. hd -> world Z
      const sy = pos.getY(i); // 0 .. peakH -> world Y
      const sz = pos.getZ(i); // 0 .. 2*hw -> world X
      pos.setXYZ(i, -hw + sz, sy, sx);
    }
    g.computeVertexNormals();
    return prepGeo(g);
  };

  /**
   * 为一个建筑体量生成真实 3D 凹凸立面结构与差异化屋顶/玻璃着色
   */
  const pushSculptedTowerBlock = (
    w: number,
    h: number,
    d: number,
    cx: number,
    baseY: number,
    cz: number,
    m: THREE.Matrix4,
    palette: ArchPalette,
    isOffice: boolean,
    hasBalconies: boolean,
    withRoof = true
  ) => {
    // 1. 退缩玻璃幕墙内芯（按建筑色板赋予蓝海/暖茶/青灰/琥珀玻璃顶点色）
    const glassGeo = prepGeo(new THREE.BoxGeometry(Math.max(2, w - 0.55), Math.max(2, h - 0.6), Math.max(2, d - 0.55)));
    const uv = glassGeo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) * Math.max(1, w / 9), uv.getY(i) * Math.max(1, h / 14));
    }
    setVertexColor(glassGeo, palette.glass);
    glassGeo.translate(cx, baseY + h * 0.5, cz);
    glassGeo.applyMatrix4(m);
    glassGeos.push(glassGeo);

    // 2. 四角实体结构转角墙墩
    const pierW = Math.min(2.6, w * 0.16);
    const pierD = Math.min(2.6, d * 0.16);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        pushGeo(
          wallGeos,
          new THREE.BoxGeometry(pierW, h, pierD),
          cx + sx * (w * 0.5 - pierW * 0.42),
          baseY + h * 0.5,
          cz + sz * (d * 0.5 - pierD * 0.42),
          m,
          palette.wall
        );
      }
    }

    // 3. 中部竖向窗间墙肋条（按色板节奏拉开开间密度）
    const bayCount = Math.max(2, Math.round(w / palette.baySpacing));
    for (let bi = 1; bi < bayCount; bi++) {
      const rx = cx - w * 0.5 + (bi / bayCount) * w;
      const ribThick = isOffice ? 0.44 : 1.02;
      pushGeo(wallGeos, new THREE.BoxGeometry(ribThick, h, d + 0.18), rx, baseY + h * 0.5, cz, m, palette.wall);
    }

    // 4. 水平楼层挑檐与错层凸出阳台（每层 ~3.5m）
    const floorH = 3.5;
    const floors = Math.max(2, Math.floor(h / floorH));
    for (let fl = 1; fl <= floors; fl++) {
      const fy = baseY + fl * floorH;
      if (fy > baseY + h + 0.1) break;
      const isMajorBand = fl % 2 === 0 || isOffice;
      const overhang = isMajorBand ? 0.56 : 0.28;
      pushGeo(trimGeos, new THREE.BoxGeometry(w + overhang, 0.34, d + overhang), cx, fy, cz, m, palette.trim);

      if (hasBalconies && !isOffice && fl < floors && fl % 2 === 1) {
        const balW = Math.min(w * 0.34, 6.2);
        for (const sideZ of [-1, 1]) {
          const offsetX = cx + ((fl % 4 === 1 ? 1 : -1) * w * 0.16);
          const bz = cz + sideZ * (d * 0.5 + 0.55);
          pushGeo(trimGeos, new THREE.BoxGeometry(balW, 0.24, 1.15), offsetX, fy - 0.12, bz, m, palette.trim);
          pushGeo(
            accentGeos,
            new THREE.BoxGeometry(balW - 0.1, 0.85, 0.16),
            offsetX,
            fy + 0.42,
            cz + sideZ * (d * 0.5 + 1.05),
            m,
            palette.accent
          );
        }
      }
    }

    // 5. 差异化屋顶收头（低坡歇山/玻璃皇冠/屋顶花架/现代女儿墙）
    if (!withRoof) return;
    const roofY = baseY + h;
    pushGeo(trimGeos, new THREE.BoxGeometry(w + 0.85, 0.52, d + 0.85), cx, roofY + 0.26, cz, m, palette.trim);

    if (palette.roof === 'pitched') {
      const peakH = Math.min(4.2, Math.max(2.3, Math.min(w, d) * 0.22));
      pushGeo(accentGeos, createLowPitchedRoofGeo(w, d, peakH), cx, roofY + 0.5, cz, m, palette.roofHex);
      pushGeo(trimGeos, new THREE.BoxGeometry(w + 2.2, 0.22, 0.45), cx, roofY + peakH + 0.5, cz, m, palette.trim);
    } else if (palette.roof === 'crown') {
      const crownH = 3.8;
      const cGlass = prepGeo(new THREE.BoxGeometry(w * 0.72, crownH, d * 0.72));
      setVertexColor(cGlass, palette.glass);
      cGlass.translate(cx, roofY + 0.5 + crownH * 0.5, cz);
      cGlass.applyMatrix4(m);
      glassGeos.push(cGlass);
      pushGeo(trimGeos, new THREE.BoxGeometry(w * 0.82, 0.48, d * 0.82), cx, roofY + 0.5 + crownH + 0.24, cz, m, palette.trim);
    } else if (palette.roof === 'pergola') {
      pushGeo(wallGeos, new THREE.BoxGeometry(w + 0.35, 1.0, 0.5), cx, roofY + 0.8, cz + d * 0.5 - 0.1, m, palette.wall);
      pushGeo(wallGeos, new THREE.BoxGeometry(w + 0.35, 1.0, 0.5), cx, roofY + 0.8, cz - d * 0.5 + 0.1, m, palette.wall);
      pushGeo(accentGeos, new THREE.BoxGeometry(w * 0.42, 2.0, d * 0.44), cx, roofY + 1.2, cz, m, palette.accent);
      const beamCount = 4;
      for (let bi = 0; bi < beamCount; bi++) {
        const bx = cx - w * 0.28 + (bi / (beamCount - 1)) * (w * 0.56);
        pushGeo(trimGeos, new THREE.BoxGeometry(0.32, 0.32, d * 0.74), bx, roofY + 2.45, cz, m, palette.roofHex);
      }
    } else {
      pushGeo(wallGeos, new THREE.BoxGeometry(w + 0.4, 1.25, 0.6), cx, roofY + 0.9, cz + d * 0.5 - 0.1, m, palette.wall);
      pushGeo(wallGeos, new THREE.BoxGeometry(w + 0.4, 1.25, 0.6), cx, roofY + 0.9, cz - d * 0.5 + 0.1, m, palette.wall);
      pushGeo(wallGeos, new THREE.BoxGeometry(0.6, 1.25, d), cx + w * 0.5 - 0.1, roofY + 0.9, cz, m, palette.wall);
      pushGeo(wallGeos, new THREE.BoxGeometry(0.6, 1.25, d), cx - w * 0.5 + 0.1, roofY + 0.9, cz, m, palette.wall);
      pushGeo(accentGeos, new THREE.BoxGeometry(w * 0.44, 2.2, d * 0.48), cx, roofY + 1.3, cz, m, palette.accent);
      pushGeo(trimGeos, new THREE.BoxGeometry(w * 0.48, 0.36, d * 0.52), cx, roofY + 2.48, cz, m, palette.trim);
    }
  };

  // --- 1. 全部城市建筑与滨水商业楼群（清亮高明度 6 套色板，彻底告别土黄木头楼）---
  const buildingSpecs = getAllUrbanBuildingSpecs();
  const officePaletteKeys = ['ocean-office', 'pearl-azure', 'slate-modern'];
  const resPaletteKeys = ['chinese-slate', 'terracotta-apt', 'pearl-azure', 'slate-modern', 'ivory-mint'];

  buildingSpecs.forEach((b, idx) => {
    const gy = getGroundHeight(b.x, b.z);
    posV.set(b.x, gy, b.z);
    quat.setFromEuler(new THREE.Euler(0, b.rotY ?? 0, 0));
    mat4.compose(posV, quat, scaleOne);

    const isOffice = b.style === 'glass-office';
    const hash = Math.abs(Math.round(b.x * 13 + b.z * 7 + idx * 5));
    const pKey = isOffice
      ? officePaletteKeys[hash % officePaletteKeys.length]
      : resPaletteKeys[hash % resPaletteKeys.length];
    const pal = ARCH_PALETTES[pKey];

    // 1a. 每栋楼底自带石材广场基座 + 人行道台缘
    const plinthW = b.w + 8.6;
    const plinthD = b.d + 8.2;
    pushGeo(plinthGeos, new THREE.BoxGeometry(plinthW, 0.38, plinthD), 0, 0.19, 0, mat4);
    pushGeo(trimGeos, new THREE.BoxGeometry(plinthW + 0.4, 0.22, plinthD + 0.4), 0, 0.11, 0, mat4, pal.trim);

    // 1b. 错层 2 层商业裙楼底座
    const podiumH = Math.min(6.8, Math.max(5.2, b.h * 0.13));
    const podW = b.w + 3.8;
    const podD = b.d + 3.4;
    const podPal: ArchPalette = { ...pal, wall: pal.accent, accent: pal.wall };
    pushSculptedTowerBlock(podW, podiumH, podD, 0, 0.38, 0, mat4, podPal, true, false, false);
    pushGeo(trimGeos, new THREE.BoxGeometry(podW + 1.4, 0.45, podD + 1.4), 0, podiumH + 0.55, 0, mat4, pal.trim);

    const mainH = b.h - podiumH;

    if (b.variant === 'twin-crown') {
      const wingMainW = b.w;
      const wingMainD = b.d * 0.58;
      pushSculptedTowerBlock(wingMainW, mainH, wingMainD, 0, podiumH + 0.38, -b.d * 0.18, mat4, pal, isOffice, true, true);
      const wingCrossW = b.w * 0.48;
      const wingCrossD = b.d * 0.56;
      const secPal: ArchPalette = { ...pal, wall: pal.accent, accent: pal.wall };
      pushSculptedTowerBlock(wingCrossW, mainH * 0.82, wingCrossD, 0, podiumH + 0.38, b.d * 0.28, mat4, secPal, isOffice, true, true);
    } else if (b.variant === 'l-wing') {
      pushSculptedTowerBlock(b.w * 0.72, mainH, b.d * 0.62, -b.w * 0.12, podiumH + 0.38, -b.d * 0.16, mat4, pal, isOffice, true, true);
      const secPal: ArchPalette = { ...pal, wall: pal.accent, accent: pal.wall };
      pushSculptedTowerBlock(b.w * 0.52, mainH * 0.74, b.d * 0.58, b.w * 0.24, podiumH + 0.38, b.d * 0.18, mat4, secPal, isOffice, true, true);
    } else if (b.variant === 'stepped-tower') {
      const lowH = mainH * 0.66;
      const topH = mainH - lowH;
      pushSculptedTowerBlock(b.w, lowH, b.d, 0, podiumH + 0.38, 0, mat4, pal, isOffice, true, false);
      pushSculptedTowerBlock(b.w * 0.72, topH, b.d * 0.86, -b.w * 0.1, podiumH + 0.38 + lowH, 0, mat4, pal, isOffice, true, true);
    } else {
      pushSculptedTowerBlock(b.w, mainH, b.d, 0, podiumH + 0.38, 0, mat4, pal, isOffice, true, true);
    }
  });

  // --- 2. 北岸滨水现代退台商业群 ---
  const shopGlowMat = toonMat({
    color: '#ffe0a2',
    emissive: '#ffb84d',
    emissiveIntensity: 0,
    rim: 0.45,
    roofMask: false,
    snow: false,
  });

  const waterfrontPalettes: ArchPalette[] = [
    ARCH_PALETTES['chinese-slate'],
    ARCH_PALETTES['pearl-azure'],
    ARCH_PALETTES['slate-modern'],
    ARCH_PALETTES['ivory-mint'],
  ];

  const buildWaterfrontComplex = (x: number, z: number, yaw: number, w: number, d: number, tiers: number, wfIdx: number) => {
    const gy = getGroundHeight(x, z);
    posV.set(x, gy, z);
    quat.setFromEuler(new THREE.Euler(0, yaw, 0));
    mat4.compose(posV, quat, scaleOne);

    const pal = waterfrontPalettes[wfIdx % waterfrontPalettes.length];
    pushGeo(plinthGeos, new THREE.BoxGeometry(w + 6.4, 0.38, d + 6.2), 0, 0.19, 0, mat4);
    for (let t = 0; t < tiers; t++) {
      const tw = w - t * 4.2;
      const td = d - t * 2.2;
      const th = 3.9;
      const tz = -t * 1.1;
      const ty = 0.38 + t * th;
      pushSculptedTowerBlock(tw, th, td, 0, ty, tz, mat4, pal, true, false, t === tiers - 1);
      pushGeo(trimGeos, new THREE.BoxGeometry(tw + 1.8, 0.38, td + 1.8), 0, ty + th, tz, mat4, pal.trim);
    }
    const strip = new THREE.Mesh(new RoundedBoxGeometry(w - 0.8, 0.36, 0.38, 1, 0.1), shopGlowMat);
    strip.position.set(x, gy + 3.9, z + d * 0.5 + 0.3);
    strip.rotation.y = yaw;
    group.add(strip);
  };

  WEST_WATERFRONT_SPECS.forEach((wb, idx) => {
    const sz = getBridgeZBounds(wb.x).nShore - 16;
    buildWaterfrontComplex(wb.x, sz, wb.yaw, wb.w, wb.d, wb.tiers, idx);
  });

  PENINSULA_WATERFRONT_SPECS.forEach((pw, idx) => {
    buildWaterfrontComplex(NORTH_PENINSULA_ORIGIN.x + pw.lx, NORTH_PENINSULA_ORIGIN.z + pw.lz, pw.yaw, pw.w, pw.d, pw.tiers, idx + 1);
  });

  // 半岛圆弧玻璃塔楼 (52, -72)
  posV.set(52, getGroundHeight(52, -72), -72);
  quat.identity();
  mat4.compose(posV, quat, scaleOne);
  pushGeo(plinthGeos, new THREE.CylinderGeometry(16.5, 17.0, 0.38, 32), 0, 0.19, 0, mat4);
  const roundGlassGeo = prepGeo(new THREE.CylinderGeometry(12.6, 13.0, 56, 32));
  const rgUv = roundGlassGeo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < rgUv.count; i++) rgUv.setXY(i, rgUv.getX(i) * 2.4, rgUv.getY(i) * 1.6);
  pushGeo(glassGeos, roundGlassGeo, 0, 28.3, 0, mat4, '#6eb0e4');
  for (let f = 1; f <= 16; f++) {
    pushGeo(trimGeos, new THREE.CylinderGeometry(13.45, 13.45, 0.42, 32), 0, f * 3.45, 0, mat4, '#eaf1f8');
  }
  pushGeo(wallGeos, new THREE.CylinderGeometry(13.2, 13.2, 1.4, 32), 0, 56.6, 0, mat4, '#f7f9fc');

  // 合并全部城市建筑（5 次 Draw Call，全数 Layer 1 暖光冷影、零生硬黑边）
  if (plinthGeos.length > 0) {
    const m = new THREE.Mesh(mergeGeometries(plinthGeos, false)!, plinthMat);
    m.receiveShadow = true;
    group.add(m);
  }
  if (wallGeos.length > 0) {
    const m = new THREE.Mesh(mergeGeometries(wallGeos, false)!, wallMat);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  if (glassGeos.length > 0) {
    const m = new THREE.Mesh(mergeGeometries(glassGeos, false)!, glassMat);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  if (accentGeos.length > 0) {
    const m = new THREE.Mesh(mergeGeometries(accentGeos, false)!, accentMat);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  if (trimGeos.length > 0) {
    const m = new THREE.Mesh(mergeGeometries(trimGeos, false)!, trimMat);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }

  // --- 2b. 异步加载 CC0 风格化商业与住宅建筑 ---
  for (const cp of CC0_CITY_PLACEMENTS) {
    const gy = getGroundHeight(cp.x, cp.z);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(cp.plinthW, 0.38, cp.plinthD), plinthMat);
    pad.position.set(cp.x, gy + 0.19, cp.z);
    pad.rotation.y = cp.rotY;
    pad.receiveShadow = true;
    pad.layers.set(1);
    group.add(pad);

    void loadCC0GlbTemplate(cp.asset, { warmTint: cp.tint }).then((tpl) => {
      if (!tpl) return;
      const inst = tpl.clone();
      inst.position.set(cp.x, gy + 0.38, cp.z);
      inst.rotation.y = cp.rotY;
      inst.scale.setScalar(cp.scale);
      group.add(inst);
    });
  }

  // --- 3. 放大并精修北侧后排「濮阳市政服务中心」容器 (-42, 1.3, -196) ---
  const adminContainer = new THREE.Group();
  adminContainer.position.copy(ADMIN_CENTER_ORIGIN);
  adminContainer.scale.setScalar(1.28);
  group.add(adminContainer);

  const adminFallback = new THREE.Group();
  adminContainer.add(adminFallback);
  const fbWhite = toonMat({ color: '#f6f2e8', rim: 0.72, roofMask: false });
  const fbGlass = toonMat({
    color: '#88bde4',
    map: archGlass.map,
    emissive: '#ffd286',
    emissiveMap: archGlass.emissiveMap,
    emissiveIntensity: 0,
    roughness: 0.14,
    metalness: 0.28,
    envMapIntensity: 1.55,
    rim: 0.35,
    roofMask: true,
    snow: false,
  });

  const fbRotunda = new THREE.Mesh(new THREE.CylinderGeometry(15.6, 15.8, 13.2, 36), fbGlass);
  fbRotunda.position.set(-26, 6.6, 12);
  fbRotunda.castShadow = true;
  adminFallback.add(fbRotunda);
  for (let f = 0; f < 4; f++) {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(17.5 - f * 0.2, 17.5, 1.0, 36), fbWhite);
    s.position.set(-26, 3.0 + f * 3.35, 12);
    adminFallback.add(s);
  }
  const fbSail = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 12.6, 58, 28), fbGlass);
  fbSail.position.set(14, 39, -6);
  fbSail.castShadow = true;
  adminFallback.add(fbSail);
  const fbAnnex = new THREE.Mesh(new RoundedBoxGeometry(17.2, 44, 15.6, 2, 0.6), fbGlass);
  fbAnnex.position.set(36, 22, -8);
  fbAnnex.castShadow = true;
  adminFallback.add(fbAnnex);

  let adminNightMats: THREE.MeshStandardMaterial[] = [];
  loadZeldaAsset('admin_center', adminContainer, adminFallback, {
    onLoaded(_root, mats) {
      adminNightMats = mats;
    },
  });

  const signTex = createChineseSignTexture({
    text: '濮阳市政服务中心',
    width: 1280,
    height: 220,
    color: '#d42a2a',
    strokeColor: '#fff8ec',
    glowColor: '#ff524a',
    fontSize: 106,
    letterSpacing: 16,
  });
  const signMat = toonMat({
    color: '#ffffff',
    map: signTex,
    emissive: '#ff423c',
    emissiveMap: signTex,
    emissiveIntensity: 0,
    transparent: true,
    side: THREE.DoubleSide,
    rim: 0.2,
    roofMask: false,
    snow: false,
  });
  signMat.alphaTest = 0.08;
  const signGeo = new THREE.CylinderGeometry(17.95, 17.95, 2.5, 32, 1, true, -Math.PI * 0.42, Math.PI * 0.68);
  const signMesh = new THREE.Mesh(signGeo, signMat);
  signMesh.position.set(-26, 14.3, 12);
  adminContainer.add(signMesh);

  // --- 4. 4 座零断层连续白色石拱桥（22m 缓坡引桥两端完全齐平地面道路 + 连续曲带双黄线路面）---
  const bridgeStoneMat = toonMat({
    color: '#f3ede0',
    bumpMap: wallBump,
    bumpScale: 0.035,
    roughness: 0.84,
    metalness: 0.02,
    rim: 0.52,
    roofMask: false,
  });
  const bridgeRoadMaps = createStylizedRoadMaps(1, 1);
  const bridgeRoadMat = toonMat({
    color: '#ffffff',
    map: bridgeRoadMaps.map,
    normalMap: bridgeRoadMaps.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: bridgeRoadMaps.roughnessMap,
    roughness: 0.90,
    metalness: 0.04,
    rim: 0.08,
    roofMask: false,
  });
  bridgeRoadMat.polygonOffset = true;
  bridgeRoadMat.polygonOffsetFactor = -2;
  bridgeRoadMat.polygonOffsetUnits = -2;

  const bridgeGlowMat = toonMat({
    color: '#ffe09c',
    emissive: '#ffbe55',
    emissiveIntensity: 0,
    rim: 0.4,
    roofMask: false,
    snow: false,
  });

  const postPositions: Array<{ x: number; y: number; z: number }> = [];
  for (const bx of BRIDGE_XS) {
    const { zMin, zMax, nShore, sShore } = getBridgeZBounds(bx);
    const waterSpan = sShore - nShore;
    const waterCenterZ = (nShore + sShore) * 0.5;

    // 用 Shape 在 Z-Y 平面勾勒含 22m 引桥的桥体侧剖面，仅在水域段挖 5 个拱洞，关闭 bevel 杜绝桥头台阶！
    const shape = new THREE.Shape();
    const steps = 44;
    shape.moveTo(zMin, -2.2);
    for (let i = 0; i <= steps; i++) {
      const z = THREE.MathUtils.lerp(zMin, zMax, i / steps);
      shape.lineTo(z, getBridgeDeckY(bx, z) - 0.14);
    }
    shape.lineTo(zMax, -2.2);

    const holeSpecs = [
      { u0: -0.45, u1: -0.35, h: 2.2 },
      { u0: -0.30, u1: -0.175, h: 3.3 },
      { u0: -0.13, u1: 0.13, h: 4.7 },
      { u0: 0.175, u1: 0.30, h: 3.3 },
      { u0: 0.35, u1: 0.45, h: 2.2 },
    ];
    for (let hi = holeSpecs.length - 1; hi >= 0; hi--) {
      const hs = holeSpecs[hi];
      const z0 = waterCenterZ + hs.u0 * waterSpan;
      const z1 = waterCenterZ + hs.u1 * waterSpan;
      shape.lineTo(z1, -2.2);
      const archSegs = 14;
      for (let ai = 0; ai <= archSegs; ai++) {
        const t = ai / archSegs;
        const z = THREE.MathUtils.lerp(z1, z0, t);
        const y = Math.sin(t * Math.PI) * hs.h;
        shape.lineTo(z, Math.max(-2.2, y));
      }
      shape.lineTo(z0, -2.2);
    }
    shape.closePath();

    const cleanGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 11.4,
      bevelEnabled: false,
    });
    const cPos = cleanGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < cPos.count; i++) {
      const sZ = cPos.getX(i);
      const sY = cPos.getY(i);
      const sExt = cPos.getZ(i);
      cPos.setXYZ(i, bx - 5.7 + sExt, sY, sZ);
    }
    cleanGeo.computeVertexNormals();
    const bridgeMesh = new THREE.Mesh(cleanGeo, bridgeStoneMat);
    bridgeMesh.castShadow = true;
    bridgeMesh.receiveShadow = true;
    group.add(bridgeMesh);

    // 整条连续光滑拱桥路面（宽 10.6m 与南北公路严丝合缝，双黄线贯通）
    const roadRibbon = new THREE.Mesh(
      createContinuousBridgeRoadGeometry(bx, 10.6, zMin, zMax, 42),
      bridgeRoadMat
    );
    roadRibbon.receiveShadow = true;
    group.add(roadRibbon);

    // 桥侧外沿暖金灯带 & 栏杆立柱（仅在左右外侧 ±5.45m，桥头绝无阻挡）
    const glowSegs = 28;
    const totalLen = zMax - zMin;
    const segLen = totalLen / glowSegs;
    for (let i = 0; i < glowSegs; i++) {
      const zc = zMin + (i + 0.5) * segLen;
      const dy0 = getBridgeDeckY(bx, zc - segLen * 0.5);
      const dy1 = getBridgeDeckY(bx, zc + segLen * 0.5);
      const dy = (dy0 + dy1) * 0.5;
      const slope = Math.atan2(dy1 - dy0, segLen);
      for (const sideX of [-5.78, 5.78]) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, segLen + 0.18), bridgeGlowMat);
        strip.position.set(bx + sideX, dy - 0.38, zc);
        strip.rotation.x = -slope;
        group.add(strip);
      }
    }

    for (let z = zMin + 4; z <= zMax - 4; z += 5.0) {
      const dy = getBridgeDeckY(bx, z);
      postPositions.push({ x: bx - 5.45, y: dy + 0.42, z });
      postPositions.push({ x: bx + 5.45, y: dy + 0.42, z });
    }
  }

  // 桥面粗短圆角栏杆立柱 InstancedMesh
  const postGeo = new RoundedBoxGeometry(0.34, 0.88, 0.34, 1, 0.08);
  const postInst = new THREE.InstancedMesh(postGeo, bridgeStoneMat, Math.max(1, postPositions.length));
  const pDummy = new THREE.Object3D();
  postPositions.forEach((p, idx) => {
    pDummy.position.set(p.x, p.y, p.z);
    pDummy.updateMatrix();
    postInst.setMatrixAt(idx, pDummy.matrix);
  });
  postInst.castShadow = true;
  group.add(postInst);

  // --- 5. 红顶双重檐亭 (71, 61.5) ---
  const redWoodMat = toonMat({ color: '#b8452f', roughness: 0.68, rim: 0.55, roofMask: false });
  const redTileMat = toonMat({ color: '#d04632', roughness: 0.52, metalness: 0.05, envMapIntensity: 0.9, rim: 0.6, roofMask: false });
  const goldMat = toonMat({ color: '#efc048', roughness: 0.26, metalness: 0.72, envMapIntensity: 1.25, rim: 0.7, roofMask: false });
  const stoneBaseMat = toonMat({ color: '#ebe3d3', bumpMap: wallBump, bumpScale: 0.03, roughness: 0.86, rim: 0.45, roofMask: false });

  const pavGroup = new THREE.Group();
  pavGroup.position.set(PAVILION_POS.x, getGroundHeight(PAVILION_POS.x, PAVILION_POS.z), PAVILION_POS.z);
  const pavBase = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.9, 0.52, 6), stoneBaseMat);
  pavBase.position.y = 0.26;
  pavBase.receiveShadow = true;
  pavGroup.add(pavBase);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.85, 8), redWoodMat);
    col.position.set(Math.cos(a) * 2.55, 1.82, Math.sin(a) * 2.55);
    col.castShadow = true;
    pavGroup.add(col);
  }
  const pavBody = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 1.75, 6), stoneBaseMat);
  pavBody.position.y = 1.32;
  pavBody.castShadow = true;
  pavGroup.add(pavBody);

  const makeEavesRoof = (radius: number, height: number, yPos: number) => {
    const rg = new THREE.Group();
    rg.position.y = yPos;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 6), redTileMat);
    cone.castShadow = true;
    rg.add(cone);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 4), redTileMat);
      tip.position.set(Math.cos(a) * (radius * 0.92), -height * 0.36, Math.sin(a) * (radius * 0.92));
      tip.rotation.order = 'YXZ';
      tip.rotation.y = -a + Math.PI * 0.5;
      tip.rotation.x = Math.PI * 0.36;
      rg.add(tip);
    }
    return rg;
  };
  pavGroup.add(makeEavesRoof(4.0, 1.2, 3.55));
  pavGroup.add(makeEavesRoof(2.55, 1.1, 4.48));
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), goldMat);
  finial.position.y = 5.15;
  pavGroup.add(finial);
  group.add(pavGroup);

  // --- 6. 游船码头 (78, 0.72, 49.5) + 4 艘停靠黄顶游船（温润木板 PBR 法线质感）---
  const dockWoodMaps = createStylizedWoodDockMaps(2, 5);
  const dockWoodMat = toonMat({
    color: '#ffffff',
    map: dockWoodMaps.map,
    normalMap: dockWoodMaps.normalMap,
    normalScale: new THREE.Vector2(1.05, 1.05),
    roughnessMap: dockWoodMaps.roughnessMap,
    roughness: 0.86,
    metalness: 0.03,
    rim: 0.45,
    roofMask: false,
  });
  const dockLampMat = toonMat({
    color: '#fff2cf',
    emissive: '#ffbe5c',
    emissiveIntensity: 0,
    rim: 0.4,
    roofMask: false,
    snow: false,
  });

  const dockGroup = new THREE.Group();
  dockGroup.position.copy(DOCK_POS);
  dockGroup.rotation.y = DOCK_ROT_Y;

  const approach = new THREE.Mesh(new RoundedBoxGeometry(4.4, 0.38, 13.5, 1, 0.1), dockWoodMat);
  approach.position.set(0, 0, 4.5);
  approach.castShadow = true;
  approach.receiveShadow = true;

  const pierMain = new THREE.Mesh(new RoundedBoxGeometry(26, 0.44, 4.4, 1, 0.1), dockWoodMat);
  pierMain.position.set(0, 0, -4.2);
  pierMain.castShadow = true;
  pierMain.receiveShadow = true;
  dockGroup.add(approach, pierMain);

  for (const ax of [-2.05, 2.05]) {
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 3.6, 8), redWoodMat);
    pil.position.set(ax, 1.85, 8.8);
    pil.castShadow = true;
    dockGroup.add(pil);
  }
  const archBeam = new THREE.Mesh(new RoundedBoxGeometry(5.2, 0.38, 0.5, 1, 0.08), redWoodMat);
  archBeam.position.set(0, 3.45, 8.8);
  const archRoof = new THREE.Mesh(new RoundedBoxGeometry(5.8, 0.3, 1.2, 1, 0.08), redTileMat);
  archRoof.position.set(0, 3.85, 8.8);
  dockGroup.add(archBeam, archRoof);

  for (const px of [-11.5, -4, 4, 11.5]) {
    const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 2.3, 8), dockWoodMat);
    pile.position.set(px, 0.3, -6.2);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 10), dockLampMat);
    bulb.position.set(px, 1.5, -6.2);
    dockGroup.add(pile, bulb);
  }

  const mooredBoatLightMat = toonMat({
    color: '#ffe8b8',
    emissive: '#ffc46b',
    emissiveIntensity: 0,
    rim: 0.4,
    roofMask: false,
    snow: false,
  });
  for (let b = 0; b < 4; b++) {
    const moored = createBoatMesh('#f0c04a', mooredBoatLightMat);
    moored.scale.setScalar(0.95);
    moored.position.set(-9.5 + b * 6.4, -0.5, -8.5);
    moored.rotation.y = Math.PI * 0.5;
    dockGroup.add(moored);
  }
  group.add(dockGroup);

  // --- 6b. 生态湖心岛登岛码头 + 烟花观景石台 ---
  const islandDock = new THREE.Group();
  islandDock.position.set(247.5, 0.72, -36);
  const islandDeck = new THREE.Mesh(new RoundedBoxGeometry(15.0, 0.44, 4.6, 1, 0.12), dockWoodMat);
  islandDeck.castShadow = true;
  islandDeck.receiveShadow = true;
  islandDock.add(islandDeck);
  for (const ix of [-6.4, 1.5]) {
    for (const iz of [-2.0, 2.0]) {
      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 2.1, 8), dockWoodMat);
      pil.position.set(ix, 0.35, iz);
      islandDock.add(pil);
      if (ix < 0) {
        const lBulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), dockLampMat);
        lBulb.position.set(ix, 1.52, iz);
        islandDock.add(lBulb);
      }
    }
  }
  group.add(islandDock);

  const islandPlaza = new THREE.Group();
  const islandPlazaY = getGroundHeight(274, -44);
  islandPlaza.position.set(274, islandPlazaY, -44);
  const islandStage = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 8.0, 0.36, 32), stoneBaseMat);
  islandStage.position.y = 0.18;
  islandStage.receiveShadow = true;
  islandPlaza.add(islandStage);

  const stageRing = new THREE.Mesh(new THREE.TorusGeometry(7.2, 0.14, 8, 36), stoneBaseMat);
  stageRing.rotation.x = Math.PI * 0.5;
  stageRing.position.y = 0.36;
  islandPlaza.add(stageRing);

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const lx = Math.cos(a) * 6.5;
    const lz = Math.sin(a) * 6.5;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.45, 6), stoneBaseMat);
    post.position.set(lx, 0.9, lz);
    const lan = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 10), dockLampMat);
    lan.position.set(lx, 1.75, lz);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.34, 6), redTileMat);
    cap.position.set(lx, 2.08, lz);
    islandPlaza.add(post, lan, cap);
  }

  const launcherGroup = new THREE.Group();
  launcherGroup.position.set(0, 0.36, 0);
  const lBox = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.72, 1.5, 2, 0.1), redWoodMat);
  lBox.position.y = 0.36;
  lBox.castShadow = true;
  launcherGroup.add(lBox);
  for (const ox of [-0.36, 0.36]) {
    for (const oz of [-0.36, 0.36]) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.85, 8), goldMat);
      tube.position.set(ox, 0.82, oz);
      launcherGroup.add(tube);
    }
  }
  islandPlaza.add(launcherGroup);
  group.add(islandPlaza);

  // --- 7. 路灯（桥面路灯放在外侧护栏柱上）---
  const lampSpecs: Array<{ x: number; y: number; z: number; h: number; pool: number }> = [];
  for (let x = -250; x <= 340; x += 26) {
    lampSpecs.push({ x, y: getGroundHeight(x, 95.5), z: 95.5, h: 7.4, pool: 30 });
    lampSpecs.push({ x, y: getGroundHeight(x, 110.0), z: 110.0, h: 7.8, pool: 36 });
    lampSpecs.push({ x, y: getGroundHeight(x, 124.5), z: 124.5, h: 7.4, pool: 30 });
    const bounds = getBridgeZBounds(x);
    lampSpecs.push({ x, y: getGroundHeight(x, bounds.sShore + 3.2), z: bounds.sShore + 3.2, h: 4.8, pool: 18 });
    lampSpecs.push({ x, y: getGroundHeight(x, bounds.nShore - 3.6), z: bounds.nShore - 3.6, h: 5.0, pool: 22 });
    lampSpecs.push({ x, y: getGroundHeight(x, -143.0), z: -143.0, h: 7.2, pool: 28 });
  }
  for (const bx of BRIDGE_XS) {
    for (const bz of [-36, -12, 12, 36]) {
      const dy = getBridgeDeckY(bx, bz);
      lampSpecs.push({ x: bx - 5.45, y: dy + 0.4, z: bz, h: 5.6, pool: 16 });
      lampSpecs.push({ x: bx + 5.45, y: dy + 0.4, z: bz, h: 5.6, pool: 16 });
    }
  }

  const poleMat = toonMat({ color: '#cfd8e2', roughness: 0.34, metalness: 0.55, envMapIntensity: 1.05, rim: 0.45, roofMask: false });
  const bulbMat = toonMat({ color: '#fff3d2', emissive: '#ffca6e', emissiveIntensity: 0, rim: 0.2, roofMask: false, snow: false });
  const poleInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.14, 1, 8), poleMat, lampSpecs.length);
  const bulbInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.28, 10, 10), bulbMat, lampSpecs.length);

  const poolTex = createLampPoolTexture();
  const poolGeo = new THREE.PlaneGeometry(1, 1);
  poolGeo.rotateX(-Math.PI / 2);
  const poolMat = new THREE.MeshBasicMaterial({
    map: poolTex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const poolInst = new THREE.InstancedMesh(poolGeo, poolMat, lampSpecs.length);
  poolInst.visible = false;

  lampSpecs.forEach((ls, idx) => {
    pDummy.position.set(ls.x, ls.y + ls.h * 0.5, ls.z);
    pDummy.rotation.set(0, 0, 0);
    pDummy.scale.set(1, ls.h, 1);
    pDummy.updateMatrix();
    poleInst.setMatrixAt(idx, pDummy.matrix);

    pDummy.position.set(ls.x, ls.y + ls.h + 0.14, ls.z);
    pDummy.scale.setScalar(1);
    pDummy.updateMatrix();
    bulbInst.setMatrixAt(idx, pDummy.matrix);

    pDummy.position.set(ls.x, ls.y + 0.18, ls.z);
    pDummy.scale.set(ls.pool, 1, ls.pool);
    pDummy.updateMatrix();
    poolInst.setMatrixAt(idx, pDummy.matrix);
  });
  poleInst.instanceMatrix.needsUpdate = true;
  bulbInst.instanceMatrix.needsUpdate = true;
  poolInst.instanceMatrix.needsUpdate = true;
  group.add(poleInst, bulbInst, poolInst);

  const keyPointLights: THREE.PointLight[] = [];
  const lightConfigs: Array<[number, number, number, string, number, number]> = [
    [ADMIN_CENTER_ORIGIN.x - 26, LAND_Y + 18, ADMIN_CENTER_ORIGIN.z + 32, '#ffe0a8', 75, 55],
    [ADMIN_CENTER_ORIGIN.x + 14, LAND_Y + 32, ADMIN_CENTER_ORIGIN.z + 18, '#dcecff', 95, 65],
    [152, 6, 34, '#ffca78', 75, 45],
    [DOCK_POS.x, 5, DOCK_POS.z, '#ffc472', 55, 42],
    [-70, 9, 0, '#ffd488', 65, 45],
    [32, 9, 0, '#ffd488', 65, 45],
  ];
  const targetIntensities = lightConfigs.map((c) => c[5]);
  for (const [lx, ly, lz, lcol, ldist] of lightConfigs) {
    const pl = new THREE.PointLight(lcol, 0, ldist, 1.5);
    pl.position.set(lx, ly, lz);
    group.add(pl);
    keyPointLights.push(pl);
  }

  // 全套建筑、桥梁、广场、亭台、路灯置入 Layer 1，彻底去除黑死边
  group.traverse((obj) => {
    obj.layers.set(1);
  });

  return {
    group,
    setNightFactor(night: number) {
      const glow = THREE.MathUtils.smoothstep(night, 0.16, 0.92);
      glassMat.emissiveIntensity = glow * 1.15;
      shopGlowMat.emissiveIntensity = glow * 1.4;
      signMat.emissiveIntensity = glow * 1.5;
      bridgeGlowMat.emissiveIntensity = glow * 2.0;
      dockLampMat.emissiveIntensity = glow * 2.2;
      mooredBoatLightMat.emissiveIntensity = glow * 1.6;
      bulbMat.emissiveIntensity = glow * 2.4;
      poolMat.opacity = glow * 0.9;
      poolInst.visible = glow > 0.01;

      for (const m of adminNightMats) {
        m.emissiveIntensity = glow * 1.0;
      }
      for (let i = 0; i < keyPointLights.length; i++) {
        keyPointLights[i].intensity = glow * targetIntensities[i];
      }
    },
  };
}
