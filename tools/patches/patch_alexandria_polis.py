#!/usr/bin/env python3
"""The whole city of Alexandria on one map.

  python3 tools/patches/patch_alexandria_polis.py IN.html OUT.html     (after patch_wall_plates.py)

Inserts the block of alexandria-polis.template.js into monument-sites.js after the block of patch_wall_plates.py,
with the rows and the places of tools/alexandria/polis.json (made by tools/alexandria/polis.py from G. Botti's plan
of 1898). Running it on its own output changes nothing.
"""
import json, os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__)); tools = os.path.dirname(here)
d = open(src, 'rb').read()
tag = b'<script data-offline-module="monument-sites.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
data = json.load(open(os.path.join(tools, 'alexandria', 'polis.json')))
block = open(os.path.join(here, 'alexandria-polis.template.js'), encoding='utf-8').read().replace(
    '/*DATA*/', json.dumps({'rows': data['rows'], 'places': data['places'], 'gates': data['gates']}, ensure_ascii=False, separators=(',', ':')), 1)
start, end = '    /*mh-alexandria-polis*/', '    /*mh-alexandria-polis-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end); js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-wall-plates-end*/\n'; assert js.count(anchor) == 1, 'run patch_wall_plates.py first'
    k = js.index(anchor) + len(anchor); js = js[:k] + block + js[k:]
open(dst, 'wb').write(d[:a] + js.encode('utf-8') + d[b:])
print(len(data['rows'][0]), 'x', len(data['rows']))
