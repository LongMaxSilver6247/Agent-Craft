---
name: minecraft-building
description: Macro-to-micro Minecraft building workflow: requirements, massing, proportion, spatial layout, structure, facade, materials, color and shading, then decoration; use for any building or redesign.
---

# Minecraft Building — Macro to Micro

> 状态：v0.5（2026-12-19 并入方块视觉子 Skill；加入 Preflight 防返工检查表）。来源：AdieCraft / Zach Nagel / Snarple
> 转写稿 + 本服实践。Skill 只保留可复用流程与规则；验证记录、坐标、
> 命令数、施工日志在 `experiences/`。子 Skill：
> `structure/SKILL.md`、`material-distribution/SKILL.md`、
> `color-and-shading/SKILL.md`、`block-visual/SKILL.md`。

## 为什么这样排序

旧流程容易“先摆方块、后面再想形体”，结果体块/比例/结构出错后用装饰掩盖。
本流程强制从宏观到微观：整体体块和轮廓先定，结构成立后再做立面、材料、
颜色和装饰。任何后续阶段发现前面有问题，允许回退。

## 统一管线（强制顺序）

**Requirements → Massing → Proportion → Spatial Layout → Structure →
Facade → Materials → Color & Shading → Decoration**

- 先整体体块/轮廓，再局部细节。
- **屋顶整体形态属于 Massing；屋顶构造、连接、泛水属于 Structure。**
- Composition 和 Silhouette 在整体设计阶段检查，不等立面完成。
- 内部功能需求在早期作为约束（program）；内部装修不提前于整体结构。
- 后续阶段发现前面阶段的问题，回退修正；不要用装饰遮丑。
- 装饰最后做；测试新流程时先做一栋**无装饰建筑**。

**两条并行的建造策略**（在 Massing 阶段就要选定，后面换会返工）：

- **体块驱动**：先做加减/挤压/退台的长方体，再切立面。适合方正建筑、石构、
  住宅。
- **形状驱动**：先用半砖/楼梯/围栏一圈圈堆出轮廓，再用整块补结构。适合
  多边形、曲面、层层出檐的塔。做法与失败案例见
  `../../knowledge/architecture/shape-driven.md`。

## 可信度标签（每条规则都要标）

- `[EXACT]`：明确的数学或 Minecraft 游戏机制。
  例：1 格名义上 = 1m；方块/台阶/半砖形状；重力方块下落；方块可以悬空。
- `[CONDITIONAL: 条件]`：只在特定风格/尺寸/条件下适用。
  例：奇数面宽便于屋脊/门居中（仅对需要居中的双坡屋顶）。
- `[HEURISTIC]`：经验/视觉判断，需要现场和截图确认；单次实验只能标 TESTED，
  不能写成普遍规律。
- `[OBSERVATION]`：观察到但未做对照实验的事实/现象（例如某个语料比例）；
  不等于规则，不单独用来下设计结论。

附加记录：
- `verification`: UNTESTED / TESTED / VERIFIED
- `scope`: 建筑类型 / 风格 / 尺寸
- `evidence`: 来源视频、资料或 `experiences/` 日期

书写约定：`[标签] 规则 —— v: TESTED; scope: ...; evidence: ...`。
同一节可共享 evidence，但标签必须逐条；不要把单次案例的比例/坐标写进 Skill。

## 阶段门与交付物

