"""Turn a measured plan with filled walls (Description de l'Egypte) into tiles of 1.85 m and a list of columns.

  python3 plate2grid.py CONFIG.json OUT.json [overlay.png]

CONFIG: image, crop [x0,y0,x1,y1] (pixels of the plate), rotate (degrees, applied to the crop about its centre so that
the axis of the temple runs along x), pxm (pixels per metre, from the scale bar of the plate), axis_y (pixel row of the
axis in the rotated crop), front_x (pixel column of the front of the building in the rotated crop; the entrance is
toward larger x), width_tiles (how many tiles across), dark (luminance below which a pixel is masonry), hatch and blur (a copy
blurred by blur pixels and darker than hatch is masonry too: the grey hatching of walls), col_d (range of column
diameters in metres).
The map is turned so that the entrance is at the bottom: row = (front_x - x) / T counted from the far end, column runs
across the axis (axis_c: the column of the axis, if not the middle). Columns (dark round blobs) are returned with their centres in tile units and their diameters,
and for each tile the share of its area that is masonry (frac).
"""
import json, sys, math
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
cfg = json.load(open(sys.argv[1])); out = sys.argv[2]
T = 1.85
im = Image.open(cfg['image']).convert('L').crop(tuple(cfg['crop']))
if cfg.get('rotate'): im = im.rotate(cfg['rotate'], resample=Image.BICUBIC, fillcolor=235)
a = np.array(im).astype(float)
pxm = cfg['pxm']; tp = T * pxm
dark = a < cfg.get('dark', 150)
dark = ndimage.binary_opening(dark, iterations=1)
# hatched (grey) masonry: a blurred copy below 'hatch' counts as wall too
hatch = ndimage.gaussian_filter(a, cfg['blur']) < cfg['hatch'] if cfg.get('hatch') else np.zeros_like(dark)
lab, n = ndimage.label(dark)
cols = []; colmask = np.zeros_like(dark)
dmin, dmax = cfg.get('col_d', [1.0, 4.0])
for k, sl in enumerate(ndimage.find_objects(lab), 1):
    h = sl[0].stop - sl[0].start; w = sl[1].stop - sl[1].start
    m = lab[sl] == k; area = m.sum()
    d = math.sqrt(4 * area / math.pi) / pxm
    if dmin <= d <= dmax and 0.7 < w / max(h, 1) < 1.4 and area / (w * h) > 0.62:
        cy, cx = ndimage.center_of_mass(m)
        cols.append([sl[1].start + cx, sl[0].start + cy, d, int(area / (w * h) > .88)]); colmask[sl] |= m   # last: square
walls = (dark | hatch) & ~ndimage.binary_dilation(colmask, iterations=3)
L = cfg['length_tiles']; Wt = cfg['width_tiles']; fx = cfg['front_x']; ay = cfg['axis_y']
# tile (row r, col c): plate x from fx - (L - r) * tp to fx - (L - r - 1) * tp; plate y: the axis falls on the middle of the map
half = cfg.get('axis_c', Wt / 2)   # the column of the map on which the axis falls (default: the middle)
def box(r, c):
    x1 = fx - (L - 1 - r) * tp; x0 = x1 - tp
    y0 = ay + (half - c - 1) * tp; y1 = y0 + tp   # column 0 is at the larger y of the plate (see the docstring)
    return int(round(x0)), int(round(y0)), int(round(x1)), int(round(y1))
rows = []; frac = []
for r in range(L):
    s = ''; fr = []
    for c in range(Wt):
        x0, y0, x1, y1 = box(r, c)
        if x1 <= 0 or y1 <= 0 or x0 >= a.shape[1] or y0 >= a.shape[0]: s += ' '; fr.append(0); continue
        f = walls[max(0, y0):y1, max(0, x0):x1].mean() if (y1 > y0 and x1 > x0) else 0
        s += '#' if f > cfg.get('wall_frac', .45) else '.'; fr.append(round(float(f), 2))
    rows.append(s); frac.append(fr)
# columns in tile units (continuous: tile index + fraction)
tc = []
for x, y, d, sq in cols:
    r = (L - 1) - (fx - x) / tp + 1.0; c = half - (y - ay) / tp
    if 0 <= r < L and 0 <= c < Wt: tc.append([round(c, 3), round(r, 3), round(d, 2), sq])
# specks: clusters of at most 3 wall tiles standing alone are the faint remains drawn in the open courts, not walls
g = np.array([[ch == '#' for ch in r] for r in rows])
lab2, n2 = ndimage.label(g, structure=np.ones((3, 3)))
for k in range(1, n2 + 1):
    if (lab2 == k).sum() <= cfg.get('speck', 3): g[lab2 == k] = False
rows = [''.join('#' if g[r][c] else ('.' if rows[r][c] == '.' or rows[r][c] == '#' else rows[r][c]) for c in range(Wt)) for r in range(L)]
json.dump({'rows': rows, 'columns': tc, 'tile_px': tp, 'frac': frac}, open(out, 'w'))   # frac: share of masonry in each tile
print(len(rows), 'x', Wt, 'columns', len(tc))
if len(sys.argv) > 3:
    rgb = Image.fromarray(a.astype('uint8')).convert('RGB'); dr = ImageDraw.Draw(rgb, 'RGBA')
    for r in range(L):
        for c in range(Wt):
            x0, y0, x1, y1 = box(r, c)
            if rows[r][c] == '#': dr.rectangle([x0 + 2, y0 + 2, x1 - 2, y1 - 2], outline=(255, 0, 0, 160))
    for x, y, d, sq in cols: dr.ellipse([x - 6, y - 6, x + 6, y + 6], fill=(0, 200, 0, 220))
    for r in range(0, L, 10):
        x0, y0, x1, y1 = box(r, 0); dr.text((x0 + 2, y1 + 4), str(r), fill=(0, 0, 255, 255))
    rgb.thumbnail((2400, 2400)); rgb.save(sys.argv[3])
