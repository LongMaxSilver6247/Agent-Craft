"""Measure the visual language of a block from its texture.

For each requested block, find its texture inside the client jar and report the
numbers a builder actually reacts to: average colour and luminance, saturation,
contrast, texture edge density, and the mean run length of similar pixels
(a proxy for pattern scale: bricks are large, dirt is fine).

Usage:
  python tools/block_visuals.py spruce_trapdoor stone_bricks
  python tools/block_visuals.py --jar "path/to/client.jar" --blocks-file list.txt

The default jar is the patched client bundled with the local NeoForge meta.
Textures are from that jar's version; classic blocks barely change between
26.1 and 26.3.
"""
import sys, os, io, zipfile, statistics

from PIL import Image

DEFAULT_JAR = (r'D:/Modrinth App/meta/libraries/net/neoforged/'
               r'minecraft-client-patched/26.1.0.19-beta/'
               r'minecraft-client-patched-26.1.0.19-beta.jar')

PREFERRED_SUFFIXES = ['', '_top', '_side', '_front', '_bottom', '_stage0']
STRIP_PREFIXES = ['waxed_', 'stripped_', 'smooth_']
STRIP_SUFFIXES = ['_slab', '_stairs', '_wall', '_door', '_trapdoor', '_fence',
                  '_pane', '_button', '_pressure_plate', '_sign', '_bars',
                  '_carpet', '_plate', '_bricks']


def candidate_names(name):
    out = [name]
    for p in STRIP_PREFIXES:
        if name.startswith(p):
            out.append(name[len(p):])
    for s in STRIP_SUFFIXES:
        if name.endswith(s):
            out.append(name[:-len(s)])
    # cut_copper -> copper
    out += [n.replace('cut_copper', 'copper') for n in list(out)]
    # dedupe, keep order
    seen, res = set(), []
    for n in out:
        if n not in seen:
            seen.add(n); res.append(n)
    return res


def find_texture(z, name):
    base = 'assets/minecraft/textures/block/'
    names = set(n for n in z.namelist() if n.startswith(base) and n.endswith('.png'))
    wanted = []
    for cand in candidate_names(name):
        for suf in PREFERRED_SUFFIXES:
            p = base + cand + suf + '.png'
            if p in names and p not in wanted:
                wanted.append(p)
        if wanted:
            break
    if not wanted:
        for cand in candidate_names(name):
            wanted = [n for n in names if os.path.basename(n).startswith(cand + '.')][:3]
            if wanted:
                break
    return wanted[:3]


def rgb_metrics(im):
    im = im.convert('RGBA')
    w, h = im.size
    px = im.load()
    vals = []
    lum = []
    sat = []
    Lg = [[None] * w for _ in range(h)]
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
    # edge density and run length on a quantised luminance grid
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
    edge_density = edges / max(1, total)
    run_mean = statistics.mean(runs) if runs else 0
    return {
        'size': '%dx%d' % (w, h),
        'rgb': (round(ar), round(ag), round(ab)),
        'L': round(statistics.mean(lum)),
        'L_sd': round(statistics.pstdev(lum)),
        'sat': round(100 * statistics.mean(sat)),
        'edge': round(100 * edge_density),
        'run': round(run_mean, 1),
    }


def describe(jar, block):
    z = zipfile.ZipFile(jar)
    found = find_texture(z, block)
    if not found:
        return None
    out = []
    for path in found:
        try:
            im = Image.open(io.BytesIO(z.read(path)))
            m = rgb_metrics(im)
            if m:
                m['file'] = os.path.basename(path)
                out.append(m)
        except Exception as e:
            out.append({'file': os.path.basename(path), 'error': repr(e)[:40]})
    return out


def main():
    args = sys.argv[1:]
    jar = DEFAULT_JAR
    if '--jar' in args:
        i = args.index('--jar'); jar = args[i + 1]; del args[i:i + 2]
    blocks = [a for a in args if not a.startswith('--')]
    print('%-22s %-18s %4s %4s %4s %4s %4s' % ('block', 'texture', 'L', 'sd', 'sat', 'edge', 'run'))
    for b in blocks:
        res = describe(jar, b)
        if not res:
            print('%-22s (no texture)' % b)
            continue
        for m in res:
            if 'error' in m:
                print('%-22s %-18s ERROR %s' % (b, m['file'], m['error']))
                continue
            print('%-22s %-18s %4d %4d %4d %4d %4.1f  rgb%s' % (
                b, m['file'], m['L'], m['L_sd'], m['sat'], m['edge'], m['run'], m['rgb']))


if __name__ == '__main__':
    main()
