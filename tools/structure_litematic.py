import sys, gzip, struct, os
sys.stdout.reconfigure(encoding='utf-8')

def rd(buf, p):
    t = buf[p]; p += 1
    if t == 0: return None, p
    nl = struct.unpack_from('>H', buf, p)[0]; p += 2
    name = buf[p:p+nl].decode('utf-8', errors='replace'); p += nl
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
        return buf[p:p+n].decode('utf-8', errors='replace'), p+n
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

def load(path):
    with gzip.open(path, 'rb') as f:
        buf = f.read()
    (name, v), _ = rd(buf, 0)
    return v

def blocks(path):
    root = load(path)
    out = {}
    for rname, r in root.get('Regions', {}).items():
        sz = r.get('Size', {})
        sx, sy, szz = abs(sz.get('x', 0)), abs(sz.get('y', 0)), abs(sz.get('z', 0))
        pal = r.get('Palette')
        if isinstance(pal, dict):
            pmap = {v: k for k, v in pal.items()}
        else:
            pal2 = r.get('BlockStatePalette') or []
            pmap = {i: e.get('Name', '?') for i, e in enumerate(pal2)}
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
            x = i % sx; z = (i // sx) % szz; y = i // (sx * szz)
            out[(x, y, z)] = nm
    return out, (sx, sy, szz)

def sym(n):
    n = n.replace('minecraft:', '')
    if 'stairs' in n: return 's'
    if 'slab' in n: return 'l'
    if 'trapdoor' in n: return 't'
    if 'pane' in n or 'glass' in n: return 'G'
    if 'fence' in n: return 'f'
    if n.endswith('_wall'): return 'W'
    if 'leaves' in n: return '*'
    if 'log' in n or 'wood' in n or 'stem' in n or 'hyphae' in n: return 'T'
    if 'planks' in n: return 'p'
    if 'water' in n: return '~'
    if any(k in n for k in ('bricks', 'stone', 'cobble', 'andesite', 'diorite', 'deepslate', 'granite', 'tuff')): return 'S'
    return 'o'

def _main():
    path = sys.argv[1]
    b, size = blocks(path)
    sx, sy, sz = size
    print('size %dx%dx%d  blocks=%d' % (sx, sy, sz, len(b)))

    print('\n-- layers (y: count, top materials) --')
    for y in range(sy - 1, -1, -1):
        layer = [(x, z, n) for (x, yy, z), n in b.items() if yy == y]
        if not layer: continue
        cnt = {}
        for _, _, n in layer:
            cnt[n.replace('minecraft:', '')] = cnt.get(n.replace('minecraft:', ''), 0) + 1
        top = sorted(cnt.items(), key=lambda kv: -kv[1])[:4]
        print('y=%2d n=%-4d %s' % (y, len(layer), ' '.join('%s:%d' % t for t in top)))

    print('\n-- elevation (z horizontal, y vertical) at x=middle --')
    xmid = sx // 2
    for y in range(sy - 1, -1, -1):
        line = ''.join(sym(b[(xmid, y, z)]) if (xmid, y, z) in b else '.' for z in range(sz))
        print('y=%2d |%s|' % (y, line))

    print('\n-- plan of the most populated layers --')
    for y in range(sy - 1, -1, -1):
        layer = [(x, z) for (x, yy, z) in b if yy == y]
        if len(layer) < sx * sz * 0.25: continue
        if len(layer) < 20: continue
        print('plan y=%d  n=%d' % (y, len(layer)))
        for z in range(sz):
            print('   ' + ''.join(sym(b[(x, y, z)]) if (x, y, z) in b else '.' for x in range(sx)))


if __name__ == '__main__':
    _main()
