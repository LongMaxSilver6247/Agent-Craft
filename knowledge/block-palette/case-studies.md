# Palette & Wall Case Studies

> 这是**案例数据**，不是普遍规则。比例、顺序和坐标只对对应案例有效；
> Skill 只引用这里的结论，不把单次结果写成通用规律。
> 记录日期：2026-11-29 / 2026-12-12。来源：本服 experiences 与截图。

## 1. A 石砖墙（最终，玩家最喜欢）

- 位置/尺寸（历史记录）：4 面 17×9 样板；A 墙。
- 实际比例：stone_bricks 54%、andesite 22%、cobblestone 7%、
  deepslate 10%、mossy_stone_bricks 7%、blackstone 5%。
- 玩家反馈后的修正：blackstone 应更小（约 2–3%），deepslate 夹在
  blackstone 与 cobblestone 之间做过渡；深色端顺序
  blackstone → deepslate → cobblestone → andesite → stone_bricks。
- 做法：连续明暗场（两个重叠亮斑）；层内不逐格随机；只在层边界
  2–3 格混相邻色；苔藓只在底部/边缘；无画框。
- 适用范围：石/原石系墙面；9 高左右；其他尺寸需按面积重新标定。
- 可信度：TESTED（玩家认可方向，但仍是单组案例）；evidence：
  `../../experiences/2026/11-29.md`、`screenshots/2026-11-29-wall-samples-3/`。

## 2. 其他三面墙（同一批，2026-11-29）

- B 原石：cobblestone 67%、stone_bricks 19%、cobbled_deepslate 7%、
  mossy_cobblestone 7%；左上石砖亮区 → 原石 → 右下暗部。
- C 砂岩：smooth_sandstone 57%、cut_sandstone 37%、sandstone 6.5%；
  对角暖光。
- D 红砖：mud_bricks 46%、bricks 43%、packed_mud 11%；暖色砖墙。
- 适用范围：17×9 样板；不是所有尺寸/风格的通用比例。
- 可信度：TESTED（单组）；evidence 同上。

## 3. 白墙/三栋 9×9 小屋（2026-11-28）

- 冷白矿物系（酒馆/小屋 A）：white_concrete 77%、calcite 12.6%、
  polished_diorite 9.6%、diorite 0.9%；总变体 23%，下多上少。
- 三栋同结构小屋：A 冷白（white_concrete + calcite/polished/diorite）；
  B 暖白陶瓦（white_terracotta + light_gray/gray terracotta）；
  C 石屋（stone bricks/cobble/andesite/mossy/cracked）。
- 玩家反馈：中间 B 暖白小屋的 light_gray_terracotta 在 9×9 尺度上
  明度差太大、显得突兀；左右 A/C 较好。
- 案例结论：小建筑上强对比变体会跳；白/冷白盘更适合大面积；
  暖陶瓦盘需要更大面积或更近的明度步。
- 可信度：TESTED；scope：9×9 小屋/小建筑；evidence：
  `../../experiences/2026/11-28.md`、`../../experiences/2026/11-29.md`。

## 4. 30×30 石木庄园（2026-11-29）

- 一层 A 石材（修正后的深色端顺序；blackstone 约 2–3% 底部）；
  上层冷白 + calcite/polished（不用浅灰陶瓦）；dark oak 框；
  deepslate 屋顶。
- 比例/坐标/命令数见 `../../experiences/2026/11-29.md`；截图
  `screenshots/2026-11-29-manor-30/`。
- 可信度：TESTED（单栋）；scope：29×29 庄园；不当作普遍规则。

## 5. 奇幻树屋 / 实用 A-frame（2026-11-29）

- 树屋：wood（spruce/dark oak）+ oxidized copper + oak/azalea leaves +
  moss/glow lichen/amethyst；23×23 平台 + 9×9 八角木屋 + 24 步螺旋梯。
- A-frame：spruce/dark oak + stone + glass；13×15，落地屋顶；
  玻璃山墙；石烟囱；阁楼。
- 两者是**风格对照**，不是材料比例规则；坐标/命令数见
  `../../experiences/2026/11-29.md`，截图 `screenshots/2026-11-29-treehouse/`
  与 `screenshots/2026-11-29-aframe/`。
- 可信度：TESTED（单栋）；scope：对应风格案例。

## 使用方式

- Skill 需要具体案例比例时，引用本文件，不把数字复制进 Skill。
- 新案例先写 experiences，稳定/重复后再提炼规则；单次只标 TESTED。
