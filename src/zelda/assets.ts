import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { toonMat } from './toon';

const gltfLoader = new GLTFLoader();
const texLoader = new THREE.TextureLoader();

let cachedWinTextures: { map: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture } | null = null;

/**
 * 手绘风格 16x16 大开间窗户贴图（1024x1024）：
 * - 白天：圆角天青渐变玻璃 + 一道斜高光 + 奶油窗框
 * - 夜晚：按 2~4 窗连片随机点亮 ~38%，暖杏/琥珀渐变（杜绝碎点）
 */
export function getHandDrawnWindowTextures(): {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
} {
  if (cachedWinTextures) return cachedWinTextures;

  const size = 1024;
  const cols = 16;
  const rows = 16;
  const cell = size / cols;

  const cMap = document.createElement('canvas');
  cMap.width = size;
  cMap.height = size;
  const ctx = cMap.getContext('2d')!;

  const cEmit = document.createElement('canvas');
  cEmit.width = size;
  cEmit.height = size;
  const eCtx = cEmit.getContext('2d')!;

  ctx.fillStyle = '#e8dfd0';
  ctx.fillRect(0, 0, size, size);
  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, size, size);

  const drawRoundRect = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  };

  for (let r = 0; r < rows; r++) {
    // 确定哪些窗户属于连片亮灯开间（2~4 窗连片，约 38% 亮灯率）
    const litCols = new Uint8Array(cols);
    let colCursor = 0;
    while (colCursor < cols) {
      const span = 2 + ((r * 5 + colCursor * 3) % 3);
      const h = Math.sin((r + 1.3) * 23.7 + (colCursor + 0.7) * 61.9) * 43758.5453;
      const frac = h - Math.floor(h);
      if (frac > 0.60) {
        const end = Math.min(cols, colCursor + span);
        for (let k = colCursor; k < end; k++) {
          litCols[k] = frac > 0.80 ? 2 : 1;
        }
      }
      colCursor += span + 1;
    }

    for (let c = 0; c < cols; c++) {
      const wx = c * cell + 8;
      const wy = r * cell + 9;
      const ww = cell - 16;
      const wh = cell - 18;

      // 奶油窗框暗影边
      drawRoundRect(ctx, wx - 2, wy - 2, ww + 4, wh + 4, 8);
      ctx.fillStyle = '#b4aa9a';
      ctx.fill();

      // 天青渐变手绘玻璃
      drawRoundRect(ctx, wx, wy, ww, wh, 6);
      const grad = ctx.createLinearGradient(wx, wy, wx, wy + wh);
      grad.addColorStop(0, '#58a4d4');
      grad.addColorStop(0.55, '#3b7da8');
      grad.addColorStop(1, '#2a5a7c');
      ctx.fillStyle = grad;
      ctx.fill();

      // 一道清爽斜高光
      ctx.save();
      ctx.clip();
      ctx.fillStyle = 'rgba(220, 246, 255, 0.34)';
      ctx.beginPath();
      ctx.moveTo(wx + ww * 0.15, wy);
      ctx.lineTo(wx + ww * 0.42, wy);
      ctx.lineTo(wx + ww * 0.12, wy + wh);
      ctx.lineTo(wx - ww * 0.15, wy + wh);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 中间细横梃
      ctx.fillStyle = '#dcd4c4';
      ctx.fillRect(wx + 1, wy + wh * 0.48, ww - 2, 3);

      // 夜景暖杏/琥珀渐变窗光
      if (litCols[c] > 0) {
        drawRoundRect(eCtx, wx + 2, wy + 2, ww - 4, wh - 4, 5);
        const eg = eCtx.createLinearGradient(wx, wy, wx, wy + wh);
        if (litCols[c] === 2) {
          eg.addColorStop(0, '#ffe4a8');
          eg.addColorStop(0.6, '#f2b862');
          eg.addColorStop(1, '#9c662e');
        } else {
          eg.addColorStop(0, '#ffd48c');
          eg.addColorStop(0.6, '#df9c4e');
          eg.addColorStop(1, '#7c4e24');
        }
        eCtx.fillStyle = eg;
        eCtx.fill();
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

  cachedWinTextures = { map, emissiveMap };
  return cachedWinTextures;
}

export interface ZeldaAssetLoadOptions {
  rotY?: number;
  onLoaded?: (root: THREE.Object3D, nightMats: THREE.MeshStandardMaterial[]) => void;
}

/**
 * 加载 Blender 4.3.2 导出的塞尔达风格 GLB + AO 贴图（public/models/zelda/<name>.glb & _ao.png）
 * 按材质名映射为柔光 PBR 材质，成功后自动隐藏兜底网格
 */
export function loadZeldaAsset(
  name: 'admin_center' | 'dragon_raft_head',
  container: THREE.Group,
  fallbackGroup: THREE.Object3D,
  options: ZeldaAssetLoadOptions = {}
): void {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const glbUrl = `${base}models/zelda/${name}.glb`;
  const aoUrl = `${base}models/zelda/${name}_ao.png`;

  const aoPromise = new Promise<THREE.Texture | null>((resolve) => {
    texLoader.load(
      aoUrl,
      (tex) => {
        tex.colorSpace = THREE.NoColorSpace;
        tex.channel = 1;
        tex.flipY = false;
        tex.needsUpdate = true;
        resolve(tex);
      },
      undefined,
      () => resolve(null)
    );
  });

  Promise.all([gltfLoader.loadAsync(glbUrl), aoPromise])
    .then(([gltf, aoTex]) => {
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const center = new THREE.Vector3();
      box.getCenter(center);

      const wrapper = new THREE.Group();
      wrapper.add(model);

      if (name === 'admin_center') {
        model.position.set(0, -box.min.y, 0);
      } else {
        model.position.set(-center.x, -box.min.y, -center.z);
      }
      if (options.rotY) wrapper.rotation.y = options.rotY;

      const winTex = getHandDrawnWindowTextures();
      const nightMats: THREE.MeshStandardMaterial[] = [];

      wrapper.traverse((child) => {
        if (name === 'admin_center') {
          child.layers.set(1);
        }
        if (!(child instanceof THREE.Mesh)) return;
        child.castShadow = true;
        child.receiveShadow = true;

        const srcMats = Array.isArray(child.material) ? child.material : [child.material];
        const nextMats = srcMats.map((src) => {
          const mName = (src?.name ?? '').toLowerCase();
          const baseColor =
            src instanceof THREE.MeshStandardMaterial || src instanceof THREE.MeshBasicMaterial
              ? src.color.clone()
              : new THREE.Color('#f1ebdc');

          if (mName.includes('glass')) {
            const m = toonMat({
              color: '#ffffff',
              map: winTex.map,
              emissive: '#ffd288',
              emissiveMap: winTex.emissiveMap,
              emissiveIntensity: 0,
              aoMap: aoTex,
              aoMapIntensity: 0.72,
              rim: 0.85,
              roofMask: true,
              warmCool: true,
            });
            nightMats.push(m);
            return m;
          }

          if (mName.includes('eyedark')) {
            return toonMat({
              color: '#181412',
              aoMap: aoTex,
              rim: 0.0,
              roofMask: false,
              warmCool: false,
            });
          }

          const isDragonPart = name === 'dragon_raft_head';
          const shouldGlow =
            isDragonPart &&
            (mName.includes('gold') ||
              mName.includes('red') ||
              mName.includes('jade') ||
              mName.includes('lantern') ||
              mName.includes('pearl'));

          const glowCol = mName.includes('pearl')
            ? '#70d0ff'
            : mName.includes('red')
              ? '#ff6038'
              : mName.includes('jade')
                ? '#3cd070'
                : '#ffbe48';

          const m = toonMat({
            color: baseColor,
            aoMap: aoTex,
            aoMapIntensity: 0.78,
            emissive: shouldGlow ? glowCol : '#000000',
            emissiveIntensity: 0,
            rim: isDragonPart ? 1.1 : 0.72,
            roofMask: !isDragonPart,
            warmCool: true,
          });
          if (shouldGlow) nightMats.push(m);
          return m;
        });

        child.material = Array.isArray(child.material) ? nextMats : nextMats[0];
      });

      fallbackGroup.visible = false;
      container.add(wrapper);
      options.onLoaded?.(wrapper, nightMats);
    })
    .catch((err) => {
      console.warn(`[ZeldaAssets] Fallback active for ${name}:`, err);
    });
}

const cc0Cache = new Map<string, Promise<THREE.Group | null>>();

export interface CC0AssetOptions {
  warmTint?: THREE.ColorRepresentation;
}

/**
 * 加载 public/assets/ 下的 CC0 .glb 模型，自动居中落地、赋暖光冷影配色并放入 Layer 1
 */
export function loadCC0GlbTemplate(
  relativeAssetPath: string,
  options: CC0AssetOptions = {}
): Promise<THREE.Group | null> {
  const cacheKey = `${relativeAssetPath}|${options.warmTint ? String(options.warmTint) : 'default'}`;
  const existing = cc0Cache.get(cacheKey);
  if (existing) return existing;

  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const url = `${base}assets/${relativeAssetPath.replace(/^\/+/, '')}`;
  const warmCol = options.warmTint ? new THREE.Color(options.warmTint) : new THREE.Color('#f4e8d2');

  const promise = gltfLoader
    .loadAsync(url)
    .then((gltf) => {
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const center = new THREE.Vector3();
      box.getCenter(center);

      const wrapper = new THREE.Group();
      model.position.set(-center.x, -box.min.y, -center.z);
      wrapper.add(model);

      wrapper.traverse((child) => {
        child.layers.set(1);
        if (!(child instanceof THREE.Mesh)) return;
        child.castShadow = true;
        child.receiveShadow = true;

        const srcMats = Array.isArray(child.material) ? child.material : [child.material];
        const nextMats = srcMats.map((src) => {
          const std = src as THREE.MeshStandardMaterial | THREE.MeshBasicMaterial | undefined;
          const mName = (src?.name ?? '').toLowerCase();
          const color = std?.color ? std.color.clone() : new THREE.Color('#efe4cf');
          if (relativeAssetPath.startsWith('city/')) {
            const isGlass = mName.includes('glass') || mName.includes('window');
            // 保持高明度轻盈外墙与清透天空蓝玻璃，避免过度变暗
            color.lerp(isGlass ? new THREE.Color('#7ab0db') : warmCol, isGlass ? 0.32 : 0.38);
          }
          const map = std && 'map' in std ? std.map ?? null : null;
          const vCol = Boolean(child.geometry.attributes.color);
          return toonMat({
            color,
            map,
            vertexColors: vCol,
            rim: 0.45,
            roofMask: false,
            snow: true,
            warmCool: true,
          });
        });
        child.material = Array.isArray(child.material) ? nextMats : nextMats[0];
      });

      return wrapper;
    })
    .catch((err) => {
      console.warn(`[CC0Assets] Failed to load ${relativeAssetPath}:`, err);
      return null;
    });

  cc0Cache.set(cacheKey, promise);
  return promise;
}
