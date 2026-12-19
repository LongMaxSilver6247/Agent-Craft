> **[已合并 — 2026-12-19]** 方块词条与实测数据在 `../../block-palette/block-roles.md`、`block-geometry.md`，全量数据在 `analysis/block_catalog.tsv` 与 `analysis/block_geometry.tsv`（由本仓库工具测得，不是"用户提供"）。本文件仅留作对照。

# Block Catalog：方块词条索引

本文件是索引，不应堆放所有方块的完整数据。详细数值保存在 TSV/JSON，重要解释写入独立词条。

## 词条格式

```yaml
block_id: minecraft:example
display_name: "名称"
minecraft_version: "版本"
states_covered: ["..."]
geometry_source: "模型资源路径/分析脚本版本"
texture_source: "贴图路径/分析脚本版本"
corpus_source: "蓝图集合版本"
rule_type: HEURISTIC
verification: UNTESTED
scope: "适用条件"
evidence:
  - "截图或实验编号"
confidence: MEDIUM
```

## 建议索引字段

| 字段 | 说明 |
|---|---|
| block_id | 命名空间 ID |
| geometry_class | full / slab / thin / post / composite 等 |
| state_count | 状态数量 |
| geometry_variant_count | 几何等价类数量 |
| texture_metrics | 贴图统计引用 |
| corpus_count | 样本语料出现次数 |
| candidate_roles | 候选视觉角色 |
| verification | 验证状态 |
| evidence | 证据位置 |

## 当前已有样本

以下内容来自用户提供的既有分析摘要，未在本次生成中重新计算：

- spruce_trapdoor
- dark_oak_trapdoor
- oak_fence
- glass_pane
- stone_brick_slab
- stone_brick_stairs
- cobblestone_wall
- white_carpet
- oak_door

具体数据应迁移到独立词条或机器可读数据表，并保留原始截图和统计脚本。
