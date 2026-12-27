// Build of a face: independent traits from the person's own seed, so that
// neighbours differ. Values run from about -1 to 1. A generic range, not
// types tied to any people or place. Named characters vary less.
function mhFaceType(spec, lin) {
  const r = mhRng(((Number(spec.seed) || 1) ^ 0x2f6e2b1) >>> 0), f = spec.sex === 'f', named = !!spec.nearPortrait;
  for (let k = 0; k < 5; k++) r();
  const k0 = named ? .7 : 1, v = () => k0 * ((r() + r() + r()) / 1.5 - 1) * 1.35;
  const t = {wid: v(), jaw: v(), cheek: v(), len: v(), chin: v(), noseW: v(), noseL: v(), hump: v(), droop: v(), eye: v(), tilt: v(), lip: v(), mouth: v(), brow: v(), fat: v(), peak: v()};
  const u = r(), w = r();
  let grey = false;
  if (spec.hair) { const c = lin(spec.hair), hi = Math.max(...c), lo = Math.min(...c); grey = hi > .085 && (hi - lo) / hi < .42; }
  t.age = grey ? .68 + .32 * u : named ? .22 : .62 * u * u + .12 * u;
  if (spec.seniorPorter) t.age = Math.max(t.age, .8);
  t.grey = grey || named ? 0 : mhStep(.40, .72, t.age) * .75;
  t.recede = f || named ? 0 : mhStep(.30, .95, t.age) * w;
  if (f) { t.jaw = t.jaw * .7 - .85; t.chin -= .35; t.noseW -= .5; t.noseL -= .5; t.hump -= .4; t.eye += .75; t.lip += .55; t.brow += .45; t.fat += .3; t.wid -= .25; t.cheek += .25; }
  t.fat -= .5 * mhStep(.6, 1, t.age); t.droop += .7 * mhStep(.55, 1, t.age); t.lip -= .5 * mhStep(.55, 1, t.age);
  return t;
}
// Moves a finished point of the head. x, y: its bind place on the face in head units, s: side.
function mhFaceShape(p, t, X, y, front, hu) {
  const g = mhBell, ss = mhStep, x = Math.abs(X), s = Math.sign(X), low = ss(1.2, .15, y);
  p[0] *= 1 + .034 * t.wid + .085 * t.jaw * g(y, .30, .42) + .040 * t.cheek * g(y, 1.0, .24) + .052 * t.fat * g(y, .68, .30);
  if (!front) return;
  const eye = g(x, .405, .25) * g(y, 1.30, .15), nose = g(x, 0, .15);
  p[0] += hu * front * (s * (x - .405) * .17 * t.eye * eye + X * .30 * t.noseW * g(x, .13, .12) * g(y, .84, .13) + X * .15 * t.mouth * g(x, .2, .16) * g(y, .52, .11));
  p[1] += hu * front * (-.115 * t.len * low + (y - 1.30) * .24 * t.eye * eye + .10 * t.tilt * (x - .405) * eye
    + (y - .52) * .42 * t.lip * g(y, .52, .13) * g(x, 0, .32) - .045 * t.droop * nose * g(y, .87, .10)
    + .042 * t.brow * g(y, 1.54, .10) - .030 * t.age * g(x, .52, .2) * g(y, .55, .25));
  p[2] += hu * front * (.070 * t.chin * g(x, 0, .3) * g(y, .16, .2) + .060 * t.noseL * nose * g(y, .93, .17)
    + .040 * t.hump * g(x, 0, .10) * g(y, 1.17, .13) + .026 * t.lip * g(y, .52, .10) * g(x, 0, .22)
    + (.045 * t.fat - .030 * t.age) * g(x, .52, .22) * g(y, .74, .24) + .030 * t.cheek * g(x, .56, .2) * g(y, 1.04, .17));
}
// Temples and brow bare first; a slight peak or a straight line otherwise.
function mhHairline(t, phi, gathered) { return (gathered ? .10 * mhBell(phi, 0, .24) - .46 * mhBell(phi, 1.5, .40) : 0) + t.recede * (.62 * mhBell(phi, .66, .30) + .30 * mhBell(phi, 0, .55)) - .07 * t.peak * mhBell(phi, 0, .22); }
