"""Mine how a block is actually used, from the blueprint corpus.

For a block name, gather every placement in the schematics tree and summarise
its state, its neighbours and its height band. This is how you discover that a
trapdoor standing vertically with solid neighbours on both sides is being used
as a thin wall, not as a hatch.

Usage:
  python tools/block_roles.py "D:/.../schematics" spruce_trapdoor oak_trapdoor
  python tools/block_roles.py --dir ... --json out.json
"""
import os, sys, json, glob

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from litematic_states import blocks_state, split_state

AIR = ('air',)


def is_air(name):
    return name in AIR or name.endswith('air') or name.endswith('air[')


def scan(corpus, wanted, skip=()):
    files = sorted(glob.glob(os.path.join(corpus, '**', '*.litematic'), recursive=True))
    files = [f for f in files if not any(s in f for s in skip)]
    acc = {w: {'n': 0, 'files': set(), 'props': {}, 'above': 0, 'below': 0,
               'sides': 0, 'same': 0, 'same_up': 0, 'same_dn': 0,
               'bands': [0, 0, 0], 'samples': [], 'rows': []}
           for w in wanted}
    for path in files:
        try:
            blocks, size = blocks_state(path)
        except Exception as e:
            print('SKIP', os.path.basename(path), repr(e)[:60], file=sys.stderr)
            continue
        if not blocks:
            continue
        ys = [p[1] for p in blocks]
        ymin, ymax = min(ys), max(ys)
        span = max(1, ymax - ymin)
        name_by_pos = {}
        for pos, s in blocks.items():
            name_by_pos[pos] = split_state(s)[0]
        for pos, s in blocks.items():
            name, props = split_state(s)
            if name not in acc:
                continue
            a = acc[name]
            a['n'] += 1
            a['files'].add(os.path.basename(path))
            for k, v in props.items():
                d = a['props'].setdefault(k, {})
                d[v] = d.get(v, 0) + 1
            x, y, z = pos
            up = name_by_pos.get((x, y + 1, z), 'air')
            dn = name_by_pos.get((x, y - 1, z), 'air')
            if not is_air(up):
                a['above'] += 1
            if not is_air(dn):
                a['below'] += 1
            if up == name:
                a['same_up'] += 1
            if dn == name:
                a['same_dn'] += 1
            sides = 0
            same = 0
            for dx, dz in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nb = name_by_pos.get((x + dx, y, z + dz), 'air')
                if not is_air(nb):
                    sides += 1
                    if nb == name:
                        same += 1
            a['rows'].append((props, y, ymin, span, not is_air(up), not is_air(dn), sides, same))
            a['plane'] = a.get('plane', {'vertical': 0, 'horizontal': 0, 'none': 0})
            a['plane'][visual_plane(name, props)] += 1
            a['sides'] += sides
            a['same'] += same
            pct = (y - ymin) / span
            a['bands'][0 if pct < 0.34 else (1 if pct < 0.67 else 2)] += 1
            if len(a['samples']) < 6:
                a['samples'].append((os.path.basename(path), pos, s))
    return acc


