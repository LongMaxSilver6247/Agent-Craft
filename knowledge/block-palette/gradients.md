# Gradients

> 学习日期：2026-11-28。来源：minecraft.pl Gradient Walls / Wall Texturing、
> minecraftgradient.blog、BlockBlend、Minecraft Wiki；白墙配色为本服实测。

## 规则

- 用 **3–4 个同色系方块**，按明度从浅到深排列。
- 主色占 50–70%；变体总量 **20–30%**，超过会变“迷彩”。
- 边界用抖动：**70/30 → 50/50 → 30/70**；不要一条直线。
- 噪声渐变最自然：2×2 / 3×3 粗噪声为主（约 70%），30% 单格细噪声打散。
- 竖向渐变：深色在下、浅色在上（或按用途反向）；粗噪声不含 y、跨行一致，
  自然形成竖向雨痕。
- 先在 10×10 小样上试；白天、夜晚、火把光各看一次。
- 次要变体每隔 4–7 格出现一次，不要每 2–3 格，避免可读图案。
- 石基/潮湿处用 mossy/cracked；白墙不要长满苔藓。

## 白/灰做旧盘（本服 2026-11-28 实测）

同一冷白矿物系 4 色：

| 方块 | 角色 | 大致比例 |
|---|---|---|
| `white_concrete` | 主色、最亮平滑 | 70–80% |
| `calcite` | 近白、带纹理，第一层旧 | 10–15% |
| `polished_diorite` | 浅灰、平滑，第二层旧/水渍 | 5–10% |
| `diorite` | 浅灰、带斑点，最脏/墙脚 | 0–3% |

按行概率（本服酒馆）：

| 位置 | 总变体比例 |
|---|---|
| 一层最下排 | ~35% |
| 一层上排 | ~25% |
| 二层下排 | ~18% |
| 二层上排 | ~12% |
| 山墙基部 → 顶部 | ~26% → ~6% |

实测 230 个墙面格：white_concrete 177（77%）、calcite 29（12.6%）、
polished_diorite 22（9.6%）、diorite 2（0.9%），总变体 23%。远看仍是白墙，
近看底部/接缝有连续灰白旧感，没有粉色/褐色跳变。

## 暖白灰泥盘（整栋暖色建筑才用）

- `white_terracotta` + `light_gray_terracotta`（+ 少量 `gray_terracotta`）。
- 注意 white → light gray terracotta 明度差很大；只适合小比例点缀，
  或整栋统一暖色系。不要和冷白混凝土/方解石混成大渐变。

## 反例：2026-11-28 酒馆第一版

- 用了 `white_concrete` + `calcite` + `white_terracotta` +
  `light_gray_terracotta` 四色跨家族混搭。
- 替换约 50%，远超 20–30%。
- 结果：冷白 / 暖粉 / 灰褐色相差大，平滑 / 粗糙 / 条带纹理冲突，
  过渡突兀。
- 修正：改用上面的冷白矿物系，主色 77%，总变体 23%；旧的粉/褐块清零。

## 操作流程（命令模式）

1. 定 3–4 个同色系方块和逐行比例。
2. 用 2×2 粗 hash（不含 y）+ 30% 细 hash 生成目标方块。
3. 读取每个格子的当前方块；只对不同的格子发 `setblock`（避免 no-op 刷屏）。
4. 关闭 `send_command_feedback`，分批发送，结束恢复。
5. 截图正面/侧面；检查总变体是否在 20–30%、主色是否仍占主导。

## 三栋 9×9 小屋实测（2026-11-28 晚场）

