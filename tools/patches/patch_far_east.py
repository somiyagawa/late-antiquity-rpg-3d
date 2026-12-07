#!/usr/bin/env python3
"""The East beyond Media: Merv, Bactra, Purushapura, Taxila, Bazira and Alexandria Eschate, with five long roads, and an
inset of the East on the wide map (the main map ends at 53 E).

world-expansion.js: far-east.js goes in before the definition of Shibam; the table of links gains
  w_ecbatana:right - w_road_parthia - w_merv - w_road_margiana - w_bactra; w_bactra:down - w_road_hindukush - w_purushapura -
  w_road_gandhara - w_taxila (and w_road_gandhara:up - w_bazira); w_bactra:up - w_road_sogdiana - w_alexandria_eschate.
  The wide map: far-east-map.js (the inset) goes in before renderWide, which draws places east of 53.5 E inside it.
The engine: landmarks-far-east.js (tilled ground without date palms for the six towns) and the hills of Bazira.
Needs patch_east_towns.py (Ecbatana) before it.

  python3 tools/patches/patch_far_east.py mihr-rpg-3d.html out.html
  python3 tools/patches/add_dict_entries.py out.html out2.html tools/patches/far-east-i18n.json

Works on bytes, can be run again on its own output, and stops if a marker is not found exactly once.
"""
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
read = lambda name: open(os.path.join(here, name), 'rb').read()

def block(d, start, end, anchor, body, sep=b'', after=False):
    assert body.startswith(start) and body.endswith(end), (start, 'markers of the block')
    if start in d:
        assert d.count(start) == 1 and d.count(end) == 1, ('old block', start)
        a, b = d.index(start), d.index(end) + len(end)
        while sep and d[b:b + len(sep)] == sep: b += len(sep)
        d = d[:a] + d[b:]
    assert d.count(anchor) == 1, (anchor[:60], d.count(anchor))
    k = d.index(anchor) + (len(anchor) if after else 0)
    return d[:k] + body + sep + d[k:]

def swap(d, old, new, what):
    if new in d: print(what + ': already there'); return d
    assert d.count(old) == 1, (what, d.count(old))
    return d.replace(old, new)

if d.count("const shi = city({id: 'w_shibam',".encode()) == 1:
    assert d.count(b"id: 'w_ecbatana'") == 1, 'Ecbatana is missing: run patch_east_towns.py first'
    d = block(d, b'/*mh-far-east*/', b'/*mh-far-east-end*/\n    ', "const shi = city({id: 'w_shibam',".encode(), read('far-east.js').strip() + b'\n    ')
    old = b"['w_road_khorasan', 'right', 'w_ecbatana', 'left'],"
    d = swap(d, old, old + b" ['w_ecbatana', 'right', 'w_road_parthia', 'left'], ['w_road_parthia', 'right', 'w_merv', 'left'], ['w_merv', 'right', 'w_road_margiana', 'left'], ['w_road_margiana', 'right', 'w_bactra', 'left'],"
        b" ['w_bactra', 'down', 'w_road_hindukush', 'up'], ['w_road_hindukush', 'right', 'w_purushapura', 'left'], ['w_purushapura', 'right', 'w_road_gandhara', 'left'], ['w_road_gandhara', 'right', 'w_taxila', 'left'],"
        b" ['w_road_gandhara', 'up', 'w_bazira', 'down'], ['w_bactra', 'up', 'w_road_sogdiana', 'down'], ['w_road_sogdiana', 'up', 'w_alexandria_eschate', 'down'],", 'links')
    # the wide map: an inset for everything east of 53.5 E
    d = block(d, b'  /*mh-east-inset-fn*/', b'  /*mh-east-inset-fn-end*/\n', b'  function renderWide() {', read('far-east-map.js'))
    d = block(d, b'/*mh-east-inset-a*/', b'/*mh-east-inset-a-end*/', b"svg.setAttribute('viewBox', '0 0 1000 880');",
        b"/*mh-east-inset-a*/const EAST = lo => lo > 53.5, EX = lo => 34 + (lo - 48) * 12.5, EY = la => 572 + (44 - la) * 14.4, epath = cs => cs.filter(c => c[0] >= 48).map(([lo, la], i) => (i ? 'L' : 'M') + EX(lo).toFixed(1) + ' ' + EY(la).toFixed(1)).join(' ');/*mh-east-inset-a-end*/")
    d = block(d, b'/*mh-east-inset*/', b'/*mh-east-inset-end*/', "h += '<g aria-label=\"地域を結ぶ探索路\">'".encode(), b'/*mh-east-inset*/h += mhEastInset(EX, EY);/*mh-east-inset-end*/')
    d = swap(d, b'REGION_ROADS.map(r => `<path d="${path(r.coords)}" class="regionAtlasRoad" style="stroke-width:1.2">', b'REGION_ROADS.map(r => `<path d="${r.coords.some(c => EAST(c[0])) ? epath(r.coords) : path(r.coords)}" class="regionAtlasRoad" style="stroke-width:1.2">', 'roads on the inset')
    d = swap(d, b'const x = WX(s.lng), y = WY(s.lat), sel = s.id === state.selectedNodeId;', b'const x = EAST(s.lng) ? EX(s.lng) : WX(s.lng), y = EAST(s.lng) ? EY(s.lat) : WY(s.lat), sel = s.id === state.selectedNodeId;', 'places on the inset')
    d = swap(d, b'if (!overlaps(b) && x1 > 2 && x1 + w < 998) { pick = {dx, dy, an, b}; break; }', b'if (!overlaps(b) && x1 > (EAST(s.lng) ? 36 : 2) && x1 + w < (EAST(s.lng) ? 382 : 998)) { pick = {dx, dy, an, b}; break; }', 'labels kept inside the inset')
else: print('note: no world-expansion in this file')

ea = b'// True-scale landmarks of the world cities, placed beyond the edge'
if d.count(ea) == 1:
    d = block(d, b'// The East beyond Media: the ground of each town (2026-12-07).', b'// end of the ground of the eastern towns', ea, read('landmarks-far-east.js').rstrip(b'\n'), sep=b'\n')
    d = block(d, b'/*mh-landmarks-far-east*/', b'/*mh-landmarks-far-east-end*/', b'e==="w_ephesus"&&(', read('landmarks-far-east-register.js').rstrip(b'\n'))
    hook = b'/*mh-far-east-biome*/if(MH_FAR_EAST_GROUND[i.id])return MH_FAR_EAST_GROUND[i.id].made||(MH_FAR_EAST_GROUND[i.id].made=mhFarEastGround(i.id,hn.steppe,Nt));/*mh-far-east-biome-end*/'
    d = block(d, b'/*mh-far-east-biome*/', b'/*mh-far-east-biome-end*/', b'if(i.isSeaVoyage)return hn.sea;', hook, after=True)
else: print('note: no engine in this file')
open(dst, 'wb').write(d)
print('written', dst, len(d))
