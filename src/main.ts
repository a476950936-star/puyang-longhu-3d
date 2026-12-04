import './styles.css';
import * as THREE from 'three';
import { TimeOfDaySystem, type ShadowResolution } from './zelda/sky';
import { RainWeatherSystem } from './zelda/rain';
import { SeasonSystem, parseSeasonId, type SeasonId } from './zelda/season';
import { PostProcessingPipeline } from './zelda/postfx';
import { AmbientAudioController } from './core/ambientAudio';
import { createLonghuWorld } from './zelda/world';
import { PlayHud } from './zelda/playHud';
import { CinemaDirector } from './camera/cinemaDirector';
import { LandscapeVideoRecorder } from './camera/videoRecorder';
import { BottomCapsuleBar, type QualityTier } from './ui/bottomBar';

interface QualityConfig {
  maxDpr: number;
  shadowSize: ShadowResolution;
  reflRes: number;
  reflSkip: number;
  fullParticles: boolean;
  defaultDof: boolean;
}

const QUALITY_CONFIGS: Record<QualityTier, QualityConfig> = {
  smooth: { maxDpr: 1.5, shadowSize: 1024, reflRes: 256, reflSkip: 2, fullParticles: false, defaultDof: false },
  standard: { maxDpr: 1.75, shadowSize: 2048, reflRes: 512, reflSkip: 1, fullParticles: true, defaultDof: false },
  high: { maxDpr: 2.0, shadowSize: 2048, reflRes: 640, reflSkip: 1, fullParticles: true, defaultDof: true },
  ultra: { maxDpr: 2.0, shadowSize: 4096, reflRes: 1024, reflSkip: 1, fullParticles: true, defaultDof: true },
};

const QUALITY_ORDER: QualityTier[] = ['smooth', 'standard', 'high', 'ultra'];

/**
 * 河南濮阳「龙湖」三段式混合管线 3D 样板间主入口
 */
