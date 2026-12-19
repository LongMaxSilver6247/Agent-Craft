---
name: minecraft-building-color-and-shading
description: Choose palettes by hue/value/saturation and shade Minecraft surfaces with continuous, parameterized value fields; distinguish RGB data, perception and in-game rendering.
---

# Color & Shading

> 状态：v0.3（2026-12-12 重构）。负责管线中的 **Color & Shading** 阶段：
> 在 Materials（区域/角色/家族）之后，选择具体 palette、明度层次和表面
> Shading。不负责建筑整体分区（见 `../material-distribution/SKILL.md`），
> 不负责体块/结构/立面（见 `../structure/SKILL.md`）。
> 总流程/标签见 `../SKILL.md`；具体案例比例见
> `../../../knowledge/block-palette/case-studies.md`；
> 验证记录/坐标/命令数/截图在 `experiences/`。

## 0. 输入 / 输出

- 输入：Material Distribution 的 zone → 家族 → Primary/Secondary/Accent；
  风格/观看距离/可用方块；墙面/屋顶尺寸。
- 输出：具体方块 palette、Hue/Value/Saturation 排序、明度层次、Shading 场
  与参数、远/中/近截图检查。**不改结构/分区/立面。**

## 1. 颜色模型（区分数值、感知、渲染）

| 概念 | 标签 | v | 说明 |
|---|---|---|---|
| Hue 色相 / Value 明度 / Saturation 饱和度 | EXACT 定义 | VERIFIED | 色相=什么颜色；明度=亮暗；饱和度=纯度；黑白灰无彩色（S-COL 5:20–6:15） |
| RGB 加色模型 | EXACT | VERIFIED | 屏幕/像素/游戏渲染是加色；三色混合趋白（S-COL 1:30–2:42） |
| RYB / CMYK 减色模型 | EXACT | VERIFIED | 绘画/印刷；混合趋暗；不是 Minecraft 渲染模型（S-COL 2:03–5:16） |
| Minecraft 实际是 RGB 渲染 | EXACT | VERIFIED | 方块颜色最终是屏幕 RGB 平均值；RGB/HSV 适合存方块数据；RYB 色轮只作直觉辅助 |
| 感知色差/颜色上下文 | EXACT 现象；幅度 CONDITIONAL | TESTED | 同一颜色换背景观感会变；调色板好看≠放进建筑好看（S-COL 18:38–20:01） |
| 游戏内实际渲染 | EXACT 方法 | TESTED | 光照、资源包、shader 会改变观感；**最终判断以游戏内截图为**准，不以 HEX/HSV 数值为准 |

- `[HEURISTIC]` palette 3–5 个主方块 + 1 个暖色点缀是常见起点，不是硬规则
  （S-COL 6:18；无来源给出固定数量）。
- `[HEURISTIC]` 按 **hue → value → saturation** 排序，用取色器核对；删掉
  破坏一致性的块（S-COL 10:45–12:13；12:30–14:55）。
- `[CONDITIONAL]` 同饱和度、同明度的 hue 中间块可减少过渡块数；只有色相
  变化，不要让饱和度/明度跳（S-COL 12:30–14:55；S-TEX 4:02–4:37）。

## 2. Palette 方案与对比

- `[HEURISTIC]` 8 种常见方案：互补、分裂互补、三角、邻近、四角（双互补）、
  五角、多色、单色；另有灰度与冷暖（S-COL 6:18–8:31）。
- `[HEURISTIC]` Itten 七对比：色相、明暗、冷暖、互补、同时对比、饱和度、
  面积比例（contrast of extension）；用于检查可读性，不是配方（S-COL
  16:02–18:38）。
- `[CONDITIONAL]` 无彩色墙没有色相对比，只能靠明度/饱和度/面积；暖色
  点缀 <10% 通常比继续堆灰白更有效。

## 3. Shading（表面）

### 3.1 核心方法

- `[CONDITIONAL: 观看距离]` **Texturing = Coloring**：远处方块纹理消失，
  只剩平均色；建筑尺度先按颜色/明度组织，不要靠单块纹理噪点
  （S-TEX 0:00–1:49）。
