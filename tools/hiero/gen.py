"""Compile the texts (texts.py) and extract the outlines of the signs they use from Noto Sans Egyptian Hieroglyphs.
usage: python3 gen.py [font.woff|font.ttf]   (needs fontTools; writes hiero-data.js next to this file)
A sign is stored as [width, height, silhouette, inner drawing] at 500 units per quadrat. The silhouette is what is
carved: the outline of the sign filled, with real holes (the loop of the ankh, the twists of the wick) left open."""
import json, os, sys, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__))
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.boundsPen import BoundsPen
import mdc, texts
FONT = sys.argv[1] if len(sys.argv) > 1 else 'node_modules/@fontsource/noto-sans-egyptian-hieroglyphs/files/noto-sans-egyptian-hieroglyphs-egyptian-hieroglyphs-400-normal.woff'
bad = []
_f = TTFont(FONT); _cm = _f.getBestCmap(); _gs = _f.getGlyphSet()
def dims(code):
    bp = BoundsPen(_gs); _gs[_cm[ord(mdc.uni(code))]].draw(bp); x0, y0, x1, y1 = bp.bounds
    return (x1 - x0) / 1000, (y1 - y0) / 1000
def tidy(tree):
    """Group loose signs into quadrats as a draughtsman would: tall narrow neighbours side by side, flat ones stacked."""
    out = []; i = 0
    leaf = lambda g: isinstance(g, str) and g not in '<>'
    while i < len(tree):
        g = tree[i]
        if leaf(g):
            w, h = dims(g.rstrip('!'))
            if w <= .5 and h >= .7:   # tall and narrow
                run = [g]; tot = w
                while i + 1 < len(tree) and leaf(tree[i + 1]) and len(run) < 3:
                    w2, h2 = dims(tree[i + 1].rstrip('!'))
                    if w2 <= .5 and h2 >= .7 and tot + w2 + .07 <= 1.02: run.append(tree[i + 1]); tot += w2 + .07; i += 1
                    else: break
                out.append(run[0] if len(run) == 1 else ('h', run)); i += 1; continue
            if h <= .42 and w >= .5:  # flat and wide
                run = [g]; tot = h
                while i + 1 < len(tree) and leaf(tree[i + 1]) and len(run) < 3:
                    w2, h2 = dims(tree[i + 1].rstrip('!'))
                    if h2 <= .42 and w2 >= .5 and tot + h2 + .07 <= 1.0: run.append(tree[i + 1]); tot += h2 + .07; i += 1
                    else: break
                out.append(run[0] if len(run) == 1 else ('v', run)); i += 1; continue
        out.append(g); i += 1
    return out
def comp(s, where):
    try: t = tidy(mdc.parse(s)); return mdc.to_js(t), t
    except Exception as e: bad.append((where, s, str(e))); return [], []
used = set(); out = {'kings': {}, 'ph': {}, 'gods': {}}
for k, v in texts.KINGS.items():
    o = {}
    for f in ('H', 'T', 'E'):
        if f in v: js, tr = (comp(v[f], k + '.' + f) if v[f] else ([], [])); o[f] = js; used |= mdc.signs_of(tr)
    if v.get('queen'): o['q'] = 1
    if v.get('f'): o['f'] = 1
    out['kings'][k] = o
