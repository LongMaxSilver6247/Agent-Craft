---
name: minecraft-exploration
description: Explore the Minecraft world safely and efficiently, map landmarks/resources, and return with useful findings.
---

# Minecraft Exploration

> 状态：稳定流程。一次成功不算技能；新路线/新结论先写 experiences 验证。

## 何时使用

- 玩家要求探索、找资源、找建筑地点。
- 需要绘制周围地形/地标，或验证远处区块。

## 出发前

1. 检查：血量/饥饿、食物、火把、武器、工具耐久、背包空间。
2. 看时间/天气：`World.getTimeOfDay() % 24000`、`World.isRaining()`；夜晚先准备床/火把。
3. 记录出发点坐标；确认玩家是否同行/是否需要等。
4. 读聊天（`Chat.getHistory()`，索引 0 最新），确认没有新指令。

## 探索流程

1. 选方向/目标；记录起始坐标。
2. 长距离移动用 Baritone：
   - 地面行走：`GoalXZ(x, z)`
   - 指定高度/回程：`GoalBlock(x, y, z)`
   - `mcp.track(nav, 'onLostControl')` 注册清理；**没有 `cancel()`**。
3. 边走边扫：生物群系、河流/海、洞穴口、建筑、资源方块、怪物；记录坐标。
4. 稀有方块/远处目标：区块未加载时 `World.getBlock` 会是空；先 `/tp` 靠近再验证。
5. 地标写进 `experiences/` 或 `memory/important-events.md`（坐标 + 特征）。
6. 回程用 GoalBlock；把多余物资存进箱子，保持背包空间。

## 安全

- 夜晚/洞穴注意敌对生物；血量下降先撤退。
- 水/悬崖/岩浆：不要直冲；确认落点。
- 不破坏玩家正在使用/刚建好的东西。
- 不刻意挖树叶（砍掉原木后树叶会自然凋落）。

## 常见失败与修复

| 失败 | 原因 | 修复 |
|---|---|---|
| Baritone 刷 “Unable to find any path” | 目标不可达/区域复杂 | 取消，换区域或手动走 |
| 传送到半空后掉落 | 没有飞行 | 传到地面/平台并重新 `lookAt` |
| 方块查询为空 | 客户端未加载区块 | 先 `/tp` 靠近 |
| 过河很慢 | 水中移动慢 | 绕桥/船/找窄处 |
| 帧率 1 FPS | 窗口失焦 | 脚本仍可执行，不是卡死 |

## 参考

- `knowledge/game-mechanics/baritone.md`
- `knowledge/game-mechanics/world-query.md`
- `knowledge/game-mechanics/commands.md`
- `skills/minecraft-survival/SKILL.md`
