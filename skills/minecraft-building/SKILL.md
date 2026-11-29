---
name: minecraft-building
description: Design and build structures in Minecraft (survival or creative/commands) with structure, palette, detail, and acceptance checks.
---

# Minecraft Building

> 状态：稳定流程。一次成功不算技能；新结论先写 experiences，重复验证后再改这里。
> 修改本文件时保留已有有效内容，增量更新，不要每次重写。

## 何时使用

- 玩家要求新建、改造、装修建筑。
- 需要把自然语言需求变成可建造的结构。
- 需要判断现有建筑哪里不对（比例、结构、配色、细节）。

## 开始前（必须）

1. 确认：风格、用途、尺寸/层数、生存还是创造、是否有命令权限、是否允许动现有建筑。
   **风格不要默认中世纪**（石 + 白 + dark oak + deepslate）；玩家没指定时，
   先给 2–3 个不同方向（木屋 / 奇幻 / 实用 / 石造等）再选，避免连续几栋一个样。
2. 读：
   - `knowledge/architecture/proportions.md`
   - `knowledge/architecture/roofs.md`
   - `knowledge/architecture/decoration.md`
   - `knowledge/block-palette/color-theory.md`
   - `knowledge/block-palette/gradients.md`
   - `material-distribution/SKILL.md`（材料如何放置/分区）
   - `color-and-shading/SKILL.md`（颜色选择 + Shading；墙面斑驳时优先看）
   - `structure/SKILL.md`（Massing / 比例 / 结构层级 / 立面 / 平面 / 构图 / 屋顶 / 深度）
3. 现场观察：地面高度、水、坡度、已有建筑/玩家方块；**不要覆盖玩家正在用的东西**。
4. 写设计（可写入 experiences 或临时设计文件）：
   - 平面尺寸、朝向、层高、开间、屋顶类型/坡度、门窗位置
   - 3–5 个主方块 + 1 个暖色点缀
   - 分层施工顺序
5. 配色小样：5×5 / 10×10，白天/夜晚/火把光各看一次（创造模式）。

## 施工流程

1. 基础/石基 → 一层墙（先填实再挖门窗）→ 楼板（整方块 + 墙/梁支撑）→
   二层墙 → 楼梯 → 山墙 → 屋顶 → 门窗/门廊/装饰 → 室内 → 庭院。
2. 每完成一层用 `World.getBlock` 抽查关键点；失败项重试/补。
3. 高处用临时台阶/平台，完工拆除。
4. 生存模式：先备料（按 64 一组）、正确工具、掉落物扫一圈；不要为了赶工跳过支撑。
5. 创造/命令模式：
   - JS 生成 `/fill` / `/setblock`，分批 `sendCommand`；
   - gamerule 用蛇形 `send_command_feedback` 关成功回显，结束恢复；
   - 批量重刷同色墙先读 `World.getBlock`，只对不同的格子发 `setblock`，
     避免 no-op 报错刷屏；
   - 详见 `knowledge/game-mechanics/commands.md`。

## 结构规则（硬性）

- 楼板：**整方块**；下方有墙或原木梁；不要用半砖平板当楼层。
- 屋顶：楼梯/半砖坡面，靠墙、山墙、脊梁支撑；不要用平顶代替坡屋顶；出檐要有支撑逻辑。
- 墙体：门窗洞由墙承重；柱子/窗台/檐托凸出 1 格增加层次。
- 框架：深色木框是“线”，白墙是“面”；不要给每扇窗都加通高立木（会吃掉白墙）。
- 做旧：同一色系 3–5 色，总变体 20–30%，下多上少；不要跨材质家族乱混。

## 验收

- 截图：正面、侧面/3-4、室内；白天（必要时夜晚也看）。
- 检查：楼板支撑、屋顶支撑、门窗、楼梯可达、家具朝向
  （楼梯椅背 = `facing` 方向）、玩家已有方块未被破坏。
- 玩家反馈后先分析原因，再小步修改；不要把一次修改直接写成新技能。

## 常见失败与修复

| 失败 | 原因 | 修复 |
|---|---|---|
| 楼层看起来悬空 | 用半砖/平板当楼板 | 改用整方块楼板 + 墙/原木梁 |
| 墙面发黑、像木屋 | 给每扇窗加通高立木 | 撤掉大部分立木，只留转角斜撑/门窗框 |
| 做旧突兀 | 跨材质家族混色、替换 >30% | 同色系 3–5 色、20–30%、70/30→50/50→30/70 抖动 |
| 渐变斑驳/像迷彩 | 整行色带 + 突兀的深色块 | `color-and-shading`：层叠 shading，删掉破坏一致性的块 |
| 像一个盒子/结构不成立 | 没有 massing/结构层级 | `structure`：先羊毛草模 + 结构层级 + 屋顶梁 |
| 草模/样板没做完就开新建筑 | 跳步 | 先收尾当前阶段，再做下一个；大建筑不能代替小样板 |
| 墙面像随机撒块 | 逐格按概率替换变体 | `color-and-shading`：主色连续 + 辅助色成簇 + 裂缝/苔藓只在底部/接缝 |
| 连续几栋都一个样 | 默认中世纪 | 换风格/形状/屋顶/材质（木+铜+叶、圆/锥、平台/树屋等） |
| 命令刷屏 | gamerule 旧名 / setblock no-op | 用 `send_command_feedback`；先读方块再发 |
| 方块读不到 | 区块未加载 | `/tp` 靠近后再验证 |
| 椅子背对桌子 | 楼梯 `facing` 理解反了 | `facing` = 椅背方向，人朝反向坐 |

## 参考

- `knowledge/architecture/proportions.md`
- `knowledge/architecture/roofs.md`
- `knowledge/architecture/decoration.md`
- `knowledge/block-palette/color-theory.md`
- `knowledge/block-palette/gradients.md`
- `material-distribution/SKILL.md`（Primary/Secondary/Accent 与区域分布）
- `color-and-shading/SKILL.md`（Hue/Value/Saturation、七对比、Shading 法）
- `structure/SKILL.md`（Massing、比例、结构层级、立面、平面、构图、屋顶、深度）
- `knowledge/game-mechanics/commands.md`
