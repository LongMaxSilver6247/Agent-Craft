---
name: minecraft-building-structure
description: Requirements, massing, proportion, spatial layout, structure and facade for Minecraft buildings; use the macro-to-micro pipeline and keep visual design rules separate from game mechanics.
---

# Structure & Composition

> 状态：v0.3（2026-12-12 重构）。负责管线中的 **Requirements → Massing →
> Proportion → Spatial Layout → Structure → Facade**；不负责材料比例、具体
> palette、颜色/Shading 和装饰。总流程、标签约定、设计表达模板见
> `../SKILL.md`；验证记录/坐标/命令数/施工日志在 `experiences/`。
>
> 证据缩写：EP1–EP6 = AdieCraft 全集章节；Z = Zach Nagel；S-COL/S-TEX =
> Snarple 色彩/贴图视频。完整来源与时间戳见 `../../../../youtube_transcripts/`。
> 规则标签：`[EXACT]` / `[CONDITIONAL: ...]` / `[HEURISTIC]`；
> `v:` UNTESTED / TESTED / VERIFIED；`scope:` 适用类型/风格/尺寸。

## 0. 输入 / 输出

- 输入：Requirements brief、program 功能清单、site、风格、尺寸/约束、参考。
- 输出：Massing Diagram、Proportion Table、Floor Plan、结构层级、Elevation。
- 阶段门：见 `../SKILL.md`；任何后续阶段发现问题，允许回退。

## 1. Requirements & Site

| 规则 | 标签 | v | scope | evidence |
|---|---|---|---|---|
| 先列 program 再摆方块；没有 program 的建筑只是雕塑 | HEURISTIC | TESTED | 所有建筑 | Z 6:52–9:46 |
| Site 是设计驱动：日照/气候/周边/阴影/交通/历史 | HEURISTIC | TESTED | 写实/沉浸 | Z 1:08–4:44 |
| 朝向影响阳光/立面 | CONDITIONAL: shader 或角色扮演 | TESTED | 有方向光的环境 | EP1 1:52–2:36 |
| 原版 Minecraft 没有方向性阳光；朝向不自动产生冷热/阴影 | EXACT | VERIFIED | 原版 | 游戏机制 |
| 1 格名义上 ≈ 1m；写实 1:1 时薄墙/隔断会怪 | EXACT 单位；CONDITIONAL 观感 | TESTED | 写实/放大尺度 | EP1 2:47–3:32 |
| 历史/技术背景暗示构造（厚墙/小窗/壁炉） | HEURISTIC | TESTED | 写实历史风格 | Z 4:05–4:44 |
| 自设约束能缩小想法空间 | HEURISTIC | TESTED | 所有建筑 | Z 5:19–5:32 |

- 输出：一页 Requirements brief + program 列表（房间/功能/人数/存储/交通/
  门廊/庭院/道路）。内部功能是早期约束，内部装修后置。

## 2. Massing

### 2.1 体块清单

先列体块，再画平面/立面：

| name | x range | z range | w×d | height | role | operation |
|---|---|---|---|---|---|---|
| MAIN | ... | ... | ... | ... | 主 | 基础体块 |
| WING | ... | ... | ... | ... | 次 | Addition/Intersection |
| TOWER | ... | ... | ... | ... | 焦点 | Addition/Extrusion |

### 2.2 Massing Operations

| 操作 | 定义 | Minecraft 例子 | 标签 | v | scope/evidence |
|---|---|---|---|---|---|
| Addition | 加入新体块并连接 | 主楼 + 侧翼/annex/塔楼 | HEURISTIC | TESTED | 住宅/村落；EP1 5:28–7:03 |
| Subtraction | 从体块中挖去 | 挖庭院/光井/凹入口；圆顶切角 | HEURISTIC | TESTED | 复杂屋顶/入口；EP6 80:47 |
| Intersection | 两体块重叠 | 翼楼与主楼共享一段；重叠做楼梯/服务 | HEURISTIC | UNTESTED | 派生操作；转写稿未直接给；需测试 |
| Extension | 沿一个方向拉长 | 拉长主楼/翼楼；保持开间节奏 | HEURISTIC | TESTED | 住宅/长条建筑；EP1 |
| Recession | 体块/楼层后退 | 入口后退、上层退台、退后形成露台 | HEURISTIC | TESTED | 入口/退台；EP1 7:08–7:47 |
| Extrusion | 从立面推出 | 推出门廊/凸窗/塔楼/阳台 | HEURISTIC | UNTESTED | 派生操作；需测试 |
| Stepping | 高度/体块阶梯变化 | 主楼高、翼楼低、塔楼更高；退台 | HEURISTIC | TESTED | 聚落/庄园；EP1 9:21–11:20 |

