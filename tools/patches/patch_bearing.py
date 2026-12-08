#!/usr/bin/env python3
"""Bearing and callings of the people (bearing.js), added to the people of patch_people.py.

1. The people who used a named look as a body (a boatman in the dress of the Palmyrene noble, a fisherman with the
   shaved head of the priest) are dressed by region like the unnamed townsfolk; the persons of the story, the teachers
   and the historical figures keep their look.
2. Callings that show in the dress: servants of an Egyptian temple, soldiers out of armour, teachers of philosophy, a
   Buddhist monk.
3. Skin by region, as ranges.
4. Bearing: length and rate of the step, the lean of the trunk, the arm that carries the mantle, the right arm in the
   fold of the himation, a hand to the load on the head, the weight on one leg at rest.
What rests on sources and what is an estimate is written at the head of bearing.js and in tools/README.md.

Run after patch_people.py (it leans on mhDressSpec and on the rig of mhPersonRig, and changes neither).

  python3 tools/patches/patch_bearing.py mihr-rpg-3d.html out.html

Works on bytes, on the standalone file (inside the engine's own script element) or on the module file, can be run again
on its own output, and stops if a marker is not found exactly once.
"""
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
read = lambda name: open(os.path.join(here, name), 'rb').read()

def block(d, start, end, anchor, body):
    assert body.startswith(start) and body.endswith(end), (start, 'markers of the block')
    if start in d:
        assert d.count(start) == 1 and d.count(end) == 1, ('old block', start)
        d = d[:d.index(start)] + d[d.index(end) + len(end):]
    assert d.count(anchor) == 1, (anchor[:70], d.count(anchor))
    k = d.index(anchor)
    return d[:k] + body + d[k:]

def swap(d, old, new, what):
    if new in d: return d            # already applied (the new text contains the old one)
    assert d.count(old) == 1, (what, d.count(old))
    return d.replace(old, new)

def within(d, module, probe, fn):
    """Patch the module inside the standalone file, or the module file itself."""
    tag = b'<script data-offline-module="' + module + b'">'
    if tag in d:
        assert d.count(tag) == 1, module
        a = d.index(tag) + len(tag); b = d.index(b'</script>', a)
        return d[:a] + fn(d[a:b]) + d[b:]
    if probe in d: return fn(d)
    print('note: no', module.decode(), 'in this file')
    return d

SPEC_OLD = b'!(ie==="oasis_healer"&&ee&&ee.role==="talk"))}catch(mhE){console.warn("[people]",mhE)}/*mh-people-spec-end*/'
SPEC_NEW = (b'!(ie==="oasis_healer"&&ee&&ee.role==="talk")&&!/*mh-bearing-preset*/mhStockFigure(ie,ee))}catch(mhE){console.warn("[people]",mhE)}/*mh-people-spec-end*/'
            b'/*mh-bearing-spec*/try{Me=mhBearingSpec(Me,It,ee,ie,!!bM[ie]&&!(ee&&ee.townsfolk)&&!(ie==="oasis_healer"&&ee&&ee.role==="talk")&&!mhStockFigure(ie,ee))}catch(mhE){console.warn("[bearing]",mhE)}/*mh-bearing-spec-end*/')
SWAPS = [
 ('who is dressed by region', b'o=!a||e&&e.townsfolk||i==="oasis_healer"&&e&&e.role==="talk",c;', b'o=!a||e&&e.townsfolk||i==="oasis_healer"&&e&&e.role==="talk"||/*mh-bearing-stock*/mhStockFigure(i,e),c;'),
 ('the sex of those people', b'headCol:"#9a9c94"}),i==="egyptian_priest"&&', b'headCol:"#9a9c94"}),/*mh-bearing-sex*/mhStockSex(c,i,e,MM,SM),/*mh-bearing-sex-end*/i==="egyptian_priest"&&'),
 ('skin, callings and the arm in the mantle', SPEC_OLD, SPEC_NEW),
 ('the rate of steps', b'this.phase+=e*(this.speed*2.35+.001);', b'this.phase+=e*(this.speed*2.35*/*mh-bearing-cad*/mhGait(this).cad+.001);'),
 ('the length of the step', b'g=(this.spec.len!=="knee"?.5:.78)*c,', b'g=(this.spec.len!=="knee"?.5:.78)*c*/*mh-bearing-stride*/mhGait(this).stride,'),
 ('the lean of the trunk', b'o.torso.rotation.x=.16*c+', b'o.torso.rotation.x=.16*c*/*mh-bearing-lean*/mhGait(this).lean+'),
 ('arms and stance',
  b'x.shoulder.rotation.x=S,x.elbow.rotation.x=A,x.shoulder.rotation.z=x.side*(.07+.05*c)}',
  b'x.shoulder.rotation.x=S,x.elbow.rotation.x=A,x.shoulder.rotation.z=x.side*(.07+.05*c)}/*mh-bearing-pose*/try{mhFigPose(this,o,c,t,M)}catch(mhE){}/*mh-bearing-pose-end*/'),
]

def patch_engine(d):
    assert b'function mhDressSpec(' in d and b'function mhPersonRig(' in d, 'run patch_people.py first'
    d = block(d, b'// Bearing and callings (2026-12-08).', b'// end of the bearing\n', b'function DM(i,e){', read('bearing.js'))
    for what, old, new in SWAPS: d = swap(d, old, new, what)
    return d

d = within(d, b'mihr3d-engine.js', b'function DM(i,e){', patch_engine)
open(dst, 'wb').write(d)
print('written', dst, len(d))
