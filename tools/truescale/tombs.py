"""Royal tombs KV 6 (Rameses IX) and KV 2 (Rameses IV) laid out at true scale, 1 tile = 1.85 m.

Source: the lengths and widths of each part as published by the Theban Mapping Project
(https://cairo.arce.org/tombs/kv-06-rameses-ix?page=2, https://cairo.arce.org/tombs/kv-02-rameses-iv?page=4).
The parts follow one another on the axis as listed; the axis runs from the entrance (left of the map, x = 1) to the
back (right). A tile is floor when at least 40 % of it lies inside a part (so that chambers wider than the corridors show as such). The places of the side chambers along their
corridors are not given in the table and are estimated (marked 'est' below). Floor heights are not to scale.
Run: python3 tombs.py -> tombs.json (rows, heights and the positions used for records)
"""
import json, math
T = 1.85
def layout(parts, side, H=12, extra=1):
    """parts: [(name, length, width)] along the axis; side: [(name, at_m, side(-1 left/+1 right/0 ahead), gate_len, gate_w, ch_len, ch_w)]"""
    x = 0.0; rects = []; pos = {}
    for name, L, Wd in parts:
        rects.append((name, x, x + L, -Wd / 2, Wd / 2)); pos[name] = (x, x + L, Wd); x += L
    total = x
    for name, at, sd, gl, gw, cl, cw in side:
        if sd == 0:   # straight ahead, beyond the end of the axis
            rects.append(('g' + name, at, at + gl, -gw / 2, gw / 2)); rects.append((name, at + gl, at + gl + cl, -cw / 2, cw / 2)); pos[name] = (at + gl, at + gl + cl, cw)
            total = max(total, at + gl + cl)
        else:
            y0 = pos['K' if name.startswith('K') else 'B'][2] / 2
            a, b = (y0, y0 + gl) if sd > 0 else (-y0 - gl, -y0)
            rects.append(('g' + name, at - gw / 2, at + gw / 2, a, b))
            c, d = (y0 + gl, y0 + gl + cl) if sd > 0 else (-y0 - gl - cl, -y0 - gl)
            rects.append((name, at - cw / 2, at + cw / 2, c, d)); pos[name] = (at - cw / 2, at + cw / 2, cw)
    W = int(math.ceil(total / T)) + extra + 2
    rows = []
    for j in range(H):
        r = ''
        for i in range(W):
            x0, x1 = (i - 1) * T, i * T; y0, y1 = (j - H / 2) * T, (j - H / 2 + 1) * T
            cov = 0
            for _, a, b, c, d in rects:
                cov += max(0, min(x1, b) - max(x0, a)) * max(0, min(y1, d) - max(y0, c))
            r += '.' if cov >= .4 * T * T else '#'
        rows.append(r)
    return rows, pos, total
