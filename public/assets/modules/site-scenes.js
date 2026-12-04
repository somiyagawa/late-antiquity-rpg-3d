
// Underground scenes drawn by the field builder (game.js buildGround) for zones with zone.customScene,
// and the carved or painted panels the 3D engine mounts on their walls (MH_SCENE_RELIEFS, by zone id).
// Units: 1 = one tile = 1.85 m; y up; x to the east of the map, z to the south.
(() => {
  const m = v => v / 1.85;
  const scenes = window.MH_CUSTOM_SCENES = window.MH_CUSTOM_SCENES || {};
  const reliefs = window.MH_SCENE_RELIEFS = window.MH_SCENE_RELIEFS || {};
  // a panel on a vertical plane: axis 'x' = plane x = const (u runs along z), 'z' = plane z = const (u along x);
  // facing gives the side the viewer stands on (+1 / -1)
  function panel(list, kind, axis, at, u0, u1, y0, y1, facing, opt = {}) {
    const P = (u, y) => axis === 'x' ? [at, y, u] : [u, y, at];
    // the viewer's right: looking along -facing
    const rightIsPlus = axis === 'x' ? facing < 0 : facing > 0;
    const [a, b] = rightIsPlus ? [u0, u1] : [u1, u0];
    const corners = [P(a, y0), P(b, y0), P(b, y1), P(a, y1)];
    list.push({kind, corners, w: Math.abs(u1 - u0), h: y1 - y0, opt: {ppm: 220, ...opt}});
  }

  // ---------------------------------------------------------------- Osireion (Frankfort, de Buck & Gunn 1933)
  // Central hall: an island with two rows of five rose-granite pillars (about 2.35 x 2.1 m), granite architraves,
  // a water channel round it, a ledge 0.60 m wide along the red sandstone walls, 17 cells (6 + 6 on the long
  // sides, 2 west, 3 east, each about 1.98 x 2.15 m and 2 m high), stairs of 11 and 12 steps going down 3.15 m.
  // The hall lay long filled with sand sloping from west to east: here the western part is drifted sand.
  scenes.osireion = ({box, cone, quad, withMaterial}) => {
    const red = ['#9c6a55', '#a87561', '#93624e'], gran = ['#b07c72', '#a5726a', '#bb8a7f'], sand = '#c8ad84', water = '#2f5452';
    const top = 0, drop = m(3.15), wallH = m(5.4);
    withMaterial(9, () => {
      box(7.5, -drop - .3, 5, 17, .3, 12, '#4a3c32'); // channel floor
      // walls: north, west and east standing; the south wall is cut away toward the camera
      for (let k = 0; k < 8; k++) box(.5 + k * 2, -drop, .3, 2.02, drop + wallH, .6, red[k % 3]);
      for (let k = 0; k < 8; k++) box(.5 + k * 2, -drop, 9.9, 2.02, drop + .35, .6, red[(k + 1) % 3]);
      for (const x of [-.05, 15.05]) for (let k = 0; k < 5; k++) box(x, -drop, 1.2 + k * 2, .6, drop + wallH, 2.02, red[k % 3]);
      // courses of the sandstone walls
      for (let c = 1; c < 6; c++) box(7.5, -drop + c * (drop + wallH) / 6, .61, 15.4, .02, .02, '#7d5544');
      // ledge along the walls
      box(7.5, -.12, .76, 15, .12, m(.6), '#a07261'); box(.55, -.12, 5, m(.6), .12, 9, '#a07261'); box(14.45, -.12, 5, m(.6), .12, 9, '#a07261');
    });
    // the 17 cells: dark openings at ledge level
    withMaterial(9, () => {
      const cw = m(1.98), ch = m(2.0);
      for (let k = 0; k < 6; k++) { const x = 2.4 + k * 2.15; box(x, 0, .62, cw, ch, .03, '#1c1612'); box(x, ch, .64, cw + .25, .14, .06, '#80594a'); }
      for (let k = 0; k < 3; k++) { const z = 2.6 + k * 2.4; box(14.73, 0, z, .03, ch, cw, '#1c1612'); }
      for (let k = 0; k < 2; k++) { const z = 3.4 + k * 3.2; box(.27, .45, z, .03, ch - .45, cw, '#1c1612'); } // west cells half buried
    });
    // the island and its pillars (monolithic granite: no coursing)
    withMaterial(2, () => {
      box(8.8, -drop, 5, 9.8, drop, 6.6, '#a3766a');
      for (let k = 0; k < 9; k++) box(4.2 + k * 1.15, -.02, 5, 1.13, .02, 6.5, k % 2 ? '#b08376' : '#a77b6f'); // granite paving
    });
    withMaterial(6, () => {
      const rows = [3, 7], cols = [5.0, 7.0, 9.0, 11.0, 13.0];
      for (const z of rows) {
        for (const [k, x] of cols.entries()) box(x, 0, z, m(2.36), wallH - .55, m(2.1), gran[(k + (z > 5 ? 1 : 0)) % 3]);
        box(9.0, wallH - .55, z, 9.4, .55, m(2.3), '#9e6e63'); // architrave
      }
      for (let k = 0; k < 9; k++) box(4.4 + k * 1.15, wallH, (rows[0] + .3) / 2 + .1, 1.12, m(1.6), rows[0] - .2, k % 2 ? '#8f6457' : '#976b5d'); // roofing slabs over the north aisle
      // stairs of 11 and 12 steps down to the water, on the north and south sides of the island
      for (const [z, s, n] of [[1.55, -1, 11], [8.45, 1, 12]]) for (let j = 0; j < n; j++) box(9 + (j - n / 2) * .02, -drop * (j + 1) / n, z + s * j * .035, 1.3, drop / n, .3, j % 2 ? '#a3766a' : '#986c60');
    });
    withMaterial(1, () => { // water in the channel, east of the sand
      box(10.2, -drop * .55, 1.05, 9.8, .02, 1.3, water); box(10.2, -drop * .55, 8.95, 9.8, .02, 1.3, water); box(14.2, -drop * .55, 5, 1.1, .02, 9, water);
    });
    withMaterial(7, () => { // drifted sand from the west entrance, sloping down eastward over the channel
      for (let k = 0; k < 6; k++) { const x = .4 + k * .7, h = -.02 - Math.max(0, k - 3) * .45; box(x, -drop, 5, .72, drop + h, 9.4, k % 2 ? sand : '#c2a67d'); }
      quad([4.5, -.02, .6], [5.6, -drop * .55, .6], [5.6, -drop * .55, 9.4], [4.5, -.02, 9.4], '#bfa27a');
      for (let k = 0; k < 7; k++) cone(1 + k * .5, -.03, 1 + (k * 37 % 80) / 10, .35, .05, .12, '#cdb38b', 7);
    });
    withMaterial(9, () => { // west doorway from the transverse room
      box(-.2, 0, 5, .5, m(2.85), m(2.7) + .3, '#80594a'); box(-.02, 0, 5, .06, m(2.85) - .1, m(2.7), '#15110e');
    });
  };

  // ---------------------------------------------------------------- Kom el-Shoqafa (1st–2nd century AD)
  // Spiral staircase round shaft A (west), the rotunda with its central shaft, the triclinium (north), stairs
  // down to the principal tomb (east): two-column facade with winged disc, antechamber with statue niches,
  // the door with Agathodaimon serpents, the burial chamber with three sarcophagus niches. Sizes estimated.
  scenes.shoqafa = ({box, cone, quad, withMaterial}) => {
    const rock = ['#cbb58f', '#c2ab84', '#d2bd98'], dark = '#1a1511', low = -.9;
    withMaterial(9, () => {
      box(7.5, -1.6, 5, 30, .4, 20, '#4d4034');
      box(3.5, -.25, 4.5, 7, .25, 7.4, '#b9a37d'); // upper floor (rotunda, triclinium)
      box(11.6, low - .25, 5, 8, .25, 4.4, '#ae9874'); // lower floor (tomb)
      // spiral staircase round shaft A, coming down from the street
      for (let j = 0; j < 22; j++) { const a = Math.PI * .5 + j * .33, r = 1.25, x = -.9 + Math.cos(a) * r, z = 5 + Math.sin(a) * r;
        box(x, j * .16 - .05, z, .62, .16, .62, rock[j % 3]); }
      cone(-.9, -.4, 5, .6, .6, 4.2, '#2a221b', 12); // the open shaft
      for (let j = 0; j < 30; j++) { const a = j / 30 * Math.PI * 2; if (Math.sin(a) > .35) continue; box(-.9 + Math.cos(a) * 2.05, -.2, 5 + Math.sin(a) * 2.05, .48, 2.6, .48, rock[j % 3]); }
      // rotunda: ring wall, central shaft with parapet
      for (let j = 0; j < 40; j++) { const a = j / 40 * Math.PI * 2; if (Math.abs(Math.cos(a)) > .93 || (a > 4.3 && a < 5.0)) continue;
        const south = Math.sin(a) > .2; box(4 + Math.cos(a) * 2.55, 0, 5 + Math.sin(a) * 2.2, .5, south ? .55 : 2.3, .5, rock[j % 3]); }
      cone(4, 0, 5, .78, .78, .55, '#c9b38c', 16); cone(4, .55, 5, .82, .82, .06, '#d8c49e', 16); cone(4, .56, 5, .62, .62, .02, dark, 16);
      // triclinium: three couches cut from the rock round the room, the table in the middle
      box(3, 0, .4, 4, 2.3, .5, rock[0]); box(.8, 0, 2, .5, 2.3, 3.6, rock[1]); box(5.2, 0, 2, .5, 2.3, 3.6, rock[2]);
      box(3, 0, 1.05, 3.6, .48, .75, '#bda57f'); box(1.45, 0, 2.2, .75, .48, 2.4, '#bda57f'); box(4.55, 0, 2.2, .75, .48, 2.4, '#bda57f');
      for (const x of [2, 4]) box(x, 0, 3.2, .5, 2.3, .5, rock[1]);
      // stairs down to the tomb
      for (let j = 0; j < 5; j++) box(7 + j * .2, -j * .18 - .05, 5, .22, .05 + (5 - j) * .0, 1.6, rock[j % 3]);
      quad([6.6, 0, 4.2], [8, low, 4.2], [8, low, 5.8], [6.6, 0, 5.8], '#b8a17b');
      for (const z of [3.9, 6.1]) box(7.3, low, z, 1.6, 2.4 - low, .5, rock[2]);
      // walls of the vestibule, antechamber and burial chamber
      box(10, low, 3.35, 2.6, 2.6, .5, rock[0]); box(10, low, 6.65, 2.6, 1.5, .5, rock[0]);
      box(11.1, low, 3.95, .4, 2.6, 1.3, rock[1]); box(11.1, low, 6.05, .4, 2.6, 1.3, rock[1]); box(11.1, low + 1.7, 5, .4, .9, .9, rock[2]);
      box(13.2, low, 3.1, 3.8, 2.4, .5, rock[2]); box(13.2, low, 6.9, 3.8, 1.5, .5, rock[2]);
      box(15.2, low, 5, .5, 2.4, 4.4, rock[0]);
    });
    withMaterial(4, () => {
      // facade: two columns with composite capitals, architrave, pediment
      for (const z of [4.2, 5.8]) { box(8.5, low, z, .38, .2, .38, '#d6c3a0'); cone(8.5, low + .2, z, .15, .14, 1.45, '#dccaa6', 12);
        cone(8.5, low + 1.65, z, .14, .26, .35, '#e0cfad', 12); box(8.5, low + 2.0, z, .46, .08, .46, '#d6c3a0'); }
      box(8.5, low + 2.08, 5, .5, .36, 2.4, '#d6c3a0');
      for (let k = 0; k < 6; k++) { const a = k / 6, b = (k + 1) / 6; quad([8.27, low + 2.44 + .45 * (1 - Math.abs(a * 2 - 1)), 3.8 + a * 2.4], [8.27, low + 2.44 + .45 * (1 - Math.abs(b * 2 - 1)), 3.8 + b * 2.4], [8.27, low + 2.44, 3.8 + b * 2.4], [8.27, low + 2.44, 3.8 + a * 2.4], '#d2bf9b'); }
      for (const z of [3.85, 6.15]) { cone(8.4, low + 2.44, z, .1, .12, .28, '#c2ab84', 8); } // the falcons at the ends of the pediment
      // statue niches with the man and the woman in the antechamber
      for (const [z, s] of [[3.62, 1], [6.38, -1]]) { box(10, low + .3, z, .7, 1.4, .08, dark);
        cone(10, low + .3, z + s * .12, .14, .12, .95, '#e3d6bc', 10); cone(10, low + 1.25, z + s * .12, .09, .08, .18, '#e3d6bc', 10); }
      // sarcophagi in the three niches of the burial chamber, garlands carved on their fronts
      for (const [x, z, w, d] of [[13.2, 3.75, 1.9, .7], [13.2, 6.25, 1.9, .7], [14.55, 5, .7, 1.9]]) {
        box(x, low, z, w, .75, d, '#cdb791'); box(x, low + .75, z, w + .08, .08, d + .08, '#d9c6a2');
        for (let k = 0; k < 3; k++) { const along = w > d; const p = (k - 1) * .55;
          cone(along ? x + p : x - .36, low + .45, along ? (z < 5 ? z + .36 : z - .36) : z + p, .12, .12, .06, '#8f8a5c', 8); }
      }
      // niche frames
      for (const [x, z, w, d] of [[13.2, 3.33, 2.1, .06], [13.2, 6.67, 2.1, .06], [14.93, 5, .06, 2.1]]) box(x, low + .8, z, w, 1.35, d, '#bfa781');
    });
    withMaterial(0, () => { cone(3, .48, 2.2, .3, .3, .05, '#9b7a55', 10); for (const [x, z] of [[2.1, 1.2], [3.9, 1.2]]) cone(x, .48, z, .07, .05, .14, '#a4643e', 8); });
  };
  reliefs.alex_shoqafa = (() => {
    const L = [], low = -.9;
    panel(L, 'wingdisk', 'x', 8.24, 3.85, 6.15, low + 2.1, low + 2.42, -1, {paint: .55, wear: .3});
    panel(L, 'serpent', 'x', 10.88, 3.45, 4.45, low + .1, low + 1.9, -1, {dir: 1, paint: .5, wear: .2});
    panel(L, 'serpent', 'x', 10.88, 5.55, 6.55, low + .1, low + 1.9, -1, {dir: -1, paint: .5, wear: .2});
    panel(L, 'anubisGuard', 'x', 11.32, 3.55, 4.4, low, low + 1.9, 1, {dir: 1, paint: .45, raised: true, wear: .2});
    panel(L, 'anubisGuard', 'x', 11.32, 5.6, 6.45, low, low + 1.9, 1, {dir: -1, paint: .45, raised: true, wear: .2});
    panel(L, 'embalming', 'x', 14.9, 4.05, 5.95, low + .85, low + 2.1, -1, {paint: .55, raised: true, wear: .3});
    panel(L, 'embalming', 'z', 3.37, 12.25, 14.15, low + .85, low + 2.1, 1, {apis: true, paint: .55, raised: true, wear: .3, seed: 3});
    panel(L, 'embalming', 'z', 6.63, 12.25, 14.15, low + .85, low + 2.1, -1, {apis: true, paint: .55, raised: true, wear: .3, seed: 4});
    return L;
  })();
})();

