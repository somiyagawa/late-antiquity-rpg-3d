#!/usr/bin/env python3
"""Ancient colour, and three distant views taken over from the other edition of the game.

1. polychromy.js: the reliefs of the Egyptian monuments are drawn with their paint, the cavetto cornices carry their
   coloured leaves (hook in the cornice builder ks, default paint in mountMhReliefs).
2. landmarks-egypt5.js: the two obelisks of the Caesareum and the Serapeum on the hill of Rhakotis seen from
   Alexandria, the rock tombs of Qubbet el-Hawa seen from Elephantine.

  python3 tools/patches/patch_polychromy.py mihr-rpg-3d.html out.html

Works on bytes, can be run again on its own output, and stops if a marker is not found exactly once.
Run after patch_real_reliefs.py, patch_landmarks2/3/4.py and patch_interior_reliefs.py; patch_real_reliefs.py puts the
relief painter back, so this script has to be run again after it. Then: python3 scripts/build_release.py build out.html
"""
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
load = lambda n: open(os.path.join(here, n), 'rb').read().rstrip(b'\n')

def block(start, end, anchor, body, sep=b'\n'):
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

anchor = b'// True-scale landmarks of the world cities, placed beyond the edge'
block(b'// Ancient colour on the Egyptian monuments (2026-12-06).', b'// end of the ancient colour', anchor, load('polychromy.js'))
block(b'// Egyptian landmarks, fifth batch (2026-12-06):', b'// end of the fifth batch of landmarks', anchor, load('landmarks-egypt5.js'))
block(b'/*mh-landmarks5*/', b'/*mh-landmarks5-end*/', b'e==="w_ephesus"&&(', load('landmarks-egypt5-register.js'), b'')
steps = [
  (b'mhPaintRelief(r.kind, r.opt.seed || 1, W, H, {...r.opt, zone: zone.id})', b'mhPaintRelief(r.kind, r.opt.seed || 1, W, H, {...mhAncientColour(r, zone), zone: zone.id})'),
  (b'function ks(i,e,t,n,s,r,a){i.frustum(', b'function ks(i,e,t,n,s,r,a){mhCavettoPaint(i,e,t,n,s,r);i.frustum('),
]
for old, new in steps:
    if new in d: print('already applied:', old[:44]); continue
    assert d.count(old) == 1, (old[:60], d.count(old))
    d = d.replace(old, new)
open(dst, 'wb').write(d)
print('written', dst, len(d))
