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
