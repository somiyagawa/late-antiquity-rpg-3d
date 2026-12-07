// Animals that live and move (2026-12-07). The town scenes used to carry animals built of a few boxes, cast into the
// ground mesh. Here each animal is modelled as a body with a neck, head, jaw, ears, tail and four jointed legs, and is
// moved every frame: breathing and shifting weight, turning the head, chewing, flicking the ears and the tail; goats
// and sheep graze and walk a few steps. Kinds: dromedary (standing or couched), donkey with panniers, goat, fat-tailed
// sheep; hens, a street dog and (in Egypt) a cat. Camels that lie have their legs folded under them; some standing camels
// carry a load. Measures in metres, x across, y up, z forward; proportions follow the living animals, not a surveyed source.
if (typeof window !== 'undefined') window.__mhAnimalSpots = window.__mhAnimalSpots || {};
// A tube along a curve in the plane x = x0. Stations [y, z, rx, ru, rd]: half-width, radius above and below the curve.
function mhTube(S, x0, st, color, o = {}) {
  const N = st.length - 1, f = mhCurve(st.map((s, i) => [i, ...s])), n = o.rows || N * 4, m = o.sides || 12, grid = [], tone = [];
  for (let j = 0; j <= n; j++) {
    const t = N * j / n, a = f(t), b = f(Math.min(N, t + .02)), c = f(Math.max(0, t - .02));
    let ty = b[1] - c[1], tz = b[2] - c[2]; const L = Math.hypot(ty, tz) || 1; ty /= L; tz /= L;
    const row = [], tr = [];
    for (let i = 0; i < m; i++) { const th = i * 2 * Math.PI / m, cs = Math.cos(th), sn = Math.sin(th), r = sn >= 0 ? a[4] : a[5];
      row.push([x0 + cs * a[3], a[1] + tz * sn * r, a[2] - ty * sn * r]); tr.push(o.tone ? o.tone(sn, t / N, cs) : 1); }
    grid.push(row); tone.push(tr);
  }
  const mid = f(N / 2);
  S.skin(grid, color, {tone, inside: [x0, mid[1], mid[2]], cap0: o.cap0 !== false, cap1: o.cap1 !== false, rough: o.rough, grain: o.grain});
}
// What each kind is made of. Trunk, neck, head, jaw, tail: stations of mhTube; the neck, head and tail are given from
// their own joint. Legs: [x, y, z] of the joint at the body, then the stations of the upper and of the lower part.
const MH_ANIMALS = {
  camel: {coat: '#b8935f', dark: '#9c7a50', pale: '#c9a875', hoof: '#6f5a40',
    trunk: [[1.5, -1.12, .08, .1, .12], [1.6, -.9, .29, .22, .36], [1.6, -.45, .36, .24, .46], [1.58, 0, .38, .26, .52], [1.52, .5, .36, .28, .62], [1.4, .85, .27, .25, .42], [1.3, 1.02, .12, .13, .18]],
    hump: [[1.56, 0, -.08, .35, .62, .68], [1.8, 0, -.12, .28, .46, .52], [1.95, 0, -.15, .19, .3, .34], [2.03, 0, -.17, .1, .15, .17], [2.06, 0, -.17, .02, .03, .03]],
    neckAt: [1.4, .9], neck: [[0, 0, .17, .2, .22], [-.1, .3, .13, .15, .17], [.12, .55, .11, .12, .13], [.5, .72, .1, .1, .11], [.86, .78, .09, .09, .1]],
    headAt: [.86, .78], head: [[.05, -.1, .08, .08, .08], [.04, .08, .1, .09, .09], [-.05, .28, .085, .07, .08], [-.13, .45, .065, .05, .06], [-.17, .52, .04, .03, .04]],
    jawAt: [-.04, .12], jaw: [[-.04, 0, .06, .03, .04], [-.1, .2, .05, .025, .03], [-.14, .36, .035, .02, .025]], ear: [.075, .07, .0, .1, .03],
    tailAt: [1.46, -1.1], tail: [[0, 0, .035, .035, .035], [-.3, -.07, .025, .025, .025], [-.52, -.05, .02, .02, .02], [-.68, -.04, .04, .04, .04], [-.76, -.03, .012, .012, .012]],
    fore: [.2, 1.22, .62], foreUp: [[.08, 0, .11, .12, .13], [-.28, .02, .058, .064, .07], [-.56, 0, .05, .055, .055]], foreLow: [[0, 0, .05, .055, .055], [-.3, -.01, .042, .045, .045], [-.52, 0, .05, .05, .05], [-.6, .03, .085, .1, .08], [-.65, .04, .08, .1, .08]],
    hind: [.2, 1.32, -.72], hindUp: [[.08, 0, .12, .16, .15], [-.36, .1, .072, .09, .1], [-.68, -.1, .05, .055, .06]], hindLow: [[0, 0, .05, .055, .06], [-.3, .02, .042, .045, .045], [-.54, .04, .05, .05, .05], [-.62, .08, .085, .1, .08], [-.66, .09, .08, .1, .08]]},
  donkey: {coat: '#7f7366', dark: '#4f463f', pale: '#cfc5b3', hoof: '#2e2925',
    trunk: [[1.02, -.72, .07, .08, .1], [1.08, -.58, .2, .15, .24], [1.05, -.25, .24, .14, .3], [1.03, .1, .25, .14, .32], [1.06, .4, .22, .16, .34], [1.0, .6, .15, .14, .24], [.95, .68, .07, .08, .12]],
    neckAt: [1.02, .55], neck: [[0, 0, .12, .14, .16], [.14, .16, .1, .11, .13], [.3, .3, .085, .09, .1], [.44, .4, .075, .08, .085]],
    headAt: [.44, .4], head: [[.04, -.07, .07, .07, .07], [.02, .06, .085, .08, .085], [-.1, .22, .075, .06, .075], [-.22, .36, .06, .045, .06], [-.27, .42, .04, .03, .04]],
    jawAt: [-.03, .08], jaw: [[-.05, 0, .05, .025, .04], [-.14, .16, .045, .02, .03], [-.22, .3, .03, .018, .022]], ear: [.06, .08, -.02, .23, .04],
    tailAt: [1.0, -.72], tail: [[0, 0, .025, .025, .025], [-.25, -.06, .018, .018, .018], [-.42, -.05, .016, .016, .016], [-.6, -.04, .035, .035, .035], [-.68, -.03, .01, .01, .01]],
    fore: [.13, .8, .42], foreUp: [[.06, 0, .075, .085, .095], [-.2, .01, .04, .045, .05], [-.38, 0, .034, .037, .037]], foreLow: [[0, 0, .034, .037, .037], [-.2, 0, .03, .032, .032], [-.34, 0, .034, .036, .036], [-.39, .02, .042, .05, .042], [-.42, .02, .04, .05, .04]],
    hind: [.13, .9, -.5], hindUp: [[.06, 0, .085, .115, .115], [-.24, .07, .052, .064, .07], [-.46, -.07, .034, .038, .042]], hindLow: [[0, 0, .034, .038, .042], [-.2, .01, .03, .032, .032], [-.36, .03, .034, .036, .036], [-.41, .05, .042, .05, .042], [-.44, .05, .04, .05, .04]],
    panniers: true, stripe: true},
  goat: {coat: '#3a332c', dark: '#26211d', pale: '#5a4e42', hoof: '#1f1b18',
    trunk: [[.66, -.42, .05, .06, .07], [.7, -.33, .13, .1, .16], [.68, -.12, .16, .09, .2], [.67, .1, .17, .09, .22], [.68, .28, .14, .1, .22], [.64, .38, .08, .08, .13]],
    neckAt: [.66, .3], neck: [[0, 0, .08, .09, .1], [.1, .08, .065, .07, .08], [.2, .15, .055, .06, .065], [.28, .2, .05, .055, .055]],
    headAt: [.28, .2], head: [[.03, -.05, .05, .05, .05], [.02, .04, .06, .055, .055], [-.05, .13, .05, .04, .05], [-.11, .21, .036, .028, .035], [-.13, .24, .024, .02, .024]],
    jawAt: [-.02, .05], jaw: [[-.03, 0, .035, .018, .025], [-.08, .1, .03, .015, .02], [-.12, .18, .02, .012, .015]], ear: [.045, .03, -.02, .09, .028], horns: .17, beard: true,
    tailAt: [.68, -.42], tail: [[0, 0, .02, .02, .02], [.05, -.06, .022, .022, .022], [.1, -.1, .008, .008, .008]],
    fore: [.085, .5, .26], foreUp: [[.04, 0, .048, .053, .058], [-.12, 0, .027, .03, .032], [-.24, 0, .022, .024, .024]], foreLow: [[0, 0, .022, .024, .024], [-.12, 0, .02, .021, .021], [-.21, 0, .022, .024, .024], [-.245, .012, .028, .034, .028], [-.26, .012, .026, .034, .026]],
    hind: [.085, .56, -.3], hindUp: [[.04, 0, .058, .078, .078], [-.15, .05, .035, .043, .046], [-.29, -.04, .022, .025, .028]], hindLow: [[0, 0, .022, .025, .028], [-.12, .01, .02, .021, .021], [-.23, .02, .022, .024, .024], [-.265, .03, .028, .034, .028], [-.28, .03, .026, .034, .026]]},
  sheep: {coat: '#d8cdb6', dark: '#8a7c68', pale: '#e6dcc8', hoof: '#2a2520', wool: .016,
    trunk: [[.62, -.44, .08, .09, .1], [.66, -.34, .19, .15, .2], [.65, -.12, .22, .15, .24], [.64, .1, .22, .15, .25], [.64, .28, .18, .14, .23], [.6, .38, .1, .1, .14]],
    neckAt: [.62, .3], neck: [[0, 0, .1, .11, .12], [.08, .08, .08, .085, .09], [.15, .14, .06, .065, .07], [.2, .18, .05, .055, .055]],
    headAt: [.2, .18], head: [[.03, -.05, .05, .05, .05], [.02, .04, .06, .055, .055], [-.05, .13, .05, .042, .05], [-.11, .2, .036, .03, .036], [-.13, .23, .024, .02, .024]],
    jawAt: [-.02, .05], jaw: [[-.03, 0, .035, .018, .025], [-.08, .1, .03, .015, .02], [-.12, .17, .02, .012, .015]], ear: [.05, .0, -.02, .08, .03], head2: '#4a3f36',
    tailAt: [.6, -.44], tail: [[0, 0, .05, .04, .04], [-.12, -.05, .075, .05, .05], [-.24, -.05, .06, .04, .04], [-.33, -.04, .015, .012, .012]],
    fore: [.1, .44, .26], foreUp: [[.04, 0, .048, .053, .058], [-.1, 0, .027, .03, .032], [-.2, 0, .022, .024, .024]], foreLow: [[0, 0, .022, .024, .024], [-.1, 0, .02, .021, .021], [-.185, 0, .022, .024, .024], [-.215, .012, .028, .034, .028], [-.23, .012, .026, .034, .026]],
    hind: [.1, .5, -.3], hindUp: [[.04, 0, .058, .078, .078], [-.13, .05, .035, .043, .046], [-.25, -.04, .022, .025, .028]], hindLow: [[0, 0, .022, .025, .028], [-.1, .01, .02, .021, .021], [-.205, .02, .022, .024, .024], [-.235, .03, .028, .034, .028], [-.25, .03, .026, .034, .026]]},
  // A hen: body, neck, head with comb and beak, a tail of feathers, two legs.
  hen: {coat: '#8a5a34', dark: '#3a2a1e', pale: '#b98a5a', hoof: '#b89a3c', small: true, noJaw: true, comb: true,
    coats: [['#8a5a34', '#3a2a1e'], ['#2e2925', '#1c1917'], ['#c9bfae', '#8a8172'], ['#6e4a30', '#2c221a']],
    trunk: [[.22, -.15, .03, .03, .03], [.23, -.09, .07, .065, .075], [.22, -.01, .088, .08, .105], [.23, .07, .075, .07, .09], [.26, .12, .045, .04, .05]],
    neckAt: [.26, .1], neck: [[0, 0, .04, .045, .045], [.05, .03, .03, .032, .032], [.1, .05, .024, .025, .025]],
    headAt: [.1, .05], head: [[0, -.025, .02, .022, .022], [.005, .005, .024, .024, .022], [0, .028, .015, .013, .013], [-.002, .04, .008, .007, .007]],
    tailAt: [.24, -.14], tail: [[0, 0, .03, .03, .03], [.06, -.05, .05, .012, .012], [.12, -.07, .035, .008, .008], [.15, -.075, .006, .004, .004]],
    hind: [.04, .16, 0], hindUp: [[.02, 0, .03, .03, .035], [-.04, .005, .014, .014, .014], [-.07, .008, .007, .007, .007]], hindLow: [[0, 0, .006, .006, .006], [-.06, -.004, .005, .005, .005], [-.085, 0, .006, .006, .006], [-.09, .03, .022, .005, .004]]},
  // A street dog of the lean, prick-eared kind.
  dog: {coat: '#b89a6c', dark: '#6e563a', pale: '#d8c6a2', hoof: '#4a3c2e', small: true,
    coats: [['#b89a6c', '#6e563a'], ['#8f7450', '#4d3b28'], ['#d2c2a0', '#9a8662'], ['#3d342b', '#241f1a']],
    trunk: [[.5, -.36, .04, .05, .06], [.52, -.26, .09, .08, .11], [.51, -.05, .095, .07, .12], [.5, .12, .105, .08, .15], [.52, .26, .09, .08, .14], [.5, .34, .05, .06, .08]],
    neckAt: [.5, .3], neck: [[0, 0, .065, .07, .08], [.07, .07, .055, .055, .06], [.13, .13, .05, .05, .05]],
    headAt: [.13, .13], head: [[.02, -.05, .05, .05, .05], [.02, .03, .06, .052, .05], [-.005, .1, .04, .034, .036], [-.02, .165, .03, .024, .026], [-.025, .19, .02, .016, .018]],
    jawAt: [-.02, .04], jaw: [[-.025, 0, .03, .016, .022], [-.045, .09, .026, .012, .016], [-.05, .15, .016, .008, .01]], ear: [.04, .05, -.02, .055, .026],
    tailAt: [.5, -.36], tail: [[0, 0, .022, .022, .022], [.08, -.09, .018, .018, .018], [.19, -.08, .014, .014, .014], [.22, 0, .008, .008, .008]],
    fore: [.07, .4, .24], foreUp: [[.03, 0, .04, .045, .05], [-.1, 0, .022, .025, .027], [-.2, 0, .018, .02, .02]], foreLow: [[0, 0, .018, .02, .02], [-.12, 0, .015, .016, .016], [-.18, .01, .02, .03, .02], [-.2, .01, .018, .03, .018]],
    hind: [.07, .44, -.28], hindUp: [[.03, 0, .05, .065, .065], [-.12, .04, .03, .036, .04], [-.24, -.04, .018, .02, .022]], hindLow: [[0, 0, .018, .02, .022], [-.1, .01, .015, .016, .016], [-.17, .03, .02, .03, .02], [-.19, .03, .018, .03, .018]],
    rest: {lift: -.33, legs: [[.085, [[.5, .22, .05, .055, .055], [.4, .33, .036, .036, .036], [.368, .5, .03, .03, .03], [.362, .57, .034, .026, .024]]], [.1, [[.52, -.32, .055, .08, .08], [.45, -.2, .065, .075, .07], [.4, -.1, .05, .05, .045]]], [.11, [[.375, -.36, .028, .03, .03], [.362, -.2, .025, .025, .025], [.36, -.1, .03, .024, .022]]]]}},
  // A cat, sitting upright with its tail laid out behind.
  cat: {coat: '#a8946e', dark: '#5d4c38', pale: '#d9cdb4', hoof: '#a8946e', small: true, noJaw: true, tabby: true, sits: true,
    coats: [['#a8946e', '#5d4c38'], ['#8f8674', '#4a453c'], ['#b9a27a', '#7a6442']],
    trunk: [[.04, -.1, .06, .06, .06], [.1, -.07, .105, .085, .095], [.2, -.02, .09, .075, .08], [.3, .03, .07, .06, .065], [.36, .055, .05, .045, .05]],
    neckAt: [.36, .05], neck: [[0, 0, .045, .048, .048], [.025, .01, .042, .042, .042]],
    headAt: [.025, .01], head: [[.005, -.055, .04, .045, .045], [.02, -.005, .06, .052, .05], [.005, .04, .04, .032, .034], [-.008, .06, .02, .014, .016]], ear: [.036, .05, -.02, .04, .022],
    tailAt: [.06, -.12], tail: [[0, 0, .02, .02, .02], [-.035, -.1, .017, .017, .017], [-.04, -.2, .015, .015, .015], [-.02, -.28, .012, .012, .012], [0, -.31, .006, .006, .006]],
    rest: {lift: 0, legs: [[.038, [[.27, .075, .024, .024, .026], [.13, .095, .018, .018, .018], [.03, .1, .018, .017, .017], [.012, .115, .022, .014, .012]]], [.085, [[.15, -.06, .05, .075, .07], [.08, .02, .045, .055, .05], [.02, .085, .024, .02, .018]]]]}}
};
// A camel that lies has its legs folded: the forearm forward on the ground with the knee in front of the chest and the
// shank laid back under it; the thigh against the flank, the hock behind the rump, the foot brought forward again.
MH_ANIMALS.camel.rest = {lift: -1, legs: [
  [.24, [[1.38, .5, .11, .12, .12], [1.22, .8, .085, .09, .09], [1.1, 1.08, .07, .075, .07], [1.075, 1.16, .07, .06, .055]]],
  [.22, [[1.09, 1.08, .05, .05, .05], [1.065, .82, .045, .045, .045], [1.06, .6, .055, .05, .05], [1.05, .52, .075, .045, .04]]],
  [.29, [[1.6, -.75, .1, .14, .14], [1.4, -.45, .14, .19, .17], [1.2, -.18, .1, .11, .1]]],
  [.31, [[1.2, -.2, .085, .09, .09], [1.13, -.58, .062, .068, .068], [1.085, -.95, .055, .06, .055]]],
  [.3, [[1.08, -.93, .05, .05, .05], [1.06, -.62, .045, .045, .045], [1.052, -.36, .05, .045, .045], [1.045, -.27, .075, .04, .035]]]]};
