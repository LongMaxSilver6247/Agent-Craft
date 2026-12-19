> **[已合并 — 2026-12-19]** 本仓库的机器可读数据实际在根目录 `analysis/`（`block_catalog.tsv`、`block_geometry.tsv`、`role_index.md`），生成脚本在 `tools/`；口径说明见 `../../block-palette/README.md` 与 `fundamentals/texture.md`。本文件仅留作对照。

# Data Directory

把机器生成的数据放在这里，例如：
- `block_catalog.tsv`
- `block_geometry.tsv`
- `texture_metrics.tsv`
- `block_role_stats.tsv`
- `material_swatch_measurements.csv`

数据文件应附带：
- Minecraft 版本；
- 资源包版本；
- 生成脚本及版本；
- 生成日期；
- 字段定义；
- 缺失值含义；
- 统计口径。

不要只保存最终表格而丢弃脚本和参数。
