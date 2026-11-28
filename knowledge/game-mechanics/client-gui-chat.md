# 客户端 GUI / 聊天

> 验证环境：Minecraft 26.3（Fabric/modded）、JsMacros Reloaded 2.2.1。
> 验证日期：2026-11-21 ~ 2026-11-28。

## 聊天

- MCP 的 `chat` 工具**只在本机显示**，其他玩家看不到；服务器聊天用 `Chat.say`。
- 读聊天历史（在普通脚本线程，不要在 mainThread）：
  ```js
  const h = Chat.getHistory();
  const n = h.getRecvCount();
  h.getRecvLine(i); // i = 0 是最新
  ```
- 每条消息带 `creationTick`，可用于判断新消息/去重。
- 玩家消息要及时回复；开始行动/停止前先读最新聊天。

## 界面 / 屏幕

- `Minecraft` 上没有 `setScreen`，当前界面保存在 `mc.gui`（私有字段）：
  ```js
  const f = mc.getClass().getDeclaredField('gui');
  f.setAccessible(true);
  const gui = f.get(mc);
  gui.screen();        // 当前 Screen
  gui.setScreen(null); // 关闭
  ```
- `Hud.getOpenScreenName()` 返回当前界面标题（如“游戏菜单”、“Crafting Table”）。
- 单人游戏失去焦点会弹暂停菜单（`options.pauseOnLostFocus`）；多人服务器上
  菜单开着世界仍继续运行。
- `KeyBind.pressKey('key.keyboard.escape')` 在窗口有焦点时可靠；无焦点时可能无效。
- 玩家正在操作菜单时**不要抢屏幕/关界面**（曾误关过 Sodium 设置）。

## 性能

- 窗口失焦时 Dynamic FPS 会降到 1 FPS，但脚本仍可执行；不要误判为卡死。
- 截图可能因 1 FPS 模糊；先 `/tp` 到地面/平台并 `lookAt`，必要时等几帧。