| 阶段 | 交付物 | 通过条件 |
|---|---|---|
| 0 Requirements | **Preflight Brief（`../../knowledge/architecture/build-preflight.md`）** + 设计 brief：用途/风格/site/尺寸/约束/参考；program 功能清单；四立面/屋顶曲线/窗门/室内/景观/做旧/保护区域 | Preflight A 项全部填完，功能/风格/site/尺寸/权限明确 |
| 1 Massing | Massing Diagram：体块尺寸/坐标/关系；轮廓/视觉重心；屋顶形态 | 从 4 个方向能读出主次体块 |
| 2 Proportion | Proportion Table：层高/开间/屋顶/人体尺度 | 比例自洽；无被迫的固定比例 |
| 3 Spatial Layout | Floor Plan：房间/动线/楼梯；必要时 Section | 功能可行、动线通、楼梯可达 |
| 4 Structure | 结构层级/楼板/屋顶构造/门窗过梁/门廊 | 视觉荷载路径成立；机制与视觉规则分开 |
| 5 Facade | Elevation：正面/侧面；开间/门窗/凹凸/焦点 | 节奏/焦点/开口成立；不加装饰 |
| 6 Materials | 区域 → 材料家族 → Primary/Secondary/Accent | 材料服务结构/风格/层次 |
| 7 Color & Shading | palette/明度/Shading 参数；游戏内截图 | 远/中/近截图确认，不以 RGB 数值代替观感 |
| 8 Decoration | 家具/软装/旗帜/灯/花 | 结构/表面已完成；装饰不遮结构问题 |

**正式建造前**必须写出设计表达包（见下）。每完成一个阶段做一次检查；
验证结果、命令数、坐标、截图写进 `experiences/`，不写进 Skill。


## 开工前 Preflight 与防返工门（v0.5，来自 2026-12-19 多次返工复盘）

> 证据/时间线：`../../experiences/2026-12-19-build-process-retrospective.md`；
> 可执行检查表：`../../knowledge/architecture/build-preflight.md`。
> **在写任何建造脚本前必须产出 Preflight Brief；完成建造后按交付前 10 问和截图清单自检。**

### Preflight Brief 必须定下来的 10 项
1. 风格方向与参考（不默认中世纪）；观看距离；周边已有建筑。
2. 尺度：是否放大（细节/色彩过渡建议 2.5–3×）；层高/开间/总高。
3. 体块与**曲线轮廓**：屋顶整条剖面（钟形/凹/凸）用哪些 stairs/slabs/walls/fences/shelves/
   trapdoors；塔/凸窗/山墙/檐口/檐下支撑；四向剪影。**禁止直坡+外侧小斜坡冒充曲线**。
4. 四立面层次：基座线脚/壁柱/腰线/门窗凹进外凸/檐口托架；正、侧、**背面**同等完成度。
5. 窗/门模块：参看 `schematics/windows`；**白混凝土是背景不是材料**；窗要多层（洞内/竖梃/
   薄墙框/窗台/窗楣/花箱）；薄墙用 `shelf`（`[`/`]` 折边）或不透明 `pale/dark oak/spruce`
   `trapdoor`，镂空材质不做薄墙；栅栏/墙做细梃/柱/横档；大窗窗台可用 slab/stairs；
   是否不装玻璃（开敞木格窗需室内框景）；门要内收+门廊雨棚+支撑+照明。
6. 材质与色阶：一面一材质家族；按真实 RGB→Lab 验证相邻 ΔE；固定光向连续场覆盖**木/石/
   砖所有墙面**；腰线/窗框/角柱等附加件不得默认深色原木，必须同场着色或纯几何凸出/细件。
7. 主色/屋顶色/装饰色协调：先定全屋色系，不默认铜绿/亮金/尖顶灯笼；尖饰克制同族。
8. 室内 program：房间/家具/地毯/灯/壁炉/书架/床/凸窗/塔楼/动线；窗后 1–4 格有内容；
   空室内会让开窗成黑洞。
9. 路径与景观：自然石径（碎石/圆石/石头/凝灰岩/苔藓石砖/石砖/土径 + stone_button 小石子 +
   花草），不用 polished_andesite 网格；前后院/藤蔓/花箱/长椅/木柴堆/灯柱；**不覆盖玩家手改**。
10. 做旧与验收：做旧只用同形同明度变体（如深板岩瓦→bricks/polished/cracked + 少量
    moss_carpet），按朝向/檐口/烟囱成片分布；异亮材质（mossy 石砖）禁用；交付前拍四立面+
    3/4+近景+室内+后侧+俯瞰，按 build-preflight C 10 问自检。

### 返工铁律
- 玩家手改优先：修改前先读世界/扫描新增方块，只放空气格或按当前 id 做同形替换；不覆盖。
- 一轮反馈只修表面症状会继续返工：先定位根因（缺设计/缺参考/缺色阶/缺室内/缺背面），
  在对应阶段补齐再施工；整座重做优先于在错误基础上叠补丁。