- **注意**：转写稿只明确覆盖 addition/extension/recession/subtraction/stepping
  的部分案例；intersection/extrusion 是设计词汇，标 UNTESTED，不要当来源事实。
- 不要用“随机加盒子”代替操作：每个操作要说明连接/重叠/高差关系。

### 2.3 体块关系

| 关系 | 检查 |
|---|---|
| Position | 贴合/错位/分离/前后；入口与道路关系 |
| Size | 主/次体块宽度与高度差；不要两个同权体块抢焦点 |
| Overlap | 重叠段用途（楼梯/服务/房间）；避免双墙/无计划空洞 |
| Connection | 门/拱/连廊/共享墙；连接处屋顶/楼板如何处理 |
| Height | 主高点/次高点；轮廓阶梯；不要把最高点放在无意位置 |

### 2.4 轮廓 / 视觉重心（早期）

- `[HEURISTIC]` 从 4 个方向 + 鸟瞰 + 人视检查：主次体块、视觉重心、屋顶
  轮廓、入口可读性；不要只看正面。
- `[HEURISTIC]` 除非风格刻意，避免单一盒子；但**不强制**“至少两个体块/
  至少一处凹凸”。小建筑/极简/未来风格可以是一个干净体块。
- `[HEURISTIC]` Composition/Silhouette 在 Massing 阶段检查，不等立面完成
  （EP1 8:20–11:20；EP4 43:12–47:37）。
- 输出：Massing Diagram + 轮廓检查记录。

### 2.5 屋顶形态（Massing，不是构造）

- `[HEURISTIC]` 10 种屋顶形态：gable / hip / jerkinhead / flat / shed /
  saltbox / gambrel / mansard / Dutch gable / combination（EP6 66:40–69:15）。
- `[EXACT]` 坡度 = rise/run；`[CONDITIONAL]` 排水/雪载只是写实叙事，原版
  没有雨雪损坏/雪载（EP6 69:17–69:45）。
- 在 Massing 只决定：屋顶类型、脊线方向、坡度、屋顶高度、与体块的关系；
  **不要在这里决定楼梯/半砖/泛水/连接构造**（见 Structure）。
- `[HEURISTIC]` 屋顶轮廓是风格的主要载体；屋顶要与体块/风格匹配（EP6
  65:37–66:05）。

## 3. Proportion & Scale

| 规则 | 标签 | v | scope | evidence |
|---|---|---|---|---|
| 1 格 ≈ 1m；玩家约 2 格高、1 格宽 | EXACT | VERIFIED | 所有 | 游戏机制/EP5 59:13 |
| 层高 4–5 格 | HEURISTIC | TESTED | 住宅/中世纪 | knowledge/proportions、experiences |
| 开间 4–6 格 | HEURISTIC | TESTED | 住宅/中世纪 | knowledge/proportions |
| 屋顶约总高 1/3 | HEURISTIC | TESTED | 陡坡双坡 | AdieCraft/experiences |
| 奇数面宽便于 1 格屋脊/门居中 | EXACT 几何（对称楼梯双坡）；HEURISTIC 作为通用规则 | TESTED | 对称双坡 | EP6 75:04/76:28；EP1 6:35 |
| 住宅楼梯 1 格宽够用；庄园主梯 2 格 | CONDITIONAL | TESTED | 住宅/庄园 | Z 11:31 |
| 写实 1:1 时薄墙/隔断会怪；放大尺度换细节 | CONDITIONAL | TESTED | 写实/展示 | EP1 2:47–3:32 |

- **没有任何来源给出通用数字比例系统**（黄金比/模数/固定宽高表）；
  上表是 HEURISTIC 经验值，必须按风格/尺寸调整，**不要强制**。
- 输出：Proportion Table（element | size | height | ratio | note），
  并在 Massing/平面阶段检查人体尺度。

## 4. Spatial Layout

