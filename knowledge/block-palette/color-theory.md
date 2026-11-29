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

## 2026-11-28 三栋 9×9 小屋对照（实操）

在同一片空地上并排建三栋同样结构（9×9、坡屋顶、门/窗/山墙相同）的小屋，
只换墙面 palette，直接比较：

| 小屋 | 墙面 | 比例/做法 | 结果 |
|---|---|---|---|
| A 冷白灰泥 | white_concrete / calcite / polished_diorite / diorite | 行 -31/-30/-29 约 40%/26%/16% 变体；山墙 20–25% | 远看仍是白墙，近看有灰白旧痕；暗色木框会吃掉不少白面 |
| B 暖白灰泥 | white_terracotta / light_gray_terracotta / gray_terracotta | 底层约 28%、中层 20%、上层 13%；只用陶瓦家族 | 暖奶油色，与 A 的冷白区分明显；light gray 明度跳，放在底部/边缘 |
| C 石屋 | stone_bricks / cobblestone / andesite / mossy / cracked / polished_andesite | 底部 cobble+mossy，往上 stone bricks+andesite；5–6 色 | 整体像一个石系，纹理有层次；底部湿、顶部干净 |

- 结构相同、只换 palette 时，差异最直观；这是练 block palette 的好办法。
- 同一栋只用一种家族：A 冷白矿物系；B 暖陶瓦系；C 石系；没有跨家族混色。
- 主色仍占 65–80%；变体 20–30%；暗色木框是“线”，不要把白墙切得太碎
  （A/B 山墙中央立木+横梁让白面偏小，下次可减梁/加白山墙面积）。
- 门前路同系 palette：stone bricks 65% / cobblestone 20% / andesite 10% / gravel 5%。

## 2026-11-29 Snarple 视频笔记（待验证）

来源：Snarple《Minecraft Color Theory Explained (Beginners Guide)》
（https://www.youtube.com/watch?v=jrCNMHACGik，字幕转写 2026-11-29）。
以下为视频观点，尚未在本服逐条验证。

- **Minecraft 是屏幕颜色**：方块最终以 RGB 像素显示，应按 RGB 加色模型
  思考；RGB 互补对是红-青、绿-品红、蓝-黄。RYB 是画家减色模型，
  CMYK 是印刷减色模型；三者用途不同，不要混用。
- **Hue / Value / Saturation**：色相是“什么颜色”，明度是亮暗，
  饱和度是纯度；白、灰、黑是无彩色（achromatic）。
- **8 种配色方案**：互补、分裂互补、三角、邻近、四角（双互补）、
  五角、多色、单色；另有灰度与冷暖。
- **渐变先排序**：用取色器按 hue→value→saturation 排序；缺中间色时找
  “同明度、同饱和度、色相居中”的块，不要用一个很灰/很脏的块过渡；
  破坏一致性的块直接删掉，哪怕少一个颜色。
- **Itten 七对比**：色相、明暗、冷暖、互补、同时对比、饱和度、
  面积比例（contrast of extension）。
- **Color context**：同一个颜色换背景会变；调色板好看不代表放进建筑好看。
- 视频观点：solid palette 约等于 70% 的观感（作者经验，未经本服验证）。

对白/灰墙的启示：无彩色墙没有色相对比，只能靠明度、饱和度、面积对比；
加 <10% 暖色点缀通常比继续堆灰白块更有效。

## 来源

- https://minecraft.pl/en/guides/building-guides/block-palette
- https://minecraft.wiki/w/Tutorial:Color_palette
- https://blockblend.app/guides/medieval-palette-guide
- https://guide.astroworldmc.com/how-to-choose-a-block-palette
- https://mctoolbox.net/minecraft-block-palette
- https://gofedako.com/tool/palette/
- https://yapdb.com/minecraft/palettes/new/
