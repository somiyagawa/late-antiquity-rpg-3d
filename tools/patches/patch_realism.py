#!/usr/bin/env python3
"""Lifelike towns: vessels, street furniture, trees, house fittings and wall surfaces for the 3D field.

game.js: real-props.js goes in before jar(); with the 3D engine building the ground (window.__mh3dMesh) the old
  models of jars, stalls, ovens, wells, washing lines, palms and shade trees hand over to it. Without the 3D engine
  nothing changes.
The engine: the wall shader learns five more surfaces (earthenware, cloth, basketry, palm trunk, bark), lays mud
  brick at its true size and weathers plaster.
Run after patch_animals.py (it uses its markers).

  python3 tools/patches/patch_realism.py mihr-rpg-3d.html out.html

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

def hook(d, name, anchor, code):
    a, b = b'/*mh-real-' + name + b'*/', b'/*mh-real-' + name + b'-end*/'
    return block(d, a, b, anchor, a + code + b, after=True)

def swap(d, old, new, what):
    if new in d: return d            # already applied (the new text may contain the old one)
    assert d.count(old) == 1, (what, d.count(old))
    return d.replace(old, new)

MUD_OLD = b"""  } else if (k < 3.5) {               // sun-dried mudbrick with mud plaster
    vec2 b = plane * vec2(4.6, 9.4); b.x += mod(floor(b.y), 2.) * .5;
    vec2 t = fract(b); float edge = min(min(t.x, 1. - t.x), min(t.y, 1. - t.y));
    float brick = mh_hash12(floor(b));
    float plaster = smoothstep(.42, .70, mh_noise(plane * 2.3) + mh_noise(plane * 11.) * .25);
    float joint = (1. - smoothstep(.03, .09, edge)) * (1. - plaster);
    vec3 mud = base * (.84 + .2 * brick);
    vec3 pl = base * 1.07;
    base = top ? base * (.92 + .1 * weather) : mix(mix(mud, mud * .66, joint), pl, plaster * .85);
    mhHeight = top ? weather : (plaster * .6 + (1. - joint) * .4); mhBump = top ? .006 : .012; mhRough = .96;
  }"""
MUD_NEW = b"""  } else if (k < 3.5) {               // sun-dried mudbrick under mud plaster (2026-12-08)
    // Bricks at their true size, about 32 cm long in courses of 10.5 cm. The plaster covers most of the wall and has
    // come away in patches, most of all near the ground; rain has run down the face and left streaks.
    vec2 b = plane * vec2(5.8, 17.6); b.x += mod(floor(b.y), 2.) * .5;
    vec2 t = fract(b); float edge = min(min(t.x, 1. - t.x) * 3., min(t.y, 1. - t.y));
    float brick = mh_hash12(floor(b));
    float lodB = 1. - smoothstep(.25, .8, max(fwidth(b.x), fwidth(b.y)));
    float fyG = vWPos.y - uGroundY;
    float keep = mh_noise(plane * 1.7) * .75 + mh_noise(plane * 7.) * .3 - (1. - smoothstep(.05, .9, fyG)) * .22;
    float plaster = smoothstep(.36, .52, keep);
    float joint = (1. - smoothstep(.06, .16, edge)) * (1. - plaster) * lodB;
    vec3 mud = base * (.8 + .2 * brick * lodB + .1 * (1. - lodB));
    float streak = smoothstep(.55, .95, mh_noise(vec2(plane.x * 11., plane.y * .9)));
    float trowel = mh_noise(plane * vec2(3., 9.));
    vec3 pl = base * (1.03 + .07 * (trowel - .5)) * (1. - .13 * streak);
    pl *= 1. - .18 * smoothstep(.36, .44, keep) * (1. - smoothstep(.44, .56, keep));
    base = top ? base * (.92 + .1 * weather) : mix(mix(mud, mud * .62, joint), pl, plaster);
    mhHeight = top ? weather : (plaster * (.7 + .1 * trowel) + (1. - plaster) * (1. - joint) * .45); mhBump = top ? .006 : .014; mhRough = .96;
  }"""
PLASTER_OLD = b"""  } else if (k < 6.5) {               // lime plaster, linen, matting
    float worn = smoothstep(.5, .86, mh_noise(plane * 3.1) + mh_noise(plane * 16.) * .14);
    vec2 b = plane * vec2(4.6, 9.4); b.x += mod(floor(b.y), 2.) * .5;
    float joint = step(min(fract(b.x), fract(b.y)), .04);
    vec3 earth = base * vec3(.74, .69, .62) * (.88 + .14 * mh_hash12(floor(b)));
    earth *= 1. - joint * .2;
    base = mix(base, earth, worn * (top ? .14 : .45));
    mhHeight = worn * (1. - joint * .5); mhBump = .008; mhRough = .9;
  }"""
PLASTER_NEW = b"""  } else if (k < 6.5) {               // lime plaster over brick; also the linen and matting of the older models (2026-12-08)
    float fyG = vWPos.y - uGroundY;
    float worn = smoothstep(.5, .8, mh_noise(plane * 2.6) + mh_noise(plane * 13.) * .16 + (1. - smoothstep(.05, .8, fyG)) * .18);
    vec2 b = plane * vec2(5.8, 17.6); b.x += mod(floor(b.y), 2.) * .5;
    float lodB = 1. - smoothstep(.25, .8, max(fwidth(b.x), fwidth(b.y)));
    float joint = step(min(fract(b.x) * 3., fract(b.y)), .1) * lodB;
    vec3 earth = base * vec3(.74, .69, .62) * (.88 + .14 * mh_hash12(floor(b)) * lodB);
    earth *= 1. - joint * .25;
    base *= 1. - (top ? 0. : .09 * smoothstep(.6, .95, mh_noise(vec2(plane.x * 11., plane.y * .9))));
    base = mix(base, earth, worn * (top ? .14 : .5));
    mhHeight = worn * (1. - joint * .5); mhBump = .008; mhRough = .9;
  }"""

def patch_game(d):
    assert b'/*mh-animals-reset-end*/' in d, 'run patch_animals.py first'
    # real-buildings.js (patch_buildings.py) uses the makers of real-props.js as soon as it is read: keep real-props.js before it
    first = b'/*mh-bld*/' if b'/*mh-bld*/' in d else b"  function jar(x,y,z,size,clay='#ab6746'){"
    d = block(d, b'/*mh-real*/', b'/*mh-real-end*/', first, read('real-props.js').rstrip(b'\n'), sep=b'\n')
    d = hook(d, b'jar', b"  function jar(x,y,z,size,clay='#ab6746'){", b"if(window.__mh3dMesh)return MR.jar(x,y,z,size,clay);")
    d = hook(d, b'palm', b"  function palm(x,z,h,seed) {\n", b"if(window.__mh3dMesh)return MR.palm(x,z,h*2.4,seed);")
    d = hook(d, b'zone', b"  function buildGround(zone) {\n    triangles=[];material=0;", b"MR.zone=zone;")
    d = hook(d, b'town', b"/*mh-animals-reset-end*/", b"if(window.__mh3dMesh)return MR.townLife(zone,p);")
    d = hook(d, b'prop', b"  function detailProp(f,p){\n", b"if(window.__mh3dMesh&&MR.prop(f,p))return;")
    d = hook(d, b'canopy', b"  function canopy(x,y,z,w,d,tone){\n", b"if(window.__mh3dMesh)return MR.canopy(x,y,z,w,d,tone);")
    d = hook(d, b'oven', b"  function tigrisOven(x,z,size) {\n", b"if(window.__mh3dMesh)return MR.oven(x,z,size*1.7);")
    d = hook(d, b'well', b"  function tigrisWell(x,z) {\n", b"if(window.__mh3dMesh)return MR.well(x,z,1.05,'#b3936b');")
    # houses: round beam ends, plank doors, spouts, copings, benches, ladders (the old square beam ends and door leaf stay for the flat renderer)
    d = swap(d, b"if(mud)withMaterial(5,()=>{const k=big?7:4;", b"if(mud&&!window.__mh3dMesh)withMaterial(5,()=>{const k=big?7:4;", 'the beam ends of realHouse')
    d = swap(d, b"      box(dx-dw*.2,base+.05,front+.035,dw*.46,dh*.94,.025,'#625744');", b"      if(!window.__mh3dMesh)box(dx-dw*.2,base+.05,front+.035,dw*.46,dh*.94,.025,'#625744');", 'the door leaf of realHouse')
    a, b = b'/*mh-real-house*/', b'/*mh-real-house-end*/'
    d = block(d, a, b, b"  }\n  function realCourtHouse(x,z,p,seed=0){", a + b"if(window.__mh3dMesh)MR.houseExtras({x,z,base,seed,col,p,w,d,n,terrace,ud,uz,roofY,front,kind,mud,alex,G,U,par,dw,dh,dx,big,wide,taper});" + b)
    d = hook(d, b'fdoor', b"withMaterial(5,()=>box(x-.12,.02+mt(2.1),z+.5,mt(1.25),mt(.2),.06,'#7a6448'));", b"if(window.__mh3dMesh)MR.door(x-.12,.02,z+.484,mt(1.0),mt(2.1),seed);")
    a, b = b'/*mh-real-desk*/', b'/*mh-real-desk-end*/'
    d = block(d, a, b, b"    box(x,0,z,.98,.08,.96,stone);\n    if(window.__field3dActive&&['pharos','pyramid','temple','theatre'].includes(type)){", a + b"if(window.__mh3dMesh&&!['pharos','pyramid','theatre','temple','courtyard'].includes(type))return MR.desk(x,z);" + b)
    return d

def patch_engine(d):
    d = block(d, b'/*mh-real-kinds*/', b'/*mh-real-kinds-end*/', b'  if (k > 12.5 && k < 13.5) {\n    // The statue was carved from one outcrop.', read('real-shader.glsl').rstrip(b'\n'), sep=b'\n')
    # the palms and stones the engine scatters about a town
    an = b'// Animals that live and move (2026-12-07).'
    assert d.count(an) == 1, 'run patch_animals.py first'
    d = block(d, b'// Engine-side companions of real-props.js (2026-12-08)', b'// end of the engine-side companions', an, read('real-engine.js').rstrip(b'\n'), sep=b'\n')
    d = hook(d, b'epalm', b'function rM(i=1){', b'return mhRealPalm(i,{hs,Nt,Hc,Gr});')
    d = hook(d, b'erock', b'function h0(i,e,t,n,s=.7,r=.1,a=.35){', b'return mhRealRock(i,e,t,n,s,r,a,{Gr,Nt,hs,or,vi,yt,Vt,pt});')
    # mud brick at its true size, plaster that has come away near the ground, streaks of rain
    d = swap(d, MUD_OLD, MUD_NEW, 'the mud-brick surface of the wall shader')
    d = swap(d, PLASTER_OLD, PLASTER_NEW, 'the plaster surface of the wall shader')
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
