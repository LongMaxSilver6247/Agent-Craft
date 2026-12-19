# Axiom（客户端建筑 mod）用法与脚本接口

> 安装：`Axiom-6.2.1-for-MC26.3.jar`（profiles/Olivia/mods）。
> 验证日期：2026-12-19（Minecraft 26.3，多人局域网单人生存/创造世界，OP/cheats 开启）。
> 验证方式：JsMacros Reloaded 通过 `Java.type` 直接调用 Axiom 类。

## 状态检查

```js
const AC = Java.type('com.moulberry.axiom.AxiomClient');
const Perm = Java.type('com.moulberry.axiom.restrictions.AxiomPermission');
AC.isAxiomActive();          // true = 服务端握手成功且当前模式允许
AC.hasPermission(Perm.BUILD); // EDITOR / BUILD_PLACE / CHUNK / TOOL / CAPABILITY ...
String(AC.serverConfig);      // 服务端支持的包：set_block, set_buffer, tick_blocks, upload_blueprint ...
```

- 客户端需要同时在服务端有 Axiom（单人/局域网内置服务端会自动加载）；否则
  `isAxiomActive=false`，聊天栏提示原因，可试 `/whynoaxiom`。
- 客户端命令：`/axiomconfig`、`/pos1`、`/pos2`、`/axiomtogglecapability <cap>`、
  `/axiomenablecheats`（仅单人）、`/axiomintro`、`/axiomdocs`、`/whynoaxiom`。
- 默认键位：`Right Shift` 开关编辑器 UI，`Left Alt` 上下文菜单，`0` Builder Tool 槽位，
  `R` 切换 replace 模式；能力开关默认未绑定。

## 脚本批量放置（推荐，带 Axiom 历史/撤销）

原理：构造 Axiom 的 `BlockBuffer`（绝对世界坐标 → BlockState），再用
`RegionHelper.pushBlockBufferChange` 提交；Axiom 负责打包/同步/历史记录。
单人/局域网且 dispatch 队列为空时走直接更新路径，非常快。

```js
const BuiltInRegistries = Java.type('net.minecraft.core.registries.BuiltInRegistries');
const Identifier = Java.type('net.minecraft.resources.Identifier');
const BlockBuffer = Java.type('com.moulberry.axiom.world_modification.BlockBuffer');
const RegionHelper = Java.type('com.moulberry.axiom.utils.RegionHelper');
const BlockPos = Java.type('net.minecraft.core.BlockPos');
const Dispatcher = Java.type('com.moulberry.axiom.world_modification.Dispatcher');
const HE = Java.type('com.moulberry.axiom.world_modification.HistoryEntry');

// 1) 取 BlockState（推荐用注册表，别用 Blocks 常量：26.3 里铜块是 WeatheringCopperCollection）
function state(id, props) {
  const b = BuiltInRegistries.BLOCK.getValue(Identifier.fromNamespaceAndPath('minecraft', id));
  let s = b.defaultBlockState();
  const def = b.getStateDefinition();
  for (const k in (props || {})) {
    const p = def.getProperty(k);          // e.g. facing / half / type / axis / hanging
    s = s.setValue(p, p.getValue(String(props[k])).get());
  }
  return s;
}

// 2) 填缓冲：绝对坐标；同一格后写覆盖先写
const buf = new BlockBuffer();
buf.set(2356, -42, 430, state('smooth_quartz'));
buf.set(2356, -40, 430, state('smooth_quartz_slab', {type: 'bottom'}));
buf.set(2356, -34, 430, state('lantern', {hanging: 'true'}));

// 3) 提交（必须在主线程）。第 4 个 int 是 HistoryEntry 的 modifiers：
//    传 HE.MODIFIER_CAN_BE_UNDONE_INGAME (=8) 才能用快捷键/CallAction 撤销。
mcp.mainThread(function () {
  RegionHelper.pushBlockBufferChange(buf, new BlockPos(2356, -42, 430),
    'Axiom rotunda: site', HE.MODIFIER_CAN_BE_UNDONE_INGAME, null);
});
Client.waitTick(10);
Dispatcher.getHistoryPosition(false); // 最新条目位置
Dispatcher.getHistoryDataCount();     // 历史条数
```

- BlockState 属性值：枚举/布尔用字符串（`'north'`,`'true'`）；整数属性同理转字符串。
- 一次 Buffer 可放几千块；脚本里按结构分 3–4 次提交，历史里就是多条可撤销记录。
- 验证读回：直接 `World.getBlock(x,y,z).getId()` / `.getRaw().toString()`。
- 撤销/重做：
  - `UserAction.UNDO.call(null)` / `REDO.call(null)`（要求条目带
    `MODIFIER_CAN_BE_UNDONE_INGAME`，且编辑器未激活时参数组合会变）；
  - 或反射调用私有 `Dispatcher.undo(boolean,boolean,boolean)`：
    `undo(false,false,false)` 只撤销不选中、不依赖 UI；测试用这个最稳。
- 删除/替换：在同一个 Buffer 里 `set(..., state('air'))` 即可（空状态可用注册表 `air`）。
- BlockBuffer 的 key 按 16×16×16 扇区组织，跨区块/未加载区块会走
  `requestChunkData` 异步路径，需要多等几 tick；脚本批量施工前靠近现场或先
  确保区块已加载，读回验证。

## 编辑器 UI 与能力

- `EditorUI.isEnabled()/isActive()`，`EditorUI.enable()/disable()/toggleEnabled()`。
- Axiom 6 的编辑器 UI 是 ImGui（`EditorUI` 里 `imguiRenderer`），用 `enable()` 打开后
  `isActive=true`，但 MCP framebuffer 截图抓不到该覆盖层；实测 toggle 还会让客户端
  `getWindow()` 尺寸变成 250×390，`disable()` 后恢复原尺寸（854×480）。因此
  **脚本施工不要依赖 GUI**，直接走 BlockBuffer/RegionHelper；GUI 留给玩家自己用。
- 可用能力/权限名（`AxiomPermission`）：ALL、EDITOR、EDITOR_USE、BUILD、BUILD_PLACE、
  BUILD_SECTION、BUILD_NBT、CHUNK、CHUNK_REQUEST、TOOL、CAPABILITY、BLUEPRINT、
  ENTITY、ANNOTATION、BULLDOZER、REPLACE_MODE、FAST_PLACE、INFINITE_REACH、NO_CLIP 等。
- `AxiomClient.serverConfig` 的 supportedServerboundAxiomPackets 里有
  `set_block / set_buffer / tick_blocks / upload_blueprint / request_blueprint / ...`。

## 与游戏指令（setblock/fill）的分工

| | Axiom BlockBuffer | 游戏指令 `/setblock` `/fill` |
|---|---|---|
| 语法 | Java 对象 + 注册表 lookup + 属性 setValue | 字符串，自带 `oak_stairs[facing=north]` |
| 批量 | 一个 buffer 几千块，按扇区打包 | `/fill` ≤32768 格；setblock 逐条 |
| 撤销 | 原生历史/撤销/重做，条目可命名 | 无（要自己记回滚） |
| 协议 | Axiom 通道，服务端需安装 Axiom | 需 OP/命令权限 |
| 适用 | 大批量结构、需要可撤销的施工 | 零散几块、状态复杂的小修补 |

结论：**批量/要撤销用 Axiom 更方便；零散小改或没有 Axiom 服务端时用指令**。
