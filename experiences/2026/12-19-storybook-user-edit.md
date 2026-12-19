# 2026-12-19 — 玩家手改童话木屋：薄墙/展示架/半木构架/门廊与屋顶细部（评价与学习）

玩家对返工后的童话木屋做了大量手工修改，让我观察并评价；同时纠正了我对
`schematics/windows` 里活板门用途的理解。

## 玩家纠正：活板门与展示架

- 活板门确实可以当窗扉，但玩家投影里活板门**不是窗扇**，而是**薄墙**：3/16 厚，用来
  勾勒曲线、做外凸窗框的垂直边；小窗户用完整方块做框太大，所以用薄片。
- **只有苍白橡木 / 深色橡木 / 云杉木活板门**材质没有透明/镂空部分，做薄片/薄墙一般只用
  这三种；其它材质活板门有镂空。
- **展示架（shelf）**也可当薄墙：形状像 `[`（左侧靠墙）或 `]`（右侧靠墙），自带折边，
  很适合包窗框的竖边、台阶状转角和外凸框。
- 我的窗户尺度大，窗台用半砖/台阶就可以，不必强行模仿小窗的薄活板门。

## 玩家改了什么（扫描 + 截图观察）

范围 `x2260..2310,z415..460`；主要新增方块：jungle_shelf 7、oak_shelf 4、
spruce_shelf 3；stripped_dark_oak_wood 37、stripped_spruce_wood 16、
stripped_birch_wood 10、stripped_jungle_wood 6、mangrove_wood 5；dark_oak_door 4、
dark_oak_trapdoor 2、jungle_wall_hanging_sign 2、iron_chain 2；oak_fence_gate 11、
jungle_fence_gate 1、jungle_fence 2、jungle_stairs 10；chiseled_tuff_bricks 36、
tuff_brick_wall 28、tuff_wall 6；deepslate_brick_stairs 19、cracked_deepslate_bricks 12、
polished_deepslate* 15、deepslate_tile_wall 6（塔帽/凸窗帽顶竖饰）；以及大量花/草/藤。

1. **前立面外凸窗框与花箱**（N 面上下窗）：外侧层用 `jungle/oak/spruce_shelf`
   facing east/west 做细竖边与弧形阶梯转角，`jungle_wall_hanging_sign` 做深色竖条，
   配合楼梯/闭合活板门收口；上窗底部加展示架花箱 + flowering_azalea_leaves + vine。
2. **木格窗框**：主楼 N/S/E/W 与塔楼矩形窗洞内的玻璃板被清空，改用 `*_fence` 竖梃、
   `*_fence_gate` 横档/小扇、`stairs` 顶部收角；玻璃只保留在凸窗曲面上（玻璃块/玻璃板）。
   窗户变成开敞木格窗/凉廊感。**东/南山墙圆窗现在是 3×3 空气洞**（未见玻璃）。
3. **半木构架/立面层次**：stripped 深色橡木/云杉/白桦/丛林木/红树木做转角柱、腰线、
   窗套、山墙竖/横梁，打破平面；塔身与东/西山墙出现清晰木骨架。
4. **入口**：门改为 2×2 深色橡木双开门 + 门顶深色橡木活板门，两侧铁链吊灯，
   门廊柱改为 tuff_brick_wall 柱身 + chiseled_tuff_bricks 柱头/柱础，与塔楼石带呼应；
   原大拱廊保留，形成“大拱廊套小门”的深门廊。
5. **塔楼石墙**：保留 stone_bricks→tuff_bricks→deepslate_bricks 明暗，塔顶石带改为
   chiseled_tuff_bricks，与过渡色凝灰岩砖衔接。
6. **屋顶/烟囱**：保留深板岩瓦屋顶，补 deepslate_brick_stairs/cracked_deepslate_bricks/
   polished_deepslate 等修整屋脊、檐角和塔帽交界；塔帽/凸窗帽顶用 deepslate_tile_wall
   做尖饰（替代金块/灯笼）；烟囱上部用 stone_brick_wall / tuff_brick_wall / tuff_wall /
   stone_brick_stairs 做出收分、挑檐和冠部。
7. **场地**：石径加宽并混入更多碎石/圆石/石头/凝灰岩/苔藓/土径与石头按钮小石子，
   草地上撒蒲公英/罂粟/矢车菊/高草/矮草，路径和建筑过渡更自然。
8. 把此前我用的 oak_trapdoor 窗台/门窗扇统一换成了**不透明**的 spruce_trapdoor，
   门顶用 dark_oak_trapdoor（符合“只用不透明活板门做薄片”的规则）。

## 评价（要点）

- 做得好的：
  * 展示架 `[`/`]` 当薄墙是这套修改里最聪明的一笔：3/16 薄、自带折边，能把窗框从
    “贴墙一圈”变成有深度、有圆角的外凸框；比整块楼梯/木板轻，近看线条丰富。
  * 花箱 + 藤蔓 + 高草打破方盒子感，并软化了窗与墙的硬边。
  * stripped 木构架把原本靠色阶硬撑的平面变成有结构的半木立面；门廊柱改凝灰岩砖
    与塔楼石带、烟囱 tuff 墙连成同一套中性石色。
  * 烟囱收分+挑冠、塔帽 wall 尖饰、塔楼石墙三阶明暗，都比我的版本更完整、更“建出来”的。
  * 入口改为小门+深廊+铁链吊灯，尺度更亲近，保留大拱廊又有了内外两层。
- 可再推敲/需确认：
  * 主窗全部去掉玻璃：近看木格栅+深窗洞层次很好，但南/东/西立面从远处看是连续黑洞，
    略像未完工或开敞凉廊；若不是刻意做开窗，可在木格后加一层玻璃/染色玻璃/玻璃板，
    既保留框架又把洞感压下去。
  * 东侧山墙 oculus 目前是 3×3 空气洞（没有玻璃或格栅），从侧面很显眼；若是通风口/
    阁楼开口可加一圈细框/格栅收边，否则补玻璃更完整。
  * 展示架/木构架/吊牌/楼梯/活板门混用了 jungle/oak/spruce/dark oak/stripped birch 等
    多种木色，近看手作感强；若想更统一，可把次要装饰收拢到 2 种木色。
- 我学到的：薄墙（活板门/展示架）不是“缩小的窗扇”，而是**轮廓线工具**；先有曲线
  轮廓（窗框外凸、圆角、拱顶），再选 3/16/细折边方块去描线；玻璃格栅不是必须，
  必要时用不透明活板门/展示架/墙/楼梯组合出厚度，别拿完整方块硬框小窗。
