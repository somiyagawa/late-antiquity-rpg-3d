// Carved wall decoration for temple faces that have no site photograph.
// Each scene is drawn on a canvas in the conventions of Egyptian relief: registers,
// figures in composite profile, columns of hieroglyphs. Sunk relief (outer walls,
// pylons) casts its shadow inside the cut; raised relief (inner walls) outside it.
// The pictures follow the documented subject of each wall, not its exact figures.
const MH_RELIEF_PAINT = {skin: '#9a4f2f', fskin: '#c98a4e', kilt: '#ece4d0', crown: '#d9d2bc', red: '#a83a26', blue: '#2f5f8f',
  green: '#3f7d5c', gold: '#c99a3a', black: '#2b2622', wig: '#2b2622', text: '#2f5f8f', bed: '#c99a3a', white: '#ece4d0'};
function mhReliefRand(seed) {
  let s = (Math.imul(seed | 0, 2654435761) >>> 0) || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

// One figure; (X, Y) is the point between the feet, S pixels per unit (100 units: sole to top of the head).
function mhReliefFigure(c, X, Y, S, dir, o, paint) {
  const P = MH_RELIEF_PAINT, col = k => paint ? (o.paint?.[k] || P[k] || k) : '#fff';
  c.save(); c.translate(X, Y); c.scale(dir * S, S); c.lineCap = 'round'; c.lineJoin = 'round';
  const poly = (pts, k) => { c.fillStyle = col(k); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, -y) : c.moveTo(x, -y)); c.closePath(); c.fill(); };
  const limb = (pts, w, k) => { c.strokeStyle = col(k); c.lineWidth = w; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, -y) : c.moveTo(x, -y)); c.stroke(); };
  const disc = (x, y, r, k) => { c.fillStyle = col(k); c.beginPath(); c.arc(x, -y, r, 0, 7); c.fill(); };
  const ell = (x, y, rx, ry, k, rot = 0) => { c.fillStyle = col(k); c.beginPath(); c.ellipse(x, -y, rx, ry, rot, 0, 7); c.fill(); };
  const pose = o.pose || 'stand', skin = o.female ? 'fskin' : 'skin';
  const seated = pose === 'seated', mummy = pose === 'mummy', kneel = pose === 'kneel';
  if (seated) { // block throne, thighs level, shins upright
    poly([[-16, 0], [2, 0], [2, 36], [-16, 36]], 'gold'); poly([[-16, 36], [-12, 36], [-12, 58], [-16, 58]], 'gold');
    limb([[-2, 40], [14, 40]], 8, o.female ? 'red' : 'kilt'); limb([[14, 40], [14, 5]], 5.5, skin); poly([[10, 0], [22, 0], [21, 3], [12, 4]], skin);
  } else if (mummy) {
    poly([[-7, 3], [8, 3], [9, 40], [7, 74], [-6, 74], [-8, 40]], o.paint?.body || 'white'); poly([[-8, 0], [10, 0], [9, 4], [-7, 4]], 'white');
  } else if (kneel) {
    limb([[-2, 30], [10, 18], [-6, 2]], 6, skin); limb([[-6, 2], [-16, 2]], 4, skin);
  } else if (o.dress) {
    poly([[-7, 62], [8, 62], [9, 4], [-6, 4]], o.paint?.dress || 'red');
    poly([[-8, 0], [0, 0], [-1, 4], [-7, 4]], skin); poly([[2, 0], [13, 0], [12, 3], [4, 4]], skin);
  } else { // striding: back leg, front leg, feet
    limb([[-2, 50], [-6, 27]], 7, skin); limb([[-6, 27], [-9, 4]], 5, skin);
    limb([[3, 50], [7, 27]], 7, skin); limb([[7, 27], [11, 4]], 5, skin);
    poly([[-14, 0], [-3, 0], [-4, 3], [-12, 4]], skin); poly([[7, 0], [19, 0], [18, 3], [9, 4]], skin);
  }
  const lift = seated ? -16 : kneel ? -30 : 0; // the upper body sits lower
  c.translate(0, -lift);
  if (!mummy) {
    if (!o.dress && !kneel) { // kilt with the projecting apron
      poly([[-6, 58], [6, 58], o.long ? [10, 14] : [13, 37], o.long ? [-8, 14] : [-7, 40]], 'kilt');
      if (!o.long) poly([[2, 57], [6, 57], [15, 38], [9, 37]], o.paint?.apron || 'gold');
    }
    if (kneel) poly([[-6, 58], [6, 58], [8, 36], [-6, 36]], 'kilt');
    poly([[-9, 81], [10, 81], [9, 74], [6, 58], [-5, 57], [-8, 70]], o.dress ? o.paint?.dress || 'red' : skin);
    if (o.armour) { poly([[-9, 81], [10, 81], [8, 62], [-6, 60]], 'gold'); for (let k = 0; k < 5; k++) poly([[-7 + k * 3.3, 60], [-4.5 + k * 3.3, 60], [-4.5 + k * 3.3, 50], [-7 + k * 3.3, 50]], 'red'); }
    if (o.collar !== false) poly([[-5, 81], [6, 81], [5, 77], [-4, 77]], 'blue');
  }
  limb([[0, 80], [1, 86]], 5, skin); // neck
  // arms
  const arm = (pts, k = skin) => limb(pts, 4.6, k);
  if (pose === 'smite') {
    arm([[-4, 79], [-15, 91], [-8, 104]]); limb([[-8, 104], [-21, 112]], 2.2, 'black'); ell(-22, 113, 4.5, 3.2, 'white', .5);
    arm([[6, 78], [16, 72], [27, 75]]);
  } else if (pose === 'offer') {
    arm([[-3, 78], [9, 67], [21, 68]]); arm([[6, 78], [15, 71], [24, 73]]);
    if (o.gift === 'jars') { poly([[20, 74], [24, 74], [25, 79], [19, 79]], 'gold'); poly([[24, 71], [28, 71], [29, 76], [23, 76]], 'gold'); }
    else if (o.gift === 'incense') { limb([[21, 69], [34, 69]], 2, 'gold'); ell(35, 72, 2.5, 3, 'gold'); }
    else if (o.gift === 'maat') { poly([[22, 70], [30, 70], [30, 74], [22, 74]], 'gold'); ell(26, 79, 3, 4, 'kilt'); }
    else ell(26, 75, 6, 2.2, 'gold');
  } else if (pose === 'adore') {
    arm([[-3, 78], [10, 82], [17, 92]]); arm([[6, 78], [15, 84], [22, 94]]);
  } else if (pose === 'bound') {
    arm([[-2, 78], [-10, 66], [-6, 58]]);
  } else if (pose === 'archer') {
    arm([[6, 79], [20, 82], [32, 84]]); arm([[-3, 79], [6, 74], [10, 80]]);
    c.strokeStyle = col('black'); c.lineWidth = 1.6; c.beginPath(); c.arc(30, -84, 16, -1.25, 1.25); c.stroke();
    limb([[35, 99], [35, 69]], .8, 'black'); limb([[11, 81], [42, 84]], 1, 'black');
  } else if (mummy) {
    limb([[-3, 66], [6, 70]], 4, skin); limb([[4, 72], [6, 84], [9, 82]], 1.8, 'gold'); limb([[2, 68], [-6, 82]], 1.6, 'blue');
  } else if (seated || pose === 'stand') {
    arm([[-5, 78], [-7, 62], [-7, 50]]); arm([[6, 78], [10, 66], [17, 60]]);
    if (o.ankh !== false) { c.strokeStyle = col('gold'); c.lineWidth = 1.6; c.beginPath(); c.ellipse(-7, -48 + 4, 2, 3, 0, 0, 7); c.stroke(); limb([[-7, 46], [-7, 38]], 1.8, 'gold'); limb([[-10, 46], [-4, 46]], 1.8, 'gold'); }
    if (o.staff !== false) { limb([[18, 108 + lift], [18, -lift]], 1.8, 'gold'); limb([[18, 108 + lift], [22, 106 + lift]], 2.4, 'gold'); limb([[18, -lift], [15, 3 - lift]], 1.4, 'gold'); }
  }
  // head
  const head = o.head || 'man';
  if (head === 'falcon') { disc(1, 90, 6.5, 'blue'); poly([[6, 93], [11, 89], [7, 86]], 'gold'); poly([[-7, 96], [3, 97], [0, 80], [-8, 84]], 'blue'); }
  else if (head === 'jackal') { disc(0, 90, 6, 'black'); poly([[3, 94], [17, 88], [15, 85], [3, 84]], 'black'); poly([[-4, 94], [-1, 107], [2, 95]], 'black'); poly([[-8, 93], [-6, 106], [-3, 95]], 'black'); }
  else if (head === 'ibis') { disc(0, 91, 5.5, 'black'); limb([[4, 92], [12, 88], [18, 78]], 1.8, 'black'); }
  else if (head === 'ram') { disc(0, 90, 6.5, 'kilt'); poly([[4, 92], [10, 86], [5, 84]], 'kilt'); c.strokeStyle = col('gold'); c.lineWidth = 2.4; c.beginPath(); c.ellipse(-2, -92, 9, 3.5, 0, 0, 7); c.stroke(); }
  else if (head === 'bull') { ell(2, 88, 9, 6, 'black'); }
  else {
    disc(1, 90, 6.3, skin); poly([[6, 93], [9.5, 89], [6, 87]], skin); poly([[5, 86], [7, 85], [6, 83]], skin);
    if (o.beard) poly([[4, 84], [7, 84], [6, 76], [4, 77]], 'black');
  }
  const wig = () => poly([[-8, 97], [5, 97], [6, 88], [4, 76], [-6, 76], [-9, 86]], 'wig');
  const crown = o.crown || 'none';
  if (crown === 'nemes') { poly([[-8, 97], [6, 97], [8, 90], [5, 83], [5, 74], [0, 74], [-3, 84], [-10, 85]], 'gold'); }
  else if (crown === 'white') poly([[-6, 94], [7, 94], [5, 105], [2, 114], [-1, 116], [-4, 112], [-6, 102]], 'crown');
  else if (crown === 'red') { poly([[-7, 93], [7, 93], [7, 100], [-4, 100], [-4, 110], [-8, 110]], 'red'); }
  else if (crown === 'double') { poly([[-7, 93], [7, 93], [7, 100], [-4, 100], [-4, 110], [-8, 110]], 'red'); poly([[-3, 100], [5, 100], [4, 108], [1, 116], [-2, 112]], 'crown'); }
  else if (crown === 'blue') poly([[-7, 93], [7, 93], [8, 100], [4, 108], [-6, 110], [-9, 102]], 'blue');
  else if (crown === 'atef') { poly([[-5, 94], [6, 94], [4, 106], [1, 114], [-2, 112], [-4, 104]], 'crown'); poly([[-9, 96], [-6, 96], [-6, 116], [-9, 110]], 'gold'); poly([[6, 96], [9, 96], [9, 110], [6, 116]], 'gold'); }
  else if (crown === 'feathers') { poly([[-7, 94], [6, 94], [6, 99], [-7, 99]], 'red'); poly([[-4, 99], [0, 99], [0, 128], [-4, 124]], 'gold'); poly([[0, 99], [4, 99], [4, 124], [0, 128]], 'blue'); }
  else if (crown === 'disk') { wig(); poly([[-8, 99], [-6, 106], [-2, 102]], 'black'); poly([[8, 99], [6, 106], [2, 102]], 'black'); disc(0, 107, 6, 'red'); }
  else if (crown === 'throne') { wig(); poly([[-4, 98], [4, 98], [4, 106], [1, 106], [1, 110], [-4, 110]], 'blue'); }
  else if (crown === 'cap') poly([[-7, 96], [6, 96], [7, 88], [-8, 88]], 'blue');
  else if (crown === 'helmet') { poly([[-7, 95], [7, 95], [8, 88], [-9, 86]], 'gold'); poly([[-6, 95], [4, 95], [0, 104]], 'red'); }
  else if (crown === 'sun') disc(0, 104, 6.5, 'red');
  else if (crown === 'wig' || o.female) wig();
  if (head === 'falcon' && crown === 'none') disc(0, 104, 6, 'red');
  c.restore();
}

