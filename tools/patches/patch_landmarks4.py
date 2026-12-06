#!/usr/bin/env python3
"""Egyptian landmarks, fourth batch: Antinoopolis (arch toward the Nile, colonnaded streets, the four columns of
Severus Alexander, theatre), Memphis (temple of Ptah with the West Hall, south gate, colossi and alabaster sphinx),
Panopolis (the great temple of Min with the colossi of Meritamun and Ramesses II), Siwa (Aghurmi at true scale in
place of the small model, and the temple of Umm Ubayda).

  python3 tools/patches/patch_landmarks4.py mihr-rpg-3d.html out.html

Works on bytes, can be run again on its own output, and stops if a marker is not found exactly once.
Run after patch_real_reliefs.py, patch_landmarks2.py and patch_landmarks3.py.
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

block(b'// Egyptian landmarks, fourth batch (2026-12-06).', b'// end of the fourth batch of landmarks',
      b'// True-scale landmarks of the world cities, placed beyond the edge', load('landmarks-egypt4.js'))
block(b'/*mh-landmarks4*/', b'/*mh-landmarks4-end*/', b'e==="w_ephesus"&&(', load('landmarks-egypt4-register.js'), b'')

steps = [
  # Siwa: the rock of Aghurmi at true scale north of the map, in place of the small model that stood on the map
  (b'build:(d,u)=>buildSiwaFieldModel(d,9.39,u,2.48),x:9.39,z:2.48,',
   b'build:(d,u)=>mhSiwaAghurmi(d,u,9.4,-l(54)),x:9.4,z:-l(54),'),
  (b'view:!0,main:!0,r:1.7,height:l(22.2)*.255,foot:[1.68,1.20],footY:-.04}),e==="giza_plateau"',
   b'view:!0,main:!0,r:l(64),height:l(39),foot:[l(80),l(52)],footAt:[9.4,-l(58)],footY:.05}),e==="giza_plateau"'),
]
for old, new in steps:
    if new in d: print('already applied:', old[:50]); continue
    assert d.count(old) == 1, (old[:60], d.count(old))
    d = d.replace(old, new)
open(dst, 'wb').write(d)
print('written', dst, len(d))
