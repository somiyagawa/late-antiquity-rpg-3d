// New towns: real-scale views (2026-12-06). Pselchis: the temple of Thoth at Dakka, its axis north-south, the pylon
// (24.5 m wide, 12 m high) standing apart before the temple; the rest of the measurements are estimates.
// Catabathmus Maior: the edge of the Libyan plateau, about 200 m above the sea.
MH_RELIEF_SITES.w_pselchis = {kings: ['ptolemy4', 'augustus', 'pharaoh'], gods: ['thoth', 'isis', 'horus']}; // Ptolemy IV beside Arqamani, Augustus in the sanctuary
const MH_DAKKA_TEMPLE = {name: 'プセルキスのトト神殿', stone: '#d6c59e', stone2: '#bfab82', capital: '#dccaa2',
  pylon: {w: 24.5, h: 12, t: 5, gate: 3.6, batter: 2.2}, court: {L: 20, W: 16, cols: 2, colH: .3, colR: .2, kind: 'open', wallH: .4},
  hall: {W: 14, D: 9, H: 7.5, nx: 2, nz: 1, colH: 6.5, colR: .6, kind: 'open'}, inner: [{W: 12, D: 18, H: 6.5}]};
function mhEscarpment(i, t, cx, cz) {
  const L = l(1500), cols = ['#c7ae84', '#d3bc92', '#c2a87c'];
  for (let k = 0; k < 3; k++) i.frustum(cx, t - .5 + l(66) * k, cz + l(18) * k, L, l(420) - l(70) * k, L, l(420) - l(70) * (k + 1), l(66) + .5, Ee(cols[k]), U.bedrock, Ee(cols[(k + 1) % 3]));
  return {height: l(200), prim: null};
}
// Talmis (Kalabsha): the temple of Mandulis, about 76 m long and 22 m wide (recorded). The height of the pylon, the depth of
// each part and the columns are estimates; the pylon really stands a little askew to the axis, which is not modelled.
// The pylon and the walls of the court were never carved, so the model carries no reliefs outside (reliefs: false).
const MH_KALABSHA_TEMPLE = {name: 'タルミスのマンドゥリス神殿', stone: '#d8c7a0', stone2: '#c2ae86', capital: '#dfcda6', reliefs: false,
  pylon: {w: 34, h: 14, t: 6, gate: 4, batter: 2.6}, court: {L: 22, W: 22, cols: 8, colH: 7.5, colR: .6, kind: 'open', back: false},
  hall: {W: 22, D: 14, H: 11, nx: 4, nz: 3, colH: 9.5, colR: .8, kind: 'open', screen: true, screenH: 4.5},
  inner: [{W: 20, D: 9, H: 9}, {W: 20, D: 9, H: 8.5}, {W: 20, D: 10, H: 8}]};
// end of the views of the new towns