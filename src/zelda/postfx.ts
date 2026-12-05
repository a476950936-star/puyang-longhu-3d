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
    varying vec2 vUv;

    float readLinearDepth(vec2 coord) {
      float fragCoordZ = texture2D(tDepth, coord).x;
      float viewZ = perspectiveDepthToViewZ(fragCoordZ, uCameraNear, uCameraFar);
      return -viewZ;
    }

    vec3 readNormal(vec2 coord) {
      return texture2D(tNormal, coord).xyz * 2.0 - 1.0;
    }

    void main() {
      vec4 sceneSample = texture2D(tDiffuse, vUv);
      vec3 col = sceneSample.rgb;

      if (uOutlineEnabled > 0.5) {
        vec2 texel = 1.0 / max(uResolution, vec2(1.0));
        float dC = readLinearDepth(vUv);

        // 3x3 Sobel 深度边缘与法线边缘检测
        float dTL = readLinearDepth(vUv + vec2(-texel.x,  texel.y));
        float dT  = readLinearDepth(vUv + vec2(     0.0,  texel.y));
        float dTR = readLinearDepth(vUv + vec2( texel.x,  texel.y));
        float dL  = readLinearDepth(vUv + vec2(-texel.x,      0.0));
        float dR  = readLinearDepth(vUv + vec2( texel.x,      0.0));
        float dBL = readLinearDepth(vUv + vec2(-texel.x, -texel.y));
        float dB  = readLinearDepth(vUv + vec2(     0.0, -texel.y));
        float dBR = readLinearDepth(vUv + vec2( texel.x, -texel.y));

        float gxD = -dTL - 2.0 * dL - dBL + dTR + 2.0 * dR + dBR;
        float gyD = -dTL - 2.0 * dT - dTR + dBL + 2.0 * dB + dBR;
        float depthEdge = length(vec2(gxD, gyD)) / max(dC, 1.0);

        vec3 nTL = readNormal(vUv + vec2(-texel.x,  texel.y));
        vec3 nT  = readNormal(vUv + vec2(     0.0,  texel.y));
        vec3 nTR = readNormal(vUv + vec2( texel.x,  texel.y));
        vec3 nL  = readNormal(vUv + vec2(-texel.x,      0.0));
        vec3 nR  = readNormal(vUv + vec2( texel.x,      0.0));
        vec3 nBL = readNormal(vUv + vec2(-texel.x, -texel.y));
        vec3 nB  = readNormal(vUv + vec2(     0.0, -texel.y));
        vec3 nBR = readNormal(vUv + vec2( texel.x, -texel.y));

        vec3 gxN = -nTL - 2.0 * nL - nBL + nTR + 2.0 * nR + nBR;
        vec3 gyN = -nTL - 2.0 * nT - nTR + nBL + 2.0 * nB + nBR;
        float normalEdge = sqrt(dot(gxN, gxN) + dot(gyN, gyN));

        float edgeD = smoothstep(0.95, 2.00, depthEdge);
        float edgeN = smoothstep(0.62, 1.15, normalEdge);
        float distFade = 1.0 - smoothstep(140.0, 420.0, dC);
        float edge = max(edgeD, edgeN) * distFade;

        // 极轻柔蓝灰线描（绝不产生生硬黑边）
        vec3 lineCol = col * 0.64 + vec3(0.08, 0.11, 0.20);
        col = mix(col, lineCol, edge * 0.24);
      }

      // 塞尔达动漫调色：饱和度提升 + 高光暖化 + 柔和边缘暗角
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(luma), col, 1.12);
      col += vec3(0.025, 0.015, -0.010) * smoothstep(0.55, 0.95, luma) * (1.0 - uNightFactor);

      vec2 centered = vUv - 0.5;
      float vignette = 1.0 - dot(centered, centered) * 0.28;
      col *= mix(1.0, clamp(vignette, 0.72, 1.0), 0.52);

      gl_FragColor = vec4(max(col, vec3(0.0)), sceneSample.a);
    }
  `,
};

/**
 * 塞尔达风格化后处理管线：
 * 1. Layer 0 法线+深度预渲染 -> ToonCompositePass 3x3 Sobel 柔和彩色描边 + 动漫调色
 * 2. 克制 Bloom + 动态对焦 BokehPass + OutputPass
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

    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.12, 0.35, 0.95);
    this.composer.addPass(this.bloomPass);

    this.bokehPass = new BokehPass(scene, camera, {
      focus: 65.0,
      aperture: 0.000052,
      maxblur: 0.0018,
    });
    this.composer.addPass(this.bokehPass);

    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);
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
    this.bokehPass.enabled = enabled;
  }

  public isDofEnabled(): boolean {
    return this.dofEnabled;
  }

  public update(focusDistance: number, nightFactor: number): void {
    this.toonPass.uniforms['uNightFactor'].value = nightFactor;
    this.toonPass.uniforms['uCameraNear'].value = this.camera.near;
    this.toonPass.uniforms['uCameraFar'].value = this.camera.far;

    if (this.dofEnabled) {
      const uniforms = this.bokehPass.uniforms as Record<string, THREE.IUniform>;
      uniforms['focus'].value = THREE.MathUtils.clamp(focusDistance, 15, 220);
      uniforms['aperture'].value = 0.000052;
      uniforms['maxblur'].value = 0.0018;
    }

    const nightT = THREE.MathUtils.smoothstep(nightFactor, 0.4, 0.95);
    this.bloomPass.strength = THREE.MathUtils.lerp(0.12, 0.35, nightT);
    this.bloomPass.threshold = THREE.MathUtils.lerp(0.95, 0.85, nightT);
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
    // 1. 仅 Layer 0 法线+深度预渲染（天空/云/草海/水面/雨丝放 Layer 1 不参与描边）
    const prevTarget = this.renderer.getRenderTarget();
    const prevOverride = this.scene.overrideMaterial;
    const prevBg = this.scene.background;
    const prevFog = this.scene.fog;
    const prevMask = this.camera.layers.mask;

    this.camera.layers.set(0);
    this.scene.overrideMaterial = this.normalMat;
    this.scene.background = null;
    this.scene.fog = null;

    this.renderer.setRenderTarget(this.gBuffer);
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);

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
