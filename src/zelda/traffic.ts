import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BRIDGE_XS, ROAD_Y, getContinuousBridgeRoadY } from './layout';
import { toonMat } from './toon';

export interface TrafficTrack {
  start: THREE.Vector3;
  end: THREE.Vector3;
  count: number;
  speed: number;
  getY?: (x: number, z: number) => number;
}

export interface TrafficHandle {
  group: THREE.Group;
  update: (elapsed: number, nightFactor: number) => void;
}

/** 糖果色圆角玩具感城市车流（4 座跨湖桥全线畅通，沿连续引桥+拱面丝滑爬坡，绝不穿进桥底） */
export function createZeldaTraffic(): TrafficHandle {
  const group = new THREE.Group();

  const bodyColors = ['#f3efe4', '#4f8fd0', '#e0604c', '#5cb39a', '#f0c04a', '#36506e'];
  const headMat = toonMat({ color: '#fff8de', emissive: '#ffefbd', emissiveIntensity: 0, rim: 0.2, roofMask: false });
  const tailMat = toonMat({ color: '#9c2222', emissive: '#ff2b2b', emissiveIntensity: 0, rim: 0.2, roofMask: false });
  const cabinMat = toonMat({ color: '#2b4a64', roughness: 0.16, metalness: 0.22, envMapIntensity: 1.35, rim: 0.5, roofMask: false });
  const wheelMat = toonMat({ color: '#22262e', roughness: 0.86, metalness: 0.04, rim: 0.15, roofMask: false });

  const chassisGeo = new RoundedBoxGeometry(1.66, 0.58, 3.6, 2, 0.16);
  const cabinGeo = new RoundedBoxGeometry(1.36, 0.52, 1.95, 2, 0.18);
  const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 10);
  wheelGeo.rotateZ(Math.PI * 0.5);

  const bridgeTracks: TrafficTrack[] = BRIDGE_XS.flatMap((bx) => [
    {
      start: new THREE.Vector3(bx - 2.35, ROAD_Y + 0.03, -142),
      end: new THREE.Vector3(bx - 2.35, ROAD_Y + 0.03, 96),
      count: 4,
      speed: 10.2,
      getY: (_x, z) => getContinuousBridgeRoadY(bx, z) + 0.03,
    },
    {
      start: new THREE.Vector3(bx + 2.35, ROAD_Y + 0.03, 96),
      end: new THREE.Vector3(bx + 2.35, ROAD_Y + 0.03, -142),
      count: 4,
      speed: 9.8,
      getY: (_x, z) => getContinuousBridgeRoadY(bx, z) + 0.03,
    },
  ]);

  const tracks: TrafficTrack[] = [
    // 北幅双向车道（双黄线 z = 102）
    { start: new THREE.Vector3(380, ROAD_Y + 0.03, 99.45), end: new THREE.Vector3(-340, ROAD_Y + 0.03, 99.45), count: 10, speed: 14.5 },
    { start: new THREE.Vector3(-340, ROAD_Y + 0.03, 104.55), end: new THREE.Vector3(380, ROAD_Y + 0.03, 104.55), count: 8, speed: 13.0 },
    // 南幅双向车道（双黄线 z = 118）
    { start: new THREE.Vector3(380, ROAD_Y + 0.03, 115.45), end: new THREE.Vector3(-340, ROAD_Y + 0.03, 115.45), count: 8, speed: 13.5 },
    { start: new THREE.Vector3(-340, ROAD_Y + 0.03, 120.55), end: new THREE.Vector3(380, ROAD_Y + 0.03, 120.55), count: 10, speed: 14.0 },
    ...bridgeTracks,
  ];

  const bodyMats = bodyColors.map((hex) =>
    toonMat({ color: hex, roughness: 0.24, metalness: 0.32, envMapIntensity: 1.25, rim: 0.55, roofMask: false })
  );

  interface CarItem {
    mesh: THREE.Group;
    track: TrafficTrack;
    offset: number;
  }
  const cars: CarItem[] = [];

  let colorIdx = 0;
  for (const track of tracks) {
    const dir = new THREE.Vector3().subVectors(track.end, track.start);
    const angle = Math.atan2(dir.x, dir.z);

    for (let i = 0; i < track.count; i++) {
      const car = new THREE.Group();
      const bodyMat = bodyMats[colorIdx++ % bodyMats.length];

      const chassis = new THREE.Mesh(chassisGeo, bodyMat);
      chassis.position.y = 0.54;
      chassis.castShadow = true;

      const cabin = new THREE.Mesh(cabinGeo, cabinMat);
      cabin.position.set(0, 1.0, -0.1);
      cabin.castShadow = true;
      car.add(chassis, cabin);

      for (const wx of [-0.78, 0.78]) {
        for (const wz of [-1.08, 1.08]) {
          const wh = new THREE.Mesh(wheelGeo, wheelMat);
          wh.position.set(wx, 0.32, wz);
          car.add(wh);
        }
      }

      const headL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.08), headMat);
      headL.position.set(-0.5, 0.56, 1.82);
      const headR = headL.clone();
      headR.position.x = 0.5;

      const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.08), tailMat);
      tailL.position.set(-0.5, 0.58, -1.82);
      const tailR = tailL.clone();
      tailR.position.x = 0.5;

      car.add(headL, headR, tailL, tailR);
      car.rotation.order = 'YXZ';
      car.rotation.y = angle;
      car.traverse((o) => o.layers.set(1));
      group.add(car);

      cars.push({
        mesh: car,
        track,
        offset: i / track.count + (colorIdx % 7) * 0.03,
      });
    }
  }

  const tmpNext = new THREE.Vector3();

  return {
    group,
    update(elapsed: number, nightFactor: number) {
      const glow = THREE.MathUtils.smoothstep(nightFactor, 0.15, 0.9);
      headMat.emissiveIntensity = glow * 3.0;
      tailMat.emissiveIntensity = glow * 2.5;
      for (const item of cars) {
        const len = item.track.start.distanceTo(item.track.end);
        const t = ((elapsed * item.track.speed) / Math.max(1, len) + item.offset) % 1;
        item.mesh.position.lerpVectors(item.track.start, item.track.end, t);
        if (item.track.getY) {
          const y0 = item.track.getY(item.mesh.position.x, item.mesh.position.z);
          item.mesh.position.y = y0;
          const tNext = Math.min(1, t + 1.8 / Math.max(1, len));
          tmpNext.lerpVectors(item.track.start, item.track.end, tNext);
          const y1 = item.track.getY(tmpNext.x, tmpNext.z);
          const dist = Math.hypot(tmpNext.x - item.mesh.position.x, tmpNext.z - item.mesh.position.z);
          item.mesh.rotation.x = dist > 0.01 ? -Math.atan2(y1 - y0, dist) : 0;
        }
      }
    },
  };
}
