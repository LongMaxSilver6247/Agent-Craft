import sys, gzip, struct, os, glob
sys.stdout.reconfigure(encoding='utf-8')

def rd(buf, p):
    t = buf[p]; p += 1
    if t == 0: return None, p
    nl = struct.unpack_from('>H', buf, p)[0]; p += 2
    name = buf[p:p+nl].decode('utf-8'); p += nl
    v, p = payload(buf, p, t)
    return (name, v), p

def payload(buf, p, t):
    if t == 1: return struct.unpack_from('>b', buf, p)[0], p+1
    if t == 2: return struct.unpack_from('>h', buf, p)[0], p+2
    if t == 3: return struct.unpack_from('>i', buf, p)[0], p+4
    if t == 4: return struct.unpack_from('>q', buf, p)[0], p+8
    if t == 5: return struct.unpack_from('>f', buf, p)[0], p+4
    if t == 6: return struct.unpack_from('>d', buf, p)[0], p+8
    if t == 7:
        n = struct.unpack_from('>i', buf, p)[0]; p += 4
        return list(buf[p:p+n]), p+n
    if t == 8:
        n = struct.unpack_from('>H', buf, p)[0]; p += 2
        return buf[p:p+n].decode('utf-8'), p+n
    if t == 9:
        et = buf[p]; p += 1
        n = struct.unpack_from('>i', buf, p)[0]; p += 4
        out = []
        for _ in range(n):
            v, p = payload(buf, p, et); out.append(v)
        return out, p
    if t == 10:
        out = {}
        while True:
            if buf[p] == 0: p += 1; break
            (nm, v), p = rd(buf, p)
            out[nm] = v
        return out, p
    if t == 11:
        n = struct.unpack_from('>i', buf, p)[0]; p += 4
        return list(struct.unpack_from('>%di' % n, buf, p)), p+4*n
    if t == 12:
        n = struct.unpack_from('>i', buf, p)[0]; p += 4
        return list(struct.unpack_from('>%dq' % n, buf, p)), p+8*n
    raise ValueError(t)

AIR = {'minecraft:air', 'minecraft:cave_air', 'minecraft:void_air'}
TERRAIN = {'minecraft:grass_block', 'minecraft:dirt', 'minecraft:coarse_dirt', 'minecraft:rooted_dirt',
           'minecraft:short_grass', 'minecraft:tall_grass', 'minecraft:podzol', 'minecraft:gravel'}

def load(path):
    with gzip.open(path, 'rb') as f:
        buf = f.read()
    (name, v), _ = rd(buf, 0)
    return v

def blocks(path):
    root = load(path)
    out = {}
    sx = sy = szz = 0
    for r in root.get('Regions', {}).values():
        s = r.get('Size', {})
        sx, sy, szz = abs(s.get('x', 0)), abs(s.get('y', 0)), abs(s.get('z', 0))
        pal = r.get('Palette')
        if isinstance(pal, dict):
            pmap = {v: k for k, v in pal.items()}
        else:
            pmap = {i: e.get('Name', '?') for i, e in enumerate(r.get('BlockStatePalette') or [])}
        longs = [x & 0xFFFFFFFFFFFFFFFF for x in r.get('BlockStates', [])]
        bits = max(2, (len(pmap) - 1).bit_length())
        n = sx * sy * szz
        for i in range(n):
            bp = i * bits; idx = bp >> 6; off = bp & 63
            if idx >= len(longs): break
            if off + bits <= 64:
                v = (longs[idx] >> off) & ((1 << bits) - 1)
            else:
                v = ((longs[idx] >> off) | (longs[idx+1] << (64 - off))) & ((1 << bits) - 1)
            nm = pmap.get(v)
            if nm is None or nm in AIR: continue
            out[(i % sx, i // (sx * szz), (i // sx) % szz)] = nm
    return out, (sx, sy, szz)

def fam(n):
    n = n.replace('minecraft:', '')
    if 'stairs' in n: return 's'
    if 'slab' in n: return 'l'
    if 'trapdoor' in n: return 't'
    if 'pane' in n or 'glass' in n: return 'G'
    if 'fence' in n: return 'f'
    if 'leaves' in n: return '*'
    if 'water' in n: return '~'
    if 'log' in n or 'wood' in n or 'stem' in n or 'hyphae' in n: return 'T'
    if 'planks' in n or 'mosaic' in n: return 'p'
    if any(k in n for k in ('bricks', 'stone', 'cobble', 'andesite', 'diorite', 'granite',
                            'deepslate', 'tuff', 'calcite', 'sandstone', 'terracotta',
                            'concrete', 'quartz', 'prismarine', 'basalt', 'blackstone')):
        return 'S'
    return 'o'

def summarise(path):
    b, (sx, sy, sz) = blocks(path)
    if not b:
        print(os.path.basename(path) + '  EMPTY'); return
    layers = {}
    for (x, y, z), n in b.items():
        layers.setdefault(y, []).append((x, z, n))
    ys = sorted(layers)
    prof, widths, floors = [], [], []
    for y in ys:
        L = layers[y]
        xs = [p[0] for p in L]; zs = [p[1] for p in L]
        w, d = max(xs) - min(xs) + 1, max(zs) - min(zs) + 1
        widths.append((y, w, d, len(L)))
        c = {}
        for _, _, n in L: c[fam(n)] = c.get(fam(n), 0) + 1
        dom = max(c.items(), key=lambda kv: kv[1])
        prof.append(dom[0] if dom[1] > len(L) * 0.4 else 'o')
        slab = sum(v for k, v in c.items() if k in 'slp') / len(L)
        if slab > 0.55 and len(L) > 25:
            floors.append(y)
    top = ys[-1]
    last = widths[-1]
    name = os.path.basename(path).replace('.litematic', '')
    print('== %s  %dx%dx%d  blocks=%d  types=%d  ground..top y=%d..%d' %
          (name, sx, sy, sz, len(b), len(set(b.values())), ys[0], top))
    print('   layers bottom->top: ' + ''.join(prof))
    print('   floors(candidate) at y=' + ','.join(map(str, floors)))
    print('   widths near top: ' + ' '.join('%d:%dx%d' % (y, w, d) for y, w, d, _ in widths[-6:]))
    print('   widths at base : ' + ' '.join('%d:%dx%d' % (y, w, d) for y, w, d, _ in widths[:4]))
    terr = sum(1 for n in b.values() if n in TERRAIN)
    print('   terrain blocks=%d (%.0f%%)' % (terr, terr * 100 / len(b)))

for p in sys.argv[1:]:
    try:
        summarise(p)
    except Exception as e:
        print(os.path.basename(p) + ' ERROR ' + repr(e))
    print()