- 经验/教训写 `experiences/`，可复用规则进 skill/knowledge；本地 commit，未确认不 push。

## 设计表达模板（文字/坐标/ASCII，不要求精美图片）

### 1. Massing Diagram

```
Volumes:
| name | x range | z range | w×d | height | role | operation |
| MAIN | ...     | ...     | ... | ...    | 主   | Addition/... |
Top view (z→):
  [MAIN]  [WING]
  [TOWER][PORCH]
```
检查：主次体块、重叠/连接、高度差、轮廓/视觉重心、屋顶形态。

### 2. Floor Plan

```
z=...  ┌──────────┐
       │ HALL  STAIR│
       │  [ROOM]   │
       └──────────┘
图例：# 墙  . 空间  S 楼梯  D 门  W 窗
```
检查：功能分区、动线、楼梯核、房间尺寸、门窗位置（内部装修后置）。

### 3. Elevation

```
Front (south): 层高线/门窗洞/柱梁/屋顶线
Side  (east):  同上
```
检查：开间节奏、门窗对齐、过梁、1 格凹凸、焦点。

### 4. Section（必要时）

```
高度方向：地面/楼板/墙顶/屋脊/烟囱
```
检查：层高、楼板/梁、屋顶支撑、楼梯净高。

### 5. Proportion Table

```
| element | size | height | ratio | note |
```
检查：人体尺度、层高、开间、屋顶比例、塔/翼的主次。

## 子 Skill 与职责边界

| 子 Skill | 负责 | 不负责 |
|---|---|---|
| `structure/SKILL.md` | Requirements / Massing / Proportion / Spatial / Structure / Facade / Composition / Silhouette | 材料比例、具体 palette、装饰 |
| `material-distribution/SKILL.md` | 结构/立面分区之后：区域 → 材料家族 → Primary/Secondary/Accent；放置逻辑 | 颜色排序、明度/Shading 数学 |
| `color-and-shading/SKILL.md` | 材料之后：Palette/Hue/Value/Saturation、Shading 场与参数 | 建筑整体分区、结构/立面改动 |
| `block-visual/SKILL.md`（横切支撑） | 单方块的几何/贴图/颜色/噪声/状态/空间上下文如何推断视觉效果与候选角色；正查/反查/状态几何/实验规程（知识在 `../../knowledge/block-palette/`） | 体块/整体分区、明暗场参数、装饰摆放 |
| `../../knowledge/architecture/decoration.md` | 装饰/软装/景观 | 结构/材料/颜色基础 |

**重叠裁决**：
- 渐变：material-distribution 定“哪个区域需要渐变”；color-and-shading 定
  “明度场和边界/斑块参数”。
- 材料 vs 颜色：material-distribution 选家族/角色/面积；color-and-shading 选
  具体方块、明度和表面过渡。
- 选具体方块/状态：materials 与 color-and-shading 定“要什么职责和明度”；
  block-visual 定“哪个方块/状态在几何、纹理、邻接上真的能做到”，用正查/反查与状态几何验证。
- 结构 vs 立面：structure 保证支撑/屋顶/过梁；facade 保证节奏/开口/凹凸。
- 任何子 Skill 不得改变管线顺序；前面改了，后面重做。

## Minecraft 机制 vs 视觉设计原则

- `[EXACT]` Minecraft **不模拟大多数方块的结构荷载**：方块可以悬空；
  楼板/屋顶“必须有支撑”是视觉/设计规则，不是游戏物理限制。
- `[EXACT]` 重力方块（沙/砂砾等）会下落；水/岩浆会流动；方块状态
  （楼梯/半砖/门/栅栏/玻璃板连接）是硬机制；光照/生成是硬机制。
- `[HEURISTIC/CONDITIONAL]` 支撑、过梁、门廊自承重、泛水、出檐、
  框架线、1 格凹凸是**视觉设计原则**；按风格/用途使用，不要说成
  “游戏不允许”。
