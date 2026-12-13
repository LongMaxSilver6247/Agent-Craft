"""Preview a terrain height field as ASCII before placing any block.

The height field is computed once, printed as a character map for review, and
can be exported as a JS array for an in-game builder. Placement cost is the
same either way; what this saves is a build-and-tear-down cycle per idea.

Usage:
  python tools/ascii_heightmap.py --cols 56 --rows 26 --seed 7
  python tools/ascii_heightmap.py --cols 40 --rows 20 --seed 3 --js hmap.js
"""
import sys, math, argparse

RAMP = ' .:-=+*#%@'
ROCK = '#'
GRASS = '"'
PATH = '='


def hsh(x, y, seed):
    h = (x * 374761393 + y * 668265263 + seed * 1442695041) & 0xFFFFFFFF
    h = (h ^ (h >> 13)) * 1274126177 & 0xFFFFFFFF
    h = h ^ (h >> 16)
    return (h & 0xFFFFFF) / 0xFFFFFF


def vnoise(x, y, scale, seed):
    fx, fy = x / scale, y / scale
    x0, y0 = math.floor(fx), math.floor(fy)
    tx, ty = fx - x0, fy - y0
    # smoothstep
    tx = tx * tx * (3 - 2 * tx)
    ty = ty * ty * (3 - 2 * ty)
    a = hsh(x0, y0, seed) * (1 - tx) + hsh(x0 + 1, y0, seed) * tx
    b = hsh(x0, y0 + 1, seed) * (1 - tx) + hsh(x0 + 1, y0 + 1, seed) * tx
    return a * (1 - ty) + b * ty


def height_field(cols, rows, seed, peak=16):
    H = [[0.0] * cols for _ in range(rows)]
    cx, cy = cols * 0.62, rows * 0.34
    rad = max(cols, rows) * 0.78
    for y in range(rows):
        for x in range(cols):
            # domain warp: distort the lookup so ridges bend instead of blobbing
            wx = x + 9.0 * (vnoise(x, y, 26, seed + 5) - 0.5)
            wy = y + 9.0 * (vnoise(x, y, 26, seed + 9) - 0.5)
            n = 0.55 * vnoise(wx, wy, 16, seed) \
              + 0.30 * vnoise(wx, wy, 8, seed + 11) \
              + 0.15 * vnoise(wx, wy, 4, seed + 23)
            dist = math.hypot((x - cx) / rad, (y - cy) / rad)
            mask = max(0.0, 1.0 - dist) ** 1.15
            H[y][x] = peak * (n ** 1.35) * mask
    # two box-blur passes to kill single-cell spikes
    for _ in range(2):
        H2 = [[0.0] * cols for _ in range(rows)]
        for y in range(rows):
            for x in range(cols):
                s, c = 0.0, 0
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        yy, xx = y + dy, x + dx
                        if 0 <= yy < rows and 0 <= xx < cols:
                            s += H[yy][xx]; c += 1
                H2[y][x] = s / c
        H = H2
    return [[max(0, round(v)) for v in row] for row in H]


def render(H, cols, rows):
    hi = max(max(r) for r in H) or 1
    lines = []
    for y in range(rows):
        line = ''
        for x in range(cols):
            v = H[y][x]
            if v == 0:
                line += ' '
            else:
                idx = 1 + min(len(RAMP) - 2, int((v / hi) * (len(RAMP) - 2)))
                line += RAMP[idx]
        lines.append(line)
    return lines


def material_map(H, cols, rows):
    hi = max(max(r) for r in H) or 1
    lines = []
    for y in range(rows):
        line = ''
        for x in range(cols):
            v = H[y][x]
            if v == 0:
                line += ' '
                continue
            # slope from neighbours
            vx = H[y][min(cols - 1, x + 1)] - H[y][max(0, x - 1)]
            vy = H[min(rows - 1, y + 1)][x] - H[max(0, y - 1)][x]
            slope = abs(vx) + abs(vy)
            if slope >= 3 or v / hi > 0.78:
                line += ROCK
            else:
                line += GRASS
        lines.append(line)
    return lines


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--cols', type=int, default=56)
    ap.add_argument('--rows', type=int, default=26)
    ap.add_argument('--seed', type=int, default=7)
    ap.add_argument('--peak', type=int, default=16)
    ap.add_argument('--js', default=None)
    a = ap.parse_args()
    H = height_field(a.cols, a.rows, a.seed, a.peak)
    print('height  %dx%d  seed=%d  max=%d' % (a.cols, a.rows, a.seed, max(max(r) for r in H)))
    print('legend  " "=0  .:-=+*#%@ = rising height  (north/up = ridge)')
    for line in render(H, a.cols, a.rows):
        print(line)
    print('\nmaterial (slope/height)  #=rock  "=grass')
    for line in material_map(H, a.cols, a.rows):
        print(line)
    if a.js:
        with open(a.js, 'w', encoding='utf-8') as f:
            f.write('const H = [\n')
            for row in H:
                f.write('  [' + ','.join(str(v) for v in row) + '],\n')
            f.write('];\n')
        print('\nwrote', a.js)


if __name__ == '__main__':
    main()
