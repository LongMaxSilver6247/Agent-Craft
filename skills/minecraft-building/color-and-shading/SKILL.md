---
name: minecraft-building-color-and-shading
description: Choose block palettes by hue/value/saturation and shade walls with overlapping color layers instead of scattering blocks; use when a wall looks mottled, flat, or randomly textured.
---

# Color & Shading

> 状态：v0.2（2026-11-29，玩家认可 A 墙；已用于 9×9 小屋外墙）。
> 来源 Snarple 的两个视频 + 本服测试；核心方法见“墙面 Shading 工作法”。
> 配套 `../material-distribution/SKILL.md`（材料分区）与
> `knowledge/block-palette/`（配色资料）。

## 何时使用

- 选 palette、做墙面渐变/做旧；白墙发灰、渐变斑驳、Organic 像随机斑块。
- 材料分区（哪里放什么角色）先看 `material-distribution`；本 Skill 解决
  “用什么颜色、怎么过渡、怎么铺”。

## 核心认知

- Minecraft 最终是屏幕上的 RGB 像素：按 **RGB 加色模型**思考，
  不使用画家的 RYB 思维。RGB 互补对是红-青、绿-品红、蓝-黄。
- 每个颜色拆成 **Hue 色相 / Value 明度 / Saturation 饱和度**；
  白、灰、黑是无彩色（achromatic），没有色相，只能靠明度/饱和度/面积对比。
- **Texturing = Coloring**：建筑尺度上，方块的纹理在远处消失，只剩颜色。
  不要把方块当“材质”用，要把方块当颜色用；远处只看平均色。
- 对比决定可读性：Itten 七对比（色相、明暗、冷暖、互补、同时对比、
  饱和度、面积比例）+ color context（相邻颜色会改变观感）。
- 调色板好看 ≠ 放进建筑好看；必须在现场、按实际面积和邻居检查。

## 选 Palette

1. 先定配色方案：互补 / 分裂互补 / 三角 / 邻近 / 四角（双互补）/
   五角 / 多色 / 单色；另加灰度与冷暖。无彩色墙不要硬套色相方案。
2. 选 3–5 个方块，覆盖：主色、深色辅助、纹理/层次、边框/细节、
   一个暖色点缀（<10%）。
3. 按 **hue → value → saturation** 排序（取色器或可靠色值）；检查：
   - 相邻块的明度步是否均匀？
   - 中间块是否与两端同色相、同饱和度、明度居中？
   - 是否有“破坏一致性”的块（纹理/饱和度突变）？有就删掉，
     不要靠多放来救。
4. 同一栋只用一个材质家族；白墙不要跨冷暖家族混。

## 七对比检查（建造后）

- 色相：远看是否能区分主色/点缀？
- 明暗：有没有足够的 value 差？白墙 + 白灰容易糊。
- 冷暖：冷白墙是否有 <10% 暖色点缀？
- 互补：点缀是否与主色形成有意对比？
- 同时对比：灰色在旁边有颜色时会偏色；现场看，不要只看色板。
- 饱和度：纹理/斑点块是否在抢主体？
- 面积比例：小面积高饱和才跳；大面积高饱和会吵。

## Shading（本 Skill 的关键方法）

不要整行/整圈铺单一颜色；用“层叠 + 重叠”的 shading：

1. 定方向：上→下、对角、中心→外、局部污渍；允许斜向/不规则。
2. 定 3–4 个明度停点（L0 最亮 → L3 最暗），**暗层面积更小**。
3. 每个停点不是一条硬线：在边界 2–3 格宽的范围里混入相邻两个值。
4. 每层内部再混 1–2 个相邻明度的块，比例约 15–25%，不要均匀撒。
5. 形状可以不规则（圆、泪滴、方形），但必须连续、成簇；
   不允许孤立单块。
6. 退远看整体：远处只读平均色；如果远看糊成一片或像迷彩，
   删块/调面积，不要继续加块。

### 两种常用场

- **Directional shading（墙面色带）**：例如左上亮、右下暗；用
  `f = a*x + b*y` 定义明度场，按阈值分层，边界加 2–3 格抖动。
