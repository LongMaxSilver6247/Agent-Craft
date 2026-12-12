import sys
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, r'D:\AgentCraft\Minecraft-Agent\tools')
from roof_detect import layers_of
import os

def eaves_of(path, margin=2, minarea=20):
    lay = layers_of(path)
    ys = sorted(lay)
    A = {y: len(lay[y]) for y in ys}
    out = []
    for i in range(1, len(ys) - 1):
        y, yp, yn = ys[i], ys[i-1], ys[i+1]
        if y < 2: continue
        if yn - y > 1 or y - yp > 1: continue      # skip across gaps
        if A[y] >= minarea and A[y] > A[yp] + margin and A[y] > A[yn] + margin:
            out.append((y, A[y]))
    return ys, A, out

for p in sys.argv[1:]:
    ys, A, ev = eaves_of(p)
    name = os.path.basename(p).replace('.litematic', '')
    print('%-22s h=%-3d eaves=%s' % (name, ys[-1] - ys[0] + 1,
          ', '.join('y%d(a%d)' % e for e in ev) if ev else 'none'))
    if ev:
        bounds = [ys[0] + 1] + [e[0] for e in ev] + [ys[-1]]
        segs = []
        prev = None
        for b in bounds:
            if prev is not None:
                segs.append('%d-%d(%d)' % (prev + 1, b, sum(A[y] for y in ys if prev < y <= b)))
            prev = b
        print('    tiers: ' + ' | '.join(segs))