MH_ANIMALS.camel.coats = [['#b8935f', '#9c7a50'], ['#c7a877', '#a88a5e'], ['#a37d4f', '#876541']];
MH_ANIMALS.donkey.coats = [['#7f7366', '#4f463f'], ['#8a7058', '#57473a'], ['#a39a8c', '#6b645a'], ['#5f554c', '#3a332e']];
MH_ANIMALS.goat.coats = [['#3a332c', '#26211d'], ['#6b4a33', '#4a3323'], ['#8a7c6c', '#5a5046']];
MH_ANIMALS.sheep.coats = [['#d8cdb6', '#8a7c68'], ['#cfc2a6', '#7a6a55'], ['#e0d8c6', '#948670']];
// The parts of one animal, each in the frame of its own joint: {name: {mesh, at: [x, y, z] from the parent's joint, parent}}.
// o.rest: lying or sitting, the legs made in their folded place as part of the body; o.variant: which coat;
// o.load: a pack of two bales (camel); o.cock: comb and tail of a cock (hen).
function mhAnimalParts(kind, o = {}) {
  const A = MH_ANIMALS[kind], C = h => Ee(h), cv = A.coats ? A.coats[(o.variant || 0) % A.coats.length] : [A.coat, A.dark];
  const coat = C(cv[0]), dark = C(cv[1]), pale = C(A.pale), hoof = C(A.hoof), parts = {}, lo = A.small ? .6 : 1, rest = o.rest && A.rest;
  const part = (name, parent, at, fn) => { const mesh = new Nc(), S = mhSculptor(mesh, p => p, 0); fn(S, mesh); parts[name] = {mesh, at, parent}; };
  const wool = A.wool || 0, R = n => Math.max(4, Math.round(n * lo));
  const stripes = t => A.tabby ? 1 - .2 * (Math.sin(t * 44) > .25 ? 1 : 0) : 1;
  part('body', null, [0, 0, 0], S => {
    mhTube(S, 0, A.trunk, coat, {sides: R(16), rows: R(28), tone: (sn, t) => (sn < -.2 ? 1.1 + .08 * -sn : 1) * (A.stripe && sn > .96 ? .55 : 1) * stripes(t), rough: wool, grain: 22});
    if (A.hump) S.loft('y', A.hump, coat, {rows: 14, sides: 18, q: .95});
    if (A.panniers) for (const s of [-1, 1]) {                                       // a pack saddle with two baskets
      mhTube(S, s * .33, [[1.0, -.22, .11, .14, .16], [.98, 0, .13, .16, .2], [1.0, .22, .11, .14, .16]], C('#a8875a'), {sides: 10, rows: 8, rough: .006, grain: 30});
      S.loft('y', [[1.14, 0, -.02, .34, .24, .24], [1.2, 0, -.02, .3, .2, .2], [1.23, 0, -.02, .1, .08, .08]], C('#7a4f3a'), {rows: 4, sides: 12, q: .7});
    }
    if (o.load && kind === 'camel') for (const s of [-1, 1]) {                       // two bales slung either side of the hump, on a pad
      mhTube(S, s * .5, [[1.6, -.42, .19, .2, .24], [1.66, -.1, .22, .22, .27], [1.6, .26, .19, .2, .24]], C(s < 0 ? '#a58b5f' : '#9a7f55'), {sides: 12, rows: 10, rough: .012, grain: 14});
      mhTube(S, s * .3, [[1.88, -.5, .12, .03, .03], [1.95, -.1, .14, .03, .03], [1.88, .34, .12, .03, .03]], C('#7a3f33'), {sides: 8, rows: 8});
      for (const z of [-.3, .12]) mhTube(S, s * .5, [[1.36, z, .235, .012, .012], [1.66, z + .02, .245, .012, .012], [1.92, z, .2, .012, .012]], C('#6b5a40'), {sides: 6, rows: 6, cap0: false, cap1: false});
    }
    const soft = st => { const a = st[0], b = st[1], y = st[st.length - 1], x = st[st.length - 2], e = (p, q) => [p[0] + (p[0] - q[0]) * .14, p[1] + (p[1] - q[1]) * .14, p[2] * .4, p[3] * .4, p[4] * .4]; return [e(a, b), ...st, e(y, x)]; };
    if (rest) for (const [x, st0] of A.rest.legs) for (const s of [-1, 1]) { const st = soft(st0);   // folded legs, rounded at their ends
      mhTube(S, s * x, st, coat, {sides: R(10), rows: R(10), tone: (sn, t) => (t > .88 && st0.length > 3 ? hoof[0] / coat[0] : 1) * (A.tabby ? stripes(t * .6) : 1), rough: wool * .6, grain: 22}); }
  });
  part('neck', 'body', [0, A.neckAt[0], A.neckAt[1]], S => mhTube(S, 0, A.neck, coat, {sides: R(12), rows: R(16), cap1: false, tone: (sn, t) => (sn < -.2 ? 1.08 : 1) * (A.stripe && sn > .9 ? .5 : 1) * stripes(t * .3), rough: wool, grain: 22}));
  part('head', 'neck', [0, A.headAt[0], A.headAt[1]], (S, mesh) => {
    const hc = A.head2 ? C(A.head2) : coat, H = A.head, k = Math.min(1, H.length - 2);
    mhTube(S, 0, H, hc, {sides: R(12), rows: R(16), tone: (sn, t) => (kind === 'donkey' && t > .62 ? 1.55 : kind === 'hen' ? 1 : t > .85 ? .78 : 1) * (A.tabby && sn > .5 ? stripes(t * .5) : 1)});
    const e = A.ear, eye = Math.max(.006, H[k][2] * .16);
    for (const s of [-1, 1]) {
      if (e) S.loft('y', [[e[1], s * e[0], e[2], e[4] * .5, e[4] * .35, e[4] * .35], [e[1] + e[3] * .5, s * (e[0] + e[3] * .22), e[2] - e[3] * .12, e[4], e[4] * .3, e[4] * .3], [e[1] + e[3], s * (e[0] + e[3] * .42), e[2] - e[3] * .26, e[4] * .2, e[4] * .12, e[4] * .12]], hc.map(v => v * .85), {rows: 5, sides: 8, q: .9, cap1: true});
      mesh.cylinder(s * H[k][2] * .86, H[k][0] + H[k][3] * .3, H[k][1] + H[k][2] * .55, eye, eye, eye, 6, C(kind === 'cat' ? '#a8963a' : '#14110f'));   // the eye
      if (!A.small) mesh.cylinder(s * H[H.length - 1][2] * .6, H[H.length - 1][0] + .005, H[H.length - 1][1] - .012, .008, .008, .008, 5, C('#1c1714'));      // the nostril
      if (A.horns) mhTube(S, s * .03, [[.06, -.02, .015, .015, .015], [.12, -.06, .012, .012, .012], [.15, -.12, .008, .008, .008], [.15, -.17, .003, .003, .003]], C('#6b6052'), {sides: 6, rows: 8});
    }
    if (A.comb) {                                                                    // comb, beak and wattles
      const big = o.cock ? 1.7 : 1, red = C('#a8261e');
      mhTube(S, 0, [[.022, -.012, .004, .004, .004], [.028 + .012 * big, .004, .005, .012 * big, .004], [.024 + .008 * big, .022, .004, .009 * big, .004], [.012, .034, .003, .003, .003]], red, {sides: 6, rows: 8});
      mhTube(S, 0, [[0, .03, .008, .006, .007], [-.004, .048, .005, .004, .004], [-.008, .06, .001, .001, .001]], C('#c9a23a'), {sides: 6, rows: 5});
      mhTube(S, 0, [[-.016, .022, .006, .004, .004], [-.03 - .008 * big, .024, .007, .006, .006], [-.04 - .012 * big, .022, .002, .002, .002]], red, {sides: 6, rows: 5});
    }
  });
  if (!A.noJaw) part('jaw', 'head', [0, A.jawAt[0], A.jawAt[1]], S => { mhTube(S, 0, A.jaw.map(s => [s[0] - A.jawAt[0], s[1] - A.jawAt[1], s[2], s[3], s[4]]), (A.head2 ? C(A.head2) : coat).map(v => v * (kind === 'donkey' ? 1.4 : .92)), {sides: 8, rows: 8});
    if (A.beard) mhTube(S, 0, [[-.05, .1, .012, .012, .012], [-.12, .09, .012, .014, .014], [-.19, .08, .003, .003, .003]], dark, {sides: 6, rows: 4}); });
  part('tail', 'body', [0, A.tailAt[0], A.tailAt[1]], S => {
    mhTube(S, 0, A.tail, kind === 'sheep' || kind === 'dog' || kind === 'cat' ? coat : dark, {sides: R(8), rows: R(10), tone: (sn, t) => (t > .7 && !A.small ? .6 : 1) * stripes(t), rough: wool, grain: 22});
    if (o.cock) for (const dz of [-.03, .0, .03]) mhTube(S, dz, [[.02, -.01, .012, .01, .01], [.16, -.06 + dz, .014, .008, .008], [.22, -.14 + dz, .012, .006, .006], [.17, -.22 + dz, .004, .003, .003]], C('#1f2a22'), {sides: 5, rows: 8});
  });
  if (!rest) for (const [leg, up, low, at] of [['fore', A.foreUp, A.foreLow, A.fore], ['hind', A.hindUp, A.hindLow, A.hind]]) if (at) for (const s of [-1, 1]) {
    const n = leg + (s < 0 ? 'L' : 'R'), knee = up[up.length - 1];
    part(n, 'body', [s * at[0], at[1], at[2]], S => mhTube(S, 0, up, kind === 'hen' ? coat : coat, {sides: R(10), rows: R(10), rough: wool * .6, grain: 22, tone: (sn, t) => kind === 'hen' && t > .75 ? hoof[0] / coat[0] : 1}));
    part(n + '2', n, [0, knee[0], knee[1]], S => mhTube(S, 0, low, kind === 'hen' ? hoof : coat, {sides: R(8), rows: R(12), tone: (sn, t) => kind === 'hen' ? 1 : t > .78 ? hoof[0] / coat[0] : kind === 'sheep' ? .5 : 1 - .12 * t}));
  }
  return parts;
}
// The pose of an animal at time t (seconds): angles in radians for each part, and the place of the body.
// a = {kind, phase, rest, lift, asleep}; returns {rot: {part: [x, y, z]}, lift, dx, dz, yaw}.
function mhAnimalPose(a, t) {
  const p = a.phase, s = Math.sin, r = {}, K = a.kind, big = K === 'camel' || K === 'donkey';
  const slow = s(t * .23 + p), slow2 = s(t * .13 + p * 2.1), gate = v => Math.max(0, Math.min(1, v * 3 + .5));
  let graze = 0, u = 0, speed = 0;
  if (K === 'goat' || K === 'sheep' || K === 'hen') {                                // they feed, and walk a few steps now and then
    graze = K === 'hen' ? gate(s(t * .7 + p * 1.7)) * (.55 + .45 * s(t * 7 + p)) : gate(s(t * .19 + p * 1.7));
    const w = gate(s(t * (K === 'hen' ? .31 : .11) + p * 3.1) - .55); speed = w;
    u = a.walked = (a.walked || 0) + (a.lastT === undefined ? 0 : Math.min(.1, t - a.lastT)) * w * (K === 'hen' ? .7 : 1.1); a.lastT = t;
  }
  const chew = gate(s(t * .17 + p * 1.3)) * (K === 'camel' || graze > .5 ? 1 : .4);
  r.neck = [(big ? .06 * slow : .12 * slow) + graze * (K === 'goat' ? 1.25 : K === 'hen' ? 1.5 : 1.15), .18 * slow2, 0];
  r.head = [.08 * s(t * .31 + p) + graze * .5 + (speed ? .05 * s(u * 9) : 0), .25 * s(t * .17 + p * .7), 0];
  if (K === 'hen') r.head = [graze * .3 + (speed ? .3 * Math.max(0, s(u * 40)) : 0), .5 * (s(t * 1.1 + p) > .6 ? 1 : s(t * .7 + p * 2) < -.7 ? -1 : 0), 0];
  r.jaw = [.16 * chew * Math.max(0, s(t * 5.5 + p)), 0, .05 * chew * s(t * 2.75 + p)];
  const flick = Math.max(0, s(t * .9 + p * 4) - .93) * 14;
  r.tail = [.12 + .1 * slow, 0, (.25 * s(t * 2.3 + p) + .5 * flick * s(t * 9)) * (K === 'sheep' ? .3 : 1)];
  if (K === 'dog') {
    const wag = gate(s(t * .29 + p * 2.3) - .2), awake = a.asleep ? 0 : 1;
    r.tail = [a.rest ? -1.2 : .1 * slow, 0, .55 * wag * awake * s(t * 8 + p)];
    r.jaw = [(.12 + .05 * s(t * 9 + p)) * gate(s(t * .11 + p) + .2) * awake, 0, 0];
    r.neck = a.asleep ? [1.05, .12, 0] : [(a.rest ? -.25 : 0) + .05 * slow, .35 * slow2, 0];
    r.head = a.asleep ? [.25, 0, 0] : [.06 * s(t * .31 + p), .4 * s(t * .17 + p * .7), .12 * gate(s(t * .19 + p) - .6)];
  }
  if (K === 'cat') {
    r.tail = [0, .5 * gate(s(t * .37 + p)) * s(t * 1.9 + p), 0];
    r.neck = [.03 * slow, .25 * slow2, 0];
    r.head = [.05 * s(t * .31 + p), .7 * s(t * .15 + p * .7), 0];
  }
  if (K === 'hen') r.tail = [-.1 + .08 * s(t * 2.1 + p), 0, 0];
  if (K === 'camel' && a.rest) r.tail = [.98, 0, .12 * s(t * 1.3 + p) * flick];
  const shift = .03 * s(t * .21 + p), step = speed ? (K === 'hen' ? .6 : .42) * speed : 0, ph = u * (K === 'hen' ? 40 : 9);
  for (const [n, o, sg] of [['foreL', 0, 1], ['foreR', Math.PI, 1], ['hindL', Math.PI, -1], ['hindR', 0, -1]]) {
    const sw = step * s(ph + o), bend = step * Math.max(0, s(ph + o + 1.2));
    r[n] = [sw + (K === 'hen' ? 0 : shift * sg), 0, 0]; r[n + '2'] = [(n[0] === 'f' ? 1 : -1) * bend * .9, 0, 0];
  }
  const breath = (a.asleep ? .012 : .004) * s(t * (a.asleep ? .9 : 1.4) + p);
  return {rot: r, lift: a.lift || 0, breath, dx: speed || u ? Math.cos(u * .8) * .28 - .28 : 0, dz: speed || u ? Math.sin(u * .8) * .28 : 0, yaw: u ? -(u * .8) : 0};
}
// More animals for places that live by them: the camels of the caravans resting at the camp of Mecca.
const MH_ANIMAL_EXTRA = {w_mecca: [{x: 13.4, z: 8.6, kind: 'camel', dir: -1}, {x: 12.5, z: 9.2, kind: 'camel', dir: 1}, {x: 1.3, z: 5.7, kind: 'camel', dir: 1}, {x: 13.6, z: 1.3, kind: 'camel', dir: -1}]};
// Put the animals of a zone into the scene. spots: [{x, z, kind, dir, s, yaw, lying, sitting, cock}] in the ground's
// own measure (s = one metre). T = {Group, Mesh, Geometry, Attribute}; returns the geometries, to be freed with the zone.
function mhAnimalsAttach(group, zone, mat, T) {
  const spots = (typeof window !== 'undefined' && window.__mhAnimalSpots && window.__mhAnimalSpots[zone.id] || []).concat(MH_ANIMAL_EXTRA[zone.id] || []).filter(sp => MH_ANIMALS[sp.kind]);
  if (!spots.length || !mat) return [];
  const geos = [], herd = [], made = {};
  const geometry = mesh => { const g = new T.Geometry(); g.setAttribute('position', new T.Attribute(mesh.p, 3)); g.setAttribute('normal', new T.Attribute(mesh.n, 3)); g.setAttribute('color', new T.Attribute(mesh.c, 3));
    g.setAttribute('sway', new T.Attribute(new Array(mesh.p.length / 3).fill(0), 1)); g.computeBoundingSphere(); geos.push(g); return g; };
  spots.forEach((sp, k) => {
    const kind = sp.kind, A = MH_ANIMALS[kind], h = (k * 7 + zone.id.length * 3) >>> 0;
    const rest = !!A.rest && (kind === 'camel' ? (zone.id.length + k) % 2 === 1 : kind === 'dog' ? !!sp.lying : !!A.sits);
    const variant = h % (A.coats ? A.coats.length : 1), load = kind === 'camel' && !rest && h % 3 === 0, cock = !!sp.cock;
    const key = [kind, rest, variant, load, cock].join('|');
    const parts = made[key] || (made[key] = Object.fromEntries(Object.entries(mhAnimalParts(kind, {rest, variant, load, cock})).map(([n, q]) => [n, {...q, geo: geometry(q.mesh)}])));
    const root = new T.Group(), node = {};
    for (const [n, q] of Object.entries(parts)) { const g = new T.Group(), m = new T.Mesh(q.geo, mat); m.castShadow = !A.small || n === 'body'; m.receiveShadow = !A.small; /* small bodies speckle under their own shadow */ g.add(m); g.position.set(q.at[0], q.at[1], q.at[2]); node[n] = g; }
    for (const [n, q] of Object.entries(parts)) (q.parent ? node[q.parent] : root).add(node[n]);
    const hold = new T.Group(); hold.add(root); hold.position.set(sp.x, .014, sp.z); hold.scale.setScalar(sp.s || 1 / 1.85);
    hold.rotation.y = sp.yaw !== undefined ? sp.yaw : (sp.dir < 0 ? Math.PI : 0) + Math.PI / 2 + (((k * 2654435761) >>> 0) % 100 / 100 - .5) * 1.2;
    group.add(hold);
    herd.push({kind, phase: (k * 1.618 + zone.id.length) % 6.283, rest, lift: rest ? A.rest.lift : 0, asleep: rest && kind === 'dog' && h % 2 === 0, root, node});
  });
  const driver = new T.Mesh(geos[0], mat); driver.scale.setScalar(1e-4); driver.position.set(spots[0].x, -1, spots[0].z); driver.frustumCulled = false; group.add(driver);
  driver.onBeforeRender = () => {
    const t = (typeof performance !== 'undefined' ? performance.now() : Date.now()) / 1000;
    for (const a of herd) { const P = mhAnimalPose(a, t);
      for (const n in P.rot) { const g = a.node[n]; if (g) g.rotation.set(P.rot[n][0], P.rot[n][1], P.rot[n][2]); }
      a.root.position.set(P.dx, P.lift, P.dz); a.root.rotation.y = P.yaw; a.node.body.scale.set(1 + P.breath, 1 + P.breath, 1); }
  };
  driver.onBeforeRender();
  return geos;
}
// end of the animals
