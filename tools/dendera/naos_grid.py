"""The temple of Hathor at Dendera as one walkable map at true scale: 1 tile = 1.85 m, 23 x 44 tiles.

Source: the plan of Chassinat, Le Temple de Dendara i, pl. xlv, as reproduced in Porter & Moss, Topographical
Bibliography VI (1939), p. 44 (PDF page 62), scaled so that the outer width of the naos is 35.20 m, the figure written on
the plan of the Description de l'Egypte, Antiquites IV, pl. 8, fig. 1 (the length found that way, 79.9 m from the rear
wall to the front of the hypostyle, agrees with the 79.5 m of that plan). Each room was read off the PM plan in tiles
(the axis of the temple runs through the middle of tile 11); a room or wall narrower than a tile is given one tile, so
positions are good to about +-0.9 m. Heights are not to scale (the map is seen from above).
Run: python3 naos_grid.py  -> prints the rows and writes naos_grid.json
"""
import json
W, H = 23, 44
g = [['M'] * W for _ in range(H)]
def fill(x0, y0, x1, y1, c):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1): g[y][x] = c
def put(c, *pts):
    for x, y in pts: g[y][x] = c
# solid masonry: naos (x 2-20, rows 0-31) and hypostyle (x 0-22, rows 30-42)
fill(2, 0, 20, 31, '#'); fill(0, 30, 22, 42, '#')
# rear row of chapels (rows 3-4): XIX, XVIII, XX (on the axis), XXI, XXII
fill(5, 3, 6, 4, '.'); fill(8, 3, 8, 4, '.'); fill(10, 3, 12, 4, '.'); fill(14, 3, 14, 4, '.'); fill(16, 3, 17, 4, '.')
put('.', (7, 4), (15, 4))                     # XIX-XVIII and XXI-XXII
put('.', (8, 5), (11, 5), (14, 5))            # XVIII, XX and XXI open on the corridor
# the corridor round the sanctuary (row 6, legs x 8 and 14 down to the hall of the Ennead)
fill(8, 6, 14, 6, '.'); fill(8, 7, 8, 14, '.'); fill(14, 7, 14, 14, '.')
# the sanctuary (rows 8-13, x 10-12) and its door
fill(10, 8, 12, 13, '.'); put('.', (11, 14)); put('N', (11, 10))
# east chapels XVII, XVI, XV, XIV, X with their doors on the corridor
fill(5, 6, 6, 6, '.'); put('.', (7, 6))
fill(5, 8, 6, 9, '.'); put('.', (7, 8))
fill(5, 11, 6, 11, '.'); put('.', (7, 11))
fill(5, 13, 6, 13, '.'); put('.', (7, 13))
fill(5, 15, 6, 17, '.'); put('.', (7, 16))
# west chapels XXIII, XXIV
fill(16, 6, 17, 6, '.'); put('.', (15, 6))
fill(16, 8, 17, 9, '.'); put('.', (15, 8))
# the pure place (wabet, XIII, rows 10-11) with its porch of two columns and steps (row 12-13), the court of the new year (XII)
fill(16, 10, 18, 11, '.'); put('P', (16, 12), (18, 12)); put('.', (17, 12)); fill(16, 13, 18, 15, '.')
put('.', (17, 16))                            # court XII - room XI
# the hall of the Ennead (inner vestibule D, rows 15-17) and room XI
fill(8, 15, 14, 17, '.'); put('.', (15, 17)); fill(16, 17, 18, 17, '.')
# the hall of offerings (outer vestibule C, rows 19-21), its doors, rooms VIII (east) and VII (to the east staircase)
put('.', (11, 18)); fill(8, 19, 14, 21, '.')
fill(5, 19, 6, 19, '.'); put('.', (7, 19))
fill(4, 21, 6, 21, '.'); put('.', (7, 21))
# passage IX on the west, from room XI down to room VI, with the door of the hall of offerings
fill(16, 18, 16, 22, '.'); put('.', (15, 21))
# the west staircase: a square stair round a solid core inside the west wall (x 17-19, rows 18-21)
put('.', (17, 18), (18, 18), (19, 18), (19, 19), (19, 20), (19, 21), (18, 21))
# the east staircase: one straight flight inside the east wall, from room VII (row 21) up to the south (row 2)
fill(3, 2, 3, 21, '.')
# the hall of appearances (inner hypostyle B, rows 23-29, six columns) and its side rooms
put('.', (11, 22)); fill(8, 23, 14, 29, '.')
for y in (24, 26, 28): put('O', (9, y), (13, y))
fill(4, 23, 6, 24, '.'); put('.', (7, 23))      # III
fill(4, 26, 6, 27, '.'); put('.', (7, 26))      # II
fill(4, 29, 6, 29, '.'); put('.', (7, 29))      # I
fill(16, 23, 18, 24, '.'); put('.', (15, 24))   # VI (and passage IX enters it at the top)
fill(16, 26, 18, 27, '.'); put('.', (15, 26))   # V
fill(16, 29, 18, 29, '.'); put('.', (15, 29))   # IV
# the outer hypostyle (A): 18 free columns, the front row of six stands in the screen walls
put('.', (11, 30), (11, 31)); fill(2, 32, 20, 41, '.')
for y in (33, 36, 39):
    for x in (4, 6, 9, 13, 16, 18): put('O', (x, y))
for x in range(2, 21): g[42][x] = '|'
for x in (4, 6, 9, 13, 16, 18): put('O', (x, 42))
fill(10, 42, 12, 42, '.')
put('v', (10, 43), (11, 43), (12, 43))
put('<', (0, 35)); put('.', (1, 35))            # east door of the hypostyle
put('>', (22, 37)); put('.', (21, 37))          # west door of the hypostyle
rows = [''.join(r) for r in g]
for j, r in enumerate(rows): print('%2d %s' % (j, r))
# symmetry about tile 11 (rooms west of the axis that have no twin are listed)
asym = [(y, x) for y in range(H) for x in range(W) if (g[y][x] == '#') != (g[y][W - 1 - x] == '#')]
print('asymmetric tiles:', len(asym))
json.dump(rows, open('naos_grid.json', 'w'))
