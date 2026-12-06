// New towns: real-scale views (2026-12-06). Pselchis: the temple of Thoth at Dakka, its axis north-south, the pylon
// (24.5 m wide, 12 m high) standing apart before the temple; the rest of the measurements are estimates.
// Catabathmus Maior: the edge of the Libyan plateau, about 200 m above the sea.
MH_RELIEF_SITES.w_pselchis = {kings: ['pharaoh'], gods: ['thoth', 'isis', 'horus']};
const MH_DAKKA_TEMPLE = {name: 'プセルキスのトト神殿', stone: '#d6c59e', stone2: '#bfab82', capital: '#dccaa2',
  pylon: {w: 24.5, h: 12, t: 5, gate: 3.6, batter: 2.2}, court: {L: 20, W: 16, cols: 2, colH: .3, colR: .2, kind: 'open', wallH: .4},
  hall: {W: 14, D: 9, H: 7.5, nx: 2, nz: 1, colH: 6.5, colR: .6, kind: 'open'}, inner: [{W: 12, D: 18, H: 6.5}]};
function mhEscarpment(i, t, cx, cz) {
  const L = l(1500), cols = ['#c7ae84', '#d3bc92', '#c2a87c'];
  for (let k = 0; k < 3; k++) i.frustum(cx, t - .5 + l(66) * k, cz + l(18) * k, L, l(420) - l(70) * k, L, l(420) - l(70) * (k + 1), l(66) + .5, Ee(cols[k]), U.bedrock, Ee(cols[(k + 1) % 3]));
  return {height: l(200), prim: null};
}
// end of the views of the new towns