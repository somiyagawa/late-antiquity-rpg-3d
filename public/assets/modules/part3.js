/* Part 3 — Bēth Lapaṭ (2026-12-13). Mani's last audience, the debate with the high priest Kartir,
 * the prison and the way west, built like finale.js: scenes with choices, paintings, and its own
 * save slot (state.part3). The scenes run from Ctesiphon to the audience, the debate with Kartir
 * (five questions from his own inscriptions, after Skjærvø), the sentence, the prison (26 days, the
 * 27th day) and the epilogue on the way west (2026-12-13). Text and sources: the claude.ai project
 * docs claude/物語の本文案.md (3rd draft) and claude/第3部ベート・ラパトの実装案.md.
 * The paintings are the user's Gemini illustrations (tools/story/images), put in by patch_part3.py. */
const part3Chapter = (() => {
  'use strict';
  const VERSION = 1;
  const PERIOD = '274年（または277年）· フーゼスターン';
  const ART = {roof: './assets/illustrations/6ae2f6a1cfcfb94335d787eeba58f55019317bf99293a2fa5ea8952e259811eb.webp', audience: './assets/illustrations/f77522f6e4fa51f96fccb050db43a0537db3060d7481ed057d406f45bfde9581.webp', kartir: './assets/illustrations/4d09195529ebf03b450f28fa2f9e7cdeea5df9047f1b7fc0999143ffb639281e.webp', women: './assets/illustrations/237f691b9ee9cbcaa63e42ea035fc4539ba88ada24afea217d79f43660f0745c.webp', letter: './assets/illustrations/108e43b92d8ea4a0d7ff2364a0d7f06e5d62b060659bc509d90a7f2ca8d47e9f.webp', farewell: './assets/illustrations/b591c463c8eb31d4a738b350cec2666e23903972eee3b8410a981770d85946d9.webp', cell: './assets/illustrations/c88e63db6d7ffa4073587a81b4fdf0a3c02ac005407f5bad5613e535b88a87c2.webp', road: './assets/illustrations/06d90f43c2d1bcf0ff0d664fedb12f865a164ce7d7ca58c6f34a15288dfbef0d.webp', pharos: './assets/illustrations/d86e7222f2ec5932e66a76c4d38ce94bb6299b89a9734d88491beb6701eadfdb.webp'};
  const ALT = {
    roof: '夜明けに屋根の上で祈るマニと、それを見上げる弟子たちの想像画',
    audience: '食卓についた王の前に進み出るマニと通訳たちの想像画',
    kartir: '火の祭壇の前に立つ祭司長カルティールの想像画',
    women: '牢で師に仕える三人の女の想像画',
    letter: '牢の師がアンモーに封をした書簡を託す想像画',
    farewell: '鎖につながれた師と弟子たちの別れの想像画',
    cell: '二十七日目、枷だけが残った空の牢の想像画',
    road: '西へ帰る道を行く弟子たちの想像画',
    pharos: '夜の海に見えるファロスの灯の想像画'
  };
  const HISTORY = [
    'アッダーがベート・ラパトへ向かう旅と、アッダーと師・パッティーグ・カルデールのやりとりの台詞は創作です。師が屋根で祈る場面、宮殿の門の前の策謀、謁見の場の人物と王と師の言葉は、マニ教の伝承（中期ペルシア語・パルティア語の断片とコプト語の『説教集』）の要約にもとづきます。',
    'アルタバン（アルダワーン）の子カルデール（キルディール）は、ダブリン本『ケファライア』338章でシャープール1世にマニを引き合わせる廷臣で、シャープール1世の碑文の廷臣表にも名があります。祭司長カルティールとは名が同じだけの別人とし、謁見を伝える断片 M 3 で王のそばにいる人物を同じ人とみるのは、U. ヴェーバーの説によります。',
    'マニの没年には274年説と277年説があり、ダブリン本『ケファライア』は277年説を支えるとされます。王の名は、マニ教の伝承どおり「バフラーム」としました。',
    'ベート・ラパト（グンデーシャープール）の3世紀の町の姿を伝える記述はほとんどないため、この章には町の地図を設けていません。',
    '牢の場面のうち、鎖と番人、三人の女（バナク、ディナク、ヌシャク。三人目の名は写本の欠けを補った読み）、アンモーに託した『封印の書簡』、ウッズィーの問い、二十七日目の日没の死、『福音』『アルダハング』と衣と杖がシシンに渡されたことは、マニ教の伝承の要約にもとづきます。師とアッダーの最後の言葉は創作です。ガードナーは、弟子たちが居合わせる最期の場面を、伝承が整えて語った形とみています。',
    '終幕の挿絵では、ファロスの灯が近代の灯台の光のように描かれていますが、古代の灯は火でした。'
  ];
  const sources = [
    {title: 'Database of Manichaean Texts, Anthology 1: Historical Texts (M 4579, M 6031, M 3)', url: 'https://www.manichaeism.de/wp-content/uploads/2024/08/DB-Antholog.-1-Hist..pdf'},
    {title: 'W. B. Henning, “Mani’s Last Journey”, BSOAS 10/4 (1942)', url: ''},
    {title: 'W. Sundermann, Mitteliranische manichäische Texte kirchengeschichtlichen Inhalts (Berliner Turfantexte 11, 1981), §4a.12–13', url: ''},
    {title: 'H. J. Polotsky, Manichäische Homilien (Stuttgart 1934), 45.11–18, 47.22–24', url: ''},
    {title: 'U. Weber, Prosopographie des Sāsānidenreiches im 3. Jh., “Kerdīr, Sohn des Ardawān” (2023)', url: 'https://www.dr-ursula-weber.de/Prosopographie/web/files/Kerdir_Sohn.pdf'},
    {title: '“Kephalaia”, Encyclopaedia Iranica', url: 'https://www.iranicaonline.org/articles/kephalaia/'},
    {title: 'P. O. Skjærvø, “Kartir”, Encyclopaedia Iranica XV/6', url: 'https://www.iranicaonline.org/?p=10343'},
    {title: 'W. Sundermann, “Addā”, Encyclopaedia Iranica I/5', url: 'https://www.iranicaonline.org/?p=4921'},
    {title: 'W. Sundermann, “Mani”, Encyclopaedia Iranica', url: 'https://www.iranicaonline.org/?p=1821'},
    {title: 'C. R. C. Allberry, A Manichaean Psalm-Book II (Stuttgart 1938), 17.24–27, 18.6–8, 24.2–3, 44.17–20', url: ''},
    {title: 'I. Gardner, The Founder of Manichaeism: Rethinking the Life of Mani (Cambridge 2020), front matter', url: 'https://assets.cambridge.org/97811084/99071/frontmatter/9781108499071_frontmatter.pdf'}
  ];
  const SKJ = 'https://www.iranicaonline.org/?p=10343';
  const NAME = 'カルティール', TITLE = '最後の論戦 — カルティール', ROLE = '祭司長 · 実在の人物（台詞は創作）', BADGE = '祭司長 · 全5問／4問正解で突破';
  const SPEECH_NOTE = 'カルティールの問いは、彼自身の碑文（カアバ・イェ・ザルドシュトの碑文 KKZ、ナクシェ・ロスタムの碑文 KNRb）の内容から作りました。論戦そのものと台詞は創作です。';
  const q = (id, question, choices, explanation, hint, label, speech) => ({id: 'part3-kartir-' + id, q: question, choices, answer: 0, explanation, hint, sourceUrl: SKJ, sourceLabel: label, category: '祭司長の碑文', level: 4, nodeId: null, opponentName: NAME, speech});
  const questions = [
    q('title', 'カルティールが、王ホルミズドのもとで与えられた称号は？', ['「オフルマズドの祭司長（モウベド）」', '「諸王の王」', '「ヴェー・アルダシールのサトラップ」', '「王の通訳」'],
      'カルティールは自分の碑文で、ホルミズド1世から帽子と帯を授かり、「オフルマズドの祭司長（モウベド）」と呼ばれるようになったと記す（KKZ §6–8）。「諸王の王」は王自身の称号である。',
      '祭司の位を表す称号です。', 'P. O. Skjærvø, “Kartir”, Encyclopaedia Iranica XV/6 (KKZ §6–8)', '私が王から授かった名を、知っているか。'),
    q('fires', 'カルティールが碑文で、国々に据えたと誇るものは？', ['ウラフラーンの火（聖なる火の祭場）', '修道院', '劇場', '灯台'],
      'カルティールは、国々に多くのウラフラーンの火を据え、祭司たちを満ち足りて栄えるようにしたと記す（KKZ §2–4）。',
      'ゾロアスター教の祭儀の中心にあるものです。', 'P. O. Skjærvø, “Kartir”, Encyclopaedia Iranica XV/6 (KKZ §2–4)', '私が国々に据えたものは何か。'),
    q('struck', 'カルティールの碑文が、国のうちで「打たれた」者として挙げるのは？', ['ユダヤ教徒・仏教徒・バラモン・ナザレ派・キリスト教徒・洗礼派・マニ教徒', 'ローマの兵士とアラブの商人', 'ギリシアの哲学者と医者', '王族と貴族'],
      'KKZ §11 は、ユダヤ教徒、仏教徒、バラモン、ナザレ派、キリスト教徒、洗礼派、マニ教徒（zandīk）が国のうちで「打たれた」と誇る。スクヤーヴォーによれば、「打たれた」と訳される zad は悪を除くことを言う叙事詩風の語で、必ずしも殺したことを意味しない。',
      '宗教の名が並びます。', 'P. O. Skjærvø, “Kartir”, Encyclopaedia Iranica XV/6 (KKZ §11)', '私の碑文は、誰が打たれたと記しているか。'),
    q('signs', 'カルティールが神々にしるしを求めたのは、何を確かめるためと碑文は記す？', ['天国と地獄があること', '王の寿命', '戦の勝ち負け', '雨の降る時期'],
      'ナクシェ・ロスタムの碑文（KNRb）などで、カルティールは、天国と地獄があることを示すしるしを神々に求めたと記し、そのとき見た幻を語る。',
      '死んだあとの行き先にかかわります。', 'P. O. Skjærvø, “Kartir”, Encyclopaedia Iranica XV/6 (KNRb)', '私が神々に求めたしるしは、何のためか。'),
    q('idols', 'カルティールの碑文は、壊した偶像のあとをどうしたと記す？', ['悪霊の住みかを、神々の座に変えた', 'そのまま廃墟にした', 'ローマ風の神殿を建てた', '王の宮殿にした'],
      'KKZ §12 は、偶像が壊され、悪霊の住みかが神々の座に変えられたと記す。カルティールは、異なる祭儀を除いたことを自分の功績として誇った。',
      '碑文の言葉で、悪霊と対になるものです。', 'P. O. Skjærvø, “Kartir”, Encyclopaedia Iranica XV/6 (KKZ §12)', '最後に問う。偶像のあとに、何が据えられたか。')
  ];
  const sceneIds = ['prologue', 'roof', 'gate', 'petition', 'audience', 'kartir', 'verdict', 'chains', 'letter', 'where', 'farewell', 'death', 'way', 'after', 'pharos', 'codex'];
  const AFTER_VERDICT = sceneIds.slice(sceneIds.indexOf('verdict'));
  const scenes = {
    roof: {number: '一', title: '屋根の上の祈り', art: 'roof', speaker: 'マニ',
      text: 'ホルミズド・アルダシールの、信徒の家。選ばれた者と聴聞者が、夜のうちから集まっていた。\n\n夜明け、師は屋根に上って祈っていた。\n\nアッダーは下から呼びかけた。「師よ。」\n\n師はふり向いた。「遠い国から、よく来た。」',
      choices: [
        {id: 'egypt', label: 'エジプトで、言われたとおりに留まっていました。', reply: '「宝を集める商人のように、だね。その宝の話を、あとでゆっくり聞かせておくれ。」'},
        {id: 'danger', label: '王のもとへ行かれるのは、危うくありませんか。', reply: '「危うさなら、旅のはじめからあった。私は、行くべき所へ行くだけだ。」'},
        {id: 'pattig', label: 'パッティーグさまは、どちらに。', reply: '「下で待っている。宮殿の門のあたりを見てきたところだ。」'}
      ], next: 'gate', nextLabel: '階段を下りる'},
    gate: {number: '二', title: '宮殿の門の前で', art: null, speaker: 'パッティーグ',
      text: '階段の下で、年老いたパッティーグが待っていた。むかしアッダーを連れて西へ旅立った、教師である。\n\n「アッダー、よく来た。だが、喜んでばかりもいられない。宮殿の門の前で、カルティールたちが策をめぐらしている。」',
      choices: [
        {id: 'who', label: 'カルティールとは、どんな人ですか。', reply: '「王ホルミズドのもとで『オフルマズドの祭司長』と呼ばれた祭司だ。国々に火を据えたと誇っている。」'},
        {id: 'kardel', label: '「カルデール」という名も聞きました。同じ人ですか。', reply: '「名は似ているが、別の人だ。むかしシャープール王に師を引き合わせたのは、アルタバンの子カルデールだった。……その人もいま、王のそばにいる。」'},
        {id: 'guard', label: '師をお守りしましょう。', reply: '「守れるものならな。だが師は、自分の足で宮殿へ行くと言っておられる。」'}
      ], next: 'petition', nextLabel: '宮殿の町へ'},
    petition: {number: '三', title: '訴え', art: null, speaker: null,
      text: '祭司たちの訴えは、カルデールから、王の側近たちを経て、王のもとへ上げられた。\n\nアッダーは考えた。むかし師を王に引き合わせた人が、いま師を訴えたのだろうか。\n\n（注）コプト語の『説教集』が伝えるこの「カルデール」を、祭司長カルティールと読むか、アルタバンの子カルデールと読むかは、ダブリン本『ケファライア』の刊行で問い直されている。',
      choices: null, next: 'audience', nextLabel: '謁見の間へ'},
    audience: {number: '四', title: '謁見', art: 'audience', speaker: '王バフラーム', replySpeaker: '（語り）',
      text: '師は、通訳ヌーフザーダグ、クシュタイ、アブザクヤーを先に入れた。王は食卓にいて、まだ手を洗っていなかった。\n\nやがて王が、サカの王妃と、アルタバンの子カルデールとともに出てきた。\n\nアッダーは息をのんだ。あの人は、むかし師をシャープール王のもとへ導いた人ではないか。カルデールは目をそらした。「王の前では、私は王の家来だ。」\n\n王は言った。「お前を歓迎しない。この国にお前を入れぬと誓ったのだ。」\n\n師は答えた。「私はあなたに悪をなしたことはない。多くの人から悪霊を追い出し、熱を下げ、病を癒やし、死にかけた者を生き返らせてきた。」\n\n王は問うた。「神はなぜ、それを私にではなく、お前に示したのか。」',
      choices: [
        {id: 'kardel', label: 'カルデールの顔を見つめる。', reply: 'カルデールは何も言わなかった。その手が、かすかに震えていた。'},
        {id: 'master', label: '師の答えを、一言も聞きもらすまいとする。', reply: '師の声は静かだった。王の顔色だけが、しだいに変わっていった。'},
        {id: 'kartir', label: '柱の陰の祭司に気づく。', reply: '柱の陰に、帽子に鋏の形の徽章をつけた祭司が立っていた。祭司長カルティールである。'}
      ], next: 'kartir', nextLabel: 'カルティールの前へ'},
    kartir: {number: '五', title: '最後の論戦 — カルティール', art: 'kartir', speaker: 'カルティール', battle: true,
      text: '火の祭壇の前で、祭司長カルティールが待っていた。\n\n「私は、王ホルミズドのもとで『オフルマズドの祭司長』と呼ばれた者だ。私は国々に、ウラフラーンの火を据えた。」\n\n「ユダヤ教徒、仏教徒、バラモン、ナザレ派、キリスト教徒、洗礼派、そしてマニ教徒は、国のうちで打たれた。」\n\nアッダーは前に出た。師の代わりに、自分に答えさせてほしい。',
      choices: [
        {id: 'scroll', label: '師の書いた言葉で答えたい。', reply: '「書物なら私にもある。岩に刻んだ言葉だ。」'},
        {id: 'vision', label: '天国と地獄を見たのは誰か、と問う。', reply: '「私は神々にしるしを求め、それを見た。お前の師の幻と、どちらが確かか、問いで決めよう。」'},
        {id: 'ground', label: '師の名ではなく、根拠で答えます。', reply: '「よかろう。私の碑文から問う。」'}
      ], next: 'verdict', nextLabel: '判決のあとへ'},
    chains: {number: '七', title: '鎖', art: 'women', speaker: 'マニ',
      text: '牢の師は、重い鎖につながれ、番人に結びつけられていた。のちに番人は、首の鎖をはずした。\n\n三人の女の信徒、バナク、ディナク、ヌシャクが、師のそばに仕えていた。\n\nアッダーが牢の戸口に立つと、師は顔を上げた。「来たか。カルティールに言葉で勝ったそうだね。」',
      choices: [
        {id: 'sorry', label: '勝っても、師をお救いできませんでした。', reply: '「救いは、鎖の外にだけあるのではない。お前は、根拠を示して答えた。それで十分だ。」'},
        {id: 'women', label: '三人の方々に、礼を言いたいのです。', reply: '「この人たちが、毎日水を運んでくれる。お前からも、礼を言っておくれ。」'},
        {id: 'chain', label: '鎖を、少しでも軽くできませんか。', reply: '「番人が、首の鎖をはずしてくれた。それだけでも、ありがたいことだ。」'}
      ], next: 'letter', nextLabel: '数日が過ぎた'},
    letter: {number: '八', title: '封印の書簡', art: 'letter', speaker: 'マニ', replySpeaker: null,
      text: '師はアンモーを呼び、教団のすべての者に宛てた書簡を託した。のちに『封印の書簡』と呼ばれるものである。\n\nアンモーは、師の最期の三日前に、書簡を携えて牢を去った。\n\nアッダーは見送りながら思った。書かれた言葉は、師がいなくなっても旅を続ける。',
      choices: [
        {id: 'copy', label: '私にも、その言葉を書き写させてください。', reply: '「写すなら、間違えずに。写した者の名も、添えておきなさい。」'},
        {id: 'egypt', label: 'エジプトの信徒にも、届くでしょうか。', reply: '「届けるのは、お前たちだ。」'},
        {id: 'silent', label: '黙ってアンモーを見送る。', reply: '「行かせてやりなさい。あの者には、あの者の道がある。」'}
      ], next: 'where', nextLabel: '夜が来た'},
    where: {number: '九', title: 'どこへ行かれるのですか', art: null, speaker: 'マニ',
      text: 'ある夜、ウッズィーが師に尋ねた。「光のもとへ昇られたあと、師はどこにおられるのですか。」\n\n師は答えた。「光は、もとの国へ帰るだけだ。」\n\nそれから師は、アッダーのほうを向いた。「エジプトへ帰りなさい。そこに留まって、宝を集めなさい。」',
      choices: [
        {id: 'stay', label: '留まります。商人が宝を集めるように。', reply: '「それでいい。私が送った書を、なくさないように。」'},
        {id: 'with', label: '最後まで、おそばにいたいのです。', reply: '「そばにいることだけが、弟子のつとめではない。」'},
        {id: 'carry', label: '師の言葉を、私がエジプトへ届けます。', reply: '「道で出会う人の言葉にも、耳を傾けなさい。」'}
      ], next: 'farewell', nextLabel: '二十六日目の夜'},
    farewell: {number: '十', title: '別れ', art: 'farewell', speaker: 'マニ', replySpeaker: '（語り）',
      text: '二十六日目の夜、師は弟子たちを帰した。残ったのは、ウッズィーと、二人の選ばれた者だけだった。\n\nアッダーは牢の戸口でふり返った。師は、灯のそばに静かに座っていた。\n\n「行きなさい、アッダー。」',
      choices: [
        {id: 'thanks', label: '師よ、ありがとうございました。', reply: '師は、ほほえんでうなずいた。'},
        {id: 'again', label: 'また、お会いできますか。', reply: '「光の国で。」師は、それだけ言った。'},
        {id: 'bow', label: '何も言えずに、頭を下げる。', reply: '師の手が、アッダーの頭にそっと置かれた。'}
      ], next: 'death', nextLabel: '二十七日目'},
    death: {number: '十一', title: '二十七日目', art: 'cell', speaker: null,
      text: '月曜日、日が沈むちょうどそのとき、六十歳の師は身を離れた。\n\n王が鎧を脱いで王の衣をまとうように、と信徒たちは語った。\n\n三人の女が、師の目を閉じた。\n\n（注）投獄は26日、死は27日目と伝えられる。年は274年説と277年説がある。',
      choices: null, next: 'way', nextLabel: '西へ'},
    way: {number: '一', chapter: '終幕', title: '西へ', art: 'road', speaker: 'アッダー',
      text: '師の『福音』と『アルダハング』と衣と杖は、シシンに渡された。\n\n帰り道、アッダーは心の中で繰り返した。「師の言葉は、私が運ぶ。最期の日のことも、こう語り伝えよう。師は弟子たちに囲まれ、日の沈むときに光へ帰った、と。」\n\n語り伝えられる形と、あの牢の夜とは、少し違う。それでも、伝えなければ何も残らない。',
      choices: null, next: 'after', nextLabel: 'その後'},
    after: {number: '二', chapter: '終幕', title: 'その後', art: null, speaker: null,
      text: 'カルティールは、次の王バフラーム2世のもとで「ウラフラーンが魂を救ったカルティール、オフルマズドの祭司長」と名のった。293年のパイクリの碑文にも名がある。\n\nマニ教徒への迫害は、286年、教団の長シシンの殉教で頂点に達した。\n\n師の首は町の門に掲げられたと、詩篇は嘆く。',
      choices: null, next: 'pharos', nextLabel: 'アレクサンドリアへ'},
    pharos: {number: '三', chapter: '終幕', title: 'ファロスの灯', art: 'pharos', speaker: null,
      text: '幾月もの旅ののち、船はアレクサンドリアの沖に入った。\n\nファロスの灯が、ふたたび見えてきた。はじめてこの港に着いた夜と、同じ光だった。\n\nアッダーは船べりで目を閉じた。ティグリスの岸で聞いた師の声が、まだ耳に残っていた。',
      choices: null, next: 'codex', nextLabel: '百年あまりのち'},
    codex: {number: '四', chapter: '終幕', title: '百年あまりのち', art: null, speaker: null, final: true,
      text: 'ファイユームの写字生が、師の章句をパピルスの冊子本に書き写し、その最後に、師の最期の日々を書きつけた。\n\nその冊子本は1929年にカイロの古物市場に現れ、いまはダブリンとベルリンにある。\n\nエジプトに長く留まったアッダーの物語は、ここで終わる。師の記憶を守ったのは、エジプトの砂だった。',
      choices: null, next: null, nextLabel: null}
  };
  const fresh = () => ({version: VERSION, scene: 'prologue', choices: {}, kartirCleared: false, kartirBest: 0, completed: false});
  const isBattle = b => !!b && b.part3Chapter === true;
  const portrait = () => (typeof NODES !== 'undefined' && NODES.find(n => n.id === 'ctesiphon')?.portrait) || ART.kartir;
  const unlocked = (st = state) => { const p2 = window.MH_STORY?.part2 || []; return p2.length > 0 && p2.every(id => (st.clearedNodes || []).includes(id)); };
  const progress = () => { if (!state.part3 || state.part3.version !== VERSION) state.part3 = fresh(); return state.part3; };
  const byId = id => document.getElementById(id);
  const esc = s => escapeHTML(String(s));
  const paras = t => t.split('\n\n').map(x => `<p>${esc(x)}</p>`).join('');
  const LOCKED = '第2部の五つの調査印を集めると、第3部が開きます。';
  let initialized = false;
  function button(action, label, extra = '') { return `<button type="button" data-part3-action="${action}" ${extra}>${esc(label)}</button>`; }
  function header(title, chapter) { return `<header class="finaleHeading"><p class="finaleEyebrow"><span>${esc(chapter)}</span> ｜ <span>${esc(PERIOD)}</span></p><h2>${esc(title)}</h2><p class="finaleFictionLabel">実在の人物を登場させた創作の物語</p></header>`; }
  function painting(key) { return ART[key] && !ART[key].startsWith('__') ? `<img src="${esc(ART[key])}" alt="${esc(ALT[key])}" width="1672" height="941">` : ''; }
  function historyMarkup() {
    const list = sources.map(s => `<li>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>` : esc(s.title)}</li>`).join('');
    return `<details class="finaleHistory" data-reading-key="part3-history"><summary>史実と創作・参照史料</summary>${HISTORY.map(t => `<p>${esc(t)}</p>`).join('')}<ul>${list}</ul></details>`;
  }
  function render() {
    const p = progress(), host = byId('part3Document'); if (!host) return;
    let body = '';
    if (p.scene === 'prologue') {
      body = header('ベート・ラパト', '第3部') + `<div class="finaleEnding part3Scene"><div class="finaleParagraphs">${paras('クテシフォンで、師はすでに東のベート・ラパトへ召されたと聞いた。アッダーはティグリスを渡り、フーゼスターンへ向かう。\n\n王のいる町の手前、ホルミズド・アルダシールの信徒の家に、師が身を寄せているという。\n\n間に合うのか。会えたとして、何ができるのか。答えのないまま、アッダーは道を急いだ。')}</div><div class="finaleActions">${button('begin', '第3部をはじめる')}${button('leave', '旅に戻る')}</div></div>`;
    } else if (scenes[p.scene]) {
      const s = scenes[p.scene], choice = s.choices && s.choices.find(c => c.id === p.choices[p.scene]);
      const choices = s.choices ? `<div class="finaleChoices" aria-label="返答を選ぶ">${s.choices.map(c => button('choose', c.label, `data-choice="${c.id}" aria-pressed="${p.choices[p.scene] === c.id}"`)).join('')}</div>` : '';
      const reply = choice ? `<div class="finaleReply" tabindex="-1" aria-live="polite"><p class="finaleSpeaker">${esc(s.replySpeaker || s.speaker)}</p><p>${esc(choice.reply)}</p></div>` : '';
      const go = s.final ? `<p class="finaleFictionLabel">${esc('第3部・完')}</p><div class="finaleActions">${button('leave', '旅に戻る')}${button('restart', '第3部を最初から読む')}</div>`
        : s.battle ? (choice ? `<div class="finaleActions">${button('battle', p.kartirCleared ? '論戦をもう一度' : '論戦をはじめる')}${p.kartirCleared ? button('advance', s.nextLabel) : ''}</div><p class="finaleFictionLabel">${esc(BADGE)}</p>` : '')
        : !s.choices || choice ? `<div class="finaleActions">${button('advance', s.nextLabel)}</div>` : '';
      body = header(s.title, (s.chapter || '第3部') + '・' + s.number) + `<div class="finaleEnding part3Scene">${painting(s.art)}${s.speaker ? `<p class="finaleSpeaker">${esc(s.speaker)}</p>` : ''}<div class="finaleParagraphs">${paras(s.text)}</div>${choices}${reply}${go}</div>`;
    } else {
      body = header('判決', '第3部・六') + `<div class="finaleEnding part3Scene"><p class="finaleSpeaker">${esc('カルティール')}</p><div class="finaleParagraphs">${paras('カルティールは、しばらく黙っていた。\n\n「言葉ではお前が勝った。だが、王の判決は変わらない。牢の男に会いたければ、会うがよい。」\n\n師は鎖につながれ、牢へ送られた。勝って得たのは、師に会う許しだけだった。')}</div><div class="finaleActions">${button('chains', '牢へ')}${button('rematch', '論戦をもう一度')}${button('leave', '旅に戻る')}</div></div>`;
    }
    host.innerHTML = body + historyMarkup();
    byId('readerModal')?.classList.add('hasFinale');
    updateMenu();
  }
  function showScene(id) {
    if (!unlocked()) { showToast(LOCKED); return false; }
    if (!sceneIds.includes(id)) return false;
    const p = progress(); if (AFTER_VERDICT.includes(id) && !p.kartirCleared) return false; p.scene = id;
    if (scenes[id]?.final && !p.completed) { p.completed = true; if (typeof showToast === 'function') showToast('第3部「ベート・ラパト」を読み終えました。'); } render(); openReader('part3'); saveState(); return true;
  }
  function open() {
    if (!unlocked()) { showToast(LOCKED); return false; }
    if (typeof closeConversation === 'function') closeConversation(false);
    byId('campMenuModal')?.classList.add('hidden');
    return showScene(progress().scene);
  }
  function choose(id) {
    const p = progress(), s = scenes[p.scene]; if (!unlocked() || !s || !s.choices || !s.choices.some(c => c.id === id)) return false;
    p.choices[p.scene] = id; render();
    if (!(typeof FIELD_RULES !== 'undefined' && FIELD_RULES.rewardReading && FIELD_RULES.rewardReading('part3-reply:' + p.scene + ':' + id))) saveState();
    byId('part3Document')?.querySelector('.finaleReply')?.focus({preventScroll: true}); return true;
  }
  function advance() {
    const p = progress(), s = scenes[p.scene]; if (!s || !s.next) return false;
    if (s.choices && !s.choices.some(c => c.id === p.choices[p.scene])) return false;
    return showScene(s.next);
  }
  function menuLabel() {
    const p = progress();
    if (!unlocked()) return '第3部 ベート・ラパト — 第2部の五つの調査印で解放';
    if (isBattle(state.battle) && !state.battle.finished) return '最後の論戦を再開 — カルティール';
    if (p.completed) return '第3部を読み返す — ベート・ラパト';
    return p.scene === 'prologue' ? '第3部へ — ベート・ラパト' : '第3部の続きを読む — ベート・ラパト';
  }
  function updateMenu() {
    const b = byId('part3MenuBtn'); if (!b) return;
    b.disabled = !unlocked(); b.textContent = menuLabel();
  }
  function profile() {
    return {id: 'part3-kartir', name: NAME, role: ROLE, sprite: 'sasanian_scholar', type: 'ゾロアスター教', period: '祭司長（3世紀後半）',
      stance: '岩に刻んだ自分の碑文を根拠に、異なる教えを国から除いたと誇る。', intro: '私の碑文から問う。答えられたら、牢の男に会わせてやろう。',
      scope: SPEECH_NOTE, lines: questions.map(x => x.speech), sources: [{title: 'P. O. Skjærvø, “Kartir”, Encyclopaedia Iranica XV/6', url: SKJ}, {title: 'D. N. MacKenzie, “Kerdir\u2019s Inscription”, in The Sasanian Rock Reliefs at Naqsh-i Rustam (Iranische Denkmäler 13, 1989)', url: ''}]};
  }
  function startBattle(replay = false) {
    if (!unlocked()) return false;
    const p = progress(), current = state.battle;
    if (current && !current.finished && !isBattle(current)) { showToast('先に、中断している論戦を終えてください。第3部の進行は残っています。'); closeReader(false); switchTab('battle'); return false; }
    closeReader(false); if (typeof closeConversation === 'function') closeConversation(false); byId('campMenuModal')?.classList.add('hidden');
    if (isBattle(current) && !current.finished && !replay) { switchTab('battle'); renderBattleState(); return true; }
    healEntireParty(); p.scene = 'kartir';
    state.battle = {mode: 'practice', part3Chapter: true, nodeId: null, wildSpeciesId: null, trainerId: null, voicePersona: 'Orus', title: TITLE, enemyName: NAME, enemyRole: ROLE, enemyType: 'ゾロアスター教', enemyLv: 32, enemyPortrait: portrait(), enemyMaxHp: 440, enemyHp: 440, questions: questions.map(cloneAndShuffleQuestion), currentIndex: 0, selectedMoveIdx: 0, activeMenu: 'moves', answeredCurrent: false, hiddenChoiceIndices: [], hintShown: false, ardahangBoost: false, correctInBattle: 0, finished: false};
    sfxSelect(); switchTab('battle'); applyAutoMoveBonus(); renderBattleState(); speakCurrentBattleQuestion(); saveState(); return true;
  }
  function init() {
    if (initialized) return; initialized = true;
    for (const x of questions) { QUESTION_INDEX[x.id] = x; SOURCES[x.id] = {label: x.sourceLabel, url: x.sourceUrl}; }
    const pr = profile(); OPPONENT_PROFILES['part3-kartir'] = {...pr, sourceKeys: pr.sources.map((s, i) => { const k = 'part3_kartir_' + i; OPPONENT_SOURCES[k] = s; return k; })};
    READER_DOCUMENTS.part3 = {id: 'part3Document', title: '第3部 · ベート・ラパト｜274年（または277年）', reading: () => progress().scene};
    if (!byId('part3Document')) {
      const home = document.createElement('div'); home.id = 'part3DocumentHome'; home.hidden = true;
      const article = document.createElement('article'); article.id = 'part3Document'; article.className = 'finaleDocument part3Document';
      home.appendChild(article); document.body.appendChild(home);
    }
    const host = document.querySelector('.campNextActions');
    if (host && !byId('part3MenuBtn')) { const b = document.createElement('button'); b.id = 'part3MenuBtn'; b.type = 'button'; b.className = 'campPrimary finaleMenuButton'; b.dataset.part3Action = 'open'; host.appendChild(b); }
    updateMenu();
  }
  // Save slot: kept only while Part 3 is open; unknown scenes and choices fall back to the start.
  const oldNormaliseSave = window.normaliseSave;
  window.normaliseSave = function (raw) {
    const st = oldNormaliseSave.apply(this, arguments), p = fresh(), r = raw?.part3;
    if (unlocked(st) && r && r.version === VERSION) {
      p.scene = sceneIds.includes(r.scene) ? r.scene : 'prologue';
      p.kartirCleared = r.kartirCleared === true; p.kartirBest = numberIn(r.kartirBest, 0, 5, 0); if (p.kartirCleared) p.kartirBest = Math.max(4, p.kartirBest);
      if (AFTER_VERDICT.includes(p.scene) && !p.kartirCleared) p.scene = 'kartir';
      p.completed = r.completed === true && p.kartirCleared;
      for (const [id, s] of Object.entries(scenes)) { const c = id === 'where' && r.choices?.where === 'papos' ? 'carry' : r.choices?.[id]; if (s.choices?.some(x => x.id === c)) p.choices[id] = c; }
    }
    if (isBattle(st.battle)) p.scene = 'kartir';
    st.part3 = p; return st;
  };
  // The debate keeps the existing battle screen and save schema, like the Part 1 finale.
  const oldNormaliseBattle = window.normaliseBattle;
  window.normaliseBattle = function (raw, st) {
    const owns = raw?.part3Chapter === true, includesOwn = raw?.questions?.some?.(x => questions.some(y => y.id === x.id));
    if (includesOwn && !owns && raw.mode !== 'review') return null;
    if (owns && (!unlocked(st) || raw.mode !== 'practice' || raw.questions?.length !== questions.length || questions.some(y => !raw.questions.some(x => x.id === y.id)))) return null;
    const b = oldNormaliseBattle.apply(this, arguments); if (!b || !owns) return b;
    Object.assign(b, {part3Chapter: true, title: TITLE, enemyName: NAME, enemyRole: ROLE, enemyPortrait: portrait(), enemyLv: 32, voicePersona: 'Orus', enemyType: 'ゾロアスター教'}); return b;
  };
  const oldGetOpponentProfile = window.getOpponentProfile;
  window.getOpponentProfile = function (b = state.battle) { return isBattle(b) ? profile() : oldGetOpponentProfile.apply(this, arguments); };
  const oldSprite = window.resolveSpeciesSpriteKey;
  window.resolveSpeciesSpriteKey = function (speciesId, nodeId, role) { return state.currentTab === 'battle' && isBattle(state.battle) && ['trainer', 'gym'].includes(role) && !speciesId ? 'sasanian_scholar' : oldSprite.apply(this, arguments); };
  const oldReplay = window.historicalBossReplay;
  window.historicalBossReplay = function (b) { return isBattle(b) ? progress().kartirCleared : oldReplay.apply(this, arguments); };
  const oldNext = window.handleNextQuestion;
  window.handleNextQuestion = function () {
    const b = state.battle, wasOpen = isBattle(b) && !b.finished, alms = state.almsCharges, already = progress().kartirCleared;
    const result = oldNext.apply(this, arguments);
    if (wasOpen && state.battle === b && b.finished) {
      const p = progress(), title = byId('battleOutcomeTitle'), desc = byId('battleOutcomeDesc');
      p.kartirBest = Math.max(p.kartirBest || 0, b.correctInBattle); p.scene = 'kartir';
      if (b.outcome === 'win') { p.kartirCleared = true; p.scene = 'verdict'; if (title) title.textContent = '最後の論戦を達成 — カルティール'; if (desc) desc.textContent = `${b.correctInBattle} / 5問正解。「言葉ではお前が勝った。」カルティールは、火の祭壇の前で背を向けた。`; if (already) state.almsCharges = alms; }
      else { if (title) title.textContent = 'カルティールの問いを、もう一度'; if (desc) desc.textContent = `${b.correctInBattle} / 5問正解。突破には4問の正解が必要です。解説を読み直して再挑戦できます。再挑戦時は全員が回復します。`; }
      updateMenu(); saveState();
    }
    return result;
  };
  const oldBattleRender = window.renderBattleState;
  window.renderBattleState = function () {
    const result = oldBattleRender.apply(this, arguments), view = byId('viewBattle');
    if (isBattle(state.battle)) {
      if (view) view.dataset.part3 = 'kartir';
      const badge = byId('battleNodeBadge'), role = byId('battleEnemyRole'), ending = byId('battleEpilogueBtn');
      if (badge) badge.textContent = TITLE; if (role) role.textContent = BADGE;
      if (ending) ending.textContent = state.battle.outcome === 'win' ? '判決のあとへ' : '第3部へ戻る';
    } else if (view) delete view.dataset.part3;
    updateMenu(); return result;
  };
  const oldEpilogue = window.openJourneyEpilogue;
  if (typeof oldEpilogue === 'function') window.openJourneyEpilogue = function () { return isBattle(state.battle) ? open() : oldEpilogue.apply(this, arguments); };
  // Mani's guidance: after the Egyptian seals (the Part 1 finale keeps its own line), point to Part 3.
  const oldDirection = window.maniDirection;
  if (typeof oldDirection === 'function') window.maniDirection = function (zone, point) {
    const r = oldDirection.apply(this, arguments);
    if ((r && r.key === 'finale') || !zone || zone.indoor || !unlocked() || progress().completed) return r;
    return {key: 'part3', text: 'アッダー、東のフーゼスターンへ来なさい。私はホルミズド・アルダシールの信徒の家にいる。旅のメニューから第3部を開きなさい。'};
  };
  const oldSidebar = window.renderFieldSidebars;
  if (typeof oldSidebar === 'function') window.renderFieldSidebars = function () { const result = oldSidebar.apply(this, arguments); updateMenu(); return result; };
  const oldJournal = window.openJourneyJournal;
  if (typeof oldJournal === 'function') window.openJourneyJournal = function () {
    const result = oldJournal.apply(this, arguments), host = byId('journeyDocument');
    if (host && unlocked()) { const section = document.createElement('section'); section.className = 'finaleJournalLink'; section.innerHTML = `<p><span>${esc('第3部')}</span> ｜ <span>${esc(PERIOD)}</span></p><h3>${esc('ベート・ラパト')}</h3><p>${esc('王の宮廷での謁見、祭司長カルティールとの論戦、牢の師との別れを描く創作の物語。')}</p>${button('open', progress().scene === 'prologue' ? '第3部へ進む' : '第3部の続きを読む')}`; host.prepend(section); }
    return result;
  };
  const oldOpenReader = window.openReader;
  window.openReader = function (key) { const result = oldOpenReader.apply(this, arguments); if (key === 'part3') byId('readerModal')?.classList.add('hasFinale'); return result; };
  document.addEventListener('click', event => {
    const control = event.target.closest?.('button'); if (!control || control.disabled) return;
    if (control.dataset.action === 'retry-battle' && isBattle(state.battle)) { event.preventDefault(); event.stopImmediatePropagation(); if (typeof closeBattleDetails === 'function') closeBattleDetails(); startBattle(true); return; }
    const action = control.dataset.part3Action; if (!action) return;
    event.preventDefault(); event.stopImmediatePropagation();
    if (action === 'open') open();
    else if (action === 'begin') showScene('roof');
    else if (action === 'choose') choose(control.dataset.choice);
    else if (action === 'advance') advance();
    else if (action === 'restart') showScene('prologue');
    else if (action === 'battle') startBattle();
    else if (action === 'rematch') startBattle(true);
    else if (action === 'chains') showScene('chains');
    else if (action === 'leave') { closeReader(); switchTab('field'); saveState(); }
  }, true);
  return {init, open, showScene, choose, advance, startBattle, isBattle, unlocked, progress, scenes, sources, questions};
})();
function initPart3World() { part3Chapter.init(); }
