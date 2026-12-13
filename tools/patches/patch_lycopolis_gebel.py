#!/usr/bin/env python3
"""Lycopolis (Asyut): the eastern face of Gebel Asyut al-Gharbi, the necropolis mountain west of the city, as in the later
3rd century AD, walked at 2 m a tile (2026-12-14): the temple of Anubis and the Salakhana tomb at the foot, the causeway, garden
and pond before the tomb of Djefaihapi I (Tomb I), the tomb itself, Tombs III, IV and V higher up, the Tomb of the Dogs, a quarry.

  python3 tools/patches/patch_lycopolis_gebel.py IN.html OUT.html     (after patch_kellis_temple.py)

Inserts the block of lycopolis-gebel.template.js into monument-sites.js after the block of patch_kellis_temple.py.
The map, its records, people, challenger and crowd are in the block; a hook of the late start of the world opens the way in
from the city of Lycopolis (a door at (3, 4), on the west below the tomb hill).
Running it on its own output changes nothing.
Translations: lycopolis-gebel-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'lycopolis-gebel.template.js'), encoding='utf-8').read()
start, end = '    /*mh-lycopolis-gebel*/', '    /*mh-lycopolis-gebel-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-kellis-temple-end*/\n'; assert js.count(anchor) == 1, 'run patch_kellis_temple.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
