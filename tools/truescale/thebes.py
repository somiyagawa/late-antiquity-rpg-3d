"""Luxor and Karnak at true scale (1 tile = 1.85 m) from the measured plans of the Description de l'Egypte.

  python3 thebes.py  -> thebes.json (rows, columns, obelisks of three maps), and overlays in /tmp/nypl

Sources (plates fetched from the New York Public Library by image id, kept outside the repository in /tmp/nypl):
  Luxor:  Description de l'Egypte, Antiquites III, pl. 5, "Plan et coupe longitudinale du palais" (NYPL 1268028);
          scale bar of metres: 16.65 px/m. The plan is turned 2.4 degrees so that the axis of the temple of
          Amenhotep III runs straight; the court of Rameses II keeps its real bend.
  Karnak: Description de l'Egypte, Antiquites III, pl. 21, the plan of the temple of Amun (NYPL 1268044);
          scale bar of metres: 16.33 px/m. Cut in two maps at the third pylon: the first court with the hypostyle hall
          (and the temple of Rameses III, which opens on the court from the south), and the temple beyond.
plate2grid.py reads walls (black and grey-hatched masonry) and columns (round or square dark blobs, with their
diameters) off the plates. Doorways narrower than a tile are opened where the plate has the least masonry
(connect). The edits below are the ones a reading of the plate needs: the fold of the book drawn as a
dark line, the gates, the shrine of Sety II, the easternmost pair of the central nave lost against the third pylon, the pillars
of the temple of Rameses III, the kiosk of Taharqa (from Digital Karnak), the kinds of supports (open or closed papyrus,
pillars with statues, tent-pole columns, obelisks).
"""
import json, os, subprocess, sys, math
# (mut.py makes the temple of Mut; the avenue of sphinxes is laid out in the game from its published length)
import numpy as np
from scipy import ndimage
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = '/tmp/nypl'
def fetch(nid):
    os.makedirs(CACHE, exist_ok=True); p = f'{CACHE}/g{nid}.jpg'
    if not os.path.exists(p):
        subprocess.run(['curl', '-s', '-A', 'Mozilla/5.0 (X11; Linux x86_64) research-script', '-o', p,
                        f'https://images.nypl.org/index.php?id={nid}&t=g'], check=True)
    return p
def raster(name, nid):
    cfg = json.load(open(os.path.join(HERE, name))); cfg['image'] = fetch(nid)
    tmp = f'{CACHE}/{name}.cfg'; json.dump(cfg, open(tmp, 'w'))
    subprocess.run([sys.executable, os.path.join(HERE, 'plate2grid.py'), tmp, f'{CACHE}/{name}.out', f'{CACHE}/{name}.png'], check=True)
    return json.load(open(f'{CACHE}/{name}.out'))
T = 1.85
def outside(rows, gates, k=2):
    rows = [r.replace(' ', 'M') for r in rows]      # beyond the edge of the plate
    """Ground outside the temple, reached from the edge of the map, is left out of the map ('M'). The walls are first
    thickened by k tiles, so that ruined gaps and doorways up to 2k tiles wide do not let the outside in; a margin of
    k tiles of ground stays walkable round the building."""
    H, W = len(rows), len(rows[0]); g = [list(r) for r in rows]
    walls = np.array([[c == '#' for c in r] for r in g])
    free = ~ndimage.binary_dilation(walls, iterations=k)
    lab, n = ndimage.label(free)
    edge = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1]); edge.discard(0)
    for y in range(H):
        for x in range(W):
            if lab[y][x] in edge: g[y][x] = 'M'
    for x, y in gates: g[y][x] = '.'
    return g
def block_columns(g, cols):
    """The tiles a column stands on are blocked ('L'; the column itself is drawn at its place on the plan)."""
    for c in cols:
        x, y, d = c[0], c[1], c[2]; r = d / 2 / T
        for ty in range(int(y - r) - 1, int(y + r) + 2):
            for tx in range(int(x - r) - 1, int(x + r) + 2):
                if 0 <= ty < len(g) and 0 <= tx < len(g[0]) and g[ty][tx] == '.':
                    if math.hypot(tx + .5 - x, ty + .5 - y) < max(r - .08, .5) or (tx == int(x) and ty == int(y)): g[ty][tx] = 'L'
