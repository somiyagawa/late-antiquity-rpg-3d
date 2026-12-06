#!/usr/bin/env python3
"""Egyptian landmarks, third batch: the Colossi of Memnon with the Theban mountain, Deir el-Bahari,
Medinet Habu and the Ramesseum; the temple of Hibis; the tomb of Petosiris; the rock tombs of Asyut;
the portico of Hermopolis to Denon's measurements; the sea round the distant Pharos.

  python3 tools/patches/patch_landmarks3.py mihr-rpg-3d.html out.html

Works on bytes, can be run again on its own output, and stops if a marker is not found exactly once.
Run after patch_real_reliefs.py (scenes "sematawy" and "inscription") and patch_landmarks2.py.
Then: python3 scripts/build_release.py build out.html
"""
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
load = lambda n: open(os.path.join(here, n), 'rb').read().rstrip(b'\n')

def block(start, end, anchor, body, sep=b'\n'):
    """Put body (which begins with start and ends with end) just before anchor, replacing an earlier copy."""
    global d
    assert body.startswith(start) and body.endswith(end), 'block markers'
    assert d.count(anchor) == 1, (anchor[:60], d.count(anchor))
    if start in d:
        assert d.count(start) == 1 and d.count(end) == 1, 'old block'
        a, b = d.index(start), d.index(end) + len(end)
        while sep and d[b:b + len(sep)] == sep: b += len(sep)
        d = d[:a] + d[b:]
    k = d.index(anchor)
    d = d[:k] + body + sep + d[k:]

fns = load('landmarks-egypt3.js') + b'\n// end of the third batch of landmarks'
block(b'// Egyptian landmarks, third batch (2026-12-06).', b'// end of the third batch of landmarks',
      b'// True-scale landmarks of the world cities, placed beyond the edge', fns)
block(b'/*mh-landmarks3*/', b'/*mh-landmarks3-end*/', b'e==="w_ephesus"&&(', load('landmarks-egypt3-register.js'), b'')

steps = [
  # Hermopolis: the portico to Denon's measurements (it stood until the 1820s), with closed-bud capitals
  (b"""  for (let r = 0; r < 2; r++) for (let k = 0; k < 6; k++) {                    // the portico: 2 x 6 columns
    const cx = x - l(22) + k * l(8.8), cz = tz - l(4) - r * l(8);
    i.cylinder(cx, t, cz, l(1.6), l(1.4), l(14), 16, lime, 0, U.ashlar); i.cylinder(cx, t + l(14), cz, l(1.4), l(2.4), l(2.2), 14, Ee('#d9c49a'), 0, U.ashlar);
  }
  i.box(x, t + l(16.2), tz - l(8), l(50), l(14), l(2.2), lime, U.ashlar, lime2);""",
   b"""  { // the portico: 2 x 6 columns (Denon: diameter 2.69 m, intervals the same, the middle one 3.66 m, front 36.6 m, height 18.3 m)
    const P = MH_LANDMARK_DIMS3.hermopolis, step = P.d * 2, offs = [-2, -1, 0].map(k => -(P.mid + P.d) / 2 + k * step), colH = 14.9;
    for (let r = 0; r < 2; r++) for (const o of [...offs, ...offs.map(v => -v)]) ra(i, x + l(o), t, tz - l(4) - r * l(step), l(P.d / 2), l(colH), lime, Ee('#d9c49a'), 'bud');
    i.box(x, t + l(colH), tz - l(4) - l(step / 2), l(P.front), l(step + P.d + .6), l(P.H - colH - 1.8), lime, U.ashlar, lime2);
    i.under(x, t + l(colH), tz - l(4) - l(step / 2), l(P.front), l(step + P.d + .6), lime2.map(v => v * .8), U.ashlar);
    ks(i, x, t + l(P.H - 1.8), tz - l(4) - l(step / 2), l(P.front), l(step + P.d + .6), lime2);
  }"""),
  # Alexandria: the distant Pharos stood on sand in the inland quarters; give those zones the sea to the north
  (b'{kind:"rect",x:4,z:-150,rx:1.8,rz:136,y:.45})),e==="v15_med_ship"',
   b'{kind:"rect",x:4,z:-150,rx:1.8,rz:136,y:.45}),a.push({kind:"north",z0:-46})),e==="v15_med_ship"'),
]
for old, new in steps:
    if new in d: print('already applied:', old[:50]); continue
    assert d.count(old) == 1, (old[:60], d.count(old))
    d = d.replace(old, new)
open(dst, 'wb').write(d)
print('written', dst, len(d))
