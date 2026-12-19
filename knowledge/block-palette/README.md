# 方块视觉知识（Block Visual Knowledge）

> 这是 Minecraft 方块视觉知识的**唯一入口**（2026-12-19 整理）。
> 目标不是记"某栋建筑用了什么方块"，而是建立
> **方块属性 → 空间关系 → 视觉效果 → 候选建筑角色 → 游戏内验证** 的推理链，
> 见到一个新方块时能推断它除了名字之外还能干什么。

## 目录结构

```text
knowledge/block-palette/
├── README.md              ← 本文件：入口、路由、数据来源、工具
├── block-roles.md         正向词条与实测数据（活板门/栅栏/玻璃板/半砖/楼梯/墙/地毯/门 + 木材族 + 石类）
├── block-geometry.md      状态级实测几何（活板门 6 种状态、常见部件尺寸、读尺寸捷径）
├── role-index.md          反查表：从"我要的效果"查候选方块（规则 + 查询示例 + 已知偏差）
├── color-theory.md        调色板设计理论、色系、HEX 参考、Snarple 笔记
├── gradients.md           墙面 Shading / 渐变的通用方法
├── case-studies.md        调色板与墙面案例数据（TESTED，非通用规则）
├── research-plan.md       五阶段研究计划 + 当前进度 + 最终学习目标
├── fundamentals/          基础属性（方法层）
│   ├── visual-properties.md  分析层次、四类证据、透明、渲染
│   ├── geometry.md           几何怎么读、常见几何类别与候选作用
│   ├── texture.md            纹理类型、指标、**本项目工具指标口径**
│   ├── color.md              颜色维度、贴图色 vs 场景色、ΔE 注意
│   ├── visual-noise.md       贴图/颜色/空间/结构四层噪声
│   └── block-states.md       方块状态与等价类
├── analysis/              分析与推断
│   ├── block-role-inference.md  统一角色体系（构造/组件/视觉效果）+ 推断矩阵
│   ├── spatial-context.md       空间上下文、高度带、关系词汇
│   ├── visual-hierarchy.md      视觉层级、组件职责
│   ├── distance-perception.md   距离与可读性（含木材族 45 格实测）
│   └── corpus-evidence.md       蓝图语料统计方法、语料范围与已知偏差
├── experiments/           实验规程
│   ├── experimental-method.md   单变量原则、前后记录
│   ├── block-comparison.md      推荐对照组、窗台实验示例
│   └── in-game-validation.md    游戏内验证最低集、UNTESTED/TESTED/VERIFIED
└── templates/             新条目模板
    ├── block-entry-template.md
    ├── component-entry-template.md
    └── experiment-template.md
```

## 三层知识体系与边界

| 层 | 内容 | 在哪里 |
|---|---|---|
| Level 1 Block Visual Semantics | 单方块的几何/贴图/颜色/噪声/状态/候选角色 | **本目录**；可执行流程在 `../../skills/minecraft-building/block-visual/SKILL.md` |
| Level 2 Component Visual Knowledge | 窗、门、檐口、柱梁等组件的方块职责与几何关系 | `../architecture/component-anatomy.md`、`../architecture/roofs.md`、`../architecture/decoration.md`、`../architecture/how-blueprints-are-built.md` |
| Level 3 Architectural Design Knowledge | 体块、比例、构图、立面、材料分布、色彩与 Shading | `../../skills/minecraft-building/`（总流程 + structure / material-distribution / color-and-shading）、`../architecture/proportions.md` 等 |

**边界**：本目录讲"方块怎么看、怎么用、为什么"；`color-theory.md` / `gradients.md` / `case-studies.md` 讲配色与明暗场的设计应用（Skill `color-and-shading` 引用它们）。两者有交叉时：测量、单位、方块属性以 `fundamentals/` 为准；设计参数以 Skill 为准，不互相复制数字。

## 任务路由

| 任务 | 先读 |
|---|---|
| 分析单个方块 | `fundamentals/visual-properties.md`、`fundamentals/geometry.md`、`fundamentals/block-states.md` |
| 分析贴图与材质 | `fundamentals/texture.md`、`fundamentals/color.md`、`fundamentals/visual-noise.md` |
| 推断方块角色 | `analysis/block-role-inference.md`、`analysis/spatial-context.md` |
| 分析建筑局部组件 | `analysis/visual-hierarchy.md`、`../architecture/component-anatomy.md` |
| 判断远近观感 | `analysis/distance-perception.md` |
| 设计对照实验 | `experiments/experimental-method.md`、`experiments/block-comparison.md` |
| 确认结论 | `experiments/in-game-validation.md` |
| 查某方块能干什么 | `block-roles.md` → `block-geometry.md`；工具 `tools/block_roles.py --block` |
| 我要某效果，能用哪些方块 | `role-index.md`；工具 `tools/role_index.py --role ...` |
| 查某方块每个状态的几何盒 | `block-geometry.md`；工具 `tools/block_geometry.py --block <name>` |
| 比较材料族 | `block-roles.md` 木材族/石类、`role-index.md` 分类规则、`fundamentals/color.md` |
| 写新词条/组件/实验记录 | `templates/` |
| 配色、渐变、墙面 Shading | `color-theory.md`、`gradients.md`、`case-studies.md` + `../../skills/minecraft-building/color-and-shading/SKILL.md` |