| 规则 | 标签 | v | scope | evidence |
|---|---|---|---|---|
| 围绕核心（壁炉/烟囱/楼梯）布置房间 | HEURISTIC | TESTED | 住宅 | Z 10:31–10:50 |
| 先用羊毛/泥土做平面/体块 mockup | HEURISTIC | TESTED | 创造/生存 | EP1 4:55–5:26 |
| 聚落把各建筑拉到同一基准高度 | HEURISTIC | TESTED | 村落/聚落 | EP1 8:40–9:18 |
| 隔墙等内部开发后再定 | HEURISTIC | TESTED | 住宅 | Z 10:54–11:28 |
| 无 program 需求不要镜像房间/窗距 | HEURISTIC | TESTED | 住宅/乡土 | Z 14:02–15:14 |
| 工作/书房放间接光侧 | CONDITIONAL: shader/写实阳光 | TESTED | 写实住宅 | Z 11:02–11:10 |

- 输出：Floor Plan（房间/动线/楼梯/门窗位置；内部装修后置）；必要时 Section。
- 功能是早期约束；家具/软装是 Decoration 阶段。

## 5. Structure

### 5.1 Minecraft 游戏机制 vs 视觉设计原则

| 类型 | 规则 | 标签 | v | scope/evidence |
|---|---|---|---|---|
| 机制 | 方块可以悬空；Minecraft 不模拟大多数方块的结构荷载/倒塌 | EXACT | VERIFIED | 原版；游戏机制 |
| 机制 | 重力方块（沙/砂砾等）下落；水/岩浆流动 | EXACT | VERIFIED | 原版 |
| 机制 | 楼梯/半砖/墙/栅栏/玻璃板/活板门连接状态；方块朝向 | EXACT | VERIFIED | 原版 |
| 机制 | 玻璃可防刷怪；光照等级控制生成 | EXACT | VERIFIED | 原版 |
| 机制 | 方块套装的 wall/slab/stair 变体不总是齐全 | EXACT | VERIFIED | EP6 70:03 |
| 机制 | 实体装饰（旗帜/告示牌等）远距离可能被剔除 | CONDITIONAL: 版本/设置 | UNTESTED | EP4 54:43；需按版本验证 |
| 视觉 | 视觉荷载路径：地基→框架/楼板→墙→屋顶 | HEURISTIC | TESTED | 建筑观感；Z 19:15 |
| 视觉 | 双坡屋顶跨短边、屋脊沿长边 | HEURISTIC | TESTED | 双坡/四坡；Z 19:15–20:03 |
| 视觉 | 门窗洞加过梁、上下窗对齐、轻重墙交替 | HEURISTIC | TESTED | 砖石/框架；Z 21:16–21:55 |
| 视觉 | 门廊自承重，不承担主屋顶 | HEURISTIC | TESTED | 门廊；Z 20:09–20:22 |
| 视觉 | 屋顶接低屋顶用梁/屋脊材料/泛水过渡 | HEURISTIC | TESTED | 组合屋顶；EP6 71:27–76:36 |
| 视觉 | 保温/气候/排水/雪载/历史技术决定墙厚 | HEURISTIC 叙事 | UNTESTED | 原版不存在；Z 17:10 |

> 不要把“必须有支撑/不允许悬空”说成游戏机制；原版允许悬空。
> 也不要把“悬空”当纯美学问题忽略——它是视觉设计问题，需按风格处理。

### 5.2 视觉荷载路径与构造

- `[HEURISTIC]` 层级：地基/石基 → 主框架/柱 → 楼板/梁 → 墙体/填充 →
  屋顶结构 → 门窗/过梁 → 装饰。每一层在视觉上要读得出支撑关系。
- `[HEURISTIC]` 楼板：整方块 + 梁/墙的视觉支撑；半砖平板会像悬空
  （视觉失败，不是游戏失败）。
- `[HEURISTIC]` 屋顶构造：先做最高/最大的屋脊梁，从顶向下铺；
  接低屋顶时把梁伸入主屋顶，用屋脊/apex 材料做泛水/过渡；山墙收头；
  1 格出檐；曲线/拱先在平地上放样（EP6 71:27–76:36；78:06）。
- `[HEURISTIC]` 圆顶：圆 + 两个半圆切四份，做一份再复制（EP6 80:04）。
- `[CONDITIONAL]` 尖塔用 wall/fence/iron bars 收尖（取决于方块套装；
  EP6 81:25）。
- 机制部分（方块连接/楼梯朝向/方块状态）是 EXACT；顺序与观感是 HEURISTIC。

## 6. Facade

