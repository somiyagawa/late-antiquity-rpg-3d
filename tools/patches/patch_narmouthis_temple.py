#!/usr/bin/env python3
"""Narmouthis (Medinet Madi): the temple of Renenutet and Sobek with its courts, vestibule, portico, south gate, kiosk and
dromos, the shrine of Isis-Thermouthis, the house of the ostraca and Temple C of the crocodiles, as in the later 3rd century AD,
walked at 2 m a tile (2026-12-14).

  python3 tools/patches/patch_narmouthis_temple.py IN.html OUT.html     (after patch_memphis_ptah.py)

Inserts the block of narmouthis-temple.template.js into monument-sites.js after the block of patch_memphis_ptah.py.
The map, its records, people, challenger and crowd are in the block; a hook of the late start of the world opens the way in
from the north end of the map of the dromos (narmouthis_dromos, doors at (7, 3) and (8, 3)).
Running it on its own output changes nothing.
Translations: narmouthis-temple-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'narmouthis-temple.template.js'), encoding='utf-8').read()
start, end = '    /*mh-narmouthis-temple*/', '    /*mh-narmouthis-temple-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-memphis-ptah-end*/\n'; assert js.count(anchor) == 1, 'run patch_memphis_ptah.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
