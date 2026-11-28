# Baritone

> 验证环境：Minecraft 26.3（Fabric/modded）、Baritone。验证日期：2026-11-21 ~ 2026-11-22。

## 导航

```js
const bot = Java.type('baritone.api.BaritoneAPI').getProvider().getPrimaryBaritone();
const nav = bot.getCustomGoalProcess();
nav.setGoalAndPath(new (Java.type('baritone.api.pathing.goals.GoalXZ'))(x, z));
```
- `GoalXZ(x,z)`：地面行走。
- `GoalBlock(x,y,z)`：指定脚部高度；能挖到地下坐标，也能从矿洞自己爬回地面。
- 取消：`nav.onLostControl()`；**没有** `nav.cancel()`。
- 长距离行走用 `mcp.track(nav, 'onLostControl')` 注册清理。
- 直挖竖井会留下 1×1 深洞，危险，记得盖住。
- 水里移动很慢；过河会明显拖慢行程。

## 自动挖矿

- 取进程：`bot.getMineProcess()`。
- 启动：`mp.mineByName(数量, ['stone'])`、`['coal_ore','deepslate_coal_ore']`、
  `['iron_ore','deepslate_iron_ore']`。
  **用 mineByName**；`mine(int, Block[])` 在 Graal 下有重载歧义（OverloadError）。
- 新任务前先 `mp.onLostControl()` 重置；启动后用 `mp.isActive()` 确认。
- 进度提示：聊天里出现 `[Baritone] Have N valid items`。
- 挖不到目标时聊天刷 `[Baritone] Unable to find any path to ...`；
  持续出现就取消（`mp.cancel()`），换区域或手动挖。
- 挖矿消耗镐耐久：石镐约 130 格报废；批量前带备用。
- 掉落物不一定全收集（约一成留在地上）；目标完成后走过去扫一圈，
  或用 `World.getEntities(距离, 'minecraft:item')` 找掉落。
- `mcp.track(mp, 'cancel')` 注册清理；想让进程持续运行就让脚本循环监控。

## 常见问题

| 问题 | 处理 |
|---|---|
| 进程不启动 | 先 `onLostControl()` 重置 |
| 刷 “Unable to find any path” | 取消，换区域/手动 |
| 卡在矿洞/水下 | GoalBlock 回地面；避开深水 |
| 掉落没捡 | 走回矿点扫一圈 |
| 挖坏工具 | 带备用/现场做工作台 |
