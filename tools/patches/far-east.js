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
