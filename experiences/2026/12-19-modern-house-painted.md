# 2026-12-19 — 给现代住宅“重新着色”：用色块打光（印象派）

玩家问：能不能利用不同颜色的方块给建筑着色、给建筑“打光”，用色差让建筑
看起来像有阳光形成阴影，像印象派一样把方块当颜料重新着色。答案是能，
并直接在刚建的现代住宅上做了一次完整实验。

## 方法（固定光源 + 冷暖分面 + 破碎笔触）

- **光源**：人为固定在西北高处。受光面 = 北立面（z=434 一侧，朝玩家）与西面
  （x=2398 木盒西墙、x=2410 主楼西墙）；背光面 = 东立面（x=2422）与南立面
  （z=444 背立面）；朝上屋面受光；挑檐下、门廊下、箱体底面、塔东南侧为投影。
- **色板（用 analysis/block_catalog.tsv 的 L/sat/hue 选）**：
  - 暖光墙：smooth_quartz 231 / smooth_sandstone 213 / bone_block 205 /
    white_terracotta 184 为主，少量 sandstone 201、yellow_terracotta 137。
  - 冷影墙：light_blue_terracotta 112 / purpur_block 138 / clay 166 /
    blue_ice 163 / light_blue_concrete 120 为主，少量 blue_terracotta 65、
    purple_terracotta 82；smooth_quartz 只当高光。
  - 塔身：受光面 warm stone（smooth_sandstone / sandstone / cut_sandstone /
    bone_block / white_terracotta），背光面 slate blue（tuff / polished_tuff /
    tuff_bricks / light_blue_terracotta / purpur_block / clay / blue_ice）。
  - 木盒：受光面 oak/bamboo/birch/cherry/acacia/jungle 木板；背光面
    crimson/mangrove/warped/dark_oak/spruce 木板；框料受光 stripped_acacia_log、
    背光 stripped_crimson_stem；格栅活板门分片换 acacia / bamboo / cherry /
    oak 做“竖向笔触”。
  - 深色楼层带：deepslate_tiles + blue_terracotta + purple_terracotta +
    light_blue_terracotta / purpur_block 的蓝紫阴影线。
  - 屋顶/挑檐半砖：受光侧 smooth_sandstone_slab / quartz_slab / cherry_slab /
    sandstone_slab；背光侧 purpur_slab / quartz_slab / warped_slab /
    crimson_slab；交界角用混合。
  - 地面：露台/小径暖砂色（white_terracotta / smooth_sandstone / sandstone /
    bone_block）；挑檐下、后院、树影冷色（clay / blue_ice / purpur_block /
    light_blue_terracotta）；池沿暖石 + prismarine_bricks / oxidized_copper 反光。
  - 小件：红色砂岩墙当小径石墩；门、玻璃、水、植物、海晶灯保持原样。
- **笔触规则**：墙面用 1 格宽 × 2 格高的竖笔触（按列变化、按 2 行成组）；
  地面/屋面/半砖用 2×2 成组；主色权重 ~60–75%，其余 3–4 个邻近色/重音；
  无逐格随机单块。

## 两版迭代

1. **v1**：ramp 里塞了 8–10 种颜色、权重接近，2×2 方块抖动。结果像“拼布被子
   马赛克”：白墙上出现芥末黄/灰褐大块，紫/蓝/水晶色混在墙上，建筑体块和
   窗洞读不出来，屋顶/池沿糖果色过重。
2. **恢复原始建筑**（重跑 shell/facade/roof/interior/landscape/trees 脚本），
   **v2**：减到 4–6 色、主色占 60–75%，去掉 amethyst/深紫大块等重音，墙改
   1×2 竖笔触。结果：北/西立面读成暖金奶油受光面，东/南读成蓝紫阴影面，
   木盒受光金橙/背光梅紫+青绿反光，塔影/挑檐下/树影在地面和屋面用冷色块
   画出来；远看暖冷对比清楚，近看是破碎笔触。

## 施工

- 新脚本 `tools/modern_house_recolor.js`（v2；v1 已覆盖）：
  读取每个格子的原方块 ID 只替换目标，共改 1464 块。
- 截图：`screenshots/2026-12-19-modern-house-painted/`
  01 入口、02 正面 3/4（北/东）、03 西侧（受光木盒+冷色门廊）、04 背立面（冷影）、
  05 鸟瞰（屋顶塔影）、06 客厅、07 书房、08 卧室。
- 原色版本截图仍在 `screenshots/2026-12-19-modern-house/` 可对比。

## 结论 / 经验

- 色相是打光的主武器：暖光 vs 冷影的对比比单纯明度渐变更像“有阳光”。
- 阴影里要有中高明度的冷色（蓝冰/紫珀/黏土），不能全用深灰黑。
- 主色必须占多数，破碎笔触是“主色的变奏”，不是等量混色；等量混色 = 拼布。
- 墙面 1×2 竖笔触比 2×2 方块在 4 格高的墙上更像画。
- 已把方法写入 `knowledge/block-palette/gradients.md`（单次 TESTED）。

## 不足

- 室内墙与外墙共用方块，卧室/书房/客厅墙面一起被染成粉蓝紫笔触；可接受，
  但若要更克制可做内墙二次饰面。
- 背立面蓝紫/粉白格子仍偏花，可再降低白/亮块比例或统一为更窄的明度带。
- 池沿与露台的色块尺度（1 格）比建筑墙面（竖笔触）碎，仍略像马赛克。
