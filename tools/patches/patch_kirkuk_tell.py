"""Karka d-Beth Slokh (Kirkuk): the foot of the tell and the bank of the Khasa as a traveller of 272-273 might have found
it, walked at 2 m a tile (2026-12-15): the river and a bridge, the quay, the lower town of courtyard houses along streets
named after crafts, the market by the bridge, the office of the province, and the steep side of the tell with a ramp up to
the gate of the fortress on its top. No plan of the town of the third century is known; the layout is estimated.

  python3 tools/patches/patch_kirkuk_tell.py IN.html OUT.html     (after patch_dura_ruins.py)

Inserts the block of kirkuk-tell.template.js into monument-sites.js after the block of patch_dura_ruins.py.
The map, its records, people, challenger and crowd are in the block; a hook of the late start of the world opens the way in
from the town of Karka (a door at (2, 4)).
Running it on its own output changes nothing.
Translations: kirkuk-tell-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'kirkuk-tell.template.js'), encoding='utf-8').read()
start, end = '    /*mh-kirkuk-tell*/', '    /*mh-kirkuk-tell-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-dura-ruins-end*/\n'; assert js.count(anchor) == 1, 'run patch_dura_ruins.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
