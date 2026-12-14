"""Palmyra (Tadmor): the middle of the city as a traveller of 272 might have found it, walked at 2 m a tile (2026-12-15):
the central stretch of the Great Colonnade with statues on the brackets of its columns, the baths on its north side, the
theatre (its upper seats never finished) in its semicircular colonnaded piazza and the street to the South Gate, the agora
with the hall of the council, the banquet hall, a large hall to its east and the Tariff Court, and the sanctuary of Nabu.
The spring Efqa lies outside this plan, so the map has no water.

  python3 tools/patches/patch_palmyra_agora.py IN.html OUT.html     (after patch_pelusium_theatre.py)

Inserts the block of palmyra-agora.template.js into monument-sites.js after the block of patch_pelusium_theatre.py.
The map, its records, people, challenger and crowd are in the block; a hook of the late start of the world opens the way in
from the town of Palmyra (a door at (6, 7)). The east end of the colonnade leads to the quarter of the temple of Bel.
Running it on its own output changes nothing.
Translations: palmyra-agora-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'palmyra-agora.template.js'), encoding='utf-8').read()
start, end = '    /*mh-palmyra-agora*/', '    /*mh-palmyra-agora-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-pelusium-theatre-end*/\n'; assert js.count(anchor) == 1, 'run patch_pelusium_theatre.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
