import './styles.css';
import * as THREE from 'three';
import { TimeOfDaySystem, type ShadowResolution } from './zelda/sky';
import { RainWeatherSystem } from './zelda/rain';
import { SeasonSystem, SEASON_LABELS, parseSeasonId, type SeasonId } from './zelda/season';
import { PostProcessingPipeline } from './zelda/postfx';
import { AmbientAudioController } from './core/ambientAudio';
import { createLonghuWorld } from './zelda/world';
import { PlayHud } from './zelda/playHud';
import { DroneController, type DroneCameraMode } from './zelda/drone';
import { DroneHud } from './zelda/droneHud';
import { CinemaDirector } from './camera/cinemaDirector';
import { LandscapeVideoRecorder } from './camera/videoRecorder';
import { RightControlDock, type DockSection, type QualityTier } from './ui/rightDock';
import { LanternModal } from './ui/lanternModal';
import { MultiplayerPanel } from './ui/multiplayerPanel';
import { PostcardModal } from './ui/postcardModal';
import { EntryCover } from './ui/entryCover';
import { WardrobeStudio } from './ui/wardrobeStudio';
import { WorldMapModal } from './ui/worldMapModal';
import { HERO_PALETTES, MP_EMOTES, MultiplayerClient, type MpEmoteId } from './multiplayer/multiplayerClient';
import { randomizeAvatarConfig, type AvatarConfig } from './zelda/avatarConfig';
import { decodeLanternsFromParam, type LanternKind, type LanternStyleIndex } from './zelda/lanterns';
import { FIREWORK_STYLE_LABELS } from './zelda/fireworks';
import type { DrivableBoatKind } from './zelda/player';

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
 * 河南濮阳「龙湖」《塞尔达》/宫崎骏风 3D 开放世界主入口
 */
