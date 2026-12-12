import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { getGroundHeight } from './terrain';
import type { TreeSpec } from './foliage';
import type { AmbientAudioController } from '../core/ambientAudio';

export interface CicadaTier {
  name: string;
  rarity: string;
  bodyColor: string;
  glowColor: string;
  wingColor: string;
}

export interface CicadaCatchResult {
  tier: CicadaTier;
  totalCaught: number;
  remaining: number;
}

export interface CicadaHuntHandle {
  readonly group: THREE.Group;
  readonly aoSkipObjects: THREE.Object3D[];
  isFlashlightOn: () => boolean;
  setFlashlightOn: (on: boolean) => void;
  toggleFlashlight: () => boolean;
  getTotalCaught: () => number;
  getRemainingCount: () => number;
  getNearestCatchable: (playerPos: THREE.Vector3, playerYaw: number) => {
    id: number;
    tier: CicadaTier;
    distance: number;
    illuminated: boolean;
  } | null;
  catchCicada: (id: number, audio?: AmbientAudioController | null) => CicadaCatchResult | null;
  update: (
    dt: number,
    elapsed: number,
    playerPos: THREE.Vector3,
    playerYaw: number,
    flashlightAllowed: boolean,
    audio?: AmbientAudioController | null
  ) => void;
}

const CICADA_STORAGE_KEY = 'puyang_longhu_cicada_v1';

const CICADA_TIERS: CicadaTier[] = [
  { name: '刚出土知了猴', rarity: '常见', bodyColor: '#8d5b32', glowColor: '#ffd27a', wingColor: '#c9a676' },
  { name: '抱树大金蝉', rarity: '肥美', bodyColor: '#b57b2e', glowColor: '#ffe066', wingColor: '#e5d49c' },
  { name: '蜕壳玉翅金蝉', rarity: '稀有', bodyColor: '#5ea872', glowColor: '#8effb8', wingColor: '#d9ffea' },
  { name: '龙湖百年金蝉王', rarity: '传说', bodyColor: '#f5b82e', glowColor: '#fff080', wingColor: '#fff6c2' },
];

