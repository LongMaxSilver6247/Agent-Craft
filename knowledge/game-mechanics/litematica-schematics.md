# Litematica 蓝图（.litematic）直接放置

> 验证环境：Minecraft 26.3（Fabric）、Litematica 0.29.2、MaLiLib 0.30.3、单机创造。
> 验证日期：2026-12-12。

## 路径

- 实例目录从运行中的 JVM 命令行取，不要猜：
  `Get-CimInstance Win32_Process -Filter "name='javaw.exe'"` 看 `--gameDir`。
  本机是 `D:\Modrinth App\profiles\Olivia`，蓝图在 `<gameDir>\schematics`。
- **`DataManager.getSchematicsBaseDirectory()` 不可信**：这里它返回的是
  另一个实例（PrismLauncher）的路径。显式构造 `Paths.get(...)` 传进去。
- 文件可以直接用带扩展名的名字：`createFromFile(dir, '中世纪钟楼.litematic')`。

## 可行路径：拿 Litematica 当解析器，自己发 setblock

1. **必须在客户端线程加载**，否则
   `IllegalStateException: Rendersystem called from wrong thread`：
   ```js
   mcp.mainThread(() => { __sch = LitematicaSchematic.createFromFile(dir, name); });
   ```
   加载之后读方块可以脱离主线程。
2. `sch.getAreaPositions()` → `Map<String, BlockPos>`（region 名 → 相对偏移）。
   多区域蓝图靠它拼回整体。
3. `sch.getSubRegionContainer(name)` → `.get(x, y, z)` / `.getSize()`。
   **参数是 region 名（字符串），不是下标**；传 0 会报
   `Cannot convert '0' to java.lang.String`。
4. `net.minecraft.commands.arguments.blocks.BlockStateParser.serialize(state)`
   → 可直接喂给 `/setblock` 的方块串（含 `[facing=...,half=...]` 状态）。
5. 分批发送，160 条/tick。脚本见 `tools/place_schematic.js`。

## 不可走的路（都实测过）

- **`LitematicaSchematic.placeToWorld(level, placement, bool)` 返回 `true`，
  但单机下只写了客户端**：`World.getBlock` 读得到、**永远不渲染**，
  而且 `/fill air` 删不掉（服务端本来就是空气，不产生方块更新）。
  下次别再被它的返回值骗了，表现为"幽灵建筑"。
- **`TaskPasteSchematicPerChunkCommand` + `TaskScheduler.getInstanceClient().scheduleTask`
  调度后没有落到世界**。原因未查明，标记 UNVERIFIED。
- `SchematicPlacement.createTemporary(...)` 会留一个黄色线框；
  `SchematicPlacementManager.clear()` 之后才消失。

## 高程：这个世界不是全域平坦

- x≈1105 一带地面顶面 **y=-33**；x≈1200 以东是 **y=-43**。
- 放置原点 = **目标区域最低方块所在的 y**，不是想当然的 -32。
  我按 -32 放过两次，整栋悬空 11 格，还误判成"渲染 bug"。
- 放置前先探地面：从 y=30 往下扫第一块非空气。

## 截图取景的坑

- Minecraft 的 **pitch 正值向下、负值向上**。`tp ... 180 14` 是低头看地面，
  要抬头拍塔尖得用 `tp ... 180 -14`。
- 拍完记得把 render distance 还原到 **7**、FOV 还原到 70（玩家设定，不要调回 2）。
- 1 FPS 下切换渲染距离，区块要重建很久，期间建筑会只剩几片屋顶，
  看着像塌了；先 `World.getBlock` 确认世界数据完好，再等，别急着重建。

## 局限（未实现）

- 只写方块状态，**不带 block entity 的 NBT**：告示牌文字、箱子内容、
  旗帜图案、刷怪笼、讲台书页等会丢。要完整还原需要
  `getBlockEntityMapForRegion(...)` 读 NBT 再 `/data merge block`。
  标记 UNVERIFIED。
- 实体（物品展示框、盔甲架、画、生物）不存在于方块容器里，不会被放置。

## 实测数据

| 蓝图 | 尺寸 | 方块数 |
|---|---|---|
| 中世纪钟楼 | 16×35×16 | 1450 |
| 曲奇店 | 33×35×44 | 3872 |
| 大教堂 | 133×53×76 | 未放置 |
| 白塔天守阁 | 82×68×79 | 未放置 |
| 欧式酒馆 | 73×74×52 | 未放置 |

放置速度约 160 方块/tick，3872 方块不到 1 秒。
