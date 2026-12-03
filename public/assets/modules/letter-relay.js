
/* V20: the letter houses become a letter relay. Every 書簡を預かる家 keeps one sealed letter for the
 * next house on its road; Addā carries up to three at a time and hands them over at the house of the
 * destination. Each letter follows a kind of letter attested in the 3rd-century world (papyrus family
 * letters, ostraca, festal letters, certificates of sacrifice, Mani's epistles ...). The wording of each
 * letter is invented; the 〔史料〕 note names the real practice and its source.
 * Rewards on delivery: one coin of the destination, one 資料収集券, a knowledge point, a journal entry.
 */
const LETTER_RELAY = (() => {
  'use strict';
  const BAG = 3;
  const w = (t, label) => ({title: 'Wikipedia, ' + (label || t.replace(/_/g, ' ')), url: 'https://en.wikipedia.org/wiki/' + t});
  const SRC = {
    mani: w('Mani_(prophet)', 'Mani (prophet)'), cmc: w('Cologne_Mani-Codex', 'Cologne Mani-Codex'), mara: w('Mara_bar_Serapion'),
    dura: w('Dura-Europos'), feriale: w('Feriale_Duranum'), palmyra: w('Palmyra'), ostracon: w('Ostracon'), oxy: w('Oxyrhynchus_Papyri'),
    origen: w('Origen'), gregory: w('Gregory_Thaumaturgus'), cyprian: w('Cyprian'), kellis: w('Kellis'), heroninos: w('Heroninos_Archive'),
    libellus: w('Libellus'), decian: w('Decian_persecution'), cursus: w('Cursus_publicus'), dionysius: w('Dionysius_of_Alexandria'),
    plague: w('Plague_of_Cyprian'), romans: w('Epistle_to_the_Romans'), abgar: w('Abgar_V'), addai: w('Doctrine_of_Addai')
  };
  // Roads of letters. Each house sends its letter to the next house in its chain.
  const CHAINS = [
    ['ctesiphon', 'kirkuk', 'dura', 'palmyra', 'myoshormos', 'elephantine', 'panopolis', 'lycopolis', 'kellis', 'narmouthis', 'memphis', 'pelusium', 'alexandria'],
    ['w_byzantion', 'w_chalcedon', 'w_nicomedia', 'w_nicaea', 'w_pergamon', 'w_smyrna', 'w_ephesus', 'w_halicarnassus', 'w_aphrodisias', 'w_hierapolis', 'w_ankyra', 'w_caesarea_cap', 'w_sinope'],
    ['w_tarsus', 'w_apamea', 'w_berytus', 'w_tyre', 'w_damascus', 'w_bostra', 'w_edessa', 'w_nisibis', 'w_seleucia'],
    ['babylon', 'fayum', 'w_oxyrhynchus', 'w_hermopolis', 'thebes', 'w_kharga'],
    ['w_cyrene', 'w_leptis', 'w_carthage'],
    ['w_jebel_barkal', 'w_meroe', 'w_aksum', 'w_sanaa', 'w_shibam']
  ];
  const GENRE_OF = {
    ctesiphon: 'mani', kirkuk: 'syriac', dura: 'soldier', palmyra: 'caravan', myoshormos: 'ostracon', elephantine: 'family', panopolis: 'study',
    lycopolis: 'recommend', kellis: 'kellis', narmouthis: 'estate', memphis: 'libellus', pelusium: 'carrier', alexandria: 'festal',
    w_byzantion: 'carrier', w_chalcedon: 'family', w_nicomedia: 'recommend', w_nicaea: 'study', w_pergamon: 'study', w_smyrna: 'libellus',
    w_ephesus: 'recommend', w_halicarnassus: 'family', w_aphrodisias: 'study', w_hierapolis: 'caravan', w_ankyra: 'carrier', w_caesarea_cap: 'synod', w_sinope: 'carrier',
    w_tarsus: 'recommend', w_apamea: 'study', w_berytus: 'carrier', w_tyre: 'caravan', w_damascus: 'caravan', w_bostra: 'soldier', w_edessa: 'abgar', w_nisibis: 'syriac', w_seleucia: 'mani',
    babylon: 'carrier', fayum: 'estate', w_oxyrhynchus: 'family', w_hermopolis: 'libellus', thebes: 'ostracon', w_kharga: 'kellis',
    w_cyrene: 'family', w_leptis: 'estate', w_carthage: 'synod',
    w_jebel_barkal: 'recommend', w_meroe: 'carrier', w_aksum: 'caravan', w_sanaa: 'caravan', w_shibam: 'caravan'
  };
  // {s} sender, {from} sending town, {to} destination town.
  const GENRE = {
    mani: {kind: '光の使徒の書簡（写し）', senders: ['写字生ミフル', '写字生シスィン', '写字生ヌーフ'],
      text: '「イエス・キリストの使徒マニより、{to}にいる兄弟姉妹へ。光の平安があなたがたにあるように。わたしはあなたがたを忘れていない。選ばれた者は断食と祈りを守り、聴聞者は彼らを支えなさい。この写しを{from}から運ぶ者を、兄弟として迎えなさい。」（写し：{s}）',
      title: 'マニの書簡', period: '3世紀中葉',
      note: 'マニは各地の共同体へ書簡を送り、「イエス・キリストの使徒マニ」と名のって書き始めた（アウグスティヌスが引く『基本書簡』の冒頭）。10世紀の『フィフリスト』は70通をこえるマニの書簡の題を挙げ、ケルン・マニ写本はエデッサへの書簡の一節を引く。この文面は創作。',
      src: ['mani', 'cmc']},
    syriac: {kind: 'シリア語の書簡', senders: ['バル・ヤウナン', 'マルア', 'ヨハナン'],
      text: '「{s}より、{to}にいる愛する息子へ。財産は奪われることがあっても、知恵は奪われない。だから学ぶことをやめるな。ソクラテスを殺したアテナイの人々に、何の得があっただろう。{to}に着いたら、良い師を探しなさい。」',
      title: 'マラ・バル・セラピオンの手紙', period: '1世紀後半〜3世紀（諸説）',
      note: 'シリア語で書かれた「マラ・バル・セラピオンの手紙」は、捕らわれの身の父が息子セラピオンに宛て、知恵を求めよと説く。ソクラテス、ピュタゴラス、「ユダヤ人の賢い王」の死を例に引く。年代は1世紀後半とする説が多いが、3世紀までの諸説がある。この文面はそれを参考にした創作。',
      src: ['mara']},
    soldier: {kind: '兵士の手紙', senders: ['兵士アウレリウス・マリヌス', '兵士ゼベイダ', '兵士ユリウス・テレンティウス'],
      text: '「{from}の守備隊の{s}より、{to}にいる兄へ。こちらは無事だ。朝の点呼で名を読まれ、昼は城壁の見張りに立つ。祭日には皇帝のための供犠がある。給料が出たら、母に銀貨を送る。」',
      title: 'ドゥラ・エウロポスの軍の文書', period: '3世紀前半〜256年ごろ',
      note: 'ドゥラ・エウロポスに駐屯したパルミラ人第20歩兵大隊の文書が、パピルスと羊皮紙で残る。日々の兵員報告、上官の書簡、ローマ軍の祭日暦『フェリアレ・ドゥラヌム』（225〜235年ごろ）などを含む。町は256年ごろサーサーン朝に攻め落とされた。',
      src: ['dura', 'feriale']},
    caravan: {kind: '隊商の送り状', senders: ['隊商のマリコス', '隊商のザブダイ', '隊商のアムル'],
      text: '「{s}より、{to}の取引相手へ。らくだ三十頭、無事に砂漠を越えた。積み荷は乳香と布。町に入る時の税は税表のとおりに払ったので、控えを添える。品が着いたら、受け取りの印を押して返してほしい。」',
      title: 'パルミラの税表と隊商', period: '137年／1〜3世紀',
      note: 'パルミラでは137年、町に入る品にかかる税の額をギリシア語とパルミラ・アラム語で刻んだ「税表」が立てられた。隊商を無事に導いた隊長は、列柱道路の柱に像と碑文を立てて讃えられた。',
      src: ['palmyra']},
    ostracon: {kind: '陶片の手紙', senders: ['騎兵ウァレリウス', '見張りのアンティス', '井戸番のペテシリス'],
      text: '「{s}より、{to}の砦の仲間へ。パピルスがないので、壺のかけらに書く。こちらの井戸は水が少ない。キャベツと玉ねぎを送ってくれたら、代わりに干し魚を送る。返事は次の騎兵に託してくれ。」',
      title: '東部砂漠のオストラコン', period: '1〜3世紀',
      note: '紅海へ向かう東部砂漠の道の砦（クロコディロ、ディデュモイなど）からは、1〜3世紀の陶片（オストラコン）に書かれた手紙が数多く見つかっている。高価なパピルスの代わりに割れた壺のかけらを使い、砦から砦へ騎兵が運んだ。',
      src: ['ostracon']},
    family: {kind: '家族への手紙', senders: ['アポリナリオス', 'タイス', 'セレノス'],
      text: '「{s}より、{to}にいる母へ、挨拶を。何よりもまず、あなたが健やかであるよう祈っています。こちらは元気です。この手紙を運ぶ人に、亜麻布を一反託しました。受け取ったら、ひと言返事をください。お元気で。」',
      title: 'パピルスの手紙の型', period: '1〜3世紀',
      note: 'ローマ期エジプトのギリシア語の手紙は、「AよりBへ、挨拶を」で始まり、相手の健康を祈る言葉、用件、「お元気で」の結びが続く型をもつ。オクシリンコス出土の少年テオンの手紙（2〜3世紀）は、アレクサンドリアに連れて行ってくれなかった父に「もう手紙を書かない」とすねている。',
      src: ['oxy']},
    study: {kind: '学びの書簡', senders: ['学僧テオドロス', 'アテノドロス', '書記ディデュモス'],
      text: '「{s}より、{to}で学ぶ友へ。オリゲネス先生が弟子に書き送ったように、幾何学も天文学も、それだけで終わらせず、聖なる書を読む助けにしなさい。エジプトを出た民が、エジプトの金銀を携えて出たように。読むことを毎日少しずつ続けなさい。」',
      title: 'オリゲネスのグレゴリオス宛書簡', period: '238年ごろ',
      note: '238年ごろ、オリゲネスは学びを終えて故郷へ帰る弟子グレゴリオス（のちのネオカイサレイアの司教）に手紙を書き、ギリシアの学問を聖書を理解するための助けとして用いよと勧めた。エジプトの金銀を持ち出したイスラエルの民の話をたとえに使っている。',
      src: ['origen', 'gregory']},
    recommend: {kind: '推薦状', senders: ['長老パウロス', '執事アンモニオス', '女執事マリア'],
      text: '「{s}より、{to}の家の皆さんへ。この手紙を持っていく者は、私たちの仲間です。どうか家に迎え、必要なものを与えてください。あなたがたが旅をする時には、私たちも同じようにします。」',
      title: '旅人のための推薦状', period: '1〜3世紀',
      note: '旅をする信徒は、出発地の共同体からの推薦状を携え、行く先で迎えられた。パウロは『ローマの信徒への手紙』16章1〜2節で、ケンクレアイの教会の奉仕者フォイベを迎えるよう頼んでいる（フォイベがこの手紙を運んだと考えられている）。',
      src: ['romans']},
    synod: {kind: '教会どうしの書簡', senders: ['司祭ルキアノス', '執事ロガティアヌス', '司祭マキシモス'],
      text: '「{s}より、{to}の兄弟たちへ。異端の人々から受けた洗礼を、そのまま認めてよいのか。こちらの司教たちは集まって話し合い、認めないと決めた。あなたがたの考えも書き送ってほしい。離れた教会どうしが、手紙で一つの問いを考えている。」',
      title: '洗礼をめぐる往復書簡', period: '255〜256年',
      note: '256年ごろ、カルタゴの司教キュプリアヌスとカッパドキアのカイサレイアの司教フィルミリアノスは、異端者の授けた洗礼を無効とする立場で書簡を交わし、ローマの司教ステファヌスと対立した。書簡はキュプリアヌスの書簡集に残る。',
      src: ['cyprian']},
    kellis: {kind: 'オアシスの信徒の手紙', senders: ['マカリオス', 'マリア', 'パムール'],
      text: '「{s}より、{to}にいる姉妹へ。こちらの選ばれた方々のために、油と小麦を集めました。それから、詩編の写しを一冊頼みたいのです。写字の代金は次の便で送ります。光の平安がありますように。」',
      title: 'ケリスの手紙', period: '〔後の歴史〕4世紀',
      note: '〔後の歴史〕ダフラ・オアシスのケリスからは、4世紀のコプト語とギリシア語の手紙が数多く出土した。マニ教徒の家族が「選ばれた者」への寄進を集め、書物の写しを頼み合う様子が読み取れる。この手紙はそれを参考にした創作。',
      src: ['kellis']},
    estate: {kind: '農園の業務書簡', senders: ['管理人アリオス', '管理人ヘロニノス', '差配人エイレナイオス'],
      text: '「{s}より、{to}の倉庫番へ。今週はぶどう摘みの人手が足りない。ろばを四頭と、かごを二十送ってほしい。運んだ量は帳簿につけ、月末に送り状と一緒に届けるように。」',
      title: 'ヘロニノス文書', period: '249〜268年ごろ',
      note: 'ファイユームのテアデルフィアからは、3世紀半ば（249〜268年ごろ）の大農園の管理人ヘロニノスに宛てた手紙と帳簿がまとまって出土している（ヘロニノス文書）。農作業の人手、ろばや道具の手配、収穫量の報告が細かく記される。',
      src: ['heroninos']},
    libellus: {kind: '役所の通達', senders: ['戦略官の書記', '村の書記', '役所の使い'],
      text: '「{from}の役所より、{to}の書記へ。皇帝の命により、すべての住民は神々に供物をささげ、立会人の署名した証明書を受け取ること。期日までに名簿と照らし合わせ、写しを送れ。」（使い：{s}）',
      title: 'デキウスの供犠令と証明書', period: '249〜250年',
      note: '249〜250年、デキウス帝は帝国のすべての住民に神々への供犠を命じた。エジプトからは、供犠をすませたことを役人が確かめて署名した証明書（リベッルス）が40点あまり見つかっている。',
      src: ['libellus', 'decian']},
    carrier: {kind: '封をした私信', senders: ['商人ネイロス', 'ヘルミアス', '船主ディオスコロス'],
      text: '「{s}より、{to}の友へ。この手紙は、たまたま同じ方向へ行く商人に託した。封の粘土には私の印を押してある。印が割れていたら、途中で誰かが開けたということだ。届いたら、運んだ人に駄賃を渡してほしい。」',
      title: '私信はどう運ばれたか', period: 'ローマ帝政期',
      note: 'ローマ帝国の駅逓（クルスス・プブリクス）は公用の書簡と役人のためのもので、私的な手紙は旅人や商人、知人に託して運ばれた。手紙は紐で結び、粘土や蝋の封に印章を押して閉じた。',
      src: ['cursus']},
    festal: {kind: '祝祭書簡', senders: ['司祭マクシモス', '執事エウセビオス', '朗読者ファウストス'],
      text: '「{s}より、{to}の兄弟たちへ。今年の復活の祭は、司教の定めた日に祝うように。町では疫病がひどく、多くの者が倒れた。それでも、病む者を見捨てずに世話をした兄弟たちがいる。彼らのことを覚えていてほしい。」',
      title: 'ディオニュシオスの祝祭書簡', period: '250〜260年代',
      note: 'アレクサンドリアの司教ディオニュシオス（在位248〜264/265年）は、復活祭の日付を知らせる「祝祭書簡」を毎年各地へ送った。エウセビオス『教会史』7.22が引く書簡は、町を襲った疫病と、病人を看護して命を落としたキリスト教徒を伝える。',
      src: ['dionysius', 'plague']},
    abgar: {kind: '町の伝承を伝える手紙', senders: ['書記シャラフ', 'バル・カルバ', '織物商アバ'],
      text: '「{s}より、{to}の友へ。エデッサでは、昔のアブガル王がイエスに手紙を書き、返事を受け取ったという話を、皆が誇りにしている。その写しは町の文書庫にあるそうだ。ほんとうかどうか、自分の目で確かめに来てほしい。」',
      title: 'アブガル王の往復書簡の伝承', period: '伝承は4世紀初めまでに記録',
      note: 'エウセビオス『教会史』1.13は、エデッサの王アブガルがイエスに手紙を送り、返事を受けたという話を、エデッサの文書庫のシリア語文書から訳したとして伝える。のちの『アッダイの教え』はこの伝承を物語にまとめた。史実とは考えられていない。',
      src: ['abgar', 'addai']}
  };

  const NEXT = {};
  for (const chain of CHAINS) chain.forEach((c, i) => { NEXT[c] = chain[(i + 1) % chain.length]; });
  const hash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const zoneOf = id => (typeof OVERWORLD_ZONES !== 'undefined' && OVERWORLD_ZONES[id]) || null;
  function townName(id) {
    const node = typeof NODES !== 'undefined' ? NODES.find(n => n.id === id) : null;
    const t = node ? node.name : (zoneOf(id)?.title || id);
    return String(t).replace(/^\d+\.\s*/, '').split('（')[0];
  }
  const letterCache = new Map();
  function letterOf(city) {
    if (!NEXT[city] || !GENRE_OF[city]) return null;
    if (letterCache.has(city)) return letterCache.get(city);
    const g = GENRE[GENRE_OF[city]], to = NEXT[city];
    const s = g.senders[hash(city) % g.senders.length];
    const fill = t => t.replace(/\{s\}/g, s).replace(/\{from\}/g, townName(city)).replace(/\{to\}/g, townName(to));
    const L = {id: 'L_' + city, from: city, to, genre: GENRE_OF[city], kind: g.kind, sender: s,
      text: fill(g.text), title: g.title, period: g.period, note: g.note, sources: g.src.map(k => SRC[k])};
    letterCache.set(city, L);
    return L;
  }
  const letterById = id => letterOf(String(id).replace(/^L_/, ''));
  const ALL = () => Object.keys(NEXT).map(letterOf).filter(Boolean);

  function rel(st = state) {
    if (!st.letterRelay || typeof st.letterRelay !== 'object') st.letterRelay = {carried: [], delivered: []};
    return st.letterRelay;
  }
  const carried = () => rel().carried.map(letterById).filter(Boolean);
  const dueHere = city => carried().filter(L => L.to === city);
  function available(city) {
    const L = letterOf(city); if (!L) return null;
    const r = rel(); return r.carried.includes(L.id) || r.delivered.includes(L.id) ? null : L;
  }
  const isHouse = z => !!(z && z.indoor && z.interiorKind === 'house');
  const cityOfZone = z => z ? (z.parentCity || z.cityNodeId || z.id) : null;
  const bagLine = () => { const c = carried(); return c.length ? c.map(L => '・' + townName(L.from) + ' → ' + townName(L.to) + '（' + L.kind + '）').join('\n') : '・（空）'; };

  function reward(L) {
    const coin = typeof localCoin === 'function' ? localCoin(L.to) : null;
    if (coin && state.wallet) state.wallet[coin] = (state.wallet[coin] || 0) + 1;
    state.items.epistle = (state.items.epistle || 0) + 1;
    const kp = typeof FIELD_RULES !== 'undefined' && FIELD_RULES.rewardReading ? FIELD_RULES.rewardReading('letter:' + L.id, false) : 0;
    return (coin && typeof COIN_NAMES !== 'undefined' ? COIN_NAMES[coin] + '1枚' : '') + '・資料収集券1枚' + (kp ? '・知識ポイント +1' : '');
  }

  function deliverAll(city) {
    const due = dueHere(city); if (!due.length) return null;
    const r = rel(); const gains = [];
    for (const L of due) {
      r.carried = r.carried.filter(id => id !== L.id);
      if (!r.delivered.includes(L.id)) r.delivered.push(L.id);
      gains.push(reward(L));
    }
    if (typeof sfxSelect === 'function') sfxSelect();
    saveState();
    return {due, gains};
  }
  function take(city) {
    const L = available(city), r = rel();
    if (!L || r.carried.length >= BAG) return null;
    r.carried.push(L.id); saveState();
    return L;
  }

  // ------------------------------------------------------------ conversation with the house keeper
  function serviceFor(zone) {
    const city = cityOfZone(zone), due = dueHere(city), L = available(city), r = rel();
    if (due.length) return {label: '書簡を渡す（' + due.length + '通）', within: true, run: () => runService(zone, 'deliver')};
    if (L && r.carried.length < BAG) return {label: '書簡を預かる — 宛先：' + townName(L.to), within: true, run: () => runService(zone, 'take')};
    return {label: '書簡袋を確かめる（' + r.carried.length + ' / ' + BAG + '）', within: true, run: () => runService(zone, 'bag')};
  }
  function runService(zone, what) {
    const city = cityOfZone(zone), a = activeConversation;
    if (what === 'deliver') {
      const res = deliverAll(city);
      if (res && a) {
        const first = res.due[0];
        a.eraTopic = {title: first.title, period: first.period, note: first.note, src: GENRE[first.genre].src.map(k => 'lr_' + k)};
        conversationSay('確かに受け取りました。' + townName(first.from) + 'からの' + first.kind + 'ですね。\n\n' + first.text + (res.due.length > 1 ? '\n\nほかに' + (res.due.length - 1) + '通、受け取りました。' : ''), 'reply');
        for (const L of res.due) conversationAppend('〔史料〕', L.title + '（' + L.period + '）\n' + L.note, 'note');
        conversationElement('conversationChange').textContent = '届けた：' + res.gains.join(' ／ ');
        showToast('書簡を届けました：' + res.gains[0]);
      }
    } else if (what === 'take') {
      const L = take(city);
      if (L && a) {
        conversationSay('この書簡を、' + townName(L.to) + 'の「書簡を預かる家」へ届けてください。封は開けずに。向こうの家人に渡せば、旅費と資料収集券をお渡しするよう頼んであります。\n\n書簡袋（' + rel().carried.length + ' / ' + BAG + '）\n' + bagLine(), 'reply');
        conversationElement('conversationChange').textContent = '書簡を預かった：' + townName(L.from) + ' → ' + townName(L.to);
        showToast('書簡を預かりました。宛先：' + townName(L.to));
      }
    } else if (a) {
      const L = letterOf(city), r = rel();
      const here = L ? (r.delivered.includes(L.id) ? 'この家の書簡は、もう' + townName(L.to) + 'へ届いています。' : r.carried.includes(L.id) ? 'この家の書簡は、いまあなたが' + townName(L.to) + 'へ運んでいます。' : '書簡袋がいっぱいです。先にどれかを届けてください。') : '';
      conversationSay(here + '\n\n書簡袋（' + r.carried.length + ' / ' + BAG + '）\n' + bagLine() + '\n\n届けた書簡：' + r.delivered.length + ' / ' + ALL().length + '通', 'reply');
    }
    if (a && a === activeConversation) {
      a.service = serviceFor(zone);
      const btn = conversationElement('conversationAction'); btn.textContent = a.service.label; btn.classList.remove('hidden');
    }
    if (typeof renderInteriorHud === 'function') renderInteriorHud();
    if (typeof renderHUD === 'function') renderHUD();
  }
  const HOUSE_OPENING = '書簡を預かる家です。この家では、旅の人に書簡を託し、届いた書簡を受け取ります。この家の書簡を次の街へ運んでくだされば、向こうの家で旅費と資料収集券をお渡しします。';

  // ------------------------------------------------------------ room furniture
  function furnitureText(zone, f) {
    const city = cityOfZone(zone), L = letterOf(city), r = rel(), due = dueHere(city);
    if (f.task === 'manifest') {
      const out = L ? (r.delivered.includes(L.id) ? '（届け済み）' : r.carried.includes(L.id) ? '（あなたが運んでいる）' : '（預かり待ち）') : '';
      return '書簡の保管棚。この家から出す書簡：' + (L ? townName(L.to) + '宛ての' + L.kind + out : 'なし') + '。この家に宛てて運んでいる書簡：' + (due.length ? due.length + '通' : 'なし') + '。';
    }
    if (f.task === 'ledger') return '宛先帳。あなたの書簡袋（' + r.carried.length + ' / ' + BAG + '）\n' + bagLine() + '\n届けた書簡：' + r.delivered.length + ' / ' + ALL().length + '通';
    if (f.task === 'receipt') return '受取書の卓。【書簡の書き方】' + GENRE.family.note;
    return null;
  }

  function objective(zone) {
    const city = cityOfZone(zone), due = dueHere(city), L = available(city), n = rel().carried.length;
    if (due.length) return '家人に書簡を渡す（' + due.length + '通）';
    if (L && n < BAG) return '家人から書簡を預かる — 宛先：' + townName(L.to);
    return n ? '書簡袋 ' + n + '通 ・ 宛先の街の「書簡を預かる家」へ' : 'この家の書簡は届け済み ・ 街へ戻る';
  }
  function interiorText(zone) {
    const city = cityOfZone(zone), due = dueHere(city).length, n = rel().carried.length, L = available(city);
    return '書簡の取次 ・ 書簡袋 ' + n + '/' + BAG + (due ? ' ・ ここに届ける書簡 ' + due + '通' : '') + (L ? ' ・ 預かれる書簡：' + townName(L.to) + '宛て' : '');
  }

  let lastZone = null;
  function watchArrival() {
    try {
      if (typeof state === 'undefined' || !state || state.currentTab !== 'field') return;
      const z = getCurrentZone(); if (!z || z.id === lastZone) return;
      lastZone = z.id;
      if (z.indoor || !z.houseDoor) return;
      const due = dueHere(cityOfZone(z));
      if (due.length) showToast('この街に宛てた書簡を ' + due.length + '通 運んでいます。「書簡を預かる家」へ届けましょう');
    } catch (e) { /* the watcher must never break the field */ }
  }

  function install() {
    const prevService = window.conversationServiceFor;
    window.conversationServiceFor = function (descriptor) {
      const npc = descriptor && descriptor.npc, zone = descriptor && descriptor.zone;
      if (npc && npc.role === 'househost' && zone && NEXT[cityOfZone(zone)]) return serviceFor(zone);
      return prevService.apply(this, arguments);
    };
    const prevScene = window.conversationScene;
    window.conversationScene = function (descriptor) {
      const scene = prevScene.apply(this, arguments);
      const npc = descriptor && descriptor.npc;
      if (scene && npc && npc.role === 'househost' && !scene.learning && !(scene.opening || '').startsWith(HOUSE_OPENING)) {
        return {...scene, opening: HOUSE_OPENING + (scene.opening ? '\n\n' + scene.opening : '')};
      }
      return scene;
    };
    const prevTile = window.handleInteriorTile;
    window.handleInteriorTile = function (zone, x, y) {
      if (isHouse(zone) && NEXT[cityOfZone(zone)]) {
        const npc = zone.npcs.find(n => n.x === x && n.y === y && n.role === 'househost');
        if (npc) { openNpcConversation(npc, zone); return true; }
        const f = zone.furniture.find(f => f.x === x && f.y === y && f.task);
        if (f) {
          if (!state.roomFinds.includes(f.id)) state.roomFinds.push(f.id);
          setFieldDialogue(f.label, furnitureText(zone, f), 'Orus', true);
          if (typeof FIELD_RULES !== 'undefined') FIELD_RULES.rewardReading('letter-room:' + f.task);
          renderHUD(); renderInteriorHud(); saveState(); return true;
        }
      }
      return prevTile.apply(this, arguments);
    };
    const prevTask = window.interiorTaskText;
    window.interiorTaskText = function (z) { return isHouse(z) && NEXT[cityOfZone(z)] ? interiorText(z) : prevTask.apply(this, arguments); };
    const prevPoints = window.fieldGuidePoints;
    window.fieldGuidePoints = function (zone = getCurrentZone()) {
      const pts = prevPoints.apply(this, arguments);
      const city = cityOfZone(zone);
      if (!NEXT[city]) return pts;
      for (const p of pts) {
        if (p.id === 'door:house') { const d = dueHere(city).length; p.detail = d ? '書簡を届ける（' + d + '通）' : available(city) ? '書簡を預かる・届ける' : '書簡の受け渡し'; }
        if (isHouse(zone) && p.id.startsWith('furniture:')) {
          const f = zone.furniture.find(f => 'furniture:' + f.id === p.id);
          if (f && f.task) p.detail = {manifest: '保管棚：出す書簡と届く書簡', ledger: '宛先帳：書簡袋の行き先', receipt: '書簡の書き方を読む'}[f.task] || p.detail;
        }
      }
      return pts;
    };
    const prevObjective = window.getFieldObjective;
    window.getFieldObjective = function (zone = getCurrentZone()) {
      const city = cityOfZone(zone);
      if (NEXT[city]) {
        if (isHouse(zone)) {
          const pts = fieldGuidePoints(zone), owner = pts.find(p => p.kind === 'person'), exit = pts.find(p => p.kind === 'exit');
          const busy = dueHere(city).length || (available(city) && rel().carried.length < BAG);
          return {text: objective(zone), point: (busy ? owner : exit) || exit || owner};
        }
        if (!zone.indoor && zone.houseDoor && dueHere(city).length) {
          const door = fieldGuidePoints(zone).find(p => p.id === 'door:house');
          if (door) return {text: '書簡を届ける：「書簡を預かる家」へ（' + dueHere(city).length + '通）', point: door};
        }
      }
      return prevObjective.apply(this, arguments);
    };
    const prevNorm = normaliseSave;
    normaliseSave = function (raw) {
      const st = prevNorm.apply(this, arguments);
      const src = raw && raw.letterRelay, ok = id => typeof id === 'string' && !!letterById(id);
      const delivered = Array.isArray(src?.delivered) ? [...new Set(src.delivered.filter(ok))] : [];
      const carriedIds = Array.isArray(src?.carried) ? [...new Set(src.carried.filter(id => ok(id) && !delivered.includes(id)))].slice(0, BAG) : [];
      st.letterRelay = {carried: carriedIds, delivered};
      return st;
    };
    try { window.normaliseSave = normaliseSave; } catch (e) { /* binding */ }
    const prevCatalogue = discoveryCatalogue;
    discoveryCatalogue = function () {
      const done = new Set(rel().delivered);
      const own = ALL().map(L => ({id: 'letter_' + L.from, title: townName(L.from) + ' → ' + townName(L.to) + '：' + L.kind, description: L.text + '\n\n〔史料〕' + L.title + '\n' + L.note,
        period: L.period, kind: '運んだ書簡', place: townName(L.from) + 'の書簡を預かる家', cityId: L.from, sourceTitle: L.sources[0].title, sourceUrl: L.sources[0].url, sources: L.sources,
        evidence: '差出人・受取人・手紙の文面はゲームのための創作です。〔史料〕の部分は、示した資料にもとづく手紙の実例と習慣です。',
        nextStep: townName(L.from) + 'の「書簡を預かる家」で預かり、' + townName(L.to) + 'の家へ届けると記録されます。', recorded: done.has(L.id)}));
      return prevCatalogue.apply(this, arguments).concat(own);
    };
    setInterval(watchArrival, 800);
  }

  let ready = false;
  function init() {
    if (ready) return; ready = true;
    for (const c of Object.keys(NEXT)) if (!GENRE[GENRE_OF[c]]) throw Error('[letters] no genre for ' + c);
    for (const g of Object.values(GENRE)) for (const k of g.src) if (!SRC[k]) throw Error('[letters] unknown source ' + k);
    const S = LEARNING_DIALOGUES.S;
    for (const [k, v] of Object.entries(SRC)) if (!S['lr_' + k]) S['lr_' + k] = v;
    install();
    window.LETTER_RELAY_READY = true;
  }
  return {init, NEXT, GENRE, letterOf, carried, dueHere, available, take, deliverAll, townName, ALL, rel, BAG};
})();
(() => {
  const prev = typeof initWorldExpansionWorld === 'function' ? initWorldExpansionWorld : null;
  if (prev) window.initWorldExpansionWorld = function () { const r = prev.apply(this, arguments); LETTER_RELAY.init(); return r; };
  else console.warn('[letters] world expansion init not found');
})();

