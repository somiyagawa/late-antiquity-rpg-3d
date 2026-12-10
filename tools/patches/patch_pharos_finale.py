#!/usr/bin/env python3
"""The last boss on top of the Pharos.

  python3 tools/patches/patch_pharos_finale.py IN.html OUT.html     (after patch_alexandria_polis.py)

After the debate with Dionysius, the fictional archivist Herakleides carries the unredacted
originals up the lighthouse. The player climbs the tower (the wardens let Addā through during
the chase), meets him on the gallery of pharos_lantern and holds the last debate there: five
questions on the Pharos inscription (Lucian, Pliny), on writing for posterity (Lucian), on the
record of Dionysius's hearing (Eusebius HE 7.11) and on keeping old registers (the edict of
Mettius Rufus, P.Oxy. II 237). His confession follows, then the existing decision and ending.

Edits finale.js by exact text pairs (each must occur once) and widens one CSS selector.
Saves keep version 2: old saves that had finished the chapter resume at the chase.
Running it on its own output changes nothing.
"""
import sys
src, dst = sys.argv[1:]
d = open(src, 'rb').read()
tag = b'<script data-offline-module="finale.js">'; assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a); js = d[a:b].decode('utf-8')
MARK = '/*mh-pharos-finale*/'
if MARK in js:
    open(dst, 'wb').write(d); print('already patched'); sys.exit(0)


def rep(old, new):
    global js
    assert js.count(old) == 1, ('anchor', old[:80], js.count(old))
    js = js.replace(old, new, 1)


def span(start, end, new, keep_end=True):
    """Replace from `start` up to `end` (end kept when keep_end)."""
    global js
    assert js.count(start) == 1, ('start', start[:60]); i = js.index(start)
    j = js.index(end, i); assert j > i, ('end', end[:60])
    js = js[:i] + new + (js[j:] if keep_end else js[j + len(end):])


# 1. Herakleides, his sources and his five questions.
rep("const NAME = 'ディオニュシオス';\n", r"""const NAME = 'ディオニュシオス';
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
""")

# 2. Scenes: the reveal now sends Addā after the originals; the summit, the duel and the confession are new.
rep("  const sceneIds = ['prologue','quay','dionysius','official','trial','reveal','decision','complete'];",
    "  const sceneIds = ['prologue','quay','dionysius','official','trial','reveal','pursuit','summit','duel','confession','decision','complete'];")
span("    reveal:{number:'五'", "],next:'decision'}\n  };", r"""    reveal:{number:'五',speaker:NAME,portrait:'dionysius',title:'原本の行方',text:'ディオニュシオスは、二枚の控えと封を卓に並べた。\n\n「封の印は、長官府の文書係ヘーラクレイデースのものだ。削られる前の原本は、文書庫にあるはずだが……」\n\nそこへ港の書記が駆け込んできた。「原本の束がありません。ヘーラクレイデースさまが抱えて、堤を島のほうへ渡っていきました。大灯台です。」\n\n大灯台の頂では、夜ごとに火が焚かれている。',choices:[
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
  };""", keep_end=False)

rep("const fresh = ()=>({version:VERSION,scene:'prologue',choices:{},dionysiusCleared:false,completed:false,bestScore:0});",
    "const fresh = ()=>({version:VERSION,scene:'prologue',choices:{},dionysiusCleared:false,herakleidesCleared:false,completed:false,bestScore:0,herBest:0});")

# 3. Reader pages.
rep("<ul>${sources.map(s=>", "<p>${esc(PHAROS_NOTE)}</p><ul>${[...sources,...hSources].map(s=>")
rep('最後の対論者、司教ディオニュシオスが、あなたの読み方を問う。', '司教ディオニュシオスが、あなたの読み方を問う。')
rep('人々の声を残すための、最後の五つの問い。', '人々の声を残すための、最後の問い。')
rep("${button('advance',s.next==='trial'?'ディオニュシオスのもとへ':'続きを聞く')}",
    "${button('advance',({trial:'ディオニュシオスのもとへ',pursuit:'大灯台へ向かう',duel:'最後の論戦へ'})[s.next]||'続きを聞く')}")
