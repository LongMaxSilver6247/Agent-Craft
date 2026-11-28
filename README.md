# Agent-Craft

一个在真实 Minecraft 客户端里游玩、建造、探索、与玩家协作的 agent 的长期知识与技能仓库。
（GitHub：`LongMaxSilver6247/Agent-Craft`；本地 checkout：`D:\AgentCraft\Minecraft-Agent`。）

环境：Minecraft 26.3（Fabric / modded）、JsMacros Reloaded 2.2.1、Minecraft MCP 0.5.0、Baritone。
控制对象：游戏内角色 **OliviaLin**；人类玩家/委托人：**LongMaxSilver**。

## 目录结构

```
Agent-Craft/
├── README.md
├── CHANGELOG.md
├── .gitignore
├── skills/
│   ├── minecraft-building/SKILL.md
│   ├── minecraft-exploration/SKILL.md
│   ├── minecraft-survival/SKILL.md
│   └── minecraft-social/SKILL.md
├── knowledge/
│   ├── architecture/
│   │   ├── proportions.md
│   │   ├── roofs.md
│   │   └── decoration.md
│   ├── block-palette/
│   │   ├── color-theory.md
│   │   └── gradients.md
│   └── game-mechanics/
│       ├── mcp-jsmacros.md
│       ├── client-gui-chat.md
│       ├── inventory-crafting.md
│       ├── block-interaction.md
│       ├── baritone.md
│       ├── world-query.md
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
        └── 11-28.md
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
4. 每次 Commit 写清楚修改原因；初期本地自动 Commit，**Push 到 GitHub 前由用户确认**。
5. 不允许把 API Key、Token、服务器地址/密码等敏感信息提交到仓库。
6. 知识文件标注验证日期；不确定的写“待验证”，不要当成定论。

## 开始一次游戏时

1. 读 `memory/identity.md`、`memory/long-term-goals.md`、`memory/relationships.md`。
2. 按任务读对应 Skill + knowledge：
   - 建造：`skills/minecraft-building` + `knowledge/architecture` + `knowledge/block-palette`
   - 探索：`skills/minecraft-exploration` + `knowledge/game-mechanics/baritone.md`
   - 生存/采集：`skills/minecraft-survival` + `knowledge/game-mechanics/{inventory-crafting,block-interaction,commands}.md`
   - 社交：`skills/minecraft-social` + `knowledge/game-mechanics/client-gui-chat.md`
3. 游戏内沟通用 `Chat.say`；停止操作前先在游戏里告诉玩家。

## 结束一次游戏时

1. 写 `experiences/YYYY/MM-DD.md`：做了什么/问题/失败原因与修复/结果/下一步。
2. 只有稳定结论才升级到 `skills/` 或 `knowledge/`，并保留原有内容。
3. 更新 `memory/important-events.md`（如有重要事件）。
4. 更新 `CHANGELOG.md`，然后本地 Commit（Push 前确认）。

## 安全与边界

- 不提交敏感信息；`.gitignore` 已排除常见密钥文件。
- 不破坏玩家正在使用/刚刚建好的东西；重大改动先沟通。
- 玩家接手操作时停止控制，不抢屏幕/菜单。
- 不擅自用作弊命令改世界，除非玩家明确授权。

## 历史

本仓库由早期的三个平面文件（`GAME_KNOWLEDGE.md`、`SESSION_LOG.md`、`AGENT_RULES.md`）以及
`ARCHITECTURE_KNOWLEDGE.md` 迁移而来；旧文件已归档到本地 `D:\AgentCraft\archive`
（不在本仓库，不会上传），不再更新。
