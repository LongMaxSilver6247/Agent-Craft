"""Cross-reference every block used in the corpus with its geometry and texture.

One pass over the schematics tree counts each block, then each block is looked
up in the extracted assets: shape class (full / slab / thin / post / column),
texture luminance, saturation, edge density and pattern scale (run).

Usage:
  python tools/block_catalog.py "D:/.../schematics" --top 60
  python tools/block_catalog.py ... --tsv out.tsv
"""
import os, sys, glob, statistics

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from litematic_states import blocks_state, split_state
import block_assets
import block_visuals

DEFAULT_CORPUS = r'D:/Modrinth App/profiles/Olivia/schematics'


def scan(corpus, skip=('windows',)):
    files = sorted(glob.glob(os.path.join(corpus, '**', '*.litematic'), recursive=True))
    files = [f for f in files if not any(s in f for s in skip)]
    acc = {}
    for path in files:
        try:
            blocks, size = blocks_state(path)
        except Exception as e:
            print('SKIP', os.path.basename(path), repr(e)[:50], file=sys.stderr)
            continue
        if not blocks:
            continue
        ys = [p[1] for p in blocks]
        ymin, ymax = min(ys), max(ys)
        span = max(1, ymax - ymin)
        for pos, s in blocks.items():
            name, _ = split_state(s)
            a = acc.setdefault(name, {'n': 0, 'files': set(), 'bands': [0, 0, 0]})
            a['n'] += 1
            a['files'].add(os.path.basename(path))
            pct = (pos[1] - ymin) / span
            a['bands'][0 if pct < 0.34 else (1 if pct < 0.67 else 2)] += 1
    return acc


def hue_of(rgb):
    r, g, b = rgb
    mx, mn = max(rgb), min(rgb)
    d = mx - mn
    if d == 0:
        return 0
    if mx == r:
        h = ((g - b) / d) % 6
    elif mx == g:
        h = (b - r) / d + 2
    else:
        h = (r - g) / d + 4
    return round(h * 60)


def color_family(rgb, sat):
    if sat < 8:
        return 'neutral'
    h = hue_of(rgb)
    if h < 15 or h >= 345:
        return 'red'
    if h < 45:
        return 'orange'
    if h < 70:
        return 'yellow'
    if h < 160:
        return 'green'
    if h < 200:
        return 'cyan'
    if h < 260:
        return 'blue'
    if h < 320:
        return 'purple'
    return 'pink'


def metrics(name):
    info = {'shape': '?', 'L': -1, 'sat': -1, 'run': -1, 'edge': -1,
            'rgb': '-', 'hue': -1, 'color': '?'}
    try:
        info['shape'] = block_assets.shape_of(name)
    except Exception:
        pass
    try:
        res = block_visuals.describe(block_visuals.DEFAULT_ASSETS, name)
        if res and 'L' in res[0]:
            m = res[0]
            info.update(L=m['L'], sat=m['sat'], run=m['run'], edge=m['edge'],
                        rgb='%d,%d,%d' % m['rgb'], hue=hue_of(m['rgb']),
                        color=color_family(m['rgb'], m['sat']))
    except Exception:
        pass
    return info


def main():
    args = sys.argv[1:]
    corpus = DEFAULT_CORPUS
    if args and not args[0].startswith('--'):
        corpus = args[0]; args = args[1:]
    top = 60
    if '--top' in args:
        top = int(args[args.index('--top') + 1])
    tsv = None
    if '--tsv' in args:
        tsv = args[args.index('--tsv') + 1]
    acc = scan(corpus)
    rows = []
    cache = {}
    for name, a in acc.items():
        if name not in cache:
            cache[name] = metrics(name)
        m = cache[name]
        n = a['n']
        rows.append({
            'name': name, 'n': n, 'files': len(a['files']),
            'low': round(a['bands'][0] * 100 / n), 'mid': round(a['bands'][1] * 100 / n),
            'high': round(a['bands'][2] * 100 / n), **m,
        })
    rows.sort(key=lambda r: -r['n'])
    if tsv:
        cols = ('name', 'n', 'files', 'shape', 'L', 'sat', 'run', 'edge',
                'low', 'mid', 'high', 'rgb', 'hue', 'color')
        with open(tsv, 'w', encoding='utf-8') as f:
            f.write('\t'.join(cols) + '\n')
            for r in rows:
                f.write('\t'.join(str(r[k]) for k in cols) + '\n')
        print('wrote', tsv, 'rows', len(rows))
    print('%-30s %7s %5s %-7s %4s %4s %5s %4s  %s' % ('block', 'count', 'files', 'shape', 'L', 'sat', 'run', 'edge', 'height low/mid/high'))
    for r in rows[:top]:
        print('%-30s %7d %5d %-7s %4d %4d %5.1f %4d  %3d/%3d/%3d' % (
            r['name'][:30], r['n'], r['files'], r['shape'], r['L'], r['sat'], r['run'], r['edge'],
            r['low'], r['mid'], r['high']))


if __name__ == '__main__':
    main()
