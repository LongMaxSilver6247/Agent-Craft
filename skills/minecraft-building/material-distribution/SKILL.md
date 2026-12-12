---
name: minecraft-building-material-distribution
description: Distribute Primary/Secondary/Accent materials across building zones so similar-colored blocks read as structure and rhythm instead of random noise.
---

# Material Distribution

> 状态：v0.1（2026-11-29 建立）。**Color Palette ≠ Color Distribution。**
> 本 Skill 只解决“材料放在哪里”；选哪些方块见 `../SKILL.md`、
> `../color-and-shading/SKILL.md` 与 `knowledge/block-palette/`。
> 验证记录、样板尺寸/坐标、命令数见 `experiences/2026/11-29.md`；
> Skill 只保留可复用流程。

## 核心原则

- 颜色协调只解决材料选择；放置位置必须服务结构、视觉权重、空间区域、
  颜色分布、材质纹理、视觉节奏和建筑风格。
- **禁止**把颜色相近的方块直接随机混在墙面上。
- 每种材料有明确职责：
  - **Primary**：主体材料，大面积、连续。
  - **Secondary**：辅助材料，用于结构分区、局部变化、过渡。
  - **Accent**：点缀材料，集中在有明确设计目的的位置，面积小。
- 初始面积比可用 **60:30:10**，但必须按风格/用途调整；不要让 Accent
  占据大面积。
- 先分区域，再分配材料；不要在不同区域之间无目的地混色。

## 区域与材料分配

| 区域 | 职责 | 常用材料 |
|---|---|---|
| Foundation 地基 | 承重、湿气、深色基座 | 石系、mossy/cracked、深色 |
| Main Wall 主体墙 | 大面积连续 | Primary；少量 Secondary 过渡 |
| Structural Frame 结构框架 | 柱/梁/斜撑，定义节奏 | 深色木/石，独立于墙面色 |
| Windows and Doors 门窗 | 功能、对比、框景 | 玻璃、门、窗框；不要被墙色吞没 |
| Roof 屋顶 | 大面深色/坡面 | 楼梯/半砖；与墙形成明度对比 |
| Decoration 装饰 | 点缀、生活感 | Accent、花盆、灯笼、旗帜；集中 |

- 每个区域先写清 Primary/Secondary/Accent，再放置。
- 大面积主体优先连续；Secondary 用于分区/过渡；Accent 只在节点/中心/边缘。
- 纹理材料（calcite/diorite 等）要形成有意义的分布：底部、接缝、背阴、檐下，
  不要单块随机插入。

## 两种渐变

- **Structured Gradient**：明确方向（上→下、左→右、中心→外）、3–4 个停点、
  70/30→50/50→30/70 抖动；必须有起点、终点、过渡逻辑。
- **Organic Gradient**：局部聚集（2×2/3×3 斑块），锚定在墙角/底部/檐下/接缝，
  由密到疏过渡；不要单块噪点。
- 具体铺法（重叠层、每层混 2–3 个相邻明度、暗层更小）见
  `../color-and-shading/SKILL.md` 的 Shading 部分。
- 不要只按 HEX 数值排序后随机放置；渐变必须服从结构和观感。

## 视觉节奏

- 重复的柱/梁、规律排列的窗、成组的墙面装饰。
- 对称或有意设计的非对称；装饰不能破坏整体结构。
- 点缀放在节点/轴线/视觉中心，不要撒胡椒面。
- 远看整体色协调，近看细节有规律。

## 设计流程（每次建造）

1. 确定建筑风格。
2. 选择完整的 Block Palette。
3. 将材料划分为 Primary / Secondary / Accent。
4. 设计建筑整体结构。
5. 划分 Foundation / Main Wall / Structural Frame / Windows+Doors / Roof / Decoration。
6. 制定每个区域的方块分布规则。
7. 确定是否需要渐变，以及渐变方向/停点。
8. 检查颜色分布是否均衡（面积/视觉权重）。
9. 检查是否存在不合理的随机单块。
10. 建造完成后做视觉检查。

## 建造后检查

- 是否存在过多零散的颜色变化？
- 是否有不必要的单块插入？
- 主体材料是否足够连续？
- 辅助材料是否有明确用途？
- 点缀材料是否过多？
- 不同区域之间是否自然过渡？
- 墙面纹理是否具有规律？
- 建筑是否具有视觉节奏？
- 从远处看整体颜色是否协调？
- 从近处看细节是否自然？

发现问题时**优先调整材料分布**，不要盲目增加更多方块种类。

## 记录（每次建造后）

- 使用的材料组合。
- 材料分布方式。
- 哪些区域效果较好。
- 哪些区域显得杂乱。
- 具体原因。
- 下次如何改进。
- 以上写进 `experiences/YYYY/MM-DD.md`，不要写进 Skill；
  只有经过多次实践验证有效的方法，才升级为通用建筑经验。

## 验证协议（首轮）

同一面墙尺寸/结构，用同一套 **3–5 色** 相近方块，横向并排做 5 种分布：

1. **Uniform mix**：3–5 色等量/均匀混合，无分区（问题基线；不是推荐做法）。
2. **Zoned**：基础带 + 规律柱/分区；Primary 连续，Secondary 分区，
   Accent 放在节点。
3. **Structured Gradient**：明确方向 + 有序抖动。
4. **Organic**：成簇斑块，锚定在底部/边缘/接缝，无孤立单块。
5. **Framed**：结构框架（独立材料）+ 规则装饰图案；填充分布有职责。

记录每种的第一眼观感、远/近效果、问题，并写进 `experiences/`。

## 验证记录位置

验证记录、样板尺寸/坐标、命令数见 `experiences/2026/11-29.md`；
Skill 只保留可复用流程。

## 参考

- `../SKILL.md`（建筑总流程）
- `../color-and-shading/SKILL.md`（颜色选择 + Shading 铺法）
- `../../../knowledge/block-palette/color-theory.md`
- `../../../knowledge/block-palette/gradients.md`
- `../../../knowledge/architecture/decoration.md`
