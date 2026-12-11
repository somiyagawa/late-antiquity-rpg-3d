"""The city of Alexandria on one map, read from G. Botti, Carte de l'antique Alexandrie (1898, 1:20,000; public
domain), itself drawn on the reconstruction of Mahmoud Bey el-Falaki (1866). botti1898_carte.jpg is the folding plan
of Société archéologique d'Alexandrie, Plan de la ville d'Alexandrie à l'époque ptolémaïque (1898), page 151 of the
PDF at MOM Lyon.

Scale: the scan is at 150 dpi of a 1:20,000 sheet, 3.39 m a pixel; the scale bar in stades of 185 m agrees (7 stades
over 380 px). One tile here is 40 m (11.8 px). The map keeps the orientation of the sheet (its north arrow points to
the upper right): the Canopic street runs across.

  python3 polis.py   -> polis.json (rows of the map and the places of the landmarks), polis_check.png

Coast, islands, moles and the circuit of the walls are polygons read on the sheet (pixel coordinates of the scan,
listed below). The streets are the straight red double lines found on the sheet (hough_lines.npy, from OpenCV's
HoughLinesP on the red ink): segments of the two directions of Mahmoud Bey's grid are grouped by their distance
across, each group becoming one street that runs between its farthest segments.
"""
import json, math, os
import numpy as np
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__))
X0, Y0, X1, Y1 = 180, 230, 2240, 1620           # the part of the sheet on the map
M_PX = 3.39; TILE_M = 40.0; PX = TILE_M / M_PX  # 11.8 px a tile
W, H = int((X1 - X0) / PX), int((Y1 - Y0) / PX)

# land, in pixels of the scan (read on the sheet; the line of the shore is the innermost line of the hatching)
MAINLAND = [(180, 1240), (312, 1204), (404, 1158), (504, 1104), (581, 1027), (650, 950), (704, 862), (760, 870),
            (820, 884), (942, 896), (1040, 890), (1150, 900), (1212, 882), (1262, 842), (1300, 808), (1350, 782),
            (1440, 742), (1490, 726), (1532, 702), (1580, 694), (1630, 712), (1708, 702), (1760, 735), (1850, 736),
            (1950, 722), (2000, 724), (2150, 676), (2240, 640), (2240, 1620), (180, 1620)]
PHAROS = [(302, 546), (342, 444), (398, 416), (454, 420), (494, 428), (550, 396), (598, 408), (646, 436), (702, 464),
          (742, 474), (790, 464), (830, 436), (862, 388), (894, 344), (918, 336), (998, 308), (1030, 304), (1094, 288),
          (1142, 276), (1190, 292), (1238, 330), (1250, 360), (1238, 376), (1180, 352), (1094, 324), (1000, 330),
          (930, 360), (925, 450), (918, 596), (846, 600), (790, 596), (726, 584), (662, 564), (598, 532), (526, 500),
          (470, 496), (390, 524)]
PETRA = [(174, 596), (198, 540), (246, 532), (302, 548), (230, 596), (198, 628)]          # the western point of Pharos
LOCHIAS = [(1640, 712), (1600, 640), (1572, 560), (1545, 470), (1560, 440), (1600, 500), (1640, 560), (1680, 640), (1708, 702)]
ANTIRRHODOS = [(1345, 700), (1365, 670), (1405, 668), (1428, 690), (1410, 718), (1370, 722)]
TIMONIUM = [(1228, 700), (1240, 700), (1270, 790), (1282, 842), (1262, 846), (1250, 795)]  # the mole of the Timonium
HEPTASTADION = [(826, 600), (846, 600), (952, 896), (932, 896)]
LAKE_NORTH = [(1080, 1640), (1450, 1600), (1550, 1534), (1650, 1600), (2240, 1600)]         # Lake Mareotis, east part
CANAL = [(700, 1520), (900, 1500), (1200, 1495), (1450, 1510), (1550, 1490), (1750, 1480), (2000, 1430), (2240, 1290)]
# the circuit of the walls drawn by Mahmoud Bey and Botti (thick dashed red line)
WALLS = [(350, 1169), (350, 1381), (781, 1608), (1188, 1488), (1250, 1450), (1690, 1471), (1808, 1356), (1950, 1345),
         (2012, 1250), (2062, 1158), (2150, 1135), (2150, 900), (2102, 812), (1998, 724),
         # on the sea side the circuit follows the shore, one tile inland
         (1950, 734), (1850, 748), (1760, 747), (1708, 714), (1630, 724), (1580, 706), (1532, 714), (1490, 738),
         (1440, 754), (1350, 794), (1300, 820), (1262, 854), (1212, 894), (1150, 912), (1040, 902), (942, 908),
         (820, 896), (760, 882), (704, 874), (650, 962), (581, 1039), (504, 1116), (404, 1170)]
