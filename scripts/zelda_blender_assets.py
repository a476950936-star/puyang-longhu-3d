"""
濮阳龙湖《塞尔达》开放世界 —— Blender 4.3.2 玩具化圆润重塑与 AO 离线烘焙脚本
输出目录: public/models/zelda/
  - admin_center.glb + admin_center_ao.png
  - dragon_raft_head.glb + dragon_raft_head_ao.png
"""

import math
import os
import sys

try:
    import bpy
    import bmesh
except ImportError:
    print("[Error] 请通过 Blender 运行本脚本")
    sys.exit(1)

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(PROJECT_ROOT, "public", "models", "zelda")


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def configure_cycles(samples=48):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = samples
    scene.cycles.max_bounces = 2
    try:
        scene.cycles.use_denoising = True
    except Exception:
        pass

    prefs = bpy.context.preferences.addons.get("cycles")
    device_selected = "CPU"
    if prefs is not None:
        cprefs = prefs.preferences
        for dev_type in ("OPTIX", "CUDA"):
            try:
                cprefs.compute_device_type = dev_type
                cprefs.get_devices()
                gpus = [d for d in cprefs.devices if d.type != "CPU"]
                if gpus:
                    for d in cprefs.devices:
                        d.use = True
                    scene.cycles.device = "GPU"
                    device_selected = dev_type
                    break
            except Exception:
                continue
    if device_selected == "CPU":
        scene.cycles.device = "CPU"
    print(f"[ZeldaBlender] Cycles Device={device_selected}, samples={samples}", flush=True)


def make_solid_toon_mat(name: str, rgba):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = rgba
    bsdf.inputs["Roughness"].default_value = 0.78
    bsdf.inputs["Metallic"].default_value = 0.0
    return mat


