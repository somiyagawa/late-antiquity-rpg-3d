#!/usr/bin/env python3
"""Luxor and Karnak at true scale (1 tile = 1.85 m), from the plans of the Description de l'Egypte.

  python3 tools/patches/patch_thebes_true_scale.py IN.html OUT.html     (after patch_true_scale.py)

1. thebes-true-scale-text.txt (patch_text_pairs.py): game.js draws the plan of a large map at a reduced size (at most
   4096 px a side) instead of a canvas of up to 7000 px; mihr3d-engine.js lays no photograph or drawn relief on the
   walls and columns of a true-scale map (their places are not recorded); in a zone marked mergeWalls the wall tiles are
   joined into rectangles drawn as one block each, so that thick masonry (the pylons) shows as solid stone in the
   cut-away view instead of a grid of tiles.
2. monument-sites.js: the block of tools/truescale/thebes-sites.template.js, with the rows and supports made by
   tools/truescale/thebes.py (thebes.json), inserted after the block of patch_true_scale.py: the whole temple of Luxor
   (luxor_colonnade), the first court and hypostyle hall of Karnak (karnak_hypostyle), and the temple beyond the third
   pylon (karnak_inner, new, with the sacred lake south of it), with their columns, pillars and obelisks drawn at
   their places on the plans; the temple of Mut (mut_temple, new, tools/truescale/mut.py) and the avenue of sphinxes
   from the precinct of Mut to Luxor in three maps (thebes_dromos_1..3, new).
Running it on its own output changes nothing.
"""
import json, os, subprocess, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__)); tools = os.path.dirname(here)
tmp = dst + '.pairs'
subprocess.run([sys.executable, os.path.join(here, 'patch_text_pairs.py'), src, tmp, os.path.join(here, 'thebes-true-scale-text.txt')], check=True)
d = open(tmp, 'rb').read(); os.remove(tmp)
tag = b'<script data-offline-module="monument-sites.js">'
assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a)
js = d[a:b].decode('utf-8')
data = json.load(open(os.path.join(tools, 'truescale', 'thebes.json')))
data['mut'] = json.load(open(os.path.join(tools, 'truescale', 'mut.json')))
block = open(os.path.join(tools, 'truescale', 'thebes-sites.template.js'), encoding='utf-8').read()
block = block.replace('/*DATA*/', json.dumps(data, ensure_ascii=False, separators=(',', ':')), 1)
start, end = '    /*mh-thebes-true-scale*/', '    /*mh-thebes-true-scale-end*/\n'
if start in js:
    i = js.index(start); j = js.index(end, i) + len(end)
    js = js[:i] + block + js[j:]
else:
    anchor = '    /*mh-true-scale-end*/\n'
    assert js.count(anchor) == 1, 'run patch_true_scale.py first'
    k = js.index(anchor) + len(anchor)
    js = js[:k] + block + js[k:]
d = d[:a] + js.encode('utf-8') + d[b:]
open(dst, 'wb').write(d)
print('Luxor', len(data['luxor']['rows'][0]), 'x', len(data['luxor']['rows']), '· Karnak', len(data['karnakA']['rows'][0]), 'x', len(data['karnakA']['rows']), 'and', len(data['karnakB']['rows'][0]), 'x', len(data['karnakB']['rows']))