def tile(m): return int(m // T) + 1
def hollow(rows):
    """Rock that does not touch the tomb is left out of the map ('M'), so that only a wall one tile thick is drawn."""
    H, W = len(rows), len(rows[0]); out = [list(r) for r in rows]
    for j in range(H):
        for i in range(W):
            if rows[j][i] != '#': continue
            near = any(0 <= j + dj < H and 0 <= i + di < W and rows[j + dj][i + di] not in '#M' for dj in (-1, 0, 1) for di in (-1, 0, 1))
            if not near: out[j][i] = 'M'
    return [''.join(r) for r in out]
out = {}
# ------------------------------------------------------------------ KV 6, Rameses IX
kv6 = [('A', 16.13, 3.76), ('gB', .59, 2.78), ('B', 15.33, 3.22), ('gC', .57, 2.76), ('C', 9.95, 3.22), ('gD', .6, 2.77),
       ('D', 11.52, 3.2), ('gE', .59, 2.77), ('E', 4.91, 5.25), ('gF', 2.05, 2.78), ('F', 8.51, 8.55), ('Fd', 2.5, 3.25),
       ('gJ', 1.14, 2.82), ('J', 6.83, 5.34)]
# side chambers of corridor B: Ba, Bb on the left (north-east), Bc, Bd on the right; places along B estimated (est)
b0 = 16.13 + .59
kv6s = [('Ba', b0 + 4.5, -1, 1.27, .85, 2.59, 2.61), ('Bb', b0 + 10.5, -1, 1.26, 2.0, 2.61, 2.6),
        ('Bc', b0 + 4.5, 1, 1.25, .82, 2.62, 2.62), ('Bd', b0 + 10.5, 1, 1.28, .85, 2.42, 2.64)]
rows, pos, total = layout(kv6, kv6s)
rows = [list(r) for r in rows]
for j in range(len(rows)): rows[j][0] = 'M'
rows[5][0] = rows[6][0] = '<'
# the four pillars of chamber F, on either side of the central descent (rows 4 and 7)
f0, f1, _ = pos['F']
for xm in (f0 + 2.1, f1 - 2.1):
    for j in (4, 7): rows[j][tile(xm)] = 'P'
# the two-tiered pit in the floor of J (its size is not given; two tiles on the axis)
j0, j1, _ = pos['J']; jc = tile((j0 + j1) / 2)
rows[5][jc] = rows[6][jc] = 'L'
rows = hollow([''.join(r) for r in rows])
def heights(rows, prof):
    H, W = len(rows), len(rows[0]); h = [[0.0] * W for _ in range(H)]
    for i in range(W):
        v = round(prof((i - .5) * T), 3)
        for j in range(H): h[j][i] = v
    return h
def prof6(m):   # descent (not to scale): the entry ramp, the three corridors, the central descent of F
    if m < 16.13: return -0.45 * m / 16.13
    if m < 32.05: return -0.45 - 0.35 * (m - 16.13) / 15.92
    if m < 54.69: return -0.8 - 0.6 * (m - 32.05) / 22.64
    if m < pos['F'][0]: return -1.4
    if m < pos['gJ'][0]: return -1.4 - 0.5 * (m - pos['F'][0]) / (pos['gJ'][0] - pos['F'][0])
    return -1.9 - (0.15 if m > pos['J'][0] else 0)
h6 = heights(rows, prof6)
for j in (3, 4, 7, 8):      # the aisles of F stay on the level of chamber E
    for i in range(tile(pos['F'][0]), tile(pos['F'][1]) + 1): h6[j][i] = -1.4
out['kv6'] = {'rows': rows, 'heights': h6, 'pos': {k: [tile(a), tile(b)] for k, (a, b, w) in pos.items()}, 'length_m': round(total, 2)}
# ------------------------------------------------------------------ KV 2, Rameses IV
kv2 = [('A', 14.01, 3.66), ('gB', .77, 2.78), ('B', 15.17, 3.16), ('gC', 1.05, 2.72), ('C', 12.66, 3.15), ('gD', 1.06, 2.77),
       ('D', 12.17, 3.12), ('gE', 1.08, 2.76), ('E', 3.66, 4.2), ('gJ', 1.08, 2.76), ('J', 7.3, 8.33), ('gK', .68, 2.08),
       ('K', 6.96, 2.58)]
k0 = sum(p[1] for p in kv2[:-1]); kend = k0 + 6.96
kv2s = [('Ka', k0 + 3.5, -1, .39, 1.3, 3.66, 1.6), ('Kc', k0 + 3.5, 1, .51, 1.24, 2.35, 2.25), ('Kb', kend, 0, .39, 1.3, 3.72, 1.54)]
rows, pos2, total2 = layout(kv2, kv2s)
rows = [list(r) for r in rows]
for j in range(len(rows)): rows[j][0] = 'M'
rows[5][0] = rows[6][0] = '<'
# the red granite sarcophagus in J (3.5 x 2.07 m) on the axis
j0, j1, _ = pos2['J']; jc = (j0 + j1) / 2
for i in (tile(jc - .9), tile(jc + .9)):
    rows[5][i] = rows[6][i] = 'L'
rows = hollow([''.join(r) for r in rows])
def prof2(m):
    if m < 14.01: return -0.4 * m / 14.01
    if m < 44.72: return -0.4 - 0.5 * (m - 14.01) / 30.71
    if m < 44.72 + 6: return -0.9
    if m < pos2['J'][0]: return -0.9 - 0.5 * (m - 50.72) / (pos2['J'][0] - 50.72)   # ramp in the rear half of D, gate E, E
    return -1.4
h2 = heights(rows, prof2)
out['kv2'] = {'rows': rows, 'heights': h2, 'pos': {k: [tile(a), tile(b)] for k, (a, b, w) in pos2.items()}, 'length_m': round(total2, 2),
              'sarcophagus': [round(jc / T + 1, 3), 6.0]}
for k in ('kv6', 'kv2'):
    print(k, out[k]['length_m'], 'm', len(out[k]['rows'][0]), 'x', len(out[k]['rows']))
    for r in out[k]['rows']: print('   ', r)
    print('   ', out[k]['pos'])
json.dump(out, open('tombs.json', 'w'))