def add_bevel(obj, width=0.35, segments=3):
    mod = obj.modifiers.new("Bevel", type="BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    mod.angle_limit = math.radians(30.0)


def build_admin_center():
    """圆润厚实玩具感濮阳市政服务中心（Blender Y = -Three Z）"""
    mat_white = make_solid_toon_mat("Toon_WhitePlaster", (0.945, 0.922, 0.863, 1.0))
    mat_glass = make_solid_toon_mat("Toon_Glass", (0.173, 0.431, 0.620, 1.0))
    mat_silver = make_solid_toon_mat("Toon_SilverRoof", (0.784, 0.824, 0.863, 1.0))

    # 1. 西侧 4 层圆盘裙楼 (-26, +12 -> Blender Y = -12)
    rx, ry = -26.0, -12.0
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=15.4, depth=13.2, location=(rx, ry, 6.6))
    core = bpy.context.active_object
    core.data.materials.append(mat_glass)

    for f in range(4):
        r = 17.6 - f * 0.25
        bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=r, depth=1.18, location=(rx, ry, 3.0 + f * 3.35))
        slab = bpy.context.active_object
        add_bevel(slab, 0.35, 3)
        slab.data.materials.append(mat_white)

    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=16.8, depth=1.05, location=(rx, ry, 13.9))
    roof = bpy.context.active_object
    add_bevel(roof, 0.35, 3)
    roof.data.materials.append(mat_silver)

    # 2. S 形双层流线连廊（下方架空穿行门洞）
    curve_data = bpy.data.curves.new("SLinkCurve", type="CURVE")
    curve_data.dimensions = "3D"
    curve_data.extrude = 4.6
    curve_data.bevel_depth = 0.38
    spline = curve_data.splines.new("BEZIER")
    pts = [(-13.0, -10.0, 7.6), (-3.0, -4.0, 7.6), (5.5, -7.0, 7.6), (13.0, -2.0, 7.6)]
    spline.bezier_points.add(len(pts) - 1)
    for i, co in enumerate(pts):
        bp = spline.bezier_points[i]
        bp.co = co
        bp.handle_left_type = "AUTO"
        bp.handle_right_type = "AUTO"

    for f in range(3):
        c_copy = curve_data.copy()
        c_copy.extrude = 0.45
        c_copy.bevel_depth = 0.28
        obj = bpy.data.objects.new(f"SLinkSlab_{f}", c_copy)
        obj.location.z = (f - 1) * 3.1 - 2.6
        bpy.context.collection.objects.link(obj)
        obj.data.materials.append(mat_white)

    link_glass = bpy.data.objects.new("SLinkGlass", curve_data)
    bpy.context.collection.objects.link(link_glass)
    link_glass.data.materials.append(mat_glass)

    # 3. 中央倾斜收分椭圆深天青帆楼 (12, -6 -> Blender Y = +6)
    sx, sy = 12.0, 6.0
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=13.5, depth=10.6, location=(sx, sy, 5.3))
    tp = bpy.context.active_object
    tp.data.materials.append(mat_glass)
    for f in range(3):
        bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=15.0 - f * 0.2, depth=1.08, location=(sx, sy, 3.3 + f * 3.3))
        ts = bpy.context.active_object
        add_bevel(ts, 0.32, 3)
        ts.data.materials.append(mat_white)

    bm = bmesh.new()
    seg_z, seg_r = 24, 40
    rings = []
    for iz in range(seg_z + 1):
        v = iz / float(seg_z)
        z = 10.5 + v * 58.0
        rx_t = 13.0 * (1.0 - v * 0.48)
        ry_t = 8.6 * (1.0 - v * 0.40)
        lean_x = math.sin(v * math.pi * 0.56) * 4.8
        lean_y = math.pow(v, 1.25) * 1.6
        ring = []
        for ir in range(seg_r):
            a = (ir / float(seg_r)) * math.pi * 2.0
            vx = sx + lean_x + math.cos(a) * rx_t
            vy = sy + lean_y + math.sin(a) * ry_t
            ring.append(bm.verts.new((vx, vy, z)))
        rings.append(ring)
    for iz in range(seg_z):
        for ir in range(seg_r):
            nir = (ir + 1) % seg_r
            bm.faces.new((rings[iz][ir], rings[iz][nir], rings[iz + 1][nir], rings[iz + 1][ir]))
    bm.faces.new(rings[-1])
    bm.faces.new(list(reversed(rings[0])))
    tower_mesh = bpy.data.meshes.new("SailTowerMesh")
    bm.to_mesh(tower_mesh)
    bm.free()
    tower_obj = bpy.data.objects.new("SailTower", tower_mesh)
    bpy.context.collection.objects.link(tower_obj)
    tower_obj.data.materials.append(mat_glass)

    bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=7.4, depth=2.1, location=(sx + 4.4, sy + 1.5, 69.3))
    crown = bpy.context.active_object
    add_bevel(crown, 0.38, 3)
    crown.data.materials.append(mat_white)

    # 4. 东侧白横条斜切副楼 (36, -8 -> Blender Y = +8) + 4层低配楼 (39, +13 -> Blender Y = -13)
    ax, ay = 36.0, 8.0
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(ax, ay, 22.0))
    annex = bpy.context.active_object
    annex.scale = (17.2, 15.6, 44.0)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(annex, 0.55, 3)
    annex.data.materials.append(mat_glass)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(ax, ay, 44.25))
    annex_roof = bpy.context.active_object
    annex_roof.scale = (18.2, 16.6, 1.0)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(annex_roof, 0.25, 2)
    annex_roof.data.materials.append(mat_silver)

    for f in range(1, 14):
        cut_w = 17.5 * (1.0 - (f - 8) * 0.08) if f > 8 else 18.4
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(ax - (18.4 - cut_w) * 0.5, ay, f * 3.2))
        rib = bpy.context.active_object
        rib.scale = (cut_w, 16.8, 0.85)
        bpy.ops.object.transform_apply(scale=True)
        add_bevel(rib, 0.22, 2)
        rib.data.materials.append(mat_white)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(39.0, -13.0, 5.7))
    low_a = bpy.context.active_object
    low_a.scale = (16.8, 14.8, 11.4)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(low_a, 0.65, 3)
    low_a.data.materials.append(mat_glass)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(39.0, -13.0, 11.65))
    low_roof = bpy.context.active_object
    low_roof.scale = (18.2, 16.2, 0.95)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(low_roof, 0.25, 2)
    low_roof.data.materials.append(mat_silver)

    for f in range(4):
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(39.0, -13.0, 2.5 + f * 2.8))
        rib = bpy.context.active_object
        rib.scale = (18.0, 16.0, 0.88)
        bpy.ops.object.transform_apply(scale=True)
        add_bevel(rib, 0.25, 2)
        rib.data.materials.append(mat_white)


