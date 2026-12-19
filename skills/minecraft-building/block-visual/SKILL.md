---
name: minecraft-building-block-visual
description: 分析 Minecraft 方块及其组合的几何、贴图、色彩、纹理噪声、状态和空间关系，推断视觉效果与建筑角色，并通过单变量实验验证；用于方块选择、局部组件设计、建筑立面分析和视觉知识积累。
---

# Block Visual Intelligence（方块视觉判断）

> 状态：v1.0（2026-12-19 整理，由新增的 block_visual_intelligence 框架并入，修正路径与数据来源）。
> 这是 `minecraft-building` 的子 Skill，服务于管线中的 **Facade / Materials / Color & Shading**
> 阶段：当你需要判断"某个方块的某个状态在这个位置会产生什么视觉效果"时读它。
> 领域知识与实测数据在 `../../../knowledge/block-palette/`（入口 `README.md`）；
> 组件层方法在 `../../../knowledge/architecture/component-anatomy.md`；
> 不负责体块/结构/整体分区（见 `../structure/SKILL.md`）和明暗场参数（见 `../color-and-shading/SKILL.md`）。

## 使命

帮助 Agent 理解 Minecraft 方块的视觉语言，而不是记忆"某方块只能做某部件"的固定配方。

核心推理链：

1. **Observe**：确认游戏版本、方块 ID、Block State、观察角度和环境条件。
2. **Measure**：读取模型几何、贴图属性、状态映射和蓝图语料。
3. **Interpret**：分析方块自身属性及其空间上下文。
4. **Predict**：提出它可能产生的视觉效果和候选建筑角色。
5. **Test**：通过游戏内截图或单变量对照实验验证。
6. **Record**：把结论、证据、适用范围和置信度写入 Knowledge。

## 必须遵守的原则

- 不根据方块名称直接推断建筑角色（"polished" 不一定平，活板门最像墙的是 `open=true`）。
- 不把蓝图中的高频用法当成方块的固有属性；语料反映作者习惯和样本偏差。
- 不把相关性写成因果关系（"上方有实体 73%" ≠ "需要上方支撑"）。
- 不把贴图统计值直接等同于游戏内最终观感（见木材族贴图 L vs 场内 L\*）。
- 不忽略 Block State：相同 ID 在不同状态下可能有不同几何、方向、连接方式和视觉角色。
- 不把几何模型、碰撞箱和渲染结果混为一谈；只有模型顶点数据时明确称为模型几何。
- 不将任何单一指标（run、edge、明度、饱和度）单独当作审美判断。
- 对经验规则标注条件、范围和验证状态；未经游戏内验证的推断标 `UNTESTED`。
- 单次实验只能标 `TESTED`，不写成普遍规律；失败实验也要记。

## 任务路由（路径相对本文件：`../../../knowledge/block-palette/`）

| 任务 | 必读文件 |
|---|---|
| 分析单个方块 | `fundamentals/visual-properties.md`、`fundamentals/geometry.md`、`fundamentals/block-states.md` |
| 分析贴图与材质 | `fundamentals/texture.md`（含本项目指标口径）、`fundamentals/color.md`、`fundamentals/visual-noise.md` |
| 推断方块角色 | `analysis/block-role-inference.md`、`analysis/spatial-context.md` |
| 分析建筑局部组件 | `analysis/visual-hierarchy.md`、`../architecture/component-anatomy.md`（同基路径） |
| 判断远近观感 | `analysis/distance-perception.md` |
| 设计对照实验 | `experiments/experimental-method.md`、`experiments/block-comparison.md` |
| 确认结论 | `experiments/in-game-validation.md` |
| 查找已知方块（正查） | `block-roles.md`、`block-geometry.md`；工具 `tools/block_roles.py`、`tools/block_geometry.py` |
| 反查候选方块 | `role-index.md`；工具 `tools/role_index.py` |
| 语料统计口径与范围 | `analysis/corpus-evidence.md` |
| 材料族比较 | `block-roles.md`（木材族/石类）、`fundamentals/color.md`、`role-index.md` |
| 写新词条/组件/实验记录 | `templates/` |

## 标准分析流程

### A. 建立对象身份

记录：Minecraft 版本与资源版本；方块 ID；完整 Block State；模型/贴图来源；是否使用资源包、光影或自定义渲染；分析对象是单块、连续表面、局部组件还是完整建筑。

