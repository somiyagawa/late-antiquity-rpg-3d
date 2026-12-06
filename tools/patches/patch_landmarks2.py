#!/usr/bin/env python3
"""World-city landmarks, second batch: Hatra, Jebel Barkal, Pergamon, Ankyra, Damascus, Cyrene,
Lepcis Magna, Apamea, Bostra, and the roof of the Serapeum temple.

  python3 tools/patches/patch_landmarks2.py mihr-rpg-3d.html out.html

Works on bytes (the file is too large to decode), can be run again on its own output, and stops
if a marker is not found exactly once. Run after patch_real_reliefs.py: the Ankyra temple uses the
"inscription" scene of relief-painter-v2.js. Then: python3 scripts/build_release.py build out.html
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

fns = load('landmarks-world2.js') + b'\n// end of the second batch of world-city landmarks'
block(b'// World-city landmarks, second batch (2026-12-06).', b'// end of the second batch of world-city landmarks',
      b'// True-scale landmarks of the world cities, placed beyond the edge', fns)
reg = load('landmarks-world2-register.js')
block(b'/*mh-landmarks2*/', b'/*mh-landmarks2-end*/', b'e==="w_ephesus"&&(', reg, b'')

steps = [
  # Serapeum: the pediment rose at 30 degrees; a Roman temple front has about 15-17.
  (b'const a = k / 10, b = (k + 1) / 10, h = l(3.6);', b'const a = k / 10, b = (k + 1) / 10, h = l(1.75);'),
  (b'[front + .03, ent + l(2.2) + l(3.6), zc], marble, [front - 1, ent, zc], U.ashlar);',
   b'[front + .03, ent + l(2.2) + l(1.75), zc], marble, [front - 1, ent, zc], U.ashlar);\n'
   b'  i.tri([x0 - .01, ent + l(2.2), zc - Wz / 2], [x0 - .01, ent + l(2.2), zc + Wz / 2], [x0 - .01, ent + l(2.2) + l(1.75), zc], marble, [x0 + 1, ent, zc], U.ashlar);\n'
   b'  i.box((x0 + front) / 2, ent + l(1.9), zc, Lx + l(.7), Wz + l(.7), l(.3), marble2, U.ashlar);'),
  (b'return {height: ent + l(5.8) - t, prim: {cx: (x0 + x1) / 2', b'return {height: ent + l(3.95) - t, prim: {cx: (x0 + x1) / 2'),
]
for old, new in steps:
    if new in d: print('already applied:', old[:50]); continue
    assert d.count(old) == 1, (old[:60], d.count(old))
    d = d.replace(old, new)
open(dst, 'wb').write(d)
print('written', dst, len(d))
