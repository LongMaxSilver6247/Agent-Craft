"""Measure the visual language of a block from its texture.

Reads the extracted Minecraft assets (textures/block/*.png) and reports the
numbers a builder reacts to: average colour and luminance, saturation,
contrast, texture edge density, mean run length of similar pixels (pattern
scale) and the share of opaque pixels.

Usage:
  python tools/block_visuals.py spruce_trapdoor stone_bricks
  python tools/block_visuals.py --assets "D:/AgentCraft/assets/minecraft" oak_planks
"""
import sys, os, statistics

from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import block_assets

DEFAULT_ASSETS = r'D:/AgentCraft/assets/minecraft'
PREFERRED_SUFFIXES = ['', '_top', '_side', '_front', '_bottom', '_stage0']
STRIP_PREFIXES = ['waxed_', 'stripped_', 'smooth_']
STRIP_SUFFIXES = ['_slab', '_stairs', '_wall', '_door', '_trapdoor', '_fence',
                  '_pane', '_button', '_pressure_plate', '_sign', '_bars',
                  '_carpet', '_plate']


def candidate_names(name):
    out = [name]
    for p in STRIP_PREFIXES:
        if name.startswith(p):
            out.append(name[len(p):])
    for s in STRIP_SUFFIXES:
        if name.endswith(s):
            out.append(name[:-len(s)])
    out += [n.replace('cut_copper', 'copper') for n in list(out)]
    seen, res = set(), []
    for n in out:
        if n not in seen:
            seen.add(n); res.append(n)
    return res


def texture_dir(assets):
    return os.path.join(assets, 'textures', 'block')


def find_texture(assets, name):
    d = texture_dir(assets)
    if not os.path.isdir(d):
        return []
    have = set(os.listdir(d))
    for cand in candidate_names(name):
        for suf in PREFERRED_SUFFIXES:
            f = cand + suf + '.png'
            if f in have:
                return [os.path.join(d, f)]
    return []


def rgb_metrics(path):
    im = Image.open(path).convert('RGBA')
    w, h = im.size
    px = im.load()
    vals, lum, sat = [], [], []
    Lg = [[None] * w for _ in range(h)]
    total_px = w * h
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a < 128:
                continue
            vals.append((r, g, b))
            L = 0.2126 * r + 0.7152 * g + 0.0722 * b
            lum.append(L)
            Lg[y][x] = L
            mx, mn = max(r, g, b), min(r, g, b)
            sat.append(0 if mx == 0 else (mx - mn) / mx)
    if not vals:
        return None
    ar = sum(v[0] for v in vals) / len(vals)
    ag = sum(v[1] for v in vals) / len(vals)
    ab = sum(v[2] for v in vals) / len(vals)
    q = [[None if Lg[y][x] is None else int(Lg[y][x] // 24) for x in range(w)] for y in range(h)]
    edges = total = 0
    runs = []
    for y in range(h):
        run = 0
        for x in range(w):
            if q[y][x] is None:
                if run:
                    runs.append(run); run = 0
                continue
            if x + 1 < w and q[y][x + 1] is not None:
                total += 1
                if q[y][x] != q[y][x + 1]:
                    edges += 1
                    if run:
                        runs.append(run); run = 0
                    continue
            run += 1
        if run:
            runs.append(run)
    return {
        'size': '%dx%d' % (w, h),
        'rgb': (round(ar), round(ag), round(ab)),
        'L': round(statistics.mean(lum)),
        'L_sd': round(statistics.pstdev(lum)),
        'sat': round(100 * statistics.mean(sat)),
        'edge': round(100 * (edges / max(1, total))),
        'run': round(statistics.mean(runs) if runs else 0, 1),
        'opaque': round(100 * len(vals) / total_px),
    }


def describe(assets, block):
    # Authoritative route: blockstates -> models -> textures.
    paths = block_assets.texture_paths(block)
    # Fallback for blocks whose model lives outside the vanilla namespace.
    if not paths:
        paths = find_texture(assets, block)
    out = []
    for p in paths:
        try:
            m = rgb_metrics(p)
            if m:
                m['file'] = os.path.basename(p)
                out.append(m)
        except Exception as e:
            out.append({'file': os.path.basename(p), 'error': repr(e)[:60]})
    return out


def main():
    args = sys.argv[1:]
    assets = DEFAULT_ASSETS
    if '--assets' in args:
        i = args.index('--assets'); assets = args[i + 1]; del args[i:i + 2]
    blocks = [a for a in args if not a.startswith('--')]
    print('%-24s %-20s %3s %3s %4s %4s %5s %5s' % ('block', 'texture', 'L', 'sd', 'sat', 'edge', 'run', 'opaque'))
    for b in blocks:
        res = describe(assets, b)
        if not res:
            print('%-24s (no texture)' % b)
            continue
        for m in res:
            if 'error' in m:
                print('%-24s %-20s ERROR %s' % (b, m['file'], m['error']))
                continue
            print('%-24s %-20s %3d %3d %4d %4d %5.1f %4d%%  rgb%s' % (
                b, m['file'], m['L'], m['L_sd'], m['sat'], m['edge'], m['run'], m['opaque'], m['rgb']))


if __name__ == '__main__':
    main()
