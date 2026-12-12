import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { getShoreSignedDistance } from './layout';
import { getGroundHeight } from './terrain';
import type { FeedHotspot } from './feeding';

export interface UnderwaterFishHandle {
  group: THREE.Group;
  setFeedHotspot: (target: FeedHotspot | null) => void;
  update: (elapsed: number, nightFactor?: number, dt?: number) => void;
}

interface FishAgent {
  cx: number;
  cz: number;
  rx: number;
  rz: number;
  baseDepth: number;
  speed: number;
  phase: number;
  figureEight: boolean;
  scale: number;
  x: number;
  z: number;
  y: number;
  yaw: number;
}

function prepFishPart(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const out = g.index ? g.toNonIndexed() : g;
  out.deleteAttribute('color');
  if (!out.attributes.normal) out.computeVertexNormals();
  return out;
}

/** 构造低模风格化游鱼几何（头部朝 -Z，分叉尾鳍朝 +Z，全长约 0.95m） */
function buildStylizedFishGeo(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];

  // 流线鱼身（前粗后收）
  const body = new THREE.SphereGeometry(0.16, 8, 6);
  body.scale(0.55, 0.72, 2.2);
  body.translate(0, 0, -0.06);
  parts.push(prepFishPart(body));

  // 上下分叉尾鳍（朝 +Z）
  const upperTail = new THREE.ConeGeometry(0.085, 0.28, 4);
  upperTail.scale(0.32, 1.0, 1.0);
  upperTail.rotateX(Math.PI * 0.5 + 0.34);
  upperTail.translate(0, 0.045, 0.36);
  parts.push(prepFishPart(upperTail));

  const lowerTail = new THREE.ConeGeometry(0.075, 0.24, 4);
  lowerTail.scale(0.32, 1.0, 1.0);
  lowerTail.rotateX(Math.PI * 0.5 - 0.34);
  lowerTail.translate(0, -0.04, 0.35);
  parts.push(prepFishPart(lowerTail));

  // 两侧胸鳍
  for (const side of [-1, 1]) {
    const fin = new THREE.ConeGeometry(0.055, 0.16, 4);
    fin.scale(0.28, 1.0, 0.85);
    fin.rotateZ(side * 1.15);
    fin.rotateY(side * 0.35);
    fin.translate(side * 0.10, -0.03, -0.06);
    parts.push(prepFishPart(fin));
  }

  return mergeGeometries(parts, false)!;
}

