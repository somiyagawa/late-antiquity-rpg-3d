"""Dura-Europos: the western part of the abandoned city as travellers of 272-273 might have found it, walked at 2 m a tile
(2026-12-15): the steppe and the tombs outside, the western wall with its towers, the Palmyrene Gate, the great embankment
the Roman garrison heaped against the inside of the wall before the siege of c. 256 (with the synagogue and the Christian
house buried under it), and the roofless houses of the empty blocks along the main street. The Euphrates and the Mithraeum
lie outside this plan.

  python3 tools/patches/patch_dura_ruins.py IN.html OUT.html     (after patch_palmyra_agora.py)

Inserts the block of dura-ruins.template.js into monument-sites.js after the block of patch_palmyra_agora.py.
The map, its records, people, challenger and crowd are in the block; a hook of the late start of the world opens the way in
from the town of Dura (a door at (5, 6)).
Running it on its own output changes nothing.
Translations: dura-ruins-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'dura-ruins.template.js'), encoding='utf-8').read()
start, end = '    /*mh-dura-ruins*/', '    /*mh-dura-ruins-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-palmyra-agora-end*/\n'; assert js.count(anchor) == 1, 'run patch_palmyra_agora.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
