"""Stitch every block texture in analysis/block_catalog.tsv into one colour-sorted sheet.

Reads the average sRGB recorded in the catalog (the `rgb` column), sorts the blocks
by colour (default: hue band from RGB -> value/saturation -> achromatic strip),
loads each block's real texture through blockstates -> models -> textures, and
lays the 16x16 textures out as a contact sheet.

Usage:
  python tools/block_swatch_sheet.py
  python tools/block_swatch_sheet.py --sort rgb --cols 36 --cell 48
  python tools/block_swatch_sheet.py --out analysis/block_swatch_sheet.png

Outputs:
  analysis/block_swatch_sheet.png  - contact sheet (textures, not flat average colour)
  analysis/block_swatch_index.tsv  - index: position -> block, rgb/hex/hsv, texture, metrics

Notes:
  - Blocks without a `rgb` in the catalog (modded/empty textures) are skipped.
  - Animated / tall textures use the top 16x16 frame; larger squares are resized to 16x16.
  - Transparent pixels are composited on a small checkerboard so glass etc. is readable.
"""
import csv
import colorsys
import os
import sys

from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import block_assets
import block_visuals

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_CATALOG = os.path.join(ROOT, 'analysis', 'block_catalog.tsv')
DEFAULT_OUT = os.path.join(ROOT, 'analysis', 'block_swatch_sheet.png')
DEFAULT_INDEX = os.path.join(ROOT, 'analysis', 'block_swatch_index.tsv')
BG = (38, 38, 44)
CHECK_A = (78, 78, 86)
CHECK_B = (54, 54, 60)


def parse_args():
    args = sys.argv[1:]
    opt = {'catalog': DEFAULT_CATALOG, 'out': DEFAULT_OUT, 'index': DEFAULT_INDEX,
           'cols': 40, 'cell': 48, 'gap': 4, 'sort': 'hue'}
    i = 0
    while i < len(args):
        a = args[i]
        if a in ('--catalog', '--out', '--index', '--sort'):
            opt[a[2:]] = args[i + 1]; i += 2
        elif a in ('--cols', '--cell', '--gap'):
            opt[a[2:]] = int(args[i + 1]); i += 2
        else:
            raise SystemExit('unknown argument: ' + a)
    return opt


def load_first_frame(path):
    """Return a 16x16 RGBA texture: first frame for tall/animated sprites."""
    im = Image.open(path).convert('RGBA')
    w, h = im.size
    if w == 16 and h == 16:
        return im
    if w == 16 and h > 16:            # animated strip: take top frame
        return im.crop((0, 0, 16, 16))
    if w == h:
        return im.resize((16, 16), Image.NEAREST)
    s = min(w, h)
    return im.crop((0, 0, s, s)).resize((16, 16), Image.NEAREST)


def texture_of(name, assets):
    paths = block_assets.texture_paths(name)
    if not paths:
        paths = block_visuals.find_texture(assets, name)
    for p in paths or []:
        if os.path.exists(p):
            return p
    return None


