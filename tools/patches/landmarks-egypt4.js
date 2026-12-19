// Egyptian landmarks, fourth batch (2026-12-06).
// Antinoopolis (the arch toward the Nile, the colonnaded streets, the four columns of Severus Alexander, the theatre),
// Memphis (temple of Ptah: West Hall, south gate, colossi, alabaster sphinx), Panopolis (the great temple that
// Ibn Jubayr described, with the colossi of Meritamun and Ramesses II), Siwa (Aghurmi at true scale, Umm Ubayda).
// Measurements in metres. What is recorded:
//   Antinoopolis: streets 16 m wide with porticoes 2 m deep (Doric); cardo 1622 m, decumanus 1014 m (both shortened here);
//     the arch toward the Nile has three arched openings, each with a window above it, small Corinthian pilasters
//     and granite columns standing before them (Description de l'Egypte; P. Lucas 1714). Its size is an estimate.
//   Memphis: two statues of 25 cubits before the west propylaia (Herodotus 2.121); a colossus of 12.88 m (found 1820);
//     the alabaster sphinx 8 m long and 4 m high. Size of the West Hall and of the gate: estimates; the enclosure is reduced.
//   Panopolis: Meritamun about 11 m; Ibn Jubayr (1183): 220 x 160 cubits, forty columns besides the walls (figures quoted
//     from memory of the text discussed by Sauneron, BIFAO 51; to be checked). Plan and facing of the temple: estimates.
//   Siwa: Aghurmi about 30 m high; a court of about 22 x 11 m before the temple, then two halls and the sanctuary.
const MH_LANDMARK_DIMS4 = {
  antinoe: {street: 16, walk: 2, colH: 5.2, bay: 3.2, arch: {W: 20, H: 12.5, T: 5.5, rise: 3}, severus: 13},
  memphis: {colossus: 13.1, south: 12.88, sphinx: 8},
  panopolis: {L: 119, W: 86, meritamun: 11, ramesses: 10},
  siwa: {H: 30, rx: 62, rz: 40, court: [22, 11], temple: [14, 22, 8]}
};
MH_RELIEF_SITES.panopolis = {kings: ['ramesses2'], gods: ['min', 'isis', 'horus']};

// A street with a portico on each side, running from z0 northward to z1 (z0 > z1), centred on cx.
// o.road = width between the two rows of columns, o.walk = depth of each portico, o.gaps = [[za, zb]] left open (crossings).
function mhColonnadeStreet(i, t, cx, z0, z1, o = {}) {
  const st = Ee(o.stone || '#d9cdb4'), st2 = Ee(o.stone2 || '#c6b99c'), roof = Ee('#a8573d'), wall = Ee('#d3c6a8'), dark = Ee('#2f2822'), pave = Ee('#c4b99f');
  const hw = l(o.road || 12) / 2, pw = l(o.walk || 2), ch = l(o.colH || 5.2), bay = l(o.bay || 3.2), n = Math.max(1, Math.round((z0 - z1) / bay)), gaps = o.gaps || [];
  const open = z => gaps.some(g => z < g[0] && z > g[1]);
  i.box(cx, t - .03, (z0 + z1) / 2, 2 * hw + 2 * pw, z0 - z1, .1, pave, U.ashlar);
  for (const s of [-1, 1]) {
    const x = cx + s * hw, xb = x + s * pw, runs = [];
    let run = null;
    for (let k = 0; k <= n; k++) { const z = z0 - k * bay;
      if (open(z)) { if (run) runs.push(run); run = null; continue; }
      mhOrderColumn(i, x, t + .06, z, ch, o.order || 'doric', st, st2, 8);
      if (run) run[1] = z; else run = [z, z]; }
    if (run) runs.push(run);
    for (const [a, b] of runs) { if (a - b < bay * .5) continue;
      const zm = (a + b) / 2, L = a - b + l(.9), top = t + .06 + ch;
      i.box(x, top, zm, l(.9), L, l(1.1), st, U.ashlar, st2);
      i.under(x, top, zm, l(.9), L, st2.map(v => v * .85), U.ashlar);
      i.quad([x - s * l(.3), top + l(1.12), a + .2], [x - s * l(.3), top + l(1.12), b - .2], [xb + s * l(.2), top + l(1.75), b - .2], [xb + s * l(.2), top + l(1.75), a + .2], roof, [x + s * pw / 2, t, zm], U.brick);
      i.box(xb + s * l(.5), t - .05, zm, l(1), L, ch + l(1.85), wall, U.ashlar, st2);
      for (let z = a - bay * 1.5; z > b; z -= bay * 3) i.quad([xb - s * .02, t + .08, z - l(.8)], [xb - s * .02, t + .08, z + l(.8)], [xb - s * .02, t + l(2.9), z + l(.8)], [xb - s * .02, t + l(2.9), z - l(.8)], dark, [xb + s * 3, t, z], U.dark);
    }
  }
}

