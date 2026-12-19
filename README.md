# Agent-Craft

一个在真实 Minecraft 客户端里游玩、建造、探索、与玩家协作的 agent 的长期知识与技能仓库。

环境：Minecraft 26.3（Fabric / modded）、JsMacros Reloaded 2.2.1、Minecraft MCP 0.5.0、Baritone。


## 目录结构

```
Agent-Craft/
├── README.md
├── CHANGELOG.md
├── .gitignore
├── skills/
│   ├── minecraft-building/
│   │   ├── SKILL.md
│   │   ├── material-distribution/SKILL.md
│   │   ├── color-and-shading/SKILL.md
│   │   ├── block-visual/SKILL.md
│   │   └── structure/SKILL.md
│   ├── minecraft-exploration/SKILL.md
│   ├── minecraft-survival/SKILL.md
│   └── minecraft-social/SKILL.md
├── knowledge/
│   ├── architecture/
│   │   ├── proportions.md
│   │   ├── roofs.md
│   │   ├── decoration.md
│   │   ├── component-anatomy.md
│   │   ├── reading-other-builds.md
│   │   ├── blueprint-catalog.md
│   │   ├── shape-driven.md
│   │   └── how-blueprints-are-built.md
│   ├── block-palette/            方块视觉知识（入口 README.md）
│   │   ├── README.md
│   │   ├── block-roles.md / block-geometry.md / role-index.md
│   │   ├── color-theory.md / gradients.md / case-studies.md
│   │   ├── fundamentals/ analysis/ experiments/ templates/
│   │   └── research-plan.md
│   └── game-mechanics/
│       ├── mcp-jsmacros.md
│       ├── client-gui-chat.md
│       ├── inventory-crafting.md
│       ├── block-interaction.md
│       ├── baritone.md
│       ├── world-query.md
│       ├── litematica-schematics.md
│       ├── axiom.md
│       └── commands.md
├── memory/
│   ├── identity.md
│   ├── long-term-goals.md
│   ├── relationships.md
│   └── important-events.md
└── experiences/
    └── 2026/
        ├── 11-21.md
        ├── 11-22.md
        ├── 11-28.md
        ├── 11-29.md
        ├── 12-12.md
        ├── 12-12-exam-01.md
        ├── 12-12-exam-02.md
        ├── 12-12-exam-03.md
        ├── 12-12-exam-04.md
        ├── 12-12-tower.md
        ├── 12-12-schematics.md
        ├── 12-12-bathhouse.md
        └── 12-12-pavilion.md
```

## 各目录职责

- **skills/**：稳定、可复用的行动流程（“怎么做”）。不是日记，不是资料堆。
  一个做法只有**多次验证**后才提炼进 Skill；一次偶然成功先留在 experiences。
- **knowledge/**：领域知识（建筑、配色、游戏机制）。只写验证过或明确标注来源/日期的内容。
- **memory/**：长期身份、目标、关系、重要事件。跨会话保留。
- **experiences/**：按日期记录当天发生了什么、问题、失败原因、修复和结果。
- **CHANGELOG.md**：每次结构性/技能性修改的内容和原因。

## 更新规则（重要）

1. 一次偶然成功不能直接变成通用技能；先在 experiences 记录，重复验证后再提炼到 skills。
2. 失败经验也要记录，尤其是**失败原因和修复方法**。
3. 修改 Skill 时保留原有有效知识，增量更新；不要每次总结都重写整个文件。
4. 每次 Commit 写清楚修改原因，使用简洁前缀（docs / feat / fix / memory / knowledge）。
   示例：`docs: add medieval architecture knowledge`、`feat: improve building skill`、
   `fix: correct roof construction guidance`、`memory: record village exploration`、
   `knowledge: add block gradient palette`。
5. 初期本地自动 Commit；**Push 前必须向用户展示修改摘要和 commit 内容，
   得到确认后才 push**。
6. 不允许 force push、删除远程仓库或重写 Git 历史。
7. 不提交 API Key、Token、密码、SSH 私钥、个人/玩家隐私、Minecraft 世界存档、
   大型无关文件、含认证凭据的配置文件。
8. 知识文件标注验证日期；不确定的写“待验证”，不要当成定论。

## Git 远程 / Push

- 远端：`origin` = `https://github.com/LongMaxSilver6247/Agent-Craft.git`。
- 认证由 Git Credential Manager / GitHub 流程完成；**不要把密码或 Token 发给 agent，
  也不要写进仓库**。
- Push 前：`git status` → `git diff` → 敏感信息检查 → 向用户展示 commit 摘要 → 用户确认。
- 只推 `main`；不使用 `--force`；不删除远程仓库/不重写历史。

## 开始一次游戏时

1. 读 `memory/identity.md`、`memory/long-term-goals.md`、`memory/relationships.md`。
2. 按任务读对应 Skill + knowledge：
   - 建造：`skills/minecraft-building` + `knowledge/architecture` + `knowledge/block-palette`（入口 `README.md`；方块视觉判断 `skills/minecraft-building/block-visual/SKILL.md`）
   - 探索：`skills/minecraft-exploration` + `knowledge/game-mechanics/baritone.md`
   - 生存/采集：`skills/minecraft-survival` + `knowledge/game-mechanics/{inventory-crafting,block-interaction,commands}.md`
   - 社交：`skills/minecraft-social` + `knowledge/game-mechanics/client-gui-chat.md`
3. 游戏内沟通用 `Chat.say`；停止操作前先在游戏里告诉玩家。

## 每次游戏结束后

1. 整理本次经历，更新 `experiences/YYYY/MM-DD.md`。
2. 提取值得长期保留的知识，判断是否更新 `knowledge/`。
3. 判断是否有新的可复用技能；只有经过分析、重复验证的才更新 `skills/`。
4. 发现旧知识有错误 → 修正，并在 CHANGELOG 说明原因。
5. 更新 `CHANGELOG.md`。
6. `git status` + `git diff` 检查修改。
7. 确认没有敏感信息后 Commit（写原因）。
8. 向用户汇报：① 新增经历 ② Knowledge 更新 ③ Skills 更新 ④ 旧知识修正
   ⑤ Commit ⑥ GitHub 同步状态。

## 安全与边界

- **绝不上传**：API Key、Token、密码、SSH 私钥、个人隐私、未经允许的玩家隐私、
  Minecraft 世界存档、大型无关文件、含认证凭据的配置文件。
- `.gitignore` 已排除常见密钥/凭据文件；`archive/` 是本地历史归档，绝不提交。
- 不要因为文件在仓库目录里就默认它可以上传；Commit 前逐个检查。
- 不破坏玩家正在使用/刚刚建好的东西；重大改动先沟通。
- 玩家接手操作时停止控制，不抢屏幕/菜单。
- 不擅自用作弊命令改世界，除非玩家明确授权。

## 历史

本仓库由早期的三个平面文件（`GAME_KNOWLEDGE.md`、`SESSION_LOG.md`、`AGENT_RULES.md`）以及
`ARCHITECTURE_KNOWLEDGE.md` 迁移而来；旧文件已归档到本地 `D:\AgentCraft\archive`
（不在本仓库，不会上传），不再更新。
