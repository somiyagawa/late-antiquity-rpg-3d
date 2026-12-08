#!/usr/bin/env python3
"""Egypt and beyond: streets and record squares of earth and sand where no paving is recorded (2026-12-08).

game.js paves every street tile (':') and every record square of a surveyed map (archaeologyRevision) with stone
slabs, and puts a small stone pad on each exit, whatever the place. In the towns and villages of Egypt and on the
desert routes most streets were trodden earth, sand and rubbish; paving is recorded at a few places only (temple
dromoi, Alexandria). This patch keeps paving where a source records it and makes the rest earth and sand, zone by
zone, after the table in streetGround() below (each entry says why). A second round adds towns outside Egypt
(Dura-Europos, Hatra, Taxila). The markers keep the name mh-egypt-* from the first round.

What it changes (only for the zones in the table):
  game.js   streetGround(zone): the table, in a function declared beside buildGround() (hoisted, so profile(),
                       buildGround() and landscape() can all read it).
            profile(): an entry may give its own ground colour (earth) and kind of country (terrain).
            buildGround(): with `street`, the street tiles (':') and the exit tiles become earth and sand (ground
                       material 7) in a paler, sandier tone mixed from the ground colour, and the exits lose their
                       small stone pad (the floating exit marker stays); with `records`, the record squares become
                       plain ground.
            landscape(): with `palms: 0`, no date palms round the board.
Paving that the sources record is left alone (entries without `street`).

  python3 tools/patches/patch_egypt_ground.py IN OUT   IN: the standalone mihr-rpg-3d.html, or game.js alone
The patch can be run again on its own output; it stops if a marker or anchor is not found exactly once. Its blocks
sit next to those of patch_karanis_ground.py and leave them alone; the two can be applied in either order.
"""
import sys

def block(d, name, anchor, body, after=True):
    """Insert body between /*mh-egypt-NAME*/ markers next to anchor; replace the block if it is there already."""
    a, b = b'/*mh-egypt-' + name + b'*/', b'/*mh-egypt-' + name + b'-end*/'
    if a in d:
        assert d.count(a) == 1 and d.count(b) == 1, ('old block', name)
        i, j = d.index(a), d.index(b) + len(b)
        d = d[:i] + d[j:]
    assert d.count(anchor) == 1, (name, anchor[:70], d.count(anchor))
    k = d.index(anchor) + (len(anchor) if after else 0)
    return d[:k] + a + body + b + d[k:]

