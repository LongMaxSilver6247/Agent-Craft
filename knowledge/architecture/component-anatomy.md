# Component Anatomy：建筑组件拆解（Level 2）

> 来源：新增视觉知识框架里的 component-examples（原在 knowledge/block_visual_intelligence/），整理时移到 architecture/
> 与屋顶、装饰、读蓝图等组件知识放在一起。
> 相关：`roofs.md`（屋面/檐口）、`decoration.md`（外部装饰）、
> `how-blueprints-are-built.md`（组件怎么用方块状态拼）、`reading-other-builds.md`（逆向读蓝图）、
> `../block-palette/README.md`（单方块视觉语义层）。

## 目的

记录窗户、门、屋檐、栏杆、柱梁等组件的构成关系，让 Agent 学会拆解和迁移，而不是照抄配方。
这套方法处在三层知识体系的中间层：下层是单方块视觉语义（`../block-palette/`），上层是完整建筑设计（`../../../skills/minecraft-building/`）。

## 每个组件至少记录

- 组件类型与风格；
- 蓝图/视频来源；
- Minecraft 版本；
- 尺寸；
- 方块 ID 和完整状态；
- 方块在组件中的位置；
- 每个方块的视觉职责；
- 几何关系：齐平、凸出、凹入、嵌入、悬挑；
- 近、中、远距离观感；
- 可替换变量；
- 反事实实验：删去/替换某一部分会怎样；
- 验证状态（`rule_type` / `verification` / `scope` / `evidence`，定义见 `../../skills/minecraft-building/block-visual/SKILL.md`）。

## 推荐目录（长期）

```text
windows/
doors/
roofs/
eaves/
pillars-and-beams/
railings/
arches/
balconies/
```

目前这些组件结论分散在 `roofs.md`、`decoration.md`、`how-blueprints-are-built.md` 与
`blueprint-catalog.md` 的观察里；单个组件案例足够多时再拆独立文件。

## 组件分析示例：窗户

不要只记录"石砖 + 深色橡木楼梯 + 玻璃板"。应拆解为：

1. **墙体开口**：定义窗洞；
2. **外框**：强调边界；
3. **玻璃**：提供通透感；
4. **窗台**：形成水平支撑线和阴影；
5. **顶部收口**：完成上边界；
6. **遮阳/百叶**：增加第二层深度；
7. **周围墙面**：提供对照背景。

对每一部分说明方块为什么放在那里，以及替换后预期发生什么变化（例如把窗台上的楼梯换成半砖、把竖直活板门百叶换成水平活板门，分别会改变厚度/阴影/远距离可读性）。

## 模板

`../block-palette/templates/component-entry-template.md`
