// Ancient colour on the Egyptian monuments (2026-12-06).
// The carved scenes of a temple were painted: red-brown and yellow skin, white linen, blue and green crowns and signs.
// Every relief of the kinds below is therefore drawn with its pigment unless the panel says otherwise (opt.paint),
// and the hollow cornices (cavetto) carry their upright leaves in blue, green, blue, red. Stone left bare on purpose:
// the quartzite colossi of Memnon and the unfinished tombs of Kom el-Shoqafa. How much colour still showed in the
// third century is not known for each building; this is the state of a temple kept in repair.
const MH_PAINTED_KINDS = new Set(['smite', 'kadesh', 'registers', 'nile', 'jamb', 'wingdisk', 'gates', 'anubisGuard', 'serpent', 'embalming', 'interiorWall', 'interiorColumn', 'cavetto']);
const MH_BARE_STONE = new Set(['v13_thebes_west', 'alexandria_shoqafa']);
function mhAncientColour(r, zone) {
  const o = r.opt || {};
  if (o.paint !== undefined || !MH_PAINTED_KINDS.has(r.kind) || MH_BARE_STONE.has(o.site) || MH_BARE_STONE.has(zone.id) || /shoqafa|catacomb/.test(zone.id)) return o;
  return {...o, paint: .82};
}
// The leaves of a cavetto cornice.
MH_RELIEF_SCENES.cavetto = function (c, W, H, rnd, o, paint) {
  const n = Math.max(6, Math.round(W / (H * .36))), w = W / n, cols = ['#2f5f8f', '#3f7d5c', '#2f5f8f', '#a83a26'];
  for (let k = 0; k < n; k++) { c.fillStyle = paint ? cols[k % 4] : '#fff'; c.beginPath(); c.roundRect(k * w + w * .15, H * .07, w * .7, H * .9, w * .3); c.fill(); }
};
// Called by the cornice builder (ks): one painted band on each face that is long enough to be seen.
function mhCavettoPaint(i, x, y, z, w, d) {
  const h = l(1.3), f = l(.8), o = {seed: 5, wear: .4, ppm: 26, raised: true}, m = [0, .04, 1, .97];
  if (w >= l(3)) for (const s of [1, -1]) mhReliefFace(i, 'cavetto', x, y, z + s * d / 2, z + s * (d / 2 + f), w, w + 2 * f, h, o, s, 'z', m);
  if (d >= l(3)) for (const s of [1, -1]) mhReliefFace(i, 'cavetto', z, y, x + s * w / 2, x + s * (w / 2 + f), d, d + 2 * f, h, o, s, 'x', m);
}
// end of the ancient colour
