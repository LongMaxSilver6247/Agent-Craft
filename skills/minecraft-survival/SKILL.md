---
name: minecraft-survival
description: Survive and gather in Minecraft: correct tools, mining, crafting, inventory, food, and safety.
---

# Minecraft Survival

> 状态：稳定流程。一次成功不算技能；新的配方/技巧先在 experiences 验证多次再改这里。

## 何时使用

- 需要采集材料、挖矿、砍树、合成、储备物资。
- 生存模式下的日常行动与风险控制。

## 出发前

1. 清点背包（`dump` 一次）；确认工具、食物、火把、工作台、箱子。
2. 检查工具耐久（`getDamageValue()` / `getMaxDamage()`）；批量工作带备用。
3. 明确目标数量（按 64 一组分堆）与返回点。

## 采集与挖矿

- **正确工具**：原木用斧、石头/矿石用镐、土/沙用锹；武器用剑。
- 挖矿优先 Baritone `MineProcess`：
  - `mp.onLostControl()` 重置 → `mp.mineByName(数量, ['名字'])` → 监控库存/`isActive()`。
  - 达到数量立刻 `mp.cancel()`；刷 “Unable to find any path” 就取消换区域。
- 砍树：一次砍完整棵树，走到树桩位置捡掉落；高处掉落卡在树叶上可放弃。
- 掉落物必须扫：`World.getEntities(距离, 'minecraft:item')` 找地面掉落并走过去捡。
- 不刻意挖树叶；原木砍掉后树叶会自然凋落。
- 直挖竖井要盖洞口；注意水/岩浆。

## 合成与库存

- 槽位映射、已验证配方见 `knowledge/game-mechanics/inventory-crafting.md`。
- 一次只做一个配方；合成前确认源堆数量；检查结果槽（防止按钮/压力板）。
- 合成格有残留先清空；关闭界面前确认光标为空（否则物品掉落/丢失）。
- 目标按 64 一组计数；多余物资存箱子，背包留空间。

## 安全

- 血量/饥饿下降先吃东西/撤退；夜晚注意怪物。
- 床：多人服务器需要所有玩家都睡才能跳过夜晚。
- 不破坏玩家正在使用/刚建好的东西。
- 不擅自用作弊命令，除非玩家明确授权。

## 常见失败与修复

| 失败 | 原因 | 修复 |
|---|---|---|
| 工具中途报废 | 没有备用/用错工具 | 带备用，按方块选工具 |
| 合成出按钮/压力板 | 源堆不够一次配方/格子有残留 | 检查源堆、清空合成格、单次合成 |
| 关闭容器丢物品 | 光标上有物品 | 先放回背包/箱子再关 |
| 掉落物没捡 | 拾取半径 ~1.3 格 | 走到树桩/矿点扫一圈 |
| 挖矿卡住 | 路径不可达 | 取消进程，换区域/手动 |

## 参考

- `knowledge/game-mechanics/inventory-crafting.md`
- `knowledge/game-mechanics/block-interaction.md`
- `knowledge/game-mechanics/baritone.md`
- `skills/minecraft-exploration/SKILL.md`
