"""Reverse lookup: given a need, list candidate blocks.

Reads analysis/block_catalog.tsv (built by block_catalog.py) and filters by
visual classes plus the position profile observed in the corpus.

Examples:
  python tools/role_index.py --role base --texture crushed --top 10
  python tools/role_index.py --role wall --color warm --value light
  python tools/role_index.py --role roof --texture flat
  python tools/role_index.py --role thin --top 15
  python tools/role_index.py --write-md analysis/role_index.md
"""
import sys, os, csv

DEFAULT_TSV = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'analysis', 'block_catalog.tsv')

WARM = {'red', 'orange', 'yellow', 'pink'}
COOL = {'green', 'cyan', 'blue', 'purple'}
THIN_SHAPES = {'thin', 'pane'}
RAIL_SHAPES = {'fence', 'wall', 'bars'}
MATERIAL_PATTERNS = (
    'stone', 'brick', 'deepslate', 'andesite', 'diorite', 'granite', 'tuff',
    'calcite', 'sandstone', 'quartz', 'prismarine', 'blackstone', 'basalt',
    'obsidian', 'terracotta', 'concrete', 'wool', 'planks', '_log', '_wood',
    'hyphae', '_stem', 'bamboo', 'copper', 'glass', 'clay', 'mud', 'moss',
    'netherrack', 'end_stone', 'purpur', 'amethyst', 'iron_block', 'gold_block',
    'dripstone', 'bone_block', 'smooth_', 'polished_', 'chiseled_', 'cut_',
    'tiles', 'mosaic', 'tiled', 'resin', 'pale_oak', 'cherry', 'mangrove',
    'crimson', 'warped', 'packed_mud', 'sea_lantern',
)
NON_MATERIAL = {
    'redstone_lamp', 'smoker', 'furnace', 'blast_furnace', 'chest', 'lectern',
    'scaffolding', 'crafting_table', 'cartography_table', 'smithing_table',
    'loom', 'barrel', 'composter', 'beehive', 'bookshelf', 'chiseled_bookshelf',
    'decorated_pot', 'campfire', 'soul_campfire', 'jukebox', 'note_block',
    'target', 'grindstone', 'stonecutter', 'anvil', 'cauldron', 'bell',
    'beacon', 'lodestone', 'chain', 'ladder', 'rail', 'observer', 'piston',
    'hopper', 'dropper', 'dispenser',
}


def is_material(name):
    if name in NON_MATERIAL:
        return False
    if name.endswith(('_leaves', '_sapling', '_flower', '_grass', '_fern', '_vine')):
        return False
    return any(p in name for p in MATERIAL_PATTERNS)


def load(path):
    rows = []
    with open(path, encoding='utf-8') as f:
        for r in csv.DictReader(f, delimiter='\t'):
            for k in ('n', 'files', 'L', 'sat', 'edge', 'hue', 'low', 'mid', 'high'):
                r[k] = int(float(r[k]))
            r['run'] = float(r['run'])
            rows.append(r)
    return rows


def texture_class(r):
    if r['edge'] <= 40 and r['run'] >= 3.5:
        return 'flat'
    if r['edge'] >= 45 and r['run'] <= 2.0:
        return 'crushed'
    return 'mid'


def value_class(r):
    if r['L'] < 70:
        return 'dark'
    if r['L'] < 160:
        return 'mid'
    return 'light'


def color_class(r):
    c = r['color']
    if c == 'neutral':
        return 'neutral'
    if c in WARM:
        return 'warm'
    if c in COOL:
        return 'cool'
    return c


def role_of(r):
    s = r['shape']
    if s in THIN_SHAPES:
        return 'thin'
    if s in RAIL_SHAPES:
        return 'rail'
    if s == 'carpet':
        return 'floor'
    if s == 'stairs':
        return 'stairs'
    if s == 'slab':
        return 'roof' if r['high'] >= 30 else 'slab'
    if s == 'post' or s == 'column':
        return 'post'
    if s == 'full':
        if r['low'] >= 60:
            return 'base'
        if r['high'] >= 30:
            return 'roof'
        if r['mid'] >= 45:
            return 'wall'
        if min(r['low'], r['mid'], r['high']) >= 15:
            return 'trim'
    return 'other'


