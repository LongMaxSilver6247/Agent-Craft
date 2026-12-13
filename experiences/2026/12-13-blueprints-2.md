# 2026-12-13 — 第二批蓝图（55 个）分类与观察

玩家新增了一批 `.litematic`：41 个在根目录，14 个已自行放进风格文件夹。
分类后总计 152 个。

## 分类结果

| 文件夹 | 新增 | 现总数 |
|---|---|---|
| 日式和风 | 2 | 19 |
| 中式东方 | 1 | 18 |
| 欧式中世纪 | 10 | 30 |
| 现代工业 | 11 | 20 |
| 奇幻魔法 | 3 | 25 |
| 乡野小屋 | 9 | 35 |
| 环境与地形（新建） | 5 | 5 |

`环境与地形` 是新加的：树包和地形底座不属于建筑风格，但以后做场景要用。

## 从这批图里读到的做法

### 1. 活板门当薄墙，在真实建筑里是常规操作

- Grass House 7%、P_SapphireCottage 7%、italian_vineyard_house 7%、
  swampy shelter 6%、desert haven 5% 都是活板门。
- 结合几何数据：这些多半是 `open=true` 的竖板（3/16 厚），不是水平台面。

### 2. 羊毛当灰泥

- Large_medieval_house 6% `light_gray_wool`；
- italian_abode 8% `white_wool`；
- bakery 6% `light_gray_wool`。
- 中世纪/意大利民居用羊毛填墙、外面露木框，是继白陶瓦之后的另一种灰泥替代。

### 3. `light` 当隐形照明

- 现代空间 27%、Square Cabin 16%、Striagle Cabin 11%。
- 现代/室内向的建筑用 `light` 铺顶或埋墙，白天完全看不见，夜里提供均匀光。

### 4. 珊瑚当粉色树冠

- Japanese_Cherry_Base 21% `dead_brain_coral_block`；
- sakura_island 6% `brain_coral`。
- 樱花/粉色树冠不用羊毛，用死脑珊瑚块——纹理更像花簇。

### 5. Bloxelizer 类建筑

- 名字带 `-bloxelizer` / `-from-abfielder` 的是从现实建筑体素化的模型，
  方块种类特别多（New York Street 209 种、Italian_House 69 种），
  形状占比反而低（体素模型多是实心块）。
- 适合学"真实建筑的比例与细节密度"，不适合直接抄方块组合。

### 6. 植被包

- P_PalmPack1（树叶 62%）、P_SprucePack1（树叶 66%）、P_SpookyTrees1
  （深色橡木构件，树叶 0%）——这些是造景素材，不是建筑。

### 7. 新方块

- `house-from-abfielder` 里出现 `cinnabar_slab` / `cinnabar_stairs`（26.3 新块），
  说明这批图至少有一部分来自新版本存档。

## 数据

- 映射：`schematic_style_map2.json`（本次 41 个）。
- 材质指纹：`tools/analyze_litematic.py` 批量跑。
- 解析器修了一个坑：带 emoji 的图内标题是 CESU-8，`utf-8` 解码会崩，
  已改成 `errors='replace'`（影响 `italian_gelato_shop`、`new york street`）。
