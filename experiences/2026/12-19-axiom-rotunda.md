# 2026-12-19 — 用 Axiom API 搭建圆顶观景亭（Rotunda）

玩家装了 Axiom 6.2.1，问能不能用、用 Axiom 还是游戏指令方便，并让用 Axiom 搭点东西。

## 接口验证

- 通过 JsMacros `Java.type` 直接调 Axiom：`AxiomClient.isAxiomActive()=true`，
  权限 ALL/EDITOR/BUILD/CHUNK/TOOL/CAPABILITY 全部放行。
- 测试 1：`BlockBuffer` + `RegionHelper.pushBlockBufferChange` 在空地放 3×3
  金块/石英，读回一致；`Dispatcher` 历史 +1；反射调用
  `Dispatcher.undo(false,false,false)` 后全部撤销，历史位置 -1。
- 测试 2：提交时第 4 个参数传 `HistoryEntry.MODIFIER_CAN_BE_UNDONE_INGAME (8)`，
  Axiom 的 `UserAction.UNDO.call(null)` 也能撤销（历史位置 -1、方块归 air）。
- 教训：
  - 26.3 里铜块在 `Blocks` 类里是 `WeatheringCopperCollection`（`COPPER_BLOCK` /
    `CUT_COPPER`），没有 `OXIDIZED_COPPER` 字段；取 BlockState 统一走
    `BuiltInRegistries.BLOCK.getValue(Identifier.fromNamespaceAndPath(...))`。
  - `EditorUI.enable()` 能开（`isActive=true`），但 ImGui 覆盖层 MCP 截图抓不到，
    而且会把客户端窗口变成 250×390；`disable()` 后恢复 854×480。脚本施工不依赖 GUI。

## 建筑：古典石英圆顶观景亭

位置：中心 `(2356, 430)`，空草坪；半径 10 基座，直径 21；总高约 22 格（地面顶 -42
到金顶灯 -20）。截图 `screenshots/2026-12-19-axiom-rotunda/`：
01 东北 3/4、02 室内仰视、03 室内平视、04 北侧地面。

- **基座/地面**（Axiom 批 1，854 块）：
  - y=-42 圆盘 r≤10：外圈 r>9 用 quartz_bricks，内部 smooth_quartz；
  - y=-41 圆盘 r≤8：外圈/内环/中心 3×3 用 quartz_bricks 做拼花，正中心 1 块
    gold_block（吊灯正下方）；其余 smooth_quartz；
  - 地面 y=-43 换草：r 11.4–13.6 的 polished_andesite 环道 + 四条 ±x/±z 宽 2 的
    引道（伸到 r=20）；
  - r 10.2–11.3 花环：按哈希混种 cornflower(28%) / oxeye_daisy(24%) /
    azure_bluet(12%) / short_grass(36%)（蓝白花配石英+铜绿）；
  - 4 个对角 (±12,±12) 石灯柱：smooth_quartz 基座 + quartz_pillar + lantern。
- **柱与檐**（Axiom 批 2，720 块）：
  - 8 根柱在 (±7,0),(±5,±5),(0,±7)：y=-40 quartz_bricks 柱础，
    y=-39..-35 quartz_pillar[axis=y]，y=-34 smooth_quartz 柱头；
  - 额枋 y=-33 盘 r≤8（外圈 quartz_bricks + 内 smooth_quartz）；
    饰带 y=-32 盘 r≤8 全 quartz_bricks；挑檐 y=-31 盘 r≤9 smooth_quartz；
  - 5 盏吊灯（中心 + 半径 4 四向）y=-34 lantern[hanging=true]；
  - 4 张低凳：距中心 4 格四向、3 格长、smooth_quartz_slab[type=bottom]。
- **铜绿圆顶**（Axiom 批 3，842 块）：
  - 半球：球心 y=-30，R=7，层 y=-30..-24 按 r=sqrt(49-dy²) 填圆；
    y=-23 顶心 1 块；
  - 主材 oxidized_copper；8 条肋（dx=0 / dz=0 / |dx|=|dz|）用 oxidized_cut_copper；
  - 顶饰：y=-22 gold_block，y=-21 lantern[hanging=false]。
- 全部通过 Axiom：3 条命名历史（"Axiom rotunda: site/frame/dome"，modifier=8），
  历史位置 0→1→2；未使用任何 `/setblock`/`/fill`。

## 结论

- Axiom 适合批量结构 + 需要历史撤销；游戏指令适合零散几块或复杂 block state 小修补
  （或者服务端没 Axiom 时）。这次 2400+ 块用 Axiom 三次提交完成，读回全部正确。
- 脚本见 `tools/axiom_rotunda.js`；接口细节见 `knowledge/game-mechanics/axiom.md`。

## 可改进

- 圆顶按整格圆填充，边缘有台阶锯齿；要更圆可改在边缘混用 oxidized_cut_copper_slab。
- 柱子 1×1 偏细、柱头没有外扩；可加一圈柱头半砖/楼梯增加厚重感。
- 室内 5 盏吊灯略多，可减到 1 大 4 小（或只留中心）。
