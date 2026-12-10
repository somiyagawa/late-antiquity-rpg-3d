#!/usr/bin/env python3
"""Furnish the new places at Thebes.

  python3 tools/patches/patch_thebes_furnish.py IN.html OUT.html     (after patch_pharos_finale.py)

The avenue of sphinxes becomes an open-air place: carved human-headed sphinxes instead of blocks, and around it
fields, palms, hamlets, the Nile and the western hills (drawn nearer than they are). The temple of Mut gets seated
statues of Sekhmet along its walls, the two large figures of the second court, offering tables and braziers; beyond
the third pylon of Karnak, statues of Thutmose I in the Wadjet hall, offering tables before the bark shrine and the
geese of Amun on the sacred lake. Each of the three places gets people and a challenger (fictional) with
questions from the sources already cited in its records.

Four small changes to the engine: the hooks that draw true-scale places receive templeStoneCarver (to carve the
figures); a place can set noCut to keep the see-through cut-aways off (the avenue has no walls to look through); the
band of camera-facing walls that indoor views cut away now follows the size of the place instead of the 16 x 11
board, so statues and columns in the large true-scale places are no longer cut down to knee height; and because
those walls now stand at full height, the see-through circle around the player is wider in true-scale places.
Inserts tools/patches/thebes-furnish.template.js into monument-sites.js after the Alexandria block.
Running it on its own output changes nothing.
"""
import sys, pathlib
src, dst = sys.argv[1:]
here = pathlib.Path(__file__).resolve().parent
d = open(src, 'rb').read()


def module(name):
    tag = ('<script data-offline-module="%s">' % name).encode()
    assert d.count(tag) == 1, name
    a = d.index(tag) + len(tag); b = d.index(b'</script>', a)
    return a, b


def put(name, fn):
    global d
    a, b = module(name)
    js = d[a:b].decode('utf-8'); new = fn(js)
    d = d[:a] + new.encode('utf-8') + d[b:]


def engine(js):
    pairs = [("window.MH_TRUE_SCALE[i.id](e,i,{xi,St,we,carveDenderaCapital})", "window.MH_TRUE_SCALE[i.id](e,i,{xi,St,we,carveDenderaCapital,templeStoneCarver})"),
             ("Oe&&!Re.arch3d||C.liftT>0||te.b>.05?0:1)", "Oe&&!Re.arch3d||Re.noCut||C.liftT>0||te.b>.05?0:1)"),
             # in the large true-scale places the see-through cut round the player is wider
             ("c.uCut.value.set(yt(ht*.62,.05,.5),", "c.uCut.value.set(Re.trueScale?Math.max(.4,yt(ht*1.2,.05,.78)):yt(ht*.62,.05,.5),"),
             # the band of camera-facing walls that indoor views cut away follows the real size of the place
             # (it stayed at the 16 x 11 board, so in larger places everything taller than knee height vanished)
             ("c.uInterior.value=ge?1:0,", "c.uInterior.value=ge&&!F.noCut?1:0,c.uRoom.value.set(-.52,-.52,(F.grid&&F.grid[0]?F.grid[0].length:16)-.48,(F.grid?F.grid.length:11)-.48),")]
    for old, new in pairs:
        if new in js: continue
        assert js.count(old) == 1, old
        js = js.replace(old, new, 1)
    return js


def sites(js):
    if '/*mh-thebes-furnish*/' in js: return js
    anchor = '    /*mh-alexandria-polis-end*/\n'
    assert js.count(anchor) == 1
    block = (here / 'thebes-furnish.template.js').read_text(encoding='utf-8')
    return js.replace(anchor, anchor + block, 1)


put('mihr3d-engine.js', engine)
put('monument-sites.js', sites)
open(dst, 'wb').write(d)
print('done')
