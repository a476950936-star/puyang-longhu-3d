import * as THREE from 'three';
import { WATER_LEVEL, northShoreZ, southShoreZ } from './layout';
import { getGroundHeight } from './terrain';
import { toonMat } from './toon';
import type { TimeOfDayState } from './sky';
import type { SeasonState } from './season';

export interface SeasonalEffectsHandle {
  readonly group: THREE.Group;
  readonly aoSkipObjects: THREE.Object3D[];
  update: (elapsed: number, dt: number, tod: TimeOfDayState, season?: SeasonState) => void;
}

interface DriftParticle {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseZ: number;
  fallSpeed: number;
  swaySpeed: number;
  swayAmp: number;
  phase: number;
  scale: number;
}

function createFireflyTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 32;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(16, 16, 1, 16, 16, 16);
  g.addColorStop(0, 'rgba(255, 255, 210, 1)');
  g.addColorStop(0.35, 'rgba(210, 255, 110, 0.72)');
  g.addColorStop(1, 'rgba(160, 240, 80, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 32, 32);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/**
 * 龙湖四季限定小彩蛋：
 * - 春：树梢飘落淡粉樱花/桃花瓣（260 片）
 * - 夏：夏夜草坪与岸畔萤火虫（180 只）
 * - 秋：随风飘旋的金红落叶（240 片）
 * - 冬：6 个系彩巾戴保暖绒帽的萌态小雪人（严禁绿帽子）
 */
export function createSeasonalEffects(): SeasonalEffectsHandle {
  const group = new THREE.Group();
  const dummy = new THREE.Object3D();

  // --- 1. 春日飘落花瓣 (260) ---
  const PETAL_COUNT = 260;
  const petalGeo = new THREE.PlaneGeometry(0.24, 0.16);
  const petalMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const petalInst = new THREE.InstancedMesh(petalGeo, petalMat, PETAL_COUNT);
  petalInst.frustumCulled = false;
  const petalColors = ['#ffc4d8', '#ffd9e6', '#ffadc8', '#fff0f5'];
  const pCol = new THREE.Color();
  const petals: DriftParticle[] = [];

  for (let i = 0; i < PETAL_COUNT; i++) {
    const isIsland = i > 215;
    const bx = isIsland ? 285 + Math.sin(i * 2.1) * 32 : -220 + ((i * 23.7) % 520);
    const bz = isIsland
      ? -46 + Math.cos(i * 1.9) * 16
      : i % 2 === 0
        ? southShoreZ(bx) + 6 + (i % 19)
        : northShoreZ(bx) - 6 - (i % 17);
    const y = 1.6 + ((i * 3.7) % 13);
    petals.push({
      x: bx,
      y,
      z: bz,
      baseX: bx,
      baseZ: bz,
      fallSpeed: 0.85 + (i % 5) * 0.16,
      swaySpeed: 1.2 + (i % 4) * 0.35,
      swayAmp: 1.4 + (i % 3) * 0.55,
      phase: i * 0.61,
      scale: 0.8 + (i % 4) * 0.18,
    });
    pCol.set(petalColors[i % petalColors.length]);
    petalInst.setColorAt(i, pCol);
  }
  if (petalInst.instanceColor) petalInst.instanceColor.needsUpdate = true;
  petalInst.visible = false;
  group.add(petalInst);

  // --- 2. 夏夜萤火虫 (180) ---
  const FIREFLY_COUNT = 180;
  const ffGeo = new THREE.BufferGeometry();
  const ffPositions = new Float32Array(FIREFLY_COUNT * 3);
  const ffOrigins: Array<{ x: number; y: number; z: number; phase: number; speed: number }> = [];
  for (let i = 0; i < FIREFLY_COUNT; i++) {
    const isIsland = i >= 150;
    const x = isIsland ? 285 + Math.sin(i * 1.7) * 28 : -210 + ((i * 19.3) % 490);
    const z = isIsland
      ? -46 + Math.cos(i * 2.3) * 14
      : southShoreZ(x) + 2.5 + ((i * 7.1) % 16);
    const baseY = getGroundHeight(x, z) + 0.55 + (i % 5) * 0.42;
    ffOrigins.push({ x, y: baseY, z, phase: i * 0.93, speed: 0.9 + (i % 4) * 0.25 });
    ffPositions[i * 3] = x;
    ffPositions[i * 3 + 1] = baseY;
    ffPositions[i * 3 + 2] = z;
  }
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPositions, 3));
  const ffMat = new THREE.PointsMaterial({
    size: 1.1,
    map: createFireflyTexture(),
    color: '#dfff7e',
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const fireflyPoints = new THREE.Points(ffGeo, ffMat);
  fireflyPoints.frustumCulled = false;
  fireflyPoints.visible = false;
  group.add(fireflyPoints);

  // --- 3. 秋日飘旋落叶 (240) ---
  const LEAF_COUNT = 240;
  const leafGeo = new THREE.PlaneGeometry(0.28, 0.20);
  const leafMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const leafInst = new THREE.InstancedMesh(leafGeo, leafMat, LEAF_COUNT);
  leafInst.frustumCulled = false;
  const leafColors = ['#f0a832', '#e46a34', '#d94c2c', '#f5c446'];
  const leaves: DriftParticle[] = [];

  for (let i = 0; i < LEAF_COUNT; i++) {
    const isIsland = i > 198;
    const bx = isIsland ? 285 + Math.cos(i * 1.9) * 32 : -225 + ((i * 25.1) % 530);
    const bz = isIsland
      ? -46 + Math.sin(i * 2.1) * 16
      : i % 2 === 0
        ? southShoreZ(bx) + 4 + (i % 20)
        : northShoreZ(bx) - 5 - (i % 18);
    const y = 1.6 + ((i * 4.3) % 14);
    leaves.push({
      x: bx,
      y,
      z: bz,
      baseX: bx,
      baseZ: bz,
      fallSpeed: 1.05 + (i % 5) * 0.18,
      swaySpeed: 1.5 + (i % 4) * 0.4,
      swayAmp: 1.8 + (i % 3) * 0.65,
      phase: i * 0.77,
      scale: 0.85 + (i % 4) * 0.2,
    });
    pCol.set(leafColors[i % leafColors.length]);
    leafInst.setColorAt(i, pCol);
  }
  if (leafInst.instanceColor) leafInst.instanceColor.needsUpdate = true;
  leafInst.visible = false;
  group.add(leafInst);

  // --- 4. 冬日萌态小雪人 (6 尊) ---
  const snowWhiteMat = toonMat({ color: '#f8fbff', roughness: 0.82, rim: 0.7, roofMask: false, snow: false });
  const carrotMat = toonMat({ color: '#ff7b24', roughness: 0.55, rim: 0.5, roofMask: false, snow: false });
  const coalMat = toonMat({ color: '#1e2430', roughness: 0.7, rim: 0.1, roofMask: false, snow: false });
  const accentColors = ['#e04f46', '#2b4f82', '#f2a23c', '#c84b68', '#3c689c', '#e68c32'];

  const snowmenGroup = new THREE.Group();
  const snowmanCoords: Array<[number, number, number]> = [
    [72, 74, 0.3],
    [82.5, 79.2, -0.45],
    [-28, 62, 0.15],
    [135, 74, -0.25],
    [-15, -62, 3.0],
    [280, -44, -0.8],
  ];
  const snowmen: THREE.Group[] = [];

  snowmanCoords.forEach(([sx, sz, rotY], idx) => {
    const sm = new THREE.Group();
    const gy = Math.max(WATER_LEVEL + 0.5, getGroundHeight(sx, sz));
    sm.position.set(sx, gy, sz);
    sm.rotation.y = rotY;

    const accentMat = toonMat({
      color: accentColors[idx % accentColors.length],
      roughness: 0.65,
      rim: 0.55,
      roofMask: false,
      snow: false,
    });

    const bottomSphere = new THREE.Mesh(new THREE.SphereGeometry(0.56, 12, 10), snowWhiteMat);
    bottomSphere.position.y = 0.48;
    bottomSphere.castShadow = true;

    const topSphere = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 10), snowWhiteMat);
    topSphere.position.y = 1.24;
    topSphere.castShadow = true;

    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.08, 8, 16), accentMat);
    scarf.rotation.x = Math.PI * 0.5;
    scarf.position.y = 0.94;

    const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.08), accentMat);
    scarfTail.position.set(0.18, 0.72, 0.28);
    scarfTail.rotation.set(0.18, 0, -0.2);

    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.28, 6), carrotMat);
    nose.rotation.x = Math.PI * 0.5;
    nose.position.set(0, 1.24, 0.44);

    for (const ex of [-0.14, 0.14]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), coalMat);
      eye.position.set(ex, 1.32, 0.34);
      sm.add(eye);
    }

    // 暖色绒帽 / 藏蓝冬帽（绝对不用绿色帽子）
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 12), accentMat);
    brim.position.y = 1.54;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.32, 12), accentMat);
    crown.position.y = 1.72;
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), snowWhiteMat);
    pom.position.y = 1.9;

    sm.add(bottomSphere, topSphere, scarf, scarfTail, nose, brim, crown, pom);
    sm.scale.setScalar(0.001);
    snowmenGroup.add(sm);
    snowmen.push(sm);
  });
  snowmenGroup.visible = false;
  group.add(snowmenGroup);

  group.traverse((o) => o.layers.set(1));

  function updateDriftInstanced(
    inst: THREE.InstancedMesh,
    items: DriftParticle[],
    elapsed: number,
    dt: number,
    opacityScale: number
  ): void {
    for (let i = 0; i < items.length; i++) {
      const p = items[i];
      p.y -= p.fallSpeed * dt;
      if (p.y < WATER_LEVEL + 0.15) {
        p.y = 13.5 + (i % 5);
        p.x = p.baseX;
        p.z = p.baseZ;
      }
      const px = p.x + Math.sin(elapsed * p.swaySpeed + p.phase) * p.swayAmp;
      const pz = p.z + Math.cos(elapsed * (p.swaySpeed * 0.85) + p.phase) * p.swayAmp * 0.75;
      dummy.position.set(px, p.y, pz);
      dummy.rotation.set(
        elapsed * 1.8 + p.phase,
        elapsed * 1.3 + p.phase * 0.7,
        elapsed * 2.1 + p.phase
      );
      dummy.scale.setScalar(p.scale * opacityScale);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;
  }

  function update(elapsed: number, dt: number, tod: TimeOfDayState, season?: SeasonState): void {
    const wSpring = season?.weights.spring ?? 0;
    const wSummer = season?.weights.summer ?? 1;
    const wAutumn = season?.weights.autumn ?? 0;
    const wWinter = season?.weights.winter ?? 0;

    // 1. 春日花瓣
    const springActive = wSpring > 0.04;
    petalInst.visible = springActive;
    if (springActive) {
      petalMat.opacity = Math.min(0.92, wSpring * 1.15);
      updateDriftInstanced(petalInst, petals, elapsed, dt, Math.min(1, wSpring * 1.4));
    }

    // 2. 夏夜萤火虫
    const ffVisible = wSummer > 0.04 && tod.nightFactor > 0.22;
    fireflyPoints.visible = ffVisible;
    if (ffVisible) {
      const nightBoost = THREE.MathUtils.smoothstep(tod.nightFactor, 0.22, 0.75);
      const pulse = 0.72 + 0.28 * Math.sin(elapsed * 2.2);
      ffMat.opacity = wSummer * nightBoost * 0.92 * pulse;
      for (let i = 0; i < FIREFLY_COUNT; i++) {
        const o = ffOrigins[i];
        ffPositions[i * 3] = o.x + Math.sin(elapsed * o.speed + o.phase) * 2.2;
        ffPositions[i * 3 + 1] = o.y + Math.sin(elapsed * o.speed * 1.4 + o.phase) * 0.65;
        ffPositions[i * 3 + 2] = o.z + Math.cos(elapsed * o.speed * 0.9 + o.phase) * 2.2;
      }
      (ffGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    // 3. 秋日落叶
    const autumnActive = wAutumn > 0.04;
    leafInst.visible = autumnActive;
    if (autumnActive) {
      leafMat.opacity = Math.min(0.94, wAutumn * 1.15);
      updateDriftInstanced(leafInst, leaves, elapsed, dt, Math.min(1, wAutumn * 1.4));
    }

    // 4. 冬日小雪人
    const snowScale = THREE.MathUtils.smoothstep(wWinter, 0.30, 0.78);
    snowmenGroup.visible = snowScale > 0.02;
    if (snowmenGroup.visible) {
      for (let i = 0; i < snowmen.length; i++) {
        const bob = 1 + Math.sin(elapsed * 2.0 + i) * 0.015;
        snowmen[i].scale.set(snowScale * bob, snowScale, snowScale * bob);
      }
    }
  }

  return {
    group,
    aoSkipObjects: [petalInst, fireflyPoints, leafInst],
    update,
  };
}
