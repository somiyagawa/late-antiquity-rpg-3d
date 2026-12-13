#!/usr/bin/env python3
"""Memphis: the south gate of the enclosure of Ptah, the colossi, the court of Apis and the house of embalming, as in the
later 3rd century AD, walked at 2 m a tile (2026-12-13).

  python3 tools/patches/patch_memphis_ptah.py IN.html OUT.html     (after patch_saqqara_serapeum.py)

Inserts the block of memphis-ptah.template.js into monument-sites.js after the block of patch_saqqara_serapeum.py.
The map, its records, people, challenger and crowd are in the block; a hook of the late start of the world opens the way in
from the city of Memphis (a door at (10, 4), between the temple of Ptah and the colossus, north of the main street).
Running it on its own output changes nothing.
Translations: memphis-ptah-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'memphis-ptah.template.js'), encoding='utf-8').read()
start, end = '    /*mh-memphis-ptah*/', '    /*mh-memphis-ptah-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-saqqara-serapeum-end*/\n'; assert js.count(anchor) == 1, 'run patch_saqqara_serapeum.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