# One entry per zone. street: 1 = street and exit tiles of earth and sand; records: 1 = record squares of plain
# ground; palms: 0 = no date palms round the board; earth: '#rrggbb' = a ground colour of its own; terrain: the kind
# of country (as in CITY_VISUAL_PROFILES), which also picks the landscape the engine grows round the board.
# Every entry names its evidence in the comment above it (a source, or the game's own record of the place).
TABLE = r"""
      // -- what the sources or the game's own records say directly --
      // The game's own record: the valley road was not paved. The Roman roads of the Eastern Desert were cleared
      // tracks, not paved (Sidebotham & Zitterkopf 1997, BIFAO 97). No palms in the dry wadi.
      wadi_hammamat:{street:1,records:1,palms:0},
      // The game's own record: a layer of abandonment with late Hellenistic and early Roman pottery covered the
      // limestone paving of the temple, so in the third century the ground there was earth and debris.
      heliopolis:{street:1,records:1},
      // Amarna was a ruin long before the third century. The streets of its Military and Police quarter were "some
      // 15 cm. thick with horse manure" (the excavators, quoted by the Amarna Project, Central City); no paving.
      w_amarna:{street:1,records:1},
      // Tebtunis: the dromos was reduced to a slab-paved road about 6 m wide at the end of the first century (IFAO
      // 2015), so the street stays paved; the record squares among the houses become ground.
      tebtunis_town:{records:1},
      // -- inferred: no paving reported, and the streets described elsewhere in Egypt were earth --
      // Ordinary streets: Karanis (sand and rubbish raised them, Gazda 2004, 19), Amheida (a compressed layer of mud,
      // NYU 2010 report, 3), Marina el-Alamein (no street of the houses was slab-paved, Poplawski 2023, 64), Syene
      // (Roman street layers, no paving, Swiss-Egyptian reports 2011-12). Paving belongs to the temple dromos and
      // the colonnaded streets (Davoli 2011, 80; Oxyrhynchus; Hermopolis), which are left as they are.
      // Berenike: trash layers and walking surfaces; flagstones only in one courtyard (Thetis 29, 2025, 16 and 20).
      berenike:{street:1,records:1},
      // Myos Hormos: no paving reported; a port like Berenike on the same coast.
      myoshormos:{street:1,records:1},district_myoshormos_quay:{street:1,records:1},
      // Syene: Roman street layers without paving (Swiss-Egyptian mission, seasons 11 and 12).
      elephantine_q_syene:{street:1,records:1},
      // The Marmarican coast: Marina el-Alamein, a town on the same coast, had no slab-paved street in its houses.
      w_paraetonium:{street:1,records:1},w_catabathmus:{street:1,records:1},
      // Ptolemais Euergetis (Arsinoe): no paving reported for its streets. Its ground had the olive of the Fayum
      // gardens, which reads as a lawn; a town mound of mud brick and dust is browner (the colour is an estimate).
      fayum:{street:1,records:1,earth:'#b9a17c'},
      // The edge of the desert west of Memphis, where the game's record speaks of sand.
      memphis_q_west:{street:1,records:1},
      // Scetis is shown before the monks settled (the game's own note): natron flats and lakes, no town.
      scetis:{street:1,records:1},
      // Mons Porphyrites: a quarry camp in the mountains, reached by the cleared tracks of the Eastern Desert; the
      // stone-built road up to the quarries is a landmark of its own. No palms in the dry mountains (an estimate).
      // It took the profile of Thebes (Nile alluvium), so the engine grew Nile fields, reeds and palms round it; the
      // game's own record and the engine's site place it in "the purple-red mountains of the Eastern Desert".
      mons_porphyrites:{street:1,records:1,palms:0,terrain:'desert'},
      // -- the kind of country only (fourth round, 2026-12-08) --
      // The temples between Thebes and Aswan, and the Nile road past them, took the profile of Elephantine (granite),
      // so the engine set them among the granite boulders and dunes of the First Cataract. The granite of the Red Sea
      // Hills reaches the Nile only at Aswan, where it forms the First Cataract (Harrell & Storemyr 2009, NGU Special
      // Publication 12, 8); the valley walls are limestone as far south as Esna and sandstone from Esna south
      // (Harrell 2016, JAEA 1, 11). Gebelein, Esna, Edfu and Kom Ombo stand by the river on its floodplain, as Thebes
      // does, so they take its kind of country, alluvium. The desert road to Berenike crosses the mountains of the
      // Eastern Desert and is left as it is; so are Elephantine, Syene, Philae and the cataract road.
      road_thebes_aswan:{terrain:'alluvium'},
      gebelein_hathor:{terrain:'alluvium'},gebelein_shrine:{terrain:'alluvium'},
      esna_temple:{terrain:'alluvium'},esna_hypostyle:{terrain:'alluvium'},
      edfu_temple:{terrain:'alluvium'},edfu_court:{terrain:'alluvium'},edfu_inner_hall:{terrain:'alluvium'},
      edfu_barque_sanctuary:{terrain:'alluvium'},
      komombo_temple:{terrain:'alluvium'},komombo_halls:{terrain:'alluvium'},
      // -- outside Egypt (added 2026-12-08, second round) --
      // Dura-Europos: the side streets were "a thin layer of beaten earth and ashes" on the bedrock, later "beaten
      // earth, plaster refuse, and ash" (Yale Preliminary Report VI, 1936, 5, 6, 28). Nothing is said of the surface
      // of the Main Street; that it too was earth is inferred.
      dura:{street:1,records:1},district_dura_courts:{street:1,records:1},
      // Hatra fell in 240/41 and lay deserted (the game's own record); Andrae could only guess its streets from
      // hollows in the ground (Hatra I, 1908, 7-8). No paving reported.
      w_hatra:{street:1,records:1},
      // Taxila: the main streets of Sirkap "had to serve as water courses during the rainy seasons" and were kept
      // free of debris (Marshall, Taxila I, 1951, 91 and 139); no paving reported (pebbles only in the older Bhir
      // Mound, p. 90). The Kushan town is taken to be like it (an inference).
      w_taxila:{street:1,records:1},
"""

FN = (r"""
  // Streets and record squares that were not paved, in Egypt and beyond (patch_egypt_ground.py, 2026-12-08). Declared as a
  // function, so it can be called before this point of the script has run; the table is built on first use.
  function streetGround(zone){
    const t=streetGround.t||(streetGround.t={""" + TABLE + r"""    });
    return zone&&t[zone.id]||null;
  }
  // The street: the ground colour mixed a third of the way toward pale sand.
  function streetTone(p){
    const a=parseInt(String(p.earth).slice(1),16),b=0xe9dcc0,m=s=>Math.round(((a>>s)&255)+(((b>>s)&255)-((a>>s)&255))*.32);
    return '#'+[16,8,0].map(s=>m(s).toString(16).padStart(2,'0')).join('');
  }
""").encode()

def patch_game(d):
    d = block(d, b'table', b'  function buildGround(zone) {', FN, after=False)
    d = block(d, b'ground', b'  function profile(zone){',
              b"{const g=streetGround(zone);if(g&&(g.earth||g.terrain)&&!profile.egy){profile.egy=1;try{return Object.assign({},profile(zone),g.earth?{earth:g.earth}:{},g.terrain?{terrain:g.terrain}:{});}finally{profile.egy=0;}}}")
    d = block(d, b'street', b"if((zone.id==='kellis'||zone.id==='district_kellis_courts')&&(ch===':'||paving))withMaterial(7,",
              b"if(streetGround(zone)?.street&&(ch===':'||'^v<>'.includes(ch)))withMaterial(7,()=>box(x,-.012,z,1.002,.025,1.002,streetTone(p)));"
              b"else if(streetGround(zone)?.records&&lm&&ch!==':')withMaterial(7,()=>box(x,-.012,z,1.002,.025,1.002,p.earth));else ",
              after=False)
    d = block(d, b'exit', b"withMaterial(2,()=>box(x,.02,z,.8,.012,.8,p.stone));", b"if(!streetGround(zone)?.street)", after=False)
    d = block(d, b'palm', b"if(['alluvium','marsh','desert'].includes(p.terrain)&&index%3===0)palm(x+.8,z+.4,1.4+seed*.4,seed);",
              b"if(streetGround(zone)?.palms===0)continue;", after=False)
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

src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
d = within(d, b'game.js', b'function townLife(zone,p){', patch_game)
open(dst, 'wb').write(d)
print('written', dst, len(d))
