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

## 来源

- https://minecraft.pl/poradniki/budowanie-poradniki/gradientowe-sciany
- https://minecraft.pl/poradniki/budowanie-poradniki/teksturowanie-scian
- https://minecraftgradient.blog/
- https://blockblend.app/guides/medieval-palette-guide
