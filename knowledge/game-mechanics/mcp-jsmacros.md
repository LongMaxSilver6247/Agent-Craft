# MCP / JsMacros 基础

> 验证环境：Minecraft 26.3（Fabric/modded）、JsMacros Reloaded 2.2.1、
> Minecraft MCP 0.5.0。验证日期：2026-11-21 ~ 2026-11-28。

## 执行

- `execute({code})` 跑短脚本；`execute({file})` 跑文件（相对 MCP 工作目录）。
- `wait_ms` 只是等待上限；到点后脚本继续跑，返回 task ID。
- `console.log` / `print` 的输出由 `read_output({task})` 读取；一个 task 只用一个 reader。
- `stop({task})` 停止任务并执行 `mcp.track` 注册的清理；不传 task 停止全部。
- `keep_alive` 保留上下文；默认 false。
- 任务 ID 在 running/active 期间要保留，方便读取输出/停止。

## 线程模型

- `mcp.mainThread(fn)`：游戏线程操作；回调必须短（会被约 5 秒 watchdog 限制）。
- `Client.waitTick(n)` 只能在脚本主体里用，不能在 mainThread 回调里用。
- 顶层不能使用 `await`（会 SyntaxError）；写同步脚本。
- 简单 getter（坐标、背包、方块查询）可以直接在脚本线程读；
  会改变游戏状态的操作用 mainThread。
- **不要在 mainThread 里读 `Chat.getHistory()`**（会触发 watchdog）。
- `mcp.track(obj, 'methodName')` 注册任务结束时的清理（如 Baritone 的
  `onLostControl`）。

## 稳定性

- 长任务拆分批；每批之间 `Client.waitTick(1-3)`。
- 出错时先看 task 的错误/堆栈，再决定重试/停止。
- MCP 桥接断开时（如 `ECONNREFUSED`）报告玩家检查 `/mcp` 或 F8。
