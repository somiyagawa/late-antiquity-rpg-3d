#!/usr/bin/env python3
"""Tyre (monumental arch, colonnaded road, hippodrome), Gaza (the city on its hill with the round temple of Marnas,
seen from the harbour) and Coptos (temple of Min and Isis, seen from the crossroads): real-scale views.

  python3 tools/patches/patch_landmarks6.py mihr-rpg-3d.html out.html

Works on bytes, can be run again on its own output, and stops if a marker is not found exactly once.
Run after patch_landmarks2.py and patch_landmarks4.py (it uses their helpers). Then build_release.py.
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

block(b'// Tyre, Gaza and Coptos: real-scale views', b'// end of Tyre, Gaza and Coptos',
      b'// True-scale landmarks of the world cities, placed beyond the edge', load('landmarks-levant6.js'))
block(b'/*mh-landmarks6*/', b'/*mh-landmarks6-end*/', b'e==="w_ephesus"&&(', load('landmarks-levant6-register.js'), b'')
open(dst, 'wb').write(d)
print('written', dst, len(d))