// Antinoopolis: the arch at the river end of the east-west street. Built at the origin, front toward +z.
function mhAntinoeArch(i, t) {
  const A = MH_LANDMARK_DIMS4.antinoe.arch, st = Ee('#dccfb2'), st2 = Ee('#c5b795'), dark = Ee('#2b241d'), gran = Ee('#a9796c'), capc = Ee('#e6dcc4');
  const W = l(A.W), H = l(A.H), T = l(A.T), zf = T / 2, ops = [[0, 4.6, 5], [-6.1, 2.7, 3.4], [6.1, 2.7, 3.4]];
  i.box(0, t - .03, 0, W + l(6), T + l(9), .1, Ee('#c4b99f'), U.ashlar);
  mhArchWall(i, 0, t, 0, A.W, A.H, A.T, ops, st, U.ashlar, st2);
  for (const f of [1, -1]) {
    const z = f * (zf + .012), win = (x, y0, w, h) => i.quad([x - w / 2, t + y0, z], [x + w / 2, t + y0, z], [x + w / 2, t + y0 + h, z], [x - w / 2, t + y0 + h, z], dark, [x, t + y0, 0], U.dark);
    win(0, l(8.1), l(2.4), l(1.8)); win(-l(6.1), l(5.7), l(1.5), l(1.5)); win(l(6.1), l(5.7), l(1.5), l(1.5));   // a window over each opening
    for (const o of ops) mhArchRim(i, l(o[0]), t, f * (zf + .04), o[1], o[2], st2, .42);
    i.box(0, t + l(10.4), f * (zf + l(.12)), W + l(.2), l(.24), l(.3), st2, U.ashlar);                          // architrave line
    for (const x of [-8.7, -3.55, 3.55, 8.7]) {
      i.box(l(x), t, f * (zf + l(.14)), l(.95), l(.28), l(9.5), st, U.ashlar, st2);                             // pilaster
      i.box(l(x), t + l(9.5), f * (zf + l(.17)), l(1.2), l(.34), l(.9), capc, U.ashlar);
      const zc = f * (zf + l(1.45));                                                                            // granite column on its pedestal
      i.box(l(x), t, zc, l(1.5), l(1.5), l(2.3), st2, U.ashlar, st);
      mhOrderColumn(i, l(x), t + l(2.3), zc, l(8.1), 'corinthian', gran, capc, 10);
      i.box(l(x), t + l(10.4), f * (zf + l(.9)), l(1.7), l(2.2), l(2.1), st, U.ashlar, st2);                    // the entablature breaks forward over it
    }
  }
  i.box(0, t + H, 0, W + l(.9), T + l(.9), l(.45), st2, U.ashlar, st);
  mhGable(i, 0, t + H + l(.45), 0, W + l(.9), T + l(.7), l(A.rise), st2, st);
  return {height: H + l(.45 + A.rise), prim: null};
}