for k, v in texts.PH.items(): js, tr = comp(v, 'ph.' + k); out['ph'][k] = js; used |= mdc.signs_of(tr)
for k, v in texts.GODS.items(): js, tr = comp(v['t'], 'god.' + k); out['gods'][k] = js; used |= mdc.signs_of(tr)
extra = 'S34 S40 R11 V30 N5 I12 S1 S3 S5 H6 Q1 O9 N35 F35 X8 S42 M13 V39 R8 G5 G7 N1 N14 Z1 Z2 Z3 M12 M15 M16 M23 M26 S38 S45 T3 T8 D10 F12 W24 V28 A40 G14 I10 L1 N27 U21 Aa11 O34 D36 D21 G43 G17 M17 X1 Q3 D58 I9 O4 Aa1 F32 S29 N37 N29 V31 W11 V13 D46 G1'.split()
used |= set(extra)
for w, s, e in bad: print('BAD', w, s, e)
f = _f; cmap = _cm; gs = _gs
glyphs = {}
SC = 0.5  # store at 500 units per quadrat
for code in sorted(used):
    ch = mdc.uni(code)
    if ch is None or ord(ch) not in cmap: print('MISSING', code); continue
    g = gs[cmap[ord(ch)]]
    bp = BoundsPen(gs); g.draw(bp)
    x0, y0, x1, y1 = bp.bounds
    rp = DecomposingRecordingPen(gs); g.draw(rp)
    P = lambda p: '%d %d' % (round((p[0] - x0) * SC), round((y1 - p[1]) * SC))
    contours = []; d = []; poly = []
    def qpts(a, c, e, n=6): return [((1-t)**2*a[0]+2*(1-t)*t*c[0]+t*t*e[0], (1-t)**2*a[1]+2*(1-t)*t*c[1]+t*t*e[1]) for t in [k/n for k in range(1, n+1)]]
    cur = None
    for op, args in rp.value:
        if op == 'moveTo': d = ['M' + P(args[0])]; poly = [args[0]]; cur = args[0]
        elif op == 'lineTo': d.append('L' + P(args[0])); poly.append(args[0]); cur = args[0]
        elif op == 'qCurveTo':
            pts = list(args)
            if pts[-1] is None: raise SystemExit('closed quad without on-curve point')
            for i in range(len(pts) - 1):
                c = pts[i]; n = pts[i + 1]
                end = n if i == len(pts) - 2 else ((c[0] + n[0]) / 2, (c[1] + n[1]) / 2)
                d.append('Q' + P(c) + ' ' + P(end)); poly.extend(qpts(cur, c, end)); cur = end
        elif op == 'curveTo': raise SystemExit('cubic')
        elif op in ('closePath', 'endPath'): d.append('Z'); contours.append((''.join(d), poly)); d = []; poly = []
    def inside(pt, pg):
        x, y = pt; r = False
        for i in range(len(pg)):
            (xa, ya), (xb, yb) = pg[i], pg[i - 1]
            if (ya > y) != (yb > y) and x < (xb - xa) * (y - ya) / (yb - ya) + xa: r = not r
        return r
    if 0: print(code, [(len(pg), round(min(p[0] for p in pg)-x0), round(max(p[0] for p in pg)-x0), round(y1-max(p[1] for p in pg)), round(y1-min(p[1] for p in pg)), sum(1 for j,(_,pj) in enumerate(contours) if pj is not pg and inside(pg[0],pj))) for _,pg in contours])
    solid = []; detail = []
    for i, (ds, pg) in enumerate(contours):
        # a point just inside the contour edge is ambiguous; test the vertex against the other contours
        depth = sum(1 for j, (_, pj) in enumerate(contours) if j != i and inside(pg[0], pj))
        hole = i in {'S34': (2,), 'V28': (1, 2, 3)}.get(code, ())
        (solid if depth % 4 in (0, 3) or hole else detail).append(ds)
    glyphs[code] = [round((x1 - x0) * SC), round((y1 - y0) * SC), ''.join(solid), ''.join(detail)]
js = 'const MH_HIERO_GLYPHS = ' + json.dumps(glyphs, separators=(',', ':')) + ';\n'
js += 'const MH_HIERO_TEXTS = ' + json.dumps(out, separators=(',', ':'), ensure_ascii=False) + ';\n'
open(os.path.join(HERE, 'hiero-data.js'), 'w').write(js)
# what the review page (review.html) prints beside each text: the Manuel de Codage, the name and the source
review = {'kings': {k: {f: v[f] for f in ('H', 'T', 'E', 'ja', 'src') if f in v} for k, v in texts.KINGS.items()},
          'ph': dict(texts.PH), 'gods': {k: {'t': v['t'], 'ja': v['ja']} for k, v in texts.GODS.items()}}
open(os.path.join(HERE, 'review-data.js'), 'w', encoding='utf-8').write('const MH_HIERO_REVIEW = ' + json.dumps(review, separators=(',', ':'), ensure_ascii=False) + ';\n')
print(len(glyphs), 'glyphs;', len(js), 'bytes')

