import * as THREE from 'three';

const MAX_BURSTS = 4;
const PARTICLES_PER_BURST = 32;
const TOTAL_BURST_PARTICLES = MAX_BURSTS * PARTICLES_PER_BURST;

interface BurstSlot {
  active: boolean;
  age: number;
  life: number;
  origin: THREE.Vector3;
  ringMesh: THREE.Mesh;
  ringMat: THREE.MeshBasicMaterial;
}

interface RallyBeaconSlot {
  active: boolean;
  age: number;
  life: number;
  group: THREE.Group;
  beamMat: THREE.MeshBasicMaterial;
  coreMat: THREE.MeshBasicMaterial;
  rippleMats: THREE.MeshBasicMaterial[];
  ripples: THREE.Mesh[];
}

function createStarSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.32, 'rgba(255, 236, 175, 0.92)');
  grad.addColorStop(0.7, 'rgba(255, 168, 196, 0.35)');
  grad.addColorStop(1.0, 'rgba(255, 160, 120, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBeaconGradientTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 256, 0, 0);
  grad.addColorStop(0.0, 'rgba(255, 238, 176, 0.92)');
  grad.addColorStop(0.2, 'rgba(255, 212, 118, 0.56)');
  grad.addColorStop(0.68, 'rgba(255, 188, 96, 0.16)');
  grad.addColorStop(1.0, 'rgba(255, 188, 96, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 龙湖多人社交 3D 特效系统（零每帧分配对象池）
 * - 好友近距击掌：金色扩散光环 + 上升星光/暖粉粒子绽放
 * - 全房召唤集结：46m 暖金冲天光柱 + 地面循环涟漪信标
 */
export class SocialFxSystem {
  public readonly group = new THREE.Group();
  public readonly aoSkipObjects: THREE.Object3D[] = [];

  private readonly bursts: BurstSlot[] = [];
  private readonly pPos = new Float32Array(TOTAL_BURST_PARTICLES * 3);
  private readonly pVel = new Float32Array(TOTAL_BURST_PARTICLES * 3);
  private readonly pCol = new Float32Array(TOTAL_BURST_PARTICLES * 3);
  private readonly pBaseCol = new Float32Array(TOTAL_BURST_PARTICLES * 3);
  private readonly pAge = new Float32Array(TOTAL_BURST_PARTICLES);
  private readonly pLife = new Float32Array(TOTAL_BURST_PARTICLES);
  private readonly particleGeo: THREE.BufferGeometry;
  private readonly particlePoints: THREE.Points;
  private burstCursor = 0;

  private readonly rally: RallyBeaconSlot;
  private readonly handLinkBeam: THREE.Mesh;
  private readonly handLinkMat: THREE.MeshBasicMaterial;
  private readonly handLinkOrb: THREE.Mesh;
  private readonly tmpMid = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();
  private readonly upAxis = new THREE.Vector3(0, 1, 0);

  constructor() {
    const ringGeo = new THREE.RingGeometry(0.45, 0.72, 28);
    ringGeo.rotateX(-Math.PI * 0.5);

    for (let i = 0; i < MAX_BURSTS; i++) {
      const ringMat = new THREE.MeshBasicMaterial({
        color: '#ffd875',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.visible = false;
      ringMesh.layers.set(1);
      ringMesh.renderOrder = 34;
      this.group.add(ringMesh);
      this.aoSkipObjects.push(ringMesh);
      this.bursts.push({
        active: false,
        age: 0,
        life: 1.75,
        origin: new THREE.Vector3(),
        ringMesh,
        ringMat,
      });
    }

    for (let i = 0; i < TOTAL_BURST_PARTICLES; i++) {
      this.pAge[i] = 999;
      this.pLife[i] = 1;
      this.pPos[i * 3 + 1] = -9999;
    }

    this.particleGeo = new THREE.BufferGeometry();
    this.particleGeo.setAttribute('position', new THREE.BufferAttribute(this.pPos, 3));
    this.particleGeo.setAttribute('color', new THREE.BufferAttribute(this.pCol, 3));

    const pMat = new THREE.PointsMaterial({
      map: createStarSpriteTexture(),
      size: 1.45,
      vertexColors: true,
      transparent: true,
      opacity: 1.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      fog: false,
    });
    this.particlePoints = new THREE.Points(this.particleGeo, pMat);
    this.particlePoints.layers.set(1);
    this.particlePoints.frustumCulled = false;
    this.particlePoints.renderOrder = 35;
    this.group.add(this.particlePoints);
    this.aoSkipObjects.push(this.particlePoints);

    // 集结号角冲天光柱信标
    const rallyGroup = new THREE.Group();
    rallyGroup.visible = false;
    const beaconTex = createBeaconGradientTexture();

    const beamMat = new THREE.MeshBasicMaterial({
      map: beaconTex,
      color: '#ffd87a',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const beamMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 2.35, 46, 20, 1, true), beamMat);
    beamMesh.position.y = 23;
    beamMesh.layers.set(1);
    beamMesh.renderOrder = 33;

    const coreMat = new THREE.MeshBasicMaterial({
      map: beaconTex,
      color: '#fff6d8',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const coreMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.72, 46, 14, 1, true), coreMat);
    coreMesh.position.y = 23;
    coreMesh.layers.set(1);
    coreMesh.renderOrder = 34;

    const ripples: THREE.Mesh[] = [];
    const rippleMats: THREE.MeshBasicMaterial[] = [];
    const rippleGeo = new THREE.RingGeometry(1.6, 2.05, 32);
    rippleGeo.rotateX(-Math.PI * 0.5);
    for (let k = 0; k < 2; k++) {
      const rm = new THREE.MeshBasicMaterial({
        color: '#ffe08a',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const rMesh = new THREE.Mesh(rippleGeo, rm);
      rMesh.position.y = 0.22;
      rMesh.layers.set(1);
      rMesh.renderOrder = 33;
      rallyGroup.add(rMesh);
      ripples.push(rMesh);
      rippleMats.push(rm);
    }

    rallyGroup.add(beamMesh, coreMesh);
    this.group.add(rallyGroup);
    this.aoSkipObjects.push(rallyGroup);

    this.rally = {
      active: false,
      age: 0,
      life: 18.0,
      group: rallyGroup,
      beamMat,
      coreMat,
      rippleMats,
      ripples,
    };

    // 《光遇》式暖金牵手光带 + 中点闪烁小光星
    this.handLinkMat = new THREE.MeshBasicMaterial({
      color: '#ffe08a',
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.handLinkBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.0, 10), this.handLinkMat);
    this.handLinkBeam.visible = false;
    this.handLinkBeam.layers.set(1);
    this.handLinkBeam.renderOrder = 35;

    this.handLinkOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 12, 10),
      new THREE.MeshBasicMaterial({
        color: '#fff6d8',
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    this.handLinkOrb.visible = false;
    this.handLinkOrb.layers.set(1);
    this.handLinkOrb.renderOrder = 36;
    this.group.add(this.handLinkBeam, this.handLinkOrb);
    this.aoSkipObjects.push(this.handLinkBeam, this.handLinkOrb);
  }

  public spawnHighFiveBurst(pos: THREE.Vector3): void {
    const slotIdx = this.burstCursor;
    this.burstCursor = (this.burstCursor + 1) % MAX_BURSTS;
    const slot = this.bursts[slotIdx];
    slot.active = true;
    slot.age = 0;
    slot.life = 1.75;
    slot.origin.copy(pos);
    slot.ringMesh.position.set(pos.x, pos.y + 0.16, pos.z);
    slot.ringMesh.scale.setScalar(0.5);
    slot.ringMesh.visible = true;
    slot.ringMat.color.set('#ffd875');
    slot.ringMat.opacity = 0.92;

    const baseOffset = slotIdx * PARTICLES_PER_BURST;
    for (let i = 0; i < PARTICLES_PER_BURST; i++) {
      const idx = baseOffset + i;
      const ang = (i / PARTICLES_PER_BURST) * Math.PI * 2 + Math.random() * 0.35;
      const spd = 1.6 + Math.random() * 2.8;
      this.pPos[idx * 3] = pos.x + Math.cos(ang) * 0.25;
      this.pPos[idx * 3 + 1] = pos.y + 1.35 + (Math.random() - 0.5) * 0.3;
      this.pPos[idx * 3 + 2] = pos.z + Math.sin(ang) * 0.25;

      this.pVel[idx * 3] = Math.cos(ang) * spd;
      this.pVel[idx * 3 + 1] = 2.6 + Math.random() * 3.1;
      this.pVel[idx * 3 + 2] = Math.sin(ang) * spd;

      const warmPink = i % 3 === 0;
      const r = 1.0;
      const g = warmPink ? 0.56 : 0.88;
      const b = warmPink ? 0.72 : 0.42;
      this.pBaseCol[idx * 3] = r;
      this.pBaseCol[idx * 3 + 1] = g;
      this.pBaseCol[idx * 3 + 2] = b;
      this.pCol[idx * 3] = r;
      this.pCol[idx * 3 + 1] = g;
      this.pCol[idx * 3 + 2] = b;
      this.pAge[idx] = 0;
      this.pLife[idx] = 1.05 + Math.random() * 0.65;
    }
    (this.particleGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.particleGeo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
  }

  public spawnDuoHeartBurst(pos: THREE.Vector3): void {
    this.spawnHighFiveBurst(pos);
    // 在两人头顶上方额外绽放一颗暖粉爱心粒子环
    const slotIdx = this.burstCursor;
    this.burstCursor = (this.burstCursor + 1) % MAX_BURSTS;
    const slot = this.bursts[slotIdx];
    slot.active = true;
    slot.age = 0;
    slot.life = 2.1;
    slot.origin.set(pos.x, pos.y + 1.9, pos.z);
    slot.ringMesh.position.set(pos.x, pos.y + 1.9, pos.z);
    slot.ringMesh.scale.setScalar(0.35);
    slot.ringMesh.visible = true;
    slot.ringMat.color.set('#ff8bb5');
    slot.ringMat.opacity = 0.9;

    const baseOffset = slotIdx * PARTICLES_PER_BURST;
    for (let i = 0; i < PARTICLES_PER_BURST; i++) {
      const idx = baseOffset + i;
      const t = (i / PARTICLES_PER_BURST) * Math.PI * 2;
      // 参数方程心形轮廓
      const hx = 16 * Math.pow(Math.sin(t), 3) * 0.085;
      const hy = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.085;
      this.pPos[idx * 3] = pos.x + hx * 0.35;
      this.pPos[idx * 3 + 1] = pos.y + 2.35 + hy * 0.35;
      this.pPos[idx * 3 + 2] = pos.z + (Math.random() - 0.5) * 0.2;

      this.pVel[idx * 3] = hx * 0.85;
      this.pVel[idx * 3 + 1] = 1.65 + hy * 0.85;
      this.pVel[idx * 3 + 2] = (Math.random() - 0.5) * 0.5;

      this.pBaseCol[idx * 3] = 1.0;
      this.pBaseCol[idx * 3 + 1] = i % 2 === 0 ? 0.52 : 0.82;
      this.pBaseCol[idx * 3 + 2] = i % 2 === 0 ? 0.74 : 0.92;
      this.pCol[idx * 3] = this.pBaseCol[idx * 3];
      this.pCol[idx * 3 + 1] = this.pBaseCol[idx * 3 + 1];
      this.pCol[idx * 3 + 2] = this.pBaseCol[idx * 3 + 2];
      this.pAge[idx] = 0;
      this.pLife[idx] = 1.55 + Math.random() * 0.45;
    }
    (this.particleGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.particleGeo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
  }

  public updateHandLink(active: boolean, posA: THREE.Vector3 | null, posB: THREE.Vector3 | null, elapsed: number): void {
    if (!active || !posA || !posB) {
      this.handLinkBeam.visible = false;
      this.handLinkOrb.visible = false;
      return;
    }
    this.tmpDir.set(posB.x - posA.x, posB.y - posA.y, posB.z - posA.z);
    const len = this.tmpDir.length();
    if (len < 0.05 || len > 16) {
      this.handLinkBeam.visible = false;
      this.handLinkOrb.visible = false;
      return;
    }
    this.tmpMid.set(
      (posA.x + posB.x) * 0.5,
      (posA.y + posB.y) * 0.5 + 1.02 + Math.sin(elapsed * 4.5) * 0.04,
      (posA.z + posB.z) * 0.5
    );
    this.handLinkBeam.visible = true;
    this.handLinkBeam.position.copy(this.tmpMid);
    this.handLinkBeam.scale.set(1, len, 1);
    this.handLinkBeam.quaternion.setFromUnitVectors(this.upAxis, this.tmpDir.normalize());
    this.handLinkMat.opacity = 0.62 + 0.22 * Math.sin(elapsed * 5.2);

    this.handLinkOrb.visible = true;
    this.handLinkOrb.position.copy(this.tmpMid);
    this.handLinkOrb.scale.setScalar(0.85 + 0.28 * Math.sin(elapsed * 6.4));
  }

  public spawnRallyBeacon(pos: THREE.Vector3): void {
    this.rally.active = true;
    this.rally.age = 0;
    this.rally.life = 18.0;
    this.rally.group.position.set(pos.x, Math.max(0.05, pos.y), pos.z);
    this.rally.group.visible = true;
  }

  public update(dt: number, elapsed: number): void {
    let particleDirty = false;

    for (let b = 0; b < MAX_BURSTS; b++) {
      const slot = this.bursts[b];
      if (!slot.active) continue;
      slot.age += dt;
      const t = slot.age / slot.life;
      if (t >= 1) {
        slot.active = false;
        slot.ringMesh.visible = false;
      } else {
        const ease = 1 - Math.pow(1 - t, 3);
        slot.ringMesh.scale.setScalar(0.5 + ease * 4.4);
        slot.ringMat.opacity = (1 - t) * 0.85;
      }
    }

    for (let i = 0; i < TOTAL_BURST_PARTICLES; i++) {
      if (this.pAge[i] >= this.pLife[i]) continue;
      this.pAge[i] += dt;
      particleDirty = true;
      const idx3 = i * 3;
      if (this.pAge[i] >= this.pLife[i]) {
        this.pPos[idx3 + 1] = -9999;
        this.pCol[idx3] = 0;
        this.pCol[idx3 + 1] = 0;
        this.pCol[idx3 + 2] = 0;
        continue;
      }
      this.pVel[idx3] *= Math.exp(-1.5 * dt);
      this.pVel[idx3 + 1] -= 3.8 * dt;
      this.pVel[idx3 + 2] *= Math.exp(-1.5 * dt);
      this.pPos[idx3] += this.pVel[idx3] * dt;
      this.pPos[idx3 + 1] += this.pVel[idx3 + 1] * dt;
      this.pPos[idx3 + 2] += this.pVel[idx3 + 2] * dt;

      const fade = Math.max(0, 1 - this.pAge[i] / this.pLife[i]);
      const twinkle = 0.78 + 0.22 * Math.sin(elapsed * 18 + i);
      this.pCol[idx3] = this.pBaseCol[idx3] * fade * twinkle;
      this.pCol[idx3 + 1] = this.pBaseCol[idx3 + 1] * fade * twinkle;
      this.pCol[idx3 + 2] = this.pBaseCol[idx3 + 2] * fade * twinkle;
    }

    if (particleDirty) {
      (this.particleGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (this.particleGeo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    }

    if (this.rally.active) {
      this.rally.age += dt;
      if (this.rally.age >= this.rally.life) {
        this.rally.active = false;
        this.rally.group.visible = false;
      } else {
        const fadeIn = Math.min(1, this.rally.age / 0.45);
        const fadeOut = Math.min(1, (this.rally.life - this.rally.age) / 1.8);
        const env = fadeIn * fadeOut;
        const pulse = 0.84 + 0.16 * Math.sin(elapsed * 4.2);
        this.rally.beamMat.opacity = 0.56 * env * pulse;
        this.rally.coreMat.opacity = 0.72 * env * pulse;
        this.rally.group.rotation.y = elapsed * 0.65;

        for (let k = 0; k < this.rally.ripples.length; k++) {
          const phase = (elapsed * 0.55 + k * 0.5) % 1.0;
          this.rally.ripples[k].scale.setScalar(0.8 + phase * 3.8);
          this.rally.rippleMats[k].opacity = (1 - phase) * 0.75 * env;
        }
      }
    }
  }
}
