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

## 大数据量施工的两个硬坑（2026-12-12 实测）

- **`/fill` 单条上限 32768 格**。35×42×35 = 51450 的命令被服务器直接拒绝，
  但脚本不会抛错——必须在心里验算体积，超过就按 y 分段清场。
  典型清场：`fill x1 -32 z1 x2 -13 z2 air` + `fill x1 -12 z1 x2 9 z2 air`。
- **清场与重建放进同一批队列时，去重不能查世界状态**。
  `setblock` 是排队执行的，`World.getBlock` 读到的仍是旧方块：
  先 `put(x,y,z,air)`、再 `put(x,y,z,stone)`，第二次会被判为"已经是石头"
  而跳过；最终结果是 air 生效、石柱消失。这个 bug 表现为"柱子凭空没了"。
  - 正确做法：维护意图状态表 `want`，`put` 时先查 `want` 再查世界。
- 逐块生成（非 `/fill`）时，相邻层/相邻行只有斜角接触会留下可穿过的缝；
  45° 墙要用 `|a-b|<=1` 这种平行四边形填充，不要只摆对角点。

## 非正交几何的生成方式（2026-12-12 实测）

- 八角形：用 `max(|dx|,|dz|,(|dx|+|dz|)/√2)` 做度量，环 = 该值落在 (R-T, R]。
- 开口不要用"角度扇形"切，会在多边形面上得到锯齿破洞。
  改用**面内坐标**：`s = v·tan(θ - 面法线角)`，判断 `|s| <= 半宽`。
  拱的收头 = 逐层收窄半宽。这样任意半径上的拱都是同样宽度的干净拱。
- 收分体的竖向棱线要逐层桥接（上层的顶点格与下层不同），否则是碎块。

## 注意

- 命令刷屏后要在游戏里向玩家说明/道歉，不要装作没发生。
- 命令成功不代表结构合理；仍要做支撑/比例/配色检查。
