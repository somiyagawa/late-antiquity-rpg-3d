#!/usr/bin/env python3
"""New towns: Paraetonium and Catabathmus Maior on the coast road from Alexandria to Cyrene, Talmis and Pselchis in Lower Nubia.

Adds new-towns.js to world-expansion.js (before the definition of Cyrene) and puts the towns into the table of links:
road_libya_coast - w_paraetonium - w_catabathmus - w_road_marmarica - w_cyrene, and w_road_lower_nubia - w_talmis - w_pselchis.

  python3 tools/patches/patch_new_towns.py mihr-rpg-3d.html out.html

Works on bytes, can be run again on its own output, and stops if a marker is not found exactly once.
"""
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
anchor0 = "const cyr = city({id: 'w_cyrene',".encode()
if d.count(anchor0) == 1:
    body = open(os.path.join(here, 'new-towns.js'), 'rb').read().strip() + b'\n    '
    start, end = b'/*mh-new-towns*/', b'/*mh-new-towns-end*/\n    '
    anchor = "const cyr = city({id: 'w_cyrene',".encode()
    assert body.startswith(start) and body.endswith(end)
    assert d.count(anchor) == 1, d.count(anchor)
    if start in d:
        assert d.count(start) == 1 and d.count(end) == 1, 'old block'
        a, b = d.index(start), d.index(end) + len(end)
        d = d[:a] + d[b:]
    k = d.index(anchor)
    d = d[:k] + body + d[k:]
    # an earlier version of this script linked Pselchis straight to the road: take that link out again
    early = b" ['w_road_lower_nubia', 'left', 'w_pselchis', 'right'],"
    if early in d: assert d.count(early) == 1; d = d.replace(early, b'')
    steps = [
      (b"['road_libya_coast', 'left', 'w_road_marmarica', 'right'], ['w_road_marmarica', 'left', 'w_cyrene', 'right'],",
       b"['road_libya_coast', 'left', 'w_paraetonium', 'right'], ['w_paraetonium', 'left', 'w_catabathmus', 'right'], ['w_catabathmus', 'left', 'w_road_marmarica', 'right'], ['w_road_marmarica', 'left', 'w_cyrene', 'right'],"),
      (b"['philae', 'down', 'w_road_lower_nubia', 'up', {aAt: 11}],", b"['philae', 'down', 'w_road_lower_nubia', 'up', {aAt: 11}], ['w_road_lower_nubia', 'left', 'w_talmis', 'right'], ['w_talmis', 'left', 'w_pselchis', 'right'],"),
    ]
    for old, new in steps:
        if new in d: print('already applied:', old[:40]); continue
        assert d.count(old) == 1, (old[:50], d.count(old))
        d = d.replace(old, new)

else: print('note: no world-expansion in this file')
# the engine: real-scale views for the new towns
ea = b'// True-scale landmarks of the world cities, placed beyond the edge'
if d.count(ea) == 1:
    for st, en, an, name, sep in [(b'// New towns: real-scale views (2026-12-06).', b'// end of the views of the new towns', ea, 'landmarks-towns7.js', b'\n'),
                                  (b'/*mh-landmarks7*/', b'/*mh-landmarks7-end*/', b'e==="w_ephesus"&&(', 'landmarks-towns7-register.js', b'')]:
        bd = open(os.path.join(here, name), 'rb').read().rstrip(b'\n')
        assert bd.startswith(st) and bd.endswith(en) and d.count(an) == 1
        if st in d:
            a, b = d.index(st), d.index(en) + len(en)
            while sep and d[b:b + len(sep)] == sep: b += len(sep)
            d = d[:a] + d[b:]
        q = d.index(an); d = d[:q] + bd + sep + d[q:]
else: print('note: no engine in this file')
open(dst, 'wb').write(d)
print('written', dst, len(d))
