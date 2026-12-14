"""Pelusium (Tell el-Farama): the heart of the town at the eastern gate of Egypt as a traveller of the 260s-270s might have
found it, walked at 2 m a tile (2026-12-14): the Pelusiac branch of the Nile behind the town, the harbour and the marshes, the
Great Theatre (end of the 2nd or beginning of the 3rd century), a small bath, the round water sanctuary of Pelusius with its
channel, a temple of Zeus Kasios, houses, the main street and the east gate where the road leaves for Sinai and Syria. The
river, the harbour, the marshes, the channel and the basin are '~' tiles.

  python3 tools/patches/patch_pelusium_theatre.py IN.html OUT.html     (after patch_myoshormos_lagoon.py)

Inserts the block of pelusium-theatre.template.js into monument-sites.js after the block of patch_myoshormos_lagoon.py.
The map, its records, people, challenger and crowd are in the block; a hook of the late start of the world opens the way in
from the town of Pelusium (a door at (6, 8), beside the mark of the theatre).
Running it on its own output changes nothing.
Translations: pelusium-theatre-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'pelusium-theatre.template.js'), encoding='utf-8').read()
start, end = '    /*mh-pelusium-theatre*/', '    /*mh-pelusium-theatre-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-myoshormos-lagoon-end*/\n'; assert js.count(anchor) == 1, 'run patch_myoshormos_lagoon.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