- **Stain shading（Organic 污渍）**：以底部/墙角/檐下为锚点，定义
  椭圆/泪滴距离场；外圈 L1（晕）、中圈 L2、核心 L3；核心最小、最暗；
  边界不规则、与白墙重叠。

### 颜色过渡的两条路

- 同时 tint/shade：把两端都提亮或压暗，让它们靠近。
- 找“同明度、同饱和度、色相居中”的中间块；不要用一个很灰/很脏的块过渡。

## 墙面 Shading 工作法（2026-11-29 玩家认可 A，v0.2）

玩家在 4 面 17×9 样板中选中 A（石砖 + 底部苔藓/黑石）。以后做非白墙默认用这套：

1. **选块**：3–4 个同色系、明度步均匀的块；可选 1 个更深的 accent
   （A 用 `blackstone`，比例 2–3%，只在最底部/最暗处；`deepslate` 夹在
   blackstone 与 cobblestone 之间做过渡）。
2. **定场**：先定一个连续明暗场（圆形光斑 / 对角 / 泪滴 / 方形）；
   不要逐格按概率换块。
3. **分层**：阈值切 3–4 层；主色 50–65%，辅助 ~30%，暗部/侵蚀 ~10%。
4. **过渡**：层内不随机；只在层边界 ±2–3 格内混相邻两色（3×3 粗簇）。
5. **侵蚀**：苔藓/黑石/深色只放底部、边缘、接缝；苔藓 <8%；黑石只在
   最底部暗带、比例小于 deepslate，不跑到顶部。深色端顺序必须是
   **blackstone → deepslate → cobblestone → andesite → stone_bricks**。
6. **深度**：墙就是墙，不加画框；需要 1 格凸出檐口/勒脚时再另做。
7. **检查**：远/中/近各看一次；远看像迷彩/随机斑块 = 场或噪声错了，
   先重做场，不要加更多块。

**已验证盘（A 石砖，2026-11-29 玩家修正）**：约 stone_bricks 54%、
andesite 22%、cobblestone 8%、deepslate 9%、mossy 5%、blackstone 2–3%；
deepslate 必须夹在 blackstone 与 cobblestone 之间。

### 尺度与变体强度（2026-11-29 玩家反馈）

- 小建筑（9×9 左右）：变体明度差要小；主色保持 80–90%，浅灰/深色只占
  5–10%，否则会像中间那间暖白小屋——light gray terracotta 太突兀。
- 中型（30×30）及以上：可以承受更强的明度对比；黑石/深板岩等深色端
  也只在底部。
- 强对比是资源，不要在小面积上全用掉。

## 施工流程

1. 先用 9×5 / 17×9 样板验证，不直接上整栋。
2. 写出每个停点的方块与比例（例如 L0 55%、L1 25%、L2 15%、L3 5%）。
3. 生成目标方块表；只对与当前不同的格子发 `setblock`（避免 no-op）。
4. 关 `send_command_feedback`，分批发送，结束恢复。
5. 近景 + 远景截图；远景必须能看到整体色块关系。
6. 记录：哪些块被删/加、边界宽度、比例；有效后再升级。

## 验证协议

同一面墙尺寸、同一套 palette，做 A/B：

- A：旧法（整行色带 / 随机斑块）。
- B：Shading 法（重叠层 / 污渍场）。

只改变“放置方式”，不改变尺寸与方块。如果同时换 palette，再做一组 C，
隔离“技术”和“选块”两个因素。观察：远看主体是否连续、边界是否自然、
暗块是否过重、是否有孤立单块。

## 验证记录

