#!/usr/bin/env python3
"""Kellis (Ismant el-Kharab, Dakhleh Oasis): Enclosure 1 with the Main Temple of Tutu, Neith and Tapshay (its east gates, dromos,
forecourt, sanctuary, contra-temple, shrines, west court and well), House 4 and Houses 1-3 of Area A, as in the later 3rd century
AD, walked at 2 m a tile (2026-12-14).

  python3 tools/patches/patch_kellis_temple.py IN.html OUT.html     (after patch_narmouthis_temple.py)

Inserts the block of kellis-temple.template.js into monument-sites.js after the block of patch_narmouthis_temple.py.
The map, its records, people, challenger and crowd are in the block; a hook of the late start of the world opens the way in
from the village of Kellis (a door at (3, 4), beside the mark of the temple of Tutu).
Running it on its own output changes nothing.
Translations: kellis-temple-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'kellis-temple.template.js'), encoding='utf-8').read()
start, end = '    /*mh-kellis-temple*/', '    /*mh-kellis-temple-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-narmouthis-temple-end*/\n'; assert js.count(anchor) == 1, 'run patch_narmouthis_temple.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
