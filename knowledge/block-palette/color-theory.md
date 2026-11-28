# Color Theory

> 学习日期：2026-11-28。来源：minecraft.pl Block Palette、Minecraft Wiki
> Tutorial:Color palette、BlockBlend、Astroworld palette guide、MCToolbox /
> GoFeDaKo / YapDB。HEX 值只是参考，实际以游戏内纹理/光照/资源包为准。

## Palette 模型

- 一套 palette 用 **3–5 个主方块**，覆盖五种角色：
  1. 主色（大面积）
  2. 深色辅助（阴影/墙脚/凹处）
  3. 纹理/层次（变体、裂石、苔藓）
  4. 边框/细节（梁、柱、窗框）
  5. 一个暖色点缀（红/金/橙，<10%）
- 主色占 50–70%；点缀 <10% 可见面；不要超过 5–6 种“材质”。
- **深度来自明度差，不是颜色数量**；深色放在凹处/屋檐下/墙脚。
- 楼梯、半砖、墙可以填充角色，不增加颜色种类。

## 颜色家族

- 石系：stone bricks / cobblestone / andesite / tuff / deepslate。
- 白系：white concrete / calcite / polished diorite / diorite / quartz。
- 木系：oak / spruce / dark oak / birch（一栋建筑主体只用一种木色）。
- 暖色系：terracotta 家族（white/light gray/gray）、红砖、砂岩。
- **同一栋建筑不要混暖色陶瓦和冷白混凝土/方解石做大渐变**：色相（暖粉 vs 冷白）
  和纹理（粗糙 vs 平滑）都会跳。要用就整栋统一暖色或冷色。

## 中世纪 / Tudor 配色

- 框架：dark oak log（stripped 干净 / unstripped 粗犷），做柱、横梁、斜撑。
- 填充：**white concrete** 或 **white terracotta**（同一栋只选一种；村庄可整栋
  换另一种做变化）。
- 石基：cobblestone / stone bricks，约 15% mossy/cracked。
- 屋顶：spruce / dark oak / deepslate，深色、陡坡。
- 酒馆：灯笼、木桶、桌子、旗帜；不要火把。
- 参考 BlockBlend 的中世纪 palette 和 Astroworld 的“base + darker secondary +
  texture + trim + warm accent”。

## HEX 参考（近似值）

| 方块 | HEX（来源近似） | 用途 |
|---|---|---|
| smooth quartz | #EDE6E0 | 高光/干净白 |
| quartz bricks | #EBE5DE | 白墙变体 |
| white concrete | 最亮平白 | 白墙主色 |
| calcite | 近白（#E0DFD8 附近） | 第一层旧 |
| polished diorite | #C5C5C6 | 浅灰旧/水渍 |
| diorite | #C0C0C0 | 斑点灰/最脏 |
| andesite | ~#8A8A8D | 石基/更深阴影 |
| white terracotta | ~#D1B1A1 | 暖白灰泥 |
| light gray terracotta | ~#876B62 | 暖灰褐旧（跳色大） |
| smooth sandstone | #E0D6AA | 发黄旧灰泥 |
| stone bricks | #7A7A7A | 石基/烟囱 |

> 这些 HEX 来自网页/搜索结果，部分未在本服逐块验证；只用于排序和筛选，
> 实际效果必须看游戏内截图。

## 测试与光照

- 先做 5×5 / 10×10 小样；白天、夜晚、火把/灯笼光各看一次。
- 同一方块在阴影、水下、火把光下观感不同；白墙在阴影里会偏灰。
- 资源包/mod 可能改变纹理；以本服实际画面为准。

## 常见错误

- 颜色太多/没有主色 → 杂乱。
- 没有明度差 → 远看糊成一片。
- 点缀铺太大 → 喧宾夺主。
- 跨材质家族混渐变 → 过渡突兀（本服酒馆白墙的返工原因）。
- 只看 HEX 不看纹理 → 数值接近但游戏里质感冲突。
- 忽略光照 → 白天好看，夜晚/阴影里脏。
- 好 palette 也救不了一面完全平的墙——要加凹凸/屋檐/装饰。

## 来源

- https://minecraft.pl/en/guides/building-guides/block-palette
- https://minecraft.wiki/w/Tutorial:Color_palette
- https://blockblend.app/guides/medieval-palette-guide
- https://guide.astroworldmc.com/how-to-choose-a-block-palette
- https://mctoolbox.net/minecraft-block-palette
- https://gofedako.com/tool/palette/
- https://yapdb.com/minecraft/palettes/new/
