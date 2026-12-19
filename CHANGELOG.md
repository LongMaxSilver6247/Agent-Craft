# CHANGELOG

## 2026-12-19 — 建筑流程复盘：用户指示汇总、返工根因与 Preflight 防返工流程

**原因**：玩家要求回想整个建筑过程中收到的指示，总结出以后一次或较少次就能大致完成的
搭建流程并记录。

**变更 / 结果**：
- 新增 `experiences/2026/12-19-build-process-retrospective.md`：按主题汇总全部用户指示、
  返工时间线（现代住宅着色 v1-v4、童话木屋 v1-v4）、重复返工的四个根因与“一次过”流程。
- 新增 `knowledge/architecture/build-preflight.md`：开工前一页 Brief 11 项、常见返工触发器、
  交付前 10 问。
- 更新 `skills/minecraft-building/SKILL.md`（v0.5）：阶段 0 要求 Preflight Brief；加入
  Preflight 10 项、返工铁律与失败表新行；引用复盘与检查表。

**Git**：本地 commit；未 push。

## 2026-12-19 — 童话木屋续改：屋顶风化完成、室内装饰、后侧与后院收尾

**原因**：玩家说开窗像黑洞主要是室内空，且这个风格不装玻璃更好看；屋顶做旧没做完；
后侧没怎么改；让我自行修改。

**变更 / 结果**：
- 新增 `tools/storybook_enhance.js`（Axiom 三阶段：roof 659+263、interior 577、back 304）：
  * 屋顶：按噪声做同形替换风化（deepslate bricks/polished/cracked/少量 moss_carpet），
    只换仍为基础的瓦片，保留玩家手改；踩坑记录：mossy 石砖过亮成补丁，已还原。
  * 室内：一楼壁炉烟囱柱+火膛、餐桌椅、L 形厨房、书桌、书架、红沙发蓝地毯、凸窗飘窗
    垫与吊灯；二楼蓝白床、床头柜、书桌、书架、书桌书房、塔楼小书房、地毯；深色木梁。
  * 后侧：南面 6 窗全部补展示架薄墙弧形窗框+上层花箱垂藤，南墙角柱与攀墙藤；后院
    石板小院、长椅、木桶/堆肥/雨水锅、木柴堆、灯柱与花圃。
- 更新 `experiences/2026/12-19-storybook-enhance.md`、`gradients.md`；截图
  `screenshots/2026-12-19-storybook-enhance/`（01–09）。控制已交还并落地。

**Git**：本地 commit；未 push。

## 2026-12-19 — 评价玩家手改童话木屋；纠正活板门/展示架薄墙用法

**原因**：玩家手改了童话木屋，并纠正：windows 投影里的活板门不是窗扉，而是 3/16 薄墙
用于勾勒曲线/外凸窗框竖边；展示架（`[`/`]` 折边薄墙）也可做薄墙；只有苍白橡木/深色橡木/
云杉木活板门不透明；大窗窗台可用半砖/台阶。玩家让我评价其修改。

**变更 / 结果**：
- 新增 `experiences/2026/12-19-storybook-user-edit.md`：逐项记录玩家修改（前窗 shelves+
  hanging_sign 外凸弧框、花箱藤蔓、木格窗框、半木构架、深色橡木双开门+铁链吊灯+凝灰岩砖
  门廊柱、塔楼 chiseled_tuff_bricks 带、烟囱收分挑冠、塔帽 deepslate_tile_wall 尖饰、
  自然石径/花草、不透明 spruce/dark_oak 活板门统一）及评价。
- 纠正 `knowledge/architecture/component-anatomy.md` 与 `gradients.md`：活板门薄墙/不透明
  材质限制、新增 shelf 折边薄墙用途；截图 `screenshots/2026-12-19-storybook-user-edit/`
  （01–09）。控制已交还，OliviaLin 落在屋前东北侧草地。

**Git**：本地 commit；未 push。

## 2026-12-19 — 童话木屋二次返工：深板岩瓦曲线屋顶、去铜、塔楼石墙明暗、窗饰修正

**原因**：玩家指出屋顶仍是直线拼接、铜色与木屋不配、尖顶金块/灯笼多余、塔楼一楼石墙没有明暗，
并询问 windows 蓝图里栅栏/活板门的职责。

**变更 / 结果**：
- 新增 `tools/storybook_rework2.js`（Axiom 10519 + 2544 格）：整座拆除重做屋顶为
  深板岩瓦曲线屋顶（12 行逐行降高，楼梯+实心块+bottom半砖，修复 top 半砖透光缝），
  重建山墙/圆窗/烟囱/檐口；塔帽与凸窗帽改深板岩瓦且只留半砖收口；去除全部铜与金块/灯笼。
- 塔楼一楼石墙加连续明暗：`stone_bricks→tuff_bricks→deepslate_bricks`（Lab ΔE 9.8/13.8），
  受光/过渡/背光实测 51/55/134 块；窗楣与门雨棚换深板岩瓦，窗台改 3/16 闭合活板门薄板。
- 重写塔/凸窗壳体确保清理旧屋顶后无缺口；保留玩家自然石径。
- 更新 `experiences/2026/12-19-storybook-house.md`、`gradients.md`、
  `knowledge/architecture/component-anatomy.md`（windows 蓝图栅栏/墙/活板门职责拆解）；
  截图 `screenshots/2026-12-19-storybook-house-rework2/`（04b/05/06/07）。
  世界扫描 copper=0 gold=0；控制已交还并落地。

**Git**：本地 commit；未 push。

## 2026-12-19 — 童话木屋按玩家反馈返工：连续明暗、多层窗、飞檐、内收门、自然石径

**原因**：玩家指出深色橡木木板打断塔楼/凸窗的明暗过渡、窗边滥用深色圆木、墙面平、
屋顶直、窗户只有一整片玻璃、石径 `polished_andesite` 描边丑、门封死；并提醒 windows
蓝图里的白色混凝土只是背景墙。玩家已手改石径为自然石。

**变更 / 结果**：
- 新增 `tools/storybook_fix.js`（Axiom 一次 4047 格）：窗框/角柱深色圆木与塔/凸窗深色
  木板改回连续 `wood(t)` 色阶；山墙圆窗环改氧化铜。
- 所有主窗改三层窗饰：`glass_pane` + `fence` 竖梃 / `slab` 窗台 + `trapdoor`
  竖百叶 / 铜楼梯窗楣 + 外挑半砖（不照搬白混凝土背景）。
- 屋顶直檐改 6 行交替半砖钟形飞檐 + 深色半砖包边 + 楼梯檐托，重跑铜帽。
- 门洞收窄 4 宽、深内收 2 格、石砌门洞与门柱、铜雨棚 + 木托架 + 吊灯 + 嵌板双门。
- 外墙加石勒脚带与连续同色壁柱；石径保留玩家修改，只替换 2 块残留磨制安山岩。
- 更新 `experiences/2026/12-19-storybook-house.md`、`gradients.md`；截图
  `screenshots/2026-12-19-storybook-house-fix/`（01–08）。控制已交还，玩家落地。

**Git**：本地 commit；未 push。

## 2026-12-19 — 大尺度童话木屋：曲线与定向光色差

**原因**：玩家要求建一栋不按玩家身高比例的房子（放大才能做细节与色彩过渡），
并思考如何用不完整方块勾勒曲线、如何用色差伪造定向光阴影与趋势。

**变更 / 结果**：
- 在圆顶亭西侧 `x2268..2299, z430..446` 用 Axiom API 建成「童话木屋」：
  主楼体 32×17、总高约 38（约 2.5–3 倍玩家尺度；层高 10/9、门 5×8、窗 3–4×5–7）。
- **曲线（不完整方块）**：氧化切制铜楼梯逐层收出 12 层塔帽（r 7.2→0.4）与 9 层
  凸窗帽（r 5.9→0.4）；主坡屋面楼梯 + 半砖压脊；山墙两侧深色橡木楼梯封檐板；
  圆形塔楼/两层凸窗环墙与圆窗 oculus；入口阶梯拱门 + 铜半砖雨棚 + 石墙灯柱。
- **定向光色差**：假定光从西北高处照。木板墙面单材质 5 档 Lab 梯
  dark_oak→spruce→jungle→oak→birch（相邻 ΔE 19.7/14.8/11.6/16.8；去掉偏跳的
  acacia）；面朝向 + 横向梯度 + 高度遮蔽（底行/腰线/檐下压暗）+ 曲面法线决定 t，
  只在档位中点 ±0.10 用 2×2 抖动。其余部件各自单一家族：石砖基座、深色橡木
  腰线/框/封檐板、氧化切制铜屋顶、金顶饰、灯笼。
- 脚本 `tools/storybook_house.js`；经历
  `experiences/2026/12-19-storybook-house.md`；方法写入
  `knowledge/block-palette/gradients.md` 新节"大尺度定向光着色"。
- 截图 `screenshots/2026-12-19-storybook-house/`（01–05）。
- 游戏内 Chat.say 已告知；gamerules 已恢复。

**Git**：本地 commit；未 push。

## 2026-12-19 — 接入 Axiom 并用 Axiom API 搭建圆顶观景亭

**原因**：玩家安装了 Axiom 6.2.1，问能否使用、Axiom 与游戏指令哪个方便，并让用
Axiom 搭点东西。

