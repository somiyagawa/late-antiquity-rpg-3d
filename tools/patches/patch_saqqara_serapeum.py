#!/usr/bin/env python3
"""Saqqara: the avenue of sphinxes, the hemicycle and the dromos of the Serapeum as in the mid-3rd century AD, walked at 2 m a tile (2026-12-13).

  python3 tools/patches/patch_saqqara_serapeum.py IN.html OUT.html     (after patch_ctesiphon_east.py)

Inserts the block of saqqara-serapeum.template.js into monument-sites.js after the block of patch_ctesiphon_east.py.
The map, its records, people and crowd are in the block; a hook of the late start of the world opens the way in from
the desert edge west of Memphis (memphis_q_west, a gap at (7, 0) in its north side).
Running it on its own output changes nothing.
Translations: saqqara-serapeum-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'saqqara-serapeum.template.js'), encoding='utf-8').read()
start, end = '    /*mh-saqqara-serapeum*/', '    /*mh-saqqara-serapeum-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-ctesiphon-east-end*/\n'; assert js.count(anchor) == 1, 'run patch_ctesiphon_east.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
