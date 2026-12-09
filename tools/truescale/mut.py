"""The temple of Mut in its precinct south of Karnak, at true scale (1 tile = 1.85 m), from the plan of Benson and
Gourlay, The Temple of Mut in Asher (London 1899), folding plan facing p. 36 (Internet Archive templeofmutinash00bens,
page n66). Scale of feet on the plan: 100 ft = 963 px of the scan (31.6 px/m). The plan is drawn with the axis of the
temple across the sheet and the entrance (pylon I) on the right; as on the other maps, the entrance goes to the bottom.

  python3 mut.py -> mut.json (rows, supports), overlay /tmp/mut/mut_overlay.png

Walls: hatched and solid masonry (a blurred copy darker than the paper), with lettering and small marks removed. The
sacred lake (Isheru) is the paper between its drawn shore and the frame of the plan. Columns: round blobs; the square
pillars of the cloister of court B: small square blobs. Columns drawn dashed on the plan (not found) are left out.
"""
import json, os, subprocess, math
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = '/tmp/mut/n66.jpg'
if not os.path.exists(SRC):
    os.makedirs('/tmp/mut', exist_ok=True)
    subprocess.run(['curl', '-s', '-L', '-A', 'Mozilla/5.0 (X11; Linux x86_64) research-script', '-o', SRC,
                    'https://archive.org/download/templeofmutinash00bens/page/n66.jpg'], check=True)
T = 1.85; PXM = 31.6; TP = T * PXM
X0, X1, Y0, Y1 = 1245, 5050, 255, 2958          # inside the frame of the plan; x1: just past pylon I
AXIS_Y = 1608                                    # the axis of the temple (through courts A, B and hall C)
a = np.array(Image.open(SRC).convert('L')).astype(float)[Y0:Y1, X0:X1]
H, W = a.shape
blur = ndimage.gaussian_filter(a, 3)
mass = (blur < 165) | (a < 95)
# the key to the hatchings and the words 'SLOPING PAVED WAY' stand in the margin right of the temple: only the band of
# pylon I is kept there
ky = np.arange(H)[:, None]; kx = np.arange(W)[None, :]
legend = ((kx > 3270) & ((ky < 1140) | (ky > 1580))) | ((kx > 2730) & (kx < 2880) & (ky > 2180))
mass &= ~legend
lab, n = ndimage.label(mass)
sizes = ndimage.sum(np.ones_like(a), lab, range(1, n + 1))
# supports: compact blobs
supports = []; supmask = np.zeros_like(mass)
for k, sl in enumerate(ndimage.find_objects(lab), 1):
    h = sl[0].stop - sl[0].start; w = sl[1].stop - sl[1].start; area = sizes[k - 1]
    d = math.sqrt(4 * area / math.pi) / PXM
    inside = a[sl][lab[sl] == k].mean()            # hatched supports are grey inside; letters are solid black strokes
    if 0.6 <= d <= 2.6 and (d >= 1.0 or area / (w * h) > .86) and inside > 105 and 0.75 < w / max(h, 1) < 1.33 and area / (w * h) > 0.6:
        cy, cx = ndimage.center_of_mass(lab[sl] == k)
        supports.append([sl[1].start + cx, sl[0].start + cy, d, int(area / (w * h) > .86)])
        supmask[sl] |= lab[sl] == k
walls = mass & ~ndimage.binary_dilation(supmask, iterations=3)
# the lake: paper reached from inside the two halves of the shore, behind the drawn shore line
lines = ndimage.binary_dilation(a < 150, iterations=2)
free = ~lines
fl, _ = ndimage.label(free)
lake = np.zeros_like(free)
for sx, sy in [(2288, 353), (2187, 2877), (1330, 1608)]:       # by the words SACRED LAKE, top and bottom; west end
    v = fl[sy - Y0, sx - X0]
    if v: lake |= fl == v