- 2026-11-29：建立 v0.1；首轮 17×9 样板（x=215/236/257, z=52）：
  - **S1 旧 palette + 对角 Shading**（white_concrete / calcite /
    polished_diorite / diorite）：白 51%、calcite 33%、polished 9%、
    diorite 7%。白→calcite 明度差太小，整体仍像“白墙 + 脏角”；
    diorite 纹理跳。结论：**palette 本身缺明度差时，shading 救不了**。
  - **S2 新 palette + 对角 Shading**（white_concrete / polished_diorite /
    smooth_stone / light_gray_concrete）：白 59%、polished 28%、
    smooth 9%、light gray 4%。明度阶梯清楚，底部暗角平滑，远看比旧
    Gradient 明显干净；少量 2×2 浅灰斑块仍偏孤立，下一步减少层内抖动。
  - **S3 新 palette + 污渍 Shading**：白 66%、calcite 17%、polished 15%、
    smooth 3%。底部大湿斑 + 右上雨痕 + 中下小斑，比旧 Organic 有层次；
    但核心只有 3 格 smooth_stone，仍偏淡，下一步加大核心/提高对比。
  - 施工失误：S3 先 `fill` 白底再对白色格 `setblock`，产生 101 条 no-op
    红字；下次先读 `World.getBlock`，或跳过与底色相同的格。
  - 首轮结论：选块（明度阶梯）优先于放置技巧；Shading 对“同色系、
    明度差足够”的 palette 有效；Organic 需要更大的暗核。仍为 v0.1，
    待第二轮/完整建筑验证。
  - 玩家反馈（2026-11-29）：S1/S2/S3 都造得不错；暂不建房子，先补结构设计、
    内饰设计等，一步一步来。本轮只证明“方向可行”，仍需更多验证。

- 2026-11-29：**第二组非白墙样板**（z=44；x=200/221/242/263；632 条命令）
  - 玩家指出小屋白墙像“随机撒块”；本轮改用**分区 + 固定特征簇**，
    不再逐格随机。
  - A 石砖 + 苔痕：主色 66%；底部苔藓带、两条竖向裂缝、3×2 安山岩簇；
    顶部干净。
  - B 原石 + 裂缝：cobblestone 53%，stone_bricks 29%（顶部/边框），
    中央裂缝，底部苔藓。
  - C 暖陶瓦：white_terracotta 56% + light_gray 36% + gray 8%；
    腰线/雨痕/深色基座；主色偏低、边框偏重。
  - D 深板岩：deepslate_bricks 52% + cobbled 21% + polished 11% +
    tiles 8% + cracked 8%；顶部/边框磨制，整体偏暗。
  - 规则：主色连续；辅助色成簇；裂缝/苔藓只在底部/接缝/边缘；特征簇固定
    形状；1 格凸出边框做深度。**禁止逐格按概率随机替换。**
  - 玩家反馈待定；C/D 可能需调整主色比例/对比。

- 2026-11-29：**第三组 4 面墙（最终）**，玩家认可 A 最好：
  - A 石砖：stone_bricks 54% / andesite 22% / cobblestone 7% / deepslate 10% /
    mossy 7%；底部 blackstone 5%（玩家建议并认可）。
  - B 原石：cobblestone 67% / stone 19% / cobbled_deepslate 7% / mossy 7%。
  - C 砂岩：smooth_sandstone 57% / cut 37% / sandstone 6.5%。
  - D 红砖：mud_bricks 46% / bricks 43% / packed_mud 11%。
  - 方法：连续明暗场 + 层内不随机 + 只在边界 3×3 过渡；去掉画框/黑色裂缝条。
  - 应用：9×9 小屋外墙 white_concrete 全部替换为 A 石材法（109 条命令），
    深色木框/玻璃/屋顶保留；黑石在底部暗带，苔藓在底部边缘。
  - 玩家补充（2026-11-29）：blackstone 比例要更小；黑石 → 深板岩 → 圆石 →
    安山岩 → 石砖的顺序过渡；现有 A 墙/小屋暂不修改。
  - 小建筑教训：中间 9×9 暖白小屋的 light gray terracotta 明度差太大，
    显得突兀；小建筑变体强度要降低。

## 参考

- Snarple, "Minecraft Color Theory Explained (Beginners Guide)",
  https://www.youtube.com/watch?v=jrCNMHACGik （字幕转写 2026-11-29）
- Snarple, "The #1 Trick to Build Better in Minecraft",
  https://www.youtube.com/watch?v=lp6Wj2E4khs （字幕转写 2026-11-29）
- `knowledge/block-palette/color-theory.md`
- `knowledge/block-palette/gradients.md`
- `../material-distribution/SKILL.md`
- `../SKILL.md`
