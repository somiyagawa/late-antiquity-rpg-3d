#!/usr/bin/env python3
"""Myos Hormos (Quseir al-Qadim): the Roman port on its lagoon as a traveller of the 260s-270s might have found it, walked at
2 m a tile (2026-12-14): the silting lagoon, the amphora wharf, warehouses and houses mostly empty, an abandoned hull, the head
of the desert road to Koptos with a well, and the boulders of the wadi. The sea, the channel and the lagoon are '~' tiles.

  python3 tools/patches/patch_myoshormos_lagoon.py IN.html OUT.html     (after patch_elephantine_abu.py)

Inserts the block of myoshormos-lagoon.template.js into monument-sites.js after the block of patch_elephantine_abu.py.
The map, its records, people, challenger and crowd are in the block; a hook of the late start of the world opens the way in
from the town of Myos Hormos (a door at (12, 3), by the sea).
Running it on its own output changes nothing.
Translations: myoshormos-lagoon-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'myoshormos-lagoon.template.js'), encoding='utf-8').read()
start, end = '    /*mh-myoshormos-lagoon*/', '    /*mh-myoshormos-lagoon-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-elephantine-abu-end*/\n'; assert js.count(anchor) == 1, 'run patch_elephantine_abu.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
