# Block States：方块状态

## 原则

方块 ID 不足以唯一确定方块外观。必须记录完整状态以及可能影响模型的邻居条件。

## 常见状态维度

- `facing`：朝向；
- `axis`：轴向；
- `half`：上半/下半、顶部/底部；
- `open`：开合；
- `hinge`：门铰链侧；
- `shape`：楼梯内外角等形状；
- `waterlogged`：含水状态；
- `north/east/south/west`：连接方向；
- `up`：顶部连接或柱芯状态；
- 其他方块专属属性。

具体状态名称以目标 Minecraft 版本的实际注册数据为准。常见方块的状态见 `../../architecture/how-blueprints-are-built.md` 与本项目 `analysis/block_geometry.tsv`。

| 方块 | 重要状态 |
|---|---|
| 楼梯 | Facing、Half、Shape、Waterlogged |
| 半砖 | Type、Waterlogged |
| 活板门 | Facing、Open、Half、Powered |
| 门 | Facing、Half、Hinge、Open、Powered |
| 栅栏 / 铁栏杆 / 玻璃板 | 各方向连接状态 |
| 墙 | 各方向连接、高度、Up |

## 分析步骤

1. 从 blockstates 文件读取状态组合和模型映射。
2. 解析模型父链、旋转和元素几何。
3. 检查相邻方块是否改变模型。
4. 在游戏中摆出代表性状态。
5. 为每种不同几何状态建立截图和记录。

## 状态等价类

如果多个状态最终映射到相同模型和相同变换，可以归为同一几何等价类；但若方向性贴图、连接逻辑或光照效果不同，仍需保留状态差异。

已测例（`spruce_trapdoor`，16 个状态 → 6 种几何）：`open=true` 竖直薄板、`open=false` 水平薄板，`facing` 只决定竖板贴哪一面、不能判断竖横。精确顶点盒见 `../block-geometry.md`。

## 注意

不要把 `facing` 直接解释成"板面朝向"或"薄片法线"，除非已通过模型坐标验证。状态语义必须结合实际模型映射。
