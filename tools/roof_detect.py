import sys, gzip, struct, os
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

def layers_of(path):
    with gzip.open(path, 'rb') as f:
        buf = f.read()
    root, _ = rd(buf, 0)
    root = root[1]
    lay = {}
    for r in root.get('Regions', {}).values():
        s = r.get('Size', {})
        sx, sy, sz = abs(s.get('x', 0)), abs(s.get('y', 0)), abs(s.get('z', 0))
        pal = r.get('Palette')
        pmap = ({v: k for k, v in pal.items()} if isinstance(pal, dict)
                else {i: e.get('Name', '?') for i, e in enumerate(r.get('BlockStatePalette') or [])})
        longs = [x & 0xFFFFFFFFFFFFFFFF for x in r.get('BlockStates', [])]
        bits = max(2, (len(pmap) - 1).bit_length())
        for i in range(sx * sy * sz):
            bp = i * bits; idx = bp >> 6; off = bp & 63
            if idx >= len(longs): break
            if off + bits <= 64:
                v = (longs[idx] >> off) & ((1 << bits) - 1)
            else:
                v = ((longs[idx] >> off) | (longs[idx+1] << (64 - off))) & ((1 << bits) - 1)
            nm = pmap.get(v)
            if nm is None or nm in AIR: continue
            x = i % sx; y = i // (sx * sz); z = (i // sx) % sz
            lay.setdefault(y, []).append((x, z))
    return lay

def detect(path):
    lay = layers_of(path)
    ys = sorted(lay)
    if not ys: return
    A = {y: len(lay[y]) for y in ys}
    lo, hi = ys[0], ys[-1]
    # the eave is the widest layer in the upper part of the building
    cand = [y for y in ys if y >= lo + (hi - lo) * 0.4]
    eave = max(cand, key=lambda y: A[y])
    above = [y for y in ys if y > eave]
    shrink_ok = all(A[above[i]] >= A[above[i+1]] for i in range(len(above) - 1))
    name = os.path.basename(path).replace('.litematic', '')
    print('%-22s h=%-3d eave=y%-3d roof=%-4d blocks %2d layers  taper=%s' %
          (name, hi - lo + 1, eave, sum(A[y] for y in ys if y >= eave),
           len([y for y in ys if y >= eave]), 'yes' if shrink_ok else 'NO'))
    seq = [A[y] for y in ys if y >= eave]
    print('    area above eave: ' + ','.join(map(str, seq)))

if __name__ == '__main__':
    for p in sys.argv[1:]:
        try: detect(p)
        except Exception as e: print(os.path.basename(p) + ' ERROR ' + repr(e))
