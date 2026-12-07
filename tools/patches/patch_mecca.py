#!/usr/bin/env python3
"""Mecca before Islam (w_mecca), with the road by Najran to Sana'a and the Hijaz road by Yathrib and Hegra to Petra.

world-expansion.js: mecca.js goes in before the definition of Shibam; the table of links gains
  w_sanaa:up - w_road_najran - w_mecca - w_road_hijaz - levant_petra:down; Petra and Sana'a learn about the new roads.
The engine: landmarks-mecca.js (the sanctuary as tradition describes it, the tents, the hills as lifts of the ground),
  its registration for the zone, and the ground of the Hijaz chosen for w_mecca.
Needs the sculptor of patch_colossi.py (mhSculptor) in the engine: run that first.

  python3 tools/patches/patch_mecca.py mihr-rpg-3d.html out.html
  python3 tools/patches/add_dict_entries.py out.html out2.html tools/patches/mecca-i18n.json

Works on bytes, can be run again on its own output, and stops if a marker is not found exactly once.
"""
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
read = lambda name: open(os.path.join(here, name), 'rb').read()

def block(d, start, end, anchor, body, sep=b'', after=False):
    """Take out an earlier copy of the block, then put body in before (or after) the anchor."""
    assert body.startswith(start) and body.endswith(end), (start, 'markers of the block')
    if start in d:
        assert d.count(start) == 1 and d.count(end) == 1, ('old block', start)
        a, b = d.index(start), d.index(end) + len(end)
        while sep and d[b:b + len(sep)] == sep: b += len(sep)
        d = d[:a] + d[b:]
    assert d.count(anchor) == 1, (anchor[:60], d.count(anchor))
    k = d.index(anchor) + (len(anchor) if after else 0)
    return d[:k] + body + sep + d[k:]

# ---- the world: the town, its records and people, the two roads
if d.count("const shi = city({id: 'w_shibam',".encode()) == 1:
    d = block(d, b'/*mh-mecca*/', b'/*mh-mecca-end*/\n    ', "const shi = city({id: 'w_shibam',".encode(), read('mecca.js').strip() + b'\n    ')
    old = b"['w_sanaa', 'right', 'w_road_incense', 'left'], ['w_road_incense', 'right', 'w_shibam', 'left'],"
    new = old + b" ['w_sanaa', 'up', 'w_road_najran', 'down'], ['w_road_najran', 'up', 'w_mecca', 'down'], ['w_mecca', 'up', 'w_road_hijaz', 'down'], ['levant_petra', 'down', 'w_road_hijaz', 'up'],"
    if new in d: print('links: already there')
    else:
        assert d.count(old) == 1, ('links', d.count(old))
        d = d.replace(old, new)
    note = "/*mh-mecca-note*/add('levant_petra', '南の門から、ヘグラとヤスリブを経てメッカへ（副探索）。');add('w_sanaa', '北の門から、ナジュラーンを経てメッカへ（副探索）。');/*mh-mecca-note-end*/".encode()
    d = block(d, b'/*mh-mecca-note*/', b'/*mh-mecca-note-end*/', "add('road_via_nova', '北の分かれ道からボストラへ（副探索）。');".encode(), note, after=True)
else: print('note: no world-expansion in this file')

# ---- the engine: the valley at real scale
ea = b'// True-scale landmarks of the world cities, placed beyond the edge'
if d.count(ea) == 1:
    assert d.count(b'function mhSculptor(') == 1, 'the sculptor of patch_colossi.py is missing: run patch_colossi.py first'
    d = block(d, b'// Mecca before Islam: the valley at real scale (2026-12-07).', b'// end of the valley of Mecca', ea, read('landmarks-mecca.js').rstrip(b'\n'), sep=b'\n')
    d = block(d, b'/*mh-landmarks-mecca*/', b'/*mh-landmarks-mecca-end*/', b'e==="w_ephesus"&&(', read('landmarks-mecca-register.js').rstrip(b'\n'))
    hook = b'/*mh-hijaz*/if(i.id==="w_mecca")return hn.hijaz||(hn.hijaz=mhHijazBiome(hn.desert,Nt));/*mh-hijaz-end*/'
    d = block(d, b'/*mh-hijaz*/', b'/*mh-hijaz-end*/', b'function l0(i,e){', hook, after=True)
    assert d.count(b'/*mh-hijaz-end*/if(i.isSeaVoyage)return hn.sea;') == 1, 'the choice of the ground (l0) has changed'
else: print('note: no engine in this file')
open(dst, 'wb').write(d)
print('written', dst, len(d))
