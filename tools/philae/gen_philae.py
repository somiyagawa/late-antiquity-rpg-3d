# usage: python3 gen_philae.py ../patches/philae-temple.js
# Writes the data block MH_PHILAE / MH_PLATES followed by philae-temple.code.js.
# Inputs: philae-plan.json and plan_mask.png (extract.py; the walls of Description de l'Egypte Ant. I pl. 3, NYPL image
# 1267834, traced into a mask at 21.7 px/m), textures3.json
# (textures3.py), and the heights read off the plates (listed in HEIGHTS with their source).
import json, math, sys
import numpy as np
from scipy import ndimage as ndi
from PIL import Image
import os
HERE = os.path.dirname(os.path.abspath(__file__))
plan = json.load(open(f'{HERE}/philae-plan.json'))
tex = json.load(open(f'{HERE}/textures3.json'))
GX = -0.25            # plan x of the middle of the gate of the first pylon (the passage at -1.0 .. +1.5 m)
R = lambda v: round(float(v), 2)
def gx(p): return [R(p[0] - GX), R(p[1])]
def poly(q): return [gx(p) for p in q]
HEIGHTS = dict(
  # Description pl. 6 fig. 7 (60.3 px/m): first pylon 18.07 m to the top of the cornice, gate 9.93 m
  p1H=16.95, p1HC=1.12,
  # pl. 20 (85.8 px/m): birth house 7.1 m to the top, Hathor columns 5.56 m to the top of the abacus
  mH=7.1, mColH=5.56,
  # pl. 6 fig. 6 (60.95 px/m, toises): east gallery 7.42 m, columns 5.02 m; second pylon 13.06 m
  gH=7.42, gColH=5.02, p2H=11.9, p2HC=1.16,
  # pl. 3 section: hall 9.3 m, inner rooms 7.1 m, hall columns about 7.2 m
  hallH=9.3, innerH=7.1, hColH=7.2,
)
# ---- first pylon: wings from the elevation (gate frame), depth from the plan ----
pylon1 = dict(H=HEIGHTS['p1H'], HC=HEIGHTS['p1HC'], batter=1.5, depth=8.26,
  west=dict(bottom=[-19.40, -1.93], top=[-17.82, -3.04], plate='p1west', cornice='p1westcor'),
  east=dict(bottom=[1.88, 19.98], top=[3.32, 18.63], plate='p1east', plateY0=1.83, cornice='p1eastcor'),
  gate=dict(w=6.02, h=8.31, ch=1.62, cf=.73, front=.3, back=.3, door=[-1.29, 1.31, 6.79]))
# the doorway in the west wing where Lepsius draws it (textures3.py prints these from Bl. 52 a)
pylon1['sideDoor'] = dict(body=[-11.72, -7.89], h=5.65, ch=1.37, cor=[-12.20, -7.36], cf=.45, front=.15, door=[-10.78, -9.17, 4.44])
# ---- birth house ----
mam = dict(h=HEIGHTS['mH'] - .45, colH=HEIGHTS['mColH'])
mam['walls'] = [poly(q) for q in plan['mammisi'] + plan['screen']]
cols = [[*gx(c['p']), R(c['d'])] for c in plan['columns']['mammisi']]
# the east row (court side) after pl. 20 fig. 4: seven columns 7.83 .. 22.10 m from the south end (of 25.5 m)
pe = plan['peristyleOBB']; SE, NE = np.array(pe[3]), np.array(pe[2]); L = np.linalg.norm(NE - SE); u = (NE - SE) / L
inward = np.array([-u[1], u[0]]);  inward = inward if inward @ (np.array(pe[0]) - SE) > 0 else -inward
cols = [c for c in cols if not (c[0] > -6.0 + -GX and -31.5 < c[1] < -14)]      # drop the partial east detections
for d in [7.83, 10.10, 12.56, 14.95, 17.35, 19.74, 22.10]:
    p = SE + u * d * L / 25.5 + inward * .6; cols.append([*gx(p), 1.1])
