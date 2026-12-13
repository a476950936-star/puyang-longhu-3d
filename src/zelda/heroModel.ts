import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  AVATAR_HAIR_COLORS,
  DEFAULT_AVATAR_CONFIG,
  type AvatarAccessoryId,
  type AvatarConfig,
  type AvatarGlassesId,
  type AvatarHatId,
  type AvatarOutfitId,
  type AvatarShoesId,
} from './avatarConfig';
import {
  BIKE_BB_POS,
  BIKE_CRANK_RADIUS,
  BIKE_GRIP_IN_STEER,
  BIKE_HEAD_POS,
  BIKE_SADDLE_POS,
} from './bicycles';
import { toonMat } from './toon';

export type HeroAnimState =
  | 'idle'
  | 'run'
  | 'swim'
  | 'bike'
  | 'drone'
  | 'row'
  | 'boat_passenger'
  | 'ferry'
  | 'ride_dragon'
  | 'fish';

export type HeroDuoPose = 'none' | 'heart_left' | 'heart_right' | 'peace' | 'holding_left' | 'holding_right';

export interface HeroPalette {
  yoke: string;
  cap: string;
  accent: string;
  shoeTrim: string;
}

export interface HeroPoseParams {
  elapsed: number;
  walkPhase: number;
  sprinting: boolean;
  celebrating: boolean;
  waving?: boolean;
  duoPose?: HeroDuoPose;
  oarPhase: number;
  fishBite: boolean;
  pedalAngle: number;
  steerAngle: number;
  bikeSpeedRatio: number;
  droneLookPitch: number;
}

const DEFAULT_PALETTES: HeroPalette[] = [
  { yoke: '#457db8', cap: '#26436e', accent: '#eb6e4b', shoeTrim: '#3b6cb5' },
  { yoke: '#e06a3b', cap: '#9c3d1e', accent: '#ffd257', shoeTrim: '#d95c2b' },
  { yoke: '#2e9e86', cap: '#1a6154', accent: '#ff9e5e', shoeTrim: '#23826d' },
  { yoke: '#7e5ad1', cap: '#4a3288', accent: '#ff89b5', shoeTrim: '#6844b8' },
  { yoke: '#de5b88', cap: '#8f2e54', accent: '#ffd978', shoeTrim: '#c44572' },
  { yoke: '#c98f28', cap: '#7a5314', accent: '#4cc4e8', shoeTrim: '#b0781a' },
];

/**
 * 现代城市航拍旅人主角（支持全套 3D 性别发型、帽子、眼镜、服饰、鞋履与背饰换装）
 * 严禁使用积木方块拼凑与任何绿色帽子
 */
export class HeroCharacter {
  public readonly root = new THREE.Group();
  public readonly bodyPivot = new THREE.Group();
  public readonly headPivot = new THREE.Group();
  public readonly armL = new THREE.Group();
  public readonly armR = new THREE.Group();
  public readonly forearmL = new THREE.Group();
  public readonly forearmR = new THREE.Group();
  public readonly legL = new THREE.Group();
  public readonly legR = new THREE.Group();
  public readonly shinL = new THREE.Group();
  public readonly shinR = new THREE.Group();
  public readonly rodGroup = new THREE.Group();
  public readonly controllerGroup = new THREE.Group();
  public readonly aoSkipObjects: THREE.Object3D[] = [];

  private readonly controllerChestGroup = new THREE.Group();

  // 可换色材质
  private readonly hairMat: THREE.MeshStandardMaterial;
  private readonly jacketMat: THREE.MeshStandardMaterial;
  private readonly yokeBlueMat: THREE.MeshStandardMaterial;
  private readonly capNavyMat: THREE.MeshStandardMaterial;
  private readonly accentCoralMat: THREE.MeshStandardMaterial;
  private readonly pantsMat: THREE.MeshStandardMaterial;
  private readonly shoeTrimMat: THREE.MeshStandardMaterial;
  private readonly glowSoleMat: THREE.MeshStandardMaterial;

  // 模块化换装挂件
  private readonly torsoMesh: THREE.Mesh;
  private readonly boyHairGroup = new THREE.Group();
  private readonly girlHairGroup = new THREE.Group();
  private readonly girlLashesGroup = new THREE.Group();
  private readonly ponytailPivot = new THREE.Group();
  private readonly girlSkirtGroup = new THREE.Group();

  private readonly hatGroups: Record<AvatarHatId, THREE.Group>;
  private readonly glassesGroups: Record<AvatarGlassesId, THREE.Group>;
  private readonly outfitGroups: Record<AvatarOutfitId, THREE.Group>;
  private readonly shoeGroupsL: Record<AvatarShoesId, THREE.Group>;
  private readonly shoeGroupsR: Record<AvatarShoesId, THREE.Group>;
  private readonly accessoryGroups: Record<AvatarAccessoryId, THREE.Group>;

  // 动态配饰节点（精灵光翼扇动、漂浮气球摇曳 & 物理飘动渐变双尾围巾）
  private readonly wingL = new THREE.Group();
  private readonly wingR = new THREE.Group();
  private readonly balloonFloatPivot = new THREE.Group();
  private readonly scarfTailPivot = new THREE.Group();
  private readonly scarfRibbonGeoA: THREE.BufferGeometry;
  private readonly scarfRibbonGeoB: THREE.BufferGeometry;
  private readonly scarfSegs = 11;

  private avatarConfig: AvatarConfig = { ...DEFAULT_AVATAR_CONFIG };

