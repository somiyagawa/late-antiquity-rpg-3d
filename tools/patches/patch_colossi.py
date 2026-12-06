#!/usr/bin/env python3
"""The colossi of Luxor and of Memnon, recut closer to the monuments (2026-12-07).

1. luxor-colossus.js: the seated and standing Ramesses II before the pylon of Luxor (carveLuxorColossus) and the
   shared parts mhColossusTube, mhSeatedKing and mhColossusHead. Trunk and arms now keep to the six squares of the
   canon, the forearms lie on the thighs with the hands flat, the features of the face are cut in the stone instead
   of drawn in a dark colour, the seated pair is of grey granodiorite and has the union of the Two Lands on the throne.
2. landmarks-egypt3.js: mhMemnonColossus uses the same body (the rebuilt upper part of the northern statue as before).

  python3 tools/patches/patch_colossi.py mihr-rpg-3d.html out.html     (or mihr3d-engine.js alone)

Works on bytes, can be run again on its own output, and stops if a marker is not found exactly once.
"""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
def once(marker):
    n = d.count(marker)
    if n != 1: raise SystemExit('marker found %d times: %r' % (n, marker[:70]))
    return d.index(marker)
def swap(start, stop, new, gap):
    global d
    a, b = once(start), once(stop)
    assert a < b and new.startswith(start) and b'</script' not in new.lower()
    d = d[:a] + new + gap + d[b:]
swap(b'function carveLuxorColossus(mesh,cx,floor,cz,height,standing){', b'\nfunction innerFloralCapital(mesh,x,base,z,height,luxor){',
     open(os.path.join(here, 'luxor-colossus.js'), 'rb').read().rstrip(b'\n'), b'\n')
m = open(os.path.join(here, 'landmarks-egypt3.js'), 'rb').read()
start, stop = b'function mhMemnonColossus(mesh, cx, floor, cz, north) {', b'// The two colossi before the vanished temple of Amenhotep III;'
assert m.count(start) == 1 and m.count(stop) == 1
swap(start, stop, m[m.index(start):m.index(stop)], b'')
open(dst, 'wb').write(d)
print('wrote', dst, len(d))
