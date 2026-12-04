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
      talk: [['pilgrim', 'オシリスの祭りに来た巡礼 タイス', 'pattig', [10, 7], 'オシリスさまはこの地に眠っておられる。だからみんな、一度はアビュドスに来たいと願うのよ。',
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
    Object.assign(aby.B, {arch3d: null, customScene: 'osireion', interiorKind: 'tomb', exits: {left: {target: 'abydos_seti', x: 13, y: 5}}});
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
