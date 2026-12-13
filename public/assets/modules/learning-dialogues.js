
/* V17: learning dialogues. People met in the cities teach the history, philosophy and religion
 * of the mid-third century in short conversations. Each topic is one choice; the reply is the
 * speaker's words (in-world, game prose) followed by a 〔史料〕 note that dates the fact and names
 * the source. Facts that lie after the speaker's moment are marked 〔後の歴史〕. Learned topics are
 * kept in the travel journal with their sources. The speakers themselves are invented people.
 */
const LEARNING_DIALOGUES = (() => {
  const S = {
    skz: {title: 'Wikipedia, Shapur I’s inscription at the Ka’ba-ye Zartosht（ŠKZ, 約262年）', url: 'https://en.wikipedia.org/wiki/Shapur_I%27s_inscription_at_the_Ka%27ba-ye_Zartosht'},
    kartir: {title: 'Wikipedia, Kartir', url: 'https://en.wikipedia.org/wiki/Kartir'},
    kartirIr: {title: 'P. O. Skjærvø, “Kartīr”, Encyclopaedia Iranica（2011）', url: 'https://www.iranicaonline.org/articles/kartir/'},
    kartirSet: {title: 'Set in Stone: A Comparative Exhibit of Royal Sasanian Inscriptions, Kerdir Inscription', url: 'https://mrbossosity.github.io/set-in-stone/pages/explore/kerdir.html'},
    mithraism: {title: 'Wikipedia, Mithraism', url: 'https://en.wikipedia.org/wiki/Mithraism'},
    addaW: {title: 'Wikipedia, Mar Adda', url: 'https://en.wikipedia.org/wiki/Mar_Adda'},
    mani: {title: 'Encyclopaedia Iranica, “MANI”', url: 'https://www.iranicaonline.org/articles/mani-founder-manicheism/'},
    shab: {title: 'Encyclopaedia Iranica, “ŠĀBUHRAGĀN”（ビールーニーの引用を含む）', url: 'https://www.iranicaonline.org/articles/sabuhragan/'},
    manich: {title: 'Encyclopaedia Iranica, “MANICHEISM i. General Survey”', url: 'https://www.iranicaonline.org/articles/manicheism-1-general-survey/'},
    manichW: {title: 'Wikipedia, Manichaeism', url: 'https://en.wikipedia.org/wiki/Manichaeism'},
    adda: {title: 'W. Sundermann, “Addā,” Encyclopaedia Iranica I/5', url: 'https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/'},
    ahriman: {title: 'Wikipedia, Ahriman', url: 'https://en.wikipedia.org/wiki/Ahriman'},
    cmc: {title: 'Wikipedia, Cologne Mani-Codex', url: 'https://en.wikipedia.org/wiki/Cologne_Mani-Codex'},
    duraSyn: {title: 'Wikipedia, Dura-Europos synagogue', url: 'https://en.wikipedia.org/wiki/Dura-Europos_synagogue'},
    duraChurch: {title: 'Wikipedia, Dura-Europos church', url: 'https://en.wikipedia.org/wiki/Dura-Europos_church'},
    duraMith: {title: 'Wikipedia, Mithraeum of Dura-Europos', url: 'https://en.wikipedia.org/wiki/Mithraeum_of_Dura-Europos'},
    mishnah: {title: 'Wikipedia, Mishnah', url: 'https://en.wikipedia.org/wiki/Mishnah'},
    tariffJRS: {title: 'J. F. Matthews, “The Tax Law of Palmyra,” Journal of Roman Studies 74（1984）', url: 'https://www.cambridge.org/core/journals/journal-of-roman-studies/article/abs/tax-law-of-palmyra-evidence-for-economic-history-in-a-city-of-the-roman-east/CED2838692D345805DDC987CE74BC17A'},
    tariffOstia: {title: 'Ostia-antica.org, Portorium: Syria（パルミラ関税法）', url: 'https://ostia-antica.org/dict/topics/portorium/presentation/syria.htm'},
    tariffW: {title: 'Wikipedia, Palmyra Tariff', url: 'https://en.wikipedia.org/wiki/Palmyra_Tariff'},
    palmyraRev: {title: 'Journal of Archaeological Research（Springer, 2024）, パルミラ研究の概観', url: 'https://link.springer.com/10.1007/s10814-024-09203-8'},
    longinus: {title: 'Wikipedia, Cassius Longinus (philosopher)', url: 'https://en.wikipedia.org/wiki/Cassius_Longinus_(philosopher)'},
    catSchool: {title: 'Wikipedia, Catechetical School of Alexandria', url: 'https://en.wikipedia.org/wiki/Catechetical_School_of_Alexandria'},
    origen: {title: 'Wikipedia, Origen', url: 'https://en.wikipedia.org/wiki/Origen'},
    decian: {title: 'Wikipedia, Decian persecution', url: 'https://en.wikipedia.org/wiki/Decian_persecution'},
    eus620: {title: 'エウセビオス『教会史』6.20（Lake訳, Perseids）', url: 'https://fgh.perseids.org/read/greekLit/tlg2018/tlg002/1st1K-eng1/6.20-6.39'},
    eus638: {title: 'エウセビオス『教会史』6.33–6.39（Lake訳, Perseids）', url: 'https://cts.perseids.org/read/greekLit/tlg2018/tlg002/1st1K-eng1/6.33-6.39'},
    eus639: {title: 'エウセビオス『教会史』6.39（NPNF訳, BKV）', url: 'https://bkv.unifr.ch/works/cpg-3495/compare/kklisiastik-stora/184/the-church-history-of-eusebius'},
    eus713: {title: 'エウセビオス『教会史』7.13（NPNF訳, CCEL）', url: 'https://www.ccel.org/ccel/schaff/npnf201.iii.xii.xiv.html'},
    feltoe: {title: 'C. L. Feltoe, The Letters and Other Remains of Dionysius of Alexandria, 序論「平和の回復」（CCEL）', url: 'https://ccel.org/ccel/feltoe/dionysius.dionysius.intro.i12.html'},
    plague: {title: 'Wikipedia, Plague of Cyprian', url: 'https://en.wikipedia.org/wiki/Plague_of_Cyprian'},
    porphyry: {title: 'ポルフュリオス『プロティノス伝』（MacKenna訳, sacred-texts）', url: 'https://sacred-texts.com/cla/plotenn/enn001.htm'},
    plotBrit: {title: 'Encyclopaedia Britannica, Plotinus', url: 'https://www.britannica.com/biography/Plotinus'},
    plotW: {title: 'Wikipedia, Plotinus', url: 'https://en.wikipedia.org/wiki/Plotinus'},
    plotLoeb: {title: 'Plotinus I, Loeb Classical Library 440（内容紹介）', url: 'https://www.harvard.com/book/9780674994843'},
    plotWHE: {title: 'World History Encyclopedia, Plotinus', url: 'https://worldhistory.org/Plotinus'},
    hermetica: {title: 'Wikipedia, Corpus Hermeticum', url: 'https://en.wikipedia.org/wiki/Corpus_Hermeticum'},
    alexLyc: {title: 'Wikipedia, Alexander of Lycopolis', url: 'https://en.wikipedia.org/wiki/Alexander_of_Lycopolis'},
    madi: {title: 'Wikipedia, Medinet Madi library', url: 'https://en.wikipedia.org/wiki/Medinet_Madi_library'},
    memnon: {title: 'Wikipedia, Colossi of Memnon', url: 'https://en.wikipedia.org/wiki/Colossi_of_Memnon'},
    esnaArch: {title: 'Archaeology 2025年3・4月号, An Egyptian Temple Reborn', url: 'https://archaeology.org/issues/march-april-2025/features/an-egyptian-temple-reborn/'},
    philae: {title: 'H. Kockelmann, Philae, UCLA Encyclopedia of Egyptology（2012）', url: 'https://escholarship.org/uc/item/1456t8bn'},
    muziris: {title: 'F. De Romanis, “Of a Commercial Enterprise to Muziris (on SB XVIII 13167 again)”, Topoi Suppl. 15', url: 'https://art.torvergata.it/bitstream/2108/192383/2/DeRomanis_Topoi-Suppl15.pdf'},
    muzirisBook: {title: 'F. De Romanis, Indo-Roman Pepper Trade and the Muziris Papyrus（Oxford, 2020）', url: 'https://mitpressbookstore.mit.edu/book/9780198842347'},
    muzirisGAC: {title: 'Google Arts & Culture, Muziris Papyrus（L. Cassonの評価を引用）', url: 'https://artsandculture.google.com/asset/muzuris-papyrus/pgEfEaSKzCNECw?hl=en'},
    mcdonald: {title: 'B. McDonald, The Downturn of Egypt’s Eastern Desert in the Middle Roman Imperial Period, JEA 110（2024）', url: 'https://doi.org/10.1177/03075133241273454'},
    truths: {title: 'Encyclopaedia Britannica, Four Noble Truths', url: 'https://www.britannica.com/topic/Four-Noble-Truths'},
    paul: {title: 'Wikipedia, Paul of Samosata', url: 'https://en.wikipedia.org/wiki/Paul_of_Samosata'}
  };

  // [id, question, the speaker's words, 〔史料〕 note, source keys, journal title, period]
  const T = (id, q, say, note, src, title, period) => ({id, q, say, note, src, title, period});
  const LOOK = {
    persian: (tunic, mantle) => ({sex: 'm', skin: '#a67a58', hair: '#1c1510', hairStyle: 'short', beard: 'full', tunic, len: 'knee', trousers: '#6a5642', boots: '#3a2a1e', belt: '#2f2219', head: 'kolah', headCol: '#ddd3c0', mantle: mantle ? {style: 'shawl', color: mantle} : null, props: ['codex']}),
    hearer: {sex: 'f', skin: '#a77a5c', hair: '#1d140e', hairStyle: 'long', beard: 'none', tunic: '#e4dccb', len: 'ankle', belt: '#8a6a4a', head: 'veil', headCol: '#f0ead8', props: ['basket']},
    jew: {sex: 'm', skin: '#a8785a', hair: '#3a3028', hairStyle: 'curly', beard: 'full', beardCol: '#4a4038', tunic: '#d8cfb9', len: 'ankle', belt: '#6a5236', mantle: {style: 'shawl', color: '#ece4d0'}, props: ['scroll']},
    palmyrene: {sex: 'm', skin: '#a37452', hair: '#2a1e15', hairStyle: 'curly', beard: 'short', tunic: '#c7b08a', len: 'knee', trousers: '#7b5739', boots: '#4a3624', belt: '#3a2a1c', mantle: {style: 'cape', color: '#5a2f4e'}, props: ['scroll']},
    reader: {sex: 'm', skin: '#a8785a', hair: '#2a2018', hairStyle: 'short', beard: 'short', tunic: '#e4dccb', len: 'ankle', belt: '#7a5a3a', mantle: {style: 'diag', color: '#4f5f7a'}, props: ['codex']},
    philosopher: {sex: 'm', skin: '#b08262', hair: '#5a5248', hairStyle: 'short', beard: 'long', beardCol: '#7a7268', tunic: '#e8e1d0', len: 'ankle', mantle: {style: 'diag', color: '#7d6a52'}, props: ['scroll']},
    egyptian: {sex: 'm', skin: '#8c5c3e', hair: '#1a120c', hairStyle: 'short', beard: 'none', tunic: '#e8e1d0', len: 'knee', belt: '#b8a274', head: 'cap', headCol: '#d8cdb4', props: ['staff']},
    sailor: {sex: 'm', skin: '#8f6040', hair: '#6a6258', hairStyle: 'short', beard: 'short', beardCol: '#8a837a', tunic: '#9d8c6a', len: 'knee', belt: '#4a3a2a', head: 'cap', headCol: '#c9b48a', props: []},
    indian: {sex: 'm', skin: '#6f432b', hair: '#120c08', hairStyle: 'short', beard: 'short', tunic: '#efe4c9', len: 'ankle', belt: '#a5672d', head: 'turban', headCol: '#e9dcc0', mantle: {style: 'shawl', color: '#b9893f'}, props: []},
    keeper: {sex: 'm', skin: '#a8785a', hair: '#8b857b', hairStyle: 'short', beard: 'full', beardCol: '#9a948a', tunic: '#d9d3c4', len: 'ankle', mantle: {style: 'shawl', color: '#6a5a4a'}, props: ['codex']},
    stenographer: {sex: 'm', skin: '#ad7f60', hair: '#2a2018', hairStyle: 'short', beard: 'none', tunic: '#e2d9c4', len: 'knee', belt: '#5e4029', props: ['scroll']},
    archer: {sex: 'm', skin: '#a37452', hair: '#2a1e15', hairStyle: 'curly', beard: 'short', tunic: '#a0562f', len: 'knee', trousers: '#6a5642', boots: '#3a2a1e', belt: '#3a2a1c', head: 'cap', headCol: '#c9b48a', mantle: {style: 'cape', color: '#3a4a5a'}, props: []},
    deacon: {sex: 'm', skin: '#a6785a', hair: '#3a3028', hairStyle: 'short', beard: 'full', tunic: '#ddd3bc', len: 'ankle', belt: '#6a5236', mantle: {style: 'diag', color: '#6c4a3a'}, props: ['codex']}
  };

  const PEOPLE = [
    {key: 'ctes_scribe', zones: ['ctesiphon'], at: [10, 6], name: '王の書記局の写字生 ダードウェー', sprite: 'sasanian_scholar', look: LOOK.persian('#94462f', null),
      role: '学びの対話 · サーサーン朝の宮廷と王の碑文', place: 'クテシフォン',
      opening: '王の命令書を写すのが、わたしの仕事だ。宮廷と王のことなら、少しは話せるよ。何から聞きたい？',
      topics: [
        T('shapur', 'シャープール王は、ローマとどう戦ったの？',
          '王の中の王シャープールさまは、ゴルディアヌス帝の軍をミシケーで破られた。皇帝はそこで倒れ、跡を継いだフィリップスは和を結んで五十万デナリウスを払った。宮廷ではそう語られている。',
          'シャープール1世はのちに、カアバ・イェ・ザルドシュトの壁に中世ペルシア語・パルティア語・ギリシア語の三言語碑文（約262年）を刻ませた。ミシケーの戦い（242／244年）、フィリップスの50万デナリウス（244年）、エデッサの戦いでのウァレリアヌス捕縛を記す。王の側から見た戦果の記録として読む必要がある。',
          ['skz'], 'シャープール1世の三言語碑文', '242–262年ごろ'),
        T('fires', '王は神々のために何をしたの？',
          '王は勝利のあと、王家の方々の名のもとに聖なる火を据えさせた。その火を守る祭司たちも、宮廷で重んじられている。',
          '同じ三言語碑文は、王家の一人ひとりを記念して聖なる火を設けたと述べる。王の高官の名簿（§49）には、宗教職としてただ一人、祭司カルティールの名が現れる。',
          ['skz', 'kartirIr'], '王家を記念する聖なる火', '約262年の碑文'),
        T('kartir', 'カルティールという祭司は？',
          '王から祭司たちの取り仕切りを任された方だ。儀礼を行い、ワフラームの火を据え、祭司たちを満ち足りさせるのが務めだという。この館の奥の火壇の前におられるよ。',
          'シャープール1世の碑文で彼は「エーフルベドのカルティール」と呼ばれる。〔後の歴史〕ホルミズド1世から帽子と帯を授かって「オフルマズドのモウベド」となり、バハラーム2世のもとで全国のモウベド・判事（ダードワル）となった。マニはバハラーム1世の時代（274年または277年）に獄中で没し、カルティールらの働きかけがあったとされる。',
          ['kartirIr', 'kartir', 'mani'], '祭司カルティールの経歴', '260年ごろ〜3世紀末'),
        T('dualism', '火の祭司たちは、何を信じているの？',
          '善き神オフルマズドに、敵対する霊アフレマンが逆らっている。けれど世の終わりには、アフレマンは滅ぼされ、オフルマズドの支配だけが残る、と祭司たちは教える。',
          'サーサーン朝の神学はアフレマン（アヴェスター語アンラ・マンユ）を至高神オフルマズドと対称的に対立する存在へ高めたが、神としての崇拝は認めなかった。終末の浄化（フラショーケレティ）でアフレマンは無に帰すとされる。光と闇を対置するマニの教えと比べてみよう。',
          ['ahriman'], 'オフルマズドとアフレマン', 'サーサーン朝期の教説'),
        T('mithra', 'ミスラ神とローマのミトラスは同じ？',
          'ミスラは、ずっと昔から敬われてきた神で、わたしたちの祭司も祈りの中でその名を挙げる。西のローマの兵士たちも「ミトラス」という神を拝むと聞くが、同じ神と言えるかどうか……。',
          'ローマのミトラスは、ゾロアスター以前からの古いイランの神で、のちゾロアスター教にも組み込まれたミスラの名を受け継ぐ。しかしイランのミスラが牛を屠ったという証拠はなく、名の由来とローマの密儀の中身は分けて考える必要がある。',
          ['mithraism'], 'イランのミスラとローマのミトラス', 'イランの古い神／1〜4世紀のローマの密儀'),
        T('mani_court', 'マニは王に会ったの？',
          'インドから戻られた後、王にお目にかかり、王に献じる書を差し出されたと聞く。王は国のうちで教えを説くことを許された、そうだ。',
          'Iranicaによれば、マニは240–242年にインド（トゥーラーン）へ旅し、戻っておそらく241／242年にシャープール1世に謁見して『シャーブフラガーン』を献じ、布教の許しを得た。年代には諸説がある。',
          ['mani', 'shab'], 'マニとシャープール1世の謁見', '241／242年ごろ')]},

    {key: 'ctes_hearer', zones: ['v13_ctes_river', 'ctesiphon'], at: [6, 6], name: '光の教えの聴聞者 マーフドゥフト', sprite: 'oasis_healer', look: LOOK.hearer,
      role: '学びの対話 · マニの教え', place: 'ティグリスの荷揚げ場',
      opening: 'あなたも光の教えの使徒なのですね。わたしは聴聞者です。選ばれた方々に食事を運ぶのが、わたしたちの務め。教えのことを話しましょうか。',
      topics: [
        T('twoprinciples', '光と闇の二つの原理とは？',
          'はじめに光の世界と闇の世界がありました。光の世界は偉大なる父が治め、闇はそれを侵そうとした。わたしたちの世界は、その戦いで光が闇に捕らえられたところから始まるのです。',
          'マニ教の二元論は、光の世界（偉大なる父）と闇の世界を立てる。始原の人が闇に捕らわれ、生ける霊が十の天と八つの地を造り、第三の創造で光の救出が進む、という三段階の宇宙論を説く。Iranicaは救済史の「三つの日（時代）」を挙げる。',
          ['manichW', 'manich'], '光と闇の二原理と三つの時', 'マニの教説（3世紀）'),
        T('elect', '選ばれた者と聴聞者は、どう違うの？',
          '選ばれた方々は厳しい戒めを守り、畑を耕さず、食べ物も自分では作りません。わたしたち聴聞者は易しい戒めを守り、あの方々に食事と衣と住まいを差し上げるのです。',
          'Iranicaによれば、教会の核は選ばれた者（エレクト）で、厳格な五つの戒めに従った。聴聞者には十のより易しい戒めがあり、主な義務は選ばれた者だけへの施し、すなわち食事・衣服・住まいの提供だった。選ばれた者は食物の収穫や調理をしなかった。',
          ['manich', 'manichW'], '選ばれた者と聴聞者', 'マニ教会の制度'),
        T('hierarchy', '教会には、どんな役目の人がいるの？',
          '師のもとに十二人の教師、七十二人の司教、三百六十人の長老がいる、と教えられました。あなたがたのように、遠い国へ遣わされる方もいるのですね。',
          'Iranicaによれば、理想としては教師12人・司教72人・長老360人で、マニの後継者は「アルケーゴス」と呼ばれた。宣教史の断片は、教師パッティーグと司教アッダーらがローマ領へ遣わされたと伝える。',
          ['manich', 'adda'], 'マニ教会の位階', 'マニ教会の制度'),
        T('books', 'マニは、どんな書物を書いたの？',
          '師は教えが曲げられないよう、ご自分で書物を書かれました。絵でも教えを示されたのです。歌や物語も、光を伝える道具なのですよ。',
          'マニは七つの著作のうち六つをシリア語（アラム語）で、『シャーブフラガーン』を中世ペルシア語で書いた。『大福音書』『生命の宝』『プラグマテイア』『秘儀の書』『巨人の書』『書簡』などが伝わる。Iranicaは絵の書（エイコーン）にも触れ、マニを絵・音楽・物語を教えに用いた才ある芸術家と評す。',
          ['manichW', 'mani', 'manich'], 'マニの書物と絵の書', '3世紀'),
        T('adda', 'アッダーとは、どんな人だと伝わるの？',
          '師の最も早い弟子のお一人で、司教としてローマの国へ遣わされる方だと聞いています。アレクサンドリアまで光の教えを届ける、と。',
          'Iranica（Sundermann）は、ケルン・マニ写本を根拠にアッダーをマニの最も早い弟子の一人とし、宣教史の断片は彼が司教としてローマ領へ遣わされ、アレクサンドリアに達したと伝える。派遣年はシェーダーの244〜261/262年説が有力で、241年ごろとする説には問題が残る。260〜261年ごろにはカルハー（キルクーク）で活動し、キリスト教の論争書は彼が著作も残したと伝える。英語版Wikipediaは彼を「マニの十二使徒の一人」とするが、Iranicaはこの表現を用いていない。',
          ['adda', 'addaW'], 'アッダーの伝承と年代', '241年ごろ／244〜261/262年')]},

    {key: 'dura_teacher', zones: ['dura'], at: [8, 4], name: '会堂の教師 ヨハナン', sprite: 'greek_philosopher', look: LOOK.jew,
      role: '学びの対話 · ドゥラの祈りの家々', place: 'ドゥラ・エウロポス',
      opening: '会堂の壁の絵を見に来たのかい。この町では、いろいろな祈りが隣り合っている。どこの話をしようか。',
      topics: [
        T('synagogue', '会堂の壁には何が描かれているの？',
          '建て直したばかりの会堂の壁には、聖書の場面がいくつも描かれている。イサクの奉献、燃える柴の前のモーセ、海を渡る民、エゼキエルの幻……。字を読めない人も、絵で物語を思い出せるんだ。',
          'アラム語銘文は会堂の最後の建設段階を244年、タイルの銘は寄進者を245年とする。壁画はヘブライ語聖書の約58場面で、律法の板を受けるモーセ、巻物を持つエズラなども含む。壁画は今、ダマスカス国立博物館に会堂内と同じ配置で保存されている。',
          ['duraSyn'], 'ドゥラの会堂の壁画', '244／245年'),
        T('mishnah', 'あなたたちは何を学んでいるの？',
          '律法と、先生たちの言い伝えだ。ユダ・ハナシ先生がまとめたミシュナーは、種・祭日・女・損害・聖なるもの・清さの六つの巻に分かれている。',
          'ミシュナーは伝統的にユダ・ハナシの最終編纂とされ、2世紀末〜3世紀初頭に成立した。主にミシュナー・ヘブライ語（一部ユダヤ・アラム語）で書かれ、6つの巻（セデル）・63の篇からなる。バビロニア・タルムードはその注解である。',
          ['mishnah'], 'ミシュナーの六つの巻', '2世紀末〜3世紀初頭'),
        T('church', 'キリスト教徒は、どこで集まっているの？',
          '城壁の近くの、ふつうの家だよ。中庭に面した広間で集まり、小さな部屋には洗礼の水盤がある。その部屋の天井は、星をちりばめた青だそうだ。',
          '232/233年の銘のある住宅が、240/241年ごろ集会所に改装された。壁画は洗礼室だけにあり、良き羊飼い、中風の人の癒し、水の上を歩くキリストとペトロ、墓に向かう女たちが描かれる。最も早く確認された家の教会で、コンスタンティヌス以前の唯一のキリスト教の礼拝建築である。',
          ['duraChurch'], 'ドゥラの家の教会と洗礼室', '240/241年ごろ'),
        T('embankment', '城壁に土を盛っているのは、なぜ？',
          '東の王の軍勢に備えて、城壁の内側を土で固めているんだ。壁ぎわの家も、会堂も、土の下に埋められるかもしれない。',
          '〔後の歴史〕256–257年のサーサーン朝の包囲に備え、城壁に接する建物は砂で埋められた。町はその後放棄されて再び住まれなかったため、埋もれた会堂・家の教会・ミトラス神殿の壁画が残った。会堂の建物は2014年ごろ内戦で破壊されたと伝えられる。',
          ['duraSyn', 'duraMith'], '包囲に備えた土塁と壁画の保存', '256–257年')]},

    {key: 'dura_mithraist', zones: ['dura'], at: [4, 3], name: 'ミトラス信徒の弓兵 ザブディボル', sprite: 'palmyra_noble', look: LOOK.archer,
      role: '学びの対話 · ミトラスの密儀', place: 'ドゥラ・エウロポス',
      opening: '祭りの夜には、仲間と同じ卓を囲む。ミトラスの話を聞きたいのか？ 秘儀の中身は言えないが、外から見えることなら話そう。',
      topics: [
        T('tauroctony', '神殿の正面には何があるの？',
          '牛を屠るミトラスの像だ。どの神殿にも必ずある。神殿そのものは、ミトラスが牛を運び込んで屠った洞窟をかたどっているんだ。',
          'どのミトラス神殿（ミトラエウム）でも、中心は牛を屠るミトラスの像（タウロクトニー）で、神殿は神が牛を運んで屠った洞窟を表した。ドゥラの神殿には、168年に奉納された浮彫と、見物人を加えた後の浮彫の2面がある。',
          ['mithraism', 'duraMith'], '牛を屠るミトラス', '1〜4世紀'),
        T('grades', '信徒にも位があるの？',
          '入信した者は七つの位を一つずつ昇る。大鴉、花婿、兵士、獅子、ペルシア人、太陽の走者、そして父だ。わたしはまだ兵士の位さ。',
          'ミトラスの密儀の七つの位階は、下からコラクス（大鴉）、ニュンフス（花婿）、ミレス（兵士）、レオ（獅子）、ペルセス（ペルシア人）、ヘリオドロムス（太陽の走者）、パテル（父）。',
          ['mithraism'], '七つの位階', '1〜4世紀'),
        T('members', 'どんな人が信徒になるの？',
          '兵士が多いが、商人や関税の役人、書記もいる。女はいない。男だけの集まりなんだ。',
          'R. ゴードンらは、この祭儀は男性だけのものだったと結論する。信徒には兵士が多く、商人、関税の役人、下級の官吏も見られる。ローマ軍の中で1〜4世紀に広まり、2〜3世紀に最も盛んだった。',
          ['mithraism'], 'ミトラスの信徒たち', '2〜3世紀が最盛期'),
        T('origin', 'ミトラスはペルシアの神なの？',
          'ミトラスの名は東から来た、と仲間は言う。けれど、この神殿で行う儀式がペルシアの祭司たちのしていることと同じかどうかは、わたしには分からない。',
          'キュモンはローマのミトラス教を「マズダ教のローマ的形態」とみたが、R. ゴードンは西方のミトラスの秘儀を「まったく新しい創造」とした。名はイランの神ミスラに由来するが、イランのミスラが牛を屠ったという証拠はない（ユランシー）。イランの要素がどこまで残ったかは今も議論が続く。「ペルシア由来の宗教」と一言で言い切ることはできない。',
          ['mithraism'], 'ミトラスの起源をめぐる議論', '研究史（20世紀〜）'),
        T('dura_mithraeum', 'この町の神殿は、誰が建てたの？',
          '最初は百年ほど前、家の一室に造られたそうだ。パルミラから来た弓兵の隊が奉納を重ね、ローマの兵が広げてきた。',
          '神殿は168年ごろ私邸の一室に始まり、171年には第20パルミラ人歩兵隊の兵士らの奉納銘がある。210年の改修は百人隊長が監督し、240年にも拡張された。壁の人物像をゾロアスターとオスタネスとみたキュモンの説は、今は退けられている。〔後の歴史〕256年、サーサーン朝との戦いに備えて埋められ、城壁の一部となった。今はイェール大学美術館に移築されている。',
          ['duraMith'], 'ドゥラのミトラス神殿', '168–256年')]},

    {key: 'palmyra_clerk', zones: ['palmyra'], at: [8, 7], name: '関税の帳簿係 ヤルハイ', sprite: 'palmyra_noble', look: LOOK.palmyrene,
      role: '学びの対話 · 隊商都市の制度と学者', place: 'タドモル／パルミラ',
      opening: '荷を通すなら、税を払ってもらうよ。ここでは、決まりがちゃんと石に刻まれているんだ。何が知りたい？',
      topics: [
        T('tariff', '税の決まりは、どこに書いてあるの？',
          '百年以上前に、町の評議会が税の決まりを改めて、大きな石に刻ませた。運び込む品、運び出す品、町の中での商いごとに、払う額が決まっているんだ。',
          '137年、パルミラの評議会は輸出入品と市内のサービスに課す税の規定を改訂・公布した（パルミラ関税法）。幅5.45 mの石碑で、1881年に見つかり、1904年からサンクトペテルブルクのエルミタージュ美術館に展示されている。',
          ['tariffJRS', 'tariffOstia'], 'パルミラ関税法（137年）', '137年'),
        T('bilingual', 'どうして二つの言葉で書くの？',
          '役人も商人も、どちらかの言葉なら読めるからさ。ギリシア語の世界と、この土地の言葉の世界が、ここで重なっているんだ。',
          '関税法はギリシア語とパルミラ・アラム語の二言語で刻まれ、Matthews（1984）は帝国東方属州における古典文化と地域文化の関係を示す重要文書とする。石に刻まれたアラム語碑文として最長である。',
          ['tariffJRS', 'tariffW'], '二言語の碑文', '137年'),
        T('longinus', 'アテナイの学者ロンギノスを知ってる？',
          'アテナイで教えている名高い先生だろう。若いころはアレクサンドリアでアンモニオスに学んだと聞く。弟子にはポルフュリオスという若者もいるそうだ。',
          'カッシオス・ロンギノス（約213–273年）はアンモニオス・サッカスと異教徒のオリゲネスに学び、アテナイで教えた。〔後の歴史〕のちパルミラの女王ゼノビアに独立を勧める助言者となり、アウレリアヌスが反乱を鎮めた後、273年に処刑された。プロティノスは彼の『第一原理について』を読み、学者ではあっても哲学者ではない、と評したという。',
          ['longinus'], '弁論家ロンギノス', '約213–273年'),
        T('rulers', 'この町を率いているのは誰？',
          'オダイナトさまの家が、この町でいちばん力を持っている。隊商も兵も、あの家の言葉で動くんだ。',
          '〔後の歴史〕オダイナトは267年に没し、未亡人ゼノビアが帝国的な権力を求めたが、272年と273年のローマによる征服と町の略奪で終わった。',
          ['palmyraRev'], 'オダイナトとゼノビア', '260年代〜273年')]},

    {key: 'alex_reader', zones: ['alexandria'], at: [6, 6], name: '教会の朗読者 サラピオン', sprite: 'pattig', look: LOOK.reader,
      role: '学びの対話 · アレクサンドリアの教会と迫害', place: 'アレクサンドリア',
      opening: '主教さまの手紙を書き写しているところです。この十年ほど、町ではつらいことが続きました。何をお話ししましょう。',
      topics: [
        T('school', 'この町の教理学校のことを教えて。',
          'パンタイノス先生に始まり、クレメンス先生、オリゲネス先生、ヘラクラス先生、そして今の主教ディオニュシオスさまへと受け継がれてきた学校です。',
          '教理学校の長はパンタイノス（180年ごろ）、クレメンス（202年にセプティミウス・セウェルスの迫害でパレスティナへ逃れる）、オリゲネス（203年から）、ヘラクラス（231年まで）、ディオニュシオス（231–247年）と続く。オリゲネスは聖書の字義・道徳・霊的（寓意的）の意味を区別した。',
          ['catSchool', 'origen'], 'アレクサンドリアの教理学校', '180–247年'),
        T('decius', 'デキウス帝の時、何があったの？',
          'すべての人が、役人と証人の前で神々に犠牲を捧げて香を焚き、証明書を受け取るよう命じられたのです。ユダヤの人々は除かれました。拒んだ人は捕らえられました。',
          'デキウスは249年に即位し、250年1月3日のユピテルへの年ごとの犠牲の後に勅令を出した（本文は失われた）。ローマのファビアヌス、アンティオキアのバビュラス、エルサレムのアレクサンドロスは犠牲を拒んで命を落とした。',
          ['decian', 'eus639'], 'デキウス帝の犠牲令', '250年'),
        T('libellus', '証明書には、何と書いてあるの？',
          '「わたしは生涯、神々に犠牲を捧げてきました。いま命令に従い、あなたがたの前で再び捧げました」……そんな文句です。役人と証人が署名するのです。',
          '犠牲の証明書（リベッルス）は主にエジプトから数多く出土している。台詞はその一つ、女祭司アウレリア・アンモヌースの証明書の文言を訳したもの。',
          ['decian'], '犠牲の証明書（リベッルス）', '250年'),
        T('plague', '町を襲った疫病のことを聞かせて。',
          '人がつぎつぎに倒れ、町じゅうが嘆きと泣き声に満ちました。主教さまは手紙に、その悲しみを書いておられます。信徒たちは、病む人を見捨てずに看病しました。',
          'いわゆるキュプリアヌスの疫病（約249–262年）。アレクサンドリアのディオニュシオスは町の嘆きを書簡に記し、カルタゴのキュプリアヌスは『死について』で症状と信仰を論じ、病む人と貧しい人を助けよと説いた。ローマで1日5000人が死んだという報告もあるが、確かめられる記録はない。',
          ['plague'], 'キュプリアヌスの疫病', '約249–262年'),
        T('gallienus', '迫害は、どうやって終わったの？',
          'ウァレリアヌス帝がペルシアの王に捕らえられた後、子のガリエヌス帝が迫害をやめさせました。主教さまたちに宛てた勅答で、礼拝の場所を返すよう命じられたのです。',
          'エウセビオス『教会史』7.13は、ガリエヌスがディオニュシオス、ピンナス、デメトリオスら主教に宛てた勅答を引く。礼拝の場所から人々を退かせるよう命じ、別の勅令で墓地の回復も認めた。Feltoeは迫害が260年秋まで続いたとする。',
          ['eus713', 'feltoe'], 'ガリエヌスの勅答', '260年ごろ')]},

    {key: 'alex_philosopher', zones: ['alexandria_mouseion', 'v13_alex_serapeum', 'v13_alex_bookmarket'], at: [8, 6], name: '哲学を学ぶ書記 ヘルミアス', sprite: 'greek_philosopher', look: LOOK.philosopher,
      role: '学びの対話 · プラトン派とヘルメス文書', place: 'アレクサンドリア',
      opening: 'アンモニオス先生のことを聞いたことはあるかい。先生は何も書き残さなかったから、話して伝えるしかないんだ。',
      topics: [
        T('ammonius', 'アンモニオス・サッカスとは？',
          '独学で哲学を究めた方だ。プロティノスという若者は、どの先生にも満足できずにいたが、アンモニオス先生の講義を聞いて「この人こそ探していた人だ」と叫び、それから十一年も学んだ。',
          'ポルフュリオス『プロティノス伝』3による。プロティノスは28歳で哲学に向かい、アンモニオスのもとで11年学んだ。ヘレンニオス、オリゲネス、プロティノスは師の教えを明かさない約束をしたという。',
          ['porphyry', 'plotBrit'], 'アンモニオスとプロティノス', '230年代〜242年'),
        T('plotinus_east', 'プロティノスは、なぜ東へ向かったの？',
          'ペルシア人とインド人の知恵を学びたくて、ゴルディアヌス帝のペルシア遠征に加わったのさ。だが帝はメソポタミアで命を落とし、彼はやっとのことでアンティオキアへ逃れたそうだ。',
          '『プロティノス伝』3：遠征に加わったとき38歳。ゴルディアヌス3世のペルシア遠征は242年に始まった。プロティノスはアンティオキアに逃れ、40歳でフィリップス帝の治世にローマに落ち着いた。',
          ['porphyry', 'plotBrit'], 'プロティノスの東方遠征', '242–244年ごろ'),
        T('enneads', 'プロティノスの本は、読めるの？',
          'ローマで講義を始めてから、ずいぶん後になって書き始めたらしい。いずれ弟子がまとめるだろうね。',
          '〔後の歴史〕プロティノスは253年に書き始め、270年に66歳で没した。弟子ポルフュリオスが論考を9篇ずつ6組に編み『エンネアデス』とした。一者・知性・魂の三つの原理を説く。「新プラトン主義」は19世紀の歴史家による呼び名である。',
          ['plotLoeb', 'plotW'], 'プロティノスと『エンネアデス』', '253–270年'),
        T('hermetica', 'ヘルメスの書とは？',
          '三倍偉大なヘルメスの名で伝わる、ギリシア語の書物だ。そのヘルメスは、この国の神トトと重ねられている。なかでも最初の『ポイマンドレース』がいちばん名高い。',
          '『ヘルメス文書』の諸論考はおよそ100–300年に書かれた。ヘルメス・トリスメギストスはギリシアのヘルメスとエジプトのトトを合わせた像である。冒頭の『ポイマンドレース』が最もよく知られ、長く文書全体の名にも用いられた。',
          ['hermetica'], 'ヘルメス文書', '約100–300年')]},

    {key: 'lyco_teacher', zones: ['lycopolis'], at: [8, 6], name: 'プラトン派の教師 アポロファネス', sprite: 'greek_philosopher', look: LOOK.philosopher,
      role: '学びの対話 · リュコポリスと東から来た教師たち', place: 'リュコポリス',
      opening: 'この町の学び舎にも、近ごろ東から来た教師たちが顔を出す。若い者たちは面白がっているよ。君もその一人かね。',
      topics: [
        T('plotinus_born', 'この町の生まれの哲学者はいる？',
          'ローマで名高いプロティノスは、この町の生まれだと言う者がいる。もっとも本人は、生まれや家族のことを語りたがらなかったそうだが。',
          'プロティノスの生地をリュコポリスとする伝えがあるが確実ではない。ポルフュリオスは、師が身体の内にあることを恥じるかのようだったと伝え、生地や家族のことはほとんど書き残していない。',
          ['plotWHE', 'porphyry'], 'プロティノスとリュコポリス', '3世紀'),
        T('papos', '東から来た教師たちとは？',
          '学生のふりをして講義に加わり、仲間を何人も自分たちの教えに引き入れた者がいる、と噂になっている。光と闇の話をするそうだ。',
          '〔後の歴史〕リュコポリスのアレクサンドロス（中期プラトン主義の影響を受けた新プラトン派の異教の哲学者）は、277–297年ごろの著作でマニ教を論駁した。エジプトに来た最初の宣教者としてパポスとトマスの名を挙げ、彼らが学生を装って仲間を改宗させたと記す。',
          ['alexLyc'], 'アレクサンドロスのマニ教論駁', '277–297年ごろ'),
        T('cmc', 'マニは、どんな子ども時代を？',
          '洗礼をくり返す人々の村で育ち、若いうちに「双子」と呼ぶ天の伴侶から啓示を受けた、と東の教師たちは語っている。',
          'その詳細はケルン・マニ写本（ギリシア語、5世紀ごろの写本、アラム語からの翻訳）に伝わる。4.5×3.8 cmで現存最小の古代の書物とされ、アシュート（古代リュコポリス）付近で見つかったと言われるが、正確な出土地は不明。マニがエルカサイ派の洗礼者の中で育ち、伴侶（シュジュゴス）から啓示を受けたことを記す。',
          ['cmc', 'mani'], 'ケルン・マニ写本が伝える若きマニ', '写本は5世紀ごろ'),
        T('lycopolitan', 'この土地の言葉で、教えは書かれるの？',
          'ギリシア文字にいくつか字を足して、この土地のエジプトの言葉を書く人たちがいる。いつか光の教えも、その言葉で書かれるかもしれないね。',
          '〔後の歴史〕1929年にファイユームのメディネト・マーディで見つかったマニ教のコプト語写本は、リュコポリス方言で書かれている（写本は5世紀ごろとされる）。写本はベルリンとダブリンのチェスター・ビーティ図書館に分かれて所蔵される。',
          ['madi'], 'リュコポリス方言のマニ教写本', '写本は5世紀ごろ')]},

    {key: 'thebes_guide', zones: ['v13_thebes_west', 'thebes'], at: [8, 6], name: '巨像の案内人 パメンテス', sprite: 'egyptian_priest', look: LOOK.egyptian,
      role: '学びの対話 · メムノンの巨像と神殿の文字', place: 'テーベ西岸',
      opening: 'メムノンの像を見に来たのかい。昔は夜明けに声をあげたものだが……。何を話そうか。',
      topics: [
        T('memnon_song', '像が声をあげたって？',
          '上半身が地震で崩れてから、残った下半身が夜明けに鳴くようになったんだ。ハドリアヌス帝もお后と一緒に聞きにいらした。台座には、聞いた人も聞けなかった人も、言葉を刻んでいったよ。',
          '前27年の大地震で北側の巨像は腰から上が崩れたという。残った部分は日の出から1〜2時間のうちに「歌う」とされ、台座には訪問者の銘文が約90残る。ユリア・バルビッラの詩は130年11月のハドリアヌスとサビナの訪問を記す。',
          ['memnon'], 'メムノンの巨像の声', '前27年〜後2世紀'),
        T('memnon_silent', '今は、もう鳴かないの？',
          '上に石を積み直してから鳴かなくなった、と言う者が多いね。セウェルス帝が直させたという話だ。',
          '上部の砂岩の段は後に積まれた。地元の伝えは約199年のセプティミウス・セウェルスの修復とし、その重みで音が止んだとされる。ただし声の最後の確かな記録は196年で、修復との前後関係は確かではない。',
          ['memnon'], '黙った巨像', '196–199年ごろ'),
        T('last_hieroglyphs', '神殿の文字を刻む人は、まだいるの？',
          'エスナでは今も、クヌム神殿の列柱室に皇帝の名を刻んでいるよ。デキウス帝の名まで彫ったそうだ。',
          'エスナの列柱室の浮彫と彩色はデキウス帝（249–251年）の時代まで続いた。〔後の歴史〕年代のわかる最後のヒエログリフ銘文は、フィラエ島ハドリアヌス門の394年8月24日のものである。',
          ['esnaArch', 'philae'], 'エスナとフィラエ — 最後のヒエログリフ', '249–251年／394年')]},

    {key: 'myos_sailor', zones: ['myoshormos'], at: [8, 5], name: 'インド航路の元船乗り ヘルモゲネス', sprite: 'pattig', look: LOOK.sailor,
      role: '学びの対話 · インド洋交易', place: 'ミュオス・ホルモス',
      opening: 'ここも昔ほど船は来なくなった。若いころは、風を待ってインドまで渡ったものさ。',
      topics: [
        T('muziris', 'インドから、どんな荷を運んだの？',
          'ガンジスの甘松、象牙、布……。一隻の船荷で、町がひとつ建つほどの値がついたものさ。アレクサンドリアの金貸しから借りて、船を出すんだ。',
          'いわゆるムジリス・パピルス（ウィーン、P.Vindob. G 40822、2世紀中葉）は、表にアレクサンドリア–ムジリス往復の交易に融資する貸借契約、裏にヘルマポロン号の南インドの船荷の評価を記す。ガンジスの甘松や象牙が並ぶ。Cassonは評価額をアレクサンドリア・トロアスの水道建設費（700万ドラクマ）に匹敵するとした。',
          ['muziris', 'muzirisGAC'], 'ムジリス・パピルス', '2世紀中葉'),
        T('quarter', '税は、どれくらい取られたの？',
          '紅海の港で荷を調べられて、四分の一を税として納めたものさ。残りの四分の三の値打ちを、役人が書類に書きつけるんだ。',
          'De Romanisは、パピルス裏面を南インドの船荷の四分の三についての金銭評価と読み、ローマの関税の算定と徴収の手続きを復元している。',
          ['muziris', 'muzirisBook'], '四分の一の関税', '2世紀中葉'),
        T('decline', 'この港は、なぜさびれたの？',
          '理由はいろいろ言われるが、東の砂漠の道も港も、昔ほどの賑わいはない。船乗り仲間も、だいぶ減ったよ。',
          'McDonald（2024）は、ローマ帝政中期にエジプト東方砂漠の活動が下降したことを論じる。ミュオス・ホルモスは遅くとも3世紀中葉には放棄されたと考えられ、物語の時代はその末期にあたる。',
          ['mcdonald'], 'ミュオス・ホルモスの衰退', '3世紀中葉')]},

    {key: 'berenike_sailor', zones: ['berenike'], at: [6, 6], name: 'インドの船乗り スダッタ', sprite: 'sasanian_scholar', look: LOOK.indian,
      role: '学びの対話 · 仏陀の教えとマニ', place: 'ベレニケ',
      opening: '神殿の前庭の像を見ましたか。わたしたちの師、仏陀の姿です。師の教えを少しお話ししましょう。',
      topics: [
        T('fourtruths', '仏陀は何を説いたの？',
          '師は悟りを開かれた後、はじめての説法で四つの聖なる真理を説かれました。生きることには苦しみがある。その起こりは渇きのような執着にある。苦しみは滅することができる。そして、滅へ至る道がある、と。',
          '四聖諦：苦（ドゥッカ）、集（サムダヤ：渇愛・執着）、滅（ニローダ：涅槃）、道（マッガ）。仏陀が悟りの後の最初の説法で説いたとされ、仏教のすべての学派が受け入れる。苦は生まれ変わりの輪（輪廻）の中の生に伴うものとされる。',
          ['truths'], '四つの聖なる真理', '仏教の基本教説'),
        T('mani_buddha', 'マニは、仏陀をどう見ているの？',
          'あなたがたの師は、仏陀を神の使いの一人と呼ぶそうですね。インドには仏陀が、ペルシアにはゾロアスターが、西にはイエスが遣わされた、と。',
          'ビールーニーが引く『シャーブフラガーン』によれば、神の使徒たちは時代ごとに知恵と行いを人々にもたらし、ある時代には仏陀がインドへ、別の時代にはザラドゥシュトがペルシアへ、別の時代にはイエスが西方へもたらした。マニは自らを、先の教えを完成する者と位置づけた。',
          ['shab', 'manichW'], 'マニの見た仏陀・ゾロアスター・イエス', '3世紀（ビールーニーは11世紀）')]},

    {key: 'aelia_keeper', zones: ['levant_aelia'], at: [8, 6], name: '書庫の番人 マルコス', sprite: 'greek_philosopher', look: LOOK.keeper,
      role: '学びの対話 · アエリアの書庫と主教アレクサンドロス', place: 'アエリア・カピトリーナ',
      opening: 'ここには、主教アレクサンドロスさまが集められた手紙が眠っている。読みに来たのかい。',
      topics: [
        T('library', 'この町の書庫は？',
          '主教アレクサンドロスさまが整えられた書庫だよ。学のある教会の人々が交わした手紙が、ここに集められている。',
          'エウセビオス『教会史』6.20：当時の学識ある教会人の書簡は、アレクサンドロスがアエリアの教会を治めていたときに整えた図書館に残り、エウセビオス自身もそこから資料を集めた。',
          ['eus620'], 'アエリアの図書館', '3世紀前半'),
        T('alexander_death', 'アレクサンドロスさまは、どうなったの？',
          'デキウス帝の迫害のとき、年老いた身でカエサレアの総督の前に引き出され、二度目の信仰告白をして牢に入れられ、そこで亡くなられた。跡を継いだのはマザバネスさまだ。',
          'エウセビオス『教会史』6.39による。同じ迫害でアンティオキアのバビュラスも、告白の後に獄中で没した。',
          ['eus639'], '主教アレクサンドロスの死', '250年ごろ'),
        T('origen_friend', 'オリゲネスとは親しかったの？',
          'ああ。オリゲネス先生がアテナイへ向かう途中カエサレアに立ち寄られたとき、テオクティストスさまとアレクサンドロスさまが迎え、司祭に叙階なさった。アレクサンドリアの主教は、それを越権だと怒ったがね。',
          'オリゲネスはアレクサンドリア主教デメトリオスの命でアテナイへ向かう途中、カエサレアでテオクティストスとアレクサンドロスに迎えられ、司祭に叙階された。デメトリオスはこれを不服従として咎め、オリゲネスはカエサレアに定住した（231／232年ごろ）。',
          ['origen'], 'オリゲネスの叙階', '231／232年ごろ')]},

    {key: 'caesarea_scribe', zones: ['levant_caesarea'], at: [8, 6], name: 'オリゲネスの速記者 ヨアンネス', sprite: 'pattig', look: LOOK.stenographer,
      role: '学びの対話 · オリゲネスの学問', place: 'カエサレア・マリティマ',
      opening: '先生の講話を書き取るのが、わたしの仕事です。先生の学びのことなら、お話しできますよ。',
      topics: [
        T('hexapla', 'オリゲネス先生は、何を作っているの？',
          'ヘブライ語の聖書と、それをギリシア文字で書き写した列、それにギリシア語の訳を四つ、横に並べて比べられるようにした大きな本です。六つの欄があるのです。',
          'オリゲネスのヘクサプラは、ヘブライ語本文、ヘブライ語のギリシア文字転写、4つのギリシア語訳を6欄に並べた、ヘブライ語聖書の最初の校訂版とされる。一つの欄の本文は、エリコで手に入れた古い巻物によるという。',
          ['origen'], 'ヘクサプラ（六欄対照聖書）', '3世紀前半'),
        T('three_senses', '聖書を、どう読むの？',
          '先生は、聖書には肉と魂と霊がある、と教えます。肉は字どおりの歴史、魂は生き方の教え、霊は目に見えない永遠の真理です。',
          'オリゲネスは聖書の意味を、字義的・歴史的な「肉」、道徳的な「魂」、永遠の非物体的な実在を伝える「霊」に分け、霊的な意味を最も深いとした。ただし歴史的に真実な箇所の方がはるかに多いとも強調した。',
          ['origen'], '聖書の三つの意味', '3世紀前半'),
        T('helkesaites', 'エルカサイ派を知ってる？',
          '先生が詩編八十二の説教で、エルカサイ派という不敬な考えを掲げる男が現れた、と警告されたのを聞きました。',
          'エウセビオス『教会史』6.38：オリゲネスは詩編82についての公の説教で、「エルカサイ派」の考えを掲げる者が現れたと述べる。ケルン・マニ写本によれば、マニが若き日を過ごした洗礼者の共同体もエルカサイ派とされる。',
          ['eus638', 'cmc'], 'オリゲネスとエルカサイ派', '240年代'),
        T('origen_decius', '迫害のとき、先生は？',
          '捕らえられ、鉄の首枷をはめられ、足を足枷で引き伸ばされました。それでも先生は信仰を捨てませんでした。',
          'エウセビオス『教会史』6.39による。オリゲネスは約2年の投獄の後、251年6月のデキウスの死で釈放されたが体は衰え、1年たたずに約69歳で没した（没地はテュロスとされるが、その伝えの価値は低い）。',
          ['eus639', 'origen'], 'デキウスの迫害とオリゲネス', '250–253年ごろ')]},

    {key: 'antioch_deacon', zones: ['levant_antioch'], at: [8, 6], name: '教会の執事 ルキオス', sprite: 'pattig', look: LOOK.deacon,
      role: '学びの対話 · アンティオキアの教会', place: 'アンティオキア',
      opening: 'この町の教会も、迫害と論争の続く日々です。何をお話ししましょう。',
      topics: [
        T('babylas', 'この町の主教さまは？',
          'バビュラスさまは、デキウス帝の迫害のとき信仰を告白し、牢の中で亡くなられました。跡はファビオスさまが継がれました。',
          'エウセビオス『教会史』6.39による。同じ迫害でエルサレムのアレクサンドロスも獄中で没した。',
          ['eus639'], 'アンティオキアのバビュラス', '250年ごろ'),
        T('paul', 'サモサタのパウロスとは？',
          '主教パウロスさまは、神がただ一つであることを強く説かれる。イエスは神の言葉に満たされた人間で、徳によって神と一つになった、と。これに反対する主教たちも多いのです。',
          'サモサタのパウロス（アンティオキア主教260–268年）は、神の唯一性を強調するモナルキア主義に養子論的な要素を加えた。イエスは神のロゴスに満たされた人間で、道徳的な完成によって神と結ばれたとする。',
          ['paul'], 'サモサタのパウロスの教え', '260–268年'),
        T('aurelian', 'その争いは、どう決着したの？',
          '主教たちは会議を開いて、パウロスさまを退けようとしています。けれどパウロスさまは、パルミラの女王と親しいので……。',
          '〔後の歴史〕268／269年ごろのアンティオキア教会会議はパウロスを罷免してドムノスを選んだが、パウロスはゼノビアの庇護で約4年地位を保った。272年にアウレリアヌスがゼノビアを破ると、皇帝はイタリアとローマの主教たちに判断を委ね、パウロスは退去させられた。教会が内部の争いの解決を皇帝に求めた最初の例とされる。',
          ['paul'], 'パウロスの罷免と皇帝の裁定', '268–272年')]}
  ];

  const D = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  const placed = [];
  let ready = false;
  const byPerson = new Map();

  // ------------------------------------------------------------ placement
  function walk(z, x, y) { return x >= 0 && y >= 0 && x < GRID_W && y < GRID_H && !isBlockedTile(z, x, y); }
  function startsOf(z) {
    const out = [];
    try { const s = findSafeZoneSpawn(z); if (s) out.push({x: s.x, y: s.y}); } catch (e) { /* no spawn helper for this zone */ }
    for (const other of [...Object.values(OVERWORLD_ZONES), ...Object.values(INTERIOR_ZONES)]) {
      for (const e of Object.values(other.exits || {})) if (e && e.target === z.id && Number.isInteger(e.x)) out.push({x: e.x, y: e.y});
      for (const d of other.districtDoors || []) if (d.target === z.id && d.spawn) out.push({x: d.spawn.x, y: d.spawn.y});
    }
    return out.filter(s => walk(z, s.x, s.y));
  }
  function reach(z, starts) {
    const seen = new Set();
    for (const s of starts) {
      const k0 = s.x + ',' + s.y; if (seen.has(k0) || !walk(z, s.x, s.y)) continue;
      seen.add(k0); const q = [s];
      for (let i = 0; i < q.length; i++) for (const [dx, dy] of D) {
        const x = q[i].x + dx, y = q[i].y + dy, k = x + ',' + y;
        if (seen.has(k) || !walk(z, x, y)) continue;
        seen.add(k); if (!gateDestination(z, x, y)) q.push({x, y});
      }
    }
    return seen;
  }
  function busy(z) {
    const pts = [];
    for (const l of z.landmarks || []) pts.push(l);
    for (const n of z.npcs || []) pts.push(n);
    for (const d of z.districtDoors || []) pts.push(d);
    for (const d of z.specialDoors || []) pts.push(d);
    for (const f of z.furniture || []) pts.push(f);
    for (const p of z.detailProps || []) if (Number.isInteger(p.x) && Number.isInteger(p.y)) pts.push(p);
    if (z.innDoor) pts.push(z.innDoor); if (z.houseDoor) pts.push(z.houseDoor);
    for (let y = 0; y < GRID_H; y++) for (let x = 0; x < GRID_W; x++) if ('^v<>'.includes(z.grid[y][x])) pts.push({x, y});
    return pts;
  }
  function findSpot(z, pref) {
    const starts = startsOf(z); if (!starts.length) return null;
    const before = reach(z, starts), near = busy(z).concat(starts);
    const cands = [...before].map(k => k.split(',').map(Number)).filter(([x, y]) =>
      !gateDestination(z, x, y) && z.grid[y][x] !== '=' && !near.some(p => Math.abs(p.x - x) + Math.abs(p.y - y) <= 1) && x > 0 && y > 0 && x < GRID_W - 1 && y < GRID_H - 1 &&
      D.filter(([dx, dy]) => walk(z, x + dx, y + dy)).length >= 3);
    const score = ([x, y]) => Math.abs(x - pref[0]) + Math.abs(y - pref[1]) + (z.grid[y][x] === ':' ? 4 : 0);
    cands.sort((a, b) => score(a) - score(b) || a[1] - b[1] || a[0] - b[0]);
    for (const [x, y] of cands) {
      const probe = {id: '__probe', x, y, role: 'talk'}; z.npcs.push(probe);
      const after = reach(z, starts); z.npcs.pop();
      let ok = true; for (const k of before) if (k !== x + ',' + y && !after.has(k)) { ok = false; break; }
      if (ok) return {x, y};
    }
    return null;
  }

  // ------------------------------------------------------------ people and scenes
  function build() { for (const p of PEOPLE) place(p); }
  function place(p) {
    {
      for (const t of p.topics) {
        if (t.say.length > 600) throw Error('Learning reply too long: ' + p.key + '/' + t.id + ' ' + t.say.length);
        for (const s of t.src) if (!S[s]) throw Error('Unknown learning source ' + s);
      }
      const zone = p.zones.map(id => OVERWORLD_ZONES[id] || INTERIOR_ZONES[id]).find(z => z && findSpot(z, p.at));
      if (!zone) { console.warn('[learning] no place for', p.key); return null; }
      const at = findSpot(zone, p.at), id = 'learn_' + p.key, sceneId = 'learn_scene_' + p.key;
      DIALOGUE_SCENES[sceneId] = {learning: true, opening: p.opening,
        choices: p.topics.map(t => ({id: t.id, label: t.q, reply: t.say, trust: 1})),
        closing: 'また来てくれたね。まだ聞いていない話も、聞いた話も、いつでもどうぞ。'};
      const npc = {id, name: p.name, sprite: p.sprite, role: 'talk', x: at.x, y: at.y, line: p.opening, voice: 'Orus', dialogueSceneId: sceneId,
        learning: true, learnRole: p.role, look: p.look};
      zone.npcs.push(npc);
      const rec = {...p, id, sceneId, zoneId: zone.id, x: at.x, y: at.y, place: p.place};
      placed.push(rec); byPerson.set('npc:' + id, rec); return rec;
    }
  }


  // ------------------------------------------------------------ Kartīr as the city boss of Ctesiphon
  const KARTIR_CAPTION = '実在の人物（カルティール／ケルディール）／対面・台詞・肖像は創作。問いと解説は史料に基づく';
  function kartirBoss() {
    const node = NODES.find(n => n.id === 'ctesiphon'), prof = OPPONENT_PROFILES.ctesiphon;
    if (!node || !prof) return;
    OPPONENT_SOURCES.kartir_ir = {title: S.kartirIr.title, url: S.kartirIr.url};
    OPPONENT_SOURCES.kartir_skz = {title: S.skz.title, url: S.skz.url};
    OPPONENT_SOURCES.kartir_set = {title: S.kartirSet.title, url: S.kartirSet.url};
    SOURCES.kartir_ir = {label: S.kartirIr.title, url: S.kartirIr.url, kind: '人物事典'};
    SOURCES.kartir_set = {label: S.kartirSet.title, url: S.kartirSet.url, kind: '碑文の解説'};
    Object.assign(prof, {name: 'カルティール', role: 'シャープール1世の宮廷の祭司（エーフルベド）', type: 'ゾロアスター教',
      period: '実在の人物。シャープール1世の治世（240–270／272年）の場面',
      stance: '王から祭司たちの取り仕切りを任され、儀礼を行い、ワフラームの火を据えることを務めとする。異なる教えの言葉は、厳しく確かめる。',
      intro: '王はマニという男に、国のうちで教えを説く許しを与えられた。だが、王の火を守るのはわたしの務めだ。西から来た君の言葉を、確かめさせてもらおう。',
      lines: ['王の碑に刻まれる名と称号を、正しく言えるか。', '王がわたしに任された務めを、知っているか。', '師から受け継いだ言葉と、自分の推測を分けて答えよ。'],
      sourceKeys: ['kartir_ir', 'kartir_skz', 'kartir_set'],
      scope: '実在の人物（Kartīr／Kerdīr）。シャープール1世の碑文（約262年）に、王の高官のうち唯一の宗教職として「エーフルベド」の称号で現れる。アッダーとの対面・台詞・肖像は創作。モウベドの称号はホルミズド1世のとき、全国のモウベド・判事の地位はバハラーム2世のときで、マニの投獄と死（274年または277年）や、碑文に記された他宗教への圧迫は、物語の時代より後の出来事。'});
    node.opponentName = prof.name; node.opponentRole = prof.role;
    const gym = OVERWORLD_ZONES.ctesiphon?.npcs.find(n => n.id === 'gym_ctes');
    if (gym) Object.assign(gym, {name: 'カルティール', line: prof.intro,
      look: {sex: 'm', skin: '#a67a58', hair: '#1c1510', hairStyle: 'short', beard: 'full', tunic: '#efe9da', len: 'ankle', trousers: '#d8cfbe', belt: '#b8a274', head: 'kolah', headCol: '#ece4d2', mantle: {style: 'shawl', color: '#f3eee2'}, props: []}});
    DIALOGUE_SCENES.ctesiphon = {
      opening: '火壇の前で、白い衣に高い帽子の祭司が、こちらを見据えていた。\n\n「わたしはカルティール。王の中の王に仕える祭司だ。王はマニという男に、国のうちで教えを説く許しを与えられた。だが、王の火を守るのはわたしの務めだ。君は、誰から何を託されて、この都へ来た？」',
      choices: [
        {id: 'tradition', label: 'まず、あなたの務めを聞かせてほしい。', trust: 1,
          reply: '王はわたしに、祭司たちを取り仕切り、儀礼を行い、ワフラームの火を据えるよう命じられた。火が絶えず燃え、祭司たちが満ち足りていること。それが、わたしの守るものだ。',
          followup: '相手の務めから聞こうとする者は少ない。……覚えておこう。'},
        {id: 'commission', label: 'マニの教えを伝えながら、ここまで旅をしてきた。', trust: 0,
          reply: '隠さないのはよい。光と闇を語る君たちの教えは、オフルマズドとアフレマンの教えに似て、どこかが違う。王が許された以上、ここで君を止めはしない。だが、言葉は確かめる。',
          followup: '似ている言葉ほど、違いをはっきり言えねばならぬ。'},
        {id: 'uncertainty', label: '託されたことは話せる。でも、まだ知らないことも多い。', trust: 2,
          reply: '……知らぬことを知らぬと言う者は、少なくとも偽りは言わぬ。分からぬところから、問いを始めよう。',
          followup: '問いに答えられずとも、偽らぬ者の言葉なら、わたしも聞こう。'}],
      closing: '王の火の前で、もう一度問おう。君が受け継いだものを、正しく語れるか。'};
    const K = [
      ['シャープール1世の碑文で、カルティールはどの称号で呼ばれているか？', ['エーフルベド（祭司）', 'モウベド（祭司長）', 'ダードワル（判事）'], 0, 'モウベドの称号は、次の王の時代に授けられます。',
        'シャープール1世の碑文（ŠKZ §49）は彼を「エーフルベドのカルティール」と呼び、王の高官のうち唯一の宗教職として挙げる。「オフルマズドのモウベド」はホルミズド1世のとき、全国のモウベドと判事（ダードワル）はバハラーム2世のときの称号。',
        '王の碑に、わたしの名がどう刻まれるか知っているか。', 'kartir_ir'],
      ['カルティールの碑文によれば、シャープール1世が彼に任せた務めに含まれるのは？', ['ワフラームの火を据え、祭司たちを満ち足りさせること', 'ローマ皇帝と和平を結ぶこと', '王の銀貨を鋳造すること'], 0, '火と祭司に関わる務めです。',
        'カルティールは、シャープール1世から祭司団を取り仕切る権限と財源を与えられ、儀礼を行い、ワフラームの火を据え、祭司たちの面倒を見て、火と祭司のための文書に印を押すよう命じられたと記す。碑文そのものはバハラーム2世の時代のもの。',
        '王がわたしに任された務めを言えるか。', 'kartir_ir'],
      ['カルティールの碑文で、マニ教徒を指す語は？', ['ザンディーク（zandīg）', 'マクダグ（makdag）', 'ナースラー（nāṣrā）'], 0, '碑文の一覧の最後に挙げられる人々です。',
        '碑文（§11–12）は、ユダヤ教徒、シャマン（仏教徒）、ブラフマン、ナースラー、キリスト教徒、マクダグ、ザンディーク（マニ教徒）が「打たれた」と記す。ただし Iranica は「打つ（zad）」が必ずしも殺害を意味しないとし、タルムード文献に迫害の痕跡がないことにも触れる。碑文は物語より後の時代のもの。',
        'わたしが「教えに背く者」と呼ぶ者たちの名を知っているか。', 'kartir_ir'],
      ['カルティールが碑文で語る、神々に求めた「徴（しるし）」とは？', ['天国と地獄が本当にあることの徴', 'ローマに勝つことの徴', '雨を降らせる徴'], 0, '死後の世界にかかわる徴です。',
        'カルティールは、天国と地獄が実在することを確かめ、儀礼への信頼を強める徴を神々に求めたと記し、天秤を持つ王子や、悪しきものの穴にかかる橋を渡る幻を語る。Iranica はこれを『アルダー・ウィーラーズの書』と比べる。',
        '魂の行く先を、君の師はどう語る。わたしは神々に徴を求めた。', 'kartir_ir'],
      ['カルティールの碑文は、いくつの場所に刻まれているか？', ['4か所', '1か所', '7か所'], 0, 'ナクシェ・ロスタムとナクシェ・ラジャブは、そのうちの二つです。',
        'ナクシェ・ラジャブ（アルダシール1世の叙任浮彫の脇）、ナクシェ・ロスタム（シャープール1世の戦勝浮彫の脇）、カアバ・イェ・ザルドシュト（シャープールの大碑文の下）、サル・マシュハド（バハラーム2世の浮彫の下）の4か所。',
        '王の言葉の傍らに、いつか祭司の言葉も刻まれよう。', 'kartir_set']];
    K.forEach(([q, choices, answer, hint, explanation, speech, src], i) => {
      const s = SOURCES[src], item = {id: 'ctesiphon-kartir-q' + (i + 1), nodeId: 'ctesiphon', level: Math.min(4, i + 1), category: '都市ボス · 祭司カルティール', kartir: true,
        sourceKey: src, sourceUrl: s.url, sourceLabel: s.label, speech, q, choices, answer, hint, explanation};
      if (!node.questions.some(x => x.id === item.id)) node.questions.push(item);
      QUESTION_INDEX[item.id] = item;
    });
    const prevPick = pickCityBossQuestions;
    pickCityBossQuestions = function (n) {
      if (!n || n.id !== 'ctesiphon') return prevPick.apply(this, arguments);
      const missed = new Set(state.missedQuestions || []), mastered = new Set(state.masteredQuestions || []);
      const rank = q => missed.has(q.id) ? 0 : !mastered.has(q.id) ? 1 : 2;
      const pick = (list, k) => shuffleArray(list).sort((a, b) => rank(a) - rank(b)).slice(0, k);
      const total = cityBossQuestionCount(n), k = Math.max(1, total - 1);
      return shuffleArray([...pick(n.questions.filter(q => q.kartir), k), ...pick(n.questions.filter(q => !q.kartir), total - k)]);
    };
  }

  // ------------------------------------------------------------ a Mithraic "Father" at Dura (an invented person, sourced questions)
  function mithraicChallenger(qs, challenger) {
    const z = OVERWORLD_ZONES.dura; if (!z || !challenger) return;
    const at = findSpot(z, [3, 3]); if (!at) { console.warn('[learning] no place for the Mithraic Father'); return; }
    challenger({id: 'site_dura_pater', name: 'ミトラス神殿の「父」 アウレリオス・マルコス', role: 'ドゥラのミトラス信徒を率いる「父」（パテル）（創作の人物）', sprite: 'roman_centurion', portrait: 'scholar', rank: 'II', level: 14,
      label: '密儀の試問', accolade: '洞窟の宴', type: 'ミトラスの密儀', playerType: '伝承', theme: '牛・位階・奉納',
      period: '3世紀中葉、256年の包囲より前の場面（創作の人物）',
      intro: '秘儀は語れぬ。だが、外の者にも分かることなら問おう。',
      stance: 'ミトラス神殿の浮彫と奉納銘、研究の議論にもとづいて答える。秘儀の中身については語らない。',
      evidence: 'Wikipedia「Mithraism」「Mithraeum of Dura-Europos」。', sources: [S.mithraism, S.duraMith],
      look: {sex: 'm', skin: '#a8785a', hair: '#2a2018', hairStyle: 'short', beard: 'short', tunic: '#8e3a2d', len: 'knee', armor: '#8b8d86', belt: '#4b3a26', head: 'none', mantle: {style: 'cape', color: '#7a2a21'}, props: ['vitis']},
      questions: qs([
        ['ミトラス神殿の中心に掲げられる像は？', ['牛を屠るミトラス', '火壇の前の王', '天秤を持つ神'], 0, '「タウロクトニー」と呼ばれる場面です。', 'どのミトラス神殿でも、中心は牛を屠るミトラスの像（タウロクトニー）だった。神殿は、神が牛を運んで屠った洞窟を表した。', 'Wikipedia, Mithraism', 'まず、洞窟の奥の像を。', 0],
        ['七つの位階のうち、最も高い位は？', ['父（パテル）', '大鴉（コラクス）', '獅子（レオ）'], 0, 'わたしの位です。', '七つの位階は下からコラクス（大鴉）、ニュンフス（花婿）、ミレス（兵士）、レオ（獅子）、ペルセス（ペルシア人）、ヘリオドロムス（太陽の走者）、パテル（父）。', 'Wikipedia, Mithraism', '次に、信徒の位を。', 0],
        ['ドゥラのミトラス神殿に171年の奉納銘を残したのは？', ['パルミラ人部隊を含むシリアの補助兵', '会堂の長老たち', 'サーサーン朝の祭司たち'], 0, '東のオアシスの町の名をもつ部隊です。', '171年の奉納銘は、第20パルミラ人歩兵隊の兵士を含むシリアの補助兵が残した。神殿は168年ごろ私邸の一室に始まった。', 'Wikipedia, Mithraeum of Dura-Europos', '最後に、この神殿に奉納した者を。', 1]]),
      scene: {opening: '神殿の入口で、赤い外套の百人隊長が、外の者をじっと見定めていた。\n\n「この神殿の信徒を率いる『父』だ。秘儀は語れぬが、外の者にも分かることなら問おう。」',
        choices: [{id: 'cave', label: '神殿の中は、なぜ暗いの？', reply: 'ここは洞窟だからだ。神が牛を屠った洞窟を、わたしたちはこの部屋に写している。', trust: 2},
          {id: 'persia', label: 'ミトラスはペルシアの神？', reply: '名は東から来た。だが、わたしたちの儀式がペルシアの祭司のものと同じかどうかは、わたしにも言えぬ。', trust: 1},
          {id: 'pass', label: '試問を受けたい。', reply: '像と、位と、奉納の銘。三つ問おう。', trust: 1}],
        closing: '三つ問おう。'}}, z, [at.x, at.y]);
  }

  // ------------------------------------------------------------ journal
  function learnedSet() { return new Set((state.dialogueChoices || []).map(c => c.person + '|' + c.choice)); }
  function entry(p, t, seen) {
    const sources = t.src.map(k => S[k]);
    return {id: 'learn_' + p.key + '_' + t.id, title: t.title, description: t.say + '\n\n' + t.note, period: t.period, kind: '対話で学んだこと',
      place: p.place + ' · ' + p.name.replace(/^.* /, ''), cityId: p.zoneId, sourceTitle: sources[0].title, sourceUrl: sources[0].url, sources,
      evidence: '語り手は創作の人物で、台詞はゲームのための文章です。〔史料〕の部分の年代・事実は、示した資料に基づきます。〔後の歴史〕は語り手の時代より後の出来事です。',
      nextStep: '街の人々に話しかけると、ほかの時代や教えについても学べます。', recorded: (seen || learnedSet()).has('npc:' + p.id + '|' + t.id)};
  }
  function catalogue() { const seen = learnedSet(); return placed.flatMap(p => p.topics.map(t => entry(p, t, seen))); }
  function progress(personOrId) {
    const p = byPerson.get(personOrId) || byPerson.get('npc:' + personOrId); if (!p) return null;
    const seen = learnedSet(), n = p.topics.filter(t => seen.has('npc:' + p.id + '|' + t.id)).length;
    return {learned: n, total: p.topics.length};
  }
  function complete(id) { const r = progress(id); return !!r && r.learned >= r.total; }

  // ------------------------------------------------------------ conversation hooks
  const PER = 3;
  function notePanel() {
    let el = document.getElementById('learnNote');
    if (!el) {
      el = document.createElement('aside'); el.id = 'learnNote'; el.className = 'learnNote hidden'; el.setAttribute('aria-live', 'polite');
      const flow = conversationElement('conversationFlow'), before = conversationElement('conversationChoices');
      if (flow) { if (before && before.parentNode === flow) flow.insertBefore(el, before); else flow.appendChild(el); }
    }
    return el;
  }
  function renderNote(a) {
    const el = notePanel(), t = a && a.learnTopic, show = !!(isLearning(a) && t && a.phase === 'reply' && !a.history);
    el.classList.toggle('hidden', !show);
    if (!show) return;
    el.innerHTML = `<h3>〔史料〕${escapeHTML(t.title)}</h3><p class="learnNotePeriod">${escapeHTML(t.period)}</p><p>${escapeHTML(t.note).replace(/〔後の歴史〕/g, '<b class="learnLater">〔後の歴史〕</b>')}</p>` +
      `<ul>${t.src.map(k => S[k]).map(s => `<li><a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.title)}</a></li>`).join('')}</ul>`;
  }
  function isLearning(a) { return !!(a && a.scene && a.scene.learning && byPerson.has(a.descriptor.person)); }
  function install() {
    const prevDescriptor = conversationNpcDescriptor;
    conversationNpcDescriptor = function (npc, zone) {
      const d = prevDescriptor.apply(this, arguments);
      if (d && npc && npc.learning) d.role = npc.learnRole || d.role;
      return d;
    };
    const prevScene = window.conversationScene;
    window.conversationScene = function (descriptor) {
      const s = descriptor && DIALOGUE_SCENES[descriptor.sceneId];
      if (s && s.learning) return s;           // keep the topic list free of the generic city topics
      return prevScene.apply(this, arguments);
    };
    const prevOpen = openConversation;
    openConversation = function (descriptor) {
      const r = prevOpen.apply(this, arguments), a = activeConversation;
      if (r && a && a.descriptor && a.descriptor.npc && a.descriptor.npc.id === 'gym_ctes') conversationElement('conversationCaption').textContent = KARTIR_CAPTION;
      if (r && isLearning(a)) {
        conversationElement('conversationCaption').textContent = '語り手は創作の人物 · 〔史料〕の内容は示した資料に基づく';
        conversationElement('conversationSource').textContent = '話題と史料の一覧';
        conversationRenderTrust();
      }
      return r;
    };
    const prevTrust = conversationRenderTrust;
    conversationRenderTrust = function () {
      prevTrust.apply(this, arguments);
      const a = activeConversation; if (!isLearning(a)) return;
      const r = progress(a.descriptor.person);
      conversationElement('conversationTrust').textContent = '学び ' + r.learned + ' / ' + r.total;
      conversationElement('conversationRelationship').textContent = r.learned >= r.total ? 'すべての話を聞いた' : r.learned ? '話を聞いている' : '初めての対話';
      conversationElement('conversationTrustFill').style.width = (r.learned / r.total * 100) + '%';
      conversationElement('conversationTrustTrack').setAttribute('aria-label', '学んだ話題 ' + r.learned + '、全 ' + r.total);
    };
    const prevRender = window.conversationRenderChoices;
    window.conversationRenderChoices = function () {
      prevRender.apply(this, arguments);
      const a = activeConversation;
      conversationElement('conversationModal').classList.toggle('isLearning', isLearning(a));
      renderNote(a);
      if (!isLearning(a)) return;
      conversationElement('conversationSource').textContent = a.learnTopic ? 'この話の史料を読む' : '話題と史料の一覧';
      if (a.typing || a.phase !== 'choices' || a.history) return;
      const all = a.scene.choices, pages = Math.ceil(all.length / PER);
      const seen = new Set((state.dialogueChoices || []).filter(c => c.person === a.descriptor.person).map(c => c.choice));
      if (!Number.isInteger(a.learnPage)) { const first = all.findIndex(c => !seen.has(c.id)); a.learnPage = first < 0 ? 0 : Math.floor(first / PER); }
      a.learnPage = Math.max(0, Math.min(pages - 1, a.learnPage));
      const box = conversationElement('conversationChoices'), start = a.learnPage * PER;
      box.innerHTML = all.slice(start, start + PER).map((c, i) => `<button type="button" class="conversationChoice" data-action="conversation-choice" data-choice="${escapeHTML(c.id)}"><span class="conversationChoiceNumber" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span>${escapeHTML(c.label)}</span>${seen.has(c.id) ? '<small>手帳に記録済み</small>' : ''}</button>`).join('') +
        (pages > 1 ? `<button type="button" class="conversationChoice" data-learn-page="next" aria-label="ほかの話題を表示（${a.learnPage + 1} / ${pages}）"><span class="conversationChoiceNumber" aria-hidden="true">→</span><span>ほかの話題（${a.learnPage + 1} / ${pages}）</span></button>` : '');
      conversationElement('conversationCue').textContent = '話題を選んでください（1〜3キーでも選択）';
    };
    document.addEventListener('click', e => {
      const b = e.target && e.target.closest && e.target.closest('[data-learn-page]');
      const a = activeConversation;
      if (!b || !conversationIsOpen() || !isLearning(a) || a.typing || a.phase !== 'choices') return;
      e.preventDefault();
      a.learnPage = (a.learnPage + 1) % Math.ceil(a.scene.choices.length / PER);
      conversationRenderChoices();
      conversationElement('conversationChoices').querySelector('button')?.focus({preventScroll: true});
    });
    const prevChoose = window.conversationChoose;
    window.conversationChoose = function (id) {
      const a = activeConversation, learning = isLearning(a);
      const fresh = learning && !(state.dialogueChoices || []).some(c => c.person === a.descriptor.person && c.choice === id);
      const r = prevChoose.apply(this, arguments);
      if (r && learning && a === activeConversation) {
        const p = byPerson.get(a.descriptor.person), t = p.topics.find(x => x.id === id);
        a.learnTopic = t || null;
        if (t) { conversationAppend('〔史料〕', t.note, 'note'); renderNote(a); }
        if (fresh && t) {
          const ch = conversationElement('conversationChange');
          ch.textContent = '手帳に記録：' + t.title;
          if (typeof showToast === 'function') showToast('旅の手帳に記録しました：' + t.title);
        }
        conversationElement('conversationSource').textContent = 'この話の史料を読む';
      }
      return r;
    };
    const prevHistory = conversationHistoryToggle;
    conversationHistoryToggle = function () { const r = prevHistory.apply(this, arguments); renderNote(activeConversation); return r; };
    const prevClose = closeConversation;
    closeConversation = function () { const r = prevClose.apply(this, arguments); conversationElement('conversationModal').classList.remove('isLearning'); notePanel().classList.add('hidden'); return r; };
    const prevSource = window.conversationReadSource;
    window.conversationReadSource = function () {
      const a = activeConversation;
      if (!isLearning(a)) return prevSource.apply(this, arguments);
      conversationFinishTyping();
      const p = byPerson.get(a.descriptor.person), seen = learnedSet();
      if (a.learnTopic) {
        const e = entry(p, a.learnTopic, seen);
        openDiscoveryCard({...e, id: 'conversation-' + e.id, readingId:e.id, studyId:e.id, recorded: false, nextStep: '閉じると、同じ会話に戻ります。'});
        conversationElement('discoveryStatus').textContent = e.recorded ? '旅の手帳に記録済み' : '史料の解説';
      } else {
        const sources = [...new Map(p.topics.flatMap(t => t.src.map(k => S[k])).map(s => [s.url, s])).values()];
        openDiscoveryCard({id: 'conversation-learn-' + p.key, studyIds:p.topics.map(t=>'learn_'+p.key+'_'+t.id), title: p.name + ' — 話題と史料', kind: '対話で学べること', place: p.place,
          description: p.topics.map((t, i) => (i + 1) + '. ' + t.title + (seen.has('npc:' + p.id + '|' + t.id) ? '（手帳に記録済み）' : '') + '\n　' + t.period).join('\n'),
          period: p.topics.map(t => t.period).join('／'),
          evidence: '語り手は創作の人物です。話題ごとの〔史料〕は、下に挙げた資料に基づきます。〔後の歴史〕は語り手の時代より後の出来事です。',
          sourceTitle: sources[0].title, sourceUrl: sources[0].url, sources, recorded: false, nextStep: '閉じると、同じ会話に戻ります。'});
      }
      conversationElement('discoveryContinueBtn').textContent = '会話に戻る';
    };
    const prevCatalogue = discoveryCatalogue;
    discoveryCatalogue = function () { return prevCatalogue.apply(this, arguments).concat(catalogue()); };
  }

  function init() {
    if (ready) return;
    kartirBoss();
    if (typeof MONUMENT_SITES !== 'undefined') mithraicChallenger(MONUMENT_SITES.qs, MONUMENT_SITES.challenger);
    build(); install(); ready = true;
    window.LEARNING_DIALOGUES_READY = true;
  }
  return {init, place, placed, PEOPLE, S, progress, complete, catalogue, findSpot};
})();
function initLearningDialoguesWorld() { LEARNING_DIALOGUES.init(); }