**变更 / 结果**：
- 验证 JsMacros 可通过 `Java.type` 调用 Axiom：`AxiomClient` 状态/权限/协议正常；
  `BlockBuffer` + `RegionHelper.pushBlockBufferChange` 批量放置、`Dispatcher`
  历史与 `UserAction.UNDO` 撤销均实测通过（测试方块已撤销清空）。
- 新增 `knowledge/game-mechanics/axiom.md`：状态检查、BlockState 注册表构造、
  BlockBuffer 放置/撤销、权限/命令/键位、与 setblock/fill 的分工对比、已知坑
  （26.3 铜块是 WeatheringCopperCollection；EditorUI ImGui 覆盖层 MCP 截不到且
  会改客户端窗口尺寸）。
- 用 Axiom 在 `(2356,430)` 建成古典石英圆顶观景亭（2400+ 块，3 条 Axiom 历史）：
  三层石英基座/拼花地面 + gold 中心、8 根 quartz_pillar 柱、额枋/饰带/挑檐、
  oxidized_copper 圆顶 + oxidized_cut_copper 肋条 + 金顶灯笼、5 盏吊灯、4 长凳、
  花环、石环道/十字引道、4 个石灯柱。
- 新脚本 `tools/axiom_rotunda.js`；新经历
  `experiences/2026/12-19-axiom-rotunda.md`；截图
  `screenshots/2026-12-19-axiom-rotunda/`（01–04）。

**Git**：本地 commit；未 push。

## 2026-12-19 — 方块贴图色卡总览脚本

**原因**：玩家想通过 `block_catalog.tsv` 按 RGB 值排序，把所有方块的真实贴图
拼成一张图看实际视觉效果。

**变更 / 结果**：
- 新增 `tools/block_swatch_sheet.py`：读取 `analysis/block_catalog.tsv` 的 `rgb`
  列（平均 sRGB）算 HSV；默认按 12 个 30° 色相带 + 中性色带排序（带内按明度/饱和
  度），每个贴图经 blockstates→models→textures 解析，动画/长条贴图取首帧、32×32
  缩到 16×16、最近邻放大到 48px，透明像素垫棋盘格，按组换行排成 40 列色卡。
  支持 `--sort rgb`（按 R,G,B 字面排序）/ `--sort value`、列数/格子大小/输出路径。
- 生成 `analysis/block_swatch_sheet.png`（2084×1720，1063 种方块；10 个无 rgb
  的模组/无贴图方块跳过）与 `analysis/block_swatch_index.tsv`（位置→方块/hex/
  hue/sat/val/纹理/指标）。
- `knowledge/block-palette/README.md` 工具表补一行。

**Git**：本地 commit；未 push。

## 2026-12-19 — 重新着色第三版：按实际 RGB/Lab 做陶瓦渐变

**原因**：玩家指出 v3 颜色没有过渡——粉色直接跳红色、浅蓝直接跳深蓝，质疑我又按
方块名选块、没看实际 hex/rgb。核对确认：v3 的 `blue_concrete #2d2f8f →
light_blue_concrete #2489c7` ΔE 49.3，`red_concrete #8e2121 → pink_concrete
#d6658f` ΔE 39.7，`magenta` 还偏离色相 ΔE 65；确实没做 RGB/Lab 邻接检查。

**变更 / 结果**：
- 恢复原建筑后按实际平均 RGB→CIELAB 重选色阶，全部用同一陶瓦平纹理家族
  （run16/edge0/sd1–2）：
  - 一楼蓝系：`blue_terracotta #4a3c5b` → 50/50 混合行（感知 `#5e5472`）→
    `light_blue_terracotta #716d8a`，相邻有效 ΔE 10.1 / 10.0。
  - 二楼红系：`red_terracotta #8f3d2f` → 混合行（`#98463f`）→
    `pink_terracotta #a24e4f` → 混合行（`#9c535e`），相邻 ΔE 6.1 / 6.1 / 9.2。
  - 屋顶、出挑檐、楼层带、塔顶带/压顶、雨棚、玻璃竖框统一为
    `deepslate_tiles / deepslate_tile_slab` 一种深板岩瓦纹理家族。
  - 其余恢复原材质（毛石基座、石塔、暖木盒、木棚架、玻璃门、家具、石铺地、池、植物）。
- 新脚本 `tools/modern_house_colorblock2.js`（682 块）；
  新经历 `experiences/2026/12-19-modern-house-gradient.md`；
  `gradients.md` 补充"必须做 RGB→Lab 邻接检查、过渡行 50/50 混相邻两色、
  平纹理蓝/粉无连续中间色"的规则。
- 截图 `screenshots/2026-12-19-modern-house-gradient/`（01 正、02 西、03 背、04 鸟瞰）。
- 游戏内已说明并暂停控制；gamerules 已恢复。

**Git**：本地 commit；未 push。

## 2026-12-19 — 修正“重新着色”：结构性色块（color blocking），而非彩绘马赛克

**原因**：玩家指出我误解了“重新着色”——不是印象派彩绘；并批评我没有按知识库
区别纹理：把砂岩裂痕、花岗岩杂乱、木板横纹、紫珀矩形、石英描边、深板岩交错
等一堆纹理和色系混在一面小墙上，破坏整体统一性。玩家允许一栋建筑分色系，但
应"一个结构一个色系（如一楼蓝、二楼红、屋顶另一色）"，同面墙不要让颜色杂乱；
要混也要有趋势、有规律。

**变更 / 结果**：
- 恢复原建筑（重跑 shell/facade/roof/interior/landscape/trees），撤掉印象派彩绘。
- 新脚本 `tools/modern_house_colorblock.js`（682 块）：
  - 一楼墙面 → 蓝色混凝土系（同材质同纹理）：底层 blue_concrete 90/10 → 中层 60/40
    → 上层 25/75 light_blue_concrete 的竖向渐变，2 格成对过渡。
  - 二楼墙面 → 红色混凝土系：底层 red_concrete 85 → 上层 red/magenta/pink 25/15/60
    的深红→玫瑰粉竖向渐变。
  - 屋顶/出挑檐、楼层带、塔顶带/压顶、入口雨棚、玻璃竖框 → 统一为
    deepslate_tiles / deepslate_tile_slab 一种交错矩形纹理家族。
  - 毛石基座、石塔砖身、暖木悬挑盒、木棚架、玻璃门、灯具、室内家具、灰色石铺地、
    倒影池、植物全部保持原材质（景观不再糖果色）。
- 新经历 `experiences/2026/12-19-modern-house-colorblock.md`；
  `knowledge/block-palette/gradients.md` 新增"结构性重新着色"规则，并把印象派
  一节标注为“彩绘实验、非默认重新着色”；保留 `modern_house_recolor.js` 与
  painted 截图作反面教材。
- 截图 `screenshots/2026-12-19-modern-house-colorblock/`（01 正、02 西、03 背、04 鸟瞰）；
  原色版 `...-modern-house/`；彩绘版 `...-modern-house-painted/`。
- 游戏内已用 Chat.say 说明并暂停控制；gamerules 已恢复。

**Git**：本地 commit；未 push。

## 2026-12-19 — 给现代住宅“打光”重新着色（印象派色块）

**原因**：玩家问能否用不同颜色的方块当颜料给建筑着色、用色差模拟阳光与阴影，
像印象派一样重新着色。

**变更 / 结果**：
- 对 2026-12-19 建成的现代住宅做整体重着色（1464 块）：
  - 固定光源西北高处：北/西/朝上受光 = 暖金奶油/桃色（smooth_quartz /
    smooth_sandstone / bone_block / white_terracotta 等）；东/南/朝下 = 蓝紫冷影
    （light_blue_terracotta / purpur_block / clay / blue_ice 等）。
  - 木盒：受光面 oak/bamboo/birch/cherry/acacia/jungle 木板 + stripped_acacia_log
    框；背光面 crimson/mangrove/warped/dark_oak/spruce 木板 + stripped_crimson_stem 框；
    竖向活板门格栅分片换 acacia/bamboo/cherry/oak 当笔触。
  - 楼层带改为 deepslate_tiles + blue/purple_terracotta 蓝紫；挑檐半砖按受光/背光
    分成暖砂/紫珀两套；屋顶画塔的东南投影；露台/小径暖砂色，挑檐下/后院冷色，
    池沿暖石+海晶石/氧化铜反光；石墩改红色砂岩墙。
- 两版迭代：v1 颜色等量混搭像拼布/马赛克，恢复原建筑后 v2 主色占 60–75%、
  墙面改 1×2 竖笔触、去掉最跳的重音色，才读成“受光面/阴影面”。
- 新脚本 `tools/modern_house_recolor.js`；新经历
  `experiences/2026/12-19-modern-house-painted.md`；方法写入
  `knowledge/block-palette/gradients.md`（单次 TESTED）。
- 截图 `screenshots/2026-12-19-modern-house-painted/`（01–08）；原色版仍在
  `screenshots/2026-12-19-modern-house/` 供对比。
- 游戏内已用 Chat.say 告知并暂停控制；gamerules 已恢复。

**Git**：本地 commit；未 push。

## 2026-12-19 — 现代主义住宅「悬挑木盒」

