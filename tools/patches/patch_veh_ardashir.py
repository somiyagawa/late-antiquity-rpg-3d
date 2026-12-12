#!/usr/bin/env python3
"""Veh-Ardashir: the south-western quarter and the southern wall, walked at 2 m a tile (2026-12-12).

  python3 tools/patches/patch_veh_ardashir.py IN.html OUT.html     (after patch_alexandria_polis.py)

Inserts the block of veh-ardashir.template.js into monument-sites.js after the block of patch_alexandria_polis.py.
The map, its records, people, challenger and crowd are in the block; a hook of the late start of the world opens the way
in from the city map of Ctesiphon (a gap at (3, 9) in its south-west wall). Running it on its own output changes nothing.
Translations: veh-ardashir-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'veh-ardashir.template.js'), encoding='utf-8').read()
start, end = '    /*mh-veh-ardashir*/', '    /*mh-veh-ardashir-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-alexandria-polis-end*/\n'; assert js.count(anchor) == 1, 'run patch_alexandria_polis.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
