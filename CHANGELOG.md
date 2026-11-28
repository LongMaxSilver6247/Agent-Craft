# CHANGELOG

## 2026-11-28 — 旧文件归档（本地）与 README 对齐

**原因**：用户要求把旧文件归档到 `archive/`，只保留在本地，不上传 GitHub；
GitHub 仓库名为 Agent-Craft，README 标题需要对齐。

**变更**：
- 旧文件（`GAME_KNOWLEDGE.md`、`SESSION_LOG.md`、`AGENT_RULES.md`、
  `ARCHITECTURE_KNOWLEDGE.md`、`HOUSE_DESIGN.md`）移到
  `D:\AgentCraft\archive`（仓库外）。
- README/CHANGELOG 更新；`.gitignore` 增加 `archive/` 防护；README 标题
  改为 Agent-Craft，并注明本地 checkout 路径。

**Git**：本地 commit；origin 已配置为
`https://github.com/LongMaxSilver6247/Agent-Craft.git`，尚未 push；
GitHub 认证待用户确认。

## 2026-11-28 — v0.1.0 仓库结构初始化

**原因**：用户要求把原来的三个平面文件（`GAME_KNOWLEDGE.md`、`SESSION_LOG.md`、
`AGENT_RULES.md`）改为 `skills / knowledge / memory / experiences` 结构；避免把
每次游戏总结直接写进 Skill，保持 Skill 的稳定性和可复用性。

**变更**：
- 新建 `README.md`、`.gitignore`、`CHANGELOG.md`。
- `skills/`：minecraft-building / minecraft-exploration / minecraft-survival /
  minecraft-social。只放稳定流程；每日总结不进 Skill。
- `knowledge/architecture/`：proportions / roofs / decoration。
- `knowledge/block-palette/`：color-theory / gradients。
- `knowledge/game-mechanics/`：mcp-jsmacros / client-gui-chat / inventory-crafting /
  block-interaction / baritone / world-query / commands。
- `memory/`：identity / long-term-goals / relationships / important-events。
- `experiences/2026/`：迁移 2026-11-21、2026-11-22、2026-11-28 的经历
  （早期河边木屋、物资目标/9×11 木屋、五重塔/酒馆/做旧返工/建筑学习与
  白墙重做）。
- 旧三文件与 `ARCHITECTURE_KNOWLEDGE.md` 已归档到本地 `D:\AgentCraft\archive`
  （不在本仓库中，不会上传），不再更新。

**未做**：GitHub 远端配置与 Push——等用户提供仓库信息后再做；Push 前需用户确认。