- `[HEURISTIC]` 先定连续明暗场：方向（上→下/对角/中心→外）、3–5 个明度
  停点；不要逐格按概率随机换块。
- `[HEURISTIC]` 层内不随机；只在层边界附近混 2–3 个相邻明度；避免整圈
  同色、避免孤立单块（S-TEX 2:31–4:02）。
- `[HEURISTIC]` 控制形状（圆/泪滴/方形）和明暗变化速率；不要所有方向
  一样快（S-TEX 2:31–4:02）。
- `[CONDITIONAL]` 形状/3D 纹理（栅栏/玻璃条等）只在近距离重要；远处只看
  平均色（S-TEX 0:00–1:49；5:47–5:57）。

### 3.2 参数化（按墙面尺寸，不固定）

以下是**可调整起点**，不是精确规则；需在游戏内截图验证：
> 这些是 Shading 的明度带/面积起点，不是 Material Distribution 的
> Primary/Secondary/Accent 60:30:10；两者分别检查（见 3.3）。

| 参数 | 起点公式 | 标签 | 说明 |
|---|---|---|---|
| 明度带数 N | N=3（墙面短边≤6）；N=4（7–14）；N=5（>14） | HEURISTIC / UNTESTED | 按表面高度/观看距离调整 |
| 边界宽度 w_b | `clamp(0.10–0.20 × 短边, 1, 4)` 格 | HEURISTIC / UNTESTED | 9 高→1–2 格；20 高→2–4 格；不要固定 2–3 格 |
| 斑块/簇尺寸 s_p | `0.15–0.30 × 面板短边` | HEURISTIC / UNTESTED | 9 高→2–3 格；20 高→3–6 格；不要固定 2×2/3×3 |
| 主色面积 | 50–70% | HEURISTIC | 按风格/尺寸调整 |
| 辅助面积 | 20–30% | HEURISTIC | 分区/过渡 |
| 暗部/侵蚀 | 5–15% | HEURISTIC | 底部/边缘；小建筑取低值 |
| 小建筑变体强度 | 主色 80–90%，浅灰/深色 5–10% | HEURISTIC / TESTED | 小面积强跳会突兀 |
| 暗色端点 | 最暗 accent 比例小于过渡色；中间值过渡 | HEURISTIC | 例：blackstone 比 deepslate 小；具体比例见 case-studies |

- `[HEURISTIC]` 两种过渡：同时 tint/shade（两端加亮/压暗），或找同明度、
  同饱和度、色相居中的中间块；不要用很灰/很脏的块硬过渡（S-TEX 4:02–4:37）。
- `[HEURISTIC]` 两色方块混合：暗/亮放对角，沿边连接明暗，逐层向内、
  暗变亮/亮变暗，在中线换色，再手调（S-TEX 4:37–5:47）。
- `[EXACT 方法]` 必须退远看：分辨率/mipmap 会让纹理变平均色；近景
  不能代表远景（S-TEX 5:47–5:57）。

### 3.3 材料面积比 vs 明度层次比（不要混）

- **Material ratio（材料面积比）**：每种方块占表面面积的百分比；
  由 Material Distribution 定角色/区域。
- **Value hierarchy ratio（明度层次比）**：感知到的 light/mid/dark 带
  各占多少；由 Shading 定。
- 两者可以不同：多个方块可能落在同一明度带；一个带纹理的方块也可能
  横跨两个明度带。设计时分别检查：
  1. 材料面积是否服务角色（主色连续/辅助成簇/点缀小）；
  2. 明度层次是否服务可读性（远处是否读得懂主体/分区）。
- `[HEURISTIC]` 远/中/近截图 + 必要时灰度观感一起看；不要只用材料
  百分比代替明度检查。

## 4. 案例比例（只引用，不复制进 Skill）

- A 石砖墙、白墙/三栋小屋、30×30 庄园的具体比例/黑石修正/深色端顺序
  → `../../../knowledge/block-palette/case-studies.md`。