// One of the four honorific columns at the crossing of the two main streets (bases inscribed for Severus Alexander).
function mhSeverusColumn(i, x, t, z) {
  const st = Ee('#ddd0b4'), st2 = Ee('#c6b896'), capc = Ee('#e6dcc4'), H = l(MH_LANDMARK_DIMS4.antinoe.severus);
  i.box(x, t, z, l(2.8), l(2.8), l(.5), st2, U.ashlar);
  i.box(x, t + l(.5), z, l(2.1), l(2.1), l(2.5), st, U.ashlar, st2);
  i.box(x, t + l(3), z, l(2.5), l(2.5), l(.35), st2, U.ashlar);
  mhOrderColumn(i, x, t + l(3.35), z, H - l(3.35), 'corinthian', st, capc, 12);
  i.box(x, t + H, z, l(1.5), l(1.5), l(.35), st2, U.ashlar);
  i.cylinder(x, t + H + l(.35), z, l(.36), l(.3), l(1.55), 8, capc, 0, U.ashlar);                               // a statue
  i.cylinder(x, t + H + l(1.9), z, l(.17), l(.17), l(.34), 8, capc, 0, U.ashlar);
}
// The streets of Antinoopolis in a frame where the arch stands at the origin and the east-west street runs toward -z.
function mhAntinoeStreets(i, t) {
  const D = MH_LANDMARK_DIMS4.antinoe, o = {road: D.street - 2 * D.walk, walk: D.walk, colH: D.colH, bay: D.bay};
  const r = mhAntinoeArch(i, t);
  mhColonnadeStreet(i, t, 0, -l(9), -l(330), {...o, gaps: [[-l(159), -l(181)]]});
  i.box(0, t - .03, -l(170), l(24), l(24), .1, Ee('#c4b99f'), U.ashlar);
  mhXf(i, 0, -l(170), Math.PI / 2, q => mhColonnadeStreet(q, t, 0, l(140), -l(150), {...o, gaps: [[l(11), -l(11)]]}));
  return r;
}
function mhAntinoeCross(i, t) {
  for (const a of [-1, 1]) for (const b of [-1, 1]) mhSeverusColumn(i, a * l(9.4), t, -l(170) + b * l(9.4));
  return {height: l(MH_LANDMARK_DIMS4.antinoe.severus + 2.6), prim: null};
}

// Turns a rose-granite colossus into a limestone one (everything added to the mesh since "from").
const mhLimestone = (b, from) => mhTint(b, from, (r, g, c) => { const v = (r + g + c) / 1.62; return [.9 * v, .87 * v, .79 * v]; });
// A standing colossus of a queen (Meritamun at Akhmim): sheath dress, heavy wig, modius and two tall plumes.
function mhQueenColossus(i, x, t, z, hm) {
  const H = l(hm), st = Ee('#ece5d3'), st2 = Ee('#d8cfba'), wig = Ee('#cdc4b0');
  i.box(x, t, z, H * .3, H * .4, H * .075, st2, U.ashlar);
  const y = t + H * .075;
  i.box(x, y, z - H * .13, H * .17, H * .08, H * .78, st2, U.ashlar);                       // back pillar
  i.box(x, y, z + H * .02, H * .15, H * .2, H * .025, st, U.ashlar);                        // feet
  i.cylinder(x, y, z, H * .07, H * .098, H * .36, 12, st, 0, U.ashlar);                     // ankles to hips
  i.cylinder(x, y + H * .36, z, H * .098, H * .074, H * .12, 12, st, 0, U.ashlar);          // hips to waist
  i.cylinder(x, y + H * .48, z, H * .074, H * .104, H * .15, 12, st, 0, U.ashlar);          // breast and shoulders
  i.box(x + H * .125, y + H * .3, z, H * .05, H * .06, H * .32, st, U.ashlar);              // right arm at the side
  i.box(x - H * .125, y + H * .46, z, H * .05, H * .06, H * .16, st, U.ashlar);             // left arm, bent
  i.box(x - H * .055, y + H * .47, z + H * .085, H * .13, H * .05, H * .045, st, U.ashlar); // the hand with the flail on the breast
  i.cylinder(x, y + H * .63, z, H * .036, H * .036, H * .04, 10, st, 0, U.ashlar);          // neck
  i.cylinder(x, y + H * .66, z + H * .012, H * .05, H * .056, H * .095, 12, st, 0, U.ashlar);  // head
  i.box(x, y + H * .56, z - H * .035, H * .2, H * .1, H * .2, wig, U.ashlar);               // the wig behind the head
  for (const s of [-1, 1]) i.box(x + s * H * .078, y + H * .53, z + H * .03, H * .045, H * .05, H * .15, wig, U.ashlar);  // its lappets
  i.cylinder(x, y + H * .755, z, H * .06, H * .068, H * .045, 14, st2, 0, U.ashlar);        // modius
  i.box(x, y + H * .8, z, H * .11, H * .025, H * .125, st, U.ashlar);                       // the two plumes
  return {height: H, prim: null};
}

