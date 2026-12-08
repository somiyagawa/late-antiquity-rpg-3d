#!/usr/bin/env python3
"""Ships and roads after the record, for the 3D field.

game.js: ways.js goes in before jar() (after the block of patch_realism.py). With the 3D engine building the ground
  (window.__mh3dMesh):
  - the ship of every voyage map is drawn round the deck one can walk on (MW.voyage), in place of the flat deck of
    buildSeaVoyageScene;
  - the boats of rivers and harbours (riverboat, vessel, merchant, carthageBoat) become a planked boat (MW.boat);
  - on the maps of the roads between towns the ground of the road (MW.ground) and its works (MW.road: paving or
    metalling with kerbs and milestones, or the windrows and cairns of a cleared desert track) follow the kind of
    each road. Without the 3D engine nothing changes.
The engine: the shader learns five surfaces (planking along x / z, sailcloth, paving stones, metalling), and the
  ships of the far views (mhRiverShip) are built on curved lines (mhWayShip).
Run after patch_realism.py (it uses its markers).

  python3 tools/patches/patch_ways.py mihr-rpg-3d.html out.html

Works on bytes, on the standalone file (each module is patched inside its own script element) or on a module file,
can be run again on its own output, and stops if a marker is not found exactly once.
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
    assert d.count(anchor) == 1, (anchor[:70], d.count(anchor))
    k = d.index(anchor) + (len(anchor) if after else 0)
    return d[:k] + body + sep + d[k:]

def hook(d, name, anchor, code, after=True):
    a, b = b'/*mh-way-' + name + b'*/', b'/*mh-way-' + name + b'-end*/'
    return block(d, a, b, anchor, a + code + b, after=after)

def patch_game(d):
    assert b'/*mh-real-end*/' in d, 'run patch_realism.py first'
    d = block(d, b'/*mh-way*/', b'/*mh-way-end*/', b"  function jar(x,y,z,size,clay='#ab6746'){", read('ways.js').rstrip(b'\n'), sep=b'\n')
    # the ship of a voyage
    d = hook(d, b'voyage', b"    if(zone.isSeaVoyage&&typeof buildSeaVoyageScene==='function'){\n",
             b"if(window.__mh3dMesh&&MW.voyage(zone)){detailDressing(zone,p);for(const lm of zone.landmarks)withMaterial(5,()=>landmark(lm.x,lm.y,lm,zone,stone,trim));commitGround();return;}")
    # the roads between towns
    d = hook(d, b'road', b"    for(let z=0;z<GRID_H;z++)for(let x=0;x<GRID_W;x++){\n      const ch=zone.grid[z][x],seed=Math.abs(Math.sin(x*93.7+z*77.3)*344.12)%1;",
             b"if(window.__mh3dMesh)MW.road(zone,p);", after=False)
    d = hook(d, b'ground', b"      else if(alluvialStreet)withMaterial(7,()=>box(x,-.012,z,1.002,.025,1.002,'#c4ac85'));\n      else ",
             b"if(window.__mh3dMesh&&MW.ground(zone,x,z,ch,p)){}else ")
    # boats of rivers and harbours
    d = hook(d, b'riverboat', b"  function riverboat(x,z){\n", b"if(window.__mh3dMesh)return MW.boat(x,z,{len:5.2,axis:'z'});")
    d = hook(d, b'vessel', b"    function vessel(cx,cz,scale,openSail){\n", b"if(window.__mh3dMesh)return MW.boat(cx,cz,{len:Math.max(4.6,5.1*scale),axis:'x'});")
    d = hook(d, b'merchant', b"    function merchant(x,z,s,underWay){\n", b"if(window.__mh3dMesh)return MW.boat(x,z,{len:Math.max(4.4,4.4*s),axis:'z'});")
    d = hook(d, b'carthage', b"  function carthageBoat(x,z,s){\n", b"if(window.__mh3dMesh)return MW.boat(x,z,{len:Math.max(4.4,4.9*s),axis:'x',water:-.19});")
    return d

def patch_engine(d):
    assert d.count(b'/*mh-real-kinds*/') == 1, 'run patch_realism.py first'
    d = block(d, b'/*mh-way-kinds*/', b'/*mh-way-kinds-end*/', b'/*mh-real-kinds*/', read('ways-shader.glsl').rstrip(b'\n'), sep=b'\n')
    d = block(d, b'// Ships of the far views after the record (2026-12-08)', b'// end of the ships of the far views',
              b'// A river ship with a mast and a square sail (an estimated form for the Sasanian period).\n', read('ways-engine.js').rstrip(b'\n'), sep=b'\n')
    d = hook(d, b'eship', b'function mhRiverShip(i, x, t, z, len = 16, dir = 1) {\n', b'return mhWayShip(i, x, t, z, len, dir);')
    return d

def within(d, name, probe, fn):
    """Patch one module: inside its <script data-offline-module="..."> of the standalone file, or a module file itself."""
    tag = b'data-offline-module="' + name + b'"'
    if d.count(tag) == 1:
        a = d.index(b'>', d.index(tag)) + 1; b = d.index(b'</script>', a)
        assert d[a:b].count(probe) == 1, (name, 'the module in this file is not the one expected')
        return d[:a] + fn(d[a:b]) + d[b:]
    if d.count(probe) == 1: return fn(d)
    print('note: no', name.decode(), 'in this file'); return d

d = within(d, b'game.js', b"function townLife(zone,p){", patch_game)
d = within(d, b'mihr3d-engine.js', b'float mhHeight = 0., mhRough = .9, mhBump = 0.;', patch_engine)
open(dst, 'wb').write(d)
print('written', dst, len(d))
