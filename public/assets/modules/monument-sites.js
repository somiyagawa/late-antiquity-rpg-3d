
/* V16: walkable monument sites. The Pharos of Alexandria becomes an enterable tower (the ramp,
 * two storeys of the square stage, the terrace and the lantern gallery) and the pyramids of Giza and
 * Saqqara stand inside walkable maps at true scale. Dimensions follow the sources cited in each
 * record; interior plans, people, dialogue and challenges are game reconstructions.
 * Register after the connecting routes, before saved positions are loaded.
 */
const MONUMENT_SITES = (() => {
  const SRC = {
    strabo6: {title: 'ストラボン『地理書』17.1.6（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A1*.html'},
    strabo33: {title: 'ストラボン『地理書』17.1.32–34（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A3*.html'},
    lucian: {title: 'ルキアノス『歴史はいかに書くべきか』62（Perseids）', url: 'https://cts.perseids.org/read/greekLit/tlg0062/tlg053/perseus-eng3/61-63'},
    pliny: {title: 'プリニウス『博物誌』36.83（Bostock & Riley訳、第36巻18章）', url: 'https://www.gutenberg.org/ebooks/62704'},
    josephus: {title: 'ヨセフス『ユダヤ戦記』4.10.5（Whiston訳）', url: 'https://penelope.uchicago.edu/josephus/war-4.html'},
    coin: {title: 'Harvard Art Museums 2002.282.8, Hemidrachm of Alexandria under Hadrian (132–133年)', url: 'https://harvardartmuseums.org/collections/object/97605'},
    balawi: {title: 'D. Behrens-Abouseif, “The Islamic History of the Lighthouse of Alexandria”, Muqarnas 23 (2006) 1–14', url: 'https://doi.org/10.1163/22118993_02301002'},
    summary: {title: 'Wikipedia, Lighthouse of Alexandria（中世の計測値の要約）', url: 'https://en.wikipedia.org/wiki/Lighthouse_of_Alexandria'},
    underwater: {title: 'フランス文化省 水中考古学：Alexandria (Egypt)（CEAlexの1994年以降の調査）', url: 'https://archeologie.culture.gouv.fr/archeo-sous-marine/en/alexandria-egypt'},
    hdt124: {title: 'ヘロドトス『歴史』2.124（Godley訳, Perseids）', url: 'https://cts.perseids.org/read/greekLit/tlg0016/tlg001/perseus-eng2/2.124.1-2.124.5'},
    hdt125: {title: 'ヘロドトス『歴史』2.124–125（Godley訳, Perseids）', url: 'https://fgh.perseids.org/read/greekLit/tlg0016/tlg001/perseus-eng2/2.124.5-2.125.4'},
    khufu: {title: 'Wikipedia, Great Pyramid of Giza（底辺230.33 m・原高146.6 m）', url: 'https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza'},
    djoser: {title: 'エジプト観光・考古省, The Step Pyramid Complex of Djoser', url: 'https://egymonuments.gov.eg/en/monuments/the-step-pyramid-complex-of-djoser/'},
    djoserSize: {title: 'Wikipedia, Pyramid of Djoser（121×109 m、62.5 m、6段）', url: 'https://en.wikipedia.org/wiki/Pyramid_of_Djoser'},
    manetho: {title: 'マネトー『エジプト史』断片11–12（LacusCurtius, Waddell訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Manetho/History_of_Egypt/1*.html'}
  };
  const SCOPE = '建造物の寸法は記録に示した史料・調査値に基づく実寸です。内部の平面、部屋の数と配置、斜路の勾配、人物・会話・試問は学習用の再構成で、3世紀中葉の実測や特定の出来事の再現ではありません。';
  const report = {zones: [], records: [], people: [], challengers: []};
  let ready = false;

  // ------------------------------------------------------------ zone helpers
  function districtZone(id, parentId, title, sub, rows, extra) {
    const parent = OVERWORLD_ZONES[parentId];
    if (rows.length !== GRID_H || rows.some(r => r.length !== GRID_W)) throw Error('Site grid must be 16 × 11: ' + id);
    const z = {id, mapKey: id, parentCity: parentId, cityNodeId: parent.cityNodeId || parentId, isDistrict: true, badgeType: '遺跡を歩く', title, shortTitle: title, sub,
      hint: '', archaeologyCaption: '実寸の記念建造物 · 周辺の配置は史料に基づく', archaeologyRevision: 3, theme: parent.theme, battleBg: parent.battleBg,
      grid: rows.slice(), landmarks: [], npcs: [], detailProps: [], lights: [], exits: {}, wildPool: [], monumentSite: true,
      localMap: {revision: 16, northUp: true, note: '記念建造物を実寸で置いた探索図。歩ける範囲は建造物のすぐそばに限られます。', limit: SCOPE, features: []}, ...extra};
    OVERWORLD_ZONES[id] = z; report.zones.push(id); return z;
  }
  function interiorZone(id, title, sub, rows, extra) {
    if (rows.length !== GRID_H || rows.some(r => r.length !== GRID_W)) throw Error('Site grid must be 16 × 11: ' + id);
    const z = {id, parentZone: 'pharos_court', parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'pharos', siteFloor: true,
      title, shortTitle: title, sub, badgeType: 'ファロス大灯台の内部', theme: 'alexandria', grid: rows.slice(), landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [],
      historyNote: SCOPE, hint: '', ...extra};
    INTERIOR_ZONES[id] = z; report.zones.push(id); return z;
  }
  function record(z, key, x, y, title, description, source, period, prop, art) {
    const id = z.id + '_' + key;
    regionRecord(z, id, x, y, title, description, source, period, 'detail', {propKind: prop || 'stoneblock', detailScale: .7, monumentRecord: true, artworkKey: art || z.siteArtwork,
      evidenceText: z.siteEvidence || '記録の内容は示した史料の要約です。建造物は実寸で、周囲の通路・人物・小物の配置は探索用の補完です。'});
    z.localMap.features.push(title); report.records.push(id); return id;
  }
  function lore(z, key, x, y, type, title, description, source, period) {
    const id = z.id + '_' + key;
    z.furniture.push({id, x, y, type, detailKind: ['lamp', 'shelf', 'table', 'jars', 'jar', 'stool'].includes(type) ? undefined : type, label: title,
      lore: {id, title, description, period, sourceUrl: source.url, sourceTitle: source.title, kind: z.loreKind || 'ファロス大灯台の記録', artworkKey: 'siteArtwork' in z ? (z.siteArtwork || undefined) : 'pharos',
        evidence: '内容は示した史料の要約です。' + (z.siteScope || SCOPE), nextStep: z.loreNext || '建物の中を歩き、ほかの記録と照らし合わせましょう。'}});
    report.records.push(id); return id;
  }
  function prop(z, x, y, type, label) { z.furniture.push({id: z.id + '_obj_' + x + '_' + y, x, y, type, label}); }
  function talker(z, key, name, sprite, at, opening, choices, look) {
    const id = z.id + '_' + key, sceneId = 'site_scene_' + id;
    DIALOGUE_SCENES[sceneId] = {opening, choices: choices.map((c, i) => ({id: 'choice' + i, label: c[0], reply: c[1], trust: i === 1 ? 2 : 1})), closing: 'また話そう。足もとに気をつけて。'};
    z.npcs.push({id, name, sprite, role: 'talk', x: at[0], y: at[1], line: opening, voice: 'Orus', dialogueSceneId: sceneId, monumentPerson: true, look});
    report.people.push(id);
  }

  // ------------------------------------------------------------ fictional challengers
  // Registered with the historical-debate machinery (three source-based questions each), but the
  // people are invented and labelled as such in their profiles and records.
  function challenger(def, zone, at) {
    const keys = def.sources.map((s, i) => { const key = def.id + '_' + i; OPPONENT_SOURCES[key] = s; SOURCES['op_' + key] = {label: s.title, url: s.url}; return key; });
    def.city = def.city || zone.cityNodeId;
    const questions = def.questions.map((q, i) => ({id: 'op-' + def.id + '-q' + (i + 1), nodeId: def.city, level: i + 1, category: def.label || '灯台と王墓の試問', sourceKey: keys[q.src || 0], sourceUrl: def.sources[q.src || 0].url, sourceLabel: q.label, speech: q.speech, q: q.q, choices: q.choices, answer: q.answer, hint: q.hint, explanation: q.explanation}));
    const real = def.fictional === false;
    const boss = {id: def.id, speciesId: def.id, trainerId: 'npc_' + def.id, name: def.name, role: def.role, period: def.period || '3世紀中葉の場面（創作の人物）', city: def.city, intro: def.intro,
      evidence: def.evidence, sources: def.sources, questions, scene: def.scene, sprite: def.sprite, portrait: def.portrait, zoneId: zone.id, rank: def.rank, level: def.level,
      accolade: def.accolade, type: def.type, playerType: def.playerType, stance: def.stance, theme: def.theme, preferred: at, encounterLabel: def.label || '灯台の試問', fictional: !real};
    HISTORICAL_BOSSES.push(boss);
    OPPONENT_PROFILES[boss.id] = {name: boss.name, role: boss.role, sprite: boss.sprite, type: boss.type, period: boss.period, stance: boss.stance, intro: boss.intro, lines: questions.map(q => q.speech), sourceKeys: keys, historicalBoss: true,
      scope: boss.evidence + (real ? ' 実在の人物です。台詞と会話は創作で、問いと解説は示した史料に基づきます。' : ' この人物は創作です。問いと解説は示した史料に基づきます。')};
    SPECIES_OPPONENTS[boss.speciesId] = boss.id;
    OPTIONAL_OPPONENT_QUESTIONS[boss.id] = questions;
    for (const q of questions) QUESTION_INDEX[q.id] = q;
    DIALOGUE_SCENES[boss.id] = boss.scene;
    const adv = TYPE_ADVANTAGES[boss.playerType]; if (adv && !adv.includes(boss.type)) adv.push(boss.type);
    if (!DEX_SPECIES.some(s => s.id === boss.speciesId)) DEX_SPECIES.push({dexNo: DEX_SPECIES.length + 1, id: boss.speciesId, name: boss.name + 'との試問記録', type: boss.playerType, baseHp: 108, portrait: boss.portrait, origin: zone.title, enemyType: boss.type,
      desc: (def.label || '灯台の試問') + '「' + boss.accolade + '」の達成記録。' + boss.stance + (real ? ' 人物は実在、台詞・勝敗は創作。問いは史料に基づく。' : ' 人物・台詞・勝敗は創作。問いは史料に基づく。'), moves: ['apostolicTrad', 'gnosisDialectic', 'syriacExegesis', 'thomasPsalm'], sourceKey: 'op_' + keys[0]});
    zone.npcs.push({id: boss.trainerId, role: 'trainer', speciesId: boss.speciesId, dialogueSceneId: boss.id, name: boss.name, line: boss.intro, x: at[0], y: at[1], lv: boss.level, range: 0, voice: 'Orus', historicalBoss: true, sprite: boss.sprite, look: def.look});
    report.challengers.push(boss.trainerId);
    return boss;
  }

  // ------------------------------------------------------------ the Pharos
  function buildPharos() {
    const alex = OVERWORLD_ZONES.alexandria;
    Object.assign(alex,{camYaw:.11,camPitch:.54,camDist:16.5});
    const quay=OVERWORLD_ZONES.district_alexandria_harbour;
    if(quay){
      Object.assign(quay,{camYaw:.13,camPitch:.52,camDist:16.1});
    }
    // 1. The upper end of the ramp: the deck (x 6–9) climbs to the raised door in the south face.
    const court = districtZone('pharos_court', 'alexandria', 'ファロス大灯台 — 入口への斜路', 'アーチの上を通る斜路を、南面の高い扉へ', [
      'RRRRRR::::RRRRRR', 'RRRRRR::::RRRRRR', 'RRRRRR::::RRRRRR', 'RRRRRR::::RRRRRR', 'RRRRRR::::RRRRRR', 'RRRRRR::::RRRRRR',
      'RRRRRR::::RRRRRR', 'RRRRRR::::RRRRRR', 'RRRRRR::::RRRRRR', 'RRRRRR::::RRRRRR', 'RRRRRR:vv:RRRRRR'], {pharosSite: true, badgeType: '大灯台の斜路', siteArtwork: 'pharos'});
    court.hint = '斜路の上は地上約8〜11 m。北の扉から塔の中へ入れます。南へ下ると市街側へ戻ります。塔は一辺約30 m・高さ約103 mの実寸です。';
    const entry = districtFindEntrance(alex, 'lm_alex_pharos');
    alex.districtDoors = alex.districtDoors || [];
    alex.districtDoors.push({...entry, target: court.id, title: 'ファロス大灯台', label: 'ファロス大灯台へ歩く'});
    court.exits.down = {target: alex.id, x: entry.x, y: entry.y};
    court.districtDoors = [7, 8].map(x => ({x, y: 0, target: 'pharos_f1', title: '大灯台の扉', label: '大灯台の中に入る'}));
    record(court, 'strabo', 5, 3, '白い石の、多層の塔', 'ストラボン『地理書』17.1.6は、ファロス島の端に白い石で見事に造られた多層の塔があり、島と同じ名で呼ばれると記す。碑文によれば、王たちの友であるクニドスのソストラトスが、航海者の安全のために奉献した。両側の海岸は港がなく低く、岩礁と浅瀬もあるため、外洋から来る船には港口へ向かう高く目立つ目印が必要だった、と説明している。', SRC.strabo6, '前1世紀末の記述／塔はローマ期を通じて建っていた', 'stoneblock');
    record(court, 'coin', 10, 4, '硬貨に刻まれた灯台', 'ハドリアヌス帝治世17年（132/133年）にアレクサンドリアで打たれた半ドラクマ貨には、灯室を戴く灯台、頂で笏を持つ立像、灯室の両側で法螺貝を吹くトリトンが表される。このゲームでは、トリトンを方形層上端の四隅に置く広く行われる復元を採った。硬貨の図像は塔の正確な比例を示すものではない。', SRC.coin, '2世紀前半の硬貨図像', 'pottery');
    record(court, 'josephus', 5, 7, '三百スタディオン先の火', 'ヨセフス『ユダヤ戦記』4.10.5は、ファロスの塔が300スタディオン（1スタディオン約185 mとして約55 km）離れた航行者に火を見せ、夜の入港が難しいため遠くで錨を下ろせるようにする、と書く。見える距離は古代の主張で、天候や観測者の高さで大きく変わる。', SRC.josephus, '1世紀後半の記述', 'amphora');
    record(court, 'ramp', 10, 8, 'アーチの上の斜路', '入口は地面より高い位置にあり、斜路で達した。12世紀のバラウィーは、長さ600ズィラー・幅20ズィラーの「接続する斜路」を記録している（Behrens-Abouseif 2006 が中世の記述を整理）。その経路は不明で、ゲームの斜路（幅約11 m、勾配1/6、扉の敷居まで約11 m）は推定の復元である。', SRC.balawi, '12世紀の計測／斜路の形は推定', 'stoneblock');
    talker(court, 'apprentice', '灯台の見習い ディデュモス', 'greek_philosopher', [7, 6], '扉まであと少し。上ばかり見ていると、斜路の継ぎ目でつまずくよ。',
      [['この塔はどれくらい高い？', '三つの層を重ねて、百メートルを少し超えると言われる。下の方形の層だけで五十メートル以上ある。中へ入れば、その厚みがわかるさ。'],
       ['中には何がある？', '壁に沿って上る斜路と、部屋がいくつも。古い記録を集めている人たちが、それぞれの階で待っている。問いに答えられたら、上へ通してもらえるよ。'],
       ['どうして入口が高いの？', '理由を書いた記録は見つからない。高い扉と斜路は、のちの旅行記にも出てくる。わからないことは、わからないまま覚えておくのがいい。']]);
    talker(court, 'carrier', '水甕を運ぶ ヘロ', 'oasis_healer', [8, 3], '上の人たちに水を届けるの。海の上なのに、水がいちばん重い荷物なのよ。',
      [['手伝おうか？', 'ありがとう。でも甕は二人で持つと、かえって傾くの。扉を開けてくれるだけで十分よ。'],
       ['ここから何が見える？', '南に大港と街。西に島の家並みと堤道。晴れた日は、沖を行く帆がいくつも見えるわ。'],
       ['灯台の火は誰が守るの？', '交代で夜を見張る人たちがいる。でも、どうやって火を保ったのか、古い本にはあまり書いてないの。']]);

    // 2. First storey of the square stage: entrance hall, ramp arms round the core, store rooms.
    const f1 = interiorZone('pharos_f1', 'ファロス大灯台 — 方形層・入口の階', '中心の芯柱を囲む斜路と小部屋', [
      '#R.#^^CCCC.R#..#',
      '#..#..CCCC..#.R#',
      'W.....CCCC.....W',
      '#..#..CCCC..#..#',
      '####..CCCC..####',
      '#..#..CCCC..#..#',
      'W.....CCCC.....W',
      '#..#........#..#',
      '####........####',
      '#..............#',
      '#######vv#######'], {arch3d: 'pharos-level', pharosLevel: 1, rampUp: [4, 5], rampDown: null, entrance: [7.5, 10], siteEntrance: true});
    f1.hint = '北西の斜路を上ると次の階へ。南の扉から斜路へ戻れます。各階の番人の試問に答えると上へ進めます。';
    f1.exits.up = {target: 'pharos_f2', x: 10, y: 1};
    lore(f1, 'lucian', 1, 2, 'stoneblock', '王の名と建築家の名', 'ルキアノス『歴史はいかに書くべきか』62によれば、建築家は塔に自分の名を刻み、その上を漆喰で覆って当時の王の名を書いた。漆喰が年月で剥がれると「クニドスのデクシファネスの子ソストラトスが、救済の神々に、航海者のために」という文が現れた、という逸話である。プリニウス『博物誌』36.83は逆に、建築家の名を刻ませた王の度量を称える。二つの伝え方を比べよう。', SRC.lucian, '2世紀の逸話（ルキアノス）');
    lore(f1, 'pliny', 14, 2, 'columnbase', '八百タラントンの塔', 'プリニウス『博物誌』36.83は、ファロスの塔の費用を800タラントンとし、夜に火を見せて浅瀬を知らせ、港口を示すためのものと述べる。同様の火はオスティアやラヴェンナにもあり、火が絶えず燃えると遠くから星と見誤られる危険がある、とも書く。', SRC.pliny, '1世紀の記述');
    lore(f1, 'measure', 14, 9, 'stoneblock', '測られた三つの層', '12世紀のバラウィーは、方形の基部を一辺45バーウ（約30 m）、八角層の幅を24バーウ（約16.4 m）、円筒層の直径を12.73バーウ（約8.7 m）と測った。ゲームの塔はこの値を用いる。ただし956年などの地震の後に修復を重ねた建物の計測であり、3世紀の姿をそのまま測ったものではない。', SRC.balawi, '12世紀の計測値');
    prop(f1, 1, 9, 'jars', '水甕の列'); prop(f1, 10, 9, 'lamp', '壁際の灯明'); prop(f1, 5, 9, 'lamp', '入口の灯明'); prop(f1, 14, 6, 'amphora', '運び込まれた壺');
    prop(f1, 1, 6, 'crate', '木箱'); prop(f1, 14, 3, 'lamp', '小部屋の灯明');
    talker(f1, 'mason', '石工 パムン', 'egyptian_priest', [10, 7], '目地の鉛を見ていたところだ。大きな石ほど、合わせ目の手入れがものを言う。',
      [['どんな石で造られている？', '明るい色の大きな石だ。のちの旅人は、石灰岩や花崗岩の大きな塊を見たと書いている。'],
       ['中心の太い柱は何？', '塔の芯だ。斜路はこれを回って上っていく。芯が太いから、上の階の重さを受け止められる。'],
       ['番人はどこに？', '北西の斜路の手前に立っている。テオンという記録係だ。問いに答えるまでは、上へ通さないぞ。']]);
    challenger({
      id: 'site_theon', name: '入口の番人 テオン', role: '灯台の記録係（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'I', level: 16,
      label: '灯台の試問', accolade: '港口の目印', type: '港湾の記録', playerType: '伝承', theme: '奉献碑文と目印',
      intro: '上の階へ行くなら、この塔が何のために建てられたかを言えなければならない。',
      stance: '塔の目的と奉献碑文を、ストラボン・ルキアノス・プリニウスの記述から確かめる。',
      evidence: 'ストラボン『地理書』17.1.6は塔の材質と目的、奉献者ソストラトスを記す。ルキアノス『歴史はいかに書くべきか』62とプリニウス『博物誌』36.83は碑文の名について異なる伝え方をする。',
      sources: [SRC.strabo6, SRC.lucian, SRC.pliny],
      questions: [
        {q: 'ストラボンによれば、航海者の安全のためにこの塔を奉献したのは誰か？', choices: ['クニドスのソストラトス', 'アレクサンドロス大王', 'ロドス島の船長たち'], answer: 0, hint: '碑文に名が記された人物です。', explanation: 'ストラボン17.1.6は、王たちの友であるクニドスのソストラトスが航海者の安全のために奉献したと碑文を引いて述べる。', label: 'ストラボン『地理書』17.1.6', speech: 'まず、塔に記された名を確かめよう。', src: 0},
        {q: 'ストラボンが挙げる、高い目印が必要だった理由は？', choices: ['夜にだけ船が着いたから', '海岸が低く港がなく、岩礁と浅瀬があったから', '塔が神殿を兼ねていたから'], answer: 1, hint: '海岸の地形を考えましょう。', explanation: '両側の海岸は港がなく低く、岩礁と浅瀬もあるため、外洋からの船には港口へ向かう高い目印が必要だった、とする。', label: 'ストラボン『地理書』17.1.6', speech: '次に、なぜ高い塔が要ったのかを。', src: 0},
        {q: 'ルキアノスの逸話で、建築家の名を覆っていたものは？', choices: ['青銅の板', '布の幕', '王の名を記した漆喰'], answer: 2, hint: '年月がたつと剥がれ落ちるものです。', explanation: 'ルキアノス62は、名を刻んだ石を漆喰で覆って王の名を書き、漆喰が剥がれて建築家の名が現れたと語る。プリニウス36.83は王が建築家の名を許したと伝える。', label: 'ルキアノス『歴史はいかに書くべきか』62', speech: '最後に、名をめぐる二つの伝え方を比べてくれ。', src: 1}],
      scene: {opening: '斜路の手前で、書字板を抱えた男が道をふさいだ。\n\n「記録係のテオンだ。この塔に上る人には、まず塔の由来を尋ねることにしている。」',
        choices: [{id: 'purpose', label: 'この塔は何のために建てられた？', reply: '船のためだ。この辺りの海岸は低く、目印になる山もない。岩礁と浅瀬もある。遠くからでも港口がわかる、高い目印が要ったのさ。', trust: 1},
          {id: 'name', label: '碑文には誰の名が？', reply: 'ソストラトスの名だ。ただ、その名がどう刻まれたかについては、話が二通りある。王の名の下に隠したという話と、王が名を許したという話だ。', trust: 2},
          {id: 'pass', label: '上へ行かせてほしい。', reply: '急ぐ気持ちはわかる。だが、ここまでの記録を読んだかどうかは、答えればすぐわかる。', trust: 1}],
        closing: '三つ問おう。名と目的と、伝え方の違いだ。'}
    }, f1, [5, 2]);

    // 3. Second storey: windows on every face, more rooms.
    const f2 = interiorZone('pharos_f2', 'ファロス大灯台 — 方形層・窓の階', '外壁を貫く開口と、さらに上る斜路', [
      '#..#^^CCCC>>#..#',
      'W..#..CCCC..#..W',
      '#.....CCCC.....#',
      'W..#..CCCC..#..W',
      '####..CCCC..####',
      'W..#..CCCC..#..W',
      '#.....CCCC.....#',
      'W..#........#..W',
      '####........####',
      'W..............W',
      '#W#W#W#WW#W#W#W#'], {arch3d: 'pharos-level', pharosLevel: 2, rampUp: [4, 5], rampDown: [10, 11], siteRequires: 'npc_site_theon', siteGateFrom: 'pharos_f1'});
    f2.hint = '北東の斜路を下ると入口の階へ、北西の斜路を上ると方形層の屋上へ出ます。';
    f2.exits.up = {target: 'pharos_terrace', x: 2, y: 3};
    f2.exits.right = {target: 'pharos_f1', x: 4, y: 1};
    lore(f2, 'idrisi', 1, 5, 'stoneblock', '壁を貫く開口', '12世紀のイドリーシーは、方形の塔身の全体にわたって壁に開口があり、基部では石材のあいだに鉛が充填材として用いられていたと記す。この階の窓は、その記述に従って外壁に開けた。窓の数と位置は推定。', SRC.summary, '12世紀の記述');
    lore(f2, 'ramp', 14, 9, 'columnbase', '芯を回る斜路と部屋', 'バラウィーは方形の塔身の内部を計測し、斜路が時計回りに巡って四つの階を結び、第二〜第四階にそれぞれ18・14・17の部屋があったと記録した。斜路は石で覆われ、二騎が同時に通れたという。ゲームでは各階を一巡の平らな踊り場として表し、部屋の数を減らしている。', SRC.summary, '12世紀の記述');
    lore(f2, 'underwater', 14, 5, 'stoneblock', '海に沈んだ石材', '塔は14世紀までに地震で崩れた。1994年以降、アレクサンドリア研究センター（CEAlex）はカーイトベイ要塞沖の海底で約3,500点の建築部材・彫像などを確認し、大型の石材の一部は灯台に由来すると考えられている。', SRC.underwater, '1994年以降の水中調査');
    prop(f2, 2, 0, 'lamp', '窓辺の灯明'); prop(f2, 13, 0, 'jars', '保管の甕'); prop(f2, 10, 9, 'lamp', '回廊の灯明'); prop(f2, 1, 9, 'crate', '木箱'); prop(f2, 5, 9, 'reedmat', '葦の敷物');
    talker(f2, 'sailor', '窓から沖を見る 水夫ネイロス', 'palmyra_noble', [8, 7], '窓が小さいのは風のせいさ。それでも、ここからなら沖の帆がよく見える。',
      [['窓の外に何が見える？', '北は外海、南は大港。島の西には堤道が延びている。船は灯台を目印にして、浅瀬を避けて港口へ入るんだ。'],
       ['灯台の火はどう見える？', '夜の沖では、低い星のように見えることがある。プリニウスもそんなことを書いていたらしい。'],
       ['上には何がある？', '方形の層の屋上だ。四隅に法螺貝を吹く像が立っている。そこから八角形の層の中を上ると、火のある灯室に出る。']]);
    challenger({
      id: 'site_isidora', name: '窓の番人 イシドラ', role: '夜番の記録係（創作の人物）', city: 'alexandria', sprite: 'oasis_healer', portrait: 'priest', rank: 'II', level: 19,
      label: '灯台の試問', accolade: '遠くに届く火', type: '港湾の記録', playerType: '伝承', theme: '火の届く距離と塔の寸法',
      intro: '屋上へ出る前に、火と数字のことを確かめさせて。',
      stance: '火が届く距離、灯火の危険、中世の計測値を、それぞれの史料の年代に注意して読む。',
      evidence: 'ヨセフス『ユダヤ戦記』4.10.5は火が見える距離を、プリニウス『博物誌』36.83は灯火の危険を記す。12世紀のバラウィーの計測値は Behrens-Abouseif 2006 が中世史料として整理する。',
      sources: [SRC.josephus, SRC.pliny, SRC.balawi],
      questions: [
        {q: 'ヨセフスは、ファロスの火が何スタディオン離れた船から見えると書いたか？', choices: ['30スタディオン', '300スタディオン', '3000スタディオン'], answer: 1, hint: '約55 kmにあたる数です。', explanation: 'ヨセフス4.10.5は300スタディオンとし、夜の入港の難しさから船が遠くで錨を下ろせるようにする、と述べる。', label: 'ヨセフス『ユダヤ戦記』4.10.5', speech: 'まず、火が届く距離から。', src: 0},
        {q: 'プリニウスが、絶えず燃える灯火の危険として挙げたことは？', choices: ['星と見誤られること', '港の水を温めること', '船の帆を焦がすこと'], answer: 0, hint: '遠くから見た火の姿です。', explanation: 'プリニウス36.83は、火が絶えず燃えると遠くから星と見誤られる危険がある、と書く。', label: 'プリニウス『博物誌』36.83', speech: '次は、灯火の危うさについて。', src: 1},
        {q: '12世紀にバラウィーが測った方形の基部の一辺は、約何メートルか？', choices: ['約8.7 m', '約300 m', '約30 m'], answer: 2, hint: '45バーウです。', explanation: 'バラウィーは基部を一辺45バーウ（約30 m）と測った。8.7 mは円筒層の直径、300 mは「接続する斜路」の長さにあたる。', label: 'Behrens-Abouseif 2006（バラウィーの計測）', speech: '最後に、数字を取り違えないで。', src: 2}],
      scene: {opening: '窓の光の中で、女が帳面を閉じた。\n\n「イシドラよ。夜番の記録をつけている。屋上へ行くなら、火と数字の話を少しだけ。」',
        choices: [{id: 'night', label: '夜番では何をしている？', reply: '火の様子と、沖に見えた灯りを書きとめるの。何を燃やしたかまで書いた古い記録は、見つかっていないけれど。', trust: 1},
          {id: 'numbers', label: '塔の寸法は確かなの？', reply: 'いちばん詳しい数字は、ずっと後の時代に測られたもの。地震のあとで直された塔を測っているから、昔の姿とは少し違うかもしれない。', trust: 2},
          {id: 'stars', label: '火が星に見えるって本当？', reply: 'プリニウスはそう心配していたわ。遠くの低い火は、海の上ではたしかに星と紛れるの。', trust: 1}],
        closing: '三つだけ。距離と、危険と、寸法。'}
    }, f2, [5, 2]);

    // 4. The terrace on top of the square stage, round the foot of the octagonal stage (open air).
    const terraceRows = [];
    for (let y = 0; y < GRID_H; y++) {
      let row = '';
      for (let x = 0; x < GRID_W; x++) {
        const dx = Math.abs(x - 7.5), dz = Math.abs(y - 5), a = 4.43 + .3;
        const inOct = dx <= a && dz <= a && (dx + dz) / Math.SQRT2 <= a;
        row += x === 0 || x === 15 ? 'R' : inOct ? 'C' : '.';
      }
      terraceRows.push(row);
    }
    terraceRows[2] = terraceRows[2].slice(0, 2) + '>' + terraceRows[2].slice(3); // stair head of the ramp below
    terraceRows[9] = terraceRows[9].slice(0, 7) + '^^' + terraceRows[9].slice(9); // door of the octagonal stage
    const terrace = interiorZone('pharos_terrace', 'ファロス大灯台 — 方形層の屋上', '地上約57 m、八角層の足もと', terraceRows,
      {arch3d: 'pharos-terrace', openAir: true, alwaysLit: false, siteNoDown: true, octDoorFace: 1, stairHead: [2, 2], siteRequires: 'npc_site_isidora', siteGateFrom: 'pharos_f2', badgeType: 'ファロス大灯台の屋上'});
    terrace.hint = '四隅にトリトン像。南面の扉から八角層の中を上ると灯室へ、北西の階段から下の階へ戻ります。';
    terrace.exits.up = {target: 'pharos_lantern', x: 8, y: 8};
    terrace.exits.right = {target: 'pharos_f2', x: 5, y: 1};
    lore(terrace, 'tritons', 2, 8, 'columnbase', '四隅のトリトン', 'アレクサンドリアの硬貨では、灯台に法螺貝を吹くトリトンが添えられる。近代の復元（ティールシュ 1909年など）はこれを方形層上端の四隅に置き、ゲームもそれに従った。像の素材と大きさは不明で、ここでは高さ約3 mの像として表した。', SRC.coin, '硬貨図像と近代の復元');
    lore(terrace, 'heptastadion', 13, 2, 'stoneblock', '七スタディオンの堤', 'ストラボン17.1.6によれば、本土と島の西部を結ぶ堤（ヘプタスタディオン）が、エウノストス港への二つの通り道だけを残して港を分けていた。屋上から眼下に見える堤・港・市街は位置関係を示す模式表現である。', SRC.strabo6, '前1世紀末の記述');
    lore(terrace, 'octagon', 13, 9, 'columnbase', '八角形の層', '方形層の上に、幅約16.4 m（24バーウ）、高さ約27.5 mの八角層が立つ。中世の記述と近代の復元に基づく寸法で、層の高さは計測値ではなく推定を含む。窓の配置は推定。', SRC.balawi, '中世の計測値と近代の復元');
    talker(terrace, 'lookout', '見張りの少年 ゾイロス', 'pattig', [13, 6], 'ここが方形の層のてっぺん。下を見ると、足がすくむでしょう？',
      [['何を見張っているの？', '沖の帆と、空の様子。風が変わったら、灯室に知らせるんだ。'],
       ['トリトンの像はなぜここに？', '海の神さまの家来なんだって。硬貨にも描かれているから、昔からここにあるはずさ。'],
       ['灯室へはどう行く？', '南の扉から八角形の層に入って、中の階段を上る。上には灯台長がいるよ。']]);

    // 5. The gallery on top of the octagonal stage, round the cylindrical lantern (open air).
    const galleryRows = [];
    for (let y = 0; y < GRID_H; y++) {
      let row = '';
      for (let x = 0; x < GRID_W; x++) {
        const dx = Math.abs(x - 7.5), dz = Math.abs(y - 5), a = 3.84;
        const inOct = dx <= a && dz <= a && (dx + dz) / Math.SQRT2 <= a, inCyl = Math.hypot(x - 7.5, y - 5) < 2.36;
        row += !inOct ? 'R' : inCyl ? 'C' : '.';
      }
      galleryRows.push(row);
    }
    galleryRows[9] = galleryRows[9].slice(0, 8) + '>' + galleryRows[9].slice(9); // stair head from inside the octagon, beside the ring
    const lantern = interiorZone('pharos_lantern', 'ファロス大灯台 — 灯室の回廊', '地上約85 m、円筒の灯室と頂の像', galleryRows,
      {arch3d: 'pharos-gallery', openAir: true, alwaysLit: true, siteNoDown: true, stairHead: [8, 9], badgeType: 'ファロス大灯台の頂'});
    lantern.hint = '中央の円筒が灯室。回廊の階段から屋上へ戻れます。灯台長の試問に答えると、塔の探索を完遂できます。';
    lantern.exits.right = {target: 'pharos_terrace', x: 8, y: 10};
    lore(lantern, 'statue', 4, 4, 'columnbase', '頂の立像', '硬貨では、灯台の頂に笏を持つ立像が表される。救済者ゼウス、ポセイドンなど、その同定には議論がある。ゲームでは特定の神と断定せず、笏を持つ青銅の立像として表した。', SRC.coin, '2世紀前半の硬貨図像');
    lore(lantern, 'fire', 4, 6, 'stoneblock', '火の守り方', 'プリニウスとヨセフスは夜の火を伝えるが、3世紀に何を燃料とし、どのように灯室まで運び、どう火を保ったかを具体的に記す同時代の史料は確認できない。灯室の炉と火はゲーム上の表現で、のちに語られた「鏡」の伝承も採っていない。', SRC.pliny, '1世紀の記述／燃料と方法は不詳');
    challenger({
      id: 'site_apollonios', name: '灯台長 アポロニオス', role: 'ファロスの灯火を預かる長（創作の人物）', city: 'alexandria', sprite: 'palmyra_noble', portrait: 'palmyra', rank: 'III', level: 24,
      label: '灯台の試問', accolade: 'ファロスの頂', type: '港湾の記録', playerType: '図像', theme: '硬貨・三層の塔・堤',
      intro: 'ここまで上ってきたのなら、塔の姿を言葉で描けるはずだ。',
      stance: '硬貨の図像、三層の構成、島と市街を結ぶ堤を、史料と後代の計測を区別して語る。',
      evidence: 'ハドリアヌス帝期の硬貨は頂の立像とトリトンを示す。三層の構成は中世の記述と近代の復元に、堤はストラボン『地理書』17.1.6による。',
      sources: [SRC.coin, SRC.summary, SRC.strabo6],
      questions: [
        {q: 'ハドリアヌス帝期のアレクサンドリア貨で、灯台の頂に表されるものは？', choices: ['大きな鏡', '笏を持つ立像', '翼のある勝利の女神'], answer: 1, hint: '頂の像が手に持つものに注目しましょう。', explanation: 'Harvard Art Museums 2002.282.8 の半ドラクマ貨（132/133年）では、頂に笏を持つ立像、灯室の両側にトリトンが表される。鏡の話は後代の伝承。', label: 'Harvard Art Museums 2002.282.8', speech: 'まず、硬貨が描く頂を。', src: 0},
        {q: '塔の三つの層の形を、下から順に並べると？', choices: ['方形・八角形・円筒形', '円筒形・八角形・方形', '方形・円筒形・ピラミッド形'], answer: 0, hint: 'ここまで上ってきた順番です。', explanation: '中世の記述と近代の復元は、方形の下層、八角形の中層、円筒形の上層からなる三層の塔とする。', label: '中世の記述と近代の復元', speech: '次に、上ってきた順に塔を描いてくれ。', src: 1},
        {q: 'ストラボンによれば、ファロス島と市街を結んだ堤の名は？', choices: ['カノポス街道', 'ヘプタピュロン', 'ヘプタスタディオン'], answer: 2, hint: '「七スタディオン」という意味です。', explanation: 'ストラボン17.1.6は、本土と島を結ぶ堤をヘプタスタディオンと呼び、港を二つに分けたと述べる。', label: 'ストラボン『地理書』17.1.6', speech: '最後に、眼下の堤の名を。', src: 2}],
      scene: {opening: '灯室の熱が、回廊の石まで伝わってくる。\n\n灯台長アポロニオスは火から目を離さずに言った。「ここが塔の頂だ。下に見えるものを、どれだけ正確に語れるかな。」',
        choices: [{id: 'fire', label: 'この火は何を燃やしている？', reply: '正直に言おう。昔の記録には、何を燃やしたか、どう運び上げたかがほとんど書かれていない。だから私も、知っていることと想像を分けて話すことにしている。', trust: 1},
          {id: 'statue', label: '頂の像は誰を表している？', reply: '硬貨には、笏を持つ立像として描かれる。ゼウスだという人もポセイドンだという人もいる。私は、決めつけずに見上げることにしている。', trust: 2},
          {id: 'view', label: 'ここからの眺めを教えて。', reply: '北は外海。南は大港と街。西に島の家並みと、本土へ延びる長い堤。百メートルの高さでも、街のすべては見渡せない。', trust: 1}],
        closing: '三つ問おう。硬貨の頂、塔の形、そして眼下の堤だ。'}
    }, lantern, [11, 5]);
  }

  // ------------------------------------------------------------ Giza
  function buildGiza() {
    const babylon = OVERWORLD_ZONES.babylon;
    // Khufu's south-east corner stands at (9.5, 2.5): tiles under the pyramid are solid ground.
    const rows = [];
    for (let y = 0; y < GRID_H; y++) { let r = ''; for (let x = 0; x < GRID_W; x++) r += x <= 9 && y <= 2 ? 'R' : '.'; rows.push(r); }
    rows[10] = rows[10].slice(0, 12) + 'vv' + rows[10].slice(14);
    const z = districtZone('giza_plateau', 'babylon', 'ギザ台地 — 大ピラミッドの南東隅', 'クフ王のピラミッドの化粧石の足もと', rows, {badgeType: 'ギザの王墓群', siteArtwork: 'wadi_hammamat'});
    z.hint = 'クフ王のピラミッド（底辺約230 m・原高約147 m）の南東隅に立っています。西南にカフラー王・メンカウラー王のピラミッド、東に王妃のピラミッド。南東の道からバビロンへ戻れます。';
    const entry = districtFindEntrance(babylon, 'lm_babylon_riverside');
    babylon.districtDoors = babylon.districtDoors || [];
    babylon.districtDoors.push({...entry, target: z.id, title: 'ギザ台地（大ピラミッド）', label: 'ギザ台地へ歩く'});
    z.exits.down = {target: babylon.id, x: entry.x, y: entry.y};
    record(z, 'casing', 10, 3, '平らに磨かれた化粧石', 'ヘロドトス『歴史』2.124は、ピラミッドの建設に20年、石を運ぶ道に10年を費やしたと聞き、石は磨かれて隙間なく合わされていると書く。3世紀には化粧石の大半がまだ残っていた。化粧石が大量に失われたのは中世以後である。', SRC.hdt124, '前5世紀の伝聞／化粧石の消失は中世以後', 'stoneblock');
    record(z, 'steps', 3, 3, '段から段へ持ち上げる', 'ヘロドトス2.125は、ピラミッドはまず段状に造られ、短い木材でできた仕掛けで石を段から段へ持ち上げ、最後に上から仕上げたと述べる。これは彼が聞いた説明で、近代の研究が示す斜路や作業法とは一致しない点がある。', SRC.hdt125, '前5世紀の伝聞', 'stoneblock');
    record(z, 'movable', 13, 5, '動かせる石と斜めの通路', 'ストラボン『地理書』17.1.33は、二つのピラミッドの高さを1スタディオンとし、その一方の側面の高いところに動かせる石があり、それを上げると墓室への斜めの通路がある、と記す。三番目のピラミッドは小さいが、基礎からほぼ中ほどまで黒い石で築かれている、とも書く。', SRC.strabo33, '前1世紀末の記述', 'pottery');
    record(z, 'lentils', 6, 6, 'レンズ豆の形の石片', 'ストラボン17.1.34は、ピラミッドの前にレンズ豆のような形と大きさの石片が散らばり、働き手の食べ物が石になったものだと言われる、と伝える。実際には石灰岩に含まれる貨幣石（ヌンムリテス）の化石と考えられる。', SRC.strabo33, '前1世紀末の記述', 'basket');
    record(z, 'size', 14, 8, '実寸で並ぶ三つのピラミッド', 'クフ王のピラミッドは底辺約230.3 m、原高約146.6 m。ここでは三大ピラミッド・王妃のピラミッド・大スフィンクスを、遺跡の測量座標に基づく相対位置と実寸で置いている。地表の起伏と周囲の墓の配置は簡略化した。', SRC.khufu, '古王国第4王朝（前26世紀）の建造物', 'stoneblock');
    talker(z, 'guide', '案内人 ハル', 'egyptian_priest', [12, 4], '近くで見ると、石の一つ一つが人の背より高いだろう。手を触れても、上には登らないように。',
      [['このピラミッドは誰の墓？', 'ギリシア人はケオプスと呼ぶ王だ。ヘロドトスという人も、ここで話を聞いて書き残したそうだ。'],
       ['表面はなぜこんなに滑らか？', '化粧石だ。白い石を磨いて、きっちり合わせてある。日が当たると、遠くからでも光って見える。'],
       ['向こうのピラミッドは？', '南西に二つ。真ん中が少し小さく見えるが、高い台地に建っているから、遠くからは同じくらいに見える。一番遠いのは、下の方を黒い石で覆ってある。']]);
    talker(z, 'visitor', 'ローマから来た旅人 ルキア', 'oasis_healer', [8, 8], '本で読んだより、ずっと大きい。影の中にいると、昼でも涼しいのね。',
      [['どうしてここへ？', 'ナイルを上る船旅の途中なの。メンフィスとピラミッドは、旅の人がみな見たがる場所よ。'],
       ['何か書き残す？', '石に名前を刻む人もいるけれど、私は手帳に書くだけにするわ。見たものを、帰ってから家族に話したいの。'],
       ['気をつけることは？', '砂と日差し。それから、案内人の話も本の話も、そのまま信じすぎないこと。']]);
    challenger({
      id: 'site_petesis', name: 'ギザの案内人 ペテシス', role: '王墓の案内人（創作の人物）', city: z.cityNodeId, sprite: 'egyptian_priest', portrait: 'priest', rank: 'I', level: 18,
      label: '王墓の試問', accolade: 'ピラミッドの読み手', type: '王墓の伝承', playerType: '図像', theme: 'ヘロドトスとストラボンのピラミッド',
      intro: 'ギリシア人の本に書かれたピラミッドと、目の前のピラミッド。違いがわかるかな。',
      stance: 'ヘロドトスとストラボンの記述を、伝聞と観察に分けて読む。',
      evidence: 'ヘロドトス『歴史』2.124–125は建設の伝聞を、ストラボン『地理書』17.1.33–34はローマ期初めの観察と伝聞を記す。',
      sources: [SRC.hdt124, SRC.strabo33],
      questions: [
        {q: 'ヘロドトスによれば、石を引く道（堤道）を造るのに何年かかったと語られたか？', choices: ['1年', '10年', '100年'], answer: 1, hint: 'ピラミッド本体は20年と語られました。', explanation: 'ヘロドトス2.124は、道の建設に10年、ピラミッドに20年を費やしたと聞いたと書く。', label: 'ヘロドトス『歴史』2.124', speech: 'まず、ヘロドトスが聞いた年数を。', src: 0},
        {q: 'ストラボンが、ピラミッドの側面の高いところにあると記したものは？', choices: ['動かせる石と、その奥の斜めの通路', '青銅の扉と鐘', '夜に火を焚く灯室'], answer: 0, hint: '墓室へ通じる入口です。', explanation: 'ストラボン17.1.33は、側面の高いところに動かせる石があり、上げると墓室への斜めの通路があると記す。', label: 'ストラボン『地理書』17.1.33', speech: '次に、ストラボンが見た入口を。', src: 1},
        {q: 'ストラボンが三番目のピラミッドについて述べた特徴は？', choices: ['全体が金で覆われている', '十段の段がある', '基礎からほぼ中ほどまで黒い石で築かれている'], answer: 2, hint: '遠くから見える色の違いです。', explanation: 'ストラボン17.1.33は、三番目のピラミッドは小さいが、基礎からほぼ中ほどまで黒い石で造られ費用がかかったと書く。', label: 'ストラボン『地理書』17.1.33', speech: '最後に、いちばん遠いピラミッドを。', src: 1}],
      scene: {opening: '化粧石の影の中で、案内人が杖を立てた。\n\n「ペテシスだ。ギリシアの旅人の本を読んだ客には、まず三つ尋ねることにしている。」',
        choices: [{id: 'books', label: '本の話は信じていい？', reply: 'ヘロドトスは聞いた話を書き、ストラボンは自分の目で見たものも書いた。どちらも大切だが、同じ重さで扱ってはいけない。', trust: 2},
          {id: 'stone', label: 'この石はどこから？', reply: '台地の石もあれば、川向こうから運んだ白い石もある。ヘロドトスは東の山から石を引いたと聞いている。', trust: 1},
          {id: 'climb', label: '上に登れる？', reply: 'やめておけ。化粧石は滑らかで、足をかけるところがない。見上げるだけで十分だ。', trust: 1}],
        closing: '三つ問おう。年数と、入口と、遠くの黒い石だ。'}
    }, z, [12, 7]);
    // A separate terrace keeps the Sphinx north of Khafre's causeway and
    // southeast of Khufu, without relocating the existing pyramid visit.
    const sphinxGrid=[
      'RRRRRRRRRRRRRRRR','RRRRRRRRRRRRR...', '................',
      '..RRRRRRRRRR....','..RRRRRRRRRRR...', '..RRRRRRRRRR....',
      '................','................', '..::::::::::::..',
      '................','..............vv'
    ];
    const sphinx = districtZone('giza_sphinx','babylon','ギザ — 大スフィンクスの岩窟','東を向く王の顔と、岩盤から彫り残された獅子の体',sphinxGrid,{
      theme:'egypt',monumentSite:false,camYaw:-.70,camDist:13.9,camPitch:.41,
      archaeologyCaption:'ギザ台地東縁 · 発掘図と彫刻模型に基づく縮尺復元',
      siteEvidence:'岩窟と参道の関係はギザ台地調査隊の図面を参照。像の形は1903年出品の青銅模型をもとに、3世紀の砂の高さと石の色を推定した。',
      localMap:{revision:1,northUp:true,note:'東が前足、西が後ろ足。南にカフラー王の参道、東に神殿の石壁がある。',limit:'距離と石段は探索用に短縮。',features:[]}
    });
    // Pairs are explicit so map corrections for the older Babylon ferry keep their own entry.
    z.districtDoors=z.districtDoors||[];
    z.districtDoors.push({x:14,y:5,target:sphinx.id,title:'大スフィンクスの岩窟',label:'南東の岩窟へ下りる',spawn:{x:12,y:7}});
    sphinx.exits.down={target:z.id,x:14,y:6,guideLabel:'クフ王の大ピラミッドへ戻る'};
    sphinx.hint='南側の参道を東に歩くと王の横顔と前足が見える。南東の出口で大ピラミッドへ戻れます。';
    z.hint+='　南東の岩窟に下りると、大スフィンクスの南側を歩けます。';
    record(sphinx,'lion',10,6,'岩盤から彫り出した獅子','働き手は像の周囲を掘り下げ、中央に残った石灰岩から獅子の体と王の顔を彫り出した。胴に走るほぼ水平な帯は、硬さの違う石灰岩の層に対応する。',{title:'AERA ギザ台地調査隊「スフィンクスの地質」',url:'https://aeraweb.org/geology-of-the-sphinx/'},'古王国の像・地質調査','stoneblock');
    record(sphinx,'stela',13,4,'東を向く前足と夢の碑','王の顔が向く東側に長い前足が並ぶ。その間に後世の王トトメス四世が立てた「夢の碑」がある。岩盤の体と、修理で加えられた石積みとの境を見てみよう。',{title:'AERA ギザ台地調査隊「スフィンクスの実測」',url:'https://aeraweb.org/mapping-the-sphinx/'},'新王国時代の碑・後代の修理','stele');
    record(sphinx,'quarry',4,7,'岩窟の南を通る参道','スフィンクスを囲む岩窟の南縁に沿って、カフラー王の河岸神殿と上方の葬祭殿を結ぶ参道が走る。東のスフィンクス神殿の壁には、岩窟から切り出された石と層がつながる大きな石材がある。',{title:'AERA ギザ台地調査隊「カフラー王の建築群」',url:'https://aeraweb.org/khafres-monuments/'},'古王国の神殿配置','stoneblock');
  }

  // ------------------------------------------------------------ Saqqara
  function buildSaqqara() {
    const memphis = OVERWORLD_ZONES.memphis;
    const rows = ['RRRRRRRRRRRRRRRR', '................', '................', '................', '................', '................', '................', '................', '................', '................', '.......vv.......'];
    const z = districtZone('saqqara_court', 'memphis', 'サッカラ — 階段ピラミッドの南の大中庭', 'ジェセル王の六段の王墓を見上げる', rows, {badgeType: 'サッカラの王墓', siteArtwork: 'wadi_hammamat'});
    z.hint = 'ジェセル王の階段ピラミッド（121×109 m、高さ約62.5 m）の南面に立っています。南の道からメンフィスへ戻れます。';
    const entry = districtFindEntrance(memphis, 'lm_mem_saqqara');
    memphis.districtDoors = memphis.districtDoors || [];
    memphis.districtDoors.push({...entry, target: z.id, title: 'サッカラの階段ピラミッド', label: 'サッカラへ歩く'});
    z.exits.down = {target: memphis.id, x: entry.x, y: entry.y};
    record(z, 'steps', 3, 2, '六段の王墓', '階段ピラミッドは六つのマスタバを積み重ねたような段状の王墓で、建築家イムヘテプがこの革新に関わった可能性がある、とエジプト観光・考古省は説明する。底辺約121×109 m、高さ約62.5 m。表面の化粧石は失われ、段の縁は風化している。', SRC.djoser, '古王国第3王朝（前27世紀）の建造物', 'stoneblock');
    record(z, 'tosorthros', 12, 2, 'トソルトロスとアスクレピオス', 'マネトーの断片11–12（アフリカヌス・エウセビオスによる引用）は、第3王朝の王トソルトロスがその医術のためにエジプト人からアスクレピオスと呼ばれ、切石で建物を造り、文字にも心を配ったと伝える。この王をジェセルにあてる見方が一般的だが、断片の伝承と後代の神格化されたイムヘテプ像は区別して読む。', SRC.manetho, '前3世紀の歴史書の断片（後代の引用）', 'pottery', 'papyrus_records');
    record(z, 'sand', 9, 6, '砂に埋もれるスフィンクス', 'ストラボン17.1.32は、メンフィスのサラピス神殿（サラペイオン）が風で砂丘が積もるほど砂の多い場所にあり、スフィンクスの中には頭まで砂に埋もれたものがあったと書く。サラペイオンはこの大中庭の北西にあたる。', SRC.strabo33, '前1世紀末の記述', 'basket');
    record(z, 'size', 14, 8, '実寸の階段ピラミッド', 'ここでは階段ピラミッドを実寸で、周壁と周囲のピラミッド（ウナス王・ウセルカフ王・テティ王）を遺跡の相対位置で置いた。周壁は3世紀には大きく崩れており、崩れた土手と残る壁面として表している。', SRC.djoserSize, '測量値に基づく配置', 'stoneblock');
    talker(z, 'pilgrim', '巡礼の女 タエシス', 'oasis_healer', [7, 5], '病が癒えたお礼に、北の聖域へお参りに来たの。この段の上には、昔の王さまが眠っているのですって。',
      [['どの聖域へ？', 'サラピスさまの神殿と、そのそばの聖域よ。砂が深いから、道しるべを見失わないようにしないと。'],
       ['この王墓を造ったのは？', '昔の賢い人が設計したと聞いたわ。名前は、本によって違う呼び方をされているみたい。'],
       ['帰り道は？', '南へ下りて畑を抜ければ、メンフィスの街よ。川の手前まで、砂地が続くわ。']]);
  }

  // ------------------------------------------------------------ shared sources for the new dungeons
  Object.assign(SRC, {
    kesra: {title: 'E. J. Keall, “Ayvān-e Kesrā”, Encyclopaedia Iranica III/2 (1987)', url: 'https://www.iranicaonline.org/articles/ayvan-e-kesra-palace-of-kosrow-at-ctesiphon'},
    kesraArchnet: {title: 'Archnet, Iwan Kisra（Ctesiphon）', url: 'https://archnet.org/sites/5282'},
    kurz: {title: 'O. Kurz, “The Date of the Ṭāq i Kisrā”, JRAS 73 (1941) 37–41', url: 'https://www.cambridge.org/core/journals/journal-of-the-royal-asiatic-society/article/date-of-the-taq-i-kisra/A2F4B72DCE124DF537A0A7B47024D582'},
    bel: {title: 'Wikipedia, Temple of Bel', url: 'https://en.wikipedia.org/wiki/Temple_of_Bel'},
    belSmart: {title: 'Smarthistory, Temple of Bel, Palmyra', url: 'https://smarthistory.org/temple-of-bel-palmyra'},
    belLibre: {title: 'Smarthistory（LibreTexts版）6.2 Temple of Bel, Palmyra', url: 'https://human.libretexts.org/Bookshelves/Art/Art_History_and_Theory/SmartHistory_of_Art_2e/02%3A_SmartHistory_of_Art_II-_Ancient_Mediterranean/06%3A_Palmyra/6.02%3A_Temple_of_Bel_Palmyra'},
    khnumBAS: {title: '“Destinations: The Enchanted Island”, Archaeology Odyssey 3.6 (2000)', url: 'https://library.biblicalarchaeology.org/department/destinations-the-enchanted-island/'},
    khnumPaths: {title: 'PAThs, Sacri lapides Aegypti: Elephantine', url: 'https://paths-erc.eu/sacri-lapides-aegypti/elephantine/'},
    nilometerRecords: {title: 'Elephantine（SMB/ERC）データベース：クヌム神殿の階段のナイル水位記録', url: 'https://elephantine.smb.museum/objects/object.php?o=307372'},
    strabo48: {title: 'ストラボン『地理書』17.1.48（Hamilton & Falconer訳）', url: 'https://textbase.scriptorium.ro/strabo/the_geography_of_strabo/book_xvii/chapter_i/48'},
    lyons: {title: 'H. G. Lyons, A Report on the Island and Temples of Philae (1896)', url: 'https://digi.ub.uni-heidelberg.de/diglit/lyons1896/0034'},
    strabo8: {title: 'ストラボン『地理書』17.1.8（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A1*.html'},
    vitruvius: {title: 'ウィトルウィウス『建築について』第7巻序 4–7（LacusCurtius）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/7*.html'},
    gellius: {title: 'アウルス・ゲッリウス『アッティカの夜』7.17（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Gellius/7*.html'},
    ammianus: {title: 'アンミアヌス・マルケリヌス『歴史』22.16.12–15（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Ammian/22*.html'}
  });
  const rowsOk = (rows) => { if (rows.length !== GRID_H || rows.some(r => r.length !== GRID_W)) throw Error('bad rows ' + rows.join('|')); return rows; };
  const door = (zone, x, y, target, title, label, spawn) => { zone.districtDoors = zone.districtDoors || []; zone.districtDoors.push({x, y, target, title, label, spawn}); };
  const enterFrom = (parentId, anchor, zone, title, label) => {
    const out = OVERWORLD_ZONES[parentId], entry = districtFindEntrance(out, anchor);
    out.districtDoors = out.districtDoors || [];
    out.districtDoors.push({...entry, target: zone.id, title, label});
    zone.exits.down = {target: out.id, x: entry.x, y: entry.y};
    return entry;
  };

  // ------------------------------------------------------------ Ctesiphon: the Ayvān-e Kesrā
  function buildDuraSynagogue() {
    const city=OVERWORLD_ZONES.dura;
    const plan={title:'Yale University Art Gallery, Synagogue',url:'https://duraeuropos.artgallery.yale.edu/Synagogue'};
    const report={title:'C. H. Kraeling, The Synagogue, Yale–French Excavations, Final Report VIII.1',url:'https://upload.wikimedia.org/wikipedia/commons/3/37/The_Excavations_at_Dura-Europos%2C_Conducted_by_Yale_University_and_the_French_Academy_of_Inscriptions_and_Letters_Final_Report%2C_v_8_pt_1_Synagogue.pdf#page=48'};
    const scope='前庭・集会室・西壁の位置関係は発掘平面図に基づきます。部屋の縮尺と屋根の高さは探索用の復元です。';
    const hall=interiorZone('dura_synagogue_hall','ドゥラのシナゴーグ','住宅の前庭から壁画のある集会室へ',[
      '################','#.....#####....#','#.....#....#...#','#..........#...#','#.....#....#...#','#.....#....#...#',
      '#.....#........#','#..............>','#.....#....#...#','#.....#####....#','################'
    ],{parentZone:'dura',parentCity:'dura',cityNodeId:'dura',theme:'levant',interiorKind:'synagogue',badgeType:'244／245年以後のシナゴーグ',siteArtwork:null,siteScope:scope,
      loreKind:'ドゥラのシナゴーグ',loreNext:'前庭を抜けて東の通りへ戻れます。',historyNote:scope,hint:'前庭を西へ抜けると集会室です。東の通りへ戻るには住宅を通り抜けます。',camYaw:-.80,camPitch:.53,camDist:10.8});
    const entrance={x:2,y:5};
    door(city,entrance.x,entrance.y,hall.id,hall.title,'シナゴーグの前庭へ',{x:14,y:7});
    city.districtDoors[city.districtDoors.length-1].fixedEntrance=true;
    hall.exits.right={target:'dura',x:entrance.x,y:entrance.y,guideLabel:'東の通りへ戻る'};
    lore(hall,'exodus',1,2,'wallpanel','西壁上段の「出エジプト」','エジプト脱出から海を渡るまでを一枚に収めた壁画です。杖を手にしたモーセが繰り返し描かれ、人物のそばにはアラム語の説明が添えられています。',report,'3世紀中葉');
    lore(hall,'shrine',1,5,'niche','西壁の律法壁龕','エルサレムの方角にあたる西壁の中央に、貝殻形の天蓋をいただく壁龕があります。縁には果実や幾何学模様、大理石をまねた彩色が残ります。',plan,'3世紀中葉');
    lore(hall,'court',9,2,'wallpanel','住宅から入る前庭','道路から住宅を通り抜け、前庭を経て集会室へ入る構成でした。アラム語の銘文は、建物の拡張と内装を244／245年に位置づけます。',plan,'244／245年の改装');
  }

  function buildCtesiphon() {
    const DATE = '建立年代は決着していない。パフラヴィー語の年代記はシャープール1世（241–272年）に帰し、ロイターらは様式からホスロー1世（531–579年）の6世紀とする。ゲームでは、アッダーの時代にこの姿で建っていたとは断定せずに表している。';
    const A = districtZone('ctesiphon_iwan', 'ctesiphon', 'ターク・イ・キスラー — 大アイヴァーンの口', '東に開く煉瓦の大ヴォールトの下へ', rowsOk([
      '::::::::::......', '::::::::::......', '::::::::::......', '::::::::::......', '::::::::::......', '<:::::::::......',
      '::::::::::......', '::::::::::......', '::::::::::......', '::::::::::......', '::::::::::..vv..']), {badgeType: '宮殿の遺構', siteArtwork: null});
    A.hint = '西へ進むとアイヴァーンの奥へ。南東の道からクテシフォンの街へ戻ります。ヴォールトの幅25.5 m・奥行43.5 m・高さ約37 mは実寸です。';
    enterFrom('ctesiphon', 'lm_ctes_iwan', A, 'ターク・イ・キスラー', 'ホスローの大アーチへ歩く');
    A.exits.left = {target: 'ctesiphon_iwan_depths', x: 14, y: 5};
    record(A, 'size', 6, 1, '奥行43.5 m、幅25.5 mのアイヴァーン', 'イラン百科事典（Keall）によれば、アイヴァーンは奥行43.50 m、幅25.50 mで、放物線形のヴォールトに覆われ、側壁の厚さは7 mから4 mへと細くなる。頂までの高さは約37 m。ゲームの建物はこの寸法で置いている。', SRC.kesra, '寸法は現存遺構の実測', 'stoneblock');
    record(A, 'facade', 12, 1, '六層の盲アーケード', 'ヴォールトの両側には、中心線から各約46 mの盲壁のファサードが広がり、コーニスまで35 mの高さがあった。正面は六層に分けられ、付け柱・エンタブラチュア・アーチ形の壁龕で飾られた。ファサードにはスタッコ、ガラスのモザイク片、色大理石の装飾もあったという。', SRC.kesra, '寸法は現存遺構と記録', 'stoneblock');
    record(A, 'date', 12, 8, '誰が建てたのか', DATE + ' 1964年のイタリア隊の試掘でも、6世紀の改修を示す明確な証拠は見つからなかった。', SRC.kesra, '3世紀説と6世紀説', 'pottery');
    record(A, 'flood', 6, 9, '1888年の洪水', '1888年の洪水で、立っていた遺構の三分の一が失われた。南翼は1972年に修復され、崩れた北翼の再建は1975年に始まった。ゲームの建物は、失われた北翼も含めて全体を表している。', SRC.kesra, '19–20世紀の記録', 'stoneblock');
    talker(A, 'guard', '宮殿の門衛 バフラーム', 'sasanian_scholar', [10, 5], 'ここから先は王の広間だ。見上げすぎて首を痛めるなよ。',
      [['この天井はどうやって造った？', '煉瓦を少しずつ傾けて積み、型枠なしで上へ迫り出していったと聞く。細かい手順は職人たちの秘密さ。'],
       ['奥には何がある？', '王が座られる場所だ。その奥の狭い扉から、小さな部屋がいくつも続いている。取次役の許しがなければ入れない。'],
       ['いつ建ったの？', '王の父の代とも、もっと後とも言う人がいる。わしには、煉瓦の古さまではわからん。']]);
    talker(A, 'mason', '煉瓦職人 マーフ', 'pattig', [4, 7], 'この煉瓦は川の泥を焼いたものだ。何十万枚も積み重ねてある。', [['ファサードの飾りは？', '六段に分けて、柱と壁龕を並べてある。漆喰で白く仕上げ、色の石も貼るのさ。'], ['ヴォールトは崩れない？', '形が放物線に近いから、重さがうまく足もとへ流れる。それでも地震と洪水は怖い。'], ['どこで働いている？', '川の向こうの新しい都でも窯を焚いている。宮殿の修理はいつでも続いているのさ。']]);

    const B = districtZone('ctesiphon_iwan_depths', 'ctesiphon', 'ターク・イ・キスラー — 大アイヴァーンの奥', '玉座の場所と、奥の狭い扉', rowsOk([
      'R:::::::::::::::', 'RF::::::::::::::', 'RF::::::::::::::', 'RF::::::::::::::', 'R:::::::::::::::', 'R::::::::::::::>',
      'R:::::::::::::::', 'RF::::::::::::::', 'RF::::::::::::::', 'RF::::::::::::::', 'R:::::::::::v:::']), {badgeType: '宮殿の遺構'});
    B.hint = '奥の壁の中央に、裏の部屋へ通じる狭い扉があります。東へ戻るとアイヴァーンの口へ。';
    B.exits.right = {target: 'ctesiphon_iwan', x: 1, y: 5};
    B.exits.down = A.exits.down;
    door(B, 1, 5, 'ctesiphon_rooms', '奥の狭い扉', '奥の部屋へ入る', {x: 8, y: 9});
    record(B, 'crown', 3, 1, '吊るされた王冠', '9世紀のタバリーは、ホスローの王冠が重すぎたため、アイヴァーンのヴォールトから吊るしていたと伝える（Archnetによる要約）。6世紀の王についての後代の伝承で、3世紀の宮廷の様子を示すものではない。', SRC.kesraArchnet, '9世紀の歴史書が伝える6世紀の伝承', 'stoneblock');
    record(B, 'rooms', 3, 9, '狭い扉の奥の小部屋', 'アイヴァーンの背後には、狭い扉でつながる部屋の一群があり、その寸法が比較的小さいことが目を引く、とイラン百科事典は記す。さらに奥には、のちの時代の約26 m×38 mの広間があった。ゲームの裏の部屋は、この記述にもとづく推定の平面。', SRC.kesra, '遺構の記録と推定', 'pottery');
    challenger({
      id: 'site_narseh', name: '謁見の取次役 ナルセフ', role: '宮廷の取次役（創作の人物）', sprite: 'sasanian_scholar', portrait: 'sasanian', rank: 'I', level: 17,
      label: '宮殿の試問', accolade: '大アイヴァーンの門', type: '宮廷の記録', playerType: '伝承', theme: 'ファサード・王冠・洪水',
      intro: '奥へ進みたいなら、この広間を見て覚えたことを言ってもらおう。',
      stance: '建物の寸法と飾り、後代の伝承、近代の損壊を区別して語る。',
      evidence: 'イラン百科事典の「Ayvān-e Kesrā」は寸法・ファサード・1888年の損壊を、Archnetはタバリーの伝える王冠の話を要約する。',
      sources: [SRC.kesra, SRC.kesraArchnet],
      questions: [
        {q: 'イラン百科事典によれば、ファサードの正面はいくつの層に分けられていたか？', choices: ['三層', '六層', '十層'], answer: 1, hint: '付け柱と壁龕の段を数えましょう。', explanation: 'ファサードは六層の煉瓦積みで、付け柱・エンタブラチュア・アーチ形の壁龕で分節されていた。', label: 'Keall, “Ayvān-e Kesrā”', speech: 'まず、正面の段の数を。', src: 0},
        {q: 'タバリーが伝える、ヴォールトから吊るされていたものは？', choices: ['王の重い冠', '大きな鏡', '戦勝の旗'], answer: 0, hint: '重すぎて頭に載せられなかったものです。', explanation: 'Archnetは、9世紀のタバリーが、ホスローの王冠は重すぎてアイヴァーンのヴォールトから吊るされていたと伝えると要約する。後代の伝承である。', label: 'Archnet, Iwan Kisra', speech: '次に、奥に吊るされていたという話を。', src: 1},
        {q: '1888年の洪水で失われたのは、立っていた遺構のどれくらいか？', choices: ['十分の一', '三分の一', 'すべて'], answer: 1, hint: '北翼が崩れた洪水です。', explanation: 'イラン百科事典は、1888年の洪水が立っていた遺構の三分の一を破壊したと記す。', label: 'Keall, “Ayvān-e Kesrā”', speech: '最後に、この建物が受けた傷を。', src: 0}],
      scene: {opening: '玉座の場所の手前で、杖を持つ男が道をふさいだ。\n\n「取次役のナルセフだ。奥の部屋へ通る者には、この広間のことを尋ねている。」',
        choices: [{id: 'throne', label: '王はここに座るの？', reply: 'そう言われている。だが、どの王がこの広間を建てたのかは、学者たちのあいだでも答えが割れている。', trust: 2},
          {id: 'light', label: '奥はなぜ暗いの？', reply: '東の口からしか光が入らないからだ。朝の光が奥まで届くように造ったのだろう。', trust: 1},
          {id: 'pass', label: '奥へ通してほしい。', reply: '三つ答えられたらな。見たものと、聞いた話と、後の時代のことを分けて言えるか。', trust: 1}],
        closing: '三つ問おう。'}
    }, B, [4, 5]);

    const C = interiorZone('ctesiphon_rooms', 'ターク・イ・キスラー — 奥の小部屋', '狭い扉の奥に続く、宮廷の部屋', rowsOk([
      '################',
      '#...#....#..T..#',
      '#.B.#....#.....#',
      '#...#....#.S...#',
      '##.###..###.####',
      '#......A.......#',
      '##.###..###.####',
      '#...#....#.....#',
      '#.T.#....#..B..#',
      '#...#........#.#',
      '########v#######']), {parentZone: 'ctesiphon_iwan_depths', parentCity: 'ctesiphon', cityNodeId: 'ctesiphon', theme: 'mesopotamia', interiorKind: 'palace', badgeType: '宮殿の奥', arch3d: 'hall', archStyle: 'sasanian',
        siteEntrance: true, siteRequires: 'npc_site_narseh', siteGateFrom: 'ctesiphon_iwan_depths', loreKind: '宮殿の記録', siteArtwork: null});
    C.hint = '小さな部屋が廊下でつながっています。最奥の書記長が宮殿の試問を待っています。南の扉からアイヴァーンへ戻れます。';
    lore(C, 'date', 6, 1, 'stoneblock', '二つの年代説', DATE + ' 中世の文献では、シャープール1世・シャープール2世・ホスロー1世・ホスロー2世の四人の王が建てた人物として挙げられた（Kurz 1941）。', SRC.kurz, '20世紀の研究');
    lore(C, 'decoration', 13, 7, 'columnbase', 'スタッコと色大理石', 'ファサードの装飾には、スタッコ、ガラスのモザイク片、色大理石が用いられ、大理石板の一部はアンティオキアと結びつけられている。室内の色と飾りは、ゲームでは推定で表した。', SRC.kesra, '遺構の記録');
    for (const [x, y] of [[2, 5], [13, 5], [6, 8], [11, 1]]) prop(C, x, y, 'lamp', '灯明');
    prop(C, 3, 1, 'jars', '保管の壺'); prop(C, 14, 9, 'crate', '木箱');
    challenger({
      id: 'site_dadhormizd', name: '宮廷書記長 ダード・ホルミズド', role: '宮廷の記録を預かる長（創作の人物）', sprite: 'sasanian_scholar', portrait: 'sasanian', rank: 'II', level: 22,
      label: '宮殿の試問', accolade: '王の広間の読み手', type: '宮廷の記録', playerType: '伝承', theme: '寸法・年代記・試掘',
      intro: 'この宮殿について、確かなことと決まっていないことを言い分けられるか。',
      stance: 'アイヴァーンの実測、年代記の帰属、考古学調査の結果を区別して論じる。',
      evidence: 'イラン百科事典（Keall）は、寸法、年代記と研究者の年代説、1964年の試掘結果をまとめる。',
      sources: [SRC.kesra, SRC.kurz],
      questions: [
        {q: 'アイヴァーンの奥行と幅は？', choices: ['奥行43.5 m・幅25.5 m', '奥行25.5 m・幅43.5 m', '奥行92 m・幅35 m'], answer: 0, hint: '奥行のほうが長い広間です。', explanation: 'イラン百科事典は、アイヴァーンを奥行43.50 m、幅25.50 mとする。92 mはファサードの全長、35 mはコーニスまでの高さに近い。', label: 'Keall, “Ayvān-e Kesrā”', speech: 'まず、広間の大きさを。', src: 0},
        {q: 'パフラヴィー語の年代記『フワダーイ・ナーマグ』は、この建物を誰に帰すか？', choices: ['ホスロー1世', 'ホスロー2世', 'シャープール1世'], answer: 2, hint: 'マニが仕えた時代の王です。', explanation: 'イラン百科事典によれば、年代記はシャープール1世（241–272年）に帰し、ヘルツフェルトもこの年代を支持した。ロイターは様式からホスロー1世とする。', label: 'Keall, “Ayvān-e Kesrā”', speech: '次に、年代記が伝える王の名を。', src: 0},
        {q: '1964年のイタリア隊の試掘は、年代の問題に何をもたらしたか？', choices: ['3世紀の建築碑文が見つかった', '6世紀の改修を示す明確な証拠は見つからず、問題は未解決のまま', '建物が7世紀に建てられたと確定した'], answer: 1, hint: '「決着していない」という結論です。', explanation: '試掘で年代を決められる資料は上層の初期イスラーム期の釉薬陶器だけで、6世紀の改修の明確な証拠は見つからなかった。年代は未解決である。', label: 'Keall, “Ayvān-e Kesrā”', speech: '最後に、発掘が言えることと言えないことを。', src: 0}],
      scene: {opening: '狭い部屋の奥で、書記長が粘土の封泥を並べていた。\n\n「ダード・ホルミズドだ。この宮殿については、誰もが自分の聞いた王の名を言う。君はどう確かめる？」',
        choices: [{id: 'king', label: 'どの王が建てたの？', reply: '年代記はシャープール王の名を挙げる。だが後の時代の学者は、正面の飾りの様式から、もっと後の王だと考える。決めるには、まだ証拠が足りない。', trust: 2},
          {id: 'mani', label: '王の宮廷には、異国の教師も来る？', reply: '王は多くの教師に耳を傾ける。だが、ここで交わされた言葉を書き残すのは私の仕事ではない。記録は記録として読んでくれ。', trust: 1},
          {id: 'rooms', label: 'なぜ部屋は小さいの？', reply: '大広間が王の顔なら、ここは仕える者の場所だ。小さい部屋のほうが、書類も人も守りやすい。', trust: 1}],
        closing: '三つ問おう。寸法、年代記、そして発掘だ。'}
    }, C, [12, 8]);
  }

  // ------------------------------------------------------------ Palmyra: the Temple of Bel
  function buildPalmyra() {
    const A = districtZone('palmyra_bel_court', 'palmyra', 'ベール神殿 — 神域の中庭', '基壇の上の神殿と、西側の大きな入口', rowsOk([
      '.........RRRRRRR', '.........RRRRRRR', '....F....RRRRRRR', '.........RRRRRRR', '.........RRRRRRR', '.........RRRRRRR',
      '.........RRRRRRR', '.........RRRRRRR', '...FF....RRRRRRR', '.........RRRRRRR', '.vv......RRRRRRR']), {badgeType: '神殿の遺構', siteArtwork: 'palmyra_bel'});
    A.hint = '基壇の西面の階段から、身廊（ケラ）の中へ入れます。列柱は8×15本・高さ15.81 m、基壇の上の範囲は55×30 mの実寸です。';
    enterFrom('palmyra', 'lm_pal_bel', A, 'ベール神殿', 'ベール神殿の神域へ歩く');
    door(A, 8, 5, 'palmyra_bel_cella_s', 'ケラの大扉', '神殿の中へ入る', {x: 5, y: 4});
    record(A, 'dedication', 5, 1, '紀元32年の奉献', 'ベール神殿は紀元32年に奉献された。奉献の碑文は「神々ベール、ヤルヒボール、アグリボールの神殿」と記すとされる。神域の壁と門は1世紀末から2世紀前半に造られた。', SRC.bel, '1–2世紀の建造', 'stoneblock');
    record(A, 'columns', 8, 1, '8×15本の列柱', 'ステュロバテの上の範囲は55×30 m。周りを8×15本、高さ15.81 mの溝付きコリント式円柱が囲み、ケラ（身廊）は39.45×13.86 m、高さ14 m以上だった。入口は長辺の西側にあり、南へ寄った位置に斜路と階段がつく。', SRC.belSmart, '建築の計測値', 'stoneblock');
    record(A, 'court', 2, 4, '中庭の祭壇と水盤', '一辺約205 mの壁に囲まれた中庭には、水盤、祭壇、会食の広間、壁龕のある建物の跡があり、北西の隅には犠牲獣を神域へ導く斜路があった。ゲームでの祭壇と水盤の位置は概略。', SRC.bel, '遺構の記録', 'pottery');
    record(A, 'destruction', 4, 9, '2015年の破壊', '神殿はのちに教会、1132年にはモスクに改められ、20世紀前半まで中庭は村の城塞として使われた。2015年8月、本殿は爆破され、国連は衛星画像で破壊を確認した。ゲームの姿は、3世紀に機能していた神殿の復元である。', SRC.bel, '後代の利用と破壊', 'stoneblock');
    talker(A, 'boy', '犠牲の羊を引く少年 ザブディ', 'pattig', [6, 3], '北西の斜路から羊を連れてきたんだ。祭壇はこっち。', [['今日は祭り？', '宴会の日なんだ。祭司さまたちが、テッセラ（入場の札）を配っている。'], ['神殿の入口はどこ？', '西の大きな階段の上さ。扉は横の長い壁にあって、真ん中から南へずれているんだ。'], ['中には何がある？', '北と南に、神さまの小さなお堂がある。北のお堂の天井には星が彫ってあるって。']]);
    talker(A, 'host', '宴会の世話役 バトザッバイ', 'oasis_healer', [3, 7], 'テッセラを持っている？ 宴の席は数が決まっているの。', [['テッセラって何？', '粘土の小さな札よ。神さまの姿や祭司の名が押してあって、宴に招かれた印になるの。'], ['宴はどこで？', '中庭の会食の広間。祭司の長が席を取り仕切るわ。'], ['屋上には上れる？', 'ケラの隅の階段から。ぎざぎざの胸壁が並んでいて、町と泉の緑が見渡せるわ。']]);

    const cella = (north) => rowsOk(north ? [
      'MMMM########MMMM', 'MMMM#BBNNBB#MMMM', 'MMMM#BBBBBB#MMMM', 'MMMM#^.....#MMMM', 'MMMM#......WMMMM', 'MMMM#......#MMMM',
      'MMMM#......#MMMM', 'MMMMW......#MMMM', 'MMMM#......#MMMM', 'MMMM#......#MMMM', 'MMMM#..v...#MMMM'] : [
      'MMMM#..^...#MMMM', 'MMMM#......#MMMM', 'MMMM#......WMMMM', 'MMMM#......#MMMM', 'MMMMv......#MMMM', 'MMMM#......#MMMM',
      'MMMM#......#MMMM', 'MMMMW......#MMMM', 'MMMM#BBNNBB#MMMM', 'MMMM#BBBBBB#MMMM', 'MMMM########MMMM']);
    const ext = {parentZone: 'palmyra_bel_court', parentCity: 'palmyra', cityNodeId: 'palmyra', theme: 'desert', interiorKind: 'temple', badgeType: 'ベール神殿の内部', arch3d: 'hall', archStyle: 'palmyra', loreKind: '神殿の記録', siteArtwork: 'palmyra_bel'};
    const B = interiorZone('palmyra_bel_cella_s', 'ベール神殿 — ケラ（身廊）の南', '高さ14 mの壁と南の至聖所', cella(false), {...ext, siteEntrance: true, exitLook: {v: 'door'}});
    B.hint = '西の扉から中庭へ戻れます。北へ進むと北の至聖所と、屋上への階段。番人の試問に答えると北へ通れます。';
    B.exits.up = {target: 'palmyra_bel_cella_n', x: 7, y: 9};
    lore(B, 'south', 5, 7, 'columnbase', '南の至聖所', 'ケラの中には北と南に二つの至聖所（アデュトン）があった。南の至聖所の天井は、東方的な植物文様で飾られていたという。至聖所の段と祠の形は、ゲームでは推定で表した。', SRC.belLibre, '建築の記録');
    lore(B, 'windows', 10, 1, 'stoneblock', '高い窓', 'ケラは、二つの長い壁の高いところに開けた二対の窓で照らされていた。ゲームの窓は、その位置を示すため低めに描いている。', SRC.bel, '建築の記録');
    for (const [x, y] of [[10, 6], [5, 2]]) prop(B, x, y, 'lamp', '灯明');
    challenger({
      id: 'site_yarhai', name: '神殿の書記 ヤルハイ', role: 'ベール神殿の書記（創作の人物）', sprite: 'palmyra_noble', portrait: 'palmyra', rank: 'I', level: 17,
      label: '神殿の試問', accolade: 'ケラの門', type: '神殿の記録', playerType: '図像', theme: '奉献・列柱・入口',
      intro: '北の至聖所へ行く前に、この神殿の形を言ってみてくれ。',
      stance: '奉献の年、列柱と身廊の寸法、入口の位置を、記録にもとづいて述べる。',
      evidence: 'ウィキペディア「Temple of Bel」と Smarthistory の記事は、奉献年、寸法、入口の位置をまとめる。',
      sources: [SRC.bel, SRC.belSmart],
      questions: [
        {q: 'ベール神殿が奉献されたのはいつか？', choices: ['紀元前331年', '紀元32年', '紀元272年'], answer: 1, hint: 'ティベリウス帝の時代です。', explanation: 'ベール神殿は紀元32年に奉献された。272年はアウレリアヌスがパルミラを攻めた年。', label: 'Wikipedia, Temple of Bel', speech: 'まず、奉献の年を。', src: 0},
        {q: '周りを囲む列柱の配置と高さは？', choices: ['8×15本・高さ15.81 m', '6×11本・高さ10 m', '10×20本・高さ25 m'], answer: 0, hint: '短辺8本です。', explanation: 'Smarthistory は、8×15本、高さ15.81 mの溝付きコリント式円柱とする。', label: 'Smarthistory, Temple of Bel', speech: '次に、外の柱を。', src: 1},
        {q: 'ケラ（身廊）の入口はどこにあったか？', choices: ['北の短辺の中央', '東の長辺の中央', '西の長辺で、南へ寄った位置'], answer: 2, hint: 'さっき通ってきた扉です。', explanation: '入口は長辺の西側にあり、斜路と階段がつき、扉は中心から南へずれていた。ギリシア・ローマ神殿の通常の配置と異なる点である。', label: 'Smarthistory, Temple of Bel', speech: '最後に、入ってきた扉の位置を。', src: 1}],
      scene: {opening: '高い壁のあいだで、書記が蝋板を閉じた。\n\n「ヤルハイだ。北の至聖所には、天の星が刻まれている。行く前に、この家の形を確かめよう。」',
        choices: [{id: 'gods', label: 'ここには誰が祀られている？', reply: 'ベールと、太陽のヤルヒボール、月のアグリボールだ。奉献の碑文にも三柱の名がある。', trust: 2},
          {id: 'door', label: 'なぜ扉が横にあるの？', reply: '外から見るとギリシアの神殿だが、中は私たちの祀り方に合わせてある。祠が両端にあるから、扉は長い壁につけたのだろう。', trust: 1},
          {id: 'pass', label: '北へ通してほしい。', reply: '三つ答えてくれたら。年と、柱と、扉の位置だ。', trust: 1}],
        closing: '三つ問おう。'}
    }, B, [8, 1]);

    const C = interiorZone('palmyra_bel_cella_n', 'ベール神殿 — ケラ（身廊）の北', '七つの星と十二宮を刻んだ天井の至聖所', cella(true), {...ext, siteRequires: 'npc_site_yarhai', siteGateFrom: 'palmyra_bel_cella_s'});
    C.hint = '北西の隅の階段から屋上へ出られます。南へ戻るとケラの南側。';
    C.exits.down = {target: 'palmyra_bel_cella_s', x: 7, y: 1};
    C.exits.up = {target: 'palmyra_bel_roof', x: 2, y: 2};
    lore(C, 'zodiac', 10, 3, 'columnbase', '七つの星と十二宮', '北の至聖所の天井には、古代に知られた七つの惑星を十二宮が囲む浮彫が刻まれていた。至聖所の周りには、駱駝の行列やヴェールの女性たちの浮彫もあった。', SRC.bel, '建築装飾の記録');
    lore(C, 'stairs', 10, 9, 'stoneblock', '隅の階段', '建物の三つの隅に階段室があり、屋上のテラスへ通じていた。ゲームでは北西の隅の階段から屋上へ出る。', SRC.bel, '建築の記録');
    prop(C, 6, 6, 'lamp', '灯明'); prop(C, 9, 8, 'lamp', '灯明');

    const R = [];
    for (let y = 0; y < GRID_H; y++) R.push('................');
    R[1] = '.>' + R[1].slice(2);
    const D = interiorZone('palmyra_bel_roof', 'ベール神殿 — 屋上のテラス', '階段状の胸壁が並ぶ平らな屋根', rowsOk(R), {...ext, theme: 'desert', arch3d: 'bel-roof', openAir: true, siteNoDown: true, roofCenterZ: 5 + (8 - 6.2) / 1.85, stairHeads: [[1, 1]], badgeType: 'ベール神殿の屋上'});
    D.hint = '屋根の縁に階段状の胸壁が並んでいます。北西の階段からケラへ戻れます。';
    D.exits.right = {target: 'palmyra_bel_cella_n', x: 6, y: 3};
    lore(D, 'merlons', 14, 2, 'stoneblock', '階段状の胸壁', '屋根は平らで、縁には階段状の胸壁（メルロン）が並んでいた。外見はギリシア・ローマ風の神殿に、近東の伝統的な要素が組み合わされている。', SRC.belLibre, '建築の記録');
    lore(D, 'view', 13, 9, 'columnbase', '神域と町', '神域は一辺約205 mの壁と柱廊に囲まれ、神殿は大列柱道路の東端に位置していた。屋上から見える町と泉の緑は、位置関係を示す模式表現である。', SRC.belSmart, '建築の記録');
    challenger({
      id: 'site_taimarsu', name: '饗宴の長 タイマルツ', role: 'ベールの祭司たちの饗宴を司る長（創作の人物）', sprite: 'palmyra_noble', portrait: 'palmyra', rank: 'II', level: 22,
      label: '神殿の試問', accolade: 'ベールの屋上', type: '神殿の記録', playerType: '図像', theme: '至聖所・階段・屋根',
      intro: '屋根まで上ってきたのなら、この神殿の中と上のことを語れるはずだ。',
      stance: 'ケラの二つの至聖所、階段室、屋根の胸壁を記録にもとづいて語り、のちの改変と区別する。',
      evidence: 'ウィキペディア「Temple of Bel」と Smarthistory は、至聖所の装飾、階段室、屋根の胸壁、のちの教会・モスクへの転用を記す。',
      sources: [SRC.bel, SRC.belLibre],
      questions: [
        {q: '北の至聖所の天井に刻まれていたものは？', choices: ['七つの惑星と十二宮', 'ナイルの洪水', '王の戦勝行列'], answer: 0, hint: 'さっき見上げた天の図です。', explanation: '北の至聖所の天井には、七つの惑星を十二宮が囲む浮彫があった。', label: 'Wikipedia, Temple of Bel', speech: 'まず、北の天井を。', src: 0},
        {q: '屋上へ通じる階段室は、建物のいくつの隅にあったか？', choices: ['一つ', '三つ', '八つ'], answer: 1, hint: '四つの隅のすべてではありません。', explanation: '建物の三つの隅に階段室があり、屋上のテラスへ通じていた。', label: 'Wikipedia, Temple of Bel', speech: '次に、ここへ上ってきた道を。', src: 0},
        {q: '屋根の縁に並んでいたものは？', choices: ['青銅の三脚', '階段状の胸壁（メルロン）', '木の柵'], answer: 1, hint: '足もとに並ぶぎざぎざの石です。', explanation: 'Smarthistory は、屋根に胸壁（メルロン）が並び、平らな屋根とともに近東の要素を示すと説明する。', label: 'Smarthistory, Temple of Bel', speech: '最後に、足もとの縁を。', src: 1}],
      scene: {opening: '胸壁のあいだから、町の屋根と泉の緑が見える。\n\n饗宴の長タイマルツは杯を置いた。「よく来た。宴の席は、神殿の形を知る者のために空けてある。」',
        choices: [{id: 'banquet', label: '饗宴の長とは？', reply: 'ベールの祭司たちの宴を取り仕切る役だ。テッセラを配り、席を決める。私の名は作り話だが、役目は確かに記録に残っている。', trust: 2},
          {id: 'roof', label: 'なぜ屋根に胸壁を？', reply: '神殿はギリシアの柱で囲まれているが、屋根の形は東の伝統に従っている。両方を持つのが、この町らしさだ。', trust: 1},
          {id: 'future', label: 'この神殿はずっと残る？', reply: '石は残るだろう。だが人は神殿を教会に、礼拝の場に、村に変えていく。形が残ることと、使われ方が同じことは別だ。', trust: 1}],
        closing: '三つ問おう。天井と、階段と、屋根だ。'}
    }, D, [9, 6]);
  }

  // ------------------------------------------------------------ Elephantine: the Temple of Khnum and the Nilometer
  function buildElephantine() {
    const A = districtZone('elephantine_khnum', 'elephantine', 'クヌム神殿 — 川岸のテラス', '花崗岩の門と、ナイルへ下る水位計', rowsOk([
      'RRRRR.........F~', 'RRRRR.........F~', 'RRRRR.........F~', 'RRRRR.........F~', 'RRRRR.........F~', 'RRRRR.........F~',
      'RRRRR.........F~', 'RRRRR.........F~', 'RRRRR.........F~', 'RRRRR..........~', 'RRRRR..vv......~']), {badgeType: '神殿の遺構', siteArtwork: 'elephantine_khnum'});
    A.hint = '西の花崗岩の門から神殿の中へ、南東の階段から水位計（ナイロメーター）へ下りられます。神殿と塔門の比例は概略です。';
    A.archaeologyCaption = '神殿の比例は概略の復元 · 位置関係は調査報告に基づく';
    A.siteEvidence = '記録の内容は示した史料の要約です。神殿・塔門・テラスの寸法と比例は概略の復元で、実測平面ではありません。人物・小物の配置は探索用の補完です。';
    A.localMap.limit = '神殿と塔門の比例、内部の平面、水位計の階段の折れ方は概略の再構成です。人物・会話・試問は学習用の再構成です。';
    enterFrom('elephantine', 'lm_ele_khnum', A, 'クヌム神殿', 'クヌム神殿のテラスへ歩く');
    door(A, 5, 4, 'khnum_temple', '花崗岩の門', '神殿の中へ入る', {x: 14, y: 5});
    door(A, 5, 5, 'khnum_temple', '花崗岩の門', '神殿の中へ入る', {x: 14, y: 5});
    door(A, 14, 9, 'khnum_nilometer', '水位計の入口', '水位計へ下りる', {x: 2, y: 2});
    record(A, 'portal', 7, 1, '花崗岩の門', '今日エレファンティネで最も目立つのは、紀元前350年頃にネクタネボ2世が建てたクヌム神殿の大門の、立ったまま残る二本の花崗岩の側柱である。ゲームでは、3世紀に門と塔門がそろって立っていた姿を推定で表した。', SRC.khnumBAS, '前4世紀の建造', 'stoneblock');
    record(A, 'terrace', 12, 1, '川岸の大テラス', 'ネクタネボ1世・2世が神殿の新しい神域を計画し、プトレマイオス朝が工事を続け、アウグストゥスの時代に川岸の大きなテラスで完成した。ローマ時代には神域が大きく広げられ、記念的な階段も造られた。', SRC.khnumPaths, '前4世紀〜ローマ時代', 'stoneblock');
    record(A, 'khnum', 9, 8, '牡羊の頭の神', '牡羊の頭をもつ急湍（カタラクト）の神クヌムはエジプト全土で崇拝され、第20王朝までにはエレファンティネのクヌム神殿が、サテト女神の神殿をしのぐ存在になっていた。', SRC.khnumBAS, '神殿の歴史', 'pottery');
    talker(A, 'boatman', '渡し守 パクミス', 'egyptian_priest', [10, 4], '向こう岸はシエネの町だ。川の水が上がり始めたら、真っ先に知らせが来る。', [['水位計はどこ？', 'テラスの南東から、川へ下りる階段がある。壁に目盛りが刻んであるのさ。'], ['神殿の門は誰が？', '昔のエジプト人の王が、硬い花崗岩で造らせた。ギリシア人の王もローマ人も、手を入れ続けてきた。'], ['川の神さまは？', 'クヌムさまだ。滝の下の洞穴から、水を送り出すと言われている。']]);

    const B = interiorZone('khnum_temple', 'クヌム神殿 — 列柱室と聖所', 'パピルス柱の並ぶ広間から、奥の祠へ', rowsOk([
      '################',
      '#..#...........#',
      '#..#.O.O.O.O.O.#',
      '#..##.##.......#',
      '#..............#',
      '#N.....A.......v',
      '#..............#',
      '#..##.##.......#',
      '#..#.O.O.O.O.O.#',
      '#..#...........#',
      '################']), {parentZone: 'elephantine_khnum', parentCity: 'elephantine', cityNodeId: 'elephantine', theme: 'egypt_delta', interiorKind: 'temple', badgeType: 'クヌム神殿の内部', arch3d: 'hall', archStyle: 'egypt', columnH: 3.2,
        siteEntrance: true, exitLook: {v: 'door'}, loreKind: '神殿の記録', siteArtwork: 'elephantine_khnum',
        siteScope: '列柱室・祠・水位計の平面と寸法は概略の再構成で、実測平面ではありません。人物・会話・試問は学習用の再構成です。'});
    B.hint = '奥（西）にクヌムの祠。東の門からテラスへ戻れます。水位計へ下りるには、神官の試問に答える必要があります。';
    lore(B, 'naos', 2, 2, 'stoneblock', '奥の祠', '神殿の奥には神像を納める祠（ナオス）が置かれた。この祠の形と、列柱室の柱の数・配置はゲームの推定で、ネクタネボ2世の神殿の実測平面ではない。', SRC.lyons, '平面は推定');
    lore(B, 'reused', 13, 9, 'columnbase', '基礎に眠る古い石', 'ネクタネボ2世の神殿の基礎からは、トトメス1世・2世やハトシェプスト女王の建物の石材が再利用された状態で見つかっている。神殿は古い神殿を建て替えながら続いてきた。', SRC.khnumPaths, '新王国時代の石材の再利用');
    for (const [x, y] of [[1, 4], [1, 6], [13, 4], [13, 6]]) prop(B, x, y, 'lamp', '灯明');
    challenger({
      id: 'site_petosiris', name: 'クヌムの神官 ペトシリス', role: 'クヌム神殿の神官（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'I', level: 17,
      label: '神殿の試問', accolade: 'クヌムの門', type: '神殿の記録', playerType: '伝承', theme: '神殿の建て替えと神',
      intro: '水位計へ下りる許しを出すのは、神殿の役目だ。',
      stance: '神殿の建設の歴史と、祀られる神の性格を記録にもとづいて述べる。',
      evidence: 'Archaeology Odyssey の記事と PAThs の解説は、ネクタネボ2世の門、プトレマイオス朝とアウグストゥスの工事、クヌムの性格をまとめる。',
      sources: [SRC.khnumBAS, SRC.khnumPaths],
      questions: [
        {q: '今も立つ二本の花崗岩の側柱は、どの王が建てた大門のものか？', choices: ['ラメセス2世', 'ネクタネボ2世', 'アレクサンドロス大王'], answer: 1, hint: 'アレクサンドロスより前の、最後のエジプト人の王です。', explanation: '紀元前350年頃、ネクタネボ2世が建てたクヌム神殿の大門の側柱が立ったまま残る。', label: 'Archaeology Odyssey 3.6 (2000)', speech: 'まず、門を建てた王を。', src: 0},
        {q: 'アウグストゥスの時代に完成した神殿の工事は？', choices: ['川岸の大きなテラス', '屋根の上の灯台', '地下の大図書館'], answer: 0, hint: 'さっき歩いてきた場所です。', explanation: 'プトレマイオス朝が続けた工事は、アウグストゥスの時代に川岸の大テラスで完成した。', label: 'PAThs, Elephantine', speech: '次に、この神殿の完成を。', src: 1},
        {q: 'クヌムはどんな姿の神として表されるか？', choices: ['鷹の頭', '牡羊の頭', '牝牛の角'], answer: 1, hint: '急湍の地方の神です。', explanation: 'クヌムは牡羊の頭をもつ急湍の神で、エジプト全土で崇拝された。', label: 'Archaeology Odyssey 3.6 (2000)', speech: '最後に、神の姿を。', src: 0}],
      scene: {opening: '柱のあいだで、香の煙がゆっくり流れている。\n\n「神官のペトシリスだ。水位計の目盛りは、神殿の記録でもある。下りる前に、この家のことを確かめよう。」',
        choices: [{id: 'water', label: 'なぜ神殿が水位を測るの？', reply: '川の水は神の恵みであり、畑の税の目安でもある。だから神殿と役人が、同じ目盛りを見つめるのだ。', trust: 2},
          {id: 'old', label: 'この神殿は古いの？', reply: '神殿そのものは何度も建て替えられた。基礎には、ずっと昔の王たちの石がそのまま使われている。', trust: 1},
          {id: 'pass', label: '水位計へ下りたい。', reply: '三つ答えたら、鍵を開けよう。門の王と、テラスと、神の姿だ。', trust: 1}],
        closing: '三つ問おう。'}
    }, B, [12, 5]);

    // the Nilometer: a stair cut into the river bank, turning twice down to the water
    const rows = rowsOk([
      '################',
      '#v.............#',
      '#..............#',
      '#############..#',
      '#############..#',
      '#############..#',
      '#############..#',
      '#~~............#',
      '#~~............#',
      '#~~#############',
      '################']);
    const heights = [], tops = [];
    for (let y = 0; y < GRID_H; y++) { heights.push(Array(GRID_W).fill(null)); tops.push(Array(GRID_W).fill(null)); }
    const STEP = .2;
    for (let x = 1; x <= 14; x++) { const v = x <= 2 ? 0 : -(x - 2) * STEP; heights[1][x] = v; heights[2][x] = v; }
    let h = heights[1][14];
    for (let y = 3; y <= 6; y++) { h -= STEP; heights[y][13] = h; heights[y][14] = h; }
    for (let x = 14; x >= 3; x--) { const v = h - (14 - x) * STEP; heights[7][x] = v; heights[8][x] = v; }
    const bottom = heights[7][3];
    for (const [x, y] of [[1, 7], [2, 7], [1, 8], [2, 8], [1, 9], [2, 9]]) heights[y][x] = bottom - .25;
    const GROUND = .25, floorH = (x, y) => (y >= 0 && y < GRID_H && x >= 0 && x < GRID_W && rows[y][x] !== '#') ? heights[y][x] : null;
    for (let y = 0; y < GRID_H; y++) for (let x = 0; x < GRID_W; x++) {
      if (rows[y][x] !== '#') continue;
      const river = x === 15 || y >= 9; // the river side keeps only a parapet so the stair can be seen
      if (!river) { tops[y][x] = GROUND; continue; }
      const nb = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const v = floorH(x + dx, y + dy); if (typeof v === 'number') nb.push(v); }
      tops[y][x] = nb.length ? Math.max(...nb) + 1.0 : null;
    }
    for (let x = 0; x < GRID_W; x++) if (tops[10][x] === null) tops[10][x] = tops[9][x] ?? GROUND;
    const N = interiorZone('khnum_nilometer', 'クヌム神殿の水位計', 'ナイルへ下る階段と、壁の目盛り', rows, {parentZone: 'elephantine_khnum', parentCity: 'elephantine', cityNodeId: 'elephantine', theme: 'egypt_delta', interiorKind: 'temple', badgeType: '水位計（ナイロメーター）', arch3d: 'hall', archStyle: 'nilometer',
      siteScope: '水位計の階段の折れ方と段数は概略の再構成です。壁の目盛りは、記録された仕組みを示すための表現です。人物・会話・試問は学習用の再構成です。',
      siteHeights: heights, wallTops: tops, camPitch: .95, camDist: 11, siteEntrance: true, exitLook: {v: 'door'}, siteRequires: 'npc_site_petosiris', siteGateFrom: 'elephantine_khnum', loreKind: '水位計の記録', siteArtwork: 'elephantine_khnum',
      archExtras: [
        {kind: 'marks', x: 1.5, z: 6.53, w: 1.5, d: .06, y0: bottom - .7, step: .18, n: Math.ceil((GROUND - bottom + .6) / .18)},
        {kind: 'box', x: 1.5, y: bottom - .75, z: 6.54, w: .05, h: GROUND - bottom + .8, d: .05, col: '#2d241c'},
        {kind: 'marks', x: 12.47, z: 5, w: .06, d: 1.4, y0: h - .1, step: .18, n: Math.ceil((GROUND - h) / .18)}]});
    N.hint = '階段は二度折れて川面まで下ります。壁の目盛りと刻まれた水位の記録を読みましょう。北西の階段からテラスへ戻れます。';
    lore(N, 'strabo', 14, 1, 'stoneblock', '井戸の目盛り', 'ストラボン『地理書』17.1.48は、エレファンティネの水位計を、川岸に密に組んだ石で造った井戸と述べ、川の最も高い増水・最も低い増水・中くらいの増水が刻まれていると書く。井戸の水は川と同時に上がり下がりし、目盛りを読んだ者はその結果を人々に知らせた。', SRC.strabo48, '前1世紀末の記述');
    lore(N, 'records', 13, 5, 'columnbase', '刻まれた水位の記録', 'クヌム神殿の水位計の階段には、ギリシア語と後期デモティックで、アウグストゥスからセプティミウス・セウェルスの治世までのナイルの水位の記録が刻まれている。デモティックの部分は未公刊。', SRC.nilometerRecords, 'ローマ時代（前1世紀末〜3世紀初め）');
    lore(N, 'tax', 9, 8, 'stoneblock', '水位と税', 'ストラボンによれば、水位計は税を定める役人にも役立った。増水が大きいほど、収入も大きく見込まれたからである。', SRC.strabo48, '前1世紀末の記述');
    for (const [x, y] of [[4, 2], [9, 1], [13, 3]]) prop(N, x, y, 'lamp', '壁の灯明');
    challenger({
      id: 'site_horsiesis', name: '水位の記録係 ホルシエシス', role: '水位計の目盛りを読む書記（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 21,
      label: '水位の試問', accolade: 'ナイルの目盛り', type: '水位の記録', playerType: '伝承', theme: '目盛り・記録・税',
      intro: '川面まで下りてきたか。この目盛りが何を語るか、言えるかな。',
      stance: 'ストラボンの記述と、階段に残る水位の記録を区別して読む。',
      evidence: 'ストラボン17.1.48は水位計の仕組みと役割を、エレファンティネのデータベースは階段のギリシア語・デモティックの水位記録を伝える。',
      sources: [SRC.strabo48, SRC.nilometerRecords],
      questions: [
        {q: 'ストラボンによれば、水位計に刻まれていたのはどの増水か？', choices: ['最も高い・最も低い・中くらいの増水', '毎日の潮の満ち引き', '月の満ち欠け'], answer: 0, hint: '三つの水準です。', explanation: 'ストラボン17.1.48は、最も高い・最も低い・中くらいの増水が刻まれていると書く。', label: 'ストラボン『地理書』17.1.48', speech: 'まず、目盛りの意味を。', src: 0},
        {q: '水位計の読みは、役人にとって何の目安になったか？', choices: ['軍の兵数', '税（収入）の見込み', '祭りの日取りだけ'], answer: 1, hint: '増水が大きいほど大きくなるもの。', explanation: 'ストラボンは、水位計が収入（税）を定める役人に役立ち、増水が大きいほど収入も大きく見込まれたと述べる。', label: 'ストラボン『地理書』17.1.48', speech: '次に、目盛りを見ていた人々を。', src: 0},
        {q: 'クヌム神殿の水位計の階段に刻まれた水位の記録は、どの言語・文字で書かれているか？', choices: ['ラテン語とヒエログリフ', 'ギリシア語と後期デモティック', 'アラム語とヘブライ文字'], answer: 1, hint: 'ローマ時代のエジプトの行政と神殿の文字です。', explanation: '記録はギリシア語と後期デモティックで、アウグストゥスからセプティミウス・セウェルスまでの水位を伝える。', label: 'エレファンティネ・データベース', speech: '最後に、壁の文字を。', src: 1}],
      scene: {opening: '水の匂いがする。階段のいちばん下で、書記が水面と壁の線を見比べていた。\n\n「ホルシエシスだ。この線の一本一本が、ある年の川の高さだ。」',
        choices: [{id: 'reading', label: 'どうやって読むの？', reply: '水が届いた段と、壁の刻みを照らし合わせる。数字はギリシア語で、神殿の書記はデモティックでも書く。', trust: 2},
          {id: 'emperor', label: '誰の時代の記録まである？', reply: '古くはアウグストゥスの時代から、セウェルス帝の時代まで刻まれている。その後の年の分は、別の帳面に書いている。', trust: 1},
          {id: 'flood', label: '今年の増水は？', reply: 'まだわからない。だから毎朝ここへ下りてくる。上がり始めたら、町と役所に知らせるのが私の仕事だ。', trust: 1}],
        closing: '三つ問おう。'}
    }, N, [4, 8]);
  }

  // ------------------------------------------------------------ Alexandria: the Museum and the Library
  function buildMouseion() {
    const SC = '図書館の建物は遺構が確認されておらず、平面・書架・部屋の構成はストラボンの記述と他所のローマ期図書館を参考にした推定です。';
    const cols = []; for (let x = 1; x <= 14; x += 2) cols.push([x, 2], [x, 8]);
    const A = districtZone('alexandria_mouseion', 'alexandria', 'ムーセイオン — 列柱の散歩道', '王宮地区の学者の館と、エクセドラの座席', rowsOk([
      'RRRRRR....RRRRRR', 'U:::::::::::::::', 'R:R:R:R:R:R:R:R:', 'U..G.T....T.G...', 'U.G..........G..', 'U..............U',
      'U.G..........G..', 'U..G.T....T.G...', 'R:R:R:R:R:R:R:R:', 'U::::::::::::::U', 'UUUUUUUvvUUUUUUU']), {badgeType: '学者の館', siteArtwork: 'alexandria_reading_house', arch3d: 'peripatos',
      archFeatures: {columns: cols, walls: [[-.5, -.55, 5.5, -.45, 3], [9.5, -.55, 15.5, -.45, 3]], roofs: [[-.5, .5, 15.5, 2.3], [-.5, 7.7, 15.5, 9.5]], exedra: {x: 7.5, z: 1.4, r: 1.6}}});
    // the colonnade stands on tiles drawn as paving
    A.grid = A.grid.map((r, y) => (y === 2 || y === 8) ? [...r].map((c, x) => x % 2 === 1 && x <= 13 ? 'R' : ':').join('') : r);
    A.hint = '北の中央にエクセドラ（半円の座席）。西の扉から会食の広間へ、そこから書庫の奥へと進みます。' + SC;
    A.archaeologyCaption = '遺構未確認の建物の推定復元 · 配置はストラボンの記述に基づく';
    A.siteEvidence = '記録の内容は示した史料の要約です。' + SC + ' 人物・小物の配置は探索用の補完です。';
    A.localMap.note = 'ムーセイオンの散歩道・エクセドラ・大きな館を、ストラボンの記述から推定して置いた探索図。';
    A.localMap.limit = SC + ' 人物・会話・試問は学習用の再構成です。';
    enterFrom('alexandria', 'lm_alex_museion', A, 'ムーセイオンと大図書館', 'ムーセイオンへ歩く');
    door(A, 1, 5, 'mouseion_oikos', '会食の広間', '大きな館に入る', {x: 14, y: 5});
    record(A, 'strabo', 6, 3, '王宮の一部としてのムーセイオン', 'ストラボン『地理書』17.1.8によれば、ムーセイオンも王宮の一部で、散歩道（ペリパトス）、座席のあるエクセドラ、そしてムーセイオンに属する学者たちの共同の食堂がある大きな館を備えていた。ここの列柱と座席の配置は、この記述にもとづく推定。', SRC.strabo8, '前1世紀末の記述', 'stoneblock');
    record(A, 'priest', 9, 3, '皇帝が任じる祭司', 'ストラボンは、学者たちの共同体が財産を共有し、ムーセイオンを統べる祭司を持つこと、その祭司はかつて王が、いまはカエサル（皇帝）が任じることを記す。', SRC.strabo8, '前1世紀末の記述', 'pottery');
    record(A, 'bruchion', 4, 6, '失われたブルケイオン', 'アンミアヌス・マルケリヌス22.16.15は、アウレリアヌス帝の時代、市民の争いが死者を出す戦いとなり、アレクサンドリアがブルケイオンと呼ばれる地区の大部分を失ったと記す。王宮地区にあったムーセイオンにも及んだと考えられる出来事で、アッダーの時代の直後にあたる（272年頃）。', SRC.ammianus, '4世紀後半の記述（3世紀後半の出来事）', 'stoneblock');
    talker(A, 'student', '学びに来た若者 テオン', 'greek_philosopher', [11, 5], 'ここでは食事も議論も一緒にするんだ。先生たちは歩きながら話すのが好きでね。', [['図書館はどこ？', '会食の広間のさらに奥さ。書架の回廊、写字の間と続いて、いちばん奥に祭司さまの部屋がある。'], ['本は何冊あるの？', '七十万巻だという人もいる。でも、数え方も時代もばらばらで、本当のところは誰にもわからない。'], ['誰でも読める？', '館の仲間と、紹介のある客なら。目録係に聞けば、どの棚に何があるか教えてくれるよ。']]);
    talker(A, 'gardener', '庭師 タイス', 'oasis_healer', [3, 9], '木陰がないと、先生たちは議論の途中で倒れてしまうわ。', [['ここは静か？', '昼間はね。夕方になると、エクセドラで朗読や講義が始まるの。'], ['どんな木を？', '日陰をつくる木と、香りのよい草。どこの庭も、だいたい同じよ。'], ['書物は湿気に弱い？', 'パピルスは水と虫が大敵。だから書庫は風を通して、灯明の火には気をつけているの。']]);

    const style = {parentZone: 'alexandria_mouseion', parentCity: 'alexandria', cityNodeId: 'alexandria', theme: 'alexandria', interiorKind: 'library', arch3d: 'hall', archStyle: 'mouseion', loreKind: '大図書館の記録', siteArtwork: 'alexandria_reading_house', badgeType: 'ムーセイオンと大図書館',
      siteScope: SC + ' 人物・会話・試問は学習用の再構成で、3世紀中葉の特定の出来事の再現ではありません。', loreNext: '書庫の奥へ進み、ほかの記録と照らし合わせましょう。', historyNote: SC};
    const B = interiorZone('mouseion_oikos', 'ムーセイオン — 会食の大広間', '学者たちが食卓を囲む大きな館', rowsOk([
      '#######^^#######',
      '#..............W',
      '#.TT..TT..TT...#',
      '#..............W',
      '#.TT..TT..TT...#',
      '#..............v',
      '#.TT..TT..TT...#',
      '#..............W',
      '#.TT..TT..TT...#',
      '#..............#',
      '################']), {...style, siteEntrance: true, exitLook: {v: 'door', '^': 'up'}});
    B.hint = '北の階段から書架の回廊へ。東の扉から列柱の散歩道へ戻れます。' + SC;
    B.exits.up = {target: 'mouseion_stacks', x: 7, y: 9};
    lore(B, 'mess', 14, 9, 'stoneblock', '共同の食堂', 'ストラボンは、ムーセイオンの大きな館に、そこに属する学者たちの共同の食堂があったと書く。食卓と長椅子の並びは推定。', SRC.strabo8, '前1世紀末の記述');
    for (const [x, y] of [[1, 1], [1, 9], [13, 3], [13, 7]]) prop(B, x, y, 'lamp', '灯明');
    challenger({
      id: 'site_kleon', name: '会食の世話役 クレオン', role: 'ムーセイオンの食堂の世話役（創作の人物）', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'I', level: 18,
      label: '図書館の試問', accolade: '館の食卓', type: '図書館の記録', playerType: '釈義', theme: 'ストラボンが見たムーセイオン',
      intro: '書庫へ上がる前に、この館がどんな所か言えるかな。',
      stance: 'ストラボンの記述にもとづいて、ムーセイオンの構成と運営を述べる。',
      evidence: 'ストラボン『地理書』17.1.8はムーセイオンの散歩道、エクセドラ、大きな館と共同の食堂、祭司について記す。',
      sources: [SRC.strabo8],
      questions: [
        {q: 'ストラボンによれば、ムーセイオンは何の一部だったか？', choices: ['王宮', '港の倉庫', 'セラペイオンの神域'], answer: 0, hint: '王たちの住まいの地区です。', explanation: 'ストラボン17.1.8は、ムーセイオンも王宮の一部だと記す。', label: 'ストラボン『地理書』17.1.8', speech: 'まず、この館の場所を。', src: 0},
        {q: '大きな館の中にあったものは？', choices: ['学者たちの共同の食堂', '船の修理場', '王の宝物庫'], answer: 0, hint: 'いま立っている広間です。', explanation: '大きな館には、ムーセイオンに属する学者たちの共同の食堂があった。', label: 'ストラボン『地理書』17.1.8', speech: '次に、この広間の役目を。', src: 0},
        {q: '外の列柱と座席は、ストラボンの言葉で何と呼ばれるか？', choices: ['アゴラと劇場', '散歩道（ペリパトス）と座席のあるエクセドラ', '体育場と浴場'], answer: 1, hint: '歩きながら議論する場所です。', explanation: 'ストラボンは、ムーセイオンが散歩道と座席のあるエクセドラを備えていたと書く。', label: 'ストラボン『地理書』17.1.8', speech: '最後に、外の庭を。', src: 0}],
      scene: {opening: '長い食卓のあいだで、世話役が皿を数えていた。\n\n「クレオンだ。この館では、学者たちが同じ卓で食べ、同じ庭で議論する。書庫へ行く前に、この家のことを聞こう。」',
        choices: [{id: 'who', label: '誰が食事を？', reply: '館に属する学者たちだ。給金と食事は、館の共同の財産からまかなわれる。', trust: 2},
          {id: 'books', label: '書庫は上に？', reply: '階段を上がると書架の回廊だ。目録係は気難しいが、棚のことなら何でも知っている。', trust: 1},
          {id: 'pass', label: '上へ行かせて。', reply: '三つ答えたらな。場所と、この広間と、外の庭だ。', trust: 1}],
        closing: '三つ問おう。'}
    }, B, [10, 1]);

    const C = interiorZone('mouseion_stacks', 'ムーセイオン — 書架の回廊', '巻物を納めた書架が並ぶ迷路', rowsOk([
      '################',
      '#^.S.S..S.S..S.#',
      '#..S.S..S.S..S.#',
      '#..............#',
      '#.SSS.SSSS.SSS.#',
      '#..............#',
      '#.SSS.SSSS.SSS.#',
      '#..............#',
      '#S.S..S..S.S..S#',
      '#S.S..S.vS.S..S#',
      '################']), {...style, siteRequires: 'npc_site_kleon', siteGateFrom: 'mouseion_oikos', exitLook: {v: 'down', '^': 'up'}});
    C.hint = '書架のあいだを抜けて北西の階段から写字の間へ。南の階段で会食の広間へ戻れます。' + SC;
    C.exits.down = {target: 'mouseion_oikos', x: 7, y: 1};
    C.exits.up = {target: 'mouseion_scriptorium', x: 2, y: 9};
    lore(C, 'count', 7, 2, 'stoneblock', '七十万巻', 'ゲッリウス『アッティカの夜』7.17.3は、プトレマイオス朝の王たちのもとでエジプトに七十万巻近い書物が集められ、あるいは書かれたが、アレクサンドリア戦争の際の市の略奪ですべて焼かれたと書く。数字は古代の伝聞で、同じ数を挙げるアンミアヌスについては、Loeb版の注が誇張を指摘している。', SRC.gellius, '2世紀の記述');
    lore(C, 'shelves', 12, 2, 'columnbase', '書架の形', '大図書館の書架の形を伝える遺物や記述は確認されていない。ここでは巻物（パピルスの巻子本）を区切りのある木の書架に横に寝かせて納める形を、他所のローマ期図書館を参考に推定した。', SRC.vitruvius, '推定の表現');
    for (const [x, y] of [[4, 3], [11, 3], [7, 5], [4, 7], [11, 7]]) prop(C, x, y, 'lamp', '書架の灯明');
    challenger({
      id: 'site_nikanor', name: '書架係 ニカノル', role: '書庫の棚を預かる係（創作の人物）', sprite: 'alchemist_zosimos', portrait: 'philosopher', rank: 'II', level: 20,
      label: '図書館の試問', accolade: '書架の回廊', type: '図書館の記録', playerType: '釈義', theme: '巻数と焼失の伝承',
      intro: '棚の数を数える前に、言葉の数を疑うことを覚えてもらおう。',
      stance: '蔵書数と焼失の伝承を、伝える著者と時代、注釈者の批判とともに扱う。',
      evidence: 'ゲッリウス7.17.3とアンミアヌス22.16.13は七十万巻と焼失を伝え、Loeb版の注はその誇張と二つの図書館の混同を指摘する。',
      sources: [SRC.gellius, SRC.ammianus],
      questions: [
        {q: 'ゲッリウスは、プトレマイオス朝のもとで集められた書物を何巻近くとするか？', choices: ['七千巻', '七万巻', '七十万巻'], answer: 2, hint: 'とても大きな数です。', explanation: 'ゲッリウス7.17.3は七十万巻近い書物が集められたと書く。', label: 'ゲッリウス『アッティカの夜』7.17.3', speech: 'まず、伝えられる数を。', src: 0},
        {q: 'ゲッリウスによれば、それらの書物はいつ焼かれたか？', choices: ['アレクサンドリア戦争の際', 'アレクサンドロス大王の東征の際', 'ハドリアヌス帝の巡幸の際'], answer: 0, hint: 'カエサルがこの町で戦った戦争です。', explanation: 'ゲッリウスは、アレクサンドリアとの最初の戦争で市が略奪された際にすべて焼かれたと書く。', label: 'ゲッリウス『アッティカの夜』7.17.3', speech: '次に、失われた時を。', src: 0},
        {q: 'アンミアヌスの同じ数字について、Loeb版の注は何と指摘するか？', choices: ['数字は正確に数えられたものだ', '二つの図書館を混同し、カエサルによる損害は大きく誇張されている', '書物はすべてローマへ運ばれた'], answer: 1, hint: '数字を疑う注です。', explanation: 'Loeb版の注は、アンミアヌスが二つの図書館を混同し、カエサルの時の損害は大きく誇張されていると指摘する。', label: 'アンミアヌス『歴史』22.16.13（Loeb注）', speech: '最後に、数字を疑う声を。', src: 1}],
      scene: {opening: '書架のあいだで、男が巻物の札を一つずつ読み上げていた。\n\n「書架係のニカノルだ。ここに何巻あるかと聞かれるが、答えるたびに数が変わる。」',
        choices: [{id: 'count', label: '本当は何巻あるの？', reply: '誰も正確には数えていないし、数え方も違う。巻物一本と著作一つは同じではないからな。', trust: 2},
          {id: 'fire', label: '昔、火事があったって？', reply: 'カエサルの戦争の時に焼けたと書く人がいる。どれだけ焼けたかは、書いた人によってずいぶん違う。', trust: 1},
          {id: 'pass', label: '上へ行かせて。', reply: '三つ答えたらな。数と、焼失と、数を疑う注だ。', trust: 1}],
        closing: '三つ問おう。'}
    }, C, [2, 3]);

    const D = interiorZone('mouseion_scriptorium', 'ムーセイオン — 写字と校訂の間', '巻物を写し、読み比べる机の列', rowsOk([
      '################',
      '#S.S.S.S.S.S.S.#',
      '#..............#',
      '#.T.T.T..T.T.T.#',
      '#..............#',
      '#.T.T.T..T.T.T.#',
      '#.............^#',
      '#S.T.T....T.T.S#',
      '#S............S#',
      '#Sv...........S#',
      '################']), {...style, siteRequires: 'npc_site_nikanor', siteGateFrom: 'mouseion_stacks', exitLook: {v: 'down', '^': 'up'}});
    D.hint = '東の階段から祭司の間へ。南西の階段で書架の回廊へ戻れます。' + SC;
    D.exits.down = {target: 'mouseion_stacks', x: 2, y: 1};
    D.exits.up = {target: 'mouseion_hall', x: 7, y: 9};
    lore(D, 'aristophanes', 7, 2, 'stoneblock', '棚の書物で見抜いた盗作', 'ウィトルウィウス『建築について』第7巻序は、プトレマイオスが図書館を築き、詩の競技を開いた話を伝える。日々図書館の書物を読み通していたアリストファネスが審査員に選ばれ、図書館の棚にある多くの書物を引いて、朗読された詩が他人の作の写しであることを示し、のちに図書館を任されたという。', SRC.vitruvius, '前1世紀末の逸話');
    lore(D, 'pergamum', 12, 8, 'columnbase', 'ペルガモンとアレクサンドリア', 'ウィトルウィウスは、ペルガモンのアッタロス朝の王たちが学問への愛から公共の図書館を設け、アレクサンドリアのプトレマイオスも図書館を築き、種のように増やし続けようとしたと書く。', SRC.vitruvius, '前1世紀末の記述');
    for (const [x, y] of [[8, 4], [8, 6], [1, 2], [14, 2]]) prop(D, x, y, 'lamp', '机の灯明');
    challenger({
      id: 'site_theodora', name: '写字生 テオドラ', role: '写本を写し比べる写字生（創作の人物）', sprite: 'oasis_healer', portrait: 'priest', rank: 'III', level: 22,
      label: '図書館の試問', accolade: '校訂の机', type: '図書館の記録', playerType: '釈義', theme: 'ウィトルウィウスの伝える図書館',
      intro: '写すことは、読み比べることから始まるの。',
      stance: 'ウィトルウィウスの逸話から、図書館と学者の働きを読み取る。',
      evidence: 'ウィトルウィウス『建築について』第7巻序4–7は、プトレマイオスの図書館、詩の競技、アリストファネスの審査を伝える。',
      sources: [SRC.vitruvius],
      questions: [
        {q: 'ウィトルウィウスによれば、アレクサンドリアより先に公共の図書館を設けたのは？', choices: ['ペルガモンのアッタロス朝の王たち', 'アテナイの評議会', 'カルタゴの商人たち'], answer: 0, hint: '小アジアの王国です。', explanation: 'ウィトルウィウスは、アッタロス朝の王たちがペルガモンに公共の図書館を設けたと書き、その後プトレマイオスの図書館に触れる。', label: 'ウィトルウィウス 第7巻序4', speech: 'まず、比べられた町を。', src: 0},
        {q: 'アリストファネスが審査員に選ばれた理由は？', choices: ['王の親族だったから', '毎日、図書館の書物を読み通していたから', '詩の競技で優勝したから'], answer: 1, hint: '図書館の人々が推した理由です。', explanation: '図書館の人々は、日々書物を読み通しているアリストファネスを推薦した。', label: 'ウィトルウィウス 第7巻序5', speech: '次に、選ばれた人を。', src: 0},
        {q: 'アリストファネスは、どうやって盗作を示したか？', choices: ['作者を問い詰めて自白させた', '棚の書物を引いて、朗読と比べた', '王の判断に任せた'], answer: 1, hint: '図書館がなければできない方法です。', explanation: '彼は図書館の棚にある多くの書物を引き、朗読と比べて、他人の作を写したことを認めさせた。', label: 'ウィトルウィウス 第7巻序7', speech: '最後に、その方法を。', src: 0}],
      scene: {opening: '机の列で、女がペンを止めて二本の巻物を見比べていた。\n\n「写字生のテオドラよ。同じ本でも、写すたびに少しずつ違ってしまう。だから比べるの。」',
        choices: [{id: 'copy', label: '何を写しているの？', reply: '詩の写本。古い写しと新しい写しで、行の数が違うの。どちらが正しいかは、ほかの写しも集めて決めるわ。', trust: 2},
          {id: 'judge', label: '昔の審査員の話を知ってる？', reply: 'アリストファネスね。棚の本を全部覚えているような人だったと、ウィトルウィウスが書いているわ。', trust: 1},
          {id: 'pass', label: '奥へ行かせて。', reply: '三つ答えて。比べることができる人なら、祭司さまも喜ぶわ。', trust: 1}],
        closing: '三つ問うわ。'}
    }, D, [13, 6]);

    const E = interiorZone('mouseion_hall', 'ムーセイオン — 祭司の間', '館を統べる祭司と、最後の試問', rowsOk([
      '################',
      '#S.S.S.AA.S.S.S#',
      '#..............#',
      '#O.O.O....O.O.O#',
      '#..............#',
      '#..B........B..#',
      '#..............#',
      '#O.O.O....O.O.O#',
      '#..............#',
      '#S.S.S.v..S.S.S#',
      '################']), {...style, siteRequires: 'npc_site_theodora', siteGateFrom: 'mouseion_scriptorium', exitLook: {v: 'down'}, columnH: 2.6});
    E.hint = '館の最奥。祭司の試問に答えると、ムーセイオンの探索を完遂できます。南の階段で写字の間へ戻れます。' + SC;
    E.exits.down = {target: 'mouseion_scriptorium', x: 14, y: 5};
    lore(E, 'serapeum', 2, 5, 'stoneblock', 'セラペイオンの神殿', 'アンミアヌス22.16.12は、アレクサンドリアの神殿のなかでもセラペイオンが列柱の広間と彫像で際立つと述べ、続けて図書館と焼失の伝承に触れる。図書館がどこにどのように置かれたかは、史料によって語り方が異なる。', SRC.ammianus, '4世紀後半の記述');
    lore(E, 'scope', 13, 5, 'columnbase', '見つかっていない図書館', '大図書館の建物は、まだ考古学的に確認されていない。この館の平面、書架、部屋の並びは、ストラボンの記述と他所の例から組み立てた推定である。人物と試問は創作で、問いは示した史料にもとづく。', SRC.strabo8, '推定の表現');
    for (const [x, y] of [[2, 2], [13, 2], [2, 8], [13, 8]]) prop(E, x, y, 'lamp', '高い燭台');
    challenger({
      id: 'site_ariston', name: 'ムーセイオンの祭司 アリストン', role: 'ムーセイオンを統べる祭司（創作の人物）', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'IV', level: 26,
      label: '図書館の試問', accolade: 'ムーセイオンの最奥', type: '図書館の記録', playerType: '釈義', theme: '祭司・セラペイオン・ブルケイオン',
      intro: 'ここまで来た者に、最後の問いを三つ。答えより、根拠を聞きたい。',
      stance: 'ムーセイオンの運営、セラペイオン、ブルケイオンの喪失を、ストラボンとアンミアヌスの記述にもとづいて論じる。',
      evidence: 'ストラボン17.1.8は祭司の任命を、アンミアヌス22.16.12–15はセラペイオンとブルケイオンの喪失を伝える。',
      sources: [SRC.strabo8, SRC.ammianus],
      questions: [
        {q: 'ストラボンによれば、ムーセイオンを統べる祭司は、いま誰が任じるか？', choices: ['学者たちの投票', 'アレクサンドリアの評議会', 'カエサル（皇帝）'], answer: 2, hint: 'かつては王が任じていました。', explanation: 'ストラボン17.1.8は、祭司はかつて王が、いまはカエサルが任じると記す。', label: 'ストラボン『地理書』17.1.8', speech: 'まず、私の役目を。', src: 0},
        {q: 'アンミアヌスが、アレクサンドリアの神殿のなかで際立つとしたものは？', choices: ['セラペイオン', 'カエサレウム', 'ポセイドン神殿'], answer: 0, hint: '列柱の広間と彫像で飾られた神殿です。', explanation: 'アンミアヌス22.16.12は、神殿のなかでもセラペイオンが際立つと述べる。', label: 'アンミアヌス『歴史』22.16.12', speech: '次に、町のもう一つの学びの場を。', src: 1},
        {q: 'アンミアヌスによれば、ブルケイオン地区の大部分が失われたのは、どの皇帝の時代か？', choices: ['ハドリアヌス', 'アウレリアヌス', 'コンスタンティヌス'], answer: 1, hint: 'パルミラのゼノビアと戦った皇帝です。', explanation: 'アンミアヌス22.16.15は、アウレリアヌス帝の時代、内争の末にアレクサンドリアがブルケイオン地区の大部分を失ったと記す。', label: 'アンミアヌス『歴史』22.16.15', speech: '最後に、この館の行く末を。', src: 1}],
      scene: {opening: '列柱の奥で、白い衣の祭司が書見台から顔を上げた。\n\n「アリストンだ。この館の書物は、集めた王たちのものでも、焼いた兵士たちのものでもない。読む人のものだ。」',
        choices: [{id: 'role', label: 'あなたは学者なの？', reply: '私は館を預かる祭司だ。皇帝に任じられ、学者たちの食卓と祀りを守る。私の名は作り話だが、この役目は記録に残っている。', trust: 2},
          {id: 'future', label: 'この館はずっと続く？', reply: '町の争いは、いつか王宮の地区にも及ぶだろう。だから写すのだ。一つの棚が焼けても、別の町の棚に残るように。', trust: 1},
          {id: 'mission', label: '遠くから教えを運んできた', reply: 'ならば、その言葉も写して比べられるようにしておくことだ。どんな教えも、書かれ、読まれ、問われて残る。', trust: 1}],
        closing: '三つ問おう。'}
    }, E, [8, 2]);
  }

  // ------------------------------------------------------------ the Levant: Antioch, Caesarea, Aelia, Petra
  Object.assign(SRC, {
    khaznehArchnet: {title: 'Archnet, Khaznat al-Fir‛awn（Petra）', url: 'https://archnet.org/sites/10364'},
    khaznehSmart: {title: 'Smarthistory, Petra: rock-cut façades', url: 'https://smarthistory.org/petra-rock-cut-facades'},
    khaznehWiki: {title: 'Wikipedia, Al-Khazneh', url: 'https://en.wikipedia.org/wiki/Al-Khazneh'},
    siq: {title: 'Petra Development & Tourism Region Authority, The Siq', url: 'https://pdtra.gov.jo/EN/ListDetails/Historical_Location/1234/1'},
    strabo1621: {title: 'ストラボン『地理書』16.4.21（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/16D*.html'},
    petraWiki: {title: 'Wikipedia, Petra（ローマ期の項）', url: 'https://en.wikipedia.org/wiki/Petra'},
    josephusWar1: {title: 'ヨセフス『ユダヤ戦記』1.21.5–8, 11（Whiston訳）', url: 'https://penelope.uchicago.edu/josephus/war-1.html'},
    caesareaJvl: {title: 'Jewish Virtual Library, Archaeology in Israel: Caesarea', url: 'https://jewishvirtuallibrary.org/jsource/Archaeology/Caesarea.html'},
    caesTheatre: {title: 'theatrum.de, Caesarea Maritima, Theater', url: 'https://theatrum.de/caesarea.html'},
    caesTheatreWHE: {title: 'World History Encyclopedia, Roman Theater, Caesarea Maritima', url: 'https://www.worldhistory.org/image/21687/roman-theater-caesarea-maritima/'},
    hartog: {title: 'P. Hartog, “Pamphilus the Librarian and the Institutional Legacy of Origen’s Library in Caesarea”, Theological Librarianship 14.1 (2021)', url: 'https://serials.atla.com/theolib/article/view/1841/3621'},
    eus731: {title: 'エウセビオス『教会史』7.31（BKV英訳）', url: 'https://bkv.unifr.ch/works/cpg-3495/versions/the-church-history-of-eusebius/divisions/224'},
    eus730: {title: 'エウセビオス『教会史』7.30.18–19（BKV英訳）', url: 'https://bkv.unifr.ch/works/cpg-3495/versions/the-church-history-of-eusebius/divisions/223'},
    eus620: {title: 'エウセビオス『教会史』6.20.1（BKV英訳）', url: 'https://bkv.unifr.ch/works/cpg-3495/versions/the-church-history-of-eusebius/divisions/165'},
    dio6912: {title: 'カッシウス・ディオ『ローマ史』69.12（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/69*.html'},
    aeliaGate: {title: 'Jewish Virtual Library, The Northern Gate of Aelia Capitolina', url: 'https://www.jewishvirtuallibrary.org/the-northern-gate-of-aelia-capitolina'},
    aeliaInscr: {title: 'Center for Online Judaic Studies, Aelia Capitolina Gate, c. 135 CE', url: 'https://cojs.org/?p=4544'},
    aeliaToI: {title: 'Times of Israel（2025年2月）, Roman gate and plaza under Damascus Gate', url: 'https://www.timesofisrael.com/biblical-themed-exhibit-inaugurated-at-roman-site-under-damascus-gate-in-jerusalem/'},
    aeliaRaddato: {title: 'C. Raddato, Exploring Aelia Capitolina, Hadrian’s Jerusalem（Following Hadrian）', url: 'https://followinghadrian.com/2014/11/05/exploring-aelia-capitolina-hadrians-jerusalem/'},
    skz: {title: 'Sasanika, Šāpūr I’s Inscription at Kaʿba-ye Zardošt（ŠKZ）§§4–9', url: 'https://sites.uci.edu/sasanika/sapur-is-inscription-kaba-ye-zartost-skz'},
    shapurBrit: {title: 'Encyclopaedia Britannica, Shāpūr I', url: 'https://www.britannica.com/biography/Shapur-I'},
    pecsAntioch: {title: 'Princeton Encyclopedia of Classical Sites, “Antioch on the Orontes”（GTP転載）', url: 'https://www.gtp.gr/LocInfo.asp?infoid=49&code=ETRMHT00HTYHTY00090&PrimeCode=ETRMHT00HTYHTY00090&Level=10&PrimeLevel=10&IncludeWide=1&LocId=62976'}
  });
  const LEVANT_SCOPE = 'レヴァントの都市は副探索地域です。地図は街区・道・遺構の相対関係を縮約した探索図で、3世紀中葉の市街平面の復元ではありません。アッダーがこれらの都市を訪れたことを示す史料はなく、旅程は創作です。';
  function levantCity(id, site, rows, theme, profile) {
    const z = makeRegionZone(id, site.name, site.sub, rows, theme);
    const ref = site.ref;
    registerExplorationSite({id, name: site.name, ancientName: site.ancientName, region: site.region, lat: site.lat, lng: site.lng, mapLabel: site.mapLabel || site.name,
      mapDx: site.mapDx, mapDy: site.mapDy, mapNote: site.mapNote, historyDesc: site.historyDesc,
      title: ref.title, url: ref.url, note: site.note, sourceTitle: ref.title, sourceUrl: ref.url, sources: [{title: ref.title, url: ref.url, note: site.note}]}, z, profile);
    Object.assign(z, {battleBg: 'orient', badgeType: 'レヴァントの副探索', archaeologyCaption: '副探索 · 街区と遺構の相対関係を縮約した模式図', hint: site.hint});
    report.zones.push(id);
    return z;
  }
  const rec = (z, key, x, y, title, desc, source, period, model = 'archive') => { regionRecord(z, z.id + '_' + key, x, y, title, desc, source, period, model); report.records.push(z.id + '_' + key); return z.id + '_' + key; };
  const person = (z, key, name, sprite, at, opening, choices) => { const p = regionPerson(z, 'npc_' + z.id + '_' + key, name, sprite, at, opening, choices); report.people.push(p.id); return p; };

  function buildLevant() {
    const ANT_DATE = 'シャープール1世によるアンティオキアの占領は253年とも256年ともされ、研究者のあいだで定まっていない。';
    // ---------------- Antioch on the Orontes
    const ant = levantCity('levant_antioch', {name: 'アンティオキア', sub: 'オロンテス川と列柱大通りの都', ancientName: 'Antiocheia hē epi Daphnē / Antioch on the Orontes', region: 'シリア・オロンテス川流域', lat: 36.2, lng: 36.16, mapDx: -14, mapDy: -12,
      mapNote: '副探索地域。シリア州の州都。3世紀の街区は大部分が地下に埋もれ、画面は縮約した探索図です。',
      historyDesc: 'セレウコス朝が築いたシリア州の州都。2世紀以降、幅27 m余りの列柱大通りが町を南北に貫いた。250年代にはシャープール1世の軍に占領され、捕虜がペルシアへ移された。' + LEVANT_SCOPE,
      ref: SRC.pecsAntioch, note: '列柱大通りの幅と構成。', hint: '列柱大通りの記録からその区画へ歩けます。南の出口はシリアの隊商街道へ。' + LEVANT_SCOPE}, rowsOk([
      '~~~RRRRRRRRRRRRR', '~~~U...:...##RRR', '~~~U##.:.G.##RRR', '~~~U##.:.G....RR', '~~~U...:...##.RR', '~~~:::::::::..RR',
      '~~~U##.:...##.RR', '~~~U##.:.GG...RR', '~~~U...:.GG.##RR', '~~~U...:....##RR', '~~~RRRRvRRRRRRRR']), 'levant',
      {mode: 'town', wall: '#cbbd9f', roof: '#c9b08a', earth: '#a89a78', stone: '#d3c6aa', accent: '#7f9a7a', material: 4, terrain: 'alluvium'});
    ant.detailProps = [{kind: 'amphora', x: 4.3, y: 4.2, scale: .6}, {kind: 'crate', x: 10.6, y: 9.2, scale: .6}, {kind: 'boat', x: 1.6, y: 6, scale: .8}];
    const antStreet = rec(ant, 'street', 8, 2, '列柱大通りへ', 'ヨセフス『ユダヤ戦記』1.21.11によれば、ヘロデはアンティオキアの約20スタディオンの大通りを磨いた大理石で舗装し、同じ長さの柱廊を造った。2世紀以降の大通りは幅27 m余り、車道と両側の柱廊がそれぞれ約9 mだった（『プリンストン古典遺跡百科』）。', SRC.josephusWar1, '前1世紀の記述と2世紀以降の遺構', 'temple');
    rec(ant, 'shapur', 10, 4, 'シャープールの碑文が挙げる町', 'シャープール1世の碑文（ŠKZ）は、バルバリッソスで6万のローマ軍を滅ぼし、シリアとその周辺を焼き、荒らし、奪ったと記し、陥れた町の中にアンティオキアを挙げる。勝者の側からの記録である。' + ANT_DATE, SRC.skz, '3世紀中葉（碑文は262年ごろ）');
    rec(ant, 'deport', 5, 8, 'ペルシアへ移された人々', 'ブリタニカによれば、アンティオキアの捕虜はグンデーシャープール（ウェー・アンディオーグ・シャーブフル）の町を築かされ、この町はのちに学問の中心として知られた。アッダーの故郷の国に、この町から連れて行かれた人々が暮らしていた。', SRC.shapurBrit, '3世紀中葉');
    rec(ant, 'paul', 10, 9, '司教パウロスと教会の建物', 'エウセビオス『教会史』7.30.18–19によれば、アンティオキアの司教パウロス（サモサタの）は罷免されたのちも教会の建物を明け渡さず、訴えを受けたアウレリアヌス帝は、イタリアとローマの司教たちが認める者に建物を渡すよう裁定した（272年ごろ）。アッダーの時代のすぐ後の出来事である。', SRC.eus730, '260年代〜272年ごろ');
    person(ant, 'potter', '陶工の娘 マルタ', 'oasis_healer', [6, 4], '東から来たの？　この町では、東から来た人の話を聞くと、まだ黙りこむ人がいるわ。', [
      ['なぜ黙りこむの？', '何年か前、ペルシアの軍が町に入ったの。連れて行かれた人もいる。あなたのせいではないけれど、覚えている人は多いわ。'],
      ['大通りについて聞く', '北から南までずっと柱廊が続いているの。雨の日も、屋根の下を歩いて市場へ行けるのよ。'],
      ['川について聞く', 'オロンテス川よ。船で海の港まで荷を運ぶの。西の岸には島もあるわ。']]);
    person(ant, 'scribe', '公証人の見習い ヨハネス', 'greek_philosopher', [11, 7], '契約書の写しを三通。名前の綴りを間違えると、裁判になってしまうんだ。', [
      ['どの言葉で書くの？', '役所はギリシア語、軍の書類はラテン語。家ではシリア語を話す人も多い。だから綴りに気をつけるのさ。'],
      ['教会について聞く', '司教さまをめぐって、町の教会は揉めている。わたしには難しいことはわからないけれど、皆が建物の行方を気にしているよ。'],
      ['別れを告げる', '良い旅を。南の街道に出たら、隊商の後ろについていくといい。']]);

    const col = districtZone('antioch_colonnade', 'levant_antioch', 'アンティオキア — 列柱大通り', '車道と両側の柱廊、背後にシルピオス山', rowsOk([
      '#....R.^^.R....#', '#..............#', '#....R....R....#', '#..............#', '#....R....R....#', '#..............#',
      '#....R....R....#', '#..............#', '#....R....R....#', '#..............#', '#....R.vv.R....#']), {camYaw: 0, camPitch: .36, landEye: [7.5, 34, 1, 4], landFovMax: 50, badgeType: '列柱大通り', siteArtwork: null,
      archaeologyCaption: '幅は調査記録に基づく · 柱の高さと間隔は推定', siteEvidence: '記録の内容は示した史料の要約です。通りの幅（車道約9 m・柱廊各約9 m）は記録に基づき、柱の高さ・間隔・屋根の形・店の並びは推定です。'});
    col.localMap.limit = '通りの幅は調査記録に基づく値です。柱の高さと間隔、屋根、店の並びは推定で、3世紀の特定の区間の復元ではありません。人物・会話・試問は学習用の再構成です。';
    col.hint = '車道（中央）と両側の柱廊を歩けます。南北の端から街へ戻れます。幅は実寸、柱の高さと間隔は推定です。';
    enterFrom('levant_antioch', antStreet, col, 'アンティオキアの列柱大通り', '大通りの区画へ歩く');
    col.exits.up = {...col.exits.down};
    record(col, 'herod', 2, 3, '約20スタディオンの大理石の道', 'ヨセフス『ユダヤ戦記』1.21.11は、ヘロデがアンティオキアの大通りを約20スタディオンにわたり磨いた大理石で舗装し、同じ長さの柱廊を加えたと書く。その後も皇帝や寄進者が改修を重ねた。', SRC.josephusWar1, '前1世紀の記述', 'columnbase');
    record(col, 'width', 13, 3, '幅27 m余りの通り', '『プリンストン古典遺跡百科』によれば、2世紀以降の列柱大通りは幅27 m余りで、車道と両側の柱廊がそれぞれ約9 mあった。4世紀のリバニオスは、柱廊の広さと美しさ、便利さを特に称えている。ゲームの通りはこの幅で置いている。', SRC.pecsAntioch, '2世紀以降の遺構', 'stoneblock');
    talker(col, 'vendor', '柱廊の果物売り ソシパトラ', 'oasis_healer', [3, 6], '柱のあいだに台を出すと、役人に叱られるのよ。でも日陰はここしかないもの。', [
      ['何を売っているの？', 'ダフネの方の畑でとれた無花果と、川向こうのオリーブ。昼までに売り切るの。'],
      ['夜も人がいる？', '柱廊には灯りがともるから、夜遅くまで人が歩いているわ。'],
      ['山の上に何がある？', 'シルピオス山よ。城壁が山の上まで続いているの。']]);
    challenger({
      id: 'site_eutychios', name: '柱廊の公証人 エウテュキオス', role: 'アンティオキアの公証人（創作の人物）', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'I', level: 19,
      label: '都市の試問', accolade: 'アンティオキアの大通り', type: '都市の記録', playerType: '伝承', theme: '大通り・幅・碑文',
      intro: 'ペルシアから来たのなら、この町に何があったかも知っておくべきだ。',
      stance: 'ヨセフスの記述、発掘による通りの幅、シャープール1世の碑文を区別して扱う。',
      evidence: 'ヨセフス『ユダヤ戦記』1.21.11、『プリンストン古典遺跡百科』、シャープール1世の碑文（ŠKZ）。',
      sources: [SRC.josephusWar1, SRC.pecsAntioch, SRC.skz],
      questions: [
        {q: 'ヨセフスによれば、ヘロデはアンティオキアの大通りをどのくらいの長さにわたって舗装したか？', choices: ['約20スタディオン', '約2スタディオン', '約200スタディオン'], answer: 0, hint: '町を貫く長い通りです。', explanation: 'ヨセフス『ユダヤ戦記』1.21.11は、約20スタディオンを磨いた大理石で舗装し、同じ長さの柱廊を造ったと書く。', label: 'ヨセフス『ユダヤ戦記』1.21.11', speech: 'まず、この道を舗装した王の話を。', src: 0},
        {q: '2世紀以降の列柱大通りの幅は？', choices: ['27 m余り（車道と両側の柱廊がそれぞれ約9 m）', '約5 m', '約100 m'], answer: 0, hint: 'いま歩いている幅です。', explanation: '『プリンストン古典遺跡百科』によれば、幅27 m余りで、車道と柱廊がそれぞれ約9 mだった。', label: 'Princeton Encyclopedia of Classical Sites', speech: '次に、この通りの幅を。', src: 1},
        {q: 'シャープール1世の碑文は、バルバリッソスで滅ぼしたローマ軍の数をいくつとするか？', choices: ['6万', '6千', '60万'], answer: 0, hint: '碑文が誇る大きな数です。', explanation: 'ŠKZは6万のローマ軍を滅ぼしたと記し、続いてシリアの町々を挙げる。勝者が刻んだ数字であることに注意したい。', label: 'ŠKZ §§4–6', speech: '最後に、この町を襲った軍の記録を。', src: 2}],
      scene: {opening: '柱廊の陰で、書板を抱えた男が顔を上げた。\n\n「エウテュキオスだ。東の言葉の訛りがあるな。この通りで何があったか、聞いておくといい。」',
        choices: [{id: 'sorry', label: 'この町に起きたことを聞きたい', reply: '軍が入り、火が出て、人が連れて行かれた。君を責めるつもりはない。ただ、碑文に刻まれた数の向こうに人がいたことは覚えていてくれ。', trust: 2},
          {id: 'street', label: 'この通りはいつから？', reply: 'ユダヤの王ヘロデが舗装したと書く歴史家がいる。その後も皇帝たちが手を入れ、今の幅になった。', trust: 1},
          {id: 'teach', label: '遠くから教えを運んでいる', reply: 'この町には、教えを運んでくる者が絶えない。聞いてくれる人を見つけたいなら、まず人の話を聞くことだ。', trust: 1}],
        closing: '三つ問おう。'}
    }, col, [7, 5]);

    // ---------------- Caesarea Maritima
    const cae = levantCity('levant_caesarea', {name: 'カエサレア・マリティマ', mapLabel: 'カエサレア', sub: 'ヘロデの港と、オリゲネスの書物', ancientName: 'Kaisareia / Caesarea Maritima', region: 'パレスティナ州・地中海沿岸', lat: 32.5, lng: 34.89, mapDx: -16, mapDy: -6,
      mapNote: '副探索地域。属州の都。港・神殿の基壇・劇場の位置関係を縮約した探索図です。',
      historyDesc: 'ヘロデがストラトンの塔の跡に築いた港町で、ローマ時代には属州の都だった。3世紀にはオリゲネスが移り住み、その書物はのちにパンフィロスの図書館の核となった。' + LEVANT_SCOPE,
      ref: SRC.josephusWar1, note: 'ヨセフスによる港・神殿・劇場の記述。', hint: '南の劇場の記録から劇場へ歩けます。南の出口は海沿いの道（ガザ方面）へ、東の出口はユダヤの山地へ上る道（アエリア方面）へ。' + LEVANT_SCOPE}, rowsOk([
      '~~~RRRRRRRRRRRRR', '~~~U..##.:..##.R', '~====.##.:..##.R', '~~~U.....:.....R', '~~~U.FFF.:..GG.R', '~~~::::::::::::>',
      '~~~U..##.:..##.R', '~~~U..##.:.....R', '~~~U.....:..##.R', '~~~U.....:.....R', '~~~RRRRRRvRRRRRR']), 'levant',
      {...CITY_VISUAL_PROFILES.alexandria, mode: 'harbor', earth: '#b9ad8e', wall: '#c9bea6', terrain: 'limestone'});
    // Add the southern shore without obstructing any original road or entrance.
    // Seating occupies blocked tiles, with two openings from the shore road.
    for(const z of [5,6,7,8])regionSetTile(cae,1,z,'.');
    for(const z of [5,6,7,8])regionSetTile(cae,2,z,z===5||z===7?'.':'F');
    for(const x of [0,1,2])regionSetTile(cae,x,9,'.');
    Object.assign(cae,{camYaw:-1.48,camPitch:.60,camDist:11.5});
    cae.detailProps = [{kind: 'rope', x: 4.2, y: 3.2, scale: .7}, {kind: 'amphora', x: 4.4, y: 6.8, scale: .6}, {kind: 'crate', x: 11.6, y: 3.2, scale: .6}];
    rec(cae, 'harbour', 5, 3, 'ペイライエウスより大きな港', 'ヨセフス『ユダヤ戦記』1.21.5–7によれば、ヘロデは良港のない海岸に、アテナイのペイライエウスより大きな港を造った。約20尋の海に巨石を沈め、入口は穏やかな風を受ける北に向けられた。', SRC.josephusWar1, '前1世紀末の建設（1世紀末の記述）', 'temple');
    rec(cae, 'temple', 8, 4, 'カエサルとローマの像', '同じくヨセフスによれば、港の入口に向かう高台にカエサルの神殿が立ち、カエサルの巨像とローマの像が置かれていた。ヘロデはこの町をカエサレアと名づけた。', SRC.josephusWar1, '前1世紀末');
    const sebastosSurvey={title:'Caesarea SubMaritima (2025), Journal of Marine Science and Engineering',url:'https://www.mdpi.com/2077-1312/13/5/940'};
    const coastalPark={title:'Israel Nature and Parks Authority, Caesarea National Park',url:'https://static-en.parks.org.il/wp-content/uploads/2026/02/ENG_Caesarea-Park.pdf'};
    const cornellPalace={title:'Cornell University Archaeology Program, Caesarea Maritima',url:'https://archaeology.cornell.edu/caesarea-maritima'};
    const poolExcavation={title:'Ehud Netzer, The Palaces Built by Herod',url:'https://herodium.org/wp-content/uploads/2014/nezer/Netzer_The_Palaces_Built_by_Herod.pdf'};
    rec(cae,'outer_moles',1,1,"セバストス港の二つの防波堤","水中測量では、南西の主防波堤は約650メートル、北の防波堤は約250メートル。長い堤が沖で北へ折れ、短い堤との間に港口が開いていた。ローマ期の難破船や水没した構造物は外港が傷んでいたことを示す。中央の泊地の岸壁では荷を移せた。画面の堤の欠け方は推定。",sebastosSurvey,"前1世紀末の築港・ローマ帝政期の改修と損傷",'detail');
    rec(cae,'shore_arena',2,6,"海を望む競技場の段席","港から海岸を南へ歩くと、砂地の長い競技場に出る。陸側の石の段席からは海が見え、西側に客席はなかった。ヘロデの時代には馬や陸上の競技を催し、のちには剣闘士などの見世物にも使われた。2世紀には東の内陸に別の競馬場が造られた。",coastalPark,"ヘロデの沿岸競技場・ローマ帝政期の利用",'detail');
    rec(cae,'promontory',0,9,"岬の宮殿と岩を掘った水盤","海へ突き出た岩の岬に宮殿がある。下段では列柱が岩を掘り抜いた約35×18メートルの水盤を囲む。東の陸側には上段の中庭が続き、すぐ南東には劇場があった。発掘で確認された位置関係をもとに街の距離を縮め、列柱や屋根の高さを補っている。",cornellPalace,"ヘロデ期の建築・ローマ総督の宮殿",'detail');
    cae.landmarks[cae.landmarks.length-1].sources=[cornellPalace,poolExcavation];
    const caeTheatre = rec(cae, 'theatre', 7, 9, '海に向かう劇場へ', 'ヘロデは円形闘技場・劇場・市場も造り、5年ごとの競技会を開いた（ヨセフス『ユダヤ戦記』1.21.8）。劇場は港の南にあり、海を背景にしている。', SRC.josephusWar1, '前1世紀末の建設', 'temple');
    rec(cae, 'library', 12, 7, 'オリゲネスの書物と図書館', 'オリゲネス（185/186–254年）は後半生をカエサレアで過ごした。その蔵書はのちに司祭パンフィロス（310年ごろ没）が管理する図書館の核となり、彼はオリゲネスの著作の大部分を自ら写したという。アッダーの時代、オリゲネスの書物はこの町にあった。', SRC.hartog, '3世紀中葉〜4世紀初め');
    rec(cae, 'eusebius', 11, 9, 'のちの時代のマニ教への非難', 'この町の司教となるエウセビオス（260–265年ごろ生まれ）は、『教会史』7.31でマニを狂人と呼び、その教えがペルシアからローマ世界に広がった毒だと非難した。4世紀初めの見方で、アッダーの時代の出来事の記録ではない。', SRC.eus731, '4世紀初めの著作');
    person(cae, 'sailor', '港の水先案内 アンドロニコス', 'oasis_healer', [9, 3], '船は北から入るんだ。南の風が強い日は、港の外で待つしかない。', [
      ['港について聞く', '昔の王が石を沈めて造った港さ。だが砂がたまるし、防波堤の端は沈みかけている。毎年、直しているよ。'],
      ['どこへ船が出る？', 'アレクサンドリア、ティルス、それにずっと西のローマへも。荷と一緒に手紙も運ぶんだ。'],
      ['別れを告げる', '良い航海を。陸を行くなら、南のガザまでは海沿いの道だ。']]);
    person(cae, 'copyist', '写字生 マカリア', 'oasis_healer', [11, 5], 'この行、先生の写本と一文字違うの。どちらが正しいか、明日もう一度比べるわ。', [
      ['何を写しているの？', '聖書の写本よ。いくつもの訳を並べて比べた大きな本があって、そこから写しているの。'],
      ['オリゲネス先生について聞く', '何年か前に亡くなったわ。でも書物はここに残っているの。読む人がいる限り、先生の仕事は続くのよ。'],
      ['東の教えについて話す', '遠くの教えね。わたしには賛成も反対もまだできない。まず、あなたの言葉を正確に写させて。']]);

    const thR = []; for (let y = 0; y < GRID_H; y++) { let r = ''; for (let x = 0; x < GRID_W; x++) { const d = Math.hypot(x - .5, y - 5); r += x >= 1 && d < 7.7 ? '.' : 'R'; } thR.push(r); }
    thR[0] = thR[0].slice(0, 2) + '^' + thR[0].slice(3); thR[10] = thR[10].slice(0, 2) + 'v' + thR[10].slice(3);
    const th = districtZone('caesarea_theatre', 'levant_caesarea', 'カエサレア — 海に向かう劇場', '直径約100 mの観客席と、海を背にした舞台', rowsOk(thR), {camYaw: -1.15, camPitch: .5, landEye: [29, 5, 12], landFovMax: 60, badgeType: '劇場', siteArtwork: null,
      archaeologyCaption: '観客席の直径は資料の値 · 段数と舞台の高さは推定', siteEvidence: '記録の内容は示した史料の要約です。観客席と平土間の直径は資料の値で、段の数・舞台の高さと奥行・柱の数は推定です。資料によって数値が異なります。'});
    th.localMap.limit = '観客席の直径（約100 m）と平土間の直径は theatrum.de の値です。段数・舞台建築・柱の数は推定で、資料によって数値は異なります。人物・会話・試問は学習用の再構成です。';
    th.hint = '平土間（オルケストラ）に立ち、まわりの観客席と西の舞台を見渡せます。北と南の通路から街へ戻れます。';
    enterFrom('levant_caesarea', caeTheatre, th, 'カエサレアの劇場', '劇場へ歩く');
    th.exits.up = {...th.exits.down};
    record(th, 'size', 5, 3, '海に向かう観客席', '劇場は海に面し、観客席は直径約100 m、平土間は直径約30 mとされる（theatrum.de）。収容人数は3,500〜4,000人ほどとする資料もあり、数値は資料によって異なる。観客席は上下に分かれ、半円の壁と通路の上に支えられていた。', SRC.caesTheatre, '前1世紀末の建設、のちに改修', 'stoneblock');
    record(th, 'pilate', 5, 7, 'ピラトゥスの名を刻む石', '1961年、この劇場の発掘で、ユダヤ総督ポンティウス・ピラトゥスと、皇帝ティベリウスをたたえる建物「ティベリエウム」の名を刻む石が見つかった。のちの時代に階段の補修に再利用されていた。', SRC.caesareaJvl, '1世紀前半の碑文', 'stoneblock');
    talker(th, 'mime', '旅芸人の娘 カリロエ', 'oasis_healer', [3, 4], 'ここで声を出すと、いちばん上の席まで届くの。試してみる？', [
      ['どんな出し物を？', '歌と踊りと、身ぶりだけの劇。言葉が違う人にも伝わるのがいいところよ。'],
      ['舞台の後ろは？', '海よ。夕方には、舞台の柱のあいだに日が沈むの。'],
      ['別れを告げる', 'また見に来て。今度は前の方の席を取っておくわ。']]);
    challenger({
      id: 'site_zenon', name: '劇場の書記 ゼノン', role: '劇場の催しを記録する書記（創作の人物）', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'I', level: 19,
      label: '都市の試問', accolade: 'カエサレアの劇場', type: '都市の記録', playerType: '伝承', theme: '港・神殿・碑文',
      intro: 'この町を語るなら、まず王の港と神殿のことを知っておかねば。',
      stance: 'ヨセフスの記述と、劇場で見つかった碑文を区別して扱う。',
      evidence: 'ヨセフス『ユダヤ戦記』1.21.5–8 は港と神殿と劇場を、Jewish Virtual Library はピラトゥスの碑文の発見を伝える。',
      sources: [SRC.josephusWar1, SRC.caesareaJvl],
      questions: [
        {q: 'ヨセフスによれば、ヘロデがカエサレアに造った港は、どの港よりも大きかったか？', choices: ['アテナイのペイライエウス', 'アレクサンドリアの大港', 'オスティア'], answer: 0, hint: 'ギリシアの名高い港です。', explanation: 'ヨセフス『ユダヤ戦記』1.21.5は、ペイライエウスより大きな港を造ったと書く。', label: 'ヨセフス『ユダヤ戦記』1.21.5', speech: 'まず、港の大きさを。', src: 0},
        {q: '港の入口に向かう高台の神殿には、どんな像があったか？', choices: ['カエサルの巨像とローマの像', 'ゼウスとヘラの像', 'ヘロデの騎馬像'], answer: 0, hint: '町の名の由来になった人物です。', explanation: 'ヨセフス『ユダヤ戦記』1.21.7によれば、カエサルの巨像とローマの像が置かれていた。', label: 'ヨセフス『ユダヤ戦記』1.21.7', speech: '次に、港を見下ろす神殿を。', src: 0},
        {q: '1961年、この劇場の発掘で見つかった碑文に名がある人物は？', choices: ['ポンティウス・ピラトゥス', 'ヘロデ・アグリッパ', 'ウェスパシアヌス'], answer: 0, hint: 'ティベリウス帝の時代のユダヤ総督です。', explanation: 'ピラトゥスと「ティベリエウム」の名を刻む石が劇場から見つかった。', label: 'Jewish Virtual Library, Caesarea', speech: '最後に、この劇場から出た石のことを。', src: 1}],
      scene: {opening: '平土間の端で、男が出し物の順番を書板に書きつけていた。\n\n「ゼノンだ。旅の人か。この町の古いことを聞きたいなら、三つ答えてもらおう。」',
        choices: [{id: 'origen', label: 'オリゲネスの書物はどこに？', reply: '教会の人たちが守っている。私は劇場の書記だが、あの書物を写しに遠くから来る者がいることは知っている。', trust: 2},
          {id: 'sea', label: 'なぜ海を向いているの？', reply: '舞台の後ろに海があると、どんな背景を描くより美しい。王もそう考えたのだろう。', trust: 1},
          {id: 'pass', label: '試問を受けたい', reply: '港と、神殿と、石のことだ。', trust: 1}],
        closing: '三つ問おう。'}
    }, th, [4, 5]);

    // ---------------- Aelia Capitolina
    const ael = levantCity('levant_aelia', {name: 'アエリア・カピトリーナ', mapLabel: 'アエリア', sub: 'ハドリアヌスが建て直したエルサレム', ancientName: 'Colonia Aelia Capitolina（エルサレム）', region: 'パレスティナ州・ユダヤ山地', lat: 31.778, lng: 35.229, mapDx: 14, mapDy: 6,
      mapNote: '副探索地域。130年ごろにハドリアヌスがエルサレムの跡に建てた植民市。神殿の丘と北門の位置関係を縮約した探索図です。',
      historyDesc: 'ハドリアヌスが破壊されたエルサレムの跡に建てた植民市で、3世紀にはこの名で呼ばれていた。北の門は三つの通路と二つの塔をもち、司教アレクサンドロスが整えた図書館もあった。' + LEVANT_SCOPE,
      ref: SRC.dio6912, note: 'カッシウス・ディオによる建設の記述。', hint: '北の門の記録から北門へ歩けます。北の出口はシリアの隊商街道へ、カエサレアへの道もあります。' + LEVANT_SCOPE}, rowsOk([
      'RRRRRR^RRRRRRRRR', 'R.....:...##RRRR', 'R.##..:...##FFFF', 'R.##..:.....FFFF', 'R.....:..G..FFFF', 'R:::::::::::FFFF',
      'R.##..:..##.FFFF', 'R.##..:..##.FFFF', 'R.....:.....FFFF', 'R..GG.:.....RRRR', 'RRRRRRRRRRRRRRRR']), 'levant',
      {mode: 'town', wall: '#d6c8a8', roof: '#d1c19f', earth: '#b9a888', stone: '#dacdb0', accent: '#8a8f74', material: 4, terrain: 'cliff'});
    ael.detailProps = [{kind: 'stoneblock', x: 10.6, y: 3.2, scale: .7}, {kind: 'amphora', x: 4.4, y: 8.2, scale: .6}];
    rec(ael, 'founding', 4, 4, 'エルサレムの跡の新しい町', 'カッシウス・ディオ『ローマ史』69.12によれば、ハドリアヌスは破壊されたエルサレムの跡に町を建ててアエリア・カピトリーナと名づけ、神の神殿の跡にユピテルの新しい神殿を建てた。これが長く続く大きな戦争の原因になったという。', SRC.dio6912, '130年ごろ（3世紀初めの記述）', 'temple');
    const aelGate = rec(ael, 'gate', 5, 1, '北の門へ', 'ハドリアヌスの時代の北門の遺構は、今日のダマスカス門の下に残る。三つの通路を二つの塔が守る門で、東の通路は今もそのまま通り抜けられる。', SRC.aeliaGate, '2世紀前半', 'temple');
    rec(ael, 'library', 8, 3, 'アエリアの図書館', 'エウセビオス『教会史』6.20.1によれば、当時の学識ある教会人たちが交わした手紙が、司教アレクサンドロスの整えたアエリアの図書館に保存されており、エウセビオス自身もそこから材料を集めた。', SRC.eus620, '3世紀前半の設立（4世紀初めの記述）');
    rec(ael, 'buildings', 8, 8, '後代の年代記が挙げる建物', '7世紀の『復活祭年代記』は、アエリアの建物として二つの公衆浴場、劇場、四つの柱廊をもつニュンファエウム、三室の建物（カピトリウムか）、記念門などを挙げる。後の時代の伝える一覧で、すべての位置が確かめられているわけではない。', SRC.aeliaRaddato, '7世紀の年代記（2世紀の建設）');
    rec(ael, 'platform', 11, 4, '神殿の丘', '東には、かつての神殿を支えた大きな基壇が残る。ハドリアヌスのユピテル神殿がどこに建てられたのかについては、基壇の上とする説と町の別の場所とする説があり、決まっていない。', SRC.dio6912, '2世紀の建設をめぐる議論');
    person(ael, 'pilgrim', '巡礼の老人 アンティパトロス', 'oasis_healer', [3, 6], 'カッパドキアから歩いてきた。昔の司教さまも、こうして巡礼に来て、この町にとどまったそうだ。', [
      ['なぜ巡礼を？', '書物に書かれた場所を、この足で歩いてみたかった。町の名は変わっても、丘と谷は変わらないからね。'],
      ['図書館について聞く', '教会の人に頼めば、古い手紙を見せてもらえるかもしれない。わしは目が悪くて、もう読めんがね。'],
      ['別れを告げる', '気をつけて。北の門を出ると、しばらく丘の道が続くよ。']]);
    person(ael, 'mason', '石工 ルフス', 'pattig', [9, 7], 'この石は古い。角に縁取りの彫りがあるだろう。昔の大きな建物から運んできたものさ。', [
      ['古い石をどうするの？', '割れていなければ、もう一度積む。新しく切り出すより、ずっと早いからな。'],
      ['門について聞く', '北の門は通路が三つある。真ん中は荷車用、両脇は歩く人用だ。上の方には町の名が刻んである。'],
      ['別れを告げる', 'ああ、達者でな。']]);

    const gR = ['RRRR.R.^^.R.RRRR', 'RRRR.R....R.RRRR'];
    for (let y = 2; y < 10; y++) gR.push('................');
    gR.push('RRRRRR.vv.RRRRRR');
    const gate = districtZone('aelia_north_gate', 'levant_aelia', 'アエリア・カピトリーナ — 北の門', '三つの通路と二つの塔、門の内側の広場', rowsOk(gR), {camYaw: 0, badgeType: '北の門', siteArtwork: null,
      archaeologyCaption: '塔の高さと東の通路は遺構の値 · 中央の通路と上部は推定', siteEvidence: '記録の内容は示した史料の要約です。三つの通路と二つの塔の構成、塔の高さ（約12 m）、東の通路の高さ（約4.85 m）は記録に基づき、中央の通路の大きさと門の上部は推定です。'});
    gate.localMap.limit = '門の構成と塔の高さは記録に基づきます。中央の通路の幅と高さ、上部の形、広場の広さは推定です。人物・会話・試問は学習用の再構成です。';
    gate.hint = '門の内側の広場に立っています。門をくぐって北へ出るとシリアの隊商街道、南へ戻ると町の中です。';
    enterFrom('levant_aelia', aelGate, gate, 'アエリアの北門', '北の門へ歩く');
    regionExit('aelia_north_gate', 'up', 'v15_syrian_crossroads');
    record(gate, 'towers', 3, 3, '三つの通路と二つの塔', '北門は三つの通路をもち、両側を大きな塔が守っていた。東の塔は高さ約12 mまで残り、ほぼ元の高さに近い。西の塔は約11 mまで残る。', SRC.aeliaGate, '2世紀前半', 'stoneblock');
    record(gate, 'inscription', 12, 3, '「市参事会の決議により」', '東の通路の上には、断片的なラテン語碑文があり、「アエリア・カピトリーナの市参事会の決議により」で終わる。別の場所から転用された石の可能性がある。', SRC.aeliaInscr, '2世紀', 'stoneblock');
    record(gate, 'freestanding', 2, 8, '独立して立つ門', 'アエリア・カピトリーナには独立して立つ四つの門があったとされ、北門には三つのアーチ形の通路があった。東の通路の高さは約4.85 m。門の前の広場には、のちの時代に円柱が立てられた（6世紀のマダバ地図に描かれる）。', SRC.aeliaToI, '2世紀の門と後代の変化', 'stoneblock');
    challenger({
      id: 'site_gaius_aelia', name: '門の会計係 ガイウス', role: 'アエリアの門で通行税を記録する係（創作の人物）', sprite: 'pattig', portrait: 'philosopher', rank: 'I', level: 19,
      label: '都市の試問', accolade: 'アエリアの北門', type: '都市の記録', playerType: '伝承', theme: '町の名・門・図書館',
      intro: '門をくぐる者には、名と行き先を聞く。君には、この町のことも聞こう。',
      stance: 'ディオの記述、門の遺構、エウセビオスの記述を区別して扱う。',
      evidence: 'カッシウス・ディオ『ローマ史』69.12、北門の遺構の記録、エウセビオス『教会史』6.20.1。',
      sources: [SRC.dio6912, SRC.aeliaGate, SRC.eus620],
      questions: [
        {q: 'ディオによれば、ハドリアヌスはエルサレムの跡に建てた町を何と名づけたか？', choices: ['アエリア・カピトリーナ', 'カエサレア', 'ネアポリス'], answer: 0, hint: '皇帝の氏族名とユピテルにちなむ名です。', explanation: 'ディオ『ローマ史』69.12.1は、アエリア・カピトリーナと名づけ、神の神殿の跡にユピテルの神殿を建てたと書く。', label: 'カッシウス・ディオ 69.12.1', speech: 'まず、この町の名を。', src: 0},
        {q: '北門はどんな造りだったか？', choices: ['三つの通路と、両側の二つの塔', '一つの通路と一つの塔', '五つの通路と四つの塔'], answer: 0, hint: '振り返って数えてみましょう。', explanation: '北門は三つの通路をもち、両側を大きな塔が守っていた。', label: 'Jewish Virtual Library, The Northern Gate', speech: '次に、いまくぐってきた門を。', src: 1},
        {q: 'エウセビオスが材料を集めたというアエリアの図書館を整えたのは誰か？', choices: ['司教アレクサンドロス', 'オリゲネス', 'ハドリアヌス帝'], answer: 0, hint: 'この町の教会を率いた人です。', explanation: 'エウセビオス『教会史』6.20.1によれば、当時この町の教会を率いていたアレクサンドロスが整えた図書館に、手紙が保存されていた。', label: 'エウセビオス『教会史』6.20.1', speech: '最後に、この町の書物を。', src: 2}],
      scene: {opening: '門の内側の日陰で、男が通行の記録をつけていた。\n\n「ガイウスだ。荷は何だ？　……書物と手紙か。なら、この町の古い名のことは知っているかな。」',
        choices: [{id: 'name', label: 'この町はエルサレムでは？', reply: '古い人はそう呼ぶ。だが役所の書類ではアエリアだ。名前が変わっても、住む人の記憶まで変えられるわけではないがね。', trust: 2},
          {id: 'tax', label: '通行税はいくら？', reply: '荷の量しだいだ。書物なら軽い。だが中身を読ませろとは言わないから安心してくれ。', trust: 1},
          {id: 'pass', label: '試問を受けたい', reply: '名と、門と、図書館のことだ。', trust: 1}],
        closing: '三つ問おう。'}
    }, gate, [7, 5]);

    // ---------------- Petra
    const pet = levantCity('levant_petra', {name: 'ペトラ', sub: 'ナバテアの岩の都', ancientName: 'Petra / Raqmu', region: 'アラビア州・ナバテアの旧都', lat: 30.3285, lng: 35.4444, mapDx: 14, mapDy: 16,
      mapNote: '副探索地域。106年にローマのアラビア州に組み込まれたナバテアの旧都。谷の街区と岩の墓の位置関係を縮約した探索図です。',
      historyDesc: '岩に囲まれたナバテア王国の都で、106年にローマ帝国のアラビア州に組み込まれた。130年にハドリアヌスが訪れ、「ハドリアネ・ペトラ・メトロポリス」と名のった。シークの出口に岩を彫ったハズネが立つ。' + LEVANT_SCOPE,
      ref: SRC.strabo1621, note: 'ストラボンによるペトラの記述。', hint: '東のシークの記録からハズネの前へ歩けます。北の出口はシリアの隊商街道、西の出口はガザへの香料の道です。' + LEVANT_SCOPE}, rowsOk([
      'RRRRRRRR^RRRRRRR', 'RR..##.....##.RR', 'R...##..GG.##..R', 'R##.....GG.....R', 'R##...........RR', '<::::::::::::..R',
      'R..##..##..##..R', 'R..##..##......R', 'R.....GG...##..R', 'RR....GG...##.RR', 'RRRRRRRRRRRRRRRR']), 'levant',
      {mode: 'town', wall: '#c99073', roof: '#d1a183', earth: '#c19479', stone: '#d4a487', accent: '#9b6b55', material: 4, terrain: 'desert'});
    pet.detailProps = [{kind: 'amphora', x: 9.4, y: 4.2, scale: .6}, {kind: 'crate', x: 5.6, y: 8.2, scale: .6}];
    rec(pet, 'strabo', 6, 2, '岩に守られた都', 'ストラボン『地理書』16.4.21によれば、ペトラは岩に囲まれた平らな土地にあり、内側には生活と庭の灌漑に足りる泉があった。哲学者アテノドロスはこの町を訪れ、多くのローマ人や外国人が住むこと、住民どうしは訴えを起こさず平和を保っていることに感心したという。', SRC.strabo1621, '前1世紀末の記述', 'temple');
    rec(pet, 'arabia', 10, 4, 'アラビア州へ', '106年、ペトラが治めていた地域はローマ帝国のアラビア州に組み込まれ、王朝は終わった。111–114年にはトラヤヌスがシリアの境から紅海までの新街道を造り、古い隊商路をたどってペトラを通した。', SRC.petraWiki, '106〜114年');
    rec(pet, 'hadrian', 4, 8, 'ハドリアネ・ペトラ・メトロポリス', '130年にハドリアヌスがこの町を訪れ、硬貨には「ハドリアネ・ペトラ・メトロポリス」と記された。3世紀前半のセウェルス・アレクサンデルの時代にも町は栄えていたとされるが、交易の中心はしだいにパルミラなどへ移っていった。', SRC.petraWiki, '2〜3世紀');
    const petSiq = rec(pet, 'siq', 13, 3, 'シークを抜けてハズネへ', 'シークは町へ通じる古くからの主な入口で、長さ約1,200 m、幅3〜12 m、高さは最大約80 mの岩の割れ目である。両側の岩には、町の外から水を引く水路が刻まれている。その出口にハズネが立つ。', SRC.siq, 'ナバテア時代の水路と道', 'temple');
    person(pet, 'trader', '香料の商人 ワフバッラー', 'oasis_healer', [8, 6], '乳香の値が下がってね。海の道で運ぶ方が安いと、商人たちは言うんだ。', [
      ['香料はどこから？', '南のアラビアから。昔はこの町の商人が、ガザの港までずっと運んだものさ。'],
      ['町の暮らしは？', 'ローマの役人が来てからも、祭りも商いも続いている。ただ、昔ほどの隊商は来なくなった。'],
      ['別れを告げる', '西の道を行けばガザの港だ。水は多めに持っていきなさい。']]);
    person(pet, 'water', '水路番 ハニナ', 'pattig', [3, 4], '雨は年に何度もない。だから一滴も無駄にしないよう、水路の泥をかき出しているの。', [
      ['水はどこから？', '町の外の泉から、岩に刻んだ水路で引いてくるの。シークの両側にもあるわ。'],
      ['鉄砲水は？', 'こわいわ。だから入口に堰を造って、水の向きを変えているのよ。'],
      ['別れを告げる', 'ハズネの前の広場は、昼でも涼しいわよ。']]);

    const kR = ['RR..R.R::R.R..RR', 'R..............R', 'R..............R', 'R..............R', 'R..............R', '...............R',
      '<..............R', '<..............R', '...............R', 'R..............R', 'RRRRRRRRRR.v.RRR'];
    const kz = districtZone('petra_khazneh', 'levant_petra', 'ペトラ — ハズネの前', '岩を彫った高さ約39 mのファサード', rowsOk(kR), {camYaw: 0, camPitch: .34, landMax: 21, landFovMax: 64, landEye: [11, 24], badgeType: 'ナバテアの岩の墓', siteArtwork: null,
      archaeologyCaption: 'ファサードの幅と高さは実寸 · 柱と装飾の比例は推定', siteEvidence: '記録の内容は示した史料の要約です。ファサードの幅（24.9 m）と高さ（38.77 m）は実寸で、柱の高さ・各層の比例・彫刻の形と広場の広さは推定です。'});
    kz.localMap.limit = 'ファサードの全体の幅と高さは記録に基づく実寸です。柱の高さ、各層の比例、彫刻の形、広場と崖の位置は推定です。人物・会話・試問は学習用の再構成です。';
    kz.hint = '北にハズネ、南東にシーク、西に町へ続く外側のシーク。中央の柱のあいだから中に入れます。ファサードの幅と高さは実寸です。';
    // The last bends of the Siq are compressed into this walking map. The
    // sandstone mesh and tile collision share these centreline samples.
    const siqCentre=[7.5,7.55,7.8,8.5,10.1,11.35,11.4,10.1,8.5,7.65,7.5];
    const siqWidth=[1.58,1.60,1.54,1.66,1.80,1.76,1.68,1.80,1.72,1.68,1.65];
    const passage=siqCentre.map((cx,z)=>Array.from({length:16},(_,x)=>
      Math.abs(x-cx)>siqWidth[z]?'R':z===0&&x===8?'^':z===10&&(x===7||x===8)?'v':':').join(''));
    const gorge=districtZone('petra_siq_walk','levant_petra','ペトラ — シークの岩の裂け目','屈曲した石畳と両岸の導水路',passage,{
      siqSection:{centre:siqCentre,width:siqWidth},siteArtwork:null,camYaw:0,camPitch:.40,camDist:6.4,
      badgeType:'シークの道',archaeologyCaption:'シーク終端の屈曲と導水路を縮約',
      siteEvidence:'砂岩の割れ目・舗装・導水路は現地で確認されます。屈曲の間隔、岩壁の高さと色は探索用の復元です。'});
    gorge.hint='石畳に沿って右へ回り、次の屈曲で左へ。岩の切れ間にハズネが見えたら、そのまま前庭へ歩けます。';
    gorge.localMap.note='シークの終端を歩く図。道の曲がり方は探索用に縮約しています。';
    gorge.localMap.limit=gorge.siteEvidence;
    enterFrom('levant_petra',petSiq,gorge,'シークとハズネ','シークの石畳へ');
    pet.districtDoors.find(d=>d.target===gorge.id).spawn={x:8,y:9};
    kz.exits.left={...gorge.exits.down};
    gorge.exits.up={target:kz.id,x:8,y:7};
    door(kz,13,9,gorge.id,'シークの岩の裂け目','シークの石畳へ',{x:8,y:1});
    record(gorge,'water',13,6,'岩に沿う二本の導水路','岩壁をたどると、開いた溝と、陶管を収めた水路が見つかる。ナバテア人は、町の外の泉の水を、わずかな高低差を使ってペトラへ導いた。',{title:'Petra Development and Tourism Region Authority, The Siq',url:'https://pdtra.gov.jo/EN/ListDetails/Historical_Location/1234/1'},'ナバテア時代','stoneblock');
    record(gorge,'cleft',6,2,'割れ目から見える正面','砂岩の自然の割れ目に沿って続くシークは、急な曲がり角を抜けた先でハズネの前庭に開く。正面の上段には、左右に分かれた破風と、その間に壺を載せた円堂が見える。',{title:'Jordan Department of Antiquities, Annual 60, figs. 17–20',url:'https://publication.doa.gov.jo/uploads/publications/216/ADAJ%2060%20English-347-365.pdf#page=7'},'ナバテア時代','stoneblock');
    regionExit('petra_khazneh', 'down', 'v15_syrian_crossroads');
    door(kz, 7, 0, 'khazneh_chamber', 'ハズネの入口', '岩の中に入る', {x: 7, y: 9});
    door(kz, 8, 0, 'khazneh_chamber', 'ハズネの入口', '岩の中に入る', {x: 8, y: 9});
    record(kz, 'facade', 3, 2, '幅24.9 m、高さ38.77 m', 'ハズネのファサードは幅24.9 m（両側にさらに4.70 mの切り込み）、頂の壺の上まで高さ38.77 m（Archnet）。下の層にはディオスクロイ（カストルとポルクス）、上の層には割れたペディメントと中央の円堂があり、この構成はアレクサンドリアに由来するとされる（Smarthistory）。', SRC.khaznehArchnet, '1世紀', 'stoneblock');
    record(kz, 'patron', 12, 2, '誰の墓か', 'ハズネを年代づける碑文や土器はなく、注文主としてはナバテア王アレタス4世（前9–後40年）が最も有力とされる。王の墓とする説のほか、儀礼の場とする説もある。', SRC.khaznehSmart, '前1世紀末〜1世紀', 'stoneblock');
    record(kz, 'siq', 12, 8, 'シークの出口', 'シークは長さ約1,200 m、幅3〜12 m、高さ最大約80 m。その出口で、ハズネのファサードが突然目の前に現れる。ゲームの崖の高さと広場の広さは推定である。', SRC.siq, 'ナバテア時代', 'stoneblock');
    talker(kz, 'guard', '広場の見張り ザイド', 'pattig', [5, 5], 'シークから出てきた人は、みんなここで立ち止まる。君も口が開いたままだぞ。', [
      ['この建物は何？', '昔の王さまの墓だと聞いている。中は思ったより静かで、飾りもない部屋だ。'],
      ['誰が彫ったの？', '上から足場を組んで、岩を削り下ろしていったそうだ。両脇の穴の列が、その跡だと言う人もいる。'],
      ['別れを告げる', '町へは西の細い谷を行け。']]);

    const chamber = interiorZone('khazneh_chamber', 'ハズネ — 岩の中の部屋', '飾りのない大きな部屋と三つの小部屋', rowsOk([
      '################', '#####......#####', '#######..#######', '###..........###', '#..#........#..#', '#..............#',
      '#..#........#..#', '###..........###', '#######..#######', '#..............#', '#######vv#######']), {parentZone: 'petra_khazneh', parentCity: 'levant_petra', cityNodeId: 'levant_petra', theme: 'desert', interiorKind: 'tomb',
        badgeType: 'ハズネの内部', arch3d: 'hall', archStyle: 'rock', siteEntrance: true, exitLook: {v: 'door'}, camPitch: .92, camDist: 10.5, loreKind: 'ペトラの記録', siteArtwork: null,
        siteScope: '部屋の数は記録に基づきますが、各部屋の大きさと形は推定です。人物・会話・試問は学習用の再構成です。'});
    chamber.hint = '奥の大きな部屋と、左右と奥の小部屋。南の出口から広場へ戻れます。';
    lore(chamber, 'plain', 6, 4, 'stoneblock', '飾りのない部屋', 'ハズネの内部は、飾りのない主室と三つの小部屋からなり、容積は約2,000 m³とされる。外の華やかなファサードと対照的である。ゲームの部屋の大きさと形は推定。', SRC.khaznehWiki, '1世紀');
    lore(chamber, 'below', 9, 6, 'columnbase', '足もとの墓', '2024年の発掘で、ハズネの下から12体の埋葬をもつ墓が見つかった（Smarthistory）。それ以前にも、前庭の地下から墓室が確認されている。', SRC.khaznehSmart, '発掘の成果');
    for (const [x, y] of [[4, 3], [11, 3], [4, 7], [11, 7]]) prop(chamber, x, y, 'lamp', '灯明');
    challenger({
      id: 'site_wail', name: '香料の隊商長 ワーイル', role: 'ペトラの隊商を率いる長（創作の人物）', sprite: 'palmyra_noble', portrait: 'palmyra', rank: 'II', level: 21,
      label: '都市の試問', accolade: 'ハズネの奥', type: '都市の記録', playerType: '伝承', theme: 'ストラボン・ファサード・アラビア州',
      intro: '岩の中まで来たなら、この町の昔と今を語ってもらおう。',
      stance: 'ストラボンの記述、ハズネの計測値、ローマ併合後の出来事を区別して扱う。',
      evidence: 'ストラボン『地理書』16.4.21、Archnet のハズネの計測値、ローマ併合後の記録。',
      sources: [SRC.strabo1621, SRC.khaznehArchnet, SRC.petraWiki],
      questions: [
        {q: 'ストラボンによれば、ペトラを訪れたアテノドロスが感心したのは何か？', choices: ['住民どうしは訴えを起こさず、平和を保っていたこと', '王がいなかったこと', '外国人の滞在が禁じられていたこと'], answer: 0, hint: '外国人とは対照的な住民のふるまいです。', explanation: 'ストラボン16.4.21によれば、外国人は互いや住民を訴えることが多かったが、住民どうしは訴えず平和を保っていた。', label: 'ストラボン『地理書』16.4.21', speech: 'まず、昔の旅人が見た町を。', src: 0},
        {q: 'ハズネのファサードの幅と高さは？', choices: ['幅約25 m・高さ約39 m', '幅約10 m・高さ約15 m', '幅約60 m・高さ約90 m'], answer: 0, hint: '外で見上げた大きさです。', explanation: 'Archnet によれば、幅24.9 m、頂の壺の上まで高さ38.77 m。', label: 'Archnet, Khaznat al-Fir‛awn', speech: '次に、この岩の大きさを。', src: 1},
        {q: '106年、ナバテア王国の領域はどうなったか？', choices: ['ローマ帝国のアラビア州に組み込まれた', 'パルミラの支配下に入った', 'サーサーン朝に併合された'], answer: 0, hint: 'トラヤヌス帝の時代です。', explanation: '106年に領域はローマ帝国に組み込まれ、111–114年には紅海までの新街道が造られた。', label: 'Wikipedia, Petra', speech: '最後に、この町が王を失った年を。', src: 2}],
      scene: {opening: '灯明の明かりの中で、日に焼けた男が荷札の束を数えていた。\n\n「ワーイルだ。岩の中は涼しいだろう。荷を運ぶ者は、ここで少し休んでから町へ下りる。」',
        choices: [{id: 'king', label: 'ナバテアの王はいまもいるの？', reply: '王がいたのは、わしの祖父の祖父のころまでだ。いまはローマの総督がボストラにいる。それでも、わしらの神々と言葉はなくなっていない。', trust: 2},
          {id: 'trade', label: '交易はどう変わった？', reply: '海の道が強くなり、北のパルミラにも客をとられた。それでも、香料を求める人はいなくならない。', trust: 1},
          {id: 'pass', label: '試問を受けたい', reply: '旅人の見た町と、この岩の大きさと、王を失った年のことだ。', trust: 1}],
        closing: '三つ問おう。'}
    }, chamber, [8, 5]);

    // ---------------- roads between them
    OVERWORLD_ZONES.v15_syrian_crossroads.hint += ' 道標から、アンティオキア・アエリア・カピトリーナ・ペトラへも寄り道できます（副探索）。';
    OVERWORLD_ZONES.v15_gaza_port.hint += ' 道標から、カエサレア・マリティマとペトラ（香料の道）へも寄り道できます（副探索）。';
    regionConnect('v15_syrian_crossroads', 'levant_antioch', 'アンティオキア', 'down');
    regionConnect('v15_syrian_crossroads', 'levant_aelia', 'アエリア・カピトリーナ', 'up');
    regionConnect('v15_syrian_crossroads', 'levant_petra', 'ペトラ（王の道）', 'up');
    regionConnect('v15_gaza_port', 'levant_caesarea', 'カエサレア・マリティマ（海沿いの道）', 'down');
    regionConnect('v15_gaza_port', 'levant_petra', 'ペトラ（香料の道）', 'left');
    regionConnect('levant_aelia', 'levant_caesarea', 'カエサレア・マリティマへの道', 'right');
  }

  // ------------------------------------------------------------ Origen's library, Daphne, Siwa, Scetis and the Koma road
  Object.assign(SRC, {
    eus616: {title: 'エウセビオス『教会史』6.16（BKV英訳）', url: 'https://bkv.unifr.ch/works/cpg-3495/versions/the-church-history-of-eusebius/divisions/161'},
    eus626: {title: 'エウセビオス『教会史』6.26（BKV英訳）', url: 'https://bkv.unifr.ch/works/cpg-3495/versions/the-church-history-of-eusebius/divisions/171'},
    eus636: {title: 'エウセビオス『教会史』6.36（BKV英訳）', url: 'https://bkv.unifr.ch/works/cpg-3495/versions/the-church-history-of-eusebius/divisions/181'},
    caesLibWiki: {title: 'Wikipedia, Theological Library of Caesarea Maritima（ヒエロニュムス『著名者列伝』75の引用）', url: 'https://en.wikipedia.org/wiki/Theological_Library_of_Caesarea_Maritima'},
    strabo1626: {title: 'ストラボン『地理書』16.2.6（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/16B*.html'},
    ammian2212: {title: 'アンミアヌス・マルケリヌス『歴史』22.12.8, 22.13.1–3（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Ammian/22*.html'},
    hdt4181: {title: 'ヘロドトス『歴史』4.181（Godley訳, Perseids）', url: 'https://cts.perseids.org/read/greekLit/tlg0016/tlg001/perseus-eng2/4.181.1-4.181.4'},
    strabo1743: {title: 'ストラボン『地理書』17.1.43（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A3*.html'},
    siwaTemple: {title: 'C. H. Carter, Temple of Amun at Siwa（Digital Atlas of Egyptian Archaeology）', url: 'https://carte324.github.io/daea-fs18/sites/temple-of-amun-at-siwa/temple-of-amun-at-siwa.html'},
    siwaUniversalis: {title: 'Encyclopædia Universalis, Oasis égyptiennes, archéologie — l’oasis de Siouah', url: 'https://www.universalis.fr/encyclopedie/oasis-egyptiennes-archeologie/6-l-oasis-de-siouah/'},
    siwaWiki: {title: 'Wikipedia, Siwa Oasis', url: 'https://en.wikipedia.org/wiki/Siwa_Oasis'},
    strabo1723: {title: 'ストラボン『地理書』17.1.23（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A2*.html'},
    scetesWiki: {title: 'Wikipedia, Scetes（Wadi El Natrun）', url: 'https://en.wikipedia.org/wiki/Scetes'},
    vitaAntonii: {title: 'アタナシオス『アントニオス伝』1–10, 68（NPNF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/2811.htm'},
    antonyWiki: {title: 'Wikipedia, Anthony the Great', url: 'https://en.wikipedia.org/wiki/Anthony_the_Great'}
  });
  const doorNear = (zoneId, anchorId, target, title, label, spawn) => { const z = OVERWORLD_ZONES[zoneId], e = districtFindEntrance(z, anchorId); door(z, e.x, e.y, target, title, label, spawn); return e; };
  const ANTHONY_LOOK = {sex: 'm', skin: '#8a5a3e', hair: '#1b140e', hairStyle: 'short', beard: 'short', beardCol: '#1b140e', tunic: '#8f7f63', len: 'ankle', belt: '#3e2e20', mantle: {style: 'shawl', color: '#5f513d'}, head: 'none', props: ['staff']};

  function buildOrigenLibrary() {
    const LIB = '書庫の建物は遺構が確認されておらず、部屋の数と並び、書架と机の配置は推定です。人物・会話・試問は学習用の再構成です。';
    const ext = {parentZone: 'levant_caesarea', parentCity: 'levant_caesarea', cityNodeId: 'levant_caesarea', theme: 'levant', interiorKind: 'library', arch3d: 'hall', archStyle: 'mouseion',
      loreKind: 'カエサレアの書庫の記録', siteArtwork: null, badgeType: 'オリゲネスの書庫', siteScope: LIB, historyNote: LIB};
    const A = interiorZone('caes_library_hall', 'カエサレア — オリゲネスの書庫（閲覧の間）', '残された書物を読む部屋', rowsOk([
      '#######^^#######', '#S.S.S....S.S.S#', '#..............#', '#.TT..TT..TT...#', '#..............#', '#S............S#',
      '#..TT..TT..TT..#', '#S............S#', '#..............#', '#..............#', '#######vv#######']), {...ext, siteEntrance: true, exitLook: {v: 'door', '^': 'up'}});
    A.hint = '北の階段からヘクサプラの間へ。番人の試問に答えると通れます。南の扉から町へ戻れます。' + LIB;
    A.exits.up = {target: 'caes_library_hexapla', x: 7, y: 9};
    doorNear('levant_caesarea', 'levant_caesarea_library', 'caes_library_hall', 'オリゲネスの書庫', '書庫に入る', {x: 7, y: 9});
    lore(A, 'moved', 2, 9, 'stoneblock', 'アレクサンドリアからカエサレアへ', 'エウセビオス『教会史』6.26によれば、オリゲネスはアレクサンデル・セウェルス帝の第10年（231年ごろ）にアレクサンドリアを離れてカエサレアに移り、教理学校をヘラクラスに託した。', SRC.eus626, '231年ごろ');
    lore(A, 'jerome', 13, 9, 'columnbase', 'のちに図書館となる書物', 'ヒエロニュムス『著名者列伝』75によれば、パンフィロスはオリゲネスの著作の大部分を自ら写し、それらはカエサレアの図書館に保存されていた。アッダーの時代、これらの書物はまだパンフィロスの図書館になる前の姿である。', SRC.caesLibWiki, '3世紀後半〜4世紀の記述');
    for (const [x, y] of [[1, 2], [14, 2], [1, 8], [14, 8]]) prop(A, x, y, 'lamp', '灯明');
    challenger({
      id: 'site_caes_keeper', name: '書庫の番人 テオドシア', role: 'オリゲネスの書物を預かる女性（創作の人物）', sprite: 'oasis_healer', portrait: 'priest', rank: 'I', level: 20,
      label: '書庫の試問', accolade: '閲覧の間', type: '書物の記録', playerType: '釈義', theme: 'カエサレアへの移住とヘクサプラ',
      intro: '先生の書物は、読む人を選ばない。でも、写し方を知らない人には触らせないの。',
      stance: 'エウセビオスの記述にもとづいて、オリゲネスの移住と、聖書の訳を並べた仕事を説明する。',
      evidence: 'エウセビオス『教会史』6.26 と 6.16。',
      sources: [SRC.eus626, SRC.eus616],
      questions: [
        {q: 'エウセビオスによれば、オリゲネスがアレクサンドリアからカエサレアへ移ったのはいつごろか？', choices: ['アレクサンデル・セウェルス帝の第10年（231年ごろ）', 'デキウス帝の迫害のさなか（250年）', 'ハドリアヌス帝の時代'], answer: 0, hint: '教理学校をヘラクラスに託した年です。', explanation: '『教会史』6.26は、アレクサンデルの第10年にアレクサンドリアを離れたと記す。', label: 'エウセビオス『教会史』6.26', speech: 'まず、先生がこの町に来た年を。', src: 0},
        {q: 'オリゲネスは、ヘブライ語本文と複数のギリシア語訳をどのように並べたか？', choices: ['並行する欄に並べた（ヘクサプラ）', '一つの訳に混ぜて書き直した', '巻物ごとに別の町へ送った'], answer: 0, hint: '隣の部屋で見られます。', explanation: '『教会史』6.16によれば、彼は訳を並行する欄に並べてヘクサプラを作り、七十人訳と三つの訳を並べた短いテトラプラも作った。', label: 'エウセビオス『教会史』6.16', speech: '次に、先生の大きな本のことを。', src: 1},
        {q: '詩編のために加えられた訳の一つは、どこで見つかったとされるか？', choices: ['エリコの壺の中', 'アレクサンドリアの王宮', 'ローマの図書館'], answer: 0, hint: 'ヨルダン川に近い町です。', explanation: '『教会史』6.16は、詩編のヘクサプラに加えた訳の一つがエリコで壺の中から見つかったと伝える。', label: 'エウセビオス『教会史』6.16', speech: '最後に、思いがけない場所から出た写本を。', src: 1}],
      scene: {opening: '書架のあいだで、女が巻物の傷みを確かめていた。\n\n「テオドシアよ。先生が亡くなって何年もたつけれど、書物はここで読まれ続けているの。」',
        choices: [{id: 'teacher', label: 'オリゲネス先生のこと', reply: '会ったことはないの。わたしが知っているのは書物と、書物を読んだ人たちの話だけ。だから正確に読むことにしているの。', trust: 2},
          {id: 'east', label: '東の教えを運んでいる', reply: 'ここには色々な人が来るわ。ユダヤの学者も、ギリシアの哲学者も。あなたも、まず読んでから話してくれるとうれしい。', trust: 1},
          {id: 'pass', label: '奥へ行きたい', reply: '三つ答えて。年と、並べ方と、壺のことよ。', trust: 1}],
        closing: '三つ問うわ。'}
    }, A, [11, 2]);

    const B = interiorZone('caes_library_hexapla', 'カエサレア — ヘクサプラの間', 'ヘブライ語本文と諸訳を六つの欄に並べた大きな本', rowsOk([
      '#######^^#######', '#..............#', '#.S.S.S..S.S.S.#', '#..............#', '#.....TTTT.....#', '#.....TTTT.....#',
      '#..............#', '#.S.S.S..S.S.S.#', '#..............#', '#..............#', '#######vv#######']), {...ext, siteRequires: 'npc_site_caes_keeper', siteGateFrom: 'caes_library_hall', exitLook: {v: 'down', '^': 'up'},
        archExtras: [{kind: 'box', x: 7.5, y: .66, z: 4.5, w: 2.6, h: .08, d: 1.5, col: '#eadfc2'}, ...[0, 1, 2, 3, 4, 5].map(i => ({kind: 'box', x: 6.45 + i * .42, y: .745, z: 4.5, w: .3, h: .01, d: 1.2, col: i % 2 ? '#6a5a44' : '#4a3e2e'}))]});
    B.hint = 'ヘクサプラを開いた大机。北の階段から速記者の間へ、南の階段で閲覧の間へ戻れます。' + LIB;
    B.exits.down = {target: 'caes_library_hall', x: 7, y: 1};
    B.exits.up = {target: 'caes_library_scribes', x: 7, y: 9};
    lore(B, 'hexapla', 9, 6, 'stoneblock', '六つの欄', 'エウセビオス『教会史』6.16によれば、オリゲネスはヘブライ語を学んでヘブライ語の聖書を手に入れ、よく知られた訳のほかの訳も探し出し、それらをヘブライ語本文と並べて欄に分けて書いた（ヘクサプラ）。七十人訳と三つの訳を並べたテトラプラも作った。机の上の本の形は推定。', SRC.eus616, '3世紀前半');
    lore(B, 'jericho', 6, 6, 'columnbase', '壺の中の写本', '同じ箇所によれば、詩編のヘクサプラには第五・第六・第七の訳が加えられ、その一つはエリコで壺の中から見つかったという。オリゲネスは訳者のわからない訳については、どこで手に入れたかを書き添えた。', SRC.eus616, '3世紀前半');
    for (const [x, y] of [[5, 4], [10, 5], [1, 1], [14, 1]]) prop(B, x, y, 'lamp', '灯明');

    const C = interiorZone('caes_library_scribes', 'カエサレア — 速記者の間', '講話を書き取った速記者たちの机', rowsOk([
      '################', '#S.S.S.S.S.S.S.#', '#..............#', '#.T..T..T..T...#', '#..............#', '#.T..T..T..T...#',
      '#..............#', '#.....B..B.....#', '#..............#', '#..............#', '#######vv#######']), {...ext, exitLook: {v: 'down'}});
    C.hint = '書庫の奥。速記者の長の試問に答えると、書庫の探索を終えられます。南の階段でヘクサプラの間へ戻れます。' + LIB;
    C.exits.down = {target: 'caes_library_hexapla', x: 7, y: 1};
    lore(C, 'tachy', 13, 4, 'stoneblock', '六十歳を過ぎてから', 'エウセビオス『教会史』6.36によれば、オリゲネスは六十歳を過ぎてから、それまで許さなかった公の講話の速記を許した。ケルソス反駁8巻、マタイ福音書注解25巻なども書いた。', SRC.eus636, '3世紀中葉');
    lore(C, 'letters', 2, 8, 'columnbase', '百通の手紙', '同じ箇所によれば、フィリップス帝やその妻セウェラにあてた手紙も残り、エウセビオスは失われないよう百通ほどを集めて書物にまとめた。', SRC.eus636, '3世紀中葉の手紙（4世紀初めの収集）');
    challenger({
      id: 'site_caes_tachy', name: '速記者の長 アンブロシオン', role: '講話を書き取った速記者の長（創作の人物）', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 22,
      label: '書庫の試問', accolade: 'カエサレアの書庫', type: '書物の記録', playerType: '釈義', theme: '速記・手紙・パンフィロス',
      intro: '話された言葉は消える。書き取られた言葉は、読む人の前に残る。',
      stance: 'エウセビオスとヒエロニュムス、近年の研究にもとづいて、書物が残された経緯を述べる。',
      evidence: 'エウセビオス『教会史』6.36、ヒエロニュムス『著名者列伝』75、Hartog (2021)。',
      sources: [SRC.eus636, SRC.caesLibWiki, SRC.hartog],
      questions: [
        {q: 'オリゲネスが公の講話の速記を許したのは、何歳を過ぎてからか？', choices: ['六十歳', '三十歳', '八十歳'], answer: 0, hint: '晩年のことです。', explanation: '『教会史』6.36.1は、六十歳を過ぎてから速記者に講話を記録させたと書く。', label: 'エウセビオス『教会史』6.36', speech: 'まず、わたしたちの仕事が始まった時を。', src: 0},
        {q: 'ヒエロニュムスによれば、オリゲネスの著作の大部分を自ら写したのは誰か？', choices: ['パンフィロス', 'エウセビオス', 'ヘラクラス'], answer: 0, hint: 'のちにこの書庫を図書館にした司祭です。', explanation: 'ヒエロニュムス『著名者列伝』75は、パンフィロスがオリゲネスの著作の大部分を自ら写し、それがカエサレアの図書館に保存されていると書く。', label: 'ヒエロニュムス『著名者列伝』75', speech: '次に、この書物を写す人の名を。', src: 1},
        {q: 'のちのカエサレアの図書館の核となったのは何か？', choices: ['オリゲネスの蔵書', '王宮の文書庫', '劇場の台本'], answer: 0, hint: 'この部屋に並ぶ書物です。', explanation: 'Hartog は、パンフィロスが管理した図書館がオリゲネスの蔵書に根ざしていたことを論じる。', label: 'Hartog (2021)', speech: '最後に、この書物の行く末を。', src: 2}],
      scene: {opening: '机の上で、男が蝋板の記号を清書していた。\n\n「アンブロシオンだ。速記の記号は、書いた本人にしか読めないこともある。だから、すぐに清書するのさ。」',
        choices: [{id: 'how', label: '速記はどうやるの？', reply: '言葉の頭だけを記号で書き、あとで文に起こす。聞き違いがあれば、話した人に確かめる。', trust: 2},
          {id: 'future', label: 'この書物はずっと残る？', reply: '写す人がいる限りは。一つの写しが失われても、別の町の写しが残るようにしておくことだ。', trust: 1},
          {id: 'pass', label: '試問を受けたい', reply: '速記と、写した人と、図書館のことだ。', trust: 1}],
        closing: '三つ問おう。'}
    }, C, [8, 8]);
  }

  function buildDaphne() {
    const D_SCOPE = 'アポロン神殿の位置・平面・寸法は確かめられておらず、ゲームの神殿と像は推定による復元です。木立・泉の配置も模式表現です。';
    const ant = OVERWORLD_ZONES.levant_antioch;
    const dRec = rec(ant, 'daphne', 5, 1, '郊外のダフネへ', 'ストラボン『地理書』16.2.6によれば、ダフネはアンティオキアから40スタディオンの所にあり、周囲80スタディオンの木立の中に、アポロンとアルテミスの神殿と避難所（アシュロン）があった。アンティオキアの人々が祭りに集う場所だった。', SRC.strabo1626, '前1世紀末の記述', 'temple');
    const rows = rowsOk(['RRRRRR.::.RRRRRR', 'GG..T.....T...GG', 'G.~~..T..T..~~.G', 'G.~~........~~.G', 'GT....T..T....TG', 'G..............G',
      'GT.T..~~~~..T.TG', 'G.....~~~~.....G', 'G..T........T..G', 'GT............TG', 'GGGGGG.vv.GGGGGG']);
    const z = districtZone('antioch_daphne', 'levant_antioch', 'ダフネ — アポロンの木立', '泉の湧く木立と、アポロンの神殿', rows, {camYaw: 0, camPitch: .34, badgeType: 'ダフネの聖域', siteArtwork: null,
      archaeologyCaption: '神殿の平面と大きさは推定 · 位置関係は文献に基づく', siteEvidence: '記録の内容は示した史料の要約です。' + D_SCOPE});
    z.localMap.limit = D_SCOPE + ' 人物・会話・試問は学習用の再構成です。';
    z.hint = '北のアポロン神殿の正面から中に入れます。南の道からアンティオキアへ戻れます。' + D_SCOPE;
    enterFrom('levant_antioch', dRec, z, 'ダフネ', 'ダフネの木立へ歩く');
    door(z, 7, 0, 'daphne_cella', 'アポロン神殿の扉', '神殿に入る', {x: 7, y: 9});
    door(z, 8, 0, 'daphne_cella', 'アポロン神殿の扉', '神殿に入る', {x: 8, y: 9});
    record(z, 'grove', 2, 5, '周囲80スタディオンの木立', 'ストラボンは、ダフネの大きな木立には泉の流れが通い、その中央にアポロンとアルテミスの神殿と避難所があると書く。ゲームの木立は糸杉と月桂樹の模式表現。', SRC.strabo1626, '前1世紀末の記述', 'stoneblock');
    record(z, 'castalia', 12, 8, 'ふさがれたカスタリアの泉', 'アンミアヌス『歴史』22.12.8によれば、ハドリアヌスは予言のカスタリアの泉を石でふさぎ、自分が受けた予言を他の者が求められないようにした。のちにユリアヌスがこれを開こうと考えた。', SRC.ammian2212, '2世紀の出来事（4世紀後半の記述）', 'stoneblock');
    talker(z, 'pilgrim', '祭りの客 カリスト', 'oasis_healer', [5, 5], '町から歩いてきたの。木陰と泉があるから、夏はここに来る人が多いのよ。', [
      ['神殿について聞く', '中にはとても大きなアポロンの像があるの。見上げると首が痛くなるわ。'],
      ['泉について聞く', '昔、予言を告げた泉があったけれど、ふさがれてしまったと聞くわ。'],
      ['別れを告げる', '帰りは南の道よ。日が暮れる前に町に着けるわ。']]);

    const C = interiorZone('daphne_cella', 'ダフネ — アポロン神殿の内陣', 'オリンピアのゼウス像に並ぶ大きさの像', rowsOk([
      '################', '####........####', '####...BB...####', '####...BB...####', '####........####', '####.O....O.####',
      '####........####', '####.O....O.####', '####........####', '####........####', '#######vv#######']), {parentZone: 'antioch_daphne', parentCity: 'levant_antioch', cityNodeId: 'levant_antioch', theme: 'levant', interiorKind: 'temple',
        badgeType: 'アポロン神殿の内部', arch3d: 'hall', archStyle: 'palmyra', columnH: 6.2, siteEntrance: true, exitLook: {v: 'door'}, camPitch: .88, camDist: 11.5, loreKind: 'ダフネの記録', siteArtwork: null, siteScope: D_SCOPE,
        archExtras: [
          {kind: 'box', x: 7.5, y: .42, z: 2.5, w: 1.6, h: 3.4, d: 1.2, col: '#d9cfb8'}, {kind: 'box', x: 7.5, y: 3.82, z: 2.5, w: 1.3, h: 1.7, d: .9, col: '#e6ddca'},
          {kind: 'box', x: 7.5, y: 5.52, z: 2.5, w: .55, h: .7, d: .55, col: '#e9e1cf'}, {kind: 'box', x: 7.5, y: 6.22, z: 2.5, w: .7, h: .12, d: .7, col: '#c9a45a'},
          {kind: 'box', x: 6.6, y: 3.4, z: 2.55, w: .32, h: 1.6, d: .32, col: '#e6ddca'}, {kind: 'box', x: 8.45, y: 3.6, z: 2.6, w: .45, h: 1.2, d: .2, col: '#c9a45a'},
          {kind: 'box', x: 7.5, y: 1.4, z: 3.12, w: 1.5, h: .1, d: .05, col: '#c9a45a'}]});
    C.hint = '奥に大きなアポロンの像。南の扉から木立へ戻れます。' + D_SCOPE;
    lore(C, 'statue', 5, 4, 'stoneblock', 'ゼウス像に並ぶ大きさ', 'アンミアヌス『歴史』22.13.1によれば、ダフネのアポロン神殿はアンティオコス・エピファネスが建て、その像はオリンピアのゼウス像と同じ大きさだった。ゲームの像の姿勢と装いは推定。', SRC.ammian2212, '前2世紀の建設（4世紀後半の記述）');
    lore(C, 'fire', 10, 8, 'columnbase', '後の時代の火災', '同じ箇所によれば、10月22日、突然の火事がこの神殿を焼いた。ユリアヌス帝がアンティオキアにいた362年のことで、アッダーの時代より後の出来事である。', SRC.ammian2212, '362年（アッダーの時代より後）');
    for (const [x, y] of [[5, 1], [10, 1], [5, 9], [10, 9]]) prop(C, x, y, 'lamp', '灯明');
    challenger({
      id: 'site_daphne_priest', name: 'アポロンの神官 セレウコス', role: 'ダフネのアポロン神殿の神官（創作の人物）', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'I', level: 20,
      label: '聖域の試問', accolade: 'ダフネの木立', type: '聖域の記録', playerType: '伝承', theme: '木立・泉・像',
      intro: '神の家に入った者には、この聖域のことを語ってもらう。',
      stance: 'ストラボンとアンミアヌスの記述にもとづいて、ダフネの聖域を説明する。',
      evidence: 'ストラボン『地理書』16.2.6、アンミアヌス『歴史』22.12.8, 22.13.1。',
      sources: [SRC.strabo1626, SRC.ammian2212],
      questions: [
        {q: 'ストラボンによれば、ダフネはアンティオキアからどれほどの距離にあったか？', choices: ['40スタディオン', '4スタディオン', '400スタディオン'], answer: 0, hint: '歩いて半日もかかりません。', explanation: 'ストラボン16.2.6は、ダフネがアンティオキアの40スタディオン上手にあると書く。', label: 'ストラボン『地理書』16.2.6', speech: 'まず、町からの道のりを。', src: 0},
        {q: 'アンミアヌスによれば、カスタリアの泉を石でふさいだのは誰か？', choices: ['ハドリアヌス', 'アウグストゥス', 'セレウコス1世'], answer: 0, hint: '自分の受けた予言を、他の者に知られたくなかった皇帝です。', explanation: 'アンミアヌス22.12.8は、ハドリアヌスが予言の泉を石でふさいだと記す。', label: 'アンミアヌス『歴史』22.12.8', speech: '次に、黙った泉のことを。', src: 1},
        {q: 'この神殿の像は、何と同じ大きさだったとされるか？', choices: ['オリンピアのゼウス像', 'ロドスの巨像', 'アテナイのアテナ像'], answer: 0, hint: 'ペイディアスの名高い像です。', explanation: 'アンミアヌス22.13.1は、像がオリンピアのゼウス像に等しい大きさだったと書く。', label: 'アンミアヌス『歴史』22.13.1', speech: '最後に、いま見上げている像を。', src: 1}],
      scene: {opening: '大きな像の足もとで、神官が香炉の灰を払っていた。\n\n「セレウコスだ。この神は、町の人々が祭りに集う神だ。外から来た人には、まず木立と泉の話をしよう。」',
        choices: [{id: 'god', label: 'なぜここにアポロンが？', reply: '神に追われたダフネが月桂樹に変わった場所だと、町の人々は語る。物語は物語として、ここが古くからの聖域であることは確かだ。', trust: 2},
          {id: 'spring', label: '予言の泉は？', reply: 'ふさがれたままだ。予言を一人の皇帝のものにしようとした、と言う者もいる。', trust: 1},
          {id: 'pass', label: '試問を受けたい', reply: '道のりと、泉と、像のことだ。', trust: 1}],
        closing: '三つ問おう。'}
    }, C, [7, 5]);
  }

  function buildSiwa() {
    const S_SCOPE = '地図はオアシスの泉・塩湖・岩山の位置関係を縮約した探索図です。託宣所の神殿の平面は記録に基づく構成で、寸法と岩山の高さは推定です。アッダーがシーワを訪れたことを示す史料はありません。';
    const siwa = makeRegionZone('siwa_oasis', 'シーワ・オアシス', 'アンモンの託宣所と泉の島', rowsOk([
      'RRRRRRRRRRRRRRRR', 'RRR..G..RRRR.GGR', 'RR..GG..RRRR..GR', 'R...G...:RR:...R', 'R.GG....:..:.GGR', '<::::::::::::..R',
      'R.GG..##.......R', 'R.GG..##.....~~R', 'R....GG.....~~~R', 'R~~~~~~......~~R', 'RRRRRRRRvRRRRRRR']), 'egypt_delta');
    registerExplorationSite({id: 'siwa_oasis', name: 'シーワ・オアシス', ancientName: 'Ammonion / Siwa（Sekhet-imit）', region: 'リビア砂漠のオアシス', lat: 29.2, lng: 25.52, mapLabel: 'シーワ', mapDx: -16, mapDy: 10,
      mapNote: '副探索地域。アンモンの託宣所のあるオアシス。泉・塩湖・岩山の位置関係を縮約した探索図です。',
      historyDesc: 'アンモン（ゼウス・アンモン）の託宣で知られたオアシス。アマシスの時代の神殿が岩山アグルミの上に立ち、前331年にはアレクサンドロスが訪れた。ストラボンの時代には託宣はほとんど顧みられなくなっていた。' + S_SCOPE,
      title: SRC.strabo1743.title, url: SRC.strabo1743.url, note: '託宣所の衰えとアレクサンドロスの訪問。', sourceTitle: SRC.strabo1743.title, sourceUrl: SRC.strabo1743.url, sources: [{...SRC.strabo1743, note: '託宣所'}]},
      siwa, {mode: 'oasis', wall: '#c4a983', roof: '#cdb58e', earth: '#c9b38d', stone: '#d2bf98', accent: '#6f8a5a', material: 3, terrain: 'desert'});
    Object.assign(siwa, {battleBg: 'egypt', badgeType: 'リビア砂漠の副探索', archaeologyCaption: '副探索 · 泉・塩湖・岩山の相対関係を縮約した模式図', hint: '岩山アグルミの上に託宣所。西の出口はリビア海岸の道（アレクサンドリア方面）へ、南の出口は西方砂漠のオアシス路（ケリス方面）へ。' + S_SCOPE});
    siwa.detailProps = [{kind: 'basket', x: 3.4, y: 4.2, scale: .6}, {kind: 'amphora', x: 11.4, y: 6.2, scale: .6}];
    siwa.camPitch=.62;siwa.camDist=16.8;siwa.camYaw=-.13;
    report.zones.push('siwa_oasis');
    rec(siwa, 'aghurmi', 9, 4, '岩山アグルミの託宣所へ', '託宣所の神殿は、オアシスの中の小さな自然の台地アグルミの上に立つ。神殿はアマシスの時代に建て替えられてエジプト風に整えられ、アレクサンドロスが訪れたのもこことされるが、その痕跡は現地に残っていない。', SRC.siwaUniversalis, '前6世紀の神殿', 'temple');
    rec(siwa, 'sun', 13, 6, '太陽の泉', 'ヘロドトス『歴史』4.181によれば、アンモン人はテーベから10日の旅程の所に住み、牡羊の頭をしたテーベのゼウスを祀った。そこの泉は夜明けにぬるく、正午にもっとも冷たく、真夜中にもっとも熱くなり、「太陽の泉」と呼ばれた。ゲームの泉の位置は模式表現。', SRC.hdt4181, '前5世紀の記述');
    rec(siwa, 'decline', 4, 6, '顧みられなくなった託宣', 'ストラボン『地理書』17.1.43によれば、かつて重んじられた託宣所は、彼の時代にはほとんど見捨てられていた。ローマ人がシビュラの予言やエトルリアの占いで満足していたからだという。アッダーの時代には、さらに二世紀半が過ぎている。', SRC.strabo1743, '前1世紀末の記述');
    rec(siwa, 'mawta', 2, 2, '死者の山', 'オアシスにはジャバル・アル＝マウタ（死者の山）と呼ばれる、ローマ時代を含む岩窟墓の墓地がある。', SRC.siwaWiki, 'ローマ時代を含む墓地');
    person(siwa, 'farmer', 'なつめ椰子の農夫 アマステ', 'oasis_healer', [6, 3], '泉の水を順番に畑へ回すんだ。順番を守らないと、喧嘩になる。', [
      ['泉について聞く', '昼にいちばん冷たくなる泉があると、昔の人は言ったそうだ。わしは冷たいと思ったことはないがね。'],
      ['託宣所について聞く', '昔は遠くの王さまも来たというが、今は祭りの日ぐらいだ。神官もずいぶん少なくなった。'],
      ['別れを告げる', '砂漠を行くなら、水袋を一つ多めに持っていきな。']]);
    person(siwa, 'salt', '塩採りの娘 タシト', 'oasis_healer', [10, 8], '塩湖の縁で、固まった塩を割って集めているの。', [
      ['塩をどうするの？', '袋に詰めて、隊商に渡すの。神殿のお供えにも使うのよ。'],
      ['アレクサンドロスの話', 'ずっと昔の王さまね。砂嵐で道に迷ったとき、鳥が道を教えたって、おばあさんが話してくれた。'],
      ['別れを告げる', '気をつけて。日が高いうちは、岩山の影で休むといいわ。']]);
    regionConnect('alexandria', 'siwa_oasis', 'シーワ・オアシス（アンモンの託宣所）', 'left');
    regionConnect('kellis', 'siwa_oasis', 'シーワ・オアシス（砂漠の道）', 'down');

    const O = interiorZone('siwa_oracle', 'シーワ — アンモンの託宣所', '中庭、二つの広間、聖所と細い通路', rowsOk([
      '################', '####.....#.#####', '####..N..#.#####', '####.....#.#####', '######..##.#####', '####.......#####',
      '####.......#####', '######..########', '###..........###', '###..........###', '#######vv#######']), {parentZone: 'siwa_oasis', parentCity: 'siwa_oasis', cityNodeId: 'siwa_oasis', theme: 'egypt_delta', interiorKind: 'temple',
        surveyedCourt:'siwa', wallH:2.30, badgeType: '託宣所の内部', arch3d: 'hall', archStyle: 'egypt', columnH: 3.2, siteEntrance: true, exitLook: {v: 'door'}, loreKind: 'シーワの記録', siteArtwork: null,
        siteScope: '中庭・二つの広間・聖所・右側の細い通路という構成は記録に基づきますが、寸法と細部は推定です。人物・会話・試問は学習用の再構成です。'});
    O.hint = '中庭から二つの広間を抜けて聖所へ。聖所の右に細い通路があります。南の扉から岩山を下ります。';
    O.camPitch=.50; O.camDist=13.4; O.camYaw=-.04;
    (siwa.districtDoors ||= []).push({x:10,y:4,target:'siwa_oracle',title:'託宣所の門',label:'託宣所に入る',spawn:{x:7,y:9},fixedEntrance:true});
    lore(O, 'plan', 4, 8, 'stoneblock', '中庭と二つの広間', '神殿は開いた中庭から二つの広間へ続き、二つ目の広間に神託が下されたと考えられる聖所がある。聖所の左には大きな部屋がある。', SRC.siwaTemple, '前6世紀の神殿');
    lore(O, 'corridor', 10, 5, 'columnbase', '聖所の右の細い通路', '聖所の右側には、とても細い通路が沿っている。考古学者アフマド・ファフリーは、ここが神官が姿を見せずに神託を語る場所だったのではないかと考えた。', SRC.siwaTemple, '解釈は推測');
    lore(O, 'alexander', 11, 8, 'stoneblock', '王だけが入った', 'ストラボン17.1.43はカリステネスの記述を引き、王だけがふだんの服装のまま神殿に入り、答えは言葉ではなくうなずきとしるしで与えられ、預言者は王をゼウスの子と呼んだと伝える。ストラボンはこれらを追従の脚色とみなしている。', SRC.strabo1743, '前331年の出来事（前1世紀末の記述）');
    for (const [x, y] of [[4, 5], [10, 6], [3, 9], [12, 9]]) prop(O, x, y, 'lamp', '灯明');
    challenger({
      id: 'site_siwa_prophet', name: 'アンモンの預言者 パシス', role: '託宣所に残る預言者（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 22,
      label: '託宣の試問', accolade: 'アンモンの聖所', type: '託宣の記録', playerType: '伝承', theme: '泉・託宣・王の訪問',
      intro: '問いを持って来たのなら、まず神の家のことを知ってからにしなさい。',
      stance: 'ヘロドトスとストラボンの記述を区別し、託宣所の盛衰を語る。',
      evidence: 'ヘロドトス『歴史』4.181、ストラボン『地理書』17.1.43。',
      sources: [SRC.hdt4181, SRC.strabo1743],
      questions: [
        {q: 'ヘロドトスによれば、アンモン人が祀ったテーベのゼウスの像はどんな姿だったか？', choices: ['牡羊の頭', '鷹の頭', '獅子の頭'], answer: 0, hint: 'アメン神の聖獣です。', explanation: 'ヘロドトス4.181は、アンモン人が牡羊の頭をしたテーベのゼウスを祀ったと書く。', label: 'ヘロドトス『歴史』4.181', speech: 'まず、この神の姿を。', src: 0},
        {q: '「太陽の泉」がもっとも冷たくなるのはいつか？', choices: ['正午', '夜明け', '真夜中'], answer: 0, hint: '人々はその時に畑へ水を引いた。', explanation: 'ヘロドトスは、泉が正午にもっとも冷たく、真夜中にもっとも熱いと伝える。', label: 'ヘロドトス『歴史』4.181', speech: '次に、オアシスの泉を。', src: 0},
        {q: 'ストラボンによれば、彼の時代に託宣所が顧みられなくなった理由は？', choices: ['ローマ人がシビュラの予言やエトルリアの占いで満足したから', '神殿が砂に埋もれたから', 'アレクサンドロスが託宣を禁じたから'], answer: 0, hint: 'ローマ人の好みの変化です。', explanation: 'ストラボン17.1.43は、ローマ人がシビュラの託宣やエトルリアの占いに満足していたため、託宣所はほとんど見捨てられていたと書く。', label: 'ストラボン『地理書』17.1.43', speech: '最後に、この家が静かになった理由を。', src: 1}],
      scene: {opening: '聖所の前で、白い衣の男が灯明の芯を切っていた。\n\n「パシスだ。昔は王たちがこの戸口に立った。今は、ときどき旅の者が来るだけだ。」',
        choices: [{id: 'oracle', label: 'いまも神託を？', reply: '祭りの日には神の舟を担ぎ、人々の問いに答える。だが遠くの王が使いを送ってくることは、もうない。', trust: 2},
          {id: 'corridor', label: '横の細い通路は？', reply: '神官だけが通る道だ。そこで何をするかは、神の家の外の者には言えない。', trust: 1},
          {id: 'pass', label: '試問を受けたい', reply: '神の姿と、泉と、この家の今を聞こう。', trust: 1}],
        closing: '三つ問おう。'}
    }, O, [8, 3]);
  }

  function buildScetis() {
    const K_SCOPE = '地図はナトロンの湖と採取場の位置関係を縮約した探索図です。修道者の定住（330年ごろ以降）より前の、3世紀の谷として表しています。';
    const sc = makeRegionZone('scetis', 'スケティス（ナトロンの谷）', 'ワディ・ナトルーンの塩の湖', rowsOk([
      'RRRRRRRRRRRRRRRR', 'R..~~~~...~~~..R', 'R.~~~~~~..~~~~.R', 'R..~~~~....~~..R', 'R......##......R', '<::::::::::::::>',
      'R...##.....##..R', 'R.~~~~.....~~~.R', 'R~~~~~~...~~~~~R', 'R.~~~~.....~~..R', 'RRRRRRRRRRRRRRRR']), 'desert');
    registerExplorationSite({id: 'scetis', name: 'スケティス', ancientName: 'Skētis / Wadi El Natrun', region: 'デルタ西方の窪地', lat: 30.39, lng: 30.35, mapLabel: 'スケティス', mapDx: -14, mapDy: -10,
      mapNote: '副探索地域。ナトロンを産する窪地の湖。3世紀の谷として表し、修道者の定住（330年ごろ以降）は含みません。',
      historyDesc: 'デルタの西にある海面下の窪地で、湖からナトロン（天然ソーダ）が採れた。ミイラ作りやファイアンス、のちのローマ時代のガラス作りに用いられた。修道者がこの谷に住み始めるのは330年ごろ以降で、アッダーの時代にはまだナトロンの谷だった。' + K_SCOPE,
      title: SRC.scetesWiki.title, url: SRC.scetesWiki.url, note: '湖とナトロン、修道者の定住の年代。', sourceTitle: SRC.scetesWiki.title, sourceUrl: SRC.scetesWiki.url, sources: [{...SRC.scetesWiki, note: 'ナトロンの谷'}]},
      sc, {mode: 'oasis', wall: '#c9b896', roof: '#d5c6a3', earth: '#cbb995', stone: '#ddd0b0', accent: '#8a6d7a', material: 3, terrain: 'desert'});
    Object.assign(sc, {battleBg: 'egypt', badgeType: 'デルタ西方の副探索', archaeologyCaption: '副探索 · ナトロンの湖と採取場の相対関係を縮約した模式図', hint: '湖の縁でナトロンが採られています。東西の出口はどちらもデルタ西縁の街道へ通じます（北へ進めばアレクサンドリア、南へ進めばメンフィス）。' + K_SCOPE});
    sc.detailProps = [{kind: 'basket', x: 6.4, y: 3.6, scale: .6}, {kind: 'crate', x: 9.6, y: 6.4, scale: .6}, {kind: 'stoneblock', x: 3.6, y: 4.4, scale: .5}];
    report.zones.push('scetis');
    rec(sc, 'strabo', 7, 3, '二つのナトロンの床', 'ストラボン『地理書』17.1.23によれば、モメンフィスの上手に二つの大きなナトロンの床があり、非常に多くのナトロンを産した。近くのニトリオテス州ではサラピスが敬われ、エジプトで唯一、羊を犠牲に捧げる人々だった。古代の「ニトロン」は天然の炭酸ナトリウムを指す。', SRC.strabo1723, '前1世紀末の記述');
    rec(sc, 'natron', 11, 4, 'ナトロンの用途', '谷のアルカリ性の湖は、古代エジプト人にミイラ作りとファイアンスのためのナトロンを供給し、のちのローマ人はガラス作りの融剤として用いた。', SRC.scetesWiki, '古代エジプト〜ローマ時代');
    rec(sc, 'lakes', 4, 6, '赤みを帯びた青い湖', '窪地は海面下23 mにあり、12の湖が合わせて10 km²、平均の深さはわずか2 mほど。ナトロンが溶け込み、湖は赤みを帯びた青に見える。', SRC.scetesWiki, '現在の地形');
    rec(sc, 'later', 12, 6, 'この谷ののちの歴史', 'この谷に修道者が住み始めるのは、エジプトのマカリオスが330年ごろに訪れてからで、アッダーの時代より70年ほど後のことである。ゲームのスケティスは、その前のナトロンの谷として表している。', SRC.scetesWiki, '330年ごろ以降（アッダーの時代より後）');
    person(sc, 'carrier', 'ナトロン運びの若者 パノス', 'oasis_healer', [5, 4], '固まった塩をろばに積んで、川沿いの町まで運ぶんだ。', [
      ['何に使うの？', '布を洗ったり、ガラスを作る職人に売ったり。昔は死んだ人を清めるのに使ったそうだ。'],
      ['ここに住む人は？', '採取の季節に来る者ばかりさ。水はしょっぱいし、ずっと住むような所じゃない。'],
      ['別れを告げる', '湖の縁はぬかるむから気をつけて。']]);
    challenger({
      id: 'site_natron', name: 'ナトロン採りの親方 オンノフリス', role: 'ナトロンの採取場を仕切る親方（創作の人物）', sprite: 'pattig', portrait: 'priest', rank: 'I', level: 20,
      label: '谷の試問', accolade: 'ナトロンの谷', type: '産物の記録', playerType: '伝承', theme: 'ナトロンの床・州・用途',
      intro: 'この谷の塩を運ぶなら、塩のことを知っておけ。',
      stance: 'ストラボンの記述と、窪地の湖についての記録を区別して語る。',
      evidence: 'ストラボン『地理書』17.1.23、Wikipedia「Scetes」。',
      sources: [SRC.strabo1723, SRC.scetesWiki],
      questions: [
        {q: 'ストラボンによれば、モメンフィスの上手には何があったか？', choices: ['二つの大きなナトロンの床', '大きな銅山', 'ピラミッドの群れ'], answer: 0, hint: 'この谷の産物です。', explanation: 'ストラボン17.1.23は、二つの非常に大きなナトロンの床があると書く。', label: 'ストラボン『地理書』17.1.23', speech: 'まず、昔の地理書の記述を。', src: 0},
        {q: '近くのニトリオテス州の人々の珍しい習慣は？', choices: ['エジプトで唯一、羊を犠牲に捧げた', '牛を食べなかった', '神殿を持たなかった'], answer: 0, hint: '家畜にかかわる習慣です。', explanation: 'ストラボンは、この州でサラピスが敬われ、エジプトで唯一羊を犠牲にする人々だったと書く。', label: 'ストラボン『地理書』17.1.23', speech: '次に、この辺りの人々の習わしを。', src: 0},
        {q: 'ローマ人は谷のナトロンを何に用いたか？', choices: ['ガラス作りの融剤', '船の帆の染料', '道の舗装'], answer: 0, hint: '透きとおった器を作る仕事です。', explanation: '谷のナトロンは、古代エジプトではミイラ作りとファイアンスに、ローマ人はガラス作りの融剤に用いた。', label: 'Wikipedia, Scetes', speech: '最後に、この塩の行き先を。', src: 1}],
      scene: {opening: '白く固まった湖の縁で、男が鍬を肩にかけて振り向いた。\n\n「オンノフリスだ。旅の者がこんな所に何の用だ？　ここには塩と蠅と風しかないぞ。」',
        choices: [{id: 'quiet', label: '静かな谷ですね', reply: '静かすぎて、人が住む所じゃない。だが、いつかこういう静けさを求めて来る者もいるかもしれんな。', trust: 2},
          {id: 'trade', label: '塩はどこへ？', reply: '川沿いの町と、アレクサンドリアの工房だ。ガラス職人がいい値で買ってくれる。', trust: 1},
          {id: 'pass', label: '試問を受けたい', reply: '昔の地理書と、州の習わしと、塩の行き先だ。', trust: 1}],
        closing: '三つ問おう。'}
    }, sc, [8, 6]);
    regionConnect('alexandria', 'scetis', 'スケティス（ナトロンの谷）', 'left');
    regionConnect('memphis', 'scetis', 'スケティス（ナトロンの谷）', 'right');
  }

  function buildKomaRoad() {
    const R_SCOPE = 'リュコポリスからナルムティスへ向かう長い道のりを、コマ村（現在のベニ・スエフ付近）の周辺に縮約した街道図です。村と墓地の配置は模式表現で、アントニオスの場面の年代は『アントニオス伝』からの推定です。';
    const lyc = OVERWORLD_ZONES.lycopolis, nar = OVERWORLD_ZONES.narmouthis;
    const r = makeRegionZone('road_koma', 'ナイル西岸の街道 — コマ村付近', '現在のベニ・スエフ付近、砂漠の縁の村と墓地', rowsOk([
      'RR..GG.^GGG.~~~~', 'R...GG.:GGG.~~~~', 'R..##..:..##.~~~', 'R..##..:..##.~~~', 'R......:.....~~~', 'R.RR...:..GG.~~~',
      'RRRR...:..GG..~~', 'RRR....:.....~~~', 'R...GG.:.GG..~~~', 'R...GG.:.GG.~~~~', 'RR....Gv.GG.~~~~']), 'egypt_delta');
    Object.assign(r, {parentCity: 'lycopolis', cityNodeId: 'lycopolis', isDistrict: true, connectingRoute: true, battleBg: 'egypt', badgeType: '旅路・自由探索', archaeologyRevision: 15,
      archaeologyCaption: 'ナイル西岸の街道 · コマ村付近（現ベニ・スエフ）を縮約', hint: '北の出口はナルムティスへ、南の出口はリュコポリスへ。西の砂漠の縁に古い墓地があります。' + R_SCOPE,
      localMap: {revision: 15, northUp: true, note: 'リュコポリスとナルムティスのあいだの長い道のりを、コマ村の周辺に縮約した図。', limit: R_SCOPE, features: []}});
    OVERWORLD_ZONES.road_koma = r; report.zones.push('road_koma');
    r.detailProps = [{kind: 'reedmat', x: 9.4, y: 4.4, scale: .6}, {kind: 'amphora', x: 5.6, y: 8.4, scale: .6}];
    // the road takes the place of the direct way north from Lycopolis
    r.exits.up = {...lyc.exits.up}; r.exits.down = {...nar.exits.down};
    lyc.exits.up = {target: 'road_koma', x: 7, y: 9};
    nar.exits.down = {target: 'road_koma', x: 7, y: 1};
    rec(r, 'koma', 9, 4, 'コマ村', 'アントニオスは251年ごろ、コマの村に生まれた。両親を亡くしたのち、270年ごろに荒れ野へ出たとされる。主な史料はアレクサンドリアのアタナシオスが360年ごろに書いた『アントニオス伝』である。', SRC.antonyWiki, '3世紀後半');
    rec(r, 'gospel', 5, 3, '「持っているものを売りなさい」', '『アントニオス伝』2によれば、両親を亡くしたのは18歳か20歳のころで、まだ幼い妹が一人いた。教会で福音書の言葉を聞いた彼は、家の土地（英訳で「三百エーカー」）を村人に与え、残りの財産も貧しい人々に分けた。', SRC.vitaAntonii, '270年ごろ');
    const tombs = rec(r, 'tombs', 4, 7, '村から離れた墓地', '『アントニオス伝』8によれば、アントニオスは村から離れた墓へ移り、ひとりの友人に、ときどきパンを運んでもらうよう頼んで、墓の中に閉じこもった。', SRC.vitaAntonii, '270年代〜280年代（年代は推定）', 'temple');
    person(r, 'farmer', '麦を刈る女 タエシス', 'oasis_healer', [9, 7], '今年は水がよく来たから、麦の背が高いの。', [
      ['村の若者のこと', '畑をみんな人にやって、墓の方へ行ってしまった若い人がいるの。変わり者だって言う人もいるけど、悪口は聞かないわ。'],
      ['墓地について聞く', '砂漠の縁の古いお墓よ。夜はだれも近づかない。'],
      ['別れを告げる', '北へ行くなら、運河の橋を渡ってね。']]);
    person(r, 'elder', '村の老人 パモン', 'pattig', [6, 4], 'あの若者は、隣村の年寄りの修行者のところへ通っていたよ。手を動かして働き、残りは祈っていた。', [
      ['どんな若者？', '読み書きはしなかったが、聞いた言葉はよく覚えていた。働いて得たものは、自分のパンと困っている人に分けていたな。'],
      ['妹はどうしたの？', '信頼できるおとめたちの家に預けたと聞いた。'],
      ['別れを告げる', '墓へ行くのなら、無理に戸を叩くんじゃないぞ。']]);

    const T_SCOPE = '墓地の回廊と部屋の構成は推定です。『アントニオス伝』の場面を、年代を推定してゲームの中に置いています。';
    const A = interiorZone('koma_tombs', 'コマ村の墓地 — 墓の回廊', '砂漠の縁の古い墓', rowsOk([
      '#######^^#######', '#.#.#.#..#.#.#.#', '#..............#', '#.##.##..##.##.#', '#..............#', '##.###....###.##',
      '#..............#', '#.##.##..##.##.#', '#..............#', '#..............#', '#######vv#######']), {parentZone: 'road_koma', parentCity: 'lycopolis', cityNodeId: 'lycopolis', theme: 'egypt_delta', interiorKind: 'tomb',
        badgeType: '墓地', arch3d: 'hall', archStyle: 'tomb', siteEntrance: true, exitLook: {v: 'door', '^': 'up'}, camPitch: .85, camDist: 10.5, loreKind: '『アントニオス伝』の記録', siteArtwork: null, siteScope: T_SCOPE});
    A.hint = '奥の階段から、アントニオスが籠る墓へ。戸口のそばの友人に話しかけましょう。南の出口から街道へ戻れます。' + T_SCOPE;
    A.exits.up = {target: 'koma_tomb_inner', x: 7, y: 9};
    doorNear('road_koma', tombs, 'koma_tombs', '墓地の入口', '墓地に入る', {x: 7, y: 9});
    lore(A, 'oldman', 2, 8, 'stoneblock', '隣村の老人', '『アントニオス伝』3によれば、隣村には若いころから独りで修行してきた老人がいて、アントニオスはその姿を手本にした。手で働き、得たものの一部をパンに、一部を困っている人に用い、ひそかに祈り続けた。', SRC.vitaAntonii, '270年ごろ');
    lore(A, 'beaten', 13, 8, 'columnbase', '墓の中の夜', '『アントニオス伝』8によれば、墓に籠ったアントニオスは悪霊に激しく打たれて口もきけずに倒れ、翌日パンを持ってきた友人が彼を村へ運んだ。アタナシオスの伝える場面で、ゲームでは墓の暗がりとしてのみ表している。', SRC.vitaAntonii, '『アントニオス伝』の記述');
    for (const [x, y] of [[2, 4], [13, 4], [2, 6], [13, 6]]) prop(A, x, y, 'lamp', '小さな灯明');
    challenger({
      id: 'site_koma_friend', name: 'パンを運ぶ友人', role: '『アントニオス伝』8に登場する名のない友人（台詞は創作）', sprite: 'pattig', portrait: 'priest', rank: 'I', level: 21,
      label: '墓所の対話', accolade: '墓の戸口', type: '伝記の記録', playerType: '伝承', theme: '両親の死・福音・妹',
      period: '270年代〜280年代の場面（『アントニオス伝』に名のない人物。台詞は創作）',
      intro: 'あの人に会いたいのか。なら、あの人がどうしてここへ来たのかを知っていてくれ。',
      stance: '『アントニオス伝』1–3にもとづき、アントニオスが修行を始めた経緯を述べる。',
      evidence: 'アタナシオス『アントニオス伝』2–3。',
      sources: [SRC.vitaAntonii],
      look: {sex: 'm', skin: '#8f5f42', hair: '#241a12', hairStyle: 'curly', beard: 'short', tunic: '#a08c68', len: 'knee', belt: '#5e4029', head: 'none', props: ['basket']},
      questions: [
        {q: '『アントニオス伝』によれば、アントニオスが両親を亡くしたのは何歳ごろか？', choices: ['18歳か20歳のころ', '10歳のころ', '35歳のころ'], answer: 0, hint: 'まだ若く、幼い妹がいました。', explanation: '『アントニオス伝』2は、およそ18歳か20歳のころと記す。', label: '『アントニオス伝』2', speech: 'まず、あの人が独りになった年を。', src: 0},
        {q: '教会で聞いた福音書の言葉を受けて、彼はどうしたか？', choices: ['家の土地を村人に与え、財産を貧しい人々に分けた', '村を出て軍に入った', '神殿の神官になった'], answer: 0, hint: '「持っているものを売りなさい」という言葉です。', explanation: '『アントニオス伝』2によれば、彼は土地を村人に与え、残りの財産も売って貧しい人々に分けた。', label: '『アントニオス伝』2', speech: '次に、あの人が聞いた言葉の行く末を。', src: 0},
        {q: '幼い妹はどうなったか？', choices: ['信頼できるおとめたちに預けられた', '親類の家に嫁いだ', 'アレクサンドリアの学校へ送られた'], answer: 0, hint: '共に暮らす女性たちの家です。', explanation: '『アントニオス伝』3によれば、彼は妹を、よく知る信頼できるおとめたちに預けて育ててもらった。', label: '『アントニオス伝』3', speech: '最後に、残された妹のことを。', src: 0}],
      scene: {opening: '墓の戸口の前に、パンの籠を抱えた男が座っていた。\n\n「あの人は中にいる。何日かに一度、パンを届けて、また戸を閉める。それが頼まれたことだ。」',
        choices: [{id: 'why', label: 'なぜ墓に？', reply: '人のいない所で祈りたいと言っていた。夜、中から物音がすることもある。わたしは戸を開けて確かめるのがこわい。', trust: 2},
          {id: 'friend', label: 'あなたは彼の友だち？', reply: '子どものころからの知り合いだ。あの人は変わったが、わたしに頼みごとをするときの顔は昔のままだ。', trust: 1},
          {id: 'pass', label: '会わせてほしい', reply: '三つ答えてくれ。あの人がここへ来るまでのことだ。', trust: 1}],
        closing: '三つ聞こう。'}
    }, A, [9, 2]);

    const B = interiorZone('koma_tomb_inner', 'コマ村の墓地 — アントニオスの籠る墓', '戸を閉ざした墓の中の小さな部屋', rowsOk([
      '################', '####........####', '####........####', '####..B..B..####', '####........####', '######....######',
      '######....######', '####........####', '####........####', '####........####', '#######vv#######']), {parentZone: 'koma_tombs', parentCity: 'lycopolis', cityNodeId: 'lycopolis', theme: 'egypt_delta', interiorKind: 'tomb',
        badgeType: '墓の中', arch3d: 'hall', archStyle: 'tomb', siteRequires: 'npc_site_koma_friend', siteGateFrom: 'koma_tombs', exitLook: {v: 'down'}, camPitch: .9, camDist: 10, loreKind: '『アントニオス伝』の記録', siteArtwork: null, siteScope: T_SCOPE});
    B.hint = '墓の奥にアントニオスがいます。南の階段で墓の回廊へ戻れます。' + T_SCOPE;
    B.exits.down = {target: 'koma_tombs', x: 7, y: 1};
    lore(B, 'later', 5, 8, 'stoneblock', 'のちの歩み', '『アントニオス伝』10によれば、彼はおよそ35歳で砂漠の山へ移った。のちにピスピル（現デイル・エル＝メイムーン）の古い砦に20年ほど籠り、さらに東方砂漠の内なる山へ退いて、356年に亡くなったとされる。', SRC.antonyWiki, '285年ごろ以降（アッダーの時代より後）');
    lore(B, 'manichaeans', 10, 8, 'columnbase', 'マニ教徒との距離', '『アントニオス伝』68によれば、晩年のアントニオスはマニ教徒やほかの異端と親しく交わらず、会うときには敬虔に立ち返るよう勧めるだけだった。アッダーが彼と言葉を交わす場面は創作で、この記述を踏まえて、彼は教えを論じ合うことを避けるように描いている。', SRC.vitaAntonii, '4世紀の記述');
    prop(B, 5, 1, 'lamp', '小さな灯明'); prop(B, 10, 1, 'jar', '水の壺');
    challenger({
      id: 'site_antony', name: 'アントニオス', role: '墓に籠って修行する若者（実在の人物・台詞は創作）', sprite: 'pattig', portrait: 'priest', rank: 'IV', level: 28, fictional: false,
      period: '270年代〜280年代前半の場面（『アントニオス伝』8に基づく推定。年代は概略）',
      label: '墓所の対話', accolade: 'コマ村の墓', type: '伝記の記録', playerType: '伝承', theme: '手本・働き・墓・山へ',
      intro: '話をしに来たのなら、わたしの言葉ではなく、わたしがしてきたことを問いなさい。',
      stance: '『アントニオス伝』3, 8, 10 にもとづき、修行の歩みを確かめる。教えを論じ合うことはしない。',
      evidence: 'アタナシオス『アントニオス伝』3, 8, 10, 68。年代は Wikipedia「Anthony the Great」の要約による概略。',
      sources: [SRC.vitaAntonii, SRC.antonyWiki],
      look: ANTHONY_LOOK,
      questions: [
        {q: '修行を始めたアントニオスが手本にしたのは誰か？', choices: ['隣村で若いころから独りで修行していた老人', 'アレクサンドリアの司教', '旅の哲学者'], answer: 0, hint: '村の老人パモンが話していました。', explanation: '『アントニオス伝』3によれば、隣村に若いころから独りで暮らす老人がいて、アントニオスはその姿にならった。', label: '『アントニオス伝』3', speech: 'まず、わたしが誰にならったかを。', src: 0},
        {q: '働いて得たものを、アントニオスはどう使ったか？', choices: ['一部を自分のパンに、一部を困っている人に', 'すべて教会に納めた', '墓を飾るのに使った'], answer: 0, hint: '自分の分と、他の人の分です。', explanation: '『アントニオス伝』3は、手で働き、得たものの一部をパンに、一部を困窮者に用いたと記す。', label: '『アントニオス伝』3', speech: '次に、手の働きの使い道を。', src: 0},
        {q: '墓に籠ったアントニオスは、どうやって食べ物を得たか？', choices: ['ひとりの友人が、間をおいてパンを運んだ', '村人たちが毎日食事を届けた', '墓の近くの畑を耕した'], answer: 0, hint: '戸口にいた人です。', explanation: '『アントニオス伝』8によれば、ひとりの友人が長い間隔でパンを運び、彼を墓の中に閉じた。', label: '『アントニオス伝』8', speech: 'それから、この墓での暮らしを。', src: 0},
        {q: '『アントニオス伝』によれば、彼が砂漠の山へ向かったのは何歳ごろか？', choices: ['およそ35歳', 'およそ20歳', 'およそ60歳'], answer: 0, hint: 'この墓の日々ののちです。', explanation: '『アントニオス伝』10は、およそ35歳のときと記す。', label: '『アントニオス伝』10', speech: '最後に、わたしがこれから行く所を。', src: 0}],
      scene: {opening: '灯明ひとつの暗い墓の中に、粗い衣の若者が膝をついていた。友人が戸を少しだけ開けると、彼はゆっくり振り向いた。\n\n「アントニオスです。……遠くから来た方ですね。わたしは学者ではありません。言い争いはしませんが、問われたことには答えます。」',
        choices: [{id: 'why', label: 'なぜ墓に籠るのですか', reply: '村の中では、自分の心の騒がしさが聞こえません。ここは静かです。静かな所でこそ、戦わなければならないものが見えます。', trust: 2},
          {id: 'teaching', label: 'わたしの師の教えを聞いてほしい', reply: 'あなたが教えを大切にしていることはわかります。けれど、わたしは教えを論じ合うためにここにいるのではありません。祈りのために来ました。', trust: 1},
          {id: 'pass', label: 'あなたの歩みを確かめたい', reply: 'それなら、わたしがしてきたことを四つ問いなさい。', trust: 1}],
        closing: '問いなさい。'}
    }, B, [7, 2]);
  }

  // ------------------------------------------------------------ runtime hooks

  // ------------------------------------------------------------ roads, lakes and seas between towns
  // Every town is reached through a road, a lake crossing or a sea voyage: no town opens straight
  // onto another. The road maps compress long journeys into one screen; their scenery is schematic.
  Object.assign(SRC, {
    st38: {title: 'ストラボン『地理書』17.1.38（Hamilton & Falconer訳）', url: 'https://biblioteca.scriptorium.ro/strabo/the_geography_of_strabo/book_xvii/chapter_i/38'},
    st44: {title: 'ストラボン『地理書』17.1.44（Hamilton & Falconer訳）', url: 'https://biblioteca.scriptorium.ro/strabo/the_geography_of_strabo/book_xvii/chapter_i/44'},
    st46: {title: 'ストラボン『地理書』17.1.46（Hamilton & Falconer訳）', url: 'https://biblioteca.scriptorium.ro/strabo/the_geography_of_strabo/book_xvii/chapter_i/46'},
    st47: {title: 'ストラボン『地理書』17.1.47（Hamilton & Falconer訳）', url: 'https://biblioteca.scriptorium.ro/strabo/the_geography_of_strabo/book_xvii/chapter_i/47'},
    dendBrit: {title: 'Encyclopaedia Britannica 第11版（1911）「Dendera」（Wikisource）', url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Dendera'},
    denderaCeilingPigments: {title:'Sylvie Cauville, The Astronomical Ceilings of Dendara (2022), pp. 11–15', url:'https://roell-verlag.de/WebRoot/Store28/Shops/bffcc1fb-060d-4066-bf9c-ddec607b2cb7/MediaGallery/Neuer_Ordner/1631-Leseprobe-en-Cauville.pdf#page=11'},
    hathorPronaos: {title: 'Institut français d’archéologie orientale — Dendara, le temple d’Hathor', url: 'https://www.ifao.egnet.net/recherche/archeologie/dendara/'},
    karnakRams: {title: 'Digital Karnak — Western Processional Way', url: 'https://digitalkarnak.ucsc.edu/western-processional-way/'},
    dendSI: {title: 'Smithsonian, Eliot Elisofon Photographic Archives: The pronaos of Tiberius for Hathor of Dendera', url: 'https://www.si.edu/object/archives/components/sova-eepa-1973-001-ref33375'},
    dendWiki: {title: 'Wikipedia, Dendera Temple complex', url: 'https://en.wikipedia.org/wiki/Dendera_Temple_complex'},
    karnakDK: {title: 'Digital Karnak（UCLA）, Hypostyle Hall — 寸法', url: 'https://digitalkarnak.ucsc.edu/?p=735'},
    karnakMem: {title: 'University of Memphis, Karnak Great Hypostyle Hall Project — Architecture', url: 'https://www.memphis.edu/hypostyle/about-architecture/'},
    karnakCols: {title: 'University of Memphis, Karnak Great Hypostyle Hall Project — The Great Columns', url: 'https://www.memphis.edu/hypostyle/tour_hall/great_columns.php'},
    karnakPW: {title: 'PlanetWare, Exploring Karnak’s Great Temple of Amun（第一塔門・大中庭の寸法）', url: 'https://www.planetware.com/karnak/great-temple-of-amun-egy-qena-gta.htm'},
    luxorBrit: {title: 'Encyclopaedia Britannica, Luxor', url: 'https://www.britannica.com/place/Luxor'},
    luxorLP: {title: 'Lonely Planet, Luxor Temple', url: 'https://www.lonelyplanet.com/pois/1136321'},
    luxorSD: {title: 'Sacred Destinations, Luxor Temple', url: 'https://www.sacred-destinations.com/egypt/luxor-luxor-temple'},
    luxorHMDB: {title: 'The Historical Marker Database, Luxor Temple', url: 'https://www.hmdb.org/m.asp?m=288456'},
    gebUEE: {title: 'UCLA Encyclopedia of Egyptology, Gebelein', url: 'https://escholarship.org/uc/item/2j11p1r7'},
    gebGriffith: {title: 'Griffith Institute, Artefacts of Excavation: Gebelein', url: 'https://egyptartefacts.griffith.ox.ac.uk/node/4897'},
    gebWiki: {title: 'Wikipedia, Gebelein', url: 'https://en.wikipedia.org/wiki/Gebelein'},
    esnaUEE: {title: 'UCLA Encyclopedia of Egyptology, Esna', url: 'https://escholarship.org/uc/item/6k78t4w9'},
    esnaArch: {title: 'Archaeology 2025年3・4月号, An Egyptian Temple Reborn', url: 'https://archaeology.org/issues/march-april-2025/features/an-egyptian-temple-reborn/'},
    esnaAhram: {title: 'Al-Ahram Weekly, Restoration of the Esna Temple', url: 'https://english.ahram.org.eg/NewsContent/50/1207/536360/AlAhram-Weekly/Heritage/Restoration-of-the-Esna-Temple.aspx'},
    edfuISAC: {title: 'ISAC（シカゴ大学）, Tell Edfu Project — Temple of Horus', url: 'https://isac.uchicago.edu/research/projects/tell-edfu/temple-horus'},
    edfuSurvey: {title: 'Ulrike Fauerbach, Der große Pylon des Horus-Tempels von Edfu（建築実測、2009年）', url: 'https://fis.uni-bamberg.de/handle/uniba/230'},
    edfuYale: {title: 'Yale Egyptology, Tell Edfu Project — Overview of other Edfu monuments', url: 'https://egyptology.yale.edu/expeditions/current-expeditions/tell-edfu-project/overview-other-edfu-monuments'},
    edfuMem: {title: 'University of Memphis, Egypt Color Tour: Edfu', url: 'https://www.memphis.edu/egypt/resources/colortour/edfu.php'},
    komWiki: {title: 'Wikipedia, Temple of Kom Ombo', url: 'https://en.wikipedia.org/wiki/Temple_of_Kom_Ombo'},
    antSurvey:{title:'フィレンツェ大学・ラメセス2世神殿の建築実測',url:'https://www.egittologia.unifi.it/index.php?func=viewpage&module=CMpro&newlang=eng&pageid=36'},
    gebSurvey:{title:'ゲベレイン調査隊・東丘にある神殿域の発掘',url:'https://doi.org/10.5604/01.3001.0013.2002'},
    esnaColor:{title:'テュービンゲン大学・エスナ神殿の装飾と彩色の調査',url:'https://uni-tuebingen.de/en/faculties/faculty-of-humanities/departments/ancient-studies-and-art-history/institute-for-ancient-near-eastern-studies/research/egyptology/research-projects/the-temple-of-esna/'},
    komGEM: {title:'エジプト観光・考古省、コム・オンボ神殿',url:'https://egymonuments.gov.eg/monuments/kom-ombo-temple'},
    komSD: {title: 'Sacred Destinations, Kom Ombo Temple', url: 'https://www.sacred-destinations.com/egypt/kom-ombo'},
    tebWiki: {title: 'Wikipedia, Tebtunis', url: 'https://en.wikipedia.org/wiki/Tebtunis'},
    tebIFAO: {title: 'IFAO, Tebtynis（調査の概要, 2015）', url: 'https://www.ifao.egnet.net/uploads/docs/sites/IFAO-tebtynis_2015.pdf'},
    tebGriffith: {title: 'Griffith Institute, Artefacts of Excavation: Umm el-Baragat (Tebtunis)', url: 'https://egyptartefacts.griffith.ox.ac.uk/node/1197'},
    tebPTebt: {title: 'P.Tebt. 2.302（Center for the Tebtunis Papyri / Fulcrum）', url: 'https://fulcrum.org/concern/file_sets/qr46r3350?locale=en'},
    crocTM: {title: 'Trismegistos Places 327: Krokodilopolis / Ptolemais Euergetis / Arsinoe', url: 'https://trismegistos.org/place/327'},
    crocMVOEM: {title: 'Museo del Vicino Oriente, Egitto e Mediterraneo（ローマ・サピエンツァ大学）, Vetrina 27', url: 'https://mvoem.web.uniroma1.it/sites/default/files/allegati/2025-03/MVOEM_VETRINA-27.pdf'},
    faiyumWiki: {title: 'Wikipedia, Faiyum', url: 'https://en.wikipedia.org/wiki/Faiyum'},
    antBrit: {title: 'Encyclopaedia Britannica, Antinoöpolis', url: 'https://www.britannica.com/place/Antinoopolis'},
    antLMU: {title: 'LMU München, Hermopolis-Projekt: Antinoopolis（M. Berndl）', url: 'https://www.hermopolis.gwi.uni-muenchen.de/?p=5191'},
    antGEM: {title: 'Global Egyptian Museum, Glossary: Antinoopolis', url: 'https://globalegyptianmuseum.org/glossary.aspx?id=66'},
    dio6911: {title: 'カッシウス・ディオ『ローマ史』69.11（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/69*.html'},
    berPCMA: {title: 'PCMA（ワルシャワ大学）, Buddha statue found at Berenike, Egypt（2023）', url: 'https://pcma.uw.edu.pl/en/2023/04/27/buddha-statue-found-at-berenike-egypt/'},
    berPCMA2: {title: 'PCMA（ワルシャワ大学）, ベレニケの仏像のASOR「2023年の発見」選出', url: 'https://pcma.uw.edu.pl/?p=53340'},
    berWiki: {title: 'Wikipedia, Berenike Buddha', url: 'https://en.wikipedia.org/wiki/Berenike_Buddha'},
    pliny6: {title: 'プリニウス『博物誌』6.102–103（Fordham Ancient History Sourcebook）', url: 'https://sourcebooks.web.fordham.edu/ancient/pliny-india.asp'},
    edfuRoad: {title: 'H. Cuvigny 編, 東方砂漠の隊商路の砦の年代（Collège de France / OpenEdition）', url: 'https://books.openedition.org/cdf/5239'},
    viaNova: {title: 'CIL III 14149（ウィア・ノウァ・トライアナの里程標）— Judaism and Rome データベース', url: 'https://heurist.huma-num.fr/heurist/judaism_and_rome/view/281'},
    limesArab: {title: 'Wikipedia, Limes Arabicus', url: 'https://en.wikipedia.org/wiki/Limes_Arabicus'},
    karnakP1: {title: 'Digital Karnak（UCLA）, 1st Pylon — 寸法と建造', url: 'https://digitalkarnak.ucsc.edu/?p=4159'},
    karnakCourt: {title: 'Digital Karnak（UCLA）, Shoshenq I Court', url: 'https://digitalkarnak.ucsc.edu/?p=4245'},
    dendLP: {title: 'Lonely Planet, Dendara', url: 'https://www.lonelyplanet.com/egypt/nile-valley/qena/attractions/dendara/a/poi-sig/1427051/355246'},
    dendZod: {title: 'Wikipedia, Dendera zodiac', url: 'https://en.wikipedia.org/wiki/Dendera_zodiac'},
    edfuWiki: {title: 'Wikipedia, Temple of Edfu', url: 'https://en.wikipedia.org/wiki/Temple_of_Edfu'},
    esnaAEO: {title: 'Ancient Egypt Online, Esna Temple', url: 'https://ancientegyptonline.co.uk/esnatemple/'},
    tebAHS: {title: 'Ancient History Sites, Tebtunis', url: 'https://www.ancient-history-sites.com/?p=196777'},
    antWiki: {title: 'Wikipedia, Antinoöpolis', url: 'https://en.wikipedia.org/wiki/Antino%C3%B6polis'},
    berPast: {title: 'The Past（Minerva 202号）, Berenike’s Buddha（2023）', url: 'https://the-past.com/news/berenikes-buddha/'},
    berAhram: {title: 'Ahram Online, Buddha statue unearthed at temple in Egypt’s Red Sea region（2023年4月26日）', url: 'https://english.ahram.org.eg/News/498493.aspx'}
  });
  const ORIENT = ' 画面の向き（神殿の正面を画面の奥に見る配置）は探索しやすさのためのもので、実際の方位とは限りません。';
  const ROAD_SCOPE = '長い道のりを一つの画面に縮約した街道図です。地形・畑・家・人物の配置は模式表現で、古代道路の測量復元ではありません。';
  const Z = (id) => OVERWORLD_ZONES[id];
  const GATE = {up: '^', down: 'v', left: '<', right: '>'};
  const WALK = new Set(['.', ':', 'G', 'U', '=', ',']);
  const tileAt = (z, x, y) => (z.grid[y] || '')[x];
  // where a traveller stands just inside a zone's gate on the given side
  function arrivalNear(z, dir) {
    const W = GRID_W, H = GRID_H, ch = GATE[dir], inward = {up: [0, 1], down: [0, -1], left: [1, 0], right: [-1, 0]}[dir];
    const hits = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (tileAt(z, x, y) === ch) hits.push([x, y]);
    const edge = hits.filter(([x, y]) => dir === 'up' ? y === 0 : dir === 'down' ? y === H - 1 : dir === 'left' ? x === 0 : x === W - 1);
    const [gx, gy] = (edge[0] || hits[0] || [dir === 'left' ? 0 : dir === 'right' ? W - 1 : 7, dir === 'up' ? 0 : dir === 'down' ? H - 1 : 5]);
    for (let k = 1; k < 4; k++) { const x = gx + inward[0] * k, y = gy + inward[1] * k; if (WALK.has(tileAt(z, x, y))) return {x, y}; }
    return {x: gx + inward[0], y: gy + inward[1]};
  }
  function ensureGate(z, dir, at) { // open a gate on a zone side that had none
    const W = GRID_W, H = GRID_H;
    if (z.grid.some((row, y) => [...row].some((c, x) => c === GATE[dir] && (dir === 'up' ? y === 0 : dir === 'down' ? y === H - 1 : dir === 'left' ? x === 0 : x === W - 1)))) return;
    const [x, y] = dir === 'up' ? [at, 0] : dir === 'down' ? [at, H - 1] : dir === 'left' ? [0, at] : [W - 1, at];
    regionSetTile(z, x, y, GATE[dir]);
    const [ix, iy] = dir === 'up' ? [x, 1] : dir === 'down' ? [x, H - 2] : dir === 'left' ? [1, y] : [W - 2, y];
    if (!WALK.has(tileAt(z, ix, iy))) regionSetTile(z, ix, iy, ':');
  }
  // join a road side to a town: through the town's gate on `end.dir`, or by retargeting its door to `end.door`
  function joinRoad(road, roadDir, end) {
    const town = Z(end.zone);
    if (end.door) {
      const d = (town.districtDoors || []).find(dd => dd.target === end.door);
      if (!d) throw Error('no door ' + end.zone + '→' + end.door);
      Object.assign(d, {target: road.id, title: end.title || road.title, label: (end.title || road.title) + 'へ進む', spawn: arrivalNear(road, roadDir)}); delete d.templeRoute;
      road.exits[roadDir] = {target: town.id, x: d.x, y: d.y};
      return;
    }
    if (end.gateAt !== undefined) ensureGate(town, end.dir, end.gateAt);
    const back = arrivalNear(town, end.dir);
    road.exits[roadDir] = {target: town.id, x: back.x, y: back.y};
    town.exits[end.dir] = {target: road.id, ...arrivalNear(road, roadDir)};
  }
  function roadRows(kind, at, seed, extra = {}) {
    const W = GRID_W, H = GRID_H, g = Array.from({length: H}, () => Array(W).fill('.'));
    let k = 0; const rnd = () => { k++; const v = Math.sin(seed * 91.7 + k * 12.9898) * 43758.5453; return v - Math.floor(v); };
    const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H) g[y][x] = c; };
    const water = {nile_w: [0, 1, 2], coast_w: [0, 1, 2], nile_e: [13, 14, 15], coast_e: [13, 14, 15]}[kind] || [];
    const bank = {nile_w: 3, coast_w: 3, nile_e: 12, coast_e: 12}[kind];
    const green = ['nile_w', 'nile_e', 'delta', 'canal'].includes(kind);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const edge = x === 0 || y === 0 || x === W - 1 || y === H - 1;
      if (water.includes(x)) { set(x, y, '~'); continue; }
      if (kind === 'coast_n' && y <= 1) { set(x, y, '~'); continue; }
      if (kind === 'coast_n' && y === 2) { set(x, y, 'U'); continue; }
      if (x === bank) { set(x, y, 'U'); continue; }
      if (edge) { set(x, y, green ? 'T' : 'R'); continue; }
      const r = rnd();
      if (kind === 'desert') set(x, y, r < .07 ? 'R' : r < .2 ? 'U' : '.');
      else if (kind === 'hills') set(x, y, r < .13 ? 'R' : r < .2 ? 'T' : '.');
      else if (kind === 'steppe') set(x, y, r < .05 ? 'R' : r < .22 ? 'G' : '.');
      else if (green) set(x, y, r < .32 ? 'G' : r < .36 ? 'T' : '.');
      else if (kind.startsWith('coast')) set(x, y, r < .12 ? 'U' : r < .15 ? 'R' : '.');
    }
    if (kind === 'canal') for (let x = 1; x < W - 1; x++) if (!water.includes(x)) set(x, 3, '~');
    if (kind === 'delta') for (let x = 1; x < W - 1; x++) set(x, 7, '~');
    for (const [x, y] of extra.houses || []) for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) set(x + dx, y + dy, '#');
    for (const [x, y] of extra.water || []) set(x, y, '~');
    const cx = at.cx ?? 7, cy = at.cy ?? 5;
    const carve = (x, y) => { if (g[y][x] !== '^' && g[y][x] !== 'v' && g[y][x] !== '<' && g[y][x] !== '>') g[y][x] = g[y][x] === '~' ? '=' : ':'; };
    for (const [dir, p] of Object.entries(at)) {
      if (dir === 'cx' || dir === 'cy') continue;
      if (dir === 'up' || dir === 'down') {
        const y0 = dir === 'up' ? 1 : H - 2;
        for (let y = Math.min(y0, cy); y <= Math.max(y0, cy); y++) carve(p, y);
        for (let x = Math.min(p, cx); x <= Math.max(p, cx); x++) carve(x, cy);
        set(p, dir === 'up' ? 0 : H - 1, GATE[dir]);
      } else {
        const x0 = dir === 'left' ? 1 : W - 2;
        for (let x = Math.min(x0, cx); x <= Math.max(x0, cx); x++) carve(x, p);
        for (let y = Math.min(p, cy); y <= Math.max(p, cy); y++) carve(cx, y);
        set(dir === 'left' ? 0 : W - 1, p, GATE[dir]);
      }
    }
    return g.map(r => r.join(''));
  }
  // a free tile beside the path, near the preferred spot (for records, doors and people)
  function besidePath(z, px, py, taken) {
    let best = null, bestD = 1e9;
    for (let y = 1; y < GRID_H - 1; y++) for (let x = 1; x < GRID_W - 1; x++) {
      const c = tileAt(z, x, y);
      if (!['.', 'G', 'U'].includes(c) || taken.has(x + ',' + y)) continue;
      if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => [':', '='].includes(tileAt(z, x + dx, y + dy)))) continue;
      const d = Math.hypot(x - px, y - py); if (d < bestD) { bestD = d; best = {x, y}; }
    }
    if (!best) throw Error('no free tile beside the path in ' + z.id);
    taken.add(best.x + ',' + best.y);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) taken.add((best.x + dx) + ',' + (best.y + dy));
    return best;
  }
  function makeRoad(def) {
    const rows = def.rows || roadRows(def.kind, def.at, def.seed || 1, def.extra);
    const r = makeRegionZone(def.id, def.title, def.sub, rowsOk(rows), def.theme || 'egypt');
    const scope = def.scope || ROAD_SCOPE;
    Object.assign(r, {parentCity: def.city, cityNodeId: def.city, isDistrict: true, connectingRoute: true, battleBg: def.battleBg || 'egypt', badgeType: def.badge || '旅路・自由探索', archaeologyRevision: 16,
      archaeologyCaption: def.caption || '地域を結ぶ模式的な旅路 · 距離と道幅は縮約', hint: def.hint + scope,
      localMap: {revision: 16, northUp: true, note: def.note || def.sub, limit: scope, features: []}}, def.flags || {});
    OVERWORLD_ZONES[def.id] = r; report.zones.push(def.id);
    r._taken = new Set();
    for (const [dir, end] of Object.entries(def.ends)) joinRoad(r, dir, end);
    for (const [key, x, y, title, desc, src, period, model] of def.records || []) { const p = besidePath(r, x, y, r._taken); rec(r, key, p.x, p.y, title, desc, src, period, model || 'archive'); r.localMap.features.push(title); }
    for (const [key, name, sprite, x, y, opening, choices] of def.people || []) { const p = besidePath(r, x, y, r._taken); person(r, key, name, sprite, [p.x, p.y], opening, choices); }
    return r;
  }
  function makeVoyage(def) {
    const r = makeRegionZone(def.id, def.title, def.sub, rowsOk(['~~~~~~~~~~~~~~~~', '~~~~~~~~~~~~~~~~', '~~~~~~~~~~~~~~~~', '~~~~====.===~~~~', '~~~==========~~~', '~~<=====F====>~~', '~~~==========~~~', '~~~~.======.~~~~', '~~~~~~~~~~~~~~~~', '~~~~~~~~~~~~~~~~', '~~~~~~~~~~~~~~~~']), def.theme || 'egypt');
    Object.assign(r, {parentCity: def.city, cityNodeId: def.city, isDistrict: true, connectingRoute: true, isSeaVoyage: true, battleBg: 'egypt', badgeType: def.badge, archaeologyRevision: 16,
      archaeologyCaption: '地域を結ぶ模式的な水路 · 舟と船員は創作', hint: def.hint, localMap: {revision: 16, northUp: true, note: def.sub, limit: def.scope, features: []}});
    OVERWORLD_ZONES[def.id] = r; report.zones.push(def.id);
    for (const [dir, end] of Object.entries(def.ends)) joinRoad(r, dir, end);
    for (const [key, x, y, title, desc, src, period] of def.records || []) rec(r, key, x, y, title, desc, src, period);
    for (const [key, name, sprite, x, y, opening, choices] of def.people || []) person(r, key, name, sprite, [x, y], opening, choices);
    return r;
  }
  const bye = (t) => ['別れを告げる', t];

  // ------------------------------------------------------------ temple dungeons (forecourt + hall)
  function forecourtRows(o = {}) {
    const g = Array.from({length: GRID_H}, (_, y) => Array.from({length: GRID_W}, (_, x) => y <= 3 ? (o.open && x >= o.open[0] && x <= o.open[1] ? 'M' : (o.fill || 'R')) : '.'));
    for (let y = 4; y < GRID_H; y++) { g[y][0] = o.side || 'R'; g[y][GRID_W - 1] = o.side || 'R'; g[y][7] = ':'; g[y][8] = ':'; }
    g[GRID_H - 1] = g[GRID_H - 1].map((c, x) => x === 7 || x === 8 ? 'v' : (o.side || 'R'));
    for (const [x, y, c] of o.set || []) g[y][x] = c;
    return g.map(r => r.join(''));
  }
  function hallRows(cols, marks = []) {
    const g = Array.from({length: GRID_H}, (_, y) => Array.from({length: GRID_W}, (_, x) => (x === 0 || y === 0 || x === GRID_W - 1 || y === GRID_H - 1) ? '#' : '.'));
    g[GRID_H - 1][7] = 'v'; g[GRID_H - 1][8] = 'v';
    for (const [x, y] of cols) g[y][x] = 'O';
    for (const [x, y, c] of marks) g[y][x] = c;
    return g.map(r => r.join(''));
  }
  const grid6x4 = () => { const c = []; for (const y of [2, 4, 6, 8]) for (const x of [2, 4, 6, 9, 11, 13]) c.push([x, y]); return c; };
  function templeDungeon(D) {
    const parent = Z(D.parent);
    parent._taken = parent._taken || new Set();
    let anchorId = D.anchorId;
    if (!anchorId) {
      const a = D.anchor, p = a.free ? {x: a.x, y: a.y} : besidePath(parent, a.x, a.y, parent._taken);
      anchorId = rec(parent, a.key, p.x, p.y, a.title, a.desc, a.src, a.period, 'temple');
      parent.localMap?.features?.push(a.title);
    }
    const A = districtZone(D.id, D.parent, D.title, D.sub, rowsOk(D.rows || forecourtRows(D.court || {})), {badgeType: '神殿の遺構', siteArtwork: null, parentCity: D.city, cityNodeId: D.city, templeModel: D.model});
    D.scope = D.scope + ORIENT;
    A.hint = D.hint + D.scope;
    A.archaeologyCaption = D.caption || '神殿の外形は記録の寸法と推定による復元';
    A.siteEvidence = '記録の内容は示した史料の要約です。' + D.scope;
    A.localMap.limit = D.scope;
    A.camYaw = 0; A.camPitch = D.model?.edfuPylon ? .32 : .22; A.camDist = D.model?.edfuPylon ? 18 : 12.5; A.landMax = D.landMax || 140; A.landFovMax = 60;
    if(['esna_temple','antinoe_temple','gebelein_hathor','komombo_temple','philae_isis'].includes(A.id)){
      A.camPitch=.40;A.camDist=16.5;
    }
    enterFrom(D.parent, anchorId, A, D.title, D.enterLabel || D.title + 'へ歩く');
    const back = parent.districtDoors[parent.districtDoors.length - 1]; back.spawn = {x: 7, y: 9};
    for (const r of D.records) record(A, ...r);
    for (const t of D.talk || []) talker(A, ...t);
    const I = D.inner;
    const B = interiorZone(I.id, I.title, I.sub, rowsOk(I.rows), {parentZone: D.id, parentCity: D.city, cityNodeId: D.city, theme: I.theme || 'egypt_delta', interiorKind: 'temple', badgeType: I.badge || '神殿の内部',
      arch3d: 'hall', archStyle: 'egypt', columnH: Math.min(I.columnH || 3.4, 3.7), siteEntrance: true, exitLook: {v: 'door'}, loreKind: '神殿の記録', siteArtwork: null, siteScope: I.scope || D.scope, camPitch: I.camPitch || .86, camDist: I.camDist || 10.5});
    if (D.id==='berenike_isis') { B.surveyedCourt='berenike'; B.wallH=1.98; B.camPitch=.50; B.camDist=13.4; B.camYaw=-.04; }
    B.hint = I.hint + (I.scope || D.scope);
    for (const x of [7, 8]) door(A, x, 4, I.id, I.doorTitle, I.doorLabel, {x, y: 9});
    for (const l of I.lores || []) lore(B, ...l);
    for (const p of I.props || []) prop(B, ...p);
    for (const t of I.talk || []) talker(B, ...t);
    // a second room behind the first, entered from its north wall (the rooms of a temple in their real order)
    let C = null; const J = D.inner2;
    if (J) {
      C = interiorZone(J.id, J.title, J.sub, rowsOk(J.rows), {parentZone: I.id, parentCity: D.city, cityNodeId: D.city, theme: J.theme || I.theme || 'egypt_delta', interiorKind: 'temple', badgeType: J.badge || I.badge || '神殿の内部',
        arch3d: 'hall', archStyle: 'egypt', columnH: Math.min(J.columnH || I.columnH || 3.4, 3.7), siteEntrance: true, exitLook: {v: 'door'}, loreKind: '神殿の記録', siteArtwork: null, siteScope: J.scope || I.scope || D.scope, camPitch: J.camPitch || .86, camDist: J.camDist || 10.5});
      C.hint = J.hint + (J.scope || I.scope || D.scope);
      for (const x of J.doorAt[0]) door(B, x, J.doorAt[1], J.id, J.doorTitle, J.doorLabel, {x, y: 9});
      for (const l of J.lores || []) lore(C, ...l);
      for (const p of J.props || []) prop(C, ...p);
      for (const t of J.talk || []) talker(C, ...t);
    }
    if (D.boss) {
      const at = D.id==='berenike_isis' ? [1,6] : D.bossAt || [9,1];
      const boss = challenger(D.boss,J&&J.boss?C:B,at);
      if (D.id==='berenike_isis') B.npcs.find(n=>n.id===boss.trainerId).range=1;
    }
    return {A, B, C};
  }
  const priestLook = (o = {}) => ({sex: 'm', skin: '#8c5c3e', hairStyle: 'bald', beard: 'none', tunic: '#efe9da', len: 'ankle', belt: '#e2d7bd', head: 'none', mantle: {style: 'shawl', color: '#e7dfcd'}, ...o});
  const qs = (arr) => arr.map(([q, choices, answer, hint, explanation, label, speech, src]) => ({q, choices, answer, hint, explanation, label, speech, src}));

  function buildBerenike() {
    const B_SCOPE = '港町は副探索地域です。街区・神殿・船着場の配置は相対関係を縮約した模式図で、3世紀中葉の市街の復元ではありません。アッダーがベレニケを訪れたことを示す史料はなく、人物・会話は創作です。';
    const z = makeRegionZone('berenike', 'ベレニケ', '紅海の港 — インドへの船が発つ町', rowsOk([
      'RRRRRRR^RRRRR~~~', 'R.##...:..##.U~~', 'R.##...:..##.U~~', 'R......:.....U~~', 'R..##..:..##.U~~', '<::::::::::::U=~',
      'R..##..:......~~', 'R..##..:..##.U~~', 'R......:..##.U~~', 'R.GG...:.....U~~', 'RRRRRRRRRRRRR~~~']), 'redsea');
    registerExplorationSite({id: 'berenike', name: 'ベレニケ', ancientName: 'Berenike Troglodytika', region: '紅海西岸の港', lat: 23.91, lng: 35.47, mapLabel: 'ベレニケ', mapDx: 14, mapDy: 8,
      mapNote: '副探索地域。インド洋交易の港。街区と神殿の配置は縮約した模式図です。',
      historyDesc: '前3世紀に紅海西岸に築かれた港で、ローマ時代にはエジプトの紅海沿岸で最も重要な港だった。イシス神殿の前庭から大理石の仏像が見つかり、同じ神殿ではフィリップス・アラブス帝（244–249年）の時代のサンスクリットの銘文も見つかっている。' + B_SCOPE,
      title: SRC.berPCMA.title, url: SRC.berPCMA.url, note: 'イシス神殿の仏像とインドとの交易。', sourceTitle: SRC.berPCMA.title, sourceUrl: SRC.berPCMA.url, sources: [{...SRC.berPCMA, note: '仏像と銘文'}, {...SRC.berPCMA2, note: '紅海沿岸で最も重要なローマの港'}, {...SRC.berPast, note: '前3世紀の創建'}]},
      z, {mode: 'port', wall: '#d6c8a8', roof: '#cdbb95', earth: '#cbb48c', stone: '#d9ccb0', accent: '#3f6f7a', material: 3, terrain: 'redsea'});
    Object.assign(z, {battleBg: 'egypt', badgeType: '紅海の副探索', archaeologyCaption: '副探索 · 街区・神殿・船着場の相対関係を縮約した模式図',
      hint: '北の神域にイシス神殿。北の出口は紅海沿岸の道（ミュオス・ホルモス方面）、西の出口はエドフへの砂漠の道です。' + B_SCOPE});
    z.detailProps = [{kind: 'amphora', x: 5.4, y: 6.4, scale: .6}, {kind: 'basket', x: 11.4, y: 3.4, scale: .6}];
    report.zones.push('berenike');
    rec(z, 'port', 5, 3, '紅海の港', 'ベレニケは前3世紀に紅海の西岸に築かれた港である。', SRC.berPast, '前3世紀の創建', 'archive');
    rec(z, 'india', 12, 6, 'インドから来た品々', '同じ神殿からは、インド中部のサータヴァーハナ朝の2世紀の貨幣2枚、フィリップス・アラブス帝（244–249年）の時代のサンスクリットの銘文、1世紀初めから305年までのギリシア語の銘文が見つかった。地元の石膏で彫られた、インドの図像をもつ別の像の破片も確認されている。', SRC.berPCMA, '2世紀〜3世紀', 'archive');
    rec(z, 'pliny', 2, 8, 'コプトスからの道', 'プリニウス『博物誌』6.102–103によれば、ナイルの町コプトスからはラクダで進み、水を補う宿駅（ヒュドレウマ）が間をおいて置かれていた。ベレニケはこの道の終点で、ここからインドへ向かう船が出た。', SRC.pliny6, '1世紀の記述', 'archive');
    talker(z, 'merchant', 'インドの船商人 サンガダッタ', 'sasanian_scholar', [12, 3], '季節の風が変わるのを待っている。次の風で、胡椒の国へ帰るのさ。', [
      ['どこから来たの？', '海を渡って、ずっと東の港からだ。ここでは、わたしたちの言葉で神殿に銘を刻む者もいる。'],
      ['何を運んでいるの？', '胡椒、布、香木。帰りには、ぶどう酒と銀貨を積んでいく。'],
      ['神殿のこと', 'イシスの神殿の前庭に、仲間が寄進した像がある。見ていくといい。']],
      {sex: 'm', skin: '#7a4a30', hair: '#16100b', hairStyle: 'short', beard: 'short', tunic: '#e8dcc0', len: 'ankle', belt: '#b0743a', head: 'turban', headCol: '#e3c46b', mantle: {style: 'shawl', color: '#b4532f'}, props: []});
    talker(z, 'sailor', '船乗り ヘルマイオス', 'pattig', [4, 9], '船は風まかせ、港は神まかせ。積荷を下ろしたら、まずはイシスにお礼だ。', [
      ['海の道について', '風の季節を外すと、何か月も足止めだ。港はそういう者であふれる。'],
      ['インドの人たち', '言葉は違うが、取引の数字はみんな同じさ。'],
      bye('砂漠の道へ行くなら、水場の名前を覚えておけ。')]);
    return z;
  }

  function buildAntinoopolis() {
    const A_SCOPE = '町は副探索地域です。列柱街路と神殿の配置は相対関係を縮約した模式図で、3世紀中葉の市街の復元ではありません。アッダーがこの町を訪れたことを示す史料はなく、人物・会話は創作です。';
    const z = makeRegionZone('antinoopolis', 'アンティノオポリス', 'ハドリアヌスが建てたギリシア風の町', rowsOk([
      'RRRRRRRRRRRRRRRR', 'R.##..:...##...R', 'R.##..:...##...R', 'R.....:........R', 'R.....:..##....R', 'R::::::::::::::R',
      'R..##.:...##...R', 'R..##.:...##...R', 'R.....:........R', 'R..GG.:..GG....R', 'RRRRRRvRRRRRRRRR']), 'egypt_temple');
    registerExplorationSite({id: 'antinoopolis', name: 'アンティノオポリス', ancientName: 'Antinoou polis / Antinoë', region: '中エジプト（ナイル東岸）', lat: 27.81, lng: 30.88, mapLabel: 'アンティノオポリス', mapDx: 12, mapDy: -6,
      mapNote: '副探索地域。ハドリアヌスが130年に建てた町。列柱街路と神殿の配置は縮約した模式図です。',
      historyDesc: '130年10月30日、ハドリアヌスは、ナイルで溺れた寵臣アンティノオスを記念して、ラメセス2世の神殿のあった地にこの町を建てた。' + A_SCOPE,
      title: SRC.antBrit.title, url: SRC.antBrit.url, note: '創建の日付と遺構。', sourceTitle: SRC.antBrit.title, sourceUrl: SRC.antBrit.url, sources: [{...SRC.antBrit, note: '創建'}]},
      z, {mode: 'town', wall: '#d9c7a2', roof: '#cdb48c', earth: '#c8b089', stone: '#dacaa6', accent: '#7f6a4a', material: 3, terrain: 'limestone'});
    Object.assign(z, {battleBg: 'egypt', badgeType: '中エジプトの副探索', archaeologyCaption: '副探索 · 列柱街路と神殿の相対関係を縮約した模式図',
      hint: '十字に交わる列柱街路の北に、古い神殿。南の出口からナイル西岸の街道へ戻れます。' + A_SCOPE});
    report.zones.push('antinoopolis');
    rec(z, 'founding', 13, 2, '町の創建', 'ハドリアヌスは130年10月30日、ラメセス時代の神殿のあった場所にこの町を正式に建て、その年の初めに近くのナイルで溺れた寵臣アンティノオスの名をつけた。19世紀の初めまで、劇場・神殿・凱旋門・競走場の跡が見えていたという。', SRC.antBrit, '130年の創建', 'archive');
    rec(z, 'dio', 2, 4, 'アンティノオスの死', 'カッシウス・ディオ『ローマ史』69.11によれば、アンティノオスはエジプトで死んだ。ハドリアヌスはナイルに落ちたと書いたが、ディオは、真相は犠牲として捧げられたのだと記す。皇帝は、彼が死んだその場所に町を建て、その名をつけた。', SRC.dio6911, '3世紀初めの記述', 'archive');
    rec(z, 'naukratis', 12, 8, 'ナウクラティスの制度', 'ハドリアヌスはこの町を、古い町ベサの跡にギリシアのポリスの姿で建て、町の制度にはエジプトのギリシア人の町ナウクラティスの法を手本にしたとされる。', SRC.antLMU, '2世紀', 'archive');
    talker(z, 'citizen', 'アンティノオポリスの市民 ディオスコロス', 'pattig', [9, 3], 'この町の市民は、ギリシア人として登録されている。祭りの競技も、アテナイ風に行うのさ。', [
      ['アンティノオスのこと', '若くしてナイルで死に、神として祀られた方だ。毎年、競技会が開かれる。'],
      ['古い神殿のこと', '町ができる前からある、エジプトの王の神殿だ。柱の並ぶ中庭が残っている。'],
      bye('南の門を出れば、川沿いの街道だ。')]);
    return z;
  }

  function buildRoads() {
    // Mesopotamia
    makeRoad({id: 'road_tigris', title: 'ティグリス左岸の街道', sub: 'クテシフォンから北のカルハーへ', kind: 'nile_w', at: {up: 7, down: 7}, seed: 3, theme: 'mesopotamia', battleBg: 'orient', city: 'ctesiphon',
      hint: '北の出口はカルハー（キルクーク）へ、南の出口はクテシフォンへ。西を流れるのはティグリス川です。',
      ends: {up: {zone: 'kirkuk', dir: 'down'}, down: {zone: 'ctesiphon', dir: 'up'}},
      people: [['ferry', 'ティグリスの渡し守 マーラー', 'pattig', 9, 4, '川の水かさで、道の様子も変わる。春の増水の前に渡っておくのがいい。', [['北の町のこと', 'カルハーの町には、山から下りてきた商人が多い。言葉もいろいろだ。'], ['川について聞く', 'ティグリスは流れが速い。ユーフラテスとは気性が違うのさ。'], bye('道中、日差しに気をつけて。')]]]});
    // Palmyra → Aila (Trajan's new road) and the Red Sea crossing to Myos Hormos
    makeRoad({id: 'road_via_nova', title: 'トラヤヌスの新道（ウィア・ノウァ・トライアナ）', sub: 'ボスラから紅海の港アエラへ', kind: 'desert', at: {up: 7, down: 7}, seed: 5, theme: 'desert', battleBg: 'orient', city: 'palmyra',
      hint: '北の出口はパルミラへ、南の出口は紅海の港アエラ（現アカバ）へ。アエラからは船でミュオス・ホルモスへ渡れます。パルミラからボスラまでの道のりも含めて縮約しています。',
      ends: {up: {zone: 'palmyra', dir: 'down'}, down: {zone: 'aila', dir: 'up', gateAt: 7}},
      records: [['milestone', 6, 3, '新しい道の里程標', '111年の里程標（CIL III 14149）は、トラヤヌスが属州アラビアを設けたのち、総督クラウディウス・セウェルスを通じて「シリアの境から紅海まで」新しい道を開き、舗装したと記す。', SRC.viaNova, '111年', 'archive'],
        ['length', 9, 7, 'ボスラからアエラまで', 'トラヤヌスの新道はボスラから紅海のアエラまで約430 kmにおよび、111年から114年にかけて造られた。軍や役人の移動に加え、アラビア半島から来る隊商を守る役目もあったと考えられている。', SRC.limesArab, '111–114年', 'archive']],
      people: [['soldier', '道の巡察兵 アウィトゥス', 'roman_centurion', 9, 3, 'この道には一ローマ・マイルごとに石が立っている。数えていけば、紅海までの道のりが分かる。', [['この道は古いの？', '造られてから百三十年あまりになる。それより前から、隊商はこの谷筋を通っていたそうだ。'], ['紅海の港のこと', 'アエラの港からは、エジプトの港へ向かう船が出る。'], bye('水場は里程標で覚えておけ。')]]]});
    const mh = Z('myoshormos'), ship = Z('redsea_ship');
    mh.exits.up = {target: 'redsea_ship', ...arrivalNear(ship, 'left')};
    mh.exits.left = {target: 'wadi_hammamat', ...arrivalNear(Z('wadi_hammamat'), 'right')}; // westward over the desert valley road, not straight to Panopolis
    // Palmyra and Pelusium no longer open onto each other: the Syrian caravan road and the north Sinai road lie between
    Z('palmyra').exits.left = {target: 'v15_syrian_crossroads', ...arrivalNear(Z('v15_syrian_crossroads'), 'right')};
    Z('pelusium').exits.right = {target: 'v15_sinai_road', ...arrivalNear(Z('v15_sinai_road'), 'left')};
    // Red Sea coast and the desert road from Berenike to Edfu
    makeRoad({id: 'road_redsea_coast', title: '紅海西岸の道', sub: 'ミュオス・ホルモスから南のベレニケへ', kind: 'coast_e', at: {up: 7, down: 7}, seed: 7, theme: 'redsea', city: 'myoshormos',
      hint: '北の出口はミュオス・ホルモスへ、南の出口はベレニケへ。東は紅海です。',
      ends: {up: {zone: 'myoshormos', dir: 'down'}, down: {zone: 'berenike', dir: 'up'}},
      people: [['fisher', '浜の漁師 プシャイス', 'pattig', 9, 6, '珊瑚の浅瀬が多いから、船乗りは岸から離れて走る。歩く方がよほど安心さ。', [['南の港のこと', 'ベレニケには、遠いインドの船も入る。肌の色も言葉も違う人たちだ。'], ['海について聞く', '風の向きで、船の出る月が決まる。港はその月を待つ者でいっぱいになる。'], bye('日が高いうちは、木陰で休みな。')]]]});
    makeRoad({id: 'road_thebes_aswan', title: '上エジプトのナイル街道 — テーベからアスワンへ', sub: 'ゲベレイン・エスナ・エドフ・コム・オンボを経て', kind: 'nile_w', at: {up: 8, down: 8, right: 6, cx: 8, cy: 5}, seed: 11, theme: 'egypt', city: 'elephantine',
      hint: '北の出口はテーベへ、南の出口はエレファンティネへ、東の出口はベレニケへの砂漠の道です。道ばたの記録から四つの神殿へ歩けます。両岸に分かれて建つ神殿を、一本の道沿いに縮約しています。',
      ends: {up: {zone: 'thebes', dir: 'down'}, down: {zone: 'elephantine', dir: 'up'}},
      people: [['boat', '川舟の船頭 ペテハルポクラテス', 'pattig', 10, 5, '北風に帆を張れば上り、帆を下ろせば流れが運んでくれる。歩くより舟の方が早いぞ。', [['神殿について聞く', 'この川筋には、昔の王たちの大きな神殿が並んでいる。どこも祭りの日は人でいっぱいだ。'], ['南の町のこと', 'エレファンティネには川の水位を測る井戸がある。'], bye('岸の泥に足を取られるなよ。')]]]});
    const ele = Z('elephantine'), rta = Z('road_thebes_aswan');
    const toThebes = (ele.districtDoors || []).find(d => d.target === 'thebes');
    if (toThebes) Object.assign(toThebes, {target: 'road_thebes_aswan', title: '北へ・テーベへのナイル街道', label: '北へ・テーベへのナイル街道へ進む', spawn: arrivalNear(rta, 'down')});
    makeRoad({id: 'road_berenike_edfu', title: '東方砂漠の隊商路 — ベレニケからエドフへ', sub: '水場（ヒュドレウマ）をつなぐ砂漠の道', kind: 'desert', at: {left: 5, right: 5}, seed: 13, theme: 'desert', city: 'elephantine',
      hint: '西の出口はナイル街道（エドフ）へ、東の出口はベレニケへ。',
      ends: {right: {zone: 'berenike', dir: 'left'}, left: {zone: 'road_thebes_aswan', dir: 'right'}},
      records: [['hydreuma', 5, 3, '水場をつなぐ道', 'プリニウス『博物誌』6.102–103は、コプトスからベレニケへの道について、ラクダで進み、水を補う宿駅が間をおいて置かれていたと述べ、「ヒュドレウマ」「アポロンのヒュドレウマ」「新しいヒュドレウマ」などの宿駅とその道のりを挙げる。', SRC.pliny6, '1世紀の記述', 'archive'],
        ['elephants', 10, 7, 'ゾウが通った近道', 'ベレニケからアポロノスポリス・メガレー（エドフ）への道は、プトレマイオス2世の治世の終わり、おそらく前257年ごろに開かれた。ベレニケで陸揚げされた戦象は、この比較的短い道を通ってナイルのアポロノスポリスへ連れて行かれた。', SRC.edfuRoad, '前3世紀', 'archive']],
      people: [['camel', 'ラクダ引き ハロス', 'pattig', 8, 3, '昼は岩陰で休み、夜に進む。それがこの道の歩き方だ。', [['水場のこと', '水場には砦があって、兵が井戸を守っている。勝手に水を汲むと叱られるぞ。'], ['積荷のこと', '東から来るのは胡椒と布、西から来るのはぶどう酒と銀貨だ。'], bye('道しるべの石を見失うな。')]]]});
    // Middle Egypt: Lycopolis to Panopolis; Panopolis to the Theban road
    makeRoad({id: 'road_lyco_pano', title: '中エジプトのナイル街道 — リュコポリスからパノポリスへ', sub: '川沿いの村と畑を抜けて', kind: 'nile_e', at: {up: 7, down: 7}, seed: 17, theme: 'egypt_temple', city: 'panopolis',
      hint: '北の出口はリュコポリスへ、南の出口はパノポリスへ。',
      ends: {up: {zone: 'lycopolis', dir: 'down'}, down: {zone: 'panopolis', dir: 'up'}},
      people: [['potter', '壺作り タウェレス', 'oasis_healer', 5, 6, '川の泥はよい壺になるの。乾いた季節に、たくさん焼いておくのよ。', [['町のこと', '北のリュコポリスは狼の神の町、南のパノポリスはミンの神の町よ。'], ['仕事のこと', '水甕、皿、ランプ。市の日に売りに行くの。'], bye('水甕が要るなら、帰りに寄ってね。')]]]});
    Z('lycopolis').exits.right = {target: 'road_lyco_pano', ...arrivalNear(Z('road_lyco_pano'), 'up')};
    const rnt = Z('road_nile_thebes'), pano = Z('panopolis');
    pano.exits.down = {target: 'road_nile_thebes', ...arrivalNear(rnt, 'up')};
    pano.exits.right = {target: 'road_nile_thebes', ...arrivalNear(rnt, 'up')};
    // Fayum and Memphis
    makeRoad({id: 'road_illahun', title: 'ファイユームの谷口からメンフィスへ', sub: '運河に沿ってナイルの谷へ出る道', kind: 'canal', at: {up: 7, down: 7}, seed: 19, theme: 'egypt_delta', city: 'memphis',
      hint: '北の出口はメンフィスへ、南の出口はナルムティスへ。',
      ends: {up: {zone: 'memphis', dir: 'down'}, down: {zone: 'narmouthis', dir: 'up'}},
      people: [['herd', '牛飼い ハルシエシス', 'pattig', 10, 6, '運河の水門が開く日は、牛を早めに渡しておかないとな。', [['運河のこと', 'ナイルの水は、この運河で盆地へ流れ込む。水門の番人は偉いのさ。'], ['メンフィスのこと', '古い都だ。西の砂漠の上に、昔の王の墓が並んでいる。'], bye('橋の上で牛とすれ違うときは、気をつけな。')]]]});
    makeRoad({id: 'road_fayum_south', title: 'ファイユーム盆地南部の道', sub: '水路と畑のあいだを、テブトゥニスを経て', kind: 'canal', at: {up: 7, down: 7}, seed: 23, theme: 'egypt_delta', city: 'narmouthis',
      hint: '北の出口はクロコディロポリス（ファイユームの中心都市）へ、南の出口はナルムティスへ。道ばたの記録からテブトゥニスの神殿へ歩けます。',
      ends: {up: {zone: 'fayum', dir: 'down'}, down: {zone: 'narmouthis', door: 'fayum', title: 'ファイユーム盆地南部の道'}},
      people: [['farmer', '麦畑の農夫 オルセヌーフィス', 'pattig', 10, 7, '盆地の水は運河しだい。水の割り当てで、村どうしがよく揉めるのさ。', [['テブトゥニスのこと', 'ワニの神さまの大きな神殿がある村だ。神官が多くて、書きものも多い。'], ['北の町のこと', '盆地の中心の町にも、ワニの神殿がある。神殿の池に、聖なるワニがいるそうだ。'], bye('水路に落ちるなよ。ワニがいるかもしれん。')]]]});
    makeRoad({id: 'road_delta_west', title: 'デルタ西縁の街道', sub: 'メンフィスからアレクサンドリアへ、カノポス支流に沿って', kind: 'nile_e', at: {up: 7, down: 7}, seed: 29, theme: 'egypt_delta', city: 'memphis',
      hint: '北の出口はアレクサンドリアへ、南の出口はメンフィスへ。西の砂漠の側に、スケティス（ナトロンの谷）への道しるべがあります。',
      ends: {up: {zone: 'alexandria', dir: 'down'}, down: {zone: 'memphis', dir: 'up'}},
      people: [['salt', 'ナトロン運び ペトシリス', 'pattig', 9, 7, '西の谷の塩（ナトロン）を、アレクサンドリアのガラス工房へ運ぶんだ。', [['西の谷のこと', '塩の湖が並ぶ窪地だ。夏は湖が干上がって、白い塩が残る。'], ['ナトロンの使い道', '洗いもの、ガラス、それに亡くなった人の手当てにも使う。'], bye('谷へ行くなら、水を多めに。')]]]});
    // Scetis now lies off the western Delta road, not beside the two cities
    const rdw = Z('road_delta_west');
    for (const id of ['alexandria', 'memphis']) Z(id).districtDoors = (Z(id).districtDoors || []).filter(d => d.target !== 'scetis');
    const sct = besidePath(rdw, 3, 4, rdw._taken);
    const sctRec = rec(rdw, 'scetis', sct.x, sct.y, 'スケティスへの道しるべ', '西の砂漠の窪地には、ナトロン（天然のソーダ）の採れる塩湖が並ぶ。のちに修道者の住まう「スケティス」として知られる谷である。', SRC.scetesWiki, '3世紀の窪地', 'archive');
    const sctDoor = doorNear('road_delta_west', sctRec, 'scetis', 'スケティス（ナトロンの谷）', 'スケティス（ナトロンの谷）へ進む', arrivalNear(Z('scetis'), 'right'));
    Z('scetis').exits.left = {target: 'road_delta_west', x: sctDoor.x, y: sctDoor.y};
    Z('scetis').exits.right = {target: 'road_delta_west', x: sctDoor.x, y: sctDoor.y};
    makeRoad({id: 'road_delta_east', title: 'デルタ東縁の街道', sub: 'メンフィスから北東のペルシウムへ', kind: 'delta', at: {left: 5, up: 8}, seed: 31, theme: 'egypt_delta', city: 'pelusium',
      hint: '西の出口はメンフィスへ、北の出口はペルシウムへ。',
      ends: {left: {zone: 'memphis', dir: 'right'}, up: {zone: 'pelusium', dir: 'down'}},
      people: [['papyrus', 'パピルス刈り タムーニス', 'oasis_healer', 10, 4, '沼のパピルスは、紙にも、舟にも、籠にもなるのよ。', [['紙の作り方', '茎を薄く裂いて、縦と横に重ねて叩くの。乾けば一枚の紙になるわ。'], ['東の町のこと', 'ペルシウムは国境の町。東から来る人は、みんなあそこを通るの。'], bye('沼の道は、ぬかるみに気をつけて。')]]]});
    makeVoyage({id: 'lake_delta_north', title: 'デルタ北岸の潟湖を渡る舟', sub: 'ペルシウムからアレクサンドリアへ、潟湖と水路を抜けて', theme: 'egypt', city: 'alexandria', badge: '旅路・潟湖の渡し',
      hint: '舟の西の端からアレクサンドリアへ、東の端からペルシウムへ。デルタの北の潟湖と水路をたどる道のりを、一艘の舟の上に縮約しています。舟と船頭は創作です。',
      scope: 'デルタ北岸の潟湖を渡る道のりを一艘の舟に縮約した模式図です。航路・舟・船頭は創作です。',
      ends: {left: {zone: 'alexandria', dir: 'right'}, right: {zone: 'pelusium', dir: 'left'}},
      people: [['boatman', '潟湖の船頭 パニスケ', 'pattig', 8, 4, '浅いところは竿で押す。潟湖は鏡のように静かだが、底の泥は深いぞ。', [['潟湖のこと', '海と川のあいだの水だ。魚も鳥も多い。'], ['どこへ着く？', '西の端まで行けばアレクサンドリア、東へ戻ればペルシウムだ。'], bye('舟べりから身を乗り出すなよ。')]]]});
    makeRoad({id: 'road_babylon', title: 'ナイルに沿ってバビロンへ', sub: 'メンフィスから北の河港へ', kind: 'nile_e', at: {up: 7, down: 7}, seed: 37, theme: 'egypt', city: 'memphis',
      hint: '北の出口はバビロンの河港へ、南の出口はメンフィスへ。',
      ends: {up: {zone: 'babylon', dir: 'down'}, down: {zone: 'memphis', door: 'babylon', title: '北へ・バビロンへの道'}},
      people: [['boatwright', '舟大工 パシオン', 'pattig', 9, 3, '河港には、上りの舟も下りの舟も集まる。修理の仕事には困らないさ。', [['バビロンのこと', '川の東岸の古い町だ。運河の口があって、紅海まで水路が続いていたこともある。'], ['西の岸に見えるもの', '砂漠の上の三角の山は、昔の王の墓だ。'], bye('渡し場は混むから、早めにな。')]]]});
    makeRoad({id: 'road_libya_coast', title: 'リビア海岸の道', sub: '海沿いに西へ進み、砂漠を南のシーワへ', kind: 'coast_n', at: {right: 5, down: 7}, seed: 41, theme: 'desert', city: 'alexandria',
      hint: '東の出口はアレクサンドリアへ、南の出口はシーワ・オアシスへ。',
      ends: {right: {zone: 'alexandria', door: 'siwa_oasis', title: '西へ・リビア海岸の道'}, down: {zone: 'siwa_oasis', dir: 'left'}},
      people: [['herder', '羊飼い ムタル', 'pattig', 9, 7, '海沿いは雨が少し降るから、羊の草がある。南へ行くと、もう砂しかない。', [['オアシスへの道', '泉から泉へ、何日も歩く。案内なしで行く者はいない。'], ['海について聞く', '冬は風が強い。船は港で春を待つ。'], bye('砂嵐の兆しがあったら、引き返せ。')]]]});
    makeRoad({id: 'road_oases', title: '西方砂漠のオアシス路', sub: 'ファラフラとバハリヤの方を通って', kind: 'desert', at: {up: 7, down: 7}, seed: 43, theme: 'desert', city: 'kellis',
      hint: '北の出口はシーワ・オアシスへ、南の出口はケリスへ。',
      ends: {up: {zone: 'siwa_oasis', dir: 'down'}, down: {zone: 'kellis', door: 'siwa_oasis', title: '北へ・西方砂漠のオアシス路'}},
      people: [['guide', '砂漠の案内人 イラバ', 'pattig', 9, 4, '白い岩の原を越えたら、次の泉までまる二日だ。', [['泉のこと', 'オアシスごとに水の味が違う。塩辛い泉もある。'], ['どんな人が通る？', 'なつめ椰子やぶどう酒を運ぶ隊商、それに役人だ。'], bye('夜は冷える。毛布を忘れるな。')]]]});
    // Levant
    makeRoad({id: 'road_judaea', title: 'ユダヤの山地へ上る道', sub: 'カエサレアからアエリア・カピトリーナへ', kind: 'hills', at: {left: 5, right: 5}, seed: 47, theme: 'levant', battleBg: 'orient', city: 'levant_caesarea',
      hint: '西の出口はカエサレア・マリティマへ、東の出口はアエリア・カピトリーナへ。',
      ends: {left: {zone: 'levant_caesarea', dir: 'right'}, right: {zone: 'levant_aelia', door: 'levant_caesarea', title: '西へ・カエサレアへの道'}},
      people: [['olive', 'オリーブ摘み ミリアム', 'oasis_healer', 6, 3, '段々畑のオリーブは、秋に棒で叩いて落とすの。', [['山の町のこと', '丘の上の町には、軍団の兵が多いわ。'], ['海の町のこと', 'カエサレアには大きな港と劇場があるそうよ。'], bye('坂道は、ゆっくりね。')]]]});
    makeRoad({id: 'road_via_maris', title: '海沿いの道 — ガザからカエサレアへ', sub: '地中海の砂丘と港町をつないで', kind: 'coast_w', at: {up: 7, down: 7}, seed: 53, theme: 'levant', battleBg: 'orient', city: 'v15_gaza_port',
      hint: '北の出口はカエサレア・マリティマへ、南の出口はガザ・マイウマの船着場へ。西は地中海です。',
      ends: {up: {zone: 'levant_caesarea', dir: 'down'}, down: {zone: 'v15_gaza_port', door: 'levant_caesarea', title: '北へ・海沿いの道'}},
      people: [['muleteer', 'ラバ追い ザブダ', 'pattig', 9, 6, '海沿いは平らで歩きやすい。だが砂に車輪を取られる。', [['港のこと', '北のカエサレアは、王ヘロデが造った港だと聞く。'], ['積荷のこと', '港に着いた荷を北の町へ運ぶ。品物はその時どきさ。'], bye('砂丘の向こうは、すぐ海だ。')]]]});
    makeRoad({id: 'road_incense', title: '香料の道 — ネゲヴを越えて', sub: 'ガザから東のペトラへ', kind: 'desert', at: {left: 5, right: 5}, seed: 59, theme: 'desert', battleBg: 'orient', city: 'levant_petra',
      hint: '西の出口はガザの船着場へ、東の出口はペトラへ。',
      ends: {left: {zone: 'v15_gaza_port', door: 'levant_petra', title: '東へ・香料の道'}, right: {zone: 'levant_petra', dir: 'left'}},
      people: [['nabataean', 'ナバテアの隊商 アウシャルロ', 'pattig', 7, 3, '乳香と没薬は、この道を通って海へ出る。昔ほどではないがな。', [['ペトラのこと', '岩を彫った町だ。谷の奥に、大きな墓の正面が見える。'], ['砂漠の水', '雨水を溜める池を、昔の人がたくさん掘ってくれた。'], bye('昼の砂は、足が焼けるぞ。')]]]});
  }

  function buildNileTemples() {
    const EST = '寸法を示した部分は記録の史料に基づき、それ以外の比例・平面・内部の配置は推定です。3世紀中葉の祭儀の様子は確定できず、神官・会話・試問は学習用の創作です。';
    // ---- Dendera, on the road from Panopolis to Thebes
    templeDungeon({id: 'dendera_temple', parent: 'road_nile_thebes', city: 'thebes', title: 'デンデラのハトホル神殿', sub: 'ティベリウスの前室と、ハトホルの柱', scope: EST,
      anchor: {key: 'dendera', x: 11, y: 2, title: 'デンデラ（テンテュラ）への道', desc: 'デンデラはナイル西岸、ケナの南およそ5 kmの対岸にある町である。女神ハトホルの神殿は、大きな石の屋根と柱、暗い部屋、地下の秘室まで、ほとんど完全な姿で残っている。', src: SRC.dendLP, period: '現在の遺跡の状態'},
      hint: '正面のハトホル柱の並ぶ前室から、神殿の中へ入れます。南の出口から街道へ戻れます。',
      court: {fill: 'R', set: [[2, 5, 'T'], [13, 5, 'T'], [2, 8, 'G'], [13, 8, 'G']]},
      model: {name: 'デンデラのハトホル神殿', reliefs: false, stone: '#d2bb92', stone2: '#bfa47b', capital: '#dcc69f', zf: 3.5,
        hall: {W: 41, D: 25, H: 18, nx: 6, nz: 4, colH: 15, colR: 1.15, kind: 'dendera-hathor', screen: true, screenH: 7.5, roofKiosk: {dx:-10, dz:65, w:9, h:5, baseH:13, hathorPerimeter:true}},
        inner: [{W: 34, D: 20, H: 15}, {W: 34, D: 46, H: 13}]},
      records: [
        ['pronaos', 3, 5, 'ティベリウスの前室', '大きな列柱室（前室）は1世紀にティベリウス帝が加えた。それまでの神殿と違って、正面は柱のあいだを低い仕切り壁でつないだ造りで、天井と、ハトホルの顔をもつシストルム形の柱頭が外から見える。柱は24本ある。', SRC.dendSI, '1世紀'],
        ['size', 12, 5, '神殿の大きさ', '1911年のブリタニカ百科事典によれば、神殿は後期プトレマイオス朝に着工されてアウグストゥスの時代に完成した。砂岩の神殿は前から奥まで約300フィート（約91 m）、前室は幅約135フィート（約41 m）で、建物全体のおよそ三分の一を占める。正面に6本、天井を支えて18本の柱が立つ。ゲームの前室の奥行きと高さは推定。', SRC.dendBrit, '寸法は19世紀以来の計測'],
        ['tentyra', 4, 8, 'ワニを嫌う町', 'ストラボン『地理書』17.1.44によれば、テンテュラの人々はアフロディテ（ハトホル）を崇め、その神殿の奥にはイシスの神殿があった。ほかのエジプト人がワニを崇めるのに、この町の人々はワニをとくに忌み嫌って狩った。', SRC.st44, '前1世紀末の記述']],
      talk: [['pilgrim', '巡礼の女 タシェリトミン', 'oasis_healer', [11, 8], '女神さまの祭りの日には、川を舟が埋めつくすのよ。', [['祭りのこと', '年に一度、女神さまは舟に乗って南のエドフへ旅をなさるの。'], ['柱の顔のこと', '牝牛の耳をもつ女神さまのお顔よ。四方を見守っておられるの。'], bye('中は暗いから、灯りの近くを歩いてね。')]]],
      inner: {id: 'dendera_hall', title: 'デンデラのハトホル神殿 — 前室', sub: '24本のハトホル柱と、空を描いた天井', columnH: 4.2, badge: 'ハトホル神殿の内部',
        doorTitle: '前室の入口', doorLabel: '前室に入る', hint: '奥へ進むと聖所への扉。南の出口から神殿の前へ戻れます。',
        rows: hallRows(grid6x4()),
        lores: [['hathorcapital', 5, 8, 'columnbase', '四方を見つめるハトホルの柱頭', '柱を見上げると、女神の顔が四方を向く。鬘の両脇から、牛の耳が張り出している。その上の小さな祠形の部分までが一組で、女神の祭祀で鳴らす楽器シストルムをかたどっている。現地に残る鬘には青と白の縞、端には赤が見える。上の祠の下には多色の帯が巡る。模型の顔立ち・色の濃さ・帯の幅は写真を参照した復元。', SRC.hathorPronaos, 'ローマ時代の大前室'],
          ['solarceiling', 10, 8, 'columnbase', '前室の彩色天井を見上げる', '大前室の天井には、青い空を横切る太陽と月の旅が描かれている。中央の帯では翼を広げた鳥やコブラが太陽円盤に伴う。東側の太陽の旅を描いた区画では、朝の空の淡い青が昼に濃くなり、夕方にはさらに暗くなる。写真では清掃後に現れた天井中央の色を観察できる。', SRC.denderaCeilingPigments, 'ローマ時代の大前室'],
          ['zodiac', 1, 1, 'stoneblock', '黄道十二宮の天井', '屋上のオシリスの祠の前室の天井には、牡牛や天秤など、今日も知られる黄道十二宮をふくむ円形の星図の浮彫（デンデラの黄道帯）があった。ルーヴル美術館は前50年ごろの作とする。1821年に天井から切り出されてパリへ運ばれたもので、アッダーの時代にはまだ天井にあった。', SRC.dendZod, '前50年ごろ'],
          ['crypts', 14, 1, 'columnbase', '屋上の祠と壁の中の秘室', 'ブリタニカ百科事典（1911）によれば、屋上へは二つの階段で上り、そこにはオシリスを祀る小さな建物と部屋があった。壁の厚みの中には、浮彫で飾られた隠し通路と秘密の部屋（クリプト）が造られている。', SRC.dendBrit, 'プトレマイオス朝末期']],
        props: [[1, 9, 'lamp', '灯明'], [14, 9, 'lamp', '灯明']]},
      // behind the pronaos (PM VI 44 and 51, after Chassinat): the hall of appearances with six columns and its side
      // rooms, then the outer vestibule (offering hall); the zone behind that holds the inner vestibule and the sanctuary
      inner2: {id: 'dendera_appearances', title: 'デンデラ — 顕現の間と供物の間', sub: '6本の柱の広間と、両脇の小部屋', badge: 'ハトホル神殿の内部', columnH: 3.8,
        doorTitle: '前室の奥の扉', doorLabel: '奥の部屋へ入る', hint: '奥の扉から中央の間と至聖所へ進めます。南の出口から前室へ戻れます。', doorAt: [[7, 8], 1],
        rows: rowsOk(['################', '#######..#######', '#..............#', '#######..#######', '#..#........#..#', '#....O....O....#',
          '####........####', '#..#.O....O.#..#', '#..............#', '####.O....O.####', '#######vv#######'])},
      boss: {id: 'site_dendera_singer', name: 'ハトホルの歌い手 タシェリトイシス', role: 'シストルムを奏でる神殿の女性楽師（創作の人物）', sprite: 'oasis_healer', portrait: 'priest', rank: 'II', level: 22,
        label: '神殿の試問', accolade: 'ハトホルの前室', type: '神殿の記録', playerType: '伝承', theme: '前室・柱・ワニを嫌う町',
        intro: '女神さまの家に入る人には、まず、この前室のことを知っていてほしいの。',
        stance: '前室の建造、ハトホル柱の姿、テンテュラの人々の習わしを、記録にもとづいて述べる。',
        evidence: 'スミソニアン協会の写真資料の解説、ストラボン『地理書』17.1.44。',
        sources: [SRC.dendSI, SRC.st44],
        look: {sex: 'f', skin: '#9a6a4a', hair: '#15100b', hairStyle: 'long', beard: 'none', tunic: '#f1ead9', len: 'ankle', belt: '#c9a85c', head: 'headband', headCol: '#c9a85c', props: []},
        questions: qs([
          ['この前室（大列柱室）を加えたローマ皇帝は？', ['ティベリウス', 'ネロ', 'デキウス'], 0, '1世紀の皇帝です。', '前室は1世紀にティベリウス帝が加えた。', 'Smithsonian, Elisofon Archives', 'まず、この前室を建てた皇帝を。', 0],
          ['前室の柱頭に表されているのは？', ['ハトホルの顔をもつシストルム', '牡羊の頭', '開いたパピルスの花'], 0, '女神の楽器です。', '24本の柱の柱頭は、ハトホルの顔をもつシストルム（がらがら楽器）の形をしている。', 'Smithsonian, Elisofon Archives', '次に、柱の上のお顔を。', 0],
          ['ストラボンによれば、テンテュラの人々がとくに忌み嫌った動物は？', ['ワニ', '猫', '牡牛'], 0, 'ほかの町では聖なる動物です。', 'ストラボン『地理書』17.1.44は、テンテュラの人々がワニを忌み嫌い、狩ったと記す。', 'ストラボン『地理書』17.1.44', '最後に、この町の人々の嫌いなものを。', 1]]),
        scene: {opening: '前室の柱のあいだで、シストルムが小さく鳴っている。\n\n「女神さまの歌い手、タシェリトイシスよ。旅の方、この家のことを少し確かめさせてね。」',
          choices: [{id: 'music', label: 'その楽器は？', reply: 'シストルム。振ると、葦がそよぐような音がするでしょう。女神さまのお心をなだめる音なの。', trust: 2},
            {id: 'roman', label: 'ローマの皇帝もここに？', reply: '壁には皇帝たちがファラオの姿で描かれているわ。会ったことはなくても、女神さまに供物を捧げる人としてね。', trust: 1},
            {id: 'pass', label: '試問を受けたい。', reply: '三つ聞くわ。この前室と、柱と、町の習わしのこと。', trust: 1}],
          closing: '三つ問いましょう。'}}, bossAt: [9, 1]});
    {
      // the inner vestibule, and the sanctuary with the corridor round it and the chapels opening off the corridor
      // (PM VI 51, plan after Chassinat, Le temple de Dendara i, pl. xlv), shrunk to the squares
      const scope='至聖所を廊下が囲み、その外側に礼拝室が並ぶ配置は、Porter & Moss VI（Chassinat による平面図）に基づく。部屋の大きさと数はマス目に合わせて縮めた。';
      const pm={title: 'B. Porter and R. L. B. Moss, Topographical Bibliography VI (1939), Dendera', url: 'https://www.griffith.ox.ac.uk/topbib/pdf/pm6.pdf#page=70'};
      const front=INTERIOR_ZONES.dendera_appearances;
      const z=interiorZone('dendera_sanctuary', 'デンデラ — 中央の間と至聖所', '至聖所を囲む廊下と礼拝室', rowsOk(['################', '#..#..#..#..#..#', '#..............#',
        '#..#.#....#.#..#', '####.#..N.#.####', '#..#.#....#.#..#', '#..#.##..##.#..#', '#..............#', '#..............#', '#..............#', '#######vv#######']),
        {parentZone: front.id, parentCity: 'thebes', cityNodeId: 'thebes', theme: 'egypt_delta', interiorKind: 'temple', badgeType: 'ハトホル神殿の内部',
          arch3d: 'hall', archStyle: 'egypt', columnH: 3.6, siteEntrance: true, exitLook: {v: 'door'}, loreKind: '神殿の記録', siteArtwork: null, siteScope: scope, camPitch: .86, camDist: 10.5});
      z.hint = '奥の中央が至聖所。まわりの廊下から礼拝室に入れます。南の出口から顕現の間へ戻れます。' + scope;
      for (const x of [7, 8]) door(front, x, 1, z.id, '中央の間への扉', '奥の部屋へ入る', {x, y: 9});
      lore(z, 'sanctuary', 13, 8, 'stoneblock', '至聖所と礼拝室', '至聖所（聖舟の間）のまわりを廊下が囲み、その外側に女神とその家族の礼拝室が並ぶ。至聖所の前には二つの横長の間（中央の間と供物の間）がある。', pm, 'プトレマイオス朝末期');
    }

    // ---- Karnak and Luxor at Thebes
    templeDungeon({id: 'karnak_amun', parent: 'thebes', city: 'thebes', title: 'カルナクのアメン大神殿', sub: '未完成の第一塔門と第一中庭、その奥の大列柱室', scope: EST + ' 第一中庭の中央にタハルカの10本の柱を復元しました。周囲の祠堂の一部は省略しています。第一塔門の背後の日干し煉瓦の足場の大きさは推定です。',
      anchor: {key: 'karnak', x: 12, y: 1, free: true, title: 'アメン大神殿への参道', desc: 'カルナクのアメン=ラーの神域では、東西の軸に六つの塔門が並び、いちばん新しいのが第一塔門である。南へ向かう別の軸にも、塔門を備えた四つの中庭が続く。', src: SRC.karnakMem, period: '新王国時代〜前4世紀'},
      hint: '第一塔門をくぐると、大中庭を経て大列柱室へ。南の出口からテーベへ戻れます。塔門と大列柱室は記録の寸法による実寸です。',
      court: {fill: 'R', set: [[3, 6, 'R'], [12, 6, 'R'], [3, 8, 'R'], [12, 8, 'R']]},
      model: {name: 'カルナクのアメン大神殿', stone: '#cdb38a', stone2: '#b9996f', capital: '#d6bf96', zf: 3.5, footY: -.04,
        pylon: {w: 113, h: 31.65, hL: 21.7, hR: 31.65, unfinished: true, t: 14.5, gate: 12, gateH: 27.5, doorW: 7.4, doorH: 19.36, batter: 5, ramp: {L: 34, H: 19}},
        court: {L: 82, W: 101, cols: 12, colH: 10, colR: 1, kind: 'bud', back: false},
        hall: {W: 103, D: 52, H: 17, nx: 16, nz: 9, colH: 15, colR: 1.8, kind: 'bud', nave: {w: 8, n: 6, adj: 7, colH: 21, colR: 1.9, H: 24}},
        inner: [{W: 70, D: 30, H: 14}, {W: 46, D: 60, H: 10}],
        ramAvenue: true, taharqoKiosk:true,
        sphinxes: [{dx: -8.3, dz: 4.6}, {dx: 8.3, dz: 4.6}, {dx: -8.3, dz: 8.3}, {dx: 8.3, dz: 8.3}]},
      records: [
        ['rams', 4, 6, '前脚の間に王を守る羊頭スフィンクス', '西の参道の両側には、羊の頭をもつ砂岩のスフィンクスが向かい合う。像の長さは約3.6〜3.8メートル。長くそろえた前脚の間をのぞくと、胸の前で腕を組んだラメセス2世の小像が立つ。西参道の像はローマ時代にも並べ替えられた。ゲームでは参道の一部を示している。', SRC.karnakRams, '新王国期の像・ローマ時代の配置'],
        ['pylon', 3, 4, '未完成の第一塔門', '第一塔門は幅113 m、基部の厚さ14.5 m。ネクタネボ1世が神域を囲む大周壁とともに建てたが、ついに完成しなかった。北の塔は32段・約21.70 m、南の塔は45段・31.65 mで工事が止まり、完成していれば38〜40 mに達したとみられる。', SRC.karnakP1, '前4世紀（未完成）'],
        ['court', 11, 8, '第一中庭とタハルカの列柱', '塔門の奥の第一中庭はシェションク1世が造ったもので、およそ101 m×82 m。セティ2世の祠堂とラメセス3世の神殿の北の部分を囲む。その中央にタハルカが建てた独立した建物は、開花したパピルス柱が5本ずつ向かい合い、低い仕切り壁をはさんでいた。2列の間が広いため、調査者は屋根がなかったと推定している。', {title:'Digital Karnak「タハルカのキオスク」',url:'https://digitalkarnak.ucsc.edu/taharqo-kiosk/'}, '前10世紀の中庭・前7世紀のキオスク'],
        ['hall', 12, 4, '大列柱室', '大列柱室は幅103 m、奥行き52 m。134本の柱が立ち、中央の通路の両側の12本は高さ21 m、上に1.4 mの板石をのせ、柱頭の直径は5.4 m。ほかの柱は高さ15 mのつぼみ形のパピルス柱である。', SRC.karnakDK, '前13世紀'],
        ['strabo', 2, 9, '村々に分かれた古都', 'ストラボン『地理書』17.1.46によれば、ディオスポリスと呼ばれたテーベは、なお大きさの名残をとどめ、80スタディオンにおよんだ。多くの神殿が残るが、町は村々に分かれて住まわれていた。', SRC.st46, '前1世紀末の記述']],
      talk: [['villager', '参道の村人 パコイス', 'pattig', [12, 9], 'この大神殿のまわりにも、今は家が建ち並んでいる。それでも祭りの日は、神さまの舟がここを通るのさ。', [['神殿は古いの？', '千年よりもっと古い。王たちが代わるがわる、門や広間を足してきたんだ。'], ['柱の広間のこと', '中は柱の森だ。真ん中の柱は、大人が何人で囲んでも届かない。'], bye('塔門の影は涼しいぞ。')]]],
      inner: {id: 'karnak_hypostyle', title: 'カルナク — 大列柱室', sub: '柱の森と、中央の高い通路', columnH: 3.7, badge: 'アメン大神殿の内部', camPitch: .92,
        doorTitle: '大列柱室への門', doorLabel: '大列柱室へ入る', hint: '中央の通路の奥へ。南の出口から塔門の前へ戻れます。（柱の数と並びは模式表現です。）',
        rows: hallRows([[2, 2], [4, 2], [11, 2], [13, 2], [2, 4], [4, 4], [11, 4], [13, 4], [2, 6], [4, 6], [11, 6], [13, 6], [2, 8], [4, 8], [11, 8], [13, 8], [6, 2], [9, 2], [6, 4], [9, 4], [6, 6], [9, 6], [6, 8], [9, 8]], [[7, 1, 'N']]),
        lores: [['capPaint', 5, 8, 'columnbase', 'パピルスの柱に残った彩色', '通路の両側で柱頭の形が変わる。中央の背の高い柱は開いたパピルス、側列の低い柱はつぼみを表す。第59・68柱の修復記録には、赤い日輪や黄地の王名枠が見える。中央柱の植物文は別の彩色浮彫にも残る植物の緑を参考に描いた。葉の一枚ごとの配色、彩度、3世紀の退色の程度は推定を含む。', {title:'エジプト観光考古省「カルナク大列柱室の修復」2022年8月号・15頁（第59・68柱）',url:'https://www.mota.gov.eg/media/1gnnpogq/mota-newslatter-august-2022.pdf#page=15'}, '新王国期の列柱・現代の保存修復記録'],
          ['clerestory', 1, 1, 'stoneblock', '高窓の光', '中央の通路の12本の大円柱は、両側より一段高い屋根（クリアストーリー）を支えるためのものだった。高い屋根と低い屋根の段差には、石の格子をはめた窓が並び、薄暗い広間に光を入れた。', SRC.karnakCols, '前13世紀'],
          ['sety', 14, 1, 'columnbase', '二つの塔門のあいだ', '大列柱室は、すでにあった第二塔門と第三塔門のあいだの空地を埋めて造られた。メンフィス大学の大列柱室プロジェクトは、これを実質的にセティ1世の事業とみる。', SRC.karnakMem, '前13世紀']],
        props: [[1, 9, 'lamp', '灯明'], [14, 9, 'lamp', '灯明']]},
      boss: {id: 'site_karnak_priest', name: 'アメンの神官 ホルシアセ', role: 'アメン大神殿の神官（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'III', level: 25,
        label: '神殿の試問', accolade: 'アメンの柱の森', type: '神殿の記録', playerType: '伝承', theme: '大列柱室の柱と建造',
        intro: 'この柱の森を歩いた者として、数と高さと、造った王を答えてもらおう。',
        stance: '大列柱室の寸法と建造の経緯を、調査の記録にもとづいて述べる。',
        evidence: 'Digital Karnak の寸法、メンフィス大学の大列柱室プロジェクトの解説。',
        sources: [SRC.karnakDK, SRC.karnakMem], look: priestLook(),
        questions: qs([
          ['大列柱室に立つ柱の数は？', ['134本', '24本', '66本'], 0, '百を超えます。', '大列柱室には134本の柱が立つ。', 'Digital Karnak, Hypostyle Hall', 'まず、柱の数を。', 0],
          ['中央の通路の両側に並ぶ12本の大円柱の高さは？', ['約21 m', '約8 m', '約50 m'], 0, '他の柱は約15 mです。', '中央の12本は高さ21 m、他の柱は15 m。', 'Digital Karnak, Hypostyle Hall', '次に、いちばん高い柱を。', 0],
          ['第二塔門と第三塔門のあいだを埋めて、この広間を造らせた王は？', ['セティ1世', 'クフ王', 'プトレマイオス3世'], 0, '第19王朝の王です。', '大列柱室は主にセティ1世の事業で、ラメセス2世が装飾を進めた。', 'University of Memphis, Hypostyle Hall Project', '最後に、この広間を造った王を。', 1]]),
        scene: {opening: '高窓から落ちる光の中で、白い衣の神官が香炉を下ろした。\n\n「アメンの神官、ホルシアセだ。祭りの日には、この通路を神の舟が進む。」',
          choices: [{id: 'old', label: '神殿はどれほど古いの？', reply: '王たちは千年以上にわたって、門と広間を足してきた。この広間も、わたしの祖父の祖父のそのまた昔からある。', trust: 2},
            {id: 'now', label: '今も祭りはあるの？', reply: '昔ほど大きくはない。だが神は今もここにおられる。', trust: 1},
            {id: 'pass', label: '試問を受けたい。', reply: '柱の数と、高さと、造った王。三つだ。', trust: 1}],
          closing: '三つ問おう。'}}, bossAt: [9, 1]});

    templeDungeon({id: 'luxor_temple', parent: 'thebes', city: 'thebes', title: 'ルクソール神殿', sub: 'ラメセス2世の塔門とアメンヘテプ3世の列柱廊', scope: EST + ' ディオクレティアヌス帝期のローマ軍の城塞と皇帝崇拝の間（3世紀末）は、アッダーの時代より後なので表していません。',
      anchor: {key: 'luxor', x: 13, y: 9, free: true, title: 'ルクソール神殿への道', desc: 'アメンヘテプ3世が建てた神殿は、ナイルの岸に平行して建ち、スフィンクスの参道でカルナクのアメン大神殿と結ばれていた。', src: SRC.luxorBrit, period: '前14世紀の創建'},
      hint: '塔門をくぐると、列柱の中庭と列柱廊へ。南の出口からテーベへ戻れます。',
      court: {fill: 'R', set: [[4, 5, 'F'], [11, 5, 'F'], [2, 6, 'F'], [13, 6, 'F']]},
      model: {name: 'ルクソール神殿', stone: '#d0b58a', stone2: '#ba9c71', capital: '#d8c198', zf: 3.5,
        pylon: {w: 65, h: 24, t: 12, gate: 8, flags: true}, reliefs: {pylon: 'kadesh', crown: 'blue', swap: true},
        obelisks: [{dx: -10.2, dz: 4.6, h: 25}, {dx: 10.2, dz: 4.6, h: 23}], luxorKings:true, colossi:[-25,-15,-6.5,6.5,15,25].map(dx=>({dx,dz:3.3,h:Math.abs(dx)>7?11:14,standing:Math.abs(dx)>7})),
        court: {L: 57, W: 51, cols: 10, rows: 2, colH: 11, colR: .9, kind: 'bud', back: true},
        colonnade: {L: 52, n: 7, colH: 16, colR: 1.7, gap: 10},
        inner: [{W: 52, D: 45, H: 13}, {W: 36, D: 30, H: 10}]},
      records: [
        ['pylon', 2, 5, 'ラメセス2世の塔門', '高さ24 mの第一塔門はラメセス2世が建て、カデシュの戦いなどの戦勝の場面で飾った。門を挟んで王の座像が2体立ち、その外側に4体の立像が並ぶ配置を再現した。', {title:'メンフィス大学エジプト美術考古学研究所「Luxor Temple」',url:'https://www.memphis.edu/egypt/resources/colortour/luxor4.php'}, '前13世紀'],
        ['obelisk', 13, 8, '二本のオベリスク', '塔門の前には、桃色の花崗岩のオベリスクが二本立っていた。東の一本は高さ25 mで今もここに立ち、もう一本は1835年にパリへ運ばれた。ゲームでは3世紀の姿として、二本を並べている。', SRC.luxorSD, '前13世紀'],
        ['colonnade', 3, 9, 'アメンヘテプ3世の列柱廊', '北の端には塔門のある入口が計画されたが、設計が改められ、高さ16 mの14本の柱が並ぶ壮大な列柱廊が加えられた。これが神殿の最も目を引く特徴である。', SRC.luxorBrit, '前14世紀']],
      talk: [['scribe', '神殿の書記 パヌビス', 'egyptian_priest', [10, 8], '南のこの神殿は、カルナクのアメン神が年に一度お出ましになる「南の奥の間」だ。', [['祭りのこと', 'オペトの祭りだ。神の舟がスフィンクスの参道を通って、北の大神殿からここへ来る。'], ['巨像のこと', '塔門の前の王の像は、昔のラメセス王だ。どれも見上げるほど大きい。'], bye('柱廊の影を歩くといい。')]]],
      inner: {id: 'luxor_colonnade', title: 'ルクソール神殿 — 列柱廊', sub: '開いたパピルスの柱頭が並ぶ道', columnH: 3.7, badge: 'ルクソール神殿の内部', camPitch: .9,
        doorTitle: '塔門の門', doorLabel: '列柱廊へ進む', hint: '左右7本ずつのパピルス柱の間を進んでください。列柱廊の壁にオペト祭の行列をたどれます。手前の出口から塔門の前へ戻れます。',
        rows: hallRows([2,3,4,5,6,7,8].flatMap(z=>[[5,z],[10,z]]), [[7,1,'N']]),
        lores: [['sphinx', 1, 5, 'stoneblock', 'カルナクへの参道', 'アメンヘテプ3世の神殿はスフィンクスの参道でカルナクのアメン大神殿と結ばれていた。神殿はのちにトゥトアンクアメンとホルエムヘブが仕上げ、ラメセス2世が中庭・塔門・オベリスクを加えた。', SRC.luxorBrit, '前14〜13世紀'],
          ['opet',2,4,'relief','聖舟を運ぶオペト祭','アメンヘテプ3世の列柱廊の両壁には、カルナクとルクソールを往復する祭りの行列が彫られている。神々の舟を運ぶ人々とナイルの舟が、石の壁に描かれた物語をつなぐ。トゥトアンクアメン、ホルエムヘブらが装飾を仕上げた。',{title:'エジプト観光・考古省「ルクソール神殿」',url:'https://egymonuments.gov.eg/en/monuments/luxor-temple'},'第18王朝末期の浮彫'],
          ['later', 14, 5, 'columnbase', 'のちの城塞', '3世紀末、ディオクレティアヌス帝の時代に、神殿のまわりは日干し煉瓦の大きなローマ軍の城塞で囲まれ、王の祭祀の間はローマ皇帝の崇拝の場に改められた。アッダーの時代より後の出来事である。', SRC.luxorHMDB, '3世紀末（アッダーの時代より後）']],
        props: [[1, 9, 'lamp', '灯明'], [14, 9, 'lamp', '灯明']]},
      boss: {id: 'site_luxor_scribe', name: '列柱廊の書記 ペトアメヌオペ', role: 'ルクソール神殿の書記（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 23,
        label: '神殿の試問', accolade: '南の奥の間', type: '神殿の記録', playerType: '伝承', theme: '列柱廊・塔門・参道',
        intro: '書記として、神殿の帳面に書かれたことを確かめさせてもらう。',
        stance: '神殿の建造の順序と、北の大神殿との結びつきを述べる。',
        evidence: 'ブリタニカ百科事典「Luxor」。', sources: [SRC.luxorBrit], look: priestLook({props: ['codex']}),
        questions: qs([
          ['列柱廊に並ぶ大円柱は何本？', ['14本', '134本', '6本'], 0, '二列に並びます。', '列柱廊には高さ16 mの柱が14本並ぶ。', 'Britannica, Luxor', 'まず、柱の数を。', 0],
          ['中庭と塔門、オベリスクを加えた王は？', ['ラメセス2世', 'アメンヘテプ3世', 'ネクタネボ1世'], 0, '巨像の王です。', 'ラメセス2世が中庭・塔門・オベリスクを加えた。', 'Britannica, Luxor', '次に、塔門を建てた王を。', 0],
          ['この神殿と北のカルナクのアメン大神殿を結んでいたのは？', ['スフィンクスの参道', '地下の通路', '城壁'], 0, '祭りの行列が通りました。', 'スフィンクスの参道がカルナクの大神殿と結んでいた。', 'Britannica, Luxor', '最後に、北への道を。', 0]]),
        scene: {opening: '書記が膝の上の帳面から顔を上げた。\n\n「書記のペトアメヌオペだ。神殿の帳面に、旅の方の名も書いておこうか。」',
          choices: [{id: 'book', label: '何を記録しているの？', reply: '供物の数、祭りの日取り、修理の費用。神殿は大きな家だからね。', trust: 2},
            {id: 'opet', label: '祭りの行列は？', reply: '北の大神殿から、神の舟がスフィンクスの並ぶ道を通ってここへ来る。', trust: 1},
            {id: 'pass', label: '試問を受けたい。', reply: '柱と、塔門と、参道。三つ答えてくれ。', trust: 1}],
          closing: '三つ問おう。'}}, bossAt: [10, 9]});

    // ---- Abydos: the temple of Seti I and the Osireion behind it (between Panopolis and Dendera)
    const ABY = {
      strabo: {title: 'ストラボン『地理書』17.1.42（LacusCurtius 所収の英訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A3*.html#1.42'},
      ammian: {title: 'アンミアヌス・マルケリヌス『歴史』19.12.3–4（LacusCurtius 所収の英訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Ammian/19*.html#12.3'},
      arce: {title: '米国エジプト研究センター（ARCE）「Temple of Seti I, Abydos」', url: 'https://arce.org/temple-seti-i-abydos/'},
      isac4: {title: 'シカゴ大学 ISAC『The Temple of King Sethos I at Abydos』第4巻（第二列柱室）', url: 'https://isac.uchicago.edu/publications/temple-king-sethos-i-abydos-volume-iv-second-hypostyle-hall'},
      isac1: {title: 'シカゴ大学 ISAC『The Temple of King Sethos I at Abydos』第1巻（彩色図版）', url: 'https://isac.uchicago.edu/publications/temple-king-sethos-i-abydos-volume-i-chapels-osiris-isis-and-horus'},
      cenotaph: {title: 'Frankfort, de Buck & Gunn『The Cenotaph of Seti I at Abydos』（1933、Internet Archive）', url: 'https://archive.org/details/MEEF39.1'}
    };
    const ABY_SCOPE = '神殿の平面（L字形、七つの扉、列柱の数、二つの列柱室の奥行き）とオシレイオンの寸法は示した史料に基づきます。失われた第一塔門と第一中庭はこの場面に入れていません。第二中庭の壁、柱廊の柱の数と高さ、壁の高さ、南の翼の大きさ、裏手の塚の大きさは推定です。3世紀中葉の祭儀の様子は確定できず、人物・会話・試問は学習用の創作です。';
    const aby = templeDungeon({id: 'abydos_seti', parent: 'road_nile_thebes', city: 'thebes', title: 'アビュドスのセティ1世神殿', sub: '七つの扉の神殿と、裏手のオシレイオン', scope: ABY_SCOPE,
      anchor: {key: 'abydos', x: 4, y: 3, title: 'アビュドスへの道', desc: 'アビュドスはナイル西岸、砂漠の縁にあるオシリスの聖地である。ストラボン『地理書』17.1.42は、ここに堅固な石で造られた驚くべき建物「メムノニオン」があり、その下に深い泉があると記す。', src: ABY.strabo, period: '前1世紀末の記述'},
      hint: '第二中庭に立っています。斜路の上の柱廊の奥に、七つの扉が並ぶ正面。右手（北西）の塚の入口から、オシレイオンへ下りられます。南の出口から街道へ戻れます。',
      court: {fill: 'R', set: [[2, 6, 'T'], [13, 6, 'T'], [2, 9, 'G'], [13, 9, 'G']]},
      model: {seti: true, name: 'アビュドスのセティ1世神殿', stone: '#ddd0b3', stone2: '#c9b996', capital: '#e4d8bd', zf: 3.5,
        court: {L: 10, W: 56}, hall: {W: 56, D: 33.5, H: 12}, inner: [{W: 56, D: 20, H: 10}, {W: 56, D: 16, H: 9}]},
      records: [
        ['memnonium', 2, 5, 'ストラボンの「メムノニオン」', 'ストラボン『地理書』17.1.42は、アビュドスに堅固な石で造られた驚くべき王の建物「メムノニオン」があると述べる。今日セティ1世の神殿と呼ばれる建物で、石灰岩を主に、一部に砂岩を用いる。北東の入口から塔門（いまは失われた）、第一中庭、柱の並ぶ高台、第二中庭、斜路を経て、柱廊の前に出る。', ABY.strabo, '前13世紀の創建・前1世紀末の記述'],
        ['doors', 12, 5, '七つの扉と七つの礼拝室', '柱廊の奥の正面には七つの扉があり、それぞれ奥の七つの礼拝室（神格化されたセティ1世、プタハ、ラー・ホルアクティ、アメン・ラー、オシリス、イシス、ホルス）へ通じていた。ラメセス2世は中央の一つを残して扉をふさいだ。第一列柱室には砂岩のパピルス柱が12対24本、第二列柱室には12本ずつ3列36本が並ぶ。', ABY.arce, '前13世紀'],
        ['kinglist', 3, 8, '王名表の回廊と彩色浮彫', '神殿はL字形で、南の翼にはソカルとネフェルトゥムの礼拝室、聖舟の間、歴代の王の名を刻んだ「祖先の回廊」がある。セティ1世の時代の浮彫はきわめて精緻な浮き彫りで、ラメセス2世の時代のものは沈み彫り。浮彫の彩色の美しさから、シカゴ大学の報告書はカラー図版で刊行された。', ABY.isac1, '前13世紀'],
        ['oracle', 12, 8, 'ベスの神託所', 'アンミアヌス・マルケリヌス『歴史』19.12.3–4は、アビュドスにベスと呼ばれる神の神託所があり、人々が問いを書いた紙を聖所に残していったと記す。その紙が皇帝のもとへ送られ、裁判が開かれた。アッダーの時代より後、4世紀の出来事である。', ABY.ammian, '4世紀の記述（アッダーの時代より後）']],
      talk: [['pilgrim', 'オシリスの祭りに来た巡礼 タイス', 'oasis_healer', [10, 7], 'オシリスさまはこの地に眠っておられる。だからみんな、一度はアビュドスに来たいと願うのよ。',
        [['神殿のこと', '扉が七つあって、それぞれ違う神さまの部屋に通じているの。今は真ん中の扉しか開いていないけれど。'], ['裏の塚のこと', '神殿の裏に、木の植わった塚がある。下には大きな石の広間があって、深いところに水が湧くと聞いたわ。'], bye('よい旅を。オシリスさまのご加護を。')]]],
      inner: {id: 'abydos_osireion', title: 'オシレイオン — セティ1世の記念墓', sub: '花崗岩の柱と、水に囲まれた島', columnH: 3.7, badge: 'オシレイオンの内部', camPitch: .78, camDist: 11.5,
        doorTitle: 'オシレイオンの入口', doorLabel: 'オシレイオンへ下りる',
        hint: '西の入口から吹き込んだ砂の斜面に立っています。砂を下ると、10本の花崗岩の柱が立つ島へ渡れます。東の水路には水が湧いています。西の扉から地上へ戻れます。',
        rows: ['################', '#...~~~~~~~~~~~#', '#.............~#', '#....O.O.O.O.O~#', '<.............~#', '#.............~#', '#.............~#', '#....O.O.O.O.O~#', '#.............~#', '#...~~~~~~~~~~~#', '################'],
        lores: [
          ['pillars', 9, 5, 'stoneblock', '花崗岩の柱の島', '中央の広間は、まわりを水路に囲まれた島になっている。島には桃色の花崗岩の柱が北と南に5本ずつ、計10本立ち、そのうち7本は一枚石で、太さはおよそ2.35 × 2.1 m。上に花崗岩の梁をわたし、長さ10 mの屋根石をのせた。島から水路へは11段と12段の階段が約3.15 m下りる。', ABY.cenotaph, '前13世紀'],
          ['cells', 3, 3, 'stoneblock', '17の小部屋', '赤い砂岩の壁には、幅0.60 mの張り出しが巡り、その奥に小部屋が開く。長い辺に6つずつ、西に2つ、東に3つ、合わせて17。どれも幅約2 m、高さ約2 mである。', ABY.cenotaph, '前13世紀'],
          ['spring', 12, 5, 'stoneblock', '深い泉と、一枚石の通路', 'ストラボン『地理書』17.1.42は、メムノニオンの下の深いところに泉があり、並外れて大きな一枚石を屋根にした通路で下りていくと記す。この広間を指すと考えられている。', ABY.strabo, '前1世紀末の記述'],
          ['sand', 2, 6, 'stoneblock', '砂に埋もれた広間', '発掘したフランクフォートらは、この広間が長いあいだ西から東へ傾いた砂で埋まっていたと報告している。のちの時代には、南の列の東の3本の柱にコプトの人々の線描が、北の列の中央の柱にギリシア語の銘文が残された。砂の高さは推定である。', ABY.cenotaph, '後代の状態'],
          ['books', 1, 3, 'relief', '門の書と天空の女神', '入口からの通路の西の壁には、セティ1世の石棺と同じ「門の書」が刻まれ、のちにメルエンプタハが「死者の書」を加えた。横長の間の屋根石には天空の女神ヌト、東端の石棺の間の天井にはヌトとシューと星の表が描かれる。この広間の壁そのものには装飾がない。', ABY.cenotaph, '前13世紀'],
          ['mound', 1, 7, 'stoneblock', '木を植えた塚', '建物は2〜3 mの土で覆う計画で、上には木が植えられていた。植え穴にはナイルの黒い土が詰められ、針葉樹とタマリスクの木片が見つかっている。発掘は1902–03年のマリー、ナヴィル、1925–30年のフランクフォートらによる。', ABY.cenotaph, '前13世紀・20世紀の発掘']],
        props: [[2, 2, 'lamp', '灯明'], [2, 8, 'lamp', '灯明'], [8, 3, 'lamp', '灯明']]},
      boss: {id: 'site_abydos_scribe', name: '神殿の書記 パシェリエンイシス', role: 'アビュドスの神殿の書記（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 24,
        label: '神殿の試問', accolade: 'オシリスの聖地', type: '神殿の記録', playerType: '伝承', theme: 'メムノニオン・七つの扉・オシレイオン',
        intro: 'ここは神の墓所の上だ。答えを確かめてから通そう。',
        stance: 'ストラボンの記述と、神殿と地下の広間の造りを述べる。',
        evidence: 'ストラボン『地理書』17.1.42、ARCE「Temple of Seti I, Abydos」、Frankfort ほか『The Cenotaph of Seti I』。', sources: [ABY.strabo, ABY.arce, ABY.cenotaph], look: priestLook({props: ['codex']}),
        questions: qs([
          ['ストラボンはアビュドスのこの神殿を何と呼んだか？', ['メムノニオン', 'セラペイオン', 'ラビュリントス'], 0, '「メムノン」の名がついています。', 'ストラボン17.1.42は、堅固な石で造られた驚くべき建物「メムノニオン」と呼ぶ。', 'Strabo 17.1.42', 'まず、この神殿の名を。', 0],
          ['柱廊の奥の七つの扉のうち、ラメセス2世がふさがずに残したのは？', ['中央の一つ', '南の端の一つ', '七つすべて'], 0, '今も通れる扉です。', 'ラメセス2世は中央の一つを残して扉をふさいだ。', 'ARCE, Temple of Seti I', '次に、正面の扉を。', 1],
          ['オシレイオンの島に立つ柱は？', ['花崗岩の柱10本', '木の柱4本', '石灰岩の柱36本'], 0, '北と南に5本ずつです。', '島には桃色の花崗岩の柱が10本立ち、7本は一枚石である。', 'Frankfort et al., The Cenotaph of Seti I', '最後に、地下の広間を。', 2]]),
        scene: {opening: '砂の斜面の下で、書記が灯明をかざした。\n\n「書記のパシェリエンイシスだ。ここは王がオシリスのために造った、地の下の墓所だよ。」',
          choices: [{id: 'water', label: '水はどこから？', reply: '深いところから湧く。ナイルの水かさが上がると、水路の水も上がるのさ。', trust: 2},
            {id: 'sand', label: 'どうして砂が？', reply: '西の入口から長い年月をかけて吹き込んだ。掃き出しても追いつかない。', trust: 1},
            {id: 'pass', label: '試問を受けたい。', reply: '神殿の名、正面の扉、地下の柱。三つだ。', trust: 1}],
          closing: '三つ問おう。'}}, bossAt: [10, 5]});
    // the Osireion is a custom underground scene, entered from the north-west of the temple, not through it
    Object.assign(aby.B, {siteEntrance: false, arch3d: null, customScene: 'osireion', interiorKind: 'tomb', exits: {left: {target: 'abydos_seti', x: 13, y: 5}}});
    aby.A.districtDoors = (aby.A.districtDoors || []).filter(d => d.target !== 'abydos_osireion');
    for (const x of [13, 14]) door(aby.A, x, 4, 'abydos_osireion', 'オシレイオンの入口', 'オシレイオンへ下りる', {x: 1, y: 4});

    // ---- Alexandria: the catacombs of Kom el-Shoqafa, south-west of the Serapeum
    const SHO = {
      thesis: {title: 'Shipley（コーネル大学修士論文、2018）コム・エル＝シュカーファの地下墓', url: 'https://ecommons.cornell.edu/server/api/core/bitstreams/ba1c459d-5619-4ec2-b6de-eceddd5571dc/content'},
      wiki: {title: 'Wikipedia「Catacombs of Kom El Shoqafa」', url: 'https://en.wikipedia.org/wiki/Catacombs_of_Kom_El_Shoqafa'},
      rowe: {title: 'Rowe『Discovery of the Famous Temple and Enclosure of Serapis at Alexandria』（1946、Internet Archive）', url: 'https://archive.org/details/cASAE-2-1946'},
      mckenzie: {title: 'McKenzie, Gibson & Reyes「Reconstructing the Serapeum in Alexandria」JRS 94（2004）', url: 'https://www.cambridge.org/core/journals/journal-of-roman-studies/article/abs/reconstructing-the-serapeum-in-alexandria-from-the-archaeological-evidence/2B41066E2FD232545126880FC6D0E5F3'}
    };
    const SHO_SCOPE = '部屋の並び（螺旋階段・円形の広間・宴会の間・一段下の主墓室）と、主墓室の装飾の主題は史料に基づきます。部屋の大きさ、階段の段数、床の高さは推定です。墓守・会話は学習用の創作です。';
    const serapeum = Z('v13_alex_serapeum');
    if (serapeum) {
      const sho = interiorZone('alex_shoqafa', 'コム・エル＝シュカーファの地下墓', '螺旋階段と円形の広間、エジプトとローマの交わる墓室',
        ['################', '##...###########', '##...###########', '###.############', '##.....#...#...#', '<...O..:.......#', '##.....#...#...#', '################', '################', '################', '################'],
        {parentZone: 'v13_alex_serapeum', parentCity: 'alexandria', cityNodeId: 'alexandria', interiorKind: 'tomb', badgeType: '地下の墓', theme: 'alexandria', customScene: 'shoqafa',
          siteArtwork: null, loreKind: '地下墓の記録', siteScope: SHO_SCOPE, historyNote: SHO_SCOPE, camPitch: .8, camDist: 11, exits: {left: {target: 'v13_alex_serapeum', x: 2, y: 8}}});
      sho.hint = '螺旋階段を下りた円形の広間にいます。北は宴会の間、東の階段を下りると主墓室です。西の階段から地上へ戻れます。' + SHO_SCOPE;
      door(serapeum, 2, 9, 'alex_shoqafa', 'コム・エル＝シュカーファの地下墓', '地下墓へ下りる', {x: 1, y: 5});
      for (const l of [
        ['shaft', 2, 4, 'stoneblock', '螺旋階段と竪穴', '地上からの螺旋階段は、竪穴（シャフトA）のまわりを巡って下りる。内側の壁に開いた窓から、階段に光が入る。下りた先が最初の階と円形の広間である。地下墓は1〜2世紀に造られ、1900年、ロバが竪穴に落ちたことで再発見された。', SHO.thesis, '1〜2世紀'],
        ['triclinium', 3, 2, 'table', '宴会の間（トリクリニウム）', '円形の広間の先には宴会の間があり、岩を削った三つの寝台が部屋を囲む。死者を記念する食事が、ここで家族によって営まれた。', SHO.thesis, '1〜2世紀'],
        ['facade', 9, 4, 'columnbase', '二本の柱の正面', '主墓室は一段下にある。正面にはエジプト風の複合柱頭の柱が2本立ち、上の梁に翼のある日輪と、両脇にホルスの隼を刻む。前室には男女の像を納めた壁龕がある。', SHO.thesis, '1〜2世紀'],
        ['serpents', 10, 6, 'relief', '冠をかぶった守護の蛇', '墓室の扉の両脇には、二重冠をかぶり、ディオニュソスの杖（テュルソス）とヘルメスの杖（カドゥケウス）を持つ守護の蛇アガトダイモンが彫られ、その上にゴルゴンの顔の盾がある。', SHO.thesis, '1〜2世紀'],
        ['anubis', 12, 4, 'relief', 'ローマ兵の姿のアヌビス', '墓室の入口の内側には、ローマの兵士の装いをした二人のアヌビスが立つ。エジプトの神とローマの姿が一つになった、この墓の特徴をよく示す。', SHO.thesis, '1〜2世紀'],
        ['niches', 13, 5, 'relief', '三つの石棺と浮彫', '墓室の三つの壁龕には、花綱を刻んだ岩の石棺がある。中央の壁龕の奥には、獅子の寝台の上の遺体を整えるアヌビスと、トト、ホルス。左右の壁龕には、贈り物を受けるアピスの牡牛が彫られている。いちばん下の階は水に浸かり、1941–42年にロウが水を汲み出して調べた。', SHO.thesis, '1〜2世紀'],
        ['caracalla', 3, 6, 'stoneblock', '「カラカラの間」', 'となりにはもう一つの地下墓（ヒュポゲウム2）があり、「カラカラの間」と呼ばれ、ペルセポネの略奪の壁画が残る。二つはもともと別の墓で、つなぐ通路は墓荒らしが開けたものである。皇帝カラカラと馬の骨を結びつける話は言い伝えにすぎない。', SHO.thesis, '2〜3世紀']
      ]) lore(sho, ...l);
      for (const p of [[6, 4, 'lamp', '灯明'], [5, 6, 'lamp', '灯明'], [9, 6, 'lamp', '灯明'], [13, 6, 'lamp', '灯明']]) prop(sho, ...p);
      talker(sho, 'keeper', '墓守 アムモニオス', 'pattig', [5, 4], 'ここは家族の墓だ。記念の日には、上の宴会の間で食事をして死者をしのぶ。',
        [['下の墓室のこと', '一段下りると、柱の正面と、蛇とアヌビスに守られた扉がある。エジプトの神々だが、着ているのはローマの鎧だ。'], ['墓のはじまり', '昔の金持ちの一家が掘らせた。いまは石棺の奥に、壁を掘って何段も棚を作り、多くの人を葬っている。'], bye('足もとに気をつけて。階段は暗い。')]);
      rec(serapeum, 'serapis_temple', 1, 5, 'セラピスの神殿（推定復元）', 'ローマ時代のセラペイオンは、181年の火災の後に建て直され、217年ごろまでに完成した。ロウの発掘報告によれば、プトレマイオス朝の神域は173.70 × 77.00 m、ローマ時代には北へ32 m広げられ、灰色の花崗岩の列柱は高さ7.10〜7.15 m。ここでは中庭を縮めて表し、セラピスの神殿を西の端に置いた。神殿の柱の様式、大きさ、基壇の高さは推定である。', SHO.rowe, '3世紀初め（推定復元）', 'temple');
    }

    // ---- New Egyptian sites (batch A): districts with a forecourt and true-scale monuments to the north
    function siteDistrict(D) {
      const parent = Z(D.parent); if (!parent) return null;
      parent._taken = parent._taken || new Set();
      const a = D.anchor, p = a.free ? {x: a.x, y: a.y} : besidePath(parent, a.x, a.y, parent._taken);
      const anchorId = rec(parent, a.key, p.x, p.y, a.title, a.desc, a.src, a.period, 'temple');
      parent.localMap?.features?.push(a.title);
      const A = districtZone(D.id, D.parent, D.title, D.sub, rowsOk(D.rows || forecourtRows(D.court || {})), {badgeType: D.badge || '遺跡を歩く', siteArtwork: null,
        ...(D.city ? {parentCity: D.city, cityNodeId: D.city} : {}), camYaw: 0, camPitch: D.camPitch ?? .3, camDist: D.camDist ?? 14, landMax: 200, landFovMax: 60, ...(D.extra || {})});
      A.hint = D.hint + D.scope; A.archaeologyCaption = D.caption; A.siteEvidence = '記録の内容は示した史料の要約です。' + D.scope; A.localMap.limit = D.scope;
      enterFrom(D.parent, anchorId, A, D.title, D.enterLabel || D.title + 'へ歩く');
      const back = parent.districtDoors[parent.districtDoors.length - 1]; back.spawn = {x: 7, y: 9};
      for (const r of D.records) record(A, ...r);
      for (const t of D.talk || []) talker(A, ...t);
      return A;
    }
    const NS = {
      tebIFAO: {title: 'IFAO「Tebtynis」発掘調査の紹介', url: 'https://www.ifao.egnet.net/archeologie/tebtynis/'},
      tebPDF: {title: 'IFAO「Tebtynis」調査報告（2015）', url: 'https://www.ifao.egnet.net/uploads/docs/sites/IFAO-tebtynis_2015.pdf'},
      tebBerk: {title: 'カリフォルニア大学バークレー校 バンクロフト図書館「Tebtunis Papyri: About」', url: 'https://www.lib.berkeley.edu/visit/bancroft/tebtunis-papyri/about-us'},
      tebCroc: {title: 'Berkeley News「Crocodile mummies」（2021）', url: 'https://news.berkeley.edu/2021/03/02/crocodile-mummies/'},
      narPisa: {title: 'ピサ大学エジプト学「Medinet Madi」発掘調査', url: 'https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/'},
      narHymn: {title: 'マックス・プランク科学史研究所の叢書（MPRL）に収められたイシドロスの賛歌', url: 'https://mprl-series.mpg.de/studies/10/15/index.html'},
      narOstr: {title: 'OpenEdition Books（CTHS）所収の「ナルムーティスのオストラコン」', url: 'https://books.openedition.org/cths/1200'},
      nauEES: {title: 'エジプト調査協会（EES）「Naukratis in its riverine environment」', url: 'https://www.ees.ac.uk/resource/naukratis-in-its-riverine-environment.html'},
      nauSpencer: {title: 'Spencer によるナウクラティスの大周壁の調査報告（大英博物館エジプト・スーダン研究紀要 BMSAES 17、2011）', url: 'https://ancientportsantiques.com/wp-content/uploads/Documents/PLACES/Egypt-Libya/NileDelta/Naukratis-Spencer2011.pdf'},
      nauHdt: {title: 'ヘロドトス『歴史』2.178–179（Rawlinson 英訳、Wikisource）', url: 'https://en.wikisource.org/wiki/History_of_Herodotus/Book_2'},
      nauWiki: {title: 'Wikipedia「Naucratis」', url: 'https://en.wikipedia.org/wiki/Naucratis'},
      athTue: {title: 'テュービンゲン大学「Athribis」発掘調査', url: 'https://uni-tuebingen.de/en/80785'},
      athPast: {title: 'The Past「Athribis: the temple of Ptolemy XII」', url: 'https://the-past.com/review/travel/athribis-the-temple-of-ptolemy-xii/'},
      athIdw: {title: 'idw「プトレマイオス8世の塔門の発見」', url: 'https://idw-online.de/en/news843532'},
      athZod: {title: 'The Past「アトリビスの墓の星座図の修復」', url: 'https://the-past.com/news/restoration-work/'},
      atdWiki: {title: 'Wikipedia「Athribis」', url: 'https://en.wikipedia.org/wiki/Athribis'},
      atdPAM: {title: 'Myśliwiec「Tell Atrib 1994」Polish Archaeology in the Mediterranean 6（1995）', url: 'https://bazhum.muzhp.pl/media/texts/polish-archaeology-in-the-mediterranean/1995-tom-6/polish_archaeology_in_the_mediterranean-r1995-t6-s37-47.pdf'},
      akoJP: {title: '古代学協会 アコリス調査団「アコリスについて」', url: 'https://akoris.jp/about.html'},
      akoFi: {title: 'Holthoer & Ahlqvist によるテヘナ・エル＝ゲベルの「ローマ神殿」の報告（Studia Orientalia、1974）', url: 'https://journal.fi/store/article/view/49826/14864'},
      akoKaken: {title: '科学研究費助成事業「アコリス遺跡の調査」報告', url: 'https://kaken.nii.ac.jp/grant/KAKENHI-PROJECT-62043089/'}
    };
    const NEW_EST = '位置関係と縮約は探索のための補完です。人物・会話は学習用の創作です。';
    siteDistrict({id: 'tebtunis_town', parent: 'road_fayum_south', city: 'narmouthis', extra: {landEye: [7.5, 12, 1, 4.5], landFovMax: 55}, title: 'テブトゥニスの町とワニの墓地', sub: '神殿へ続く石の道、会食の広間、家並み',
      scope: '参道の幅、会食の広間（デイプネテリオン）、家並み、穀物倉、ワニのミイラの存在は調査報告に基づきます。広間・家・倉の大きさと並び、墓の位置は推定です。' + NEW_EST,
      caption: '参道の幅と建物の種類は調査報告に基づく · 配置と大きさは推定',
      anchor: {key: 'tebtunis_town', x: 9, y: 6, title: 'テブトゥニスの町', desc: 'テブトゥニスは前1800年ごろに始まり、プトレマイオス朝からローマ時代に栄えた。町の文書は3世紀にも書かれ続けている。', src: NS.tebIFAO, period: '前2千年紀〜ローマ時代'},
      hint: '石の道の北の端に、ソクネブトゥニス神殿の門。道の西に会食の広間、東に家並み。道ばたには開いた墓があります。南の出口から盆地の道へ戻れます。',
      records: [
        ['lane', 2, 5, '狭められた参道', 'ヘレニズム時代の参道は全幅33 m あったが、1世紀の終わりからは幅およそ6 m の石敷きの道に狭められ、両側を壁で仕切られた。道沿いには宗教結社が会食をした広間（デイプネテリオン）が並び、ギリシア風の列柱の中庭をもつ大きな家もあった。', NS.tebPDF, '1世紀末からの姿'],
        ['houses', 12, 5, '家並みと穀物倉', '神殿の東には前3世紀初めから後2世紀末まで住まいの区画が広がり、公衆浴場、大きな穀物倉（テサウロス）、砂漠警察の詰所、イシス＝テルムティスの礼拝所もあった。1世紀の木の窓枠も残っている。', NS.tebPDF, '前3世紀〜後2世紀'],
        ['crocodiles', 3, 8, 'パピルスに包まれたワニ', '1899年12月3日、グレンフェルとハントはここで千体を超えるワニのミイラを見つけた。作業員が投げ捨てた一体が割れ、中から反古のパピルスが出てきた。パピルスで包まれていたのは、そのうち31体だった。', NS.tebCroc, 'プトレマイオス朝の埋葬・1899年の発見'],
        ['papyri', 12, 8, '2万6千のパピルス', 'テブトゥニスのパピルスはカリフォルニア大学バークレー校に2万6千点以上が収められている。町の文書の多くは後1〜3世紀のもので、216年12月22日付けの文書（P.Tebt. 333）もある。町は3世紀にも生きていた。', NS.tebBerk, '前3世紀〜後3世紀']],
      talk: [['scribe', '村の書記 ホロス', 'egyptian_priest', [10, 7], '税の帳簿、畑の測り直し、葬式の届け出。村の書記は忙しいのさ。',
        [['ワニの墓のこと', 'ソクネブトゥニスさまはワニの姿の神だ。だから死んだワニも、丁寧に布で包んで葬る。古い書付を詰め物にすることもある。'], ['会食の広間のこと', '組合の者が集まって、神さまの祭りの日に食事をする。会費を払わないと、追い出されるよ。'], bye('神殿の門は北の端だ。')]]]});
    siteDistrict({id: 'narmouthis_dromos', parent: 'narmouthis', city: 'narmouthis', extra: {landEye: [7.5, 9, 1, 3.4], landFovMax: 45}, title: 'ナルムーティスの参道', sub: 'スフィンクスの並ぶ道と、獅子と小祠',
      scope: '参道の長さ（約230 m）、スフィンクス、獅子4体と雌獅子1体、周壁と南の門、イシドロスの賛歌、中王国の神殿は調査報告に基づきます。小祠・門・前室の大きさ、スフィンクスの数と間隔は推定です。3世紀末のローマ軍の陣営はアッダーの時代より後なので表していません。' + NEW_EST,
      caption: '参道の長さと神殿の構成は調査報告に基づく · 像の数と間隔は推定',
      anchor: {key: 'dromos', x: 8, y: 2, title: '神殿への参道', desc: '町の北に、レネヌテトとソベクの神殿がある。南の小祠から、スフィンクスの並ぶ長い参道が神域の南の門へ続く。', src: NS.narPisa, period: '中王国〜プトレマイオス朝'},
      hint: '南の小祠の脇に獅子の像。参道を北へ進むと、日干し煉瓦の周壁の門と、賛歌を刻んだ門柱の前室。南の出口から町へ戻れます。',
      records: [
        ['dromos', 2, 5, 'スフィンクスの参道', 'プトレマイオス朝に、神殿の前に三つの中庭と前室が加えられ、厚い日干し煉瓦の周壁が神域を囲んだ。南の門からはスフィンクスの並ぶ長い参道が小祠まで延び、現在230 m が残る。のちの調査で獅子4体と雌獅子1体も見つかった。', NS.narPisa, 'プトレマイオス朝'],
        ['hymns', 12, 5, 'イシドロスの賛歌', '第一の中庭の入口の門柱には、イシドロスのギリシア語の賛歌が四つ刻まれている。前96年以後の作で、イシス＝ヘルムーティス（レネヌテト）、ソコノピス、アンコエス、神となったアメンエムハト3世（ポラマンレス）に捧げられた。', NS.narHymn, '前1世紀'],
        ['temple', 3, 8, '中王国の神殿', '神殿の中心は、アメンエムハト3世が建て、アメンエムハト4世が浮彫に現れる中王国の神殿である。2本の柱の広間と、三つの祠を並べた横長の間からなる。中王国の神殿がこれほど残る例はほかにない。', NS.narPisa, '前19世紀'],
        ['school', 12, 8, '神殿の学校の陶片', '1938年、神域の東の端の建物で、壺二つに入った1,500点余りの陶片（オストラコン）が見つかった。2世紀のもので、デモティック、ギリシア語、両方を書いたものがあり、神殿で文字や占星術を教えていた様子がわかる。', NS.narOstr, '2世紀']],
      talk: [['keeper', '参道の番人 パネフレムミス', 'pattig', [10, 6], '祭りの日には、この道をレネヌテトさまの舟が通る。収穫の女神さまだ。',
        [['獅子の像のこと', '小祠の脇の獅子たちは、道の守りだ。一体だけ雌がいる。わかるかい？'], ['門の文字のこと', 'ギリシア語の歌だよ。昔イシドロスという人が、女神さまと古い王さまを讃えて刻ませた。'], bye('女神さまのご加護を。')]]]});
    siteDistrict({id: 'naukratis', parent: 'road_delta_west', city: 'memphis', extra: {landEye: [7.5, 14, 8, 14], landFovMax: 62}, title: 'ナウクラティス', sub: 'カノポス支流の河港と、ギリシア人の神域',
      scope: '河港の位置、北のギリシア人の神域（ヘレニオン、アポロン、ヘラ、ディオスクロイ）、南東のアメン・ラーの大周壁（約265 × 227 m）は調査報告とヘロドトスに基づきます。神域と神殿の大きさ・様式、町の家並みは推定です。' + NEW_EST,
      caption: '神域と大周壁の配置は調査報告に基づく · 建物の大きさは推定',
      anchor: {key: 'naukratis', x: 4, y: 6, title: 'ナウクラティスへ', desc: 'カノポス支流に面したギリシア人の交易の町。サイスへの玄関口の港だった。ローマ時代にも町は西の新しい河岸へ広がって栄えた。', src: NS.nauEES, period: '前7世紀〜ローマ時代'},
      hint: '西に河港、北にギリシア人の神々の神域、東にアメン・ラーの大きな周壁。南の出口からデルタの街道へ戻れます。',
      records: [
        ['hellenion', 2, 5, 'ヘレニオン', 'ヘロドトス『歴史』2.178–179によれば、アマシス王はナウクラティスをギリシア人に与えた。イオニア、ドーリス、アイオリスの町々が共同で神域ヘレニオンを建て、アイギナはゼウス、サモスはヘラ、ミレトスはアポロンの神域を持った。かつてはここがエジプトで唯一の交易港だった。', NS.nauHdt, '前6世紀'],
        ['temenos', 12, 5, 'アメン・ラーの大周壁', '町の南東には、アメン・ラーの神殿を囲む日干し煉瓦の巨大な周壁がある。およそ265 × 227 m で、門の基礎は109.67 × 27.43 m（208 × 52キュビット）あり、プトレマイオス2世の定礎の埋納物が見つかった。', NS.nauSpencer, '第26王朝の創建・プトレマイオス朝の門'],
        ['harbour', 3, 8, '西へ移る河岸', 'ローマ時代の町は西へ広がり、新しい河岸は後期王朝時代の川岸より100 mほど西にあった。町はビザンツ時代まで栄え、1千年紀の後半に衰えた。', NS.nauEES, 'ローマ時代'],
        ['athenaeus', 12, 8, 'アテナイオスの故郷', '3世紀初めの著作家アテナイオスはこの町の出身で、宴席での学者たちの会話をつづった『食卓の賢人たち』を書いた。', NS.nauWiki, '3世紀初め']],
      talk: [['trader', '河港の商人 カリクセネ', 'oasis_healer', [9, 7], 'ここからサイスへも、海へも、船が出る。昔はギリシア人の船は、みんなここに着かなければならなかったのよ。',
        [['神域のこと', 'アポロンさまはミレトスの人たちの神殿、ヘラさまはサモスの人たち。ヘレニオンは皆のものよ。'], ['東の壁は？', 'エジプトの神アメン・ラーの神域よ。壁の厚さを見て。町ひとつ入るくらい大きいの。'], bye('よい商いを。')]]]});
    siteDistrict({id: 'athribis_delta', parent: 'road_delta_east', city: 'memphis', title: 'デルタのアトリビス', sub: '第10州の州都、浴場と工房の町',
      scope: '大きな浴場、タハルカとアマシスの神殿の基礎、転用されたラメセス時代の石材、工房の区画の存在は調査報告と事典に基づきますが、ポーランド調査団の報告の多くは確かめられていません。建物の平面・大きさ・配置はすべて推定です。' + NEW_EST,
      caption: '遺構の種類は調査報告に基づく · 平面と大きさは推定',
      anchor: {key: 'athribis', x: 10, y: 3, title: 'アトリビス（テル・アトリブ）', desc: 'ダミエッタ支流の東岸、下エジプト第10州の州都。神殿の跡とローマ時代の浴場が知られる。', src: NS.atdWiki, period: '王朝時代〜ローマ時代'},
      hint: '北に大きな浴場、北東に神殿の基礎と古い石材、西に工房の窯。南の出口から街道へ戻れます。',
      records: [
        ['capital', 2, 5, '第10州の州都', 'アトリビスは下エジプト第10州の州都で、コム・シディ・ユースフの丘に町があった。丘Aにはタハルカとアマシスの神殿の基礎が残る。', NS.atdWiki, '前7〜前6世紀の神殿'],
        ['workshops', 12, 5, '工房の区画と浴場', '1994年の調査では、丘の南で工房の区画とプトレマイオス6世時代の公衆浴場が見つかり、彩色の漆喰や、セラピス・イシス・ハルポクラテスを表した浮彫の器が出土した。', NS.atdPAM, 'プトレマイオス朝'],
        ['reuse', 3, 8, '転用された石', 'ローマ、ビザンツ、アラブ時代の層には、ラメセス時代の神殿の石材が建材として使い直されていた。古い神殿の石は、新しい町の材料になった。', NS.atdPAM, 'ローマ時代以降'],
        ['bath', 12, 8, 'ローマの浴場', 'アトリビスでは大規模なローマ時代の浴場が知られている。ここでは、焼成煉瓦の三つの広間（冷浴・温浴・熱浴）と運動場の柱廊として推定で表した。', NS.atdWiki, 'ローマ時代（平面は推定）']],
      talk: [['potter', '工房の陶工 テオン', 'pattig', [5, 7], '窯の火は絶やさない。器に神さまの姿を型で押すんだ。セラピス、イシス、幼いホルス。よく売れる。',
        [['古い石のこと', '昔の王さまの神殿の石さ。壁を直すのに、ちょうどいい大きさなんだ。'], ['浴場のこと', '仕事のあとは浴場だ。熱い部屋で汗を流して、冷たい水に飛び込む。'], bye('いい器があったら、買っていってくれ。')]]]});
    siteDistrict({id: 'akoris', parent: 'road_koma', title: 'アコリス（テヘナ・エル＝ゲベル）', sub: '東岸の崖の神殿と、聖なる道',
      scope: '崖の半岩窟の神殿（長さ18 m、正面の高さ7 m、階段5 m × 2.10 m）、聖なる道の列柱廊と粘板岩の敷石、ワニのミイラの竪穴、プトレマイオス5世の碑の存在は調査報告に基づきます。列柱廊の長さ、町と崖の距離、碑の大きさは推定です。' + NEW_EST,
      caption: '岩の神殿の寸法は調査報告に基づく · 位置関係は推定',
      anchor: {key: 'akoris', x: 11, y: 3, title: '対岸のアコリスへ', desc: 'ナイル東岸、ミニヤの北の石灰岩の崖のふもとの町。南北600 m、東西300 m に広がり、日本の調査団が1981年から発掘している。', src: NS.akoJP, period: 'プトレマイオス朝〜7世紀'},
      hint: '北の崖に、半ば岩を彫った神殿と、その前の階段。手前に聖なる道の列柱廊。崖の西に王の碑。南の出口から渡し場へ戻れます。',
      records: [
        ['temple', 2, 5, '崖の「ローマ神殿」', '崖に半ば彫り込まれた神殿（ヘミスペオス）で、もとの長さは18 m、軸は南北。長さ5 m、幅2.10 m の階段を上ると、高さ7 m の塔門のような正面がある。外側の間（6.70 × 3.50 m）には神々の浮彫がある。報告者はプトレマイオス5世の時代の葬祭の礼拝堂と考えている。', NS.akoFi, '前2世紀（推定）'],
        ['road', 12, 5, '聖なる道の列柱廊', 'ネロの神殿の一帯では、聖なる道に沿って列柱廊が延び、床には削った粘板岩の板が敷かれていた。岩を掘った竪穴はワニのミイラで満ちており、入口の壁にはソベク神にかかわる神官文字の落書きがある。', NS.akoKaken, '1世紀'],
        ['nero', 3, 8, 'ネロ帝の礼拝堂とセラピス', 'ネロ帝の時代に、町の南西に列柱をもつ礼拝堂が建てられ、町の中心には小さなセラピス神殿があった。町は700年ごろの火災のあとに終わった。', NS.akoJP, '1世紀〜7世紀'],
        ['stela', 12, 8, 'プトレマイオス5世の碑', '崖の南西の斜面には、プトレマイオス5世の碑が刻まれている。北の斜面にはネロの神殿、ギリシア・ローマ時代の礼拝堂、岩窟墓が並ぶ。', NS.akoFi, '前2世紀']],
      talk: [['quarryman', '石切りの親方 ペテシリス', 'pattig', [10, 7], 'この崖の石は白くて柔らかい。昔から、ずいぶん切り出してきたよ。',
        [['崖の神殿のこと', '階段を上ると、岩の中に部屋がある。神さまの姿が壁に彫ってある。'], ['竪穴のこと', 'ワニのミイラがぎっしり入っている。ソベクさまのお使いだからね。'], bye('崖の上は風が強い。気をつけて。')]]]});

    // Athribis in Upper Egypt: the temple of Repit (Triphis) and Min, near Panopolis
    templeDungeon({id: 'athribis_temple', parent: 'road_lyco_pano', city: 'panopolis', title: 'アトリビスのレピト神殿', sub: '獅子の女神とミンの神殿（上エジプト）',
      scope: '神殿の大きさ（75 × 45 m）、建造の時期（プトレマイオス12世〜ハドリアヌス帝）、ハトホル柱の並ぶ正面と仕切り壁は調査報告に基づきます。内部の平面と高さは推定です。3世紀中葉の祭儀の様子は分かっておらず、人物・会話は学習用の創作です。',
      anchor: {key: 'athribis', x: 4, y: 7, title: 'アトリビス（ワンニーナ）', desc: 'パノポリスの対岸、ナイル西岸の町。獅子の頭の女神レピトとミン神の大きな神殿が建つ。', src: NS.athTue, period: 'プトレマイオス朝〜ローマ時代'},
      hint: 'ハトホル柱の並ぶ正面から神殿の中へ。南の出口から街道へ戻れます。',
      court: {fill: 'R', set: [[2, 6, 'T'], [13, 6, 'T']]},
      model: {name: 'アトリビスのレピト神殿', stone: '#d9cba8', stone2: '#c5b48f', capital: '#e0d2b0', zf: 3.5,
        hall: {W: 36, D: 16, H: 15, nx: 6, nz: 2, colH: 13, colR: 1, kind: 'hathor', screen: true, screenH: 6}, inner: [{W: 45, D: 59, H: 12}]},
      records: [
        ['temple', 2, 5, '75 × 45 m の神殿', 'テュービンゲン大学の調査によれば、神殿は75 × 45 m。プトレマイオス12世が建てて内部を飾り、外壁と柱はティベリウス、カリグラ、クラウディウスの時代に装飾された。短い銘文にはハドリアヌス帝までの名が見える。2012〜19年の調査で、最大34トンの崩れた石約400個が持ち上げられた。', NS.athTue, '前1世紀〜2世紀'],
        ['repit', 12, 5, '獅子の女神レピト', '神殿の主はミン神と、その妻とされた獅子の頭の女神レピト（ギリシア語でトリフィス）である。神殿の軸は、それより古いプトレマイオス8世・9世の神殿に対して90度回っている。', NS.athPast, 'プトレマイオス朝'],
        ['pylon', 3, 8, '古い神殿の塔門', 'プトレマイオス8世の塔門は幅51 m、塔の高さ18 m で、いまは5 mほどが残る。北の塔の中には約6 × 3 m の部屋がある。神殿の一帯は前144年から後138年にかけて造られた。', NS.athIdw, '前2世紀'],
        ['zodiac', 12, 8, '星座図の墓', '近くには、イブペメニとペメヒトの兄弟のローマ時代の墓があり、二人の生まれた日の星の配置を示す二つの黄道十二宮の図が描かれている。', NS.athZod, 'ローマ時代']],
      talk: [['priestess', '女神の歌い手 タシェリトミン', 'oasis_healer', [10, 7], 'レピトさまは獅子の女神。怒らせると恐ろしいけれど、守ってくださる時は誰よりも強いの。',
        [['ミン神のこと', 'ミンさまは実りの神。対岸のパノポリスの神さまでもあるのよ。'], ['柱の顔のこと', '柱の上のお顔はハトホルさま。音楽と喜びの女神よ。'], bye('女神さまのご加護を。')]]],
      inner: {id: 'athribis_hall', title: 'アトリビスのレピト神殿 — 列柱室', sub: 'ハトホル柱の広間', columnH: 3.6, badge: 'レピト神殿の内部', camPitch: .9,
        doorTitle: '神殿の正面', doorLabel: '列柱室へ進む', hint: '列柱室の奥へ。手前の出口から神殿の前へ戻れます。',
        rows: hallRows(grid6x4(), [[7, 1, 'N']]),
        lores: [['blocks', 2, 5, 'stoneblock', '崩れた石を持ち上げる', '神殿の多くの石は崩れ落ちていたが、テュービンゲン大学の調査団は最大34トンの石約400個を持ち上げ、元の位置を確かめた。この広間の柱と壁の高さは推定である。', NS.athTue, '2012〜19年の調査']],
        props: [[1, 9, 'lamp', '灯明'], [14, 9, 'lamp', '灯明']]}});

    // ---- New Egyptian sites (batch B)
    const NB = {
      strabo3: {title: 'ストラボン『地理書』17.1.35–47（LacusCurtius 所収の英訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A3*.html'},
      strabo2: {title: 'ストラボン『地理書』17.1.17（LacusCurtius 所収の英訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A2*.html'},
      herLMU: {title: 'ミュンヘン大学 ヘルモポリス・プロジェクト「The Antinoite Road」', url: 'https://www.hermopolis.gwi.uni-muenchen.de/the-antinoite-road/'},
      herTorok: {title: 'Török によるヘルモポリスのローマ時代の市街の論考（Acta Archaeologica Hungarica 57、2006）', url: 'https://real.mtak.hu/65801/1/aarch.57.2006.1-3.19.pdf'},
      herStela: {title: 'ネクタネボ1世のヘルモポリスの碑文（Attalus.org の英訳）', url: 'https://www.attalus.org/egypt/hermopolis.html'},
      her4care: {title: '4CARE 遺跡データベース「Hermopolis Magna」', url: 'https://4care-skos.mf.no/4care-sites/30/'},
      herBaboon: {title: '大英博物館所蔵「珪岩のヒヒの像」（Google Arts & Culture）', url: 'https://artsandculture.google.com/asset/quartzite-figure-of-a-baboon/NAHqRfj-KszZ2A'},
      hrkULL: {title: 'Pérez-Die & Gómez Laguna によるヘラクレオポリスのヘリシェフ神殿の報告（Trabajos de Egiptología）', url: 'https://www.ull.es/revistas/index.php/trabajos-egiptologia/es/article/view/5494'},
      hieFort: {title: 'ヒエラコンポリス調査団「The Fort」', url: 'https://hierakonpolis-online.org/index.php/explore-the-fort'},
      hieHist: {title: 'ヒエラコンポリス調査団「History of exploration」', url: 'https://hierakonpolis-online.org/index.php/history-of-exploration'},
      elkab: {title: 'Hendrickx, Huyge & Newton「The Walls of Elkab」', url: 'https://austriaca.at/0xc1aa5576_0x0023894c.pdf'},
      helBIFAO: {title: 'BIFAO 124（2024）ヘリオポリス（マタリーヤ）の調査報告', url: 'https://www.ifao.egnet.net/bifao/124/6/'},
      helObel: {title: 'Platner & Ashby『古代ローマ地誌事典』「アウグストゥスのオベリスク」（LacusCurtius）', url: 'https://penelope.uchicago.edu/Thayer/E/Gazetteer/Places/Europe/Italy/Lazio/Roma/Rome/_Texts/PLATOP*/Obeliscus_Augusti.html'},
      helPsam: {title: 'Archaeology「プサメティコス1世の巨像の発見」（2017）', url: 'https://archaeology.org/news/2017/03/17/170317-cairo-psammetich-colossus/'},
      karTown: {title: 'Gazda『Karanis: An Egyptian Town in Roman Times』（ケルシー博物館）', url: 'https://prod.lsa.umich.edu/content/dam/kelsey-assets/kelsey-publications/pdfs/Karanis_an_Egyptian_Town.pdf'},
      karRev: {title: 'ケルシー博物館『Karanis Revealed』', url: 'https://lsa.umich.edu/content/dam/kelsey-assets/kelsey-publications/pdfs/karanis-revealed.pdf'},
      karField: {title: 'ケルシー博物館「Karanis, Egypt」発掘の記録', url: 'https://prod.lsa.umich.edu/kelsey/research/past-field-projects/karanis-egypt.html'},
      canGoddio: {title: 'Franck Goddio / IEASM「Canopus」', url: 'https://www.franckgoddio.org/projects/sunken-civilizations/canopus/'},
      canEun: {title: 'エウナピオス『ソフィスト列伝』（英訳）', url: 'https://www.tertullian.org/fathers/eunapius_02_text.htm'},
      ptoPECS: {title: '『プリンストン古典遺跡事典』「Ptolemais Hermiou」（Internet Archive）', url: 'http://web.archive.org/web/20241213033825/http://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.04.0006%3Aentry%3Dptolemais-hermiou'},
      porCare: {title: '4CARE 遺跡データベース「Mons Porphyrites」', url: 'https://4care-skos.mf.no/4care-sites/65/'},
      porAramco: {title: 'AramcoWorld「Via Porphyrites」（1998）', url: 'https://archive.aramcoworld.com/issue/199806/via.porphyrites.htm'},
      porCWA: {title: 'Current World Archaeology「Mons Porphyrites」（2004）', url: 'https://www.world-archaeology.com/features/mons-porphyrites-egypt/'},
      porPliny: {title: 'プリニウス『博物誌』36.57（Perseus）', url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.02.0137:book=36:chapter=11'}
    };
    // Hermopolis: records for the monuments added beyond the north edge of the town map
    const herZ = Z('w_hermopolis');
    if (herZ) {
      Object.assign(herZ, {landEye: [7.5, 8, 6, 12], landFovMax: 58});
      rec(herZ, 'tetrastylon', 9, 3, '大テトラステュロン', '町の中央で、東西のアンティノエ通り（長さ約1 km、幅7 m 以上）と、トト神殿へ北へ向かう「ヘルメスの参道」が交わる。交差点には長官パクトゥメイウス・マグヌスがマルクス・アウレリウス帝とコンモドゥス帝に捧げた四本柱の記念碑が立っていた。その様子を記したパピルスは267年のもので、アッダーの時代そのものの町を伝える。ただし、別の町の通りだとみる研究者もいる。', NB.herTorok, '267年のパピルス', 'temple');
      rec(herZ, 'thoth_temple', 3, 7, 'トト神殿と柱廊', 'ネクタネボ1世の碑は、トトの「住まい」を石灰岩で220 × 110キュビット（およそ115 × 57 m）に建てたと記す。前には、フィリッポス・アッリダイオスの時代の、6本ずつ2列、計12本の柱の柱廊があった。柱廊は19世紀初めまで立っていた。柱の高さはここでは推定である。', NB.her4care, '前4世紀', 'temple');
      rec(herZ, 'baboons', 13, 5, 'トトのヒヒの巨像', 'アメンヘテプ3世はヘルモポリスに珪岩のヒヒの巨像を4体立てた。ストラボン『地理書』17.1.40は、ヘルモポリスの人々がヒヒ（キュノケファロス）をあがめると記す。像の高さはここでは推定である。', NB.herBaboon, '前14世紀', 'temple');
    }
    const hrkCity = (Z('road_koma') || {}).cityNodeId;
    templeDungeon({id: 'herakleopolis_temple', parent: 'road_koma', city: hrkCity, title: 'ヘラクレオポリスのヘリシェフ神殿', sub: '羊の頭の神の神殿と、ラメセス2世の柱',
      scope: '神殿の大きさ（南北67.99 m × 東西33 m）、塔門、列柱の中庭、柱廊、24本の柱の列柱室、ローマ時代の修理は調査報告に基づきます。塔門と壁の高さ、柱の高さは推定です。人物・会話は学習用の創作です。',
      anchor: {key: 'herakleopolis', x: 4, y: 8, title: 'ヘラクレオポリス（イフナシヤ）', desc: 'ベニ・スエフの西およそ15 km、ヘリシェフ神の町。ストラボン『地理書』17.1.35は、この州だけがオリーブの木を植えていると記す。', src: NB.strabo3, period: '王朝時代〜ローマ時代'},
      hint: '塔門をくぐると、ラメセス2世の像の並ぶ中庭と柱廊、24本の柱の列柱室。南の出口から街道へ戻れます。',
      court: {fill: 'R', set: [[2, 6, 'T'], [13, 6, 'T']]},
      model: {name: 'ヘラクレオポリスのヘリシェフ神殿', stone: '#d6c8a6', stone2: '#c2b28e', capital: '#ddcfab', zf: 3.5,
        pylon: {w: 35, h: 13, t: 9, gate: 6}, colossi: [{dx: -6, dz: 3.2, h: 7}, {dx: 6, dz: 3.2, h: 7}],
        court: {L: 18, W: 31, cols: 4, colH: 7, colR: .7, kind: 'bud'}, hall: {W: 33, D: 22, H: 11, nx: 6, nz: 4, colH: 9.5, colR: .8, kind: 'bud'}, inner: [{W: 24, D: 19, H: 9}]},
      records: [
        ['plan', 2, 5, '南北68 m の神殿', 'スペイン調査団によれば、ヘリシェフ神殿は南北67.99 m（130キュビット）、東西33 m で、カノープス星に向けて南北に軸をとる。入口、中庭、塔門、列柱の中庭、柱廊、列柱室、聖所が続く。塔門の基礎は新王国初め（トトメス3世）にさかのぼる。', NB.hrkULL, '新王国〜'],
        ['ramesses', 12, 5, 'ラメセス2世の柱と像', '列柱の中庭にはラメセス2世の像が並び、東西に向いた柱廊の柱（ナヴィルが見つけた6本、今は各地の博物館に）には供物を捧げるラメセス2世が刻まれている。列柱室には扉の左右に12本ずつ、計24本の柱があった。', NB.hrkULL, '前13世紀'],
        ['roman', 3, 8, 'ローマ時代の修理', '神殿はローマ時代にも手入れされ、中庭の床と入口が直された。2世紀の文書は、修理のための石膏と石をブシリスから運んだことを記す。石灰岩が切り出されて失われたのは、ローマ時代の終わりごろである。', NB.hrkULL, '2世紀'],
        ['ichneumon', 12, 8, 'マングースをあがめる町', 'ストラボン『地理書』17.1.39は、「ヘラクレスの町」ではイクネウモン（マングース）があがめられていると記す。ワニの卵を食べ、ワニを退治すると信じられていた。', NB.strabo3, '前1世紀末の記述']],
      talk: [['gardener', 'オリーブ園の番人 ハリエウス', 'pattig', [10, 7], 'この州でだけ、オリーブがよく実る。油を搾って、神殿にも納めるのさ。',
        [['神さまのこと', 'ヘリシェフさまは羊の頭の神だ。ギリシア人はヘラクレスと呼ぶ。'], ['マングースのこと', 'ワニの卵を食べてくれる。だから大事にするんだ。'], bye('よい旅を。')]]],
      inner: {id: 'herakleopolis_hall', title: 'ヘラクレオポリスのヘリシェフ神殿 — 列柱室', sub: '24本の柱の広間', columnH: 3.4, badge: 'ヘリシェフ神殿の内部', camPitch: .9,
        doorTitle: '神殿の柱廊', doorLabel: '列柱室へ進む', hint: '24本の柱の列柱室。手前の出口から神殿の前へ戻れます。',
        rows: hallRows(grid6x4(), [[7, 1, 'N']]),
        lores: [['hall', 2, 5, 'stoneblock', '24本の柱の列柱室', '列柱室には扉の左右に12本ずつ、計24本の柱があった痕跡が見つかっている。その奥に8本の柱の広間があり、聖所へ通じる。プタハとセクメトとラメセス2世を並べた三体像も二組ある。柱の高さはここでは推定である。', NB.hrkULL, '前13世紀']],
        props: [[1, 9, 'lamp', '灯明'], [14, 9, 'lamp', '灯明']]}});
    siteDistrict({id: 'hierakonpolis', parent: 'road_thebes_aswan', title: 'ヒエラコンポリス（ネケン）', sub: '鷹の町の古い砦と、対岸のエルカブの大周壁', extra: {landEye: [7.5, 18, 16, 24], landFovMax: 62},
      scope: 'カセケムウィ王の「砦」（67 × 57 m、壁の厚さ5 m、高さ約10 m）とエルカブの大周壁（約520 × 590 m、厚さ12 m、高さ約11 m）は調査報告に基づきます。町の丘のプトレマイオス朝の神殿は19世紀に壊されて寸法が残らないため推定です。ネケンの神殿の下の金のホルス像やナルメルのパレットは、3世紀にはすでに地中に埋もれていました。' + NEW_EST,
      caption: '砦と周壁の寸法は調査報告に基づく · 神殿は推定',
      anchor: {key: 'hierakonpolis', x: 9, y: 7, title: 'ヒエラコンポリスとエルカブ', desc: 'エスナとエドフのあいだ。西岸の「鷹の町」ネケンと、対岸のエイレイテュイアの町ネケブ（エルカブ）。どちらも最古の王権にかかわる町である。', src: NB.strabo3, period: '先王朝時代〜'},
      hint: '北西に古い砦の壁、北に町の丘の神殿。東のナイルの対岸にエルカブの巨大な周壁。南の出口から街道へ戻れます。',
      records: [
        ['fort', 2, 5, 'カセケムウィの「砦」', '第2王朝のカセケムウィ王の日干し煉瓦の囲いで、67 × 57 m、壁の厚さは基部で5 m、高さはほぼもとのまま10 m 近く残る。外側には「王宮の正面」と呼ばれる凹凸が刻まれ、もとは白い漆喰が塗られていた。', NB.hieFort, '前27世紀ごろ'],
        ['temple', 12, 5, '町の丘の神殿', 'ネケンの丘にはプトレマイオス朝の砂岩の神殿があり、1798年にドノンがその門を見た。19世紀にエスナの工場のために壊され、寸法は残っていない。古い神殿の床下からは、のちに金と銅のホルス像が見つかった。', NB.hieHist, 'プトレマイオス朝'],
        ['elkab', 3, 8, 'エルカブの大周壁', '対岸のエルカブの日干し煉瓦の周壁はおよそ520 × 590 m、厚さ12 m 余り、高さ約11 m。煉瓦はおよそ2,500万個で、第30王朝の時代の建造とみられる。中にはネクベトとトトの神殿がある。', NB.elkab, '前4世紀'],
        ['hawks', 12, 8, '鷹の町', 'ストラボン『地理書』17.1.47は、「エイレイテュイアの町」と神殿、そして川の向こう岸に鷹をあがめる「鷹の町」があると記す。ギリシア語のヒエラコンポリスは「鷹の町」の意味である。', NB.strabo3, '前1世紀末の記述']],
      talk: [['ferryman', '渡し守 ネケフト', 'pattig', [10, 7], '向こう岸の壁を見てごらん。あれほど大きな壁は、ほかにないだろう。',
        [['古い壁のこと', 'こちらの砦は、誰も覚えていないほど昔の王さまのものだ。それでもまだ立っている。'], ['鷹のこと', 'ここは鷹の神ホルスの町。だから鷹は大事にするのさ。'], bye('舟が要るなら、声をかけてくれ。')]]]});
    siteDistrict({id: 'heliopolis', parent: 'road_babylon', title: 'ヘリオポリス（オン）', sub: '人の去った太陽の都と、ひとつ残るオベリスク', extra: {landEye: [7.5, 12, 3, 7], landFovMax: 55},
      scope: 'ストラボンの伝える荒れた町の姿、立っているセンウセレト1世のオベリスク、ローマへ運ばれたオベリスクは史料に基づきます。神域の周壁の大きさ、神殿の跡の形、倒れたオベリスクと神官の家の位置は推定です。プサメティコス1世の巨像は2017年の発見で、3世紀にどんな状態だったかは分かりません。' + NEW_EST,
      caption: 'オベリスクと町の状態は史料に基づく · 遺構の配置は推定',
      anchor: {key: 'heliopolis', x: 10, y: 4, title: 'ヘリオポリス（イウヌ）', desc: 'バビロンの北東、太陽神の古い都。ストラボンの時代にはすでに人が去り、神殿だけが丘の上に残っていた。', src: NB.strabo3, period: '王朝時代〜ローマ時代'},
      hint: '正面にひとつ立つ赤い花崗岩のオベリスク。奥の丘に神殿の跡、手前に屋根の落ちた神官の家。南の出口から街道へ戻れます。',
      records: [
        ['deserted', 2, 5, '人の去った町', 'ストラボン『地理書』17.1.27は、ヘリオポリスは丘の上にあり、太陽神の神殿と聖牛ムネヴィスがいるが、町は「いまやまったく人がいない」と記す。火に焼かれたオベリスクが立ち、ほかのものは地に倒れていた。', NB.strabo3, '前1世紀末の記述'],
        ['plato', 12, 5, 'プラトンとエウドクソスの家', 'ストラボン『地理書』17.1.29によれば、案内人は神官たちの家と、プラトンとエウドクソスが学んだという建物を見せた。神官たちは天文に通じていたが、多くを語らなかったという。', NB.strabo3, '前1世紀末の記述'],
        ['obelisks', 3, 8, 'ローマへ運ばれたオベリスク', 'アウグストゥスは前10年に、プサメティコス2世のオベリスク（21.79 m）とセティ1世・ラメセス2世のオベリスク（23.70 m）をローマへ運んだ。カリグラもヴァチカンのオベリスクを運んだ。ここに残って立っているのはセンウセレト1世のオベリスクである。', NB.helObel, '前1世紀〜1世紀'],
        ['ruin', 12, 8, '崩れた神殿', '近年の調査では、ネクタネボ1世の後に町は衰え、後期ヘレニズムから初期ローマ時代の土器を含む放棄の層が石灰岩の敷石を覆っていた。神殿の石が組織的に切り出されたのはローマ時代の後期である。3世紀には、荒れてはいても石はまだ残っていたことになる。', NB.helBIFAO, 'ローマ時代']],
      talk: [['guide', '古い神官の子孫 ペトバステト', 'egyptian_priest', [9, 7], '昔はここに、エジプト中の学者が集まった。いまは羊飼いが通るだけさ。',
        [['オベリスクのこと', 'あれひとつだけが残った。ほかのは、ローマの皇帝さまが船で持っていったよ。'], ['昔の学者のこと', 'ギリシアの賢者たちが、ここの神官に星のことを学んだという。家の跡を見せてあげよう。'], bye('太陽の神のご加護を。')]]]});
    siteDistrict({id: 'karanis', parent: 'road_fayum', city: 'fayum', title: 'カラニス', sub: 'ファイユーム北東の村、穀物倉と二つの神殿', extra: {landEye: [7.5, 12, 5, 10], landFovMax: 60},
      scope: '多層の日干し煉瓦の家、二本の大通り、穀物倉の造り、東向きの南神殿、塔門のある北神殿、3世紀の人口の減少は発掘報告に基づきます。家・倉・神殿の大きさと並びは推定です。' + NEW_EST,
      caption: '建物の種類と町の様子は発掘報告に基づく · 大きさと配置は推定',
      anchor: {key: 'karanis', x: 11, y: 3, title: 'カラニス（コム・アウシム）', desc: 'ファイユーム盆地の北東の縁、石灰岩の尾根の上の村。前250年ごろに建てられ、ミシガン大学が1924〜35年に発掘した。', src: NB.karField, period: '前3世紀〜7世紀'},
      hint: '二本の大通りに沿って家並み。正面に穀物倉、右奥に南神殿、左奥に北神殿。南の出口から水路の街道へ戻れます。',
      records: [
        ['people', 2, 5, '減っていく村', '2世紀半ばのカラニスにはおよそ4,000人が住んでいたが、2世紀末から3世紀にかけて4割近く減り、4世紀には約700人になった。不況は2世紀末と3世紀第2四半期にもあった。それでも人は7世紀まで住み続けた。', NB.karRev, '2〜4世紀'],
        ['granary', 12, 5, '穀物倉', 'カラニスには大きな穀物倉が10、小さなものが7あった。通りに面して事務の部屋があり、中庭の三方に高さ約3 m の丸天井の部屋が並び、それぞれが深さ約1 m の4〜6の区画に分かれていた。税の穀物を納め、個人にも貸された。', NB.karTown, 'ローマ時代'],
        ['temples', 3, 8, '二つの神殿', '南神殿はワニの神プネフェロスとペテスコスの神殿で、正面は東を向き、石敷きの道、列柱の中庭、聖所の高い祭壇を持つ。北神殿は1世紀初めから3世紀半ばまで使われた。3世紀には神官が持ち場を離れることも多く、両神殿はこのころ見捨てられていった。', NB.karTown, '1〜3世紀'],
        ['banker', 12, 8, '「銀行家の家」', '石の戸口をもつ「銀行家の家」の地下室からは、約2万6千枚の硬貨が見つかった。家は多層で、地下の物置と中庭を持ち、階段がすべての階をつないでいた。鳩小屋も6つ見つかり、二つには少なくとも250羽がいた。', NB.karTown, 'ローマ時代']],
      talk: [['farmer', '村の農夫 イシドロス', 'pattig', [10, 7], '畑の水が来なくなった。運河の掃除をする人手が足りないのさ。税は変わらないのにね。',
        [['神殿のこと', '北の神殿の神官は、もういない。南の神殿の祭りには、まだ人が集まるけれど。'], ['穀物倉のこと', '刈り入れのあと、税の麦をあそこに納める。書記が一袋ずつ帳面につける。'], bye('畑の道は、ぬかるんでいるから気をつけて。')]]]});
    siteDistrict({id: 'canopus', parent: 'road_delta_west', city: 'alexandria', title: 'カノポス', sub: 'セラピスの神殿と、宴の舟の運河', extra: {landEye: [7.5, 22, 10, 16], landFovMax: 60},
      scope: '運河の宴と、セラピス神殿での「お籠り」（夢で治療を受ける）はストラボンに、長さ103 m・幅3 m の壁は水中調査に基づきます。神殿の形と大きさ、周壁の奥行き、運河沿いの館の並びは推定です。' + NEW_EST,
      caption: '神域の壁は水中調査に基づく · 神殿の形は推定',
      anchor: {key: 'canopus', x: 9, y: 2, title: 'カノポスへの運河', desc: 'アレクサンドリアから陸路で120スタディオン、カノポス支流の河口の町。セラピスの神殿へ、運河を舟が行き交う。', src: NB.strabo2, period: 'プトレマイオス朝〜4世紀'},
      hint: '手前の運河に宴の舟、奥にセラピスの神域の門。南の出口からデルタの街道へ戻れます。',
      records: [
        ['serapis', 2, 5, '夢で治すセラピス', 'ストラボン『地理書』17.1.17によれば、カノポスのセラピスの神殿は深く敬われ、病を治す。名のある人々も、自分のため、また人に代わってここに眠り、治療を受けた。その治療と神託を書きとめた本もある。', NB.strabo2, '前1世紀末の記述'],
        ['canal', 12, 5, '宴の運河', '同じくストラボンは、アレクサンドリアから運河を下ってくる人々が昼も夜も絶えず、舟の上で笛を吹き踊り、運河沿いには宿がある、と記す。', NB.strabo2, '前1世紀末の記述'],
        ['wall', 3, 8, '海に沈んだ神域', 'アブキール湾の水中調査では、長さ150 m の遺構の列に赤い花崗岩の柱身や石灰岩の石材が見つかり、その北の砂の下に長さ103 m の壁がある。壁は大きな神殿を囲んでいたとみられ、プトレマイオス朝のセラピスの大理石の頭部も出た。', NB.canGoddio, 'プトレマイオス朝〜'],
        ['end', 12, 8, 'のちの終わり', 'カノポスの神殿は、4世紀末、テオドシウス帝と司教テオフィロスの時代に壊され、修道士が住みつくようになった。アッダーの時代より後の出来事である。', NB.canEun, '4世紀末（アッダーの時代より後）']],
      talk: [['boatman', '宴の舟の船頭 ディデュモス', 'pattig', [9, 7], '今夜も舟は満員だ。笛と踊りで、朝まで運河を下る。',
        [['神殿のこと', '病の人は神殿に泊まって、夢でセラピスさまのお告げを待つ。治ったという話はいくらでも聞くよ。'], ['町のこと', 'アレクサンドリアの金持ちは、ここに別荘を持っている。空気がいいからね。'], bye('乗りたくなったら、声をかけてくれ。')]]]});
    siteDistrict({id: 'ptolemais_hermiou', parent: 'road_nile_thebes', city: 'thebes', title: 'プトレマイス・ヘルミウ', sub: '上エジプトのギリシア人の都市', extra: {landEye: [7.5, 18, 10, 16], landFovMax: 62},
      scope: '都市の制度（評議会と民会、部族と区）、ゼウスとディオニュソスの崇拝、イシス神殿、ギリシア風の性格はプリンストン古典遺跡事典とストラボンに基づきます。遺跡には丘と岸壁の一部しか残らないため、建物の形・大きさ・配置はすべて推定です。' + NEW_EST,
      caption: '都市の制度は史料に基づく · 建物はすべて推定',
      anchor: {key: 'ptolemais', x: 4, y: 6, title: 'プトレマイス・ヘルミウ（マンシャ）', desc: 'プトレマイオス1世がエジプトの村スーイトに代えて建てたギリシア人の都市。ストラボンはテーベ地方で最大の町で、メンフィスにも劣らないと記す。', src: NB.ptoPECS, period: '前4世紀末〜'},
      hint: '東に川の岸壁、北にゼウスとディオニュソスの神殿、評議会の館、劇場。南の出口から街道へ戻れます。',
      records: [
        ['polis', 2, 5, 'ギリシア人の都市', 'プトレマイスはプトレマイオス1世が建てた都市で、評議会と民会、選ばれた役人と裁判官を持ち、市民は部族と区に分かれていた。ローマ時代にもギリシア的な性格を保った。', NB.ptoPECS, '前4世紀末〜ローマ時代'],
        ['strabo', 12, 5, 'テーベ地方で最大の町', 'ストラボン『地理書』17.1.42は、プトレマイスはテーベ地方で最大の町で、メンフィスより小さくなく、ギリシア風の政体を持つと記す。', NB.strabo3, '前1世紀末の記述'],
        ['gods', 3, 8, 'ゼウスとディオニュソス', '町ではゼウスやディオニュソスが祀られ、ギリシアの神殿やプトレマイオス家の祭祀もあった。イシスの神殿もあったが、避難所の特権はなかった。町は自分の貨幣を持たなかった。', NB.ptoPECS, 'プトレマイオス朝〜'],
        ['remains', 12, 8, '残っていない町', '今日この町に残るのは、丘と岸壁の一部だけである。ここに見える建物は、ギリシアの都市の例から組み立てた推定の姿である。', NB.ptoPECS, '現在の遺跡']],
      talk: [['councillor', '評議員 アポロニオス', 'sasanian_scholar', [10, 7], 'この町の市民は、部族と区に登録されている。評議会では、毎月、町の事を決めるのさ。',
        [['アレクサンドリアとの違い', 'われわれの町は小さくとも、ギリシアの町だ。体育場もあれば、劇場もある。'], ['エジプト人のこと', '畑を耕すのはエジプトの人たちだ。神殿も、市場も、皆いっしょに使っている。'], bye('評議会の時間だ。失礼するよ。')]]]});
    siteDistrict({id: 'mons_porphyrites', parent: 'coptos_crossroads', city: 'thebes', title: 'モンス・ポルフュリテス', sub: '東方砂漠の皇帝の石切場、紫の斑岩の山', extra: {landEye: [7.5, 12, 4, 10], landFovMax: 62},
      scope: '砦、三つの神殿（セラピス、イシス、ミュリオニュモスのイシス）、井戸、長さ1,400 m の石積みの道、積み出しの斜路の存在は調査報告に基づきます。砦と神殿の大きさ・形は推定です。' + NEW_EST,
      caption: '施設の種類は調査報告に基づく · 大きさと形は推定',
      anchor: {key: 'porphyrites', x: 12, y: 3, title: '東方砂漠の斑岩の山へ', desc: 'ナイルのカイネ（ケナ）から北東へ、東方砂漠の山へ向かう道。皇帝のための紫の斑岩が切り出され、牛車で川まで運ばれた。', src: NB.porAramco, period: '1〜4世紀'},
      hint: '左に砦、右に神殿、奥の山へ石積みの道が上ります。積み出しの斜路に斑岩の塊。南の出口から分岐へ戻れます。',
      records: [
        ['quarry', 2, 5, '皇帝の斑岩', 'ゲベル・ドハーンの石切場では、1世紀から4世紀末まで紫の斑岩が切り出された。最も古い年代の書付は29年のパンへの祈りである。プリニウス『博物誌』36.57は、エジプトの赤い斑岩がどんな大きさの塊でも切り出せると記す。', NB.porCare, '1〜4世紀'],
        ['temple', 12, 5, 'セラピスの神殿', 'セラピスの神殿の楣石には、長官ラムミウス・マルティアリスの時代に建てられたとの献辞があり、117〜119年のものとわかる。地面に崩れたまま残る。', NB.porAramco, '2世紀初め'],
        ['road', 3, 8, '山を上る石の道', '石を積んだ乾いた道が1,400 m にわたって山を上る。山腹の滑り台と、石を橇から荷車に積み替える大きな石の斜路があった。牛車は七つの砦の井戸を経て、ナイルまで運んだ。', NB.porCare, '1〜4世紀'],
        ['workers', 12, 8, '働く人々', '陶片に書かれた記録からは、ここで働いたのは奴隷ではなく、給料を受け取る熟練の職人だったことがわかる。', NB.porCWA, '1〜4世紀']],
      talk: [['mason', '石工の親方 アンモニオス', 'pattig', [10, 7], 'この紫の石は、皇帝さまのものだ。かけら一つでも、勝手に持ち出せば罰を受ける。',
        [['どうやって運ぶの？', '山の上で切った塊を斜路で滑らせ、下で牛車に載せる。川まで何日もかかる。'], ['水はどうするの？', '井戸がある。でも少ないから、兵隊が見張っている。'], bye('日差しが強い。水を忘れるな。')]]]});

    // ---- The twin capital on the Tigris: records for the monuments added beyond the map edges
    const TG = {
      vehCRAST: {title: 'トリノ大学考古学調査センター（CRAST）「Veh Ardashir」', url: 'https://www.centroscavitorino.it/en/siti-di-scavo/veh-ardashir-2/'},
      vehSimpson: {title: 'St John Simpson によるヴェー・アルダシールの論考（パラッツォ・マダーマ美術館紀要 2012–13）', url: 'https://gestione.fondazionetorinomusei.it/media/2023/05/simpson_2.pdf'},
      selCRAST: {title: 'トリノ大学考古学調査センター（CRAST）「Seleucia」', url: 'https://www.centroscavitorino.it/en/siti-di-scavo/seleucia-2/'},
      selKelsey: {title: 'ケルシー博物館「Seleucia on the Tigris, Iraq」発掘の記録', url: 'https://prod.lsa.umich.edu/kelsey/research/past-field-projects/seleucia-tigris-iraq-1927-32-1936-37.html'},
      dio71: {title: 'カッシウス・ディオ『ローマ史』71巻（LacusCurtius 所収の英訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/71*.html'},
      hdt194: {title: 'ヘロドトス『歴史』1.194（Perseus）', url: 'http://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126:book=1:chapter=194'},
      kelek: {title: 'サイエンス・ミュージアム・グループ「アッシリアの皮の筏（ケレク）の模型」', url: 'https://collection.sciencemuseumgroup.org.uk/objects/co8038163/model-of-an-assyrian-kelek-or-raft-of-inflated-ox-hides-one-of-three-models-of-babylonian-vessels-of-skin'},
      amm24: {title: 'アンミアヌス・マルケリヌス『歴史』24巻（LacusCurtius 所収の英訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Ammian/24*.html'}
    };
    const selZ = Z('w_seleucia');
    if (selZ) {
      Object.assign(selZ, {landEye: [7.5, 12, 8, 16], landFovMax: 62});
      rec(selZ, 'veh_wall', 2, 4, '円い町の城壁', 'アルダシール1世がセレウキアの向かいに建てたヴェー・アルダシールは、およそ700 ha のほぼ円形の町だった。日干し煉瓦の城壁は厚さ10 m で、30〜35 m ごとの直線の区間をつなぎ、つなぎ目を細長い半円形の塔が隠している。いま残る高さは最大4 m で、もとの高さと門の形はここでは推定である。', TG.vehCRAST, '3世紀前半の創建', 'temple');
      rec(selZ, 'veh_open', 12, 8, 'まだ空き地の多い新しい町', 'トリノ大学の調査団が発掘した南西の地区では、最初の時期には井戸や排水溝やかまどのある空き地が広がり、日干し煉瓦の家が建ったのはそのあとだった。住まいは3世紀後半から5世紀後半まで続く。アッダーの時代の新しい町は、まだ建てている途中だった。', TG.vehCRAST, '3世紀後半〜5世紀', 'archive');
      rec(selZ, 'tell_umar', 2, 8, 'テル・ウマルの劇場の丘', 'セレウキアの西のテル・ウマルは、底辺94 × 79 m、高さ13 m の丘で、セレウコス朝の時代には劇場だった。パルティア時代の終わりまで手を加えて使われたらしい。上に建つ大きな塔はずっと後のホスロー2世の時代のものなので、ここでは表していない。', TG.selCRAST, '前3世紀〜パルティア時代', 'temple');
      rec(selZ, 'abandoned', 13, 3, '見捨てられた旧市街', 'カッシウス・ディオ『ローマ史』71.2は、アウィディウス・カッシウスがセレウキアを焼いたと記す。ミシガン大学の調査によれば、町は200年ごろ、パルティア時代の終わりに見捨てられた。アッダーが見るセレウキアは、崩れた街区の広がる廃墟である。', TG.selKelsey, '165年の略奪・200年ごろの放棄', 'archive');
    }
    const rivZ = Z('v13_ctes_river');
    if (rivZ) {
      Object.assign(rivZ, {landEye: [7.5, 9, 4, 8], landFovMax: 60});
      rec(rivZ, 'quffa', 4, 6, '盾のように丸い舟', 'ヘロドトス『歴史』1.194は、川を下ってバビロンへ荷を運ぶ舟が「盾のように丸く」、柳の枠に獣の皮を張って造られ、二人が櫂で操ると記す。流れに逆らっては上れないので、着いたら舟を解いて皮をろばに積んで帰った。のちのティグリスの丸い籠舟（クッファ）は、その流れをくむ。', TG.hdt194, '前5世紀の記述', 'archive');
      rec(rivZ, 'kelek', 8, 8, '皮袋の筏', '膨らませた牛の皮の上に木を組んだ筏（ケレク）は、前700年ごろのセンナケリブの宮殿（ニネヴェ）の浮彫にも描かれている。', TG.kelek, '前8世紀〜', 'archive');
      rec(rivZ, 'canal', 8, 3, '王の運河', 'アンミアヌス・マルケリヌス『歴史』24.6.1–2は、ユーフラテスとティグリスを結ぶ運河をナアルマルカ、「王の川」と呼ぶ。363年には干上がっていたが、掘り直すと船団は30スタディオン下ってティグリスに出た。川幅とここに見える舟の数は推定である。', TG.amm24, '4世紀の記述', 'archive');
    }
    const ctZ = Z('ctesiphon');
    if (ctZ) rec(ctZ, 'walls', 13, 8, 'クテシフォンの城壁', 'アンミアヌス・マルケリヌス『歴史』24.6.13は、363年にユリアヌス帝がクテシフォンの城壁の周りに迫ったことを、24.7.1はこの町が「その位置だけで攻め落とせない」ことを記す。東の地図の外に見える城壁の線、高さ、塔の間隔は推定である。', TG.amm24, '4世紀の記述（城壁の形は推定）', 'temple');

    // ---- Thebes to Aswan: Gebelein, Esna, Edfu, Kom Ombo
    templeDungeon({id: 'gebelein_hathor', parent: 'road_thebes_aswan', city: 'elephantine', title: 'ゲベレインのハトホルの丘', sub: '二つの岩山の上の女神の神殿（パテュリス）', scope: '丘の高さ、神殿の大きさと平面はすべて推定です。神殿は早くから建て替えられてきたことが知られていますが、3世紀の姿を示す平面は残っていません。軍の陣営が前88年に破壊されたのち、この地は大きな町としては住まわれなかったため、3世紀の場面には小さな聖域と番人だけを置いています。番人・会話・試問は学習用の創作です。',
      anchor: {key: 'gebelein', x: 5, y: 2, title: 'ゲベレイン（アフロディトポリス）', desc: 'ストラボン『地理書』17.1.47は、テーベの南に、ヘルモンティス、クロコディロポリスに続いて「アフロディテの町」アフロディトポリスを挙げ、その先にラトポリスを置く。', src: SRC.st47, period: '前1世紀末の記述'},
      hint: '岩山の上にハトホルの神殿。登り口から神殿へ上れます。南の出口から街道へ戻れます。',
      court: {fill: 'R', set: [[3, 6, 'R'], [12, 7, 'R'], [2, 9, 'G'], [13, 9, 'G']]},
      model: {name: 'ゲベレインのハトホル神殿（丘の上）', reliefs: false, stone: '#c9b089', stone2: '#b39670', zf: 3.5, hill: {r: 40, h: 22, twin: {dx: -95, dz: -10, r: 34, h: 26}},
        enclosure:{W:27,L:31,H:3.2,t:1.3,gate:5.4}, hall: {W:12,D:9,H:5,nx:2,nz:1,colH:4,colR:.50}, inner:[{W:11,D:10,H:4.5}]},
      records: [
        ['rocks', 3, 5, '二つの岩', 'アラビア語の名「ゲベレイン」は「二つの山」を意味し、古代エジプト語の名 jnrtj「二つの岩」を映しているらしい。UCLAエジプト学百科事典によれば、南の丘（東の丘とも呼ばれる）の上には、少なくとも第2王朝から神殿が建っていた。東丘の調査では日干し煉瓦の壁体や岩棚の碑文が確認されている。ゲームでは囲壁と小規模な祠を置き、失われた建物の上部は推定として示す。', SRC.gebSurvey, '初期王朝時代以来'],
        ['votive', 12, 5, 'ハトホルへの奉納', '神殿の石材のほかに残るのは、主に女神ハトホルに捧げられた奉納の銘文で、中王国時代からプトレマイオス朝・ローマ時代にまでおよぶ。', SRC.gebUEE, '中王国時代〜ローマ時代'],
        ['garrison', 4, 8, 'パテュリスの陣営', 'ゲベレインはギリシア語でパテュリス、またアフロディトポリスと呼ばれた。前186年のテーベの反乱ののち、プトレマイオス6世の時代にここに軍の陣営が置かれたが、前88年に反乱軍に破壊され、その後この地が大きな町として住まわれることはなかった。兵士と神殿にかかわる数百のデモティック・ギリシア語の文書が見つかり、傭兵ホロスの文書や、ドリュトンとアポロニアの家族の文書がふくまれる。', SRC.gebWiki, '前2世紀〜前88年']],
      talk: [['shepherd', '丘のふもとの羊飼い ハトレス', 'pattig', [11, 8], '丘の上の女神さまは、川を上り下りする舟を見守っておられる。', [['丘の上には何が？', '古い神殿だ。昔の王たちの石が、何度も積み直されてきた。今は参る人も少ない。'], ['兵隊の町だったの？', 'ずっと昔、ギリシア人の王の兵の陣営があった。焼き払われてからは、町は戻らなかったそうだ。'], bye('登り道は急だ。息を整えていけ。')]]],
      inner: {id: 'gebelein_shrine', title: 'ゲベレイン — 丘の上の聖域', sub: '奉納の石が並ぶ小さな神殿', columnH: 3.2, badge: 'ハトホル神殿の内部',
        doorTitle: '丘への登り口', doorLabel: '丘の上の神殿へ登る', hint: '奥にハトホルの祠。南の出口から丘のふもとへ下りられます。',
        rows: hallRows([[5, 3], [10, 3], [5, 6], [10, 6]], [[7, 1, 'N'], [8, 1, 'N']]),
        lores: [['stelae', 2, 2, 'stoneblock', '王たちの石', 'ハトホルの神殿の跡からは、王名を記した日干し煉瓦、第2〜第3王朝の王の石碑、さらに第二中間期の王たちの石碑や石材が見つかっている。', SRC.gebWiki, '初期王朝時代〜第二中間期'],
          ['town', 13, 2, 'columnbase', '丘の下の町', 'グリフィス研究所の解説によれば、町は神殿の建つ東の丘のふもとにあった。神殿はギリシア・ローマ時代まで営まれ、周辺からはパピルスが見つかっている。', SRC.gebGriffith, 'ギリシア・ローマ時代']],
        props: [[2, 8, 'lamp', '灯明'], [13, 8, 'jar', '奉納の壺']]},
      boss: {id: 'site_gebelein_keeper', name: '丘の番人 パトゥレス', role: 'ハトホル神殿の番人（創作の人物）', sprite: 'pattig', portrait: 'priest', rank: 'I', level: 21,
        label: '神殿の試問', accolade: '二つの岩の丘', type: '神殿の記録', playerType: '伝承', theme: '町の名・女神・町の性格',
        intro: '丘に登った者には、この町の名の意味を答えてもらうことにしている。',
        stance: '町の名、祀られる女神、プトレマイオス朝の町の性格を述べる。',
        evidence: 'UCLA エジプト学百科事典「Gebelein」。', sources: [SRC.gebUEE],
        questions: qs([
          ['アラビア語の名「ゲベレイン」の意味は？', ['二つの山', '赤い町', '葦の島'], 0, '丘が二つあります。', '「ゲベレイン」は「二つの山」を意味し、古代の名「二つの岩」を映すらしい。', 'UEE, Gebelein', 'まず、町の名を。', 0],
          ['丘の上の神殿で、奉納の銘文が捧げられた女神は？', ['ハトホル', 'ネイト', 'セクメト'], 0, 'ギリシア人はアフロディテと呼びました。', '奉納の銘文は主にハトホルに捧げられた。', 'UEE, Gebelein', '次に、丘の女神を。', 0],
          ['プトレマイオス朝の時代、この町はどんな町だったか？', ['守備隊の町', '王の都', '金鉱の町'], 0, '兵が住んでいました。', 'プトレマイオス朝には守備隊の町だった。', 'UEE, Gebelein', '最後に、ギリシア人の王の時代を。', 0]]),
        scene: {opening: '風の吹き抜ける丘の上で、番人が杖に寄りかかっていた。\n\n「番人のパトゥレスだ。下の町はとうに寂れたが、女神さまの家は守らねばならん。ここからは川の上り下りがよく見える。」',
          choices: [{id: 'view', label: 'いい眺めだね。', reply: '北はテーベ、南はラトポリス。舟の帆が見えたら、町の者に知らせるのも番人の役目さ。', trust: 2},
            {id: 'old', label: '神殿は古いの？', reply: '何度も建て直された。下の石には、ずっと昔の王の名が残っているそうだ。', trust: 1},
            {id: 'pass', label: '試問を受けたい。', reply: '町の名と、女神と、昔の町の姿。三つだ。', trust: 1}],
          closing: '三つ問おう。'}}, bossAt: [9, 2]});

    templeDungeon({id: 'esna_temple', parent: 'road_thebes_aswan', city: 'elephantine', title: 'エスナのクヌム神殿', sub: 'ラトポリスの、皇帝たちが飾り続けた列柱室', scope: '列柱室の柱の数（24本）と装飾の年代は史料に基づき、列柱室の幅・高さ、奥の神殿の大きさと平面は推定です。神官・浮彫師・会話・試問は学習用の創作です。',
      anchor: {key: 'esna', x: 11, y: 3, title: 'エスナ（ラトポリス）への道', desc: 'ラトポリスのクヌム神殿は、プトレマイオス朝に建てられ、ローマ時代に列柱室が加えられた。いま地上に見えるのは、この列柱室だけである。', src: SRC.esnaUEE, period: 'プトレマイオス朝〜ローマ時代'},
      hint: '町なかの列柱室から神殿の中へ。南の出口から街道へ戻れます。',
      court: {fill: '#', side: '#', set: [[2, 5, '#'], [3, 5, '#'], [2, 6, '#'], [3, 6, '#'], [12, 5, '#'], [13, 5, '#'], [12, 6, '#'], [13, 6, '#']]},
      model: {name: 'エスナのクヌム神殿', esnaFloral:true, stone: '#c7a27e', stone2: '#b08a68', capital: '#d2b38c', zf: 3.5,
        hall: {W: 33, D: 17, H: 15, nx: 6, nz: 4, colH: 13, colR: 1, kind: 'open', screen: true, screenH: 6}, inner: [{W: 28, D: 30, H: 11}]},
      records: [
        ['hall', 4, 7, '残った列柱室', 'エスナの神殿はプトレマイオス朝に建てられ、ローマ時代に列柱室が加えられて装飾された。神殿のうち残ったのは列柱室だけで、象形文字の銘文による大規模な装飾が最後まで続いた神殿の一つとされる。ただし年代のわかる最後のヒエログリフ銘文は、のちの394年8月24日のフィラエ島のもの（Kockelmann, UCLA Encyclopedia of Egyptology）。', SRC.esnaUEE, 'ローマ時代'],
        ['decius', 11, 7, 'デキウス帝まで続いた工事', '列柱室には歴代ローマ皇帝のカルトゥーシュが並び、浮彫の彫刻と彩色はデキウス帝（249–251年）の時代まで続いた。アッダーの時代には、まだ職人たちがここで仕事をしていたことになる。', SRC.esnaArch, '1世紀〜251年'],
        ['latopolis', 5, 9, 'アテナと魚の町', 'ストラボン『地理書』17.1.47によれば、ラトポリスではアテナ（ネイト）と、魚のラトスが崇められていた。', SRC.st47, '前1世紀末の記述']],
      talk: [['mason', '石工 パテルムティス', 'pattig', [10, 9], '天井はできている。あとは柱の文字と、壁の浮彫の仕上げだ。終わりが見えないのさ。', [['何を彫っているの？', '皇帝が神々に供物を捧げる場面と、祭りの賛歌だ。'], ['いつから工事を？', 'わしの祖父の祖父のころからだ。皇帝が代わるたびに、名前を彫り足す。'], bye('足場の下は歩くなよ。')]]],
      inner: {id: 'esna_hypostyle', title: 'エスナ — 24本の柱の列柱室', sub: 'さまざまな花の柱頭と、星の天井', columnH: 4, badge: 'クヌム神殿の内部',
        doorTitle: '列柱室の入口', doorLabel: '列柱室に入る', hint: '奥の扉はプトレマイオス朝の神殿の正面。南の出口から外へ戻れます。',
        rows: hallRows(grid6x4(), [[7, 1, 'N']]),
        lores: [['columns', 1, 1, 'stoneblock', '24本の柱', '列柱室の屋根は今も残り、24本の柱が支える。柱にはそれぞれ違う花の柱頭が彫られ、町の祭りの次第や、神々の前に立つローマ皇帝の姿が刻まれている。修復でススの下から色が現れた。上を見上げると、重なった花や葉の輪郭と、柱を結ぶまぐさを見比べられる。模型の配色と花の並びは復元。', SRC.esnaColor, 'ローマ時代'],
          ['oldwall', 14, 1, 'columnbase', '奥の古い壁', '列柱室の奥の壁がもっとも古い部分で、プトレマイオス6世とプトレマイオス8世の姿が刻まれている。それ以外の部分は、クラウディウス帝（41–54年）からデキウス帝（249–251年）までのローマ皇帝たちが建てた。', SRC.esnaAEO, '前2世紀〜後3世紀']],
        props: [[1, 9, 'lamp', '灯明'], [14, 9, 'lamp', '灯明']]},
      boss: {id: 'site_esna_carver', name: '浮彫師 パネシュ', role: 'デキウス帝の時代に列柱室を彫る職人（創作の人物）', sprite: 'pattig', portrait: 'priest', rank: 'II', level: 23,
        period: 'デキウス帝期（249–251年）の場面（創作の人物）',
        label: '神殿の試問', accolade: '24本の柱', type: '神殿の記録', playerType: '伝承', theme: '柱・皇帝・町の神',
        intro: '鑿を置く前に、ひとつ確かめさせてくれ。おまえさんは、この広間をちゃんと見たかね。',
        stance: '列柱室の柱、装飾の年代、町の神を、記録にもとづいて述べる。',
        evidence: 'Al-Ahram Weekly（24本の柱）、Archaeology 誌（デキウス帝までの装飾）、ストラボン『地理書』17.1.47。',
        sources: [SRC.esnaAhram, SRC.esnaArch, SRC.st47],
        look: {sex: 'm', skin: '#8a5a3c', hair: '#1b130d', hairStyle: 'short', beard: 'short', tunic: '#cdbb98', len: 'knee', belt: '#6a4b2e', head: 'cap', headCol: '#d9cdb2', props: []},
        questions: qs([
          ['列柱室の屋根を支える柱は何本？', ['24本', '12本', '134本'], 0, '6本ずつ4列です。', '列柱室の屋根は24本の柱に支えられている。', 'Al-Ahram Weekly', 'まず、柱の数を。', 0],
          ['列柱室の浮彫と彩色が仕上がったのは、どの皇帝の時代か？', ['デキウス', 'アウグストゥス', 'クラウディウス'], 0, '今の皇帝です。', '装飾はデキウス帝（249–251年）の時代まで続いた。', 'Archaeology, 2025', '次に、仕上げの時代を。', 1],
          ['ストラボンによれば、ラトポリスで崇められたのは？', ['アテナと魚のラトス', 'ワニ', '牡牛'], 0, '町の名のもとになった魚です。', 'ストラボン『地理書』17.1.47は、アテナと魚ラトスの崇拝を記す。', 'ストラボン『地理書』17.1.47', '最後に、町の神を。', 2]]),
        scene: {opening: '足場の上から、石の粉をかぶった男が降りてきた。\n\n「浮彫師のパネシュだ。皇帝の名を彫るのが、今の仕事でね。デキウスという名は、まだ彫りなれない。」',
          choices: [{id: 'emperor', label: '皇帝の名を彫るの？', reply: '皇帝はファラオとして神々に供物を捧げる。だから名前を枠の中に彫る。会ったことはないがな。', trust: 2},
            {id: 'craft', label: '彫るのは難しい？', reply: '一つの柱に、ひと月かかることもある。字を間違えたら、漆喰で埋めて彫り直しだ。', trust: 1},
            {id: 'pass', label: '試問を受けたい。', reply: '柱と、皇帝と、町の神。三つだ。', trust: 1}],
          closing: '三つ問おう。'}}, bossAt: [9, 1]});

    templeDungeon({id: 'edfu_temple', parent: 'road_thebes_aswan', city: 'elephantine', title: 'エドフのホルス神殿', sub: '砂岩の双塔門と、列柱の中庭', scope: '塔門はファウアーバッハの実測（基壇幅69.75 m、復元高33.53 m）をもとに造形しました。正面には旗竿用の溝が四つ残ります。塔門の正面は現在の写真を台形補正して貼っています。神殿の中の部屋の並び（三方に柱廊の回る中庭、18本の柱の前室、12本の柱の小列柱室、供物の間、中央の間、聖舟聖所）は『エジプト誌』古代篇I 図版50の平面図に従い、マス目に合わせて縮めました。図の公刊されていない壁は無地です。神官・会話・試問は学習用の創作です。',
      anchor: {key: 'edfu', x: 5, y: 7, title: 'エドフ（アポロノスポリス）への道', desc: 'ホルスの神殿は、ナイル西岸のエドフにある。保存の良さから、プトレマイオス朝の神殿建築の最良の例とされる。', src: SRC.edfuISAC, period: '前237〜前57年'},
      hint: '塔門をくぐると、列柱の中庭へ。南の出口から街道へ戻れます。',
      court: {fill: 'M', side: 'M', set: [[2, 4, 'M'], [13, 4, 'M'], [6, 4, 'M'], [9, 4, 'M'], [6, 5, 'M'], [9, 5, 'M'], [2, 6, 'M'], [13, 6, 'M'], [3, 9, 'G'], [12, 9, 'G']]},
      model: {name: 'エドフのホルス神殿', reliefs: false, stone: '#d3ba8f', stone2: '#bea277', capital: '#dcc59c', zf: 3.5,
        enclosure: {W: 54, L: 120, H: 13, stone: true, front: -12, frontWall: false, t: 2.5},
        edfuPylon: true, pylon: {w: 69.745, h: 33.53, t: 11.55, gate: 7.25},
        court: {L: 46, W: 44, cols: 12, colH: 11, colR: 1, kind: 'open', back: false},
        hall: {W: 38, D: 20, H: 16, nx: 6, nz: 3, colH: 13, colR: 1.1, kind: 'open', screen: true, screenH: 6.5},
        inner: [{W: 34, D: 15, H: 13}, {W: 34, D: 40, H: 11}]},
      records: [
        ['pylon', 3, 5, '四つの溝が刻まれた塔門', '入口には、上ほど幅を狭めた二つの塔が立つ。実測調査では基壇幅69.75 m、軒を含む復元高は33.53 m。レバノン杉の扉は前57年に取りつけられた。正面の四つのくぼみは、高さ約40 mの旗竿を受けるための溝である。実際に旗竿が立ったかは分かっていない。塔の中には四層の部屋と倉があり、階段で屋上に通じていた。', SRC.edfuSurvey, '前1世紀'],
        ['years', 12, 5, '180年かかった神殿', 'いまのホルス神殿はプトレマイオス3世が前237年に着工し、前57年に入口の扉の取りつけで公式に完成した。建物と装飾の完成まで、あわせて180年かかった。', SRC.edfuYale, '前237〜前57年'],
        ['meeting', 4, 8, '美しい出会いの祭り', '毎年、女神ハトホルは北にあるデンデラからナイルをさかのぼり、エドフを訪れ、夫ホルスと再会した。到着は新月の日の午後と決まっていた。', SRC.edfuMem, '祭りの暦'],
        ['crocs', 11, 8, 'ワニと戦う町', 'ストラボン『地理書』17.1.47によれば、アポロノスポリスの人々はワニと戦っていた。', SRC.st47, '前1世紀末の記述']],
      talk: [['pilgrim', '巡礼の男 ハルシエシス', 'pattig', [10, 9], 'ホルスさまの塔門は、遠くの舟からでも見える。あれを見ると、エドフに着いたと分かるのさ。', [['祭りのこと', 'ハトホルさまの舟が北から着く日は、町じゅうが川べりに出る。'], ['砂漠の道のこと', '東へ行く隊商は、ここで水と食糧を積み込む。'], bye('塔門を見上げてごらん。旗竿のための溝が四つあるよ。')]]],
      inner: {id: 'edfu_court', title: 'エドフ — 列柱の中庭', sub: '三方を柱に囲まれた中庭', columnH: 4, badge: 'ホルス神殿の内部',
        doorTitle: '塔門の扉', doorLabel: '中庭に入る', hint: '北の扉から18本の柱の前室へ、さらに12本の花柱の小列柱室、供物の間、中央の間を抜けて聖舟聖所を訪ねられます。南の出口は塔門へ戻ります。',
        // the colonnades run the whole length of both sides and along the pylon (Description, Ant. I, pl. 50; 32 columns, shortened to the squares)
        rows: hallRows([[2, 1], [2, 2], [2, 3], [2, 4], [2, 5], [2, 6], [2, 7], [2, 8], [2, 9], [13, 1], [13, 2], [13, 3], [13, 4], [13, 5], [13, 6], [13, 7], [13, 8], [13, 9], [4, 1], [6, 1], [9, 1], [11, 1], [3, 9], [5, 9], [10, 9], [12, 9]], [[7, 3, 'A'], [7, 0, '^'], [8, 0, '^']]),
        lores: [['horus', 5, 3, 'horusfalcon', '二重冠をかぶったホルスの隼像', '黒色花崗岩を彫り出した隼が、ホルス神の姿で前室の入口に立つ。頭には上下エジプトの王権を表す二重冠を戴く。石の表面をたどると、曲がったくちばしから張り出した胸、胴に沿って閉じた翼、尾を支える厚い石までが一つの輪郭を作っている。', {title:'Smithsonian Institution, Eliot Elisofon Photographic Archives — 前室前の隼像',url:'https://www.si.edu/object/archives/components/sova-eepa-1973-001-ref33398'}, 'エドフの神殿中庭・前室入口の石像'],
          ['falcon', 4, 8, 'stoneblock', 'はじめの神殿', '神殿は前237年8月23日に着工され、はじめは列柱室、二つの横長の間、聖舟の聖所とそれを囲む礼拝室から成っていた。いまの神殿は南北の軸をもつ。', SRC.edfuWiki, '前3世紀'],
          ['doors', 11, 8, 'columnbase', '杉の扉', '入口の木の扉は、前57年にプトレマイオス12世が取りつけた。これで神殿は公式に完成した。', SRC.edfuYale, '前57年']],
        props: [[4, 9, 'lamp', '灯明'], [11, 9, 'lamp', '灯明']]},
      boss: {id: 'site_edfu_priest', name: 'ホルスの神官 パハトル', role: 'ホルス神殿の神官（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'III', level: 24,
        label: '神殿の試問', accolade: 'ホルスの塔門', type: '神殿の記録', playerType: '伝承', theme: '塔門・建設・祭り',
        intro: '鷹の神の家に入った者よ。この神殿の門と、その年月を答えてもらおう。',
        stance: '塔門の大きさ、建設の年代、ハトホルとの祭りを述べる。',
        evidence: 'シカゴ大学 ISAC とイェール大学のエドフ調査の解説、メンフィス大学のエジプト解説。',
        sources: [SRC.edfuISAC, SRC.edfuYale, SRC.edfuMem, SRC.edfuSurvey], look: priestLook(),
        questions: qs([
          ['実測調査による塔門の復元高は、およそ何メートル？', ['約34 m', '約12 m', '約100 m'], 0, '扉口だけでも14 mを超えます。', '軒を含む復元高は33.53 m。', 'Fauerbach, Der große Pylon von Edfu', 'まず、門の高さを。', 3],
          ['いまの神殿の建設が始まったのは？', ['前237年', '前1500年ごろ', '後130年'], 0, 'プトレマイオス3世の時代です。', 'プトレマイオス3世が前237年に着工し、前57年に完成した。', 'Yale, Tell Edfu Project', '次に、建設の始まりを。', 1],
          ['毎年デンデラから訪れて、ホルスと再会する女神は？', ['ハトホル', 'ネイト', 'イシス'], 0, 'デンデラの女神です。', '毎年ハトホルがデンデラからエドフを訪れた。', 'University of Memphis, Egypt Color Tour', '最後に、祭りの女神を。', 2]]),
        scene: {opening: '祭壇の前で、神官が乳香を焚いていた。\n\n「ホルスの神官、パハトルだ。この中庭では、毎朝、神に食事をお出しする。」',
          choices: [{id: 'falcon', label: '鷹の像があるね。', reply: 'ホルスは鷹の姿の神だ。王を守り、セトと戦った。壁には、その戦いの劇が刻まれている。', trust: 2},
            {id: 'desert', label: '東の砂漠の道は？', reply: '紅海の港へ続いている。昔の王は、あの道でゾウを運ばせたそうだ。', trust: 1},
            {id: 'pass', label: '試問を受けたい。', reply: '門と、年月と、祭り。三つだ。', trust: 1}],
          closing: '三つ問おう。'}}, bossAt: [9, 3]});

    {
      const source={title:'ヴュルツブルク大学・エジプト考古当局による聖舟聖所の修復（2024年）',url:'https://www.uni-wuerzburg.de/en/news-and-events/news/detail/news/restoration-edfu/'};
      const scope='彩色模型は聖舟聖所の修復記録に基づく。展示する二場面は色の残る部分をもとに描き起こし、壁での位置・大きさ、色の鮮やかさと聖舟の形はゲーム用に補った。';
      const court=INTERIOR_ZONES.edfu_court;
      court.exits.up={target:'edfu_barque_sanctuary', x:7, y:8};
      court.exitLook['^']='door';
      const room=interiorZone('edfu_barque_sanctuary','エドフ — 聖舟聖所','青いナイルの神と王の金の襟飾り',rowsOk([
        '    ########    ','    #......#    ','    #......#    ','    #......#    ','    #......#    ',
        '    #......#    ','    #......#    ','    #......#    ','    #......#    ','    #......#    ','    ###vv###    '
      ]),{parentZone:'edfu_court',parentCity:'elephantine',cityNodeId:'elephantine',theme:'egypt_delta',arch3d:'hall',archStyle:'egypt',
        wallH:3.9,camYaw:0,camPitch:.55,camDist:13.5,alwaysLit:true,interiorKind:'temple',siteArtwork:null,
        badgeType:'ホルス神殿の奥',loreKind:'聖舟聖所の彩色',siteScope:scope,historyNote:scope,exitLook:{v:'door'},
        archOverrides:{wall:'#cfbc94',wall2:'#c8b28a',band:'#a79472',floor:'#b9a88d',floor2:'#b09d80'}});
      room.exits.down={target:'edfu_court',x:7,y:1};
      room.hint='北の壁でナイルの神の青、東の壁で王の襟飾りの金を調べられる。南の出口から中庭の前室へ戻る。';
      room.sanctuaryPaint={nile:'./assets/illustrations/c678f9bca1643bad8efaa62fd2eb51c61753ea1ef4959e002ebca1c431e2aaf8.webp',collar:'./assets/illustrations/bf787c5b7545f7680487e52aca8d6d41a1275eb7a0b7ce0342adb7f8cc5dc75b.webp'};
      lore(room,'nile',7,1,'relief','供物をささげるナイルの神の青',
        '聖舟聖所を洗浄すると、供物盆を持つナイルの神の体に青が残っていた。濃い青の髪と明るい青の肌に加え、目の瞳、宝飾、供物盆の花に絵筆の仕事が見える。色を置くことで、石に彫り込まれていない細部まで表していた。',
        source,'プトレマイオス朝の装飾。2024年春に聖所の修復作業が完了');
      lore(room,'collar',10,5,'relief','金箔を施した王の襟飾り',
        '修復隊は壁の高い位置で神像の浮彫に金箔の微粒子を見つけ、王の襟飾りにも金の痕跡を記録した。顔料を塗った面のそばで、薄く延ばした金はわずかな光でも輝いた。模型では金が実際に確認された襟飾りに色を置いている。',
        source,'プトレマイオス朝の装飾。エジプト・ドイツ合同調査');
      for(const f of room.furniture)if(f.lore){
        f.lore.sanctuaryPainting=room.sanctuaryPaint[f.id.endsWith('_nile')?'nile':'collar'];
        f.lore.evidence=scope;
      }
      // The central support and boat occupy this cell in every renderer.
      prop(room,7,5,'altar','聖舟を安置する台');
    }

    // Walk from the bright peristyle through the twelve-column hall to the naos.
    // The intervening vestibules are compressed, retaining the established central route.
    {
      const reference={title:'エジプト政府提出・上エジプトのプトレマイオス朝・ローマ時代神殿（UNESCO）',url:'https://whc.unesco.org/en/tentativelists/1824/'};
      const ministry={title:'エジプト観光・考古省「エドフ神殿」',url:'https://egymonuments.gov.eg/monuments/temple-of-edfu/'};
      const evidence='12本の柱を3列に並べ、供物の間を経て聖所に至る順序は遺構に基づく。歩いて回れるよう柱の間隔と横長の部屋の奥行きを縮めた。';
      const columns=[];
      // the small hypostyle (three rows of four), then the offering hall and the middle hall, each behind a wall
      // with a central door (Description, Ant. I, pl. 50)
      for(const y of [5,7,9])for(const x of [3,5,10,12])columns.push([x,y]);
      const hall=interiorZone('edfu_inner_hall','エドフ — 内側の列柱室','12本の花柱と供物の間',hallRows(columns,[[7,0,'^'],[8,0,'^'],...[1,2,3,4,5,6,9,10,11,12,13,14].flatMap(x=>[[x,2,'#'],[x,4,'#']])]),{
        parentZone:'edfu_pronaos',parentCity:'elephantine',cityNodeId:'elephantine',theme:'egypt_delta',arch3d:'hall',archStyle:'egypt',
        interiorKind:'temple',nileScreens:true,columnH:3.05,wallH:3.15,camPitch:.78,camDist:11.4,siteScope:evidence,historyNote:evidence,siteArtwork:null,
        badgeType:'ホルス神殿の内部',loreKind:'ホルス神殿の記録',exitLook:{'^':'door',v:'door'}});
      hall.hint='中央を奥へ進むと供物の間と中央の間を経て聖舟聖所です。手前の扉は前室へ戻ります。';
      hall.exits.down={guideLabel:'前室へ戻る',target:'edfu_pronaos',x:7,y:1};
      hall.exits.up={guideLabel:'聖舟聖所へ進む',target:'edfu_barque_sanctuary',x:7,y:8};
      const court=INTERIOR_ZONES.edfu_court, sanctuary=INTERIOR_ZONES.edfu_barque_sanctuary;
      // the pronaos between the court and the small hypostyle: eighteen columns in three rows of six, the front row
      // joined by screen walls (Description, Ant. I, pl. 50)
      const proEvidence='18本の柱を6本ずつ3列に並べ、正面の列の柱のあいだを隔壁でふさぐ配置は『エジプト誌』古代篇I 図版50の平面図に基づく。柱の間隔と部屋の奥行きはマス目に合わせて縮めた。';
      const pro=interiorZone('edfu_pronaos','エドフ — 前室（大列柱室）','18本の柱と、正面の柱をつなぐ隔壁',rowsOk(['#######^^#######','#..............#','#..............#','#.O.O.O..O.O.O.#','#..............#','#..............#','#.O.O.O..O.O.O.#','#..............#','#..............#','#|O|O|O..O|O|O|#','#######vv#######']),{
        parentZone:'edfu_court',parentCity:'elephantine',cityNodeId:'elephantine',theme:'egypt_delta',arch3d:'hall',archStyle:'egypt',
        interiorKind:'temple',nileScreens:true,columnH:3.6,wallH:3.7,camPitch:.78,camDist:11.4,siteScope:proEvidence,historyNote:proEvidence,siteArtwork:null,
        badgeType:'ホルス神殿の内部',loreKind:'ホルス神殿の記録',exitLook:{'^':'door',v:'door'}});
      pro.hint='奥の扉から12本の柱の小列柱室へ進めます。手前の扉は中庭へ戻ります。';
      pro.exits.down={guideLabel:'中庭へ戻る',target:'edfu_court',x:7,y:1};
      pro.exits.up={guideLabel:'内側の列柱室へ進む',target:hall.id,x:7,y:8};
      court.exits.up={guideLabel:'前室へ進む',target:pro.id,x:7,y:8};
      sanctuary.parentZone=hall.id;
      sanctuary.nileScreens=true;
      sanctuary.grid[2]=sanctuary.grid[2].slice(0,7)+'||'+sanctuary.grid[2].slice(9);
      sanctuary.exits.down={guideLabel:'内側の列柱室へ戻る',target:hall.id,x:7,y:1};
      sanctuary.hint='北壁のナイルの神、東壁の王の襟飾り、奥に立つ石の厨子を観察できます。手前の扉は内側の列柱室へ戻ります。';
      lore(hall,'offering_door',5,1,'relief','供物の間へ続く扉','中庭の空が見えなくなると、三列の柱に天井を支えられた広間に出る。エドフでは大きな前室に続いて12本の柱を持つ小列柱室があり、さらに横長の間を抜けて聖所へ向かった。',reference,'プトレマイオス朝の建築');
      lore(hall,'boats',13,5,'relief','ホルスとハトホルの聖舟','小列柱室の壁に、ホルスとハトホルの聖舟が旅をする場面が刻まれている。舟の行列は、神々を迎えるエドフの祭りを伝えている。',ministry,'プトレマイオス朝の浮彫');
      lore(sanctuary,'naos',8,2,'relief','一枚の花崗岩をくり抜いた厨子','聖舟を据える台の奥にネクタネボ2世の厨子がある。以前の神殿から受け継いだ灰色の花崗岩の一枚岩で、高さは約4メートル。くぼんだ正面は神像を納めるための空間だった。',reference,'第30王朝の厨子・プトレマイオス朝の聖所に再使用');
    }
    {
      const reference={title:'オックスフォード大学グリフィス研究所・デンデラ神殿屋上平面図',url:'https://www.griffith.ox.ac.uk/topbib/pdf/pm6.pdf#page=112'};
      const kiosk={title:'ローマ・サピエンツァ大学、古代エジプトの神域「デンデラ」',url:'https://paths-erc.eu/sacri-lapides-aegypti/dendera/'};
      const evidence='屋上の祭祀用キオスクと階段の位置関係を平面図から再構成した。階段を含む道の長さは短縮し、見学用に屋上の一画を抜き出した。';
      const hall=INTERIOR_ZONES.dendera_hall;
      hall.grid[0]=hall.grid[0].slice(0,3)+'^^'+hall.grid[0].slice(5);
      hall.exits.up={guideLabel:'階段を上って屋上の祠へ',target:'dendera_roof_kiosk',x:7,y:9};
      hall.exitLook['^']='up';
      hall.hint='柱を抜けて左奥の階段を上ると、屋上の新年祭の祠へ。手前の扉から前庭へ戻れます。';
      const cols=[[3,2],[5,2],[7,2],[9,2],[3,4],[9,4],[3,6],[9,6],[3,8],[5,8],[7,8],[9,8]];
      const screens=[[3,3],[3,5],[3,7],[9,3],[9,5],[4,2],[6,2],[8,2],[4,8],[8,8]].map(([x,y])=>[x,y,'|']);
      const roof=interiorZone('dendera_roof_kiosk','デンデラ — 新年祭の屋上の祠','神殿の屋根に立つハトホル柱',hallRows(cols,screens),{
        parentZone:hall.id,parentCity:'thebes',cityNodeId:'thebes',theme:'egypt_delta',arch3d:'hall',archStyle:'egypt',
        indoor:true,openAir:true,nileScreens:true,interiorKind:'temple',columnH:2.70,wallH:.52,camPitch:.73,camDist:12.0,
        siteScope:evidence,historyNote:evidence,siteArtwork:null,badgeType:'ハトホル神殿の屋上',loreKind:'デンデラ屋上の記録',exitLook:{v:'down'}});
      roof.hint='屋上の祠に並ぶ12本のハトホル柱を見て回れます。手前の階段を下りると前室です。';
      roof.exits.down={guideLabel:'階段を下りて前室へ',target:hall.id,x:3,y:1};
      lore(roof,'new_year',5,4,'relief','新年の陽を迎える祠','ハトホル神殿の南西の屋上には、新年祭に使う祠が立つ。12本の柱には女神の顔と祭器シストルムをかたどった柱頭が載る。屋内の24本の柱を通り過ぎたあと、ここでは空が大きく開ける。',kiosk,'プトレマイオス朝末〜ローマ時代');
      lore(roof,'procession',12,8,'stoneblock','屋根へ続く階段','神殿の屋根へは二つの階段が続く。階段の壁に祭列が刻まれ、祠と地上の部屋を結んでいた。ゲームでは前室から屋上までの行程を一つの階段にまとめた。',reference,'プトレマイオス朝末〜ローマ時代');
    }

    /*mh-true-scale*/
    // Interiors laid out from published plans at true scale, 1 tile = 1.85 m; such a map may be larger than 16 x 11
    // (game.js: mhGridFor). The rows are made by tools/dendera/naos_grid.py, roof_grid.py and tools/truescale/tombs.py.
    {
      const DATA = {"naos":["MM###################MM","MM###################MM","MM#.#################MM","MM#.#..#.#...#.#..###MM","MM#.#....#...#....###MM","MM#.####.##.##.######MM","MM#.#.............###MM","MM#.####.#####.######MM","MM#.#....#...#....###MM","MM#.#..#.#...#.#..###MM","MM#.####.#.N.#.#...##MM","MM#.#....#...#.#...##MM","MM#.####.#...#.#P.P##MM","MM#.#....#...#.#...##MM","MM#.####.##.##.#...##MM","MM#.#..#.......#...##MM","MM#.#..........##.###MM","MM#.#..#...........##MM","MM#.#######.####....#MM","MM#.#..........#.##.#MM","MM#.####.......#.##.#MM","MM#..............#..#MM","MM#########.####.####MM","MM##...........#...##MM","MM##...#.O...O.....##MM","MM######.......######MM","MM##.....O...O.....##MM","MM##...#.......#...##MM","MM######.O...O.######MM","MM##...............##MM","###########.###########","###########.###########","##...................##","##..O.O..O...O..O.O..##","##...................##","<....................##","##..O.O..O...O..O.O..##","##....................>","##...................##","##..O.O..O...O..O.O..##","##...................##","##...................##","##||O|O||O...O||O|O||##","MMMMMMMMMMvvvMMMMMMMMMM"],"roof":{"rows":["MM###################MM","MM###################MM","MM#............LLLL.#MM","MM##...........L..L.#MM","MM##..............L.#MM","MM##...........L..L.#MM","MM##...........LL.L.#MM","MM##................#MM","MM##................#MM","MM##................#MM","MM##................#MM","MM##................#MM","MM##................#MM","MM##................#MM","MM##................#MM","MM##................#MM","MM##................#MM","MM##................#MM","MM##............###.#MM","MM##............###.#MM","MM##............###.#MM","MM##............###.#MM","MM####.#........##.##MM","MM###..#........#..##MM","MM###..#........#..##MM","MM###.##........#.###MM","MM###..#........#..##MM","MM###..#........#..##MM","MM###.##........#.###MM","MM###..#........#..##MM","MM###################MM"],"kiosk":{"A":[15.86,3.9],"B":[15.87,5.15],"C":[15.82,6.08],"D":[16.97,6.08],"E":[17.61,6.08],"F":[18.69,6.08],"G":[18.69,5.15],"H":[18.69,3.9],"I":[18.74,2.92],"J":[17.81,2.92],"K":[16.85,2.92],"L":[15.79,2.92]}},"kv6":{"rows":["MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM","MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM","MMMMMMMMMMM#######MMMMMMMMMMMMMMMMMMMMMMMMMMMMM","MMMMMMMMMMM#.##..#MMMMMMMMMMMM##########M#####M","M###########.##.###############..##P..P###...#M","<..........................................L.#M","<..........................................L.#M","M###########.##.###############..##P..P###...#M","MMMMMMMMMMM#.##.#MMMMMMMMMMMMM##########M#####M","MMMMMMMMMMM######MMMMMMMMMMMMMMMMMMMMMMMMMMMMMM","MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM","MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM"],"heights":[[0.026,-0.026,-0.077,-0.129,-0.181,-0.232,-0.284,-0.335,-0.387,-0.439,-0.482,-0.522,-0.563,-0.604,-0.644,-0.685,-0.726,-0.766,-0.809,-0.858,-0.907,-0.956,-1.005,-1.054,-1.103,-1.152,-1.201,-1.25,-1.299,-1.348,-1.397,-1.4,-1.4,-1.4,-1.4,-1.472,-1.556,-1.64,-1.724,-1.808,-1.892,-2.05,-2.05,-2.05,-2.05,-2.05,-2.05],[0.026,-0.026,-0.077,-0.129,-0.181,-0.232,-0.284,-0.335,-0.387,-0.439,-0.482,-0.522,-0.563,-0.604,-0.644,-0.685,-0.726,-0.766,-0.809,-0.858,-0.907,-0.956,-1.005,-1.054,-1.103,-1.152,-1.201,-1.25,-1.299,-1.348,-1.397,-1.4,-1.4,-1.4,-1.4,-1.472,-1.556,-1.64,-1.724,-1.808,-1.892,-2.05,-2.05,-2.05,-2.05,-2.05,-2.05],[0.026,-0.026,-0.077,-0.129,-0.181,-0.232,-0.284,-0.335,-0.387,-0.439,-0.482,-0.522,-0.563,-0.604,-0.644,-0.685,-0.726,-0.766,-0.809,-0.858,-0.907,-0.956,-1.005,-1.054,-1.103,-1.152,-1.201,-1.25,-1.299,-1.348,-1.397,-1.4,-1.4,-1.4,-1.4,-1.472,-1.556,-1.64,-1.724,-1.808,-1.892,-2.05,-2.05,-2.05,-2.05,-2.05,-2.05],[0.026,-0.026,-0.077,-0.129,-0.181,-0.232,-0.284,-0.335,-0.387,-0.439,-0.482,-0.522,-0.563,-0.604,-0.644,-0.685,-0.726,-0.766,-0.809,-0.858,-0.907,-0.956,-1.005,-1.054,-1.103,-1.152,-1.201,-1.25,-1.299,-1.348,-1.397,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.892,-2.05,-2.05,-2.05,-2.05,-2.05,-2.05],[0.026,-0.026,-0.077,-0.129,-0.181,-0.232,-0.284,-0.335,-0.387,-0.439,-0.482,-0.522,-0.563,-0.604,-0.644,-0.685,-0.726,-0.766,-0.809,-0.858,-0.907,-0.956,-1.005,-1.054,-1.103,-1.152,-1.201,-1.25,-1.299,-1.348,-1.397,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.892,-2.05,-2.05,-2.05,-2.05,-2.05,-2.05],[0.026,-0.026,-0.077,-0.129,-0.181,-0.232,-0.284,-0.335,-0.387,-0.439,-0.482,-0.522,-0.563,-0.604,-0.644,-0.685,-0.726,-0.766,-0.809,-0.858,-0.907,-0.956,-1.005,-1.054,-1.103,-1.152,-1.201,-1.25,-1.299,-1.348,-1.397,-1.4,-1.4,-1.4,-1.4,-1.472,-1.556,-1.64,-1.724,-1.808,-1.892,-2.05,-2.05,-2.05,-2.05,-2.05,-2.05],[0.026,-0.026,-0.077,-0.129,-0.181,-0.232,-0.284,-0.335,-0.387,-0.439,-0.482,-0.522,-0.563,-0.604,-0.644,-0.685,-0.726,-0.766,-0.809,-0.858,-0.907,-0.956,-1.005,-1.054,-1.103,-1.152,-1.201,-1.25,-1.299,-1.348,-1.397,-1.4,-1.4,-1.4,-1.4,-1.472,-1.556,-1.64,-1.724,-1.808,-1.892,-2.05,-2.05,-2.05,-2.05,-2.05,-2.05],[0.026,-0.026,-0.077,-0.129,-0.181,-0.232,-0.284,-0.335,-0.387,-0.439,-0.482,-0.522,-0.563,-0.604,-0.644,-0.685,-0.726,-0.766,-0.809,-0.858,-0.907,-0.956,-1.005,-1.054,-1.103,-1.152,-1.201,-1.25,-1.299,-1.348,-1.397,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.892,-2.05,-2.05,-2.05,-2.05,-2.05,-2.05],[0.026,-0.026,-0.077,-0.129,-0.181,-0.232,-0.284,-0.335,-0.387,-0.439,-0.482,-0.522,-0.563,-0.604,-0.644,-0.685,-0.726,-0.766,-0.809,-0.858,-0.907,-0.956,-1.005,-1.054,-1.103,-1.152,-1.201,-1.25,-1.299,-1.348,-1.397,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.892,-2.05,-2.05,-2.05,-2.05,-2.05,-2.05],[0.026,-0.026,-0.077,-0.129,-0.181,-0.232,-0.284,-0.335,-0.387,-0.439,-0.482,-0.522,-0.563,-0.604,-0.644,-0.685,-0.726,-0.766,-0.809,-0.858,-0.907,-0.956,-1.005,-1.054,-1.103,-1.152,-1.201,-1.25,-1.299,-1.348,-1.397,-1.4,-1.4,-1.4,-1.4,-1.472,-1.556,-1.64,-1.724,-1.808,-1.892,-2.05,-2.05,-2.05,-2.05,-2.05,-2.05],[0.026,-0.026,-0.077,-0.129,-0.181,-0.232,-0.284,-0.335,-0.387,-0.439,-0.482,-0.522,-0.563,-0.604,-0.644,-0.685,-0.726,-0.766,-0.809,-0.858,-0.907,-0.956,-1.005,-1.054,-1.103,-1.152,-1.201,-1.25,-1.299,-1.348,-1.397,-1.4,-1.4,-1.4,-1.4,-1.472,-1.556,-1.64,-1.724,-1.808,-1.892,-2.05,-2.05,-2.05,-2.05,-2.05,-2.05],[0.026,-0.026,-0.077,-0.129,-0.181,-0.232,-0.284,-0.335,-0.387,-0.439,-0.482,-0.522,-0.563,-0.604,-0.644,-0.685,-0.726,-0.766,-0.809,-0.858,-0.907,-0.956,-1.005,-1.054,-1.103,-1.152,-1.201,-1.25,-1.299,-1.348,-1.397,-1.4,-1.4,-1.4,-1.4,-1.472,-1.556,-1.64,-1.724,-1.808,-1.892,-2.05,-2.05,-2.05,-2.05,-2.05,-2.05]],"pos":{"A":[1,9],"gB":[9,10],"B":[10,18],"gC":[18,18],"C":[18,24],"gD":[24,24],"D":[24,30],"gE":[30,30],"E":[30,33],"gF":[33,34],"F":[34,39],"Fd":[39,40],"gJ":[40,41],"J":[41,44],"Ba":[11,13],"Bb":[15,16],"Bc":[11,13],"Bd":[14,16]},"length_m":81.22},"kv2":{"rows":["MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM","MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM","MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM###MMMMM","MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM#######.#MMMMM","M##################################....##.####MM","<...................................LL.......#MM","<...................................LL.......#MM","M##################################....#..####MM","MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM#########MMMMM","MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM","MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM","MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM"],"heights":[[0.026,-0.026,-0.079,-0.132,-0.185,-0.238,-0.291,-0.343,-0.396,-0.428,-0.458,-0.488,-0.518,-0.548,-0.579,-0.609,-0.639,-0.669,-0.699,-0.729,-0.759,-0.789,-0.819,-0.85,-0.88,-0.9,-0.9,-0.9,-0.906,-0.984,-1.061,-1.138,-1.215,-1.292,-1.369,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4],[0.026,-0.026,-0.079,-0.132,-0.185,-0.238,-0.291,-0.343,-0.396,-0.428,-0.458,-0.488,-0.518,-0.548,-0.579,-0.609,-0.639,-0.669,-0.699,-0.729,-0.759,-0.789,-0.819,-0.85,-0.88,-0.9,-0.9,-0.9,-0.906,-0.984,-1.061,-1.138,-1.215,-1.292,-1.369,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4],[0.026,-0.026,-0.079,-0.132,-0.185,-0.238,-0.291,-0.343,-0.396,-0.428,-0.458,-0.488,-0.518,-0.548,-0.579,-0.609,-0.639,-0.669,-0.699,-0.729,-0.759,-0.789,-0.819,-0.85,-0.88,-0.9,-0.9,-0.9,-0.906,-0.984,-1.061,-1.138,-1.215,-1.292,-1.369,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4],[0.026,-0.026,-0.079,-0.132,-0.185,-0.238,-0.291,-0.343,-0.396,-0.428,-0.458,-0.488,-0.518,-0.548,-0.579,-0.609,-0.639,-0.669,-0.699,-0.729,-0.759,-0.789,-0.819,-0.85,-0.88,-0.9,-0.9,-0.9,-0.906,-0.984,-1.061,-1.138,-1.215,-1.292,-1.369,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4],[0.026,-0.026,-0.079,-0.132,-0.185,-0.238,-0.291,-0.343,-0.396,-0.428,-0.458,-0.488,-0.518,-0.548,-0.579,-0.609,-0.639,-0.669,-0.699,-0.729,-0.759,-0.789,-0.819,-0.85,-0.88,-0.9,-0.9,-0.9,-0.906,-0.984,-1.061,-1.138,-1.215,-1.292,-1.369,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4],[0.026,-0.026,-0.079,-0.132,-0.185,-0.238,-0.291,-0.343,-0.396,-0.428,-0.458,-0.488,-0.518,-0.548,-0.579,-0.609,-0.639,-0.669,-0.699,-0.729,-0.759,-0.789,-0.819,-0.85,-0.88,-0.9,-0.9,-0.9,-0.906,-0.984,-1.061,-1.138,-1.215,-1.292,-1.369,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4],[0.026,-0.026,-0.079,-0.132,-0.185,-0.238,-0.291,-0.343,-0.396,-0.428,-0.458,-0.488,-0.518,-0.548,-0.579,-0.609,-0.639,-0.669,-0.699,-0.729,-0.759,-0.789,-0.819,-0.85,-0.88,-0.9,-0.9,-0.9,-0.906,-0.984,-1.061,-1.138,-1.215,-1.292,-1.369,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4],[0.026,-0.026,-0.079,-0.132,-0.185,-0.238,-0.291,-0.343,-0.396,-0.428,-0.458,-0.488,-0.518,-0.548,-0.579,-0.609,-0.639,-0.669,-0.699,-0.729,-0.759,-0.789,-0.819,-0.85,-0.88,-0.9,-0.9,-0.9,-0.906,-0.984,-1.061,-1.138,-1.215,-1.292,-1.369,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4],[0.026,-0.026,-0.079,-0.132,-0.185,-0.238,-0.291,-0.343,-0.396,-0.428,-0.458,-0.488,-0.518,-0.548,-0.579,-0.609,-0.639,-0.669,-0.699,-0.729,-0.759,-0.789,-0.819,-0.85,-0.88,-0.9,-0.9,-0.9,-0.906,-0.984,-1.061,-1.138,-1.215,-1.292,-1.369,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4],[0.026,-0.026,-0.079,-0.132,-0.185,-0.238,-0.291,-0.343,-0.396,-0.428,-0.458,-0.488,-0.518,-0.548,-0.579,-0.609,-0.639,-0.669,-0.699,-0.729,-0.759,-0.789,-0.819,-0.85,-0.88,-0.9,-0.9,-0.9,-0.906,-0.984,-1.061,-1.138,-1.215,-1.292,-1.369,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4],[0.026,-0.026,-0.079,-0.132,-0.185,-0.238,-0.291,-0.343,-0.396,-0.428,-0.458,-0.488,-0.518,-0.548,-0.579,-0.609,-0.639,-0.669,-0.699,-0.729,-0.759,-0.789,-0.819,-0.85,-0.88,-0.9,-0.9,-0.9,-0.906,-0.984,-1.061,-1.138,-1.215,-1.292,-1.369,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4],[0.026,-0.026,-0.079,-0.132,-0.185,-0.238,-0.291,-0.343,-0.396,-0.428,-0.458,-0.488,-0.518,-0.548,-0.579,-0.609,-0.639,-0.669,-0.699,-0.729,-0.759,-0.789,-0.819,-0.85,-0.88,-0.9,-0.9,-0.9,-0.906,-0.984,-1.061,-1.138,-1.215,-1.292,-1.369,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4,-1.4]],"pos":{"A":[1,8],"gB":[8,8],"B":[8,17],"gC":[17,17],"C":[17,24],"gD":[24,25],"D":[25,31],"gE":[31,32],"E":[32,34],"gJ":[34,34],"J":[34,38],"gK":[38,39],"K":[39,42],"Ka":[40,41],"Kc":[40,41],"Kb":[43,45]},"length_m":81.76,"sarcophagus":[36.87,6.0]}};
      const TS = window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {};
      const PM = (page, what) => ({title: 'Porter & Moss, Topographical Bibliography VI (1939), ' + what, url: 'https://www.griffith.ox.ac.uk/topbib/pdf/pm6.pdf#page=' + page});
      const S = {
        plan: PM(62, 'plan of the temple of Hathor after Chassinat, Le Temple de Dendara i, pl. xlv'),
        stairs: PM(110, 'Dendera, East and West Staircases'),
        court: PM(77, 'Dendera, Court XII and Chapel XIII'),
        roof: PM(112, 'Dendera, plan of the roof after Mariette, Dendérah iv, pl. 1'),
        de8: {title: 'Description de l’Égypte, Antiquités IV (1817), pl. 8: plans et coupes du grand temple de Denderah (NYPL)', url: 'https://images.nypl.org/index.php?id=1268101&t=w'},
        kv6: {title: 'Theban Mapping Project, KV 6 (Rameses IX): dimensions and graffiti', url: 'https://cairo.arce.org/tombs/kv-06-rameses-ix?page=2'},
        kv6d: {title: 'Theban Mapping Project, KV 6 (Rameses IX)', url: 'https://thebanmappingproject.com/tombs/kv-06-rameses-ix'},
        r9: {title: 'Theban Mapping Project, Rameses IX', url: 'https://thebanmappingproject.com/glossary/rameses-ix'},
        kv2: {title: 'Theban Mapping Project, KV 2 (Rameses IV): dimensions and graffiti', url: 'https://cairo.arce.org/tombs/kv-02-rameses-iv?page=4'},
        kv2d: {title: 'Theban Mapping Project, KV 2 (Rameses IV)', url: 'https://thebanmappingproject.com/tombs/kv-02-rameses-iv'},
        kv2w: {title: 'Wikipedia, KV2', url: 'https://en.wikipedia.org/wiki/KV2'}
      };
      const move = (from, to, id, x, y) => { const list = from.furniture || [], k = list.findIndex(f => f.id === id); if (k < 0) return; const [f] = list.splice(k, 1); f.x = x; f.y = y; to.furniture.push(f); };
      const moveNpc = (from, to, id, x, y) => { const k = from.npcs.findIndex(n => n.id === id); if (k < 0) return; const [n] = from.npcs.splice(k, 1); n.x = x; n.y = y; to.npcs.push(n); const b = HISTORICAL_BOSSES.find(h => h.trainerId === id); if (b) { b.zoneId = to.id; b.preferred = [x, y]; } };
      const flatHeights = (rows, f) => rows.map((r, y) => [...r].map((c, x) => f(x, y, c)));

      // ------------------------------------------------ Dendera: the whole temple of Hathor, and its roof
      const hall = INTERIOR_ZONES.dendera_hall, roof = INTERIOR_ZONES.dendera_roof_kiosk, court = OVERWORLD_ZONES.dendera_temple;
      const app = INTERIOR_ZONES.dendera_appearances, sanc = INTERIOR_ZONES.dendera_sanctuary;
      if (hall && roof && court) {
        const scope = '部屋の形と配置は、シャシナの平面図（Porter & Moss VI所収）を、外幅35.20 m（『エジプト誌』古代篇第4巻第8図）に合わせて1マス1.85 mで写したものです。1マスより細い壁や部屋は1マスにしたため、位置には±1 m ほどの誤差があります。高さは見やすさのために低くしてあります。神官・会話・試問は学習用の創作です。';
        Object.assign(hall, {grid: DATA.naos.slice(), trueScale: true, title: 'デンデラのハトホル神殿 — 神殿の内部', shortTitle: 'デンデラのハトホル神殿 — 神殿の内部', sub: '平面図から起こした実寸の内部',
          hint: '正面の扉から入ると24本柱の大前室。奥へ、顕現の間・供物の間・九柱神の間・至聖所と続きます。供物の間の東の小部屋と西の通路から、二つの階段で屋上へ上れます。正面の扉から外へ戻れます。',
          siteScope: scope, historyNote: scope, columnH: 4.2, wallH: 3.4, colRByRow: {33: .6, 36: .6, 39: .6, 42: .6}, colR: .48, camPitch: .9, camDist: 13.5,
          exitLook: {v: 'door', '<': 'door', '>': 'door'}, districtDoors: []});
        delete hall.exits.up;
        // the two staircases rise toward the roof (heights not to scale)
        hall.siteHeights = flatHeights(hall.grid, (x, y) => x === 3 && y >= 2 && y <= 21 ? +(1.6 * (21 - y) / 19).toFixed(3) : (x >= 17 && x <= 19 && y >= 18 && y <= 21 ? ({'17,18': .2, '18,18': .35, '19,18': .5, '19,19': .65, '19,20': .8, '19,21': .95, '18,21': 1.1})[x + ',' + y] || 0 : 0));
        hall.districtDoors.push({x: 3, y: 1, target: roof.id, title: '東の階段', label: '階段を上って屋上へ', spawn: {x: 3, y: 2}});
        hall.districtDoors.push({x: 17, y: 21, target: roof.id, title: '西の階段', label: '階段を上って屋上へ', spawn: {x: 19, y: 19}});
        hall.exits.left = {target: court.id, x: 6, y: 6}; hall.exits.right = {target: court.id, x: 9, y: 6};
        for (const d of court.districtDoors || []) if (d.target === hall.id) d.spawn = {x: 11, y: 41};
        // what stood in the three rooms of the earlier map goes to its place in the whole temple
        move(hall, hall, 'dendera_hall_hathorcapital', 3, 34); move(hall, hall, 'dendera_hall_solarceiling', 8, 38);
        move(hall, hall, 'dendera_hall_crypts', 8, 19); move(hall, hall, 'dendera_hall_obj_1_9', 2, 41); move(hall, hall, 'dendera_hall_obj_14_9', 20, 41);
        if (sanc) move(sanc, hall, 'dendera_sanctuary_sanctuary', 10, 12);
        moveNpc(hall, hall, 'npc_site_dendera_singer', 12, 25);
        if (app) for (const n of [...app.npcs]) moveNpc(app, hall, n.id, 12, 25);
        lore(hall, 'trueplan', 2, 32, 'stoneblock', '実寸の平面', 'この神殿の中は、シャシナ『デンデラの神殿』第1巻の平面図から、1マス1.85 mで部屋を写し取っている。大前室（幅約42 m）、顕現の間、供物の間、九柱神の間、至聖所と、まわりの小部屋・廊下・二つの階段が、実際の位置に並ぶ。天井の高さだけは、上から見やすいように低くしてある。', S.plan, 'プトレマイオス朝末〜ローマ時代');
        lore(hall, 'stairs', 14, 19, 'stoneblock', '二つの階段', '供物の間の東の小部屋の奥から、東の壁の中を一直線の階段が南へ上り、屋上の南東の隅に出る。西の通路の先には、四角く折れながら上る西の階段がある。どちらの階段の壁にも、新年の祭りに上る行列と戻る行列が刻まれている。', S.stairs, 'プトレマイオス朝末期');
        lore(hall, 'court12', 18, 15, 'stoneblock', '小さな中庭と2本柱の祠', '九柱神の間の西の扉から小部屋を抜けると、空に開いた小さな中庭（XII）に出る。奥の数段の階段を上ると、2本の柱を前に立てた小さな祠（XIII）がある。中庭の上には、西の階段の部屋の窓が開いている。', S.court, 'プトレマイオス朝末期');
        // the roof
        const rscope = '屋上の平面は、マリエットの図（Porter & Moss VI所収）を地上の平面と同じ縮尺に合わせて写したものです。高さは実寸ではありません。';
        Object.assign(roof, {grid: DATA.roof.rows.slice(), trueScale: true, title: 'デンデラ — 神殿の屋上', shortTitle: 'デンデラ — 神殿の屋上', sub: '新年の祠と二つのオシリスの礼拝室',
          hint: '南西の隅に新年の祠、北の端に東西のオシリスの礼拝室があります。南東の隅の階段と、北西の階段から下へ戻れます。', siteScope: rscope, historyNote: rscope,
          parentZone: hall.id, columnH: 2.7, wallH: 1.1, nileScreens: false, camPitch: .9, camDist: 13.5, exitLook: {}, districtDoors: [], kioskColumns: DATA.roof.kiosk});
        roof.exits = {};
        roof.districtDoors.push({x: 3, y: 3, target: hall.id, title: '東の階段', label: '階段を下りる', spawn: {x: 3, y: 3}});
        roof.districtDoors.push({x: 18, y: 19, target: hall.id, title: '西の階段', label: '階段を下りる', spawn: {x: 18, y: 21}});
        move(roof, roof, 'dendera_roof_kiosk_new_year', 19, 7); move(roof, roof, 'dendera_roof_kiosk_procession', 4, 4);
        move(hall, roof, 'dendera_hall_zodiac', 5, 26);
        lore(roof, 'roofplan', 11, 8, 'stoneblock', '屋上の平面', '屋根の平面は、マリエットの図を地上の平面と同じ縮尺で重ねた。東の階段は南東の隅に、西の階段は北西に出る。南西の隅に新年の祠、中央の屋根は一段高い（この地図では同じ高さにしてある）。', S.roof, 'プトレマイオス朝末〜ローマ時代');
        lore(roof, 'osiris', 17, 26, 'relief', 'オシリスの礼拝室', '屋上の北の端には、オシリスを祀る礼拝室が東と西に一つずつある。どちらも外の部屋・中央の部屋・奥の部屋の三室が南から北へ並ぶ。東の礼拝室の前には中庭がある。', S.roof, 'プトレマイオス朝末期');
        // the kiosk of the New Year: twelve Hathor columns at their places on the plan, with screen walls between them
        TS.dendera_roof_kiosk = (e, z, h) => {
          const K = z.kioskColumns, at = k => [K[k][0] - .5, K[k][1] - .5], r = .27, H = z.columnH || 2.7, cap = r * 3.15;
          const stone = h.St('#cdb48c'), wall = h.St('#c4aa82');
          for (const k of Object.keys(K)) {
            const [x, y] = at(k);
            e.prism(h.xi(x, y, r * 1.27, 12), 0, .2, h.St('#c9ad82'), h.we.ashlar);
            e.prism(h.xi(x, y, r, 16), .2, H - cap, stone, h.we.ashlar);
            h.carveDenderaCapital(e, false, x, H - cap, y, r * 1.21, cap);
          }
          const ring = ['F', 'E', 'D', 'C', 'B', 'A', 'L', 'K', 'J', 'I', 'H', 'G', 'F'], open = new Set(['ED', 'BA']);
          for (let i = 0; i < ring.length - 1; i++) {
            const a = at(ring[i]), b = at(ring[i + 1]);
            if (!open.has(ring[i] + ring[i + 1])) {
              const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2, len = Math.hypot(b[0] - a[0], b[1] - a[1]) - r * 1.6, along = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]);
              e.box(cx, 0, cy, along ? len : .16, 1.15, along ? .16 : len, wall, h.we.ashlar);
            }
          }
        };
      }

      // ------------------------------------------------ the Valley of the Kings: KV 2 and KV 6
      const west = OVERWORLD_ZONES.v13_thebes_west;
      if (west) {
        const valley = districtZone('kings_valley', west.id, '王家の谷', '岩山に掘られた王たちの墓', [
          'RRRRRRRRRRRRRRRR', 'RRRRRRR....RRRRR', 'RRRRR.......RRRR', 'RRRR.........RRR', 'RRRR.........RRR', 'RRRRR........RRR',
          'RRRRR.........RR', 'RRRRRR........RR', 'RRRRRRR......RRR', 'RRRRRRRR....RRRR', 'RRRRRRR:vv:RRRRR'], {badgeType: '王家の谷', siteArtwork: null, theme: 'desert', battleBg: 'egypt'});
        valley.hint = '谷の西の崖にラメセス4世の墓（KV 2）、東の崖にラメセス9世の墓（KV 6）の入口があります。墓の位置関係は概略です。南の道から西岸へ戻れます。';
        valley.exits.down = {target: west.id, x: 3, y: 1};
        west.grid[0] = west.grid[0].slice(0, 3) + ':' + west.grid[0].slice(4);
        west.districtDoors = west.districtDoors || [];
        west.districtDoors.push({x: 3, y: 0, target: valley.id, title: '王家の谷', label: '王家の谷へ進む', edgeSide: 'up', edgeGate: true});
        record(valley, 'valley', 7, 4, '王家の谷', 'テーベ西岸の岩山の谷に、新王国時代の王たちが墓を掘った。古代から開いていた墓には、ギリシア・ローマ時代の旅人が多くの落書きを残している。', S.kv2d, '前16〜前11世紀の王墓');
        const tscope = '各部の長さと幅は Theban Mapping Project の計測値で、1マス1.85 mに丸めています（幅は最大±1 m）。小部屋の通廊の中での位置と、床の高さは推定です。壁画は記録の図版を使わず、無地にしています。';
        const tomb = (id, title, data, door) => {
          const z = {id, parentZone: valley.id, parentCity: 'thebes', cityNodeId: 'thebes', indoor: true, isDistrictRoom: true, interiorKind: 'tomb', siteFloor: true, trueScale: true,
            title, shortTitle: title, sub: '各部の寸法から起こした実寸の墓', badgeType: '王家の谷の墓', theme: 'egypt_delta', grid: data.rows.slice(), siteHeights: data.heights,
            landmarks: [], furniture: [], npcs: [], exits: {left: {target: valley.id, x: door.x + (door.x < 8 ? 1 : -1), y: door.y}}, wildEncounters: [], arch3d: 'hall', archStyle: 'tomb',
            columnH: 1.9, wallH: 2.4, camPitch: .95, camDist: 11.5, exitLook: {'<': 'door'}, hint: 'まっすぐ奥へ下ると埋葬室。入口から谷へ戻れます。', siteScope: tscope, historyNote: tscope,
            loreKind: '王家の谷の記録', siteArtwork: null};
          INTERIOR_ZONES[id] = z; report.zones.push(id);
          valley.districtDoors = valley.districtDoors || [];
          valley.districtDoors.push({x: door.x, y: door.y, target: id, title, label: '墓の中へ入る', spawn: {x: 1, y: 5}});
          return z;
        };
        const kv6 = tomb('kv6_rameses_ix', 'ラメセス9世の墓（KV 6）', DATA.kv6, {x: 14, y: 7});
        const kv2 = tomb('kv2_rameses_iv', 'ラメセス4世の墓（KV 2）', DATA.kv2, {x: 3, y: 3});
        const P6 = DATA.kv6.pos, P2 = DATA.kv2.pos;
        lore(kv6, 'entry', 4, 4, 'stoneblock', 'ラメセス9世の墓（KV 6）', '王家の谷6号墓は、第20王朝のラメセス9世の墓。入口は谷でもっとも大きいものの一つで、中央で二つに分かれた階段がゆるやかに下る。各部の長さをつなぐと奥まで約81 m。入口の壁には、ギリシア語の落書き9点、デモティック1点、アナトリアの言語の落書き1点がある。', S.kv6, '前12世紀');
        lore(kv6, 'corridorb', P6.B[0] + 4, 4, 'relief', '最初の通廊', '最初の通廊の左右に、二つずつ小部屋がある。どれも装飾がなく、一つは未完成で、通廊の中の位置はこの地図では推定。左の壁には、王がラー・ホルアクティとオシリスに供物を捧げる場面と『ラーへの連祷』がある。左の壁にギリシア語の落書きが10点、右の壁に3点ある。', S.kv6d, '前12世紀');
        lore(kv6, 'corridord', P6.D[0] + 3, 4, 'relief', '通廊Dの落書き', 'この通廊の壁には、ギリシア語15点、神官文字（ヒエラティック）4点、デモティック2点の落書きがある。多くは壁の上の方にあり、古代には墓の床に瓦礫が積もっていたことを示す。', S.kv6, 'ギリシア・ローマ時代');
        lore(kv6, 'chambere', P6.E[0] + 1, 4, 'stoneblock', '竪穴のない部屋', 'この部屋には井戸の竪穴が掘られなかった。奥の壁に、ギリシア語かコプト語か区別されていない落書きが1点ある。墓は古代から開いていて、旅人が長く訪れた。', S.kv6, '前12世紀');
        lore(kv6, 'pillars', P6.F[0] + 2, 4, 'columnbase', '4本柱の部屋', '4本の柱の間を、中央の斜路が下っていく。柱の切り出しも装飾も終わっていない。右の壁に、未公刊の作業記録（ヒエラティック）が1点ある。', S.kv6, '前12世紀');
        lore(kv6, 'burial', P6.J[0], 7, 'stoneblock', '埋葬室', '天井はヴォールトで、床には失われた石棺か棺を収めた二段の穴がある。王のミイラは第21王朝のパネジェム2世の時代にこの墓から移され、デイル・エル・バハリの隠し墓（TT 320）で1881年に見つかった。', S.r9, '前12世紀〜前10世紀');
        lore(kv2, 'entry', 3, 4, 'stoneblock', 'ラメセス4世の墓（KV 2）', '王家の谷2号墓は、第20王朝のラメセス4世の墓で、古代から開いていた。入口の階段は中央の斜路で二つに分かれる。各部の長さをつなぐと約82 m。入口と最初の門のまわりに、コプト語の文と十字架、ギリシア語の落書きがある。', S.kv2, '前12世紀');
        lore(kv2, 'graffiti', P2.B[0] + 4, 4, 'relief', '落書きの通廊', 'この通廊には落書きが集中する。ギリシア語313点（1点は後144年の年記）、デモティック21点、コプト語26点、神官文字5点、ラテン語3点。コプト語の落書きには祈り、聖人の姿（両手を上げた二人を含む）、十字・星・結び目の印がある。墓全体で50点を超えるコプト語の落書きは、ビザンツ時代にこの墓が使われたことを示し、アッダーの時代より後のものが多い。', S.kv2, '1〜7世紀');
        lore(kv2, 'visitors', P2.D[0] + 3, 4, 'relief', '旅人の年記', 'この通廊の左の壁には、後5年と後20年の年記を含むギリシア語の落書き98点がある。墓はローマ時代にも見物の名所だった。', S.kv2, '1〜2世紀');
        lore(kv2, 'sarcophagus', P2.J[0], 4, 'stoneblock', '赤い花崗岩の石棺', '埋葬室の中央に、王名の枠（カルトゥーシュ）をかたどった赤色花崗岩の石棺が残る。長さ3.5 m、幅2.07 m、高さ2.95 m。蓋には王の姿が刻まれ、蓋は二つに割れている。', S.kv2, '前12世紀');
        lore(kv2, 'turin', P2.J[0] + 3, 7, 'stoneblock', '古代の設計図', 'この墓の設計図がパピルスに描かれて残っている。いまはトリノのエジプト博物館にあり、墓を28分の1で詳しく描いている。', S.kv2w, '前12世紀');
        lore(kv2, 'coptic', P2.Kb[0], 5, 'relief', '奥の小部屋のコプト語', '奥の通廊の左の小部屋の奥の壁と、右の小部屋に、コプト語の文が1点ずつある。', S.kv2, 'ビザンツ時代');
        // the sarcophagus of KV 2 and the pit of KV 6, drawn at their size over the blocked tiles
        TS.kv2_rameses_iv = (e, z, h) => {
          // cartouche-shaped: a box with one rounded end; 3.5 x 2.07 m, its height lowered like the walls
          const [cx, cy] = DATA.kv2.sarcophagus, y = z.siteHeights[6][Math.floor(cx)] || 0, red = h.St('#8c4b3e');
          const L = 3.5 / 1.85, W = 2.07 / 1.85, R = W / 2, hh = 2.95 / 1.85 * .62, x0 = cx - .5, z0 = cy - .5;
          e.box(x0 - R / 2, y, z0, L - R, hh, W, red, h.we.ashlar);
          e.prism(h.xi(x0 + L / 2 - R, z0, R, 16), y, y + hh, red, h.we.ashlar);
        };
        TS.kv6_rameses_ix = (e, z, h) => {
          const x = z.grid[5].indexOf('L'), y = z.siteHeights[5][x] || 0;
          // the two-tiered pit: a dark opening with a ledge round it (its size is not given)
          e.box(x, y + .005, 5.5, .98, .02, 1.96, h.St('#4a3d30'), h.we.rock); e.box(x, y + .012, 5.5, .66, .02, 1.5, h.St('#1e1914'), h.we.rock);
        };
      }
    }
    /*mh-true-scale-end*/
    /*mh-thebes-true-scale*/
    // Luxor and Karnak at true scale (1 tile = 1.85 m), from the plans of the Description de l'Egypte (Antiquites III,
    // pl. 5 and 21), read by tools/truescale/thebes.py. Walls stand on whole tiles; columns, pillars and obelisks are
    // drawn at their places on the plan by MH_TRUE_SCALE[zone id], over tiles that are blocked ('L').
    {
      const DATA = {"luxor":{"rows":["MMMMMMMMMMMMMMMMM.....................MMMMMMMMMM","MMMMMMMMMMMMMMMM.......................MMMMMMMMM","MMMMMMMMMMMMMMM..#####################..MMMMMMMM","MMMMMMMMMMMMMMM..#.#.#..#.....#..#...#..MMMMMMMM","MMMMMMMMMMMMMMM..#......#.L.L.#.L....#..MMMMMMMM","MMMMMMMMMMMMMMM..#......#.....#.L#...#..MMMMMMMM","MMMMMMMMMMMMMMM..#......#.L.L.#..#...#..MMMMMMMM","MMMMMMMMMMMMMMM..#...##.###.###.######..MMMMMMMM","MMMMMMMMMMMMMMM..#...#...........#...#..MMMMMMMM","MMMMMMMMMMMMMMM..#...#.LL.L.L.L.L....#..MMMMMMMM","MMMMMMMMMMMMMMM..#...................#..MMMMMMMM","MMMMMMMMMMMMMMM..#...#.LL.L.L.L.L#...#..MMMMMMMM","MMMMMMMMMMMMMMM..###.######.##########..MMMMMMMM","MMMMMMMMMMMMMMM..##.....#.#.#.##.....#..MMMMMMMM","MMMMMMMMMMMMMMM..##...L.#.#.#.#..L.###..MMMMMMMM","MMMMMMMMMMMMMMM..#......#.#...#..L.#.#..MMMMMMMM","MMMMMMMMMMMMMMM..##...L.#.#...#....###..MMMMMMMM","MMMMMMMMMMMMMMM..##...L.#.#......L.#.#..MMMMMMMM","MMMMMMMMMMMMMMM..#......#.....##.....#..MMMMMMMM","MMMMMMMMMMMMMMM..##########.##########..MMMMMMMM","MMMMMMMMMMMMMMM..#......#............#..MMMMMMMM","MMMMMMMMMMMMMMM..##..L..#.L.L.##.....#..MMMMMMMM","MMMMMMMMMMMMMMM..##..L..#.....##.....#..MMMMMMMM","MMMMMMMMMMMMMMMM.....L..#.L.L.##.....#..MMMMMMMM","MMMMMMMMMMMMMMM..##.L...#.....########..MMMMMMMM","MMMMMMMMMMMMMMM..##########.##########..MMMMMMMM","MMMMMMMMMMMMMMM..##########.####.....#..MMMMMMMM","MMMMMMMMMMMMMMM..##..................#..MMMMMMMM","MMMMMMMMMMMMMMM..#####...............#..MMMMMMMM","MMMMMMMMMMMMMMM..#####...............#..MMMMMMMM","MMMMMMMMMMMMMMM..##.#................#..MMMMMMMM","MMMMMMMMMMMMMMM..##.#................#..MMMMMMMM","MMMMMMMMMMMMMMM..##.#................#..MMMMMMMM","MMMMMMMMMMMMMMM..####................#..MMMMMMMM","MMMMMMMMMMMMMMM..##..................#..MMMMMMMM","MMMMMMMMMMMMMMM..##.L.L.L.L..L.L.L.L.#..MMMMMMMM","MMMMMMMMMMMMMMM..##..................#..MMMMMMMM","MMMMMMMMMMMMMMM..##.L.L.L.L..L.L.L.L.#..MMMMMMMM","MMMMMMMMMMMMMMMM..#..................#..MMMMMMMM","MMMMMMMMMMMMMMMM..#..................#..MMMMMMMM","MMMMMMMMMMMMM.....#.L.L.L.L..L.L.L.L.#.....MMMMM","MMMMMMMMMMMM.....##..................#......MMMM","MMMMMMMMMMM..######.L.L.L.L..L.L.L.L#######..MMM","MMMMMMMMMM..##............................#..MMM","MMMMMMMMMM..##............................#..MMM","MMMMMMMMMM..##.L..L..................L..L.#..MMM","MMMMMMMMMM..##............................#..MMM","MMMMMMMMMM..##.L..L..................L..L.#..MMM","MMMMMMMMMM..##............................#..MMM","MMMMMMMMMMM..#.L..L..................L..L.#..MMM","MMMMMMMMMMM..#............................#..MMM","MMMMMMMMMMM..#.......................L..L.#..MMM","MMMMMMMMMM..##.L..L.......................#..MMM","MMMMMMMMMMM..#..........................L.#..MMM","MMMMMMMMMMM..#.L..L..................L....#..MMM","MMMMMMMMMM..##..........................L.#..MMM","MMMMMMMMMMM..#.L..L..................L....#..MMM","MMMMMMMMMMM..#............................#..MMM","MMMMMMMMMMM..#.L..L..................L..L.#..MMM","MMMMMMMMMMM..#............................##..MM","MMMMMMMMMMM..#.L..L..................L..L.##..MM","MMMMMMMMMMM..#............................##..MM","MMMMMMMMMMM..#.L..L..................L..L.#..MMM","MMMMMMMMMMM..#............................#..MMM","MMMMMMMMMMM..#.L..L..................L..L.##..MM","MMMMMMMMMMM..#............................##..MM","MMMMMMMMMM...#.L..L..................L..L.##..MM","MMMMMMMMM...##............................##...M","MMMMMMMM..################...#################..","MMMMMMMM..################...################..M","MMMMMMMM..################...################..M","MMMMMMMM..################...################..M","MMMMMMMM..################...#################..","MMMMMMMM..################...################..M","MMMMMMMMM............#...........##...........MM","MMMMMMMMMM...........#...........##..........MMM","MMMMMMMMMMMMMMMMMM..##...L.......##..MMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##...L...LL..##..MMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##...........##..MMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##...L...L...##..MMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##...L...L...##..MMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##...........##..MMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##...........##..MMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##..LL...L...##..MMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##...........##..MMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##...........##..MMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##..LL...L...#..MMMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##.......L...#..MMMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##...........#..MMMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##..........##..MMMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##..L...LL..##..MMMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..##..........##..MMMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..#...........##..MMMMMMMMMMMM","MMMMMMMMMMMMMMMMMM..#...L...L...##..MMMMMMMMMMMM","MMMMMMMMMMMMMMMMM..##...L...L...##..MMMMMMMMMMMM","MMMMMMMMMMM........##...........##..MMMMMMMMMMMM","MMMMMMMMMM.........##...........##..MMMMMMMMMMMM","MMMMMMMMM..######..##..LL...L...##..MMMMMMMMMMMM","MMMMMMMMM..###########.#........##..MMMMMMMMMMMM","MMMMMMMMM..##############.......##...MMMMMMMMMMM","MMMMMMMMMM..#############...######........MMMMMM","MMMMMMMMMM..##....#######...#########......MMMMM","MMMMMMMMMM..##.........##..###############..MMMM","MMMMMMMMM..##.L.L.L....#....##############..MMMM","MMMMMMMMM..##.......L.L#...##.....#######..MMMMM","MMMMMMMMM..##.L........#...##L........###..MMMMM","MMMMMMMMM..##..L.L.L.......#..L.L.L...##..MMMMMM","MMMMMMMMM..##........L..............L.##..MMMMMM","MMMMMMMM..##.L.L............L.L.......#..MMMMMMM","MMMMMMMM..##....................L.LL.##..MMMMMMM","MMMMMMMM..##.L.L.....................##..MMMMMMM","MMMMMMMM..##.....................L...##..MMMMMMM","MMMMMMMM..##L......................L.##..MMMMMMM","MMMMMMM..##...L......................#..MMMMMMMM","MMMMMMM..##.L....................LL.##..MMMMMMMM","MMMMMMM..##...L.....................##..MMMMMMMM","MMMMMMM..##.....................L.L.##..MMMMMMMM","MMMMMMM..##.LL......................##..MMMMMMMM","MMMMMM..##......................L.L.#..MMMMMMMMM","MMMMMM..##.L.L.....................##..MMMMMMMMM","MMMMMM..##.....................L...##..MMMMMMMMM","MMMMMM..##.L.....................L.##..MMMMMMMMM","MMMMMM..##...L.....................##..MMMMMMMMM","MMMMMM..#......................L.L.#..MMMMMMMMMM","MMMMM..##.L.L.....................##..MMMMMMMMMM","MMMMM..##......................LL.##..MMMMMMMMMM","MMMMM..##.L.L.L...................##..MMMMMMMMMM","MMM....##......L.L.L..........L.L.##..MMMMMMMMMM","MM.....##L............L.L.........#..MMMMMMMMMMM","M..##.##...L.L.L.L........L.L.L..##..MMMMMMMMMMM","M..#######.........L..L........L.##..MMMMMMMMMMM","M..#############........L.LL.....##..MMMMMMMMMMM","..#################..##......L.L.##..MMMMMMMMMMM","..#################..######......##..MMMMMMMMMMM","M....##############..#############....MMMMMMMMMM","MM........#########..################..MMMMMMMMM","MMMMM..........####.##################..MMMMMMMM","MMMMMMMMMM......##...################..MMMMMMMMM","MMMMMMMMMMMMMM..###..#.....##########..MMMMMMMMM","MMMMMMMMMMMMM...##..##..........#####..MMMMMMMMM","MMMMMMMMMMMM....#...##..MM..##........MMMMMMMMMM","MMMMMMMMMMM..###vv###..MMM..##.......MMMMMMMMMMM"],"columns":[[40.459,62.059,1.94,"bud",3.3],[40.454,64.178,1.96,"bud",3.3],[40.48,66.267,1.95,"bud",3.3],[40.435,60.06,1.97,"bud",3.3],[40.377,58.0,1.95,"bud",3.3],[40.342,55.954,1.96,"bud",3.3],[40.306,51.83,1.97,"bud",3.3],[40.291,53.978,1.97,"bud",3.3],[40.23,47.746,1.95,"bud",3.3],[40.253,49.806,1.95,"bud",3.3],[40.215,45.721,1.96,"bud",3.3],[37.835,66.404,1.97,"bud",3.3],[37.766,62.15,1.96,"bud",3.3],[37.778,64.222,1.96,"bud",3.3],[37.695,58.024,1.95,"bud",3.3],[37.722,60.15,1.97,"bud",3.3],[37.661,56.025,1.96,"bud",3.3],[37.626,51.896,1.95,"bud",3.3],[37.616,49.841,1.96,"bud",3.3],[37.61,54.007,1.95,"bud",3.3],[37.53,45.767,1.94,"bud",3.3],[37.501,47.865,1.99,"bud",3.3],[36.418,107.176,1.97,"bud",3.3],[35.883,109.839,1.96,"bud",3.3],[35.441,112.21,1.98,"bud",3.3],[35.371,42.508,1.97,"bud",3.3],[35.35,40.187,1.97,"bud",3.3],[35.305,35.418,1.98,"bud",3.3],[35.313,37.788,1.95,"bud",3.3],[34.958,114.491,1.99,"bud",3.3],[34.572,116.758,2.01,"bud",3.3],[34.489,106.814,1.99,"bud",3.3],[34.165,118.956,1.99,"bud",3.3],[34.067,109.52,1.98,"bud",3.3],[33.734,121.111,1.97,"bud",3.3],[33.613,111.799,1.99,"bud",3.3],[33.351,37.841,1.95,"bud",3.3],[33.358,40.2,1.97,"bud",3.3],[33.338,35.51,1.95,"bud",3.3],[33.335,42.551,1.95,"bud",3.3],[33.282,123.425,1.98,"bud",3.3],[33.153,114.12,1.99,"bud",3.3],[33.102,15.992,1.09,"bud",2.4],[33.086,17.296,1.12,"bud",2.4],[32.854,125.676,1.98,"bud",3.3],[33.093,14.7,1.1,"bud",2.4],[32.772,106.444,1.99,"bud",3.3],[32.711,116.442,1.98,"bud",3.3],[32.442,127.951,2.0,"bud",3.3],[32.308,118.651,1.99,"bud",3.3],[32.21,109.14,1.99,"bud",3.3],[31.991,130.178,1.98,"bud",3.3],[32.161,9.097,1.11,"bud",2.4],[32.169,11.078,1.1,"bud",2.4],[31.925,120.848,1.97,"bud",3.3],[32.034,4.336,1.12,"bud",2.4],[32.026,5.886,1.08,"bud",2.4],[31.523,132.581,1.98,"bud",3.3],[31.442,123.086,1.96,"bud",3.3],[31.376,42.573,1.96,"bud",3.3],[31.357,35.549,1.96,"bud",3.3],[31.344,37.869,1.96,"bud",3.3],[31.353,40.222,1.97,"bud",3.3],[31.02,125.343,1.98,"bud",3.3],[30.861,106.051,2.0,"bud",3.3],[30.583,127.556,2.0,"bud",3.3],[30.407,108.82,2.0,"bud",3.3],[30.498,11.075,1.1,"bud",2.4],[30.487,9.11,1.09,"bud",2.4],[29.85,77.236,3.08,"open",4.7],[30.124,129.807,1.98,"bud",3.3],[29.455,83.431,3.11,"open",4.7],[29.692,132.218,1.98,"bud",3.3],[29.236,86.844,3.19,"open",4.7],[29.446,42.569,1.96,"bud",3.3],[29.432,40.205,1.97,"bud",3.3],[29.384,37.925,1.95,"bud",3.3],[29.356,35.512,1.96,"bud",3.3],[28.98,90.443,3.2,"open",4.7],[28.765,94.033,3.22,"open",4.7],[29.063,105.729,2.0,"bud",3.3],[28.557,97.65,3.24,"open",4.7],[28.981,23.51,1.3,"bud",2.4],[28.953,21.389,1.22,"bud",2.4],[28.817,11.089,1.1,"bud",2.4],[28.774,9.133,1.1,"bud",2.4],[28.541,108.451,2.01,"bud",3.3],[28.368,129.488,1.98,"bud",3.3],[28.601,4.333,1.09,"bud",2.4],[28.593,6.026,1.11,"bud",2.4],[27.922,131.864,1.99,"bud",3.3],[26.549,129.079,1.98,"bud",3.3],[26.525,23.551,1.29,"bud",2.4],[26.344,42.575,1.96,"bud",3.3],[26.51,21.434,1.21,"bud",2.4],[26.274,35.498,1.96,"bud",3.3],[26.271,37.914,1.96,"bud",3.3],[26.272,40.212,1.97,"bud",3.3],[26.409,9.178,1.11,"bud",2.4],[26.427,11.138,1.11,"bud",2.4],[26.354,4.408,1.1,"bud",2.4],[26.358,6.091,1.1,"bud",2.4],[26.054,131.512,1.99,"bud",3.3],[25.452,77.079,3.08,"open",4.7],[25.137,83.199,3.14,"open",4.7],[24.953,86.671,3.21,"open",4.7],[24.724,90.292,3.2,"open",4.7],[24.513,93.848,3.21,"open",4.7],[24.724,128.742,1.97,"bud",3.3],[24.245,97.369,3.24,"open",4.7],[24.721,9.231,1.15,"bud",2.4],[24.73,11.178,1.11,"bud",2.4],[24.322,40.229,1.97,"bud",3.3],[24.33,42.594,1.97,"bud",3.3],[24.313,37.931,1.94,"bud",3.3],[24.269,35.534,1.96,"bud",3.3],[24.236,131.219,1.99,"bud",3.3],[22.9,128.472,1.98,"bud",3.3],[23.029,9.26,1.11,"bud",2.4],[23.026,11.235,1.16,"bud",2.4],[22.441,130.871,1.99,"bud",3.3],[22.401,42.62,1.97,"bud",3.3],[22.344,37.939,1.97,"bud",3.3],[22.294,35.58,1.97,"bud",3.3],[22.291,40.223,1.98,"bud",3.3],[22.076,104.361,1.98,"bud",3.3],[22.147,16.117,1.1,"bud",2.4],[22.174,17.581,1.08,"bud",2.4],[22.143,14.666,1.1,"bud",2.4],[21.859,23.981,1.15,"bud",2.4],[21.813,21.104,1.12,"bud",2.4],[21.83,22.534,1.07,"bud",2.4],[21.535,107.165,1.99,"bud",3.3],[20.437,42.625,1.96,"bud",3.3],[20.359,35.553,1.98,"bud",3.3],[20.369,37.95,1.96,"bud",3.3],[20.338,40.322,1.96,"bud",3.3],[20.252,104.049,2.01,"bud",3.3],[20.386,24.11,1.21,"bud",2.4],[19.674,106.809,2.01,"bud",3.3],[19.499,127.825,1.99,"bud",3.3],[19.069,130.269,1.99,"bud",3.3],[18.476,66.343,1.97,"bud",3.3],[18.454,58.155,1.95,"bud",3.3],[18.462,60.272,1.96,"bud",3.3],[18.446,64.323,1.96,"bud",3.3],[18.4,54.11,1.95,"bud",3.3],[18.419,62.228,1.96,"bud",3.3],[18.41,103.715,2.01,"bud",3.3],[18.398,56.11,1.95,"bud",3.3],[18.348,49.99,1.98,"bud",3.3],[18.327,47.941,1.97,"bud",3.3],[18.327,52.057,1.97,"bud",3.3],[18.265,45.857,1.98,"bud",3.3],[17.859,106.532,2.01,"bud",3.3],[17.666,127.524,1.99,"bud",3.3],[17.195,129.984,1.99,"bud",3.3],[16.599,103.399,2.0,"bud",3.3],[15.975,106.111,2.0,"bud",3.3],[15.854,127.195,2.0,"bud",3.3],[15.796,62.222,1.96,"bud",3.3],[15.794,66.361,1.98,"bud",3.3],[15.739,60.283,2.01,"bud",3.3],[15.741,64.346,1.97,"bud",3.3],[15.729,54.129,1.95,"bud",3.3],[15.744,56.154,1.95,"bud",3.3],[15.686,49.992,1.96,"bud",3.3],[15.701,58.174,1.96,"bud",3.3],[15.671,52.128,1.95,"bud",3.3],[15.658,47.985,1.98,"bud",3.3],[15.596,45.887,1.95,"bud",3.3],[15.598,108.526,2.02,"bud",3.3],[15.396,129.604,2.0,"bud",3.3],[15.146,110.763,2.0,"bud",3.3],[14.729,103.036,2.0,"bud",3.3],[14.7,113.002,2.02,"bud",3.3],[14.266,115.24,1.99,"bud",3.3],[14.191,105.781,1.99,"bud",3.3],[14.02,126.856,2.01,"bud",3.3],[13.909,117.509,2.01,"bud",3.3],[13.716,108.145,2.01,"bud",3.3],[13.553,129.288,2.01,"bud",3.3],[13.428,119.822,1.99,"bud",3.3],[13.273,110.431,2.0,"bud",3.3],[13.026,122.061,1.99,"bud",3.3],[12.829,112.673,2.0,"bud",3.3],[12.61,124.307,2.0,"bud",3.3],[12.454,114.945,2.01,"bud",3.3],[12.149,126.501,2.0,"bud",3.3],[12.094,117.122,2.0,"bud",3.3],[11.748,129.016,1.99,"bud",3.3],[11.627,119.458,1.99,"bud",3.3],[11.161,121.749,1.98,"bud",3.3],[10.788,124.015,1.99,"bud",3.3],[10.386,126.198,1.98,"bud",3.3],[9.951,128.652,1.99,"bud",3.3],[25.3,80.15,3.1,"open",4.7],[29.7,80.15,3.1,"open",4.7]]},"karnakA":{"rows":["MMM..###.......#...###...####################################..MMMMMMMMMMMMMMMMMMMMMMMMM","MMM..###########################...##########################..MMMMMMMMMMMMMMMMMMMMMMMMM","MMM..###########################...##########################..MMMMMMMMMMMMMMMMMMMMMMMMM","MMM..##########################....##########################..MMMMMMMMMMMMMMMMMMMMMMMMM","MM...##########################....##########################...MMMMMMMMMMMMMMMMMMMMMMMM","MM..###########################....############################..MMMMMMMMMMMMMMMMMMMMMMM","MM#############################....############################..MMMMMMMMMMMMMMMMMMMMMMM","MM.############################....############################..MMMMMMMMMMMMMMMMMMMMMMM","MM#############################....############################..MMMMMMMMMMMMMMMMMMMMMMM","MM###.....................##..........##.....................##..MMMMMMMMMMMMMMMMMMMMMMM","MM###..L..L..L..L..LL.LL..##..........##..LL.LL..L..L..L..LL.##..MMMMMMMMMMMMMMMMMMMMMMM","MM.##..L..L..L..L..L......######..######.....................##..MMMMMMMMMMMMMMMMMMMMMMM","MM.##.....................######..######.....................##..MMMMMMMMMMMMMMMMMMMMMMM","MM.##..L..L..L..L..LL.LL.###.###..###.###.LL.LL..L..L..L..LL.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##..L..L..L..L........###.##....##..##....................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##........................................................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##..L..L..L..L..LL.LL..L............LL.LL.LL..L..L..L..LL.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##..L..L..L..L.............L....LL........................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##.........................L....L.........................##..MMMMMMMMMMMMMMMMMMMMMMM","MM.##..L..L..L..L..LL.LL.LL............LL.LL.LL..L..L..L..LL.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##..L..L..L...............................................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##.........................L....LL........................###..MMMMMMMMMMMMMMMMMMMMMM","MM###..L..L..L..L..LL.LL.LL...L....L...LL.LL..L..L..L..L..LL.###..MMMMMMMMMMMMMMMMMMMMMM","MM...............................................................MMMMMMMMMMMMMMMMMMMMMMM","MM...............................................................MMMMMMMMMMMMMMMMMMMMMMM","MM###..L..L..L..L..LL.LL.LL...L....L...LL.LL..L..L..L..L..LL.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##.........................L....L.........................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##........................................................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##..L..L..L..L..LL.LL.LL............LL.LL..L..L..L..L..LL.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##.........................L....L.........................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##.........................L....LL........................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##..L..L..L..LL.LL.LL..L............LL.LL..L..L..L..L..LL.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##........................................................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##.........................L....L.........................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##..L..L..L..LL.LL.LL..L...L....LL..LL.LL..L..L..L..L..LL.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##........................................................###..MMMMMMMMMMMMMMMMMMMMMM","MM.###..............##....#####....#############################..MMMMMMMMMMMMMMMMMMMMMM","MM.#############################...#############################..MMMMMMMMMMMMMMMMMMMMMM","MM.#############################...#############################..MMMMMMMMMMMMMMMMMMMMMM","MM.#############################...#############################..MMMMMMMMMMMMMMMMMMMMMM","MM.############################....#############################..MMMMMMMMMMMMMMMMMMMMMM","MM.############################....#############################..MMMMMMMMMMMMMMMMMMMMMM","MM.############################....#############################..MMMMMMMMMMMMMMMMMMMMMM","MM.#############################...#############################..MMMMMMMMMMMMMMMMMMMMMM","MM.#############################..##############################..MMMMMMMMMMMMMMMMMMMMMM","MM.#############################..##############################..MMMMMMMMMMMMMMMMMMMMMM","MM.###....................###........###.....................###..MMMMMMMMMMMMMMMMMMMMMM","MM.###.L..................###........###...................L.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##.....................###........###.........................MMMMMMMMMMMMMMMMMMMMMMM","MM.##.....................####.......###........................MMMMMMMMMMMMMMMMMMMMMMMM","MM.##..L..................####.......###.........................MMMMMMMMMMMMMMMMMMMMMMM","MM.##......................###......###....................L.###.....................MMM","MM.##..L....................##......##....................######......................MM","MM.##...............................................#################################..M","MM.##..L...........................................##########################.####.##..M","MM.##...............................................###.................##....####.##..M","MM.###.L............................................####LL.LL.LL.LL.L.L.##L..L##...##..M","MM.##..............................................####.................##....##....#..M","MM.................................................####.............L..L##L..L##....#..M","MM.................................................................................##..M","MM.##..L...........................................##...................#.....#....##..M","MM.##..............................................####.............L.L.##L..L##....#..M","MM.##..L............................................###.................##....##....#..M","MM.###..............................................######.LL.LL.LL.L.L.##L..L##...##..M","MM.##..L...........................................####.................##....##...##..M","MM.###......................L........LL.............#################################..M","MM.###......................L........L.............##################################..M","MM.###.L....................L........L.....................#####......................MM","MM.###......................L........L.......................###.....................MMM","MM.###.L....................L........L.....................L.###..MMMMMMMMMMMMMMMMMMMMMM","MM.###......................L........L.......................###..MMMMMMMMMMMMMMMMMMMMMM","MM.###.L....................L........L.....................L.###..MMMMMMMMMMMMMMMMMMMMMM","MM.###......................L........LL......................###..MMMMMMMMMMMMMMMMMMMMMM","MM.###.L....................L........L.....................L.###..MMMMMMMMMMMMMMMMMMMMMM","MM.###......................L........L.......................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##########...............L........L.....................L.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##########....#.###......L........L.....#####...........L.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##################.......L........L.......................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##################.......L........L.....................L.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##################.......L........L.......................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##################......................................L.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##################........................................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##########..............................................L.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##........................................................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##..L...........##......................................L.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##..............##........................................###..MMMMMMMMMMMMMMMMMMMMMM","MM.##......................................................L.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##..L...................................................L.###..MMMMMMMMMMMMMMMMMMMMMM","MM.##......................................................#.###..MMMMMMMMMMMMMMMMMMMMMM","MM.############################....#############################..MMMMMMMMMMMMMMMMMMMMMM","MM##############################...#############################..MMMMMMMMMMMMMMMMMMMMMM","MM##############################...##############################..MMMMMMMMMMMMMMMMMMMMM","MM##############################...##############################..MMMMMMMMMMMMMMMMMMMMM","MM#############################....##############################..MMMMMMMMMMMMMMMMMMMMM","MM#############################....##############################..MMMMMMMMMMMMMMMMMMMMM","MM##############################...##############################..MMMMMMMMMMMMMMMMMMMMM","MM#############################vvvv#############################..MMMMMMMMMMMMMMMMMMMMMM"],"columns":[[77.198,56.111999999999995,1.45,"bud",3.0],[77.207,58.610000000000014,1.43,"bud",3.0],[77.209,61.226,1.44,"bud",3.0],[77.206,63.721000000000004,1.44,"bud",3.0],[74.629,63.72,1.43,"bud",3.0],[74.599,56.10900000000001,1.43,"bud",3.0],[74.614,58.64099999999999,1.44,"bud",3.0],[74.603,61.251000000000005,1.43,"bud",3.0],[70.997,56.10900000000001,1.43,"bud",3.0],[71.006,58.66900000000001,1.43,"bud",3.0],[70.979,61.21600000000001,1.44,"bud",3.0],[70.951,63.75800000000001,1.43,"bud",3.0],[68.881,58.732,1.58,"pillar",3.0],[68.892,56.114000000000004,1.6,"pillar",3.0],[68.9,61.167,1.52,"pillar",3.0],[68.892,63.74199999999999,1.57,"pillar",3.0],[59.446,71.582,2.37,"bud",4.4],[59.399,78.25299999999999,2.48,"bud",4.4],[59.434,86.96799999999999,2.3,"bud",4.4],[59.421,69.40899999999999,2.36,"bud",3.0],[59.441,73.811,2.35,"bud",4.4],[59.402,76.055,2.43,"bud",4.4],[59.418,80.601,2.52,"bud",4.4],[59.41,82.58500000000001,2.31,"bud",4.4],[59.411,84.703,2.33,"bud",4.4],[59.355,47.53200000000001,2.35,"bud",4.4],[59.351,51.242999999999995,2.33,"bud",3.0],[58.857,34.49000000000001,2.95,"bud",4.4],[58.814,16.549000000000007,2.98,"bud",4.4],[58.841,22.566000000000003,2.96,"bud",4.4],[58.837,31.501000000000005,2.96,"bud",4.4],[58.812,10.585999999999999,2.95,"bud",4.4],[58.799,13.564999999999998,2.98,"bud",4.4],[58.787,19.575999999999993,2.97,"bud",4.4],[58.816,25.522999999999996,2.96,"bud",4.4],[58.797,28.459000000000003,2.99,"bud",4.4],[55.681,34.51599999999999,2.97,"bud",4.4],[55.637,22.634,2.98,"bud",4.4],[55.647,25.540999999999997,2.96,"bud",4.4],[55.652,28.502999999999986,2.96,"bud",4.4],[55.656,31.497000000000014,2.98,"bud",4.4],[55.622,13.626000000000005,2.98,"bud",4.4],[55.616,16.581999999999994,2.97,"bud",4.4],[55.617,19.578999999999994,2.96,"bud",4.4],[55.596,10.617000000000004,2.97,"bud",4.4],[52.608,34.504999999999995,2.98,"bud",4.4],[52.564,31.522999999999996,2.99,"bud",4.4],[52.537,25.539999999999992,2.99,"bud",4.4],[52.546,28.474999999999994,2.97,"bud",4.4],[52.49,19.608999999999995,2.96,"bud",4.4],[52.509,22.623000000000005,2.95,"bud",4.4],[52.437,10.617999999999995,2.97,"bud",4.4],[52.462,13.64,2.96,"bud",4.4],[52.47,16.581999999999994,2.95,"bud",4.4],[49.493,34.5,2.97,"bud",4.4],[49.44,31.504999999999995,2.97,"bud",4.4],[49.407,28.519000000000005,2.98,"bud",4.4],[49.37,25.55000000000001,2.98,"bud",4.4],[49.318,16.587999999999994,2.95,"bud",4.4],[49.319,19.590000000000003,3.0,"bud",4.4],[49.339,22.617999999999995,2.97,"bud",4.4],[49.277,13.617000000000004,2.97,"bud",4.4],[49.263,10.64,2.97,"bud",4.4],[46.308,34.52099999999999,2.98,"bud",4.4],[46.272,28.520999999999987,2.98,"bud",4.4],[46.29,31.514999999999986,2.97,"bud",4.4],[46.243,25.589,2.99,"bud",4.4],[46.199,19.525999999999996,3.05,"bud",4.4],[46.22,22.617000000000004,2.99,"bud",4.4],[46.147,13.590000000000003,2.97,"bud",4.4],[46.165,16.623000000000005,2.98,"bud",4.4],[46.116,10.647999999999996,2.96,"bud",4.4],[43.197,34.55799999999999,2.97,"bud",4.4],[43.153,31.533999999999992,2.98,"bud",4.4],[43.131,25.60300000000001,2.98,"bud",4.4],[43.136,28.548000000000002,2.96,"bud",4.4],[43.101,22.611000000000004,2.99,"bud",4.4],[43.068,19.629999999999995,2.98,"bud",4.4],[43.027,10.689999999999998,2.96,"bud",4.4],[43.031,13.647999999999996,3.01,"bud",4.4],[43.032,16.641000000000005,2.96,"bud",4.4],[40.026,31.512,2.96,"bud",4.4],[40.031,34.498999999999995,2.99,"bud",4.4],[39.978,22.644000000000005,3.01,"bud",4.4],[39.985,25.623999999999995,2.98,"bud",4.4],[39.95,19.596999999999994,2.98,"bud",4.4],[39.964,28.591000000000008,2.99,"bud",4.4],[39.911,16.644000000000005,2.97,"bud",4.4],[35.632,30.034999999999997,3.94,"open",6.2],[35.621,34.119,3.96,"open",6.2],[35.565,17.774,3.97,"open",6.2],[35.599,21.858000000000004,3.94,"open",6.2],[35.607,25.945999999999998,3.94,"open",6.2],[30.488,30.028999999999996,3.94,"open",6.2],[30.429,25.939999999999998,3.96,"open",6.2],[30.465,34.099999999999994,3.96,"open",6.2],[30.447,17.799000000000007,3.89,"open",6.2],[30.412,21.875,3.94,"open",6.2],[26.246,34.53299999999999,2.98,"bud",4.4],[26.227,31.51599999999999,2.98,"bud",4.4],[26.182,25.608000000000004,2.98,"bud",4.4],[26.205,28.575999999999993,2.96,"bud",4.4],[26.18,16.729,2.88,"bud",4.4],[26.158,19.688000000000002,2.93,"bud",4.4],[26.169,22.629000000000005,2.95,"bud",4.4],[23.079,10.879999999999995,2.94,"bud",4.4],[23.087,31.56899999999999,2.95,"bud",4.4],[23.106,34.58099999999999,2.93,"bud",4.4],[23.046,13.828000000000003,2.92,"bud",4.4],[23.056,16.774,2.92,"bud",4.4],[23.077,28.625,2.94,"bud",4.4],[23.004,19.715000000000003,2.95,"bud",4.4],[23.018,22.646,2.98,"bud",4.4],[23.018,25.619,3.0,"bud",4.4],[19.999,34.55699999999999,2.96,"bud",4.4],[19.945,28.632000000000005,2.97,"bud",4.4],[19.981,31.576999999999998,2.95,"bud",4.4],[19.931,10.930999999999997,2.94,"bud",4.4],[19.93,13.844999999999999,2.94,"bud",4.4],[19.913,16.819999999999993,2.92,"bud",4.4],[19.893,19.745999999999995,2.92,"bud",4.4],[19.893,22.686000000000007,2.96,"bud",4.4],[19.887,25.665999999999997,2.97,"bud",4.4],[16.887,34.589,3.0,"bud",4.4],[16.821,10.918999999999997,2.94,"bud",4.4],[16.808,13.888000000000005,2.93,"bud",4.4],[16.783,16.870000000000005,2.92,"bud",4.4],[16.775,19.775999999999996,2.95,"bud",4.4],[16.774,28.637,2.99,"bud",4.4],[16.79,31.60900000000001,2.99,"bud",4.4],[16.749,22.732,2.94,"bud",4.4],[16.753,25.66300000000001,2.97,"bud",4.4],[13.731,34.593999999999994,2.96,"bud",4.4],[13.706,13.881,2.96,"bud",4.4],[13.717,16.858999999999995,2.93,"bud",4.4],[13.678,10.902000000000001,2.96,"bud",4.4],[13.679,31.633999999999986,2.97,"bud",4.4],[13.656,19.816999999999993,2.93,"bud",4.4],[13.616,22.759,2.93,"bud",4.4],[13.615,25.687000000000012,2.94,"bud",4.4],[13.619,28.674000000000007,2.97,"bud",4.4],[10.558,34.65299999999999,2.97,"bud",4.4],[10.523,10.944999999999993,3.0,"bud",4.4],[10.529,31.61500000000001,2.98,"bud",4.4],[10.496,13.882999999999996,2.96,"bud",4.4],[10.5,16.855999999999995,2.98,"bud",4.4],[10.507,28.703000000000003,2.98,"bud",4.4],[10.474,19.795,2.95,"bud",4.4],[10.454,22.754999999999995,2.95,"bud",4.4],[10.448,25.703000000000003,2.98,"bud",4.4],[7.413,31.64699999999999,2.98,"bud",4.4],[7.434,34.56899999999999,2.95,"bud",4.4],[7.384,10.896,3.0,"bud",4.4],[7.382,13.870999999999995,2.99,"bud",4.4],[7.398,16.906000000000006,2.97,"bud",4.4],[7.391,19.822000000000003,2.98,"bud",4.4],[7.373,28.703000000000003,3.0,"bud",4.4],[7.375,22.768,2.95,"bud",4.4],[7.35,25.694999999999993,3.0,"bud",4.4],[7.348,69.27699999999999,2.34,"bud",4.4],[7.337,71.487,2.35,"bud",4.4],[7.317,62.632000000000005,2.37,"bud",4.4],[7.319,64.833,2.32,"bud",4.4],[7.335,67.05199999999999,2.35,"bud",4.4],[7.338,73.726,2.34,"bud",4.4],[7.285,60.446,2.36,"bud",4.4],[7.297,76.024,2.35,"bud",4.4],[7.24,52.47800000000001,2.38,"bud",4.4],[7.271,56.980999999999995,2.34,"bud",4.4],[7.252,78.24700000000001,2.34,"bud",4.4],[7.265,87.072,2.33,"bud",4.4],[7.244,50.209,2.33,"bud",4.4],[7.249,54.666,2.33,"bud",4.4],[7.197,47.991000000000014,2.35,"bud",4.4],[7.204,84.84299999999999,2.32,"bud",4.4],[7.175,82.68799999999999,2.34,"bud",4.4],[30.4,13.700000000000003,3.94,"open",6.2],[35.6,13.700000000000003,3.94,"open",6.2],[28.7,65.67027027027028,2.99,"open",6.2],[37.8,65.67027027027028,2.99,"open",6.2],[28.7,69.18513513513514,2.99,"open",6.2],[37.8,69.18513513513514,2.99,"open",6.2],[28.7,72.7,2.99,"open",6.2],[37.8,72.7,2.99,"open",6.2],[28.7,76.21486486486486,2.99,"open",6.2],[37.8,76.21486486486486,2.99,"open",6.2],[28.7,79.72972972972973,2.99,"open",6.2],[37.8,79.72972972972973,2.99,"open",6.2],[56.1,56.2,1.5,"osiride",3.0],[56.1,63.8,1.5,"osiride",3.0],[57.65,56.2,1.5,"osiride",3.0],[57.65,63.8,1.5,"osiride",3.0],[59.2,56.2,1.5,"osiride",3.0],[59.2,63.8,1.5,"osiride",3.0],[60.75,56.2,1.5,"osiride",3.0],[60.75,63.8,1.5,"osiride",3.0],[62.300000000000004,56.2,1.5,"osiride",3.0],[62.300000000000004,63.8,1.5,"osiride",3.0],[63.85,56.2,1.5,"osiride",3.0],[63.85,63.8,1.5,"osiride",3.0],[65.4,56.2,1.5,"osiride",3.0],[65.4,63.8,1.5,"osiride",3.0],[66.95,56.2,1.5,"osiride",3.0],[66.95,63.8,1.5,"osiride",3.0]],"screens":[[28.7,66.478,28.7,68.377],[28.7,69.993,28.7,71.892],[28.7,73.508,28.7,75.407],[28.7,77.023,28.7,78.922],[37.8,66.478,37.8,68.377],[37.8,69.993,37.8,71.892],[37.8,73.508,37.8,75.407],[37.8,77.023,37.8,78.922]]},"karnakB":{"rows":["MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMMM............................M..............................................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM............................................................................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MM..############################.###########################...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MM..###########################..###############.........##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..................................................##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MM..###..................................................##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..##############################################..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#########################################....#..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#.....................###..#.#.#.#.#.#.#.....#..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#....................####..#...#...#...#.L.L.#..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..................L.#..#..#...#...#...#.....#..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..................L.##.#..#...#...#...#..####..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#..............................#...#.....#..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#..............L...................#..LL.#..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#..................................#..####..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#.........L.LL.L........L.LL.L.....#.....#..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#.........L.LL.L........L.L.LL.#...#..####..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#..............................#...#.....#..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#.....................##########...#..####..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#.L..L.............................#.....#..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#.......L.LL.L.LL.L.LL.L.LL.LL.#####..####..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#..............................#...#.....#..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#.......L.L.L.L.L.L.L.L.L.L.LL.#...#..####..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#..............................#...#.....#..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#.......L.L.L.L.L.L.L.L.L.L.LL.#...#..####..##....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#..............................#.........#..###...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#......#L.L.LL.LL.L.LL.L.LL.LL.#.#....####..###...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#...#......#.......................###.......#..###...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#####.#################.##############.#..####..###...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#..##.#.#.......................#.#.#...#.#...##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..####..##.#.#.......................#.#.#...#.#...##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..####..##.#.#.......................#.#.#...#.#...##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..##.#.....#.#.......................#.......#.##..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..####.......................................#.##..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#.##..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..##.##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..##.##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.......................................#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.........#####################.........#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.........######################........#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.........##.#####......###..###.......##..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.........##.####...##..#######.........#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..##.#.........##.##.##.#.##.###.###.........#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.........#..##.##.#..#.###.##..........#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#.........##.#####.#..#.########........#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#...............#..#..#.#...............#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#...............#..#.##.#.#.###.........#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..#..#...............##.#..#.###.###.........#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..##.#.........##....##.#..#.###.##..........#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..##.#.........##########..#.#######.........#..#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##.....#.........###..##.##..#.##.................#..##...................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....","MMM..##..##.#.........##....#.##..#.##...###...........#..##....................................................................","MMM..##..##.#.........#.....#.##..#.##...##............#..##....................................................................","MMM..##..##.#.........##L...#.L...L..#.................#..##....................................................................","MMM..##..##.#.........##L............................#.#..##....................................................................","MMM..##...#.#..............##.......##...............#.#..##....................................................................","MMM..##...#.#.........##########..##########.........#.#..##....................................................................","MMM..##...#.#.........##########.##########..........#.#..##....................................................................","MMM..##...#.#...............##......#................#.#..##....................................................................","MMM..##...#.#........................................#.#..##....................................................................","MMM..##...#.#...............##......#...............##.#..##....................................................................","MMM..##...######################..######################..##....................................................................","MMM..##..#######################..######################..##....................................................................","MMM..##...######################..######################..##....................................................................","MMM..##...###..............#####..####...............###..##....................................................................","MMM..##...###.L.L.LL.L.LL.L#####..#####L.LL.LL.L.L.L.###..##....................................................................","MMM..##...###........................................###..##....................................................................","MMMM..#...###.L....................................L.###..##....................................................................","MMMM..##..................................................##....................................................................","MMMM..##..###.L............L.......##.L............L.###..##....................................................................","MMMM..##..###..............L.###..###................###..##....................................................................","MMMM..##..###.L..LL.LL.LL.L#####..#####L.LL.L.LL.L.L.###..##....................................................................","MMMM..##..###...............###....####..............###..##....................................................................","MMMM..##..#####################....#####################..##....................................................................","MMM..###..#####################....#####################..###...................................................................","MM..#####################################################.###...................................................................","MMM..###..#####################.....####################..###...................................................................","MMM..###..#####################....#####################..###...................................................................","MMM..###.....................###..####....................###...................................................................","MMM..###..................................................###...................................................................","MMM..###...................................................##...................................................................","MMMM..........................L....L............................................................................................","MMMM.......................................................##...................................................................","MMM..###...................................................##...................................................................","MMM..###...................................................##...................................................................","MMM..###.......#...###...######....##########################...................................................................","MMM..###########################...##########################...................................................................","MMM..###########################...##########################...................................................................","MMM..##########################....##########################...................................................................","MM...##########################....##########################...................................................................","MM..###########################....############################.................................................................","MM#############################....############################.................................................................","MM.############################....############################.................................................................","MM#############################################################................................................................."],"columns":[[52.88,14.166,1.25,"pillar",2.8],[52.834,10.198,1.23,"pillar",2.8],[51.236,85.307,1.55,"pillar",2.8],[51.289,89.459,1.38,"pillar",2.8],[51.216,83.301,1.48,"pillar",2.8],[51.256,87.504,1.44,"pillar",2.8],[51.005,14.162,1.27,"pillar",2.8],[50.946,10.212,1.28,"pillar",2.8],[49.196,89.478,1.49,"pillar",2.8],[49.129,83.311,1.48,"pillar",2.8],[47.622,89.491,1.38,"pillar",2.8],[47.533,83.319,1.36,"pillar",2.8],[46.091,89.519,1.45,"pillar",2.8],[45.999,83.337,1.42,"bud",2.6],[44.526,89.534,1.41,"pillar",2.8],[44.425,83.353,1.44,"pillar",2.8],[42.991,89.557,1.43,"pillar",2.8],[42.904,83.366,1.43,"pillar",2.8],[42.94,27.481,1.15,"pillar",2.8],[42.904,25.64,1.13,"pillar",2.8],[42.874,21.465,1.13,"pillar",2.8],[42.868,23.304,1.16,"pillar",2.8],[42.685,17.643,1.07,"bud",2.6],[42.655,16.115,1.07,"bud",2.6],[41.393,89.567,1.42,"pillar",2.8],[41.374,27.516,1.16,"pillar",2.8],[41.276,83.386,1.47,"pillar",2.8],[41.249,21.502,1.13,"pillar",2.8],[41.077,23.271,1.37,"tent",3.6],[41.07,25.605,1.37,"tent",3.6],[41.004,17.69,1.06,"bud",2.6],[40.955,16.16,1.05,"bud",2.6],[39.833,89.588,1.42,"bud",2.6],[39.807,27.557,1.11,"pillar",2.8],[39.702,83.409,1.43,"bud",2.6],[39.69,21.545,1.22,"bud",2.6],[39.326,16.177,1.07,"bud",2.6],[39.307,17.717,1.05,"bud",2.6],[39.114,23.365,1.38,"tent",3.6],[39.12,25.688,1.35,"tent",3.6],[38.119,87.903,2.81,"base",0.4],[38.173,27.621,1.05,"pillar",2.8],[38.104,21.585,1.17,"pillar",2.8],[37.669,17.816,1.09,"bud",2.6],[37.643,16.21,1.19,"bud",2.6],[37.194,25.742,1.37,"tent",3.6],[37.2,23.436,1.36,"tent",3.6],[36.592,27.681,1.16,"pillar",2.8],[36.517,21.637,1.14,"pillar",2.8],[35.272,99.895,2.5,"obelisk",6.302702702702702],[35.285,25.8,1.38,"tent",3.6],[35.274,23.461,1.38,"tent",3.6],[34.963,27.7,1.12,"pillar",2.8],[34.91,21.669,1.17,"pillar",2.8],[34.619,71.197,1.28,"pillar",2.8],[33.352,23.531,1.36,"tent",3.6],[33.314,25.843,1.36,"tent",3.6],[33.372,27.74,1.1,"pillar",2.8],[33.315,21.702,1.12,"pillar",2.8],[31.373,25.897,1.38,"tent",3.6],[31.363,23.543,1.35,"tent",3.6],[31.417,27.759,1.13,"pillar",2.8],[31.33,21.731,1.12,"pillar",2.8],[30.921,99.889,2.36,"obelisk",6.302702702702702],[30.994,71.205,1.32,"pillar",2.8],[29.862,27.77,1.13,"pillar",2.8],[29.782,21.735,1.13,"pillar",2.8],[29.446,25.874,1.36,"tent",3.6],[29.415,23.557,1.37,"tent",3.6],[28.486,16.357,1.07,"bud",2.6],[28.489,17.925,1.06,"bud",2.6],[28.443,14.698,1.05,"bud",2.6],[28.402,11.082,1.11,"bud",2.6],[28.392,12.786,1.03,"bud",2.6],[27.873,87.997,2.81,"obelisk",8.8],[28.239,27.786,1.12,"pillar",2.8],[28.168,21.721,1.08,"pillar",2.8],[27.473,25.866,1.39,"tent",3.6],[27.458,23.545,1.35,"tent",3.6],[27.458,73.229,1.09,"bud",2.6],[26.813,16.297,1.04,"bud",2.6],[26.826,17.9,1.07,"bud",2.6],[26.637,27.764,1.09,"pillar",2.8],[26.557,21.726,1.12,"pillar",2.8],[26.273,89.717,1.37,"pillar",2.8],[26.053,83.52,1.39,"pillar",2.8],[25.519,25.847,1.38,"tent",3.6],[25.488,23.5,1.35,"tent",3.6],[25.143,16.329,1.07,"bud",2.6],[25.16,17.932,1.08,"bud",2.6],[25.05,27.747,1.07,"pillar",2.8],[24.963,21.707,1.12,"pillar",2.8],[24.802,71.049,1.07,"bud",2.6],[24.812,72.629,1.08,"bud",2.6],[24.767,89.728,1.36,"bud",2.6],[24.533,83.543,1.38,"pillar",2.8],[23.568,23.493,1.38,"tent",3.6],[23.583,25.845,1.37,"tent",3.6],[23.486,16.32,1.06,"bud",2.6],[23.501,17.937,1.03,"bud",2.6],[23.47,27.764,1.13,"pillar",2.8],[23.388,21.728,1.19,"bud",2.6],[23.254,89.749,1.38,"pillar",2.8],[23.006,83.558,1.38,"pillar",2.8],[21.802,25.884,1.08,"bud",2.6],[21.84,27.753,1.08,"pillar",2.8],[21.788,21.728,1.11,"pillar",2.8],[21.784,23.572,1.11,"pillar",2.8],[21.651,89.764,1.3,"bud",2.6],[21.39,83.569,1.36,"bud",2.6],[20.139,89.764,1.36,"bud",2.6],[19.858,83.59,1.34,"pillar",2.8],[18.567,89.79,1.31,"bud",2.6],[18.291,83.635,1.33,"bud",2.6],[18.076,20.077,1.2,"pillar",2.8],[17.02,89.816,1.33,"bud",2.6],[16.751,83.645,1.21,"bud",2.6],[15.691,20.158,1.25,"pillar",2.8],[14.98,89.834,1.31,"bud",2.6],[14.843,87.886,1.44,"pillar",2.8],[14.725,85.625,1.47,"pillar",2.8],[14.653,83.615,1.29,"bud",2.6]]},"mut":{"rows":["~~~~~~~~~~~~~~~~~~~~~~..............~~~~~~~~~~","~~~~~~#############....................~~~~~~~","~~~~~#..................................~~~~~~","~~~~#....................................~~~~~","~~~~#....................................~~~~~","~~~~#.....##...##.....##................#~~~~~","~~~#......#########################.....#~~~~~","~~~#.......#..........L...........#.....#~~~~~","~~~.#.............................#.....#~~~~~","~~~~#.............................#.....#~~~~~","~~~~#.............................#......~~~~~","~~~~#......#..##########..........#.......~~~~","~~~~#......#...###############....#.......~~~~","~~~~#......#...#..................#.......~~~~","~~~~#......#.#.#.#..######........#.......~~~~","~~~~#......#.###.#.L#..###........#.......~~~~","~~~~#......#.#.#.#..#.....L.......#.......~~~~","~~~~#......#...#.####....###.#....#.......~~~~","~~~~#......#...#.#..#....#...#....#......#~~~~","~~~~#..........#.#..##.#.###.#....#......#~~~~","~~~~#..........#.#..##.#.#...#...........#~~~~","~~~~#..........#.#...#.#####.#...........#~~~~","~~~~#..........#.##..#######.#...........#~~~~","~~~~#..........#.....#.####.L#...........#~~~~","~~~~#......#...#.....#.##.#..#............~~~~","~~~~#......#..########.#.#####.#..........~~~~","~~~~#......#..##..........#..#.#..........~~~~","~~~~#......#..###...LL.L.L##.#.#...........~~~","~~~~#......#..##..........#..#.#...........~~~","~~~##......#...#.L..LL.L.L#.L#.#...........~~~","####.......#...#..........#..#.#...........~~~","...........#..########..####.#.#...........~~~","...........#..#............#...#...........~~~","...........#...L.....L..L....#.#...........~~~","...........#...L.............L##...........~~~",".....................L..L.....##...........~~~",".............................###..........~~~~",".....................L..L....###..........~~~~",".....................L..L....###...........~~~","....................L........###..........#~~~","..............#L.LL.LL..########..........#~~~","..............#................#..........#~~~","...........###########.#########..........#~~~","...........###########.#########...........###",".........#############.#########...........#..",".........#...........#........................",".........#....................................",".........#....................................",".........#...........L..L.....................",".........#....................................",".........#...........L..L.....................",".........#....................................",".........#....................................",".........#...........#..L.....................",".........#...........#........................","..........############..###########...........",".....................#..#.....................",".....................#..#.....................",".....................#.##.....................",".....................#..#.....................",".....................#..#.....................",".....................#.##.....................","....................#...#.....................","..............................................",".............................................."],"columns":[[28.097,29.412,1.93,0],[28.056,23.704,1.24,0],[27.174,21.899,1.3,0],[26.677,16.006,1.19,0],[25.283,27.498,1.92,0],[25.247,29.72,1.87,0],[24.174,48.582,1.84,0],[24.159,50.595,1.94,0],[24.156,33.499,1.94,0],[24.122,37.077,1.91,0],[24.118,38.865,1.9,0],[24.115,53.75,1.87,0],[23.888,27.456,1.93,0],[23.881,29.7,1.9,0],[22.988,7.776,1.05,0],[21.684,27.453,1.96,0],[21.681,29.756,1.95,0],[21.36,37.082,1.97,0],[21.353,38.869,1.95,0],[21.311,48.557,1.93,0],[21.301,50.562,1.96,0],[20.264,27.41,1.96,0],[20.264,29.728,1.98,0],[20.351,39.124,1.23,0],[19.078,15.871,1.25,0],[18.581,40.58,1.59,1],[17.412,29.448,1.95,0],[17.212,40.563,1.59,1],[15.752,33.46,1.66,1],[15.744,34.852,1.65,1],[15.729,40.542,1.64,1],[24.13,35.29,1.92,0],[24.13,40.6,1.92,0],[21.36,33.49,1.92,0],[21.36,35.29,1.92,0],[21.36,40.6,1.92,0],[29.73,33.6,1.2,1],[29.73,34.9,1.2,1],[29.73,36.3,1.2,1],[29.73,37.7,1.2,1],[29.73,39.1,1.2,1],[29.73,40.5,1.2,1],[20.03,40.55,1.6,1]],"axis_c":22.856}};
      const TS = window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {};
      const S = {
        lux: {title: 'Description de l’Égypte, Antiquités III, pl. 5: Louqsor, plan et coupe du palais (NYPL)', url: 'https://images.nypl.org/index.php?id=1268028&t=w'},
        kar: {title: 'Description de l’Égypte, Antiquités III, pl. 21: Karnak, plan du palais (NYPL)', url: 'https://images.nypl.org/index.php?id=1268044&t=w'},
        luxEgy: {title: 'エジプト観光・考古省「ルクソール神殿」', url: 'https://egymonuments.gov.eg/en/monuments/luxor-temple'},
        luxRome: {title: 'Luxor Temple (MusEd), The Roman occupation and fortress at Luxor Temple', url: 'https://luxortemple.mused.org/stories/130/the-roman-occupation-and-fortress-at-luxor-temple'},
        cols: {title: 'University of Memphis, Karnak Great Hypostyle Hall Project — The Great Columns', url: 'https://www.memphis.edu/hypostyle/tour_hall/great_columns.php'},
        paint: {title: 'エジプト観光考古省「カルナク大列柱室の修復」2022年8月号・15頁（第59・68柱）', url: 'https://www.mota.gov.eg/media/1gnnpogq/mota-newslatter-august-2022.pdf#page=15'},
        kiosk: {title: 'Digital Karnak, Taharqo Kiosk', url: 'https://digitalkarnak.ucsc.edu/taharqo-kiosk/'},
        sety2: {title: 'Digital Karnak, Sety II Shrine', url: 'https://digitalkarnak.ucsc.edu/?p=4234'},
        r3: {title: 'Digital Karnak, Ramesses III Temple', url: 'https://digitalkarnak.ucsc.edu/?p=4219'},
        t1: {title: 'Digital Karnak, Obelisks of Thutmose I (page “Obelisks of Festival Hall East Pair”)', url: 'https://digitalkarnak.ucsc.edu/?p=3858'},
        t1fall: {title: 'Pharaoh.se, Obelisks (Karnak, the obelisks of Thutmose I)', url: 'https://pharaoh.se/obelisks'},
        wadjet: {title: 'Digital Karnak, Wadjet Hall', url: 'https://digitalkarnak.ucsc.edu/?p=4295'},
        hat: {title: 'Digital Karnak, Obelisks of Wadjet Hall', url: 'https://digitalkarnak.ucsc.edu/?p=3882'},
        bark: {title: 'Digital Karnak, Central Bark Shrine', url: 'https://digitalkarnak.ucsc.edu/?p=3921'},
        akh: {title: 'Digital Karnak, Akhmenu', url: 'https://digitalkarnak.ucsc.edu/?p=703'},
        mk: {title: 'MIT Libraries Dome, Temple of Amun-Re; Festival Hall of Thutmose III', url: 'https://dome.mit.edu/handle/1721.3/117204'},
        lake: {title: 'Digital Karnak, Sacred Lake', url: 'https://digitalkarnak.ucsc.edu/sacred-lake/'},
        bg: {title: 'M. Benson and J. Gourlay, The Temple of Mut in Asher (London 1899), plan facing p. 36 (Internet Archive)', url: 'https://archive.org/details/templeofmutinash00bens/page/n66'},
        hmdb: {title: 'The Historical Marker Database, Nectanebo I (Luxor)', url: 'https://www.hmdb.org/m.asp?m=288460'},
        basins: {title: 'Presidency of the Arab Republic of Egypt, the opening of the Rams Road (25 November 2021)', url: 'https://www.presidency.eg/en/المشاريع-القومية/افتتاح-طريق-الكباش-25112021/'},
        nature: {title: 'Nature 163, 630 (1949), Avenue of Human-headed Sphinxes at Luxor', url: 'https://www.nature.com/articles/163630c0'},
        roman: {title: 'The Art Newspaper, Egypt’s ancient road of 1,000 sphinxes unveiled (25 November 2021)', url: 'https://www.theartnewspaper.com/2021/11/25/egypts-ancient-road-of-1000-sphinxes-unveiled-in-spectacular-ceremony'}
      };
      // the nearest free floor tile to (x, y): walkable, nothing standing on it, not in a passage one tile wide
      const spot = (z, x, y) => {
        const free = (a, b) => z.grid[b] && z.grid[b][a] === '.' && !(z.furniture || []).some(f => f.x === a && f.y === b) && !(z.npcs || []).some(n => n.x === a && n.y === b);
        const open = (a, b) => [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([p, q]) => z.grid[b + q] && '.LO'.includes(z.grid[b + q][a + p])).length >= 3;
        for (let r = 0; r < 12; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
          if (free(x + dx, y + dy) && open(x + dx, y + dy)) return [x + dx, y + dy];
        }
        return [x, y];
      };
      const at = (z, key, x, y, ...rest) => { const [a, b] = spot(z, x, y); return lore(z, key, a, b, ...rest); };
      const put = (from, to, id, x, y) => { const list = from.furniture || [], k = list.findIndex(f => f.id === id); if (k < 0) return null; const [f] = list.splice(k, 1); [f.x, f.y] = spot(to, x, y); to.furniture.push(f); return f; };
      const putNpc = (from, to, id, x, y) => { const k = from.npcs.findIndex(n => n.id === id); if (k < 0) return; const [n] = from.npcs.splice(k, 1); [n.x, n.y] = spot(to, x, y); to.npcs.push(n); const b = HISTORICAL_BOSSES.find(h => h.trainerId === id); if (b) { b.zoneId = to.id; b.preferred = [n.x, n.y]; } };

      // columns, pillars and obelisks at their places on the plan. A support is [x, y, diameter in m, kind, height in
      // tiles]; x and y are in tiles, continuous (tile i covers i..i+1; its centre is drawn at i).
      const supports = (e, z, h) => {
        const stone = h.St('#cfb68e'), pale = h.St('#dcc6a0'), shade = h.St('#b49a73'), granite = h.St('#b07a6a'), M = h.we.ashlar, TAU = Math.PI * 2;
        // a ring of faces between radius r0 at height y0 and radius r1 at height y1 (a frustum without lids)
        const band = (x, zz, r0, r1, y0, y1, col, n = 14) => {
          for (let k = 0; k < n; k++) {
            const a = k * TAU / n, b = (k + 1) * TAU / n, p = (t, r, yy) => [x + Math.cos(t) * r, yy, zz + Math.sin(t) * r];
            e.quad(p(a, r0, y0), p(b, r0, y0), p(b, r1, y1), p(a, r1, y1), col, M, [x, (y0 + y1) / 2, zz]);
          }
        };
        const profile = (x, zz, base, rings, col) => { for (let i = 1; i < rings.length; i++) band(x, zz, rings[i - 1][1], rings[i][1], base + rings[i - 1][0], base + rings[i][0], col); };
        // four faces of a tapering square shaft, from half-width w0 at y0 to w1 at y1
        const taper = (x, zz, w0, w1, y0, y1, col) => {
          const c = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
          for (let i = 0; i < 4; i++) {
            const [a, b] = [c[i], c[(i + 1) % 4]];
            e.quad([x + a[0] * w0, y0, zz + a[1] * w0], [x + b[0] * w0, y0, zz + b[1] * w0], [x + b[0] * w1, y1, zz + b[1] * w1], [x + a[0] * w1, y1, zz + a[1] * w1], col, M, [x, (y0 + y1) / 2, zz]);
          }
        };
        const axis = z.supportAxis || null;
        for (const [cx, cy, d, kind, H, dir] of z.trueColumns || []) {
          const x = cx - .5, zz = cy - .5, r = d / 1.85 / 2;
          if (kind === 'sphinx') {
            // a lion lying on its pedestal, its human head (in the royal headcloth) toward the road
            e.box(x, 0, zz, 1.75, .32, .82, shade, M);
            e.box(x - dir * .12, .32, zz, 1.28, .4, .56, stone, M);
            e.box(x + dir * .55, .32, zz, .5, .66, .56, stone, M);
            e.box(x + dir * .6, .98, zz, .36, .34, .44, pale, M);
            e.box(x + dir * .5, .9, zz, .22, .3, .6, pale, M);
            continue;
          }
          if (kind === 'basin') {
            // a round flower bed between two sphinxes
            e.prism(h.xi(x, zz, .42, 12), 0, .24, shade, M);
            e.prism(h.xi(x, zz, .34, 12), .24, .3, h.St('#5f7d3f'), M);
            continue;
          }
          if (kind === 'obelisk' || kind === 'base') {
            const w = d / 1.85 / 2;
            e.box(x, 0, zz, w * 2 + .5, .4, w * 2 + .5, shade, M);
            if (kind === 'base') { e.box(x, .4, zz, w * 2, .35, w * 2, granite, h.we.granite || M); continue; }
            const top = .4 + H * .9;
            taper(x, zz, w, w * .66, .4, top, granite);
            taper(x, zz, w * .66, .01, top, .4 + H, granite);
            continue;
          }
          if (kind === 'pillar' || kind === 'osiride') {
            e.box(x, 0, zz, r * 2, H, r * 2, stone, M);
            e.box(x, H, zz, r * 2 + .12, .14, r * 2 + .12, pale, M);
            if (kind === 'osiride' && axis) {
              // the king as Osiris against the face of the pillar that looks to the middle of the court
              const s = Math.sign(axis[1] - zz) || 1, fz = zz + s * (r + .17), bh = H * .78;
              e.box(x, .1, fz, r * 1.3, bh - .1, .3, pale, M);
              e.box(x, bh, fz, r * .7, .34, .26, pale, M);
              e.box(x, 0, fz, r * 1.5, .1, .4, shade, M);
            }
            continue;
          }
          // round columns: a base, the shaft, the capital and the abacus
          const capH = Math.min(H * .2, r * 1.5), spring = H - capH - .1;
          e.prism(h.xi(x, zz, r * 1.22, 14), 0, .14, shade, M);
          if (kind === 'tent') {
            // the tent-pole columns of Thutmose III: the shaft widens upward, the capital is a bell turned upside down
            band(x, zz, r * .82, r, .14, spring, stone);
            profile(x, zz, spring, [[0, r * 1.3], [capH * .35, r * 1.2], [capH * .8, r * .95], [capH, r * .9]], pale);
          } else if (kind === 'open') {
            e.prism(h.xi(x, zz, r, 14), .14, spring, stone, M);
            profile(x, zz, spring, [[0, r * .98], [capH * .2, r * 1.02], [capH * .5, r * 1.3], [capH * .8, r * 1.62], [capH, r * 1.72]], pale);
          } else {
            e.prism(h.xi(x, zz, r, 14), .14, spring, stone, M);
            profile(x, zz, spring, [[0, r * .98], [capH * .3, r * 1.12], [capH * .65, r * 1.08], [capH * .9, r * .82], [capH, r * .74]], pale);
          }
          const ab = kind === 'open' ? r * 1.2 : r * 1.5;
          e.box(x, spring + capH, zz, ab, .1, ab, shade, M);
        }
        // the low screen walls between the columns of the kiosk of Taharqa
        for (const [x0, y0, x1, y1] of z.screenWalls || []) e.box((x0 + x1) / 2 - .5, 0, (y0 + y1) / 2 - .5, Math.max(.3, Math.abs(x1 - x0)), 1.2, Math.max(.3, Math.abs(y1 - y0)), stone, M);
      };

      // ------------------------------------------------ Luxor: the whole temple, from the pylon of Rameses II to the rooms of Amenhotep III
      const lux = INTERIOR_ZONES.luxor_colonnade, luxOut = OVERWORLD_ZONES.luxor_temple;
      if (lux && luxOut) {
        const scope = '壁と柱の位置は、『エジプト誌』古代篇第3巻図版5の平面図（フランスの調査団、1798〜1801年）を1マス1.85 mで写したもので、1マスより細い壁は1マスにしています。図版に描かれていない部分（当時埋もれていた部分）は描いていません。高さは見やすさのために実際の約0.55倍にし、記録のない高さは推定です。壁の浮彫は記録の図版をまだ使っていないため無地にしています。神官・会話・試問は学習用の創作です。';
        Object.assign(lux, {grid: DATA.luxor.rows.slice(), trueScale: true, trueColumns: DATA.luxor.columns, title: 'ルクソール神殿 — 神殿の内部', shortTitle: 'ルクソール神殿 — 神殿の内部', sub: '平面図から起こした実寸の神殿',
          hint: '塔門の門から奥の部屋まで歩けます。ラメセス2世の中庭、アメンヘテプ3世の列柱廊と中庭、列柱室、奥の部屋の順に並びます。画面の上は南です。塔門の門から外へ戻れます。',
          siteScope: scope, historyNote: scope, columnH: 3.3, wallH: 3.6, camPitch: .9, camDist: 13.5, exitLook: {v: 'door'}, mergeWalls: true});
        TS.luxor_colonnade = supports;
        for (const d of luxOut.districtDoors || []) if (d.target === lux.id) d.spawn = {x: 19, y: 137};   // in the gate of the pylon
        put(lux, lux, 'luxor_colonnade_opet', 22, 86); put(lux, lux, 'luxor_colonnade_sphinx', 24, 129); put(lux, lux, 'luxor_colonnade_later', 27, 28);
        put(lux, lux, 'luxor_colonnade_obj_1_9', 22, 75); put(lux, lux, 'luxor_colonnade_obj_14_9', 32, 75);
        putNpc(lux, lux, 'npc_site_luxor_scribe', 28, 46);
        at(lux, 'trueplan', 15, 133, 'stoneblock', '実寸の平面', 'この神殿の中は、『エジプト誌』古代篇第3巻図版5の平面図から、1マス1.85 mで写し取っている。アメンヘテプ3世の神殿の軸がまっすぐになるように図を回したので、ラメセス2世の中庭と塔門は、実際と同じく少し斜めに見える。図版はフランスの調査団（1798〜1801年）の時の姿で、当時埋もれていた部分は描かれていない。', S.lux, '前14〜前13世紀の建物・1799年ごろの図');
        at(lux, 'r2court', 20, 116, 'columnbase', 'ラメセス2世の中庭', '塔門をくぐると、ラメセス2世の中庭に出る。図版では、四方を二列の柱が囲む。中庭と塔門は、奥のアメンヘテプ3世の神殿とは別の軸に立ち、北の端が東へ振れている。', S.lux, '前13世紀');
        at(lux, 'suncourt', 24, 56, 'columnbase', 'アメンヘテプ3世の中庭', '列柱廊の奥は、アメンヘテプ3世の中庭。図版では東西の両側に二列ずつ柱が並び、列柱廊の側は厚い壁として描かれ、中央に門がある。', S.lux, '前14世紀');
        at(lux, 'hypostyle', 26, 33, 'columnbase', '列柱室', '中庭の奥の列柱室には、図版では8本ずつ4列、32本の柱が立つ。その奥に、小さな部屋が並ぶ神殿の奥の部分が続く。', S.lux, '前14世紀');
        at(lux, 'cult', 27, 29, 'relief', 'のちの皇帝崇拝の間', '列柱室の奥のこの部屋は、ディオクレティアヌスが296/297年の反乱を鎮めたのち、ここに駐屯したローマ軍によって皇帝崇拝の間に改められた。8本の柱が取り払われ、奥の大きな戸口はふさがれて丸天井の壁龕になった。アッダーの時代より後のことで、図版はその後の姿を描くため柱がない。この地図では、奥へ通じる戸口だけを3世紀の姿に戻してある。柱の位置は分からないので立てていない。', S.luxRome, '3世紀末〜4世紀（アッダーの時代より後）');
      }

      // ------------------------------------------------ Karnak: the first court and the hypostyle hall; the temple beyond the third pylon
      const kA = INTERIOR_ZONES.karnak_hypostyle, karOut = OVERWORLD_ZONES.karnak_amun;
      if (kA && karOut) {
        const scope = '壁と柱の位置は、『エジプト誌』古代篇第3巻図版21の平面図（フランスの調査団、1798〜1801年）を1マス1.85 mで写したもので、1マスより細い壁は1マスにしています。タハルカのキオスクの柱の数と間隔は Digital Karnak に従いました。図版に描かれていない部分は描いていません。高さは見やすさのために実際の約0.55倍にし、記録のない高さは推定です。壁の浮彫は記録の図版をまだ使っていないため無地にしています。神官・会話・試問は学習用の創作です。';
        Object.assign(kA, {grid: DATA.karnakA.rows.slice(), trueScale: true, trueColumns: DATA.karnakA.columns, title: 'カルナク — 第一中庭と大列柱室', shortTitle: 'カルナク — 第一中庭と大列柱室', sub: '平面図から起こした実寸の神殿',
          hint: '第一塔門の門から入ると第一中庭。南にラメセス3世の神殿、北西の隅にセティ2世の祠、中央にタハルカのキオスクがあります。第二塔門の奥が大列柱室。第三塔門の通路の奥の扉から、さらに奥へ進めます。画面の上は東です。第一塔門の門から外へ戻れます。',
          siteScope: scope, historyNote: scope, columnH: 4.4, wallH: 4.6, camPitch: .9, camDist: 14, exitLook: {v: 'door'}, districtDoors: [], mergeWalls: true,
          supportAxis: [0, 59.5], screenWalls: DATA.karnakA.screens});
        TS.karnak_hypostyle = supports;
        for (const d of karOut.districtDoors || []) if (d.target === kA.id) d.spawn = {x: 33, y: 93};   // in the gate of the first pylon
        const kB = {id: 'karnak_inner', parentZone: kA.id, parentCity: kA.parentCity, cityNodeId: kA.cityNodeId, indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          title: 'カルナク — 第三塔門の奥', shortTitle: 'カルナク — 第三塔門の奥', sub: '平面図から起こした実寸の神殿', badgeType: kA.badgeType, theme: kA.theme, grid: DATA.karnakB.rows.slice(), trueColumns: DATA.karnakB.columns,
          landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.2, wallH: 3.4, camPitch: .9, camDist: 14, exitLook: {}, districtDoors: [], mergeWalls: true,
          hint: '第三塔門の奥。オベリスクの立つ中庭、塔門のあいだの広間、花崗岩の舟の祠、中王国時代の中庭の跡と続き、いちばん奥がトトメス3世の祝祭殿です。南（画面の右）に聖池があります。第三塔門の通路の扉から大列柱室へ戻れます。画面の上は東です。',
          siteScope: scope, historyNote: scope, loreKind: kA.loreKind, siteArtwork: null};
        INTERIOR_ZONES[kB.id] = kB; report.zones.push(kB.id);
        TS.karnak_inner = supports;
        for (const x of [32, 33, 34]) kA.districtDoors.push({x, y: 0, target: kB.id, title: '第三塔門の奥へ', label: '扉を抜けて奥へ進む', spawn: {x: 33, y: 101}});
        for (const x of [31, 32, 33, 34]) kB.districtDoors.push({x, y: 111, target: kA.id, title: '大列柱室へ戻る', label: '扉を抜けて大列柱室へ戻る', spawn: {x: 33, y: 10}});
        // what stood in the room of the earlier map goes to its place in the hall
        const paint = put(kA, kA, 'karnak_hypostyle_capPaint', 24, 30);
        if (paint && paint.lore) paint.lore.description = '柱にはもと彩色があった。第59・68柱の修復記録には、赤い日輪や黄地の王名枠が見える。この地図では、色の残り方が柱ごとに分からないため、柱を石の色のままにしてある。';
        put(kA, kA, 'karnak_hypostyle_clerestory', 32, 27); put(kA, kA, 'karnak_hypostyle_sety', 12, 12);
        put(kA, kA, 'karnak_hypostyle_obj_1_9', 29, 35); put(kA, kA, 'karnak_hypostyle_obj_14_9', 36, 35);
        putNpc(kA, kA, 'npc_site_karnak_priest', 32, 17);
        at(kA, 'trueplan', 36, 86, 'stoneblock', '実寸の平面', 'カルナクの第一塔門から第三塔門までを、『エジプト誌』古代篇第3巻図版21の平面図から1マス1.85 mで写し取っている。図版はフランスの調査団（1798〜1801年）の時の姿。第三塔門の奥は、塔門の通路の先の扉から別の地図に続く。', S.kar, '前13〜前4世紀の建物・1799年ごろの図');
        at(kA, 'columns', 31, 22, 'columnbase', '134本の柱', '大列柱室の中央の通路の両側に立つ12本は、高さ20 mを超え、開いたパピルスの柱頭をもつ。その両側の122本は、つぼみの形の柱頭の低い柱。この地図の柱は、図版に描かれた位置に立てた。', S.cols, '前13世紀');
        at(kA, 'kiosk', 33, 70, 'columnbase', 'タハルカのキオスク', 'Digital Karnak によれば、柱は10本（5本ずつ2列）、直径2.99 m、高さ21 m。建物は幅20.5 m、奥行き29 mで、柱のあいだは低い仕切り壁でつながれていた。『エジプト誌』の図は1列に6本を描くが、この地図では列の位置だけを図からとり、柱の数と間隔は Digital Karnak に従った。', S.kiosk, '前7世紀');
        at(kA, 'sety2', 14, 80, 'stoneblock', 'セティ2世の舟の祠', '三つの部屋に、ムト（西）・アメン（中央）・コンス（東）の聖舟を、祭りの行列のあいだ休ませた。入口は南の面にある。のちにシェションク1世の中庭ができて、神域の中に取り込まれた。', S.sety2, '前12世紀');
        at(kA, 'r3', 60, 59, 'columnbase', 'ラメセス3世の舟の神殿', '第一中庭の南に、小さな塔門を中庭へ向けて立つ。幅27.5 m、奥行き60.5 m。前庭の柱16本には王の像が立ち、前室と列柱室を経て奥の部屋へ続く。のちのシェションク1世の中庭に囲まれた。', S.r3, '前12世紀');
        // beyond the third pylon
        at(kB, 'trueplan', 33, 99, 'stoneblock', '第三塔門の奥', '第三塔門の奥から東の端までを、同じ図版21から写した。塔門と中庭が続き、花崗岩の舟の祠、中王国時代の中庭の跡、いちばん奥にトトメス3世の祝祭殿がある。', S.kar, '前20〜前4世紀の建物・1799年ごろの図');
        at(kB, 't1', 37, 98, 'stoneblock', 'トトメス1世のオベリスク', 'トトメス1世は、当時の神殿の西の正門の前に一対のオベリスクを建てた。ピラミディオンは琥珀金（エレクトラム）で覆われていた。いまは南の1本だけが立つ。', S.t1, '前16世紀');
        at(kB, 't1fall', 28, 98, 'stoneblock', '倒れた北のオベリスク', 'トトメス1世の北のオベリスクは18世紀に倒れた。1730年代にカルナクを訪れたポコックは、2本とも立っているのを見ている。そのためこの地図では、3世紀の姿として2本とも立てている。', S.t1fall, '前16世紀・18世紀に倒壊');
        at(kB, 'wadjet', 22, 86, 'columnbase', 'ワジェトの間', 'トトメス1世が第四塔門と第五塔門のあいだに造った広間で、幅75 m、奥行き14 m。トトメス1世の大きな砂岩の像が並ぶ。ハトシェプストは石の柱を金箔を張った木のパピルス柱に替え、トトメス3世がふたたび石の柱と屋根にした。ラメセス朝の碑文によれば、王の戴冠と王位更新祭に使われた。', S.wadjet, '前16〜前15世紀');
        at(kB, 'hat', 30, 86, 'stoneblock', 'ハトシェプストのオベリスク', '北の1本は高さ30 mで、いまも立つ。南の1本は倒れ、上の部分が聖池のほとりに置かれている。倒れた時期をこの地図では確かめられなかったので、南は台座だけを置いた。トトメス3世はのちに広間に門を造り、オベリスクの下の部分を石の壁で囲んだ。', S.hat, '前15世紀');
        at(kB, 'bark', 33, 69, 'stoneblock', '花崗岩の舟の祠', 'ハトシェプストの時代から、アメンの聖舟の祠は神殿の中心のこの場所にあった。いま残る二室の祠はフィリッポス・アリダイオス（前323〜前316年）が建てたもので、幅6.34 m、奥行き17.83 m。王は碑文で、トトメス3世の祠を忠実に写したと述べている。', S.bark, '前4世紀');
        at(kB, 'mk', 33, 45, 'stoneblock', '中王国時代の中庭の跡', '舟の祠と祝祭殿のあいだの空地には、もとの中王国時代の祠や神殿があったと考えられている。図版でもほとんど何も描かれていない。', S.mk, '前20世紀ごろ');
        at(kB, 'akh', 32, 19, 'columnbase', 'トトメス3世の祝祭殿', '幅77.5 m、奥行き40 mの建物。中央の広間の屋根は、持ち運びのできる天幕の柱をかたどった2列の柱が支えた。入口の北の小部屋には61人の王の祖先を描いた「祖先の間」、奥には4本のパピルス柱の「植物の間」がある。', S.akh, '前15世紀');
      }

      // ------------------------------------------------ the sacred lake, the temple of Mut and the avenue of sphinxes
      const kIn = INTERIOR_ZONES.karnak_inner, kOut2 = OVERWORLD_ZONES.karnak_amun, lOut2 = OVERWORLD_ZONES.luxor_temple;
      if (kIn) at(kIn, 'lake', 76, 30, 'stoneblock', 'カルナクの聖池', 'トトメス3世が掘らせた聖池で、長さ128 m、幅83 m。祭りには聖舟の船団が浮かび、ふだんはアメンの鵞鳥が泳いだ。北にはタハルカの建物と水位計、西にトトの小さな礼拝堂、東には第22王朝からプトレマイオス朝までの役所の建物、南には倉庫と鳥小屋があった。池の位置はカルナクの全体図（『エジプト誌』古代篇第3巻図版16）から読んだ。', S.lake, '前15世紀');
      // a gate on the edge of a 16 x 11 site map: an edge tile (rock or ground) whose inner neighbour is walkable, nearest
      // the middle of that edge and away from the exits already there; it becomes a path tile
      const edgeDoor = (z, side, target, title, label, spawn) => {
        const H = z.grid.length, W = z.grid[0].length, walk = c => '.:,_'.includes(c);
        const cand = side === 'right' ? [...Array(H).keys()].map(y => [W - 1, y, W - 2, y]) : [...Array(W).keys()].map(x => [x, H - 1, x, H - 2]);
        const mid = side === 'right' ? (H - 1) / 2 + 1 : W - 4;
        cand.sort((p, q) => Math.abs((side === 'right' ? p[1] : p[0]) - mid) - Math.abs((side === 'right' ? q[1] : q[0]) - mid));
        const p = cand.find(([x, y, ix, iy]) => walk(z.grid[iy][ix]) && !'v^<>'.includes(z.grid[y][x]) && !(z.districtDoors || []).some(d => d.x === x && d.y === y) && !(z.furniture || []).some(f => (f.x === x && f.y === y) || (f.x === ix && f.y === iy)) && !(z.npcs || []).some(n => n.x === ix && n.y === iy));
        if (!p) return null;
        const [x, y] = p; z.grid[y] = z.grid[y].slice(0, x) + ':' + z.grid[y].slice(x + 1);
        z.districtDoors = z.districtDoors || []; z.districtDoors.push({x, y, target, title, label, spawn, edgeSide: side, edgeGate: true}); return p;
      };
      if (kOut2 && lOut2) {
        const mscope = '壁と柱の位置は、ベンソンとグーレイ『アシェルのムト神殿』（1899年）の平面図を1マス1.85 mで写したもので、1マスより細い壁は1マスにしています。当時まだ掘られていなかった壁は描かれていません。柱の形と高さは推定です。神官・会話・試問は学習用の創作です。';
        const rows = DATA.mut.rows.slice(), last = rows.length - 1;
        rows[last] = [...rows[last]].map((c, x) => (x >= 21 && x <= 24) || (x >= 38 && x <= 41) ? '#' : c).join('');
        const mut = {id: 'mut_temple', parentZone: kOut2.id, parentCity: kOut2.parentCity, cityNodeId: kOut2.cityNodeId, indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true, mergeWalls: true, mapUp: 180,
          title: 'ムトの神域 — ムト神殿', shortTitle: 'ムトの神域 — ムト神殿', sub: '平面図から起こした実寸の神殿', badgeType: 'ムトの神域', theme: kOut2.theme || 'egypt_delta', grid: rows,
          trueColumns: DATA.mut.columns.map(([x, y, d, sq]) => [x, y, d, sq ? 'pillar' : 'bud', sq ? 1.6 : 2.6]),
          landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 2.6, wallH: 3.0, camPitch: .9, camDist: 13, exitLook: {v: 'door'}, districtDoors: [],
          hint: '第一塔門から前庭に入り、第二塔門の奥に柱の中庭と列柱室、その奥に聖所が並びます。神殿の裏を三方から聖池イシェルが囲みます。下の門からカルナクへ戻れます。右下の扉から、ルクソールへのスフィンクス参道に出られます。画面の上は南です。',
          siteScope: mscope, historyNote: mscope, loreKind: '神殿の記録', siteArtwork: null};
        INTERIOR_ZONES[mut.id] = mut; report.zones.push(mut.id); TS[mut.id] = supports;
        const kd = edgeDoor(kOut2, 'right', mut.id, 'ムトの神域', 'ムトの神域へ南へ進む', {x: 22, y: 63});
        // the gate of the first pylon leads back to the door in the precinct wall of Karnak, whichever way the player came in
        if (kd) for (const x of [21, 22, 23, 24]) mut.districtDoors.push({x, y: last, target: kOut2.id, title: 'カルナク', label: 'カルナクへ戻る', spawn: {x: kd[0] - 1, y: kd[1]}});
        at(mut, 'mut', 25, 58, 'stoneblock', 'アシェルのムト神殿', 'アメンの妻ムトの神殿。神殿の裏を、三日月形の聖池イシェルが三方から囲む。この地図は、ベンソンとグーレイが発掘して1899年に公刊した平面図から起こした。前庭、柱の中庭、列柱室、聖所の順に並ぶ。', S.bg, '新王国時代〜プトレマイオス朝');
        at(mut, 'sekhmet', 20, 3, 'stoneblock', 'セクメト像の回廊', 'ベンソンとグーレイの平面図は、神殿の脇の外側の通路を「セクメト像の回廊」と記す。ここから、ライオンの頭をもつ女神セクメトの花崗岩の座像が数多く見つかった。', S.bg, '新王国時代の像');
        at(mut, 'isheru', 2, 32, 'stoneblock', '聖池イシェル', '神殿の裏を三方から囲む三日月形の池。平面図では、神殿の奥の祠から階段が池へ下りている。', S.bg, '新王国時代');
        at(mut, 'ptolemaic', 22, 1, 'relief', '奥の祠', '聖所の奥、池へ下りる階段の手前に、プトレマイオス朝の三つの小部屋の祠がある。平面図には、タハルカの部屋や、第二塔門に接するプトレマイオス7世の部屋も記されている。', S.bg, 'プトレマイオス朝');
        // the avenue: three maps of 400 rows (740 m each), 2220 m in all; sphinxes on both sides every three tiles
        const AV = 400, ascope = '参道の長さ（ムトの神域からルクソールまで2220 m）とスフィンクスの数（807体）はルクソールの案内板の数字に従い、3枚の地図に1マス1.85 mで続けて並べました。道筋の曲がりは省いてまっすぐにし、道幅と像の間隔（約5.5 m）は推定です。';
        const names = ['ムトの神域側', '中ほど', 'ルクソール側'], av = [];
        for (let k = 0; k < 3; k++) {
          const g = []; for (let y = 0; y < AV; y++) g.push('M.LL......LL.M');
          g[0] = g[AV - 1] = 'M.LL######LL.M';
          const cols = [];
          for (let y = 1; y < AV - 1; y++) {
            if (y % 3 === 1) cols.push([3, y + .5, 1, 'sphinx', 1, 1], [11, y + .5, 1, 'sphinx', 1, -1]);
            if (y % 3 === 0) cols.push([3, y + .5, .8, 'basin', .3], [11, y + .5, .8, 'basin', .3]);
          }
          const z = {id: 'thebes_dromos_' + (k + 1), parentZone: mut.id, parentCity: kOut2.parentCity, cityNodeId: kOut2.cityNodeId, indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true, mapUp: null,
            title: 'スフィンクス参道（' + names[k] + '）', shortTitle: 'スフィンクス参道（' + names[k] + '）', sub: 'カルナクとルクソールを結ぶ祭りの道', badgeType: 'スフィンクス参道', theme: kOut2.theme || 'egypt_delta', grid: g, trueColumns: cols,
            landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 1, wallH: .6, camPitch: .9, camDist: 12, exitLook: {}, districtDoors: [],
            hint: '上の端はムトの神域の側、下の端はルクソール神殿の側です。端の扉で次の区間へ進めます。', siteScope: ascope, historyNote: ascope, loreKind: '神殿の記録', siteArtwork: null};
          INTERIOR_ZONES[z.id] = z; report.zones.push(z.id); TS[z.id] = supports; av.push(z);
        }
        const link = (z, y, target, title, label, spawn) => { for (const x of [4, 5, 6, 7, 8, 9]) z.districtDoors.push({x, y, target, title, label, spawn}); };
        link(av[0], 0, mut.id, 'ムトの神域', 'ムトの神域へ戻る', {x: 39, y: 63});
        for (const x of [38, 39, 40, 41]) mut.districtDoors.push({x, y: last, target: av[0].id, title: 'スフィンクス参道', label: 'ルクソールへの参道に出る', spawn: {x: 6, y: 1}});
        for (let k = 0; k < 2; k++) {
          link(av[k], AV - 1, av[k + 1].id, 'スフィンクス参道', '参道を南へ進む', {x: 6, y: 1});
          link(av[k + 1], 0, av[k].id, 'スフィンクス参道', '参道を北へ戻る', {x: 6, y: AV - 2});
        }
        const ld = edgeDoor(lOut2, 'down', av[2].id, 'スフィンクス参道', 'カルナクへの参道を北へ進む', {x: 6, y: AV - 2});
        link(av[2], AV - 1, lOut2.id, 'ルクソール神殿', 'ルクソール神殿の前に出る', ld ? {x: ld[0], y: ld[1] - 1} : {x: 7, y: 9});
        at(av[0], 'avenue', 6, 12, 'stoneblock', 'スフィンクス参道', 'ネクタネボ1世は、ムトの神殿からルクソール神殿までの長さ2220 mの参道を造り直し、807体の人頭のスフィンクスを並べた。ライオンの体に王の顔をもつ砂岩の像である。', S.hmdb, '前4世紀');
        at(av[0], 'basins', 6, 40, 'stoneblock', 'スフィンクスのあいだの花壇', '参道の両側には、スフィンクスのあいだに丸い花壇が置かれ、細い水路で水が引かれていた。', S.basins, '前4世紀');
        at(av[1], 'opet', 6, 200, 'stoneblock', '祭りの道', 'カルナクのコンス神殿から南へ延びるアメンヘテプ3世の羊頭スフィンクスの参道が、この道の北の端とされる。1949年にルクソール神殿の前でネクタネボの人頭スフィンクスの列が見つかり、その碑文は王がアメンのためにこの道を造ったと述べる。アメンは年に一度のオペト祭にルクソールを訪れた。', S.nature, '前14世紀〜前4世紀');
        at(av[2], 'roman', 6, 300, 'stoneblock', 'ローマ時代の跡', '参道の発掘では、ローマ時代の壁も見つかっている。', S.roman, 'ローマ時代');
      }
    }
    /*mh-thebes-true-scale-end*/
    /*mh-wall-plates*/
    {
      // The recorded scenes of the walls (2026-12-10), made by tools/plates/dendera_mariette.py and plates.py: the
      // tableaux and inscriptions of Dendera that Mariette drew (Dendérah, Planches I, 1870). Each is a record on the floor in
      // front of its wall, at the place his table of plates gives; examining it shows the drawing (temple-photos.js).
      // The walls are drawn cut low in this view, so the drawings are not laid on them. Walls he did not draw have none.
      const P = [{"zone":"dendera_hall","key":"A_door_n","x":12,"y":41,"title":"入口の上の場面（北側）","desc":"入口の内側、扉の上の北側の場面。ひざまずいた王が、壺や祠の並ぶ供物台の前で捧げ物を差し出している。マリエット『デンデラ』図版第1巻（1870年）第8図の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0017","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 8","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"A_door_s","x":10,"y":41,"title":"入口の上の場面（南側）","desc":"入口の内側、扉の上の南側の場面。北側と向かい合わせに、ひざまずいた王が供物台の前で捧げ物を差し出している。マリエット『デンデラ』図版第1巻（1870年）第8図の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0017","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 8","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"A_screen_r1","x":15,"y":41,"title":"右の一つ目の障壁の場面","desc":"入口から右へ数えて一つ目の障壁（柱と柱のあいだの壁）の内側の面。王の前に神々の旗竿（標章）が並び、まわりを長い銘文が埋めている。マリエット『デンデラ』図版第1巻（1870年）第9図の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0018","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 9","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"A_screen_r2","x":17,"y":41,"title":"右の二つ目の障壁の場面","desc":"右の二つ目の障壁の内側の面。王の左右に立つ二柱の鳥の頭の神が、王の頭上から水を注いで清めている。マリエット『デンデラ』図版第1巻（1870年）第10図の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0019","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 10","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"A_screen_r3","x":19,"y":41,"title":"右の三つ目の障壁の場面","desc":"右の三つ目の障壁の内側の面。高い冠をかぶった二柱の神が、中央の王に向かって手を差し伸べている。マリエット『デンデラ』図版第1巻（1870年）第11図の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0020","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 11","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"A_north_return","x":20,"y":39,"title":"北の壁の端の場面","desc":"右の三つ目の障壁から北の壁へ折れたところの場面。神々が王の手を取り、ハトホル女神のもとへ導いている。マリエット『デンデラ』図版第1巻（1870年）第12図の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0021","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 12","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"A_screen_l1","x":8,"y":41,"title":"左の一つ目の障壁の場面","desc":"入口から左へ数えて一つ目の障壁の内側の面。右の一つ目の障壁と同じく、王のそばに神々の旗竿（標章）が並ぶ。マリエット『デンデラ』図版第1巻（1870年）第13図の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0022","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 13","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"B_entr_r","x":13,"y":29,"title":"出現の間・入口の右の壁","desc":"入って右、入口の壁の内側の場面（第20図、その第三段が第23図）と、入口の右の側柱の内側の銘文（第25・26図）。マリエットは第25〜28図の銘文を、もとの向きとは逆に刷ったと断っている。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0029","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 20, 23, 25, 26","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"B_right","x":14,"y":27,"title":"出現の間・右の壁","desc":"右の入口の壁から右の壁へ折れたところの場面と、その次の場面（第21図 a・b）。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0030","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 21","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"B_entr_l","x":9,"y":29,"title":"出現の間・入口の左の壁","desc":"入って左の最初の場面（第22図）と、入口の左の側柱の内側の銘文（第27・28図）。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0031","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 22, 27, 28","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"B_col","x":8,"y":24,"title":"出現の間・左の三本目の柱","desc":"入って左の三本目の柱の、柱身の主な段に刻まれた場面（第24図）。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0033","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 24","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"B_base","x":12,"y":23,"title":"出現の間・帯と腰の銘文","desc":"腰の部分の右（マリエットの北）と左（南）の銘文、入口の厚みの銘文とその上の断片（第19図）。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0028","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 19","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"C_entr_r","x":13,"y":21,"title":"供物の間・入口の右の壁","desc":"入って右の最初の場面の第四段（第30図 a）と第三段（b）。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0039","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 30","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"C_back_r","x":12,"y":19,"title":"供物の間・奥の壁の右","desc":"奥の壁、扉の右の第二段の場面（第31図）。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0040","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 31","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"C_back_l","x":10,"y":19,"title":"供物の間・奥の壁の左","desc":"奥の壁、扉の左の第二段の場面（第32図）。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0041","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 32","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"C_lintel","x":10,"y":21,"title":"供物の間・入口の上","desc":"入口の扉のまぐさの内側の面の場面（第34図）。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0043","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 34","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"C_base","x":14,"y":21,"title":"供物の間・帯と腰の銘文","desc":"右の帯の銘文と腰の左右の銘文（第29図）、腰に並ぶナイルの神々の右側（第35図）と左側（第36図）。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0038","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 29, 35, 36","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"D_back","x":12,"y":15,"title":"九柱神の間・奥の壁","desc":"奥の壁、すなわち聖所の外壁の腰の飾りの左（第38図 a）と右（b）。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0047","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 38","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"D_inscr","x":13,"y":16,"title":"九柱神の間・銘文と聖所の扉の上","desc":"腰の右と左の銘文（第37図 a・b）、聖所の扉の上の軒と天井のあいだの場面（c）、天井の禿鷲の左右の銘文（d・e）。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0046","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 37","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"E_back","x":11,"y":8,"title":"聖所・奥の壁","desc":"入口と向き合う奥の壁を占める場面（第40図）。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0049","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 40","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"E_right","x":12,"y":12,"title":"聖所・右の壁","desc":"入って右の一つ目と二つ目（第41図 a・b）、三つ目（第42図 a）、四つ目（第44図）の場面。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0050","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 41, 42, 44","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"E_left","x":10,"y":11,"title":"聖所・左の壁","desc":"入って左の一つ目（第42図 b）、二つ目と三つ目（第43図 a・b）、四つ目（第45図）の場面。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0051","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 42, 43, 45","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"dendera_hall","key":"E_base","x":10,"y":13,"title":"聖所・帯と腰の銘文","desc":"帯の右と左の銘文、腰の右と左の銘文（第39図）と、腰に並ぶナイルの神々の右側と左側（第46図）。マリエット『デンデラ』図版第1巻（1870年）の線画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/mariette1870bd1/0048","cite":"Auguste Mariette, Dendérah, Planches I (Paris 1870), pl. 39, 46","period":"ローマ時代（1世紀）の浮彫・1870年の図"},{"zone":"karnak_hypostyle","key":"K_north_a","x":2,"y":23,"title":"大列柱室・北の外壁の戦いの場面","desc":"大列柱室の外壁のうち北に面した壁に刻まれた、戦車で敵を追う王の場面。『エジプト誌』は「北に面した宮殿の外壁に刻まれた軍事の主題」と題する（図版第38図の図2）。『エジプト誌』古代篇 図版第3巻（1812年）の版画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/jomard1812bd2_2_3/0061","cite":"Description de l'Égypte, Antiquités, Planches III (Paris 1812), pl. 38","period":"新王国時代（前13世紀）の浮彫・1798〜1801年の図"},{"zone":"karnak_hypostyle","key":"K_north_b","x":2,"y":26,"title":"大列柱室・北の外壁の戦いの場面（続き）","desc":"『エジプト誌』が「宮殿の北の面に刻まれた戦いの場面」として集めた場面（図版第40図）。『エジプト誌』古代篇 図版第3巻（1812年）の版画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/jomard1812bd2_2_3/0063","cite":"Description de l'Égypte, Antiquités, Planches III (Paris 1812), pl. 40","period":"新王国時代（前13世紀）の浮彫・1798〜1801年の図"},{"zone":"karnak_hypostyle","key":"K_hall","x":8,"y":22,"title":"大列柱室の内と外の浮彫","desc":"『エジプト誌』が「大列柱室の内部と宮殿の外壁に刻まれた浮彫」として一枚に集めた図。下の段には、神官たちが担ぐ神の聖なる舟が見える（図版第32図）。『エジプト誌』古代篇 図版第3巻（1812年）の版画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/jomard1812bd2_2_3/0055","cite":"Description de l'Égypte, Antiquités, Planches III (Paris 1812), pl. 32","period":"新王国時代（前13世紀）の浮彫・1798〜1801年の図"},{"zone":"luxor_colonnade","key":"L_reliefs","x":20,"y":118,"title":"ルクソール神殿の壁の浮彫","desc":"『エジプト誌』が「宮殿の内外の壁から集めた浮彫」（図版第14図）と「宮殿の壁に刻まれたさまざまな壺」（第15図）として載せた図。どの図がどの壁のものかは、同書の説明が平面図の記号で示している。『エジプト誌』古代篇 図版第3巻（1812年）の版画で、調べると図を見られる。","page":"https://digi.ub.uni-heidelberg.de/diglit/jomard1812bd2_2_3/0037","cite":"Description de l'Égypte, Antiquités, Planches III (Paris 1812), pl. 14, 15","period":"新王国時代（前14〜13世紀）の浮彫・1798〜1801年の図"}];
      for (const p of P) {
        const z = INTERIOR_ZONES[p.zone];
        if (z && !z.furniture.some(f => f.id === p.zone + '_plate_' + p.key)) lore(z, 'plate_' + p.key, p.x, p.y, 'wallpanel', p.title, p.desc, {url: p.page, title: p.cite}, p.period);
      }
    }
    /*mh-wall-plates-end*/
    /*mh-alexandria-polis*/
    {
      // The whole city of Alexandria on one map (2026-12-10), made by tools/alexandria/polis.py from G. Botti,
      // Carte de l'antique Alexandrie (1898, 1:20,000), drawn on Mahmoud Bey el-Falaki's reconstruction (1866).
      // One tile is 40 m. ~ sea and the canal, # the circuit of the walls, L blocks of houses (drawn by the hook),
      // . streets and open ground. The old map of the city (alexandria) is the crossing of the Canopic street,
      // seen at street level; the districts are entered from their places on this map.
      const DATA = {"rows":["~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...........~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~..................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.......................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~........~~~~~~~~~...........~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~........~~~~~~~~~~~~~~........~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.....~~~~~~~~~~~~~~~~~~~~~~~....~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~......~~~~~~~~~~~~~~~~~~~~~~~~~.~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.~~~~~~~~~~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~.~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~~~........~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~......................~~~~~~~~~~~~~~~~~~........~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~.........................~~~~~~~~~~~~~~~.........~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~.............................~~~~~~~~~~~...........~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~..~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~................................~~~~~~.............~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~....................................................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~....................................................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.....~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~....................................................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.....~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~..........~~~~~~~~~~.................................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~.......~~~~~~~~~~~~~~~...............................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~.~~~~....~~~~~~~~~~~~~~~~~~~~~............................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~..........~~~~~~~~~~~~~~~~~~~~~~~~~~..........................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~.........~~~~~~~~~~~~~~~~~~~~~~~~~~~~.........................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~........~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.......................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~........~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",".......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~........~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",".....~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~............~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~..~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~........~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~.~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~........~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~........~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.....","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~....~~~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~........","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~.......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...........","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~..~~~~~~~~........~~~~~~~~~~~~.~~~~.......~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~..............","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~..~~~~~~~~~......~~~~~~~~~...####.........~~~~~~~~~~~~~~~~~~~~~~~~~~~.................","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~..~~~~~~~~~.....~~~~~~~~..##BBBB#...######.~~~~~~~~~~~~~~~~~~...##...................","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~..~~~~~~~~~~~~~~~~~~~~.##..BBBBB..BBBBBB#.##.............#######BB#..................","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~..~~~~~~~~~~~~~~~...###BBB.BBBBB.BBBBBBB#.BB#############BBBBBBBBBB#.................","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~.####BBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBB#................","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~..~~~~~~~~...##BBBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBB#...............","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~...##B.BBBBBBB.BB..............#.BBBBBB.BBBBBBB.BBBBBBBBBBBBB#..............","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~...##BBB.BBBBBBB.BB.BBBBB.BBBBBB.#.......................BBBBBBB#.............","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~...~...##.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBB.........#............","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~.....##BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBB#...........","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~~...#B.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBB#..........","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~~~..##BB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBB#..........","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~..#........BBBB.BBBBBBB.BB.BBBB..BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBB#.........","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~..~~~~~~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~~.#BBBBB.BB......................BBBBBBBB#BBBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBB#.........","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.###...~~~~~~~~~~~~...~~~~~~~~~~~~~~~~~~~~~~~..BBBBBB.BB.BBBB.BBBBBBB.BB.BBB..........#..........BBBBB.BBBBBBBBBBBBBBBBBBB#........","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#BBB#####...~~~~~~~~...~~~~~~.~~~~~~~~~~~~~~..BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBB.BBBBBBB#..BBBBBB.B....................BBBBBB#........","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.#BBBBBBBB########.........#########.......##..BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBB.BBBBBBB#.BBBBBB..BBBBBB.BBBBBBBBBBBBB........#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#BBBBBBBBBBBBBBBBB###...###BBBBBBBBB##...##BBB.BBBBBBB.BB.BBBB.BBBBBB..B..BBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#BBBBBBBB..............B.BBBBBBBBBBBBB..B.BBBBB.BBBBBBB.BB.BBBB.BBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.#BBBBBBBBBBBBBBBBB.BB........................BB.BBBBBBB.BB.BBBB.BBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.BBBBBBBBBBBBBBBBBB.BBBBB.BBBBBBBBBBBBB.BB.BB........................BB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~..BBBBBBBBBBBBBBBBBB.BBBBB.BBBBBBBBBBBBB.BB.BBBB.BBBBBBB.BB.BBBB.BBBB....................#...BBBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~...BBBBBBBBBBBBBBBBBBB.BBBBB.BBBBBBBBBBBBB.BB.BBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#.B........................BBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~..#.BBBBBBBBBBBBBBBBBBB.BBBBB.BBBBBBBBBBBBB.BB.BBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBB............#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~..#....BBBBBBBBB.BBBBBBB.BBBBB.BBBBBBBBBBBBB.B..BBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~..#BBBB.........................BBBBBBBBBBBBB.B.BBBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~..#BBBBBBBBBBBBBBB.BBBBBBB.BBBB........................BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~..#BBBBBBBBB.B.BBBB.BBBBBBB.BBBBB.BBBB.BBBBBBB..B.BBBBB.........................BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~..#BBBBBBBBBB.B.BBBB.BBBBBBB.BBBBB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB.BB.BBBB.BBBBBB........................BB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~..#BBBBBBBBBBB.B.BBBB.BBBBBBB.BBBBB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB..BBB........................BBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~.#BBBBBBBBBBBB.B.BBBB.BBBBBBB.BBBB..BBBB.BBBBBBB.BB.BBBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB..BBBBBB.BBBBBBB.BBBBBBBBBBB..........#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#...........BB.B.BBBB.BBBBBBB.BB.B.BBBBB.BBBBBBB.BB.BBBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~~..#BBB.BBBBBB........................BBBBB.BBBBBBB.BB.BBBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~..#BBBB.BBBBBBBBB.B.BBBB.BBBBBBB.BB.B........................BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#.BBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~~~.#.BBBB.BBBBBBBBB.B.BBBB.BBBBBBB.BB.B.BBBBB.BBBBBBB.BB.BBBBB.......................B.BB.BBBBB.BBBBBBB#BBBBBBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~~~.##B.BBBB.BBBBBBBBB.B.BBBB.BBBBBBB.BB.B.BBBBB.BBBBBBB.BB.BBBBB.BBBBBBB.BB.BBBB.BBBBB...................#....BBB.BBBBBBB.BBBBBBBBBBBBBBBBBBBBB#.......","~~~~~~~~~~~~~~~~~~~~~~~.##BBB.BBBB.BBBBBBBBB.B.BBBB.BBBBBBB.BB.B.BBBB..BBBBBBB.BB.BBBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBB.BBBBBBBB#BBB........................BBBBBBBBB##.......","~~~~~~~~~~~~~~~~~~~...##BBBBB.BBBB.BBBBBBBB....BBBB.BBBBBB..BB.B.BBBB.BBBBBBBB.BB.BBBB..BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBB.BBBBBBBB#BBBBBBB.BBBBBBB.BBBBBBBBBB......####.........","~~~~~~~~~~~~~~~~~~..##BBBBBBB...............B.BBBBB.BBBBBB.BBB.B.BBBB.BBBBBBBB.BB.BBBB.BBBBBBBB.BB.BBBB.BBBBBBB.BB.BBBB.BBBBBBBB#BBBBBBB.BBBBBBB.BBBBBBBBBBBBBB##.............","~~~~~~~~~~~~~~~~####BBBBBBBBB.BBBB.BBBBBBBB...........................BBBBBBBB.BB.BBBB.BBBBBBBB.BB.BBBB.BBBBBBB.BB.BBBB.BBBBBBBB#BBBBBBB.BBBBBBB.BBBBBBBBBBBBBB#..............","~~~~~~~~~~~~~~~BBBBBBBBBBBBBB.BBBB.BBBBBBBB.B.BBBBB.BBBBBB.BB..B.BBB..........................B.BB.BBBB.BBBBBBB.BB.BBBB.BBBBBBBB#BBBBBBB.BBBBBBB.BBBBBBBBBBBBB#...............","~~~~~~~~~~~~~..BBBBBBBBBBBBBB.BBBB.BBBBBBBB.B.BBBBB.BBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB.BBBBBB...........................BBBBBBBB#BBBBBBB.BBBBBB..BBBBBBBBBBBBB#...............","~~~~~~~~~~~...............................B.B.BBBBB.BBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB.BBBBBBBB.BB.BBBB.BBBBBBB.BB.BBBB.........................BBBBBBBBBBBBB#................","~~~~~~~.......#BBBBBBBBBBBBBB.BBBB.BBBBBB..........................BB.BBBBBBBB.B.BBBBB.BBBBBBBB.BB.BBBB.BBBBBBB.BB.BBBB.BBBBBBBB.BBBBBBB.BBBBBB..............#................","~~~~..........#BBBBBBBBBBBBBB.BBBB.BBBBBBBB.B.BBBB.BBBBBBB.BB.BB.B..........................BBB.BB.BBBB.BBBBBBB.BB.BBBB.BBBBBBBB.BBBBBB..BBBBBB.BBBBBBBBBBBB..................","..............#BBBBBBBBBBBBBB.BBBB.BBBBBBBB.B.BBBB.BBBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB.BBBB...........................B.BBBBBBBB#BBBBBB.BBBBBBB.BBBBBBBBBBBB#.................","..............#BBBBBBBBBBBBBB.BBBB.BBBBBBBB.B.BBBB.BBBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB.BBBBBBB.BB..BBB..BBBBBB.BB.BBB...........#...............BBBBBBBBBBB#..................","..............#BBBBBBBBBBBBB..BBBB.BBBBBBBB.B.BBBB.BBBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBBB#BBBBBB.BBBBBB............#...................","..............#BBBBBBBBBBBBB.BBBBB.BBBBBBBB.B.BBBB.BBBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBBB#BBBBBB.BBBBBBB.BBBBBBBBBB#...................","..............#BBBBBBBBBBBBB.BB...........B.B.BBBB.BBBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBBB#BBBBBB.BBBBBBB.BBBBBBBBB#....................","..............#BBBBBBBBBBBBB.BBBB.BBBBBBB.....................BB.BBBB.BBBBBBBB.B.BBBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBBB#BBBBBB.BBBBBBB.BBBBBBBBB#...................~","..............#BBBBBBBBBBBBB.BBBB.BBBBBBBBBBBBBBBB.BBBBBBB.BB....................BBBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBBB#BBBBBB.BBBBBBB.BBBBBBBB#..................~..","..............#BBBBBBBBBBBBB.BBBB.BBBBBBBBBBBBBBBB.BBBBBBB.BB.BB.BBBB.BBBBBBBB.B.......................BBBBBBB.BB.BBBBB.BBBBBBBB#BBBBBB.BBBBBBB.BBBBBBB#......................","..............#BBBBBBBBBBBBB.BBBB.BBBBBBBBBBBBBBBB.BBBBBBB.BB.BB.BBBB.BBBBBBB..B.BBBBB.BBBBBBB.BB.BBB.....................BBBBBB#BBBBBB.BBBBBBB.BBBBBBB#................~.....","..............#BBBBBBBBBBBBB.BBBB.BBBBBBBBBBBBBBBB.BBBBBBB.BB.B..BBBB.BBBBBBB.BB.BBBBB.BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.B......#.............BB.#######...............~.......","..............#BBBBBBBBBBBBB.BBBB.BBBBBBBBBBBBBBBB.BBBBBBB.BB.B.BBBBB.BBBBBBB.BB.BBBB..BBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#BBBBBBB.B#######..............................","..............#BBBBBBBBBBBBB.BBBB.BBBBBBBBBBBBBBBB.BBBBBBB.BB.B.BBBB..BBBBBBB.BB.BBBB.BBBBBBBB.BB.BBBB.BBBBBBB.BB.BBBBB.BBBBBBB#BBBBBBB.#..........................~..........","..............#BBBBBBBBBBBBB.BBBB.BBBBBBBBBBBBB...............B.BBBB.BBBBBBBB.BB.BBBB.BBBBBBBB.BB.BBBB.BBBBBBB.BB.BBBB..BBBBBBB#BBBBBBB#.........................~............","...............##BBBBBBBBBBB.BBBB.BBBBBBBBBBBBBBBB.BBBBBB.BB..........................BBBBBBBB.BB.BBBB.BBBBBBB.BB.BBBB.BBBBBBBB#BBBBBB#.......................................",".................##BBBBBBBBB.BBBB.BBBBBBBBBBBBBBBB.BBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB..........................BB.BBBB.BBBBBBBB#BBBBB#........................~...............","...................##BBBBBBB.BBBB.BBBBBBBBBBBBBBBB.BBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB.BBBBBBBBBBB.BBBB.BBBBBBB.............BBBB#BBBB#.......................~.................",".....................##BBBBB.BBBB.BBBBBBBBBBBBBBBB.BBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB.BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB.BBBBBBBB#BBB#.....................~~...................",".......................##BBB.BBBB.BBBBBBBBBBBBBBBBBBBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB.BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB.BBBBBBBB#BB#.................~~~~......................",".........................##B.BBBB.BBBBBBBBBBBBBBBBBBBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB.BBBB##########BBBBBBBBBBBBBBBBBB.BBBBBBBB#B#............~~~~~...........................","...........................##BBBB.BBBBBBBBBBBBBBBBBBBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB.BB##..........##################..BBBBBBB##........~~~~.................................",".............................##BB.BBBBBBBBBBBBBBBBBBBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBBB.##..............................#######~~~...~~~~~......................................","...............................#B.BBBBBBBBBBBBBBBBBBBBBBB.BB.BB.BBBB.BBBBBBBB.B.BBBB##.............................~~..~~~~~~.................................................","................................##BBBBBBBBBBBBBBBBBBBBBBB.~~.~~.~~~~.~~~~~~~~~~~~~~~~~~~~~~~~~~~...............~~~............................................................","..................................##BBBBBBBBBBBBB~~~~~~~~.BB.BBBBBBBBBBBBBBBB###.................~~~~~~~~~~~~~................................................................","....................................##BBBBBB~~~~~BBBBBBBBBBB.BBBBBBBBBBBB####.................................................................................................","......................................##BBBBBBBBBBBBBBBBBBBB..BBBBBBBB###...........................................~.........................................................","........................................##BBBBBBBBBBBBBBBBBBB.BBBB####.............................................~~~........................................................","..........................................##BBBBBBBBBBBBBBBBB.B###...............................................~~~~~~~......................................................","............................................##BBBBBBBBBBBBB##.#.................................................~~~~~~~~~.....................................................","..............................................##BBBBBBBB###...................................................~~~~~~~~~~~~....................................................","................................................##BB####.....................................................~~~~~~~~~~~~~~~..................................................","..................................................##.......................................................~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"],"places":{"pharos":[78,5],"heptastadion":[60,44],"timonium":[89,40],"antirrhodos":[102,39],"poseidium":[94,48],"caesareum":[88,56],"obelisks":[93,53],"emporium":[81,57],"theatre":[104,54],"palaces":[105,51],"lochias":[121,32],"royal_harbour":[111,40],"museum":[84,71],"soma":[90,70],"gardens":[84,76],"dicasterion":[94,77],"gymnasium":[116,78],"mesonpedion":[90,82],"serapeum":[62,93],"pompey_column":[65,95],"lageion":[54,98],"kibotos":[38,59],"arsinoeion":[62,66],"agorion":[69,76],"hippodrome":[122,59],"necropolis":[6,94],"canopic_gate":[128,83],"east_gate":[128,69]},"gates":{"canopic":[166,84],"necropolis":[14,81],"moon":[61,110],"inner_canopic":[128,83],"inner_east":[128,69],"heptastadion":[64,57],"kibotos":[39,61],"emporium":[81,57],"caesareum":[88,55],"royal":[113,40],"lochias":[123,41]},"avenue":[[30,78],[31,78],[32,78],[33,78],[34,78],[35,78],[36,78],[37,78],[38,78],[39,78],[40,78],[41,78],[42,78],[43,79],[44,79],[45,79],[46,79],[47,79],[48,79],[49,79],[50,79],[51,79],[52,79],[53,79],[54,79],[55,79],[56,79],[57,79],[58,79],[59,79],[60,79],[61,79],[62,79],[63,79],[64,79],[65,79],[66,79],[67,79],[68,80],[69,80],[70,80],[71,80],[72,80],[73,80],[74,80],[75,80],[76,80],[77,80],[78,80],[79,80],[80,80],[81,80],[82,80],[83,80],[84,80],[85,80],[86,80],[87,80],[88,80],[89,80],[90,80],[91,80],[92,80],[93,81],[94,81],[95,81],[96,81],[97,81],[98,81],[99,81],[100,81],[101,81],[102,81],[103,81],[104,81],[105,81],[106,81],[107,81],[108,81],[109,81],[110,81],[111,81],[112,81],[113,81],[114,81],[115,81],[116,81],[117,81],[118,81],[119,82],[120,82],[121,82],[122,82],[123,82],[124,82],[125,82],[126,82],[127,82],[128,82],[129,82],[130,82],[131,82],[132,82],[133,82],[134,82],[135,82],[136,82],[137,82],[138,82],[139,82],[140,82],[141,82],[142,82],[143,82],[144,83],[145,83],[146,83],[147,83],[148,83],[149,83],[150,83],[151,83],[152,83],[153,83],[154,83],[155,83],[156,83]]};
      const ZID = 'alexandria_polis', city = OVERWORLD_ZONES.alexandria;
      if (city && !INTERIOR_ZONES[ZID]) {
        const rows = DATA.rows.map(r => r.replace(/B/g, 'L')), H = rows.length, W = rows[0].length;
        const walk = (g, x, y) => g[y] && '.:'.includes(g[y][x]);
        // the great buildings stand on their own ground (tile ranges, inclusive); where taking a range out of the streets
        // would cut a way, the range stays walkable and the building is only drawn
        const MON = {pharos: [77, 4, 79, 6], serapeum: [61, 91, 63, 95], theatre: [103, 54, 105, 55], caesareum: [89, 54, 93, 57],
          soma: [89, 69, 91, 71], museum: [82, 68, 86, 72], gymnasium: [115, 76, 118, 80], palace: [106, 48, 110, 51],
          lochias: [120, 30, 123, 32], antirrhodos: [101, 38, 103, 40]};
        {
          const g = rows.map(r => r.split('')), start = DATA.places.mesonpedion;
          const count = () => { let s0 = null; for (let r = 0; r < 6 && !s0; r++) for (let dy = -r; dy <= r && !s0; dy++) for (let dx = -r; dx <= r && !s0; dx++) if ('.'.includes(g[start[1] + dy][start[0] + dx])) s0 = [start[0] + dx, start[1] + dy];
            const seen = new Set([s0.join(',')]), q = [s0];
            for (let i = 0; i < q.length; i++) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = q[i][0] + a, Y = q[i][1] + b, k = X + ',' + Y; if (!seen.has(k) && g[Y] && g[Y][X] === '.') { seen.add(k); q.push([X, Y]); } }
            return seen.size; };
          for (const [x0, y0, x1, y1] of Object.values(MON)) {
            const before = count(), took = [];
            for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (g[y][x] === '.') { g[y][x] = 'L'; took.push([x, y]); }
            if (count() !== before - took.length) for (const [x, y] of took) g[y][x] = '.';
          }
          g.forEach((r, i) => { rows[i] = r.join(''); });
        }
        // ---- the Necropolis (2026-12-11 (6)): west of the walls lay a suburb with many gardens, tombs and houses for the
        // embalming of the dead (Strabo 17.1.10); at Gabbari, underground tombs for many dead and surface cemeteries have
        // been dug out. Here blocks of 80 m, with paths of 40 m between them, hold underground tombs round a court reached
        // by a stair, built tombs, graves with stelae, gardens and embalming houses; the blocks are not walked into.
        // Which block holds what, the forms and the sizes are estimates.
        const nhash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
        const NECRO = [], NECROC = new Set(), NG = DATA.gates.necropolis;
        {
          const outside = (x, y) => { for (let i = x; i < W; i++) { const c = rows[y][i]; if (c === '#') return true; if (c !== '.') return false; } return false; };
          for (let by = 84; by < H - 2; by += 3) for (let bx = 1; bx < 34; bx += 3) {
            const cells = [[bx, by], [bx + 1, by], [bx, by + 1], [bx + 1, by + 1]];
            if (!cells.every(([x, y]) => rows[y] && rows[y][x] === '.' && outside(x, y))) continue;
            if (Math.hypot(bx + .5 - NG[0], by + .5 - NG[1]) < 4.5) continue;
            const r = nhash(bx, by); if (r < .16) continue;   // open ground
            const kind = r < .4 ? 'hypogeum' : r < .56 ? 'tomb' : r < .74 ? 'graves' : r < .9 ? 'garden' : 'embalm';
            NECRO.push({x: bx + .5, y: by + .5, kind, k: bx * 31 + by});
            for (const [x, y] of cells) { rows[y] = rows[y].slice(0, x) + 'L' + rows[y].slice(x + 1); NECROC.add(x + ',' + y); }
          }
        }
        const near = (g, x, y, avoid) => {  // the nearest street tile to (x, y)
          for (let r = 0; r < 12; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
            const X = x + dx, Y = y + dy; if (walk(g, X, Y) && !(avoid || []).some(([a, b]) => a === X && b === Y)) return [X, Y];
          }
          return [x, y];
        };
        const scope = '街の輪郭・港・島・ヘプタスタディオン・城壁・通りの格子は、G・ボッティの「古代アレクサンドリア図」（1898年、2万分の1）から1マス40 mで写しました。この図は、マフムード・ベイ（エル＝ファラキー）が1866年に発掘と測量でまとめた復元図にもとづきます。通りの幅は1マスにそろえたので、実際（多くは約7 m、カノーポス通りは約30 m）より広く見えます。家の並びと高さは推定です。';
        const S = {botti: {url: 'https://omekas.mom.fr/files/original/7dd1305ed9a7fd2ff338c23a334cde52e48ca1cd.pdf', title: 'G. Botti, Plan de la ville d’Alexandrie à l’époque ptolémaïque (Alexandrie 1898), folding plan'},
                   strabo: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A1*.html', title: 'Strabo, Geography 17.1.6–10 (LacusCurtius, Loeb translation)'},
                   balex: {url: 'https://atlas.perseus.tufts.edu/nodes/urn:cts:latinLit:phi0428.phi001.dll-ed-lat1:1.3/', title: 'Bellum Alexandrinum 1.3 (Perseus / Digital Latin Library)'},
                   achilles: {url: 'https://www.roger-pearse.com/weblog/tag/achilles-tatius', title: 'Achilles Tatius, Leucippe and Clitophon 5.1 (Gaselee’s Loeb translation, quoted by R. Pearse)'},
                   pliny: {url: 'https://csun.edu/~hcfll004/obelisks.html', title: 'Pliny, Natural History 36.69 (Latin and translation, CSUN)'},
                   diod: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diodorus_Siculus/17C*.html', title: 'Diodorus Siculus 17.52 (LacusCurtius, Loeb translation)'},
                   porph: {url: 'https://sacred-texts.com/cla/plotenn/enn001.htm', title: 'Porphyry, On the Life of Plotinus 3 (MacKenna translation, sacred-texts.com)'},
                   eus7: {url: 'https://www.newadvent.org/fathers/250107.htm', title: 'Eusebius, Church History 7.11 and 7.22 (NPNF, New Advent)'},
                   alyc: {url: 'https://www.newadvent.org/fathers/0618.htm', title: 'Alexander of Lycopolis, Of the Manichaeans 2 and 4 (ANF, New Advent)'},
                   jerome: {url: 'https://www.newadvent.org/fathers/3001107.htm', title: 'Jerome, Letter 107.2 (NPNF, New Advent)'},
                   lucian: {url: 'https://cts.perseids.org/read/greekLit/tlg0062/tlg065/perseus-eng4/5-10', title: 'Lucian, The Ship or The Wishes (Navigium) 5–10 (Fowler translation, Perseids)'},
                   tacitus: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Tacitus/Histories/4D%2A.html', title: 'Tacitus, Histories 4.81–84 (LacusCurtius, Loeb translation)'},
                   plutarch: {url: 'https://cts.perseids.org/read/greekLit/tlg0007/tlg089/perseus-eng3/28', title: 'Plutarch, On Isis and Osiris 28 (Babbitt translation, Perseids)'},
                   clement: {url: 'https://www.newadvent.org/fathers/020804.htm', title: 'Clement of Alexandria, Exhortation to the Heathen 4 (ANF, New Advent)'},
                   ammian: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Ammian/22*.html', title: 'Ammianus Marcellinus 22.16.12–18 (LacusCurtius, Loeb translation)'},
                   pearse: {url: 'https://www.roger-pearse.com/weblog/2015/11/09/what-did-the-serapeum-in-alexandria-actually-look-like/', title: 'R. Pearse, What did the Serapeum in Alexandria actually look like? (on McKenzie, Gibson & Reyes, JRS 94, 2004)'},
                   nilometer: {url: 'https://studenttheses.universiteitleiden.nl/access/item%3A4210491/view', title: 'R. Thyssen, Ptolemaic religious identity: the Serapeum of Alexandria and Philae (Leiden BA thesis, 2024), citing McKenzie et al. 2004, 111'},
                   hadrian: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Historia_Augusta/Hadrian/2*.html', title: 'Historia Augusta, Life of Hadrian 20.2 (LacusCurtius, Loeb translation)'},
                   dio: {url: 'https://penelope.uchicago.edu/~grout/encyclopaedia_Romana/greece/paganism/caracalla.html', title: 'Cassius Dio 78.7.3 and 78.23.2, quoted in Encyclopaedia Romana, “Caracalla, Alexandria, and Its Library”'},
                   diophantus: {url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Diophantus/', title: 'MacTutor History of Mathematics, “Diophantus of Alexandria”'},
                   paths: {url: 'https://paths-erc.eu/sacri-lapides-aegypti/alexandria/', title: 'PAThs, Sacri Lapides Aegypti — Alexandria (the Serapeum, after McKenzie, Gibson & Reyes 2004 and Pensabene 1993)'},
                   tertullian: {url: 'https://www.tertullian.org/anf/anf03/anf03-05.htm', title: 'Tertullian, Apology 18 (ANF 3, tertullian.org)'},
                   aphthonius: {url: 'https://penelope.uchicago.edu/~grout/encyclopaedia_Romana/greece/paganism/daughter.html', title: 'Aphthonius, Progymnasmata 12, quoted in Encyclopaedia Romana, “The Library in the Serapeum”'},
                   rufinus: {url: 'https://penelope.uchicago.edu/~grout/encyclopaedia_romana/greece/paganism/serapeum.html', title: 'Rufinus, Ecclesiastical History 11.23, quoted in Encyclopaedia Romana, “Serapeum”'},
                   anatolius: {url: 'https://www.newadvent.org/fathers/250107.htm', title: 'Eusebius, Church History 7.32.6–21 (NPNF, New Advent)'},
                   philostratus: {url: 'https://topostext.org/work/224', title: 'Philostratus, Lives of the Sophists 1.22.3 and 1.25.2 (Wright 1922, ToposText)'},
                   rowe: {url: 'https://archive.org/details/cASAE-2-1946', title: 'A. Rowe, Discovery of the Famous Temple and Enclosure of Serapis at Alexandria (ASAE Suppl. 2, 1946; Internet Archive)'},
                   gabbari: {url: 'https://whitelevy.fas.harvard.edu/rescue-excavations-necropolis-gabbari-bridge-excavations-alexandria-excavated-centre-d', title: 'Rescue Excavations in the Necropolis of Gabbari (Gabbari Bridge excavations, CEAlex, 1997–2000), White-Levy Program, Harvard'}};
        const z = {id: ZID, parentZone: city.id, parentCity: 'alexandria', cityNodeId: city.cityNodeId || 'alexandria', indoor: true, isDistrictRoom: true,
          interiorKind: 'palace', siteFloor: true, trueScale: true, mergeWalls: true, noCut: false, cutR: .9,   // an opening the size of a walker through what stands in front of them
          openAir: true,   // under the open sky, as the other maps of the city
          floorY: .05,     // the height of the paving under the walkers (the engine's own lookup covers 16 x 11 tiles only)
          // walked on tiles of 8 m and drawn from the plan of 40 m five times larger (2026-12-11, the user: the people were
          // too large; the city is made larger so that people and houses keep the proportions of the other maps of the city).
          // A storey of a house is then about 1.5 times a figure, as in the street-level maps.
          renderScale: 5, fieldFigureScale: .45, openDist: 5.2, openPitch: .5, camMax: 1600, fogScale: 3, crowdR: 28, crowdMax: 45,
          seaSheet: {level: -.05, depthPerTile: .16, extend: 700, colors: {shallow: '#58b3b4', deep: '#14567a', foam: .7}},   // the colours of the engine's coast
          archOverrides: {wall: '#d8c9a8', wall2: '#cbb995', band: '#bfa983', floor: '#cfc1a2', floor2: '#c9ba9a'}, title: 'アレクサンドリア — 街の全図', shortTitle: 'アレクサンドリア — 街の全図',
          sub: '実測にもとづく街（家並みの1区画は40 m）', badgeType: 'アレクサンドリア', theme: city.theme, grid: rows, landmarks: [], furniture: [], npcs: [], exits: {},
          wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 1, wallH: .42, camPitch: .95, camDist: 24, districtDoors: [],
          hint: '上が海、下がマレオティス湖へ向かう南です。カノーポス通りが街を横切り、真ん中の交差点から通りの広場へ下りられます。北の大港の向こうにファロス島と大灯台、西の丘にセラペイオン、港の東に王宮とムセイオンがあります。東のカノーポス門と西の墓地の門から街の外へ出られます。',
          siteScope: scope, historyNote: scope, loreKind: '街の記録', siteArtwork: null};
        INTERIOR_ZONES[ZID] = z;
        const P = DATA.places, used = [];
        const door = (place, target, title, label, spawnAt, at) => {
          const base = at || P[place], [x, y] = near(rows, base[0], base[1], used); used.push([x, y]);
          // the zones of the quarters are made by later modules: the place to arrive is found when the door is used
          let sp = null;
          z.districtDoors.push({x, y, target, title, label, get spawn() {
            const T = OVERWORLD_ZONES[target] || INTERIOR_ZONES[target]; if (!T) return {x: 8, y: 9};
            if (!sp) sp = spawnAt ? near(T.grid, spawnAt[0], spawnAt[1]) : near(T.grid, Math.floor(T.grid[0].length / 2), T.grid.length - 2);
            return {x: sp[0], y: sp[1]}; }});
          return [x, y];
        };
        // a free street tile near (x, y) for a record or a person: away from doors and from each other, and only where
        // standing there closes no way (the tiles that can be reached from the crossing are counted before and after)
        const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]], seed = near(rows, P.mesonpedion[0], P.mesonpedion[1]);
        const reach = (extra) => {
          const blk = new Set([...z.furniture, ...z.npcs].map(f => f.x + ',' + f.y)); if (extra) blk.add(extra);
          const seen = new Set([seed.join(',')]), q = [seed];
          for (let i = 0; i < q.length; i++) for (const [a, b] of nb) {
            const X = q[i][0] + a, Y = q[i][1] + b, k = X + ',' + Y;
            if (!seen.has(k) && walk(rows, X, Y) && !blk.has(k)) { seen.add(k); q.push([X, Y]); }
          }
          return seen;
        };
        const spot = (x, y) => {
          const before = reach();
          for (let r = 0; r < 16; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
            const X = x + dx, Y = y + dy, k = X + ',' + Y;
            if (!before.has(k) || used.some(([a, b]) => Math.abs(a - X) + Math.abs(b - Y) < 3)) continue;
            if (reach(k).size !== before.size - 1) continue;
            used.push([X, Y]); return [X, Y];
          }
          const q = near(rows, x, y, used); used.push(q); return q;
        };
        const rec = (place, key, title, text, src, period) => {
          const [x, y] = spot(P[place][0] + 1, P[place][1] + 1);
          lore(z, key, x, y, 'stoneblock', title, text, src, period);
        };
        const sq = door('mesonpedion', 'alexandria', 'カノーポス通りの交差点', '通りの広場へ下りる', [8, 5]);
        door('pharos', 'pharos_court', 'ファロス大灯台', '大灯台の斜路へ進む');
        door('serapeum', 'alexandria_serapeum_court', 'セラペイオン', '大階段を上ってセラピスの神域へ', [61, 57], [MON.serapeum[2] + 1, (MON.serapeum[1] + MON.serapeum[3]) / 2]);   // the precinct at true size (2026-12-11 (8))
        door('museum', 'alexandria_mouseion_court', 'ムセイオン', 'ムセイオンの門へ入る', [28, 41]);   // the precinct in the palace quarter (2026-12-12 (9))
        door('emporium', 'district_alexandria_harbour', '大港の波止場', '波止場へ下りる');
        door('agorion', 'alexandria_rhakotis', 'ラコティス', 'ラコティスの通りへ入る', [62, 21]);   // the quarter at true size (2026-12-12 (15))
        door('palaces', 'alexandria_q_brucheion', 'ブルケイオン', '王宮地区の通りへ入る');
        rec('mesonpedion', 'streets', '二本の大通り', 'ストラボンによれば、街は騎馬と車の通れる通りで縦横に区切られ、そのうち直角に交わる二本は幅1プレトロン（約30 m）を超える。東西に走る一本がカノーポス通りと考えられており、この交差点で南北の大通りと交わる。', S.strabo, '前1世紀末の記述');
        rec('palaces', 'palaces', '王宮地区', 'ストラボンは、王宮が街の周囲の4分の1から3分の1を占め、王たちが次々に建て増したので、互いにつながり、港やその外の建物ともつながっていたと書く。ムセイオンもその一部だった。', S.strabo, '前1世紀末の記述');
        rec('heptastadion', 'heptastadion', 'ヘプタスタディオン', '本土とファロス島を結ぶ堤。名は長さが7スタディオン（約1.3 km）あることによる。堤の両端に橋があって、二つの港を船が行き来できた（ストラボン）。', S.strabo, '前1世紀末の記述');
        rec('gardens', 'map', 'この地図について', scope, S.botti, '1866年の復元にもとづく1898年の図');
        // ---- 2026-12-11: the ways out of the city, people at their places, and Strabo's description of the harbours
        const G = DATA.gates;
        door(null, 'road_delta_west', 'カノーポス門', 'カノーポス門を出て、デルタへの道へ', [7, 1], G.canopic);
        door(null, 'lake_delta_north', '運河の舟着き場', '舟に乗り、デルタ北岸の潟湖へ', [3, 5], [154, 101]);
        door(null, 'road_libya_coast', '墓地の門（西の門）', '西の門を出て、リビア海岸の道へ', [14, 5], G.necropolis);
        door('poseidium', 'w_piraeus', '大港の船着き場', 'アテネ・ピレウス行きの船へ進む', [7, 8]);
        // people of the street-level crossing who belong to a place of the city: they now stand there
        const move = (id, x, y) => {
          const i = city.npcs.findIndex(n => n.id === id); if (i < 0) return;
          const n = city.npcs.splice(i, 1)[0], [X, Y] = spot(x, y); n.x = X; n.y = Y; z.npcs.push(n);
        };
        move('town_alexandria_dockworker', P.emporium[0], P.emporium[1] + 2);
        move('npc_alex_sailor', G.heptastadion[0] + 1, G.heptastadion[1] + 2);
        move('town_alexandria_bookseller', P.museum[0] - 2, P.museum[1]);
        move('v13_person_v13_athanasia', P.gardens[0], P.gardens[1] + 1);
        move('town_alexandria_neighbour', P.agorion[0], P.agorion[1]);
        talker(z, 'gate', 'カノーポス門の門番 アムモニオス（創作）', 'pattig', spot(G.canopic[0] - 2, G.canopic[1]),
          'ここがカノーポス門だ。大通りは、西の墓地の門からギュムナシオンの前を通って、この門までまっすぐ続いている。',
          [['門の外には何がある？', '出るとすぐ競馬場があって、カノーポスの運河まで通りが延びている。その先には、アウグストゥスがアントニウスに勝った記念に栄えさせたニコポリスがある。'],
           ['ニコポリスまで遠い？', '30スタディオン、5 kmあまりだ。歩いて1時間ちょっとさ。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#b8865a', len: 'knee', belt: '#5a3a22', mantle: {style: 'cape', color: '#7a4a32'}, props: ['staff']});
        talker(z, 'boatman', 'キボートスの舟人 パシオン（創作）', 'pattig', spot(G.kibotos[0] + 1, G.kibotos[1] + 1),
          'キボートスの港だ。ここから運河を通って、マレオティス湖まで舟で行ける。',
          [['キボートスとは？', '「箱」という意味さ。人の手で掘った港だよ。'],
           ['大港とはちがう港？', '大港はヘプタスタディオンの東。こっちは西のエウノストスの港の奥だ。ここにも船を納める建物がある。']],
          {sex: 'm', skin: '#8e5e3e', hair: '#1c140e', hairStyle: 'short', beard: 'short', tunic: '#d8c8a4', len: 'knee', belt: '#6b4a2a', props: ['basket']});
        talker(z, 'fisher', 'ポセイディオンの漁師 テオドトス（創作）', 'pattig', spot(P.poseidium[0] - 2, P.poseidium[1] + 2),
          'ポセイドンさまの岬だ。網を干すには、ここの風がいちばんいい。',
          [['あの先の館は？', 'ティモニオンだ。アントニウスが突堤を延ばして建てた館さ。戦に負けて友に見捨てられたあと、人を避けて暮らそうとしたそうだ。'],
           ['港に入る船は多い？', '毎日だよ。右手に灯台、左手にロキアス岬を見ながら入ってくる。']],
          {sex: 'm', skin: '#9a6a48', hair: '#3a2a1c', hairStyle: 'curly', beard: 'short', tunic: '#c9b58e', len: 'knee', belt: '#5a3a22', props: ['basket']});
        const rec2 = (x, y, key, title, text) => { const [X, Y] = spot(x, y); lore(z, key, X, Y, 'stoneblock', title, text, S.strabo, '前1世紀末の記述'); };
        rec2(P.lochias[0], P.lochias[1] + 2, 'lochias', 'ロキアス岬', 'ストラボンによれば、大港に入ると右にファロス島と灯台、左に岩礁とロキアス岬がある。岬には王宮があり、奥の王宮とつながっていた。王宮には木立と、色とりどりに塗った館があった。');
        rec2(P.royal_harbour[0] - 3, P.royal_harbour[1] + 4, 'antirrhodos', 'アンティロドス島', 'ストラボンによれば、王宮の下には人の手で造った王の私有の港があり、その沖のアンティロドス島にも王宮と小さな港があった。島の名は、ロドスに張り合うという意味でつけられた。人工の港の上手には劇場がある。');
        rec2(P.poseidium[0], P.poseidium[1] + 1, 'poseidium', 'ポセイディオンとティモニオン', 'ストラボンによれば、エンポリオンから肘のように突き出た陸地にポセイドンの神殿がある。アントニウスはここに突堤を足し、その先に王の館を建ててティモニオンと呼んだ。アクティオンの敗戦のあと友に見捨てられ、人を避けたティモンのように暮らそうとしたという。');
        rec2(P.emporium[0] + 3, P.emporium[1] + 1, 'emporium', 'エンポリオンと船倉', 'ストラボンは、ポセイディオンの先にカイサレイオン、エンポリオン（商取引の場）、倉庫が続き、船を納める建物がヘプタスタディオンまで並ぶと書く。');
        rec2(G.kibotos[0], G.kibotos[1] + 3, 'kibotos', 'エウノストスの港とキボートス', 'ストラボンによれば、ヘプタスタディオンを過ぎるとエウノストスの港があり、その奥にキボートスという人工の港がある。ここにも船を納める建物があり、マレオティス湖まで舟の通れる運河が通じている。');
        rec2(G.necropolis[0] - 3, G.necropolis[1] + 3, 'necropolis', 'ネクロポリス', 'ストラボンによれば、運河の向こうはネクロポリスという郊外で、庭園や木立があり、遺体をミイラにするための宿所が多かった。');
        rec2(P.gymnasium[0], P.gymnasium[1] + 2, 'gymnasium', 'ギュムナシオン', 'ストラボンは、街でいちばん美しい建物としてギュムナシオンを挙げ、その柱廊は1スタディオン（約185 m）を超える長さだったと書く。街の中ほどには法廷と木立もあった。');
        const rec3 = (x, y, key, title, text, src, period) => { const [X, Y] = spot(x, y); lore(z, key, X, Y, 'stoneblock', title, text, src, period); };
        rec3(P.mesonpedion[0] - 6, P.mesonpedion[1] + 2, 'houses', 'アレクサンドリアの家', '『アレクサンドリア戦記』（1.3）は、この街はほとんど火事に強いと書く。建物は床や梁に木を使わず、石積みとヴォールト（穹窿）で組み、屋根は砕石の層か敷石で覆っていたからだという。この地図の家は、この記述に従って平らな屋根にした。中庭を囲む形、階数、色は推定。', S.balex, '前1世紀の記述');
        rec3(P.mesonpedion[0] + 8, P.mesonpedion[1] - 1, 'avenue', '柱の並ぶ大通り', '2世紀の小説家アキレウス・タティオス（『レウキッペとクレイトポン』5.1）は、「太陽の門」から街に入ると、「月の門」まで、まっすぐ二列の柱が続いていたと書く。この地図では、その柱をカノーポス通りの両側に並べた。ボッティの図は「月の門」を南の城壁に置いており、どの通りに当たるか、柱の数と間隔は推定。', S.achilles, '2世紀の記述');
        rec3(P.obelisks[0] - 1, P.obelisks[1] - 1, 'caesareum', 'カイサレイオンとオベリスク', 'プリニウス（『博物誌』36.69）は、アレクサンドリアの港のそば、カエサルの神殿の境内に、メスプレス王が切り出した高さ42クビト（約20 m）のオベリスクが2本あると書く。この地図の境内の柱廊と神殿の形と大きさは推定。', S.pliny, '1世紀の記述');
        // ---- 2026-12-11: a great city's people (the user: townspeople, philosophers, Christians, Manichaeans and Mithraists
        // in numbers). The persons are invented; what they say is taken from the sources named in the records beside them
        // (Porphyry, Diogenes Laertius, Eusebius, Alexander of Lycopolis, Jerome, Strabo).
        talker(z, 'platonist', 'プラトン派の学徒 ヘルミアス（創作）', 'pattig', spot(P.museum[0], P.museum[1] - 4),
          'プロティノスという人を知っていますか。この街でアンモニオス先生に十一年ついて学び、ペルシア人とインド人の哲学を知りたいと、皇帝ゴルディアヌスのペルシア遠征に加わったそうです。',
          [['なぜアンモニオス先生に？', 'どの先生の講義にも満足できず、ふさぎこんでいたところを友人に連れていかれたそうです。話を聞くなり「探していたのはこの人だ」と言ったとか。'],
           ['遠征のあとは？', '皇帝がメソポタミアで亡くなり、やっとのことでアンティオキアへ逃れたと聞きました。四十歳でローマに落ち着いたそうです。']],
          {sex: 'm', skin: '#c99a72', hair: '#3a2c22', hairStyle: 'curly', beard: 'full', tunic: '#e6dfcf', len: 'ankle', belt: '#8a7a5a', mantle: {style: 'diag', color: '#efe9da'}, head: 'none', trim: null, trousers: null, boots: null, props: ['scroll']});
        talker(z, 'cynic', 'キュニコス派の老人 アンティオコス（創作）', 'pattig', spot(P.gymnasium[0] - 3, P.gymnasium[1] + 2),
          '持ち物か？ 二重に折った外套と、食べ物を入れる頭陀袋と、杖だけだ。ディオゲネスにならっている。',
          [['その外套で寒くない？', '夜はこれにくるまって眠る。ディオゲネスが外套を二重に折ったのも、それで眠るためだったというぞ。'],
           ['どこで暮らしているの？', 'どこでもだ。朝飯も、眠るのも、人と話すのも、場所を選ばん。これもディオゲネスのやり方さ。']],
          {sex: 'm', skin: '#a8754e', hair: '#6a625a', hairStyle: 'curly', beard: 'full', tunic: '#6d5c46', len: 'knee', belt: '#3a2a1c', mantle: {style: 'diag', color: '#5d4c3a'}, head: 'none', trim: null, trousers: null, boots: null, props: ['staff', 'satchel']});
        talker(z, 'christian_nurse', 'キリスト教徒の女 テオナ（創作）', 'pattig', spot(P.agorion[0] + 2, P.agorion[1] + 1),
          '疫病のとき、私たちの仲間は病人のそばを離れませんでした。看病していてうつり、亡くなった人も大勢います。',
          [['怖くなかった？', '怖かったです。それでも、ディオニュシオス司教の手紙には、兄弟たちが恐れずに病人を見舞ったと書かれています。'],
           ['ほかの人たちは？', '司教の手紙では、異教の人の多くは病人を見捨て、親しい人からも逃げて、死者を葬らずに置いたといいます。書いたのは私たちの側ですけれど。']],
          {sex: 'f', skin: '#b07f5a', hair: '#2a1c12', hairStyle: 'bun', beard: 'none', tunic: '#c9b58e', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'palla', color: '#7b5a48'}, head: 'veil', headCol: '#7b5a48', trim: null, trousers: null, boots: null, props: ['codex']});
        talker(z, 'christian_tanner', 'キリスト教徒の革なめし ペトロス（創作）', 'pattig', spot(P.mesonpedion[0] - 4, P.mesonpedion[1] + 4),
          '長官アエミリアヌスは、帝国を守る神々を拝めと司教に迫った。司教は「私たちは万物を造られた唯一の神を拝む」と答えたそうだ。',
          [['長官は何と？', '「神であるなら、生まれながらの神々といっしょに拝めばよいではないか」と言ったそうだ。司教は「ほかのものは拝まない」と答えた。'],
           ['あなたは怖くない？', '怖いさ。だから仕事場では黙って革をなめしている。それでも集まりには顔を出すよ。']],
          {sex: 'm', skin: '#9a6a48', hair: '#4a4038', hairStyle: 'short', beard: 'full', tunic: '#a08a66', len: 'knee', belt: '#4a3424', mantle: null, head: 'none', trim: null, trousers: null, boots: null, props: ['sack']});
        talker(z, 'manichaean', 'マニ教の聴聞者 ゾシモス（創作）', 'pattig', spot(P.agorion[0] - 5, P.agorion[1] - 2),
          'パポスという人から、神と物質、善と悪という二つの始まりの話を聞きました。そのあと、トマスという人も来たそうです。',
          [['どんな暮らしをしているの？', '教えを深く守る人たちは、命あるものを食べず、野菜で暮らし、結婚もしません。私はまだそこまでできないので、その人たちを支えています。'],
           ['どこで集まるの？', '家で、少人数で。この街では、私たちの教えはまだ新しいのです。']],
          {sex: 'm', skin: '#b88a62', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#d8cba8', len: 'knee', belt: '#6b4a2a', mantle: {style: 'diag', color: '#8a6e50'}, head: 'none', trim: null, trousers: null, boots: null, props: ['basket']});
        talker(z, 'mithraist', 'ニコポリスの兵士 ガイウス（創作）', 'pattig', spot(G.canopic[0] - 4, G.canopic[1] + 1),
          '東のニコポリスの陣営から来た。第二トラヤヌス軍団の兵だ。あそこの墓地には、仲間の墓石が並んでいる。',
          [['ミトラスを拝んでいるって本当？', '仲間うちの秘儀だから、多くは言えん。洞窟の聖所で、位が七つある。カラス、花婿、兵士、獅子、ペルシア人、太陽の使者、父。俺はまだ「兵士」だ。'],
           ['この街にも聖所はある？', 'あるさ。場所は言えんがね。']],
          {sex: 'm', skin: '#c08c64', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#c9b38c', len: 'knee', belt: '#2e2218', mantle: {style: 'cape', color: '#7a3b2a'}, boots: '#3a2a1e', head: 'none', trim: null, trousers: null, props: ['staff']});
        talker(z, 'glassworker', 'ガラス職人 アポロニオス（創作）', 'pattig', spot(P.emporium[0] + 5, P.emporium[1] + 3),
          'エジプトには、ガラスに向いた特別な土がある。これがなければ、色とりどりの手のこんだ細工はできないんだ。',
          [['ローマにも職人はいるの？', 'いるとも。向こうでは色のつけ方も作り方も工夫が進んで、ガラスの杯が銅貨一枚で買えるそうだ。'],
           ['どうやって覚えたの？', '父の窯のそばでさ。火の色の見方は、言葉より目で覚えるものだよ。']],
          {sex: 'm', skin: '#a8754e', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#b8865a', len: 'knee', belt: '#5a3a22', mantle: null, head: 'cap', headCol: '#8a6a4a', trim: null, trousers: null, boots: null, props: ['jar']});
        talker(z, 'merchant', '港の商人 ヘロン（創作）', 'pattig', spot(P.emporium[0] - 3, P.emporium[1] + 2),
          'この港から出ていく荷は、入ってくる荷より多い。出ていく船は重く、入ってくる船は軽いんだ。',
          [['どうしてわかるの？', 'ここかディカイアルケイアの港で、船の出入りを見ていればわかる。荷の重さは船の沈み方に出るからね。'],
           ['港はいつもにぎやか？', '毎日だよ。担ぐ者、量る者、帳面につける者で、波止場は朝からいっぱいだ。']],
          {sex: 'm', skin: '#c99a72', hair: '#3a2c22', hairStyle: 'short', beard: 'short', tunic: '#7b4a3a', len: 'ankle', belt: '#3a2a1c', mantle: {style: 'diag', color: '#d9c9a4'}, head: 'none', trim: null, trousers: null, boots: null, props: ['scroll']});
        rec3(P.mesonpedion[0] + 3, P.mesonpedion[1] + 3, 'people', '大都会の人びと', 'ディオドロス（17.52）は、自分がエジプトにいたとき、戸籍を管理する役人から、この街の自由人は30万人を超えると聞いたと書く。多くの人がこの街を文明世界で第一の都市と数えたともいう。この地図で通りを行き交う群衆の数と顔ぶれ（町人、哲学者、キリスト教徒、マニ教徒、ミトラス教を信じる兵士）は推定で、服装で宗教を見分けることはできない。マニ教の「選ばれた者」の白い衣と兵士の軍装も推定。', S.diod, '前1世紀の記述');
        rec3(P.museum[0] + 3, P.museum[1] - 4, 'philosophers', 'この街の哲学者', 'ポルピュリオス『プロティノス伝』3によれば、プロティノスはこの街でアンモニオスに11年学び、ペルシア人とインド人の哲学を知るため、ゴルディアヌス帝のペルシア遠征（242年ごろ）に加わった。キュニコス派の姿（二重に折った外套、頭陀袋、杖）は、ディオゲネス・ラエルティオス（6.22–23）が伝えるディオゲネスにならった。', S.porph, '4世紀初めの記述');
        rec3(P.agorion[0] + 4, P.agorion[1] + 3, 'christians', '疫病と信徒', 'エウセビオス『教会史』7.22に引かれたディオニュシオス司教の手紙は、疫病のとき信徒の多くが恐れずに病人を見舞い、看病してうつって死んだ者も多かったと書く。異教の人々は病人を見捨てたともいうが、信徒の側からの記述である。7.11には、長官アエミリアヌスが司教に神々を拝むよう迫った問答が記録されている。', S.eus7, '3世紀中葉の手紙（4世紀初めの書に引用）');
        rec3(P.agorion[0] - 6, P.agorion[1] + 1, 'manichaeans', 'マニの教えを伝えた人', 'リュコポリスのアレクサンドロス（300年ごろ）は、マニの教えを最初に伝えたのはパポスという人で、そのあとにトマスらが続いたと書く。教えを守る人々は命あるものを食べず、野菜で暮らし、結婚を避けるともいう。この街にいつ、どれほどのマニ教徒がいたかは分からず、ここに描く信徒は推定である。', S.alyc, '300年ごろの記述');
        rec3(G.canopic[0] - 6, G.canopic[1] - 1, 'mithras', 'ミトラスの秘儀', 'ヒエロニュムス（書簡107.2）は、ミトラスの洞窟の聖所と入信者の位の名を挙げる（カラス、花婿、兵士、獅子、ペルシア人、太陽の使者、父と読まれる）。ソクラテス・スコラスティコス（『教会史』3.2）によれば、4世紀のアレクサンドリアには長く放置されたミトラスの聖所があった。街の東のニコポリスには第二トラヤヌス軍団の陣営があり、3世紀の兵士の墓石が多く見つかっている。兵士とミトラス信仰を結びつけたのは推定。', S.jerome, '4世紀末の記述');
        // 2026-12-11 (6): the great grain ship at the quay of the Emporium, and the excavated cemeteries of the Necropolis
        rec3(79, 56, 'isis_ship', 'イシス号 — ルキアノスの穀物船', '2世紀の作家ルキアノスの対話『船』（5以下）では、エジプトから来た巨大な穀物船イシス号がピレウスの港に入り、人びとが見物に押しかける。長さ180フィート（約55 m）、幅はその4分の1より少し広く、甲板から船倉を通って船底までの深さは44フィート。帆柱は高く、大きな帆桁を前支索が支える。船尾はゆるやかに反って高く上がり、金色の飾りで終わる。舳先の両側には、船の名の女神イシスの像がある。絵が描かれ、上の帆は緋色。錨と巻き上げ機、船尾の船室が目を引き、乗組員は小さな軍隊のようで、アッティカの人びと全員を一年養えるほどの穀物を積んでいたという。船はファロスを出て、7日目にアカマス岬を見たと語られる。この波止場に停めた船は、その描写にならって作ったもの。ここにいたことと、細部の形と色は推定。', S.lucian, '2世紀の作品');
        rec3(6, 99, 'gabbari', 'ガッバリの墓地の発掘', '1996年、アレクサンドリア西部のガッバリで、カイロからの幹線道路を西の港へつなぐ高架道路の工事中に、地下の共同墓が次々に見つかり、工事は止まった。アレクサンドリア研究センター（CEAlex）が1997〜2000年に救済発掘を行った。ある区画（墓地4）では、地上の墓地2か所と、さまざまな形の地下墓（ヒュポゲイオン）9基があり、ヘレニズム後期からローマ後期までの230を超える埋葬が見つかった。この区画は初期ヘレニズム時代から7世紀まで使われていた。別の区画（墓地3）には、骨壺に納めた火葬の埋葬が49ある。祭壇のある中庭をもつ墓もあった。ここに並ぶ地下墓、建てた墓、墓碑の並ぶ墓地、庭、遺体の処理場の配置と形は推定。', S.gabbari, '1997〜2000年の発掘');
        // 2026-12-11 (7): the Serapeum and the Museum — records, people and three challengers (the debates of the game).
        // The people are invented except Diophantus (his dates are uncertain; some put him in the middle of the 3rd century).
        rec3(P.serapeum[0] + 6, P.serapeum[1] - 1, 'serapis_origin', 'セラピスの由来', 'タキトゥス『同時代史』4.83–84が伝えるエジプトの神官たちの話では、最初のプトレマイオス王の夢に若者が現れ、ポントスから自分の像を運べと命じた。エジプトの神官には分からず、エレウシスから招かれたエウモルピダイ家のティモテオスが、ポントスのシノペにユピテル・ディスの古い神殿があると突きとめた。シノペの王スキュドロテミスは3年ためらったが、像はやがてアレクサンドリアに着き、昔セラピスとイシスの小さな祠があったラコティスに、都にふさわしい大きさの神殿が建てられたという。タキトゥスは、プトレマイオス3世のときシリアのセレウキアから来た、あるいはメンフィスから来たという別の説も記す。セラピスはアスクレピオス、オシリス、ユピテル、そして多くの人にはディス（冥界の神）と同じ神とみなされた。', S.tacitus, '1〜2世紀の記述');
        rec3(P.serapeum[0] - 3, P.serapeum[1] + 3, 'serapis_statue', 'セラピスの像', 'アレクサンドリアのクレメンス『ギリシア人への勧め』4（200年ごろ）は、アテノドロスの話として、像はエジプト王セソストリスが命じ、アテナイの人とは別のブリュアクシスという工匠が作ったと伝える。金・銀・鉛・錫の削りくずに、サファイア・赤鉄鉱・エメラルド・トパーズなどエジプトの石を砕いて混ぜ、青い色で練ったので、像は黒ずんで見えたという。シノペの人びとが、飢饉のとき穀物を送ってくれたプトレマイオス・フィラデルフォスに冥界の神プルートーンの像を贈り、王がのちにラコティスと呼ばれた岬に据えたという話も記す。クレメンスはこれらを、像が人の手で作られたものだと示すために引いている。この地図に像は描いていない。', S.clement, '200年ごろの記述');
        rec3(P.serapeum[0] + 2, P.serapeum[1] + 3, 'serapeum_ammianus', 'セラペイオンの壮麗さと書庫', 'アンミアヌス・マルケリヌス『歴史』22.16.12は、セラペイオンを、高い屋根、広い列柱の広間、息づくかのような彫像で飾られた神殿と書き、ローマのカピトリウムの次に、世界でこれより壮麗なものはないとする。22.16.13は、そこに計り知れない価値の書庫があったと述べ、プトレマイオス家の王たちが集めた70万巻がカエサルのアレクサンドリア戦争で焼けたと記す（ローブ版の注は、被害は大きく誇張されており、二つの書庫を取り違えているとする）。22.16.17–18は、4世紀後半にもこの街で学問は絶えず、医術は日々豊かになり、アレクサンドリアで学んだと言えば医者の腕の保証になると書く。アンミアヌスは4世紀後半の人で、旅の時代より100年あまり後の記述である。', S.ammian, '4世紀後半の記述');
        rec3(P.serapeum[0] + 4, P.serapeum[1] + 2, 'serapeum_plan', 'セラペイオンの姿', 'PAThs のまとめ（マッケンジー、ギブソン、レイエス2004年などによる）では、ローマ時代のセラペイオンは街でただ一つの丘の上にあり、列柱の中庭は長さ約205.70 m、幅約105.55 m。北・東・南の三方に高さ約7 mの灰色花崗岩の柱が二列に並び、東の中央に門（プロピュロン）があった。神殿は約21 × 31 mで、赤い花崗岩の柱が正面に6本、ほかの面に8本。入口の前に10.58 × 10.42 mの池が3世紀の初めに造られた。後期古代の史料は百段ほどの大階段を伝える。マッケンジーほか（R・ピアースの紹介）は、入口を入って右手に神殿、左手に南の建物、地下の通路を伝える。この地図では中庭を南北に長く、神殿を北の部分に南向きに置き、階段は16段に減らした。向き・高さ・池と像の位置は推定。3世紀の終わりに加わる大柱（いわゆるポンペイウスの柱）は描かない。神域の中は、大階段から上って実寸で歩ける。', S.paths, '2〜3世紀の再建');
        rec3(P.serapeum[0] - 1, P.serapeum[1] - 3, 'serapeum_nilometer', 'セラペイオンのナイロメーター', 'マッケンジーほか（2004年、111頁）によれば、セラペイオンにはナイルの増水の高さを測るナイロメーターがあり、階段で下りるようになっていた（R・ティッセンの論文の要約による）。この地図の入口と階段の位置・形は推定。', S.nilometer, '発掘にもとづく復元');
        rec3(P.museum[0] + 3, P.museum[1] + 3, 'mouseion_strabo', 'ムセイオン', 'ストラボン『地理書』17.1.8によれば、ムセイオンは王宮の一部で、散歩道（ペリパトス）、座席のあるエクセドラ、そしてムセイオンに属する学者たちが食事を共にする大きな家をもつ。この集まりは財産を共有し、ムセイオンをつかさどる神官がいる。神官はかつて王たちが任じ、今はカエサル（皇帝）が任じる。この地図の散歩道・エクセドラ・大広間の形と配置、ムーサたちの小さな祠、書庫の建物は推定。書庫が3世紀にどこにあり、どれほどの書物があったかを伝える同時代の史料は見つかっていない。', S.strabo, '前1世紀末の記述');
        rec3(P.museum[0] - 3, P.museum[1] + 3, 'mouseion_hadrian', 'ハドリアヌス帝の問い', '『ヒストリア・アウグスタ』「ハドリアヌス伝」20.2によれば、ハドリアヌス帝はアレクサンドリアのムセイオンで教師たちに多くの問いを出し、出した問いに自分で答えた。同じ伝記は、帝が学芸の教師たちに名誉と富を与えながら、問いで悩ませたとも書く。この伝記集は4世紀末ごろの成立と考えられ、2世紀前半の出来事を伝える。', S.hadrian, '4世紀末ごろの伝記');
        rec3(P.museum[0] + 1, P.museum[1] - 3, 'mouseion_caracalla', 'カラカラ帝とアリストテレス派', 'カッシウス・ディオ『ローマ史』78.7.3によれば、カラカラ帝はアリストテレス派と呼ばれる哲学者を激しく憎み、その書物を焼こうとまで望んだ。アリストテレスがアレクサンドロス大王の死にかかわったと考えたからで、アレクサンドリアでの彼らの共同の食事と、ほかの特権を取り上げた。215年の終わりには、自分をあざけったアレクサンドリアの人びとを罰し、商人を除く外国人を街から追い出した（78.23.2）。ディオはムセイオンの外国人学者が追われたとは書いておらず、それは後の研究者の推測である。', S.dio, '3世紀前半の記述');
        talker(z, 'serapis_pilgrim', 'セラピスに願をかける女 タイス（創作）', 'pattig', spot(P.serapeum[0] + 5, P.serapeum[1] + 2),
          '目の病が治るように、セラピスさまに願をかけに来たの。昔、ウェスパシアヌス帝がこの街で、目の見えない人の目に唾をつけて治したって聞いたわ。',
          [['その人はどうして皇帝のところへ？', 'セラピスさまのお告げに従ったんですって。タキトゥスという人の本にも、この街の人はどの神よりもセラピスを敬う、と書いてあるそうよ。'],
           ['あの丘の上が神域？', 'そう。東の長い階段を上ると、壁と列柱に囲まれた広い庭に出るの。右手に神殿があるわ。']],
          {sex: 'f', skin: '#b07f5a', hair: '#2a1c12', hairStyle: 'bun', beard: 'none', tunic: '#b5654a', len: 'ankle', belt: '#5a3a22', mantle: {style: 'palla', color: '#d8cba8'}, head: 'veil', headCol: '#d8cba8', props: ['basket']});
        talker(z, 'serapeum_keeper', '神域の番人 ホロス（創作）', 'pattig', spot(P.serapeum[0] + 4, P.serapeum[1] - 2),
          '神殿の像は人の手で作ったものではない、と言う人もいる。わしは毎朝、この階段を掃いているだけだがね。',
          [['像はどこから来たの？', '黒海のシノペから運ばれたという話がいちばんよく知られている。シリアのセレウキアからだ、メンフィスからだ、と言う者もいる。話はひとつではない。'],
           ['像の色は？', '黒ずんだ青だ。金や銀の削りくずに砕いた宝石を混ぜて練ったからだ、という話を聞いたことがある。'],
           ['地下には何がある？', '通路がある。神域の下を通っているが、入ってはいけない所もある。']],
          {sex: 'm', skin: '#9a6a48', hair: '#3a2c22', hairStyle: 'short', beard: 'short', tunic: '#d9cfb8', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: ['staff']});
        talker(z, 'mouseion_grammarian', 'ムセイオンの文法家 アポロドロス（創作）', 'pattig', spot(P.museum[0] + 4, P.museum[1] + 1),
          '会員は大広間で食事を共にし、散歩道で議論し、エクセドラに座って話を聞く。ストラボンが書いた頃から、ここの暮らしはあまり変わらない。',
          [['だれがムセイオンを治めているの？', 'ムセイオンをつかさどる神官だ。昔は王が任じたが、今は皇帝が任じる。'],
           ['書物はどこにあるの？', 'それを聞かれるのがいちばん困る。昔の大図書館の話はよく聞くし、カエサルの戦で焼けたとも言われる。今どれだけの巻物がどこにあるか、確かなことは言えないのだ。'],
           ['皇帝も来るの？', 'ハドリアヌス帝は、ここで教師たちに次々と問いを出し、自分で答えて帰られたそうだ。カラカラ帝は逆に、アリストテレス派の共同の食事を取り上げてしまった。']],
          {sex: 'm', skin: '#c99a72', hair: '#4a4038', hairStyle: 'short', beard: 'full', tunic: '#e6dfcf', len: 'ankle', belt: '#8a7a5a', mantle: {style: 'diag', color: '#e2d8c2'}, head: 'none', props: ['scroll']});
        talker(z, 'medical_student', '医術を学ぶ若者 イアトロクレス（創作）', 'pattig', spot(P.museum[0] - 4, P.museum[1] - 1),
          '医術を学びにペルガモンから来た。アレクサンドリアで学んだと言えば、それだけで腕を信じてもらえるからね。',
          [['何を学んでいるの？', '先生について病人を診て、書物を読み、薬の配合を覚えている。覚えることばかりだ。'],
           ['ムセイオンの学者と話すことは？', 'ときどき散歩道で聞き耳を立てるよ。でも議論が長すぎて、病人を待たせるわけにはいかない。']],
          {sex: 'm', skin: '#c08c64', hair: '#2a1c12', hairStyle: 'curly', beard: 'none', tunic: '#cfc3a8', len: 'knee', belt: '#5a3a22', mantle: {style: 'diag', color: '#8a7a5a'}, head: 'none', props: ['satchel']});
        challenger({
          id: 'polis_serapis_priest', name: 'セラピスの神官 ペテシリス（創作）', role: 'セラペイオンの神官（創作の人物）', city: 'alexandria', sprite: 'egyptian_priest', portrait: 'priest', rank: 'I', level: 20,
          label: 'セラペイオンの試問', accolade: '丘の上の神域', type: 'セラピスの祭祀', playerType: '伝承', theme: 'セラピスの由来と像',
          intro: '神域に上る前に、この神がどこから来たのかを言ってみなさい。',
          stance: 'セラピスの由来と像について、タキトゥス・プルタルコス・クレメンスの伝えを比べる。',
          evidence: 'タキトゥス『同時代史』4.83–84はプトレマイオス1世の夢とシノペからの像の到来を、プルタルコス『イシスとオシリスについて』28はティモテオスとマネトーの判断を、クレメンス『ギリシア人への勧め』4は像の材料と色を伝える。',
          sources: [S.tacitus, S.plutarch, S.clement],
          questions: [
            {src: 0, q: 'タキトゥスによれば、プトレマイオス王が夢で運べと命じられた像は、どこの町にあった？', choices: ['黒海のシノペ', 'ナイル上流のテーベ', 'クレタのクノッソス'], answer: 0, hint: 'ポントスの町です。',
             explanation: 'タキトゥス『同時代史』4.83–84では、エレウシスから招かれたティモテオスが、ポントスのシノペにユピテル・ディスの神殿があると突きとめた。シノペの王は3年ためらったが、像はやがてアレクサンドリアへ運ばれたとされる。', label: 'タキトゥス『同時代史』4.83–84', speech: '夢のお告げをだれが解いたかも、覚えているかな。'},
            {src: 1, q: 'プルタルコスによれば、運ばれてきた像をプルートーンの像だと判断した手がかりは？', choices: ['像のそばのケルベロスと蛇', '台座に刻まれた王の名', '像が手にした麦の穂'], answer: 0, hint: '冥界にかかわる生き物です。',
             explanation: 'プルタルコス『イシスとオシリスについて』28によれば、聖法の解釈者ティモテオスとセベンニュトスのマネトーらは、ケルベロスと蛇からプルートーンの像と考え、セラピスにほかならないと王を納得させた。', label: 'プルタルコス『イシスとオシリスについて』28', speech: 'エジプトの神官とギリシアの祭司が、ともに像を見たのだ。'},
            {src: 2, q: 'クレメンスが伝えるアテノドロスの話では、像が黒ずんで見えたのはなぜ？', choices: ['金属の削りくずと砕いた石を、青い色で練り合わせたから', '長い年月、香の煙にいぶされたから', '黒い玄武岩から彫り出したから'], answer: 0, hint: '材料と色の話です。',
             explanation: 'クレメンス『ギリシア人への勧め』4は、アテノドロスの話として、金・銀・鉛・錫の削りくずとエジプトの石を砕いて混ぜ、青い色で練ったため像が黒ずんで見えたと伝える。クレメンスは、像が人の手で作られたことを示すためにこの話を引く。', label: 'クレメンス『ギリシア人への勧め』4', speech: '像を見た者はみな、その色を語る。'}],
          scene: {opening: '東の階段の下で、亜麻布をまとった神官が手を上げた。\n\n「セラピスの神域へようこそ。上る前に、この神がどこから来たのかを確かめておきたい。」',
            choices: [{id: 'origin', label: 'セラピスはどこから来たの？', reply: 'シノペから運ばれたという話が知られている。だが、セレウキアからだ、メンフィスからだと言う者もいる。', trust: 1},
              {id: 'statue', label: '神殿の像はどんな姿？', reply: 'ケルベロスと蛇が像のそばにいる、とプルタルコスは書いている。色は黒ずんだ青だと言われる。', trust: 2},
              {id: 'pass', label: '上へ行かせてほしい。', reply: '問いに答えられれば、それでよい。三つだけだ。', trust: 1}],
            closing: '三つ問おう。夢と、像と、その色だ。'}
        }, z, spot(P.serapeum[0] + 6, P.serapeum[1] + 1));
        challenger({
          id: 'polis_mouseion_member', name: 'ムセイオンの会員 ヘルモゲネス（創作）', role: 'ムセイオンで食事を共にする学者（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 21,
          label: 'ムセイオンの試問', accolade: '散歩道の議論', type: 'ムセイオンの学問', playerType: '釈義', theme: 'ムセイオンの制度と皇帝',
          intro: '散歩道で議論したいなら、まずこの学園がどういう所かを答えてもらおう。',
          stance: 'ムセイオンの制度と、皇帝たちとのかかわりを、ストラボン・『ヒストリア・アウグスタ』・ディオから確かめる。',
          evidence: 'ストラボン『地理書』17.1.8はムセイオンの建物と制度を、『ヒストリア・アウグスタ』「ハドリアヌス伝」20.2はハドリアヌス帝の訪問を、カッシウス・ディオ『ローマ史』78.7.3はカラカラ帝によるアリストテレス派の特権の廃止を伝える。',
          sources: [S.strabo, S.hadrian, S.dio],
          questions: [
            {src: 0, q: 'ストラボンが挙げる、ムセイオンにあるものの組み合わせは？', choices: ['散歩道・座席のあるエクセドラ・会員が食事を共にする大きな家', '競技場・浴場・劇場', '灯台・船倉・波止場'], answer: 0, hint: '歩く所、座る所、食べる所です。',
             explanation: 'ストラボン17.1.8によれば、ムセイオンは王宮の一部で、散歩道、座席のあるエクセドラ、学者たちが食事を共にする大きな家をもつ。会員は財産を共有し、ムセイオンをつかさどる神官は今はカエサルが任じる。', label: 'ストラボン『地理書』17.1.8', speech: 'ここで暮らす者は、食卓も財産も分け合う。'},
            {src: 1, q: '「ハドリアヌス伝」によれば、ハドリアヌス帝はムセイオンで何をした？', choices: ['教師たちに多くの問いを出し、自分で答えた', '新しい書庫を建てて書物を寄進した', '会員を全員入れ替えた'], answer: 0, hint: '問いを出したのは誰で、答えたのは誰でしょう。',
             explanation: '『ヒストリア・アウグスタ』「ハドリアヌス伝」20.2によれば、ハドリアヌス帝はアレクサンドリアのムセイオンで教師たちに多くの問いを出し、出した問いに自分で答えた。この伝記集は4世紀末ごろの成立と考えられている。', label: '『ヒストリア・アウグスタ』「ハドリアヌス伝」20.2', speech: '問いを出すのは、皇帝の楽しみらしい。'},
            {src: 2, q: 'カッシウス・ディオによれば、カラカラ帝がアレクサンドリアでアリストテレス派の哲学者から取り上げたものは？', choices: ['共同の食事とほかの特権', 'ローマ市民権', '散歩道を歩く権利'], answer: 0, hint: '大広間で毎日行われていたことです。',
             explanation: 'ディオ『ローマ史』78.7.3によれば、カラカラ帝はアリストテレスがアレクサンドロス大王の死にかかわったと考えてアリストテレス派を憎み、アレクサンドリアでの共同の食事とほかの特権を取り上げた。', label: 'カッシウス・ディオ『ローマ史』78.7.3', speech: '皇帝の好き嫌いで、学者の暮らしは変わる。'}],
          scene: {opening: 'エクセドラの石の座席から、巻物を膝にのせた男が立ち上がった。\n\n「新しい顔だね。散歩道で議論したいのなら、この学園のことを少し知っておいてもらおう。」',
            choices: [{id: 'life', label: 'ここではどう暮らしているの？', reply: '大広間で食事を共にし、散歩道で議論し、ここで話を聞く。財産は皆のものだ。', trust: 1},
              {id: 'books', label: '書物はどこにあるの？', reply: '昔の大図書館の話はよく聞く。だが、今どこにどれだけあるか、確かなことを言える者はいない。', trust: 2},
              {id: 'pass', label: '議論に加えてほしい。', reply: 'では三つ問おう。建物と、二人の皇帝のことだ。', trust: 1}],
            closing: '答えられたら、散歩道で続きを話そう。'}
        }, z, spot(P.museum[0] + 1, P.museum[1] + 4));
        challenger({
          id: 'polis_diophantus', name: '算術家 ディオファントス', role: '『算術』の著者（年代は不確か）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'III', level: 22, fictional: false,
          period: '年代は不確か（3世紀中葉とする説がある）',
          label: '算術の試問', accolade: '数の謎解き', type: '算術', playerType: '図像', theme: '数と年代',
          intro: '数の問いなら、ごまかしはきかない。まず、私の生涯の長さを当ててみなさい。',
          stance: '数を正しく扱い、確かな手がかりから年代を限る。',
          evidence: 'セント・アンドルーズ大学の MacTutor の伝記によれば、ディオファントスは『算術』13巻を書き、6巻がギリシア語で伝わるとされてきた。年代はヒュプシクレスより後、テオンより前で、3世紀中葉とする説がある。生涯を分数で語る謎の詩は後代の『ギリシア詞華集』に収められ、細部は創作かもしれない。この地図でアレクサンドリアの広場にいるのは、ゲームのための設定である。',
          sources: [S.diophantus],
          questions: [
            {src: 0, q: 'ある人の少年時代は生涯の6分の1、さらに12分の1でひげが生え、さらに7分の1で結婚し、その5年後に息子が生まれた。息子は父の生涯の半分を生き、父は息子の死の4年後に死んだ。父は何歳まで生きた？', choices: ['84歳', '72歳', '96歳'], answer: 0, hint: 'x/6 + x/12 + x/7 + 5 + x/2 + 4 = x を解きます。',
             explanation: '『ギリシア詞華集』に収められた謎の詩では、x/6 + x/12 + x/7 + 5 + x/2 + 4 = x から x = 84 となる。MacTutor は、この話の細部は創作かもしれないと注意している。', label: '『ギリシア詞華集』の謎（MacTutor による）', speech: '分数を足し合わせ、残りを数えなさい。'},
            {src: 0, q: 'ディオファントスの『算術』は、もとは何巻あった？', choices: ['13巻', '6巻', '24巻'], answer: 0, hint: 'ギリシア語で残るのは、そのうちの一部です。',
             explanation: 'MacTutor によれば、『算術』はもと13巻で、ギリシア語で残るのは6巻（約130の問題）とされてきた。アラビア語の写本に第4〜7巻とされるものがある。', label: 'MacTutor「アレクサンドリアのディオファントス」', speech: '残った巻と、失われた巻を区別しなさい。'},
            {src: 0, q: 'ディオファントスがヒュプシクレスの定義を引いていることから、何がわかる？', choices: ['前150年ごろより後に書いたこと', 'ローマ皇帝に仕えたこと', '300年より前に死んだこと'], answer: 0, hint: '引用する人は、引用される人より後の人です。',
             explanation: 'MacTutor によれば、ディオファントスはヒュプシクレスの多角数の定義を引くので前150年ごろより後、テオンが彼を引くので350年ごろより前の人である。3世紀中葉とする説は、11世紀のプセロスの手紙がアナトリオスに触れることに拠るが、異論もある。', label: 'MacTutor「アレクサンドリアのディオファントス」', speech: '年代は、確かな手がかりから狭めていくものだ。'}],
          scene: {opening: '広場の隅で、蝋板に数を書きつけていた男が顔を上げた。\n\n「ディオファントスだ。数の問いなら、ごまかしはきかないよ。」',
            choices: [{id: 'work', label: '何を書いているの？', reply: '数の問題を集めた本だ。いくつかの数の和や積がわかっているとき、もとの数を求める。', trust: 1},
              {id: 'age', label: 'あなたはいつの人？', reply: 'さあ、後の人がいろいろ言うだろう。私の生涯を分数で語る詩まで作られるかもしれない。', trust: 2},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つ出そう。私の年齢と、本の巻数と、年代の決め方だ。', trust: 1}],
            closing: '解けたら、続きはまた蝋板の上で。'}
        }, z, spot(P.museum[0] - 5, P.museum[1] + 3));
        // ---- 2026-12-11 (8): the precinct of Serapis on its hill, walked at true size (1.85 m a tile), entered from the
        // whole city by the great stair. The measures are those given by PAThs (Sacri Lapides Aegypti, after McKenzie,
        // Gibson & Reyes 2004 and Pensabene 1993) for the Roman precinct: a colonnaded court of about 205.70 x 105.55 m,
        // grey granite columns about 7 m high in a double row on the north, east and south sides, a central propylon on the
        // east, the temple of about 21 x 31 m with six red granite columns across the front and eight on the other sides, a
        // square pool of 10.58 x 10.42 m before the entrance (early 3rd century), a south building of 24.60 x 27.50 m and the
        // shrine of Harpocrates (8.80 x 5.00 m, Ptolemy IV) against the east side of the temple. Rooms for books within the
        // colonnade (Aphthonius), on the west side (McKenzie et al., as summarised by the Encyclopaedia Romana). Estimates:
        // the court long from north to south; the temple in the northern part facing south (the stair approached it from
        // the side, Aphthonius); the heights of the temple and of the walls; the number of the rooms; the places of the
        // pool, the Nilometer, the well of the cistern and the statues; the forms of the statues and of the shrine.
        const SZ = 'alexandria_serapeum_court', SW = 69, SH = 115;
        const courtScope = '中庭（約205.70 × 105.55 m）・列柱・神殿（約21 × 31 m、正面6本・ほかの面8本の柱）・池（10.58 × 10.42 m）・南の建物（24.60 × 27.50 m）・ハルポクラテスの祠（8.80 × 5.00 m）の寸法は、PAThs のまとめ（マッケンジーほか2004年などによる）に従い、1マス1.85 mで置きました。中庭を南北に長くとったこと、神殿の位置と向き（北の部分に南向き）、神殿の柱と壁の高さ、西の書物の部屋の数と仕切り、池・ナイロメーター・貯水槽の井戸・像の位置、像と祠の姿は推定です。3世紀の終わりの大柱（いわゆるポンペイウスの柱）は旅より後のものなので描きません。';
        const court = (() => {
          const g = []; for (let y = 0; y < SH; y++) g.push(Array(SW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(3, 3, 57, 111, '.');                                   // the court inside the wall (x 2 and 58, y 2 and 112)
          fill(58, 55, 58, 59, '.'); fill(59, 50, 63, 64, '.');       // the gate in the east wall and the landing at the top of the stair
          for (const y of [54, 56, 58, 60]) set(60, y, 'L');           // the four columns of the propylon
          // the rooms on the west: a front wall (x 9) with a door to each room, partitions every 9 tiles, a row of columns (x 11)
          const rooms = [];
          for (let k = 0; k < 12; k++) { const a = 3 + 9 * k, b = a + 7; rooms.push([a, b]); }
          fill(9, 3, 9, 111, 'L'); for (let k = 1; k < 12; k++) fill(3, 2 + 9 * k, 8, 2 + 9 * k, 'L'); fill(3, 111, 8, 111, 'L');
          for (const [a] of rooms) set(9, a + 4, '.');
          for (let y = 5; y <= 109; y += 2) set(11, y, 'L');
          // the double colonnades on the north, east and south
          for (let x = 13; x <= 55; x += 2) for (const y of [5, 8, 106, 109]) set(x, y, 'L');
          for (let y = 5; y <= 109; y += 2) if (y < 53 || y > 61) { set(52, y, 'L'); set(55, y, 'L'); }
          // the temple: six columns front and back, eight on each side; the cella with its door on the south; the statue
          for (const x of [25, 27, 29, 31, 33, 35]) { set(x, 18, 'L'); set(x, 34, 'L'); }
          for (const y of [18, 20, 23, 25, 27, 29, 32, 34]) { set(25, y, 'L'); set(35, y, 'L'); }
          fill(27, 20, 27, 31, 'L'); fill(33, 20, 33, 31, 'L'); fill(27, 20, 33, 20, 'L'); fill(27, 31, 28, 31, 'L'); fill(32, 31, 33, 31, 'L');
          fill(28, 21, 32, 30, 'L');                                   // the cella: a room of its own (alexandria_serapeum_cella)
          set(30, 39, 'L');                                            // the altar
          fill(37, 24, 41, 26, 'L');                                   // the shrine of Harpocrates
          fill(38, 36, 39, 37, 'L');                                   // the way down to the passages
          fill(45, 54, 50, 59, 'L');                                   // the pool
          fill(22, 86, 34, 100, 'L');                                  // the south building
          fill(44, 92, 46, 95, 'L');                                   // the Nilometer
          set(40, 70, 'L');                                            // the well of the cistern
          for (const [x, y] of [[20, 48], [40, 46], [20, 76], [40, 80]]) set(x, y, 'L');   // statues on bases
          for (const k of [0, 11]) set(4, rooms[k][0] + 4, 'L');      // a statue in each of the two shrines among the rooms
          return {rows: g.map(r => r.join('')), rooms};
        })();
        const SC = {id: SZ, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'セラペイオン — セラピスの神域', shortTitle: 'セラペイオン — セラピスの神域', sub: '発掘の寸法にもとづく実寸の神域（1マス1.85 m）', badgeType: 'セラペイオン', theme: city.theme,
          grid: court.rows, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.8, wallH: 4.3, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#ddd2bb', wall2: '#cfc2a6', band: '#bba98a', floor: '#dcd3bf', floor2: '#d2c8b2'}, districtDoors: [], crowdR: 30, crowdMax: 50,
          hint: '東の大階段の上の門（プロピュロン）から入ると、すぐ内側に池があります。北に南を向いたセラピスの神殿、その東にハルポクラテスの小さな祠、南に用途の分からない南の建物。北・東・南は二列の列柱、西の列柱の奥は書物の部屋です。門の外の階段から街の全図へ下りられ、階段の南の脇道から地下墓へ行けます。',
          siteScope: courtScope, historyNote: courtScope, loreKind: 'セラペイオンの記録', siteArtwork: null};
        INTERIOR_ZONES[SZ] = SC;
        // the cella of the temple: a room of its own (entered by the door on the south), with the statue; drawn as the
        // other rooms of the game, without its roof. 5 x 10 tiles inside (about 9 x 18 m; the inner size is an estimate)
        const SZC = 'alexandria_serapeum_cella';
        const SCC = {id: SZC, parentZone: SZ, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true, mergeWalls: true,
          title: 'セラピスの神殿 — 神室', shortTitle: 'セラピスの神殿 — 神室', sub: '像の納められた奥の間（1マス1.85 m）', badgeType: 'セラペイオン', theme: city.theme,
          grid: ['LLLLLLL', 'LLLLLLL', 'LLLLLLL', 'LLLLLLL', 'L.....L', 'L.....L', 'L.....L', 'L.....L', 'L.....L', 'L.....L', 'L.....L', 'LL:::LL'],
          landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 2.4, wallH: 2.4, camPitch: .9, camDist: 15,
          archOverrides: {wall: '#cbbd9f', wall2: '#bfae8c', band: '#6f5a3e', floor: '#b8ab92', floor2: '#ad9f85'}, districtDoors: [],
          hint: '神殿の奥の間です。下の戸口から中庭へ戻れます。像の姿・大きさ・色は、ルフィヌスとクレメンスとプルタルコスの記述と推定によります。像が見えるように、壁は途中の高さで切って描いています。',
          siteScope: courtScope, historyNote: courtScope, loreKind: 'セラペイオンの記録', siteArtwork: null};
        INTERIOR_ZONES[SZC] = SCC;
        for (const x of [2, 3, 4]) SCC.districtDoors.push({x, y: 11, target: SZ, title: 'セラペイオン — セラピスの神域', label: '神殿の前へ出る', spawn: {x: 30, y: 33}});
        for (const [x, y] of [[1, 4], [5, 4], [1, 10], [5, 10]]) prop(SCC, x, y, 'lamp', '灯火');
        // the way down: to the door of the Serapeum on the whole city (beside it, on the street), and to the catacombs
        for (const y of [55, 56, 57, 58, 59]) SC.districtDoors.push({x: 63, y, target: ZID, title: 'アレクサンドリア — 街の全図', label: '大階段を下りて街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === SZ); if (!d) return z.spawn;
          for (const [a, b] of [[1, 0], [0, 1], [0, -1], [-1, 0]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        for (const x of [29, 30, 31]) SC.districtDoors.push({x, y: 31, target: SZC, title: 'セラピスの神殿 — 神室', label: '神殿の奥の間に入る', spawn: {x: 3, y: 9}});
        SC.districtDoors.push({x: 63, y: 63, target: 'alex_shoqafa', title: 'コム・エル＝シュカーファの地下墓', label: '丘の南西の道を地下墓へ下りる', spawn: {x: 1, y: 5}});
        // the records of the precinct
        lore(SC, 'plan', 44, 57, 'stoneblock', 'ローマ時代の神域', 'PAThs のまとめによれば、ローマ時代の列柱の中庭は長さ約205.70 m、幅約105.55 m。北・東・南の三方に、高さ約7 mの灰色花崗岩の柱が二列に並んだ。東には、ヘレニズム時代の二つの入口に代わって中央の門（プロピュロン）が造られた。再建の時期はハドリアヌス帝の時代とセウェルス朝の時代の説に分かれ、古代の著述家は、おそらくコンモドゥス帝の時代の火事を伝える。この地図では中庭を南北に長くとったが、その向きは推定。', S.paths, '2〜3世紀の再建');
        lore(SC, 'temple', 30, 37, 'stoneblock', 'セラピスの神殿', 'PAThs のまとめでは、ローマ時代の神殿は約21 × 31 m。正面に赤い花崗岩の柱6本、ほかの面に8本が立ち、柱礎はアッティカ式、柱頭はコリントス式。マッケンジーほか（2004年、R・ピアースの紹介）は、入口を入って右手に古典様式の神殿があり、木のセラピス像が納められていたとする。4世紀のアフトニオスは、階段は神殿の軸の正面からでなく横から近づくと書く。この地図では神殿を北の部分に南向きに置いたが、向き・柱と壁の高さは推定。', S.paths, '2〜3世紀の再建');
        lore(SCC, 'statue_rufinus', 1, 8, 'relief', '神殿の像（後の時代の記述）', '402年に書いたルフィヌス『教会史』11.23は、神殿のセラピス像が大きく、右手が一方の壁に、左手がもう一方の壁に届いていたと伝え、あらゆる金属と木で作られたと言われていたと記す。神室の内壁は金の板で覆い、その上を銀、さらに青銅で覆っていたと信じられていたという。いずれも391年に壊される前の像についての、旅より後の時代の記述。像の姿（座った姿、頭の上の籠、そばの三つ頭の犬と蛇）と色は、ほかの記録（クレメンス、プルタルコス）と推定による。', S.rufinus, '402年の記述');
        lore(SCC, 'statue_clement', 5, 8, 'relief', '像の色と材料', 'アレクサンドリアのクレメンス『ギリシア人への勧め』4（200年ごろ）は、アテノドロスの話として、像の工匠が金・銀・鉛・錫の削りくずとエジプトの宝石を混ぜ、青い色で練り合わせたので、像は黒ずんで見えたと伝える。この地図の像の色は、この記述にならった推定。', S.clement, '200年ごろの記述');
        lore(SC, 'harpocrates', 39, 28, 'stoneblock', 'ハルポクラテスの祠', 'PAThs のまとめによれば、プトレマイオス4世の時代に、幼い神ハルポクラテス（ホルス）の小さな神殿（8.80 × 5.00 m）がセラピス神殿の東側に接して建てられた。3世紀にもこの姿で残っていたかは確かめられない。祠の形と色は推定。', S.paths, '前3世紀末');
        lore(SC, 'pool', 48, 61, 'stoneblock', '入口の前の池', 'PAThs のまとめによれば、入口の前に10.58 × 10.42 mのほぼ正方形の池があり、3世紀の初めに造られた。2世紀には大きな貯水槽も造られた。マッケンジーほか（R・ピアースの紹介）は、入口の内側に何らかの池があったとする。池の縁の形と水の深さは推定。', S.paths, '3世紀初め');
        lore(SC, 'library', 5, 13, 'shelf', '神域の書物', 'テルトゥリアヌス『護教論』18（197年ごろ）は、プトレマイオス・フィラデルフォスがファレロンのデメトリオスの勧めで書物を集め、ユダヤ人の72人の訳者がヘブライ語の書をギリシア語に訳したと述べ、今日もセラピスの神殿で、プトレマイオスの書庫がヘブライ語の原本とともに見られると書く。4世紀のアフトニオスは、列柱の内側に造られた部屋が書物の置き場とされ、学ぶ者に開かれていたと書く。部屋の数と並び、書架の形は推定。', S.tertullian, '2世紀末の記述');
        lore(SC, 'aphthonius', 5, 27, 'shelf', '列柱の内側の部屋', 'アフトニオス『プロギュムナスマタ』12は、アレクサンドリアの「アクロポリス」（セラペイオン）を、中央の中庭を列柱が四方から囲む空の長方形として描き、列柱の内側に造られた部屋の一部は書物の置き場、一部は昔から神々をまつる場所だったと書く。百段ほどの大階段は、神殿にその軸の正面からでなく横から近づいた。4世紀後半、壊される前の姿の記述。百科事典ロマーナの紹介は、マッケンジーほかにならい、書物の部屋を中庭の西（とおそらく南）に置く。', S.aphthonius, '4世紀後半の記述');
        lore(SC, 'south', 28, 102, 'stoneblock', '南の建物', 'マッケンジーほか（R・ピアースの紹介）は、入口から見て左手に、姿も用途もはっきりしない「南の建物」があったとする。PAThs のまとめは、南に24.60 × 27.50 mの長方形の建物を挙げる。この地図の建物の高さと屋根、戸口は推定。', S.paths, 'ヘレニズム時代の基礎');
        lore(SC, 'passages', 40, 38, 'stoneblock', '地下の通路', 'マッケンジーほか（R・ピアースの紹介）によれば、神殿の入口の近くに地下の通路への入口があり、通路は今も残る。下りる口の形は推定で、通路には入れない。', S.pearse, '発掘にもとづく復元');
        lore(SC, 'nilometer', 45, 96, 'stoneblock', 'ナイロメーター', 'マッケンジーほか（2004年、111頁。R・ティッセンの論文の要約による）によれば、セラペイオンには階段で下りるナイロメーターがあった。この地図の位置と形は推定。', S.nilometer, '発掘にもとづく復元');
        lore(SC, 'rowe', 13, 58, 'stoneblock', '北へ広げられた神域', 'ロウの発掘報告（1946年）によれば、プトレマイオス朝の神域は173.70 × 77.00 mで、ローマ時代に北へ32 m広げられた。灰色の花崗岩の列柱は高さ7.10〜7.15 m。神殿は181年の火事の後に建て直され、217年ごろまでに完成したとされる。この地図の中庭を南北に長くとったのは、北へ広げられたというこの報告にならったもので、205.70 mの長さとも合う。', S.rowe, '2〜3世紀の再建');
        lore(SC, 'ammianus', 41, 71, 'stoneblock', '列柱の広間と像', 'アンミアヌス・マルケリヌス『歴史』22.16.12は、セラペイオンを、高い屋根、広い列柱の広間、息づくかのような彫像で飾られた神殿と書き、ローマのカピトリウムの次に壮麗だとする。4世紀の記述。この地図の像の数と位置は推定。', S.ammian, '4世紀の記述');
        // the people of the precinct (invented)
        talker(SC, 'temple_warden', '神殿の番をする神官 パシス（創作）', 'pattig', [28, 33],
          '神室の中の像には、ふれてはならない。見上げるだけにしなさい。',
          [['像の色が黒いのはなぜ？', '金や銀の削りくずと宝石を、青い色で練り合わせたからだと聞いている。昔の人の話だがね。'],
           ['足もとの犬は？', '頭が三つある冥界の犬だ。そばには蛇もいる。プルタルコスという人も、像のそばのケルベロスと蛇のことを書いているそうだ。'],
           ['どうして南を向いているの？', 'わしにはわからない。階段は横から上ってくるので、門をくぐると神殿は右手に見える。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'none', tunic: '#f0ebdf', len: 'ankle', belt: '#e2dccd', mantle: {style: 'diag', color: '#f6f3ec'}, head: 'none', props: ['staff']});
        talker(SC, 'pool_elder', '池のそばの老人 ヘロン（創作）', 'pattig', [47, 62],
          'この池は、わしの祖父が若いころに造られたそうだ。前はここに何もなかったと聞いた。',
          [['水はどこから？', '地下に大きな貯水槽がある。前の世紀に造られたものだ。'],
           ['ここで何をしているの？', '手を洗って、神殿に上る前に息を整えているのさ。階段は長いからね。']],
          {sex: 'm', skin: '#b07f5a', hair: '#8a8278', hairStyle: 'short', beard: 'full', tunic: '#d9cfb8', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'diag', color: '#cfc3a8'}, head: 'none', props: ['staff']});
        talker(SC, 'copyist', '書物を写す若者 ニカノル（創作）', 'pattig', [6, 25],
          '先生に言われて、この部屋の巻物を写している。光が入るのは昼のあいだだけなんだ。',
          [['どんな書物があるの？', 'いろいろさ。王たちが集めたという古い巻物の話も聞くけれど、どれがそうなのか、ぼくにはわからない。'],
           ['誰でも読めるの？', '学ぶ者には開かれている。ただし持ち出しはだめだ。']],
          {sex: 'm', skin: '#c08c64', hair: '#2a1c12', hairStyle: 'curly', beard: 'none', tunic: '#e6dfcf', len: 'knee', belt: '#8a7a5a', mantle: null, head: 'none', props: ['scroll']});
        // the rooms: shelves along the back wall of the rooms for books; a table with rolls by the door
        court.rooms.forEach(([a, b], k) => {
          if (k === 0 || k === 11) return;
          for (let y = a; y <= b; y++) prop(SC, 3, y, 'shelf', '書架');
          prop(SC, 7, a + 2, 'scrolls', '巻物');
        });
        challenger({
          id: 'serapeum_librarian', name: '神域の書庫番 テオン（創作）', role: 'セラペイオンの書物の部屋の番人（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 21,
          label: '神域の書庫の試問', accolade: '列柱の内の書物', type: '書物の番', playerType: '釈義', theme: '神域の書物と七十二人の訳',
          intro: '書物の部屋に入りたいなら、この神域の書物について答えてもらおう。',
          stance: 'セラペイオンの書物について、テルトゥリアヌス（2世紀末）と、後の時代のアフトニオス（4世紀）の記述から確かめる。',
          evidence: 'テルトゥリアヌス『護教論』18は、プトレマイオス・フィラデルフォスの書物集めと72人の訳者、セラピスの神殿で見られる書庫を伝える。アフトニオス『プロギュムナスマタ』12は、列柱の内側の部屋が書物の置き場だったと書く。',
          sources: [S.tertullian, S.aphthonius],
          questions: [
            {src: 0, q: 'テルトゥリアヌスによれば、今日セラピスの神殿で見られるものは？', choices: ['プトレマイオスの書庫と、ヘブライ語の原本', 'アレクサンドロス大王の遺体', 'ファロスの灯台の設計図'], answer: 0, hint: '王が集めた書物の話です。',
             explanation: 'テルトゥリアヌス『護教論』18（197年ごろ）は、今日もセラピスの神殿で、プトレマイオスの書庫がヘブライ語の原本とともに見られると書く。', label: 'テルトゥリアヌス『護教論』18', speech: '王の書物はどこへ行ったか、覚えておきなさい。'},
            {src: 0, q: 'テルトゥリアヌスによれば、ユダヤ人の書をギリシア語に訳した訳者は何人？', choices: ['72人', '12人', '300人'], answer: 0, hint: '七十人訳と呼ばれる訳の名の由来にかかわる数です。',
             explanation: 'テルトゥリアヌス『護教論』18によれば、ファレロンのデメトリオスの勧めで書物を集めたプトレマイオス・フィラデルフォスに、ユダヤ人は72人の訳者を送った。', label: 'テルトゥリアヌス『護教論』18', speech: '訳者の数は、書物の名にも残っている。'},
            {src: 1, q: '4世紀のアフトニオスによれば、セラペイオンの書物はどこに置かれていた？', choices: ['列柱の内側に造られた部屋', '神殿の地下の通路', '大階段の下の倉'], answer: 0, hint: 'この部屋がまさにそれです。',
             explanation: 'アフトニオス『プロギュムナスマタ』12は、列柱の内側に部屋が造られ、その一部が書物の置き場として学ぶ者に開かれ、一部が神々をまつる場所だったと書く。旅より後の時代の記述。', label: 'アフトニオス『プロギュムナスマタ』12', speech: '後の人も、この部屋のことを書くだろう。'}],
          scene: {opening: '書架のあいだから、巻物を抱えた男が出てきた。\n\n「ここは学ぶ者の部屋だ。書物のことを知らずに入る者には、少し問わせてもらう。」',
            choices: [{id: 'books', label: 'ここにはどんな書物があるの？', reply: '王たちの書庫の書物が、ここで見られると言われている。ヘブライ語の原本もあるそうだ。', trust: 2},
              {id: 'rooms', label: 'なぜ列柱の奥に部屋が？', reply: '列柱の内側に部屋を造って、書物の置き場と神々をまつる場所にしたのだ。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだけだ。書物の行方と、訳者の数と、この部屋のことだ。', trust: 1}],
            closing: '答えられたら、好きな棚の前に座ってよい。'}
        }, SC, [6, 52]);
        // Anatolius (Eusebius 7.32.6-21): an Alexandrian, asked by the citizens to found the school of the Aristotelian
        // succession; he wrote the Paschal canon and ten books of the Institutes of Arithmetic. His dates are uncertain.
        rec3(P.museum[0] + 5, P.museum[1] - 2, 'anatolius', 'アナトリオスとアリストテレス派の学校', 'エウセビオス『教会史』7.32.6によれば、アナトリオスはアレクサンドリアの生まれで、ギリシアの哲学と、算術・幾何学・天文学・論理学・自然学、そして弁論術で当代随一とされ、そのためアレクサンドリアの市民から、この街にアリストテレス派の学統の学校を開くよう求められた。7.32.20は『算術の手引き』10巻を、7.32.14–19は過越の祭の日を定める彼の規則を伝える。のちにシリアのラオディケイアの司教となった。生没年ははっきりしない。', S.anatolius, '3世紀後半の人');
        rec3(P.palaces[0] + 3, P.palaces[1] + 4, 'pyrucheium', 'プルケイオンの包囲', 'エウセビオス『教会史』7.32.7–11によれば、アレクサンドリアのプルケイオン（ブルケイオン）が包囲されたとき、中では食料が尽き、敵より飢えが恐ろしくなった。中にいたアナトリオスは、ローマ軍の側にいたエウセビオスに知らせ、エウセビオスは将軍に逃れる者の命の保証を求めた。アナトリオスは元老院に、守りに役立たない老人・女・子どもを外へ出すよう勧め、人々は夜のうちにローマ軍の陣へ逃れた。女の服で抜け出した男も多かったという。エウセビオスの文からは包囲の年を決められない。旅の時代より後の出来事かもしれない。', S.anatolius, '3世紀後半');
        challenger({
          id: 'polis_anatolius', name: 'アリストテレス派の学者 アナトリオス', role: 'アレクサンドリアのアリストテレス派の学校の師（のちのラオディケイア司教。年代は不確か）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'III', level: 22, fictional: false,
          period: '3世紀後半の人（生没年は不確か）',
          label: 'アリストテレス派の試問', accolade: '学統の座', type: '算術と天文', playerType: '伝承', theme: 'アナトリオスの学校と著作',
          intro: '市民に頼まれて、ここにアリストテレスの学統の学校を開いた。学びたければ、まず問いに答えなさい。',
          stance: 'アナトリオスの学校・算術の書・過越の祭の日の決め方を、エウセビオス『教会史』7.32 から確かめる。',
          evidence: 'エウセビオス『教会史』7.32.6–21（NPNF の英訳）は、アナトリオスの学識、アリストテレス派の学校、プルケイオンの包囲での働き、過越の祭の規則、『算術の手引き』10巻、ラオディケイアの司教となったことを伝える。',
          sources: [S.anatolius],
          questions: [
            {src: 0, q: 'エウセビオスによれば、アレクサンドリアの市民がアナトリオスに求めたことは？', choices: ['アリストテレス派の学統の学校を開くこと', '大灯台の火を守ること', 'ムセイオンの神官になること'], answer: 0, hint: '哲学の学派の名が入ります。',
             explanation: 'エウセビオス『教会史』7.32.6によれば、アナトリオスは哲学と数学の諸学、弁論術で当代随一とされ、市民からアリストテレス派の学統の学校を開くよう求められた。', label: 'エウセビオス『教会史』7.32.6', speech: '学校は、頼まれて開いたのだ。'},
            {src: 0, q: 'アナトリオスの『算術の手引き』は何巻？', choices: ['10巻', '3巻', '13巻'], answer: 0, hint: 'ディオファントスの『算術』の巻数とは違います。',
             explanation: 'エウセビオス『教会史』7.32.20は、アナトリオスが『算術の手引き』を10巻で書いたと伝える。', label: 'エウセビオス『教会史』7.32.20', speech: '数の学びは、巻を重ねて進む。'},
            {src: 0, q: 'エウセビオスが引くアナトリオスの過越の規則では、第一の月の新月はエジプトの暦のいつ？', choices: ['ファメノト月26日', 'トト月1日', 'メソレ月15日'], answer: 0, hint: '春分のころの月です。',
             explanation: 'エウセビオス『教会史』7.32.14は、アナトリオスの規則として、第一の月の新月がファメノト月26日にあたり、そのとき太陽はすでに黄道の最初の区分にあると引く。', label: 'エウセビオス『教会史』7.32.14', speech: '祭の日は、月と太陽の両方で決める。'}],
          scene: {opening: '王宮地区の近くで、蝋板に円を描いていた男が顔を上げた。\n\n「アリストテレスを学びに来たのかね。それとも、暦を数えに来たのかね。」',
            choices: [{id: 'school', label: 'どうしてここで教えているの？', reply: 'この街の市民に頼まれたのだ。アリストテレスの学統の座を、ここに置いてほしいと。', trust: 2},
              {id: 'calendar', label: '暦のことを教えて。', reply: '過越の祭の日は、月の満ち欠けと太陽の位置の両方から決めねばならない。私はその規則を書いた。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つ出そう。学校と、算術の書と、暦だ。', trust: 1}],
            closing: '答えられたら、続きは学校の講義で。'}
        }, z, spot(P.museum[0] + 7, P.museum[1] - 1));
        // the crowd of the precinct: pilgrims with offerings, attendants in white, students at the rooms of books, people
        // under the colonnades (numbers, places and dress are estimates)
        {
          let seed = 31; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const skins = ['#c99a72', '#b07f5a', '#9a6a48', '#8e5e3e', '#d2a47c'], hairs = ['#2a1c12', '#3a2c22', '#1c140e', '#4a4038'];
          const base = {trim: null, trousers: null, boots: null, armor: null};
          const town = (props) => ({townsfolk: true, look: {sex: rnd() < .4 ? 'f' : 'm', props}});
          const white = () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: 'short', beard: 'none', tunic: '#f0ebdf', len: 'ankle', belt: '#e2dccd', mantle: null, head: 'none', props: rnd() < .4 ? ['jar'] : []}});
          const scholar = () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: pick(['curly', 'short']), beard: pick(['full', 'none']), tunic: pick(['#e6dfcf', '#ddd3bd']), len: 'ankle', belt: '#8a7a5a',
            mantle: {style: 'diag', color: pick(['#efe9da', '#e2d8c2'])}, head: 'none', props: ['scroll']}});
          const free = (x, y) => SC.grid[y] && SC.grid[y][x] === '.' && !SC.furniture.some(f => f.x === x && f.y === y) && !SC.npcs.some(n => n.x === x && n.y === y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 's' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .55 + rnd() * .25, ph: rnd() * 2, h: h || 0, k: 1}); };
          const walk = (make, x0, y0, x1, y1) => { for (let t = 0; t < 20; t++) {
            const ax = x0 + Math.floor(rnd() * (x1 - x0 + 1)), ay = y0 + Math.floor(rnd() * (y1 - y0 + 1)), vert = rnd() < .5, L = 4 + Math.floor(rnd() * 10);
            const bx = vert ? ax : ax + (rnd() < .5 ? L : -L), by = vert ? ay + (rnd() < .5 ? L : -L) : ay;
            if (!line(ax, ay, bx, by)) continue; add(make(), ax, ay, bx, by); return; } };
          const stand = (make, x, y) => { if (free(x, y)) add(make(), x + (rnd() - .5) * .4, y + (rnd() - .5) * .4, x, y, rnd() * 6.28); };
          for (let i = 0; i < 26; i++) walk(() => town(rnd() < .6 ? [pick(['basket', 'jar'])] : []), 14, 10, 50, 104);           // pilgrims in the court
          for (let i = 0; i < 12; i++) walk(white, 14, 12, 50, 100);                                                             // attendants
          for (let i = 0; i < 8; i++) walk(() => town([]), 53, 6, 54, 108);                                                       // under the east colonnade
          for (let i = 0; i < 8; i++) walk(() => town([]), 13, 6, 54, 7);                                                         // under the north colonnade
          for (let i = 0; i < 8; i++) walk(scholar, 10, 4, 10, 110);                                                              // before the rooms of books
          court.rooms.forEach(([a, b], k) => { if (k && k < 11) for (let j = 0; j < 2; j++) stand(scholar, 5 + Math.floor(rnd() * 3), a + 1 + Math.floor(rnd() * (b - a - 1))); });
          for (const [x, y] of [[29, 36], [31, 36], [30, 41], [28, 40], [32, 40]]) stand(rnd() < .5 ? white : () => town(['jar']), x, y);   // before the temple
          SC.crowd = crowd;
        }
        // the hook of the precinct: the hill and the city below, the wall, the colonnades, the rooms, the temple and its
        // statue, the shrine, the pool and the other things of the court (forms, heights and colours are estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[SZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#e9e1cf'), lime2 = St('#ddd2bb'), stone = St('#d6c6a4'), marble = St('#efe9dd'), rock = St('#b49e7a'), rock2 = St('#a08a68');
          const greyG = St('#8e938c'), greyG2 = St('#7d827b'), redG = St('#9e5f55'), redG2 = St('#8a5048'), tile = St('#b98b62'), roofC = St('#cdb894'), dark = St('#3a3026');
          const water = St('#4f8a99'), bronze = St('#8a6a3a'), statueC = St('#2e3644'), statueC2 = St('#3b4556'), wood = St('#7a5a3a'), green = St('#5f7a3e'), earth = St('#c8b38c');
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const col = (x, z, y0, ht, r, c, c2) => { box(x, y0, z, r * 2.6, .18, r * 2.6, c2 || c); e.prism(xi(x, z, r, 10), y0 + .18, y0 + ht - .32, c, M); e.prism(xi(x, z, r * 1.25, 10), y0 + ht - .32, y0 + ht - .12, c2 || c, M); box(x, y0 + ht - .12, z, r * 3, .12, r * 3, marble); };
          const gable = (x, z, w, d, y0, rise, c, alongX) => {
            const a = alongX ? [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z], [x - w / 2, z]] : [[x - w / 2, z - d / 2], [x - w / 2, z + d / 2], [x, z + d / 2], [x, z - d / 2]];
            const b = alongX ? [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x + w / 2, z], [x - w / 2, z]] : [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x, z + d / 2], [x, z - d / 2]];
            for (const q of [a, b]) e.quad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0 + rise, q[2][1]], [q[3][0], y0 + rise, q[3][1]], c, M, [x, y0 - 2, z]);
            const ends = alongX ? [[[x - w / 2, z - d / 2], [x - w / 2, z + d / 2], [x - w / 2, z]], [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x + w / 2, z]]]
                                : [[[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x, z - d / 2]], [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x, z + d / 2]]];
            for (const [p, q, r] of ends) e.tri([p[0], y0, p[1]], [q[0], y0, q[1]], [r[0], y0 + rise, r[1]], marble, M, [x, y0, z]);
          };
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const HILL = 8;   // the platform stands about 15 m over the streets (an estimate)
          // the hill under the platform, and the city below it on every side
          box(30, -HILL, 57, SW + 26, HILL - .03, SH + 22, rock); box(30, -HILL - .2, 57, SW + 40, .2, SH + 36, rock2);
          e.quad([-260, -HILL - .2, -260], [320, -HILL - .2, -260], [320, -HILL - .2, 380], [-260, -HILL - .2, 380], earth, PL, [30, -HILL - 5, 57]);
          for (let i = 0; i < 520; i++) {
            const a = hash(i, 1) * 6.283, r = 52 + hash(i, 2) * 170, x = 30 + Math.cos(a) * r * 1.1, z = 57 + Math.sin(a) * r;
            if (x > 66 && x < 110 && Math.abs(z - 57) < 9) continue;   // the street at the foot of the stair
            const w = 4 + hash(i, 3) * 9, d = 4 + hash(i, 4) * 9, ht = 3 + hash(i, 5) * 6;
            box(x, -HILL - .2, z, w, ht, d, hash(i, 6) < .5 ? lime : lime2);
            if (hash(i, 7) < .35) box(x + w * .2, -HILL - .2 + ht, z - d * .2, w * .4, 1.2, d * .35, roofC);
          }
          for (let i = 0; i < 40; i++) { const a = hash(i, 9) * 6.283, r = 48 + hash(i, 10) * 140, x = 30 + Math.cos(a) * r * 1.1, z = 57 + Math.sin(a) * r;
            e.prism(xi(x, z, .25, 5), -HILL - .2, -HILL + 4, wood, M); for (let k = 0; k < 6; k++) { const b = k * 1.047; e.quad([x, -HILL + 4, z], [x + Math.cos(b) * 2.6, -HILL + 3.2, z + Math.sin(b) * 2.6], [x + Math.cos(b + .3) * 2.6, -HILL + 3.2, z + Math.sin(b + .3) * 2.6], [x, -HILL + 4, z], green, FO, [x, -50, z]); } }
          // the great stair down to the east (a hundred steps are reported; sixteen are drawn) between two walls
          for (let k = 0; k < 16; k++) box(64.5 + k * 1.1, -HILL, 57, 1.12, HILL * (1 - k / 16), 11, k % 2 ? stone : lime2);
          for (const sd of [-1, 1]) box(72.5, -HILL, 57 + sd * 6, 18, HILL + .9, .8, lime2);
          box(61.5, 0, 57, 5, .04, 15, stone, PL);   // the paved landing before the gate
          // the wall of the precinct (about 8 m high), with the gate in the east wall
          const WH = 4.3;
          box(30, 0, 2, 57, WH, 1, lime2); box(30, 0, 112, 57, WH, 1, lime2); box(2, 0, 57, 1, WH, 111, lime2);
          box(58, 0, 28.25, 1, WH, 52.5, lime2); box(58, 0, 85.75, 1, WH, 52.5, lime2);
          box(30, WH, 2, 57.4, .25, 1.3, marble); box(30, WH, 112, 57.4, .25, 1.3, marble); box(2, WH, 57, 1.3, .25, 111.4, marble);
          // the propylon: four columns, an entablature and a pediment over the gate (its form is an estimate)
          for (const z of [54, 56, 58, 60]) col(60, z, 0, 5.2, .34, greyG, greyG2);
          box(59, 5.2, 57, 3.2, .7, 8.4, marble); gable(59, 57, 3.2, 8.4, 5.9, 1.4, tile, false);
          box(58, WH, 57, 1, 5.9 - WH, 5.2, lime2);
          // the double colonnades on the north, east and south, and the single one before the rooms on the west: grey
          // granite columns about 7 m high (3.8 tiles), architraves and roofs
          const CH = 3.8, CR = .24;
          const rowX = (z, x0, x1) => { for (let x = x0; x <= x1; x += 2) col(x, z, 0, CH, CR, greyG, greyG2); box((x0 + x1) / 2, CH, z, x1 - x0 + .6, .35, .55, marble); };
          const rowZ = (x, z0, z1) => { for (let z = z0; z <= z1; z += 2) col(x, z, 0, CH, CR, greyG, greyG2); box(x, CH, (z0 + z1) / 2, .55, .35, z1 - z0 + .6, marble); };
          for (const z of [5, 8, 106, 109]) rowX(z, 13, 55);
          for (const x of [52, 55]) { rowZ(x, 5, 51); rowZ(x, 63, 109); }
          rowZ(11, 5, 109);
          box(34, CH + .35, 5.5, 44, .18, 6.6, roofC, PL); box(34, CH + .35, 108.5, 44, .18, 6.6, roofC, PL);
          box(55, CH + .35, 28, 6.6, .18, 47, roofC, PL); box(55, CH + .35, 86, 6.6, .18, 47, roofC, PL); box(53.5, CH + .35, 57, 3.6, .18, 10, roofC, PL);
          box(10, CH + .35, 57, 3.4, .18, 108, roofC, PL);
          // the rooms on the west: a front wall with a door to each room, partitions, a roof; two of them are shrines
          const doorsW = new Set(court.rooms.map(([a]) => a + 4));
          for (let y = 3; y <= 111; y++) if (!doorsW.has(y)) box(9, 0, y, .8, WH, 1, lime); else box(9.02, 2.2, y, .84, WH - 2.2, 1.0, lime2);
          for (let k = 1; k < 12; k++) box(5.5, 0, 2 + 9 * k, 6, WH, .8, lime); box(5.5, 0, 111, 6, WH, .8, lime);
          box(5.5, WH, 57, 7, .2, 110, roofC, PL);
          for (const k of [0, 11]) { const y = court.rooms[k][0] + 4; box(4, 0, y, 1, .8, 1, marble); e.prism(xi(4, y, .28, 8), .8, 2.9, St('#e8e2d6'), M); e.prism(xi(4, y, .16, 8), 2.9, 3.3, St('#e8e2d6'), M); }
          // the temple: a low stylobate, six red granite columns across the front and back and eight on the sides, the
          // cella with its door on the south, entablature, pediments and roof
          const TX = 30, TZ = 26, TW = 11.4, TD = 17.2, TH = 6.2;
          box(TX, 0, TZ, TW, .08, TD, stone);
          for (let k = 0; k < 2; k++) box(TX, 0, 34.9 + k * .5, 9 - k * .4, .06 - k * .03, .5, k % 2 ? stone : lime2);   // the steps
          for (const x of [25, 27, 29, 31, 33, 35]) { col(x, 18, .08, TH, .34, redG, redG2); col(x, 34, .08, TH, .34, redG, redG2); }
          for (const z of [20.3, 22.6, 24.9, 27.1, 29.4, 31.7]) { col(25, z, .08, TH, .34, redG, redG2); col(35, z, .08, TH, .34, redG, redG2); }
          box(27, .08, 25.5, .9, TH + .17, 12, lime); box(33, .08, 25.5, .9, TH + .17, 12, lime); box(30, .08, 20, 6.9, TH + .17, .9, lime);
          box(27.75, .08, 31, 1.6, TH + .17, .9, lime); box(32.25, .08, 31, 1.6, TH + .17, .9, lime); box(30, 3.6, 31, 2.9, TH - 3.35, .9, lime);
          box(TX, TH + .25, TZ, TW + .4, .9, TD + .4, marble); box(TX, TH + 1.15, TZ, TW + .2, .25, TD + .2, lime2);
          gable(TX, TZ, TW + .2, TD + .2, TH + 1.4, 2.2, tile, false);
          // the shrine of Harpocrates against the east side of the temple
          box(39, 0, 25, 4.6, .3, 2.8, stone); box(39, .3, 25, 4.2, 2.6, 2.4, lime); box(39, 2.9, 25, 4.6, .3, 2.8, marble); gable(39, 25, 4.6, 2.8, 3.2, .7, tile, true);
          // the altar before the temple, and the way down to the passages near its entrance
          box(30, 0, 39, 1.2, .9, 1.2, marble); box(30, .9, 39, 1.4, .15, 1.4, lime2);
          box(38.5, 0, 36.5, 2.4, .1, 2.4, stone); e.quad([37.6, .11, 35.8], [39.4, .11, 35.8], [39.4, .11, 37.2], [37.6, .11, 37.2], dark, PL, [38.5, -1, 36.5]);
          for (let k = 0; k < 4; k++) e.quad([37.7, .12, 35.9 + k * .3], [38.4, .12, 35.9 + k * .3], [38.4, .12, 36.1 + k * .3], [37.7, .12, 36.1 + k * .3], St(['#b8a47e', '#97835f', '#776646', '#5a4c36'][k]), PL, [0, -1, 0]);
          // the pool before the entrance (10.58 x 10.42 m)
          box(47.5, 0, 56.5, 6, .35, 6, stone); e.quad([44.9, .36, 53.9], [50.1, .36, 53.9], [50.1, .36, 59.1], [44.9, .36, 59.1], water, PL, [47.5, -1, 56.5]);
          // the south building (24.60 x 27.50 m): walls, a roof and a door (its use and form are unknown)
          box(28, 0, 93, 13, 5, 15, lime2); box(28, 5, 93, 13.4, .25, 15.4, roofC, PL); box(28, 0, 100.55, 2.2, 3.2, .1, dark, PL);
          // the Nilometer: a shaft with a stair going down
          box(45, 0, 93.5, 3.2, .2, 4.2, stone); e.quad([43.7, .21, 91.8], [46.3, .21, 91.8], [46.3, .21, 95.2], [43.7, .21, 95.2], dark, PL, [45, -1, 93.5]);
          for (let k = 0; k < 6; k++) e.quad([43.8, .22, 91.9 + k * .45], [44.6, .22, 91.9 + k * .45], [44.6, .22, 92.25 + k * .45], [43.8, .22, 92.25 + k * .45], St(['#b8a47e', '#a6926c', '#8f7b58', '#776646', '#5a4c36', '#3e342a'][k]), PL, [0, -1, 0]);
          // the well of the cistern, and statues on bases in the court (Ammianus)
          e.prism(xi(40, 70, .55, 10), 0, .8, stone, M); e.quad([39.6, .81, 69.6], [40.4, .81, 69.6], [40.4, .81, 70.4], [39.6, .81, 70.4], dark, PL, [40, -1, 70]);
          for (const [x, z] of [[20, 48], [40, 46], [20, 76], [40, 80]]) { box(x, 0, z, 1.1, 1.1, 1.1, marble); e.prism(xi(x, z, .3, 8), 1.1, 3.0, St('#e6e0d4'), M); e.prism(xi(x, z, .18, 8), 3.0, 3.45, St('#e6e0d4'), M); }
        };
        // The earlier map of the Serapeum (a short colonnade, v13_alex_serapeum) is no longer the way in: the doors that led
        // to it from Rhakotis and from the catacombs now lead to the precinct, and its people and records stand in the
        // precinct (the records keep their ids, and so their pictures). Later modules make or move those doors, so this is
        // done after world-expansion.js has made its changes (its init is wrapped here).
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[SZC] = (e, zz, h) => {
          const St = h.St, M = h.we.ashlar, PL = h.we.plaster, OX = -27, OZ = -20;
          const stone = St('#d6c6a4'), bronze = St('#8a6a3a'), statueC = St('#2e3644'), statueC2 = St('#3b4556'), lime = St('#e9e1cf'), socle = St('#5a4632');
          const bx = (x, y0, z, w, ht, d, c, m = M) => e.box(x + OX, y0, z + OZ, w, ht, d, c, m);
          const xi2 = (x, z, r, n) => h.xi(x + OX, z + OZ, r, n), pr = (poly, y0, y1, c, m) => e.prism(poly, y0, y1, c, m);
          // the walls, cut at about 4.5 m so that the statue can be seen (a convention of the drawing: the walls rose
          // higher under the roof), with a dark socle and the cut edge
          const WC = 2.4, cut = St('#a8987a');
          e.box(0, 0, 5.5, .9, WC, 12, lime, M); e.box(6, 0, 5.5, .9, WC, 12, lime, M); e.box(3, 0, 0, 6.9, WC, .9, lime, M);
          e.box(0, WC, 5.5, .92, .04, 12.02, cut, M); e.box(6, WC, 5.5, .92, .04, 12.02, cut, M); e.box(3, WC, 0, 6.92, .04, .92, cut, M);
          e.box(.5, 0, 6, .12, 1.1, 10, socle, PL); e.box(5.5, 0, 6, .12, 1.1, 10, socle, PL);
          e.box(.75, 0, 11, 1.6, WC, .9, lime, M); e.box(5.25, 0, 11, 1.6, WC, .9, lime, M);
          // the statue: a colossal seated figure, dark blue-black (Clement), its hands reaching the two walls (Rufinus),
          // with the three-headed dog and the serpent beside it (Plutarch); form and size are estimates
          bx(30, .08, 22, 5, 1.07, 2.2, stone); bx(30, 1.15, 21.6, 4.2, 2.2, 1.6, statueC2);            // the base and the throne
          bx(30, 1.15, 22.6, 2.4, 1.1, 1.6, statueC);                                                    // the lap
          bx(29.5, .08, 23.3, .6, 1.17, .6, statueC); bx(30.5, .08, 23.3, .6, 1.17, .6, statueC);         // the legs
          pr(xi2(30, 21.9, 1.0, 10), 2.25, 4.1, statueC, M);                                          // the body
          bx(28.2, 3.5, 22.1, 1.8, .5, .55, statueC); bx(31.8, 3.5, 22.1, 1.8, .5, .55, statueC);       // the arms out to the walls
          bx(27.55, 3.0, 22.1, .3, .9, .45, statueC); bx(32.45, 3.0, 22.1, .3, .9, .45, statueC);
          pr(xi2(30, 21.9, .55, 10), 4.1, 4.9, statueC2, M); pr(xi2(30, 22.2, .4, 8), 4.0, 4.55, St('#2a3140'), M);   // the head and the beard
          pr(xi2(30, 21.9, .45, 10), 4.9, 5.5, bronze, M);                                             // the basket (kalathos) on the head
          for (const dx of [-.35, 0, .35]) pr(xi2(28.6 + dx, 23.2, .18, 6), 1.15, 1.55, St('#262c36'), M);   // the dog's three heads
          bx(28.6, .08, 23.2, .9, 1.07, .7, St('#262c36'));
          for (let k = 0; k < 7; k++) { const a = k * .9; pr(xi2(31.6 + Math.cos(a) * .35, 23 + Math.sin(a) * .35, .1, 5), .25 + k * .18, .45 + k * .18, St('#2c3a2e'), M); }   // the serpent
        };
        window.mhSerapeumLate = () => {
          const O = OVERWORLD_ZONES.v13_alex_serapeum; if (!O || SC.__moved) return; SC.__moved = true;
          const land = {x: 61, y: 57}, side = {x: 61, y: 62};
          for (const R of [INTERIOR_ZONES, OVERWORLD_ZONES]) for (const Z of Object.values(R)) {
            if (Z === O || Z === SC) continue;
            for (const v of Object.values(Z.exits || {})) if (v && v.target === O.id) { v.target = SZ; v.x = side.x; v.y = side.y; }
            for (const d of Z.districtDoors || []) if (d.target === O.id) {
              d.target = SZ; d.title = 'セラペイオン'; d.label = 'セラペイオンの神域へ上がる';
              const ds = Object.getOwnPropertyDescriptor(d, 'spawn'); if (!(ds && ds.get)) d.spawn = Z.id === 'alex_shoqafa' ? side : land;
            }
          }
          const spotsR = [[13, 30], [13, 64], [13, 92]];
          O.landmarks.filter(l => l.districtRecord && !/_serapis_temple$/.test(l.id)).forEach((l, i) => { const [x, y] = spotsR[i] || [13, 40 + i * 6];
            SC.furniture.push({id: l.id, x, y, type: 'stoneblock', detailKind: 'stoneblock', label: l.label, lore: {id: l.id, title: l.label, description: l.desc, period: l.period, sourceUrl: l.sourceUrl,
              sourceTitle: l.sourceTitle, kind: SC.loreKind, evidence: l.evidenceText || ('内容は示した史料の要約です。' + courtScope), nextStep: '神域を歩き、ほかの記録と照らし合わせましょう。'}}); });
          const spotsN = [[14, 44], [40, 103], [50, 30]];
          O.npcs.forEach((n, i) => { const [x, y] = spotsN[i] || [14, 50 + i * 4]; SC.npcs.push({...n, x, y}); });
          try { MH_ALEX_PLACES.add(SZ); MH_ALEX_PLACES.add(SZC); } catch (err) { /* the music keeps its default */ }
        };
        // ---- 2026-12-12 (9): the Museum as a precinct in the palace quarter, walked at 1.85 m a tile. Strabo (17.1.8) says
        // that the Museum is a part of the palaces and has a walk (peripatos), an exedra with seats and a large house in
        // which the learned men who share the Museum take their meals together; that they hold property in common, and that
        // a priest is in charge of it, appointed formerly by the kings and now by Caesar. Philostratus (Lives of the Sophists
        // 1.22.3 and 1.25.2, written in the 230s) calls it "a dining-table in Egypt" to which the most distinguished men of all
        // countries are invited, and tells how Hadrian enrolled Dionysius of Miletus and Polemo among those fed there. No plan
        // of the Museum has been found: the size of the precinct, the places and forms of the walk, the exedra, the house and
        // the shrine of the Muses, the garden, the gates and the buildings of the palace quarter round it are estimates.
        const MZ = 'alexandria_mouseion_court', MW = 57, MH = 47;
        const museScope = 'ムセイオンの平面は見つかっていません。ストラボン『地理書』17.1.8の散歩道（ペリパトス）・座席のあるエクセドラ・学者たちが食事を共にする大きな家と、ムーサたちの名をもつ神域であることをもとに、王宮地区の中の一画として描いた推定図です（1マス1.85 m）。神域の広さ（約94 × 76 m）、建物の位置と形、庭、門、まわりの王宮の建物はすべて推定です。';
        const muse = (() => {
          const g = []; for (let y = 0; y < MH; y++) g.push(Array(MW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(4, 4, 52, 42, '.');                                     // inside the wall (x 3 and 53, y 3 and 43)
          fill(26, 43, 30, 46, '.'); fill(53, 32, 56, 34, '.');        // the south gate and the street before it; the east gate
          for (const x of [25, 31]) set(x, 44, 'L');                    // the posts of the south gate
          fill(15, 4, 41, 11, 'L'); fill(27, 11, 29, 11, '.');          // the great house, its door on the south
          for (const x of [17, 20, 23, 26, 30, 33, 36, 39]) set(x, 12, 'L');   // the porch of the house
          fill(9, 19, 15, 27, 'L'); set(18, 23, 'L');                   // the shrine of the Muses, facing east, and its altar
          const ex = [45, 23];                                          // the exedra, open to the west
          for (let y = 15; y <= 31; y++) for (let x = 44; x <= 52; x++) { const r = Math.hypot(x - ex[0], y - ex[1]); if (x >= ex[0] && r >= 4.6 && r <= 7.6) set(x, y, 'L'); }
          for (let y = 9; y <= 37; y += 2) if (y < 15 || y > 31) set(49, y, 'L');   // the walk on the east
          for (let y = 7; y <= 39; y += 2) set(7, y, 'L');              // the walk on the west
          for (let x = 9; x <= 47; x += 2) if (x < 25 || x > 31) set(x, 39, 'L');   // the walk on the south
          for (const x of [9, 11, 13, 43, 45, 47]) set(x, 7, 'L');      // the walk on the north, beside the house
          fill(26, 23, 30, 27, 'L');                                    // the basin in the middle of the garden
          fill(45, 3, 47, 3, '.');                                      // the door in the north wall to the rooms of books (2026-12-12 (14))
          for (let y = 16; y <= 35; y += 4) for (let x = 20; x <= 38; x += 4) if (Math.abs(x - 28) > 2 && Math.abs(y - 25) > 2) set(x, y, 'L');   // trees
          return {rows: g.map(r => r.join('')), ex};
        })();
        const MC = {id: MZ, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'library', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ムセイオン — 王宮の中の学びの神域', shortTitle: 'ムセイオン — 王宮の中の学びの神域', sub: 'ストラボンの記述にもとづく推定図（1マス1.85 m）', badgeType: 'ムーセイオンと大図書館', theme: city.theme,
          grid: muse.rows, spawn: {x: 28, y: 41}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.0, wallH: 3.2, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#e4dccb', wall2: '#d6ccb6', band: '#b49a74', floor: '#d9d0bb', floor2: '#cfc5ae'}, districtDoors: [], crowdR: 30, crowdMax: 40,
          hint: '南の門から入ると庭で、まわりを列柱の散歩道が囲みます。北が学者たちの食事の大きな家（中の広間と書庫の部屋へ続きます）、北東の隅の扉が書物の部屋（大図書館の閲覧室）、西がムーサたちの祠、東が座席のあるエクセドラ。南の門から街の全図へ、東の門から王宮地区の通りへ出られます。',
          siteScope: museScope, historyNote: museScope, loreKind: '大図書館の記録', siteArtwork: null};
        INTERIOR_ZONES[MZ] = MC;
        for (const x of [26, 27, 28, 29, 30]) MC.districtDoors.push({x, y: 46, target: ZID, title: 'アレクサンドリア — 街の全図', label: '門を出て街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === MZ); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        MC.districtDoors.push({x: 56, y: 33, target: 'alexandria_q_brucheion', title: 'ブルケイオン', label: '東の門から王宮地区の通りへ', spawn: {x: 7, y: 1}});
        for (const x of [27, 28, 29]) MC.districtDoors.push({x, y: 11, target: 'mouseion_oikos', title: '会食の広間', label: '大きな館に入る', spawn: {x: 14, y: 5}});
        for (const x of [45, 46, 47]) MC.districtDoors.push({x, y: 3, target: 'library_alexandria', title: 'アレクサンドリア大図書館', label: '大図書館に入る', spawn: {x: 8, y: 9}});   // see mhLibraryLate
        // records
        lore(MC, 'walk', 5, 30, 'stoneblock', '散歩道', 'ストラボン『地理書』17.1.8によれば、ムセイオンは王宮の一部で、散歩道（ペリパトス）をもつ。この地図では庭を囲む屋根のある列柱の廊下にしたが、形・長さ・柱の数は推定。', S.strabo, '前1世紀末の記述');
        lore(MC, 'exedra', 41, 18, 'stoneblock', '座席のあるエクセドラ', 'ストラボン『地理書』17.1.8は、ムセイオンに座席のあるエクセドラがあったと書く。エクセドラは、腰掛けを備えた半円形や長方形の張り出しの間で、語り合いや講義に使われた。この地図の半円の形・大きさ・座席の段数と向きは推定。', S.strabo, '前1世紀末の記述');
        lore(MC, 'oikos', 24, 13, 'stoneblock', '食事を共にする大きな家', 'ストラボン『地理書』17.1.8によれば、ムセイオンには大きな家があり、そこでムセイオンに属する学者たちが食事を共にした。この集まりは財産を共有し、ムセイオンをつかさどる神官がいて、昔は王たちが、今はカエサル（皇帝）が任じる。家の大きさ・柱の数・屋根は推定。戸口から中の広間へ入れる。', S.strabo, '前1世紀末の記述');
        lore(MC, 'table', 32, 13, 'stoneblock', '「エジプトの食卓」', 'ピロストラトス『ソフィスト列伝』（230年代）1.22.3は、ハドリアヌス帝がミレトスのディオニュシオスを騎士身分に入れ、ムセイオンで食事を与えられる人びとに加えたと書き、ムセイオンとは諸国のもっとも名高い人びとが招かれるエジプトの食卓のことだと説明する。1.25.2も、ハドリアヌス帝がポレモンをムセイオンの仲間に入れ、エジプトでの食事の権利を与えたと伝える。', S.philostratus, '3世紀前半の記述');
        lore(MC, 'muses', 17, 20, 'stoneblock', 'ムーサたちの祠', 'ムセイオン（ムーセイオン）は「ムーサたちの場所」の意で、ストラボンはムセイオンをつかさどる神官がいたと書く。ムーサたちを祀る場所がどこにどんな形であったかを伝える記述は見つかっていないため、この地図の小さな祠と祭壇の位置・形は推定。', S.strabo, '推定');
        talker(MC, 'steward', '食卓の世話をする給仕 ディデュモス（創作）', 'pattig', [35, 14],
          '今夜も大きな家で、先生方の食事を整えます。遠くの国から招かれた方も、同じ卓につかれるのですよ。',
          [['だれが食事に招かれるの？', 'ムセイオンの仲間に入れられた方々です。皇帝が名高い弁論家を加えられたこともあると聞きます。'],
           ['食事はだれが払うの？', 'わたしは運ぶだけで、くわしくは存じません。皆さまの物は共有だと聞いています。']],
          {sex: 'm', skin: '#b07f5a', hair: '#2a1c12', hairStyle: 'short', beard: 'none', tunic: '#d9cfb8', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: ['jar']});
        talker(MC, 'muse_priest', 'ムセイオンの神官 ヘリオドロス（創作）', 'pattig', [18, 26],
          'わたしはムーサたちに仕え、この学びの家をあずかっている。任じてくださったのは皇帝だ。',
          [['昔はだれが任じたの？', '王たちの時代には王が任じた。ストラボンという人もそう書いている。'],
           ['ムーサは何人？', '九人だ。歌や歴史や天の学びをつかさどる。ここで学ぶ者は、皆その恵みにあずかる。']],
          {sex: 'm', skin: '#c99a72', hair: '#8a8278', hairStyle: 'short', beard: 'full', tunic: '#f0ebdf', len: 'ankle', belt: '#e2dccd', mantle: {style: 'diag', color: '#f6f3ec'}, head: 'none', props: ['staff']});
        challenger({
          id: 'mouseion_sophist', name: '食卓に招かれた弁論家 アリスタイネトス（創作）', role: 'ムセイオンの食卓に連なる弁論家（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 21,
          label: '食卓の試問', accolade: 'エジプトの食卓', type: '弁論', playerType: '釈義', theme: 'ムセイオンの食卓と皇帝たち',
          intro: 'このエクセドラで話したいなら、まずムセイオンの食卓について答えてもらおう。',
          stance: 'ムセイオンの食卓と、皇帝に招かれた弁論家たちを、ピロストラトスの記述から確かめる。',
          evidence: 'ピロストラトス『ソフィスト列伝』1.22.3と1.25.2（230年代、ライトの英訳）は、ハドリアヌス帝がミレトスのディオニュシオスを騎士身分に入れ、ディオニュシオスとポレモンをムセイオンの食卓に加えたことと、ムセイオンを「エジプトの食卓」と呼ぶことを伝える。',
          sources: [S.philostratus],
          questions: [
            {src: 0, q: 'ピロストラトスは、ムセイオンとは何だと説明する？', choices: ['諸国の名高い人びとが招かれるエジプトの食卓', '王の宝を納める倉', '船乗りのための灯台の番所'], answer: 0, hint: '食事にかかわる言い方です。',
             explanation: 'ピロストラトス『ソフィスト列伝』1.22.3は、ムセイオンとは諸国のもっとも名高い人びとが招かれるエジプトの食卓のことだと説明する。', label: 'ピロストラトス『ソフィスト列伝』1.22.3', speech: '学びの場は、食卓でもあるのだ。'},
            {src: 0, q: 'ミレトスのディオニュシオスとポレモンを、ムセイオンの食卓に加えた皇帝は？', choices: ['ハドリアヌス', 'ネロ', 'セプティミウス・セウェルス'], answer: 0, hint: '130年にエジプトを旅した皇帝です。',
             explanation: 'ピロストラトス『ソフィスト列伝』1.22.3と1.25.2によれば、ハドリアヌス帝がディオニュシオスをムセイオンで食事を与えられる人びとに加え、ポレモンにもエジプトでの食事の権利を与えた。', label: 'ピロストラトス『ソフィスト列伝』1.22.3・1.25.2', speech: '皇帝の招きは、弁論家の誉れだった。'},
            {src: 0, q: 'ピロストラトスによれば、ハドリアヌス帝がミレトスのディオニュシオスを、ムセイオンの食卓のほかに加えたものは？', choices: ['騎士身分', '元老院', 'アレクサンドリアの市参事会'], answer: 0, hint: '馬にかかわる名をもつ身分です。',
             explanation: 'ピロストラトス『ソフィスト列伝』1.22.3によれば、ハドリアヌス帝はディオニュシオスを騎士身分に入れ、ムセイオンで食事を与えられる人びとにも加えた。', label: 'ピロストラトス『ソフィスト列伝』1.22.3', speech: '身分と食卓、どちらも皇帝の贈り物だ。'}],
          scene: {opening: 'エクセドラの段に腰かけていた男が、巻物を閉じて立ち上がった。\n\n「ここで弁じたいのかね。ならば、この家がどういう食卓かを知っておかねばならない。」',
            choices: [{id: 'table', label: 'ここではだれが食事をするの？', reply: 'ムセイオンの仲間に加えられた者だ。皇帝に招かれて、遠い国から来た弁論家もいる。', trust: 2},
              {id: 'exedra', label: 'このエクセドラは何に使うの？', reply: '座って語り合い、講じ、聞くためだ。ストラボンも座席のあるエクセドラのことを書いている。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つ出そう。食卓と、招いた皇帝と、皇帝が与えた身分のことだ。', trust: 1}],
            closing: '答えられたら、今夜の食卓で続きを話そう。'}
        }, MC, [43, 23]);
        // the hook of the Museum: the palace quarter round it, the wall and the gates, the walk, the great house, the shrine
        // of the Muses, the exedra and the garden (forms, heights and colours are estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[MZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#ece5d4'), lime2 = St('#ddd3bc'), marble = St('#f1ece2'), stone = St('#d6c6a4'), tile = St('#b98b62'), roofC = St('#cdb894'), green = St('#5f7a3e'), green2 = St('#4e6a34');
          const wood = St('#7a5a3a'), water = St('#4f8a99'), path = St('#e3dac6'), sea = St('#2f6f8f'), ground = St('#d3c6a8'), red = St('#a5726a');
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const col = (x, z, y0, ht, r, c) => { box(x, y0, z, r * 2.6, .16, r * 2.6, c); e.prism(xi(x, z, r, 10), y0 + .16, y0 + ht - .28, c, M); e.prism(xi(x, z, r * 1.25, 10), y0 + ht - .28, y0 + ht - .1, c, M); box(x, y0 + ht - .1, z, r * 3, .1, r * 3, marble); };
          const gable = (x, z, w, d, y0, rise, c, alongX) => {
            const a = alongX ? [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z], [x - w / 2, z]] : [[x - w / 2, z - d / 2], [x - w / 2, z + d / 2], [x, z + d / 2], [x, z - d / 2]];
            const b = alongX ? [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x + w / 2, z], [x - w / 2, z]] : [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x, z + d / 2], [x, z - d / 2]];
            for (const q of [a, b]) e.quad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0 + rise, q[2][1]], [q[3][0], y0 + rise, q[3][1]], c, M, [x, y0 - 2, z]);
            const ends = alongX ? [[[x - w / 2, z - d / 2], [x - w / 2, z + d / 2], [x - w / 2, z]], [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x + w / 2, z]]]
                                : [[[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x, z - d / 2]], [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x, z + d / 2]]];
            for (const [p, q, r] of ends) e.tri([p[0], y0, p[1]], [q[0], y0, q[1]], [r[0], y0 + rise, r[1]], marble, M, [x, y0, z]);
          };
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const tree = (x, z, s = 1) => { e.prism(xi(x, z, .18 * s, 6), 0, 1.4 * s, wood, M); e.prism(xi(x, z, 1.1 * s, 8), 1.2 * s, 2.8 * s, hash(x, z) < .5 ? green : green2, FO); };
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .14 * s, 6), 0, 3.4 * s, wood, M); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 3.4 * s, z], [x + Math.cos(a) * 1.8 * s, 2.8 * s, z + Math.sin(a) * 1.8 * s], [x + Math.cos(a + .3) * 1.8 * s, 2.8 * s, z + Math.sin(a + .3) * 1.8 * s], [x, 3.4 * s, z], green, FO, [x, -10, z]); } };
          // the ground of the palace quarter, the sea in the north, and the buildings of the palaces round the precinct
          e.quad([-240, -.03, -90], [300, -.03, -90], [300, -.03, 290], [-240, -.03, 290], ground, PL, [28, -5, 23]);
          e.quad([-240, -.2, -240], [300, -.2, -240], [300, -.2, -90], [-240, -.2, -90], sea, PL, [28, -5, -150]);
          for (let i = 0; i < 260; i++) {
            const a = hash(i, 1) * 6.283, r = 40 + hash(i, 2) * 120, x = 28 + Math.cos(a) * r * 1.2, z = 23 + Math.sin(a) * r;
            if (z < -88 || (Math.abs(x - 28) < 8 && z > 46 && z < 120) || (x > 56 && x < 120 && Math.abs(z - 33) < 4)) continue;   // the sea, the street to the south gate, the street to the east gate
            const w = 6 + hash(i, 3) * 14, d = 6 + hash(i, 4) * 12, ht = 4 + hash(i, 5) * 7;
            box(x, 0, z, w, ht, d, hash(i, 6) < .5 ? lime : lime2);
            if (hash(i, 7) < .45) gable(x, z, w, d, ht, 1.4, tile, w > d); else box(x, ht, z, w + .3, .25, d + .3, marble);
            if (hash(i, 8) < .3) for (let k = 0; k < 6; k++) col(x - w / 2 + .6 + k * (w - 1.2) / 5, z + d / 2 + .9, 0, ht * .6, .22, marble);
          }
          for (let i = 0; i < 30; i++) { const a = hash(i, 9) * 6.283, r = 38 + hash(i, 10) * 90; palm(28 + Math.cos(a) * r * 1.2, 23 + Math.sin(a) * r, .9); }
          // the wall of the precinct (about 6 m; an estimate), with the gates on the south and the east
          const WH = 3.2;
          box(23.5, 0, 3, 42, WH, 1, lime2); box(50.5, 0, 3, 6, WH, 1, lime2); box(3, 0, 23, 1, WH, 41, lime2);   // the north wall, open at x 45–47
          // the rooms of books behind the north-east corner (an estimate): a door in the wall with a frame and a pediment,
          // and a long building behind it with windows on its east side (Vitruvius 6.4.1: libraries should face east)
          for (const x of [44.3, 47.7]) box(x, 0, 3, .6, 3.7, 1.3, marble);
          box(46, 3.7, 3, 4.6, .45, 1.4, marble); gable(46, 3, 4.6, 1.4, 4.15, .8, tile, true);
          box(46, 0, -3.6, 16, 6.4, 12, lime); box(46, 6.4, -3.6, 16.6, .3, 12.6, marble); gable(46, -3.6, 16.6, 12.6, 6.7, 2.0, tile, true);
          e.quad([44.8, 0, 2.43], [47.2, 0, 2.43], [47.2, 3.1, 2.43], [44.8, 3.1, 2.43], St('#2c241c'), PL, [46, 1.5, -3]);   // the reference point lies inside the building (2026-12-12 (15))
          for (let k = 0; k < 5; k++) { const zz2 = -8.4 + k * 2.4; e.quad([54.03, 3.4, zz2 - .5], [54.03, 3.4, zz2 + .5], [54.03, 5.2, zz2 + .5], [54.03, 5.2, zz2 - .5], St('#3a3026'), PL, [46, 4.3, zz2]); }
          for (let k = 0; k < 6; k++) { const xx = 39.5 + k * 2.6; e.quad([xx - .45, 4.6, 2.43], [xx + .45, 4.6, 2.43], [xx + .45, 5.7, 2.43], [xx - .45, 5.7, 2.43], St('#3a3026'), PL, [xx, 5.1, -3]); }
          box(14, 0, 43, 23, WH, 1, lime2); box(42, 0, 43, 23, WH, 1, lime2);
          box(53, 0, 17, 1, WH, 29, lime2); box(53, 0, 39, 1, WH, 9, lime2);
          for (const x of [25, 31]) { box(x, 0, 44, 1.2, 4.2, 1.2, lime); }
          box(28, 4.2, 44, 7.6, .6, 1.6, marble); gable(28, 44, 7.6, 1.6, 4.8, .9, tile, true);
          // the walk: columns on the four sides of the garden, an architrave and a roof down to the wall
          const CH = 3.0, CR = .22;
          for (let y = 7; y <= 39; y += 2) col(7, y, 0, CH, CR, lime); box(5.5, CH, 23, 3.2, .16, 34, roofC, PL);
          for (let x = 9; x <= 47; x += 2) if (x < 25 || x > 31) col(x, 39, 0, CH, CR, lime); box(15, CH, 41, 20, .16, 3.4, roofC, PL); box(40, CH, 41, 18, .16, 3.4, roofC, PL);
          for (let y = 9; y <= 37; y += 2) if (y < 15 || y > 31) col(49, y, 0, CH, CR, lime); box(51, CH, 11, 3.6, .16, 8, roofC, PL); box(51, CH, 35, 3.6, .16, 6, roofC, PL);
          for (const x of [9, 11, 13, 43, 45, 47]) col(x, 7, 0, CH, CR, lime); box(9.5, CH, 5.5, 11, .16, 3.4, roofC, PL); box(46.5, CH, 5.5, 11, .16, 3.4, roofC, PL);
          // the great house: walls, a porch of eight columns, a pediment over the door and a tiled roof
          box(28, 0, 7.5, 27, 5.2, 8, lime);
          for (const x of [17, 20, 23, 26, 30, 33, 36, 39]) col(x, 12, 0, 4.6, .3, marble);
          box(28, 4.6, 12, 24, .5, 1.2, marble); box(28, 5.2, 7.5, 27.6, .3, 8.6, lime2); gable(28, 7.5, 27.6, 8.6, 5.5, 2.2, tile, true);
          box(28, 0, 11.52, 3, 3.2, .06, St('#5a4632'), PL);   // the door
          // the shrine of the Muses: a podium, the cella, four columns in front (east), a pediment, and the altar
          box(12, 0, 23, 7.4, .5, 9.4, stone); box(11.5, .5, 23, 5, 3.4, 7, lime);
          for (const z of [20, 22, 24, 26]) col(14.8, z, .5, 3.2, .22, marble);
          box(12, 3.7, 23, 7.2, .35, 9, marble); gable(12, 23, 7.2, 9, 4.05, 1.3, tile, true);
          for (let k = 0; k < 3; k++) box(15.9 + k * .35, 0, 23, .35, .5 - k * .16, 4, k % 2 ? stone : lime2);
          box(18, 0, 23, 1, .9, 1, marble); box(18, .9, 23, 1.2, .12, 1.2, lime2);
          // the exedra: a curved back wall and two rows of stone seats, open to the garden
          const [ecx, ecz] = muse.ex, ring = (r0, r1, y0, y1, c) => { const n = 16; for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + i * Math.PI / n, a1 = a0 + Math.PI / n, P = (a, r, y) => [ecx + Math.cos(a) * r, y, ecz + Math.sin(a) * r];
            e.quad(P(a0, r0, y1), P(a1, r0, y1), P(a1, r1, y1), P(a0, r1, y1), c, M, [ecx, -5, ecz]); e.quad(P(a0, r0, y0), P(a1, r0, y0), P(a1, r0, y1), P(a0, r0, y1), c, M, P((a0 + a1) / 2, r0 - 3, y0)); } };
          ring(4.6, 5.6, 0, .45, stone); ring(5.6, 6.6, 0, .9, lime2); ring(6.6, 7.4, 0, 3.0, lime); ring(7.4, 7.6, 0, 3.0, lime2);
          // the garden: paths, the basin with water, trees and palms
          box(28, .01, 25, 1.6, .012, 30, path, PL); box(28, .01, 25, 32, .012, 1.6, path, PL);
          box(28, 0, 25, 5.2, .45, 5.2, stone); e.quad([25.7, .46, 22.7], [30.3, .46, 22.7], [30.3, .46, 27.3], [25.7, .46, 27.3], water, PL, [28, -1, 25]);
          for (let y = 16; y <= 35; y += 4) for (let x = 20; x <= 38; x += 4) if (Math.abs(x - 28) > 2 && Math.abs(y - 25) > 2) ((x + y) % 8 ? tree : palm)(x, y, .9);
        };
        // The earlier map of the Museum (a colonnade, alexandria_mouseion) is no longer the way in: the doors that led to it
        // now lead to this precinct, and its people and records stand here (with their ids). Done with the Serapeum's.
        const museSpotsR = [[5, 12], [5, 16], [21, 37], [35, 37], [47, 38], [51, 14], [5, 36], [24, 14]], museSpotsN = [[24, 31], [36, 33], [20, 18], [33, 19]];
        window.mhMouseionLate = () => {
          const O = OVERWORLD_ZONES.alexandria_mouseion; if (!O || MC.__moved) return; MC.__moved = true;
          const gate = {x: 28, y: 41}, east = {x: 51, y: 33}, porch = {x: 28, y: 13};
          for (const R of [INTERIOR_ZONES, OVERWORLD_ZONES]) for (const Z of Object.values(R)) {
            if (Z === O || Z === MC) continue;
            for (const v of Object.values(Z.exits || {})) if (v && v.target === O.id) { const p = Z.id === 'mouseion_oikos' ? porch : gate; v.target = MZ; v.x = p.x; v.y = p.y; }
            if (Z.parentZone === O.id) Z.parentZone = MZ;   // the rooms of the great house now open onto the precinct
            for (const d of Z.districtDoors || []) if (d.target === O.id) {
              d.target = MZ; d.title = 'ムセイオン'; d.label = 'ムセイオンの神域へ入る';
              const ds = Object.getOwnPropertyDescriptor(d, 'spawn'); if (!(ds && ds.get)) d.spawn = Z.id === 'mouseion_oikos' ? porch : Z.id === 'alexandria_q_brucheion' ? east : gate;
            }
          }
          O.landmarks.forEach((l, i) => { const [x, y] = museSpotsR[i] || [10 + i * 2, 41];
            MC.furniture.push({id: l.id, x, y, type: l.propKind === 'papyrus_stand' ? 'scrolls' : 'stoneblock', detailKind: 'stoneblock', label: l.label || l.title, lore: {id: l.id, title: l.label || l.title, description: l.desc || l.description, period: l.period,
              sourceUrl: l.sourceUrl, sourceTitle: l.sourceTitle, kind: MC.loreKind, evidence: l.evidenceText || ('内容は示した史料の要約です。' + museScope), nextStep: '神域を歩き、ほかの記録と照らし合わせましょう。'}}); });
          O.npcs.forEach((n, i) => { const [x, y] = museSpotsN[i] || [22 + i * 2, 35]; MC.npcs.push({...n, x, y}); });
          try { MH_ANCIENT_PLACES[MZ] = 'calliope'; } catch (err) { /* the music keeps its default */ }
        };
        // the crowd of the Museum: scholars on the walk and in the exedra, students, gardeners (estimates)
        {
          let seed = 47; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const skins = ['#c99a72', '#b07f5a', '#9a6a48', '#d2a47c'], hairs = ['#2a1c12', '#3a2c22', '#4a4038', '#8a8278'];
          const base = {trim: null, trousers: null, boots: null, armor: null};
          const scholar = () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: pick(['curly', 'short']), beard: pick(['full', 'full', 'short']), tunic: pick(['#e6dfcf', '#ddd3bd']), len: 'ankle', belt: '#8a7a5a',
            mantle: {style: 'diag', color: pick(['#efe9da', '#e2d8c2', '#cfc3a8'])}, head: 'none', props: [pick(['scroll', 'scroll', 'staff'])]}});
          const town = (props) => ({townsfolk: true, look: {sex: rnd() < .3 ? 'f' : 'm', props}});
          const later = new Set([...museSpotsR, ...museSpotsN].map(([x, y]) => x + ',' + y));   // where the earlier map's records and people will stand
          const free = (x, y) => MC.grid[y] && MC.grid[y][x] === '.' && !later.has(x + ',' + y) && !MC.furniture.some(f => f.x === x && f.y === y) && !MC.npcs.some(n => n.x === x && n.y === y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'm' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .45 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); };
          const walkL = (make, x0, y0, x1, y1) => { if (line(x0, y0, x1, y1)) add(make(), x0, y0, x1, y1); };
          for (let i = 0; i < 6; i++) walkL(scholar, 5, 6 + i * 6, 5, 10 + i * 6);       // on the west walk
          for (let i = 0; i < 6; i++) walkL(scholar, 9 + i * 7, 41, 13 + i * 7, 41);     // on the south walk
          for (let i = 0; i < 4; i++) walkL(scholar, 51, 6 + i * 3, 51, 8 + i * 3);       // on the east walk
          for (let i = 0; i < 6; i++) walkL(i % 2 ? scholar : () => town([]), 28, 15 + i * 4, 28, 17 + i * 4);   // on the garden path
          const [ecx, ecz] = muse.ex;
          for (let i = 0; i < 9; i++) { const a = -1.1 + i * .27, x = ecx + Math.cos(a) * 3.6, z = ecz + Math.sin(a) * 3.6; if (free(Math.round(x), Math.round(z))) add(scholar(), x, z, x, z, Math.atan2(ecx - 1.5 - x, ecz - z)); }   // listening in the exedra
          for (const [x, y] of [[22, 20], [34, 30], [22, 30]]) if (free(x, y)) add(town(['basket']), x, y, x, y, rnd() * 6.28);   // gardeners
          MC.crowd = crowd;
        }
        // ---- 2026-12-12 (10): the Sema, the enclosure of the tombs of the kings and of Alexander, walked at 1.85 m a tile.
        // Strabo 17.1.8: the Sema, part of the palaces, enclosed the burial places of the kings and of Alexander; Ptolemy son
        // of Lagus took the body from Perdiccas; the coffin of Strabo's day was of glass (perhaps alabaster), the first one of
        // gold. Suetonius, Augustus 18.1, and Dio 51.16.5: Augustus viewed the body, crowned it, and would not see the
        // Ptolemies. Dio 76.13.2: Severus (about 200) locked up the tomb. Herodian 4.8.9: Caracalla (215) laid his purple
        // cloak, rings and belts on it. Where the Sema stood and what it looked like are not known: the place on the city
        // map, the size, the wall and gate, the tomb on its podium with columns and a pyramidal roof, the way to a closed
        // door, the long building of the Ptolemies' tombs, the porticoes and the trees are all estimates.
        S.suet = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Augustus*.html', title: 'Suetonius, Life of Augustus 18.1 (LacusCurtius, Loeb translation)'};
        S.dio51 = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/51*.html', title: 'Cassius Dio, Roman History 51.16.5 (LacusCurtius, Loeb translation)'};
        S.dio76 = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/76*.html', title: 'Cassius Dio, Roman History 76.13.2 (LacusCurtius, Loeb translation)'};
        S.herodian = {url: 'https://www.livius.org/sources/content/herodian-s-roman-history/herodian-4.8/', title: 'Herodian, History of the Empire 4.8.6–9 (Echols translation, Livius.org)'};
        const SE = 'alexandria_sema', EW = 45, EH = 47;
        const semaScope = 'セーマの場所と形はいまも見つかっていません。ストラボン『地理書』17.1.8の「王宮の一部で、王たちとアレクサンドロスの墓を囲む区画」という記述をもとにした推定図です（1マス1.85 m）。全図での位置（王宮地区、ムセイオンの東）、広さ（約78 m四方）、囲壁と門、基壇と列柱とピラミッド形の屋根をもつ墓、墓の正面へ続く道と閉じた扉、北のプトレマイオス家の墓所、柱廊、木々はすべて推定です。';
        const sema = (() => {
          const g = []; for (let y = 0; y < EH; y++) g.push(Array(EW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(3, 3, 41, 41, '.');                                      // inside the wall (x 2 and 42, y 2 and 42)
          fill(20, 42, 24, 46, '.');                                     // the gate and the street before it
          fill(9, 4, 35, 9, 'L');                                        // the tombs of the Ptolemies, a long building on the north
          for (let x = 10; x <= 34; x += 3) set(x, 10, 'L');             // its porch
          fill(16, 14, 28, 26, 'L');                                     // the podium of the tomb
          for (let y = 27; y <= 31; y++) { set(20, y, 'L'); set(24, y, 'L'); }   // the walls of the way down to the door
          set(22, 35, 'L');                                              // the altar
          for (let y = 13; y <= 39; y += 2) { set(5, y, 'L'); set(39, y, 'L'); }   // the porticoes on the west and the east
          for (let y = 15; y <= 37; y += 4) for (const x of [9, 13, 31, 35]) set(x, y, 'L');   // trees
          return g.map(r => r.join(''));
        })();
        const SM = {id: SE, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'セーマ — 王たちとアレクサンドロスの墓所', shortTitle: 'セーマ — 王たちとアレクサンドロスの墓所', sub: 'ストラボンの記述にもとづく推定図（1マス1.85 m）', badgeType: 'セーマ', theme: city.theme,
          grid: sema, spawn: {x: 22, y: 41}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'tomb', columnH: 3.0, wallH: 3.2, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#e4dccb', wall2: '#d6ccb6', band: '#9a8a6a', floor: '#d6cdb8', floor2: '#cbc1aa'}, districtDoors: [], crowdR: 30, crowdMax: 34,
          hint: '南の門から入ると、正面が基壇の上のアレクサンドロスの墓、北がプトレマイオス家の墓所です。墓の正面の扉は閉じられていて、中へは入れません。南の門から街の全図へ出られます。',
          siteScope: semaScope, historyNote: semaScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[SE] = SM;
        for (const x of [20, 21, 22, 23, 24]) SM.districtDoors.push({x, y: 46, target: ZID, title: 'アレクサンドリア — 街の全図', label: '門を出て街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === SE); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        door(null, SE, 'セーマ', 'セーマ（王たちの墓所）の門へ入る', [22, 41], [MON.soma[0] + 1, MON.soma[3] + 1]);
        rec3(MON.soma[0] + 1, MON.soma[3] + 3, 'sema', 'セーマ（王たちの墓所）', 'ストラボン『地理書』17.1.8によれば、セーマも王宮の一部で、王たちとアレクサンドロスの葬られた場所を囲む区画だった。場所はいまも見つかっておらず、この地図の位置（ムセイオンの東）と姿は推定。門から中を歩ける。', S.strabo, '前1世紀末の記述');
        // records
        lore(SM, 'enclosure', 17, 40, 'stoneblock', 'セーマという名', 'ストラボン『地理書』17.1.8によれば、セーマ（「墓」の意。写本によってはソーマ「体」）も王宮の一部で、王たちとアレクサンドロスの葬られた場所を囲む区画だった。この地図の囲壁・門・広さ（約78 m四方）・建物の配置はすべて推定。', S.strabo, '前1世紀末の記述');
        lore(SM, 'body', 15, 28, 'stoneblock', '遺体を奪ったプトレマイオス', 'ストラボン『地理書』17.1.8によれば、ラゴスの子プトレマイオス（のちの1世）は、ペルディッカスがバビロンからエジプトへアレクサンドロスの遺体を運んでいたところを奪った。欲と、エジプトを自分のものにしたいという思いからだった、とストラボンは書く。遺体はアレクサンドリアに葬られ、ストラボンの時代にもそこにあった。', S.strabo, '前1世紀末の記述');
        lore(SM, 'coffin', 29, 28, 'stoneblock', '金の棺とガラスの棺', 'ストラボン『地理書』17.1.8によれば、遺体を納めた今の棺はガラスでできている（英訳の注は、雪花石膏かもしれないとする）。プトレマイオス1世が納めた初めの棺は金だったが、コッケス、またパレイサクトスと呼ばれたプトレマイオスが奪った。このプトレマイオスはシリアから来たが、すぐに追われ、奪ったものは役に立たなかった。', S.strabo, '前1世紀末の記述');
        lore(SM, 'augustus', 19, 36, 'stoneblock', '王を見に来たアウグストゥス', 'スエトニウス『アウグストゥス伝』18.1によれば、アウグストゥスはアレクサンドロスの棺と遺体を祠から運び出させて見、金の冠を置き、花をまいて敬意を表した。プトレマイオス家の墓所も見るかと問われると、王を見たかったのであって、死者たちを見たかったのではないと答えた。カッシウス・ディオ『ローマ史』51.16.5は、遺体に触れたとき鼻の一部が欠けたと伝える。', S.suet, '前30年の出来事');
        lore(SM, 'ptolemaeum', 22, 12, 'stoneblock', 'プトレマイオス家の墓所', 'スエトニウス『アウグストゥス伝』18.1はプトレマイオス家の墓所を「プトレマイエウム」と呼び、ストラボンはセーマが王たちの墓を囲む区画だったと書く。この地図では北に長い建物として描いたが、その位置・形・墓の数は推定。', S.suet, '1〜2世紀の記述');
        lore(SM, 'sealed', 22, 27, 'stoneblock', '閉ざされた墓', 'カッシウス・ディオ『ローマ史』76.13.2によれば、セウェルス帝はエジプトを巡ったとき（200年ごろ）、ほとんどすべての神殿から秘密の知識を記した書物を取り上げ、アレクサンドロスの墓を閉ざさせた。これからは誰も遺体を見ることも、その書物を読むこともできないようにするためだった。この地図では墓の正面の扉を閉じた姿に描いたが、墓室が地下にあったか地上にあったかもわかっていない（推定）。', S.dio76, '200年ごろの出来事');
        lore(SM, 'caracalla', 25, 36, 'stoneblock', 'カラカラ帝のささげ物', 'ヘロディアノス『ローマ帝国史』4.8.6–9によれば、カラカラ帝（215年）は、アレクサンドロスの街を見て、街の人びとがもっとも敬う神を拝みたいと書き送ってアレクサンドリアへ来た。街は音楽と香と松明と花で迎えた。皇帝は軍をつれて入り、まず神殿で多くの牛を犠牲にささげ、それからアレクサンドロスの墓へ行き、身に着けていた紫の衣、宝石をはめた指輪、帯など高価なものを外して墓の上に置いた。', S.herodian, '215年の出来事');
        lore(SM, 'where', 27, 40, 'stoneblock', '墓はどこに？', semaScope, S.strabo, '推定');
        talker(SM, 'guard', 'セーマの番兵 ガイオス（創作）', 'pattig', [26, 31],
          'ここから先へは入れない。墓の扉は、セウェルス帝の時から閉じられている。',
          [['中には何があるの？', '大王が眠っていると言われている。だが、私は一度も見たことがない。'],
           ['誰なら入れるの？', '皇帝くらいだろう。カラカラ帝はここへ来て、身に着けていたものを墓にささげたと聞く。']],
          {sex: 'm', skin: '#b07f5a', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#a8452f', len: 'knee', belt: '#2e2218', mantle: {style: 'cape', color: '#6b5a44'}, boots: '#3a2a1e', head: 'none', props: ['pole']});
        talker(SM, 'elder', '年老いた香料商 アンモニオス（創作）', 'pattig', [12, 40],
          'カラカラ帝が来た年、私は子どもだった。街じゅうが花と香で迎えたのに……。',
          [['そのあと何があったの？', '皇帝は若者を集めて、大王の名の部隊にすると言った。集められた者は戻らなかった。父は私を家の奥に隠した。'],
           ['なぜ花と香で迎えたの？', 'アレクサンドリアの者は祭りが好きなのさ。大王の街を見たいという皇帝を、喜んで迎えたんだ。']],
          {sex: 'm', skin: '#c99a72', hair: '#d8d2c8', hairStyle: 'short', beard: 'full', tunic: '#cfc3a8', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'diag', color: '#8a6a4a'}, head: 'none', props: ['staff']});
        talker(SM, 'visitor', 'テッサロニケから来た旅人 アミュンタス（創作）', 'pattig', [31, 13],
          'はるばるマケドニアから大王の墓を見に来たのに、扉は閉じたままだ。',
          [['昔は見られたの？', 'アウグストゥスは棺を運び出させて見たそうだ。金の冠を置き、花をまいたと聞く。'],
           ['これからどうするの？', 'せめてプトレマイオス家の墓所の前で祈っていくよ。']],
          {sex: 'm', skin: '#d2a47c', hair: '#4a4038', hairStyle: 'curly', beard: 'short', tunic: '#d8cdb4', len: 'knee', belt: '#6b4a2a', mantle: {style: 'diag', color: '#5a6b7a'}, head: 'none', props: ['staff']});
        challenger({
          id: 'sema_captain', name: 'セーマの番兵長 アウレリウス・ディオスコロス（創作）', role: 'セーマを守る番兵の長（創作の人物）', city: 'alexandria', sprite: 'roman_centurion', portrait: 'philosopher', rank: 'II', level: 22,
          label: '墓所の試問', accolade: '閉じた扉の番人',
          look: {sex: 'm', skin: '#b07f5a', hair: '#3a2c22', hairStyle: 'short', beard: 'short', tunic: '#a8452f', len: 'knee', belt: '#2e2218', mantle: {style: 'cape', color: '#7a3b2a'}, boots: '#3a2a1e', head: 'none', props: ['vitis']}, type: '伝承', playerType: '釈義', theme: 'アレクサンドロスの墓と皇帝たち',
          intro: 'セーマの前で騒ぐなら、まず大王の墓について答えてもらう。',
          stance: 'アレクサンドロスの墓と、そこを訪れた皇帝たちを、ストラボン・ディオ・ヘロディアノスの記述から確かめる。',
          evidence: 'ストラボン『地理書』17.1.8は棺の材質を、カッシウス・ディオ『ローマ史』76.13.2はセウェルス帝が墓を閉ざさせたことを、ヘロディアノス『ローマ帝国史』4.8.9はカラカラ帝のささげ物を伝える。',
          sources: [S.dio76, S.herodian, S.strabo],
          questions: [
            {src: 0, q: 'セウェルス帝がエジプトで、秘密の知識の書物とともに閉ざさせたものは？', choices: ['アレクサンドロスの墓', 'セラペイオンの書庫', '大灯台の頂の部屋'], answer: 0, hint: '誰も遺体を見られないように、とディオは書きます。',
             explanation: 'カッシウス・ディオ『ローマ史』76.13.2によれば、セウェルス帝はほとんどすべての神殿から秘密の知識を記した書物を取り上げ、アレクサンドロスの墓を閉ざさせた。誰も遺体を見ることも、その書物を読むこともできないようにするためだった。', label: 'カッシウス・ディオ『ローマ史』76.13.2', speech: 'それからずっと、扉は閉じている。'},
            {src: 1, q: 'ヘロディアノスによれば、カラカラ帝がアレクサンドロスの墓の上に置いたものは？', choices: ['紫の衣、宝石の指輪、帯', '金の冠と花', '自分の剣と盾'], answer: 0, hint: '身に着けていたものです。',
             explanation: 'ヘロディアノス『ローマ帝国史』4.8.9によれば、カラカラ帝はまず神殿で多くの牛を犠牲にささげ、それからアレクサンドロスの墓へ行き、紫の衣、宝石をはめた指輪、帯など高価なものを外して墓の上に置いた。金の冠と花は、スエトニウスの伝えるアウグストゥスのささげ物。', label: 'ヘロディアノス『ローマ帝国史』4.8.9', speech: '大王になりたかった皇帝だ。'},
            {src: 2, q: 'ストラボンの時代、アレクサンドロスの遺体を納めた棺は何でできていた？', choices: ['ガラス（雪花石膏とする解釈もある）', '金', '黒い玄武岩'], answer: 0, hint: '初めの金の棺は奪われました。',
             explanation: 'ストラボン『地理書』17.1.8によれば、今の棺はガラスでできていて（英訳の注は雪花石膏かもしれないとする）、プトレマイオス1世が納めた初めの棺は金だった。金の棺はコッケス、またパレイサクトスと呼ばれたプトレマイオスが奪った。', label: 'ストラボン『地理書』17.1.8', speech: '金は奪われ、大王は残った。'}],
          scene: {opening: 'ぶどうの木の杖を手にした男が、閉じた扉の前から歩み出た。\n\n「この墓所に何の用だ。大王の眠りを乱す者には、まず問いに答えてもらう。」',
            choices: [{id: 'body', label: '大王はまだここに眠っているの？', reply: 'そう言われている。だが扉は閉じたままで、確かめた者は今はいない。', trust: 1},
              {id: 'emperors', label: 'ここへ来た皇帝はいるの？', reply: 'アウグストゥスも、カラカラ帝も来た。セウェルス帝は扉を閉じさせた。', trust: 2},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。扉を閉じた皇帝、墓にささげた皇帝、そして棺のことだ。', trust: 1}],
            closing: '答えられたら、扉の前に立つことを許そう。'}
        }, SM, [18, 33]);
        try { MH_ALEX_PLACES.add(SE); } catch (err) { /* the music keeps its default */ }
        // the hook of the Sema: the palace quarter round it, the wall and the gate, the porticoes, the tombs of the Ptolemies,
        // the tomb of Alexander on its podium, the way to the closed door, the altar and the trees (all estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[SE] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#ece5d4'), lime2 = St('#ddd3bc'), marble = St('#f1ece2'), stone = St('#d6c6a4'), tile = St('#b98b62'), roofC = St('#cdb894'), green = St('#5f7a3e'), green2 = St('#3f5a2e');
          const wood = St('#7a5a3a'), sea = St('#2f6f8f'), ground = St('#d3c6a8'), bronze = St('#5b4a2e'), iron = St('#2e2a26'), dark = St('#8a7d66'), edge = St('#b8aa8c');
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const col = (x, z, y0, ht, r, c) => { box(x, y0, z, r * 2.6, .16, r * 2.6, c); e.prism(xi(x, z, r, 10), y0 + .16, y0 + ht - .28, c, M); e.prism(xi(x, z, r * 1.25, 10), y0 + ht - .28, y0 + ht - .1, c, M); box(x, y0 + ht - .1, z, r * 3, .1, r * 3, marble); };
          const gable = (x, z, w, d, y0, rise, c) => {
            for (const s of [-1, 1]) e.quad([x - w / 2, y0, z + s * d / 2], [x + w / 2, y0, z + s * d / 2], [x + w / 2, y0 + rise, z], [x - w / 2, y0 + rise, z], c, M, [x, y0 - 2, z]);
            for (const s of [-1, 1]) e.tri([x + s * w / 2, y0, z - d / 2], [x + s * w / 2, y0, z + d / 2], [x + s * w / 2, y0 + rise, z], marble, M, [x, y0, z]);
          };
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const cypress = (x, z, s = 1) => { e.prism(xi(x, z, .14 * s, 6), 0, .8 * s, wood, M); e.prism(xi(x, z, .55 * s, 8), .7 * s, 4.2 * s, green2, FO); };
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .14 * s, 6), 0, 3.4 * s, wood, M); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 3.4 * s, z], [x + Math.cos(a) * 1.8 * s, 2.8 * s, z + Math.sin(a) * 1.8 * s], [x + Math.cos(a + .3) * 1.8 * s, 2.8 * s, z + Math.sin(a + .3) * 1.8 * s], [x, 3.4 * s, z], green, FO, [x, -10, z]); } };
          // the ground of the palace quarter, the sea in the north, the buildings round the precinct
          e.quad([-240, -.03, -90], [300, -.03, -90], [300, -.03, 290], [-240, -.03, 290], ground, PL, [22, -5, 22]);
          e.quad([-240, -.2, -240], [300, -.2, -240], [300, -.2, -90], [-240, -.2, -90], sea, PL, [22, -5, -150]);
          for (let i = 0; i < 240; i++) {
            const a = hash(i, 11) * 6.283, r = 36 + hash(i, 12) * 120, x = 22 + Math.cos(a) * r * 1.2, z = 22 + Math.sin(a) * r;
            if (z < -88 || (Math.abs(x - 22) < 8 && z > 44 && z < 120)) continue;   // the sea, the street to the gate
            const w = 6 + hash(i, 13) * 14, d = 6 + hash(i, 14) * 12, ht = 4 + hash(i, 15) * 7;
            box(x, 0, z, w, ht, d, hash(i, 16) < .5 ? lime : lime2);
            if (hash(i, 17) < .45) gable(x, z, w, d, ht, 1.4, tile); else box(x, ht, z, w + .3, .25, d + .3, marble);
          }
          for (let i = 0; i < 24; i++) { const a = hash(i, 19) * 6.283, r = 34 + hash(i, 20) * 90; palm(22 + Math.cos(a) * r * 1.2, 22 + Math.sin(a) * r, .9); }
          // the wall and the gate
          const WH = 3.2;
          box(22, 0, 2, 41, WH, 1, lime2); box(2, 0, 22, 1, WH, 41, lime2); box(42, 0, 22, 1, WH, 41, lime2);
          box(10.5, 0, 42, 18, WH, 1, lime2); box(33.5, 0, 42, 18, WH, 1, lime2);
          for (const x of [19, 25]) box(x, 0, 42, 1.2, 4.4, 1.4, lime);
          box(22, 4.4, 42, 7.4, .6, 1.6, marble); gable(22, 42, 7.4, 1.6, 5.0, .9, tile);
          // the porticoes along the west and east walls
          const CH = 3.0;
          for (let y = 13; y <= 39; y += 2) { col(5, y, 0, CH, .22, lime); col(39, y, 0, CH, .22, lime); }
          box(4, CH, 26, 3.4, .16, 28, roofC, PL); box(40, CH, 26, 3.4, .16, 28, roofC, PL);
          // the tombs of the Ptolemies: a long building with a porch and a door for each tomb
          box(22, 0, 6.5, 27, 4.4, 6, lime);
          for (let x = 10; x <= 34; x += 3) col(x, 10, 0, 4.0, .28, marble);
          box(22, 4.0, 10, 26, .4, 1, marble); box(22, 4.4, 7.5, 27.6, .3, 7.6, lime2); gable(22, 7.5, 27.6, 7.6, 4.7, 1.8, tile);
          for (const x of [12, 16.5, 22, 27.5, 32]) box(x, 0, 9.52, 1.4, 2.6, .06, bronze, PL);
          // the tomb of Alexander: a stepped podium, a cella with a colonnade round it, a pyramidal roof
          box(22, 0, 20, 13, 1.2, 13, stone); box(22, 1.2, 20, 12.4, .4, 12.4, edge);
          const Y1 = 1.6, CW = 8, CT = 4.6;
          box(22, Y1, 20, CW, CT, CW, marble);
          for (const v of [-5, -3, -1, 1, 3, 5]) { col(22 + v, 15, Y1, 4.2, .3, marble); col(22 + v, 25, Y1, 4.2, .3, marble); }
          for (const v of [-3, -1, 1, 3]) { col(17, 20 + v, Y1, 4.2, .3, marble); col(27, 20 + v, Y1, 4.2, .3, marble); }
          const YE = Y1 + 4.2; box(22, YE, 20, 11.4, .6, 11.4, lime2); box(22, YE + .6, 20, 11.8, .2, 11.8, marble);
          const YR = YE + .8, AP = YR + 4.2, R = 5.9;
          for (const [a, b] of [[[-R, -R], [R, -R]], [[R, -R], [R, R]], [[R, R], [-R, R]], [[-R, R], [-R, -R]]])
            e.tri([22 + a[0], YR, 20 + a[1]], [22 + b[0], YR, 20 + b[1]], [22, AP, 20], stone, M, [22, YR - 1, 20]);   // the pyramidal roof (estimate)
          box(22, AP, 20, .5, .5, .5, St('#c9a227'));   // a gilt finial (estimate)
          // the way to the closed door: low walls, steps, a bronze door with iron bands
          box(20, 0, 29, .9, 1.0, 5, stone); box(24, 0, 29, .9, 1.0, 5, stone);
          box(22, .004, 29, 3, .012, 5, dark, PL); for (let k = 0; k < 5; k++) box(22, .016, 27.2 + k, 3, .02, .1, edge, PL);
          box(22, 0, 26.48, 2.4, 2.2, .08, bronze, PL); for (const y of [.5, 1.1, 1.7]) box(22, y, 26.43, 2.6, .12, .06, iron, PL);
          box(22, 2.2, 26.45, 3.2, .3, .12, marble);
          // the altar
          box(22, 0, 35, 1.1, .9, 1.1, marble); box(22, .9, 35, 1.3, .14, 1.3, lime2);
          // the trees of the precinct: cypresses and palms
          for (let y = 15; y <= 37; y += 4) for (const x of [9, 13, 31, 35]) ((x + y) % 8 ? cypress : palm)(x, y, .95);
        };
        // the crowd of the Sema: guards on the porticoes, visitors before the tomb and the tombs of the Ptolemies (estimates)
        {
          let seed = 59; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const skins = ['#c99a72', '#b07f5a', '#9a6a48', '#d2a47c'], hairs = ['#2a1c12', '#3a2c22', '#4a4038', '#8a8278'];
          const base = {trim: null, trousers: null, boots: null, armor: null};
          const guard = () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: 'short', beard: pick(['short', 'none']), tunic: pick(['#a8452f', '#c9b38c']), len: 'knee', belt: '#2e2218',
            mantle: {style: 'cape', color: pick(['#7a3b2a', '#6b5a44'])}, boots: '#3a2a1e', head: 'none', props: ['pole']}});
          const town = (props) => ({townsfolk: true, look: {sex: rnd() < .35 ? 'f' : 'm', props}});
          const free = (x, y) => SM.grid[y] && SM.grid[y][x] === '.' && !SM.furniture.some(f => f.x === x && f.y === y) && !SM.npcs.some(n => n.x === x && n.y === y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 's' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .4 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); };
          for (let i = 0; i < 4; i++) { if (line(4, 12 + i * 7, 4, 16 + i * 7)) add(guard(), 4, 12 + i * 7, 4, 16 + i * 7); if (line(40, 14 + i * 7, 40, 18 + i * 7)) add(guard(), 40, 14 + i * 7, 40, 18 + i * 7); }
          for (const x of [19, 25]) if (free(x, 41)) add(guard(), x + .5 * Math.sign(22 - x), 41, x + .5 * Math.sign(22 - x), 41, Math.PI);   // at the gate
          for (let i = 0; i < 10; i++) { const x = 15 + rnd() * 14, y = 32 + rnd() * 7, X = Math.round(x), Y = Math.round(y); if (free(X, Y)) add(town(rnd() < .3 ? ['basket'] : []), X, Y, X, Y, Math.PI * (rnd() < .5 ? 1 : .9)); }   // looking at the tomb
          for (let i = 0; i < 6; i++) { const x0 = 9 + i * 4; if (line(x0, 12, x0 + 2, 12)) add(town([]), x0, 12, x0 + 2, 12); }   // before the tombs of the Ptolemies
          for (let i = 0; i < 4; i++) { const y0 = 15 + i * 6; if (line(11, y0, 11, y0 + 3)) add(town([]), 11, y0, 11, y0 + 3); if (line(33, y0, 33, y0 + 3)) add(town([]), 33, y0, 33, y0 + 3); }
          SM.crowd = crowd;
        }
        // ---- 2026-12-12 (11): the Caesareum (Sebasteion) by the Great Harbour, walked at 1.85 m a tile. Philo, Legatio 151:
        // opposite the best harbour, a temple of Caesar, lofty and huge, full of offerings, paintings and statues, decked with
        // silver and gold, with porticoes, libraries, men's halls, groves, gateways, open terraces and courts, a hope of safety
        // for those who sail out or in. Pliny 36.69: two obelisks at the temple of Caesar by the harbour. The Met's bronze crabs
        // from one of them: re-erected by the prefect Barbarus and the architect Pontius in the 18th year of (probably)
        // Augustus; first set up at Heliopolis by Thutmose III. Eusebius, Church History 6.41: the persecution at Alexandria
        // the year before Decius' edict, and the sacrifices when the edict came (where they were held is not said). The plan,
        // the size, the places and forms of every part, and the Pharos far off are estimates.
        S.philo = {url: 'https://cts.perseids.org/read/greekLit/tlg0018/tlg031/1st1K-eng1/141-160', title: 'Philo, On the Embassy to Gaius 151 (Yonge translation, Perseids)'};
        S.metcrab = {url: 'https://metmuseum.org/art/collection/search/551894', title: 'The Metropolitan Museum of Art, Crab from “Cleopatra’s Needle” (81.2.2)'};
        S.eus6 = {url: 'https://www.newadvent.org/fathers/250106.htm', title: 'Eusebius, Church History 6.41 (NPNF, New Advent)'};
        const CA = 'alexandria_caesareum', CW = 61, CH2 = 53;
        const caesScope = 'カイサレイオン（セバステイオン）の平面は見つかっていません。フィロン『ガイウスへの使節』151の記述（大港に向かい合う、高く大きなカエサルの神殿。奉納の絵と像、金銀の飾り、柱廊・書庫・男たちの広間・森・門・屋根のない台地と中庭）と、プリニウス36.69の港のそばの2本のオベリスクをもとにした推定図です（1マス1.85 m）。広さ（約113 × 98 m）、神殿の向きと形、柱廊と部屋の配置、書庫の部屋、森、門、オベリスクの間隔、遠くのファロスはすべて推定です。';
        const caes = (() => {
          const g = []; for (let y = 0; y < CH2; y++) g.push(Array(CW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(2, 2, 58, 6, '.');                                         // the quay on the harbour
          set(24, 4, 'L'); set(36, 4, 'L');                               // the two obelisks
          fill(28, 7, 32, 7, '.');                                        // the gateway on the harbour side
          fill(4, 8, 56, 46, '.');                                        // inside the walls (x 3 and 57, y 7 and 47)
          fill(28, 47, 32, 52, '.');                                      // the south gate and the street to the city
          fill(4, 9, 10, 45, 'L'); fill(4, 18, 9, 26, '.'); set(10, 22, '.');   // the rooms on the west; one of them, the book room, open
          for (let y = 9; y <= 45; y += 2) { set(12, y, 'L'); set(48, y, 'L'); }   // the porticoes on the west and the east
          fill(50, 9, 56, 45, 'L');                                       // the halls on the east
          fill(23, 16, 37, 31, 'L');                                      // the temple on its podium, facing the harbour
          set(30, 10, 'L');                                               // the altar
          set(18, 14, 'L'); set(42, 14, 'L');                             // statues on bases
          for (let y = 35; y <= 43; y += 4) for (let x = 16; x <= 44; x += 4) if (Math.abs(x - 30) > 2) set(x, y, 'L');   // the grove
          return g.map(r => r.join(''));
        })();
        const CS = {id: CA, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'カイサレイオン — 大港に向かうカエサルの神域', shortTitle: 'カイサレイオン — 大港に向かうカエサルの神域', sub: 'フィロンの記述にもとづく推定図（1マス1.85 m）', badgeType: 'カイサレイオン', theme: city.theme,
          grid: caes, spawn: {x: 30, y: 45}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.0, wallH: 3.2, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#e8e1d0', wall2: '#d9cfb9', band: '#b8a074', floor: '#dad2bf', floor2: '#cfc6b0'}, districtDoors: [], crowdR: 30, crowdMax: 40,
          hint: '南の門から入ると、森の向こうに北の大港を向く神殿があります。西の柱廊の奥に書庫の部屋、東に広間。北の門を出ると波止場で、2本のオベリスクが立っています。南の門から街の全図へ出られます。',
          siteScope: caesScope, historyNote: caesScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[CA] = CS;
        for (const x of [28, 29, 30, 31, 32]) CS.districtDoors.push({x, y: 52, target: ZID, title: 'アレクサンドリア — 街の全図', label: '門を出て街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === CA); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        door(null, CA, 'カイサレイオン', 'カイサレイオン（カエサルの神域）の門へ入る', [30, 45], [MON.caesareum[0] + 2, MON.caesareum[3] + 1]);
        // records
        lore(CS, 'sebasteum', 14, 10, 'stoneblock', 'カエサルの神域', 'フィロン『ガイウスへの使節』151（1世紀）によれば、大港に向かい合ってカエサルの神殿があり、高く大きく、ほかの街のどれよりも美しかった。奉納の絵と像で満たされ、金と銀で飾られ、柱廊・書庫・男たちの広間・森・門・屋根のない台地と中庭がめぐらされていた。港を出る者にも入る者にも、無事を願う望みとなっていた、とフィロンは書く。この地図の配置と形は推定。', S.philo, '1世紀の記述');
        lore(CS, 'offerings', 16, 14, 'stoneblock', '奉納の絵と像', 'フィロン『ガイウスへの使節』151は、この神域が奉納の絵と像で満たされ、金と銀で飾られていたと書く。この地図の台座の上の像と、神殿の前の飾りの形・数・置き場所は推定。', S.philo, '1世紀の記述');
        lore(CS, 'library', 8, 19, 'scrolls', 'カエサルの神域の書庫', 'フィロン『ガイウスへの使節』151は、カエサルの神域をめぐる建物の中に書庫を挙げる。どこにどんな部屋があり、どんな書物があったかは伝わっていない。この地図の西の部屋と書架は推定。', S.philo, '1世紀の記述');
        lore(CS, 'obelisks', 30, 3, 'stoneblock', '港の2本のオベリスク', 'プリニウス『博物誌』36.69によれば、アレクサンドリアの港のそば、カエサルの神殿にオベリスクが2本あった。メトロポリタン美術館の解説によれば、1本はトトメス3世が前1443年ごろヘリオポリスに建て、のちにラメセス2世が文を刻み加えたもので、ローマ人がアレクサンドリアへ移して建て直した。2本の間隔と、波止場の上の位置は推定。', S.pliny, '1世紀の記述');
        lore(CS, 'crab', 37, 5, 'stoneblock', 'オベリスクを支える青銅の蟹', 'メトロポリタン美術館の解説によれば、オベリスクの欠けた角を支えるため、ローマ人は青銅の蟹を4つ置いた。そのうち一つのはさみの内側にラテン語、外側にギリシア語の銘があり、長官バルバルスと建築家ポンティウスが、ある皇帝（おそらくアウグストゥス）の18年にアレクサンドリアでオベリスクを建て直したと記す。美術館は年代を前13年とする。このオベリスクはのちにニューヨークへ運ばれ、蟹の2つが美術館にある。', S.metcrab, '前13年の銘');
        lore(CS, 'riot', 34, 45, 'stoneblock', '勅令の一年前', 'エウセビオス『教会史』6.41.1–5に引くアレクサンドリアの司教ディオニュシオスの手紙によれば、迫害は皇帝の勅令より丸一年前に始まった。ある者が群衆をあおってこの土地の古い信心をかき立て、群衆は信徒の老人メトラスと女クインタを殺し、信徒の家々に押し入った。', S.eus6, '249年ごろの出来事');
        lore(CS, 'edict', 26, 11, 'stoneblock', '勅令が来たとき', 'エウセビオス『教会史』6.41.10–13によれば、デキウス帝の勅令が届くと、皆がおびえた。名を呼ばれると人びとは犠牲の場へ進み出た。青ざめて震える者は群衆に笑われ、自分はもともと信徒ではなかったと言い切って祭壇へ進む者もいた。逃げた者、捕らえられて牢で耐えた者、責めの末に屈した者もいた。手紙は犠牲の場所を書いていないので、この神域の祭壇で行われたかどうかはわからない（推定）。', S.eus6, '250年の出来事');
        lore(CS, 'where', 26, 45, 'stoneblock', 'この地図について', caesScope, S.philo, '推定');
        for (let y = 19; y <= 25; y++) prop(CS, 4, y, 'scrolls', '巻物の棚');
        talker(CS, 'neokoros', '神殿の世話役 ヘラクレイオス（創作）', 'pattig', [33, 12],
          'この神殿は、大港に入る船から真っ先に見える。皇帝の像の前には、今朝も香が絶えない。',
          [['ここには何があるの？', '柱廊に書庫、広間に森、門と中庭。金と銀の奉納の品もある。一日では見きれないよ。'],
           ['港のオベリスクは？', '昔の王たちのものを、ローマの長官が運んで建て直したと聞く。足もとの青銅の蟹を見てごらん。']],
          {sex: 'm', skin: '#c99a72', hair: '#3a2c22', hairStyle: 'short', beard: 'short', tunic: '#f0ebdf', len: 'ankle', belt: '#c9a227', mantle: {style: 'diag', color: '#f6f3ec'}, head: 'none', props: ['lamp']});
        talker(CS, 'sailor', '出航を待つ船乗り パムーン（創作）', 'pattig', [40, 5],
          '出航の前には、ここで祈っていくのさ。帰ってきて神殿の屋根が見えると、やっと生きた心地がする。',
          [['どこへ行くの？', 'ローマへ穀物を運ぶ。風しだいだが、ひと月はかかる。'],
           ['灯台は見える？', 'ほら、北西の島の上に。夜は火が見える。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#a8916a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['pole']});
        talker(CS, 'librarian', '書庫の番 ディデュモス（創作）', 'pattig', [6, 23],
          'ここはカエサルの神域の書庫だ。ムセイオンほど大きくはないが、港の役人も学者もよく読みに来る。',
          [['どんな本があるの？', '詩も歴史も、皇帝たちの勅令の写しもある。だが何巻あるかは数えたことがない。'],
           ['借りられるの？', 'ここで読むだけだ。写したいなら、写字の者を連れてきなさい。']],
          {sex: 'm', skin: '#d2a47c', hair: '#8a8278', hairStyle: 'short', beard: 'full', tunic: '#ddd3bd', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'diag', color: '#cfc3a8'}, head: 'none', props: ['scroll']});
        talker(CS, 'christian', '信徒の女 タイシス（創作）', 'pattig', [20, 44],
          'あの勅令の年のことは、今も夢に見ます。名を呼ばれた人たちが、一人ずつ祭壇の前へ進んでいきました。',
          [['あなたはどうしたの？', '夫と子どもと、しばらく町の外へ逃れました。戻ってきても、隣の人の顔をまっすぐ見られませんでした。'],
           ['今は大丈夫なの？', '司教さまは、屈した人も悔い改めれば迎えると言われます。皆がそれに賛成しているわけではありませんが。']],
          {sex: 'f', skin: '#c99a72', hair: '#2a1c12', hairStyle: 'bun', beard: 'none', tunic: '#8a6a4a', len: 'ankle', belt: '#4a3626', mantle: {style: 'palla', color: '#5a4a3a'}, head: 'none', props: []});
        challenger({
          id: 'caesareum_priest', name: 'カエサルの神殿の神官 ティベリオス・クラウディオス・アポリナリオス（創作）', role: 'カイサレイオンの神官（創作の人物）', city: 'alexandria', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 22,
          label: '神域の試問', accolade: '大港の神域', type: '伝承', playerType: '釈義', theme: 'カエサルの神域とオベリスク',
          intro: '皇帝の神域で論じたいなら、まずこの神域とその歴史を答えてもらおう。',
          stance: 'カエサルの神域とオベリスク、そしてここで起きたかもしれないことを、フィロン・美術館の解説・エウセビオスから確かめる。',
          evidence: 'フィロン『ガイウスへの使節』151は神域の建物を、メトロポリタン美術館の解説はオベリスクの蟹の銘を、エウセビオス『教会史』6.41はデキウス帝の勅令の時のアレクサンドリアを伝える。',
          sources: [S.philo, S.metcrab, S.eus6],
          questions: [
            {src: 0, q: 'フィロンによれば、カエサルの神域をめぐっていたものは？', choices: ['柱廊・書庫・広間・森・門・中庭', '競馬場と浴場と劇場', '船倉と波止場と灯台'], answer: 0, hint: '学びと散策のための場所もありました。',
             explanation: 'フィロン『ガイウスへの使節』151によれば、大港に向かい合うカエサルの神殿のまわりには、柱廊・書庫・男たちの広間・森・門・屋根のない台地と中庭があった。', label: 'フィロン『ガイウスへの使節』151', speech: '神殿だけが神域ではないのだ。'},
            {src: 1, q: 'オベリスクを支えた青銅の蟹の銘によれば、アレクサンドリアでオベリスクを建て直したのは？', choices: ['長官バルバルスと建築家ポンティウス', 'クレオパトラとアントニウス', 'ハドリアヌス帝とアンティノオス'], answer: 0, hint: '長官と建築家の二人です。',
             explanation: 'メトロポリタン美術館の解説によれば、蟹のはさみのラテン語とギリシア語の銘は、長官バルバルスと建築家ポンティウスが、ある皇帝（おそらくアウグストゥス）の18年にアレクサンドリアでオベリスクを建て直したと記す。', label: 'メトロポリタン美術館「クレオパトラの針の蟹」', speech: '蟹は黙って、千七百年近い重さを支えている。'},
            {src: 2, q: 'ディオニュシオスの手紙によれば、デキウス帝の勅令が届いたとき、人びとはどのように犠牲の場へ進み出た？', choices: ['名を呼ばれて', 'くじに当たって', '家の戸口に印をつけられて'], answer: 0, hint: '一人ずつ、名前で。',
             explanation: 'エウセビオス『教会史』6.41.11によれば、勅令が届くと皆がおびえ、名を呼ばれた人びとが犠牲の場へ進み出た。青ざめて震える者は群衆に笑われた。手紙は場所を書いていない。', label: 'エウセビオス『教会史』6.41.11', speech: 'あの年のことを、この街は忘れていない。'}],
          scene: {opening: '神殿の階段の上から、白い衣の神官が下りてきた。\n\n「大港の神域へようこそ。ここで論じたいのなら、まずこの神域のことを知ってもらおう。」',
            choices: [{id: 'harbour', label: 'なぜ港に向いているの？', reply: '船乗りは、出るときも帰るときもこの神殿を見る。無事の望みがここにあるのだ。', trust: 1},
              {id: 'edict', label: '勅令の年、ここで何があったの？', reply: '……多くの者が名を呼ばれ、香をくべた。それがこの祭壇だったかどうか、私は言わない。', trust: 2},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。神域、オベリスク、そして勅令の年のこと。', trust: 1}],
            closing: '答えられたら、書庫で続きを話そう。'}
        }, CS, [28, 12]);
        try { MH_ALEX_PLACES.add(CA); } catch (err) { /* the music keeps its default */ }
        // the hook of the Caesareum: the harbour and the Pharos far off, the quay and the obelisks with their crabs, the walls
        // and gates, the porticoes, the book rooms and the halls, the temple on its podium, the altar, statues and the grove
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[CA] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#ece5d4'), lime2 = St('#ddd3bc'), marble = St('#f1ece2'), stone = St('#d6c6a4'), tile = St('#b98b62'), roofC = St('#cdb894'), green = St('#5f7a3e'), green2 = St('#4e6a34');
          const wood = St('#7a5a3a'), sea = St('#2f6f8f'), ground = St('#d3c6a8'), granite = St('#9c5a4a'), bronze = St('#6b5a32'), gold = St('#c9a227'), dark = St('#3a2c22');
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const col = (x, z, y0, ht, r, c) => { box(x, y0, z, r * 2.6, .16, r * 2.6, c); e.prism(xi(x, z, r, 10), y0 + .16, y0 + ht - .28, c, M); e.prism(xi(x, z, r * 1.25, 10), y0 + ht - .28, y0 + ht - .1, c, M); box(x, y0 + ht - .1, z, r * 3, .1, r * 3, marble); };
          const gableZ = (x, z, w, d, y0, rise, c) => {   // ridge along z
            for (const s of [-1, 1]) e.quad([x + s * w / 2, y0, z - d / 2], [x + s * w / 2, y0, z + d / 2], [x, y0 + rise, z + d / 2], [x, y0 + rise, z - d / 2], c, M, [x, y0 - 2, z]);
            for (const s of [-1, 1]) e.tri([x - w / 2, y0, z + s * d / 2], [x + w / 2, y0, z + s * d / 2], [x, y0 + rise, z + s * d / 2], marble, M, [x, y0, z]);
          };
          const gableX = (x, z, w, d, y0, rise, c) => {   // ridge along x
            for (const s of [-1, 1]) e.quad([x - w / 2, y0, z + s * d / 2], [x + w / 2, y0, z + s * d / 2], [x + w / 2, y0 + rise, z], [x - w / 2, y0 + rise, z], c, M, [x, y0 - 2, z]);
            for (const s of [-1, 1]) e.tri([x + s * w / 2, y0, z - d / 2], [x + s * w / 2, y0, z + d / 2], [x + s * w / 2, y0 + rise, z], marble, M, [x, y0, z]);
          };
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const tree = (x, z, s = 1) => { e.prism(xi(x, z, .18 * s, 6), 0, 1.4 * s, wood, M); e.prism(xi(x, z, 1.1 * s, 8), 1.2 * s, 2.8 * s, hash(x, z) < .5 ? green : green2, FO); };
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .14 * s, 6), 0, 3.4 * s, wood, M); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 3.4 * s, z], [x + Math.cos(a) * 1.8 * s, 2.8 * s, z + Math.sin(a) * 1.8 * s], [x + Math.cos(a + .3) * 1.8 * s, 2.8 * s, z + Math.sin(a + .3) * 1.8 * s], [x, 3.4 * s, z], green, FO, [x, -10, z]); } };
          // the ground of the city to the south, the harbour to the north, the Pharos far off on its island (estimate)
          e.quad([-260, -.03, 1.5], [320, -.03, 1.5], [320, -.03, 300], [-260, -.03, 300], ground, PL, [30, -5, 40]);
          e.quad([-260, -.2, -900], [320, -.2, -900], [320, -.2, 1.5], [-260, -.2, 1.5], sea, PL, [30, -5, -200]);
          box(30, -.2, 1.2, 57, .25, .6, stone);   // the edge of the quay
          { const px = -330, pz = -820;   // the lighthouse, about 2 km to the north-west: three storeys (estimate)
            box(px, 0, pz, 60, 4, 60, lime2); box(px, 4, pz, 30, 30, 30, St('#f3efe6')); box(px, 34, pz, 18, 16, 18, St('#efeadf'));
            e.prism(xi(px, pz, 8, 8), 50, 60, St('#efeadf'), M); box(px, 60, pz, 6, 4, 6, gold); }
          for (let i = 0; i < 6; i++) { const x = -40 + i * 22, z = -30 - hash(i, 3) * 60; box(x, 0, z, 5, 1.2, 14, wood); e.prism(xi(x, z, .2, 6), 1.2, 9, wood, M); box(x, 5, z, .2, 3.6, 7, St('#e8dcc0'), PL); }   // ships at anchor
          for (let i = 0; i < 150; i++) {   // houses of the city to the south, east and west
            const a = hash(i, 21) * 3.14, r = 40 + hash(i, 22) * 110, x = 30 + Math.cos(a) * r * 1.3, z = 26 + Math.sin(a) * r;
            if (z < 4 || (Math.abs(x - 30) < 8 && z > 48 && z < 140)) continue;
            const w = 6 + hash(i, 23) * 14, d = 6 + hash(i, 24) * 12, ht = 4 + hash(i, 25) * 8;
            box(x, 0, z, w, ht, d, hash(i, 26) < .5 ? lime : lime2); box(x, ht, z, w + .3, .25, d + .3, marble);
          }
          // the two obelisks of red granite, about 21 m (11.4 tiles), on bases with a bronze crab at each corner
          for (const ox of [24, 36]) {
            box(ox, 0, 4, 2.6, .9, 2.6, stone); box(ox, .9, 4, 2.2, .3, 2.2, marble);
            for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(ox + a * .62, 1.2, 4 + b * .62, .42, .16, .42, bronze);
            e.prism([[ox - .68, 3.32], [ox + .68, 3.32], [ox + .68, 4.68], [ox - .68, 4.68]], 1.36, 12.2, granite, M);
            e.prism([[ox - .68, 3.32], [ox + .68, 3.32], [ox + .68, 4.68], [ox - .68, 4.68]], 12.2, 12.21, granite, M);
            const T = 12.2, A = 13.0, q = [[-.42, -.42], [.42, -.42], [.42, .42], [-.42, .42]];
            e.prism(q.map(([a, b]) => [ox + a * 1.55, 4 + b * 1.55]), T - .01, T, granite, M);
            for (let k = 0; k < 4; k++) { const [a1, b1] = q[k], [a2, b2] = q[(k + 1) % 4]; e.tri([ox + a1 * 1.6, T, 4 + b1 * 1.6], [ox + a2 * 1.6, T, 4 + b2 * 1.6], [ox, A, 4], gold, M, [ox, T - 1, 4]); }   // a gilt cap (estimate)
          }
          // the walls and the gates
          const WH = 3.4;
          box(14.5, 0, 7, 25, WH, 1, lime2); box(45.5, 0, 7, 25, WH, 1, lime2);
          box(3, 0, 27, 1, WH, 41, lime2); box(57, 0, 27, 1, WH, 41, lime2);
          box(15, 0, 47, 25, WH, 1, lime2); box(45, 0, 47, 25, WH, 1, lime2);
          for (const [z, ww] of [[7, 7.4], [47, 7.4]]) { for (const x of [27, 33]) box(x, 0, z, 1.2, 5.2, 1.6, lime); box(30, 5.2, z, ww, .7, 1.8, marble); gableX(30, z, ww, 1.8, 5.9, 1.1, tile); }
          for (const x of [28.6, 31.4]) col(x, 7, 0, 5.0, .3, marble);
          // the porticoes, the book rooms on the west and the halls on the east
          const CH = 3.2;
          for (let y = 9; y <= 45; y += 2) { col(12, y, 0, CH, .24, lime); col(48, y, 0, CH, .24, lime); }
          box(11, CH, 27, 2.6, .18, 38, roofC, PL); box(49, CH, 27, 2.6, .18, 38, roofC, PL);
          box(7, 0, 13, 7, 4.2, 9, lime); box(7, 0, 36, 7, 4.2, 19, lime);   // the rooms on the west (the book room between is drawn open)
          box(7, 0, 17, 7, 4.2, 1, lime2); box(7, 0, 27, 7, 4.2, 1, lime2); box(10, 0, 19.5, 1, 4.2, 4, lime2); box(10, 0, 24.5, 1, 4.2, 4, lime2); box(3.5, 0, 22, 1, 4.2, 9, lime2);
          box(7, 4.2, 27, 7.6, .3, 38, lime2);
          box(53, 0, 27, 7, 4.6, 37, lime); box(53, 4.6, 27, 7.6, .3, 37.6, lime2);
          for (const z of [13, 21, 29, 37, 43]) box(49.47, 0, z, .06, 2.6, 1.6, dark, PL);   // the doors of the halls
          // the temple: a podium with steps to the north, six columns across the front, a gabled roof facing the harbour
          box(30, 0, 23.5, 15, 1.8, 16, stone); box(30, 1.8, 23.5, 14.4, .2, 15.4, marble);
          for (let k = 0; k < 6; k++) box(30, k * .3, 15.2 - k * .35, 9, .3, .7 + k * .35, k % 2 ? stone : lime2);
          box(30, 2, 26, 10, 6.2, 10, marble);
          for (let k = 0; k < 6; k++) col(25 + k * 2, 17.2, 2, 6.0, .36, marble);
          for (const z of [19.4, 21.6]) { col(25, z, 2, 6.0, .36, marble); col(35, z, 2, 6.0, .36, marble); }
          box(30, 8, 23.5, 11.6, .9, 15, lime2); gableZ(30, 23.5, 11.6, 15, 8.9, 2.6, tile);
          box(30, 2, 20.96, 2.2, 3.8, .08, bronze, PL);   // the doors
          // the altar, the statues on their bases, a gilt statue before the temple (estimate)
          box(30, 0, 10, 1.6, 1.1, 1.2, marble); box(30, 1.1, 10, 1.8, .16, 1.4, lime2);
          for (const x of [18, 42]) { box(x, 0, 14, 1.2, 1.4, 1.2, stone); box(x, 1.4, 14, .5, 1.8, .4, marble); e.prism(xi(x, 14, .2, 8), 3.2, 3.5, marble, M); }
          // the grove
          for (let y = 35; y <= 43; y += 4) for (let x = 16; x <= 44; x += 4) if (Math.abs(x - 30) > 2) ((x + y) % 8 ? tree : palm)(x, y, .95);
        };
        // the crowd of the Caesareum: sailors and porters on the quay, worshippers before the temple, readers in the porticoes
        {
          let seed = 71; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
          const town = (props) => ({townsfolk: true, look: {sex: rnd() < .3 ? 'f' : 'm', props}});
          const free = (x, y) => CS.grid[y] && CS.grid[y][x] === '.' && !CS.furniture.some(f => f.x === x && f.y === y) && !CS.npcs.some(n => n.x === x && n.y === y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'c' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .45 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); };
          for (let i = 0; i < 8; i++) { const x0 = 4 + i * 7; if (line(x0, 2, x0 + 4, 2)) add(town(rnd() < .5 ? ['jar'] : ['sack']), x0, 2, x0 + 4, 2); }   // on the quay
          for (let i = 0; i < 6; i++) { const x0 = 6 + i * 9; if (line(x0, 6, x0 + 3, 6)) add(town([]), x0, 6, x0 + 3, 6); }
          for (let i = 0; i < 8; i++) { const x = 25 + Math.round(rnd() * 10), y = 11 + Math.round(rnd() * 3); if (free(x, y)) add(town(rnd() < .3 ? ['basket'] : []), x, y, x, y, Math.PI); }   // before the temple
          for (let i = 0; i < 5; i++) { const y0 = 10 + i * 7; if (line(11, y0, 11, y0 + 4)) add(town(['scroll']), 11, y0, 11, y0 + 4); if (line(49, y0, 49, y0 + 4)) add(town([]), 49, y0, 49, y0 + 4); }   // in the porticoes
          for (let i = 0; i < 6; i++) { const x0 = 14 + i * 5; if (line(x0, 33, x0 + 3, 33)) add(town([]), x0, 33, x0 + 3, 33); }   // by the grove
          CS.crowd = crowd;
        }
        // ---- 2026-12-12 (12): the Gymnasium, walked at 1.85 m a tile. Strabo 17.1.10: the most beautiful public building of
        // the city, with porticoes more than a stadium long (the Loeb note: the court of justice and the groves are "in the
        // middle" of the city, not of the Gymnasium). No plan of it has been found, so its parts follow the Greek palaestra and
        // xystus that Vitruvius 5.11 describes: a peristyle of about two stadia round, three single porticoes with exedrae for
        // philosophers, a double portico on the south with the ephebeum and the rooms for oil, dust, the punching-bag and the
        // baths, an outer double portico, a covered xystus with a sunken track, open walks (paradromides) and planted walks
        // with seats. Philo, In Flaccum 36-39 and 138-139: crowds gathered in the gymnasium. Every size and place is estimated.
        S.vitruvius = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/5*.html', title: 'Vitruvius, On Architecture 5.11 (LacusCurtius, Gwilt translation)'};
        S.flaccus = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Philo/in_Flaccum*.html', title: 'Philo, In Flaccum 36–39 and 138–139 (LacusCurtius, Yonge translation)'};
        const GY = 'alexandria_gymnasium', GW = 116, GH = 72;
        const gymScope = 'ギュムナシオンの平面は見つかっていません。ストラボン17.1.10（街でいちばん美しい公共の建物で、柱廊は1スタディオン〔約185 m〕より長い）と、ウィトルウィウス『建築について』5.11のギリシアのパライストラとクシュストスの記述を組み合わせた推定図です（1マス1.85 m、約215 × 133 m）。柱廊の長さ、中庭の大きさ、部屋の並び、森、門の位置、まわりの建物はすべて推定です。ストラボンが「真ん中」にあるとする法廷と森は、ローブ版の注によれば街の真ん中のことで、ギュムナシオンの中とは限りません。';
        const gym = (() => {
          const g = []; for (let y = 0; y < GH; y++) g.push(Array(GW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(1, 1, 114, 4, '.'); fill(56, 5, 113, 5, '.'); fill(15, 5, 16, 5, '.');   // the outer double portico on the north; its ways into the planted walks and the palaestra
          for (let x = 3; x <= 113; x += 2) set(x, 4, 'L');                  // its outer row of columns
          for (let x = 4; x <= 112; x += 4) set(x, 2, 'L');                  // its inner row
          fill(5, 6, 54, 56, '.');                                           // the palaestra (wall at x 4 and 55, y 5 and 57)
          for (let x = 10; x <= 49; x += 1) for (const y of [11, 42]) if ((x - 10) % 2 === 0) set(x, y, 'L');   // the peristyle: north and south rows
          for (let y = 13; y <= 41; y += 2) { set(10, y, 'L'); set(49, y, 'L'); }   // west and east rows
          for (let x = 10; x <= 49; x += 2) set(x, 46, 'L');                 // the inner row of the double portico on the south
          fill(5, 50, 54, 56, 'L'); fill(25, 50, 34, 55, '.');               // the rooms on the south; the ephebeum open
          for (let x = 26; x <= 33; x++) set(x, 6, 'L');                     // the exedra in the north portico (seats)
          for (let y = 24; y <= 31; y++) set(5, y, 'L');                     // the exedra in the west portico
          for (let y = 18; y <= 25; y++) set(54, y, 'L');                    // the exedra in the east portico
          fill(55, 30, 55, 32, '.');                                         // the door from the palaestra to the planted walks
          fill(56, 6, 113, 57, '.');                                         // the planted walks (wall at x 114)
          for (let y = 9; y <= 54; y += 5) for (let x = 60; x <= 110; x += 5) if (y !== 29 && y !== 34 && x !== 85) set(x, y, 'L');   // the trees
          for (const [x, y] of [[72, 31], [98, 31], [85, 20], [85, 44]]) set(x, y, 'L');   // seats among the trees
          fill(1, 59, 114, 66, '.');                                         // the xystus and the open walk (wall at y 58 and 67)
          fill(28, 57, 31, 58, '.'); fill(84, 58, 87, 58, '.');              // the doors from the palaestra and the walks to the xystus
          for (let x = 2; x <= 113; x += 2) set(x, 63, 'L');                 // the columns of the xystus
          fill(56, 67, 60, 71, '.');                                         // the gate on the street
          return g.map(r => r.join(''));
        })();
        const GS = {id: GY, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'school', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ギュムナシオン — 1スタディオンを超える柱廊', shortTitle: 'ギュムナシオン — 1スタディオンを超える柱廊', sub: 'ストラボンとウィトルウィウスにもとづく推定図（1マス1.85 m）', badgeType: 'ギュムナシオン', theme: city.theme,
          grid: gym, spawn: {x: 58, y: 65}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.2, wallH: 3.4, camPitch: .9, camDist: 15,
          archOverrides: {wall: '#e8e1d0', wall2: '#d9cfb9', band: '#b8a074', floor: '#dcd3bf', floor2: '#d0c7b1'}, districtDoors: [], crowdR: 34, crowdMax: 46,
          hint: '南の門から入ると、東西に長いクシュストス（屋根のある走路）。北の戸口から、西は列柱に囲まれた砂の中庭（パライストラ）、東は木立の散歩道です。中庭の南の二重の柱廊にエフェーベイオンと油・砂・浴場の部屋、ほかの三方の柱廊に哲学者の座るエクセドラがあります。南の門から街の全図へ出られます。',
          siteScope: gymScope, historyNote: gymScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[GY] = GS;
        for (const x of [56, 57, 58, 59, 60]) GS.districtDoors.push({x, y: 71, target: ZID, title: 'アレクサンドリア — 街の全図', label: '門を出て街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === GY); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        door(null, GY, 'ギュムナシオン', 'ギュムナシオンの門へ入る', [58, 65], [MON.gymnasium[0] + 1, MON.gymnasium[3] + 1]);
        // records
        lore(GS, 'beautiful', 54, 65, 'stoneblock', '街でいちばん美しい建物', 'ストラボン『地理書』17.1.10によれば、ギュムナシオンは街でいちばん美しい公共の建物で、柱廊は1スタディオン（約185 m）より長い。大通りは墓地の方からギュムナシオンの前を通ってカノーポス門まで続く。この地図ではクシュストスと北の柱廊を約210 mにした。長さと配置は推定。', S.strabo, '前1世紀末の記述');
        lore(GS, 'middle', 86, 30, 'stoneblock', '「真ん中」の法廷と森', 'ストラボン『地理書』17.1.10は、ギュムナシオンの柱廊のことを書いたすぐあとに、真ん中に法廷と森があると書く。ローブ版の注は、この「真ん中」を街の真ん中の意味にとり、ギュムナシオンの中とはしない。この地図の木立は、ウィトルウィウスが運動場の柱廊のあいだに置く植え込みと散歩道にならったもので、ストラボンの森そのものではない（推定）。', S.strabo, '前1世紀末の記述');
        lore(GS, 'palaestra', 13, 14, 'stoneblock', 'パライストラ（中庭と列柱）', 'ウィトルウィウス『建築について』5.11.1によれば、パライストラは正方形か長方形の列柱の中庭で、まわりを一周するとおよそ2スタディオン（約370 m）。三方の柱廊は一重、南は二重にして、風に吹かれた雨が奥へ入らないようにする。この地図の中庭（約74 × 59 m）と柱の数は推定。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'exedra', 29, 8, 'stoneblock', '哲学者のエクセドラ', 'ウィトルウィウス『建築について』5.11.2によれば、一重の三つの柱廊には座席のある広いエクセドラがあり、哲学者や弁論家など学問を好む人びとが座って論じ合う。この地図では北・西・東の柱廊に一つずつ置いた。大きさと形は推定。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'ephebeum', 29, 52, 'stoneblock', 'エフェーベイオン', 'ウィトルウィウス『建築について』5.11.2によれば、二重の柱廊の真ん中に、座席のある大きなエクセドラ、エフェーベイオン（若者の間）を置く。長さは幅より3分の1長い。この地図の大きさ（約18 × 11 m）は推定。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'rooms_right', 40, 48, 'stoneblock', '砂袋の間・砂の間・水浴', 'ウィトルウィウス『建築について』5.11.2によれば、エフェーベイオンの右に砂袋（コーリュコス）を打つ間、その隣に体に砂をまぶす間（コニステーリオン）、柱廊の角に冷たい水浴（ルーテーリオン）がある。この地図の部屋の並びはこれに従ったが、大きさと戸口の位置は推定で、中へは入れない。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'rooms_left', 19, 48, 'stoneblock', '油の間・浴場', 'ウィトルウィウス『建築について』5.11.2によれば、エフェーベイオンの左に油の間（エライオテシオン）、その隣に冷えた部屋、そこから角の焚き口へ通路がある。冷えた部屋の奥に、長さが幅の2倍の丸天井の汗の部屋があり、片側に乾いた蒸し風呂（ラコーニクム）、もう片側に熱い浴槽がある。この地図の部屋の大きさは推定で、中へは入れない。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'xystus', 40, 59, 'stoneblock', 'クシュストス（屋根のある走路）', 'ウィトルウィウス『建築について』5.11.3–4によれば、外の柱廊のうち一つは、壁ぎわと柱ぎわに幅10ペース（約3 m）以上の通路を残し、真ん中を1.5ペース（約45 cm）下げて2段で下りる、幅12ペース（約3.6 m）以上の走路にする。服を着て歩く人が、油を塗って練習する競技者に邪魔されないためで、冬に屋根の下で練習するこの柱廊をクシュストスと呼ぶ。この地図の長さ（約210 m）は推定。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'paradromis', 70, 65, 'stoneblock', '屋根のない散歩道', 'ウィトルウィウス『建築について』5.11.4によれば、クシュストスと二重の柱廊のそばに屋根のない散歩道（パラドロミス）があり、冬の晴れた日には競技者がそこで練習する。クシュストスと柱廊のあいだには植え込みか木立を置き、木々のあいだに散歩道とモルタルの座席を設ける。その奥に、大勢が見物できる競技場を置く。この地図では競技場は描いていない。', S.vitruvius, '前1世紀末の記述');
        lore(GS, 'crowds', 44, 14, 'stoneblock', '群衆の集まる場', 'フィロン『フラックス反駁』36–39によれば、38年、ユダヤの王アグリッパがアレクサンドリアに来たとき、群衆はカラバスという狂人をギュムナシオンへ連れて行き、王の姿に仕立ててあざけった。138–139は、ある者が群衆を雇ってギュムナシオンに集めたことを書く。ギュムナシオンは運動の場であると同時に、街の人びとが集まる場だった。', S.flaccus, '1世紀の出来事');
        lore(GS, 'where', 60, 66, 'stoneblock', 'この地図について', gymScope, S.vitruvius, '推定');
        talker(GS, 'gymnasiarch', 'ギュムナシアルコス ヘルミアス（創作）', 'pattig', [30, 45],
          '今年のギュムナシオンの世話は私の番だ。若者たちの油を切らすわけにはいかない。',
          [['ギュムナシアルコスって何？', 'ギュムナシオンをあずかる役だ。名誉だが、費用は自分の財布から出る。'],
           ['ここで何を学ぶの？', '体を鍛え、文字と詩と弁論を学ぶ。エクセドラでは哲学者の話も聞ける。']],
          {sex: 'm', skin: '#c99a72', hair: '#4a4038', hairStyle: 'short', beard: 'full', tunic: '#f0ebdf', len: 'ankle', belt: '#c9a227', mantle: {style: 'diag', color: '#ece3cf'}, head: 'none', props: ['staff']});
        talker(GS, 'ephebe', 'エフェーボスの若者 ディオン（創作）', 'pattig', [34, 28],
          '今日はレスリングの練習。砂の間で体に砂をまぶしてから、中庭に出るんだ。',
          [['なぜ砂をまぶすの？', '油を塗った体は滑るだろう？ 砂をつけると組みやすくなるんだ。'],
           ['冬はどうするの？', '雨の日は屋根のある走路で走る。下がった道だから、歩く人の邪魔にならない。']],
          {sex: 'm', skin: '#b07f5a', hair: '#2a1c12', hairStyle: 'short', beard: 'none', tunic: '#e8dcc0', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: []});
        talker(GS, 'philosopher', 'エクセドラの哲学者 アンモニオス（創作）', 'pattig', [30, 8],
          '若者は体を鍛えたあと、ここへ来て座る。体と魂の両方を鍛えるのが、ギュムナシオンというものだ。',
          [['何を話しているの？', '今日は徳は教えられるかという問いだ。答えはまだ出ていない。'],
           ['誰でも聞けるの？', '静かに座るなら、誰でも。']],
          {sex: 'm', skin: '#d2a47c', hair: '#8a8278', hairStyle: 'short', beard: 'full', tunic: '#ddd3bd', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'diag', color: '#cfc3a8'}, head: 'none', props: ['scroll']});
        challenger({
          id: 'gymnasium_trainer', name: '体育教師 ポリュデウケス（創作）', role: 'ギュムナシオンで若者を教えるパイドトリベース（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 22,
          label: '中庭の試問', accolade: '1スタディオンの柱廊', type: '伝承', playerType: '釈義', theme: 'ギュムナシオンの造り',
          look: {sex: 'm', skin: '#a8714c', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#e8dcc0', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['pole']},
          intro: '中庭で組み合う前に、このギュムナシオンの造りを答えてもらおう。',
          stance: 'ギュムナシオンの柱廊、パライストラ、クシュストスの造りを、ストラボンとウィトルウィウスの記述から確かめる。',
          evidence: 'ストラボン『地理書』17.1.10はギュムナシオンの柱廊の長さを、ウィトルウィウス『建築について』5.11はパライストラとクシュストスの造りを伝える。',
          sources: [S.strabo, S.vitruvius],
          questions: [
            {src: 0, q: 'ストラボンによれば、アレクサンドリアのギュムナシオンの柱廊の長さは？', choices: ['1スタディオンより長い', '半スタディオンほど', '10スタディオン'], answer: 0, hint: '約185 mを超えます。',
             explanation: 'ストラボン『地理書』17.1.10によれば、ギュムナシオンは街でいちばん美しい公共の建物で、柱廊は1スタディオンより長い。', label: 'ストラボン『地理書』17.1.10', speech: '走ってみれば、その長さがわかる。'},
            {src: 1, q: 'ウィトルウィウスによれば、パライストラの列柱のうち二重にするのはどの側で、なぜ？', choices: ['南。風に吹かれた雨が奥へ入らないように', '北。冬の日ざしを入れるために', '東。朝日をさえぎるために'], answer: 0, hint: '雨と風に関係があります。',
             explanation: 'ウィトルウィウス『建築について』5.11.1によれば、三方の柱廊は一重、南は二重にする。風に吹かれた雨が奥へ入らないようにするためである。', label: 'ウィトルウィウス『建築について』5.11.1', speech: '雨の日でも、若者は休まない。'},
            {src: 1, q: 'ウィトルウィウスのいうクシュストスとは？', choices: ['真ん中を下げた走路のある、屋根つきの柱廊', '屋根のない円形の競技場', '油を塗る小部屋'], answer: 0, hint: '冬に屋根の下で練習する場所です。',
             explanation: 'ウィトルウィウス『建築について』5.11.3–4によれば、クシュストスは真ん中を1.5ペース下げた走路をもつ屋根つきの柱廊で、競技者が冬に練習し、服を着た人は両わきの通路を歩く。', label: 'ウィトルウィウス『建築について』5.11.3–4', speech: '歩く者と走る者が、ぶつからないようにできている。'}],
          scene: {opening: '砂の中庭の真ん中で、杖を持った男が若者たちに声をかけていた。こちらに気づくと、杖を下ろして近づいてきた。\n\n「見ない顔だな。ここで若者と組むなら、まずこの場所のことを知っておけ。」',
            choices: [{id: 'sand', label: 'なぜ中庭は砂なの？', reply: '投げられても怪我をしないためだ。砂は組み打ちの友だよ。', trust: 1},
              {id: 'long', label: 'この柱廊はどこまで続くの？', reply: '1スタディオンより長い。ストラボンという人も、そう書いたそうだ。', trust: 2},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。柱廊の長さ、二重の柱廊、そしてクシュストスのこと。', trust: 1}],
            closing: '答えられたら、中庭で一番組ませてやろう。'}
        }, GS, [22, 30]);
        try { MH_ALEX_PLACES.add(GY); } catch (err) { /* the music keeps its default */ }
        // the hook of the Gymnasium: the city round it, the outer porticoes, the palaestra and its rooms, the planted walks,
        // the xystus with its sunken track, the open walk and the gate (all forms and heights are estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[GY] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#ece5d4'), lime2 = St('#ddd3bc'), marble = St('#f1ece2'), stone = St('#d6c6a4'), tile = St('#b98b62'), roofC = St('#cdb894'), green = St('#5f7a3e'), green2 = St('#4e6a34');
          const wood = St('#7a5a3a'), ground = St('#d3c6a8'), sand = St('#e6d3a3'), track = St('#c9b48a'), dark = St('#3a2c22'), water = St('#4f8a99');
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const col = (x, z, y0, ht, r, c) => { box(x, y0, z, r * 2.6, .16, r * 2.6, c); e.prism(xi(x, z, r, 10), y0 + .16, y0 + ht - .28, c, M); e.prism(xi(x, z, r * 1.25, 10), y0 + ht - .28, y0 + ht - .1, c, M); box(x, y0 + ht - .1, z, r * 3, .1, r * 3, marble); };
          const gableX = (x, z, w, d, y0, rise, c) => {
            for (const s of [-1, 1]) e.quad([x - w / 2, y0, z + s * d / 2], [x + w / 2, y0, z + s * d / 2], [x + w / 2, y0 + rise, z], [x - w / 2, y0 + rise, z], c, M, [x, y0 - 2, z]);
            for (const s of [-1, 1]) e.tri([x + s * w / 2, y0, z - d / 2], [x + s * w / 2, y0, z + d / 2], [x + s * w / 2, y0 + rise, z], marble, M, [x, y0, z]);
          };
          const shed = (x0, x1, zw, zc, y0, y1, c) => e.quad([x0, y1, zw], [x1, y1, zw], [x1, y0, zc], [x0, y0, zc], c, M, [(x0 + x1) / 2, Math.min(y0, y1) - 2, (zw + zc) / 2]);   // a lean-to roof from the wall (zw) to the columns (zc)
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const tree = (x, z, s = 1) => { e.prism(xi(x, z, .2 * s, 6), 0, 1.6 * s, wood, M); e.prism(xi(x, z, 1.4 * s, 9), 1.4 * s, 3.4 * s, hash(x, z) < .5 ? green : green2, FO); };
          // the city round the Gymnasium (estimate)
          e.quad([-260, -.03, -200], [380, -.03, -200], [380, -.03, 280], [-260, -.03, 280], ground, PL, [58, -5, 36]);
          for (let i = 0; i < 260; i++) {
            const a = hash(i, 31) * 6.283, r = 72 + hash(i, 32) * 130, x = 58 + Math.cos(a) * r * 1.25, z = 36 + Math.sin(a) * r * .8;
            if (z > 70 && z < 84) continue;   // the Canopic street before the gate
            const w = 6 + hash(i, 33) * 14, d = 6 + hash(i, 34) * 12, ht = 4 + hash(i, 35) * 8;
            box(x, 0, z, w, ht, d, hash(i, 36) < .5 ? lime : lime2);
            if (hash(i, 37) < .4) gableX(x, z, w, d, ht, 1.4, tile); else box(x, ht, z, w + .3, .25, d + .3, marble);
          }
          for (let x = -100; x <= 220; x += 6) { col(x, 73.5, 0, 3.6, .24, lime); col(x, 82.5, 0, 3.6, .24, lime); }   // the colonnades of the Canopic street (Achilles Tatius 5.1; estimate)
          // the outer walls of the Gymnasium
          const WH = 4.2;
          box(58, 0, 0, 115, WH, 1, lime2); box(0, 0, 33.5, 1, WH, 68, lime2); box(115, 0, 33.5, 1, WH, 68, lime2);
          box(28, 0, 67, 55, WH, 1, lime2); box(88, 0, 67, 55, WH, 1, lime2);
          for (const x of [55, 61]) box(x, 0, 67.6, 1.4, 6.0, 2.4, lime); box(58, 6, 67.6, 8, .8, 2.6, marble); gableX(58, 67.6, 8, 2.6, 6.8, 1.3, tile);
          for (const x of [56.6, 59.4]) col(x, 68.6, 0, 5.6, .32, marble);
          // the outer double portico on the north
          const CH = 3.6;
          for (let x = 3; x <= 113; x += 2) col(x, 4, 0, CH, .26, lime);
          for (let x = 4; x <= 112; x += 4) col(x, 2.2, 0, CH + .6, .26, lime);
          shed(.5, 114.5, .5, 4.3, CH, CH + .9, roofC);
          // the palaestra: walls, sand, the peristyle, the double portico on the south, the exedrae, the rooms
          box(9.5, 0, 5, 11, WH, 1, lime2); box(36, 0, 5, 38, WH, 1, lime2); box(4, 0, 31, 1, WH, 51, lime2);
          box(55, 0, 17.5, 1, WH, 23, lime2); box(55, 0, 45, 1, WH, 24, lime2);
          box(15.5, 0, 57, 23, WH, 1, lime2); box(43.5, 0, 57, 23, WH, 1, lime2);
          box(29.5, .004, 26.5, 37.6, .012, 29.6, sand, PL);   // the sand of the court
          for (let x = 10; x <= 48; x += 2) { col(x, 11, 0, CH, .26, marble); col(x, 42, 0, CH, .26, marble); col(x, 46, 0, CH, .26, marble); }
          for (let y = 13; y <= 41; y += 2) { col(10, y, 0, CH, .26, marble); col(49, y, 0, CH, .26, marble); }
          shed(4.5, 54.5, 5.5, 11, CH + 1.2, CH, roofC); shed(4.5, 54.5, 49.5, 42, CH + 1.6, CH, roofC);
          e.quad([4.5, CH + 1.1, 5.5], [10, CH, 11], [10, CH, 42], [4.5, CH + 1.1, 49.5], roofC, M, [7, 0, 28]); e.quad([49, CH, 11], [54.5, CH + 1.1, 5.5], [54.5, CH + 1.1, 49.5], [49, CH, 42], roofC, M, [52, 0, 28]);
          for (const [x0, x1, y] of [[26, 33, 6]]) for (let k = 0; k < 2; k++) box((x0 + x1) / 2, k * .35, y + k * .45 - .2, x1 - x0 + 1, .45, .5, k ? lime2 : stone);   // exedra seats
          for (let k = 0; k < 2; k++) { box(5 + k * .45 - .2, k * .35, 27.5, .5, .45, 8, k ? lime2 : stone); box(54 - k * .45 + .2, k * .35, 21.5, .5, .45, 8, k ? lime2 : stone); }
          box(15, 0, 53, 20, 5, 7, lime); box(44.5, 0, 53, 19, 5, 7, lime); box(29.5, 0, 56, 10, 5, 1, lime2); box(25, 0, 53, 1, 5, 7, lime2); box(34, 0, 53, 1, 5, 7, lime2);
          box(29.5, 5, 53, 51, .3, 7.6, lime2);
          for (const [x, w] of [[8.5, 6], [15.5, 6], [21.5, 4]]) box(x, 0, 49.46, 1.2, 2.4, .06, dark, PL);   // the doors of the rooms on the left
          for (const [x] of [[38], [43], [50]]) box(x, 0, 49.46, 1.2, 2.4, .06, dark, PL);                   // and on the right
          for (let k = 0; k < 2; k++) box(29.5, k * .35, 55.3 - k * .45, 8, .45, .5, k ? lime2 : stone);       // the seats of the ephebeum
          e.prism(xi(52, 53, 1.2, 10), 5.3, 6.4, stone, M);   // the dome of the sweating room (estimate)
          // the planted walks: trees, seats, paths
          box(85, .006, 31.5, 57, .012, 2, track, PL); box(85, .006, 31.5, 2, .012, 51, track, PL);
          for (let y = 9; y <= 54; y += 5) for (let x = 60; x <= 110; x += 5) if (y !== 29 && y !== 34 && x !== 85) tree(x, y, .95);
          for (const [x, y] of [[72, 31], [98, 31], [85, 20], [85, 44]]) { box(x, 0, y, 1, .45, 1, stone); }
          box(85, 0, 31.5, 3, .5, 3, stone); e.quad([83.7, .51, 30.2], [86.3, .51, 30.2], [86.3, .51, 32.8], [83.7, .51, 32.8], water, PL, [85, -1, 31.5]);   // a basin (estimate)
          box(84.5, 0, 57.5, 116, .01, .01, stone);
          box(15, 0, 58, 27, WH, 1, lime2); box(57.5, 0, 58, 52, WH, 1, lime2); box(101, 0, 58, 27, WH, 1, lime2);
          // the xystus: a path by the wall, the sunken track (drawn with its two steps), a path by the columns, the columns, the roof
          box(57.5, -.001, 60.5, 113, .01, 2, St('#cfc3a4'), PL);
          for (let k = 0; k < 2; k++) box(57.5, .02 - k * .01, 59.6 + k * .2, 113, .02, .12, stone, PL);
          for (let x = 2; x <= 113; x += 2) col(x, 63, 0, CH + .4, .28, marble);
          shed(.5, 114.5, 58.5, 63.2, CH + 1.5, CH + .4, roofC);
          // the open walk outside the columns
          box(57.5, .006, 65, 113, .012, 3, St('#e2d8c2'), PL);
        };
        // the crowd of the Gymnasium: wrestlers in the court, runners on the track, listeners in the exedrae, walkers (estimates)
        {
          let seed = 83; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const skins = ['#c99a72', '#b07f5a', '#9a6a48', '#d2a47c'], hairs = ['#2a1c12', '#3a2c22', '#4a4038'];
          const athlete = () => ({look: {trim: null, trousers: null, boots: null, armor: null, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: 'short', beard: pick(['none', 'none', 'short']), tunic: pick(['#e8dcc0', '#d8cdb4']), len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: []}});
          const scholar = () => ({look: {trim: null, trousers: null, boots: null, armor: null, sex: 'm', skin: pick(skins), hair: pick(['#4a4038', '#8a8278']), hairStyle: 'short', beard: 'full', tunic: '#e6dfcf', len: 'ankle', belt: '#8a7a5a', mantle: {style: 'diag', color: pick(['#efe9da', '#cfc3a8'])}, head: 'none', props: [pick(['scroll', 'staff'])]}});
          const town = (props) => ({townsfolk: true, look: {sex: 'm', props}});
          const free = (x, y) => GS.grid[y] && GS.grid[y][x] === '.' && !GS.furniture.some(f => f.x === x && f.y === y) && !GS.npcs.some(n => n.x === x && n.y === y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h, v) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'g' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: v || .45 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); };
          for (let i = 0; i < 7; i++) { const x = 15 + Math.round(rnd() * 28), y = 15 + Math.round(rnd() * 22); if (free(x, y) && free(x + 1, y)) { add(athlete(), x, y, x, y, Math.PI / 2); add(athlete(), x + .8, y, x + .8, y, -Math.PI / 2); } }   // pairs of wrestlers
          for (let i = 0; i < 6; i++) { const x0 = 3 + i * 18; if (line(x0, 61, x0 + 14, 61)) add(athlete(), x0, 61, x0 + 14, 61, 0, 1.1); if (line(x0 + 4, 60, x0 + 16, 60)) add(athlete(), x0 + 4, 60, x0 + 16, 60, 0, 1.2); }   // runners on the sunken track
          for (let i = 0; i < 5; i++) { const x0 = 4 + i * 22; if (line(x0, 59, x0 + 8, 59)) add(town([]), x0, 59, x0 + 8, 59); if (line(x0 + 6, 62, x0 + 14, 62)) add(scholar(), x0 + 6, 62, x0 + 14, 62); }   // walkers on the paths
          for (let i = 0; i < 6; i++) { const x = 27 + i, y = 7; if (free(x, y)) add(scholar(), x, y, x, y, 0); }   // in the north exedra
          for (let i = 0; i < 4; i++) { const y = 25 + i * 2; if (free(6, y)) add(scholar(), 6, y, 6, y, Math.PI / 2); if (free(53, 19 + i * 2)) add(athlete(), 53, 19 + i * 2, 53, 19 + i * 2, -Math.PI / 2); }
          for (let i = 0; i < 5; i++) { const x = 27 + i * 1.5, y = 53; if (free(Math.round(x), y)) add(athlete(), x, y, x, y, Math.PI); }   // young men in the ephebeum
          for (let i = 0; i < 8; i++) { const y0 = 8 + i * 6; if (line(62, y0, 62, y0 + 3)) add(scholar(), 62, y0, 62, y0 + 3); }   // in the planted walks
          for (let i = 0; i < 6; i++) { const x0 = 60 + i * 9; if (line(x0, 32, x0 + 5, 32)) add(town([]), x0, 32, x0 + 5, 32); }
          for (let i = 0; i < 6; i++) { const x0 = 6 + i * 18; if (line(x0, 2, x0 + 10, 2)) add(town([]), x0, 2, x0 + 10, 2); }   // in the north portico
          GS.crowd = crowd;
        }
        // ---- 2026-12-12 (13): the theatre above the royal harbour, walked at 1.85 m a tile. Strabo 17.1.9: the theatre lies
        // above the artificial (royal) harbour, then comes the Poseidium. Caesar, Civil War 3.112: a theatre was joined to the
        // part of the palace where he lodged; it served as a citadel and had approaches to the harbour and the docks. No trace
        // of it has been found, so its form follows the Greek theatre of Vitruvius 5.7 (three squares in the circle, a larger
        // orchestra, a stage of 10-12 feet where the actors play, the others in the orchestra) and his rule for the seats
        // (5.6.3: 20-22 inches high, 2-2.5 feet deep). Dio Chrysostom, Discourse 32 (to the Alexandrians), tells how the city
        // behaved in its theatre. The size, the number of rows, the stage building and the view of the harbour are estimates.
        S.caesarbc = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Caesar/Civil_Wars/3D*.html', title: 'Caesar, Civil Wars 3.112 (LacusCurtius, Loeb translation 1914)'};
        S.dio32 = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Dio_Chrysostom/Discourses/32*.html', title: 'Dio Chrysostom, Discourse 32, To the People of Alexandria (LacusCurtius, Loeb translation 1940)'};
        const TH = 'alexandria_theatre', TW = 75, THH = 45, OX = 37, OZ = 12;
        const thScope = '劇場の跡は見つかっていません。ストラボン17.1.9（王の人工の港の上に劇場）とカエサル『内乱記』3.112（宿舎とした王宮の一部に劇場がつながり、城塞の役をし、港と船渠へ通じていた）で場所を、ウィトルウィウス『建築について』5.6–5.7のギリシア式の劇場で形を推定した図です（1マス1.85 m、観客席の直径約111 m）。大きさ、段の数、通路、舞台の建物の高さと飾り、北の海と島の見え方はすべて推定です。';
        const tg = (() => {
          const g = []; for (let y = 0; y < THH; y++) g.push(Array(TW).fill('L'));
          for (let y = 0; y < THH; y++) for (let x = 0; x < TW; x++) {
            const dx = x - OX, dz = y - OZ, r = Math.hypot(dx, dz);
            if (r <= 6.5 && y >= 9) g[y][x] = '.';                                 // the orchestra (the stage stands north of it)
            if (y >= 9 && y <= 11 && x >= 2 && x <= 72) g[y][x] = '.';             // the passages (parodoi) on both sides and the front of the stage
            if (y >= 2 && y <= 8 && (x <= 12 || x >= 62) && x >= 2 && x <= 72) g[y][x] = '.';   // beside the stage building
          }
          return g.map(r => r.join(''));
        })();
        const TS = {id: TH, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'theatre', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: '劇場 — 王の港の上の観客席', shortTitle: '劇場 — 王の港の上の観客席', sub: 'ウィトルウィウスのギリシア式劇場にもとづく推定図（1マス1.85 m）', badgeType: '劇場', theme: city.theme,
          grid: tg, spawn: {x: 4, y: 11}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.0, wallH: 3.2, camPitch: .85, camDist: 18,
          archOverrides: {wall: '#e8e1d0', wall2: '#d9cfb9', band: '#b8a074', floor: '#dcd3bf', floor2: '#d0c7b1'}, districtDoors: [], crowdR: 34, crowdMax: 40,
          hint: '西の通路（パロドス）から入ると、円い踊り場（オルケーストラ）の向こうに南へ高くせり上がる観客席、北に舞台と舞台の建物があります。観客席には上がれません。西の通路の端から街の全図へ出られます。',
          siteScope: thScope, historyNote: thScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[TH] = TS;
        for (const y of [9, 10, 11]) TS.districtDoors.push({x: 2, y, target: ZID, title: 'アレクサンドリア — 街の全図', label: '通路を出て街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === TH); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        door(null, TH, '劇場', '劇場の通路へ入る', [4, 11], [MON.theatre[0] - 1, MON.theatre[1] + 1]);
        rec3(MON.theatre[0] - 1, MON.theatre[3] + 2, 'theatre', '王の港の上の劇場', 'ストラボン『地理書』17.1.9によれば、王の人工の港の上に劇場があり、その先にポセイディオンが続く。カエサル『内乱記』3.112によれば、カエサルが宿舎とした王宮の一部には劇場がつながっていて、城塞の役をし、港と船渠へ通じていた。跡は見つかっていないので、全図の位置と形は推定。通路から中に入れる。', S.strabo, '前1世紀の記述');
        // records
        lore(TS, 'place', 6, 10, 'stoneblock', '王の港の上の劇場', 'ストラボン『地理書』17.1.9によれば、王の人工の港の上に劇場があり、その先にポセイディオン（エンポリオンから突き出た岬で、ポセイドンの神殿がある）が続く。人工の港は奥の王宮の下にある、人目につかない王の私有の港。この地図では北に海を描いたが、港との距離と高さの差は推定。', S.strabo, '前1世紀末の記述');
        lore(TS, 'citadel', 8, 4, 'stoneblock', 'カエサルの城塞', 'カエサル『内乱記』3.112によれば、前48年、カエサルがはじめに宿舎とした王宮の小さな一部には劇場がつながっていて、その家は城塞の役をし、港と船渠へ通じる道があった。カエサルはその後の数日でここを固め、敵に対する壁とした。', S.caesarbc, '前48年の出来事');
        lore(TS, 'plan', 30, 9, 'stoneblock', 'ギリシア式の劇場の描き方', 'ウィトルウィウス『建築について』5.7.1によれば、ギリシアの劇場は、円の中に三つの正方形を描いて形を決める。ラテン式より踊り場（オルケーストラ）が大きく、舞台の背景が奥に下がる。この地図の踊り場（直径約24 m）と観客席（直径約111 m）の大きさは推定。', S.vitruvius, '前1世紀末の記述');
        lore(TS, 'logeion', 44, 9, 'stoneblock', '舞台（ロゲイオン）', 'ウィトルウィウス『建築について』5.7.2によれば、ギリシアの舞台はロゲイオンと呼ばれ、ラテン式より奥行きが狭く、高さは10フィート（約3 m）より低くなく12フィート（約3.6 m）より高くない。悲劇と喜劇の役者は舞台の上で、そのほかの者は踊り場で演じる。この地図の舞台の建物の高さと柱の飾りは推定。', S.vitruvius, '前1世紀末の記述');
        lore(TS, 'seats', 31, 11, 'stoneblock', '観客席の段', 'ウィトルウィウス『建築について』5.6.3（グウィルトの英訳）によれば、観客席の段の高さは20インチより低くなく22インチより高くなく、奥行きは2フィートより浅くなく2.5フィートより深くない。5.6.4は、いちばん上の柱廊の屋根を舞台の建物の上端と同じ高さにすれば声がよく届くと書く。この地図の段の数（約50段）は推定。', S.vitruvius, '前1世紀末の記述');
        lore(TS, 'audience', 41, 10, 'stoneblock', 'アレクサンドリアの観客', 'ディオン・クリュソストモス『アレクサンドリアの人びとへ』（第32弁論、1〜2世紀）41–42によれば、アレクサンドリアの人びとはほかの場では分別があるのに、劇場と競技場に入ると正気を失い、叫び、自分を抑えられなくなり、その熱は何日も街に残る。55は、ほかの民は酒で浮かれるが、アレクサンドリアの人びとは歌で、それも初めから狂ったようになると書く。ディオンの非難の弁論である点に注意。', S.dio32, '1〜2世紀の記述');
        lore(TS, 'kitharode', 66, 10, 'stoneblock', '竪琴弾きへの熱狂', 'ディオン・クリュソストモス『アレクサンドリアの人びとへ』60–62によれば、群衆は竪琴弾きにひどく入れ込み、演じる者たちは観客を荒々しくし教養に無感覚にしてしまった。68は、この街では弁論家やソフィスト、医者までが歌うようになったと書く。', S.dio32, '1〜2世紀の記述');
        lore(TS, 'where', 64, 4, 'stoneblock', 'この地図について', thScope, S.strabo, '推定');
        talker(TS, 'kitharode_young', '竪琴を抱えた若い歌い手 テオドロス（創作）', 'pattig', [33, 11],
          '今夜はここで歌う。この街の客は、気に入れば一晩じゅう叫び、気に入らなければ容赦なく野次を飛ばす。',
          [['どんな歌を歌うの？', '神々の話を竪琴に乗せて。でも客がいちばん喜ぶのは、新しい節回しさ。'],
           ['怖くないの？', '怖いさ。でも、ここで喝采をもらえたら、ローマでだって歌える。']],
          {sex: 'm', skin: '#d2a47c', hair: '#2a1c12', hairStyle: 'curly', beard: 'none', tunic: '#a8452f', len: 'ankle', belt: '#c9a227', mantle: {style: 'diag', color: '#c9a227'}, head: 'none', props: []});
        talker(TS, 'fan', '劇場通いの靴屋 ピロクセノス（創作）', 'pattig', [52, 11],
          '昨日の竪琴弾きはひどかった！ でも三日前のは……あの歌がまだ耳から離れないんだ。',
          [['毎日来るの？', '店を閉めてでも来るさ。女房には怒られるがね。'],
           ['ここで何が一番好き？', '歌だよ。酒なんかより、ずっと酔える。']],
          {sex: 'm', skin: '#b07f5a', hair: '#3a2c22', hairStyle: 'short', beard: 'short', tunic: '#a8916a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: []});
        talker(TS, 'usher', '劇場の番人 ホルス（創作）', 'pattig', [5, 6],
          '観客席へは、この通路から上がるんだ。祭りの日は朝から満席さ。',
          [['舞台の向こうは？', '王の港だ。昔はここが王宮の一部だったと年寄りは言う。'],
           ['ここで戦があったの？', 'ずっと昔、ローマのカエサルがここに立てこもったそうだ。劇場が城になったのさ。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#cfc3a8', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['staff']});
        challenger({
          id: 'theatre_kitharode', name: '名高い竪琴弾き アポロファネス（創作）', role: 'アレクサンドリアの劇場で喝采を集める竪琴弾き（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 22,
          label: '舞台の試問', accolade: '王の港の劇場', type: '伝承', playerType: '釈義', theme: 'アレクサンドリアの劇場と観客',
          look: {sex: 'm', skin: '#c99a72', hair: '#3a2c22', hairStyle: 'curly', beard: 'short', tunic: '#7a3b6a', len: 'ankle', belt: '#c9a227', mantle: {style: 'diag', color: '#c9a227'}, head: 'none', props: []},
          intro: '私の舞台に上がりたいのか。ならば、この劇場と客のことを答えてみなさい。',
          stance: 'アレクサンドリアの劇場の場所と形、そしてその観客を、カエサル・ウィトルウィウス・ディオン・クリュソストモスの記述から確かめる。',
          evidence: 'カエサル『内乱記』3.112は王宮につながる劇場を、ウィトルウィウス『建築について』5.7はギリシア式の舞台を、ディオン・クリュソストモス『アレクサンドリアの人びとへ』はこの街の観客を伝える。',
          sources: [S.dio32, S.caesarbc, S.vitruvius],
          questions: [
            {src: 0, q: 'ディオン・クリュソストモスによれば、ほかの民は酒で浮かれるが、アレクサンドリアの人びとは何で狂ったようになる？', choices: ['歌', '賭け事', '戦の知らせ'], answer: 0, hint: '竪琴弾きが関係します。',
             explanation: 'ディオン・クリュソストモス『アレクサンドリアの人びとへ』55によれば、ほかの民は酒で浮かれるが、アレクサンドリアの人びとは歌で、それも初めから狂ったようになる。', label: 'ディオン・クリュソストモス『アレクサンドリアの人びとへ』55', speech: 'だから私は歌うのだよ。'},
            {src: 1, q: 'カエサル『内乱記』によれば、王宮につながる劇場は、アレクサンドリアの戦いで何の役をした？', choices: ['城塞', '穀物の倉', '船を造る場'], answer: 0, hint: '敵に対する壁になりました。',
             explanation: 'カエサル『内乱記』3.112によれば、カエサルが宿舎とした王宮の一部につながる劇場と家は城塞の役をし、港と船渠へ通じていた。', label: 'カエサル『内乱記』3.112', speech: '歌の場も、戦となれば砦になる。'},
            {src: 2, q: 'ウィトルウィウスによれば、ギリシアの舞台（ロゲイオン）の高さは？', choices: ['10〜12フィート（約3〜3.6 m）', '2〜3フィート（1 mに満たない）', '30フィート（約9 m）'], answer: 0, hint: '人の背丈のおよそ2倍です。',
             explanation: 'ウィトルウィウス『建築について』5.7.2によれば、ギリシアの舞台は10フィートより低くなく12フィートより高くない。悲劇と喜劇の役者は舞台の上で演じる。', label: 'ウィトルウィウス『建築について』5.7.2', speech: 'あの高さから歌えば、最上段まで届く。'}],
          scene: {opening: '踊り場の真ん中で、紫の衣の男が竪琴の弦を合わせていた。顔を上げると、にやりと笑った。\n\n「客かね、それとも挑む者かね。この劇場では、答えられない者に喝采はない。」',
            choices: [{id: 'crowd', label: 'ここの客はどんな人たち？', reply: '歌に酔う人たちだ。気に入れば神のように崇め、外れれば野次の嵐だ。', trust: 1},
              {id: 'war', label: 'ここで戦があったって本当？', reply: 'カエサルがこの劇場を城にしたと、彼自身が書いている。', trust: 2},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。客の酔い方、劇場が城になった話、そして舞台の高さ。', trust: 1}],
            closing: '答えられたら、今夜の舞台の袖を貸そう。'}
        }, TS, [37, 16]);
        try { MH_ALEX_PLACES.add(TH); } catch (err) { /* the music keeps its default */ }
        // the hook of the theatre: the sea and the royal harbour to the north, the stage building, the orchestra, the cavea
        // rising to the south in rows after Vitruvius' measures, the stairs and the walk round the top, the city behind
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[TH] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#ece5d4'), lime2 = St('#ddd3bc'), marble = St('#f1ece2'), stone = St('#d6c6a4'), stone2 = St('#cbb995'), tile = St('#b98b62'), roofC = St('#cdb894');
          const sea = St('#2f6f8f'), ground = St('#d3c6a8'), dark = St('#3a2c22'), green = St('#5f7a3e'), wood = St('#7a5a3a'), red = St('#a5726a');
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const col = (x, z, y0, ht, r, c) => { box(x, y0, z, r * 2.6, .16, r * 2.6, c); e.prism(xi(x, z, r, 10), y0 + .16, y0 + ht - .28, c, M); e.prism(xi(x, z, r * 1.25, 10), y0 + ht - .28, y0 + ht - .1, c, M); box(x, y0 + ht - .1, z, r * 3, .1, r * 3, marble); };
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          // the sea and the royal harbour to the north (with an island and a palace across the water; estimate), the city to the south
          e.quad([-300, -.25, -500], [380, -.25, -500], [380, -.25, -3], [-300, -.25, -3], sea, PL, [37, -5, -200]);
          e.quad([-300, -.03, -3], [380, -.03, -3], [380, -.03, 300], [-300, -.03, 300], ground, PL, [37, -5, 80]);
          box(37, -.25, -2, 140, .3, 2, stone);   // the quay below
          box(110, 0, -60, 40, 1.2, 24, stone); box(110, 1.2, -60, 22, 6, 12, lime); box(110, 7.2, -60, 23, .4, 13, marble);   // an island palace (Antirrhodos; estimate)
          for (let i = 0; i < 160; i++) {
            const a = .2 + hash(i, 41) * 2.74, r = 50 + hash(i, 42) * 120, x = 37 + Math.cos(a) * r * 1.3, z = 12 + Math.sin(a) * r;
            const w = 6 + hash(i, 43) * 14, d = 6 + hash(i, 44) * 12, ht = 4 + hash(i, 45) * 8;
            box(x, 0, z, w, ht, d, hash(i, 46) < .5 ? lime : lime2); box(x, ht, z, w + .3, .25, d + .3, marble);
          }
          // the cavea: rows 0.41 tiles deep (Vitruvius: 2-2.5 feet) and 0.28 tiles high (20-22 inches), a passage half way,
          // stairs between the wedges, a walk with a portico at the top (5.6.4)
          const R0 = 7, R1 = 30, DZ0 = 18, DZ1 = 19.2, D = .41, RISE = .28, N = 48;
          const P = (a, r, y) => [OX + Math.cos(a) * r, y, OZ + Math.sin(a) * r];
          const A0 = 0, A1 = Math.PI;   // a half circle (the Greek plan of Vitruvius runs a little beyond it; kept to a half for the passages)
          const stairs = [];
          for (let k = 1; k < 8; k++) stairs.push(A0 + (A1 - A0) * k / 8);
          let y = 0, rr = R0, row = 0;
          while (rr < R1) {
            const ring = rr >= DZ0 && rr < DZ1, r2 = ring ? DZ1 : rr + D, y2 = ring ? y : y + RISE;
            for (let i = 0; i < N; i++) {
              const a0 = A0 + (A1 - A0) * i / N, a1 = A0 + (A1 - A0) * (i + 1) / N, am = (a0 + a1) / 2;
              e.quad(P(a0, rr, y2), P(a1, rr, y2), P(a1, r2, y2), P(a0, r2, y2), ring ? stone2 : (row % 2 ? stone : lime2), M, [OX, -5, OZ]);
              if (!ring) e.quad(P(a0, rr, y), P(a1, rr, y), P(a1, rr, y2), P(a0, rr, y2), lime2, M, P(am, rr - 3, y));
            }
            if (!ring) { for (const a of stairs) { const s0 = a - .006, s1 = a + .006; e.quad(P(s0, rr, y2 + .01), P(s1, rr, y2 + .01), P(s1, r2, y2 + .01), P(s0, r2, y2 + .01), St('#bfae8a'), M, [OX, -5, OZ]); } row++; }
            if (ring) { for (let i = 0; i < N; i++) { const a0 = A0 + (A1 - A0) * i / N, a1 = A0 + (A1 - A0) * (i + 1) / N, am = (a0 + a1) / 2; e.quad(P(a0, DZ1, y), P(a1, DZ1, y), P(a1, DZ1, y + 1.2), P(a0, DZ1, y + 1.2), lime, M, P(am, DZ1 - 3, y)); } y += 1.2; }
            y = ring ? y : y2; rr = r2;
          }
          const YT = y;   // the top of the seats
          for (let i = 0; i < N; i++) {   // the outer wall from the ground to the top, and the walk with its portico
            const a0 = A0 + (A1 - A0) * i / N, a1 = A0 + (A1 - A0) * (i + 1) / N, am = (a0 + a1) / 2;
            e.quad(P(a0, R1 + 2.2, 0), P(a1, R1 + 2.2, 0), P(a1, R1 + 2.2, YT + 4.4), P(a0, R1 + 2.2, YT + 4.4), lime2, M, P(am, R1 + 6, YT / 2));
            e.quad(P(a0, R1, YT), P(a1, R1, YT), P(a1, R1 + 2.2, YT), P(a0, R1 + 2.2, YT), stone2, M, [OX, -5, OZ]);
            e.quad(P(a0, R1 - .2, YT + 3.4), P(a1, R1 - .2, YT + 3.4), P(a1, R1 + 2.3, YT + 4.4), P(a0, R1 + 2.3, YT + 4.4), roofC, M, [OX, YT - 3, OZ]);
            if (i % 2 === 0) { const [cx, , cz] = P(a0, R1 + .2, 0); col(cx, cz, YT, 3.4, .22, marble); }
            for (let k = 0; k < 3; k++) { const [wx, , wz] = P(am, R1 + 2.25, 0); box(wx, 1.2 + k * (YT / 3), wz, .9, 1.4, .1, dark, PL); }   // openings in the outer wall (estimate)
          }
          for (const s of [-1, 1]) {   // the end walls of the cavea (analemmata) beside the passages
            const a = s < 0 ? A1 : A0, [x0, , z0] = P(a, R0, 0), [x1, , z1] = P(a, R1 + 2.2, 0);
            e.quad([x0, 0, z0], [x1, 0, z1], [x1, YT + 4.4, z1], [x0, .4, z0], lime2, M, [OX, 5, OZ - 20]);
          }
          // the orchestra, with an altar (thymele) in the middle (estimate)
          e.prism(xi(OX, OZ, 6.4, 32), .005, .012, St('#d8caa8'), PL);
          box(OX, 0, OZ + 1.5, .6, .6, .6, marble); box(OX, .6, OZ + 1.5, .75, .08, .75, lime2);
          // the stage (logeion) 1.8 tiles high (Vitruvius 10-12 feet) and the stage building of two storeys with columns
          box(OX, 0, 7.6, 42, 1.8, 2.2, stone); box(OX, 1.8, 7.6, 42.4, .12, 2.4, marble);
          for (let k = 0; k < 15; k++) col(OX - 20 + k * (40 / 14), 6.7, 0, 1.8, .18, marble);   // the columns of the proskenion
          box(OX, 0, 4, 48, 9, 4.6, lime); box(OX, 9, 4, 48.6, .5, 5.2, lime2);
          for (let k = 0; k < 11; k++) { col(OX - 20 + k * 4, 6.45, 1.92, 3.4, .22, marble); col(OX - 20 + k * 4, 6.45, 5.5, 3.1, .2, marble); }
          box(OX, 5.32, 6.5, 42, .3, .9, marble);
          for (const dx of [-12, 0, 12]) box(OX + dx, 1.92, 6.32, 2.4, 3.2, .06, dark, PL);   // the three doors of the stage front
          for (const s of [-1, 1]) { box(OX + s * 26, 0, 4.8, 5, 7, 6, lime); box(OX + s * 26, 7, 4.8, 5.4, .4, 6.4, lime2); }   // the side wings (paraskenia)
          // painted panels on the stage front (estimate)
          for (let k = 0; k < 6; k++) box(OX - 15 + k * 6, 2.4, 6.31, 2.6, 2.2, .04, k % 2 ? red : St('#4f6f8f'), PL);
        };
        // the crowd of the theatre: people coming in by the passages, musicians and dancers in the orchestra (estimates)
        {
          let seed = 97; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
          const town = (props) => ({townsfolk: true, look: {sex: rnd() < .35 ? 'f' : 'm', props}});
          const free = (x, y) => TS.grid[y] && TS.grid[y][x] === '.' && !TS.furniture.some(f => f.x === x && f.y === y) && !TS.npcs.some(n => n.x === x && n.y === y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h, v) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 't' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: v || .45 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); };
          for (let i = 0; i < 8; i++) { const x0 = 4 + i * 3; if (line(x0, 9 + (i % 3), x0 + 2, 9 + (i % 3))) add(town([]), x0, 9 + (i % 3), x0 + 2, 9 + (i % 3)); }
          for (let i = 0; i < 8; i++) { const x0 = 46 + i * 3; if (line(x0, 9 + (i % 3), x0 + 2, 9 + (i % 3))) add(town([]), x0, 9 + (i % 3), x0 + 2, 9 + (i % 3)); }
          for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, x = OX + Math.cos(a) * 3.2, z = OZ + 1 + Math.sin(a) * 2.6; if (free(Math.round(x), Math.round(z))) add(town([]), x, z, x, z, a + Math.PI / 2, .2); }   // dancers in the orchestra
          TS.crowd = crowd;
        }
        // ===== The rooms of books (2026-12-12 (14)): the reading room of the "Great Library" (library_alexandria) and the
        // seven rooms behind it now open from a door in the north-east corner of the Museum's precinct, not from the edge of
        // the palace quarter. Where the Library stood is not known; this placement is an estimate (see libScope).
        S.aristeas = {url: 'https://topostext.org/work/565', title: 'Letter of Aristeas 9–10 (Andrews translation 1913, ToposText)'};
        S.strabo13 = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/13A3*.html', title: 'Strabo, Geography 13.1.54 (LacusCurtius, Loeb translation)'};
        S.plutcaes = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Caesar*.html', title: 'Plutarch, Life of Caesar 49.6 (LacusCurtius, Loeb translation)'};
        S.gellius = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Gellius/7*.html', title: 'Aulus Gellius, Attic Nights 7.17.3 (LacusCurtius, Loeb translation)'};
        S.suetcl = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Claudius*.html', title: 'Suetonius, Life of Claudius 42.2 (LacusCurtius, Loeb translation)'};
        S.encrom = {url: 'https://penelope.uchicago.edu/~grout/encyclopaedia_romana/greece/paganism/library.html', title: 'J. Grout, Encyclopaedia Romana, “The Great Library of Alexandria”'};
        S.vitr6 = {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/6*.html', title: 'Vitruvius, On Architecture 6.4.1 (LacusCurtius, Gwilt translation)'};
        const LB = INTERIOR_ZONES.library_alexandria;
        const libScope = 'この閲覧室と奥の部屋の並び・家具・人物・依頼は創作です。図書館がムセイオンの中の蔵書だったのか、別の建物だったのかはわかっていません（ペルガモンの図書館の遺構からは、ムセイオンの一部だったとも考えられます）。この地図では、ムセイオンの神域の北東の壁の奥に置きました。3世紀の書庫の場所・建物・蔵書を伝える同時代の史料は見つかっていません。';
        if (LB) {
          Object.assign(LB, {siteScope: libScope, historyNote: libScope, loreKind: '大図書館の記録', siteArtwork: null, loreNext: '館内を歩き、ほかの記録と照らし合わせましょう。'});
          lore(LB, 'aristeas', 5, 1, 'scrolls', '王の書庫の二十万巻', 'アリステアスの手紙9–10（前2世紀ごろ、アレクサンドリアのユダヤ人が書いたとされる。プトレマイオス2世の時代の目撃談の形をとるが、後の時代の作）によれば、王の図書館の長ファレロンのデメトリオスは、世界じゅうの書物を集めるために莫大な資金を受け、買い取りと書き写しで集めた。王に書物の数を問われると、二十万巻を超え、まもなく五十万巻にすると答えた。この数を確かめる手立てはない。', S.aristeas, '前3世紀前半を描く前2世紀ごろの作');
          lore(LB, 'aristotle', 10, 1, 'shelf', 'アリストテレスの教え', 'ストラボン『地理書』13.1.54によれば、アリストテレスは書物を集めた最初の人で、エジプトの王たちに図書館の並べ方を教えた。アリストテレスの書物はテオフラストスからネレウスに渡り、スケプシスでその子孫が地下に隠したという。', S.strabo13, '前1世紀末の記述');
          lore(LB, 'fire', 1, 3, 'scrolls', 'カエサルの戦争の火', 'プルタルコス『カエサル伝』49.6によれば、前48年、カエサルは船を奪われそうになって火を放ち、その火が造船所から広がって大図書館を焼いた。ローブ版の注は、焼けたのは図書館の一部だけだったろうとする。カッシウス・ディオ42.38.2（3世紀初め）も、造船所や穀物の倉などとともに、数が多くすぐれていたという書物が焼けたと伝える。', S.plutcaes, '前48年の出来事（後1〜3世紀の記述）');
          lore(LB, 'number', 14, 4, 'shelf', '焼けた書物の数', 'アウルス・ゲリウス『アッティカの夜』7.17.3（2世紀）によれば、プトレマイオス家の王たちのもとでおよそ70万巻が集められたり書かれたりしたが、最初のアレクサンドリア戦争で、命令によらず、援軍の兵士たちの手で偶然すべて焼けた。セネカ『心の平静について』9.5は、焼けた書物を4万巻とする。古代の数は書き手ごとに大きく違う。', S.gellius, '前48年の出来事（後1〜2世紀の記述）');
          lore(LB, 'claudius', 4, 9, 'scrolls', 'クラウディウスの新しいムセイオン', 'スエトニウス『クラウディウス伝』42.2によれば、クラウディウス帝（在位41〜54年）はギリシア語でエトルリアの歴史20巻とカルタゴの歴史8巻を書き、そのためにアレクサンドリアの古いムセイオンに、帝の名をもつ新しいムセイオンが加えられた。毎年、一方のムセイオンではエトルリアの歴史が、もう一方ではカルタゴの歴史が、朗読者が交代で初めから終わりまで読み上げられた。新しいムセイオンの場所と形はわからない。', S.suetcl, '後1世紀中ごろ');
          lore(LB, 'where', 11, 9, 'shelf', '図書館はどこにあったか', 'J. グラウトの『エンキュクロペディア・ロマーナ』は、図書館がムセイオンの中の蔵書だったのか、別の建物だったのかはわからないとし、ペルガモンの図書館の遺構からはムセイオンの一部だったとも考えられるとする。12世紀のツェツェスは、王宮地区の中に40万巻の混ざった巻物と9万巻の単独の巻物、外のセラペイオンに4万2800巻があったと書くが、こうした数は疑われている。この閲覧室を神域の北東の壁の奥に置いたのは推定。', S.encrom, '現代の研究と12世紀の記述');
        }
        // the door from the precinct: a record, a porter and the keeper of the books
        lore(MC, 'east', 52, 5, 'stoneblock', '東を向く書物の部屋', 'ウィトルウィウス『建築について』6.4.1によれば、寝室と図書館は朝の光を要するので東に向けるのがよい。東向きなら書物は傷まず、南や西に向いた部屋では虫と湿気で傷み、湿った風が書物をかびさせる。この地図の書物の建物は東の壁に窓を並べたが、形と大きさは推定。', S.vitr6, '前1世紀末の記述');
        talker(MC, 'porter', '書物の箱を運ぶ荷運び パエシス（創作）', 'pattig', [42, 5],
          '港から書物の箱が届いた。まず倉に入れて、それから中の部屋へ運ぶんだ。',
          [['どこから来た書物？', '海の向こうからさ。船で着いた書物は、いったん倉に預けると聞いている。'],
           ['重いの？', '巻物は軽いが、箱に詰めればそれなりだ。湿気に当てると先生方に叱られる。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#bfae8a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['basket']});
        challenger({
          id: 'library_keeper', name: '大図書館の書物番 ヘルモドロス（創作）', role: 'ムセイオンの書物の部屋を預かる書物番（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 23,
          label: '書庫の試問', accolade: '王の書庫', type: '伝承', playerType: '釈義', theme: 'アレクサンドリアの図書館の歴史',
          look: {sex: 'm', skin: '#c99a72', hair: '#8a8278', hairStyle: 'short', beard: 'full', tunic: '#ece6d6', len: 'ankle', belt: '#8a7a5a', mantle: {style: 'diag', color: '#d8cfb8'}, head: 'none', props: ['scroll']},
          intro: '書物の部屋に入りたいのか。ならば、この書庫の歴史を少し答えてもらおう。',
          stance: 'アレクサンドリアの図書館の始まりと、火と、ローマの皇帝との関わりを、アリステアスの手紙・プルタルコス・スエトニウスから確かめる。',
          evidence: 'アリステアスの手紙9–10は王の図書館の長デメトリオスと書物の数を、プルタルコス『カエサル伝』49.6は前48年の火を、スエトニウス『クラウディウス伝』42.2はクラウディウス帝の新しいムセイオンを伝える。',
          sources: [S.aristeas, S.plutcaes, S.suetcl],
          questions: [
            {src: 0, q: 'アリステアスの手紙によれば、王に書物の数を問われたデメトリオスは何と答えた？', choices: ['二十万巻を超える', '二万巻ほど', '百万巻を超える'], answer: 0, hint: 'まもなく五十万巻にすると約束しました。',
             explanation: 'アリステアスの手紙9–10によれば、デメトリオスは二十万巻を超えると答え、まもなく五十万巻にすると約束した。前2世紀ごろの作で、この数を確かめる手立てはない。', label: 'アリステアスの手紙9–10', speech: '数を誇るより、一巻ずつ確かめるほうが難しい。'},
            {src: 1, q: 'プルタルコスによれば、前48年に大図書館を焼いた火は、どこから広がった？', choices: ['造船所', '劇場', 'セラペイオン'], answer: 0, hint: 'カエサルが船を奪われまいとして放った火です。',
             explanation: 'プルタルコス『カエサル伝』49.6によれば、カエサルが放った火は造船所から広がり、大図書館を焼いた。ローブ版の注は、焼けたのは一部だけだったろうとする。', label: 'プルタルコス『カエサル伝』49.6', speech: '火は、書物にとっていちばんの敵だ。'},
            {src: 2, q: 'スエトニウスによれば、クラウディウス帝の名をもつ新しいムセイオンで、毎年読み上げられたのは？', choices: ['クラウディウス自身が書いたエトルリアの歴史とカルタゴの歴史', 'ホメロスの二つの叙事詩', 'アウグストゥスの業績録'], answer: 0, hint: '帝自身がギリシア語で書いたものです。',
             explanation: 'スエトニウス『クラウディウス伝』42.2によれば、毎年、一方のムセイオンではクラウディウスのエトルリアの歴史が、もう一方ではカルタゴの歴史が、朗読者が交代で初めから終わりまで読み上げられた。', label: 'スエトニウス『クラウディウス伝』42.2', speech: '皇帝の書いた本でも、読み手は交代で読んだのだ。'}],
          scene: {opening: '書物の部屋の扉の前で、白い衣の男が蝋板に何かを書きつけていた。目を上げると、扉の前に立った。\n\n「書物を見たいなら、まずこの書庫がどう生まれ、どう焼けたかを知っておくことだ。」',
            choices: [{id: 'count', label: 'ここには何巻あるの？', reply: '数を言うのは易しいが、確かめるのは難しい。昔の書き手は二十万とも七十万とも書いている。', trust: 2},
              {id: 'fire', label: '図書館は焼けたんじゃないの？', reply: 'カエサルの戦のときに火が出たと、多くの書き手が伝えている。どれだけ焼けたかは、書き手ごとに違う。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。書物の数、火の出どころ、そして皇帝の新しいムセイオン。', trust: 1}],
            closing: '答えられたら、扉を開けよう。'}
        }, MC, [49, 5]);
        // After the quarters are built: the reading room opens onto the precinct. The edge door of the palace quarter
        // (a special door that opened the room through enterInterior) becomes an ordinary door into the same room, and
        // whoever leaves the reading room comes out in front of its door in the precinct.
        window.mhLibraryLate = () => {
          const L = INTERIOR_ZONES.library_alexandria; if (!L || L.__inMuseum) return; L.__inMuseum = true;
          const front = {x: 46, y: 4};
          L.parentZone = MZ; L.libraryParent = MZ; L.exits = L.exits || {}; L.exits.down = {target: MZ, ...front};
          for (const R of [INTERIOR_ZONES, OVERWORLD_ZONES]) for (const Z of Object.values(R)) {
            if (Z === MC || Z === L || !(Z.specialDoors || []).some(d => d.target === L.id)) continue;
            for (const d of Z.specialDoors.filter(q => q.target === L.id))
              (Z.districtDoors = Z.districtDoors || []).push({x: d.x, y: d.y, target: L.id, title: d.title, label: d.label, spawn: {x: 8, y: 9}, edgeSide: d.edgeSide, edgeGate: d.edgeGate});
            Z.specialDoors = Z.specialDoors.filter(q => q.target !== L.id);
          }
          const prevT = typeof prepareInteriorTransition === 'function' ? prepareInteriorTransition : null;
          if (prevT && !prevT.__mhLibrary) {
            const f = function (target) { const r = prevT.apply(this, arguments);
              if (target && target.id === L.id) { state.interiorReturn = {cityId: MZ, ...front, dir: 'down'}; L.exits.down = {target: MZ, ...front}; }
              return r; };
            f.__mhLibrary = true; prepareInteriorTransition = f;
          }
        };
        // ===== 2026-12-12 (15): Rhakotis, the old quarter below the hill of the Serapeum, walked at 1.85 m a tile. Strabo 17.1.6:
        // the earlier kings of Egypt, who disliked seafarers and above all Greeks, set a guard over the harbour region and gave
        // it Rhacotis to live in, "that part of the city of the Alexandrians which lies above the ship-houses, but was at that
        // time a village", with the land round about given to herdsmen. Tacitus, Histories 4.84: the temple of Serapis was built
        // in the quarter called Rhacotis, where an older shrine of Serapis and Isis had stood. The Satrap Stela (311 BC, Ritner's
        // translation): Ptolemy made his residence at the Fortress of King Alexander, "whose former name was Rakotis", on the
        // shore of the great green sea of the Greeks. Pleiades: ⲣⲁⲕⲟⲧⲉ, the standard Coptic name of Alexandria in Late Antiquity.
        // Nothing of the quarter's streets and houses has been found: the plan, the houses, the market and the shrine are
        // estimates; the great column on the hill (late 3rd century) is later than the journey and is not drawn.
        S.satrap = {url: 'https://www.attalus.org/egypt/lagides.html', title: 'The Satrap Stela, Cairo CG 22182 (311 BC), translated by R. K. Ritner (attalus.org)'};
        S.pleiades = {url: 'https://pleiades.stoa.org/places/727070/rakote', title: 'Pleiades, “Rakote” (ⲣⲁⲕⲟⲧⲉ), a name of Alexandria'};
        S.wrhak = {url: 'https://en.wikipedia.org/wiki/Rhacotis', title: 'Wikipedia, “Rhacotis” (on r-ꜥ-qd(y)t, M. Chauveau and J. Baines)'};
        const RK = 'alexandria_rhakotis', RW = 64, RH = 50;
        const rkScope = 'ラコティスの通りと家並みは見つかっていません（いまのアレクサンドリアの街の下にあります）。ストラボン『地理書』17.1.6（船渠の上手の市街）、タキトゥス『同時代史』4.84（セラペイオンの建つ地区）、ボッティの1898年の図（セラペイオンの丘のまわり）をもとにした推定図です。通りの幅と向き、家の高さと間取り、市場と祠と水槽の場所はすべて推定。丘の上の大柱（いわゆる「ポンペイウスの柱」）は3世紀末のもので、旅の時代より後なので描いていません。';
        const rkSpecial = new Set();
        const rkGrid = (() => {
          const g = []; for (let y = 0; y < RH; y++) g.push(Array(RW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(0, 20, 63, 23, '.');                                     // the long street, from the city (east) to the west gate
          fill(12, 2, 13, 47, '.'); fill(28, 2, 29, 47, '.'); fill(46, 2, 47, 39, '.');   // three lanes from north to south
          fill(14, 24, 27, 34, '.');                                    // the market
          fill(30, 6, 40, 12, '.');                                     // the little square of the street shrine
          fill(14, 10, 27, 11, '.'); fill(30, 30, 45, 31, '.'); fill(48, 12, 61, 13, '.'); fill(2, 32, 11, 33, '.');   // alleys
          fill(36, 40, 57, 47, '.'); fill(44, 48, 49, 49, '.');         // the foot of the hill and the first steps up to the Serapeum
          for (const [x, y] of [[16, 25], [19, 25], [22, 25], [25, 25], [16, 34], [19, 34], [22, 34], [25, 34]]) { set(x, y, 'L'); rkSpecial.add(x + ',' + y); }   // stalls
          for (const [x, y] of [[20, 29], [21, 29], [20, 30], [21, 30], [35, 6], [35, 9]]) { set(x, y, 'L'); rkSpecial.add(x + ',' + y); }   // the cistern, the shrine, its altar
          return g.map(r => r.join(''));
        })();
        const RZ = {id: RK, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'quarter', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ラコティス — セラペイオンの丘の下の古い街', shortTitle: 'ラコティス — セラペイオンの丘の下の古い街', sub: '史料とボッティの図にもとづく推定図（1マス1.85 m）', badgeType: 'ラコティス', theme: city.theme,
          grid: rkGrid, spawn: {x: 62, y: 21}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.2, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#dccaa6', wall2: '#cfba92', band: '#8a6e4a', floor: '#cdbd9c', floor2: '#c3b18e'}, districtDoors: [], crowdR: 30, crowdMax: 40,
          hint: '東の端から入ると、西へまっすぐの通りが街を貫きます。通りの南に市場、北に街角の祠、南の丘のふもとに広場があり、広場の奥の階段を上るとセラペイオンです。東の端から街の全図へ、西の端からリビア海岸の道へ出られます。',
          siteScope: rkScope, historyNote: rkScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[RK] = RZ;
        for (const y of [20, 21, 22, 23]) RZ.districtDoors.push({x: 63, y, target: ZID, title: 'アレクサンドリア — 街の全図', label: '通りを東へ、街の中心へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === RK); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        for (const y of [20, 21, 22, 23]) RZ.districtDoors.push({x: 0, y, target: 'road_libya_coast', title: '墓地の門（西の門）', label: '西の門を出て、リビア海岸の道へ', get spawn() {
          const T = OVERWORLD_ZONES.road_libya_coast || INTERIOR_ZONES.road_libya_coast; if (!T) return {x: 8, y: 9};
          const [X, Y] = near(T.grid, 14, 5); return {x: X, y: Y}; }});
        for (const x of [44, 45, 46, 47, 48, 49]) RZ.districtDoors.push({x, y: 49, target: SZ, title: 'セラペイオン', label: '丘の階段を上ってセラピスの神域へ', get spawn() {
          const [X, Y] = near(SC.grid, 61, 57); return {x: X, y: Y}; }});
        // records
        lore(RZ, 'raqedet', 58, 20, 'stoneblock', 'ラコティスという名', '前311年のサトラップ碑文（カイロ CG 22182、R. K. リトナーの英訳）によれば、太守プトレマイオス（のちの1世）は、「上下エジプトの王、ラーの子アレクサンドロスの城塞」と名づけられ、以前の名をラコティスという所を住まいとした。そこはギリシア人の大いなる緑の海（地中海）の岸にある。エジプト語の名はr-ꜥ-qd(y)tと書かれる。', S.satrap, '前311年の碑文');
        lore(RZ, 'meaning', 28, 40, 'stoneblock', '「建設の場」か、古い村の名か', 'r-ꜥ-qd(y)tのqdは「建てる」の意で、r-ꜥは動作を表す名詞を作るので、「建設の場」「工事中のところ」と解釈されることが多い。ミシェル・ショーヴォーは、ラコティスはアレクサンドリアの建設現場を指すエジプト語の名にすぎなかったかもしれないとし、ジョン・ベインズは名の形と使われ方から、もっと古い名だと論じる（Wikipedia の Rhacotis の項による要約。元の論文はこのゲームでは確かめていない）。', S.wrhak, '現代の研究');
        lore(RZ, 'guard', 5, 23, 'stoneblock', '番兵と牧人の村', 'ストラボン『地理書』17.1.6によれば、昔のエジプトの王たちは海から来る者、とくにギリシア人を嫌い、港のあたりに番兵を置いて近づく者を追い払わせた。その番兵に住まいとして与えたのがラコティスで、いまはアレクサンドリア市のうち船渠の上手にあたる部分だが、当時は村だった。村のまわりの土地は牧人たちに与えられ、彼らもよそ者を近づけなかった。', S.strabo, '前1世紀末の記述');
        lore(RZ, 'shrine', 40, 46, 'stoneblock', '古い祠の上の神殿', 'タキトゥス『同時代史』4.84によれば、セラピスの神殿は、街の大きさにふさわしいものとして、ラコティスと呼ばれる地区に建てられた。そこにはもともとセラピスとイシスの古い祠があったという。この地図の南の丘の上がセラペイオンで、広場の奥の階段から神域へ上る。', S.tacitus, '2世紀初めの記述');
        lore(RZ, 'rakote', 38, 6, 'stoneblock', 'コプト語の「ラコテ」', 'コプト語ではアレクサンドリアをⲣⲁⲕⲟⲧⲉ（ラコテ。ボハイラ方言ではⲣⲁⲕⲟϯ）と呼ぶ。古代の地名の辞典 Pleiades は、ⲣⲁⲕⲟⲧⲉを古代末期（300〜640年）のアレクサンドリアのコプト語の標準の名とする。ギリシア語の名とは別に、エジプト語の古い名が残ったことになる。', S.pleiades, '古代末期の名');
        lore(RZ, 'houses', 14, 11, 'stoneblock', '木を使わない家々', '『アレクサンドリア戦記』1.3（前1世紀）によれば、アレクサンドリアの家々は木を使わず、石積みとヴォールトでできていて、屋根は砕石か敷石だった。この地区の家の高さ（2〜4階）、壁の色、戸口と窓、屋上の小屋や日よけはすべて推定。', S.balex, '前1世紀の記述');
        lore(RZ, 'where', 62, 23, 'stoneblock', 'この地図について', rkScope, S.botti, '推定');
        talker(RZ, 'potter', '壺作り ホリオン（創作）', 'pattig', [55, 13],
          'ギリシアの人はこの街をアレクサンドリアと呼ぶが、わしらの言葉ではラコテだ。祖父の祖父の代からそうさ。',
          [['ラコテってどういう意味？', 'さあな。「建てるところ」だと言う神官もいる。わしにとっては、生まれた街の名前だ。'],
           ['何を作っているの？', '水を冷やす素焼きの壺と、灯火の皿さ。セラペイオンへ参る人がよく買っていく。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#bfae8a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['jar']});
        talker(RZ, 'water', '水を汲む女 セヌリス（創作）', 'pattig', [22, 30],
          'この槽の水は、運河から地下の水路で来るの。濁っているから、汲んだらしばらく置いて澄ませるのよ。',
          [['井戸はないの？', 'この街には泉がないの。だから皆、運河から引いた水をためて使うのよ。'],
           ['重くない？', '頭にのせれば平気よ。子どものころから毎朝こうしているもの。']],
          {sex: 'f', skin: '#b07f5a', hair: '#1e140e', hairStyle: 'long', beard: 'none', tunic: '#c9b089', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'palla', color: '#8a6a4a'}, head: 'none', props: ['jar']});
        challenger({
          id: 'rhakotis_elder', name: '古い祠の守り手 オンノフリス（創作）', role: 'ラコティスの街角の祠を守る老人（創作の人物）', city: 'alexandria', sprite: 'egyptian_priest', portrait: 'philosopher', rank: 'I', level: 20,
          label: '旧市街の試問', accolade: 'ラコテの古老', type: '伝承', playerType: '釈義', theme: 'ラコティスの名と歴史',
          look: {sex: 'm', skin: '#9a6a48', hair: '#e2ddd2', hairStyle: 'short', beard: 'full', tunic: '#e8e0cc', len: 'ankle', belt: '#7a6a4a', mantle: {style: 'diag', color: '#c8b994'}, head: 'none', props: ['staff']},
          intro: 'この街の古い名を知っているか。知らぬなら、少し教えてやろう。',
          stance: 'ラコティスの成り立ちと名を、ストラボン・タキトゥス・サトラップ碑文から確かめる。',
          evidence: 'ストラボン『地理書』17.1.6は王たちが置いた番兵の村を、タキトゥス『同時代史』4.84はセラピスとイシスの古い祠を、前311年のサトラップ碑文はアレクサンドロスの城塞の以前の名を伝える。',
          sources: [S.strabo, S.tacitus, S.satrap],
          questions: [
            {src: 0, q: 'ストラボンによれば、昔のエジプトの王たちがラコティスに住まわせたのは？', choices: ['港に近づく者を追い払う番兵', '王の墓を守る神官', '船を造る職人'], answer: 0, hint: '王たちは海から来る者、とくにギリシア人を嫌いました。',
             explanation: 'ストラボン『地理書』17.1.6によれば、王たちは港のあたりに番兵を置いて近づく者を追い払わせ、ラコティスをその住まいとして与えた。当時は村で、まわりの土地は牧人たちに与えられた。', label: 'ストラボン『地理書』17.1.6', speech: 'わしらの先祖は、海を見張る側だったわけだ。'},
            {src: 1, q: 'タキトゥスによれば、ラコティスにセラピスの神殿が建つ前、そこにあったのは？', choices: ['セラピスとイシスの古い祠', 'ギリシア人の体育場', 'ペルシア人の城塞'], answer: 0, hint: '神殿と同じ神々の祠です。',
             explanation: 'タキトゥス『同時代史』4.84によれば、神殿はラコティスと呼ばれる地区に建てられ、そこにはもともとセラピスとイシスの古い祠があった。', label: 'タキトゥス『同時代史』4.84', speech: '新しい神殿も、古い祠の上に建ったのだ。'},
            {src: 2, q: '前311年のサトラップ碑文は、プトレマイオスが住まいとした「アレクサンドロス王の城塞」の以前の名を何と記す？', choices: ['ラコティス', 'カノーポス', 'ニコポリス'], answer: 0, hint: 'この地区の名です。',
             explanation: 'サトラップ碑文（カイロ CG 22182、リトナーの英訳）によれば、プトレマイオスは、アレクサンドロス王の城塞と名づけられ、以前の名をラコティスという所を住まいとした。エジプト語ではr-ꜥ-qd(y)tと書かれる。', label: 'サトラップ碑文（前311年）', speech: 'わしらは今も、この街をラコテと呼ぶ。'}],
          scene: {opening: '街角の小さな祠の前で、白い髭の老人が灯火の芯を整えていた。顔を上げて、ゆっくりと笑う。\n\n「ギリシアの人はアレクサンドリアと呼ぶ。だが、ここはもっと古い名を持っておる。」',
            choices: [{id: 'name', label: '古い名って？', reply: 'ラコテ。わしらの言葉でそう呼ぶ。王が来る前から、ここには人が住んでいたと言う者もおる。', trust: 2},
              {id: 'shrine', label: 'この祠は何の神の？', reply: '家と子どもを守る神々さ。名は人によって違う。大事なのは、毎晩灯をともすことだ。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。王たちの番兵、古い祠、そして石に刻まれた名だ。', trust: 1}],
            closing: '答えられたら、この街の古い話をもっと聞かせよう。'}
        }, RZ, [33, 9]);
        try { MH_ALEX_PLACES.add(RK); } catch (err) { /* the music keeps its default */ }
        // the hook of Rhakotis: the houses (flat roofs, no timber, after the Bellum Alexandrinum 1.3; heights, colours,
        // doors and windows are estimates), the market stalls, the cistern, the street shrine, the city round about, the sea far
        // in the north and the hill of the Serapeum in the south with its stair and the wall of the precinct (all estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[RK] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = M) => e.box(x, y0, z, w, ht, d, c, m);
          const walls = ['#dccaa6', '#cfb88f', '#e4d7bb', '#c4a77c', '#d8c09a'].map(c => St(c));
          const lime = St('#ece5d4'), lime2 = St('#ddd3bc'), marble = St('#f1ece2'), stone = St('#cdbb98'), tile = St('#b98b62'), granite = St('#8e8a86');
          const wood = St('#7a5a3a'), reed = St('#c8b07a'), dark = St('#2c241c'), dark2 = St('#3a3026'), earth = St('#c9b58f'), earth2 = St('#bfa982'), ground = St('#cfbf9e'), sea = St('#2f6f8f'), water = St('#4f6f74');
          const greens = [St('#5f7a3e'), St('#3f5a2e')];
          const goods = ['#d8a040', '#8a3a2a', '#e6d9b0', '#6b8a3a', '#b5651d', '#9aa6b0'].map(c => St(c));
          const G = RZ.grid, isL = (x, y) => G[y] && G[y][x] === 'L', open = (x, y) => G[y] && '.:'.includes(G[y][x]);
          const hill = (x, y) => y >= 48 && x >= 34 && x <= 59;
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .14 * s, 6), 0, 3.4 * s, wood, M); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 3.4 * s, z], [x + Math.cos(a) * 1.8 * s, 2.8 * s, z + Math.sin(a) * 1.8 * s], [x + Math.cos(a + .3) * 1.8 * s, 2.9 * s, z + Math.sin(a + .3) * 1.8 * s], [x, 3.4 * s, z], greens[k % 2], FO, [x, 0, z]); } };
          const face = (x, y, dx, dy, y0, y1, hw, c) => {
            if (dx) { const X = x + dx * .502; e.quad([X, y0, y - hw], [X, y0, y + hw], [X, y1, y + hw], [X, y1, y - hw], c, PL, [x, (y0 + y1) / 2, y]); }
            else { const Z = y + dy * .502; e.quad([x - hw, y0, Z], [x + hw, y0, Z], [x + hw, y1, Z], [x - hw, y1, Z], c, PL, [x, (y0 + y1) / 2, y]); }
          };
          // the ground round the quarter and the sea far in the north (below the ship-houses, after Strabo 17.1.6)
          e.quad([-150, -.03, -150], [220, -.03, -150], [220, -.03, 200], [-150, -.03, 200], ground, PL, [32, -5, 25]);
          e.quad([-300, -.25, -300], [380, -.25, -300], [380, -.25, -150], [-300, -.25, -150], sea, PL, [32, -5, -220]);
          // the houses of the quarter: one height for each 4 × 4 lot, a box for each closed tile, doors and windows on the streets
          const hOf = (x, y) => { const cx = Math.floor(x / 4), cy = Math.floor(y / 4); return [2.6, 3.4, 4.2, 5.0][Math.floor(hash(cx, cy) * 4)]; };
          for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) {
            if (!isL(x, y) || rkSpecial.has(x + ',' + y) || hill(x, y)) continue;
            const cx = Math.floor(x / 4), cy = Math.floor(y / 4), ht = hOf(x, y), c = walls[Math.floor(hash(cx + 7, cy + 3) * walls.length)];
            box(x, 0, y, 1.0, ht, 1.0, c, PL);
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
              if (!open(x + dx, y + dy)) continue;
              const r = hash(x * 3 + dx, y * 5 + dy);
              if (r < .22) face(x, y, dx, dy, 0, 1.15, .26, dark);                                   // a door
              else if (r < .55 && ht > 3) face(x, y, dx, dy, ht - 1.1, ht - .75, .16, dark2);       // a small high window
              if (ht > 4 && hash(x + dx * 7, y + dy * 11) < .4) face(x, y, dx, dy, ht - 2.4, ht - 2.05, .16, dark2);
            }
          }
          // on the roofs: small rooms and shades of palm ribs on posts (estimates)
          for (let cy = 0; cy * 4 < RH; cy++) for (let cx = 0; cx * 4 < RW; cx++) {
            const x = cx * 4 + 1 + Math.floor(hash(cx, cy + 9) * 2), y = cy * 4 + 1 + Math.floor(hash(cx + 9, cy) * 2);
            if (!isL(x, y) || !isL(x + 1, y) || !isL(x, y + 1) || !isL(x + 1, y + 1) || rkSpecial.has(x + ',' + y) || hill(x, y)) continue;
            const ht = hOf(x, y), r = hash(cx + 3, cy + 5);
            if (hOf(x + 1, y) !== ht || hOf(x, y + 1) !== ht || hOf(x + 1, y + 1) !== ht) continue;
            if (r < .4) { box(x + .5, ht, y + .5, 1.4, 1.1, 1.2, walls[Math.floor(r * 10) % walls.length], PL); face(x + .5, y + .5, 0, 1, ht, ht + .8, .2, dark); }
            else if (r < .65) { for (const [a, b] of [[-.6, -.5], [.6, -.5], [-.6, .5], [.6, .5]]) box(x + .5 + a, ht, y + .5 + b, .08, 1.0, .08, wood); box(x + .5, ht + 1.0, y + .5, 1.5, .06, 1.3, reed, PL); }
          }
          // the market: stalls with shades and goods, the cistern with its frame
          for (const k of rkSpecial) {
            const [x, y] = k.split(',').map(Number);
            if (!((y === 25 || y === 34) && x >= 16 && x <= 25)) continue;
            box(x, 0, y, .95, .8, .7, wood); for (const [a, b] of [[-.45, -.4], [.45, -.4], [-.45, .4], [.45, .4]]) box(x + a, 0, y + b, .06, 1.7, .06, wood);
            box(x, 1.7, y, 1.1, .05, 1.0, [reed, St('#b5651d'), St('#e6d9b0')][Math.floor(hash(x, y) * 3)], PL);
            for (let j = 0; j < 3; j++) { const g = goods[Math.floor(hash(x + j, y) * goods.length)]; e.prism(xi(x - .3 + j * .3, y, .12, 8), .8, .98, g, PL); }
          }
          e.prism(xi(20.5, 29.5, .95, 14), 0, .85, stone, M); e.prism(xi(20.5, 29.5, .75, 14), .85, .87, water, PL);
          for (const s of [-1, 1]) box(20.5 + s * .8, 0, 29.5, .12, 1.9, .12, wood); box(20.5, 1.9, 29.5, 1.8, .1, .12, wood);
          // the street shrine and its altar
          box(35, 0, 6, .95, 1.6, .8, lime); face(35, 6, 0, 1, .55, 1.25, .22, dark);
          for (const s of [-1, 1]) e.quad([35 - .55, 1.6, 6 + s * .45], [35 + .55, 1.6, 6 + s * .45], [35 + .55, 2.0, 6], [35 - .55, 2.0, 6], tile, M, [35, 1.2, 6]);
          box(35, 0, 9, .7, .8, .7, stone); box(35, .8, 9, .85, .1, .85, lime2);
          // the city round the quarter (outside the map; estimates)
          for (let i = 0; i < 300; i++) {
            const x = -70 + hash(i, 31) * 210, zq = -60 + hash(i, 32) * 120;
            if (x > -3 && x < 66 && zq > -3 && zq < 52) continue;
            if (zq > 47 && x > 0 && x < 96) continue;   // the hill
            const w = 3 + hash(i, 33) * 5, d = 3 + hash(i, 34) * 5, ht = 2.4 + hash(i, 35) * 3.2;
            box(x, 0, zq, w, ht, d, walls[Math.floor(hash(i, 36) * walls.length)], PL);
          }
          for (let i = 0; i < 26; i++) { const x = -40 + hash(i, 41) * 150, zq = -45 + hash(i, 42) * 90; if (!(x > -3 && x < 66 && zq > -3 && zq < 52) && !(zq > 47 && x > 0 && x < 96)) palm(x, zq, .9); }
          // the hill of the Serapeum in the south: the slope, the stair from the square, the wall of the precinct on top
          const Y = 6.5;
          e.quad([0, 0, 49.6], [43.2, 0, 49.6], [43.2, Y, 56], [0, Y, 56], earth, PL, [20, 0, 56]);
          e.quad([49.8, 0, 49.6], [96, 0, 49.6], [96, Y, 56], [49.8, Y, 56], earth, PL, [70, 0, 56]);
          e.quad([0, Y, 56], [96, Y, 56], [96, Y, 150], [0, Y, 150], earth2, PL, [48, 0, 100]);
          for (let k = 0; k < 13; k++) box(46.5, 0, 49.85 + k * .5, 6.6, (k + 1) * .5, .5, stone);
          for (const s of [-1, 1]) box(46.5 + s * 3.55, 0, 52.8, .5, Y + .6, 6.6, lime2);
          box(23, Y, 58.6, 40, 3.4, .9, lime2); box(72, Y, 58.6, 44, 3.4, .9, lime2);   // the precinct wall, open at the stair
          for (const s of [-1, 1]) box(46.5 + s * 3.2, Y, 58.6, 1.2, 5.0, 1.6, marble);
          box(46.5, Y + 5.0, 58.6, 7.8, .6, 1.8, marble);
          for (const s of [-1, 1]) e.quad([42.4, Y + 5.6, 58.6 + s * .9], [50.6, Y + 5.6, 58.6 + s * .9], [50.6, Y + 6.6, 58.6], [42.4, Y + 6.6, 58.6], tile, M, [46.5, Y + 5, 58.6]);
          for (let x = 6; x <= 90; x += 2.6) if (Math.abs(x - 46.5) > 5) e.prism(xi(x, 60.4, .3, 8), Y, Y + 3.8, granite, M);   // the colonnade inside the wall
          box(48, Y + 3.8, 60.4, 86, .45, 1.0, lime);
          box(40, Y, 92, 11, 8, 17, marble);                                                     // the temple of Serapis, far up on the hill
          for (const s of [-1, 1]) e.quad([34.2, Y + 8, 92 + s * 8.7], [45.8, Y + 8, 92 + s * 8.7], [45.8, Y + 10.2, 92], [34.2, Y + 10.2, 92], tile, M, [40, Y + 7, 92]);
        };
        // the crowd of Rhakotis: walkers on the street and the lanes, buyers at the stalls, women with jars at the cistern,
        // pilgrims at the foot of the stair (all estimates)
        {
          let seed = 151; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const free = (x, y) => RZ.grid[y] && RZ.grid[y][x] === '.' && !RZ.furniture.some(f => f.x === x && f.y === y) && !RZ.npcs.some(n => n.x === x && n.y === y) && !RZ.districtDoors.some(d => d.x === x && d.y === y) && !(x === 43 && y === 42) && !(x === 17 && y === 27);   // the two people moved here later
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, h) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'r' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .4 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); };
          for (let i = 0; i < 12; i++) { const y = 20 + Math.floor(rnd() * 4), x0 = 3 + Math.floor(rnd() * 44), x1 = x0 + 6 + Math.floor(rnd() * 10); if (line(x0, y, x1, y)) add(town(pick([[], [], ['basket'], ['jar'], ['sack']])), x0, y, x1, y); }   // the long street
          for (const x of [12, 13, 28, 29, 46, 47]) for (let i = 0; i < 2; i++) { const y0 = 3 + Math.floor(rnd() * 30), y1 = y0 + 5 + Math.floor(rnd() * 8); if (line(x, y0, x, y1)) add(town(pick([[], ['basket'], ['jar']])), x, y0, x, y1); }   // the lanes
          for (const [x, y] of [[16, 26], [19, 26], [22, 26], [25, 26], [16, 33], [19, 33], [22, 33], [25, 33]]) if (rnd() < .8 && free(x, y)) add(town(pick([[], ['basket']])), x, y, x, y, y < 30 ? Math.PI : 0);   // buyers at the stalls
          for (const [x, y] of [[19, 29], [19, 30], [22, 29]]) if (free(x, y)) add(town(['jar'], 'f'), x, y, x, y, x < 20 ? -Math.PI / 2 : Math.PI / 2);   // at the cistern
          for (let i = 0; i < 6; i++) { const x = 38 + Math.floor(rnd() * 18), y = 41 + Math.floor(rnd() * 6); if (free(x, y) && free(x, y - 1)) add(town(pick([[], ['basket']])), x, y - 1, x, y, 0); }   // pilgrims below the stair
          for (let i = 0; i < 3; i++) { const x = 31 + i * 3; if (free(x, 11)) add(town([]), x, 11, x, 11, Math.PI); }   // before the shrine
          RZ.crowd = crowd;
        }
        // After the quarters are built: the earlier map of Rhakotis (alexandria_q_rhakotis, a 16 × 11 quarter) is no longer the
        // way in. Every door to it now opens this map, and its two people come here with the same ids.
        window.mhRhakotisLate = () => {
          const Q = OVERWORLD_ZONES.alexandria_q_rhakotis || INTERIOR_ZONES.alexandria_q_rhakotis; if (!Q || RZ.__moved) return; RZ.__moved = true;
          for (const [id, x, y] of [['npc_q_rhakotis_lamp', 43, 42], ['npc_q_rhakotis_market', 17, 27]]) {
            const i = (Q.npcs || []).findIndex(n => n.id === id); if (i < 0) continue;
            const n = Q.npcs.splice(i, 1)[0]; Object.assign(n, {x, y}); RZ.npcs.push(n);
          }
          for (const R of [INTERIOR_ZONES, OVERWORLD_ZONES]) for (const Z of Object.values(R)) {
            if (Z === RZ || Z === Q) continue;
            for (const key of ['districtDoors', 'specialDoors']) for (const d of Z[key] || []) if (d.target === Q.id) {
              d.target = RK; const ds = Object.getOwnPropertyDescriptor(d, 'spawn'); if (!(ds && ds.get)) d.spawn = {x: 62, y: 21};
            }
            for (const ex of Object.values(Z.exits || {})) if (ex && ex.target === Q.id) Object.assign(ex, {target: RK, x: 62, y: 21});
          }
        };
        // ===== 2026-12-12 (16): the Paneion. Strabo 17.1.10: "Here, too, is the Paneium, a 'height,' as it were, which was
        // made by the hand of man; it has the shape of a fir-cone, resembles a rocky hill, and is ascended by a spiral road;
        // and from the summit one can see the whole of the city lying below it on all sides" (the Loeb note: sanctuary of
        // Pan). The sentence before: "in the middle are both the court of justice and the groves". Its place is not known.
        // The Egypt Exploration Fund's report of 1894–1895 (p. 18) took the easternmost ("Reservoir") summit of the hill
        // south of the boulevard, next to Kom el-Dikka, to be in all probability Strabo's artificial mound; others have put
        // other buildings there. Here the Paneion stands on the block south-west of the great crossing, as an estimate. Two
        // maps at 1.85 m a tile: the garden round the foot of the mound (the floor of the game is flat, so the spiral road
        // is drawn on the mound and walked as a door), and the summit, from which the city of the city map is drawn below
        // on all sides. The height (about 30 m), the form and the shrine of Pan are estimates.
        S.eef = {url: 'https://digi.ub.uni-heidelberg.de/diglit/archaeological_report1894_1895/0030', title: 'Egypt Exploration Fund, Archaeological Report 1894–1895, p. 18 (the report on Alexandria)'};
        const PN = 'alexandria_paneion', PNT = 'alexandria_paneion_top', PNW = 52, PNH = 52, PCX = 26, PCZ = 24, PR = 16.5, PHT = 19, PTOP = .85, PTR = 3.6, PCAP = 6.5;
        const PNC = [90, 88];   // the block of the city map (40 m a tile) where the mound is put (an estimate)
        const pnScope = 'パネイオンの場所と形は見つかっていません。ストラボン『地理書』17.1.10の「人の手で築いた高み、松かさの形で岩山に似て、らせんの道で上り、頂から街じゅうが見える」という記述をもとにした推定図です。場所（大きな交差点の南西の区画）、高さ（約30 m）、すその広さ、らせんの道の巻き数、頂のパンの祠、まわりの木立はすべて推定。床が平らなので、らせんの道は丘に描き、上り口の扉から頂の地図へ移ります。';
        const pnRadius = (t) => PR * Math.pow(Math.max(0, 1 - t), .75) * (1 + .22 * Math.sin(Math.PI * t));   // a fir-cone: full below the middle, a blunt point (estimate)
        const pnGrid = (() => {
          const g = []; for (let y = 0; y < PNH; y++) g.push(Array(PNW).fill('L'));
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          fill(2, 2, PNW - 3, PNH - 3, '.');                            // the garden round the mound
          fill(23, 0, 29, 1, '.');                                      // the way in from the street in the north
          for (let y = 0; y < PNH; y++) for (let x = 0; x < PNW; x++) if (Math.hypot(x - PCX, y - PCZ) <= PR) set(x, y, 'L');   // the foot of the mound
          for (const x of [25, 26, 27]) set(x, 8, '.');                 // the start of the spiral road
          for (let k = 0; k < 24; k++) {                                // the grove round the mound
            const a = k * Math.PI / 12, x = Math.round(PCX + Math.cos(a) * 21.5), y = Math.round(PCZ + Math.sin(a) * 21.5);
            if (y < 10 && Math.abs(x - PCX) < 5) continue;
            set(x, y, 'L');
          }
          return g.map(r => r.join(''));
        })();
        const pnTrees = []; for (let y = 0; y < PNH; y++) for (let x = 0; x < PNW; x++) if (pnGrid[y][x] === 'L' && x >= 2 && x <= PNW - 3 && y >= 2 && y <= PNH - 3 && Math.hypot(x - PCX, y - PCZ) > PR + 1) pnTrees.push([x, y]);
        const PB = {id: PN, parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'パネイオン — 人の手で築いた松かさの丘', shortTitle: 'パネイオン — 人の手で築いた松かさの丘', sub: 'ストラボンの記述にもとづく推定図（1マス1.85 m）', badgeType: 'パネイオン', theme: city.theme,
          grid: pnGrid, spawn: {x: 26, y: 3}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.0, wallH: 3.2, camPitch: .9, camDist: 16,
          archOverrides: {wall: '#e4dccb', wall2: '#d6ccb6', band: '#9a8a6a', floor: '#cdbf9a', floor2: '#c2b48d'}, districtDoors: [], crowdR: 30, crowdMax: 30,
          hint: '北の入口から入ると、正面が人の手で築いた丘で、まわりを木立が囲みます。丘の北の上り口から、らせんの道を頂へ上れます。北の入口から街の全図へ出られます。',
          siteScope: pnScope, historyNote: pnScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[PN] = PB;
        const PTW = 9, PTH = 9;
        const ptGrid = (() => {
          const g = []; for (let y = 0; y < PTH; y++) g.push(Array(PTW).fill('L'));
          for (let y = 0; y < PTH; y++) for (let x = 0; x < PTW; x++) if (Math.hypot(x - 4, y - 4) <= PTR) g[y][x] = '.';
          for (const x of [3, 4, 5]) g[8][x] = '.';                    // where the spiral road comes up
          for (const [x, y] of [[3, 1], [4, 1], [5, 1]]) g[y][x] = 'L';   // the little shrine of Pan (estimate)
          return g.map(r => r.join(''));
        })();
        const PT = {id: PNT, parentZone: PN, parentCity: 'alexandria', cityNodeId: 'alexandria', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: true, cutR: .9, openAir: true,
          title: 'パネイオンの頂 — 街じゅうを見下ろす', shortTitle: 'パネイオンの頂 — 街じゅうを見下ろす', sub: 'ストラボンの記述にもとづく推定図（1マス1.85 m）。眼下の街は街の全図の区画から描く', badgeType: 'パネイオン', theme: city.theme,
          grid: ptGrid, spawn: {x: 4, y: 7}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'mouseion', columnH: 3.0, wallH: 3.2, camPitch: .3, camDist: 16, openPitch: .26, openDist: 17,   // a low camera, to look out over the city
          archOverrides: {wall: '#cbb892', wall2: '#bfa982', band: '#8a6e4a', floor: '#b9a888', floor2: '#ad9b7c'}, districtDoors: [], crowdR: 12, crowdMax: 6,
          hint: '頂は小さな平らな台で、北にパンの祠（推定）があります。まわりを見回すと、北に港と大灯台、西の丘にセラペイオン、南に湖が見えます。南の下り口から、らせんの道を丘のふもとへ下りられます。',
          siteScope: pnScope, historyNote: pnScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[PNT] = PT;
        for (const x of [23, 24, 25, 26, 27, 28, 29]) PB.districtDoors.push({x, y: 0, target: ZID, title: 'アレクサンドリア — 街の全図', label: '入口を出て街へ', get spawn() {
          const d = z.districtDoors.find(q => q.target === PN); if (!d) return z.spawn;
          for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) if (walk(z.grid, d.x + a, d.y + b)) return {x: d.x + a, y: d.y + b};
          return z.spawn; }});
        for (const x of [25, 26, 27]) PB.districtDoors.push({x, y: 8, target: PNT, title: 'パネイオンの頂', label: 'らせんの道を頂へ上る', spawn: {x: 4, y: 7}});
        for (const x of [3, 4, 5]) PT.districtDoors.push({x, y: 8, target: PN, title: 'パネイオンのふもと', label: 'らせんの道を下りる', spawn: {x: 26, y: 7}});
        door(null, PN, 'パネイオン', 'パネイオンの丘のふもとへ入る', [26, 3], [PNC[0] - 1, PNC[1] - 4]);
        rec3(PNC[0] - 4, PNC[1] - 4, 'paneion', 'パネイオン（推定の場所）', 'ストラボン『地理書』17.1.10によれば、街には人の手で築いた高み、パネイオン（ローブ版の注ではパンの聖所）があり、松かさの形で岩山に似て、らせんの道で上り、頂から街じゅうが見えた。場所は見つかっておらず、この区画に置いたのは推定。', S.strabo, '前1世紀末の記述');
        // records
        lore(PB, 'strabo', 20, 6, 'stoneblock', '人の手で築いた高み', 'ストラボン『地理書』17.1.10によれば、パネイオンは「いわば高み」で、人の手で築かれた。松かさの形をして岩山に似ており、らせんの道で上る。ローブ版の注はパネイオンを「パンの聖所」と説明する。', S.strabo, '前1世紀末の記述');
        lore(PB, 'where', 32, 6, 'stoneblock', 'パネイオンはどこに？', 'エジプト探検基金の1894〜1895年の報告（18頁）は、大通りの南の丘のうち、東の頂（「貯水池の頂」）を、ストラボンのいう人工の丘である可能性が高いとし、西の頂コム・エル＝ディッカ（クレタン砦）の上の部分は砦を築いたときに盛った土だとする。のちの研究には、この辺りに別の建物を置く説もある。この地図で大きな交差点の南西の区画に置いたのは推定。', S.eef, '19世紀末の調査');
        lore(PB, 'grove', 8, 30, 'stoneblock', '法廷と木立', 'ストラボン『地理書』17.1.10は、ギュムナシオンの柱廊を述べたあと、「真ん中には法廷と木立がある」と書き、続けてパネイオンを挙げる（ローブ版の注は、街の真ん中の意とする）。丘のまわりの木立はこれにならった推定で、木の種類と並びは創作。', S.strabo, '前1世紀末の記述');
        lore(PB, 'form', 44, 30, 'stoneblock', '松かさの形', 'この地図の丘は、すその半径約30 m、高さ約30 mで、下の3分の1がふくらんだ松かさの形にした。表面は岩山に似せ、らせんの道を2巻き半とした。いずれも推定で、ストラボンは高さも広さも書いていない。', S.strabo, '推定');
        lore(PT, 'view', 1, 4, 'stoneblock', '頂からの眺め', 'ストラボン『地理書』17.1.10によれば、パネイオンの頂からは、まわりのどの方角にも、眼下に広がる街じゅうが見えた。眼下の街は、このゲームの街の全図（ボッティの1898年の図にもとづく、1マス40 m）の区画から描いた。建物の高さは推定。', S.strabo, '前1世紀末の記述');
        lore(PT, 'shrine', 7, 3, 'stoneblock', 'パンの祠', 'ローブ版のストラボンの注は、パネイオンを「パンの聖所」と説明する。頂に小さな祠を置いたのは推定で、祠の形、神像の有無、祭りの様子を伝える史料は見つかっていない。', S.strabo, '推定');
        talker(PB, 'gardener', '木立の庭師 アンムーン（創作）', 'pattig', [10, 26],
          'この木立の手入れをしている。丘に上る人は多いが、木の下で休む人も多いよ。',
          [['丘は誰が築いたの？', '昔の王さまだと聞くが、どの王さまかは知らない。土と石を運んで、あの形に積み上げたそうだ。'],
           ['なぜ松かさの形なの？', 'さあね。わしには、地面から生えた大きな実のように見えるよ。']],
          {sex: 'm', skin: '#9a6a48', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#a89a72', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['broom']});
        talker(PB, 'boy', '丘を駆け上る少年 テオン（創作）', 'pattig', [42, 11],
          'らせんの道を二回半まわれば頂上だ！ 一番乗りは、いつも僕さ。',
          [['頂上から何が見える？', '街じゅう全部！ 大灯台も、セラペイオンの丘も、南の湖もだよ。'],
           ['危なくないの？', '道は広いから平気。でも、風の強い日は母さんに止められる。']],
          {sex: 'm', skin: '#c99a72', hair: '#3a2c22', hairStyle: 'curly', beard: 'none', tunic: '#e0d4b4', len: 'knee', belt: '#8a6a4a', mantle: null, head: 'none', props: []});
        talker(PT, 'elder', '眺めを語る老人 ヘラクレイデス（創作）', 'pattig', [6, 6],
          'ここに上ると、この街がどれほど大きいかがわかる。海から湖まで、家また家だ。',
          [['北に見える塔は？', 'ファロスの大灯台だ。夜には火が焚かれ、船乗りの目印になる。'],
           ['南の水は？', 'マレオティス湖だ。湖の港にも、ナイルから舟が着く。']],
          {sex: 'm', skin: '#d2a47c', hair: '#d8d2c8', hairStyle: 'short', beard: 'full', tunic: '#d8cdb4', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'diag', color: '#7a6a5a'}, head: 'none', props: ['staff']});
        challenger({
          id: 'paneion_keeper', name: 'パンの祠の番人 ニコストラトス（創作）', role: 'パネイオンの頂の祠を守る番人（創作の人物）', city: 'alexandria', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'I', level: 20,
          label: '丘の試問', accolade: '頂に立つ者', type: '伝承', playerType: '釈義', theme: 'パネイオンとストラボンの記述',
          look: {sex: 'm', skin: '#c99a72', hair: '#4a4038', hairStyle: 'curly', beard: 'full', tunic: '#cbbd9a', len: 'knee', belt: '#6b4a2a', mantle: {style: 'cape', color: '#6b5a44'}, head: 'none', props: ['staff']},
          intro: '頂まで上ってきたか。ならば、この丘のことを答えてもらおう。',
          stance: 'パネイオンの形と上り方と眺め、そしてそのまわりにあったものを、ストラボン『地理書』17.1.10から確かめる。',
          evidence: 'ストラボン『地理書』17.1.10は、パネイオンを人の手で築いた高みとし、その形、上り方、頂からの眺めを書き、すぐ前に街の真ん中の法廷と木立を挙げる。',
          sources: [S.strabo],
          questions: [
            {src: 0, q: 'ストラボンによれば、パネイオンは何の形をしていた？', choices: ['松かさ', 'ピラミッド', '半球'], answer: 0, hint: '木の実の形です。',
             explanation: 'ストラボン『地理書』17.1.10によれば、パネイオンは人の手で築いた高みで、松かさの形をし、岩山に似ていた。', label: 'ストラボン『地理書』17.1.10', speech: '木の実を思わせる丘とは、うまく言ったものだ。'},
            {src: 0, q: 'ストラボンによれば、パネイオンの頂へはどう上った？', choices: ['らせんの道で', '縄ばしごで', '地下の階段で'], answer: 0, hint: '丘のまわりをめぐる道です。',
             explanation: 'ストラボン『地理書』17.1.10によれば、パネイオンはらせんの道で上り、頂からはまわりのどの方角にも、眼下の街じゅうが見えた。', label: 'ストラボン『地理書』17.1.10', speech: '二度半まわれば頂だ。'},
            {src: 0, q: 'ストラボンがパネイオンのすぐ前に挙げる、街の真ん中にあったものは？', choices: ['法廷と木立', '劇場と港', '王たちの墓所'], answer: 0, hint: '裁きの場と木々です。',
             explanation: 'ストラボン『地理書』17.1.10は、ギュムナシオンの柱廊を述べたあと、「真ん中には法廷と木立がある」と書き、続けてパネイオンを挙げる。', label: 'ストラボン『地理書』17.1.10', speech: '裁きの場の近くに、木陰と高みがあったわけだ。'}],
          scene: {opening: '頂の小さな祠の前で、日に焼けた男が街を見下ろしていた。振り返って、杖で眼下を指す。\n\n「見ろ、海から湖まで街だ。この眺めを語れる者は少ない。」',
            choices: [{id: 'view', label: 'ここから全部見えるの？', reply: 'ストラボンも、頂から街じゅうが見えると書いた。北の灯台から南の湖までな。', trust: 2},
              {id: 'god', label: 'この祠は誰のもの？', reply: '牧人の神パンだと言われている。だが、昔の書き手が詳しく書いたわけではない。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。丘の形、上る道、そして丘のそばにあったもの。', trust: 1}],
            closing: '答えられたら、この眺めをゆっくり楽しむがいい。'}
        }, PT, [2, 6]);
        try { MH_ALEX_PLACES.add(PN); MH_ALEX_PLACES.add(PNT); } catch (err) { /* the music keeps its default */ }
        // the hook of the foot: the garden, the grove, the houses round about, and the mound with its spiral road and the
        // shrine on top (all estimates)
        const pnMound = (e, h, cx, cz, y0, withShrine) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar;
          const rocks = [St('#b9a888'), St('#ad9b7c'), St('#c3b292'), St('#a8957a')], slab = St('#e0d5bc'), lime = St('#ece5d4'), tile = St('#b98b62');
          const N = 20, TOPY = y0 + PHT * PTOP;
          for (let k = 0; k < N; k++) {   // the body, layer on layer, a little uneven like a rocky hill
            const t0 = PTOP * k / N, t1 = PTOP * (k + 1) / N, r = pnRadius((t0 + t1) / 2);
            e.prism(xi(cx + Math.sin(k * 1.7) * .25, cz + Math.cos(k * 2.3) * .25, r, 20), y0 + t0 * PHT, y0 + t1 * PHT + .02, rocks[k % rocks.length], M);
          }
          e.prism(xi(cx, cz, PCAP, 24), TOPY - 2.6, TOPY, rocks[1], M);   // the flat top, a little below which the body is wider
          const S = 240;   // the spiral road: two and a half turns from the north foot to the south edge of the top
          for (let i = 0; i <= S; i++) {
            const s = i / S, t = s * PTOP, a = -Math.PI / 2 + s * 2.5 * 2 * Math.PI, r = Math.max(pnRadius(t), t * PHT > PHT * PTOP - 2.6 ? PCAP : 0) + .35;
            e.box(cx + Math.cos(a) * r, y0 + t * PHT - .05, cz + Math.sin(a) * r, .9, .12, .9, slab, M);
          }
          if (withShrine) {   // the little shrine of Pan on the top (estimate)
            e.box(cx, TOPY, cz - 3, 2.6, 1.7, 1.2, lime, M);
            for (const s of [-1, 1]) e.quad([cx - 1.45, TOPY + 1.7, cz - 3 + s * .7], [cx + 1.45, TOPY + 1.7, cz - 3 + s * .7], [cx + 1.45, TOPY + 2.2, cz - 3], [cx - 1.45, TOPY + 2.2, cz - 3], tile, M, [cx, TOPY + 1, cz - 3]);
            e.quad([cx - .45, TOPY, cz - 2.38], [cx + .45, TOPY, cz - 2.38], [cx + .45, TOPY + 1.2, cz - 2.38], [cx - .45, TOPY + 1.2, cz - 2.38], St('#2c241c'), h.we.plaster, [cx, TOPY + .6, cz - 3]);
          }
        };
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[PN] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const walls = ['#dccaa6', '#cfb88f', '#e4d7bb', '#c4a77c', '#d8c09a'].map(c => St(c)), ground = St('#cfbf9e'), wood = St('#7a5a3a'), greens = [St('#5f7a3e'), St('#3f5a2e'), St('#6b8a44')];
          e.quad([-150, -.03, -150], [210, -.03, -150], [210, -.03, 210], [-150, -.03, 210], ground, PL, [26, -5, 26]);
          for (let i = 0; i < 260; i++) {   // the houses round the garden (outside the map; estimates)
            const x = -60 + hash(i, 51) * 172, zq = -60 + hash(i, 52) * 172;
            if (x > -2 && x < PNW + 1 && zq > -2 && zq < PNH + 1) continue;
            if (Math.abs(x - 26) < 6 && zq < 0 && zq > -40) continue;   // the street to the north
            const w = 3 + hash(i, 53) * 5, d = 3 + hash(i, 54) * 5, ht = 2.4 + hash(i, 55) * 3.4;
            e.box(x, 0, zq, w, ht, d, walls[Math.floor(hash(i, 56) * walls.length)], PL);
          }
          for (let y = 0; y < PNH; y++) for (let x = 0; x < PNW; x++) if ((x < 2 || x > PNW - 3 || y < 2 || y > PNH - 3) && pnGrid[y][x] === 'L') e.box(x, 0, y, 1, 2.4 + hash(x, y) * 1.2, 1, walls[Math.floor(hash(y, x) * walls.length)], PL);   // the garden wall and the houses on its edge
          for (const [x, y] of pnTrees) {   // the grove: pines and palms (estimate)
            if (hash(x, y) < .5) { e.prism(xi(x, y, .16, 6), 0, 1.4, wood, M); e.prism(xi(x, y, 1.1, 8), 1.2, 2.6, greens[0], FO); e.prism(xi(x, y, .8, 8), 2.6, 3.6, greens[1], FO); e.prism(xi(x, y, .4, 8), 3.6, 4.3, greens[2], FO); }
            else { e.prism(xi(x, y, .14, 6), 0, 3.6, wood, M); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 3.6, y], [x + Math.cos(a) * 1.8, 3.0, y + Math.sin(a) * 1.8], [x + Math.cos(a + .3) * 1.8, 3.1, y + Math.sin(a + .3) * 1.8], [x, 3.6, y], greens[k % 2], FO, [x, 0, y]); } }
          }
          pnMound(e, h, PCX, PCZ, 0, true);
          e.quad([25.2, 0, 7.6], [26.8, 0, 7.6], [26.8, 1.6, 7.6], [25.2, 1.6, 7.6], St('#8a7a5e'), PL, [26, .8, 9]);   // the opening of the road at the foot
        };
        // the hook of the summit: the mound below the platform, and the whole city round about, drawn from the blocks of
        // the city map (40 m a tile = 21.6 tiles of 1.85 m): houses on the blocks, the sea and the lake, the walls, the Pharos
        // in the north and the hill of the Serapeum in the west. The heights of the houses are estimates.
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[PNT] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const Y = -PHT * PTOP, K = 40 / 1.85;
          const walls = ['#dccaa6', '#cfb88f', '#e4d7bb', '#c4a77c', '#d8c09a', '#ece5d4'].map(c => St(c)), ground = St('#cfbf9e'), sea = St('#2f6f8f'), lake = St('#4f7f86'), wallC = St('#bba98a'), lime = St('#ece5d4'), marble = St('#f1ece2');
          const toX = (gx) => 4 + (gx - PNC[0]) * K, toZ = (gy) => 4 + (gy - PNC[1]) * K;
          e.quad([-2000, Y - .02, -2000], [2000, Y - .02, -2000], [2000, Y - .02, 2000], [-2000, Y - .02, 2000], ground, PL, [4, Y - 5, 4]);
          pnMound(e, h, 4, 4, Y, true);   // the mound under the top, with the road and the shrine
          const gx0 = PNC[0], gy0 = PNC[1], R = 40, rows0 = DATA.rows;
          for (let gy = Math.max(0, gy0 - R); gy < Math.min(rows0.length, gy0 + R); gy++) for (let gx = Math.max(0, gx0 - R); gx < Math.min(rows0[0].length, gx0 + R); gx++) {
            if (Math.hypot(gx - gx0, gy - gy0) > R) continue;
            const c = rows0[gy][gx], X = toX(gx), Z = toZ(gy);
            if (c === '~') { e.quad([X - K / 2, Y + .03, Z - K / 2], [X + K / 2, Y + .03, Z - K / 2], [X + K / 2, Y + .03, Z + K / 2], [X - K / 2, Y + .03, Z + K / 2], gy > 100 ? lake : sea, PL, [X, Y - 3, Z]); continue; }
            if (c === '#') { e.box(X, Y, Z, K * .55, 6, K * .55, wallC, M); continue; }
            if (c !== 'B') continue;
            if (Math.abs(gx - gx0) <= 1 && Math.abs(gy - gy0) <= 1) continue;   // the mound's own block
            const n = Math.hypot(gx - gx0, gy - gy0) <= 16 ? 3 : 2, q = K / n;   // houses on a block: nine near, four far
            for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
              const r = hash(gx * 5 + i, gy * 5 + j), ht = 2.6 + r * 3.6;
              e.box(X - K / 2 + q * (i + .5), Y, Z - K / 2 + q * (j + .5), q - 1.1, ht, q - 1.1, walls[Math.floor(hash(gx + i * 3, gy - j * 7) * walls.length)], PL);
            }
          }
          // the Pharos in the north (three storeys; heights estimated) and the hill of the Serapeum in the west
          const ph = DATA.places.pharos, PX = toX(ph[0]), PZ = toZ(ph[1]);
          e.box(PX, Y, PZ, 30, 30, 30, lime, M); e.prism(xi(PX, PZ, 11, 8), Y + 30, Y + 45, lime, M); e.prism(xi(PX, PZ, 6, 16), Y + 45, Y + 54, marble, M);
          const sp = DATA.places.serapeum, SX = toX(sp[0]), SZ2 = toZ(sp[1]);
          e.box(SX, Y, SZ2, 60, 7, 115, St('#c9b58f'), PL); e.box(SX, Y + 7, SZ2, 11, 9, 17, marble, M);
        };
        // the crowd of the garden and the top: walkers round the mound, people resting in the grove (estimates)
        {
          let seed = 173; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
          const town = (props) => ({townsfolk: true, look: {sex: rnd() < .45 ? 'f' : 'm', props}});
          const mk = (Z, pre, spots) => {
            const free = (x, y) => Z.grid[y] && Z.grid[y][x] === '.' && !Z.furniture.some(f => f.x === x && f.y === y) && !Z.npcs.some(n => n.x === x && n.y === y) && !Z.districtDoors.some(d => d.x === x && d.y === y);
            const crowd = []; let id = 0;
            for (const [x0, y0, x1, y1, h] of spots) if (free(x0, y0) && free(x1, y1)) { const len = Math.hypot(x1 - x0, y1 - y0); crowd.push({id: pre + id++, key: 'pattig', name: '', ...town(rnd() < .3 ? ['basket'] : []), x0, z0: y0, x1, z1: y1, len, cx: (x0 + x1) / 2, cz: (y0 + y1) / 2, v: .4 + rnd() * .2, ph: rnd() * 2, h: h || 0, k: 1}); }
            Z.crowd = crowd;
          };
          const ring = [];
          for (let k = 0; k < 14; k++) { const a = k * Math.PI / 7 + .2, a2 = a + .35, r = 18.6; ring.push([Math.round(PCX + Math.cos(a) * r), Math.round(PCZ + Math.sin(a) * r), Math.round(PCX + Math.cos(a2) * r), Math.round(PCZ + Math.sin(a2) * r), 0]); }
          for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + .4, r = 24.5; const x = Math.round(PCX + Math.cos(a) * r), y = Math.round(PCZ + Math.sin(a) * r); ring.push([x, y, x, y, Math.atan2(PCX - x, PCZ - y)]); }
          mk(PB, 'pn', ring);
          mk(PT, 'pt', [[2, 2, 2, 2, Math.PI], [6, 3, 6, 3, 0], [2, 4, 2, 4, Math.PI / 2]]);
        }
        { const prev = window.initWorldExpansionWorld;   // world-expansion runs after this module in the start of the game
          if (typeof prev === 'function' && !prev.__mhSerapeum) {
            const f = function () { const r = prev.apply(this, arguments); for (const fn of [window.mhSerapeumLate, window.mhMouseionLate, window.mhLibraryLate, window.mhRhakotisLate]) try { fn && fn(); } catch (err) { console.error(err); } return r; };
            f.__mhSerapeum = true; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') { window.mhSerapeumLate(); window.mhMouseionLate(); window.mhLibraryLate(); window.mhRhakotisLate(); } }
        const sp0 = near(rows, sq[0], sq[1] - 1, [sq]), back = {x: sp0[0], y: sp0[1]};
        z.spawn = back;
        // the street-level map of the crossing gets a way up to the whole city
        if (!(city.districtDoors || []).some(d => d.target === ZID)) {
          const [cx, cy] = near(city.grid, 8, 6, (city.districtDoors || []).map(d => [d.x, d.y]));
          (city.districtDoors = city.districtDoors || []).push({x: cx, y: cy, target: ZID, title: 'アレクサンドリア — 街の全図', label: '街の全図を歩く', spawn: back});
        }
        // ---- the walking grid: each tile of the plan (40 m) becomes 5 x 5 tiles of 8 m; doors, people, records and the
        // places of arrival move to the middle tile of their block. The plan stays for drawing (renderGrid).
        const KS = 5, KO = (KS - 1) / 2, up = (v) => v * KS + KO;
        const avenueSet = new Set(DATA.avenue.map(([x, y]) => x + ',' + y)), onAvenueCell = (x, y) => avenueSet.has(x + ',' + y);
        // The walls run as a line of 8 m through the middle of their tiles (their thickness is an estimate): from the
        // middle tile of a wall tile, an arm runs to each side where the neighbour is wall, sea, houses or the edge of the
        // map, so that the line meets them and leaves no way round its ends; where two wall tiles touch only at a corner and
        // both other corners are open ground, the line turns through one of them. A gate (open ground between walls)
        // stays open. The rest of a wall tile is ground on either side of the line.
        const WALL = new Set(), addW = (x, y) => WALL.add(x + ',' + y);
        const isW = (x, y) => rows[y] && rows[y][x] === '#', shut = (x, y) => !rows[y] || rows[y][x] === undefined || '#~L'.includes(rows[y][x]);
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          if (!isW(x, y)) continue;
          const cx = up(x), cy = up(y); addW(cx, cy);
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (shut(x + dx, y + dy)) for (let k = 1; k <= KO; k++) addW(cx + dx * k, cy + dy * k);
          for (const dx of [-1, 1]) {   // a wall tile below, to the left or right, touching only at the corner
            if (!isW(x + dx, y + 1) || isW(x + dx, y) || isW(x, y + 1) || shut(x + dx, y) || shut(x, y + 1)) continue;
            for (let k = 1; k <= KS; k++) addW(cx + dx * k, cy);
            for (let k = 1; k <= KS; k++) addW(cx + dx * KS, cy + k);
          }
        }
        // The free parts of the wall tiles must not join parts of the city that the plan keeps apart (where the line
        // turns, a free corner of a wall tile can touch two of them): the parts reached from the plan's open tiles are
        // compared, and the wall tiles that touch a part joined by mistake stay whole (it is drawn as the line all the same).
        const FW = W * KS, FH = H * KS, wallM = new Uint8Array(FW * FH), solid = new Uint8Array(W * H);
        for (const k of WALL) { const [a, b] = k.split(',').map(Number); wallM[b * FW + a] = 1; }
        const open = (x, y) => '.:'.includes(rows[y][x]);
        const comps = (Wd, Hd, walk) => { const id = new Int32Array(Wd * Hd).fill(-1), q = new Int32Array(Wd * Hd), size = []; let n = 0;
          for (let s0 = 0; s0 < Wd * Hd; s0++) { if (id[s0] >= 0 || !walk(s0)) continue; let qn = 0; q[qn++] = s0; id[s0] = n;
            for (let i = 0; i < qn; i++) { const c = q[i], x = c % Wd; for (const k of [x > 0 ? c - 1 : -1, x < Wd - 1 ? c + 1 : -1, c - Wd, c + Wd]) if (k >= 0 && k < Wd * Hd && id[k] < 0 && walk(k)) { id[k] = n; q[qn++] = k; } }
            size.push(qn); n++; }
          return {id, size}; };
        const C = comps(W, H, (c) => open(c % W, (c - c % W) / W));
        for (let pass = 0; pass < 6; pass++) {
          const F = comps(FW, FH, (k) => { const fx = k % FW, fy = (k - fx) / FW, cx = (fx - fx % KS) / KS, cy = (fy - fy % KS) / KS, ch = rows[cy][cx];
            return !wallM[k] && ('.:'.includes(ch) || (ch === '#' && !solid[cy * W + cx])); });
          const join = new Map();
          for (let c = 0; c < W * H; c++) { if (C.id[c] < 0) continue; const x = c % W, y = (c - x) / W, f = F.id[up(y) * FW + up(x)]; if (f < 0) continue; (join.get(f) || join.set(f, new Set()).get(f)).add(C.id[c]); }
          let found = false;
          for (const set of join.values()) {
            if (set.size < 2) continue; found = true;
            const big = [...set].sort((a, b) => C.size[b] - C.size[a])[0];
            for (let c = 0; c < W * H; c++) { if (!set.has(C.id[c]) || C.id[c] === big) continue; const x = c % W, y = (c - x) / W;
              for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (isW(x + dx, y + dy)) solid[(y + dy) * W + x + dx] = 1; }
          }
          if (!found) break;
        }
        z.renderGrid = rows.map(r => r.replace(/#/g, '.'));   // the walls are drawn by the hook
        z.grid = rows.flatMap((r, y) => { const out = [];
          for (let j = 0; j < KS; j++) { let line = ''; for (let x = 0; x < W; x++) for (let i = 0; i < KS; i++) {
            const fx = x * KS + i, fy = y * KS + j, ch = r[x];
            line += wallM[fy * FW + fx] || (ch === '#' && solid[y * W + x]) ? '#' : ch === '#' ? '.' : ch;
          } out.push(line); }
          return out; });
        z.wallTiles = [...WALL].map(k => k.split(',').map(Number));
        for (const d of z.districtDoors) { d.x = up(d.x); d.y = up(d.y); }
        for (const f of z.furniture) { f.x = up(f.x); f.y = up(f.y); }
        for (const n of z.npcs) { n.x = up(n.x); n.y = up(n.y); }
        back.x = up(back.x); back.y = up(back.y);
        const HOUSES = [
          {key: 'birds', title: '鳥のモザイクの家', sub: '中庭の柱廊と、寝室の床の鳥', place: 'mesonpedion', d: [-3, 4], color: '#7a5a8a',
           plan: ['################', '#BBB.#.....#...#', '#B...#.....#...#', '#B...#.....#...#', '##.###.....##.##', '#...H..H..H.H..#', '#..............#', '#...H..H..H.H..#', '#...#.....###.##', '#...#..........#', '########v#######'],
           colors: {wall: '#ece3d0', wall2: '#9a4c34', floor: '#d9cfbc', floor2: '#c9bca4', col: '#efe9de'}, deco: {paint: ['#c9a64a', '#6f8a5a', '#b5654a', '#e6dcc8', '#7f6a8a'], mosaics: [[11.5, 0.5, 14.5, 3.5, 'birds'], [0.5, 0.5, 4.5, 3.5, 'checker'], [5.5, 0.5, 10.5, 4.5, 'rosette']]},
           things: [[14, 3, 'bed', '寝室の寝台'], [3, 3, 'table', '卓'], [9, 1, 'shelf', '棚'], [6, 1, 'lamp', '油の灯明'], [10, 9, 'lamp', '油の灯明'], [1, 9, 'oven', '土の炉'], [3, 9, 'jars', '貯蔵の甕'], [14, 9, 'jar', '水甕']],
           lores: [['mosaic', 12, 1, 'stoneblock', '鳥のモザイク', 'アレクサンドリアのコム・エル＝ディッカでは、ローマ時代初期（1〜3世紀）の家の床モザイクが見つかっている。いちばん知られた床は、区画ごとに種類の違う鳥を描き、この家は「鳥の館」と呼ばれる。ここの床の鳥の形と色、部屋の配置は推定。', 'arce', '1〜3世紀の家（発掘）'], ['cistern', 7, 6, 'well', '家の下の水路と貯水槽', '『アレクサンドリア戦記』5によれば、この街の地下にはナイルの運河から水路が掘られ、個人の家に水を引いていた。水は槽にためるうちに澄み、家の主人や家の者はこれを使った。ナイルの水そのものは濁っていて病気のもとになり、泉のない街では民衆もこの水に頼ったという。', 'balex5', '前1世紀の記述']],
           talkers: [['mistress', '家の女主人 ニカレテ（創作）', [8, 2], '寝室の床を見ていって。小石を並べさせて、枠ごとに違う鳥を一羽ずつ描かせたの。', [['どうして鳥なの？', 'エジプトの床絵には鳥がよく描かれるわ。それに、朝いちばんに目に入るのが鳥なら、気分がいいでしょう。'], ['床は何で作るの？', '色の違う小石や石のかけらを、漆喰に一つずつ埋めていくの。職人が何日もかけたわ。']], {sex: 'f', skin: '#d2a47c', hair: '#2a1c12', hairStyle: 'bun', beard: 'none', tunic: '#e9dcc4', len: 'ankle', belt: '#b38a3e', mantle: {style: 'palla', color: '#7a5a8a'}, head: 'none', trim: null, trousers: null, boots: null, props: []}],
             ['cook', '料理番 タエシス（創作）', [2, 9], '水は台所の下の槽から汲むの。大きな家はどこも、地下の水路から水を引いているのよ。', [['川の水をそのまま飲まないの？', 'ナイルの水は濁っていて、病気のもとになるの。槽にためて澄ませてから使うのよ。'], ['槽のない家は？', 'この街には泉がないから、みんな同じ水路の水に頼るしかないの。']], {sex: 'f', skin: '#9a6a48', hair: '#1c140e', hairStyle: 'bun', beard: 'none', tunic: '#c9b58e', len: 'ankle', belt: '#6b4a2a', mantle: null, head: 'veil', headCol: '#d8cdb4', trim: null, trousers: null, boots: null, props: ['jar']}]],
           animals: [['cat', 10, 6, 2.2], ['dog', 12, 9, -1.2, {lying: true}]], people: [[7, 3, 1.6, 'town'], [13, 6, -1.6, 'town']]},
          {key: 'insula', title: '三階建ての家の一階', sub: '油とぶどう酒の店と、貸し部屋', place: 'agorion', d: [3, 2], color: '#a5523a',
           plan: ['################', '#....#....#....#', '#....#....#....#', '#....##.###....#', '#.............H#', '###.####.####.##', '#..............#', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#e3d6bc', wall2: '#8a5a3a', floor: '#cbbd9f', floor2: '#bfb093', col: '#e3d6bc'}, deco: {paint: ['#d8c9a8', '#c9a87a'], mosaics: [], stairs: [[14, 4]]},
           things: [[3, 7, 'counter', '店の売り台'], [4, 7, 'counter', '店の売り台'], [1, 6, 'amphora', 'ぶどう酒のアンフォラ'], [1, 8, 'amphora', 'ぶどう酒のアンフォラ'], [14, 6, 'jars', '貯蔵の甕'], [13, 9, 'crate', '荷の箱'], [1, 1, 'bed', '間借り人の寝台'], [6, 1, 'bed', '間借り人の寝台'], [8, 2, 'reedmat', '葦の敷物'], [13, 1, 'basket', '家仕事のかご'], [4, 3, 'lamp', '油の灯明'], [11, 9, 'lamp', '油の灯明']],
           lores: [],
           talkers: [['shop', '店主 ディデュモス（創作）', [6, 8], '上の階には三家族が住んでいる。この一階は私の店で、油とぶどう酒を売っているんだ。', [['部屋代はだれに払うの？', '家の持ち主にさ。上の部屋を、ひと部屋ずつ貸しているんだ。'], ['この家は火事にならない？', '床も天井も石とれんがで、木はほとんど使っていない。だからこの街は火に強いと言われるんだ。']], {sex: 'm', skin: '#b07f5a', hair: '#3a2c22', hairStyle: 'short', beard: 'short', tunic: '#a5523a', len: 'knee', belt: '#4a3424', mantle: null, head: 'none', trim: null, trousers: null, boots: null, props: ['jar']}]],
           animals: [['hen', 12, 2, 0.5], ['hen', 13, 3, 2.5, {cock: true}], ['hen', 11, 1, -1], ['cat', 2, 9, -2.4]], people: [[5, 9, 0, 'town'], [12, 3, 1.5, 'town']]},
          {key: 'bakery', title: 'パン屋', sub: '窯とこね台、焼きたてのパン', place: 'mesonpedion', d: [5, -3], color: '#b38a3e',
           plan: ['################', '#..............#', '#..............#', '#..T...T.......#', '#..............#', '#..............#', '####.######.####', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#e0d2b4', wall2: '#7d6a52', floor: '#c8b896', floor2: '#bba98a', col: '#e0d2b4'}, deco: {paint: ['#d6c7a6'], mosaics: []},
           things: [[2, 1, 'oven', 'パン焼き窯'], [5, 1, 'oven', 'パン焼き窯'], [12, 2, 'crate', '粉の箱'], [13, 4, 'jar', '水甕'], [3, 8, 'counter', '店の売り台'], [5, 8, 'basket', '焼いたパンのかご'], [6, 8, 'basket', '焼いたパンのかご'], [13, 8, 'jars', '貯蔵の甕'], [14, 1, 'lamp', '油の灯明'], [10, 1, 'crate', '粉の箱']],
           lores: [],
           talkers: [['baker', 'パン屋 セラピオン（創作）', [9, 8], '夜明け前から窯に火を入れて、朝いちばんにパンを焼く。この街は大勢の口を養わなくちゃならないからな。', [['小麦はどこから？', 'ナイル沿いの畑からだ。川と運河を舟で下って、この街まで運ばれてくる。'], ['ロバは何をしているの？', '粉と薪を運ぶのさ。いまは休ませている。']], {sex: 'm', skin: '#a8754e', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#e3d8c0', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'cap', headCol: '#e8e0cc', trim: null, trousers: null, boots: null, props: ['basket']}]],
           animals: [['donkey', 12, 5, 1.57], ['cat', 1, 9, 0.8]], people: [[4, 4, 0, 'town'], [8, 4, 3.1, 'town'], [11, 9, -1.6, 'town']]},
          {key: 'glass', title: 'アポロニオスのガラス工房', sub: '炉と作業台、吹いたばかりの器', place: 'emporium', d: [6, 4], color: '#3f6f7a',
           plan: ['################', '#..............#', '#..............#', '#..............#', '#..............#', '#####.####.#####', '#..............#', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#d9cbb0', wall2: '#6a5a4a', floor: '#bfb196', floor2: '#b2a488', col: '#d9cbb0'}, deco: {paint: ['#cfc0a2'], mosaics: []},
           things: [[3, 1, 'oven', 'ガラスの炉'], [8, 1, 'oven', 'ガラスの炉'], [12, 1, 'jars', '材料を入れる甕'], [5, 3, 'table', '作業台'], [10, 3, 'table', '作業台'], [2, 6, 'shelf', '吹きガラスの器の棚'], [13, 6, 'shelf', '吹きガラスの器の棚'], [3, 9, 'crate', '荷の箱'], [14, 9, 'lamp', '油の灯明']],
           lores: [['letter', 12, 8, 'stoneblock', 'だれも暇にしていない街', '『ヒストリア・アウグスタ』（「サトゥルニヌス伝」8.5–6）に引かれたハドリアヌス帝の手紙は、アレクサンドリアではだれも暇にしておらず、ガラスを吹く者、紙を作る者がいて、皆が少なくとも亜麻布を織るという。ロウブ版の注は、ガラス・紙・亜麻布をエジプトでいちばん名高い産物とし、この手紙そのものは本物ではないとする。', 'ha', '4世紀末ごろの書（手紙は本物ではないとされる）']],
           talkers: [['apprentice', 'ガラス吹きの弟子 ゼノン（創作）', [7, 3], '親方のアポロニオスは港へ出ている。ぼくは炉の番さ。', [['どうやってガラスを吹くの？', '溶けたガラスを鉄の管の先に巻きつけて、息を吹きこんでふくらませるんだ。'], ['この街の人はみんな職人？', 'ガラスを吹く者、紙を作る者、亜麻布を織る者。この街ではだれも暇にしていない、と言われるね。']], {sex: 'm', skin: '#9a6a48', hair: '#1c140e', hairStyle: 'curly', beard: 'none', tunic: '#b8865a', len: 'knee', belt: '#5a3a22', mantle: null, head: 'none', trim: null, trousers: null, boots: null, props: []}]],
           animals: [['dog', 6, 8, 2.8, {lying: true}]], people: [[9, 7, 1.6, 'town']]},
          {key: 'linen', title: '亜麻布を織る家', sub: '機と糸のかご、中庭の仕事場', place: 'serapeum', d: [6, -3], color: '#d8cdb4',
           plan: ['################', '#......#.......#', '#......#.......#', '#......#.......#', '###.#######.####', '#..............#', '#..............#', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#e6d9be', wall2: '#8a6a4a', floor: '#ccbd9c', floor2: '#c0b08f', col: '#e6d9be'}, deco: {paint: ['#ddcfb2', '#cdb88e'], mosaics: []},
           things: [[3, 6, 'loom', '機織り機'], [7, 6, 'loom', '機織り機'], [11, 6, 'loom', '機織り機'], [13, 8, 'basket', '亜麻の糸のかご'], [14, 6, 'basket', '亜麻の糸のかご'], [2, 9, 'reedmat', '葦の敷物'], [14, 9, 'jar', '水甕'], [3, 7, 'stool', '木の腰掛け'], [1, 1, 'bed', '家人の寝台'], [14, 1, 'jars', '貯蔵の甕'], [5, 2, 'lamp', '油の灯明']],
           lores: [],
           talkers: [['weaver', '機を織る女 テルムーティス（創作）', [5, 8], 'この布は亜麻で織るの。エジプトの亜麻布は、海の向こうまで売られていくのよ。', [['亜麻の糸はどうやって作るの？', '亜麻の茎を水にひたして、たたいて、繊維を取り出してから、紡錘で撚るの。'], ['一人で織るの？', '娘たちと一緒よ。糸を撚る者、機に向かう者、仕上げる者、みんな手を休めないわ。']], {sex: 'f', skin: '#8e5e3e', hair: '#1c140e', hairStyle: 'bun', beard: 'none', tunic: '#efe8d8', len: 'ankle', belt: '#8a6a4a', mantle: null, head: 'veil', headCol: '#e6dcc4', trim: null, trousers: null, boots: null, props: []}]],
           animals: [['cat', 12, 5, -2.2], ['hen', 9, 9, 1], ['hen', 10, 8, -0.5]], people: [[7, 7, 0, 'townf'], [11, 7, 0, 'townf']]},
          {key: 'tavern', title: '港の居酒屋', sub: 'ぶどう酒の甕と、船乗りたちの卓', place: 'emporium', d: [-4, 4], color: '#8a3a2a',
           plan: ['################', '#..............#', '#..............#', '#..T..T..T.....#', '#..............#', '#..T..T..T.....#', '#..............#', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#dccbb0', wall2: '#7a3a2a', floor: '#bba98a', floor2: '#ae9c7e', col: '#dccbb0'}, deco: {paint: ['#c99a6a', '#d8c4a0'], mosaics: []},
           things: [[11, 2, 'counter', '酒を出す台'], [12, 2, 'counter', '酒を出す台'], [14, 1, 'amphora', 'ぶどう酒のアンフォラ'], [14, 3, 'amphora', 'ぶどう酒のアンフォラ'], [14, 5, 'amphora', 'ぶどう酒のアンフォラ'], [2, 3, 'stool', '木の腰掛け'], [5, 5, 'stool', '木の腰掛け'], [8, 3, 'stool', '木の腰掛け'], [1, 9, 'jars', '貯蔵の甕'], [6, 1, 'lamp', '油の灯明'], [11, 8, 'lamp', '油の灯明']],
           lores: [],
           talkers: [['host', '居酒屋の女将 ヘディステ（創作）', [12, 4], '港の男たちは、陸に上がるとまずここへ来るのさ。ぶどう酒は水で割って出すよ。', [['どこのぶどう酒？', '湖のほとりのものもあるし、海の向こうから来たものもある。甕の形で、どこのものかわかるのさ。'], ['船乗りたちは何を話している？', '風と積み荷と、次の船出のことばかりさ。']], {sex: 'f', skin: '#c99a72', hair: '#3a2c22', hairStyle: 'bun', beard: 'none', tunic: '#a8452f', len: 'ankle', belt: '#3a2a1c', mantle: {style: 'palla', color: '#5d4c3a'}, head: 'none', trim: null, trousers: null, boots: null, props: ['jar']}]],
           animals: [['dog', 2, 8, 0.6, {lying: true}], ['cat', 13, 8, -2]], people: [[4, 3, -1.6, 'town'], [7, 5, 1.6, 'town'], [10, 3, -1.6, 'town'], [11, 5, 0, 'town']]},
          {key: 'school', title: '読み書きの教室', sub: '長いすと書き板、先生の卓', place: 'gymnasium', d: [-5, -2], color: '#4f6a6e',
           plan: ['################', '#..............#', '#..............#', '#..............#', '#..BBBB..BBBB..#', '#..............#', '#..BBBB..BBBB..#', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#e9e0cf', wall2: '#6a5236', floor: '#d6cdbb', floor2: '#c8bea9', col: '#e9e0cf'}, deco: {paint: ['#e2d7c0', '#cfd3c0'], mosaics: []},
           things: [[7, 1, 'desk', '書き板の卓'], [2, 2, 'shelf', '棚'], [3, 2, 'shelf', '棚'], [11, 2, 'shelf', '棚'], [12, 2, 'shelf', '棚'], [14, 9, 'jar', '水甕'], [1, 1, 'lamp', '油の灯明'], [14, 1, 'lamp', '油の灯明']],
           lores: [['tablet', 9, 1, 'stoneblock', '先生の書いた二行', '大英図書館の書き板（Add MS 34186）では、先生が罫線の上に二行の格言（メナンドロス『格言集』476）を書き、生徒がその下に二度写している。生徒は最初の格言の頭のシグマを毎回落としている。もう一枚には、かけ算の表が書かれている。', 'tablet', '2世紀ごろ（エジプト出土）']],
           talkers: [['teacher', '読み書きの先生 ディオスコロス（創作）', [7, 2], 'わしが二行のことばを書き、子どもたちはその下に二度ずつ写す。字と一緒に、ことばの中身も覚えるのさ。', [['どんなことば？', '「賢い人の忠告だけを受け入れよ」といった格言だ。メナンドロスのものが多い。'], ['ほかには何を教えるの？', '数の表だ。かけ算の表を書き板に書いて、声に出して覚えさせる。']], {sex: 'm', skin: '#c99a72', hair: '#6a625a', hairStyle: 'short', beard: 'full', tunic: '#e6dfcf', len: 'ankle', belt: '#8a7a5a', mantle: {style: 'diag', color: '#cfc3a8'}, head: 'none', trim: null, trousers: null, boots: null, props: ['scroll']}]],
           animals: [['cat', 1, 9, 0.4]], people: [[3, 5, 3.14, 'town'], [6, 5, 3.14, 'town'], [10, 5, 3.14, 'town'], [12, 7, 3.14, 'town']]},
          {key: 'christian', title: '信徒の集まる家', sub: '卓と灯明、ひそかな集まり', place: 'agorion', d: [-3, 5], color: '#6b7a45',
           plan: ['################', '#......#.......#', '#......#.......#', '#......#.......#', '###.#######.####', '#..............#', '#..............#', '#..............#', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#e4d8c0', wall2: '#6a5a44', floor: '#cdbf9f', floor2: '#c1b293', col: '#e4d8c0'}, deco: {paint: ['#ddd0b4'], mosaics: []},
           things: [[5, 6, 'lamp', '油の灯明'], [10, 6, 'lamp', '油の灯明'], [1, 1, 'bed', '家人の寝台'], [14, 1, 'jars', '貯蔵の甕'], [3, 8, 'reedmat', '葦の敷物'], [12, 8, 'reedmat', '葦の敷物'], [14, 9, 'jar', '水甕']],
           lores: [['assembly', 8, 6, 'table', '集まりを禁じた命令', 'エウセビオス『教会史』7.11に引かれたディオニュシオス司教の手紙によれば、長官アエミリアヌスは、司教たちにも他の者にも、集会を開くことも、いわゆる墓地に入ることも許さないと言い渡し、司教を街から遠ざけた（257年ごろ）。信徒が家に集まる様子は推定。', 'eus', '3世紀中葉の手紙（4世紀初めの書に引用）']],
           talkers: [['mother', '家の主婦 ディデュメ（創作）', [9, 8], '長官が集まりを禁じたときも、私たちはこうして家で、少しずつ集まったのです。', [['見つかったら？', '司教さまでさえ街から遠ざけられました。それでも、顔を合わせずにはいられなかったのです。'], ['ここで何をするの？', 'ともに祈り、聖書を読み、パンを分けます。']], {sex: 'f', skin: '#b07f5a', hair: '#2a1c12', hairStyle: 'bun', beard: 'none', tunic: '#c9b58e', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'palla', color: '#6b5a48'}, head: 'veil', headCol: '#6b5a48', trim: null, trousers: null, boots: null, props: ['codex']}]],
           animals: [['cat', 13, 5, -2.6]], people: [[7, 7, 0, 'christian'], [9, 5, 3.14, 'christian'], [6, 5, 2.4, 'christian']]},
          {key: 'fisher', title: '漁師の家', sub: '干した網と魚のかご', place: 'kibotos', d: [2, 3], color: '#3f5f7a',
           plan: ['################', '#.....#........#', '#.....#........#', '#.....#........#', '##.####........#', '#..............#', '#..............#', '#####.####.#####', '#..............#', '#..............#', '########v#######'],
           colors: {wall: '#e2d5ba', wall2: '#5a6a6a', floor: '#c6b796', floor2: '#b9aa8a', col: '#e2d5ba'}, deco: {paint: ['#d6c9aa'], mosaics: []},
           things: [[9, 1, 'net', '干された漁網'], [13, 1, 'net', '干された漁網'], [10, 4, 'basket', '魚のかご'], [12, 5, 'basket', '魚のかご'], [14, 4, 'rope', '舟の綱'], [1, 8, 'oven', '土の炉'], [3, 9, 'jars', '貯蔵の甕'], [1, 1, 'bed', '家人の寝台'], [14, 9, 'jar', '水甕'], [4, 2, 'lamp', '油の灯明']],
           lores: [],
           talkers: [['wife', '漁師の妻 タポシリス（創作）', [5, 6], '夫は夜明け前に舟を出したわ。網を繕うのは私の仕事。', [['魚はどこで売るの？', '港の近くの市場よ。売れ残りは塩をして干すの。'], ['網は何で作るの？', '亜麻の糸よ。ほつれたところを、毎日少しずつ繕うの。']], {sex: 'f', skin: '#8e5e3e', hair: '#1c140e', hairStyle: 'bun', beard: 'none', tunic: '#b8a27a', len: 'ankle', belt: '#5a3a22', mantle: null, head: 'veil', headCol: '#c9b58e', trim: null, trousers: null, boots: null, props: ['basket']}]],
           animals: [['cat', 11, 5, 1.2], ['cat', 9, 4, -1.8], ['hen', 13, 6, 0.3], ['hen', 14, 6, 2.2]], people: [[8, 9, 0, 'townf']]},
        ];
        // ---- 2026-12-11 (4): houses to enter (the user: more animals, houses and the insides of houses). The plans,
        // the furniture, the colours, the people and what they say are invented, after the houses and finds of Roman
        // Egypt; what the records say is taken from the sources named in them. Each house has one door on this map, in
        // the face of a block of houses near the place named.
        const HS = {arce: {url: 'https://archives.arce.org/collections/villa-of-the-birds-mosaic-conservation', title: 'ARCE — Villa of the Birds Mosaic Conservation (Kom el-Dikka, Alexandria)'},
                    balex5: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Caesar/Alexandrian_War/A*.html', title: 'Bellum Alexandrinum 5 (LacusCurtius, Loeb translation 1955)'},
                    ha: {url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Historia_Augusta/Firmus_et_al*.html', title: 'Historia Augusta, Firmus, Saturninus, Proculus and Bonosus 8 (LacusCurtius, Loeb translation)'},
                    tablet: {url: 'https://searcharchives.bl.uk/catalog/032-002025171', title: 'British Library, Add MS 34186 — school exercises on wax tablets'},
                    eus: S.eus7};
        const HOUSE_SCOPE = '家の間取り・家具・色・住む人とその言葉は、ローマ時代のエジプトの家と出土品を参考にした推定と創作です。記録の内容は示した史料の要約です。';
        // the floors of pebbles and stone (tesserae) in the rich house: a frame, and inside it panels with birds, squares, or a
        // rosette (the drawings and colours are estimates; the real floors are only recalled)
        const mosaic = (e, St, we, [x0, z0, x1, z1, style]) => {
          const P = we.paving, Y = .016, flat = (a, b, c, d, col, l) => e.quad([a, Y + l * .0015, b], [c, Y + l * .0015, b], [c, Y + l * .0015, d], [a, Y + l * .0015, d], St(col), P, [(a + c) / 2, -1, (b + d) / 2]);
          flat(x0, z0, x1, z1, '#3b3530', 0); flat(x0 + .07, z0 + .07, x1 - .07, z1 - .07, '#9a4a32', 1); flat(x0 + .12, z0 + .12, x1 - .12, z1 - .12, '#ece4d2', 2);
          const fan = (cx, cz, ru, rv, n, col, l, rot = 0) => { const y = Y + l * .0015; for (let i = 0; i < n; i++) { const a = rot + i / n * 6.283, b = rot + (i + 1) / n * 6.283;
            e.tri([cx, y, cz], [cx + Math.cos(a) * ru, y, cz + Math.sin(a) * rv], [cx + Math.cos(b) * ru, y, cz + Math.sin(b) * rv], St(col), P, [cx, -1, cz]); } };
          if (style === 'birds') {   // a grid of panels, a different bird in each
            const n = Math.max(1, Math.round(x1 - x0 - .3)), m = Math.max(1, Math.round(z1 - z0 - .3)), w = (x1 - x0 - .3) / n, d = (z1 - z0 - .3) / m;
            const kinds = [['#8f8f96', '#5e5e66'], ['#2f6f8f', '#2a4f3a'], ['#6b8f4e', '#3f5a2e'], ['#a0603a', '#5a3a22'], ['#b08a5a', '#6a5038'], ['#e8e2d6', '#9a9a9a'], ['#4f8f3e', '#c9962e'], ['#8a4a3a', '#3a2a22'], ['#c9b26a', '#7a6a3a']];
            for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
              const a = x0 + .15 + i * w, b = z0 + .15 + j * d, cx = a + w / 2, cz = b + d / 2, s = Math.min(w, d) * .8, [c1, c2] = kinds[(i * 3 + j * 5) % kinds.length], dir = (i + j) % 2 ? 1 : -1;
              flat(a + .015, b + .015, a + w - .015, b + d - .015, '#f3ecdf', 3);
              const pt = (u, v, l) => [cx + u * s * dir, Y + l * .0015, cz + v * s], T3 = (p, q, r, col, l) => e.tri(pt(p[0], p[1], l), pt(q[0], q[1], l), pt(r[0], r[1], l), St(col), P, [cx, -1, cz]);
              T3([-.18, -.02], [-.44, -.14], [-.42, .08], c2, 4);                    // the tail
              fan(cx, cz, .24 * s, .15 * s, 10, c1, 4);                              // the body
              fan(cx + .02 * s * dir, cz - .03 * s, .14 * s, .07 * s, 8, c2, 5);   // the wing
              fan(cx + .25 * s * dir, cz - .13 * s, .075 * s, .07 * s, 8, c1, 5);  // the head
              T3([.31, -.15], [.42, -.12], [.31, -.1], '#c9962e', 6);                // the beak
              for (const u of [-.04, .05]) T3([u, .12], [u + .015, .12], [u + .03, .3], '#8a5a3a', 6);   // the legs
            }
          } else if (style === 'checker') {   // squares in two colours
            const n = Math.max(2, Math.round((x1 - x0 - .3) * 3)), m = Math.max(2, Math.round((z1 - z0 - .3) * 3)), w = (x1 - x0 - .3) / n, d = (z1 - z0 - .3) / m;
            for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if ((i + j) % 2) flat(x0 + .15 + i * w, z0 + .15 + j * d, x0 + .15 + (i + 1) * w, z0 + .15 + (j + 1) * d, '#4f5a6a', 3);
          } else {   // a rosette of petals in a circle
            const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, r = Math.min(x1 - x0, z1 - z0) / 2 - .25;
            fan(cx, cz, r, r, 24, '#3b3530', 3); fan(cx, cz, r - .06, r - .06, 24, '#e8d9b4', 4);
            for (let k = 0; k < 8; k++) { const a = k * .785, px = cx + Math.cos(a) * r * .45, pz = cz + Math.sin(a) * r * .45; fan(px, pz, r * .38, r * .14, 10, k % 2 ? '#b5654a' : '#c9a64a', 5, a); }
            fan(cx, cz, r * .16, r * .16, 12, '#6f8a5a', 6);
          }
        };
        // the paint of the walls (a red socle is drawn by the room itself): panels imitating coloured stone, a light band
        const houseDeco = (e, zz, h) => {
          const St = h.St, we = h.we, G = zz.grid, D = zz.deco || {}, at = (x, y) => (G[y] && G[y][x]) || '#', open = (x, y) => !'#WC '.includes(at(x, y));
          if (D.paint && D.paint.length) {
            const pal = D.paint.map(c => St(c)), band = St(D.band || '#f0e6d2');
            for (let y = 0; y < G.length; y++) for (let x = 0; x < G[0].length; x++) {
              if (at(x, y) !== '#') continue;
              for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                if (!open(x + dx, y + dy)) continue;
                const f = .512, pts = (y0, y1, u0, u1) => dx ? [[x + dx * f, y0, y + u0], [x + dx * f, y0, y + u1], [x + dx * f, y1, y + u1], [x + dx * f, y1, y + u0]] : [[x + u0, y0, y + dy * f], [x + u1, y0, y + dy * f], [x + u1, y1, y + dy * f], [x + u0, y1, y + dy * f]];
                const q = (p, col) => e.quad(p[0], p[1], p[2], p[3], col, we.plaster, [x, .8, y]);
                q(pts(.58, 1.1, -.42, .42), pal[(x * 3 + y * 5 + dx + 2 * dy + 9) % pal.length]);
                q(pts(1.12, 1.18, -.5, .5), band);
              }
            }
          }
          for (const m of D.mosaics || []) mosaic(e, St, we, m);
          // the columns of a court (tiles H): slender, with a base and a capital; a stair of masonry going up (D.stairs)
          const lime = St(zz.archOverrides && zz.archOverrides.col || '#efe9de');
          for (let y = 0; y < G.length; y++) for (let x = 0; x < G[0].length; x++) if (at(x, y) === 'H' && !(D.stairs || []).some(([a, b]) => a === x && b === y)) {
            e.prism(h.xi(x, y, .17, 8), 0, .1, lime, we.ashlar); e.prism(h.xi(x, y, .11, 10), .1, 1.6, lime, we.ashlar); e.box(x, 1.6, y, .3, .08, .3, lime, we.ashlar); }
          for (const [x, y] of D.stairs || []) for (let i = 0; i < 6; i++) e.box(x, 0, y + .42 - i * .16, .9, .16 + i * .2, .16, St('#d6c8aa'), we.ashlar);
        };
        const LOOKS = {town: (i) => ({townsfolk: true, look: {sex: i % 3 ? 'm' : 'f', props: []}}), townf: () => ({townsfolk: true, look: {sex: 'f', props: []}}),
                       christian: (i) => ({townsfolk: true, look: {sex: i % 2 ? 'f' : 'm', props: i % 2 ? [] : ['codex']}})};
        const houseDoors = [], inPlanMon = (x, y) => Object.values(MON).some(([a, b, c, d]) => x >= a && x <= c && y >= b && y <= d);
        for (const hs of HOUSES) {
          const id = 'alexandria_house_' + hs.key;
          const r = interiorZone(id, hs.title, hs.sub, hs.plan, {parentZone: ZID, parentCity: 'alexandria', cityNodeId: 'alexandria', interiorKind: 'home', badgeType: '家の中', siteEntrance: true,   // the way out leads back to the door it was entered by
            arch3d: 'hall', archStyle: 'mouseion', wallH: 1.75, columnH: 1.6, archOverrides: hs.colors, hint: HOUSE_SCOPE, historyNote: HOUSE_SCOPE, siteScope: HOUSE_SCOPE,
            loreKind: '暮らしと道具', siteArtwork: null, deco: hs.deco,
            herd: hs.animals.map(([kind, x, y, h, more], i) => ({id: 'a' + i, kind, x0: x, z0: y, x1: x, z1: y, len: 0, cx: x, cz: y, h, ...(more || {})})),
            crowd: hs.people.map(([x, y, h, kind], i) => ({id: hs.key + i, key: 'pattig', name: '', ...LOOKS[kind](i), x0: x, z0: y, x1: x, z1: y, len: 0, cx: x, cz: y, v: .2, ph: 0, h, k: 1}))});
          for (const [x, y, type, label] of hs.things) prop(r, x, y, type, label);
          for (const [key, x, y, type, title, text, src, period] of hs.lores) lore(r, key, x, y, type, title, text, HS[src], period);
          for (const [key, name, at, opening, choices, look] of hs.talkers) talker(r, key, name, 'pattig', at, opening, choices, look);
          (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[id] = houseDeco;
          // the door: the street tile in front of the middle of a side of a block of houses near the place (the side toward
          // the south first); the block is drawn as one house with the marked door
          const px = P[hs.place][0] + hs.d[0], py = P[hs.place][1] + hs.d[1], taken = new Set([...z.districtDoors, ...z.npcs, ...z.furniture].map(o => o.x + ',' + o.y));
          let best = null;
          for (let y = Math.max(1, py - 12); y <= Math.min(H - 2, py + 12); y++) for (let x = Math.max(1, px - 12); x <= Math.min(W - 2, px + 12); x++) {
            if (rows[y][x] !== 'L' || inPlanMon(x, y) || houseDoors.some(q => Math.abs(q.x - x) + Math.abs(q.y - y) < 3)) continue;
            for (const [sx, sy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
              if (rows[y + sy][x + sx] !== '.') continue;
              const fx = up(x) + sx * (KO + 1), fy = up(y) + sy * (KO + 1);
              if (!z.grid[fy] || z.grid[fy][fx] !== '.' || taken.has(fx + ',' + fy)) continue;
              const dd = Math.hypot(x - px, y - py) + (sy === 1 ? 0 : .4);
              if (!best || dd < best.d) best = {d: dd, x, y, sx, sy, fx, fy};
            }
          }
          if (!best) throw Error('Alexandria: no door for the house ' + hs.key);
          houseDoors.push({x: best.x, y: best.y, sx: best.sx, sy: best.sy, color: hs.color, key: hs.key});
          z.districtDoors.push({x: best.fx, y: best.fy, target: id, title: hs.title, label: '家の中に入る', spawn: {x: 8, y: 9}});
        }
        // ---- the crowd (2026-12-11): people who walk to and fro in the streets or stand talking, drawn near the walker by
        // the engine (zone.crowd) and not persons of the game. Their numbers, places and dress are estimates: philosophers
        // in the long mantle near the Mouseion, the gymnasium and the Serapeum; Christians and the hearers of Mani look as
        // the other townspeople (some Christians carry a codex); the elect of Mani in white; soldiers of Nicopolis in the
        // military cloak, near the Canopic gate and on the Canopic street.
        // The list is made the first time the engine asks for it (about ten thousand people, of whom the engine draws the
        // nearest few dozen), so that the start of the game does not wait for it.
        const makeCrowd = () => {
          let seed = 20261211; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const skins = ['#c99a72', '#b07f5a', '#9a6a48', '#8e5e3e', '#d2a47c', '#a8754e'], hairs = ['#2a1c12', '#3a2c22', '#1c140e', '#4a4038', '#6a625a'];
          const base = {trim: null, trousers: null, boots: null, armor: null};
          const LOOK = {
            town: (props) => ({townsfolk: true, look: {sex: rnd() < .35 ? 'f' : 'm', props}}),
            christian: () => ({townsfolk: true, look: {sex: rnd() < .45 ? 'f' : 'm', props: rnd() < .4 ? ['codex'] : []}}),
            hearer: () => ({townsfolk: true, look: {sex: rnd() < .4 ? 'f' : 'm', props: rnd() < .5 ? ['basket'] : []}}),
            philosopher: () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: pick(['curly', 'short']), beard: 'full', tunic: pick(['#e6dfcf', '#ddd3bd']), len: 'ankle', belt: '#8a7a5a',
              mantle: {style: 'diag', color: pick(['#efe9da', '#e2d8c2', '#cfc3a8'])}, head: 'none', props: [pick(['scroll', 'scroll', 'staff'])]}}),
            cynic: () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: 'curly', beard: 'full', tunic: pick(['#6d5c46', '#5d5040']), len: 'knee', belt: '#3a2a1c',
              mantle: {style: 'diag', color: pick(['#5d4c3a', '#4e4436'])}, head: 'none', props: ['staff', 'satchel']}}),
            attendant: () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: 'short', beard: 'none', tunic: '#f0ebdf', len: 'ankle', belt: '#e2dccd', mantle: null, head: 'none', props: rnd() < .4 ? ['jar'] : []}}),
            mourner: () => { const f = rnd() < .55; return {look: {...base, sex: f ? 'f' : 'm', skin: pick(skins), hair: pick(hairs), hairStyle: f ? 'bun' : 'short', beard: f ? 'none' : pick(['full', 'short']), tunic: pick(['#4a423a', '#5a5048', '#3e3833']), len: 'ankle', belt: '#2e2620',
              mantle: {style: f ? 'palla' : 'diag', color: pick(['#3a3430', '#2e2a28', '#45403a'])}, head: f ? 'veil' : 'none', headCol: '#2e2a28', props: rnd() < .3 ? ['basket'] : []}}; },
            elect: () => { const f = rnd() < .3; return {look: {...base, sex: f ? 'f' : 'm', skin: pick(skins), hair: pick(hairs), hairStyle: f ? 'bun' : 'short', beard: f ? 'none' : 'full', tunic: '#f3efe6', len: 'ankle', belt: '#e8e2d4',
              mantle: {style: f ? 'palla' : 'diag', color: '#f6f3ec'}, head: f ? 'veil' : 'none', headCol: '#f6f3ec', props: ['codex']}}; },
            soldier: () => ({look: {...base, sex: 'm', skin: pick(skins), hair: pick(hairs), hairStyle: 'short', beard: pick(['short', 'none']), tunic: pick(['#c9b38c', '#d8cdb4', '#a8452f']), len: 'knee', belt: '#2e2218',
              mantle: {style: 'cape', color: pick(['#7a3b2a', '#6b5a44', '#8a4a32'])}, boots: '#3a2a1e', head: 'none', props: []}}),
          };
          const streets = []; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) if (rows[y][x] === '.' && z.grid[up(y)][up(x)] === '.') streets.push([x, y]);
          const near = (a, r) => streets.filter(([x, y]) => Math.max(Math.abs(x - a[0]), Math.abs(y - a[1])) <= r);
          const clear = (x0, z0, x1, z1) => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0)) + 1; for (let i = 0; i <= n; i++) { const X = Math.round(x0 + (x1 - x0) * i / n), Z = Math.round(z0 + (z1 - z0) * i / n); if (!z.grid[Z] || z.grid[Z][X] !== '.') return false; } return true; };
          const crowd = []; let nid = 0;
          const add = (who, x0, z0, x1, z1, h) => { const len = Math.hypot(x1 - x0, z1 - z0);
            crowd.push({id: 'c' + nid++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .2 + rnd() * .08, ph: rnd() * 2, h: h || 0, k: 6}); };
          const walker = (cells, make) => { for (let t = 0; t < 12; t++) {
            const [x, y] = pick(cells), dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => [1, 2].every(k => rows[y + dy * k] && rows[y + dy * k][x + dx * k] === '.'));
            if (!dirs.length) continue;
            const [dx, dy] = pick(dirs), L = 2 + Math.floor(rnd() * 3), lat = (rnd() - .5) * 3.2;
            let l = L; while (l > 1 && !(rows[y + dy * l] && rows[y + dy * l][x + dx * l] === '.')) l--;
            const x0 = up(x) + (dy ? lat : 0), z0 = up(y) + (dx ? lat : 0), x1 = up(x + dx * l) + (dy ? lat : 0), z1 = up(y + dy * l) + (dx ? lat : 0);
            if (!clear(x0, z0, x1, z1)) continue;
            add(make(), x0, z0, x1, z1); return; } };
          const group = (cells, n, make) => { for (let t = 0; t < 12; t++) {
            const [x, y] = pick(cells), cx = up(x) + (rnd() - .5) * 2, cz = up(y) + (rnd() - .5) * 2, r = .32 + rnd() * .1;
            if (!clear(cx - 1, cz, cx + 1, cz) || !clear(cx, cz - 1, cx, cz + 1)) continue;
            const a0 = rnd() * 6.28;
            for (let i = 0; i < n; i++) { const a = a0 + i * 6.28 / n + (rnd() - .5) * .4, X = cx + Math.sin(a) * r, Z = cz + Math.cos(a) * r; add(make(i), X, Z, X, Z, Math.atan2(cx - X, cz - Z)); }
            return; } };
          const all = streets, avenue = streets.filter(([x, y]) => onAvenueCell(x, y));
          const quarter = (k, r) => near(P[k], r), gate = near(G.canopic, 8), harbour = near(P.emporium, 7);
          // townspeople
          const centre = near(P.mesonpedion, 10);
          for (let i = 0; i < 4000; i++) walker(all, () => LOOK.town(rnd() < .5 ? [pick(['basket', 'jar', 'sack', 'basket'])] : []));
          for (let i = 0; i < 900; i++) walker(centre, () => LOOK.town(rnd() < .5 ? [pick(['basket', 'jar', 'sack'])] : []));
          for (let i = 0; i < 1200; i++) walker(avenue.length ? avenue : all, () => LOOK.town(rnd() < .4 ? [pick(['basket', 'jar'])] : []));
          for (let i = 0; i < 800; i++) walker(harbour, () => LOOK.town([pick(['sack', 'basket', 'jar'])]));
          for (let i = 0; i < 300; i++) group(avenue.length ? avenue : all, 2 + Math.floor(rnd() * 3), () => LOOK.town(rnd() < .5 ? [pick(['basket', 'jar'])] : []));
          for (let i = 0; i < 200; i++) group(centre, 2 + Math.floor(rnd() * 3), () => LOOK.town(rnd() < .5 ? [pick(['basket', 'jar'])] : []));
          for (let i = 0; i < 150; i++) group(harbour, 3, () => LOOK.town([pick(['sack', 'basket'])]));
          // philosophers
          for (const k of ['museum', 'gymnasium', 'serapeum', 'soma', 'dicasterion']) { for (let g = 0; g < 10; g++) group(quarter(k, 6), 3 + Math.floor(rnd() * 2), () => LOOK.philosopher()); for (let i = 0; i < 40; i++) walker(quarter(k, 7), () => LOOK.philosopher()); }
          for (let i = 0; i < 40; i++) walker(all, () => LOOK.cynic()); for (let i = 0; i < 20; i++) walker(centre, () => LOOK.cynic());
          // Christians
          for (const k of ['agorion', 'mesonpedion', 'lageion', 'gardens', 'serapeum']) { for (let g = 0; g < 12; g++) group(quarter(k, 7), 3 + Math.floor(rnd() * 2), () => LOOK.christian()); for (let i = 0; i < 60; i++) walker(quarter(k, 8), () => LOOK.christian()); }
          // the elect of Mani and their hearers
          for (const k of ['agorion', 'emporium', 'mesonpedion']) { for (let g = 0; g < 5; g++) group(quarter(k, 7), 3, (i) => i === 0 ? LOOK.elect() : LOOK.hearer()); for (let i = 0; i < 12; i++) walker(quarter(k, 8), () => LOOK.elect()); for (let i = 0; i < 12; i++) walker(quarter(k, 8), () => LOOK.hearer()); }
          // soldiers of Nicopolis
          for (let g = 0; g < 12; g++) group(gate, 3 + Math.floor(rnd() * 2), () => LOOK.soldier());
          for (let i = 0; i < 40; i++) walker(gate, () => LOOK.soldier());
          for (let i = 0; i < 120; i++) walker(avenue.length ? avenue.filter(([x]) => x > P.mesonpedion[0]) : gate, () => LOOK.soldier());
          for (let i = 0; i < 40; i++) walker(quarter('palaces', 7), () => LOOK.soldier()); for (let i = 0; i < 30; i++) walker(harbour, () => LOOK.soldier());
          // 2026-12-11 (7): pilgrims with offerings and attendants in white linen at the Serapeum (their dress is an estimate),
          // more members of the Museum walking and talking in its peripatos
          for (let g = 0; g < 14; g++) group(quarter('serapeum', 5), 3 + Math.floor(rnd() * 2), () => LOOK.town([pick(['basket', 'jar', 'basket'])]));
          for (let i = 0; i < 80; i++) walker(quarter('serapeum', 6), () => rnd() < .25 ? LOOK.attendant() : LOOK.town(rnd() < .6 ? [pick(['basket', 'jar'])] : []));
          for (let g = 0; g < 10; g++) group(quarter('museum', 4), 2 + Math.floor(rnd() * 3), () => LOOK.philosopher());
          // 2026-12-11 (6): mourners at the tombs of the Necropolis (dark clothes for mourning: an estimate)
          for (const n of NECRO) { const c = near([Math.round(n.x), Math.round(n.y)], 2); if (c.length && n.kind !== 'garden' && rnd() < .45) group(c, 2 + Math.floor(rnd() * 3), () => LOOK.mourner()); }
          for (let i = 0; i < 60; i++) walker(near(P.necropolis, 9), () => rnd() < .5 ? LOOK.mourner() : LOOK.town([]));
          // a seller behind each stall and now and then a buyer or two in front of it
          for (const s of STALLS) { const ax = s.dy ? 1 : 0, ay = s.dx ? 1 : 0, sx = s.fx + s.dx * .4, sz = s.fy + s.dy * .4;
            add(LOOK.town(rnd() < .3 ? ['basket'] : []), sx, sz, sx, sz, Math.atan2(-s.dx, -s.dy));
            const nb = rnd() < .55 ? 1 + Math.floor(rnd() * 2) : 0;
            for (let i = 0; i < nb; i++) { const u = (rnd() - .5) * .9, bx = s.fx - s.dx * 1.05 + ax * u, bz = s.fy - s.dy * 1.05 + ay * u;
              if (clear(bx, bz, bx, bz)) add(LOOK.town(rnd() < .6 ? [pick(['basket', 'jar', 'sack'])] : []), bx, bz, bx, bz, Math.atan2(s.dx, s.dy)); } }
          return crowd;
        };
        { let made = null; Object.defineProperty(z, 'crowd', {get: () => made || (made = makeCrowd()), enumerable: false, configurable: true}); }
        // ---- market stalls (2026-12-11 (6)): stalls under awnings at the edges of the streets near the Emporium, the agora
        // of Rhakotis, the crossing of the two great streets, the Kibotos and the Serapeum, a seller behind each and buyers
        // in front (in the crowd). A stall takes a tile of 8 m at the edge of a street, so that the walker goes round it.
        // Their places, goods and numbers are estimates.
        const STALLS = [];
        {
          const taken = new Set([...z.districtDoors, ...z.npcs, ...z.furniture, ...(z.specialDoors || [])].map(o => o.x + ',' + o.y));
          for (const d of z.districtDoors) for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) taken.add((d.x + a) + ',' + (d.y + b));
          const all = ['fish', 'bread', 'fruit', 'jars', 'cloth', 'glass', 'baskets', 'papyrus', 'herbs'];
          const where = [[P.emporium, 7, .5, ['fish', 'jars', 'cloth', 'glass', 'baskets', 'papyrus']], [P.agorion, 7, .45, ['bread', 'fruit', 'herbs', 'baskets', 'jars', 'cloth']],
                         [P.mesonpedion, 7, .4, all], [G.kibotos, 5, .45, ['fish', 'jars', 'fruit', 'baskets']], [P.serapeum, 5, .3, ['herbs', 'bread', 'fruit']]];
          let sd = 9091; const rr = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296;
          const setG = (x, y, ch) => { z.grid[y] = z.grid[y].slice(0, x) + ch + z.grid[y].slice(x + 1); };
          for (const [c, R, p, goods] of where) for (let y = Math.max(1, c[1] - R); y <= Math.min(H - 2, c[1] + R); y++) for (let x = Math.max(1, c[0] - R); x <= Math.min(W - 2, c[0] + R); x++) {
            if (rows[y][x] !== '.') continue;
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
              if (rows[y + dy][x + dx] !== 'L' || NECROC.has((x + dx) + ',' + (y + dy))) continue;
              const ax = dy ? 1 : 0, ay = dx ? 1 : 0;
              for (const o of [-1, 1]) {
                if (rr() > p) continue;
                const fx = up(x) + dx * KO + ax * o, fy = up(y) + dy * KO + ay * o;
                if (!z.grid[fy] || z.grid[fy][fx] !== '.' || taken.has(fx + ',' + fy)) continue;
                if (z.grid[fy - dy][fx - dx] !== '.' || z.grid[fy + ay][fx + ax] !== '.' || z.grid[fy - ay][fx - ax] !== '.') continue;   // the street stays open beside it
                setG(fx, fy, 'L'); taken.add(fx + ',' + fy);
                STALLS.push({fx, fy, dx, dy, kind: goods[Math.floor(rr() * goods.length)]});
              }
            }
          }
        }
        // ---- ships (2026-12-11 (6)): merchant ships moored along the quays of the Great Harbour and the Eunostos, boats on
        // the canal and the lake, ships coming in, going out and passing by (zone.fleet, drawn and moved by the engine).
        // Lucian (The Ship 5) describes the Isis, a grain ship from Egypt: 180 feet long, more than a quarter of that wide,
        // the mast with a huge yard held by a forestay, the high stern curving to a gilded beak, the figures of Isis on
        // either side of the prow, paintings and a scarlet topsail. A ship drawn after that description lies at the quay of
        // the Emporium (that she lies here is an estimate: Lucian's friends saw her at Piraeus, come from Pharos). The other
        // ships, their numbers, sizes, colours, places and ways, and the speed at which they go, are estimates.
        {
          const cl = (v, n) => Math.max(0, Math.min(n - 1, Math.round(v)));
          const wetT = (x, y) => rows[cl(y, H)][cl(x, W)] === '~';   // beyond the map: as the edge (the sea sheet goes on)
          const wetP = (x, y, m) => [[0, 0], [m, 0], [-m, 0], [0, m], [0, -m], [m * .7, m * .7], [-m * .7, m * .7], [m * .7, -m * .7], [-m * .7, -m * .7]].every(([a, b]) => wetT(x + a, y + b));
          let seed = 51507; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const fleet = [], N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], hullC = ['#3f5f7a', '#a5523a', '#b38a3e', '#6b7a45', '#d8cdb4', '#5a4636', '#7a3b2a'];
          const ship = (o) => fleet.push({id: 's' + fleet.length, len: .6, kind: 'merchant', sail: 'furled', col: pick(hullC), ...o});
          // the Isis at the quay of the Emporium
          ship({x: 80.6, z: 55.16, h: 0, len: 1.36, kind: 'grain', sail: 'furled', col: '#2f4a66', isis: true, top: '#b3261e'});
          const berth = new Set(); for (let x = 78; x <= 84; x++) berth.add(x + ',55');
          // moored ships: a water tile with land on one side, water on the other and along a straight shore
          const harbours = [[62, 13, 118, 56, .6], [1, 32, 58, 58, .45], [100, 108, 174, 116, .25]];
          for (const [x0, y0, x1, y1, p] of harbours) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
            if (!wetT(x, y) || berth.has(x + ',' + y) || x < 0 || y < 0 || x >= W || y >= H) continue;
            for (const [dx, dy] of N4) {
              const land = rows[y + dy] && rows[y + dy][x + dx]; if (!land || land === '~') continue;
              const ax = dy ? 1 : 0, ay = dx ? 1 : 0;
              if (!wetT(x - dx, y - dy) || !wetT(x - dx + ax, y - dy + ay) || !wetT(x - dx - ax, y - dy - ay)) continue;
              const l1 = rows[y + dy + ay] && rows[y + dy + ay][x + dx + ax], l2 = rows[y + dy - ay] && rows[y + dy - ay][x + dx - ax];
              if ((!l1 || l1 === '~') && (!l2 || l2 === '~')) continue;
              if (fleet.some(s => Math.abs(s.x - x) + Math.abs(s.z - y) < 1.6)) continue;
              if (rnd() > p) continue;
              const big = rnd() < .55, len = big ? .5 + rnd() * .35 : .18 + rnd() * .14, off = .5 - (big ? .2 : .13);
              const h = Math.atan2(-ay, ax) + (rnd() < .5 ? Math.PI : 0);
              ship({x: x + dx * off, z: y + dy * off, h, len, kind: big ? 'merchant' : 'boat', sail: big ? 'furled' : 'none'});
            }
          }
          // ships at anchor out in the harbours
          for (let i = 0, n = 0; i < 400 && n < 14; i++) {
            const [x0, y0, x1, y1] = pick(harbours.slice(0, 2)), x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0);
            if (!wetP(x, y, 1.2) || fleet.some(s => Math.hypot(s.x - x, s.z - y) < 2.5)) continue;
            ship({x, z: y, h: rnd() * 6.28, len: .5 + rnd() * .4, sail: 'furled'}); n++;
          }
          // ships under way: a closed way (loop) or a way gone to and fro; the corners are rounded
          const round = (pts, loop) => { let p = pts.map(q => q.slice());
            for (let k = 0; k < 3; k++) { const out = loop ? [] : [p[0]], n = p.length;
              for (let i = 0; i < (loop ? n : n - 1); i++) { const a = p[i], b = p[(i + 1) % n]; out.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); }
              if (!loop) out.push(p[n - 1]); p = out; }
            return p; };
          const way = (pts, loop, m, ships) => { const path = round(pts, loop);
            const bad = path.filter(([x, y]) => !wetP(x, y, m)); if (bad.length) { console.warn('[fleet] a way crosses land', pts[0]); return; }
            for (const o of ships) ship({path, loop, sail: 'set', ...o}); };
          way([[104, -30], [104, -4], [100, 12], [91, 22], [85, 34], [82, 45], [80, 52], [84, 51], [86, 43], [87, 32], [95, 24], [107, 14], [111, -4], [111, -30]], true, .7,
            [{len: .8, v: .09, ph: .05}, {len: .65, v: .09, ph: .38}, {len: .7, v: .09, ph: .71, col: '#7a3b2a'}]);
          way([[66, 30], [76, 22], [92, 18], [100, 26], [86, 34], [84, 44], [74, 48], [66, 42]], true, .6,
            [{len: .22, v: .07, ph: 0, kind: 'boat', sail: 'none'}, {len: .26, v: .07, ph: .5, kind: 'boat'}, {len: .2, v: .07, ph: .25, kind: 'boat', sail: 'none'}]);
          way([[96, 28], [106, 22], [114, 30], [112, 36], [104, 34], [97, 34]], true, .6,
            [{len: .24, v: .06, ph: .2, kind: 'boat'}, {len: .2, v: .06, ph: .7, kind: 'boat', sail: 'none'}]);
          way([[-40, 40], [-4, 40], [18, 44], [36, 50], [30, 55], [12, 52], [-8, 48], [-40, 48]], true, .7,
            [{len: .7, v: .09, ph: .1}, {len: .5, v: .09, ph: .6}, {len: .24, v: .07, ph: .35, kind: 'boat'}]);
          way([[-60, -8], [240, -8], [240, -18], [-60, -18]], true, 1, [{len: .75, v: .1, ph: .02}, {len: .6, v: .1, ph: .27}, {len: .85, v: .1, ph: .52, col: '#7a3b2a'}, {len: .55, v: .1, ph: .77}]);
          // boats on the canal and on the lake (to and fro)
          { let a = 0, b = -1, s0 = -1; for (let x = 55; x <= 100; x++) if (wetT(x, 107)) { if (s0 < 0) s0 = x; if (x - s0 > b - a) { a = s0; b = x; } } else s0 = -1;
            if (b - a > 4) way([[a + .3, 107], [b - .3, 107]], false, .2, [{len: .2, v: .05, ph: .1, kind: 'river'}, {len: .18, v: .05, ph: 1.1, kind: 'river', sail: 'none'}]); }
          way([[110, 119], [176, 119]], false, .6, [{len: .24, v: .06, ph: .3, kind: 'river'}, {len: .22, v: .06, ph: 1.4, kind: 'river'}]);
          way([[118, 123], [190, 122]], false, .6, [{len: .2, v: .05, ph: .8, kind: 'river', sail: 'none'}]);
          z.fleet = fleet; z.fleetWater = -.05;
        }
        // ---- animals (2026-12-11 (4)): donkeys in the streets, camels at the Canopic gate, at the landings and on the
        // Canopic street, dogs, cats and hens by the houses, goats and sheep near the gates and the gardens. The engine
        // draws the nearest few dozen (zone.herd); their numbers, kinds and places are estimates.
        const makeHerd = () => {
          let seed = 7121; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const streets = []; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) if (rows[y][x] === '.' && z.grid[up(y)][up(x)] === '.') streets.push([x, y]);
          const near = (a, r) => streets.filter(([x, y]) => Math.max(Math.abs(x - a[0]), Math.abs(y - a[1])) <= r);
          const N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], byHouse = streets.filter(([x, y]) => N4.some(([dx, dy]) => rows[y + dy][x + dx] === 'L'));
          const clear = (x0, z0, x1, z1) => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0)) + 1; for (let i = 0; i <= n; i++) { const X = Math.round(x0 + (x1 - x0) * i / n), Z = Math.round(z0 + (z1 - z0) * i / n); if (!z.grid[Z] || z.grid[Z][X] !== '.') return false; } return true; };
          const herd = []; let nid = 0;
          const add = (kind, x0, z0, x1, z1, h, more) => { const len = Math.hypot(x1 - x0, z1 - z0);
            herd.push({id: 'h' + nid++, kind, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .22 + rnd() * .08, ph: rnd() * 2, h: h || 0, ...(more || {})}); };
          const walker = (cells, kind, more) => { for (let t = 0; t < 12; t++) {
            const [x, y] = pick(cells), dirs = N4.filter(([dx, dy]) => [1, 2].every(k => rows[y + dy * k] && rows[y + dy * k][x + dx * k] === '.'));
            if (!dirs.length) continue;
            const [dx, dy] = pick(dirs), L = 2 + Math.floor(rnd() * 3), lat = (rnd() - .5) * 3.2;
            let l = L; while (l > 1 && !(rows[y + dy * l] && rows[y + dy * l][x + dx * l] === '.')) l--;
            const x0 = up(x) + (dy ? lat : 0), z0 = up(y) + (dx ? lat : 0), x1 = up(x + dx * l) + (dy ? lat : 0), z1 = up(y + dy * l) + (dx ? lat : 0);
            if (!clear(x0, z0, x1, z1)) continue;
            add(kind, x0, z0, x1, z1, 0, typeof more === 'function' ? more() : more); return; } };
          // n animals of a kind on the edge of a street, by the wall of a house (or anywhere in the given cells)
          const byWall = (cells, kind, n, more) => { for (let t = 0; t < 12; t++) {
            const [x, y] = pick(cells), sides = N4.filter(([dx, dy]) => rows[y + dy][x + dx] === 'L'), [dx, dy] = sides.length ? pick(sides) : [0, 0];
            const lat = (rnd() - .5) * 3.4, bx = up(x) + dx * 2.05 + (dy || !sides.length ? lat : 0), bz = up(y) + dy * 2.05 + (dx || !sides.length ? (rnd() - .5) * 3.4 : 0);
            if (!clear(bx, bz, bx, bz)) continue;
            for (let i = 0; i < n; i++) { const X = bx + (rnd() - .5) * (dy || !sides.length ? 1.1 : .35), Z = bz + (rnd() - .5) * (dx || !sides.length ? 1.1 : .35);
              if (clear(X, Z, X, Z)) add(kind, X, Z, X, Z, rnd() * 6.28, typeof more === 'function' ? more(i) : more); }
            return; } };
          const gate = near(G.canopic, 8), west = near(G.necropolis, 7), harbour = near(P.emporium, 7), centre = near(P.mesonpedion, 10), avenue = streets.filter(([x, y]) => onAvenueCell(x, y));
          const landings = [...near(G.kibotos, 5), ...near([154, 101], 5)], gardens = [...near(P.gardens, 6), ...near(P.necropolis, 8)];
          // donkeys
          for (let i = 0; i < 600; i++) walker(streets, 'donkey'); for (let i = 0; i < 150; i++) walker(centre, 'donkey'); for (let i = 0; i < 150; i++) walker(harbour, 'donkey');
          for (let i = 0; i < 100; i++) walker(avenue, 'donkey'); for (let i = 0; i < 250; i++) byWall(byHouse, 'donkey', 1);
          // camels
          for (let i = 0; i < 30; i++) walker(gate, 'camel', () => ({load: rnd() < .6})); for (let i = 0; i < 12; i++) byWall(gate, 'camel', 2 + Math.floor(rnd() * 3), () => ({rest: rnd() < .6}));
          for (let i = 0; i < 12; i++) walker(landings, 'camel', () => ({load: rnd() < .7})); for (let i = 0; i < 6; i++) byWall(landings, 'camel', 2, () => ({rest: rnd() < .5}));
          for (let i = 0; i < 30; i++) walker(avenue.filter(([x]) => x > P.mesonpedion[0]), 'camel', () => ({load: rnd() < .6}));
          // dogs, cats and hens by the houses
          for (let i = 0; i < 350; i++) byWall(byHouse, 'dog', 1, {lying: true}); for (let i = 0; i < 250; i++) walker(streets, 'dog', () => ({v: .36 + rnd() * .1}));
          for (let i = 0; i < 450; i++) byWall(byHouse, 'cat', 1);
          for (let i = 0; i < 300; i++) byWall(byHouse, 'hen', 3 + Math.floor(rnd() * 3), (j) => ({cock: j === 0}));
          // goats and sheep near the gates and the gardens
          for (let i = 0; i < 60; i++) byWall(gardens, 'goat', 2 + Math.floor(rnd() * 3)); for (let i = 0; i < 20; i++) byWall([...gate, ...west], 'goat', 2 + Math.floor(rnd() * 2));
          for (let i = 0; i < 25; i++) byWall([...gate, ...west], 'sheep', 4 + Math.floor(rnd() * 4));
          return herd;
        };
        { let made = null; Object.defineProperty(z, 'herd', {get: () => made || (made = makeHerd()), enumerable: false, configurable: true}); }
        Object.assign(z, {herdScale: .45 / 1.85, herdR: 24, herdMax: 24, herdKindMax: {donkey: 7, camel: 6, dog: 4, cat: 4, hen: 8, goat: 6, sheep: 8}});   // at the size of the people of this map
        // the hook: blocks of houses, the walls, and the great buildings at their places
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[ZID] = (e, zz, h) => {
          const St = h.St, xi = h.xi, M = h.we.ashlar, PL = h.we.plaster, FO = h.we.foliage;
          const lime = St('#e7ddc8'), lime2 = St('#ddd0b3'), lime3 = St('#d2c3a0'), warm = St('#e3cfae'), roofC = St('#cdb894');
          const stone = St('#d8c59e'), marble = St('#eee8dc'), granite = St('#a5726a'), dark = St('#9f8a6a'), shade = St('#7d6c52');
          const wallS = St('#d3c3a1'), tile = St('#b98b62'), bronze = St('#9a7a44'), green = St('#5f7a3e'), hull = St('#6e4f35'), sail = St('#ece2cc');
          const hash = (x, y) => { let k = (x * 374761393 + y * 668265263) >>> 0; k = (k ^ (k >>> 13)) * 1274126177 >>> 0; return (k % 1000) / 1000; };
          const inMon = (x, y) => Object.values(MON).some(([a, b, c, d]) => x >= a - .5 && x <= c + .5 && y >= b - .5 && y <= d + .5);
          const col = (x, z, y0, ht, r = .022, c = marble) => { e.prism(xi(x, z, r, 8), y0, y0 + ht, c, M); e.box(x, y0 + ht - .015, z, r * 2.6, .03, r * 2.6, c, M); };
          // a gabled roof over (x, z) w × d, ridge along x (alongX) or z, eaves at y0
          const gable = (x, z, w, d, y0, rise, c, alongX) => {
            const a = alongX ? [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z], [x - w / 2, z]] : [[x - w / 2, z - d / 2], [x - w / 2, z + d / 2], [x, z + d / 2], [x, z - d / 2]];
            const b = alongX ? [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x + w / 2, z], [x - w / 2, z]] : [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x, z + d / 2], [x, z - d / 2]];
            for (const q of [a, b]) e.quad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0 + rise, q[2][1]], [q[3][0], y0 + rise, q[3][1]], c, M, [x, y0 - 2, z]);
            const ends = alongX ? [[[x - w / 2, z - d / 2], [x - w / 2, z + d / 2], [x - w / 2, z]], [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x + w / 2, z]]]
                                : [[[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x, z - d / 2]], [[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x, z + d / 2]]];
            for (const [p, q, r] of ends) e.tri([p[0], y0, p[1]], [q[0], y0, q[1]], [r[0], y0 + rise, r[1]], marble, M, [x, y0, z]);
          };
          // a temple: podium, cella, a row of columns all round, entablature and pediments (front toward the given side)
          const temple = (x, z, w, d, ht, alongX, y = 0) => {
            e.box(x, y, z, w + .14, .07, d + .14, stone, M);
            e.box(x, y + .07, z, w * (alongX ? .7 : .62), ht, d * (alongX ? .62 : .7), lime, M);
            const nx = Math.max(4, Math.round(w / .16)), nz = Math.max(4, Math.round(d / .16));
            for (let i = 0; i < nx; i++) { const px = x - w / 2 + .05 + i * (w - .1) / (nx - 1); col(px, z - d / 2 + .05, y + .07, ht); col(px, z + d / 2 - .05, y + .07, ht); }
            for (let j = 1; j < nz - 1; j++) { const pz = z - d / 2 + .05 + j * (d - .1) / (nz - 1); col(x - w / 2 + .05, pz, y + .07, ht); col(x + w / 2 - .05, pz, y + .07, ht); }
            e.box(x, y + .07 + ht, z, w, .045, d, marble, M);
            gable(x, z, w, d, y + .115 + ht, (alongX ? d : w) * .16, tile, alongX);
          };
          // a court with porticoes on its sides (inner columns, a roof strip and a back wall); sides: which of n s w e
          const stoa = (x0, z0, x1, z1, ht, sides = 'nswe', step = .11, y = 0) => {
            const depth = .16, run = (ax, az, bx, bz, ox, oz) => {
              const len = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.round(len / step));
              for (let i = 0; i <= n; i++) col(ax + (bx - ax) * i / n, az + (bz - az) * i / n, y, ht, .016);
              const cx = (ax + bx) / 2 + ox * depth / 2, cz = (az + bz) / 2 + oz * depth / 2;
              const w = Math.abs(bx - ax) + (ox ? depth : 0) + .04, d = Math.abs(bz - az) + (oz ? depth : 0) + .04;
              e.box(cx, y + ht, cz, w, .04, d, roofC, PL);
              e.box((ax + bx) / 2 + ox * (depth + .02), y, (az + bz) / 2 + oz * (depth + .02), Math.abs(bx - ax) + (ox ? .04 : 0) + .04, ht + .04, Math.abs(bz - az) + (oz ? .04 : 0) + .04, lime2, M);
            };
            if (sides.includes('n')) run(x0, z0, x1, z0, 0, -1);
            if (sides.includes('s')) run(x0, z1, x1, z1, 0, 1);
            if (sides.includes('w')) run(x0, z0, x0, z1, -1, 0);
            if (sides.includes('e')) run(x1, z0, x1, z1, 1, 0);
          };
          const tree = (x, z, s = 1) => { e.prism(xi(x, z, .025 * s, 5), 0, .12 * s, shade, M); e.prism(xi(x, z, .13 * s, 7), .1 * s, .26 * s, green, FO); };
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .018 * s, 5), 0, .3 * s, shade, M); for (let k = 0; k < 6; k++) { const a = k * 1.047; e.quad([x, .3 * s, z], [x + Math.cos(a) * .16 * s, .25 * s, z + Math.sin(a) * .16 * s], [x + Math.cos(a + .25) * .16 * s, .25 * s, z + Math.sin(a + .25) * .16 * s], [x, .3 * s, z], green, FO, [x, -1, z]); } };

          // ---- the land beyond the edges of the map (the sea and the lake are the sea sheet): bare ground with fields and palms
          const ground = St('#cbb68f'), field = [St('#8d9a5a'), St('#a39a62'), St('#7f8f52')], EXT = 700;
          const edgeRuns = (cells) => { const out = []; let a = -1; cells.forEach((c, i) => { if (c && a < 0) a = i; if ((!c || i === cells.length - 1) && a >= 0) { out.push([a, c ? i : i - 1]); a = -1; } }); return out; };
          const landAt = (x, y) => rows[y][x] !== '~';
          for (const [a, b] of edgeRuns(rows.map((r, y) => landAt(0, y)))) { const ext = b - a >= 6 ? EXT : 4; e.box(-.5 - ext / 2, -.05, (a + b) / 2, ext, .062, b - a + 1, ground, h.we.earth); }
          for (const [a, b] of edgeRuns(rows.map((r, y) => landAt(W - 1, y)))) { const ext = b - a >= 6 ? EXT : 4; e.box(W - .5 + ext / 2, -.05, (a + b) / 2, ext, .062, b - a + 1, ground, h.we.earth); }
          for (const [a, b] of edgeRuns(rows[H - 1].split('').map((c, x) => c !== '~'))) e.box((a + b) / 2, -.05, H - .5 + EXT / 2, b - a + 1, .062, EXT, ground, h.we.earth);
          e.box(-.5 - EXT / 2, -.05, H - .5 + EXT / 2, EXT, .062, EXT, ground, h.we.earth);   // south-west: the land beyond the Necropolis (the lake lies to the south-east)
          // fields and palm groves just outside the walls to the east and the west (their extent is an estimate)
          for (let k = 0; k < 60; k++) { const side = k % 2 ? 1 : -1, r = hash(k, 91), r2 = hash(91, k);
            const fx = side > 0 ? W + 2 + r * 26 : -3 - r * 22, fz = 70 + r2 * 60;
            if (side > 0 ? fz < 40 : fz < 86) continue;
            e.box(fx, .012, fz, 2.2 + r2 * 2, .01, 1.2 + r * 1.4, field[k % 3], h.we.earth);
            if (r > .5) for (let j = 0; j < 4; j++) palm(fx - 1 + j * .7, fz + .9, .9 + hash(j, k) * .4); }
          // ---- houses: built without timber, on vaults, with flat roofs of rubble or paving (Bellum Alexandrinum 1.3).
          // A block of 40 m is drawn as one house round a court, as four or three narrower houses, as a tall house with
          // shops below, as a workshop yard or as a garden (2026-12-11 (4): more and smaller houses, terraces on the
          // roofs). The plans, the storeys (one storey about 4 m), what stands on the roofs and the colours are estimates.
          const fac = [lime, lime2, lime3, warm, St('#e9d9bd'), St('#d9c7a6')], doorC = St('#4b3726'), winC = St('#3a3028'), sillC = St('#efe6d2');
          const roofs = [St('#cdbf9f'), St('#c2b190'), St('#d5c8ab'), St('#b9a684')], reed = St('#b59a62'), court = St('#bfae8c');
          const awn = [St('#a5523a'), St('#3f5f7a'), St('#b38a3e'), St('#6b7a45'), St('#d8cdb4')];
          const street = (x, y) => rows[y] && rows[y][x] === '.';
          const onAvenue = new Set(DATA.avenue.map(([x, y]) => x + ',' + y));
          const doorAt = new Map(houseDoors.map(d => [d.x + ',' + d.y, d]));
          // a face toward a street: (cx, cz) its middle, (nx, nz) its way out, half its half width, ht its height; a door at
          // its foot (or the marked door of a house that can be entered), windows on the upper storeys, and on the
          // Canopic street the openings and awnings of shops
          const face = (cx, cz, nx, nz, half, ht, k, shop, inside, enter) => {
            const P0 = (u, y, o) => nz ? [cx + u, y, cz + nz * o] : [cx + nx * o, y, cz + u];
            const q = (u0, u1, y0, y1, c, o = .004) => e.quad(P0(u0, y0, o), P0(u1, y0, o), P0(u1, y1, o), P0(u0, y1, o), c, PL, inside);
            if (enter) {   // a door to enter: a frame of light stone and a painted board above it
              q(-.03, .03, 0, .098, doorC); q(-.038, -.029, 0, .106, sillC, .006); q(.029, .038, 0, .106, sillC, .006); q(-.04, .04, .098, .108, sillC, .007);
              q(-.034, .034, .112, .128, St(enter), .008);
            } else if (!shop) { const du = (hash(k, 7) - .5) * half; q(du - .022, du + .022, 0, .085, doorC); }
            const win = half > .3 ? [-.62, -.22, .22, .62] : [-.42, .42];
            for (const [lv, need] of [[.14, .19], [.235, .29], [.335, .39], [.435, .49]]) if (ht > need) for (const u of win) {
              if (enter && lv < .15 && Math.abs(u * half) < .07) continue;
              q(u * half - .012, u * half + .012, lv, lv + .03, winC); q(u * half - .016, u * half + .016, lv - .005, lv, sillC, .006);
            }
            if (shop) for (const u of half > .3 ? [-.5, .5] : [0]) { const c = awn[Math.floor(hash(k, u * 10 + 3) * 5)], u0 = u * half - .13, u1 = u * half + .13;
              q(u0 + .02, u1 - .02, 0, .085, doorC);
              e.quad(P0(u0, .1, .01), P0(u1, .1, .01), P0(u1, .072, .11), P0(u0, .072, .11), c, PL, [cx, -1, cz]); }
          };
          // the terrace on a roof and what stands on it: a room, the head of the stair, a shade of reeds, a light-well
          const roofTop = (x, z, w, d, ht, k) => {
            const r = hash(k, 11), r2 = hash(k, 13), y = ht + .001;
            e.quad([x - w / 2 + .012, y, z - d / 2 + .012], [x + w / 2 - .012, y, z - d / 2 + .012], [x + w / 2 - .012, y, z + d / 2 - .012], [x - w / 2 + .012, y, z + d / 2 - .012], roofs[k & 3], PL, [x, -1, z]);
            if (r < .2) e.box(x + (r2 - .5) * w * .45, ht, z + (r - .1) * d * 2, w * .32, .052, d * .3, fac[(k + 1) % 6], M);
            else if (r < .38) e.box(x - w / 2 + .05, ht, z - d / 2 + .05, .075, .045, .075, fac[(k + 2) % 6], M);
            else if (r < .52) { const yy = ht + .045, a = x - w * .22, b = z - d * .2, c = x + w * .22, f = z + d * .2;
              e.quad([a, yy, b], [c, yy, b], [c, yy, f], [a, yy, f], reed, PL, [x, -1, z]);
              for (const [px, pz] of [[a, b], [c, b], [a, f], [c, f]]) e.box(px, ht, pz, .008, .045, .008, shade, M); }
            else if (r < .64) e.quad([x - .05, y + .001, z - .05], [x + .05, y + .001, z - .05], [x + .05, y + .001, z + .05], [x - .05, y + .001, z + .05], shade, PL, [x, -1, z]);
          };
          const lot = (x, z, w, d, ht, k) => { e.box(x, 0, z, w, ht, d, fac[k % 6], M); roofTop(x, z, w, d, ht, k); };
          const SIDES = [[0, -1], [0, 1], [-1, 0], [1, 0]];
          for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
            if (rows[y][x] !== 'L' || inMon(x, y) || NECROC.has(x + ',' + y)) continue;
            const r = hash(x, y), r2 = hash(y, x), r3 = hash(x + 7, y * 3), k = x * 131 + y, dr = doorAt.get(x + ',' + y);
            const st = (n) => .1 * n + .01, av = (dx, dy) => onAvenue.has((x + dx) + ',' + (y + dy));
            const enterOn = (dx, dy) => dr && dr.sx === dx && dr.sy === dy ? dr.color : null;
            const kind = dr ? (r < .5 ? 'court' : 'tall') : r < .26 ? 'four' : r < .46 ? 'court' : r < .64 ? 'row' : r < .84 ? 'tall' : r < .955 ? 'yard' : 'garden';
            if (kind === 'garden') { tree(x - .15, y - .1, .9 + r2 * .4); tree(x + .2, y + .15, .7 + r3 * .4); continue; }
            if (kind === 'four') {   // four houses of 20 m, each of one to three storeys
              for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
                const kk = k * 4 + a + 2 * b + 3, hh = st(1 + (hash(kk, 5) > .45) + (hash(kk, 9) > .8)), lx = x + a * .225, lz = y + b * .225;
                lot(lx, lz, .44, .44, hh, kk);
                for (const [dx, dy] of SIDES) if ((dx && dx === a) || (dy && dy === b)) if (street(x + dx, y + dy))
                  face(dx ? x + dx * .45 : lx, dy ? y + dy * .45 : lz, dx, dy, .21, hh, kk, av(dx, dy), [lx, hh / 2, lz], null);
              }
            } else if (kind === 'court') {   // a house round a court: four wings, the street side higher
              const o = .45, t = .16, hN = st(1 + (r2 > .45) + (r2 > .85)), hS = st(1 + (r3 > .6)), hW = st(1), hE = st(1 + (r2 > .7)), c = fac[Math.floor(r3 * 6) % 6], c2 = fac[Math.floor(r2 * 6) % 6];
              e.box(x, 0, y - o + t / 2, 2 * o, hN, t, c, M); e.box(x, 0, y + o - t / 2, 2 * o, hS, t, c2, M);
              e.box(x - o + t / 2, 0, y, t, hW, 2 * o - 2 * t, c, M); e.box(x + o - t / 2, 0, y, t, hE, 2 * o - 2 * t, c2, M);
              for (const [cx, cz, w, d, hh, i] of [[x, y - o + t / 2, 2 * o, t, hN, 0], [x, y + o - t / 2, 2 * o, t, hS, 1]]) e.quad([cx - w / 2 + .01, hh + .001, cz - d / 2 + .01], [cx + w / 2 - .01, hh + .001, cz - d / 2 + .01], [cx + w / 2 - .01, hh + .001, cz + d / 2 - .01], [cx - w / 2 + .01, hh + .001, cz + d / 2 - .01], roofs[(k + i) & 3], PL, [cx, -1, cz]);
              e.box(x, .002, y, 2 * o - 2 * t, .004, 2 * o - 2 * t, court, PL);                                           // the paved court
              if (r3 > .55) e.box(x - o + .12, hN, y - o + .1, .16, .06, .14, c2, M);                                         // a room on the roof
              if (r2 > .72) for (const [a, b] of [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]]) col(x + a, y + b, 0, .09, .01);   // a peristyle
              else if (r2 < .3) tree(x, y, .55);                                                                             // a tree in the court
              else e.prism(xi(x + .08, y + .06, .02, 6), 0, .025, stone, M);                                                 // the well-head of the cistern
              const hs = [hN, hS, hW, hE];
              SIDES.forEach(([dx, dy], i) => { if (street(x + dx, y + dy)) face(x + dx * o, y + dy * o, dx, dy, o, hs[i], k + i, av(dx, dy), [x, .05, y], enterOn(dx, dy)); });
            } else if (kind === 'row') {   // three narrow houses along the street, a yard and a low building behind
              let side = SIDES.find(([dx, dy]) => av(dx, dy)) || SIDES.find(([dx, dy]) => street(x + dx, y + dy)) || [0, 1];
              const [dx, dy] = side, ax = dy ? 1 : 0, az = dx ? 1 : 0;   // (ax, az): along the street
              for (let i = -1; i <= 1; i++) {
                const kk = k * 3 + i + 1, hh = st(2 + (hash(kk, 5) > .4) + (hash(kk, 9) > .85)), cx = x + dx * .2 + ax * i * .3, cz = y + dy * .2 + az * i * .3;
                e.box(cx, 0, cz, ax ? .29 : .5, hh, az ? .29 : .5, fac[kk % 6], M); roofTop(cx, cz, ax ? .29 : .5, az ? .29 : .5, hh, kk);
                face(x + dx * .45 + ax * i * .3, y + dy * .45 + az * i * .3, dx, dy, .14, hh, kk, av(dx, dy), [cx, hh / 2, cz], null);
              }
              const bx = x - dx * .36, bz = y - dy * .36;
              lot(bx, bz, ax ? .9 : .18, az ? .9 : .18, st(1), k + 5);                                                        // the low building behind
              e.box(x - dx * .1, .002, y - dy * .1, ax ? .86 : .34, .004, az ? .86 : .34, court, PL);                        // the yard
              for (const s of [-1, 1]) e.box(x + ax * s * .44 - dx * .1, 0, y + az * s * .44 - dy * .1, ax ? .02 : .36, .06, az ? .02 : .36, fac[(k + 3) % 6], M);
              if (street(x - dx, y - dy)) face(x - dx * .45, y - dy * .45, -dx, -dy, .45, st(1), k + 7, av(-dx, -dy), [bx, .05, bz], null);
            } else if (kind === 'tall') {   // a tall house of three to five storeys, with shops on the Canopic street
              const hT = st(3 + (r2 > .6) + (r2 > .92)), c = fac[Math.floor(r3 * 6) % 6];
              e.box(x, 0, y, .88, hT, .88, c, M); roofTop(x, y, .88, .88, hT, k);
              SIDES.forEach(([dx, dy], i) => { if (street(x + dx, y + dy)) face(x + dx * .44, y + dy * .44, dx, dy, .44, hT, k + i, av(dx, dy) && !enterOn(dx, dy), [x, .05, y], enterOn(dx, dy)); });
            } else {   // a workshop: low sheds on two sides of a yard, a kiln and jars
              const c = fac[Math.floor(r3 * 6) % 6], a = r2 < .5 ? -1 : 1;
              e.box(x, 0, y - .3, .88, st(1), .28, c, M); e.box(x + a * .3, 0, y + .14, .28, st(1), .6, c, M);
              e.quad([x - .43, st(1) + .001, y - .43], [x + .43, st(1) + .001, y - .43], [x + .43, st(1) + .001, y - .17], [x - .43, st(1) + .001, y - .17], roofs[k & 3], PL, [x, -1, y]);
              e.box(x - a * .14, .002, y + .14, .56, .004, .58, court, PL);
              e.box(x - a * .44, 0, y + .14, .02, .05, .6, c, M); e.box(x - a * .14, 0, y + .44, .58, .05, .02, c, M);
              e.prism(xi(x - a * .2, y + .2, .055, 7), 0, .07, St('#a0705a'), M, St('#3a2a22'));                               // a kiln
              for (let j = 0; j < 3; j++) e.prism(xi(x - a * (.02 + j * .05), y + .02, .014, 5), 0, .03, tile, M);           // jars
              SIDES.forEach(([dx, dy], i) => { if (street(x + dx, y + dy)) face(x + dx * .45, y + dy * .45, dx, dy, .45, st(1), k + i, false, [x, .05, y], null); });
            }
          }
          // ---- the Necropolis (2026-12-11 (6); see NECRO above): each block has a low wall with an opening. Underground tombs
          // are seen by their open courts cut in the rock and the stairs that go down to them, with an altar and a small
          // shelter above; built tombs with gables, steps or a pyramid; graves with stelae, some painted; gardens with palms;
          // embalming houses with sheds, tables, jars and linen hung to dry. All forms, sizes and colours are estimates.
          {
            const rock = St('#c9b48e'), pit = St('#2f261e'), pitF = St('#4a3c2e'), stuc = St('#e8dfca'), stuc2 = St('#d6c9ad'), stele = St('#e9e1cc'), earth = St('#b9a27a');
            const paints = [St('#9a4a32'), St('#3f5f7a'), St('#b38a3e'), St('#5f7a3e')], encW = St('#cbb894'), linenC = St('#efe8d6'), wood = St('#6a4a2e'), bed = St('#6f8a45');
            const encl = (x, z, half, ht, gap) => { [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([dx, dz], i) => {
              for (const [a, b] of i === gap ? [[-half, -.09], [.09, half]] : [[-half, half]]) { const m = (a + b) / 2, l = b - a;
                if (dx) e.box(x + dx * half, 0, z + m, .025, ht, l, encW, M); else e.box(x + m, 0, z + dz * half, l, ht, .025, encW, M); } }); };
            const flat = (x0, z0, x1, z1, y, c) => e.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], c, PL, [(x0 + x1) / 2, -1, (z0 + z1) / 2]);
            const court = (cx, cz, w, d, k) => {   // the court of an underground tomb, the stair coming down to it from the north
              for (const [ox, oz, ww, dd] of [[0, d / 2 + .025, w + .1, .05], [-w / 2 - .025, 0, .05, d], [w / 2 + .025, 0, .05, d], [-w / 4 - .045, -d / 2 - .025, w / 2 - .04, .05], [w / 4 + .045, -d / 2 - .025, w / 2 - .04, .05]])
                e.box(cx + ox, 0, cz + oz, ww, .042, dd, rock, M);
              flat(cx - w / 2, cz - d / 2, cx + w / 2, cz + d / 2, .029, pit); flat(cx - w * .32, cz - d * .3, cx + w * .32, cz + d * .34, .03, pitF);
              for (let i = 0; i < 3; i++) { const u = (i - 1) * w * .3; flat(cx + u - .025, cz + d / 2 - .035, cx + u + .025, cz + d / 2 - .005, .031, pit); }   // doorways of the burial rooms
              for (let s = 0; s < 7; s++) { const f = s / 7, c = St(['#b8a47e', '#a8946e', '#968260', '#806e52', '#6a5a44', '#584a38', '#463a2e'][s]);
                flat(cx - .045, cz - d / 2 - .16 + f * .2, cx + .045, cz - d / 2 - .16 + (f + 1 / 7) * .2, .029 + s * .0002, c); }
              for (const sx of [-1, 1]) e.box(cx + sx * .058, 0, cz - d / 2 - .07, .02, .05, .18, rock, M);   // the low walls along the stair
            };
            const naiskos = (x, z, w, d, ht, alongX) => { e.box(x, 0, z, w + .025, .02, d + .025, rock, M); e.box(x, .02, z, w, ht, d, stuc, M); gable(x, z, w + .012, d + .012, .02 + ht, (alongX ? d : w) * .28, St('#b98b62'), alongX); };
            for (const n of NECRO) {
              const {x, y, kind, k} = n, r1 = hash(k, 3), r2 = hash(k, 7), r3 = hash(k, 11);
              flat(x - .98, y - .98, x + .98, y + .98, .026, earth);   // the ground within the walls of the block: earth, not paving (estimate)
              encl(x, y, .92, kind === 'embalm' ? .08 : .05, Math.floor(r1 * 4));
              if (kind === 'hypogeum') {
                const two = r2 > .55;
                court(two ? x - .4 : x - .05, y + .1 + (r3 - .5) * .2, .46, .4, k);
                if (two) court(x + .45, y - .15, .34, .3, k + 1);
                const ax = two ? x + .45 : x + .55, az = two ? y + .45 : y + .5;
                e.box(ax, 0, az, .05, .035, .05, stone, M); e.box(ax, .035, az, .065, .008, .065, stuc, M);   // an altar
                if (r1 > .4) { e.box(x - .6, 0, y - .6, .22, .07, .16, stuc2, M); e.box(x - .6, .07, y - .6, .25, .008, .19, St('#b9a684'), PL); }   // a shelter for the meals at the tomb
                if (r3 > .35) palm(x + .7, y - .7, .7 + r2 * .3);
              } else if (kind === 'tomb') {
                const spots = [[-.5, -.45], [.45, -.45], [-.5, .45], [.45, .45]];
                spots.forEach(([a, b], i) => { const q = hash(k, i + 20), tx = x + a, tz = y + b;
                  if (q < .4) naiskos(tx, tz, .26, .2, .1 + q * .08, i % 2 === 0);
                  else if (q < .65) for (let s = 0; s < 3; s++) e.box(tx, s * .035, tz, .26 - s * .07, .035, .26 - s * .07, [stuc, stuc2, stuc][s], M);
                  else if (q < .85) { const h0 = .05, s2 = .13, ap = [tx, h0 + .16, tz]; e.box(tx, 0, tz, s2 * 2, h0, s2 * 2, stuc2, M);
                    for (const [p0, p1] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) e.tri([tx + p0[0] * s2, h0, tz + p0[1] * s2], [tx + p1[0] * s2, h0, tz + p1[1] * s2], ap, stuc, M, [tx, h0, tz]); }
                  else { e.box(tx, 0, tz, .3, .06, .08, stuc2, M); for (let j = 0; j < 4; j++) e.box(tx - .11 + j * .073, .06, tz, .03, .06, .02, stele, M); }   // a bench with stelae
                  if (q < .85) { const fz = tz + (q < .4 ? .102 : .132), fy = q < .4 ? .02 : .002; e.quad([tx - .02, fy, fz], [tx + .02, fy, fz], [tx + .02, fy + .05, fz], [tx - .02, fy + .05, fz], pit, PL, [tx, .04, tz]); }   // the door
                });
                if (r2 > .5) tree(x, y, .6);
              } else if (kind === 'graves') {   // a cemetery on the surface: graves in rows, a stele at the head of many of them
                for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) { if (hash(k + i * 7, j) < .18) continue;
                  const gx = x - .72 + j * .288, gz = y - .66 + i * .33, c = [stuc, stuc2, earth][Math.floor(hash(j, k + i) * 3)];
                  e.box(gx, 0, gz, .07, .036 + hash(i, j + k) * .012, .15, c, M);
                  if (hash(k * 3 + i, j) < .7) { e.box(gx, 0, gz - .085, .05, .07, .012, stele, M);
                    if (hash(k * 5 + i, j) < .5) e.quad([gx - .017, .036, gz - .0915], [gx + .017, .036, gz - .0915], [gx + .017, .062, gz - .0915], [gx - .017, .062, gz - .0915], paints[(i + j + k) % 4], PL, [gx, .03, gz]); }
                }
              } else if (kind === 'garden') {   // a garden of the dead: palms, trees, beds and a well
                for (let i = 0; i < 4; i++) palm(x - .6 + i * .4, y - .6 + hash(k, i) * .2, .7 + hash(i, k) * .4);
                for (let i = 0; i < 3; i++) tree(x - .5 + i * .5, y + .5, .6 + hash(k, i + 5) * .4);
                for (let i = 0; i < 3; i++) e.box(x - .45 + i * .45, 0, y + .02, .3, .038, .18, bed, FO);
                e.prism(xi(x + .62, y + .05, .035, 8), 0, .03, stone, M);
              } else {   // an embalming house: a court with sheds, tables, jars and linen hung to dry
                e.box(x, 0, y - .6, 1.5, .1, .3, stuc2, M); flat(x - .76, y - .76, x + .76, y - .44, .101, St('#cdbf9f'));
                e.box(x - .6, 0, y + .2, .3, .1, .9, stuc2, M); flat(x - .76, y - .26, x - .44, y + .66, .101, St('#cdbf9f'));
                for (let i = 0; i < 3; i++) e.box(x - .05 + i * .25, 0, y - .1, .18, .04, .07, wood, M);   // tables
                for (let i = 0; i < 6; i++) e.prism(xi(x + .1 + (i % 3) * .14, y + .25 + Math.floor(i / 3) * .1, .02, 6), 0, .05, St('#a0705a'), M);   // jars
                for (const sx of [-1, 1]) e.box(x + .3 + sx * .35, 0, y + .65, .012, .11, .012, wood, M);
                for (let i = 0; i < 5; i++) { const lx = x + .03 + i * .13; e.quad([lx - .05, .105, y + .65], [lx + .05, .105, y + .65], [lx + .05, .05, y + .652], [lx - .05, .05, y + .652], linenC, PL, [lx, .08, y + .9]);
                  e.quad([lx - .05, .105, y + .65], [lx + .05, .105, y + .65], [lx + .05, .05, y + .648], [lx - .05, .05, y + .648], linenC, PL, [lx, .08, y + .4]); }
              }
            }
          }
          // ---- market stalls (2026-12-11 (6); see STALLS above): a counter with goods under an awning on four poles
          {
            const tableC = St('#8a6a46'), poleC = St('#5a4030'), awn = [St('#a5523a'), St('#3f5f7a'), St('#b38a3e'), St('#6b7a45'), St('#d8cdb4'), St('#7a3b2a')];
            const GOODS = {fish: [St('#9aa3a6'), St('#7d8a8e')], bread: [St('#b07a3e'), St('#c99a5a')], fruit: [St('#d08a2a'), St('#7a8a3a'), St('#6a3a5a'), St('#c9b04a')],
              jars: [St('#b5734a'), St('#a06a44')], cloth: [St('#a5523a'), St('#3f5f7a'), St('#d8cdb4'), St('#b38a3e')], glass: [St('#6fa39a'), St('#9bc0b0'), St('#5a8a9a')],
              baskets: [St('#b59a62'), St('#a0844e')], papyrus: [St('#ddd0a2'), St('#cbb98a')], herbs: [St('#5f7a3e'), St('#7a8a4a')]};
            for (const s of STALLS) {
              const cx = (s.fx - KO) / KS, cz = (s.fy - KO) / KS, {dx, dy} = s, ax = dy ? 1 : 0, az = dx ? 1 : 0, k = s.fx * 7 + s.fy * 13, A = .075, Dp = .035;
              const at = (u, v) => [cx + ax * u + dx * v, cz + az * u + dy * v];   // u along the edge of the street, v toward the houses
              e.box(cx, 0, cz, ax ? .15 : .07, .04, az ? .15 : .07, tableC, M);
              for (const u of [-A, A]) for (const v of [-Dp - .01, Dp + .03]) { const [px, pz] = at(u, v); e.box(px, 0, pz, .006, v > 0 ? .13 : .112, .006, poleC, M); }
              const [a0x, a0z] = at(-A - .012, Dp + .04), [a1x, a1z] = at(A + .012, Dp + .04), [a2x, a2z] = at(A + .012, -Dp - .03), [a3x, a3z] = at(-A - .012, -Dp - .03);
              e.quad([a0x, .13, a0z], [a1x, .13, a1z], [a2x, .112, a2z], [a3x, .112, a3z], awn[Math.floor(hash(k, 5) * awn.length)], PL, [cx, -1, cz]);
              const gc = GOODS[s.kind] || GOODS.jars;
              for (let i = 0; i < 5; i++) { const u = -A + .015 + i * (2 * A - .03) / 4, [px, pz] = at(u, (hash(k, i) - .5) * .02), c = gc[i % gc.length];
                if (s.kind === 'jars') e.prism(xi(px, pz, .009, 6), .04, .066, c, M);
                else if (s.kind === 'baskets' || s.kind === 'glass') e.prism(xi(px, pz, s.kind === 'glass' ? .006 : .011, 6), .04, s.kind === 'glass' ? .055 : .052, c, M);
                else if (s.kind === 'fish') e.box(px, .04, pz, ax ? .022 : .008, .004, az ? .022 : .008, c, M);
                else if (s.kind === 'cloth' || s.kind === 'papyrus') e.box(px, .04, pz, .022, .006 + (i % 3) * .004, .022, c, M);
                else e.prism(xi(px, pz, .01, 6), .04, .046 + hash(k, i + 9) * .006, c, M); }
              if (hash(k, 3) < .5) { const [px, pz] = at(A + .03, -Dp - .015); e.prism(xi(px, pz, .012, 6), 0, .03, gc[0], M); }   // more goods on the ground
            }
          }
          // ---- the circuit of the walls: a line of 8 m and about 11 m high, with towers at intervals (thickness, height,
          // spacing of the towers are estimates). The line follows the tiles kept closed in the walking grid (wallTiles).
          {
            const WH = .28, cell = 1 / KS, on = new Set(z.wallTiles.map(([a, b]) => a + ',' + b)), done = new Set();
            const cxy = (f) => (f - KO) / KS;
            for (const [fx, fy] of z.wallTiles) {
              if (done.has(fx + ',' + fy)) continue;
              let ex = fx; while (on.has((ex + 1) + ',' + fy) && !done.has((ex + 1) + ',' + fy)) ex++;
              if (ex > fx) { for (let a = fx; a <= ex; a++) done.add(a + ',' + fy); e.box((cxy(fx) + cxy(ex)) / 2, 0, cxy(fy), (ex - fx + 1) * cell, WH, cell, wallS, M); continue; }
              let ey = fy; while (on.has(fx + ',' + (ey + 1)) && !done.has(fx + ',' + (ey + 1))) ey++;
              for (let b = fy; b <= ey; b++) done.add(fx + ',' + b);
              e.box(cxy(fx), 0, (cxy(fy) + cxy(ey)) / 2, cell, WH, (ey - fy + 1) * cell, wallS, M);
            }
            for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (rows[y][x] === '#' && hash(x * 5, y * 7) < .16) {
              e.box(x, 0, y, .3, .4, .3, wallS, M); e.box(x, .4, y, .33, .02, .33, lime3, M);
            }
          }
          // ---- the Canopic street: a row of columns on each side (Achilles Tatius 5.1; which street, the spacing of about 10 m
          // and the thickness of about 1 m are estimates). Since the city is drawn five times larger, the columns are thinner than before.
          for (const [x, y] of DATA.avenue) for (const side of [-1, 1]) {
            if (rows[y + side] && rows[y + side][x] === '.') continue;   // no column across a side street
            for (const dx of [-.375, -.125, .125, .375]) col(x + dx, y + side * .44, 0, .2, .014);
            e.box(x, .2, y + side * .47, 1.0, .03, .1, roofC, PL);
          }
          const at = (k) => [P[k][0], P[k][1]], mid = (k) => [(MON[k][0] + MON[k][2]) / 2, (MON[k][1] + MON[k][3]) / 2];
          // ---- the Pharos: a square storey, an octagonal storey and a round one with the lantern and a statue,
          // in a walled court on the eastern point of the island (about 100 m in all; the proportions are estimates)
          { const [x, y] = mid('pharos');
            e.box(x, 0, y, 2.6, .12, 2.6, stone, M);
            for (const [dx, dz, w, d] of [[0, -1.25, 2.6, .1], [0, 1.25, 2.6, .1], [-1.25, 0, .1, 2.6], [1.25, 0, .1, 2.6]]) e.box(x + dx, .12, y + dz, w, .14, d, wallS, M);
            for (const [dx, dz] of [[-1.25, -1.25], [1.25, -1.25], [-1.25, 1.25], [1.25, 1.25]]) e.box(x + dx, .12, y + dz, .22, .24, .22, wallS, M);
            e.prism([[x - .5, y - .5], [x + .5, y - .5], [x + .5, y + .5], [x - .5, y + .5]], .12, .5, stone, M);
            e.prism([[x - .46, y - .46], [x + .46, y - .46], [x + .46, y + .46], [x - .46, y + .46]], .5, 1.75, lime, M);
            e.box(x, 1.75, y, 1.0, .05, 1.0, marble, M);
            e.prism(xi(x, y, .4, 8, Math.PI / 8), 1.8, 2.55, lime, M);
            e.box(x, 2.55, y, .86, .04, .86, marble, M);
            e.prism(xi(x, y, .22, 16), 2.59, 2.95, lime, M);
            for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; col(x + Math.cos(a) * .18, y + Math.sin(a) * .18, 2.95, .16, .025); }
            e.prism(xi(x, y, .2, 16), 3.11, 3.15, marble, M);
            e.prism(xi(x, y, .05, 8), 3.15, 3.35, bronze, M); }
          // ---- the Serapeum (2026-12-11 (8)), with the measures of the Roman precinct given by PAThs (after McKenzie,
          // Gibson & Reyes 2004 and Pensabene 1993): a colonnaded court of about 205.70 x 105.55 m on the only hill of the
          // city, a double row of grey granite columns about 7 m high on the north, east and south sides, a central propylon
          // on the east reached by a stair of about a hundred steps (sixteen are drawn), the temple of about 21 x 31 m with
          // six red granite columns across the front and eight on the other sides, the shrine of Harpocrates against its east
          // side, a square pool of about 10.5 m before the entrance, a south building of 24.60 x 27.50 m; rooms for books
          // within the colonnade on the west (Aphthonius; McKenzie et al.). The court long from north to south, the temple in
          // the northern part facing south, the heights and the places of the pool, the Nilometer and the statues are
          // estimates (as in the precinct walked at true size). The great column of the end of the 3rd century is not drawn.
          { const [x, y] = mid('serapeum'), mm = v => v / 40, W = mm(105.55), D = mm(205.7), H0 = .34, rockC = St('#b9a27e'), greyG = St('#8f948d'), pool = St('#4f8a99'), pit = St('#2c241e');
            const X0 = x - W / 2, X1 = x + W / 2, Z0 = y - D / 2, Z1 = y + D / 2;
            e.box(x + .05, 0, y, W + .95, H0 * .55, D + .8, rockC, M); e.box(x, H0 * .55, y, W + .35, H0 * .45, D + .3, dark, M);   // the hill and the platform
            const sx0 = X1 + .175;   // the stair from the east, between two walls
            for (let k = 0; k < 16; k++) e.box(sx0 + k * .04, 0, y, .041, H0 * (1 - k / 16), .3, k % 2 ? stone : lime2, M);
            for (const sd of [-1, 1]) e.box(sx0 + .32, 0, y + sd * .165, .66, H0 * .62, .03, dark, M);
            const WH = .2;   // the wall round the court (about 8 m), with the gate in the middle of the east side
            e.box(x, H0, Z0, W, WH, .025, lime2, M); e.box(x, H0, Z1, W, WH, .025, lime2, M); e.box(X0, H0, y, .025, WH, D, lime2, M);
            for (const sd of [-1, 1]) e.box(X1, H0, y + sd * (D / 4 + .07), .025, WH, D / 2 - .14, lime2, M);
            for (const dz of [-.09, -.03, .03, .09]) col(X1 + .045, y + dz, H0, .13, .009, greyG);   // the propylon
            e.box(X1 + .03, H0 + .13, y, .08, .02, .25, marble, M); gable(X1 + .03, y, .08, .25, H0 + .15, .035, tile, false);
            const rowC = (ax, az, bx, bz, n) => { for (let i = 0; i <= n; i++) col(ax + (bx - ax) * i / n, az + (bz - az) * i / n, H0, .095, .006, greyG); };
            for (const t of [.06, .14]) {   // two rows of columns on the north, east and south
              rowC(X0 + .24, Z0 + t, X1 - .04, Z0 + t, 24); rowC(X0 + .24, Z1 - t, X1 - .04, Z1 - t, 24);
              rowC(X1 - t, Z0 + .04, X1 - t, y - .14, 23); rowC(X1 - t, y + .14, X1 - t, Z1 - .04, 23);
            }
            rowC(X0 + .2, Z0 + .04, X0 + .2, Z1 - .04, 52);   // one row before the rooms on the west
            e.box(x + .1, H0 + .095, Z0 + .1, W - .2, .012, .2, roofC, PL); e.box(x + .1, H0 + .095, Z1 - .1, W - .2, .012, .2, roofC, PL);
            e.box(X1 - .1, H0 + .095, y, .2, .012, D - .2, roofC, PL);
            e.box(X0 + .1, H0, y, .17, .105, D - .05, lime2, M); e.box(X0 + .1, H0 + .105, y, .19, .01, D - .05, roofC, PL);   // the rooms on the west
            e.box(x + .08, H0, y, W - .5, .004, D - .45, St('#ddd2bb'), PL);   // the paved court
            const px = X1 - .32;   // the pool inside the entrance
            e.box(px, H0, y, .29, .012, .29, stone, M); e.quad([px - .13, H0 + .013, y - .13], [px + .13, H0 + .013, y - .13], [px + .13, H0 + .013, y + .13], [px - .13, H0 + .013, y + .13], pool, PL, [px, -1, y]);
            const tx = x, tz = Z0 + 1.2, tw = mm(21), td = mm(31), th = .15;   // the temple: six columns across the front (south) and back, eight on the sides
            e.box(tx, H0, tz, tw + .03, .01, td + .03, stone, M);
            e.box(tx, H0 + .01, tz - .02, tw * .55, th, td * .7, lime, M);
            for (let i = 0; i < 6; i++) { const cx = tx - tw / 2 + .02 + i * (tw - .04) / 5; col(cx, tz - td / 2 + .02, H0 + .01, th, .008, granite); col(cx, tz + td / 2 - .02, H0 + .01, th, .008, granite); }
            for (let j = 1; j < 7; j++) { const cz = tz - td / 2 + .02 + j * (td - .04) / 7; col(tx - tw / 2 + .02, cz, H0 + .01, th, .008, granite); col(tx + tw / 2 - .02, cz, H0 + .01, th, .008, granite); }
            e.box(tx, H0 + .01 + th, tz, tw + .01, .025, td + .01, marble, M); gable(tx, tz, tw + .01, td + .01, H0 + .035 + th, .06, tile, false);
            e.box(tx, H0, tz + td / 2 + .04, .2, .008, .05, lime2, M);   // the steps on the south
            e.box(tx, H0, tz + td / 2 + .11, .03, .025, .03, marble, M);   // the altar
            e.box(tx + tw / 2 + .08, H0, tz, mm(5), .07, mm(8.8), lime2, M); gable(tx + tw / 2 + .08, tz, mm(5), mm(8.8), H0 + .07, .02, tile, false);   // the shrine of Harpocrates
            e.quad([tx + .2, H0 + .006, tz + td / 2 + .07], [tx + .26, H0 + .006, tz + td / 2 + .07], [tx + .26, H0 + .006, tz + td / 2 + .13], [tx + .2, H0 + .006, tz + td / 2 + .13], pit, PL, [0, -1, 0]);   // the way down to the passages
            const sbz = Z1 - .9;   // the south building
            e.box(x - .05, H0, sbz, mm(24.6), .13, mm(27.5), lime2, M); e.box(x - .05, H0 + .13, sbz, mm(24.6) + .02, .01, mm(27.5) + .02, roofC, PL);
            const nx = X1 - .55, nz = Z1 - .45;   // the Nilometer: a stair going down into a shaft
            e.box(nx, H0, nz, .1, .008, .11, stone, M); e.quad([nx - .04, H0 + .009, nz - .05], [nx + .04, H0 + .009, nz - .05], [nx + .04, H0 + .009, nz + .05], [nx - .04, H0 + .009, nz + .05], pit, PL, [0, -1, 0]);
            for (const [qx, qz] of [[x - .55, y - .4], [x + .55, y - .5], [x - .55, y + .5], [x + .55, y + .6]]) {   // statues on bases in the court (Ammianus)
              e.box(qx, H0, qz, .03, .03, .03, marble, M); e.prism(xi(qx, qz, .008, 6), H0 + .03, H0 + .08, St('#e8e2d6'), M); }
          }
          // ---- the theatre above the royal harbour (Strabo): the cavea opens to the north, toward the sea
          { const cx = 104, cz = 53.75, R = 1.5, rows_ = 7, n = 20, P2 = (a, r, yy) => [cx + Math.cos(a) * r, yy, cz + Math.sin(a) * r];
            for (let k = 0; k < rows_; k++) { const r0 = .45 + k * (R - .45) / rows_, r1 = r0 + (R - .45) / rows_, yy = (k + 1) * .03;
              for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI, a1 = (i + 1) / n * Math.PI, am = (a0 + a1) / 2;
                e.quad(P2(a0, r0, yy), P2(a1, r0, yy), P2(a1, r1, yy), P2(a0, r1, yy), k % 2 ? stone : lime2, M, [cx, -5, cz]);
                e.quad(P2(a0, r0, yy - .03), P2(a1, r0, yy - .03), P2(a1, r0, yy), P2(a0, r0, yy), lime3, M, P2(am, r0 + 2, yy)); } }
            for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI, a1 = (i + 1) / n * Math.PI, am = (a0 + a1) / 2;   // the outer wall
              e.quad(P2(a0, R, 0), P2(a1, R, 0), P2(a1, R, rows_ * .03 + .05), P2(a0, R, rows_ * .03 + .05), lime2, M, P2(am, R - 1, .1)); }
            e.box(cx, 0, cz - .12, 2.4, .2, .22, lime, M);                                  // the stage building
            for (let i = 0; i < 9; i++) col(cx - 1.0 + i * .25, cz - .26, 0, .17, .015); }
          // ---- the Caesareum: a precinct with porticoes and the temple; the two obelisks stand by the harbour (Pliny 36.69)
          { const [x, y] = mid('caesareum'); stoa(x - 2.3, y - 1.8, x + 2.3, y + 1.8, .2, 'nswe', .24);
            temple(x, y + .2, .9, 1.4, .3, false);
            for (const [dx, dz] of [[-1.5, -1], [1.5, -1], [-1.5, 1.2], [1.5, 1.2]]) tree(x + dx, y + dz, .8);
            const [ox, oy] = at('obelisks');
            for (const d of [-.35, .35]) { e.box(ox + d, 0, oy, .2, .05, .2, granite, M); e.prism([[ox + d - .06, oy - .06], [ox + d + .06, oy - .06], [ox + d + .06, oy + .06], [ox + d - .06, oy + .06]], .05, .55, granite, M);
              e.tri([ox + d - .06, .55, oy - .06], [ox + d + .06, .55, oy - .06], [ox + d, .62, oy], granite, M, [ox + d, .5, oy + .1]); e.tri([ox + d + .06, .55, oy - .06], [ox + d + .06, .55, oy + .06], [ox + d, .62, oy], granite, M, [ox + d - .1, .5, oy]);
              e.tri([ox + d + .06, .55, oy + .06], [ox + d - .06, .55, oy + .06], [ox + d, .62, oy], granite, M, [ox + d, .5, oy - .1]); e.tri([ox + d - .06, .55, oy + .06], [ox + d - .06, .55, oy - .06], [ox + d, .62, oy], granite, M, [ox + d + .1, .5, oy]); } }
          // ---- the Soma, the enclosure of the royal tombs and Alexander's (Strabo): the form of the tomb is an estimate
          { const [x, y] = mid('soma');
            for (const [dx, dz, w, d] of [[0, -1.35, 2.8, .1], [0, 1.35, 2.8, .1], [-1.35, 0, .1, 2.8], [1.35, 0, .1, 2.8]]) e.box(x + dx, 0, y + dz, w, .16, d, lime2, M);
            e.box(x, 0, y, 1.1, .12, 1.1, stone, M); e.box(x, .12, y, .8, .2, .8, marble, M);
            e.prism([[x - .44, y - .44], [x + .44, y - .44], [x + .44, y + .44], [x - .44, y + .44]], .32, .36, marble, M);
            for (const [a, b] of [[[-.44, -.44], [.44, -.44]], [[.44, -.44], [.44, .44]], [[.44, .44], [-.44, .44]], [[-.44, .44], [-.44, -.44]]])
              e.tri([x + a[0], .36, y + a[1]], [x + b[0], .36, y + b[1]], [x, .62, y], stone, M, [x, .3, y]);   // a pyramidal roof (estimate)
            for (const [dx, dz] of [[-.9, -.9], [.9, -.9], [-.9, .9], [.9, .9]]) tree(x + dx, y + dz, .7); }
          // ---- the Museum (2026-12-11 (7); Strabo 17.1.8): part of the palaces, with a peripatos, an exedra with seats and a great
          // house where the members dine together. Drawn: the peripatos round a garden with paths, the exedra with stepped seats
          // facing the garden, the great house with a porch of columns, a small shrine of the Muses (the place is named after
          // them) and, on the west, a hall for the books with a portico (its place in the 3rd century is not known; after the
          // library at Pergamon). All forms and places are estimates.
          { const [x, y] = mid('museum'), seatC = [St('#e8e0cc'), St('#ddd3bc'), St('#d2c6ac')], pathC = St('#d9ccb1'), bookC = St('#3a2c22');
            stoa(x - 2.2, y - 2.2, x + 2.2, y + 2.2, .18, 'nswe', .26);   // the peripatos
            e.box(x, .002, y, .16, .006, 3.9, pathC, PL); e.box(x, .002, y - .1, 3.9, .006, .16, pathC, PL);   // paths across the garden
            e.box(x, 0, y + 1.65, 2.4, .32, .62, lime, M); gable(x, y + 1.65, 2.4, .62, .32, .14, tile, true);   // the great house
            for (let i = 0; i < 8; i++) col(x - 1.05 + i * .3, y + 1.28, 0, .28, .02);
            e.box(x, .28, y + 1.3, 2.36, .04, .14, marble, M);
            const ex = x + .3, ez = y - 1.45, R0 = .62;   // the exedra: a curved back wall and three rows of seats
            for (let i = 0; i < 14; i++) { const a0 = Math.PI + i / 14 * Math.PI, a1 = Math.PI + (i + 1) / 14 * Math.PI;
              e.quad([ex + Math.cos(a0) * R0, 0, ez + Math.sin(a0) * R0], [ex + Math.cos(a1) * R0, 0, ez + Math.sin(a1) * R0], [ex + Math.cos(a1) * R0, .26, ez + Math.sin(a1) * R0], [ex + Math.cos(a0) * R0, .26, ez + Math.sin(a0) * R0], lime, M, [ex, .1, ez + 1]);
              for (let r = 0; r < 3; r++) { const ra = R0 - .05 - r * .07, rb = ra - .07, h = .06 - r * .018;
                e.quad([ex + Math.cos(a0) * ra, h, ez + Math.sin(a0) * ra], [ex + Math.cos(a1) * ra, h, ez + Math.sin(a1) * ra], [ex + Math.cos(a1) * rb, h, ez + Math.sin(a1) * rb], [ex + Math.cos(a0) * rb, h, ez + Math.sin(a0) * rb], seatC[r], M, [ex, -1, ez]);
                e.quad([ex + Math.cos(a0) * rb, h, ez + Math.sin(a0) * rb], [ex + Math.cos(a1) * rb, h, ez + Math.sin(a1) * rb], [ex + Math.cos(a1) * rb, 0, ez + Math.sin(a1) * rb], [ex + Math.cos(a0) * rb, 0, ez + Math.sin(a0) * rb], seatC[2], M, [ex, h / 2, ez]); } }
            const lx = x - 1.62, lz = y - .05;   // the hall for the books: walls, a portico toward the garden, cupboards seen through the doors
            e.box(lx - .06, 0, lz, .52, .3, 1.7, lime2, M); e.box(lx - .06, .3, lz, .6, .02, 1.78, roofC, PL);
            for (let i = 0; i < 6; i++) col(lx + .28, lz - .75 + i * .3, 0, .27, .018);
            e.box(lx + .28, .27, lz, .1, .03, 1.72, marble, M);
            for (let i = 0; i < 3; i++) e.quad([lx + .201, .02, lz - .5 + i * .5 - .06], [lx + .201, .02, lz - .5 + i * .5 + .06], [lx + .201, .17, lz - .5 + i * .5 + .06], [lx + .201, .17, lz - .5 + i * .5 - .06], bookC, PL, [lx - 1, .1, lz]);
            temple(x + 1.45, y - 1.35, .42, .34, .16, false);   // the shrine of the Muses
            e.box(x + 1.45, 0, y - .95, .07, .05, .07, marble, M);
            for (const [dx, dz] of [[-1, .55], [1, .55], [-.95, -.7], [.95, -.45], [0, .75]]) tree(x + dx, y + dz, .7);
            palm(x - .45, y - .35, 1); palm(x + .55, y + .3, .9); palm(x - .5, y + .4, .85);
          }
          // ---- the Gymnasium: porticoes more than a stade long round its court (Strabo)
          { const [x, y] = mid('gymnasium'); stoa(x - 1.9, y - 2.4, x + 1.9, y + 2.4, .2, 'nswe', .24);
            e.box(x, 0, y, 2.6, .01, 3.8, St('#c9b48c'), PL);   // the sanded court
            e.box(x, 0, y - 2.0, 1.4, .24, .35, lime, M); }
          // ---- the palaces in the royal quarter and on Lochias, with their groves (Strabo); the plans are estimates
          { const [x, y] = mid('palace'); stoa(x - 2.3, y - 1.8, x + 2.3, y + 1.8, .2, 'nswe', .26);
            e.box(x, 0, y - .9, 2.2, .3, .7, lime, M); gable(x, y - .9, 2.2, .7, .3, .12, tile, true);
            for (const [dx, dz] of [[-1.2, .7], [-.4, .9], [.4, .7], [1.2, .9]]) tree(x + dx, y + dz, .85); }
          { const [x, y] = mid('lochias'); stoa(x - 1.8, y - 1.3, x + 1.8, y + 1.3, .18, 'nswe', .26);
            e.box(x, 0, y, 1.6, .3, .6, warm, M); gable(x, y, 1.6, .6, .3, .1, tile, true);
            for (const [dx, dz] of [[-1.2, -.8], [1.2, -.8], [-1.2, .8], [1.2, .8]]) palm(x + dx, y + dz, .9); }
          { const [x, y] = mid('antirrhodos'); e.box(x, 0, y, 1.6, .22, .9, warm, M); gable(x, y, 1.6, .9, .22, .1, tile, true); palm(x - 1, y + .4, .8); palm(x + 1, y - .3, .8); }
          { const [x, y] = at('timonium'); e.box(x, 0, y, .8, .2, .6, warm, M); gable(x, y, .8, .6, .2, .08, tile, true); }
          { const [x, y] = at('poseidium'); temple(x + .5, y + .5, .5, .8, .18, false); }
          // the ships are drawn by the engine (zone.fleet, above)
        };
        if (typeof report !== 'undefined' && report.zones) report.zones.push(ZID);
      }
    }
    /*mh-alexandria-polis-end*/
    /*mh-veh-ardashir*/
    {
      // ===== 2026-12-12 (17): Veh-Ardashir, the south-western quarter and the southern wall, walked at 2 m a tile.
      // The round city founded by Ardashir I about AD 230 opposite Ctesiphon (Morony, "Beh-Ardašīr"; Kröger, "Ctesiphon",
      // Encyclopaedia Iranica). The Italian excavations of 1964–1975 (CRAST, Turin): the city covered about 700 ha inside a
      // wall of unbaked brick 10 m thick, made of straight stretches of about 30–35 m whose joints are hidden by elongated
      // semicircular towers, preserved to 4 m at most; the excavated quarter lies in the south-west behind the wall; a wide
      // east–west road divides it into Area 1 (south) and Area 2 (north); shops and open spaces, probably for trade, line the
      // main roads, with houses and shops behind; only the main roads are straight and meet at right angles; some houses have
      // an iwan; a kiln for glass and pottery lies north-west of the craftsmen's quarter; the first phases are open spaces with
      // wells, drains and ovens, the buildings of unbaked brick come later; the quarter is lived in from the second half of the
      // 3rd to the second half of the 5th century, over a late Parthian cemetery, and left after the 6th century because of the
      // floods of the Tigris. So the map shows the quarter as it was beginning in the mid-3rd century: much open ground, few
      // houses. The line of the wall (here the arc of a circle of 1.5 km radius, the south-west of the city), its height, the
      // widths and places of the roads, the houses, shops, kiln and brickyard are estimates.
      const VZ = 'ctesiphon_veh_sw', CTZ = OVERWORLD_ZONES.ctesiphon;
      if (CTZ && !INTERIOR_ZONES[VZ]) {
        const S2 = {
          crast: {url: 'https://www.centroscavitorino.it/?p=1531', title: 'Centro Ricerche Archeologiche e Scavi di Torino (CRAST), “Veh-Ardashir” (the Italian excavations, 1964–1975)'},
          kroger: {url: 'https://iranicaonline.org/articles/ctesiphon', title: 'J. Kröger, “Ctesiphon”, Encyclopaedia Iranica VI/4 (1993), pp. 446–448'},
          morony: {url: 'https://www.iranicaonline.org/?p=6919', title: 'M. G. Morony, “Beh-Ardašīr”, Encyclopaedia Iranica IV/1 (1989), pp. 93–94'},
          adda: {url: 'https://www.iranicaonline.org/?p=4921', title: 'W. Sundermann, “Addā”, Encyclopaedia Iranica I/5 (1983), pp. 451–452'},
          gedsh: {url: 'https://gedsh.bethmardutho.org/Kokhe', title: 'Gorgias Encyclopedic Dictionary of the Syriac Heritage, “Kokhe”'},
          simpson: {url: 'https://www.palazzomadamatorino.it/media/2023/05/simpson_2.pdf', title: 'St John Simpson, “The Ladies of Veh Ardashir”, Palazzo Madama. Studi e notizie 3/2 (2012–2013), pp. 10–15'}
        };
        const VW = 84, VH = 64, RC = 750, CX = 455.2, CZ = -572.2;   // the wall: a circle of 750 tiles (1.5 km) round a centre far to the north-east
        const sOf = (x, y) => RC - Math.hypot(x - CX, y - CZ);       // tiles inside the middle line of the wall
        const inside = (x, y) => sOf(x, y) > 4.7;                     // beyond the wall (5 tiles) and the lane along it
        const vSpecial = new Map(), VB = [];
        const vGrid = (() => {
          const g = []; for (let y = 0; y < VH; y++) { const r = []; for (let x = 0; x < VW; x++) r.push(sOf(x, y) > 2.5 ? '.' : 'L'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const spec = (x, y, kind) => { if (inside(x, y)) { set(x, y, 'L'); vSpecial.set(x + ',' + y, kind); } };
          // courtyard houses: rooms two tiles deep round an open court, one way in (all estimates)
          const house = (kind, x0, y0, x1, y1, door, h) => {
            for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (x <= x0 + 1 || x >= x1 - 1 || y <= y0 + 1 || y >= y1 - 1) set(x, y, 'L');
            const [dx, dy, side] = door; for (const k of [0, 1]) set(dx + (side === 'n' ? 0 : 0), side === 's' ? dy - k : dy + k, '.');
            VB.push({kind, x0, y0, x1, y1, door, h});
          };
          house('house', 28, 9, 39, 18, [33, 18, 's'], 2.0);
          house('iwan', 64, 7, 75, 18, [69, 18, 's'], 2.1);
          for (const y of [9, 10, 11]) { set(68, y, 'L'); set(71, y, 'L'); }   // the side walls of its iwan (the hall between them is walked into)
          house('rising', 44, 13, 51, 19, [47, 19, 's'], 0.8);       // a house going up
          house('house', 64, 37, 73, 45, [68, 37, 'n'], 1.9);
          house('house', 74, 48, 81, 55, [77, 48, 'n'], 1.8);
          // shops on the main road (two tiles each, open to the road; estimates)
          for (const x of [18, 21, 24, 33, 36, 39, 42, 51, 54, 62, 65, 68, 71, 74, 77]) { for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) set(x + a, 27 + b, 'L'); VB.push({kind: 'shop', x0: x, y0: 27, x1: x + 1, y1: 28, face: 1}); }
          for (const x of [40, 43, 46, 49, 52, 62]) { for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) set(x + a, 34 + b, 'L'); VB.push({kind: 'shop', x0: x, y0: 34, x1: x + 1, y1: 35, face: -1}); }
          // wells with ovens beside them, the kiln in the north-west, the brickyard by the wall
          for (const [x, y] of [[24, 22], [53, 8], [78, 21], [42, 40], [52, 46], [62, 52], [72, 60]]) { spec(x, y, 'well'); spec(x + 2, y, 'oven'); }
          for (const [x, y] of [[17, 4], [18, 4], [19, 4], [17, 5], [18, 5], [19, 5], [17, 6], [18, 6], [19, 6]]) spec(x, y, 'kiln');
          spec(52, 14, 'stack'); spec(52, 15, 'stack');                  // bricks stacked for the house going up
          for (const y of [44, 46, 48, 50]) for (let x = 30; x <= 41; x++) if (inside(x, y) && inside(x, y - 1) && inside(x, y + 1)) spec(x, y, 'bricks');
          return g.map(r => r.join(''));
        })();
        const vFree = (x, y) => vGrid[y] && vGrid[y][x] === '.';
        const vScope = 'ヴェー・アルダシールの南西の街区と南の城壁を、1マス2 mで描いた推定図です。城壁の厚さ（10 m）・30〜35 mごとの直線の区間・細長い半円形の塔、東西の大通りが街区を南北に分けること、大通りぞいの店と空き地、井戸・排水溝・かまどのある初期の空き地は、トリノ考古学調査センター（CRAST）の発掘の記述によります。城壁の向きと高さ、通りの幅と位置、家・店・窯・煉瓦場の形と場所、人物はすべて推定です。住まいが広がったのは3世紀後半以後なので、この地図は町が建ちはじめた3世紀中葉の姿として、空き地を多く描いています。';
        const VZD = {id: VZ, parentZone: 'ctesiphon', parentCity: 'ctesiphon', cityNodeId: 'ctesiphon', indoor: true, isDistrictRoom: true, interiorKind: 'quarter', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ヴェー・アルダシール — 南西の街区と城壁', shortTitle: 'ヴェー・アルダシール — 南西の街区と城壁', sub: '発掘の記述にもとづく推定図（1マス2 m）', badgeType: 'ヴェー・アルダシール', theme: CTZ.theme || 'mesopotamia',
          grid: vGrid, spawn: {x: 82, y: 31}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'sasanian', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#b49a74', wall2: '#a68c68', band: '#7a6248', floor: '#bba886', floor2: '#b19d7b'}, districtDoors: [], crowdR: 30, crowdMax: 40,
          hint: '東の端から大通りに入ります。大通りの北が第2区、南が第1区。南西には厚さ10 mの城壁が斜めに走ります。東の端と北の端からクテシフォンの街の図へ戻れます。',
          siteScope: vScope, historyNote: vScope, loreKind: '発掘の記録', siteArtwork: null};
        INTERIOR_ZONES[VZ] = VZD;
        const back = () => { const C = OVERWORLD_ZONES.ctesiphon; return C && C.grid[8] && '.:U'.includes(C.grid[8][3]) ? {x: 3, y: 8} : (C ? C.spawn : {x: 3, y: 5}); };
        for (const y of [30, 31, 32, 33]) VZD.districtDoors.push({x: VW - 1, y, target: 'ctesiphon', title: 'クテシフォン — ティグリス両岸の街', label: '大通りを東へ、町の中心へ', get spawn() { return back(); }});
        for (const x of [58, 59, 60]) VZD.districtDoors.push({x, y: 0, target: 'ctesiphon', title: 'クテシフォン — ティグリス両岸の街', label: '南北の通りを北へ、町の中心へ', get spawn() { return back(); }});
        // places for records and people: the nearest open tile to (x, y), not on a door or another thing
        const used = new Set(VZD.districtDoors.map(d => d.x + ',' + d.y));
        const spot = (px, py, lane) => { let best = null, bd = 1e9;
          for (let y = 1; y < VH - 1; y++) for (let x = 1; x < VW - 1; x++) {
            if (!vFree(x, y) || used.has(x + ',' + y)) continue;
            if (lane && !(sOf(x, y) > 2.5 && sOf(x, y) <= 4.7)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => vFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const vLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(VZD, key, x, y, 'stoneblock', title, text, src, period); };
        vLore('names', spot(81, 26), '一つの町の、いくつもの名', 'イラン百科事典のモロニー（「Beh-Ardašīr」）とクレーガー（「Ctesiphon」）によれば、アルダシール1世は230年ごろ、クテシフォンの向かい、ティグリスの西岸にこの町を建てた。ペルシア語ではヴェー・アルダシール、ギリシア語では新セレウキア、シリア語ではコーヘーと呼ばれた。ユダヤ人はベー・アルダシール、ハドラシール、マーホーゼーとも呼び、キリスト教徒はベート・ハルダシール、あるいは近くのヘレニズム時代の町の名を移してサーレクと呼んだ。', S2.morony, '230年ごろの創建');
        vLore('wall', spot(34, 37, true), '厚さ10 mの日干し煉瓦の城壁', 'トリノ考古学調査センター（CRAST）の発掘によれば、ヴェー・アルダシールはおよそ700 haの町で、巨大な城壁に囲まれていた。城壁は日干し煉瓦で、厚さは10 m。円く見えるが、実際は長さ約30〜35 mのまっすぐな区間をつないだもので、つなぎ目を細長い半円形の塔が隠している。いま残る高さは最大4 m。この地図の城壁の高さ（11 m）と胸壁、門の有無、外の畑は推定。', S2.crast, '3世紀前半の創建');
        vLore('layout', spot(57, 29), '大通りと、入り組んだ家並み', 'CRASTによれば、発掘された南西の街区は、東西の広い大通りで南の第1区と北の第2区に分かれる。まっすぐで直角に交わるのは大通りだけで、ほかの家並みは不規則だった。大通りぞいには店と、おそらく商いのための空き地が並び、その奥に住まいと店が詰まっていた。一部の家にはイーワーン（前の開いた広間）があった。この地図の通りの幅と、二つの大通りの交わる場所は推定。', S2.crast, '3世紀後半〜5世紀');
        vLore('early', spot(46, 42), '井戸とかまどの空き地', 'CRASTによれば、この街区の最初の時期には、井戸・排水溝・かまどのある空き地が広がり、日干し煉瓦の建物が建ったのはそのあとだった。住まいは3世紀後半から5世紀後半まで続き、その下にはパルティア時代末の墓地があった。この地図は、町が建ちはじめた3世紀中葉の姿として、空き地を多く、家を少なく描いている。どの家がいつ建ったかは推定。', S2.crast, '3世紀後半から');
        vLore('people', spot(30, 25), 'アラム語の町', 'イラン百科事典のクレーガーによれば、クテシフォンとそのまわりに住んでいたのは主にアラム人・シリア人・アラブ人で、アラム語を話し、多くはキリスト教徒かユダヤ教徒だった。ゾロアスター教徒のペルシア人の支配層は少数だった。モロニーは、ヴェー・アルダシールを商いと手工業の町とし、裕福なユダヤ人が住み、捕囚民の長（ユダヤ人の長）の住まいがあったと記す（その時期は示していない）。', S2.kroger, 'サーサーン朝の時代');
        vLore('satrap', spot(65, 22), '碑文に名の残るサトラップ', 'モロニーによれば、シャープール1世がナクシェ・ロスタムのカアバ・イェ・ザルドシュトに刻ませた碑文（3世紀）は、「ヴェー・アルダシールのサトラップ、ラスタク」の名を挙げる。この町の名が、旅と同じ時代の碑文に出てくることになる。ラスタクの役所の場所はわかっていない。', S2.morony, '3世紀の碑文');
        vLore('mission', spot(81, 36), 'マニと、西へ向かった弟子たち', 'モロニーによれば、マニ教の文書はこの町の名を記し、マニがここに滞在したと伝える。ズンダーマンによれば、アッダーは教師パッティーグのもとで司教として、書記のマニやほかの「兄弟たち」とともにローマの支配する地へ遣わされ、アレクサンドリアまで達したと伝えられる。パッティーグは約1年後にメソポタミアのマニのもとへ戻り、その後はアッダーが宣教を率いた。派遣の年は244年から261/262年の間とする説があり、241年ごろとする説には問題が残る。', S2.adda, '3世紀中葉');
        vLore('later', spot(70, 58), 'のちの時代のコーヘー', 'のちに、この町の南西の地区コーヘー（テル・バルーダ）には東方教会の総主教座の大聖堂があった（モロニー）。ドイツの調査隊は、長い礼拝堂と二列の柱、三つに分かれた内陣をもつサーサーン朝後期の教会を掘り出している（クレーガー）。5世紀中ごろにティグリスの流れが変わって町は二つに分かれ、6世紀には洪水で衰えた（クレーガー）。この街区も6世紀ののち、ティグリスの洪水のために捨てられた（CRAST）。いずれも旅より後のこと。', S2.kroger, '5〜6世紀');
        vLore('finds', spot(22, 8), '土の中から出たもの', 'CRASTによれば、たくさんの硬貨が地層の年代を決める手がかりになった。土器には呪文を書いた鉢（呪文鉢）や、泥しょうを盛り上げて飾った大きな卵形の壺があり、ガラスは4〜5世紀のもので、イラン製・輸入品・その模倣品があった。街区の北西にはガラスと土器の窯があった。シンプソンは、ここから出た小さな玉の多くがガラス製で、径1.5 mmほどのものもあると紹介している。多くは旅より後の時代のもので、窯の年代とこの地図の窯の形は推定。', S2.crast, '4〜5世紀ほか');
        vLore('where', spot(80, 24), 'この地図について', vScope, S2.crast, '推定');
        talker(VZD, 'brick', '煉瓦作り バル・シャバ（創作）', 'pattig', spot(36, 43),
          '川の泥に刻んだ藁をまぜて、型に詰めて、日に干す。この城壁も、こうして作った煉瓦の山さ。',
          [['焼かないの？', '城壁は日干しだよ。焼くには薪がたくさんいる。焼いた煉瓦は、大事な建物にしか使わないと聞く。'],
           ['城壁はどのくらい厚いの？', '大人の歩幅で十四、五歩はある。上を荷車が通れるほどだ。']],
          {sex: 'm', skin: '#8f6446', hair: '#2a1c12', hairStyle: 'short', beard: 'full', tunic: '#a8916a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['basket']});
        talker(VZD, 'well', '水を汲む女 マルタ（創作）', 'pattig', spot(51, 44),
          '新しい町だから、まだ家より空き地のほうが多いの。でも井戸とかまどは、どこよりも先にできたわ。',
          [['この水はどこから？', '掘ればすぐ水が出るの。川が近いから。汚れた水は溝に流して、外へ出すのよ。'],
           ['何を焼いているの？', '平たいパンよ。かまどの内側の壁に貼りつけて焼くの。']],
          {sex: 'f', skin: '#a8785a', hair: '#1e140e', hairStyle: 'long', beard: 'none', tunic: '#8a6a5a', len: 'ankle', belt: '#5a3e26', mantle: {style: 'palla', color: '#5e4a3a'}, head: 'none', props: ['jar']});
        talker(VZD, 'merchant', '布商人 ヤアコーヴ（創作）', 'pattig', spot(44, 29),
          'わしらはこの町をマーホーゼーと呼ぶ。王の名をつけた町だが、住んでいるのはアラム語を話す者がほとんどだよ。',
          [['何を売っているの？', '亜麻と羊毛の布だ。上流の村から舟で来る。'],
           ['キリスト教徒もいるの？', 'いるとも。ユダヤ人も、キリスト教徒も、火を拝むペルシアの役人も、同じ大通りを歩く。']],
          {sex: 'm', skin: '#a07050', hair: '#2a1c12', hairStyle: 'short', beard: 'full', tunic: '#d8ccb0', len: 'ankle', belt: '#6b4a2a', mantle: {style: 'diag', color: '#4a5a7a'}, head: 'none', props: []});
        challenger({
          id: 'veh_scribe', name: 'サトラップの書記 ミフルボード（創作）', role: 'ヴェー・アルダシールのサトラップに仕える書記（創作の人物）', city: 'ctesiphon', sprite: 'sasanian_scholar', portrait: 'sasanian', rank: 'I', level: 18,
          label: '新しい町の試問', accolade: 'ヴェー・アルダシールの町割り', type: '宮廷の記録', playerType: '伝承', theme: '町の創建・城壁・碑文',
          look: {sex: 'm', skin: '#a07050', hair: '#1e140e', hairStyle: 'short', beard: 'full', tunic: '#e0d6c0', len: 'ankle', belt: '#7a5a3a', mantle: {style: 'diag', color: '#6a4a6a'}, head: 'none', props: []},
          intro: '新しい町を歩くよそ者には、少し尋ねることにしている。',
          stance: '町の創建、城壁の造り、碑文に残る名を、発掘の記述と研究の記述から確かめる。',
          evidence: 'イラン百科事典の「Ctesiphon」（クレーガー）と「Beh-Ardašīr」（モロニー）は町の創建と名、シャープール1世の碑文の記述を、トリノ考古学調査センター（CRAST）は城壁の発掘を伝える。',
          sources: [S2.morony, S2.crast],
          questions: [
            {src: 0, q: 'アルダシール1世がティグリスの西岸にこの町を建てたのは、いつごろか？', choices: ['230年ごろ', '前311年ごろ', '410年ごろ'], answer: 0, hint: 'サーサーン朝を開いた王の時代です。',
             explanation: 'モロニーとクレーガーによれば、アルダシール1世は230年ごろ、クテシフォンの向かいにこの町を建てた。ペルシア語ではヴェー・アルダシール、シリア語ではコーヘーと呼ばれた。', label: 'Morony, “Beh-Ardašīr”', speech: '先の王が、古いセレウキアの向かいに建てられたのだ。'},
            {src: 1, q: '発掘された城壁の厚さは？', choices: ['約10 m', '約3 m', '約25 m'], answer: 0, hint: '日干し煉瓦を厚く積んだ壁です。',
             explanation: 'CRASTによれば、城壁は日干し煉瓦で厚さ10 m。長さ約30〜35 mのまっすぐな区間をつなぎ、つなぎ目を細長い半円形の塔が隠している。', label: 'CRAST, “Veh-Ardashir”', speech: '煉瓦職人たちが、何年もかけて積んでいる。'},
            {src: 0, q: 'シャープール1世の碑文（カアバ・イェ・ザルドシュト）に名の出る、ヴェー・アルダシールのサトラップは？', choices: ['ラスタク', 'カルティール', 'パッティーグ'], answer: 0, hint: 'わたしの主人です。',
             explanation: 'モロニーによれば、ナクシェ・ロスタムのカアバ・イェ・ザルドシュトに刻まれたシャープール1世の碑文は、ヴェー・アルダシールのサトラップ、ラスタクの名を挙げる。', label: 'Morony, “Beh-Ardašīr”', speech: '主人の名は、王の碑文にも刻まれている。'}],
          scene: {opening: '大通りの交わる角で、書板を抱えた男がこちらを見た。\n\n「サトラップの役所の書記、ミフルボードだ。新しい町を歩くよそ者には、少し尋ねることにしている。」',
            choices: [{id: 'write', label: '何を書いているの？', reply: '区画と、そこに建った家の数だ。王の町は、まだ半分も埋まっていない。', trust: 2},
              {id: 'king', label: 'この町は誰が建てたの？', reply: '先の王アルダシール陛下だ。古いセレウキアの向かいにな。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。町の始まり、城壁、そして碑文に残る名だ。', trust: 1}],
            closing: '答えられたら、役所の地図を少し見せよう。'}
        }, VZD, spot(69, 21));
        // the hook: the ground, the wall with its towers, the fields outside, the first houses, the shops, wells, ovens,
        // drains, the kiln and the brickyard, and the city round about (the line of the wall and everything built are estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[VZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, WD = h.we.wood, FO = h.we.foliage, WA = h.we.water;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = MB) => e.box(x, y0, z, w, ht, d, c, m);
          const ccw = (p) => { let a = 0; for (let i = 0; i < p.length; i++) { const [x0, z0] = p[i], [x1, z1] = p[(i + 1) % p.length]; a += x0 * z1 - x1 * z0; } return a < 0 ? p.slice().reverse() : p; };
          const poly = (p, y0, y1, c, m = MB) => e.prism(ccw(p), y0, y1, c, m);
          const mud = [St('#a99071'), St('#9e8668'), St('#b39b79'), St('#a48b6b')], top = St('#9a8262'), dark = St('#2c241c'), dark2 = St('#3a3026');
          const wood = St('#7a5a3a'), reed = St('#c8b07a'), water = St('#4f6a6e'), ground = St('#bda985'), ground2 = St('#b5a07c'), clay = St('#8a5a3c'), ash = St('#5a4c40');
          const fields = [St('#7d8a4c'), St('#8f9a58'), St('#a29a62'), St('#6f7d44')], greens = [St('#5f7a3e'), St('#3f5a2e')], brick = St('#b49a72'), brick2 = St('#a58a63');
          const G = VZD.grid, open = (x, y) => G[y] && G[y][x] === '.';
          const face = (x, y, dx, dy, y0, y1, hw, c) => {
            if (dx) { const X = x + dx * .502; e.quad([X, y0, y - hw], [X, y0, y + hw], [X, y1, y + hw], [X, y1, y - hw], c, PL, [x, (y0 + y1) / 2, y]); }
            else { const Z = y + dy * .502; e.quad([x - hw, y0, Z], [x + hw, y0, Z], [x + hw, y1, Z], [x - hw, y1, Z], c, PL, [x, (y0 + y1) / 2, y]); }
          };
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .12 * s, 6), 0, 4.4 * s, wood, WD); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 4.4 * s, z], [x + Math.cos(a) * 2.0 * s, 3.7 * s, z + Math.sin(a) * 2.0 * s], [x + Math.cos(a + .3) * 2.0 * s, 3.8 * s, z + Math.sin(a + .3) * 2.0 * s], [x, 4.4 * s, z], greens[k % 2], FO, [x, 0, z]); } };
          const WH = 5.5, step = 16 / RC, phMid = Math.atan2(42.1 - CZ, 24.7 - CX);
          const P = (ph, r) => [CX + Math.cos(ph) * r, CZ + Math.sin(ph) * r];
          // the ground inside and the fields outside the wall (outside: estimates)
          e.quad([-260, -.03, -260], [340, -.03, -260], [340, -.03, 300], [-260, -.03, 300], ground, EA, [40, -5, 30]);
          // the streets were of beaten earth, not paved: the floor of the map is covered with earth, a little darker on the two
          // main roads (their widths: estimates)
          e.quad([-.5, .02, -.5], [VW - .5, .02, -.5], [VW - .5, .02, VH - .5], [-.5, .02, VH - .5], ground, EA, [40, -5, 30]);
          e.quad([10, .028, 29.5], [VW - .5, .028, 29.5], [VW - .5, .028, 33.5], [10, .028, 33.5], ground2, EA, [40, -5, 31]);
          e.quad([57.5, .028, -.5], [60.5, .028, -.5], [60.5, .028, 62], [57.5, .028, 62], ground2, EA, [59, -5, 30]);
          e.quad([CX + Math.cos(phMid - .2) * (RC + 2.4), .034, CZ + Math.sin(phMid - .2) * (RC + 2.4)], [CX + Math.cos(phMid + .2) * (RC + 2.4), .034, CZ + Math.sin(phMid + .2) * (RC + 2.4)],
            [CX + Math.cos(phMid + .2) * (RC + 11), .034, CZ + Math.sin(phMid + .2) * (RC + 11)], [CX + Math.cos(phMid - .2) * (RC + 11), .034, CZ + Math.sin(phMid - .2) * (RC + 11)], ground2, EA, [CX + Math.cos(phMid) * RC, -5, CZ + Math.sin(phMid) * RC]);
          for (let i = 0; i < 70; i++) {   // strips of fields beyond the wall, along its line
            const ph = phMid - .084 + (i % 14) * .012, r0 = RC + 11 + Math.floor(i / 14) * 18;
            const p = [[CX + Math.cos(ph) * r0, CZ + Math.sin(ph) * r0], [CX + Math.cos(ph + .011) * r0, CZ + Math.sin(ph + .011) * r0], [CX + Math.cos(ph + .011) * (r0 + 16), CZ + Math.sin(ph + .011) * (r0 + 16)], [CX + Math.cos(ph) * (r0 + 16), CZ + Math.sin(ph) * (r0 + 16)]];
            e.quad([p[0][0], .04, p[0][1]], [p[1][0], .04, p[1][1]], [p[2][0], .04, p[2][1]], [p[3][0], .04, p[3][1]], fields[Math.floor(hash(i, 3) * 4)], EA, [p[0][0], -3, p[0][1]]);
          }
          for (let i = 0; i < 40; i++) { const ph = phMid - .1 + hash(i, 7) * .2, r = RC + 14 + hash(i, 8) * 70; palm(CX + Math.cos(ph) * r, CZ + Math.sin(ph) * r, .9 + hash(i, 9) * .3); }
          // the wall: straight stretches of 16 tiles (32 m) on the circle, 5 tiles (10 m) thick, 5.5 tiles (11 m) high (height:
          // estimate); at each joint an elongated half-round tower on the outer face (its size: estimate)
          for (let k = -18; k <= 18; k++) {
            const a = phMid + k * step, b = a + step, c = mud[(k + 40) % 4];
            poly([P(a, RC + 2.5), P(b, RC + 2.5), P(b, RC - 2.5), P(a, RC - 2.5)], 0, WH, c);
            poly([P(a, RC + 2.5), P(b, RC + 2.5), P(b, RC + 1.9), P(a, RC + 1.9)], WH, WH + .7, c);    // a breastwork on the outer edge (estimate)
            // the tower at the joint a: two straight sides 2 tiles out, then a half circle of 2.4 tiles
            const t = [Math.cos(a + Math.PI / 2), Math.sin(a + Math.PI / 2)], o = [Math.cos(a), Math.sin(a)], base = P(a, RC);
            const pts = [];
            pts.push([base[0] - t[0] * 2.4, base[1] - t[1] * 2.4]);
            pts.push([base[0] - t[0] * 2.4 + o[0] * 4.5, base[1] - t[1] * 2.4 + o[1] * 4.5]);
            for (let j = 1; j < 10; j++) { const q = Math.PI * j / 10, u = -Math.cos(q) * 2.4, v = Math.sin(q) * 2.4; pts.push([base[0] + o[0] * 4.5 + t[0] * u + o[0] * v, base[1] + o[1] * 4.5 + t[1] * u + o[1] * v]); }
            pts.push([base[0] + t[0] * 2.4 + o[0] * 4.5, base[1] + t[1] * 2.4 + o[1] * 4.5]);
            pts.push([base[0] + t[0] * 2.4, base[1] + t[1] * 2.4]);
            poly(pts, 0, WH + 1.2, mud[(k + 41) % 4]);
          }
          // drains along the main roads and from the wells (estimates)
          const drain = (x0, z0, x1, z1) => { const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz) || 1, nx = -dz / L * .07, nz = dx / L * .07;
            e.quad([x0 - nx, .05, z0 - nz], [x1 - nx, .05, z1 - nz], [x1 + nx, .05, z1 + nz], [x0 + nx, .05, z0 + nz], St('#7a6850'), EA, [x0, -1, z0]); };
          drain(20, 33.45, 83.5, 33.45); drain(60.45, 0, 60.45, 58);
          // the buildings
          for (const b of VB) {
            if (b.kind === 'shop') {
              const c = mud[Math.floor(hash(b.x0, b.y0) * 4)];
              for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) box(x, 0, y, 1.0, 1.6, 1.0, c);
              const fy = b.face > 0 ? b.y1 : b.y0, dy = b.face;
              face(b.x0 + .5, fy, 0, dy, 0, 1.25, .55, dark);                                                     // the open front
              for (const s of [0, 1]) box(b.x0 + s, 1.25, fy + dy * .9, .06, .06, .8, wood);
              box(b.x0 + .5, 1.3, fy + dy * .85, 2.1, .05, .9, [reed, St('#b5651d'), St('#d8ccb0')][Math.floor(hash(b.x0, 7) * 3)], PL);   // a shade of matting
              for (const s of [-.8, .8]) box(b.x0 + .5 + s, 0, fy + dy * 1.25, .06, 1.3, .06, wood);
              continue;
            }
            const H0 = b.h;
            for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) {
              if (!(G[y] && G[y][x] === 'L')) continue;
              const ht = b.kind === 'rising' ? .5 + hash(x, y) * 1.1 : H0 + ((x - b.x0) % 4 === 0 ? .05 : 0);
              box(x, 0, y, 1.0, ht, 1.0, mud[Math.floor(hash(b.x0 + x, b.y0) * 4)]);
              if (b.kind !== 'rising') { box(x, ht, y, 1.0, .08, 1.0, top, EA); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (open(x + dx, y + dy) && hash(x * 3 + dx, y * 5 + dy) < .12) face(x, y, dx, dy, ht - .8, ht - .55, .14, dark2); }
            }
            const [dx0, dy0, side] = b.door;
            if (b.kind !== 'rising') { const fy = side === 's' ? dy0 + .5 : dy0 - .5; for (const s of [-1, 1]) box(dx0 + s * .62, 0, fy - (side === 's' ? 1 : -1), .24, H0 + .25, 2.0, mud[2]); }
            if (b.kind === 'iwan') {   // the iwan: a vaulted hall at the north of the court, open to the south (size and form: estimates)
              const z0 = 8.5, z1 = 11.5, zc = 10, cxw = 69.5, hw = 1.0;
              for (const x of [68, 71]) box(x, 0, zc, 1.0, 3.0, z1 - z0, mud[1]);
              box(cxw, 2.9, zc, 4.0, .75, z1 - z0, mud[0]); box(cxw, 3.65, zc, 4.0, .08, z1 - z0, top, EA);
              for (let j = 0; j < 12; j++) { const q0 = Math.PI * j / 12, q1 = Math.PI * (j + 1) / 12;   // the spandrels above the arch
                e.quad([cxw - Math.cos(q0) * hw, 1.9 + Math.sin(q0) * hw, z1], [cxw - Math.cos(q1) * hw, 1.9 + Math.sin(q1) * hw, z1], [cxw - Math.cos(q1) * hw, 2.95, z1], [cxw - Math.cos(q0) * hw, 2.95, z1], mud[0], MB, [cxw, 2.5, z1 - 1]); }
              for (let j = 0; j < 12; j++) { const q0 = Math.PI * j / 12, q1 = Math.PI * (j + 1) / 12;   // the vault seen from below
                e.quad([cxw - Math.cos(q0) * hw, 1.9 + Math.sin(q0) * hw, z0], [cxw - Math.cos(q1) * hw, 1.9 + Math.sin(q1) * hw, z0], [cxw - Math.cos(q1) * hw, 1.9 + Math.sin(q1) * hw, z1], [cxw - Math.cos(q0) * hw, 1.9 + Math.sin(q0) * hw, z1], mud[3], MB, [cxw, 4, zc]); }
            }
            if (b.kind === 'rising') {   // a ladder of poles
              box(b.x0 + 3, 0, b.y0 + .5, .06, 2.0, .06, wood); box(b.x0 + 3.4, 0, b.y0 + .5, .06, 2.0, .06, wood);
            }
          }
          // wells, ovens, the kiln and the brickyard
          for (const [k, kind] of vSpecial) {
            const [x, y] = k.split(',').map(Number);
            if (kind === 'well') {
              poly(xi(x, y, .48, 12), 0, .55, mud[1]); poly(xi(x, y, .34, 12), .55, .56, water, WA);
              for (const s of [-1, 1]) box(x + s * .5, 0, y, .08, 1.6, .08, wood); box(x, 1.6, y, 1.15, .08, .1, wood);
            } else if (kind === 'oven') {
              e.prism(xi(x, y, .38, 12), 0, .75, clay, MB); e.prism(xi(x, y, .26, 12), .75, .77, ash, EA);
              box(x, 0, y + .45, .5, .35, .3, mud[2]);
            } else if (kind === 'kiln') {
              if (!(x === 18 && y === 5)) continue;
              e.prism(xi(18, 5, 1.35, 18), 0, 1.3, clay, MB); e.prism(xi(18, 5, 1.0, 18), 1.3, 1.9, St('#7c5036'), MB); e.prism(xi(18, 5, .35, 10), 1.9, 2.05, ash, EA);
              face(18, 5, 0, 1, 0, .55, .3, dark); face(18, 5.95, 0, 1, 0, .5, .25, dark);
              for (let j = 0; j < 6; j++) e.prism(xi(16.2 + j * .3, 7.1 + (j % 2) * .25, .14, 8), 0, .32, St('#b07b50'), MB);   // pots set out to dry
            } else if (kind === 'stack') {
              for (let j = 0; j < 5; j++) box(x, j * .16, y + (j % 2) * .08, .85, .15, .7, j % 2 ? brick : brick2);
            } else if (kind === 'bricks') {
              for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) box(x - .3 + i * .6, 0, y - .32 + j * .32, .5, .12, .26, (i + j) % 2 ? brick : brick2);
            }
          }
          // the city round the quarter: low houses to the north and east, thinning out (inside the wall; estimates)
          for (let i = 0; i < 420; i++) {
            const x = -40 + hash(i, 31) * 260, zq = -150 + hash(i, 32) * 230;
            if (x > -2 && x < VW + 1 && zq > -2 && zq < VH + 1) continue;
            if (sOf(x, zq) < 8) continue;
            const w = 3 + hash(i, 33) * 6, d = 3 + hash(i, 34) * 6, ht = 1.5 + hash(i, 35) * 1.4, toward = Math.min(1, Math.max(0, ((x - 42) * .574 + (32 - zq) * .819) / 150));
            if (hash(i, 36) > .25 + .6 * toward) continue;   // fewer houses near the new quarter, more towards the centre of the city
            box(x, 0, zq, w, ht, d, mud[Math.floor(hash(i, 37) * 4)]); box(x, ht, zq, w, .08, d, top, EA);
          }
          for (let i = 0; i < 30; i++) { const x = -20 + hash(i, 41) * 200, zq = -100 + hash(i, 42) * 180; if (!(x > -2 && x < VW + 1 && zq > -2 && zq < VH + 1) && sOf(x, zq) > 8) palm(x, zq, .9); }
          for (const [x, z] of [[26, 2], [55, 4], [12, 14], [80, 4], [79, 62]]) if (G[Math.round(z)] && G[Math.round(z)][Math.round(x)] === '.') palm(x + .3, z + .3, .85);
        };
        // the crowd: walkers on the two main roads, women with jars at the wells, bakers at the ovens, brickmakers, builders
        // at the house going up, buyers before the shops (all estimates)
        {
          let seed = 171; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const taken = () => new Set([...VZD.furniture, ...VZD.npcs, ...VZD.districtDoors].map(o => o.x + ',' + o.y));
          const T = taken(), free = (x, y) => vFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, hd) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'v' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .4 + rnd() * .2, ph: rnd() * 2, h: hd || 0, k: 1}); };
          for (let i = 0; i < 12; i++) { const y = 30 + Math.floor(rnd() * 4), x0 = 18 + Math.floor(rnd() * 50), x1 = x0 + 6 + Math.floor(rnd() * 12); if (x1 < VW - 2 && line(x0, y, x1, y)) add(town(pick([[], [], ['basket'], ['jar'], ['sack']])), x0, y, x1, y); }
          for (const x of [58, 59, 60]) for (let i = 0; i < 2; i++) { const y0 = 2 + Math.floor(rnd() * 40), y1 = y0 + 5 + Math.floor(rnd() * 10); if (line(x, y0, x, y1)) add(town(pick([[], ['basket'], ['sack']])), x, y0, x, y1); }
          for (const [k, kind] of vSpecial) { const [x, y] = k.split(',').map(Number);
            if (kind === 'well' && free(x, y + 1)) add(town(['jar'], 'f'), x, y + 1, x, y + 1, 0);
            if (kind === 'oven' && free(x + 1, y)) add(town([], 'f'), x + 1, y, x + 1, y, -Math.PI / 2); }
          for (const [x, y] of [[32, 43], [35, 45], [38, 47], [40, 49]]) if (free(x, y)) add(town(['basket'], 'm'), x, y, x, y, rnd() * 6);
          for (const [x, y] of [[43, 16], [52, 17], [47, 21]]) if (free(x, y)) add(town(pick([['basket'], []]), 'm'), x, y, x, y, rnd() * 6);
          for (const b of VB) if (b.kind === 'shop' && rnd() < .5) { const y = b.face > 0 ? b.y1 + 1 : b.y0 - 1; if (free(b.x0, y)) add(town(pick([[], ['basket']])), b.x0, y, b.x0, y, b.face > 0 ? Math.PI : 0); }
          VZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a gap in the south wall of the city map (3, 9) opens this quarter
        window.mhVehLate = () => {
          const C = OVERWORLD_ZONES.ctesiphon; if (!C || VZD.__door) return; VZD.__door = true;
          const r = C.grid[9]; if (r && r[3] !== ':') C.grid[9] = r.slice(0, 3) + ':' + r.slice(4);
          (C.districtDoors = C.districtDoors || []).push({x: 3, y: 9, target: VZ, title: 'ヴェー・アルダシールの南西の街区', label: '南の城壁ぞいの街区へ入る', spawn: {x: 82, y: 31}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhVeh) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhVehLate(); } catch (err) { console.error(err); } return r; };
            f.__mhVeh = true; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhVehLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(VZ);
      }
    }
    /*mh-veh-ardashir-end*/
    /*mh-ctesiphon-east*/
    {
      // ===== 2026-12-13 (18): the east bank of Ctesiphon — the landing on the Tigris and the river gate of the city wall,
      // walked at 2 m a tile. From the sources (read in the search results of the Encyclopaedia Iranica and the Metropolitan
      // Museum, 2026-12-13): Strabo (16.1.16) says the Arsacids founded Ctesiphon as a camp for their troops so as not to
      // quarter them in Greek Seleucia, Pliny (NH 6.122) that it was founded to draw people away from Seleucia; it was the
      // winter residence of the Arsacid kings from Mithradates I to 224; according to Ammianus (23.6.23) the city was enlarged
      // by immigration under Pacorus I about 39 BC and the same king built the walls (other sources put the walls somewhat
      // later); Trajan took the city in 116, Septimius Severus in 198 after hard fighting, sacked it and carried off part of
      // the people (Dio 75.9), and after the Romans withdrew the walls were rebuilt; Parthian Ctesiphon is tentatively placed
      // on the east bank opposite Seleucia, several km north of the Ayvān-e Kesrā, at a site now cut by a loop of the Tigris
      // and not yet systematically explored (all Kröger, "Ctesiphon"); Ardashir I was crowned in the city in 226 (the Met,
      // "Ctesiphon"). Nothing is known of the line, thickness, height, towers or gates of the wall, of the river front or of
      // a landing there: the shore, the width of the river (about 200 m), the wall (sun-dried brick after the excavated wall
      // of Veh-Ardashir, 10 m thick, 10 m high), its towers and gate, the jetties, sheds, houses, boats and people are
      // estimates. The ferry crosses to the existing landing on the west bank (v13_ctes_river).
      const EZ = 'ctesiphon_east_bank', CTZ = OVERWORLD_ZONES.ctesiphon;
      if (CTZ && !INTERIOR_ZONES[EZ]) {
        const S3 = {
          kroger: {url: 'https://iranicaonline.org/articles/ctesiphon', title: 'J. Kröger, “Ctesiphon”, Encyclopaedia Iranica VI/4 (1993), pp. 446–448'},
          met: {url: 'https://www.metmuseum.org/essays/ctesiphon', title: 'The Metropolitan Museum of Art, “Ctesiphon” (essay, Heilbrunn Timeline of Art History)'}
        };
        const EW = 84, EH = 60;
        const shore = (y) => 17.5 + Math.sin(y * .13) * 1.6 + Math.sin(y * .37 + 1) * .6;   // the water's edge (estimate)
        const WX0 = 40, WX1 = 44, WH = 5, GATE = [27, 30];   // the wall 5 tiles (10 m) thick and high; the passage of the gate 4 tiles (8 m) wide (estimates)
        const TOWERS = [7, 21, 37, 52];                        // towers on the river face (their places and size: estimates)
        const eSpecial = new Map(), EB = [];
        const eGrid = (() => {
          const g = [];
          for (let y = 0; y < EH; y++) { const r = []; for (let x = 0; x < EW; x++) r.push(x < shore(y) ? '~' : (x >= WX0 && x <= WX1 && !(y >= GATE[0] && y <= GATE[1])) ? 'L' : '.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          // two timber jetties: the ferry in the middle, the cargo boats to the north (estimates)
          for (let x = 8; x < 22; x++) for (const y of [28, 29]) if (g[y][x] === '~') set(x, y, '.');
          for (let x = 11; x < 22; x++) for (const y of [13, 14]) if (g[y][x] === '~') set(x, y, '.');
          // the towers on the outer face and the two towers of the gate
          for (const t of TOWERS) for (let y = t - 1; y <= t + 1; y++) for (const x of [38, 39]) set(x, y, 'L');
          for (const y0 of [24, 31]) for (let y = y0; y <= y0 + 2; y++) for (const x of [37, 38, 39]) set(x, y, 'L');
          // two long sheds open to the river (estimates)
          for (let y = 3; y <= 11; y++) for (let x = 30; x <= 35; x++) set(x, y, 'L');
          for (let y = 41; y <= 51; y++) for (let x = 30; x <= 35; x++) set(x, y, 'L');
          EB.push({kind: 'shed', x0: 30, y0: 3, x1: 35, y1: 11}, {kind: 'shed', x0: 30, y0: 41, x1: 35, y1: 51});
          // goods on the landing: jars, sacks, bales and timber (estimates)
          const spec = (x, y, kind) => { if (g[y] && g[y][x] === '.') { set(x, y, 'L'); eSpecial.set(x + ',' + y, kind); } };
          for (const [x, y, k] of [[23, 11, 'jars'], [24, 11, 'jars'], [23, 16, 'sacks'], [24, 16, 'sacks'], [25, 17, 'bales'], [28, 5, 'jars'], [28, 9, 'sacks'],
                                   [28, 44, 'bales'], [28, 48, 'jars'], [28, 49, 'jars'], [25, 38, 'timber'], [26, 38, 'timber'], [35, 22, 'sacks'], [35, 35, 'jars']]) spec(x, y, k);
          // courtyard houses inside the wall, rooms two tiles deep round an open court, one way in (estimates)
          const house = (x0, y0, x1, y1, door, h) => {
            for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (x <= x0 + 1 || x >= x1 - 1 || y <= y0 + 1 || y >= y1 - 1) set(x, y, 'L');
            const [dx, dy, side] = door; for (const k of [0, 1]) set(dx, side === 's' ? dy - k : dy + k, '.');
            EB.push({kind: 'house', x0, y0, x1, y1, door, h});
          };
          house(48, 14, 58, 24, [53, 24, 's'], 2.1); house(61, 16, 71, 24, [66, 24, 's'], 1.9); house(74, 13, 82, 24, [78, 24, 's'], 2.2);
          house(48, 33, 57, 42, [52, 33, 'n'], 2.0); house(60, 33, 70, 44, [65, 33, 'n'], 2.3); house(73, 33, 82, 41, [77, 33, 'n'], 1.9);
          house(48, 2, 56, 10, [52, 10, 's'], 1.8); house(62, 47, 72, 56, [67, 47, 'n'], 2.0);
          spec(60, 49, 'well'); spec(58, 49, 'oven'); spec(76, 48, 'well');
          return g.map(r => r.join(''));
        })();
        const eFree = (x, y) => eGrid[y] && eGrid[y][x] === '.';
        const eScope = 'クテシフォン東岸のティグリスの荷揚げ場と、川の門のある城壁を、1マス2 mで描いた推定図です。パルティアの王パコロス1世が城壁を築いたこと（アンミアヌス・マルケリヌス）、198年にセプティミウス・セウェルスが町を攻め落とし、そのあと城壁が築き直されたこと（クレーガー）は史料によります。パルティア時代の市街はまだ系統的に調べられていないため、川岸の線、川幅（約200 m）、城壁の厚さ（10 m）と高さ、塔と門の形と間隔、桟橋・倉・家の形と場所、舟の数、人物はすべて推定です。城壁を日干し煉瓦で描いたのも、対岸のヴェー・アルダシールの城壁（発掘で日干し煉瓦と分かっている）にならった推定です。';
        // the boats: moored at the jetties, the ferry going to the far bank and back, boats going up and down the river (estimates)
        const fleet = [
          {id: 'e0', x: 15.2, z: 11.75, h: 0, len: 6, kind: 'river', sail: 'furled', col: '#6b5a44'},
          {id: 'e1', x: 16.4, z: 15.25, h: Math.PI, len: 5.4, kind: 'river', sail: 'furled', col: '#5a4636'},
          {id: 'e2', x: 13.0, z: 27.15, h: 0, len: 3.2, kind: 'boat', sail: 'none', col: '#7a5a3a'},
          {id: 'e3', len: 3.6, kind: 'boat', sail: 'none', col: '#6b5a44', path: [[7.0, 28.5], [-20, 26.5], [-60, 24.5], [-90, 24]], v: .32, ph: .15},
          {id: 'e4', len: 6.5, kind: 'river', sail: 'none', col: '#5a4636', path: [[4, -80], [5, 20], [3.5, 140]], v: .45, ph: .35},
          {id: 'e5', len: 7.2, kind: 'river', sail: 'set', col: '#6b5a44', top: '#d8cdb4', path: [[-48, 150], [-44, 30], [-50, -90]], v: .4, ph: .7},
          {id: 'e6', len: 3, kind: 'boat', sail: 'none', col: '#7a3b2a', path: [[-25, 130], [-22, 40], [-30, -70]], v: .55, ph: .1}];
        const EZD = {id: EZ, parentZone: 'ctesiphon', parentCity: 'ctesiphon', cityNodeId: 'ctesiphon', indoor: true, isDistrictRoom: true, interiorKind: 'quarter', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'クテシフォン — 東岸の荷揚げ場と城壁', shortTitle: 'クテシフォン — 東岸の荷揚げ場と城壁', sub: '史料の記述にもとづく推定図（1マス2 m）', badgeType: 'クテシフォン東岸', theme: CTZ.theme || 'mesopotamia',
          grid: eGrid, spawn: {x: 82, y: 28}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'sasanian', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#b49a74', wall2: '#a68c68', band: '#7a6248', floor: '#bba886', floor2: '#b19d7b'}, districtDoors: [], crowdR: 30, crowdMax: 40,
          seaSheet: {level: -.05, depthPerTile: .07, extend: 420, colors: {shallow: '#8c8a66', deep: '#4f665c', foam: .25}}, fleet,
          hint: '東の端（町の通り）から入ります。西へ進むと川の門をくぐって荷揚げ場に出ます。真ん中の桟橋の先から、渡し舟で西岸の荷揚げ場へ渡れます。東の端からクテシフォンの街の図へ戻れます。',
          siteScope: eScope, historyNote: eScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[EZ] = EZD;
        const back = () => { const C = OVERWORLD_ZONES.ctesiphon; return C && C.grid[9] && C.grid[9][11] && !'RW#~LFBCTHM'.includes(C.grid[9][11]) ? {x: 11, y: 9} : (C ? C.spawn : {x: 11, y: 5}); };
        for (const y of [27, 28, 29, 30]) EZD.districtDoors.push({x: EW - 1, y, target: 'ctesiphon', title: 'クテシフォン — ティグリス両岸の街', label: '町の通りを東へ、町の中心へ', get spawn() { return back(); }});
        for (const y of [28, 29]) EZD.districtDoors.push({x: 8, y, target: 'v13_ctes_river', title: 'ティグリスの荷揚げ場', label: '渡し舟で西岸の荷揚げ場へ', spawn: {x: 11, y: 5}});
        // places for records and people: the nearest open tile to (x, y), not on a door or another thing
        const used = new Set(EZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let y = GATE[0]; y <= GATE[1]; y++) for (let x = WX0; x <= WX1; x++) used.add(x + ',' + y);   // the passage of the gate stays open
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < EH - 1; y++) for (let x = 1; x < EW - 1; x++) {
            if (!eFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => eFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const eLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(EZD, key, x, y, 'stoneblock', title, text, src, period); };
        eLore('origin', spot(26, 25), '兵の宿営から、王の冬の都へ', 'イラン百科事典のクレーガー（「Ctesiphon」）によれば、ストラボン（16.1.16）は、アルサケス朝の王たちがギリシア人の町セレウキアに兵を入れるのをよしとせず、その向かいに軍の宿営としてクテシフォンを建てたと伝える。一方プリニウス（『博物誌』6.122）は、セレウキアから住民を引き離すために建てたと記す。ミトラダテス1世（前171〜138年ごろ）から224年まで、ここはアルサケス朝の王の冬の住まいだった。', S3.kroger, '前2世紀〜後3世紀');
        eLore('pacorus', spot(36, 20), 'パコロスの城壁', 'クレーガーによれば、アンミアヌス・マルケリヌス（23.6.23）は、前39年ごろパコロス1世のもとで移り住む人々によって町が大きくなり、同じ王が城壁を築いたと伝える。ただし、城壁はもう少しあとに築かれたとする史料もある。この地図の城壁の厚さ・高さ・塔・門の形は推定である。', S3.kroger, '前1世紀');
        eLore('severus', spot(36, 36), '三度目の陥落と、積み直された壁', 'クレーガーによれば、ローマ人はくり返しこの町を取った。トラヤヌスは116年に町を取り、セプティミウス・セウェルスは198年、激しい戦いののちに町を攻め落として略奪し、住民の一部を強制的に連れ去った（カッシウス・ディオ 75.9）。これが三度目の陥落である。ローマ軍が退いたあと、城壁は築き直された。アッダーが旅をした3世紀中葉は、この積み直しから60年ほどのちにあたる。', S3.kroger, '116〜198年');
        eLore('coronation', spot(60, 26), 'アルダシールの戴冠', 'メトロポリタン美術館の解説によれば、224年にアルタバヌス（4世とも5世とも数える）が敗れてクテシフォンのパルティア支配は終わり、サーサーン朝の王アルダシール1世が226年にこの町で戴冠した。町はサーサーン朝の都・戴冠の町となり、ティグリスの両岸に市街と郊外の広がる大都市になった。', S3.met, '224〜226年');
        eLore('lost', spot(24, 50), 'まだ掘られていない町', 'クレーガーによれば、パルティア時代のクテシフォンは、セレウキアの向かいのティグリス東岸、ターク・イ・キスラー（アイヴァーネ・キスラー）から数km北の、いまは川の屈曲に二分された場所にあったと推定されているが、系統的な調査はまだない。だから、この川岸と城壁の姿は史料の記述をもとにした推定である。', S3.kroger, '現代の調査');
        eLore('where', spot(80, 25), 'この地図について', eScope, S3.kroger, '推定');
        talker(EZD, 'ferry', '渡し守 ザビーナー（創作）', 'pattig', spot(14, 29),
          '向こうに見える壁がヴェー・アルダシールだ。先の王が建てた新しい町さ。渡るなら乗っていきな。',
          [['どこから来た舟が多い？', '上流の村からは、皮を張った丸い舟が来る。ユーフラテスからは、王の運河を通って来る舟もある。'],
           ['川の流れは速い？', '春の増水のころは速い。いまは穏やかだ。それでも舳先を少し上流に向けて漕ぐんだよ。']],
          {sex: 'm', skin: '#8f6446', hair: '#2a1c12', hairStyle: 'short', beard: 'full', tunic: '#a8916a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: []});
        talker(EZD, 'porter', '荷担ぎ ハニナ（創作）', 'pattig', spot(26, 14),
          'この壁は、ローマ人に破られたあとで積み直したものだと、じいさんから聞いたよ。',
          [['ローマ人が来たの？', 'じいさんが子どものころだ。セウェルスという皇帝が攻めてきて、町を荒らし、大勢を連れていったそうだ。'],
           ['何を運んでいるの？', '大麦と、なつめやしと、上流の羊毛さ。王の町だから、荷はいつも多い。']],
          {sex: 'm', skin: '#9a6a4a', hair: '#1e140e', hairStyle: 'short', beard: 'short', tunic: '#b8a07a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['sack']});
        talker(EZD, 'quffa', '皮舟の舟乗り アッバー（創作）', 'pattig', spot(21, 41),
          'この丸い舟は、上流で柳の枝を編んで、皮を張ったものさ。',
          [['帰りはどうするの？', '舟はここでばらして売る。皮だけ驢馬に積んで、歩いて上流へ帰るんだ。'],
           ['何を積んできたの？', '酒の壺だ。上流の村から、下の町へ運ぶ。']],
          {sex: 'm', skin: '#a07050', hair: '#2a1c12', hairStyle: 'short', beard: 'full', tunic: '#8a7a5a', len: 'knee', belt: '#4a3020', mantle: null, head: 'none', props: []});
        challenger({
          id: 'ctes_gate', name: '川の門の番兵長 ヴァフマン（創作）', role: 'クテシフォンの川の門を守る番兵の長（創作の人物）', city: 'ctesiphon', sprite: 'sasanian_scholar', portrait: 'sasanian', rank: 'I', level: 19,
          label: 'クテシフォンの城壁の試問', accolade: 'クテシフォンの城壁', type: '宮廷の記録', playerType: '伝承', theme: '城壁を築いた王・破った皇帝・戴冠',
          look: {sex: 'm', skin: '#9a6a4a', hair: '#1e140e', hairStyle: 'short', beard: 'full', tunic: '#8a5a3a', len: 'knee', belt: '#3a2a1e', mantle: {style: 'cape', color: '#3e4a5a'}, boots: '#3a2a1e', head: 'none', props: []},
          intro: '舟で着いたよそ者には、少し尋ねることにしている。',
          stance: '城壁を築いた王、城壁を破ったローマの皇帝、サーサーン朝の戴冠を、研究の記述から確かめる。',
          evidence: 'イラン百科事典の「Ctesiphon」（クレーガー）は町の起こりと城壁、ローマ人による陥落を、メトロポリタン美術館の解説はアルダシール1世の戴冠を伝える。',
          sources: [S3.kroger, S3.met],
          questions: [
            {src: 0, q: 'アンミアヌス・マルケリヌスによれば、クテシフォンに城壁を築いたのはどの王か？', choices: ['パルティアの王パコロス1世', 'サーサーン朝のアルダシール1世', 'セレウコス1世'], answer: 0, hint: 'アルサケス朝の王で、前1世紀に町を大きくしました。',
             explanation: 'クレーガーによれば、アンミアヌス・マルケリヌス（23.6.23）は、前39年ごろパコロス1世のもとで移り住む人々によって町が大きくなり、同じ王が城壁を築いたと伝える。もっとのちに築かれたとする史料もある。', label: 'Kröger, “Ctesiphon”', speech: 'この壁の始まりは、アルサケス家の王の時代だと聞く。'},
            {src: 0, q: '198年、激しい戦いののちにクテシフォンを攻め落とし、住民の一部を連れ去ったローマの皇帝は？', choices: ['セプティミウス・セウェルス', 'トラヤヌス', 'ハドリアヌス'], answer: 0, hint: 'アッダーの時代より60年あまり前のことです。',
             explanation: 'クレーガーによれば、セプティミウス・セウェルスは激しい戦いののちクテシフォンを攻め落として略奪し、住民の一部を強制的に移した（カッシウス・ディオ 75.9）。ローマ軍が退いたあと、城壁は築き直された。トラヤヌスがこの町を取ったのは116年。', label: 'Kröger, “Ctesiphon”', speech: '祖父たちの代に、ローマの皇帝がこの壁を破った。'},
            {src: 1, q: 'サーサーン朝のアルダシール1世がクテシフォンで戴冠したのは何年か？', choices: ['226年', '198年', '116年'], answer: 0, hint: 'パルティアの最後の王が敗れた2年後です。',
             explanation: 'メトロポリタン美術館の解説によれば、224年にアルタバヌスが敗れてクテシフォンのパルティア支配は終わり、サーサーン朝の王アルダシール1世が226年にこの町で戴冠した。', label: 'The Met, “Ctesiphon”', speech: '先の王アルダシール陛下は、この町で冠を受けられた。'}],
          scene: {opening: '川の門の陰で、番兵の外套をまとった男がこちらを見下ろした。\n\n「川の門の番兵長、ヴァフマンだ。舟で着いたよそ者には、少し尋ねることにしている。」',
            choices: [{id: 'wall', label: 'この壁はいつからあるの？', reply: 'アルサケス家の王の時代からだ。ローマ人に破られて、積み直した。', trust: 2},
              {id: 'river', label: '舟はどこから来るの？', reply: '上流からも、下流の海からも来る。王の運河を通って、ユーフラテスからも。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。壁を築いた王、壁を破った皇帝、そしていまの王家の始まりだ。', trust: 1}],
            closing: '答えられたら、門を通してやろう。'}
        }, EZD, spot(33, 23));
        // the hook: the ground, the silt of the bank, the jetties, sheds and goods, the wall with its towers and the river gate,
        // the houses inside, the round hide boats and a raft at the bank, and the far bank with the wall of Veh-Ardashir
        // (everything built, and the width of the river, are estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[EZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, WD = h.we.wood, FO = h.we.foliage;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = MB) => e.box(x, y0, z, w, ht, d, c, m);
          const ccw = (p) => { let a = 0; for (let i = 0; i < p.length; i++) { const [x0, z0] = p[i], [x1, z1] = p[(i + 1) % p.length]; a += x0 * z1 - x1 * z0; } return a < 0 ? p.slice().reverse() : p; };
          const poly = (p, y0, y1, c, m = MB) => e.prism(ccw(p), y0, y1, c, m);
          const mud = [St('#a99071'), St('#9e8668'), St('#b39b79'), St('#a48b6b')], top = St('#9a8262'), dark = St('#2c241c'), dark2 = St('#3a3026');
          const wood = St('#7a5a3a'), wood2 = St('#6a4c30'), reed = St('#c8b07a'), reedG = St('#8a9a5a'), ground = St('#bda985'), ground2 = St('#b5a07c');
          const silt = St('#9c8e70'), siltWet = St('#857a60'), hide = St('#8a6a48'), hide2 = St('#6f5238'), clay = St('#8a5a3c'), ash = St('#5a4c40'), water = St('#4f6a6e');
          const jarC = [St('#b8875e'), St('#a77856'), St('#c09468')], sackC = [St('#cbb88f'), St('#bfa97e'), St('#d4c49c')];
          const G = EZD.grid, open = (x, y) => G[y] && G[y][x] === '.';
          const face = (x, y, dx, dy, y0, y1, hw, c) => {
            if (dx) { const X = x + dx * .502; e.quad([X, y0, y - hw], [X, y0, y + hw], [X, y1, y + hw], [X, y1, y - hw], c, PL, [x, (y0 + y1) / 2, y]); }
            else { const Z = y + dy * .502; e.quad([x - hw, y0, Z], [x + hw, y0, Z], [x + hw, y1, Z], [x - hw, y1, Z], c, PL, [x, (y0 + y1) / 2, y]); }
          };
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .12 * s, 6), 0, 4.4 * s, wood, WD); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 4.4 * s, z], [x + Math.cos(a) * 2.0 * s, 3.7 * s, z + Math.sin(a) * 2.0 * s], [x + Math.cos(a + .3) * 2.0 * s, 3.8 * s, z + Math.sin(a + .3) * 2.0 * s], [x, 4.45 * s, z], St(k % 2 ? '#5f7a3e' : '#4a6a32'), FO, [x, 3, z]); } };
          // the ground beyond the map to the north, south and east (the river beyond the map is the engine's water sheet)
          e.quad([EW - .5, -.03, -300], [420, -.03, -300], [420, -.03, 360], [EW - .5, -.03, 360], ground, EA, [200, -5, 30]);
          e.quad([19.5, -.03, -300], [EW - .5, -.03, -300], [EW - .5, -.03, -.5], [19.5, -.03, -.5], ground, EA, [50, -5, -150]);
          e.quad([19.5, -.03, EH - .5], [EW - .5, -.03, EH - .5], [EW - .5, -.03, 360], [19.5, -.03, 360], ground, EA, [50, -5, 200]);
          for (const zz0 of [-300, EH - .5]) {   // the silt of the bank beyond the map, sloping under the water
            const z1 = zz0 === -300 ? -.5 : 360;
            e.quad([18.0, -.12, zz0], [19.5, -.03, zz0], [19.5, -.03, z1], [18.0, -.12, z1], siltWet, EA, [19, -5, (zz0 + z1) / 2]);
          }
          // the ground of the map: beaten earth from the water's edge, the silt of the bank darker, a slope under the water
          for (let y = 0; y < EH; y++) {
            const xb = Math.ceil(shore(y));
            e.quad([xb - .5, .02, y - .5], [EW - .5, .02, y - .5], [EW - .5, .02, y + .5], [xb - .5, .02, y + .5], y % 2 ? ground : ground2.map(v => v * 1.01), EA, [40, -5, y]);
            e.quad([xb - .5, .026, y - .5], [xb + 2.5 + hash(y, 1) * .8, .026, y - .5], [xb + 2.5 + hash(y + 1, 1) * .8, .026, y + .5], [xb - .5, .026, y + .5], siltWet, EA, [xb, -5, y]);
            e.quad([xb - 1.5, -.13, y - .5], [xb - .5, .021, y - .5], [xb - .5, .021, y + .5], [xb - 1.5, -.13, y + .5], silt, EA, [xb - 1, -5, y]);
          }
          // the street through the gate and the lane along the inside of the wall, a little darker (widths: estimates)
          e.quad([WX0 - .5, .03, GATE[0] - .5], [EW - .5, .03, GATE[0] - .5], [EW - .5, .03, GATE[1] + .5], [WX0 - .5, .03, GATE[1] + .5], ground2, EA, [60, -5, 28]);
          e.quad([WX1 + .5, .028, -.5], [WX1 + 2.5, .028, -.5], [WX1 + 2.5, .028, EH - .5], [WX1 + .5, .028, EH - .5], ground2, EA, [46, -5, 30]);
          e.quad([24, .028, GATE[0] - .5], [WX0 - .5, .028, GATE[0] - .5], [WX0 - .5, .028, GATE[1] + .5], [24, .028, GATE[1] + .5], ground2, EA, [32, -5, 28]);
          // the wall: 5 tiles thick, 5 high (estimates), a breastwork with merlons on the river face
          const xc = (WX0 + WX1) / 2, wl = WX1 - WX0 + 1;
          for (const [y0, y1] of [[-.5, GATE[0] - .5], [GATE[1] + .5, EH - .5]]) {
            for (let y = y0; y < y1 - .01; y += 6) {   // in stretches, so that the courses do not look like one block
              const y2 = Math.min(y1, y + 6), c = mud[Math.floor(hash(y, 3) * 4)];
              box(xc, 0, (y + y2) / 2, wl, WH, y2 - y, c);
              box(xc, WH, (y + y2) / 2, wl, .06, y2 - y, top, EA);
              box(xc, WH * .45, (y + y2) / 2, wl + .04, .12, y2 - y, mud[(Math.floor(hash(y, 3) * 4) + 1) % 4]);   // a course of a darker brick (estimate)
            }
            for (let y = y0 + .3; y < y1 - .3; y += 1) box(WX0 - .25, WH, y, .5, (Math.round(y) % 2) ? .7 : .45, .55, mud[2]);
            box(WX1 + .2, WH, (y0 + y1) / 2, .4, .45, y1 - y0, mud[1]);
          }
          // the beyond: the wall goes on past both ends of the map
          box(xc, 0, -60.5, wl, WH, 120, mud[0]); box(xc, 0, EH + 59.5, wl, WH, 120, mud[3]);
          for (const zt of [-14, -28, -42, -56, -70, -84, -98, EH + 7, EH + 21, EH + 35, EH + 49, EH + 63, EH + 77, EH + 91]) box(WX0 - 1.5, 0, zt, 2, WH + 1.1, 3, mud[2]);
          // the towers on the river face and the two towers of the gate (estimates)
          for (const t of TOWERS) { box(WX0 - 1.5, 0, t, 2, WH + 1.1, 3, mud[(t % 3) + 1]); box(WX0 - 1.5, WH + 1.1, t, 2, .06, 3, top, EA);
            for (const dz of [-1.2, 0, 1.2]) box(WX0 - 2.4, WH + 1.1, t + dz, .3, .55, .5, mud[2]); }
          for (const yc of [25, 32]) { box(38, 0, yc, 3, WH + 1.6, 3, mud[yc === 25 ? 1 : 3]); box(38, WH + 1.6, yc, 3, .06, 3, top, EA);
            for (const dz of [-1.2, 0, 1.2]) box(36.65, WH + 1.6, yc + dz, .3, .6, .5, mud[2]);
            for (const dz of [-1, 1]) face(36.5 + .5, yc + dz * .6, -1, 0, WH - .2, WH + .35, .08, dark2); }   // arrow slits (estimate)
          // the gate: a passage 4 tiles wide under an arch; the wall over it; two leaves of timber turned back against its sides
          const gz = (GATE[0] + GATE[1]) / 2, gw = (GATE[1] - GATE[0] + 1) / 2, spring = 1.7;
          box(xc, spring + gw, gz, wl, WH - spring - gw, GATE[1] - GATE[0] + 1, mud[0]);
          box(xc, WH, gz, wl, .06, GATE[1] - GATE[0] + 1, top, EA);
          for (let y = GATE[0] - .2; y <= GATE[1] + .2; y += 1) box(WX0 - .25, WH, y, .5, (Math.round(y) % 2) ? .7 : .45, .55, mud[2]);
          for (const X of [WX0 - .5, WX1 + .5]) for (let j = 0; j < 12; j++) {
            const q0 = Math.PI * j / 12, q1 = Math.PI * (j + 1) / 12;
            e.quad([X, spring + Math.sin(q0) * gw, gz - Math.cos(q0) * gw], [X, spring + Math.sin(q1) * gw, gz - Math.cos(q1) * gw], [X, spring + gw + .02, gz - Math.cos(q1) * gw], [X, spring + gw + .02, gz - Math.cos(q0) * gw], mud[0], MB, [X + (X < xc ? 1 : -1), spring + gw, gz]);
          }
          for (let j = 0; j < 12; j++) {   // the vault seen from below
            const q0 = Math.PI * j / 12, q1 = Math.PI * (j + 1) / 12;
            e.quad([WX0 - .5, spring + Math.sin(q0) * gw, gz - Math.cos(q0) * gw], [WX0 - .5, spring + Math.sin(q1) * gw, gz - Math.cos(q1) * gw], [WX1 + .5, spring + Math.sin(q1) * gw, gz - Math.cos(q1) * gw], [WX1 + .5, spring + Math.sin(q0) * gw, gz - Math.cos(q0) * gw], mud[3], MB, [xc, spring, gz]);
          }
          for (const s of [-1, 1]) { box(WX0 + .9, .02, gz + s * (gw - .12), 1.9, spring + gw * .8, .14, wood2, WD);
            for (const yy of [.6, 1.6, 2.4]) box(WX0 + .9, yy, gz + s * (gw - .2), 1.9, .1, .06, St('#4a3a2a'), WD); }
          // the jetties: decks of planks on piles (estimates)
          const jetty = (xa, xb, z0, z1) => {
            box((xa + xb) / 2, .2, (z0 + z1) / 2, xb - xa, .09, z1 - z0, wood, WD);
            for (let x = xa + .3; x < xb; x += 1.6) for (const z of [z0 + .12, z1 - .12]) box(x, -.7, z, .16, .98, .16, wood2, WD);
            for (let x = xa + .1; x < xb; x += .5) box(x, .292, (z0 + z1) / 2, .02, .004, z1 - z0, St('#5e4630'), WD);
          };
          jetty(7.5, Math.ceil(shore(28.5)) - .3, 27.5, 29.5); jetty(10.5, Math.ceil(shore(13.5)) - .3, 12.5, 14.5);
          for (const [x, z] of [[8.2, 27.6], [8.2, 29.4], [11.2, 12.6], [11.2, 14.4], [15, 12.6], [15, 14.4]]) box(x, .2, z, .14, .45, .14, wood2, WD);   // mooring posts
          // the sheds: low walls of sun-dried brick, flat roofs, open to the river under a shade of matting (estimates)
          for (const b of EB.filter(b => b.kind === 'shed')) {
            const cz = (b.y0 + b.y1) / 2, len = b.y1 - b.y0 + 1, cx = (b.x0 + b.x1) / 2, w = b.x1 - b.x0 + 1;
            box(cx, 0, cz, w, 2.3, len, mud[1]); box(cx, 2.3, cz, w + .1, .1, len + .1, top, EA);
            for (let z = b.y0 + .5; z < b.y1; z += 2.2) face(b.x0, z, -1, 0, 0, 1.8, .7, dark);
            box(b.x0 - 1.0, 1.85, cz, 2.0, .05, len - .4, reed, PL);
            for (let z = b.y0 + .2; z <= b.y1; z += 2.2) box(b.x0 - 1.9, 0, z, .07, 1.9, .07, wood, WD);
          }
          // goods on the landing
          for (const [k, kind] of eSpecial) {
            const [x, y] = k.split(',').map(Number);
            if (kind === 'jars') { for (let j = 0; j < 6; j++) { const jx = x - .3 + (j % 3) * .3, jz = y - .2 + Math.floor(j / 3) * .38; e.prism(xi(jx, jz, .13, 10), 0, .5, jarC[j % 3], MB); e.prism(xi(jx, jz, .07, 8), .5, .58, jarC[(j + 1) % 3], MB); } }
            else if (kind === 'sacks') { for (let j = 0; j < 5; j++) box(x - .22 + (j % 2) * .44, (j > 3 ? .3 : 0) + (j % 3 === 2 ? .3 : 0), y - .2 + (j % 3) * .2, .4, .28, .32, sackC[j % 3], PL); }
            else if (kind === 'bales') { for (let j = 0; j < 3; j++) box(x, j * .34, y, .8 - j * .08, .32, .6, sackC[(j + 1) % 3], PL); box(x, 0, y, .82, .9, .04, St('#6b5a44'), PL); }
            else if (kind === 'timber') { for (let j = 0; j < 5; j++) box(x, .08 + Math.floor(j / 3) * .16, y - .3 + (j % 3) * .3, 1.0, .14, .14, wood2, WD); }
            else if (kind === 'well') { poly(xi(x, y, .48, 12), 0, .55, mud[1]); poly(xi(x, y, .34, 12), .55, .56, water); for (const s of [-1, 1]) box(x + s * .5, 0, y, .08, 1.6, .08, wood, WD); box(x, 1.6, y, 1.15, .08, .1, wood, WD); }
            else if (kind === 'oven') { e.prism(xi(x, y, .38, 12), 0, .75, clay, MB); e.prism(xi(x, y, .26, 12), .75, .77, ash, EA); }
          }
          // the houses inside the wall (estimates)
          for (const b of EB.filter(b => b.kind === 'house')) {
            for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) {
              if (!(G[y] && G[y][x] === 'L')) continue;
              const ht = b.h + ((x - b.x0) % 4 === 0 ? .05 : 0);
              box(x, 0, y, 1.0, ht, 1.0, mud[Math.floor(hash(b.x0 + x, b.y0) * 4)]); box(x, ht, y, 1.0, .08, 1.0, top, EA);
              for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (open(x + dx, y + dy) && hash(x * 3 + dx, y * 5 + dy) < .12) face(x, y, dx, dy, ht - .8, ht - .55, .14, dark2);
            }
            const [dx0, dy0, side] = b.door, fy = side === 's' ? dy0 + .5 : dy0 - .5;
            for (const s of [-1, 1]) box(dx0 + s * .62, 0, fy - (side === 's' ? 1 : -1), .24, b.h + .25, 2.0, mud[2]);
            palm((b.x0 + b.x1) / 2 + .3, (b.y0 + b.y1) / 2 + .2, .8 + hash(b.x0, 5) * .3);
          }
          // round boats of hide at the bank, one drawn up on the silt, and a raft of timber on inflated skins (estimates)
          const quffa = (x, z, r, y0) => { e.prism(xi(x, z, r, 18), y0, y0 + .42, hide, PL); e.prism(xi(x, z, r * .9, 18), y0 + .42, y0 + .44, hide2, PL);
            for (let j = 0; j < 6; j++) { const a = j * Math.PI / 6; box(x, y0 + .44, z, Math.abs(Math.cos(a)) * r * 1.8 + .04, .02, Math.abs(Math.sin(a)) * r * 1.8 + .04, St('#5a4a36'), WD); } };
          quffa(16.0, 8.5, 1.3, -.2); quffa(15.2, 41.5, 1.1, -.2); quffa(Math.ceil(shore(21)) + .2, 21, 1.2, .03);
          { const kx = 13.5, kz = 47; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) e.prism(xi(kx - 1.2 + i * .8, kz - .7 + j * .7, .3, 10), -.18, .1, hide2, PL);
            for (let i = 0; i < 9; i++) box(kx, .1, kz - 1.0 + i * .25, 3.4, .08, .14, wood, WD); for (const s of [-1, 1]) box(kx + s * 1.5, .18, kz, .12, .08, 2.3, wood2, WD); }
          // reeds at the two ends of the bank
          for (let i = 0; i < 160; i++) { const y = i < 80 ? hash(i, 11) * 5 : EH - 6 + hash(i, 11) * 6, x = shore(y) - 1.2 + hash(i, 12) * 2.6, ht = .8 + hash(i, 13) * 1.2, a = hash(i, 14) * 3;
            e.quad([x - .06, -.05, y], [x + .06, -.05, y], [x + .06 + Math.cos(a) * .15, ht, y + Math.sin(a) * .15], [x - .06 + Math.cos(a) * .15, ht, y + Math.sin(a) * .15], i % 3 ? reed : reedG, FO, [x, ht / 2, y - 1]); }
          for (const [x, z] of [[23, 2], [22.6, 56], [27, 33.5], [25.5, 21.6]]) if (open(Math.round(x), Math.round(z))) palm(x, z, .9);
          // the city beyond: low houses inside the wall to the north, south and east (estimates)
          for (let i = 0; i < 320; i++) {
            const x = WX1 + 3 + hash(i, 31) * 230, zq = -150 + hash(i, 32) * 360;
            if (x < EW + 1 && zq > -2 && zq < EH + 1) continue;
            const w = 3 + hash(i, 33) * 6, d = 3 + hash(i, 34) * 6, ht = 1.5 + hash(i, 35) * 1.4;
            box(x, 0, zq, w, ht, d, mud[Math.floor(hash(i, 37) * 4)]); box(x, ht, zq, w, .08, d, top, EA);
          }
          for (let i = 0; i < 30; i++) { const x = WX1 + 4 + hash(i, 41) * 200, zq = -120 + hash(i, 42) * 300; if (!(x < EW + 1 && zq > -2 && zq < EH + 1)) palm(x, zq, .9); }
          // the far bank, about 200 m away (100 tiles; the width of the river is an estimate): fields, palms and the wall of
          // Veh-Ardashir with its half-round towers (after the excavated south-western stretch; the line here: estimate)
          const FB = -96;
          e.quad([-640, .0, -320], [FB, .0, -320], [FB, .0, 380], [-640, .0, 380], ground, EA, [-300, -5, 30]);
          e.quad([FB, .0, -320], [FB + 2, -.14, -320], [FB + 2, -.14, 380], [FB, .0, 380], silt, EA, [FB + 1, -5, 30]);
          for (let i = 0; i < 70; i++) { const z = -200 + hash(i, 51) * 420; palm(FB - 3 - hash(i, 52) * 8, z, .9 + hash(i, 53) * .3); }
          for (let z = -230; z < 300; z += 16) { box(FB - 14.5, 0, z + 8, 5, 5.5, 16, mud[Math.floor(hash(z, 61) * 4)]); box(FB - 12.2, 5.5, z + 8, .6, .7, 16, mud[2]);
            e.prism(xi(FB - 11.6, z, 2.4, 12), 0, 6.7, mud[(Math.floor(hash(z, 62) * 4) + 1) % 4], MB); }
          for (let i = 0; i < 200; i++) { const x = FB - 20 - hash(i, 71) * 140, z = -220 + hash(i, 72) * 480, w = 3 + hash(i, 73) * 5, ht = 1.6 + hash(i, 74) * 1.4;
            box(x, 0, z, w, ht, 3 + hash(i, 75) * 5, mud[Math.floor(hash(i, 76) * 4)]); }
        };
        // the crowd: porters between the jetties and the sheds, people on the landing and the street, two guards in the gate
        // (all estimates)
        {
          let seed = 263; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .4 ? 'f' : 'm'), props}});
          const T = new Set([...EZD.furniture, ...EZD.npcs, ...EZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => eFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, hd) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'q' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .4 + rnd() * .2, ph: rnd() * 2, h: hd || 0}); };
          for (const [x0, y0, x1, y1] of [[21, 13, 28, 7], [21, 14, 28, 10], [21, 13, 27, 18], [20, 29, 29, 29], [22, 28, 36, 28], [24, 30, 24, 46], [27, 20, 27, 37], [29, 40, 29, 52], [23, 6, 23, 26]])
            if (line(x0, y0, x1, y1)) add(town(pick([['sack'], ['sack'], ['jar'], ['basket']]), 'm'), x0, y0, x1, y1);
          for (let i = 0; i < 10; i++) { const y = 27 + Math.floor(rnd() * 4), x0 = 46 + Math.floor(rnd() * 20), x1 = x0 + 6 + Math.floor(rnd() * 12); if (x1 < EW - 2 && line(x0, y, x1, y)) add(town(pick([[], [], ['basket'], ['jar'], ['sack']])), x0, y, x1, y); }
          for (const x of [45, 46]) { const y0 = 2 + Math.floor(rnd() * 20), y1 = y0 + 8 + Math.floor(rnd() * 12); if (line(x, y0, x, y1)) add(town(pick([[], ['basket']])), x, y0, x, y1); }
          for (const [x, y] of [[22, 22], [25, 43], [21, 52], [26, 9]]) if (free(x, y)) add(town(pick([['basket'], ['jar'], []])), x, y, x, y, rnd() * 6);
          const guard = {townsfolk: true, look: {sex: 'm', skin: '#9a6a4a', hair: '#1e140e', hairStyle: 'short', beard: 'short', tunic: '#8a5a3a', len: 'knee', belt: '#2e2218', mantle: {style: 'cape', color: '#4a4a3a'}, boots: '#3a2a1e', head: 'none', props: []}};
          for (const y of [GATE[0], GATE[1]]) add(guard, WX0 + 1.2, y, WX0 + 1.2, y, -Math.PI / 2);
          EZD.crowd = crowd;
        }
        // the ways in: after the world is laid out, a gap in the south wall of the city map (11, 10) opens the landing, and a
        // ferry at the west landing (v13_ctes_river, (12, 5) at the water) crosses to it
        window.mhEastLate = () => {
          const C = OVERWORLD_ZONES.ctesiphon; if (!C || EZD.__door) return; EZD.__door = true;
          const r = C.grid[10]; if (r && r[11] !== ':') C.grid[10] = r.slice(0, 11) + ':' + r.slice(12);
          (C.districtDoors = C.districtDoors || []).push({x: 11, y: 10, target: EZ, title: 'クテシフォン東岸の荷揚げ場と城壁', label: '川の門へ、東岸の荷揚げ場へ下りる', spawn: {x: 82, y: 28}, fixedEntrance: true});
          const R = OVERWORLD_ZONES.v13_ctes_river || INTERIOR_ZONES.v13_ctes_river;
          if (R && R.grid[5] && R.grid[5][12] === '.') (R.districtDoors = R.districtDoors || []).push({x: 12, y: 5, target: EZ, title: 'クテシフォン — 東岸の荷揚げ場と城壁', label: '渡し舟で東岸のクテシフォンへ', spawn: {x: 11, y: 28}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhEast) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhEastLate(); } catch (err) { console.error(err); } return r; };
            f.__mhEast = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhEastLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(EZ);
      }
    }
    /*mh-ctesiphon-east-end*/
    /*mh-saqqara-serapeum*/
    {
      // ===== 2026-12-13 (19): Saqqara — the avenue of sphinxes, the hemicycle of the poets and philosophers and the dromos
      // of the Serapeum, as a traveller of the mid-3rd century AD would have found them, walked at 2 m a tile.
      // From the sources (read in search results, 2026-12-13): the Serapeum, the burial place of the Apis bulls, was closed
      // at the beginning of the Roman period, after 30 BC, and looted in the following centuries; the Apis was then buried
      // elsewhere; at least sixty Apis were buried there over some 1400 years; the Greater Vaults, begun under Psamtik I and
      // extended under the Ptolemies, are about 350 m long, 5 m high and 3 m wide, with a parallel service tunnel; from Amasis
      // II on the sarcophagi were of hard stone, up to 62 t with the lid; a long avenue flanked by 370–380 sphinxes was
      // probably built under Nectanebo I (Wikipedia, "Serapeum of Saqqara"). The sphinxes are of limestone (380–362 BC?), lined
      // the processional way from the Nile valley facing each other, and many bear Greek graffiti with the names of visitors
      // (Louvre-Lens). The statues of the poets and philosophers (about 275 BC) stood in a semicircle; their identifications
      // vary (Livius; Lonely Planet). Mariette, sent by the Louvre in 1850 to buy Coptic manuscripts, found a sphinx, recognised
      // the avenue from Strabo and followed it to the statues of the philosophers at the start of the dromos (The Past). The
      // dromos had Greek statues of animals of the cult of Dionysus: peacocks, leopards and fabulous creatures (Showcaves).
      // The length of the avenue shown, the spacing of the sphinxes, the widths, the form and place of the hemicycle, the
      // dromos walls, the enclosure, the gate, the temple behind it, the sand, the people and the distance to the Step Pyramid
      // are estimates.
      const SZ = 'saqqara_serapeum', MQID = 'memphis_q_west';   // the desert edge is made later (city-quarters.js): it is looked up in the late hook
      if (!INTERIOR_ZONES[SZ]) {
        const S4 = {
          wiki: {url: 'https://en.wikipedia.org/wiki/Serapeum_of_Saqqara', title: 'Wikipedia, “Serapeum of Saqqara”'},
          louvre: {url: 'https://www.louvrelens.fr/en/?p=158567', title: 'Louvre-Lens, “Set of six sphinx statues” (Musée du Louvre N 391 A–F)'},
          livius: {url: 'https://www.livius.org/pictures/egypt/saqqara/saqqara-court-of-the-philosophers/', title: 'Livius.org, “Saqqara, Court of the Philosophers”'},
          past: {url: 'https://the-past.com/ancient-egypt/137/the-picture-desk/the-discovery-of-the-serapeum-of-saqqara/', title: 'The Past, “The Discovery of the Serapeum of Saqqara”'},
          show: {url: 'https://showcaves.com/english/eg/subterranea/Saqqara.html', title: 'Showcaves.com, “Serapeum of Saqqara”'}
        };
        const SW = 100, SH = 40, RY0 = 18, RY1 = 21, WALLX = 11;          // the road (4 tiles, 8 m) and the enclosure wall (estimates)
        const HCX = 38, HCY = 13, HR = 5;                                   // the hemicycle, north of the road, open to the south (estimate)
        const SPH = [];                                                     // sphinxes: [x, y, facing]
        const sSpecial = new Map();
        const sGrid = (() => {
          const g = []; for (let y = 0; y < SH; y++) { const r = []; for (let x = 0; x < SW; x++) r.push(x <= WALLX ? 'L' : '.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          // the dromos: low walls on both sides of the paved way, from the gate to the hemicycle
          for (let x = WALLX + 1; x <= 33; x++) { set(x, RY0 - 1, 'L'); set(x, RY1 + 1, 'L'); }
          // the sphinxes, facing each other across the avenue every 3 tiles (6 m; estimate)
          for (let x = 44; x < SW - 2; x += 3) { set(x, RY0 - 2, 'L'); SPH.push([x, RY0 - 2, 1]); set(x, RY1 + 2, 'L'); SPH.push([x, RY1 + 2, -1]); }
          // the statues of the hemicycle: eight bases on a half circle open to the road
          for (let k = 0; k < 8; k++) { const a = Math.PI * (k + .5) / 8, x = Math.round(HCX - Math.cos(a) * HR), y = Math.round(HCY - Math.sin(a) * HR * .8); set(x, y, 'L'); sSpecial.set(x + ',' + y, 'poet' + k); }
          // a few statues of animals on the walls of the dromos (their kinds after Showcaves; places: estimates)
          for (const [x, k] of [[15, 'peacock'], [19, 'leopard'], [23, 'peacock'], [27, 'lion'], [31, 'leopard']]) { sSpecial.set(x + ',' + (RY0 - 1), k); sSpecial.set((x + 1) + ',' + (RY1 + 1), k === 'peacock' ? 'siren' : k); }
          return g.map(r => r.join(''));
        })();
        const sFree = (x, y) => sGrid[y] && sGrid[y][x] === '.';
        const sScope = 'サッカラのセラペイオン（アピスの牡牛の墓所）へ向かうスフィンクスの参道、詩人と哲学者の像の半円、ドロモス（参道の奥の道）を、3世紀中葉の旅人が見たであろう姿として、1マス2 mで描いた推定図です。セラペイオンがローマ時代の初め（前30年以後）に閉じられ、その後に荒らされたこと、参道に370〜380体のスフィンクスが並んだこと、地下の大回廊の長さ（約350 m）、スフィンクスの側面のギリシア語の落書き、詩人と哲学者の像の年代は、示した出典によります。参道のうち描いた長さ、スフィンクスの間隔、道と壁の幅、半円の形と場所、ドロモスの動物の像の並び、周壁と門、門の奥の神殿、砂の積もり方、人物、遠くの階段ピラミッドまでの距離（北西へ約800 m）はすべて推定です。';
        const SZD = {id: SZ, parentZone: MQID, parentCity: 'memphis', cityNodeId: 'memphis', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'サッカラ — セラペイオンの参道', shortTitle: 'サッカラ — セラペイオンの参道', sub: '3世紀の姿の推定図（1マス2 m）', badgeType: 'セラペイオンの参道', theme: 'egypt_temple',
          grid: sGrid, spawn: {x: 97, y: 20}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#d6c39a', wall2: '#c8b48a', band: '#a88f62', floor: '#d9c8a0', floor2: '#d2c098'}, districtDoors: [], crowdR: 30, crowdMax: 20,
          hint: '東の端（耕地の縁からの砂の道）から入ります。西へ、砂に埋もれかけたスフィンクスの参道を進むと、詩人と哲学者の像の半円に出て、その先のドロモスがセラペイオンの閉ざされた門へ続きます。東の端から砂漠の縁へ戻れます。',
          siteScope: sScope, historyNote: sScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[SZ] = SZD;
        for (const y of [RY0, RY0 + 1, RY1 - 1, RY1]) SZD.districtDoors.push({x: SW - 1, y, target: MQID, title: 'メンフィス — 西の砂漠の縁', label: '砂の道を東へ、砂漠の縁へ戻る', spawn: {x: 7, y: 1}});
        const used = new Set(SZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = WALLX + 1; x <= 33; x++) for (let y = RY0; y <= RY1; y++) if (x < 14) used.add(x + ',' + y);   // the space before the gate stays open
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < SH - 1; y++) for (let x = 1; x < SW - 1; x++) {
            if (!sFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => sFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const sLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(SZD, key, x, y, 'stoneblock', title, text, src, period); };
        sLore('avenue', spot(80, 25), '370体を超えるスフィンクス', 'ウィキペディアの「Serapeum of Saqqara」によれば、370〜380体のスフィンクスが両側に並ぶ長い参道は、おそらく第30王朝を開いたネクタネボ1世（前379/8〜361/0年）の時代に造られた。この地図に描いたのはその西の端の一部で、スフィンクスの間隔は推定である。', S4.wiki, '前4世紀');
        sLore('graffiti', spot(60, 15), 'スフィンクスの脇腹の名', 'ルーヴル＝ランス美術館の解説によれば、参道のスフィンクスは石灰岩で、獅子の体に人の頭をもつ。ナイルの谷からセラペイオンへの行列の道に、何十体も向かい合って並んでいた。側面にはギリシア語の落書きが多く、エジプトがギリシア・ローマの世界に入っていく時代に訪れた人々の名を伝える。', S4.louvre, '前380〜362年ごろ（?）');
        sLore('poets', spot(44, 9), '詩人と哲学者の半円', 'リウィウス・オルグの写真解説によれば、この半円の像はおよそ前275年のもの。左からプラトン、アリストテレス、タレス、ホメロス、ヘシオドス、パレロンのデメトリオス、ピンダロスとされる。ほかの案内ではアリストテレスの代わりにヘラクレイトスとプロタゴラスを数え、誰の像かは定まっていない。半円の形と向き、像の数は推定である。', S4.livius, '前3世紀');
        sLore('dromos', spot(22, 25), 'ディオニュソスの動物たち', 'ショーケイヴズの解説によれば、スフィンクスの参道は東からこの聖域へ続き、ドロモスにはディオニュソスの祭儀にかかわる動物のギリシア風の像――孔雀、豹、空想の生き物――が並び、詩人と哲学者の半円がネクタネボ2世の神殿の前に立っていた。この地図の像の並びと数は推定である。', S4.show, 'プトレマイオス朝');
        sLore('vaults', spot(14, 25), '地の下の長い回廊', 'ウィキペディアによれば、アピスの牡牛の墓所の「大回廊」はプサメティコス1世（前664〜610年）のときに掘りはじめられ、プトレマイオス朝に長さ約350 m、高さ5 m、幅3 mまで延ばされ、平行する作業用の通路もある。アマシス2世からプトレマイオス朝の終わりまで、牡牛の石棺は硬い石で作られ、蓋を含めて62 tに達するものもあった。それより古い「小回廊」は、ラメセス2世の子カエムワセトが掘らせた。', S4.wiki, '前13〜前1世紀');
        sLore('closed', spot(14, 14), '閉ざされた聖域', 'ウィキペディアによれば、セラペイオンには新王国からプトレマイオス朝の終わりまでのおよそ1400年に、少なくとも60頭のアピスが葬られた。だがローマ時代の初め（前30年以後）に閉じられ、その後の数百年のあいだに大がかりな盗掘を受け、地上の建物の多くは取り壊された。アピスはその後、別の場所に葬られた。アッダーの時代には、ここはすでに閉ざされて二百年以上がたっている。', S4.wiki, '前30年以後');
        sLore('mariette', spot(92, 25), '砂から出た一つの頭（後の時代）', 'ザ・パスト誌によれば、ルーヴル美術館がコプト語の写本を買いつけるためにエジプトへ送ったマリエットは、許可を待つあいだにサッカラを訪れ、行列の道の一部をなすスフィンクスに気づいた。ストラボンの記述からそれがセラペイオンへ続くと見抜き、1850年11月、許しを得ないまま人を集めて砂を除いた。参道はギリシアの哲学者の像の一団で終わり、そこから神殿への道（ドロモス）が始まっていた。', S4.past, '後の歴史（1850年）');
        sLore('where', spot(95, 15), 'この地図について', sScope, S4.wiki, '推定');
        talker(SZD, 'traveller', '名を刻む旅人 ディデュモス（創作）', 'pattig', spot(71, 15),
          'スフィンクスの脇腹に、ここへ来た印を刻んでいるんだ。前に来た人たちの名も、ほら、たくさんある。',
          [['何と書いてあるの？', 'ギリシア語の名ばかりさ。「誰それ、ここに来たる」とね。ずいぶん古い名もある。'],
           ['奥はまだ聖域なの？', '奥の大きな墓は、もう閉じられたと聞く。牡牛はいまは別の所に葬られるそうだ。']],
          {sex: 'm', skin: '#b08a68', hair: '#3a2a1c', hairStyle: 'short', beard: 'short', tunic: '#e0d6c0', len: 'knee', belt: '#6b4a2a', mantle: {style: 'diag', color: '#8a5a3a'}, head: 'none', props: []});
        talker(SZD, 'sweeper', '砂を払う老人 ホル（創作）', 'pattig', spot(53, 24),
          '風が一晩吹けば、スフィンクスは首まで砂の中だ。わしは朝ごとに、顔だけでも払ってやっている。',
          [['どうして払うの？', '父も祖父も、この道を守る家だった。頼まれた仕事ではないがね。'],
           ['門の奥へ行ける？', '門は閉ざされている。地の下の長い廊下に、昔の王たちの石の大きな柩が並んでいると聞くが、わしも見たことはない。']],
          {sex: 'm', skin: '#8f6446', hair: '#d8d0c0', hairStyle: 'short', beard: 'full', tunic: '#cbb89a', len: 'knee', belt: '#5a3e26', mantle: null, head: 'none', props: ['basket']});
        // the hook: sand over everything, dunes, the half-buried sphinxes, the paved dromos with its walls and animals, the
        // hemicycle, the enclosure wall with its closed gate, the temple behind it and the Step Pyramid far to the south-east
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[SZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const sand = St('#d8c49a'), sand2 = St('#d0ba8c'), sand3 = St('#e0cea6'), lime = St('#e2d6bc'), lime2 = St('#d6c8aa'), stone = St('#c9b590'), dark = St('#3a3026');
          const pave = St('#cdbf9f'), mud = St('#b29c78'), mud2 = St('#a68e6a');
          // the ground: sand, inside and beyond the map
          e.quad([-300, -.02, -300], [500, -.02, -300], [500, -.02, 500], [-300, -.02, 500], sand, EA, [50, -5, 20]);
          e.quad([-.5, .02, -.5], [SW - .5, .02, -.5], [SW - .5, .02, SH - .5], [-.5, .02, SH - .5], sand, EA, [50, -5, 20]);
          // dunes: low mounds of sand across the plateau (estimates)
          for (let i = 0; i < 90; i++) {
            const x = -60 + hash(i, 1) * 260, z = -60 + hash(i, 2) * 160;
            if (x > WALLX - 1 && x < SW + 1 && z > RY0 - 4 && z < RY1 + 4) continue;
            const r = 2 + hash(i, 3) * 6, ht = .2 + hash(i, 4) * .9;
            e.prism(xi(x, z, r, 10), 0, ht * .6, [sand, sand2, sand3][i % 3], EA); e.prism(xi(x + .3, z - .2, r * .6, 10), ht * .6, ht, [sand3, sand, sand2][i % 3], EA);
          }
          // the road of the avenue: sand drifted across it, a little darker where it is walked (estimate)
          e.quad([33.5, .028, RY0 - .5], [SW - .5, .028, RY0 - .5], [SW - .5, .028, RY1 + .5], [33.5, .028, RY1 + .5], sand2, EA, [70, -5, 20]);
          // the paved dromos between its walls (estimates)
          e.quad([WALLX + .5, .03, RY0 - .5], [33.5, .03, RY0 - .5], [33.5, .03, RY1 + .5], [WALLX + .5, .03, RY1 + .5], pave, PL, [22, -5, 20]);
          for (let x = WALLX + 1; x <= 33; x += 2) e.quad([x - .5, .034, RY0 - .5], [x + .5, .034, RY0 - .5], [x + .5, .034, RY1 + .5], [x - .5, .034, RY1 + .5], lime2, PL, [x, -5, 20]);
          for (const zw of [RY0 - 1, RY1 + 1]) { box((WALLX + 34) / 2, 0, zw, 33 - WALLX, .55, .7, lime); box((WALLX + 34) / 2, .55, zw, 33 - WALLX, .08, .8, lime2); }   // low walls (height: estimate)
          // sand heaped against the dromos walls on the outside
          for (const [zw, s] of [[RY0 - 1, -1], [RY1 + 1, 1]]) e.quad([WALLX + 1, .02, zw + s * 1.8], [33.5, .02, zw + s * 1.6], [33.5, .4, zw + s * .45], [WALLX + 1, .4, zw + s * .45], sand3, EA, [22, 5, zw + s * 3]);
          // a sphinx: a plinth, the lion's body, the forepaws and the human head with the nemes; sand piled round it to a
          // varying height (Strabo saw some buried to the head, some half visible)
          const sphinx = (x, z, f, buried) => {
            const L = 1.05, B = .42, s = f;                                // about 2 m long (estimate); body along x, facing the road
            box(x, 0, z, L + .2, .22, B + .2, stone);
            box(x - .08, .22, z, L * .78, .34, B, lime);                    // body
            box(x - .38, .22, z, .3, .42, B * .95, lime);                   // haunch
            box(x + .38, .22, z + s * (B / 2 + .12), .16, .1, .26, lime2);  // forepaws towards the road
            box(x + .36, .56, z + s * .03, .26, .3, .24, lime);             // head
            box(x + .36, .5, z + s * .03, .34, .28, .3, lime2);             // nemes
            // sand blown against the back and the far side, leaving the face clear (heights vary; estimate)
            e.prism(xi(x - .45, z - s * .25, .62, 10), 0, .2 + buried * .45, sand3, EA);
            e.prism(xi(x - .1, z - s * .4, .5, 10), 0, .1 + buried * .35, sand, EA);
            e.prism(xi(x - .7, z - s * .05, .4, 9), 0, .12 + buried * .3, sand2, EA);
          };
          for (const [x, y, f] of SPH) sphinx(x, y, f, .25 + hash(x, y) * .75);
          // the hemicycle: eight statues on bases round a paved half circle, open to the road (form: estimate)
          e.prism(xi(HCX, HCY, HR + .8, 24), 0, .05, pave, PL);
          for (const [k, kind] of sSpecial) {
            const [x, y] = k.split(',').map(Number);
            if (kind.startsWith('poet')) {
              box(x, 0, y, .9, .9, .9, stone); box(x, .9, y, .8, .08, .8, lime2);
              e.prism(xi(x, y, .26, 10), .98, 2.15, lime, ASH); e.prism(xi(x, y, .2, 10), 2.15, 2.3, lime, ASH); e.prism(xi(x, y, .15, 10), 2.3, 2.55, lime2, ASH);
              box(x + .18, 1.5, y, .14, .4, .5, lime2);                     // a fold of the mantle (estimate)
            } else if (kind === 'peacock') { box(x, .63, y, .2, .25, .2, lime); e.prism(xi(x - .25, y, .32, 10), .63, .67, lime2, ASH); box(x + .05, .88, y, .08, .18, .08, lime); }
            else if (kind === 'leopard' || kind === 'lion') { box(x, .63, y, .7, .28, .22, lime); box(x + .38, .73, y, .2, .22, .2, lime2); }
            else if (kind === 'siren') { box(x, .63, y, .3, .25, .25, lime); e.prism(xi(x, y, .1, 8), .88, 1.15, lime2, ASH); }
          }
          // the enclosure wall of the Serapeum (mud brick) with a stone gate, its leaves shut; the temple beyond (estimates)
          box(WALLX - 1, 0, 9, 3, 4.5, 18, mud); box(WALLX - 1, 0, 31, 3, 4.5, 18, mud2);
          box(WALLX - 1, 0, -30, 3, 4.5, 60, mud2); box(WALLX - 1, 0, 70, 3, 4.5, 60, mud);
          box(WALLX - .6, 0, 19.5, 2.2, 6.0, 4.6, stone); box(WALLX - .6, 6.0, 19.5, 2.4, .4, 5.0, lime);   // the gate
          box(WALLX + .55, 0, 19.5, .1, 3.6, 2.4, St('#6a4c30'), h.we.wood);                                // the shut leaves
          for (const z of [18.6, 20.4]) box(WALLX + .62, 1.8, z, .04, .1, .4, St('#9a8a6a'), h.we.wood);
          e.quad([WALLX + .5, .04, 21.6], [WALLX + 3.5, .04, 22.4], [WALLX + 3.5, .9, 21.9], [WALLX + .5, 1.4, 21.4], sand3, EA, [WALLX + 2, 5, 23]);   // sand against the gate
          box(-8, 0, 19.5, 12, 5.5, 14, lime2); box(-8, 5.5, 19.5, 12.4, .5, 14.4, lime);                     // the temple (estimate)
          for (let i = 0; i < 4; i++) box(-1.8, 0, 14.5 + i * 3.3, .6, 4.6, .6, lime);                         // its columns
          box(-20, 0, 6, 8, 3.2, 6, lime2); box(-20, 0, 33, 8, 3.2, 6, lime2);                                 // chapels (estimate)
          // the Step Pyramid of Djoser, about 800 m south-east (its six steps; place and size approximate)
          const DX = 340, DZ = 300;
          for (let k = 0; k < 6; k++) { const s = 1 - k * .13; box(DX, k * 5.2, DZ, 60 * s, 5.2, 54 * s, k % 2 ? stone : lime2); }
        };
        // the crowd: a few visitors on the avenue and at the hemicycle (estimates)
        {
          let seed = 401; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .4 ? 'f' : 'm'), props}});
          const T = new Set([...SZD.furniture, ...SZD.npcs, ...SZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => sFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, hd) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 's' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .35 + rnd() * .2, ph: rnd() * 2, h: hd || 0}); };
          for (const [x0, y0, x1, y1] of [[90, 19, 50, 19], [86, 20, 40, 20], [70, 21, 35, 21], [34, 18, 16, 18]]) if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], []])), x0, y0, x1, y1);
          for (const [x, y] of [[38, 15], [36, 14], [40, 14]]) if (free(x, y)) add(town([], 'm'), x, y, x, y, Math.PI);
          SZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a gap in the north side of the desert edge (7, 0)
        window.mhSerapeumLate = () => {
          const MQ = OVERWORLD_ZONES[MQID] || INTERIOR_ZONES[MQID]; if (!MQ || SZD.__door) return; SZD.__door = true;
          const r = MQ.grid[0]; if (r && r[7] !== ':') MQ.grid[0] = r.slice(0, 7) + ':' + r.slice(8);
          (MQ.districtDoors = MQ.districtDoors || []).push({x: 7, y: 0, target: SZ, title: 'サッカラのセラペイオンの参道', label: '北の砂の道を、セラペイオンの参道へ', spawn: {x: 97, y: 20}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhSerapeum) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhSerapeumLate(); } catch (err) { console.error(err); } return r; };
            f.__mhSerapeum = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhSerapeumLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(SZ);
      }
    }
    /*mh-saqqara-serapeum-end*/
    /*mh-memphis-ptah*/
    {
      // ===== 2026-12-13 (20): Memphis — the south gate of the great enclosure of Ptah (Hephaestus), the colossi before it, the
      // court of Apis facing the gate and the house of embalming in the south-west corner of the enclosure, as a traveller of
      // the later 3rd century AD might have found them, walked at 2 m a tile.
      // From the sources (read in search results and two fetched pages, 2026-12-13): Psammetichus made the gateway of the temple
      // of Hephaestus at Memphis that faces the south wind, and opposite it a court for Apis, surrounded with pillars and covered
      // with figures, whose roof rests on colossal statues twelve cubits high instead of columns (Herodotus 2.153). Apis is kept in
      // a sanctuary; his forehead and some small parts are white, the rest black; before the sanctuary is a court with another
      // sanctuary for his dam; he is let loose in the court to be shown to strangers and can be seen through a door; the temple of
      // Apis is near the Hephaesteum, which is very costly; in front of the dromos stands a colossus of a single stone, and bulls
      // bred for it fight in the dromos for a prize (Strabo 17.1.31). The place of embalmment was found in the south-western corner
      // of the precinct of Ptah; where the rest of the Place of Apis lay is unknown (Marković 2016). Nectanebo II built the Place of
      // Apis in his year 2, with doors adorned with gold and leaves covered with silver, an embalming room, a sacrifice of 45 days
      // and 6000 linen bandages sent to the Serapeum (stela Cairo JE 40002). A Serapeum stela of Ramesses II, year 30, says the Apis
      // was embalmed upon the pure alabaster in the Mansion of Gold (Egyptian History Podcast). Amasis set before the temple a colossus
      // seventy-five feet long lying on its back, and two colossi of twenty feet on the same base (Herodotus 2.176, after Petrie 1909).
      // Caviglia found in 1820, near the south gate of the temple of Ptah, a limestone statue of Ramesses II about 10 m long without
      // its feet, one of a pair (Ancient World Magazine). Ptah and the Apis kept their religious and social standing until the first
      // decades of the 3rd century at the latest; after that the history of the cults can hardly be traced (Marković 2018, abstract).
      // Under Julian a new Apis was found after a long search; it has twenty-nine marks, a crescent on its right side, lives a fixed
      // span and is then drowned; the successor is brought to Memphis (Ammianus 22.14.6–7).
      // The distance between the gate and the corner, the thickness and height of the walls, the shape and size of the gate, the
      // court and the house of embalming, the number and places of the colossi and whether they still stood, the form and number
      // of the tables, the houses, the people, and whether an Apis was still kept in the later 3rd century are estimates.
      const PZ = 'memphis_ptah_south', MCID = 'memphis';    // the city is looked up in the late hook
      if (!INTERIOR_ZONES[PZ]) {
        const S5 = {
          hdt: {url: 'https://lexundria.com/hdt/2.153/mcly', title: 'Herodotus, Histories 2.153 (tr. G. C. Macaulay, Lexundria)'},
          strabo: {url: 'https://textbase.scriptorium.ro/strabo/the_geography_of_strabo/book_xvii/chapter_i/31', title: 'Strabo, Geography 17.1.31 (tr. H. C. Hamilton and W. Falconer)'},
          petrie: {url: 'https://digi.ub.uni-heidelberg.de/diglit/petrie1909bd1/0010', title: 'W. M. Flinders Petrie, Memphis I (1909), § 3–4, “The recorded temples of Memphis”'},
          jaea: {url: 'https://web.ujaen.es/investiga/egiptologia/journalarchitecture/downloads/JAEA1-2016.pdf', title: 'N. Marković, “A look through his window: the sanctuary of the divine Apis Bull at Memphis”, Journal of Ancient Egyptian Architecture 1 (2016)'},
          jea: {url: 'https://www.relbib.de/Record/1812464908/Details', title: 'N. Marković, “Changes in Urban and Sacred Landscapes of Memphis in the Third to the Fourth Centuries AD and the Eclipse of the Divine Apis Bulls”, JEA 104.2 (2018) (abstract)'},
          nect: {url: 'https://www.attalus.org/egypt/apis_stela.html', title: 'Stela of Nectanebo II on the Place of Apis, Cairo JE 40002 (tr. W. Spiegelberg, attalus.org)'},
          ram: {url: 'https://www.egyptianhistorypodcast.com/229-the-first-egyptologist-khaemwaset-the-apis-bulls/', title: 'The Egyptian History Podcast 229 (the Serapeum stela of Ramesses II, year 30)'},
          amm: {url: 'https://cts.perseids.org/read/latinLit/stoa0023/stoa001/perseus-eng2/22.13.4-22.14.7', title: 'Ammianus Marcellinus 22.14.6–7 (tr. J. C. Rolfe, Perseids)'},
          awm: {url: 'https://www.ancientworldmagazine.com/articles/colossal-statue-ramesses-ii-memphis/', title: 'Ancient World Magazine, “A colossal statue of Ramesses II at Memphis”'}
        };
        const PW = 96, PH = 64;
        const WW1 = 10, WS0 = 14, WS1 = 16;                 // the enclosure wall: west side x ≤ 10, south side rows 14–16 (6 m thick; estimate)
        const GX0 = 61, GX1 = 65;                            // the gate passage and the dromos south of it (10 m; estimate)
        const TWR = [[53, 60], [66, 73]], TY0 = 12, TY1 = 18; // the two towers of the gate (estimates)
        const EH = {x0: 12, x1: 38, y0: 2, y1: 12};          // the house of embalming, in the south-west corner of the enclosure (form: estimate)
        const TAB = [[16, 6], [23, 6]];                      // two alabaster tables, 3 × 2 tiles each (estimates)
        const COL = [[58, 20, 'lime'], [67, 20, 'granite']]; // the standing colossi before the gate, 2 × 2 tiles (estimates)
        const FAL = {x0: 42, x1: 53, y0: 25, y1: 26};        // the colossus lying on its back (75 ft ≈ 23 m; place: estimate)
        const AC = {x0: 72, x1: 93, y0: 24, y1: 46, door: [34, 36]};   // the court of Apis, facing the gate across the dromos (estimate)
        const STALL = {x0: 88, x1: 92, y0: 30, y1: 40}, DAM = {x0: 77, x1: 79, y0: 29, y1: 30}, BULL = [82, 38];
        const RING = [];                                     // the statues that carry the roof of the court: [x, y]
        for (const x of [75, 78, 81, 84, 87]) RING.push([x, 27], [x, 43]);
        for (const y of [30, 33, 37, 40]) RING.push([75, y], [87, y]);
        const HOUSES = [[13, 22, 19, 27], [26, 37, 19, 23], [13, 23, 31, 39], [27, 37, 30, 38], [41, 54, 31, 39], [13, 25, 44, 53], [29, 42, 43, 51],
          [46, 57, 45, 57], [13, 24, 57, 62], [28, 40, 55, 62], [70, 80, 50, 58], [84, 93, 50, 59]];
        const pGrid = (() => {
          const g = []; for (let y = 0; y < PH; y++) { const r = []; for (let x = 0; x < PW; x++) r.push(x <= WW1 || y === 0 || x === PW - 1 || y === PH - 1 ? 'L' : '.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          for (let x = GX0; x <= GX1; x++) set(x, PH - 1, '.');                                 // the way back to the town
          for (let y = WS0; y <= WS1; y++) for (let x = WW1 + 1; x < PW; x++) if (x < GX0 || x > GX1) set(x, y, 'L');
          for (const [a, b] of TWR) fill(a, b, TY0, TY1, 'L');
          // the house of embalming: walls, the door on the east, the hall, the north and south rooms
          for (let x = EH.x0; x <= EH.x1; x++) { set(x, EH.y0, 'L'); set(x, EH.y1, 'L'); }
          for (let y = EH.y0; y <= EH.y1; y++) { set(EH.x0, y, 'L'); if (y < 6 || y > 8) set(EH.x1, y, 'L'); }
          for (let y = EH.y0; y <= EH.y1; y++) if (y !== 7) set(30, y, 'L');
          for (let x = 31; x <= 37; x++) if (x !== 34) { set(x, 5, 'L'); set(x, 9, 'L'); }
          for (const [x, y] of TAB) fill(x, x + 2, y, y + 1, 'L');
          for (const [x, y] of COL) fill(x, x + 1, y, y + 1, 'L');
          fill(FAL.x0, FAL.x1, FAL.y0, FAL.y1, 'L');
          // the court of Apis: its wall with the door to the dromos, the statues, the stall, the shrine of the dam and the bull
          for (let x = AC.x0; x <= AC.x1; x++) { set(x, AC.y0, 'L'); set(x, AC.y1, 'L'); }
          for (let y = AC.y0; y <= AC.y1; y++) { set(AC.x1, y, 'L'); if (y < AC.door[0] || y > AC.door[1]) set(AC.x0, y, 'L'); }
          for (const [x, y] of RING) set(x, y, 'L');
          fill(STALL.x0, STALL.x1, STALL.y0, STALL.y1, 'L'); fill(DAM.x0, DAM.x1, DAM.y0, DAM.y1, 'L'); fill(BULL[0], BULL[0] + 1, BULL[1], BULL[1], 'L');
          for (const [x0, x1, y0, y1] of HOUSES) fill(x0, x1, y0, y1, 'L');
          return g.map(r => r.join(''));
        })();
        const pFree = (x, y) => pGrid[y] && pGrid[y][x] === '.';
        const pScope = 'メンフィスのプタハ（ヘパイストス）神殿の大きな囲いの南の一角――南の門とその前の巨像、門の向かいのアピスの中庭、囲いの南西の隅のミイラ作りの家――を、3世紀後半の旅人が見たであろう姿として、1マス2 mで描いた推定図です。南の門とアピスの中庭（ヘロドトス）、牡牛の聖所と母牛の聖所・参道の牛の闘い・参道の前の一つ石の巨像（ストラボン）、ミイラ作りの場が囲いの南西の隅で見つかったこと（マルコヴィッチ）、ネクタネボ2世の碑の記述、石灰岩の巨像の長さ（約10 m）と見つかった場所は、示した出典によります。門と隅の距離、壁の厚さと高さ、門・中庭・家の形と大きさ、巨像の数と場所と、3世紀にまだ立っていたかどうか、台の形と数、家並み、人物、そして3世紀後半にまだ牡牛が飼われていたかどうかは、すべて推定です。';
        const PZD = {id: PZ, parentZone: MCID, parentCity: 'memphis', cityNodeId: 'memphis', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'メンフィス — プタハ神殿の南の門', shortTitle: 'メンフィス — プタハ神殿の南の門', sub: '3世紀の姿の推定図（1マス2 m）', badgeType: 'プタハの南の門', theme: 'egypt_temple',
          grid: pGrid, spawn: {x: 63, y: 61}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#bfa47c', wall2: '#ad9068', band: '#8a6e4a', floor: '#b8a27e', floor2: '#ae9874'}, districtDoors: [], crowdR: 30, crowdMax: 22,
          hint: '南の端（町からの参道）から入ります。北へ進むと、二つの巨像に挟まれたプタハ神殿の南の門。その向かい、参道の東にアピスの中庭があります。門をくぐって西へ行くと、囲いの南西の隅にミイラ作りの家があります。南の端から町へ戻れます。',
          siteScope: pScope, historyNote: pScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[PZ] = PZD;
        for (let x = GX0; x <= GX1; x++) PZD.districtDoors.push({x, y: PH - 1, target: MCID, title: 'メンフィスの町', label: '参道を南へ、町へ戻る', spawn: {x: 10, y: 5}});
        const used = new Set(PZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = GX0 - 1; x <= GX1 + 1; x++) for (let y = 11; y <= 19; y++) used.add(x + ',' + y);          // the gate stays open
        for (let x = GX0; x <= GX1; x++) for (let y = 19; y < PH; y++) used.add(x + ',' + y);                   // and the dromos
        for (let y = AC.door[0] - 1; y <= AC.door[1] + 1; y++) for (let x = AC.x0 - 2; x <= AC.x0 + 2; x++) used.add(x + ',' + y);   // the door of the court
        for (const k of ['38,6', '38,7', '38,8', '39,7', '37,7', '30,7', '29,7', '31,7', '34,5', '34,9', '34,4', '34,6', '34,8', '34,10']) used.add(k);
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < PH - 1; y++) for (let x = 1; x < PW - 1; x++) {
            if (!pFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => pFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const pLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(PZD, key, x, y, 'stoneblock', title, text, src, period); };
        pLore('hdt', spot(69, 30), '南風に向いた門と、柱の代わりの巨像', 'ヘロドトス（2.153）によれば、全エジプトを手にしたプサメティコス（プサムテク1世、前664〜610年）は、メンフィスのヘパイストス（プタハ）の神殿に、南風の方へ向いた門を造った。そしてその門の向かいに、アピスが現れるとそこで飼われる中庭を築いた。中庭はぐるりと柱に囲まれ、一面に像が刻まれ、屋根を支えるのは柱ではなく高さ12ペキュス（約6 m）の巨像だった。この地図の門と中庭の大きさ、像の数と間隔は推定である。', S5.hdt, '前7世紀');
        pLore('window', spot(84, 33), '聖所の戸口から見る牡牛', 'ストラボン（17.1.31）によれば、アピスは一種の聖所に飼われ、神とされていた。額と体のいくつかの小さな部分が白く、ほかは黒い。この印で、先の牡牛が死んだときの後継ぎが決まる。聖所の前には中庭があり、その中に母牛のための別の聖所がある。牡牛はときどき中庭に放たれ、とくに他国から来た人に見せられた。聖所の戸口からも、外へ出たところも見ることができた。この地図の聖所と中庭の形は推定である。', S5.strabo, '前1世紀末');
        pLore('bulls', spot(67, 41), '参道の牛の闘い', 'ストラボン（17.1.31）によれば、アピスの神殿はヘパイステイオン（プタハの神殿）の近くにあり、ヘパイステイオンは大きさでも造りでも贅を尽くしていた。参道の前には一つの石でできた巨像が立ち、この参道では牛どうしを闘わせる習わしがあった。牛はそのために馬のように育てられ、放たれて闘い、勝った方に賞が与えられた。', S5.strabo, '前1世紀末');
        pLore('fallen', spot(48, 28), '仰向けの巨像', 'ペトリー（1909年）は、ヘロドトス（2.176）を引いて、アマシス王が神殿の前に置いた巨像が仰向けに横たわり、長さ75フィート（約23 m）であったこと、同じ台の上に高さ20フィートの巨像が二つ立っていたことを記す。ペトリーは、それらが第26王朝の門の南にあったと考えた。この地図の巨像の場所と向きは推定である。', S5.petrie, '前6世紀');
        pLore('colossus', spot(56, 23), 'ラメセス2世の巨像（後の時代）', 'エンシェント・ワールド・マガジンによれば、イタリアの探検家カヴィッリアは1820年、プタハ神殿の南の門の近くで、石灰岩のラメセス2世の像を見つけた。長さは約10 mで、足と台座は失われている。この像はもとは一対の片方で、もう一体も同じ年に見つかった。この地図では、門の前に二体の巨像が3世紀にまだ立っていたものとして描いた（推定）。', S5.awm, '前13世紀／後の歴史（1820年）');
        pLore('embalm', spot(41, 10), 'ミイラ作りの家', 'マルコヴィッチ（2016年）によれば、アピスの牡牛が暮らし、死に、葬られる支度をされた建物群「アピスの場」の場所と形は、プタハ神殿の囲いの多くが今のミト・ラヒーナの村の下にあるため、まだ確かめられていない。ただし、そのうちの「ミイラ作りの場」は、囲いの南西の隅で見つかっている。この地図の建物の形、部屋の分け方、台の数と大きさは推定である。', S5.jaea, '前1千年紀');
        pLore('nectanebo', spot(27, 4), 'ネクタネボ2世の碑', 'サッカラで見つかった碑（カイロ JE 40002、前359年）によれば、ネクタネボ2世は治世2年にメンフィスで「アピスの場」を建てさせた。扉は金で飾られ、扉板は銀で覆われていた。王はミイラ作りの部屋に樹脂やナトロン、油、蜜などを運び入れ、45日にわたって供犠を行い、6000巻の亜麻の包帯をセラペイオンへ送って牡牛を葬らせた。碑は、布をしまう南と北の部屋にも触れている。', S5.nect, '前4世紀');
        pLore('alabaster', spot(20, 9), '清らかな雪花石膏の上で', 'ラメセス2世の治世30年（前1263年ごろ）のセラペイオンの碑は、亡くなったアピスが「ミイラ作りの場」に移されてアヌビスとともに休み、体液を除かれて、「黄金の館」の清らかな雪花石膏の上で整えられたと記す（エジプト史ポッドキャストの英訳による）。この地図の台の形と大きさは推定である。', S5.ram, '前13世紀');
        pLore('eclipse', spot(80, 41), 'アピスの日暮れ', 'マルコヴィッチ（2018年）によれば、メンフィスの衰えは、まことの都をアレクサンドリアに置いたプトレマイオス朝のもとで始まり、ローマ時代の行政の変化がその地位をさらに下げた。プタハとその地上の姿であるアピスの牡牛が宗教と社会の上で重んじられていたのは、遅くとも3世紀の初めの数十年までで、その後の歴史を跡づけるのは難しい。アッダーの時代（3世紀後半）に、ここでまだ牡牛が飼われていたかは確かめられない。この地図では、まだ飼われているものとして描いた（推定）。', S5.jea, '3世紀');
        pLore('julian', spot(77, 44), '長い捜索のすえに（後の時代）', 'アンミアヌス・マルケリヌス（22.14.6–7）によれば、ユリアヌス帝の時代（362年）、エジプトの長官から、長く捜したすえに新しいアピスが見つかったという知らせが届いた。この牡牛は生まれつき29の印をもち、とくに右の脇腹に三日月の形がある。定められた年数を生きると聖なる泉に沈められ、印をすべてそろえた後継ぎがメンフィスへ連れて来られる。', S5.amm, '後の時代（362年）');
        pLore('where', spot(59, 60), 'この地図について', pScope, S5.hdt, '推定');
        talker(PZD, 'keeper', '牡牛の世話をする神官 パシス（創作）', 'egyptian_priest', spot(79, 35),
          'ちょうど中庭に出してやったところだ。昔は国じゅうから人が来たと聞くが、近ごろはずいぶん静かになった。',
          [['どうやって選ぶの？', '黒い体に白い額、ほかにも決まった印がいくつもある。印のそろった子牛が見つかるまで、何年も捜すこともあるそうだ。'],
           ['あの窓は？', '聖所の窓だ。牡牛が中にいるときは、あそこからお姿を拝む。']],
          {sex: 'm', skin: '#9a6a48', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'ankle', belt: '#c8b890', mantle: null, head: 'none', props: []});
        talker(PZD, 'embalmer', 'ミイラ作りの家の番人 ペテオシリス（創作）', 'egyptian_priest', spot(21, 4),
          'この台の上で、亡くなった牡牛を整える。わしが若いころに一度だけ手伝った。それからずっと、台は乾いたままだ。',
          [['どれくらいかかるの？', '何十日もかかる。油に樹脂にナトロン、それに山のような亜麻布が要る。'],
           ['横の部屋は？', '布をしまう部屋だ。北と南に一つずつある。']],
          {sex: 'm', skin: '#8f6446', hair: '#d8d0c0', hairStyle: 'bald', beard: 'none', tunic: '#e6dcc6', len: 'ankle', belt: '#a89070', mantle: null, head: 'none', props: ['staff']});
        talker(PZD, 'visitor', '牡牛を見に来た旅人 ゼノン（創作）', 'pattig', spot(68, 32),
          'アレクサンドリアから来たんだ。祖父は、ここでアピスが中庭を跳ね回るのを見たと言っていた。',
          [['見られた？', 'いま中庭にいるよ。思っていたより小さかったけれどね。'],
           ['参道では何をしていたの？', '昔は牛どうしを闘わせたそうだ。いまはご覧のとおり、荷車が通るだけさ。']],
          {sex: 'm', skin: '#b08a68', hair: '#3a2a1c', hairStyle: 'curly', beard: 'short', tunic: '#e0d6c0', len: 'knee', belt: '#6b4a2a', mantle: {style: 'diag', color: '#5a6a8a'}, head: 'none', props: []});
        talker(PZD, 'climber', '巨像に登る少年 メリ（創作）', 'pattig', spot(50, 24),
          'この大きな王さま、ずっと寝てるの。顔の上まで登れるよ！',
          [['誰の像？', 'わかんない。おばあちゃんは、うんと昔の王さまだって。'],
           ['危なくない？', '平気。鼻の上がいちばん眺めがいいんだ。']],
          {sex: 'm', skin: '#8a5e40', hair: '#1a120c', hairStyle: 'short', beard: 'none', tunic: '#d8cbb0', len: 'knee', belt: '#6b4a2a', mantle: null, head: 'none', props: []});
        challenger({
          id: 'mem_south_gate', name: '南の門の門衛 ホルウジャ（創作）', role: 'プタハ神殿の南の門を守る門衛（創作の人物）', city: 'memphis', sprite: 'egyptian_priest', portrait: 'priest', rank: 'I', level: 20,
          label: 'プタハの南の門の試問', accolade: 'プタハの南の門', type: '神殿の記録', playerType: '伝承', theme: '南の門・アピスの中庭・参道の牛',
          look: {sex: 'm', skin: '#9a6a48', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'knee', belt: '#8a6e4a', mantle: {style: 'cape', color: '#d8ccb0'}, head: 'none', props: ['staff']},
          intro: '門をくぐる前に、この門の言い伝えを尋ねよう。',
          stance: '南の門を建てた王、アピスの中庭の屋根を支えるもの、参道で行われた催しを、ギリシア人の記述から確かめる。',
          evidence: 'ヘロドトス（2.153）は南の門とアピスの中庭を、ストラボン（17.1.31）は参道の牛の闘いを伝える。',
          sources: [S5.hdt, S5.strabo],
          questions: [
            {src: 0, q: 'ヘロドトスによれば、プタハ（ヘパイストス）の神殿に南風の方へ向いた門を造り、その向かいにアピスの中庭を築いた王は？', choices: ['プサメティコス（プサムテク1世）', 'ラメセス2世', 'ネクタネボ2世'], answer: 0, hint: 'イオニア人とカリア人の傭兵の助けで全エジプトを手にした王です。',
             explanation: 'ヘロドトス（2.153）によれば、全エジプトを手にしたプサメティコスは、メンフィスのヘパイストスの神殿に南風の方へ向いた門を造り、その向かいに、アピスが現れるとそこで飼われる中庭を築いた。', label: 'Herodotus 2.153', speech: 'この門を建てたのは、海の向こうの兵を味方にした王だ。'},
            {src: 0, q: 'ヘロドトスによれば、アピスの中庭の屋根を、柱の代わりに支えていたものは？', choices: ['高さ12ペキュスの巨像', '椰子の幹', '獅子の像'], answer: 0, hint: '人の形をしています。高さはおよそ6 mです。',
             explanation: 'ヘロドトス（2.153）によれば、中庭はぐるりと柱に囲まれ、一面に像が刻まれていた。屋根を支えるのは柱ではなく、高さ12ペキュスの巨像だった。', label: 'Herodotus 2.153', speech: '向かいの中庭を見たか。あの屋根を支えているものだ。'},
            {src: 1, q: 'ストラボンによれば、ヘパイステイオンの参道で行われる習わしだったものは？', choices: ['牛どうしの闘い', '戦車の競走', '剣闘士の試合'], answer: 0, hint: 'そのために、馬のように育てられた動物がいました。',
             explanation: 'ストラボン（17.1.31）によれば、参道の前には一つの石でできた巨像が立ち、この参道では牛どうしを闘わせる習わしがあった。牛はそのために馬のように育てられ、勝った方に賞が与えられた。', label: 'Strabo 17.1.31', speech: 'この参道は、昔はたいそうにぎやかだったそうだ。'}],
          scene: {opening: '門の塔の陰で、白い亜麻をまとい、頭を剃った男が杖を立てた。\n\n「南の門の門衛、ホルウジャだ。門をくぐる前に、この門の言い伝えを尋ねよう。」',
            choices: [{id: 'gate', label: 'この門はいつからあるの？', reply: 'ずっと昔の王が建てたと伝わる。塔の浮き彫りは、何度も塗り直されてきた。', trust: 2},
              {id: 'apis', label: 'アピスはまだいるの？', reply: '向かいの中庭にいる。もっとも、昔のようには人が来なくなった。', trust: 1},
              {id: 'pass', label: '問いを出してほしい。', reply: '三つだ。門を建てた王、中庭の屋根、そして参道の昔の催しだ。', trust: 1}],
            closing: '答えられたら、通るがいい。'}
        }, PZD, spot(57, 10));
        // the hook: the silt of the valley, the enclosure wall with the gate and its towers, the paved dromos, the colossi, the court
        // of Apis with its statues, stall, shrine of the dam and the bull, the house of embalming with its tables, the houses of the
        // town, and beyond the map the temple buildings inside the enclosure, the fields and palms (all forms: estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[PZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster, WD = h.we.wood;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const span = (x0, x1, z0, z1, y0, ht, c, m) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, ht, z1 - z0, c, m);
          const silt = St('#a99472'), silt2 = St('#9d8866'), dust = St('#bba584'), lime = St('#e2d6bc'), lime2 = St('#d3c4a4'), lime3 = St('#c7b693'),
            mud = St('#a38a66'), mud2 = St('#96805e'), mud3 = St('#b09874'), white = St('#e8e2d2'), granite = St('#9a5a4c'), granite2 = St('#874c40'),
            calc = St('#ece4d0'), calc2 = St('#dcd0b6'), dark = St('#2e2620'), black = St('#1c1814'), paint = St('#7a4a34'), blue = St('#4a6a8a'),
            palmT = St('#6e5a40'), palmL = St('#5b7a3c'), palmL2 = St('#4a6a30'), straw = St('#c9b06a'), linen = St('#efe9da');
          // the ground: silt of the valley beyond the map, beaten earth inside it
          e.quad([-200, -.02, -200], [300, -.02, -200], [300, -.02, 260], [-200, -.02, 260], silt, EA, [50, -5, 30]);
          e.quad([-.5, .02, -.5], [PW - .5, .02, -.5], [PW - .5, .02, PH - .5], [-.5, .02, PH - .5], dust, EA, [50, -5, 30]);
          e.quad([WW1 + .5, .025, .5], [PW - .5, .025, .5], [PW - .5, .025, WS0 - .5], [WW1 + .5, .025, WS0 - .5], silt2, EA, [50, -5, 7]);
          // the paved way: through the gate and south along the dromos, on beyond the map (estimates)
          e.quad([GX0 - .5, .03, 9.5], [GX1 + .5, .03, 9.5], [GX1 + .5, .03, 140], [GX0 - .5, .03, 140], lime2, PL, [63, -5, 60]);
          for (let z = 10; z < 140; z += 2) e.quad([GX0 - .5, .034, z - .5], [GX1 + .5, .034, z - .5], [GX1 + .5, .034, z + .5], [GX0 - .5, .034, z + .5], lime3, PL, [63, -5, z]);
          for (const x of [GX0 - .55, GX1 + .55]) e.quad([x - .08, .036, 17], [x + .08, .036, 17], [x + .08, .036, 140], [x - .08, .036, 140], lime, PL, [x, -5, 60]);   // kerbs
          // the enclosure wall of mud brick, battered, with a narrower top course; it runs on beyond the map (estimates)
          const wallSeg = (x0, x1, z0, z1, alongX) => {
            span(x0, x1, z0, z1, 0, 3.4, mud, MB);
            if (alongX) span(x0, x1, z0 + .3, z1 - .3, 3.4, 1.6, mud2, MB); else span(x0 + .3, x1 - .3, z0, z1, 3.4, 1.6, mud2, MB);
          };
          wallSeg(WW1 - 2.5, GX0 - .5, WS0 - .5, WS1 + .5, true); wallSeg(GX1 + .5, 260, WS0 - .5, WS1 + .5, true);
          wallSeg(WW1 - 2.5, WW1 + .5, -160, WS0 - .5, false);
          for (let x = 14; x < 260; x += 6) if (x < TWR[0][0] - 1 || x > TWR[1][1] + 1) box(x, 0, WS1 + .55, .6, 3.0, .12, mud3, MB);   // buttress lines (estimate)
          // the gate: two battered towers with a cornice and painted reliefs on their south faces, the lintel, the open leaves
          for (const [a, b] of TWR) {
            const cx = (a + b) / 2, cz = (TY0 + TY1) / 2, w = b - a + 1, d = TY1 - TY0 + 1;
            box(cx, 0, cz, w, 3, d, lime2); box(cx, 3, cz, w - .5, 3, d - .4, lime2); box(cx, 6, cz, w - 1, 3, d - .8, lime3);
            box(cx, 9, cz, w - .6, .25, d - .5, lime); box(cx, 9.25, cz, w - .9, .35, d - .8, lime2);     // the cornice
            for (let k = 0; k < 3; k++) e.quad([a + .6 + k * 2.4, 1.2, TY1 + .52], [a + 2.4 + k * 2.4, 1.2, TY1 + .52], [a + 2.4 + k * 2.4, 5.2, TY1 + .3], [a + .6 + k * 2.4, 5.2, TY1 + .3], k === 1 ? blue : paint, PL, [cx, 3, TY1 + 3]);   // faded painted reliefs
          }
          box((GX0 + GX1) / 2, 7, (TY0 + TY1) / 2, GX1 - GX0 + 1.2, 1.5, 4, lime2); box((GX0 + GX1) / 2, 8.5, (TY0 + TY1) / 2, GX1 - GX0 + 1.6, .3, 4.4, lime);
          e.quad([GX0 - .2, 7.3, TY1 - 1.5], [GX1 + .2, 7.3, TY1 - 1.5], [GX1 + .2, 8.3, TY1 - 1.5], [GX0 - .2, 8.3, TY1 - 1.5], St('#c9a64a'), PL, [63, 8, TY1]);   // the winged disc (estimate)
          for (const [x, s] of [[GX0 - .4, 1], [GX1 + .4, -1]]) box(x + s * .05, 0, TY0 + .7, .12, 5.6, 2.2, St('#6a4c30'), WD);    // the leaves, folded back
          // the standing colossi of Ramesses II before the gate, facing south (heights and forms: estimates)
          const standing = (x, z, kind) => {
            const c = kind === 'granite' ? granite : lime, c2 = kind === 'granite' ? granite2 : lime2;
            box(x, 0, z, 2, .9, 2, lime3);
            box(x, .9, z - .55, .55, 4.4, .25, c2);                             // back pillar
            box(x - .22, .9, z + .12, .3, 1.7, .32, c); box(x + .22, .9, z - .05, .3, 1.7, .32, c);   // the legs, the left one forward
            box(x, 2.6, z, .95, .7, .6, c2);                                     // the kilt
            box(x, 3.3, z, .95, 1.5, .55, c);                                    // the torso
            for (const s of [-1, 1]) box(x + s * .58, 3.3, z, .22, 1.45, .36, c);
            box(x, 4.8, z, .55, .62, .5, c);                                     // the head
            if (kind === 'granite') { box(x, 4.75, z - .03, .78, .75, .55, c2); e.prism(xi(x, z, .22, 10), 5.4, 6.2, c2, ASH); }  // nemes and crown
            else { e.prism(xi(x, z, .3, 10), 5.4, 5.9, c2, ASH); e.prism(xi(x, z, .18, 10), 5.9, 6.5, c, ASH); }          // the double crown
            box(x, 4.55, z + .27, .12, .3, .06, c2);                            // the beard
          };
          for (const [x, y, kind] of COL) standing(x + .5, y + .5, kind);
          // the colossus lying on its back, its head to the east, sunk a little in the earth (estimates)
          {
            const zc = (FAL.y0 + FAL.y1) / 2, x0 = FAL.x0 - .3;
            box(x0 + 1.6, 0, zc, 3.2, .7, 1.1, lime2); box(x0 + 1.5, .7, zc - .28, 3, .3, .4, lime); box(x0 + 1.5, .7, zc + .28, 3, .3, .4, lime);   // feet and legs
            box(x0 + 4.6, 0, zc, 3, 1.0, 1.7, lime2);                                                        // the kilt
            box(x0 + 7.6, 0, zc, 3.2, 1.05, 2.0, lime);                                                      // the chest
            for (const s of [-1, 1]) box(x0 + 7.2, .3, zc + s * 1.15, 3.6, .55, .42, lime2);                // the arms
            box(x0 + 10.1, 0, zc, 1.6, .95, 1.5, lime2); box(x0 + 10.0, .95, zc, 1.0, .25, .7, lime);       // nemes and face
            box(x0 + 11.6, 0, zc, 1.5, .7, .9, lime3);                                                       // the crown, broken
            for (let i = 0; i < 7; i++) e.prism(xi(x0 + 1 + i * 1.7, zc + (i % 2 ? 1.25 : -1.25), .55, 14), 0, .16, dust, EA);   // earth against it
          }
          // the court of Apis: the wall covered with figures, the door to the dromos, the statues bearing the beams of the roof,
          // the stall with its window, the shrine of the dam, the bull in the court, straw (all forms: estimates)
          e.quad([AC.x0 - .5, .03, AC.y0 - .5], [AC.x1 + .5, .03, AC.y0 - .5], [AC.x1 + .5, .03, AC.y1 + .5], [AC.x0 - .5, .03, AC.y1 + .5], lime2, PL, [83, -5, 35]);
          const CWH = 3.9;
          span(AC.x0 - .5, AC.x1 + .5, AC.y0 - .5, AC.y0 + .5, 0, CWH, lime2); span(AC.x0 - .5, AC.x1 + .5, AC.y1 - .5, AC.y1 + .5, 0, CWH, lime2);
          span(AC.x1 - .5, AC.x1 + .5, AC.y0 - .5, AC.y1 + .5, 0, CWH, lime2);
          span(AC.x0 - .5, AC.x0 + .5, AC.y0 - .5, AC.door[0] - .5, 0, CWH, lime2); span(AC.x0 - .5, AC.x0 + .5, AC.door[1] + .5, AC.y1 + .5, 0, CWH, lime2);
          span(AC.x0 - .9, AC.x0 + .9, AC.door[0] - 1.2, AC.door[0] - .5, 0, 4.8, lime); span(AC.x0 - .9, AC.x0 + .9, AC.door[1] + .5, AC.door[1] + 1.2, 0, 4.8, lime);   // the gateway
          span(AC.x0 - .9, AC.x0 + .9, AC.door[0] - 1.2, AC.door[1] + 1.2, 3.9, .9, lime); span(AC.x0 - 1.0, AC.x0 + 1.0, AC.door[0] - 1.3, AC.door[1] + 1.3, 4.8, .25, lime2);
          for (const [x0, z0, x1, z1] of [[AC.x0 + .52, 26, AC.x0 + .52, 32], [AC.x0 + .52, 38, AC.x0 + .52, 44], [74, AC.y0 + .52, 90, AC.y0 + .52], [74, AC.y1 - .52, 90, AC.y1 - .52]])   // the figures on the inner faces
            for (let k = 0; k < 6; k++) { const t0 = k / 6, t1 = (k + .8) / 6; e.quad([x0 + (x1 - x0) * t0, .6, z0 + (z1 - z0) * t0], [x0 + (x1 - x0) * t1, .6, z0 + (z1 - z0) * t1], [x0 + (x1 - x0) * t1, 2.6, z0 + (z1 - z0) * t1], [x0 + (x1 - x0) * t0, 2.6, z0 + (z1 - z0) * t0], k % 2 ? lime3 : paint, PL, [83, 2, 35]); }
          const statue = (x, z) => {                                           // an Osiride figure, about 6 m with its abacus
            box(x, 0, z, .8, .3, .8, lime3); box(x, .3, z, .52, 2.3, .44, lime); box(x, 2.6, z, .32, .38, .32, lime);
            box(x, 2.98, z, .46, .22, .4, lime2); box(x, 3.2, z, .74, .25, .74, lime2);
            for (const s of [-1, 1]) box(x + s * .05, 1.7, z + .2, .2, .2, .12, lime2);   // the crossed arms
          };
          for (const [x, y] of RING) statue(x, y);
          const RB = 3.45;                                                     // the beams of the roof over the walk round the court (slabs left out to show the court)
          span(74.6, 87.4, 26.6, 27.4, RB, .35, lime2); span(74.6, 87.4, 42.6, 43.4, RB, .35, lime2);
          span(74.6, 75.4, 27.4, 42.6, RB, .35, lime2); span(86.6, 87.4, 27.4, 42.6, RB, .35, lime2);
          for (const x of [75, 78, 81, 84, 87]) { span(x - .2, x + .2, AC.y0 + .5, 26.6, RB, .3, lime3); span(x - .2, x + .2, 43.4, AC.y1 - .5, RB, .3, lime3); }
          for (const z of [30, 33, 37, 40]) span(AC.x0 + .5, 74.6, z - .2, z + .2, RB, .3, lime3);
          // the stall of Apis with its window on the court, and its door
          span(STALL.x0 - .5, STALL.x1 + .5, STALL.y0 - .5, STALL.y1 + .5, 0, 3.6, lime); span(STALL.x0 - .7, STALL.x1 + .5, STALL.y0 - .7, STALL.y1 + .7, 3.6, .3, lime2);
          e.quad([STALL.x0 - .52, 1.3, 34.4], [STALL.x0 - .52, 1.3, 35.6], [STALL.x0 - .52, 2.3, 35.6], [STALL.x0 - .52, 2.3, 34.4], dark, PL, [86, 2, 35]);
          box(STALL.x0 - .55, 1.2, 35, .12, .1, 1.5, lime2); box(STALL.x0 - .55, 2.3, 35, .12, .12, 1.5, lime2);
          for (const z of [34.7, 35, 35.3]) box(STALL.x0 - .54, 1.3, z, .05, 1.0, .05, St('#6a4c30'), WD);   // the grille
          e.quad([STALL.x0 - .52, .02, 38.2], [STALL.x0 - .52, .02, 39.6], [STALL.x0 - .52, 2.4, 39.6], [STALL.x0 - .52, 2.4, 38.2], St('#5a4028'), WD, [86, 1, 39]);   // the door
          // the shrine of the dam
          span(DAM.x0 - .5, DAM.x1 + .5, DAM.y0 - .5, DAM.y1 + .5, 0, 2.4, lime); span(DAM.x0 - .7, DAM.x1 + .7, DAM.y0 - .7, DAM.y1 + .7, 2.4, .25, lime2);
          e.quad([77.5, .02, DAM.y1 + .52], [78.5, .02, DAM.y1 + .52], [78.5, 1.6, DAM.y1 + .52], [77.5, 1.6, DAM.y1 + .52], dark, PL, [78, 1, 32]);
          // the bull: black, with a white forehead and a small white mark on the flank, facing west towards the visitors
          {
            const [bx, bz] = [BULL[0] + .5, BULL[1]], hide = St('#2a221c'), hide2 = St('#3a3028');
            box(bx + .05, .5, bz, .8, .42, .44, hide);                                                   // the barrel of the body
            box(bx + .5, .52, bz, .3, .4, .4, hide); box(bx + .62, .62, bz, .14, .28, .34, hide2);      // the hindquarters, narrowing
            box(bx - .42, .5, bz, .26, .46, .42, hide); box(bx - .38, .96, bz, .22, .1, .3, hide2);      // the chest and the hump
            box(bx - .5, .36, bz, .16, .2, .14, hide);                                                   // the dewlap
            box(bx - .68, .62, bz, .22, .22, .24, hide); box(bx - .86, .5, bz, .22, .24, .2, hide); box(bx - .98, .48, bz, .06, .14, .16, hide2);   // neck, head and muzzle, a little lowered
            box(bx - .95, .64, bz, .06, .1, .12, white);                                                  // the white forehead
            for (const s of [-1, 1]) { box(bx - .8, .76, bz + s * .14, .05, .05, .12, St('#d8ccb0')); box(bx - .82, .8, bz + s * .22, .05, .1, .05, St('#d8ccb0')); }   // horns
            box(bx + .05, .66, bz - .23, .26, .12, .02, white);                                           // a mark on the flank (estimate)
            for (const [dx, dz] of [[-.42, -.14], [-.42, .14], [.52, -.14], [.52, .14]]) { box(bx + dx, .14, bz + dz, .09, .38, .09, hide); box(bx + dx, 0, bz + dz, .1, .14, .1, St('#1a1410')); }
            box(bx + .72, .4, bz, .04, .5, .04, hide);                                                 // the tail
            for (let i = 0; i < 9; i++) e.quad([79 + hash(i, 5) * 6, .035, 36 + hash(i, 6) * 4], [79.6 + hash(i, 5) * 6, .035, 36 + hash(i, 6) * 4], [79.6 + hash(i, 5) * 6, .035, 36.3 + hash(i, 6) * 4], [79 + hash(i, 5) * 6, .035, 36.3 + hash(i, 6) * 4], straw, EA, [82, -5, 38]);
            box(84.6, 0, 40.6, 1.2, .35, .4, lime3);                                                      // a trough
          }
          // the house of embalming: mud-brick walls, a limestone doorway, a paved hall with two alabaster tables carved with lions,
          // basins, jars of oil, resin and natron, and the north and south rooms with linen (all forms: estimates)
          e.quad([EH.x0 + .5, .035, EH.y0 + .5], [EH.x1 - .5, .035, EH.y0 + .5], [EH.x1 - .5, .035, EH.y1 - .5], [EH.x0 + .5, .035, EH.y1 - .5], lime2, PL, [25, -5, 7]);
          const EWH = 2.6;
          span(EH.x0 - .5, EH.x1 + .5, EH.y0 - .5, EH.y0 + .5, 0, EWH, mud, MB); span(EH.x0 - .5, EH.x1 + .5, EH.y1 - .5, EH.y1 + .5, 0, EWH, mud, MB);
          span(EH.x0 - .5, EH.x0 + .5, EH.y0 - .5, EH.y1 + .5, 0, EWH, mud, MB);
          span(EH.x1 - .5, EH.x1 + .5, EH.y0 - .5, 5.5, 0, EWH, mud, MB); span(EH.x1 - .5, EH.x1 + .5, 8.5, EH.y1 + .5, 0, EWH, mud, MB);
          span(EH.x1 - .7, EH.x1 + .7, 5.2, 5.6, 0, 3.0, lime); span(EH.x1 - .7, EH.x1 + .7, 8.4, 8.8, 0, 3.0, lime); span(EH.x1 - .7, EH.x1 + .7, 5.2, 8.8, 2.6, .5, lime);   // the doorway
          for (const [z0, z1] of [[EH.y0 + .5, 6.5], [7.5, EH.y1 - .5]]) span(29.5, 30.5, z0, z1, 0, EWH, mud2, MB);
          for (const zw of [5, 9]) { span(30.5, 33.5, zw - .5, zw + .5, 0, EWH, mud2, MB); span(34.5, 37.5, zw - .5, zw + .5, 0, EWH, mud2, MB); }
          const table = (tx, ty) => {
            const cx = tx + 1, cz = ty + .5;
            box(cx, 0, cz, 2.9, .2, 1.85, calc2);
            box(cx, .2, cz, 2.7, .5, 1.62, calc);
            for (const s of [-1, 1]) { box(cx - .1, .28, cz + s * .82, 2.2, .3, .04, calc2); box(cx + 1.3, .25, cz + s * .55, .3, .52, .32, calc2); }   // the lions along the sides, their heads at the east end
            box(cx - 1.32, .25, cz, .12, .5, .3, calc2);                                                   // the tails
            e.quad([cx - 1.2, .705, cz - .06], [cx + 1.2, .705, cz - .06], [cx + 1.2, .705, cz + .06], [cx - 1.2, .705, cz + .06], calc2, PL, [cx, .7, cz]);   // the channel
            e.prism(xi(cx - 1.75, cz, .28, 10), 0, .34, calc2, ASH); e.prism(xi(cx - 1.75, cz, .2, 10), .34, .35, dark, ASH);   // the basin at its foot
          };
          for (const [x, y] of TAB) table(x, y);
          for (let i = 0; i < 9; i++) { const x = 14 + i * 1.7, z = EH.y1 - .85; e.prism(xi(x, z, .2, 9), 0, .45, i % 3 ? mud3 : St('#8a6a4a'), EA); e.prism(xi(x, z, .12, 9), .45, .55, mud3, EA); }   // jars along the south wall
          for (let i = 0; i < 6; i++) { const x = 14.5 + i * 2.4, z = EH.y0 + .8; box(x, 0, z, .7, .55, .45, St('#7a5a3a'), WD); }                                // chests of resin and natron
          for (const [z0, n] of [[3.4, 0], [10.2, 1]]) for (let i = 0; i < 6; i++) for (let j = 0; j < 2 + (i + n) % 2; j++) box(31.5 + i, j * .26, z0 + (j % 2) * .1, .7, .24, .5, linen);   // linen in the north and south rooms
          // the houses of the town: blocks of two and three storeys, whitewash on some, windows, parapets, a dovecote or two
          HOUSES.forEach(([x0, x1, y0, y1], i) => {
            const w = x1 - x0 + 1, d = y1 - y0 + 1, n = w > 9 ? 2 : 1;
            for (let k = 0; k < n; k++) {
              const a = x0 - .4 + k * w / n, b = x0 - .6 + (k + 1) * w / n, ht = 2 + hash(i, k) * 2.2, c = [mud, mud2, mud3, white][Math.floor(hash(k, i) * 4)];
              span(a, b, y0 - .4, y1 + .4, 0, ht, c, MB); span(a, b, y0 - .4, y1 + .4, ht, .25, c === white ? lime : mud2, MB);
              span(a + .4, b - .4, y0, y1, ht, .05, mud3, MB);
              for (let j = 0; j < Math.floor((b - a) / 1.6); j++) { const wx = a + .6 + j * 1.6; e.quad([wx, ht - .9, y1 + .42], [wx + .4, ht - .9, y1 + .42], [wx + .4, ht - .4, y1 + .42], [wx, ht - .4, y1 + .42], dark, PL, [wx, 1, y1 + 2]); }
              if (hash(i, k + 7) > .7) { e.prism(xi((a + b) / 2, (y0 + y1) / 2, .9, 10), ht, ht + 1.6, white, MB); e.prism(xi((a + b) / 2, (y0 + y1) / 2, .5, 10), ht + 1.6, ht + 2.2, white, MB); }   // a dovecote
            }
            e.quad([x0 + .5, .02, y1 + .44], [x0 + 1.4, .02, y1 + .44], [x0 + 1.4, 1.6, y1 + .44], [x0 + .5, 1.6, y1 + .44], St('#5a4028'), WD, [x0, 1, y1 + 2]);   // a door
          });
          // palms: at the edges of the town and beyond the map (estimates)
          const palm = (x, z, ht) => { e.prism(xi(x, z, .14, 7), 0, ht, palmT, WD);
            for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, c = k % 2 ? palmL : palmL2; e.quad([x, ht + .1, z], [x + Math.cos(a) * 1.4, ht - .5, z + Math.sin(a) * 1.4], [x + Math.cos(a + .35) * 1.3, ht - .45, z + Math.sin(a + .35) * 1.3], [x, ht + .15, z], c, WD, [x, ht, z]); } };
          for (let i = 0; i < 40; i++) palm(-6 - hash(i, 1) * 60, -20 + hash(i, 2) * 140, 4 + hash(i, 3) * 3);
          for (let i = 0; i < 24; i++) palm(10 + hash(i, 4) * 160, PH + 4 + hash(i, 5) * 60, 4 + hash(i, 6) * 3);
          for (const [x, z] of [[26, 28.5], [40, 28.5], [58, 41.5], [68.5, 47.5], [82, 48.5], [44, 42], [26, 41.5]]) palm(x, z, 4.5 + hash(x, z) * 2);
          // beyond the map to the south: more houses along the dromos (estimates)
          for (let i = 0; i < 30; i++) { const side = i % 2 ? 1 : -1, x = 63 + side * (6 + hash(i, 8) * 40), z = PH + 2 + hash(i, 9) * 50, w = 4 + hash(i, 10) * 6, d = 4 + hash(i, 11) * 5;
            if (Math.abs(x - 63) - w / 2 < 4) continue; box(x, 0, z, w, 2 + hash(i, 12) * 2, d, [mud, mud2, mud3][i % 3], MB); }
          // beyond the map to the north, inside the enclosure: the stone wall of the inner precinct, a gate in it, and the towers of a
          // temple rising behind it (places and sizes: estimates)
          span(WW1 + .5, 200, -1.6, -.6, 0, 4.2, lime2); span(WW1 + .5, 200, -1.7, -.5, 4.2, .3, lime);
          span(60, 66, -2.0, -.2, 0, 5.4, lime); e.quad([61.5, .02, -.18], [64.5, .02, -.18], [64.5, 3.8, -.18], [61.5, 3.8, -.18], St('#6a4c30'), WD, [63, 2, 1]);
          for (const cx of [52, 74]) { box(cx, 0, -16, 16, 7, 8, lime2); box(cx, 7, -16, 15, 5, 7, lime3); box(cx, 12, -16, 15.6, .5, 7.6, lime); }
          span(60, 66, -18, -14, 0, 9.5, lime2);
          span(44, 82, -50, -20, 0, 8, lime3);                                                            // the halls behind (estimate)
          // beyond the map to the east: the court and the town go on (estimates)
          for (let i = 0; i < 12; i++) box(100 + hash(i, 13) * 60, 0, 20 + hash(i, 14) * 40, 5 + hash(i, 15) * 5, 2 + hash(i, 16) * 2, 5 + hash(i, 17) * 4, [mud, mud2, mud3][i % 3], MB);
        };
        // the crowd: people on the dromos, in the gate, at the court of Apis and in the lanes (estimates)
        {
          let seed = 607; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const T = new Set([...PZD.furniture, ...PZD.npcs, ...PZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => pFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, hd) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'p' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .35 + rnd() * .2, ph: rnd() * 2, h: hd || 0}); };
          for (const [x0, y0, x1, y1] of [[62, 61, 62, 20], [64, 58, 64, 18], [63, 50, 63, 8], [66, 9, 42, 9], [60, 4, 90, 4], [70, 21, 70, 47], [12, 29, 40, 29], [26, 42, 56, 42], [44, 61, 44, 41], [82, 48, 94, 48]])
            if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], ['jar'], []])), x0, y0, x1, y1);
          for (const [x, y] of [[76, 35], [77, 37], [76, 38]]) if (free(x, y)) add(town([]), x, y, x, y, -Math.PI / 2);
          PZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a door in the city of Memphis between the temple of Ptah and the colossus (10, 4)
        window.mhPtahSouthLate = () => {
          const MC = OVERWORLD_ZONES[MCID] || INTERIOR_ZONES[MCID]; if (!MC || PZD.__door) return; PZD.__door = true;
          const r = MC.grid[4]; if (r && r[10] !== ':') MC.grid[4] = r.slice(0, 10) + ':' + r.slice(11);
          (MC.districtDoors = MC.districtDoors || []).push({x: 10, y: 4, target: PZ, title: 'プタハ神殿の南の門', label: '北へ、プタハ神殿の南の門とアピスの中庭へ', spawn: {x: 63, y: 61}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhPtahSouth) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhPtahSouthLate(); } catch (err) { console.error(err); } return r; };
            f.__mhPtahSouth = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhPtahSouthLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(PZ);
      }
    }
    /*mh-memphis-ptah-end*/
    /*mh-narmouthis-temple*/
    {
      // ===== 2026-12-14 (21): Narmouthis (Medinet Madi) — the temple of Renenutet (Hermouthis) and Sobek with its Ptolemaic courts,
      // vestibule, portico, south gate and kiosk, the dromos with its lions and sphinxes, the shrine of Isis-Thermouthis, the house of
      // the ostraca, Temple C of the crocodiles with its vaulted room of eggs, and the grid of the town, as a traveller of the later
      // 3rd century AD might have found them, walked at 2 m a tile.
      // From the sources (read in search results and one fetched page, 2026-12-14): a long dromos lined with sphinxes led, past the
      // enormous south gate of the temenos, to a kiosk (Pisa); the Ptolemaic parts comprise a paved processional way passing through
      // an eight-columned kiosk to a portico and a transverse vestibule (Wikipedia); probably under Ptolemy Soter II three courtyards,
      // a vestibule and another temple on the north side were added (Pisa); the Middle Kingdom temple has a hall with two columns and
      // a transverse hall with three shrines, with reliefs of Amenemhat III and IV, and is the only one of its kind preserved (Pisa); in
      // the east corridor between the pharaonic temple and the temenos wall lies the shrine of Isis-Thermouthis (Pisa), with a stela of
      // the snake goddess (Bresciani and Giammarusti 2014); a high temenos was built in the Ptolemaic period, two pairs of lions line
      // the dromos (the first about 1.80 m long, with identical Greek dedications), a lioness stands east of Vogliano's kiosk, and a
      // large axial limestone altar (149 × 148 × 54 cm) stands at the southern access; the temple area was gradually abandoned at the
      // end of the 3rd or early 4th century and covered with sand, while the town lived on (Bresciani and Giammarusti 2014); Isidorus
      // dedicated four Greek poems between 88 and 80 BC, found in 1935 on the entrance pillars of the forecourt, two on each pillar
      // (Maravela); the hymns praise Isis-Hermouthis, Sokonopis, Anchoes and Porramanres, the builder of the first temple (Amenemhat
      // III), to whom the fourth is given (Jördens, MPRL); about 1500 ostraca in Egyptian and Greek were found in 1938, mostly on light
      // calcareous ware (Blasco Torres); Temple C served the cult of two crocodile mummies, and the vaulted room north of it, divided by
      // a stone wall with a basin, held more than thirty crocodile eggs; it was used until the 4th century (Wikipedia); the town was laid
      // out on a grid of about 1000 × 600 m with the temples in its western part and never had walls (Wikipedia); at least seven Coptic
      // Manichaean codices of the 4th century were said, probably wrongly, to come from Medinet Madi (Encyclopaedia Iranica).
      // The length of the dromos drawn, the distances between the parts, the size and height of every wall, gate, court and building,
      // the number and kind of the statues, the forms of the kiosk, the vestibule, the temples and the house of the ostraca, the place
      // and plan of Temple C and its room of eggs, the young crocodiles, the houses and the people are estimates.
      const PZ = 'narmouthis_sanctuary', DZ = 'narmouthis_dromos';     // the dromos map is looked up in the late hook
      if (!INTERIOR_ZONES[PZ]) {
        const S6 = {
          pisaIt: {url: 'https://egittologia.cfs.unipi.it/?p=4973', title: 'Università di Pisa, Egittologia, “Medinet Madi” (it.)'},
          pisaEn: {url: 'https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/', title: 'University of Pisa, Egyptology, “Medinet Madi” (concluded excavations)'},
          shedet: {url: 'https://journals.ekb.eg/article_87656_b89f9bd06c029633098ab2b397ffb9b9.pdf', title: 'E. Bresciani and A. Giammarusti, “Medinet Madi, the town of Amenemhat III: its new life as archaeological park in Fayum”, SHEDET 1 (2014)'},
          wiki: {url: 'https://en.wikipedia.org/wiki/Medinet_Madi', title: 'Wikipedia, “Medinet Madi”'},
          mara: {url: 'https://hf.uio.no/ifikk/english/research/news-and-events/events/guest-lectures-seminars/classics-seminar/2023/anastasia-maravela', title: 'A. Maravela, seminar abstract on the poems of Isidorus (University of Oslo, 2023)'},
          mprl: {url: 'https://mprl-series.mpg.de/media/studies/10/15/Studies10Chap12.pdf', title: 'Max Planck Research Library for the History and Development of Knowledge, Studies 10, ch. 12 (on the hymns of Isidorus)'},
          harl: {url: 'https://www.philipharland.com/Blog/?p=18254', title: 'P. Harland, “Isidoros’ hymns in praise of the goddess Hermouthis” (tr. after Vanderlip 1972)'},
          ostr: {url: 'https://books.openedition.org/cths/1200', title: 'A. I. Blasco Torres, “Les ostraca de Narmouthis dans le contexte du bilinguisme gréco-égyptien de l’époque romaine” (CTHS)'},
          pisaNews: {url: 'https://wwwnew2.unipi.it/index.php/english-news/item/174-discovering-the-archaeological-park-of-medinet-madi', title: 'University of Pisa news, “Discovering the archaeological park of Medinet Madi”'},
          iran: {url: 'https://www.iranicaonline.org/articles/coptic-manichean-texts', title: 'Encyclopaedia Iranica, “Coptic Manichean texts”'}
        };
        const PW = 72, PH = 108, AX = 30;                                 // the axis of the temple and the dromos runs north–south at x = 30
        const TEM = {x0: 18, x1: 46, y0: 0, y1: 40};                       // the temenos: walls 2 tiles thick (height: estimate)
        const TB = {x0: 24, x1: 36, y0: 1, y1: 7};                         // Temple B, behind Temple A, facing north (estimate)
        const TA = {x0: 26, x1: 34, y0: 9, y1: 17};                        // the Middle Kingdom temple (Temple A), facing south (size: estimate)
        const CW = {x0: 23, x1: 37, y0: 18, y1: 33};                       // the courts and the vestibule between Temple A and the portico
        const CROSS = [22, 26, 29], VS = 33;                               // cross walls of the three courts and the vestibule, its south front
        const PORT = 35, PCOL = [24, 26, 28, 32, 34, 36];                  // the portico and its columns
        const GATE = {y0: 38, y1: 40, t0: [23, 28], t1: [32, 37], ty0: 37, ty1: 41};   // the south gate of the temenos and its towers
        const KI = {y0: 43, y1: 49, cols: [43, 45, 47, 49]};               // the kiosk of eight columns at x 28 and 32
        const DR = {x0: 28, x1: 32, y0: 51};                               // the dromos, on to the south edge
        const ISIS = {x0: 38, x1: 42, y0: 11, y1: 15}, OST = {x0: 40, x1: 44, y0: 27, y1: 33};
        const TC = {x0: 52, x1: 68, y0: 3, y1: 25, door: [14, 16]}, NUR = {x0: 54, x1: 66, y0: 4, y1: 8}, TCS = {x0: 60, x1: 66, y0: 13, y1: 19};
        const POOL = {x0: 55, x1: 57, y0: 18, y1: 21};
        const STAT = [];                                                   // the statues along the dromos: [x, y, kind]
        for (let y = 53, k = 0; y < PH - 3; y += 4, k++) STAT.push([DR.x0 - 2, y, k < 2 ? 'lion' : 'sphinx'], [DR.x1 + 2, y, k < 2 ? 'lion' : 'sphinx']);
        const LIONESS = [35, 46], ALTAR = [AX, PH - 6];
        const HOUSES = [[2, 9, 3, 12], [11, 16, 3, 10], [2, 8, 16, 26], [11, 16, 14, 22], [2, 9, 30, 38], [11, 16, 26, 36],
          [2, 10, 44, 52], [13, 23, 44, 50], [2, 9, 56, 66], [12, 23, 54, 62], [2, 11, 70, 80], [14, 23, 66, 76], [2, 10, 84, 94], [13, 23, 80, 90], [2, 12, 98, 105], [15, 23, 94, 104],
          [50, 58, 29, 37], [61, 69, 28, 36], [38, 45, 44, 52], [48, 58, 42, 50], [61, 69, 40, 49], [37, 44, 56, 66], [48, 57, 54, 62], [61, 69, 53, 62],
          [37, 45, 70, 80], [49, 58, 66, 76], [62, 69, 66, 76], [37, 44, 84, 94], [48, 57, 80, 90], [61, 69, 80, 92], [37, 46, 98, 105], [50, 60, 95, 105], [63, 69, 96, 105]];
        const pGrid = (() => {
          const g = []; for (let y = 0; y < PH; y++) { const r = []; for (let x = 0; x < PW; x++) r.push(x === 0 || y === 0 || x === PW - 1 || y === PH - 1 ? 'L' : '.'); g.push(r); }
          const set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
          const fill = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
          for (let x = DR.x0; x <= DR.x1; x++) set(x, PH - 1, '.');                              // the way back along the dromos
          // the temenos: west and east walls, the south wall with the gate; the north wall lies beyond the map
          fill(TEM.x0, TEM.x0 + 1, 1, TEM.y1, 'L'); fill(TEM.x1 - 1, TEM.x1, 1, TEM.y1, 'L');
          for (let y = GATE.y0; y <= GATE.y1; y++) for (let x = TEM.x0; x <= TEM.x1; x++) if (x < 29 || x > 31) set(x, y, 'L');
          fill(GATE.t0[0], GATE.t0[1], GATE.ty0, GATE.ty1, 'L'); fill(GATE.t1[0], GATE.t1[1], GATE.ty0, GATE.ty1, 'L');
          fill(TB.x0, TB.x1, TB.y0, TB.y1, 'L');
          // Temple A: walls, the portico of two columns on the south, the three shrines on the north
          for (let y = TA.y0; y <= TA.y1; y++) { set(TA.x0, y, 'L'); set(TA.x1, y, 'L'); }
          for (let x = TA.x0; x <= TA.x1; x++) set(x, TA.y0, 'L');
          for (const x of [27, 28, 30, 32, 33]) set(x, TA.y0 + 1, 'L');                         // the shrines, with the walk before them
          for (let x = TA.x0; x <= TA.x1; x++) if (x < 29 || x > 31) set(x, 13, 'L');            // the wall between the hall and the transverse hall
          set(28, 15, 'L'); set(32, 15, 'L');                                                    // the two columns
          // the courts and the vestibule: side walls, cross walls with doors on the axis, the hymn pillars on the front
          for (let y = CW.y0; y <= CW.y1; y++) { set(CW.x0, y, 'L'); set(CW.x1, y, 'L'); }
          for (const y of [...CROSS, VS]) for (let x = CW.x0; x <= CW.x1; x++) if (x < 29 || x > 31) set(x, y, 'L');
          for (const x of PCOL) set(x, PORT, 'L');
          fill(28, 28, KI.y0, KI.y1, 'L'); fill(32, 32, KI.y0, KI.y1, 'L');                       // the columns of the kiosk and the screens between them
          // the shrine of Isis-Thermouthis (door on the west), the house of the ostraca (door on the west)
          for (let y = ISIS.y0; y <= ISIS.y1; y++) { set(ISIS.x0, y, y === 13 ? '.' : 'L'); set(ISIS.x1, y, 'L'); }
          for (let x = ISIS.x0; x <= ISIS.x1; x++) { set(x, ISIS.y0, 'L'); set(x, ISIS.y1, 'L'); }
          set(41, 12, 'L');                                                                       // the stela
          for (let y = OST.y0; y <= OST.y1; y++) { set(OST.x0, y, y === 30 || y === 31 ? '.' : 'L'); set(OST.x1, y, 'L'); }
          for (let x = OST.x0; x <= OST.x1; x++) { set(x, OST.y0, 'L'); set(x, OST.y1, 'L'); }
          set(43, 29, 'L'); set(43, 31, 'L');                                                     // the two jars of ostraca
          // Temple C: its enclosure with the door on the west, the vaulted room of eggs on the north, the shrine of the two mummies,
          // a basin of young crocodiles
          for (let y = TC.y0; y <= TC.y1; y++) { set(TC.x1, y, 'L'); if (y < TC.door[0] || y > TC.door[1]) set(TC.x0, y, 'L'); }
          for (let x = TC.x0; x <= TC.x1; x++) { set(x, TC.y0, 'L'); set(x, TC.y1, 'L'); }
          for (let x = NUR.x0; x <= NUR.x1; x++) set(x, NUR.y1 + 1, x === 59 || x === 60 ? '.' : 'L');   // the front wall of the room of eggs
          fill(NUR.x0 - 1, NUR.x0 - 1, NUR.y0, NUR.y1 + 1, 'L'); fill(NUR.x1 + 1, NUR.x1 + 1, NUR.y0, NUR.y1 + 1, 'L');   // and its ends
          for (let y = NUR.y0; y <= NUR.y1; y++) set(60, y, y === 8 ? '.' : 'L');                 // the stone wall that divides it
          set(61, 5, 'L'); set(61, 6, 'L');                                                       // the basin of eggs against the wall
          for (let y = TCS.y0; y <= TCS.y1; y++) { set(TCS.x0, y, y === 16 ? '.' : 'L'); }
          for (let x = TCS.x0; x <= TCS.x1; x++) { set(x, TCS.y0, 'L'); set(x, TCS.y1, 'L'); }
          set(63, 15, 'L'); set(63, 17, 'L');                                                     // the two biers
          fill(POOL.x0, POOL.x1, POOL.y0, POOL.y1, 'L');
          for (const [x, y] of STAT) set(x, y, 'L');
          set(...LIONESS, 'L'); set(...ALTAR, 'L');
          for (const [x0, x1, y0, y1] of HOUSES) fill(x0, x1, y0, y1, 'L');
          return g.map(r => r.join(''));
        })();
        const pFree = (x, y) => pGrid[y] && pGrid[y][x] === '.';
        const pScope = 'ナルムティス（今のメディネト・マーディ）のレネヌテト（ヘルムーティス）とソベクの神殿――中王国の神殿、プトレマイオス朝の三つの中庭と前室、柱廊、神域の南の大門、八本柱のキオスク、獅子とスフィンクスの並ぶ参道、イシス＝テルムティスの小祠、陶片の見つかった建物、ワニの神殿（神殿C）とその卵の部屋――と町の碁盤目の一部を、3世紀後半の旅人が見たであろう姿として、1マス2 mで描いた推定図です。各部の順序と名前（ピサ大学、ウィキペディア）、獅子の対と雌獅子と軸の上の祭壇の大きさ、高い周壁、神域が3世紀末から4世紀初めに砂に埋もれていったこと（ブレシャーニとジャンマルスティ）、イシドロスの四つの詩とその場所（マラヴェラ）、陶片の数（ブラスコ・トレス）、神殿Cと卵の部屋（ウィキペディア、ピサ大学）は、示した出典によります。描いた参道の長さ、各部のあいだの距離、壁・門・中庭・建物の大きさと高さ、像の数と種類、キオスク・前室・神殿・陶片の建物の形、神殿Cとその卵の部屋の場所と形、子ワニ、家並み、人物は、すべて推定です。';
        const PZD = {id: PZ, parentZone: DZ, parentCity: 'narmouthis', cityNodeId: 'narmouthis', indoor: true, isDistrictRoom: true, interiorKind: 'temple', siteFloor: true, trueScale: true,
          mergeWalls: true, noCut: false, cutR: .9, openAir: true,
          title: 'ナルムティス — レネヌテトとソベクの神殿', shortTitle: 'ナルムティス — レネヌテトとソベクの神殿', sub: '3世紀の姿の推定図（1マス2 m）', badgeType: 'ナルムティスの神殿', theme: 'egypt_temple',
          grid: pGrid, spawn: {x: AX, y: PH - 3}, landmarks: [], furniture: [], npcs: [], exits: {}, wildEncounters: [], arch3d: 'hall', archStyle: 'egypt', columnH: 3.0, wallH: 3.0, camPitch: .9, camDist: 14,
          archOverrides: {wall: '#c8ae84', wall2: '#b49870', band: '#8a6e4a', floor: '#c6b08a', floor2: '#bba47e'}, districtDoors: [], crowdR: 30, crowdMax: 20,
          hint: '南の端（参道）から入ります。北へ進むと、獅子とスフィンクスの並ぶ参道、八本柱のキオスク、神域の南の大門。門をくぐると柱廊、イシドロスの詩が刻まれた門柱、三つの中庭、そして中王国の神殿があります。神域の東の廊下にイシスの小祠と陶片の建物、神域の東の通りの向こうにワニの神殿があります。南の端から参道の地図へ戻れます。',
          siteScope: pScope, historyNote: pScope, loreKind: '史料の記録', siteArtwork: null};
        INTERIOR_ZONES[PZ] = PZD;
        for (let x = DR.x0; x <= DR.x1; x++) PZD.districtDoors.push({x, y: PH - 1, target: DZ, title: 'ナルムーティスの参道', label: '参道を南へ戻る', spawn: {x: 7, y: 5}});
        const used = new Set(PZD.districtDoors.map(d => d.x + ',' + d.y));
        for (let x = DR.x0; x <= DR.x1; x++) for (let y = 0; y < PH; y++) used.add(x + ',' + y);       // the axis stays open from end to end
        for (const k of ['38,13', '39,13', '37,13', '40,30', '40,31', '39,30', '39,31', '41,30', '41,31', '52,14', '52,15', '52,16', '51,15', '53,15',
          '59,9', '60,9', '59,10', '60,10', '60,8', '60,16', '59,16', '61,16', '24,35', '25,35']) used.add(k);
        for (let y = 1; y < PH; y++) for (const x of [20, 21, 22, 38, 39]) if (y <= 37) used.add(x + ',' + y);    // the corridors round the courts stay open
        const spot = (px, py) => { let best = null, bd = 1e9;
          for (let y = 1; y < PH - 1; y++) for (let x = 1; x < PW - 1; x++) {
            if (!pFree(x, y) || used.has(x + ',' + y)) continue;
            if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => pFree(x + a, y + b) && !used.has((x + a) + ',' + (y + b)))) continue;
            const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = [x, y]; } }
          used.add(best[0] + ',' + best[1]); return best; };
        const pLore = (key, at, title, text, src, period) => { const [x, y] = at; lore(PZD, key, x, y, 'stoneblock', title, text, src, period); };
        pLore('gate', spot(26, 43), '巨大な南の門', 'ピサ大学の調査の解説によれば、スフィンクスの並ぶ長い参道は、神域の囲いの巨大な南の門を過ぎて、キオスクへ続いていた。神域とその付属の建物は遺跡のなかでいちばん大事な部分だが、メディネト・マーディには前2千年紀からキリスト教時代の終わりまでの遺跡があり、まだ調べられていない所が多い。この地図の門の大きさと高さは推定である。', S6.pisaIt, 'プトレマイオス朝');
        pLore('kiosk', spot(34, 43), '八本柱のキオスク', 'ウィキペディアによれば、神殿のプトレマイオス朝の部分は、八本の柱のキオスクを通り抜ける舗装された行列の道と、その先の柱廊と横長の前室からなる。プトレマイオス朝の町は碁盤目に区切られ、およそ1000 × 600 mの広さがあり、おもな神殿は町の西の部分にあった。町に城壁はなかった。この地図のキオスクの屋根と柱の形は推定である。', S6.wiki, 'プトレマイオス朝');
        pLore('lions', spot(26, 51), '参道の獅子と、軸の上の祭壇', 'ブレシャーニとジャンマルスティ（2014年）によれば、参道には二対の獅子の像が並ぶ。最初の一対は長さ約1.80 mで、四角い台の上にあり、同じギリシア語の奉納文が刻まれている。参道からのぼる斜路は、ヘレニズム風の天蓋の建物に続き、それがのちにキオスクに改められた。ヴォリアーノのキオスクの東側には、台が192 × 55 cmの雌獅子の像がある。南の入口には、石灰岩の大きな祭壇（149 × 148 cm、高さ54 cm）が軸の上に置かれている。この地図の像の数と並びは推定である。', S6.shedet, 'プトレマイオス朝');
        pLore('hymns', spot(26, 34), 'イシドロスの四つの詩', 'マラヴェラによれば、前88年から前80年のあいだに、イシドロスという、ほかに知られないギリシア系エジプト人が、ナルムティスの南の神殿のイシス＝ヘルムーティスと、ともに住む神々のために、四つのギリシア語の詩を捧げた。詩は1935年に、神殿の前庭の入口の門柱で、もとの場所のまま見つかった。門柱にはそれぞれ二つずつ、六脚韻の詩と哀歌調の詩が一つずつ刻まれている。', S6.mara, '前1世紀');
        pLore('porramanres', spot(34, 31), '神となった王ポラマンレス', 'マックス・プランク研究叢書の一章によれば、イシドロスの詩は、エジプトの言葉でも文字でもなくギリシア語で書かれているが、たたえているのは土地の神々――イシス＝レネヌテト（ギリシア語でイシス＝ヘルムーティス）、ソコノピス、アンコエス――と、ポラマンレスの名で呼ばれる、ナルムティスの最初の神殿を建てた王アメンエムハト3世である。四つ目の詩は、まるごとこの王に捧げられている。', S6.mprl, '前1世紀');
        pLore('templeA', spot(30, 19), '中王国の神殿', 'ピサ大学の解説によれば、ヴォリアーノは1935年から1939年にかけて、エジプトで今のところただ一つ、文字と彫刻に満ちたまま残る中王国の神殿を掘り出した。神殿はプトレマイオス朝とローマ時代の増築に囲まれて守られていた。ファイユームの主であるワニの神ソベクは、ここの神聖文字の文書で「ジアの生けるレネヌト」と呼ばれる蛇の女神と結びつけられていた。アメンエムハト3世と後継ぎのアメンエムハト4世が壁の浮き彫りに表され、神殿には二本の柱の広間と、三つの祠をもつ横長の間がある。', S6.pisaEn, '前19世紀');
        pLore('courts', spot(26, 24), '三つの中庭', 'ピサ大学の解説によれば、プトレマイオス朝の時代、おそらくプトレマイオス9世ソテル2世のもとで、三つの中庭と前室、そして北側に接するもう一つの神殿が、中王国の神殿に加えられた。この地図の中庭の広さと壁の高さは推定である。', S6.pisaEn, '前2〜前1世紀');
        pLore('isis', spot(39, 17), 'イシス＝テルムティスの小祠', 'ピサ大学の解説によれば、ファラオの神殿と神域の壁のあいだの東の廊下で、女性の姿をした立体のイシス＝テルムティスの小祠が見つかった。ブレシャーニとジャンマルスティ（2014年）は、そこに蛇の女神テルムティスの石の碑があると記す。この地図の小祠の大きさと形は推定である。', S6.pisaIt, 'プトレマイオス朝〜ローマ時代');
        pLore('ostraca', spot(39, 34), '陶片の文書', 'ブラスコ・トレスによれば、ナルムティスの文書は、1938年にヴォリアーノの率いた第四次の発掘で見つかり、エジプト語とギリシア語で書かれた約1500点の陶片（オストラコン）からなる。陶片の多くは明るい色の石灰質の土器で、書き手たちは墨がよく映えるこの種のかけらを好んだ。ナイルの赤い土の陶片は少ない。文字はふつう、かけらの外側のふくらんだ面に書かれている。', S6.ostr, '2〜3世紀');
        pLore('templeC', spot(50, 15), 'ワニの神殿（神殿C）', 'ウィキペディアによれば、発掘者が神殿Cと名づけたこの神殿は、二体のワニのミイラの祭儀のためのもので、1995年から1999年に発掘された。神殿の北で丸天井の部屋が見つかり、中は石の壁で二つに分けられ、壁に接して水盤がある。水盤からは30個を超えるワニの卵が見つかり、この部屋が子ワニを育てる所だったことを示すと考えられる。神殿の建物群は4世紀まで使われ、そのあと捨てられた。この地図の神殿Cの位置と形は推定である。', S6.wiki, 'プトレマイオス朝〜4世紀');
        pLore('nursery', spot(58, 11), '卵を温めた丸天井', 'ピサ大学の知らせによれば、プトレマイオス朝の神殿で特に興味深いのは、かつてワニの卵を孵すのに使われた丸天井の建物である。エッダ・ブレシャーニによれば、ここでは聖なるワニが育てられていた。この地図の部屋の大きさと、水盤のそばの子ワニは推定である。卵が見えるように、部屋の東半分は天井を外して描いた。', S6.pisaNews, 'プトレマイオス朝');
        pLore('decline', spot(34, 52), '砂に埋もれてゆく神域', 'ブレシャーニとジャンマルスティ（2014年）によれば、2世紀から4世紀にも町には人が住んでいたが、神殿の区域は3世紀の終わりから4世紀の初めにかけて少しずつ捨てられ、砂と瓦礫に覆われていった。人々は南へ移った。のちディオクレティアヌス帝の時代には、町の東の端に50 × 50 mの砦が築かれ、ヌミディア人の第四歩兵大隊が置かれた。アッダーの時代（3世紀後半）は、神域が静かになり始めたころにあたる。', S6.shedet, '3世紀');
        pLore('codices', spot(48, 40), 'マニ教の写本（後の時代）', 'イラン百科事典によれば、少なくとも七冊の4世紀のコプト語のマニ教のパピルス写本が、メディネト・マーディ（ギリシア語でナルムティス）から出たと言われてきた（おそらく誤りとされる）。写本は1929年に見つかり、交渉のすえチェスター・ビーティーとカール・シュミットが買い取った。七冊には、マニ教の詩編、シュナクシス、二つの版の『ケファライア』、説教集、行伝、マニの書簡集が含まれる。', S6.iran, '後の時代（4世紀）');
        pLore('where', spot(33, PH - 4), 'この地図について', pScope, S6.wiki, '推定');
        talker(PZD, 'scribe', '陶片に書く神官の書記 ハルパエシス（創作）', 'egyptian_priest', spot(41, 32),
          '白い陶片に、明日の手本を書いているところだ。デモティックとギリシア語を並べてね。',
          [['どうして陶片に？', 'パピルスは高い。明るい色の壺のかけらなら、墨がよく映える。'],
           ['誰が読むの？', '神殿の若い者たちだ。文字も、星の読み方も、ここで覚える。']],
          {sex: 'm', skin: '#9a6a48', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'ankle', belt: '#b8a07a', mantle: null, head: 'none', props: []});
        talker(PZD, 'crockeeper', 'ワニを育てる神官 パケブキス（創作）', 'egyptian_priest', spot(57, 12),
          '卵はあの水盤のそばで、温かく眠っている。生まれた子は、いつか聖なるワニになる。',
          [['ワニを育てるの？', 'ソベクさまのためにな。死んだワニはミイラにして、奥の祠に祀る。'],
           ['怖くない？', '小さいうちはかわいいものさ。大きくなったら……まあ、そのときは逃げる。']],
          {sex: 'm', skin: '#8f6446', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#e6dcc6', len: 'knee', belt: '#8a6e4a', mantle: null, head: 'none', props: ['staff']});
        talker(PZD, 'reader', 'イシドロスの詩を読む女 タエシス（創作）', 'pattig', spot(34, 34),
          'この門柱の詩はギリシア語なの。でも、うたっているのはわたしたちのヘルムーティスさま。',
          [['何と書いてあるの？', '女神はいろいろな名で呼ばれるけれど、ほんとうはひとり。エジプト人は「ティウイス」と呼ぶ、って。'],
           ['誰が書いたの？', 'イシドロスという人。ずっと昔の人よ。名前が詩の終わりに刻んであるわ。']],
          {sex: 'f', skin: '#a07656', hair: '#1c140e', hairStyle: 'long', beard: 'none', tunic: '#d8c8a8', len: 'ankle', belt: '#7a5a3a', mantle: {style: 'veil', color: '#8a5a4a'}, head: 'none', props: []});
        talker(PZD, 'farmer', '祭りの話をする農夫 オルセヌーフィス（創作）', 'pattig', spot(34, 56),
          'パコンの月には女神の祭りがあって、近くの村からも人が来るんだ。',
          [['どんな祭り？', '参道を行列が歩いて、みんなで歌う。帰り道は、腹いっぱい食べて飲む。'],
           ['近ごろは？', '人は減ったね。参道の砂を掃く者も少なくなった。']],
          {sex: 'm', skin: '#8a5e40', hair: '#2a1c12', hairStyle: 'short', beard: 'short', tunic: '#cbb894', len: 'knee', belt: '#5a3a22', mantle: null, head: 'none', props: []});
        challenger({
          id: 'narm_kiosk', name: 'キオスクの番人 ストトエティス（創作）', role: 'ナルムティスの神殿のキオスクを守る神官（創作の人物）', city: 'narmouthis', sprite: 'egyptian_priest', portrait: 'priest', rank: 'I', level: 21,
          label: 'ナルムティスのキオスクの試問', accolade: 'ナルムティスのキオスク', type: '神殿の記録', playerType: '伝承', theme: 'イシドロスの詩・ポラマンレス・ワニの卵',
          look: {sex: 'm', skin: '#9a6a48', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#ece6d6', len: 'knee', belt: '#8a6e4a', mantle: {style: 'cape', color: '#d8ccb0'}, head: 'none', props: ['staff']},
          intro: '女神の門をくぐる前に、この神殿の言い伝えを尋ねよう。',
          stance: '門柱の詩の数、詩がたたえる王の名、ワニの神殿の部屋で見つかったものを、記録から確かめる。',
          evidence: 'マラヴェラはイシドロスの詩とその場所を、マックス・プランク研究叢書の一章は詩がたたえる神々と王を、ウィキペディアは神殿Cの卵の部屋を伝える。',
          sources: [S6.mara, S6.mprl, S6.wiki],
          questions: [
            {src: 0, q: 'イシドロスが神殿の前庭の入口の門柱に刻ませたギリシア語の詩は、いくつ？', choices: ['四つ', '二つ', '七つ'], answer: 0, hint: '二本の門柱に、二つずつ刻まれています。',
             explanation: 'マラヴェラによれば、イシドロスは前88年から前80年のあいだに四つのギリシア語の詩を捧げ、詩は門柱にそれぞれ二つずつ、六脚韻の詩と哀歌調の詩が一つずつ刻まれていた。', label: 'Maravela (Oslo 2023)', speech: '門柱を見てきたか。数えてみるといい。'},
            {src: 1, q: 'イシドロスの詩で、ポラマンレスの名でたたえられる、ナルムティスの最初の神殿を建てた王は？', choices: ['アメンエムハト3世', 'ラメセス2世', 'プトレマイオス9世ソテル2世'], answer: 0, hint: '中王国の王で、ファイユームの開拓を進めました。',
             explanation: 'マックス・プランク研究叢書の一章によれば、詩はポラマンレスの名で、ナルムティスの最初の神殿を建てた王アメンエムハト3世をたたえ、四つ目の詩はまるごとこの王に捧げられている。', label: 'MPRL Studies 10, ch. 12', speech: '奥の古い神殿を建てた王は、いまも神として祀られている。'},
            {src: 2, q: 'ワニの神殿（神殿C）の北の丸天井の部屋で、水盤から見つかったものは？', choices: ['30個を超えるワニの卵', '金の女神像', 'パピルスの巻物の束'], answer: 0, hint: 'この部屋は、子ワニを育てる所だったと考えられています。',
             explanation: 'ウィキペディアによれば、神殿Cの北の丸天井の部屋は石の壁で二つに分けられ、壁に接した水盤から30個を超えるワニの卵が見つかった。', label: 'Wikipedia, Medinet Madi', speech: '東の神殿の番人に聞けば、すぐにわかることだ。'}],
          scene: {opening: '八本の柱の陰で、頭を剃った神官が杖を軽く鳴らした。\n\n「キオスクの番人、ストトエティスだ。女神の門をくぐる前に、この神殿の言い伝えを尋ねよう。」',
            choices: [{id: 'goddess', label: 'ここの女神は？', reply: 'ヘルムーティスさま。蛇のお姿で、麦と倉を守ってくださる。ギリシア人はイシスとも呼ぶ。', trust: 2},
              {id: 'quiet', label: '人が少ないね。', reply: '昔ほどではない。それでも、祭りの日には参道がいっぱいになる。', trust: 1},
              {id: 'ask', label: '問いを出してほしい。', reply: '三つだ。門柱の詩、詩がたたえる王、そして東の神殿の卵だ。', trust: 1}],
            closing: '答えられたら、女神の門をくぐるがいい。'}
        }, PZD, spot(26, 47));
        // the hook: the desert and the silt, the paved dromos with its lions and sphinxes and the altar, the kiosk, the gate and the
        // temenos, the portico, the hymn pillars, the vestibule and the courts, Temple A with its two columns and three shrines,
        // Temple B, the shrine of Isis, the house of the ostraca, Temple C with its room of eggs, its shrine and a basin of young
        // crocodiles, the houses of the town, sand drifting against the walls (all forms: estimates)
        (window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {})[PZ] = (e, zz, h) => {
          const St = h.St, xi = h.xi, MB = h.we.mudbrick, PL = h.we.plaster, EA = h.we.earth, ASH = h.we.ashlar || h.we.plaster, WD = h.we.wood;
          const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
          const box = (x, y0, z, w, ht, d, c, m = ASH) => e.box(x, y0, z, w, ht, d, c, m);
          const span = (x0, x1, z0, z1, y0, ht, c, m) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, ht, z1 - z0, c, m);
          const sand = St('#d6bf92'), sand2 = St('#cbb284'), dust = St('#c9b38a'), lime = St('#e4d8be'), lime2 = St('#d6c8a8'), lime3 = St('#c8b896'),
            mud = St('#a88e68'), mud2 = St('#9a8260'), mud3 = St('#b49c78'), white = St('#ebe5d6'), dark = St('#2e2620'), paint = St('#8a5236'), blue = St('#4a6a8a'),
            green = St('#5a7a4a'), croc = St('#4a5a3a'), croc2 = St('#3a4a2e'), egg = St('#f2ecdc'), water = St('#5e7f86'), palmT = St('#6e5a40'), palmL = St('#5b7a3c'), palmL2 = St('#4a6a30');
          // the ground: desert beyond the map, beaten sand inside it, a drift of sand against the west walls
          e.quad([-200, -.02, -200], [300, -.02, -200], [300, -.02, 300], [-200, -.02, 300], sand, EA, [40, -5, 60]);
          e.quad([-.5, .02, -.5], [PW - .5, .02, -.5], [PW - .5, .02, PH - .5], [-.5, .02, PH - .5], dust, EA, [36, -5, 54]);
          e.quad([TEM.x0 + 1.5, .025, .5], [TEM.x1 - 1.5, .025, .5], [TEM.x1 - 1.5, .025, GATE.y0 - .5], [TEM.x0 + 1.5, .025, GATE.y0 - .5], sand2, EA, [32, -5, 20]);
          for (let i = 0; i < 14; i++) e.prism(xi(-2 - hash(i, 1) * 30, hash(i, 2) * 110, 3 + hash(i, 3) * 4, 14), 0, .3 + hash(i, 4) * .6, sand2, EA);   // dunes to the west
          // the paved way: along the dromos, through the kiosk and the gate to the vestibule, and on south beyond the map
          e.quad([DR.x0 - .5, .03, VS + .5], [DR.x1 + .5, .03, VS + .5], [DR.x1 + .5, .03, 200], [DR.x0 - .5, .03, 200], lime2, PL, [AX, -5, 80]);
          for (let z = VS + 1; z < 200; z += 2) e.quad([DR.x0 - .5, .034, z - .5], [DR.x1 + .5, .034, z - .5], [DR.x1 + .5, .034, z + .5], [DR.x0 - .5, .034, z + .5], lime3, PL, [AX, -5, z]);
          e.quad([CW.x0 + .5, .03, CW.y0 - .5], [CW.x1 - .5, .03, CW.y0 - .5], [CW.x1 - .5, .03, VS + .5], [CW.x0 + .5, .03, VS + .5], lime3, PL, [AX, -5, 26]);
          // the statues along the dromos: two pairs of lions, then sphinxes, facing the way (sizes: estimates)
          const lying = (x, z, face, kind) => {                              // face: +1 looks east, -1 west
            box(x, 0, z, .9, .25, 1.0, lime3);
            box(x - face * .05, .25, z + .1, .48, .38, .78, lime);                                 // the body
            box(x + face * .04, .25, z - .38, .5, .55, .3, lime);                                  // the forepart
            for (const s of [-1, 1]) box(x + s * .16, .25, z - .58, .12, .1, .28, lime2);         // the paws
            if (kind === 'sphinx') { box(x, .8, z - .42, .3, .32, .28, lime); box(x, .78, z - .42, .44, .36, .2, lime2); }   // a human head with the headcloth
            else { box(x, .72, z - .44, .34, .3, .3, lime); box(x, .7, z - .4, .46, .38, .22, lime2); }                       // a lion's head and mane
          };
          for (const [x, y, kind] of STAT) lying(x, y, x < AX ? 1 : -1, kind);
          { const [x, y] = LIONESS; box(x, 0, y, .96, .25, .5, lime3); box(x, .25, y, .9, .36, .4, lime); box(x - .32, .25, y, .3, .55, .38, lime); box(x - .5, .62, y, .22, .24, .28, lime2); }
          { const [x, y] = ALTAR; box(x, 0, y, .75, .27, .74, lime); box(x, .27, y, .8, .06, .8, lime2); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(x + a * .32, .33, y + b * .32, .12, .08, .12, lime2); }
          // the kiosk: eight columns with floral capitals, architraves and low screens on its sides (forms: estimates)
          for (const y of KI.cols) for (const x of [28, 32]) {
            box(x, 0, y, .6, .2, .6, lime2); e.prism(xi(x, y, .26, 10), .2, 2.8, lime, ASH); e.prism(xi(x, y, .38, 10), 2.8, 3.25, lime2, ASH); box(x, 3.25, y, .7, .22, .7, lime3);
            if (y !== KI.cols[KI.cols.length - 1]) box(x, 0, y + 1, .2, 1.1, 1.4, lime2);              // the screen walls between the columns
          }
          for (const x of [28, 32]) span(x - .35, x + .35, KI.y0 - .4, KI.y1 + .4, 3.47, .45, lime2);
          for (const y of [KI.y0, KI.y1]) span(27.6, 32.4, y - .35, y + .35, 3.47, .45, lime2);
          for (const y of [45, 47]) span(27.8, 32.2, y - .12, y + .12, 3.5, .3, lime3);
          // the temenos of mud brick, high, with a narrower top; it runs on beyond the map to the north (estimates)
          const TWH = 4.2;
          for (const x0 of [TEM.x0 - .5, TEM.x1 - 1.5]) { span(x0, x0 + 2, -60, GATE.y1 + .5, 0, TWH - 1, mud, MB); span(x0 + .25, x0 + 1.75, -60, GATE.y1 + .5, TWH - 1, 1, mud2, MB); }
          for (const [a, b] of [[TEM.x0 - .5, 28.5], [31.5, TEM.x1 + .5]]) { span(a, b, GATE.y0 - .5, GATE.y1 + .5, 0, TWH - 1, mud, MB); span(a, b, GATE.y0 - .25, GATE.y1 + .25, TWH - 1, 1, mud2, MB); }
          span(TEM.x0 - .5, TEM.x1 + .5, -61, -59, 0, TWH, mud, MB);
          // the south gate: two stone towers, a lintel with a cornice, painted reliefs on the south faces (forms: estimates)
          for (const [a, b] of [GATE.t0, GATE.t1]) {
            const cx = (a + b) / 2, cz = (GATE.ty0 + GATE.ty1) / 2, w = b - a + 1, d = GATE.ty1 - GATE.ty0 + 1;
            box(cx, 0, cz, w, 2.6, d, lime2); box(cx, 2.6, cz, w - .4, 2.4, d - .4, lime2); box(cx, 5, cz, w - .2, .3, d - .2, lime);
            for (let k = 0; k < 2; k++) e.quad([a + .5 + k * 2.4, 1.0, GATE.ty1 + .52], [a + 2.3 + k * 2.4, 1.0, GATE.ty1 + .52], [a + 2.3 + k * 2.4, 4.0, GATE.ty1 + .35], [a + .5 + k * 2.4, 4.0, GATE.ty1 + .35], k ? blue : paint, PL, [cx, 3, GATE.ty1 + 3]);
          }
          span(28.5, 31.5, GATE.ty0 + .5, GATE.ty1 - .5, 3.8, 1.2, lime2); span(28.3, 31.7, GATE.ty0 + .3, GATE.ty1 - .3, 5, .3, lime);
          for (const [x, s] of [[28.6, 1], [31.4, -1]]) box(x, 0, GATE.ty0 + .9, .1, 3.6, 1.6, St('#6a4c30'), WD);   // the leaves, open
          // the portico: six columns and their architrave along the front of the vestibule
          for (const x of PCOL) { box(x, 0, PORT, .6, .2, .6, lime2); e.prism(xi(x, PORT, .25, 10), .2, 2.7, lime, ASH); e.prism(xi(x, PORT, .36, 10), 2.7, 3.1, lime2, ASH); box(x, 3.1, PORT, .7, .2, .7, lime3); }
          span(23.6, 36.4, PORT - .35, PORT + .35, 3.3, .4, lime2);
          // the vestibule and the courts: stone walls (roofs left out to show them), doors on the axis, the hymn pillars with Greek writing
          const CWH = 2.9;
          for (const x of [CW.x0, CW.x1]) span(x - .5, x + .5, CW.y0 - .5, VS + .5, 0, CWH, lime2);
          for (const y of [...CROSS, VS]) { span(CW.x0 - .5, 28.5, y - .5, y + .5, 0, CWH, lime2); span(31.5, CW.x1 + .5, y - .5, y + .5, 0, CWH, lime2); span(28.5, 31.5, y - .5, y + .5, CWH - .6, .6, lime3); }
          for (const x of [28, 32]) {                                                             // the pillars of the hymns
            box(x, 0, VS, 1.05, 3.4, 1.05, lime); box(x, 3.4, VS, 1.15, .2, 1.15, lime2);
            for (let r = 0; r < 14; r++) e.quad([x - .42, .5 + r * .19, VS + .53], [x + .42, .5 + r * .19, VS + .53], [x + .42, .53 + r * .19, VS + .53], [x - .42, .53 + r * .19, VS + .53], dark, PL, [x, 1.5, VS + 2]);
          }
          // Temple A: limestone walls with painted reliefs, two columns of papyrus bundles, three shrines with the goddess and the kings
          const AWH = 3.1;
          span(TA.x0 - .5, TA.x0 + .5, TA.y0 - .5, TA.y1 + .5, 0, AWH, lime); span(TA.x1 - .5, TA.x1 + .5, TA.y0 - .5, TA.y1 + .5, 0, AWH, lime);
          span(TA.x0 - .5, TA.x1 + .5, TA.y0 - .5, TA.y0 + .5, 0, AWH, lime);
          span(TA.x0 + .5, 28.5, 12.5, 13.5, 0, AWH, lime); span(31.5, TA.x1 - .5, 12.5, 13.5, 0, AWH, lime); span(28.5, 31.5, 12.5, 13.5, 2.3, .8, lime2);
          span(TA.x0 - .6, TA.x1 + .6, TA.y1 + .3, TA.y1 + .6, AWH - .4, .5, lime2);               // the lintel of the front
          for (const x of [28, 32]) { box(x, 0, 15, .55, .2, .55, lime2); for (const [dx, dz] of [[-.1, -.1], [.1, -.1], [-.1, .1], [.1, .1]]) e.prism(xi(x + dx, 15 + dz, .12, 8), .2, 2.6, lime, ASH); box(x, 2.6, 15, .5, .25, .5, lime2); }
          for (const [x0, z0, x1, z1] of [[TA.x0 + .52, 14, TA.x0 + .52, 17], [TA.x1 - .52, 14, TA.x1 - .52, 17], [TA.x0 + .52, 10.6, TA.x0 + .52, 12.4], [TA.x1 - .52, 10.6, TA.x1 - .52, 12.4]])
            for (let k = 0; k < 2; k++) { const t0 = k / 2 + .05, t1 = (k + .9) / 2; e.quad([x0, .5, z0 + (z1 - z0) * t0], [x1, .5, z0 + (z1 - z0) * t1], [x1, 2.4, z0 + (z1 - z0) * t1], [x0, 2.4, z0 + (z1 - z0) * t0], k ? blue : paint, PL, [AX, 1.5, 14]); }
          for (const [x, who] of [[27, 'king'], [28, 'king'], [30, 'goddess'], [32, 'king'], [33, 'king']]) {
            if (who === 'goddess') { box(x, 0, 10.2, .5, .3, .4, lime2); box(x, .3, 10.2, .34, 1.3, .3, lime); box(x, 1.6, 10.2, .14, .34, .18, green); box(x, 1.9, 10.1, .1, .12, .2, green); }   // Renenutet, snake-headed
            else if (x === 28 || x === 32) { box(x, .2, 10.2, .26, 1.0, .24, lime); box(x, 1.2, 10.2, .2, .26, .2, lime2); }   // the kings beside her (estimate)
          }
          for (const x of [28, 30, 32]) e.quad([x - .45, .02, 9.52], [x + .45, .02, 9.52], [x + .45, 2.2, 9.52], [x - .45, 2.2, 9.52], dark, PL, [x, 1, 11]);   // the dark backs of the shrines
          // Temple B: a block with a cornice, its front turned to the north (estimate)
          span(TB.x0 - .5, TB.x1 + .5, TB.y0 - .5, TB.y1 + .5, 0, 4.0, lime2); span(TB.x0 - .7, TB.x1 + .7, TB.y0 - .7, TB.y1 + .7, 4.0, .3, lime);
          // the shrine of Isis-Thermouthis with the stela of the snake goddess
          span(ISIS.x0 - .5, ISIS.x1 + .5, ISIS.y0 - .5, ISIS.y0 + .5, 0, 2.6, lime); span(ISIS.x0 - .5, ISIS.x1 + .5, ISIS.y1 - .5, ISIS.y1 + .5, 0, 2.6, lime);
          span(ISIS.x1 - .5, ISIS.x1 + .5, ISIS.y0 - .5, ISIS.y1 + .5, 0, 2.6, lime);
          span(ISIS.x0 - .5, ISIS.x0 + .5, ISIS.y0 - .5, 12.5, 0, 2.6, lime); span(ISIS.x0 - .5, ISIS.x0 + .5, 13.5, ISIS.y1 + .5, 0, 2.6, lime); span(ISIS.x0 - .6, ISIS.x0 + .6, 12.4, 13.6, 2.0, .6, lime2);
          box(41, 0, 12, .7, .25, .4, lime2); box(41, .25, 12, .56, 1.1, .16, white); e.prism(xi(41, 11.9, .18, 12), 1.35, 1.48, white, ASH);
          box(41, .55, 12.09, .12, .5, .02, green); box(41, 1.05, 12.09, .2, .12, .02, green);    // the snake goddess on the stela
          // the house of the ostraca: mud brick, a door to the west, benches, two jars, sherds on the floor
          for (const [x0, x1, z0, z1] of [[OST.x0 - .5, OST.x1 + .5, OST.y0 - .5, OST.y0 + .5], [OST.x0 - .5, OST.x1 + .5, OST.y1 - .5, OST.y1 + .5], [OST.x1 - .5, OST.x1 + .5, OST.y0 - .5, OST.y1 + .5], [OST.x0 - .5, OST.x0 + .5, OST.y0 - .5, 29.5], [OST.x0 - .5, OST.x0 + .5, 31.5, OST.y1 + .5]])
            span(x0, x1, z0, z1, 0, 2.4, mud, MB);
          for (const y of [29, 31]) { e.prism(xi(43, y, .34, 10), 0, .75, mud3, EA); e.prism(xi(43, y, .22, 10), .75, .9, mud3, EA); }
          span(41, 41.6, 28, 32.6, 0, .4, mud2, MB);
          for (let i = 0; i < 12; i++) e.quad([41.6 + hash(i, 1) * 1.6, .04, 28 + hash(i, 2) * 4.6], [41.8 + hash(i, 1) * 1.6, .04, 28 + hash(i, 2) * 4.6], [41.8 + hash(i, 1) * 1.6, .04, 28.15 + hash(i, 2) * 4.6], [41.6 + hash(i, 1) * 1.6, .04, 28.15 + hash(i, 2) * 4.6], white, PL, [42, -5, 30]);
          // Temple C: its enclosure of mud brick with a stone door on the west, the vaulted room of eggs divided by a stone wall with
          // the basin, the shrine with the two crocodile mummies on their biers, a basin with two young crocodiles (all: estimates)
          e.quad([TC.x0 + .5, .03, TC.y0 + .5], [TC.x1 - .5, .03, TC.y0 + .5], [TC.x1 - .5, .03, TC.y1 - .5], [TC.x0 + .5, .03, TC.y1 - .5], lime3, PL, [60, -5, 14]);
          span(TC.x0 - .5, TC.x1 + .5, TC.y0 - .5, TC.y0 + .5, 0, 3, mud, MB); span(TC.x0 - .5, TC.x1 + .5, TC.y1 - .5, TC.y1 + .5, 0, 3, mud, MB);
          span(TC.x1 - .5, TC.x1 + .5, TC.y0 - .5, TC.y1 + .5, 0, 3, mud, MB);
          span(TC.x0 - .5, TC.x0 + .5, TC.y0 - .5, TC.door[0] - .5, 0, 3, mud, MB); span(TC.x0 - .5, TC.x0 + .5, TC.door[1] + .5, TC.y1 + .5, 0, 3, mud, MB);
          span(TC.x0 - .8, TC.x0 + .8, TC.door[0] - 1.1, TC.door[0] - .5, 0, 3.6, lime); span(TC.x0 - .8, TC.x0 + .8, TC.door[1] + .5, TC.door[1] + 1.1, 0, 3.6, lime);
          span(TC.x0 - .8, TC.x0 + .8, TC.door[0] - 1.1, TC.door[1] + 1.1, 3.0, .6, lime); span(TC.x0 - .9, TC.x0 + .9, TC.door[0] - 1.2, TC.door[1] + 1.2, 3.6, .2, lime2);
          for (let x = NUR.x0; x <= NUR.x1; x++) if (x !== 59 && x !== 60) span(x - .5, x + .5, NUR.y1 + .5, NUR.y1 + 1.5, 0, 2.6, mud2, MB);
          span(58.5, 60.5, NUR.y1 + .5, NUR.y1 + 1.5, 2.0, .6, mud2, MB);
          for (const x of [NUR.x0 - 1, NUR.x1 + 1]) span(x - .5, x + .5, NUR.y0 - .5, NUR.y1 + 1.5, 0, 2.6, mud2, MB);
          for (let k = 0; k <= 6; k++) { const a = k / 6 * Math.PI, y0 = 1.6 + Math.sin(a) * 1.1, z = NUR.y0 - .5 + (NUR.y1 - NUR.y0 + 1) * (1 - Math.cos(a)) / 2;   // the barrel vault, its crown along x
            span(NUR.x0 - .5, 59.5, z - .45, z + .45, y0, .3, mud3, MB);                              // the west half under its vault
            for (const x of [62.5, 65.5]) span(x - .2, x + .2, z - .45, z + .45, y0, .3, mud3, MB); }   // the east half left open between two ribs, to show the eggs
          for (let y = NUR.y0; y <= NUR.y1; y++) if (y !== 8) span(59.6, 60.4, y - .5, y + .5, 0, 1.6, lime2);   // the dividing wall
          span(60.5, 61.5, 4.5, 6.5, 0, .5, lime2); e.quad([60.6, .51, 4.6], [61.4, .51, 4.6], [61.4, .51, 6.4], [60.6, .51, 6.4], sand2, EA, [61, 1, 5.5]);
          for (let i = 0; i < 11; i++) { const x = 60.75 + (i % 3) * .25, z = 4.75 + Math.floor(i / 3) * .42; e.prism(xi(x, z, .07, 7), .5, .62, egg, ASH); }   // the eggs in the basin
          for (let x = TCS.x0; x <= TCS.x1; x++) { span(x - .5, x + .5, TCS.y0 - .5, TCS.y0 + .5, 0, 3.2, lime); span(x - .5, x + .5, TCS.y1 - .5, TCS.y1 + .5, 0, 3.2, lime); }
          span(TCS.x0 - .5, TCS.x0 + .5, TCS.y0 - .5, 15.5, 0, 3.2, lime); span(TCS.x0 - .5, TCS.x0 + .5, 16.5, TCS.y1 + .5, 0, 3.2, lime); span(TCS.x0 - .6, TCS.x0 + .6, 15.4, 16.6, 2.5, .7, lime2);
          span(TCS.x1 - .5, TCS.x1 + .5, TCS.y0 - .5, TCS.y1 + .5, 0, 3.2, lime);
          for (const y of [15, 17]) { box(63, 0, y, 1.6, .5, .6, lime2); box(63, .5, y, 1.4, .18, .3, croc2); box(62.3, .5, y, .3, .14, .22, croc2); box(63.8, .52, y, .5, .08, .12, croc2); }   // the two mummies on their biers
          { const a = POOL.x0 - .5, b = POOL.x1 + .5, c = POOL.y0 - .5, d = POOL.y1 + .5;                 // the rim of the basin, the water a little below it
            span(a, b, c, c + .25, 0, .4, lime2); span(a, b, d - .25, d, 0, .4, lime2); span(a, a + .25, c, d, 0, .4, lime2); span(b - .25, b, c, d, 0, .4, lime2);
            e.quad([a + .25, .22, c + .25], [b - .25, .22, c + .25], [b - .25, .22, d - .25], [a + .25, .22, d - .25], water, PL, [56, 0, 19.5]); }
          for (const [x, z, d] of [[55.6, 19.2, 1], [56.6, 20.4, -1]]) { box(x, .2, z, .55, .1, .14, croc); box(x + d * .36, .2, z, .18, .08, .1, croc); box(x - d * .38, .2, z, .26, .05, .05, croc2); }   // two young crocodiles (estimate)
          // the houses of the town: blocks of mud brick with whitewash on some, windows, parapets, dovecotes
          HOUSES.forEach(([x0, x1, y0, y1], i) => {
            const w = x1 - x0 + 1, n = w > 9 ? 2 : 1;
            for (let k = 0; k < n; k++) {
              const a = x0 - .4 + k * w / n, b = x0 - .6 + (k + 1) * w / n, ht = 1.8 + hash(i, k) * 1.8, c = [mud, mud2, mud3, white][Math.floor(hash(k, i) * 4)];
              span(a, b, y0 - .4, y1 + .4, 0, ht, c, MB); span(a, b, y0 - .4, y1 + .4, ht, .22, c === white ? lime : mud2, MB);
              for (let j = 0; j < Math.floor((b - a) / 1.6); j++) { const wx = a + .6 + j * 1.6; e.quad([wx, ht - .8, y1 + .42], [wx + .36, ht - .8, y1 + .42], [wx + .36, ht - .35, y1 + .42], [wx, ht - .35, y1 + .42], dark, PL, [wx, 1, y1 + 2]); }
              if (hash(i, k + 7) > .72) { e.prism(xi((a + b) / 2, (y0 + y1) / 2, .8, 10), ht, ht + 1.4, white, MB); e.prism(xi((a + b) / 2, (y0 + y1) / 2, .45, 10), ht + 1.4, ht + 1.9, white, MB); }
            }
            e.quad([x0 + .5, .02, y1 + .44], [x0 + 1.4, .02, y1 + .44], [x0 + 1.4, 1.5, y1 + .44], [x0 + .5, 1.5, y1 + .44], St('#5a4028'), WD, [x0, 1, y1 + 2]);
          });
          // sand drifting against the walls of the temenos (estimate) and a few palms in the town
          for (let i = 0; i < 10; i++) e.prism(xi(TEM.x0 + 2.3, 2 + i * 3.6, .9, 12), 0, .14, sand2, EA);
          for (let i = 0; i < 6; i++) e.prism(xi(TEM.x1 - 2.3, 20 + i * 3, .8, 12), 0, .12, sand2, EA);
          const palm = (x, z, ht) => { e.prism(xi(x, z, .14, 7), 0, ht, palmT, WD);
            for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, c = k % 2 ? palmL : palmL2; e.quad([x, ht + .1, z], [x + Math.cos(a) * 1.4, ht - .5, z + Math.sin(a) * 1.4], [x + Math.cos(a + .35) * 1.3, ht - .45, z + Math.sin(a + .35) * 1.3], [x, ht + .15, z], c, WD, [x, ht, z]); } };
          for (const [x, z] of [[12, 41.5], [47, 40], [60, 39], [36, 68], [46, 82], [25, 96], [11, 27.5], [48, 27]]) palm(x, z, 4.5 + hash(x, z) * 2);
          // beyond the map: the town goes on to the east and the south (estimates)
          for (let i = 0; i < 40; i++) { const x = 74 + hash(i, 8) * 80, z = -10 + hash(i, 9) * 140; box(x, 0, z, 4 + hash(i, 10) * 6, 1.8 + hash(i, 11) * 1.8, 4 + hash(i, 12) * 5, [mud, mud2, mud3][i % 3], MB); }
          for (let i = 0; i < 24; i++) { const side = i % 2 ? 1 : -1, x = AX + side * (6 + hash(i, 13) * 36), z = PH + 3 + hash(i, 14) * 60; if (Math.abs(x - AX) < 5) continue;
            box(x, 0, z, 4 + hash(i, 15) * 5, 1.8 + hash(i, 16) * 1.6, 4 + hash(i, 17) * 4, [mud, mud2, mud3][i % 3], MB); }
          for (let y = PH + 1; y < 200; y += 4) for (const x of [DR.x0 - 2, DR.x1 + 2]) lying(x, y, x < AX ? 1 : -1, 'sphinx');   // the dromos goes on to the south
        };
        // the crowd: priests and townsfolk on the dromos, in the courts and in the lanes (estimates)
        {
          let seed = 811; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296, pick = (a) => a[Math.floor(rnd() * a.length)];
          const town = (props, sex) => ({townsfolk: true, look: {sex: sex || (rnd() < .45 ? 'f' : 'm'), props}});
          const T = new Set([...PZD.furniture, ...PZD.npcs, ...PZD.districtDoors].map(o => o.x + ',' + o.y)), free = (x, y) => pFree(x, y) && !T.has(x + ',' + y);
          const line = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if (!free(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n))) return false; return true; };
          const crowd = []; let id = 0;
          const add = (who, x0, z0, x1, z1, hd) => { const len = Math.hypot(x1 - x0, z1 - z0); crowd.push({id: 'p' + id++, key: 'pattig', name: '', ...who, x0, z0, x1, z1, len, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, v: .33 + rnd() * .2, ph: rnd() * 2, h: hd || 0}); };
          for (const [x0, y0, x1, y1] of [[29, 104, 29, 52], [31, 100, 31, 54], [30, 90, 30, 20], [21, 36, 21, 10], [39, 36, 39, 18], [47, 30, 47, 4], [48, 42, 70, 42], [25, 42, 25, 105], [35, 64, 35, 104], [11, 42, 11, 104], [60, 52, 60, 64]])
            if (line(x0, y0, x1, y1)) add(town(pick([[], ['basket'], ['jar'], []])), x0, y0, x1, y1);
          PZD.crowd = crowd;
        }
        // the way in: after the world is laid out, a door at the north end of the map of the dromos (7–8, 3)
        window.mhNarmSanctuaryLate = () => {
          const D = OVERWORLD_ZONES[DZ] || INTERIOR_ZONES[DZ]; if (!D || PZD.__door) return; PZD.__door = true;
          const r = D.grid[3]; if (r) D.grid[3] = r.slice(0, 7) + '::' + r.slice(9);
          D.districtDoors = D.districtDoors || [];
          for (const x of [7, 8]) D.districtDoors.push({x, y: 3, target: PZ, title: 'レネヌテトとソベクの神殿（実寸）', label: '北へ、神殿の南の大門と中庭へ', spawn: {x: AX, y: PH - 3}, fixedEntrance: true});
        };
        { const prev = window.initWorldExpansionWorld;
          if (typeof prev === 'function' && !prev.__mhNarmSanctuary) {
            const f = function () { const r = prev.apply(this, arguments); try { window.mhNarmSanctuaryLate(); } catch (err) { console.error(err); } return r; };
            f.__mhNarmSanctuary = true; for (const k of Object.keys(prev)) f[k] = prev[k]; window.initWorldExpansionWorld = f;
          } else if (typeof prev !== 'function') window.mhNarmSanctuaryLate(); }
        if (typeof report !== 'undefined' && report.zones) report.zones.push(PZ);
      }
    }
    /*mh-narmouthis-temple-end*/
    /*mh-thebes-furnish*/
    // The avenue of sphinxes in the open air: carved sphinxes and the plain around it (fields, palms, hamlets, the Nile;
    // the western hills drawn nearer than they are). The temple of Mut: seated statues of Sekhmet along the walls, the two
    // large figures of the second court, offering tables. Beyond the third pylon of Karnak: statues of Thutmose I in the
    // Wadjet hall, offering tables before the bark shrine, the geese of Amun on the sacred lake. People and a challenger in each.
    {
      const TS = window.MH_TRUE_SCALE = window.MH_TRUE_SCALE || {};
      const AV = ['thebes_dromos_1', 'thebes_dromos_2', 'thebes_dromos_3'].map(id => INTERIOR_ZONES[id]).filter(Boolean);
      const mut = INTERIOR_ZONES.mut_temple, kB = INTERIOR_ZONES.karnak_inner;
      const S = {
        hmdb: {title: 'The Historical Marker Database, Nectanebo I (Luxor)', url: 'https://www.hmdb.org/m.asp?m=288460'},
        nature: {title: 'Nature 163, 630 (1949), Avenue of Human-headed Sphinxes at Luxor', url: 'https://www.nature.com/articles/163630c0'},
        brooklyn: {title: 'Brooklyn Museum, The Brooklyn Museum Archaeological Expedition to the Precinct of Mut, South Karnak (Google Arts & Culture)', url: 'https://artsandculture.google.com/exhibit/brooklyn-museum-and-the-precinct-of-mut/QQ4KslNP'},
        arce: {title: 'ARCE, The Statues of Sekhmet: ‘Mistress of Dread’', url: 'https://arce.org/?p=2467'},
        mfa: {title: 'Museum of Fine Arts, Boston, Sekhmet (seated, holding an ankh; inscription of Amenhotep III)', url: 'https://collections.mfa.org/objects/135691'},
        mich: {title: 'K. Michałowski, Karnak (1970), Amenhotep III (Heidelberg University Library)', url: 'https://digi.ub.uni-heidelberg.de/diglit/michalowski1970a/0013'},
        legacy: {title: 'Amenhotep III’s Legacy in the Temple of Mut (abstract)', url: 'https://katalog.lib.cas.cz/KNAV/EdsRecord/edsair,edsair.doi...........bb3b00c686b90fc2bb4598852e3bd42c'},
        t1: {title: 'Digital Karnak, Obelisks of Thutmose I (page “Obelisks of Festival Hall East Pair”)', url: 'https://digitalkarnak.ucsc.edu/?p=3858'},
        hat: {title: 'Digital Karnak, Obelisks of Wadjet Hall', url: 'https://digitalkarnak.ucsc.edu/?p=3882'},
        bark: {title: 'Digital Karnak, Central Bark Shrine', url: 'https://digitalkarnak.ucsc.edu/?p=3921'},
        akh: {title: 'Digital Karnak, Akhmenu', url: 'https://digitalkarnak.ucsc.edu/?p=703'},
        wadjet: {title: 'Digital Karnak, Wadjet Hall', url: 'https://digitalkarnak.ucsc.edu/?p=4295'}
      };
      const M = 1 / 1.85;                                   // metres to tiles
      // a carver whose local axes are: a forward (the way the figure looks), b up, c to its left; lengths in metres
      const carver = (e, h, x, z, ang, y0 = 0) => {
        const ca = Math.cos(ang), sa = Math.sin(ang);
        return h.templeStoneCarver(e, false, ([a, b, c]) => [x + (a * ca - c * sa) * M, y0 + b * M, z + (a * sa + c * ca) * M], h.we.rock);
      };
      const ANG = {'+x': 0, '-x': Math.PI, '+z': Math.PI / 2, '-z': -Math.PI / 2};
      // free floor near (x, y): walkable, nothing on it, not a door
      const freeAt = (z, x, y) => {
        const ok = (a, b) => z.grid[b] && z.grid[b][a] === '.' && !(z.furniture || []).some(f => f.x === a && f.y === b) && !(z.npcs || []).some(n => n.x === a && n.y === b) && !(z.districtDoors || []).some(d => Math.abs(d.x - a) + Math.abs(d.y - b) < 2);
        for (let r = 0; r < 10; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (Math.max(Math.abs(dx), Math.abs(dy)) === r && ok(x + dx, y + dy)) return [x + dx, y + dy];
        return [x, y];
      };
      const block = (z, x, y) => { z.grid[y] = z.grid[y].slice(0, x) + 'L' + z.grid[y].slice(x + 1); };
      const loreAt = (z, key, x, y, ...rest) => { const [a, b] = freeAt(z, x, y); return lore(z, key, a, b, ...rest); };

      // ---------------------------------------------------------------- figures
      // Recumbent sphinx with a human head in the royal headcloth (nemes), on a plinth; about 3.6 m long. Proportions estimated.
      function sphinx(e, h, x, z, ang) {
        const s = carver(e, h, x, z, ang), st = h.St('#cdb38b'), lt = h.St('#d8c29c'), dk = h.St('#b09672'), nm = h.St('#c4a77e');
        s.brick(0, 0, 0, 3.7, .48, 1.34, dk); s.brick(0, .48, 0, 3.8, .09, 1.4, lt);
        const B = .57, body = (p, col = st, n = 9) => s.loft('x', p.map(([a, b, c, r1, r2]) => [a, B + b, c, r1, r2]), n, col);
        body([[-1.55, .32, 0, .16, .3], [-1.4, .44, 0, .34, .44], [-1.1, .5, 0, .44, .47], [-.6, .5, 0, .42, .43], [-.1, .5, 0, .42, .42], [.35, .54, 0, .47, .44], [.66, .56, 0, .48, .44], [.86, .5, 0, .34, .36], [.96, .44, 0, .16, .2]]);
        for (const f of [-1, 1]) {
          body([[-1.5, .3, f * .36, .2, .12], [-1.28, .43, f * .38, .38, .15], [-.98, .38, f * .38, .34, .15], [-.72, .22, f * .37, .2, .13], [-.5, .1, f * .36, .1, .11]], st, 7);   // haunch
          body([[-.55, .07, f * .42, .07, .1], [-.18, .06, f * .44, .06, .1], [-.05, .05, f * .43, .04, .08]], dk, 6);                                          // hind paw
          body([[.45, .3, f * .27, .22, .15], [.8, .2, f * .27, .15, .14], [1.2, .12, f * .27, .12, .13], [1.6, .11, f * .27, .11, .14], [1.78, .08, f * .27, .07, .12]], st, 7); // foreleg and paw
        }
        s.curl([[-1.58, B + .2, .25, .05], [-1.45, B + .07, .42, .045], [-1.05, B + .05, .5, .04], [-.62, B + .06, .48, .034]], st, 6);                              // tail
        s.loft('y', [[B + .5, .72, 0, .42, .44], [B + .9, .8, 0, .36, .4], [B + 1.1, .84, 0, .3, .34]], 9, st);                                                  // chest and neck
        s.loft('y', [[B + 1.02, .86, 0, .34, .48], [B + 1.24, .86, 0, .31, .44], [B + 1.44, .84, 0, .25, .36], [B + 1.57, .82, 0, .15, .24], [B + 1.62, .8, 0, .05, .08]], 10, nm, 0, true); // nemes
        for (const f of [-1, 1]) s.brick(1.02, B + .66, f * .27, .1, .5, .15, nm);                                                                              // lappets
        s.loft('x', [[.98, B + 1.25, 0, .17, .15], [1.1, B + 1.23, 0, .15, .13], [1.17, B + 1.2, 0, .09, .09]], 9, lt);                                          // face
        s.brick(1.1, B + .94, 0, .08, .2, .08, lt);                                                                                                               // beard
        s.curl([[1.08, B + 1.4, 0, .025], [1.16, B + 1.43, 0, .03], [1.18, B + 1.36, 0, .022]], lt, 5);                                                          // uraeus
      }
      // Seated statue of Sekhmet, lioness-headed, the sun disc on her head, the left hand holding an ankh; about 2.1 m high.
      function sekhmet(e, h, x, z, ang, k = 1, diadem = false) {
        const s = carver(e, h, x, z, ang), g = h.St('#45403b'), d = h.St('#37332f'), p = h.St('#57504a'), m = (v) => v * k;
        s.brick(m(-.1), 0, 0, m(1.02), m(.18), m(.68), d);                                      // base
        s.brick(m(-.24), m(.18), 0, m(.6), m(.68), m(.62), d);                                  // throne
        s.brick(m(.22), m(.18), 0, m(.3), m(.12), m(.5), g);                                    // footrest
        for (const f of [-1, 1]) {
          s.brick(m(.24), m(.3), f * m(.12), m(.18), m(.5), m(.18), g);                          // shins
          s.brick(m(.05), m(.74), f * m(.12), m(.5), m(.16), m(.19), g);                         // thighs
        }
        s.loft('y', [[m(.86), m(-.06), 0, m(.17), m(.22)], [m(1.12), m(-.06), 0, m(.15), m(.2)], [m(1.36), m(-.05), 0, m(.17), m(.24)]], 9, g);   // torso
        s.brick(m(.2), m(.88), m(.2), m(.32), m(.09), m(.1), g);                                // right forearm on the knee
        s.brick(m(.2), m(.88), m(-.2), m(.32), m(.09), m(.1), g);                               // left forearm
        s.brick(m(.38), m(.72), m(-.2), m(.04), m(.2), m(.1), p);                               // ankh, the shaft
        s.curl([[m(.38), m(.94), m(-.24), m(.02)], [m(.38), m(1.02), m(-.2), m(.02)], [m(.38), m(.94), m(-.16), m(.02)]], p, 5); // ankh, the loop
        s.loft('y', [[m(1.32), m(-.05), 0, m(.24), m(.3)], [m(1.58), m(-.03), 0, m(.24), m(.29)], [m(1.76), m(-.02), 0, m(.18), m(.22)], [m(1.84), 0, 0, m(.08), m(.1)]], 10, d); // wig
        s.loft('x', [[m(.1), m(1.56), 0, m(.12), m(.13)], [m(.24), m(1.52), 0, m(.09), m(.1)], [m(.31), m(1.5), 0, m(.05), m(.06)]], 8, g); // muzzle
        for (const f of [-1, 1]) s.brick(m(-.04), m(1.78), f * m(.16), m(.06), m(.1), m(.06), g);   // ears
        s.loft('x', [[m(-.04), m(2.06), 0, m(.18), m(.18)], [m(.03), m(2.06), 0, m(.18), m(.18)]], 12, p);   // sun disc
        s.curl([[m(.06), m(1.9), 0, m(.025)], [m(.1), m(1.96), 0, m(.03)], [m(.08), m(2.0), 0, m(.02)]], p, 5); // uraeus
        if (diadem) for (let i = -3; i <= 3; i++) s.curl([[m(.06), m(1.82), i * m(.06), m(.018)], [m(.09), m(1.88), i * m(.06), m(.02)]], p, 5);
      }
      // A king seated on a throne (the companion of the large Sekhmet in the second court of the temple of Mut).
      function seatedKing(e, h, x, z, ang, k = 1.5) {
        const s = carver(e, h, x, z, ang), g = h.St('#5a5048'), d = h.St('#463e37'), m = (v) => v * k;
        s.brick(m(-.1), 0, 0, m(1.02), m(.18), m(.68), d); s.brick(m(-.24), m(.18), 0, m(.6), m(.68), m(.62), d); s.brick(m(.22), m(.18), 0, m(.3), m(.12), m(.5), g);
        for (const f of [-1, 1]) { s.brick(m(.24), m(.3), f * m(.12), m(.18), m(.5), m(.18), g); s.brick(m(.05), m(.74), f * m(.12), m(.5), m(.16), m(.19), g); s.brick(m(.2), m(.88), f * m(.2), m(.32), m(.09), m(.1), g); }
        s.loft('y', [[m(.86), m(-.06), 0, m(.17), m(.24)], [m(1.12), m(-.06), 0, m(.15), m(.21)], [m(1.36), m(-.05), 0, m(.18), m(.27)]], 9, g);
        s.loft('y', [[m(1.3), m(-.04), 0, m(.2), m(.3)], [m(1.5), m(-.03), 0, m(.19), m(.27)], [m(1.66), m(-.02), 0, m(.13), m(.18)], [m(1.72), 0, 0, m(.05), m(.07)]], 10, d, 0, true); // nemes
        s.loft('x', [[m(.08), m(1.5), 0, m(.1), m(.09)], [m(.16), m(1.48), 0, m(.08), m(.07)]], 8, g);
      }
      // The king as Osiris, standing, the arms crossed on the breast (the statues of Thutmose I in the Wadjet hall).
      function osiride(e, h, x, z, ang) {
        const s = carver(e, h, x, z, ang), st = h.St('#cfb68e'), lt = h.St('#dcc6a0'), dk = h.St('#b49a73');
        s.brick(0, 0, 0, .9, .3, .8, dk);
        s.loft('y', [[.3, 0, 0, .3, .34], [1.6, 0, 0, .32, .4], [3.2, 0, 0, .36, .46], [3.9, 0, 0, .3, .38]], 10, st);      // mummiform body
        for (const f of [-1, 1]) s.brick(.3, 3.15, f * .12, .12, .14, .5, lt);                                               // crossed forearms
        s.loft('y', [[3.9, 0, 0, .2, .22], [4.35, 0, 0, .2, .22]], 9, lt);                                                   // head
        s.loft('y', [[4.3, -.02, 0, .22, .24], [4.75, -.02, 0, .16, .16], [5.05, -.02, 0, .08, .08], [5.12, -.02, 0, .03, .03]], 9, lt); // white crown
        s.brick(.22, 3.62, 0, .08, .26, .08, lt);                                                                             // beard
      }
      // an offering table of stone with bread, a jar and fruit; a bronze brazier on a stand
      function offering(e, h, x, z) {
        e.box(x, 0, z, .62, .38, .44, h.St('#c9b089'), h.we.ashlar); e.box(x, .38, z, .7, .05, .5, h.St('#d6c19c'), h.we.ashlar);
        e.prism(h.xi(x - .14, z, .08, 8), .43, .5, h.St('#b9874f'), h.we.pottery); e.prism(h.xi(x + .14, z + .06, .07, 8), .43, .62, h.St('#8d5a3a'), h.we.pottery);
        e.prism(h.xi(x + .05, z - .12, .06, 8), .43, .48, h.St('#7d8a3a'), h.we.foliage);
      }
      function brazier(e, h, x, z) {
        e.prism(h.xi(x, z, .07, 8), 0, .55, h.St('#6d5136'), h.we.wood); e.prism(h.xi(x, z, .2, 10), .55, .65, h.St('#8a6a3a'), h.we.pottery);
        e.prism(h.xi(x, z, .12, 8), .65, .7, h.St('#e08a3a'), h.we.pottery);
      }
      // a date palm leaning a little; height in tiles
      function palm(e, h, x, z, H, seed) {
        const lean = ((seed * 37) % 9 - 4) * .025, lz = ((seed * 53) % 9 - 4) * .02, trunk = h.St(seed % 2 ? '#8a6e4e' : '#7b6044'), N = 5;
        for (let i = 0; i < N; i++) e.prism(h.xi(x + lean * H * i / N, z + lz * H * i / N, .2 - i * .015, 6), H * i / N, H * (i + 1) / N + .02, trunk, h.we.wood);
        const tx = x + lean * H, tz = z + lz * H, ty = H, leaf = [h.St('#5f7d3a'), h.St('#506c31'), h.St('#6b8a42')];
        for (let i = 0; i < 10; i++) {
          const a = i / 10 * Math.PI * 2 + seed, ca = Math.cos(a), sa = Math.sin(a), w = .26, R1 = 1.1, R2 = 2.1;
          const px = -sa * w, pz = ca * w, mid = [tx + ca * R1, ty + .35, tz + sa * R1], tip = [tx + ca * R2, ty - .55, tz + sa * R2], c = leaf[i % 3];
          e.quad([tx, ty, tz], [tx, ty, tz], [mid[0] + px, mid[1], mid[2] + pz], [mid[0] - px, mid[1], mid[2] - pz], c, h.we.foliage, [tx, ty - 1, tz]);
          e.quad([mid[0] - px, mid[1], mid[2] - pz], [mid[0] + px, mid[1], mid[2] + pz], tip, tip, c, h.we.foliage, [tx, ty - 1, tz]);
        }
        e.prism(h.xi(tx, tz, .28, 6), ty - .45, ty, h.St('#a8682c'), h.we.foliage);                                         // dates under the crown
      }
      // a mud-brick house: walls, a flat roof with a low parapet, a door
      function house(e, h, x, z, w, d, H, seed) {
        const mud = h.St(seed % 3 ? '#a98b66' : '#9d7f5c'), top = h.St('#b79a74');
        e.box(x, 0, z, w, H, d, mud, h.we.mudbrick); e.box(x, H, z, w + .12, .18, d + .12, top, h.we.mudbrick);
        e.box(x + w / 2 + .01, 0, z, .02, H * .55, .55, h.St('#3b2c20'), h.we.wood);
        if (seed % 4 === 0) { e.box(x - w / 4, H + .18, z - d / 4, w * .35, 1.1, d * .35, mud, h.we.mudbrick); }       // a pigeon tower on the roof
      }
      // a goose swimming
      function goose(e, h, x, z, ang, y) {
        const ca = Math.cos(ang), sa = Math.sin(ang), wht = h.St('#ecebe4'), bk = h.St('#d8823a');
        e.prism(h.xi(x, z, .13, 8), y, y + .1, wht, h.we.plaster);
        e.box(x + ca * .12, y + .08, z + sa * .12, .05, .2, .05, wht, h.we.plaster);
        e.box(x + ca * .18, y + .26, z + sa * .18, .08, .04, .04, bk, h.we.plaster);
      }

      // ---------------------------------------------------------------- the avenue of sphinxes
      const bscope = '背景の畑・ナツメヤシ・集落・ナイル川は、この参道の西にナイル、その向こうに西岸の山並みがあるという位置関係に従って描いたもので、個々の畑や家の位置に根拠はありません。山並みは、見かけの大きさを保ったまま実際より近くに置いた描き割りです。スフィンクスの形と大きさ（長さ約3.6 m）は推定です。';
      AV.forEach((z, k) => {
        z.openAir = true; z.noCut = true; z.alwaysLit = false;
        z.sphinxes = (z.trueColumns || []).filter(c => c[3] === 'sphinx');
        z.trueColumns = (z.trueColumns || []).filter(c => c[3] !== 'sphinx');
        z.siteScope = z.historyNote = (z.siteScope || '') + ' ' + bscope;
        const prev = TS[z.id], L = z.grid.length;
        TS[z.id] = (e, zone, h) => {
          if (prev) prev(e, zone, h);
          if (!h.templeStoneCarver) return;
          for (const [cx, cy, , , , dir] of zone.sphinxes) sphinx(e, h, cx - .5, cy - .5, dir > 0 ? 0 : Math.PI);
          // the verges, then fields in plots with ditches between them
          const soil = h.St('#b09068'), sand = h.St('#c8ae84');
          e.box(-4, -.06, L / 2, 8.2, .06, L + 180, sand, h.we.earth); e.box(17.5, -.06, L / 2, 8.2, .06, L + 180, sand, h.we.earth);
          const crops = ['#6f8f3c', '#7d9a45', '#a0a04c', '#8a7a52', '#5e8238', '#94a85a'];
          for (let y = -80; y < L + 80; y += 20) for (const [x0, x1] of [[-190, -8], [22, 240]]) for (let x = x0; x < x1; x += 22) {
            const n = Math.abs((x * 7 + y * 13 + k * 5) % crops.length);
            e.box(x + 10.5, -.05, y + 9.5, 21, .05, 19, h.St(crops[n]), h.we.earth);
          }
          e.box(-120, -.07, L / 2, 400, .03, L + 700, soil, h.we.earth);           // the ground under the plots and beyond them
          e.box(150, -.07, L / 2, 400, .03, L + 700, soil, h.we.earth);
          // the Nile, about 350 m west of the avenue, and the strip of the west bank
          e.box(-345, -.2, L / 2, 300, .05, L + 900, h.St('#4a7f86'), h.we.water);
          e.box(-560, -.08, L / 2, 130, .05, L + 900, h.St('#7e9446'), h.we.earth);
          e.box(-700, -.08, L / 2, 160, .05, L + 900, h.St('#cdb489'), h.we.earth);
          // the western hills (compressed): a ridge with a pyramid-shaped peak opposite the middle of the avenue
          const ridge = [], z0 = -700, z1 = L + 700, X = -700;
          for (let i = 0; i <= 24; i++) {
            const zz = z0 + (z1 - z0) * i / 24, t = (zz - L / 2) / 900;
            const hgt = 30 + 14 * Math.sin(i * 1.7) + 10 * Math.sin(i * .63) + 28 * Math.exp(-t * t * 6);
            ridge.push([X - 20 * Math.sin(i * .9), hgt, zz]);
          }
          const rock = [h.St('#c9a77a'), h.St('#bf9b6c'), h.St('#d3b385')];
          for (let i = 0; i < ridge.length - 1; i++) {
            const [ax, ay, az] = ridge[i], [bx, by, bz] = ridge[i + 1], c = rock[i % 3];
            e.quad([ax + 55, 0, az], [bx + 55, 0, bz], [bx, by, bz], [ax, ay, az], c, h.we.rock, [ax - 40, 0, az]);
            e.quad([ax, ay, az], [bx, by, bz], [bx - 60, 0, bz], [ax - 60, 0, az], c, h.we.rock, [ax + 40, 0, az]);
          }
          // low desert hills far to the east (also compressed)
          for (let i = 0; i < 12; i++) {
            const zz = -600 + i * (L + 1200) / 12, zn = -600 + (i + 1) * (L + 1200) / 12, hh = 9 + 5 * Math.sin(i * 2.1), hn = 9 + 5 * Math.sin((i + 1) * 2.1);
            e.quad([560, 0, zz], [560, 0, zn], [600, hn, zn], [600, hh, zz], h.St('#d1b88f'), h.we.rock, [700, 0, zz]);
          }
          // palms along the ditches and in groves; hamlets of mud-brick houses
          let seed = 11 + k * 101;
          const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
          for (let y = -40; y < L + 40; y += 7) for (const side of [-1, 1]) {
            if (rnd() < .55) palm(e, h, side < 0 ? -6 - rnd() * 3 : 19 + rnd() * 3, y + rnd() * 4, 6 + rnd() * 2.5, Math.floor(rnd() * 97));
          }
          for (let g = 0; g < 14; g++) {
            const gx = (g % 2 ? 1 : -1) * (40 + rnd() * 120) + (g % 2 ? 13 : 0), gy = rnd() * (L + 100) - 50;
            for (let i = 0; i < 6; i++) palm(e, h, gx + rnd() * 16 - 8, gy + rnd() * 16 - 8, 6 + rnd() * 3, Math.floor(rnd() * 97));
          }
          for (let v = 0; v < 4; v++) {
            const vx = v % 2 ? 60 + rnd() * 80 : -70 - rnd() * 70, vy = (v + .5) * L / 4 + rnd() * 30 - 15;
            for (let i = 0; i < 9; i++) house(e, h, vx + (i % 3) * 5.5 + rnd(), vy + Math.floor(i / 3) * 5 + rnd(), 3.6 + rnd() * 1.4, 3 + rnd(), 1.5 + rnd() * .8, i + v);
            for (let i = 0; i < 4; i++) palm(e, h, vx - 4 + rnd() * 22, vy - 4 + rnd() * 18, 6.5 + rnd() * 2, Math.floor(rnd() * 97));
          }
        };
      });
      if (AV.length === 3) {
        const [a0, a1, a2] = AV;
        loreAt(a1, 'landscape', 6, 230, 'stoneblock', '参道から見える景色', '参道の西には、畑とナツメヤシのあいだを抜けてナイル川が流れ、その向こうの西岸に山並みが見える。この地図の背景は位置関係を示す描き割りで、山は実際より近くに置いてある。参道の東も畑と集落が続く。', S.hmdb, '3世紀中葉の場面');
        talker(a0, 'farmer', 'ロバを引く農夫 ペトシリス（創作）', 'egyptian_priest', freeAt(a0, 5, 70), 'この道は畑へ出るのにちょうどいい。ただ、スフィンクスさまのあいだは日陰が少ないがね。',
          [['畑では何を作っている？', 'いまは麦と豆だ。水が引いたあとの土は黒くて柔らかい。'], ['この道はどこへ続く？', '北はムトの女神さまの神域、南はルクソールの神殿だ。端から端まで歩くと、ちょっとした散歩になる。']],
          {sex: 'm', skin: '#8a5a3c', hair: '#1c140e', hairStyle: 'short', beard: 'short', tunic: '#cdbb98', len: 'knee', belt: '#6b4a2a', props: ['staff']});
        talker(a2, 'trader', '南から来た商人 アポロス（創作）', 'greek_philosopher', freeAt(a2, 8, 330), 'ルクソールの神殿は、もうすぐ先だ。荷を下ろしたら、まず水を一杯もらうつもりさ。',
          [['何を運んでいる？', '亜麻の布と、壺に入れた油だ。神殿の人たちはどちらもよく使う。'], ['スフィンクスの数を数えた？', '途中でやめたよ。両側にずっと並んでいて、きりがない。']],
          {sex: 'm', skin: '#a47452', hair: '#2a1d14', hairStyle: 'short', beard: 'short', tunic: '#d9ccb0', len: 'knee', belt: '#7a5a34', mantle: {style: 'diag', color: '#6a5a44'}, props: ['basket']});
        challenger({id: 'site_avenue_guide', name: '参道の案内人 ペテアメヌフィス', role: '参道の由来を語る案内人（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 22,
          label: '参道の試問', accolade: '祭りの道', type: '神殿の記録', playerType: '伝承', theme: 'ネクタネボの参道とオペトの祭り',
          intro: 'この道を歩くなら、誰が、何のために造った道かを知っていてほしい。',
          stance: '参道の長さとスフィンクスの数、北の端の羊頭のスフィンクス、オペト祭のアメンの旅を、記録にもとづいて述べる。',
          evidence: 'ルクソールの案内板（The Historical Marker Database）、『ネイチャー』163号（1949年）の記事。',
          sources: [S.hmdb, S.nature],
          look: {sex: 'm', skin: '#8e5e3e', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#efe8d6', len: 'ankle', belt: '#c9b27a', mantle: {style: 'diag', color: '#e6ddc6'}, props: ['staff']},
          questions: [
            {q: 'ムトの神域からルクソール神殿までのこの参道を造り直し、人頭のスフィンクスを並べた王は？', choices: ['ネクタネボ1世', 'ラメセス2世', 'アレクサンドロス大王'], answer: 0, hint: '第30王朝の王です。', explanation: 'ルクソールの案内板によれば、ネクタネボ1世が長さ2220 mの参道を造り直し、ムトの神殿からルクソールまで807体の人頭のスフィンクス（アンドロスフィンクス）を並べた。', label: 'The Historical Marker Database, Nectanebo I', speech: 'まず、この道を造り直した王を。', src: 0},
            {q: '案内板によれば、この参道の長さは？', choices: ['約2.2 km', '約200 m', '約22 km'], answer: 0, hint: '歩いて半時間ほどです。', explanation: '案内板は、参道の長さを2220 mとする。この地図では3枚の区間に分けて続けている。', label: 'The Historical Marker Database, Nectanebo I', speech: '次に、道の長さを。', src: 0},
            {q: 'カルナクのコンス神殿から南へ延びる、アメンヘテプ3世の参道のスフィンクスの頭は？', choices: ['牡羊の頭', '人の頭', '鷹の頭'], answer: 0, hint: 'アメンの聖獣です。', explanation: '『ネイチャー』（1949年）の記事は、コンス神殿から南へ延びるアメンヘテプ3世の羊頭のスフィンクスの参道に触れ、ネクタネボの人頭のスフィンクスがその線上に見つかったと伝える。', label: '『ネイチャー』163号（1949年）', speech: '北の端の像のことも聞こう。', src: 1},
            {q: '同じ記事によれば、オペト祭のとき、アメンはカルナクからルクソールへどのように運ばれた？', choices: ['川を舟で', 'この参道を車で', '地下の通路で'], answer: 0, hint: '神は聖舟に乗ります。', explanation: '記事は、年に一度のオペト祭にアメンがカルナクからルクソールへ川で運ばれたと述べる。ネクタネボの碑文は、王がアメンのためにこの道を造ったとする。', label: '『ネイチャー』163号（1949年）', speech: '最後に、祭りの日のアメンの旅を。', src: 1}],
          scene: {opening: '参道のまんなかで、杖を持った男が日陰を探していた。\n\n「案内人のペテアメヌフィスだ。この道の話なら、いくらでもしよう。」',
            choices: [{id: 'who', label: 'この道は誰が？', reply: '昔の王たちが代々手を入れてきた。いまの人の顔のスフィンクスを並べたのは、ネクタネボという王だ。', trust: 2},
              {id: 'fest', label: '祭りの日には？', reply: '昔は、アメンさまがルクソールへお出ましになった。神さまは舟で川を行かれたそうだ。', trust: 1},
              {id: 'test', label: '試問を受けたい。', reply: 'よかろう。王の名、道の長さ、北の端の像、祭りの旅だ。', trust: 1}],
            closing: '四つ問おう。'}}, a1, freeAt(a1, 8, 190));
      }

      // ---------------------------------------------------------------- the temple of Mut
      if (mut) {
        const seats = [];
        for (let y = 7; y <= 28; y += 2) for (let x = 4; x <= 6; x++) if (mut.grid[y][x] === '.' && '#W'.includes(mut.grid[y][x - 1])) { seats.push([x, y, '+x']); break; }
        for (let y = 7; y <= 23; y += 2) for (let x = 40; x >= 37; x--) if (mut.grid[y][x] === '.' && '#W'.includes(mut.grid[y][x + 1] || '#')) { seats.push([x, y, '-x']); break; }
        for (let y = 46; y <= 54; y += 2) if (mut.grid[y][10] === '.') seats.push([10, y, '+x']);
        for (let x = 7; x <= 38; x += 2) if (mut.grid[2][x] === '.' && mut.grid[3][x] === '.' && '#W'.includes(mut.grid[1][x])) seats.push([x, 2, '+z']);
        const free = ([x, y]) => !(mut.furniture || []).some(f => Math.abs(f.x - x) + Math.abs(f.y - y) < 2) && !(mut.districtDoors || []).some(d => Math.abs(d.x - x) + Math.abs(d.y - y) < 3);
        mut.sekhmets = seats.filter(free); for (const [x, y] of mut.sekhmets) block(mut, x, y);
        const big = [[16, 36], [28, 36]].map(([x, y]) => freeAt(mut, x, y)); for (const [x, y] of big) block(mut, x, y); mut.bigPair = big;
        mut.offerings = [[18, 49], [27, 49]].map(([x, y]) => freeAt(mut, x, y)); for (const [x, y] of mut.offerings) block(mut, x, y);
        mut.braziers = [[19, 57], [26, 57]].map(([x, y]) => freeAt(mut, x, y));
        const prev = TS[mut.id];
        TS[mut.id] = (e, zone, h) => {
          if (prev) prev(e, zone, h);
          if (!h.templeStoneCarver) return;
          for (const [x, y, f] of zone.sekhmets) sekhmet(e, h, x, y, ANG[f]);
          sekhmet(e, h, zone.bigPair[0][0], zone.bigPair[0][1], ANG['+x'], 1.7, true);
          seatedKing(e, h, zone.bigPair[1][0], zone.bigPair[1][1], ANG['-x'], 1.6);
          for (const [x, y] of zone.offerings) offering(e, h, x, y);
          for (const [x, y] of zone.braziers) brazier(e, h, x, y);
        };
        loreAt(mut, 'sekhmets', 6, 12, 'stoneblock', 'セクメトの座像', 'ライオンの頭に日輪をいただく女神セクメトの座像が、壁ぎわに並ぶ。花崗閃緑岩でできた2 mを超える像で、アメンヘテプ3世が数多く作らせた。左手に生命のしるしアンクを持つ。この神域には約600体があったとされ、ほかの場所の像と合わせて730体を超えると考える人もいる。この地図では、壁ぎわに数十体を置いた。', S.mich, '前14世紀');
        loreAt(mut, 'erased', 10, 50, 'stoneblock', '削られ、刻み直された王名', 'セクメト像の玉座の銘文から、アマルナ時代にアメンヘテプ3世の名が組織的に削られ、第18王朝の終わりに丁寧に刻み直された。', S.arce, '前14世紀');
        loreAt(mut, 'pair', 22, 36, 'stoneblock', '第二中庭の二体の大きな像', '第二中庭の西側には、ウラエウスの冠をいただく大きなセクメト像、東側には王の座像が向かい合う。この地図の二体の形と大きさは推定である。', S.legacy, '新王国時代');
        talker(mut, 'bearer', '供え物を運ぶ女 セネト（創作）', 'oasis_healer', freeAt(mut, 14, 51), '女神さまのお庭は広いでしょう。セクメトさまの像の前を通るときは、みんな声を小さくするのよ。',
          [['この像は？', 'ライオンの頭のセクメトさま。ずっと昔の王さまが、たくさん作らせたと聞いているわ。左手に命のしるしを持っているでしょう。'], ['池はどこに？', '神殿の後ろよ。女神さまの池が、三方からぐるりと囲んでいるの。']],
          {sex: 'f', skin: '#9a6a4a', hair: '#15100b', hairStyle: 'long', beard: 'none', tunic: '#efe6d2', len: 'ankle', belt: '#b38b52', props: ['jar']});
        challenger({id: 'site_mut_priest', name: 'ムトの神官 パディムト', role: 'ムトの神殿に仕える神官（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 23,
          label: '神殿の試問', accolade: 'ムトの神域', type: '神殿の記録', playerType: '伝承', theme: 'ムトとイシェルとセクメトの像',
          intro: '女神さまの家に来たのなら、女神さまのことと、この像たちのことを知っていてほしい。',
          stance: 'ムトの家族、聖池イシェル、セクメト像の石と、像に刻まれた王名の扱いを、記録にもとづいて述べる。',
          evidence: 'ブルックリン美術館のムトの神域調査団の解説、ARCE の記事「セクメトの像」、ボストン美術館の所蔵品の解説。',
          sources: [S.brooklyn, S.arce, S.mfa],
          look: {sex: 'm', skin: '#8a5a3c', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#f2ecdc', len: 'ankle', belt: '#d2b878', mantle: {style: 'diag', color: '#c9a25a'}, props: ['scroll']},
          questions: [
            {q: 'ムトの夫と子は？', choices: ['アメンと、月の神コンス', 'オシリスと、ホルス', 'プタハと、ネフェルテム'], answer: 0, hint: 'カルナクの主神とその子です。', explanation: 'ブルックリン美術館の調査団の解説によれば、ムトはアメンの妻で、月の神コンスの母である。', label: 'Brooklyn Museum, Precinct of Mut', speech: 'まず、女神さまのご家族を。', src: 0},
            {q: '神殿を三方から囲む聖池イシェルは、どのような女神に特有の池とされる？', choices: ['「ラーの目」の女神', '書記の神', '冥界の王'], answer: 0, hint: '太陽の神の目にたとえられる女神です。', explanation: '同じ解説は、ムトの神殿を三方から囲む聖池イシェルを、「ラーの目」の女神に特有のものとする。', label: 'Brooklyn Museum, Precinct of Mut', speech: '次に、神殿の後ろの池を。', src: 0},
            {q: 'この神域に並ぶセクメトの座像は、何の石でできている？', choices: ['花崗閃緑岩', '石灰岩', '木に金箔を張ったもの'], answer: 0, hint: '黒っぽく硬い石です。', explanation: 'ARCE の記事とボストン美術館の解説によれば、アメンヘテプ3世の時代に作られた何百ものセクメト像は、花崗閃緑岩でできている。', label: 'ARCE, The Statues of Sekhmet', speech: '像の石のことも。', src: 1},
            {q: 'アマルナ時代、セクメト像の玉座に刻まれたアメンヘテプ3世の名はどう扱われた？', choices: ['削られ、第18王朝の終わりに刻み直された', 'アクエンアテンの名に彫り替えられたまま残った', 'はじめから王名は刻まれていなかった'], answer: 0, hint: '名は、いまも読めます。', explanation: 'ARCE の記事によれば、アマルナ時代に玉座の銘文からアメンヘテプ3世の名が組織的に削られ、第18王朝の終わりに丁寧に刻み直された。', label: 'ARCE, The Statues of Sekhmet', speech: '最後に、像に刻まれた王の名のことを。', src: 1}],
          scene: {opening: '第二中庭の柱のあいだで、白い亜麻の衣の神官が香を焚いていた。\n\n「ムトの神官、パディムトです。女神さまの家へようこそ。」',
            choices: [{id: 'mut', label: 'ムトはどんな女神ですか？', reply: '母なる女神です。アメンさまの妻で、月の神コンスさまの母でいらっしゃる。', trust: 2},
              {id: 'lions', label: 'ライオンの頭の像がたくさん……', reply: 'セクメトさまです。恐ろしい力をもつ女神で、ここではムトさまと深く結びついている。', trust: 1},
              {id: 'test', label: '試問を受けたい。', reply: '四つお聞きします。女神さまのご家族、池、像の石、そして像に刻まれた名のことを。', trust: 1}],
            closing: '四つお聞きします。'}}, mut, freeAt(mut, 26, 37));
      }

      // ---------------------------------------------------------------- beyond the third pylon of Karnak
      if (kB) {
        kB.osirides = [];
        for (const x of [20, 24, 42, 46]) { if (kB.grid[84][x] === '.') kB.osirides.push([x, 84, '+z']); if (kB.grid[88][x] === '.') kB.osirides.push([x, 88, '-z']); }
        for (const [x, y] of kB.osirides) block(kB, x, y);
        kB.offerings = [[31, 77], [35, 77]].map(([x, y]) => freeAt(kB, x, y)); for (const [x, y] of kB.offerings) block(kB, x, y);
        kB.braziers = [[29, 77], [37, 77]].map(([x, y]) => freeAt(kB, x, y));
        kB.geese = [[86, 28, .3], [88, 30, 2.1], [91, 27, 4.0], [85, 33, 1.2], [93, 32, 5.3], [89, 35, .9]].filter(([x, y]) => kB.grid[y] && kB.grid[y][x] === '~');
        const prev = TS[kB.id];
        TS[kB.id] = (e, zone, h) => {
          if (prev) prev(e, zone, h);
          if (!h.templeStoneCarver) return;
          for (const [x, y, f] of zone.osirides) osiride(e, h, x, y, ANG[f]);
          for (const [x, y] of zone.offerings) offering(e, h, x, y);
          for (const [x, y] of zone.braziers) brazier(e, h, x, y);
          for (const [x, y, a] of zone.geese) goose(e, h, x, y, a, -.48);
        };
        loreAt(kB, 'offer', 33, 78, 'stoneblock', '舟の祠の前の供物台', '舟の祠の前に、パンと壺と果物を載せた供物台を置いた。日々の供物を並べる台の形は推定である。', S.bark, '3世紀中葉の場面');
        talker(kB, 'goosekeeper', '鵞鳥番 オンノフリス（創作）', 'egyptian_priest', freeAt(kB, 77, 33), 'アメンさまの鵞鳥だ。追いかけちゃいけないよ。',
          [['なぜ鵞鳥がここに？', 'アメンさまの聖なる鳥だからさ。祭りの日には、この池に聖舟も浮かぶ。'], ['池は大きい？', 'ぐるりと歩くと、ちょっとした散歩になる。朝の水面がいちばんきれいだ。']],
          {sex: 'm', skin: '#8a5a3c', hair: '#1c140e', hairStyle: 'short', beard: 'none', tunic: '#d8c9a6', len: 'knee', belt: '#6b4a2a', props: ['staff']});
        challenger({id: 'site_akhmenu_priest', name: 'アメンの神官 ハルシエシス', role: '祝祭殿に仕える神官（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 24,
          label: '神殿の試問', accolade: '第三塔門の奥', type: '神殿の記録', playerType: '伝承', theme: 'オベリスクと舟の祠と祝祭殿',
          intro: 'ここから奥は、神さまの家のいちばん古い部分だ。見てきたものを、言葉で確かめよう。',
          stance: 'オベリスク、花崗岩の舟の祠、トトメス3世の祝祭殿について、記録にもとづいて述べる。',
          evidence: 'Digital Karnak の解説。',
          sources: [S.t1, S.hat, S.bark, S.akh],
          look: {sex: 'm', skin: '#8e5e3e', hair: '#1a120c', hairStyle: 'bald', beard: 'none', tunic: '#f2ecdc', len: 'ankle', belt: '#d2b878', mantle: {style: 'diag', color: '#e9e2cf'}, props: ['scroll']},
          questions: [
            {q: 'トトメス1世のオベリスクのピラミディオン（頂の小さな四角錐）を覆っていたのは？', choices: ['琥珀金（エレクトラム）', '瑠璃', '銅'], answer: 0, hint: '金と銀の合金です。', explanation: 'Digital Karnak によれば、トトメス1世は当時の神殿の正門の前に一対のオベリスクを建て、そのピラミディオンは琥珀金で覆われていた。', label: 'Digital Karnak, Obelisks of Thutmose I', speech: 'まず、入口のオベリスクの頂を。', src: 0},
            {q: 'ハトシェプストの北のオベリスクの高さは？', choices: ['約30 m', '約8 m', '約60 m'], answer: 0, hint: 'いまも立っています。', explanation: 'Digital Karnak によれば、ワジェトの間のハトシェプストの北のオベリスクは高さ30 mで、いまも立つ。', label: 'Digital Karnak, Obelisks of Wadjet Hall', speech: '次に、女王のオベリスクを。', src: 1},
            {q: 'いま残る花崗岩の舟の祠を建てたのは？', choices: ['フィリッポス・アリダイオス', 'ラメセス2世', 'アウグストゥス'], answer: 0, hint: 'アレクサンドロス大王の異母兄弟です。', explanation: 'Digital Karnak によれば、いま残る二室の祠はフィリッポス・アリダイオス（前323〜前316年）が建てた。', label: 'Digital Karnak, Central Bark Shrine', speech: '神殿の中心の祠のことを。', src: 2},
            {q: 'トトメス3世の祝祭殿の中央の広間の柱は、何をかたどっている？', choices: ['持ち運びのできる天幕の柱', 'パピルスの束', 'ナツメヤシの幹'], answer: 0, hint: '遠征の陣営を思わせる形です。', explanation: 'Digital Karnak によれば、祝祭殿の中央の広間の屋根は、持ち運びのできる天幕の柱をかたどった2列の柱が支えた。', label: 'Digital Karnak, Akhmenu', speech: '最後に、いちばん奥の広間の柱を。', src: 3}],
          scene: {opening: '舟の祠の前で、神官が供物台の果物を並べ直していた。\n\n「アメンの神官、ハルシエシスだ。ここまで来た人には、少し話を聞いていく。」',
            choices: [{id: 'old', label: 'この奥はどれほど古いのですか？', reply: '中王国の祠があった場所だと言われている。そのあとの王たちが、塔門や広間を前へ前へと足していった。', trust: 2},
              {id: 'shrine', label: '祠には何が？', reply: 'アメンさまの聖舟が休まれる。祭りの日には、ここから舟が担ぎ出される。', trust: 1},
              {id: 'test', label: '試問を受けたい。', reply: '四つ問おう。オベリスクを二つ、祠、そして祝祭殿のことだ。', trust: 1}],
            closing: '四つ問おう。'}}, kB, freeAt(kB, 33, 73));
      }
    }
    /*mh-thebes-furnish-end*/

    templeDungeon({id: 'komombo_temple', parent: 'road_thebes_aswan', city: 'elephantine', title: 'コム・オンボの二重神殿', sub: 'ソベクとハロエリスの二つの門', scope: '二重の構成と建造の年代は史料に基づき、塔門・中庭・列柱室・聖所の大きさと柱の数は推定です。神官・会話・試問は学習用の創作です。',
      anchor: {key: 'komombo', x: 11, y: 9, title: 'コム・オンボ（オンボス）への道', desc: 'コム・オンボ（古代エジプト語でネビト）は、ナイルの屈曲部の崖の上、肥沃な土地の北側にある。', src: SRC.komGEM, period: '地理'},
      hint: '二つの門から、二柱の神の神殿へ。南の出口から街道へ戻れます。',
      court: {fill: 'R', set: [[2, 5, 'G'], [13, 5, 'G'], [2, 9, 'T'], [13, 9, 'T']]},
      model: {name: 'コム・オンボの二重神殿', stone: '#cfb48b', stone2: '#b89b72', capital: '#d9c29a', zf: 3.5, double: 9,
        pylon: {w: 50, h: 18, t: 8, gate: 5}, court: {L: 30, W: 40, cols: 4, colH: 8, colR: .9, kind: 'open'},
        hall: {W: 36, D: 14, H: 13, nx: 6, nz: 2, colH: 11, colR: 1, kind: 'open', screen: true, screenH: 5.5},
        inner: [{W: 32, D: 12, H: 11}, {W: 30, D: 26, H: 9}]},
      records: [
        ['double', 3, 5, '二重の神殿', 'この神殿の最も目立つ特徴は、二つの門、二つの軸、二つの聖所をもつ二重の構造である。ソベク・ハトホル・コンスの三柱と、ハロエリス（大ホルス）・タセネトネフェレト・パネブタウィの三柱という、二組の神々に捧げられた。', SRC.komGEM, 'プトレマイオス朝'],
        ['sobek', 12, 5, 'ワニの神と鷹の神', 'いまの神殿はプトレマイオス6世（前180〜前145年）が着工し、プトレマイオス13世（前51〜前47年）が内と外の列柱室を建てた。ローマ時代にも手が加えられた。南の半分はワニの神ソベクに、北の半分は鷹の神ハロエリスに捧げられ、周辺からはおよそ300体のワニのミイラが見つかっている。', SRC.komWiki, '前2世紀〜ローマ時代'],
        ['aurelius', 4, 8, 'ローマ皇帝の浮彫', 'プトレマイオス朝の神殿と、ローマ時代の周壁のあいだの外側の回廊には、マルクス・アウレリウス帝が供物を捧げる場面などの浮彫が刻まれている。', SRC.komSD, '2世紀']],
      talk: [['ferry', '渡し守 パソンブ', 'pattig', [11, 7], 'この曲がり角は、昔からワニが日向ぼっこをする場所でな。だからソベクさまの神殿があるのさ。', [['二つの門のこと', '右はソベクさま、左はハロエリスさま。神官もそれぞれにいる。'], ['ワニのこと', '死んだワニは丁寧に包んで、墓に葬るんだ。'], bye('岸辺では、水際に近づきすぎるなよ。')]]],
      inner: {id: 'komombo_halls', title: 'コム・オンボ — 二つの軸の列柱室', sub: '左右に並ぶ二つの聖所への道', columnH: 3.8, badge: '二重神殿の内部',
        doorTitle: '二重の門', doorLabel: '列柱室に入る', hint: '奥に二つの聖所が並びます。南の出口から外へ戻れます。',
        rows: hallRows([[2, 3], [4, 3], [11, 3], [13, 3], [2, 6], [4, 6], [11, 6], [13, 6], [7, 4], [8, 4], [7, 7], [8, 7]], [[5, 1, 'N'], [10, 1, 'N']]),
        lores: [['triads', 1, 1, 'stoneblock', '二組の神々', '二つの軸のそれぞれに、門・広間・聖所が並ぶ。二組の神々のための日々の祭儀も二重に行われ、神殿から墓地へ、ソベクの姿とされた「死んだ神々」を葬る行列も出た。', SRC.komGEM, 'プトレマイオス朝'],
          ['mummies', 14, 1, 'columnbase', 'ワニのミイラ', '周辺で見つかったおよそ300体のワニのミイラのうちいくつかは、今は神殿のそばの博物館に展示されている。', SRC.komWiki, 'ローマ時代を含む']],
        props: [[1, 9, 'lamp', '灯明'], [14, 9, 'lamp', '灯明']]},
      boss: {id: 'site_komombo_priest', name: 'ソベクの神官 ペテスーコス', role: '二重神殿のソベクの神官（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 24,
        label: '神殿の試問', accolade: '二つの聖所', type: '神殿の記録', playerType: '伝承', theme: '二重の神殿・神々・皇帝',
        intro: 'この家の右と左には、それぞれの神がおられる。間違えずに答えられるかな。',
        stance: '二重の神殿の構成と、ローマ時代の浮彫を述べる。',
        evidence: 'Global Egyptian Museum の解説、Wikipedia「Temple of Kom Ombo」、Sacred Destinations。',
        sources: [SRC.komGEM, SRC.komWiki, SRC.komSD], look: priestLook(),
        questions: qs([
          ['この神殿の構造の特徴は？', ['二組の神々のための二重の神殿', '円形の神殿', '地下だけの神殿'], 0, '門が二つあります。', '二つの門・二つの軸・二つの聖所をもつ二重神殿である。', 'Global Egyptian Museum', 'まず、この家の形を。', 0],
          ['神殿の南の半分に祀られたのは？', ['ワニの神ソベク', '牡羊の神クヌム', 'トキの神トト'], 0, 'わたしの仕える神です。', '南の半分はソベク、北の半分はハロエリスに捧げられた。', 'Wikipedia, Temple of Kom Ombo', '次に、南の神を。', 1],
          ['外側の回廊の浮彫で、供物を捧げているローマ皇帝は？', ['マルクス・アウレリウス', 'ネロ', 'コンスタンティヌス'], 0, '哲学者の皇帝です。', '外側の回廊にはマルクス・アウレリウス帝の浮彫がある。', 'Sacred Destinations, Kom Ombo', '最後に、回廊の皇帝を。', 2]]),
        scene: {opening: '右の聖所の前で、神官が水盤の水を替えていた。\n\n「ソベクの神官、ペテスーコスだ。左のハロエリスさまの神官とは、毎朝、同じ時に扉を開ける。」',
          choices: [{id: 'twin', label: 'なぜ二つの神殿なの？', reply: 'この土地では昔から、ワニの神と鷹の神がともに崇められてきた。だから家も二つに分けたのだ。', trust: 2},
            {id: 'croc', label: 'ワニは怖くないの？', reply: '神の姿をとる生き物だ。怖れはするが、憎みはしない。下流の町の者とは考えが違うがな。', trust: 1},
            {id: 'pass', label: '試問を受けたい。', reply: '家の形と、南の神と、回廊の皇帝。三つだ。', trust: 1}],
          closing: '三つ問おう。'}}, bossAt: [9, 2]});

    // ---- Fayum: Tebtunis and Crocodilopolis
    templeDungeon({id: 'tebtunis_temple', parent: 'road_fayum_south', city: 'narmouthis', title: 'テブトゥニスのソクネブトゥニス神殿', sub: '日干し煉瓦の神域と、石の門', scope: '参道の小祠と神域の存在は調査報告に基づき、門・神殿の大きさと平面は推定です。神殿の書庫のパピルスの多くは1〜2世紀のもので、3世紀中葉の祭儀の様子は分かっていません。書記・会話・試問は学習用の創作です。',
      anchor: {key: 'tebtunis', x: 5, y: 6, title: 'テブトゥニス（ウンム・エル＝ブレイガート）', desc: 'テブトゥニスはプトレマイオス朝に栄えた地方の中心で、13世紀まで人が住み続けた。町の神はワニの神ソベクの一つの姿ソクネブトゥニスで、その名は神を町の主として表す。神殿は集落の南の端に建っていた。', src: SRC.tebAHS, period: 'プトレマイオス朝〜ローマ時代'},
      hint: '参道の小祠をくぐって神域の門へ。南の出口から盆地の道へ戻れます。',
      court: {fill: 'R', set: [[6, 5, 'F'], [9, 5, 'F'], [6, 8, 'F'], [9, 8, 'F'], [2, 5, '#'], [3, 5, '#'], [12, 5, '#'], [13, 5, '#']]},
      model: {name: 'テブトゥニスのソクネブトゥニス神殿', stone: '#d6c3a0', stone2: '#c0aa84', zf: 3.5, mud: '#a58b66',
        enclosure: {W: 60, L: 80, H: 9, front: 0, gate: 14, t: 4}, gateway: {w: 14, h: 10, t: 5},
        court: {L: 22, W: 50, cols: 0, wallH: 0.1}, hall: {W: 16, D: 12, H: 8, nx: 4, nz: 2, colH: 6.5, colR: .6, screen: true, screenH: 3.5}, inner: [{W: 16, D: 22, H: 7}],
        kiosks: [{dz: 2.9, w: 4.8, h: 4.0}, {dz: 8.1, w: 5.2, h: 4.6}]},
      records: [
        ['dromos', 3, 7, '参道の二つの小祠', 'ソクネブトゥニス神殿の参道には、石造りの小祠（キオスク）が二つ建っていた。参道沿いには、宗教結社が会食をした広間（デイプネテリオン）が三つと、大きな家などが並んでいた。', SRC.tebIFAO, 'プトレマイオス朝〜ローマ時代'],
        ['library', 12, 7, '神殿の書庫', 'テブトゥニスには、ソクネブトゥニスを祀る小さな神殿と、千体を超えるワニのミイラの墓地がある。ローマ時代の神殿の書庫からは、行政・文学・医学・宗教にわたる多くのパピルスが見つかった。', SRC.tebGriffith, 'ローマ時代'],
        ['kronos', 4, 9, 'クロノスと呼ばれた神', 'パピルス P.Tebt. 2.302 は、アルシノエ州ポレモン区のテブトゥニス村の、「クロノスとも呼ばれるソクネブトゥニス」とイシス、セラピス、ハルポクラテスら神々の神官たちが作成した文書である。', SRC.tebPTebt, '1世紀']],
      talk: [['feast', '結社の世話役 ペテスーコス', 'pattig', [11, 9], '月に一度、結社の仲間とこの参道の広間で会食するんだ。ぶどう酒の分け前は、帳面で決まっている。', [['結社って？', '神さまの祭りを一緒に祝う仲間さ。会費を払い、葬式も助け合う。'], ['神殿のこと', 'ワニの神さまの神殿だ。神官たちは書きものが多くて、文書が山ほどある。'], bye('参道の小祠の前では、帽子を取れよ。')]]],
      inner: {id: 'tebtunis_sanctuary', title: 'テブトゥニス — 神殿の中庭と書庫', sub: '巻物の棚と、ワニの神の祠', columnH: 3.1, badge: 'ソクネブトゥニス神殿の内部',
        doorTitle: '神域の門', doorLabel: '神殿に入る', hint: '奥にソクネブトゥニスの祠。南の出口から参道へ戻れます。',
        rows: hallRows([[5, 3], [10, 3], [5, 5], [10, 5]], [[7, 1, 'N'], [1, 6, '#'], [1, 7, '#'], [14, 6, '#'], [14, 7, '#']]),
        lores: [['scrolls', 2, 2, 'shelf', '書庫の巻物', '神殿の書庫に集められた文書には、神殿の管理の記録だけでなく、文学・医学・宗教の書物もあった。ゲームの棚の配置は推定である。', SRC.tebGriffith, 'ローマ時代'],
          ['priests', 13, 2, 'stoneblock', '神官とローマの長官', '前24〜前22年、テブトゥニスの神官たちはエジプト長官ペトロニウスと交渉し、神殿の土地の一部を国の所有に移すかわりに、決められた区画を神官とその子孫が借りられるようにした。71/72年の請願には、その土地の税をめぐる地元の役人との争いが記されている。', SRC.tebAHS, '前1世紀〜後1世紀']],
        props: [[2, 9, 'lamp', '灯明'], [13, 9, 'jars', '壺']]},
      boss: {id: 'site_tebtunis_scribe', name: '神殿の書記 マルレス', role: 'ソクネブトゥニス神殿の書記（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 21,
        label: '神殿の試問', accolade: 'テブトゥニスの書庫', type: '神殿の記録', playerType: '伝承', theme: '神の名・同一視・書庫',
        intro: '書庫に入りたい者は、神の名を正しく言えなければならない。',
        stance: '町の神の名とギリシア語での呼び名、神殿の書庫の中身を述べる。',
        evidence: 'Griffith Institute の遺跡解説、P.Tebt. 2.302。', sources: [SRC.tebGriffith, SRC.tebPTebt], look: priestLook({props: ['codex']}),
        questions: qs([
          ['テブトゥニスの神殿で祀られたワニの神の名は？', ['ソクネブトゥニス', 'ソクノパイオス', 'クヌム'], 0, '「テブトゥニスの主ソベク」です。', 'テブトゥニスの神殿はソクネブトゥニスを祀った。', 'Griffith Institute, Umm el-Baragat', 'まず、神の名を。', 0],
          ['ギリシア語の文書で、ソクネブトゥニスと同一視されたギリシアの神は？', ['クロノス', 'アポロン', 'ヘルメス'], 0, '時の神の父です。', 'P.Tebt. 2.302 は「クロノスとも呼ばれるソクネブトゥニス」と記す。', 'P.Tebt. 2.302', '次に、ギリシア人の呼び名を。', 1],
          ['ローマ時代の神殿の書庫から見つかったのは？', ['行政・文学・医学・宗教のパピルス', '粘土板の手紙', '青銅の地図'], 0, '葦で作った紙です。', '神殿の書庫からは多くの分野のパピルスが見つかった。', 'Griffith Institute, Umm el-Baragat', '最後に、書庫の中身を。', 0]]),
        scene: {opening: '棚のあいだで、書記が巻物の紐を結び直していた。\n\n「書記のマルレスだ。この書庫には、神殿の百年分の帳面がある。」',
          choices: [{id: 'write', label: 'どんな字で書くの？', reply: '神殿の書物は昔の文字、役所への届けはギリシア語だ。両方書けなければ、書記は務まらない。', trust: 2},
            {id: 'croc', label: 'ワニのミイラは？', reply: '神の姿の生き物だから、亡くなれば包んで葬る。墓地には千を超える。', trust: 1},
            {id: 'pass', label: '試問を受けたい。', reply: '神の名と、ギリシア人の呼び名と、書庫の中身。三つだ。', trust: 1}],
          closing: '三つ問おう。'}}, bossAt: [9, 1]});

    templeDungeon({id: 'croc_temple', parent: 'fayum', city: 'fayum', title: 'クロコディロポリスのソベク神殿', sub: '聖なるワニ スーコスの池', scope: '神殿の大きさと平面、池の形と位置は推定です。ストラボンの描写は前1世紀末のもので、3世紀中葉に同じ祭儀が続いていたかは分かりません。神官・会話・試問は学習用の創作です。',
      anchor: {key: 'crocodilopolis', x: 13, y: 7, free: true, title: 'ソベク神殿の神域へ', desc: 'ファイユームの中心都市（古代エジプト語でシェデト）は、ギリシア語でクロコディロポリス（ワニの町）、のちにプトレマイス・エウエルゲティス、ローマ時代には「アルシノエ州の人々の町」とも呼ばれた。', src: SRC.crocTM, period: '地名の変遷'},
      hint: '神殿の前に聖なるワニの池。塔門から神殿の中へ入れます。南の出口から町へ戻れます。',
      court: {fill: 'R', set: [[10, 5, '~'], [11, 5, '~'], [12, 5, '~'], [10, 6, '~'], [11, 6, '~'], [12, 6, '~'], [10, 7, '~'], [11, 7, '~'], [12, 7, '~'], [2, 9, 'G'], [3, 9, 'G']]},
      model: {name: 'クロコディロポリスのソベク神殿', stone: '#d2bc95', stone2: '#bda37c', zf: 3.5, footY: .02,
        pylon: {w: 40, h: 14, t: 8, gate: 6}, hall: {W: 26, D: 16, H: 11, nx: 4, nz: 2, colH: 9, colR: .9, screen: true, screenH: 4.5}, inner: [{W: 22, D: 30, H: 9}]},
      records: [
        ['suchus', 9, 8, '聖なるワニ スーコス', 'ストラボン『地理書』17.1.38によれば、この町ではワニが崇められ、聖なるワニ「スーコス」が湖（池）にひとりで飼われていた。神官によく馴れ、訪れる人の供えるパン・肉・ぶどう酒を与えられた。ストラボンを案内した名士は、菓子と調理した肉と、蜂蜜を混ぜた乳の小壺を持って池へ行き、神官たちがワニの口を開けて順に食べさせたという。', SRC.st38, '前1世紀末の記述'],
        ['temple', 4, 6, '建て替えられ続けた神殿', 'ソベクの神殿は第12王朝の初めアメンエムハト1世の時代に建てられたとみられ、大きな神域の中で、ラメセス朝・第26王朝・プトレマイオス朝と何度も建て替えられた。3〜4世紀には、神域の入口が民家でふさがれるようになった。', SRC.crocMVOEM, '中王国時代〜後4世紀'],
        ['piom', 3, 8, '「湖」の名', '地方の名ファイユームは、コプト語 ⲫⲓⲟⲙ／ⲡⲉⲓⲟⲙ（「海」「湖」）に由来し、さらに同じ意味の後期エジプト語 pꜣ-ym にさかのぼる。', SRC.faiyumWiki, 'コプト語の地名']],
      talk: [['visitor', '供物を持つ女 タアルシノエ', 'oasis_healer', [5, 9], '菓子と肉を持ってきたの。スーコスさまが口を開けてくださるといいのだけど。', [['スーコスって？', '池に住む神さまのワニよ。金の耳飾りをつけていらっしゃるの。'], ['どうやって食べさせるの？', '神官さまが口を開けて、わたしたちの供え物を入れてくださるのよ。'], bye('池の縁は滑るから気をつけて。')]]],
      inner: {id: 'croc_sanctuary', title: 'クロコディロポリス — ソベクの聖所', sub: 'ワニの神の祠と、供物の台', columnH: 3.4, badge: 'ソベク神殿の内部',
        doorTitle: '塔門の扉', doorLabel: '神殿に入る', hint: '奥にソベクの祠。南の出口から池の前へ戻れます。',
        rows: hallRows([[4, 3], [11, 3], [4, 6], [11, 6]], [[7, 1, 'N'], [7, 4, 'A']]),
        lores: [['offerings', 2, 2, 'stoneblock', '供物を運ぶ人々', 'ストラボンによれば、スーコスが池の向こう岸へ泳ぎ去ったあとに、別の訪問者が供物を持ってくると、神官たちは池をまわってワニを捕まえ、同じように食べさせた。', SRC.st38, '前1世紀末の記述'],
          ['names', 13, 2, 'columnbase', '町の名の変遷', 'トリスメギストスの地名データベースは、この町のギリシア語名としてクロコディロン・ポリス、プトレマイス・エウエルゲティス、アルシノイトン・ポリス、アルシノエを、エジプト語名としてシェデトを、コプト語名として ⲡⲉⲓⲟⲙ を挙げる。', SRC.crocTM, '地名の記録']],
        props: [[2, 9, 'lamp', '灯明'], [13, 9, 'lamp', '灯明']]},
      boss: {id: 'site_croc_priest', name: 'ソベクの神官 ペトスーコス', role: '聖なるワニの世話をする神官（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 22,
        label: '神殿の試問', accolade: 'スーコスの池', type: '神殿の記録', playerType: '伝承', theme: '聖なるワニ・池・町の名',
        intro: 'スーコスさまにお目にかかりたいなら、まずこの町のことを答えてもらおう。',
        stance: 'ストラボンの描写と、町の名の記録にもとづいて述べる。',
        evidence: 'ストラボン『地理書』17.1.38（Hamilton & Falconer訳）、Trismegistos Places 327、Wikipedia「Faiyum」。',
        sources: [SRC.st38, SRC.crocTM, SRC.faiyumWiki], look: priestLook(),
        questions: qs([
          ['ストラボンが見た聖なるワニの名は？', ['スーコス', 'アピス', 'ムネウィス'], 0, '町の神ソベクのギリシア語形です。', 'ストラボン『地理書』17.1.38は、聖なるワニを「スーコス」と呼ぶ。', 'ストラボン『地理書』17.1.38', 'まず、ワニの名を。', 0],
          ['スーコスはどこで飼われていたか？', ['神殿の池（湖）にひとりで', '王宮の庭で群れと', '地下の洞穴で'], 0, '泳いで向こう岸へ渡りました。', 'スーコスは湖（池）にひとりで飼われていた。', 'ストラボン『地理書』17.1.38', '次に、住まいを。', 0],
          ['この町のコプト語の名として記録されているのは？', ['ⲡⲉⲓⲟⲙ', 'ⲣⲁⲕⲟⲧⲉ', 'ⲥⲟⲩⲁⲛ'], 0, '「湖・海」を意味します。', 'トリスメギストスは、この町のコプト語の名として ⲡⲉⲓⲟⲙ を挙げる。地方の名ファイユームも、この「海・湖」を意味するコプト語の語に由来する。', 'Trismegistos Places 327', '最後に、町の名を。', 1]]),
        scene: {opening: '祠の前に、蜂蜜の壺と菓子の籠が並んでいた。\n\n「神官のペトスーコスだ。スーコスさまの食事は、日に何度もある。旅の方も供物をお持ちかな。」',
          choices: [{id: 'feed', label: 'どうやって食べさせるの？', reply: '二人でお口を開けて、一人が菓子を入れ、次に肉、最後に蜂蜜を混ぜた飲み物を注ぐ。慣れたものだ。', trust: 2},
            {id: 'gold', label: '耳飾りをつけているって？', reply: '神の姿をとるお方だから、金と石で飾る。亡くなれば、丁寧に包んで葬り、次のお方をお迎えする。', trust: 1},
            {id: 'pass', label: '試問を受けたい。', reply: 'ワニの名と、住まいと、町の名。三つだ。', trust: 1}],
          closing: '三つ問おう。'}}, bossAt: [9, 1]});

    // ---- Antinoopolis: the Ramesside temple kept inside Hadrian's city
    templeDungeon({id: 'antinoe_temple', parent: 'antinoopolis', city: 'lycopolis', title: 'アンティノオポリスのラメセス2世神殿', sub: 'ローマの町に残された古い神殿', scope: '神殿の大きさと平面、柱の数は推定です。町の神殿のどれがアンティノオスの祭祀に使われたかは分かっておらず、ゲームでは古い神殿を訪ねる場面として表しています。神官・会話・試問は学習用の創作です。',
      anchor: {key: 'temple', x: 8, y: 1, free: true, title: 'ラメセス2世の神殿', desc: '町が建てられる前からあったラメセス2世の神殿は、ハドリアヌスの町づくりで取り壊されずに残された。中庭の両側には各6本、東のテラスには二列の柱があり、その奥の列柱室は4本ずつ二列で屋根を支えた。柱と梁の配置にはフィレンツェ大学の実測を参照した。', src: SRC.antSurvey, period: '前13世紀の神殿・2世紀の町'},
      hint: '塔門から古い神殿の中庭へ。南の出口から町へ戻れます。',
      court: {fill: '#', side: '#', set: [[2, 5, 'T'], [13, 5, 'T'], [3, 8, 'G'], [12, 8, 'G']]},
      model: {name: 'ラメセス2世の神殿（アンティノオポリス）', stone: '#d7c6a4', stone2: '#c1ad87', zf: 3.5, antinoeTerrace:true,
        pylon: {w: 40, h: 14, t: 8, gate: 6}, court: {L: 30, W: 30, cols: 6, colH: 8, colR: .8, kind: 'bud'},
        hall: {W: 28, D: 16, H: 11, nx: 4, nz: 2, colH: 9, colR: .9}, inner: [{W: 22, D: 20, H: 9}]},
      records: [
        ['kept', 3, 6, '残された神殿', 'ハドリアヌスはそれまでの建物や墓地を取り払ってこの町を建てたが、ラメセス2世の神殿だけは残した。この大神殿は新王国時代、ヘルモポリス（クムン）とヘリオポリスの神々に捧げられていた。町はアンティノオスの公の祭祀の中心で、131年の春から毎年、彼をたたえる競技会が開かれた。', SRC.antWiki, '前13世紀の神殿・2世紀の町'],
        ['amarna', 12, 6, 'アマルナの石', '神殿の建造には、アマルナから運ばれた多くの石材が使われた。町のいちばん古い部分はこの神殿のまわりにあり、プトレマイオス朝の遺物も見つかっている。', SRC.antGEM, '新王国時代〜プトレマイオス朝']],
      talk: [['ephebe', '体育場帰りの若者 アンティノオス・ヘラクレイデス', 'pattig', [11, 9], '僕の名前、町の神さまと同じなんだ。この町では珍しくないけどね。', [['アンティノオスの祭りは？', '毎年競技会がある。走ったり、レスリングをしたり。'], ['古い神殿のこと', 'エジプトの王の神殿だって。町ができる前からあるんだ。'], bye('神殿の中は涼しいよ。')]]],
      inner: {id: 'antinoe_court', title: 'アンティノオポリス — 古い神殿の中庭', sub: 'ラメセス時代の柱と、新しい町の祭り', columnH: 3.4, badge: '古い神殿の内部',
        doorTitle: '塔門の門', doorLabel: '中庭に入る', hint: '奥に古い祠。南の出口から神殿の前へ戻れます。',
        rows: hallRows([...([1,3,4,6,7,8].flatMap(y=>[[2,y],[13,y]])),
          ...([1,2].flatMap(y=>[3,5,6,10,11,12].map(x=>[x,y])))], []),
        lores: [['dio', 2, 2, 'stoneblock', 'ナイルか、犠牲か', 'ディオ『ローマ史』69.11は、アンティノオスの死について、ナイルに落ちたというハドリアヌス自身の記述を伝えたうえで、真相は犠牲に捧げられたことだと述べる。事件からおよそ80年後、3世紀初めの記述である。', SRC.dio6911, '3世紀初めの記述'],
          ['city', 13, 2, 'columnbase', 'ギリシア風の町', '町には凱旋門・劇場・競走場と、まわりを囲む城壁が造られた。', SRC.antGEM, '2世紀']],
        props: [[2, 9, 'lamp', '灯明'], [13, 9, 'lamp', '灯明']]},
      boss: {id: 'site_antinoe_priest', name: 'アンティノオスの祭司 アウレリオス・ヘルマイオス', role: '町の祭祀を司る祭司（創作の人物）', sprite: 'pattig', portrait: 'priest', rank: 'II', level: 22,
        label: '町の試問', accolade: 'ハドリアヌスの町', type: '町の記録', playerType: '伝承', theme: '創建・名の由来・町の制度',
        intro: 'この町の市民になりたい者には、町の始まりを答えてもらう決まりだ。……冗談だよ。だが答えてみてくれ。',
        stance: '町の創建の日付、名の由来、町の制度の手本を述べる。',
        evidence: 'ブリタニカ百科事典「Antinoöpolis」、ディオ『ローマ史』69.11、ミュンヘン大学ヘルモポリス計画の解説。ディオの「真相」は彼の見解で、ハドリアヌスの記述とどちらが事実かは確かめられない。',
        sources: [SRC.antBrit, SRC.dio6911, SRC.antLMU],
        look: {sex: 'm', skin: '#b08060', hair: '#2a2018', hairStyle: 'curly', beard: 'short', tunic: '#efe6d2', len: 'ankle', belt: '#b8a274', head: 'none', mantle: {style: 'palla', color: '#9a3b2e'}, props: []},
        questions: qs([
          ['ハドリアヌスがこの町を正式に建てた日は？', ['130年10月30日', '70年8月10日', '212年7月'], 0, 'アンティノオスが溺れた年です。', 'ハドリアヌスは130年10月30日に町を正式に建てた。', 'Britannica, Antinoöpolis', 'まず、町の誕生日を。', 0],
          ['ディオによれば、ハドリアヌスが書いたアンティノオスの死と、ディオが「真相」とした死は？', ['ナイルに落ちた／犠牲に捧げられた', '戦死した／病死した', '毒を盛られた／暗殺された'], 0, 'ハドリアヌスは川の事故として書きました。', 'ディオ『ローマ史』69.11は、ハドリアヌスはナイルに落ちたと書いたが、真相は犠牲に捧げられたことだと述べる。', 'ディオ『ローマ史』69.11', '次に、町の名の人の最期を。', 1],
          ['ハドリアヌスが町の制度の手本にしたエジプトのギリシア人の町は？', ['ナウクラティス', 'アレクサンドリア', 'プトレマイス'], 0, 'デルタの古い交易の町です。', 'ハドリアヌスはナウクラティスの町の制度を手本にしたとされる。', 'LMU, Hermopolis Project', '最後に、町の決まりの手本を。', 2]]),
        scene: {opening: '古い柱の陰で、深紅の外套の男が花輪を整えていた。\n\n「祭司のアウレリオス・ヘルマイオスだ。この古い神殿にも、アンティノオスの祭りの日には花を飾る。」',
          choices: [{id: 'god', label: 'アンティノオスは神なの？', reply: 'ナイルで亡くなった方を、皇帝が神として祀られた。この町では、エジプトの神々とも並んで崇められている。', trust: 2},
            {id: 'old', label: 'なぜ古い神殿を残したの？', reply: 'さあな。偉大な王の神殿を壊すのを、皇帝もためらわれたのだろう。', trust: 1},
            {id: 'pass', label: '試問を受けたい。', reply: '町の誕生日と、名の人の最期と、町の決まり。三つだ。', trust: 1}],
          closing: '三つ問おう。'}}, bossAt: [9, 1]});

    // ---- Berenike: the temple of Isis with the Buddha in its forecourt
    templeDungeon({id: 'berenike_isis', parent: 'berenike', city: 'myoshormos', title: 'ベレニケのイシス神殿', sub: '前庭の仏像と、インドの商人たちの奉納', scope: '仏像（高さ71 cm）と銘文・貨幣の発見は調査報告に基づき、神殿の大きさ・平面、仏像の台座と置き場所は推定です。仏像は銘文より古いとみられ、3世紀中葉に前庭に立っていたかどうかは確定できません。人物・会話・試問は創作です。',
      anchor: {key: 'isis', x: 9, y: 1, free: true, title: 'イシス神殿', desc: '町のおもな神殿は、ローマ時代の初めの女神イシスの神殿だった。その前庭から、大理石の仏像が見つかった。', src: SRC.berPCMA, period: 'ローマ時代'},
      hint: '前庭の西に仏像。正面から神殿の中へ入れます。南の出口から港町へ戻れます。',
      court: {fill: '#', side: '#', open: [2, 13], set: [[3, 5, 'F'], [2, 8, 'G'], [13, 8, 'G']]},
      model: {name: 'ベレニケのイシス神殿', reliefs: false, stone: '#ddd2bb', stone2: '#c7baa0', capital: '#e3d8c2', zf: 3.5,
        court: {L: 12, W: 24, cols: 0, wallH: 3.5}, hall: {W: 16, D: 9, H: 7, nx: 4, nz: 1, colH: 6, colR: .55}, inner: [{W: 12, D: 12, H: 6}],
        statue: {dx: -8.3, dz: 3.2, h: .71}},
      records: [
        ['buddha', 2, 5, '前庭の仏像', 'ローマ時代の初めのイシス神殿の前庭で、高さ71 cmの大理石の仏陀の立像が見つかった。仏陀は左手に衣の一部を持つ。ローマ帝国の時代のエジプトとインドの交易を示す発見とされる。', SRC.berAhram, '2022年の発見'],
        ['halo', 4, 8, '光輪と蓮の花', '仏陀の頭のまわりには太陽の光のような光輪、左足のそばには蓮の花が表されている。大理石はおそらく今のトルコ西部から運ばれたが、彫刻はベレニケでなされ、インドから来た商人（たち）が神殿に奉納したと考えられている。', SRC.berPast, '1〜2世紀の像'],
        ['sanskrit', 12, 6, 'サンスクリットの銘文', '同じ神殿からは、フィリップス・アラブス帝（244–249年）の時代のサンスクリットの銘文が見つかった。調査者は、仏像はこの銘文よりかなり古いとみる。神殿のギリシア語の銘文は1世紀初めから305年におよび、インド中部のサータヴァーハナ朝の2世紀の貨幣2枚も出土した。', SRC.berPCMA, '244–249年']],
      talk: [['upasaka', '仏陀を敬う在家の商人 ブッダラクシタ', 'sasanian_scholar', [5, 6], '故郷の師が説いた教えを、この遠い港でも忘れないように。この像の前で、朝ごとに手を合わせているのです。', [['この像は？', '仲間の商人たちが、ここの職人に彫らせたものです。石は海の向こうから来たそうです。'], ['イシスの神殿に？', '旅の安全を願う心は同じです。この港の神さまにも、敬意を払っています。'], ['どんな教え？', '生きものを傷つけず、執着を離れること。わたしはまだまだですが。']],
        {sex: 'm', skin: '#7a4a30', hair: '#16100b', hairStyle: 'short', beard: 'none', tunic: '#e9dcc0', len: 'ankle', belt: '#b9893f', head: 'turban', headCol: '#f0ead8', mantle: {style: 'shawl', color: '#c98a2e'}, props: []}]],
      inner: {id: 'berenike_isis_cella', title: 'ベレニケ — イシス神殿の内陣', sub: '旅人の奉納が集まる女神の祠', columnH: 3, badge: 'イシス神殿の内部',
        doorTitle: '神殿の入口', doorLabel: '神殿に入る', hint: '奥にイシスの祠。南の出口から前庭へ戻れます。',
        rows: ["################","#...##.N..##...#","#...##....##...#","#..............#","##.###...#.##.##","#....B....B....#","#....B....B....#","#....B....B....#","#..OBO....OBO..#","#..............#","#######vv#######"],
        lores: [['excavation', 2, 2, 'stoneblock', '発掘した人々', '仏像が見つかった2022年の発掘は、デラウェア大学のスティーヴン・サイドボサムと、ワルシャワ大学ポーランド地中海考古学センターのマリウシュ・グヴィアズダが率いた。', SRC.berPast, '2022年の発掘'],
          ['gypsum', 13, 2, 'columnbase', 'インドの図像の小像', 'ベレニケはエジプトの紅海沿岸で最も重要なローマの港だった。1〜2世紀の仏像のほかにも、地元の石膏で彫られた、インドの図像をもつ像の破片が見つかっている。', SRC.berPCMA2, '1〜2世紀の像']],
        props: [[2, 9, 'lamp', '灯明'], [13, 9, 'jars', '奉納の壺']]},
      boss: {id: 'site_berenike_merchant', name: 'インドの交易商 ヴィシャーカダッタ', role: '神殿に奉納を続けるインドの商人（創作の人物）', sprite: 'sasanian_scholar', portrait: 'scholar', rank: 'III', level: 26,
        label: '港の対話', accolade: '前庭の仏陀', type: '交易の記録', playerType: '伝承', theme: '仏像・銘文・石材',
        period: 'フィリップス・アラブス帝期前後（240年代）の場面（創作の人物）',
        intro: '遠い国の神殿で、わたしたちの師の像に出会った人と話がしたい。',
        stance: '前庭の仏像と神殿の銘文について、調査の報告にもとづいて述べる。',
        evidence: 'ワルシャワ大学ポーランド地中海考古学センター（PCMA）の発表。', sources: [SRC.berPCMA],
        look: {sex: 'm', skin: '#6f432b', hair: '#120c08', hairStyle: 'short', beard: 'short', tunic: '#efe4c9', len: 'ankle', belt: '#a5672d', head: 'turban', headCol: '#d9b24c', mantle: {style: 'shawl', color: '#8a2f2a'}, props: ['codex']},
        questions: qs([
          ['仏像が見つかったのは、どの神の神殿の前庭か？', ['イシス', 'ゼウス・アンモン', 'ミトラ'], 0, 'この港のおもな神殿です。', '仏像はローマ時代の初めのイシス神殿の前庭で見つかった。', 'PCMA, 2023', 'まず、像の立つ場所を。', 0],
          ['同じ神殿のサンスクリットの銘文は、どの皇帝の時代のものか？', ['フィリップス・アラブス（244–249年）', 'アウグストゥス', 'ディオクレティアヌス'], 0, 'つい最近の皇帝です。', 'サンスクリットの銘文はフィリップス・アラブス帝の時代のもの。', 'PCMA, 2023', '次に、わたしたちの言葉の銘を。', 0],
          ['仏像の石材は、どこで切り出されたと考えられているか？', ['今のイスタンブールの南の地方', 'インドのガンダーラ', 'アスワンの石切り場'], 0, '海の向こうの西の国です。', '石材はおそらくイスタンブールの南の地方のもので、彫刻はベレニケでなされた。', 'PCMA, 2023', '最後に、像の石を。', 0]]),
        scene: {opening: '祠の前で、金の糸のターバンを巻いた男が香を供えていた。\n\n「インドの商人、ヴィシャーカダッタです。前庭の像を見ましたか。わたしたちの師の姿です。」',
          choices: [{id: 'why', label: 'なぜイシスの神殿に？', reply: 'この港で無事を祈るなら、この港の女神の家に。師の像も、旅人を見守ってくださる。', trust: 2},
            {id: 'trade', label: '何を商っているの？', reply: '胡椒と布、宝石。帰りの船には、ぶどう酒と銀貨を積みます。風の季節まで、ここで待つのです。', trust: 1},
            {id: 'pass', label: '話を聞かせて。', reply: 'では三つ。像の場所と、銘文と、石のことを。', trust: 1}],
          closing: '三つ問いましょう。'}}, bossAt: [9, 1]});
  }

  // ------------------------------------------------------------ Philae: the island, the cataract road and the temple of Isis
  function buildPhilae() {
    Object.assign(SRC, {
      philUEE: {title: 'H. Kockelmann, Philae, UCLA Encyclopedia of Egyptology（2012）', url: 'https://escholarship.org/uc/item/1456t8bn'},
      philUEEpdf: {title: 'H. Kockelmann, Philae, UCLA Encyclopedia of Egyptology（本文PDF）', url: 'https://journalpub.escholarship.org/nelc_uee/article/4488/galley/2644/download'},
      philWiki: {title: 'Wikipedia, Philae', url: 'https://en.wikipedia.org/wiki/Philae'},
      philSD: {title: 'Sacred Destinations, Philae（塔門の寸法）', url: 'https://www.sacred-destinations.com/egypt/philae'},
      philAEO: {title: 'Ancient Egypt Online, Temple of Isis at Philae（平面図）', url: 'https://ancientegyptonline.co.uk/?p=1818'},
      philStrabo: {title: 'ストラボン『地理書』17.1.49–50（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A3*.html'},
      philLohwasser: {title: 'A. Lohwasser, „Das meroitische Reich und die Blemmyer“（2008）', url: 'https://archiv.ub.uni-heidelberg.de/propylaeumdok/2546/1/Lohwasser_Das_meroitische_Reich_und_die_Blemmyer_2008.pdf'},
      philTLA: {title: 'Thesaurus Linguae Aegyptiae, „Philae 416“（G. Vittmann）', url: 'https://thesaurus-linguae-aegyptiae.de/text/BTV62DSJP5FDPPVRSIJK3TWW5E'},
      philBumbaugh: {title: 'S. Bumbaugh, Meroitic pilgrims at Philae（ISAC 博士論文計画, 2009）', url: 'https://isac.uchicago.edu/sites/oi.uchicago.edu/files/uploads/shared/docs/bumbaugh_2009_diss_proposal.pdf'},
      philEsmet: {title: 'Wikipedia, Graffito of Esmet-Akhom（Philae 436）', url: 'https://en.wikipedia.org/wiki/Graffito_of_Esmet-Akhom'},
      philPM: {title: 'B. Porter and R. L. B. Moss, Topographical Bibliography VI (1939), Philae', url: 'https://www.griffith.ox.ac.uk/topbib/pdf/pm6.pdf'}
    });
    const P_SCOPE = '島は副探索地域です。島の大きさ（南北約385 m・東西約176 m）は1896年の平面図に基づきますが、建物・道・家の配置は相対関係を縮約した模式図です。アッダーがフィラエを訪れたことを示す史料はなく、人物・会話は創作です。';
    const z = makeRegionZone('philae', 'フィラエ島', '第一急湍のイシスの島', rowsOk([
      '~~~~~~~^~~~~~~~~', '~~~~~~~=~~~~~~~~', '~~~~~UU:UU~~~~~~', '~~~~U.#:..UU~~~~', '~~~U..#:....U~~~', '~~~U..::::..TU~~',
      '~~U...:..:...U~~', '~~U...:..:..TU~~', '~~~U..::::..U~~~', '~~~~UU....UU~~~~', '~~~~~~~~~~~~~~~~']), 'egypt_temple');
    registerExplorationSite({id: 'philae', name: 'フィラエ', ancientName: 'Philai / Pi-lak', region: '第一急湍（アスワンの南）', lat: 24.02, lng: 32.89, mapLabel: 'フィラエ', mapDx: -12, mapDy: 14, mapAnchor: 'end',
      mapNote: '副探索地域。第一急湍のイシスの島。島の建物の配置は縮約した模式図です。',
      historyDesc: 'フィラエは第一急湍のただ中、今のアスワンの南約7 kmにある島で、近くのビガ島のアバトンとともに、上エジプトとヌビアで最も重要なイシスとオシリスの祭祀の中心だった。3世紀にはメロエ王国の使節団がたびたび訪れた。' + P_SCOPE,
      title: SRC.philUEE.title, url: SRC.philUEE.url, note: 'イシスとオシリスの島、メロエの使節。', sourceTitle: SRC.philUEE.title, sourceUrl: SRC.philUEE.url,
      sources: [{...SRC.philUEE, note: '島の位置と大きさ、祭祀の中心'}, {...SRC.philUEEpdf, note: 'ローマ時代の建物とメロエの使節団'}, {...SRC.philStrabo, note: '急湍の道と島への渡し'}]},
      z, {mode: 'town', wall: '#ddcba6', roof: '#cfb790', earth: '#c9b18b', stone: '#ddcdaa', accent: '#4f7a78', material: 3, terrain: 'limestone'});
    Object.assign(z, {battleBg: 'egypt', badgeType: '第一急湍の副探索', archaeologyCaption: '副探索 · 島の神殿群の相対関係を縮約した模式図',
      hint: '島の中央にイシス神殿。南の端からは列柱の並ぶ長い前庭へ入れます。北の桟橋から急湍の脇の道へ戻れます。' + P_SCOPE});
    z.detailProps = [{kind: 'basket', x: 5.4, y: 7.4, scale: .6}, {kind: 'amphora', x: 11.4, y: 4.4, scale: .6}];
    report.zones.push('philae');
    rec(z, 'island', 4, 4, 'イシスとオシリスの島', 'フィラエは第一急湍のただ中、今のアスワンの南約7 kmにある島で、1896年の平面図では南北約385 m・東西約176 mだった。近くのビガ島のアバトンとともに、上エジプトとヌビアで最も重要なイシスとオシリスの祭祀の中心だった。', SRC.philUEE, 'プトレマイオス・ローマ時代');
    rec(z, 'strabo', 5, 3, 'エチオピア人とエジプト人の町', 'ストラボン『地理書』17.1.49によれば、フィラエは急湍の少し上手にあり、エチオピア人（ヌビアの人々）とエジプト人がともに住む町で、エレファンティネと同じほどの大きさで、エジプトの神殿があった。人々は「鷹」と呼ぶ鳥を敬い、それはエチオピアから連れて来られたという。', SRC.philStrabo, '前1世紀末の記述');
    rec(z, 'trajan', 11, 6, 'トラヤヌスのキオスク', '島の東岸に立つ、未完成の柱の建物。南の仕切り壁にトラヤヌス帝の二つの奉献場面が刻まれ、行列の休み所だったとみられる。建物そのものはアウグストゥス時代にさかのぼる可能性がある。', SRC.philUEEpdf, '1〜2世紀', 'temple');
    rec(z, 'augustus', 9, 3, 'アウグストゥスの神殿', '島の北にはアウグストゥス帝の神殿があった。エジプト長官ルブリウス・バルバルスが建てたもので、東方で最も早いローマ様式の建物の一つとされる。', SRC.philUEEpdf, '前1世紀末', 'temple');
    rec(z, 'hadrian', 4, 7, 'ハドリアヌスの門', 'フィラエで最も新しい、浮彫で飾られた祭祀の建物（装飾は未完）。イシスの聖舟は、ここからビガ島のアバトンにあるオシリスの墓へ渡る行列の出発点だった。', SRC.philUEEpdf, '2世紀', 'temple');
    rec(z, 'agilkia', 10, 8, '沈んだ島と移された神殿', '〔後の歴史〕フィラエ島は今、旧アスワン・ダムとアスワン・ハイ・ダムの間の湖に沈んでいる。神殿群は約4万個の部材に分けられ、約500 m離れたアギルキア島へ1977年から1979年にかけて移された。', SRC.philWiki, '20世紀');
    talker(z, 'pilgrim', '南から来た巡礼の男 ワイエキエ', 'sasanian_scholar', [10, 6], '女神の祭りに間に合った。南の国から、川をさかのぼって来たんだ。', [
      ['どこから来たの？', '急湍のさらに南、川沿いの国からだ。この島には、わたしたちの言葉で祈りを書き残す者もいる。'],
      ['なぜこの島に？', 'イシスさまは、わたしたちの国でも敬われている。王の使いも、ここへ祈りに来るんだ。'],
      bye('桟橋の舟は軽いから、荷を積みすぎないように。')],
      {sex: 'm', skin: '#4f3324', hair: '#120c08', hairStyle: 'short', beard: 'none', tunic: '#efe4c9', len: 'ankle', belt: '#8a5a2e', head: 'none', mantle: {style: 'diag', color: '#a5462f'}, props: ['staff']});

    // the land road beside the cataract, from Syene to the landing opposite the island
    makeRoad({id: 'road_cataract', title: '第一急湍の脇の道 — シュエネーからフィラエへ', sub: '急湍の岩場を避けて、島の向かいの舟着き場へ', kind: 'nile_w', at: {up: 8, down: 7, cx: 8, cy: 5}, seed: 17, theme: 'egypt', city: 'elephantine',
      hint: '北の出口はエレファンティネへ、南の出口はフィラエ島への渡し場へ。西には急湍の岩と早瀬が続きます。',
      ends: {up: {zone: 'elephantine', door: 'temple_philae_isis', title: '南へ・第一急湍の脇の道'}, down: {zone: 'philae', dir: 'up'}},
      records: [['wagon', 6, 3, '平らな道を車で', 'ストラボン『地理書』17.1.50によれば、彼はシュエネーからフィラエまで、とても平らな野を車で進んだ。距離はおよそ100スタディオンと書かれているが、校訂者は50の誤りかとする。', SRC.philStrabo, '前1世紀末の記述'],
        ['pacton', 10, 7, '編み籠の舟', 'ストラボン『地理書』17.1.50によれば、島へは「パクトン」という、細枝で編んだ籠のような小舟で渡った。渡しは容易で、積みすぎなければ恐れることはない、と彼は書く。', SRC.philStrabo, '前1世紀末の記述']],
      people: [['ferry', '渡し舟の舟頭 ペテシス', 'pattig', 10, 4, '島へ渡るなら、わしの舟だ。編んだ舟だが、荷を積みすぎなければ沈みはしないさ。', [['急湍のこと', 'ここから北は岩だらけの早瀬だ。大きな船は通れないから、荷は陸を運ぶ。'], ['島のこと', '女神イシスの島だ。南の国の人たちも、祭りには大勢やって来る。'], bye('帰りもわしを呼んでくれ。')]]]});

    // the older reading-room of the long forecourt now opens from the south of the island
    const old = INTERIOR_ZONES.temple_philae_isis;
    if (old) {
      Object.assign(old, {parentZone: 'philae', title: 'フィラエ — 列柱の並ぶ長い前庭', shortTitle: 'フィラエ — 長い前庭', sub: '第一塔門の前に続く西と東の柱廊',
        hint: '◇の付いた四つの場所を調べ、人々に話しかけてみよう。南の出口から島の道へ戻れます。'});
      if (typeof old.historyNote === 'string') old.historyNote = old.historyNote.replace('ここへの入口は南への川旅を縮約した接続です。', 'ここへは島の南の道から入ります。');
      door(z, 7, 9, 'temple_philae_isis', '列柱の並ぶ長い前庭', '長い前庭へ入る', {x: 8, y: 9});
    }

    // the temple of Isis: first pylon, forecourt with the birth-house, second pylon, pronaos and sanctuary
    templeDungeon({id: 'philae_isis', parent: 'philae', city: 'elephantine', title: 'フィラエのイシス神殿', sub: '二つの塔門と生誕殿、メロエの使節の祈り',
      scope: '神殿の平面は『エジプト誌』（古代篇I 図版3）、高さは同書の図版6・20と断面図に拠ります。第一塔門の外面の浮彫は、両翼を Lepsius『デンクメーラー』IV 52a・51b、中央の門を『エジプト誌』図版6から、図の位置に写しました。公刊された図のない壁は無地です。図版では第一塔門の幅は約39 mで、現代の案内の約45.5 mとは合いません。第二塔門の門の高さは推定です。神殿の中の部屋の並びと柱の位置は、同じ平面図をマス目に合わせて縮めたものです。メロエの使節パサンは実在の人物ですが、アッダーとの対面と台詞は創作です。神官・巡礼の人物と会話は創作です。',
      anchor: {key: 'isis', x: 7, y: 6, free: true, title: 'イシス神殿', desc: '島の中央に立つイシスの大神殿は、前3〜前2世紀に建てられ、プトレマイオス2世の時代から装飾が施された。', src: SRC.philUEE, period: '前3〜前2世紀の建設'},
      hint: '第一塔門をくぐると、西に生誕殿のある前庭。その奥の第二塔門から神殿の中へ入れます。南の出口から島の道へ戻れます。',
      court: {fill: 'M', open: [0, 15], side: '~', set: [[2, 6, 'T'], [13, 6, 'T'], [3, 9, 'G'], [12, 9, 'G']]},
      model: {name: 'フィラエのイシス神殿', custom: 'philae', dims: {L: 77, W: 40, H: 18.1}, rearAxis:-.109, reliefs: {god: {female: true, dress: true, crown: 'throne', staff: true}}, stone: '#dccaa4', stone2: '#c6b089', capital: '#e2d2ad', zf: 3.5,
        pylon: {w: 45.5, h: 18, t: 9, gate: 6},
        court: {L: 28, W: 38, cols: 8, sides: [1], colH: 7, colR: .8, kind: 'open', wallH: 7, mammisi: {side: -1, W: 14, L: 22, H: 7.5, cols: 5}},
        pylon2: {w: 32, h: 12, t: 7, gate: 5},
        hall: {W: 22, D: 13, H: 10.5, nx: 4, nz: 2, colH: 9, colR: .9, kind: 'open', screen: true, screenH: 4},
        inner: [{W: 20, D: 12, H: 8}, {W: 16, D: 14, H: 7}]},
      records: [
        ['pylon', 3, 5, '第一塔門', '第一塔門の外面の両翼では、プトレマイオス12世ネオス・ディオニュソスが敵を打ち据える。中央の門はネクタネボ1世、西翼の門はプトレマイオス6世の時代のもの。現代の案内では幅約45.5 m・高さ約18 m。', SRC.philPM, 'プトレマイオス朝'],
        ['court', 12, 5, '前庭と生誕殿', '第一塔門の奥は前庭で、生誕殿（マンミシ）と柱廊が向かい合う。その先の第二塔門は幅約32 m・高さ約12 m。さらに奥に前室、いくつかの控えの間、イシスの聖像を納めた至聖所が続く。', SRC.philAEO, 'プトレマイオス朝'],
        ['meroites', 3, 8, 'メロエの使節団', '3世紀には、メロエ王国の使節団がたびたびこの島を訪れ、貴重な祭具を奉納した。彼らは第二東柱廊に、自分たちの祭祀のための部屋をもっていた。使節たちの銘文には、デモティック、メロエ文字、ギリシア語のものがある。', SRC.philUEEpdf, '3世紀'],
        ['ph416', 12, 8, 'フィラエ416 — 大使パサンの銘文', '253年、メロエ王テコリデアマニの「ローマへの大使」パサンがフィラエに来た。おそらくエジプト長官を通じて、メロエ王の贈り物をトレボニアヌス・ガッルス帝のもとへ届けるためだった。彼は二度の訪問を語る長いデモティックの銘文を残し、下ヌビアの最高官ペストのアブラトイェにも会ったと記す。', SRC.philLohwasser, '253年']],
      talk: [['priest', 'イシスの神官 ペテエセ', 'egyptian_priest', [5, 6], '女神の家へようこそ。南の国の使いも、北の旅人も、ここでは同じように祈る。', [
        ['この神殿は古いの？', '王たちが代々建て足してきた。塔門も前庭も、祭りの行列のためのものだ。'],
        ['生誕殿とは？', '女神が神の子を産んだことを祝う小さな神殿だ。前庭の西にある。'],
        ['ビガ島のこと', '向こうの島には、オシリスさまの聖域がある。祭りの日には、女神の舟が渡っていく。']], priestLook()]],
      inner: {id: 'philae_isis_cella', title: 'フィラエ — イシス神殿の列柱室', sub: '十本の柱の立つ前室', columnH: 3.6, badge: 'イシス神殿の内部',
        doorTitle: '第二塔門の門', doorLabel: '神殿の中へ入る', hint: '奥の中央の扉から、奥の部屋と至聖所へ進めます。南の出口から前庭へ戻れます。',
        // the hall behind the second pylon (Description pl. 3): two columns at the front, then two rows of four
        rows: rowsOk(['################', '#######..#######', '#..............#', '#..............#', '#..............#', '#...O.O...O.O..#',
          '#..............#', '#...O.O...O.O..#', '#..............#', '#...O.......O..#', '#######vv#######']),
        lores: [['pronaos', 2, 2, 'columnbase', '列柱の前室', '第二塔門の奥には列柱の前室があり、その先に控えの間と至聖所が続く。〔後の歴史〕前室はのちに聖ステファノスの教会に改められた。', SRC.philUEEpdf, 'プトレマイオス朝／後の改変'],
          ['abaton', 13, 2, 'stoneblock', 'ビガ島のアバトンへ', 'イシスの聖舟は、ハドリアヌスの門からビガ島のアバトンへ渡った。フィラエはアバトンとともに、上エジプトとヌビアで最も重要なイシスとオシリスの祭祀の中心だった。', SRC.philUEE, 'ローマ時代'],
          ['last', 2, 8, 'relief', '最後のヒエログリフと最後のデモティック', '〔後の歴史〕マンドゥリス神の像に添えられた394年8月24日の銘文が、年代のわかるエジプト最後のヒエログリフ銘文である。デモティックの落書きは5世紀まで続き、452年のものが知られる。', SRC.philEsmet, '394年／452年']],
        props: [[2, 9, 'lamp', '灯明'], [13, 9, 'jars', '奉納の壺']]},
      // the rooms behind the hall (Description pl. 3): vestibule with side rooms, the transverse room,
      // and at the back the sanctuary between two chapels
      inner2: {id: 'philae_isis_sanctuary', title: 'フィラエ — イシス神殿の奥の部屋と至聖所', sub: '控えの間を抜けて、女神の至聖所へ', badge: 'イシス神殿の内部', boss: true,
        doorTitle: '列柱室の奥の扉', doorLabel: '奥の部屋へ入る', hint: '奥の中央がイシスの至聖所。南の出口から列柱室へ戻れます。', doorAt: [[7, 8], 1],
        rows: rowsOk(['################', '#....#.....#...#', '#....#..N..#...#', '#....#.....#...#', '#.#####..###.###', '#..............#',
          '#..............#', '#######..#######', '#...#......#...#', '#..............#', '#######vv#######']),
        lores: [['closure', 13, 5, 'scrolls', '神殿が閉ざされた時', '〔後の歴史〕プロコピオスは、ユスティニアヌス帝の命で将軍ナルセスが神殿を閉ざし、祭司を捕らえ、神像をコンスタンティノープルへ送ったと伝える（6世紀）。Kockelmann はこれを誇張された宣伝とみなし、祭司の活動の最後の証拠を456/457年とする。', SRC.philUEEpdf, '5〜6世紀']]},
      boss: {id: 'site_philae_pasan', fictional: false, name: 'メロエの大使 パサン', role: 'メロエ王テコリデアマニの「ローマへの大使」（実在の人物）', sprite: 'sasanian_scholar', portrait: 'scholar', rank: 'III', level: 27,
        label: '使節の試問', accolade: 'イシスの島の大使', type: 'メロエの外交', playerType: '伝承', theme: '王・皇帝・文字',
        period: '253年の場面（実在の人物。アッダーとの対面と台詞は創作）',
        intro: 'わたしはメロエの王の使い。この島の女神に、王の名で祈りを捧げに来た。',
        stance: '自らがデモティックで書き残した銘文（フィラエ416）と、メロエの使節団の記録にもとづいて語る。',
        evidence: 'A. Lohwasser（2008）、Thesaurus Linguae Aegyptiae「Philae 416」、H. Kockelmann（UCLA Encyclopedia of Egyptology, 2012）。', sources: [SRC.philLohwasser, SRC.philTLA, SRC.philUEEpdf],
        look: {sex: 'm', skin: '#4a3022', hair: '#120c08', hairStyle: 'short', beard: 'none', tunic: '#f0e6cf', len: 'ankle', belt: '#b8893f', head: 'headband', headCol: '#d9b24c', mantle: {style: 'diag', color: '#7a2f24'}, props: ['scroll']},
        questions: qs([
          ['パサンが仕えたメロエの王は？', ['テコリデアマニ', 'アルカマニ', 'タハルカ'], 0, '3世紀のメロエの王です。', 'パサンは、メロエ王テコリデアマニの「ローマへの大使」として253年にフィラエを訪れた。', 'Lohwasser 2008', 'まず、わたしの王の名を。', 0],
          ['パサンが贈り物を届けようとしたローマ皇帝は？', ['トレボニアヌス・ガッルス', 'トラヤヌス', 'ディオクレティアヌス'], 0, '253年の皇帝です。', 'パサンは、おそらくエジプト長官を通じて、メロエ王の贈り物をトレボニアヌス・ガッルス帝のもとへ届けるために来た。', 'Lohwasser 2008', '次に、贈り物の宛先を。', 0],
          ['パサンが自分の訪問を書き残した文字は？', ['デモティック', 'ヒエログリフだけ', 'ラテン文字'], 0, 'エジプトの神殿で、祭司たちが日々用いた文字です。', 'フィラエ416はデモティックで書かれた長い銘文で、二度の訪問と祈りを記す（Griffith の番号 Ph. 416、3世紀第3四半期）。', 'TLA, Philae 416', '最後に、わたしが記した文字を。', 1]]),
        scene: {opening: '至聖所の前で、南から来た一行の長が祈りを終えたところだった。\n\n「わたしはパサン。メロエの王テコリデアマニさまの、ローマへの大使だ。女神イシスに、王の名で祈りを捧げに来た。」',
          choices: [{id: 'why', label: 'なぜイシスに祈るの？', reply: 'この島の女神は、わたしたちの国でも敬われている。王の使いは、ここで祈り、捧げ物をするのがならいだ。', trust: 2},
            {id: 'rome', label: 'ローマへ行くの？', reply: '王の贈り物を、皇帝のもとへ届けねばならない。エジプトの長官を通して、と聞いている。', trust: 1},
            {id: 'pass', label: '話を聞かせて。', reply: '王と、皇帝と、文字のこと。三つ問おう。', trust: 1}],
          closing: '三つ問おう。'}}, bossAt: [9, 3]});
    return z;
  }

  function buildRoadsAndTemples() {
    // Use existing blocked masonry tiles so the streets and older records remain accessible.
    regionRecord(Z('panopolis'),'panopolis_meritamun',8,3,'アクミームのメルイトアメン像',
      '神殿の門の傍らで、ラメセス2世の王女・王妃メルイトアメンの巨像が発見された。細粒の石灰岩を彫った立像で、唇や帯には赤い顔料が残る。町の模型はこの像を縮尺している。門の失われた上部と古代の街路からの見え方は推定。',
      {title:'Nagy・Moneim・El-Goharyによるアクミームの王妃像の石材・彩色の調査',url:'https://doi.org/10.36868/IJCS.2025.02.07'},'第19王朝','nileSiteRecord');
    regionRecord(Z('elephantine'),'elephantine_satet_precinct',8,2,'島の北のサテト神域',
      'サテト女神の神域では、同じ場所で何度も神殿が建て替えられた。プトレマイオス朝の建物の基壇からは、前の時代の柱廊の石材も出土している。ここではクヌム神域の北側に、地形と神殿の位置関係を縮めて示した。柱廊の高さと上部の彩色は推定。',
      {title:'ドイツ考古学研究所：エレファンティネのアマシス王の柱廊の調査',url:'https://publications.dainst.org/journals/mdaik/article/view/4413'},'末期王朝時代〜プトレマイオス朝','nileSiteRecord');

    buildBerenike();
    buildRoads();
    // Antinoopolis opens off the west-bank road near Koma
    const rk = Z('road_koma'); rk._taken = rk._taken || new Set();
    const ap = besidePath(rk, 9, 7, rk._taken);
    const antRec = rec(rk, 'antinoopolis', ap.x, ap.y, 'アンティノオポリスへ', 'ナイルの東岸、ヘルモポリスの対岸に、ハドリアヌスが130年に建てたアンティノオポリスがある。街道図ではコマ村の周辺に縮約している。', SRC.antBrit, '130年の創建', 'temple');
    buildAntinoopolis();
    const antDoor = doorNear('road_koma', antRec, 'antinoopolis', 'アンティノオポリス', 'アンティノオポリスへ進む', arrivalNear(Z('antinoopolis'), 'down'));
    Z('antinoopolis').exits.down = {target: 'road_koma', x: antDoor.x, y: antDoor.y};
    buildNileTemples();
    buildPhilae();
  }

  function installHooks() {
    // Floors keep their own ramp exits; the way out to the ramp deck is only on the entrance storey.
    const previousTransition = prepareInteriorTransition;
    prepareInteriorTransition = function (target) {
      const keep = target && target.siteFloor ? {...target.exits} : null;
      const out = previousTransition.apply(this, arguments);
      if (keep) {
        const down = target.exits.down;
        target.exits = keep;
        if (target.siteNoDown) delete target.exits.down;
        else if (target.siteEntrance) target.exits.down = down;
        else if (keep.down) target.exits.down = keep.down; else delete target.exits.down;
      }
      return out;
    };
    // A storey above opens once its warden has been answered.
    const previousEnter = enterZone;
    enterZone = function (zoneId, x, y, speak) {
      const target = resolveGameZone(zoneId);
      if (target?.siteRequires && state.zoneId === target.siteGateFrom && !state.defeatedTrainers.includes(target.siteRequires)) {
        const boss = HISTORICAL_BOSSES.find(b => b.trainerId === target.siteRequires), label = boss?.encounterLabel || '試問';
        const name = resolveGameZone(target.siteGateFrom)?.npcs.find(n => n.id === target.siteRequires)?.name || boss?.name || '番人';
        const where = boss && boss.zoneId !== target.siteGateFrom ? '（' + (resolveGameZone(boss.zoneId)?.title || '') + 'にいます）' : '';
        setFieldDialogue(name, name + where + 'の試問に答えるまで、この先へは進めません。話しかけて「' + label + 'に挑む」を選びましょう。', 'Orus', true);
        if (typeof showToast === 'function') showToast('この先へは、番人の試問に答えてから進めます');
        return;
      }
      return previousEnter.apply(this, arguments);
    };
    // Interior trainers are kept across saves (the base validator only knows overworld trainers).
    const previousSave = normaliseSave;
    normaliseSave = function (raw) {
      const st = previousSave.apply(this, arguments);
      try {
        const ids = report.challengers.filter(id => Array.isArray(raw?.defeatedTrainers) && raw.defeatedTrainers.includes(id));
        for (const id of ids) if (!st.defeatedTrainers.includes(id)) st.defeatedTrainers.push(id);
        const species = HISTORICAL_BOSSES.filter(b => b.fictional).map(b => b.speciesId).filter(id => Array.isArray(raw?.dexCaught) && raw.dexCaught.includes(id));
        for (const id of species) if (!st.dexCaught.includes(id)) st.dexCaught.push(id);
      } catch (e) { /* keep the validated save */ }
      return st;
    };
    // Doors may name their own arrival tile inside the building.
    const previousDoor = enterDistrictDoor;
    enterDistrictDoor = function (zone, x, y) {
      const d = districtEntrance(zone, x, y), target = d && resolveGameZone(d.target);
      if (!d || !d.spawn || !target) return previousDoor.apply(this, arguments);
      if (target.siteRequires && zone.id === target.siteGateFrom && !state.defeatedTrainers.includes(target.siteRequires)) return enterZone(target.id, d.spawn.x, d.spawn.y, true);
      if (target.indoor) state.interiorReturn = interiorReturnPoint(target, {cityId: zone.id, x: state.px, y: state.py, dir: state.pDir});
      enterZone(target.id, d.spawn.x, d.spawn.y, true); return true;
    };
    // Hall furniture drawn by the 3D site architecture (columns, book-cases, shrines, altars, pillars, stairs) is solid.
    const previousBlocked = isBlockedTile;
    isBlockedTile = function (zone, x, y) {
      if (previousBlocked.apply(this, arguments)) return true;
      if(zone?.id==='temple_philae_isis'&&zone.grid[y]?.[x]==='O')return true;
      return Boolean(zone && zone.arch3d === 'hall' && ('OSNAPZ'.includes(zone.grid[y][x]) || zone.nileScreens && zone.grid[y][x]==='|'));
    };
    const previousData = discoveryLandmarkData;
    discoveryLandmarkData = function (record, zone) {
      const data = previousData.apply(this, arguments);
      if (record.monumentRecord) { data.kind = '記念建造物の記録'; data.nextStep = zone.hint; if (record.artworkKey) data.artworkKey = record.artworkKey; }
      return data;
    };
  }

  function init() {
    if (ready) return;
    if (!['alexandria', 'babylon', 'memphis', 'ctesiphon', 'palmyra', 'elephantine', 'v15_syrian_crossroads', 'v15_gaza_port', 'lycopolis', 'narmouthis', 'kellis'].every(id => OVERWORLD_ZONES[id])) throw Error('Monument sites require the initialized world.');
    buildPharos(); buildGiza(); buildSaqqara(); buildDuraSynagogue(); buildCtesiphon(); buildPalmyra(); buildElephantine(); buildMouseion(); buildLevant(); buildOrigenLibrary(); buildDaphne(); buildSiwa(); buildScetis(); buildKomaRoad(); buildRoadsAndTemples(); installHooks();
    ready = true;
  }
  return {init, report, SRC, SCOPE, challenger, qs, kit: {roadRows, rowsOk, besidePath, arrivalNear}};
})();
function initMonumentSitesWorld() { MONUMENT_SITES.init(); }

