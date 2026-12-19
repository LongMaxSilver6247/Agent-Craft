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


## 窗户案例拆解：栅栏 / 墙 / 活板门的职责（`schematics/windows`，2026-12-19）

> 注意：这些投影里的 **白色混凝土是背景墙**，只负责把窗饰衬托出来，不是窗子材料。
> 状态：`[TESTED]`（逐块解析 9 个 litematic）。迁移时按墙体材质替换背景。

| 方块 | 方块状态 | 在窗里的职责 | 案例（坐标以投影为准） |
|---|---|---|---|
| `oak_fence` / `spruce_fence` | 竖直连接 | **细竖梃/mullion**，4/16 宽把窗洞分成两扇；与 `stone_brick_wall`(8/16) 交替成“粗-细-粗”的窗套柱身，产生收分线脚 | Simple Window 1 外侧列 `W(y1) - F(y2) - W(y3)`；Simple Window 2 两侧三条竖栅做格架 |
| `spruce_fence_gate` | 关闭 | 窗顶**中间横档/小格栅**（tracery），两侧接 fence 横梁，下面挂灯/装饰 | Thin Window 顶部 y5: `F G F`，上面再压 3 块活板门薄檐 |
| `*_wall`（stone_brick_wall / 深板岩 wall） | up/连接 | 石质**小柱/窗棂**，比 fence 粗（8/16）；哥特窗做侧柱/中梃，顶端用楼梯收尖拱 | Simple Window 1 两侧；Gothic Window 两侧 polished_deepslate_wall + deepslate_tile_wall 叠柱 |
| `trapdoor` | `open=true` 竖直 | **薄墙板/窗扉皆可，但投影里主要是薄墙**：3/16 厚用来勾勒曲线、做外凸窗框竖边/收边；Simple Window1/2 在洞内侧成对镜像（玩家纠正：不是当窗扇用），Modern Thin Window2 整排上下两段更像竖薄墙/百叶。**只有苍白橡木/深色橡木/云杉木活板门是不透明实心**；其它材质有镂空，做薄墙只用前三种。 | Simple window1 z=1 层 x1/x2 y1-2；Modern Thin Window2 z=0 y1/y3 |
| `*_shelf`（展示架） | `facing=east/west` | **折边薄墙**：截面像 `[`（左靠墙）或 `]`（右靠墙），3/16 薄片带小折边；用于外凸窗框的垂直边、圆角/阶梯转角、薄搁板/花箱。玩家在童话木屋前窗用它做外凸弧框、配合 hanging_sign 竖条与楼梯收口。 | 童话木屋 N 面上下窗（2026-12-19 玩家手改） |
| `trapdoor` | `open=false, half=top/bottom` | **水平薄板**（比半砖薄）：窗台挑边、薄檐盖板、花槽/花架托板；实际用材同样选不透明三种（pale/dark oak/spruce） | Simple Window1 上下角 `half=top/bottom`；Thin Window y6 三连薄檐；Simple Window3 y1 三连花槽托板 |
| `stairs` | 朝墙/朝外 | 窗楣/窗台的**斜面收口**（小pediment），和 trapdoor 薄板叠出厚度 | Simple Window1 y0/y4；Simple Window2 y5 山形；Gothic Window 尖拱 |

结论：fence/wall 解决“**细竖向分格 + 粗细对比**”，trapdoor 解决“**厚度很薄的板件（窗扇/百叶/窗台/薄檐/花槽）**”，
stairs/slab 解决“**斜面收口**”。不能只把它们当装饰随手塞在窗边一格。


### 纠正（玩家反馈，2026-12-19）

玩家指出投影里的活板门**不是窗扉，而是做薄墙勾勒曲线**；展示架也可当薄墙（形状像 `[`/`]`），
常用于窗户外凸框的垂直边；因为小窗用完整方块做框太大，才用 3/16 薄片。材质上只有
**pale_oak_trapdoor / dark_oak_trapdoor / spruce_trapdoor** 没有透明/镂空部分，做薄片只用这三种。
大窗户的窗台用台阶/半砖即可，不必强行用活板门薄片。