def connect(g, frac, start, log):
    """Rooms closed on the map: a doorway narrower than a tile, or lying across two tiles, leaves a wall of whole tiles.
    For each walkable area that cannot be reached from the entrance, the tile of the one-tile wall between it and the
    reached area with the least masonry on the plate (the place of the doorway) is opened; repeated until every room
    of four tiles or more inside is reached. Areas that touch the ground outside the temple are left alone."""
    H, W = len(g), len(g[0])
    def flood(sx, sy):
        seen = {(sx, sy)}; q = [(sx, sy)]
        while q:
            x, y = q.pop()
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                a, c = x + dx, y + dy
                if 0 <= a < W and 0 <= c < H and (a, c) not in seen and g[c][a] in '.v^': seen.add((a, c)); q.append((a, c))
        return seen
    while True:
        main = flood(*start); best = None; done = set(main)
        for y in range(H):
            for x in range(W):
                if g[y][x] != '.' or (x, y) in done: continue
                comp = flood(x, y); done |= comp
                if len(comp) < 4 or any(g[c][a] == 'M' for a0, c0 in comp for a, c in ((a0 + 1, c0), (a0 - 1, c0), (a0, c0 + 1), (a0, c0 - 1)) if 0 <= a < W and 0 <= c < H): continue
                for a0, c0 in comp:
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        wx, wy, ox, oy = a0 + dx, c0 + dy, a0 + 2 * dx, c0 + 2 * dy
                        if 0 <= ox < W and 0 <= oy < H and g[wy][wx] == '#' and (ox, oy) in main and (best is None or frac[wy][wx] < best[0]):
                            best = (frac[wy][wx], wx, wy)
        if best is None: return
        g[best[2]][best[1]] = '.'; log.append((best[1], best[2], best[0]))
def clear_line(g, row, x0, x1):
    for x in range(x0, x1 + 1):
        if g[row][x] == '#' and not (g[row - 1][x] == '#' and g[row + 1][x] == '#'): g[row][x] = '.'
out = {}
# ------------------------------------------------------------------ Luxor
d = raster('luxor-plate.json', 1268028)
g = [list(r) for r in d['rows']]
for r in (79, 80): clear_line(g, r, 22, 32)          # the fold of the book across the colonnade
# the court of Rameses II and its pylon stand on an axis of their own, turned from the axis of the temple of
# Amenhotep III: on this map its gate runs a little aslant, and leaves the map at x 16-17
g = outside([''.join(r) for r in g], [(16, 141), (17, 141)])
for x in (16, 17): g[141][x] = 'v'
opened = []; connect(g, d['frac'], (19, 137), opened); print('luxor doors opened', opened)
# Heights (in tiles of 1.85 m) are lowered to about 0.55 of the real ones on every map, so that the rooms can be seen
# from above; where no height is published, the height is an estimate.
cols = []
lux = d['columns'] + [[25.3, 80.15, 3.1, 0], [29.7, 80.15, 3.1, 0]]   # the pair of the colonnade lost in the fold of the book
for x, y, dd, sq in lux:
    if dd >= 2.8: kind, h = 'open', 4.7          # the colonnade of Amenhotep III: 14 columns, 16 m, open papyrus capitals
    elif dd >= 1.6: kind, h = 'bud', 3.3          # courts and hypostyle: bundled papyrus with closed capitals (height estimated)
    else: kind, h = 'bud', 2.4                    # the small columns of the inner rooms (height estimated)
    cols.append([x, y, dd, kind, h])
block_columns(g, cols)
out['luxor'] = {'rows': [''.join(r) for r in g], 'columns': cols}
# ------------------------------------------------------------------ Karnak
d = raster('karnak-plate.json', 1268044)
g = [list(r) for r in d['rows']]
clear_line(g, 183, 1, 60)                             # the fold of the book across the first court
cols = [list(c) for c in d['columns']]
cols += [[30.4, 116.7, 3.94, 0], [35.6, 116.7, 3.94, 0]]   # the easternmost pair of the central nave, joined to the third pylon on the plate
# the shrine of Sety II in the north-west corner of the first court (the grey block 'c' of the plate)
for y in range(178, 186):
    for x in range(5, 13): g[y][x] = '#'
def zone(r0, r1, gates_out, exits, w, start):
    rows = [''.join(r[:w]) for r in g[r0:r1 + 1]]
    zz = outside(rows, gates_out)
    for (x, y), ch in exits.items(): zz[y][x] = ch
    opened = []; connect(zz, [r[:w] for r in d['frac'][r0:r1 + 1]], start, opened); print('doors opened', opened)
    cc = []
    for x, y, dd, sq in cols:
        if r0 <= y < r1 + 1 and x < w: cc.append([x, y - r0, dd, sq])
    return zz, cc
# A: from the third pylon (row 103) to the first pylon (row 199)
# the passage through each pylon is x 31-34 (the axis is x = 33). The way through the third pylon, to the other map,
# is a door in the wall at its end (the game puts doors on wall tiles): '#' here, the door is set in the game.
A, ca = zone(103, 199, [(x, 96) for x in (31, 32, 33, 34)] + [(x, 0) for x in (31, 32, 33, 34)],
             {**{(x, 96): 'v' for x in (31, 32, 33, 34)}, **{(x, 0): '#' for x in (31, 32, 33, 34)}}, 88, (33, 93))