rep("header('最後の対論 — ディオニュシオス','終章・四')", "header('司教の対論 — ディオニュシオス','終章・四')")
rep("    }else if(p.scene==='decision'){", r"""    }else if(p.scene==='pursuit'){
      body=header('大灯台を上る','終章・六')+`<div class="finaleArrival"><img src="${esc(art('harbor'))}" alt="アレクサンドリアの港の想像画"><div><p>ヘプタスタディオンの堤を渡ると、島の東の端に大灯台がそびえていた。方形・八角形・円筒形の三層を上った先、灯室を囲む回廊に、ヘーラクレイデースがいる。</p><p>斜路から南面の扉へ入り、方形の層の二つの階を上って屋上へ。八角形の層の中の階段を抜けると、灯室の回廊に出る。各階の番人は事情を聞いて道を空けてくれた。番人の試問には、あとで挑むこともできる。</p><div class="finaleActions">${button('climb','大灯台の斜路へ急ぐ')}${button('leave','いまは街へ戻る')}</div><p class="finaleHint">回廊のヘーラクレイデースに話しかけると、最後の場面が始まります。</p></div></div>`;
    }else if(p.scene==='duel'){
      const paused=isBattle(state.battle)&&!state.battle.finished&&foeOf(state.battle)==='herakleides';
      body=header('最後の論戦 — ヘーラクレイデース','終章・八')+`<div class="finaleConversation">${picture('official',HNAME)}<section class="finaleSpeech"><p class="finaleSpeaker">${esc(HNAME)}</p><p>「この塔には、隠された名と、刻まれた名がある。記録を扱う者が何を守るべきか、史料で答えてみよ。」</p><p>「五つのうち四つに答えられたなら、原本はお前のものだ。」</p><div class="finaleTrialRule"><strong>最終論戦・全5問</strong><span>4問正解で突破 ／ 時間制限なし ／ 再挑戦できます</span></div>${p.herBest?`<p>最高記録 ${p.herBest} / 5問</p>`:''}<div class="finaleActions">${button('battle2',paused?'中断した最終論戦を再開':'ヘーラクレイデースに挑む')}${button('leave','回廊で準備を整える')}</div><p class="finaleHint">挑戦の前に全員のHP・PP・SPを回復します。設問と解説はプレイヤーが史料を確かめるためのものです。論戦は殺傷を伴いません。</p></section></div>`;
    }else if(p.scene==='decision'){""")
rep("header('返された言葉','終章・六')", "header('返された言葉','終章・十')")
rep("<span>ディオニュシオス　最高記録 ${p.bestScore} / 5問</span><span>議事録を削らせた文書係と対話し、記録を取り戻した</span>",
    "<span>ディオニュシオス　最高記録 ${p.bestScore} / 5問</span><span>ヘーラクレイデース　最高記録 ${p.herBest} / 5問</span><span>大灯台の頂で文書係と論じ、原本を取り戻した</span>")
rep("${button('rematch','ディオニュシオスと再論する')}", "${button('rematch','ディオニュシオスと再論する')}${button('rematch2','ヘーラクレイデースと再論する')}")

# 4. Scene rules.
rep("    if(['reveal','decision','complete'].includes(id)&&!p.dionysiusCleared)return false;\n    p.scene=id;render();openReader('finale');saveState();return true;",
    "    if(AFTER_DIONYSIUS.includes(id)&&!p.dionysiusCleared)return false;\n    if(AFTER_HERAKLEIDES.includes(id)&&!p.herakleidesCleared)return false;\n    p.scene=id;syncSummit();render();openReader('finale');saveState();return true;")
rep("if(!unlocked()||!progress().dionysiusCleared||progress().scene!=='decision'",
    "if(!unlocked()||!progress().dionysiusCleared||!progress().herakleidesCleared||progress().scene!=='decision'")

# 5. Two opponents, the climb, the person on the gallery.
span("  const battleTitle=", "  function updateMenu(){", r"""  const battleTitle='最終論戦 — ディオニュシオス',battleRole='アレクサンドリアの司教 · 創作の対論';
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
""")
span("  function updateMenu(){", "  function init(){", r"""  function updateMenu(){
    const b=byId('finaleMenuBtn');
    if(b){const p=progress(),paused=isBattle(state.battle)&&!state.battle.finished;b.disabled=!unlocked();
      b.textContent=!unlocked()?'終章 — 十三の調査印で解放':p.completed?'終章を読み返す — 削られた議事録':paused?(foeOf(state.battle)==='herakleides'?'最後の論戦を再開 — ヘーラクレイデース':'最終論戦を再開 — ディオニュシオス'):p.scene==='pursuit'&&p.dionysiusCleared&&!p.herakleidesCleared?'大灯台へ — 原本を追う':p.dionysiusCleared?'終章の続きを見る':'終章へ — 削られた議事録';}
    const ending=byId('battleEpilogueBtn');if(ending&&unlocked())ending.textContent=isBattle(state.battle)&&state.battle.outcome==='win'?(foeOf(state.battle)==='herakleides'?'印章の主を確かめる':'原本の行方を確かめる'):'終章へ進む';
  }
""")
rep("for(const q of questions){QUESTION_INDEX[q.id]=q;SOURCES[q.id]={label:q.sourceLabel,url:q.sourceUrl};}",
    "for(const q of [...questions,...hQuestions]){QUESTION_INDEX[q.id]=q;SOURCES[q.id]={label:q.sourceLabel,url:q.sourceUrl};}")
