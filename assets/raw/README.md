# 混元 3D 原始资产放入目录（`assets/raw/`）

将腾讯混元 3D v3.1 导出的原始 `.glb` 模型放入本目录后，运行 Blender 离线处理脚本即可自动完成清理减面、展开第二套非重叠 UV、Cycles R/G/B 三通道光照烘焙并热替换上线。

## 推荐文件命名（对应龙湖 4 个核心热替换槽位）
1. `admin_center.glb` —— 濮阳行政服务大厅主楼群（纯白 4 层圆盘 + S 形连廊 + 倾斜深蓝玻璃帆楼 + 东侧白条纹斜切副楼）
2. `north_shore_complex.glb` —— 龙湖北岸临湖核心建筑群
3. `dragon_raft_head.glb` —— 游龙竹筏昂首龙头模块
4. `boat.glb` —— 湖面精致观光游船（前端自动实例化复用 3 艘）

## 一键离线预处理与烘焙命令
```bash
blender --background --python scripts/blender_pipeline.py -- --res 1024 --samples 64 --target-tris 55000
```

- 仅当 `assets/raw/` 为空且希望用 Blender 程序化精雕生成核心资产测试时，可加 `--build-procedural` 参数：
```bash
blender --background --python scripts/blender_pipeline.py -- --build-procedural --res 1024
```
- 产出物自动写入 `public/models/<name>.glb` 与 `public/models/<name>_rgb_lightmap.png`，并更新 `public/models/manifest.json`，前端无需修改任何代码即可自动热替换加载。