// Small signs for columns and lines of text. g = cell size in pixels.
function mhReliefGlyph(c, x, y, g, k, paint, colour) {
  c.save(); c.translate(x, y); c.scale(g / 10, g / 10);
  const fill = paint ? colour || MH_RELIEF_PAINT.text : '#fff';
  c.fillStyle = fill; c.strokeStyle = fill; c.lineWidth = 1.3; c.lineCap = 'round';
  const P = pts => { c.beginPath(); pts.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); c.fill(); };
  const L = pts => { c.beginPath(); pts.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.stroke(); };
  switch (k % 16) {
    case 0: P([[2, 8], [7, 7], [8, 4], [6, 2], [4, 3], [3, 6], [1, 7]]); L([[6, 8], [6, 9.5]]); break; // bird
    case 1: P([[4, 1], [6, 1], [6.5, 6], [5, 9], [3.6, 6]]); break; // reed leaf
    case 2: L([[1, 5], [2.5, 3.8], [4, 5], [5.5, 3.8], [7, 5], [8.5, 3.8], [9.5, 5]]); break; // water
    case 3: c.beginPath(); c.ellipse(5, 5, 4, 1.8, 0, 0, 7); c.fill(); break; // mouth
    case 4: c.beginPath(); c.arc(5, 7, 3.6, Math.PI, 0); c.closePath(); c.fill(); break; // loaf
    case 5: c.beginPath(); c.arc(5, 3.5, 3.8, 0, Math.PI); c.closePath(); c.fill(); break; // basket
    case 6: c.beginPath(); c.arc(5, 5, 3.4, 0, 7); c.stroke(); c.beginPath(); c.arc(5, 5, 1, 0, 7); c.fill(); break; // sun
    case 7: c.beginPath(); c.ellipse(5, 2.8, 1.6, 2, 0, 0, 7); c.stroke(); L([[2.6, 5], [7.4, 5]]); L([[5, 5], [5, 9.5]]); break; // ankh
    case 8: L([[1, 7], [3, 5], [5, 7], [7, 5], [9, 6]]); L([[1, 7], [0.5, 8]]); break; // snake
    case 9: P([[1, 4], [7, 4], [9, 5], [7, 6], [1, 6]]); break; // arm
    case 10: c.beginPath(); c.ellipse(5, 5, 3.6, 1.8, 0, 0, 7); c.stroke(); c.beginPath(); c.arc(5, 5, 1.1, 0, 7); c.fill(); break; // eye
    case 11: P([[2, 9], [3, 4], [5, 2], [7, 3], [6, 6], [8, 9]]); break; // seated figure
    case 12: L([[5, 1], [5, 9]]); L([[3, 2], [7, 2]]); L([[3, 3.6], [7, 3.6]]); L([[3, 5.2], [7, 5.2]]); break; // djed
    case 13: c.strokeRect(2, 2, 6, 6); break; // house
    case 14: L([[3, 1], [3, 9]]); L([[3, 1], [6, 2.5]]); L([[3, 9], [1.5, 7.5]]); break; // was
    default: P([[1, 7], [9, 7], [9, 8.4], [1, 8.4]]); P([[2, 4], [8, 4], [8, 5.2], [2, 5.2]]); // strokes
  }
  c.restore();
}
function mhReliefColumn(c, x, y0, y1, w, rnd, paint, colour, divider = true) {
  const g = w * .82;
  if (divider) for (const xx of [x - w / 2, x + w / 2]) { c.fillStyle = paint ? MH_RELIEF_PAINT.blue : '#fff'; c.fillRect(xx - .6, y0, 1.2, y1 - y0); }
  for (let y = y0 + g * .1; y + g <= y1; y += g * 1.05) {
    if (rnd() < .14 && y + g * 2.2 < y1) { // cartouche
      c.save(); c.strokeStyle = paint ? MH_RELIEF_PAINT.gold : '#fff'; c.lineWidth = Math.max(1, w * .07);
      c.beginPath(); c.roundRect(x - g * .5, y, g, g * 2.1, g * .45); c.stroke(); c.restore();
      mhReliefGlyph(c, x - g * .36, y + g * .2, g * .72, 6, paint, MH_RELIEF_PAINT.red); mhReliefGlyph(c, x - g * .36, y + g * 1.05, g * .72, (rnd() * 16) | 0, paint, colour);
      y += g * 1.15; continue;
    }
    mhReliefGlyph(c, x - g / 2, y, g, (rnd() * 16) | 0, paint, rnd() < .25 ? MH_RELIEF_PAINT.green : colour);
  }
}
function mhReliefWingDisk(c, x, y, w, paint) {
  const P = MH_RELIEF_PAINT, f = k => paint ? P[k] : '#fff';
  c.fillStyle = f('red'); c.beginPath(); c.arc(x, y, w * .055, 0, 7); c.fill();
  for (const s of [-1, 1]) {
    c.fillStyle = f('gold'); c.beginPath(); c.moveTo(x + s * w * .05, y - w * .02); c.lineTo(x + s * w * .5, y - w * .05); c.lineTo(x + s * w * .48, y + w * .01); c.lineTo(x + s * w * .06, y + w * .035); c.fill();
    for (let k = 1; k < 7; k++) { c.fillStyle = f(k % 2 ? 'blue' : 'green'); c.fillRect(Math.min(x + s * w * (.07 * k), x + s * w * (.07 * k + .05)), y - w * .04 + k * w * .002, w * .05, w * .06); }
    c.fillStyle = f('gold'); c.beginPath(); c.ellipse(x + s * w * .065, y + w * .05, w * .012, w * .04, 0, 0, 7); c.fill(); // uraeus
  }
}
function mhReliefHorse(c, x, y, s, dir, paint, colour = 'white') {
  const k = paint ? MH_RELIEF_PAINT[colour] || colour : '#fff';
  c.save(); c.translate(x, y); c.scale(dir * s, s); c.fillStyle = k; c.strokeStyle = k; c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, -30, 20, 9, -.12, 0, 7); c.fill();
  c.beginPath(); c.moveTo(14, -36); c.lineTo(26, -55); c.lineTo(33, -55); c.lineTo(36, -48); c.lineTo(28, -46); c.lineTo(20, -30); c.fill();
  c.lineWidth = 3.4; for (const [a, b, d, e] of [[-14, -24, -26, -4], [-10, -24, -14, -2], [12, -24, 30, -18], [9, -24, 18, -2]]) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); }
  c.lineWidth = 2; c.beginPath(); c.moveTo(-19, -32); c.quadraticCurveTo(-30, -30, -28, -14); c.stroke();
  c.beginPath(); c.moveTo(28, -56); c.lineTo(24, -66); c.lineTo(31, -58); c.fill(); // plume
  c.restore();
}
function mhReliefChariot(c, x, y, s, dir, paint, king) {
  mhReliefHorse(c, x + dir * s * 34, y, s * .95, dir, paint, 'white'); mhReliefHorse(c, x + dir * s * 40, y - s * 3, s * .95, dir, paint, 'black');
  const k = paint ? MH_RELIEF_PAINT.gold : '#fff';
  c.save(); c.strokeStyle = k; c.fillStyle = k; c.lineWidth = s * 1.6;
  c.beginPath(); c.arc(x, y - s * 9, s * 9, 0, 7); c.stroke();
  for (let a = 0; a < 6; a++) { c.beginPath(); c.moveTo(x, y - s * 9); c.lineTo(x + Math.cos(a) * s * 9, y - s * 9 + Math.sin(a) * s * 9); c.stroke(); }
  c.fillRect(x - s * 10, y - s * 30, s * 20, s * 14); c.beginPath(); c.moveTo(x + dir * s * 10, y - s * 18); c.lineTo(x + dir * s * 28, y - s * 34); c.stroke();
  c.restore();
  if (king) mhReliefFigure(c, x - dir * s * 1, y - s * 29, s * .55, dir, {pose: 'archer', crown: 'blue'}, paint);
}