mam['columns'] = cols
mam['roof'] = poly(pe)
mam['h'] = HEIGHTS['mH']
mam['wallH'] = HEIGHTS['mH'] - .45
# ---- east gallery ----
mask = np.asarray(Image.open(f'{HERE}/plan_mask.png')) > 0
fr = plan['frame']; O = np.array(fr['O']); av = np.array(fr['a']); nv = np.array(fr['n']); PXM = fr['pxm']
gal = dict(h=HEIGHTS['gH'], colH=HEIGHTS['gColH'])
gal['walls'] = [poly(q) for q in plan['eastrooms']]
gal['columns'] = [[*gx(c['p']), R(c['d'])] for c in plan['columns']['eastcol']]
# portico roof: from just outside the column line to the long west wall of the rooms
ec = np.array([c['p'] for c in plan['columns']['eastcol']]); ec = ec[np.argsort(ec[:, 1])]
a0, a1 = ec[0], ec[-1]; dirv = (a1 - a0) / np.linalg.norm(a1 - a0); out = np.array([-dirv[1], dirv[0]])
out = out if out[0] < 0 else -out                     # toward the court (west)
ext = dirv * 1.2
gal['roof'] = poly([a0 - ext + out * .8, a1 + ext + out * .8, a1 + ext - out * 3.6, a0 - ext - out * 3.6])
# room roofs: the rooms' footprint (walls closed over the doorways, holes filled), cut into rectangles
def to_game_px(p): d = np.asarray(p, float) - O; return [float(d @ av / PXM), float(-(d @ nv) / PXM)]
lab, n = ndi.label(mask)
def comp_roofs(ids, close_m=3.2):
    mm = np.isin(lab, ids); r = int(close_m * PXM / 2)
    st = np.zeros((2 * r + 1, 2 * r + 1), bool); yy, xx = np.ogrid[-r:r + 1, -r:r + 1]; st[xx * xx + yy * yy <= r * r] = True
    filled = ndi.binary_fill_holes(ndi.binary_closing(mm, structure=st)); hole = filled & ~ndi.binary_opening(mm, iterations=1)
    return filled
# rectangles of the filled footprint (in the plan's own axes, which are the rooms' axes)
def rects_of(mm, cell=0.6):
    cs = cell * PXM; ys, xs = np.nonzero(mm); x0, y0 = xs.min(), ys.min()
    G = np.zeros((int((ys.max() - y0) / cs) + 2, int((xs.max() - x0) / cs) + 2), int)
    np.add.at(G, (((ys - y0) / cs).astype(int), ((xs - x0) / cs).astype(int)), 1)
    occ = G > cs * cs * .5; used = np.zeros_like(occ); res = []; H, W = occ.shape
    for y in range(H):
        for x in range(W):
            if not occ[y, x] or used[y, x]: continue
            w = 1
            while x + w < W and occ[y, x + w] and not used[y, x + w]: w += 1
            h = 1
            while y + h < H and occ[y + h, x:x + w].all() and not used[y + h, x:x + w].any(): h += 1
            used[y:y + h, x:x + w] = True
            res.append([gx(to_game_px((x0 + cx * cs, y0 + cy * cs))) for cx, cy in [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]])
    return res
gal['roofs'] = rects_of(comp_roofs([115, 111, 123]))
# ---- second pylon: towers from the plan, battered 1 m on the outer side, front and back; the gate between ----
W2 = [np.array(p) for p in plan['pylon2']['W']]        # A front-west, B back-west, C back-east, D front-east
A_, B_, C_, D_ = W2
a2 = (C_ - B_) / np.linalg.norm(C_ - B_); d2 = (A_ - B_) / np.linalg.norm(A_ - B_)   # east; toward the court
E_NW, E_NE = np.array(plan['pylon2']['E'][1]), np.array(plan['pylon2']['E'][2])
depth = np.linalg.norm(A_ - B_)
E_SW, E_SE = E_NW + d2 * depth, E_NE + d2 * depth       # the east tower without the building in front of it
def tower(fw, fe, be, bw, inner):                        # front-west, front-east, back-east, back-west; inner side 'e' or 'w'
    b = 1.0
    top = [fw + d2 * -b + (a2 * b if inner == 'e' else 0), fe + d2 * -b - (a2 * b if inner == 'w' else 0),
           be + d2 * b - (a2 * b if inner == 'w' else 0), bw + d2 * b + (a2 * b if inner == 'e' else 0)]
    return dict(bottom=poly([fw, fe, be, bw]), top=poly(top))
p2 = dict(H=HEIGHTS['p2H'], HC=HEIGHTS['p2HC'], gateH=7.2)
p2['west'] = tower(A_, D_, C_, B_, 'e'); p2['east'] = tower(E_SW, E_SE, E_NE, E_NW, 'w')
gw0 = D_ - a2 * .6; gw1 = E_SW + a2 * .6; gw1 = gw0 + a2 * ((gw1 - gw0) @ a2)
p2['gate'] = poly([gw0 + d2 * .4, gw1 + d2 * .4, gw1 - d2 * (depth + .4), gw0 - d2 * (depth + .4)])
mid = (gw0 + gw1) / 2; dw = 1.0
def door_quad(z_off, ref_off):
    c = mid + d2 * z_off; L_, R_ = c - a2 * dw, c + a2 * dw; ref = c - d2 * ref_off
    return [[*gx(L_)[:1], 0, gx(L_)[1]], [*gx(R_)[:1], 0, gx(R_)[1]], [*gx(R_)[:1], 5.2, gx(R_)[1]], [*gx(L_)[:1], 5.2, gx(L_)[1]], [gx(ref)[0], 2.6, gx(ref)[1]]]
