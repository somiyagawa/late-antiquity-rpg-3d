#!/usr/bin/env python3
"""Animals that live and move: the box-built camels, donkeys, goats and sheep of the town scenes become modelled animals
with jointed legs, necks, heads, jaws, ears and tails, moved every frame (animals.js in the 3D engine).
Since 2026-12-08 animals.js also holds hens, a street dog and a cat (their places come from patch_realism.py), camels
that lie on folded legs, loaded camels and several coats for each kind.

game.js (townLife): when the 3D engine builds the ground, the animals are no longer cast into the ground mesh; their
  places are handed to the engine instead (window.__mhAnimalSpots). Without the 3D engine nothing changes.
The engine: animals.js goes in before the landmarks; the world builder attaches the animals of the zone to its scene.
Needs the sculptor of patch_colossi.py (mhSculptor): run that first.

  python3 tools/patches/patch_animals.py mihr-rpg-3d.html out.html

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

REC = b"if(window.__mh3dMesh&&window.__mhAnimalSpots){window.__mhAnimalSpots[zone.id].push({x,z,kind:%s,dir:%s,s:mt(1)});return;}"
a1 = b"const animal=(x,z,camel,dir)=>withMaterial(6,()=>{"
if d.count(b"function townLife(zone,p){") == 1:
    d = block(d, b'/*mh-animals-reset*/', b'/*mh-animals-reset-end*/', b"if(zone.indoor||zone.isDistrict||zone.monumentSite||zone.isSeaVoyage||!zone.grid)return;",
        b'/*mh-animals-reset*/if(window.__mh3dMesh&&window.__mhAnimalSpots)window.__mhAnimalSpots[zone.id]=[];/*mh-animals-reset-end*/', after=True)
    if b'/*mh-animals-a*/' not in d:
        assert d.count(a1) == 1, 'the animal of townLife has changed'
        d = d.replace(a1, b"const animal=(x,z,camel,dir)=>{/*mh-animals-a*/" + REC % (b"camel?'camel':'donkey'", b"dir") + b"/*mh-animals-a-end*/withMaterial(6,()=>{")
        end = b"for(const e of [-1,1])box(x,H*.5,z+e*.16,.22,.2,.08,'#9a7a4c');}\n    });"
        assert d.count(end) == 1, 'the end of the animal of townLife has changed'
        d = d.replace(end, end + b"/*mh-animals-b*/};/*mh-animals-b-end*/")
    else: print('town animals: already there')
    d = block(d, b'/*mh-animals-c*/', b'/*mh-animals-c-end*/', b"c=i===1?'#3a332c':'#d9cfbd';", b"/*mh-animals-c*/" + REC % (b"i===1?'goat':'sheep'", b"i%2?1:-1") + b"/*mh-animals-c-end*/", after=True)
else: print('note: no game.js in this file')

ea = b'// True-scale landmarks of the world cities, placed beyond the edge'
if d.count(ea) == 1:
    assert d.count(b'function mhSculptor(') == 1, 'the sculptor of patch_colossi.py is missing: run patch_colossi.py first'
    d = block(d, b'// Animals that live and move (2026-12-07).', b'// end of the animals', ea, read('animals.js').rstrip(b'\n'), sep=b'\n')
    d = block(d, b'/*mh-animals*/', b'/*mh-animals-end*/', b'd.sample=q,d.heightAt=de,d.groundY=0;',
        b'/*mh-animals*/try{h.push(...mhAnimalsAttach(c,e,s.scatter,{Group:ei,Mesh:Gt,Geometry:Vt,Attribute:pt}))}catch(mhE){console.warn("[animals]",mhE)}/*mh-animals-end*/', after=True)
else: print('note: no engine in this file')
open(dst, 'wb').write(d)
print('written', dst, len(d))
