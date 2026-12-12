# Gradients & Wall Shading

> 这是**通用知识/方法笔记**，不是案例配方。具体墙面的比例、坐标、命令数、
> 截图在 `case-studies.md` 与 `experiences/`；Skill 的参数化流程见
> `../../skills/minecraft-building/color-and-shading/SKILL.md`。
> 学习日期：2026-11-28；更新：2026-12-12（案例比例迁出，参数按尺寸缩放）。

## 通用规则

- 用 **3–4 个同色系、明度步均匀**的方块，按明度从浅到深排列；具体数量按
  墙面尺寸/风格调整，不是固定值。
- 主色占主导，变体总量控制在辅助范围；超过会变“迷彩”。起始参考
  50–70% 主色 / 20–30% 辅助 / 5–15% 暗部，必须按尺寸/风格标定。
- 边界不要一条直线：用 70/30 → 50/50 → 30/70 的抖动/重叠；边界宽度和
  斑块尺寸按墙面短边缩放（见 color-and-shading §3.2），不要固定 2–3 格
  或固定 2×2/3×3。
- 噪声/粗簇用于打散边界，但层内不要逐格概率随机；不允许孤立单块。
- 竖向渐变：深色在下、浅色在上（或按用途反向）；粗噪声可跨行一致，
  形成自然雨痕。
- 先在按目标尺寸缩放的小样上试；白天、夜晚、火把光各看一次。
- 次要变体成簇出现，不要形成可读的重复图案。
- 石基/潮湿处用 mossy/cracked；白墙不要长满苔藓；最暗 accent 的比例
  小于过渡色，中间值负责过渡。

## 三个容易混淆的“比例”

1. **材料面积比**：每种方块占多少面积；由材料角色/区域决定。
2. **明度层次比**：远看 light/mid/dark 各占多少；由 Shading 场决定。
3. **变体强度**：小建筑上浅灰/深色的可见程度；小面积强跳会突兀。

三者要分别检查，不能用一个百分比代替另一个。小建筑（约 9×9）主色可到
80–90%、变体 5–10%；更大面积才承受更强对比——这是尺度经验，仍需截图确认。

## 连续 Shading 场（2026-11-29 起）

- 墙面不是“概率撒块”；先定连续明暗场（圆形/对角/泪滴/方形）。
- 层内不随机；只在层边界附近混相邻明度；暗层/侵蚀在底部/边缘/接缝。
- 远看检查：像迷彩/糊成一片就减块或调面积，不要继续加块。
- 两色过渡：同时 tint/shade，或找“同明度、同饱和度、色相居中”的块；
  不要用很灰/很脏的块硬过渡。
- Texturing = Coloring：远处纹理消失，只剩平均色；按颜色/明度组织，
  不要靠单块纹理噪点。
- 游戏内截图是最终判断；HEX/HSV 数值、资源包、光照、shader 都会改变观感。

## 案例（不在此复制数字）

- A 石砖墙、B/C/D 墙、白墙/三栋 9×9 小屋、30×30 庄园、树屋/A-frame
  → `case-studies.md`。
- 这些是 TESTED 案例，不是普遍规律；新墙面按尺寸/风格重新标定参数。
- 历史反例：跨家族混搭（冷白 + 暖陶瓦 + 灰褐）、替换比例过高，会同时
  产生色相跳、纹理冲突和突兀过渡；修正为同家族 + 连续场 + 小比例变体。
  具体数值见 `case-studies.md` 与 `../../experiences/2026/11-28.md`。

## 来源

- https://www.youtube.com/watch?v=jrCNMHACGik （Snarple 色彩理论，2026-11-29）
- https://www.youtube.com/watch?v=lp6Wj2E4khs （Snarple texturing/shading，2026-11-29）
- https://minecraft.pl/poradniki/budowanie-poradniki/gradientowe-sciany
- https://minecraft.pl/poradniki/budowanie-poradniki/teksturowanie-scian
- https://minecraftgradient.blog/
- https://blockblend.app/guides/medieval-palette-guide
