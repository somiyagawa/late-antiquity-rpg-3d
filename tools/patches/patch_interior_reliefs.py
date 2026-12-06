#!/usr/bin/env python3
"""Temple interiors: carved and painted wall pictures where there is no site photograph.

Adds interior-reliefs.js to the engine and makes mountTemplePhotos ask it for the surfaces of a zone. The zones and the
names used in each are listed in MH_INTERIOR_RELIEFS; photographs from temple-photos.js always take precedence.

  python3 tools/patches/patch_interior_reliefs.py mihr-rpg-3d.html out.html

Works on bytes, can be run again on its own output, and stops if a marker is not found exactly once.
Run after patch_real_reliefs.py (it needs the relief painter). Then: python3 scripts/build_release.py build out.html
"""
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
body = open(os.path.join(here, 'interior-reliefs.js'), 'rb').read().rstrip(b'\n')
start, end = b'// Temple interiors without a site photograph:', b'// end of the temple interior reliefs'
anchor = b'// True-scale landmarks of the world cities, placed beyond the edge'
assert body.startswith(start) and body.endswith(end)
assert d.count(anchor) == 1, d.count(anchor)
if start in d:
    assert d.count(start) == 1 and d.count(end) == 1, 'old block'
    a, b = d.index(start), d.index(end) + len(end)
    while d[b:b + 1] == b'\n': b += 1
    d = d[:a] + d[b:]
k = d.index(anchor)
d = d[:k] + body + b'\n' + d[k:]
old, new = b'const site = window.TEMPLE_PHOTO_SURFACES?.[zone.id];', b'const site = mhInteriorSurfaces(zone);'
if new in d: print('already applied: mountTemplePhotos')
else:
    assert d.count(old) == 1, d.count(old)
    d = d.replace(old, new)
# the columns of the inner hall of Edfu and of the colonnade of Luxor have their own shaft (innerFloralCapital):
# tell the mapping where it begins and ends, so that their pictures are mounted too
old = b"      if (ch === 'O') shafts.set(x+','+z, {base:level(x,z)+.22,"
new = b"      if (ch === 'O' && (zone.id === 'edfu_inner_hall' || zone.id === 'luxor_colonnade')) { shafts.set(x+','+z, {base:level(x,z)+.14, height:(zone.columnH||3.6)-.89, radius:.30}); return; }\n" + old
if new in d: print('already applied: shafts of Edfu and Luxor')
else:
    assert d.count(old) == 1, d.count(old)
    d = d.replace(old, new)
open(dst, 'wb').write(d)
print('written', dst, len(d))
