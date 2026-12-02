
/* Further debate opponents from the religious world of the 3rd century:
 * - the "washers" (Elchasaite baptists) by the Tigris road north of Ctesiphon,
 * - a travelling Valentinian teacher on the Upper Egyptian Nile road,
 * - an old man claiming the Essene way, on the west shore of the Dead Sea (a new map east of Aelia).
 * People, names and words are invented; questions and records follow the cited ancient and modern sources.
 * Runs after the learning dialogues (uses its spot finder) and before the field rules.
 */
const SECT_OPPONENTS = (() => {
  const SRC = {
    hipp9: {title: 'ヒッポリュトス『全異端反駁』第9巻（J. H. MacMahon 英訳, ANF 5：エルカサイは8–12章、エッセネ派は13–23章）', url: 'https://www.newadvent.org/fathers/050109.htm'},
    alchasai: {title: 'Encyclopaedia Iranica, “Alchasai”（ケルン・マニ写本とフィフリストのムグタシラ）', url: 'https://iranicaonline.org/articles/alchasai-a-sectarian-in-the-early-christian-church-1st-2nd-centuries-a'},
    elcesaites: {title: 'Wikipedia, Elcesaites（下メソポタミア、サーサーン朝のアソーリスターン州）', url: 'https://en.wikipedia.org/wiki/Elcesaites'},
    gardnerLieu: {title: 'I. Gardner & S. N. C. Lieu, Manichaean Texts from the Roman Empire（2004）序論：マニは父に連れられて洗礼者の共同体に入り、24歳を過ぎてから離れた', url: 'https://bilder.buecher.de/zusatz/22/22321/22321588_lese_1.pdf'},
    iren11: {title: 'エイレナイオス『異端反駁』1.1（A. Roberts & W. Rambaut 英訳, ANF 1）', url: 'https://www.newadvent.org/fathers/0103101.htm'},
    iren16: {title: 'エイレナイオス『異端反駁』1.6（A. Roberts & W. Rambaut 英訳, ANF 1）', url: 'https://www.newadvent.org/fathers/0103106.htm'},
    nagHammadi: {title: 'James M. Robinson, “Nag Hammadi Library”, Claremont Coptic Encyclopedia', url: 'https://ccdl.claremont.edu/digital/collection/cce/id/1418'},
    pliny: {title: 'プリニウス『博物誌』5.73（J. Bostock & H. T. Riley 英訳, 1855）', url: 'https://virtualqumran.huji.ac.il/moreInfo/Pliny.htm'},
    plinyR: {title: 'プリニウス『博物誌』5.73（H. Rackham 英訳, COJS）', url: 'https://cojs.org/Pliny-_Natural_History_V-_xv-_The_Solitary_Essenes/'},
    solinus: {title: 'P. A. Harland, Pliny the Elder and Julius Solinus on the Essenes beside the Dead Sea（ソリヌス『奇事集』35.9–11）', url: 'https://philipharland.com/Blog/?p=7182'}
  };
  const report = {opponents: [], people: [], records: [], zones: []};
  let ready = false;
  const Z = id => OVERWORLD_ZONES[id] || INTERIOR_ZONES[id];
  const spot = (z, pref) => LEARNING_DIALOGUES.findSpot(z, pref);
  const B = {hipp: 'ヒッポリュトス『全異端反駁』第9巻', mac: 'J. H. MacMahon の英訳（ANF 5, New Advent）からの日本語訳', iren: 'エイレナイオス『異端反駁』', rr: 'A. Roberts と W. Rambaut の英訳（ANF 1, New Advent）からの日本語訳',
    pliny: 'プリニウス『博物誌』', bostock: 'J. Bostock と H. T. Riley の英訳（1855年）からの日本語訳'};
  const QUOTES = {
    'op-sect_elchasai_elder-q1': {text: 'シリアの町アパメイアに住む、アルキビアデスという者が……一冊の書をたずさえてローマへやって来た。', work: B.hipp, place: 'ANF訳 8章', basis: B.mac},
    'op-sect_elchasai_elder-q2': {text: '天と、水と、聖なる霊たちと、祈りの天使たちと、油と、塩と、地とを、わたしは証人に呼ぶ。', work: B.hipp, place: 'ANF訳 10章（エルカサイの書の誓いの言葉）', basis: B.mac},
    'op-sect_valentinian-q1': {text: '彼らはそれを、プロアルケー、プロパトール、そしてビュトス（深淵）と呼ぶ。', work: B.iren, place: '1.1.1', basis: B.rr},
    'op-sect_valentinian-q2': {text: 'これが、この人々の誤った体系における三十のアイオーンである。', work: B.iren, place: '1.1.3', basis: B.rr},
    'op-sect_valentinian-q3': {text: '（霊的な人々は）行いによってではなく、本性において霊的であるがゆえに、完全に、疑いなく救われる、と彼らは言う。', work: B.iren, place: '1.6.2', basis: B.rr},
    'op-sect_essene_elder-q1': {text: 'アスファルティテス（死海）の西に、その有害な気からは十分に離れて、エッセネ派が住む。世から離れて暮らす人々である。', work: B.pliny, place: '5.73', basis: B.bostock},
    'op-sect_essene_elder-q2': {text: '彼らのうちには女がひとりもおらず、……金銭も持たず、なつめやしだけが彼らの友である。', work: B.pliny, place: '5.73', basis: B.bostock},
    'op-sect_essene_elder-q3': {text: '（エッセネ派は）冷たい水で沐浴する。', work: B.hipp, place: 'ANF訳 16章', basis: B.mac}
  };

  // ------------------------------------------------------------ 1. the washers by the Tigris
  function buildBaptists() {
    const z = Z('road_tigris'); if (!z) return;
    const ch = MONUMENT_SITES.challenger, qs = MONUMENT_SITES.qs;
    const at = spot(z, [5, 6]);
    ch({id: 'sect_elchasai_elder', name: '川辺の洗礼者の長老 アブダ', role: '「沐浴する者たち」（エルカサイ派の洗礼者）の長老（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'I', level: 12,
      label: '洗礼の試問', accolade: '川辺の七つの証人', type: '洗礼派', playerType: '伝承', theme: '書・誓い・沐浴',
      period: '3世紀中葉の場面（創作の人物）',
      intro: '水は罪を洗う。マニの父パッティキオスも、かつてはわれらの共同体で身を洗ったのだ。',
      stance: 'ヒッポリュトスが伝える「エルカサイの書」と、ケルン・マニ写本・フィフリストが描くマニの少年時代の洗礼者の共同体にもとづいて答える。',
      evidence: 'ヒッポリュトス『全異端反駁』第9巻、Encyclopaedia Iranica「Alchasai」、Gardner & Lieu（2004）。マニが少年期を過ごした洗礼者の共同体は下メソポタミアにあり、ここ（クテシフォンの北の街道）に人物を置いたのはゲーム上の配置です。',
      sources: [SRC.hipp9, SRC.alchasai],
      look: {sex: 'm', skin: '#9a7152', hair: '#d8d2c4', hairStyle: 'short', beard: 'long', tunic: '#e9e4d6', len: 'ankle', belt: '#8c7a5a', head: 'none', mantle: {style: 'shawl', color: '#d9d2bf'}},
      questions: qs([
        ['エルカサイの書を、シリアからローマへ携えてきたと伝えられるのは？', ['アパメイアのアルキビアデス', 'エデッサのバルダイサン', 'アレクサンドリアのクレメンス'], 0, 'シリアの町アパメイアの人です。', 'ヒッポリュトスは、シリアのアパメイアに住むアルキビアデスが、エルカサイの書をたずさえてローマに来たと記す。書は、パルティアの町セライでエルカサイが受け取ったとされた。', 'ヒッポリュトス『全異端反駁』第9巻', 'まず、この書の来歴を。', 0],
        ['エルカサイの書の洗礼の誓いで、証人として呼ばれないものは？', ['天と水', '油と塩', '太陽と月'], 2, '呼ばれるのは天・水・聖なる霊たち・祈りの天使たち・油・塩・地の七つです。', 'ヒッポリュトスによれば、二度目の洗礼を受ける者は「天と、水と、聖なる霊たちと、祈りの天使たちと、油と、塩と、地」を証人に呼んだ。書はトラヤヌス帝の治世第3年に新しい罪の赦しが告げられたと説いた。', 'ヒッポリュトス『全異端反駁』第9巻', '次に、川辺の誓いを。', 0],
        ['マニが若い日に洗礼者の共同体で激しく退けた慣わしは？', ['繰り返し身を洗う洗礼', '福音書を読むこと', '断食'], 0, 'われらの名のもとになった行いです。', 'イラン百科事典は、ケルン・マニ写本が伝える洗礼者の慣わしとして、繰り返しの洗礼（マニが激しく攻撃した）、食べ物の「洗礼」、パンの儀礼的な調理などを挙げる。フィフリストは彼らを「身を洗う者たち（ムグタシラ）」と呼ぶ。', 'Encyclopaedia Iranica, “Alchasai”', '最後に、マニとわれらの別れを。', 1]]),
      scene: {opening: '川の浅瀬で、白い衣の人々が身を沈めては起き上がっていた。岸に立つ白髪の長老が、こちらを見て声をかけた。\n\n「われらは毎日、水で身と食べ物を清める。マニはそれを退けて出ていった。その弟子が、何の用だ。」',
        choices: [{id: 'wash', label: 'なぜ毎日、身を洗うの？', reply: '水は天からの証人だからだ。罪も穢れも、水が運び去る。……わたしたちはそう信じている。', trust: 2},
          {id: 'mani', label: 'マニを知っているの？', reply: '幼い彼を、父のパッティキオスが共同体に連れてきた。彼は二十四の歳を過ぎて、われらの洗礼は肉を清めるだけだと言って去った。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: '書の来歴と、誓いと、マニのこと。三つ問おう。', trust: 1}],
        closing: '三つ問おう。'}}, z, [at.x, at.y]);
    report.opponents.push('npc_sect_elchasai_elder');
    // people washing in the river, and a record on the bank
    const bank = [];
    for (let y = 2; y < GRID_H - 2; y++) if (z.grid[y][3] === 'U' && !z.npcs.some(n => n.x === 3 && n.y === y)) bank.push(y);
    const p1 = regionPerson(z, 'npc_sect_baptist_washer', '川で身を洗う信徒 ナフシャ', 'oasis_healer', [3, bank[0] || 3], '冷たいけれど、これで一日の穢れが落ちる。野菜も、こうして川で洗ってから食べるのよ。', [
      ['毎日洗うの？', 'ええ、毎日。長老は、水が罪も運び去ると教えてくれる。'],
      ['マニの教えは知っている？', '光は洗っても取り出せない、と言って出ていった若者のことでしょう？　長老はいまも、その話になると黙ってしまうわ。'],
      ['寒くない？', '春の水は冷たいわ。でも、ティグリスの水はいつも速くて澄んでいるの。']]);
    const p2 = regionPerson(z, 'npc_sect_baptist_helper', '洗礼を手伝う男 マルクー', 'sasanian_scholar', [4, (bank[2] || 6)], '川へ入る人の手を取って、深みへ行かないように見ている。', [
      ['これは何の儀式？', '罪の赦しのための洗礼だ。病の者は、四十日のあいだ冷たい水に身を沈めることもある。'],
      ['あなたたちの名前は？', '人は、われらを「身を洗う者たち」と呼ぶ。']]);
    for (const p of [p1, p2]) { p.quarterResident = true; report.people.push(p.id); }
    const rp = spot(z, [5, 8]);
    regionRecord(z, 'road_tigris_record_washers', rp.x, rp.y, '「身を洗う者たち」', 'マニの両親は預言者アルカサイオス（エルカサイ）の信奉者とされ、マニは父に連れられて洗礼者の共同体で育ち、24歳を過ぎてそこを離れた（ケルン・マニ写本）。フィフリストは彼らを「身を洗う者たち（ムグタシラ）」と呼ぶ。繰り返しの沐浴や食べ物の「洗礼」を、マニは激しく退けた。共同体があったのは下メソポタミア（サーサーン朝のアソーリスターン州）で、この街道に人々を置いたのはゲーム上の配置。',
      SRC.alchasai, '3世紀前半（マニの少年時代）', 'archive', {sources: [SRC.alchasai, SRC.gardnerLieu, SRC.elcesaites]});
    report.records.push('road_tigris_record_washers');
    z.hint = (z.hint || '') + ' 西の川辺では、「身を洗う者たち」（エルカサイ派の洗礼者）が沐浴しています。';
  }

  // ------------------------------------------------------------ 2. a Valentinian on the Upper Egyptian road
  function buildValentinian() {
    const z = Z('road_nile_thebes'); if (!z) return;
    const ch = MONUMENT_SITES.challenger, qs = MONUMENT_SITES.qs;
    const at = spot(z, [10, 3]);
    ch({id: 'sect_valentinian', name: 'ウァレンティノス派の巡回教師 ニコストラトス', role: '上エジプトの町々を巡るウァレンティノス派の教師（創作の人物）', sprite: 'greek_philosopher', portrait: 'philosopher', rank: 'II', level: 15,
      label: '充満の試問', accolade: '三十のアイオーン', type: 'グノーシス', playerType: '釈義', theme: 'アイオーン・充満・三種の人',
      period: '3世紀中葉の場面（創作の人物）',
      intro: '見えるものの奥に、充満（プレーローマ）がある。きみの師マニの光の話と、どこが違うか試してみよう。',
      stance: 'エイレナイオス『異端反駁』第1巻が伝えるウァレンティノス派（プトレマイオス系）の教えにもとづいて答える。',
      evidence: 'エイレナイオス『異端反駁』1.1・1.6。のちにナグ・ハマディ近くで見つかった4世紀の写本には、『真理の福音』『三部の教え』などウァレンティノス派の著作が含まれる。この街道に教師を置いたのはゲーム上の配置です。',
      sources: [SRC.iren11, SRC.iren16],
      look: {sex: 'm', skin: '#b58a64', hair: '#3a2c20', hairStyle: 'short', beard: 'short', tunic: '#d6d0c0', len: 'ankle', belt: '#6a5a40', head: 'none', mantle: {style: 'diag', color: '#7d8aa0'}, props: ['scroll']},
      questions: qs([
        ['ウァレンティノス派が、すべてのはじめにある完全なアイオーンを呼ぶ名は？', ['プロパトール（原父）、ビュトス（深淵）', 'デーミウルゴス（造物主）', 'ロゴス（言葉）'], 0, '「深淵」という名もあります。', 'エイレナイオスによれば、彼らは見えず名づけえない高みに、完全で先在するアイオーンを置き、それをプロアルケー、プロパトール、ビュトスと呼んだ。', 'エイレナイオス『異端反駁』1.1.1', 'まず、はじめのものを。', 0],
        ['ウァレンティノス派の充満（プレーローマ）を満たすアイオーンの数は？', ['三十', '七', '十二'], 0, '八・十・十二を合わせた数です。', 'エイレナイオスは、最初の八つ（オグドアス）、十（デカス）、十二（ドーデカス）を合わせた三十のアイオーンの体系を伝える。', 'エイレナイオス『異端反駁』1.1.3', '次に、充満の数を。', 0],
        ['彼らの説で、行いによらず本性によって救われるとされたのは？', ['霊的な人（プネウマティコイ）', '心魂的な人（プシュキコイ）', '物質的な人（ヒュリコイ）'], 0, '「完全な知識」に達した者です。', 'エイレナイオスによれば、彼らは物質的なものは必ず滅び、心魂的な人は行いと信仰によって救われ、霊的な人は行いによらず本性によって救われると説いた。', 'エイレナイオス『異端反駁』1.6.1–2', '最後に、人の三つの種類を。', 1]]),
      scene: {opening: '道ばたの木陰で、巻物を広げた男が旅人たちに語っていた。\n\n「造物主はこの世界を造った。だが、真の父はその奥、深淵にいる。……おや、東から来た光の使徒の弟子か。」',
        choices: [{id: 'demiurge', label: '世界を造ったのは誰？', reply: '造物主（デーミウルゴス）だ。だが彼は、自分の上にある充満を知らない。', trust: 2},
          {id: 'mani', label: 'マニの教えをどう思う？', reply: '光と闇の二つの根をはじめから置くのは、われらとは違う。われらの物語では、すべては一つの父から出る。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: 'はじめのもの、充満の数、人の三つの種類。三つ問おう。', trust: 1}],
        closing: '三つ問おう。'}}, z, [at.x, at.y]);
    report.opponents.push('npc_sect_valentinian');
    const rp = spot(z, [12, 7]);
    regionRecord(z, 'road_nile_thebes_record_nag_hammadi', rp.x, rp.y, 'ナグ・ハマディの写本', '1945年、上エジプトのナグ・ハマディ近郊で4世紀のコプト語パピルス写本群が見つかった。発見の経緯には異なる証言がある。収められた作品には『真理の福音』『三部の教え』『フィリポによる福音書』などがある。現存写本の制作年代はアッダーの時代よりも後である。',
      SRC.nagHammadi, '4世紀の写本（1945年発見）', 'archive');
    report.records.push('road_nile_thebes_record_nag_hammadi');
  }

  // ------------------------------------------------------------ 3. the Dead Sea west shore, east of Aelia
  function buildDeadSea() {
    const aelia = Z('levant_aelia'); if (!aelia) return;
    const g = Array.from({length: GRID_H}, (_, y) => Array.from({length: GRID_W}, (_, x) => (x === 0 || y === 0 || y === GRID_H - 1) ? 'R' : '.'));
    for (let y = 0; y < GRID_H; y++) { for (let x = 13; x < GRID_W; x++) g[y][x] = '~'; g[y][12] = (y === 0 || y === GRID_H - 1) ? 'R' : 'U'; }
    for (const [x, y] of [[3, 1], [4, 1], [5, 2], [2, 7], [3, 8], [7, 9], [8, 2], [9, 2]]) g[y][x] = 'R';
    for (const [x, y] of [[2, 2], [3, 3], [6, 7], [5, 9], [9, 4], [8, 7]]) g[y][x] = 'U';
    for (const [x, y] of [[10, 8], [11, 8], [10, 9], [11, 9], [11, 7]]) g[y][x] = 'T';
    for (let x = 1; x < 12; x++) g[5][x] = ':';
    g[5][0] = '<';
    const z = makeRegionZone('judaea_deadsea', 'ユダの荒野 — 死海の西岸', '塩の湖を見おろす崖と、南のエン・ゲディのなつめやし', g.map(r => r.join('')), 'desert');
    Object.assign(z, {parentCity: 'levant_aelia', cityNodeId: aelia.cityNodeId || 'levant_aelia', isDistrict: true, battleBg: aelia.battleBg || 'egypt', badgeType: '荒野・副探索',
      archaeologyCaption: 'ユダの荒野と死海西岸の位置関係を縮約した模式図', archaeologyRevision: 3,
      hint: 'アエリア（エルサレム）の東、ユダの荒野を下った死海の西岸。南の岸辺にエン・ゲディのなつめやし。西の道からアエリアへ戻れます。距離（20 km余り、標高差は1,000 m以上）は一画面に縮約しています。人物と会話は創作です。',
      localMap: {revision: 16, northUp: true, note: '死海（東）と、西のユダの荒野・南のエン・ゲディの位置関係を縮約した図。', limit: '地形・距離・人物の配置は模式表現です。', features: []}, districtDoors: [], specialDoors: []});
    OVERWORLD_ZONES[z.id] = z; report.zones.push(z.id);
    // the way from Aelia: a gate on its east edge
    const ph = (() => { const busy = new Set([...(aelia.npcs || []), ...(aelia.landmarks || []), ...(aelia.districtDoors || []), ...(aelia.specialDoors || [])].map(o => o.x + ',' + o.y));
      let best = null, bd = 1e9; for (let y = 2; y < GRID_H - 2; y++) for (let x = 2; x < GRID_W - 2; x++) { if (isBlockedTile(aelia, x, y) || busy.has(x + ',' + y) || '^v<>'.includes(aelia.grid[y][x])) continue; const d = Math.abs(x - 15) + Math.abs(y - 5); if (d < bd) { bd = d; best = {x, y}; } } return best; })();
    (aelia.districtDoors ||= []).push({x: ph.x, y: ph.y, target: z.id, title: '東・ユダの荒野と死海', label: 'ユダの荒野へ下る', spawn: {x: 1, y: 5}, edgeSide: 'right'});
    z.exits.left = {target: aelia.id, x: ph.x, y: ph.y};
    aelia.hint = (aelia.hint || '') + ' 東の門から、ユダの荒野を下って死海の西岸へ行けます（副探索）。';
    regionRecord(z, 'judaea_deadsea_pliny', 5, 3, '死海の西の人々', 'プリニウス『博物誌』5.73は、アスファルティテス（死海）の西、岸の害を避けた所にエッセネ派が住み、女も金銭も持たず、なつめやしだけを友とし、世に疲れて加わる者によって絶えず数を保っていると書く。1世紀後半の記述である。', SRC.pliny, '1世紀後半の記述', 'archive');
    regionRecord(z, 'judaea_deadsea_engedi', 9, 8, 'エン・ゲディ', 'プリニウスは、エッセネ派の下手（南）にかつてエン・ゲディの町があり、なつめやしの林の豊かさではエルサレムに次ぐ地だったが、いまはエルサレムと同じく灰の山だと記す。その先がマサダの岩の砦である。', SRC.plinyR, '1世紀後半の記述', 'archive');
    regionRecord(z, 'judaea_deadsea_later', 4, 8, '3世紀の書き手たち', '3世紀のソリヌスとヒッポリュトスは、エッセネ派をなお現在形で描く。ただし、どちらも1世紀の記述（プリニウスやヨセフス）に依っており、3世紀中葉にエッセネ派の共同体が実際に残っていたかは確かめられない。ここに置いた「エッセネ派を名のる老人」は、その不確かさを前提にした創作の人物である。', SRC.solinus, '3世紀の記述と、その典拠', 'archive');
    report.records.push('judaea_deadsea_pliny', 'judaea_deadsea_engedi', 'judaea_deadsea_later');
    const ch = MONUMENT_SITES.challenger, qs = MONUMENT_SITES.qs;
    const at = spot(z, [7, 3]);
    ch({id: 'sect_essene_elder', name: 'エッセネ派を名のる老人 シメオン', role: '死海の西岸に残ったと名のる、エッセネ派の流れの老人（創作の人物）', sprite: 'egyptian_priest', portrait: 'priest', rank: 'II', level: 16,
      label: '荒野の試問', accolade: 'なつめやしの友', type: '荒野の修行', playerType: '伝承', theme: '荒野・清め・共同の暮らし',
      period: '3世紀中葉の場面（創作の人物。3世紀にエッセネ派が存続していたかは確かめられない）',
      intro: '戦の後も、われらの仲間はこの荒野に残った。……少なくとも、わたしはそう教えられてきた。',
      stance: 'プリニウス『博物誌』5.73と、ヒッポリュトス『全異端反駁』第9巻の記述にもとづいて答える。',
      evidence: 'プリニウス『博物誌』5.73、ヒッポリュトス『全異端反駁』第9巻。3世紀の書き手は1世紀の記述に依拠しており、3世紀中葉の共同体の存続は確かめられない。人物は創作です。',
      sources: [SRC.pliny, SRC.hipp9],
      look: {sex: 'm', skin: '#a47a58', hair: '#e2ddd2', hairStyle: 'long', beard: 'long', tunic: '#f0ede4', len: 'ankle', belt: '#b9ae96', head: 'none', mantle: {style: 'shawl', color: '#e6e1d4'}},
      questions: qs([
        ['プリニウスによれば、エッセネ派が住むのは？', ['アスファルティテス（死海）の西', 'ガリラヤ湖の東岸', 'ヨルダン川の河口の島'], 0, 'いまあなたが立っている岸です。', 'プリニウス『博物誌』5.73は、アスファルティテス（死海）の西、岸の害を避けた所にエッセネ派が住むと記す。', 'プリニウス『博物誌』5.73', 'まず、われらの居場所を。', 0],
        ['プリニウスが驚いたエッセネ派の暮らしは？', ['女も金銭も持たず、なつめやしだけを友とする', '王を立てて戦う', '神殿で毎日犠牲を捧げる'], 0, '南のなつめやしの林を見ましたか。', 'プリニウスは、彼らが女をもたず、金銭をもたず、なつめやしだけを友とし、世に疲れて加わる者によって数を保つと書いた。', 'プリニウス『博物誌』5.73', '次に、われらの暮らしを。', 0],
        ['ヒッポリュトスによれば、エッセネ派はどのように身を清めるか？', ['冷たい水で沐浴する', '火で浄める', '香油を塗る'], 0, 'ティグリスの洗礼者たちと似ています。', 'ヒッポリュトスは、エッセネ派が冷たい水で沐浴すると書き、結婚しない者が多いが、三年の試しの期間をおいて結婚する一派もあると伝える。', 'ヒッポリュトス『全異端反駁』第9巻', '最後に、清めのことを。', 1]]),
      scene: {opening: '崖の下の岩陰に、白い衣の老人が座っていた。塩の湖が、午後の光に鈍く光っている。\n\n「町から来たのか。ここには、町の者の欲しがるものは何もない。」',
        choices: [{id: 'who', label: 'あなたたちは何者？', reply: 'われらは財を分け合い、冷たい水で身を清め、荒野で律法を学ぶ。……もう、ほとんど誰も残ってはいないがね。', trust: 2},
          {id: 'still', label: 'まだ仲間はいるの？', reply: '戦で多くを失った。わたしに教えた師は、エン・ゲディの向こうから来たと言っていた。本当にエッセネ派の流れかどうかは、わたしにも確かめようがない。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: '居場所と、暮らしと、清め。三つ問おう。', trust: 1}],
        closing: '三つ問おう。'}}, z, [at.x, at.y]);
    report.opponents.push('npc_sect_essene_elder');
    const nw = regionPerson(z, 'npc_sect_essene_newcomer', '荒野に来た男 ヨセ', 'sasanian_scholar', [9, 6], '町の暮らしに疲れて、ここへ来た。老人は、昔はこういう者がたくさん加わったと言っている。', [
      ['なぜここへ？', '借金と争いに疲れたんだ。ここでは、持ち物は皆のものだという。'],
      ['老人は本当にエッセネ派？', 'さあね。本人も確かではないと言っている。でも、暮らし方は昔の書物にある通りだそうだ。']]);
    nw.quarterResident = true; report.people.push(nw.id);
  }

  function init() {
    if (ready) return; ready = true;
    if (typeof MONUMENT_SITES === 'undefined' || typeof LEARNING_DIALOGUES === 'undefined' || !LEARNING_DIALOGUES.findSpot) { console.warn('[sects] prerequisites missing'); return; }
    buildBaptists(); buildValentinian(); buildDeadSea();
    if (typeof FIELD_RULES !== 'undefined' && FIELD_RULES.QUOTES) Object.assign(FIELD_RULES.QUOTES, QUOTES);
    window.SECT_OPPONENTS_REPORT = report;
  }
  return {init, SRC, QUOTES, report};
})();
function initSectOpponentsWorld() { SECT_OPPONENTS.init(); }

