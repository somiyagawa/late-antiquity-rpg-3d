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
