import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const ToonCompositeShader = {
  uniforms: {
    tDiffuse: { value: null },
    tNormal: { value: null },
    tDepth: { value: null },
    uResolution: { value: new THREE.Vector2(1440, 900) },
    uCameraNear: { value: 1.0 },
    uCameraFar: { value: 3200.0 },
    uNightFactor: { value: 0.0 },
    uOutlineEnabled: { value: 1.0 },
    uTiltShift: { value: 1.0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    #include <packing>
    uniform sampler2D tDiffuse;
    uniform sampler2D tNormal;
    uniform sampler2D tDepth;
    uniform vec2 uResolution;
    uniform float uCameraNear;
    uniform float uCameraFar;
    uniform float uNightFactor;
    uniform float uOutlineEnabled;
    uniform float uTiltShift;
    varying vec2 vUv;

    float readLinearDepth(vec2 coord) {
      float fragCoordZ = texture2D(tDepth, coord).x;
      float viewZ = perspectiveDepthToViewZ(fragCoordZ, uCameraNear, uCameraFar);
      return -viewZ;
    }

    void main() {
      vec4 sceneSample = texture2D(tDiffuse, vUv);
      vec3 col = sceneSample.rgb;

      // 1. 轻柔微缩模型移轴景深（仅虚化画面极上下边缘，营造实体沙盘纵深感）
      if (uTiltShift > 0.5) {
        float topBlur = smoothstep(0.81, 0.99, vUv.y);
        float botBlur = smoothstep(0.15, 0.01, vUv.y);
        float blurAmt = max(topBlur, botBlur);
        if (blurAmt > 0.01) {
          vec2 stepUv = (1.0 / max(uResolution, vec2(1.0))) * (2.6 * blurAmt);
          vec3 bCol = col * 0.28;
          bCol += texture2D(tDiffuse, clamp(vUv + vec2(stepUv.x, stepUv.y), 0.001, 0.999)).rgb * 0.18;
          bCol += texture2D(tDiffuse, clamp(vUv + vec2(-stepUv.x, stepUv.y), 0.001, 0.999)).rgb * 0.18;
          bCol += texture2D(tDiffuse, clamp(vUv + vec2(stepUv.x, -stepUv.y), 0.001, 0.999)).rgb * 0.18;
          bCol += texture2D(tDiffuse, clamp(vUv + vec2(-stepUv.x, -stepUv.y), 0.001, 0.999)).rgb * 0.18;
          col = mix(col, bCol, blurAmt * 0.85);
        }
      }

      // 2. 12 采样旋转 Poisson SSAO 环境光遮蔽（仅针对真实接触角/墙脚/桥洞暗部，严格截断远距防黑晕）
      if (uOutlineEnabled > 0.5) {
        float dC = readLinearDepth(vUv);
        if (dC > 2.2 && dC < 440.0) {
          float angle = fract(sin(dot(vUv * uResolution, vec2(12.9898, 78.233))) * 43758.5453) * 6.2831853;
          float cs = cos(angle);
          float sn = sin(angle);
          float aspect = uResolution.x / max(uResolution.y, 1.0);
          float rad = clamp(18.0 / max(dC, 8.0), 0.0045, 0.022);
          float occ = 0.0;

          vec2 taps[12];
          taps[0]  = vec2( 0.35,  0.12);
          taps[1]  = vec2(-0.28,  0.34);
          taps[2]  = vec2(-0.42, -0.18);
          taps[3]  = vec2( 0.16, -0.44);
          taps[4]  = vec2( 0.68,  0.42);
          taps[5]  = vec2(-0.56,  0.58);
          taps[6]  = vec2(-0.74, -0.35);
          taps[7]  = vec2( 0.52, -0.66);
          taps[8]  = vec2( 0.92, -0.14);
          taps[9]  = vec2(-0.12,  0.94);
          taps[10] = vec2(-0.88,  0.22);
          taps[11] = vec2( 0.24,  0.88);

          for (int i = 0; i < 12; i++) {
            vec2 o = taps[i];
            vec2 ro = vec2(o.x * cs - o.y * sn, o.x * sn + o.y * cs) * rad;
            ro.x /= aspect;
            vec2 sUv = clamp(vUv + ro, vec2(0.001), vec2(0.999));
            float dS = readLinearDepth(sUv);
            if (dS < 1800.0) {
              float diff = dC - dS;
              float contrib = smoothstep(0.18, 0.65, diff) * (1.0 - smoothstep(2.4, 7.8, diff));
              occ += contrib;
            }
          }

          float ao = clamp(occ / 7.5, 0.0, 1.0);
          float aoFade = smoothstep(2.2, 5.5, dC) * (1.0 - smoothstep(250.0, 440.0, dC));
          vec3 aoTint = mix(col * vec3(0.56, 0.62, 0.78), col * 0.68, uNightFactor);
          col = mix(col, aoTint, ao * aoFade * 0.44);
        }
      }

      // 3. 柔光微缩调色：清亮饱和度微抬 + 阳光暖吻高光 + 极轻柔边缘暗角
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(luma), col, 1.08);
      col += vec3(0.020, 0.014, -0.008) * smoothstep(0.58, 0.95, luma) * (1.0 - uNightFactor);

      vec2 centered = vUv - 0.5;
      float vignette = 1.0 - dot(centered, centered) * 0.22;
      col *= mix(1.0, clamp(vignette, 0.78, 1.0), 0.48);

      gl_FragColor = vec4(max(col, vec3(0.0)), sceneSample.a);
    }
  `,
};

/**
 * 柔光 PBR 微缩模型后处理管线：
 * 1. 全景深度预渲染 -> ToonCompositePass 12-tap SSAO 环境光遮蔽 + 微缩移轴虚化 + 柔光调色
 * 2. 克制 Bloom + OutputPass
 */
export class PostProcessingPipeline {
  public readonly composer: EffectComposer;
  private readonly renderPass: RenderPass;
  private readonly toonPass: ShaderPass;
  private readonly bloomPass: UnrealBloomPass;
  private readonly bokehPass: BokehPass;
  private readonly outputPass: OutputPass;

  private readonly normalMat = new THREE.MeshNormalMaterial();
  private gBuffer: THREE.WebGLRenderTarget;
  private aoSkipObjects: THREE.Object3D[] = [];
  private outlineScale = 1.0;
  private dofEnabled = true;
  private viewportW = 1440;
  private viewportH = 900;
  private currentDpr = 1;

  constructor(
    private readonly renderer: THREE.WebGLRenderer,
    private readonly scene: THREE.Scene,
    private readonly camera: THREE.PerspectiveCamera,
    width: number,
    height: number
  ) {
    this.viewportW = width;
    this.viewportH = height;

    this.gBuffer = this.createGBuffer(width, height);

    this.composer = new EffectComposer(renderer);
    this.composer.setSize(width, height);

    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);

    this.toonPass = new ShaderPass(ToonCompositeShader);
    this.toonPass.uniforms['tNormal'].value = this.gBuffer.texture;
    this.toonPass.uniforms['tDepth'].value = this.gBuffer.depthTexture;
    this.toonPass.uniforms['uCameraNear'].value = camera.near;
    this.toonPass.uniforms['uCameraFar'].value = camera.far;
    this.composer.addPass(this.toonPass);

    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.14, 0.42, 0.92);
    this.composer.addPass(this.bloomPass);

    this.bokehPass = new BokehPass(scene, camera, {
      focus: 65.0,
      aperture: 0.000052,
      maxblur: 0.0018,
    });
    this.bokehPass.enabled = false;
    this.composer.addPass(this.bokehPass);

    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);
  }

  public setAoSkipObjects(objs: THREE.Object3D[]): void {
    this.aoSkipObjects = objs;
  }

  private createGBuffer(w: number, h: number): THREE.WebGLRenderTarget {
    const rw = Math.max(2, Math.round(w));
    const rh = Math.max(2, Math.round(h));
    const depthTexture = new THREE.DepthTexture(rw, rh);
    depthTexture.type = THREE.UnsignedIntType;
    depthTexture.minFilter = THREE.NearestFilter;
    depthTexture.magFilter = THREE.NearestFilter;

    return new THREE.WebGLRenderTarget(rw, rh, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      depthTexture,
    });
  }

  public setOutlineScale(scale: number): void {
    const next = THREE.MathUtils.clamp(scale, 0.25, 1.0);
    if (Math.abs(next - this.outlineScale) < 0.01) return;
    this.outlineScale = next;
    this.rebuildGBuffer();
  }

  private rebuildGBuffer(): void {
    const rw = Math.max(2, Math.round(this.viewportW * this.currentDpr * this.outlineScale));
    const rh = Math.max(2, Math.round(this.viewportH * this.currentDpr * this.outlineScale));
    const old = this.gBuffer;
    this.gBuffer = this.createGBuffer(rw, rh);
    this.toonPass.uniforms['tNormal'].value = this.gBuffer.texture;
    this.toonPass.uniforms['tDepth'].value = this.gBuffer.depthTexture;
    this.toonPass.uniforms['uResolution'].value.set(rw, rh);
    old.dispose();
  }

  public setDofEnabled(enabled: boolean): void {
    this.dofEnabled = enabled;
    this.bokehPass.enabled = false;
    this.toonPass.uniforms['uTiltShift'].value = enabled ? 1.0 : 0.0;
  }

  public isDofEnabled(): boolean {
    return this.dofEnabled;
  }

  public update(_focusDistance: number, nightFactor: number): void {
    this.toonPass.uniforms['uNightFactor'].value = nightFactor;
    this.toonPass.uniforms['uCameraNear'].value = this.camera.near;
    this.toonPass.uniforms['uCameraFar'].value = this.camera.far;
    this.toonPass.uniforms['uTiltShift'].value = this.dofEnabled ? 1.0 : 0.0;

    const nightT = THREE.MathUtils.smoothstep(nightFactor, 0.4, 0.95);
    this.bloomPass.strength = THREE.MathUtils.lerp(0.14, 0.34, nightT);
    this.bloomPass.threshold = THREE.MathUtils.lerp(0.92, 0.85, nightT);
    this.bloomPass.enabled = this.bloomPass.strength > 0.01;
  }

  public resize(width: number, height: number, pixelRatio: number): void {
    this.viewportW = width;
    this.viewportH = height;
    this.currentDpr = pixelRatio;
    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(width, height);
    this.bloomPass.setSize(width, height);
    this.rebuildGBuffer();
  }

  public render(): void {
    // 1. 渲染全场景实体深度至 gBuffer（跳过天空/云/星空/水体）供 SSAO 环境光遮蔽使用
    const prevTarget = this.renderer.getRenderTarget();
    const prevOverride = this.scene.overrideMaterial;
    const prevBg = this.scene.background;
    const prevFog = this.scene.fog;
    const prevMask = this.camera.layers.mask;
    const prevVis = this.aoSkipObjects.map((o) => o.visible);

    for (let i = 0; i < this.aoSkipObjects.length; i++) {
      this.aoSkipObjects[i].visible = false;
    }

    this.camera.layers.enable(0);
    this.camera.layers.enable(1);
    this.scene.overrideMaterial = this.normalMat;
    this.scene.background = null;
    this.scene.fog = null;

    this.renderer.setRenderTarget(this.gBuffer);
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);

    for (let i = 0; i < this.aoSkipObjects.length; i++) {
      this.aoSkipObjects[i].visible = prevVis[i];
    }
    this.camera.layers.mask = prevMask;
    this.scene.overrideMaterial = prevOverride;
    this.scene.background = prevBg;
    this.scene.fog = prevFog;
    this.renderer.setRenderTarget(prevTarget);

    // 2. 主合成渲染
    this.composer.render();
  }

  public dispose(): void {
    this.gBuffer.dispose();
    this.normalMat.dispose();
    this.bokehPass.dispose();
    this.bloomPass.dispose();
    this.outputPass.dispose();
    this.composer.dispose();
  }
}