def build_cell(tex, cell):
    """Upscale texture with nearest neighbour over a checkerboard (shows transparency)."""
    bg = Image.new('RGBA', (cell, cell), CHECK_A + (255,))
    c = 8
    px = bg.load()
    for y in range(cell):
        for x in range(cell):
            if ((x // c) + (y // c)) % 2 == 0:
                px[x, y] = CHECK_B + (255,)
    scaled = tex.resize((cell, cell), Image.NEAREST)
    bg.alpha_composite(scaled)
    return bg


def main():
    opt = parse_args()
    assets = block_visuals.DEFAULT_ASSETS
    rows = list(csv.DictReader(open(opt['catalog'], encoding='utf-8'), delimiter='\t'))
    items, skipped = [], []
    for r in rows:
        rgb_s = r.get('rgb', '')
        if ',' not in rgb_s or '-' in rgb_s:
            skipped.append((r['name'], 'no rgb')); continue
        try:
            rgb = tuple(int(v) for v in rgb_s.split(','))
        except ValueError:
            skipped.append((r['name'], 'bad rgb')); continue
        tex_path = texture_of(r['name'], assets)
        if not tex_path:
            skipped.append((r['name'], 'no texture')); continue
        try:
            frame = load_first_frame(tex_path)
        except Exception as e:
            skipped.append((r['name'], 'texture error ' + repr(e)[:30])); continue
        h, s, v = colorsys.rgb_to_hsv(rgb[0] / 255.0, rgb[1] / 255.0, rgb[2] / 255.0)
        items.append({
            'name': r['name'], 'rgb': rgb, 'hex': '#%02x%02x%02x' % rgb,
            'h': h * 360.0, 's': s * 100.0, 'v': v * 100.0,
            'L': r.get('L', ''), 'run': r.get('run', ''), 'edge': r.get('edge', ''),
            'shape': r.get('shape', ''), 'n': r.get('n', ''), 'files': r.get('files', ''),
            'tex': os.path.basename(tex_path), 'frame': frame,
        })
    if not items:
        raise SystemExit('no drawable blocks')

    sort = opt['sort']
    if sort == 'rgb':
        # literal lexicographic RGB value order (r, then g, then b)
        items.sort(key=lambda d: (d['rgb'][0], d['rgb'][1], d['rgb'][2], d['name']))
        groups = [('rgb', items)]
    elif sort == 'value':
        items.sort(key=lambda d: (-d['v'], -d['s'], d['name']))
        groups = [('value', items)]
    else:
        # hue bands (12 x 30 deg) from actual RGB; achromatic strip at the end
        bins = {}
        for d in items:
            if d['s'] < 12.0:
                bins.setdefault(12, []).append(d)
            else:
                bins.setdefault(int(d['h'] // 30) % 12, []).append(d)
        groups = []
        for b in range(12):
            if b in bins:
                bins[b].sort(key=lambda d: (-d['v'], -d['s'], d['h'], d['name']))
                groups.append((f'hue {b*30:03d}-{b*30+30:03d}', bins[b]))
        if 12 in bins:
            bins[12].sort(key=lambda d: (-d['v'], -d['s'], d['name']))
            groups.append(('neutral (sat<12%)', bins[12]))

    cols, cell, gap = opt['cols'], opt['cell'], opt['gap']
    # layout: each group starts on a new row; wrap inside group at `cols`
    layout = []
    row = 0
    for gname, gitems in groups:
        col = 0
        for d in gitems:
            layout.append((row, col, gname, d))
            col += 1
            if col == cols:
                col = 0; row += 1
        if col != 0:
            row += 1
    total_rows = row
    W = cols * (cell + gap) - gap + gap * 2
    H = total_rows * (cell + gap) - gap + gap * 2
    sheet = Image.new('RGBA', (W, H), BG + (255,))
    cells = {}
    for r, c, gname, d in layout:
        key = d['name'] + '|' + d['tex']
        if key not in cells:
            cells[key] = build_cell(d['frame'], cell)
        sheet.alpha_composite(cells[key], (gap + c * (cell + gap), gap + r * (cell + gap)))

    os.makedirs(os.path.dirname(os.path.abspath(opt['out'])), exist_ok=True)
    sheet.convert('RGB').save(opt['out'], optimize=True)

    # index in reading order
    idx = 1
    with open(opt['index'], 'w', encoding='utf-8', newline='') as f:
        w = csv.writer(f, delimiter='\t')
        w.writerow(['idx', 'sheet_row', 'sheet_col', 'group', 'name', 'hex', 'rgb',
                    'hue_deg', 'sat_pct', 'val_pct', 'L', 'run', 'edge', 'shape',
                    'n', 'files', 'texture'])
        for r, c, gname, d in layout:
            w.writerow([idx, r + 1, c + 1, gname, d['name'], d['hex'],
                        '%d,%d,%d' % d['rgb'], round(d['h'], 1), round(d['s'], 1),
                        round(d['v'], 1), d['L'], d['run'], d['edge'], d['shape'],
                        d['n'], d['files'], d['tex']])
            idx += 1

    print('blocks plotted:', len(items), 'skipped:', len(skipped))
    print('sheet:', opt['out'], f'{W}x{H}', f'({cols} cols x {total_rows} rows, cell {cell}px)')
    print('index:', opt['index'])
    for gname, gitems in groups:
        print('  %-20s %d' % (gname, len(gitems)))
    if skipped:
        print('skipped:', ', '.join('%s (%s)' % (n, why) for n, why in skipped))


if __name__ == '__main__':
    main()