// Scene painters. (c, W, H, rnd, opt, paint) draw in white for the carving mask, or in colour.
const MH_RELIEF_SCENES = {
  // King smiting a bundle of captives before a god (outer face of a pylon tower).
  smite(c, W, H, rnd, o, paint) {
    const side = o.side || -1, kingX = side < 0 ? W * .30 : W * .70, godX = side < 0 ? W * .76 : W * .24, dir = side < 0 ? 1 : -1;
    const base = H * .78, fig = H * .40, s = fig / 100;
    MH_RELIEF_SCENES.registers(c, W, H, rnd, {n: 2, h: H * .12, y0: H * .03, seed: o.seed2 || 0}, paint);
    mhReliefFigure(c, kingX, base, s, dir, {pose: 'smite', crown: o.crown || 'double', beard: true}, paint);
    for (let k = 6; k >= 0; k--) mhReliefFigure(c, kingX + dir * (fig * .2 + (k % 4) * fig * .075 + (k / 4 | 0) * fig * .04), base, s * (.62 - (k / 4 | 0) * .05), -dir, {pose: 'kneel', crown: 'none', paint: {skin: k % 2 ? '#c98a4e' : '#5a3a26'}}, paint);
    mhReliefFigure(c, godX, base, s * .96, -dir, o.god || {pose: 'stand', head: 'falcon', crown: 'double'}, paint);
    for (let k = 0; k < 5; k++) mhReliefColumn(c, (kingX + godX) / 2 + (k - 2) * W * .03, H * .32, H * .5, W * .03, rnd, paint);
    c.fillStyle = paint ? MH_RELIEF_PAINT.blue : '#fff'; c.fillRect(W * .03, base + H * .006, W * .94, Math.max(2, H * .004));
    MH_RELIEF_SCENES.nile(c, W, H, rnd, {y: H * .81, h: H * .11}, paint);
  },
  // Battle of Kadesh, after the Luxor pylon: camp and council on one tower, the king's chariot charge on the other.
  kadesh(c, W, H, rnd, o, paint) {
    const side = o.side || -1;
    c.save(); c.translate(0, H * .17);
    if (side < 0) {
      c.strokeStyle = paint ? MH_RELIEF_PAINT.gold : '#fff'; c.lineWidth = Math.max(2, W * .004);
      c.strokeRect(W * .06, H * .36, W * .58, H * .24);
      for (let k = 0; k < 18; k++) { const x = W * .07 + k * W * .032; c.beginPath(); c.roundRect(x, H * .34, W * .024, H * .045, W * .01); c.stroke(); }
      for (let r = 0; r < 2; r++) for (let k = 0; k < 7; k++) mhReliefFigure(c, W * (.11 + k * .075), H * (.47 + r * .12), H * .0011, k % 2 ? 1 : -1, {pose: k % 3 ? 'stand' : 'offer', crown: 'none', staff: false, ankh: false}, paint);
      for (let k = 0; k < 5; k++) mhReliefHorse(c, W * (.12 + k * .1), H * .42, H * .0011, 1, paint, k % 2 ? 'black' : 'white');
      mhReliefFigure(c, W * .80, H * .60, H * .0026, -1, {pose: 'seated', crown: 'blue', staff: false}, paint);
      for (let k = 0; k < 4; k++) mhReliefFigure(c, W * (.70 - k * .02), H * .60, H * .0012, 1, {pose: 'adore', crown: 'none'}, paint);
    } else {
      mhReliefChariot(c, W * .62, H * .62, H * .0042, -1, paint, true);
      for (let k = 0; k < 16; k++) {
        const x = W * (.06 + rnd() * .36), y = H * (.3 + rnd() * .3), d = rnd() < .5 ? 1 : -1;
        if (k % 3 === 0) mhReliefChariot(c, x, y, H * .0014, -1, paint, false);
        else mhReliefFigure(c, x, y, H * .0011, d, {pose: rnd() < .5 ? 'kneel' : 'stand', crown: 'none', staff: false, ankh: false}, paint);
      }
      c.fillStyle = paint ? MH_RELIEF_PAINT.blue : '#fff';
      for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(W * .04, H * (.6 - k * .012)); for (let x = W * .04; x < W * .4; x += W * .02) c.lineTo(x + W * .01, H * (.596 - k * .012)), c.lineTo(x + W * .02, H * (.6 - k * .012)); c.lineTo(W * .4, H * (.603 - k * .012)); c.lineTo(W * .04, H * (.603 - k * .012)); c.fill(); }
    }
    c.restore();
    MH_RELIEF_SCENES.registers(c, W, H, rnd, {n: 2, h: H * .12, y0: H * .03, seed: 2}, paint);
    for (let k = 0; k < 24; k++) mhReliefColumn(c, W * (.06 + k * .038), H * .81, H * .95, W * .034, rnd, paint);
  },
  // Registers of the king offering to the gods (temple walls, pronaos, gateways).
  registers(c, W, H, rnd, o, paint) {
    const n = o.n || 3, h = o.h || H / n, y0 = o.y0 ?? 0, gods = [
      {head: 'falcon', crown: 'double'}, {crown: 'feathers', beard: true}, {female: true, dress: true, crown: 'disk'}, {head: 'ibis', crown: 'none'},
      {head: 'ram', crown: 'none'}, {pose: 'mummy', crown: 'atef'}, {female: true, dress: true, crown: 'throne'}, {head: 'jackal', crown: 'none'}];
    const gifts = ['jars', 'incense', 'maat', 'bread'];
    for (let r = 0; r < n; r++) {
      const base = y0 + (r + 1) * h - h * .06, fig = h * .66, s = fig / 112, pair = Math.max(1, Math.round(W / (fig * 1.6)));
      c.fillStyle = paint ? MH_RELIEF_PAINT.blue : '#fff'; c.fillRect(W * .01, base + h * .02, W * .98, Math.max(1.5, h * .012));
      for (let p = 0; p < pair; p++) {
        const cx = (p + .5) * W / pair, dir = (p + r) % 2 ? 1 : -1, god = gods[(r * 3 + p * 5 + (o.seed || 0)) % gods.length];
        const godPose = rnd() < .3 && god.pose !== 'mummy' ? 'seated' : god.pose || 'stand';
        mhReliefFigure(c, cx - dir * fig * .26, base, s, dir, {pose: 'offer', crown: ['blue', 'nemes', 'double', 'white'][(p + r) % 4], gift: gifts[(p + r * 2) % 4]}, paint);
        mhReliefFigure(c, cx + dir * fig * .3, base, s, -dir, {...god, pose: godPose}, paint);
        for (let k = 0; k < 3; k++) mhReliefColumn(c, cx + (k - 1) * fig * .085, base - h * .93, base - fig * 1.0, fig * .08, rnd, paint);
      }
    }
  },
  // Procession of Nile figures with offerings along the base of a wall.
  nile(c, W, H, rnd, o, paint) {
    const n = Math.max(3, Math.round(W / (o.h * 1.3)));
    for (let k = 0; k < n; k++) mhReliefFigure(c, (k + .5) * W / n, o.y + o.h * .95, o.h * .0085, 1, {pose: 'offer', crown: 'cap', gift: 'jars', paint: {skin: '#2f5f8f'}}, paint);
  },
  // Doorway jamb: stacked panels of the king before a god, with the winged sun disc on the lintel.
  jamb(c, W, H, rnd, o, paint) {
    const n = Math.max(2, Math.round(H / (W * 1.1)));
    MH_RELIEF_SCENES.registers(c, W, H * .86, rnd, {n, seed: 3}, paint);
    mhReliefWingDisk(c, W / 2, H * .93, W * .95, paint);
  },
  wingdisk(c, W, H, rnd, o, paint) { mhReliefWingDisk(c, W / 2, H / 2, Math.min(W, H * 6) * .95, paint); },
  // Underworld book: registers of small figures, serpents and the solar barque between text columns.
  gates(c, W, H, rnd, o, paint) {
    const n = o.n || 3, h = H / n;
    for (let r = 0; r < n; r++) {
      const base = (r + 1) * h - h * .08, fig = h * .5, s = fig / 112;
      c.fillStyle = paint ? MH_RELIEF_PAINT.blue : '#fff'; c.fillRect(0, base + h * .03, W, Math.max(1.5, h * .015));
      if (r === 1) { // the barque of the sun
        const x = W * (.3 + rnd() * .3); c.fillStyle = paint ? MH_RELIEF_PAINT.gold : '#fff';
        c.beginPath(); c.moveTo(x - fig * 1.1, base - fig * .3); c.quadraticCurveTo(x, base + fig * .05, x + fig * 1.1, base - fig * .3); c.lineTo(x + fig * .9, base - fig * .12); c.lineTo(x - fig * .9, base - fig * .12); c.fill();
        mhReliefFigure(c, x, base - fig * .16, s * .9, 1, {head: 'ram', crown: 'sun', staff: false}, paint);
        for (let k = 0; k < 4; k++) mhReliefFigure(c, x - fig * (2 + k * .55), base, s * .8, 1, {pose: 'stand', crown: 'none', staff: false, ankh: false}, paint);
      }
      for (let k = 0; k < Math.round(W / (fig * .7)); k++) {
        const x = (k + .5) * fig * .7; if (r === 1 && x > W * .15 && x < W * .7) continue;
        if (k % 5 === 4) { c.strokeStyle = paint ? MH_RELIEF_PAINT.green : '#fff'; c.lineWidth = fig * .06; c.beginPath(); c.moveTo(x - fig * .3, base - fig * .1); for (let q = 0; q < 6; q++) c.quadraticCurveTo(x - fig * .3 + q * fig * .12 + fig * .06, base - fig * (q % 2 ? .25 : -.05), x - fig * .3 + (q + 1) * fig * .12, base - fig * .1); c.stroke(); }
        else mhReliefFigure(c, x, base, s, 1, {pose: k % 3 ? 'mummy' : 'adore', crown: k % 3 ? 'cap' : 'none', paint: {body: '#ece4d0'}}, paint);
      }
      for (let k = 0; k < Math.round(W / (fig * .14)); k++) mhReliefColumn(c, (k + .5) * fig * .14, base - h * .9, base - fig * 1.18, fig * .13, rnd, paint, MH_RELIEF_PAINT.green, false);
    }
  },
  // Greek sculptured frieze: pairs of combatants (an Amazonomachy, as on the Mausoleum), blue ground.
  battle(c, W, H, rnd, o, paint) {
    if (paint) { c.fillStyle = '#5f87a8'; c.fillRect(0, 0, W, H); }
    const fig = H * .86, s = fig / 112, n = Math.max(2, Math.round(W / (fig * 1.1)));
    for (let k = 0; k < n; k++) {
      const x = (k + .5) * W / n, d = k % 2 ? 1 : -1;
      mhReliefFigure(c, x - d * fig * .18, H * .97, s, d, {pose: 'smite', crown: 'helmet', armour: true, paint: {skin: '#d9cdb8', kilt: '#e8e0cf'}}, paint);
      mhReliefFigure(c, x + d * fig * .2, H * .97, s, -d, {pose: rnd() < .4 ? 'kneel' : 'stand', female: true, crown: 'none', staff: false, ankh: false, paint: {fskin: '#e1d6c3', kilt: '#e8e0cf'}}, paint);
      c.fillStyle = paint ? '#c9b37a' : '#fff'; c.beginPath(); c.ellipse(x + d * fig * .3, H * .55, fig * .12, fig * .16, 0, 0, 7); c.fill(); // shield
    }
  },
  // Kom el-Shoqafa: Anubis as a Roman soldier, beside the door of the burial chamber.
  anubisGuard(c, W, H, rnd, o, paint) {
    const base = H * .97, s = H * .86 / 112, dir = o.dir || 1, f = k => paint ? MH_RELIEF_PAINT[k] : '#fff';
    mhReliefFigure(c, W * .45, base, s, dir, {head: 'jackal', armour: true, pose: 'stand', staff: false, ankh: false, paint: {kilt: '#a83a26'}}, paint);
    c.fillStyle = f('gold'); c.fillRect(W * .45 + dir * s * 18 - s, base - s * 118, s * 2, s * 116); // spear
    c.beginPath(); c.moveTo(W * .45 + dir * s * 18, base - s * 126); c.lineTo(W * .45 + dir * s * 18 - s * 3, base - s * 116); c.lineTo(W * .45 + dir * s * 18 + s * 3, base - s * 116); c.fill();
    c.beginPath(); c.ellipse(W * .45 - dir * s * 9, base - s * 52, s * 11, s * 18, 0, 0, 7); c.fill(); // shield
  },
  // Kom el-Shoqafa: the Agathodaimon serpent with the double crown, holding caduceus and thyrsus; gorgoneion shield above.
  serpent(c, W, H, rnd, o, paint) {
    const f = k => paint ? MH_RELIEF_PAINT[k] : '#fff', cx = W / 2, dir = o.dir || 1;
    c.strokeStyle = f('green'); c.lineWidth = W * .1; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx - W * .25, H * .95);
    for (let k = 0; k < 5; k++) c.quadraticCurveTo(cx + (k % 2 ? -1 : 1) * W * .32, H * (.86 - k * .08), cx, H * (.8 - k * .08));
    c.lineTo(cx + dir * W * .05, H * .38); c.stroke();
    c.fillStyle = f('green'); c.beginPath(); c.ellipse(cx + dir * W * .1, H * .36, W * .12, W * .07, 0, 0, 7); c.fill();
    c.fillStyle = f('red'); c.fillRect(cx - W * .06, H * .27, W * .2, H * .06); c.fillStyle = f('crown'); c.beginPath(); c.ellipse(cx + W * .04, H * .22, W * .06, H * .06, 0, 0, 7); c.fill();
    c.fillStyle = f('gold'); c.fillRect(cx - dir * W * .3, H * .4, W * .03, H * .45); c.beginPath(); c.arc(cx - dir * W * .285, H * .38, W * .06, 0, 7); c.fill();
    c.beginPath(); c.arc(cx, H * .08, W * .14, 0, 7); c.fill(); c.fillStyle = f('black'); c.beginPath(); c.arc(cx, H * .08, W * .07, 0, 7); c.fill();
  },
  // Kom el-Shoqafa main tomb: mummy on the lion bed with Anubis and the gods (central niche), Apis (side niches).
  embalming(c, W, H, rnd, o, paint) {
    const base = H * .82, fig = H * .55, s = fig / 112;
    const P = MH_RELIEF_PAINT, f = k => paint ? P[k] : '#fff';
    if (o.apis) { // the Apis bull with the sun disc between its horns, on a pedestal, receiving the king's offering
      const bx = W * .52, by = base - fig * .3;
      c.fillStyle = f('gold'); c.fillRect(W * .3, by, W * .44, fig * .3);
      c.fillStyle = f('black'); c.beginPath(); c.ellipse(bx, by - fig * .3, fig * .36, fig * .15, 0, 0, 7); c.fill();
      for (const dx of [-.27, -.19, .17, .25]) c.fillRect(bx + dx * fig - fig * .028, by - fig * .24, fig * .056, fig * .24);
      c.beginPath(); c.moveTo(bx + fig * .25, by - fig * .38); c.lineTo(bx + fig * .46, by - fig * .44); c.lineTo(bx + fig * .52, by - fig * .3); c.lineTo(bx + fig * .44, by - fig * .24); c.lineTo(bx + fig * .3, by - fig * .22); c.fill();
      c.beginPath(); c.moveTo(bx - fig * .35, by - fig * .32); c.quadraticCurveTo(bx - fig * .48, by - fig * .2, bx - fig * .44, by - fig * .06); c.lineWidth = fig * .02; c.strokeStyle = f('black'); c.stroke();
      c.strokeStyle = f('kilt'); c.lineWidth = fig * .025; c.beginPath(); c.arc(bx + fig * .44, by - fig * .5, fig * .08, Math.PI * .1, Math.PI * .9, true); c.stroke();
      c.fillStyle = f('red'); c.beginPath(); c.arc(bx + fig * .44, by - fig * .6, fig * .07, 0, 7); c.fill();
      c.fillStyle = f('white'); c.beginPath(); c.moveTo(bx - fig * .1, by - fig * .44); c.lineTo(bx + fig * .1, by - fig * .44); c.lineTo(bx, by - fig * .38); c.fill();
      mhReliefFigure(c, W * .14, base, s, 1, {pose: 'offer', crown: 'double', gift: 'maat'}, paint);
      mhReliefFigure(c, W * .88, base, s, -1, {female: true, dress: true, crown: 'disk', staff: false, pose: 'adore'}, paint);
    } else { // Anubis behind the lion-headed bed, tending the mummy; Thoth and Horus at the ends
      mhReliefFigure(c, W * .5, base - fig * .05, s * .95, 1, {head: 'jackal', pose: 'adore', staff: false, ankh: false}, paint);
      c.fillStyle = f('gold'); c.fillRect(W * .25, base - fig * .34, W * .5, fig * .06);
      for (const x of [.27, .71]) c.fillRect(W * x, base - fig * .34, W * .022, fig * .34);
      c.beginPath(); c.moveTo(W * .75, base - fig * .3); c.lineTo(W * .79, base - fig * .5); c.lineTo(W * .83, base - fig * .48); c.lineTo(W * .81, base - fig * .38); c.lineTo(W * .76, base - fig * .28); c.fill();
      c.beginPath(); c.moveTo(W * .25, base - fig * .32); c.quadraticCurveTo(W * .2, base - fig * .38, W * .22, base - fig * .46); c.lineWidth = fig * .02; c.strokeStyle = f('gold'); c.stroke();
      c.fillStyle = f('white'); c.beginPath(); c.ellipse(W * .5, base - fig * .4, W * .2, fig * .065, 0, 0, 7); c.fill();
      c.fillStyle = f('gold'); c.beginPath(); c.ellipse(W * .69, base - fig * .43, W * .025, fig * .05, 0, 0, 7); c.fill();
      mhReliefFigure(c, W * .13, base, s, 1, {head: 'ibis', crown: 'none', pose: 'adore'}, paint);
      mhReliefFigure(c, W * .87, base, s, -1, {head: 'falcon', crown: 'double', pose: 'offer', gift: 'jars'}, paint);
    }
    for (let k = 0; k < 11; k++) mhReliefColumn(c, W * (.08 + k * .084), H * .05, H * .2, W * .05, rnd, paint);
    mhReliefWingDisk(c, W / 2, H * .26, W * .7, paint);
  }
};