# the temple of Rameses III: the plate draws sixteen pillars with engaged statues in its court, eight on each side, and
# a portico of four pillars and four columns; the detection misses some, so the court is set from their spacing
ca = [c for c in ca if not (55 <= c[0] <= 67.5 and 55 <= c[1] <= 65)]
# the kiosk of Taharqa: the plate draws six columns in each row, 29.22 m from the first to the last; Digital Karnak gives
# ten columns in two rows of five, 2.99 m thick, the building 29 m deep. The rows stay where the plate has them; five
# columns are spaced along each so that the kiosk is 29 m long, centred where the plate centres it.
ca = [c for c in ca if not (26 <= c[0] <= 40 and 60 <= c[1] <= 84)]
ca += [[x, 72.7 + (k - 2) * (29 - 2.99) / 4 / T, 2.99, 0] for k in range(5) for x in (28.7, 37.8)]
ca += [[56.1 + 1.55 * k, y, 1.5, 1] for k in range(8) for y in (56.2, 63.8)]
ca = [[x, y, dd, 1 if (68 <= x <= 69.5 and 55 <= y <= 65) else sq] for x, y, dd, sq in ca]
colsA = []
for x, y, dd, sq in ca:
    if x >= 50 and 48 <= y <= 70: kind, h = (('osiride' if x < 67.5 else 'pillar'), 3.0) if sq else ('bud', 3.0)   # the temple of Rameses III
    elif dd >= 3.4: kind, h = 'open', 6.2           # the twelve columns of the central nave
    elif 26 <= x <= 40 and y >= 50 and dd >= 2.6: kind, h = 'open', 6.2   # the kiosk of Taharqa in the first court
    else: kind, h = 'bud', 4.4                    # the 122 columns of the side aisles, the colonnades of the court
    colsA.append([x, y, dd, kind, h])
block_columns(A, colsA)
for y in range(66, 80):                               # the low screen walls between the columns of the kiosk
    for x in (28, 37):
        if A[y][x] == '.': A[y][x] = 'L'
# B: from the rear wall to the third pylon (row 111)
B, cb = zone(0, 111, [(x, 111) for x in (31, 32, 33, 34)], {(x, 111): '#' for x in (31, 32, 33, 34)}, 66, (33, 101))
colsB = []
for x, y, dd, sq in cb:
    if dd >= 2.0 and 82 <= y <= 102:
        # the obelisks. Thutmose I's pair between the third and fourth pylons (21.2 m): the southern one stands; the
        # northern one fell in the 18th century (both stood in the 1730s), so both are drawn. Hatshepsut's pair in the
        # hall between the fourth and fifth pylons (29.6 m): the northern one stands; the southern one fell and broke at
        # a time not known, so only its base is drawn. North is the left of the map.
        if y > 95: kind, h = 'obelisk', 21.2 / 1.85 * .55
        else: kind, h = ('obelisk', 29.6 / 1.85 * .55) if x < 33 else ('base', .4)
    elif sq: kind, h = 'pillar', 2.8              # square pillars (the festival hall of Thutmose III, the hall of Thutmose I)
    elif 22 <= y <= 27 and dd >= 1.3: kind, h = 'tent', 3.6   # the two rows of tent-pole columns of the festival hall
    else: kind, h = 'bud', 2.6
    colsB.append([x, y, dd, kind, h])
block_columns(B, [c for c in colsB if c[3] not in ('obelisk', 'base')] + [[c[0], c[1], max(c[2], 1.9)] + c[3:] for c in colsB if c[3] in ('obelisk', 'base')])
kiosk = sorted(c for c in colsA if 26 <= c[0] <= 40 and 60 <= c[1] <= 84)
screens = []
for x in (28.7, 37.8):
    row = sorted(c[1] for c in kiosk if abs(c[0] - x) < .5)
    screens += [[x, round(a + 2.99 / T / 2, 3), x, round(b - 2.99 / T / 2, 3)] for a, b in zip(row, row[1:])]
out['karnakA'] = {'rows': [''.join(r) for r in A], 'columns': colsA, 'screens': screens}
# the sacred lake south of the temple, from the general plan of Karnak (Description de l'Egypte, Antiquites III,
# pl. 16, NYPL 1268039; 3.2 px/m there, read against the width of the hypostyle hall): 69 rows by 45 columns
# (128 x 83 m, Digital Karnak), its north end level with the back of the temple. The ground south of the temple
# is opened up to it (the passage south between the third and fourth pylons leads there).
B = [r + ['.'] * (128 - len(r)) for r in B]
for y in range(len(B)):
    for x in range(60, 66):
        if B[y][x] == 'M': B[y][x] = '.'
for y in range(0, 69):
    for x in range(79, 124): B[y][x] = '~'
out['karnakB'] = {'rows': [''.join(r) for r in B], 'columns': colsB}
for k, v in out.items():
    kinds = {}
    for c in v['columns']: kinds[c[3]] = kinds.get(c[3], 0) + 1
    print(k, len(v['rows'][0]), 'x', len(v['rows']), kinds)
json.dump(out, open(os.path.join(HERE, 'thebes.json'), 'w'))
