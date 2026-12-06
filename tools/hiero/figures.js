// ---------------------------------------------------------------------------------------------
// Figures. Drawn on the squared grid of the Egyptian draughtsmen: soles 0, knee 6, buttocks 9.5,
// waist 11.3, armpit 14.5, shoulders 16, hairline 18, crown of the head 19 (Robins, Proportion and Style
// in Ancient Egyptian Art). Shoulders frontal and six squares wide, head, hips and legs in profile, the far
// leg advanced; women with the feet together. All coordinates below are in squares, x toward the face.
const MH_RELIEF_PAINT = {skin: '#9a4f2f', fskin: '#d9a95e', kilt: '#ece4d0', crown: '#ece4d0', red: '#a83a26', blue: '#2f5f8f',
  green: '#3f7d5c', gold: '#c99a3a', black: '#2b2622', wig: '#23364f', text: '#2f5f8f', bed: '#c99a3a', white: '#ece4d0', line: 'rgba(40,26,16,.75)'};
function mhReliefRand(seed) {
  let s = (Math.imul(seed | 0, 2654435761) >>> 0) || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
// A closed shape through the points, corners rounded by r (0 = sharp, 1 = fully smooth).
function mhShape(c, pts, r = .5) {
  const n = pts.length; c.beginPath();
  for (let i = 0; i < n; i++) {
    const a = pts[(i + n - 1) % n], b = pts[i], d = pts[(i + 1) % n];
    const p = [b[0] + (a[0] - b[0]) * r * .5, b[1] + (a[1] - b[1]) * r * .5], q = [b[0] + (d[0] - b[0]) * r * .5, b[1] + (d[1] - b[1]) * r * .5];
    if (i === 0) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]);
    c.quadraticCurveTo(b[0], b[1], q[0], q[1]);
  }
  c.closePath();
}
// A tapered limb along a centre line of [x, y, width] stations.
function mhLimb(c, pts) {
  const L = [], R = [], n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    const w = pts[i][2] / 2; L.push([pts[i][0] - dy * w, pts[i][1] + dx * w]); R.unshift([pts[i][0] + dy * w, pts[i][1] - dx * w]);
  }
  mhShape(c, [...L, ...R], .7);
}
// One figure. (X, Y): the point between the feet on the base line; S: pixels per unit, 100 units from the sole to
// the top of the head; dir +1 faces right. o: pose (stand, offer, adore, smite, seated, mummy, kneel, bound, archer),
// head (man, falcon, ibis, ram, jackal, croc, lion, bull), crown, female, dress, beard, gift, staff, ankh, armour,
// long (long kilt), royal (shendyt with apron, bull's tail, uraeus), paint (colour overrides).
function mhReliefFigure(c, X, Y, S, dir, o, paint) {
  const P = MH_RELIEF_PAINT, k = S * 100 / 19, col = key => paint ? (o.paint?.[key] || P[key] || key) : '#fff';
  c.save(); c.translate(X, Y); c.scale(dir * k, -k); c.lineJoin = 'round'; c.lineCap = 'round';
  const fill = key => { c.fillStyle = col(key); c.fill(); };
  const shape = (pts, key, r) => { mhShape(c, pts, r); fill(key); };
  const limb = (pts, key) => { mhLimb(c, pts); fill(key); };
  const disc = (x, y, r, key, ry) => { c.beginPath(); c.ellipse(x, y, r, ry || r, 0, 0, 7); fill(key); };
  // an inner line: cut into the mask (it shades as an incised line), dark in the painted layer
  const line = (pts, w = .13, key) => {
    c.save(); if (!paint) c.globalCompositeOperation = 'destination-out';
    c.strokeStyle = paint ? (key ? col(key) : P.line) : '#000'; c.lineWidth = w; c.beginPath();
    pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.restore();
  };
  const stroke = (pts, w, key) => { c.strokeStyle = col(key); c.lineWidth = w; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); };
  const pose = o.pose || 'stand', woman = !!o.female, skin = woman ? 'fskin' : 'skin';
  const seated = pose === 'seated', mummy = pose === 'mummy', kneel = pose === 'kneel' || pose === 'bound', smite = pose === 'smite';
  const royal = o.royal ?? (['white', 'red', 'double', 'blue', 'nemes', 'atef', 'cap'].includes(o.crown) && !o.head && !o.female && !o.divine);
  const god = !!o.head && o.head !== 'man' || !!o.divine;

  // ---- legs and lower body
  const foot = (hx, len = 3.05, key = skin) => shape([[hx - .55, 0], [hx - .5, .95], [hx + .35, 1.15], [hx + 1.3, .62], [hx + len - .55, .34], [hx + len - .5, 0]], key, .45);
  const leg = (hipX, kneeX, ankleX, hipY = 9.5) => limb([[hipX, hipY, 2.3], [(hipX + kneeX) / 2, hipY * .5 + 3.9, 1.95], [kneeX, 6, 1.4], [kneeX * .55 + ankleX * .45, 4.3, 1.55], [kneeX * .25 + ankleX * .75, 2.5, 1.05], [ankleX, 1.05, .82]], skin);
  let lift = 0; // how far the upper body sits below the standing height
  if (seated) {
    lift = 4;
    // block throne with a low back and a cushion, on a plinth
    shape([[-3.9, .5], [.3, .5], [.3, 5.6], [-3.1, 5.6], [-3.1, 7.3], [-3.9, 7.3]], 'gold', .08);
    if (paint) { c.fillStyle = col('blue'); c.fillRect(-3.6, .9, 3.6, 4.4); c.fillStyle = col('red'); c.fillRect(-3.6, .9, 1.3, 1.5); }
    shape([[-4.4, 0], [4.6, 0], [4.6, .5], [-4.4, .5]], 'gold', .05);
    limb([[-1.6, 6.5, 2.1], [.6, 6.45, 1.9], [2.7, 6.3, 1.5]], woman || o.dress ? (o.paint?.dress ? 'dress' : 'red') : 'kilt');
    limb([[2.75, 6.2, 1.35], [2.9, 4.2, 1.45], [3.0, 2.4, 1.0], [3.05, 1.5, .8]], woman || o.dress ? (o.paint?.dress ? 'dress' : 'red') : skin);
    c.save(); c.translate(0, .5); foot(2.6); c.restore();
  } else if (mummy) {
    // one wrapped body: feet together on a low plinth
    shape([[-1.9, 0], [3.4, 0], [3.4, .45], [-1.9, .45]], 'gold', .05);
    shape([[-1.0, .45], [2.6, .45], [2.5, 1.2], [1.25, 1.75], [1.3, 5.5], [1.5, 9.2], [1.35, 11.4], [-1.15, 11.4], [-1.55, 9.6], [-1.2, 6.2], [-.95, 2.2]], o.paint?.body ? 'body' : 'white', .5);
  } else if (kneel) {
    limb([[-.3, 4.3, 2.0], [1.4, 3.2, 1.6], [2.6, 1.3, 1.3]], skin); limb([[2.6, 1.2, 1.2], [.6, .65, 1.0], [-1.6, .6, .8]], skin);
    shape([[-2.9, 0], [-1.3, 0], [-1.2, .9], [-2.2, 1.0], [-2.9, .5]], skin, .5);
    lift = 6.2;
  } else if (woman || o.dress) {
    foot(-.8, 2.9); foot(-.2, 2.9);
    // the sheath dress from under the breast to the ankles
    shape([[-1.15, 13.6], [1.2, 13.6], [1.3, 11.4], [1.55, 9.2], [1.35, 5.6], [1.15, 1.25], [-1.0, 1.25], [-1.15, 5.6], [-1.75, 9.4], [-1.25, 11.4]], o.paint?.dress ? 'dress' : 'red', .55);
    line([[-.9, 1.6], [1.1, 1.6]], .1);
  } else {
    const st = smite ? 1.75 : pose === 'archer' ? 1.2 : 1;
    const hipY = smite ? 9.2 : 9.5;
    foot(1.15 * st + (smite ? .9 : 0)); leg(.55, 1.3 * st, 1.75 * st + (smite ? .9 : 0), hipY);
    foot(-2.0 * st - (smite ? .9 : 0)); leg(-.55, -1.3 * st, -1.95 * st - (smite ? .9 : 0), hipY);
    if (smite) lift = .3;
  }
  c.translate(0, -lift);
  // ---- kilt
  if (!mummy && !woman && !o.dress && !kneel) {
    if (royal && !seated) limb([[-1.2, 10.8, .5], [-1.9, 8, .4], [-2.3, 4.5, .4], [-2.5, 1.9 + lift, .3]], 'kilt'); // the bull's tail
    if (!seated) {
      if (o.long) shape([[-1.25, 11.5], [1.3, 11.5], [1.9, 8], [2.3, 3.4], [-2.0, 3.4], [-1.8, 8.6]], 'kilt', .3);
      else shape([[-1.25, 11.5], [1.3, 11.5], [1.75, 9.3], [2.15, 7.0], [-1.75, 7.0], [-1.7, 9.4]], 'kilt', .3);
      if (royal || o.apron) { shape([[.2, 11.3], [1.3, 11.3], [3.35, 7.7], [.75, 7.25]], paint ? (o.paint?.apron ? 'apron' : 'gold') : 'kilt', .2); line([[.3, 11.1], [.8, 7.4]], .1); }
      else line([[1.1, 11.2], [.2, 7.1]], .1);
    } else shape([[-1.9, 11.5], [1.3, 11.5], [1.6, 9.8], [-1.9, 9.6]], woman || o.dress ? (o.paint?.dress ? 'dress' : 'red') : 'kilt', .3);
    line([[-1.25, 11.25], [1.3, 11.25]], .12);
  }
  if (kneel) shape([[-1.3, 11.6], [1.3, 11.6], [1.9, 9.6], [-1.5, 9.2]], 'kilt', .3);
  // ---- torso
  if (smite) { c.translate(.5, 9.3); c.rotate(-.13); c.translate(-.5, -9.3); }
  if (mummy) {
    shape([[-1.2, 11.2], [-1.6, 13.2], [-2.75, 15.7], [-2.45, 16.25], [-.6, 16.45], [.7, 16.4], [2.45, 16.2], [2.75, 15.6], [1.7, 13.4], [1.4, 11.2]], o.paint?.body ? 'body' : 'white', .5);
  } else {
    const top = woman || o.dress ? 'fskin' : skin;
    shape([[-1.2, 11.3], [-1.45, 12.8], [-2.2, 14.6], [-3.05, 15.6], [-2.75, 16.2], [-.6, 16.4], [.7, 16.35], [2.75, 16.15], [3.05, 15.55], [2.15, 14.5], [1.5, 12.9], [1.25, 11.3]], woman ? skin : o.dress ? 'fskin' : skin, .45);
    if (woman) { // breast in profile, straps of the dress
      shape([[.9, 14.9], [1.75, 14.3], [1.55, 13.6], [.8, 13.5]], skin, .7);
      line([[-.9, 13.6], [-1.6, 15.9]], .16, o.paint?.dress ? 'dress' : 'red'); line([[.9, 13.6], [1.5, 15.9]], .16, o.paint?.dress ? 'dress' : 'red');
    }
    if (o.armour) { shape([[-1.25, 11.2], [-1.5, 12.8], [-2.4, 15.2], [2.4, 15.2], [1.55, 12.9], [1.3, 11.2]], 'gold', .3); for (let i = 0; i < 5; i++) shape([[-1.25 + i * .52, 11.3], [-.85 + i * .52, 11.3], [-.85 + i * .52, 9.3], [-1.25 + i * .52, 9.3]], 'red', .2); }
  }
  // broad collar
  if (o.collar !== false && !o.armour && !kneel) {
    c.beginPath(); c.moveTo(-1.9, 16.1); c.quadraticCurveTo(0, 13.5, 2.0, 16.05); c.lineTo(.7, 16.3); c.lineTo(-.6, 16.35); c.closePath(); fill(mummy ? 'green' : 'blue');
    if (paint) { c.strokeStyle = col('gold'); c.lineWidth = .16; c.beginPath(); c.moveTo(-1.6, 15.95); c.quadraticCurveTo(0, 14.0, 1.7, 15.9); c.stroke(); }
    else { c.save(); c.globalCompositeOperation = 'destination-out'; c.strokeStyle = '#000'; c.lineWidth = .11; c.beginPath(); c.moveTo(-1.9, 16.1); c.quadraticCurveTo(0, 13.5, 2.0, 16.05); c.stroke(); c.restore(); }
  }
  shape([[-.55, 16.2], [.6, 16.2], [.62, 17.0], [-.6, 17.1]], mummy && o.paint?.skin ? 'skin' : skin, .3); // neck
  // ---- arms
  const arm = (sh, el, hand, key = skin, open = false) => {
    limb([[sh[0], sh[1], 1.15], [(sh[0] + el[0]) / 2, (sh[1] + el[1]) / 2, 1.0], [el[0], el[1], .85], [(el[0] + hand[0]) / 2, (el[1] + hand[1]) / 2, .78], [hand[0], hand[1], .58]], key);
    const a = Math.atan2(hand[1] - el[1], hand[0] - el[0]);
    if (open) limb([[hand[0], hand[1], .6], [hand[0] + Math.cos(a) * .7, hand[1] + Math.sin(a) * .7, .62], [hand[0] + Math.cos(a) * 1.35, hand[1] + Math.sin(a) * 1.35, .3]], key);
    else disc(hand[0] + Math.cos(a) * .25, hand[1] + Math.sin(a) * .25, .42, key);
  };
  const A = [2.6, 15.55], Bk = [-2.6, 15.55]; // front and back shoulders
  const ankh = (x, y) => { c.strokeStyle = col('gold'); c.lineWidth = .24; c.beginPath(); c.ellipse(x, y - .15, .36, .56, 0, 0, 7); c.stroke(); stroke([[x, y - .7], [x, y - 2.0]], .26, 'gold'); stroke([[x - .62, y - .82], [x + .62, y - .82]], .26, 'gold'); };
  const was = (x, y0, y1) => { stroke([[x, y0], [x, y1]], .2, 'gold'); stroke([[x, y1], [x + .75, y1 - .28], [x + 1.05, y1 - .75]], .27, 'gold'); stroke([[x, y1], [x - .45, y1 + .4]], .2, 'gold'); stroke([[x, y0 + .5], [x - .32, y0], [x, y0 + .5], [x + .32, y0]], .17, 'gold'); };
  const papyrus = (x, y0, y1) => { stroke([[x, y0], [x, y1]], .17, 'green'); shape([[x - .12, y1 - .1], [x - .75, y1 + .9], [x + .75, y1 + .9], [x + .12, y1 - .1]], 'green', .3); };
  let hands = null; // where the offering is held
  if (mummy) {
    // hands out of the wrappings at the chest
    disc(1.2, 13.6, .42, o.paint?.skin ? 'skin' : skin); disc(1.25, 12.7, .42, o.paint?.skin ? 'skin' : skin);
    if (o.sceptre === 'ptah') { was(2.0, lift + .5, 15.2); stroke([[1.75, 13.9], [2.25, 13.9]], .2, 'gold'); stroke([[1.75, 13.3], [2.25, 13.3]], .2, 'gold'); }
    else if (o.sceptre === 'min') { arm(Bk, [-3.6, 17.2], [-2.7, 19.2], o.paint?.skin ? 'skin' : skin, true); stroke([[-2.6, 19.6], [-3.9, 20.4], [-2.2, 21.2]], .2, 'gold'); }
    else { stroke([[1.2, 12.6], [1.7, 16.6], [2.3, 17.1], [2.75, 16.5]], .2, 'gold'); stroke([[1.25, 13.7], [.2, 17.2]], .2, 'blue'); for (const d of [-.25, .15, .55]) stroke([[.2, 17.2], [-.9 + d, 15.4]], .13, 'blue'); }
  } else if (smite) {
    arm(Bk, [-4.5, 17.1], [-3.4, 19.5]);
    // pear-headed mace swung behind the head
    stroke([[-3.3, 19.7], [-6.9, 21.5]], .2, 'black'); c.save(); c.translate(-7.2, 21.65); c.rotate(-.46); disc(0, 0, .72, 'white', .5); c.restore();
    arm(A, [4.9, 13.9], [7.0, 13.0]); hands = [7.3, 12.9];
  } else if (pose === 'offer') {
    arm(Bk, [.6, 12.9], [5.2, 13.3], skin, !o.gift || o.gift === 'bread'); arm(A, [4.2, 13.2], [6.0, 14.5], skin, !o.gift || o.gift === 'bread'); hands = [6.4, 14.4];
    line([[-1.3, 14.2], [.5, 13.0], [2.2, 13.15]], .1);
  } else if (pose === 'adore') {
    arm(Bk, [1.4, 13.6], [4.5, 16.2], skin, true); arm(A, [4.3, 14.3], [5.4, 16.9], skin, true); line([[-.8, 14.4], [1.3, 13.6]], .1);
  } else if (pose === 'bound' || kneel) {
    if (pose === 'bound') { arm(Bk, [-3.0, 12.8], [-1.6, 11.2]); arm(A, [1.0, 12.4], [-1.3, 11.1]); }
    else { arm(Bk, [-.2, 14.2], [2.6, 17.4], skin, true); arm(A, [3.4, 14.2], [4.2, 17.6], skin, true); } // arms raised for mercy
  } else if (pose === 'archer') {
    arm(A, [5.0, 15.8], [7.6, 16.0]); arm(Bk, [-.6, 14.4], [1.6, 15.9]);
    c.strokeStyle = col('black'); c.lineWidth = .22; c.beginPath(); c.arc(4.6, 16.0, 3.6, -1.15, 1.15); c.stroke();
    stroke([[6.1, 19.25], [6.1, 12.75]], .08, 'black'); stroke([[1.4, 16.0], [9.4, 16.0]], .12, 'black');
  } else {
    // one arm at the side with the sign of life, the other forward on the staff
    arm(Bk, [-3.05, 12.6], [-2.75, 9.9]); if (o.ankh !== false) ankh(-2.75, 9.4);
    if (woman) { arm(A, [3.3, 13.0], [5.0, 12.6]); if (o.staff !== false) papyrus(5.3, seated ? lift + .6 : .3, 16.4); }
    else { arm(A, [3.4, 12.9], [5.1, 12.7]); if (o.staff !== false) was(5.4, seated ? lift + .6 : .3, 17.6); }
  }
  if (hands && pose === 'offer') {
    const [hx, hy] = hands, g = o.gift;
    if (g === 'jars') { for (const dx of [-.9, .15]) { disc(hx + dx, hy + .75, .52, 'gold', .62); shape([[hx + dx - .3, hy + 1.2], [hx + dx + .3, hy + 1.2], [hx + dx + .36, hy + 1.6], [hx + dx - .36, hy + 1.6]], 'gold', .2); } }
    else if (g === 'incense') { stroke([[hx - 1.6, hy + .1], [hx + 1.6, hy + .35]], .22, 'gold'); disc(hx + 1.8, hy + .7, .42, 'gold'); stroke([[hx + 1.8, hy + 1.2], [hx + 2.0, hy + 2.0], [hx + 1.7, hy + 2.7]], .12, 'kilt'); disc(hx - .2, hy + .5, .3, 'red'); }
    else if (g === 'maat') { shape([[hx - .8, hy + .2], [hx + .8, hy + .2], [hx + .55, hy - .25], [hx - .55, hy - .25]], 'gold', .3); limb([[hx - .2, hy + .3, .8], [hx - .1, hy + 1.2, .7], [hx, hy + 1.6, .5]], 'kilt'); disc(hx + .05, hy + 1.95, .3, 'skin'); shape([[hx - .05, hy + 2.2], [hx + .15, hy + 2.2], [hx + .5, hy + 3.2], [hx + .05, hy + 3.3]], 'green', .5); }
    else if (g === 'lotus') { stroke([[hx - .4, hy], [hx + .2, hy + 1.6]], .13, 'green'); shape([[hx + .2, hy + 1.5], [hx - .5, hy + 2.5], [hx + .25, hy + 2.2], [hx + 1.0, hy + 2.6], [hx + .5, hy + 1.5]], 'blue', .3); }
    else if (g === 'field') { shape([[hx - 1.0, hy + .1], [hx + 1.0, hy + .1], [hx + 1.0, hy + .5], [hx - 1.0, hy + .5]], 'green', .1); for (const dx of [-.6, 0, .6]) shape([[hx + dx - .12, hy + .5], [hx + dx - .3, hy + 1.5], [hx + dx + .3, hy + 1.5], [hx + dx + .12, hy + .5]], 'green', .4); }
    else if (g !== 'none') { shape([[hx - 1.2, hy + .15], [hx + 1.2, hy + .15], [hx + .9, hy - .2], [hx - .9, hy - .2]], 'gold', .3); for (const dx of [-.7, 0, .7]) disc(hx + dx, hy + .55, .36, 'white', .42); }
  }
  // ---- head
  const head = o.head || 'man', hs = mummy && o.paint?.skin ? 'skin' : skin;
  const lappets = key => { // tripartite wig: behind the shoulder and down onto the chest
    shape([[-1.2, 18.6], [-.2, 19.0], [.7, 18.75], [.85, 18.1], [.25, 17.6], [.2, 16.6], [1.25, 16.2], [1.3, 14.1], [.35, 14.1], [.2, 15.9], [-.5, 16.5], [-1.0, 15.2], [-1.9, 15.2], [-1.75, 17.2]], key, .35);
  };
  if (head === 'man') {
    // profile: skull, brow, nose, lips, chin
    shape([[-.55, 16.6], [-1.02, 17.4], [-.95, 18.3], [-.35, 18.92], [.45, 18.9], [.98, 18.4], [1.08, 17.85], [1.52, 17.28], [1.2, 17.12], [1.3, 16.92], [1.18, 16.75], [1.08, 16.38], [.5, 16.15], [.3, 16.4]], hs, .5);
    if (o.beard) shape([[.75, 16.35], [1.1, 16.35], [1.35, 15.0], [.95, 14.95]], paint ? 'black' : hs, .25);
  } else if (head === 'falcon') {
    lappets('wig');
    shape([[-.5, 16.7], [-.95, 17.5], [-.8, 18.4], [-.1, 18.95], [.7, 18.75], [1.15, 18.2], [1.45, 17.75], [1.9, 17.2], [1.6, 17.05], [1.2, 17.35], [.95, 16.8], [.4, 16.4]], 'white', .55);
    shape([[1.2, 17.9], [1.95, 17.25], [1.55, 17.05], [1.15, 17.4]], 'black', .4);
  } else if (head === 'ibis') {
    lappets('wig'); shape([[-.5, 16.7], [-.9, 17.5], [-.6, 18.4], [.1, 18.8], [.8, 18.45], [1.0, 17.8], [.7, 16.9], [.3, 16.5]], 'black', .6);
    c.strokeStyle = col('black'); c.lineWidth = .3; c.beginPath(); c.moveTo(.8, 18.0); c.quadraticCurveTo(2.9, 17.7, 3.2, 15.5); c.stroke();
  } else if (head === 'ram') {
    lappets('wig'); shape([[-.5, 16.7], [-.9, 17.5], [-.7, 18.4], [0, 18.9], [.8, 18.7], [1.4, 18.0], [2.2, 17.2], [2.15, 16.7], [1.5, 16.6], [.9, 16.5], [.4, 16.35]], 'kilt', .5);
    c.strokeStyle = col('gold'); c.lineWidth = .3; c.beginPath(); c.arc(-.1, 17.7, .75, .4, 5.2); c.stroke();
  } else if (head === 'jackal') {
    lappets('wig'); shape([[-.5, 16.7], [-.9, 17.5], [-.7, 18.5], [0, 18.9], [.8, 18.6], [1.6, 18.1], [2.9, 17.6], [2.9, 17.2], [1.5, 17.0], [.9, 16.6], [.4, 16.4]], 'black', .45);
    shape([[-.75, 18.4], [-.5, 20.5], [-.05, 18.8]], 'black', .2); shape([[-.1, 18.7], [.35, 20.6], [.7, 18.6]], 'black', .2);
  } else if (head === 'croc') {
    lappets('wig'); shape([[-.5, 16.7], [-.9, 17.5], [-.7, 18.4], [0, 18.8], [.9, 18.6], [1.6, 18.0], [3.3, 17.7], [3.4, 17.3], [1.6, 17.0], [.9, 16.6], [.4, 16.4]], 'green', .4);
    line([[1.3, 17.35], [3.2, 17.5]], .08);
  } else if (head === 'lion') {
    lappets('wig'); shape([[-.5, 16.7], [-.95, 17.5], [-.8, 18.5], [-.1, 18.95], [.8, 18.75], [1.45, 18.1], [1.75, 17.4], [1.5, 16.85], [.9, 16.6], [.4, 16.4]], 'gold', .6);
    disc(-.2, 18.85, .35, 'gold');
  } else if (head === 'bull') {
    shape([[-.5, 16.7], [-.9, 17.5], [-.7, 18.5], [0, 18.9], [.9, 18.6], [1.9, 17.6], [1.9, 16.9], [1.0, 16.5], [.4, 16.4]], 'black', .5);
  }
  if (head === 'man' || head === 'bull') {
    const ear = () => { if (paint) { c.strokeStyle = P.line; c.lineWidth = .09; c.beginPath(); c.ellipse(-.1, 17.5, .2, .34, .2, 0, 7); c.stroke(); } };
    // eye and brow, drawn frontally as on the walls
    const eye = () => { if (paint) { c.fillStyle = P.white; c.beginPath(); c.ellipse(.52, 17.72, .34, .13, .05, 0, 7); c.fill(); c.fillStyle = P.black; c.beginPath(); c.arc(.55, 17.72, .12, 0, 7); c.fill(); stroke([[.12, 17.98], [.95, 18.0]], .09, 'black'); }
      else line([[.2, 17.72], [.9, 17.74]], .11); };
    const wig = () => shape([[-1.25, 18.5], [-.5, 19.05], [.5, 19.0], [1.02, 18.45], [1.02, 18.0], [.3, 17.95], [.05, 17.2], [.1, 16.3], [-.9, 15.9], [-1.5, 16.2], [-1.55, 17.4]], 'wig', .45);
    const crown = o.crown || 'none';
    if (woman) lappets('wig');
    else if (crown === 'none' || crown === 'wig' || crown === 'sun') { if (crown !== 'none' || god || o.wig) wig(); }
    if (woman) shape([[.25, 17.6], [.98, 18.4], [1.08, 17.85], [1.52, 17.28], [1.2, 17.12], [1.3, 16.92], [1.18, 16.75], [1.08, 16.38], [.5, 16.15], [.2, 16.6]], hs, .5); // the face over the wig
    eye(); ear();
    const uraeus = (x = 1.02, y = 18.35) => { c.strokeStyle = col('gold'); c.lineWidth = .17; c.beginPath(); c.moveTo(x - .1, y); c.quadraticCurveTo(x + .75, y + .1, x + .45, y + .75); c.stroke(); };
    if (crown === 'nemes') {
      shape([[-1.3, 18.2], [-.6, 19.0], [.5, 19.0], [1.05, 18.5], [1.05, 18.1], [.35, 18.0], [.3, 17.2], [1.0, 16.2], [1.25, 14.3], [.35, 14.3], [.2, 16.0], [-.6, 16.3], [-1.4, 15.3], [-2.3, 15.5], [-2.0, 17.2]], 'gold', .35);
      if (paint) for (let i = 0; i < 5; i++) stroke([[-1.9 + i * .08, 15.9 + i * .55], [-.3, 16.6 + i * .5]], .12, 'blue');
      uraeus();
    } else if (crown === 'white' || crown === 'atef' || crown === 'double') {
      if (crown === 'double') { shape([[-1.25, 17.3], [-1.75, 21.9], [-1.15, 21.9], [-.95, 19.5], [1.1, 19.3], [1.05, 18.0], [.3, 17.95], [-.1, 17.2]], 'red', .25); c.strokeStyle = col('red'); c.lineWidth = .14; c.beginPath(); c.moveTo(-.3, 19.4); c.quadraticCurveTo(1.0, 20.0, 1.3, 21.3); c.arc(1.05, 21.3, .25, 0, 4.5); c.stroke(); }
      shape(crown === 'double' ? [[-.85, 19.3], [-.8, 21.0], [-.45, 22.5], [-.05, 23.3], [.3, 23.35], [.5, 22.6], [.75, 20.8], [.95, 19.3]] : [[-1.2, 17.4], [-1.05, 19.4], [-.7, 21.4], [-.3, 22.7], [0, 23.4], [.35, 23.45], [.6, 22.6], [.9, 20.6], [1.08, 18.9], [1.05, 18.0], [.3, 17.95], [-.1, 17.3]], 'crown', .45);
      if (crown === 'atef') { for (const sx of [-1, 1]) { shape([[sx * 1.0 - .1, 18.6], [sx * 1.75 - .1, 19.6], [sx * 1.8 - .1, 22.4], [sx * 1.3 - .1, 23.2], [sx * .95 - .1, 22.0]], 'gold', .6); } stroke([[-2.4, 18.55], [2.3, 18.5]], .2, 'gold'); }
      uraeus(1.05, crown === 'double' ? 18.5 : 18.3);
    } else if (crown === 'red' || crown === 'neith') {
      shape([[-1.25, 17.3], [-1.75, 21.9], [-1.15, 21.9], [-.95, 19.5], [1.1, 19.3], [1.05, 18.0], [.3, 17.95], [-.1, 17.2]], 'red', .25);
      c.strokeStyle = col('red'); c.lineWidth = .14; c.beginPath(); c.moveTo(-.3, 19.4); c.quadraticCurveTo(1.0, 20.0, 1.3, 21.3); c.arc(1.05, 21.3, .25, 0, 4.5); c.stroke(); if (!woman) uraeus();
    } else if (crown === 'blue') {
      shape([[-1.2, 17.3], [-1.95, 19.4], [-1.5, 20.9], [-.3, 21.2], [.8, 20.3], [1.1, 19.0], [1.05, 18.0], [.3, 17.95], [-.1, 17.3]], 'blue', .55); uraeus(1.05, 18.6);
    } else if (crown === 'feathers') { // Amun: flat cap and two tall plumes, the ribbon down the back
      shape([[-1.25, 17.4], [-1.3, 19.5], [1.05, 19.5], [1.05, 18.0], [.3, 17.95], [-.1, 17.3]], 'red', .2);
      shape([[-1.05, 19.5], [-1.15, 23.8], [-.6, 25.2], [-.12, 24.0], [-.12, 19.5]], 'gold', .5); shape([[-.02, 19.5], [-.02, 24.0], [.45, 25.2], [.95, 23.8], [.85, 19.5]], paint ? 'blue' : 'gold', .5);
      stroke([[-1.2, 17.6], [-2.0, 14.0], [-2.1, 10.5]], .14, 'red');
    } else if (crown === 'disk' || crown === 'hathor') { // cow horns and the sun disc
      shape([[-.75, 19.0], [.75, 19.0], [.6, 19.5], [-.6, 19.5]], 'gold', .2);
      for (const sx of [-1, 1]) { c.strokeStyle = col('black'); c.lineWidth = .26; c.beginPath(); c.moveTo(sx * .55, 19.5); c.quadraticCurveTo(sx * 1.9, 20.6, sx * 1.15, 22.5); c.stroke(); }
      disc(0, 21.0, 1.0, 'red'); uraeus(.95, 18.4);
    } else if (crown === 'throne') { // Isis: the seat on her head
      shape([[-.6, 19.0], [.9, 19.0], [.9, 19.5], [.2, 19.5], [.2, 21.6], [-.6, 21.6]], 'blue', .08); shape([[.2, 19.5], [.9, 19.5], [.9, 20.2], [.2, 20.2]], 'gold', .08);
    } else if (crown === 'feather') { shape([[-.15, 19.0], [.2, 19.0], [.9, 21.6], [.5, 22.9], [-.2, 22.6], [-.35, 21.0]], 'green', .6); stroke([[-1.2, 18.3], [1.05, 18.3]], .16, 'red'); }
    else if (crown === 'moon') { disc(0, 20.4, 1.0, 'gold'); c.strokeStyle = col('kilt'); c.lineWidth = .3; c.beginPath(); c.arc(0, 20.5, 1.2, Math.PI * 1.05, Math.PI * 1.95, true); c.stroke(); }
    else if (crown === 'cap') shape([[-1.15, 17.6], [-1.2, 18.5], [-.5, 19.05], [.5, 19.0], [1.02, 18.45], [1.02, 18.0], [.2, 18.0], [-.2, 17.5]], 'blue', .5);
    else if (crown === 'helmet') { shape([[-1.2, 17.3], [-1.3, 18.6], [-.5, 19.2], [.6, 19.1], [1.15, 18.4], [1.2, 17.9], [.3, 17.9], [-.1, 17.2]], 'gold', .5); shape([[-1.0, 19.0], [.6, 19.1], [1.4, 20.4], [-.2, 20.9], [-1.6, 20.0]], 'red', .6); }
    else if (crown === 'sun') { disc(0, 20.2, 1.05, 'red'); uraeus(.9, 19.4); }
    else if (crown === 'papyrus' || crown === 'lotus') { for (const dx of [-.6, 0, .6]) { stroke([[dx * .5, 19.0], [dx, 20.6]], .13, 'green'); shape([[dx - .1, 20.5], [dx - .45, 21.3], [dx + .45, 21.3], [dx + .1, 20.5]], crown === 'lotus' ? 'blue' : 'green', .3); } }
    if (o.sidelock) { c.strokeStyle = col('wig'); c.lineWidth = .3; c.beginPath(); c.moveTo(-.4, 18.3); c.quadraticCurveTo(-.2, 16.4, .5, 15.6); c.stroke(); }
  } else {
    // crowns of the animal-headed gods sit on the wig
    const crown = o.crown || 'none';
    if (paint) { c.fillStyle = P.black; c.beginPath(); c.arc(head === 'jackal' || head === 'croc' ? .75 : .55, 17.95, .12, 0, 7); c.fill(); }
    else line([[.35, 17.95], [.75, 17.95]], .12);
    if (crown === 'double') { shape([[-1.2, 18.6], [-1.7, 22.3], [-1.1, 22.3], [-.9, 20.1], [1.0, 19.9], [.9, 18.7]], 'red', .25); shape([[-.8, 19.9], [-.75, 21.6], [-.4, 23.0], [0, 23.8], [.35, 23.8], [.5, 23.0], [.7, 21.4], [.85, 19.9]], 'crown', .45); }
    else if (crown === 'sun' || crown === 'none' && head === 'falcon' && o.disc !== false) { disc(0, 20.25, 1.1, 'red'); c.strokeStyle = col('gold'); c.lineWidth = .17; c.beginPath(); c.moveTo(.8, 19.5); c.quadraticCurveTo(1.6, 19.6, 1.3, 20.3); c.stroke(); }
    else if (crown === 'moon') { disc(0, 20.4, 1.0, 'gold'); c.strokeStyle = col('kilt'); c.lineWidth = .3; c.beginPath(); c.arc(0, 20.5, 1.2, Math.PI * 1.05, Math.PI * 1.95, true); c.stroke(); }
    else if (crown === 'atef') { shape([[-.75, 18.9], [-.6, 21.0], [-.25, 22.6], [.05, 23.3], [.35, 23.3], [.5, 22.5], [.7, 20.8], [.85, 18.9]], 'crown', .45); for (const sx of [-1, 1]) shape([[sx * .85, 19.1], [sx * 1.6, 20.0], [sx * 1.65, 22.4], [sx * 1.2, 23.1], [sx * .85, 22.0]], 'gold', .6); stroke([[-2.3, 19.0], [2.3, 19.0]], .2, 'gold'); }
    else if (crown === 'feathers') { shape([[-.95, 18.9], [-1.05, 23.2], [-.55, 24.6], [-.1, 23.4], [-.1, 18.9]], 'gold', .5); shape([[0, 18.9], [0, 23.4], [.45, 24.6], [.9, 23.2], [.8, 18.9]], paint ? 'blue' : 'gold', .5); disc(0, 19.9, .7, 'red'); }
  }
  c.restore();
}
