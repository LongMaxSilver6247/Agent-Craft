# Block Entry Template

> 单方块词条的统一模板。已有词条写法见 `../block-roles.md`；
> 数据来源与口径见 `../README.md` 与 `../fundamentals/texture.md`。
> 规则：
> - 无数据填 `null` 或 `unknown`，**不编造缺失数值**；
> - 推断值不写成实测值；几何、贴图、语料、视觉作用分别标验证状态；
> - 不同 Minecraft 版本/资源包的样本不能混为同一版本记录；
> - 缺什么就空着并写明"未验证"，比编一个数字有价值。

```yaml
sample_id: <block>_<state>_001

identity:
  block_id: minecraft:
  display_name:
  minecraft_version:
  resource_pack: vanilla
  shader: disabled

state:
  # 完整状态维度，例：facing / half / open / hinge / shape / waterlogged / up ...
  facing: null
  half: null
  open: null

geometry:
  render_geometry:        # full / slab / stairs / thin_plate / post / composite ...
  elements: []            # 多盒模型必须列全，不能只写外接盒
  dimensions: [null, null, null]   # 1/16 单位
  thickness: null
  silhouette:
  orientation:
  model_reference:        # blockstates -> models 路径

texture:
  texture_file: block/
  texture_type:           # uniform / granular / linear / regular_pattern / irregular
  texture_scale:          # micro / medium / large
  directional: null
  metrics:
    mean_luma: null
    luma_sd: null
    mean_saturation: null
    edge_density: null
    run_length: null
    opacity_ratio: null
  metric_version:         # 例如 tools/block_visuals.py（口径见 fundamentals/texture.md）

color:
  primary_color:
  hue:                    # warm / neutral / cool 或具体色相
  value:                  # light / mid / dark
  saturation:             # low / medium / high
  scene_color: null       # 游戏内实测颜色，未测填 null
  source: texture_analysis

noise:
  texture_noise: pending
  color_noise: pending
  spatial_noise: pending
  structural_noise: pending

rendering:
  transparency:           # opaque / transparent / cutout / translucent
  emissive: false
  biome_tint: false
  shaders: disabled

corpus:
  occurrence_count: null
  blueprint_count: null
  state_frequency: null
  common_neighbors: []
  height_distribution: null   # low / mid / high

roles:
  construction_roles: []      # 见 analysis/block-role-inference.md
  component_roles: []
  visual_effects: []

observation:
  viewpoints: []              # front / side / diagonal / top
  distance: null
  lighting: null
  screenshots: []             # 路径相对 D:\AgentCraft\screenshots

evidence:
  geometry:  { type: asset_extraction, status: untested }
  texture:   { type: texture_analysis, status: untested }
  corpus:    { type: blueprint_statistics, status: untested }
  visual:    { type: in_game_observation, status: untested }

rule_type: CONDITIONAL        # EXACT / CONDITIONAL / HEURISTIC / OBSERVATION
verification: UNTESTED        # UNTESTED / TESTED / VERIFIED
scope: ""
confidence: LOW               # LOW / MEDIUM / HIGH
evidence_refs: []             # 工具/数据表/截图/experiences 日期
limitations: []
notes: >
```

## 配套自然语言段落（写入 `../block-roles.md` 时）

1. 几何与状态
2. 贴图与色彩
3. 单块视觉效果
4. 邻接与空间关系
5. 候选建筑角色
6. 可能的失败场景
7. 尚待验证的问题

## 字段检查清单

- [ ] 外接尺寸 / 厚度 / 模型组成 / 方向性 / 状态差异（Geometry）
- [ ] 主色 / 纹理尺度 / 边缘密度 / run / 方向性 / 统计方法（Texture）
- [ ] 贴图颜色 vs 场景颜色、色彩空间、相邻材料差异（Color）
- [ ] 透明/透光与遮挡效果（Transparency）
- [ ] 常见高度带、邻接、连续性、表面位置（Spatial Context）
- [ ] 角色、成立条件、视觉效果、反例/替换后果（Roles）
- [ ] rule_type / verification / scope / confidence / evidence / 未解决问题（Validation）
