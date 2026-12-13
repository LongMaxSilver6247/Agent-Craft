# 角色反查表（role index）

> 正向词条回答"这个方块能干什么"；反查表回答"我要这个效果，能用哪些方块"。
> 由 `tools/role_index.py` 从 `analysis/block_catalog.tsv`（1022 种方块）生成，
> 输出在 `analysis/role_index.md`。

## 分类规则

### 纹理类（贴图数值）

| 类 | 判据 | 视觉后果 |
|---|---|---|
| `flat` 平 | edge ≤ 40 且 run ≥ 3.5 | 远看是一个面，适合大面积 |
| `crushed` 碎 | edge ≥ 45 且 run ≤ 2.0 | 远看是噪点，适合小面积/做旧 |
| `mid` 中间 | 其余 | 过渡层 |

### 明度与色系

- 明度：`dark` L<70；`mid` 70–160；`light` ≥160。
- 色系：饱和 <8 记 `neutral`；否则按色相分 red/orange/yellow/green/cyan/
  blue/purple/pink，查询时 `warm` = red/orange/yellow/pink，`cool` = 其余有色。

### 角色（形状 + 高度带）

高度带是语料里该方块出现的相对高度（低/中/高），不是它"应该"在哪。

| 角色 | 判据 |
|---|---|
| `thin` 薄墙/门窗 | 形状 thin/pane（活板门、门、玻璃板） |
| `rail` 栏杆/栏板 | 形状 fence/wall/bars |
| `floor` 铺地 | 形状 carpet |
| `stairs` 坡面/线脚 | 形状 stairs |
| `slab` 楼板/压顶 | 形状 slab 且高处 <30% |
| `roof` 屋面/檐口 | 形状 slab 且高处 ≥30%，或整块且高处 ≥30% |
| `base` 基座/勒脚 | 整块且低处 ≥60% |
| `wall` 墙体/填充 | 整块且中部 ≥45% |
| `trim` 通体线脚 | 整块且低/中/高三段都 ≥15% |

候选排序按**被多少栋建筑使用**（文件数），再看总摆放数——一栋巨型建筑会
把总量拉高，跨建筑的复现更能说明它是通用材料。

## 查询

```bash
python tools/role_index.py --role base --texture crushed --top 12
python tools/role_index.py --role wall --color warm --value light
python tools/role_index.py --role roof --texture flat
python tools/role_index.py --role thin --top 15
python tools/role_index.py --write-md analysis/role_index.md
```

默认过滤：`min_count 200`、`min_files 2`、只保留建材（白名单 + 功能方块黑名单，
排除树叶/草/地形）。加 `--include-nonmaterial` 可看全部。

## 三个查询的实际结果（2026-12-13）

### 碎面基座（`base` + `crushed`）

圆石、安山岩、闪长岩、方解石、平滑砂岩、抛光闪长岩、砂岩、苔石圆石、凝灰岩。
适合勒脚、墙脚做旧、体块对比。

### 平坦大面（`flat` × 明度）

- 深色：深色橡木木板、深板岩瓦。
- 中明度：去皮云杉原木、石头、抛光安山岩、深板岩砖。
- 浅色：平滑石英、去皮白桦原木、白色混凝土粉末。

### 暖色墙（`wall` + `warm`）

丛林木木板、去皮橡木、花岗岩、金块、黄色染色玻璃、去皮红树原木、樱花木板。

## 已知偏差

- 高度带是**语料相关性**：一个方块被大量放在低处，可能是它适合基座，也可能
  只是这批作者都这么用。反查表给的是"别人怎么用"，不是物理约束。
- **第二次实战暴露的偏差**：高度带角色会给木构误分类。云杉木板在语料里
  64% 在低处，被归为 `base`；但山间驿站的二层木构用它很合适，
  `wall + warm` 根本查不到它。二层木构要按材质族（`planks` / `_log`）单独查，
  不要只依赖角色。
- 白名单/黑名单是启发式：`redstone_lamp` 这类功能方块被排除，但一些装饰性
  功能方块仍可能漏进来，例如发光方块会被当作"亮色材料"。
- 只统计了形状与高度，没有统计"和什么相邻"。相邻关系（例如活板门竖在开口里）
  要用 `tools/block_roles.py` 单独查。

## 相关

- 正向词条与证据：`block-roles.md`
- 全量数据：`analysis/block_catalog.tsv`
- 生成物：`analysis/role_index.md`
