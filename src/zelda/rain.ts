import * as THREE from 'three';

const RAIN_COUNT = 2100;
const SNOW_COUNT = 1400;
const BOX_HALF_X = 145;
const BOX_HALF_Z = 145;
const BOX_HEIGHT = 96;

function createSnowflakeTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  g.addColorStop(0.45, 'rgba(240, 248, 255, 0.85)');
  g.addColorStop(1.0, 'rgba(240, 248, 255, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 动态雨雪天气粒子系统（Layer 1，不参与卡通描边）：
 * - 春/夏/秋：定长 Float32Array + THREE.LineSegments 高速斜雨丝
 * - 冬季：1400 颗柔光圆点漫天飘雪，零每帧 GC
 */
export class RainWeatherSystem {
  private readonly lines: THREE.LineSegments;
  private readonly positions: Float32Array;
  private readonly speeds: Float32Array;
  private readonly material: THREE.LineBasicMaterial;

  private readonly snowPoints: THREE.Points;
  private readonly snowPositions: Float32Array;
  private readonly snowSpeeds: Float32Array;
  private readonly snowMaterial: THREE.PointsMaterial;

  private enabled = false;
  private factor = 0;
  private winterFactor = 0;
  private elapsed = 0;

  constructor(scene: THREE.Scene) {
    this.positions = new Float32Array(RAIN_COUNT * 6);
    this.speeds = new Float32Array(RAIN_COUNT);

    for (let i = 0; i < RAIN_COUNT; i++) {
      const seedA = ((i * 73.13) % 1 + 1) % 1;
      const seedB = ((i * 191.37) % 1 + 1) % 1;
      const seedC = ((i * 317.71) % 1 + 1) % 1;
      const x = (seedA * 2 - 1) * BOX_HALF_X;
      const y = seedB * BOX_HEIGHT;
      const z = (seedC * 2 - 1) * BOX_HALF_Z;
      const len = 3.4 + (i % 5) * 0.55;
      const base = i * 6;
      this.positions[base] = x;
      this.positions[base + 1] = y;
      this.positions[base + 2] = z;
      this.positions[base + 3] = x + 0.38;
      this.positions[base + 4] = y + len;
      this.positions[base + 5] = z + 0.16;
      this.speeds[i] = 62 + (i % 7) * 3.5;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));

    this.material = new THREE.LineBasicMaterial({
      color: '#d6e8f8',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: true,
    });

    this.lines = new THREE.LineSegments(geo, this.material);
    this.lines.layers.set(1);
    this.lines.frustumCulled = false;
    this.lines.visible = false;
    this.lines.renderOrder = 25;
    scene.add(this.lines);

    // 冬季飘雪粒子
    this.snowPositions = new Float32Array(SNOW_COUNT * 3);
    this.snowSpeeds = new Float32Array(SNOW_COUNT);
    for (let i = 0; i < SNOW_COUNT; i++) {
      const sA = ((i * 61.73) % 1 + 1) % 1;
      const sB = ((i * 139.21) % 1 + 1) % 1;
      const sC = ((i * 271.93) % 1 + 1) % 1;
      this.snowPositions[i * 3] = (sA * 2 - 1) * BOX_HALF_X;
      this.snowPositions[i * 3 + 1] = sB * BOX_HEIGHT;
      this.snowPositions[i * 3 + 2] = (sC * 2 - 1) * BOX_HALF_Z;
      this.snowSpeeds[i] = 5.5 + (i % 6) * 0.85;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(this.snowPositions, 3));
    this.snowMaterial = new THREE.PointsMaterial({
      map: createSnowflakeTexture(),
      color: '#ffffff',
      size: 1.45,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: true,
    });
    this.snowPoints = new THREE.Points(snowGeo, this.snowMaterial);
    this.snowPoints.layers.set(1);
    this.snowPoints.frustumCulled = false;
    this.snowPoints.visible = false;
    this.snowPoints.renderOrder = 25;
    scene.add(this.snowPoints);
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setWinterFactor(winter: number): void {
    this.winterFactor = THREE.MathUtils.clamp(winter, 0, 1);
  }

  public getFactor(): number {
    return this.factor;
  }

  public update(dt: number, camPos: THREE.Vector3, nightFactor: number): number {
    this.elapsed += dt;
    const target = this.enabled ? 1.0 : 0.0;
    const blend = Math.min(1, dt * 3.2);
    this.factor = THREE.MathUtils.lerp(this.factor, target, blend);

    if (this.factor < 0.01) {
      this.lines.visible = false;
      this.material.opacity = 0;
      this.snowPoints.visible = false;
      this.snowMaterial.opacity = 0;
      return 0;
    }

    const minX = camPos.x - BOX_HALF_X;
    const maxX = camPos.x + BOX_HALF_X;
    const minZ = camPos.z - BOX_HALF_Z;
    const maxZ = camPos.z + BOX_HALF_Z;
    const spanX = BOX_HALF_X * 2;
    const spanZ = BOX_HALF_Z * 2;

    const rainWeight = this.factor * (1.0 - this.winterFactor);
    const snowWeight = this.factor * this.winterFactor;

    // 1. 雨丝更新
    if (rainWeight > 0.01) {
      this.lines.visible = true;
      this.material.opacity = rainWeight * THREE.MathUtils.lerp(0.46, 0.32, nightFactor);
      const windX = -8.5 * dt;
      const windZ = -3.4 * dt;
      const posAttr = this.lines.geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = this.positions;

      for (let i = 0; i < RAIN_COUNT; i++) {
        const base = i * 6;
        const dy = -this.speeds[i] * dt;
        let x0 = arr[base] + windX;
        let y0 = arr[base + 1] + dy;
        let z0 = arr[base + 2] + windZ;
        const len = 3.4 + (i % 5) * 0.55;

        if (y0 < 0.2) y0 += BOX_HEIGHT;
        while (x0 < minX) x0 += spanX;
        while (x0 > maxX) x0 -= spanX;
        while (z0 < minZ) z0 += spanZ;
        while (z0 > maxZ) z0 -= spanZ;

        arr[base] = x0;
        arr[base + 1] = y0;
        arr[base + 2] = z0;
        arr[base + 3] = x0 + 0.36;
        arr[base + 4] = y0 + len;
        arr[base + 5] = z0 + 0.14;
      }
      posAttr.needsUpdate = true;
    } else {
      this.lines.visible = false;
      this.material.opacity = 0;
    }

    // 2. 雪花更新
    if (snowWeight > 0.01) {
      this.snowPoints.visible = true;
      this.snowMaterial.opacity = snowWeight * THREE.MathUtils.lerp(0.88, 0.72, nightFactor);
      const sAttr = this.snowPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
      const sArr = this.snowPositions;

      for (let i = 0; i < SNOW_COUNT; i++) {
        const b = i * 3;
        const swayX = Math.sin(this.elapsed * 1.3 + i * 0.7) * 2.2 * dt;
        const swayZ = Math.cos(this.elapsed * 1.1 + i * 0.5) * 1.8 * dt;
        let sx = sArr[b] + swayX - 1.2 * dt;
        let sy = sArr[b + 1] - this.snowSpeeds[i] * dt;
        let sz = sArr[b + 2] + swayZ;

        if (sy < 0.2) sy += BOX_HEIGHT;
        while (sx < minX) sx += spanX;
        while (sx > maxX) sx -= spanX;
        while (sz < minZ) sz += spanZ;
        while (sz > maxZ) sz -= spanZ;

        sArr[b] = sx;
        sArr[b + 1] = sy;
        sArr[b + 2] = sz;
      }
      sAttr.needsUpdate = true;
    } else {
      this.snowPoints.visible = false;
      this.snowMaterial.opacity = 0;
    }

    return this.factor;
  }
}
