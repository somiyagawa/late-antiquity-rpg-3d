"""The roof of the temple of Hathor at Dendera at true scale (1 tile = 1.85 m), on the same tiles as naos_grid.py.

Source: the roof plan after Mariette, Dendérah iv, pl. 1, in Porter & Moss VI (1939), p. 79 (PDF page 112), turned
round 180 degrees so that north (the hypostyle) is at the bottom as in the ground plan, and scaled so that the outer
width is 35.20 m (Description de l'Egypte, Antiquites IV, pl. 8): x = 2 + (1970 - X) / 74.9, y = 0.3 + (2650 - Y) / 74.9
for a point (X, Y) of the PM page rendered at 5x. The two staircases come up where they end in the ground plan.
Heights are not to scale. The higher roof over the middle of the temple is kept at the same level on the map.
Run: python3 roof_grid.py -> rows and the kiosk columns in roof_grid.json
"""
import json
W, H = 23, 31
g = [['M'] * W for _ in range(H)]
def fill(x0, y0, x1, y1, c):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1): g[y][x] = c
fill(2, 0, 20, 30, '#')              # parapet all round
fill(4, 2, 19, 29, '.')              # the roof terrace
fill(3, 2, 3, 2, '.')                # landing of the east staircase (south-east corner)
fill(3, 3, 3, 19, '#')               # the east staircase runs under its own cover along the east parapet
fill(16, 18, 18, 21, '#')            # cover of the west (square) staircase; it comes out on the west side
fill(19, 18, 19, 19, '.')            # landing of the west staircase
# the Osiris chapels at the north end: inner room (rows 28-29), central room (25-27), outer room (22-24)
for x0, x1, door, inner in ((4, 7, 6, 5), (16, 19, 18, 17)):
    fill(x0, 22, x1, 29, '#')
    fill(x0 + 1, 22, x1 - 1, 24, '.'); fill(x0 + 1, 25, x1 - 1, 27, '.'); fill(x0 + 1, 28, x1 - 1, 29, '.')
    g[25][x0 + 1] = g[25][x1 - 1] = '#'   # the doorways between the rooms are on the axis of each chapel
    g[28][x0 + 1] = g[28][x1 - 1] = '#'
    g[25][inner] = g[28][inner] = '.'
    for x in range(x0 + 1, x1): g[22][x] = '#' if x != door else '.'
# the kiosk of the New Year (12 Hathor columns): blocked ring with its two doorways (north and east)
fill(15, 2, 18, 6, 'L'); fill(16, 3, 17, 5, '.'); g[6][17] = '.'; g[4][15] = '.'
rows = [''.join(r) for r in g]
def col(X, Y): return [round(2 + (1970 - X) / 74.9, 2), round(0.3 + (2650 - Y) / 74.9, 2)]
kiosk = {k: col(*p) for k, p in {'A': (932, 2380), 'B': (931, 2287), 'C': (935, 2217), 'D': (849, 2217), 'E': (801, 2217),
         'F': (720, 2217), 'G': (720, 2287), 'H': (720, 2380), 'I': (716, 2454), 'J': (786, 2454), 'K': (858, 2454), 'L': (937, 2454)}.items()}
for j, r in enumerate(rows): print('%2d %s' % (j, r))
json.dump({'rows': rows, 'kiosk': kiosk}, open('roof_grid.json', 'w'))
print(kiosk)
