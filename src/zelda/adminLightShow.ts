import * as THREE from 'three';
import { ADMIN_CENTER_ORIGIN } from './layout';

export interface AdminLightShowHandle {
  readonly group: THREE.Group;
  readonly aoSkipObjects: THREE.Object3D[];
  update: (elapsed: number, nightFactor: number) => void;
  cycleProgram: () => number;
  setProgramIndex: (index: number) => void;
  getProgramIndex: () => number;
}

const PROGRAM_COUNT = 4;
const PROGRAM_DURATION = 9.0;

/** 创建垂直渐隐探照光束透明贴图 */
function createBeamTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 256, 0, 0);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.92)');
  grad.addColorStop(0.22, 'rgba(220, 240, 255, 0.52)');
  grad.addColorStop(0.65, 'rgba(180, 225, 255, 0.16)');
  grad.addColorStop(1.0, 'rgba(160, 215, 255, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 256);

  // 横向柔和渐变避免圆柱接缝硬边
  ctx.globalCompositeOperation = 'destination-in';
  const hGrad = ctx.createLinearGradient(0, 0, 64, 0);
  hGrad.addColorStop(0, 'rgba(255,255,255,0.65)');
  hGrad.addColorStop(0.5, 'rgba(255,255,255,1)');
  hGrad.addColorStop(1, 'rgba(255,255,255,0.65)');
  ctx.fillStyle = hGrad;
  ctx.fillRect(0, 0, 64, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * 濮阳市政服务中心夜间外立面灯光秀：
 * - 512×256 动态离屏 Canvas 纹理（仅夜间更新，约 16fps 节流）
 * - 主帆楼弧面、东侧裙楼幕墙、圆形大厅环幕三面同步
 * - 4 道屋顶缓扫探照光束 + 轮廓脉冲灯带
 */
export function createAdminLightShow(): AdminLightShowHandle {
  const group = new THREE.Group();
  group.position.copy(ADMIN_CENTER_ORIGIN);
  group.scale.setScalar(1.28);

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const canvasTex = new THREE.CanvasTexture(canvas);
  canvasTex.colorSpace = THREE.SRGBColorSpace;
  canvasTex.wrapS = THREE.RepeatWrapping;
  canvasTex.wrapT = THREE.ClampToEdgeWrapping;

  const facadeMat = new THREE.MeshBasicMaterial({
    map: canvasTex,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  // 1. 主帆楼南向弧面 LED 幕墙
  const sailFacade = new THREE.Mesh(
    new THREE.CylinderGeometry(8.2, 13.5, 42, 32, 1, true, -Math.PI * 0.36, Math.PI * 0.72),
    facadeMat
  );
  sailFacade.position.set(14, 37, -6);

  // 2. 东侧附楼南向立面幕墙
  const annexFacade = new THREE.Mesh(new THREE.PlaneGeometry(16.6, 36), facadeMat);
  annexFacade.position.set(36, 23, 0.75);

  // 3. 圆形大厅环形彩屏腰线
  const rotundaFacade = new THREE.Mesh(
    new THREE.CylinderGeometry(18.15, 18.15, 2.4, 32, 1, true, -Math.PI * 0.42, Math.PI * 0.68),
    facadeMat
  );
  rotundaFacade.position.set(-26, 10.6, 12);

  group.add(sailFacade, annexFacade, rotundaFacade);

  // 4. 屋檐脉冲 LED 轮廓灯带
  const trimMat = new THREE.MeshBasicMaterial({
    color: '#ffd478',
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const rotundaTrim = new THREE.Mesh(new THREE.TorusGeometry(18.0, 0.22, 8, 40), trimMat);
  rotundaTrim.rotation.x = Math.PI * 0.5;
  rotundaTrim.position.set(-26, 13.5, 12);

  const annexTrim = new THREE.Mesh(new THREE.BoxGeometry(17.8, 0.32, 16.2), trimMat);
  annexTrim.position.set(36, 44.1, -8);

  const sailCrownRing = new THREE.Mesh(new THREE.TorusGeometry(7.9, 0.24, 8, 32), trimMat);
  sailCrownRing.rotation.x = Math.PI * 0.5;
  sailCrownRing.position.set(14, 67.6, -6);

  group.add(rotundaTrim, annexTrim, sailCrownRing);

  // 5. 4 道夜空旋转探照光束（底部轴心）
  const beamGeo = new THREE.CylinderGeometry(4.2, 0.55, 78, 16, 1, true);
  beamGeo.translate(0, 39, 0);
  const beamTex = createBeamTexture();
  const beamSpecs: Array<{
    pos: [number, number, number];
    color: string;
    phase: number;
    baseTiltZ: number;
    baseTiltX: number;
  }> = [
    { pos: [-26, 15, 12], color: '#78d5ff', phase: 0.0, baseTiltZ: 0.24, baseTiltX: 0.16 },
    { pos: [14, 67, -6], color: '#ffd67a', phase: 1.7, baseTiltZ: -0.22, baseTiltX: 0.18 },
    { pos: [14, 67, -6], color: '#9ee4ff', phase: 3.4, baseTiltZ: 0.22, baseTiltX: 0.14 },
    { pos: [36, 44, -8], color: '#ff96c8', phase: 4.9, baseTiltZ: -0.25, baseTiltX: 0.16 },
  ];

  const beams = beamSpecs.map((spec) => {
    const mat = new THREE.MeshBasicMaterial({
      color: spec.color,
      map: beamTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(beamGeo, mat);
    mesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
    group.add(mesh);
    return { mesh, mat, spec };
  });

  group.traverse((obj) => {
    obj.layers.set(1);
    obj.frustumCulled = false;
  });

  let manualOffset = 0;
  let lastProgramIdx = 0;
  let lastDrawTime = -1;

  function drawProgram(programIdx: number, elapsed: number): void {
    const W = 512;
    const H = 256;
    ctx.clearRect(0, 0, W, H);

    if (programIdx === 0) {
      // 节目 0：金青流光波浪 + 腾跃金龙剪影与龙珠
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#071c3a');
      bg.addColorStop(0.55, '#0b3866');
      bg.addColorStop(1, '#10507a');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      for (let w = 0; w < 4; w++) {
        ctx.beginPath();
        const baseY = 175 + w * 18;
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 16) {
          const y = baseY + Math.sin(x * 0.022 + elapsed * (2.1 + w * 0.35) + w * 1.4) * 14;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fillStyle = w % 2 === 0 ? 'rgba(64, 214, 255, 0.24)' : 'rgba(255, 206, 102, 0.22)';
        ctx.fill();
      }

      // 游动金龙躯干与光珠
      const dragonX = ((elapsed * 95) % (W + 240)) - 120;
      const dragonY = 92 + Math.sin(elapsed * 2.4) * 20;
      for (let s = 14; s >= 0; s--) {
        const sx = dragonX - s * 13;
        const sy = dragonY + Math.sin(elapsed * 4.5 - s * 0.48) * 16;
        const r = s === 0 ? 15 : Math.max(4, 13 - s * 0.65);
        const g = ctx.createRadialGradient(sx, sy, 1, sx, sy, r * 1.6);
        g.addColorStop(0, s === 0 ? '#fff6c8' : '#ffd159');
        g.addColorStop(0.55, 'rgba(255, 168, 42, 0.88)');
        g.addColorStop(1, 'rgba(255, 140, 20, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sx, sy, r * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      const px = dragonX + 34;
      const py = dragonY - 12 + Math.cos(elapsed * 3.8) * 6;
      const pg = ctx.createRadialGradient(px, py, 1, px, py, 20);
      pg.addColorStop(0, '#ffffff');
      pg.addColorStop(0.4, '#7cf0ff');
      pg.addColorStop(1, 'rgba(100, 220, 255, 0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(px, py, 20, 0, Math.PI * 2);
      ctx.fill();
    } else if (programIdx === 1) {
      // 节目 1：靛蓝绯红节庆幕墙 + 金色滚动字牌
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#1c1248');
      bg.addColorStop(0.5, '#4b1644');
      bg.addColorStop(1, '#1a275c');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(255, 210, 112, 0.24)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 10; i++) {
        const rx = ((i * 64 + elapsed * 42) % (W + 64)) - 32;
        ctx.beginPath();
        ctx.moveTo(rx, 0);
        ctx.lineTo(rx - 44, H);
        ctx.stroke();
      }

      ctx.save();
      ctx.font = 'bold 34px "Microsoft YaHei", "PingFang SC", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = '#ffaa2b';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#ffe596';
      const msg = '中华龙都 · 河南濮阳 · 龙湖欢迎您   ';
      const scrollX = W - ((elapsed * 115) % (W + 520));
      ctx.fillText(msg, scrollX, H * 0.46);
      ctx.fillText(msg, scrollX + 520, H * 0.46);
      ctx.restore();

      for (let b = 0; b < 16; b++) {
        const bx = b * 32 + 6;
        const bh = 18 + Math.abs(Math.sin(elapsed * 4.2 + b * 0.5)) * 42;
        ctx.fillStyle = b % 2 === 0 ? 'rgba(255, 198, 92, 0.65)' : 'rgba(255, 108, 148, 0.6)';
        ctx.fillRect(bx, H - bh, 20, bh);
      }
    } else if (programIdx === 2) {
      // 节目 2：蓝紫金极光丝带 + 底部跳动音浪光柱
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#0a1438');
      bg.addColorStop(1, '#1c1042');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const ribbonColors = ['rgba(86, 224, 255, 0.48)', 'rgba(176, 118, 255, 0.42)', 'rgba(255, 208, 102, 0.45)'];
      for (let r = 0; r < 3; r++) {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 12) {
          const y = 78 + r * 30 + Math.sin(x * 0.018 + elapsed * (1.8 + r * 0.5) + r * 2.1) * 28;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineWidth = 18;
        ctx.strokeStyle = ribbonColors[r];
        ctx.stroke();
      }

      for (let i = 0; i < 24; i++) {
        const h = 16 + Math.abs(Math.sin(elapsed * 5.2 + i * 0.45)) * 70;
        const barGrad = ctx.createLinearGradient(0, H - h, 0, H);
        barGrad.addColorStop(0, '#8ce8ff');
        barGrad.addColorStop(1, '#7c5cff');
        ctx.fillStyle = barGrad;
        ctx.fillRect(i * 21 + 3, H - h, 14, h);
      }
    } else {
      // 节目 3：金色礼花矩阵与闪烁星海网格
      ctx.fillStyle = '#091229';
      ctx.fillRect(0, 0, W, H);

      for (let b = 0; b < 4; b++) {
        const cycle = (elapsed * 0.55 + b * 0.25) % 1.0;
        const cx = 80 + b * 116;
        const cy = 64 + (b % 2) * 52;
        const rad = cycle * 74;
        const alpha = Math.max(0, 1 - cycle);
        const rays = 14;
        for (let k = 0; k < rays; k++) {
          const ang = (k / rays) * Math.PI * 2 + b * 0.4;
          const sx = cx + Math.cos(ang) * rad;
          const sy = cy + Math.sin(ang) * rad;
          ctx.fillStyle = k % 2 === 0
            ? `rgba(255, 224, 128, ${alpha.toFixed(2)})`
            : `rgba(116, 226, 255, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.fillStyle = 'rgba(255, 232, 168, 0.35)';
      for (let gx = 16; gx < W; gx += 32) {
        for (let gy = 18; gy < H; gy += 32) {
          const tw = 0.5 + 0.5 * Math.sin(elapsed * 3.2 + gx * 0.1 + gy * 0.2);
          ctx.globalAlpha = 0.2 + tw * 0.65;
          ctx.fillRect(gx - 2, gy - 2, 4, 4);
        }
      }
      ctx.globalAlpha = 1;
    }

    canvasTex.needsUpdate = true;
  }

  function update(elapsed: number, nightFactor: number): void {
    const glow = THREE.MathUtils.smoothstep(nightFactor, 0.14, 0.85);
    const active = glow > 0.01;
    group.visible = active;
    if (!active) return;

    const autoIdx = Math.floor(elapsed / PROGRAM_DURATION);
    lastProgramIdx = (autoIdx + manualOffset) % PROGRAM_COUNT;

    // 约 16fps 节流重绘幕墙离屏贴图，省电流畅
    if (elapsed - lastDrawTime >= 0.06 || lastDrawTime < 0) {
      drawProgram(lastProgramIdx, elapsed);
      lastDrawTime = elapsed;
    }

    facadeMat.opacity = glow * 0.92;
    const pulse = 0.68 + 0.32 * Math.sin(elapsed * 2.8);
    trimMat.opacity = glow * 0.85 * pulse;
    const hueShift = (lastProgramIdx * 0.16 + elapsed * 0.03) % 1.0;
    trimMat.color.setHSL(0.08 + Math.sin(hueShift * Math.PI * 2) * 0.07, 0.9, 0.68);

    for (let i = 0; i < beams.length; i++) {
      const b = beams[i];
      b.mat.opacity = glow * (0.28 + 0.08 * Math.sin(elapsed * 1.9 + b.spec.phase));
      b.mesh.rotation.z = b.spec.baseTiltZ * Math.sin(elapsed * 0.55 + b.spec.phase);
      b.mesh.rotation.x = b.spec.baseTiltX * Math.cos(elapsed * 0.42 + b.spec.phase);
    }
  }

  return {
    group,
    aoSkipObjects: [group],
    update,
    cycleProgram() {
      manualOffset = (manualOffset + 1) % PROGRAM_COUNT;
      lastDrawTime = -1;
      lastProgramIdx = (lastProgramIdx + 1) % PROGRAM_COUNT;
      return lastProgramIdx;
    },
    setProgramIndex(index: number) {
      const target = ((Math.floor(index) % PROGRAM_COUNT) + PROGRAM_COUNT) % PROGRAM_COUNT;
      const delta = (target - lastProgramIdx + PROGRAM_COUNT) % PROGRAM_COUNT;
      manualOffset = (manualOffset + delta) % PROGRAM_COUNT;
      lastProgramIdx = target;
      lastDrawTime = -1;
    },
    getProgramIndex() {
      return lastProgramIdx;
    },
  };
}
