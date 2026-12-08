// Bearing and callings (2026-12-08). Added to the people of people.js (mhDressSpec, mhPersonRig); it changes no
// surface of theirs. Four things:
//  1. Who is dressed by region. The engine has a handful of named looks (Pattig, a healer, a Palmyrene noble, a
//     Sasanian scholar, a Greek philosopher, an Egyptian priest, an alchemist), and the game used them as bodies for
//     some four hundred other people: a boatman of Thebes stood in the trousers of the Palmyrene noble, a fisherman of
//     the Delta had the shaved head of the priest. Those people (who talk, keep an inn, a house or a boat) are now
//     dressed like the unnamed townsfolk of their region. The persons of the story, the teachers one disputes with and
//     the historical figures keep their look.
//  2. Callings that show in the dress, read from the person's name in the game:
//     - the servants of an Egyptian temple: head shaved, white linen, no wool (a priest of Soknopaiou Nesos was
//       denounced in 159/160 for wearing his hair long and woollen clothes, BGU I 16; Plutarch, On Isis and Osiris 4);
//     - soldiers and guards of the Roman side out of armour: white long-sleeved tunic with purple bands, dark
//       leggings, boots, a cloak (the painting of the tribune Terentius and his men at Dura, about 239);
//     - teachers of philosophy: the mantle and the beard (an estimate from the convention of the portraits);
//     - a Buddhist monk at Taxila: shaved, in the ochre robe (an estimate).
//  3. Skin. Ranges, not measurements: for Egypt the range of the painted mummy portraits (light to dark brown), deeper
//     on the Nubian frontier, in Kush and at Aksum; the other regions are estimates. Men and women alike.
//  4. Bearing (mhGait, mhFigPose). In sandals or barefoot the step is shorter and quicker than in boots (an estimate
//     from the biomechanics of unshod walking); women take smaller steps and the gait marks standing (the ancient
//     writers on deportment: Plautus, Poenulus 522-523; O'Sullivan, Walking in Roman Culture, 2011); the trunk is
//     carried upright. The left arm carries the mantle and hardly swings; many men wrapped in the himation rest the
//     right arm in its fold on the chest (the funerary portraits of Palmyra, Heyn 2010) and bring it out to speak; a
//     hand steadies the load on the head; at rest the weight is on one leg (an estimate).
const MH_STOCK = ['pattig', 'oasis_healer', 'palmyra_noble', 'sasanian_scholar', 'greek_philosopher', 'egyptian_priest', 'alchemist_zosimos'];
function mhStockFigure(key, npc) {
  if (!npc || npc.historicalBoss || !MH_STOCK.includes(key)) return false;
  const id = String(npc.id || '');
  if (id === 'npc_mani' || id === 'npc_pattig' || id.startsWith('__')) return false;
  return ['talk', 'innkeeper', 'househost', 'healer', 'voyageBoarder', 'voyageCaptain'].includes(npc.role);
}
// The sex of such a person: as the game says; else by the name; else by the body the game chose (all but the healer
// are men; the healer who keeps an inn or heals is a woman, as she was drawn).
function mhStockSex(c, key, npc, female, male) {
  if (!mhStockFigure(key, npc)) return c;
  const name = String(npc.name || '');
  if ((npc.look && npc.look.sex) || (female || []).some(m => name.includes(m)) || (male || []).some(m => name.includes(m))) return c;
  if (key !== 'oasis_healer') c.sex = 'm'; else if (npc.role === 'innkeeper' || npc.role === 'healer') c.sex = 'f';
  return c;
}
const MH_SKIN = {
  egypt: ['#c39d7c', '#b98d6c', '#b38563', '#a3734f', '#94664a', '#865a3e', '#7c5238'],
  frontier: ['#865a3e', '#7c5238', '#6e4a34', '#5f3f2c', '#523626'],
  kush: ['#6e4a34', '#5f3f2c', '#523626', '#47301f'],
  aksum: ['#7c5238', '#6e4a34', '#5f3f2c', '#523626'],
  arabia: ['#b38563', '#a3734f', '#94664a', '#865a3e', '#7c5238'],
  north: ['#cba585', '#c39d7c', '#b98d6c', '#b38563', '#a3734f', '#94664a'],
  east: ['#b98d6c', '#b38563', '#a3734f', '#94664a', '#865a3e']
};
const MH_SKIN_ZONES = {frontier: ['elephantine', 'philae', 'w_pselchis', 'w_talmis', 'w_road_lower_nubia'], aksum: ['w_aksum', 'w_road_adulis', 'w_redsea_south'], east: ['w_purushapura', 'w_taxila', 'w_bazira', 'w_road_hindukush', 'w_road_gandhara']};
const MH_RIGHT_HAND = ['scroll', 'staff', 'pole', 'vitis', 'broom', 'flask', 'lamp', 'chisel'];
// After mhDressSpec. preset: a named character, kept as drawn.
function mhBearingSpec(c, zone, npc, key, preset) {
  if (!c || preset || c.armor) return c;
  let s = (((c.seed || 1) ^ 0x2f6b3a1d) >>> 0) || 1; const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const pick = a => a[Math.floor(r() * a.length) % a.length], on = p => r() < p;
  const d = c.dress || (c.dress = {}), f = c.sex === 'f', region = c.region || 'greek', name = String((npc && npc.name) || '');
  const ids = zone ? [String(zone.id), String(zone.parentCity || '')] : [], inZone = list => ids.some(i => list.includes(i));
  // skin
  c.skin = pick(region === 'egypt' ? (inZone(MH_SKIN_ZONES.frontier) && on(.5) ? MH_SKIN.frontier : MH_SKIN.egypt) : region === 'nubia' ? MH_SKIN.kush
    : region === 'arabia' ? (inZone(MH_SKIN_ZONES.aksum) ? MH_SKIN.aksum : MH_SKIN.arabia) : inZone(MH_SKIN_ZONES.east) ? MH_SKIN.east : MH_SKIN.north);
  if ((region === 'nubia' || inZone(MH_SKIN_ZONES.aksum)) && c.hair !== '#6e665c' && c.hair !== '#8e887e') c.hair = pick(['#1e1610', '#2a1f16']);
  // callings
  const plain = {clavi: null, orb: null, cuff: null, hem: null, centre: null, neckBand: null, trouserBand: null};
  const linen = ['#e8e1d0', '#e2d9c4', '#ddd3bc', '#d6cbb0'];
  if (!f && /兵|門衛|騎手/.test(name) && (region === 'egypt' || region === 'greek' || region === 'syria')) {
    Object.assign(c, {tunic: pick(linen), len: 'knee', trousers: pick(['#4a4038', '#5a4a3a', '#3a3a40']), boots: '#3a2a1e', mantle: {style: 'cape', color: pick(['#e2d9c4', '#8a6a3a', '#7a5a3a', '#6b3836'])}, hairStyle: 'short', beard: on(.6) ? 'short' : 'none', head: 'none'});
    Object.assign(d, plain, {style: 'tunic', sleeve: 'long', foot: 'boot', hem: '#5a2f4e', cuff: '#5a2f4e'});
  }
  if (!f && key === 'greek_philosopher') {
    Object.assign(c, {tunic: pick(linen), len: 'ankle', trousers: null, boots: null, mantle: {style: 'diag', color: pick(['#6c8087', '#8a7a62', '#5a5a52', '#c8b78f'])}, head: 'none'});
    Object.assign(d, plain, {style: 'tunic', foot: 'sandal'}); if (!/学生|見習|若/.test(name)) c.beard = 'full';
  }
  if (!f && /僧/.test(name)) {
    Object.assign(c, {hairStyle: 'bald', beard: 'none', head: 'none', tunic: '#a8582e', len: 'ankle', trousers: null, boots: null, mantle: {style: 'diag', color: '#9a4a26'}});
    Object.assign(d, plain, {style: 'tunic', foot: 'bare', sleeve: 'elbow', jewel: false});
  }
  if (!f && key === 'egyptian_priest' && (region === 'egypt' || region === 'nubia') && (!name || /神官|預言者|祭司|神域|神殿|参道|トキ/.test(name))) {
    Object.assign(c, {hairStyle: 'bald', beard: 'none', head: 'none', tunic: '#efe9da', len: 'ankle', trousers: null, boots: null, mantle: {style: 'shawl', color: '#e7dfcd'}});
    Object.assign(d, plain, {style: 'tunic', foot: 'sandal', sleeve: 'elbow', jewel: false, belt: true});
  }
  // the right arm in the fold of the mantle
  const P = c.props || [];
  c.sling = !f && !!c.mantle && c.mantle.style === 'diag' && !P.some(p => MH_RIGHT_HAND.includes(p)) && !P.includes('jarHead') && !P.includes('basketHead') && on(region === 'syria' ? .6 : region === 'greek' ? .35 : .2);
  return c;
}
// Step and trunk. stride scales the swing of the legs, cad the rate of steps (their product stays near 1, so the feet
// keep to the ground), lean the forward lean of the trunk at speed.
function mhGait(fig) {
  if (fig._mhGait) return fig._mhGait;
  const s = fig.spec || {}, d = s.dress || {}, P = s.props || [], load = P.includes('jarHead') || P.includes('basketHead');
  const shod = d.foot ? (d.foot === 'boot' || d.foot === 'shoe') : !!s.boots;
  let stride = 1, lean = .55;
  if (!shod) stride *= .93;
  if (s.sex === 'f') stride *= .88;
  if (s.mantle && s.len !== 'knee' && (s.mantle.style === 'diag' || s.mantle.style === 'palla')) stride *= .95;
  if (load) { stride *= .92; lean = .1; } else if (P.includes('sack')) lean = 1.1;
  return fig._mhGait = {stride, cad: 1 / stride, lean, load: load && !P.some(p => MH_RIGHT_HAND.includes(p))};
}
// Arms and stance, after the engine has set the swing.
function mhFigPose(fig, o, c, t, talk) {
  const s = fig.spec || {}, G = mhGait(fig), wrap = s.mantle && (s.mantle.style === 'diag' || s.mantle.style === 'palla'), say = Math.max(0, Math.min(1, talk || 0));
  for (const a of o.arms) {
    let ry = 0, ez = 0;
    if (a.side === -1 && G.load) { a.shoulder.rotation.x = -.12; a.shoulder.rotation.z = a.side * 2.86; a.elbow.rotation.x = -.1; ez = a.side * 1.0; }
    else if (a.side === -1 && s.sling && wrap) { const k = 1 - say; a.shoulder.rotation.x += (-.5 - a.shoulder.rotation.x) * k; a.elbow.rotation.x += (-1.72 - a.elbow.rotation.x) * k; a.shoulder.rotation.z = a.side * (.07 + .05 * c) * (1 - k) + a.side * -.1 * k; ry = 1.08 * k; }
    else if (a.side === 1 && wrap) { a.shoulder.rotation.x *= .3; a.elbow.rotation.x = Math.min(a.elbow.rotation.x, -.5); }
    a.shoulder.rotation.y = ry; a.elbow.rotation.z = ez;
  }
  const w = (1 - c) * (1 - c), sd = ((s.seed || 0) & 1) ? 1 : -1;
  o.body.rotation.z = sd * .028 * w;
  for (const l of o.legs) if (l.side === sd) { l.hip.rotation.x -= .1 * w; l.knee.rotation.x += .2 * w; l.hip.rotation.z = -sd * .03 * w; } else l.hip.rotation.z = 0;
}
// end of the bearing
