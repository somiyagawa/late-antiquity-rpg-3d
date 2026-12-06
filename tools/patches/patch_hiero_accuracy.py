#!/usr/bin/env python3
"""Hieroglyphs set in squares, and the obelisks of Karnak under their own kings (2026-12-06).

1. Puts the current relief painter (relief-painter-v2.js, built by tools/hiero/build.sh) into mihr3d-engine.js:
   columns filled square by square (mhHieroPack), signs that can be turned round, the inner drawing of a sign cut
   into bare stone, the seated Seth in the name of Seti I, the text of the obelisk of Senusret I at Heliopolis.
2. An obelisk of a temple model may name its king (obelisks: [{..., king: 'hatshepsut'}]); the builder passes it on.
3. landmarks-egypt5-register.js: at Karnak the pair of 29.6 m is Hatshepsut's, the single obelisk of 32.2 m in the
   east that of Thutmose III; the pair of 21.7 m stays Thutmose I's.

  python3 tools/patches/patch_hiero_accuracy.py mihr-rpg-3d.html out.html     (or mihr3d-engine.js alone)

Works on bytes, can be run again on its own output, and stops if a marker is not found exactly once. It replaces
only the block of the relief painter, so the later patches (interior reliefs, ancient colour, landmarks) stay as
they are; use this script, not patch_real_reliefs.py, to bring a rebuilt relief-painter-v2.js into the game.
Then: python3 scripts/build_release.py build out.html
"""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
def load(name):
    b = open(os.path.join(here, name), 'rb').read().rstrip(b'\n')
    assert b'</script' not in b.lower(), name
    return b
def once(marker):
    n = d.count(marker)
    if n != 1: raise SystemExit('marker found %d times: %r' % (n, marker[:70]))
    return d.index(marker)
# 1. the relief painter
a, b = once(b'// Carved wall decoration for temple faces that have no site photograph.'), once(b'// Draws one wall picture. Returns a canvas whose alpha carries the carving')
assert a < b
painter = load('relief-painter-v2.js')
assert painter.startswith(b'// Carved wall decoration for temple faces that have no site photograph.')
d = d[:a] + painter + b'\n\n' + d[b:]
# 2. the temple builder hands the king of an obelisk to its faces
old = b'mhObeliskFaces(i,p,t+l(1.2),x,b,b*.66,l(v.h)*.93)'
new = b'mhObeliskFaces(i,p,t+l(1.2),x,b,b*.66,l(v.h)*.93,v.king)'
if new in d: print('already applied: king of an obelisk')
else: k = once(old); d = d[:k] + new + d[k + len(old):]
# 3. the obelisks of Karnak
a, b = once(b'/*mh-landmarks5*/'), once(b'/*mh-landmarks5-end*/') + len(b'/*mh-landmarks5-end*/')
assert a < b
reg = load('landmarks-egypt5-register.js')
assert reg.startswith(b'/*mh-landmarks5*/') and reg.endswith(b'/*mh-landmarks5-end*/')
d = d[:a] + reg + d[b:]
open(dst, 'wb').write(d)
print('wrote', dst, len(d))
