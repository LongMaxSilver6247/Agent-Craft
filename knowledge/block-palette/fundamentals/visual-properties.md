# Visual Properties：视觉属性总览

> 本目录是方块视觉知识的**方法层**（属性怎么读、怎么推、怎么验）；
> 本项目已测出的具体结论在 `../block-roles.md`、`../block-geometry.md`、
> `../role-index.md` 与 `../../analysis/*.tsv`。

## 分析层次

方块视觉分析至少区分四个层次：

1. **Asset-level（资产层）**：模型、贴图、Block State 映射等静态资源。
2. **Block-level（单块层）**：单个方块在特定状态下的形状、颜色和纹理。
3. **Assembly-level（组合层）**：多个方块邻接、叠放、嵌套后形成的边界、节奏和深度。
4. **Scene-level（场景层）**：建筑整体在光照、距离、视角和环境中的最终观感。

不能从资产层数据直接跳到场景层审美结论。

## 四类证据体系

| 证据 | 数据来源 | 主要回答的问题 |
|---|---|---|
| Geometry 几何 | `assets/minecraft/models/block/*.json`、`blockstates/*.json`（沿 blockstate → model 父链 → 贴图解析，工具 `tools/block_assets.py`、`tools/block_geometry.py`） | 方块的实际渲染几何是什么？ |
| Texture 贴图 | `assets/minecraft/textures/block/*.png`（工具 `tools/block_visuals.py`） | 贴图的颜色、纹理和像素分布是什么？ |
| Corpus 语料 | 蓝图 `.litematic` 里的实际摆放（工具 `tools/block_roles.py`、`tools/block_catalog.py`、`tools/role_index.py`） | 作者们通常把它放在什么状态、位置、邻接里？ |
| In-game Test 实测 | 游戏内建造与截图（`D:\AgentCraft\screenshots/`、`experiences/`） | 真实渲染下组合起来是什么效果？ |

- 四类证据不必对每条结论都齐全，但必须写明缺哪类。
- **几何证据是渲染模型，不等于碰撞箱/选取形状**；当前解析器已处理 blockstate 的 `x/y` 旋转和模型父链，**未处理**元素自身的 `rotation`、方块实体动态模型及部分特殊状态，因此几何结论不能一律标 EXACT。
- 贴图数据描述原始纹理，不等于游戏内最终显示颜色。
- 语料统计只说明"在这批样本里常见"，是相关性，不是因果，也不是"唯一正确用法"。
- 四类证据冲突时，以目标版本的游戏内观察为准。

## 属性分类

| 属性 | 关键问题 | 主要证据 |
|---|---|---|
| Geometry | 占据空间的形状、厚度和轮廓是什么？ | block model、state、游戏截图 |
| Texture | 表面图案的尺度、方向和重复性如何？ | texture PNG、截图 |
| Color | 主色、明度、色相、饱和度和对比如何？ | 贴图统计、场景采样 |
| Transparency | 能否看穿？遮挡多少？ | 材质定义、游戏实测 |
| Directionality | 纹理或几何是否有方向？ | 模型、贴图、状态 |
| Noise | 单块、重复表面、整体组合是否产生杂乱感？ | 统计指标与场景截图 |
| Context | 周围方块如何改变它的视觉角色？ | 蓝图邻接、游戏实测 |
| Perception | 远近、视角、光照如何改变可见性？ | 多距离、多角度截图 |

## Transparency：透明与透光

透明度应独立记录，不与普通颜色/纹理混为一谈。

- 典型方块：玻璃、玻璃板、铁栏杆、树叶、藤蔓、栅栏、水。
- 需要区分：完全不透明 / 部分透明 / 透明但存在边框 / 半透明或特殊渲染 / 有视觉通透性但仍有实体结构。
- 视觉作用：建立透明边界、保持空间通透、形成内外联系、降低墙体视觉重量、构成窗户和隔断。
- 不能只靠贴图平均颜色判断透明度；本项目的贴图统计对透明方块只统计不透明像素（见 `texture.md`），所以 L/edge 等值会偏。

## Rendering：实际渲染表现

最终观感还受渲染条件影响：光照、阴影、环境遮蔽、面片剔除、透明渲染、贴图动画、生物群系颜色（草/树叶/藤蔓）、特殊颜色覆盖、mipmap 与远距离采样。

- 例如树叶、草、藤蔓的最终颜色受生物群系染色影响，贴图原色不等于世界里的颜色。
- 所有游戏内测试都要记录版本与渲染设置（资源包、光影、时间/天气），不同环境的结果不能直接比较。

## 证据强度

- 资产解析可支持模型结构、贴图像素和状态映射等客观陈述。
- 蓝图统计可支持"在该样本集中常见"的描述，不能证明最佳用法或因果。
- 游戏截图可支持特定渲染条件下的视觉观察。
- 单变量实验可支持特定条件下的影响判断。
- 审美判断应明确标记为主观评价，不能伪装成测量事实。

## 标签与验证状态

每条结论都要带证据来源与可靠性标记，写法见 `../../../skills/minecraft-building/block-visual/SKILL.md`：

- `rule_type`：`EXACT`（机制/资产直接确定）/ `CONDITIONAL`（限条件）/ `HEURISTIC`（经验）/ `OBSERVATION`（观察到但未做对照）。
- `verification`：`UNTESTED` / `TESTED` / `VERIFIED`。
- 另记 `scope`（风格/尺寸/距离等）与 `evidence`（工具、数据表、截图、experiences 日期）。
- 旧文件里的 `[TESTED]` 是 `verification: TESTED` 的简写，`[EXACT]`/`[HEURISTIC]` 是 `rule_type`；含义相同。
