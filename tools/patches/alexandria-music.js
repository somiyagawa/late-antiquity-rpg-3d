// Music of Alexandria (2026-12-11; the user: "Alexandria should have music of its own"). A piece written for this game,
// not a reconstruction of ancient music: a reed (like an aulos) or a flute leads, a plucked string (like a kithara)
// breaks open fifths on the root of each bar, a low string holds the root, and a frame drum strikes on the first and
// third beats in the busy parts. The scale is the octave from E to E on the white keys, which the Greek writers on
// harmony call the Dorian octave species; the tune, the harmony on open fifths and the form A B A C are the game's own.
// The second track plays the same tune softly on the string alone, for the houses and inns of the city.
// Melodies are written as "pitch:length" (MIDI note number, length in eighths), "r:n" for a rest, "|" for a bar line.
const MH_ALEX_MUSIC = (() => {
  const SEC = {
    A: `69:2 71:1 72:1 76:3 74:1 | 72:2 71:1 69:1 71:4 | 69:2 71:1 72:1 74:2 76:2 | 77:3 76:1 74:2 72:2 |
        76:2 74:1 72:1 71:2 69:2 | 71:1 72:1 71:1 69:1 65:2 64:2 | 64:2 65:1 67:1 69:3 71:1 | 69:2 65:2 64:4`,
    B: `76:4 79:2 77:2 | 76:3 74:1 72:4 | 74:4 76:2 77:2 | 79:6 r:2 |
        81:3 79:1 77:2 76:2 | 74:3 72:1 71:4 | 72:2 74:2 76:2 74:1 72:1 | 71:2 69:2 r:4`,
    C: `64:1 64:1 65:1 67:1 69:2 67:2 | 65:1 67:1 69:1 71:1 72:2 71:2 | 69:1 71:1 72:1 74:1 76:2 74:1 72:1 | 71:2 69:2 71:4 |
        76:1 76:1 77:1 76:1 74:2 72:2 | 74:1 74:1 76:1 74:1 72:2 71:2 | 72:1 71:1 69:1 67:1 65:2 67:1 65:1 | 64:6 r:2`};
  // the root of each bar (E 40, F 41, G 43, A 45, C 48, D 50); the string sounds root, fifth and octave above it
  const ROOT = {A: [45, 40, 45, 41, 45, 40, 40, 40], B: [48, 45, 50, 43, 41, 43, 48, 45], C: [40, 43, 45, 40, 45, 43, 41, 40]};
  const make = (form) => {
    const melody = [], roots = [], parts = [];
    for (const s of form) { const m = mhAncientExpand(SEC[s], 1); if (m.length !== 64) throw Error('Alexandria music: section ' + s + ' has ' + m.length + ' eighths');
      melody.push(...m); roots.push(...ROOT[s]); for (let i = 0; i < 8; i++) parts.push(s); }
    return {melody, roots, parts};
  };
  const base = {meter: 4, phrase: 8, pulse: 'plucked', pads: false, bass: false, drums: 0, noteBeats: 1, chords: [[40, 47, 52]], alex: true};
  return {
    alexandria: Object.freeze({...base, ...make('ABAC'), title: '大灯台の都', place: 'アレクサンドリアの街と港・大灯台', bpm: 100, voice: 'reed', wet: .2, cutoff: 3200,
      description: 'このゲームのための新作。笛と竪琴と枠太鼓で港の都のにぎわいを描く。古代ギリシアでドーリスと呼ばれたホからホへの音階を借りたが、古代音楽の復元ではない。'}),
    alexandria_home: Object.freeze({...base, ...make('AB'), home: true, title: '港の家の灯', place: 'アレクサンドリアの家と宿', bpm: 84, voice: 'plucked', wet: .24, cutoff: 2600,
      description: '「大灯台の都」と同じ旋律を、竪琴と静かな持続音だけで弾く。このゲームのための新作。'})
  };
})();
// One step of the scheduler (an eighth): the lead, the broken fifths of the string, the low root, the drum.
function mhAlexArrange(track, t, step, at, note, drum, brush) {
  const L = t.melody.length, i = step % L, bar = Math.floor(i / 8), e = i % 8, d = 30 / t.bpm, part = t.parts[bar], root = t.roots[bar], p = t.melody[i];
  if (p > 0) {
    let n = 1; while (n < L && t.melody[(i + n) % L] === null) n++;
    if (t.home) note(track, p - 12, at, Math.min(d * n * 1.5, 2.2), .024, 'plucked');
    else {
      note(track, p, at, d * n * .95, part === 'B' ? .022 : .025, part === 'B' ? 'flute' : t.voice);
      if (part !== 'B' && n >= 2) note(track, p - 12, at + .02, Math.min(d * n * 1.2, 1.6), .011, 'plucked');   // the string follows the long notes
    }
  }
  const arp = [root + 12, root + 19, root + 24, root + 19], slow = t.home || part === 'B';
  if (!slow || e % 2 === 0) note(track, arp[(slow ? e / 2 : e) % 4], at + .005, d * (slow ? 3 : 1.6), e === 0 ? .011 : t.home ? .007 : .008, t.home ? 'felt' : 'plucked');
  if (e === 0) note(track, root, at, d * 7.5, t.home ? .013 : .017, 'bass');
  if ((slow) && e === 0 && bar % 2 === 0) [root + 12, root + 19].forEach((n, k) => note(track, n, at + k * .03, d * 15, t.home ? .007 : .009, 'pad'));
  if (!slow) {   // the frame drum: low strokes on the first and third beats, light ones between
    if (e === 0) drum(track, at, true); else if (e === 4) drum(track, at, false);
    else if (e === 3 || e === 6 || (part === 'C' && (e === 2 || e === 7))) brush(track, at, part === 'C' ? .011 : .009);
  }
}
// Where it plays when the music follows the scene: the city, its quarters and harbour, the Serapeum and the lighthouse;
// the houses and inns have the quiet version. The Mouseion and the Library keep the prayer to Calliope.
const MH_ALEX_PLACES = new Set('alexandria alexandria_polis district_alexandria_harbour v13_alex_bookmarket v13_alex_serapeum pharos_court alexandria_q_rhakotis alexandria_q_brucheion pharos_f1 pharos_f2 pharos_terrace pharos_lantern'.split(' '));
function mhAlexScene(zone) {
  const id = String(zone && zone.id || '');
  if (MH_ALEX_PLACES.has(id)) return 'alexandria';
  if (id.startsWith('alexandria_house_') || id === 'inn_alexandria' || id === 'house_alexandria') return 'alexandria_home';
  return null;
}
