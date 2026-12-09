# Extract the plan of the Isis temple at Philae from Description de l'Egypte, Ant. I, pl. 3 (plate image 1267834, NYPL)
# into blocks in metres, in the game's frame: x to the east (right of a viewer facing the first pylon), z toward the
# viewer, origin at the middle of the front face of the first pylon.
from PIL import Image
import numpy as np, json, math
from scipy import ndimage as ndi
PXM = 21.7                                   # pixels of the plan crop per metre (second pylon 31.5 m; records 32 m)
m = np.asarray(Image.open('plan_mask.png')) > 0
lab, n = ndi.label(m)
ROLE = {
  'pylon1': [17, 57, 79, 114], 'pylon2W': [19, 40], 'pylon2E': [74],
  'mammisi': [24, 42, 39], 'screen': [27, 64], 'eastrooms': [115, 111, 123],
  'temple': [31, 38, 53, 72, 54],
}
cols = json.load(open('cols.json'))
COLROLE = {'hall': [44, 45, 46, 65, 66, 76, 75, 82, 81, 80],
           'eastcol': [109, 108, 107, 106, 105, 104, 103, 102, 101, 100],
           'mammisi': [26, 23, 22, 20, 18, 16, 15, 13, 25, 30, 34, 43, 37, 36, 55, 51, 63, 56, 50, 47]}
def pts(ids):
    ys, xs = np.nonzero(np.isin(lab, ids)); return np.stack([xs, ys], 1).astype(float)
P1 = pts(ROLE['pylon1']); c = P1.mean(0)
U_, S_, Vt = np.linalg.svd(P1 - c, full_matrices=False); a = Vt[0]
if a[1] < 0: a = -a                           # along the pylon, toward the east (down in the plan)
nrm = np.array([a[1], -a[0]])                 # perpendicular
if nrm[0] < 0: nrm = -nrm                     # into the temple (right in the plan)
pa, pn = (P1 - c) @ a, (P1 - c) @ nrm
front = np.percentile(pn, 0.5); amid = (pa.min() + pa.max()) / 2
O = c + a * amid + nrm * front
def to_game(p):                               # plan px -> game metres
    d = np.asarray(p, float) - O; return [float(d @ a / PXM), float(-(d @ nrm) / PXM)]
print('pylon1 length m', (pa.max() - pa.min()) / PXM, 'depth', (pn.max() - front) / PXM, 'axis deg', math.degrees(math.atan2(a[1], a[0])))
out = {'pylon1': {'length': (pa.max() - pa.min()) / PXM, 'depth': float(np.percentile(pn, 99.5) - front) / PXM}}
# dominant angle of a component from its boundary gradient
def dom_angle(ids):
    mm = np.isin(lab, ids).astype(float); gy, gx = np.gradient(ndi.gaussian_filter(mm, 1.5))
    mag = np.hypot(gx, gy); sel = mag > .05; ang = np.arctan2(gy[sel], gx[sel]) % (np.pi / 2)
    h, e = np.histogram(ang, bins=180, range=(0, np.pi / 2), weights=mag[sel]); k = np.argmax(h); th = (e[k] + e[k + 1]) / 2
    return th if th < np.pi / 4 else th - np.pi / 2
def smooth_pts(ids):
    mm = np.isin(lab, ids); mm = ndi.binary_closing(mm, iterations=3); mm = ndi.binary_opening(mm, iterations=2)
    ys, xs = np.nonzero(mm); return np.stack([xs, ys], 1).astype(float)
def obb(ids, th=None):
    th = dom_angle(ids) if th is None else th; P = pts(ids); ca, sa = math.cos(th), math.sin(th)
    R = np.array([[ca, sa], [-sa, ca]]); Q = P @ R.T; lo, hi = np.percentile(Q, .3, 0), np.percentile(Q, 99.7, 0)
    return [to_game(np.array(c) @ R) for c in [(lo[0], lo[1]), (hi[0], lo[1]), (hi[0], hi[1]), (lo[0], hi[1])]], th
def rects(ids, cell=0.5):
    th = dom_angle(ids); P = smooth_pts(ids); ca, sa = math.cos(th), math.sin(th)
    R = np.array([[ca, sa], [-sa, ca]]); Q = P @ R.T            # rotate so walls are axis-aligned
    q0 = Q.min(0); cs = cell * PXM; gi = ((Q - q0) / cs).astype(int)
    G = np.zeros(gi.max(0)[::-1] + 1, int); np.add.at(G, (gi[:, 1], gi[:, 0]), 1)
    occ = G > (cs * cs * .45); used = np.zeros_like(occ); out = []
    H, W = occ.shape
    for y in range(H):
        for x in range(W):
            if not occ[y, x] or used[y, x]: continue
            w = 1
            while x + w < W and occ[y, x + w] and not used[y, x + w]: w += 1
            h = 1
            while y + h < H and occ[y + h, x:x + w].all() and not used[y + h, x:x + w].any(): h += 1
            used[y:y + h, x:x + w] = True
            corners = [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]
            pc = [np.array([cx * cs, cy * cs]) + q0 for cx, cy in corners]
            pc = [p @ R for p in pc]                               # back to plan px
            out.append([to_game(p) for p in pc])
    return out
for role in ['mammisi', 'screen', 'eastrooms', 'temple']:
    out[role] = rects(ROLE[role]); print(role, len(out[role]))
out['columns'] = {r: [dict(p=to_game((c['x'], c['y'])), d=c['d'] / PXM) for c in cols if c['id'] in ids] for r, ids in COLROLE.items()}
for r, v in out['columns'].items(): print(r, len(v), 'diam', round(np.mean([c['d'] for c in v]), 2))
th_rear = dom_angle(ROLE['temple'])
out['pylon2'] = {'W': obb(ROLE['pylon2W'], th_rear)[0], 'E': obb(ROLE['pylon2E'], th_rear)[0]}
out['templeOBB'] = obb(ROLE['temple'], th_rear)[0]
out['mammisiOBB'] = obb(ROLE['mammisi'])[0]
mc = [c for c in cols if c['id'] in COLROLE['mammisi']]
ids_all = ROLE['mammisi'] + COLROLE['mammisi']
out['peristyleOBB'] = obb(ids_all, dom_angle(ROLE['mammisi']))[0]
out['eastcolOBB'] = obb(COLROLE['eastcol'] + [115], dom_angle(ROLE['eastrooms']))[0]
out['eastroomsOBB'] = obb(ROLE['eastrooms'], dom_angle(ROLE['eastrooms']))[0]
# hall columns: first line (court) and second line give where the roof begins; rear wall of the hall
hc = sorted([to_game((c['x'], c['y'])) for c in cols if c['id'] in COLROLE['hall']], key=lambda p: -p[1])
out['hallRearPlan'] = to_game((1745, 700)); out['th_rear'] = th_rear
out['frame'] = dict(O=O.tolist(), a=a.tolist(), n=nrm.tolist(), pxm=PXM)
json.dump(out, open('philae-plan.json', 'w'), indent=0)