// Draws one wall picture. Returns a canvas whose alpha carries the carving; the stone shows through.
function mhPaintRelief(kind, seed, w, h, opt = {}) {
  const W = Math.max(64, Math.round(w)), H = Math.max(64, Math.round(h));
  const make = () => { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; return cv; };
  const mask = make(), mc = mask.getContext('2d');
  const scene = MH_RELIEF_SCENES[kind] || MH_RELIEF_SCENES.registers;
  scene(mc, W, H, mhReliefRand(seed), opt, false);
  if (opt.grooves) { mc.globalCompositeOperation = 'destination-out'; for (const [a, b] of opt.grooves) mc.fillRect(a * W, H * (1 - opt.groovesTop), (b - a) * W, H * opt.groovesTop); mc.globalCompositeOperation = 'source-over'; }
  const out = make(), oc = out.getContext('2d');
  const d = Math.max(1.2, Math.min(W, H) * (opt.depth || .0055)), raised = !!opt.raised;
  const layer = (dx, dy, colour, cut) => { // mask shifted, tinted, optionally minus the unshifted mask
    const t = make(), tc = t.getContext('2d');
    tc.drawImage(mask, dx, dy); tc.globalCompositeOperation = 'source-in'; tc.fillStyle = colour; tc.fillRect(0, 0, W, H);
    if (cut) { tc.globalCompositeOperation = 'destination-out'; tc.drawImage(mask, 0, 0); }
    return t;
  };
  if (opt.paint) { // faded pigment inside the figures
    const pc = make(), pcc = pc.getContext('2d'); scene(pcc, W, H, mhReliefRand(seed), opt, true);
    pcc.globalCompositeOperation = 'destination-in'; pcc.drawImage(mask, 0, 0);
    oc.globalAlpha = opt.paint; oc.drawImage(pc, 0, 0); oc.globalAlpha = 1;
  } else { oc.globalAlpha = raised ? .08 : .26; oc.drawImage(layer(0, 0, '#3a2a1a'), 0, 0); oc.globalAlpha = 1; }
  if (raised) { oc.drawImage(layer(d, d, 'rgba(40,26,14,.62)', true), 0, 0); oc.globalCompositeOperation = 'source-atop'; oc.globalCompositeOperation = 'source-over';
    const hi = make(), hc = hi.getContext('2d'); hc.drawImage(mask, 0, 0); hc.globalCompositeOperation = 'destination-out'; hc.drawImage(mask, d * .7, d * .7);
    hc.globalCompositeOperation = 'source-in'; hc.fillStyle = 'rgba(255,244,222,.5)'; hc.fillRect(0, 0, W, H); oc.drawImage(hi, 0, 0);
  } else { // sunk: the upper-left lip shades the cut, the lower-right side catches light
    const sh = make(), sc = sh.getContext('2d'); sc.drawImage(mask, 0, 0); sc.globalCompositeOperation = 'destination-out'; sc.drawImage(mask, d, d);
    sc.globalCompositeOperation = 'source-in'; sc.fillStyle = 'rgba(34,21,10,.9)'; sc.fillRect(0, 0, W, H); oc.drawImage(sh, 0, 0);
    const hi = make(), hc = hi.getContext('2d'); hc.drawImage(mask, 0, 0); hc.globalCompositeOperation = 'destination-out'; hc.drawImage(mask, -d * .8, -d * .8);
    hc.globalCompositeOperation = 'source-in'; hc.fillStyle = 'rgba(255,242,218,.6)'; hc.fillRect(0, 0, W, H); oc.drawImage(hi, 0, 0);
  }
  if (opt.wear !== 0) { // weathering: patches where the surface has scaled away
    const r = mhReliefRand(seed * 7 + 3); oc.globalCompositeOperation = 'destination-out';
    for (let k = 0; k < 24 * (opt.wear ?? 1); k++) { oc.globalAlpha = .25 + r() * .5; oc.beginPath(); oc.ellipse(r() * W, r() * H, (4 + r() * 30) * W / 1024, (3 + r() * 18) * W / 1024, r() * 3, 0, 7); oc.fill(); }
    oc.globalAlpha = 1; oc.globalCompositeOperation = 'source-over';
  }
  if (opt.grooves) { // the mast channels stay dark and plain
    oc.fillStyle = 'rgba(30,22,14,.35)'; for (const [a, b] of opt.grooves) oc.fillRect(a * W, H * (1 - opt.groovesTop), (b - a) * W, H * opt.groovesTop);
  }
  return out;
}