def report(acc, cross=None, by=None):
    for name, a in acc.items():
        n = a['n']
        if not n:
            print('=== %s: not found' % name)
            continue
        print('=== %s  placements=%d  files=%d' % (name, n, len(a['files'])))
        for k in sorted(a['props']):
            vals = a['props'][k]
            top = sorted(vals.items(), key=lambda kv: -kv[1])[:6]
            print('  %-10s %s' % (k, ' '.join('%s:%d%%' % (v, round(c * 100 / n)) for v, c in top)))
        print('  context   solid-above=%d%%  solid-below=%d%%  same-above=%d%%  same-below=%d%%  avg-side-neighbours=%.2f  same-block-neighbours=%.2f' % (
            round(a['above'] * 100 / n), round(a['below'] * 100 / n),
            round(a['same_up'] * 100 / n), round(a['same_dn'] * 100 / n),
            a['sides'] / n, a['same'] / n))
        print('  height    low=%d%% mid=%d%% high=%d%%' % (
            round(a['bands'][0] * 100 / n), round(a['bands'][1] * 100 / n), round(a['bands'][2] * 100 / n)))
        pl = a.get('plane')
        if pl and sum(pl.values()):
            print('  plane     vertical=%d%%  horizontal=%d%%' % (
                round(pl.get('vertical', 0) * 100 / n), round(pl.get('horizontal', 0) * 100 / n)))
        if by:
            groups = {}
            for row in a['rows']:
                props, y, ymin, span, up, dn, sides, same = row
                g = groups.setdefault(props.get(by, '-'), {'n': 0, 'up': 0, 'dn': 0, 'sides': 0, 'same': 0})
                g['n'] += 1; g['up'] += up; g['dn'] += dn; g['sides'] += sides; g['same'] += same
            print('  by %-7s %s' % (by, '  '.join(
                '%s:n=%d up=%d%% dn=%d%% sides=%.1f same=%.1f' % (
                    k, g['n'], round(g['up'] * 100 / g['n']), round(g['dn'] * 100 / g['n']),
                    g['sides'] / g['n'], g['same'] / g['n'])
                for k, g in sorted(groups.items()))))
        if cross:
            k1, k2 = cross
            tab = {}
            for row in a['rows']:
                props = row[0]
                v1 = props.get(k1, '-'); v2 = props.get(k2, '-')
                tab[(v1, v2)] = tab.get((v1, v2), 0) + 1
            keys1 = sorted(set(k[0] for k in tab)); keys2 = sorted(set(k[1] for k in tab))
            print('  cross     %s x %s' % (k1, k2))
            print('            %-10s %s' % ('', ' '.join('%-10s' % x for x in keys2)))
            for r in keys1:
                print('            %-10s %s' % (r, ' '.join('%-10s' % ('%d%%' % round(tab.get((r, c), 0) * 100 / n)) for c in keys2)))
        for f, pos, s in a['samples'][:3]:
            print('  e.g.      %s %s %s' % (f, pos, s))


def orientation(props):
    """Visual plane of the block, not just its facing.

    Trapdoors are the trap: `facing` is always horizontal in modern versions,
    but the model is a 3/16 board that lies flat when open=false and stands
    vertical when open=true (see assets/.../models/block/*_trapdoor_*.json).
    """
    f = props.get('facing')
    if f in ('up', 'down'):
        return 'horizontal'
    if f:
        return 'vertical'
    return 'none'


def visual_plane(name, props):
    """True plane of the geometry: trapdoors lie flat closed, stand when open."""
    if 'trapdoor' in name:
        return 'vertical' if props.get('open') == 'true' else 'horizontal'
    if 'door' in name or 'fence_gate' in name:
        return 'vertical'
    return orientation(props)


if __name__ == '__main__':
    args = sys.argv[1:]
    as_json = '--json' in args
    skip = []
    cross = None
    by = None
    if '--by' in args:
        i = args.index('--by')
        by = args[i + 1]
        del args[i:i + 2]
    if '--cross' in args:
        i = args.index('--cross')
        cross = tuple(args[i + 1].split(','))
        del args[i:i + 2]
    if '--skip' in args:
        i = args.index('--skip')
        skip = [args[i + 1]]
        del args[i:i + 2]
    if '--dir' in args:
        i = args.index('--dir')
        corpus = args[i + 1]
        wanted = [a for a in args[:i] + args[i + 2:] if not a.startswith('--')]
    else:
        corpus, wanted = args[0], args[1:]
        wanted = [w for w in wanted if not w.startswith('--')]
    acc = scan(corpus, wanted, skip)
    if as_json:
        out = {}
        for k, a in acc.items():
            b = {kk: (sorted(vv) if isinstance(vv, set) else vv) for kk, vv in a.items()}
            b['samples'] = [list(x) for x in b['samples']]
            out[k] = b
        print(json.dumps(out, ensure_ascii=False, indent=1))
    else:
        report(acc, cross, by)