// Memphis: the temple of Ptah seen from the town. The West Hall (pylon and hypostyle of Ramesses II) looks west;
// the south gate with its colossi and the alabaster sphinx face the town. World coordinates.
// Petrie, Memphis I (1909), pp. 5–6 and pl. II, excavated the south half of the West Hall: the west front and its
// passages do not share the hall's alignment, the wall basements include re-used pyramid casing, and inverted red-
// granite casing blocks served as column bases. Smith, Jeffreys and Malek, JEA 69 (1983), pp. 37–39, measure the
// hall axis about 6 degrees east of the west enclosure wall. The 2015–16 MSCD survey (Final Report, pp. 23–25,
// plate 8) confirms a dense "forest" of columns and records red-granite pylons, basalt door/hall casing and re-used
// Fifth–Eighteenth Dynasty stone. How high the West Hall still stood, and whether it was serving cult in Adda's
// mid-third century, are not recorded. The standing superstructure remains a conservative visual reconstruction;
// the skew, material changes, re-used bases and worn floor are the archaeologically controlled details.
const MH_PTAH_TEMPLE = {name: 'メンフィスのプタハ神殿', stone: '#d9c9a4', stone2: '#c3b088', capital: '#dfcda6',
  pylon: {w: 74, h: 21, t: 10, gate: 8, batter: 4.5},
  hall: {W: 62, D: 44, H: 12.5, nx: 8, nz: 4, colH: 10.5, colR: 1.25, kind: 'bud', nave: {w: 8, n: 4, adj: 5, colH: 15, colR: 1.6, H: 17.5}},
  inner: [{W: 54, D: 34, H: 10.5}, {W: 44, D: 40, H: 9.5}]};

// Archaeological detail over the generic standing reconstruction. Local front is +z;
// all dimensions other than the measured 6-degree skew and the excavated material changes are estimates.
function mhMemphisWestHallEvidence(i, t) {
  const granite=Ee('#9b665b'), granite2=Ee('#b17b6c'), basalt=Ee('#4d4b48');
  const limestone=Ee('#d3c5a9'), pale=Ee('#e0d6bf'), silt=Ee('#8a7659');
  let seed=1909;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);

  // The excavated approach and hall floor: offset courses, worn centre and darker flood/silt seams.
  for(let row=0;row<16;row++){
    const za=l(8-row*4), zb=za-l(3.94), shift=row%2?l(2.25):0;
    for(let x=-34+shift;x<34;x+=4.5){
      const xa=Math.max(-34,x), xb=Math.min(34,x+4.42);
      if(xb<=xa)continue;
      const y=t+.018+.018*rand(), col=(row>2&&Math.abs(xa+xb)<10?silt:limestone).map(v=>v*(.91+.13*rand()));
      i.quad([l(xa),y,za],[l(xb),y,za],[l(xb),y,zb],[l(xa),y,zb],col,[0,t-3,za],U.ashlar);
    }
  }

  // A thin visible skin distinguishes Petrie's red-granite pylon from the limestone temple model.
  // The central basalt pieces are door casing, not an invented black-granite monument.
  for(const s of [-1,1]){
    const x0=l(s<0?-37:-4), x1=l(s<0?-4:37), z=.018;
    i.quad([x0,t,z],[x1,t,z],[x1-s*l(3.6),t+l(20.7),z-l(2.7)],[x0+s*l(3.6),t+l(20.7),z-l(2.7)],
      granite,[0,t+l(8),l(10)],U.granite);
    i.box(s*l(5.05),t+.02,.035,l(1.55),l(.24),l(12.8),basalt,U.bedrock,granite2);
    i.box(s*l(18.5),t+.02,-l(10.25),l(24.3),l(.42),l(1.55),basalt,U.bedrock,granite2);
  }
  i.box(0,t+l(12.62),.04,l(11.7),l(.3),l(1.08),basalt,U.bedrock,granite2);

  // Petrie found inverted red-granite pyramid casing blocks used as column bases. Their exact assignment is
  // disputed, so repeat the constructional fact without inscriptions or a claimed quarry/king.
  const xs=[-26,-18,-10,-4,4,10,18,26], zs=[-15,-25,-35,-45];
  for(let rz=0;rz<zs.length;rz++)for(let cx=0;cx<xs.length;cx++){
    const central=Math.abs(xs[cx])===4, w=l(central?3.7:3.05), h=l(.5);
    i.frustum(l(xs[cx]),t+.015,l(zs[rz]),w,w,w+l(.42),w+l(.42),h,
      (cx+rz)%3?granite:granite2,U.granite);
    i.box(l(xs[cx]),t+h,l(zs[rz]),w+l(.22),w+l(.22),l(.16),basalt,U.bedrock,granite);
  }

  // A small cut at the southern pylon foot makes the documented re-use legible: red casing below, pale pyramid
  // casing inside the rubble core. These exposed positions and the chipped profiles are a third-century estimate.
  for(let r=0;r<3;r++)for(let k=0;k<5-r;k++){
    const x=l(-33.8+k*1.75+r*.82), y=t+l(.14+r*.72), z=l(-.18-r*.21);
    const c=(r===0&&k<3)?granite2:(k+r)%2?pale:limestone;
    i.frustum(x,y,z,l(1.68),l(1.18),l(1.54),l(1.04),l(.67),c,r?U.ashlar:U.granite);
  }
}
function mhMemphisPtah(i, t) {
  const D = MH_LANDMARK_DIMS4.memphis, st = Ee('#d9c9a4'), st2 = Ee('#c3b088'), gx = l(14), gz = -l(43);
  mhXf(i, -l(72), -l(105), Math.PI / 2, q => {
    // Rotate the West Hall against the enclosure, following Petrie's taped-offset plan. The colossi share the
    // reconstructed entrance axis; their original relation to the skew and their third-century survival are unknown.
    mhXf(q,0,0,Math.PI/30,r=>{
      Jy(r, 0, t, 0, MH_PTAH_TEMPLE);
      mhMemphisWestHallEvidence(r,t);
      for (const s of [-1, 1]) carveLuxorColossus(r, s * l(11), t, l(6.5), l(D.colossus), true);
    });
  });
  mhMudEnclosure(i, 0, t, -l(105), 230, 124, 9, 8, [{side: 's', at: (14 + 115) / 230, w: 13}, {side: 'w', at: .5, w: 16}], '#8f7a5c');
  mhEgyptGate(i, gx, t, gz, 15, 12.5, 8, 4.6, 8.6, st, st2, true);
  const from = i.c.length;
  for (const s of [-1, 1]) carveLuxorColossus(i, gx + s * l(10), t, gz + l(8), l(D.south), true);
  mhLimestone(i, from);                                                                       // the colossus found in 1820 is of limestone
  mhSphinx(i, gx - l(19), t, gz + l(19), D.sphinx, 1, false, '#ebe3cf');
  i.box(gx, t - .03, gz + l(22), l(8), l(36), .09, Ee('#c9bb9a'), U.ashlar);
  return {height: l(21), prim: null};
}

