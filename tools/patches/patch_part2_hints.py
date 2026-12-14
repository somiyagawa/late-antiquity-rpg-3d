"""The town maps of Part 2 name the doors of their true-scale maps in their hints (2026-12-15): Pelusium, Palmyra,
Dura (whose town map shows the living town before 256) and Karka.

  python3 tools/patches/patch_part2_hints.py IN.html OUT.html     (after patch_kirkuk_tell.py)

Inserts the block of part2-hints.template.js into monument-sites.js after the block of patch_kirkuk_tell.py.
A hook of the late start of the world adds one sentence to each hint.
Running it on its own output changes nothing.
Translations: part2-hints-i18n.json (add_dict_entries.py).
"""
import os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
block = open(os.path.join(here, 'part2-hints.template.js'), encoding='utf-8').read()
start, end = '    /*mh-part2-hints*/', '    /*mh-part2-hints-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-kirkuk-tell-end*/\n'; assert js.count(anchor) == 1, 'run patch_kirkuk_tell.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