def match(r, args):
    if not args.get('include_nonmaterial') and not is_material(r['name']):
        return False
    if r['n'] < args['min_count']:
        return False
    if r['files'] < args['min_files']:
        return False
    if args['role'] and args['role'] != 'all' and role_of(r) != args['role']:
        return False
    if args['shape'] and r['shape'] != args['shape']:
        return False
    if args['texture'] and texture_class(r) != args['texture']:
        return False
    if args['value'] and value_class(r) != args['value']:
        return False
    if args['color']:
        c = color_class(r)
        if args['color'] == 'warm' and c != 'warm':
            return False
        if args['color'] == 'cool' and c != 'cool':
            return False
        if args['color'] not in ('warm', 'cool') and c != args['color']:
            return False
    return True


def show(rows, top):
    rows = sorted(rows, key=lambda r: (-r['files'], -r['n']))
    print('%-34s %7s %5s %-7s %-7s %4s %-4s %4s %5s %4s  %s' % (
        'block', 'count', 'files', 'shape', 'texture', 'L', 'val', 'sat', 'run', 'edge', 'height'))
    for r in rows[:top]:
        print('%-34s %7d %5d %-7s %-7s %4d %-4s %4d %5.1f %4d  %d/%d/%d' % (
            r['name'][:34], r['n'], r['files'], r['shape'], texture_class(r),
            r['L'], value_class(r), r['sat'], r['run'], r['edge'],
            r['low'], r['mid'], r['high']))
    print('(%d matches)' % len(rows))


def table(rows, top=8):
    rows = sorted(rows, key=lambda r: (-r['files'], -r['n']))[:top]
    out = ['| 方块 | 用量 | 文件 | L | 饱和 | run | edge | 低/中/高 |',
           '|---|---|---|---|---|---|---|---|']
    for r in rows:
        out.append('| `%s` | %d | %d | %d | %d | %.1f | %d | %d/%d/%d |' % (
            r['name'], r['n'], r['files'], r['L'], r['sat'], r['run'], r['edge'],
            r['low'], r['mid'], r['high']))
    return '\n'.join(out)


def write_md(rows, path):
    L = ['# 角色反查表', '',
         '由 `tools/role_index.py` 从 `analysis/block_catalog.tsv` 生成；用量为全语料',
         '摆放数，文件数表示有多少栋建筑用了它。候选按"被多少栋建筑使用"排序。', '']
    sections = [
        ('基座 / 勒脚（低处 ≥60%）', {'role': 'base'}),
        ('墙体 / 填充（中部 ≥45%）', {'role': 'wall'}),
        ('屋面 / 檐口（高处 ≥30%）', {'role': 'roof'}),
        ('通体线脚（三段都 ≥15%）', {'role': 'trim'}),
        ('薄墙 / 门窗（thin/pane）', {'role': 'thin'}),
        ('栏杆 / 栏板（fence/wall/bars）', {'role': 'rail'}),
    ]
    base = {'min_count': 200, 'min_files': 2, 'texture': None, 'value': None,
            'color': None, 'shape': None, 'role': None}
    for title, extra in sections:
        args = dict(base); args.update(extra)
        sel = [r for r in rows if match(r, args)]
        L += ['## ' + title, '', table(sel), '']
    # texture x colour for full blocks
    L += ['## 平坦大面（flat × 明度）', '']
    for v in ('dark', 'mid', 'light'):
        args = dict(base); args.update({'texture': 'flat', 'value': v})
        sel = [r for r in rows if match(r, args)]
        L += ['### ' + {'dark': '深色', 'mid': '中明度', 'light': '浅色'}[v], '', table(sel, 6), '']
    L += ['## 暖色墙（warm × 墙体）', '']
    args = dict(base); args.update({'role': 'wall', 'color': 'warm'})
    L += [table([r for r in rows if match(r, args)]), '']
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(L))
    print('wrote', path)


def main():
    args = sys.argv[1:]
    tsv = DEFAULT_TSV
    if '--tsv' in args:
        tsv = args[args.index('--tsv') + 1]
    rows = load(tsv)

    def opt(name, default=None, cast=str):
        if '--' + name in args:
            return cast(args[args.index('--' + name) + 1])
        return default

    if '--write-md' in args:
        write_md(rows, args[args.index('--write-md') + 1])
        return
    a = {
        'role': opt('role', 'all'), 'shape': opt('shape'), 'texture': opt('texture'),
        'value': opt('value'), 'color': opt('color'),
        'min_count': opt('min_count', 200, int), 'min_files': opt('min_files', 2, int),
        'include_nonmaterial': '--include-nonmaterial' in args,
    }
    show([r for r in rows if match(r, a)], opt('top', 20, int))


if __name__ == '__main__':
    main()
