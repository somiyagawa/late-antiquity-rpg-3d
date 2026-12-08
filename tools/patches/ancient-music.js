// Music from ancient notation (2026-12-09). Four pieces whose melodies survive in Greek musical notation, played by the
// game's own synthesiser like the other tracks (no recordings are used, so no recording rights are involved):
//  - The Oxyrhynchus hymn (P.Oxy. XV 1786), a Christian hymn on a papyrus of the end of the 3rd century. Only the part
//    whose notes survive is played; a gap of four beats stands for the lost notes in the middle. Notes and rhythm after
//    a modern transcription credited to Garrett Dunahugh (image "Oxyrhynus hymn fragment transcription.png"), which
//    lies a whole tone above the range F-f and the final G given for the hymn in the English Wikipedia article
//    "Oxyrhynchus hymn" (after Pöhlmann & West 2001 and McKinnon 2001); to be checked against Pöhlmann & West.
//  - Mesomedes, Hymn to the Sun (2nd century; the attribution to Mesomedes is not certain). Notes after Pöhlmann & West
//    (2001), barred in 2/4 after Landels (1999), as reproduced in the English Wikipedia article "Mesomedes" (image
//    "Mesomedes Hymn to the Sun.png").
//  - Prayer to Calliope and Apollo (2nd century, attributed to Mesomedes). After Landels (1999), p. 255, as reproduced
//    in the same article (image "Mesomedes Kalliopeia sopha.png").
//  - The Seikilos epitaph (stele from Tralles, 1st or 2nd century). After the transcription in the article "Seikilos
//    epitaph" of the English Wikipedia (LilyPond source).
//  - An instrumental piece of the Berlin papyrus P.Berol. 6870 (lines 20-22), a collection of vocal and instrumental
//    pieces from the Fayum, 2nd-3rd century. Pitches as the signs give them; the rhythm, which the signs leave
//    uncertain, after E. Pöhlmann, Denkmäler altgriechischer Musik (1970), no. 33.
//  - The Hurrian hymn h.6 from Ugarit (about 1400 BC), whose notation (string pairs with numbers) has no agreed reading.
//    It is played twice over, in two readings that differ only in the direction of the strings: string 1 lowest, as
//    was assumed before T. Krispijn's re-reading of the retuning text (1990), and string 1 highest, as after it (A. D.
//    Kilmer: the tuning nid qabli "C-C (ascending)" before 1990, "E-E (descending)" after it). The text of the notation
//    after E. Laroche, Ugaritica V (1968) 487, with the readings of M. Duchesne-Guillemin (1984, figs. 6 and 10) where
//    Laroche has x; the string pairs after the Old Babylonian tuning texts (Duchesne-Guillemin 1984, fig. 2). In both
//    readings the two strings of each pair sound together on the lyre and the number is taken as the number of
//    strokes, which are two of the several published views; the song itself is not played, since nothing tells which
//    note the voice took. These two tracks are not chosen by the scene; they play only when chosen in the menu.
// What is ours and not the sources': the speed, the instruments (a voice-like tone for the song, a plucked string an
// octave below for the lyre, on the longer notes, as heterophony), the lyre alone on every second repeat of the
// Mesomedes hymns and of the Seikilos song, the lower voice on every second repeat of the Oxyrhynchus hymn, the
// length of its gap, the pause before each repeat, the pitch level of the Hurrian lyre, a stroke a beat, and the
// silent beat for the illegible word of its first line. Pitches are kept as transcribed, except the Oxyrhynchus hymn, raised two octaves into the
// range of the game's other tracks.
// Melodies are written as "pitch:length" (MIDI note number, length in units: eighths, or sixteenths where unit is 2),
// "r:n" for a rest, "|" for a bar line. In the arrays a number starts a note, null holds it, -1 is silence.
function mhAncientExpand(src, unit) {
  const out = [];
  for (const tok of src.trim().split(/\s+/)) {
    if (tok === '|') continue;
    const [a, b] = tok.split(':'), n = Math.round(parseFloat(b) * unit);
    if (a === 'r') { for (let i = 0; i < n; i++) out.push(-1); }
    else { out.push(+a); for (let i = 1; i < n; i++) out.push(null); }
  }
  return out;
}
// The Hurrian hymn h.6: each term names a pair of strings of a nine-string lyre; the number after it is read here as
// the number of strokes. "-" stands for the illegible word of the first line (Duchesne-Guillemin reads it eš-gi).
function mhHurrianDyads(strings) {
  const pair = {qablite: [5, 2], irbute: [2, 7], titimisharte: [3, 5], zirte: [4, 6], shahri: [7, 5], shashshate: [1, 6],
    embube: [3, 7], titarqabli: [2, 4], natqabli: [4, 1], kitme: [6, 3]};
  const seq = `qablite 3 irbute 1 qablite 2 - 1 titimisharte 10 | titimisharte 2 zirte 1 shahri 2 shashshate 2 irbute 2 |
    embube 1 shashshate 2 irbute 1 shashshate 1 titarqabli 1 titimisharte 4 | zirte 1 shahri 2 shashshate 4 irbute 1 natqabli 1 shahri 1 |
    shashshate 4 shahri 1 shashshate 2 shahri 1 shashshate 2 irbute 2 | kitme 2 qablite 3 kitme 1 qablite 4 kitme 1 qablite 5 | - 4`;
  const melody = [], upper = [], accent = [], tok = seq.replace(/\|/g, ' ').trim().split(/\s+/);
  for (let k = 0; k < tok.length; k += 2) {
    const n = +tok[k + 1], pr = pair[tok[k]];
    for (let j = 0; j < n; j++) {
      if (!pr) { melody.push(-1); upper.push(-1); accent.push(0); continue; }
      const a = strings[pr[0] - 1], b = strings[pr[1] - 1];
      melody.push(Math.min(a, b)); upper.push(Math.max(a, b)); accent.push(j === 0 ? 1 : 0);
    }
  }
  return {melody, upper, accent, dyad: true};
}
const MH_ANCIENT_TRACKS = (() => {
  const base = {meter: 4, phrase: 8, pulse: 'plucked', pads: false, bass: false, drums: 0, noteBeats: 1, chords: [[57, 64, 69]], ancient: true};
  const T = {
    oxyrhynchus: {title: 'オクシリンコス讃歌', place: 'オクシリンコスとカエサレアの書庫（古代の楽譜から）', bpm: 200, voice: 'flute', wet: .3, cutoff: 2300, passes: ['voice', 'low'],
      description: '3世紀末のパピルス（P.Oxy. XV 1786）に記されたキリスト教の讃歌。旋律の残る部分を、声だけで歌う。',
      melody: mhAncientExpand(`
        69:1 74:1 76:1 74:1 73:1 69:1 71:1 69:3 | 69:2 74:1 76:1 76:2 78:2 78:1 79:1 78:1 78:1 76:2 76:1 69:1 73:1 74:1 76:1 74:1 r:4
        74:1 76:1 78:1 79:1 78:1 78:1 74:1 73:1 76:1 74:1 78:1 76:3
        69:2 74:1 76:1 69:2 73:1 74:1 67:4 69:1 71:1 71:2 69:2 71:1 67:1 69:.5 71:.5 69:1 74:1 76:1 78:1 78:3
        78:1 69:1 69:2 69:1 74:1 73:2 73:1 73:1 73:2 73:1 76:1 76:3 | 78:2 78:1 79:.5 74:.5 78:1 76:1 76:1 74:3
        74:1 74:1 74:1 73:1 69:2 69:1 71:1 69:1 71:2 69:1 71:.5 67:.5 69:1 71:1 71:1 73:1 74:1 76:1 76:3 73:1 74:1 71:2
        74:1 76:1 76:1 74:1 73:1 69:1 71:1 69:3 | 71:1 73:1 74:1 76:.5 74:.5 73:1 69:1 71:1 69:4 r:6`, 2)},
    helios: {title: '太陽への讃歌', place: 'ギリシア・ローマの町（古代の楽譜から）', bpm: 132, voice: 'flute', wet: .18, cutoff: 3000, lyre: true, passes: ['voice', 'lyre'],
      description: '2世紀のキタラ歌手メソメデスの作とされる讃歌。歌と竪琴で、くり返しのときは竪琴だけになる。',
      melody: mhAncientExpand(`
        69:1 69:1 | 69:2 69:1 74:1 | 69:2 70:1 69:1 | 67:3 69:2 r:1 67:1 72:1 | 72:2 72:1 72:1 | 74:2 69:1 67:1 | 72:1 74:2 72:2 r:1 72:2
        74:1 72:1 74:1 74:1 | 70:2 72:1 74:1 | 76:3 76:2 r:1 72:2 | 76:1 72:1 76:1 74:1 | 72:2 74:1 74:1 | 72:2 76:1 74:2 r:1 72:1 74:1
        76:2 74:1 72:1 | 74:2 70:1 67:1 | 69:2 70:1 70:1 | 69:1 r:1 69:1 70:1 | 72:2 69:1 72:1 | 72:2 72:1 72:1 | 72:2 74:1 72:2 r:1 74:2
        72:2 70:1 72:1 | 74:2 76:1 74:1 | 72:1 70:2 70:1 | 69:1 r:1 69:1 70:1 | 72:2 72:1 72:1 | 69:2 65:1 67:1 | 72:3 72:2 r:1 72:1 74:1
        76:2 76:1 76:1 | 76:2 76:1 77:1 | 74:2 77:1 76:2 r:1 70:2 | 72:2 74:1 76:1 | 76:2 74:1 72:1 | 70:2 74:1 69:2 r:1 69:2
        67:2 69:1 70:1 | 72:2 72:1 72:1 | 70:2 70:1 69:2 r:1 72:1 74:1 | 72:2 72:1 74:1 | 70:2 72:1 74:1 | 76:3 76:2 r:1 76:1 76:1
        72:2 76:1 76:1 | 72:2 76:1 74:1 | 77:3 76:2 r:1 72:2 | 74:2 76:1 76:1 | 72:2 74:1 70:1 | 67:2 76:1 76:2 r:1 69:1 70:1
        72:2 72:1 72:1 | 69:2 70:1 72:1 | 72:1 74:2 72:2 r:1 74:1 72:1 | 74:2 72:1 72:1 | 70:2 72:1 74:1 | 76:3 76:2 r:1 72:1 74:1
        76:2 74:1 72:1 | 74:2 67:1 69:1 | 70:1 72:1 70:1 69:2 r:1 69:1 69:1 | 69:2 69:1 69:1 | 69:2 70:1 69:1 | 70:1 67:1 70:1 72:2 r:1 72:1 74:1
        76:2 74:1 72:1 | 74:2 67:1 69:1 | 70:1 72:1 70:1 69:2 r:1 r:4`, 1)},
    calliope: {title: 'カリオペとアポロンへの祈り', place: 'アレクサンドリアの図書館とムーセイオン（古代の楽譜から）', bpm: 120, voice: 'flute', wet: .22, cutoff: 2800, lyre: true, passes: ['voice', 'lyre'],
      description: 'メソメデスの作ともされる2世紀ごろの短い祈りの歌。歌と竪琴で、くり返しのときは竪琴だけになる。',
      melody: mhAncientExpand(`
        69:2 70:1 72:1 | 70:2 69:1 67:1 | 69:2 67:2 | 72:1 69:1 69:1 69:1 | 69:2 69:1 64:1 | 65:2 67:2
        65:2 67:1 69:1 | 70:2 72:1 74:1 | 72:2 72:2 | 74:2 77:1 76:1 | 74:2 72:1 70:1 | 69:2 72:1 74:1
        72:2 74:1 76:1 72:1 74:1 | 67:2 69:1 69:3 | r:4`, 1)},
    seikilos: {title: 'セイキロスの墓碑銘', place: 'ギリシア・ローマの町の宿と家（古代の楽譜から）', bpm: 132, voice: 'flute', wet: .17, cutoff: 3000, lyre: true, passes: ['voice', 'lyre'],
      description: '1〜2世紀、小アジアのトラレスの墓碑に刻まれた歌。「生きているあいだは輝け」と歌う。歌と竪琴で、くり返しのときは竪琴だけになる。',
      melody: mhAncientExpand(`
        69:1 76:2 76:3 | 73:1 74:1 76:1 74:3 | 73:2 74:1 76:1 74:1 73:1 | 71:1 69:2 71:1 67:2
        69:1 73:1 76:1 74:1 73:1 74:1 | 73:1 69:2 71:1 67:2 | 69:1 73:1 71:1 74:1 76:1 73:1 | 69:1 69:2 69:1 66:1 64:1 | r:6`, 1)},
    berlin: {title: 'ベルリン・パピルス 6870 の器楽曲', place: 'ファイユームの町（古代の楽譜から）', bpm: 168, voice: 'plucked', wet: .22, cutoff: 3000, passes: ['kithara', 'aulos'],
      description: '2〜3世紀、ファイユームから出た楽譜集の器楽曲（20〜22行）。音の高さは記号どおりで、リズムは Pöhlmann（1970）の読み。竪琴で弾き、くり返しは笛になる。',
      melody: mhAncientExpand(`
        66:2 r:2 69:2 r:2 66:1 69:1 | 67:4 66:1 62:1 67:2 64:2 | 62:4 60:1 64:1 62:4
        64:2 66:3 62:1 69:2 | 71:2 69:2 67:1 67:1 69:2 | 66:2 64:2 66:1 62:1 64:2
        69:2 71:2 69:2 r:2 67:1 66:1 | 67:2 r:2 66:1 64:1 66:2 67:2 | 69:2 r:2 | r:4`, 1)},
    hurrian_up: {title: 'フルリ人の讃歌 h.6（上行の読み）', place: 'ウガリトの粘土板、前1400年ごろ（古代の楽譜から・選んだときだけ）', bpm: 80, voice: 'plucked', wet: .3, cutoff: 2600,
      description: '女神ニッカルへの讃歌。弦の番号を低い方から数える1990年以前の読み（調弦ニード・カブリはハからハへの上行）で、記された二本の弦を竪琴で同時に鳴らし、数字を打つ回数とみた。歌の旋律は分からないので入れていない。',
      ...mhHurrianDyads([60, 62, 64, 65, 67, 69, 71, 72, 74])},
    hurrian_down: {title: 'フルリ人の讃歌 h.6（下行の読み）', place: 'ウガリトの粘土板、前1400年ごろ（古代の楽譜から・選んだときだけ）', bpm: 80, voice: 'plucked', wet: .3, cutoff: 2600,
      description: '女神ニッカルへの讃歌。弦の番号を高い方から数える1990年以後の読み（ホからホへの下行）で、記された二本の弦を竪琴で同時に鳴らし、数字を打つ回数とみた。歌の旋律は分からないので入れていない。',
      ...mhHurrianDyads([76, 74, 72, 71, 69, 67, 65, 64, 62])}
  };
  for (const k in T) T[k] = Object.freeze({...base, ...T[k]});
  return T;
})();
// One step of the scheduler: notes fall on the beat; a note lasts until the next note or silence.
function mhAncientArrange(track, t, step, at, note) {
  if (step % 2) return;
  const unit = Math.floor(step / 2), L = t.melody.length, i = unit % L, p = t.melody[i];
  if (!(p > 0)) return;
  let n = 1; while (n < L && t.melody[(i + n) % L] === null) n++;
  const d = 60 / t.bpm, len = d * n, pass = t.passes ? t.passes[Math.floor(unit / L) % t.passes.length] : 'voice';
  if (t.dyad) {
    const v = t.accent[i] ? .03 : .022, ring = Math.min(d * 1.6, 2.2);
    note(track, p, at, ring, v, 'plucked'); note(track, t.upper[i], at + .03, ring, v * .9, 'plucked'); return;
  }
  if (pass === 'kithara') { note(track, p, at, Math.min(len * 1.3, 2), .028, 'plucked'); return; }
  if (pass === 'aulos') { note(track, p, at, len * .95, .024, 'reed'); return; }
  if (pass === 'lyre') { note(track, p - 12, at, Math.min(len * 1.4, 2.2), .026, 'plucked'); return; }
  note(track, p - (pass === 'low' ? 12 : 0), at, len * .96, pass === 'low' ? .03 : .027, t.voice);
  if (t.lyre && n >= 2) note(track, p - 12, at + .02, Math.min(len * 1.2, 1.8), .012, 'plucked');
}
// Where the pieces play when the music follows the scene: the hymn at Oxyrhynchus and in Origen's library at Caesarea,
// the prayer to the Muse in the Library and the Mouseion of Alexandria, the Hymn to the Sun in the Greek and Roman towns
// of the west and Asia Minor, the Seikilos song in their inns and houses, the Berlin piece in the towns of the Fayum
// and their inns and houses. The Hurrian hymn is not given to any scene.
const MH_ANCIENT_PLACES = (() => {
  const m = {}, put = (k, ids) => { for (const id of ids.split(' ')) m[id] = k; };
  put('oxyrhynchus', 'w_oxyrhynchus house_w_oxyrhynchus caes_library_hall caes_library_hexapla caes_library_scribes');
  put('calliope', 'alexandria_mouseion library_alexandria library_rolls library_scribes library_translation library_mathematics library_court library_lecture library_vault mouseion_oikos mouseion_stacks mouseion_scriptorium mouseion_hall');
  return m;
})();
const MH_GREEK_TOWNS = 'w_athens w_rome w_byzantion w_chalcedon w_nicomedia w_nicaea w_pergamon w_smyrna w_ephesus w_halicarnassus w_aphrodisias w_hierapolis w_ankyra w_caesarea_cap w_sinope w_tarsus w_cyrene w_leptis w_carthage'.split(' ');
function mhAncientScene(zone) {
  if (!zone) return null;
  const id = String(zone.id || '');
  if (MH_ANCIENT_PLACES[id]) return MH_ANCIENT_PLACES[id];
  const fayum = ['fayum', 'narmouthis'].includes(id) || ['fayum', 'narmouthis'].includes(zone.parentCity);
  if (fayum && (!zone.indoor || zone.interiorKind === 'inn' || zone.interiorKind === 'house')) return 'berlin';
  const town = MH_GREEK_TOWNS.includes(id) || MH_GREEK_TOWNS.includes(zone.parentCity);
  if (!town) return null;
  if (!zone.indoor) return 'helios';
  return zone.interiorKind === 'inn' || zone.interiorKind === 'house' ? 'seikilos' : null;
}
// end of the ancient music
