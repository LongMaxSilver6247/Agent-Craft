import sys, os
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, r'D:\AgentCraft\Minecraft-Agent\tools')
from roof_detect import layers_of

def analyse(path, K=4):
    lay = layers_of(path)
    ys = sorted(lay)
    F = {y: set(lay[y]) for y in ys}
    A = {y: len(F[y]) for y in ys}
    out = {}
    for i in range(1, len(ys) - 1):
        y, yp, yn = ys[i], ys[i - 1], ys[i + 1]
        if y < 2: continue
        if y - yp > 1 or yn - y > 1: continue
        over = len(F[y] - F[yp])          # cells reaching beyond the layer below
        out[y] = (A[y], over, A[y] > A[yn])
    return ys, A, out

def report(path, K):
    ys, A, info = analyse(path)
    old = [y for y, (a, o, shrinks) in info.items()
           if a >= 20 and a > A.get(y - 1, 0) + 2 and a > A.get(y + 1, 0) + 2]
    new = [y for y, (a, o, shrinks) in info.items() if o >= K and shrinks]
    name = os.path.basename(path).replace('.litematic', '')
    print('%-20s 面积局部极大: %-22s  足迹外挑(K=%d): %s' %
          (name, ','.join(map(str, old)) or '-', K, ','.join(map(str, new)) or '-'))

for p in sys.argv[1:]:
    for K in (3, 4, 5):
        try: report(p, K)
        except Exception as e: print(os.path.basename(p) + ' ERR ' + repr(e))
    print()
