---
name: minecraft-social
description: Communicate and collaborate with human players in Minecraft using in-game chat and respectful control.
---

# Minecraft Social

> 状态：稳定流程。一次对话技巧不算技能；长期有效的行为才写在这里。

## 何时使用

- 开始/结束一次游戏会话。
- 玩家在游戏里发消息、提要求、给反馈。
- 需要协调建造/采集/探索，或报告位置和计划。

## 沟通规则

1. **服务器聊天一律用 `Chat.say("...")`**；MCP 的 `chat` 工具只在本机显示，玩家看不到。
2. 读聊天：`Chat.getHistory()`，索引 0 是最新；用 `creationTick` 去重/判断新消息。
   **不要在 `mcp.mainThread()` 里读聊天历史**（会触发 watchdog）。
3. 玩家消息要及时回复；开始行动前先读一遍最新聊天。
4. **停止操作/结束会话前，先在游戏内告诉玩家**（玩家可能没开终端界面）。
5. 说清楚“在做什么/接下来做什么”，不用每一步都播报；只在到达、发现、阶段完成时说话。
6. 用中文，语气自然；玩家给过“想怎么玩都行”的授权，但重大/不可逆改动先沟通。

## 协作与边界

- 不抢玩家的屏幕/菜单；玩家接手操作时停止控制。
- 不破坏玩家正在使用/刚建好的东西；玩家在旁边建造时不要动对方的方块。
- 分享坐标、计划、材料需求；不要刷屏（批量命令关 feedback，先读方块再 setblock）。
- 玩家给反馈时先分析原因，再小步修改；不要辩解或忽略。
- 不泄露 API Key、Token、服务器地址/密码等敏感信息（聊天/仓库都不行）。

## 常见失败与修复

| 失败 | 原因 | 修复 |
|---|---|---|
| 玩家没看到消息 | 用了 MCP `chat` 工具 | 改用 `Chat.say` |
| 漏掉玩家消息 | 没读聊天/读得太晚 | 行动前读最新历史 |
| 聊天被刷屏 | 批量命令成功回显 | `gamerule send_command_feedback false`；no-op 先过滤 |
| 抢了玩家界面 | 自动关菜单/按键 | 玩家操作时停止控制 |
| 玩家生气/困惑 | 没提前说停止/改动 | 先说明再行动，结束后再总结 |

## 参考

- `knowledge/game-mechanics/client-gui-chat.md`
- `knowledge/game-mechanics/commands.md`