L = int(round((X1 - X0) / TP)); Wt = int(round((Y1 - Y0) / TP)); axis_c = (AXIS_Y - Y0) / TP
# tile (row r, col c): x from X1 - (L - r) * tp; column 0 at the larger y of the plan
def box(r, c):
    x1 = (X1 - X0) - (L - 1 - r) * TP; x0 = x1 - TP
    y0 = axis_c * TP + (axis_c - c - 1) * TP * 0 + (Wt - 1 - c) * TP - (Wt - 1 - c) * TP + (Wt - 1 - c) * TP
    y0 = (Wt - 1 - c) * TP; y1 = y0 + TP
    return int(round(x0)), int(round(y0)), int(round(x1)), int(round(y1))
rows = []
for r in range(L):
    s = ''
    for c in range(Wt):
        x0, y0, x1, y1 = box(r, c)
        if x1 <= 0 or y1 <= 0 or x0 >= W or y0 >= H: s += 'M'; continue
        x0, y0 = max(0, x0), max(0, y0)
        if lake[y0:y1, x0:x1].mean() > .5: s += '~'
        elif walls[y0:y1, x0:x1].mean() > .42: s += '#'
        else: s += '.'
    rows.append(s)
g = np.array([[ch == '#' for ch in r] for r in rows])
l2, n2 = ndimage.label(g, structure=np.ones((3, 3)))
for k in range(1, n2 + 1):
    if (l2 == k).sum() <= 3: g[l2 == k] = False
rows = [''.join('#' if g[r][c] else (rows[r][c] if rows[r][c] != '#' else '.') for c in range(Wt)) for r in range(L)]
cols = []
for x, y, d, sq in supports:
    r = L - (X1 - X0 - x) / TP; c = Wt - y / TP
    if 0 <= r < L and 0 <= c < Wt: cols.append([round(c, 3), round(r, 3), round(d, 2), sq])
# supports on the lake are letters of the words SACRED LAKE
cols = [c for c in cols if rows[int(c[1])][int(c[0])] != '~']
# supports hidden under the numbers of the plan: the columns of court B (two rows of five) and the pillars of the
# cloister on its north-east side (six) and the fifth pillar of the west side; read off the plan by their spacing
have = lambda c, r: any(abs(q[0] - c) < .6 and abs(q[1] - r) < .6 for q in cols)
for c in (24.13, 21.36):
    for r in (33.49, 35.29, 37.08, 38.87, 40.6):
        if not have(c, r): cols.append([c, r, 1.92, 0])
for r in (33.6, 34.9, 36.3, 37.7, 39.1, 40.5):
    if not have(29.73, r): cols.append([29.73, r, 1.2, 1])
if not have(20.03, 40.55): cols.append([20.03, 40.55, 1.6, 1])
g = [list(r) for r in rows]
for c, r, d, sq in cols:                        # the tiles a support stands on are blocked
    rad = d / 2 / T
    for ty in range(int(r - rad) - 1, int(r + rad) + 2):
        for tx in range(int(c - rad) - 1, int(c + rad) + 2):
            if 0 <= ty < L and 0 <= tx < Wt and g[ty][tx] == '.' and (math.hypot(tx + .5 - c, ty + .5 - r) < max(rad - .08, .5) or (tx == int(c) and ty == int(r))): g[ty][tx] = 'L'
rows = [''.join(r) for r in g]
json.dump({'rows': rows, 'columns': cols, 'axis_c': round(Wt - (AXIS_Y - Y0) / TP, 3)}, open(os.path.join(HERE, 'mut.json'), 'w'))
print(L, 'x', Wt, 'supports', len(cols), 'axis column', round(Wt - (AXIS_Y - Y0) / TP, 2))
rgb = Image.fromarray(a.astype('uint8')).convert('RGB'); dr = ImageDraw.Draw(rgb, 'RGBA')
for r in range(L):
    for c in range(Wt):
        x0, y0, x1, y1 = box(r, c)
        if rows[r][c] == '#': dr.rectangle([x0 + 2, y0 + 2, x1 - 2, y1 - 2], outline=(255, 0, 0, 170))
        elif rows[r][c] == '~': dr.rectangle([x0 + 4, y0 + 4, x1 - 4, y1 - 4], fill=(0, 90, 255, 60))
for x, y, d, sq in supports: dr.ellipse([x - 9, y - 9, x + 9, y + 9], fill=(0, 200, 0, 220) if not sq else (255, 0, 255, 220))
rgb.thumbnail((2000, 2000)); rgb.save('/tmp/mut/mut_overlay.png')