**原因**：玩家让"做一个建筑试试，看看现在学得怎么样"。

**变更 / 结果**：
- 在酒馆南侧空地（x2398..2422, z434..445，正面朝北对着玩家）建成一栋
  现代主义住宅：毛石基座 + 冷白灰泥明暗场 + 悬挑 4 格的暖木上层盒 +
  polished_deepslate 楼层带 + 东北角石塔/烟囱；玻璃客厅、餐厨、卧室、
  书房、屋顶棚架/绿植带、倒影池、花木庭院与 3 棵白桦。
- 运用方块视觉知识：`open=true` 深色橡木活板门竖立做格栅；tuff/andesite/
  cobblestone/stone_bricks 碎料基座；smooth_quartz/white_concrete/smooth_stone
  冷白平料三档的连续斜向明暗场（2×2 成对抖动、无孤立单块）；spruce + dark_oak
  两木（ΔE 10.6）；深色橡木楼梯当椅子（facing=椅背）；半砖做挑檐/压顶/台面；
  lantern hanging 吊灯；室内外以 40 格远观为主体尺度。
- 新增 `experiences/2026/12-19-modern-house.md`（设计表达包、坐标、施工、
  验证、不足）；6 个施工脚本复制到 `tools/modern_house_*.js`。
- 截图 `screenshots/2026-12-19-modern-house/`（01–09，仓库外）。
- 施工中修复：白桦"棒棒糖"树冠重做、smoker 上方台面补齐、南窗降为台面以上
  2 格；确认玩家在建筑北侧、以 z434 一面为正面。
- 聊天里已向玩家说明位置并告知已暂停建造控制；游戏 gamerule 已恢复。

**Git**：本地 commit；未 push。

## 2026-12-19 — 删除重复副本并用 152 个蓝图重算语料统计

**原因**：玩家确认删除已合并的重复文件，要求重算语料统计并 push。

