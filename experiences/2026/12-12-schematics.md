# 2026-12-12 — 用 Litematica 蓝图放置建筑

玩家装了 Litematica + MaLiLib，在 `schematics/` 放了 22 个 `.litematic`，
让我试试能不能照着蓝图把建筑放出来。目的是替代"看图复刻"——
识图不可靠，直接读数据可靠。

## 结论

能放。路线是：**Litematica 当解析器，我自己发 `setblock`**。

已放置：
- `中世纪钟楼` 16×35×16，1450 方块，放在 (1200, -42, 100)。
- `曲奇店` 33×35×44，3872 方块，放在 (1250, -42, 110)。

截图：`screenshots/2026-12-12-schematics/`（11、12、16 是有效图）。

## 走过的弯路

1. **第一条路是 `LitematicaSchematic.createFromFile` + `placeToWorld`**。
   返回值 `true`，`World.getBlock` 也读得到方块，但**画面里始终没有**。
   后来才确认它只写了客户端：不渲染、`/fill air` 也删不掉，
   因为服务端本来就是空气、不产生方块更新。这就是"幽灵建筑"。
2. **第二条路是模组自己的分块粘贴任务**
   （`TaskPasteSchematicPerChunkCommand` + `TaskScheduler`）。调度成功，
   但没有落到世界。原因未查明，记为 UNVERIFIED。
3. **还误判过一次"渲染 bug"**：其实是我把塔放在 y=-32，而这片地面在
   **y=-43**，整栋悬空 11 格。天上那座"浮空塔"是真的浮空。
   这个世界不是全域平坦——x≈1105 是 -33，x≈1200 以东是 -43。
4. **pitch 符号**：Minecraft 里正 pitch 是低头。前面好几张"什么都没拍到"
   的截图，是因为我用 `pitch 18` 在拍地面。抬头要负值。

## 有效的调用链

```
mcp.mainThread: LitematicaSchematic.createFromFile(Path, '文件.litematic')
  → sch.getAreaPositions()            // Map<regionName, BlockPos 偏移>
  → sch.getSubRegionContainer(name)   // 参数是名字，不是下标
  → container.get(x, y, z)            // BlockState
  → BlockStateParser.serialize(state) // 'minecraft:stone_stairs[facing=..]'
  → setblock ...
```

脚本落在 `tools/place_schematic.js`，接 `args`：`{file, x, y, z}`。
细节与坑都记在 `knowledge/game-mechanics/litematica-schematics.md`。

## 已知缺口

- 只写方块状态，没有 block entity NBT：告示牌文字、箱子内容、旗帜图案会丢。
  曲奇店、钟楼这类建筑没有明显受影响，但商店类蓝图大概率有。
- 实体（展示框、盔甲架、画）不会被放置。
- 大件（大教堂 133×53×76、白塔天守阁 82×68×79、欧式酒馆 73×74×52）
  还没试，机制相同，风险主要在方块量和 NBT。

## 下一步

- 需要的话补上 block entity NBT（`getBlockEntityMapForRegion` + `/data merge block`）。
- 放之前统一先探地面高度，并把目标区域清空，避免叠在旧建筑上。