# the inner wall at the Canopic gate, drawn by Botti across the city between the old town and the Kopron
INNER_WALL = [(1708, 714), (1700, 1054), (1700, 1212), (1690, 1471)]
# landmarks, at the place of their label or sign on the sheet
PLACES = {'pharos': (1102, 296), 'heptastadion': (890, 750), 'timonium': (1232, 712), 'antirrhodos': (1388, 694),
          'poseidium': (1296, 800), 'caesareum': (1225, 896), 'obelisks': (1283, 862), 'emporium': (1142, 911),
          'theatre': (1414, 876), 'palaces': (1420, 832), 'lochias': (1615, 610), 'royal_harbour': (1500, 712),
          'museum': (1176, 1071), 'soma': (1246, 1058), 'gardens': (1180, 1130), 'dicasterion': (1300, 1150),
          'gymnasium': (1550, 1158), 'mesonpedion': (1250, 1205), 'serapeum': (919, 1331), 'pompey_column': (950, 1362),
          'lageion': (827, 1396), 'kibotos': (640, 930), 'arsinoeion': (912, 1015), 'agorion': (1000, 1130),
          'hippodrome': (1630, 930), 'necropolis': (260, 1350), 'canopic_gate': (1700, 1212), 'east_gate': (1700, 1054)}
GATES = {'canopic': (2150, 1225), 'necropolis': (350, 1190), 'moon': (900, 1534), 'inner_canopic': (1700, 1212), 'inner_east': (1700, 1054),
         # gates on the harbours: the foot of the Heptastadion, the Kibotos, the Emporium, the Caesareum, the royal harbour
         'heptastadion': (942, 905), 'kibotos': (650, 958), 'emporium': (1142, 908), 'caesareum': (1225, 885), 'royal': (1520, 712),
         # the neck of Lochias: the palaces on the promontory belonged to the city (Strabo 17.1.9), so the circuit is opened there
         'lochias': (1640, 724)}

def t(p): return ((p[0] - X0) / PX, (p[1] - Y0) / PX)

def poly(draw, pts, v): draw.polygon([t(p) for p in pts], fill=v)

