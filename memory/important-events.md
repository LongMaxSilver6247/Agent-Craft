# Important Events

## 2026-11-21 — 第一次会话

- 连上 MCP，角色在出生点白桦林；关闭暂停菜单后探索。
- 起点脚下发现地牢（约 y=-31，刷怪笼 + 2 箱子，未探索）。
- 向东/东南探索上千格，砍树做木工具。
- 在河边（约 x1167,z1132）盖 5×5 木屋：两层、平顶、门/窗/床/工作台/熔炉。
- 与 LongMaxSilver 建立游戏内沟通；LongMaxSilver 送过羊毛/沙子。

## 2026-11-22 — 物资目标 + 9×11 木屋

- 完成：橡木木板 128、圆石 167、铁锭 12、煤 64。
- 用户提醒：用正确工具、掉落物要捡、树叶不用刻意挖。
- 建 9×11 两层中世纪木屋（坡屋顶、门廊、窗、床、工作台/箱子/熔炉）。
- 用户在东/南侧放圆石（对方的工程），没有动。

## 2026-11-28 — 五重塔、酒馆、建筑学习

- 超平坦创造世界：建日式五重塔（40,40，33×33 台基、四层塔身、鸟居、
  石灯笼、樱花树、神龛）。
- 用户批评：五重塔每层用半砖当楼板，视觉上悬空；要求换主题，建
  “生存能建、实用、有设计感”的建筑。
- 建生存向中世纪酒馆（100,40，15×19 两层）：石基、木构、整层橡木楼板
  （墙顶 + 4 根原木梁）、双坡屋顶、山墙/脊梁、门廊、烟囱、客房、
  水井/农田/庭院。
- 用户反馈：白墙太干净、墙太平；橡木楼梯椅子 facing 反了。
- 修正椅子（facing = 椅背方向，人朝反向坐）；尝试做旧（第一版四色跨家族
  混搭、替换 ~50%，颜色/纹理突兀）；给墙加窗台/檐托/斜撑/门框/山墙中柱。
- 用户提供《Minecraft 建筑设计学习指南》；学习 minecraft.pl、Wiki、
  BlockBlend、Astroworld、配色工具等；建立 ARCHITECTURE_KNOWLEDGE。
- 白墙重做：冷白矿物系 4 色（white_concrete 77%、calcite 12.6%、
  polished_diorite 9.6%、diorite 0.9%），总变体 23%，下灰上白渐变。
- 用户要求把三个平面文件改为 skills/knowledge/memory/experiences 结构；
  建立本仓库。
- 关键教训：一次成功不等于技能；失败要记录原因和修复；Skill 增量更新；
  Commit 写原因；Push 前确认；不提交敏感信息。
- 晚场：酒馆东边建三栋 9×9 palette 练习小屋（冷白灰泥 / 暖白陶瓦 / 石屋），
  765 条命令；同一结构下对比三种材质家族。

## 2026-11-29 — 材料分布 Skill + 五面测试墙

- 创建 `skills/minecraft-building/material-distribution/SKILL.md`（v0.1）：
  区分 Color Palette 与 Color Distribution，定义 Primary/Secondary/Accent、
  区域（Foundation/Main Wall/Structural Frame/Windows+Doors/Roof/Decoration）、
  Structured/Organic Gradient、视觉节奏、10 步流程与建造后检查。
- 在 x=130..182, z=52 建 5 面 9×5 测试墙（Uniform / Zoned / Structured Gradient /
  Organic / Framed），同一套 4 色（white_concrete/calcite/polished_diorite/
  diorite）；120 条命令，关键方块验证通过。
- 首轮观察：Zoned/Framed 结构最清楚；Gradient 方向明确但底部 diorite 斑点偏重；
  Organic 斑块自然、无孤立单块；Uniform 仅基线。
- Skill 仍为 v0.1，待重复验证后再升级。
- 第二轮：17×9 大墙重做；Zoned/Framed 改善；Gradient 仍斑驳、Organic 仍偏淡；
  尺寸不是唯一问题，diorite 纹理/斑块尺度是关键。

## 2026-11-29 — Color & Shading Skill + 样板验证

- 学习 Snarple 两个视频（颜色理论 + texturing/shading），只看字幕。
- 新建 `skills/minecraft-building/color-and-shading/SKILL.md`（v0.1），
  把“选色按 Hue/Value/Saturation + 层叠 Shading”写成可执行流程。
- 3 块 17×9 样板：旧 palette + shading / 新 palette + shading /
  新 palette + 污渍。新 palette + shading 明显比旧 Gradient 平滑；
  旧 palette 缺明度差，救不了；污渍仍偏淡，需要更大暗核。
- 教训：S3 先 fill 白底再 setblock 同色，101 条 no-op 红字；以后先读方块。

## 2026-11-29 — 结构设计 Skill（AdieCraft 全流程）

- 学习 AdieCraft 83 分钟建筑全流程，提取 8 主题：Massing、比例尺度、
  结构层级、立面、平面、构图、屋顶、深度。
- 新建 `skills/minecraft-building/structure/SKILL.md`（v0.1）。
- 关键规则：先羊毛体块草模；奇数面宽；屋脊梁从顶向下；接屋顶做泛水；
  观看距离决定细节；深度靠 1 格凹凸/颜色假阴影。