- `[EXACT]` 1 格名义上 ≈ 1m；玩家约 2 格高、1 格宽；这用于人体尺度。

## 常见失败与修复

| 失败 | 原因 | 修复 |
|---|---|---|
| 建筑像一个盒子 | 没做 Massing/体块操作 | 先做 Massing Diagram；用加/减/挤出/退台 |
| 先装饰后结构 | 跳过阶段门 | 回到 Structure/Facade；装饰最后 |
| 强行奇数/固定比例/必定凹凸 | 把经验当硬规则 | 标 HEURISTIC/CONDITIONAL；按风格/尺寸判断 |
| 把“支撑”说成游戏不允许悬空 | 混淆机制与视觉 | 标 EXACT/视觉；悬空是设计问题不是物理限制 |
| 把单次案例比例写成通用 | 过度概括 | 标 TESTED + scope；比例放 knowledge/case-studies |
| 渐变/墙面像随机撒块 | 没有明度场/层内随机 | 用 color-and-shading 的连续场与参数 |
| 材料比例/明度比例混为一谈 | 没区分面积与感知 | 分别检查 material ratio 与 value hierarchy |
| 连续几栋一个样 | 未先定风格/体块方向 | 先定风格/体块/材质；换轮廓/屋顶/材料 |
| 屋顶每层镂空 | 屋面全用 `[type=bottom]`，层间留 0.5 格 | bottom 外圈 + double 内圈，或 top/bottom 交替（见 roofs.md） |
| 花草埋在土里 | 植物与土写在同一层 | 土在 y，植物在 y+1；脚本里分开算 |
| 只按方块名字/默认状态选方块 | 忽略 Block State 与真实几何 | 用 block-visual：查状态几何（如活板门 `open=true` 才是竖薄板）与反查表 |
| 把语料高频用法当方块固有属性 | 把相关性当因果/忽略样本偏差 | 标 OBSERVATION/TESTED + scope；看 `files` 与口径（语料 = 152 个建筑蓝图，`windows/` 小样不计；含环境与地形蓝图） |
| 屋顶直坡或直坡+裙边 | Massing 没定曲线剖面 | 重排整条屋面高度曲线；楼梯+实心/半砖交替，先看四向剪影 |
| 铜绿/尖顶金块+灯笼不搭 | 色系/装饰未先定 | 全屋色系统一（如深板岩瓦）；尖饰从同族取，克制 |
| 深色木板/原木剪断明暗、石墙没明暗 | 附加件未沿用明暗场/漏了石墙 | 所有墙面都套连续色阶场；附加件同场着色或纯几何凸出 |
| 开窗远看一排黑洞 | 室内空/没做 program | 室内家具、地毯、灯火布置到窗后；必要时先确认是否装玻璃 |
| 后墙空白、石径 polished_andesite | 只做正面/按习惯选材 | 四立面同等完成；自然石径 palette；保留玩家手改 |

## 测试与版本

- 用一栋**无装饰建筑**测试本流程：Requirements → Massing → Proportion →
  Spatial → Structure → Facade → Materials → Color & Shading；不做 Decoration。
- 单次测试只标 TESTED；重复验证后再升级/标 VERIFIED。
- 施工/验证/修改记录写 `experiences/`；Skill 只保留规则。
- 修改后检查所有 Skill 之间的相对路径；未经用户确认不 push。

## 参考

- `structure/SKILL.md`
- `material-distribution/SKILL.md`
- `color-and-shading/SKILL.md`
- `block-visual/SKILL.md`（方块视觉判断：状态几何/贴图/角色推断/正查反查/实验）
- `../../knowledge/architecture/`（proportions / roofs / decoration / shape-driven / component-anatomy / **build-preflight**）
- `../../experiences/2026-12-19-build-process-retrospective.md`（返工时间线与流程复盘）
- `../../knowledge/block-palette/`（入口 `README.md`：block-roles / block-geometry / role-index / color-theory / gradients / case-studies / fundamentals / analysis / experiments）
- `../../knowledge/game-mechanics/commands.md`
- 来源转写稿：`../../../youtube_transcripts/`（Snarple / AdieCraft / Zach Nagel）
