#!/usr/bin/env python3
"""Buildings of the single towns, made round and weathered for the 3D field.

game.js: real-buildings.js goes in after real-props.js. With the 3D engine building the ground (window.__mh3dMesh),
  cone(), dome(), column(), arch(), rock(), realColumn() and barrelRoof() hand over to it, and Egyptian temple masonry
  (realF) gets its torus roll and cavetto cornice. Without the 3D engine nothing changes.
The engine: dressed ashlar in the wall shader is weathered (worn arrises, pitting, streaks of rain, a tint from block
  to block), and its joints fade with distance instead of flickering.
Run after patch_realism.py (it uses its makers).

  python3 tools/patches/patch_buildings.py mihr-rpg-3d.html out.html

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
    a, b = b'/*mh-bld-' + name + b'*/', b'/*mh-bld-' + name + b'-end*/'
    return block(d, a, b, anchor, a + code + b, after=True)

def swap(d, old, new, what):
    if new in d: return d            # already applied (the new text may contain the old one)
    assert d.count(old) == 1, (what, d.count(old))
    return d.replace(old, new)

ASHLAR_OLD = b"""  } else if (k < 4.5) {               // dressed ashlar
    vec2 b = plane * vec2(2.7, 5.0); b.x += mod(floor(b.y), 2.) * .5;
    vec2 t = fract(b); float edge = min(min(t.x, 1. - t.x), min(t.y, 1. - t.y));
    float stone = mh_hash12(floor(b));
    float joint = 1. - smoothstep(.012, .045, edge);
    float chisel = mh_noise(plane * 34.);
    base *= .86 + .2 * stone + .06 * chisel;
    base = top ? base : mix(base, base * .6, joint);
    mhHeight = top ? chisel * .4 : (1. - joint) * .8 + chisel * .2; mhBump = .012; mhRough = .82;
  }"""
ASHLAR_NEW = b"""  } else if (k < 4.5) {               // dressed ashlar, weathered (2026-12-08)
    // The arrises are worn, not ruled; the faces are pitted; rain has run down them; one block is a little warmer
    // or cooler than the next. The joints fade with distance.
    vec2 b = plane * vec2(2.7, 5.0); b.x += mod(floor(b.y), 2.) * .5;
    vec2 t = fract(b); float edge = min(min(t.x, 1. - t.x) * 1.85, min(t.y, 1. - t.y));
    float lodA = 1. - smoothstep(.2, .7, max(fwidth(b.x), fwidth(b.y)));
    float stone = mh_hash12(floor(b));
    float rag = mh_noise(plane * 23.) * .03;
    float joint = (1. - smoothstep(.012 + rag, .05 + rag, edge)) * lodA;
    float chisel = mh_noise(plane * 34.);
    float pit = smoothstep(.72, .9, mh_noise(plane * 9.) * .6 + mh_noise(plane * 27.) * .4);
    vec3 hue = mix(vec3(1.03, 1., .95), vec3(.97, 1., 1.04), mh_hash12(floor(b) + 7.3));
    base *= (.9 + .13 * stone * lodA + .05 * chisel) * mix(vec3(1.), hue, lodA) * (1. - .1 * pit);
    if (!top) {
      base = mix(base, base * .58, joint);
      base *= 1. - .1 * smoothstep(.55, .95, mh_noise(vec2(plane.x * 7., plane.y * .6)));
    }
    mhHeight = top ? chisel * .4 : (1. - joint) * .8 + chisel * .2 - pit * .3; mhBump = .012; mhRough = .82;
  }"""

EXPORT = b'// The makers above, for the architecture that follows (real-buildings.js).\n    M._={tri,flat,xf,turn,tube,ball,sheet,col,shade,hex,rng,hash,m,TAU,K_CLAY,K_CLOTH,K_FIBRE,K_PALM,K_BARK};\n    '

def patch_game(d):
    assert b'/*mh-real-end*/' in d, 'run patch_realism.py first'
    # real-buildings.js uses the makers of real-props.js. A game patched before real-props.js handed them out gets
    # the line here, inside the block of real-props.js, where it stands (the block is not moved).
    if b'M._={tri,' not in d:
        a, b = d.index(b'/*mh-real*/'), d.index(b'/*mh-real-end*/'); k = d.rindex(b'return M;', a, b)
        d = d[:k] + EXPORT + d[k:]
    assert d.count(b'M._={tri,') == 1, 'the makers of real-props.js'
    d = block(d, b'/*mh-bld*/', b'/*mh-bld-end*/', b'/*mh-real-end*/\n', read('real-buildings.js').rstrip(b'\n'), sep=b'\n', after=True)
    d = hook(d, b'cone', b"  function cone(x,y,z,r,rt,h,col,segments=8,stretch=1,shift=0) {\n", b"if(window.__mh3dMesh&&segments>=7)return MR.cone(x,y,z,r,rt,h,col,segments,stretch,shift);")
    d = hook(d, b'dome', b"  function dome(x,y,z,r,h,col) {\n", b"if(window.__mh3dMesh)return MR.dome(x,y,z,r,h,col);")
    d = hook(d, b'column', b"  function column(x,z,h,c,y=0) {\n", b"if(window.__mh3dMesh)return MR.column(x,z,h,c,y);")
    d = hook(d, b'arch', b"  function arch(x,z,w,h,d,col) {\n", b"if(window.__mh3dMesh)return MR.arch(x,z,w,h,d,col);")
    d = hook(d, b'rock', b"  function rock(x,z,seed,stone){\n", b"if(window.__mh3dMesh)return MR.rock(x,z,seed,stone);")
    d = hook(d, b'bigcol', b"  function realColumn(x,z,c,ox,oz){\n", b"if(window.__mh3dMesh)return MR.bigColumn(x,z,c,ox,oz);")
    d = hook(d, b'vault', b"  function barrelRoof(x,y,z,w,d,h,col){\n", b"if(window.__mh3dMesh)return MR.vault(x,y,z,w,d,h,col);")
    d = swap(d, b"if(!mud){box(x,H-mt(.55),z,.97,mt(.22),.97,p.roof);taperedBlock(x,H,z,.95,mt(.8),.95,1.1,p.stone);}",
             b"if(!mud){/*mh-bld-cavetto*/MR.cavetto(x,H,z,.98,.965,p.stone,p.roof);/*mh-bld-cavetto-end*/}", 'the cornice of temple masonry in realF')
    return d

def patch_engine(d):
    return swap(d, ASHLAR_OLD, ASHLAR_NEW, 'the ashlar surface of the wall shader')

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
