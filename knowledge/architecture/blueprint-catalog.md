# 蓝图库分类（2026-12-13）

`D:\Modrinth App\profiles\Olivia\schematics\` 已按风格分成七个文件夹，
根目录不再直接放蓝图。**扫描脚本要递归子目录**，否则会读到 0 个文件。

| 文件夹 | 数量 | 内容 |
|---|---|---|
| `日式和风` | 19 | 和风连廊、六角亭、宇治平等院凤凰堂、日式仓库/神社/四重塔/住宅、明神式鸟居、白塔天守阁、木构内饰、樱花小木屋/树小屋、苍樱别墅；新增和风民居、日式住宅_二、日式生存小屋、樱花町屋、sakura_island、Sushi and Bar |
| `中式东方` | 18 | 唐屋_大、江南小院、花萼相辉之楼、四川三合院、黄顶吊脚楼、财神庙、莲花寺、月宫、云澜境、亭子、茶坊；新增中式廊桥城楼、中式花舍、佛光寺大殿、兰亭天章寺、岳阳楼主楼、药师寺三重塔_西塔、monastery Spinjitzu |
| `欧式中世纪` | 30 | 钟楼/酒馆/生存基地、铜顶房屋×2、欧式酒馆/公寓楼、卡森豪宅、小城堡、凯旋门、勃兰登堡门、西洋风建筑、温室图书馆、交易大厅、巴黎圣母院、圣埃德/大/杜鹃/微型教堂；新增希腊神殿、Italian_House、italian_abode/deli/gelato_shop/vineyard_house、italyhouse1、Villa Fiorita、Large_medieval_house、bakery、P_TuscanVilla |
| `现代工业` | 20 | 化工科技庇护所/列车、霓虹公寓、绝区零咖啡店、锅炉房、蒸汽朋克宅邸、日光站；新增俄式砖房_二、赛博朋克黄色小屋、现代空间、贫民窟公寓、Cinnabar Apartments A/B、akirabuilds-nyc、new york street、new-york-house、Steampunk_factory5、Cirle/Square/Striagle Cabin |
| `奇幻魔法` | 25 | 奇幻农舍、奇趣帽屋、幻想商店、炼金工坊、棚屋奇境、混沌之塔、班德尔城、甲壳小屋、秘识之馆、粉色幻想小屋、糖果城堡、蘑菇城堡、菌生大屋、蔚蓝居所、魔女炼药坊、魔法空岛、红蘑菇蜜脾小屋、紫水母/图腾大教堂、红砂岩/爬行者神庙、幽匿神殿；新增 Frostforge Workshop、P_SapphireCottage、tangerine temple、凋零风暴小屋_白桦林 |
| `乡野小屋` | 35 | 原各类小屋、农舍、山庄、商铺、面包房、交易所、生存点；新增 Grass House、crimson cottage、desert haven、house-47、house-from-abfielder、marigold、swampy shelter、P_chickenhut、P_Penjbarn |
| `环境与地形` | 5 | P_PalmPack1、P_SprucePack1、P_SpookyTrees1、rolofoloitlay2、Japanese_Cherry_Base |

合计 152 个 litematic（1 个 `.schem` 在 中式东方）。

## 分类判断说明

- **按风格不按功能**：教堂没有单列"宗教"类，哥特/古典教堂归 `欧式中世纪`，
  奇幻配色的教堂与神庙归 `奇幻魔法`，莲花寺归 `中式东方`。
- **蘑菇/糖果/帽屋之类归奇幻**：判断依据是配色与形体不写实，不是名字里有没有"奇幻"。
- **日式与中式**：用构造特征分——天守阁、神社、鸟居、樱花系、木构内饰归日式；
  唐屋、江南院、三合院、吊脚楼、佛寺归中式；`亭子`/`茶坊` 偏中式命名。
- `windows/`（9 个窗户小样）是玩家自己建的对照库，未参与分类、未移动。
- **新增 `环境与地形`**：树包（树叶 62–66%）和地形底座（rolofoloitlay2 505k 方块、
  水/石/沙为主；Japanese_Cherry_Base 128×64×128）不属于建筑风格，但造景要用。

## 第二批的观察（2026-12-13）

- 活板门当薄墙是常规操作：Grass House 7%、P_SapphireCottage 7%、
  italian_vineyard_house 7%、swampy shelter 6%、desert haven 5%。
- 羊毛当灰泥：Large_medieval_house 6% light_gray_wool、italian_abode 8% white_wool、
  bakery 6% light_gray_wool。
- `light` 当隐形照明：现代空间 27%、Square Cabin 16%、Striagle Cabin 11%。
- 珊瑚当粉色树冠：Japanese_Cherry_Base 21% dead_brain_coral、sakura_island 6% brain_coral。
- `-bloxelizer` / `-from-abfielder` 是从现实建筑体素化的模型：方块种类特别多
  （NY Street 209 种），形状占比低；适合学比例与细节密度。
- 新方块：house-from-abfielder 出现 `cinnabar_slab` / `cinnabar_stairs`（26.3）。

## 复现

- 第一批映射：`D:\AgentCraft\schematic_style_map.json`（97 个）。
- 第二批映射：`D:\AgentCraft\schematic_style_map2.json`（41 个）。
- 重新分类时改映射再执行移动；先跑覆盖校验（每个文件恰好出现一次）。
- 解析器的坑：带 emoji 的图内标题是 CESU-8，`utf-8` 解码会崩，
  `analyze_litematic.py` / `structure_litematic.py` 已改为 `errors='replace'`。
