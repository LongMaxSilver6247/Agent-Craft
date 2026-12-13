"""Read a block's real geometry from model vertices, per block state.

Minecraft models store each cuboid as two vertices in 1/16 units:
  elements[].from / elements[].to
A blockstate maps states to models and rotations (x/y). Resolving that chain
gives the actual boxes for every state, including state-dependent shapes such
as a trapdoor lying flat (16x3x16) versus standing (16x16x3).

Usage:
  python tools/block_geometry.py --block spruce_trapdoor
  python tools/block_geometry.py --catalog analysis/block_geometry.tsv
"""
import sys, os, json, math

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import block_assets as A


def rot_point(p, axis, deg):
    """Rotate a point around the block centre (8,8,8), degrees clockwise."""
    x, y, z = p[0] - 8.0, p[1] - 8.0, p[2] - 8.0
    r = math.radians(deg)
    c, s = round(math.cos(r)), round(math.sin(r))
    if axis == 'x':
        y, z = y * c - z * s, y * s + z * c
    elif axis == 'y':
        x, z = x * c + z * s, -x * s + z * c
    else:
        x, y = x * c + y * s, -x * s + y * c
    return (x + 8.0, y + 8.0, z + 8.0)


def rotate_box(box, xdeg, ydeg):
    if not xdeg and not ydeg:
        return box
    x0, y0, z0, x1, y1, z1 = box
    xs, ys, zs = [], [], []
    for x in (x0, x1):
        for y in (y0, y1):
            for z in (z0, z1):
                p = (x, y, z)
                if xdeg:
                    p = rot_point(p, 'x', xdeg)
                if ydeg:
                    p = rot_point(p, 'y', ydeg)
                xs.append(p[0]); ys.append(p[1]); zs.append(p[2])
    return (min(xs), min(ys), min(zs), max(xs), max(ys), max(zs))


def norm_box(b):
    return tuple(int(round(v)) for v in b)


def box_dims(b):
    return (b[3] - b[0], b[4] - b[1], b[5] - b[2])


def variant_entries(block):
    """[(state_key, model, xdeg, ydeg, when)] for variants or multipart rules."""
    bs = A.blockstate(block)
    out = []
    if not bs:
        return out
    if 'variants' in bs:
        for key, val in bs['variants'].items():
            for item in (val if isinstance(val, list) else [val]):
                out.append((key, item.get('model'), item.get('x', 0), item.get('y', 0), None))
    if 'multipart' in bs:
        for part in bs['multipart']:
            ap = part.get('apply')
            for item in (ap if isinstance(ap, list) else [ap]):
                if not item:
                    continue
                out.append(('multipart', item.get('model'), item.get('x', 0), item.get('y', 0), part.get('when')))
    return out


def boxes_for_entry(entry):
    _, model, xdeg, ydeg, _ = entry
    if not model:
        return []
    els, _, _ = A.model_chain(model)
    boxes = []
    for e in els:
        f, t = e.get('from'), e.get('to')
        if not f or not t:
            continue
        boxes.append(norm_box(rotate_box((f[0], f[1], f[2], t[0], t[1], t[2]), xdeg, ydeg)))
    if not boxes:
        # model without elements (cube_all & friends) renders as a full cube
        boxes = [(0, 0, 0, 16, 16, 16)]
    return tuple(sorted(set(boxes)))


def geometry_states(block):
    """{state_key: (boxes, xdeg, ydeg)} with duplicate geometries merged."""
    out = {}
    for entry in variant_entries(block):
        key, model, xdeg, ydeg, when = entry
        boxes = boxes_for_entry(entry)
        label = key if key != 'multipart' else ('when=' + json.dumps(when, sort_keys=True) if when else 'always')
        out[label] = (boxes, xdeg, ydeg, model)
    return out


def classify(boxes):
    if len(boxes) == 1:
        b = boxes[0]
        d = box_dims(b)
        if d == (16, 16, 16) and b == (0, 0, 0, 16, 16, 16):
            return 'full'
        if d == (16, 8, 16):
            return 'slab'
        if min(d) <= 3:
            return 'thin'
        if d[0] <= 8 and d[2] <= 8 and d[1] == 16:
            return 'post'
        return 'partial'
    return 'composite'


def describe(block):
    states = geometry_states(block)
    distinct = {}
    for label, (boxes, xdeg, ydeg, model) in states.items():
        distinct.setdefault(boxes, []).append(label)
    shape = classify(next(iter(distinct)))
    return {
        'block': block,
        'states': len(states),
        'geometries': len(distinct),
        'shape': shape,
        'distinct': distinct,
    }


def fmt_box(b):
    # box tuple order is (x0, y0, z0, x1, y1, z1)
    return '%d..%d,%d..%d,%d..%d' % (b[0], b[3], b[1], b[4], b[2], b[5])


def main():
    args = sys.argv[1:]
    if '--block' in args:
        block = args[args.index('--block') + 1]
        d = describe(block)
        print('%s  states=%d  distinct-geometries=%d  shape=%s' % (
            block, d['states'], d['geometries'], d['shape']))
        for boxes, labels in d['distinct'].items():
            dims = [box_dims(b) for b in boxes]
            print('  dims  ' + ' | '.join('%dx%dx%d' % dm for dm in dims))
            print('  boxes ' + ' ; '.join(fmt_box(b) for b in boxes))
            print('  states ' + ', '.join(labels[:8]) + (' ...' if len(labels) > 8 else ''))
            print()
        return

    if '--catalog' in args:
        out_path = args[args.index('--catalog') + 1]
        bs_dir = os.path.join(A.ASSETS, 'blockstates')
        rows = []
        counts = {'full': 0, 'nonfull': 0, 'stateful': 0, 'total': 0}
        for fn in sorted(os.listdir(bs_dir)):
            if not fn.endswith('.json'):
                continue
            block = fn[:-5]
            try:
                d = describe(block)
            except Exception as e:
                continue
            counts['total'] += 1
            if d['shape'] == 'full':
                counts['full'] += 1
                continue
            counts['nonfull'] += 1
            if d['geometries'] > 1:
                counts['stateful'] += 1
            first = next(iter(d['distinct']))
            dims = ' | '.join('%dx%dx%d' % box_dims(b) for b in first)
            rows.append((block, d['states'], d['geometries'], d['shape'], dims,
                         ';'.join(fmt_box(b) for b in first)))
        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        with open(out_path, 'w', encoding='utf-8') as f:
            f.write('block\tstates\tgeometries\tshape\tfirst_dims\tfirst_boxes\n')
            for r in rows:
                f.write('\t'.join(str(x) for x in r) + '\n')
        print('total blocks=%d full=%d nonfull=%d state-dependent=%d' % (
            counts['total'], counts['full'], counts['nonfull'], counts['stateful']))
        print('wrote', out_path, 'rows', len(rows))


if __name__ == '__main__':
    main()
