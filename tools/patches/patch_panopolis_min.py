#!/usr/bin/env python3
"""Panopolis (Akhmim): the heart of the city of Min (Pan) as in the later 3rd century AD, walked at 2 m a tile (2026-12-14):
the quay on the Nile, the processional way, the great temple of Min in its enclosure, the Ramesside gateway with the colossi of
Meritamun and Ramesses II, the chapel of Atum, the linen weavers' quarter, the office of the strategos, a running track.

  python3 tools/patches/patch_panopolis_min.py IN.html OUT.html     (after patch_lycopolis_gebel.py)

Inserts the block of panopolis-min.template.js into monument-sites.js after the block of patch_lycopolis_gebel.py.
The map, its records, people, challenger and crowd are in the block; a hook of the late start of the world opens the way in
from the city of Panopolis (a door at (11, 3), beside the marks of the temple of Min and the statue of Meritamun).
Running it on its own output changes nothing.
Translations: panopolis-min-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'panopolis-min.template.js'), encoding='utf-8').read()
start, end = '    /*mh-panopolis-min*/', '    /*mh-panopolis-min-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-lycopolis-gebel-end*/\n'; assert js.count(anchor) == 1, 'run patch_lycopolis_gebel.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