rep("DIALOGUE_SCENES['finale-dionysius']=",
    "const hp=hProfile(),hKeys=hSources.map((s,i)=>{const k='finale_herakleides_'+i;OPPONENT_SOURCES[k]=s;return k;});\n    OPPONENT_PROFILES['finale-herakleides']={...hp,sourceKeys:hKeys};\n    DIALOGUE_SCENES['finale-herakleides']={opening:conversations.summit.text,choices:conversations.summit.choices.map(c=>({...c,trust:1})),closing:'問いを急いで閉じなくてよい。論戦に戻ったら、残る記録を一つずつ確かめよう。'};\n    DIALOGUE_SCENES['finale-dionysius']=")
rep("    updateMenu();\n  }\n  // Public hooks retain", "    hookPharos();\n    updateMenu();\n  }\n  // Public hooks retain")

# 6. Saves and battle hooks.
span("  window.normaliseBattle=function(raw,st){", "  const oldNormaliseSave", r"""  window.normaliseBattle=function(raw,st){
    const owns=raw?.finaleChapter===CHAPTER_ID,foe=foeOf(raw),qs=FOES[foe].qs,all=[...questions,...hQuestions];
    const includesOwn=raw?.questions?.some?.(q=>all.some(x=>x.id===q.id));
    if(includesOwn&&!owns&&raw.mode!=='review')return null;
    if(owns&&(!unlocked(st)||raw.mode!=='practice'||raw.questions?.length!==5||qs.some(q=>!raw.questions.some(x=>x.id===q.id))))return null;
    const b=oldNormaliseBattle.apply(this,arguments);if(!b||!owns)return b;
    const f=FOES[foe];b.finaleChapter=CHAPTER_ID;b.finaleFoe=foe;b.title=f.title;b.enemyName=f.name;b.enemyRole=f.role;b.enemyPortrait=art(f.portrait);b.enemyLv=f.lv;b.voicePersona='Orus';b.enemyType=f.type;return b;
  };
""")
span("  window.normaliseSave=function(raw){", "  const oldGetOpponentProfile", r"""  window.normaliseSave=function(raw){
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
""")
rep("return isBattle(b)?profile():oldGetOpponentProfile.apply(this,arguments);",
    "return isBattle(b)?(foeOf(b)==='herakleides'?hProfile():profile()):oldGetOpponentProfile.apply(this,arguments);")
rep("&&!speciesId?'boss_dionysius':oldSprite", "&&!speciesId?FOES[foeOf(state.battle)].sprite:oldSprite")
rep("return isBattle(b)?progress().dionysiusCleared:oldReplay",
    "return isBattle(b)?(foeOf(b)==='herakleides'?progress().herakleidesCleared:progress().dionysiusCleared):oldReplay")
span("  window.handleNextQuestion=function(){", "  const oldBattleRender", r"""  window.handleNextQuestion=function(){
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
""")
rep("byId('viewBattle').dataset.finale='dionysius';byId('battleNodeBadge').textContent=battleTitle;byId('battleEnemyRole').textContent='アレクサンドリアの司教 · 全5問／4問正解で突破';",
    "const f=FOES[foeOf(state.battle)];byId('viewBattle').dataset.finale=foeOf(state.battle);byId('battleNodeBadge').textContent=f.title;byId('battleEnemyRole').textContent=f.badge;")
rep('司教ディオニュシオスとの最終論戦と、議事の控えを削らせた架空の文書係を描く創作の物語。',
    '司教ディオニュシオスとの論戦と、議事の控えを削らせた架空の文書係との、大灯台の頂での論戦を描く創作の物語。')
rep("startBattle(true);return;}", "startBattle(true,foeOf(state.battle));return;}")
rep("else if(action==='rematch')startBattle(true);",
    "else if(action==='rematch')startBattle(true);else if(action==='rematch2')startBattle(true,'herakleides');else if(action==='battle2')startBattle(false,'herakleides');else if(action==='climb')climb();")
rep("return {init,open,showScene,choose,advance,resolve,startBattle,isBattle,unlocked,progress,questions,sources,fictionNotice:FICTION};",
    "return {init,open,showScene,choose,advance,resolve,startBattle,isBattle,unlocked,progress,questions,sources,hQuestions,hSources,meetSummit,climb,syncSummit,fictionNotice:FICTION};")

d = d[:a] + js.encode('utf-8') + d[b:]
css = b'#viewBattle[data-finale="dionysius"] #battleNodeBadge'
assert d.count(css) == 1, d.count(css)
d = d.replace(css, b'#viewBattle[data-finale] #battleNodeBadge')
open(dst, 'wb').write(d)
print('finale.js patched:', len(js))