**变更 / 结果**：
- 删除 `knowledge/block-palette/block-visual.md` 与 `knowledge/block_visual_intelligence/`
  （内容已在上一 commit 合并；备份保留在本地 `D:\AgentCraft\archive\backup-2026-12-19\`）。
- 用全部 **152 个建筑蓝图**重算（`windows/` 9 个小样跳过；`tools/block_roles.py` 加 `--skip windows`）：
  - `analysis/block_catalog.tsv`：1073 种方块（原 1022），总摆放 2,576,551 块。
  - `analysis/role_index.md` 重新生成；`analysis/block_geometry.tsv` 只依赖资产，数值不变。
  - 新快照含 `环境与地形` 5 个树包/地形底座：水/泥土/沙/珊瑚块占据总用量前排，
    高度带被地形稀释；文档已加"先看 files、注意地形蓝图"的口径警告。
- 同步更新文档数字与结论：
  - `block-roles.md`：9 个方块词条的语料数字（云杉活板门 20,215 处/44% 竖立；
    深色橡木 8,592 处/24%；栅栏 4,861；玻璃板 2,488；石砖半砖 9,105 且 bottom 62%；
    石砖楼梯 9,918 且 half=top 仍 61%；圆石墙 2,815 且 up=true 79%；白地毯 878；
    橡木门 66/12 文件）；木材族竖立率 24/44/32/67/54/49%；石类 16 行用量/文件/高度带；
    高度带示例（石砖半砖不再算中部典型；高处示例换成石英半砖 69、深板岩瓦楼梯 36 等）。
  - 修正深色橡木活板门贴图数值：应为 L=53、饱和 69、edge 35、run 2.9（旧值误用了
    dark_oak_planks 的 L=46/饱和 70）。
  - `role-index.md`：三个查询结果全部按新数据重写；已知偏差改为"云杉木板 55/37/8
    不属于任何角色、反查消失"。
  - `README.md`、`analysis/corpus-evidence.md`、`research-plan.md`、
    `analysis/spatial-context.md` 及两个 Skill 的口径描述同步。
- 合并前原文仍备份在本地 `D:\AgentCraft\archive\backup-2026-12-19\`（仓库外）。

**Git**：本地 commit + push main（玩家已确认）。

## 2026-12-19 — 整理新增的方块视觉知识，合并重复内容

**原因**：玩家在仓库里新增了 `knowledge/block_visual_intelligence/`（框架）与
`knowledge/block-palette/block-visual.md`（46KB 单体文档），与旧的
`block-palette/`（block-roles / block-geometry / role-index / color-theory / gradients /
case-studies）和 `skills/minecraft-building/` 大量重叠。要求观察新内容后做适当调整。

**观察与判断**：
- 三套并行的"方块视觉理论"（单体文档 §§0–6、11–17 ≈ 新框架目录 ≈ 旧 block-roles 四条证据）。
- 三套角色分类（旧 8 角色 / 单体文档三维度 / 新框架 10 角色）；两套噪声分层
  （单体文档 4 层 vs 新框架 3 层）；两套词条模板；两套来源声明。
- 新内容把本仓库工具测出的数据标为 "USER-PROVIDED / 用户已有总结 / 未重新计算"，
  与事实不符（工具、TSV、截图都在）。
- 新内容称"已有 97 个蓝图"，与现状（152 个蓝图）不一致：统计表是第一批 97 个
  蓝图的快照，第二批 55 个未重算。
- 新框架把 SKILL.md 放在 knowledge/ 下，与仓库"skills=流程、knowledge=知识"约定冲突。
- 实测数据核对：石类表与 `analysis/block_catalog.tsv` 一致；"深色橡木/白桦 ΔE>20"
  并未直接测量（只测了相邻档），已改为"未直接测量"。

**调整**：
- 新框架的方法文档并入 `knowledge/block-palette/`：
  `fundamentals/`（visual-properties 并入四类证据/透明/渲染；geometry 并入几何类别；
  texture 并入纹理类型 + 写清 `block_visuals.py` 指标口径——L 是 sRGB 加权亮度均值，
  不是 CIELAB L\*；color；visual-noise 统一为四层并注明旧三层对照；block-states）、
  `analysis/`（统一三维角色体系；spatial-context 并入高度带；distance-perception 并入
  木材族 45 格实测；新增 corpus-evidence 语料方法与口径）、`experiments/`（补窗台实验示例）、
  `templates/`（block-entry 模板合并单体文档 YAML schema）。
- 单体 `block-visual.md` 的独有内容（工具表、数据快照、三层体系、研究计划、最终目标）
  迁到 `block-palette/README.md`（新入口：路由/来源/工具/写作约定）与 `research-plan.md`。
- `component-examples` 移到 `knowledge/architecture/component-anatomy.md`。
- 执行流程移为子 Skill `skills/minecraft-building/block-visual/SKILL.md`（修正相对路径，
  标签与总 Skill 对齐：`rule_type` 增加 OBSERVATION，`verification` 沿用三级）。
- 更新 `skills/minecraft-building/SKILL.md`（子 Skill 表、重叠裁决、失败案例、标签、参考）
  及 `material-distribution` / `color-and-shading` 的引用；更新仓库 `README.md` 目录树。
- `block-roles.md`：标注语料快照=97 个首批蓝图、截图在仓库外、`chiseled_tuff_bricks`
  files=1 的降权提示、ΔE 未测项修正；下一步指向 research-plan。
- 备份：新增原文已完整备份到本地 `D:\AgentCraft\archive\backup-2026-12-19\`。

**未完成（等待玩家确认）**：
- 合并后的重复文件 `knowledge/block-palette/block-visual.md` 与
  `knowledge/block_visual_intelligence/` 目前保留原文并加了"已合并"横幅；
  删除需要玩家明确同意（自动权限拦截了删除）。
- 语料统计尚未用 152 个蓝图重算（会改动 block-roles / role-index 的数字）。

**Git**：本地 commit；未 push。

## 2026-12-13 — 欧式酒馆：给单调的南坡屋顶补渐变

**原因**：玩家指出酒馆一侧屋顶只有单调暗海晶石，另一侧有 shading gradient。
我起初误改成墙面，玩家纠正后按提示直接解析蓝图。

**变更 / 结果**：
- 误改的南墙已完整回滚（71 块恢复 quartz_bricks），北/东/西未动。
- 蓝图分析：屋顶 1981 块；北坡有楼梯/半砖/海晶石砖/海晶石变化，
  **南坡 d6–d11 整片 100% dark_prismarine**。
- 世界里脊在 z≈335；南坡 d7–d12 每行 54 块全暗海晶石。
- 按同族三档（暗海晶石 82 → 海晶石 144 → 海晶石砖 155）做"脊暗檐亮"
  抖动渐变：亮块概率 12/22/38/52/66/78%，成对哈希，只替换主色块。
- 结果：d7 的 53 暗 → d12 的 12 暗 / 21 砖 / 21 亮，边缘条带与铜饰保留。
- `knowledge/architecture/roofs.md` 新增"坡面 shading：先按坡面读蓝图"；
  新增 `experiences/2026/12-13-tavern-roof-shading.md`。
- 截图 `screenshots/2026-12-13-tavern/13-roof-gradient.png`。
- 未 push（等确认）。

**Git**：本地 commit；未 push。

## 2026-12-13 — 山间村落（一职能一栋）

**原因**：玩家要求建建筑群，并明确指出不要模块化的重复建筑：每个职能只建
一栋，每栋要有自己的特色。

**变更 / 结果**：
- 在客栈周围建成 6 个职能、各一栋：
  - 客栈（已有）：两层外挑 + 门廊 + 马厩；
  - 农舍：谷仓门 + 干草阁楼 + 柴棚；
  - 铁匠铺：东面敞开 + 锻炉烟囱 + 铁砧；
  - 教堂：石砌中殿 + 钟塔 + 阶梯尖顶；
  - 风车：圆形石塔 + 深板岩锥顶 + 白色风叶；
  - 门楼：压到 6 格高的木门（框景，不挡客栈）。
- 外加井、菜园、主路、广场和松树。
- 改掉的问题：拆掉对称的双胞胎民居；铁匠铺西移避免挡住农舍；风车东移
  避免挡住教堂；门楼降低。
- 新增 `experiences/2026/12-13-hamlet.md`，记录布局、共用材料与遗留问题。
- 截图 `screenshots/2026-12-13-hamlet/`。
- 未 push（等确认）。

**Git**：本地 commit；未 push。

## 2026-12-13 — ASCII 地形预览工具

**原因**：玩家问能否先生成 ASCII 噪声图、再按图铺方块，以及是否比直接铺更快。

**结论**：ASCII 是同一个高度数组的预览，不改变铺块成本；它省的是"改主意"的
往返（山间驿站地形改了 5 版，约 2 万块白铺）。

**变更 / 结果**：
- 新增 `tools/ascii_heightmap.py`：值噪声 + 域扭曲 + 两遍 3×3 平滑，
  输出高度字符图与材质图（岩/草），可 `--js` 导出高度数组给游戏内脚本。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-13 — 第二批蓝图（55 个）分类与观察

**原因**：玩家新增一批 litematic，并要求学习与分类。

**变更 / 结果**：
- 41 个根目录蓝图按材质与名称归入七个文件夹（新建 `环境与地形` 放树包与
  地形底座）；另 14 个玩家已自行归位，未动。总计 152 个。
- 现计数：日式 19 / 中式 18 / 欧式 30 / 现代 20 / 奇幻 25 / 乡野 35 /
  环境与地形 5。
- 新增 `experiences/2026/12-13-blueprints-2.md`，记录七条观察：
  - 活板门当薄墙（5–7%）、羊毛当灰泥（6–8%）、`light` 隐形照明（11–27%）、
    死珊瑚当粉色树冠（6–21%）、bloxelizer 体素模型特征、植被包、26.3 新方块。
- 修复解析器：带 emoji 的图内标题是 CESU-8，`utf-8` 解码崩溃
  （`italian_gelato_shop`、`new york street` 之前读不出）；两个解析器改为
  `errors='replace'`。
- 更新 `knowledge/architecture/blueprint-catalog.md` 的计数、新文件夹与观察。
- 映射：`schematic_style_map2.json`（41 个）。
- 未 push（等确认）。

**Git**：本地 commit；未 push。

## 2026-12-13 — 从模型顶点读方块几何（含状态差异）

**原因**：玩家问能否从游戏资产拿到方块建模顶点，用顶点判断方块大小；
并再次提醒活板门竖/横是两种部件。

**变更 / 结果**：
- 新增 `tools/block_geometry.py`：
  - 解析 `blockstates → models` 的 `elements[].from/to`（1/16 单位），
    应用父链与 blockstate 的 x/y 旋转，得到**每个状态的顶点盒**；
  - `--block` 打印单方块全部状态几何，`--catalog` 生成全量目录。
- 全量结果（`analysis/block_geometry.tsv`）：1288 个方块中 526 个永远是
  完整 1×1×1；762 个非整块；**558 个在不同状态下几何不同**。
  形状分布：composite 440、thin 163、slab 101、post 46、partial 12。
- 活板门实测 6 种几何：横板 16×3×16（贴地/贴顶）、竖板 16×16×3 或 3×16×16
  （四个贴面各一）。"竖着是薄墙、横着是薄顶"由顶点直接确认。
- 新增 `knowledge/block-palette/block-geometry.md`：顶点来源、统计、
  活板门 6 态表、常见部件尺寸表、2/16–8/16 的读尺寸捷径、限制。
- 未 push（等确认）。

**Git**：本地 commit；未 push。

## 2026-12-13 — 订正楼梯模型 + 收敛山体噪声

**原因**：玩家指出两处：楼梯应理解为直角三角形（`facing` 定斜边朝向、
`half` 定水平直角边在上/下）；山体噪声太大，"像被炸过"。

**变更 / 结果**：
- `knowledge/architecture/roofs.md`：楼梯一节改写为三角形模型，
  保留实测映射（南坡 `facing=north`、北坡 `facing=south`）。
- `knowledge/architecture/decoration.md` 新增"地形（人造坡地）"：
  噪声幅度 ≤0.5 格、尺度 ≥10；高度场两遍 3×3 均值；岩石只留峰顶与
  大露头（15–25%）；台阶竖面花带的处理；**重铺表层必须排除建筑/屋顶/树冠列**。
- 山体第五版：噪声 2.2 → 0.8、高度两次 3×3 平滑、表层改草为主
  （采样 424 格：草 82%、凝灰岩/苔石 18%，安山岩已改深色凝灰岩）。
- 修复一次误伤：表层重铺把屋顶北坡 z109–112 的楼梯、烟囱顶和 6 个树冠顶
  刷成了草/安山岩；逐块读回发现并全部复原（361 块修复 + 57 块树冠清扫）。
- `experiences/2026/12-13-waystation.md` 同步订正。
- 截图 `screenshots/2026-12-13-waystation/18-terrain-final.png`。
- 未 push（等确认）。

**Git**：本地 commit；未 push。

## 2026-12-13 — 山间驿站（反查表实战）

**原因**：push 后玩家要求用反查表试建"山间驿站"。

**变更 / 结果**：
- 新建山间驿站：主体 `x2143..2157, z111..121`，二层外挑，双坡深板岩瓦顶，
  北侧人造山体（高斯双峰 + 噪声 + 表层平滑）、松树、门廊、西侧马厩、
  碎石小径、石砌挡土墙。
- 材料按反查表选：碎面基座→圆石/安山岩/苔石；屋面→深板岩瓦；
  薄墙→竖立云杉活板门 + 玻璃板。
- 新增 `experiences/2026/12-13-waystation.md`：
  - 地形迭代四版的教训（圆锥→叠加旧地形→清到 -42 再建→表层平滑）；
  - 门廊顶棚从 -32 降到 -36 才收进轮廓；
  - 反查表对"二层木构"的漏判（云杉木板被归 base）。
- `knowledge/architecture/roofs.md` 新增楼梯朝向：`facing` 是高的一侧，
  南坡用 `facing=north`，附游戏内三状态截图证据；坡体必须整块填实。
- `knowledge/block-palette/role-index.md` 补一条偏差：木构按材质族查，
  不要只依赖高度带角色。
- 截图 `screenshots/2026-12-13-waystation/`。
- 未 push（等确认）。

**Git**：本地 commit；未 push。

## 2026-12-13 — 角色反查表（需求 → 候选方块）

**原因**：玩家要求把"我要一道碎面基座 / 平坦大面 / 暖色墙"这类需求，
直接反查成候选方块与用量。

**变更 / 结果**：
- `tools/block_catalog.py` 增加 RGB、色相、色系三列并重建目录。
- 新增 `tools/role_index.py`：
  - 纹理类（flat/mid/crushed，按 run+edge）、明度（dark/mid/light）、
    色系（neutral/warm/cool + 具体色相）、角色（base/wall/roof/trim/thin/
    rail/floor/slab/stairs/post）五套分类；
  - 候选按"被多少栋建筑使用"排序，默认 min_count=200、min_files=2；
  - 默认只保留建材（名称白名单 + 功能方块黑名单，排除树叶/草/地形），
    `--include-nonmaterial` 可关闭；
  - `--write-md` 生成 `analysis/role_index.md`。
- 修正 `block_assets.shape_of`：非后缀方块改用并集包围盒，讲台/脚手架不再
  被误判为整块。
- 新增 `knowledge/block-palette/role-index.md`：分类阈值、查询示例、
  三个实际查询结果与已知偏差。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-13 — 用本地资产做全量方块目录 + 石类分析

**原因**：玩家把游戏资产解压到 `D:\AgentCraft\assets`，要求直接用 Python 分析。

**变更 / 结果**：
- 新增 `tools/block_assets.py`：沿 `blockstates → models → textures` 解析真实
  几何与贴图，不靠文件名猜（`smooth_sandstone` 实际用 `sandstone_top`）。
- 新增 `tools/block_catalog.py`：扫全部蓝图，输出每种方块的使用量、形状类、
  贴图数值、高度带 → `analysis/block_catalog.tsv`（1022 种）。
- 重写 `tools/block_visuals.py`：改读本地资产，补不透明占比。
- 形状解析修正：楼梯的并集是整块，单看 bbox 会误判为 full；改为
  先按 `_slab/_stairs/_fence/_wall/_pane/_trapdoor/_door/...` 分类。
- `knowledge/block-palette/block-roles.md` 新增石类一节：
  - 纹理三类：平料（run≥3.5, edge≤40）、碎料（run≤2.0, edge≥45）、中间；
  - "polished" 不等于平：抛光闪长岩 1.4/61，比圆石还碎；
  - 高度带→角色：低≥70% 基座、中≥50% 墙体、高≥35% 屋面、三段均匀通体线脚；
  - 与语料用量对齐（石砖 36k、平滑砂岩 31k、石英 25k…）。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-13 — 六种木材对照墙 + 场内色差实测

**原因**：继续"方块视觉语言"词条，玩家同意先做木材组。

**变更 / 结果**：
- 新增 `tools/wood_swatches.js`：同一模块（5 格木板墙 + 原木过梁 + 倒置楼梯檐口
  + 门窗/栅栏/活板门/半砖细节柱）用六种木材各建一段，位置 `x1988..2028, z280`。
- 新增 `experiences/2026/12-13-wood-family.md`。
- `knowledge/block-palette/block-roles.md` 增加木材族一节：
  - 45 格外实测 CIELAB：深色橡木 24.5、云杉 33.4、金合欢 41.6、丛林木 43.9、
    橡木 49.6、白桦 66.8；
  - 相邻 ΔE：10.6 / 12.7 / 7.8 / 8.5 / 21.5——ΔE<10 的同族对远处会并档
    （金合欢/丛林木、丛林木/橡木），适合同色系分层，不适合对比；
  - 45 格外细节柱全部糊掉，远看只剩大色块与轮廓；
  - 贴图 L 与场内 L* 不同步（白桦贴图亮 1.8 倍，场内 1.35 倍），排梯度要用
    场内实测；
  - 活板门竖立率与木材明度无关（24%–70%），是作者习惯。
- 截图 `screenshots/2026-12-13-wood-family/`（02 近景、03 远景）。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-13 — 建立"方块视觉语言"的第一版词条

**原因**：玩家说明终极目标——学会每种方块在建筑部件中的作用与视觉语言，
按纹理、颜色、尺寸分析，尤其要抓"名字之外"的用法（如活板门竖着像薄墙）。

**变更 / 结果**：
- 新增 `knowledge/block-palette/block-roles.md`：四条证据（几何/贴图/语料/实测）、
  属性轴、角色分类、9 个词条、贴图数值表与方法限制。
- 新增 `tools/litematic_states.py`：保留方块状态的 `.litematic` 解析。
- 新增 `tools/block_roles.py`：统计某方块在 97 个蓝图里的状态、邻接、高度带、
  竖横面；支持 `--by` / `--cross` / `--skip`。
- 新增 `tools/block_visuals.py`：从客户端 jar 读贴图，输出亮度/方差/饱和/
  边缘密度/图案尺度（run）。
- 关键发现与纠错：
  - **活板门只有 `open=true` 才是竖薄墙**（模型 16×16×3）；`open=false`
    是水平板（16×3×16，贴地/贴顶）。云杉竖立 45% / 水平 55%，深色橡木 24% / 76%。
  - 石砖楼梯 61% 是 `half=top`（倒置）→ 多数当檐口/线脚，不是踏步。
  - 栅栏 86%/90% 上下都有实体 → 多数是开口里的栏板，不是院子围栏。
  - 圆石墙 93% `up=true`、同种相邻 0.24 → 多为柱/墙端，不是长墙线。
- 贴图证据：`screenshots/2026-12-13-trapdoor-states/`（四态对照与正视）。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-13 — 蓝图库按风格分成六个文件夹

**原因**：玩家要求把 schematics 目录下的蓝图按风格分类，直接建文件夹移动。

**变更 / 结果**：
- 对 97 个蓝图跑材质指纹（`analyze_litematic.analyse`）再按风格归类，
  不只看文件名。
- 在 `schematics/` 下新建 `日式和风`(13)、`中式东方`(11)、`欧式中世纪`(19)、
  `现代工业`(7)、`奇幻魔法`(22)、`乡野小屋`(25)，97 个全部移入，根目录清空。
- 教堂按风格拆开而非单列宗教类：哥特/古典归欧式，奇幻配色归奇幻，莲花寺归中式。
- 玩家原有的 `windows/`（9 个窗户小样）未动。
- 新增 `knowledge/architecture/blueprint-catalog.md` 记录分类与判断依据。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-13 — 按实测三带排法重做屋面并验证闭合

**原因**：上一轮只把半砖结论写进 knowledge，没照着建过。玩家要求试一次。

**变更 / 结果**：
- 逐块读 `六角亭` 中截面，确认参考的每一层是**三带**：
  外 `bottom` → 中 `double` → 内 `top`；上一层的 `bottom` 压在下一层
  `top` 那列上，在 y 平面上拼接。
- 新增 `tools/banded_roof_pavilion.js` 与 `experiences/2026/12-13-banded-roof.md`：
  在 (1970, 200) 建 15×15 四坡亭（786 块），4 层、每层三带、内收 2。
- 验证：297 块屋面状态全对，72 组接缝列全部 `top@y` + `bottom@(y+1)`，
  室内仰视无漏光。截图 `screenshots/2026-12-13-banded-roof/`。
- `knowledge/architecture/roofs.md` 用实测三带替换"两条模糊正路"的说法，
  并记录比例副作用：三带 × 内收 2 在 15 格跨度上会读成阶梯金字塔，
  要改层数/内收，不是改状态。
- `tools/structure_litematic.py` 补 `__main__` 守卫（import 时不再执行主流程）。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-12 — 把"半砖三态""植物高度""形状驱动"沉淀进 knowledge / skill

**原因**：玩家问"你有将学到的内容记到 skill 或 knowledge 中吗"。检查后发现分析
结论都记在 knowledge 的分析文里，但**能照着做的规则没有落到 roofs/skill**，
形状驱动策略只停在 `experiences/`。

**变更 / 结果**：
- `knowledge/architecture/roofs.md` 新增"半砖屋面必须闭合"：bottom/top/double
  三种状态的占高、全用 bottom 会每层留 0.5 缝、两条正路（bottom 外圈 +
  double 内圈，或 top/bottom 交替）、以及"半砖占比高不等于屋面"（卡森豪宅
  的 top 76.7% 是线脚）。
- `knowledge/architecture/decoration.md` 新增植物高度规则：土在 y、植物在 y+1。
- 新增 `knowledge/architecture/shape-driven.md`：形状驱动的适用条件、读参考
  时该看的四个数、边心距判定、逐层收缩参数、蘑菇比例与镂空屋面两个失败。
- `skills/minecraft-building/SKILL.md`：管线里加入"体块驱动 / 形状驱动"两条
  策略；失败表补"屋顶每层镂空""花草埋在土里"两行；参考补 shape-driven。
- `skills/minecraft-social/SKILL.md`：恢复两处被误删的边界规则（不抢玩家
  屏幕/菜单、玩家接手即停止控制），此前工作区里是删除状态。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-12 — 21 个蓝图的结构分析 + 两种分解法

**原因**：玩家要求把其余建筑也拆开看，并学习别人的建筑怎么搭。

**变更 / 结果**：
- 新增 `tools/summarize_litematic.py`：批量输出每栋的层剖面、顶部包围盒序列、
  候选楼板层、地形占比。
- 新增 `tools/structure_litematic.py`：单栋的层表 / 剖面 / 平面 ASCII 图。
- 新增 `tools/decompose_by_parts.js`：按高度段把蓝图拆成多件、分别落地摆放。
- 新增 `knowledge/architecture/how-blueprints-are-built.md`：
  - 屋顶四型（双坡/攒尖/带脊四坡/尖塔）可由"顶部包围盒宽度序列"判定，附实例。
  - 一半蓝图连地形一起存（曲奇店 28%…日式仓库 0%），读图时不要把草地当台基。
  - **分解规则要按类型换**：塔按楼层切（钟楼 6 段，累计 1450）；
    单层屋按高度切无效（曲奇店切出仍是整栋房子）。
  - 别人的具体手法：redstone_block+redstone_lamp 做室内灯、wall_sign 做立面招牌、
    烟囱顶 campfire、天守阁半砖 22% 出檐、大教堂单色 41% 靠体量。
- 两栋做了实际分解并摆到世界里：
  中世纪钟楼 6 段（305/443/276/223/176/27），曲奇店 5 段
  （地形 1487 / 地面 389 / 墙 1773 / 屋面 199 / 烟囱 24）。
- 截图 `screenshots/2026-12-12-decompose/`。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-12 — 蓝图逆向检查表 + 水边汤屋

**原因**：解析 22 个蓝图后确认，问题不是知识量，是知识没被用。
于是把对照写成检查表，并按表建了一栋。

**变更 / 结果**：
- 新增 `knowledge/architecture/reading-other-builds.md`：
  六项必查 + 数据到判断的翻译规则 + 22 个蓝图的实测参照表。
- 新增 `tools/analyze_litematic.py`：离线解析 `.litematic`（gzip+NBT），
  输出方块数 / 种类数 / 非完整方块占比；用实放结果校验过（钟楼 1450、
  曲奇店 3872）。
- 建成水边汤屋 `x1250..1286, z233..263`：台地、两层主体（二层外挑）、
  浴翼、檐下木台、下沉水池、石灯笼；氧化铜屋面。
- 实测：场地 4229 方块 / 25 种 / 14.9%；建筑本体 1802 / 21 / **35.1%**。
- **修正检查表**：非完整方块占比会被基座稀释，量之前必须把建筑体与场地
  分开，否则带大台地的建筑被判低。
- 记录四次返工：木框吃掉白墙、屋面塌成金字塔、两片屋面糊成一色、
  `light` 方块在灯笼里制造悬空缺口。
- 截图 `screenshots/2026-12-12-bath/`。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-12 — 用 Litematica 蓝图放置建筑

**原因**：玩家装了 Litematica，放入 22 个 `.litematic` 蓝图，让我照着放出来。
替代不可靠的"看图复刻"。

**变更 / 结果**：
- 路线定为：Litematica 只做解析，自己发 `setblock`。
  `createFromFile`（必须在客户端线程）→ `getAreaPositions` →
  `getSubRegionContainer(name).get(x,y,z)` → `BlockStateParser.serialize`。
- 新增 `tools/place_schematic.js` 与
  `knowledge/game-mechanics/litematica-schematics.md`。
- 实放：中世纪钟楼 16×35×16 / 1450 方块；曲奇店 33×35×44 / 3872 方块。
- 记录三条坑：`placeToWorld` 只写客户端（幽灵方块，`/fill` 删不掉）；
  分块粘贴任务在单机不落地（UNVERIFIED）；
  地面高程非全域一致（x≈1105 是 -33，x≈1200 以东是 -43）。
- 未实现 block entity NBT，标记为已知缺口。
- 截图 `screenshots/2026-12-12-schematics/`。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-12 — 非正交体块练习：八角塔 + 45° 拱廊

**原因**：玩家指出前几栋建筑越来越模板化，并要求"让命令量翻 10 倍一次"。
判断：流程只认能写进表格的矩形参数，工具只有 `/fill`，形式必然退化成盒子。

**变更 / 结果**：
- 先立形式命题（半径由连续曲线驱动、全部非轴对齐），再让构造服从。
- 在 x1086..1126, y=-32..4, z93..131 建成八角塔：台基→收分塔身→挑檐→
  四向拱敞廊→挑檐→塔身→檐口→凹曲线屋面，中心螺旋梯 15 级，中柱贯通。
- 45° 斜向拱廊自塔的 45° 面（入口所在面）伸出，柱位 t=4/8/12/14。
- 命令数 3134（塔 2800 + 拱廊 334），对照上一栋住宅 290，约 10.8×。
- 换成逐面建墙 + 面内坐标开洞，拱与棱线才不是锯齿/碎块。
- 修复两条可复现的坑：`/fill` 32768 格上限（清场需分块）；
  清场与重建同队列时去重必须查"意图状态表"，不能查世界状态。
- 未解决：第二体量只在南向成立，东南 3/4 构图塌陷。
- 截图 `screenshots/2026-12-12-tower/`；记录在 `experiences/2026/12-12-tower.md`。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-12 — 建筑设计测试 04：结构立面

**原因**：第四关要求 17×12×3 的立面，包含主体墙、≥2 种结构元素、
≥1 开口、≥2 个深度层次；禁止随机混块和纯颜色立体感。

**变更 / 结果**：
- 在 x950..966, y=-32..-21, z100..102 建成三开间立面：石砖基座/主墙，
  四根平滑砂岩柱、檐部、门框、窗框；中央门 + 两侧凹进窗。
- 深度层：z102 柱/檐/框，z101 主墙，z100 玻璃；突出/凹进均有结构理由。
- 首版材料分工导致主墙被框吃掉，调整为石墙 + 米色柱/框，层次更清楚。
- 截图 `screenshots/2026-12-12-exam-04/`；单次测试标 TESTED。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-12 — 建筑设计测试 03：两层小住宅

**原因**：第三关要求 ≤15×15 的两层住宅，一层入口/起居/储物，二层卧室，
楼梯连接，门窗定位，屋顶不侵占二层空间。

**变更 / 结果**：
- 在 x900..912, z100..110 建成 13×11 两层住宅：一层门厅/起居/储物，
  二层卧室 8×9；2×6 楼梯连接，二层楼板开洞。
- 屋顶双坡 7 格，二层平吊顶 -19，屋顶从 -18 起，二层净高 6 格。
- 施工检查补储物间围合、二层东窗、二层吊顶。
- 玩家反馈后修正：拆除储物间多余的 x909/z104 墙，储物区扩展到楼梯下方；
  二层门从 z105 移到楼梯末端 z103，避免进二层要跳。
- 截图 `screenshots/2026-12-12-exam-03/`；平面/剖面/坐标记录在
  `experiences/2026/12-12-exam-03.md`。单次测试标 TESTED。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-12 — 建筑设计测试 02：中世纪主楼 + 附属

**原因**：第二关要求主体 ≤13×17、总高 12–18、明确屋顶、至少一个附属、
≤5 种材料，且不允许复杂墙面装饰/渐变。

**变更 / 结果**：
- 在 x844..866, z99..115 建成 11×15 主楼（石基 + 白墙 + 深板岩双坡顶，
  总高 16）+ 西侧 6×7 披屋（总高 9）+ 2×2 烟囱（顶 17）。
- 材料 5 种：stone_bricks / white_concrete / dark_oak_log /
  deepslate_tiles / glass_pane；门洞留空，不用门方块。
- 方案检查发现东侧披屋会挡住主体侧影，改为西侧披屋；原因记录在
  `experiences/2026/12-12-exam-02.md`。
- 截图 `screenshots/2026-12-12-exam-02/`；单次测试标 TESTED。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-12 — 建筑设计测试 01：几何体块组合

**原因**：玩家开始建筑设计能力测试，第一关要求用 ≥2 种组合方式、≥4 个
不同尺寸长方体，在 25×25×20 内做无装饰体块构成。

**变更 / 结果**：
- 在 x700..722, z102..122 建成 5 个混凝土长方体：基座、垂直核心、水平
  横梁、低端块、西端立方；5 种颜色，无门窗/植物/纹理。
- 施工中发现 D 端块遮挡正面、E 立方遮挡侧面，按检查流程修改：D 北移/
  降低，E 移到横梁西端；原始与实际方案都记录在
  `experiences/2026/12-12-exam-01.md`。
- 截图 `screenshots/2026-12-12-exam-01/`；单次测试标 TESTED。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-12 — Slanted Manor 主视图复刻尝试

**原因**：玩家提供 Snarple "Slanted Manor" 主视图，要求按主视图复刻一个
类似的屋子，不要求逐块一致。

**变更 / 结果**：
- 在 x631..669, z82..96 建成石基 + 中央三层 + 两翼侧坡顶 + 白墙角塔
  + 两侧低翼的庄园；中央前山墙改为深色屋面 + 三扇白色老虎窗。
- 材料：white_concrete / dark_oak / deepslate / stone_bricks /
  orange_terracotta（后期改深木）/ waxed_copper / grass / azalea / vine。
- 约 1674 条命令；截图 `screenshots/2026-12-12-slanted-manor/`。
- 诚实差距：屋顶面积仍偏小、体量偏窄偏规则、石基绿植偏简单；只做到
  “同材质语言”，没做到参考的密集屋顶/悬挑花园。单栋只标 TESTED。
- 记录：`experiences/2026/12-12.md`；未 push。

**Git**：本地 commit；未 push。

## 2026-12-12 — 弧形屋顶学习与小样（Building 101 Roofs）

**原因**：玩家指出“屋顶要有弧度”是指屋顶剖面从平缓逐渐变陡，并提供了
Building 101 — Roofs 教程；需要用上半砖/楼梯做出连续弧线，而不是直斜线
或整块方块的阶梯。

**变更 / 结果**：
- 转写并保存 `youtube_transcripts/aUtiTxRw-4k.txt`；提取屋顶风格/坡度/
  脊梁先行、弧形屋顶先画曲线再填缝、尖塔用墙/栅栏收尖等方法。
- `knowledge/architecture/roofs.md`：修正“屋顶不能悬空”为视觉原则而非
  游戏机制；新增弧形屋顶参数（full → top slab → down-stairs ×3 →
  full+top slab → ridge），标 TESTED，注明跨度太短会退回阶梯。
- 建 13 深屋顶小样：第一版整块方块仍像阶梯；第二版用半砖/楼梯后，
  侧视出现连续凸曲线。截图 `screenshots/2026-12-12-roof-sample/`。
- 把参数套到小房子主屋顶（19×13，ridge z90）；侧视已有弧形轮廓。
  小房子仍为半成品（入口山墙像方塔、配色偏奶油+近黑），未 push。
- 记录：`experiences/2026/12-12.md`；单次只标 TESTED。

**Git**：本地 commit；未 push。

## 2026-12-12 — 古典欧式小洋楼（大型体量测试）

**原因**：玩家要求建一栋更大的古典欧式小洋楼，检验大型建筑体量控制，
并修正屋檐直斜线、石材做旧突兀的问题。

**变更 / 结果**：
- 在 x549..597, z24..49 建成三层主楼 31×19 + 两翼 9×13 + 中央四柱门廊
  + 三角山花/圆窗 + 前平台；无家具/软装。
- 主楼孟莎屋顶：8 层阶梯收分 + 倒楼梯弧檐 + 外圈半砖外翻 + 转角收弧
  + 老虎窗 + 中央弧形收口；两翼四坡顶 + 老虎窗。
- 暖色砂岩立面：smooth_sandstone 主色，sandstone/chiseled/cut 粗石基座，
  calcite 檐口/窗框；没有重苔藓/黑石做旧，避免高对比突兀斑块。
- 1872 条命令；截图 `screenshots/2026-12-12-classical-villa/`。
- 问题：屋檐弧度从正面仍偏含蓄、转角略尖、门廊柱 1×1 偏细；
  单栋只标 TESTED。
- 经验记录：`experiences/2026/12-12.md`；未 push。

**Git**：本地 commit；未 push。

## 2026-12-12 — 无装饰测试建筑建成（宏观到微观流程）

**原因**：验证重构后的 Requirements → Massing → Proportion → Spatial Layout →
Structure → Facade → Materials → Color & Shading 流程，不做 Decoration。

**变更 / 结果**：
- 在 x523..540, z22..36 建成无装饰石木馆：MAIN 15×11（石基+木上层+
  深板岩双坡）、WING 6×8（单坡）、TOWER 5×5（阶梯尖顶）、PORCH 4×2。
- 基 y=-32；塔高 19、主楼 17、翼楼 11、门廊 7；主楼双坡脊沿 x；
  翼楼单坡接主楼东墙；门廊自承重。
- 石基连续明暗场：stone_bricks/andesite/cobblestone/deepslate/blackstone，
  deepslate 过渡、黑石少量；上层 spruce + dark oak 框；深板岩屋顶。
- 1052 条命令；截图 `screenshots/2026-12-12-test-house/`。
- 问题：翼楼体量偏弱、塔楼贴主楼西墙、北/东窗偏密；单栋只标 TESTED。
- 经验记录：`experiences/2026/12-12.md`。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-12-12 — 重构三个建筑 Skill：宏观到微观流程

**原因**：玩家要求按统一管线重构 building / structure / material-distribution /
color-and-shading，区分体块与构造、材料与颜色、数值与感知，并给每条规则加
可信度/验证/scope 标签；具体案例比例迁到 knowledge，验证记录留在 experiences。

**变更**：
- `skills/minecraft-building/SKILL.md` v0.3：统一管线
  Requirements → Massing → Proportion → Spatial Layout → Structure → Facade →
  Materials → Color & Shading → Decoration；阶段门/交付物；设计表达模板
  （Massing Diagram / Floor Plan / Elevation / Section / Proportion Table）；
  EXACT / CONDITIONAL / HEURISTIC + UNTESTED / TESTED / VERIFIED + scope +
  evidence；机制 vs 视觉原则；子 Skill 重叠裁决；测试/版本规则。
- `structure/SKILL.md` v0.3：Requirements/Site、体块清单、Massing 操作
  （Addition/Subtraction/Intersection/Extension/Recession/Extrusion/Stepping）、
  体块关系、轮廓/视觉重心、屋顶形态 vs 构造、比例/平面/结构/立面；不强制
  奇数/固定比例/至少一处凹凸；派生操作标 UNTESTED。
- `material-distribution/SKILL.md` v0.2：结构/立面之后做区域 → 家族 →
  Primary/Secondary/Accent；60:30:10 仅作可调起点；案例比例引用
  `knowledge/block-palette/case-studies.md`。
- `color-and-shading/SKILL.md` v0.3：RGB/HSV 数值、感知色差、Minecraft 实际
  渲染三者分开；最终以游戏内截图判断；Shading 边界宽度/斑块尺寸/面积比例
  改为按墙面尺寸缩放的参数；区分材料面积比与明度层次比；案例比例迁出。
- 新增 `knowledge/block-palette/case-studies.md`；`gradients.md` 去掉具体
  案例数字，改为引用案例库。
- 新增 `experiences/2026/12-12.md`：重构记录 + 无装饰测试建筑设计表达。
- README 目录树更新；主 Skill 引用路径修正为 `../../knowledge/...`。
- 未 push。

**Git**：本地 commit；未 push（等玩家确认）。

## 2026-12-12 — 清理 Skill：验证记录归入 experiences

**原因**：玩家指出 Skill 不应包含验证记录、样板坐标、命令数和施工日志；
这些属于 `experiences/`，Skill 只保留可复用流程。

**变更**：
- `color-and-shading/SKILL.md`：移除验证记录/样板坐标/命令数；保留 Shading
  工作法、尺度规则、检查表、验证协议；A 石砖盘改为引用 knowledge。
- `material-distribution/SKILL.md`：移除两轮验证记录；保留原则/流程/协议；
  记录规则明确写进 experiences。
- `structure/SKILL.md`：移除 Massing/城堡/小屋/庄园验证记录；保留 8 主题、
  建筑师流程、失败表、验证协议；验证协议去掉具体尺寸。
- `experiences/2026/11-29.md` 增加“Skill 验证记录归档”说明；
  A palette 比例仍在 `knowledge/block-palette/gradients.md`。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-11-29 — 实用 A-frame 木屋（对比）

**原因**：玩家要求再搭一间实用的 A-frame 木屋，与奇幻树屋对比。

**变更 / 结果**：
- x=487..499, z=23..37 + 门廊；13×15，落地 A-frame 屋顶（云杉木板 +
  深色橡木脊）；正面玻璃山墙 + 3 宽门；背面木墙 + 小窗；门廊/石烟囱；
  阁楼/基础家具/木柴堆/长椅/小路；437 条命令。
- 截图：`screenshots/2026-11-29-aframe/`（front / three-quarter /
  comparison）。
- 屋顶台阶式、阁楼高度受限；与树屋同屏对比 fantasy vs practical。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-11-29 — 奇幻树屋（风格切换）

**原因**：玩家指出连续中世纪快过拟合，要求再搭一间木屋，奇幻/实用均可。

**变更 / 结果**：
- 奇幻树屋：5×5 树干 + 23×23 八边形平台 + 24 步绕树螺旋梯 + 9×9 八角木屋
  + 氧化铜锥顶 + 747 片树叶树冠 + 池塘/小路/灯笼/苔藓/紫水晶；1104 条命令。
- 刻意避开石+白+dark oak+deepslate 的中世纪套路，改用木/铜/叶/苔藓。
- 主 building Skill 增加“风格不要默认中世纪”；记录到 experiences/memory。
- 截图：`screenshots/2026-11-29-treehouse/`。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-11-29 — 30×30 石木庄园（Zach Nagel 流程应用）

**原因**：玩家让 agent 自行决定用途/风格，做一个 30×30 中型建筑。

**变更 / 结果**：
- 石木庄园/公会厅：site x=400..428,z=20..48（29×29）；主楼 29×15
  （墙 15+屋顶 8=23）+ 两翼 8×14（10+5=15）+ 门廊 7×4 两层阳台 +
  前院；1310 条命令。
- 中央烟囱；一层 A 石材（blackstone 2–3% → deepslate → cobble →
  andesite → stone bricks；苔藓底部）；上层冷白 + calcite/polished
  （无浅灰陶瓦）；dark oak 框；deepslate 屋顶。
- 主楼屋顶跨 15 短边；两翼跨 8；门廊自承重；窗对齐+过梁；服务梯井。
- 截图：`screenshots/2026-11-29-manor-30/`。
- 内饰未做；两翼仍偏对称；未 push。

**Git**：本地 commit；未 push。

## 2026-11-29 — 学习 Zach Nagel 建筑师流程（结构补充）

**原因**：玩家提供 Zach Nagel《An Architect's Approach to Minecraft Building》，
要求看看能否学到结构设计技巧。

**变更**：
- `structure/SKILL.md` 升 v0.2，增加“建筑师流程补充”（待验证）：
  Site → Program → Plan；中央核心；避免无意义对称；屋顶跨短边；
  门窗过梁/对齐；门廊自承重；Dado；檐口过渡；建造年代；楼梯宽度；
  施工顺序。
- `knowledge/architecture/roofs.md` 增加屋顶结构要点。
- `experiences/2026/11-29.md`、`memory/important-events.md` 记录。
- 用于修正 30×30 方案；未建、未 push。

**Git**：本地 commit；未 push。

## 2026-11-29 — 墙面/小屋反馈修正（黑石比例、尺度）

**原因**：玩家反馈 A 墙黑石比例应更小，deepslate 要夹在黑石与圆石之间；
中间 9×9 暖白小屋的浅灰陶瓦明度差太大、太突兀；现有建筑暂不修改。

**变更**：
- Skill / knowledge：深色端顺序改为 blackstone → deepslate → cobblestone →
  andesite → stone_bricks；blackstone 2–3%，deepslate 做过渡。
- 新增“尺度与变体强度”：小建筑主色 80–90%，浅灰/深色 5–10%；
  强对比留给 30×30 以上。
- experiences / memory 记录反馈；现有 A 墙/小屋/城堡/三间小屋不修改。
- 未 push。

**Git**：本地 commit；未 push。

## 2026-11-29 — 墙面 Shading 法通过 + 小屋石材外墙

**原因**：玩家反馈前两版墙像随机撒块；重读字幕、改为连续明暗场后，
玩家认可 4 面墙，A（石砖）最好，并建议底部加 blackstone。

**变更 / 结果**：
- 4 面墙最终版：A 石砖 54/22/7/10 + moss 7 + blackstone 5；
  B 原石 67/19/7 + moss 7；C 砂岩 57/37/6.5；D 红砖 46/43/11。
- 方法：连续明暗场；层内不随机；只在层边界 3×3 过渡；去画框/裂缝条。
- 9×9 小屋外墙 white_concrete 全部替换为 A 石材法（109 条命令），
  深色木框/玻璃/屋顶保留。
- Skill 升级 v0.2；knowledge/gradients、experiences、memory 记录。
- 截图：`screenshots/2026-11-29-wall-samples-3/`、
  `screenshots/2026-11-29-small-house-stone/`。
- 未 push（等玩家确认）。

**Git**：本地 commit；未 push。

## 2026-11-29 — 第二组墙面：4 种非白 palette（结构化）

**原因**：玩家指出小屋白墙像随机撒块，忘了前两个视频的 Color/Shading；
要求重做非白墙（石/原石为主，可带裂缝/苔痕，或其他颜色）。

**变更 / 结果**：
- z=44，x=200/221/242/263 建 4 面 17×9 墙，每面 1 格凸出边框/压顶；
  632 条命令。
- A 石砖+苔痕（主色 66%）、B 原石+裂缝（cobblestone 53%）、
  C 暖陶瓦（white_terracotta 56%）、D 深板岩（bricks 52%）。
- 设计规则：主色连续；辅助色成簇；裂缝/苔藓只在底部/接缝/边缘；
  固定特征簇；禁止逐格随机。
- 截图：`D:\AgentCraft\screenshots\2026-11-29-wall-samples-2\`。
- 待玩家反馈；未 push。

**Git**：本地 commit；未 push。

## 2026-11-29 — 9×9 小屋正式化（Massing 草模 → 正式建筑）

**原因**：玩家纠正：应先完成之前的 9×9 草模，再建 70×70；此前直接建城堡是跳步。

**变更 / 结果**：
- 在草模原位 x=220..228, z=62..70 重建正式小屋：主屋 9×9
  （两层，墙 10，屋顶 6，总高 16）+ 东侧翼 5×3 + 南门廊 3×2；221 条命令。
- 石基/白墙木框/双层窗 + 窗台/山墙窗/1 格出檐/烟囱/门廊斜顶/小路/路灯/
  基础内饰。
- 截图：`D:\AgentCraft\screenshots\2026-11-29-small-house\`。
- 教训：先完成当前草模/样板，再开下一个建筑。
- 未 push（等玩家确认）。

**Git**：本地 commit；未 push。

## 2026-11-29 — 70×70 城堡庄园

**原因**：玩家要求继续建一个约 70×70、高度不低的中等建筑。

**变更 / 结果**：
- 建 71×71 城堡庄园：外墙 + 四角塔 + 南门楼 + 中央主楼 25×25
  （5 层，高 38）+ 两翼 15×27；庭院道路/水井；1826 条命令。
- 材质：stone bricks + cobble/andesite/mossy 变体；white concrete +
  calcite/polished；dark oak 木框；deepslate 屋顶；红墙旗/灯笼。
- 截图：`D:\AgentCraft\screenshots\2026-11-29-castle\`。
- 未做内饰；未 push（等玩家确认）。

**Git**：本地 commit；未 push。

## 2026-11-29 — Massing 草模验证

**原因**：按 structure Skill 的验证协议，先做 9×9 羊毛 Massing 草模。

**变更 / 结果**：
- 主屋 9×9（白羊毛 8 高墙 + 红羊毛 5 行双坡屋顶，脊线居中）+
  东侧翼 5×3（浅灰墙 + 橙屋顶）+ 南门廊 3×2（黄柱 + 平顶）；
  30 条命令，无 no-op。
- 体块层级、比例（屋顶约 38% 总高）、奇数面宽/屋脊中心成立。
- 待改进：gable 端头改墙面材质、1 格出檐、Facade/Roof 样板、内饰另做专题。
- 截图：`D:\AgentCraft\screenshots\2026-11-29-massing\`。
- 未 push（等玩家看效果后确认）。

**Git**：本地 commit；未 push。

## 2026-11-29 — Structure & Composition Skill（AdieCraft 全流程）

**原因**：玩家指定 AdieCraft《How to be a Better Minecraft Builder - FULL MOVIE
Edition》，要求重点提取 Massing / Proportion & Scale / Structural Hierarchy /
Facade Design / Spatial Planning / Composition / Roof Design /
Architectural Depth 八个主题。

**变更**：
- 新建 `skills/minecraft-building/structure/SKILL.md`（v0.1），按 8 主题整理
  视频规则 + 本服已验证结构规则，含 10 步流程、失败表、验证协议。
- 主 building SKILL 引用；README 结构更新；experiences 记录学习。
- 未建样板、未 push。

**Git**：本地 commit；未 push。

## 2026-11-29 — Color & Shading Skill + 3 块样板验证

**原因**：玩家要求把视频学习总结成 Skill 并真正写入 `skills/`，然后记录并开样板验证。

**变更**：
- 新建 `skills/minecraft-building/color-and-shading/SKILL.md`（v0.1）：
  RGB/Hue-Value-Saturation；8 种配色方案；Itten 七对比 + color context；
  Texturing = Coloring；Shading 层叠法（重叠层、每层 2–3 个相邻明度、
  暗层更小、不允许孤立单块）；验证协议。
- 主 building Skill、material-distribution、README 增加引用；修正
  material-distribution 的知识文件相对路径。
- `knowledge/block-palette/color-theory.md` / `gradients.md` 增加 Snarple
  视频笔记（标注来源日期、待验证）。
- 17×9 样板 S1/S2/S3（x=215/236/257, z=52）：
  S2（新 palette + shading）明显改善；S1 证明旧 palette 缺明度差；
  S3 比旧 Organic 有层次但仍偏淡。
- `experiences/2026/11-29.md`、`memory/important-events.md` 记录。
- 未 push（等玩家确认）。

**Git**：本地 commit；未 push。

## 2026-11-29 — 材料分布第二轮：17×9 大墙

**原因**：玩家反馈 9×5 测试墙太小，只有 Gradient 勉强，其他不行；要求把墙做大。

**变更**：
- Skill 验证协议：Uniform 改为“3–5 色等量/均匀混合（问题基线）”。
- 5 面 17×9 大墙（x110..210, z52）：Uniform mix / Zoned / Gradient /
  Organic / Framed；多轮修正 3/4/5。
- 结果：Zoned 水平分区、Framed 2 高面板 + 石基座明显改善；Gradient 仍斑驳，
  Organic 仍偏淡/孤立；尺寸不是唯一问题。
- 更新 `skills/minecraft-building/material-distribution/SKILL.md` 验证记录、
  `experiences/2026/11-29.md`、`memory/important-events.md`。
- 未 push（玩家要求）。

**Git**：本地 commit；未 push。

## 2026-11-29 — 材料分布 Skill + 五面测试墙

**原因**：玩家指出“会配色但不会放”，颜色相近方块的位置缺乏空间组织；
要求创建 material-distribution Skill，并用 5 面测试墙验证（不造房子）。

**变更**：
- 新建 `skills/minecraft-building/material-distribution/SKILL.md`（v0.1）：
  Palette ≠ Distribution；Primary/Secondary/Accent；60:30:10；区域划分；
  Structured/Organic Gradient；视觉节奏；10 步流程；建造后检查；验证协议。
- 主 `skills/minecraft-building/SKILL.md` 引用新 Skill；README 结构更新。
- 在 x=130..182, z=52 建 5 面 9×5 测试墙（Uniform / Zoned / Gradient /
  Organic / Framed）；同一 4 色；120 条命令；关键方块验证通过。
- `experiences/2026/11-29.md`、`memory/important-events.md` 记录首轮观察。
- Skill 仍为 v0.1，待重复验证；未 push。

**Git**：本地 commit；未 push（等玩家确认）。

## 2026-11-28 — 晚场：三栋 palette 练习小屋

**原因**：玩家反馈酒馆墙面混色仍不理想，建议在新建建筑上多练 block palette。

**变更**：
- 在酒馆东边（x130..166, z30..38）新建三栋 9×9 小屋：冷白灰泥、
  暖白陶瓦、石屋；石路、路灯、花盆；765 条命令，关键方块验证通过。
- `experiences/2026/11-28.md` 增加晚场记录；
  `knowledge/block-palette/color-theory.md` 与 `gradients.md` 增加三栋对照；
  `memory/important-events.md` 记录本次练习。
- 没有更新 Skill：palette 对照只实践了一次，先留在 knowledge/experiences，
  待重复验证后再提炼。

**Git**：本地 commit；未 push（等玩家确认）。

## 2026-11-28 — 记录 GitHub 仓库管理流程

**原因**：用户给出 GitHub 仓库与维护规则；把规则写进 README，确保后续会话
按同一流程执行，避免误 push、敏感信息上传或把游戏日志直接塞进 Skill。

**变更**：
- README 增加 Commit 规范、Push 审核流程、每次游戏结束后的 8 步流程与汇报清单、
  禁止上传清单。
- 本次仅为文档更新；无 push。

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
