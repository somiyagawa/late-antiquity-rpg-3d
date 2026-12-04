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
