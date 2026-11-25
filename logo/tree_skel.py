"""Esqueleto da árvore da logo -> pontos de crescimento (x, y, raio, tempo).

Lê o PNG 2000px da logo, isola o tronco/galhos pela cor, tira o esqueleto
(medial axis), mede a distância geodésica a partir da base do tronco e
amostra pontos ao longo do esqueleto. Saída em coordenadas do viewBox do SVG.
"""
import json
import sys
from collections import deque

import numpy as np
from PIL import Image
from skimage.morphology import skeletonize
from scipy.ndimage import distance_transform_edt, binary_closing

png, out = sys.argv[1], sys.argv[2]
VB_X, VB_Y, VB_W = 426, 101, 1499

im = np.asarray(Image.open(png).convert('RGBA')).astype(int)
H, W = im.shape[:2]
s = W / VB_W
rgb, a = im[..., :3], im[..., 3]
trunk = np.array([143, 107, 42])
mask = (a > 128) & (np.abs(rgb - trunk).sum(-1) < 60)
mask = binary_closing(mask, iterations=2)

dist = distance_transform_edt(mask)
skel = skeletonize(mask)

# Raiz: ponto do esqueleto mais baixo (base do tronco).
ys, xs = np.nonzero(skel)
root = (ys.max(), int(np.median(xs[ys > ys.max() - 6])))
r0 = min(zip(ys, xs), key=lambda p: (p[0] - root[0]) ** 2 + (p[1] - root[1]) ** 2)

# BFS geodésica pelo esqueleto (8 vizinhos).
geo = np.full(skel.shape, -1.0)
geo[r0] = 0
q = deque([r0])
nb = [(-1, -1), (-1, 0), (-1, 1), (0, -1), (0, 1), (1, -1), (1, 0), (1, 1)]
while q:
    y, x = q.popleft()
    for dy, dx in nb:
        ny, nx = y + dy, x + dx
        if 0 <= ny < H and 0 <= nx < W and skel[ny, nx] and geo[ny, nx] < 0:
            geo[ny, nx] = geo[y, x] + (1.414 if dy and dx else 1)
            q.append((ny, nx))

# Pedaços do esqueleto soltos (não alcançados pela BFS) herdam o tempo do
# pixel alcançado mais próximo, mais a distância até ele.
from scipy.ndimage import distance_transform_edt as edt
reached = geo >= 0
d2, (iy, ix) = edt(~reached, return_indices=True)
loose = skel & ~reached
geo[loose] = geo[iy[loose], ix[loose]] + d2[loose]

# Amostra: um ponto por célula de 14px (o de menor distância geodésica).
cell = 14
pick = {}
for y, x in zip(*np.nonzero(geo >= 0)):
    k = (y // cell, x // cell)
    if k not in pick or geo[y, x] < geo[pick[k]]:
        pick[k] = (y, x)
gmax = geo.max()
pts = []
for y, x in pick.values():
    pts.append({
        'x': round(VB_X + x / s, 1),
        'y': round(VB_Y + y / s, 1),
        'r': round(dist[y, x] / s * 1.35 + 5, 1),
        't': round(float(geo[y, x] / gmax), 3),
    })
pts.sort(key=lambda p: p['t'])
json.dump(pts, open(out, 'w'))
print('pontos', len(pts), 'skel px', int(skel.sum()), 'alcançados', int((geo >= 0).sum()), 'raiz', r0)
