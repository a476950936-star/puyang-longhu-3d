import * as THREE from 'three';
import {
  BRIDGE_XS,
  CAMERA_PRESETS,
  FOUNTAIN_WATER_LIGHTS,
  getAllPiers,
  getAllUrbanBuildingSpecs,
  type CameraPresetSpec,
} from './layout';
import type { TimeOfDayState } from './sky';
import type { SeasonState } from './season';
import { updateToonUniforms } from './toon';
import { createZeldaTerrain } from './terrain';
import { createLonghuWater } from './water';
import { createZeldaFoliage } from './foliage';
import { createZeldaArchitecture } from './architecture';
import { createZeldaTraffic } from './traffic';
import { createZeldaBoatsAndDragonRaft } from './boats';
import { createZeldaFountain } from './fountain';
import { createUnderwaterFish } from './fish';
import { createIslandBirds } from './birds';
import { createMiniatureProps } from './props';
import { createAdminLightShow, type AdminLightShowHandle } from './adminLightShow';
import { createFeedingSystem, type FeedingSystemHandle } from './feeding';
import { createLanternSystem, type LanternSystemHandle } from './lanterns';
import { createSeasonalEffects } from './seasonalEffects';
import { createLakesideNpcs } from './npcs';
import { createCicadaHuntSystem, type CicadaHuntHandle } from './cicadaHunt';
import { FireworkSystem } from './fireworks';
import { PlayerController } from './player';
import { RemotePlayersManager } from './remotePlayers';
import { SocialFxSystem } from './socialFx';

export interface LonghuWorldModule {
  readonly id: number;
  readonly key: string;
  readonly name: string;
  readonly shortName: string;
  readonly subtitle: string;
  readonly root: THREE.Group;
  readonly waterMesh: THREE.Mesh;
  readonly aoSkipObjects: THREE.Object3D[];
  readonly presets: CameraPresetSpec[];
  readonly defaultCameraPos: THREE.Vector3;
  readonly defaultTarget: THREE.Vector3;
  readonly focusCenter: THREE.Vector3;
  readonly fireworks: FireworkSystem;
  readonly player: PlayerController;
  readonly adminLightShow: AdminLightShowHandle;
  readonly feeding: FeedingSystemHandle;
  readonly lanterns: LanternSystemHandle;
  readonly cicadaHunt: CicadaHuntHandle;
  readonly remotePlayers: RemotePlayersManager;
  readonly socialFx: SocialFxSystem;
  readonly cinemaArc: {
    startPos: THREE.Vector3;
    endPos: THREE.Vector3;
    startTarget: THREE.Vector3;
    endTarget: THREE.Vector3;
  };
  setWaterQuality: (reflRes: number, frameSkip: number, fullParticles: boolean) => void;
  setPlayerWake: (wake: THREE.Vector4) => void;
  getDragonRaftCameraPose: (outPos: THREE.Vector3, outTarget: THREE.Vector3) => void;
  getStats: () => {
    raftSegments: number;
    boatCount: number;
    bridgeCount: number;
    southResidentialCount: number;
  };
  update: (elapsed: number, dt: number, tod: TimeOfDayState, rainFactor?: number, season?: SeasonState) => void;
  preRender: (renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera) => void;
}

/**
 * 河南濮阳「龙湖」《塞尔达》风格开放世界主装配模块
 */
