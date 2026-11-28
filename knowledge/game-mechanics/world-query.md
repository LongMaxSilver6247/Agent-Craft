# 世界 / 玩家查询

> 验证环境：Minecraft 26.3（Fabric/modded）、JsMacros Reloaded 2.2.1。
> 验证日期：2026-11-21 ~ 2026-11-28。

## 方块

- `World.getBlock(x,y,z)` → `BlockDataHelper`；`String(...)` 是类似
  `{"x":...,"y":...,"z":...,"id":"minecraft:..."}` 的字符串。
- **只含 id，不含 block state**：2026-11-28 实测，楼梯的 `facing` 等属性
  不会出现在字符串里；不要用 `World.getBlock` 验证朝向（用截图/行为验证）。
- 客户端未加载区块时读到空/`?`；先 `/tp` 靠近再查。
- `World.findBlocksMatching(id, chunkRange)` 只扫描已加载区块；
  chunkRange 给 2–3 最稳，给 6 有时反而返回空。

## 实体 / 玩家

- `World.getEntities(dist, 'minecraft:item')` 找掉落物；
  也可以按 `minecraft:sheep` 等找生物。
- `World.getLoadedPlayers()` 只含已加载的玩家（坐标/名字）。
- 多人服务器：`mcp.serverThread(...)` 会抛 “No integrated server is running”。

## 环境

- `World.getBiome()`、`World.getTimeOfDay() % 24000`（0=日出，约 13000 天黑）、
  `World.isDay()`、`World.isRaining()`。
- 下雨/夜晚影响能见度；夜晚注意敌对生物。
- 睡觉跳过夜晚需要服务器上所有玩家都睡（多人默认 100%）。

## 区块加载

- 远处建筑/方块的验证：先 `/tp` 到附近（约 30–40 格内），等区块加载，
  再 `World.getBlock`；否则会误判为“没建成”。
- 截图同理：先到地面/平台并 `lookAt`，等几帧。
