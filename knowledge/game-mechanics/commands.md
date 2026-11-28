# 命令（创造模式 / 超平坦）

> 验证环境：Minecraft 26.3（Fabric/modded）、创造模式、命令权限。
> 验证日期：2026-11-28。

## 发送

- `Player.getPlayer().getRaw().connection.sendCommand("...")`，在 `mcp.mainThread`
  调用；命令可以不带前导 `/`（本服实测 `fill ...`、`setblock ...` 可用）。
- 常用命令（已验证）：
  - `/fill x1 y1 z1 x2 y2 z2 方块`
  - `/setblock x y z 方块`
  - `/tp @s x y z`
  - `/weather clear`
  - `/time set day`（本版本 timeline 格式；旧查询写法已变）
  - `/gamerule send_command_feedback false|true`

## 本版本命令坑（2026-11-28）

- **gamerule 是蛇形命名**：`send_command_feedback`。旧的
  `sendCommandFeedback` 会报“错误的命令参数”。
- 关闭 feedback 只抑制成功回显；**错误消息（如“无法放置方块”）仍会出现**。
- **`/setblock` 对已经是同一种方块/状态的格子会回“无法放置方块”**——
  这是 no-op，不是真的失败。批量重刷同色墙会刷屏。
  - 解决：先 `World.getBlock` 读当前 id，只对不同的格子发 `setblock`。
- `/time` 语法改成 timeline；`/time set day` 可用，返回
  “调至时间标记 minecraft:day 的时刻”。
- `/tp @s` 到半空时没有飞行会下落；截图/施工前传到地面/平台。
- 方块状态可以直接写在 fill/setblock 里：
  `deepslate_tile_stairs[facing=north]`、`oak_door[half=lower,facing=north,...]`、
  `red_bed[part=foot,facing=south]`、`ladder[facing=east]`、
  `farmland[moisture=7]`、`wheat[age=7]`、`lantern[hanging=true]` 等。

## 批量施工

- JS 循环生成重复几何，分批发送（每批 10–12 条，`Client.waitTick(2)`）。
- 开始前 `gamerule send_command_feedback false`，结束恢复 true。
- 只读回显抽查/读方块验证；不要逐条读聊天。
- 建筑主体先 `/fill` 填实，再用 `/fill ... air` 挖门窗洞。
- 先建结构（墙/楼板/梁/屋顶），再补家具/装饰。
- 不擅自用作弊命令改世界，除非玩家明确授权。

## 注意

- 命令刷屏后要在游戏里向玩家说明/道歉，不要装作没发生。
- 命令成功不代表结构合理；仍要做支撑/比例/配色检查。
