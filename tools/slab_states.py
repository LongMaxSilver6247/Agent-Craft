import sys, gzip, struct, os
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, r'D:\AgentCraft\Minecraft-Agent\tools')
from roof_detect import layers_of

def slab_states(path):
    lay = layers_of(path)
    # layers_of drops the palette state, so re-read counts from a flat scan
    return lay

def palette_counts(path):
    with gzip.open(path, 'rb') as f:
        buf = f.read()

    def rd(p):
        t = buf[p]; p += 1
        if t == 0: return None, p
        nl = struct.unpack_from('>H', buf, p)[0]; p += 2
        name = buf[p:p+nl].decode('utf-8'); p += nl
        v, p = py(buf, p, t)
        return (name, v), p

    def py(b, p, t):
        if t == 1: return struct.unpack_from('>b', b, p)[0], p+1
        if t == 2: return struct.unpack_from('>h', b, p)[0], p+2
        if t == 3: return struct.unpack_from('>i', b, p)[0], p+4
        if t == 4: return struct.unpack_from('>q', b, p)[0], p+8
        if t == 5: return struct.unpack_from('>f', b, p)[0], p+4
        if t == 6: return struct.unpack_from('>d', b, p)[0], p+8
        if t == 7:
            n = struct.unpack_from('>i', b, p)[0]; p += 4
            return list(b[p:p+n]), p+n
        if t == 8:
            n = struct.unpack_from('>H', b, p)[0]; p += 2
            return b[p:p+n].decode('utf-8'), p+n
        if t == 9:
            et = b[p]; p += 1
            n = struct.unpack_from('>i', b, p)[0]; p += 4
            out = []
            for _ in range(n):
                v, p = py(b, p, et); out.append(v)
            return out, p
        if t == 10:
            out = {}
            while True:
                if b[p] == 0: p += 1; break
                (nm, v), p = rd(p)
                out[nm] = v
            return out, p
        if t == 11:
            n = struct.unpack_from('>i', b, p)[0]; p += 4
            return list(struct.unpack_from('>%di' % n, b, p)), p+4*n
        if t == 12:
            n = struct.unpack_from('>i', b, p)[0]; p += 4
            return list(struct.unpack_from('>%dq' % n, b, p)), p+8*n
        raise ValueError(t)

    root, _ = rd(0)
    root = root[1]
    counts = {}
    total = 0
    for r in root.get('Regions', {}).values():
        s = r.get('Size', {})
        sx, sy, sz = abs(s.get('x', 0)), abs(s.get('y', 0)), abs(s.get('z', 0))
        pal = r.get('Palette')
        if isinstance(pal, dict):
            names = {v: k for k, v in pal.items()}
        else:
            names = {}
            for i, e in enumerate(r.get('BlockStatePalette') or []):
                nm = e.get('Name', '?')
                props = e.get('Properties') or {}
                if props:
                    nm += '[' + ','.join('%s=%s' % (k, props[k]) for k in sorted(props)) + ']'
                names[i] = nm
        longs = [x & 0xFFFFFFFFFFFFFFFF for x in r.get('BlockStates', [])]
        bits = max(2, (len(names) - 1).bit_length())
        n = sx * sy * sz
        cell = {}
        for i in range(n):
            bp = i * bits; idx = bp >> 6; off = bp & 63
            if idx >= len(longs): break
            if off + bits <= 64:
                v = (longs[idx] >> off) & ((1 << bits) - 1)
            else:
                v = ((longs[idx] >> off) | (longs[idx+1] << (64 - off))) & ((1 << bits) - 1)
            nm = names.get(v)
            if nm is None or nm in ('minecraft:air', 'minecraft:cave_air', 'minecraft:void_air'): continue
            cell[nm] = cell.get(nm, 0) + 1
            total += 1
        for k, v in cell.items():
            counts[k] = counts.get(k, 0) + v
    return counts, total

print('%-20s %7s %6s %7s %7s %7s' % ('蓝图', '半砖', '占总', 'bottom', 'top', 'double'))
rows = []
for p in sys.argv[1:]:
    try:
        counts, total = palette_counts(p)
    except Exception as e:
        print(os.path.basename(p) + ' ERROR ' + repr(e)); continue
    b = t = d = u = 0
    for k, v in counts.items():
        if 'slab' not in k: continue
        if 'type=double' in k: d += v
        elif 'type=top' in k: t += v
        elif 'type=bottom' in k: b += v
        else: u += v
    tot = b + t + d + u
    if tot == 0: continue
    name = os.path.basename(p).replace('.litematic', '')
    rows.append((tot, name, total, b, t, d, u))
rows.sort(reverse=True)
for tot, name, total, b, t, d, u in rows:
    print('%-20s %7d %5.1f%% %6.1f%% %6.1f%% %6.1f%%' %
          (name[:20], tot, tot * 100.0 / total, b * 100.0 / tot, t * 100.0 / tot, d * 100.0 / tot))