- 那些是 TESTED 案例，不是普遍规则；新墙面按尺寸/风格重新标定参数。

## 5. 工作流程

1. 读取 Material Distribution 的区域/角色；不改结构/立面/分区。
2. 选 palette/方案；按 hue→value→saturation 排序；删掉不一致块。选具体方块/状态时用
   `../block-visual/SKILL.md`（正查 `../../../knowledge/block-palette/block-roles.md` / 反查 `role-index.md` / 状态几何 `block-geometry.md`，后两者同目录）。
3. 定明度带 N、场类型（方向/圆/泪滴/方形）、边界宽度、斑块尺寸；
   用 3.2 的公式按墙面尺寸缩放。
4. 放置：层内不随机；边界混相邻明度；无孤立单块；暗层/侵蚀在底部/边缘。
5. 游戏内远/中/近截图；在白/夜/灯下各看一次（必要时）。
6. 把比例/问题/截图写 `experiences/`；Skill 不写具体案例数字。

## 6. 建造后检查

| 检查 | 标签 | 说明 |
|---|---|---|
| 远看主体是否连续、分区是否读得懂？ | HEURISTIC | 远处只读平均色 |
| 是否有孤立单块/随机斑块？ | HEURISTIC | 有则回到场/边界参数 |
| 层边界是否自然、暗层是否过重？ | HEURISTIC | 边界 2–3 格重叠；暗层小于主色 |
| 材料面积 vs 明度层次是否分别合理？ | HEURISTIC | 两者不要混 |
| 小建筑变体是否过强？ | HEURISTIC | 主色 80–90%，变体 5–10% |
| 黑石/最暗 accent 是否小于过渡色？ | HEURISTIC | 具体比例见 case-studies |
| 是否以游戏内截图为准？ | EXACT 方法 | 不用 RGB 数值代替观感 |
| 是否把单次案例比例当通用？ | EXACT 流程 | 标 TESTED + scope |

## 7. 验证协议

- 同一结构/材料分区，只改变 palette/Shading，做 A/B；记录远/中/近。
- 单次结果只标 TESTED；重复验证后才升级规则。
- 比例/坐标/命令数/截图写 `experiences/`；Skill 只保留参数/流程。

## 8. 常见失败与修复

| 失败 | 标签 | 修复 |
|---|---|---|
| 墙面像随机撒块 | HEURISTIC | 连续明暗场；层内不随机；边界重叠 |
| 渐变斑驳/锯齿 | HEURISTIC | 中间明度块；减少最暗块；边界按尺寸缩放 |
| 小建筑浅灰/深色太跳 | HEURISTIC | 主色 80–90%；变体 5–10%；换更近的色 |
| 跨材质家族硬混 | HEURISTIC | 同家族；需要跨家族用中间值/过渡 |
| 只用 HEX/HSV 判断 | EXACT 方法 | 游戏内截图；光照/资源包/shader 会影响 |
| 材料比 = 明度比混用 | HEURISTIC | 分别检查面积与感知层次 |
| 把单次比例当规律 | EXACT 流程 | 引用 case-studies；标 TESTED/scope |

## 9. 参考

- `../SKILL.md`（总流程/标签）
- `../material-distribution/SKILL.md`（区域/角色/家族）
- `../structure/SKILL.md`（体块/结构/立面）
- `../block-visual/SKILL.md`（方块视觉判断）
- `../../../knowledge/block-palette/README.md`（方块视觉知识入口）
- `../../../knowledge/block-palette/case-studies.md`
- `../../../knowledge/block-palette/color-theory.md`
- `../../../knowledge/block-palette/gradients.md`
- `../../../knowledge/block-palette/fundamentals/color.md`（贴图色 vs 场景色、指标口径）
- `../../../knowledge/block-palette/analysis/distance-perception.md`（远近实测）
- `../../../experiences/2026/11-29.md`、`../../../experiences/2026/12-12.md`
- S-COL：`../../../../youtube_transcripts/jrCNMHACGik.txt`
- S-TEX：`../../../../youtube_transcripts/lp6Wj2E4khs.txt`
