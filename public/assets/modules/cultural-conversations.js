
/* Everyday conversations, with separately dated evidence. Main story: 414 CE.
 * Original scenes, services and saved choice IDs remain intact. New temple and
 * route scenes already contain their own researched teaching and are left alone.
 */
(() => {
  'use strict';
  const refs = {
    ctes:{title:'The Metropolitan Museum of Art — Ctesiphon',url:'https://www.metmuseum.org/essays/ctesiphon'},
    dura:{title:'Yale University Art Gallery — Dura-Europos: Excavating Antiquity',url:'https://duraeuropos.artgallery.yale.edu/'},
    palmyra:{title:'UNESCO World Heritage Centre — Site of Palmyra',url:'https://whc.unesco.org/en/list/23/'},
    elephantine:{title:'エジプト観光考古省 — Elephantine',url:'https://egymonuments.gov.eg/en/archaeological-sites/elephantine-1/'},
    coptic:{title:'UCL Digital Egypt — Writing in Egypt: Coptic',url:'https://www.ucl.ac.uk/museums-static/digitalegypt/writing/coptic.html'},
    cloth:{title:'The Metropolitan Museum of Art — Tunic, 90.5.932（4世紀）',url:'https://www.metmuseum.org/art/collection/search/444399'},
    kellis:{title:'Universität Würzburg — Kellis Area A House 3 Archive, KYP A6',url:'https://www.coptic-magic.phil.uni-wuerzburg.de/index.php/archive/kyp-a6/'},
    letter:{title:'4CARE — P.Kellis Copt. II 75, Artefact 287（360–380年頃）',url:'https://4care-skos.mf.no/4care-artefacts/287/'},
    grain:{title:'University of Michigan, Kelsey Museum — Farming at Karanis',url:'https://exhibitions.kelsey.lsa.umich.edu/galleries/Exhibits/Food/text/farm.html'},
    coin:{title:'ISAW, New York University — Drachma of the Sasanian King Shapur I',url:'https://isaw.nyu.edu/exhibitions/edge-of-empires/highlights/drachma'},
    books:{title:'UCL — Groups of books in Hellenistic Greek and Roman Egypt',url:'https://www.ucl.ac.uk/museums-static/digitalegypt/writing/library/greek.html'},
    madi:{title:'University of Pisa — Medinet Madi',url:'https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/'},
    memphis:{title:'UNESCO — Memphis and its Necropolis',url:'https://whc.unesco.org/en/list/86/'},
    pelusium:{title:'4CARE — Tall al-Faramā / Pelousion, Site 46',url:'https://4care-skos.mf.no/4care-sites/46/'},
    pharos:{title:'Centre d’Études Alexandrines — Ancient Sources on the Pharos',url:'https://pharos.cealex.org/documentary-resources/texts/ancient-sources/'},
    luxor:{title:'エジプト観光考古省 — Luxor Temple',url:'https://egymonuments.gov.eg/monuments/luxor-temple'},
    babylon:{title:'ARCE — Old Cairo: Archaeological Monitoring Activity',url:'https://arce.org/project/old-cairo-archaeological-monitoring-activity/'},
    redsea:{title:'Emilia Smagur, Everyday transactions in transit, Journal of Roman Archaeology（2025）',url:'https://www.cambridge.org/core/journals/journal-of-roman-archaeology/article/everyday-transactions-in-transit-contextualizing-coins-in-the-ports-of-berenike-and-myos-hormos/7B2DFED328126B2AB4E97797128A0B37'}
  };
  const topics = {};
  function topic(key,label,reply,sources,period,evidence){
    topics[key]=Object.freeze({id:'culture_'+key,label,reply,trust:0,cultural:true,sources:sources.map(id=>refs[id]),period,evidence});
  }
  topic('ctes','川の両岸に町が続いているね。','ここは王の都であり、商いの集まる所でもある。パルティアの王たちの後、ササン家の王たちもこの土地を都にしたんだ。川の向こうにも、町と人の暮らしが続いているよ。',['ctes'],'パルティア期〜サーサーン朝初期の都市史','都と都市複合体の歴史を参照。後代の大アーチや6世紀の漆喰装飾を3世紀の景観に持ち込まない。'),
  topic('coin','王の銀貨は、どう見分けるの？','今の王シャープールのドラクマ銀貨なら、王の冠と、裏側の火壇、その両脇に立つ従者を見てごらん。文字だけでなく、図柄にも王を見分ける手がかりがあるよ。',['coin'],'シャープール1世治世：240–270／272年','ISAWが解説するシャープール1世のドラクマ銀貨（肖像と、従者に挟まれた火壇）。この地域での固定交換率や、個々の取引を示すものではない。');
  topic('dura','この町は、どんな町なの？','ユーフラテスの崖の上に立つ、ローマの守備隊の町だよ。東のササン朝との境に近いから、城壁の補強も続いている。いろいろな言葉と祈りが、この町には集まっているんだ。',['dura'],'3世紀中葉、256年ごろの陥落以前','発掘資料が示す3世紀の守備隊都市。城壁の内側を土で固めた補強は陥落直前の時期とされる。NPCは創作人物で、陥落の時期や包囲戦の経過を予言するものではない。');
  topic('dura_faiths','この町の人は、同じ祈りをしているの？','いいや。ユダヤの人々が集まる所も、キリスト教徒の集まる家もある。神々を祀る所も一つではない。けれど、隣同士に暮らしているからといって、いつも同じ考えだとは限らないね。',['dura'],'主に3世紀の宗教施設','シナゴーグ、キリスト教建築、ミトラス神域などの併存。個人間の友好関係や対立まで建物だけから断定しない。');
  topic('palmyra','この町の柱は、どこか違うね。','古い建物には、ギリシアやローマを思わせる形も、この土地らしい形もある。東の国々とのつながりも重なっているんだ。一つの国の形だけで、この町を言い表すのは難しいね。',['palmyra'],'主に1–2世紀の美術・建築','UNESCOが解説するギリシア・ローマ、地方伝統、ペルシアの影響。3世紀中葉の全街区の状態を復元した発話ではない。');
  topic('caravans','隊商の町は、いつから栄えていたの？','私たちよりずっと前から、ここは砂漠の道を結ぶオアシスだった。西のローマの領土と、東へ続く交易の道が交わるんだよ。ただ、いつの時代も同じ規模の商いだったわけではない。碑文に残る隊商の記録は、年代ごとに読み分けよう。',['palmyra'],'ローマ期を中心とする隊商都市の歴史','交易の結節点としての位置を参照。1〜2世紀の最盛期の規模が3世紀中葉まで同じであったとはしない。');
  topic('myos','ここも今、大きな貿易港なの？','今は、前の時代ほど船は来ないと聞くよ。かつて海へ開かれていた場所でも、時がたてば船の集まる港は変わる。古い賑わいを、そのまま今の暮らしだと思わないようにね。',['redsea'],'ミュオス・ホルモスのローマ期利用：前1世紀末〜後3世紀','論文の出土貨幣と港の年代整理を参照。3世紀中葉にこの港が繁栄していた、または通常航路が運航していたとはしない。');
  topic('redsea','紅海の向こうには何があるの？','南のベレニケは、アラビアやインド、アフリカの沿岸を結ぶ海の道の一つだよ。港の賑わいはずっと同じではなく、時代によって大きく変わってきたんだ。',['redsea'],'ベレニケ：初期帝政期の繁栄／4世紀中頃からの再活発化は物語より後','港湾研究による時期区分。初期帝政期の取引資料を全て3世紀中葉に直結させず、NPCの旅程や乗船経験も史実とはしない。');
  topic('elephantine','どうして、この島が大切なの？','南から川を下ってくる人にとって、この島はエジプトへ入る道の要所なんだ。クヌムやサテトには、川の増水と結びついた古い信仰がある。水の高さを確かめる施設にも目を向けてみて。',['elephantine'],'古代の島・神域と水位観測施設','交易上の位置と神々・増水の関係を参照。3世紀中葉の個別の祭礼や全施設の運用を確定しない。');
  topic('cloth','衣は、どんな糸で織るの？','衣の材料は一つではないんだ。エジプトには、麻と羊毛を取り合わせたチュニックもあるよ。布を見る時は、形だけでなく糸にも目を向けてごらん。',['cloth'],'エジプト帰属のチュニック：4世紀（物語より後の比較資料）','収蔵品90.5.932の素材は麻・羊毛。出土都市は確定せず、全住民が同じ衣を着たという根拠にはしない。');
  topic('coptic','ギリシア文字に、見慣れない字があるね。','エジプトの言葉を書くために、ギリシア文字だけでは表しにくい音の字を足しているんだ。だから字が似ていても、ギリシア語の文とは限らない。声に出して確かめると、その違いが分かるよ。',['coptic'],'後期古代のコプト文字・コプト語','コプト語はエジプト語の一段階。ギリシア文字とデモティック由来の補助文字を用いる。街ごとの識字率や個人の使用言語は創作で補わない。');
  topic('kellis','ここの人たちは、どう暮らしているの？','布を織る家もあれば、果樹の実を売る家もある。頼まれて書き物をする人もいるよ。祈りの言葉だけでは、人の一日は分からないものだね。',['kellis'],'比較資料：ケリス第3号家屋の文書群（主に4世紀）','マニ教徒とみられる家族の織物・果樹・商取引・写本活動は4世紀の文書に属する。3世紀中葉の会話の背景として生業の型だけを借りており、その家族や信徒の共同体がすでにあったとはしない。');
  topic('languages','手紙は、どの言葉で書くの？','ここで交わす手紙は、たいていギリシア語だね。でも、エジプトの言葉をギリシア文字で書き表す工夫も、写本を作る人たちの間で使われているよ。相手や用事で言葉を選ぶのは、どこでも同じだね。',['kellis'],'3世紀のギリシア語文書とコプト文字の形成期／ケリス文書群（4世紀）は比較資料','コプト語の私信が多く残るのは4世紀以降で、ケリス第3号家屋の文書群もその時代に属する。3世紀中葉の個人書簡に同じ言語の使い分けがあったとは断定しない。');
  topic('letter','一通の手紙に、用事と気持ちを一緒に書くの？','そうだよ。羊毛を送ってほしい、運賃はもう払った、そんな頼みごとの横に、家族を気づかう言葉も書く。荷物の用事と気持ちが、一通の中でつながっているんだ。',['letter'],'比較資料：P.Kellis Copt. II 75（360–380年頃）','ペゴシュ／ペキュシスから姉妹パルテネーへの4世紀後半の手紙の構成を、会話の背景として参照。3世紀中葉の特定の手紙や差出人を再現するものではなく、会話相手は創作人物。');
  topic('wooltrade','糸や布は、遠くにも送るの？','送るよ。羊毛を頼まれれば荷にまとめて、運賃を先に払っておくこともある。織る仕事は、荷を運ぶ人の仕事ともつながっているんだ。',['letter'],'比較資料：ケリスの手紙（360–380年頃）','4世紀後半の手紙に記された羊毛の発送と運賃を参照。3世紀中葉の価格や、ゲームの街人個人の商取引を復元するものではない。');
  topic('madi','この土地の名には、意味があるの？','ナルムティスの名は、レネヌテトという女神につながっている。古い神殿では、作物や穀倉を守るその女神と、ワニの姿のソベクが祀られてきたんだ。建物には、私たちよりはるかに前の時代が重なっているよ。',['madi'],'中王国の神殿中核／プトレマイオス・ローマ期の増築','ピサ大学の調査解説による地名、祭神、建築段階。3世紀中葉の祭祀や神職配置は確定しない。');
  topic('memphis','この町では、何の神が大切にされてきた？','メンフィスでは、プタハが古くから大切にされてきた。ものを造る技と結びつけられた神だから、職人の仕事を考えながら古い神域を見るのもいい。町の歴史は、王の名だけではないからね。',['memphis'],'古代メンフィスのプタハ信仰・職人活動','プタハの創造神・職人の守護神としての性格と工房の存在。3世紀中葉の個人の信仰や工房配置は創作。');
  topic('pelusium','ここには、どうして人や荷が集まるの？','ここはナイルの支流が海へ出る所にある港だ。エジプトへ入る人にも、東へ向かう人にも、通り道になってきた。広場だけでなく、港へつながる道にも目を向けてごらん。',['pelusium'],'グレコ・ローマ期の河口港','ペルシオン支流の河口という立地。現在の海岸線を古代に重ねず、6世紀の城塞を3世紀の景観に持ち込まない。');
  topic('pharos','海から来た人は、何を目印にするの？','ファロスの大灯台だよ。海の岩場や港の狭い入口を通る船には、進む方向を知らせる目印が要る。あの灯台は、ずっと昔のプトレマイオスの王たちの時代から語られているんだ。',['pharos'],'前3世紀の建設／古典期〜ローマ期の記述','ポセイディッポス、ストラボン、プリニウスらの証言を研究機関が整理。上部構造の細部や3世紀の毎日の点灯体制は推定しない。');
  topic('serapeum','セラペイオンは、どんな所？','丘の上に立つ、セラピスの大きな神殿だよ。柱廊に囲まれた中庭のそばには、書物を収めた部屋もあると聞く。もっとも、昔の王たちの大図書館が、そっくりそのまま残っているわけではないんだ。',['books'],'3世紀のセラペイオン（391年の破壊は物語より後）','UCLの年代整理。セラペイオンに関わる蔵書と王宮地区の図書館を区別する。蔵書の規模を推定せず、ゲームの読書施設を王立図書館の復元ともしない。');
  topic('books','書物も、船で運ぶの？','ずっと前の手紙には、アレクサンドリアから書物の箱を船長に託した話がある。読みたい本を、書き写して送ってもらうこともあったんだ。人の手と船の旅が、読む人を結んでいたんだね。',['books'],'P.Oxy. VIII 1153：2世紀／P.Oxy. XVIII 2192：約170年','書物の輸送と写本依頼を記す手紙。3世紀中葉の図書館の蔵書や運営規模の証拠にはしない。');
  topic('thebes','大きな神殿は、今も使われているの？','ルクソールの神殿には、今も人が行き来しているよ。昔の王たちが建てた壁や柱に、後の王たちが手を加えてきたんだ。古い祈りと今の暮らしが、同じ場所に重なっている。',['luxor'],'ルクソール神殿：新王国以来の建築とローマ期の利用／軍営化は3世紀末以後','神殿周囲の軍営とディオクレティアヌスら四帝の壁画は、物語より後の3世紀末〜4世紀初頭に属する。この会話では後の変化を語らせていない。');
  topic('babylon','この河港は、いつからあるの？','川辺には、ずっと前から港の施設がある。トラヤヌス帝の頃に運河の入口も整えられたと聞くよ。港と運河と町を、全部同じ年の仕事だと思わない方がいいね。',['babylon'],'初期ローマ期の河港・運河入口／大城塞は302年頃で物語より後','ARCE調査解説の年代。現存の大城塞はディオクレティアヌス期の建設で、3世紀中葉にはまだ存在しない。資料冒頭のディオドロスの年代表記には問題があるため、その建国伝承と年は会話に採用しない。');
  topic('grain','麦は、刈ったらすぐ粉にできる？','まだ手がかかるよ。脱穀した麦を空中に投げて殻を分け、粉にする前にはふるいにもかけるんだ。ファイユームの農村では、そうした道具が日々の食事を支えてきた。',['grain'],'カラニスの農具：前1世紀〜後4世紀、ローマ期','風選用フォーク、穀物用匙、ふるいの物証。併載された1920年代の写真を古代の写真として扱わない。');
  topic('flour','粉を挽く道具を教えて。','臼と杵で砕く方法もあれば、手で動かす挽き臼もある。ファイユームの村々では、そうした道具が使われてきた。小さくて持ち運べる臼にも、使い道があるんだよ。',['grain'],'ローマ期カラニスの臼・杵・挽き臼','収蔵品と発掘記録による比較例。このNPCの窯の形式やパンの模様まで確定するものではない。');
  topic('food','ふだんの食事は、どんなもの？','ファイユームの農村では、穀物やレンズ豆が食事を支えてきた。木の実や果物、香辛料があれば、食卓に変化もつくね。旅先の豪華な食事だけで、その土地の毎日を決めないでおこう。',['grain'],'ローマ期カラニスの植物遺存体','穀物、豆、木の実などの物証。地域を限定した比較であり、帝国全域の献立や全住民の消費量の復元ではない。');

  const cityTopics={ctesiphon:'ctes',kirkuk:'coin',dura:'dura',palmyra:'palmyra',myoshormos:'myos',elephantine:'elephantine',panopolis:'cloth',lycopolis:'coptic',kellis:'kellis',narmouthis:'madi',memphis:'memphis',pelusium:'pelusium',alexandria:'pharos',thebes:'thebes',babylon:'babylon',fayum:'grain',redsea_ship:'redsea',aila:'redsea'};
  function cityFor(descriptor){
    let zone=descriptor?.zone,depth=0;
    while(zone&&depth++<12){
      if(cityTopics[zone.id])return zone.id;
      if(cityTopics[zone.cityNodeId])return zone.cityNodeId;
      const parent=zone.parentCity||zone.parentId;
      if(cityTopics[parent])return parent;
      zone=typeof resolveGameZone==='function'?resolveGameZone(parent):null;
    }
    return null;
  }
  function learningTopics(descriptor){
    const npc=descriptor?.npc;
    if(!npc||npc.historicalBoss||!['talk','househost','innkeeper','healer'].includes(npc.role)||descriptor.recollection||descriptor.reflection)return [];
    if(['npc_mani','npc_pattig'].includes(npc.id)||/^npc_boss_|^temple_.*_person_|^v15_/.test(npc.id||''))return [];
    const city=cityFor(descriptor);if(!city)return [];
    let work='languages';
    const label=(npc.id||'')+' '+(npc.name||'');
    if(['ctesiphon','kirkuk'].includes(city))work=city==='ctesiphon'?'coin':'ctes';
    else if(city==='dura')work='dura_faiths';
    else if(city==='palmyra')work='caravans';
    else if(city==='myoshormos')work='redsea';
    else if(descriptor.zone?.libraryWing)work=/译|訳|translation/.test(label)?'coptic':'books';
    else if(/baker|bread|パン/.test(label))work='flour';
    else if(/weav|糸|織|繊維/.test(label))work='wooltrade';
    else if(/garden|farmer|果樹|庭|畑/.test(label))work='grain';
    else if(/sail|ferry|fisher|dock|boat|船|水夫|漁|渡し|波止場/.test(label))work=city==='redsea_ship'||city==='aila'?'books':'letter';
    else if(/bookseller|書物|写字|読者|棚係|保管係/.test(label))work='books';
    else if(/scribe|clerk|letter|書記|手紙|書簡|荷札/.test(label))work='letter';
    else if(/seller|market|商|市/.test(label))work='wooltrade';
    else if(['innkeeper','healer'].includes(npc.role))work='food';
    else if(/student|school|学ぶ|練習|見習/.test(label))work='coptic';
    const keys=[cityTopics[city],work];
    if(keys[0]===keys[1])keys[1]=keys[0]==='coptic'?'languages':'food';
    if(city==='alexandria'&&descriptor.zone?.libraryWing)keys[0]='serapeum';
    return keys.map(key=>topics[key]);
  }
  const originalScene=window.conversationScene;
  window.conversationScene=function(descriptor){
    const scene=originalScene.apply(this,arguments),extra=learningTopics(descriptor);
    if(!extra.length)return scene;
    return {...scene,choices:[...scene.choices,...extra],culturalTopics:extra};
  };
  const originalRender=window.conversationRenderChoices;
  window.conversationRenderChoices=function(){
    originalRender.apply(this,arguments);
    const a=activeConversation;if(!a?.scene.culturalTopics?.length)return;
    const source=conversationElement('conversationSource');
    source.textContent=a.culturePage?'この話の史料を読む':a.descriptor.profile?'相手の立場を読む':'背景の史料を読む';
    if(a.typing||a.phase!=='choices')return;
    const box=conversationElement('conversationChoices');
    if(a.culturePage){
      const seen=new Set((state.dialogueChoices||[]).filter(row=>row.person===a.descriptor.person).map(row=>row.choice));
      box.innerHTML=a.scene.culturalTopics.map((c,i)=>`<button type="button" class="conversationChoice" data-action="conversation-choice" data-choice="${escapeHTML(c.id)}"><span class="conversationChoiceNumber" aria-hidden="true">${i+1}</span><span>${escapeHTML(c.label)}</span>${seen.has(c.id)?'<small>会話済み</small>':''}</button>`).join('');
    }
    box.innerHTML+=`<button type="button" class="conversationChoice" data-culture-page="${a.culturePage?'original':'culture'}" aria-label="${a.culturePage?'元の会話の選択肢に戻る':'暮らしと歴史についての質問を開く'}"><span class="conversationChoiceNumber" aria-hidden="true">${a.culturePage?'←':'→'}</span><span>${a.culturePage?'もとの話に戻る':'暮らし・歴史を聞く'}</span></button>`;
  };
  function setPage(cultural){
    const a=activeConversation;if(!a?.scene.culturalTopics?.length||a.typing||a.history||a.phase!=='choices')return false;
    a.culturePage=!!cultural;a.culturalTopic=null;
    conversationElement('conversationChange').textContent=cultural?'土地と仕事の話 · 史料も読めます':'';
    conversationRenderChoices();conversationElement('conversationChoices').querySelector('button')?.focus({preventScroll:true});
    return true;
  }
  document.addEventListener('click',event=>{
    const button=event.target?.closest?.('[data-culture-page]');
    if(button&&conversationIsOpen()){event.preventDefault();setPage(button.dataset.culturePage==='culture');}
  });
  const originalChoose=window.conversationChoose;
  window.conversationChoose=function(id){
    const a=activeConversation,result=originalChoose.apply(this,arguments);
    if(result&&a===activeConversation)a.culturalTopic=a.scene.culturalTopics?.find(c=>c.id===id)||null;
    return result;
  };
  const originalSource=window.conversationReadSource;
  window.conversationReadSource=function(){
    const a=activeConversation;
    if(!a?.culturePage||!a.scene.culturalTopics?.length)return originalSource.apply(this,arguments);
    conversationFinishTyping();
    const chosen=a.culturalTopic?[a.culturalTopic]:a.scene.culturalTopics;
    const sources=[...new Map(chosen.flatMap(t=>t.sources).map(ref=>[ref.url,ref])).values()];
    const readingId=a.culturalTopic?.id||'culture-list:'+chosen.map(t=>t.id).sort().join('+');
    openDiscoveryCard({id:'culture-'+a.descriptor.person,readingId,studyId:a.culturalTopic?.id,studyIds:chosen.length>1?chosen.map(t=>t.id):null,title:a.culturalTopic?a.culturalTopic.label:'暮らしと歴史 — 会話の史料',
      description:chosen.map(t=>t.label+'\n'+t.reply).join('\n\n'),
      period:chosen.map(t=>t.period).join('／'),
      evidence:'人物と台詞は3世紀中葉を舞台にした創作です。史料の人物本人の発言や、現在の発掘知識を持つ当時人の証言ではありません。\n\n'+chosen.map(t=>t.evidence).join('\n\n'),
      sourceUrl:sources[0]?.url,sourceTitle:sources[0]?.title,sources,kind:'会話から学ぶ文化と出来事',recorded:false,place:a.descriptor.place,nextStep:'閉じると、同じ会話に戻ります。'});
    conversationElement('discoveryContinueBtn').textContent='会話に戻る';
  };
  window.CULTURAL_CONVERSATIONS=Object.freeze({refs,topics,cityTopics,cityFor,learningTopics,setPage});
})();

