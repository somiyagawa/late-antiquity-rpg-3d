#!/usr/bin/env python3
"""Philadelphia (Amman; w_philadelphia) beside the Via Nova Traiana, and Ecbatana (Hamadan; w_ecbatana) with the high
road from Ctesiphon across the Zagros (w_road_khorasan).

world-expansion.js: east-towns.js goes in before the definition of Shibam; the table of links gains
  ctesiphon:right (a doorway) - w_road_khorasan - w_ecbatana, and w_philadelphia:left - road_via_nova:right (a doorway);
  Ctesiphon and the Via Nova learn about the new roads.
The engine: landmarks-east.js (the upland ground chosen for w_ecbatana) and the registration of the theatre and hills
  of Philadelphia and of the rising ground south-west of Ecbatana.

  python3 tools/patches/patch_east_towns.py mihr-rpg-3d.html out.html
  python3 tools/patches/add_dict_entries.py out.html out2.html tools/patches/east-towns-i18n.json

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

if d.count("const shi = city({id: 'w_shibam',".encode()) == 1:
    d = block(d, b'/*mh-east-towns*/', b'/*mh-east-towns-end*/\n    ', "const shi = city({id: 'w_shibam',".encode(), read('east-towns.js').strip() + b'\n    ')
    old = b"['w_aksum', 'right', 'w_babelmandeb', 'left'], ['w_babelmandeb', 'right', 'w_sanaa', 'left'],"
    new = old + " ['ctesiphon', 'right', 'w_road_khorasan', 'left', {aDoor: true, aAt: 2, aTitle: '東・ザグロスを越えてエクバタナへ'}], ['w_road_khorasan', 'right', 'w_ecbatana', 'left'], ['w_philadelphia', 'left', 'road_via_nova', 'right', {bDoor: true, bAt: 3, bTitle: '東・フィラデルフィア（現アンマン）'}],".encode()
    if new in d: print('links: already there')
    else:
        assert d.count(old) == 1, ('links', d.count(old))
        d = d.replace(old, new)
    note = "/*mh-east-note*/add('ctesiphon', '東の縁の北寄りから、ザグロスを越えてエクバタナへ（副探索）。');add('road_via_nova', '東の分かれ道からフィラデルフィア（現アンマン）へ（副探索）。');/*mh-east-note-end*/".encode()
    d = block(d, b'/*mh-east-note*/', b'/*mh-east-note-end*/', "add('alexandria','北のピレウス行き乗船口から、アテネの外港へ渡れます。ピレウスではローマ行きにも乗り継げます。');".encode(), note)
else: print('note: no world-expansion in this file')

ea = b'// True-scale landmarks of the world cities, placed beyond the edge'
if d.count(ea) == 1:
    d = block(d, b'// Philadelphia and Ecbatana: the ground around them (2026-12-07).', b'// end of the ground of Philadelphia and Ecbatana', ea, read('landmarks-east.js').rstrip(b'\n'), sep=b'\n')
    d = block(d, b'/*mh-landmarks-east*/', b'/*mh-landmarks-east-end*/', b'e==="w_ephesus"&&(', read('landmarks-east-register.js').rstrip(b'\n'))
    hook = b'/*mh-east-biome*/if(i.id==="w_ecbatana")return hn.media||(hn.media=mhHighlandBiome(hn.steppe,Nt));/*mh-east-biome-end*/'
    d = block(d, b'/*mh-east-biome*/', b'/*mh-east-biome-end*/', b'if(i.isSeaVoyage)return hn.sea;', hook, after=True)
else: print('note: no engine in this file')
open(dst, 'wb').write(d)
print('written', dst, len(d))