### B. 分析基础属性

至少检查：
- 几何：外接尺寸、厚度、分段结构、方向性；
- 状态：朝向、开合、上下半部、连接状态；
- 贴图：主色、明度、饱和度、纹理尺度、边缘密度、方向性；
- 透明与透光：透明度、遮挡、视觉穿透；
- 环境：光照、阴影、周围材料、观察距离。

### C. 从属性推断视觉效果

分别描述，不要跳步：
- 几何属性会产生什么轮廓、凸出、凹陷、遮挡或阴影？
- 贴图会产生什么表面质感和重复节奏？
- 色彩会产生什么明暗、冷暖、对比或融合关系？
- 与邻居组合后，边界、连续性和空间层次如何变化？

### D. 提出候选角色

角色必须写成"在某条件下可承担某作用"，而不是绝对分类。按 `analysis/block-role-inference.md` 的三维标签给：构造角色 + 组件角色 + 视觉效果。例如：

- `open=true` 的活板门可作为薄型竖向表面；
- 当它嵌入墙面开口并与窗框相邻时，可能承担格栅、窗扇或遮挡层；
- 当它水平放置（`open=false`）时，可能承担薄台面、窗台或檐下饰面。

### E. 验证并记录

每个结论必须包含：

- `rule_type`：`EXACT` / `CONDITIONAL` / `HEURISTIC` / `OBSERVATION`
- `verification`：`UNTESTED` / `TESTED` / `VERIFIED`
- `scope`：版本、风格、尺寸、观察距离或其他适用条件
- `evidence`：资产文件、语料统计、截图、蓝图或实验编号
- `confidence`：`LOW` / `MEDIUM` / `HIGH`

`VERIFIED` 只代表在明确记录的条件下经过验证，不代表普遍适用。
（旧文件里的 `[TESTED]` 是 `verification: TESTED` 的简写，`[EXACT]`/`[HEURISTIC]` 是 `rule_type`，含义一致。）

## 输出模板

```yaml
block_id: minecraft:block_id
minecraft_version: "26.3"
block_state: "完整状态"
rule_type: CONDITIONAL
verification: UNTESTED
scope: "适用范围"
evidence:
  - "来源或实验编号"
confidence: MEDIUM
```

随后用自然语言依次输出：
1. 几何与状态
2. 贴图与色彩
3. 单块视觉效果
4. 邻接与空间关系
5. 候选建筑角色
6. 可能的失败场景
7. 尚待验证的问题

完整词条模板见 `../../../knowledge/block-palette/templates/block-entry-template.md`。

## 写入知识库的规则

- 基础概念写入 `knowledge/block-palette/fundamentals/`；
- 通用推断方法写入 `knowledge/block-palette/analysis/`；
- 单个方块的稳定结论写入 `knowledge/block-palette/block-roles.md`（正向）或 `block-geometry.md`（状态几何）；反查规则写 `role-index.md`；
- 组件案例写入 `knowledge/architecture/component-anatomy.md`（或对应的 roofs/decoration 文件）；
- 实验过程与失败先写 `experiences/2026/`，结论摘要再回写 Knowledge；
- 原始统计数据写入仓库根 `analysis/`（TSV），生成脚本在 `tools/`，并注明脚本版本与生成日期/口径；
- 截图在 `D:\AgentCraft\screenshots/<日期-主题>/`（仓库外），在 experiences 中登记；
- 不覆盖旧实验；新结果应新增版本或注明修订原因，并更新 `CHANGELOG.md`；
- 统计口径（现为 152 个建筑蓝图、排除 `windows/` 小样、含 `环境与地形` 5 个蓝图）随结论一起写清，不把未重算的数据说成全量；读总数先看 `files`。

## 与兄弟 Skill 的衔接

- `../material-distribution/SKILL.md`：选材料家族/区域时，用本 Skill 的正查/反查确定候选方块，用 `fundamentals/` 判断纹理与几何是否合适。
- `../color-and-shading/SKILL.md`：排明度与 Shading 时，用 `fundamentals/color.md` 区分贴图色与场景色，用 `analysis/distance-perception.md` 校验远距离可读性。
- `../structure/SKILL.md`：立面/屋顶构造选用楼梯、半砖、活板门等状态时，查 `block-geometry.md` 与 `analysis/spatial-context.md`。