  constructor(palette?: HeroPalette) {
    const skinMat = toonMat({ color: '#ffdfc4', rim: 0.48, roofMask: false, snow: false });
    this.hairMat = toonMat({ color: '#262a34', rim: 0.45, roofMask: false, snow: false });
    const capCreamMat = toonMat({ color: '#f4f1e8', rim: 0.65, roofMask: false, snow: false });
    this.capNavyMat = toonMat({ color: palette?.cap ?? '#26436e', rim: 0.72, roofMask: false, snow: false });
    this.jacketMat = toonMat({ color: '#f4f3ef', rim: 0.72, roofMask: false, snow: false });
    this.yokeBlueMat = toonMat({ color: palette?.yoke ?? '#457db8', rim: 0.78, roofMask: false, snow: false });
    this.accentCoralMat = toonMat({ color: palette?.accent ?? '#eb6e4b', rim: 0.75, roofMask: false, snow: false });
    this.pantsMat = toonMat({ color: '#37475e', rim: 0.55, roofMask: false, snow: false });
    const shoeMat = toonMat({ color: '#f7f8fa', rim: 0.60, roofMask: false, snow: false });
    this.shoeTrimMat = toonMat({ color: palette?.shoeTrim ?? '#3b6cb5', rim: 0.55, roofMask: false, snow: false });
    const packMat = toonMat({ color: '#2b3648', rim: 0.65, roofMask: false, snow: false });
    const packTanMat = toonMat({ color: '#c48954', rim: 0.60, roofMask: false, snow: false });
    const eyeMat = toonMat({ color: '#1a202c', rim: 0.0, roofMask: false, snow: false });
    const whiteMat = toonMat({ color: '#ffffff', rim: 0.0, roofMask: false, snow: false });
    const blushMat = toonMat({ color: '#ff9e9e', rim: 0.0, roofMask: false, snow: false });
    const goldMat = toonMat({ color: '#f6c858', rim: 0.85, roofMask: false, snow: false });
    const crimsonMat = toonMat({ color: '#d84145', rim: 0.75, roofMask: false, snow: false });
    const strawMat = toonMat({ color: '#ecc878', rim: 0.65, roofMask: false, snow: false });
    const bootLeatherMat = toonMat({ color: '#9c5a33', rim: 0.6, roofMask: false, snow: false });
    const darkSoleMat = toonMat({ color: '#232832', rim: 0.3, roofMask: false, snow: false });
    const loaferMat = toonMat({ color: '#422c24', rim: 0.55, roofMask: false, snow: false });
    const ctrlBodyMat = toonMat({ color: '#262d3a', rim: 0.5, roofMask: false, snow: false });
    const ctrlScreenMat = toonMat({
      color: '#5ce1ff',
      emissive: '#38c8f5',
      emissiveIntensity: 0.9,
      rim: 0.2,
      roofMask: false,
      snow: false,
    });
    this.glowSoleMat = toonMat({
      color: '#6bf6ff',
      emissive: '#32dcff',
      emissiveIntensity: 1.45,
      rim: 0.3,
      roofMask: false,
      snow: false,
    });

    this.root.add(this.bodyPivot);

    // 1. 基础圆润躯干（LatheGeometry 细腻腰肩过渡）
    const torsoProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.24, 0.02),
      new THREE.Vector2(0.27, 0.22),
      new THREE.Vector2(0.25, 0.42),
      new THREE.Vector2(0.28, 0.64),
      new THREE.Vector2(0.21, 0.78),
      new THREE.Vector2(0.11, 0.83),
      new THREE.Vector2(0.0, 0.83),
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoProfile, 20);
    torsoGeo.scale(1.06, 1.0, 0.76);
    this.torsoMesh = new THREE.Mesh(torsoGeo, this.jacketMat);
    this.torsoMesh.position.y = 0.68;
    this.torsoMesh.castShadow = true;
    this.bodyPivot.add(this.torsoMesh);

    // 女生微摆裙摆（国风/假日装扮下自动展示，清晰露出修长小腿与鞋履）
    const skirtGeo = new THREE.CylinderGeometry(0.24, 0.35, 0.28, 22, 1, false);
    skirtGeo.scale(1.04, 1.0, 0.85);
    const skirtMain = new THREE.Mesh(skirtGeo, this.yokeBlueMat);
    skirtMain.position.set(0, 0.71, 0);
    skirtMain.castShadow = true;
    const skirtTrim = new THREE.Mesh(new THREE.TorusGeometry(0.345, 0.018, 8, 26), goldMat);
    skirtTrim.scale.set(1.04, 0.85, 1.0);
    skirtTrim.rotation.x = Math.PI * 0.5;
    skirtTrim.position.set(0, 0.57, 0);
    this.girlSkirtGroup.add(skirtMain, skirtTrim);
    this.girlSkirtGroup.visible = false;
    this.bodyPivot.add(this.girlSkirtGroup);

    // --- 4 款服饰装饰层 ---
    const outfitJacket = new THREE.Group();
    const yokeGeo = new THREE.SphereGeometry(0.295, 20, 14, 0, Math.PI * 2, 0.12, Math.PI * 0.42);
    yokeGeo.scale(1.04, 0.82, 0.76);
    const yoke = new THREE.Mesh(yokeGeo, this.yokeBlueMat);
    yoke.position.y = 1.25;
    yoke.castShadow = true;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.052, 10, 20), this.yokeBlueMat);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(0, 1.46, 0.01);
    const hoodBack = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), this.yokeBlueMat);
    hoodBack.scale.set(1.15, 0.65, 0.72);
    hoodBack.position.set(0, 1.42, -0.17);
    const zipper = new THREE.Mesh(new RoundedBoxGeometry(0.045, 0.56, 0.04, 1, 0.015), this.accentCoralMat);
    zipper.position.set(0, 1.06, 0.215);
    outfitJacket.add(yoke, collar, hoodBack, zipper);

    const outfitHoodie = new THREE.Group();
    const hoodieShellGeo = new THREE.LatheGeometry(torsoProfile, 18);
    hoodieShellGeo.scale(1.12, 0.99, 0.82);
    const hoodieShell = new THREE.Mesh(hoodieShellGeo, this.yokeBlueMat);
    hoodieShell.position.y = 0.69;
    hoodieShell.castShadow = true;
    const pocket = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.18, 0.08, 2, 0.03), this.capNavyMat);
    pocket.position.set(0, 0.91, 0.21);
    const hoodieHood = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), this.yokeBlueMat);
    hoodieHood.scale.set(1.15, 0.62, 0.85);
    hoodieHood.position.set(0, 1.44, -0.15);
    const hoodieCollar = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.058, 10, 20), this.yokeBlueMat);
    hoodieCollar.rotation.x = Math.PI * 0.5;
    hoodieCollar.position.set(0, 1.45, 0.01);
    for (const sx of [-0.06, 0.06]) {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.22, 6), whiteMat);
      cord.position.set(sx, 1.31, 0.22);
      outfitHoodie.add(cord);
    }
    outfitHoodie.add(hoodieShell, pocket, hoodieHood, hoodieCollar);

    const outfitHanfu = new THREE.Group();
    const hanfuBodyGeo = new THREE.LatheGeometry(torsoProfile, 18);
    hanfuBodyGeo.scale(1.09, 1.01, 0.80);
    const hanfuBody = new THREE.Mesh(hanfuBodyGeo, this.yokeBlueMat);
    hanfuBody.position.y = 0.69;
    hanfuBody.castShadow = true;
    // 立领与交领金边
    const mandCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.145, 0.10, 18), goldMat);
    mandCollar.position.set(0, 1.48, 0.01);
    const lapel = new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.045, 0.04, 1, 0.012), goldMat);
    lapel.position.set(0.02, 1.32, 0.215);
    lapel.rotation.z = -0.45;
    // 盘扣 3 枚 + 金纹腰封
    for (let i = 0; i < 3; i++) {
      const knot = new THREE.Mesh(new RoundedBoxGeometry(0.08, 0.022, 0.03, 1, 0.008), goldMat);
      knot.position.set(0.08, 1.24 - i * 0.11, 0.22);
      outfitHanfu.add(knot);
    }
    const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.278, 0.282, 0.12, 20), this.accentCoralMat);
    sash.scale.set(1.06, 1.0, 0.78);
    sash.position.set(0, 0.86, 0);
    const sashPendant = new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.26, 0.03, 1, 0.01), goldMat);
    sashPendant.position.set(0.12, 0.70, 0.21);
    outfitHanfu.add(hanfuBody, mandCollar, lapel, sash, sashPendant);

    const outfitResort = new THREE.Group();
    const resortVestGeo = new THREE.LatheGeometry(torsoProfile, 18);
    resortVestGeo.scale(1.07, 0.96, 0.78);
    const resortVest = new THREE.Mesh(resortVestGeo, whiteMat);
    resortVest.position.y = 0.71;
    // 清爽海风横条纹 + 披肩结
    for (let i = 0; i < 3; i++) {
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.275, 0.045, 20), this.yokeBlueMat);
      stripe.scale.set(1.06, 1.0, 0.79);
      stripe.position.set(0, 0.90 + i * 0.14, 0);
      outfitResort.add(stripe);
    }
    const capelet = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.055, 10, 22), this.accentCoralMat);
    capelet.rotation.x = Math.PI * 0.5;
    capelet.scale.set(1.15, 0.85, 1.0);
    capelet.position.set(0, 1.40, -0.01);
    const bowTie = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.06, 0.05, 2, 0.02), this.accentCoralMat);
    bowTie.position.set(0, 1.38, 0.21);
    outfitResort.add(resortVest, capelet, bowTie);

    this.outfitGroups = {
      jacket: outfitJacket,
      hoodie: outfitHoodie,
      hanfu: outfitHanfu,
      resort: outfitResort,
    };
    Object.values(this.outfitGroups).forEach((g) => this.bodyPivot.add(g));

    // --- 2. 5 款背饰与配饰 ---
    // (a) 双肩旅行包
    const accBackpack = new THREE.Group();
    accBackpack.position.set(0, 1.08, -0.25);
    const packMain = new THREE.Mesh(new RoundedBoxGeometry(0.38, 0.46, 0.2, 3, 0.075), packMat);
    packMain.castShadow = true;
    const packBase = new THREE.Mesh(new RoundedBoxGeometry(0.37, 0.12, 0.195, 2, 0.04), packTanMat);
    packBase.position.y = -0.18;
    const packPocket = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.2, 0.08, 2, 0.035), packMat);
    packPocket.position.set(0, -0.07, -0.1);
    accBackpack.add(packMain, packBase, packPocket);
    for (const sx of [-0.14, 0.14]) {
      const strap = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.46, 0.04, 1, 0.015), packMat);
      strap.position.set(sx, 0.06, 0.34);
      strap.rotation.x = 0.12;
      accBackpack.add(strap);
    }

    // (b) 斜挎复古微单相机
    const accCamera = new THREE.Group();
    const camStrap = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.022, 8, 28), bootLeatherMat);
    camStrap.scale.set(0.82, 1.15, 0.72);
    camStrap.position.set(0.02, 1.14, 0.01);
    camStrap.rotation.set(0.18, 0.0, 0.62);
    const camBody = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.14, 0.09, 2, 0.024), ctrlBodyMat);
    camBody.position.set(0.16, 0.93, 0.25);
    camBody.rotation.y = 0.35;
    const camTop = new THREE.Mesh(new RoundedBoxGeometry(0.21, 0.04, 0.085, 1, 0.01), whiteMat);
    camTop.position.set(0.16, 1.00, 0.25);
    camTop.rotation.y = 0.35;
    const camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.08, 16), goldMat);
    camLens.rotation.x = Math.PI * 0.5;
    camLens.rotation.z = -0.35;
    camLens.position.set(0.18, 0.92, 0.31);
    const camGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.02, 14), ctrlScreenMat);
    camGlass.rotation.x = Math.PI * 0.5;
    camGlass.rotation.z = -0.35;
    camGlass.position.set(0.195, 0.92, 0.345);
    accCamera.add(camStrap, camBody, camTop, camLens, camGlass);

    // (c) 《云海四境》式暖意双尾渐变飘动围巾（11 段物理波浪丝带：绯橙→暖金渐变）
    const accScarf = new THREE.Group();
    const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.188, 0.068, 12, 24), this.accentCoralMat);
    scarfRing.rotation.x = Math.PI * 0.5;
    scarfRing.position.set(0, 1.46, 0.01);

    const buildScarfRibbonGeo = (segs: number, startHex: string, endHex: string): THREE.BufferGeometry => {
      const geo = new THREE.BufferGeometry();
      const verts = (segs + 1) * 2;
      const positions = new Float32Array(verts * 3);
      const colors = new Float32Array(verts * 3);
      const indices: number[] = [];
      const c0 = new THREE.Color(startHex);
      const c1 = new THREE.Color(endHex);
      const tmp = new THREE.Color();
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        tmp.copy(c0).lerp(c1, Math.pow(t, 0.85));
        for (let k = 0; k < 2; k++) {
          const vi = (i * 2 + k) * 3;
          colors[vi] = tmp.r;
          colors[vi + 1] = tmp.g;
          colors[vi + 2] = tmp.b;
        }
        if (i < segs) {
          const a = i * 2;
          indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geo.setIndex(indices);
      return geo;
    };

    const scarfRibbonMat = toonMat({
      vertexColors: true,
      side: THREE.DoubleSide,
      roughness: 0.62,
      rim: 0.92,
      roofMask: false,
      snow: false,
    });
    this.scarfRibbonGeoA = buildScarfRibbonGeo(this.scarfSegs, '#e44d2a', '#ffb842');
    this.scarfRibbonGeoB = buildScarfRibbonGeo(this.scarfSegs, '#d84528', '#ff9e38');
    const scarfMeshA = new THREE.Mesh(this.scarfRibbonGeoA, scarfRibbonMat);
    const scarfMeshB = new THREE.Mesh(this.scarfRibbonGeoB, scarfRibbonMat);
    scarfMeshA.castShadow = true;
    scarfMeshB.castShadow = true;
    scarfMeshA.frustumCulled = false;
    scarfMeshB.frustumCulled = false;

    this.scarfTailPivot.position.set(0.05, 1.44, -0.20);
    this.scarfTailPivot.add(scarfMeshA, scarfMeshB);
    accScarf.add(scarfRing, this.scarfTailPivot);
    this.aoSkipObjects.push(scarfMeshA, scarfMeshB);

    // (d) 轻柔透明精灵光翼
    const accWings = new THREE.Group();
    const wingMat = new THREE.MeshStandardMaterial({
      color: '#d8f4ff',
      emissive: '#88dcff',
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0.72,
      roughness: 0.2,
      metalness: 0.1,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.bezierCurveTo(0.28, 0.36, 0.72, 0.42, 0.62, 0.08);
    wingShape.bezierCurveTo(0.55, -0.12, 0.32, -0.05, 0.44, -0.26);
    wingShape.bezierCurveTo(0.32, -0.44, 0.08, -0.26, 0, -0.06);
    const wingGeo = new THREE.ShapeGeometry(wingShape, 14);
    const wingMeshR = new THREE.Mesh(wingGeo, wingMat);
    const wingMeshL = new THREE.Mesh(wingGeo, wingMat);
    wingMeshL.scale.x = -1;
    this.wingR.position.set(0.07, 1.20, -0.22);
    this.wingL.position.set(-0.07, 1.20, -0.22);
    this.wingR.add(wingMeshR);
    this.wingL.add(wingMeshL);
    accWings.add(this.wingL, this.wingR);
    this.aoSkipObjects.push(wingMeshL, wingMeshR);

    // (e) 龙湖漂浮小黄鸭气球
    const accBalloon = new THREE.Group();
    this.balloonFloatPivot.position.set(0.24, 1.26, -0.22);
    const stringMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.92, 6), whiteMat);
    stringMesh.position.set(0.06, 0.46, -0.04);
    stringMesh.rotation.z = -0.12;
    const balMat = toonMat({ color: '#ffd54a', emissive: '#ffbb2e', emissiveIntensity: 0.18, rim: 0.9, roofMask: false, snow: false });
    const balBody = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 16), balMat);
    balBody.scale.set(1.0, 1.08, 0.96);
    balBody.position.set(0.12, 1.02, -0.08);
    const balBill = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.055, 0.10, 2, 0.02), this.accentCoralMat);
    balBill.position.set(0.12, 0.99, 0.15);
    for (const sx of [-0.07, 0.07]) {
      const bEye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), eyeMat);
      bEye.position.set(0.12 + sx, 1.06, 0.13);
      this.balloonFloatPivot.add(bEye);
    }
    this.balloonFloatPivot.add(stringMesh, balBody, balBill);
    accBalloon.add(this.balloonFloatPivot);

    this.accessoryGroups = {
      backpack: accBackpack,
      camera: accCamera,
      scarf: accScarf,
      wings: accWings,
      balloon: accBalloon,
    };
    Object.values(this.accessoryGroups).forEach((g) => this.bodyPivot.add(g));

    // 3. 头部（细腻圆润脸庞 + 双性别发型 + 5 款帽子 + 5 款眼镜）
    this.headPivot.position.set(0, 1.50, 0.01);
    this.bodyPivot.add(this.headPivot);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.14, 12), skinMat);
    neck.position.y = 0.02;
    this.headPivot.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 20), skinMat);
    head.scale.set(1.0, 1.04, 0.96);
    head.position.y = 0.25;
    head.castShadow = true;
    this.headPivot.add(head);

    for (const sx of [-0.27, 0.27]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), skinMat);
      ear.scale.set(0.55, 0.85, 0.7);
      ear.position.set(sx, 0.23, -0.01);
      this.headPivot.add(ear);
    }
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), skinMat);
    nose.position.set(0, 0.22, 0.275);
    this.headPivot.add(nose);

    for (const sx of [-0.095, 0.095]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), eyeMat);
      eye.scale.set(0.9, 1.15, 0.65);
      eye.position.set(sx, 0.25, 0.25);

      const glint = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 8), whiteMat);
      glint.position.set(sx + 0.012, 0.264, 0.268);

      const brow = new THREE.Mesh(new RoundedBoxGeometry(0.078, 0.018, 0.02, 1, 0.008), this.hairMat);
      brow.position.set(sx, 0.315, 0.245);
      brow.rotation.z = sx < 0 ? 0.08 : -0.08;

      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), blushMat);
      cheek.scale.set(1.25, 0.58, 0.38);
      cheek.position.set(sx * 1.68, 0.185, 0.23);

      // 女生精致翘睫毛
      const lash = new THREE.Mesh(new RoundedBoxGeometry(0.042, 0.012, 0.015, 1, 0.005), eyeMat);
      lash.position.set(sx + (sx < 0 ? -0.03 : 0.03), 0.278, 0.255);
      lash.rotation.z = sx < 0 ? -0.45 : 0.45;
      this.girlLashesGroup.add(lash);

      this.headPivot.add(eye, glint, brow, cheek);
    }
    this.girlLashesGroup.visible = false;
    this.headPivot.add(this.girlLashesGroup);

    // 3a. 阳光少年短发（仅包覆头顶与后脑勺，绝不遮挡面部）
    const boyTopHair = new THREE.Mesh(
      new THREE.SphereGeometry(0.292, 20, 14, 0, Math.PI * 2, 0.0, Math.PI * 0.44),
      this.hairMat
    );
    boyTopHair.position.set(0, 0.265, -0.012);
    boyTopHair.rotation.x = -0.22;
    const boyBackHair = new THREE.Mesh(
      new THREE.SphereGeometry(0.292, 18, 14, Math.PI * 0.5, Math.PI, 0.22, Math.PI * 0.55),
      this.hairMat
    );
    boyBackHair.rotation.y = Math.PI * 0.5;
    boyBackHair.position.set(0, 0.255, -0.02);
    this.boyHairGroup.add(boyTopHair, boyBackHair);
    for (const [bx, by, bz, rz] of [
      [-0.12, 0.37, 0.20, 0.34],
      [0.0, 0.39, 0.215, 0.06],
      [0.12, 0.37, 0.20, -0.34],
    ] as Array<[number, number, number, number]>) {
      const lock = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.12, 8), this.hairMat);
      lock.position.set(bx, by, bz);
      lock.rotation.set(Math.PI * 0.76, 0, rz);
      this.boyHairGroup.add(lock);
    }
    this.headPivot.add(this.boyHairGroup);

    // 3b. 元气少女中长发 + 高马尾发带（顶部发冠 + 后脑勺半球 + 侧颜鬓角，完整露出白皙脸庞与腮红）
    const girlTopCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.294, 22, 14, 0, Math.PI * 2, 0.0, Math.PI * 0.43),
      this.hairMat
    );
    girlTopCap.position.set(0, 0.268, -0.015);
    girlTopCap.rotation.x = -0.24;

    const girlBackShell = new THREE.Mesh(
      new THREE.SphereGeometry(0.296, 20, 14, Math.PI * 0.5, Math.PI, 0.20, Math.PI * 0.62),
      this.hairMat
    );
    girlBackShell.rotation.y = Math.PI * 0.5;
    girlBackShell.position.set(0, 0.25, -0.022);
    this.girlHairGroup.add(girlTopCap, girlBackShell);

    // 柔美空气齐刘海（置于眉梢上方）+ 脸颊两侧长发绺
    for (const [bx, by, bz, rz] of [
      [-0.135, 0.38, 0.205, 0.28],
      [-0.045, 0.395, 0.222, 0.10],
      [0.045, 0.395, 0.222, -0.10],
      [0.135, 0.38, 0.205, -0.28],
    ] as Array<[number, number, number, number]>) {
      const bang = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.115, 8), this.hairMat);
      bang.position.set(bx, by, bz);
      bang.rotation.set(Math.PI * 0.78, 0, rz);
      this.girlHairGroup.add(bang);
    }
    for (const sx of [-1, 1]) {
      const sideLock = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.24, 6, 10), this.hairMat);
      sideLock.position.set(sx * 0.268, 0.12, 0.015);
      sideLock.rotation.z = sx * 0.1;
      this.girlHairGroup.add(sideLock);
    }
    // 俏皮高马尾 + 亮色蝴蝶结发圈
    this.ponytailPivot.position.set(0, 0.36, -0.27);
    const scrunchy = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.028, 8, 16), this.accentCoralMat);
    scrunchy.rotation.x = Math.PI * 0.35;
    const tailUpper = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 12), this.hairMat);
    tailUpper.scale.set(0.9, 1.35, 0.85);
    tailUpper.position.set(0, -0.08, -0.09);
    tailUpper.rotation.x = 0.35;
    const tailLower = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.32, 12), this.hairMat);
    tailLower.position.set(0, -0.28, -0.14);
    tailLower.rotation.x = Math.PI + 0.15;
    this.ponytailPivot.add(scrunchy, tailUpper, tailLower);
    this.girlHairGroup.add(this.ponytailPivot);
    this.girlHairGroup.visible = false;
    this.headPivot.add(this.girlHairGroup);

    // 3c. 5 款帽子（无绿帽）
    const hatNone = new THREE.Group();

    // 拼色棒球帽
    const hatCap = new THREE.Group();
    hatCap.position.set(0, 0.345, -0.01);
    hatCap.rotation.x = -0.1;
    const capDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.296, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.52),
      capCreamMat
    );
    capDome.scale.set(1.02, 0.9, 1.04);
    capDome.castShadow = true;
    const capFrontPanel = new THREE.Mesh(
      new THREE.SphereGeometry(0.299, 18, 12, -Math.PI * 0.28, Math.PI * 0.56, 0.08, Math.PI * 0.44),
      this.capNavyMat
    );
    capFrontPanel.rotation.y = Math.PI * 0.5;
    capFrontPanel.scale.set(1.02, 0.9, 1.04);
    const brimGeo = new THREE.CylinderGeometry(0.29, 0.31, 0.032, 20, 1, false, -Math.PI * 0.34, Math.PI * 0.68);
    brimGeo.scale(0.95, 1.0, 1.25);
    const brim = new THREE.Mesh(brimGeo, this.capNavyMat);
    brim.position.set(0, 0.015, 0.14);
    brim.rotation.x = 0.16;
    brim.castShadow = true;
    const capButton = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), this.capNavyMat);
    capButton.position.y = 0.27;
    hatCap.add(capDome, capFrontPanel, brim, capButton);

    // 龙湖夏日草编帽
    const hatStraw = new THREE.Group();
    hatStraw.position.set(0, 0.43, -0.01);
    hatStraw.rotation.x = -0.06;
    const strawBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.49, 0.035, 28), strawMat);
    strawBrim.castShadow = true;
    const strawCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.27, 0.16, 24), strawMat);
    strawCrown.position.y = 0.09;
    strawCrown.castShadow = true;
    const strawRibbon = new THREE.Mesh(new THREE.CylinderGeometry(0.268, 0.276, 0.045, 24), this.accentCoralMat);
    strawRibbon.position.y = 0.035;
    const strawBow = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.055, 0.06, 2, 0.02), this.accentCoralMat);
    strawBow.position.set(0.24, 0.045, 0.12);
    strawBow.rotation.y = 0.5;
    hatStraw.add(strawBrim, strawCrown, strawRibbon, strawBow);

    // 法式艺术贝雷帽
    const hatBeret = new THREE.Group();
    hatBeret.position.set(-0.03, 0.47, -0.01);
    hatBeret.rotation.set(-0.08, 0, 0.22);
    const beretTop = new THREE.Mesh(new THREE.SphereGeometry(0.32, 22, 14), this.capNavyMat);
    beretTop.scale.set(1.12, 0.46, 1.08);
    beretTop.castShadow = true;
    const beretBand = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.038, 10, 24), this.yokeBlueMat);
    beretBand.rotation.x = Math.PI * 0.5;
    beretBand.position.y = -0.07;
    const beretStem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.08, 8), this.capNavyMat);
    beretStem.position.y = 0.16;
    hatBeret.add(beretTop, beretBand, beretStem);

    // 濮阳「中华第一龙」萌趣龙头帽（朱红 + 暖金双龙角 + 小龙脊）
    const hatDragon = new THREE.Group();
    hatDragon.position.set(0, 0.36, -0.01);
    hatDragon.rotation.x = -0.06;
    const dragonHood = new THREE.Mesh(
      new THREE.SphereGeometry(0.305, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
      crimsonMat
    );
    dragonHood.scale.set(1.04, 0.94, 1.06);
    dragonHood.castShadow = true;
    const dragonSnout = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.11, 0.14, 2, 0.04), goldMat);
    dragonSnout.position.set(0, 0.10, 0.27);
    for (const sx of [-1, 1]) {
      // 暖金弯曲小龙角
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.19, 10), goldMat);
      horn.position.set(sx * 0.15, 0.30, 0.04);
      horn.rotation.set(-0.18, 0, -sx * 0.34);
      // 萌趣龙耳
      const dEar = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), crimsonMat);
      dEar.scale.set(0.7, 1.2, 0.5);
      dEar.position.set(sx * 0.28, 0.16, 0.0);
      dEar.rotation.z = -sx * 0.55;
      // 帽檐萌眼
      const dEye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), whiteMat);
      dEye.position.set(sx * 0.10, 0.19, 0.265);
      const dPupil = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), eyeMat);
      dPupil.position.set(sx * 0.10, 0.19, 0.295);
      hatDragon.add(horn, dEar, dEye, dPupil);
    }
    for (let i = 0; i < 3; i++) {
      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.09, 6), goldMat);
      crest.position.set(0, 0.30 - i * 0.04, -0.02 - i * 0.12);
      crest.rotation.x = -0.35 - i * 0.25;
      hatDragon.add(crest);
    }
    hatDragon.add(dragonHood, dragonSnout);

    this.hatGroups = {
      none: hatNone,
      cap: hatCap,
      straw: hatStraw,
      beret: hatBeret,
      dragon: hatDragon,
    };
    Object.values(this.hatGroups).forEach((g) => this.headPivot.add(g));

    // 3d. 5 款眼镜
    const glassesNone = new THREE.Group();

    const lensClearMat = new THREE.MeshStandardMaterial({
      color: '#e8f6ff',
      transparent: true,
      opacity: 0.28,
      roughness: 0.1,
      depthWrite: false,
    });
    const lensDarkMat = new THREE.MeshStandardMaterial({
      color: '#151c2c',
      emissive: '#1e2c48',
      emissiveIntensity: 0.2,
      roughness: 0.15,
      metalness: 0.5,
    });
    const lensStarMat = new THREE.MeshStandardMaterial({
      color: '#ff6ba2',
      emissive: '#ff528f',
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.72,
      roughness: 0.2,
      depthWrite: false,
    });
    const lensGoggleMat = new THREE.MeshStandardMaterial({
      color: '#52e2ff',
      emissive: '#26b6e8',
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 0.78,
      roughness: 0.12,
      depthWrite: false,
    });

    // 复古细金圆框镜
    const glassesRound = new THREE.Group();
    glassesRound.position.set(0, 0.25, 0.28);
    for (const sx of [-0.098, 0.098]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.064, 0.0085, 8, 22), goldMat);
      rim.position.x = sx;
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.058, 18), lensClearMat);
      lens.position.set(sx, 0, 0.002);
      glassesRound.add(rim, lens);
    }
    const rBridge = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.065, 6), goldMat);
    rBridge.rotation.z = Math.PI * 0.5;
    glassesRound.add(rBridge);

    // 潮流墨镜
    const glassesSunglasses = new THREE.Group();
    glassesSunglasses.position.set(0, 0.25, 0.282);
    for (const sx of [-0.10, 0.10]) {
      const frame = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.095, 0.022, 2, 0.018), ctrlBodyMat);
      frame.position.x = sx;
      const shade = new THREE.Mesh(new RoundedBoxGeometry(0.118, 0.072, 0.026, 2, 0.012), lensDarkMat);
      shade.position.x = sx;
      glassesSunglasses.add(frame, shade);
    }
    const sBridge = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.018, 0.018, 1, 0.006), goldMat);
    sBridge.position.y = 0.018;
    glassesSunglasses.add(sBridge);

    // 派对星光炫彩镜
    const glassesStar = new THREE.Group();
    glassesStar.position.set(0, 0.25, 0.284);
    for (const sx of [-0.102, 0.102]) {
      const outer = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.014, 6, 5), goldMat);
      outer.position.x = sx;
      outer.rotation.z = Math.PI / 10;
      const inner = new THREE.Mesh(new THREE.CircleGeometry(0.058, 5), lensStarMat);
      inner.position.set(sx, 0, 0.003);
      inner.rotation.z = Math.PI / 10;
      glassesStar.add(outer, inner);
    }
    const stBridge = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.07, 6), goldMat);
    stBridge.rotation.z = Math.PI * 0.5;
    glassesStar.add(stBridge);

    // 航拍飞行护目镜
    const glassesGoggles = new THREE.Group();
    glassesGoggles.position.set(0, 0.255, 0.278);
    const gBand = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.024, 8, 28), ctrlBodyMat);
    gBand.rotation.x = Math.PI * 0.5;
    gBand.position.set(0, 0, -0.27);
    const gVisorFrame = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.115, 0.045, 2, 0.024), ctrlBodyMat);
    const gVisorGlass = new THREE.Mesh(new RoundedBoxGeometry(0.275, 0.082, 0.052, 2, 0.018), lensGoggleMat);
    glassesGoggles.add(gBand, gVisorFrame, gVisorGlass);

    this.glassesGroups = {
      none: glassesNone,
      round: glassesRound,
      sunglasses: glassesSunglasses,
      star: glassesStar,
      goggles: glassesGoggles,
    };
    Object.values(this.glassesGroups).forEach((g) => this.headPivot.add(g));

    // 4. 分段关节手臂
    const upperArmGeo = new THREE.CylinderGeometry(0.072, 0.064, 0.28, 12);
    upperArmGeo.translate(0, -0.14, 0);
    const forearmGeo = new THREE.CylinderGeometry(0.06, 0.052, 0.26, 12);
    forearmGeo.translate(0, -0.13, 0);
    const handGeo = new THREE.SphereGeometry(0.058, 12, 10);
    handGeo.translate(0, -0.27, 0);

    const buildArm = (pivot: THREE.Group, forearm: THREE.Group, xPos: number) => {
      pivot.position.set(xPos, 1.37, 0.01);
      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.078, 12, 10), this.yokeBlueMat);
      const upper = new THREE.Mesh(upperArmGeo, this.jacketMat);
      upper.castShadow = true;
      forearm.position.set(0, -0.27, 0);
      const lower = new THREE.Mesh(forearmGeo, this.jacketMat);
      lower.castShadow = true;
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.053, 0.015, 8, 14), this.yokeBlueMat);
      cuff.rotation.x = Math.PI * 0.5;
      cuff.position.y = -0.24;
      const hand = new THREE.Mesh(handGeo, skinMat);
      forearm.add(lower, cuff, hand);
      pivot.add(shoulder, upper, forearm);
      this.bodyPivot.add(pivot);
    };
    buildArm(this.armL, this.forearmL, -0.32);
    buildArm(this.armR, this.forearmR, 0.32);

    // 5. 手持无人机遥控器
    const buildController = (target: THREE.Group) => {
      const body = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.048, 0.14, 2, 0.018), ctrlBodyMat);
      const screen = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.012, 0.075, 1, 0.004), ctrlScreenMat);
      screen.position.set(0, 0.025, 0.015);
      for (const sx of [-0.08, 0.08]) {
        const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.032, 8), whiteMat);
        stick.position.set(sx, 0.036, 0.01);
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.007, 0.11, 6), ctrlBodyMat);
        ant.position.set(sx * 0.68, 0.055, -0.065);
        ant.rotation.x = -0.35;
        target.add(stick, ant);
      }
      target.add(body, screen);
    };
    buildController(this.controllerChestGroup);
    this.controllerChestGroup.position.set(0, 1.13, 0.34);
    this.controllerChestGroup.rotation.x = 0.28;
    this.controllerChestGroup.visible = false;
    this.bodyPivot.add(this.controllerChestGroup);

    buildController(this.controllerGroup);
    this.controllerGroup.scale.setScalar(0.82);
    this.controllerGroup.position.set(0, -0.28, 0.06);
    this.controllerGroup.rotation.set(Math.PI * 0.48, 0, 0);
    this.forearmR.add(this.controllerGroup);

    // 6. 分段关节双腿 + 4 款可换鞋子
    const thighGeo = new THREE.CylinderGeometry(0.095, 0.078, 0.34, 12);
    thighGeo.translate(0, -0.17, 0);
    const shinGeo = new THREE.CylinderGeometry(0.076, 0.064, 0.34, 12);
    shinGeo.translate(0, -0.17, 0);

    const buildShoeSet = (shin: THREE.Group): Record<AvatarShoesId, THREE.Group> => {
      // 鞋底严格齐平地面 y=0.00（legPivot 0.70 - shin 0.34 - soleBottom 0.36 = 0）
      // (a) 运动鞋
      const sneaker = new THREE.Group();
      const sUpper = new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.10, 0.26, 2, 0.04), this.shoeTrimMat);
      sUpper.position.set(0, -0.295, 0.045);
      const sSole = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.042, 0.275, 2, 0.02), shoeMat);
      sSole.position.set(0, -0.338, 0.048);
      sneaker.add(sUpper, sSole);

      // (b) 焦糖复古马丁短靴
      const boots = new THREE.Group();
      const bShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.085, 0.20, 12), bootLeatherMat);
      bShaft.position.set(0, -0.22, 0.0);
      const bFoot = new THREE.Mesh(new RoundedBoxGeometry(0.155, 0.105, 0.27, 2, 0.04), bootLeatherMat);
      bFoot.position.set(0, -0.295, 0.048);
      const bSole = new THREE.Mesh(new RoundedBoxGeometry(0.165, 0.046, 0.285, 2, 0.02), darkSoleMat);
      bSole.position.set(0, -0.336, 0.05);
      boots.add(bShaft, bFoot, bSole);

      // (c) 学院乐福小皮鞋
      const loafers = new THREE.Group();
      const lUpper = new THREE.Mesh(new RoundedBoxGeometry(0.146, 0.088, 0.255, 2, 0.036), loaferMat);
      lUpper.position.set(0, -0.305, 0.045);
      const lBuckle = new THREE.Mesh(new RoundedBoxGeometry(0.082, 0.022, 0.046, 1, 0.008), goldMat);
      lBuckle.position.set(0, -0.26, 0.095);
      const lSole = new THREE.Mesh(new RoundedBoxGeometry(0.152, 0.036, 0.265, 1, 0.014), darkSoleMat);
      lSole.position.set(0, -0.342, 0.046);
      loafers.add(lUpper, lBuckle, lSole);

      // (d) 夏夜荧光跑鞋（高亮发光鞋底 + 炫光鞋头与侧翼灯条）
      const glow = new THREE.Group();
      const gUpper = new THREE.Mesh(new RoundedBoxGeometry(0.152, 0.102, 0.265, 2, 0.04), ctrlBodyMat);
      gUpper.position.set(0, -0.295, 0.046);
      const gStripe = new THREE.Mesh(new RoundedBoxGeometry(0.162, 0.028, 0.21, 1, 0.012), this.glowSoleMat);
      gStripe.position.set(0, -0.285, 0.052);
      const gSole = new THREE.Mesh(new RoundedBoxGeometry(0.168, 0.05, 0.285, 2, 0.022), this.glowSoleMat);
      gSole.position.set(0, -0.335, 0.05);
      glow.add(gUpper, gStripe, gSole);

      const set: Record<AvatarShoesId, THREE.Group> = { sneaker, boots, loafers, glow };
      Object.values(set).forEach((g) => shin.add(g));
      return set;
    };

    const buildLeg = (pivot: THREE.Group, shin: THREE.Group, xPos: number) => {
      pivot.position.set(xPos, 0.70, 0);
      const hip = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), this.pantsMat);
      const thigh = new THREE.Mesh(thighGeo, this.pantsMat);
      thigh.castShadow = true;
      shin.position.set(0, -0.34, 0);
      const calf = new THREE.Mesh(shinGeo, this.pantsMat);
      calf.castShadow = true;
      shin.add(calf);
      pivot.add(hip, thigh, shin);
      this.bodyPivot.add(pivot);
      return buildShoeSet(shin);
    };
    this.shoeGroupsL = buildLeg(this.legL, this.shinL, -0.13);
    this.shoeGroupsR = buildLeg(this.legR, this.shinR, 0.13);

    // 7. 钓鱼竹竿挂点
    const rodPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.04, 2.45, 8),
      toonMat({ color: '#c49648', snow: false, roofMask: false })
    );
    rodPole.rotation.x = Math.PI * 0.36;
    rodPole.position.set(0, 0.28, 0.96);
    this.rodGroup.add(rodPole);
    this.rodGroup.position.set(0, -0.24, 0.06);
    this.rodGroup.visible = false;
    this.forearmR.add(this.rodGroup);

    // 全部主体节点放入 Layer 1，保留纯净柔和彩色卡通着色
    this.root.traverse((obj) => {
      obj.layers.set(1);
    });

    this.applyAvatar(DEFAULT_AVATAR_CONFIG);
    if (palette) this.setPalette(palette);
  }

  public setPalette(palette: HeroPalette): void {
    this.yokeBlueMat.color.set(palette.yoke);
    this.capNavyMat.color.set(palette.cap);
    this.accentCoralMat.color.set(palette.accent);
    this.shoeTrimMat.color.set(palette.shoeTrim);
  }

  public applyAvatar(config: AvatarConfig): void {
    this.avatarConfig = { ...config };
    const pal = DEFAULT_PALETTES[config.colorIdx] ?? DEFAULT_PALETTES[0];
    this.setPalette(pal);

    const hairHex = AVATAR_HAIR_COLORS.find((h) => h.id === config.hairColor)?.hex ?? '#262a34';
    this.hairMat.color.set(hairHex);

    const isGirl = config.gender === 'girl';
    this.boyHairGroup.visible = !isGirl;
    this.girlHairGroup.visible = isGirl;
    this.girlLashesGroup.visible = isGirl;
    this.torsoMesh.scale.set(isGirl ? 0.94 : 1.0, 1.0, isGirl ? 0.94 : 1.0);
    this.girlSkirtGroup.visible = isGirl && (config.outfit === 'hanfu' || config.outfit === 'resort');

    (Object.keys(this.hatGroups) as AvatarHatId[]).forEach((k) => {
      this.hatGroups[k].visible = k === config.hat;
    });
    (Object.keys(this.glassesGroups) as AvatarGlassesId[]).forEach((k) => {
      this.glassesGroups[k].visible = k === config.glasses;
    });
    (Object.keys(this.outfitGroups) as AvatarOutfitId[]).forEach((k) => {
      this.outfitGroups[k].visible = k === config.outfit;
    });
    (Object.keys(this.shoeGroupsL) as AvatarShoesId[]).forEach((k) => {
      this.shoeGroupsL[k].visible = k === config.shoes;
      this.shoeGroupsR[k].visible = k === config.shoes;
    });
    (Object.keys(this.accessoryGroups) as AvatarAccessoryId[]).forEach((k) => {
      this.accessoryGroups[k].visible = k === config.accessory;
    });

    // 不同服饰裤装配色微调
    if (config.outfit === 'hanfu') {
      this.pantsMat.color.set('#2c3242');
    } else if (config.outfit === 'resort') {
      this.pantsMat.color.set('#d8cbb8');
    } else {
      this.pantsMat.color.set('#37475e');
    }
  }

  public getAvatarConfig(): AvatarConfig {
    return { ...this.avatarConfig };
  }

  public updatePose(state: HeroAnimState, dt: number, params: HeroPoseParams): void {
    const {
      elapsed,
      walkPhase,
      sprinting,
      celebrating,
      waving,
      duoPose = 'none',
      oarPhase,
      fishBite,
      pedalAngle,
      steerAngle,
      bikeSpeedRatio,
      droneLookPitch,
    } = params;
    const lerpK = Math.min(1, dt * 14);

    // 动态配饰与女生马尾生机动画
    if (this.girlHairGroup.visible) {
      this.ponytailPivot.rotation.x = 0.08 + Math.sin(elapsed * 4.2 + walkPhase) * (state === 'run' ? 0.22 : 0.05);
      this.ponytailPivot.rotation.z = Math.sin(elapsed * 2.6) * 0.06;
    }
    if (this.accessoryGroups.wings.visible) {
      const flap = 0.28 + Math.sin(elapsed * (state === 'run' ? 11.5 : 5.2)) * 0.24;
      this.wingL.rotation.y = -flap;
      this.wingR.rotation.y = flap;
    }
    if (this.accessoryGroups.balloon.visible) {
      this.balloonFloatPivot.rotation.z = Math.sin(elapsed * 2.4) * 0.14;
      this.balloonFloatPivot.rotation.x = (state === 'run' ? -0.22 : 0) + Math.cos(elapsed * 1.9) * 0.09;
    }
    // 骑行共享单车时自动飘起轻盈暖风围巾（即便装扮选了背包/相机也能感受《云海四境》级风感）
    const scarfShown = this.avatarConfig.accessory === 'scarf' || state === 'bike';
    this.accessoryGroups.scarf.visible = scarfShown;
    if (scarfShown) {
      const flowSpeed =
        state === 'bike'
          ? 0.55 + bikeSpeedRatio * 0.95
          : state === 'run'
            ? sprinting
              ? 1.15
              : 0.72
            : state === 'row' || state === 'boat_passenger' || state === 'ride_dragon'
              ? 0.62
              : 0.28;
      const updateRibbon = (
        geo: THREE.BufferGeometry,
        len: number,
        baseWidth: number,
        offsetX: number,
        offsetY: number,
        phaseShift: number
      ) => {
        const attr = geo.attributes.position as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        const segs = this.scarfSegs;
        for (let i = 0; i <= segs; i++) {
          const t = i / segs;
          const wave = Math.sin(elapsed * (3.6 + flowSpeed * 4.4) - t * 4.6 + phaseShift);
          const wave2 = Math.cos(elapsed * (2.5 + flowSpeed * 3.1) - t * 3.4 + phaseShift * 1.4);
          // 静止时优雅轻垂侧飘，移动/骑行时向后展开翻飞
          const backDist = t * len * (0.45 + Math.min(1, flowSpeed) * 0.62);
          const dropY = -t * len * Math.max(0.08, 0.52 - flowSpeed * 0.36) + wave * (0.04 + flowSpeed * 0.075) * t;
          const sideX =
            offsetX +
            t * (0.28 + (1 - Math.min(1, flowSpeed)) * 0.24) +
            wave2 * (0.065 + flowSpeed * 0.09) * t;
          const z = -backDist;
          const y = offsetY + dropY;
          const halfW = baseWidth * (0.65 + Math.sin(t * Math.PI * 0.78) * 0.52) * (1 - t * 0.26) * 0.5;
          const twist = wave * 0.42 * t;
          const dx = Math.cos(twist) * halfW;
          const dy = Math.sin(twist) * halfW;

          const i0 = i * 6;
          arr[i0] = sideX - dx;
          arr[i0 + 1] = y - dy;
          arr[i0 + 2] = z;
          arr[i0 + 3] = sideX + dx;
          arr[i0 + 4] = y + dy;
          arr[i0 + 5] = z;
        }
        attr.needsUpdate = true;
        geo.computeVertexNormals();
      };

      updateRibbon(this.scarfRibbonGeoA, 1.46, 0.17, 0.04, 0.0, 0.0);
      updateRibbon(this.scarfRibbonGeoB, 1.12, 0.13, -0.05, -0.04, 1.75);
    }

    // 重置基础朝向与遥控器显示
    this.controllerChestGroup.visible = state === 'drone';
    this.controllerGroup.visible = state === 'idle' || state === 'run';

    if (state === 'swim') {
      this.bodyPivot.rotation.set(Math.PI * 0.39, 0, 0);
      this.bodyPivot.position.set(0, 0.42, 0);
      this.headPivot.rotation.set(-Math.PI * 0.26, 0, 0);
      this.armL.rotation.set(-Math.PI * 0.52 + Math.sin(elapsed * 7.2) * 0.72, 0, -0.16);
      this.armR.rotation.set(-Math.PI * 0.52 - Math.sin(elapsed * 7.2) * 0.72, 0, 0.16);
      this.forearmL.rotation.set(-0.28, 0, 0);
      this.forearmR.rotation.set(-0.28, 0, 0);
      this.legL.rotation.set(Math.sin(elapsed * 8.2) * 0.45, 0, 0);
      this.legR.rotation.set(-Math.sin(elapsed * 8.2) * 0.45, 0, 0);
      this.shinL.rotation.set(0.25, 0, 0);
      this.shinR.rotation.set(0.25, 0, 0);
      return;
    }

    if (state === 'bike') {
      // 共享单车 2-Bone 精确解析 IK：臀部紧贴鞍座、双手紧握车把、双脚紧踩脚踏
      const leanX = 0.26 + bikeSpeedRatio * 0.08;
      const swayZ = Math.sin(pedalAngle) * 0.025 * bikeSpeedRatio;
      const saddleBob = Math.abs(Math.sin(pedalAngle)) * 0.012 * bikeSpeedRatio;
      const sinLean = Math.sin(leanX);
      const cosLean = Math.cos(leanX);

      const seatTopY = BIKE_SADDLE_POS.y + 0.02 + saddleBob;
      const seatTopZ = BIKE_SADDLE_POS.z + 0.02;
      const bodyPosY = seatTopY - 0.70 * cosLean;
      const bodyPosZ = seatTopZ - 0.70 * sinLean;

      this.bodyPivot.rotation.set(leanX, 0, swayZ);
      this.bodyPivot.position.set(0, bodyPosY, bodyPosZ);
      this.headPivot.rotation.set(-leanX * 0.78, steerAngle * 0.48, 0);

      const L1 = 0.34;
      const L2 = 0.36;
      const solveLeg = (leg: THREE.Group, shin: THREE.Group, side: -1 | 1, theta: number) => {
        const pedalY = BIKE_BB_POS.y + side * BIKE_CRANK_RADIUS * Math.cos(theta);
        const pedalZ = BIKE_BB_POS.z + side * BIKE_CRANK_RADIUS * Math.sin(theta);

        const wy = pedalY - seatTopY;
        const wz = pedalZ - seatTopZ;
        const localY = wy * cosLean + wz * sinLean;
        const localZ = -wy * sinLean + wz * cosLean;

        const fwd = localZ;
        const down = -localY;
        const d = THREE.MathUtils.clamp(Math.hypot(fwd, down), Math.abs(L1 - L2) + 0.02, L1 + L2 - 0.012);
        const baseAng = Math.atan2(fwd, down);
        const cosHip = THREE.MathUtils.clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1);
        const cosKnee = THREE.MathUtils.clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1);
        const hipBend = Math.acos(cosHip);
        const kneeFlex = Math.PI - Math.acos(cosKnee);

        leg.rotation.set(-(baseAng + hipBend), 0, side * 0.04);
        shin.rotation.set(kneeFlex, 0, 0);
      };
      solveLeg(this.legL, this.shinL, -1, pedalAngle);
      solveLeg(this.legR, this.shinR, 1, pedalAngle);

      const A1 = 0.27;
      const A2 = 0.27;
      const cosSteer = Math.cos(steerAngle);
      const sinSteer = Math.sin(steerAngle);
      const solveArm = (arm: THREE.Group, forearm: THREE.Group, side: -1 | 1) => {
        const localGx = side * BIKE_GRIP_IN_STEER.x;
        const localGy = BIKE_GRIP_IN_STEER.y;
        const localGz = BIKE_GRIP_IN_STEER.z;
        const gx = BIKE_HEAD_POS.x + localGx * cosSteer + localGz * sinSteer;
        const gy = BIKE_HEAD_POS.y + localGy;
        const gz = BIKE_HEAD_POS.z - localGx * sinSteer + localGz * cosSteer;

        const sx = side * 0.32;
        const sy = bodyPosY + 1.37 * cosLean - 0.01 * sinLean;
        const sz = bodyPosZ + 1.37 * sinLean + 0.01 * cosLean;

        const wdx = gx - sx;
        const wdy = gy - sy;
        const wdz = gz - sz;

        const dx = wdx;
        const dy = wdy * cosLean + wdz * sinLean;
        const dz = -wdy * sinLean + wdz * cosLean;

        const fwd = dz;
        const down = -dy;
        const dPlane = Math.hypot(fwd, down);
        const d = THREE.MathUtils.clamp(Math.hypot(dx, dy, dz), Math.abs(A1 - A2) + 0.02, A1 + A2 - 0.012);
        const baseAng = Math.atan2(fwd, down);
        const cosArm = THREE.MathUtils.clamp((A1 * A1 + d * d - A2 * A2) / (2 * A1 * d), -1, 1);
        const cosElb = THREE.MathUtils.clamp((A1 * A1 + A2 * A2 - d * d) / (2 * A1 * A2), -1, 1);
        const armBend = Math.acos(cosArm);
        const elbowFlex = Math.PI - Math.acos(cosElb);
        const inwardZ = Math.atan2(dx, Math.max(0.24, dPlane));

        arm.rotation.set(-(baseAng - armBend), 0, inwardZ);
        forearm.rotation.set(-elbowFlex, 0, 0);
      };
      solveArm(this.armL, this.forearmL, -1);
      solveArm(this.armR, this.forearmR, 1);
      return;
    }

    if (state === 'drone') {
      this.bodyPivot.rotation.set(0, 0, 0);
      this.bodyPivot.position.set(0, Math.sin(elapsed * 2.0) * 0.015, 0);
      this.headPivot.rotation.set(THREE.MathUtils.clamp(droneLookPitch, -0.58, 0.18), 0, 0);
      this.armL.rotation.set(-0.78, 0.28, 0.16);
      this.armR.rotation.set(-0.78, -0.28, -0.16);
      this.forearmL.rotation.set(-0.85, 0.22, 0);
      this.forearmR.rotation.set(-0.85, -0.22, 0);
      this.legL.rotation.set(0, 0, 0);
      this.legR.rotation.set(0, 0, 0);
      this.shinL.rotation.set(0, 0, 0);
      this.shinR.rotation.set(0, 0, 0);
      return;
    }

    if (state === 'row' || state === 'boat_passenger' || state === 'ferry' || state === 'ride_dragon') {
      this.bodyPivot.rotation.set(0, 0, 0);
      this.bodyPivot.position.set(0, -0.16, 0);
      this.headPivot.rotation.set(0, 0, 0);
      const rowOsc = state === 'row' || state === 'boat_passenger' ? Math.sin(oarPhase) * 0.34 : 0;
      this.armL.rotation.set(-0.62 + rowOsc, 0, 0.08);
      this.armR.rotation.set(-0.62 + rowOsc, 0, -0.08);
      this.forearmL.rotation.set(-0.45, 0, 0);
      this.forearmR.rotation.set(-0.45, 0, 0);
      this.legL.rotation.set(-Math.PI * 0.45, 0, 0);
      this.legR.rotation.set(-Math.PI * 0.45, 0, 0);
      this.shinL.rotation.set(Math.PI * 0.45, 0, 0);
      this.shinR.rotation.set(Math.PI * 0.45, 0, 0);
      return;
    }

    if (state === 'fish') {
      this.bodyPivot.rotation.set(0, 0, 0);
      this.bodyPivot.position.set(0, -0.2, 0);
      this.headPivot.rotation.set(fishBite ? -0.18 : 0.1, 0, 0);
      this.armL.rotation.set(-0.25, 0, 0.1);
      this.armR.rotation.set(fishBite ? -0.95 + Math.sin(elapsed * 18) * 0.15 : -0.68, 0, -0.08);
      this.forearmL.rotation.set(-0.25, 0, 0);
      this.forearmR.rotation.set(-0.35, 0, 0);
      this.legL.rotation.set(-Math.PI * 0.45, 0, 0);
      this.legR.rotation.set(-Math.PI * 0.45, 0, 0);
      this.shinL.rotation.set(Math.PI * 0.45, 0, 0);
      this.shinR.rotation.set(Math.PI * 0.45, 0, 0);
      return;
    }

    const isMoving = state === 'run';
    const swing = isMoving ? Math.sin(walkPhase) * (sprinting ? 0.85 : 0.68) : 0;
    const bounce = isMoving ? Math.abs(Math.sin(walkPhase)) * (sprinting ? 0.095 : 0.065) : Math.sin(elapsed * 2.2) * 0.022;

    this.bodyPivot.rotation.x = THREE.MathUtils.lerp(this.bodyPivot.rotation.x, isMoving ? (sprinting ? 0.16 : 0.08) : 0, lerpK);
    this.bodyPivot.rotation.z = 0;
    this.bodyPivot.position.set(0, bounce, 0);
    this.headPivot.rotation.set(celebrating ? -0.32 : 0, 0, 0);

    this.legL.rotation.set(swing, 0, 0);
    this.legR.rotation.set(-swing, 0, 0);
    this.shinL.rotation.set(isMoving ? Math.max(0, -Math.sin(walkPhase + 0.5)) * 0.72 : 0.04, 0, 0);
    this.shinR.rotation.set(isMoving ? Math.max(0, Math.sin(walkPhase + 0.5)) * 0.72 : 0.04, 0, 0);

    if (duoPose === 'heart_left' || duoPose === 'heart_right') {
      // 双人合拍拼大爱心：左伴侣举左臂向右弯弧、右伴侣举右臂向左弯弧，另一只手轻叉腰歪头
      const isLeft = duoPose === 'heart_left';
      this.bodyPivot.rotation.set(0, 0, isLeft ? -0.06 : 0.06);
      this.bodyPivot.position.set(0, Math.sin(elapsed * 3.0) * 0.025, 0);
      this.headPivot.rotation.set(-0.08, 0, isLeft ? -0.16 : 0.16);
      this.legL.rotation.set(0, 0, -0.06);
      this.legR.rotation.set(0, 0, 0.06);
      this.shinL.rotation.set(0.05, 0, 0);
      this.shinR.rotation.set(0.05, 0, 0);
      if (isLeft) {
        this.armL.rotation.set(-0.12, 0, -2.55);
        this.forearmL.rotation.set(-0.15, 0, -0.82);
        this.armR.rotation.set(-0.25, 0, 0.52);
        this.forearmR.rotation.set(-0.65, 0, -0.58);
      } else {
        this.armR.rotation.set(-0.12, 0, 2.55);
        this.forearmR.rotation.set(-0.15, 0, 0.82);
        this.armL.rotation.set(-0.25, 0, -0.52);
        this.forearmL.rotation.set(-0.65, 0, 0.58);
      }
      return;
    }

    if (duoPose === 'peace') {
      // 双人一起比耶合拍：俏皮歪头 + 高举右手轻摆 + 左手微扬
      this.bodyPivot.rotation.set(-0.04, 0, Math.sin(elapsed * 2.5) * 0.04);
      this.bodyPivot.position.set(0, Math.abs(Math.sin(elapsed * 3.2)) * 0.035, 0);
      this.headPivot.rotation.set(-0.06, 0, 0.14);
      this.legL.rotation.set(-0.08, 0, -0.1);
      this.legR.rotation.set(0.1, 0, 0.1);
      this.shinL.rotation.set(0.1, 0, 0);
      this.shinR.rotation.set(0.18, 0, 0);
      this.armR.rotation.set(-2.45, 0, -0.26 + Math.sin(elapsed * 6) * 0.08);
      this.forearmR.rotation.set(-0.32, 0, 0);
      this.armL.rotation.set(-0.42, 0, -0.45);
      this.forearmL.rotation.set(-0.48, 0, 0);
      return;
    }

    if (celebrating) {
      this.armL.rotation.set(-2.35 + Math.sin(elapsed * 10) * 0.25, 0, 0.2);
      this.armR.rotation.set(-2.35 - Math.sin(elapsed * 10) * 0.25, 0, -0.2);
      this.forearmL.rotation.set(-0.2, 0, 0);
      this.forearmR.rotation.set(-0.2, 0, 0);
    } else if (waving) {
      this.armL.rotation.set(-swing * 0.78, 0, 0.06);
      this.forearmL.rotation.set(isMoving ? -0.32 : -0.18, 0, 0);
      this.armR.rotation.set(-2.25, 0, -0.32 + Math.sin(elapsed * 12) * 0.24);
      this.forearmR.rotation.set(-0.35 + Math.sin(elapsed * 12) * 0.18, 0, 0);
    } else if (duoPose === 'holding_left' || duoPose === 'holding_right') {
      // 牵手漫步：内侧手稳稳伸向身旁好友，外侧手自然摆动
      const holdLeft = duoPose === 'holding_left';
      if (holdLeft) {
        this.armL.rotation.set(-0.36, 0, -0.58);
        this.forearmL.rotation.set(-0.22, 0, 0);
        this.armR.rotation.set(isMoving ? swing * 0.78 : -0.12, 0, -0.06);
        this.forearmR.rotation.set(isMoving ? -0.36 : -0.28, 0, 0);
      } else {
        this.armR.rotation.set(-0.36, 0, 0.58);
        this.forearmR.rotation.set(-0.22, 0, 0);
        this.armL.rotation.set(-swing * 0.78, 0, 0.06);
        this.forearmL.rotation.set(isMoving ? -0.32 : -0.18, 0, 0);
      }
    } else {
      this.armL.rotation.set(-swing * 0.78, 0, 0.06);
      this.armR.rotation.set(isMoving ? swing * 0.78 : -0.12, 0, -0.06);
      this.forearmL.rotation.set(isMoving ? -0.32 : -0.18, 0, 0);
      this.forearmR.rotation.set(isMoving ? -0.36 : -0.28, 0, 0);
    }
  }
}