| 规则 | 标签 | v | scope | evidence |
|---|---|---|---|---|
| 1 个焦点，用一种对比（颜色/明暗/光/线条/细节） | HEURISTIC | TESTED | 大多数建筑 | EP4 43:22–44:33 |
| 主要细节限 2–3 个；不要全身细节 | HEURISTIC | TESTED | 大多数建筑 | EP4 45:11–45:33 |
| 按远/中/近三档观看距离设计细节尺度 | HEURISTIC | TESTED | 所有 | EP4 45:37–47:37 |
| 深度用明暗/颜色/1 格凹凸，不靠厚墙 | HEURISTIC | TESTED | 中/远距离 | EP4 47:39–48:38 |
| 平衡：对称/非对称/放射；按风格选择 | HEURISTIC | TESTED | 形式/乡土不同 | EP5 59:20；Z 14:02 |
| 门窗对齐、过梁、窗台/檐口/壁柱 | HEURISTIC | TESTED | 砖石/框架 | Z 21:16 |
| 至少 1 格凹凸不是硬规则 | HEURISTIC | TESTED | 非极简/非未来 | 经验；可不用 |
| 朝向/遮阳/窗位 | CONDITIONAL: shader/写实阳光 | TESTED | 写实/有方向光 | Z 15:14–16:58 |

- 对称 vs 非对称：Zach 认为“无意义对称”是陷阱（乡土/住宅）；EP5 把对称
  列为平衡原则（古典/形式建筑）。按 scope 选择，不二选一。
- 细节密度：EP4 说少而精；EP6 说奇幻屋顶可以“到处一点”；按观看距离/风格
  解析，不要当全局规则。
- 输出：Elevation（正面/侧面）+ 焦点/开间/门窗/凹凸检查。

## 7. Composition / Silhouette

- `[HEURISTIC]` 在 Massing 就看：主次体块、视觉重心、屋顶轮廓、入口/焦点；
  立面和细节不能补救错误的轮廓。
- `[HEURISTIC]` 视觉节奏：重复开间/窗/柱/梁；高度变化；聚落屋顶高度变化。
- `[HEURISTIC]` 观看距离：远看大形状/强对比；中看部分细节；近看内饰/微细节。
- 矛盾处理：对称（EP5）vs 避免无意义对称（Z）按风格/程序；细节密度按
  观看距离/风格；纹理 3D 细节只在近距离重要（S-TEX 0:00–1:49）。

## 8. 设计表达（在建造前）

按 `../SKILL.md` 模板生成：Massing Diagram、Floor Plan、Elevation、Section
（必要时）、Proportion Table。结构额外检查：
- 每个体块的 x/z/width/depth/height 与操作；
- 楼板/梁/屋顶的视觉支撑；
- 屋顶形态 vs 构造分开写；
- 门窗洞/过梁/对齐；
- 门廊/连接/泛水；
- 轮廓 4 面 + 鸟瞰。

## 9. 验证协议

1. 用一栋**无装饰建筑**测试：Requirements → Massing → Proportion →
   Spatial → Structure → Facade；不做 Decoration。
2. 每阶段写检查记录；施工/验证/坐标/命令数/截图写 `experiences/`。
3. 单次测试只标 TESTED；重复验证后才标 VERIFIED/升级规则。
4. 修改后检查子 Skill 引用路径；未经用户确认不 push。

## 10. 常见失败与修复

| 失败 | 标签 | 修复 |
|---|---|---|
| 建筑像一个盒子 | HEURISTIC | 做 Massing 操作：加/减/挤出/退台；先看轮廓 |
| 先装饰后结构 | EXACT 流程 | 回到 Structure/Facade；装饰最后 |
| 强行奇数/固定比例/必定凹凸 | HEURISTIC/CONDITIONAL | 按风格/尺寸判断；不要当硬规则 |
| 把支撑说成游戏不允许悬空 | EXACT | 区分机制/视觉；悬空是设计问题 |
| 把单次案例比例写成通用 | EXACT 流程 | 标 TESTED + scope；比例进 knowledge/case-studies |
| 屋顶形态和构造混在一起 | 流程 | Massing 定形态；Structure 定构造/连接 |
| 立面先于平面/体块 | 流程 | 回到 Massing/Spatial；先平面再立面 |

## 11. 参考

- `../SKILL.md`（总流程、标签、设计表达模板）
- `../material-distribution/SKILL.md`
- `../color-and-shading/SKILL.md`
- `../../../knowledge/architecture/proportions.md`
- `../../../knowledge/architecture/roofs.md`
- `../../../knowledge/architecture/decoration.md`
- `../../../knowledge/block-palette/case-studies.md`
- `../../../experiences/2026/11-29.md`、`../../../experiences/2026/12-12.md`
- 转写稿：`../../../../youtube_transcripts/`（EP1–EP6 / Z / S-COL / S-TEX）
