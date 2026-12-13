#!/usr/bin/env python3
"""Ctesiphon, the east bank: the landing on the Tigris and the river gate of the city wall, walked at 2 m a tile (2026-12-13).

  python3 tools/patches/patch_ctesiphon_east.py IN.html OUT.html     (after patch_veh_ardashir.py)

Inserts the block of ctesiphon-east.template.js into monument-sites.js after the block of patch_veh_ardashir.py.
The map, its records, people, challenger, boats and crowd are in the block; a hook of the late start of the world opens
the way in from the city map of Ctesiphon (a gap at (11, 10) in its south wall) and a ferry from the west landing
(v13_ctes_river, (12, 5)). Running it on its own output changes nothing.
Translations: ctesiphon-east-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'ctesiphon-east.template.js'), encoding='utf-8').read()
start, end = '    /*mh-ctesiphon-east*/', '    /*mh-ctesiphon-east-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-veh-ardashir-end*/\n'; assert js.count(anchor) == 1, 'run patch_veh_ardashir.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
