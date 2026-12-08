#!/usr/bin/env python3
"""Karanis: unpaved streets of earth and sand instead of a lawn and stone paving (2026-12-08).

Until now the village of Karanis (zone `karanis`) stood on a pale olive ground that read as a lawn, its street down
the middle and the squares under the four records were stone paving, and a date palm grew among the houses. It took
these from rules meant for other places: the olive `earth` of the Fayum profile (Ptolemais Euergetis and its gardens)
and the rule that paves the path and the record tiles of every surveyed site.

What the excavation reports say (University of Michigan, 1924-35):
  - Two broad main roads ran north and south through the town; the other streets were narrow, meandered and often
    ended blind. Sand blown in from the desert in storms and the debris of daily life piled up, so that the level of
    the streets rose and lower storeys were given up (Gazda 2004, p. 19).
  - Houses filled with blown sand mixed with the rubbish the residents threw out (Landvatter in Wilfong & Ferrara 2014,
    p. 39); the first season found strata of houses separated by layers of sand and rubbish (Kelsey Museum, Karanis).
  - The one paved way reported is at the South Temple: "A paved walk leads to a colonnaded courtyard" (Gazda 2004, p. 34).
  - The mound rises 12 m above the plain on a limestone ridge at the north-eastern rim of the Fayum; the cultivation
    lies at the south (Gazda 2004, p. 1 and Fig. 4).
Nothing in these says that the streets were paved; the earth and sand surface is inferred from them.

What this patch changes (only for `karanis`):
  game.js   profile(): the ground colour (earth) becomes a dusty light brown (#bca27b) instead of #a9a17d; this also
                       reaches the apron round the board and the engine's terrain near it, which take the same value.
            buildGround(): the street (':') and the record tiles are earth and sand (ground material 7), not paving
                       (material 2): the street a paler, sandier tone (#c9ae85) that blends into the ground and runs on
                       over the south exit, which loses the small stone pad that marks exits elsewhere (the floating
                       exit marker stays).
            landscape(): no date palm on the village mound (z < 5); the one to the south-west, towards the fields,
                       stays.
  engine    mhKaranisSite(): the two broad roads were ashlar slabs buried under the mound (so never seen); they become
                       trodden earth and sand (the "rubble, sand and debris" surface) on top of it. Sand drifts along the
                       house fronts and refuse heaps in the streets and at the edges of the village. The paved walk of
                       the South Temple, also buried, is raised onto the mound so that it shows.
Estimates, not measurements: all colours; the number, size and place of the drifts and heaps; the width of the roads
(5 m, as before). The palm kept at the south-west stands for the cultivation, not for a recorded tree.

  python3 tools/patches/patch_karanis_ground.py IN OUT   IN: the standalone mihr-rpg-3d.html, or game.js / mihr3d-engine.js
The patch can be run again on its own output; it stops if a marker or anchor is not found exactly once. It does not
touch the anchors used by patch_regional.py (it only adds its own block after `function profile(zone){`).
"""
import sys

def block(d, name, anchor, body, after=True):
    """Insert body between /*mh-karanis-NAME*/ markers next to anchor; replace the block if it is there already."""
    a, b = b'/*mh-karanis-' + name + b'*/', b'/*mh-karanis-' + name + b'-end*/'
    if a in d:
        assert d.count(a) == 1 and d.count(b) == 1, ('old block', name)
        i, j = d.index(a), d.index(b) + len(b)
        d = d[:i] + d[j:]
    assert d.count(anchor) == 1, (name, anchor[:70], d.count(anchor))
    k = d.index(anchor) + (len(anchor) if after else 0)
    return d[:k] + a + body + b + d[k:]

def replace(d, name, old, body):
    """Replace old by a marked block; on a second run replace the block itself."""
    a, b = b'/*mh-karanis-' + name + b'*/', b'/*mh-karanis-' + name + b'-end*/'
    new = a + body + b
    if a in d:
        assert d.count(a) == 1 and d.count(b) == 1, ('old block', name)
        i, j = d.index(a), d.index(b) + len(b)
        return d[:i] + new + d[j:]
    assert d.count(old) == 1, (name, old[:70], d.count(old))
    return d.replace(old, new)

EARTH, STREET = b"'#bca27b'", b"'#c9ae85'"