## 数据来源与证据（2026-12-19 校对）

新增框架把本仓库的统计标为"USER-PROVIDED / 用户已有总结 / 未重新计算"——
**这与事实不符，已更正**：以下数据是本仓库的工具从原始资产/蓝图/游戏内截图测得并留档的，
不是外部提供的二手摘要。

| 证据 | 来源 | 位置 |
|---|---|---|
| 资产 | 玩家从游戏解压的 Minecraft 26.3 原版资产（1288 blockstates、2883 模型、1300 张方块贴图） | `D:\AgentCraft\assets\minecraft` |
| 语料 | `.litematic` 蓝图。**统计覆盖全部 152 个建筑蓝图**（2026-12-19 重算；`windows/` 9 个窗户小样除外），其中含 `环境与地形` 5 个树包/地形底座 | 见 `analysis/corpus-evidence.md` |
| 游戏内实测 | 本服截图（Minecraft 26.3，原版材质，默认渲染，无光影） | `D:\AgentCraft\screenshots/`（仓库外，不随 git 提交）；实验日志 `../../experiences/2026/` |
| 机器可读数据 | `analysis/block_catalog.tsv`（1073 种方块：用量/文件数/形状/L/sat/run/edge/高度带/rgb/色系）、`analysis/block_geometry.tsv`（1288 个方块的每状态几何）、`analysis/role_index.md` | 仓库根 `analysis/` |
| 实验日志 | 每次建造/实验的原因、问题、修复、结果 | `../../experiences/2026/` |

> 截图路径在文档里写作 `screenshots/2026-...`；它相对工作区根目录 `D:\AgentCraft`，不是仓库内目录。

### 当前数据快照

- 1288 个方块/状态记录，2883 个模型，1300 张方块贴图；1073 种方块出现在语料中。
- 526 种始终为完整 1×1×1；762 种非完整，其中 558 种在不同状态下几何不同。
- 非完整形状分布（工具分类，不是官方分类）：composite 440、thin 163、slab 101、post 46、partial 12。
- 语料快照：152 个建筑蓝图（2026-12-19 重算，`windows/` 小样除外）。语料总量 2,576,551 块摆放；总量前列被地形类方块（水、泥土、沙、珊瑚块等）占据，读总数先看文件数。以上数字的详细口径见 `block-geometry.md`、`fundamentals/texture.md`、`analysis/corpus-evidence.md`。

## 工具

| 工具 | 功能 | 输出 |
|---|---|---|
| `tools/block_catalog.py` | 递归扫描蓝图，统计方块使用量/文件数/高度带，并关联形状与贴图 | `analysis/block_catalog.tsv` |
| `tools/block_assets.py` | 沿 `blockstates → models → textures` 解析真实几何与贴图（不靠文件名猜） | 模块 |
| `tools/block_visuals.py` | 贴图 `L/sd/sat/edge/run/opaque` | 终端 / 模块 |
| `tools/block_roles.py` | 单方块的状态、邻接、竖横/开合比例、高度带 | 终端（`--by` / `--cross`） |
| `tools/block_geometry.py` | 每个状态的真实几何盒（顶点、components） | `analysis/block_geometry.tsv`；`--block` 查单个 |
| `tools/role_index.py` | 按形状/纹理/明度/色系/高度带反查候选方块 | `analysis/role_index.md`；`--role ... --texture ...` |
| `tools/block_swatch_sheet.py` | 按 `block_catalog.tsv` 的 rgb 值排序，把所有方块真实贴图拼成色卡总览图（`--sort hue/rgb/value`） | `analysis/block_swatch_sheet.png` + `analysis/block_swatch_index.tsv` |
| `tools/litematic_states.py` | 保留方块状态的 `.litematic` 解析 | 模块 |
| `tools/analyze_litematic.py` / `structure_litematic.py` | 蓝图总览 / 分层结构 | 终端 |

重算语料统计（脚本已递归子目录，`windows` 默认跳过）：

```bash
python tools/block_catalog.py "D:/Modrinth App/profiles/Olivia/schematics" --tsv analysis/block_catalog.tsv
python tools/block_geometry.py --catalog analysis/block_geometry.tsv
python tools/role_index.py --write-md analysis/role_index.md
```

## 写作约定

- 新结论写清 `rule_type`（EXACT / CONDITIONAL / HEURISTIC / OBSERVATION）与 `verification`（UNTESTED / TESTED / VERIFIED）+ `scope` + `evidence`；单次实验只标 TESTED，不写成普遍规律。
- 语料是相关性，不是因果；贴图数值不是游戏内观感；几何模型不等于碰撞箱。
- 原始数据/新工具留在 `analysis/` 与 `tools/`；实验与截图先在 `experiences/` 与本目录留档，稳定后再进 `block-roles.md` / `role-index.md`。
- 不覆盖旧实验；新结果新增或注明修订原因（同步更新 `CHANGELOG.md`）。

## 整理记录

- 2026-12-19：合并新增的 `knowledge/block_visual_intelligence/` 框架与 `block-visual.md` 单体文档进本目录；修正来源声明、ΔE 未测项与若干口径；流程性内容移到 `skills/minecraft-building/block-visual/SKILL.md`。随后按玩家指示删除重复副本，并用全部 152 个蓝图重算语料统计（`block-roles.md`、`role-index.md`、`analysis/`）。详见仓库 `CHANGELOG.md`。