- 视频未覆盖内饰；下一步做 Massing 草模/Facade/Roof 样板。
- Massing 草模验证：主屋 9×9（8 高墙 + 5 高双坡屋顶，脊线居中）+
  东侧翼 5×3（低屋顶）+ 南门廊 3×2；30 条命令；体块层级/比例/屋脊中心成立；
  gable 端头待改墙面材质，未做出檐/内部分隔；玩家看效果后再决定 push。

## 2026-11-29 — 9×9 小屋完成 + 跳步教训

- 玩家纠正：先完成 9×9 草模，再建 70×70；之前直接建城堡是跳步。
- 在草模原位建成正式小屋：主屋 9×9（两层，墙 10，屋顶 6，总高 16）+
  东侧翼 5×3 + 南门廊 3×2；石基/白墙木框/双层窗/山墙窗/1 格出檐/烟囱/
  门廊/小路/路灯；基础内饰（床/箱子/工作台/熔炉/梯子）。
- 221 条命令；截图 `screenshots/2026-11-29-small-house/`。
- 教训：先完成当前草模/样板，再开下一个建筑；不要跳步。
- 未 push。

## 2026-11-29 — 70×70 城堡庄园

- 玩家要求继续建一个约 70×70、高度不低的中等建筑；选址 x=300..370, z=20..90。
- 建 71×71 外层城墙 + 四角塔 + 南门楼 + 中央主楼 25×25（5 层，高 38）+
  两翼 15×27；庭院道路/水井；1826 条命令。
- 主楼/两翼 Tudor 白墙 + 深色木框 + 深板岩屋顶；外墙/石基材质变体；
  白墙 calcite/polished 变体；庭院 cobblestone 路、水井、红墙旗、灯笼。
- 客户端渲染距离约 2 区块，无法一张拍全；室内未做（内饰专题后续）。
- 未 push（等玩家确认）。

## 2026-11-29 — 第二组墙面（非白，结构化）

- 玩家指出小屋白墙像随机撒块；重做 4 面非白墙（z=44）：
  A 石砖+苔痕、B 原石+裂缝、C 暖陶瓦、D 深板岩；632 条命令。
- 设计规则：主色连续、辅助色成簇、裂缝/苔藓只在底部/接缝/边缘、
  固定特征簇、1 格凸出边框；禁止逐格随机。
- 截图 `screenshots/2026-11-29-wall-samples-2/`；待玩家选哪面顺眼。
- 未 push。

## 2026-11-29 — 墙面 Shading 法通过（A）

- 4 面非白墙（石砖/原石/砂岩/红砖）按“连续明暗场 + 边界过渡”重做；
  玩家认可，A（石砖）最好；底部加 blackstone 后更满意。
- 方法固定：3–4 同色系块；主色 50–65%；层内不随机；只在层边界 2–3 格
  混相邻色；苔藓/黑石只放底部/边缘；不加画框。
- 9×9 小屋外墙 white_concrete 全部换成 A 石材法（109 条命令），木框/玻璃/
  屋顶保留；截图 `screenshots/2026-11-29-small-house-stone/`。
- 未 push。

## 2026-11-29 — 墙面/小屋反馈 + 下一步 30×30

- A 墙黑石比例要更小（2–3%）；blackstone → deepslate → cobblestone →
  andesite → stone_bricks 的顺序过渡。
- 中间 9×9 暖白小屋的 light gray terracotta 明度差太大、太突兀；
  小建筑变体强度要低（主色 80–90%，浅灰/深色 5–10%）。
- 现有建筑不修改；下一步复习结构设计，做 30×30 中型建筑。

## 2026-11-29 — 学习 Zach Nagel 建筑师流程

- Site → Program → Plan；围绕中央烟囱/核心布置；先平面再立面。
- 避免无意义对称；屋顶跨短边；门窗过梁/对齐；门廊自承重；
  Dado 勒脚；檐口渐深色过渡；建造年代决定做旧强度。
- 用于修正 30×30 方案；未建、未 push。

## 2026-11-29 — 30×30 石木庄园（Zach Nagel 流程）

- 用途/风格：石木庄园/公会厅；site x=400..428,z=20..48（29×29）。
- 主楼 29×15（墙 15+屋顶 8=23）+ 两翼 8×14（10+5=15）+ 门廊 7×4
  两层阳台 + 前院；中央烟囱；一层 A 石材 + 上层冷白 + dark oak 框 +
  deepslate 屋顶；1310 条命令。
- 主楼屋顶跨 15 短边，两翼跨 8，门廊自承重；窗对齐+过梁；黑石 2–3%
  底部 + deepslate 过渡；无浅灰陶瓦。
- 截图 `screenshots/2026-11-29-manor-30/`；内饰未做；未 push。

## 2026-11-29 — 奇幻树屋（风格切换）

- 玩家指出连续中世纪快过拟合；要求木屋，奇幻/实用均可。
- 建奇幻树屋：5×5 树干 + 23×23 八边形平台 + 24 步螺旋梯 + 9×9 八角木屋
  + 氧化铜锥顶 + 747 片树叶树冠 + 池塘/小路/灯笼；1104 条命令。
- 主题：wood/copper/leaves/moss/amethyst；避开石+白+deepslate 的中世纪。
- 截图 `screenshots/2026-11-29-treehouse/`；平台偏大、木屋偏小；未 push。
