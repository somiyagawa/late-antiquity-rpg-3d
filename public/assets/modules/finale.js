
/* Final chapter (3rd-century edition): Dionysius of Alexandria and a fictional altered record.
 * Historical people appear in an explicitly fictional encounter. The chapter id and the save
 * slot (state.finale) are shared with the earlier edition so old saves stay readable. */
const finaleChapter = (() => {
  'use strict';
  const CHAPTER_ID = 'sealed-records';
  const VERSION = 2;
  const PERIOD = '3世紀中葉 · アレクサンドリア';
  const FICTION = 'アッダーとディオニュシオスの面会、最終論戦、議事の控えが改竄される事件、黒幕の文書係ヘーラクレイデースは創作です。ヘーラクレイデースは架空の人物で、実在の長官や官吏の行為を示すものではありません。';
  const sources = [
    {title:'エウセビオス『教会史』第7巻 20・22・24章（NPNF英訳, New Advent）',url:'https://www.newadvent.org/fathers/250107.htm'},
    {title:'J. P. Chapman, “Dionysius of Alexandria”, Catholic Encyclopedia 5（1909）',url:'https://www.newadvent.org/cathen/05011a.htm'},
    {title:'Werner Sundermann, “Addā”, Encyclopaedia Iranica I/5',url:'https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/'}
  ];
  const EUSEBIUS = 'https://www.newadvent.org/fathers/250107.htm';
  const NAME = 'ディオニュシオス';
  /*mh-pharos-finale*/
  // After the debate with Dionysius the fictional archivist carries the originals up the Pharos.
  const HNAME = 'ヘーラクレイデース（架空）', HER_NPC = 'pharos_lantern_herakleides', GATED = ['pharos_f2','pharos_terrace'];
  const PHAROS_NOTE = 'ヘーラクレイデースが原本を抱えて大灯台に上り、灯室の前で論戦する場面も創作です。塔の銘文についての問いは、ルキアノスとプリニウスの記述に基づきます。夜に火が焚かれたことは1世紀の著述家が伝えますが、3世紀の灯室の構造や燃料を記す同時代の史料は確認できません。';
  const LUCIAN = 'https://cts.perseids.org/read/greekLit/tlg0062/tlg053/perseus-eng3/61-63';
  const PLINY = 'https://www.gutenberg.org/ebooks/62704';
  const RUFUS = 'https://www.attalus.org/docs/select2/p219.html';
  const hSources = [
    {title:'ストラボン『地理書』17.1.6（LacusCurtius, Loeb訳）',url:'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/17A1*.html'},
    {title:'ルキアノス『歴史はいかに書くべきか』62（Perseids）',url:LUCIAN},
    {title:'プリニウス『博物誌』36.83（Bostock & Riley訳、第36巻18章）',url:PLINY},
    {title:'エウセビオス『教会史』第7巻 11章（NPNF英訳, New Advent）',url:EUSEBIUS},
    {title:'長官メッティウス・ルフスの布告（89年）, P.Oxy. II 237 col. VIII（Select Papyri II 219）',url:RUFUS}
  ];
  const hQuestions = [
    {id:'finale-herakleides-plaster',q:'ルキアノスの逸話で、漆喰の上に書かれ、やがて漆喰ごと剥がれ落ちたのは誰の名？',
     choices:['そのときの王の名','建築家ソストラトスの名','アレクサンドロス大王の名','灯台長の名'],answer:0,
     explanation:'ルキアノス『歴史はいかに書くべきか』62によれば、建築家ソストラトスは石に自分の名を刻んで漆喰で覆い、その上に当時の王の名を書いた。年月がたつと漆喰とともに王の名が落ち、「クニドスのデクシファネスの子ソストラトスが、救済の神々に、航海者のために」という文が現れた。',
     hint:'下に隠されていたのは、建築家の名です。',sourceUrl:LUCIAN,sourceLabel:'ルキアノス『歴史はいかに書くべきか』62',category:'塔の銘文',level:3,nodeId:null,opponentName:HNAME,speech:'上から書き直せば、下の言葉は消える。……そうではないのか。'},
    {id:'finale-herakleides-pliny',q:'同じ建築家の名について、プリニウス『博物誌』はどう伝える？',
     choices:['王プトレマイオスが度量を示し、建築家の名を塔に刻むことを許した','王が建築家の名を削らせた','建築家の名は、どこにも刻まれなかった','建築家が、王の名を石に刻んだ'],answer:0,
     explanation:'プリニウス36.83（Bostock & Riley訳では第36巻18章）は、王プトレマイオスの度量を称え、王が建築家ソストラトスに自分の名を建物そのものに刻むことを許した、と書く。同じ銘文を、ルキアノスは隠された名の逸話として、プリニウスは王の寛大さとして語る。どちらも塔の完成から何百年も後の記述で、どちらの語りを読んでいるのかを区別する必要がある。',
     hint:'王の「度量」を称える記述です。',sourceUrl:PLINY,sourceLabel:'プリニウス『博物誌』36.83',category:'史料の読み方',level:3,nodeId:null,opponentName:HNAME,speech:'一つの銘文に、二つの話がある。どちらを信じる。'},
    {id:'finale-herakleides-posterity',q:'ルキアノスは、ソストラトスの逸話を引いて、歴史を書く者に何を説いた？',
     choices:['目先の称賛ではなく、後の世の読者のために、真実に即して書くこと','王の名を、何より先に大きく書くこと','争いを呼ぶ出来事は、書かずにおくこと','読みやすくするため、異なる記録を一つにまとめること'],answer:0,
     explanation:'『歴史はいかに書くべきか』61–63で、ルキアノスは、同時代の人々の称賛を求めて書くのではなく、後の世のために書けと説き、その例としてソストラトスの逸話を引く。歴史は、へつらいではなく、真実に即し、先々を見て書くべきだという。',
     hint:'誰に向けて書くのか、という話です。',sourceUrl:LUCIAN,sourceLabel:'ルキアノス『歴史はいかに書くべきか』61–63',category:'記録の扱い',level:3,nodeId:null,opponentName:HNAME,speech:'記録は、いまの都を静めるためにある。後の世のことなど、誰が引き受ける。'},
    {id:'finale-herakleides-acta',q:'長官アエミリアヌスの前で受けた審問について、ディオニュシオスは書簡でどう伝えた？（『教会史』7.11）',
     choices:['双方が語った言葉を、記録されたとおりに示した','自分の答えだけを書き留めた','審問の記録は焼かれたと書いた','長官の言葉を、自分に都合よく要約した'],answer:0,
     explanation:'エウセビオス『教会史』7.11によれば、ディオニュシオスは、追放を命じた長官アエミリアヌスとの問答について、双方が語った言葉を記録されたとおりに聞くよう促し、長官の言葉と自分の答えを並べて引く。ウァレリアヌス帝の迫害のもと、257年の審問である。',
     hint:'相手の言葉も、省かずに残しています。',sourceUrl:EUSEBIUS,sourceLabel:'エウセビオス『教会史』7.11',category:'記録の扱い',level:3,nodeId:null,opponentName:HNAME,speech:'長官府の記録とは何か。お前に分かるか。'},
    {id:'finale-herakleides-archive',q:'89年の長官メッティウス・ルフスの布告は、財産記録局に残る古い申告書をどう扱えと命じた？',
     choices:['細心の注意を払って保存せよ','新しい台帳に写したら処分せよ','申告した本人に返せ','神殿に納めよ'],answer:0,
     explanation:'オクシュリンコスで見つかった請願書（P.Oxy. II 237、186年以後）に引かれる布告で、長官は所有者に六か月以内の財産登記を命じ、記録局に古い申告書があれば、その抜粋とともに細心の注意を払って保存せよ、と述べる。のちに偽りの申告が問われたとき、確かめられるようにするためである。',
     hint:'のちに偽りを確かめるための記録です。',sourceUrl:RUFUS,sourceLabel:'長官メッティウス・ルフスの布告（P.Oxy. II 237）',category:'記録の扱い',level:3,nodeId:null,opponentName:HNAME,speech:'最後に問う。新しい台帳ができたなら、古い記録はもう要らぬのではないか。'}
  ];
  const AFTER_DIONYSIUS = ['reveal','pursuit','summit','duel','confession','decision','complete'], AFTER_HERAKLEIDES = ['confession','decision','complete'];
  const questions = [
    {id:'finale-dionysius-assembly',q:'アルシノエの地方で、ネポスの書物をめぐって検討するため、ディオニュシオスが集めたのは誰？',
     choices:['村々の長老（司祭）と教師たち','軍の司令官たち','港の船主たち','劇場の役者たち'],answer:0,
     explanation:'『教会史』7.24に引かれるディオニュシオス自身の言葉によれば、彼は村々の長老と教師たちを呼び集め、希望する信徒も同席させて、公の場で問題を検討した。',
     hint:'教えを伝える役目の人々です。',sourceUrl:EUSEBIUS,sourceLabel:'エウセビオス『教会史』7.24',category:'公開の検討',level:3,nodeId:null,opponentName:NAME,speech:'まず、誰と共に読んだのかを確かめよう。'},
    {id:'finale-dionysius-days',q:'その検討は、どのくらいの時間をかけたと書かれている？',
     choices:['三日間、朝から夕方まで','一晩だけ','一年間','四十日間'],answer:0,
     explanation:'ディオニュシオスは、三日続けて朝から夕方まで共に座り、書物に書かれていることを一つずつ検討したと述べる。',
     hint:'急いで結論を出さなかった、という記述です。',sourceUrl:EUSEBIUS,sourceLabel:'エウセビオス『教会史』7.24',category:'公開の検討',level:3,nodeId:null,opponentName:NAME,speech:'次に、どれほどの時間をかけたかを思い出してほしい。'},
    {id:'finale-dionysius-coracion',q:'検討の終わりに、教えの中心人物コラキオンはどうしたと伝えられる？',
     choices:['反対の論に納得したと認め、その教えを今後は説かないと約束した','町から追放された','書物を燃やすよう命じた','ディオニュシオスを訴えた'],answer:0,
     explanation:'7.24によれば、コラキオンは反対の議論に説得されたと認め、以後その教えを保持も議論も教授もしないと述べた。ただし、これはディオニュシオスの側から書かれた記述である。',
     hint:'力ではなく、議論の結果として語られています。',sourceUrl:EUSEBIUS,sourceLabel:'エウセビオス『教会史』7.24',category:'公開の検討',level:3,nodeId:null,opponentName:NAME,speech:'では、議論の結末を、書かれたとおりに読もう。'},
    {id:'finale-dionysius-source',q:'アルシノエでの検討の経過を、私たちは主に何によって知るか？',
     choices:['エウセビオスが引用する、ディオニュシオス自身の著作『約束について』','ネポス派が残した議事録','ローマ長官の判決文','現地で発掘された碑文'],answer:0,
     explanation:'経過は、ディオニュシオスがネポスの『比喩解釈者への反駁』に応えて書いた二巻の『約束について』の一節を、エウセビオスが引用して伝える。相手側の記録は残らず、一方の当事者の証言として読む必要がある。',
     hint:'誰が書いた記録かを考えてください。',sourceUrl:EUSEBIUS,sourceLabel:'エウセビオス『教会史』7.24',category:'史料の読み方',level:3,nodeId:null,opponentName:NAME,speech:'記録が誰の手によるものかも、忘れてはならない。'},
    {id:'finale-dionysius-canon',q:'ディオニュシオスが祝祭書簡で示したとされる、復活祭を定めるための周期は？',
     choices:['8年の周期','19年の周期','100年の周期','7日の周期'],answer:0,
     explanation:'『教会史』7.20は、彼が祝祭書簡で「8年の周期」を示し、春分の後でなければ復活祭を祝うべきではないと述べたと伝える。19年周期はアナトリオスの計算と結びつけて伝えられる。',
     hint:'アナトリオスの周期とは別の数です。',sourceUrl:EUSEBIUS,sourceLabel:'エウセビオス『教会史』7.20',category:'暦と計算',level:3,nodeId:null,opponentName:NAME,speech:'最後に、数えて確かめる問いだ。似た数と取り違えないように。'}
  ];
  const sceneIds = ['prologue','quay','dionysius','official','trial','reveal','pursuit','summit','duel','confession','decision','complete'];
  const conversations = {
    quay:{number:'一',speaker:'港の書記',portrait:'scribe',title:'削られた行',text:'港の書記が、二枚の控えを並べた。アルシノエの村々で開かれた、書物をめぐる公開の検討の議事の写しだという。\n\n「片方には、異議を述べた人の名と言葉が残っています。もう片方は、同じ箇所が削られて、ひとつの声だけが話したように読めるんです。」\n\n書字板には、削りかすがまだ残っていた。',choices:[
      {id:'compare',label:'二つの控えを、行ごとに比べよう。',reply:'「そこです。同じ人の名が、片方にはある。消されたことは分かっても、まだ誰の指図かは分かりません。」'},
      {id:'people',label:'名前を消された人たちに会いたい。',reply:'「村の教師も、写しを運んだ人もいます。話すことまで禁じられたわけではありません。聞いてくれるなら、私が案内します。」'},
      {id:'seal',label:'封は、誰の印で押されている？',reply:'「長官府の文書係の印です。ただ、印だけで事情のすべてが分かるとは思わないでください。」'}
    ],next:'dionysius'},
    dionysius:{number:'二',speaker:NAME,portrait:'dionysius',title:'三日間の机',text:'司教ディオニュシオスは、控えを受け取ると、しばらく黙って読んだ。\n\n「アッダー。あなたが私とは違う教えを携えていることは知っている。だが、書かれたものを曲げずに読む方法については、同じ机につけるはずだ。」\n\n「アルシノエでは、三日をかけて一つの書物を検討した。異議を唱える者にも、最後まで話させた。」',choices:[
      {id:'objection',label:'異議を述べた人の言葉も、記録に残したのですか。',reply:'「残さなければ、何に納得したのかが誰にも分からなくなる。私が説得したと書くなら、何を論じたのかも示さねばならない。」'},
      {id:'difference',label:'あなたと私は、同じ答えにはならないでしょう。',reply:'「おそらくそうだろう。私があなたの教えを受け入れるとは約束しない。それでも、同じ控えを同じように読むことはできる。」'},
      {id:'time',label:'なぜ、三日もかけたのですか。',reply:'「急げば、声の大きい者の結論が残るだけだ。書物の一節ずつに戻り、書かれていないことを足さないために、時間が要った。」'}
    ],next:'official'},
    official:{number:'三',speaker:'ヘーラクレイデース（架空）',portrait:'official',title:'静かな記録',text:'長官府の文書係ヘーラクレイデースが、控えの束を抱えて現れた。\n\n「包囲と疫病のあとで、この都はようやく落ち着きを取り戻しつつある。争いの言葉をそのまま写せば、また人が集まり、声が荒れる。記録は、静かであるべきだ。」\n\n彼の帯には、港の封と同じ印章が下がっていた。',choices:[
      {id:'custody',label:'預かることと、削ることは違います。',reply:'「違うとも。だが、ある言葉が別の争いを呼ぶ時、残すだけでは責任を果たせぬ。お前には、その重みを引き受けられるか。」'},
      {id:'authority',label:'誰が、残す言葉を選ぶのですか。',reply:'「誰も選ばずに済むと思うか。写す者も、読む者も選んでいる。……私は、その判断を一つの手に集めようとしているだけだ。」'},
      {id:'return',label:'まず、書き手に控えを返してください。',reply:'「性急だな。司教があなたの読み方を確かめると言っていた。彼の問いに答えてから、もう一度ここへ来るがよい。」'}
    ],next:'trial'},
    reveal:{number:'五',speaker:NAME,portrait:'dionysius',title:'原本の行方',text:'ディオニュシオスは、二枚の控えと封を卓に並べた。\n\n「封の印は、長官府の文書係ヘーラクレイデースのものだ。削られる前の原本は、文書庫にあるはずだが……」\n\nそこへ港の書記が駆け込んできた。「原本の束がありません。ヘーラクレイデースさまが抱えて、堤を島のほうへ渡っていきました。大灯台です。」\n\n大灯台の頂では、夜ごとに火が焚かれている。',choices:[
      {id:'chase',label:'大灯台へ追いかけます。',reply:'「行きなさい。私は街に残って、書き手たちを集めておこう。原本が戻ったら、皆の前で読み合わせればよい。」'},
      {id:'fire',label:'まさか、灯台の火で原本を焼くつもりでは。',reply:'「ありうることだ。焼いてしまえば、どちらが本当の控えだったのか、もう誰にも確かめられない。急ぎなさい。」'},
      {id:'copies',label:'ほかに写しは残っていないのですか。',reply:'「村々に写しが散っているかもしれぬ。だが、異議を述べた人の言葉まで残した写しは、あの束だけかもしれない。急ぎなさい。」'}
    ],next:'pursuit'},
    summit:{number:'七',speaker:HNAME,portrait:'official',title:'灯室の前で',text:'灯室の熱が、回廊の石まで伝わってくる。\n\nヘーラクレイデースは原本の束を胸に抱え、火の前に立っていた。\n\n「ここまで上ってきたか。この火は、沖の船に港の口を示すためのものだ。燃やせば、灰は風が運ぶ。異議の言葉も、争いも、もう誰も読まない。」\n\n「記録とは、都を静かに保つための道具だ。私はその務めを果たしているだけだ。」',choices:[
      {id:'light',label:'この塔は、航海する人々の安全のために建てられたはずです。',reply:'「銘文はそう言う。ストラボンもそう書いている。……では記録は、誰の安全のための灯りだというのだ。」'},
      {id:'ashes',label:'燃やせば、確かめる道も消えてしまいます。',reply:'「確かめる者がいなければ、争いも起きぬ。……だが、お前は確かめに来た。ならば、言葉で示してみよ。」'},
      {id:'debate',label:'原本を懸けて、論じ合いましょう。',reply:'「よかろう。この塔の史料と、記録の扱いについて問う。答えられたなら、束はお前に渡そう。」'}
    ],next:'duel'},
    confession:{number:'九',speaker:HNAME,portrait:'official',title:'印章の主',text:'ヘーラクレイデースは、原本の束を火から遠ざけ、回廊の石の上に置いた。\n\n「漆喰が落ちれば、下に刻んだ名が現れる。……隠したつもりの言葉も、いつか誰かが読むのだな。」\n\nヘーラクレイデースは印章を伏せた。\n\n「指図したのは私だ。都が再び騒がぬよう、記録を静かにしておきたかった。」\n\n港の控えを削らせていたのは、長官府の文書係だった。',choices:[
      {id:'responsibility',label:'静けさのために、人の言葉は奪えません。',reply:'「ならば返そう。だが、それで起こる議論から目を背けるな。お前の言葉もまた、読まれ、問い返されるのだから。」'},
      {id:'voices',label:'異なる控えを、一緒に残したい。',reply:'「一つに揃えなければ、対立も残る。……それでも残すというのか。ならば、相違の理由まで人々に示すがよい。」'},
      {id:'hearing',label:'誰のための静けさか、皆の前で話しましょう。',reply:'「私の判断も問いにさらすのか。よかろう。印章の陰で終える話ではなくなった。公開の場で答えよう。」'}
    ],next:'decision'}
  };
  const fresh = ()=>({version:VERSION,scene:'prologue',choices:{},dionysiusCleared:false,herakleidesCleared:false,completed:false,bestScore:0,herBest:0});
  const unlocked = (st=state)=>(window.MH_STORY?.part1||NODES.map(n=>n.id)).every(id=>(st.clearedNodes||[]).includes(id));
  const isBattle = b=>!!b&&b.finaleChapter===CHAPTER_ID;
  const progress = ()=>{if(!state.finale||state.finale.version!==VERSION)state.finale=fresh();return state.finale;};
  const byId=id=>document.getElementById(id);
  const esc=s=>escapeHTML(String(s));
  // Artwork: Dionysius uses the existing historical-boss painting; the scribe and the fictional
  // official are cropped from the resident portrait sheets. Fallbacks keep the chapter readable.
  const endingArtwork = {
    annotate: {src: './assets/illustrations/efcfbfe010814c49e0a67719a89e21977b3b819863b32acf47cf60ccf05f58f3.webp', alt: '机に並べた二枚のパピルスを照合し、葦筆で余白に書き込む書記たち'},
    assembly: {src: './assets/illustrations/1644bef478e98e05827781b04b2f0f4c172b1d89155faf082e6ff550879bec14.webp', alt: '中庭で控えを手に立ち上がった発言者に、アッダーと書き手たちが耳を傾ける場面'}
  };
  const crops={};
  function residentArt(role){
    if(crops[role])return crops[role];
    const P=window.PEOPLE_PORTRAITS;if(!P||!P.readyFor||!P.readyFor(role))return null;
    try{
      const src=P.atlasFor(role),frame=P.frames[role]%8,img=new Image();img.src=src;
      if(!img.complete||!img.naturalWidth)return null;
      const sw=img.naturalWidth/4,sh=img.naturalHeight/2,col=frame%4,row=Math.floor(frame/4);
      const c=document.createElement('canvas');c.width=560;c.height=780;const ctx=c.getContext('2d');
      const scale=Math.max(560/sw,780/sh),cw=560/scale,ch=780/scale;
      ctx.drawImage(img,col*sw+(sw-cw)/2,row*sh+(sh-ch)/2,cw,ch,0,0,560,780);
      return crops[role]=c.toDataURL('image/webp',.88);
    }catch(e){return null;}
  }
  function art(key){
    if(window.FINALE_ART?.[key])return window.FINALE_ART[key];
    if(key==='dionysius')return (typeof HISTORICAL_BOSS_ART!=='undefined'&&HISTORICAL_BOSS_ART.dionysius)||PORTRAITS.boss_dionysius||PORTRAITS.priest;
    if(key==='scribe')return residentArt('scribe')||byId('openingScribeImage')?.src||PORTRAITS.philosopher;
    if(key==='official')return residentArt('householder')||residentArt('scribe')||PORTRAITS.philosopher;
    return byId('openingArrivalImage')?.src||byId('openingHarborImage')?.src||PORTRAITS.philosopher;
  }
  let initialized=false;
  function historyMarkup(){return `<details class="finaleHistory" data-reading-key="finale-history"><summary>史実と創作・参照史料</summary><p>${esc(FICTION)}</p><p>ディオニュシオスは247/248年から264/265年までアレクサンドリアの司教を務めた。ウァレリアヌス帝の迫害のもとで257年に長官アエミリアヌスによって追放され、ガリエヌス帝の寛容令ののち260年ごろ帰還した。アルシノエの地方での三日間の検討、祝祭書簡の8年周期、疫病の際の看護は、エウセビオス『教会史』第7巻に引かれた彼自身の書簡・著作によって伝わる。いずれも一方の当事者の記述であり、相手側の記録は残っていない。</p><p>宣教史はアッダーらの活動がアレクサンドリアまで及んだと伝えるが、二人が会ったという記録はない。アッダーの西方宣教は、H. H. シェーダーの説で244年から261/262年の間に置かれる。面会・台詞・論戦の勝敗、肖像は想像による表現である。</p><p>${esc(PHAROS_NOTE)}</p><ul>${[...sources,...hSources].map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a></li>`).join('')}</ul></details>`;}
  function button(action,label,extra=''){return `<button type="button" data-finale-action="${action}" ${extra}>${label}</button>`;}
  function header(title,chapter='終章'){return `<header class="finaleHeading"><p class="finaleEyebrow">${esc(chapter)} ｜ ${PERIOD}</p><h2>${esc(title)}</h2><p class="finaleFictionLabel">実在の人物を登場させた創作の物語</p></header>`;}
  function picture(key,name){return `<figure class="finalePortrait finalePortrait--${key}"><img src="${esc(art(key))}" alt="${esc(name+'を表現した創作の肖像')}" width="560" height="780"><figcaption>${esc(name)}</figcaption></figure>`;}
  function render(){
    const p=progress(),host=byId('finaleDocument');if(!host)return;
    let body='';
    if(p.scene==='prologue'){
      body=header('削られた議事録')+`<div class="finaleArrival"><img src="${esc(art('harbor'))}" alt="アレクサンドリアの港の想像画"><div><p>ナイルを上り、エジプトの町々を旅して戻ったアッダーは、アレクサンドリアの港で、ある書記に呼び止められる。</p><p>村々で開かれた公開の検討の控えから、異議を述べた人の名と言葉が削られていた。誰が、何のために削ったのか。司教ディオニュシオスが、あなたの読み方を問う。</p><p>人々の声を残すための、最後の問い。</p><div class="finaleActions">${button('begin','終章をはじめる')}${button('leave','いまは街へ戻る')}</div></div></div>`;
    }else if(conversations[p.scene]){
      const s=conversations[p.scene],choice=s.choices.find(c=>c.id===p.choices[p.scene]);
      body=header(s.title,'終章・'+s.number)+`<div class="finaleConversation">${picture(s.portrait,s.speaker)}<section class="finaleSpeech"><p class="finaleSpeaker">${esc(s.speaker)}</p><div class="finaleParagraphs">${s.text.split('\n\n').map(t=>`<p>${esc(t)}</p>`).join('')}</div><div class="finaleChoices" aria-label="返答を選ぶ">${s.choices.map(c=>button('choose',esc(c.label),`data-choice="${c.id}" aria-pressed="${p.choices[p.scene]===c.id}"`)).join('')}</div>${choice?`<div class="finaleReply" tabindex="-1" aria-live="polite"><p class="finaleSpeaker">${esc(s.speaker)}</p><p>${esc(choice.reply)}</p></div><div class="finaleActions">${button('advance',({trial:'ディオニュシオスのもとへ',pursuit:'大灯台へ向かう',duel:'最後の論戦へ'})[s.next]||'続きを聞く')}</div>`:'<p class="finaleHint">返答を選ぶと、会話が進みます。正解・不正解はありません。</p>'}</section></div>`;
    }else if(p.scene==='trial'){
      body=header('司教の対論 — ディオニュシオス','終章・四')+`<div class="finaleConversation">${picture('dionysius',NAME)}<section class="finaleSpeech"><p class="finaleSpeaker">${NAME}</p><p>「封を解く前に、あなたに問う。残された言葉を、誰かに都合のよい結論へ曲げずに読めるか。」</p><p>「私を言い負かすだけでは足りない。書いた者が誰なのか、何が書かれていないのかまで、確かめてほしい。」</p><div class="finaleTrialRule"><strong>最終論戦・全5問</strong><span>4問正解で突破 ／ 時間制限なし ／ 再挑戦できます</span></div>${p.bestScore?`<p>最高記録 ${p.bestScore} / 5問</p>`:''}<div class="finaleActions">${button('battle',isBattle(state.battle)&&!state.battle.finished?'中断した最終論戦を再開':'ディオニュシオスに挑む')}${button('leave','街で準備を整える')}</div><p class="finaleHint">挑戦の前に全員のHP・PP・SPを回復します。設問と解説はプレイヤーが史料を確かめるためのものです。論戦は殺傷を伴いません。</p></section></div>`;
    }else if(p.scene==='pursuit'){
      body=header('大灯台を上る','終章・六')+`<div class="finaleArrival"><img src="${esc(art('harbor'))}" alt="アレクサンドリアの港の想像画"><div><p>ヘプタスタディオンの堤を渡ると、島の東の端に大灯台がそびえていた。方形・八角形・円筒形の三層を上った先、灯室を囲む回廊に、ヘーラクレイデースがいる。</p><p>斜路から南面の扉へ入り、方形の層の二つの階を上って屋上へ。八角形の層の中の階段を抜けると、灯室の回廊に出る。各階の番人は事情を聞いて道を空けてくれた。番人の試問には、あとで挑むこともできる。</p><div class="finaleActions">${button('climb','大灯台の斜路へ急ぐ')}${button('leave','いまは街へ戻る')}</div><p class="finaleHint">回廊のヘーラクレイデースに話しかけると、最後の場面が始まります。</p></div></div>`;
    }else if(p.scene==='duel'){
      const paused=isBattle(state.battle)&&!state.battle.finished&&foeOf(state.battle)==='herakleides';
      body=header('最後の論戦 — ヘーラクレイデース','終章・八')+`<div class="finaleConversation">${picture('official',HNAME)}<section class="finaleSpeech"><p class="finaleSpeaker">${esc(HNAME)}</p><p>「この塔には、隠された名と、刻まれた名がある。記録を扱う者が何を守るべきか、史料で答えてみよ。」</p><p>「五つのうち四つに答えられたなら、原本はお前のものだ。」</p><div class="finaleTrialRule"><strong>最終論戦・全5問</strong><span>4問正解で突破 ／ 時間制限なし ／ 再挑戦できます</span></div>${p.herBest?`<p>最高記録 ${p.herBest} / 5問</p>`:''}<div class="finaleActions">${button('battle2',paused?'中断した最終論戦を再開':'ヘーラクレイデースに挑む')}${button('leave','回廊で準備を整える')}</div><p class="finaleHint">挑戦の前に全員のHP・PP・SPを回復します。設問と解説はプレイヤーが史料を確かめるためのものです。論戦は殺傷を伴いません。</p></section></div>`;
    }else if(p.scene==='decision'){
      body=header('返された言葉','終章・十')+`<div class="finaleConversation">${picture('dionysius',NAME)}<section class="finaleSpeech"><p>封は解かれ、削られる前の控えが書き手たちのもとへ戻った。ディオニュシオスは、書記たちに席を譲る。</p><p>「さて、アッダー。残すと決めた言葉を、どう人々へ返す。」</p><div class="finaleChoices">${button('resolve','異なる控えを並べ、相違に注釈を付ける','data-choice="annotate"')}${button('resolve','異議を述べた人も招き、公開の読み合わせを開く','data-choice="assembly"')}</div><p class="finaleHint">どちらにも結末があります。選択によって物語の最後の言葉が変わります。</p></section></div>`;
    }else{
      const publicReading=p.choices.ending==='assembly';
      const artwork=publicReading?endingArtwork.assembly:endingArtwork.annotate;
      const ending=publicReading?'書き手たちは順に立ち、自分が何を見て、何を述べたのかを語った。意見は揃わなかった。それでも、途中で言葉を削られる者はいなかった。':'異なる控えが並べられ、同じ所と異なる所に注釈が添えられた。一つにまとめなかった余白が、次に読む人のための道になった。';
      body=header('言葉を、次の人へ。','第1部・完')+`<div class="finaleEnding"><img src="${artwork.src}" alt="${esc(artwork.alt)}" width="1600" height="727"><p>${ending}</p><p>ディオニュシオスは、返された控えに目を通した。「納得したと書くなら、何に納得したのかも残しておくことだ。」</p><p>アッダーは手帳を閉じる。ヴェー・アルダシールから携えてきた教えは、旅先のすべての言葉と同じにはならない。それでも、人の言葉を聞き、確かめ、次の人へ渡すことはできる。</p><div class="finaleSeal"><strong>最終論戦を達成</strong><span>ディオニュシオス　最高記録 ${p.bestScore} / 5問</span><span>ヘーラクレイデース　最高記録 ${p.herBest} / 5問</span><span>大灯台の頂で文書係と論じ、原本を取り戻した</span></div><div class="finaleActions">${button('leave','街の探索をつづける')}${button('replay','終章を読み返す')}${button('rematch','ディオニュシオスと再論する')}${button('rematch2','ヘーラクレイデースと再論する')}</div><p class="finaleHint">再論の達成報酬は重複しません。選択を変えて終章を読み返すこともできます。</p></div>`;
    }
    host.innerHTML=body+historyMarkup();
    const modal=byId('readerModal');if(modal)modal.classList.add('hasFinale');
    updateMenu();
  }
  function showScene(id){
    if(!unlocked()){showToast('エジプトの八つの調査印を集めると、第1部の終章が開きます。');return false;}
    const p=progress();if(!sceneIds.includes(id))return false;
    if(AFTER_DIONYSIUS.includes(id)&&!p.dionysiusCleared)return false;
    if(AFTER_HERAKLEIDES.includes(id)&&!p.herakleidesCleared)return false;
    p.scene=id;syncSummit();render();openReader('finale');saveState();return true;
  }
  function open(){
    if(!unlocked()){showToast('エジプトの八つの調査印を集めると、ディオニュシオスとの最終論戦へ進めます。');return false;}
    if(typeof closeConversation==='function')closeConversation(false);
    byId('campMenuModal')?.classList.add('hidden');
    if(state.currentTab!=='battle'){
      const z=OVERWORLD_ZONES.alexandria,p=findSafeZoneSpawn(z);if(getCurrentZone().cityNodeId!=='alexandria')enterZone('alexandria',p.x,p.y,true);
    }
    return showScene(progress().scene);
  }
  function choose(id){const p=progress(),s=conversations[p.scene];if(!unlocked()||!s||!s.choices.some(c=>c.id===id))return false;p.choices[p.scene]=id;render();
    if (!FIELD_RULES.rewardReading('finale-reply:' + p.scene + ':' + id)) saveState();
    byId('finaleDocument')?.querySelector('.finaleReply')?.focus({preventScroll:true});return true;}
  function advance(){const p=progress(),s=conversations[p.scene];return !!s&&!!s.choices.find(c=>c.id===p.choices[p.scene])&&showScene(s.next);}
  function resolve(choice){if(!unlocked()||!progress().dionysiusCleared||!progress().herakleidesCleared||progress().scene!=='decision'||!['annotate','assembly'].includes(choice))return false;progress().choices.ending=choice;progress().completed=true;return showScene('complete');}
  function profile(){return {id:'finale-dionysius',name:NAME,role:'最終対論者 · アレクサンドリアの司教',sprite:'boss_dionysius',type:'キリスト教・アレクサンドリア',period:'司教在位247/248–264/265年',stance:'書物を公の場で一節ずつ検討し、異議を述べる者にも最後まで話させる。',intro:'封を解く前に、あなたに問う。書いた者が誰なのか、何が書かれていないのかまで確かめなさい。',scope:FICTION,lines:questions.map(q=>q.speech),sources};}
  const battleTitle='最終論戦 — ディオニュシオス',battleRole='アレクサンドリアの司教 · 創作の対論';
  const hBattleTitle='最後の論戦 — 大灯台の頂',hBattleRole='長官府の文書係 · 創作の人物';
  function hProfile(){return {id:'finale-herakleides',name:HNAME,role:'最後の論者 · 長官府の文書係（架空の人物）',sprite:'greek_philosopher',type:'長官府の文書',period:'3世紀中葉の場面（創作の人物）',stance:'記録は都を静かに保つための道具だと考え、争いを呼ぶ言葉を残すことをためらう。',intro:'この塔には、隠された名と、刻まれた名がある。記録を扱う者が何を守るべきか、史料で答えてみよ。',scope:FICTION+' '+PHAROS_NOTE,lines:hQuestions.map(q=>q.speech),sources:hSources};}
  const FOES={
    dionysius:{name:NAME,title:battleTitle,role:battleRole,type:'キリスト教・アレクサンドリア',lv:28,hp:360,portrait:'dionysius',sprite:'boss_dionysius',qs:questions,badge:'アレクサンドリアの司教 · 全5問／4問正解で突破'},
    herakleides:{name:HNAME,title:hBattleTitle,role:hBattleRole,type:'長官府の文書',lv:30,hp:400,portrait:'official',sprite:'greek_philosopher',qs:hQuestions,badge:'長官府の文書係（架空） · 全5問／4問正解で突破'}
  };
  const foeOf=b=>b?.finaleFoe==='herakleides'?'herakleides':'dionysius';
  function startBattle(replay=false,foe='dionysius'){
    if(!unlocked())return false;
    if(foe!=='herakleides')foe='dionysius';
    const p=progress();if(foe==='herakleides'&&!p.dionysiusCleared)return false;
    const current=state.battle;
    if(current&&!current.finished&&!isBattle(current)){showToast('先に、中断している論戦を終えてください。終章の進行は残っています。');closeReader(false);switchTab('battle');return false;}
    closeReader(false);closeConversation(false);byId('campMenuModal')?.classList.add('hidden');
    if(isBattle(current)&&!current.finished&&!replay){switchTab('battle');renderBattleState();return true;}
    healEntireParty();
    const f=FOES[foe];p.scene=foe==='herakleides'?'duel':'trial';
    state.battle={mode:'practice',finaleChapter:CHAPTER_ID,finaleFoe:foe,nodeId:null,wildSpeciesId:null,trainerId:null,voicePersona:'Orus',title:f.title,enemyName:f.name,enemyRole:f.role,enemyType:f.type,enemyLv:f.lv,enemyPortrait:art(f.portrait),enemyMaxHp:f.hp,enemyHp:f.hp,questions:f.qs.map(cloneAndShuffleQuestion),currentIndex:0,selectedMoveIdx:0,activeMenu:'moves',answeredCurrent:false,hiddenChoiceIndices:[],hintShown:false,ardahangBoost:false,correctInBattle:0,finished:false};
    sfxSelect();switchTab('battle');applyAutoMoveBonus();renderBattleState();speakCurrentBattleQuestion();saveState();return true;
  }
  // The archivist waits on the gallery of the lantern from the moment the seal is traced to him.
  let summitNpc=null,pharosHooked=false;
  const chasing=()=>unlocked()&&progress().dionysiusCleared===true&&progress().herakleidesCleared!==true;
  function syncSummit(p=progress(),st=state){
    const z=typeof INTERIOR_ZONES!=='undefined'&&INTERIOR_ZONES.pharos_lantern;if(!z||!summitNpc)return;
    const want=unlocked(st)&&p?.dionysiusCleared===true,i=z.npcs.findIndex(n=>n.id===HER_NPC);
    if(want&&i<0)z.npcs.push(summitNpc);else if(!want&&i>=0)z.npcs.splice(i,1);
  }
  function meetSummit(){
    const p=progress();if(!unlocked()||!p.dionysiusCleared)return false;
    if(!p.herakleidesCleared){if(!['summit','duel'].includes(p.scene))p.scene='summit';}
    else if(!AFTER_HERAKLEIDES.includes(p.scene))p.scene=p.completed?'complete':'confession';
    return showScene(p.scene);
  }
  function climb(){
    if(!chasing())return false;
    const z=resolveGameZone('pharos_court');if(!z)return false;
    closeReader(false);if(typeof closeConversation==='function')closeConversation(false);if(typeof closeBattleDetails==='function')closeBattleDetails();byId('campMenuModal')?.classList.add('hidden');
    switchTab('field');
    const s=isBlockedTile(z,7,9)?findSafeZoneSpawn(z):{x:7,y:9};
    enterZone('pharos_court',s.x,s.y,true);
    if(typeof setFieldDialogue==='function')setFieldDialogue('港の書記','北の扉から塔に入り、上の階へ。番人たちには話を通してあります。ヘーラクレイデースさまは、灯室の回廊です。','Orus',true);
    saveState();return true;
  }
  function hookPharos(){
    const install=()=>{
      const z=typeof INTERIOR_ZONES!=='undefined'&&INTERIOR_ZONES.pharos_lantern;if(pharosHooked||!z)return;pharosHooked=true;
      const at=[[7,2],[8,2],[6,2],[9,2]].find(([x,y])=>z.grid[y]?.[x]==='.'&&!z.npcs.some(n=>n.x===x&&n.y===y)&&!(z.furniture||[]).some(f=>f.x===x&&f.y===y))||[7,2];
      summitNpc={id:HER_NPC,role:'talk',name:HNAME,sprite:'greek_philosopher',x:at[0],y:at[1],line:'……ここまで上ってきたか。',voice:'Orus',dialogueSceneId:'finale-herakleides',finaleBoss:true,
        look:{sex:'m',skin:'#b08462',hair:'#c8c2b8',hairStyle:'short',beard:'long',beardCol:'#d2ccc2',tunic:'#8a6a4c',len:'ankle',belt:'#5a3f28',mantle:{style:'diag',color:'#6b5440'},props:['scroll']}};
      syncSummit();
      // During the chase the wardens of the storeys let Addā through; their questions stay open.
      const prevEnter=window.enterZone;
      window.enterZone=function(zoneId){
        const t=typeof resolveGameZone==='function'?resolveGameZone(zoneId):null,chase=chasing();let out;
        if(t&&chase&&GATED.includes(t.id)&&t.siteRequires){const keep=t.siteRequires;t.siteRequires=null;try{out=prevEnter.apply(this,arguments);}finally{t.siteRequires=keep;}}
        else out=prevEnter.apply(this,arguments);
        if(t?.id==='pharos_lantern'&&chase&&state.zoneId==='pharos_lantern'&&typeof setFieldDialogue==='function')setFieldDialogue(HNAME,'……来たか。灯室の火の前で話そう。','Orus',true);
        return out;
      };
      const prevTalk=window.openNpcConversation;
      window.openNpcConversation=function(npc){return npc&&npc.id===HER_NPC?meetSummit():prevTalk.apply(this,arguments);};
    };
    const ms=window.initMonumentSitesWorld;
    if(typeof INTERIOR_ZONES!=='undefined'&&INTERIOR_ZONES.pharos_lantern)install();
    else if(typeof ms==='function')window.initMonumentSitesWorld=function(){const r=ms.apply(this,arguments);install();return r;};
  }
  function updateMenu(){
    const b=byId('finaleMenuBtn');
    if(b){const p=progress(),paused=isBattle(state.battle)&&!state.battle.finished;b.disabled=!unlocked();
      b.textContent=!unlocked()?'第1部の終章 — エジプトの八つの調査印で解放':p.completed?'終章を読み返す — 削られた議事録':paused?(foeOf(state.battle)==='herakleides'?'最後の論戦を再開 — ヘーラクレイデース':'最終論戦を再開 — ディオニュシオス'):p.scene==='pursuit'&&p.dionysiusCleared&&!p.herakleidesCleared?'大灯台へ — 原本を追う':p.dionysiusCleared?'終章の続きを見る':'終章へ — 削られた議事録';}
    const ending=byId('battleEpilogueBtn');if(ending&&unlocked())ending.textContent=isBattle(state.battle)&&state.battle.outcome==='win'?(foeOf(state.battle)==='herakleides'?'印章の主を確かめる':'原本の行方を確かめる'):'終章へ進む';
  }
  function init(){
    if(initialized)return;initialized=true;
    for(const q of [...questions,...hQuestions]){QUESTION_INDEX[q.id]=q;SOURCES[q.id]={label:q.sourceLabel,url:q.sourceUrl};}
    const p=profile(),sourceKeys=sources.map((s,i)=>{const k='finale_dionysius_'+i;OPPONENT_SOURCES[k]=s;return k;});
    OPPONENT_PROFILES['finale-dionysius']={...p,sourceKeys};
    const hp=hProfile(),hKeys=hSources.map((s,i)=>{const k='finale_herakleides_'+i;OPPONENT_SOURCES[k]=s;return k;});
    OPPONENT_PROFILES['finale-herakleides']={...hp,sourceKeys:hKeys};
    DIALOGUE_SCENES['finale-herakleides']={opening:conversations.summit.text,choices:conversations.summit.choices.map(c=>({...c,trust:1})),closing:'問いを急いで閉じなくてよい。論戦に戻ったら、残る記録を一つずつ確かめよう。'};
    DIALOGUE_SCENES['finale-dionysius']={opening:conversations.dionysius.text,choices:conversations.dionysius.choices.map(c=>({...c,trust:1})),closing:'問いを急いで閉じなくてよい。論戦に戻ったら、残る記録を一つずつ確かめよう。'};
    READER_DOCUMENTS.finale={id:'finaleDocument',title:'終章 · 削られた議事録｜3世紀中葉',reading:() => {
      const p = progress();
      return p.scene === 'complete' ? 'complete:' + p.choices.ending : p.scene;
    }};
    if(!byId('finaleDocument')){const home=document.createElement('div');home.id='finaleDocumentHome';home.hidden=true;const article=document.createElement('article');article.id='finaleDocument';article.className='finaleDocument';home.appendChild(article);document.body.appendChild(home);}
    const host=document.querySelector('.campNextActions');if(host&&!byId('finaleMenuBtn')){const b=document.createElement('button');b.id='finaleMenuBtn';b.type='button';b.className='campPrimary finaleMenuButton';b.dataset.finaleAction='open';host.appendChild(b);}
    hookPharos();
    updateMenu();
  }
  // Public hooks retain the existing save schema and modal/focus machinery.
  const oldNormaliseBattle=window.normaliseBattle;
  window.normaliseBattle=function(raw,st){
    const owns=raw?.finaleChapter===CHAPTER_ID,foe=foeOf(raw),qs=FOES[foe].qs,all=[...questions,...hQuestions];
    const includesOwn=raw?.questions?.some?.(q=>all.some(x=>x.id===q.id));
    if(includesOwn&&!owns&&raw.mode!=='review')return null;
    if(owns&&(!unlocked(st)||raw.mode!=='practice'||raw.questions?.length!==5||qs.some(q=>!raw.questions.some(x=>x.id===q.id))))return null;
    const b=oldNormaliseBattle.apply(this,arguments);if(!b||!owns)return b;
    const f=FOES[foe];b.finaleChapter=CHAPTER_ID;b.finaleFoe=foe;b.title=f.title;b.enemyName=f.name;b.enemyRole=f.role;b.enemyPortrait=art(f.portrait);b.enemyLv=f.lv;b.voicePersona='Orus';b.enemyType=f.type;return b;
  };
  const oldNormaliseSave=window.normaliseSave;
  window.normaliseSave=function(raw){
    const st=oldNormaliseSave.apply(this,arguments),p=fresh(),r=raw?.finale;
    if(unlocked(st)&&r&&(r.version===VERSION||r.version===1)){
      // Version 1 was the fifth-century chapter: keep the cleared flag, map its scene names.
      const cleared=r.version===1?r.hypatiaCleared===true:r.dionysiusCleared===true;
      const legacy={hypatia:'dionysius',cyril:'official'};
      p.dionysiusCleared=cleared;p.bestScore=numberIn(r.bestScore,0,5,0);
      if(cleared)p.bestScore=Math.max(4,p.bestScore);
      // Saves from before the Pharos debate resume at the chase, even if they had read the ending.
      p.herakleidesCleared=cleared&&r.version===VERSION&&r.herakleidesCleared===true;p.herBest=numberIn(r.herBest,0,5,0);
      if(p.herakleidesCleared)p.herBest=Math.max(4,p.herBest);
      p.completed=p.herakleidesCleared&&r.completed===true;
      const scene=legacy[r.scene]||r.scene;
      p.scene=sceneIds.includes(scene)?scene:'prologue';
      if(AFTER_DIONYSIUS.includes(p.scene)&&!p.dionysiusCleared)p.scene='trial';
      if(AFTER_HERAKLEIDES.includes(p.scene)&&!p.herakleidesCleared)p.scene='pursuit';
      if(p.scene==='complete'&&!p.completed)p.scene='decision';
      if(r.version===VERSION)for(const[id,s]of Object.entries(conversations)){const choice=r.choices?.[id];if(s.choices.some(c=>c.id===choice))p.choices[id]=choice;}
      if(['annotate','assembly'].includes(r.choices?.ending))p.choices.ending=r.choices.ending;
    }
    if(isBattle(st.battle)){if(foeOf(st.battle)==='herakleides'&&!p.dionysiusCleared)st.battle=null;else p.scene=foeOf(st.battle)==='herakleides'?'duel':'trial';}
    st.finale=p;syncSummit(p,st);return st;
  };
  const oldGetOpponentProfile=window.getOpponentProfile;
  window.getOpponentProfile=function(b=state.battle){return isBattle(b)?(foeOf(b)==='herakleides'?hProfile():profile()):oldGetOpponentProfile.apply(this,arguments);};
  const oldSprite=window.resolveSpeciesSpriteKey;
  window.resolveSpeciesSpriteKey=function(speciesId,nodeId,role){return state.currentTab==='battle'&&isBattle(state.battle)&&['trainer','gym'].includes(role)&&!speciesId?FOES[foeOf(state.battle)].sprite:oldSprite.apply(this,arguments);};
  const oldReplay=window.historicalBossReplay;
  window.historicalBossReplay=function(b){return isBattle(b)?(foeOf(b)==='herakleides'?progress().herakleidesCleared:progress().dionysiusCleared):oldReplay.apply(this,arguments);};
  const oldNext=window.handleNextQuestion;
  window.handleNextQuestion=function(){
    const b=state.battle,wasOpen=isBattle(b)&&!b.finished,alms=state.almsCharges,foe=foeOf(b),p0=progress(),already=foe==='herakleides'?p0.herakleidesCleared:p0.dionysiusCleared;
    const result=oldNext.apply(this,arguments);
    if(wasOpen&&state.battle===b&&b.finished){
      const p=progress(),title=byId('battleOutcomeTitle'),desc=byId('battleOutcomeDesc');
      if(foe==='herakleides'){
        p.herBest=Math.max(p.herBest||0,b.correctInBattle);p.scene='duel';
        if(b.outcome==='win'){p.herakleidesCleared=true;p.scene=p.completed?'complete':'confession';title.textContent='最後の論戦を達成 — ヘーラクレイデース';desc.textContent=`${b.correctInBattle} / 5問正解。「漆喰は、いつか落ちるのだな。」ヘーラクレイデースは、原本の束を火から遠ざけた。`;if(already)state.almsCharges=alms;}
        else{title.textContent='ヘーラクレイデースの問いを、もう一度';desc.textContent=`${b.correctInBattle} / 5問正解。突破には4問の正解が必要です。解説を読み直して再挑戦できます。再挑戦時は全員が回復します。`;}
      }else{
        p.bestScore=Math.max(p.bestScore,b.correctInBattle);p.scene='trial';
        if(b.outcome==='win'){p.dionysiusCleared=true;p.scene=p.herakleidesCleared?(p.completed?'complete':'confession'):'reveal';title.textContent='最終論戦を達成 — ディオニュシオス';desc.textContent=`${b.correctInBattle} / 5問正解。「あなたは私の名ではなく、書かれたものを根拠に答えた。」封の印の主は、削られる前の原本を抱えて姿を消していた。`;if(already)state.almsCharges=alms;}
        else{title.textContent='ディオニュシオスの問いを、もう一度';desc.textContent=`${b.correctInBattle} / 5問正解。突破には4問の正解が必要です。解説を読み直して再挑戦できます。再挑戦時は全員が回復します。`;}
      }
      syncSummit();updateMenu();saveState();
    }
    return result;
  };
  const oldBattleRender=window.renderBattleState;
  window.renderBattleState=function(){const result=oldBattleRender.apply(this,arguments);if(isBattle(state.battle)){const f=FOES[foeOf(state.battle)];byId('viewBattle').dataset.finale=foeOf(state.battle);byId('battleNodeBadge').textContent=f.title;byId('battleEnemyRole').textContent=f.badge;}else if(byId('viewBattle'))delete byId('viewBattle').dataset.finale;updateMenu();return result;};
  const oldSidebar=window.renderFieldSidebars;
  window.renderFieldSidebars=function(){const result=oldSidebar.apply(this,arguments);updateMenu();return result;};
  const oldJournal=window.openJourneyJournal;
  window.openJourneyJournal=function(){const result=oldJournal.apply(this,arguments);const host=byId('journeyDocument');if(host&&unlocked()){const section=document.createElement('section');section.className='finaleJournalLink';section.innerHTML=`<p>終章 ｜ ${PERIOD}</p><h3>削られた議事録</h3><p>司教ディオニュシオスとの論戦と、議事の控えを削らせた架空の文書係との、大灯台の頂での論戦を描く創作の物語。</p>${button('open',progress().completed?'終章を読み返す':'終章へ進む')}`;host.prepend(section);}return result;};
  const oldEpilogue=window.openJourneyEpilogue;
  window.openJourneyEpilogue=function(){return unlocked()?open():oldEpilogue.apply(this,arguments);};
  const oldCloseReader=window.closeReader;
  window.closeReader=function(){const result=oldCloseReader.apply(this,arguments);byId('readerModal')?.classList.remove('hasFinale');return result;};
  const oldOpenReader=window.openReader;
  window.openReader=function(key){const result=oldOpenReader.apply(this,arguments);byId('readerModal')?.classList.toggle('hasFinale',key==='finale');return result;};
  document.addEventListener('click',event=>{
    const control=event.target.closest?.('button');if(!control||control.disabled)return;
    if(control.dataset.action==='retry-battle'&&isBattle(state.battle)){event.preventDefault();event.stopImmediatePropagation();if(typeof closeBattleDetails==='function')closeBattleDetails();startBattle(true,foeOf(state.battle));return;}
    const action=control.dataset.finaleAction;if(!action)return;event.preventDefault();event.stopImmediatePropagation();
    if(action==='open')open();else if(action==='begin')showScene('quay');else if(action==='choose')choose(control.dataset.choice);else if(action==='advance')advance();else if(action==='battle')startBattle();else if(action==='resolve')resolve(control.dataset.choice);else if(action==='leave'){closeReader();switchTab('field');saveState();}else if(action==='replay')showScene('prologue');else if(action==='rematch')startBattle(true);else if(action==='rematch2')startBattle(true,'herakleides');else if(action==='battle2')startBattle(false,'herakleides');else if(action==='climb')climb();
  },true);
  return {init,open,showScene,choose,advance,resolve,startBattle,isBattle,unlocked,progress,questions,sources,hQuestions,hSources,meetSummit,climb,syncSummit,fictionNotice:FICTION};
})();
function initFinaleWorld(){finaleChapter.init();}