function loadCicadaCount(): number {
  try {
    const raw = localStorage.getItem(CICADA_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { count?: number };
    return typeof parsed.count === 'number' ? parsed.count : 0;
  } catch {
    return 0;
  }
}

function saveCicadaCount(count: number, lastName: string): void {
  try {
    localStorage.setItem(CICADA_STORAGE_KEY, JSON.stringify({ count, lastName }));
  } catch {
    // 隐私模式下忽略写入异常
  }
}

interface CicadaAgent {
  id: number;
  treeX: number;
  treeZ: number;
  treeY: number;
  treeScale: number;
  angle: number;
  localY: number;
  climbDir: 1 | -1;
  tier: CicadaTier;
  caught: boolean;
  illuminated: boolean;
  mesh: THREE.Group;
  bodyMat: THREE.MeshStandardMaterial;
  worldPos: THREE.Vector3;
}

/**
 * 夏夜打手电照树寻「金蝉 / 知了猴」互动系统：
 * - 真实 3D SpotLight 聚光灯 + 手持手电体积光锥
 * - 在南岸可通行步道真实大树树干表面分布 20 只缓慢向上爬行的金蝉
 * - 光束照中时树皮上的金蝉泛起金辉高亮光环并支持 [F] 一键捉住持久化收集
 */
export function createCicadaHuntSystem(treeSpecs: TreeSpec[]): CicadaHuntHandle {
  const group = new THREE.Group();

  // --- 1. 手持强光手电筒（SpotLight + 体积光锥）---
  const flashlightGroup = new THREE.Group();
  flashlightGroup.visible = false;
  group.add(flashlightGroup);

  const spotTarget = new THREE.Object3D();
  group.add(spotTarget);

  const spotLight = new THREE.SpotLight('#fff0cc', 0, 26, 0.42, 0.65, 1.35);
  spotLight.castShadow = false;
  spotLight.target = spotTarget;
  flashlightGroup.add(spotLight);

  // 小巧手持电筒实体 + 向前柔和体积光锥（略微仰角避免与草地产生硬截断线）
  const torchMat = new THREE.MeshStandardMaterial({ color: '#2b3340', roughness: 0.45, metalness: 0.65 });
  const torchBody = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.24, 10), torchMat);
  torchBody.rotation.x = Math.PI * 0.5;
  const torchLens = new THREE.Mesh(
    new THREE.CircleGeometry(0.052, 10),
    new THREE.MeshBasicMaterial({ color: '#fff8db' })
  );
  torchLens.position.z = 0.125;
  flashlightGroup.add(torchBody, torchLens);

  const beamLen = 10.5;
  const beamGeo = new THREE.ConeGeometry(1.75, beamLen, 28, 1, true);
  // 让尖端留在手电镜头处、朝 +Z 方向柔和扩开
  beamGeo.rotateX(-Math.PI * 0.5);
  beamGeo.translate(0, 0, beamLen * 0.5 + 0.14);
  const beamMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color('#ffe9b2') },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vec3 n = normalize(vNormalView);
        vec3 v = normalize(vViewPos);
        // 边缘软羽化：彻底消除三角锥侧边生硬斜线
        float edgeSoft = pow(abs(dot(n, v)), 1.65);
        // 沿光束向前（vUv.y: 1 靠近灯头 -> 0 光锥远端）柔和衰减
        float axialFade = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
        float alpha = edgeSoft * axialFade * 0.34;
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const beamMesh = new THREE.Mesh(beamGeo, beamMat);
  flashlightGroup.add(beamMesh);

  // --- 2. 从南岸绿道与广场附近真实树木筛选 20 棵挂载金蝉 ---
  const accessibleTrees = treeSpecs
    .filter((t) => t.x >= -70 && t.x <= 155 && t.z >= 54 && t.z <= 92)
    .sort((a, b) => {
      // 优先选择南岸广场与码头西/东侧（如 x ≈ 56, z ≈ 64 附近）方便第一时间照到
      const da = Math.hypot(a.x - 62, a.z - 64);
      const db = Math.hypot(b.x - 62, b.z - 64);
      return da - db;
    });

  const selectedTrees: TreeSpec[] = [];
  for (let i = 0; i < accessibleTrees.length && selectedTrees.length < 20; i++) {
    const cand = accessibleTrees[i];
    if (selectedTrees.every((s) => Math.hypot(s.x - cand.x, s.z - cand.z) > 6.0)) {
      selectedTrees.push(cand);
    }
  }
  for (let i = 0; i < accessibleTrees.length && selectedTrees.length < 20; i++) {
    if (!selectedTrees.includes(accessibleTrees[i])) {
      selectedTrees.push(accessibleTrees[i]);
    }
  }

  // 构建 3D 金蝉（知了）模板部件几何
  const thoraxGeo = new THREE.SphereGeometry(0.11, 10, 8);
  thoraxGeo.scale(0.86, 0.72, 1.48);
  const eyeGeo = new THREE.SphereGeometry(0.032, 6, 6);
  const wingGeo = new THREE.ConeGeometry(0.075, 0.28, 4);
  wingGeo.scale(0.32, 1.0, 0.75);
  wingGeo.rotateX(Math.PI * 0.56);
  const legGeo = new RoundedBoxGeometry(0.018, 0.09, 0.018, 1, 0.005);

  // 照中树干时的金色环形脉冲高亮指示环
  const glintRingGroup = new THREE.Group();
  const glintRingMat = new THREE.MeshBasicMaterial({
    color: '#ffe072',
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const glintRing = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.34, 24), glintRingMat);
  glintRingGroup.add(glintRing);
  glintRingGroup.visible = false;
  group.add(glintRingGroup);

  const cicadas: CicadaAgent[] = selectedTrees.map((t, idx) => {
    const tierIdx = idx % 10 === 9 ? 3 : idx % 5 === 4 ? 2 : idx % 2 === 1 ? 1 : 0;
    const tier = CICADA_TIERS[tierIdx];
    const g = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({
      color: tier.bodyColor,
      emissive: tier.glowColor,
      emissiveIntensity: 0.14,
      roughness: 0.38,
      metalness: 0.35,
    });
    const wingMat = new THREE.MeshStandardMaterial({
      color: tier.wingColor,
      emissive: tier.glowColor,
      emissiveIntensity: 0.08,
      transparent: true,
      opacity: 0.82,
      roughness: 0.25,
    });
    const eyeMat = new THREE.MeshStandardMaterial({ color: '#1b1410', roughness: 0.25 });

    const body = new THREE.Mesh(thoraxGeo, bodyMat);
    g.add(body);

    for (const sx of [-1, 1]) {
      const eye = new THREE.Mesh(eyeGeo, eyeMat);
      eye.position.set(sx * 0.068, 0.03, 0.12);
      const wing = new THREE.Mesh(wingGeo, wingMat);
      wing.position.set(sx * 0.062, 0.068, -0.05);
      wing.rotation.z = sx * -0.18;
      g.add(eye, wing);

      for (const lz of [-0.07, 0.01, 0.08]) {
        const leg = new THREE.Mesh(legGeo, bodyMat);
        leg.position.set(sx * 0.085, -0.035, lz);
        leg.rotation.z = sx * 0.55;
        g.add(leg);
      }
    }

    // 朝向南侧绿道 (+Z) 方便玩家举手电从步道照上树干
    const rawAngle = Math.atan2(66 - t.x, 72 - t.z);
    const angle = idx < 6 ? THREE.MathUtils.clamp(rawAngle * 0.45, -0.55, 0.55) : rawAngle;
    const localY = 1.05 + (idx % 5) * 0.22;
    const scale = t.scale ?? 1.0;

    g.scale.setScalar(1.22);
    g.traverse((o) => o.layers.set(1));
    group.add(g);

    const agent: CicadaAgent = {
      id: idx,
      treeX: t.x,
      treeZ: t.z,
      treeY: getGroundHeight(t.x, t.z),
      treeScale: scale,
      angle,
      localY,
      climbDir: 1,
      tier,
      caught: false,
      illuminated: false,
      mesh: g,
      bodyMat,
      worldPos: new THREE.Vector3(),
    };
    syncCicadaOnTrunk(agent);
    return agent;
  });

  function syncCicadaOnTrunk(c: CicadaAgent): void {
    const hRatio = THREE.MathUtils.clamp(c.localY / 3.65, 0, 1);
    const trunkR = (0.36 - 0.22 * hRatio) * c.treeScale + 0.045;
    const nx = Math.sin(c.angle);
    const nz = Math.cos(c.angle);
    const wx = c.treeX + nx * trunkR;
    const wy = c.treeY + c.localY * c.treeScale;
    const wz = c.treeZ + nz * trunkR;
    c.worldPos.set(wx, wy, wz);
    c.mesh.position.copy(c.worldPos);
    // 让金蝉腹部紧贴树皮、头部沿树干朝上 (+Y)
    c.mesh.rotation.set(-Math.PI * 0.5, 0, 0);
    c.mesh.rotateOnWorldAxis(THREE.Object3D.DEFAULT_UP, c.angle);
  }

  flashlightGroup.traverse((o) => o.layers.set(1));
  glintRingGroup.traverse((o) => o.layers.set(1));

  let flashlightOn = false;
  let totalCaught = loadCicadaCount();
  let cueCooldown = 0.8;

  const tmpDir = new THREE.Vector3();
  const tmpBeamFwd = new THREE.Vector3();

  function update(
    dt: number,
    elapsed: number,
    playerPos: THREE.Vector3,
    playerYaw: number,
    flashlightAllowed: boolean,
    audio?: AmbientAudioController | null
  ): void {
    const active = flashlightOn && flashlightAllowed;
    flashlightGroup.visible = active;
    spotLight.intensity = active ? 52 : 0;

    const handWorldX = playerPos.x + Math.cos(playerYaw) * 0.32 + Math.sin(playerYaw) * 0.42;
    const handWorldY = playerPos.y + 1.24;
    const handWorldZ = playerPos.z - Math.sin(playerYaw) * 0.32 + Math.cos(playerYaw) * 0.42;

    if (active) {
      flashlightGroup.position.set(handWorldX, handWorldY, handWorldZ);
      flashlightGroup.rotation.order = 'YXZ';
      flashlightGroup.rotation.set(-0.075, playerYaw, 0);
      spotTarget.position.set(
        handWorldX + Math.sin(playerYaw) * 10.5,
        handWorldY + 0.85,
        handWorldZ + Math.cos(playerYaw) * 10.5
      );
      tmpBeamFwd.set(Math.sin(playerYaw), 0.075, Math.cos(playerYaw)).normalize();
    }

    let bestGlintCicada: CicadaAgent | null = null;
    let bestGlintDist = 9999;
    let nearestCueDist = 9999;

    for (let i = 0; i < cicadas.length; i++) {
      const c = cicadas[i];
      if (c.caught) continue;

      // 在树干上下区间缓慢爬行
      c.localY += c.climbDir * dt * 0.055;
      if (c.localY > 2.35) {
        c.localY = 2.35;
        c.climbDir = -1;
      } else if (c.localY < 0.65) {
        c.localY = 0.65;
        c.climbDir = 1;
      }
      syncCicadaOnTrunk(c);

      let isLit = false;
      if (active) {
        tmpDir.subVectors(c.worldPos, flashlightGroup.position);
        const dist = tmpDir.length();
        if (dist < nearestCueDist) nearestCueDist = dist;
        if (dist > 0.2 && dist <= 15.0) {
          tmpDir.divideScalar(dist);
          const dot = tmpDir.dot(tmpBeamFwd);
          if (dot > 0.88) {
            isLit = true;
            if (dist < bestGlintDist) {
              bestGlintDist = dist;
              bestGlintCicada = c;
            }
          }
        }
      }
      c.illuminated = isLit;
      c.bodyMat.emissiveIntensity = isLit
        ? 1.65 + Math.sin(elapsed * 9.0 + i) * 0.45
        : active
          ? 0.28
          : 0.12;
    }

    if (active && bestGlintCicada && bestGlintDist <= 14.0) {
      glintRingGroup.visible = true;
      glintRingGroup.position.copy(bestGlintCicada.worldPos);
      glintRingGroup.position.x += Math.sin(bestGlintCicada.angle) * 0.08;
      glintRingGroup.position.z += Math.cos(bestGlintCicada.angle) * 0.08;
      glintRingGroup.rotation.set(0, bestGlintCicada.angle, 0);
      const pulse = 0.88 + Math.sin(elapsed * 7.5) * 0.18;
      glintRingGroup.scale.setScalar(pulse);
    } else {
      glintRingGroup.visible = false;
    }

    // 手电开启时靠近有知了的树干，周期发出方向性「知了」声波提示
    if (active && nearestCueDist < 12.5) {
      cueCooldown -= dt;
      if (cueCooldown <= 0) {
        cueCooldown = 2.2;
        audio?.playCicadaCue(THREE.MathUtils.clamp(1 - nearestCueDist / 13.0, 0.25, 1.0));
      }
    }
  }

  return {
    group,
    aoSkipObjects: [beamMesh, glintRingGroup],
    isFlashlightOn: () => flashlightOn,
    setFlashlightOn(on: boolean) {
      flashlightOn = on;
      if (!on) {
        flashlightGroup.visible = false;
        glintRingGroup.visible = false;
        spotLight.intensity = 0;
      }
    },
    toggleFlashlight() {
      flashlightOn = !flashlightOn;
      if (!flashlightOn) {
        flashlightGroup.visible = false;
        glintRingGroup.visible = false;
        spotLight.intensity = 0;
      }
      return flashlightOn;
    },
    getTotalCaught: () => totalCaught,
    getRemainingCount: () => cicadas.filter((c) => !c.caught).length,
    getNearestCatchable(playerPos: THREE.Vector3, _playerYaw: number) {
      let best: CicadaAgent | null = null;
      let bestScore = 9999;
      for (let i = 0; i < cicadas.length; i++) {
        const c = cicadas[i];
        if (c.caught) continue;
        const dist = Math.hypot(playerPos.x - c.worldPos.x, playerPos.z - c.worldPos.z);
        const reach = c.illuminated ? 7.5 : 3.8;
        if (dist <= reach) {
          const score = c.illuminated ? dist * 0.5 : dist;
          if (score < bestScore) {
            bestScore = score;
            best = c;
          }
        }
      }
      if (!best) return null;
      return {
        id: best.id,
        tier: best.tier,
        distance: Math.hypot(playerPos.x - best.worldPos.x, playerPos.z - best.worldPos.z),
        illuminated: best.illuminated,
      };
    },
    catchCicada(id: number, audio?: AmbientAudioController | null) {
      const target = cicadas.find((c) => c.id === id && !c.caught);
      if (!target) return null;
      target.caught = true;
      target.illuminated = false;
      target.mesh.visible = false;
      totalCaught++;
      saveCicadaCount(totalCaught, target.tier.name);
      audio?.playCatchChime();

      let rem = cicadas.filter((c) => !c.caught).length;
      if (rem === 0) {
        // 本波 20 只全部抓完后，在树干下部刷新下一批知了猴
        cicadas.forEach((c, idx) => {
          c.caught = false;
          c.localY = 0.72 + (idx % 4) * 0.25;
          c.mesh.visible = true;
          syncCicadaOnTrunk(c);
        });
        rem = cicadas.length;
      }

      return {
        tier: target.tier,
        totalCaught,
        remaining: rem,
      };
    },
    update,
  };
}
