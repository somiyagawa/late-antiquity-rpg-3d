
/* V20: Pappos, the travel companion chosen from Mani, takes part in the journey.
 * - Talk: 「この土地をどう見る？」 gives a view of the current region in the companion's own field
 *   (red: people and faith, blue: thought, green: nature and craft), with a 〔史料〕 note;
 *   「次はどこへ向かおう？」 sums up the next city, the letters in the bag and what is left here.
 * - Arrival: the first time the party enters a region, Pappos says one line.
 * - Debate: once per debate, 「パッポスに相談」 (red: HP +20 / SP +10, blue: removes one wrong choice,
 *   green: opens the hint without SP).
 * Companions and their words are invented; the notes give the historical facts and sources.
 */
const PAPPOS_COMPANION = (() => {
  'use strict';
  const w = (t, label) => ({title: 'Wikipedia, ' + (label || t.replace(/_/g, ' ')), url: 'https://en.wikipedia.org/wiki/' + t});
  const SRC = {
    nehardea: w('Nehardea'), cmc: w('Cologne_Mani-Codex', 'Cologne Mani-Codex'), skz: w('Shapur_I%27s_inscription_at_the_Ka%27ba-ye_Zartosht', 'Shapur I’s inscription at the Ka’ba-ye Zartosht'),
    bandkaisar: w('Band-e_Kaisar'), addai: w('Doctrine_of_Addai'), abgar: w('Abgar_V'), bardaisan: w('Bardaisan'), dura: w('Dura-Europos'),
    palmyra: w('Palmyra'), numenius: w('Numenius_of_Apamea'), purple: w('Tyrian_purple'), hexapla: w('Hexapla'), origen: w('Origen'), deadsea: w('Dead_Sea'),
    alexandria: w('Alexandria'), mouseion: w('Mouseion'), pharos: w('Lighthouse_of_Alexandria'), cassius: w('Avidius_Cassius'), pelusium: w('Pelusium'), papyrus: w('Papyrus'),
    portraits: w('Fayum_mummy_portraits'), apis: w('Apis_(deity)', 'Apis (deity)'), faiyum: w('Faiyum_Oasis'), antony: w('Anthony_the_Great'), plotinus: w('Plotinus'), akhmim: w('Akhmim'),
    philae: w('Philae'), eratosthenes: w('Eratosthenes'), nilometer: w('Nilometer'), periplus: w('Periplus_of_the_Erythraean_Sea'), porphyrites: w('Mons_Porphyrites'),
    kellis: w('Kellis'), siwa: w('Siwa_Oasis'), qanat: w('Qanat'), pionius: w('Martyrdom_of_Pionius'), epictetus: w('Epictetus'), galen: w('Galen'),
    plague: w('Plague_of_Cyprian'), tertullian: w('Tertullian'), silphium: w('Silphium'), kandake: w('Kandake'), kephalaia: w('Kephalaia'), meroe: w('Meroë')
  };
  const LABEL = {persia: 'メソポタミア', frontier: '国境の町々', syria: 'シリア', palestine: 'フェニキアとパレスティナ', alexandria: 'アレクサンドリア', delta: 'ナイル・デルタ',
    nome: '中部エジプト', thebaid: 'テーバイス', south: '南の国境', redsea: '紅海の道', desert: '西方砂漠のオアシス', anatolia: '小アジア', africa: '北アフリカ', kush: 'ヌビアとアクスム'};
  // [reply, title, period, note, sources]
  const VIEW = {
    red: {
      persia: ['この土地では、ユダヤの学者も、キリスト教徒も、ゾロアスターの祭司も、同じ市場で顔を合わせる。マニさまが育ったのも、こういう信仰の混じり合う土地だった。違う信仰の人とも、まず挨拶から始めたいね。', 'メソポタミアの諸宗教', '3世紀', 'サーサーン朝のメソポタミアには、ネハルデアなどのユダヤ人学塾、キリスト教の共同体、ゾロアスター教の祭司団が並び立っていた。マニ（216〜274/277年）は、この地のエルカサイ派という洗礼教団の中で育った（ケルン・マニ写本）。', ['nehardea', 'cmc']],
      frontier: ['エデッサには、昔の王がイエスに手紙を書いて、返事をもらったという話が伝わっている。使徒アッダイがこの町に教えを伝えたとも言われる。言葉を運ぶ旅は、ずっと昔から続いているんだね。', 'アブガル王と使徒アッダイ', '伝承は4世紀初めまでに記録', 'エウセビオス『教会史』1.13（4世紀初め）は、エデッサの王アブガルとイエスの往復書簡、使徒タダイ（シリア語でアッダイ）の派遣を伝える。5世紀ごろの『アッダイの教え』はこの伝承を物語にまとめた。史実とは考えられていない。', ['abgar', 'addai']],
      syria: ['パルミラの隊商は、砂漠を越えて東から絹や香料を運んでくる。隊を無事に導いた隊長は、柱の上に像を立てて讃えられるそうだ。旅人を守る人が尊ばれる町なんだね。', 'パルミラの隊商', '1〜3世紀', 'パルミラの列柱道路の柱には、隊商を率いた隊長を讃える像の台座と碑文が残る。137年には、町に入る品にかかる税の額をギリシア語とパルミラ・アラム語で刻んだ税表が立てられた。', ['palmyra']],
      palestine: ['テュロスの紫は王の色だ。でも染め場で働く人は、一日じゅう貝の強い匂いの中にいる。華やかな色の陰にある暮らしも、見ておきたいね。', 'テュロスの紫', '前2千年紀〜ローマ期', 'テュロスの紫は、アクキガイ科の巻貝の分泌腺から取る染料で、わずかな量を得るのに大量の貝を必要とした。染め場のひどい臭いは古代の著述家も書き残している。', ['purple']],
      alexandria: ['アレクサンドリアには、ギリシア人もユダヤ人もエジプト人も住んでいる。言葉は違っても、同じ港で同じパンを食べている。だからこそ、争いが起きた時の傷は深いんだ。', '多くの民の町', '38年／215年', 'アレクサンドリアでは、38年にギリシア系住民とユダヤ人の衝突が起こり、哲学者フィロンがその経緯を書き残した。215年にはカラカラ帝が町の若者を虐殺した。', ['alexandria']],
      delta: ['デルタの湿地には、牛を飼って暮らす人たちがいる。町の人は怖がるけれど、湿地の暮らしは厳しい。昔、ローマに反乱を起こしたこともあったそうだ。', 'ブーコロイの反乱', '171〜172年ごろ', '171/172年ごろ、デルタの湿地の「ブーコロイ（牛飼い）」が祭司イシドロスに率いられて反乱を起こし、シリア総督アウィディウス・カッシウスが鎮圧した（カッシウス・ディオ『ローマ史』72.4）。', ['cassius']],
      nome: ['ファイユームでは、亡くなった人の顔を板に描いて、ミイラの顔の上に重ねる。家族はその顔を見て、別れを告げたんだろうね。', 'ファイユームの肖像画', '1〜3世紀', '1〜3世紀のエジプトでは、故人の肖像を板に蜜蝋画やテンペラで描き、ミイラの顔の部分に巻き込んだ。ファイユームから多く出土したため「ファイユームの肖像画」と呼ばれる。', ['portraits']],
      thebaid: ['この辺りでは、町を離れて砂漠の中で祈る人が出始めている。ひとりで祈る人も、やがて仲間と一緒に暮らすようになるのかもしれないね。', '砂漠の修行者', '270年ごろ〜', 'アントニオス（251ごろ〜356年）は270年ごろに財産を手放して修行生活に入り、のちに砂漠へ退いた。〔後の歴史〕320年代にはパコミオスが上エジプトで共同生活の修道院を始めた。', ['antony']],
      south: ['フィラエの島のイシスの神殿には、南のメロエの人たちもお参りに来る。国境の島が、二つの国の人の祈りの場になっているんだ。', 'フィラエの巡礼', 'ローマ期', 'フィラエのイシス神殿には、ローマ期にもメロエ王国の使節や巡礼が訪れ、メロエ文字の落書きを残した。', ['philae']],
      redsea: ['紅海の港には、インドの商人もアラビアの船乗りもやって来る。遠い国の人と取引するには、言葉より先に信頼が要るんだね。', '紅海の交易', '1〜3世紀', '1世紀の『エリュトゥラー海案内記』は、紅海の港からアラビア、東アフリカ、インドへ至る航路と産物を記す。ベレニケではタミル語の刻文のある土器も見つかっている。', ['periplus']],
      desert: ['オアシスの村は、井戸と畑で結ばれた小さな世界だ。こういう土地でこそ、手紙で支え合う光の共同体が育つのかもしれない。', 'オアシスの共同体', '〔後の歴史〕4世紀', '〔後の歴史〕ダフラ・オアシスのケリスからは、4世紀のマニ教徒の家族の手紙や詩編が出土し、オアシスの村に信徒の共同体があったことがわかる。', ['kellis']],
      anatolia: ['スミュルナでは、ピオニオスという人が、皇帝の命じた供犠を拒んで殉教したそうだ。信じることを守るのは、時に命がけなんだね。', 'ピオニオスの殉教', '250年', '250年、デキウス帝の供犠令のもとで、スミュルナの司祭ピオニオスは捕らえられ、供犠を拒んで処刑された。『ピオニオスの殉教』がその経過を伝える。', ['pionius']],
      africa: ['カルタゴで疫病が広がった時、キュプリアヌスは信者に、仲間だけでなく敵の病人も助けるよう説いたそうだ。', '疫病と看護', '250年代', '250年代に帝国に広がった疫病（キュプリアヌスの疫病）のさなか、カルタゴの司教キュプリアヌスは信徒に、異教徒も含めて病人を看護するよう求めた（ポンティウス『キュプリアヌス伝』9）。', ['plague']],
      kush: ['メロエでは、カンダケと呼ばれる女王が国を治めることがある。ローマの人は驚くけれど、この国では昔からの伝統なんだ。', 'カンダケ', '前3世紀〜後4世紀', 'メロエ王国では、王の母や女王が「カンダケ」の称号をもち、自ら統治した女王もいた。前1世紀末のアマニレナスはローマ軍と戦った。', ['kandake']]
    },
    blue: {
      persia: ['王の碑文は、シャープール王を「イランと非イランの王の中の王」と呼ぶ。私は「非イラン」という言い方が気になる。境界を引く言葉は、内と外を同時に作り出すからね。', '「イランと非イラン」', '260年代', 'カアバ・イェ・ザルトシュトに刻まれたシャープール1世の碑文（ŠKZ）は、王を中世ペルシア語で「イラン（エーラーン）と非イラン（アネーラーン）の王の中の王」と呼ぶ。', ['skz']],
      frontier: ['バルダイサンは、星の動きは人の体や暮らしには働くが、心の自由までは縛らないと説いた。運命と自由をどう両立させるか。私もまだ、答えを出せずにいる問いだよ。', 'バルダイサンの運命論', '2世紀末〜3世紀初め', 'エデッサのバルダイサン（154〜222年）の弟子フィリッポスがまとめた『諸国の法の書』は、自然・運命・自由を区別し、各地の法や習慣が星の配置で決まらないことを例に、厳格な占星術の決定論を退ける。', ['bardaisan']],
      syria: ['アパメイアのヌメニオスは、「プラトンとは、ギリシア語を話すモーセでなくて何であろう」と言ったそうだ。違う伝統の中に、同じ真理の現れを探す見方だね。', 'ヌメニオスの言葉', '2世紀', '2世紀のアパメイアの哲学者ヌメニオスの言葉として、アレクサンドリアのクレメンスとエウセビオスが「プラトンとはアッティカ語を話すモーセ以外の何者か」を伝える。ヌメニオスはプロティノスにも影響を与えた。', ['numenius']],
      palestine: ['カイサレイアのオリゲネスは、聖書のヘブライ語の本文と、いくつものギリシア語訳を欄に並べて書き写したそうだ。訳を並べて、どこが違うかを確かめる。言葉を扱う者の手本だと思う。', 'ヘクサプラ', '3世紀前半', 'オリゲネス（185ごろ〜253ごろ）は、ヘブライ語本文、そのギリシア文字への音写、アキュラ、シュンマコス、七十人訳、テオドティオンの訳を六つの欄に並べた『ヘクサプラ』を作った。写本はカイサレイアの図書館に置かれた。', ['hexapla', 'origen']],
      alexandria: ['ムーセイオンの学者たちは、王の費用で研究と議論を続けてきた。考えるための場所と時間を、社会が支える。その貴重さは、ここに来るとよく分かるよ。', 'ムーセイオン', '前3世紀〜', 'ムーセイオン（学芸の殿堂）は前3世紀初めにプトレマイオス朝の王が創設した研究機関で、学者は俸給を受け、共同の食堂で食事をした（ストラボン『地理書』17.1.8）。図書館もその一部だった。', ['mouseion']],
      delta: ['ペルシウムはエジプトの東の門だ。昔からここを越えて、ペルシアの王もアレクサンドロスも入ってきた。門の町は、いつも外の世界と向き合っている。', '東の門ペルシウム', '前525年／前332年', '前525年、ペルシアのカンビュセス2世はペルシウムの戦いでエジプト軍を破った。前332年にはアレクサンドロス大王もペルシウムからエジプトに入った。', ['pelusium']],
      nome: ['メンフィスのアピス牛は、神の生きた姿だとされる。目に見える動物に神を見る考えと、目に見えない光を求める考え。比べてみると面白いね。', 'アピス牛', '古王国〜ローマ期', 'メンフィスでは、特別な模様をもつ雄牛がプタハ神の化身アピスとして神殿で飼われ、死ぬとサッカラのセラペウムに葬られた。この信仰はローマ期にも続いた。', ['apis']],
      thebaid: ['リュコポリスは、哲学者プロティノスの生まれた町だと言われている。魂が「一なるもの」へ還るという彼の考えは、私たちの光の教えとも響き合うところがあるね。', 'プロティノスの故郷', '205ごろ〜270年', 'プロティノス（205ごろ〜270年）の出身地を、4世紀のエウナピオスはリュコポリスとする。〔後の歴史〕300年ごろには、同じリュコポリスのアレクサンドロスがマニ教を論駁する書を書いた。', ['plotinus']],
      south: ['シエネでは夏至の日の正午、深い井戸の底まで日が差すそうだ。エラトステネスはそこから地球の大きさを計った。小さな観察から大きな結論を導く。理屈の力だね。', 'エラトステネスの測定', '前3世紀', '前3世紀、エラトステネスはシエネとアレクサンドリアでの夏至の正午の太陽の角度の差から、地球の周囲を約25万スタディオンと見積もった（クレオメデスが伝える）。', ['eratosthenes']],
      redsea: ['砂漠の山では、皇帝のための赤紫色の石を切り出している。紫は権力の色だ。石ひとつにも、人は意味を背負わせるんだね。', '皇帝の斑岩', '1〜5世紀', '東部砂漠のモンス・ポルフュリテスでは、1〜5世紀に皇帝の像や柱に使う赤紫色の斑岩が切り出され、ナイルまで陸路で運ばれた。', ['porphyrites']],
      desert: ['シーワのアモンの神託には、アレクサンドロスも問いを持って訪れたそうだ。人は大事な時ほど、答えを外に求める。私はまず、自分の問いを言葉にするところから始めたい。', 'シーワの神託', '前331年', '前331年、アレクサンドロス大王は西方砂漠のシーワ・オアシスにあるアモンの神託所を訪れた（アリアノス『アレクサンドロス東征記』3.3〜4）。', ['siwa']],
      anatolia: ['エピクテトスは、自分の力の及ぶものと及ばないものを分けよ、と教えた。奴隷の身から出た言葉だからこそ、重みがあるね。', 'エピクテトスの教え', '1世紀末〜2世紀初め', 'ヒエラポリス出身のストア派の哲学者エピクテトス（50ごろ〜135ごろ）は、もと奴隷だった。弟子アッリアノスがまとめた『提要』は「われわれの力の及ぶものと及ばないもの」の区別から始まる。', ['epictetus']],
      africa: ['テルトゥリアヌスは「アテネとエルサレムに何の関わりがあるか」と言った。でも彼自身、弁論術を見事に使いこなしていた。言っていることと、していることを比べてみると面白いね。', 'アテネとエルサレム', '200年ごろ', 'カルタゴのテルトゥリアヌス（155ごろ〜220ごろ）は『異端者への抗弁』7章で哲学と信仰を対置した。一方、その著作は修辞学の技法に満ちている。', ['tertullian']],
      kush: ['マニさまは、この世の四つの大きな国として、ペルシア、ローマ、アクスム、そして中国の国を挙げたそうだ。アクスムをそこに数える見方が、私には新鮮だよ。', '世界の四つの王国', '3世紀', 'コプト語の『ケファライア』77章は、マニの言葉として、世界の四つの大王国をバビロンとペルシアの王国、ローマ、アクスム、中国の国と伝える。', ['kephalaia']]
    },
    green: {
      persia: ['ローマから連れて来られた捕虜たちが、川をせき止める大きな堰と橋を造っているそうだ。水を高く上げて畑に回せば、乾いた土地も麦畑になる。技術は、捕らわれた人たちと一緒に国境を越えるんだね。', 'ローマ人捕虜の堰', '260年以降', 'シャープール1世は260年にウァレリアヌス帝を捕らえ、多くのローマ人捕虜をペルシアへ移した。フーゼスターンのシューシュタルの堰と橋（バンデ・カイサル）は、彼らが造ったと伝えられる。〔後の歴史〕その遺構は現代まで残り、世界遺産の一部となっている。', ['bandkaisar']],
      frontier: ['ドゥラの城壁の内側には、土が厚く盛られているそうだ。敵が下からトンネルを掘ってきても、壁が崩れないようにするためだ。守りの工夫は、土と木と火の知恵比べだね。', 'ドゥラの籠城', '256年ごろ', '256年ごろのサーサーン朝の包囲に備え、ドゥラ・エウロポスの守備隊は城壁の内側に土を盛って補強した。攻め手は城壁の下へ坑道を掘り、坑道の中からはローマ兵とペルシア兵の遺骸が見つかっている。', ['dura']],
      syria: ['パルミラは、砂漠の中の泉のそばにできた町だ。湧き水があれば、ナツメヤシが育ち、人とらくだが集まる。町の始まりは、たいてい水なんだね。', 'エフカの泉', '古代〜ローマ期', 'パルミラは、硫黄を含むエフカの泉の周りのオアシスに発展した。泉は町の水源とされ、泉の守り神ヤルヒボールがまつられた。', ['palmyra']],
      palestine: ['死海の水は塩が濃すぎて、体が浮いてしまうそうだ。黒いアスファルトの塊も浮かんでくる。それを集めて、船のすき間をふさぐのに使うんだ。', 'アスファルトの湖', '古代', '死海は塩分が非常に濃く、湖面にはアスファルト（天然の瀝青）が浮かぶため、ギリシア人やローマ人は「アスファルトの湖」と呼んだ。瀝青は採取され、防水やミイラ作りに用いられたと古代の著述家が伝える。', ['deadsea']],
      alexandria: ['ファロスの灯台は、高さが百メートルを超えるらしい。夜は頂で火を焚いて、沖の船に港の場所を知らせる。光を遠くまで届けるには、高さと燃料と工夫がいるんだ。', 'ファロスの灯台', '前3世紀〜', 'ファロスの灯台は前3世紀前半に建てられ、高さはおよそ100メートル以上と推定される。後世の記録によれば、頂部で火を焚いて船を導いた。〔後の歴史〕14世紀までの地震で崩れた。', ['pharos']],
      delta: ['パピルスは、茎の髄を薄く裂いて縦と横に重ね、押して乾かすと紙になる。この草がなかったら、どれだけの言葉が残らなかっただろう。', 'パピルスの作り方', '古代エジプト〜', 'プリニウス『博物誌』13.74〜82は、パピルスの髄を細長く裂いて縦横に重ね、押して乾かし、紙にする方法を記す。ナイルの水がのりの役目をすると書いている。', ['papyrus']],
      nome: ['ファイユームは、湖のまわりに運河を引いて広げた畑の土地だ。プトレマイオス朝の王たちが、水を抜いて新しい村を作ったんだよ。', 'ファイユームの干拓', '前3世紀', '前3世紀、プトレマイオス2世はファイユームの湖（モエリス湖）の水位を下げて干拓を進め、新しい農地にギリシア系の退役兵などを入植させた。', ['faiyum']],
      thebaid: ['パノポリスは、亜麻布を織る町だそうだ。亜麻の茎を水に浸して繊維を取り出し、細い糸にして織る。手間のかかる仕事だけれど、そのぶん丈夫な布になる。', 'パノポリスの亜麻織り', '前1世紀〜', 'ストラボン『地理書』17.1.41は、パノポリスを亜麻織りと石工の古い町と記す。〔後の歴史〕300年ごろ、この町出身のゾシモスが錬金術の書を著した。', ['akhmim']],
      south: ['エレファンティネのナイロメーターは、川へ降りる石段の目盛りで水位を計る。増水の高さで、その年の実りと税の重さが決まるんだ。', 'ナイロメーター', '古代〜', 'ナイロメーターはナイルの増水の高さを計る施設で、エレファンティネには川へ下る階段式のものが残る。増水の高さは収穫の見込みと税額の算定に使われた。', ['nilometer']],
      redsea: ['インド洋の季節風は、夏は南西から、冬は北東から吹く。夏に出て冬に帰る。風の暦を知っていれば、海は道になるんだ。', '季節風の航海', '1世紀〜', '『エリュトゥラー海案内記』57節は、季節風を使って外洋を横切るインドへの航海を記し、その発見者としてヒッパロスの名を挙げる。', ['periplus']],
      desert: ['オアシスでは、地下水まで横穴を掘って、水を畑まで流している。ペルシアから伝わった技だと言われているよ。', 'オアシスのカナート', '前5世紀〜', 'カルガ・オアシスのアイン・マナウィールなどでは、地下の横穴水路（カナート）が前5世紀のペルシア支配期にさかのぼると考えられている。', ['qanat']],
      anatolia: ['ペルガモンのガレノスは、脈を計り、動物を解剖して体の仕組みを調べたそうだ。見て確かめることを、医術の土台にしたんだね。', 'ガレノスの医学', '2世紀', 'ペルガモン出身の医師ガレノス（129〜216ごろ）は、サルやブタなどの解剖にもとづいて体の構造を論じ、脈についての著作も多く残した。', ['galen']],
      africa: ['キュレネのシルフィオンは、薬にも料理にも使われて、銀と同じほどの値がついたそうだ。でも採りすぎて、もうほとんど見つからないらしい。', '消えたシルフィオン', '前7世紀〜1世紀', 'シルフィオンはキュレネ特産の植物で、貨幣にも描かれた。プリニウス『博物誌』19.39は、自分の時代に見つかった最後の一本がネロ帝に献上されたと記す。', ['silphium']],
      kush: ['メロエの町のまわりには、鉄を作った炉の跡と鉄くずの山がたくさんあるそうだ。ナイルの南で、鉄の技が大きく育ったんだね。', 'メロエの製鉄', '前1千年紀後半〜', 'メロエ遺跡には大量の鉄滓（スラグ）の山と製鉄炉の跡が残り、メロエ王国で製鉄が盛んだったことを示す。生産の規模については議論がある。', ['meroe']]
    }
  };
  const ADVICE = {
    red: '落ち着いて、問いをもう一度読もう。僕がついている。',
    blue: 'この選択肢は、根拠と合わない。外して考えよう。',
    green: '手がかりを見てみよう。見えたことと考えたことを分けるんだ。'
  };
  const NEXT_LEAD = {red: '焦らなくていい。ひとつずつ行こう。', blue: '整理してみよう。', green: '地図で確かめよう。'};

  const companion = () => (typeof getStarterCompanion === 'function' ? getStarterCompanion() : null);
  const regionHere = () => { try { return HISTORY_CONVERSATIONS.regionOf(getCurrentZone()); } catch (e) { return null; } };
  const choiceId = (type, region) => 'era_pp_' + type + '_' + region;
  const topicCache = new Map();
  function topic(type, region) {
    const v = VIEW[type] && VIEW[type][region]; if (!v) return null;
    const id = choiceId(type, region);
    if (!topicCache.has(id)) topicCache.set(id, {id, label: 'この土地をどう見る？（' + LABEL[region] + '）', reply: v[0], trust: 0,
      era: {key: id, title: v[1], period: v[2], note: v[3], say: v[0], src: v[4].map(k => 'pp_' + k)}});
    return topicCache.get(id);
  }
  const NEXT_CHOICE = {id: 'pp_next', label: '次はどこへ向かおう？', reply: '', trust: 0};

  function nextAdvice(type) {
    const parts = [NEXT_LEAD[type] || ''];
    const node = typeof NODES !== 'undefined' ? NODES.find(n => !state.clearedNodes.includes(n.id)) : null;
    parts.push(node ? '次の調査印は「' + node.name + '」だね。都市ボスとの論戦が待っている。' : '十三の調査印は、もう全部そろった。まだ見ていない土地を歩いてみよう。');
    if (typeof LETTER_RELAY !== 'undefined') {
      const c = LETTER_RELAY.carried();
      if (c.length) parts.push('書簡袋には' + c.length + '通。' + [...new Set(c.map(L => LETTER_RELAY.townName(L.to)))].join('、') + 'の「書簡を預かる家」へ届けよう。');
      else parts.push('書簡袋は空だ。街の「書簡を預かる家」で書簡を預かれば、次の街へ運べるよ。');
    }
    try {
      const z = getCurrentZone(), obj = typeof getFieldObjective === 'function' ? getFieldObjective(z) : null;
      if (obj && obj.text) parts.push('この場所では、「' + obj.text + '」がよさそうだ。');
    } catch (e) { /* objective is optional */ }
    return parts.filter(Boolean).join('\n');
  }

  function visibleChoices(scene, c) {
    const region = regionHere(), seen = new Set((state.dialogueChoices || []).filter(r => r.person === 'companion:' + c.speciesId).map(r => r.choice));
    const base = scene.choices.filter(ch => !/^era_pp_|^pp_next$/.test(ch.id));
    const talk = base.find(ch => !seen.has(ch.id)) || base[0];
    return [topic(c.id, region), {...NEXT_CHOICE}, talk].filter(Boolean);
  }

  // ------------------------------------------------------------ arrival remarks
  let lastRegion = null;
  function arrival() {
    try {
      const c = companion(); if (!c || typeof state === 'undefined' || state.currentTab !== 'field') return;
      if (typeof conversationIsOpen === 'function' && conversationIsOpen()) return;
      const region = regionHere(); if (!region || region === lastRegion) return;
      lastRegion = region;
      const seen = state.papposRegions || (state.papposRegions = []);
      if (seen.includes(region) || !VIEW[c.id][region]) return;
      seen.push(region); saveState();
      const full = VIEW[c.id][region][0];
      if (typeof I18N !== 'undefined' && I18N.lang && I18N.lang() === 'en') {
        const en = I18N.translate(full), first = en.split(/(?<=[.!?])\s+/)[0];
        showToast(I18N.translate(c.label) + ': “' + first + '” (talk to Pappos to hear more)');
      } else showToast(c.label + '：「' + full.split('。')[0] + '。」（話しかけると続きを聞けます）');
    } catch (e) { /* never break the field */ }
  }

  // ------------------------------------------------------------ debate
  function adviceButton() {
    let b = document.getElementById('papposAdviceBtn');
    if (!b) {
      const hint = document.getElementById('questionHintBtn'); if (!hint) return null;
      b = document.createElement('button'); b.id = 'papposAdviceBtn'; b.type = 'button'; b.className = hint.className;
      b.addEventListener('click', e => { e.stopPropagation(); advise(); });
      hint.parentNode.insertBefore(b, hint.nextSibling);
    }
    return b;
  }
  function syncAdvice() {
    const b = adviceButton(); if (!b) return;
    const c = companion(), bt = state.battle;
    b.classList.toggle('hidden', !c || !bt);
    if (!c || !bt) return;
    b.textContent = bt.papposUsed ? c.label + '：相談済み' : c.label + 'に相談';
    b.disabled = !!(bt.papposUsed || bt.answeredCurrent || bt.finished);
    b.title = {red: '一度だけ：HP +20・SP +10', blue: '一度だけ：誤りの選択肢を一つ外す', green: '一度だけ：SPを使わずヒントを開く'}[c.id];
  }
  function advise() {
    const c = companion(), b = state.battle;
    if (!c || !b || b.papposUsed || b.answeredCurrent || b.finished) return;
    const q = b.questions[b.currentIndex];
    let effect = '';
    if (c.id === 'red') {
      const lead = getLeadMember();
      if (lead) lead.hp = Math.min(lead.maxHp, lead.hp + 20);
      const max = typeof getMaxSophia === 'function' ? getMaxSophia() : state.sophia + 10;
      state.sophia = Math.min(max, state.sophia + 10);
      effect = 'HP +20・SP +10';
    } else if (c.id === 'blue') {
      const hidden = b.hiddenChoiceIndices || (b.hiddenChoiceIndices = []);
      const wrong = q.choices.map((_, i) => i).filter(i => i !== q.answer && !hidden.includes(i));
      if (q.choices.length - hidden.length <= 2 || !wrong.length) { showToast(c.label + '：「もう二つまで絞れている。あとは根拠で決めよう。」'); return; }
      hidden.push(wrong[Math.floor(Math.random() * wrong.length)]);
      effect = '選択肢を一つ外した';
    } else {
      if (b.hintShown) { showToast(c.label + '：「手がかりはもう開いている。よく読んでみよう。」'); return; }
      b.hintShown = true;
      effect = 'ヒントを開いた（SP消費なし）';
    }
    b.papposUsed = true;
    if (typeof sfxSelect === 'function') sfxSelect();
    showToast(c.label + '：「' + ADVICE[c.id] + '」 ' + effect);
    renderHUD(); renderBattleState(); saveState();
  }

  function install() {
    const prevScene = window.conversationScene;
    window.conversationScene = function (descriptor) {
      const scene = prevScene.apply(this, arguments);
      if (!descriptor || !descriptor.starterId || !VIEW[descriptor.starterId] || !scene) return scene;
      const extra = Object.keys(LABEL).map(r => topic(descriptor.starterId, r)).concat([NEXT_CHOICE]).filter(ch => !scene.choices.some(c => c.id === ch.id));
      return {...scene, choices: [...scene.choices, ...extra]};
    };
    const prevOpen = window.openConversation;
    window.openConversation = function (descriptor) {
      const r = prevOpen.apply(this, arguments), c = companion();
      if (r && descriptor && descriptor.starterId && c && c.id === descriptor.starterId && activeConversation) {
        activeConversation.scene = {...activeConversation.scene, choices: visibleChoices(activeConversation.scene, c)};
        conversationRenderChoices();
      }
      return r;
    };
    const prevChoose = window.conversationChoose;
    window.conversationChoose = function (id) {
      const a = activeConversation, c = companion();
      if (a && id === 'pp_next' && c && a.descriptor.starterId === c.id) {
        const ch = a.scene.choices.find(x => x.id === 'pp_next'); if (ch) ch.reply = nextAdvice(c.id);
      }
      const r = prevChoose.apply(this, arguments);
      if (r && a && a.descriptor.starterId && c && a === activeConversation) {
        // keep the companion's three choices current after each answer
        a.scene = {...a.scene, choices: visibleChoices(conversationScene(a.descriptor), c)};
      }
      return r;
    };
    const prevBattle = window.renderBattleState;
    window.renderBattleState = function () { const r = prevBattle.apply(this, arguments); try { syncAdvice(); } catch (e) { /* optional */ } return r; };
    const prevNorm = normaliseSave;
    normaliseSave = function (raw) {
      const st = prevNorm.apply(this, arguments);
      st.papposRegions = Array.isArray(raw?.papposRegions) ? [...new Set(raw.papposRegions.filter(r => typeof r === 'string' && LABEL[r]))] : [];
      return st;
    };
    try { window.normaliseSave = normaliseSave; } catch (e) { /* binding */ }
    const prevCatalogue = discoveryCatalogue;
    discoveryCatalogue = function () {
      const c = companion(), heard = new Set((state.dialogueChoices || []).map(r => r.choice));
      const own = c ? Object.keys(LABEL).map(r => {
        const t = topic(c.id, r), sources = t.era.src.map(k => LEARNING_DIALOGUES.S[k]);
        return {id: t.id, title: c.label + 'と語る：' + t.era.title, description: t.reply + '\n\n' + t.era.note, period: t.era.period, kind: '旅の友と語ったこと',
          place: LABEL[r], cityId: '', sourceTitle: sources[0].title, sourceUrl: sources[0].url, sources,
          evidence: 'パッポスは創作の人物で、台詞はゲームのための文章です。〔史料〕の部分は示した資料にもとづきます。',
          nextStep: LABEL[r] + 'で' + c.label + 'に話しかけ、「この土地をどう見る？」を選ぶと記録されます。', recorded: heard.has(t.id)};
      }) : [];
      return prevCatalogue.apply(this, arguments).concat(own);
    };
    setInterval(arrival, 900);
  }

  let ready = false;
  function init() {
    if (ready) return; ready = true;
    const S = LEARNING_DIALOGUES.S;
    for (const [k, v] of Object.entries(SRC)) if (!S['pp_' + k]) S['pp_' + k] = v;
    for (const type of Object.keys(VIEW)) for (const r of Object.keys(LABEL)) {
      const v = VIEW[type][r]; if (!v) throw Error('[pappos] missing view ' + type + '/' + r);
      for (const k of v[4]) if (!SRC[k]) throw Error('[pappos] unknown source ' + k);
    }
    install();
    window.PAPPOS_COMPANION_READY = true;
  }
  return {init, VIEW, LABEL, topic, nextAdvice, advise};
})();
(() => {
  const prev = typeof initWorldExpansionWorld === 'function' ? initWorldExpansionWorld : null;
  if (prev) window.initWorldExpansionWorld = function () { const r = prev.apply(this, arguments); PAPPOS_COMPANION.init(); return r; };
  else console.warn('[pappos] world expansion init not found');
})();