def build_dragon_raft_head():
    """玩具化粗壮可爱游龙龙头（无任何护栏、短竹排、前进方向 +Y，总高 ≈ 4.3m）"""
    mat_gold = make_solid_toon_mat("Toon_DragonGold", (0.941, 0.667, 0.180, 1.0))
    mat_red = make_solid_toon_mat("Toon_DragonRed", (0.867, 0.235, 0.149, 1.0))
    mat_jade = make_solid_toon_mat("Toon_DragonJade", (0.157, 0.667, 0.361, 1.0))
    mat_ivory = make_solid_toon_mat("Toon_Ivory", (0.957, 0.937, 0.886, 1.0))
    mat_eye = make_solid_toon_mat("Toon_EyeDark", (0.094, 0.078, 0.071, 1.0))
    mat_pearl = make_solid_toon_mat("Toon_Pearl", (0.502, 0.831, 1.000, 1.0))
    mat_bamboo = make_solid_toon_mat("Toon_Bamboo", (0.745, 0.573, 0.267, 1.0))
    mat_lantern = make_solid_toon_mat("Toon_Lantern", (1.000, 0.792, 0.298, 1.0))

    # 1. 短竹排底座（7 根粗竹竿，长 3.0m 宽 2.0m，零护栏）
    for i in range(-3, 4):
        bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=0.145, depth=3.0, location=(i * 0.285, 0.0, 0.145))
        pole = bpy.context.active_object
        pole.rotation_euler = (math.pi / 2.0, 0, 0)
        pole.data.materials.append(mat_bamboo)

    for by in (-0.9, 0.0, 0.9):
        bpy.ops.mesh.primitive_cylinder_add(vertices=10, radius=0.06, depth=1.98, location=(0, by, 0.29))
        cross = bpy.context.active_object
        cross.rotation_euler = (0, math.pi / 2.0, 0)
        cross.data.materials.append(mat_bamboo)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0.0, 0.28))
    deck = bpy.context.active_object
    deck.scale = (1.92, 2.35, 0.12)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(deck, 0.04, 2)
    deck.data.materials.append(mat_bamboo)

    # 2. 粗壮 S 形龙颈
    neck_curve = bpy.data.curves.new("DragonNeck", type="CURVE")
    neck_curve.dimensions = "3D"
    neck_curve.bevel_depth = 0.54
    neck_curve.bevel_resolution = 8
    sp = neck_curve.splines.new("BEZIER")
    pts = [(0, -0.52, 0.36, 1.18), (0, 0.28, 1.20, 1.06), (0, 1.12, 2.22, 0.94), (0, 1.78, 2.75, 0.88)]
    sp.bezier_points.add(len(pts) - 1)
    for idx, (px, py, pz, rad) in enumerate(pts):
        bp = sp.bezier_points[idx]
        bp.co = (px, py, pz)
        bp.radius = rad
        bp.handle_left_type = "AUTO"
        bp.handle_right_type = "AUTO"
    neck_obj = bpy.data.objects.new("DragonNeck", neck_curve)
    bpy.context.collection.objects.link(neck_obj)
    neck_obj.data.materials.append(mat_gold)

    # 胸腹交替朱红/象牙白 V 形腹甲节
    for bi in range(6):
        t = bi / 5.0
        by = -0.14 + t * 1.38
        bz = 0.62 + t * 1.62
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, by + 0.38, bz))
        belly = bpy.context.active_object
        belly.scale = (0.86 - t * 0.14, 0.28, 0.24)
        belly.rotation_euler = (math.radians(32 - t * 16), 0, 0)
        bpy.ops.object.transform_apply(scale=True)
        add_bevel(belly, 0.06, 2)
        belly.data.materials.append(mat_ivory if bi % 2 == 0 else mat_red)

    # 3. 玩具感饱满龙头、大吻、张开大嘴与红舌
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 2.22, 2.78))
    skull = bpy.context.active_object
    skull.scale = (1.18, 1.35, 0.94)
    bpy.ops.object.transform_apply(scale=True)
    sub = skull.modifiers.new("Subsurf", type="SUBSURF")
    sub.levels = 2
    sub.render_levels = 2
    skull.data.materials.append(mat_gold)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 3.12, 2.95))
    snout = bpy.context.active_object
    snout.scale = (0.95, 1.12, 0.50)
    bpy.ops.object.transform_apply(scale=True)
    sub2 = snout.modifiers.new("Subsurf", type="SUBSURF")
    sub2.levels = 2
    sub2.render_levels = 2
    snout.data.materials.append(mat_gold)

    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.26, location=(0, 3.55, 3.18))
    nose = bpy.context.active_object
    nose.scale = (1.2, 0.9, 0.8)
    bpy.ops.object.transform_apply(scale=True)
    nose.data.materials.append(mat_red)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 2.95, 2.18))
    jaw = bpy.context.active_object
    jaw.scale = (0.78, 1.02, 0.30)
    jaw.rotation_euler = (-0.28, 0, 0)
    bpy.ops.object.transform_apply(scale=True)
    sub3 = jaw.modifiers.new("Subsurf", type="SUBSURF")
    sub3.levels = 2
    sub3.render_levels = 2
    jaw.data.materials.append(mat_red)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 3.30, 2.32))
    tongue = bpy.context.active_object
    tongue.scale = (0.42, 0.78, 0.14)
    tongue.rotation_euler = (-0.18, 0, 0)
    bpy.ops.object.transform_apply(scale=True)
    sub4 = tongue.modifiers.new("Subsurf", type="SUBSURF")
    sub4.levels = 2
    sub4.render_levels = 2
    tongue.data.materials.append(mat_red)

    # 4. 两侧对称：分叉金角、飘逸龙须、大眼睛（白眼球+黑瞳+金眉脊）、4颗白獠牙、腮部翠绿火焰鳍、多层金橙火焰鬃毛
    for sx in (-1.0, 1.0):
        # 主鹿角
        hc = bpy.data.curves.new(f"Horn_{sx}", type="CURVE")
        hc.dimensions = "3D"
        hc.bevel_depth = 0.095
        hsp = hc.splines.new("BEZIER")
        for idx, (hx, hy, hz, hr) in enumerate([
            (sx * 0.38, 2.02, 3.16, 1.25),
            (sx * 0.54, 1.48, 3.84, 0.9),
            (sx * 0.62, 0.98, 4.25, 0.35),
        ]):
            if idx > 0:
                hsp.bezier_points.add(1)
            bp = hsp.bezier_points[idx]
            bp.co = (hx, hy, hz)
            bp.radius = hr
            bp.handle_left_type = "AUTO"
            bp.handle_right_type = "AUTO"
        hobj = bpy.data.objects.new(f"HornObj_{sx}", hc)
        bpy.context.collection.objects.link(hobj)
        hobj.data.materials.append(mat_lantern)

        # 角分杈
        tc = bpy.data.curves.new(f"HornTine_{sx}", type="CURVE")
        tc.dimensions = "3D"
        tc.bevel_depth = 0.065
        tsp = tc.splines.new("BEZIER")
        for idx, (hx, hy, hz, hr) in enumerate([(sx * 0.50, 1.56, 3.68, 1.0), (sx * 0.70, 1.82, 4.10, 0.35)]):
            if idx > 0:
                tsp.bezier_points.add(1)
            bp = tsp.bezier_points[idx]
            bp.co = (hx, hy, hz)
            bp.radius = hr
            bp.handle_left_type = "AUTO"
            bp.handle_right_type = "AUTO"
        tobj = bpy.data.objects.new(f"HornTineObj_{sx}", tc)
        bpy.context.collection.objects.link(tobj)
        tobj.data.materials.append(mat_lantern)

        # 飘逸金须
        wc = bpy.data.curves.new(f"Whisker_{sx}", type="CURVE")
        wc.dimensions = "3D"
        wc.bevel_depth = 0.052
        wsp = wc.splines.new("BEZIER")
        for idx, (wx, wy, wz, wr) in enumerate([
            (sx * 0.38, 3.40, 3.12, 1.0),
            (sx * 0.94, 2.95, 3.66, 0.75),
            (sx * 1.22, 2.15, 3.90, 0.30),
        ]):
            if idx > 0:
                wsp.bezier_points.add(1)
            bp = wsp.bezier_points[idx]
            bp.co = (wx, wy, wz)
            bp.radius = wr
            bp.handle_left_type = "AUTO"
            bp.handle_right_type = "AUTO"
        wobj = bpy.data.objects.new(f"WhiskerObj_{sx}", wc)
        bpy.context.collection.objects.link(wobj)
        wobj.data.materials.append(mat_lantern)

        # 卡通大眼 + 黑瞳 + 金眉脊
        bpy.ops.mesh.primitive_uv_sphere_add(segments=14, ring_count=10, radius=0.19, location=(sx * 0.50, 2.55, 3.04))
        eye_w = bpy.context.active_object
        eye_w.data.materials.append(mat_ivory)

        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.11, location=(sx * 0.60, 2.61, 3.05))
        pupil = bpy.context.active_object
        pupil.data.materials.append(mat_eye)

        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(sx * 0.48, 2.55, 3.24))
        brow = bpy.context.active_object
        brow.scale = (0.28, 0.42, 0.14)
        bpy.ops.object.transform_apply(scale=True)
        add_bevel(brow, 0.04, 2)
        brow.data.materials.append(mat_gold)

        # 4 颗圆润白獠牙
        for tz, rot_x in ((2.72, math.radians(172)), (2.36, math.radians(8))):
            bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=0.08, radius2=0.02, depth=0.28, location=(sx * 0.30, 3.34, tz))
            fang = bpy.context.active_object
            fang.rotation_euler = (rot_x, 0, 0)
            fang.data.materials.append(mat_ivory)

        # 腮部翠绿火焰鳍
        for gi in range(3):
            bpy.ops.mesh.primitive_cone_add(
                vertices=7,
                radius1=0.17,
                radius2=0.03,
                depth=0.56,
                location=(sx * (0.54 + gi * 0.06), 2.82 - gi * 0.25, 2.65 + gi * 0.08),
            )
            gfin = bpy.context.active_object
            gfin.rotation_euler = (math.radians(-68), 0, sx * math.radians(34))
            gfin.data.materials.append(mat_jade)

        # 颈侧多层金橙火焰鬃毛片
        for mi in range(5):
            bpy.ops.mesh.primitive_cone_add(
                vertices=7,
                radius1=0.22,
                radius2=0.04,
                depth=0.86,
                location=(sx * (0.62 + (mi % 2) * 0.10), 1.98 - mi * 0.24, 2.95 - mi * 0.34),
            )
            mane = bpy.context.active_object
            mane.rotation_euler = (math.radians(-58 - mi * 5), 0, sx * math.radians(28))
            mane.data.materials.append(mat_red if mi % 2 == 1 else mat_lantern)

    # 5. 口衔清蓝光龙珠 + 背脊鳍
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=12, radius=0.31, location=(0, 3.42, 2.64))
    pearl = bpy.context.active_object
    pearl.data.materials.append(mat_pearl)

    for fi in range(4):
        bpy.ops.mesh.primitive_cone_add(
            vertices=6,
            radius1=0.16,
            radius2=0.03,
            depth=0.64,
            location=(0, 1.25 - fi * 0.40, 2.48 - fi * 0.42),
        )
        dorsal = bpy.context.active_object
        dorsal.rotation_euler = (math.radians(-48), 0, 0)
        dorsal.data.materials.append(mat_red if fi % 2 == 0 else mat_lantern)