p2['doors'] = [door_quad(.42, 1), door_quad(-(depth + .42), -1)]
s0 = E_SW + a2 * 6.1; s1 = E_SE
p2['annex'] = poly([s0 + d2 * 2.4, s1 + d2 * 2.4, s1, s0])
# ---- hall and inner rooms (temple frame: origin at the south-west corner, u east, w north along the axis) ----
tO = np.array(plan['templeOBB']); SWt = tO[0]; uax = (tO[3] - tO[0]) / np.linalg.norm(tO[3] - tO[0]); wax = (tO[1] - tO[0]) / np.linalg.norm(tO[1] - tO[0])
Wt, Lt = np.linalg.norm(tO[3] - tO[0]), np.linalg.norm(tO[1] - tO[0])
wr = (np.array(plan['hallRearPlan']) - SWt) @ wax
hall, inner = [], []
for q in plan['temple']:
    c = np.mean(np.array(q), 0); (hall if (c - SWt) @ wax < wr else inner).append(poly(q))
hc = np.array([c['p'] for c in plan['columns']['hall']]); hu = (hc - SWt) @ uax; hw = (hc - SWt) @ wax
T = lambda uu, ww: SWt + uax * uu + wax * ww
tem = dict(hallH=HEIGHTS['hallH'], innerH=HEIGHTS['innerH'], colH=HEIGHTS['hColH'], hallWalls=hall, innerWalls=inner)
tem['columns'] = [[*gx(p), 1.53] for p in hc]
rows = {}
for p, uu, ww in zip(hc, hu, hw): rows.setdefault(round(ww / 3.4), []).append((uu, p))
arch = []
for k in sorted(rows):                                   # architraves across each row of the roofed part
    if k == 0: continue
    r = sorted(rows[k], key=lambda t: t[0]); arch.append([gx(r[0][1]), gx(r[-1][1])])
lines = {}                                               # and along the axis for each line of columns
for p, uu, ww in zip(hc, hu, hw): lines.setdefault(round(uu / 3.2), []).append((ww, p))
for k, v in lines.items():
    v = sorted(v, key=lambda t: t[0])
    for (w0, q0), (w1, q1) in zip(v, v[1:]): arch.append([gx(q0), gx(q1)])
tem['architraves'] = arch
wroof = 1.7
tem['hallRoof'] = poly([T(.3, wroof), T(Wt - .3, wroof), T(Wt - .3, wr), T(.3, wr)])
tem['innerRoof'] = poly([T(.3, wr), T(Wt - .3, wr), T(Wt - .3, Lt - .3), T(.3, Lt - .3)])
data = dict(pylon1=pylon1, mammisi=mam, gallery=gal, pylon2=p2, temple=tem,
  sources=dict(
    plan="Description de l'Egypte, Antiquites I, pl. 3 (plan; scaled by the second pylon, 31.5 m)",
    heights="Description de l'Egypte, Antiquites I, pl. 6 fig. 6-7, pl. 20, pl. 3 (section)",
    p1west="Lepsius, Denkmaeler IV, Bl. 52 a (PM VI 214-15 (75)-(76): outer face, west wing)",
    p1east="Lepsius, Denkmaeler IV, Bl. 51 b (PM VI 215 (77)-(81): outer face, east wing; Lepsius leaves out the base)",
    p1gate="Description de l'Egypte, Antiquites I, pl. 6 fig. 7 (gate of Nectanebo I; PM VI 216)",
    p1door="Lepsius, Denkmaeler IV, Bl. 52 a (doorway of Ptolemy VI in the west wing)"))
plates = {k: tex[k] for k in ['p1west', 'p1westcor', 'p1east', 'p1eastcor', 'p1gate', 'p1gatecor', 'p1door', 'p1doorcor']}
code = open(f'{HERE}/philae-temple.code.js').read()
js = ('// ---- Philae: data (generated by tools/philae/gen_philae.py; do not edit by hand) ----\n'
      'const MH_PHILAE = ' + json.dumps(data, separators=(',', ':'), ensure_ascii=True) + ';\n'
      'const MH_PLATES = {' + ','.join(f'{k}:"{v}"' for k, v in plates.items()) + '};\n' + code)
open(sys.argv[1], 'w').write(js)
print('written', sys.argv[1], len(js), 'hall walls', len(hall), 'inner walls', len(inner), 'arch', len(arch), 'gal roofs', len(gal['roofs']))
