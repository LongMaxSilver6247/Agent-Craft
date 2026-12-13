import os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from structure_litematic import load

AIR_SUFFIX = ('air',)


def blocks_state(path):
    """Return ({(x,y,z): 'name[props]'}, (sx,sy,sz)).

    Unlike structure_litematic.blocks(), this keeps block-state properties so
    callers can tell a bottom slab from a top one.
    """
    root = load(path)
    out = {}
    size = (0, 0, 0)
    for _, r in root.get('Regions', {}).items():
        sz = r.get('Size', {})
        sx, sy, szz = abs(sz.get('x', 0)), abs(sz.get('y', 0)), abs(sz.get('z', 0))
        size = (sx, sy, szz)
        pal = r.get('Palette')
        pmap = {}
        if isinstance(pal, dict):
            for k, v in pal.items():
                pmap[v] = k
        else:
            for i, e in enumerate(r.get('BlockStatePalette') or []):
                nm = e.get('Name', '?')
                props = e.get('Properties') or {}
                if props:
                    nm += '[' + ','.join('%s=%s' % (k, props[k]) for k in sorted(props)) + ']'
                pmap[i] = nm
        longs = [x & 0xFFFFFFFFFFFFFFFF for x in r.get('BlockStates', [])]
        if not longs:
            continue
        bits = max(2, (len(pmap) - 1).bit_length())
        n = sx * sy * szz
        for i in range(n):
            bp = i * bits
            idx = bp >> 6
            off = bp & 63
            if idx >= len(longs):
                break
            if off + bits <= 64:
                v = (longs[idx] >> off) & ((1 << bits) - 1)
            else:
                v = ((longs[idx] >> off) | (longs[idx + 1] << (64 - off))) & ((1 << bits) - 1)
            nm = pmap.get(v)
            if not nm or nm.endswith('air'):
                continue
            x = i % sx
            z = (i // sx) % szz
            y = i // (sx * szz)
            out[(x, y, z)] = nm
    return out, size


def split_state(s):
    """'minecraft:oak_stairs[facing=north,half=top]' -> ('oak_stairs', {...})."""
    if '[' not in s:
        return s.replace('minecraft:', ''), {}
    name, rest = s.split('[', 1)
    rest = rest.rstrip(']')
    props = {}
    for part in rest.split(','):
        if '=' in part:
            k, v = part.split('=', 1)
            props[k] = v
    return name.replace('minecraft:', ''), props