// Panopolis: the great temple (front toward +z) with the two colossi before its gate.
const MH_MIN_TEMPLE = {name: 'パノポリスのミン大神殿', stone: '#dccba6', stone2: '#c5b28a', capital: '#e0cea8',
  pylon: {w: 86, h: 25, t: 12, gate: 9, batter: 5},
  hall: {W: 80, D: 52, H: 19, nx: 8, nz: 5, colH: 17, colR: 1.85, kind: 'open'},
  inner: [{W: 72, D: 30, H: 14}, {W: 60, D: 25, H: 12}]};
function mhPanopolisTemple(i, t, cx, z0) {
  const D = MH_LANDMARK_DIMS4.panopolis;
  Jy(i, cx, t, z0, MH_MIN_TEMPLE);
  mhQueenColossus(i, cx + l(11.5), t, z0 + l(7), D.meritamun);
  const from = i.c.length;
  carveLuxorColossus(i, cx - l(11.5), t, z0 + l(7), l(D.ramesses), false);
  mhLimestone(i, from);
  i.box(cx, t - .03, z0 + l(11), l(9), l(20), .09, Ee('#c9bb9a'), U.ashlar);
  return {height: l(25), prim: null};
}

// Siwa: the rock of Aghurmi with the temple of the oracle on its north-western edge, looking south.
function mhSiwaAghurmi(i, t, cx, cz) {
  const D = MH_LANDMARK_DIMS4.siwa, H = l(D.H), rx = l(D.rx), rz = l(D.rz), N = 34;
  const strata = ['#b89d76', '#cbb289', '#c1a77f', '#d3ba91', '#c5ac84', '#d7c098'].map(c => Ee(c));
  const prof = [[0, 1.22], [.1, 1.07], [.22, 1], [.45, .975], [.7, .955], [.9, .94], [1, .925]];
  const out = a => 1 + .09 * Math.sin(2 * a + .7) + .06 * Math.cos(3 * a - .4) + .035 * Math.sin(5 * a + 1.1) + .02 * Math.sin(9 * a);
  const pt = (k, j) => { k %= N; const a = k * 2 * Math.PI / N, [v, r] = prof[j], f = r * out(a) * (1 + (j > 1 && j < 6 ? .014 * Math.sin(k * 2.3 + j * 1.7) : 0));
    return [cx + Math.cos(a) * rx * f, t + v * H + (j && j < 6 ? Math.sin(a * 3 + j) * l(.5) : 0), cz + Math.sin(a) * rz * f]; };
  const mid = [cx, t + H * .4, cz];
  for (let k = 0; k < N; k++) {
    for (let j = 0; j < prof.length - 1; j++) i.quad(pt(k, j), pt(k + 1, j), pt(k + 1, j + 1), pt(k, j + 1), strata[j].map(v => v * (.93 + .12 * Jt(k * 7 + j, 31))), mid, j ? U.bedrock : U.rubble);
    i.tri([cx, t + H, cz], pt(k, 6), pt(k + 1, 6), Ee('#cfb992'), [cx, t, cz], U.bedrock);
  }
  // the way up along the south face, from the south-east to the gate at the top
  const rock = Ee('#c3aa82'), n = 24;
  for (let k = 0; k <= n; k++) { const f = k / n, a = Math.PI / 2 - .95 * (1 - f), R = out(a) * (1.1 - .15 * f);
    i.box(cx + Math.cos(a) * rx * R, t, cz + Math.sin(a) * rz * R, l(4.2), l(4.2), Math.max(.05, f * H), rock, U.bedrock, Ee('#d5c29c')); }
  const Y = t + H, st = Ee('#dccba8'), st2 = Ee('#c6b48e'), dark = Ee('#2a221b');
  const gz = cz + rz * .925 * out(Math.PI / 2) - l(1.2);                                    // the gate of the acropolis
  for (const s of [-1, 1]) i.box(cx + s * l(2.6), Y, gz, l(2.2), l(2.4), l(5), st2, U.ashlar);
  i.box(cx, Y + l(3.6), gz, l(3), l(2.4), l(1.4), st2, U.ashlar);
  // the temple: a court, then the building with its two halls and the sanctuary
  const [cw, cd] = D.court, [tw, tl, th] = D.temple, tx = cx - l(24), tz = cz - l(12), zf = tz + l(tl / 2);
  i.frustum(tx, Y, tz, l(tw), l(tl), l(tw - .7), l(tl - .7), l(th), st, U.ashlar, st2);
  ks(i, tx, Y + l(th), tz, l(tw - .7), l(tl - .7), st2);
  i.box(tx, Y, zf + l(.12), l(3.6), l(.3), l(5.6), st2, U.ashlar);                          // door frame
  Fh(i, tx, Y + .01, zf + l(.28), l(2.1), l(4.6), dark);
  for (const s of [-1, 1]) {
    i.box(tx + s * l(cw / 2), Y, zf + l(cd / 2), l(.9), l(cd), l(3.2), st, U.ashlar, st2);
    i.box(tx + s * l(cw / 4 + .9), Y, zf + l(cd), l(cw / 2 - 1.8), l(.9), l(3.2), st, U.ashlar, st2);
  }
  i.box(tx, Y - .02, zf + l(cd / 2), l(cw), l(cd), .06, Ee('#d3c4a2'), U.ashlar);
  return {height: H + l(th + 1), prim: null};
}
// Umm Ubayda: the second temple of Amun, below the rock; only its place and its date (30th dynasty) are certain.
const MH_UBAYDA_TEMPLE = {name: 'ウンム・ウバイダ', stone: '#d8c8a2', stone2: '#c0ad86', capital: '#decca6', reliefs: false,
  pylon: {w: 20, h: 9, t: 4, gate: 3.4, batter: 1.4},
  hall: {W: 14, D: 10, H: 7, nx: 2, nz: 2, colH: 6, colR: .6, kind: 'open'}, inner: [{W: 11, D: 12, H: 6.5}]};
// end of the fourth batch of landmarks
