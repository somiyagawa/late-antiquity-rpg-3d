
/* regional-env.js — the building traditions, trees and ground of each region (2026-12-08).
 * Until now 217 outdoor zones shared eight looks: flat-roofed mud houses, date palms and desert sand stood around
 * the Parthenon, along the Tiber and on the Ethiopian plateau alike. This table gives every town outside Egypt and
 * Babylonia a class of its own: what the houses were built of and how they were roofed, which trees grew there,
 * and the colour and cover of the ground. The 3D engine (mihr3d-engine.js, block "mh-regional") and the board
 * builder in game.js read it through window.MH_REGION. Each class carries its evidence in the form of CITY_EVIDENCE:
 * what a source attests, what is inferred from the region, and what the model must not claim. Every link below
 * was opened and checked on 2026-12-08. Sizes, densities and colours are choices of the game, not measurements.
 */
(() => {
  const S = {
    strabo12b: {title: 'Strabo, Geography 12.2.7–9 (H. L. Jones訳, Loeb 1928; LacusCurtius)', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/12B*.html'},
    strabo12c: {title: 'Strabo, Geography 12.3.11–12 (H. L. Jones訳, Loeb 1928; LacusCurtius)', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/12C*.html'},
    strabo16b: {title: 'Strabo, Geography 16.2.6 (H. L. Jones訳, Loeb 1930; LacusCurtius)', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/16B*.html'},
    pliny13: {title: 'Plinius, Naturalis Historia 13.26（ラテン語本文; LacusCurtius）', url: 'https://penelope.uchicago.edu/Thayer/L/Roman/Texts/Pliny_the_Elder/13*.html'},
    butler: {title: 'H. C. Butler (1903), Architecture and Other Arts, p. 312 “Djebel Hauran”（ハイデルベルク大学図書館）', url: 'https://digi.ub.uni-heidelberg.de/diglit/butler1903/0344'},
    princeton: {title: 'H. C. Butler, Publications of the Princeton University Archaeological Expeditions to Syria II A 3: Umm idj-Djimal, “Domestic Architecture”（ハイデルベルク大学図書館）', url: 'https://digi.ub.uni-heidelberg.de/diglit/syria_div2_sectA_3/0061'},
    hauran: {title: 'Hauran, Wikipedia', url: 'https://en.wikipedia.org/wiki/Hauran'},
    bosra: {title: 'UNESCO World Heritage Centre, Ancient City of Bosra', url: 'https://whc.unesco.org/en/list/22'},
    met: {title: 'The Metropolitan Museum of Art, Monumental Architecture of the Aksumite Empire', url: 'https://www.metmuseum.org/essays/monumental-architecture-and-stelae-of-the-aksumite-empire'},
    ethiopia: {title: 'Architecture of Ethiopia, Wikipedia', url: 'https://en.wikipedia.org/wiki/Aksumite_architecture'},
    breton: {title: 'J.-F. Breton, Les bâtisseurs sur les deux rives de la mer Rouge / Builders across the Red Sea, ch. 7 “Tower houses”（CFEE, OpenEdition Books）', url: 'https://books.openedition.org/cfee/821'},
    shabwa: {title: 'Ministère de la Culture (France), Shabwah, ancient capital of Hadramawt', url: 'https://archeologie.culture.gouv.fr/en/shabwah-ancient-capital-hadramawt'},
    shibam: {title: 'UNESCO World Heritage Centre, Old Walled City of Shibam', url: 'https://whc.unesco.org/en/list/192'},
    oeaw: {title: 'Österreichisches Archäologisches Institut (ÖAW), Ephesos, Terrace House 2', url: 'https://www.oeaw.ac.at/en/oeai/media/news-archive/news-detail/farbenfroh-in-die-zukunft'},
    tegula: {title: 'Imbrex and tegula, Wikipedia', url: 'https://en.wikipedia.org/wiki/Imbrex_and_tegula'},
    insula: {title: 'Insula (building), Wikipedia', url: 'https://en.wikipedia.org/wiki/Insula_(building)'},
    cypress: {title: 'Cupressus sempervirens, Wikipedia', url: 'https://en.wikipedia.org/wiki/Cupressus_sempervirens'},
    stonepine: {title: 'Stone pine, Wikipedia', url: 'https://en.wikipedia.org/wiki/Stone_pine'},
    juniper: {title: 'Juniperus procera, Wikipedia', url: 'https://en.wikipedia.org/wiki/Juniperus_procera'},
    doum: {title: 'Hyphaene thebaica, Wikipedia', url: 'https://en.wikipedia.org/wiki/Hyphaene_thebaica'},
    taxila: {title: 'UNESCO World Heritage Centre, Taxila', url: 'https://whc.unesco.org/en/list/139'},
    sirkap: {title: 'Sirkap, Wikipedia', url: 'https://en.wikipedia.org/wiki/Sirkap'},
    merv: {title: 'UNESCO World Heritage Centre, State Historical and Cultural Park “Ancient Merv”', url: 'https://whc.unesco.org/en/list/886'},
    meroe: {title: 'UNESCO World Heritage Centre, Archaeological Sites of the Island of Meroe', url: 'https://whc.unesco.org/en/list/1336'},
    nsyria: {title: 'UNESCO World Heritage Centre, Ancient Villages of Northern Syria', url: 'https://whc.unesco.org/en/list/1348'},
    cappadocia: {title: 'Cappadocia, Encyclopaedia Iranica', url: 'https://iranicaonline.org/articles/cappadocia'}
  };
  const PALM = 'ナツメヤシは置かない。プリニウスは、ヨーロッパとイタリアのナツメヤシは実を結ばないと書いている。';
  const TILE = '家は切妻の瓦屋根（平瓦と丸瓦）。この瓦はギリシア・ローマの建築で広く使われた。';
  // trees: [kind, weight, lowest and highest height in tiles (one tile is 1.85 m; the scattered country is drawn small)]
  const C = {
    aegean: {label: 'アッティカ', house: 'tile', palms: 0, treeN: 230, trees: [['olive', 5, 1.9, 2.7], ['cypress', 2, 3.2, 4.8], ['pine', 2, 2.6, 3.8], ['oak', 1, 2, 2.9]], grid: ['olive', 'olive', 'cypress', 'pine'],
      ground: {sand: '#b9ac8a', soil: '#8d7a58', rock: '#bab3a1', greens: ['#6f7a4a', '#7d8452', '#8a8a58', '#667046'], relief: 1.3, oasisR: 140, fields: .6, shrubs: .8, rocks: .5, boulders: .05, houses: 1, haze: .85, cloud: .3},
      ev: {period: '3世紀中葉（267年のヘルリ族の襲撃より前）', confidence: '中：屋根の形式と樹木の種類は確か。家並みの配置と密度は模式。',
        features: [[TILE, 'attested', 0], [PALM, 'attested', 1], ['イトスギは東地中海の原産で、古代から植えられてきた。', 'attested', 2], ['まわりの木はオリーブを主に、イトスギ、マツ、カシを交ぜた。割合は推定。', 'comparative', 2]],
        avoid: ['陸屋根に胸壁をのせた西アジアの泥の家を、アッティカの町並みに使わない。', '砂丘とナツメヤシの林を置かない。'], note: '石灰岩の乾いた地面に、瓦屋根の家とオリーブ畑。', src: ['tegula', 'pliny13', 'cypress']}},
    italy: {label: 'ローマ', house: 'insula', palms: 0, treeN: 200, trees: [['stonepine', 3, 3.8, 5.2], ['cypress', 2, 3.4, 5], ['oak', 2, 2.4, 3.4], ['plane', 1, 3.2, 4.4], ['olive', 1, 1.9, 2.6]], grid: ['stonepine', 'cypress', 'oak'],
      ground: {sand: '#a69b79', soil: '#7a6a4c', rock: '#a39a88', greens: ['#5f7a3e', '#6b8446', '#7a8a4c'], relief: .9, oasisR: 200, fields: .9, shrubs: .5, rocks: .2, boulders: 0, houses: 1.1, haze: .9, cloud: .35},
      ev: {period: '3世紀中葉', confidence: '中：集合住宅の形式と樹木は確か。街区の位置と高さは模式。',
        features: [['町の外側の家は、数階建ての集合住宅（インスラ）。一階は通りに開いた店（タベルナ）、上の階が住まい。', 'attested', 0], ['インスラは木・煉瓦・のちにコンクリートで建てられ、高さは皇帝の定めで70ローマ尺、のち60ローマ尺までとされた。', 'attested', 0], [PALM, 'attested', 1], ['カサマツは共和政の時代からローマに植えられていた。', 'attested', 2], ['屋根は低い勾配の瓦葺き。窓の数と階数（3〜4階）は推定。', 'comparative', 3]],
        avoid: ['テヴェレ川の岸にナツメヤシの並木を置かない。', '地面を砂漠の砂の色にしない。'], note: '煉瓦色の高い集合住宅と、カサマツ・イトスギ・カシ。', src: ['insula', 'pliny13', 'stonepine', 'tegula']}},
    ionia: {label: '小アジア西岸', house: 'tile', palms: 0, treeN: 240, trees: [['olive', 4, 1.9, 2.7], ['pine', 2, 2.6, 3.8], ['cypress', 1.5, 3.2, 4.8], ['oak', 1.5, 2.1, 3], ['plane', 1, 3, 4.2]], grid: ['olive', 'plane', 'cypress', 'pine'],
      ground: {sand: '#b5a882', soil: '#877450', rock: '#b6ad98', greens: ['#647a42', '#738448', '#828a50'], relief: 1.4, oasisR: 160, fields: .7, shrubs: .7, rocks: .4, boulders: .05, houses: 1, haze: .85, cloud: .32},
      ev: {period: '3世紀中葉', confidence: '中：都市住宅の形式は発掘で確か。町の外の家並みと木の割合は推定。',
        features: [['エフェソスの「傾斜地の住宅2」は、約4000㎡の街区を三段の台地に造成し、列柱の中庭をもつ住宅七軒を建てたもの。', 'attested', 0], [TILE, 'attested', 1], [PALM, 'attested', 2], ['まわりの木はオリーブ、マツ、イトスギ、カシ、スズカケノキ。割合は推定。', 'comparative', 3]],
        avoid: ['陸屋根の泥の家とナツメヤシを、エーゲ海岸の町に使わない。'], note: '白い漆喰の壁に赤い瓦屋根、斜面のオリーブ。', src: ['oeaw', 'tegula', 'pliny13', 'cypress']}},
    bithynia: {label: 'ビテュニアとボスポロス', house: 'tile', palms: 0, treeN: 300, trees: [['oak', 3, 2.4, 3.6], ['plane', 2, 3.2, 4.6], ['pine', 1, 2.8, 4], ['cypress', 1, 3.2, 4.8], ['poplar', 1, 3.4, 4.8], ['fruit', 1, 1.5, 2.1]], grid: ['plane', 'oak', 'cypress'],
      ground: {sand: '#a49d7d', soil: '#75684a', rock: '#a29a88', greens: ['#557238', '#62803e', '#6f8846'], relief: 1.2, oasisR: 230, fields: .8, shrubs: .6, rocks: .25, boulders: 0, houses: 1, haze: .95, cloud: .45},
      ev: {period: '3世紀中葉', confidence: '低〜中：屋根の形式は確か。3世紀の住宅の発掘資料は乏しく、家並みは地域の比較による。',
        features: [[TILE, 'attested', 0], [PALM, 'attested', 1], ['雨の多い黒海側の気候に合わせ、地面を緑に、木をカシ・スズカケノキ・ポプラにした。', 'comparative', -1]],
        avoid: ['砂漠の地面とナツメヤシを置かない。'], note: '緑の濃い丘と瓦屋根の家。', src: ['tegula', 'pliny13']}},
    pontus: {label: 'ポントス海岸', house: 'tile', palms: 0, treeN: 300, trees: [['oak', 3, 2.4, 3.6], ['pine', 2, 2.8, 4], ['olive', 2, 1.9, 2.6], ['plane', 1, 3.2, 4.4]], grid: ['olive', 'oak', 'pine'],
      ground: {sand: '#a39c7c', soil: '#74674a', rock: '#9c9484', greens: ['#547138', '#617e3e', '#6e8644'], relief: 1.4, oasisR: 230, fields: .7, shrubs: .6, rocks: .3, boulders: 0, houses: .9, haze: .95, cloud: .5},
      ev: {period: '3世紀中葉', confidence: '中：樹木はストラボンの記述による（1世紀初め）。家並みは推定。',
        features: [['ストラボンによれば、シノペの一帯は船材になる良い木に恵まれ、カエデと山のクルミが育ち、海岸のすぐ上の耕地はすべてオリーブの畑だった。', 'attested', 0], [TILE, 'attested', 1]],
        avoid: ['砂漠の地面とナツメヤシを置かない。'], note: '森の丘とオリーブの畑、瓦屋根の家。', src: ['strabo12c', 'tegula']}},
    plateau: {label: 'アナトリア高原', house: 'mud', palms: 0, treeN: 55, trees: [['poplar', 3, 3.2, 4.6, 1], ['fruit', 1.5, 1.4, 2], ['oak', .5, 2, 2.8]], grid: ['poplar', 'fruit'],
      ground: {sand: '#c1b18b', soil: '#93805a', rock: '#a89c84', greens: ['#8a8a58', '#948e5c'], relief: 1, oasisR: 0, fields: .5, shrubs: .7, rocks: .4, boulders: .08, houses: .5, haze: 1, cloud: .3},
      ev: {period: '3世紀中葉', confidence: '中：木の乏しさは史料で確か。家の形は地域の伝統からの推定。',
        features: [['ストラボンは、カッパドキアはほぼ全土で木材を欠き、アルガイオス山のまわりにだけ森があると書いている。', 'attested', 0], ['アルガイオス山の斜面は木が多く、そのふもとにマザカ（カイサレイア）があった。', 'attested', 1], ['木の少ない土地に合わせ、家は石の土台に日干し煉瓦の壁、土をのせた平らな屋根とした。', 'comparative', 0]],
        avoid: ['ナツメヤシとオリーブの林を高原に置かない。', '森に囲まれた町として描かない（木は水辺のポプラと果樹にとどめる）。'], note: '木のない草原の高原。水辺にだけポプラ。', src: ['strabo12b', 'cappadocia']}},
    syria: {label: '北シリアとキリキア', house: 'tile', palms: 0, treeN: 230, profile: {roof: '#b3704f'}, trees: [['olive', 3, 1.9, 2.7], ['cypress', 2, 3.2, 4.8], ['plane', 1, 3, 4.2], ['pine', 1, 2.6, 3.8], ['poplar', 1, 3.2, 4.6, 1]], grid: ['olive', 'cypress', 'plane'],
      ground: {sand: '#b6a581', soil: '#8a7350', rock: '#b8ac92', greens: ['#667a44', '#75844a', '#848a52'], relief: 1.1, oasisR: 150, fields: .8, shrubs: .6, rocks: .35, boulders: 0, houses: 1, haze: .9, cloud: .28},
      ev: {period: '3世紀中葉（253年・260年のサーサーン朝軍の侵入の前後）', confidence: '中：ダフネの森は史料で確か。家並みは地域の比較による。',
        features: [['ストラボンによれば、アンティオキアの上手40スタディオンのダフネには、泉の水が流れる深い木陰の大きな森があり、周囲は80スタディオン、アポロンとアルテミスの神殿があった。', 'attested', 0], [TILE, 'attested', 1], ['北シリアの石灰岩台地には、1〜7世紀の村々の遺構が残る。', 'attested', 2], ['森の木はイトスギを主にした。イトスギは東地中海の原産。', 'comparative', 3]],
        avoid: ['オロンテス川の谷を砂漠として描かない。', 'ナツメヤシの林を置かない。'], note: '瓦屋根の家、オリーブ畑、ダフネにはイトスギの森。', src: ['strabo16b', 'tegula', 'nsyria', 'cypress']}},
    daphne: {base: 'syria', treeN: 460, trees: [['cypress', 6, 3.4, 5.2], ['oak', 2, 2, 3], ['plane', 2, 3.2, 4.6], ['olive', 1, 1.9, 2.6]], grid: ['cypress', 'cypress', 'plane']},
    phoenicia: {label: 'フェニキアとパレスティナの海岸', house: 'stone', palms: .12, treeN: 190, trees: [['olive', 3, 1.9, 2.7], ['pine', 2, 2.6, 3.8], ['cypress', 1, 3.2, 4.6], ['fig', 1, 2.2, 3]], grid: ['olive', 'pine', 'fig'],
      ground: {sand: '#c9b892', soil: '#94795a', rock: '#c2b497', greens: ['#6c7a48', '#7a8450', '#888a56'], relief: .9, oasisR: 120, fields: .7, shrubs: .6, rocks: .35, boulders: 0, houses: 1, haze: .85, cloud: .25},
      ev: {period: '3世紀中葉', confidence: '低〜中：家は石造りで平らな屋根という地域の伝統による推定。樹木の割合も推定。',
        features: [['家は切石や割石の壁に平らな屋根とした。屋根瓦も使われたが、ここでは平らな屋根を主にした。', 'comparative', 0], ['ナツメヤシは海岸にまばらに残し、内陸の丘はオリーブとマツにした。', 'comparative', -1]],
        avoid: ['海岸の平野を砂丘の砂漠として描かない。'], note: '明るい石の家、オリーブとマツ、まばらなナツメヤシ。', src: ['tegula']}},
    lebanon: {base: 'phoenicia', palms: 0, treeN: 300, trees: [['cedar', 4, 3.6, 5.4], ['pine', 2, 2.8, 4], ['oak', 2, 2.2, 3.2], ['cypress', 1, 3.2, 4.6]], grid: ['cedar', 'pine', 'oak']},
    judaea: {label: 'ユダヤの丘陵', house: 'stone', palms: 0, treeN: 190, trees: [['olive', 5, 1.9, 2.7], ['oak', 1.5, 2, 2.9], ['cypress', 1, 3.2, 4.6], ['fig', 1, 2, 2.8], ['pine', 1, 2.6, 3.6]], grid: ['olive', 'olive', 'fig', 'cypress'],
      ground: {sand: '#c0b18d', soil: '#99754f', rock: '#c5baa1', greens: ['#70794a', '#7e8350'], relief: 1.6, oasisR: 90, fields: .6, shrubs: .8, rocks: .7, boulders: .1, houses: .9, haze: .85, cloud: .22},
      ev: {period: '3世紀中葉（アエリア・カピトリナ）', confidence: '低〜中：樹木と家の形は地域の比較による推定。',
        features: [['丘陵の木はオリーブを主に、カシ、イチジク、イトスギ、マツ。割合は推定。', 'comparative', -1], ['家は石灰岩の石積みに平らな屋根とした。', 'comparative', -1]],
        avoid: ['ナツメヤシを丘の町に置かない（ヤシは死海とヨルダンの谷の低地のもの）。'], note: '赤土と石灰岩の段丘、オリーブの畑。', src: []}},
    hauran: {label: 'ハウラーン', house: 'basalt', palms: 0, treeN: 45, profile: {wall: '#6d6964', roof: '#7a7670', stone: '#625e5a', earth: '#857563', accent: '#77736c', material: 4},
      trees: [['oak', 2, 2, 2.9], ['fruit', 1.5, 1.4, 2], ['fig', .5, 2, 2.6]], grid: ['oak', 'fruit'],
      ground: {sand: '#8f8371', soil: '#6f5644', rock: '#3f3d3b', greens: ['#7c8450', '#8a8c56'], relief: .7, oasisR: 130, fields: 1, shrubs: .4, rocks: 1, boulders: .5, houses: 1, haze: .9, cloud: .22},
      ev: {period: '3世紀中葉（アラビア属州の都）', confidence: '高：建材と構法は現存する遺構で確か。家並みの配置は模式。',
        features: [['ハウラーン山地では黒い玄武岩が唯一の建材で、木材はごく乏しかった。', 'attested', 0], ['木の梁の代わりに、横に渡したアーチと持ち送りで長い石の板を支え、屋根と上の階の床にした。', 'attested', 1], ['玄武岩だけを使う建築は、この地方の町々（ボスラ、カナワート、シャハバー、ウンム・エル＝ジマールほか）に共通する。', 'attested', 2], ['ボスラはローマのアラビア属州の都で、2世紀の劇場が残る。', 'attested', 3], ['木はテレビンノキ（ブトム）と果樹をまばらに置いた。', 'comparative', -1]],
        avoid: ['淡い石灰岩色の壁、木の梁と日除け、ナツメヤシを置かない。', '家の外階段と窓の数は推定で、個々の家の実測ではない。'], note: '黒い玄武岩の家と石の屋根。火山性の赤黒い土に麦畑。', src: ['butler', 'princeton', 'hauran', 'bosra']}},
    transjordan: {label: 'トランスヨルダンの高地', house: 'stone', palms: 0, treeN: 85, trees: [['oak', 2, 2, 2.9], ['olive', 2, 1.9, 2.6], ['pine', .5, 2.6, 3.6]], grid: ['olive', 'oak'],
      ground: {sand: '#c3b28c', soil: '#967c56', rock: '#bdb198', greens: ['#7a8050', '#86885a'], relief: 1.4, oasisR: 70, fields: .5, shrubs: .7, rocks: .6, boulders: .1, houses: .8, haze: .9, cloud: .2},
      ev: {period: '3世紀中葉', confidence: '低：家の形と樹木は地域の比較による推定。', features: [['家は石灰岩の石積みに平らな屋根、木はカシとオリーブとした。', 'comparative', -1]], avoid: ['ナツメヤシを高地の町に置かない。'], note: '石灰岩の丘と段々の畑。', src: []}},
    damascus: {label: 'ダマスカスのオアシス', house: 'mud', palms: 0, treeN: 380, trees: [['poplar', 4, 3.4, 4.8], ['fruit', 4, 1.5, 2.2], ['plane', 1, 3, 4.2], ['olive', 1, 1.9, 2.6]], grid: ['poplar', 'fruit', 'fruit'],
      ground: {sand: '#b9a884', soil: '#7f6a48', rock: '#a99d84', greens: ['#5d7a3c', '#6b8444', '#7a8a4a'], relief: .5, oasisR: 150, fields: 1, shrubs: .4, rocks: .15, boulders: 0, houses: 1, haze: .95, cloud: .2},
      ev: {period: '3世紀中葉', confidence: '低：オアシスの果樹園とポプラは後世の景観からの推定。', features: [['バラダ川の水で潤うオアシスとして、果樹園とポプラを密に置いた。', 'comparative', -1], ['家は日干し煉瓦と木の平らな屋根とした。', 'comparative', -1]], avoid: ['ナツメヤシの林を置かない。'], note: '果樹園とポプラに囲まれた町。', src: []}},
    osrhoene: {label: '上メソポタミア', house: 'stone', palms: 0, treeN: 105, trees: [['poplar', 2, 3.2, 4.6, 1], ['fruit', 2, 1.4, 2], ['oak', 1, 2, 2.8], ['plane', 1, 3, 4.2, 1]], grid: ['poplar', 'fruit', 'plane'],
      ground: {sand: '#bca983', soil: '#8e7550', rock: '#b3a488', greens: ['#7d8450', '#8a8a54'], relief: .9, oasisR: 100, fields: .8, shrubs: .6, rocks: .4, boulders: .05, houses: .9, haze: 1, cloud: .2},
      ev: {period: '3世紀中葉', confidence: '低：家の形と樹木は地域の比較による推定。', features: [['冬の寒い北の草原として、ナツメヤシを除き、水辺のポプラとスズカケノキ、果樹を置いた。', 'comparative', -1], ['家は石灰岩の石積みと日干し煉瓦、平らな屋根とした。', 'comparative', -1]], avoid: ['バビロニアのナツメヤシ園の景観を北へ持ち込まない。'], note: '麦畑の草原と、泉のまわりの木立。', src: []}},
    media: {label: 'メディアの高原', house: 'mud', palms: 0, treeN: 150, trees: [['poplar', 3, 3.4, 4.8], ['plane', 2, 3.2, 4.6], ['fruit', 2, 1.5, 2.1]], grid: ['poplar', 'plane', 'fruit'], ground: null},
    bactria: {label: 'マルギアナとバクトリア', house: 'mud', palms: 0, treeN: 160, trees: [['poplar', 3, 3.2, 4.6], ['tamarisk', 2, 1.6, 2.4], ['fruit', 2, 1.5, 2.1]], grid: ['poplar', 'tamarisk', 'fruit'], ground: null,
      ev: {period: '3世紀中葉（サーサーン朝の東方進出の時代）', confidence: '低：土の建築は確か。町の家並みと樹木は推定。', features: [['メルヴはオアシスの都市で、大きな土の建造物が残る。', 'attested', 0], ['家は練り土と日干し煉瓦、木は水路沿いのポプラ、ギョリュウ、果樹とした。', 'comparative', 0]], avoid: ['ナツメヤシを置かない。'], note: '土の城壁と水路、ポプラの並ぶ畑。', src: ['merv']}},
    gandhara: {label: 'ガンダーラ', house: 'stone', palms: .1, treeN: 220, trees: [['fig', 3, 2.6, 3.8], ['fruit', 2, 1.6, 2.3], ['poplar', 1, 3.2, 4.4], ['pine', 1, 2.8, 3.8]], grid: ['fig', 'fruit', 'fig'], ground: null,
      ev: {period: '3世紀中葉（クシャーン朝の後期）', confidence: '低〜中：石造りの壁は確か。家並みと樹木は推定。', features: [['タキシラの町の跡のうち、ビールには石の壁、シルスフには切石積みの城壁が残る。', 'attested', 0], ['シルカップは格子状の街路をもつが、クシャーン朝の時代に町はシルスフへ移った。3世紀の町としては描かない。', 'attested', 1], ['木は、仏教美術に描かれる菩提樹の仲間（イチジク属）を主にした。', 'comparative', -1]], avoid: ['シルカップの街路を3世紀の町の姿として使わない。'], note: '石積みの家と、大きなイチジク属の木陰。', src: ['taxila', 'sirkap']}},
    cyrenaica: {label: 'キュレナイカ', house: 'stone', palms: .04, treeN: 240, trees: [['juniper', 3, 2.2, 3.2], ['cypress', 2, 3.2, 4.8], ['olive', 2, 1.9, 2.6], ['pine', 1, 2.6, 3.6], ['oak', 1, 1.8, 2.6]], grid: ['olive', 'cypress', 'juniper'],
      ground: {sand: '#baa67f', soil: '#9a6a48', rock: '#c2b59a', greens: ['#62783f', '#708245'], relief: 1.5, oasisR: 150, fields: .7, shrubs: .9, rocks: .5, boulders: .05, houses: .9, haze: .85, cloud: .3},
      ev: {period: '3世紀中葉', confidence: '低：家の形と樹木は地域の比較による推定。', features: [['緑の山（ジェベル・アフダル）の台地として、ビャクシン、イトスギ、オリーブを置いた。', 'comparative', -1], ['家は石灰岩の石積みに平らな屋根とした。', 'comparative', -1]], avoid: ['台地の上を砂丘として描かない。'], note: '赤土の台地に、ビャクシンとイトスギの低い林。', src: []}},
    africa: {label: 'アフリカ属州', house: 'stone', palms: .1, treeN: 240, trees: [['olive', 5, 1.9, 2.7], ['pine', 2, 2.6, 3.8], ['cypress', 1, 3.2, 4.6], ['fig', 1, 2, 2.8]], grid: ['olive', 'olive', 'pine', 'fig'],
      ground: {sand: '#c0af87', soil: '#8f7650', rock: '#bbae94', greens: ['#6a7c44', '#78864a', '#868a50'], relief: .8, oasisR: 170, fields: 1, shrubs: .5, rocks: .25, boulders: 0, houses: 1, haze: .88, cloud: .25},
      ev: {period: '3世紀中葉', confidence: '低：家の形と樹木は地域の比較による推定。', features: [['プリニウスは、アフリカのナツメヤシの実は甘いがすぐに味が落ちると書いている。', 'attested', 0], ['麦畑とオリーブ畑の広がる土地として描いた。', 'comparative', -1], ['家は石積みに漆喰、平らな屋根とした。', 'comparative', -1]], avoid: ['町のまわりを砂丘の砂漠として描かない。'], note: '麦畑とオリーブの丘。ナツメヤシはまばら。', src: ['pliny13']}},
    tripolitania: {base: 'africa', palms: .5, treeN: 150, trees: [['olive', 4, 1.9, 2.7], ['fig', 1, 2, 2.8], ['tamarisk', 1, 1.6, 2.3]], grid: ['olive', 'olive', 'fig'], groundMix: {relief: .7, oasisR: 90, fields: .6, shrubs: .7}},
    thebaid: {label: '上エジプトと下ヌビア', house: 'mud', palms: null, treeN: 34, extra: true, trees: [['doum', 3, 2.2, 3.2], ['acacia', 1.5, 1.8, 2.6]], grid: null, ground: null},
    meroe: {label: 'メロエの国', house: 'hut', stack: 0, palms: .22, treeN: 170, trees: [['acacia', 5, 1.9, 2.8], ['doum', 2, 2.2, 3.2], ['tamarisk', 1, 1.5, 2.2]], grid: ['acacia', 'acacia', 'tamarisk'],
      ground: {sand: '#c3aa7d', soil: '#9a7b52', rock: '#7c6654', greens: ['#84844e', '#8f8a52'], dunes: !1, relief: .8, fields: .4, shrubs: .9, rocks: .5, boulders: .15, houses: .7, haze: 1, cloud: .15},
      ev: {period: '3世紀中葉（メロエ王国の後期）', confidence: '低〜中：風景は確か。草葺きの丸い家は比較による推定。', features: [['メロエの遺跡は、ナイル川とアトバラ川のあいだの半砂漠にあり、ピラミッド・神殿・住居の跡が残る。', 'attested', 0], ['ドームヤシはエジプトとスーダンのナイル沿いに生える。', 'attested', 1], ['日干し煉瓦の四角い家に、草葺きの丸い家を交ぜた。木はアカシアを主にした。', 'comparative', -1]], avoid: ['砂丘だけの砂漠として描かない（アカシアの生える半砂漠）。'], note: 'アカシアの半砂漠、川沿いにドームヤシとナツメヤシ。', src: ['meroe', 'doum']}},
    aksum: {label: 'アクスム', house: 'aksum', stack: 0, palms: 0, treeN: 230, profile: {wall: '#8f8474', roof: '#9a8c72', stone: '#7a746c', earth: '#9a8866', accent: '#6f6652'},
      trees: [['juniper', 3, 2.6, 3.8], ['olive', 2, 2, 2.8], ['fig', 1.5, 2.8, 4], ['acacia', 2, 1.9, 2.7], ['euphorbia', 2, 1.8, 2.6]], grid: ['juniper', 'fig', 'olive'],
      ground: {sand: '#a8946c', soil: '#7d6244', rock: '#6f6860', greens: ['#66783e', '#748244', '#82884a'], dunes: !1, relief: 1.8, oasisR: 180, fields: .9, shrubs: .7, rocks: .8, boulders: .4, houses: .9, haze: .8, cloud: .4},
      ev: {period: '3世紀中葉', confidence: '中：壁の構法と庶民の家は確か。家並みの配置と樹木の割合は推定。',
        features: [['大きな建物は、泥か石灰の漆喰を塗った石の壁に、仕上げた角材を水平に挟んで造られた。壁から突き出す丸い梁の端は「猿の頭」と呼ばれる。', 'attested', 0], ['庶民の家は石と泥の壁に草葺きの屋根で、宮殿のまわりの斜面に点在した。', 'attested', 0], ['石碑は間接的に3〜4世紀に年代づけられる。いちばん大きなものがアッダーの時代にすでに立っていたとは言えない。', 'attested', 0], ['ビャクシン（Juniperus procera）はエチオピアとイエメンの高地の木。', 'attested', 2], ['木はビャクシン、アフリカオリーブ、イチジク属の大木、アカシア、燭台形のトウダイグサ。割合は推定。', 'comparative', 2]],
        avoid: ['標高2100 mの高原を、砂丘とナツメヤシの砂漠として描かない。', 'エジプト風の日干し煉瓦の塔の家を使わない。'], note: '草と畑の高原。木を挟んだ石壁の家と、草葺きの丸い家。', src: ['met', 'ethiopia', 'juniper']}},
    yemen: {label: '南アラビアの高地', house: 'tower', stack: 0, palms: 0, treeN: 120, profile: {wall: '#9c8566', roof: '#a8916e', stone: '#84776a'},
      trees: [['acacia', 3, 1.9, 2.7], ['juniper', 1.5, 2.4, 3.4], ['fig', 1, 2.4, 3.2], ['tamarisk', 1, 1.5, 2.2], ['fruit', 1, 1.4, 2]], grid: ['acacia', 'fig', 'juniper'],
      ground: {sand: '#b39c74', soil: '#8a6e4c', rock: '#77695c', greens: ['#70783f', '#7e8246'], dunes: !1, relief: 1.6, oasisR: 110, fields: .8, shrubs: .7, rocks: .8, boulders: .3, houses: .8, haze: .85, cloud: .25},
      ev: {period: '3世紀中葉（ヒムヤル王国とサバ王国の時代）', confidence: '中：塔の家の構法は発掘で確か（シャブワほか）。サナアの3世紀の家並みは推定。',
        features: [['シャブワ、タムナ、ライブーンの発掘で、石の基壇の上に、木を縦横に組んだ骨組みの壁をのせた家が確かめられた。', 'attested', 0], ['シャブワの家は数階建てで、商人や地主の家の富を示す。', 'attested', 1], ['ビャクシン（Juniperus procera）はイエメンとサウジアラビアの高地にも生える。', 'attested', 2], ['サナアの家を、この塔の家の形で描いた。階数と窓は推定。', 'comparative', 0]],
        avoid: ['いまのサナア旧市街の、白い漆喰で窓を縁どった煉瓦の塔の家（後世のもの）をそのまま3世紀に移さない。', '高地にナツメヤシの林を置かない。'], note: '石の基壇に木組みの壁をのせた塔の家。段々畑の高地。', src: ['breton', 'shabwa', 'juniper']}},
    hadramawt: {base: 'yemen', palms: null, ground: null, treeN: 60, trees: [['acacia', 2, 1.9, 2.7], ['fruit', 1, 1.5, 2.1]], grid: null,
      ev: {period: '3世紀中葉', confidence: '低〜中：塔の家の構法は確か。シバームの3世紀の姿は不明。',
        features: [['シャブワ、タムナ、ライブーンの発掘で、石の基壇の上に、木を縦横に組んだ骨組みの壁をのせた家が確かめられた。', 'attested', 0], ['いまシバームに立つ日干し煉瓦の塔の家は、多くが16世紀のもの。', 'attested', 1], ['涸れ谷のオアシスとして、ナツメヤシを残した。', 'comparative', 0]],
        avoid: ['いまのシバームの町並み（16世紀以降）を3世紀の姿として描かない。'], note: '涸れ谷のナツメヤシと、古い形の塔の家。', src: ['breton', 'shibam']}}
  };
  const Z = {
    aegean: 'w_athens w_piraeus', italy: 'w_rome',
    ionia: 'w_pergamon w_smyrna w_ephesus w_halicarnassus w_aphrodisias w_hierapolis w_road_ionia w_road_caria w_road_maeander w_road_lycus w_road_mysia',
    bithynia: 'w_byzantion w_chalcedon w_nicomedia w_nicaea w_bosporus w_road_bithynia w_road_nicaea', pontus: 'w_sinope w_road_paphlagonia',
    plateau: 'w_ankyra w_caesarea_cap w_road_galatia w_road_cappadocia w_road_tyana',
    syria: 'w_tarsus levant_antioch antioch_colonnade w_apamea w_road_syrian_gates', daphne: 'antioch_daphne',
    phoenicia: 'w_berytus w_tyre w_road_phoenicia w_road_ptolemais levant_caesarea caesarea_theatre road_via_maris', lebanon: 'w_road_lebanon',
    judaea: 'levant_aelia aelia_north_gate road_judaea', hauran: 'w_bostra w_road_hauran', transjordan: 'w_philadelphia', damascus: 'w_damascus',
    osrhoene: 'w_edessa w_nisibis w_road_zeugma w_road_resaena', media: 'w_ecbatana w_road_khorasan',
    bactria: 'w_merv w_bactra w_alexandria_eschate w_road_parthia w_road_margiana w_road_sogdiana', gandhara: 'w_purushapura w_taxila w_bazira w_road_gandhara w_road_hindukush',
    cyrenaica: 'w_cyrene', africa: 'w_carthage w_carthage_cothon w_carthage_thermae', tripolitania: 'w_leptis',
    thebaid: 'thebes thebes_q_karnak karnak_amun luxor_temple v13_thebes_west coptos_crossroads road_nile_thebes hierakonpolis gebelein_hathor esna_temple edfu_temple komombo_temple elephantine elephantine_khnum elephantine_q_syene district_elephantine_sacred philae philae_isis road_thebes_aswan road_cataract dendera_temple w_pselchis w_talmis w_road_lower_nubia',
    meroe: 'w_jebel_barkal w_meroe w_road_middle_nile w_road_bayuda w_road_atbara', aksum: 'w_aksum w_road_adulis', yemen: 'w_sanaa w_road_najran', hadramawt: 'w_shibam w_road_incense'
  };
  // 2026-12-08, second pass: the regions whose houses rested on comparison without a source. Each page below was opened
  // and checked. Where no direct evidence for the houses of a town could be confirmed, the panel now says so and names
  // the excavated houses the form is borrowed from. The trees of Cyrenaica and Damascus follow what the sources name.
  Object.assign(S, {
    capernaum: {title: 'Capernaum, Wikipedia', url: 'https://en.wikipedia.org/wiki/Capernaum'},
    legioX: {title: 'Legio X Fretensis, Wikipedia', url: 'https://en.wikipedia.org/wiki/Legio_X_Fretensis'},
    ghouta: {title: 'Ghouta, Wikipedia', url: 'https://en.wikipedia.org/wiki/Ghouta'},
    akhdar: {title: 'Jebel Akhdar (Libya), Wikipedia', url: 'https://en.wikipedia.org/wiki/Jebel_Akhdar_(Libya)'},
    cyreneW: {title: 'Cyrene, Libya, Wikipedia', url: 'https://en.wikipedia.org/wiki/Cyrene,_Libya'},
    carthageU: {title: 'UNESCO World Heritage Centre, Archaeological Site of Carthage', url: 'https://whc.unesco.org/en/list/37'},
    bulla: {title: 'Bulla Regia, Wikipedia', url: 'https://en.wikipedia.org/wiki/Bulla_Regia'},
    leptisW: {title: 'Leptis Magna, Wikipedia', url: 'https://en.wikipedia.org/wiki/Leptis_Magna'},
    duraChurch: {title: 'Dura-Europos church, Wikipedia', url: 'https://en.wikipedia.org/wiki/Dura-Europos_church'}
  });
  const CAPER = 'ガリラヤのカペルナウムの発掘では、家は粗い玄武岩を石と泥で積んだ壁で、竈と石臼のある中庭を小さな部屋が囲み、屋根へ上がる階段があった。屋根は軽い木の梁に草と泥をのせたものとみられ、ほとんどが平屋だった。';
  C.phoenicia.ev = {period: '3世紀中葉', confidence: '低：フェニキアの都市の住宅について、確かめられた直接の資料はない。家の形はパレスティナの村の発掘からの類推。',
    features: [[CAPER, 'comparative', 0], ['この類推により、家は石積みの壁に平らな屋根とした。屋根瓦も使われたが、ここでは平らな屋根を主にした。', 'comparative', 1], ['ナツメヤシは海岸にまばらに残し、内陸の丘はオリーブとマツにした。', 'comparative', -1]],
    avoid: ['海岸の平野を砂丘の砂漠として描かない。'], note: '明るい石の家、オリーブとマツ、まばらなナツメヤシ。', src: ['capernaum', 'tegula']};
  C.judaea.ev = {period: '3世紀中葉（アエリア・カピトリナ）', confidence: '低〜中：軍団の駐屯は確か。家の形はガリラヤの村の発掘からの類推、樹木の割合は推定。',
    features: [['第10軍団フレテンシスは、3世紀の末ごろまでエルサレムに駐屯した。陣営は、町がアエリア・カピトリナになったのち、南北の大通りの端にあった。', 'attested', 0], [CAPER, 'comparative', 1], ['この類推により、家は石灰岩の石積みに平らな屋根とした。', 'comparative', -1], ['丘陵の木はオリーブを主に、カシ、イチジク、イトスギ、マツ。割合は推定。', 'comparative', -1]],
    avoid: ['ナツメヤシを丘の町に置かない（ヤシは死海とヨルダンの谷の低地のもの）。'], note: '赤土と石灰岩の段丘、オリーブの畑。', src: ['legioX', 'capernaum']};
  C.transjordan.ev = {period: '3世紀中葉', confidence: '低：フィラデルフィアの住宅について、確かめられた直接の資料はない。',
    features: [[CAPER, 'comparative', 0], ['この類推により、家は石灰岩の石積みに平らな屋根、木はカシとオリーブとした。', 'comparative', -1]],
    avoid: ['ナツメヤシを高地の町に置かない。'], note: '石灰岩の丘と段々の畑。', src: ['capernaum']};
  Object.assign(C.damascus, {trees: [['fruit', 6, 1.5, 2.2], ['poplar', 2, 3.4, 4.8, 1], ['olive', 1, 1.9, 2.6], ['plane', 1, 3, 4.2, 1]], grid: ['fruit', 'fruit', 'poplar'],
    ev: {period: '3世紀中葉', confidence: '低：オアシスの景観は後世の記述からの推定。3世紀の住宅の直接の資料は確かめられていない。',
      features: [['ダマスカスを囲むグータは、バラダ川とその支流がつくるオアシスで、畑・庭園・果樹園・ぶどう畑の広がる緑の地帯として知られてきた。', 'comparative', 0], ['これにならい、町のまわりを果樹園とし、水辺にポプラを置いた。', 'comparative', -1], ['家は日干し煉瓦と木の平らな屋根とした。', 'comparative', -1]],
      avoid: ['ナツメヤシの林を置かない。'], note: '果樹園に囲まれた町。水辺にポプラ。', src: ['ghouta']}});
  C.osrhoene.ev = {period: '3世紀中葉', confidence: '低：エデッサとニシビスの住宅の直接の資料は確かめられていない。家の形はユーフラテス中流のドゥラ・エウロポスからの類推。',
    features: [['ドゥラ・エウロポスの「教会の家」は、もとは中庭を部屋が囲む、この町でふつうの日干し煉瓦の住宅で、232/233年ごろに建ち、屋根へ上がる階段があった。', 'comparative', 0], ['この類推により、家は日干し煉瓦と石の壁に平らな屋根とした。', 'comparative', -1], ['冬の寒い北の草原として、ナツメヤシを除き、水辺のポプラとスズカケノキ、果樹を置いた。', 'comparative', -1]],
    avoid: ['バビロニアのナツメヤシ園の景観を北へ持ち込まない。'], note: '麦畑の草原と、泉のまわりの木立。', src: ['duraChurch']};
  Object.assign(C.cyrenaica, {trees: [['juniper', 4, 2.2, 3.2], ['oak', 2.5, 1.8, 2.6], ['olive', 1.5, 1.9, 2.6]], grid: ['olive', 'juniper', 'oak'],
    ev: {period: '3世紀中葉（町に大きな被害を出した262年の地震の前後）', confidence: '低〜中：植生は確か（現在の植生による）。ふつうの家の形は確かめられていない。',
      features: [['緑の山（ジェベル・アフダル）は森におおわれ、年に約600 mmと、リビアでいちばん多く雨が降る。低木の林には、フェニキアビャクシン、マスティクス、ケルメスカシ、イナゴマメが生える。', 'attested', 0], ['キュレネではヤソン・マグヌスの家が知られ、いくつかの大きな邸宅は2世紀の第3四半期のもの。', 'attested', 1], ['キュレネは262年と365年の地震で大きな被害を受けた。', 'attested', 1], ['これにより、木はビャクシンと常緑のカシの類を主にし、栽培のオリーブを加えた。家は石灰岩の石積みに平らな屋根とした（推定）。', 'comparative', -1]],
      avoid: ['台地の上を砂丘として描かない。'], note: '赤土の台地に、ビャクシンと常緑のカシの低い林。', src: ['akhdar', 'cyreneW']}});
  C.africa.ev = {period: '3世紀中葉', confidence: '低〜中：町の構成は確か。家の造りは同じ属州のブッラ・レギアからの類推。',
    features: [['カルタゴの遺跡は、住宅地区、アントニヌスの浴場、ラ・マルガの貯水槽などからなる。', 'attested', 0], ['同じ属州のブッラ・レギアの家は、中庭を囲む地下の階をもち、暑さをしのいだ。丸天井には、底の抜けた瓶の形をした素焼きの筒が組み込まれている。', 'comparative', 1], ['プリニウスは、アフリカのナツメヤシの実は甘いがすぐに味が落ちると書いている。', 'attested', 2], ['これにより、家は石積みに漆喰、瓦の切妻ではなく平らな屋根とした。まわりは麦畑とオリーブ畑とした（推定）。', 'comparative', -1]],
    avoid: ['町のまわりを砂丘の砂漠として描かない。'], note: '麦畑とオリーブの丘。ナツメヤシはまばら。', src: ['carthageU', 'bulla', 'pliny13']};
  C.tripolitania.ev = {period: '3世紀中葉（セウェルス朝の造営ののち）', confidence: '低〜中：オリーブの栽培は確か。家の形は推定。',
    features: [['レプティス・マグナは肥えた農地に支えられ、まわりではオリーブの搾り場が数多く発掘されている。前46年には、年に約300万ポンドの油を税としてカエサルに納めた。', 'attested', 0], ['セプティミウス・セウェルス帝は、新しい広場と大きなバシリカを建て、港を造り直した。', 'attested', 0], ['これにより、まわりをオリーブ畑とし、海岸のオアシスとしてナツメヤシを残した。家は石積みの平らな屋根とした（推定）。', 'comparative', -1]],
    avoid: ['町のまわりを砂丘だけの砂漠として描かない。'], note: 'オリーブ畑とナツメヤシの海岸。', src: ['leptisW']};
  for (const k of Object.keys(C)) { const c = C[k]; if (c.base) { const b = C[c.base]; C[k] = {...b, ...c, ground: c.ground === null ? null : b.ground && {...b.ground, ...(c.groundMix || {})}, ev: c.ev || b.ev}; } C[k].key = k; }
  const BY = {};
  for (const [k, ids] of Object.entries(Z)) for (const id of ids.split(' ')) BY[id] = C[k];
  const of = zone => !zone || zone.indoor || zone.isSeaVoyage ? null : BY[zone.id] || null;
  const hash = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  window.MH_REGION = {
    classes: C, zones: BY, sources: S, of,
    // the colours of the walls and roofs of the board and of the country round it
    profile(zone, p) { const c = of(zone); return c && c.profile ? {...p, ...c.profile} : p; },
    // houses on the board with a pitched roof of tiles; 2 for the tall blocks of Rome
    tiled(zone) { const c = of(zone); return !c ? 0 : c.house === 'insula' ? 2 : c.house === 'tile' ? 1 : 0; },
    // the form of the houses on the board where it is neither tiled nor the common flat-roofed house
    gridHouse(zone) { const c = of(zone); return c && ['basalt', 'aksum', 'tower', 'hut'].includes(c.house) ? c.house : null; },
    // a tree of the region for a place on the board; forPalm asks whether a date palm may stand there (null keeps it)
    gridTree(zone, seed, forPalm) { const c = of(zone); if (!c || !c.grid) return null; if (forPalm && (c.palms === null || c.palms >= .3)) return null;
      return c.grid[Math.floor(hash(seed * 3.7 + zone.id.length) * c.grid.length) % c.grid.length]; }
  };
  // The evidence of each class is shown with the town's own evidence ("この街の景観と考古資料").
  if (typeof CITY_EVIDENCE !== 'undefined') for (const [k, ids] of Object.entries(Z)) { const c = C[k], e = c.ev; if (!e) continue;
    for (const id of ids.split(' ')) { if (CITY_EVIDENCE[id] || /_road_|^road_/.test(id)) continue;
      CITY_EVIDENCE[id] = {label: c.label, period: e.period, confidence: e.confidence, visualFeatures: e.features.map(f => ({description: f[0], evidence: f[1], source: f[2]})),
        avoidedFeatures: e.avoid, modelNote: e.note, sources: e.src.map(s => S[s]), regional: k}; } }
})();
