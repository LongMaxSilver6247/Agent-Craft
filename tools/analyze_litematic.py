import sys, gzip, struct, os, glob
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
    raise ValueError('tag %d' % t)

def load(path):
    with gzip.open(path, 'rb') as f:
        buf = f.read()
    (name, v), _ = rd(buf, 0)
    return v

AIR = {'minecraft:air', 'minecraft:cave_air', 'minecraft:void_air'}

def analyse(path):
    root = load(path)
    regions = root.get('Regions', {})
    total, pal_used = 0, {}
    vol = [0, 0, 0]
    for rname, r in regions.items():
        sz = r.get('Size', {})
        # size signs encode region direction in litematic; the container itself is abs
        sx, sy, sz_ = abs(sz.get('x', 0)), abs(sz.get('y', 0)), abs(sz.get('z', 0))
        vol[0] += sx; vol[1] = max(vol[1], sy); vol[2] += sz_
        pal = r.get('Palette') or r.get('BlockStatePalette') or {}
        if isinstance(pal, list):
            pmap = {}
            for i, e in enumerate(pal):
                pmap[i] = e.get('Name', '?')
        else:
            pmap = {v: k for k, v in pal.items()}
        longs = r.get('BlockStates', [])
        longs = [x & 0xFFFFFFFFFFFFFFFF for x in longs]
        bits = max(2, (len(pmap) - 1).bit_length())
        n = sx * sy * sz_
        for i in range(n):
            bp = i * bits
            idx = bp >> 6
            off = bp & 63
            if idx >= len(longs): break
            if off + bits <= 64:
                v = (longs[idx] >> off) & ((1 << bits) - 1)
            else:
                v = ((longs[idx] >> off) | (longs[idx+1] << (64 - off))) & ((1 << bits) - 1)
            name = pmap.get(v)
            if name is None or name in AIR: continue
            total += 1
            pal_used[name] = pal_used.get(name, 0) + 1
    return vol, total, pal_used

def fmt(name, vol, total, pal):
    rows = sorted(pal.items(), key=lambda kv: -kv[1])
    top = ' | '.join('%s %d%%' % (k.replace('minecraft:', ''), round(v * 100 / total))
                     for k, v in rows[:9])
    print('%-22s %3dx%-3dx%-3d vol=%-7d blocks=%-6d types=%-3d' % (name[:22], vol[0], vol[1], vol[2], vol[0]*vol[1]*vol[2], total, len(rows)))
    print('    ' + top)
    # category shares
    cat = {'stairs': 0, 'slab': 0, 'wall': 0, 'fence': 0, 'pane': 0, 'log': 0, 'leaves': 0, 'glass': 0, 'carpet': 0}
    for k, v in pal.items():
        n = k.replace('minecraft:', '')
        if 'stairs' in n: cat['stairs'] += v
        elif 'slab' in n: cat['slab'] += v
        elif n.endswith('_wall'): cat['wall'] += v
        elif 'fence' in n: cat['fence'] += v
        elif 'pane' in n: cat['pane'] += v
        elif '_log' in n or 'wood' in n: cat['log'] += v
        elif 'leaves' in n: cat['leaves'] += v
        elif 'glass' in n: cat['glass'] += v
        elif 'carpet' in n: cat['carpet'] += v
    shape = sum(cat[k] for k in ('stairs', 'slab', 'wall', 'fence', 'pane'))
    print('    shape=%d%%  stairs=%d%% slab=%d%% wall=%d%% pane=%d%% fence=%d%%  leaves=%d%% log=%d%%' % (
        round(shape*100/total), round(cat['stairs']*100/total), round(cat['slab']*100/total),
        round(cat['wall']*100/total), round(cat['pane']*100/total), round(cat['fence']*100/total),
        round(cat['leaves']*100/total), round(cat['log']*100/total)))
    print()

for p in sys.argv[1:]:
    try:
        vol, total, pal = analyse(p)
        fmt(os.path.basename(p).replace('.litematic', ''), vol, total, pal)
    except Exception as e:
        print(os.path.basename(p) + ' ERROR ' + repr(e))