function bootstrap(): void {
  const container = document.getElementById('canvas-container')!;
  const rightDockEl = document.getElementById('right-dock')!;
  const recIndicator = document.getElementById('record-indicator')!;
  const recText = document.getElementById('record-text')!;
  const restoreUiBtn = document.getElementById('restore-ui-btn')!;

  const params = new URLSearchParams(window.location.search);
  const initialView = params.get('view') ?? 'panorama';
  const initialHours = params.has('time') ? parseFloat(params.get('time')!) : 15.75; // 默认 15:45 黄金暖阳斜影时刻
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

  let currentHours = Number.isFinite(initialHours) ? initialHours : 15.75;
  let timePlaying = false;
  let fogScale = 1.0;
  let rainEnabled = params.get('rain') === '1';
  let activePreset = initialView;
  let activeSection: DockSection = 'overview';
  let playMode = false;
  let droneMode = false;
  let coverMode = false;
  let wardrobeMode = false;
  let wardrobeCamFocus: 'full' | 'shoes' = 'full';
  let wardrobeTargetYaw = 0.22;
  let wardrobeCurrentYaw = 0.22;
  let wardrobeDragging = false;
  let wardrobeLastX = 0;
  const wardrobeCamPos = new THREE.Vector3();
  const wardrobeLookTarget = new THREE.Vector3();
  const seasonSystem = new SeasonSystem(initialSeason);

  if (params.get('ui') === '0') {
    document.body.classList.add('ui-hidden');
  }

  const getPixelRatio = () => Math.min(window.devicePixelRatio || 1, QUALITY_CONFIGS[qualityTier].maxDpr);

  // 1. WebGLRenderer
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

  // 2. 场景与摄影机（启用 Layer 0 描边实体 + Layer 1 建筑/植被/天空/云/水/主角）
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 1.0, 3200);
  camera.layers.enable(1);

  // 3. 24h 日照、湛蓝晴空、大白云与雨雪天气
  const todSystem = new TimeOfDaySystem(renderer, scene);
  todSystem.setFogDensityScale(fogScale);
  todSystem.setShadowCoverage(270, 15, -10);
  todSystem.setSeason(seasonSystem.getState());
  const rainSystem = new RainWeatherSystem(scene);
  rainSystem.setEnabled(rainEnabled);
  rainSystem.setWinterFactor(seasonSystem.getState().weights.winter);
  if (rainEnabled) todSystem.setRainFactor(1.0);

  // 4. 后处理管线
  const postPipeline = new PostProcessingPipeline(
    renderer,
    scene,
    camera,
    window.innerWidth,
    window.innerHeight
  );
  postPipeline.resize(window.innerWidth, window.innerHeight, getPixelRatio());

  // 5. 构建龙湖开放世界 + 四旋翼无人机
  const longhuScene = createLonghuWorld();
  scene.add(longhuScene.root);
  function refreshAoSkipObjects(): void {
    postPipeline.setAoSkipObjects([
      todSystem.skyDome,
      todSystem.cloudRing,
      todSystem.starField,
      ...longhuScene.aoSkipObjects,
      ...longhuScene.remotePlayers.aoSkipObjects,
    ]);
  }
  refreshAoSkipObjects();

  const drone = new DroneController(renderer.domElement);
  scene.add(drone.group);

  // 6. 摄影运镜导演与环境音效
  const director = new CinemaDirector(camera, renderer.domElement);
  const ambientAudio = new AmbientAudioController();
  longhuScene.player.bindAudio(ambientAudio);
  drone.bindAudio(ambientAudio);

  function snapThirdPersonCamera(dist = 15, height = 5.0): void {
    const p = longhuScene.player.position;
    const camPos = new THREE.Vector3(p.x + 8.5, p.y + height, p.z + dist * 0.85);
    const lookTarget = new THREE.Vector3(p.x, p.y + 2.6, p.z);
    director.snapToPose(camPos, lookTarget);
  }

  function syncAllDockModes(): void {
    rightDock.sync({
      activeSection,
      droneMode,
      bikeMode: playMode && longhuScene.player.isRidingBike(),
      boatMode: playMode && longhuScene.player.isDrivingBoat(),
      ridingDragon: playMode && longhuScene.player.isRidingDragon(),
      flashlightOn: playMode && longhuScene.player.isFlashlightOn(),
      activeBoatKind: longhuScene.player.getBoatKind(),
      playMode,
      onlineCount: multiplayer ? multiplayer.getSnapshot().onlineCount : 1,
      cinemaEnabled: director.isAutoCinema(),
    });
  }

  function setDockSection(section: DockSection): void {
    activeSection = section;
    if (section === 'overview') {
      if (droneMode) setDroneMode(false);
      if (playMode) setPlayMode(false);
      selectPreset(activePreset, false);
    } else if (!playMode) {
      setPlayMode(true);
    } else {
      syncAllDockModes();
    }
  }

  function returnToWalkMode(): void {
    if (droneMode) setDroneMode(false);
    if (!playMode) {
      playMode = true;
      director.setPlayMode(true);
      longhuScene.player.setPlayMode(true);
    }
    if (longhuScene.player.isRidingBike()) {
      longhuScene.player.dismountBike();
    }
    if (longhuScene.player.isDrivingBoat()) {
      longhuScene.player.toggleBoatFromToolbar();
    }
    if (longhuScene.player.isRidingDragon()) {
      longhuScene.player.goWaitOrBoardDragonRaft();
    }
    activeSection = 'play';
    snapThirdPersonCamera();
    syncAllDockModes();
    playHud.sync(longhuScene.player.getSnapshot());
  }

  function setDroneMode(enabled: boolean): void {
    if (droneMode === enabled) return;
    droneMode = enabled;
    director.setDroneMode(enabled);
    if (enabled) {
      activeSection = 'play';
      if (longhuScene.player.isRidingBike()) {
        longhuScene.player.dismountBike();
      }
      drone.launchFrom(longhuScene.player.position, longhuScene.player.heroGroup.rotation.y);
      longhuScene.player.setDronePiloting(true, drone.position);
    } else {
      drone.landAndExit();
      longhuScene.player.setDronePiloting(false);
      if (playMode) {
        snapThirdPersonCamera();
      } else {
        const preset = longhuScene.presets.find((p) => p.key === activePreset) ?? longhuScene.presets[0];
        director.flyToPose(preset.pos, preset.target, 0.75);
      }
    }
    syncAllDockModes();
    droneHud.sync(drone.getSnapshot());
    playHud.sync(longhuScene.player.getSnapshot());
  }

  drone.setOnExit(() => {
    setDroneMode(false);
  });

  function setPlayMode(enabled: boolean): void {
    if (enabled && droneMode) {
      setDroneMode(false);
    }
    playMode = enabled;
    activeSection = enabled ? 'play' : 'overview';
    director.setPlayMode(enabled);
    longhuScene.player.setPlayMode(enabled);
    if (enabled) {
      snapThirdPersonCamera();
    }
    syncAllDockModes();
    playHud.sync(longhuScene.player.getSnapshot());
  }

  function toggleBikeMode(): void {
    if (droneMode) {
      setDroneMode(false);
    }
    activeSection = 'play';
    if (!playMode) {
      playMode = true;
      director.setPlayMode(true);
      longhuScene.player.setPlayMode(true);
    }
    longhuScene.player.toggleBikeFromToolbar();
    snapThirdPersonCamera(13.5, 5.8);
    syncAllDockModes();
    playHud.sync(longhuScene.player.getSnapshot());
  }

  function toggleBoatMode(kind?: DrivableBoatKind): void {
    if (droneMode) {
      setDroneMode(false);
    }
    activeSection = 'play';
    if (!playMode) {
      playMode = true;
      director.setPlayMode(true);
      longhuScene.player.setPlayMode(true);
    }
    longhuScene.player.toggleBoatFromToolbar(kind);
    snapThirdPersonCamera(14.5, 6.2);
    syncAllDockModes();
    playHud.sync(longhuScene.player.getSnapshot());
  }

  function feedFishAndBirds(): void {
    const origin = playMode ? longhuScene.player.position : new THREE.Vector3(78, 1.3, 46);
    const yaw = playMode ? longhuScene.player.heroGroup.rotation.y : Math.PI;
    longhuScene.feeding.throwFood(origin, yaw, ambientAudio);
    multiplayer.sendEvent({ kind: 'feed', x: origin.x, y: origin.y, z: origin.z, yaw });
  }
  longhuScene.player.setFeedHandler(feedFishAndBirds);
  longhuScene.player.setMultiplayerEventHandlers({
    onFirework(pos, style) {
      multiplayer.sendEvent({ kind: 'firework', x: pos.x, y: pos.y, z: pos.z, style });
    },
    onFireworkShow(pos) {
      multiplayer.sendEvent({ kind: 'firework_show', x: pos.x, y: pos.y, z: pos.z });
    },
    onBikeBell(pos) {
      multiplayer.sendEvent({ kind: 'bike_bell', x: pos.x, z: pos.z });
    },
    onHighFivePeer(peer) {
      executeLocalHighFive(peer.id, peer.name, peer.x, peer.y, peer.z);
    },
    onFishCatch(fish) {
      multiplayer.sendEvent({ kind: 'catch', category: 'fish', name: fish.name, rarity: fish.rarity });
      multiplayer.pushSystemFeed(`🎣 我钓到了【${fish.rarity}】${fish.name}！`);
    },
    onToggleHoldHand(peer) {
      if (!peer) {
        releaseLocalHoldHand();
      } else {
        startLocalHoldHand(peer.id, peer.name);
      }
    },
    onTriggerDuoPose(peer) {
      executeLocalDuoPose(peer.id, peer.name);
    },
    onBoardCoopBoat(peer) {
      boardLocalCoopBoat(peer.id, peer.name);
    },
    onLeaveCoopBoat(captainId) {
      const snap = multiplayer.getSnapshot();
      const cap = snap.peers.find((p) => p.id === captainId);
      multiplayer.sendEvent({
        kind: 'boat_coop',
        captainId,
        captainName: cap?.name ?? '好友',
        passengerId: multiplayer.selfId,
        passengerName: snap.selfName,
        active: false,
      });
      multiplayer.pushSystemFeed(`⚓ 我离开了「${cap?.name ?? '好友'}」的游船`);
    },
    onBoostCoopBoat(captainId) {
      const snap = multiplayer.getSnapshot();
      multiplayer.sendEvent({ kind: 'boat_boost', captainId, boosterName: snap.selfName });
      multiplayerPanel.showSelfBubble('⚡ 同心加速！', 2200);
      playHud.showNotice('⚡ 双人同心踩踏板，游船加速前进！');
    },
  });

  function toggleFlashlightHunt(forceOn?: boolean): void {
    if (droneMode) setDroneMode(false);
    const next = typeof forceOn === 'boolean' ? forceOn : !longhuScene.player.isFlashlightOn();
    if (next) {
      activeSection = 'play';
      if (!playMode) {
        playMode = true;
        director.setPlayMode(true);
        longhuScene.player.setPlayMode(true);
        snapThirdPersonCamera(14, 5.4);
      }
      if (longhuScene.player.isRidingBike()) longhuScene.player.dismountBike();
      if (longhuScene.player.isDrivingBoat()) longhuScene.player.toggleBoatFromToolbar();
      if (longhuScene.player.isRidingDragon()) longhuScene.player.goWaitOrBoardDragonRaft();

      if (currentHours >= 6 && currentHours < 18.5) {
        currentHours = 21.5;
        timePlaying = false;
        const st = seasonSystem.snap('summer');
        todSystem.setSeason(st);
        rainSystem.setWinterFactor(st.weights.winter);
        todSystem.update(currentHours, true);
        rightDock.sync({ hours: currentHours, timePlaying: false, seasonValue: st.value });
      }
      longhuScene.player.setFlashlightOn(true);
      playHud.showNotice('🔦 夏夜手电已开启！照向湖边树干寻找金蝉（知了猴），按 [F] 捉住！');
    } else {
      longhuScene.player.setFlashlightOn(false);
      if (playMode) playHud.showNotice('🔦 已收起手电筒');
    }
    syncAllDockModes();
    playHud.sync(longhuScene.player.getSnapshot());
  }

  longhuScene.player.setFlashlightToggleHandler(() => toggleFlashlightHunt());
  longhuScene.player.setCicadaCatchHandler((res) => {
    playHud.showNotice(`🪲 【${res.tier.rarity}】捉到一只 ${res.tier.name}！（累计 ${res.totalCaught} 只）`);
    multiplayer.sendEvent({ kind: 'catch', category: 'cicada', name: res.tier.name, rarity: res.tier.rarity });
    multiplayer.pushSystemFeed(`🪲 我照到了【${res.tier.rarity}】${res.tier.name}！`);
    playHud.sync(longhuScene.player.getSnapshot());
  });

  function frameLanternById(id: string, immediate = false): void {
    if (droneMode) setDroneMode(false);
    if (playMode) setPlayMode(false);
    const pPos = new THREE.Vector3();
    const pTarget = new THREE.Vector3();
    if (longhuScene.lanterns.getLanternCameraPose(id, pPos, pTarget)) {
      director.setFollowRaft(false);
      director.setAutoCinema(false);
      if (immediate) director.snapToPose(pPos, pTarget);
      else director.flyToPose(pPos, pTarget, 0.85);
      rightDock.sync({ cinemaEnabled: false });
    }
  }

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

  function selectPreset(key: string, immediate = false): void {
    if (droneMode) {
      setDroneMode(false);
    }
    if (playMode) {
      setPlayMode(false);
    }
    activeSection = 'overview';
    const preset = longhuScene.presets.find((p) => p.key === key) ?? longhuScene.presets[0];
    activePreset = preset.key;
    director.setAutoCinema(false);

    if (preset.key === 'raft') {
      const pPos = new THREE.Vector3();
      const pTarget = new THREE.Vector3();
      longhuScene.getDragonRaftCameraPose(pPos, pTarget);
      if (immediate) director.snapToPose(pPos, pTarget);
      else director.flyToPose(pPos, pTarget);
      director.setFollowRaft(true);
    } else {
      director.setFollowRaft(false);
      if (immediate) director.snapToPose(preset.pos, preset.target);
      else director.flyToPose(preset.pos, preset.target);
    }
    rightDock.sync({ activeSection: 'overview', activePreset, cinemaEnabled: false });
  }

  function applyViewportSize(): void {
    const dpr = getPixelRatio();
    const w = window.innerWidth;
    const h = window.innerHeight;
    const aspect = w / Math.max(1, h);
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

  const videoRecorder = new LandscapeVideoRecorder(renderer.domElement, {
    onStatusChange(recording, text) {
      recIndicator.hidden = !recording;
      recText.textContent = text;
      rightDock.sync({ recording });
    },
  });
  recIndicator.addEventListener('click', () => {
    if (videoRecorder.active) videoRecorder.stop();
  });

  // 射线点击聚焦 / 点击移动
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
    if (droneMode || coverMode || wardrobeMode) return;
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
      rightDock.sync({ cinemaEnabled: false });
    }

    focusRing.position.set(validHit.point.x, validHit.point.y + 0.18, validHit.point.z);
    focusRing.scale.setScalar(0.6);
    focusRing.visible = true;
    focusRingAnim = 1.0;
  }

  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    if (wardrobeMode) {
      wardrobeDragging = true;
      wardrobeLastX = e.clientX;
      return;
    }
    pointerDownX = e.clientX;
    pointerDownY = e.clientY;
    pointerDownTime = performance.now();
  });
  window.addEventListener('pointermove', (e) => {
    if (!wardrobeMode || !wardrobeDragging) return;
    const dx = e.clientX - wardrobeLastX;
    wardrobeLastX = e.clientX;
    wardrobeTargetYaw += dx * 0.012;
  });
  window.addEventListener('pointerup', () => {
    wardrobeDragging = false;
  });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (e.button !== 0 || wardrobeMode || coverMode) return;
    const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
    const holdMs = performance.now() - pointerDownTime;
    if (dist < 5 && holdMs < 320) {
      const now = performance.now();
      const isDouble = now - lastClickTime < 340;
      lastClickTime = now;
      pickAndFocus(e.clientX, e.clientY, isDouble);
    }
  });

  // 7. 游玩 HUD、无人机取景 HUD、祈愿放灯弹窗、多人联机面板、进入封面、3D换装间与右侧悬浮操控栏
  const appEl = document.getElementById('app')!;
  let multiplayerPanel!: MultiplayerPanel;
  let rightDock!: RightControlDock;
  let entryCover!: EntryCover;
  let wardrobeStudio!: WardrobeStudio;
  let pendingPostcardCapture = false;
  const tmpFxPos = new THREE.Vector3();

  function formatHoursLabel(hours: number): string {
    const norm = ((hours % 24) + 24) % 24;
    const h = Math.floor(norm);
    const m = Math.floor((norm - h) * 60);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  function hashSeatSlot(id: string): number {
    let h = 0;
    for (let i = 0; i < id.length; i++) {
      h = (h * 31 + id.charCodeAt(i)) | 0;
    }
    return Math.abs(h) % 9;
  }

  function executeLocalHighFive(targetId: string, targetName: string, tx: number, ty: number, tz: number): void {
    const myPos = longhuScene.player.position;
    const mx = (myPos.x + tx) * 0.5;
    const my = Math.max(myPos.y, ty);
    const mz = (myPos.z + tz) * 0.5;
    tmpFxPos.set(mx, my, mz);
    longhuScene.socialFx.spawnHighFiveBurst(tmpFxPos);
    longhuScene.remotePlayers.triggerPeerEmote(targetId, 'cheer');
    longhuScene.remotePlayers.setPeerChat(targetId, '🤝 击掌欢呼！');
    multiplayerPanel.showSelfBubble(`🤝 与 ${targetName} 击掌！`, 3600);
    ambientAudio.playHighFiveChime();
    const totalHf = multiplayer.incrementHighFiveCount();
    multiplayer.sendEvent({ kind: 'highfive', targetId, targetName, x: mx, y: my, z: mz });
    multiplayer.pushSystemFeed(`🤝 我与「${targetName}」击掌欢呼！（默契 ${totalHf}）`);
    playHud.showNotice(`🤝 与「${targetName}」击掌成功！（累计默契 ${totalHf} 次）`);
  }

  function triggerLocalRally(): void {
    const snap = longhuScene.player.getSnapshot();
    const pos = playMode ? longhuScene.player.position : new THREE.Vector3(78, 1.3, 46);
    const placeName = playMode ? snap.locationName : '南岸游船码头';
    longhuScene.socialFx.spawnRallyBeacon(pos);
    ambientAudio.playRallyHorn();
    multiplayer.sendEvent({ kind: 'rally', x: pos.x, y: pos.y, z: pos.z, placeName });
    multiplayer.pushSystemFeed(`📣 我在【${placeName}】升起了全房集结光柱！`);
    multiplayerPanel.showSelfBubble(`📣 快来【${placeName}】集合！`, 4200);
    if (playMode) playHud.showNotice(`📣 已在【${placeName}】升起冲天光柱，召唤全房旅人汇合！`);
  }

  function launchCountdownFireworkBarrage(origin: THREE.Vector3): void {
    const styles = ['dragon', 'heart', 'peony', 'willow'] as const;
    styles.forEach((st, idx) => {
      const ox = (idx - 1.5) * 8.5;
      const oz = (idx % 2 === 0 ? -1 : 1) * 5.0;
      longhuScene.fireworks.launch(
        new THREE.Vector3(origin.x + ox, Math.max(1.2, origin.y + 0.8), origin.z + oz),
        st,
        ambientAudio
      );
    });
    longhuScene.fireworks.startShow(origin, ambientAudio);
  }

  function triggerLocalCountdownFireworks(): void {
    const snap = longhuScene.player.getSnapshot();
    const mpSnap = multiplayer.getSnapshot();
    const origin = playMode
      ? new THREE.Vector3(
          longhuScene.player.position.x + Math.sin(longhuScene.player.getYaw()) * 22,
          Math.max(1.2, longhuScene.player.position.y + 0.8),
          longhuScene.player.position.z + Math.cos(longhuScene.player.getYaw()) * 22
        )
      : new THREE.Vector3(274, 1.85, -44);
    const placeName = playMode ? snap.locationName : '生态湖心岛';
    ambientAudio.playRallyHorn();
    multiplayer.sendEvent({ kind: 'countdown_fw', x: origin.x, y: origin.y, z: origin.z, placeName });
    multiplayer.pushSystemFeed(`🎇 我发起了【${placeName}】全房 3-2-1 同步烟花齐放！`);
    multiplayerPanel.runFireworkCountdown(mpSnap.selfName, placeName, () => {
      launchCountdownFireworkBarrage(origin);
      longhuScene.player.triggerSocialEmote('cheer');
    });
  }

  function warpLocalToPoint(x: number, z: number, label: string): void {
    if (!playMode) setPlayMode(true);
    if (droneMode) setDroneMode(false);
    longhuScene.player.teleportNear(x, z);
    snapThirdPersonCamera(14, 5.8);
    syncAllDockModes();
    playHud.sync(longhuScene.player.getSnapshot());
    playHud.showNotice(`🎯 已汇合至【${label}】！`);
  }

  function openEntryCover(): void {
    if (wardrobeMode) exitWardrobe(false);
    if (droneMode) setDroneMode(false);
    coverMode = true;
    director.controls.enabled = false;
    entryCover.sync(multiplayer.getSnapshot(), multiplayer.getAvatar());
    entryCover.show();
  }

  function enterGameFromCover(targetMode: 'play' | 'overview', nickname?: string): void {
    if (typeof nickname === 'string' && nickname.trim()) {
      multiplayer.setAvatar(multiplayer.getAvatar(), nickname);
    }
    coverMode = false;
    entryCover.hide();
    director.controls.enabled = true;
    if (targetMode === 'play') {
      setPlayMode(true);
    } else {
      setPlayMode(false);
      selectPreset(activePreset, false);
    }
  }

  function computeWardrobeCameraPose(): void {
    const p = longhuScene.player.position;
    const narrow = window.innerWidth <= 900;
    if (wardrobeCamFocus === 'shoes') {
      const xShift = narrow ? 0 : 0.56;
      wardrobeCamPos.set(p.x + xShift, p.y + (narrow ? 0.52 : 0.58), p.z + (narrow ? 3.2 : 2.65));
      wardrobeLookTarget.set(p.x + xShift, p.y + (narrow ? 0.16 : 0.26), p.z);
    } else {
      const xShift = narrow ? 0 : 0.90;
      wardrobeCamPos.set(p.x + xShift, p.y + (narrow ? 0.95 : 1.25), p.z + (narrow ? 5.15 : 4.5));
      wardrobeLookTarget.set(p.x + xShift, p.y + (narrow ? 0.45 : 0.90), p.z);
    }
  }

  function openWardrobeStudio(fromCover: boolean): void {
    if (droneMode) setDroneMode(false);
    coverMode = false;
    entryCover.hide();
    wardrobeMode = true;
    wardrobeCamFocus = 'full';
    wardrobeTargetYaw = 0.24;
    wardrobeCurrentYaw = 0.24;
    director.controls.enabled = false;
    longhuScene.player.setWardrobePreview(true, wardrobeTargetYaw);
    // 立即对准全身特写机位，避免从高空飞越楼房穿模
    computeWardrobeCameraPose();
    camera.position.copy(wardrobeCamPos);
    director.controls.target.copy(wardrobeLookTarget);
    camera.lookAt(wardrobeLookTarget);
    const snap = multiplayer.getSnapshot();
    wardrobeStudio.show(snap.selfAvatar, snap.selfName, fromCover);
  }

  function exitWardrobe(enterPlayIfFromCover: boolean, fromCover = false): void {
    wardrobeMode = false;
    wardrobeDragging = false;
    wardrobeStudio.close();
    longhuScene.player.setWardrobePreview(false);
    if (fromCover && !enterPlayIfFromCover) {
      openEntryCover();
      return;
    }
    director.controls.enabled = true;
    if (enterPlayIfFromCover) {
      setPlayMode(true);
      snapThirdPersonCamera(14.5, 5.6);
    } else if (playMode) {
      snapThirdPersonCamera(14.5, 5.6);
    }
    syncAllDockModes();
    playHud.sync(longhuScene.player.getSnapshot());
  }

  let duoPoseToggle: 'heart' | 'peace' = 'heart';
  const tmpPeerPos = new THREE.Vector3();

  function startLocalHoldHand(leaderId: string, leaderName: string): void {
    if (!playMode) setPlayMode(true);
    if (droneMode) setDroneMode(false);
    const snap = multiplayer.getSnapshot();
    const prevLeader = longhuScene.player.getHoldingLeaderId();
    if (prevLeader && prevLeader !== leaderId) {
      longhuScene.remotePlayers.setPeerHandHold(prevLeader, 'none');
    }
    longhuScene.player.setHoldingLeader(leaderId, leaderName);
    longhuScene.remotePlayers.setPeerHandHold(leaderId, 'holding_right');
    ambientAudio.playHighFiveChime();
    multiplayer.sendEvent({
      kind: 'hold_hand',
      leaderId,
      leaderName,
      followerId: multiplayer.selfId,
      followerName: snap.selfName,
      active: true,
    });
    multiplayer.pushSystemFeed(`🫶 我牵起了「${leaderName}」的手，一起漫游龙湖！`);
    multiplayerPanel.showSelfBubble(`🫶 与 ${leaderName} 牵手漫步`, 3600);
    playHud.showNotice(`🫶 已与「${leaderName}」牵手跟跑（按任意方向键或 X 随时松手）`);
  }

  function releaseLocalHoldHand(): void {
    const leaderId = longhuScene.player.getHoldingLeaderId();
    if (!leaderId) return;
    const snap = multiplayer.getSnapshot();
    const leader = snap.peers.find((p) => p.id === leaderId);
    longhuScene.player.setHoldingLeader(null);
    longhuScene.remotePlayers.setPeerHandHold(leaderId, 'none');
    multiplayer.sendEvent({
      kind: 'hold_hand',
      leaderId,
      leaderName: leader?.name ?? '好友',
      followerId: multiplayer.selfId,
      followerName: snap.selfName,
      active: false,
    });
    multiplayer.pushSystemFeed(`✋ 我松开了「${leader?.name ?? '好友'}」的手`);
    playHud.showNotice('✋ 已松开牵手，恢复自由行走');
  }

  function boardLocalCoopBoat(captainId: string, captainName: string): void {
    if (!playMode) setPlayMode(true);
    if (droneMode) setDroneMode(false);
    const snap = multiplayer.getSnapshot();
    longhuScene.player.enterCoopBoatPassenger(captainId, captainName);
    snapThirdPersonCamera(14.5, 6.2);
    syncAllDockModes();
    playHud.sync(longhuScene.player.getSnapshot());
    multiplayer.sendEvent({
      kind: 'boat_coop',
      captainId,
      captainName,
      passengerId: multiplayer.selfId,
      passengerName: snap.selfName,
      active: true,
    });
    multiplayer.pushSystemFeed(`🦆 我登上了「${captainName}」的游船坐副驾同游！`);
    multiplayerPanel.showSelfBubble(`🦆 和 ${captainName} 同乘游船！`, 3600);
    playHud.showNotice(`🦆 已登上「${captainName}」的游船！按 Space/W 可双人同心加速，按 F 下船`);
  }

  function executeLocalDuoPose(partnerId: string, partnerName: string): void {
    if (!playMode) setPlayMode(true);
    if (droneMode) setDroneMode(false);
    const snap = multiplayer.getSnapshot();
    const tr = longhuScene.remotePlayers.getPeerTransform(partnerId, tmpPeerPos);
    const peer = snap.peers.find((p) => p.id === partnerId);
    const px = tr?.pos.x ?? peer?.x ?? longhuScene.player.position.x;
    const py = tr?.pos.y ?? peer?.y ?? longhuScene.player.position.y;
    const pz = tr?.pos.z ?? peer?.z ?? longhuScene.player.position.z;

    const pose = duoPoseToggle;
    duoPoseToggle = duoPoseToggle === 'heart' ? 'peace' : 'heart';

    // 面向南 (+Z) 或当前相机前向并肩站立合拍，相距 1.04m
    const faceYaw = Math.atan2(camera.position.x - px, camera.position.z - pz);
    const sideRightX = Math.cos(faceYaw);
    const sideRightZ = -Math.sin(faceYaw);
    const mySnapPos = new THREE.Vector3(px - sideRightX * 0.96, py, pz - sideRightZ * 0.96);

    longhuScene.player.startDuoPose(pose === 'heart' ? 'heart_left' : 'peace', faceYaw, mySnapPos);
    longhuScene.remotePlayers.triggerPeerDuoPose(partnerId, pose === 'heart' ? 'heart_right' : 'peace', 6.8);

    tmpFxPos.set((mySnapPos.x + px) * 0.5, py, (mySnapPos.z + pz) * 0.5);
    longhuScene.socialFx.spawnDuoHeartBurst(tmpFxPos);
    ambientAudio.playHighFiveChime();
    const label = pose === 'heart' ? '💞 双人拼大爱心' : '✌️ 双人一起比耶';
    multiplayer.sendEvent({
      kind: 'duo_pose',
      partnerId,
      partnerName,
      pose,
      x: px,
      y: py,
      z: pz,
      yaw: faceYaw,
    });
    multiplayer.pushSystemFeed(`${label}！我与「${partnerName}」正在湖畔合拍！`);
    multiplayerPanel.showSelfBubble(label, 5200);
    longhuScene.remotePlayers.setPeerChat(partnerId, label);
    multiplayerPanel.showDuoPoseBanner(`${label} 定格中（6s）— 趁现在拍张明信片吧！`);
    syncAllDockModes();
    playHud.sync(longhuScene.player.getSnapshot());
  }

  function syncCurrentEnvToRoom(): void {
    const seasonVal = Math.round(seasonSystem.getTargetValue());
    const seasonNames = ['春', '夏', '秋', '冬'];
    const sName = seasonNames[Math.max(0, Math.min(3, seasonVal))] ?? '夏';
    const wName = rainEnabled ? (seasonVal >= 3 ? '雪景' : '雨景') : '晴朗';
    multiplayer.sendEvent({
      kind: 'env_sync',
      hours: Math.round(currentHours * 20) / 20,
      season: seasonVal,
      rain: rainEnabled,
    });
    multiplayer.pushSystemFeed(`🌤 我已将当前天色【${sName}季 · ${formatHoursLabel(currentHours)} · ${wName}】同步给全房`);
    playHud.showNotice(`🌤 已将当前天色同步给全房旅人（每个人之后仍可自由调节）`);
  }

  const multiplayer: MultiplayerClient = new MultiplayerClient(params.get('room'), {
    onPeerState(peer, isNew) {
      longhuScene.remotePlayers.syncPeerState(peer);
      if (isNew) {
        refreshAoSkipObjects();
        ambientAudio.playSocialPing();
      }
    },
    onPeerLeave(peerId) {
      if (longhuScene.player.getHoldingLeaderId() === peerId) {
        longhuScene.player.setHoldingLeader(null);
      }
      if (longhuScene.player.getHoldingFollowerId() === peerId) {
        longhuScene.player.setHoldingFollower(null);
      }
      if (longhuScene.player.getCoopCaptainId() === peerId) {
        longhuScene.player.leaveCoopBoatPassenger();
      }
      longhuScene.remotePlayers.removePeer(peerId);
      refreshAoSkipObjects();
    },
    onPeerChat(peerId, _name, _colorIdx, message) {
      longhuScene.remotePlayers.setPeerChat(peerId, message);
      ambientAudio.playSocialPing();
    },
    onPeerEmote(peerId, _name, _colorIdx, emote) {
      longhuScene.remotePlayers.triggerPeerEmote(peerId, emote);
      ambientAudio.playSocialPing();
    },
    onPeerEvent(_peerId, peerName, ev) {
      if (ev.kind === 'firework') {
        longhuScene.fireworks.launch(new THREE.Vector3(ev.x, ev.y, ev.z), ev.style, ambientAudio);
        multiplayer.pushSystemFeed(`🎆 ${peerName} 燃放了【${FIREWORK_STYLE_LABELS[ev.style]}】烟花`);
      } else if (ev.kind === 'firework_show') {
        longhuScene.fireworks.startShow(new THREE.Vector3(ev.x, ev.y, ev.z), ambientAudio);
        multiplayer.pushSystemFeed(`🎇 ${peerName} 开启了盛大烟花连发秀！`);
      } else if (ev.kind === 'feed') {
        longhuScene.feeding.throwFood(new THREE.Vector3(ev.x, ev.y, ev.z), ev.yaw, ambientAudio);
        multiplayer.pushSystemFeed(`🍞 ${peerName} 在湖边撒了鱼食`);
      } else if (ev.kind === 'lantern') {
        longhuScene.lanterns.releaseLantern({
          kind: ev.lKind,
          style: ev.lStyle,
          message: ev.msg,
          author: ev.author,
          originPos: new THREE.Vector3(ev.x, 1.3, ev.z),
          yaw: Math.PI,
          hours: ev.hours,
          isShared: true,
          exactPos: { x: ev.x, z: ev.z },
        });
        multiplayer.pushSystemFeed(`🏮 ${peerName} 放飞了一盏祈愿灯`);
      } else if (ev.kind === 'lightshow') {
        longhuScene.adminLightShow.setProgramIndex(ev.index);
        multiplayer.pushSystemFeed(`✨ ${peerName} 切换了市政灯光秀第 ${ev.index + 1} 幕`);
      } else if (ev.kind === 'bike_bell') {
        if (Math.hypot(ev.x - longhuScene.player.position.x, ev.z - longhuScene.player.position.z) < 65) {
          ambientAudio.playBikeBell();
        }
      } else if (ev.kind === 'highfive') {
        tmpFxPos.set(ev.x, ev.y, ev.z);
        longhuScene.socialFx.spawnHighFiveBurst(tmpFxPos);
        longhuScene.remotePlayers.triggerPeerEmote(_peerId, 'cheer');
        longhuScene.remotePlayers.setPeerChat(_peerId, '🤝 击掌欢呼！');
        if (ev.targetId === multiplayer.selfId) {
          longhuScene.player.triggerSocialEmote('highfive');
          const totalHf = multiplayer.incrementHighFiveCount();
          multiplayerPanel.showSelfBubble(`🤝 回应 ${peerName} 击掌！`, 3600);
          ambientAudio.playHighFiveChime();
          playHud.showNotice(`🤝「${peerName}」和你击掌欢呼！（默契 ${totalHf} 次）`);
        } else {
          ambientAudio.playSocialPing();
        }
        multiplayer.pushSystemFeed(`🤝 ${peerName} 与 ${ev.targetName} 击掌欢呼！`);
      } else if (ev.kind === 'rally') {
        tmpFxPos.set(ev.x, ev.y, ev.z);
        longhuScene.socialFx.spawnRallyBeacon(tmpFxPos);
        ambientAudio.playRallyHorn();
        multiplayer.pushSystemFeed(`📣 ${peerName} 在【${ev.placeName}】发起了全房集结！`);
        multiplayerPanel.showRallyBanner({ senderName: peerName, placeName: ev.placeName, x: ev.x, z: ev.z });
      } else if (ev.kind === 'countdown_fw') {
        const origin = new THREE.Vector3(ev.x, ev.y, ev.z);
        ambientAudio.playRallyHorn();
        multiplayer.pushSystemFeed(`🎇 ${peerName} 发起了【${ev.placeName}】全房倒计时烟花齐放！`);
        multiplayerPanel.runFireworkCountdown(peerName, ev.placeName, () => {
          launchCountdownFireworkBarrage(origin);
          longhuScene.player.triggerSocialEmote('cheer');
        });
      } else if (ev.kind === 'catch') {
        const icon = ev.category === 'fish' ? '🎣' : '🪲';
        const verb = ev.category === 'fish' ? '钓到了' : '照到了';
        multiplayer.pushSystemFeed(`${icon} ${peerName} 刚刚${verb}【${ev.rarity}】${ev.name}！`);
        ambientAudio.playSocialPing();
      } else if (ev.kind === 'hold_hand') {
        if (ev.leaderId === multiplayer.selfId) {
          longhuScene.player.setHoldingFollower(ev.active ? ev.followerId : null);
          longhuScene.remotePlayers.setPeerHandHold(ev.followerId, ev.active ? 'holding_left' : 'none');
          if (ev.active) {
            ambientAudio.playHighFiveChime();
            multiplayerPanel.showSelfBubble(`🫶 牵着 ${ev.followerName} 一起走`, 3800);
            playHud.showNotice(`🫶「${ev.followerName}」牵起了你的手，带你走哪TA跟哪！`);
          } else {
            playHud.showNotice(`✋「${ev.followerName}」松开了牵手`);
          }
        } else {
          longhuScene.remotePlayers.setPeerHandHold(ev.leaderId, ev.active ? 'holding_right' : 'none');
          longhuScene.remotePlayers.setPeerHandHold(ev.followerId, ev.active ? 'holding_left' : 'none');
        }
        multiplayer.pushSystemFeed(
          ev.active ? `🫶 ${ev.followerName} 与 ${ev.leaderName} 牵手漫步龙湖` : `✋ ${ev.followerName} 松开了牵手`
        );
      } else if (ev.kind === 'boat_coop') {
        if (ev.captainId === multiplayer.selfId) {
          if (ev.active) {
            ambientAudio.playHighFiveChime();
            multiplayerPanel.showSelfBubble(`🦆 ${ev.passengerName} 上了我的船！`, 3600);
            playHud.showNotice(`🦆「${ev.passengerName}」坐上了你的游船副驾，一起游湖吧！`);
          } else {
            playHud.showNotice(`⚓「${ev.passengerName}」离开了你的游船`);
          }
        }
        multiplayer.pushSystemFeed(
          ev.active
            ? `🦆 ${ev.passengerName} 登上了 ${ev.captainName} 的游船双人同游`
            : `⚓ ${ev.passengerName} 离开了 ${ev.captainName} 的游船`
        );
      } else if (ev.kind === 'boat_boost') {
        if (ev.captainId === multiplayer.selfId && longhuScene.player.isDrivingBoat()) {
          longhuScene.player.applyCoopBoatBoost();
          multiplayerPanel.showSelfBubble(`⚡ 与 ${ev.boosterName} 同心加速！`, 2400);
          playHud.showNotice(`⚡「${ev.boosterName}」用力踩踏板，游船双人同心加速！`);
        }
      } else if (ev.kind === 'duo_pose') {
        const label = ev.pose === 'heart' ? '💞 双人拼大爱心' : '✌️ 双人一起比耶';
        tmpFxPos.set(ev.x, ev.y, ev.z);
        longhuScene.socialFx.spawnDuoHeartBurst(tmpFxPos);
        longhuScene.remotePlayers.triggerPeerDuoPose(_peerId, ev.pose === 'heart' ? 'heart_left' : 'peace', 6.8);
        longhuScene.remotePlayers.setPeerChat(_peerId, label);
        if (ev.partnerId === multiplayer.selfId) {
          if (playMode && !wardrobeMode && !coverMode) {
            longhuScene.player.startDuoPose(ev.pose === 'heart' ? 'heart_right' : 'peace', ev.yaw);
          }
          ambientAudio.playHighFiveChime();
          multiplayerPanel.showSelfBubble(label, 5200);
          multiplayerPanel.showDuoPoseBanner(`${peerName} 邀你【${label}】— 快拍明信片！`);
        } else {
          ambientAudio.playSocialPing();
        }
        multiplayer.pushSystemFeed(`${label}！${peerName} 与 ${ev.partnerName} 在湖畔合拍！`);
      } else if (ev.kind === 'env_sync') {
        currentHours = THREE.MathUtils.clamp(ev.hours, 0, 24);
        timePlaying = false;
        const st = seasonSystem.snap(ev.season);
        todSystem.setSeason(st);
        rainEnabled = Boolean(ev.rain);
        rainSystem.setEnabled(rainEnabled);
        rainSystem.setWinterFactor(st.weights.winter);
        todSystem.update(currentHours, true);
        rightDock.sync({
          hours: currentHours,
          timePlaying: false,
          seasonValue: st.value,
          rainEnabled,
        });
        const sLabel = SEASON_LABELS[st.activeId] ?? '夏';
        const wLabel = rainEnabled ? (st.activeId === 'winter' ? '雪景' : '雨景') : '晴朗';
        multiplayer.pushSystemFeed(`🌤 ${peerName} 将全房天色同步为【${sLabel}季 · ${formatHoursLabel(currentHours)} · ${wLabel}】`);
        if (playMode) playHud.showNotice(`🌤「${peerName}」已同步全房天色（你随时可在右侧自由改回）`);
      }
    },
    onChatFeedUpdated(items) {
      const latest = items[items.length - 1];
      const bump = Boolean(latest && !latest.isSelf && !latest.isSystem);
      multiplayerPanel?.syncChatFeed(items, bump);
    },
    onSnapshotChange(snap) {
      multiplayerPanel?.syncSnapshot(snap);
      rightDock?.sync({ onlineCount: snap.onlineCount });
      entryCover?.sync(snap, snap.selfAvatar);
    },
  });

  multiplayerPanel = new MultiplayerPanel(appEl, {
    onToggleEnabled(enabled) {
      multiplayer.setEnabled(enabled);
      if (!enabled) {
        longhuScene.remotePlayers.clearAll();
        refreshAoSkipObjects();
      }
    },
    onUpdateProfile(name, colorIdx) {
      multiplayer.setProfile(name, colorIdx);
      longhuScene.player.hero.applyAvatar(multiplayer.getAvatar());
    },
    onSwitchRoom(roomId) {
      longhuScene.remotePlayers.clearAll();
      refreshAoSkipObjects();
      multiplayer.switchRoom(roomId);
      playHud.showNotice(`🌐 已进入房间：${multiplayer.getSnapshot().roomLabel}`);
    },
    onCopyInviteUrl: () => multiplayer.getInviteUrl(),
    onSendChat(message) {
      if (multiplayer.sendChat(message)) {
        multiplayerPanel.showSelfBubble(message, 4800);
      }
    },
    onSendEmote(emote) {
      multiplayer.sendEmote(emote);
      const spec = MP_EMOTES.find((e) => e.id === emote);
      if (spec) multiplayerPanel.showSelfBubble(`${spec.icon} ${spec.label}`, 3400);
      if (emote === 'wave' || emote === 'cheer') {
        longhuScene.player.triggerSocialEmote(emote);
      }
    },
    onWarpToPeer(peerId) {
      const snap = multiplayer.getSnapshot();
      const targetPos = longhuScene.remotePlayers.getPeerPosition(peerId);
      const peer = snap.peers.find((p) => p.id === peerId);
      const tx = targetPos?.x ?? peer?.x;
      const tz = targetPos?.z ?? peer?.z;
      if (typeof tx !== 'number' || typeof tz !== 'number') return;
      warpLocalToPoint(tx, tz, peer ? `${peer.name} 身旁` : '好友身旁');
    },
    onWarpToPoint(x, z, label) {
      warpLocalToPoint(x, z, label);
    },
    onHighFivePeerById(peerId) {
      const snap = multiplayer.getSnapshot();
      const peer = snap.peers.find((p) => p.id === peerId);
      if (!peer) return;
      const pos = longhuScene.remotePlayers.getPeerPosition(peerId);
      longhuScene.player.triggerSocialEmote('highfive');
      executeLocalHighFive(peer.id, peer.name, pos?.x ?? peer.x, pos?.y ?? peer.y, pos?.z ?? peer.z);
    },
    onHoldHandById(peerId) {
      const snap = multiplayer.getSnapshot();
      const peer = snap.peers.find((p) => p.id === peerId);
      if (!peer) return;
      if (longhuScene.player.getHoldingLeaderId() === peerId) {
        releaseLocalHoldHand();
      } else {
        startLocalHoldHand(peer.id, peer.name);
      }
    },
    onDuoPoseById(peerId) {
      const snap = multiplayer.getSnapshot();
      const peer = snap.peers.find((p) => p.id === peerId);
      if (!peer) return;
      executeLocalDuoPose(peer.id, peer.name);
    },
    onBoardCoopBoatById(peerId) {
      const snap = multiplayer.getSnapshot();
      const peer = snap.peers.find((p) => p.id === peerId);
      if (!peer) return;
      boardLocalCoopBoat(peer.id, peer.name);
    },
    onSyncEnvToRoom() {
      syncCurrentEnvToRoom();
    },
    onTriggerRally() {
      triggerLocalRally();
    },
    onTriggerCountdownFireworks() {
      triggerLocalCountdownFireworks();
    },
    onCapturePostcard() {
      pendingPostcardCapture = true;
    },
    onOpenWardrobe() {
      openWardrobeStudio(false);
    },
    getSelfStats: () => {
      const ps = longhuScene.player.getSnapshot();
      return { fc: ps.totalFishCaught, cc: ps.cicadaCount, hf: multiplayer.getHighFiveCount() };
    },
    getSelfWorldPos: () => longhuScene.player.position,
    getLatestSnapshot: () => multiplayer.getSnapshot(),
  });

  const postcardModal = new PostcardModal(appEl, {
    onGetInviteUrl: () => multiplayer.getInviteUrl(),
  });

  entryCover = new EntryCover(appEl, Boolean(params.get('room')), {
    onStartPlay(nickname) {
      enterGameFromCover('play', nickname);
    },
    onStartOverview(nickname) {
      enterGameFromCover('overview', nickname);
    },
    onOpenWardrobe(nickname) {
      if (nickname.trim()) multiplayer.setAvatar(multiplayer.getAvatar(), nickname);
      openWardrobeStudio(true);
    },
    onRandomizeAvatar() {
      const rand = randomizeAvatarConfig();
      multiplayer.setAvatar(rand);
      longhuScene.player.hero.applyAvatar(rand);
      entryCover.sync(multiplayer.getSnapshot(), rand);
    },
    onNicknameChange(nickname) {
      if (nickname.trim()) multiplayer.setAvatar(multiplayer.getAvatar(), nickname);
    },
  });

  wardrobeStudio = new WardrobeStudio(
    appEl,
    multiplayer.getAvatar(),
    multiplayer.getSnapshot().selfName,
    {
      onChangeAvatar(next, nickname) {
        const saved = multiplayer.setAvatar(next, nickname.trim() ? nickname : undefined);
        longhuScene.player.hero.applyAvatar(saved);
      },
      onTabChange(tabId) {
        wardrobeCamFocus = tabId === 'shoes' ? 'shoes' : 'full';
      },
      onRotateDelta(deltaRad) {
        wardrobeTargetYaw += deltaRad;
      },
      onFlipBack() {
        wardrobeTargetYaw += Math.PI;
      },
      onResetFullView() {
        wardrobeCamFocus = 'full';
      },
      onPreviewEmote() {
        longhuScene.player.triggerSocialEmote(Math.random() > 0.45 ? 'wave' : 'cheer');
        ambientAudio.playSocialPing();
      },
      onConfirm(avatar, nickname, fromCover) {
        const saved = multiplayer.setAvatar(avatar, nickname.trim() ? nickname : undefined);
        longhuScene.player.hero.applyAvatar(saved);
        exitWardrobe(true, fromCover);
        playHud.showNotice('✨ 旅人新装扮已保存并实时同步给全房好友！');
      },
      onCancel(fromCover) {
        exitWardrobe(false, fromCover);
      },
    }
  );

  {
    const initMp = multiplayer.getSnapshot();
    longhuScene.player.setDragonSeatSlot(hashSeatSlot(initMp.selfId));
    longhuScene.player.hero.applyAvatar(initMp.selfAvatar);
    multiplayerPanel.syncSnapshot(initMp);
    multiplayerPanel.syncChatFeed(multiplayer.getChatFeed(), false);
    entryCover.sync(initMp, initMp.selfAvatar);
  }

  const lanternModal = new LanternModal(appEl, {
    getCurrentHours: () => currentHours,
    onSubmit(data) {
      if (data.switchToNight) {
        currentHours = 21.0;
        timePlaying = false;
        todSystem.update(currentHours, true);
        rightDock.sync({ hours: currentHours, timePlaying: false });
      }
      const origin = playMode ? longhuScene.player.position : new THREE.Vector3(78, 1.3, 46);
      const yaw = playMode ? longhuScene.player.heroGroup.rotation.y : Math.PI;
      const res = longhuScene.lanterns.releaseLantern({
        kind: data.kind,
        style: data.style,
        message: data.message,
        author: data.author,
        originPos: origin,
        yaw,
        hours: currentHours,
      });
      ambientAudio.playLanternChime();
      multiplayer.sendEvent({
        kind: 'lantern',
        lKind: data.kind,
        lStyle: data.style,
        msg: res.payload.m,
        author: res.payload.a,
        x: res.payload.x,
        z: res.payload.z,
        hours: currentHours,
      });
      frameLanternById(res.lanternId, false);
      lanternModal.showShareCard({
        lanternId: res.lanternId,
        kind: data.kind,
        message: res.payload.m,
        author: res.payload.a,
        shareUrl: res.shareUrl,
      });
    },
    onFocusLantern(id) {
      frameLanternById(id, false);
    },
    onGetShareUrl: () => longhuScene.lanterns.getShareUrl(),
  });

  const playHud = new PlayHud(appEl, {
      onExecuteAction(id) {
      if (id === 'wait_dragon') {
        const d = Math.round(longhuScene.player.getSnapshot().actions.find((a) => a.id === 'wait_dragon') ? 0 : 0);
        void d;
        playHud.showNotice('🐉 11 截游龙竹筏正朝南岸码头驶来，靠近时按 [F] 即可登船！');
        return;
      }
      if (id === 'ferry') longhuScene.player.triggerFerry();
      else if (id === 'highfive') longhuScene.player.triggerHighFive();
      else if (id === 'hold_hand' || id === 'release_hand') longhuScene.player.triggerToggleHoldHand();
      else if (id === 'duo_pose') longhuScene.player.triggerDuoPose();
      else if (id === 'board_coop_boat') longhuScene.player.triggerBoardCoopBoat();
      else if (id === 'boost_coop_boat') longhuScene.player.triggerCoopBoatBoost();
      else longhuScene.player.triggerPrimaryAction();
      syncAllDockModes();
      playHud.sync(longhuScene.player.getSnapshot());
    },
    onFeedFishBirds() {
      feedFishAndBirds();
      playHud.showNotice('🍞 已撒出鱼食，浅水鱼群与水鸟正在聚拢！');
    },
    onCycleLightShow() {
      const idx = longhuScene.adminLightShow.cycleProgram();
      multiplayer.sendEvent({ kind: 'lightshow', index: idx });
      playHud.showNotice(`✨ 已切换市政服务中心灯光秀（第 ${idx + 1} 幕）`);
    },
    onFireworkSingle() {
      longhuScene.player.triggerFirework();
      const st = longhuScene.player.getSnapshot().fireworkStyle;
      const isNightNow = currentHours < 6 || currentHours >= 18;
      playHud.showNotice(
        isNightNow
          ? `🎆 已燃放【${FIREWORK_STYLE_LABELS[st]}】烟花！`
          : `🎆 已燃放【${FIREWORK_STYLE_LABELS[st]}】烟花（切至蓝调夜景观赏更璀璨）`
      );
    },
    onFireworkShow() {
      longhuScene.player.triggerFireworkShow();
      playHud.showNotice('🎇 盛大烟花连发秀已开启！');
    },
    onSelectFireworkStyle(style) {
      longhuScene.player.setFireworkStyle(style);
      longhuScene.player.triggerFirework(style);
      const isNightNow = currentHours < 6 || currentHours >= 18;
      playHud.showNotice(
        isNightNow
          ? `🎆 已燃放【${FIREWORK_STYLE_LABELS[style]}】烟花！`
          : `🎆 已燃放【${FIREWORK_STYLE_LABELS[style]}】烟花（切至蓝调夜景观赏更璀璨）`
      );
      playHud.sync(longhuScene.player.getSnapshot());
    },
    onTeleport(place) {
      longhuScene.player.teleportTo(place);
      snapThirdPersonCamera(15, 7.2);
      syncAllDockModes();
      playHud.sync(longhuScene.player.getSnapshot());
    },
    onRecallBoat() {
      longhuScene.player.recallRowboat();
    },
    onSetNightTime() {
      currentHours = 21.0;
      timePlaying = false;
      todSystem.update(currentHours, true);
      rightDock.sync({ hours: currentHours, timePlaying: false });
    },
    onNightFireworkView() {
      currentHours = 21.0;
      timePlaying = false;
      todSystem.update(currentHours, true);
      rightDock.sync({ hours: currentHours, timePlaying: false });
      director.flyToPose(new THREE.Vector3(156, 16, 48), new THREE.Vector3(268, 22, -40), 0.9);
    },
    onOpenWorldMap() {
      worldMapModal.open();
    },
    onJoystickMove(nx, ny) {
      longhuScene.player.setJoystick(nx, ny);
    },
    onJump() {
      longhuScene.player.jump();
    },
    onBikeBell() {
      longhuScene.player.ringBikeBell();
    },
  });

  const worldMapModal = new WorldMapModal(appEl, {
    getSelfPos: () => ({ x: longhuScene.player.position.x, z: longhuScene.player.position.z }),
    getPeers: () => multiplayer.getSnapshot().peers,
    onTeleportToLandmark(lm) {
      warpLocalToPoint(lm.x, lm.z, lm.name);
      if (lm.id === 'admin_plaza') {
        playHud.showNotice('✨ 已抵达市政服务中心广场（切蓝调夜景可观赏全幕墙灯光秀）');
      }
    },
    onTeleportToPoint(x, z, label) {
      warpLocalToPoint(x, z, label);
    },
  });

  const droneHud = new DroneHud(appEl, {
    onToggleCameraMode() {
      drone.toggleCameraMode();
      droneHud.sync(drone.getSnapshot());
    },
    onReturnHome() {
      drone.startReturnHome();
      droneHud.sync(drone.getSnapshot());
    },
    onExitDrone() {
      setDroneMode(false);
    },
    onJoystickMove(nx, ny) {
      drone.setJoystick(nx, ny);
    },
    onVerticalInput(v) {
      drone.setVerticalInput(v);
    },
  });

  rightDock = new RightControlDock(
    rightDockEl,
    longhuScene.presets.map((p) => ({ key: p.key, label: p.label, mobileLabel: p.mobileLabel })),
    {
      activeSection,
      activePreset,
      droneMode,
      bikeMode: false,
      boatMode: false,
      ridingDragon: false,
      flashlightOn: false,
      activeBoatKind: longhuScene.player.getBoatKind(),
      playMode,
      onlineCount: multiplayer.getSnapshot().onlineCount,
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
      onSelectSection(section) {
        setDockSection(section);
      },
      onSelectPreset(key) {
        selectPreset(key, false);
      },
      onWalkMode() {
        returnToWalkMode();
      },
      onToggleDroneMode() {
        setDroneMode(!droneMode);
      },
      onToggleBikeMode() {
        toggleBikeMode();
      },
      onSelectBoatKind(kind) {
        toggleBoatMode(kind);
      },
      onWaitOrBoardDragon() {
        if (droneMode) setDroneMode(false);
        activeSection = 'play';
        if (!playMode) {
          playMode = true;
          director.setPlayMode(true);
          longhuScene.player.setPlayMode(true);
        }
        const res = longhuScene.player.goWaitOrBoardDragonRaft();
        snapThirdPersonCamera(15, 6.0);
        syncAllDockModes();
        playHud.sync(longhuScene.player.getSnapshot());
        if (res === 'boarded') {
          playHud.showNotice('🐉 已登上 11 截游龙竹筏，欣赏龙湖风光！（按 F 下船）');
        } else if (res === 'waiting') {
          playHud.showNotice('🐉 已抵达南岸码头，11 截游龙竹筏正从西侧驶来（几秒后靠近按 [F] 上船）');
        } else {
          playHud.showNotice('⚓ 已离开游龙竹筏');
        }
      },
      onOpenLanternModal() {
        lanternModal.open();
      },
      onFeedFishBirds() {
        feedFishAndBirds();
        if (playMode) {
          playHud.showNotice('🍞 已撒出鱼食，浅水鱼群与水鸟正在聚拢！');
        }
      },
      onToggleFlashlight() {
        toggleFlashlightHunt();
      },
      onOpenWardrobe() {
        openWardrobeStudio(false);
      },
      onOpenWorldMap() {
        worldMapModal.open();
      },
      onOpenMultiplayer() {
        multiplayerPanel.openDialog();
      },
      onTimeChange(hours) {
        currentHours = hours;
        if (timePlaying) {
          timePlaying = false;
          rightDock.sync({ timePlaying: false });
        }
      },
      onToggleTimePlay() {
        timePlaying = !timePlaying;
        rightDock.sync({ timePlaying });
      },
      onSeasonChange(seasonValue) {
        seasonSystem.snap(seasonValue);
      },
      onCycleSeason() {
        const nextIdx = (Math.round(seasonSystem.getTargetValue()) + 1) % 4;
        seasonSystem.setTarget(nextIdx);
        rightDock.sync({ seasonValue: nextIdx });
      },
      onFogChange(scale) {
        fogScale = scale;
        todSystem.setFogDensityScale(fogScale);
      },
      onToggleDof() {
        const next = !postPipeline.isDofEnabled();
        postPipeline.setDofEnabled(next);
        rightDock.sync({ dofEnabled: next });
      },
      onToggleRain() {
        rainEnabled = !rainEnabled;
        rainSystem.setEnabled(rainEnabled);
        rightDock.sync({ rainEnabled });
      },
      onToggleCinema() {
        if (droneMode) setDroneMode(false);
        if (playMode) setPlayMode(false);
        const next = !director.isAutoCinema();
        director.setAutoCinema(next);
        rightDock.sync({ cinemaEnabled: next });
      },
      onCycleQuality() {
        const idx = QUALITY_ORDER.indexOf(qualityTier);
        const nextTier = QUALITY_ORDER[(idx + 1) % QUALITY_ORDER.length];
        applyQualityTier(nextTier, true);
        rightDock.sync({
          qualityTier: nextTier,
          dofEnabled: postPipeline.isDofEnabled(),
        });
      },
      onToggleBgm() {
        const next = ambientAudio.toggle();
        rightDock.sync({ bgmEnabled: next });
      },
      onToggleHideUi() {
        document.body.classList.toggle('ui-hidden');
      },
      onToggleRecord() {
        videoRecorder.toggle();
      },
    }
  );

  applyQualityTier(qualityTier, true);
  if (params.get('dof') === '0') {
    postPipeline.setDofEnabled(false);
  }
  rightDock.sync({ dofEnabled: postPipeline.isDofEnabled() });
  selectPreset(initialView, true);
  if (initialPlayMode) {
    setPlayMode(true);
    const px = params.has('x') ? parseFloat(params.get('x')!) : NaN;
    const pz = params.has('z') ? parseFloat(params.get('z')!) : NaN;
    const actParam = params.get('act');
    if (actParam === 'boat') {
      const boatKindParam = params.get('boat');
      const bk: DrivableBoatKind = boatKindParam === 'swan' ? 'swan' : 'duck';
      toggleBoatMode(bk);
    } else {
      const act = actParam === 'swim' || actParam === 'bike' || actParam === 'run' ? actParam : 'run';
      if (Number.isFinite(px) && Number.isFinite(pz)) {
        longhuScene.player.setPositionForTest(px, pz, act);
        snapThirdPersonCamera(14, 5.8);
        syncAllDockModes();
        playHud.sync(longhuScene.player.getSnapshot());
      } else if (act === 'bike') {
        toggleBikeMode();
      }
    }
    if (params.get('feed') === '1') {
      feedFishAndBirds();
    }
    if (params.get('cicada') === '1') {
      toggleFlashlightHunt(true);
    }
  } else if (params.get('mode') === 'drone') {
    setDroneMode(true);
  }

  const sharedLanternParam = params.get('lantern');
  if (sharedLanternParam) {
    const sharedList = decodeLanternsFromParam(sharedLanternParam);
    if (sharedList.length > 0) {
      let firstId = '';
      let firstPayload = sharedList[0];
      sharedList.forEach((item, idx) => {
        const res = longhuScene.lanterns.releaseLantern({
          kind: item.k,
          style: item.s,
          message: item.m,
          author: item.a,
          originPos: new THREE.Vector3(item.x, 1.3, item.z),
          yaw: Math.PI,
          hours: item.h,
          isShared: true,
          exactPos: { x: item.x, z: item.z },
        });
        if (idx === 0) {
          firstId = res.lanternId;
          firstPayload = res.payload;
        }
      });
      currentHours = firstPayload.h;
      timePlaying = false;
      todSystem.update(currentHours, true);
      rightDock.sync({ hours: currentHours, timePlaying: false });
      if (firstId) {
        frameLanternById(firstId, true);
        lanternModal.showShareCard({
          lanternId: firstId,
          kind: firstPayload.k,
          message: firstPayload.m,
          author: firstPayload.a,
          shareUrl: window.location.href,
          fromFriend: true,
        });
      }
    }
  }

  const camStr = params.get('cam');
  if (camStr) {
    const nums = camStr.split(',').map((s) => parseFloat(s));
    if (nums.length === 6 && nums.every(Number.isFinite)) {
      director.setFollowRaft(false);
      director.setAutoCinema(false);
      director.snapToPose(
        new THREE.Vector3(nums[0], nums[1], nums[2]),
        new THREE.Vector3(nums[3], nums[4], nums[5])
      );
    }
  }

  const shouldShowCover =
    !params.has('skipCover') &&
    params.get('ui') !== '0' &&
    !params.has('cam') &&
    !params.has('lantern') &&
    !params.has('x') &&
    !params.has('z') &&
    !params.has('view') &&
    params.get('mode') !== 'drone';
  if (shouldShowCover) {
    openEntryCover();
  }

  window.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (coverMode || wardrobeMode) return;
    if (e.key === 'h' || e.key === 'H') {
      document.body.classList.toggle('ui-hidden');
    } else if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      worldMapModal.toggle();
    } else if (e.key === 'y' || e.key === 'Y') {
      e.preventDefault();
      multiplayerPanel.focusChatInput();
    } else if (!droneMode && e.key >= '1' && e.key <= '5') {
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
    setDockSection: (section: DockSection) => setDockSection(section),
    setTime: (h: number) => {
      currentHours = h;
      todSystem.update(currentHours, true);
      rightDock.sync({ hours: currentHours });
    },
    setSeason: (s: SeasonId | number) => {
      const st = seasonSystem.snap(s);
      todSystem.setSeason(st);
      rainSystem.setWinterFactor(st.weights.winter);
      rightDock.sync({ seasonValue: st.value });
    },
    setPlayMode: (enabled: boolean) => setPlayMode(Boolean(enabled)),
    setDroneMode: (enabled: boolean) => setDroneMode(Boolean(enabled)),
    setDroneCameraMode: (mode: DroneCameraMode) => {
      drone.setCameraMode(mode);
      droneHud.sync(drone.getSnapshot());
    },
    setBikeMode: (enabled: boolean) => {
      if (enabled && !longhuScene.player.isRidingBike()) {
        toggleBikeMode();
      } else if (!enabled && longhuScene.player.isRidingBike()) {
        longhuScene.player.dismountBike();
        syncAllDockModes();
      }
    },
    setPlayerTestPose: (x: number, z: number, mode: 'run' | 'swim' | 'bike' = 'run') => {
      if (!playMode) setPlayMode(true);
      longhuScene.player.setPositionForTest(x, z, mode);
      snapThirdPersonCamera(14, 5.8);
      syncAllDockModes();
      playHud.sync(longhuScene.player.getSnapshot());
    },
    teleportPlayer: (place: 'dock' | 'island' | 'plaza') => {
      if (!playMode) setPlayMode(true);
      longhuScene.player.teleportTo(place);
      snapThirdPersonCamera(15, 7.2);
      syncAllDockModes();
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
        rightDock.sync({ qualityTier: tier, dofEnabled: postPipeline.isDofEnabled() });
      }
    },
    setRain: (enabled: boolean) => {
      rainEnabled = Boolean(enabled);
      rainSystem.setEnabled(rainEnabled);
      rightDock.sync({ rainEnabled });
    },
    setCamera: (px: number, py: number, pz: number, tx: number, ty: number, tz: number) => {
      director.setFollowRaft(false);
      director.setAutoCinema(false);
      director.snapToPose(new THREE.Vector3(px, py, pz), new THREE.Vector3(tx, ty, tz));
    },
    toggleUi: () => document.body.classList.toggle('ui-hidden'),
    boardBoat: (kind: DrivableBoatKind = 'duck') => toggleBoatMode(kind),
    setBoatKind: (kind: DrivableBoatKind) => {
      longhuScene.player.setBoatKind(kind);
      syncAllDockModes();
      playHud.sync(longhuScene.player.getSnapshot());
    },
    feedFishAndBirds: () => feedFishAndBirds(),
    releaseLantern: (opts: {
      kind?: LanternKind;
      style?: LanternStyleIndex;
      message?: string;
      author?: string;
      switchToNight?: boolean;
      x?: number;
      z?: number;
    } = {}) => {
      if (opts.switchToNight !== false) {
        currentHours = 21.0;
        timePlaying = false;
        todSystem.update(currentHours, true);
        rightDock.sync({ hours: currentHours, timePlaying: false });
      }
      const res = longhuScene.lanterns.releaseLantern({
        kind: opts.kind ?? 'river',
        style: opts.style ?? 0,
        message: opts.message ?? '龙湖晚风温柔，岁岁皆胜意',
        author: opts.author,
        originPos: new THREE.Vector3(opts.x ?? 78, 1.3, opts.z ?? 44),
        yaw: Math.PI,
        hours: currentHours,
        exactPos: typeof opts.x === 'number' && typeof opts.z === 'number' ? { x: opts.x, z: opts.z } : undefined,
      });
      lanternModal.showShareCard({
        lanternId: res.lanternId,
        kind: opts.kind ?? 'river',
        message: res.payload.m,
        author: res.payload.a,
        shareUrl: res.shareUrl,
      });
      return res;
    },
    openLanternModal: (kind?: LanternKind) => lanternModal.open(kind),
    cycleLightShow: () => longhuScene.adminLightShow.cycleProgram(),
    getShareLanternUrl: () => longhuScene.lanterns.getShareUrl(),
    getFeatureStats: () => ({
      lightShowProgram: longhuScene.adminLightShow.getProgramIndex(),
      boatKind: longhuScene.player.getBoatKind(),
      drivingBoat: longhuScene.player.isDrivingBoat(),
      featuredLanternCount: longhuScene.lanterns.getFeaturedLanterns().length,
      feedHotspot: longhuScene.feeding.getActiveHotspot(),
    }),
    getPlayState: () => longhuScene.player.getSnapshot(),
    getDroneState: () => drone.getSnapshot(),
    getMultiplayerState: () => multiplayer.getSnapshot(),
    sendChat: (msg: string) => {
      const ok = multiplayer.sendChat(msg);
      if (ok) multiplayerPanel.showSelfBubble(msg, 4800);
      return ok;
    },
    sendEmote: (emote: MpEmoteId) => {
      multiplayer.sendEmote(emote);
      const spec = MP_EMOTES.find((e) => e.id === emote);
      if (spec) multiplayerPanel.showSelfBubble(`${spec.icon} ${spec.label}`, 3400);
      if (emote === 'wave' || emote === 'cheer') {
        longhuScene.player.triggerSocialEmote(emote);
      }
    },
    openMultiplayerDialog: () => multiplayerPanel.openDialog(),
    switchRoom: (roomId: string) => {
      longhuScene.remotePlayers.clearAll();
      refreshAoSkipObjects();
      return multiplayer.switchRoom(roomId);
    },
    triggerHighFive: () => longhuScene.player.triggerHighFive(),
    triggerRally: () => triggerLocalRally(),
    triggerCountdownFireworks: () => triggerLocalCountdownFireworks(),
    capturePostcard: () => {
      pendingPostcardCapture = true;
    },
    openCover: () => openEntryCover(),
    openWardrobe: () => openWardrobeStudio(false),
    setAvatar: (partial: Partial<AvatarConfig>) => {
      const saved = multiplayer.setAvatar(partial);
      longhuScene.player.hero.applyAvatar(saved);
      return saved;
    },
    getAvatar: () => multiplayer.getAvatar(),
    getState: () => ({
      activePreset,
      playMode,
      droneMode,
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
      rightDock.sync({ hours: currentHours });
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

    const todState = todSystem.update(currentHours, false, elapsed, camera);
    const rainFactor = rainSystem.update(dt, camera.position, todState.nightFactor);
    todSystem.setRainFactor(rainFactor);
    renderer.toneMappingExposure = todState.recommendedExposure;

    if (droneMode) {
      longhuScene.player.setDronePiloting(true, drone.position);
      drone.update(dt, elapsed, camera, director.controls.target, longhuScene.player.position);
      droneHud.sync(drone.getSnapshot());
    }

    const holdingLeader = longhuScene.player.getHoldingLeaderId();
    if (holdingLeader) {
      const tr = longhuScene.remotePlayers.getPeerTransform(holdingLeader, tmpPeerPos);
      if (tr) {
        longhuScene.player.syncFollowLeaderPose(tr.pos, tr.yaw, dt);
      } else {
        longhuScene.player.setHoldingLeader(null);
      }
    }

    const coopCap = longhuScene.player.getCoopCaptainId();
    if (coopCap) {
      const tr = longhuScene.remotePlayers.getPeerTransform(coopCap, tmpPeerPos);
      if (tr && tr.act === 'row') {
        longhuScene.player.syncCoopBoatPose(tr.pos, tr.yaw, dt);
      } else {
        longhuScene.player.leaveCoopBoatPassenger();
      }
    }

    const playerWake = longhuScene.player.update(dt, elapsed, camera, director.controls.target, todState.nightFactor);
    longhuScene.setPlayerWake(playerWake);

    // 更新《光遇》式暖金牵手光带
    const handPartnerId = longhuScene.player.getHoldingLeaderId() ?? longhuScene.player.getHoldingFollowerId();
    if (handPartnerId) {
      const partnerPos = longhuScene.remotePlayers.getPeerPosition(handPartnerId, tmpPeerPos);
      longhuScene.socialFx.updateHandLink(Boolean(partnerPos), longhuScene.player.position, partnerPos, elapsed);
    } else {
      longhuScene.socialFx.updateHandLink(false, null, null, elapsed);
    }

    if (coverMode) {
      // 封面动态电影环拍龙湖开阔湖面全景（避开南岸住宅楼群，直览波光湖面、游龙、音乐喷泉与北岸天际线）
      const ang = elapsed * 0.10;
      camera.position.set(54 + Math.sin(ang) * 78, 48 + Math.sin(elapsed * 0.16) * 5, 96 + Math.cos(ang) * 16);
      director.controls.target.set(62, 6, -30);
      camera.lookAt(director.controls.target);
    } else if (wardrobeMode) {
      // 3D 换装间全身 / 选鞋近景特写机位平滑切换
      wardrobeCurrentYaw += (wardrobeTargetYaw - wardrobeCurrentYaw) * Math.min(1, dt * 11);
      longhuScene.player.setPreviewYaw(wardrobeCurrentYaw);
      computeWardrobeCameraPose();
      camera.position.lerp(wardrobeCamPos, Math.min(1, dt * 7.5));
      director.controls.target.lerp(wardrobeLookTarget, Math.min(1, dt * 7.5));
      camera.lookAt(director.controls.target);
    } else if (!droneMode) {
      director.update(dt, longhuScene);
    }

    longhuScene.update(elapsed, dt, todState, rainFactor, seasonState);
    {
      const ps = longhuScene.player.getSnapshot();
      multiplayer.tickLocalState({
        x: longhuScene.player.position.x,
        y: longhuScene.player.position.y,
        z: longhuScene.player.position.z,
        yaw: longhuScene.player.getYaw(),
        act: longhuScene.player.getHeroAnimState(),
        bk: longhuScene.player.getBoatKind(),
        fl: longhuScene.player.isFlashlightOn(),
        fc: ps.totalFishCaught,
        cc: ps.cicadaCount,
        hf: multiplayer.getHighFiveCount(),
      });
    }
    ambientAudio.updateSpatial(camera.position, todState.nightFactor, rainFactor, elapsed);
    lanternModal.updateProjectedLabels(camera, longhuScene.lanterns.getFeaturedLanterns());
    {
      const mpSnap = multiplayer.getSnapshot();
      const projectedPeers = longhuScene.remotePlayers.getProjectedPeers();
      multiplayerPanel.updateProjectedLabels(
        camera,
        projectedPeers,
        longhuScene.player.position,
        mpSnap.selfName,
        mpSnap.selfColorIdx,
        playMode && mpSnap.peers.length > 0
      );

      // 实时检测最近在线好友（船旁 13.5m 可上船同乘，步行 6.8m 可击掌/牵手/双人合拍）
      let nearest: {
        id: string;
        name: string;
        dist: number;
        x: number;
        y: number;
        z: number;
        yaw: number;
        act: ReturnType<typeof longhuScene.player.getHeroAnimState>;
      } | null = null;
      if (playMode && mpSnap.peers.length > 0) {
        const px = longhuScene.player.position.x;
        const pz = longhuScene.player.position.z;
        for (let i = 0; i < mpSnap.peers.length; i++) {
          const p = mpSnap.peers[i];
          const d = Math.hypot(p.x - px, p.z - pz);
          if (!nearest || d < nearest.dist) {
            nearest = { id: p.id, name: p.name, dist: d, x: p.x, y: p.y, z: p.z, yaw: p.yaw, act: p.act };
          }
        }
      }
      const withinRange = nearest && (nearest.act === 'row' ? nearest.dist <= 13.5 : nearest.dist <= 6.8);
      longhuScene.player.setNearestPeerHint(withinRange ? nearest : null);
    }
    if (playMode) {
      playHud.sync(longhuScene.player.getSnapshot());
      syncAllDockModes();
    }
    if (longhuScene.preRender) {
      longhuScene.preRender(renderer, scene, camera);
    }

    const focusDist = camera.position.distanceTo(director.controls.target);
    postPipeline.update(focusDist, todState.nightFactor);
    postPipeline.render();
    if (pendingPostcardCapture) {
      pendingPostcardCapture = false;
      const mpSnap = multiplayer.getSnapshot();
      const pSnap = longhuScene.player.getSnapshot();
      postcardModal.renderFromCanvas(renderer.domElement, {
        roomLabel: mpSnap.roomLabel,
        timeLabel: formatHoursLabel(currentHours),
        seasonLabel: SEASON_LABELS[seasonState.activeId] ?? '夏',
        locationName: playMode ? pSnap.locationName : '龙湖全景',
        selfName: mpSnap.selfName,
        companionNames: mpSnap.peers.map((p) => p.name),
      });
    }
    videoRecorder.captureFrame();
  }

  animate();
}

bootstrap();