- 同一结构、只换墙面，用来校准渐变比例：
  - A 冷白：white_concrete 主色 + calcite / polished_diorite / diorite；
    y=-31/-30/-29 变体约 40/26/16%；山墙 20–25%。远看白墙成立，灰白旧痕
    集中在底部/接缝；暗色木框会显著减少白面。
  - B 暖白：white_terracotta 主色 + light_gray_terracotta / gray_terracotta；
    底层约 28%、中层 20%、上层 13%；只用一个陶瓦家族。暖色和 A 区分明显；
    light gray terracotta 明度跳，集中在底部/边缘。
  - C 石：stone bricks / cobblestone / andesite / mossy / cracked /
    polished_andesite；底部 cobble+mossy，顶部 stone bricks+andesite；
    5–6 色仍像一个家族。
- 结论：结构一致时 palette 差异最直观；同一栋只用一个家族；主色 65–80%，
  变体 20–30%；暗色框架是线不是面。
- 这三栋是“palette 对照实验”，不是通用技能；稳定做法先留在
  knowledge/experiences，重复验证后再考虑写进 Skill。

## Shading 法（2026-11-29，待验证）

来源：Snarple《The #1 Trick to Build Better in Minecraft》
（https://www.youtube.com/watch?v=lp6Wj2E4khs）与
《Minecraft Color Theory Explained (Beginners Guide)》，字幕转写 2026-11-29。

- **Texturing = Coloring**：远处方块纹理消失，只剩颜色；建筑尺度上把方块
  当颜色用，不要当材质用。近看是 cobble、远看只是灰色，就要用其他灰色块
  给它“上色”。
- **先 shading 再 texture**：从亮到暗逐层铺，但不要整圈单一颜色；
  每层混 2–3 个相邻明度，圈与圈重叠、形状不规则，越暗用得越少。
- 暗层不是一条硬线：边界 2–3 格宽混相邻值；层内再混 15–25% 相邻值。
- 不要均匀撒；成簇、连续；不允许孤立单块。
- 远看检查：如果像迷彩/糊成一片，删块或调面积，不要继续加块。
- 两色过渡：同时 tint/shade，或找“同明度、同饱和度、色相居中”的块。

### 对白色 Gradient 的修正假设（待样板验证）

旧 17×9 Gradient 用 white_concrete / calcite / polished_diorite / diorite
整行铺；diorite 与 polished_diorite 明度接近但纹理/饱和度跳，是斑驳主因。
按视频：删掉 diorite，改用明度步更均匀的
white_concrete / polished_diorite / smooth_stone / light_gray_concrete，
用对角重叠层代替整行色带；暗层面积 <10–15%。

## 连续 Shading 墙面法（2026-11-29，玩家认可 A）

- 墙面不是“概率撒块”；先定一个连续明暗场（圆形/对角/泪滴/方形）。
- 3–4 个同色系、明度步均匀的块；主色 50–65%，辅助 ~30%，暗部 ~10%。
- 层内不随机；只在层边界 2–3 格混相邻两色（3×3 粗簇）。
- 苔藓/黑石只放底部/边缘/接缝；苔藓 <8%；黑石只在最底部暗带，比例
  2–3%，小于 deepslate。
- 深色端顺序：blackstone → deepslate → cobblestone → andesite → stone_bricks。
- A 石砖盘（玩家修正）：约 stone_bricks 54%、andesite 22%、cobblestone 8%、
  deepslate 9%、mossy 5%、blackstone 2–3%。
- 玩家反馈：A 最好；底部黑石加深转暗处；黑石比例要小，deepslate 过渡。
- **尺度**：小建筑（9×9）变体强度要低，主色 80–90%，浅灰/深色 5–10%；
  中间暖白小屋的 light gray terracotta 太突兀。强对比留给 30×30 以上。

## 来源

- https://www.youtube.com/watch?v=jrCNMHACGik （Snarple 色彩理论，2026-11-29）
- https://www.youtube.com/watch?v=lp6Wj2E4khs （Snarple texturing/shading，2026-11-29）
- https://minecraft.pl/poradniki/budowanie-poradniki/gradientowe-sciany
- https://minecraft.pl/poradniki/budowanie-poradniki/teksturowanie-scian
- https://minecraftgradient.blog/
- https://blockblend.app/guides/medieval-palette-guide
