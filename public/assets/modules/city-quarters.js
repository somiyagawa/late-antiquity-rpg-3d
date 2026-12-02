
/* City quarters: the largest cities are walked as several connected maps.
 * A quarter is entered through a gate on the edge of the city map; the landmarks that
 * lie in that part of the ancient city have their entrances in the quarter.
 * Runs after the monument sites and before the learning dialogues and the field rules
 * (which then move every entrance, including the new quarter gates, to the map edges).
 */
const CITY_QUARTERS = (() => {
  const L1 = 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A1*.html';
  const L3 = 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A3*.html';
  const SRC = {
    strabo6: {title: 'ストラボン『地理書』17.1.6（LacusCurtius, Loeb訳）', url: L1},
    strabo8: {title: 'ストラボン『地理書』17.1.8（LacusCurtius, Loeb訳）', url: L1},
    strabo10: {title: 'ストラボン『地理書』17.1.10（LacusCurtius, Loeb訳と注44）', url: L1},
    ammianus: {title: 'アンミアヌス・マルケリヌス『歴史』22.16.15（LacusCurtius, Loeb訳）', url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Ammian/22*.html'},
    strabo31: {title: 'ストラボン『地理書』17.1.31–32（LacusCurtius, Loeb訳）', url: L3},
    strabo46: {title: 'ストラボン『地理書』17.1.46（LacusCurtius, Loeb訳）', url: L3},
    strabo48: {title: 'ストラボン『地理書』17.1.48（Hamilton & Falconer訳）', url: 'https://biblioteca.scriptorium.ro/strabo/the_geography_of_strabo/book_xvii/chapter_i/48'},
    strabo50: {title: 'ストラボン『地理書』17.1.50（LacusCurtius, Loeb訳）', url: L3},
    sphinx: {title: 'Wikipedia, Avenue of Sphinxes（全長約2.7 km、カルナクとルクソールを結ぶ）', url: 'https://en.wikipedia.org/wiki/Avenue_of_Sphinxes'},
    necropolis: {title: 'Wikipedia, Memphite Necropolis（西方砂漠の台地上、約30 km）', url: 'https://en.wikipedia.org/wiki/Memphite_Necropolis'},
    bel: {title: 'Wikipedia, Temple of Bel（32年奉献、列柱通りの東端）', url: 'https://en.wikipedia.org/wiki/Temple_of_Bel'},
    palmyra: {title: 'UNESCO World Heritage Centre, Site of Palmyra', url: 'https://whc.unesco.org/en/list/23'}
  };
  const SCOPE = '街区の分け方と位置関係は史料にもとづく模式です。家並み・街路・人物と会話は探索用の創作で、3世紀中葉の街路を実測どおりに復元したものではありません。';
  const OPP = {left: 'right', right: 'left', up: 'down', down: 'up'};
  const GATE = {up: '^', down: 'v', left: '<', right: '>'};
  const GATE_AT = {up: {x: 7, y: 0}, down: {x: 7, y: 10}, left: {x: 0, y: 5}, right: {x: 15, y: 5}};
  const STEP = {up: [0, 1], down: [0, -1], left: [1, 0], right: [-1, 0]};
  const report = {quarters: [], moved: [], people: [], records: []};
  let ready = false;

  // ------------------------------------------------------------ the quarters
  const QUARTERS = [
    {
      id: 'alexandria_q_rhakotis', city: 'alexandria', back: 'right', theme: 'alexandria', border: '#',
      title: 'アレクサンドリア — ラコティス（西の旧市街）', sub: '船渠の上手の古い市街と、運河の内側の聖域',
      gate: '西・旧市街ラコティス',
      hint: '西の旧市街ラコティス。南の門はセラペイオン、西の門はリビア海岸の道へ通じます。東の門から市の中心へ戻れます。',
      rects: [[1, 1, 2, 2, '#'], [4, 1, 2, 2, '#'], [10, 1, 2, 2, '#'], [13, 1, 2, 2, '#'], [1, 7, 2, 2, '#'], [4, 7, 2, 2, '#'], [10, 7, 2, 2, '#'], [13, 7, 2, 2, '#']],
      paint: [[3, 4, 'T'], [12, 4, 'T'], [9, 9, 'U'], [10, 9, 'U'], [2, 3, 'U'], [3, 3, 'U']],
      doors: [['v13_alex_serapeum', 'down'], ['road_libya_coast', 'left']],
      records: [
        ['rhakotis', 5, 3, 'ラコティスと呼ばれた所', 'ストラボン『地理書』17.1.6は、ラコティスを、いまはアレクサンドリア市のうち船渠の上手にあたる部分だと記す。ここでは、その西寄りの古い市街を、東の王宮地区と分けて一つの街区として歩く。家並みと街路の数は模式。', 'strabo6', '前1世紀末の記述'],
        ['canal', 10, 6, '運河の内側の聖域', 'ストラボン17.1.10によれば、運河の内側にサラピスの神殿（サラペイオン）と古い時代の聖域があり、運河の外へ出ると郊外のネクロポリス（死者の町）に至る。セラペイオンへの門はこの街区の南の縁に置いた。丘の高さや神域の範囲は再現していない。', 'strabo10', '前1世紀末の記述'],
        ['street', 3, 9, '縦に長い大通り', 'ストラボン17.1.10は、縦に長く延びる広い大通りが、ネクロポリスから体育場（ギュムナシオン）の脇を通ってカノーボス門まで続くと書く。LacusCurtius版の注はカノーボス門を東端の「太陽の門」とし、西に「月の門」を置く。西の門（リビア海岸の道）はネクロポリスの側にあたる。', 'strabo10', '前1世紀末の記述']
      ],
      people: [
        ['rhakotis_lamp', 'ラコティスの灯火売り ネフェロス', 'egyptian_priest', [9, 3], 'ここはラコティス、港の船渠の上手の古い街だよ。セラペイオンへ参る人に、灯火を売っている。', [
          ['ラコティスとは？', '地理学者のストラボンは、ラコティスを「いまは船渠の上手にあたる市の一部」と書いたそうだ。王宮の並ぶ東の地区とは、だいぶ趣が違うだろう。'],
          ['セラペイオンはどこに？', '南の門から上がっていく。ストラボンによれば、運河の内側にサラピスの神殿と古い聖域があって、運河の外へ出ると死者の町ネクロポリスだ。'],
          ['西の門の先は？', '西の門を出れば、ネクロポリスの側を通ってリビアの海岸の道だ。この長い大通りは、反対の東の端でカノーボス門に至る。']]],
        ['rhakotis_market', '市場の女 タビス', 'oasis_healer', [5, 6], '豆と玉ねぎ、それに干し魚。今日は港から荷がよく入ったのよ。', [
          ['東へ行くには？', '大通りを東の門へ。市の真ん中を抜けて、さらに東へ行けば王宮の地区よ。'],
          ['この街区の暮らしは？', '朝は港へ、昼は市場、夕方は神殿へ参る人で混むの。……といっても、これは私の毎日の話よ。']]]
      ]
    },
    {
      id: 'alexandria_q_brucheion', city: 'alexandria', back: 'left', theme: 'alexandria', border: '#',
      title: 'アレクサンドリア — ブルケイオン（王宮地区）', sub: '王宮・ムーセイオン・大図書館の街区',
      gate: '東・王宮地区（ブルケイオン）',
      hint: '東の王宮地区ブルケイオン。北の門はムーセイオン、東の門は大図書館、南の門は書物商の小路へ。西の門から市の中心へ戻れます。',
      rects: [[3, 3, 2, 2, '#'], [10, 3, 2, 2, '#'], [3, 6, 2, 2, '#'], [10, 6, 2, 2, '#']],
      paint: [[1, 1, 'G'], [2, 1, 'G'], [1, 2, 'G'], [2, 2, 'G'], [13, 1, 'G'], [14, 1, 'G'], [14, 2, 'G'], [1, 8, 'G'], [2, 8, 'G'], [1, 9, 'G'], [2, 9, 'G'], [14, 8, 'G'], [13, 9, 'G'], [14, 9, 'G'], [4, 1, 'T'], [10, 1, 'T'], [4, 9, 'T'], [10, 9, 'T']],
      doors: [['alexandria_mouseion', 'up'], ['library_alexandria', 'right'], ['v13_alex_bookmarket', 'down']],
      records: [
        ['palaces', 5, 2, '市の三分の一を占める王宮', 'ストラボン『地理書』17.1.8は、王宮（バシレイア）が市の周囲全体の四分の一、あるいは三分の一にも及ぶと記す。ムーセイオンも王宮の一部であった。この街区の広さと建物の数は縮約した模式。', 'strabo8', '前1世紀末の記述'],
        ['aurelian', 12, 8, 'この街区の行く末', 'アンミアヌス・マルケリヌス22.16.15は、アウレリアヌス帝の時代、市民の争いが死者を出す戦いとなり、アレクサンドリアはブルケイオンと呼ばれた地区の大部分を失ったと記す（272年頃）。アッダーの歩く3世紀中葉には、まだこの地区は失われていない。', 'ammianus', '4世紀後半の記述（272年頃の出来事）']
      ],
      people: [
        ['brucheion_copyist', 'ムーセイオン近くの写字生 エピマコス', 'greek_philosopher', [9, 2], '王宮の地区へようこそ。ムーセイオンの学者たちに頼まれて、書き写しをしている。', [
          ['王宮の地区はどのくらい広い？', 'ストラボンは、王宮が市の周囲の四分の一、いや三分の一にも及ぶと書いた。ムーセイオンも、その王宮の一部なんだ。'],
          ['ここからどこへ行ける？', '北の門がムーセイオン、東の門が大図書館。南の門の先は書物商の小路だ。西の門を出れば、市の中心に戻る。'],
          ['書き写しは大変？', '一字でも違えば、その写しから写す人がみな同じ誤りを受け継ぐ。だから読み合わせは欠かせない。']]],
        ['brucheion_gardener', '王宮の庭師 タイシス', 'oasis_healer', [12, 2], '庭の水やりの最中なの。日が高くなる前に終わらせたくて。', [
          ['この庭は昔から？', 'さあ、私が来る前からあるわ。木や花壇の並びは、このゲームの想像だと思っておいてね。'],
          ['学者たちはよく来る？', '散歩道を歩きながら議論している人たちなら、毎日見かけるわ。']]]
      ]
    },
    {
      id: 'thebes_q_karnak', city: 'thebes', back: 'down', theme: 'egypt', border: 'R',
      title: 'テーベ — カルナク（北の神域）', sub: 'スフィンクスの参道の北端と、アメンの大神域',
      gate: '北・カルナクの神域',
      hint: '北の神域カルナク。スフィンクスの参道は北端でコンス神殿の門に至り、その北にアメンの大神域があります。北の二つの門はコンス神殿とアメン大神殿（西向きの第一塔門）へ、東の門は神域の読解室へ。南の門（参道）からルクソールへ戻れます。',
      rects: [[1, 1, 3, 1, 'G'], [1, 2, 2, 1, 'G'], [12, 1, 3, 1, 'G'], [13, 2, 2, 1, 'G'], [3, 3, 2, 2, '#'], [10, 3, 2, 2, '#'], [1, 9, 2, 1, 'G'], [13, 9, 2, 1, 'G']],
      paint: [[6, 6, 'F'], [8, 6, 'F'], [6, 8, 'F'], [8, 8, 'F'], [2, 7, 'T'], [3, 7, 'T'], [12, 7, 'T'], [13, 7, 'T']],
      doors: [['karnak_amun', 'up'], ['temple_karnak_khonsu', 'up'], ['temple_thebes', 'right']],
      records: [
        ['villages', 4, 8, '村の集まりとなったテーベ', 'ストラボン『地理書』17.1.46は、テーベ（ディオスポリス）がいまは村の集まりにすぎず、一部は都のあったアラビア側（東岸）に、一部は川の向こう側にある、と記す。南のルクソールと北のカルナクを別の地図に分けたのは、この散らばった景観を歩くためである。', 'strabo46', '前1世紀末の記述'],
        ['avenue', 10, 8, 'スフィンクスの参道', '全長約2.7 kmの参道が、カルナク神殿とルクソール神殿を結ぶ。建設は新王国に始まり、第30王朝ネクタネボ1世の治世に完成した。ここでは参道を数マスに縮めている。3世紀中葉の参道の保存状態は確定しない。', 'sphinx', '新王国〜第30王朝の造営']
      ],
      people: [
        ['karnak_guide', '参道の案内人 パミン', 'egyptian_priest', [9, 4], '北の神域カルナクへようこそ。南のルクソールからは、スフィンクスの並ぶ参道でつながっている。', [
          ['テーベは大きな都？', '昔の地理学者ストラボンは、テーベはいまは村の集まりにすぎず、都のあった東岸と、川の向こうの西岸に分かれている、と書いたそうだ。'],
          ['参道はどれほど長い？', 'カルナクとルクソールの二つの神殿を結んで、ざっと2.7キロメートル。ここではずっと縮めて歩いている。'],
          ['神殿へはどの門から？', '参道は北の端でコンス神殿の門に着く。アメン大神殿はその北で、正面の塔門は西のナイルを向いている。どちらも北の門からだ。東の門は神域の読解室だよ。']]],
        ['karnak_farmer', '畑の番人 ネフェルティ', 'oasis_healer', [12, 2], '神域のまわりにも畑があるの。水が引いたら種まきよ。', [
          ['何を育てている？', '小麦と亜麻。どの畑に何を播くかは、その年の水の引き方しだいね。'],
          ['参道を歩く人は多い？', '祭りの日はね。ふだんは、私たちのような近くの者が通るくらいよ。']]]
      ]
    },
    {
      id: 'elephantine_q_syene', city: 'elephantine', back: 'left', theme: 'egypt_delta', border: 'R',
      title: 'エレファンティネ — 対岸のシエネ', sub: '島の東の対岸、急湍への道の起点',
      gate: '東岸・シエネの町',
      hint: '島の東の対岸の町シエネ。南の門は第一急湍の脇の道（フィラエ方面）、北の門はテーベへのナイル街道です。西の渡し場から島へ戻れます。',
      rects: [[0, 0, 3, 11, '~'], [3, 1, 1, 4, 'U'], [3, 6, 1, 4, 'U'], [5, 2, 2, 2, '#'], [10, 1, 2, 2, '#'], [5, 7, 2, 2, '#'], [10, 6, 2, 2, '#']],
      paint: [[1, 5, '='], [2, 5, '='], [11, 4, 'R'], [13, 7, 'R'], [14, 1, 'R']],
      doors: [['road_cataract', 'down'], ['road_thebes_aswan', 'up']],
      records: [
        ['border', 4, 3, 'エチオピアとの境の町', 'ストラボン『地理書』17.1.48は、シエネをエチオピアとエジプトの境にある町とし、エレファンティネはシエネの前、半スタディオンの距離にあるナイルの中の島だと記す。島と対岸の町を二つの地図に分けて歩く。川幅は縮めている。', 'strabo48', '前1世紀末の記述'],
        ['well', 12, 3, '夏至を示す井戸', 'ストラボン17.1.48によれば、シエネには夏至を示す井戸がある。この地は回帰線の下にあり、正午には日時計の棒が影を落とさないからである。同じ節は、ここにローマのコホルス（歩兵隊）三つが守りとして置かれていると書く。これはストラボンの時代の配置で、3世紀中葉の駐屯の規模は確定しない。', 'strabo48', '前1世紀末の記述'],
        ['wagon', 9, 9, '車で行く平らな野', 'ストラボン17.1.50は「わたしたちはシエネからフィラエへ、きわめて平らな野を通って車で行った」と書く。南の門から出る第一急湍の脇の道は、この記述にもとづいてシエネを起点にした。', 'strabo50', '前1世紀末の記述']
      ],
      people: [
        ['syene_ferry', 'シエネの渡し守 タシェリト', 'oasis_healer', [4, 6], '島から渡ってきたね。ここは東岸の町シエネだよ。', [
          ['シエネとは？', 'ストラボンは、シエネをエジプトとエチオピアの境の町と書いた。エレファンティネはその前、半スタディオンほどの川の中の島だって。'],
          ['ここに兵はいる？', 'ストラボンの時代には、ローマの歩兵隊が三つ、守りに置かれていたそうだ。今どれだけいるかは、渡し守の私にはわからないよ。'],
          ['フィラエへは？', '南の門から、急湍の脇の道を行くの。ストラボンは、シエネからフィラエまで、ひどく平らな野を車で行ったと書いているよ。']]],
        ['syene_well', '井戸の番人 ハルシエシス', 'egyptian_priest', [13, 4], '夏至の日には、昼に井戸を覗きに来るといい。', [
          ['なぜ夏至に？', 'ストラボンによれば、この辺りは回帰線の下にあるので、夏至の正午には日時計の棒が影を落とさない。井戸がそれを示すというんだ。'],
          ['ほかの日は？', 'ほかの日は、ただの井戸さ。水を汲みに来る人のほうが多いよ。']]]
      ]
    },
    {
      id: 'memphis_q_west', city: 'memphis', back: 'right', theme: 'egypt_temple', border: 'R',
      title: 'メンフィス — 西の砂漠の縁', sub: '耕地が尽き、墓域の台地へ上る所',
      gate: '西・砂漠の縁（サッカラ方面）',
      hint: 'メンフィスの西、耕地と砂漠の境。西の門はサッカラの階段ピラミッド、南の門はファイユームの水路街道へ。東の門から市街へ戻れます。',
      rects: [[1, 1, 4, 3, 'U'], [1, 6, 3, 4, 'U'], [10, 1, 5, 1, 'G'], [11, 2, 4, 1, 'G'], [13, 7, 2, 3, 'G'], [10, 6, 2, 2, '#'], [11, 3, 2, 1, '#']],
      paint: [[3, 2, 'R'], [2, 7, 'R'], [4, 1, 'U']],
      doors: [['saqqara_court', 'left'], ['road_fayum', 'down']],
      records: [
        ['plateau', 5, 3, '西の台地の墓域', 'メンフィスの墓域（ギーザ、アブシール、サッカラ、ダハシュールなどのピラミッドの野）は、メンフィスの近く、西方砂漠の台地の上に約30 kmにわたって連なる。この街区は、耕地が尽きて台地へ上る境を縮めて表した。', 'necropolis', '古王国以降の墓域'],
        ['sand', 5, 8, '砂の多い場所', 'ストラボン『地理書』17.1.32は、メンフィスにもサラピスの神殿（サラペイオン）があり、そこは風で砂丘が積もるほど砂の多い場所だと記す。砂の広がりはこの記述にもとづく演出。', 'strabo31', '前1世紀末の記述']
      ],
      people: [
        ['memphis_donkey', 'サッカラ道の驢馬引き オンノフリス', 'egyptian_priest', [9, 4], '西の台地へ上るなら、驢馬を貸すよ。砂の道は足をとられるからね。', [
          ['西の台地には何が？', 'メンフィスの墓域さ。ギーザからダハシュールまで、西の砂漠の台地に、ピラミッドと墓が30キロメートルほど連なっている。'],
          ['砂は深い？', 'ストラボンは、メンフィスのサラピス神殿が、風で砂丘が積もるほど砂の多い場所にある、と書いたそうだ。'],
          ['ファイユームへは？', '南の門から、水路沿いの道を行けばいい。']]],
        ['memphis_basket', '籠編みの女 タメリト', 'oasis_healer', [12, 8], '葦で籠を編んでいるの。市の方へ持っていけば、もう少しいい値で売れるわ。', [
          ['市はどちら？', '東の門を抜ければ、メンフィスの市街よ。ストラボンがヘファイストス（プタハ）の神殿と呼んだ大きな神殿もあちら。'],
          ['籠は何に使う？', '穀物も、魚も、市場の品は何でも籠で運ぶのよ。']]]
      ]
    },
    {
      id: 'palmyra_q_bel', city: 'palmyra', back: 'left', theme: 'desert', border: 'R',
      title: 'パルミラ — ベール神殿の地区（東端）', sub: '列柱通りの東の端と、ベールの大神域',
      gate: '東・ベール神殿の地区',
      hint: '列柱通りの東の端。東の二つの門はベール神殿（西に入口のある神域）とクテシフォンへの東の街道へ、北の門は北西へ延びる列柱通りへ。西の門から市の中心へ戻れます。',
      rects: [[1, 4, 14, 1, 'S'], [1, 6, 14, 1, 'S'], [3, 2, 2, 2, '#'], [10, 2, 2, 2, '#'], [3, 7, 2, 2, '#'], [10, 7, 2, 2, '#'], [1, 1, 2, 1, 'U'], [12, 9, 2, 1, 'U']],
      paint: [[6, 1, 'U'], [8, 1, 'U'], [13, 8, 'U']],
      doors: [['palmyra_bel_court', 'right'], ['v15_euphrates_path', 'right'], ['district_palmyra_colonnade', 'up']],
      records: [
        ['bel', 13, 3, '列柱通りの東端の神殿', 'ベール神殿は32年に奉献され、パルミラの大列柱通りの東端に合わせて置かれた。境内の中庭はおよそ200×200 mある。神域の入口は西側にあり、この街区では神殿への門を東の縁に置いた。', 'bel', '1世紀前半の奉献'],
        ['street', 2, 8, '町の軸となる列柱通り', 'ユネスコの記載によれば、長さ1100 mの壮麗な列柱通りが町の記念碑的な軸をなし、町へ入る記念門の彫刻はパルミラ美術の傑出した例とされる。パルミラの美術と建築の盛期は1〜2世紀。列柱通りは東端から北西へ延び、この街区では北の門から入れる。', 'palmyra', '1〜2世紀の造営']
      ],
      people: [
        ['palmyra_cameleer', '隊商の駱駝引き マリク', 'palmyra_noble', [9, 3], 'ベール神殿の前で、荷を下ろしたところだ。', [
          ['ベール神殿とは？', '32年に奉献された神殿で、列柱通りの東の端に合わせて建っている。境内はおよそ200メートル四方あるぞ。'],
          ['列柱通りは？', '長さ1100メートルの列柱の大通りが、この町の軸だ。ここから北西へ延びている。北の門から入れる。'],
          ['東への道は？', '東の門から、ユーフラテスを経てクテシフォンへ向かう街道に出られる。']]],
        ['palmyra_weaver', '織り手 アマト', 'oasis_healer', [5, 8], '染めた糸を干しているの。', [
          ['きれいな色ですね', 'ありがとう。風の強い日は砂がつくから、早めに取り込むのよ。'],
          ['この辺りは賑やか？', '神殿へ参る人と、隊商の人で、朝から晩まで人が絶えないわ。']]]
      ]
    }
  ];
  // the harbour district takes the sea-voyage quay of Alexandria
  const EXTRA_MOVES = [['alexandria', 'district_alexandria_harbour', 'v15_med_ship', 'up']];
  // entrances that stay in the main map but belong on a particular edge
  const SIDE_FIXES = [['thebes', 'v13_thebes_west', 'left'], ['alexandria', 'district_alexandria_harbour', 'up']];

  // ------------------------------------------------------------ helpers
  const Z = id => OVERWORLD_ZONES[id] || INTERIOR_ZONES[id];
  const allZones = () => [...Object.values(OVERWORLD_ZONES), ...Object.values(INTERIOR_ZONES)];
  function rows(def) {
    const g = Array.from({length: GRID_H}, (_, y) => Array.from({length: GRID_W}, (_, x) => (x === 0 || y === 0 || x === GRID_W - 1 || y === GRID_H - 1) ? def.border : '.'));
    const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < GRID_W && y < GRID_H) g[y][x] = c; };
    for (const [x, y, w, h, c] of def.rects || []) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(x + i, y + j, c);
    for (let x = 1; x < GRID_W - 1; x++) set(x, 5, ':');
    for (let y = 1; y < GRID_H - 1; y++) set(7, y, ':');
    for (const [x, y, c] of def.paint || []) set(x, y, c);
    const gp = GATE_AT[def.back]; set(gp.x, gp.y, GATE[def.back]);
    return g.map(r => r.join(''));
  }
  const walkable = (z, x, y) => x >= 0 && y >= 0 && x < GRID_W && y < GRID_H && !isBlockedTile(z, x, y) && !'^v<>'.includes(z.grid[y][x]);
  // an inner, walkable tile near the middle of one side; the field rules later move the doorway to that edge
  function placeholder(z, side, taken) {
    const busy = new Set(taken);
    for (const o of [...(z.npcs || []), ...(z.landmarks || []), ...(z.districtDoors || []), ...(z.specialDoors || []), z.innDoor, z.houseDoor].filter(Boolean)) busy.add(o.x + ',' + o.y);
    const mid = GATE_AT[side];
    let best = null, bd = 1e9;
    for (let y = 2; y < GRID_H - 2; y++) for (let x = 2; x < GRID_W - 2; x++) {
      if (!walkable(z, x, y) || busy.has(x + ',' + y)) continue;
      const d = Math.abs(x - mid.x) + Math.abs(y - mid.y); if (d < bd) { bd = d; best = {x, y}; }
    }
    if (!best) throw Error('no free tile for a doorway in ' + z.id);
    taken.push(best.x + ',' + best.y);
    return best;
  }
  // send every way back from `t` (and anything that arrived on the old doorway) to the new map
  function relink(t, fromId, toId, at, ox, oy) {
    for (const ex of Object.values(t.exits || {})) if (ex && ex.target === fromId) Object.assign(ex, {target: toId, x: at.x, y: at.y});
    for (const d of [...(t.districtDoors || []), ...(t.specialDoors || [])]) if (d.target === fromId) { d.target = toId; d.spawn = {x: at.x, y: at.y}; }
    if (t.indoor && (!t.parentZone || t.parentZone === fromId)) t.parentZone = toId;
    for (const o of allZones()) for (const ex of Object.values(o.exits || {}))
      if (ex && ex.target === fromId && ex.x === ox && ex.y === oy) Object.assign(ex, {target: toId, x: at.x, y: at.y});
  }
  function moveDoor(from, to, target, side, taken) {
    for (const kind of ['districtDoors', 'specialDoors']) {
      const list = from[kind] || [], i = list.findIndex(d => d.target === target);
      if (i < 0) continue;
      const d = list.splice(i, 1)[0], ox = d.x, oy = d.y, at = placeholder(to, side, taken);
      Object.assign(d, {x: at.x, y: at.y, edgeSide: side}); delete d.edgeGate;
      (to[kind] ||= []).push(d);
      const t = Z(target); if (t) relink(t, from.id, to.id, at, ox, oy);
      report.moved.push(from.id + '→' + to.id + ':' + target);
      return d;
    }
    throw Error('no doorway ' + from.id + '→' + target);
  }

  function build(def) {
    const city = OVERWORLD_ZONES[def.city]; if (!city) throw Error('missing city ' + def.city);
    const z = makeRegionZone(def.id, def.title, def.sub, rows(def), def.theme || city.theme);
    Object.assign(z, {parentCity: def.city, cityNodeId: city.cityNodeId || def.city, isDistrict: true, cityQuarter: true, battleBg: city.battleBg || 'egypt',
      badgeType: '街区・歩いて巡る', archaeologyCaption: '同じ都市の別の街区 · 位置関係は史料にもとづく模式図', archaeologyRevision: 3,
      hint: def.hint + SCOPE, localMap: {revision: 16, northUp: true, note: def.sub, limit: SCOPE, features: []}, districtDoors: [], specialDoors: []});
    OVERWORLD_ZONES[def.id] = z;
    // the way between the city and the quarter
    const g = GATE_AT[def.back], arrive = {x: g.x + STEP[def.back][0], y: g.y + STEP[def.back][1]};
    const cityTaken = [], at = placeholder(city, OPP[def.back], cityTaken);
    (city.districtDoors ||= []).push({x: at.x, y: at.y, target: z.id, title: def.gate, label: def.gate + 'へ歩く', spawn: arrive, edgeSide: OPP[def.back], cityQuarterGate: true});
    z.exits[def.back] = {target: city.id, x: at.x, y: at.y};
    // records and people first, so that doorways keep clear of them
    for (const [key, x, y, title, desc, src, period] of def.records) {
      regionRecord(z, z.id + '_' + key, x, y, title, desc, SRC[src], period, 'archive');
      z.localMap.features.push(title); report.records.push(z.id + '_' + key);
    }
    for (const [key, name, sprite, pos, opening, choices] of def.people) {
      const n = regionPerson(z, 'npc_q_' + key, name, sprite, pos, opening, choices);
      n.quarterResident = true; report.people.push(n.id);
    }
    const taken = [];
    for (const [target, side] of def.doors) moveDoor(city, z, target, side, taken);
    report.quarters.push(z.id);
    return z;
  }

  // The library guide walks the player to the library door; once that door is in the palace quarter,
  // send the walk to the quarter gate instead.
  function installLibraryRoute() {
    document.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('[data-library-action="route"]');
      if (!b || state.zoneId !== 'alexandria') return;
      const alex = OVERWORLD_ZONES.alexandria;
      if ((alex.specialDoors || []).some(d => d.target === 'library_alexandria')) return;
      const gate = (alex.districtDoors || []).find(d => d.target === 'alexandria_q_brucheion'); if (!gate) return;
      e.preventDefault(); e.stopImmediatePropagation();
      closeReader(false); state.currentTab = 'field'; switchTab('field');
      if (typeof showToast === 'function') showToast('大図書館は東の王宮地区（ブルケイオン）にあります。東の門へ向かいます。');
      walkTowardTile(gate.x, gate.y);
    }, true);
  }
  // A temple or library doorway inside a quarter opens the city's room and returns to the quarter.
  function installInteriorDoors() {
    const previous = enterInterior;
    enterInterior = function (kind, cityId) {
      const q = cityId && OVERWORLD_ZONES[cityId];
      if (!q || !q.cityQuarter) return previous.apply(this, arguments);
      // come back out beside the doorway, on the side facing the quarter
      let bx = state.px, by = state.py;
      for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        const x = state.px + dx, y = state.py + dy;
        if (x > 0 && y > 0 && x < GRID_W - 1 && y < GRID_H - 1 && archaeologicalSafePosition(q, x, y)) { bx = x; by = y; break; }
      }
      const from = {cityId: q.id, x: bx, y: by, dir: state.pDir};
      const r = previous.call(this, kind, q.parentCity);
      const room = INTERIOR_ZONES[kind + '_' + q.parentCity];
      if (room && state.zoneId === room.id) {
        state.interiorReturn = interiorReturnPoint(room, from);
        const p = state.interiorReturn; room.exits.down = {target: p.cityId, x: p.x, y: p.y};
      }
      return r;
    };
  }

  function init() {
    if (ready) return; ready = true;
    for (const def of QUARTERS) build(def);
    for (const [cityId, toId, target, side] of EXTRA_MOVES) moveDoor(OVERWORLD_ZONES[cityId], OVERWORLD_ZONES[toId], target, side, []);
    for (const [cityId, target, side] of SIDE_FIXES) { const d = (OVERWORLD_ZONES[cityId].districtDoors || []).find(dd => dd.target === target); if (d) d.edgeSide = side; }
    // The Nile road north now starts from Syene on the east bank; the island keeps only its ferry.
    const ele = OVERWORLD_ZONES.elephantine;
    if (ele.exits.up && ele.exits.up.target === 'road_thebes_aswan') {
      delete ele.exits.up;
      for (let x = 0; x < GRID_W; x++) if (ele.grid[0][x] === '^') ele.grid[0] = ele.grid[0].slice(0, x) + '~' + ele.grid[0].slice(x + 1);
    }
    installLibraryRoute(); installInteriorDoors();
    window.CITY_QUARTERS_REPORT = report;
  }
  return {init, QUARTERS, SRC, report};
})();
function initCityQuartersWorld() { CITY_QUARTERS.init(); }