export function createLonghuWorld(): LonghuWorldModule {
  const root = new THREE.Group();

  const terrain = createZeldaTerrain();
  root.add(terrain.group);

  const water = createLonghuWater({
    width: 1600,
    depth: 700,
    segments: 200,
    pierPositions: getAllPiers(),
  });
  water.mesh.position.set(65, 0, -25);
  root.add(water.mesh);

  const foliage = createZeldaFoliage();
  root.add(foliage.group);

  const architecture = createZeldaArchitecture();
  root.add(architecture.group);

  const traffic = createZeldaTraffic();
  root.add(traffic.group);

  const boatsAndDragon = createZeldaBoatsAndDragonRaft();
  root.add(boatsAndDragon.group);

  const fountain = createZeldaFountain();
  root.add(fountain.group);

  const underwaterFish = createUnderwaterFish();
  root.add(underwaterFish.group);

  const islandBirds = createIslandBirds();
  root.add(islandBirds.group);

  const miniatureProps = createMiniatureProps();
  root.add(miniatureProps.group);

  const adminLightShow = createAdminLightShow();
  root.add(adminLightShow.group);

  const feeding = createFeedingSystem();
  root.add(feeding.group);

  const lanterns = createLanternSystem();
  root.add(lanterns.group);

  const seasonalEffects = createSeasonalEffects();
  root.add(seasonalEffects.group);

  const npcs = createLakesideNpcs();
  root.add(npcs.group);

  const cicadaHunt = createCicadaHuntSystem(foliage.treeSpecs);
  root.add(cicadaHunt.group);

  const fireworks = new FireworkSystem();
  root.add(fireworks.group);

  const player = new PlayerController(fireworks, boatsAndDragon, cicadaHunt);
  root.add(player.group);

  const remotePlayers = new RemotePlayersManager();
  root.add(remotePlayers.group);

  const socialFx = new SocialFxSystem();
  root.add(socialFx.group);

  const lastCamPos = CAMERA_PRESETS[0].pos.clone();
  const southResCount = getAllUrbanBuildingSpecs().filter((b) => b.z > 132).length;

  return {
    id: 0,
    key: 'longhu-zelda',
    name: 'Puyang · 河南濮阳龙湖《塞尔达》开放世界',
    shortName: '濮阳龙湖',
    subtitle: '龙湖 · 塞尔达风格化开放世界',
    root,
    waterMesh: water.mesh,
    aoSkipObjects: [
      water.mesh,
      ...foliage.aoSkipObjects,
      fountain.group,
      ...adminLightShow.aoSkipObjects,
      ...feeding.aoSkipObjects,
      ...lanterns.aoSkipObjects,
      ...seasonalEffects.aoSkipObjects,
      ...cicadaHunt.aoSkipObjects,
      ...player.hero.aoSkipObjects,
      ...remotePlayers.aoSkipObjects,
      ...socialFx.aoSkipObjects,
    ],
    presets: CAMERA_PRESETS,
    defaultCameraPos: CAMERA_PRESETS[0].pos.clone(),
    defaultTarget: CAMERA_PRESETS[0].target.clone(),
    focusCenter: new THREE.Vector3(60, 10, -10),
    fireworks,
    player,
    adminLightShow,
    feeding,
    lanterns,
    cicadaHunt,
    remotePlayers,
    socialFx,
    cinemaArc: {
      startPos: new THREE.Vector3(-290, 80, 22),
      endPos: new THREE.Vector3(340, 82, 24),
      startTarget: new THREE.Vector3(40, 10, -16),
      endTarget: new THREE.Vector3(50, 10, -24),
    },
    setWaterQuality(reflRes: number, frameSkip: number, fullParticles: boolean) {
      water.setReflectionResolution(reflRes, frameSkip);
      foliage.setDensity(fullParticles ? 1.0 : 0.4);
      fountain.setParticleRatio(fullParticles ? 1.0 : 0.6);
    },
    setPlayerWake(wake: THREE.Vector4) {
      boatsAndDragon.boatWakes[7].copy(wake);
    },
    getDragonRaftCameraPose(outPos: THREE.Vector3, outTarget: THREE.Vector3) {
      boatsAndDragon.getDragonRaftCameraPose(outPos, outTarget);
    },
    getStats() {
      return {
        raftSegments: boatsAndDragon.raftSegmentCount,
        boatCount: boatsAndDragon.boatCount,
        bridgeCount: BRIDGE_XS.length,
        southResidentialCount: southResCount,
      };
    },
    update(elapsed: number, dt: number, tod: TimeOfDayState, rainFactor = 0, season?: SeasonState) {
      updateToonUniforms(tod, elapsed, season, rainFactor);
      terrain.setRainFactor(rainFactor);
      if (season) terrain.setSeason(season);
      boatsAndDragon.update(elapsed, dt, tod.nightFactor, tod.sunsetFactor);
      player.bicycles.updateNightLights(tod.nightFactor);
      fireworks.update(dt);
      water.update(
        elapsed,
        tod,
        FOUNTAIN_WATER_LIGHTS,
        boatsAndDragon.raftWorldPositions,
        boatsAndDragon.boatWakes,
        rainFactor,
        season
      );
      foliage.update(elapsed, tod, lastCamPos, season, player.isPlayMode() ? player.position : null);
      architecture.setNightFactor(tod.nightFactor);
      miniatureProps.setNightFactor(tod.nightFactor);
      adminLightShow.update(elapsed, tod.nightFactor);
      feeding.update(dt, elapsed);
      const feedHotspot = feeding.getActiveHotspot();
      underwaterFish.setFeedHotspot(feedHotspot);
      islandBirds.setFeedHotspot(feedHotspot);
      traffic.update(elapsed, tod.nightFactor);
      fountain.update(elapsed, tod.nightFactor);
      underwaterFish.update(elapsed, tod.nightFactor, dt);
      islandBirds.update(elapsed, tod.nightFactor, dt);
      lanterns.update(elapsed, dt, tod.nightFactor);
      seasonalEffects.update(elapsed, dt, tod, season);
      npcs.update(elapsed, dt, tod.nightFactor, rainFactor);
      remotePlayers.update(dt, elapsed, tod.nightFactor);
      socialFx.update(dt, elapsed);
    },
    preRender(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
      lastCamPos.copy(camera.position);
      water.renderPlanarReflection(renderer, scene, camera);
    },
  };
}
