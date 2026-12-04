// The twin capital on the Tigris, mid-3rd century. Documented: Veh-Ardashir, founded by Ardashir I, an almost
// circular city of about 700 ha (diameter ~3 km, derived), unbaked mud-brick walls 10 m thick built in straight
// segments of 30–35 m with elongated semicircular towers at the joints (original height, gates, moat unknown);
// its south-western quarter still open ground with wells and ovens in this period. Seleucia, abandoned around
// AD 200: a ruined grid city of about 550 ha with the theatre mound of Tell 'Umar (94 x 79 m, 13 m high).

// w_seleucia: the wall of Veh-Ardashir to the north, the ruins of Seleucia to the west.
function mhVehArdashirSite(i, t) {
  const R = 1500, rr = l(R), cx = 6, cz = -rr - 9;
  mhRoundWall(i, cx, t, cz, R, Math.PI / 2 - .004, Math.PI / 2 + .55, 11, 10, 32, 4, [{at: Math.PI / 2 + .012, w: 12}]);
  const mud = Ee('#a08866'), mud2 = Ee('#8e7757'), ruin = Ee('#b49e7c');
  for (let k = 0; k < 9; k++) { const j = Jt(k, 3); // inside the wall: open ground with wells, ovens and a few houses
    const hx = -4 + k * 2.6, hz = -16 - j * 10;
    if (k % 3 === 0) i.box(hx, t, hz, l(10), l(10), l(3.5 + j * 2), k % 2 ? mud : mud2, U.brick, mud);
    else { i.cylinder(hx, t, hz, l(1.1), l(1.1), l(.7), 10, mud2, 0, U.brick); i.cylinder(hx + l(3), t, hz + l(2), l(.9), l(.5), l(1.3), 8, Ee('#8a5a3c'), 0, U.brick); }
  }
  // Seleucia: the grid of streets with ruined blocks, roofless and half buried
  for (let a = 0; a < 6; a++) for (let b = 0; b < 4; b++) {
    const bx = -10 - a * l(80), bz = -4 + b * l(40), j = Jt(a * 7 + b, 9);
    for (const [dx, dz, w, d] of [[0, -l(15), l(70), l(1.2)], [0, l(15), l(70), l(1.2)], [-l(35), 0, l(1.2), l(30)], [l(35), 0, l(1.2), l(30)]])
      if (Jt(a + b * 3 + dx, 5) > .25) i.box(bx + dx, t - .05, bz + dz, w, d, l(.6 + j * 1.8), ruin, U.rubble);
  }
  // Tell 'Umar: the theatre mound, its cavea open to the east
  const ux = -44, uz = 4;
  i.frustum(ux, t - .05, uz, l(94), l(79), l(40), l(30), l(13), Ee('#b9a17b'), U.rubble, Ee('#c2aa83'), U.rubble);
  for (let r = 0; r < 8; r++) for (let a = 0; a < 10; a++) { const a0 = -Math.PI / 2 + Math.PI * a / 10, a1 = -Math.PI / 2 + Math.PI * (a + 1) / 10, rad = l(10 + r * 2.5), y = t + l(2 + r * 1.3);
    i.quad([ux + Math.cos(a0) * rad, y, uz + Math.sin(a0) * rad], [ux + Math.cos(a1) * rad, y, uz + Math.sin(a1) * rad], [ux + Math.cos(a1) * (rad + l(2.5)), y + l(.05), uz + Math.sin(a1) * (rad + l(2.5))], [ux + Math.cos(a0) * (rad + l(2.5)), y + l(.05), uz + Math.sin(a0) * (rad + l(2.5))], Ee('#cbb48e'), [ux, y - 5, uz], U.rubble); }
  return {height: l(13), prim: null};
}

// v13_ctes_river: the Tigris at the landing with round hide boats, a raft on skins and river ships; the far bank
// with palms. The river's width here is estimated (no source gives it).
function mhTigrisLandingSite(i, t) {
  const x0 = 13.5, W = l(230);
  mhRiver(i, t, x0, x0 + W, -120, 130);
  for (const [x, z, d] of [[16, 2, 3.2], [19, 6.5, 2.8], [24, -3, 3.4], [31, 9, 3], [45, 1, 3.2]]) mhQuffa(i, x, t, z, d);
  mhKelek(i, 27, t, 3, 9, 5.5); mhKelek(i, 52, t, 12, 8, 5);
  mhRiverShip(i, 38, t, -6, 18, 1); mhRiverShip(i, 70, t, 14, 15, -1);
  const far = x0 + W + 2, bank = Ee('#b49e7c');
  i.box(far + 20, t - .05, 5, 40, 250, l(1.5), bank, U.rubble);
  for (let k = 0; k < 24; k++) { const j = Jt(k, 4), px = far + 3 + j * 25, pz = -110 + k * 10;
    i.cylinder(px, t, pz, l(.28), l(.22), l(11 + j * 4), 6, Ee('#6b5236'), 0, U.ashlar); i.cylinder(px, t + l(10 + j * 4), pz, l(3.4), l(.3), l(2.4), 9, Ee('#5f6d3d'), j, U.rubble); }
  return {height: l(12), prim: null};
}

// ctesiphon: the walls of the east-bank city (Ammianus mentions their circuit; their line and size are estimated).
function mhCtesiphonWallSite(i, t) {
  const R = 1800, rr = l(R), cx = 12 + rr + 6, cz = 5;
  mhRoundWall(i, cx, t, cz, R, Math.PI - .35, Math.PI + .35, 13, 9, 34, 4.2, [{at: Math.PI, w: 14}]);
  return {height: l(14), prim: null};
}
