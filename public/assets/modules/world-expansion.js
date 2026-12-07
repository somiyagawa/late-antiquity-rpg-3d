
/* World expansion: the wider 3rd-century world around the mission.
 * - Asia Minor (the Bithynian, Galatian and Cilician trunk road to Antioch, Aegean cities, Pontus),
 * - Upper Mesopotamia (Edessa, Nisibis, Hatra) and Seleucia beside Ctesiphon,
 * - the Phoenician coast and Hauran (Berytus, Tyre, Damascus, Apamea, Bostra),
 * - Middle Egypt and the Great Oasis (Oxyrhynchus, Hermopolis, Kharga),
 * - North Africa (Cyrene, Leptis Magna, Carthage), Nubia (Napata, Meroe), Aksum and South Arabia (Sana'a, Shibam).
 * Every gate faces the real bearing of the place it leads to. Records summarise the cited sources; people,
 * conversations and debaters are invented and say so. Runs after the sect opponents and before the field rules.
 */
const WORLD_EXPANSION = (() => {
  const W = (t) => 'https://en.wikipedia.org/wiki/' + t, UN = (n) => 'https://whc.unesco.org/en/list/' + n + '/';
  const SRC = {
    byz: {title: 'Wikipedia, Byzantium（セウェルスの包囲と再建）', url: W('Byzantium')},
    zos34: {title: 'ゾシモス『新史』1.34（Green & Chaplin 英訳, Livius）', url: 'https://www.livius.org/sources/content/zosimus/zosimus-new-history-1/zosimus-new-history-1.34'},
    zos56: {title: 'ゾシモス『新史』1.56（Green & Chaplin 英訳, Livius）', url: 'https://www.livius.org/sources/content/zosimus/zosimus-new-history-1/zosimus-new-history-1.56'},
    longinus: {title: 'Wikipedia, Cassius Longinus (philosopher)', url: W('Cassius_Longinus_(philosopher)')},
    iren24: {title: 'エイレナイオス『異端反駁』1.24（ANF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/0103124.htm'},
    celsus6: {title: 'オリゲネス『ケルソス駁論』6.24–38（ANF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/04166.htm'},
    zos35: {title: 'ゾシモス『新史』1.35（Green & Chaplin 英訳, Livius）', url: 'https://www.livius.org/sources/content/zosimus/zosimus-new-history-1/zosimus-new-history-1.35'},
    chalc: {title: 'Wikipedia, Chalcedon（ヘロドトス4.144「盲人の町」）', url: W('Chalcedon')},
    nicaea: {title: 'Wikipedia, İznik（古代ニカイアの格子状の街路）', url: W('%C4%B0znik')},
    galen: {title: 'Wikipedia, Galen（ペルガモン生まれ、アスクレピエイオン）', url: W('Galen')},
    parchment: {title: 'Wikipedia, Parchment（プリニウス『博物誌』13.70 が伝えるペルガモンの羊皮紙の由来）', url: W('Parchment')},
    pergamon: {title: 'UNESCO, Pergamon and its Multi-Layered Cultural Landscape', url: UN(1457)},
    pionius: {title: 'Wikipedia, Pionius（250年、スミュルナでの殉教）', url: W('Pionius')},
    smyrna: {title: 'Wikipedia, Smyrna（178年の地震と再建）', url: W('Smyrna')},
    celsus: {title: 'Wikipedia, Library of Celsus', url: W('Library_of_Celsus')},
    artemis: {title: 'Wikipedia, Temple of Artemis（3世紀のゴート人の襲撃）', url: W('Temple_of_Artemis')},
    ephesus: {title: 'UNESCO, Ephesus', url: UN(1018)},
    mausoleum: {title: 'Wikipedia, Mausoleum at Halicarnassus（プリニウス『博物誌』36.30–31）', url: W('Mausoleum_at_Halicarnassus')},
    halic: {title: 'Wikipedia, Halicarnassus（ヘロドトスの生地）', url: W('Halicarnassus')},
    alexAph: {title: 'Stanford Encyclopedia of Philosophy, Alexander of Aphrodisias', url: 'https://plato.stanford.edu/entries/alexander-aphrodisias/'},
    aphro: {title: 'UNESCO, Aphrodisias', url: UN(1519)},
    strabo13: {title: 'ストラボン『地理書』13.4.14（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/13D*.html'},
    eus3: {title: 'エウセビオス『教会史』3.31（NPNF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/250103.htm'},
    hierapolis: {title: 'UNESCO, Hierapolis-Pamukkale', url: UN(485)},
    resgestae: {title: 'Wikipedia, Res Gestae Divi Augusti（アンキュラの神殿の銘文）', url: W('Res_Gestae_Divi_Augusti')},
    ankaraBaths: {title: 'Wikipedia, Roman Baths of Ankara', url: W('Roman_Baths_of_Ankara')},
    firmilian: {title: 'キュプリアヌス書簡集 74（ANF）：カッパドキアのカイサレイアの司教フィルミリアノスからキュプリアヌスへ（256年）', url: 'https://www.newadvent.org/fathers/050674.htm'},
    kayseri: {title: 'Wikipedia, Kayseri（カエサレア・マザカとアルガイオス山）', url: W('Kayseri')},
    iren27: {title: 'エイレナイオス『異端反駁』1.27（ANF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/0103127.htm'},
    marcion: {title: 'Wikipedia, Marcion of Sinope', url: W('Marcion_of_Sinope')},
    diogenes: {title: 'Wikipedia, Diogenes（シノペ出身の犬儒）', url: W('Diogenes')},
    gregoryTh: {title: 'Wikipedia, Gregory Thaumaturgus（ポントスのネオカイサレイアの司教）', url: W('Gregory_Thaumaturgus')},
    tarsus: {title: 'Wikipedia, Tarsus, Mersin（使徒パウロの故郷）', url: W('Tarsus,_Mersin')},
    gates: {title: 'Wikipedia, Cilician Gates', url: W('Cilician_Gates')},
    plutPomp: {title: 'プルタルコス『ポンペイウス伝』24.5（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Pompey*.html'},
    mithras: {title: 'Wikipedia, Mithraic mysteries（位階・牛を屠るミトラス像）', url: W('Mithraic_mysteries')},
    jerome107: {title: 'ヒエロニュムス 書簡107.2（NPNF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/3001107.htm'},
    edessaChron: {title: 'Wikipedia, Chronicle of Edessa（201年の洪水の記事）', url: W('Chronicle_of_Edessa')},
    bardaisan: {title: 'Wikipedia, Bardaisan', url: W('Bardaisan')},
    possekel: {title: 'U. Possekel, “Bardaisan’s Influence on Late Antique Christianity”, Hugoye 21.1 (2018)', url: 'https://hugoye.bethmardutho.org/article/hv21n1possekel.html'},
    eus4: {title: 'エウセビオス『教会史』4.30（NPNF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/250104.htm'},
    drijvers: {title: 'H. J. W. Drijvers, “Addai und Mani. Christentum und Manichäismus im dritten Jahrhundert in Syrien”（History and Religion in Late Antique Syria, XV, pp. 171–185）', url: 'https://zenon.dainst.org/Record/000369393'},
    edessaBattle: {title: 'Wikipedia, Battle of Edessa（260年、ウァレリアヌスの捕囚）', url: W('Battle_of_Edessa')},
    nisibis: {title: 'Wikipedia, Nusaybin（古代ニシビス）', url: W('Nusaybin')},
    nisibisPeace: {title: 'Wikipedia, Peace of Nisibis (299)', url: W('Peace_of_Nisibis_(299)')},
    resaena: {title: 'Wikipedia, Battle of Resaena（243年）', url: W('Battle_of_Resaena')},
    singara: {title: 'Wikipedia, Singara', url: W('Singara')},
    hatraFall: {title: 'Wikipedia, Fall of Hatra（ケルン・マニ写本18.2–8による年代）', url: W('Fall_of_Hatra')},
    hatraEIr: {title: 'Encyclopaedia Iranica, “Shapur I”（ケルン・マニ写本の証言）', url: 'https://iranicaonline.org/articles/shapur-i'},
    hatraUN: {title: 'UNESCO, Hatra', url: UN(277)},
    seleucia: {title: 'Wikipedia, Seleucia（165年のアウィディウス・カッシウスによる破壊）', url: W('Seleucia')},
    vehArd: {title: 'トリノ発掘隊「ヴェー・アルダシールの城壁と南西街区」', url: 'https://www.centroscavitorino.it/en/siti-di-scavo/veh-ardashir-2/'},
    adda: {title: 'Werner Sundermann, “Addā”, Encyclopaedia Iranica (1983)', url: 'https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/'},
    jupDam: {title: 'Wikipedia, Temple of Jupiter, Damascus', url: W('Temple_of_Jupiter,_Damascus')},
    straight: {title: 'Wikipedia, Street Called Straight（『使徒言行録』9.11）', url: W('Street_Called_Straight')},
    lawBeirut: {title: 'Wikipedia, Law school of Beirut', url: W('Law_school_of_Beirut')},
    gregPan: {title: 'グレゴリオス・タウマトゥルゴス『オリゲネスへの感謝の辞』5（ANF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/0604.htm'},
    purple: {title: 'Wikipedia, Tyrian purple（ストラボン16.2.23ほか）', url: W('Tyrian_purple')},
    origen: {title: 'Wikipedia, Origen（晩年とテュロスでの死）', url: W('Origen')},
    porphyry: {title: 'Wikipedia, Porphyry (philosopher)', url: W('Porphyry_(philosopher)')},
    apamea: {title: 'Wikipedia, Apamea, Syria（列柱大通り、第2パルティカ軍団）', url: W('Apamea,_Syria')},
    numenius: {title: 'Stanford Encyclopedia of Philosophy, Numenius', url: 'https://plato.stanford.edu/entries/numenius/'},
    vitaPlot: {title: 'ポルピュリオス『プロティノス伝』（S. MacKenna 英訳, sacred-texts）', url: 'https://sacred-texts.com/cla/plotenn/enn001.htm'},
    hipp9: {title: 'ヒッポリュトス『全異端反駁』第9巻8章（ANF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/050109.htm'},
    bosra: {title: 'UNESCO, Ancient City of Bosra', url: UN(22)},
    eus6: {title: 'エウセビオス『教会史』6.33, 6.43（NPNF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/250106.htm'},
    eus7: {title: 'エウセビオス『教会史』7.6, 7.30（NPNF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/250107.htm'},
    eus5: {title: 'エウセビオス『教会史』5.16–18（NPNF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/250105.htm'},
    poxy1: {title: 'ボドリアン図書館所蔵 P.Oxy. I 1（両面の現物写真）', url: 'https://digital.bodleian.ox.ac.uk/objects/4faa79a7-de92-4b0e-99ce-359203cdf724/'},
    thomas: {title: 'スミソニアン国立アジア美術館『The Sayings of Jesus』展', url: 'https://asia-archive.si.edu/exhibition/the-sayings-of-jesus-logia-jesou/'},
    cyril6: {title: 'エルサレムのキュリロス『洗礼志願者のための講話』6.31（NPNF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/310106.htm'},
    poxy658: {title: 'Papyri.info, P.Oxy. IV 658（250年6月14日の供犠証明書）', url: 'https://papyri.info/hgv/20403'},
    libellus: {title: 'Wikipedia, Libellus（デキウス帝の迫害の証明書）', url: W('Libellus')},
    oxy: {title: 'オックスフォード大学オクシリンコス・パピルス研究班『The Site: Excavations and Finds』', url: 'https://oxyrhynchus.site.ox.ac.uk/site-excavations-and-finds'},
    oxyDaily: {title: 'オックスフォード大学オクシリンコス・パピルス研究班「日々の暮らし」', url: 'https://oxyrhynchus.site.ox.ac.uk/daily-life'},
    oxyFeast: {title: 'Papyri.info, P.Oxy. LXII 4339（祭宴の招待状・ギリシア語原文）', url: 'https://papyri.info/hgv/28950'},
    oxyFeastPhoto: {title: 'オックスフォード大学公開画像：祭宴の招待状（表・裏）', url: 'https://doi.org/10.25446/oxford.21178399.v1'},
    oxyLetterPhoto: {title: 'オックスフォード大学公開画像：手紙の表と宛名のある裏面', url: 'https://doi.org/10.25446/oxford.21167161.v1'},
    oxyLetter: {title: 'Papyri.info, P.Oxy. XLIII 3094（表の本文と裏の宛名・ギリシア語原文）', url: 'https://papyri.info/hgv/15973'},
    hermop: {title: 'Wikipedia, Hermopolis', url: W('Hermopolis')},
    strom6: {title: 'アレクサンドリアのクレメンス『ストロマテイス』6.4（ANF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/02106.htm'},
    eighth: {title: 'Wikipedia, Discourse on the Eighth and Ninth（ナグ・ハマディ写本第6写本）', url: W('Discourse_on_the_Eighth_and_Ninth')},
    tuna: {title:'トゥナ・エル＝ゲベル発掘調査団「遺跡の概要」',url:'https://tuna-el-gebel.com/en/site.html'},
    hibis: {title: 'E. Cruz-Uribe：ヒビス神殿の建築段階と祭祀（シカゴ大学）', url:'https://isac-assets.s3.amazonaws.com/isac-publications/saoc58.pdf#page=101'},
    tja: {title: 'Wikipedia, Tiberius Julius Alexander（ヒビス神殿の門の布告、68年）', url: W('Tiberius_Julius_Alexander')},
    bagawat: {title: 'Wikipedia, Bagawat', url: W('Bagawat')},
    kharga: {title: 'Wikipedia, Kharga Oasis', url: W('Kharga_Oasis')},
    cyrene: {title: 'UNESCO, Archaeological Site of Cyrene', url: UN(190)},
    kitos: {title: 'Wikipedia, Kitos War（115–117年の反乱とキュレネ）', url: W('Kitos_War')},
    silphium: {title: 'Wikipedia, Silphium（プリニウス『博物誌』19.39）', url: W('Silphium')},
    sabell: {title: 'Wikipedia, Sabellianism', url: W('Sabellianism')},
    praxeas: {title: 'テルトゥリアヌス『プラクセアス反論』1（ANF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/0317.htm'},
    leptis: {title: 'Wikipedia, Leptis Magna', url: W('Leptis_Magna')},
    leptisUN: {title: 'UNESCO, Archaeological Site of Leptis Magna', url: UN(183)},
    cyprian: {title: 'Wikipedia, Cyprian（250年の迫害、『背教者について』、258年の殉教）', url: W('Cyprian')},
    lapsis: {title: 'キュプリアヌス『背教者について』（ANF英訳, New Advent）', url: 'https://www.newadvent.org/fathers/050703.htm'},
    perpetua: {title: 'Wikipedia, Perpetua and Felicity', url: W('Perpetua_and_Felicity')},
    carthage: {title: 'UNESCO, Archaeological Site of Carthage', url: UN(37)},
    barkal: {title: 'Wikipedia, Jebel Barkal', url: W('Jebel_Barkal')},
    barkalAmun: {title: 'Wikipedia, Temple of Amun, Jebel Barkal', url: W('Temple_of_Amun,_Jebel_Barkal')},
    barkalUN: {title: 'UNESCO, Gebel Barkal and the Sites of the Napatan Region（ナパタ期とメロエ期：前270年〜後350年）', url: UN(1073)},
    meroeUN: {title: 'UNESCO, Archaeological Sites of the Island of Meroe', url: UN(1336)},
    meroitic: {title: 'Wikipedia, Meroitic script', url: W('Meroitic_script')},
    meroe: {title: 'Wikipedia, Meroë', url: W('Mero%C3%AB')},
    aksumK: {title: 'Wikipedia, Kingdom of Aksum（『ケファライア』77章の四大王国）', url: W('Kingdom_of_Aksum')},
    aksumCoin: {title: 'Wikipedia, Aksumite currency（エンドゥビス王の貨幣、270年ごろ）', url: W('Aksumite_currency')},
    aksumUN: {title: 'UNESCO, Aksum', url: UN(15)},
    ezana: {title: 'Wikipedia, Ezana of Axum', url: W('Ezana_of_Axum')},
    periplus: {title: 'Wikipedia, Periplus of the Erythraean Sea（アドゥリス、ムーザ）', url: W('Periplus_of_the_Erythraean_Sea')},
    dasi: {title: 'DASI（Digital Archive for the Study of pre-Islamic Arabian Inscriptions）, Ṣanʿāʾ', url: 'https://dasi.cnr.it/project/1/sites/63'},
    sanaa: {title: 'Wikipedia, Sanaa（3世紀のサバ語碑文の ṣnʿw）', url: W('Sanaa')},
    ghumdan: {title: 'Wikipedia, Ghumdan Palace', url: W('Ghumdan_Palace')},
    shibam: {title: 'Wikipedia, Shibam', url: W('Shibam')},
    shibamUN: {title: 'UNESCO Silk Roads, Old Walled City of Shibam', url: 'https://es.unesco.org/silkroad/node/573'},
    shabwa: {title: 'Wikipedia, Shabwa', url: W('Shabwa')},
    incense: {title: 'Wikipedia, Incense trade route', url: W('Incense_trade_route')},
    itin: {title: 'Wikipedia, Itinerarium Burdigalense（333年の巡礼路：ニコメディア–ニカイア–アンキュラ–タルソス–アンティオキア）', url: W('Itinerarium_Burdigalense')},
    zeugma: {title: 'Wikipedia, Zeugma (Commagene)', url: W('Zeugma_(Commagene)')},
    dodeka: {title: 'Wikipedia, Dodekaschoinos', url: W('Dodekaschoinos')},
    bayuda: {title: 'Wikipedia, Bayuda Desert', url: W('Bayuda_Desert')},
    limes: {title: 'Wikipedia, Limes Tripolitanus', url: W('Limes_Tripolitanus')},
    viaNova: {title: 'Wikipedia, Via Traiana Nova', url: W('Via_Traiana_Nova')},
    skz: (typeof MONUMENT_SITES !== 'undefined' && MONUMENT_SITES.SRC && MONUMENT_SITES.SRC.skz) || {title: 'Sasanika, Šāpūr I’s Inscription at Kaʿba-ye Zardošt（ŠKZ）', url: 'https://sites.uci.edu/sasanika/sapur-is-inscription-kaba-ye-zartost-skz'}
  };
  const SCOPE = '画面は街区・道・遺構の相対関係を縮約した探索図で、3世紀中葉の市街平面の復元ではありません。アッダーがこの町を訪れたことを示す史料はなく、旅程は創作です。';
  const ROAD_SCOPE = '長い道のりを一つの画面に縮約した街道図です。地形・人物の配置は模式表現で、古代道路の測量復元ではありません。';
  const report = {zones: [], cities: [], roads: [], records: [], people: [], opponents: [], links: []};
  let ready = false;
  const Z = (id) => OVERWORLD_ZONES[id];
  const GATE = {up: '^', down: 'v', left: '<', right: '>'};
  const IN = {up: [0, 1], down: [0, -1], left: [1, 0], right: [-1, 0]};
  const OPP = {up: 'down', down: 'up', left: 'right', right: 'left'};
  const CARVE = {'#': 3, 'R': 2, 'T': 2, 'F': 2, 'W': 3, 'B': 3, 'C': 3, 'G': 0, 'U': 0, '~': 4};
  const tile = (z, x, y) => (z.grid[y] || '')[x];
  const set = (z, x, y, c) => { z.grid[y] = z.grid[y].slice(0, x) + c + z.grid[y].slice(x + 1); };
  const walkable = (z, x, y) => x >= 0 && y >= 0 && x < GRID_W && y < GRID_H && !isBlockedTile(z, x, y) && !'^v<>'.includes(tile(z, x, y));

  // ------------------------------------------------------------ map generator for the new towns
  const PROFILES = {
    attica: {mode:'town',wall:'#d5cdb8',roof:'#ab7158',earth:'#a6a08e',stone:'#dcd9cb',accent:'#818a7a',material:4,terrain:'limestone'},
    rome: {mode:'town',wall:'#ad7861',roof:'#a66047',earth:'#979286',stone:'#c7c1af',accent:'#807b70',material:4,terrain:'limestone'},
    anatolia: {mode: 'town', wall: '#d7cfbd', roof: '#b77a52', earth: '#a39370', stone: '#dad3c3', accent: '#7f909a', material: 4, terrain: 'alluvium'},
    levant: {mode: 'town', wall: '#cbbd9f', roof: '#c9b08a', earth: '#a89a78', stone: '#d3c6aa', accent: '#7f9a7a', material: 4, terrain: 'alluvium'},
    meso: {mode: 'town', wall: '#c8b38d', roof: '#bea47b', earth: '#a8936c', stone: '#cbb994', accent: '#8a7b5c', material: 4, terrain: 'alluvium'},
    africa: {mode: 'town', wall: '#ddd0b5', roof: '#c4a27a', earth: '#b49d74', stone: '#e0d5bf', accent: '#7d9a8a', material: 4, terrain: 'alluvium'},
    nubia: {mode: 'town', wall: '#b98a62', roof: '#a5774f', earth: '#c0a07a', stone: '#c4936a', accent: '#7a6a4a', material: 4, terrain: 'alluvium'},
    arabia: {mode: 'town', wall: '#b9946b', roof: '#a98058', earth: '#c4a57c', stone: '#cdb08a', accent: '#8a6d48', material: 4, terrain: 'alluvium'}
  };
  function cityRows(L) {
    const w = GRID_W, h = GRID_H, g = Array.from({length: h}, () => Array(w).fill('.'));
    let k = 0; const rnd = () => { k++; const v = Math.sin((L.seed || 1) * 78.233 + k * 12.9898) * 43758.5453; return v - Math.floor(v); };
    const put = (x, y, c) => { if (x >= 0 && y >= 0 && x < w && y < h) g[y][x] = c; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!x || !y || x === w - 1 || y === h - 1) g[y][x] = 'R';
    for (let x = 1; x < w - 1; x++) g[5][x] = ':';
    for (let y = 1; y < h - 1; y++) g[y][7] = ':';
    const blocks = L.dense ? [[2, 1], [4, 2], [10, 1], [12, 3], [2, 7], [4, 8], [10, 7], [12, 8], [9, 3]] : [[2, 1], [10, 1], [2, 7], [10, 7], [4, 3], [11, 3], [4, 8]];
    for (const [bx, by] of (L.noBlocks ? [] : blocks)) { if (!L.dense && rnd() < .22) continue; for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) if (g[by + dy]?.[bx + dx] === '.') put(bx + dx, by + dy, '#'); }
    for (let i = 0; i < (L.green ?? 4); i++) { const x = 1 + Math.floor(rnd() * 14), y = 1 + Math.floor(rnd() * 9); if (g[y][x] === '.') put(x, y, rnd() < .5 ? 'G' : 'T'); }
    if (L.ruin) for (let i = 0; i < (L.noBlocks ? 22 : 12); i++) { const x = 1 + Math.floor(rnd() * 14), y = 1 + Math.floor(rnd() * 9); if (g[y][x] === '.' || g[y][x] === '#') put(x, y, 'R'); }
    if (L.temple) { const [tx, ty] = L.temple; for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 3; dx++) if (g[ty + dy]?.[tx + dx] !== ':') put(tx + dx, ty + dy, '#'); }
    for (const s of [].concat(L.sea || [])) {
      const side = s.side || s, wd = s.w || 3, from = s.from ?? 0, to = s.to ?? 99;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const along = side === 'left' || side === 'right' ? y : x; if (along < from || along > to) continue;
        const d = side === 'left' ? x : side === 'right' ? w - 1 - x : side === 'up' ? y : h - 1 - y;
        if (d < wd) g[y][x] = '~'; else if (d === wd && g[y][x] !== '~') g[y][x] = (g[y][x] === ':' ? ':' : 'U');
      }
    }
    if (L.river) {
      const {dir, at} = L.river;
      if (dir === 'v') for (let y = 0; y < h; y++) { put(at, y, y === 5 ? '=' : '~'); put(at + 1, y, y === 5 ? '=' : '~'); if (y > 0 && y < h - 1) { if (g[y][at - 1] !== ':') put(at - 1, y, 'U'); if (g[y][at + 2] !== ':') put(at + 2, y, 'U'); } }
      else for (let x = 0; x < w; x++) { put(x, at, x === 7 ? '=' : '~'); put(x, at + 1, x === 7 ? '=' : '~'); if (x > 0 && x < w - 1) { if (g[at - 1][x] !== ':') put(x, at - 1, 'U'); if (g[at + 2]?.[x] !== ':' && at + 2 < h - 1) put(x, at + 2, 'U'); } }
    }
    for (const [hx, hy, c] of L.marks || []) put(hx, hy, c);
    return g.map(r => r.join(''));
  }
  function voyageRows(vertical) {
    const r = Array.from({length: GRID_H}, () => Array(GRID_W).fill('~'));
    if (vertical) { for (let y = 1; y < GRID_H - 1; y++) for (let x = 6; x <= 9; x++) r[y][x] = '='; r[0][7] = '^'; r[GRID_H - 1][7] = 'v'; r[5][7] = 'F'; r[3][8] = '.'; r[7][6] = '.'; }
    else { for (let y = 3; y <= 7; y++) for (let x = 2; x < GRID_W - 2; x++) r[y][x] = '='; for (let x = 0; x < 2; x++) r[5][x] = '='; for (let x = GRID_W - 2; x < GRID_W; x++) r[5][x] = '='; r[5][0] = '<'; r[5][GRID_W - 1] = '>'; r[5][8] = 'F'; r[4][5] = '.'; r[6][11] = '.'; }
    return r.map(x => x.join(''));
  }

  // ------------------------------------------------------------ zones
  function city(def) {
    const z = makeRegionZone(def.id, def.name, def.sub, def.rows || cityRows(def.layout || {}), def.theme || 'levant');
    registerExplorationSite({id: def.id, name: def.name, ancientName: def.ancient, region: def.region, lat: def.lat, lng: def.lng, mapLabel: def.label || def.name,
      mapDx: def.dx ?? 12, mapDy: def.dy ?? -8, mapAnchor: def.anchor, mapNote: def.note || ('副探索地域。' + def.region + '。' + SCOPE), historyDesc: def.desc + ' ' + SCOPE,
      title: def.ref.title, url: def.ref.url, sourceTitle: def.ref.title, sourceUrl: def.ref.url, sources: [{title: def.ref.title, url: def.ref.url}], hasInteriors: def.hasInteriors !== false, worldExpansion: true, worldArea: def.area}, z, {...PROFILES[def.profile || 'levant'], ...(def.mode ? {mode: def.mode} : {})});
    Object.assign(z, {battleBg: def.bg || 'orient', badgeType: def.badge || '副探索地域', archaeologyCaption: '副探索 · 街区と遺構の相対関係を縮約した模式図', hint: def.desc + ' ' + SCOPE, mapUp: 0, worldExpansion: true});
    report.zones.push(z.id); report.cities.push(z.id);
    return z;
  }
  const ROAD_RECORDS = {};
  function road(def) {
    if (def.rec) ROAD_RECORDS[def.id] = def.rec;
    const rows = MONUMENT_SITES.kit.roadRows(def.kind || 'steppe', def.at, def.seed || 3, def.extra || {});
    const r = makeRegionZone(def.id, def.title, def.sub, MONUMENT_SITES.kit.rowsOk(rows), def.theme || 'desert');
    Object.assign(r, {parentCity: def.city, cityNodeId: def.city, isDistrict: true, connectingRoute: true, battleBg: def.bg || 'orient', badgeType: def.badge || '旅路・自由探索', archaeologyRevision: 16, mapUp: 0, worldExpansion: true,
      archaeologyCaption: '地域を結ぶ模式的な旅路 · 距離と道幅は縮約', hint: def.hint + ' ' + ROAD_SCOPE, geo: def.geo,
      localMap: {revision: 16, northUp: true, note: def.sub, limit: ROAD_SCOPE, features: []}});
    OVERWORLD_ZONES[def.id] = r; report.zones.push(def.id); report.roads.push(def.id);
    if (def.line) REGION_ROADS.push({label: def.title + '（模式）', coords: def.line, world: true});
    return r;
  }
  function voyage(def) {
    const r = makeRegionZone(def.id, def.title, def.sub, voyageRows(def.vertical), def.theme || 'desert');
    Object.assign(r, {parentCity: def.city, cityNodeId: def.city, isDistrict: true, connectingRoute: true, isSeaVoyage: true, battleBg: 'egypt', badgeType: def.badge || '船旅', archaeologyRevision: 16, mapUp: 0, worldExpansion: true,
      archaeologyCaption: '地域を結ぶ模式的な航路 · 船と船員は創作', hint: def.hint, geo: def.geo, localMap: {revision: 16, northUp: true, note: def.sub, limit: ROAD_SCOPE, features: []}});
    OVERWORLD_ZONES[def.id] = r; report.zones.push(def.id); report.roads.push(def.id);
    if (def.line) REGION_ROADS.push({label: def.title + '（模式）', coords: def.line, world: true});
    return r;
  }

  // ------------------------------------------------------------ gates and doorways on the true-bearing edge
  function mainFloor(z) {
    const pts = typeof archaeologicalMainFloor === 'function' ? archaeologicalMainFloor(z) : null;
    if (pts && pts.length > 6) return new Set(pts.map(p => p.x + ',' + p.y));
    const s = new Set(); for (let y = 1; y < GRID_H - 1; y++) for (let x = 1; x < GRID_W - 1; x++) if (walkable(z, x, y)) s.add(x + ',' + y); return s;
  }
  function busyCells(z) {
    const b = new Set();
    for (const o of [...(z.npcs || []), ...(z.landmarks || []), ...(z.districtDoors || []), ...(z.specialDoors || []), ...(z.furniture || []), z.innDoor, z.houseDoor].filter(Boolean)) b.add(o.x + ',' + o.y);
    return b;
  }
  function edgeList(side) {
    const out = [];
    if (side === 'up' || side === 'down') for (let x = 1; x < GRID_W - 1; x++) out.push({x, y: side === 'up' ? 0 : GRID_H - 1});
    else for (let y = 1; y < GRID_H - 1; y++) out.push({x: side === 'left' ? 0 : GRID_W - 1, y});
    return out;
  }
  // an unassigned gate already drawn on this side (roads are generated with their gates)
  function freeGate(z, side) {
    if (z.exits[side]) return null;
    return edgeList(side).find(c => tile(z, c.x, c.y) === GATE[side]) || null;
  }
  function inwardOf(z, e, side) {
    for (let k = 1; k < 7; k++) { const x = e.x + IN[side][0] * k, y = e.y + IN[side][1] * k, c = tile(z, x, y); if (c === undefined) break; if (walkable(z, x, y) && c !== '=' && c !== '~') return {x, y}; }
    for (let k = 1; k < 7; k++) { const x = e.x + IN[side][0] * k, y = e.y + IN[side][1] * k; if (walkable(z, x, y)) return {x, y}; }
    return {x: e.x + IN[side][0], y: e.y + IN[side][1]};
  }
  function openEdge(z, side, pref) {
    const R = mainFloor(z), busy = busyCells(z);
    const used = [];
    for (let y = 0; y < GRID_H; y++) for (let x = 0; x < GRID_W; x++) if ('^v<>'.includes(tile(z, x, y))) used.push({x, y});
    for (const d of [...(z.districtDoors || []), ...(z.specialDoors || [])]) if (d.x === 0 || d.y === 0 || d.x === GRID_W - 1 || d.y === GRID_H - 1) used.push(d);
    const mid = pref ?? (side === 'up' || side === 'down' ? 7 : 5);
    let best = null;
    for (const e of edgeList(side)) {
      if (used.some(u => Math.abs(u.x - e.x) + Math.abs(u.y - e.y) <= 1) || busy.has(e.x + ',' + e.y)) continue;
      const path = []; let cost = 0, ok = false;
      for (let k = 0; k <= 7; k++) {
        const x = e.x + IN[side][0] * k, y = e.y + IN[side][1] * k, key = x + ',' + y, c = tile(z, x, y);
        if (c === undefined) break;
        if (k > 0 && R.has(key) && walkable(z, x, y) && c !== '~') { ok = true; break; }
        if (busy.has(key) || 'LHM^v<>'.includes(c)) break;
        if (!walkable(z, x, y) && CARVE[c] === undefined) break;
        cost += walkable(z, x, y) ? 0 : CARVE[c];
        path.push({x, y, c});
      }
      if (!ok || !path.length) continue;
      const along = side === 'up' || side === 'down' ? e.x : e.y;
      const score = cost + .6 * Math.abs(along - mid) + .2 * path.length;
      if (!best || score < best.score) best = {e, path, score};
    }
    if (!best) throw Error('[world] no way to open the ' + side + ' edge of ' + z.id);
    for (const p of best.path) if (!walkable(z, p.x, p.y) || p === best.path[0]) set(z, p.x, p.y, p.c === '~' || p.c === '=' ? '=' : ':');
    return best.e;
  }
  function endpoint(z, side, door, pref) {
    if (!door && !z.exits[side]) {
      const g = freeGate(z, side) || openEdge(z, side, pref);
      set(z, g.x, g.y, GATE[side]);
      return {edge: g, inner: inwardOf(z, g, side), door: false};
    }
    const e = openEdge(z, side, pref);
    if (tile(z, e.x, e.y) !== '=') set(z, e.x, e.y, ':');
    return {edge: e, inner: inwardOf(z, e, side), door: true};
  }
  // join a's `aSide` to b's `bSide`; a door is used where the side already has its gate
  function link(aId, aSide, bId, bSide, o = {}) {
    const A = Z(aId), B = Z(bId);
    if (!A || !B) throw Error('[world] missing zone ' + (!A ? aId : bId));
    A.districtDoors ||= []; B.districtDoors ||= [];
    const ea = endpoint(A, aSide, o.aDoor, o.aAt), eb = endpoint(B, bSide, o.bDoor, o.bAt);
    const tie = (Z1, e1, side1, Z2, e2, title) => {
      if (!e1.door) Z1.exits[side1] = {target: Z2.id, x: e2.inner.x, y: e2.inner.y};
      else Z1.districtDoors.push({x: e1.edge.x, y: e1.edge.y, target: Z2.id, title, label: title + 'へ進む', spawn: {x: e2.inner.x, y: e2.inner.y}, edgeSide: side1, edgeGate: true, regionConnection: true, worldLink: true});
    };
    tie(A, ea, aSide, B, eb, o.aTitle || B.title);
    tie(B, eb, bSide, A, ea, o.bTitle || A.title);
    report.links.push(aId + ':' + aSide + (ea.door ? '(door)' : '') + ' ↔ ' + bId + ':' + bSide + (eb.door ? '(door)' : ''));
  }

  // ------------------------------------------------------------ content helpers
  const spot = (z, pref) => (typeof LEARNING_DIALOGUES !== 'undefined' && LEARNING_DIALOGUES.findSpot ? LEARNING_DIALOGUES.findSpot(z, pref) : null) || {x: pref[0], y: pref[1]};
  let deferred = null;
  function rec(z, key, pref, title, desc, src, period, model, more) {
    if (deferred) { deferred.push(() => rec(z, key, pref, title, desc, src, period, model, more)); return z.id + '_' + key; }
    const p = spot(z, pref), id = z.id + '_' + key;
    regionRecord(z, id, p.x, p.y, title, desc, src, period, model || 'archive', more ? {sources: more} : {});
    report.records.push(id); return id;
  }
  function person(z, key, name, sprite, pref, opening, choices) {
    if (deferred) { deferred.push(() => person(z, key, name, sprite, pref, opening, choices)); return null; }
    const p = regionPerson(z, 'npc_w_' + z.id + '_' + key, name, sprite, pref, opening, choices);
    if (p) { p.quarterResident = true; report.people.push(p.id); }
    return p;
  }
  const look = (o) => ({sex: 'm', skin: '#a47a58', hair: '#3b2a1e', hairStyle: 'short', beard: 'short', tunic: '#e2d8c2', len: 'ankle', belt: '#8c7a5a', head: 'none', mantle: {style: 'shawl', color: '#cbbd9f'}, ...o});
  function debater(z, def, pref) {
    const at = spot(z, pref);
    MONUMENT_SITES.challenger({rank: 'II', level: 18, playerType: '伝承', portrait: 'scholar', sprite: 'greek_philosopher', ...def,
      questions: MONUMENT_SITES.qs(def.qs)}, z, [at.x, at.y]);
    report.opponents.push('npc_' + def.id);
  }
  const QUOTES = {};
  const T = {eus: 'エウセビオス『教会史』', npnf: 'NPNF英訳（New Advent）からの日本語訳', anf: 'ANF英訳（New Advent）からの日本語訳'};

  // ================================================================= Asia Minor
  function buildAthensAndRome() {
    const refs={
      parthenon:{title:'アクロポリス博物館「パルテノン展示室」',url:'https://www.theacropolismuseum.gr/en/exhibit-halls/parthenon-gallery'},
      athena:{title:'パウサニアス『ギリシア案内記』1.24.5–7（ウプサラ大学）',url:'https://periegesis.abm.uu.se/en/reports.php?reportid=24'},
      copy:{title:'アテネ国立考古学博物館「古典期の彫刻」ヴァルヴァケイオンのアテナ（129番）',url:'https://www.namuseum.gr/en/collection/klasiki-periodos-2/'},
      agora:{title:'アテネ・アメリカ古典学研究所「アテネのアゴラ発掘」',url:'https://www.ascsa.edu.gr/excavations/athenian-agora/about-the-excavations'},
      era:{title:'アテネ・アメリカ古典学研究所「アゴラ年表」',url:'https://www.ascsa.edu.gr/excavations/athenian-agora/about-the-excavations/agorahistory'},
      stoa:{title:'アテネ・アゴラ発掘隊「アッタロスのストアの東側街区」',url:'https://www.ascsa.edu.gr/publications/book/?i=9780876612279'},
      palatine:{title:'コロッセオ考古学公園「ドムス・ティベリアナ」',url:'https://colosseo.it/en/area/domus-tiberiana/'},
      propylon:{title:'アクロポリス修復事業団「前門」',url:'https://www.ysma.gr/en/monuments/propylaia/'},
      circuit:{title:'アクロポリス修復事業団「周壁と岩山の造成」',url:'https://www.ysma.gr/en/monuments/circuit-walls/'},
      processional:{title:'アテネ・アゴラ発掘隊のパンアテナイア街道調査',url:'https://www.ascsa.edu.gr/uploads/media/hesperia/148377.pdf'},
      piazza:{title:'コロッセオ考古学公園「円形闘技場周囲の敷石」',url:'https://colosseo.it/en/restauri/colosseum/restoration-of-the-floor-surfaces-in-piazza-del-colosseo/'},
      cavea:{title:'コロッセオ考古学公園「観客席と上層回廊」',url:'https://colosseo.it/en/marvels/the-cavea-of-the-colosseum-and-the-belvedere-terrace/'},
      basilica:{title:'コロッセオ考古学公園「バシリカ・ユリアの建築」',url:'https://colosseo.it/sito/wp-content/uploads/2019/06/Basilica-Giulia-Larchitettura.pdf'},
      piraeus:{title:'パウサニアス『ギリシア案内記』1.1（ウプサラ大学）',url:'https://periegesis.abm.uu.se/en/reports.php?reportid=1'},
      pantheon:{title:'イタリア文化省ローマ国立博物館局「パンテオン」',url:'https://direzionemuseiroma.cultura.gov.it/pantheon/'},
      arch:{title:'コロッセオ考古学公園「セプティミウス・セウェルスの凱旋門」',url:'https://colosseo.it/evento/l-arco-di-settimio-severo-si-racconta-il-cantiere-di-manutenzione-straordinaria/'},
      inscription:{title:'サー・ジョン・ソーン博物館「セウェルス凱旋門の碑文」CIL VI 1033',url:'https://collections.soane.org/OBJECT5581'},
      portus:{title:'オスティア・アンティカ考古学公園「クラウディウスとトラヤヌスの港」',url:'https://ostiaantica.cultura.gov.it/en/sites/imperial-harbours-of-claudius-and-trajan/'}
    };
    const athens=city({id:'w_athens',name:'アテネ',ancient:'Ἀθῆναι / Athenae（アテナイ）',region:'アカイア属州・アッティカ',area:'地中海',lat:37.9715,lng:23.7267,profile:'attica',theme:'levant',
      sub:'アゴラからアクロポリスへ',badge:'アカイア属州 · 自由探索',hasInteriors:false,ref:refs.parthenon,
      desc:'北西のアゴラから、岩の丘に立つパルテノン神殿へ。列柱に沿って東正面に回ると、奥の神室で黄金と象牙の女神像に出会えます。市街は267年のヘルール人襲撃より前の姿を想定しました。',
      note:'アレクサンドリアかエフェソスでピレウス行きの船に乗り、港の北口から市街へ。ローマ行きの船はピレウス西の桟橋から出ます。',
      rows:[
        'RRRRRRRRRRRRRRRR','R....FFFFFFFF..R','R....FFFFFFFF..R',
        'R.:..FFFFFFFF..R','R.:..FFFFFFFF..R','R.:::::::......R',
        'R...G...::::::.R','R##.....:...G..R','R##..G..:......R',
        'R.....:::......R','RRRRRRRvRRRRRRRR'
      ]});
    athens.grid[1]=athens.grid[1].slice(0,3)+'F'+athens.grid[1].slice(4);
    athens.acropolisHeight=(x,z)=>{
      const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
      const south=5.14+.12*Math.sin(x*1.43)+.048*Math.sin(x*3.60);
      const west=smooth((x-1.60)/3.26)*(1-(1-smooth((z-1.38)/1.3))*(1-smooth((x-3.48)/1.22))), east=smooth((16.05-x)/1.55);
      return 1.48*west*east*smooth((z+1.35)/1.8)*smooth((south+1.02-z)/1.02);
    };
    const cella=makeRegionZone('w_athens_cella','パルテノン神殿の神室','東の扉から、アテナ・パルテノス像の前へ',[
      'FFFFFFFFFFFFFFFF','FF............FF','FF............FF',
      'FF............FF','FF............FF','FF............FF',
      'FF............FF','FF............FF','FF............FF',
      'FFFFFF...FFFFFFF','FFFFFFFvFFFFFFFF'
    ],'levant');
    Object.assign(cella,{isDistrict:true,parentCity:athens.id,cityNodeId:athens.id,worldExpansion:true,mapUp:270,
      badgeType:'アテネ · アクロポリス',archaeologyCaption:'東の入口から神像を望む神室の断面復元',
      hint:'東の入口から列柱の奥へ歩くと、アテナ・パルテノス像を間近で調べられます。入口は画面の下です。ここから同じ扉を通って丘へ戻れます。',
      localMap:{northUp:false,revision:1,note:'入口を手前にした神室の模式図',limit:'神像と人物の縮尺・採光・彩色は探索用に補いました。',features:['女神像','東の出入口']},
      exits:{down:{target:athens.id,x:14,y:3}}});
    OVERWORLD_ZONES[cella.id]=cella;report.zones.push(cella.id);
    athens.districtDoors=[{x:13,y:3,target:cella.id,title:'東扉からアテナ像の神室に入る',label:'パルテノン神殿の神室へ',spawn:{x:7,y:8},fixedEntrance:true,regionConnection:true}];
    const piraeus=makeRegionZone('w_piraeus','ピレウス港','アテネ市街と地中海の航路が出会う港',[
      'RRRRRRR^RRRRRRRR','R..##..:..##...R','R..##..:..##...R','RU.....:......UR',
      '~~UU...:....UU~~','==UU::::::::UU==','~~UU...:....UU~~','~~~UU..:...UU~~~',
      '~~~~~UU:UUU~~~~~','~~~~~~~=~~~~~~~~','~~~~~~~=~~~~~~~~'
    ],'levant');
    Object.assign(piraeus,{parentCity:athens.id,cityNodeId:athens.id,isDistrict:true,worldExpansion:true,
      badgeType:'アテネの港',archaeologyCaption:'アテネの南西にある外港 · 航路の選択',
      hint:'北の陸路はアテネ市街へ。南の桟橋からアレクサンドリア、東の桟橋からエフェソス、西の桟橋からローマの外港ポルトゥスへ出航します。',
      detailProps:[{kind:'boat',x:4.4,y:7.8,scale:.88},{kind:'boat',x:12.7,y:7.85,scale:.89},{kind:'rope',x:8.52,y:6.91,scale:.54}]});
    OVERWORLD_ZONES[piraeus.id]=piraeus;report.zones.push(piraeus.id);
    const rome=city({id:'w_rome',name:'ローマ',ancient:'Roma',region:'イタリア・ティベリス河畔',area:'地中海',lat:41.895,lng:12.482,profile:'rome',theme:'levant',hasInteriors:false,ref:refs.pantheon,
      sub:'マルスの野とフォルム・ロマヌム',badge:'帝都 · 自由探索',
      note:'ピレウス港の西桟橋でイタリア行きの船に乗り、ポルトゥス経由で市街の南口に着きます。',
      desc:'川沿いからマルスの野へ進むと、パンテオンの正面に出ます。南東のフォルムでセウェルス帝の凱旋門をくぐる道をたどると、東の谷にフラウィウス円形闘技場が見えます。',
      rows:[
        '~~URRRRRRRRRRRRR','~~U.:::::::....R','~~U.::::::..##.R',
        '~~U.FFFF::..##.R','~~U.FFFF::.....R','~~U.FFFF::::::.R',
        '~~U.FFFF::::::.R','~~U.....::FFF::R','~~U.....:::::::R',
        '~~U...::::::...R','~~URRRRvRRRRRRRR'
      ]});
    // Fields occupy the exact surveyed parts of each compressed plan. These
    // records are fixed to the geometry rather than distributed like NPCs.
    function monument(zone,key,x,y,title,desc,ref,period,model,sources) {
      const id=zone.id+'_'+key;regionRecord(zone,id,x,y,title,desc,ref,period,model,{sources});report.records.push(id);
    }
    monument(athens,'west_ascent',3,2,'パンアテナイア街道とアクロポリスの前門',
      'アゴラを横切る道は、下手では踏み固めた砂利道。広場の東を二階建てのアッタロスのストアが縁取る。岩山の西の登り口では、石を敷いた斜面と石段の先に前門の柱が並ぶ。南側の周壁は斜面を支え、頂上に神殿を建てる平場を広げた。街路と坂の距離は探索用に縮めている。',refs.propylon,'古典期の前門・ローマ期の参道','athensWestAscent',[refs.propylon,refs.circuit,refs.processional,refs.stoa]);
    monument(rome,'amphitheatre',14,8,'聖道の先に立つフラウィウス円形闘技場',
      'フォルムの石敷きの広場を東へ抜けると、谷に楕円形の円形闘技場が立つ。広場の南では、パラティヌス丘の宮殿を支えるアーチが斜面に重なる。闘技場の外ではトラヴェルティーノの敷石が周囲をめぐり、観客は番号のあるアーチを通って決められた席へ向かった。下から三段のアーチ、その上の小窓、内部の階段状の客席を見比べよう。フォルムと闘技場の間の街路は短縮した。',refs.piazza,'1世紀の建築・3世紀中葉の市街','romeAmphitheatre',[refs.piazza,refs.cavea,refs.basilica,refs.palatine]);
    monument(athens,'parthenon',13,5,'パルテノン神殿の列柱と破風',
      '短い正面には8本、長い側面には17本のドリス式の柱が並ぶ。屋根瓦までペンテリコン産大理石で造られた神殿だ。東の破風はアテナの誕生、西はアッティカをめぐるアテナとポセイドンの争いを表す。女神像を見るなら、列柱に沿って東端の扉へ。',
      refs.parthenon,'前447〜432年の建造・3世紀中葉を想定した再現','athensParthenon',[refs.parthenon,refs.athena,refs.era]);
    monument(cella,'athena',7,4,'黄金と象牙のアテナ・パルテノス像',
      '衣の深いひだは黄金に輝き、顔や腕は象牙の淡い色をしている。右の掌には翼のある勝利の女神ニケ。左側には大盾と蛇があり、胸元にはメドゥサの顔がのぞく。フェイディアスが手がけた原像は失われた。2世紀の旅行者パウサニアスが記した姿と、ローマ時代の大理石の模刻がこの復元の手掛かりとなる。',
      refs.athena,'前5世紀の原像・2世紀の記述とローマ時代の模刻','athenaParthenos',[refs.athena,refs.copy,refs.parthenon]);
    rec(athens,'agora',[2,2],'アゴラの広場とアテネのものさし',
      'アクロポリスの北西には、人が集まり、売買や裁判が行われた広場がある。発掘では公文書を刻んだ石、重さや容量の基準器、陪審員の身分票や投票用具も出土した。都市が同じ量を量り、裁きを行うための道具から、古典期に広場を使った人々の暮らしが見えてくる。',
      refs.agora,'古典期の遺物・ローマ期まで続いた広場','athensAgoraWeights',[refs.agora,refs.era]);
    monument(rome,'pantheon',6,2,'パンテオンの列柱玄関と円堂',
      '広場からは三角の破風を支える列柱が見え、その背後に巨大な円堂が続く。今に残る形は主として2世紀前半のもの。ドームの内径は約43.3メートルで、床から頂部までの高さもほぼ等しい。頂の丸い天窓を通して光が入る。正面には以前の建物を築いたアグリッパの名が残る。模型の円堂は南側の一部を切り開き、天井の格間と色大理石の床をのぞけるようにした。',
      refs.pantheon,'ローマ帝政期・2世紀の建築','romePantheon',[refs.pantheon]);
    monument(rome,'severan_arch',11,8,'フォルムのセプティミウス・セウェルス凱旋門',
      '広場の北西端に、大きな中央通路と左右の小さな通路を持つ門が立つ。203年、セプティミウス・セウェルス帝とその息子たちの時代に建てられ、パルティアとの戦いの場面が大きな浮彫に刻まれた。城壁や人々を探しながら、ローマが東方の戦争をどう語ったか眺めてみよう。',
      refs.arch,'203年建立・3世紀の記念建築','romeSeveranArch',[refs.arch,refs.inscription]);
    rec(rome,'portus',[3,8],'ポルトゥスからティベリスを上る荷',
      '海の大船は川口の北に整備された港に荷を下ろした。クラウディウスの大きな外港に、トラヤヌスは六角形の内港を加えた。倉庫のそばで小船に積み替えた荷は、川を上って都へ届いた。この川岸から港の設備を振り返ることができる。',
      refs.portus,'1〜2世紀に整備されたローマの海港','romeRiverCargo',[refs.portus]);
    person(athens,'guide','アクロポリスの石工','greek_philosopher',[4,6],'柱の溝に沿って、目を上げてごらん。',[
      ['女神像を見たい','神殿の長い側面に沿って東へ。正面に回り込んで扉を抜ければ、神室の奥の黄金の像が見える。'],
      ['西と東の破風はどう違う？','西はこの土地を争ったアテナとポセイドンの物語だ。東ではアテナが生まれる。両方を見比べるなら柱の外を歩くといい。'],
      ['ピレウスへ戻るには？','南の道を下りておいで。港では行き先ごとに桟橋が違うよ。']]);
    person(piraeus,'sailor','ピレウスの船乗り','palmyra_noble',[8,4],'出る船かい、それとも丘への道をお探しかい。',[
      ['アテネ市街へ行きたい','北の陸路を上るとアテネだ。アクロポリスに着いたら、パルテノンの東扉を探しな。'],
      ['ローマ行きの船は？','西の桟橋へ。イタリアのポルトゥスで下り、川沿いに都へ上るんだ。'],
      ['エジプトと小アジアへ戻るには？','アレクサンドリア行きなら南の桟橋。エフェソス行きなら東へおいで。']]);
    person(rome,'porter','ティベリス河岸の荷運び人','palmyra_noble',[8,8],'荷を降ろしたところだ。今なら道を教えられるよ。',[
      ['パンテオンへ行きたい','川から東へ、円い建物を回って北の広場に出ると、列柱とその上の名がよく見える。'],
      ['フォルムの門はどこ？','南東の広場へお行き。三つの通り口がある大きな門だ。小さい通り口の上まで彫り物でいっぱいだよ。'],
      ['アテネに戻りたい','南の道でポルトゥスへ出れば、ピレウスへ渡る船がある。']]);
    const plans=[
      [athens,'3世紀中葉、267年の襲撃以前を想定','丘と広場の位置関係を示す。古典期の神殿とローマ期の証言を参照した。',[refs.parthenon,refs.agora,refs.athena,refs.piraeus],[
        ['parthenon','アクロポリスのパルテノン神殿',9,3,0,'東西に長い建物の周囲を列柱が取り巻く。東側の入口は女神像を収める大きな部屋へ通じる。'],
        ['cella','東正面とアテナ像の神室',13,3,2,'入口の奥に女神の立像を据える。町と神室を分けて探索できる。'],
        ['agora','アクロポリス北西のアゴラ',2,2,1,'丘の北西側に広場が広がった。発掘された重さの基準器や裁判の道具から、その用途を知ることができる。'],
        ['harbour','ピレウスへ下る道',7,9,3,'港は市街の南西にある。丘と岸の距離を短くし、南口から港へつないだ。']]],
      [rome,'3世紀中葉の帝都','マルスの野、フォルムと河岸の距離を縮め、2世紀と3世紀の記念建築を配置した。',[refs.pantheon,refs.arch,refs.portus],[
        ['pantheon','マルスの野のパンテオン',6,4,0,'北を向いた列柱玄関の背後に、コンクリートのドームを載せた円堂が続く。'],
        ['forum','フォルム・ロマヌムの凱旋門',11,7,1,'フォルムの北西端に203年の凱旋門が建つ。パンテオンからみると南東に位置する。'],
        ['tiber','西のティベリスと港への道',2,8,2,'河口に近いポルトゥスと都の間を小船や道路が結んだ。']]]
    ];
    for(const [z,period,basis,refsList,places] of plans){
      ARCH_PLAN_DATA[z.id]={name:z.title,period,orientation:'north-up',scope:z.sub,basis,
        phaseNote:period,unknowns:['建物の間隔と港への移動を縮めました。アッダーの訪問と出会う住人は物語上の設定です。'],
        sources:refsList.map((ref,i)=>({...ref,key:'s'+i})),
        features:places.map(([id,label,x,y,i,detail])=>({id,label,x,y,evidence:id==='harbour'?'game':'observed',sourceKeys:['s'+i],detail}))};
    }
    // Round Crete and Cape Sounion before reaching Piraeus. The Italian leg
    // rounds the Peloponnese and passes the Strait of Messina.
    const sounion=[[24.13,37.53],[24.02,37.61],[23.91,37.66],[23.73,37.78],[23.68,37.87],[23.64,37.94]];
    for(const [label,coords] of [
      ['アレクサンドリアからピレウスへ',[[29.90,31.20],[29.78,31.50],[28.17,33.45],[26.85,35.55],[25.70,36.38],[24.75,37.12],...sounion]],
      ['エフェソスからピレウスへ',[[27.34,37.94],[27.18,37.94],[26.79,37.92],[26.25,37.85],[25.85,37.52],[25.22,37.37],[24.84,37.34],[24.47,37.55],...sounion]],
      ['ピレウスからポルトゥスを経てローマへ',[[23.64,37.94],[23.85,37.48],[23.20,36.39],[22.86,36.29],[22.45,36.20],[21.90,36.40],[16.21,37.85],[15.83,37.82],[15.63,37.96],[15.59,38.14],[15.65,38.25],[15.57,38.30],[14.73,39.51],[12.21,41.76],[12.48,41.89]]]
    ])REGION_ROADS.push({label:label+'（模式）',coords,world:true});
  }

  function buildAsiaMinor() {
    const byz = city({id: 'w_byzantion', name: 'ビュザンティオン', ancient: 'Byzantion / Byzantium（現イスタンブル）', region: 'ボスポロス海峡の西岸', area: '小アジアと海峡', lat: 41.008, lng: 28.977, profile: 'anatolia',
      sub: 'ボスポロス海峡と金角湾にはさまれた岬の町', layout: {seed: 11, sea: [{side: 'right', w: 3}, {side: 'up', w: 1}], green: 3},
      desc: 'ボスポロス海峡の入口、ヨーロッパ側の岬に立つ港町。2世紀末にセプティミウス・セウェルスに包囲されて城壁を失い、のちに再建された。東の渡し場から、対岸のカルケドンへ渡れます。', ref: SRC.byz, dx: -12, dy: -10, anchor: 'end'});
    rec(byz, 'severus', [4, 3], 'セウェルスの包囲と再建', 'ビュザンティオンは帝位争いで敗れたニゲルの側についたため、セプティミウス・セウェルスの軍に2年以上包囲され（193〜195/196年）、降伏後に城壁を壊されて自治を失った。のちにセウェルス自身が町を再建させ、競技場の建設も始まったと伝えられる。', SRC.byz, '2世紀末〜3世紀初頭');
    rec(byz, 'goths', [10, 8], '海峡を抜ける船団', 'ゾシモス『新史』1.34は、ウァレリアヌス帝の時代（250年代）、黒海の北の「スキュタイ人」（ゴート人など）が船団を仕立てて海峡に入り、ビュザンティオンとカルケドンのあいだを渡ってカルケドンを無抵抗で奪ったと記す。', SRC.zos34, '250年代');
    rec(byz, 'later', [3, 8], '後世の比較：コンスタンティノポリス', 'この町が「コンスタンティノポリス」として帝都に生まれ変わるのは330年、アッダーの時代のおよそ70年後である。3世紀中葉のビュザンティオンを、後の帝都の姿と重ねないこと。', SRC.byz, '後世（330年）');
    person(byz, 'fisher', '網を繕う漁師 ニコン', 'pattig', [11, 4], '海峡の流れは北から南へ速い。黒海の水が、こちらへ押し出してくるのさ。', [
      ['対岸までは遠い？', '目と鼻の先だ。カルケドンの屋根が見えるだろう。だが流れに逆らって漕ぐのは骨が折れる。'],
      ['船団の噂は本当？', '北の連中が船で降りてきたと、年寄りは震えて話す。町の壁は、あの包囲のあと、まだ元通りではないからね。'],
      ['別れを告げる', '渡し場は東だ。船頭には、潮と風を聞いてから乗るんだぞ。']]);

    const chal = city({id: 'w_chalcedon', name: 'カルケドン', ancient: 'Kalchēdōn / Chalcedon（現カドゥキョイ）', region: 'ボスポロス海峡の東岸（ビテュニア）', area: '小アジアと海峡', lat: 40.99, lng: 29.03, profile: 'anatolia',
      sub: 'ビュザンティオンの対岸、アジア側の港町', layout: {seed: 12, sea: [{side: 'left', w: 3}], green: 4},
      desc: 'ボスポロス海峡のアジア側の町。西の渡し場からビュザンティオンへ、東の道からニコメディアへ向かえます。', ref: SRC.chalc, dx: 10, dy: 12});
    rec(chal, 'blind', [5, 3], '「盲人の町」', 'ヘロドトス『歴史』4.144によれば、ペルシアの将軍メガバゾスは、カルケドンの人々がよりよい対岸（ビュザンティオンの地）を見ずにこちらへ町を建てたことから、彼らを「盲人」と呼んだという。', SRC.chalc, '前5世紀の伝承');
    rec(chal, 'goths', [11, 7], '無抵抗で奪われた町', 'ゾシモス『新史』1.34は、黒海の入口の神殿まで守備隊がいたのに、兵の一部が持ち場を離れたため、渡ってきた「スキュタイ人」がカルケドンを抵抗なく奪い、金・武器・食糧を手に入れたと記す（250年代）。', SRC.zos34, '250年代');
    person(chal, 'ferry', '渡し場の船頭 ストラトン', 'palmyra_noble', [4, 6], 'ビュザンティオンへ渡るのかい。流れは速いが、腕には自信がある。', [
      ['なぜ「盲人の町」？', '昔のペルシアの将軍の悪口さ。向こう岸のほうが港によいのに、と。……まあ、こちらには、こちらの良さがあるよ。'],
      ['東へはどう行く？', '海沿いにニコメディアへ。湾の奥の大きな町だ。そこから南へ山を越えるとニカイアだよ。']]);

    const nic = city({id: 'w_nicomedia', name: 'ニコメディア', ancient: 'Nikomēdeia / Nicomedia（現イズミット）', region: 'ビテュニア・アスタコス湾の奥', area: '小アジアと海峡', lat: 40.765, lng: 29.918, profile: 'anatolia',
      sub: '湾の奥の豊かな町', layout: {seed: 13, sea: [{side: 'down', w: 2, from: 0, to: 9}], green: 3},
      desc: 'ビテュニアの州都で、湾の最奥に位置する。西の道はカルケドンへ、南の山道はニカイアへ通じます。', ref: SRC.zos35, dx: 10, dy: -10});
    rec(nic, 'sack', [4, 3], '豊かな町の略奪', 'ゾシモス『新史』1.35は、「富の豊かさで名高い大きな町」ニコメディアに「スキュタイ人」が攻め寄せ、市民は財を持って逃げたが、残された品の多さに彼らは驚き、のちに町に火を放ったと記す（250年代後半）。', SRC.zos35, '250年代後半');
    rec(nic, 'later', [11, 7], '後世の比較：ディオクレティアヌスの居所', 'ニコメディアがディオクレティアヌス帝の居所となり、帝国東方の中心になるのは3世紀末（286年以降）のことである。303年の大迫害の勅令もこの町から出された。アッダーの時代の景観とは区別する。', SRC.itin, '後世（3世紀末〜4世紀初頭）');
    person(nic, 'merchant', '焼け跡の商人 カリトン', 'sasanian_scholar', [10, 3], '倉は焼けたが、帳簿は持って逃げた。商人は数字さえ残れば、またやり直せる。', [
      ['何があったの？', '北の船団だよ。町じゅうが山へ逃げた。戻ってみたら、柱廊が黒く焦げていた。'],
      ['南へはどう行く？', '山を越えてニカイアへ。湖のほとりの四角い町だ。そこも焼かれたと聞いたがね。']]);

    const nca = city({id: 'w_nicaea', name: 'ニカイア', ancient: 'Nikaia / Nicaea（現イズニク）', region: 'ビテュニア・アスカニア湖の東岸', area: '小アジアと海峡', lat: 40.429, lng: 29.721, profile: 'anatolia',
      sub: '湖の東岸の、格子状の街路をもつ町', layout: {seed: 14, sea: [{side: 'left', w: 3, from: 4}], green: 3},
      desc: 'アスカニア湖（イズニク湖）の東岸の町。北の山道はニコメディアへ、東の道はガラティアのアンキュラへ通じます。', ref: SRC.nicaea, dx: -12, dy: 10, anchor: 'end'});
    rec(nca, 'grid', [10, 3], '四つの門が見える町', 'ニカイアの古い市街は格子状の街路をもつ方形の町で、ストラボン『地理書』12.4.7は、体育場の中央の石から四つの門がすべて見えたと記す。画面の十字の通りは、その構成を縮約したもの。', SRC.nicaea, 'ヘレニズム期以来の町割り');
    rec(nca, 'goths', [4, 8], '焼かれたニカイア', 'ゾシモス『新史』1.35によれば、ニコメディアを荒らした「スキュタイ人」は、ニカイア、キオス、アパメイア、プルサも同じように荒らし、帰る前にニコメディアとニカイアに火を放った（250年代後半）。', SRC.zos35, '250年代後半');
    rec(nca, 'later', [11, 8], '後世の比較：325年の公会議', 'この町で、キリストと父なる神の関係をめぐる最初の全教会的な会議（第1ニカイア公会議）が開かれるのは325年。3世紀の論争（サベリオス派、サモサタのパウロスなど）は、その前史にあたる。', SRC.nicaea, '後世（325年）');
    person(nca, 'mason', '城壁を直す石工 ドロテオス', 'pattig', [9, 6], '焼けた石は脆くなる。叩いて音を聞けば、使えるかどうか分かるんだ。', [
      ['町を直しているの？', '門と壁を先に。湖の側は守りやすいが、東の門は道に開いているからね。'],
      ['東へはどう行く？', 'ガラティアの高原へ上る道だ。アンキュラまでは長い。羊飼いに道を聞きながら行くといい。']]);

    const per = city({id: 'w_pergamon', name: 'ペルガモン', ancient: 'Pergamon（現ベルガマ）', region: 'ミュシア・カイコス川の谷', area: '小アジアと海峡', lat: 39.132, lng: 27.184, profile: 'anatolia',
      sub: '丘の上の城塞と、谷のアスクレピオスの聖域', layout: {seed: 15, temple: [10, 1], green: 4},
      desc: 'アッタロス朝の旧都。丘の上の城塞と、南西の谷のアスクレピオスの聖域（アスクレピエイオン）で知られる。南の道からスミュルナへ下れます。', ref: SRC.pergamon, dx: -12, dy: -6, anchor: 'end'});
    rec(per, 'galen', [4, 3], 'ガレノスとアスクレピエイオン', '医師ガレノス（129年生まれ）はペルガモンの出身で、若い日にこの町のアスクレピエイオンで学び、のちに剣闘士の医師も務めた。病人が聖域で眠り、夢に治療の示しを受けると信じられた。', SRC.galen, '2世紀');
    rec(per, 'parchment', [11, 7], '羊皮紙の名', 'プリニウス『博物誌』13.70は、ウァロの説として、エジプトがパピルスの輸出を止めたときペルガモンで羊皮紙が作られたと伝える。英語の parchment は、ラテン語の pergamena（ペルガモンの〔紙〕）に由来する。', SRC.parchment, '伝承（ヘレニズム期）');
    person(per, 'scraper', '羊皮紙職人の娘 アンティオペ', 'oasis_healer', [9, 3], '皮を石灰に浸して、毛を落として、枠に張って削るの。薄く、でも破れないように。', [
      ['パピルスとどう違う？', '両面に書けて、折っても割れにくい。冊子にするなら、こちらのほうが丈夫よ。'],
      ['アスクレピエイオンには？', '南西の谷よ。眠りに来る病人で、いつもいっぱい。']]);

    const smy = city({id: 'w_smyrna', name: 'スミュルナ', ancient: 'Smyrna（現イズミル）', region: 'イオニア・スミュルナ湾の奥', area: '小アジアと海峡', lat: 38.419, lng: 27.139, profile: 'anatolia',
      sub: '湾に面した港と、地震のあとに建て直されたアゴラ', layout: {seed: 16, sea: [{side: 'up', w: 2, to: 9}, {side: 'left', w: 2, to: 4}], green: 3},
      desc: 'スミュルナ湾の奥の港町。178年の地震で大きな被害を受け、マルクス・アウレリウス帝の援助で再建された。北の道はペルガモンへ、南の道はエフェソスへ。', ref: SRC.smyrna, dx: -12, dy: 4, anchor: 'end'});
    rec(smy, 'pionius', [10, 3], 'ピオニオスの殉教（250年）', 'デキウス帝の迫害のさなかの250年、スミュルナの長老ピオニオスは、犠牲を捧げることを拒んで処刑された。その裁きの様子を伝える『ピオニオス殉教録』が残る。同じ迫害で、犠牲の証明書を受け取って信仰を捨てた人々も多かった。', SRC.pionius, '250年');
    rec(smy, 'quake', [4, 7], '地震と再建', '178年の地震でスミュルナは大きく崩れ、皇帝マルクス・アウレリウスの援助で再建された。現在見られるアゴラの列柱の多くは、その再建期のものである。', SRC.smyrna, '2世紀後半');
    person(smy, 'sailor', '港の水夫 テオドトス', 'palmyra_noble', [4, 3], '湾の奥は波が静かだ。だから船が集まる。', [
      ['ピオニオスを知っている？', '……町の者なら、皆知っている。犠牲を捧げれば助かったのに、と言う人もいる。わたしは、何も言えない。'],
      ['南へはどう行く？', '海沿いにエフェソスへ。アルテミスの大神殿のある町だ。']]);

    const eph = city({id: 'w_ephesus', name: 'エフェソス', ancient: 'Ephesos / Ephesus（現セルチュク近郊）', region: 'アシア州・カユストロス川の河口', area: '小アジアと海峡', lat: 37.941, lng: 27.342, profile: 'anatolia',
      sub: '港へ下る大通りと、ケルススの図書館', layout: {seed: 17, sea: [{side: 'left', w: 2}], temple: [10, 7], green: 3},
      desc: 'アシア州の最大の港湾都市。北の道はスミュルナへ、東の道はアフロディシアスへ、南の道はハリカルナッソスへ通じます。', ref: SRC.ephesus, dx: -12, dy: 6, anchor: 'end'});
    rec(eph, 'celsus', [10, 3], 'ケルススの図書館', '2世紀前半、執政官ケルススを記念して息子が建てた図書館。巻物を収めた壁がんの奥に二重の壁を設け、湿気から書物を守ったとされる。建物の正面の一部は、後世の地震ののちに再建されたもの。', SRC.celsus, '2世紀前半');
    rec(eph, 'artemis', [4, 7], 'アルテミスの大神殿', '古代の七不思議の一つに数えられたアルテミスの神殿は、町の外の平地にあった。3世紀のゴート人の襲撃で大きく損なわれたと伝えられ、その時期は260年代に置かれる。', SRC.artemis, '3世紀中葉');
    person(eph, 'silversmith', '銀細工師 デメトリオス', 'sasanian_scholar', [9, 7], '女神さまの小さな祠を銀で打つ。巡礼が買っていくんだ。昔、同じ名前の職人が騒ぎを起こしたらしいがね。', [
      ['どんな騒ぎ？', 'パウロという男の話に客を取られると言って、劇場いっぱいに人を集めたそうだ。「エフェソスのアルテミスは偉大なり」と叫んで。……二百年も前の話さ。'],
      ['神殿はどうなった？', '北の船団に荒らされた。屋根が落ちたままだ。銀の祠を買う人も、ずいぶん減ったよ。']]);

    const hal = city({id: 'w_halicarnassus', name: 'ハリカルナッソス', ancient: 'Halikarnassos（現ボドルム）', region: 'カリア・湾の奥の港', area: '小アジアと海峡', lat: 37.038, lng: 27.424, profile: 'anatolia',
      sub: 'マウソロス霊廟の町', layout: {seed: 18, sea: [{side: 'down', w: 3}], temple: [9, 1], green: 3},
      desc: 'カリアの港町。マウソロス王の霊廟（マウソレイオン）が町の中に立つ。北の道からエフェソスへ戻れます。', ref: SRC.mausoleum, dx: 12, dy: 8});
    rec(hal, 'mausoleum', [5, 3], 'マウソロスの霊廟', '前4世紀半ば、カリアの王マウソロスと妃アルテミシアのために建てられた霊廟。プリニウス『博物誌』36.30–31は、東西南北の面を四人の彫刻家が分担して飾ったと記す。のちに「マウソレウム」が壮大な墓の一般名となった。3世紀にもまだ立っていた。', SRC.mausoleum, '前4世紀の建造（3世紀には現存）');
    rec(hal, 'herodotus', [10, 7], 'ヘロドトスの生地', '『歴史』の冒頭でヘロドトスは「ハリカルナッソスのヘロドトス」と名のる。ペルシア戦争を記したこの歴史家の町で、ペルシアから来た旅人は何を思うだろうか。', SRC.halic, '前5世紀');
    person(hal, 'mason', '霊廟を見上げる石工 カリクセノス', 'pattig', [9, 4], 'あの彫刻は、もう誰にも彫れない。わたしたちは、ひびを埋めるだけだ。', [
      ['いつまで残るの？', 'さあ。地震が来るたびに、皆が空を見上げる。……千年後に、この石がどこかの城壁に使われていたとしても、わたしは驚かないね。'],
      ['北へはどう行く？', 'エフェソスへの道だ。岬をいくつも回るから、思ったより遠いよ。']]);

    const aph = city({id: 'w_aphrodisias', name: 'アフロディシアス', ancient: 'Aphrodisias（現ゲイレ）', region: 'カリア内陸・モルシノス川の谷', area: '小アジアと海峡', lat: 37.709, lng: 28.724, profile: 'anatolia',
      sub: '大理石の彫刻工房と、アフロディテの神殿', layout: {seed: 19, temple: [9, 1], green: 4},
      desc: '近くの石切場の大理石で、彫刻家の工房が栄えた町。西の道はエフェソスへ、東の道はヒエラポリスへ通じます。', ref: SRC.aphro, dx: 2, dy: 18});
    rec(aph, 'alexander', [4, 3], 'アフロディシアスのアレクサンドロス', 'この町の出身の哲学者アレクサンドロスは、セプティミウス・セウェルスとカラカラから（198〜209年のあいだに）アリストテレス哲学の講座を任された。『運命について』は二人の皇帝に献じられ、運命と人間の選択の関係を論じる。', SRC.alexAph, '3世紀初頭');
    rec(aph, 'sculpture', [10, 7], '大理石の工房', 'アフロディシアスの彫刻家たちは、近くの石切場の白や灰色の大理石を用い、帝国各地に作品と名を残した。1世紀の皇帝崇拝の施設（セバステイオン）の浮彫群も知られる。', SRC.aphro, '1〜3世紀');
    person(aph, 'apprentice', '彫刻工房の徒弟 ゼノン', 'greek_philosopher', [9, 4], '師匠は、石の中にもう像があるという。わたしには、まだ石しか見えない。', [
      ['アレクサンドロスを知っている？', '運命の本を書いた先生でしょう。すべてが決まっているなら、わたしが削りすぎたのも運命のせいになる、と言ったら叱られたよ。'],
      ['東へはどう行く？', 'ヒエラポリスへ。白い崖と温泉の町だ。']]);

    const hie = city({id: 'w_hierapolis', name: 'ヒエラポリス', ancient: 'Hierapolis（現パムッカレ）', region: 'フリュギア・リュコス川の谷', area: '小アジアと海峡', lat: 37.925, lng: 29.126, profile: 'anatolia',
      sub: '白い石灰華の崖と温泉の町', layout: {seed: 20, marks: [[1, 2, 'G'], [1, 3, 'G'], [2, 2, 'T'], [1, 7, 'G'], [2, 8, 'T']], green: 4},
      desc: '温泉の石灰が段丘をつくる、フリュギアの町。西の道はアフロディシアスへ。フリュギアの高原には「新預言」（モンタノス派）の人々もいた。', ref: SRC.hierapolis, dx: 10, dy: -8});
    rec(hie, 'plutonium', [10, 3], 'プルトニオン（冥府の門）', 'ストラボン『地理書』13.4.14は、ヒエラポリスのプルトニオンの穴から重い蒸気が出て、入った動物はすぐに死ぬが、去勢された神官ガロイだけは平気だと記す。現在は二酸化炭素の噴出と考えられている。', SRC.strabo13, '前1世紀の記述');
    rec(hie, 'philip', [4, 7], '使徒フィリポの墓', 'エウセビオス『教会史』3.31は、2世紀末のエフェソスの司教ポリュクラテスの手紙を引き、「十二使徒の一人フィリポはヒエラポリスに眠る」と伝える。', SRC.eus3, '2世紀末の証言');
    person(hie, 'bath', '湯屋の番人 エウテュケス', 'pattig', [9, 6], '湯は熱く、石は白い。体を治しに、遠くから人が来る。', [
      ['あの穴は本当に危ない？', '近づかないことだ。鳥が落ちるのを見たことがある。神官たちは平気な顔で入っていくがね。'],
      ['「新預言」の人々とは？', 'フリュギアの山の町から来る人たちだ。聖霊が直接語ると言って、断食と殉教を勧める。この町の教会とは、仲が悪い。']]);

    const ank = city({id: 'w_ankyra', name: 'アンキュラ', ancient: 'Ankyra / Ancyra（現アンカラ）', region: 'ガラティア州の州都', area: '小アジアと海峡', lat: 39.941, lng: 32.858, profile: 'anatolia',
      sub: 'アウグストゥスとローマの神殿', layout: {seed: 21, temple: [9, 1], green: 3},
      desc: 'ガラティア州の州都。高原の街道が集まる要地で、西はニカイア、北はシノペ、東はカッパドキアのカイサレイア、南はテュアナとキリキアの門を経てタルソスへ通じます。', ref: SRC.resgestae, dx: 12, dy: -6});
    rec(ank, 'resgestae', [5, 3], '神殿の壁の「業績録」', 'アンキュラのアウグストゥスとローマの神殿の壁には、初代皇帝アウグストゥスが自らの業績を記した『神君アウグストゥスの業績録』が、ラテン語とギリシア語の両方で刻まれている。最もよく残った写しで、「アンキュラの碑文（モヌメントゥム・アンキュラヌム）」と呼ばれる。', SRC.resgestae, '1世紀初頭の銘文');
    rec(ank, 'baths', [10, 7], 'ローマの浴場', 'アンキュラには、カラカラ帝の時代（3世紀初頭）に建てられたとされる大浴場の遺構が残る。高原の州都の生活を伝える。', SRC.ankaraBaths, '3世紀初頭');
    person(ank, 'soldier', '駅逓の兵士 ルフス', 'roman_centurion', [9, 4], 'ここは道の交わる町だ。皇帝の書簡も、軍の荷も、みなここを通る。', [
      ['どの道がどこへ？', '西はニカイア、北はパフラゴニアを越えてシノペ、東はカッパドキア、南はテュアナとキリキアの門だ。'],
      ['碑文は読める？', 'ラテン語のほうは少し。ギリシア語の写しもある。皇帝が自分のしたことを数え上げているのさ。']]);

    const cae = city({id: 'w_caesarea_cap', name: 'カイサレイア（カッパドキア）', label: 'カイサレイア', ancient: 'Kaisareia / Caesarea Mazaka（現カイセリ）', region: 'カッパドキア・アルガイオス山の北麓', area: '小アジアと海峡', lat: 38.722, lng: 35.487, profile: 'anatolia',
      sub: '雪をいただくアルガイオス山の麓', layout: {seed: 22, sea: [], marks: [[3, 9, 'R'], [4, 9, 'R'], [10, 9, 'R'], [11, 9, 'R'], [12, 8, 'R']], green: 3},
      desc: 'カッパドキアの中心都市。南にアルガイオス山（エルジエス山）がそびえる。西の道はアンキュラへ、南の道はテュアナとキリキアの門へ通じます。', ref: SRC.kayseri, dx: 10, dy: -10});
    rec(cae, 'firmilian', [4, 3], '司教フィルミリアノスの手紙（256年）', 'カイサレイアの司教フィルミリアノスはカルタゴのキュプリアヌスに手紙を送り、異端の洗礼を認めるローマの司教ステファノスに反対した。「聖霊のいない人々のもとで、どうして洗礼が霊的でありえようか」（書簡74.13）。', SRC.firmilian, '256年');
    rec(cae, 'shapur', [11, 4], 'シャープールに奪われた町', 'シャープール1世の碑文（ŠKZ）は、ウァレリアヌスとの戦いののちに陥れた町の中に、カッパドキアのカイサレイアを挙げる（260年ごろ）。勝者の側からの記録である。', SRC.skz, '260年ごろ');
    person(cae, 'shepherd', '山羊飼い アンドレアス', 'pattig', [9, 7], '冬は雪が深い。山から吹き下ろす風で、耳がちぎれそうになる。', [
      ['ペルシアの軍が来た？', '数年前に。町の人も大勢連れて行かれた。……東から来た人には、皆、まだ用心している。'],
      ['司教さまは？', '遠いカルタゴの司教と手紙をやりとりしているそうだ。洗礼をやり直すかどうかで、ローマと揉めているらしい。']]);

    const sin = city({id: 'w_sinope', name: 'シノペ（ポントス）', label: 'シノペ', ancient: 'Sinōpē / Sinope（現シノプ）', region: 'ポントス・黒海南岸の岬', area: '小アジアと海峡', lat: 42.026, lng: 35.151, profile: 'anatolia',
      sub: '黒海に突き出た岬の港', layout: {seed: 23, sea: [{side: 'up', w: 3}, {side: 'right', w: 2, from: 0, to: 6}], green: 3},
      desc: 'ポントス地方の黒海岸で最も重要な港。南の道はパフラゴニアを越えてアンキュラへ通じます。ポントスの内陸にはアマセイアやネオカイサレイアの町がある。', ref: SRC.marcion, dx: 12, dy: 4});
    rec(sin, 'marcion', [4, 6], 'マルキオンの故郷', 'エイレナイオス『異端反駁』1.27は「ポントスのマルキオン」が、律法と預言者の神を悪の作り手と呼び、ルカ福音書を切り詰め、パウロの手紙を切り分けたと非難する。のちの伝承は、彼をシノペの司教の子とする。3世紀にもマルキオン派の教会は各地に残っていた。', SRC.iren27, '2世紀（3世紀にも存続）', 'archive', [SRC.iren27, SRC.marcion]);
    rec(sin, 'diogenes', [11, 7], '犬儒ディオゲネス', '樽に住み、アレクサンドロス大王に「日陰をつくらないでくれ」と言ったという逸話で知られる哲学者ディオゲネスも、シノペの出身だった。', SRC.diogenes, '前4世紀');
    rec(sin, 'gregory', [10, 3], 'ポントスの奇跡を行う人', 'ポントスのネオカイサレイアでは、オリゲネスに学んだグレゴリオス（タウマトゥルゴス、「奇跡を行う人」）が3世紀中葉に司教を務めた。彼はベリュトスで法学を学ぶ途中、カエサレアでオリゲネスに出会ったと自ら記している。', SRC.gregoryTh, '3世紀中葉');
    person(sin, 'fisher', '魚を干す女 ドミティラ', 'oasis_healer', [9, 7], '黒海の魚は脂がのっている。塩をして、南の高原へ売りに行くのよ。', [
      ['マルキオンを知っている？', '昔の船主の息子でしょう。この町でも、彼の教会に通う人がいるわ。旧い聖書は要らないと言うのよ。'],
      ['南へはどう行く？', '山を越えてガングラ、それからアンキュラ。冬は雪で閉ざされるわ。']]);

    const tar = city({id: 'w_tarsus', name: 'タルソス', ancient: 'Tarsos / Tarsus', region: 'キリキア・キュドノス川の河畔', area: '小アジアと海峡', lat: 36.918, lng: 34.893, profile: 'anatolia',
      sub: 'キュドノス川が町を流れるキリキアの州都', layout: {seed: 24, river: {dir: 'v', at: 10}, green: 3},
      desc: 'キリキアの州都。北の山道はタウロス山脈のキリキアの門を越えて高原へ、東の道はイッソス湾とシリアの門を経てアンティオキアへ通じます。', ref: SRC.tarsus, dx: -12, dy: 8, anchor: 'end'});
    rec(tar, 'paul', [4, 3], '「取るに足らない町ではない」', '使徒パウロはタルソスの出身で、『使徒言行録』21.39で「わたしはキリキアのタルソスの者で、取るに足らない町の市民ではない」と名のる。', SRC.tarsus, '1世紀');
    rec(tar, 'gates', [4, 8], 'キリキアの門', '町の北、タウロス山脈を越える狭い峠が「キリキアの門」。クセノフォンの一万人の兵も、アレクサンドロス大王もここを通った。高原と地中海岸を結ぶ、ほとんど唯一の道である。', SRC.gates, '古代を通じて');
    person(tar, 'linen', '亜麻布を織る男 アテノドロス', 'pattig', [5, 6], 'キュドノスの水は冷たい。亜麻を晒すには、ちょうどいい。', [
      ['兵士が多いね。', '東の国境へ向かう軍は、みなこの町を通る。宿も酒場も、兵士でいっぱいさ。'],
      ['東へはどう行く？', 'イッソスの湾を回って、シリアの門という峠を越えるとアンティオキアだ。']]);
    return {byz, chal, nic, nca, per, smy, eph, hal, aph, hie, ank, cae, sin, tar};
  }

  // ================================================================= Upper Mesopotamia and Seleucia
  function buildMesopotamia() {
    const ede = city({id: 'w_edessa', name: 'エデッサ', ancient: 'Edessa / Urhāy（現シャンルウルファ）', region: 'オスロエネ・ダイサン川のほとり', area: '上メソポタミア', lat: 37.159, lng: 38.791, profile: 'meso', theme: 'mesopotamia',
      sub: 'ダイサン川と、シリア語の町', layout: {seed: 31, river: {dir: 'h', at: 7}, green: 3},
      desc: 'シリア語文化の中心の町。2世紀末から3世紀初めに哲学者バルダイサンがここで活躍した。西の道はユーフラテスを渡ってアンティオキアへ、東の道はレサイナを経てニシビスへ。', ref: SRC.bardaisan, dx: -6, dy: -14, anchor: 'end'});
    rec(ede, 'flood', [4, 3], '201年の洪水', '6世紀の『エデッサ年代記』は、201年の洪水が町を襲い、王の宮殿とともに「キリスト教徒の教会の神殿」も壊したと記す。教会の建物に言及する最も早い記録の一つである。', SRC.edessaChron, '201年の記事（6世紀の年代記）');
    rec(ede, 'valerian', [11, 3], '皇帝ウァレリアヌスの捕囚', 'シャープール1世の碑文（ŠKZ）は、カッラエとエデッサの向こうでウァレリアヌス帝と大きな戦いをし、皇帝を自らの手で捕らえたと記す（260年）。ローマ皇帝が敵の捕虜となった、ただ一度の出来事である。', SRC.skz, '260年', 'archive', [SRC.skz, SRC.edessaBattle]);
    rec(ede, 'addai', [10, 9], '伝説の使徒アダイと、マニの弟子アッダー', 'エデッサには、イエスの時代に使徒アダイが王アブガルを改宗させたという伝説（『アダイの教え』、5世紀の形）がある。オランダの研究者ドライヴァースは、この伝説が3世紀にマニの弟子アッダーらの宣教と競う中で形づくられたと論じた。仮説であり、定説ではない。', SRC.drijvers, '伝説は5世紀の形・3世紀の背景をめぐる仮説');
    person(ede, 'scribe', 'シリア語の写字生 バルシャバ', 'sasanian_scholar', [5, 6], 'ギリシア語の本をシリア語に移している。言葉を移すと、考えも少しずつ形を変えるんだ。', [
      ['バルダイサンを知っている？', 'わたしの祖父が、彼の歌を覚えていた。星は人を縛らない、と彼は言ったそうだ。'],
      ['東へはどう行く？', 'レサイナを経て、ニシビスへ。国境の町だ。いまはどちらの国のものか、行くたびに確かめたほうがいい。']]);

    const nis = city({id: 'w_nisibis', name: 'ニシビス', ancient: 'Nisibis / Ṣōbā（現ヌサイビン）', region: '上メソポタミア・ミュグドニオス川のほとり', area: '上メソポタミア', lat: 37.071, lng: 41.215, profile: 'meso', theme: 'mesopotamia',
      sub: 'ローマとペルシアが奪い合った国境の要塞都市', layout: {seed: 32, marks: [[1, 1, 'F'], [14, 1, 'F'], [1, 9, 'F'], [14, 9, 'F']], green: 3},
      desc: '国境の要塞都市。3世紀には何度もローマとサーサーン朝のあいだで支配者が変わった。西の道はエデッサへ、南の道はシンガラを経てハトラへ通じます。', ref: SRC.nisibis, dx: 10, dy: -8});
    rec(nis, 'border', [4, 3], '奪い合われた町', 'ニシビスは230年代末にアルダシール1世に奪われ、ゴルディアヌス3世の遠征で取り戻され、シャープール1世の時代にふたたび失われるなど、3世紀を通じて国境の最前線にあった。', SRC.nisibis, '3世紀');
    rec(nis, 'peace', [11, 7], '後世の比較：ニシビスの講和（298/299年）', 'ディオクレティアヌスの時代の講和で、ローマはティグリス川の東の地方を得て、両国の交易の場はニシビスだけに限られた（ペトロス・パトリキオスの断片）。アッダーの時代より約40年後の取り決めである。', SRC.nisibisPeace, '後世（298/299年）');
    person(nis, 'customs', '関所の書記 アブガル', 'sasanian_scholar', [9, 3], '荷を開けて。絹、胡椒、それとも本？　どちらの王の税を払うかは、今年の旗次第だ。', [
      ['いまはどちらの町？', '先月はこちら、来年はあちらかもしれない。商人は、旗より値段を見ているよ。'],
      ['南へはどう行く？', 'シンガラの軍営を過ぎて、砂漠をハトラへ。もっとも、ハトラはもう誰も住んでいないがね。']]);

    const hat = city({id: 'w_hatra', hasInteriors: false, name: 'ハトラ', ancient: 'Hatra / Ḥaṭrā', region: '上メソポタミアの砂漠・タルタル谷', area: '上メソポタミア', lat: 35.588, lng: 42.718, profile: 'meso', theme: 'mesopotamia',
      sub: '240/241年に陥落し、放棄された円形の城壁都市の廃墟', mode: 'ruin', layout: {seed: 33, ruin: true, noBlocks: true, green: 1},
      desc: '円形の城壁に囲まれたアラブの王国の都。サーサーン朝に攻め落とされてから、二度と人が住むことはなかった。北の道はシンガラを経てニシビスへ、東の道はティグリス川と小ザーブ川を渡ってカルハー（キルクーク）へ。', ref: SRC.hatraFall, dx: -12, dy: 6, anchor: 'end'});
    rec(hat, 'cmc', [4, 3], 'マニの24歳の年', 'ケルン・マニ写本（18.2–8）は、マニの24歳の年に「アルダシール王がハトラの町を服従させ、その子シャープール王が大いなる王冠を戴いた」と記す。この記事から、ハトラの陥落は240/241年に置かれ、マニの二度目の啓示の年代も決まる。', SRC.hatraFall, '240/241年', 'archive', [SRC.hatraFall, SRC.hatraEIr]);
    rec(hat, 'shamash', [10, 7], '太陽神の大神殿', 'ハトラの中心には、太陽神シャマシュを祀る大神殿の区画があった。235年のラテン語の奉献碑文は、陥落の直前にローマ軍の兵がこの町にいたことを示す。', SRC.hatraFall, '3世紀前半');
    rec(hat, 'today', [11, 3], '現代の破壊', 'ハトラの遺跡は1985年に世界遺産に登録されたが、2015年に武装組織によって破壊された。いま歩いているのは、3世紀中葉の、放棄されて20年ほどの廃墟を想像した探索図で、宿も住人もいない。', SRC.hatraUN, '現代');
    person(hat, 'shepherd', '廃墟の羊飼い ナディラ', 'oasis_healer', [9, 4], '羊は崩れた壁のあいだの草を食べる。ここに人がいたのは、わたしの母が子どもの頃まで。', [
      ['何があったの？', 'ペルシアの王が長いあいだ囲んで、とうとう門を破った。王女が城を売ったという歌もあるけれど、作り話よ。'],
      ['東へはどう行く？', 'ティグリスと小ザーブ川を渡ると、カルハーの町。渡し場の場所は、羊飼いに聞くこと。']]);

    const sel = city({id: 'w_seleucia', name: 'セレウキアとヴェー・アルダシール', label: 'セレウキア', ancient: 'Seleukeia hē epi tō Tigrei / Veh-Ardaxšīr', region: 'ティグリス川の西岸（クテシフォンの対岸）', area: '上メソポタミア', lat: 33.10, lng: 44.52, profile: 'meso', theme: 'mesopotamia',
      sub: '165年に焼かれた古い大都市と、その隣に築かれた新しい町', layout: {seed: 34, sea: [{side: 'right', w: 3}], ruin: true, green: 2},
      desc: 'ティグリス川の西岸、クテシフォンの対岸。セレウコス朝の大都市セレウキアの廃墟の隣に、アルダシール1世が新しい町ヴェー・アルダシールを築いた。東の渡し場からクテシフォンへ戻れます。', ref: SRC.vehArd, dx: -14, dy: 10, anchor: 'end'});
    rec(sel, 'sack', [4, 3], 'セレウキアの旧市街と北広場', '165年のローマ軍による焼き討ちを経て、セレウキアは衰えた。北広場の西には文書庫、東には列柱廊があった。床に残る小部屋の並びと、向かい合う柱の根元を探せる。遺構の間隔と3世紀の残存高は推定。', {title:'トリノ発掘隊「ティグリス河畔のセレウキア」',url:'https://www.centroscavitorino.it/en/siti-di-scavo/seleucia-2/'}, 'ヘレニズム・パルティア期の都市の跡');
    rec(sel, 'veh', [10, 7], 'ヴェー・アルダシール', 'アルダシール1世の新都市を囲む壁は、日干し煉瓦の短い直線をつなぎ、継ぎ目から細長い半円形の塔が張り出す。南西街区では井戸・炉・排水路も発掘された。中期イラン語の宣教史は、アッダーらがこの町から西方へ派遣されたと伝える。', SRC.vehArd, '3世紀以降の囲郭・街区', 'archive', [SRC.vehArd, SRC.adda]);
    person(sel, 'potter', '廃墟で瓦を拾う男 マハヤ', 'pattig', [9, 3], '昔の町の煉瓦は焼きがいい。新しい町の家に、こうして使うんだ。', [
      ['マニの弟子を見た？', '新しい町から、白い衣の人たちが西へ出て行ったよ。遠いエジプトまで行くのだと言っていた。'],
      ['対岸へはどう行く？', '東の渡し場から舟で。クテシフォンの王宮が、川の向こうに見えるだろう。']]);
    return {ede, nis, hat, sel};
  }

  // ================================================================= the Levant: Damascus, Berytus, Tyre, Apamea, Bostra
  function buildLevant() {
    const dam = city({id: 'w_damascus', name: 'ダマスカス', ancient: 'Damaskos / Damascus', region: 'シリア・バラダ川のオアシス', area: 'レヴァント', lat: 33.511, lng: 36.306, profile: 'levant',
      sub: 'ユピテルの神殿と「まっすぐな通り」', layout: {seed: 41, temple: [9, 1], green: 5},
      desc: 'バラダ川がつくるオアシスの町。北の道はシリアの隊商街道へ、西の道はレバノンの山を越えてベリュトスへ、南の道はハウランを経てボストラへ通じます。', ref: SRC.jupDam, dx: 10, dy: 10});
    rec(dam, 'jupiter', [11, 4], 'ユピテル・ダマスケヌスの神殿', '古い嵐の神ハダドの聖域は、ローマ時代にユピテル・ダマスケヌスの大神殿となった。広い外庭と列柱をもつこの神域の場所に、のちに教会、さらにウマイヤ・モスクが建てられた。', SRC.jupDam, 'ローマ期（1〜3世紀）');
    rec(dam, 'straight', [4, 7], '「まっすぐな通り」', '『使徒言行録』9.11で、回心したサウロ（パウロ）がとどまった家は「まっすぐな通り」にあったとされる。町を東西に貫く列柱の大通りがそれにあたる。画面の東西の通りは、その縮約である。', SRC.straight, '1世紀の記述');
    person(dam, 'merchant', '布商人 ハッダード', 'palmyra_noble', [4, 3], '北からは絹、南からは香料。ダマスカスでは、何でも手に入る。', [
      ['どの道がどこへ？', '北はシリアの街道、西は山を越えてベリュトスの港、南はボストラだ。ボストラから先は、トラヤヌス帝の新しい道が紅海まで続く。'],
      ['パウロを知っている？', '昔、この町で目を開かれたという男だろう。いまも、その家を訪ねて来る人がいるよ。']]);

    const ber = city({id: 'w_berytus', name: 'ベリュトス', ancient: 'Colonia Iulia Augusta Felix Berytus（現ベイルート）', region: 'フェニキア・海に突き出た岬', area: 'レヴァント', lat: 33.896, lng: 35.502, profile: 'levant',
      sub: 'ローマ法を学ぶ若者の集まる植民市', layout: {seed: 42, sea: [{side: 'up', w: 2}, {side: 'left', w: 2}], green: 3},
      desc: 'ローマの植民市。ラテン語のローマ法を学ぶ学校で知られた。東の道はレバノンの山を越えてダマスカスへ、南の海沿いの道はテュロスへ通じます。', ref: SRC.lawBeirut, dx: -12, dy: -6, anchor: 'end'});
    rec(ber, 'law', [10, 3], 'ローマ法の学校', '3世紀のグレゴリオス（のちのポントスの司教）は、ベリュトスを「法学の学校とされる町」と呼び、そこへ向かう途中でオリゲネスに出会ったと記す（『オリゲネスへの感謝の辞』5）。ギリシア語の東方で、ラテン語の法を学べる数少ない場所だった。', SRC.gregPan, '3世紀前半', 'archive', [SRC.gregPan, SRC.lawBeirut]);
    rec(ber, 'colony', [10, 8], 'ローマの植民市', 'ベリュトスはアウグストゥスの時代に退役兵の植民市となり、ラテン語を公用語とする町として発展した。', SRC.lawBeirut, '前1世紀以来');
    person(ber, 'student', '法学生 ドムニヌス', 'greek_philosopher', [9, 6], 'ラテン語の条文を覚えるのは大変だ。でも、法を知る者は、どの町でも食べていける。', [
      ['何を学んでいるの？', '相続と契約さ。遺言が一語違うだけで、家が二つに割れる。'],
      ['カエサレアのことを聞いた？', '友人がオリゲネスの学校へ行ってしまった。法を学ぶはずが、聖書と哲学に夢中になってね。']]);

    const tyr = city({id: 'w_tyre', name: 'テュロス', ancient: 'Tyros / Tyre（現スール）', region: 'フェニキアの島の町', area: 'レヴァント', lat: 33.271, lng: 35.196, profile: 'levant',
      sub: '貝紫の染め場と、二つの港', layout: {seed: 43, sea: [{side: 'left', w: 3}], green: 2},
      desc: 'もとは島の町で、アレクサンドロス大王の築いた土手道で陸とつながった。北の道はベリュトスへ、南の海沿いの道はプトレマイスを経てカエサレアへ通じます。', ref: SRC.purple, dx: -12, dy: 6, anchor: 'end'});
    rec(tyr, 'purple', [5, 7], '貝紫の染め場', 'テュロスは、アクキガイから採る紫の染料で名高かった。ストラボン『地理書』16.2.23は、染め場の多さが町を住みにくくするが、町を豊かにもしていると記す。', SRC.purple, '古代を通じて');
    rec(tyr, 'origen', [11, 3], 'オリゲネスの最期', 'デキウス帝の迫害で拷問を受けたオリゲネスは、その数年後（253年ごろ）に亡くなった。ヒエロニュムスらは、彼がテュロスで没し、そこに葬られたと伝える。', SRC.origen, '250年代');
    rec(tyr, 'porphyry', [11, 8], 'テュロスの少年マルコス', '新プラトン主義の哲学者ポルピュリオスは、234年ごろテュロスに生まれた。本名はマルコス（「王」の意）で、アテナイの師ロンギノスが「紫の衣の人（ポルピュリオス）」と呼び替えたという。のちに『キリスト教徒駁論』を書いた。', SRC.porphyry, '3世紀');
    person(tyr, 'dyer', '染め場の女 タビタ', 'oasis_healer', [9, 6], '鼻が慣れるまで、三日はかかるわ。この匂いで、皇帝の衣が染まるのよ。', [
      ['貝はどこで採るの？', '沖の岩場。一枚の布を染めるのに、何千もの貝がいるの。だから高いのよ。'],
      ['オリゲネスの墓は？', '教会の人たちが、どこかで祈っているわ。町の哲学者たちは、あの人をあまり好きではないみたいだけれど。']]);

    const apa = city({id: 'w_apamea', name: 'アパメイア', ancient: 'Apameia / Apamea（現カラアト・アル＝マディーク）', region: 'シリア・オロンテス川の谷', area: 'レヴァント', lat: 35.418, lng: 36.398, profile: 'levant',
      sub: '長い列柱大通りと、哲学者の町', layout: {seed: 44, river: {dir: 'v', at: 2}, green: 3},
      desc: 'オロンテス川の谷を見おろす町。帝国でも指折りの長い列柱大通りをもち、3世紀には軍団の冬営地にもなった。南の道はシリアの隊商街道へ戻ります。', ref: SRC.apamea, dx: 12, dy: 2});
    rec(apa, 'colonnade', [10, 3], '列柱大通り', 'アパメイアの南北の列柱大通りは長さ約1.85 kmで、ローマ帝国でも最大級だった。2世紀の地震のあとに建て直された。', SRC.apamea, '2世紀');
    rec(apa, 'philosophers', [10, 8], 'ヌメニオスとアメリオス', '2世紀の哲学者ヌメニオスは「アパメイアの人」と呼ばれた。プロティノスの弟子アメリオスはヌメニオスを深く敬い、師が270年に亡くなったとき、すでにシリアのアパメイアに移っていた（ポルピュリオス『プロティノス伝』2）。', SRC.numenius, '2〜3世紀', 'archive', [SRC.numenius, SRC.vitaPlot]);
    rec(apa, 'elchasai', [4, 3], 'エルカサイの書を運んだ男', 'ヒッポリュトス『全異端反駁』9.8は、アパメイアのアルキビアデスが「エルカサイの書」をローマへ持ち込んだと記す。マニが少年時代を過ごした洗礼者の共同体と同じ流れの書物である。', SRC.hipp9, '3世紀前半');
    person(apa, 'soldier', '冬営の兵士の妻 ユリア', 'oasis_healer', [9, 6], '夫の軍団は冬をここで過ごして、春になると東へ行くの。毎年、帰りを数えて待つのよ。', [
      ['どの軍団？', '第2パルティカ軍団。イタリアから来た兵士たちよ。ここで生まれた子も、もうたくさんいるわ。'],
      ['哲学者たちは？', '大通りの柱廊で議論しているわ。「一なるもの」がどうとか。夫は、腹が膨れない話だと笑うけれど。']]);

    const bos = city({id: 'w_bostra', name: 'ボストラ', ancient: 'Bostra / Nova Traiana Bostra（現ボスラ）', region: 'アラビア州の州都・ハウランの南', area: 'レヴァント', lat: 32.518, lng: 36.481, profile: 'levant',
      sub: '黒い玄武岩の町と、トラヤヌスの新道の起点', layout: {seed: 45, temple: [9, 7], green: 2},
      desc: 'アラビア州の州都で、第3キュレナイカ軍団の駐屯地。黒い玄武岩の建物が並ぶ。北の道はハウランを経てダマスカスへ、南はトラヤヌスの新道（アイラ方面）へ。', ref: SRC.bosra, dx: 12, dy: 6});
    rec(bos, 'beryllus', [4, 3], 'オリゲネスとベリュロスの対話', 'エウセビオス『教会史』6.33によれば、ボストラの司教ベリュロスは「救い主は人のあいだに住む前に固有の存在として先在せず、固有の神性をもたず、ただ父の神性が彼の内に宿る」と唱えた。招かれたオリゲネスは対話によって誤りを示し、彼を「もとの健全な考えに引き戻した」。論戦で相手を改めさせた3世紀の実例である。', SRC.eus6, '240年代', 'archive', [SRC.eus6]);
    rec(bos, 'theatre', [11, 3], '州都と劇場', 'ボストラは106年にアラビア州の州都となり、軍団が置かれた。2世紀の劇場は、のちに城塞に囲まれたため、ほぼ完全な形で残っている。', SRC.bosra, '2世紀以来');
    person(bos, 'trader', '隊商宿の主人 マリクー', 'palmyra_noble', [9, 4], '南の砂漠から香料、北からは穀物。ここで荷を積み替えるのさ。', [
      ['南の道はどこへ？', 'トラヤヌス帝の新しい道だ。フィラデルフィア、ペトラを経て、紅海のアイラまで続いている。'],
      ['オリゲネスがここに？', '前の司教さまと議論しに来たそうだ。司教さまは最後に考えを改めた、と教会の人は誇らしげに話すよ。']]);
    return {dam, ber, tyr, apa, bos};
  }

  // ================================================================= Egypt: Oxyrhynchus, Hermopolis, Kharga
  function buildTunaNecropolis() {
    const survey = {...SRC.tuna,key:'survey'};
    const inscription = {key:'inscription', title:'M. Ebeid「トゥナ・エル＝ゲベル出土のデモティック碑文六点」', url:'https://www.ifao.egnet.net/bifao/108/05/'};
    const birds = {key:'birds', title:'A. von den Driesch ほか「トゥナ・エル＝ゲベルの聖鳥」特に228頁', url:'https://www.austriaca.at/0xc1aa5572_0x0011442a.pdf#page=26'};
    const pottery = {key:'pottery', title:'F. Steinmann「トゥナ・エル＝ゲベルの土器」', url:'https://www.ibaes.de/ibaes4/steinmann/text.pdf'};
    const site = city({
      id:'w_tuna_el_gebel', name:'トゥナ・エル＝ゲベルのネクロポリス', label:'トゥナ', ancient:'トキとヒヒの安息の地（Tuna el-Gebel）',
      region:'中エジプト・ヘルモポリス西方', area:'エジプト', lat:27.738, lng:30.704, dx:-14, dy:25, anchor:'end',
      profile:'egypt', mode:'ruin', theme:'desert', bg:'egypt', hasInteriors:false, ref:survey,
      sub:'トト神の聖域と動物墓地', badge:'トゥナ · 地上',
      rows:[
        'RRRRRRRRRRRRRRRR','RR.........RR..R','R..R..........RR',
        'R......:::.....R','RR.....:::.....R','R......::::::::>',
        'R.........:....R','R....R.........R','R...........R..R',
        'RR............RR','RRRRRRRRRRRRRRRR'
      ],
      desc:'ヘルモポリスの西約10キロ、耕地が尽きるところにトト（トート）神の聖域があります。地上の参道から石段を下り、トキのミイラを納めた回廊を歩けます。',
      note:'ヘルモポリス（現アシュムネイン）の西口から陸路で到着します。聖域の石段が地下回廊の入口です。'
    });
    const galleries = makeRegionZone('w_tuna_galleries', 'トキのミイラの地下回廊', 'トゥナ・エル＝ゲベルの動物墓地', [
      'FFFFFFFFFFFFFFFF','FFFFFFFFFFFFFFFF','FFFFFFFFFFFFFFFF',
      'FFF..........FFF','FFF..........FFF','FFF..........FFF',
      'FFF..........FFF','FFF..........FFF','FFF..........FFF',
      'FFFFFF...FFFFFFF','FFFFFFFvFFFFFFFF'
    ], 'desert');
    Object.assign(galleries, {
      isDistrict:true, parentCity:site.id, cityNodeId:site.id, worldExpansion:true, mapUp:0,
      badgeType:'トゥナ · 地下', archaeologyCaption:'地下に延びる通路と埋葬室の断面図',
      hint:'奥に並ぶトキの包みと、東側に積まれた埋葬壺を調べられます。南の階段を上ると聖域の地上に戻れます。',
      localMap:{northUp:true, revision:1, note:'トキの回廊と埋葬室', limit:'複数の回廊から知られる埋葬例を、一つの断面にまとめています。', features:['トキのミイラ','埋葬壺','地上への階段']},
      exits:{down:{target:site.id, x:8, y:4}}
    });
    OVERWORLD_ZONES[galleries.id] = galleries;
    report.zones.push(galleries.id);
    site.archaeologyCaption = '聖域への参道と地下回廊の入口';
    site.districtDoors = [{x:8, y:3, target:galleries.id, title:'トキのミイラの地下回廊へ', label:'石段を下りて地下回廊へ', spawn:{x:7,y:8}, fixedEntrance:true, regionConnection:true}];
    const sanctum = '砂地の参道を進むと、動物たちの墓に下りる石段がある。古代の文書には「ヘルモポリスの西にあるトキとヒヒの安息の地」という名が残る。どちらの動物も、知恵と文字の神トトと結びついていた。遺跡の北側にこの聖域があり、神官ペトシリスら人々の墓はその南に広がる。';
    const ibises = '積み上げた壺の上に、長い首を折り、頭とくちばしを胸に寄せたトキの包みが横たわる。発掘されたプトレマイオス朝後期の支廊にも、壺がいっぱいになると最上段に直接置かれたミイラがあった。大きいものは長さ80センチほどで、金箔を貼った木のくちばしが付いていた。ここでは、その姿を手がかりに昔の埋葬を再現した。';
    const vessels = '回廊の壁に沿って、口をふさいだ土器が幾段も重なる。多くのトキは、ナイルの泥から作った壺に納められた。一つの壺にいくつもの包みが入った例もある。発掘された容器には、杯形や卵形の土器のほかに、選ばれた鳥の石棺や木棺もある。東壁の手前で、開いた壺と蓋をした壺を見比べてみよう。';
    for (const [zone,key,x,y,title,desc,ref,period,model,sources] of [
      [site,'sanctuary',9,4,'トト神の聖域と動物墓地',sanctum,survey,'末期王朝時代〜ローマ時代','tunaThothSanctuary',[survey,inscription]],
      [galleries,'ibises',7,3,'壺の上に眠るトキのミイラ',ibises,birds,'プトレマイオス朝後期の埋葬例','tunaIbisBurials',[birds,pottery]],
      [galleries,'vessels',12,5,'トキを納めた埋葬壺',vessels,pottery,'末期王朝〜プトレマイオス朝の土器と棺','tunaBurialVessels',[pottery,birds]]
    ]) {
      const id = zone.id + '_' + key;
      regionRecord(zone,id,x,y,title,desc,ref,period,model,{sources});
      report.records.push(id);
    }
    person(site,'guide','墓域の案内人','egyptian_priest',[11,6],'西の砂地をよく来たね。聖鳥の眠っている場所を訪ねるのかい。',[
      ['トキのミイラはどこに？','参道を北へ折れると石段がある。下りたら、まっすぐ奥へ。積み重ねた壺の上に、昔の人が布で包んだ鳥たちが横たわっているよ。'],
      ['壺の中にもトキがいるの？','そうだ。東の壁際に、鳥を納めた壺が並んでいる。一つの壺に、いくつも包みを納めることがあったそうだよ。'],
      ['町へ戻るには？','地上の参道を東へたどりなさい。畑の向こうがヘルモポリスだ。']
    ]);
    ARCH_PLAN_DATA[site.id] = {
      name:site.title, period:'末期王朝時代以降の聖域と3世紀中葉の旅', orientation:'north-up',
      scope:'ナイル流域から聖域に延びる参道と、その地下の動物墓地。', basis:'地上の調査と、発掘された地下回廊・容器・鳥の報告を参照しました。',
      phaseNote:'この地での祭祀は少なくとも紀元3世紀まで続きました。聖鳥を大量に埋葬する習慣は紀元1世紀のうちに終わったと考えられます。旅人が訪れるのは、それ以前の埋葬です。',
      unknowns:['複数の時期と回廊の発見を、一つの歩ける空間にまとめました。','古代にアッダーがここを歩いたという記録はなく、道順と見学場面は物語用に設けました。'],
      sources:[survey,inscription,birds,pottery],
      features:[
        {id:'approach',label:'ヘルモポリスからの参道',x:14,y:5,evidence:'reconstructed',sourceKeys:['survey'],detail:'地磁気調査で、ナイル流域から北の聖域に向かう道の跡が確かめられた。町までの約10キロをゲームでは一画面に縮めた。'},
        {id:'sanctuary',label:'トト神の聖域',x:9,y:4,evidence:'observed',sourceKeys:['survey','inscription'],detail:'共同墓地の北側に動物墓地と神域が広がる。古代の碑文は、トキとヒヒの眠る地の名を伝える。'},
        {id:'galleries',label:'トキの地下回廊',x:8,y:3,evidence:'reconstructed',sourceKeys:['birds','pottery'],detail:'回廊から枝分かれした空間に埋葬容器が幾段も積まれていた。地上の石段を下りると、古い壺とトキの包みを調べられる。'}
      ]
    };
    const town = REGION_SITES.w_hermopolis;
    REGION_ROADS.push({label:'ヘルモポリスからトゥナの聖域へ（模式）',coords:[[town.lng,town.lat],[REGION_SITES[site.id].lng,REGION_SITES[site.id].lat]]});
  }

  function buildEgypt() {
    const egyProf = typeof CITY_VISUAL_PROFILES !== 'undefined' && CITY_VISUAL_PROFILES.panopolis ? {...CITY_VISUAL_PROFILES.panopolis, mode: 'town'} : PROFILES.africa;
    PROFILES.egypt = egyProf;
    const oxy = city({id: 'w_oxyrhynchus', name: 'オクシリンコス', ancient: 'Oxyrhynchos / Pemdje（現バフナサ）', region: '中エジプト・ナイル西方のバフル・ユースフ沿い', area: 'エジプト', lat: 28.536, lng: 30.656, profile: 'egypt', theme: 'egypt', bg: 'egypt',
      sub: 'バフル・ユースフの西岸に広がる郡都', mode: 'river',
      rows: [
        'RRRRRRR^RRRRRU~~', 'W.U...#:.##..U~~', 'W.....#:...#.U~~',
        'W..:...:.....U~~', 'W.##...:..#..U~~', 'W::::::::::::::>',
        'W.FFF..:...#.U~~', 'W.FFF..:....UU~~', 'W.FFF......UU~~~',
        'W..FF..:..#.U~~~', 'RRRRRRRRRRRRU~~~'
      ],
      desc: 'バフル・ユースフはナイル川の分流。その西岸にオクシリンコス郡の中心都市がありました。南西の劇場から東の船着き場へ延びる通りを歩き、住民の書き残した文書を調べられます。北の道はナルムティス、東の渡しはナイル西岸の街道へ通じます。',
      note: '中エジプトのパピルスの出土地。ナルムティスの南にある「オクシリンコスへの道」、またはナイル西岸の街道の北西口から訪ねられます。市街図は劇場と分流の位置関係を縮約したものです。',
      ref: SRC.oxy, dx: -22, dy: 10, anchor: 'end'});
    ARCH_PLAN_DATA[oxy.id] = {
      name: 'オクシリンコス', period: 'ローマ期の市街と近現代の発掘',
      scope: '劇場の位置、東を流れる分流、西側の城壁を手がかりに、3世紀の街を歩くための配置に縮約しました。',
      basis: 'バルセロナ大学を中心とする発掘調査団の都市図と、オクスフォード大学が紹介する出土地点の図を参照しています。',
      phaseNote: '文書が書かれた時期、廃棄された時期、近代の発掘で見つかった時期はそれぞれ異なります。',
      unknowns: ['城壁の高さや、3世紀の河岸の細かな形は分かっていません。', 'ゲームの船着き場・住居・店の位置、各施設の間を歩く距離は探索のために補っています。'],
      sources: [
        {key:'city', title:'オクシリンコス考古学調査団「都市」', url:'https://www.oxirrinc.com/en/el-yacimiento/la-ciudad/'},
        {key:'wall', title:'オクシリンコス考古学調査団「城壁と街路」', url:'https://www.oxirrinc.com/en/el-yacimiento/muralla/'},
        {key:'finds', title:'オクスフォード大学「発掘と出土品」', url:'https://oxyrhynchus.site.ox.ac.uk/site-excavations-and-finds'}
      ],
      features: [
        {id:'theatre', label:'南西の劇場', x:3, y:7, evidence:'observed', sourceKeys:['city','finds'], detail:'発掘で劇場の位置と平面が知られています。舞台と客席を市街の南西に置き、ゲーム内で歩ける広さに縮めました。'},
        {id:'river', label:'東を流れるバフル・ユースフ', x:14, y:3, evidence:'observed', sourceKeys:['finds'], detail:'市街はナイル川から分かれたバフル・ユースフの西岸にあります。古代の河岸から対岸へは舟で渡りました。', geometry:{type:'line', points:[[14.5,.2],[14.5,5],[13.6,9.6]]}},
        {id:'wall', label:'西の砂漠に面した城壁', x:0, y:4, evidence:'observed', sourceKeys:['wall'], detail:'市街を囲んだ城壁は、砂漠に向いた西側でその線をたどることができます。ここでは砂漠と街を分ける位置関係を示しています。'},
        {id:'avenue', label:'劇場と河岸を結ぶ南の大通り', x:8, y:5, evidence:'reconstructed', sourceKeys:['wall'], detail:'調査団は、南の大通りが劇場から東の水路へ向かうと説明しています。道幅や脇道はゲームに合わせて補いました。', geometry:{type:'line', points:[[3,6],[5,5],[13,5]]}},
        {id:'homes', label:'住民や文書に出会う場所', x:9, y:3, evidence:'game', sourceKeys:[], detail:'旅人が文書を読み、住民と話す場所を大通りの周囲に設けました。'}
      ]
    };
    oxy.archaeologyCaption = '北が上。南西の劇場と東の分流を結ぶ大通りを縮約。住居・写字の場・渡し場の細部はゲーム用の復元。';
    oxy.detailProps = [
      {kind:'boat', x:14.24, y:4.78, scale:1.05}, {kind:'rope', x:13.18, y:5.46, scale:.66},
      {kind:'amphora', x:12.65, y:6.3, scale:.66}, {kind:'basket', x:9.32, y:2.72, scale:.62},
      {kind:'reedmat', x:8.65, y:3.22, scale:.7}, {kind:'pottery', x:6.52, y:8.68, scale:.59}
    ];
    const theatreReport = {title:'ペトリー『Tombs of the Courtiers and Oxyrhynkhos』第5章・図版XXXVIII（1925年）',url:'https://egyptartefacts.griffith.ox.ac.uk/sites/default/files/Tombs%20of%20the%20Courtiers%20report.pdf#page=20'};
    rec(oxy, 'theatre', [5,7], '半円の客席と花崗岩の柱 ― オクシリンコスの劇場',
      '客席の曲線に沿って目を動かすと、その両端の間にまっすぐな舞台が見える。舞台の両脇には螺旋階段があった。1922年にペトリーが部分的に発掘し、客席の外径をおよそ122メートルと推定した。劇場に残された赤い花崗岩の柱や石灰岩の建築部材が、かつての舞台装飾を伝えている。下の発掘図面を開いて、客席と舞台の形を見比べよう。',
      theatreReport, 'ローマ時代の劇場（発掘は1922年）', 'oxyrhynchusTheatre',
      [theatreReport,{title:'オックスフォード大学「The Site: Excavations and Finds」',url:'https://oxyrhynchus.site.ox.ac.uk/site-excavations-and-finds'}]);
    rec(oxy, 'logia', [4, 3], '「イエスの語録」の断片', 'パピルスの表から裏へギリシア語の語録が続く。これは巻物の切れ端ではなく、頁をめくる冊子の一葉だった。1897年にオクシリンコスで発見され、後にナグ・ハマディで見つかったコプト語写本と比べて『トマスによる福音書』の一部と分かった。原資料は現在オックスフォードのボドリアン図書館にある。', SRC.poxy1, '紀元200年ごろと推定される写本', 'archive', [SRC.poxy1, SRC.thomas]);
    rec(oxy, 'libellus', [7, 8], '犠牲の証明書（250年）', '父親が、息子ディオスコロスと娘ライスと一緒に、役人の前で献酒と供犠を行い、供え物を口にしたと申告している。末尾では、そのことを書き添えて証明してほしいと願い出る。デキウス帝の治世に、儀礼を行ったことを家族の名前まで挙げて記した一枚。', SRC.poxy658, '250年6月14日', 'archive', [SRC.poxy658, SRC.oxyDaily]);
    rec(oxy, 'invitation', [8, 2], 'サラピス神の宴への招待状', 'この小さな招待状にはギリシア語が四行だけ並ぶ。差出人のアンモニオスは、サラピス神殿の一室で開く宴へ相手を招いている。最後の行では、ギリシア文字の θ が二度現れる。一つ目は日付の「9日」、次は集まる刻限の「第9時」。何月か、また招かれた人の名は紙に記されていない。', SRC.oxyFeast, '紀元2〜3世紀', 'archive', [SRC.oxyFeast, SRC.oxyFeastPhoto, SRC.oxyDaily]);
    rec(oxy, 'letter', [11, 7], '神殿の門で花輪を配る人への手紙', '手紙の裏には、サラピス神殿の門の下、大きな像のそばで花輪を配るエウテュケス宛てとある。別の箇所には、神殿のアンモニオスに預ければ本人へ渡してくれるという言づてがある。人の仕事と、その人を知る別の人の名が、手紙を届ける手がかりになった。表には差出人ガイアの訴えをめぐる経緯が続く。', SRC.oxyLetter, '217〜218年ごろ', 'archive', [SRC.oxyLetter, SRC.oxyLetterPhoto, SRC.oxyDaily]);
    person(oxy, 'courier', '手紙を預かる旅人', 'palmyra_noble', [10, 8], '手紙を一通、頼まれてね。畳んだときに表に出るところに、宛名をもう一度書いてもらっているんだ。', [
      ['相手をどうやって見つけるの？', '名前を聞いたら、いつも立っている場所も尋ねるよ。神殿の門、と言われるより、門の下で花輪を配る人、と教わる方がずっと探しやすい。'],
      ['見つからなかったら？', '手紙を預けてもいい人の名を、先に聞いておくさ。預かった言葉が、違う人の手に渡っては困るからね。'],
      ['何をそんなに丁寧に結んでいるの？', '細く畳んだ手紙を紐で結んで、粘土で封をするんだ。これなら中の文を広げずに、外の宛名だけ確かめられるよ。']]);
    person(oxy, 'seller', 'パピルス売りの娘 タイス', 'oasis_healer', [9, 3], '新しいパピルスは高いの。古い帳簿の裏に書けば安くすむわ。', [
      ['ごみの山には何が？', '捨てた手紙、帳簿、本の切れ端。乾いているから、何でも残るのよ。'],
      ['証明書のことを知っている？', '……隣の家のおじさんは、役人の前で香をたいて紙をもらったの。教会には、もう来ないわ。']]);

    const her = city({id: 'w_hermopolis', name: 'ヘルモポリス（アシュムネイン）', label:'ヘルモポリス', ancient: 'Hermoupolis Megalē / Khemenu / Ϣⲙⲟⲩⲛ（現アシュムネイン）', region: '中エジプト・ナイル西岸', area: 'エジプト', lat: 27.781, lng: 30.803, profile: 'egypt', theme: 'egypt', bg: 'egypt',
      sub: 'トート神の町', layout: {seed: 52, temple: [9, 1], green: 4},
      desc: '知恵の神トートの町。ギリシア人はトートをヘルメスと同一視し、町をヘルモポリスと呼んだ。東の道からナイル西岸の街道へ戻れます。対岸にはアンティノオポリスがある。', ref: SRC.hermop, dx: -14, dy: 6, anchor: 'end'});
    rec(her, 'thoth', [5, 3], 'トートとヘルメス', 'エジプト語でこの町はクメヌ（「八の町」、原初の八柱の神々にちなむ）と呼ばれ、トート神の信仰の中心だった。コプト語の名シュムーン（Ϣⲙⲟⲩⲛ）も「八」に由来し、現在のアシュムネインに続く。', SRC.hermop, '古代を通じて');
    rec(her, 'tuna', [11, 7], 'トゥナ・エル＝ゲベルのトキ', '町の西口を出て、砂漠の縁のトゥナ・エル＝ゲベルへ。トト（トート）神の聖域に着いたら、参道の石段を下りよう。地下回廊にはトキのミイラと埋葬壺が眠っている。聖域の南には神官ペトシリスの墓もある。', SRC.tuna, '末期王朝〜ローマ期');
    person(her, 'ibis', 'トキの世話人 パヘム', 'egyptian_priest', [9, 7], 'トキは神の鳥だ。餌を欠かすと、神官に叱られる。', [
      ['トートはどんな神？', '文字と計算と月の神。書記はみな、筆を執る前にトートに祈る。'],
      ['対岸の町は？', 'アンティノオポリス。ハドリアヌス帝が、ナイルで溺れた若者を記念して建てたギリシア風の町だ。'],
      ['トキのミイラを見に行きたい','西口からトゥナの墓地へ向かうといい。聖域で参道を北に折れ、石段を下りてごらん。奥の壺の上に、布に包まれたトキたちが眠っているよ。']]);
    buildTunaNecropolis();

    const amarnaProject={title:'アマルナ・プロジェクト「Discover Amarna」',url:'https://www.amarnaproject.com/discover-amarna/'};
    const amar=city({
      id:'w_amarna', name:'アマルナ遺跡', label:'アマルナ', ancient:'Akhetaten（アケトアテン）',
      region:'中エジプト・ナイル東岸', area:'エジプト', lat:27.6480, lng:30.8992, dx:9, dy:24,
      profile:'egypt', mode:'ruin', theme:'desert', bg:'egypt', hasInteriors:false,
      sub:'ナイル東岸の砂地に眠る旧王都', badge:'古代の王都跡 · 自由探索',
      rows:[
        '~~~UR^RRRRRRRRRR','~~~G.:........RR','~~U..:FFFFF...RR',
        '~~U..:.FFFF...RR','~~U..:.FFFF...RR','<UU...:.......UR',
        '~~U..:.........R','~~U..:....R....R','~~UG.:........RR',
        '~~~U.:........RR','~~~URRRRRRRRRRRR'
      ],
      desc:'ナイル東岸の平地を、東から石灰岩の崖が囲みます。紀元前14世紀、アクエンアテンはこの地に都アケトアテンを築きました。アッダーの時代から遠い昔の王都です。川岸から神殿の跡を経て、崖に刻まれた境界碑へ歩けます。',
      note:'アンティノオポリスの南口から東岸を上流へ。ヘルモポリスの南口からはナイルを渡って到着します。',
      ref:amarnaProject
    });
    amar.archaeologyCaption='ナイル東岸の旧王都 · 東の崖までの距離を縮約';
    amar.detailProps=[{kind:'boat',x:.65,y:4.64,scale:.95},{kind:'rope',x:1.50,y:5.32,scale:.5}];
    ARCH_PLAN_DATA[amar.id]={
      name:'アマルナ（古代アケトアテン）', period:'前14世紀の都市遺構と、3世紀の旅の場面',
      scope:'中央市街、ナイル川、石灰岩の崖の位置関係を北が上の図にまとめました。',
      basis:'アマルナ・プロジェクトの地形図・中央市街の調査に基づいています。',
      phaseNote:'王都の主要建造物はアマルナ時代が終わったあと取り壊され、石材が運び去られました。3世紀に地表に見えた部分の高さや広さは不明です。',
      unknowns:['西の渡し、東岸を進む道程、旅人の立ち位置を物語用に設けました。','河岸の都市から東の崖まで数キロの距離を、一画面に縮めました。'],
      sources:[
        {key:'site',title:amarnaProject.title,url:amarnaProject.url},
        {key:'temple',title:'アマルナ・プロジェクト「Great Aten Temple」',url:'https://www.amarnaproject.com/our-work/excavation-and-survey/great-aten-temple-background/'},
        {key:'stelae',title:'アマルナ・プロジェクト「Boundary Stelae」',url:'https://www.amarnaproject.com/amarna-the-place/boundary-stelae/'}
      ],
      features:[
        {id:'river',label:'西を流れるナイル川',x:1,y:4,evidence:'observed',sourceKeys:['site'],detail:'旧都の中心部はナイルの東岸に広がりました。図では西に川、東に砂漠を置いています。',geometry:{type:'line',points:[[1.3,0],[.9,5],[1.3,10]]}},
        {id:'temple',label:'中央市街の大アテン神殿跡',x:8,y:3,evidence:'observed',sourceKeys:['temple'],detail:'東西に長い神殿の敷地が確認されています。平面の痕跡を手がかりに跡地を示しました。',geometry:{type:'polygon',points:[[6,2],[10,2],[10,4],[6,4]]}},
        {id:'plain',label:'旧市街から東の崖へ',x:10,y:6,evidence:'reconstructed',sourceKeys:['site'],detail:'ナイルに近い市街と岩壁の間には低い砂漠が延びます。旅人が歩く道筋を短くまとめました。'},
        {id:'boundary',label:'東岸の崖に刻まれた境界碑',x:13,y:3,evidence:'observed',sourceKeys:['stelae'],detail:'王領の境界を示す碑が東岸と西岸の岩壁に刻まれました。ここでは王家の像をともなう東岸の例を調べられます。'},
        {id:'landing',label:'ヘルモポリス方面への渡し',x:1,y:5,evidence:'game',sourceKeys:[],detail:'対岸のヘルモポリスから舟で来る旅程と上陸点は、このゲームの設定です。'}
      ]
    };
    // Amarna field records
    const amarnaRefs = {
      boundary: {title:'アマルナ・プロジェクト「境界碑」碑文と現地調査', url:'https://www.amarnaproject.com/amarna-the-place/boundary-stelae/'},
      temple: {title:'アマルナ・プロジェクト「大アテン神殿」発掘と保存', url:'https://www.amarnaproject.com/our-work/excavation-and-survey/great-aten-temple-background/'},
      list: {title:'メトロポリタン美術館「奉納品の一覧を刻んだ石碑」57.180.37a', url:'https://www.metmuseum.org/art/collection/search/549686'},
      city: {title:'アマルナ・プロジェクト「中央市街」王宮と文書局', url:'https://www.amarnaproject.com/amarna-the-place/central-city/'},
      letter: {title:'メトロポリタン美術館「アッシリア王からエジプト王への書簡」24.2.11', url:'https://www.metmuseum.org/art/collection/search/544695'},
      monastery: {title:'アマルナ・プロジェクト「コム・エル＝ナナ」神殿跡と後代の修道院', url:'https://www.amarnaproject.com/amarna-the-place/kom-el-nana/'}
    };
    rec(amar, 'boundary', [13,3], '王都の境界を刻んだ岩壁（境界碑U）',
      '王墓へ続く谷の入口から少し北に、高さ7.6メートルの碑が岩壁そのものに彫られている。ヒエログリフの行に刻まれたのは、王アクエンアテンの治世第6年の布告。王都アケトアテンの境界を定め、その内側の土地をアテン神に捧げた。碑の足もとには、左右に王家の人々の像の一部が残る。同じ布告を刻んだ碑はナイルの対岸にもある。',
      amarnaRefs.boundary, '紀元前14世紀・アクエンアテン治世第6年の布告', 'amarnaCliffStela', [amarnaRefs.boundary]);
    rec(amar, 'temple', [6,4], '大アテン神殿の跡と供物の一覧',
      '王都の中央には太陽神アテンに供物を捧げる大きな神殿があった。王都の時代が終わって石材が運び去られたあとも、石膏を固めた基礎の一部には、壁を積んだ跡が残った。発掘者はその線から、入口側の細長い建物と、奥の聖所の平面を読み取った。図版の赤い石片は南壁の外で出土した供物一覧の一部で、現在はメトロポリタン美術館にある。',
      amarnaRefs.temple, '紀元前14世紀の神殿・近現代の発掘', 'amarnaTempleFootings', [amarnaRefs.temple, amarnaRefs.list, amarnaRefs.monastery]);
    rec(amar, 'letters', [7,7], 'アッシリア王から届いた粘土板の手紙',
      '王都の中央市街では、外国の王たちと交わした粘土板の手紙が見つかった。図版の一通はアッシリア王アッシュル・ウバリトがエジプト王に送ったもの。使者に贈り物を託したと、アッカド語の楔形文字で記している。高さはわずか7.7センチ。粘土に葦の筆を押しつけた跡が、一行ずつ読める。現物はニューヨークのメトロポリタン美術館所蔵。',
      amarnaRefs.letter, '紀元前14世紀のアマルナ文書（EA 15）', 'amarnaRecordRooms', [amarnaRefs.letter, amarnaRefs.city]);
    person(amar, 'guide', '東岸の渡し守', 'palmyra_noble', [4,6], '舟はここにつないでおくよ。あの崖まで行くなら、水をひと口飲んでおいで。', [
      ['岩壁の彫り物はどこ？', '川を背に、向こうの崖を目指してごらん。谷の口まで来たら北を見上げるんだ。岩の肌に、まっすぐな文字の行が並んでいるよ。'],
      ['舟からも彫り物は見える？', '川の上から私が見るのは谷の切れ目さ。それでこの岸に戻ってこられる。岩の文字は、そばまで歩いて初めて気がついたよ。'],
      ['ヘルモポリスにはどう戻る？', '西の水際に私の舟がある。対岸へ渡してあげよう。アンティノオポリスへ向かうなら、川を渡らず北の道を行くんだ。']]);


    const kha = city({id: 'w_kharga', name: 'カルガ・オアシス（ヒビス）', label: 'カルガ', ancient: 'Hibis / Oasis Magna（大オアシス）', region: '西方砂漠の大オアシス', area: 'エジプト', lat: 25.47, lng: 30.55, profile: 'egypt', theme: 'desert', bg: 'egypt',
      sub: 'ヒビス神殿と、砂漠の縁の墓地', layout: {seed: 53, temple: [9, 1], green: 6, marks: [[2, 2, 'T'], [3, 2, 'T'], [2, 8, 'T'], [12, 8, 'T']]},
      desc: '西方砂漠の大オアシス。ダフラ・オアシス（ケリス）とナイル河谷のあいだにある。北の道から、ケリスとリュコポリスを結ぶ大オアシス路へ戻れます。', ref: SRC.kharga, dx: 12, dy: 8});
    rec(kha, 'hibis', [5, 3], 'ヒビス神殿', 'アメン神を祀るヒビス神殿は、ペルシアのダレイオス1世の時代に装飾された、エジプトでは数少ないペルシア支配期の大きな神殿である。古い奥の聖所から東へ、後代の王たちが列柱室と柱廊を増築し、参道には複数の門が並んだ。町の模型では、参道から門の奥の柱廊を見通せる。', SRC.hibis, '前6世紀以降の聖所と後世の柱廊・門', 'hibisSanctuary');
    rec(kha, 'edict', [11, 4], '神殿の門の布告', 'ヒビス神殿の門には、68年にエジプト長官ティベリウス・ユリウス・アレクサンドロスが出した布告が刻まれている。不当な徴税や強制をやめさせることを約束する長い文書で、属州の暮らしを伝える。', SRC.tja, '68年');
    rec(kha, 'bagawat', [4, 8], 'バガワートの墓地', '町の北の砂漠の縁には、泥煉瓦の小礼拝堂が並ぶキリスト教徒の墓地バガワートがある。3世紀ないし4世紀から7世紀まで使われた、世界でも古いキリスト教墓地の一つ。', SRC.bagawat, '3/4〜7世紀');
    person(kha, 'well', '井戸番 ペテシリス', 'egyptian_priest', [9, 6], 'ここの水は地の底から湧く。井戸を守るのが、わたしの家の仕事だ。', [
      ['ケリスへは？', '西へ、ダフラのオアシスまで砂漠を何日も。ラクダと水を用意しなさい。'],
      ['神殿の門の文字は？', '昔の長官の約束だ。税を取りすぎないと。……守られたかどうかは、年寄りに聞くといい。']]);
    return {oxy, her, kha};
  }

  // ================================================================= Africa and Arabia
  function buildCarthageWaterfront(car){
    const portReport={title:'H. Hurst「ローマ時代のカルタゴ港」図4・5',url:'https://www.ancientportsantiques.com/wp-content/uploads/Documents/PLACES/NorthAfrica/Carthage-Hurst2010.pdf'};
    const bathsReport={title:'チュニジア文化遺産庁「アントニヌス浴場」',url:'https://www.patrimoinedetunisie.com.tn/fr/monuments/les-thermes-dantonin/apercu/'};
    const portRows=Array.from({length:11},(_,z)=>Array.from({length:16},(_,x)=>{
      const r=Math.hypot(x-8,z-5.85);
      if(x===8&&z===0)return '^';
      if(x===8&&z<4)return '=';
      if((x===8||x===9)&&z>=10)return '~';
      return r<=2.55?'.':r<4.90?'~':'U';
    }).join(''));
    const harbour=makeRegionZone('w_carthage_cothon','カルタゴの円形港','北岸の工房から、列柱がめぐる中央島へ',portRows,'levant');
    const baths=makeRegionZone('w_carthage_thermae','海辺のアントニヌス浴場','花崗岩の列柱と海に面した露天の水泳池',[
      '..............~~','...F..........~~','...FF......~~.~~','...FF......~~.~~',
      '...FFF.....~~.~~','...FF......~~.~~','...F.......~~.~~','..............~~',
      '..............~~','..............~~','RRRRRRRvRRRRRR~~'
    ],'levant');
    car.districtDoors=car.districtDoors||[];
    const sites=[
      [harbour,8,8,8,'円形港の北岸へ','北の連絡路から島へ渡ると、神殿と八角形の建物の間を歩けます。',portReport,-.23,15.6,'up'],
      [baths,8,7,7,'海岸の大浴場へ','南から冷浴室へ入り、東の露天水泳池まで歩けます。屋根を一部開いて室内を示しています。',bathsReport,-.62,15.2,'down']
    ];
    for(const [site,x,y,gateX,label,hint,source,yaw,dist,exit] of sites){
      const spawnY=exit==='up'?1:8;
      Object.assign(site,{isDistrict:true,parentCity:car.id,cityNodeId:car.id,worldExpansion:true,archaeologyCaption:site.sub,hint,sourceTitle:source.title,sourceUrl:source.url,
        badgeType:'ローマ時代のカルタゴ',camYaw:yaw,camPitch:.58,camDist:dist,fieldFigureScale:site===harbour?.51:.84,
        localMap:{northUp:true,revision:1,note:site.sub,limit:'発掘平面をもとに、距離を縮約して復元。上部構造と色は推定。',features:[]},
        exits:{[exit]:{target:car.id,x:exit==='up'?8:7,y:exit==='up'?9:7,guideLabel:'カルタゴの市街に戻る'}}});
      OVERWORLD_ZONES[site.id]=site;report.zones.push(site.id);
      car.districtDoors.push({x,y,target:site.id,title:site.title,label,spawn:{x:gateX,y:spawnY},fixedEntrance:true,regionConnection:true});
    }
    rec(harbour,'quay',[6,1],'円形港の北岸','北岸の発掘では、石積みの岸壁と、その背後の通りに面した工房の跡が見つかった。水面越しに見える島へは、北から連絡路が延びていた。',portReport,'ローマ時代');
    rec(harbour,'island',[9,5],'中央島の列柱広場','かつて船を引き上げた島は、紀元200年前後に列柱が囲む広場へ姿を変えた。中央には小神殿と八角形の建物が並んだ。広場の用途には複数の説がある。',portReport,'2世紀末〜3世紀');
    rec(baths,'columns',[8,5],'冷浴室の花崗岩柱','大きな柱がヴォールト天井を支えた冷浴室は、海に向かって開いていた。浴場は左右対称に造られ、建材には花崗岩や、チュニジアのシェムトゥで採れた黄色い大理石も使われた。',bathsReport,'2世紀〜4世紀');
    rec(baths,'pool',[10,3],'海に面した水泳池','いちばん海側にある細長いプールは、空の下で泳ぐナタティオ。地下には巨大な浴場を働かせるための設備があり、海岸線の上に浴室を支えていた。',bathsReport,'2世紀〜4世紀');
  }
  function buildAfricaArabia() {
    /*mh-new-towns*/
    // Paraetonium and Catabathmus Maior on the coast road between Alexandria and Cyrene; Talmis and Pselchis in the Dodekaschoinos.
    {
      const srcP = {title: 'Wikipedia, Mersa Matruh（古代のパライトニオン）', url: W('Mersa_Matruh')};
      const par = city({id: 'w_paraetonium', name: 'パライトニオン', ancient: 'Paraitonion / Paraetonium（現マルサ・マトルーフ）', region: 'マルマリカの港', area: '北アフリカ', lat: 31.353, lng: 27.237, profile: 'africa',
        sub: 'シーワへの道が海を離れる港', layout: {seed: 171, sea: [{side: 'up', w: 3}], green: 2},
        desc: 'アレクサンドリアの西の海岸でいちばんの港。アレクサンドロス大王はここから砂漠へ入り、シーワのアンモンの神託所へ向かったと伝えられます。東の道はアレクサンドリア方面へ、西の道はカタバトモスを経てキュレネへ。', ref: srcP, dx: 0, dy: -14});
      rec(par, 'siwa_road', [5, 7], 'シーワへ向かう道', 'アリアノスとディオドロスは、アレクサンドロス大王が海岸沿いにパライトニオンまで進み、そこから南の砂漠へ入ってアンモンの神託所へ向かったと記す。', srcP, '前331年の記事');
      const srcC = {title: 'Wikipedia, Sallum（古代のカタバトモス・マイオル）', url: W('Sallum')};
      const cat = city({id: 'w_catabathmus', name: 'カタバトモス・マイオル', ancient: 'Katabathmos Megas / Catabathmus Maior（現サッルーム）', region: 'エジプトとキュレナイカの境', area: '北アフリカ', lat: 31.55, lng: 25.16, profile: 'africa',
        sub: '高原が海へ落ちる「大きな下り坂」', layout: {seed: 172, sea: [{side: 'up', w: 3}], green: 1},
        desc: '「カタバトモス」は下り坂の意味。リビアの高原が海へ向かって急に落ちる場所で、古代の地理書はここをエジプトとキュレナイカの境に数えました。東の道はパライトニオンへ、西の道はマルマリカの海岸を経てキュレネへ。', ref: srcC, dx: 0, dy: 16});
      rec(cat, 'border', [10, 3], '境とされた坂', 'サルスティウス『ユグルタ戦記』19は、カタバトモスをエジプトとアフリカを分ける場所と述べる。ストラボンやプリニウスもこの坂を地方の境に挙げる。', srcC, '前1世紀〜1世紀の地理書');
      const srcD = {title: 'Wikipedia, Temple of Dakka（プセルキスのトト神殿）', url: W('Temple_of_Dakka')};
      const pse = city({id: 'w_pselchis', name: 'プセルキス', ancient: 'Pselchis（現ダッカ）', region: '下ヌビア（ドデカスコイノス）', area: 'ヌビア', lat: 23.19, lng: 32.76, profile: 'nubia', theme: 'egypt', bg: 'egypt',
        sub: 'プヌブスのトト神の神殿', layout: {seed: 173, temple: [4, 2], green: 2},
        desc: 'ドデカスコイノスの町。メロエの王アルカマニ（エルガメネス）とプトレマイオス4世が建て、アウグストゥスの時代に増築されたトト神の神殿がある。総督ペトロニウスがここでメロエの軍を破ったとストラボンは伝える。ナイルは東の街道の向こう。', ref: srcD, dx: -14, dy: 0, anchor: 'end'});
      rec(pse, 'thoth', [4, 4], 'プヌブスのトトの神殿', '神殿は川と平行に南北の軸を持ち、塔門（高さ約12 m）が本殿から離れて立つ。メロエの王とプトレマイオス朝の王が同じ神殿に名を残している。', srcD, '前3世紀〜1世紀');
      const srcK = {title: 'Wikipedia, Temple of Kalabsha（タルミスのマンドゥリス神殿）', url: W('Temple_of_Kalabsha')};
      const tal = city({id: 'w_talmis', name: 'タルミス', ancient: 'Talmis（現カラブシャ）', region: '下ヌビア（ドデカスコイノス）', area: 'ヌビア', lat: 23.55, lng: 32.87, profile: 'nubia', theme: 'egypt', bg: 'egypt',
        sub: 'マンドゥリス神の神殿（カラブシャ神殿）', layout: {seed: 174, temple: [4, 2], green: 2},
        desc: 'ドデカスコイノスの町。アスワンの南およそ50 km、ナイルの西岸にある。ヌビアの太陽神マンドゥリス（エジプト語でメルウル）の神殿は、アウグストゥスの時代にアメンヘテプ2世の古い聖所の上に建てられた。下ヌビアで最も大きい独立した神殿だが、浮彫は仕上がらないまま残った。東の道はナイルの街道へ、西の道は南のプセルキスへ。', ref: srcK, dx: 14, dy: 0});
      rec(tal, 'mandulis', [4, 4], 'マンドゥリスの神殿', '砂岩の神殿は長さ約76 m、幅約22 m。塔門は神殿の軸に対して少し斜めに立ち、三方に柱廊のある前庭、列柱室、二つの前室と聖所が続く。浮彫の王はアウグストゥスで、塔門と前庭の壁は彫られないまま残った。', srcK, '前1世紀末〜1世紀');
      rec(tal, 'besarion', [9, 6], '豚を追い出す布告', 'オンボスとエレファンティネの長官アウレリウス・ベサリオンは、神事のために豚をタルミスから追い出すよう命じた。布告は、前庭と列柱室を仕切る壁にギリシア語で刻まれている。', srcK, '249年ごろ');
    }
    /*mh-new-towns-end*/
    const cyr = city({id: 'w_cyrene', name: 'キュレネ', ancient: 'Kyrēnē / Cyrene（現シャッハート）', region: 'キュレナイカ（ペンタポリス）の高台', area: '北アフリカ', lat: 32.825, lng: 21.858, profile: 'africa',
      sub: '高台のギリシア植民市と、ゼウスの大神殿', layout: {seed: 61, temple: [9, 1], marks: [[1, 9, 'R'], [2, 9, 'R'], [13, 9, 'R'], [14, 9, 'R']], green: 4},
      desc: 'ペンタポリス（五つの町）の筆頭の町。東の道はマルマリカの海岸を経てアレクサンドリア方面へ、西の道はシュルティス湾を回ってレプティス・マグナへ通じます。', ref: SRC.cyrene, dx: 4, dy: -14});
    rec(cyr, 'zeus', [11, 4], 'ゼウスの大神殿と反乱', 'キュレネのゼウス神殿は、アテナイのパルテノンより大きいほどの神殿だった。115〜117年のユダヤ人の反乱（キトス戦争）で壊され、2世紀に再建された。', SRC.kitos, '115〜117年と2世紀の再建', 'archive', [SRC.kitos, SRC.cyrene]);
    rec(cyr, 'silphium', [4, 8], '消えたシルフィオン', 'キュレネの富を支えた薬草シルフィオンは、プリニウス『博物誌』19.39の時代には、ほとんど採れなくなっていた。一本だけ見つかって皇帝ネロに贈られたという。', SRC.silphium, '1世紀の記述');
    person(cyr, 'farmer', 'オリーブ畑の老人 バットス', 'pattig', [4, 4], '昔はシルフィオンで町が富んだと、祖父は言っていた。いまはオリーブと麦だ。', [
      ['教会で何か揉めている？', 'プトレマイスのほうで、父と子は同じ一つの神の別の顔だ、と言う人たちがいる。アレクサンドリアの司教が手紙で叱っているそうだ。'],
      ['西へはどう行く？', 'シュルティスの湾をぐるりと回る。砂浜と塩の沼が続く、長い道だよ。']]);

    const lep = city({id: 'w_leptis', name: 'レプティス・マグナ', ancient: 'Lepcis Magna / Leptis Magna（現アル＝フムス近郊）', region: 'トリポリタニアの港', area: '北アフリカ', lat: 32.638, lng: 14.293, profile: 'africa',
      sub: '皇帝セプティミウス・セウェルスの故郷', layout: {seed: 62, sea: [{side: 'up', w: 3}], temple: [9, 7], green: 3},
      desc: 'トリポリタニアの港町。この町の出身の皇帝セプティミウス・セウェルスが、大きな広場とバシリカを建てさせた。東の道はシュルティス湾を回ってキュレネへ、西の道はトリポリタニアの国境地帯を経てカルタゴへ。', ref: SRC.leptis, dx: 2, dy: 16});
    rec(lep, 'severus', [4, 6], 'セウェルスの町', '145年にこの町で生まれたセプティミウス・セウェルスは、皇帝となって故郷に新しい広場、バシリカ、港の施設、凱旋門を整えた。バシリカはカラカラ帝の時代（216年）に完成した。', SRC.leptis, '2世紀末〜3世紀初頭', 'archive', [SRC.leptis, SRC.leptisUN]);
    person(lep, 'oil', 'オリーブ油の商人 アンノ', 'palmyra_noble', [10, 8], 'この町はオリーブ油で生きている。ローマのパンの次に、ローマの灯りを支えているのさ。', [
      ['ポエニ語を話すの？', '家ではね。市場ではラテン語、船乗りとはギリシア語。この町では皆そうさ。'],
      ['西へはどう行く？', '国境の砦を見ながら、タカパエを回ってカルタゴへ。長い道のりだ。']]);

    const car = city({id: 'w_carthage', name: 'カルタゴ', ancient: 'Colonia Iulia Concordia Carthago', region: 'アフリカ・プロコンスラリス州の州都', area: '北アフリカ', lat: 36.853, lng: 10.323, profile: 'africa',
      sub: 'アフリカ州の州都と、殉教者の町', layout: {seed: 63, sea: [{side: 'right', w: 3}], green: 3},
      desc: 'ローマが再建した大都市で、アフリカ州の州都。3世紀には司教キュプリアヌスのもとでラテン語圏の教会の中心となった。南の道からトリポリタニア方面へ戻れます。', ref: SRC.carthage, dx: 12, dy: -6});
    rec(car, 'cyprian', [4, 3], '司教キュプリアヌス', '248/249年ごろカルタゴの司教となったキュプリアヌスは、デキウス帝の迫害（250年）でいったん身を隠し、のちに『背教者について』を書いて、信仰を捨てた人々を悔い改めの後に受け入れる道を示した。258年9月14日、ウァレリアヌス帝の迫害でこの町で斬首された。', SRC.cyprian, '250〜258年', 'archive', [SRC.cyprian, SRC.lapsis]);
    rec(car, 'perpetua', [4, 8], 'ペルペトゥアとフェリキタス', '203年、若い母ペルペトゥアと奴隷のフェリキタスは、カルタゴの円形闘技場で殉教した。ペルペトゥア自身の筆による獄中の記録が残る。', SRC.perpetua, '203年');
    rec(car, 'baths', [11, 8], 'アントニヌス浴場', '2世紀半ばに海辺に建てられたアントニヌスの浴場は、ローマ帝国でも最大級の浴場の一つだった。', SRC.carthage, '2世紀半ば');
    person(car, 'docker', '港の荷役 ナボル', 'pattig', [10, 3], 'ローマへの麦を積む船が、毎日出ていく。この港が止まれば、ローマは飢えるのさ。', [
      ['キュプリアヌスを知っている？', '迫害のとき、身を隠したと責める人もいた。でも、帰ってきて、捨てた人たちも見捨てなかった。わたしの兄も、その一人だよ。'],
      ['厳しい人たちもいる？', 'ノウァティアヌスの仲間だ。一度でも神々に香をたいた者は、二度と教会に入れないと言う。']]);

    const bar = city({id: 'w_jebel_barkal', name: 'ジェベル・バルカル（ナパタ）', label: 'ナパタ', ancient: 'Napata / Ḏw-wꜥb（清らかな山）', region: 'ナイル第4急湍の下流・大屈曲部', area: 'ヌビア', lat: 18.535, lng: 31.828, profile: 'nubia', theme: 'desert', bg: 'egypt',
      sub: '聖なる山と、アメンの大神殿', layout: {seed: 71, sea: [{side: 'down', w: 2}], temple: [4, 1], marks: [[9, 1, 'R'], [10, 1, 'R'], [11, 1, 'R'], [10, 2, 'R']], green: 4},
      desc: '切り立った砂岩の山の麓に、アメン神の大神殿が立つ。山の北東の斜面のナイル右岸の地。北の道は下ヌビアを経てフィラエへ、東の道はバユーダ砂漠を越えてメロエへ。', ref: SRC.barkal, dx: -12, dy: 6, anchor: 'end'});
    rec(bar, 'amun', [7, 3], 'アメンの神殿と王の即位', 'ジェベル・バルカルのアメン神殿は新王国時代に始まり、クシュの王ピイらが大きく広げた。メロエに都が移ってからも、王は即位のためにこの神殿へ旅し、神託で王と認められたと考えられている。', SRC.barkalAmun, '新王国〜メロエ期');
    rec(bar, 'meroitic', [11, 7], 'メロエ期のナパタ', '前270年ごろ王墓はメロエに移ったが、ナパタはメロエ期にも重要な町であり続けた。前1世紀から後1世紀には、ここにも8基の王のピラミッドが築かれた。UNESCOはこの地のメロエ文化を後350年ごろまでとする。', SRC.barkal, '前270年〜後350年ごろ', 'archive', [SRC.barkal, SRC.barkalUN]);
    person(bar, 'servant', '神殿の下働き アマニ', 'egyptian_priest', [9, 6], '山の先の尖った岩は、王冠の蛇の形だと言われる。神が住む山なのさ。', [
      ['メロエへはどう行く？', 'ナイルは大きく曲がっているから、砂漠をまっすぐ横切るほうが早い。バユーダの道だ。井戸の場所を覚えておくこと。'],
      ['北の国境は？', 'ずっと北の下ヌビアに、ローマの兵の砦がある。そこから先はエジプトだ。']]);

    const mer = city({id: 'w_meroe', name: 'メロエ', ancient: 'Meroe / Medewi（メロエ語）', region: 'ナイル東岸・メロエ島', area: 'ヌビア', lat: 16.938, lng: 33.749, profile: 'nubia', theme: 'desert', bg: 'egypt',
      sub: 'クシュの王都と、東の砂漠のピラミッド', layout: {seed: 72, sea: [{side: 'left', w: 3}], marks: [[13, 2, 'R'], [14, 2, 'R'], [13, 8, 'R'], [14, 8, 'R']], green: 4},
      desc: 'クシュ王国の王都。ナイルの東岸にあり、東の砂漠の縁に王のピラミッドが並ぶ。北の道はバユーダ砂漠を越えてナパタへ、東の道はアトバラ川の谷を経てアクスムへ通じます。', ref: SRC.meroeUN, dx: 12, dy: -8});
    rec(mer, 'script', [5, 3], 'メロエ文字', 'メロエ語は、ヒエログリフ型と草書体の2種類のメロエ文字で書かれた。1909年にグリフィスが文字の音価を解き明かしたため読み上げることはできるが、言語そのものはいまも十分には理解されていない。', SRC.meroitic, '前2世紀〜後4世紀の文字資料');
    rec(mer, 'iron', [10, 7], '鉄の町と王のピラミッド', 'メロエの周辺には製鉄の鉱滓の山が残り、鉄の生産が盛んだったことを示す。王都はナイルと東の砂漠のあいだにあり、王や王族のピラミッドは東の砂漠の縁に築かれた。王国は4世紀に衰えた。', SRC.meroe, '前4世紀〜後4世紀', 'archive', [SRC.meroe, SRC.meroeUN]);
    person(mer, 'smith', '鍛冶屋 タネイダマニ', 'egyptian_priest', [9, 3], '炉の火は夜も消さない。鉄の鍬がなければ、畑も耕せない。', [
      ['どんな文字で書くの？', 'メロエの文字だ。神殿の碑にはエジプト風の絵文字、帳簿には早書きの文字を使う。'],
      ['東の国とは？', 'アクスムだ。山の上の王国で、紅海の港アドゥリスを持っている。近頃は、ずいぶん勢いがある。']]);

    const aks = city({id: 'w_aksum', name: 'アクスム', ancient: 'Aksum / ʾAksum', region: 'エチオピア高原北部', area: 'アクスムとアラビア', lat: 14.13, lng: 38.719, profile: 'nubia', theme: 'desert', bg: 'egypt',
      sub: '高原の王都と、石碑の立つ墓域', layout: {seed: 73, marks: [[3, 1, 'F'], [4, 1, 'F'], [5, 1, 'F']], green: 5},
      desc: '紅海交易を握ったアクスム王国の都。北の道は紅海の港アドゥリスへ、西の道はアトバラ川の谷を経てメロエへ、東の道は海を渡ってアラビアのサナアへ通じます。', ref: SRC.aksumUN, dx: -12, dy: 8, anchor: 'end'});
    rec(aks, 'kephalaia', [10, 3], '四つの大王国', 'マニの言葉を集めたコプト語の『ケファライア』77章は、「世界には四つの大王国がある。第一はバビロンとペルシアの王国、第二はローマ人の王国、第三はアクスム人の王国、第四はシレオスの王国」と列挙する。第四を中国とする比定には留保がある。マニ教の世界観の中に、アクスムは大国として現れる。', SRC.aksumK, '3世紀（マニの言葉として伝わる）');
    rec(aks, 'coins', [4, 7], 'アクスムの貨幣', 'アクスムは270年ごろのエンドゥビス王の時代から、自らの金・銀・銅の貨幣を発行した。ギリシア語の銘をもち、紅海とインド洋の交易での地位を示す。', SRC.aksumCoin, '3世紀後半');
    rec(aks, 'stelae', [4, 2], '後世の比較：巨大な石碑', 'アクスムの墓域に立つ巨大な石碑の多くは、4世紀ごろまでに立てられたと考えられている。のちのエザナ王はキリスト教を受け入れ、4世紀半ばにはナイル方面へ遠征した。', SRC.aksumUN, '3〜4世紀', 'archive', [SRC.aksumUN, SRC.ezana]);
    person(aks, 'scribe', 'ゲエズ文字の書記 ゲブレ', 'sasanian_scholar', [9, 6], '王の碑には、ゲエズ語とギリシア語の両方で書く。海の向こうの人にも読めるようにね。', [
      ['どんな物を売るの？', '象牙、香料、金。アドゥリスの港から、エジプトにもインドにも船が出る。'],
      ['海の向こうのアラビアは？', 'サバの人々の国だ。高原の町サナアには、大きな宮殿があるそうだ。']]);

    const san = city({id: 'w_sanaa', name: 'サナア', ancient: 'Ṣanʿāʾ / ṣnʿw（サバ語）', region: 'イエメン高原・サバ王国', area: 'アクスムとアラビア', lat: 15.353, lng: 44.207, profile: 'arabia', theme: 'desert',
      sub: '高原の城壁の町と、グムダーンの宮殿', layout: {seed: 74, dense: true, marks: [[1, 1, 'F'], [14, 1, 'F'], [1, 9, 'F'], [14, 9, 'F']], green: 2},
      desc: 'イエメンの高原の町。3世紀初めにはサバ王の宮殿があった。西の道は海を渡ってアクスムへ、東の道はマアリブとシャブワを経てハドラマウトのシバームへ通じます。', ref: SRC.dasi, dx: 10, dy: 10});
    rec(san, 'ghumdan', [10, 3], 'グムダーンの宮殿', 'サバ語の碑文によれば、3世紀初め、サバ王シャイル・アウタルの時代に、サナアの王宮「グムダーン」が現れ、町の城壁もこの王が築いたと伝わる。サナアはこの頃、マアリブと並ぶ王権の座となった。', SRC.dasi, '3世紀初頭', 'archive', [SRC.dasi, SRC.ghumdan]);
    rec(san, 'end', [4, 8], '王都の終わり', '3世紀末にヒムヤルがサバ王国を併合すると、サナアは王権の座ではなくなったが、行政の中心としてしばらく残った。町の名（ṣnʿw）は主に3世紀の碑文に現れる。', SRC.dasi, '3世紀末', 'archive', [SRC.dasi, SRC.sanaa]);
    person(san, 'guard', '城門の番兵 ヤシル', 'palmyra_noble', [9, 6], '高原の夜は冷える。火を絶やすな、と隊長がうるさいのさ。', [
      ['どの王さまの町？', 'サバの王だ。南のヒムヤルとは、いつも争っている。'],
      ['東へはどう行く？', 'マアリブの大きなダムを過ぎて、乳香の道をシャブワへ。そこから谷を下るとシバームだ。']]);

    /*mh-mecca*/
    // Mecca before Islam, with the roads that join it to Sana'a (south, by Najran) and to Petra (north, by Yathrib and Hegra).
    // No contemporary source describes Mecca in the 3rd century: the valley, the camp and the sanctuary follow what Islamic
    // tradition of the 8th-9th centuries tells, and every record says so. People and conversations are invented.
    {
      const srcCres = {title: 'K. A. C. Creswell, The Kaʿba in A.D. 608, Archaeologia 94 (1951)', url: 'https://resolve.cambridge.org/core/journals/archaeologia/article/ivthe-kaba-inad-608/652CE58FCA029CE44E19F2016B276879'};
      const srcMorris = {title: 'I. D. Morris, Mecca and Macoraba, Al-ʿUṣūr al-Wusṭā 26 (2018)', url: 'https://doi.org/10.7916/alusur.v26i1.6850'};
      const srcKaaba = {title: 'Wikipedia, Kaaba', url: W('Kaaba')};
      const srcKhuz = {title: "Wikipedia, Banu Khuza'ah", url: W("Banu_Khuza'ah")};
      const srcQur = {title: 'Wikipedia, Quraysh', url: W('Quraysh')};
      const srcIdols = {title: 'Wikipedia, Book of Idols (Ibn al-Kalbi)', url: W('Book_of_Idols')};
      const srcHubal = {title: 'Wikipedia, Hubal', url: W('Hubal')};
      const srcAmr = {title: 'Wikipedia, Amr ibn Luhay', url: W('Amr_ibn_Luhay')};
      const srcCrone = {title: 'Wikipedia, Meccan Trade and the Rise of Islam (P. Crone, 1987)', url: W('Meccan_Trade_and_the_Rise_of_Islam')};
      const srcNaj = {title: 'Wikipedia, Najran', url: W('Najran')};
      const srcHeg = {title: 'Epigraphic Database Heidelberg, HD052268 (Hegra)', url: 'https://edh.ub.uni-heidelberg.de/edh/inschrift/HD052268'};
      const srcHegUN = {title: 'UNESCO World Heritage, Hegra Archaeological Site (al-Hijr / Madaʾin Salih)', url: UN(1293)};
      const srcHegW = {title: 'Wikipedia, Hegra', url: W("Mada'in_Saleh")};
      // the camp: three tents (blocked ground under them) and a well; the trodden track from the north gate to the south gate is drawn by the engine
      const rows = [
        'RRRRRRR^RRRRRRRR',
        'R..............R',
        'R.RRRR....RRRR.R',
        'R.RRRR....RRRR.R',
        'R..............R',
        'R..U........R..R',
        'R..............R',
        'R.RRRR.......U.R',
        'R.RRRR....U....R',
        'R..............R',
        'RRRRRRRvRRRRRRRR'];
      // dark stone, pale gravel; 'limestone' only keeps the game from planting its date palms beside the records
      PROFILES.hijaz = {mode: 'town', wall: '#8f8172', roof: '#6f6257', earth: '#c9b089', stone: '#8a7c6c', accent: '#5c5046', material: 4, terrain: 'limestone'};
      const mec = city({id: 'w_mecca', name: 'メッカ', ancient: 'Makka（プトレマイオスの Makoraba に当てる説には異論がある）', region: 'ヒジャーズの谷', area: 'アクスムとアラビア', lat: 21.4225, lng: 39.8262, profile: 'hijaz', theme: 'desert',
        sub: '岩山にはさまれた涸れ谷と、石を積んだ囲いの聖所', rows, hasInteriors: false,
        desc: 'ヒジャーズの岩山にはさまれた、畑のない涸れ谷。イスラーム以前のメッカを伝える同時代の確かな史料はほとんどなく、ここに描く姿は8〜9世紀のイスラームの伝承にもとづく推定です。谷の低いところに、屋根のない石囲いの聖所（カアバ）が見えます。北の道はヤスリブとヘグラを経てペトラへ、南の道はナジュラーンを経てサナアへ。', ref: srcKaaba, dx: -12, dy: 4, anchor: 'end'});
      mec.detailProps = [{id: 'w_mecca_well', kind: 'well', x: 12, y: 5, evidence: 'game'}, {id: 'w_mecca_rope', kind: 'rope', x: 11.3, y: 4.5, scale: .6, evidence: 'game'},
        {id: 'w_mecca_jar1', kind: 'pottery', x: 12.7, y: 5.6, scale: .6, evidence: 'game'}, {id: 'w_mecca_jar2', kind: 'pottery', x: 6.2, y: 2.4, scale: .55, evidence: 'game'},
        {id: 'w_mecca_mat', kind: 'reedmat', x: 6.1, y: 7.5, scale: .8, evidence: 'game'}, {id: 'w_mecca_basket', kind: 'basket', x: 9.4, y: 3.2, scale: .55, evidence: 'game'}];
      rec(mec, 'kaaba', [8, 9], '屋根のない石囲いの聖所（伝承による推定）', 'クライシュ族が建て直す前（7世紀初め）のカアバを、9世紀のアズラキーは、粗い石をモルタルなしで積んだ屋根のない囲いと伝える。高さは9腕尺（約4.5 m）、四辺は北東32・北西22・南西31・南東20腕尺。イブン・ヒシャームは「人の背より少し高い」とする。今の立方体に近い形になるのは、684年のイブン・アッ＝ズバイルの建て直しからである。発掘による裏づけはなく、南に見える囲いはこの数字からの推定。', srcCres, '7世紀初めより前の姿（9世紀の記述）', 'archive', [srcCres, srcKaaba]);
      rec(mec, 'macoraba', [4, 5], 'プトレマイオスの「マコラバ」', '2世紀のプトレマイオス『地理学』は、アラビア西部に「マコラバ」という地名を座標つきで挙げる。これをメッカとみなす説は1646年のサミュエル・ボシャールにさかのぼり、長く通説とされてきた。しかし二つの名を結ぶ納得のいく語源の説明はなく、I. D. モリス（2018年）は、通説を捨てるか、もっと厳密に論証し直すべきだと論じた。アラブの征服より前にアラビアの外で書かれた史料に、メッカが確かに現れる例は知られていない。', srcMorris, '2世紀の地理書と近現代の研究', 'archive', [srcMorris, srcCrone]);
      rec(mec, 'custody', [10, 6], '聖所の番人（伝承）', 'イスラームの伝承では、聖所の番人はジュルフム族からフザーア族へ、さらにクサイイに率いられたクライシュ族へ移った。クサイイはクライシュの氏族に聖所のまわりの土地を割り当てたと伝えられる。伝承どおりなら、アッダーの時代（3世紀）の番人はフザーア族で、聖所のまわりに家並みはまだない。ただし、これらの年代は史料で確かめられない。ゲームの天幕の野営地は、この伝承からの推定。', srcKhuz, '伝承（年代は不確か）', 'archive', [srcKhuz, srcQur]);
      rec(mec, 'idols', [10, 8], '立石と偶像の伝承', 'イブン・アル＝カルビー『偶像の書』（800年ごろ）は、フザーア族の長アムル・イブン・ルハイイが偶像の崇拝をヒジャーズに持ち込んだと語る。イブン・イスハークの伝える話では、フバルの像をカアバに置いたのもこのアムルである。アムルの年代は定まらず、3〜4世紀とする見方がある。『偶像の書』をイスラーム以前の宗教の確かな史料とは見ない研究者も多い。ゲームでは像を作らず、加工しない立石だけを推定として聖所のそばに置いた。', srcIdols, '8〜9世紀の伝承', 'archive', [srcIdols, srcHubal, srcAmr]);
      rec(mec, 'trade', [5, 1], '隊商はこの谷を通ったか', '南アラビアの乳香は、ナジュラーンからヒジャーズを北へ運ばれ、ペトラやガザに届いた。メッカをその道の大きな中継地とする見方に対して、P. クローン（1987年）は、メッカは南アラビアとシリアを結ぶ陸路の上になく、扱った品も革や毛織物などだったと論じた。この説には反論もあり、決着していない。3世紀には、乳香の陸の交易そのものが大きく変わったとされる。', srcCrone, '研究上の論争', 'archive', [srcCrone, SRC.incense]);
      person(mec, 'custodian', '聖所の番人 ハーリス', 'palmyra_noble', [8, 7], 'あの囲いは古い。誰が最初に石を積んだのか、わしの祖父も知らなかった。', [
        ['屋根はないの？', 'ない。石を積んだだけの囲いだ。雨が来ると谷に水が走って、壁の下まで洗われる。崩れたら、また積み直すのさ。'],
        ['囲いのそばには誰が住んでいるの？', '誰も住まない。わしらは谷の上手に天幕を張って、昼のあいだだけあそこへ下りていく。']]);
      person(mec, 'trader', '隊商の男 マーリク', 'pattig', [9, 1], 'ナジュラーンから革と布を運んできた。北のヘグラまでは、まだ長い道のりだ。', [
        ['どうしてこの谷で休むの？', '井戸があるからさ。荷を運ぶ者は、井戸の場所で道を決める。ここは水が少ない谷だが、ないよりはいい。'],
        ['南へはどう行く？', '谷を下って、山ぞいに南へ。ナジュラーンを過ぎれば、サバの王の国、サナアだ。']]);
      person(mec, 'water', '井戸の女 ライラー', 'oasis_healer', [11, 6], 'この井戸は深いよ。雨の来ない年は、水がしょっぱくなる。', [
        ['雨は降るの？', 'めったに降らない。でも降れば、山の水がいっぺんに谷へ集まって、囲いのあたりは川になるよ。'],
        ['北へはどう行く？', '谷を上って北へ。ヤスリブの椰子の園を過ぎて、岩に墓を彫った町ヘグラ、それからペトラだよ。']]);
      road({id: 'w_road_najran', title: 'ナジュラーンを越える道', sub: 'サナアから北へ、ナジュラーンを経てメッカへ', city: 'w_mecca', kind: 'desert', at: {up: 7, down: 7}, seed: 177, geo: [18.3, 43.4], line: [[44.207, 15.353], [43.76, 16.94], [44.13, 17.49], [42.6, 20.0], [39.826, 21.4225]],
        hint: '南はサナア、北はメッカ。途中にオアシスの町ナジュラーン。',
        rec: ['najran', [5, 3], 'オアシスの町ナジュラーン', 'ワーディー・ナジュラーンの豊かな谷にある町。ハドラマウトからヒジャーズと地中海へ向かう隊商の道と、北東へヤマーマを経てメソポタミアへ向かう道が、ここで交わった。乳香の中継地で、布と革の産地でもあった。のちにキリスト教徒の共同体が育ち、6世紀にズー・ヌワース王の迫害を受けたことで知られる。', srcNaj, '古代〜6世紀', [srcNaj, SRC.incense]]});
      road({id: 'w_road_hijaz', title: 'ヒジャーズの道 — ヘグラとヤスリブ', sub: 'ペトラから南へ、ヘグラとヤスリブを経てメッカへ', city: 'w_mecca', kind: 'desert', at: {up: 7, down: 7}, seed: 178, geo: [26.8, 37.95], line: [[35.44, 30.33], [36.57, 28.38], [37.95, 26.79], [39.61, 24.47], [39.826, 21.4225]],
        hint: '北はペトラ、南はメッカ。途中に、岩に墓を彫った町ヘグラと、椰子のオアシス、ヤスリブ。',
        rec: ['hegra', [9, 3], 'ヘグラの壁を直した碑文', 'ヘグラ（現マダーイン・サーリフ）は、ペトラの南東およそ500 kmにあるナバテア人の町で、岩に彫った墓で知られる。ナバテア王国は106年にローマのアラビア属州となった。ここで見つかったラテン語の碑文は、マルクス・アウレリウス帝のために、「年を経て崩れた壁」（vallum vetustate dilabsum。vallum は一部復元）を「ヘグラの人々の町」（civitas Hegrenorum）が自費で直したと記す。総督ユリウス・フィルマヌスのもと、第3キュレナイカ軍団の百人隊長たちが工事を督励し、町の第一人者、ハイヤーンの子アムルが作業を受け持った。', srcHeg, '175〜180年（皇帝の称号から）', [srcHeg, srcHegUN, srcHegW]]});
    }
    /*mh-mecca-end*/
    /*mh-east-towns*/
    // Philadelphia (Amman) beside the Via Nova Traiana; Ecbatana (Hamadan) with the high road from Ctesiphon across the Zagros.
    // Records summarise the cited sources; the people and what they say are invented.
    {
      const srcPh = {title: 'Wikipedia, Philadelphia (Amman)', url: W('Philadelphia_(Amman)')}, srcAm = {title: 'Wikipedia, Amman', url: W('Amman')};
      const srcTh = {title: 'Wikipedia, Roman Theatre (Amman)', url: W('Roman_Theatre_(Amman)')}, srcThL = {title: 'Wikipedia, List of Roman theatres', url: W('List_of_Roman_theatres')};
      const srcHe = {title: 'Wikipedia, Temple of Hercules (Amman)', url: W('Temple_of_Hercules_(Amman)')}, srcCit = {title: 'Wikipedia, Amman Citadel', url: W('Amman_Citadel')};
      const phi = city({id: 'w_philadelphia', name: 'フィラデルフィア', ancient: 'Philadelpheia（現アンマン）', region: 'アラビア属州・デカポリスの町', area: 'レヴァント', lat: 31.953, lng: 35.936, profile: 'levant',
        sub: '城塞の丘と、谷あいの劇場', layout: {seed: 181, temple: [4, 1], green: 3},
        desc: 'いまのアンマン。前3世紀にプトレマイオス2世フィラデルフォスが町を建て直して自分の添え名をつけ、ローマ時代を通じてフィラデルフィアと呼ばれた。デカポリスの一つで、106年からはアラビア属州の町。2世紀に劇場やニュンファイオンが建ち、北の丘の上には大神殿が立つ。西の門はトラヤヌスの新道へ。', ref: srcPh, dx: 12, dy: -4});
      rec(phi, 'name', [4, 6], '「アンマン」に戻る前の名', 'プトレマイオス2世フィラデルフォス（在位前283〜246年）は、アンモン人の古い都を占領して建て直し、自分の添え名からフィラデルフィアと名づけた。前63年にローマの支配下に入ってデカポリスの一つとなり、106年にアラビア属州に組み入れられた。セム語の古い名にもとづく「アンマン」に戻るのは、7世紀のイスラームの征服の後である。', srcPh, '前3世紀〜7世紀', 'archive', [srcPh, srcAm]);
      rec(phi, 'theatre', [10, 8], '谷あいの劇場', '城塞の丘の向かい、南の丘のふもとに造られた劇場。座席はおよそ6000、観客席の直径は約102 m。柱のギリシア語碑文によれば、アントニヌス・ピウス帝（在位138〜161年）をたたえて建てられた。すぐ隣に小さなオデイオンがある。アッダーの時代には、建ってから百年ほどたっている。', srcTh, '2世紀半ば', 'archive', [srcTh, srcThL]);
      rec(phi, 'temple', [5, 3], '城塞の丘の大神殿', '北の丘の上に立つ大神殿は、ふつう「ヘラクレス神殿」と呼ばれるが、この呼び名は確かではない。碑文によれば、ゲミニウス・マルキアヌスがアラビア属州の総督だった161〜166年に建てられ、谷の劇場とほぼ同じ時期にあたる。', srcHe, '161〜166年', 'archive', [srcHe, srcCit]);
      person(phi, 'porter', '隊商宿の荷受け ザブダ', 'palmyra_noble', [9, 5], '新道を行く隊商は、たいていここで一晩休む。北はボストラ、南はペトラだ。', [
        ['劇場では何をやるの？', '祭りの日には芝居や競技がある。丘の斜面をそのまま客席にしてあるから、後ろの席でも声が届くんだ。'],
        ['丘の上の神殿は誰の神殿？', '町の者は大神殿と呼ぶだけさ。ヘラクレスの神殿だと言う旅人もいるが、わしは碑を読めないのでね。']]);
      const srcEc = {title: 'Encyclopaedia Iranica, Ecbatana', url: 'https://www.iranicaonline.org/articles/ecbatana/'}, srcCap = {title: 'Encyclopaedia Iranica, Capital Cities', url: 'https://www.iranicaonline.org/articles/capital-cities/'};
      const srcLion = {title: 'Encyclopaedia Iranica, Hamadān vii. Monuments', url: 'https://www.iranicaonline.org/articles/hamadan-vii/'}, srcEcW = {title: 'Wikipedia, Ecbatana', url: W('Ecbatana')};
      const ecb = city({id: 'w_ecbatana', name: 'エクバタナ', ancient: 'Ekbatana / Hamgmatāna（現ハマダーン）', region: 'メディア・アルヴァンド山のふもと', area: 'イランと東方', lat: 34.8, lng: 48.517, profile: 'anatolia',
        sub: 'メディアの古い都、ザグロスを越える大道の町', layout: {seed: 183, dense: true, green: 0},
        desc: 'いまのハマダーン。メディア王国の都、アケメネス朝の夏の都で、標高およそ1800 m、アルヴァンド山（古典のオロンテス山）の東のふもとにある。ザグロス山脈の中ほどを東西に抜ける大道を押さえる町で、アルサケス朝の王もここで夏を過ごした。西の道はザグロスを下ってクテシフォンへ。', ref: srcEc, dx: -12, dy: -6, anchor: 'end'});
      rec(ecb, 'summer', [4, 3], '王たちの夏の都', 'ストラボンによれば、パルティアの王たちは冬をクテシフォンで、夏をエクバタナで過ごした。アルサケス朝はここに王の造幣所も置いた。『イラン百科事典』によれば、町は226年までパルティアの支配下にあり、メディア州の総督の座はサーサーン朝の時代まで続いた。アッダーの時代は、支配者がサーサーン朝に替わって数十年のころにあたる。', srcEc, '前2世紀〜3世紀', 'archive', [srcEc, srcCap, srcEcW]);
      rec(ecb, 'palace', [10, 3], 'ポリュビオスの語る宮殿', 'ポリュビオス（10.27）は、エクバタナの王宮について語る。『イラン百科事典』は、アケメネス朝の王たちの壮麗な宮殿、王の文書庫（エズラ記6章）、宝物庫、そしてアンティオコス3世に略奪されたアナーヒターの神殿を挙げる。発掘では、ギリシア・パルティア風の石灰岩の柱頭や、乱れた状態の柱の礎石が見つかっている。', srcCap, '前6世紀〜前3世紀の記事', 'archive', [srcCap, srcEc]);
      rec(ecb, 'lion', [5, 8], '石の獅子', 'ハマダーンに残る「石の獅子」は、黄色い砂岩に彫られた、脚を失った伏せた獅子の像。もとは町の門の近く、ホラーサーンへの道を見下ろす丘の上にあった。10世紀のマスウーディーは、アレクサンドロスが町を守る護符として彫らせたという言い伝えを記す。言い伝えのとおりかどうかは確かめられない。', srcLion, '年代不詳（言い伝えはアレクサンドロスに帰す）');
      person(ecb, 'guide', '峠の道案内 ファルナク', 'sasanian_scholar', [9, 6], '冬の峠は雪で閉じる。山を越えるなら、春を待つことだ。', [
        ['この町は誰の都だったの？', '昔はメディアの王、それからペルシアの王の夏の都だ。アルサケスの王たちも夏はここで過ごした。いまはサーサーンの王の役人がいる。'],
        ['西へはどう行く？', '大道を西へ。峠をいくつも越えてザグロスを下れば、ティグリスのほとり、クテシフォンに着く。']]);
      road({id: 'w_road_khorasan', title: 'ザグロスを越える大道', sub: 'クテシフォンから東へ、ザグロスの峠を越えてエクバタナへ', city: 'w_ecbatana', kind: 'hills', at: {left: 5, right: 5}, seed: 182, geo: [34.4, 46.6], line: [[44.58, 33.09], [45.86, 34.46], [47.44, 34.39], [48.517, 34.8]],
        hint: '西はクテシフォン、東はエクバタナ。途中にベヒストゥーンの岩壁。',
        rec: ['bisotun', [6, 3], 'ベヒストゥーンの岩壁', 'この大道のかたわら、ベヒストゥーンの岩壁には、ダレイオス1世の碑文が刻まれている。碑文は古代ペルシア語でエクバタナを「ハムグマターナ」と呼ぶ（DB 2.76以下）。ザグロス山脈の中ほどを東西に抜けるこの道の要を、エクバタナが押さえていた。', srcEc, '前6世紀末の碑文', [srcEc]]});
    }
    /*mh-east-towns-end*/
    /*mh-far-east*/
    // The East beyond Media: Merv, Bactra, the towns of Gandhara (Purushapura, Taxila, Bazira) and Alexandria Eschate, with the
    // long roads that join them. Records summarise the cited sources; no source takes Adda this far east (the eastern
    // mission is ascribed to Mar Ammo), and the people and what they say are invented.
    {
      const IR = t => 'https://www.iranicaonline.org/articles/' + t + '/';
      const srcMv = {title: 'UNESCO World Heritage, State Historical and Cultural Park “Ancient Merv”', url: UN(886)}, srcMg = {title: 'Wikipedia, Margiana', url: W('Margiana')}, srcMvW = {title: 'Wikipedia, Merv', url: W('Merv')};
      const srcKh = {title: 'Encyclopaedia Iranica, Khorasan xxiv. Monuments of Khorasan', url: IR('khorasan-xxiv-monuments-of-khorasan')};
      const srcBa = {title: 'Encyclopaedia Iranica, Bactria i. Pre-Islamic period', url: IR('bactria/bactria-i-pre-islamic-period')}, srcBaM = {title: 'Encyclopaedia Iranica, Balḵ vi. Monuments of Balḵ', url: IR('bal%E1%B8%B5-vi-monuments-of-bal%E1%B8%B5')};
      const srcKS = {title: 'Wikipedia, Kushano-Sasanian Kingdom', url: W('Kushanshahs')}, srcKing = {title: 'Encyclopaedia Iranica, Kingship v. In Eastern Iranian Lands', url: IR('kingship/kingship-v-in-eastern-iranian-lands')};
      const srcPe = {title: 'Wikipedia, Peshawar', url: W('Peshawar')}, srcKa = {title: 'Wikipedia, Kanishka Stupa', url: W('Kanishka_Stupa')}, srcKan = {title: 'Wikipedia, Kanishka', url: W('Kanishka')};
      const srcSKZ = {title: 'UNESCO, History of Civilizations of Central Asia III: The Kushano-Sasanian Kingdom', url: 'https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_III%20silk%20road_the%20kushano-sasanian%20kingdom.pdf'};
      const srcTx = {title: 'Wikipedia, Taxila', url: W('Taxila_(ancient)')}, srcGa = {title: 'Wikipedia, Gandhara', url: W('Gandh%C4%81ra')}, srcHP = {title: 'Wikipedia, History of Peshawar', url: W('Purushapura')};
      const srcBz = {title: 'E. Iori & L. M. Olivieri, The Kushano-Sasanian Phases at Barikot, Swat, Ancient Pakistan 30 (2019)', url: 'https://arca.unive.it/retrieve/e4239ddd-b471-7180-e053-3705fe0a3322/02_LMO.pdf'}, srcBzD = {title: 'Dawn, Traces of Alexander city found in Swat (2019)', url: 'https://www.dawn.com/news/1479138'};
      const srcAE = {title: 'Livius, Alexandria Eschate', url: 'https://livius.org/articles/place/alexandria-eschate'}, srcAEW = {title: 'Wikipedia, Alexandria Eschate', url: W('Alexandria_Eschate')}, srcEx = {title: 'Encyclopaedia Iranica, Excavations iii. In Central Asia', url: IR('excavations-iii')};
      const FAR = 'イランと東方';
      // mud-brick towns of the cooler East: the colours of Mesopotamia, but 'limestone' keeps the game from planting date palms beside the records
      PROFILES.east = {...PROFILES.meso, terrain: 'limestone'};
      const mrv = city({id: 'w_merv', name: 'メルヴ', ancient: 'Antiocheia Margianē / Marw（現マル近郊）', region: 'マルギアナ・ムルガーブ川のオアシス', area: FAR, lat: 37.66, lng: 62.19, profile: 'east', theme: 'mesopotamia',
        sub: '土の城壁に囲まれたオアシスの大都市', layout: {seed: 191, dense: true, marks: [[1, 1, 'F'], [14, 1, 'F'], [1, 9, 'F'], [14, 9, 'F']], green: 0},
        desc: 'カラクム砂漠の南、ムルガーブ川のオアシスの都市。セレウコス朝のアンティオコス1世が建て直して「マルギアナのアンティオケイア」と名づけ、パルティアとサーサーン朝の時代を通じて栄えた。西の道はエクバタナへ、東の道はバクトラへ。', ref: srcMv, dx: 0, dy: -12, anchor: 'middle'});
      rec(mrv, 'walls', [4, 3], '二つの城壁の町', '古い城塞エルク・カラ（約20 ha）は、濠をめぐらした多角形の土の城で、城壁はいまも30 mほどの高さで残る。その南に広がるギャウル・カラは、一辺およそ2 kmのほぼ四角い町で、ヘレニズム期に築かれ、パルティアとサーサーン朝の時代の都市だった。アンティオコス1世（在位前281〜261年）が町を建て直し、「マルギアナのアンティオケイア」と名づけたとされる。', srcMv, '前3世紀〜サーサーン朝', 'archive', [srcMv, srcMvW]);
      rec(mrv, 'mission', [10, 7], '東方への宣教', 'マルギアナには、3世紀の半ばからマニ教徒の共同体があったことが知られる。マニ教の伝承は、マニが弟子のマール・アンモーを東方へ遣わしたと伝え、西方へ向かったアッダーと対をなす。メルヴには仏教の僧院もあった。シャープール1世の碑文は、メルヴ、ヘラート、アバルシャフルを東の国境の町に数える。アッダーがここまで来たことを示す史料はない。', srcMg, '3世紀半ば', 'archive', [srcMg, srcKh]);
      person(mrv, 'guard', '城門の番兵 ミフルダート', 'sasanian_scholar', [9, 5], '東から来る隊商は、ここで砂漠の砂を落とす。西から来る者は、ここで水を積む。', [
        ['この町はどのくらい古いの？', '北の古い城は、ペルシアの王たちの時代からある。南の大きな町は、ギリシア人の王が建て直したそうだ。'],
        ['東へはどう行く？', '砂漠を越えてオクソスの川のほうへ。川の南の平野に、バクトラの町がある。']]);
      const bac = city({id: 'w_bactra', name: 'バクトラ', ancient: 'Baktra / Zariaspa（現バルフ）', region: 'バクトリア・オクソス川の南の平野', area: FAR, lat: 36.758, lng: 66.899, profile: 'east', theme: 'mesopotamia',
        sub: 'バクトリアの都、クシャーンの国の中心', layout: {seed: 192, dense: true, marks: [[1, 1, 'F'], [14, 1, 'F'], [1, 9, 'F'], [14, 9, 'F']], green: 0},
        desc: 'ヒンドゥークシュとオクソス川のあいだの平野にある、バクトリアの都。古代の町は、いまのバルフの城塞（バーラー・ヒサール）の下に深く埋もれている。3世紀にはサーサーン朝がクシャーン朝からこの地方を奪い、「クシャーンの国」（クシャーンシャフル）として治めた。西の道はメルヴへ、南の道はヒンドゥークシュを越えてガンダーラへ、北の道はソグディアナへ。', ref: srcBa, dx: 10, dy: 12});
      rec(bac, 'walls', [4, 3], '重なる土の城壁', 'バルフには、時代ごとに積み重なった土の城壁が長く残り、城塞と南側では高さ20 mを超える。インドへ向かう隊商路に沿って南に町が広がり、ギリシア人の時代の終わりかクシャーン朝のころに、城壁の内側が最初に広げられた。古いバクトラそのものは城塞の下に埋もれ、ほとんど掘られていない。', srcBaM, 'ヘレニズム期〜クシャーン朝', 'archive', [srcBaM, srcBa]);
      rec(bac, 'kushanshahr', [10, 3], 'クシャーンの国', '3世紀、サーサーン朝は衰えたクシャーン朝からバクトリアを奪い、サーサーン朝の総督が「クシャーン王」（クシャーンシャー）を名のり、バルフを都に治めた。どのような手段で支配を広げたのかはまだはっきりしないが、3世紀の末までに、この地方は「クシャーンの国」という半ば自立した領域として組み込まれた。アッダーの時代は、その移り変わりのさなかにあたる。', srcKS, '3世紀', 'archive', [srcKS, srcKing]);
      person(bac, 'merchant', '隊商の商人 ヴァフシュ', 'pattig', [9, 6], 'ここは道の分かれ目だ。西へ行けばペルシア、南の峠を越えればインド、北へ川を渡ればソグドの国。', [
        ['いまは誰が治めているの？', '昔はクシャーンの大王だった。いまはペルシアの王の代官が「クシャーンの王」を名のって治めている。'],
        ['南へはどう行く？', 'ヒンドゥークシュの峠を越える。雪の季節は避けることだ。峠を下れば、プルシャプラのあるガンダーラに出る。']]);
      const pur = city({id: 'w_purushapura', name: 'プルシャプラ', ancient: 'Puruṣapura（現ペシャーワル）', region: 'ガンダーラ・カーブル川の平野', area: FAR, lat: 34.01, lng: 71.58, profile: 'east', theme: 'mesopotamia',
        sub: 'カニシカ王の都と、大塔', layout: {seed: 193, temple: [10, 2], green: 0},
        desc: 'ガンダーラの平野の町。2世紀、クシャーン朝のカニシカ王の都となり、町の外に大きな仏塔が建てられた。シャープール1世の碑文は、自分の支配が「プシュカブール（ペシャーワル）まで」及ぶと述べる。西の道はヒンドゥークシュを越えてバクトラへ、東の道はインダスを渡ってタクシラへ。', ref: srcPe, dx: -10, dy: 12, anchor: 'end'});
      rec(pur, 'stupa', [10, 4], 'カニシカの大塔', '町の外のシャー・ジー・キー・デーリーで、1908〜09年にD. B. スプーナーが大塔の基壇を掘り出した。基壇の直径は約87 mと見積もられ、舎利容器（カニシカの小箱）が見つかった。法顕、宋雲、玄奘ら中国の僧は、この塔をインドで最も高い塔として記す。塔の上部は木造で、高さは伝わる数字に幅があり、3世紀の姿は確かでない。', srcKa, '2世紀の創建', 'archive', [srcKa, srcKan, srcPe]);
      rec(pur, 'border', [4, 6], 'シャープール1世の碑文の「プシュカブール」', 'シャープール1世（在位241〜271年ごろ）のナクシェ・ロスタムの碑文は、「イランと非イランの諸王の王」の国が、クシャーンの国を含み「プシュカブール（ペシャーワル）まで」及ぶと述べる。ガンダーラでは、3世紀半ばはクシャーン朝からサーサーン朝の支配へ移る時期にあたる。', srcSKZ, '3世紀半ば', 'archive', [srcSKZ, srcKS]);
      person(pur, 'monk', '僧院の僧 ダルマミトラ', 'egyptian_priest', [9, 6], '大王カニシカが建てた塔は、平野のどこからでも見える。遠い国の僧も、あの塔を拝みに来る。', [
        ['どこから人が来るの？', '北の峠を越えてバクトリアから、東のインダスの向こうから。商人も僧も、この町で道を乗り換える。'],
        ['東へはどう行く？', '平野を東へ行き、インダスを渡る。川の向こうがタクシラだ。']]);
      const tax = city({id: 'w_taxila', name: 'タクシラ', ancient: 'Takṣaśilā / Taxila', region: 'ガンダーラ・インダスの東', area: FAR, lat: 33.75, lng: 72.83, profile: 'levant',
        sub: 'クシャーンの町シルスフと、仏教の僧院', layout: {seed: 194, dense: true, temple: [4, 1], green: 0},
        desc: 'インダスの東岸、南アジアと中央アジアを結ぶ道の要にある町。インド・ギリシア人、インド・スキタイ人、インド・パルティア人、クシャーン朝が次々にここを都とした。クシャーン朝の町がシルスフで、まわりにダルマラージカーなどの仏塔と僧院がある。西の道はインダスを渡ってプルシャプラへ。', ref: srcTx, dx: 12, dy: 6});
      rec(tax, 'sirsukh', [4, 3], 'クシャーンの町シルスフ', 'タクシラには時代の違う町の跡が並び、その最も新しいものが、クシャーン朝の築いた城壁の町シルスフである。カニシカ王が築いたとされる。5世紀にフン族がタクシラを荒らし、7世紀に訪れた玄奘は、衰えた町として記している。', srcTx, '2世紀〜5世紀', 'archive', [srcTx]);
      rec(tax, 'coins', [10, 7], 'サーサーン朝はここまで来たか', 'インダスの東のタクシラで、サーサーン朝の貨幣がまとまって出るのは、シャープール2世（在位309〜379年）とシャープール3世の時代からである。このことから、サーサーン朝の支配がインダスを越えたのは4世紀のことと考えられている。アッダーの時代のタクシラは、まだクシャーン朝の町である。', srcKS, '3〜4世紀', 'archive', [srcKS]);
      person(tax, 'student', '僧院の学生 ブッダラクシタ', 'greek_philosopher', [9, 5], 'この町には、遠くから学びに来る者が多い。わたしも山の向こうから来た。', [
        ['どんな人がこの町を治めてきたの？', 'ギリシア人の王、サカの王、パルティアの王、それからクシャーンの大王。町の跡が、時代ごとに別の場所にある。'],
        ['西へはどう行く？', 'インダスを渡って平野を西へ。プルシャプラの大塔が見えてくる。']]);
      const baz = city({id: 'w_bazira', name: 'バジーラ', ancient: 'Bazira / Vajirasthāna（現バリコット）', region: 'ウッディヤーナ・スワートの谷', area: FAR, lat: 34.68, lng: 72.21, profile: 'anatolia',
        sub: 'スワートの谷の、城壁の町', layout: {seed: 195, dense: true, sea: [{side: 'up', w: 2}], green: 0},
        desc: 'スワートの谷の町。アレクサンドロスの歴史家がバジーラと呼ぶ町にあたり、イタリアの調査隊が長く発掘している。3世紀半ば、クシャーノ・サーサーン期の町は地震が重なって縮み、下町は3世紀の末から4世紀の初めに放棄された。アッダーの時代は、町が衰えはじめるころにあたる。北はスワート川。南の道はガンダーラの平野へ。', ref: srcBz, dx: 10, dy: -10});
      rec(baz, 'quake', [4, 4], '地震と町の終わり', '発掘によれば、3世紀半ばのクシャーノ・サーサーン期の二つの建築期は、どちらも地震による破壊で終わっている。住まいは狭まり、建物の一部は捨てられ、一部は作り変えられた。最後の地震が決定的となり、下町は放棄された。その後、丘のふもとにもっと小さな町が建て直され、のちの碑文はそれをヴァジラスターナと呼ぶ。', srcBz, '3世紀半ば〜4世紀初め', 'archive', [srcBz, srcBzD]);
      person(baz, 'mason', '石工 シヴァラクシタ', 'pattig', [9, 6], 'また壁にひびが入った。地が揺れるたびに積み直すが、町を出ていく者も増えた。', [
        ['この谷はどこへ通じているの？', '川をさかのぼれば雪の山、下ればガンダーラの平野だ。僧院へ参る者が、この谷をよく通る。'],
        ['南へはどう行く？', '峠を越えて平野へ下りる。西へ行けばプルシャプラ、東へ行けばインダスの渡しとタクシラだ。']]);
      const aes = city({id: 'w_alexandria_eschate', name: 'アレクサンドリア・エスカテー', ancient: 'Alexandreia Eschatē（現ホジェンド付近）', region: 'ソグディアナの果て・ヤクサルテス川の南岸', area: FAR, lat: 40.286, lng: 69.617, profile: 'east', theme: 'mesopotamia',
        sub: 'アレクサンドロスの「最果ての」町', layout: {seed: 196, sea: [{side: 'up', w: 2}], marks: [[1, 4, 'F'], [14, 4, 'F'], [1, 9, 'F'], [14, 9, 'F']], green: 0},
        desc: '前329年、アレクサンドロスがヤクサルテス川（シル・ダリヤ）の南岸、フェルガナの谷の南西の端に建てた町。いまのホジェンドかその近くとされるが、見つかっているのは城壁の跡とヘレニズム期の土器片が少しだけで、発掘は進んでいない。3世紀にこのギリシア語の名がまだ使われていたことを示す史料はなく、ゲームでは「地理書に残る名の町」として描く。南の道はソグディアナを経てバクトラへ。', ref: srcAE, dx: -10, dy: -10, anchor: 'end'});
      rec(aes, 'found', [5, 6], '最果てのアレクサンドリア', 'アレクサンドロスは、傷病のマケドニア兵とギリシア人の傭兵、土地の人々を住まわせて、この町を建てた。まわりはソグド人の土地で、もっとも近いギリシア人の町からもおよそ300 km北に離れていた。現在のホジェンドの近くで城壁の跡とヘレニズム期の土器片が見つかっているが、それ以上はほとんど掘られていない。', srcAE, '前329年の創建', 'archive', [srcAE, srcAEW]);
      person(aes, 'ferryman', '渡し守 ヴァルズ', 'pattig', [9, 7], '川の向こうは草原だ。馬に乗る人々が、毛皮と馬を持って渡ってくる。', [
        ['この町は誰が建てたの？', '遠い昔、西から来た王が建てたと聞く。城壁の古い土台は、その頃のものだそうだ。'],
        ['南へはどう行く？', '川を離れて南西へ。マラカンダの町を過ぎ、オクソスを渡れば、バクトラに着く。']]);
      road({id: 'w_road_parthia', title: 'ホラーサーンの大道', sub: 'エクバタナから東へ、ラガイとアバルシャフルを経てメルヴへ', city: 'w_merv', kind: 'steppe', at: {left: 5, right: 5}, seed: 197, geo: [36.0, 55.5], line: [[48.517, 34.8], [51.44, 35.59], [54.04, 36.17], [58.8, 36.21], [62.19, 37.66]],
        hint: '西はエクバタナ、東はメルヴ。途中にラガイ、アバルシャフル。',
        rec: ['abarshahr', [6, 3], '東の国境の町々', 'シャープール1世の碑文は、東の国境の町としてメルヴ、ヘラート、アバルシャフル（のちのニーシャープールの地方）などを挙げる。エクバタナから東へ向かうこの道は、アルサケス朝が都の一つを置いたラガイ（現テヘラン近郊）を通る。距離は大きく縮めてある。', srcKh, '3世紀', [srcKh]]});
      road({id: 'w_road_margiana', title: 'マルギアナからバクトリアへ', sub: 'メルヴから東へ、砂漠を越えてバクトラへ', city: 'w_bactra', kind: 'desert', at: {left: 5, right: 5}, seed: 198, geo: [37.0, 64.6], line: [[62.19, 37.66], [64.2, 36.9], [66.899, 36.758]],
        hint: '西はメルヴ、東はバクトラ。',
        rec: ['plain', [8, 3], 'オクソスの南の平野', 'バクトリアは、もとはヒンドゥークシュとオクソス川（アム・ダリヤ）のあいだの平野をさす。バルフ、タシュクルガン、クンドゥーズなどの川から水を引く耕地のオアシスが、平野に点々と連なっていた。', srcBa, '古代', [srcBa]]});
      road({id: 'w_road_hindukush', title: 'ヒンドゥークシュを越える道', sub: 'バクトラから南へ、峠を越えてガンダーラへ', city: 'w_purushapura', kind: 'hills', at: {up: 7, right: 5}, seed: 199, geo: [35.0, 69.3], line: [[66.899, 36.758], [68.0, 35.6], [69.3, 34.99], [71.58, 34.01]],
        hint: '北はバクトラ、東はプルシャプラ。途中にカーピシー。',
        rec: ['kapisi', [5, 7], '山を越えた人と教え', 'バクトリアとガンダーラは、ヒンドゥークシュの峠で結ばれていた。人々はよく旅をし、インドの僧がこの道で仏教をバクトリアへ伝えた。途中のカーピシー（現ベグラーム付近）は、ガンダーラの都の一つに数えられる。', srcBa, 'クシャーン朝の時代', [srcBa, srcGa]]});
      road({id: 'w_road_gandhara', title: 'ガンダーラの平野の道', sub: 'プルシャプラから東へ、インダスを渡ってタクシラへ。北はスワートの谷へ', city: 'w_taxila', kind: 'steppe', at: {left: 5, right: 5, up: 7}, seed: 200, geo: [34.1, 72.2], line: [[71.58, 34.01], [71.74, 34.15], [72.36, 34.0], [72.83, 33.75]],
        hint: '西はプルシャプラ、東はタクシラ、北はスワートの谷のバジーラ。途中に古い都プシュカラーヴァティー。',
        rec: ['pushkalavati', [4, 3], '古い都プシュカラーヴァティー', 'ガンダーラの中心は、インダス、スワートの谷、カーブル川に囲まれた地方で、主な町はタクシラとプシュカラーヴァティー（現チャールサッダ付近）だった。2世紀にカニシカ王が都をプシュカラーヴァティーからプルシャプラへ移したとされる。', srcGa, '前6世紀〜2世紀', [srcGa, srcHP]]});
      road({id: 'w_road_sogdiana', title: 'ソグディアナの道', sub: 'バクトラから北へ、オクソスを渡り、マラカンダを経てヤクサルテス川へ', city: 'w_alexandria_eschate', kind: 'steppe', at: {up: 7, down: 7}, seed: 201, geo: [39.0, 67.5], line: [[66.899, 36.758], [67.27, 37.22], [66.97, 39.67], [69.617, 40.286]],
        hint: '南はバクトラ、北はアレクサンドリア・エスカテー。途中にマラカンダ（現サマルカンド）。',
        rec: ['marakanda', [6, 4], 'ソグディアナとマラカンダ', '中央アジアには、バクトラ、メルヴ、サマルカンド（古代のマラカンダ）のような大きな都市があり、その堅固な城壁が調べられている。シャープール1世の碑文は、自分の国の境が「ソグド」と「シャーシュ（タシュケント）」のあたりにまで及ぶと述べる。', srcEx, '3世紀', [srcEx, srcSKZ]]});
    }
    /*mh-far-east-end*/
    const shi = city({id: 'w_shibam', name: 'シバーム', ancient: 'Shibām / Šbm（ハドラマウト）', region: 'ワーディー・ハドラマウトの谷', area: 'アクスムとアラビア', lat: 15.927, lng: 48.627, profile: 'arabia', theme: 'desert',
      sub: 'ハドラマウトの谷の町', layout: {seed: 75, dense: true, green: 4},
      desc: 'ワーディー・ハドラマウトの谷の町。最初の碑文は3世紀に現れる。西の道はシャブワとマアリブを経てサナアへ通じます。', ref: SRC.shibam, dx: -12, dy: -8, anchor: 'end'});
    rec(shi, 'capital', [4, 3], 'シャブワの後を継いだ町', 'シバームに関する最初の碑文は3世紀のもの。ハドラマウト王国の都はもとシャブワだったが、300年ごろシャブワが滅ぼされると、シバームが新しい都となった。アッダーの時代には、まだシャブワが王都だった。', SRC.shibamUN, '3世紀', 'archive', [SRC.shibamUN, SRC.shibam]);
    rec(shi, 'towers', [10, 7], '後世の比較：泥煉瓦の高層住宅', '「砂漠のマンハッタン」と呼ばれる泥煉瓦の高層住宅の多くは、1532年の洪水の後に建て直された16世紀以降のもの。3世紀のシバームの姿とは区別する。', SRC.shibamUN, '後世（16世紀以降）');
    person(shi, 'brick', '泥煉瓦を作る男 アウサーン', 'pattig', [9, 3], '谷の泥と藁を混ぜて、日に干す。洪水が来れば、また作り直すのさ。', [
      ['乳香はどこで採れるの？', 'もっと東の、海に近い山の木だ。樹皮に傷をつけて、白い涙を集める。それをシャブワへ運ぶのさ。'],
      ['西へはどう行く？', 'シャブワ、それからマアリブ、サナア。乳香を運ぶ道を、逆にたどるんだ。']]);
    return {cyr, lep, car, bar, mer, aks, san, shi};
  }

  // ================================================================= roads and crossings
  function buildRoads() {
    const R = road, V = voyage;
    // Asia Minor trunk road (the route later followed by the Bordeaux pilgrim, 333)
    V({id: 'w_bosporus', title: 'ボスポロス海峡の渡し', sub: 'ビュザンティオン（西）とカルケドン（東）のあいだ', city: 'w_byzantion', geo: [41.0, 29.0], line: [[28.977, 41.008], [29.03, 40.99]],
      hint: '西はビュザンティオン、東はカルケドン。海峡の流れは北（黒海）から南（プロポンティス）へ速い。'});
    R({id: 'w_road_bithynia', title: 'ニコメディア湾沿いの道', sub: 'カルケドンからニコメディアへ', city: 'w_nicomedia', kind: 'coast_n', at: {left: 6, right: 6, cy: 6}, seed: 101, theme: 'levant', geo: [40.85, 29.45], line: [[29.03, 40.99], [29.45, 40.8], [29.918, 40.765]],
      hint: '西はカルケドン、東はニコメディア。北の海はアスタコス湾（イズミット湾）。'});
    R({id: 'w_road_nicaea', title: 'ニカイアへの峠道', sub: 'ニコメディアから南へ山を越える', city: 'w_nicaea', kind: 'hills', at: {up: 7, down: 7}, seed: 102, theme: 'levant', geo: [40.6, 29.8], line: [[29.918, 40.765], [29.82, 40.6], [29.721, 40.429]],
      hint: '北はニコメディア、南はニカイア。'});
    R({id: 'w_road_galatia', title: 'ガラティアへの道（ユリオポリス経由）', sub: 'ニカイアから高原のアンキュラへ', city: 'w_ankyra', kind: 'steppe', at: {left: 5, right: 5}, seed: 103, geo: [40.2, 31.3], line: [[29.721, 40.429], [31.2, 40.2], [32.858, 39.941]],
      hint: '西はニカイア、東はアンキュラ。333年のボルドーの巡礼者も、ほぼこの道筋をたどった。'});
    R({id: 'w_road_paphlagonia', title: 'パフラゴニアを越える道', sub: 'アンキュラから北の黒海岸シノペへ', city: 'w_sinope', kind: 'hills', at: {up: 7, down: 7}, seed: 104, geo: [41.0, 34.0], line: [[32.858, 39.941], [33.6, 40.6], [35.151, 42.026]],
      hint: '南はアンキュラ、北はシノペ。山地を抜けて黒海岸へ下る。'});
    R({id: 'w_road_cappadocia', title: 'カッパドキアへの道', sub: 'アンキュラから東のカイサレイアへ', city: 'w_caesarea_cap', kind: 'steppe', at: {left: 5, right: 5}, seed: 105, geo: [39.3, 34.2], line: [[32.858, 39.941], [34.2, 39.3], [35.487, 38.722]],
      hint: '西はアンキュラ、東はカッパドキアのカイサレイア。'});
    R({id: 'w_road_tyana', title: 'テュアナとキリキアの門', sub: 'アンキュラから南へ、タウロス山脈の峠を越えてタルソスへ', city: 'w_tarsus', kind: 'hills', at: {up: 6, down: 7}, seed: 106, geo: [37.6, 34.6], line: [[32.858, 39.941], [34.0, 38.6], [34.61, 37.83], [34.8, 37.28], [34.893, 36.918]],
      hint: '北はアンキュラ、南はキリキアの門を下ってタルソス。北東の分かれ道はカッパドキアのカイサレイアへ。'});
    R({id: 'w_road_syrian_gates', title: 'イッソス湾とシリアの門', sub: 'タルソスから東へ、峠を越えてアンティオキアへ', city: 'levant_antioch', kind: 'hills', at: {left: 6, down: 8, cx: 8, cy: 6}, seed: 107, theme: 'levant', geo: [36.7, 36.0], line: [[34.893, 36.918], [35.8, 36.95], [36.2, 36.85], [36.17, 36.59], [36.2, 36.4], [36.16, 36.2]],
      hint: '西はタルソス、南はシリアの門（ベレン峠）を越えてアンティオキア。途中、イッソス湾の奥を回る。'});
    R({id: 'w_road_aegean', title: 'イオニアの海沿いの道', sub: 'ペルガモンからスミュルナへ', city: 'w_smyrna', kind: 'coast_w', at: {up: 8, down: 8}, seed: 108, theme: 'levant', geo: [38.8, 27.1], line: [[27.184, 39.132], [27.0, 38.8], [27.139, 38.419]],
      hint: '北はペルガモン、南はスミュルナ。西にエーゲ海。'});
    R({id: 'w_road_ionia', title: 'エフェソスへの道', sub: 'スミュルナから南へ', city: 'w_ephesus', kind: 'steppe', at: {up: 7, down: 7}, seed: 109, geo: [38.2, 27.3], line: [[27.139, 38.419], [27.3, 38.2], [27.342, 37.941]],
      hint: '北はスミュルナ、南はエフェソス。'});
    R({id: 'w_road_caria', title: 'カリアの岬をめぐる道', sub: 'エフェソスから南のハリカルナッソスへ', city: 'w_halicarnassus', kind: 'coast_w', at: {up: 8, down: 8}, seed: 110, theme: 'levant', geo: [37.5, 27.4], line: [[27.342, 37.941], [27.3, 37.5], [27.424, 37.038]],
      hint: '北はエフェソス、南はハリカルナッソス。'});
    R({id: 'w_road_maeander', title: 'マイアンドロス川の谷を上る道', sub: 'エフェソスから東へ、アフロディシアスへ', city: 'w_aphrodisias', kind: 'canal', at: {left: 5, right: 5}, seed: 111, theme: 'levant', geo: [37.85, 28.0], line: [[27.342, 37.941], [28.0, 37.85], [28.724, 37.709]],
      hint: '西はエフェソス、東はアフロディシアス。蛇行するマイアンドロス川（「蛇行（meander）」の語源）の谷。'});
    R({id: 'w_road_lycus', title: 'リュコス川の谷', sub: 'アフロディシアスから北東のヒエラポリスへ', city: 'w_hierapolis', kind: 'steppe', at: {left: 5, right: 5}, seed: 112, geo: [37.8, 28.95], line: [[28.724, 37.709], [28.95, 37.8], [29.126, 37.925]],
      hint: '西はアフロディシアス、東はヒエラポリス。谷の南の岸にはラオディケイアの町もある。'});
    R({id: 'w_road_mysia', title: 'ミュシアを越えて', sub: 'ニカイアから南西へ、ペルガモンへ', city: 'w_pergamon', kind: 'hills', at: {right: 4, down: 8}, seed: 113, theme: 'levant', geo: [39.9, 28.3], line: [[29.721, 40.429], [28.6, 40.0], [27.184, 39.132]],
      hint: '北東はニカイア、南西はペルガモン。'});
    // Mesopotamian frontier
    R({id: 'w_road_zeugma', title: 'ゼウグマでユーフラテスを渡る道', sub: 'アンティオキアから東へ、エデッサへ', city: 'w_edessa', kind: 'steppe', at: {left: 5, right: 5}, seed: 121, extra: {water: [[9, 1], [9, 2], [9, 3], [9, 4], [10, 1], [10, 2], [10, 3], [10, 4], [9, 6], [9, 7], [9, 8], [9, 9], [10, 6], [10, 7], [10, 8], [10, 9]]}, geo: [37.06, 37.86], line: [[36.16, 36.2], [36.9, 36.8], [37.86, 37.06], [38.79, 37.159]],
      hint: '西はアンティオキア、東はエデッサ。ゼウグマの渡し（舟橋）でユーフラテス川を渡る。',
      rec: ['zeugma', [6, 3], 'ゼウグマの町', 'ゼウグマは「橋（くびき）」の意で、ユーフラテス川の渡河点の町だった。モザイクの豊かな邸宅で知られ、253年にサーサーン朝に攻め落とされた。', SRC.zeugma, '253年']});
    R({id: 'w_road_resaena', title: 'レサイナを経る道', sub: 'エデッサから東へ、ニシビスへ', city: 'w_nisibis', kind: 'steppe', at: {left: 5, right: 5}, seed: 122, geo: [36.85, 40.07], line: [[38.79, 37.159], [40.07, 36.85], [41.215, 37.071]],
      hint: '西はエデッサ、東はニシビス。',
      rec: ['resaena', [6, 3], 'レサイナの戦い（243年）', '243年、ゴルディアヌス3世の軍はこの町の近くでシャープール1世の軍を破り、ニシビスなどを取り戻した。翌年、皇帝は遠征中に亡くなる。', SRC.resaena, '243年']});
    R({id: 'w_road_singara', title: 'シンガラの軍営を過ぎて', sub: 'ニシビスから南へ、砂漠のハトラへ', city: 'w_hatra', kind: 'desert', at: {up: 7, down: 7}, seed: 123, geo: [36.32, 41.87], line: [[41.215, 37.071], [41.87, 36.32], [42.718, 35.588]],
      hint: '北はニシビス、南はハトラ。シンガラはローマの軍団の駐屯地だった。',
      rec: ['singara', [5, 3], 'シンガラ', 'シンガラ（現シンジャル）は山地の南の町で、セウェルス朝の時代からローマの軍団（第1パルティカ軍団）が置かれた国境の拠点だった。', SRC.singara, '3世紀']});
    R({id: 'w_road_zab', title: 'ティグリスと小ザーブ川を渡る道', sub: 'ハトラから東へ、カルハーへ', city: 'kirkuk', kind: 'steppe', at: {left: 5, right: 5}, seed: 124, extra: {water: [[6, 1], [6, 2], [6, 3], [6, 4], [6, 6], [6, 7], [6, 8], [6, 9], [11, 1], [11, 2], [11, 3], [11, 4], [11, 6], [11, 7], [11, 8], [11, 9]]}, geo: [35.5, 43.6], line: [[42.718, 35.588], [43.3, 35.5], [44.3997, 35.4669]],
      hint: '西はハトラ、東はカルハー（キルクーク）。ティグリス川と小ザーブ川を舟で渡る。'});
    // Phoenicia, Hauran and the inland road
    R({id: 'w_road_lebanon', title: 'レバノンの山を越える道', sub: 'ダマスカスから西へ、ベリュトスへ', city: 'w_berytus', kind: 'hills', at: {left: 5, right: 5}, seed: 131, theme: 'levant', geo: [33.75, 35.9], line: [[36.306, 33.511], [35.9, 33.75], [35.502, 33.896]],
      hint: '東はダマスカス、西はベリュトス。レバノン山脈とアンティ・レバノン山脈を越える。'});
    R({id: 'w_road_phoenicia', title: 'フェニキアの海沿いの道', sub: 'ベリュトスから南へ、シドンを経てテュロスへ', city: 'w_tyre', kind: 'coast_w', at: {up: 8, down: 8}, seed: 132, theme: 'levant', geo: [33.56, 35.37], line: [[35.502, 33.896], [35.37, 33.56], [35.196, 33.271]],
      hint: '北はベリュトス、南はテュロス。途中にシドンの町がある。'});
    R({id: 'w_road_ptolemais', title: 'プトレマイスを経る海沿いの道', sub: 'テュロスから南へ、カエサレアへ', city: 'levant_caesarea', kind: 'coast_w', at: {up: 8, down: 8}, seed: 133, theme: 'levant', geo: [32.92, 35.08], line: [[35.196, 33.271], [35.08, 32.92], [34.89, 32.5]],
      hint: '北はテュロス、南はカエサレア・マリティマ。途中のプトレマイス（アッコ）は港町。'});
    R({id: 'w_road_hauran', title: 'ハウランの道', sub: 'ダマスカスから南へ、ボストラへ', city: 'w_bostra', kind: 'steppe', at: {up: 7, down: 7}, seed: 134, geo: [33.0, 36.4], line: [[36.306, 33.511], [36.4, 33.0], [36.481, 32.518]],
      hint: '北はダマスカス、南はボストラ。黒い玄武岩の大地が続く。'});
    // Africa
    R({id: 'w_road_marmarica', title: 'マルマリカの海岸', sub: 'アレクサンドリアの西から、キュレナイカへ', city: 'w_cyrene', kind: 'coast_n', at: {left: 6, right: 6, cy: 6}, seed: 141, geo: [32.0, 24.5], line: [[29.4, 30.95], [27.24, 31.35], [24.5, 32.0], [21.858, 32.825]],
      hint: '東はリビア海岸の道（アレクサンドリア方面）、西はキュレネ。北に地中海。長い海岸の道のりを縮約しています。'});
    R({id: 'w_road_syrtis', title: 'シュルティス湾を回る道', sub: 'キュレネから西へ、レプティス・マグナへ', city: 'w_leptis', kind: 'coast_n', at: {left: 6, right: 6, cy: 6}, seed: 142, geo: [32.12, 20.07], line: [[21.858, 32.825], [20.07, 32.12], [19.0, 30.6], [16.5, 31.2], [14.293, 32.638]],
      hint: '東はキュレネ、西はレプティス・マグナ。大シュルティス湾の浅瀬と塩の沼に沿う。'});
    R({id: 'w_road_tripolitania', title: 'トリポリタニアの国境地帯', sub: 'レプティス・マグナから西へ、タカパエを回ってカルタゴへ', city: 'w_carthage', kind: 'desert', at: {right: 5, up: 7}, seed: 143, geo: [33.88, 10.1], line: [[14.293, 32.638], [13.18, 32.9], [10.1, 33.88], [10.6, 35.8], [10.323, 36.853]],
      hint: '東はレプティス・マグナ、北はカルタゴ。南の砂漠の縁には国境の砦（トリポリタニアのリメス）が並ぶ。',
      rec: ['limes', [5, 3], 'トリポリタニアのリメス', 'セプティミウス・セウェルスの時代、トリポリタニアの南の砂漠の縁に砦と見張りの線（リメス・トリポリタヌス）が整えられた。', SRC.limes, '3世紀初頭']});
    R({id: 'w_road_lower_nubia', title: '下ヌビアのナイル（ドデカスコイノス）', sub: 'フィラエから南へ、プリミスへ', city: 'philae', kind: 'nile_e', at: {up: 7, down: 7}, seed: 151, theme: 'egypt', bg: 'egypt', geo: [23.0, 32.4], line: [[32.8844, 24.0254], [32.87, 23.55], [32.4, 23.0], [31.98, 22.65]],
      hint: '北はフィラエ、南はさらに上流のヌビア。東にナイル。',
      rec: ['dodeka', [5, 3], '十二スコイノスの帯', 'フィラエの南、ナイル沿いの細長い地方は「ドデカスコイノス（十二スコイノス）」と呼ばれ、3世紀にはローマの支配下にあった。298年にディオクレティアヌスは国境をフィラエまで下げた。', SRC.dodeka, '3世紀（298年に放棄）']});
    R({id: 'w_road_middle_nile', title: '急湍のあいだのナイル', sub: '第2・第3急湍を越えて、ナパタへ', city: 'w_jebel_barkal', kind: 'nile_e', at: {up: 7, down: 7}, seed: 152, theme: 'desert', bg: 'egypt', geo: [20.2, 30.5], line: [[31.98, 22.65], [31.35, 21.8], [30.4, 19.6], [30.95, 18.05], [31.828, 18.535]],
      hint: '北は下ヌビア、南はナパタ（ジェベル・バルカル）。岩の多い急湍を、陸路で迂回する。'});
    R({id: 'w_road_bayuda', title: 'バユーダ砂漠の近道', sub: 'ナパタから南東へ、砂漠を横切ってメロエへ', city: 'w_meroe', kind: 'desert', at: {left: 5, down: 9}, seed: 153, bg: 'egypt', geo: [18.0, 32.8], line: [[31.828, 18.535], [32.8, 18.0], [33.749, 16.938]],
      hint: '西はナパタ、南東はメロエ。ナイルの大屈曲を避け、砂漠を横切る隊商路。',
      rec: ['bayuda', [6, 3], 'バユーダの道', 'ナイルが大きく曲がる区間を避けて、ナパタとメロエのあいだのバユーダ砂漠を横切る道が使われた。井戸を結ぶ隊商路である。', SRC.bayuda, '古代を通じて']});
    R({id: 'w_road_atbara', title: 'アトバラ川の谷を上る道', sub: 'メロエから東へ、エチオピア高原のアクスムへ', city: 'w_aksum', kind: 'steppe', at: {left: 5, right: 5}, seed: 154, bg: 'egypt', geo: [15.5, 36.4], line: [[33.749, 16.938], [35.0, 16.0], [36.4, 15.5], [38.719, 14.13]],
      hint: '西はメロエ、東はアクスム。この道筋は地理上の模式的な接続で、3世紀の隊商路として確かめられたものではありません。'});
    V({id: 'w_redsea_south', title: '紅海の南への航路', sub: 'ベレニケ（北）からアドゥリス（南）へ', city: 'w_aksum', vertical: true, geo: [19.5, 38.0], line: [[35.47, 23.91], [37.2, 20.5], [39.65, 15.27]],
      hint: '北はベレニケ、南はアクスムの港アドゥリス。1世紀の『エリュトラー海案内記』も、アドゥリスを紅海の重要な港として記す。'});
    R({id: 'w_road_adulis', title: 'アドゥリスから高原へ', sub: '紅海の港から、アクスムへ上る道', city: 'w_aksum', kind: 'hills', at: {up: 7, down: 7}, seed: 155, bg: 'egypt', geo: [14.7, 39.2], line: [[39.65, 15.27], [39.2, 14.7], [38.719, 14.13]],
      hint: '北はアドゥリスの港（紅海の航路）、南はアクスム。',
      rec: ['adulis', [5, 3], 'アドゥリスの港', '『エリュトラー海案内記』（1世紀）は、アドゥリスを象牙や鼈甲が集まる港として描き、そこから内陸の「アクスム人の都」へ数日で行けると記す。', SRC.periplus, '1世紀の記述']});
    V({id: 'w_babelmandeb', title: '紅海を渡る — アフリカからアラビアへ', sub: 'アクスム（西）から、アラビアの港ムーザを経てサナア（東）へ', city: 'w_sanaa', geo: [14.5, 41.5], line: [[38.719, 14.13], [39.65, 15.27], [41.5, 14.5], [43.25, 13.3], [44.207, 15.353]],
      hint: '西はアクスム、東はサナア。アラビア側の港ムーザ（現モカ近く）に着き、高原へ上る。'});
    R({id: 'w_road_incense', title: '乳香の道 — マアリブとシャブワ', sub: 'サナアから東へ、ハドラマウトのシバームへ', city: 'w_shibam', kind: 'desert', at: {left: 5, right: 5}, seed: 156, geo: [15.37, 47.0], line: [[44.207, 15.353], [45.33, 15.42], [47.01, 15.37], [48.627, 15.927]],
      hint: '西はサナア、東はシバーム。途中にサバの都マアリブと、ハドラマウトの都シャブワ。',
      rec: ['shabwa', [6, 3], 'ハドラマウトの都シャブワ', 'シャブワはハドラマウト王国の都で、乳香の交易の拠点だった。3世紀末にヒムヤルに滅ぼされ、都はシバームに移った。', SRC.shabwa, '3世紀', [SRC.shabwa, SRC.incense]]});
  }

  // which side of each zone joins which (each pair faces its real bearing)
  const LINKS = [
    // Asia Minor
    ['w_byzantion', 'right', 'w_bosporus', 'left'], ['w_bosporus', 'right', 'w_chalcedon', 'left'],
    ['w_chalcedon', 'right', 'w_road_bithynia', 'left'], ['w_road_bithynia', 'right', 'w_nicomedia', 'left'],
    ['w_nicomedia', 'down', 'w_road_nicaea', 'up'], ['w_road_nicaea', 'down', 'w_nicaea', 'up'],
    ['w_nicaea', 'right', 'w_road_galatia', 'left'], ['w_road_galatia', 'right', 'w_ankyra', 'left'],
    ['w_ankyra', 'up', 'w_road_paphlagonia', 'down'], ['w_road_paphlagonia', 'up', 'w_sinope', 'down'],
    ['w_ankyra', 'right', 'w_road_cappadocia', 'left'], ['w_road_cappadocia', 'right', 'w_caesarea_cap', 'left'],
    ['w_ankyra', 'down', 'w_road_tyana', 'up'], ['w_road_tyana', 'down', 'w_tarsus', 'up'],
    ['w_caesarea_cap', 'down', 'w_road_tyana', 'up', {bDoor: true, bAt: 12, bTitle: '北東・カッパドキアのカイサレイア'}],
    ['w_tarsus', 'right', 'w_road_syrian_gates', 'left'], ['w_road_syrian_gates', 'down', 'levant_antioch', 'up', {bAt: 5}],
    ['w_nicaea', 'left', 'w_road_mysia', 'right', {aDoor: true, aAt: 2, aTitle: '南西・ミュシアを越えてペルガモンへ'}], ['w_road_mysia', 'down', 'w_pergamon', 'up'],
    ['w_pergamon', 'down', 'w_road_aegean', 'up'], ['w_road_aegean', 'down', 'w_smyrna', 'up'],
    ['w_smyrna', 'down', 'w_road_ionia', 'up'], ['w_road_ionia', 'down', 'w_ephesus', 'up'],
    ['w_ephesus', 'down', 'w_road_caria', 'up'], ['w_road_caria', 'down', 'w_halicarnassus', 'up'],
    ['w_ephesus', 'right', 'w_road_maeander', 'left'], ['w_road_maeander', 'right', 'w_aphrodisias', 'left'],
    ['w_aphrodisias', 'right', 'w_road_lycus', 'left'], ['w_road_lycus', 'right', 'w_hierapolis', 'left'],
    // Upper Mesopotamia
    ['levant_antioch', 'right', 'w_road_zeugma', 'left'], ['w_road_zeugma', 'right', 'w_edessa', 'left'],
    ['w_edessa', 'right', 'w_road_resaena', 'left'], ['w_road_resaena', 'right', 'w_nisibis', 'left'],
    ['w_nisibis', 'down', 'w_road_singara', 'up'], ['w_road_singara', 'down', 'w_hatra', 'up'],
    ['w_hatra', 'right', 'w_road_zab', 'left'], ['w_road_zab', 'right', 'kirkuk', 'left', {bTitle: '西・ハトラへの道'}],
    ['ctesiphon', 'left', 'w_seleucia', 'right', {aTitle: '西・川向こうのセレウキアとヴェー・アルダシール'}],
    // Levant
    ['v15_syrian_crossroads', 'down', 'w_damascus', 'up', {aAt: 11}], ['v15_syrian_crossroads', 'up', 'w_apamea', 'down', {aAt: 11}],
    ['w_damascus', 'left', 'w_road_lebanon', 'right'], ['w_road_lebanon', 'left', 'w_berytus', 'right'],
    ['w_berytus', 'down', 'w_road_phoenicia', 'up'], ['w_road_phoenicia', 'down', 'w_tyre', 'up'],
    ['w_tyre', 'down', 'w_road_ptolemais', 'up'], ['w_road_ptolemais', 'down', 'levant_caesarea', 'up'],
    ['w_damascus', 'down', 'w_road_hauran', 'up'], ['w_road_hauran', 'down', 'w_bostra', 'up'],
    ['w_bostra', 'down', 'road_via_nova', 'up', {bDoor: true, bAt: 11, bTitle: '北東・ボストラ（新道の起点）'}],
    // Egypt
    ['road_koma', 'up', 'w_oxyrhynchus', 'right', {aDoor: true, aAt: 2, aTitle: '北西・オクシリンコス'}],
    ['narmouthis', 'down', 'w_oxyrhynchus', 'up', {aDoor: true, aAt: 5, aTitle: 'オクシリンコスへの道'}],
    ['road_koma', 'left', 'w_hermopolis', 'right', {aDoor: true, aAt: 7, aTitle: '西・ヘルモポリス'}],
    ['antinoopolis','down','w_amarna','up',{aDoor:true,aAt:8,aTitle:'南・ナイル東岸のアマルナ遺跡'}],
    ['w_hermopolis','down','w_amarna','left',{aDoor:true,aAt:7,aTitle:'南東・アマルナ遺跡への渡し'}],
    ['w_hermopolis','left','w_tuna_el_gebel','right',{aAt:5}],
    ['route_oasis', 'down', 'w_kharga', 'up', {aAt: 11}],
    // Africa
    ['road_libya_coast', 'left', 'w_paraetonium', 'right'], ['w_paraetonium', 'left', 'w_catabathmus', 'right'], ['w_catabathmus', 'left', 'w_road_marmarica', 'right'], ['w_road_marmarica', 'left', 'w_cyrene', 'right'],
    ['w_cyrene', 'left', 'w_road_syrtis', 'right'], ['w_road_syrtis', 'left', 'w_leptis', 'right'],
    ['w_leptis', 'left', 'w_road_tripolitania', 'right'], ['w_road_tripolitania', 'up', 'w_carthage', 'down'],
    ['philae', 'down', 'w_road_lower_nubia', 'up', {aAt: 11}], ['w_road_lower_nubia', 'left', 'w_talmis', 'right'], ['w_talmis', 'left', 'w_pselchis', 'right'], ['w_road_lower_nubia', 'down', 'w_road_middle_nile', 'up'],
    ['w_road_middle_nile', 'down', 'w_jebel_barkal', 'up'], ['w_jebel_barkal', 'right', 'w_road_bayuda', 'left'],
    ['w_road_bayuda', 'down', 'w_meroe', 'up'], ['w_meroe', 'right', 'w_road_atbara', 'left'], ['w_road_atbara', 'right', 'w_aksum', 'left'],
    ['berenike', 'down', 'w_redsea_south', 'up'], ['w_redsea_south', 'down', 'w_road_adulis', 'up'], ['w_road_adulis', 'down', 'w_aksum', 'up'],
    ['w_aksum', 'right', 'w_babelmandeb', 'left'], ['w_babelmandeb', 'right', 'w_sanaa', 'left'], ['ctesiphon', 'right', 'w_road_khorasan', 'left', {aDoor: true, aAt: 2, aTitle: '東・ザグロスを越えてエクバタナへ'}], ['w_road_khorasan', 'right', 'w_ecbatana', 'left'], ['w_ecbatana', 'right', 'w_road_parthia', 'left'], ['w_road_parthia', 'right', 'w_merv', 'left'], ['w_merv', 'right', 'w_road_margiana', 'left'], ['w_road_margiana', 'right', 'w_bactra', 'left'], ['w_bactra', 'down', 'w_road_hindukush', 'up'], ['w_road_hindukush', 'right', 'w_purushapura', 'left'], ['w_purushapura', 'right', 'w_road_gandhara', 'left'], ['w_road_gandhara', 'right', 'w_taxila', 'left'], ['w_road_gandhara', 'up', 'w_bazira', 'down'], ['w_bactra', 'up', 'w_road_sogdiana', 'down'], ['w_road_sogdiana', 'up', 'w_alexandria_eschate', 'down'], ['w_philadelphia', 'left', 'road_via_nova', 'right', {bDoor: true, bAt: 3, bTitle: '東・フィラデルフィア（現アンマン）'}],
    ['w_sanaa', 'right', 'w_road_incense', 'left'], ['w_road_incense', 'right', 'w_shibam', 'left'], ['w_sanaa', 'up', 'w_road_najran', 'down'], ['w_road_najran', 'up', 'w_mecca', 'down'], ['w_mecca', 'up', 'w_road_hijaz', 'down'], ['levant_petra', 'down', 'w_road_hijaz', 'up'],
    ['alexandria','up','w_piraeus','down',{aDoor:true,aAt:9,bDoor:true,bAt:7,aTitle:'アテネ・ピレウス行きの船',bTitle:'南桟橋・アレクサンドリア行き'}],
    ['w_ephesus','left','w_piraeus','right',{aDoor:true,aAt:5,bDoor:true,bAt:5,aTitle:'アテネ・ピレウス行きの船',bTitle:'東桟橋・エフェソス行き'}],
    ['w_piraeus','up','w_athens','down'],
    ['w_piraeus','left','w_rome','down',{aDoor:true,aAt:5,aTitle:'西桟橋・ポルトゥス経由ローマ行き'}]
  ];

  // ================================================================= debate opponents
  function buildDebaters() {
    const Q = (id, n, text, work, place, basis) => { QUOTES['op-' + id + '-q' + n] = {text, work, place, basis}; };
    // Carthage: a rigorist of the Novatianist party
    debater(Z('w_carthage'), {id: 'w_novatianist', name: '厳格派の長老 クレスケンス', role: 'ノウァティアヌス派に加わったカルタゴの長老（創作の人物）', portrait: 'priest', sprite: 'egyptian_priest', rank: 'III', level: 24,
      label: '背教者をめぐる試問', accolade: '悔い改めの門', type: '教会規律', theme: '迫害・背教・悔い改め', period: '250年代の場面（創作の人物）',
      intro: '一度でも偶像に香をたいた者を、教会は受け入れてはならぬ。罪を赦せるのは神だけだ。',
      stance: 'デキウス帝の迫害の証明書、エウセビオス『教会史』6.43のノウァトス（ノウァティアヌス）の記事にもとづいて答える。',
      evidence: 'エウセビオス『教会史』6.43、オクシリンコス出土の犠牲証明書（P.Oxy. 658など）、キュプリアヌス『背教者について』。人物は創作です。',
      sources: [SRC.eus6, SRC.libellus, SRC.lapsis],
      look: look({skin: '#8e6446', hair: '#d6d0c4', beard: 'long', tunic: '#e8e2d2', mantle: {style: 'shawl', color: '#5e5a52'}}),
      qs: [
        ['250年、デキウス帝の命令で犠牲を捧げた人が役人から受け取った書類は？', ['リベッルス（犠牲の証明書）', '除隊の証書', '陶片の受取'], 0, 'オクシリンコスのごみの山からも見つかっています。', 'デキウス帝は帝国の住民に神々への犠牲を命じ、役人の前で犠牲を捧げた者に証明書（リベッルス）を与えた。オクシリンコスからは4通が見つかっている（P.Oxy. 658など）。証明書を受けて信仰を捨てた人々（ラプシ）の復帰が、のちに教会を割った。', 'Wikipedia, Libellus', 'まず、迫害の書類を。', 1],
        ['エウセビオスによれば、ローマの長老ノウァトス（ノウァティアヌス）は、背教した人々をどう扱ったか？', ['悔い改めても救いの望みがないかのように扱った', '悔い改めればすぐに聖職に戻した', '皇帝に恩赦を願い出た'], 0, '彼は厳しすぎたのです。', 'エウセビオス『教会史』6.43は、ノウァトスが背教者たちに対して傲慢に高ぶり、真心から悔い改めても「もはや救いの望みがないかのように」ふるまったと記す。カルタゴのキュプリアヌスやローマのコルネリウスは、悔い改めの後に受け入れる道をとった。', 'エウセビオス『教会史』6.43', '次に、ローマの分裂を。', 0],
        ['ノウァトスの考えを退けたローマの教会会議に集まった司教の数は、エウセビオスによれば？', ['60人', '12人', '318人'], 0, '318人は、のちのニカイア公会議に結びつけられた数です。', 'エウセビオス『教会史』6.43によれば、ローマに「60人の司教」が集まる大きな会議が開かれ、ノウァトスとその仲間を教会の外の者とし、背教した兄弟たちは悔い改めの薬で癒やすべきだと決めた。', 'エウセビオス『教会史』6.43', '最後に、教会の決定を。', 0]],
      scene: {opening: '港に近い家の中庭で、灰色の外套の老人が、若者たちに何かを厳しく言い聞かせていた。\n\n「香をたいて紙をもらった者が、迫害が終わったとたんに戻ってくる。それを許すなら、殉教者の血は何のためだったのか。」',
        choices: [{id: 'why', label: 'なぜ赦さないの？', reply: '偶像に仕えるのは最大の罪だ。それを赦す権限は、人の教会にはない。神の裁きに委ねるほかない。', trust: 2},
          {id: 'cyprian', label: 'キュプリアヌスは違う考えだ。', reply: '彼は優しすぎる。自分も逃げ隠れしたのだから、逃げた者に甘いのだ。……そう言う者もいる。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: '書類と、ローマの分裂と、会議のこと。三つ問おう。', trust: 1}], closing: '三つ問おう。'}}, [10, 6]);
    Q('w_novatianist', 2, 'ローマの教会の長老ノウァトスは、これらの人々に対して傲慢に高ぶり、彼らにはもはや救いの望みがないかのように〔ふるまった〕。', T.eus, '6.43.1', T.npnf);
    Q('w_novatianist', 3, 'そこで、ローマに非常に大きな会議が開かれ、司教の数は60人であった。', T.eus, '6.43.2', T.npnf);

    // Cyrene: a modalist teacher of the Pentapolis
    debater(Z('w_cyrene'), {id: 'w_sabellian', name: 'ペンタポリスの教師 テオポンポス', role: '父・子・聖霊を一つの神の現れ方の違いとみなす教師（創作の人物）', portrait: 'scholar', sprite: 'greek_philosopher', rank: 'III', level: 24,
      label: '一なる神をめぐる試問', accolade: '三つの名、一つの神', type: '神学論争', theme: '神の唯一性・父と子', period: '250年代後半の場面（創作の人物）',
      intro: '神は一つ。父と呼ばれ、子と呼ばれ、聖霊と呼ばれても、同じ一つの神が別の顔を見せているだけだ。',
      stance: 'エウセビオス『教会史』7.6（アレクサンドリアのディオニュシオスの手紙）とテルトゥリアヌス『プラクセアス反論』1にもとづいて答える。',
      evidence: 'エウセビオス『教会史』7.6、テルトゥリアヌス『プラクセアス反論』1。「サベリオス派」の名は反対者の呼び名でもあり、教師の主張の細部は史料から再構成したものです。人物は創作です。',
      sources: [SRC.eus7, SRC.praxeas, SRC.sabell],
      look: look({skin: '#a77d5a', hair: '#4a3a2a', beard: 'short', tunic: '#efe8d8', mantle: {style: 'diag', color: '#7c6a8e'}}),
      qs: [
        ['アレクサンドリアのディオニュシオスが「不敬で、大きな冒瀆」と呼んだ教えが、騒ぎになっていた町は？', ['ペンタポリスのプトレマイス', 'カッパドキアのカイサレイア', 'フリュギアのヒエラポリス'], 0, 'このキュレネと同じ地方の港町です。', 'エウセビオス『教会史』7.6は、ディオニュシオスの手紙を引き、「いまペンタポリスのプトレマイスで騒がれている教え」は不敬で、全能の父なる神への大きな冒瀆を含み、その独り子への不信に満ちていると記す。', 'エウセビオス『教会史』7.6', 'まず、騒ぎの場所を。', 0],
        ['テルトゥリアヌスは、プラクセアスが「パラクレートス（聖霊）を追い払い、父を十字架につけた」と皮肉った。プラクセアスの主張は？', ['父そのものが処女に降り、生まれ、苦しんだ', '子は父より後に造られた', '神は二人いる'], 0, '「父を十字架につけた」という皮肉が手がかりです。', 'テルトゥリアヌス『プラクセアス反論』1によれば、プラクセアスは「唯一の主、全能の造り主」を強調するあまり、父そのものが処女に降り、生まれ、苦しんだと説いた。それゆえ「彼はパラクレートスを追い払い、父を十字架につけた」と皮肉られた。', 'テルトゥリアヌス『プラクセアス反論』1', '次に、ローマでの論争を。', 1],
        ['父・子・聖霊を、ひとりの神の現れ方（様態）の違いとみなす考えは、のちに何と呼ばれる？', ['様態論（サベリオス主義）', '養子論', '二元論'], 0, 'リビア出身とされるサベリオスの名がついています。', 'このような考えは、3世紀初めにローマで活動したサベリオスの名から「サベリオス主義」、あるいは「様態論的モナルキア主義」と呼ばれる。サモサタのパウロスのような「養子論」とは、神の唯一性を守ろうとする点は同じでも、キリストの理解が異なる。', 'Wikipedia, Sabellianism', '最後に、名前を。', 2]],
      scene: {opening: '高台の柱廊の陰で、紫の外套の教師が聴き手を前に語っていた。\n\n「三つの名を三つの神のように語る者は、多神教に戻っている。神は一つ。名が違うだけだ。」',
        choices: [{id: 'one', label: '神は一つ、というのは？', reply: '父として造り、子として苦しみ、聖霊として満たす。同じ一つの神だ。三人の神々などいない。', trust: 2},
          {id: 'mani', label: 'マニは、光と闇の二つの原理を説く。', reply: '二つ？　それこそ最悪だ。一つの神を二つに割るとは。……だが、あなたの話も聞こう。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: '騒ぎの場所と、ローマの論争と、名前のこと。三つ問おう。', trust: 1}], closing: '三つ問おう。'}}, [5, 6]);
    Q('w_sabellian', 1, 'いまペンタポリスのプトレマイスで騒がれている教えは、不敬で、全能の神なる父への大きな冒瀆を含んでいる。', T.eus, '7.6', T.npnf);
    Q('w_sabellian', 2, '彼はパラクレートスを追い払い、父を十字架につけた。', 'テルトゥリアヌス『プラクセアス反論』', '1', T.anf);

    // Hierapolis: a wandering preacher of the New Prophecy
    debater(Z('w_hierapolis'), {id: 'w_montanist', name: '新預言の巡回者 テオフィレ', role: 'フリュギアの「新預言」（モンタノス派）を伝える女性（創作の人物）', portrait: 'priest', sprite: 'oasis_healer', rank: 'III', level: 22,
      label: '新預言の試問', accolade: '聖霊の声', type: '預言運動', theme: '預言・断食・殉教', period: '3世紀中葉の場面（創作の人物）',
      intro: '聖霊はいまも語っておられる。司教たちの帳簿ではなく、預言者の口を通して。',
      stance: 'エウセビオス『教会史』5.16–18（無名の反駁者とアポロニオスの記述）にもとづいて答える。',
      evidence: 'エウセビオス『教会史』5.16–18。反対者の側の記述であることに注意。人物は創作です。', sources: [SRC.eus5],
      look: look({sex: 'f', skin: '#b08562', hair: '#2d2018', hairStyle: 'long', beard: 'none', tunic: '#e6ddcb', mantle: {style: 'shawl', color: '#8a5d4c'}}),
      qs: [
        ['エウセビオスが引く無名の著者によれば、モンタノスが初めて「預言」した村は？', ['フリュギアに接するミュシアのアルダバウ', 'キリキアのタルソス', 'カッパドキアのカイサレイア'], 0, 'フリュギアの北西の境です。', 'エウセビオス『教会史』5.16.7によれば、フリュギアに接するミュシアの地方に「アルダバウという村」があり、そこで改宗して間もないモンタノスが霊に捉えられ、異様なことばを語り始めたという。', 'エウセビオス『教会史』5.16', 'まず、始まりの場所を。', 0],
        ['アポロニオスによれば、モンタノスが「エルサレム」と名づけたフリュギアの小さな町は？', ['ペプザとテュミオン', 'ラオディケイアとコロサイ', 'エフェソスとスミュルナ'], 0, '人々を四方から集めようとしたのです。', 'エウセビオス『教会史』5.18.2は、アポロニオスの言葉として、モンタノスが「フリュギアの小さな町ペプザとテュミオンをエルサレムと名づけ、四方から人々を集めようとした」と伝える。', 'エウセビオス『教会史』5.18', '次に、新しい都を。', 0],
        ['モンタノスとともに霊に満たされたと伝わる二人の女性預言者は？', ['プリスキラとマクシミラ', 'ペルペトゥアとフェリキタス', 'テクラとアンミア'], 0, 'どちらも新預言の指導者です。', '無名の著者は、モンタノスが「さらに二人の女を奮い立たせ、偽りの霊で満たした」と記し（5.16.9）、アポロニオスはその名をプリスキラとマクシミラと伝える（5.18.3）。', 'エウセビオス『教会史』5.16–18', '最後に、預言者たちの名を。', 0]],
      scene: {opening: '温泉の湯気の向こうで、粗い外套の女性が人々に語りかけていた。\n\n「断食しなさい。迫害から逃げてはなりません。主は近い。聖霊が、ペプザの預言者たちを通してそう告げられたのです。」',
        choices: [{id: 'spirit', label: '聖霊が直接語るの？', reply: 'そう。イエスが約束した弁護者（パラクレートス）が、いまの時代に、預言者の口を通して語るのです。', trust: 2},
          {id: 'bishop', label: '司教たちは反対している。', reply: '彼らは書かれたものと帳簿しか信じない。霊の声に耳をふさいでいるのです。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: '始まりの村と、新しい都と、預言者たちの名。三つ問いましょう。', trust: 1}], closing: '三つ問いましょう。'}}, [5, 4]);
    Q('w_montanist', 1, 'フリュギアに接するミュシアの地方に、アルダバウという村があると言われる。', T.eus, '5.16.7', T.npnf);
    Q('w_montanist', 2, '〔モンタノスは〕フリュギアの小さな町ペプザとテュミオンをエルサレムと名づけ、四方から人々をそこへ集めようとした。', T.eus, '5.18.2', T.npnf);
    Q('w_montanist', 3, 'さらに彼は二人の女を奮い立たせ、偽りの霊で満たした。', T.eus, '5.16.9', T.npnf);

    // Antioch: a follower of Paul of Samosata
    debater(Z('levant_antioch'), {id: 'w_paulianist', name: 'パウロスに従う聖歌隊員 ニコン', role: 'アンティオキアの司教サモサタのパウロスに従う信徒（創作の人物）', portrait: 'scholar', sprite: 'greek_philosopher', rank: 'III', level: 24,
      label: '司教パウロスをめぐる試問', accolade: '天から降った子', type: '神学論争', theme: '司教・ゼノビアの宮廷・キリスト論', period: '260年代の場面（創作の人物）',
      intro: 'パウロスさまは女王の宮廷にも仕える偉い方だ。イエスは人として生まれ、神の知恵が宿ったお方だ、と教えてくださる。',
      stance: 'エウセビオス『教会史』7.30（268年ごろの教会会議の書簡と、アウレリアヌス帝の裁定）にもとづいて答える。',
      evidence: 'エウセビオス『教会史』7.27–30。パウロスの教えは主に反対者の書簡から知られる。人物は創作です。', sources: [SRC.eus7],
      look: look({skin: '#9c7353', hair: '#2e2219', beard: 'short', tunic: '#f0e9d8', mantle: {style: 'diag', color: '#4f6b7e'}}),
      qs: [
        ['教会会議の書簡によれば、パウロスが「司教」より好んで呼ばれたがった称号は？', ['ドゥケナリウス（高位の財務官）', '執政官', '王'], 0, '彼はパルミラの女王の宮廷とも結びついていました。', 'エウセビオス『教会史』7.30.8は、パウロスが市場で手紙を読み上げながら歩き、多くの護衛を連れ、「司教よりもドゥケナリウスと呼ばれることを好んだ」と非難する書簡を伝える。', 'エウセビオス『教会史』7.30', 'まず、司教の称号を。', 0],
        ['書簡によれば、パウロスが認めようとしなかったことは？', ['神の子が天から降ったこと', '神がひとりであること', '洗礼が必要であること'], 0, '「下から」のキリスト、と批判されました。', 'エウセビオス『教会史』7.30.11の書簡は、パウロスが「神の子が天から降ったことを認めようとしない」と記す。イエスを、神の力（ロゴス）が宿った人とみる考えは、のちに「養子論」と呼ばれる。', 'エウセビオス『教会史』7.30', '次に、教えの中身を。', 0],
        ['罷免された後も教会の建物を明け渡さなかったパウロスについて、裁定を下した皇帝は？', ['アウレリアヌス', 'デキウス', 'ディオクレティアヌス'], 0, 'パルミラを征服した皇帝です。', 'エウセビオス『教会史』7.30.19によれば、パウロスが建物を手放さなかったため、人々はアウレリアヌス帝に訴えた。皇帝は、イタリアとローマの司教たちが文書で認める者に建物を渡すよう命じた（272年ごろ）。', 'エウセビオス『教会史』7.30', '最後に、建物の行方を。', 0]],
      scene: {opening: '大通りの柱廊の陰で、若い男が聖歌の練習をしていた。\n\n「この歌は、パウロスさまをたたえる歌だ。古い歌は古くさいから、とおっしゃってね。」',
        choices: [{id: 'paul', label: 'パウロスはどんな人？', reply: '女王の宮廷で財務を預かる高官で、司教でもある。説教の時は拍手してよいんだ。', trust: 2},
          {id: 'synod', label: '司教たちが会議を開いたと聞いた。', reply: '……あれは嫉妬だよ。パウロスさまは、建物を明け渡すつもりなんかない。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: '称号と、教えと、建物のこと。三つ問おう。', trust: 1}], closing: '三つ問おう。'}}, [11, 4]);
    Q('w_paulianist', 1, '〔彼は〕司教よりもドゥケナリウスと呼ばれることを好んだ。', T.eus, '7.30.8', T.npnf);
    Q('w_paulianist', 2, '彼は、神の子が天から降ったことを認めようとしない。', T.eus, '7.30.11', T.npnf);

    // Sinope: a Marcionite scribe
    debater(Z('w_sinope'), {id: 'w_marcionite', name: 'マルキオン派の写字生 ヘルモン', role: 'シノペのマルキオン派の教会で聖書を写す男（創作の人物）', portrait: 'scholar', sprite: 'sasanian_scholar', rank: 'III', level: 22,
      label: 'ポントスの試問', accolade: '二つの神の論争', type: '二元論', theme: '律法の神と愛の父・正典', period: '3世紀中葉の場面（創作の人物）',
      intro: '律法で裁く神と、イエスが明かした慈しみ深い父は、別の神だ。だからわたしたちは、旧い書物を読まない。',
      stance: 'エイレナイオス『異端反駁』1.27（マルキオンの教えと聖書の編集）にもとづいて答える。',
      evidence: 'エイレナイオス『異端反駁』1.27。反対者の記述であることに注意。人物は創作です。', sources: [SRC.iren27, SRC.marcion],
      look: look({skin: '#a3785a', hair: '#3a2c20', beard: 'short', tunic: '#e9e2d0', mantle: {style: 'shawl', color: '#5d6d55'}}),
      qs: [
        ['エイレナイオスによれば、マルキオンはどこの人？', ['ポントス', 'フリュギア', 'キリキア'], 0, 'いまあなたがいる地方です。', 'エイレナイオス『異端反駁』1.27.2は「ポントスのマルキオン」がケルドンの後を継ぎ、その教えを広げたと記す。のちの伝承は、彼をシノペの出身とする。', 'エイレナイオス『異端反駁』1.27', 'まず、出身を。', 0],
        ['マルキオンが「切り詰めた」とエイレナイオスが非難した福音書は？', ['ルカによる福音書', 'マタイによる福音書', 'ヨハネによる福音書'], 0, '医者の名をもつ福音書です。', 'エイレナイオス『異端反駁』1.27.2は、マルキオンが「ルカによる福音書を切り詰め」、主の誕生の記事などを取り除き、「パウロの手紙を切り分けた」と非難する。', 'エイレナイオス『異端反駁』1.27', '次に、聖書を。', 0],
        ['マルキオンは、律法と預言者が告げる神をどう呼んだと、エイレナイオスは伝えるか？', ['悪の作り手', '万物の父', '光の王'], 0, 'マニ教の「闇の王」とは別の考えです。', 'エイレナイオスによれば、マルキオンは律法と預言者の神を「悪の作り手」と呼び、イエスは世界を造った神より上にいる父から来たと説いた。マニも二つの原理を説いたが、マニにとって闇は神ではなく、光と闇は初めから別の領域である。', 'エイレナイオス『異端反駁』1.27', '最後に、二つの神を。', 0]],
      scene: {opening: '港を見おろす小さな集会所で、男が羊皮紙に文字を写していた。\n\n「これはパウロの手紙だ。余計な書き足しは取り除いてある。マルキオンが正したのだ。」',
        choices: [{id: 'two', label: '神が二人いるの？', reply: '世界を造り、律法で人を裁く神と、イエスが明かした善い父。善い父は、裁かず、救う。', trust: 2},
          {id: 'mani', label: 'マニも二つの原理を説く。', reply: '聞いたことがある。だがマニは、闇を神とは呼ばないそうだな。似ているようで、違う。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: '出身と、聖書と、二つの神。三つ問おう。', trust: 1}], closing: '三つ問おう。'}}, [10, 6]);
    Q('w_marcionite', 1, 'ポントスのマルキオンは彼（ケルドン）の後を継ぎ、その教えを広げた。', 'エイレナイオス『異端反駁』', '1.27.2', T.anf);
    Q('w_marcionite', 2, '彼はルカによる福音書を切り詰め……パウロの手紙を切り分けた。', 'エイレナイオス『異端反駁』', '1.27.2', T.anf);
    Q('w_marcionite', 3, '律法と預言者によって神と告げられる方を、悪の作り手であると宣言した。', 'エイレナイオス『異端反駁』', '1.27.2', T.anf);

    // Edessa: a poet of the school of Bardaisan
    debater(Z('w_edessa'), {id: 'w_bardaisanite', name: 'バルダイサン派の詩人 マルヤブ', role: 'エデッサの哲学者バルダイサンの流れをくむ詩人（創作の人物）', portrait: 'scholar', sprite: 'sasanian_scholar', rank: 'III', level: 22,
      label: 'エデッサの試問', accolade: '星と自由', type: '哲学', theme: '運命・自由意志・シリア語の詩', period: '3世紀中葉の場面（創作の人物）',
      intro: '星は人の体を動かすが、人の心までは縛らない。バルダイサン先生はそう教えた。',
      stance: 'バルダイサンの『諸国の法の書』とエウセビオス『教会史』4.30、後代の受容研究にもとづいて答える。',
      evidence: 'U. Possekel (2018)、エウセビオス『教会史』4.30。人物は創作です。', sources: [SRC.possekel, SRC.eus4, SRC.bardaisan],
      look: look({skin: '#9b7152', hair: '#2b2119', beard: 'long', tunic: '#ece4d2', head: 'none', mantle: {style: 'diag', color: '#7a5c3d'}}),
      qs: [
        ['バルダイサンの名のもとで、今日まで完全な形で残る唯一の著作は？', ['『諸国の法の書』（弟子フィリッポスの筆録）', '『真珠の歌』', '『ディアテッサロン』'], 0, 'バルダイサンが主な話し手の対話篇です。', 'バルダイサンの多くの著作のうち完全な形で残るのは、弟子フィリッポスが書き留めたシリア語の対話篇『諸国の法の書』だけで、7世紀の写本1冊に伝わる（Possekel 2018）。', 'U. Possekel (2018)', 'まず、残された書物を。', 0],
        ['『諸国の法の書』の中心の問いは？', ['運命（星の定め）と自由意志', '暦の計算', '王の系譜'], 0, '「星は人を縛るか」という問いです。', 'この対話篇は、人間の自由と星の運命の関係を論じる。同じ星の下に生まれても、民ごとの法によって人々の行いは異なる、という議論が知られる。', 'U. Possekel (2018)', '次に、星と人を。', 0],
        ['エウセビオスによれば、バルダイサンが対話篇で論駁した相手は？', ['マルキオン派', 'エッセネ派', 'ミトラス教徒'], 0, 'ポントスから広まった教会です。', 'エウセビオス『教会史』4.30は、バルダイサンがマルキオン派やその他の異端に反対する対話篇や、『運命について』を著したと伝える。4世紀のエフレムは逆に、マニ・マルキオン・バルダイサンを並べて反駁した。', 'エウセビオス『教会史』4.30', '最後に、論敵を。', 1]],
      scene: {opening: '川べりの木陰で、男が竪琴に合わせてシリア語の歌を口ずさんでいた。\n\n「バルダイサン先生は、教えを歌にした。歌なら、子どもも覚えるからね。」',
        choices: [{id: 'fate', label: '星は人を縛らないの？', reply: '体の強さや病は、星の定めかもしれない。だが、盗むか与えるかは、人が選ぶ。', trust: 2},
          {id: 'mani', label: 'マニを知っている？', reply: '先生の歌を学び、それに反論したと聞いた。歌を真似て、自分の教えを歌にしたともね。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: '書物と、星と、論敵のこと。三つ問おう。', trust: 1}], closing: '三つ問おう。'}}, [11, 7]);

    // Apamea: a Neoplatonist of Amelius' circle
    debater(Z('w_apamea'), {id: 'w_neoplatonist', name: 'アメリオスの聴講生 エウノミオス', role: 'アパメイアでプロティノスの弟子アメリオスに学ぶ若い哲学者（創作の人物）', portrait: 'philosopher', sprite: 'greek_philosopher', rank: 'III', level: 26,
      label: '一なるものの試問', accolade: '一なるものへの帰還', type: '哲学', theme: 'プロティノス・ヌメニオス・グノーシス派批判', period: '270年代の場面（創作の人物）',
      intro: '万物は一なるものから流れ出て、魂は一なるものへ帰る。世界を悪と呼ぶのは、哲学を知らない者のすることだ。',
      stance: 'ポルピュリオス『プロティノス伝』と、ヌメニオスに関するスタンフォード哲学百科事典の記述にもとづいて答える。',
      evidence: 'ポルピュリオス『プロティノス伝』2, 16, 17、SEP「Numenius」。人物は創作です。', sources: [SRC.vitaPlot, SRC.numenius],
      look: look({skin: '#b48c69', hair: '#3a2e22', beard: 'short', tunic: '#f2ede2', mantle: {style: 'diag', color: '#d8d0bf'}}),
      qs: [
        ['ポルピュリオスによれば、プロティノスが270年に亡くなったとき、弟子アメリオスがいた町は？', ['シリアのアパメイア', 'シチリアのリリュバイオン', 'ローマ'], 0, 'いまあなたがいる町です。', 'ポルピュリオス『プロティノス伝』2は、師の死のとき「わたしはリリュバイオンに、アメリオスはシリアのアパメイアに、カストリキオスはローマにいた」と記す。', 'ポルピュリオス『プロティノス伝』2', 'まず、師の最期を。', 0],
        ['プロティノスが「グノーシス派に対して」を書いた相手は、どんな名の「啓示」を持ち出していたか？', ['ゾロアスター、ゾストリアノス、アロゲネスなど', 'エノク、ノア、セム', 'モーセ、エリヤ、ダニエル'], 0, 'ナグ・ハマディ写本からも同じ題の書が見つかっています。', 'ポルピュリオス『プロティノス伝』16は、ゾロアスター、ゾストリアノス、ニコテオス、アロゲネス、メッソスの名の「啓示」を持ち出す人々がいたため、プロティノスが『グノーシス派に対して』を書き、アメリオスは『ゾストリアノス』への反駁を40巻まで書いたと記す。『ゾストリアノス』と『アロゲネス』はナグ・ハマディ写本にコプト語で残る。', 'ポルピュリオス『プロティノス伝』16', '次に、グノーシス派との論争を。', 0],
        ['「アパメイアの人」と呼ばれ、プロティノスがその考えを盗んだと非難されるほど影響を与えた哲学者は？', ['ヌメニオス', 'ポセイドニオス', 'セクストス・エンペイリコス'], 0, '2世紀のプラトン主義者です。', 'ポルピュリオス『プロティノス伝』17は、プロティノスがヌメニオスの考えを盗んだと非難する者がいたことを伝える。アメリオスはヌメニオスを深く敬い、のちにアパメイアへ移った（SEP「Numenius」）。', 'SEP, Numenius', '最後に、この町の先人を。', 1]],
      scene: {opening: '列柱大通りの柱の陰で、白い外套の若者が書板に図を描いていた。\n\n「一なるもの、知性、魂。この三つの順に、すべては流れ出ている。光が太陽から出ても、太陽は減らないように。」',
        choices: [{id: 'one', label: '「一なるもの」とは？', reply: 'あらゆるものの源。言葉で言い表せないが、魂はそこへ帰ることができる。', trust: 2},
          {id: 'mani', label: 'マニは、世界は光と闇の混ざり合いだと説く。', reply: '師プロティノスは、世界を悪く言う人々を厳しく批判した。この世界も、美しい似姿なのだから。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: '師の最期と、グノーシス派との論争と、この町の先人。三つ問おう。', trust: 1}], closing: '三つ問おう。'}}, [9, 3]);
    Q('w_neoplatonist', 1, 'わたし自身はそのときリリュバイオンにおり、アメリオスはシリアのアパメイアに、カストリキオスはローマにいた。', 'ポルピュリオス『プロティノス伝』', '2', 'S. MacKenna の英訳（sacred-texts）からの日本語訳');

    // Hermopolis: a reader of the Hermetic books
    debater(Z('w_hermopolis'), {id: 'w_hermetist', name: 'ヘルメスの書を読む神官 ホル', role: 'トートの神殿に仕え、ギリシア語のヘルメス文書も読む神官（創作の人物）', portrait: 'priest', sprite: 'egyptian_priest', rank: 'III', level: 22,
      label: 'トートの試問', accolade: '三度偉大なる者', type: '神殿祭祀', theme: 'トートとヘルメス・神官の書物', period: '3世紀中葉の場面（創作の人物）',
      intro: 'トートは文字を与えた神。ギリシア人は彼を「三度偉大なるヘルメス」と呼ぶ。その書を読む者は、心を上へ上げる。',
      stance: 'アレクサンドリアのクレメンス『ストロマテイス』6.4と、ナグ・ハマディ写本第6写本のヘルメス文書にもとづいて答える。',
      evidence: 'クレメンス『ストロマテイス』6.4、Wikipedia「Hermopolis」「Discourse on the Eighth and Ninth」。人物は創作です。', sources: [SRC.hermop, SRC.strom6, SRC.eighth],
      look: look({skin: '#8c5c3e', hair: '#1f1712', hairStyle: 'bald', beard: 'none', tunic: '#efe9da', belt: '#e2d7bd', mantle: {style: 'shawl', color: '#e7dfcd'}}),
      qs: [
        ['ヘルモポリスの主神で、ギリシア人がヘルメスと同一視した神は？', ['トート', 'アメン', 'セト'], 0, 'トキの姿で表されます。', 'ヘルモポリス（エジプト語でクメヌ）は知恵と文字の神トートの信仰の中心で、ギリシア人はトートをヘルメスと同一視した。ここから「三度偉大なるヘルメス（ヘルメス・トリスメギストス）」の名の文書が生まれる。', 'Wikipedia, Hermopolis', 'まず、この町の神を。', 0],
        ['アレクサンドリアのクレメンスによれば、エジプトの神官に欠かせない「ヘルメスの書」はいくつ？', ['42巻', '7巻', '365巻'], 0, 'そのうち36巻が、エジプト人の哲学のすべてを含むとされます。', 'クレメンス『ストロマテイス』6.4は、「欠かすことのできないヘルメスの書は42巻あり、そのうち36巻はエジプト人の哲学のすべてを含み」、行列を進む神官たちがこれを学ぶと記す。', 'クレメンス『ストロマテイス』6.4', '次に、神官の書物を。', 1],
        ['1945年に見つかったナグ・ハマディ写本の第6写本に含まれるヘルメス文書は？', ['『第八と第九について』', '『真理の福音』', '『ヨハネのアポクリュフォン』'], 0, 'キリスト教の写本の中に、ヘルメスの書も混じっていました。', 'ナグ・ハマディ写本第6写本には、ヘルメスと弟子の対話『第八と第九について』など、ヘルメス文書が含まれる。キリスト教徒の写本の集まりが、エジプトのヘルメス思想の書も保存していた。', 'Wikipedia, Discourse on the Eighth and Ninth', '最後に、写本の中の書を。', 2]],
      scene: {opening: 'トキの鳴く中庭で、剃髪の神官がギリシア語の巻物を広げていた。\n\n「これはトートが、つまりヘルメスが、弟子に語った言葉だ。第八の天と第九の天のことが書いてある。」',
        choices: [{id: 'thoth', label: 'トートとヘルメスは同じ神？', reply: 'ギリシア人はそう呼ぶ。言葉の神、書記の神。名は違っても、筆を持つ手は同じだ。', trust: 2},
          {id: 'mani', label: 'マニも書物を重んじる。', reply: '預言者が自分で書いた本、か。それは珍しい。トートの書のように、千年残るとよいがね。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: 'この町の神と、神官の書物と、写本のこと。三つ問おう。', trust: 1}], closing: '三つ問おう。'}}, [5, 6]);
    Q('w_hermetist', 2, '欠かすことのできないヘルメスの書は42巻あり、そのうち36巻はエジプト人の哲学のすべてを含み、先に述べた人々がこれを学ぶ。', 'クレメンス『ストロマテイス』', '6.4', T.anf);

    // Oxyrhynchus: a reader of the sayings of Jesus
    debater(Z('w_oxyrhynchus'), {id: 'w_thomas_reader', name: '語録を読む女 タウリス', role: 'オクシリンコスで「イエスの語録」を読み、写す女性（創作の人物）', portrait: 'priest', sprite: 'oasis_healer', rank: 'II', level: 20,
      label: '語録の試問', accolade: '隠された言葉', type: '語録伝承', theme: 'イエスの語録・トマス・写本', period: '3世紀中葉の場面（創作の人物）',
      intro: '「これらの言葉の解き明かしを見いだす者は、死を味わわない」。わたしは、この言葉を写して暮らしているの。',
      stance: 'P.Oxy. 1 とナグ・ハマディ写本、エルサレムのキュリロスの記述にもとづいて答える。',
      evidence: 'ボドリアン図書館の P.Oxy. I 1 とスミソニアンの展示解説、キュリロス『洗礼志願者のための講話』6.31。人物は創作です。', sources: [SRC.poxy1, SRC.thomas, SRC.cyril6],
      look: look({sex: 'f', skin: '#a27a58', hair: '#24190f', hairStyle: 'long', beard: 'none', tunic: '#e4dac4', mantle: {style: 'shawl', color: '#6e7f8a'}}),
      qs: [
        ['1897年にこの町で見つかった「イエスの語録」のギリシア語断片（P.Oxy. 1）は、のちに何の一部と分かった？', ['トマスによる福音書', 'ヨハネによる福音書', 'ヘルマスの牧者'], 0, 'ナグ・ハマディの発見で同定されました。', 'グレンフェルとハントが1897年に見つけた P.Oxy. 1 は、3世紀前半の冊子の一葉で、1945年にナグ・ハマディでコプト語の完全な写本が見つかってから、『トマスによる福音書』の語録と照合できるようになった。', 'ボドリアン図書館 P.Oxy. I 1', 'まず、ごみの山の一葉を。', 0],
        ['『トマスによる福音書』の書き方の特徴は？', ['イエスの言葉（語録）を並べる', '受難と復活の物語を中心にする', '使徒の手紙を集める'], 0, '「イエスは言った」で始まる言葉が続きます。', 'トマス福音書は、イエスの奇跡や十字架の物語をほとんど含まず、「イエスは言った」で始まる114の語録を並べる。共観福音書と共通する言葉も、独自の神秘的な言葉も含む。', 'スミソニアン国立アジア美術館『The Sayings of Jesus』展', '次に、書物の形を。', 1],
        ['4世紀のエルサレムのキュリロスは、「トマスによる福音書」を誰の作だと非難したか？', ['マニの三人の悪しき弟子の一人', 'オリゲネス', 'ウァレンティノス'], 0, 'その弟子たちの名は、トマス、バッダス、ヘルマスとされます。', 'キュリロス『洗礼志願者のための講話』6.31は、「誰もトマスによる福音書を読んではならない。それは十二使徒の一人の作ではなく、マネス（マニ）の三人の悪しき弟子の一人の作である」と述べる。しかし P.Oxy. 1 はマニより前か同じ頃の写本であり、この非難は成り立たない。', 'キュリロス『講話』6.31', '最後に、後世の非難を。', 2]],
      scene: {opening: '運河沿いの家の戸口で、女性が葦のペンで小さな冊子に文字を写していた。\n\n「イエスは言った。『探す者は、見いだすまで探すのをやめてはならない』……ここは何度写しても、手が止まるの。」',
        choices: [{id: 'words', label: 'どんな言葉を写しているの？', reply: 'イエスが語った言葉だけを集めた本よ。奇跡の話はないの。言葉の意味を見いだす人が、命を得る。', trust: 2},
          {id: 'mani', label: 'マニの弟子にも、トマスという人がいる。', reply: 'まあ。でもこの言葉は、ずっと前から写されてきたものよ。わたしの祖母の頃から。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: 'ごみの山の一葉と、本の形と、後の時代のこと。三つ問いましょう。', trust: 1}], closing: '三つ問いましょう。'}}, [9, 6]);
    Q('w_thomas_reader', 3, '誰もトマスによる福音書を読んではならない。それは十二使徒の一人の作ではなく、マネスの三人の悪しき弟子の一人の作である。', 'エルサレムのキュリロス『洗礼志願者のための講話』', '6.31', T.npnf);

    // Tarsus: a soldier initiated into the mysteries of Mithras
    debater(Z('w_tarsus'), {id: 'w_mithraist', name: 'ミトラスの「獅子」 ウァレンス', role: 'ミトラスの秘儀の第四位階「獅子」の兵士（創作の人物）', portrait: 'scholar', sprite: 'roman_centurion', rank: 'III', level: 24,
      label: 'ミトラスの試問', accolade: '洞窟の契り', type: '密儀', theme: 'ミトラス・位階・牛を屠る神', period: '3世紀中葉の場面（創作の人物）',
      intro: '契約の神ミトラスは、洞窟で牛を屠り、世界に命をもたらした。われら兵士は、その洞窟で兄弟となる。',
      stance: 'プルタルコス『ポンペイウス伝』24、ヒエロニュムス書簡107、ミトラスの秘儀の研究概説にもとづいて答える。',
      evidence: 'プルタルコス『ポンペイウス伝』24.5、ヒエロニュムス書簡107.2、Wikipedia「Mithraic mysteries」。人物は創作です。', sources: [SRC.plutPomp, SRC.mithras, SRC.jerome107],
      look: look({skin: '#a77b57', hair: '#2a1f16', beard: 'short', tunic: '#b33b2e', len: 'knee', belt: '#5a4a32', mantle: {style: 'shawl', color: '#7a2a22'}}),
      qs: [
        ['プルタルコスによれば、ミトラスの秘儀を最初に始めたのは？', ['キリキアの海賊', 'アテナイの哲学者', 'エジプトの神官'], 0, 'このタルソスのある地方です。', 'プルタルコス『ポンペイウス伝』24.5は、キリキアの海賊が「オリュンポスで奇妙な犠牲を捧げ、秘密の儀式を行い、そのうちミトラスの儀式は彼らによって最初に始められ、今日まで続いている」と記す。ただし研究者は、ローマ帝国のミトラス教を、このペルシア由来の伝承とは別に生まれた新しい密儀とみることが多い。', 'プルタルコス『ポンペイウス伝』24', 'まず、秘儀の始まりを。', 0],
        ['ヒエロニュムスが挙げるミトラス教徒の位階で、いちばん下の「コラクス」の意味は？', ['カラス', '獅子', '父'], 0, '黒い鳥です。', 'ヒエロニュムス書簡107.2のラテン語原文は、位階をコラクス（カラス）、ニュンフス（花婿）、ミレス（兵士）、レオ（獅子）、ペルセス（ペルシア人）、ヘリオドロムス（太陽の走者）、パテル（父）と挙げる。英訳には写本の読みの誤りによる訳語の乱れがある。', 'ヒエロニュムス書簡107（研究概説）', '次に、位階を。', 1],
        ['ミトラスの神殿（ミトラエウム）の中心に置かれた像で、ミトラスが洞窟で屠っている動物は？', ['雄牛', '鹿', '獅子'], 0, '尾から麦の穂が生える姿で描かれます。', 'ミトラエウムの奥には、ミトラスが雄牛を押さえて短剣で屠る像（タウロクトニー）が置かれた。犬・蛇・サソリなどがともに描かれる。ドゥラ・エウロポスのミトラス神殿にも、この図像が残る。', 'Wikipedia, Mithraic mysteries', '最後に、洞窟の像を。', 1]],
      scene: {opening: '兵士の宿舎の裏で、赤い外套の兵士が、仲間と低い声で何かを確かめ合っていた。\n\n「洞窟のことは外の者に話すな。だが、あなたが問いに答えられるなら、少しは語ってもいい。」',
        choices: [{id: 'grades', label: '「獅子」とは？', reply: '七つの位階の四番目だ。カラスから始めて、父まで上る。わたしは、まだ道の半ばだ。', trust: 2},
          {id: 'mani', label: 'ミトラスは、マニの教えにも出てくる名だ。', reply: 'ペルシアの神の名か。……だが、われらのミトラスは兵士の神だ。東の神学とは違う。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: '始まりと、位階と、洞窟の像。三つ問おう。', trust: 1}], closing: '三つ問おう。'}}, [4, 6]);
    Q('w_mithraist', 1, '彼らはまたオリュンポスで奇妙な犠牲を捧げ、秘密の儀式を行った。そのうちミトラスの儀式は、彼らによって最初に始められ、今日まで続いている。', 'プルタルコス『ポンペイウス伝』', '24.5', 'B. Perrin の英訳（Loeb, LacusCurtius）からの日本語訳');
  }

  // ================================================================= the wide atlas
  const LAND = 'M370.8 252.3L374.3 252.5L377.6 250.8L378.2 252.3L376.3 253.3L379.5 254.0L380.7 256.6L389.5 255.0L405.7 258.0L411.2 256.9L411.5 262.1L412.5 262.5L420.6 260.3L423.9 257.8L422.3 264.5L420.6 265.1L391.2 267.2L390.0 266.8L389.2 263.4L384.0 261.6L365.2 259.2L364.8 252.3L365.6 251.6L366.9 252.9L368.3 249.4ZM361.5 167.4L363.8 171.0L376.8 175.1L380.0 185.7L381.7 187.2L386.1 187.5L386.5 190.7L384.8 191.9L381.7 190.7L378.6 188.3L374.8 181.5L366.5 180.2L365.8 177.5L357.9 171.3L353.1 169.5L349.9 170.2L358.0 165.6ZM599.0 250.9L587.8 258.4L587.0 260.6L590.1 265.9L582.5 266.3L576.4 271.8L568.8 273.6L567.6 276.3L564.6 274.0L560.9 274.3L555.7 272.3L552.8 266.8L552.5 263.5L554.4 264.3L560.1 261.1L564.9 261.1L566.3 255.9L580.6 256.8L597.8 250.0L600.9 249.2ZM65.1 119.7L68.8 129.2L65.3 134.9L66.7 141.2L63.6 162.3L62.0 163.0L52.7 160.5L50.8 167.3L49.0 168.6L44.0 168.2L39.0 161.3L38.6 154.5L39.7 148.5L41.6 148.3L41.8 145.6L38.8 143.7L40.2 134.3L37.6 129.2L34.0 125.5L34.4 120.0L34.8 119.0L40.1 120.9L45.0 119.4L56.4 110.4L64.7 116.4L63.4 118.5ZM61.8 72.0L61.3 75.6L62.8 78.3L63.5 88.0L60.1 93.8L59.5 100.0L55.5 107.2L47.4 102.2L49.1 99.4L45.4 97.9L45.9 93.9L43.3 93.7L45.0 89.6L42.6 88.0L42.2 86.6L44.5 84.9L42.2 83.1L47.5 76.9L54.5 73.8L58.3 74.3L59.3 66.8L61.4 67.7ZM192.9 185.7L185.5 196.5L182.7 204.6L183.0 207.7L185.4 209.9L184.2 210.8L186.8 214.6L183.0 220.0L182.9 223.7L175.7 223.2L169.8 221.0L166.9 216.7L162.1 213.4L157.0 213.5L141.2 204.1L135.8 201.8L129.8 201.3L125.4 195.7L127.8 189.9L131.8 186.7L135.4 190.3L140.9 186.5L145.0 186.7L145.7 188.1L154.5 191.7L160.1 190.2L169.9 190.1L176.0 187.1L183.0 187.4L191.2 184.0L194.1 184.6ZM1019.0 -7.2L1019.0 470.8L1012.7 470.8L1008.4 467.7L1007.3 465.4L997.1 460.5L990.9 456.0L986.2 448.7L976.6 443.6L968.8 443.1L965.6 441.4L960.5 436.0L960.5 433.8L956.5 426.5L955.8 421.2L951.1 416.2L951.9 412.8L947.5 410.8L947.0 404.0L936.6 391.6L934.5 384.7L932.7 384.4L923.5 388.9L912.1 381.3L911.5 380.3L912.5 379.7L916.8 379.4L916.3 377.9L911.5 377.1L912.3 378.4L909.7 379.7L909.8 386.6L907.9 388.7L899.8 391.1L893.0 388.6L889.6 389.3L890.1 393.7L893.1 400.2L889.3 399.1L884.1 404.1L891.1 405.6L894.0 414.9L897.3 420.3L903.5 435.9L907.4 441.8L907.1 446.0L916.6 451.8L915.3 453.1L920.2 459.5L923.1 460.2L926.9 465.1L932.7 468.2L936.2 472.4L933.2 472.0L933.6 475.7L937.0 478.8L937.6 481.2L936.3 486.3L933.7 486.1L934.8 489.8L938.2 498.2L942.8 503.1L945.0 511.5L950.3 518.8L951.2 516.4L949.4 502.6L954.6 489.3L960.1 485.0L966.2 491.2L966.8 494.2L964.9 500.6L967.6 512.3L963.7 521.8L960.2 523.4L963.5 525.2L961.2 529.9L966.0 531.3L967.5 530.0L968.8 532.2L971.0 532.1L971.5 536.5L974.0 538.8L981.4 538.5L989.9 534.5L1014.7 536.7L1019.0 535.5L1019.0 713.2L1018.0 714.0L1010.6 718.0L1003.9 718.9L985.6 727.1L981.1 732.5L979.7 737.9L980.7 745.3L961.5 756.0L944.4 760.7L936.6 765.3L931.0 765.9L919.0 770.6L912.5 775.1L910.0 779.8L904.3 785.2L896.0 786.4L889.8 785.2L882.1 789.9L877.3 794.8L863.9 799.7L839.6 802.8L834.0 809.5L829.0 811.2L826.3 815.8L820.2 817.1L817.3 815.7L811.7 819.4L804.1 820.9L796.1 817.5L793.0 818.7L792.7 815.2L787.5 804.6L788.6 794.0L787.5 789.9L784.4 786.1L784.5 781.4L780.8 766.1L781.1 763.1L779.4 758.3L775.2 755.8L776.0 753.5L777.9 755.0L776.4 745.4L779.0 736.0L776.0 718.5L769.3 709.0L767.3 701.2L753.6 687.0L748.8 676.0L744.4 670.4L742.0 660.3L734.3 643.7L719.7 631.0L715.5 630.3L712.2 627.9L702.4 613.5L698.5 605.1L699.7 599.9L696.2 590.9L698.5 578.2L697.8 573.3L696.7 568.9L694.0 566.1L695.2 566.1L692.1 562.0L685.0 545.5L673.3 533.8L665.2 531.2L657.4 518.1L659.2 514.6L656.7 506.4L651.8 497.7L648.4 495.0L646.5 487.8L643.1 486.2L637.4 474.1L628.8 462.3L626.9 457.6L623.0 453.3L614.4 438.3L604.5 436.0L602.4 437.6L605.7 426.6L609.9 400.7L604.8 407.7L602.2 420.4L598.6 430.4L597.6 438.8L593.7 445.0L589.9 443.4L583.8 438.0L572.8 425.1L570.3 414.9L561.5 401.5L558.1 390.2L556.2 391.4L556.5 393.3L553.7 398.8L558.9 406.4L560.1 416.2L565.3 425.2L579.3 441.7L579.3 449.0L585.8 459.4L588.1 472.7L601.2 496.4L614.7 526.6L620.7 534.5L627.3 539.9L622.1 540.4L621.4 543.9L621.8 552.2L625.5 564.6L630.1 569.7L636.9 572.4L640.9 578.2L649.8 585.6L651.9 598.3L659.1 610.1L659.1 611.8L656.7 610.2L656.5 613.2L658.4 623.8L657.7 634.6L659.1 642.8L658.8 647.9L663.6 666.8L673.3 673.4L679.3 681.0L681.1 680.1L687.3 685.4L694.6 701.4L699.5 718.7L702.9 738.7L705.6 742.1L707.4 748.4L710.1 750.4L713.4 758.5L713.5 753.7L715.1 749.9L718.9 753.3L719.8 757.8L722.4 761.3L729.7 763.2L735.2 768.0L743.3 771.0L753.6 786.8L766.3 796.6L769.6 805.9L772.2 805.7L776.8 810.7L778.1 814.6L781.8 815.9L782.5 813.7L788.9 824.5L791.3 831.3L789.7 835.3L783.5 840.2L778.2 842.5L774.8 846.9L772.2 846.6L772.6 848.3L780.6 846.2L786.0 846.8L792.0 852.2L800.9 866.1L810.0 873.9L812.3 874.9L824.3 874.8L843.0 864.9L859.1 867.1L877.2 856.5L883.8 858.0L890.4 857.4L902.3 852.8L912.9 854.1L925.3 849.6L935.4 847.7L943.0 842.8L946.7 837.4L950.0 836.4L960.0 840.2L956.3 852.5L957.5 869.3L955.2 874.6L958.5 873.7L958.7 871.9L962.9 875.1L959.0 874.9L953.0 877.3L951.9 885.6L-13.0 885.6L-13.0 219.7L-2.6 213.9L-0.6 215.9L7.0 218.0L13.6 216.8L12.9 213.7L17.8 214.5L28.1 219.6L42.4 217.5L47.7 216.0L54.6 211.2L66.3 207.6L69.5 208.3L68.3 210.7L69.3 212.6L70.7 211.5L70.3 209.7L77.2 210.9L77.1 215.2L80.2 219.4L79.3 221.4L81.9 222.7L85.3 219.0L95.7 214.2L97.2 219.1L93.8 222.4L90.2 228.6L84.3 232.8L83.3 236.4L85.7 243.6L94.6 249.9L95.4 257.3L97.1 259.7L87.8 273.6L74.4 285.1L74.1 289.0L76.4 294.1L82.7 298.8L88.3 298.1L88.5 302.4L92.3 302.0L93.6 299.7L96.4 301.2L97.7 306.0L100.1 307.5L98.8 309.0L112.0 312.9L122.1 318.7L132.2 320.1L143.6 317.3L162.4 322.4L170.0 327.3L184.3 330.3L188.2 336.0L188.3 340.7L191.2 348.5L195.7 354.2L204.6 358.2L218.8 359.5L241.3 366.6L249.1 370.3L259.4 379.3L265.2 382.4L272.8 382.4L279.2 379.3L288.3 369.7L291.3 362.9L290.2 357.3L287.1 351.0L286.5 344.5L287.5 340.0L290.6 334.6L301.4 325.6L310.8 320.7L318.7 320.2L325.0 316.6L335.1 317.2L354.4 324.7L354.8 331.8L358.7 334.7L369.7 336.1L376.8 339.8L392.9 340.4L396.1 342.9L400.4 351.6L403.7 352.1L414.7 349.4L433.5 353.1L443.8 355.4L450.1 359.5L456.3 360.0L459.3 362.4L471.1 363.5L483.0 369.0L490.7 366.6L501.5 359.1L507.8 358.4L511.5 353.5L522.8 350.8L515.1 354.5L524.5 353.3L526.3 349.8L535.8 353.4L543.6 351.4L548.9 356.4L543.7 352.8L541.1 357.6L546.2 359.3L548.2 362.5L552.1 359.8L551.4 357.5L559.0 363.1L570.3 360.6L571.7 362.7L581.8 361.6L592.8 357.3L599.4 350.1L603.6 342.6L612.9 313.1L623.7 289.6L624.5 284.2L627.8 279.5L631.5 276.8L629.6 266.9L630.8 260.0L629.9 255.2L626.9 251.4L628.6 244.5L631.0 240.8L627.9 233.1L636.1 224.4L635.8 220.8L633.1 218.2L624.7 222.8L622.1 226.0L619.0 226.5L604.1 220.6L595.4 225.8L588.0 233.5L582.4 236.3L565.9 238.4L563.1 239.9L554.1 236.2L546.4 227.5L529.6 220.4L516.9 219.3L515.5 221.0L515.0 227.8L512.6 234.1L511.3 234.8L508.0 233.2L496.3 236.9L486.3 232.7L484.6 230.9L482.4 223.6L480.9 223.1L477.6 224.0L470.4 220.9L466.6 220.6L462.4 224.8L460.4 225.1L461.8 222.2L450.2 223.8L448.5 222.3L460.1 220.2L465.2 215.3L446.0 215.5L444.1 216.6L443.9 214.0L445.0 212.9L450.0 212.0L449.7 209.8L443.2 206.4L441.7 201.0L439.9 199.7L443.3 198.0L443.5 191.7L435.9 189.8L431.7 186.3L429.5 187.5L423.2 184.3L424.4 182.0L425.9 182.1L425.0 177.3L425.2 175.7L426.5 175.3L429.6 177.4L429.8 180.8L431.5 182.9L432.7 180.8L435.5 181.9L441.6 180.0L436.5 179.3L433.4 173.6L438.8 169.2L434.5 167.3L435.4 163.5L431.7 159.2L436.3 152.8L419.4 154.8L420.9 141.9L423.8 141.0L432.9 131.7L444.6 130.3L445.7 132.3L448.8 133.7L454.2 133.5L456.7 132.1L454.3 129.7L457.3 128.9L459.8 129.5L458.4 132.2L459.2 132.4L481.7 131.9L482.7 131.1L476.9 128.3L480.6 126.0L499.7 123.3L489.3 121.5L484.0 118.4L482.5 116.6L484.7 111.3L501.2 113.1L510.4 111.9L520.4 114.7L530.0 114.1L534.4 108.9L552.6 98.7L575.7 91.6L605.1 93.1L610.6 90.4L613.9 91.3L613.2 94.7L616.9 98.7L622.5 101.1L630.3 99.1L633.1 99.9L635.8 106.2L640.7 110.0L643.0 110.3L645.9 108.1L648.7 107.8L653.3 110.0L655.0 112.2L683.2 118.7L705.7 114.2L713.9 117.2L723.7 117.8L748.4 106.3L754.6 99.3L755.9 94.8L748.5 73.7L742.3 71.5L740.8 68.9L736.0 65.6L727.9 63.6L715.3 55.5L690.4 35.3L678.9 32.0L671.8 25.1L668.7 26.0L664.2 25.1L657.9 18.3L645.5 13.9L645.3 13.0L652.2 10.4L647.5 8.4L650.6 7.0L658.1 10.9L667.4 8.2L668.0 5.5L666.6 5.2L666.6 3.6L671.6 -2.2L673.5 -7.2L676.5 -7.2L676.7 -5.6L677.8 -7.2L607.4 -7.2L611.0 0.2L620.4 9.8L628.4 7.6L632.3 8.4L635.7 6.4L644.4 7.8L640.5 16.0L629.2 17.5L625.1 15.1L620.7 15.2L612.4 22.5L604.4 22.4L599.1 24.5L595.0 29.1L587.1 32.8L581.6 31.6L577.2 28.7L580.7 19.9L579.4 15.2L575.9 13.0L571.5 12.8L565.7 9.0L559.1 9.5L556.9 7.6L570.6 -1.0L577.6 -3.2L581.8 -5.9L581.4 -7.2L511.2 -7.2L507.0 -3.5L499.1 -0.6L496.2 -1.1L494.4 0.7L497.1 9.1L493.5 21.5L482.5 23.6L482.5 19.5L483.5 18.2L480.0 18.4L479.2 19.6L479.9 22.3L477.3 28.4L479.1 28.2L473.8 35.0L474.1 42.8L472.1 54.8L470.0 57.6L466.9 56.6L462.8 57.4L458.4 62.6L457.6 73.4L454.7 74.5L448.9 80.4L453.7 83.3L459.6 90.8L459.8 95.6L464.2 103.0L482.7 111.1L480.6 116.6L476.8 117.5L463.7 114.8L458.4 117.0L449.2 117.5L444.0 124.6L433.6 129.2L424.1 138.5L421.4 139.8L422.4 133.8L434.1 126.1L419.3 126.4L417.3 122.5L413.9 120.7L397.8 116.9L391.0 120.3L384.3 118.1L375.8 123.6L368.9 123.0L368.5 124.8L371.4 128.1L370.4 129.7L371.1 131.2L378.6 133.5L381.3 137.9L377.4 134.7L372.1 132.7L368.2 133.4L368.0 134.5L373.3 138.8L374.0 141.0L372.8 142.5L366.8 136.0L361.7 135.1L360.8 136.1L362.5 139.8L367.0 142.6L366.0 143.5L361.0 141.9L359.2 136.2L350.3 131.7L349.3 129.4L350.8 127.0L344.5 129.3L343.7 140.7L349.0 146.6L352.0 152.4L357.5 157.5L359.5 162.1L355.8 163.9L356.0 160.0L352.3 158.2L350.8 158.8L349.1 160.0L350.1 162.2L351.8 165.6L353.9 165.5L348.3 168.9L343.3 169.7L358.0 174.8L360.4 178.2L364.8 179.1L367.2 182.5L373.3 184.4L375.3 196.8L375.2 198.4L373.4 199.2L364.1 190.4L353.6 193.6L355.6 196.3L356.7 200.6L361.0 201.6L363.1 204.5L356.0 207.7L354.6 207.0L354.6 205.1L351.2 203.2L347.7 201.5L346.6 202.6L353.8 219.6L353.4 224.8L356.0 229.7L352.2 227.7L347.8 221.3L346.4 221.1L344.1 221.5L341.5 226.7L341.6 229.7L339.1 228.1L339.1 223.4L332.7 215.3L330.0 216.3L328.7 222.5L325.4 219.4L322.1 214.0L322.0 211.0L324.4 208.3L324.1 206.4L321.7 202.6L316.6 199.4L315.7 196.8L312.1 193.9L316.1 190.5L318.2 186.3L323.7 186.9L327.2 183.1L350.8 192.2L350.2 190.0L355.1 189.4L356.4 187.9L355.7 186.9L348.9 185.4L340.1 180.3L337.8 182.3L330.3 181.0L319.7 183.2L316.6 179.1L316.0 181.9L313.5 182.6L311.9 181.6L309.4 175.0L304.7 171.2L304.5 169.5L304.7 168.2L307.2 167.9L311.9 169.0L312.8 168.3L312.1 165.7L304.8 166.2L294.5 158.3L292.1 152.9L288.0 148.8L284.8 140.5L276.9 136.4L273.4 131.5L276.4 131.5L273.8 125.2L276.4 118.4L276.0 106.3L278.9 100.9L278.9 97.3L270.5 93.3L264.2 85.8L258.6 82.6L258.9 81.0L256.1 81.2L241.2 72.2L224.5 66.8L228.2 66.6L239.1 70.9L221.4 57.5L210.4 53.7L201.7 54.3L200.8 50.9L191.2 44.6L184.5 38.1L183.1 36.0L190.6 35.6L180.1 27.4L178.2 24.9L178.5 18.3L177.4 15.6L170.8 10.2L165.7 9.2L164.1 13.6L158.3 21.7L156.9 21.8L151.0 14.9L148.6 5.6L154.3 2.0L151.0 -1.5L147.5 0.0L141.9 -1.5L138.2 1.8L132.3 4.1L126.7 6.2L125.3 6.0L127.5 4.1L123.6 5.4L121.9 6.5L120.8 11.6L127.2 18.4L124.3 22.6L122.0 21.7L121.4 24.5L124.5 36.9L130.9 42.5L149.6 53.0L154.8 62.7L159.2 74.9L170.7 85.9L184.1 93.6L201.2 93.5L205.6 94.6L205.3 98.0L200.2 101.4L199.8 104.1L225.7 115.3L233.7 120.8L244.0 125.4L252.1 132.4L254.9 136.1L255.4 139.0L252.4 146.0L246.7 143.2L242.1 134.7L233.7 133.8L229.0 131.7L227.4 129.1L224.1 128.9L222.0 130.2L216.4 138.2L213.2 147.8L214.9 150.6L219.7 152.1L225.9 157.0L227.2 166.4L225.6 168.4L222.4 167.9L215.2 171.4L214.0 173.5L213.7 181.0L208.0 185.0L203.2 192.7L196.0 192.7L194.4 190.3L194.3 186.9L195.6 184.7L198.2 183.7L200.5 174.5L206.3 172.4L206.5 167.9L204.3 165.8L202.5 157.6L195.4 141.9L193.1 140.3L186.8 139.9L179.4 135.7L178.9 133.9L180.2 132.2L179.4 130.0L175.5 125.0L166.3 126.7L168.9 123.5L165.6 121.5L160.0 121.5L156.0 113.6L153.2 110.9L138.4 110.2L134.3 106.6L129.6 105.1L117.6 93.5L111.8 90.0L108.2 84.9L100.8 81.5L97.5 82.3L96.7 81.7L98.4 80.7L98.1 78.7L90.2 72.1L88.2 68.8L84.0 68.0L84.2 62.1L79.9 54.5L77.0 43.7L57.7 34.5L46.4 31.9L41.9 33.8L30.1 45.5L12.4 50.8L2.4 58.0L-0.7 62.3L-10.5 65.4L-13.0 64.7L-13.0 -7.2ZM905.0 -7.2L905.7 -4.6L900.5 -5.6L893.4 -0.7L886.4 1.2L883.6 0.6L882.1 3.1L878.5 0.7L879.9 4.4L877.4 7.1L876.0 12.2L870.3 22.1L868.6 20.7L867.6 23.0L863.2 26.1L862.2 29.9L863.2 31.9L869.0 33.9L875.1 39.8L878.4 53.4L880.6 46.5L882.4 45.3L879.4 54.5L878.5 66.3L883.8 71.9L884.1 75.1L891.7 83.2L898.2 93.2L907.7 101.2L913.8 109.3L916.3 116.2L921.3 121.8L928.2 127.1L936.9 129.1L939.6 131.4L940.9 134.7L936.1 133.6L928.5 134.5L923.4 136.8L921.8 139.5L918.5 151.3L919.3 157.7L917.3 159.3L915.0 165.7L914.1 166.3L913.9 164.3L911.8 163.1L908.4 170.4L909.4 187.6L911.9 196.8L915.2 201.1L919.5 203.1L935.8 205.9L940.3 212.3L953.0 220.7L970.9 225.6L980.1 225.4L1014.0 217.7L1017.2 217.7L1012.1 219.7L1018.4 220.5L1019.0 215.7L1015.2 193.0L1016.2 167.6L1013.1 163.9L1012.6 161.2L1004.7 158.0L1000.9 159.8L1000.2 155.7L1002.6 151.3L1005.9 153.1L1010.5 152.8L1007.7 149.8L1008.0 143.8L1006.2 142.6L997.2 141.9L996.4 144.2L998.2 147.2L993.3 140.3L991.8 131.7L996.3 115.9L1000.6 121.2L1004.7 122.2L1010.7 121.3L1013.9 125.1L1019.0 124.7L1019.0 98.0L1015.7 89.7L1010.9 88.6L1001.0 89.7L996.8 92.6L993.5 99.2L995.0 100.6L994.3 111.9L989.1 103.7L986.1 94.8L985.9 89.5L989.3 81.4L988.9 73.1L986.6 71.6L981.9 72.2L980.0 70.4L973.8 70.4L967.7 63.3L960.8 62.9L961.0 55.2L955.9 48.6L950.9 37.6L940.1 34.3L938.4 32.3L939.4 28.0L941.8 26.9L951.5 26.8L958.3 30.0L966.2 29.2L961.2 27.0L955.7 22.3L954.7 19.5L959.8 14.6L963.5 8.7L985.1 7.6L995.6 9.7L1001.8 9.4L994.0 5.3L992.7 3.4L998.7 -7.2ZM216.0 67.3L227.5 69.3L220.3 69.8L216.9 68.8ZM227.7 64.1L216.6 64.2L210.1 61.9ZM218.9 60.5L211.1 59.3L211.7 57.6L214.9 57.7L220.0 58.5L221.1 59.4ZM651.4 504.1L642.8 497.6L643.5 496.5L648.1 499.8L652.6 503.3ZM1013.9 820.2L1019.0 819.6L1019.0 827.4L1010.4 827.5L1004.3 822.8L1009.0 818.3ZM760.8 719.1L762.4 719.2L761.5 718.0L762.3 716.9L764.6 719.2L764.4 722.6L762.5 720.1L758.8 719.8L756.2 715.8L758.0 714.6L758.0 711.9L759.9 713.6L759.8 718.2ZM721.1 744.3L721.9 745.6L723.4 744.2L726.8 746.0L726.6 747.2L717.5 746.4L716.9 744.3L719.5 744.8L716.7 743.1L718.0 741.1L717.0 739.5L720.1 740.8ZM946.1 491.7L945.4 493.6L943.0 489.6L943.1 483.1L945.6 482.8ZM895.9 398.9L893.9 399.2L891.7 394.6L894.0 390.1L897.5 395.0ZM456.7 242.6L454.6 243.0L453.9 241.9L454.8 239.1L453.9 236.5L458.1 232.2L465.0 230.0L461.5 237.6L461.9 239.2L459.3 239.6ZM442.3 254.1L441.5 255.4L440.6 254.3L440.0 250.8L441.9 246.0L443.3 245.2L441.9 250.0L443.5 253.7ZM437.4 222.8L437.5 221.6L443.1 218.5L446.1 219.3ZM407.3 216.8L405.3 217.8L403.2 214.2L406.8 211.1L408.1 212.2ZM434.8 195.9L439.3 196.9L439.7 198.4L435.1 200.0L429.5 198.0ZM417.6 202.9L416.6 203.0L416.9 202.0L418.9 200.2L424.5 199.3L421.4 201.9ZM395.4 197.1L394.7 198.8L389.1 192.1L391.0 191.5L392.4 193.4L394.6 193.6ZM419.0 185.8L416.9 187.2L414.7 185.2L416.8 182.4L413.7 176.9L417.3 176.3L420.4 177.8L420.4 183.7ZM425.9 158.2L425.5 159.7L429.8 165.2L427.5 164.6L428.8 166.5L427.1 167.1L420.4 165.8L419.3 164.4L422.9 161.5L420.8 161.6L418.6 164.0L413.6 161.5L415.1 159.3L418.9 158.9L420.6 157.1L424.5 156.9ZM404.9 142.0L403.2 146.3L401.2 146.0L400.9 144.2L399.5 145.8L396.8 145.3L396.7 141.6L400.5 141.5L401.6 142.7L405.2 140.7ZM390.6 126.4L387.9 127.2L385.1 124.6L387.4 121.9L389.5 122.1L390.9 124.1ZM93.6 297.3L91.4 298.1L88.5 296.9L89.0 293.1L92.8 293.1L94.9 294.8L95.3 295.7ZM81.5 70.7L82.0 74.3L80.2 73.1L75.8 73.6L75.4 72.5ZM176.4 18.2L173.8 18.7L168.4 15.2L171.3 12.0ZM184.5 34.1L184.0 34.7L178.6 30.4L174.9 25.1L185.7 33.7ZM169.5 26.0L169.3 27.0L168.0 25.8L165.7 20.1L166.3 17.1L165.2 14.0L166.1 13.5L169.0 18.3ZM301.2 181.7L301.5 184.6L305.0 187.7L304.3 189.4L299.2 188.6L297.8 185.4L295.6 186.7L296.8 182.8L299.1 183.0L300.1 179.4ZM307.1 196.0L309.4 198.4L307.6 197.8L305.6 199.5L301.3 194.8L302.9 193.0ZM302.8 176.1L299.9 176.7L300.8 172.3L302.9 170.3ZM289.7 155.7L290.2 157.1L285.5 154.9L280.4 147.4L284.5 146.1L286.4 147.2L284.7 149.8L287.1 154.7ZM353.6 236.1L353.4 237.2L350.6 235.3L351.5 231.3L354.6 234.7Z';
  const WX = lon => 30 + (lon - 8) * 21.5, WY = lat => 30 + (44.5 - lat) * 24.8;
  const NILE_SOUTH = [[32.89, 24.09], [32.89, 23.5], [32.6, 22.9], [31.9, 22.5], [31.62, 22.34], [31.35, 21.8], [30.6, 20.6], [30.4, 19.6], [30.48, 19.17], [30.95, 18.05], [31.83, 18.5], [32.6, 18.8], [33.32, 19.54], [33.98, 18.02], [33.97, 17.68], [33.75, 16.94], [33.43, 16.69], [32.53, 15.6]];
  const WIDE_LABEL = new Set(['alexandria', 'ctesiphon', 'palmyra', 'dura', 'levant_antioch', 'levant_aelia', 'levant_petra', 'levant_caesarea', 'pelusium', 'memphis', 'thebes', 'elephantine', 'kellis', 'siwa_oasis', 'berenike', 'aila', 'kirkuk', 'myoshormos', 'lycopolis']);
  function inDetail(site) { return site && site.lng >= 26 && site.lng <= 49 && site.lat <= 37.6 && site.lat >= 22; }
  /*mh-east-inset-fn*/
  // The East on the wide map: an inset at a smaller scale (lon 48-76 E, lat 27-44 N), in the empty south-west corner.
  // Coast and rivers: Natural Earth (land 1:110m, rivers 1:50m), simplified; modern courses, not those of the 3rd century.
  const MH_EAST_INSET = {water: 'M34.0 572.0L70.3 572.0L75.8 584.5L90.3 589.4L92.7 594.4L89.6 600.4L94.2 613.2L95.5 602.7L105.5 599.0L109.1 607.3L118.2 615.9L107.2 620.5L95.4 617.0L92.7 629.1L101.0 630.0L97.8 639.8L107.5 644.7L105.7 659.8L108.0 669.9L106.8 673.3L87.3 677.1L69.5 674.6L60.8 667.4L49.0 664.4L45.0 653.8L44.7 646.7L49.3 643.3L51.4 638.2L53.6 627.1L63.9 625.9L60.1 622.0L54.2 621.4L47.9 611.1L34.0 594.5ZM34.0 774.0L41.1 774.7L45.8 769.0L53.7 773.8L60.4 771.5L69.7 790.7L78.0 804.3L90.0 808.4L99.6 816.8L54.6 816.8L52.4 815.2L50.2 810.2L44.1 806.9L35.2 783.6L36.3 780.3ZM132.4 816.8L140.2 814.7L145.0 816.8Z', rivers: 'M343.8 707.0L344.6 712.3L342.8 714.8M350.3 604.0L343.6 604.2L342.2 605.6M313.4 623.3L313.0 624.3L306.8 625.7M289.7 613.7L284.6 612.8L283.9 611.5M286.7 672.5L283.5 673.2L280.9 669.9L278.0 669.0L275.5 669.8L272.4 668.0L260.4 666.8L250.7 662.6L248.1 659.3L237.4 652.2L232.8 645.4L226.7 640.7L222.5 639.1L220.2 635.2L216.2 631.8L213.7 624.8L210.2 619.8L207.8 613.9L204.6 611.7L199.8 610.9L190.6 603.3L185.3 597.5L180.8 595.9L175.5 592.3L172.7 582.2M172.7 582.2L172.7 582.2M172.7 582.2L172.1 578.7L174.0 578.0L174.8 576.1L172.8 573.4L172.9 572.0M172.7 582.2L171.6 580.3L171.7 575.9L167.2 573.8L166.2 572.0M204.1 756.3L205.9 759.0L207.0 766.3L209.4 769.1L217.6 770.8L229.8 765.4L233.4 765.6L238.1 753.9L238.9 749.7L245.7 742.2L248.9 740.2L254.2 730.9L258.2 728.7L264.7 722.0L274.2 716.7L274.8 713.7L277.7 711.6L290.1 707.8M384.0 700.0L382.3 697.3L378.6 696.5L374.8 693.1L369.4 691.6L367.8 689.6L366.2 694.4L364.8 695.2L361.8 695.7L351.8 693.9L350.3 694.8L348.7 698.7L345.1 701.5L345.9 703.8L343.8 707.0M342.8 714.8L337.7 716.6L336.5 719.3L334.5 719.5L331.0 725.0L329.6 730.5L326.8 732.7L324.9 740.3L319.8 751.0L318.6 761.9L319.3 773.5L317.2 780.1L317.8 782.9L316.6 787.7L306.9 794.7L303.2 798.9L295.8 802.7L295.0 805.0L295.7 806.4L294.3 807.0L292.4 805.7L288.2 808.1L287.7 811.5L286.4 811.9L286.2 813.8L283.6 816.8M342.2 605.6L338.4 608.0L332.4 615.4L321.1 618.1L313.4 623.3M384.0 608.7L361.2 609.4L358.3 607.7L358.0 605.8L356.5 604.5L350.2 604.0M342.2 672.4L338.5 673.0L331.5 677.2L329.0 676.6L326.9 671.0L328.8 659.7L325.0 659.6L325.7 655.9L324.7 654.0L320.0 651.8L316.7 653.6L311.7 659.5L312.1 663.2L310.5 665.0L306.8 664.0L302.7 664.8L301.5 667.0L301.7 669.8L300.3 671.1L295.4 668.0L286.7 672.5M306.8 625.7L299.2 625.9L297.5 621.0L289.7 613.7M283.9 611.5L285.1 608.5L284.8 603.2L287.6 596.4L286.8 589.4L285.1 586.5L282.0 584.7L281.4 581.5L278.3 580.3L275.7 575.6L271.4 572.0M270.1 572.0L266.2 572.0'};
  function mhEastInset(EX, EY) {
    const x0 = EX(48), x1 = EX(76), y0 = EY(44), y1 = EY(27);
    let h = `<g aria-label="東方（別縮尺の挿図）"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#eee9de" stroke="#7d8781" stroke-width="1.2"/>`;
    h += `<path d="${MH_EAST_INSET.water}" class="atlasSea" style="stroke:#b7c2bd;stroke-width:.6" fill-rule="evenodd"/>`;
    for (let lon = 50; lon <= 75; lon += 5) h += `<path d="M${EX(lon)} ${y0}V${y1}" class="atlasGrid"/><text x="${EX(lon)}" y="${y1 + 10}" text-anchor="middle" class="atlasCoordinate" style="font-size:8px">${lon}°E</text>`;
    for (let lat = 30; lat <= 40; lat += 5) h += `<path d="M${x0} ${EY(lat)}H${x1}" class="atlasGrid"/><text x="${x1 + 3}" y="${EY(lat) + 3}" class="atlasCoordinate" style="font-size:8px">${lat}°</text>`;
    h += `<path d="${MH_EAST_INSET.rivers}" fill="none" class="atlasRiver" style="stroke-width:1.1"/>`;
    for (const [t, lo, la, sea] of [['カスピ海', 51.3, 40.2, 1], ['メディア', 50.6, 33.3, 0], ['マルギアナ', 58.6, 38.9, 0], ['バクトリア', 65.2, 35.5, 0], ['ソグディアナ', 65.5, 41.2, 0], ['ガンダーラ', 72.4, 37.3, 0], ['ペルシア', 54.5, 30.2, 0]])
      h += `<text x="${EX(lo)}" y="${EY(la)}" class="${sea ? 'atlasWaterName' : 'atlasRegion'}" text-anchor="middle" style="font-size:10px">${t}</text>`;
    h += `<text x="${x0 + 5}" y="${y0 - 5}" class="atlasCoordinate" style="font-size:10px">東方（挿図：縮尺は本図の約6割）</text>`;
    h += `<path d="M${EX(48.517)} ${EY(34.8) - 3}l3 3-3 3-3-3Z" fill="#8d8a84"/><text x="${EX(48.517) + 5}" y="${EY(34.8) - 5}" class="atlasCityName" style="font-size:8.5px;stroke-width:2.5px">エクバタナ</text>`;
    return h + '</g>';
  }
  /*mh-east-inset-fn-end*/
  function renderWide() {
    const svg = document.getElementById('d3Svg'); if (!svg) return;
    const path = cs => cs.map(([lo, la], i) => (i ? 'L' : 'M') + WX(lo).toFixed(1) + ' ' + WY(la).toFixed(1)).join(' ');
    /*mh-east-inset-a*/const EAST = lo => lo > 53.5, EX = lo => 34 + (lo - 48) * 12.5, EY = la => 572 + (44 - la) * 14.4, epath = cs => cs.filter(c => c[0] >= 48).map(([lo, la], i) => (i ? 'L' : 'M') + EX(lo).toFixed(1) + ' ' + EY(la).toFixed(1)).join(' ');/*mh-east-inset-a-end*/svg.setAttribute('viewBox', '0 0 1000 880');
    let h = '<title>3世紀の地中海東部・中東・北東アフリカの広域図</title><desc>海岸線は Natural Earth の陸地データ（1:50m）を簡略化したもの。点線は遊べる地域間の模式的な接続で、アッダーの実証された旅程ではありません。</desc>';
    h += '<rect width="1000" height="880" class="atlasSea" style="stroke:none"/>';
    h += '<path d="' + LAND + '" fill="#eee9de" stroke="#b7c2bd" stroke-width="0.8" fill-rule="evenodd"/>';
    h+=atlasTerrainSheet(true);atlasTerrainCredit();
    for (let lat = 15; lat <= 40; lat += 5) { const y = WY(lat); h += `<path d="M30 ${y}H976" class="atlasGrid"/><text x="6" y="${y + 4}" class="atlasCoordinate" style="font-size:10px">${lat}°</text>`; }
    for (let lon = 10; lon <= 50; lon += 5) { const x = WX(lon); h += `<path d="M${x} 30V824" class="atlasGrid"/><text x="${x}" y="22" text-anchor="middle" class="atlasCoordinate" style="font-size:10px">${lon}°E</text>`; }
    const rivers = (typeof ANCIENT_RIVERS_GEO !== 'undefined' ? ANCIENT_RIVERS_GEO : []).concat([{coords:NILE_SOUTH}]);
    for (const r of rivers) h += `<path d="${path(r.coords)}" fill="none" class="atlasRiver${r.reconstructed?' atlasRiverApprox':''}" style="stroke-width:1.4"/>`;
    for (const [t, lo, la, a] of [['地中海', 19, 34.2, 0], ['黒海', 34.5, 43.2, 0], ['紅海', 38.6, 20.2, -58], ['小アジア', 31.5, 38.6, 0], ['メソポタミア', 43.2, 34.4, 0], ['エジプト', 28.6, 26.8, 0], ['アラビア', 45.5, 23.5, 0], ['ヌビア', 30.2, 20.2, 0], ['アフリカ', 15.5, 29.5, 0]])
      h += `<text transform="translate(${WX(lo)} ${WY(la)}) rotate(${a})" class="${/海$/.test(t) ? 'atlasWaterName' : 'atlasRegion'}" text-anchor="middle" style="font-size:13px">${t}</text>`;
    /*mh-east-inset*/h += mhEastInset(EX, EY);/*mh-east-inset-end*/h += '<g aria-label="地域を結ぶ探索路">' + REGION_ROADS.map(r => `<path d="${r.coords.some(c => EAST(c[0])) ? epath(r.coords) : path(r.coords)}" class="regionAtlasRoad" style="stroke-width:1.2"><title>${escapeHTML(r.label)}</title></path>`).join('') + '</g>';
    const sites = [...NODES.map(n => ({...n, node: true})), ...Object.values(REGION_SITES)];
    const placed = [];
    const overlaps = (b) => placed.some(p => !(b.x2 < p.x1 || b.x1 > p.x2 || b.y2 < p.y1 || b.y1 > p.y2));
    let marks = '', labels = '';
    for (const s of sites) {
      const x = EAST(s.lng) ? EX(s.lng) : WX(s.lng), y = EAST(s.lng) ? EY(s.lat) : WY(s.lat), sel = s.id === state.selectedNodeId;
      const name = (ATLAS_CITY_CONTEXT[s.id] && ATLAS_CITY_CONTEXT[s.id].label) || s.mapLabel || s.name;
      const shape = s.node ? `<circle cx="${x}" cy="${y}" r="4.2" fill="${ATLAS_CITY_CONTEXT[s.id]?.kind === 'mission' ? '#9b4338' : '#57675d'}" stroke="#f6efe1" stroke-width="1.4"/>`
        : `<path d="M${x} ${y - 4}l4 4-4 4-4-4Z" fill="${s.worldExpansion ? '#6f5a8a' : '#9e7845'}" stroke="#f6efe1" stroke-width="1.2"/>`;
      marks += `<g data-city="${s.id}" role="button" tabindex="0" aria-label="${escapeHTML(s.name)}" aria-pressed="${sel}" class="atlasCity${sel ? ' atlasSelected' : ''}"><title>${escapeHTML(s.name)}</title><circle cx="${x}" cy="${y}" r="10" class="atlasHit"/>${shape}</g>`;
      if (!(s.worldExpansion || WIDE_LABEL.has(s.id) || sel)) continue;
      const w = name.length * 10.5 + 4, hgt = 13;
      const cands = [[7, 4, 'start'], [-7, 4, 'end'], [0, -9, 'middle'], [0, 17, 'middle'], [7, -6, 'start'], [-7, -6, 'end'], [7, 14, 'start'], [-7, 14, 'end']];
      let pick = null;
      for (const [dx, dy, an] of cands) {
        const x1 = an === 'start' ? x + dx : an === 'end' ? x + dx - w : x - w / 2, b = {x1, x2: x1 + w, y1: y + dy - hgt + 2, y2: y + dy + 2};
        if (!overlaps(b) && x1 > (EAST(s.lng) ? 36 : 2) && x1 + w < (EAST(s.lng) ? 382 : 998)) { pick = {dx, dy, an, b}; break; }
      }
      if (!pick) { if (!sel) continue; pick = {dx: 7, dy: 4, an: 'start', b: {x1: x, x2: x + w, y1: y - 9, y2: y + 6}}; }
      placed.push(pick.b);
      labels += `<text x="${x + pick.dx}" y="${y + pick.dy}" text-anchor="${pick.an}" class="atlasCityName" style="font-size:10.5px;stroke-width:3px">${escapeHTML(name)}</text>`;
    }
    h += marks + '<g style="pointer-events:none">' + labels + '</g>';
    h += '<g class="atlasNorth" transform="translate(960 60)"><path d="M0 30V0M-5 9L0 0L5 9" fill="none" stroke="#5f665f"/><text y="-8" text-anchor="middle">北</text></g>';
    h += '<g transform="translate(36 852)" class="atlasLegend" style="font-size:11px"><circle r="4.2" fill="#9b4338"/><text x="10" y="4">宣教史・伝承の地点</text><circle cx="150" r="4.2" fill="#57675d"/><text x="160" y="4">比較資料の出土地</text><path d="M300 -4l4 4-4 4-4-4Z" fill="#9e7845"/><text x="310" y="4">副探索地域</text><path d="M410 -4l4 4-4 4-4-4Z" fill="#6f5a8a"/><text x="420" y="4">広域の町（今回追加）</text><text x="600" y="4">海岸線：Natural Earth（簡略化）</text></g>';
    svg.innerHTML = h;
    const choose = e => { const c = e.target.closest?.('[data-city]'); if (c) selectNode(c.dataset.city, true); };
    svg.onclick = choose; svg.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(e); } };
    const note = document.getElementById('d3StatusNote'); if (note) note.textContent = '広域図：小アジアからアラビア、カルタゴからアクスムまで。丸は十三都市、菱形は副探索地域（紫は広域の町）。点線は遊べる接続の模式線です。';
  }
  function installAtlas() {
    const base = window.loadAndRenderD3VectorMap;
    window.loadAndRenderD3VectorMap = function () {
      const sel = typeof getAtlasSite === 'function' ? getAtlasSite(state.selectedNodeId) : null;
      if (state.atlasWide === undefined && sel && !inDetail(sel)) state.atlasWide = true;
      if (state.atlasWide) { renderWide(); syncToggle(); return; }
      const r = base.apply(this, arguments); syncToggle(); return r;
    };
    try { loadAndRenderD3VectorMap = window.loadAndRenderD3VectorMap; } catch (e) { /* function declaration binding */ }
    function syncToggle() {
      const host = document.getElementById('routeSouthBtn')?.parentElement; if (!host) return;
      let b = document.getElementById('atlasWideBtn');
      if (!b) {
        b = document.createElement('button'); b.id = 'atlasWideBtn'; b.type = 'button'; b.className = document.getElementById('routeSouthBtn').className;
        b.addEventListener('click', () => { state.atlasWide = !state.atlasWide; window.loadAndRenderD3VectorMap(); if (typeof saveState === 'function') saveState(); });
        host.append(b);
      }
      b.textContent = state.atlasWide ? '詳細図に戻る' : '広域図を開く';
      b.setAttribute('aria-pressed', String(!!state.atlasWide));
    }
    const baseNorm = window.normaliseSave;
    if (typeof baseNorm === 'function') window.normaliseSave = function (raw) { const r = baseNorm.apply(this, arguments); if (raw && typeof raw.atlasWide === 'boolean') r.atlasWide = raw.atlasWide; return r; };
    try { normaliseSave = window.normaliseSave; } catch (e) { /* binding */ }
  }

  // ================================================================= init
  function init() {
    if (ready) return; ready = true;
    if (typeof MONUMENT_SITES === 'undefined' || !MONUMENT_SITES.kit) { console.warn('[world] prerequisites missing'); return; }
    deferred = [];
    buildAthensAndRome();
    buildAsiaMinor(); buildMesopotamia(); buildLevant(); buildEgypt(); buildAfricaArabia();
    buildRoads();
    const later = deferred; deferred = null;
    // the road records and people need the gates, so links come first
    for (const [a, as, b, bs, o] of LINKS) link(a, as, b, bs, o || {});
    // records on roads
    for (const id of report.roads) {
      const z = Z(id), def = ROAD_RECORDS[id]; if (!def) continue;
      const [key, pref, title, desc, src, period, more] = def; rec(z, key, pref, title, desc, src, period, 'archive', more);
    }
    later.forEach(f => f());
    buildDebaters();
    // Zenobia's court, at Palmyra
    if (Z('palmyra')) rec(Z('palmyra'), 'w_longinus', [4, 7], 'ゼノビアの宮廷とロンギノス', 'アテナイで修辞学と哲学を教え、若いポルピュリオスの師でもあったカッシオス・ロンギノスは、のちにパルミラの女王ゼノビアに仕えた。ゾシモス『新史』1.56によれば、アウレリアヌス帝に捕らえられたゼノビアは、自分を惑わせた者たちの一人にロンギノスの名を挙げ、ロンギノスは死刑の宣告を勇敢に受けた（272/273年）。', SRC.zos56, '260〜270年代', 'archive', [SRC.zos56, SRC.longinus]);
    // older Gnostic schools remembered in Alexandria
    if (Z('alexandria')) {
      rec(Z('alexandria'), 'w_basilides', [3, 8], 'バシレイデスの365の天', 'エイレナイオス『異端反駁』1.24によれば、2世紀前半にアレクサンドリアで教えたバシレイデスは、天は365あり、それゆえ一年も同じ数の日をもつと説き、その長をアブラクサスと呼んだ。この名の文字の数値を足すと365になるという。', SRC.iren24, '2世紀前半');
      rec(Z('alexandria'), 'w_ophites', [12, 8], '「蛇の派」の図', 'ケルソスはキリスト教徒を批判する書で、ある一派の宇宙の「図」を取り上げた。オリゲネスは『ケルソス駁論』6.24以下で、自分もその図を手に入れて見たが、それは教会の教えではなく、オフィス派（「蛇の派」）と呼ばれるごく小さな一派のものだと答える。', SRC.celsus6, '2〜3世紀');
    }
    // inns and houses in the new towns
    // Ruined sites can opt out of inns and houses.
    if (typeof initInteriorWorld === 'function') initInteriorWorld(report.cities.filter(id => REGION_SITES[id].hasInteriors && !INTERIOR_ZONES['inn_' + id]));
    for (const id of report.cities) { const z = Z(id); if (z.innDoor || z.houseDoor) z.hasInteriors = true; }
    // existing maps learn about their new neighbours
    const add = (id, text) => { const z = Z(id); if (z && typeof z.hint === 'string' && !z.hint.includes(text)) z.hint += ' ' + text; };
    add('levant_antioch', '北の門はシリアの門を越えてタルソスと小アジアへ、東の門はゼウグマでユーフラテスを渡ってエデッサへ（副探索）。');
    add('kirkuk', '西の門から、ティグリスと小ザーブ川を渡ってハトラへ（副探索）。');
    add('ctesiphon', '西の門から、川向こうのセレウキアとヴェー・アルダシールへ（副探索）。');
    add('v15_syrian_crossroads', '南の門はダマスカスへ、北の門はアパメイアへ（副探索）。');
    add('levant_caesarea', '北の門から、海沿いにテュロス・ベリュトスへ（副探索）。');
    add('road_via_nova', '北の分かれ道からボストラへ（副探索）。');/*mh-mecca-note*/add('levant_petra', '南の門から、ヘグラとヤスリブを経てメッカへ（副探索）。');add('w_sanaa', '北の門から、ナジュラーンを経てメッカへ（副探索）。');/*mh-mecca-note-end*/
    /*mh-east-note*/add('ctesiphon', '東の縁の北寄りから、ザグロスを越えてエクバタナへ（副探索）。');add('road_via_nova', '東の分かれ道からフィラデルフィア（現アンマン）へ（副探索）。');/*mh-east-note-end*/add('alexandria','北のピレウス行き乗船口から、アテネの外港へ渡れます。ピレウスではローマ行きにも乗り継げます。');
    add('w_ephesus','西のピレウス行き乗船口から、エーゲ海を越えてアテネへ向かえます。');
    add('narmouthis', '南の「オクシリンコスへの道」を進むと、バフル・ユースフの西岸にある劇場とパピルスの街へ着きます。');
    const from = NODES.find(node => node.id === 'narmouthis'), to = REGION_SITES.w_oxyrhynchus;
    REGION_ROADS.push({label:'ナルムティスからオクシリンコスへ（模式）', coords:[[from.lng,from.lat],[to.lng,to.lat]]});
    add('road_koma', '北の縁の西寄りからオクシリンコス（北西）へ、西の縁からヘルモポリスへ（副探索）。');
    add('antinoopolis','南の道からナイル東岸を上流へ進むと、アマルナの旧王都跡へ着きます。');
    add('w_hermopolis','西口からトゥナ・エル＝ゲベルのネクロポリスへ向かえます。トキのミイラは、聖域の石段を下りた地下回廊に眠っています。南の渡し舟はナイル東岸のアマルナ遺跡へ向かいます。');
    for(const id of ['antinoopolis','w_hermopolis']){
      const origin=REGION_SITES[id], site=REGION_SITES.w_amarna;
      REGION_ROADS.push({label:origin.name+'からアマルナ遺跡へ（模式）',coords:[[origin.lng,origin.lat],[site.lng,site.lat]]});
    }
    add('route_oasis', '南の門からカルガ・オアシスへ（副探索）。');
    add('road_libya_coast', '西の門から、マルマリカの海岸を経てキュレネ・レプティス・マグナ・カルタゴへ（副探索）。');
    add('philae', '南の門から下ヌビアを経て、ナパタ・メロエ・アクスムへ（副探索）。');
    add('berenike', '南の船着場から、紅海を南へアドゥリスとアクスムへ（副探索）。');
    if (typeof FIELD_RULES !== 'undefined' && FIELD_RULES.QUOTES) Object.assign(FIELD_RULES.QUOTES, QUOTES);
    // approximate positions of long abstract roads, used only by the bearing audit
    for (const [id, g] of [['v15_syrian_crossroads', [34.2, 37.0]], ['road_via_nova', [31.0, 35.8]]]) if (Z(id) && !Z(id).geo) Z(id).geo = g;
    // Replace the placeholder houses by the surviving portico's footprint.
    // Keep both districts' historic record and resident tiles accessible.
    // A short lane behind the Fayum library keeps its door off the only route
    // to the northern Dime exit, including when the town's residents are in place.
    const fayum=Z('fayum');
    for (const x of [4,5]) if(tile(fayum,x,1)==='#') set(fayum,x,1,':');
    for (const [id,cells] of [
      ['w_hermopolis',[[2,1],[3,1],[4,1],[2,2],[3,2],[4,2]]],
      ['v13_alex_serapeum',[[1,1],[2,1],[3,1],[4,1]]]
    ]) {
      const zone=Z(id);
      for (const [x,y] of cells) {
        if (zone && !(zone.npcs||[]).some(n=>n.x===x&&n.y===y) &&
            !(zone.landmarks||[]).some(n=>n.x===x&&n.y===y)) set(zone,x,y,'F');
      }
    }
    installAtlas();
    buildCarthageWaterfront(Z('w_carthage'));
    window.WORLD_EXPANSION_REPORT = report;
  }
  return {init, report, SRC, QUOTES, link, cityRows};
})();
function initWorldExpansionWorld() { WORLD_EXPANSION.init(); }

