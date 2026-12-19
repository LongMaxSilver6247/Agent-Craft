---
name: minecraft-building-material-distribution
description: After structure and facade zoning, assign material families, zones and Primary/Secondary/Accent roles so similar blocks read as structure and hierarchy; not color ordering or shading.
---

# Material Distribution

> 状态：v0.2（2026-12-12 重构）。**Color Palette ≠ Color Distribution。**
> 负责管线中的 **Materials** 阶段：在结构/立面分区之后，决定材料家族、
> 区域、Primary/Secondary/Accent、面积分配和放置逻辑。
> 不负责颜色排序/明度/Shading（见 `../color-and-shading/SKILL.md`），
> 不负责结构/立面改动（见 `../structure/SKILL.md`）。
> 总流程/标签约定见 `../SKILL.md`；具体案例比例见
> `../../../knowledge/block-palette/case-studies.md`；
> 验证记录/坐标/命令数/施工日志在 `experiences/`。

## 0. 输入 / 输出

- 输入：Structure/Facade 的 zone map、风格/requirements、可用方块套装、
  观看距离、玩家偏好。
- 输出：每个 zone → 材料家族 → Primary/Secondary/Accent → 方块清单 →
  面积/权重 → 放置规则。**不在这里做颜色排序或明度场**。

## 1. 职责边界（避免重叠）

| 层 | 负责 | 不负责 |
|---|---|---|
| structure | 体块/比例/平面/结构/立面分区 | 材料比例/palette |
| **material-distribution（本 Skill）** | 区域 → 家族 → 角色 → 面积/放置；纹理放在哪里 | 颜色排序、Hue/Value/Saturation、Shading 参数 |
| color-and-shading | 具体 palette、明度/饱和度/Shading 场与参数 | 建筑整体分区、结构/立面改动 |
| decoration | 家具/软装/旗帜/灯/花 | 结构/表面基础 |

**渐变裁决**：本 Skill 只决定“哪个区域需要渐变、主色/辅助/点缀的意图”；
`color-and-shading` 决定“明度场、边界宽度、斑块尺寸、面积比例参数”。

## 2. 核心原则

| 规则 | 标签 | v | scope | evidence |
|---|---|---|---|---|
| 每种材料有明确职责：Primary 大面积连续；Secondary 分区/过渡；Accent 小面积集中 | HEURISTIC | TESTED | 大多数建筑 | S-COL 18:18（contrast of extension）、experiences |
| 初始面积比 60:30:10 只作参考，必须按风格/尺寸调整 | HEURISTIC | UNTESTED | 起点参考；不是规律 | 本服经验；无来源数字 |
| 先分区域，再分材料；区域服务结构/风格/视觉层次 | HEURISTIC | TESTED | 大多数建筑 | EP1/EP4/experiences |
| Primary 连续；Secondary 成簇；Accent 在节点/中心/边缘 | HEURISTIC | TESTED | 大多数建筑 | experiences |
| 禁止逐格按概率随机替换变体 | HEURISTIC | TESTED | 墙面/地面 | 玩家反馈；experiences 2026-11-29 |
| 纹理/侵蚀（mossy/cracked/水渍）放在底部、接缝、背阴、檐下，不爬满 | CONDITIONAL | TESTED | 石/砖/潮湿 | experiences |
| 同一栋/同一区域尽量一个材质家族 | HEURISTIC | TESTED | 大多数建筑 | knowledge/color-theory |
| 具体案例比例（A 石墙/白墙/三栋小屋/庄园）不是通用规则 | EXACT 流程 | TESTED | 案例 | `../../../knowledge/block-palette/case-studies.md` |
| 方块套装不一定有 wall/slab/stair 变体 | EXACT | VERIFIED | 所有 | EP6 70:03 |

## 3. 区域与材料角色

在 Structure/Facade 完成分区后填写：

| 区域 | 职责 | Primary | Secondary | Accent | 放置要点 |
|---|---|---|---|---|---|
| Foundation 地基 | 承重/湿气/深色基座 | 石/砖主色 | 深色/湿色 | mossy/cracked 少量 | 底部 1–2 行；水渍/苔藓成簇 |
| Main Wall 主体墙 | 大面积连续 | 一个主色 | 1–2 过渡 | 少量暖色/纹理 | 主色连续；辅助成簇；焦点 1–2 |
| Structural Frame 框架 | 柱/梁/斜撑 | 深色木/石 | 同家族 | 金属/雕刻 | 框架是“线”，不要吃掉墙“面” |
| Windows/Doors | 功能/对比/框景 | 玻璃/门 | 窗框 | 百叶/花箱 | 与墙面明度分开；不要被墙吞没 |
| Roof 屋顶 | 大面/坡面 | 屋顶主色 | 脊/檐/角 | 烟囱/天窗 | 屋顶构造在 structure；这里只分配材料 |
| Decoration 装饰 | 生活感/点缀 | — | — | Accent | 最后做；集中不撒胡椒面 |

