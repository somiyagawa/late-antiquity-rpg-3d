
/* V19: field rules.
 * 1. Walking onto a doorway or gate enters it; no button press is needed.
 * 2. Landmarks, temples and roads open from gates on the edge of a town instead of doors in its streets.
 * 3. An undefeated opponent who sees the player along a clear straight line starts a debate; talking to an
 *    undefeated opponent also starts the debate, and conversation opens only after a win.
 * 4. Debates and new conversation topics grant knowledge. Reading a new entry also earns a knowledge point.
 *    Points can be spent in a debate on a quotation from a real ancient book that bears on the question.
 * 5. Speakers draw on the whole set of painted portraits.
 */
const FIELD_RULES = (() => {
  const D4 = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  const QUOTE_COST = 3, CLUE_COST = 1;
  let ready = false;
  const seen = new Set(); // opponents whose line of sight already fired; cleared when the line is broken

  // ------------------------------------------------------------ helpers
  const zoneOf = id => OVERWORLD_ZONES[id] || INTERIOR_ZONES[id] || null;
  const walk = (z, x, y) => x >= 0 && y >= 0 && x < GRID_W && y < GRID_H && !isBlockedTile(z, x, y);
  function doorAt(z, x, y) { return (typeof districtEntrance === 'function' && districtEntrance(z, x, y)) || (z.specialDoors || []).find(d => d.x === x && d.y === y) || null; }
  function stopWalk() { try { if (queuedWalkTimer) { clearInterval(queuedWalkTimer); queuedWalkTimer = null; } } catch (e) { /* no queued walk */ } }
  window.walkAvoidTile = (z, x, y) => !!doorAt(z, x, y);

  // ------------------------------------------------------------ knowledge
  function kp() { return Math.max(0, Math.floor(Number(state.knowledgePoints) || 0)); }
  function know() { return Math.max(0, Math.floor(Number(state.knowledge) || 0)); }
  function addKnowledge(k, p, why, notify = true) {
    state.knowledge = know() + (k || 0); state.knowledgePoints = kp() + (p || 0);
    renderKnowledge();
    if (state.battle && !state.battle.finished) renderQuote();
    if (notify && (k || p) && typeof showToast === 'function') showToast((why ? why + '：' : '') + (k ? '知識 +' + k + '　' : '') + (p ? '知識ポイント +' + p : ''));
  }
  function rewardReading(key, notify = true) {
    if (!key || state.readingHistory.includes(key)) return 0;
    state.readingHistory.push(key);
    addKnowledge(0, 1, '初めての読書', notify);
    saveState();
    return 1;
  }
  function renderKnowledge() {
    document.getElementById('campKnowledgePoints').textContent = '知識ポイント　' + kp();
    let el = document.getElementById('hudKnowledge');
    const host = document.querySelector('.headerJourney');
    if (!el && host) { el = document.createElement('span'); el.id = 'hudKnowledge'; el.className = 'journeyProgress'; host.appendChild(el); }
    if (el) { el.innerHTML = '知識 <b>' + know() + '</b> · 知識P <b>' + kp() + '</b>'; el.title = '知識：会話と論戦で学んだことの数。知識ポイント：新しい会話や名所・史料を読むと増え、論戦で書物の引用を読むのに使えます。'; }
  }

  // ------------------------------------------------------------ opponents
  const EXEMPT = new Set(['npc_boss_mani', 'npc_pattig']);
  function isFoe(n) {
    if (!n || EXEMPT.has(n.id)) return false;
    if (n.role === 'gym') return !state.clearedNodes.includes(n.nodeId);
    if (n.role === 'trainer') return !state.defeatedTrainers.includes(n.id);
    return false;
  }
  function startFoe(n) {
    stopWalk(); seen.add(n.id);
    if (typeof sfxEncounter === 'function') sfxEncounter();
    setFieldDialogue(n.name, n.line || '論戦を始めよう。', n.voice || 'Orus', true);
    if (n.role === 'gym') { triggerFlashAndStartBattle(() => startNodeBattle(n.nodeId)); return true; }
    const boss = typeof historicalBossForSpecies === 'function' ? historicalBossForSpecies(n.speciesId) : null;
    triggerFlashAndStartBattle(() => boss ? startWildOrTrainerBattle(boss.speciesId, boss.level, 'trainer', boss.name, boss.trainerId, 'Orus')
      : startWildOrTrainerBattle(n.speciesId, n.lv || 8, 'trainer', n.name, n.id, n.voice));
    return true;
  }
  function inSight(z, n) {
    const dx = state.px - n.x, dy = state.py - n.y, d = Math.abs(dx) + Math.abs(dy), range = n.range > 0 ? n.range : 3;
    if (!d || d > range || (dx && dy)) return false;
    const sx = Math.sign(dx), sy = Math.sign(dy);
    for (let k = 1; k < d; k++) if (!walk(z, n.x + sx * k, n.y + sy * k)) return false;
    return true;
  }
  function checkSight(z) {
    for (const id of [...seen]) { const n = z.npcs.find(x => x.id === id); if (!n || !inSight(z, n)) seen.delete(id); }
    for (const n of z.npcs) {
      if (!isFoe(n) || seen.has(n.id) || !inSight(z, n)) continue;
      try { alertBubble = {x: n.x, y: n.y, until: Date.now() + 750}; } catch (e) { /* 2D bubble only */ }
      return startFoe(n);
    }
    return false;
  }

  // ------------------------------------------------------------ book quotations (real texts, translated from public-domain English versions)
  const B = {
    strabo: 'ストラボン『地理書』', jones: 'H. L. Jones の英訳（Loeb, LacusCurtius）からの日本語訳',
    hdt: 'ヘロドトス『歴史』', godley: 'A. D. Godley の英訳（Perseids）からの日本語訳',
    eus: 'エウセビオス『教会史』', npnf: 'A. C. McGiffert の英訳（NPNF, CCEL）からの日本語訳', lake: 'K. Lake の英訳（Loeb, Perseids）からの日本語訳',
    va: 'アタナシオス『アントニオス伝』', vaE: 'H. Ellershaw の英訳（NPNF, New Advent）からの日本語訳',
    amm: 'アンミアヌス・マルケリヌス『歴史』', rolfe: 'J. C. Rolfe の英訳（Loeb, LacusCurtius）からの日本語訳',
    gell: 'ゲッリウス『アッティカの夜』', dio: 'カッシウス・ディオ『ローマ史』', cary: 'E. Cary の英訳（Loeb, LacusCurtius）からの日本語訳'
  };
  const Q = (text, work, place, basis) => ({text, work, place, basis});
  const QUOTES = {
    'op-site_theon-q1': Q('島と同じ名をもつ、白い大理石で見事に築かれた多層の塔がある。これは王たちの友、クニドスのソストラトスが、航海者の安全のために奉献したものである。', B.strabo, '17.1.6', B.jones),
    'op-site_theon-q2': Q('海岸は両側とも港がなく低く、岩礁や浅瀬もあったので、外海から来る者が港の入口へ正しく進むには、高くはっきりした目印が必要だった。', B.strabo, '17.1.6', B.jones),
    'op-site_apollonios-q3': Q('エウノストスの港は、ヘプタスタディオンと呼ばれる堤によってのみ、大港から隔てられている。', B.strabo, '17.1.6', B.jones),
    'op-site_kleon-q1': Q('ムーセイオンもまた王宮の一部であり、散歩道と、座席のあるエクセドラと、大きな館をもつ。', B.strabo, '17.1.8', B.jones),
    'op-site_kleon-q2': Q('大きな館の中には、ムーセイオンに属する学識ある人々の共同の食堂がある。', B.strabo, '17.1.8', B.jones),
    'op-site_kleon-q3': Q('ムーセイオンもまた王宮の一部であり、散歩道と、座席のあるエクセドラと、大きな館をもつ。', B.strabo, '17.1.8', B.jones),
    'op-site_ariston-q1': Q('ムーセイオンを統べる祭司は、かつては王たちが任じたが、今はカエサルが任じる。', B.strabo, '17.1.8', B.jones),
    'op-site_natron-q1': Q('モメンフィスの上手には二つのナトロンの床があり、きわめて多くのナトロンを含んでいる。', B.strabo, '17.1.23', B.jones),
    'op-site_natron-q2': Q('ここではサラピスが崇められ、エジプトで羊を犠牲に捧げるのは彼らだけである。', B.strabo, '17.1.23', B.jones),
    'op-site_petesis-q1': Q('民は十年のあいだ、石を引いてくる道を造るのに疲れ果てた。……ピラミッドそのものには二十年かかった。', B.hdt, '2.124', B.godley),
    'op-site_petesis-q2': Q('高いところ、両側面のおよそ中ほどに動かせる石があり、これを持ち上げると、墓室へ下る斜めの通路がある。', B.strabo, '17.1.33', B.jones),
    'op-site_petesis-q3': Q('（三番目のピラミッドは）基礎からほぼ中ほどまで、黒い石で築かれている。', B.strabo, '17.1.33', B.jones),
    'op-site_croc_priest-q1': Q('そこには聖なるワニが一頭いて、湖の中でひとりで飼われ、祭司たちによく馴れている。それはスーコスと呼ばれる。', B.strabo, '17.1.38', B.jones),
    'op-site_croc_priest-q2': Q('そこには聖なるワニが一頭いて、湖の中でひとりで飼われ、養われている。……穀物と肉片とぶどう酒を与えられる。', B.strabo, '17.1.38', B.jones),
    'op-site_siwa_prophet-q1': Q('（アンモン人は）テーベのゼウスの崇拝に従う。……テーベのゼウスの像は、牡羊の頭をもつ。', B.hdt, '4.181', B.godley),
    'op-site_siwa_prophet-q2': Q('（その泉は）夜明けには温かく、市の立つころには冷たくなり、正午にはたいへん冷たい。', B.hdt, '4.181', B.godley),
    'op-site_siwa_prophet-q3': Q('アンモンの託宣所は、ほとんど見捨てられてしまった。', B.strabo, '17.1.43', B.jones + '。同じ節は、その理由をローマ人の託宣の受け方に求めている'),
    'op-site_dendera_singer-q3': Q('（テンテュラの人々は）それを、あらゆる動物のなかで最も憎むべきものとみなしている。', B.strabo, '17.1.44', B.jones + '。「それ」はワニを指す'),
    'op-site_esna_carver-q3': Q('アテナとラトスを崇めるラトポリス', B.strabo, '17.1.47', B.jones),
    'op-site_horsiesis-q1': Q('（井戸の壁には）ナイルの最も大きな増水、最も小さな増水、中ほどの増水を示す印がある。', B.strabo, '17.1.48', B.jones),
    'op-site_horsiesis-q2': Q('（水位計は農民の水の配分に役立ち）また長官たちにも、収入に関して役立つ。', B.strabo, '17.1.48', B.jones),
    'op-site_daphne_priest-q1': Q('アンティオケイアの上手、四十スタディオンの距離に、ほどほどの大きさの集落ダフネがある。', B.strabo, '16.2.6', B.jones),
    'op-site_daphne_priest-q2': Q('（ハドリアヌスは、その泉を）大量の石でふさいでしまった。', B.amm, '22.12.8', B.rolfe),
    'op-site_daphne_priest-q3': Q('（アポロンの像は）オリュンピアのゼウス像の写しで、同じ大きさであった。', B.amm, '22.13.1', B.rolfe),
    'op-site_nikanor-q1': Q('プトレマイオス家の王たちのもとで、エジプトでは、およそ七十万巻にのぼる膨大な書物が手に入れられ、あるいは書き写された。', B.gell, '7.17.3', B.rolfe),
    'op-site_nikanor-q2': Q('それらはすべて、最初のアレクサンドリア戦争で町が略奪されたときに焼けてしまった。', B.gell, '7.17.3', B.rolfe),
    'op-site_antinoe_priest-q2': Q('アンティノオスはエジプトで死んだ。ハドリアヌスが書くようにナイルに落ちたのか、あるいは真相のとおり、犠牲として捧げられたのか。', B.dio, '69.11', B.cary),
    'op-site_gaius_aelia-q1': Q('（ハドリアヌスは）エルサレムに、破壊された町に代わる町を建て、アエリア・カピトリーナと名づけた。', B.dio, '69.12.1', B.cary),
    'op-site_gaius_aelia-q3': Q('それらは、当時その地の教会を治めていたアレクサンドロスが整えたアエリアの図書館に、今日まで保存されている。そこから私たち自身も、この著作の材料を集めることができた。', B.eus, '6.20.1', B.lake),
    'op-site_caes_keeper-q1': Q('これは先に述べた治世の第十年のことで、この年オリゲネスはアレクサンドリアからカエサレアへ移り、その町の教理学校の務めをヘラクラスに託した。', B.eus, '6.26', B.npnf),
    'op-site_caes_keeper-q2': Q('（オリゲネスは諸訳を集め）ヘブライ語本文そのものとともに、それらを互いに向かい合わせて並べた。', B.eus, '6.16', B.npnf),
    'op-site_caes_keeper-q3': Q('そのうちの一つは、セウェルスの子アントニヌスの時代に、エリコで壺の中から見つかったという。', B.eus, '6.16', B.npnf),
    'op-site_caes_tachy-q1': Q('オリゲネスは、人の言うところでは六十歳を越え、長年の修練で大いに熟達していたので、公の講話を速記者が書き取ることを、まことに正しく許した。', B.eus, '6.36', B.npnf),
    'finale-dionysius-assembly': Q('わたしは、村々の兄弟たちの長老と教師たちを呼び集めた。', B.eus, '7.24（ディオニュシオス『約束について』の引用）', B.npnf),
    'finale-dionysius-days': Q('三日続けて、朝から夕方まで彼らとともに座り、（その書に）書かれていることを吟味しようと努めた。', B.eus, '7.24（ディオニュシオス『約束について』の引用）', B.npnf),
    'finale-dionysius-coracion': Q('（コラキオンは）もはやこの考えを抱かず、論じず、口にせず、教えもしない、と（兄弟たちの前で）言明した。', B.eus, '7.24（ディオニュシオス『約束について』の引用）', B.npnf),
    'finale-dionysius-source': Q('わたしは、村々の兄弟たちの長老と教師たちを呼び集めた。', B.eus, '7.24。エウセビオスは、ディオニュシオス自身の著作『約束について』からこの一節を引く', B.npnf),
    'finale-dionysius-canon': Q('その中で彼は、八年の周期（カノン）を示している。', B.eus, '7.20', B.npnf),
    'op-boss_dionysius-q2': Q('『黙示録』は、これらの書物とは異なり、無縁のものである。', B.eus, '7.25（ディオニュシオスの引用。福音書・書簡との文体と語の比較の結論）', B.npnf),
    'op-boss_dionysius-q3': Q('多くの兄弟がこの書を高く評価しているので、わたしはあえてこれを退けはしなかった。……理解できないものを退けるのではなく、理解できないからこそ驚嘆するのである。', B.eus, '7.25', B.npnf),
    'op-boss_anatolius-q1': Q('算術や幾何学、天文学、そして弁証術全般', B.eus, '7.32.6（アナトリオスの学識）', B.npnf),
    'op-boss_anatolius-q2': Q('（アナトリオスは）包囲された人々のほとんどすべてを救った。', B.eus, '7.32.7–12', B.npnf),
    'op-boss_anatolius-q3': Q('十九年の各周期の始まり', B.eus, '7.32.14（アナトリオス『復活祭の規準』の引用）', B.npnf),
    'op-site_koma_friend-q1': Q('両親が亡くなったとき、彼はおよそ十八歳か二十歳で、幼い妹とともに残された。', B.va, '2', B.vaE),
    'op-site_koma_friend-q2': Q('先祖から受け継いだ土地は村人たちに与え、……残りの持ち物はすべて売って、多くの金を貧しい人々に分けた。', B.va, '2', B.vaE),
    'op-site_koma_friend-q3': Q('妹を、よく知られた信頼できるおとめたちに託した。', B.va, '3', B.vaE),
    'op-site_antony-q1': Q('当時、隣の村に、若いころから独りで修行してきた老人がいた。アントニオスは彼を見て、その敬虔にならった。', B.va, '3', B.vaE),
    'op-site_antony-q2': Q('彼は手で働き、……その一部をパンのために、一部を困っている人々のために費やした。', B.va, '3', B.vaE),
    'op-site_antony-q3': Q('知人の一人が、何日かおきにパンを運んできた。', B.va, '8', B.vaE),
    'op-site_antony-q4': Q('そのとき彼は、およそ三十五歳であった。', B.va, '10', B.vaE)
  };
  const sanitize = s => escapeHTML(String(s || ''));

  const scannedBookIds = {"ストラボン『地理書』":"strabo","ヘロドトス『歴史』":"herodotus","エウセビオス『教会史』":"eusebius","アタナシオス『アントニオス伝』":"athanasius","アンミアヌス・マルケリヌス『歴史』":"ammianus","ゲッリウス『アッティカの夜』":"gellius","カッシウス・ディオ『ローマ史』":"dio","エイレナイオス『異端反駁』":"irenaeus","プリニウス『博物誌』":"pliny","エルサレムのキュリロス『洗礼志願者のための講話』":"cyril","クレメンス『ストロマテイス』":"clement","プルタルコス『ポンペイウス伝』":"plutarch","テルトゥリアヌス『プラクセアス反論』":"tertullian","ヒッポリュトス『全異端反駁』第9巻":"hippolytus","ポルピュリオス『プロティノス伝』":"porphyry"};
  const scannedBookLeaves = {"book:strabo":["https://archive.org/details/geographyofstrab01strarich/page/n10/mode/1up","1854年"],"book:herodotus":["https://archive.org/details/historyofherodot02herouoft/page/n4/mode/1up","1858年"],"book:eusebius":["https://archive.org/details/ecclesiasticalhi00euseuoft/page/n6/mode/1up","1898年"],"book:athanasius":["https://archive.org/details/TheLifeOfStAntony/page/n5/mode/1up","1697年"],"book:ammianus":["https://archive.org/details/romanhistoryof00ammiiala/page/n6/mode/1up","1894年"],"book:ammianus:22.13.1":["https://archive.org/details/romanhistoryof00ammiiala/page/n314/mode/1up","1894年"],"book:gellius":["https://archive.org/details/atticnightsofaul02gelliala/page/n50/mode/1up","1795年"],"book:dio":["https://archive.org/details/diosromanhistory08cassuoft/page/n456/mode/1up","1925年"],"book:dio:69.11":["https://archive.org/details/diosromanhistory08cassuoft/page/n454/mode/1up","1925年"],"book:irenaeus":["https://archive.org/details/fivebooksofsiren42iren/page/n8/mode/1up","1872年"],"book:irenaeus:1.1.1":["https://archive.org/details/fivebooksofsiren42iren/page/n14/mode/1up","1872年"],"book:pliny":["https://archive.org/details/plinysnaturalhis00plinrich/page/n281/mode/1up","1840年代"],"book:cyril":["https://archive.org/details/catecheticallect00cyriuoft/page/n132/mode/1up","1838年"],"book:clement":["https://archive.org/details/writingsofclemen02clem/page/n337/mode/1up","1869年"],"book:plutarch":["https://archive.org/details/plutarchslivesr00langgoog/page/n266/mode/1up","1889年"],"book:tertullian":["https://archive.org/details/tertullianadver00tertgoog/page/n6/mode/1up","1907年"],"book:athanasius:2":["https://archive.org/details/TheLifeOfStAntony/page/n25/mode/1up","1697年"],"book:athanasius:3":["https://archive.org/details/TheLifeOfStAntony/page/n26/mode/1up","1697年"],"book:hippolytus":["https://archive.org/details/refutationofallh01hipp/page/n14/mode/1up","1868年"],"book:hippolytus:ANF訳 8章":["https://archive.org/details/refutationofallh01hipp/page/n356/mode/1up","1868年"],"book:hippolytus:ANF訳 10章":["https://archive.org/details/refutationofallh01hipp/page/n359/mode/1up","1868年"],"book:hippolytus:ANF訳 16章":["https://archive.org/details/refutationofallh01hipp/page/n364/mode/1up","1868年"],"book:porphyry":["https://archive.org/details/plotinioperaomni01plotuoft/page/n56/mode/1up","1835年"],"book:herodotus:2.124":["https://archive.org/details/historyofherodot02herouoft/page/n211/mode/1up","1858年"],"book:athanasius:8":["https://archive.org/details/TheLifeOfStAntony/page/n35/mode/1up","1697年"],"book:athanasius:10":["https://archive.org/details/TheLifeOfStAntony/page/n38/mode/1up","1697年"],"book:irenaeus:1.1.3":["https://archive.org/details/fivebooksofsiren42iren/page/n15/mode/1up","1872年"],"book:irenaeus:1.6.2":["https://archive.org/details/fivebooksofsiren42iren/page/n30/mode/1up","1872年"],"book:irenaeus:1.27.2":["https://archive.org/details/fivebooksofsiren42iren/page/n89/mode/1up","1872年"],"book:strabo:17.1.6":["https://archive.org/details/india.history.resource.106404/page/n252/mode/1up","1857年"],"book:strabo:17.1.8":["https://archive.org/details/india.history.resource.106404/page/n254/mode/1up","1857年"],"book:strabo:17.1.23":["https://archive.org/details/india.history.resource.106404/page/n267/mode/1up","1857年"],"book:strabo:17.1.33":["https://archive.org/details/india.history.resource.106404/page/n274/mode/1up","1857年"],"book:strabo:17.1.38":["https://archive.org/details/india.history.resource.106404/page/n281/mode/1up","1857年"],"book:strabo:17.1.43":["https://archive.org/details/india.history.resource.106404/page/n283/mode/1up","1857年"],"book:strabo:17.1.44":["https://archive.org/details/india.history.resource.106404/page/n285/mode/1up","1857年"],"book:strabo:17.1.47":["https://archive.org/details/india.history.resource.106404/page/n288/mode/1up","1857年"],"book:strabo:17.1.48":["https://archive.org/details/india.history.resource.106404/page/n289/mode/1up","1857年"],"book:strabo:16.2.6":["https://archive.org/details/india.history.resource.106404/page/n187/mode/1up","1857年"],"book:eusebius:5.16.7":["https://archive.org/details/ecclesiasticalhi00euse/page/n235/mode/1up","1856年"],"book:eusebius:5.16.9":["https://archive.org/details/ecclesiasticalhi00euse/page/n236/mode/1up","1856年"],"book:eusebius:5.18.2":["https://archive.org/details/ecclesiasticalhi00euse/page/n239/mode/1up","1856年"],"book:eusebius:6.16":["https://archive.org/details/ecclesiasticalhi00euse/page/n275/mode/1up","1856年"],"book:eusebius:6.20.1":["https://archive.org/details/ecclesiasticalhi00euse/page/n280/mode/1up","1856年"],"book:eusebius:6.26":["https://archive.org/details/ecclesiasticalhi00euse/page/n286/mode/1up","1856年"],"book:eusebius:6.36":["https://archive.org/details/ecclesiasticalhi00euse/page/n292/mode/1up","1856年"],"book:eusebius:6.43.1":["https://archive.org/details/ecclesiasticalhi00euse/page/n302/mode/1up","1856年"],"book:eusebius:7.6":["https://archive.org/details/ecclesiasticalhi00euse/page/n313/mode/1up","1856年"],"book:eusebius:7.20":["https://archive.org/details/ecclesiasticalhi00euse/page/n329/mode/1up","1856年"],"book:eusebius:7.24":["https://archive.org/details/ecclesiasticalhi00euse/page/n335/mode/1up","1856年"],"book:eusebius:7.25":["https://archive.org/details/ecclesiasticalhi00euse/page/n339/mode/1up","1856年"],"book:eusebius:7.30.8":["https://archive.org/details/ecclesiasticalhi00euse/page/n344/mode/1up","1856年"],"book:eusebius:7.30.11":["https://archive.org/details/ecclesiasticalhi00euse/page/n345/mode/1up","1856年"],"book:eusebius:7.32.6":["https://archive.org/details/ecclesiasticalhi00euse/page/n350/mode/1up","1856年"],"book:eusebius:7.32.14":["https://archive.org/details/ecclesiasticalhi00euse/page/n351/mode/1up","1856年"],"book:herodotus:4.181":["https://archive.org/details/historyofherodot03herouoft/page/n135/mode/1up","1862年"]};
  function quotationLeaf(qt) {
    const work = scannedBookIds[qt.work];
    if (!work) return '';
    const base = 'book:' + work;
    const match = String(qt.place || '').match(/^([0-9]+(?:[.][0-9]+)*|ANF訳 [0-9]+章)/);
    const parallels = {'book:eusebius:6.43.2':'book:eusebius:6.43.1','book:eusebius:7.32.7':'book:eusebius:7.32.6'};
    const candidate = match ? base + ':' + match[1] : '';
    const specific = parallels[candidate] || candidate;
    const id = Object.hasOwn(scannedBookLeaves, specific) ? specific : base;
    const scanLink = key => {
      const [url, period] = scannedBookLeaves[key];
      return `<a href="${sanitize(url)}" target="_blank" rel="noopener noreferrer" aria-label="${sanitize(qt.work+'、'+period+'の刊本を開く')}"><img src="${studyImageFor(key)}" alt="${sanitize(qt.work+'の刊本の図版')}">${sanitize(period)}の刊本 ↗</a>`;
    };
    const alternative = id === base ? '' : `<details><summary>別の図版</summary>${scanLink(base)}</details>`;
    return `<aside>${scanLink(id)}${alternative}</aside>`;
  }

  function quoteFor(q) { return q && QUOTES[q.id] || null; }

  // ------------------------------------------------------------ painted portraits for every kind of speaker
  const PORTRAIT_FOR = {
    learn_ctes_scribe: {sprite: 'sasanian_scholar'}, learn_alex_philosopher: {sprite: 'greek_philosopher'},
    learn_ctes_hearer: {res: 'vendor'}, learn_dura_teacher: {res: 'householder'}, learn_palmyra_clerk: {res: 'scribe'}, learn_alex_reader: {res: 'student'},
    learn_lyco_teacher: {res: 'pilgrim'}, learn_thebes_guide: {res: 'stoneworker'}, learn_myos_sailor: {res: 'sailor'}, learn_aelia_keeper: {sprite: 'pattig'},
    learn_caesarea_scribe: {res: 'potter'}, learn_antioch_deacon: {res: 'baker'}, learn_dura_mithraist: {sprite: 'palmyra_noble'},
    npc_q_rhakotis_lamp: {res: 'potter'}, npc_q_rhakotis_market: {res: 'vendor'}, npc_q_brucheion_copyist: {res: 'scribe'}, npc_q_brucheion_gardener: {res: 'gardener'},
    npc_q_karnak_guide: {res: 'stoneworker'}, npc_q_karnak_farmer: {res: 'miller'}, npc_q_syene_ferry: {res: 'boatwoman'}, npc_q_syene_well: {res: 'householder'},
    npc_q_memphis_donkey: {res: 'pilgrim'}, npc_q_memphis_basket: {res: 'basketweaver'}, npc_q_palmyra_cameleer: {sprite: 'palmyra_noble'}, npc_q_palmyra_weaver: {res: 'weaver'},
    npc_sect_elchasai_elder: {res: 'pilgrim'}, npc_sect_baptist_washer: {res: 'gardener'}, npc_sect_baptist_helper: {res: 'sailor'},
    npc_sect_valentinian: {sprite: 'greek_philosopher'}, npc_sect_essene_elder: {res: 'householder'}, npc_sect_essene_newcomer: {res: 'stoneworker'}, district_dura_resident: {res: 'miller'}
  };
  const RES_SEX = {scribe:'m',weaver:'f',sailor:'m',vendor:'f',baker:'m',gardener:'f',student:'m',innkeeper:'f',potter:'m',stoneworker:'m',basketweaver:'f',miller:'f',boatwoman:'f',pilgrim:'m',inkmaker:'f',householder:'m'};
  const STUDY_FEMALE = new Set(['panopolis','valentinian','site_isidora','site_theodora','site_caes_keeper','site_dendera_singer','w_montanist','w_thomas_reader']);
  function npcSex(npc, d) {
    if (!npc) return 'm';
    if (npc.look && (npc.look.sex === 'f' || npc.look.sex === 'm')) return npc.look.sex;
    const pid = d && d.profile && d.profile.id;
    if (pid && typeof studyLiveSource === 'function' && studyLiveSource(pid)) return STUDY_FEMALE.has(pid) ? 'f' : 'm';
    const sg = window.REALISTIC_VOICE_PACK && window.REALISTIC_VOICE_PACK.sceneGroup;
    const g = (sg && ((d && d.sceneId && sg[d.sceneId]) || sg[npc.id])) || '';
    if (g === 'af' || g === 'ef' || g === 'yf') return 'f';
    if (g === 'am' || g === 'em' || g === 'ym') return 'm';
    const label = String(npc.id || '') + ' ' + String(npc.name || '');
    if (/の女|女性|の娘|の妻|女神の歌い手|priestess/.test(label)) return 'f';
    if (/の男|男性|若者|青年|老人|農夫|船頭(?!女)|水夫/.test(label)) return 'm';
    if (d && d.residentPortrait && RES_SEX[d.residentPortrait]) return RES_SEX[d.residentPortrait];
    return npc.sprite === 'oasis_healer' ? 'f' : 'm';
  }
  function portraitByLook(npc, d) {
    const label = String(npc.id || '') + ' ' + String(npc.name || ''), f = npcSex(npc, d) === 'f';
    if (!f && /神官|祭司|\bpriest\b/.test(label)) return null;
    if (f && /女神の歌い手|priestess/.test(label)) return {res: 'weaver'};
    if (/巡礼|参詣|祭りの客|pilgrim/.test(label)) return f ? {res: 'basketweaver'} : {res: 'pilgrim'};
    if (/舟|船|渡し|水夫|sailor|ferry|boat/.test(label)) return f ? {res: 'boatwoman'} : {res: 'sailor'};
    if (/陶工|陶器|potter(?!y)/.test(label)) return f ? {res: 'weaver'} : {res: 'potter'};
    if (/石|煉瓦|職人|mason|carver|scraper/.test(label)) return f ? {res: 'weaver'} : {res: 'stoneworker'};
    if (/書記|写字|朗読|速記|scribe|clerk|copyist/.test(label)) return f ? {res: 'inkmaker'} : {res: 'scribe'};
    if (/商|交易|果物売り|売り|merchant|vendor|trader/.test(label)) return f ? {res: 'vendor'} : {res: 'potter'};
    if (/門衛|兵|guard|soldier/.test(label)) return f ? {res: 'miller'} : {sprite: 'roman_centurion'};
    if (/学ぶ|学生|若い|若者|student|carrier/.test(label)) return f ? {res: 'inkmaker'} : {res: 'student'};
    if (/農夫|畑|庭|園|farmer|gardener/.test(label)) return f ? {res: 'gardener'} : {res: 'householder'};
    if (f) return {res: ['weaver', 'miller', 'gardener', 'innkeeper'][Math.abs(hash(npc.id)) % 4]};
    if (npc.sprite === 'oasis_healer' || /荷役|荷運び|隊商|旅人|縫う|水路|caravan|porter|walker|mender|household/.test(label)) {
      return {res: ['householder', 'potter', 'pilgrim', 'scribe'][Math.abs(hash(npc.id)) % 4]};
    }
    return null;
  }
  function hash(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return h; }

  // ------------------------------------------------------------ gates on the town edge
  function startsOf(z) {
    const out = [];
    try { const s = findSafeZoneSpawn(z); if (s) out.push({x: s.x, y: s.y}); } catch (e) { /* none */ }
    for (const o of [...Object.values(OVERWORLD_ZONES), ...Object.values(INTERIOR_ZONES)]) {
      for (const e of Object.values(o.exits || {})) if (e && e.target === z.id && Number.isInteger(e.x)) out.push({x: e.x, y: e.y});
      for (const d of o.districtDoors || []) if (d.target === z.id && d.spawn) out.push({x: d.spawn.x, y: d.spawn.y});
    }
    return out.filter(s => walk(z, s.x, s.y));
  }
  function reach(z, starts) {
    const seenT = new Set();
    for (const s of starts) {
      const k0 = s.x + ',' + s.y; if (seenT.has(k0)) continue; seenT.add(k0); const q = [s];
      for (let i = 0; i < q.length; i++) for (const [dx, dy] of D4) {
        const x = q[i].x + dx, y = q[i].y + dy, k = x + ',' + y;
        if (seenT.has(k) || !walk(z, x, y)) continue;
        seenT.add(k); if (!gateDestination(z, x, y) && !doorAt(z, x, y)) q.push({x, y});
      }
    }
    return seenT;
  }
  const CARVE = {'#': 3, 'R': 2, 'T': 2, 'F': 2, 'W': 3, 'B': 3, 'C': 3, '~': 4};
  const setTile = (z, x, y, c) => { z.grid[y] = z.grid[y].slice(0, x) + c + z.grid[y].slice(x + 1); };
  function relocatable(z, d, special) {
    const t = zoneOf(d.target); if (!t) return false;
    if (special) return /^temple_/.test(d.target) || d.target === 'library_alexandria';
    if (d.fixedEntrance) return false;
    if (/^room_/.test(d.target)) return false;
    return true;
  }
  function wantSide(d) {
    if (d.edgeSide) return d.edgeSide;
    const m = String(d.title || d.label || '').match(/北|南|東|西/);
    return m ? {北: 'up', 南: 'down', 東: 'right', 西: 'left'}[m[0]] : null;
  }
  function moveDoorsToEdges(z) {
    if (z.monumentSite || z.templeModel || z.indoor || (z.connectingRoute && !z.allowEdgeDoors) || z.isSeaVoyage || z.pharosSite) return 0;
    const list = [...(z.districtDoors || []).filter(d => relocatable(z, d, false)), ...(z.specialDoors || []).filter(d => relocatable(z, d, true))]
      .filter(d => !(d.x === 0 || d.y === 0 || d.x === GRID_W - 1 || d.y === GRID_H - 1));
    if (!list.length) return 0;
    const starts = startsOf(z); if (!starts.length) return 0;
    // connect every doorway to the main walkable floor (not to a cut-off pocket)
    const mainFloor = z.archaeologyRevision && typeof archaeologicalMainFloor === 'function' ? archaeologicalMainFloor(z) : null;
    const R = mainFloor && mainFloor.length > 8 ? new Set(mainFloor.map(p => p.x + ',' + p.y)) : reach(z, starts), occupied = new Set();
    for (const n of z.npcs || []) occupied.add(n.x + ',' + n.y);
    for (const f of z.furniture || []) occupied.add(f.x + ',' + f.y);
    for (const l of z.landmarks || []) occupied.add(l.x + ',' + l.y);
    for (const d of [...(z.districtDoors || []), ...(z.specialDoors || [])]) occupied.add(d.x + ',' + d.y);
    for (const d of [z.innDoor, z.houseDoor]) if (d) occupied.add(d.x + ',' + d.y);
    const used = [];
    for (let y = 0; y < GRID_H; y++) for (let x = 0; x < GRID_W; x++) if ('^v<>'.includes(z.grid[y][x])) used.push({x, y});
    for (const s of starts) occupied.add(s.x + ',' + s.y);
    const border = [];
    for (let x = 1; x < GRID_W - 1; x++) { border.push({x, y: 0, v: [0, 1]}); border.push({x, y: GRID_H - 1, v: [0, -1]}); }
    for (let y = 1; y < GRID_H - 1; y++) { border.push({x: 0, y, v: [1, 0]}); border.push({x: GRID_W - 1, y, v: [-1, 0]}); }
    const rank = d => { const t = zoneOf(d.target); return t && (t.monumentSite || t.templeModel) ? 0 : /^temple_|library_alexandria|oracle|library_hall/.test(d.target) ? 1 : t && t.connectingRoute ? 3 : 2; };
    const edgeDist = d => Math.min(d.x, d.y, GRID_W - 1 - d.x, GRID_H - 1 - d.y);
    list.sort((a, b) => rank(a) - rank(b) || edgeDist(a) - edgeDist(b));
    let moved = 0;
    for (const d of list) {
      let best = null;
      for (const e of border) {
        if (used.some(u => Math.abs(u.x - e.x) + Math.abs(u.y - e.y) <= 1)) continue;
        if ('^v<>'.includes(z.grid[e.y][e.x]) || occupied.has(e.x + ',' + e.y)) continue;
        const path = []; let cost = 0, ok = false, end = null;
        for (let k = 0; k <= 6; k++) {
          const x = e.x + e.v[0] * k, y = e.y + e.v[1] * k, key = x + ',' + y, c = z.grid[y]?.[x];
          if (c === undefined) break;
          if (k > 0 && R.has(key) && walk(z, x, y) && !doorAt(z, x, y) && !gateDestination(z, x, y)) { ok = true; end = {x, y}; break; }
          if (occupied.has(key) || 'LHM^v<>'.includes(c)) break;
          if (!walk(z, x, y) && CARVE[c] === undefined) break;
          cost += walk(z, x, y) ? 0 : CARVE[c];
          path.push({x, y, c});
        }
        if (!ok || !path.length) continue;
        const side = e.y === 0 ? 'up' : e.y === GRID_H - 1 ? 'down' : e.x === 0 ? 'left' : 'right', want = wantSide(d);
        const score = cost + .55 * (Math.abs(e.x - d.x) + Math.abs(e.y - d.y)) + .25 * path.length + (want && want !== side ? (d.edgeSide ? 40 : 8) : 0);
        if (!best || score < best.score) best = {e, path, score, end};
      }
      if (!best) continue;
      const ox = d.x, oy = d.y;
      for (const p of best.path) if (!walk(z, p.x, p.y) || (p.x === best.e.x && p.y === best.e.y)) setTile(z, p.x, p.y, p.c === '~' || p.c === '=' ? '=' : ':');
      d.x = best.e.x; d.y = best.e.y; d.edgeGate = true;
      // arrive on the first dry tile inside the doorway (not on a bridge over the water)
      const inward = best.path.slice(1).find(p => p.c !== '~' && p.c !== '=') || best.end || best.path[1] || {x: best.e.x + best.e.v[0], y: best.e.y + best.e.v[1]};
      used.push({x: d.x, y: d.y}); occupied.add(d.x + ',' + d.y); occupied.delete(ox + ',' + oy);
      for (const p of best.path) occupied.add(p.x + ',' + p.y);
      for (const o of [...Object.values(OVERWORLD_ZONES), ...Object.values(INTERIOR_ZONES)]) {
        for (const ex of Object.values(o.exits || {})) if (ex && ex.target === z.id && ex.x === ox && ex.y === oy) { ex.x = inward.x; ex.y = inward.y; }
        for (const dd of o.districtDoors || []) if (dd.target === z.id && dd.spawn && dd.spawn.x === ox && dd.spawn.y === oy) dd.spawn = {x: inward.x, y: inward.y};
      }
      moved++;
    }
    if (moved && typeof z.hint === 'string' && !z.hint.includes('街の縁の「門」')) z.hint = '名所・神殿・街道への出入口は、街の縁の「門」の印にあります。歩いて入ると、そのまま進めます。' + z.hint;
    return moved;
  }

  // ------------------------------------------------------------ hooks
  function install() {
    // walking onto a doorway enters it; a clear line of sight to an opponent starts a debate
    const prevMove = movePlayer;
    movePlayer = function (dir, inspectTarget) {
      const before = state.zoneId + ':' + state.px + ',' + state.py;
      const r = prevMove.apply(this, arguments);
      if (state.currentTab !== 'field' || fieldPaused() || encounterPending) return r;
      if (state.zoneId + ':' + state.px + ',' + state.py === before) return r;
      const z = getCurrentZone();
      if (before.split(':')[0] !== state.zoneId) { seen.clear(); return r; }
      if (!inspectTarget && doorAt(z, state.px, state.py)) { stopWalk(); interactWithTile(state.px, state.py); return r; }
      checkSight(z);
      return r;
    };
    const prevEnter = enterZone;
    enterZone = function () { seen.clear(); return prevEnter.apply(this, arguments); };
    // an undefeated opponent answers only with a debate
    const prevOpen = openNpcConversation;
    openNpcConversation = function (npc) {
      if (isFoe(npc)) return startFoe(npc);
      return prevOpen.apply(this, arguments);
    };
    const prevBattleTalk = openBattleConversation;
    openBattleConversation = function () {
      const b = state.battle;
      const undefeated = b && (b.mode === 'node' ? !state.clearedNodes.includes(b.nodeId) : b.trainerId ? !state.defeatedTrainers.includes(b.trainerId) : false);
      if (undefeated && b.trainerId !== 'npc_boss_mani') { if (typeof showToast === 'function') showToast('この相手と話せるのは、論戦に勝ってからです'); return false; }
      return prevBattleTalk.apply(this, arguments);
    };
    // knowledge from debates
    const prevNext = handleNextQuestion;
    handleNextQuestion = function () {
      const b = state.battle, open = b && !b.finished;
      const first = b && (b.mode === 'node' ? !state.clearedNodes.includes(b.nodeId) : b.trainerId ? !state.defeatedTrainers.includes(b.trainerId) : false);
      const r = prevNext.apply(this, arguments);
      if (open && b === state.battle && b.finished && b.outcome === 'win' && !b.kpAwarded) {
        b.kpAwarded = true;
        const pts = (b.correctInBattle || 0) + (first ? (b.mode === 'node' ? 5 : 3) : 0), k = first ? 2 : 0;
        addKnowledge(k, pts, '論戦の勝利');
        const desc = document.getElementById('battleOutcomeDesc');
        if (desc) desc.textContent += '　' + (k ? '知識 +' + k + '・' : '') + '知識ポイント +' + pts + '（会話もできるようになりました）';
        saveState();
      }
      return r;
    };
    // knowledge from conversations: every new topic counts
    const prevChoose = window.conversationChoose;
    window.conversationChoose = function (id) {
      const a = activeConversation;
      const fresh = a && !(state.dialogueChoices || []).some(c => c.person === a.descriptor.person && c.choice === id);
      const learning = !!(a && a.scene && a.scene.learning);
      const r = prevChoose.apply(this, arguments);
      if (r && fresh && a) {
        const p = learning ? 2 : 1;
        addKnowledge(1, p, null, false);
        const ch = conversationElement('conversationChange');
        if (ch) ch.textContent = (ch.textContent ? ch.textContent + ' · ' : '') + '知識 +1・知識ポイント +' + p;
        saveState();
      }
      return r;
    };
    // portraits
    const prevDesc = conversationNpcDescriptor;
    conversationNpcDescriptor = function (npc) {
      const d = prevDesc.apply(this, arguments);
      if (!d || !npc || npc.historicalBoss || npc.role === 'gym' || npc.role === 'trainer' || npc.role === 'healer') return d;
      const sex = npcSex(npc, d);
      const curResSex = d.residentPortrait ? RES_SEX[d.residentPortrait] : null;
      if (d.residentPortrait && curResSex === sex) return d;
      const curSpSex = (d.sprite || npc.sprite) === 'oasis_healer' ? 'f' : 'm';
      const needsFix = curResSex !== sex || (!d.residentPortrait && curSpSex !== sex);
      const pick = PORTRAIT_FOR[npc.id] || ((needsFix || npc.monumentPerson || npc.learning || /^(?:npc_|v15_)/.test(npc.id)) ? portraitByLook(npc, d) : null);
      if (!pick) return d;
      if (pick.res) return {...d, residentPortrait: pick.res};
      if (pick.sprite) return {...d, sprite: pick.sprite};
      return d;
    };
    // saves keep knowledge
    const prevSave = normaliseSave;
    normaliseSave = function (raw) {
      const st = prevSave.apply(this, arguments);
      const n = v => Math.max(0, Math.min(99999, Math.floor(Number(v) || 0)));
      st.knowledge = n(raw && raw.knowledge); st.knowledgePoints = n(raw && raw.knowledgePoints);
      if (Array.isArray(raw.readingHistory)) {
        const keys = raw.readingHistory.filter(key => typeof key === 'string' && key.length > 0 && key.length <= 512);
        st.readingHistory = [...new Set(keys.filter(k => !k.includes('companion:starter_')).map(k => migrateEvidenceReadingKey(k.replace('part3-reply:where:papos','part3-reply:where:carry').replace('learn_lyco_teacher_papos','learn_lyco_teacher_teachers'))))];
      }
      return st;
    };
    const prevHud = renderHUD;
    renderHUD = function () { const r = prevHud.apply(this, arguments); renderKnowledge(); return r; };
    // the book-quotation hint in debates
    const area = document.getElementById('quizQuestionText');
    if (area && !document.getElementById('bookQuoteBox')) {
      const box = document.createElement('div'); box.id = 'bookQuoteBox'; box.className = 'bookQuoteBox hidden'; area.insertAdjacentElement('afterend', box);
      const tools = document.querySelector('.battleQuestionTools'), hint = document.getElementById('questionHintBtn');
      const btn = document.createElement('button'); btn.type = 'button'; btn.id = 'bookQuoteBtn'; btn.textContent = '書物の引用';
      if (hint) hint.insertAdjacentElement('afterend', btn); else if (tools) tools.appendChild(btn);
      btn.addEventListener('click', e => { e.preventDefault(); useQuote(); });
    }
    const prevRender = renderBattleState;
    renderBattleState = function () { const r = prevRender.apply(this, arguments); renderQuote(); return r; };
  }
  function currentQuestion() { const b = state.battle; return b && !b.finished && b.questions ? b.questions[b.currentIndex] : null; }
  function useQuote() {
    const b = state.battle, q = currentQuestion(); if (!b || !q || b.answeredCurrent) return;
    b.quoteShown = b.quoteShown || {};
    if (b.quoteShown[q.id]) return;
    const cost = quoteFor(q) ? QUOTE_COST : CLUE_COST;
    if (kp() < cost) { if (typeof showToast === 'function') showToast('知識ポイントが足りません（新しい会話や史料を読んだとき、または論戦に勝ったときに増えます）'); return; }
    state.knowledgePoints = kp() - cost; b.quoteShown[q.id] = true; renderKnowledge(); renderQuote(); saveState();
  }
  function renderQuote() {
    const box = document.getElementById('bookQuoteBox'), btn = document.getElementById('bookQuoteBtn'); if (!box || !btn) return;
    const b = state.battle, q = currentQuestion();
    if (!q) { box.classList.add('hidden'); btn.disabled = true; return; }
    const qt = quoteFor(q), cost = qt ? QUOTE_COST : CLUE_COST, shown = !!(b.quoteShown && b.quoteShown[q.id]);
    btn.textContent = shown ? (qt ? '書物の引用を表示中' : '出典の手がかりを表示中') : (qt ? '書物の引用（知識P ' + cost + '）' : '出典の手がかり（知識P ' + cost + '）');
    btn.disabled = shown || b.answeredCurrent || kp() < cost;
    btn.title = qt ? 'この問いに関わる古代の書物の一節を読みます（知識ポイント ' + cost + '）' : 'この問いには引用できる古代の書物の一節が登録されていません。出典の書名と手がかりを見ます（知識ポイント ' + cost + '）';
    box.classList.toggle('hidden', !shown);
    if (!shown) { box.innerHTML = ''; return; }
    box.innerHTML = qt ? `<div class="quotationLeaf">${quotationLeaf(qt)}<div><p class="bookQuoteText">「${sanitize(qt.text)}」</p><p class="bookQuoteRef">— ${sanitize(qt.work)} ${sanitize(qt.place)}（${sanitize(qt.basis)}）</p></div></div>`
      : `<p class="bookQuoteText">出典：${sanitize(q.sourceLabel || '学術資料')}</p><p class="bookQuoteRef">手がかり：${sanitize(q.hint || '解説の資料を確かめよう。')}</p>`;
  }

  function init() {
    if (ready) return;
    let moved = 0;
    for (const z of Object.values(OVERWORLD_ZONES)) moved += moveDoorsToEdges(z);
    const alex=OVERWORLD_ZONES.alexandria;
    if(alex){
      // Place these local visits at the quays after street and NPC allocation.
      // The long-distance ferry retains its separate landing on the island.
      for(const [target,x,y,backX,backY] of [['district_alexandria_harbour',4,4,4,5],['pharos_court',10,0,10,1]]){
        const d=alex.districtDoors.find(door=>door.target===target), area=zoneOf(target);
        if(!d||!area)continue;
        const oldX=d.x,oldY=d.y;
        Object.assign(d,{x,y,fixedEntrance:true});
        if(oldY===0&&alex.grid[0][oldX]==='='&&!alex.districtDoors.some(o=>o.x===oldX&&o.y===0))setTile(alex,oldX,0,'~');
        if(y===0)setTile(alex,x,y,'=');
        if(area.exits.down?.target===alex.id)Object.assign(area.exits.down,{x:backX,y:backY});
      }
    }
    install();
    // Sync every NPC's 2D map sprite and 3D look.sex with their authoritative portrait & voice gender.
    const bespokeLooks = {
      gym_panopolis: {sex: 'f', skin: '#a47552', hair: '#251a12', hairStyle: 'bun', beard: 'none', tunic: '#cfc5b0', len: 'ankle', belt: '#5a4632', head: 'none', mantle: {style: 'shawl', color: '#7a5c44'}, props: ['flask', 'satchel']},
      teacher_alex_valentinian: {sex: 'f', skin: '#b08262', hair: '#241a14', hairStyle: 'bun', beard: 'none', tunic: '#e6dfd0', len: 'ankle', belt: '#8c6b50', head: 'none', mantle: {style: 'palla', color: '#6b3354'}, props: ['scroll']}
    };
    const allZones = [...Object.values(OVERWORLD_ZONES), ...Object.values(INTERIOR_ZONES)];
    for (const z of allZones) {
      for (const npc of (z.npcs || [])) {
        if (!npc || npc.role === 'chest' || npc.historicalBoss) continue;
        if (bespokeLooks[npc.id] && !npc.look) npc.look = bespokeLooks[npc.id];
        let d = null;
        try { d = conversationNpcDescriptor(npc, z); } catch (e) {}
        const sex = npcSex(npc, d);
        if (sex === 'f') {
          if (npc.sprite && npc.sprite !== 'oasis_healer') npc.sprite = 'oasis_healer';
          else if (!npc.sprite && npc.role !== 'gym' && npc.role !== 'trainer') npc.sprite = 'oasis_healer';
        } else if (npc.sprite === 'oasis_healer') {
          npc.sprite = /隊商|商|市|caravan|trader|market/.test(String(npc.id || '') + String(npc.name || '')) ? 'palmyra_noble' : 'pattig';
        }
        if (!npc.look) npc.look = {sex};
        else if (!npc.look.sex) npc.look.sex = sex;
      }
    }
    ready = true;
    window.FIELD_RULES_REPORT = {moved, quotes: Object.keys(QUOTES).length};
  }
  return {init, QUOTES, isFoe, addKnowledge, rewardReading, moveDoorsToEdges};
})();
function initFieldRulesWorld() { FIELD_RULES.init(); }

