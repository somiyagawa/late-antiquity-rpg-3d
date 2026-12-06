#!/usr/bin/env python3
"""Papyrus rolls in the Library of Alexandria and the Mouseion: bookcases full of rolls, open rolls on tables,
and a popup for every roll that gives knowledge the first time it is read.

  python3 tools/patches/library_scrolls_gen.py                      (after editing library-scrolls.txt)
  python3 tools/patches/patch_library_scrolls.py mihr-rpg-3d.html out.html
  python3 tools/patches/add_dict_entries.py out.html out2.html tools/patches/library-scrolls-i18n.json

library-expansion.js gets library-scrolls-data.js and library-scrolls.js (before initLibraryExpansionWorld).
game.js gets three one-line hooks: the furniture model, the outdoor prop model, and the call that places the rolls
after the Mouseion has been built. The engine gets two hooks: the bookcases and the tables of the Mouseion halls.

Works on bytes, can be run again on its own output, and stops if a place is found more than once.
It also accepts a single module file, in which case the places of the other modules are reported as absent.
"""
import os, sys
here = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
done = {}

def take_out(d, start, end):
    if start in d:
        assert d.count(start) == 1 and d.count(end) == 1, (start, d.count(start), d.count(end))
        a = d.index(start); b = d.index(end) + len(end)
        d = d[:a] + d[b:]
    return d

def put(d, name, anchor, text, after=True):
    start = text[:text.index(b'*/') + 2]; end = start[:-2] + b'-end*/'
    assert text.rstrip(b'\n').endswith(end), name
    d = take_out(d, start, text[text.rindex(end):])
    n = d.count(anchor); done[name] = n == 1
    if n == 0: print('note: no place for', name, 'in this file'); return d
    assert n == 1, (name, n)
    k = d.index(anchor) + (len(anchor) if after else 0)
    return d[:k] + text + d[k:]

# library-expansion.js: the data and the code
block = b''
for name in ('library-scrolls-data.js', 'library-scrolls.js'):
    block += open(os.path.join(here, name), 'rb').read().rstrip(b'\n') + b'\n'
d = take_out(d, b'/*mh-library-scroll-data*/', b'/*mh-library-scroll-data-end*/\n')
d = put(d, 'library', b'function initLibraryExpansionWorld(){LIBRARY_EXPANSION.init();}', b'/*mh-library-scrolls*/' + block.split(b'/*mh-library-scrolls*/', 1)[1], after=False)
if done['library']:
    k = d.index(b'/*mh-library-scrolls*/'); d = d[:k] + block.split(b'/*mh-library-scrolls*/', 1)[0] + d[k:]

# game.js
d = put(d, 'furniture', b'function sanctuaryFurniture(f,p){',
        b'/*mh-papyrus-furniture*/if(f.papyrus&&window.MH_PAPYRUS)return window.MH_PAPYRUS.furniture(quad,withMaterial,f,p);/*mh-papyrus-furniture-end*/')
d = put(d, 'init', b"if(typeof initMonumentSitesWorld==='function')initMonumentSitesWorld();",
        b"/*mh-papyrus-init*/if(typeof initLibraryScrollsWorld==='function')initLibraryScrollsWorld();/*mh-papyrus-init-end*/")
prop = b"/*mh-papyrus-prop*/if(typeof f.kind==='string'&&f.kind.indexOf('papyrus_')===0&&window.MH_PAPYRUS)window.MH_PAPYRUS.furniture(quad,withMaterial,{x,y:z,papyrus:f.kind.slice(8),id:f.id},p);else /*mh-papyrus-prop-end*/"
d = take_out(d, b'/*mh-papyrus-prop*/', b'/*mh-papyrus-prop-end*/')
head = b'function detailProp(f,p){'
done['prop'] = d.count(head) == 1
if done['prop']:
    k = d.index(b"if(f.kind==='horusfalcon'){", d.index(head)); assert k - d.index(head) < 1200, 'detailProp has changed'
    d = d[:k] + prop + d[k:]
else: assert d.count(head) == 0, d.count(head); print('note: no place for prop in this file')

# the engine: bookcases and tables of the Mouseion halls
d = put(d, 'case', b'St("#5a3f28"));let y=[[0,-1],[0,1],[-1,0],[1,0]].filter(([w,R])=>!m.includes(s(x+w,p+R))&&s(x+w,p+R)!==" ");',
        b'/*mh-papyrus-case*/if(window.MH_PAPYRUS&&i.archStyle==="mouseion"){let mhQ=(a1,b1,c1,d1,col,mat,ins)=>e.quad(a1,b1,c1,d1,St(col),mat,ins);for(let[w,R]of y)window.MH_PAPYRUS.caseFace(mhQ,x+w*.48,S,p+R*.48,w,R,.96,1.9,x*7+p*13+w*3+R*5)}else /*mh-papyrus-case-end*/')
d = put(d, 'table', b'e.box(x-.15,S+.65,p,.3,.03,.22,St("#e9dcbc"),we.pottery)}',
        b'/*mh-papyrus-table*/if(window.MH_PAPYRUS&&i.id==="mouseion_scriptorium")window.MH_PAPYRUS.tableTop((a1,b1,c1,d1,col,mat,ins)=>e.quad(a1,b1,c1,d1,St(col),mat,ins),x,S+.65,p,x*7+p*3);else /*mh-papyrus-table-end*/', after=False)

if b'<script data-offline-module="game.js">' in d:
    missing = [k for k, v in done.items() if not v]
    assert not missing, ('places not found in the standalone file', missing)
open(dst, 'wb').write(d)
print('written', dst, len(d), {k: v for k, v in done.items()})
