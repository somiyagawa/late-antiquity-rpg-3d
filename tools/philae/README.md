# tools/philae — the temple of Isis at Philae from its plates

How `tools/patches/philae-temple.js` was made (2026-12-09). Run in this folder.

1. `plan_mask.png`: the walls, pylons and columns of the temple traced from Description de l'Égypte, Antiquités I,
   pl. 3 (NYPL image 1267834, `https://images.nypl.org/index.php?id=1267834&t=g`); `cols.json`: the columns found in it.
2. `extract.py` → `philae-plan.json`: the mask in metres (scaled by the second pylon, 31.5 m = 21.7 px/m), in a frame whose
   origin is the middle of the outer face of the first pylon (x east, z toward the viewer); walls cut into rectangles.
3. `textures3.py` → `textures3.json` (not kept in git): the plate textures. Needs the plates in `$PLATES`
   (`lep4/04090520.jpg`, `lep4/04090510.jpg` from the ULB Halle Lepsius images, `de/g_1267835.jpg`). Each face is a model
   trapezoid and the matching outline on the plate; the outlines were read off gridded crops of the plates.
4. `gen_philae.py ../patches/philae-temple.js`: data (plan, heights with their sources, plates) + `philae-temple.code.js`.
5. `make_i18n.py`: `../patches/philae-temple-i18n.json` from `i18n_src.json` (run after the patch is applied to
   `public/assets/modules/monument-sites.js`, so that every key is checked against the game text).

Sources of the heights: pl. 6 fig. 7 (first pylon, 60.3 px/m), pl. 6 fig. 6 (east gallery and second pylon, 60.95 px/m,
toises), pl. 20 (birth house, 85.8 px/m), pl. 3 section (hall and inner rooms). Estimates: the batter of the pylons,
the gate of the second pylon, the roofs of the eastern rooms, the screen walls left out.