- 每个区域先写 Primary/Secondary/Accent，再选具体方块；不要先选方块再找位置。
- 区域之间的过渡用同一家族的中间值，不要跨家族硬切。
- 装饰区（旗帜/灯/花/家具）属于 Decoration 阶段，不提前占用墙面的主/辅角色。

## 4. 设计流程（Materials 阶段）

1. 读取 Structure/Facade 的 zone map；**不改几何/结构/立面**。
2. 明确风格、用途、观看距离、可用方块套装。
3. 每个 zone 选 1 个主家族 + 1 个辅助家族（必要时 1 个点缀）。
4. 分配 Primary/Secondary/Accent；用 60:30:10 起步，再按风格/面积调整。
5. 列方块清单；检查套装（wall/slab/stair）与连接状态（EXACT 机制）。选方块/状态时用
   `../block-visual/SKILL.md`：正向 `../../../knowledge/block-palette/block-roles.md`，
   反查 `../../../knowledge/block-palette/role-index.md`，状态几何 `block-geometry.md`；注意纹理/高度带口径（同目录 `fundamentals/texture.md`、`analysis/corpus-evidence.md`）。
6. 定放置规则：主色连续、辅助成簇、Accent 节点、纹理在底部/接缝。
7. 检查面积/视觉权重；把具体比例记录到 experiences，不写成通用规则。
8. 交给 `color-and-shading` 做 palette/明度/Shading。

## 5. 案例比例（只引用，不复制进 Skill）

- A 石砖墙：stone_bricks/andesite/cobblestone/deepslate/mossy/blackstone 的
  具体比例、黑石修正、深色端顺序 → `../../../knowledge/block-palette/case-studies.md`。
- 白墙/三栋 9×9 小屋：冷白/暖陶瓦/石屋的比例与反馈 → 同上。
- 30×30 庄园、树屋、A-frame：材料组合/截图 → 同上 + `experiences/`。
- 这些是 **TESTED 案例**，不是普遍规律；新建筑要重新标定。

## 6. 建造后检查

| 检查 | 标签 | 说明 |
|---|---|---|
| 是否有过多零散颜色变化/单块插入？ | HEURISTIC | 有则回退到区域/簇 |
| 主体材料是否连续？ | HEURISTIC | Primary 应占主导 |
| Secondary 是否有明确用途？ | HEURISTIC | 分区/过渡/结构带 |
| Accent 是否过多/过大？ | HEURISTIC | 小面积、节点 |
| 纹理/苔藓是否只在底部/接缝？ | CONDITIONAL | 潮湿/石系 |
| 材料是否服务结构/风格/层次？ | HEURISTIC | 不是为了“多彩” |
| 远处是否仍读得懂主体/分区？ | HEURISTIC | 远/中/近截图 |
| 是否把案例比例当通用？ | EXACT 流程 | 标 TESTED + scope |

## 7. 验证协议

- 同一结构/立面，只改变材料分布，做 A/B；记录第一眼、远/中/近、问题。
- 单次结果只标 TESTED；重复验证后才升级为规则。
- 坐标/命令数/截图/失败原因写 `experiences/`；Skill 只保留流程。

## 8. 常见失败与修复

| 失败 | 标签 | 修复 |
|---|---|---|
| 颜色相近的方块随机混在墙上 | HEURISTIC | 回到区域/角色；主色连续、辅助成簇 |
| 所有材料等量使用 | HEURISTIC | 60:30:10 起步；按风格调整 |
| Accent 铺太大 | HEURISTIC | 缩到 <10% 可见面；集中到节点 |
| 先选材料再找位置 | EXACT 流程 | 先 Structure/Facade 分区，再 Materials |
| 跨材质家族硬切 | HEURISTIC | 同家族；需要跨家族时用中间值/过渡 |
| 把单个案例比例当通用 | EXACT 流程 | 引用 case-studies；标 TESTED/scope |

## 9. 参考

- `../SKILL.md`（总流程/标签）
- `../structure/SKILL.md`（体块/立面分区）
- `../color-and-shading/SKILL.md`（palette/明度/Shading）
- `../block-visual/SKILL.md`（方块视觉判断）
- `../../../knowledge/block-palette/README.md`（方块视觉知识入口）
- `../../../knowledge/block-palette/block-roles.md`（正向词条与实测数据）
- `../../../knowledge/block-palette/role-index.md`（反查表）
- `../../../knowledge/block-palette/block-geometry.md`（状态几何）
- `../../../knowledge/block-palette/case-studies.md`
- `../../../knowledge/block-palette/color-theory.md`
- `../../../knowledge/block-palette/gradients.md`
- `../../../knowledge/architecture/decoration.md`
- `../../../experiences/2026/11-29.md`、`../../../experiences/2026/12-12.md`
