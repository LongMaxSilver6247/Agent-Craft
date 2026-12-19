<!-- [已合并 — 2026-12-19] 本文件已并入 skills/minecraft-building/block-visual/SKILL.md（含修正后的相对路径与来源说明）。请勿在此更新；原文保留仅供对照。 -->
---
name: block-visual-intelligence
description: 分析 Minecraft 方块及其组合的几何、贴图、色彩、纹理噪声、状态和空间关系，推断视觉效果与建筑角色，并通过单变量实验验证。用于方块选择、局部组件设计、建筑立面分析和视觉知识积累。
---

# Block Visual Intelligence

## 使命

帮助 Agent 理解 Minecraft 方块的视觉语言，而不是记忆“某方块只能做某部件”的固定配方。

核心推理链：

1. **Observe**：确认游戏版本、方块 ID、Block State、观察角度和环境条件。
2. **Measure**：读取模型几何、贴图属性、状态映射和蓝图语料。
3. **Interpret**：分析方块自身属性及其空间上下文。
4. **Predict**：提出它可能产生的视觉效果和候选建筑角色。
5. **Test**：通过游戏内截图或单变量对照实验验证。
6. **Record**：把结论、证据、适用范围和置信度写入 Knowledge。

## 必须遵守的原则

- 不根据方块名称直接推断建筑角色。
- 不把蓝图中的高频用法当成方块的固有属性；语料反映的是作者习惯和样本偏差。
- 不把相关性写成因果关系。
- 不把贴图统计值直接等同于游戏内最终观感。
- 不忽略 Block State。相同方块 ID 在不同状态下可能有不同几何、方向、连接方式和视觉角色。
- 不把几何模型、碰撞箱和渲染结果混为一谈；如数据来源只提供模型顶点，应明确称为模型几何。
- 不将任何单一指标（例如 run、edge、明度或饱和度）单独作为审美判断。
- 对经验规则标注条件、范围和验证状态。
- 未经游戏内验证的推断必须标记为 `UNTESTED`。

## 任务路由

| 任务 | 必读文件 |
|---|---|
| 分析单个方块 | `fundamentals/visual-properties.md`、`fundamentals/geometry.md`、`fundamentals/block-states.md` |
| 分析贴图与材质 | `fundamentals/texture.md`、`fundamentals/color.md`、`fundamentals/visual-noise.md` |
| 推断方块角色 | `analysis/block-role-inference.md`、`analysis/spatial-context.md` |
| 分析建筑局部组件 | `analysis/visual-hierarchy.md`、`knowledge/component-examples/README.md` |
| 判断远近观感 | `analysis/distance-perception.md` |
| 设计对照实验 | `experiments/experimental-method.md`、`experiments/block-comparison.md` |
| 确认结论 | `experiments/in-game-validation.md` |
| 查找已知方块 | `knowledge/block-catalog.md`、`knowledge/block-role-index.md` |
| 比较材料族 | `knowledge/material-families.md` |

## 标准分析流程

### A. 建立对象身份

记录：
- Minecraft 版本与资源版本；
- 方块 ID；
- 完整 Block State；
- 模型/贴图来源；
- 是否使用资源包、光影或自定义渲染；
- 分析对象是单块、连续表面、局部组件还是完整建筑。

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

角色必须写成“在某条件下可承担某作用”，而不是绝对分类。
例如：
- `open=true` 的活板门可作为薄型竖向表面；
- 当它嵌入墙面开口并与窗框相邻时，可能承担格栅、窗扇或遮挡层；
- 当它水平放置时，可能承担薄台面、窗台或檐下饰面。

### E. 验证并记录

每个结论必须包含：
- `rule_type`：`EXACT` / `CONDITIONAL` / `HEURISTIC` / `OBSERVATION`
- `verification`：`UNTESTED` / `TESTED` / `VERIFIED`
- `scope`：版本、风格、尺寸、观察距离或其他适用条件
- `evidence`：资产文件、语料统计、截图、蓝图或实验编号
- `confidence`：`LOW` / `MEDIUM` / `HIGH`

`VERIFIED` 只代表在明确记录的条件下经过验证，不代表普遍适用。

## 输出模板

```yaml
block_id: minecraft:block_id
minecraft_version: "待填写"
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

## 写入知识库的规则

- 基础概念写入 `fundamentals/`。
- 通用推断方法写入 `analysis/`。
- 单个方块的稳定结论写入 `knowledge/block-catalog.md` 或独立词条。
- 组件案例写入 `knowledge/component-examples/`。
- 实验过程写入 `evidence/experiments/`，结论摘要再回写 Knowledge。
- 原始统计数据写入 `data/`，保留脚本版本和生成日期。
- 不覆盖旧实验；新结果应新增版本或注明修订原因。
