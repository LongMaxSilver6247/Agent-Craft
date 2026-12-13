"""Resolve a block's real geometry and textures from the extracted assets.

Chain: blockstates/<block>.json -> models/block/<model>.json (and parents)
-> elements (geometry) + textures (file references).

This is the authoritative source: texture names cannot reliably be guessed
from block names (smooth_sandstone reuses sandstone_top, slabs reuse the
planks texture, doors have _top/_bottom halves).
"""
import os, json

ASSETS = r'D:/AgentCraft/assets/minecraft'
FULL_CUBE_PARENTS = {
    'block', 'block/cube', 'block/cube_all', 'block/cube_bottom_top',
    'block/cube_column', 'block/cube_column_horizontal', 'block/cube_directional',
    'block/cube_mirrored', 'block/cube_top', 'block/cube_mirrored_all',
}


def _p(*parts):
    return os.path.join(ASSETS, *parts)


def read_json(path):
    with open(path, 'r', encoding='utf-8') as f:
        return json.load(f)


def blockstate(block):
    path = _p('blockstates', block + '.json')
    if not os.path.exists(path):
        return None
    return read_json(path)


def model(name):
    """'minecraft:block/stone_brick_slab' -> dict, following no parents."""
    if ':' in name:
        name = name.split(':', 1)[1]
    path = _p('models', name + '.json')
    if not os.path.exists(path):
        return None
    return read_json(path)


def model_chain(name, depth=0, seen=()):
    """Merge a model with its parent chain: (elements, textures, parents)."""
    m = model(name)
    if m is None or depth > 8:
        return [], {}, []
    key = m.get('parent')
    els = list(m.get('elements') or [])
    tex = dict(m.get('textures') or {})
    parents = [name]
    if key and key.startswith('minecraft:'):
        p_els, p_tex, p_par = model_chain(key.split(':', 1)[1], depth + 1, seen + (key,))
        els = els or p_els
        merged = dict(p_tex)
        merged.update(tex)
        tex = merged
        parents += p_par
    return els, tex, parents


def model_names(block):
    """Every model referenced by the blockstate, deduped."""
    bs = blockstate(block)
    names = []
    if not bs:
        return names
    if 'variants' in bs:
        for v in bs['variants'].values():
            for item in (v if isinstance(v, list) else [v]):
                n = item.get('model')
                if n and n not in names:
                    names.append(n)
    if 'multipart' in bs:
        for part in bs['multipart']:
            ap = part.get('apply')
            for item in (ap if isinstance(ap, list) else [ap]):
                if not item:
                    continue
                n = item.get('model')
                if n and n not in names:
                    names.append(n)
    return names


def state_count(block):
    bs = blockstate(block)
    if not bs:
        return 0
    if 'variants' in bs:
        return len(bs['variants'])
    return len(bs.get('multipart') or [])


def elements_bbox(els):
    if not els:
        return None
    xs, ys, zs = [], [], []
    for e in els:
        f, t = e.get('from'), e.get('to')
        if not f or not t:
            continue
        xs += [f[0], t[0]]; ys += [f[1], t[1]]; zs += [f[2], t[2]]
    if not xs:
        return None
    return (min(xs), min(ys), min(zs), max(xs), max(ys), max(zs))


def geometry(block):
    """Return {'states':n, 'parts':[bbox,...], 'textures':{slot:path}, 'full':bool}."""
    names = model_names(block)
    parts = []
    textures = {}
    full = False
    for n in names:
        els, tex, parents = model_chain(n)
        for k, v in tex.items():
            textures.setdefault(k, v)
        bbox = elements_bbox(els)
        if bbox is None:
            # no elements anywhere: vanilla renders a full cube for the common
            # cube parents, and for missing parents we flag it as assumed.
            bbox = (0, 0, 0, 16, 16, 16)
            full = True
        if bbox not in parts:
            parts.append(bbox)
    return {
        'states': state_count(block),
        'parts': parts,
        'textures': textures,
        'full': full,
        'models': names,
    }


def texture_paths(block):
    """Resolve texture slots to files under textures/block (deduped)."""
    g = geometry(block)
    out = []
    for slot, ref in g['textures'].items():
        if not isinstance(ref, str):
            continue
        name = ref.split(':', 1)[-1]
        if not name.startswith('block/'):
            continue
        f = _p('textures', name + '.png')
        if os.path.exists(f) and f not in out:
            out.append(f)
    return out


def classify_shape(bbox):
    x0, y0, z0, x1, y1, z1 = bbox
    dx, dy, dz = x1 - x0, y1 - y0, z1 - z0
    if (dx, dy, dz) == (16, 16, 16):
        return 'full'
    if dy == 8 and dx == 16 and dz == 16:
        return 'slab'
    if min(dx, dy, dz) <= 3:
        return 'thin'
    if dx <= 8 and dz <= 8 and dy == 16:
        return 'post'
    if dx <= 12 and dz <= 12 and dy == 16:
        return 'column'
    return 'partial'


SUFFIX_SHAPES = [
    ('_slab', 'slab'), ('_stairs', 'stairs'), ('_fence_gate', 'fence'),
    ('_fence', 'fence'), ('_wall', 'wall'), ('_pane', 'pane'),
    ('_trapdoor', 'thin'), ('_door', 'thin'), ('_carpet', 'carpet'),
    ('_bars', 'bars'), ('_button', 'button'), ('_pressure_plate', 'plate'),
    ('_chain', 'chain'), ('_sign', 'sign'), ('_torch', 'torch'),
]


def shape_of(block):
    """Shape class from the block name first, geometry second.

    The bbox alone cannot separate stairs (union is a full cube) from full
    blocks, or a slab's double model (full cube) from the slab itself.
    """
    for suf, shape in SUFFIX_SHAPES:
        if block.endswith(suf):
            return shape
    g = geometry(block)
    if not g['parts']:
        return '?'
    # Union of all parts. Named component suffixes above already handle the
    # cases where the union lies (stairs, slabs); for ordinary blocks the
    # union is the honest silhouette (a lectern is not a full cube).
    xs0 = min(p[0] for p in g['parts']); ys0 = min(p[1] for p in g['parts']); zs0 = min(p[2] for p in g['parts'])
    xs1 = max(p[3] for p in g['parts']); ys1 = max(p[4] for p in g['parts']); zs1 = max(p[5] for p in g['parts'])
    return classify_shape((xs0, ys0, zs0, xs1, ys1, zs1))
