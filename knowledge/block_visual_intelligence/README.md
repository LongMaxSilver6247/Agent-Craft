> **[已合并 — 2026-12-19] 本目录不再维护，请勿在此更新。**
> 唯一入口：`../block-palette/README.md`；执行流程：`../../skills/minecraft-building/block-visual/SKILL.md`。
> 原文保留仅供对照；其中的"USER-PROVIDED / 用户已有总结"来源说明有误，已在 `../block-palette/README.md` 更正。

# Block Visual Intelligence（方块视觉智能）

这是一个面向 Minecraft 建筑 Agent 的方块视觉知识库初始框架。目标不是记忆固定搭配，而是建立：

**方块属性 → 空间关系 → 视觉效果 → 潜在建筑角色 → 游戏内验证**

## 使用原则

- `SKILL.md` 是入口和执行流程；其余文件按需读取。
- `fundamentals/` 保存可迁移的基础概念与分析方法。
- `analysis/` 保存从属性推断角色、从局部组合推断视觉效果的方法。
- `experiments/` 保存实验规程。
- `knowledge/` 保存具体方块、材料族和组件的已知结论。
- `data/` 保存机器可读数据；不要把完整 TSV/JSON 大表复制进 Markdown。
- `evidence/` 保存截图、蓝图来源、版本和实验记录。

## 重要边界

本仓库中的具体方块统计、测量值和案例，若来自用户已有总结，均标记为 `USER-PROVIDED`。它们不是本框架重新测量或独立验证的结果。跨版本使用前必须核对游戏版本、资源包、光影、渲染设置和模型状态。

## 推荐接入方式

把本目录作为一个 Agent Skill 目录，确保 Agent 的 Skill 加载器能够识别 `SKILL.md`。如果加载器只扫描特定目录，请将整个目录复制到对应的 skills 路径。

首次使用时只读 `SKILL.md`。遇到具体任务，再按其中的路由表读取相关知识文件。
