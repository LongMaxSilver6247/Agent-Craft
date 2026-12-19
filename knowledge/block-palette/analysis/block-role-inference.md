# Block Role Inference：从属性推断建筑角色

## 目标

从可观察属性推断一个方块或组合在特定上下文中可能承担的视觉角色。角色是可重叠的多维标签，不是互斥单选，更不是"某方块只能做某部件"的配方。

## 统一角色体系（三个维度）

同一份角色的三个面：**构造角色**（它在建筑里承担什么结构/功能）+ **组件角色**（它出现在哪个具体部件的哪个位置）+ **视觉效果**（它产生了什么视觉结果）。描述角色时三个维度可同时给。

### 5.1 Construction Role：构造角色

| 角色 | 说明 | 常见候选部件 |
|---|---|---|
| Structure | 表达骨架、支撑或主体边界 | 柱、梁、墙芯 |
| Enclosure | 围合、遮挡、分隔空间 | 墙面、薄墙、隔断 |
| Opening | 形成或强调开口（含开口填充） | 门、窗、拱洞、玻璃 |
| Screen | 提供半通透遮挡 | 格栅、栏板、屏风 |
| Roof | 构成屋面和顶部边界 | 坡面、檐口、屋脊、滴水 |
| Trim | 形成边界、过渡和线脚 | 窗套、腰线、勒脚、檐下线脚 |
| Surface | 提供连续表面 | 地板、墙面、顶棚 |
| Circulation | 支持通行和高度变化 | 楼梯、梯子、坡道 |
| Boundary | 边界/栏杆/围栏 | 栏杆、矮墙、围栏 |
| Auxiliary | 附属结构 | 管线、空调、消防梯等 |
| Decoration / Ornament | 主题、节奏或视觉重点 | 雕饰、灯具、标识 |
| Environment | 与自然环境结合 | 植被、地形、水体 |

> 早期 8 角色（`../block-roles.md` 角色分类表）的对应：结构=Structure；围护=Enclosure+Opening+Screen；屋面=Roof；线脚=Trim；表面=Surface；附属=Circulation+Boundary+Auxiliary；装饰=Decoration；环境=Environment。

### 5.2 Component Role：组件角色

同一方块可属于多个组件，例如：Window Frame、Window Sill、Window Lintel、Cornice、Plinth、Balcony Railing、Eave、Column Capital、Signboard、Awning。倒置楼梯可以同时出现在窗楣、檐口和柱头里。组件拆解方法见 `../../architecture/component-anatomy.md`。

### 5.3 Visual Effect：视觉效果

| 作用 | 说明 |
|---|---|
| Form | 形成主体形状和轮廓 |
| Depth | 制造前后层次 |
| Projection | 产生凸出和悬挑 |
| Recession | 形成凹入 |
| Framing | 构成边框 |
| Separation | 形成视觉分界 |
| Rhythm | 建立重复节奏 |
| Texture | 增加表面纹理 |
| Contrast | 形成色彩或明暗对比 |
| Shadow | 形成阴影 |
| Transparency | 保持视觉通透 |
| Accent | 建立视觉重点 |

## 推断矩阵

对每个候选角色，检查：

1. 几何是否支持该角色？
2. 纹理和色彩是否符合该角色的视觉层级？
3. 状态是否允许所需方向和形态？
4. 邻接关系是否形成完整部件？
5. 在目标距离下是否仍然可读？
6. 是否有蓝图或实测证据？

## 输出方式

不要写"活板门 = 窗框"。

应写："当活板门处于竖直状态（`open=true`）、沿窗洞边缘排列，并与玻璃或窗框材料形成边界时，它可以承担薄型窗框、遮阳片或格栅的视觉角色。该推断仍需在目标尺度和视角下验证。"

## 置信度

- HIGH：几何、状态和游戏内实验均支持。
- MEDIUM：几何与上下文支持，但缺少充分实测。
- LOW：主要来自名称、单个案例或未经验证的猜测。

## 正查与反查

- 正向：某方块能干什么 → `../block-roles.md`（词条）+ `../block-geometry.md`（状态几何）。
- 反查：要某效果，能用哪些方块 → `../role-index.md` + `tools/role_index.py`。
