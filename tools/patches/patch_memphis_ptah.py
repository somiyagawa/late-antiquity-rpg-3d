#!/usr/bin/env python3
"""Memphis: the south gate of the enclosure of Ptah, the colossi, the court of Apis and the house of embalming, as in the
later 3rd century AD, walked at 2 m a tile (2026-12-13).

  python3 tools/patches/patch_memphis_ptah.py IN.html OUT.html     (after patch_saqqara_serapeum.py)

Inserts the block of memphis-ptah.template.js into monument-sites.js after the block of patch_saqqara_serapeum.py.
The map, its records, people, challenger and crowd are in the block; a hook of the late start of the world opens the way in
from the city of Memphis (a door at (10, 4), between the temple of Ptah and the colossus, north of the main street).
Running it on its own output changes nothing.
Translations: memphis-ptah-i18n.json (add_dict_entries.py).
"""
import mmap, os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
tag = b'<script data-offline-module="monument-sites.js">'
block = open(os.path.join(here, 'memphis-ptah.template.js'), 'rb').read()
start, end = b'    /*mh-memphis-ptah*/', b'    /*mh-memphis-ptah-end*/\n'
anchor = b'    /*mh-saqqara-serapeum-end*/\n'

def copy_range(source, target, begin, stop, chunk=8 * 1024 * 1024):
    source.seek(begin)
    remaining = stop - begin
    while remaining:
        data = source.read(min(chunk, remaining))
        if not data:
            raise EOFError('unexpected end of standalone HTML')
        target.write(data)
        remaining -= len(data)

with open(src, 'rb') as source, mmap.mmap(source.fileno(), 0, access=mmap.ACCESS_READ) as mm:
    tag_at = mm.find(tag)
    assert tag_at >= 0 and mm.find(tag, tag_at + 1) < 0, 'expected one monument-sites.js module'
    module_at = tag_at + len(tag)
    module_end = mm.find(b'</script>', module_at)
    assert module_end >= 0
    i = mm.find(start, module_at, module_end)
    if i >= 0:
        assert mm.find(start, i + 1, module_end) < 0, 'duplicate Memphis patch block'
        j = mm.find(end, i, module_end)
        assert j >= 0
        j += len(end)
    else:
        k = mm.find(anchor, module_at, module_end)
        assert k >= 0 and mm.find(anchor, k + 1, module_end) < 0, 'run patch_saqqara_serapeum.py first'
        i = j = k + len(anchor)
    with open(dst, 'xb') as target:
        copy_range(source, target, 0, i)
        target.write(block)
        copy_range(source, target, j, mm.size())