/** 创建龙湖浅水与中浅区隐约游动鱼群（110 条，单次 InstancedMesh GPU 摆尾绘制） */
export function createUnderwaterFish(): UnderwaterFishHandle {
  const group = new THREE.Group();
  const fishGeo = buildStylizedFishGeo();

  const schools: Array<{
    cx: number;
    cz: number;
    rx: number;
    rz: number;
    count: number;
    baseDepth: number;
  }> = [
    // 南岸游船码头周边（玩家默认落地与观景视野最常看到的位置）
    { cx: 74, cz: 42, rx: 14, rz: 7.5, count: 22, baseDepth: -0.52 },
    // 4 号拱桥东西两侧浅湾
    { cx: 22, cz: 34, rx: 11, rz: 9.0, count: 16, baseDepth: -0.64 },
    { cx: 43, cz: 26, rx: 10, rz: 8.5, count: 14, baseDepth: -0.68 },
    // 3 号拱桥东侧浅湾
    { cx: -60, cz: 34, rx: 12, rz: 8.0, count: 14, baseDepth: -0.62 },
    // 南岸公园中段近岸浅水区
    { cx: -4, cz: 40, rx: 16, rz: 6.5, count: 16, baseDepth: -0.50 },
    // 东侧开阔湖湾与半岛南岸
    { cx: 160, cz: 26, rx: 16, rz: 10.0, count: 14, baseDepth: -0.72 },
    { cx: 102, cz: -26, rx: 13, rz: 8.0, count: 14, baseDepth: -0.65 },
  ];

  const agents: FishAgent[] = [];
  for (let sIdx = 0; sIdx < schools.length; sIdx++) {
    const sc = schools[sIdx];
    for (let i = 0; i < sc.count; i++) {
      const seed = sIdx * 37 + i * 13.7;
      agents.push({
        cx: sc.cx + Math.sin(seed * 1.9) * 2.5,
        cz: sc.cz + Math.cos(seed * 2.3) * 2.0,
        rx: sc.rx * (0.55 + ((i * 7) % 5) * 0.12),
        rz: sc.rz * (0.55 + ((i * 5) % 5) * 0.12),
        baseDepth: sc.baseDepth - (i % 4) * 0.14,
        speed: 0.22 + (i % 6) * 0.045,
        phase: (i / sc.count) * Math.PI * 2 + sIdx * 0.9,
        figureEight: i % 3 === 0,
        scale: 0.78 + (i % 5) * 0.14,
        x: sc.cx,
        z: sc.cz,
        y: sc.baseDepth,
        yaw: 0,
      });
    }
  }

  const phases = new Float32Array(agents.length);
  for (let i = 0; i < agents.length; i++) {
    phases[i] = agents[i].phase * 2.3;
  }
  fishGeo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phases, 1));

  const timeUniform = { value: 0 };
  const fishMat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
  fishMat.onBeforeCompile = (shader) => {
    shader.uniforms.uFishTime = timeUniform;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uFishTime;
        attribute float aPhase;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float tailMask = clamp((transformed.z + 0.25) * 1.15, 0.0, 1.0);
        transformed.x += sin(uFishTime * 6.8 + aPhase + transformed.z * 5.2) * 0.095 * tailMask * tailMask;`
      );
  };
  fishMat.customProgramCacheKey = () => 'longhu-underwater-fish-v1';

  const fishInst = new THREE.InstancedMesh(fishGeo, fishMat, agents.length);
  fishInst.layers.set(1);
  fishInst.frustumCulled = false;

  // 自然青灰湖鱼 + 少量暖橙/白锦鲤点缀
  const fishPalette = [
    '#3b6172',
    '#4d7584',
    '#587e8c',
    '#3f6878',
    '#dd7042',
    '#466c7a',
    '#e8a248',
    '#e8dfd1',
  ];
  const col = new THREE.Color();
  const dummy = new THREE.Object3D();

  for (let i = 0; i < agents.length; i++) {
    col.set(fishPalette[i % fishPalette.length]);
    fishInst.setColorAt(i, col);
  }
  if (fishInst.instanceColor) fishInst.instanceColor.needsUpdate = true;
  group.add(fishInst);

  let feedHotspot: FeedHotspot | null = null;

  const samplePath = (a: FishAgent, t: number): [number, number] => {
    const px = a.cx + Math.cos(t) * a.rx;
    const pz = a.figureEight
      ? a.cz + Math.sin(t * 2.0) * a.rz * 0.68
      : a.cz + Math.sin(t) * a.rz;
    return [px, pz];
  };

  const updatePositions = (elapsed: number, nightFactor = 0, dt = 0.016) => {
    timeUniform.value = elapsed;
    const nightDim = THREE.MathUtils.lerp(1.0, 0.55, nightFactor);
    fishMat.color.setRGB(nightDim, nightDim, nightDim);

    const stepDt = Math.min(0.05, Math.max(0.001, dt));
    const lerpXZ = Math.min(1, stepDt * 3.8);
    const lerpY = Math.min(1, stepDt * 4.5);

    for (let i = 0; i < agents.length; i++) {
      const a = agents[i];
      const t = elapsed * a.speed + a.phase;
      let [tx, tz] = samplePath(a, t);
      let targetDepth = a.baseDepth + Math.sin(elapsed * 1.4 + a.phase) * 0.08;

      if (feedHotspot && feedHotspot.strength > 0.02) {
        const homeDist = Math.hypot(a.cx - feedHotspot.x, a.cz - feedHotspot.z);
        if (homeDist < 72 && i % 3 !== 2) {
          const orbitAng = elapsed * (1.25 + (i % 4) * 0.2) + a.phase * 1.9;
          const orbitRad = 1.15 + (i % 6) * 0.55;
          const fx = feedHotspot.x + Math.cos(orbitAng) * orbitRad;
          const fz = feedHotspot.z + Math.sin(orbitAng) * orbitRad;
          const blend = feedHotspot.strength * THREE.MathUtils.clamp(1.1 - homeDist / 80, 0.45, 1.0);
          tx = THREE.MathUtils.lerp(tx, fx, blend);
          tz = THREE.MathUtils.lerp(tz, fz, blend);
          targetDepth = THREE.MathUtils.lerp(targetDepth, -0.26 - (i % 3) * 0.06, blend);
        }
      }

      const moveDx = tx - a.x;
      const moveDz = tz - a.z;
      if (elapsed > 0) {
        a.x += moveDx * lerpXZ;
        a.z += moveDz * lerpXZ;
      } else {
        a.x = tx;
        a.z = tz;
      }

      const sd = getShoreSignedDistance(a.x, a.z);
      const groundFloor = getGroundHeight(a.x, a.z) + 0.24;
      const targetY = Math.min(-0.24, Math.max(groundFloor, targetDepth));
      const safeTargetY = sd > -1.4 ? groundFloor - 0.55 : targetY;
      a.y = elapsed > 0 ? THREE.MathUtils.lerp(a.y, safeTargetY, lerpY) : safeTargetY;

      if (Math.hypot(moveDx, moveDz) > 0.015) {
        const desiredYaw = Math.atan2(-moveDx, -moveDz);
        let diff = desiredYaw - a.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        a.yaw += diff * Math.min(1, stepDt * 7.5);
      }

      dummy.position.set(a.x, a.y, a.z);
      dummy.rotation.set(0, a.yaw, Math.sin(elapsed * 2.2 + a.phase) * 0.07);
      dummy.scale.setScalar(a.scale);
      dummy.updateMatrix();
      fishInst.setMatrixAt(i, dummy.matrix);
    }
    fishInst.instanceMatrix.needsUpdate = true;
  };

  updatePositions(0, 0, 0.016);

  return {
    group,
    setFeedHotspot(target: FeedHotspot | null) {
      feedHotspot = target;
    },
    update: updatePositions,
  };
}
