import * as THREE from 'three';
import { FOUNTAIN_ORIGIN, FOUNTAIN_RING_SPECS, FOUNTAIN_SPINE_POINTS } from './layout';
import { toonMat } from './toon';

function createCrispDropletTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0.5, size / 2, size / 2, size * 0.34);
  grad.addColorStop(0, 'rgba(255,255,255,1.0)');
  grad.addColorStop(0.35, 'rgba(235,248,255,0.95)');
  grad.addColorStop(0.68, 'rgba(195,232,252,0.22)');
  grad.addColorStop(1, 'rgba(180,220,248,0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface FountainHandle {
  group: THREE.Group;
  setParticleRatio: (ratio: number) => void;
  update: (elapsed: number, nightFactor: number) => void;
}

/** 锐利清晰不模糊的 S 形巨龙音乐喷泉（全部水柱与水珠放 Layer 1，零每帧分配） */
export function createZeldaFountain(): FountainHandle {
  const group = new THREE.Group();
  group.position.copy(FOUNTAIN_ORIGIN);

  const dragonCurve = new THREE.CatmullRomCurve3(FOUNTAIN_SPINE_POINTS);

  const spineMat = toonMat({
    color: '#c8bea8',
    emissive: '#ffba4d',
    emissiveIntensity: 0,
    rim: 0.6,
    roofMask: false,
  });
  const spineMesh = new THREE.Mesh(new THREE.TubeGeometry(dragonCurve, 80, 0.34, 8, false), spineMat);
  spineMesh.layers.set(1);
  group.add(spineMesh);

  const clawBranches: THREE.Vector3[][] = [
    [new THREE.Vector3(-25, 0.2, 0), new THREE.Vector3(-28, 0.2, 6), new THREE.Vector3(-23, 0.2, 8)],
    [new THREE.Vector3(-8, 0.2, 5), new THREE.Vector3(-10, 0.2, 11), new THREE.Vector3(-5, 0.2, 13)],
    [new THREE.Vector3(16, 0.2, 4), new THREE.Vector3(18, 0.2, 10), new THREE.Vector3(23, 0.2, 11)],
    [new THREE.Vector3(41, 0.22, 0), new THREE.Vector3(47, 0.22, -4), new THREE.Vector3(48, 0.22, 4)],
  ];
  for (const pts of clawBranches) {
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, 0.22, 6, false), spineMat);
    m.layers.set(1);
    group.add(m);
  }

  // 北侧一字排开白色浮筒阵列
  const pontoonMat = toonMat({
    color: '#dce2e8',
    emissive: '#3ca4ff',
    emissiveIntensity: 0,
    rim: 0.4,
    roofMask: false,
  });
  for (let p = 0; p < 18; p++) {
    const t = p / 17;
    const pontoon = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 0.95), pontoonMat);
    pontoon.position.set(THREE.MathUtils.lerp(-44, 44, t), 0.22, -13.5);
    pontoon.layers.set(1);
    group.add(pontoon);
  }

  const ringMats: THREE.MeshStandardMaterial[] = [];
  for (const rs of FOUNTAIN_RING_SPECS) {
    const rMat = toonMat({
      color: '#cfd6de',
      emissive: rs.color,
      emissiveIntensity: 0,
      rim: 0.5,
      roofMask: false,
    });
    ringMats.push(rMat);
    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(rs.r, 0.24, 8, 36), rMat);
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.position.copy(rs.pos);
    ringMesh.layers.set(1);
    group.add(ringMesh);
  }

  // 紧致小水珠 Points
  const dropletTex = createCrispDropletTexture();
  const jetsPerRing = 36;
  const particlesPerJet = 18;
  const totalParticles = FOUNTAIN_RING_SPECS.length * jetsPerRing * particlesPerJet + 26 * 16;
  const pPositions = new Float32Array(totalParticles * 3);
  const pColors = new Float32Array(totalParticles * 3);
  const pMeta: Array<{
    ox: number;
    oz: number;
    vx: number;
    vz: number;
    maxH: number;
    phase: number;
    nightColor: THREE.Color;
  }> = [];

  for (const rs of FOUNTAIN_RING_SPECS) {
    const nc = new THREE.Color(rs.color);
    for (let j = 0; j < jetsPerRing; j++) {
      const a = (j / jetsPerRing) * Math.PI * 2;
      const ox = rs.pos.x + Math.cos(a) * rs.r;
      const oz = rs.pos.z + Math.sin(a) * rs.r;
      const vx = -Math.cos(a) * (rs.r * 0.42);
      const vz = -Math.sin(a) * (rs.r * 0.42);
      for (let k = 0; k < particlesPerJet; k++) {
        pMeta.push({
          ox,
          oz,
          vx,
          vz,
          maxH: rs.height * (0.86 + (j % 3) * 0.11),
          phase: k / particlesPerJet + (j % 5) * 0.04,
          nightColor: nc,
        });
      }
    }
  }
  const goldDropletCol = new THREE.Color('#ffd074');
  for (let s = 0; s < 26; s++) {
    const sp = dragonCurve.getPointAt(s / 25);
    for (let k = 0; k < 16; k++) {
      pMeta.push({
        ox: sp.x,
        oz: sp.z,
        vx: (s % 2 === 0 ? 1 : -1) * 0.7,
        vz: s % 3 === 0 ? -0.6 : 0.6,
        maxH: 7.8 + Math.sin(s * 0.75) * 2.4,
        phase: k / 16 + s * 0.05,
        nightColor: goldDropletCol,
      });
    }
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
  const particleMat = new THREE.PointsMaterial({
    size: 0.56,
    map: dropletTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.94,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });
  const ptsMesh = new THREE.Points(particleGeo, particleMat);
  ptsMesh.layers.set(1);
  group.add(ptsMesh);

  // 锐利抛物线水柱细丝（每环 40 条 + 龙脊 48 条，每条 12 段）
  const streamMeta: Array<{
    ox: number;
    oz: number;
    vx: number;
    vz: number;
    maxH: number;
    phase: number;
    nightColor: THREE.Color;
  }> = [];
  for (const rs of FOUNTAIN_RING_SPECS) {
    const nc = new THREE.Color(rs.color);
    for (let j = 0; j < 40; j++) {
      const a = (j / 40) * Math.PI * 2;
      streamMeta.push({
        ox: rs.pos.x + Math.cos(a) * rs.r,
        oz: rs.pos.z + Math.sin(a) * rs.r,
        vx: -Math.cos(a) * (rs.r * 0.44),
        vz: -Math.sin(a) * (rs.r * 0.44),
        maxH: rs.height * 1.18 * (0.9 + (j % 3) * 0.09),
        phase: (j % 5) * 0.18,
        nightColor: nc,
      });
    }
  }
  for (let s = 0; s < 48; s++) {
    const sp = dragonCurve.getPointAt(s / 47);
    streamMeta.push({
      ox: sp.x,
      oz: sp.z,
      vx: (s % 2 === 0 ? 1 : -1) * 0.72,
      vz: s % 3 === 0 ? -0.6 : 0.6,
      maxH: 11.5 + Math.sin(s * 0.65) * 3.8,
      phase: s * 0.06,
      nightColor: goldDropletCol,
    });
  }

  const streamSegsPerJet = 12;
  const streamVertCount = streamMeta.length * streamSegsPerJet * 2;
  const streamPos = new Float32Array(streamVertCount * 3);
  const streamCols = new Float32Array(streamVertCount * 3);
  const streamGeo = new THREE.BufferGeometry();
  streamGeo.setAttribute('position', new THREE.BufferAttribute(streamPos, 3));
  streamGeo.setAttribute('color', new THREE.BufferAttribute(streamCols, 3));
  const streamMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });
  const streamMesh = new THREE.LineSegments(streamGeo, streamMat);
  streamMesh.layers.set(1);
  group.add(streamMesh);

  let particleRatio = 1.0;
  const dayCol = new THREE.Color('#f4fbff');
  const tmpCol = new THREE.Color();

  return {
    group,
    setParticleRatio(ratio: number) {
      particleRatio = THREE.MathUtils.clamp(ratio, 0.4, 1.0);
    },
    update(elapsed: number, nightFactor: number) {
      const nightGlow = THREE.MathUtils.smoothstep(nightFactor, 0.16, 0.92);
      spineMat.emissiveIntensity = nightGlow * 2.1;
      pontoonMat.emissiveIntensity = nightGlow * 1.8;
      for (const rm of ringMats) rm.emissiveIntensity = nightGlow * 2.0;

      const posAttr = particleGeo.attributes.position as THREE.BufferAttribute;
      const colAttr = particleGeo.attributes.color as THREE.BufferAttribute;
      const musicWave = 0.78 + 0.25 * Math.sin(elapsed * 1.6);
      const activeCount = Math.floor(pMeta.length * particleRatio);

      for (let i = 0; i < pMeta.length; i++) {
        if (i >= activeCount) {
          posAttr.setXYZ(i, 0, -50, 0);
          continue;
        }
        const m = pMeta[i];
        const cycle = (elapsed * 0.74 + m.phase) % 1.0;
        const h = m.maxH * musicWave * 4.0 * cycle * (1.0 - cycle);
        posAttr.setXYZ(i, m.ox + m.vx * cycle, 0.35 + h, m.oz + m.vz * cycle);
        tmpCol.copy(dayCol).lerp(m.nightColor, nightGlow * 0.9);
        colAttr.setXYZ(i, tmpCol.r, tmpCol.g, tmpCol.b);
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      particleMat.opacity = THREE.MathUtils.lerp(0.84, 0.96, nightGlow);

      const sPosAttr = streamGeo.attributes.position as THREE.BufferAttribute;
      const sColAttr = streamGeo.attributes.color as THREE.BufferAttribute;
      let vIdx = 0;
      for (let i = 0; i < streamMeta.length; i++) {
        const sm = streamMeta[i];
        const waveMod = musicWave * (0.9 + 0.1 * Math.sin(elapsed * 2.2 + sm.phase * 6.0));
        tmpCol.copy(dayCol).lerp(sm.nightColor, nightGlow * 0.92);
        for (let seg = 0; seg < streamSegsPerJet; seg++) {
          const c0 = seg / streamSegsPerJet;
          const c1 = (seg + 1) / streamSegsPerJet;
          const h0 = 0.35 + sm.maxH * waveMod * 4.0 * c0 * (1.0 - c0);
          const h1 = 0.35 + sm.maxH * waveMod * 4.0 * c1 * (1.0 - c1);
          sPosAttr.setXYZ(vIdx, sm.ox + sm.vx * c0, h0, sm.oz + sm.vz * c0);
          sColAttr.setXYZ(vIdx, tmpCol.r, tmpCol.g, tmpCol.b);
          vIdx++;
          sPosAttr.setXYZ(vIdx, sm.ox + sm.vx * c1, h1, sm.oz + sm.vz * c1);
          sColAttr.setXYZ(vIdx, tmpCol.r, tmpCol.g, tmpCol.b);
          vIdx++;
        }
      }
      sPosAttr.needsUpdate = true;
      sColAttr.needsUpdate = true;
      streamMat.opacity = THREE.MathUtils.lerp(0.76, 0.96, nightGlow);
    },
  };
}