def patch_game(d):
    d = block(d, b'ground', b'  function profile(zone){',
              b"if(zone.id==='karanis'&&!profile.kar){profile.kar=1;try{return Object.assign({},profile(zone),{earth:" + EARTH + b"});}finally{profile.kar=0;}}")
    d = block(d, b'street', b"if((zone.id==='kellis'||zone.id==='district_kellis_courts')&&(ch===':'||paving))withMaterial(7,",
              b"if(zone.id==='karanis'&&(ch===':'||paving||'^v<>'.includes(ch)))withMaterial(7,()=>box(x,-.012,z,1.002,.025,1.002,ch===':'||'^v<>'.includes(ch)?" + STREET + b":" + EARTH + b"));else ",
              after=False)
    d = block(d, b'exit', b"withMaterial(2,()=>box(x,.02,z,.8,.012,.8,p.stone));", b"if(zone.id!=='karanis')", after=False)
    d = block(d, b'palm', b"if(['alluvium','marsh','desert'].includes(p.terrain)&&index%3===0)palm(x+.8,z+.4,1.4+seed*.4,seed);",
              b"if(zone.id==='karanis'&&z<5)continue;", after=False)
    return d

STREETS_OLD = b"  for (const sx of [3.5, 11.5]) i.box(sx, t - .02, -30, l(5), 60, l(.1), Ee('#c9b28c'), U.ashlar); // the two broad streets\n"
STREETS = b"""
  // The streets were never paved (2026-12-08). Two broad roads ran north and south; narrow lanes meandered between the
  // blocks. Blown sand and household rubbish kept raising them (Gazda 2004, 19; Landvatter 2014, 39). Trodden earth and
  // sand on top of the mound; the drifts along the house fronts and the refuse heaps are placed by estimate.
  {
    const top = t - .3 + l(1), road = Ee('#c6ab83'), sand = Ee('#c9af87'), ash = Ee('#8f826e'), ash2 = Ee('#a08f76');
    for (const sx of [3.5, 11.5]) i.box(sx, top - .004, -30, l(5), 60, l(.03), road, U.rubble);   // the two broad roads
    for (const [sx, w0, w1] of [[3.5, -2 + l(4.5), 7.5 - l(4.5)], [11.5, 7.5 + l(4.5), 15.5 - l(4.5)]]) for (let r = 0; r < 6; r++) {
      // sand banked against the house walls on either side of the road (outer side only beside the granary, rows 0-1)
      const outer = sx < 5 ? -1 : 1, side = r < 2 ? outer : ((r + (sx > 5 ? 1 : 0)) % 2 ? 1 : -1), z = -4 - r * 6 + (r % 3 - 1) * .7;
      const x = side < 0 ? w0 + l(.6) : w1 - l(.6);
      for (let k = -1; k <= 1; k++) i.cylinder(x, top - .01, z + k * l(1.3), l(1 - .15 * Math.abs(k)), l(.18), l(.34 + .08 * (r % 3) - .08 * Math.abs(k)), 9, sand, 0, U.rubble);
    }
    for (const [x, z, r, h, c] of [[4.1, -19.6, 1.3, .5, ash], [10.9, -31, 1.5, .6, ash2], [-7, -14, 3.2, 1.3, ash],
      [-6.6, -27.5, 2.4, .95, ash2], [27.4, -8, 2.8, 1.15, ash], [11.9, -7.2, 1.1, .4, ash2]])   // refuse heaps
      i.cylinder(x, top - .01, z, l(r), l(r * .22), l(h), 9, c, 0, U.rubble);
  }
"""
WALK_OLD = b"  i.box(sx + l(20), t - .02, sz, l(16), l(3), l(.1), Ee('#d2c3a0'), U.ashlar);\n"
WALK = b"\n  i.box(sx + l(20), t - .3 + l(1) - .01, sz, l(16), l(3), l(.06), Ee('#d2c3a0'), U.ashlar); // the paved walk to the court (Gazda 2004, 34), on the mound\n"

def patch_engine(d):
    d = replace(d, b'streets', STREETS_OLD, STREETS)
    return replace(d, b'walk', WALK_OLD, WALK)

def within(d, name, probe, fn):
    """Patch one module: inside its <script data-offline-module="..."> of the standalone file, or a module file itself."""
    tag = b'data-offline-module="' + name + b'"'
    if d.count(tag) == 1:
        a = d.index(b'>', d.index(tag)) + 1; b = d.index(b'</script>', a)
        assert d[a:b].count(probe) == 1, (name, 'the module in this file is not the one expected')
        return d[:a] + fn(d[a:b]) + d[b:]
    if d.count(probe) == 1: return fn(d)
    print('note: no', name.decode(), 'in this file'); return d

src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
d = within(d, b'game.js', b'function townLife(zone,p){', patch_game)
d = within(d, b'mihr3d-engine.js', b'function mhKaranisSite(i, t) {', patch_engine)
open(dst, 'wb').write(d)
print('written', dst, len(d))