def process_asset(name: str, builder_fn):
    reset_scene()
    configure_cycles(samples=48)
    builder_fn()

    # 曲线转网格
    for obj in list(bpy.context.scene.objects):
        if obj.type == "CURVE":
            bpy.ops.object.select_all(action="DESELECT")
            obj.select_set(True)
            bpy.context.view_layer.objects.active = obj
            bpy.ops.object.convert(target="MESH")

    objs = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    for o in objs:
        bpy.ops.object.select_all(action="DESELECT")
        o.select_set(True)
        bpy.context.view_layer.objects.active = o
        for mod in list(o.modifiers):
            try:
                bpy.ops.object.modifier_apply(modifier=mod.name)
            except Exception:
                pass

    if len(objs) > 1:
        bpy.ops.object.select_all(action="DESELECT")
        for o in objs:
            o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]
        bpy.ops.object.join()
        obj = bpy.context.view_layer.objects.active
    else:
        obj = objs[0]

    # 清理
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.remove_doubles(threshold=0.0005)
    bpy.ops.mesh.delete_loose()

    # 第一套 UV：在 bmesh 中执行确定性三平面投影（每 1 个 UV 周期 = 54.4m x 51.2m，即 3.4m x 3.2m 完整大窗）
    me = obj.data
    if len(me.uv_layers) == 0:
        me.uv_layers.new(name="UVMap")
    me.uv_layers.active = me.uv_layers[0]
    bpy.ops.object.mode_set(mode="OBJECT")

    bm_uv = bmesh.new()
    bm_uv.from_mesh(me)
    uv_lay = bm_uv.loops.layers.uv.verify()
    for face in bm_uv.faces:
        nx, ny, nz = abs(face.normal.x), abs(face.normal.y), abs(face.normal.z)
        for loop in face.loops:
            co = loop.vert.co
            if nz >= nx and nz >= ny:
                u, v = co.x / 54.4, co.y / 54.4
            elif nx >= ny:
                u, v = co.y / 54.4, co.z / 51.2
            else:
                u, v = co.x / 54.4, co.z / 51.2
            loop[uv_lay].uv = (u, v)
    bm_uv.to_mesh(me)
    bm_uv.free()

    # 第二套 UV：UVMap_AO 专用于 AO 烘焙
    ao_uv = me.uv_layers.get("UVMap_AO") or me.uv_layers.new(name="UVMap_AO")
    me.uv_layers.active = ao_uv
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(66.0), island_margin=0.02, scale_to_bounds=True)
    bpy.ops.object.mode_set(mode="OBJECT")

    # 仅烘焙 AO 到 1024x1024
    res = 1024
    bake_img = bpy.data.images.new("__BakeAO__", width=res, height=res, alpha=False)
    bake_img.colorspace_settings.name = "Non-Color"

    orig_mats = list(me.materials)
    orig_idx = [p.material_index for p in me.polygons]

    proxy = bpy.data.materials.new("__AOProxy__")
    proxy.use_nodes = True
    nt = proxy.node_tree
    nt.nodes.clear()
    out_n = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf_n = nt.nodes.new("ShaderNodeBsdfDiffuse")
    bsdf_n.inputs["Color"].default_value = (1.0, 1.0, 1.0, 1.0)
    nt.links.new(bsdf_n.outputs["BSDF"], out_n.inputs["Surface"])
    tex_n = nt.nodes.new("ShaderNodeTexImage")
    tex_n.image = bake_img
    tex_n.select = True
    nt.nodes.active = tex_n
    uv_n = nt.nodes.new("ShaderNodeUVMap")
    uv_n.uv_map = "UVMap_AO"
    nt.links.new(uv_n.outputs["UV"], tex_n.inputs["Vector"])

    me.materials.clear()
    me.materials.append(proxy)

    world = bpy.data.worlds.new("__AOWorld__")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (1.0, 1.0, 1.0, 1.0)
    bg.inputs["Strength"].default_value = 1.0

    scene = bpy.context.scene
    scene.render.bake.margin = 4
    scene.render.bake.use_clear = True
    scene.render.bake.target = "IMAGE_TEXTURES"

    print(f"[ZeldaBlender] 烘焙 AO: {name} ...", flush=True)
    try:
        bpy.ops.object.bake(type="AO")
    except RuntimeError:
        scene.cycles.device = "CPU"
        bpy.ops.object.bake(type="AO")

    os.makedirs(OUT_DIR, exist_ok=True)
    ao_path = os.path.join(OUT_DIR, f"{name}_ao.png")
    bake_img.filepath_raw = ao_path
    bake_img.file_format = "PNG"
    bake_img.save()

    # 恢复原卡通纯色材质并确保 UV0 激活渲染
    me.materials.clear()
    for m in orig_mats:
        me.materials.append(m)
    for p, mi in zip(me.polygons, orig_idx):
        if mi < len(me.materials):
            p.material_index = mi
    me.uv_layers.active = me.uv_layers[0]
    me.uv_layers[0].active_render = True

    glb_path = os.path.join(OUT_DIR, f"{name}.glb")
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.export_scene.gltf(
        filepath=glb_path,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_texcoords=True,
        export_normals=True,
    )
    print(f"[ZeldaBlender] 完成输出: {glb_path} & {ao_path}", flush=True)


def main():
    process_asset("admin_center", build_admin_center)
    process_asset("dragon_raft_head", build_dragon_raft_head)


if __name__ == "__main__":
    main()
