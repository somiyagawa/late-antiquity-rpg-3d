#!/usr/bin/env python3
"""Elephantine: the old town on the southern tip of the island as in the later 3rd century AD, walked at 2 m a tile (2026-12-14):
the harbour with a Roman staircase and sanctuary, the houses, the temple of Satet and its kiosk, the corridor nilometer of Satet,
the cemetery of the sacred rams, the temple of Khnum with its granite portal and terrace, and the nilometer of Khnum.

  python3 tools/patches/patch_elephantine_abu.py IN.html OUT.html     (after patch_panopolis_min.py)

Inserts the block of elephantine-abu.template.js into monument-sites.js after the block of patch_panopolis_min.py.
The map, its records, people, challenger and crowd are in the block; a hook of the late start of the world opens the way in
from the city of Elephantine (a door at (12, 8), at the south-east of the city by the river).
Running it on its own output changes nothing.
Translations: elephantine-abu-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'elephantine-abu.template.js'), encoding='utf-8').read()
start, end = '    /*mh-elephantine-abu*/', '    /*mh-elephantine-abu-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-panopolis-min-end*/\n'; assert js.count(anchor) == 1, 'run patch_panopolis_min.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