if __name__ == '__main__':
    land = Image.new('L', (W, H), 0); d = ImageDraw.Draw(land)
    for P in (MAINLAND, PHAROS, PETRA, LOCHIAS, ANTIRRHODOS, TIMONIUM, HEPTASTADION): poly(d, P, 1)
    poly(d, LAKE_NORTH + [(2240, 1620), (1080, 1620)], 0)
    canal = Image.new('L', (W, H), 0); ImageDraw.Draw(canal).line([t(p) for p in CANAL], fill=1, width=1)
    inside = Image.new('L', (W, H), 0); ImageDraw.Draw(inside).polygon([t(p) for p in WALLS], fill=1)
    wall = Image.new('L', (W, H), 0); wd = ImageDraw.Draw(wall); wd.line([t(p) for p in WALLS + WALLS[:1]], fill=1, width=1)
    wd.line([t(p) for p in INNER_WALL], fill=1, width=1)
    land, canal, inside, wall = [np.array(i, dtype=bool) for i in (land, canal, inside, wall)]
    # streets of the grid
    L = np.load(os.path.join(HERE, 'hough_lines.npy')).astype(float)
    ang = np.degrees(np.arctan2(L[:, 3] - L[:, 1], L[:, 2] - L[:, 0])) % 180
    streets = []
    for th, tol in ((2.5, 4), (92.5, 4)):
        sel = L[np.abs(((ang - th + 90) % 180) - 90) < tol]
        c, s = np.cos(np.radians(th)), np.sin(np.radians(th))
        u0 = sel[:, 0] * c + sel[:, 1] * s; u1 = sel[:, 2] * c + sel[:, 3] * s
        v = (-(sel[:, 0] + sel[:, 2]) / 2 * s + (sel[:, 1] + sel[:, 3]) / 2 * c)
        order = np.argsort(v); groups = []
        for i in order:
            if groups and v[i] - groups[-1]['v'][-1] < 12: groups[-1]['v'].append(v[i]); groups[-1]['i'].append(i)
            else: groups.append({'v': [v[i]], 'i': [i]})
        for g in groups:
            lo = min(min(u0[i], u1[i]) for i in g['i']); hi = max(max(u0[i], u1[i]) for i in g['i'])
            if hi - lo < 120: continue
            vv = float(np.mean(g['v']))
            streets.append([(lo * c - vv * s, lo * s + vv * c), (hi * c - vv * s, hi * s + vv * c)])
    # the Canopic street: of the long east-west streets, the one that passes the inner Canopic gate
    def off(seg, q):
        (ax, ay), (bx, by) = seg; return abs((by - ay) * q[0] - (bx - ax) * q[1] + bx * ay - by * ax) / math.hypot(bx - ax, by - ay)
    ew = [sg for sg in streets if abs(sg[1][1] - sg[0][1]) < abs(sg[1][0] - sg[0][0])]
    canopic = min(ew, key=lambda sg: off(sg, GATES['inner_canopic']))
    av = Image.new('L', (W, H), 0); ImageDraw.Draw(av).line([t(canopic[0]), t(canopic[1])], fill=1, width=1); av = np.array(av, dtype=bool)
    st = Image.new('L', (W, H), 0); sd = ImageDraw.Draw(st)
    for a, b in streets: sd.line([t(a), t(b)], fill=1, width=1)
    st = np.array(st, dtype=bool)
    # rows: ~ sea and lake, # walls, . streets and open ground, B blocks of houses inside the walls
    g = np.full((H, W), '~', dtype='<U1')
    g[land] = '.'
    g[land & inside] = 'B'
    g[land & inside & st] = '.'
    g[canal & ~st] = '~'                                   # where a street crosses the canal: a bridge
    g[land & wall & ~canal] = '#'
    g[land & wall & canal] = '~'
    from collections import deque
    def carve(x, y, want_inside):
        # open a way from (x, y) to the nearest street (inside) or open ground (outside), over land
        seen = {(x, y): None}; q = deque([(x, y)])
        while q:
            cx, cy = q.popleft()
            if g[cy, cx] == '.' and bool(inside[cy, cx]) == want_inside and (cx, cy) != (x, y):
                while (cx, cy) != (x, y):
                    if g[cy, cx] in 'B#': g[cy, cx] = '.'
                    cx, cy = seen[(cx, cy)]
                return
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = cx + dx, cy + dy
                if 0 <= nx < W and 0 <= ny < H and (nx, ny) not in seen and g[ny, nx] != '~' and abs(nx - x) + abs(ny - y) < 20:
                    seen[(nx, ny)] = (cx, cy); q.append((nx, ny))
    for gx, gy in GATES.values():
        x, y = map(int, t((gx, gy)))
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                if 0 <= y + dy < H and 0 <= x + dx < W and g[y + dy, x + dx] == '#': g[y + dy, x + dx] = '.'
        carve(x, y, True); carve(x, y, False)
    # strips of quay and street that touch only at a corner (where the shore or a wall runs slantwise) are joined:
    # the water or the block of houses on one side of the corner becomes ground; a wall is never opened here
    for _ in range(3):
        for y in range(H - 1):
            for x in range(W - 1):
                for (ax, ay, bx, by) in ((x, y, x + 1, y + 1), (x + 1, y, x, y + 1)):
                    if g[ay, ax] != '.' or g[by, bx] != '.': continue
                    c1, c2 = (bx, ay), (ax, by)
                    if g[c1[1], c1[0]] == '.' or g[c2[1], c2[0]] == '.': continue
                    for cx, cy in (c1, c2):
                        if g[cy, cx] in '~B' and not (land[cy, cx] == False and g[cy, cx] == 'B'):
                            g[cy, cx] = '.'; break
    # every piece of street cut off from the rest (a gate whose carved way met a dead end, a quay behind houses) is
    # joined to the largest piece by the shortest way through the blocks of houses (never through water or a wall)
    def pieces():
        seen = np.zeros((H, W), bool); out = []
        for y in range(H):
            for x in range(W):
                if g[y, x] != '.' or seen[y, x]: continue
                q = deque([(x, y)]); seen[y, x] = True; c = []
                while q:
                    cx, cy = q.popleft(); c.append((cx, cy))
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nx, ny = cx + dx, cy + dy
                        if 0 <= nx < W and 0 <= ny < H and not seen[ny, nx] and g[ny, nx] == '.': seen[ny, nx] = True; q.append((nx, ny))
                out.append(c)
        return sorted(out, key=len, reverse=True)
    for _ in range(40):
        ps = pieces(); main = set(ps[0]); joined = False
        for c in ps[1:]:
            if len(c) < 3: continue
            prev = {t: None for t in c}; q = deque(c); hit = None
            while q and hit is None:
                cx, cy = q.popleft()
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    n = (cx + dx, cy + dy)
                    if not (0 <= n[0] < W and 0 <= n[1] < H) or n in prev: continue
                    if n in main: hit = (cx, cy); break
                    if g[n[1], n[0]] == 'B': prev[n] = (cx, cy); q.append(n)
            if hit is None: continue
            cur = hit
            while cur is not None and g[cur[1], cur[0]] == 'B': g[cur[1], cur[0]] = '.'; cur = prev[cur]
            joined = True; break
        if not joined: break
    rows = [''.join(r) for r in g]
    places = {k: [int(v) for v in t(p)] for k, p in PLACES.items()}
    gates = {k: [int(v) for v in t(p)] for k, p in GATES.items()}
    avenue = [[int(x), int(y)] for y, x in zip(*np.nonzero(av)) if g[y, x] == '.']
    avenue.sort()
    json.dump({'w': W, 'h': H, 'tile_m': TILE_M, 'rows': rows, 'streets': len(streets), 'places': places, 'gates': gates, 'avenue': avenue}, open(os.path.join(HERE, 'polis.json'), 'w'), indent=0)
    col = {'~': (60, 110, 150), '.': (225, 210, 170), 'B': (170, 120, 90), '#': (60, 40, 30)}
    img = Image.new('RGB', (W, H)); img.putdata([col[ch] for r in rows for ch in r])
    img = img.resize((W * 6, H * 6), Image.NEAREST); dd = ImageDraw.Draw(img)
    for k, (x, y) in places.items(): dd.rectangle([x * 6, y * 6, x * 6 + 5, y * 6 + 5], fill=(230, 30, 30)); dd.text((x * 6 + 7, y * 6 - 4), k, fill=(255, 255, 255))
    img.save(os.path.join(HERE, 'polis_check.png'))
    print(W, H, 'streets', len(streets))
