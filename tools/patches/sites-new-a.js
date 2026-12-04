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
      talk: [['trader', '河港の商人 カリクセネ', 'pattig', [9, 7], 'ここからサイスへも、海へも、船が出る。昔はギリシア人の船は、みんなここに着かなければならなかったのよ。',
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
      talk: [['priestess', '女神の歌い手 タシェリトミン', 'pattig', [10, 7], 'レピトさまは獅子の女神。怒らせると恐ろしいけれど、守ってくださる時は誰よりも強いの。',
        [['ミン神のこと', 'ミンさまは実りの神。対岸のパノポリスの神さまでもあるのよ。'], ['柱の顔のこと', '柱の上のお顔はハトホルさま。音楽と喜びの女神よ。'], bye('女神さまのご加護を。')]]],
      inner: {id: 'athribis_hall', title: 'アトリビスのレピト神殿 — 列柱室', sub: 'ハトホル柱の広間', columnH: 3.6, badge: 'レピト神殿の内部', camPitch: .9,
        doorTitle: '神殿の正面', doorLabel: '列柱室へ進む', hint: '列柱室の奥へ。手前の出口から神殿の前へ戻れます。',
        rows: hallRows(grid6x4(), [[7, 1, 'N']]),
        lores: [['blocks', 2, 5, 'stoneblock', '崩れた石を持ち上げる', '神殿の多くの石は崩れ落ちていたが、テュービンゲン大学の調査団は最大34トンの石約400個を持ち上げ、元の位置を確かめた。この広間の柱と壁の高さは推定である。', NS.athTue, '2012〜19年の調査']],
        props: [[1, 9, 'lamp', '灯明'], [14, 9, 'lamp', '灯明']]}});
