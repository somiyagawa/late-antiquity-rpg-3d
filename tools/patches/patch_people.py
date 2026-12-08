#!/usr/bin/env python3
"""People of the third century: the figures of the 3D field, modelled and dressed after the evidence (people.js).

The engine: people.js goes in before the old rig builder (DM); DM hands over to mhPersonRig, and keeps its old body
  as the fallback if the new one fails. Where a figure's look is chosen (P0), mhDressSpec adds the stature and the dress
  of the zone's region. Run after patch_colossi.py (people.js uses mhCurve, mhBell and mhStep from luxor-colossus.js).

  python3 tools/patches/patch_people.py mihr-rpg-3d.html out.html

Works on bytes, on the standalone file (inside the engine's own script element) or on the module file, can be run again
on its own output, and stops if a marker is not found exactly once.
"""
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
read = lambda name: open(os.path.join(here, name), 'rb').read()

def block(d, start, end, anchor, body, sep=b''):
    assert body.startswith(start) and body.endswith(end), (start, 'markers of the block')
    if start in d:
        assert d.count(start) == 1 and d.count(end) == 1, ('old block', start)
        a, b = d.index(start), d.index(end) + len(end)
        while sep and d[b:b + len(sep)] == sep: b += len(sep)
        d = d[:a] + d[b:]
    assert d.count(anchor) == 1, (anchor[:70], d.count(anchor))
    k = d.index(anchor)
    return d[:k] + body + sep + d[k:]

def hook(d, name, anchor, code):
    a, b = b'/*mh-people-' + name + b'*/', b'/*mh-people-' + name + b'-end*/'
    if a in d:
        assert d.count(a) == 1 and d.count(b) == 1, ('old hook', name)
        d = d[:d.index(a)] + d[d.index(b) + len(b):]
    assert d.count(anchor) == 1, (anchor[:70], d.count(anchor))
    k = d.index(anchor) + len(anchor)
    return d[:k] + a + code + b + d[k:]

def swap(d, old, new, what):
    if new in d: return d          # already done (the new text contains the old one)
    assert d.count(old) == 1, (what, d.count(old))
    return d.replace(old, new)

RIG = b'function DM(i,e){'
SPEC_OLD = b'let Me=P0(ie,ee,It?Ne(It):"meso");'
SPEC_NEW = (b'let Me=P0(ie,ee,It?Ne(It):"meso");/*mh-people-spec*/try{Me=mhDressSpec(Me,It,ee,!!bM[ie]&&!(ee&&ee.townsfolk)'
            b'&&!(ie==="oasis_healer"&&ee&&ee.role==="talk"))}catch(mhE){console.warn("[people]",mhE)}/*mh-people-spec-end*/')

def patch_engine(d):
    assert b'function mhCurve(' in d and b'mhBell=' in d, 'run patch_colossi.py first'
    body = read('people.js').rstrip(b'\n')
    d = block(d, b'// People of the third century (2026-12-08).', b'// end of the people', RIG, body, sep=b'\n')
    d = hook(d, b'rig', RIG, b'if(!window.__mhOldPeople)try{return mhPersonRig(i,e,{Group:ei,Mesh:Gt,Geometry:Vt,Attribute:pt,Bn,'
             b'lin:TM,Ki,_i,En,nn,ms,Cs,qs,Wr,O})}catch(mhE){console.warn("[people]",mhE)}')
    d = swap(d, SPEC_OLD, SPEC_NEW, 'where the look of a figure is chosen')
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

d = within(d, b'mihr3d-engine.js', RIG, patch_engine)
open(dst, 'wb').write(d)
print('written', dst, len(d))