function bootstrap(): void {
  const container = document.getElementById('canvas-container')!;
  const capsuleEl = document.getElementById('bottom-capsule')!;
  const recIndicator = document.getElementById('record-indicator')!;
  const recText = document.getElementById('record-text')!;
  const restoreUiBtn = document.getElementById('restore-ui-btn')!;

  const params = new URLSearchParams(window.location.search);
  const initialView = params.get('view') ?? 'panorama';
  const initialHours = params.has('time') ? parseFloat(params.get('time')!) : 16.5; // 默认 16:30 黄金时刻
  const initialSeason = parseSeasonId(params.get('season'));
  const initialPlayMode = params.get('mode') === 'play';
  const isMobile = window.innerWidth < 768;

  const requestedQuality = params.get('quality') as QualityTier | null;
  let qualityTier: QualityTier =
    requestedQuality && QUALITY_ORDER.includes(requestedQuality)
      ? requestedQuality
      : isMobile
        ? 'smooth'
        : 'high';

  let currentHours = Number.isFinite(initialHours) ? initialHours : 16.5;
  let timePlaying = false;
  let fogScale = 1.0;
  let rainEnabled = params.get('rain') === '1';
  let activePreset = initialView;
  let playMode = false;
  const seasonSystem = new SeasonSystem(initialSeason);

  if (params.get('ui') === '0') {
    document.body.classList.add('ui-hidden');
  }

  const getPixelRatio = () => Math.min(window.devicePixelRatio || 1, QUALITY_CONFIGS[qualityTier].maxDpr);

  // 1. WebGLRenderer（NeutralToneMapping 适配动漫清透高饱和卡通渲染）
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });
  renderer.setPixelRatio(getPixelRatio());
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // 2. 场景与摄影机（启用 Layer 0 描边实体 + Layer 1 草海/云/水/雨丝）
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 1.0, 3200);
  camera.layers.enable(1);

  // 3. 24h 日照、物理天空与节流 PMREM + 雨雪景天气
  const todSystem = new TimeOfDaySystem(renderer, scene);
  todSystem.setFogDensityScale(fogScale);
  todSystem.setShadowCoverage(270, 15, -10);
  todSystem.setSeason(seasonSystem.getState());
  const rainSystem = new RainWeatherSystem(scene);
  rainSystem.setEnabled(rainEnabled);
  rainSystem.setWinterFactor(seasonSystem.getState().weights.winter);
  if (rainEnabled) todSystem.setRainFactor(1.0);

  // 4. 电影级后处理（末尾必加 OutputPass）
  const postPipeline = new PostProcessingPipeline(
    renderer,
    scene,
    camera,
    window.innerWidth,
    window.innerHeight
  );
  postPipeline.resize(window.innerWidth, window.innerHeight, getPixelRatio());

  // 5. 构建龙湖《塞尔达》风格开放世界
  const longhuScene = createLonghuWorld();
  scene.add(longhuScene.root);

  // 6. 摄影运镜导演与环境音效
  const director = new CinemaDirector(camera, renderer.domElement);
  const ambientAudio = new AmbientAudioController();
  longhuScene.player.bindAudio(ambientAudio);

  function snapThirdPersonCamera(dist = 15, height = 6.8): void {
    const p = longhuScene.player.position;
    const camPos = new THREE.Vector3(p.x + 8.5, p.y + height, p.z + dist * 0.85);
    const lookTarget = new THREE.Vector3(p.x, p.y + 1.85, p.z);
    director.snapToPose(camPos, lookTarget);
  }

  function setPlayMode(enabled: boolean): void {
    playMode = enabled;
    director.setPlayMode(enabled);
    longhuScene.player.setPlayMode(enabled);
    if (enabled) {
      snapThirdPersonCamera();
    }
    bottomBar.sync({ playMode, cinemaEnabled: false });
    playHud.sync(longhuScene.player.getSnapshot());
  }

  // 应用画质档位
  function applyQualityTier(tier: QualityTier, syncDofToTier = true): void {
    qualityTier = tier;
    const cfg = QUALITY_CONFIGS[tier];
    todSystem.setShadowMapSize(cfg.shadowSize);
    longhuScene.setWaterQuality(cfg.reflRes, cfg.reflSkip, cfg.fullParticles);
    postPipeline.setOutlineScale(tier === 'smooth' ? 0.5 : 1.0);
    if (syncDofToTier && params.get('dof') !== '0') {
      postPipeline.setDofEnabled(cfg.defaultDof);
    }
    applyViewportSize();
  }

  // 切换快捷视角
  function selectPreset(key: string, immediate = false): void {
    if (playMode) {
      setPlayMode(false);
    }
    const preset = longhuScene.presets.find((p) => p.key === key) ?? longhuScene.presets[0];
    activePreset = preset.key;
    director.setAutoCinema(false);

    if (preset.key === 'raft') {
      const pPos = new THREE.Vector3();
      const pTarget = new THREE.Vector3();
      longhuScene.getDragonRaftCameraPose(pPos, pTarget);
      if (immediate) {
        director.snapToPose(pPos, pTarget);
      } else {
        director.flyToPose(pPos, pTarget);
      }
      director.setFollowRaft(true);
    } else {
      director.setFollowRaft(false);
      if (immediate) {
        director.snapToPose(preset.pos, preset.target);
      } else {
        director.flyToPose(preset.pos, preset.target);
      }
    }
    bottomBar.sync({ activePreset, cinemaEnabled: false });
  }

  // 7. 视口自适应
  function applyViewportSize(): void {
    const dpr = getPixelRatio();
    const w = window.innerWidth;
    const h = window.innerHeight;
    const aspect = w / Math.max(1, h);
    // 桌面端微扩至 48° 广角全景，手机竖屏自动补偿水平视野，确保左侧行政大厅与右侧南岸住宅楼同时入框
    camera.fov = aspect < 1 ? THREE.MathUtils.clamp(48 / Math.pow(aspect, 0.38), 48, 72) : 48;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.domElement.style.width = `${w}px`;
    renderer.domElement.style.height = `${h}px`;
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    postPipeline.resize(w, h, dpr);
  }
  window.addEventListener('resize', applyViewportSize);

  // 8. 零弹窗整页合成横屏录屏（实时录入 3D 画面 + 左上角濮阳字标 + 底部全部开关按钮与滑块 + 鼠标点击轨迹）
  const videoRecorder = new LandscapeVideoRecorder(renderer.domElement, {
    onStatusChange(recording, text) {
      recIndicator.hidden = !recording;
      recText.textContent = text;
      bottomBar.sync({ recording });
    },
  });
  recIndicator.addEventListener('click', () => {
    if (videoRecorder.active) videoRecorder.stop();
  });

  // 8b. 「点哪里看哪里」射线点击聚焦（单击平滑转向，双击飞抵近景）+ 地面金色涟漪反馈环
  const raycaster = new THREE.Raycaster();
  raycaster.layers.enableAll();
  const pointerNdc = new THREE.Vector2();
  const focusRingMat = new THREE.MeshBasicMaterial({
    color: '#ffd27a',
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const focusRing = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.55, 32), focusRingMat);
  focusRing.rotation.x = -Math.PI / 2;
  focusRing.visible = false;
  focusRing.renderOrder = 30;
  scene.add(focusRing);
  let focusRingAnim = 0;

  let pointerDownX = 0;
  let pointerDownY = 0;
  let pointerDownTime = 0;
  let lastClickTime = 0;

  function pickAndFocus(clientX: number, clientY: number, closeUp: boolean): void {
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(longhuScene.root.children, true);
    const validHit = hits.find(
      (h) =>
        h.object.visible &&
        !(h.object instanceof THREE.Points) &&
        !(h.object instanceof THREE.LineSegments) &&
        h.object !== focusRing &&
        h.distance > 2.0 &&
        h.distance < 1100
    );
    if (!validHit) return;

    if (playMode) {
      longhuScene.player.setMoveTarget(validHit.point);
    } else {
      director.focusOnPoint(validHit.point, closeUp);
      bottomBar.sync({ cinemaEnabled: false });
    }

    focusRing.position.set(validHit.point.x, validHit.point.y + 0.18, validHit.point.z);
    focusRing.scale.setScalar(0.6);
    focusRing.visible = true;
    focusRingAnim = 1.0;
  }

  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    pointerDownX = e.clientX;
    pointerDownY = e.clientY;
    pointerDownTime = performance.now();
  });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (e.button !== 0) return;
    const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
    const holdMs = performance.now() - pointerDownTime;
    // 仅当纯点击（非拖拽旋转/平移）时触发「点哪里看哪里」
    if (dist < 5 && holdMs < 320) {
      const now = performance.now();
      const isDouble = now - lastClickTime < 340;
      lastClickTime = now;
      pickAndFocus(e.clientX, e.clientY, isDouble);
    }
  });

  // 9. 游玩模式专属极简 HUD 与底部悬浮胶囊控制台
  const appEl = document.getElementById('app')!;
  const playHud = new PlayHud(appEl, {
    onExecuteAction(id) {
      if (id === 'ferry') longhuScene.player.triggerFerry();
      else longhuScene.player.triggerPrimaryAction();
    },
    onFireworkSingle() {
      longhuScene.player.triggerFirework();
    },
    onFireworkShow() {
      longhuScene.player.triggerFireworkShow();
    },
    onSelectFireworkStyle(style) {
      longhuScene.player.setFireworkStyle(style);
      playHud.sync(longhuScene.player.getSnapshot());
    },
    onTeleport(place) {
      longhuScene.player.teleportTo(place);
      snapThirdPersonCamera(15, 7.2);
      playHud.sync(longhuScene.player.getSnapshot());
    },
    onRecallBoat() {
      longhuScene.player.recallRowboat();
    },
    onSetNightTime() {
      currentHours = 21.0;
      timePlaying = false;
      todSystem.update(currentHours, true);
      bottomBar.sync({ hours: currentHours, timePlaying: false });
    },
    onNightFireworkView() {
      currentHours = 21.0;
      timePlaying = false;
      todSystem.update(currentHours, true);
      bottomBar.sync({ hours: currentHours, timePlaying: false });
      director.flyToPose(new THREE.Vector3(156, 16, 48), new THREE.Vector3(268, 22, -40), 0.9);
    },
    onJoystickMove(nx, ny) {
      longhuScene.player.setJoystick(nx, ny);
    },
    onJump() {
      longhuScene.player.jump();
    },
  });

  const bottomBar = new BottomCapsuleBar(
    capsuleEl,
    longhuScene.presets.map((p) => ({ key: p.key, label: p.label, mobileLabel: p.mobileLabel })),
    {
      activePreset,
      playMode,
      hours: currentHours,
      timePlaying,
      seasonValue: seasonSystem.getTargetValue(),
      fogScale,
      dofEnabled: QUALITY_CONFIGS[qualityTier].defaultDof,
      rainEnabled,
      cinemaEnabled: false,
      qualityTier,
      bgmEnabled: false,
      recording: false,
    },
    {
      onSelectPreset(key) {
        selectPreset(key, false);
      },
      onTogglePlayMode() {
        setPlayMode(!playMode);
      },
      onTimeChange(hours) {
        currentHours = hours;
        if (timePlaying) {
          timePlaying = false;
          bottomBar.sync({ timePlaying: false });
        }
      },
      onToggleTimePlay() {
        timePlaying = !timePlaying;
        bottomBar.sync({ timePlaying });
      },
      onSeasonChange(seasonValue) {
        seasonSystem.snap(seasonValue);
      },
      onCycleSeason() {
        const nextIdx = (Math.round(seasonSystem.getTargetValue()) + 1) % 4;
        seasonSystem.setTarget(nextIdx);
        bottomBar.sync({ seasonValue: nextIdx });
      },
      onFogChange(scale) {
        fogScale = scale;
        todSystem.setFogDensityScale(fogScale);
      },
      onToggleDof() {
        const next = !postPipeline.isDofEnabled();
        postPipeline.setDofEnabled(next);
        bottomBar.sync({ dofEnabled: next });
      },
      onToggleRain() {
        rainEnabled = !rainEnabled;
        rainSystem.setEnabled(rainEnabled);
        bottomBar.sync({ rainEnabled });
      },
      onToggleCinema() {
        if (playMode) setPlayMode(false);
        const next = !director.isAutoCinema();
        director.setAutoCinema(next);
        bottomBar.sync({ cinemaEnabled: next });
      },
      onCycleQuality() {
        const idx = QUALITY_ORDER.indexOf(qualityTier);
        const nextTier = QUALITY_ORDER[(idx + 1) % QUALITY_ORDER.length];
        applyQualityTier(nextTier, true);
        bottomBar.sync({
          qualityTier: nextTier,
          dofEnabled: postPipeline.isDofEnabled(),
        });
      },
      onToggleBgm() {
        const next = ambientAudio.toggle();
        bottomBar.sync({ bgmEnabled: next });
      },
      onToggleHideUi() {
        document.body.classList.toggle('ui-hidden');
      },
      onToggleRecord() {
        videoRecorder.toggle();
      },
    }
  );

  // 初始化画质与初始视角（或直接进入游玩模式）
  applyQualityTier(qualityTier, true);
  if (params.get('dof') === '0') {
    postPipeline.setDofEnabled(false);
  }
  bottomBar.sync({ dofEnabled: postPipeline.isDofEnabled() });
  selectPreset(initialView, true);
  if (initialPlayMode) {
    setPlayMode(true);
  }

  // 快捷键 H 一键隐藏/显示全部 UI，数字 1-5 快速切视角
  window.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement) return;
    if (e.key === 'h' || e.key === 'H') {
      document.body.classList.toggle('ui-hidden');
    } else if (e.key >= '1' && e.key <= '5') {
      const idx = parseInt(e.key, 10) - 1;
      const preset = longhuScene.presets[idx];
      if (preset) selectPreset(preset.key, false);
    }
  });
  restoreUiBtn.addEventListener('click', () => {
    document.body.classList.remove('ui-hidden');
  });

  // 暴露调试句柄（用于自动化截图验证与开发调试）
  (window as unknown as Record<string, unknown>).__longhuApp = {
    setView: (key: string) => selectPreset(key, true),
    setTime: (h: number) => {
      currentHours = h;
      todSystem.update(currentHours, true);
      bottomBar.sync({ hours: currentHours });
    },
    setSeason: (s: SeasonId | number) => {
      const st = seasonSystem.snap(s);
      todSystem.setSeason(st);
      rainSystem.setWinterFactor(st.weights.winter);
      bottomBar.sync({ seasonValue: st.value });
    },
    setPlayMode: (enabled: boolean) => setPlayMode(Boolean(enabled)),
    teleportPlayer: (place: 'dock' | 'island' | 'plaza') => {
      if (!playMode) setPlayMode(true);
      longhuScene.player.teleportTo(place);
      snapThirdPersonCamera(15, 7.2);
    },
    triggerAction: (kind: 'primary' | 'ferry' | 'firework' | 'show') => {
      if (kind === 'ferry') longhuScene.player.triggerFerry();
      else if (kind === 'firework') longhuScene.player.triggerFirework();
      else if (kind === 'show') longhuScene.player.triggerFireworkShow();
      else longhuScene.player.triggerPrimaryAction();
    },
    setQuality: (tier: QualityTier) => {
      if (QUALITY_ORDER.includes(tier)) {
        applyQualityTier(tier, true);
        bottomBar.sync({ qualityTier: tier, dofEnabled: postPipeline.isDofEnabled() });
      }
    },
    setRain: (enabled: boolean) => {
      rainEnabled = Boolean(enabled);
      rainSystem.setEnabled(rainEnabled);
      bottomBar.sync({ rainEnabled });
    },
    setCamera: (px: number, py: number, pz: number, tx: number, ty: number, tz: number) => {
      director.setFollowRaft(false);
      director.setAutoCinema(false);
      director.snapToPose(new THREE.Vector3(px, py, pz), new THREE.Vector3(tx, ty, tz));
    },
    toggleUi: () => document.body.classList.toggle('ui-hidden'),
    getPlayState: () => longhuScene.player.getSnapshot(),
    getState: () => ({
      activePreset,
      playMode,
      season: seasonSystem.getState().activeId,
      hours: currentHours,
      qualityTier,
      rainEnabled,
      shadowSize: todSystem.getShadowMapSize(),
      exposure: renderer.toneMappingExposure,
      stats: longhuScene.getStats(),
    }),
  };

  // 10. 零额外分配 60 FPS 渲染主循环
  const clock = new THREE.Clock();
  let elapsed = 0;

  todSystem.update(currentHours, true);

  function animate(): void {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    elapsed += dt;

    if (timePlaying) {
      currentHours = (currentHours + dt * 0.85) % 24;
      bottomBar.sync({ hours: currentHours });
    }

    const seasonState = seasonSystem.update(dt);
    todSystem.setSeason(seasonState);
    rainSystem.setWinterFactor(seasonState.weights.winter);

    if (focusRingAnim > 0) {
      focusRingAnim = Math.max(0, focusRingAnim - dt * 1.55);
      const p = 1.0 - focusRingAnim;
      focusRing.scale.setScalar(0.6 + p * 2.4);
      focusRingMat.opacity = focusRingAnim * 0.85;
      if (focusRingAnim <= 0) focusRing.visible = false;
    }

    const playerWake = longhuScene.player.update(dt, elapsed, camera, director.controls.target);
    longhuScene.setPlayerWake(playerWake);

    director.update(dt, longhuScene);

    const todState = todSystem.update(currentHours, false, elapsed);
    const rainFactor = rainSystem.update(dt, camera.position, todState.nightFactor);
    todSystem.setRainFactor(rainFactor);
    renderer.toneMappingExposure = todState.recommendedExposure;
    longhuScene.update(elapsed, dt, todState, rainFactor, seasonState);
    if (playMode) {
      playHud.sync(longhuScene.player.getSnapshot());
    }
    if (longhuScene.preRender) {
      longhuScene.preRender(renderer, scene, camera);
    }

    const focusDist = camera.position.distanceTo(director.controls.target);
    postPipeline.update(focusDist, todState.nightFactor);
    postPipeline.render();
    videoRecorder.captureFrame();
  }

  animate();
}

bootstrap();
