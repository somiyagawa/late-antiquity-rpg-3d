
/* A reversible comparison voyage; neither a documented mission nor a scheduled ancient service. */
const SEA_VOYAGE = {
  ship: 'redsea_ship', port: 'aila', origin: 'myoshormos', ready: false,
  rigging: {label:'Julian Whitewright, Roman Rigging Material from the Red Sea Port of Myos Hormos, IJNA 36/2 (2007), 282–292',url:'https://doi.org/10.1111/j.1095-9270.2007.00150.x',kind:'発掘資料の研究'},
  housing: {label:'Alexandra Retzleff, A Nabataean and Roman Domestic Area at the Red Sea Port of Aila, BASOR 331 (2003), 45–65',url:'https://doi.org/10.2307/1357759',kind:'発掘報告'},
  pottery: {label:'S. Thomas Parker, Nabataean and Roman coarse ware cooking pottery from Aila, PAM 30/2 (2021), 655–680',url:'https://doi.org/10.31338/uw.2083-537X.pam30.2.02',kind:'出土陶器の研究'}
};

function seaVoyageRecord(id,x,y,label,desc,sourceKey,period,propKind,evidenceText) {
  return {id,x,y,label,desc,sourceKey,period,model:'detail',propKind,detailScale:.85,seaVoyageRecord:true,evidenceText};
}

function seaVoyageScene(id,opening,choices,closing) {
  DIALOGUE_SCENES[id]={opening,closing,choices:choices.map(([label,reply],i)=>({id:'topic_'+(i+1),label,reply,trust:1}))};
}

function seaVoyageBoard() {
  const zone=getCurrentZone();
  if(![SEA_VOYAGE.origin,SEA_VOYAGE.port].includes(zone.id))return false;
  haltNavigation();
  document.getElementById('campMenuModal').classList.add('hidden');
  if(typeof closeConversation==='function'&&conversationIsOpen())closeConversation(false);
  enterZone(SEA_VOYAGE.ship,zone.id===SEA_VOYAGE.port?10:6,6,true);
  switchTab('field');
  document.getElementById('fieldInvestigateBtn')?.focus({preventScroll:true});
  return true;
}

function seaVoyageFindBoardingPoint(zone) {
  const occupied=[...(zone.landmarks||[]),...(zone.npcs||[]),...(zone.specialDoors||[]),...(zone.districtDoors||[]),zone.houseDoor,zone.innDoor].filter(Boolean);
  const start=findSafeZoneSpawn(zone),anchor=zone.landmarks.find(l=>l.id==='lm_myos_pier')||start;
  const floor=[];
  for(let y=1;y<10;y++)for(let x=1;x<15;x++)if(!isBlockedTile(zone,x,y)&&!gateDestination(zone,x,y)&&!occupied.some(o=>o.x===x&&o.y===y))floor.push({x,y});
  floor.sort((a,b)=>Math.abs(a.x-anchor.x)+Math.abs(a.y-anchor.y)-Math.abs(b.x-anchor.x)-Math.abs(b.y-anchor.y));
  // A boarding NPC must not turn a narrow route into a dead end.
  const reachable=(blocked)=>{
    const queue=[start],seen=new Set([start.x+','+start.y]);
    for(let i=0;i<queue.length;i++)for(const [dx,dy]of [[0,1],[0,-1],[1,0],[-1,0]]){
      const x=queue[i].x+dx,y=queue[i].y+dy,k=x+','+y;
      if(seen.has(k)||isBlockedTile(zone,x,y)||blocked&&blocked.x===x&&blocked.y===y)continue;
      seen.add(k);queue.push({x,y});
    }
    return seen;
  };
  const all=reachable();
  for(const p of floor){
    if(p.x===start.x&&p.y===start.y||!all.has(p.x+','+p.y))continue;
    const rest=reachable(p);
    if(rest.size===all.size-1){
      const approach=[[0,1],[0,-1],[-1,0],[1,0]].map(([dx,dy])=>({x:p.x+dx,y:p.y+dy})).find(pt=>rest.has(pt.x+','+pt.y)&&!gateDestination(zone,pt.x,pt.y));
      if(approach)return {npc:p,arrival:approach};
    }
  }
  throw new Error('A safe boarding point could not be placed.');
}

function initSeaVoyageWorld() {
  if(SEA_VOYAGE.ready)return;
  const origin=OVERWORLD_ZONES[SEA_VOYAGE.origin];
  if(!origin||typeof registerExplorationSite!=='function')throw new Error('Sea voyage requires the exploration regions.');
  SOURCES.sea_rigging=SEA_VOYAGE.rigging;SOURCES.aila_houses=SEA_VOYAGE.housing;SOURCES.aila_pottery=SEA_VOYAGE.pottery;
  const interpretation='船体・甲板の寸法と配置、人物と乗船場面は創作です。アッダーの実証された航路や、3世紀半ばの定期便を示しません。';
  const harbourInterpretation='2〜3世紀の住宅・陶器資料に基づく解説。海岸線・船着場・住宅と道具の配置は探索用の想像で、3世紀の港全体の測量復元ではありません。';
  const boarding=seaVoyageFindBoardingPoint(origin);
  SEA_VOYAGE.arrival=boarding.arrival;
  const deck={id:'redsea_ship',mapKey:'redsea_ship',parentCity:'myoshormos',cityNodeId:'myoshormos',isSeaVoyage:true,isDistrict:true,theme:'redsea',battleBg:'egypt',title:'紅海を渡る船の甲板',shortTitle:'船の甲板',sub:'横帆の下を歩く、史料をたどる比較航海',badgeType:'寄り道・紅海航海',archaeologyRevision:4,archaeologyCaption:'出土した帆装部材を参照した想像の船',
    hint:'船員と話し、帆や積荷を調べられます。船長またはメニューから、アエラへ進むかミュオス・ホルモスへ帰港できます。往復無料はゲーム内の旅費制度です。',
    grid:['~~~~~~~~~~~~~~~~','~~~~~~~~~~~~~~~~','~~~~~~~~~~~~~~~~','~~~~========~~~~','~~~==========~~~','~~<=====F====>~~','~~~==========~~~','~~~~========~~~~','~~~~~~~~~~~~~~~~','~~~~~~~~~~~~~~~~','~~~~~~~~~~~~~~~~'],
    landmarks:[
      seaVoyageRecord('lm_redsea_rigging',8,3,'主檣と横帆','ミュオス・ホルモスでは帆布、絞帆環、滑車部材やデッドアイが出土しています。これらは帆を絞り上げる地中海式の横帆を考える手がかりです。出土部材だけで一隻の船全体の形が確定するわけではありません。','sea_rigging','前1世紀末〜後3世紀中葉の港湾出土資料を参照','rope',interpretation),
      seaVoyageRecord('lm_redsea_water',4,7,'水甕と航海の支度','積荷のそばに水甕と巻いた縄を置き、船上での暮らしを想像する場所です。この甲板の水甕の数や備蓄量は、出土船の記録を再現したものではありません。船員の働く位置も探索用に構成しています。','sea_rigging','ローマ期の船具を参照／積荷の配置は創作','amphora',interpretation),
      seaVoyageRecord('lm_redsea_route',11,7,'紅海北東部への比較航海','行き先のアエラはアカバ湾の湾奥、紅海の北東部にあります。ミュオス・ホルモスの真東の対岸ではありません。沿岸の眺めや風待ちを想像しながら、離れた土地の資料を読み比べる旅です。特定の寄港地や日数、アッダーの乗船は史実として確認されていません。','aila_houses','2〜3世紀の港町資料／航路と旅費制度は創作','reedmat',interpretation)
    ],
    npcs:[
      {id:'npc_redsea_captain',x:11,y:5,role:'voyageCaptain',name:'船長',sprite:'palmyra_noble',voice:'Orus',sourceKey:'sea_rigging',dialogueSceneId:'sea_captain',line:'帆の下では頭に気をつけて。行き先を決めたら、私に声をかけてくれ。'},
      {id:'npc_redsea_sailmaker',x:5,y:4,role:'talk',name:'帆を繕う船員',sprite:'pattig',voice:'Orus',sourceKey:'sea_rigging',dialogueSceneId:'sea_sailmaker',line:'この継ぎ目を直したら、少し休もう。海の上では、小さな裂け目も放っておけない。'}
    ],
    exits:{left:{target:'myoshormos',x:boarding.arrival.x,y:boarding.arrival.y},right:{target:'aila',x:8,y:6}},wildPool:[],lights:[],detailProps:[{id:'ship_coil',kind:'rope',x:9.6,y:6.7,scale:.8},{id:'ship_basket',kind:'basket',x:4.2,y:4.4,scale:.8},{id:'ship_cargo',kind:'crate',x:6.2,y:3.4,scale:.8}],
    localMap:{revision:4,northUp:false,note:'船の甲板を探索するための模式図。左右の移動口は寄港先を選ぶ操作です。',limit:interpretation,features:['主檣と横帆','水甕と索具','船長と船員']}}
  for(const lm of deck.landmarks){const row=deck.grid[lm.y].split('');row[lm.x]='L';deck.grid[lm.y]=row.join('');}
  OVERWORLD_ZONES.redsea_ship=deck;
  const port={id:'aila',mapKey:'aila',cityNodeId:'aila',theme:'redsea',battleBg:'egypt',isExplorationRegion:true,title:'アエラ（現アカバ）',shortTitle:'アエラ',sub:'アカバ湾奥の港町と住居',badgeType:'寄り道・2〜3世紀の資料',archaeologyRevision:4,archaeologyCaption:'住宅・交易資料を参照した港町の略図',
    hint:'石と日乾煉瓦の住宅、陶器づくり、輸入品を調べられます。海岸の船員に話しかけるか、南の船着場から甲板へ戻れます。',
    grid:['RRRRRRRRRRRRRRRR','R.###....###...R','R.###....###...R','R..............R','R::::::::::::::R','R.###..:..###..R','R......:.......R','R......====....R','~~~~~~~~v~~~~~~~','~~~~~~~~~~~~~~~~','~~~~~~~~~~~~~~~~'],
    landmarks:[
      seaVoyageRecord('lm_aila_houses',4,2,'3世紀までの住まい','アエラの住宅地区では石と日乾煉瓦を使った建物が調査され、3世紀末までの利用が確認されています。港の働きだけでなく、そこで暮らす人々の生活も考えることができます。画面の住宅の間取りや並び方は、発掘平面の複製ではありません。','aila_houses','紀元後2〜3世紀の住宅層','threshold',harbourInterpretation),
      seaVoyageRecord('lm_aila_pottery',11,2,'陶器を焼く町','発掘された窯滓や焼き損じの陶器は、アエラで陶器を作っていたことを示します。煮炊きの器の層位研究では、3世紀半ばの器形の変化も論じられています。ここに置く道具と器は、研究内容を読むための模型です。','aila_pottery','1〜5世紀初頭の比較資料／3世紀の変化に注目','pottery',harbourInterpretation),
      seaVoyageRecord('lm_aila_imports',3,6,'海を越えて届いた品','アエラの住宅地区では、エジプトなどから運ばれた陶器やガラスが見つかっています。品物の出土地と製作地を調べると、港町を結ぶ往来が見えてきます。ただし、それだけでアッダーの訪問や一つの定期航路が証明されるわけではありません。','aila_houses','紀元後2〜3世紀を中心とする住宅出土資料','amphora',harbourInterpretation)
    ],
    npcs:[{id:'npc_aila_potter',x:6,y:3,role:'talk',name:'器を運ぶ職人',sprite:'oasis_healer',voice:'Orus',sourceKey:'aila_pottery',dialogueSceneId:'sea_aila_potter',line:'口縁に触れるなら、そっと頼むよ。焼き上がった器を並べているところなんだ。'},
      {id:'npc_aila_boarding',x:10,y:7,role:'voyageBoarder',name:'帰りの船を待つ船員',sprite:'pattig',voice:'Orus',sourceKey:'aila_houses',dialogueSceneId:'sea_boarding',line:'船に戻るなら、こちらだ。甲板で行き先を選べば、エジプト側の港へ帰れるよ。'}],
    exits:{down:{target:'redsea_ship',x:10,y:6}},wildPool:[],lights:[],detailProps:[{id:'aila_oven',kind:'oven',x:12.2,y:3.1,scale:.7},{id:'aila_baskets',kind:'basket',x:12.8,y:6.4,scale:.7},{id:'aila_water',kind:'pottery',x:5.1,y:6.2,scale:.8},{id:'aila_rope',kind:'rope',x:9.4,y:7.1,scale:.8}],
    localMap:{revision:4,northUp:true,note:'アカバ湾奥の古代港町を参照した探索用略図。イスラーム期アイラの方形城壁は再現していません。',limit:harbourInterpretation,features:['石と日乾煉瓦の住宅','陶器づくり','湾奥の船着場']}}
  for(const lm of port.landmarks){const row=port.grid[lm.y].split('');row[lm.x]='L';port.grid[lm.y]=row.join('');}
  registerExplorationSite({id:'aila',name:'アエラ（現アカバ）',ancientName:'Aila / Aelana',lat:29.526,lng:35.006,region:'紅海北東部',historyDesc:'アカバ湾奥の港町。2〜3世紀の住宅と交易資料を参照。港湾の配置とアッダーの訪問・航路は創作です。',sourceTitle:SEA_VOYAGE.housing.label,sourceUrl:SEA_VOYAGE.housing.url,hasInteriors:false,mapLabel:'アエラ',mapDx:11,mapDy:0},port,{mode:'port',wall:'#b69a76',roof:'#ceb78c',earth:'#c4ab80',stone:'#bca98a',accent:'#718984',material:3,terrain:'redsea'});
  origin.npcs.push({id:'npc_myos_boarding',x:boarding.npc.x,y:boarding.npc.y,role:'voyageBoarder',name:'船旅の案内人',sprite:'pattig',voice:'Orus',sourceKey:'sea_rigging',dialogueSceneId:'sea_myos_boarding',line:'小さな船が一隻、出航の支度をしている。甲板に上がり、紅海の別の土地の資料も読んでみよう。'});
  seaVoyageScene('sea_myos_boarding','荷物は軽いかい。横帆の船に乗るなら、足元に気をつけて。甲板からエジプト側へ戻ることもできる。',[
    ['どこへ行けるの？','アカバ湾の奥にあるアエラへ。真東の対岸へ一直線に渡る旅ではなく、紅海北東部の資料を読み比べるための航海だよ。'],
    ['この港からの航海は史実？','この港は2世紀後半から3世紀にかけて縮小した。今回の出航と人物の乗船は物語上の設定で、アッダーがこの航路を使ったと示す史料は確認されていない。'],
    ['船賃について聞く','ゲーム内の旅費制度で、往復とも無料だ。古代に無料の定期便があったという説明ではないよ。気軽に見て、元の港へ戻っておいで。']
  ],'甲板では船長が待っている。帆の下を通るときは、縄を踏まないようにね。');
  seaVoyageScene('sea_boarding','岸の用事は済んだかい。帰る前に甲板で一息ついていくといい。',[
    ['エジプト側へ戻りたい','まず船へ乗ろう。甲板のメニューでミュオス・ホルモスへの帰港を選べば、元の船着場に戻れる。'],
    ['この町をもう少し歩きたい','器を運ぶ職人の話を聞いたかい。道の向こうの住宅と、海を越えた品の記録も見ておくといい。'],
    ['この船旅の位置づけを確かめる','離れた港の資料を比較するための物語だよ。船の形も、残された帆装部材を手がかりに想像している。']
  ],'荷物を置き忘れないように。甲板まではすぐだ。');
  seaVoyageScene('sea_captain','潮の音が聞こえるだろう。ここでは少し歩き、帆や水甕を見ていくといい。寄港先を決めたら、声をかけてくれ。',[
    ['航海の進め方を聞く','風を待つ時間も、岸で支度を整える時間もある。ゲームではその日数を縮め、行き先を選んで港の資料へ進めるようにしている。'],
    ['横帆について聞く','帆布を持ち上げる縄や環が仕事をする。ミュオス・ホルモスの出土部材には、その仕組みを考える手がかりが残っている。'],
    ['元の港へ帰れる？','いつでも戻れる。行き先の欄でミュオス・ホルモスを選んでくれ。もう一方はアカバ湾奥のアエラだ。']
  ],'行き先が決まったら、寄港先を選ぼう。');
  seaVoyageScene('sea_sailmaker','この継ぎ目を直したら、少し休もう。海の上では、小さな裂け目も放っておけない。',[
    ['修繕の様子を見る','布を重ね、縫い目を確かめる。こうした手仕事の場面は想像だけれど、港から見つかる帆布や縄は、船に人の手が必要だったことを伝えてくれる。'],
    ['縄の役目を聞く','帆の向きや広がりを変えるための縄だ。部材の形は研究の手がかりになるが、すべての縄の通し方が一隻分そろって残るわけではない。'],
    ['少し離れて海を見る','ああ、仕事の邪魔にならない場所ならどうぞ。水甕を蹴らないように、ゆっくり歩いておくれ。']
  ],'もうひと針で終わる。話し相手になってくれてありがとう。');
  seaVoyageScene('sea_aila_potter','口縁に触れるなら、そっと頼むよ。焼き上がった器を並べているところなんだ。',[
    ['どんな器を作るの？','煮炊きに使うものも、物を入れるものもある。出土した器の形を比べると、時代ごとの変化を考えられるんだ。'],
    ['海の向こうの品について聞く','この町の発掘では、エジプトなどから届いた陶器やガラスが見つかっている。町の人が手にした品から、遠くとのつながりを考えてみよう。'],
    ['家のつくりを見る','石と日乾煉瓦を組み合わせた住宅が、この土地では調べられている。ただし、目の前の町並みは発掘平面をそのまま移したものではないよ。']
  ],'さて、残りを運ばなくては。帰りの船は海岸のほうだ。');

  const originalService=conversationServiceFor;
  conversationServiceFor=function(descriptor){
    if(descriptor.npc?.role==='voyageBoarder')return {label:'乗船して甲板へ（往復無料）',run:seaVoyageBoard};
    if(descriptor.npc?.role==='voyageCaptain')return {label:'寄港先を選ぶ',run:openTravelMenu};
    return originalService(descriptor);
  };
  const originalDiscovery=discoveryLandmarkData;
  discoveryLandmarkData=function(lm,zone){
    const data=originalDiscovery(lm,zone);
    if(lm.seaVoyageRecord){data.evidence=lm.evidenceText;data.kind='海の旅と港の史料';data.nextStep=zone.id==='redsea_ship'?'船員と話すか、船長・メニューから寄港先を選べます。':'ほかの資料も調べられます。南の船着場から甲板へ戻れます。';}
    return data;
  };
  const originalTravel=renderTravelExits;
  renderTravelExits=function(zone){
    originalTravel(zone);
    const wrap=document.getElementById('travelExitChoices');if(!wrap)return;
    if(zone.id==='redsea_ship'){
      document.getElementById('travelOrigin').textContent='甲板から寄港先を選ぶ · 往復無料';
      for(const button of wrap.querySelectorAll('[data-exit-direction]')){
        const target=zone.exits[button.dataset.exitDirection]?.target;
        const label=button.querySelector('span');if(label)label.textContent=target==='aila'?'アカバ湾奥へ進む':'エジプト側へ帰港';
      }
    }else if([SEA_VOYAGE.origin,SEA_VOYAGE.port].includes(zone.id)){
      // Aila's one existing exit already leads to the deck. Re-label it instead of duplicating it.
      if(zone.id==='aila'){
        const button=wrap.querySelector('[data-exit-direction="down"]');if(button){button.querySelector('span').textContent='船着場から乗船 · 無料';button.querySelector('strong').textContent='紅海を渡る船の甲板';}
      }else{
        const button=document.createElement('button');button.type='button';button.className='travelExitChoice seaVoyageChoice';button.dataset.seaVoyage='board';
        const label=document.createElement('span');label.textContent='紅海北東部への比較航海 · 往復無料';
        const title=document.createElement('strong');title.textContent='船の甲板へ乗船';button.append(label,title);wrap.append(button);
      }
    }
  };
  const originalPoints=fieldGuidePoints;
  fieldGuidePoints=function(zone=getCurrentZone()){
    const points=originalPoints(zone);
    for(const p of points){
      if(zone.id==='redsea_ship'&&p.kind==='exit'){const east=p.id==='exit:right';p.title=east?'アエラの港で下船':'ミュオス・ホルモスへ帰港';p.detail=east?'紅海北東部の港町へ進む':'元のエジプト側の港へ戻る';}
      if(zone.id==='aila'&&p.kind==='exit'){p.title='船の甲板へ乗船';p.detail='甲板からエジプト側への帰港を選べます';}
      if(p.id==='person:npc_myos_boarding'||p.id==='person:npc_aila_boarding')p.detail='話を聞いて甲板へ乗る · 往復無料';
      if(p.id==='person:npc_redsea_captain')p.detail='アエラへ進む・元の港へ帰る';
    }
    return points;
  };
  const originalPlan=drawFieldPlanScenery;
  drawFieldPlanScenery=function(ctx,zone){if(zone.isSeaVoyage)drawSeaVoyagePlan(ctx,zone);else originalPlan(ctx,zone);};
  document.addEventListener('click',event=>{const button=event.target.closest('[data-sea-voyage="board"]');if(button&&!button.disabled)seaVoyageBoard();});
  SEA_VOYAGE.ready=true;
}

function buildSeaVoyageScene(api,zone) {
  const {box,quad,cone,withMaterial}=api;
  // Water and a low wooden hull replace the ordinary city terrain for this map.
  withMaterial(1,()=>box(7.5,-.40,5,70,.10,60,'#356d78'));
  const outline=[[1.55,5],[3.35,2.52],[11.7,2.52],[14.45,5],[11.7,7.48],[3.35,7.48]];
  withMaterial(5,()=>{
    for(let i=0;i<outline.length;i++){
      const a=outline[i],b=outline[(i+1)%outline.length];
      quad([a[0],-.35,a[1]],[b[0],-.35,b[1]],[b[0],.04,b[1]],[a[0],.04,a[1]],i%2?'#705139':'#866245');
      quad([7.7,.035,5],[b[0],.035,b[1]],[a[0],.035,a[1]],[7.7,.035,5],'#a28158');
    }
    for(let y=3;y<=7;y++)for(let x=2;x<=13;x++)if(zone.grid[y][x]!=='~'){
      for(let n=0;n<5;n++)box(x-.4+n*.20,.041,y,.19,.016,.98,(x+n)%3?'#ac8c61':'#ba9b70');
    }
    // Low gunwales and ribs keep sight lines open; the stern has a steering oar, no wheel.
    for(const z of [2.57,7.43]){box(7.5,.07,z,8.5,.24,.09,'#70523a');box(7.5,.30,z,8.65,.055,.12,'#ba9462');for(let x=4;x<=11;x++)box(x,.06,z,.09,.36,.12,'#70523a');}
    cone(8,.05,5,.115,.072,3.4,'#77573b',10);
    box(8,3.05,5,5.8,.095,.095,'#8e6945');
    box(2.9,.32,5.7,.10,.08,2.35,'#7d5c3d');
    box(2.9,.25,6.85,.28,.12,.55,'#9f7b50');
    box(8,.07,5,.50,.18,.50,'#705039');
  });
  // A broad square sail is partly brailed up, keeping the deck readable.
  withMaterial(6,()=>{
    for(let i=0;i<8;i++){
      const l=5.3+i*.675,r=l+.675,lower=1.86+.10*Math.sin(i*.8);
      quad([l,3.03,5.02],[r,3.03,5.02],[r,lower,5.20],[l,lower,5.20],i%2?'#d5c7a3':'#cabb96');
      box(l,lower,5.20,.026,3.03-lower,.026,'#8c7d5e');
    }
    for(const x of [4.1,11.8]){
      // Each narrow quadrilateral is a visible stay, not a solid obstacle.
      quad([8-.018,3.1,5],[8+.018,3.1,5],[x+.018,.3,7.30],[x-.018,.3,7.30],'#b4a077');
      quad([8-.018,3.1,5],[8+.018,3.1,5],[x+.018,.3,2.70],[x-.018,.3,2.70],'#b4a077');
    }
  });
}

function drawSeaVoyagePlan(ctx,zone) {
  const s=TILE,w=GRID_W*s,h=GRID_H*s;
  const noise=n=>{const v=Math.sin(n*127.1+19.7)*43758.5453;return v-Math.floor(v);};
  const line=(x,y,a,b,color,width=1)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x*s,y*s);ctx.lineTo(a*s,b*s);ctx.stroke();};
  const ellipse=(x,y,rx,ry,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x*s,y*s,rx*s,ry*s,0,0,Math.PI*2);ctx.fill();};
  const hull=()=>{ctx.beginPath();ctx.moveTo(2.05*s,5.5*s);ctx.bezierCurveTo(2.55*s,4.52*s,3.10*s,3.54*s,3.85*s,3.02*s);ctx.lineTo(12.2*s,3.02*s);ctx.bezierCurveTo(13.35*s,3.72*s,14.32*s,4.68*s,14.95*s,5.5*s);ctx.bezierCurveTo(14.32*s,6.42*s,13.35*s,7.28*s,12.2*s,7.98*s);ctx.lineTo(3.85*s,7.98*s);ctx.bezierCurveTo(3.10*s,7.46*s,2.55*s,6.48*s,2.05*s,5.5*s);ctx.closePath();};
  ctx.save();
  const sea=ctx.createLinearGradient(0,0,w,h);sea.addColorStop(0,'#264e5d');sea.addColorStop(.48,'#3b7780');sea.addColorStop(1,'#254e60');ctx.fillStyle=sea;ctx.fillRect(0,0,w,h);
  for(let row=0;row<39;row++){
    ctx.strokeStyle=row%3?'#b0d4c31c':'#c5e0ce36';ctx.lineWidth=row%3?1:1.8;ctx.beginPath();
    const y=(row*.29+noise(row)*.10)*s;ctx.moveTo(0,y);ctx.bezierCurveTo(w*.30,y+9,w*.66,y-10,w,y+2);ctx.stroke();
  }
  // A shallow hull shadow and broken foam separate wood from water.
  ctx.save();ctx.translate(s*.10,s*.15);hull();ctx.fillStyle='#122c3859';ctx.fill();ctx.restore();
  ctx.save();ctx.setLineDash([s*.20,s*.13,s*.06,s*.18]);hull();ctx.strokeStyle='#c5dfcb70';ctx.lineWidth=s*.12;ctx.stroke();ctx.restore();
  hull();ctx.fillStyle='#a28358';ctx.fill();ctx.save();ctx.clip();
  const plankColors=['#a7875d','#b59669','#ac8e62','#bca174','#9f8158','#b39365'];
  for(let row=0;row<30;row++){
    const y=2.98+row*.17;
    for(let x=.9-noise(row+50)*2;x<16;){
      const length=1.7+noise(row*91+x*31)*1.9;
      ctx.fillStyle=plankColors[Math.floor(noise(row*35+x*57)*plankColors.length)];ctx.fillRect(x*s,y*s,length*s,.17*s);
      line(x,y,x+length,y,'#e6c79851',1);line(x,y+.16,x+length,y+.16,'#513c2b80',1.4);line(x,y,x,y+.17,'#4936268c',1.4);
      for(let grain=0;grain<2;grain++)line(x+.11,y+.05+grain*.055,x+length-.13,y+.045+grain*.055,'#6b50332d',.8);
      if(row%3===0){ellipse(x+.045,y+.045,.013,.013,'#59452d');ellipse(x+.045,y+.125,.013,.013,'#59452d');}
      x+=length;
    }
  }
  const deckLight=ctx.createLinearGradient(0,3*s,0,8*s);deckLight.addColorStop(0,'#ffedb228');deckLight.addColorStop(.45,'#d5b67d00');deckLight.addColorStop(1,'#35261d37');ctx.fillStyle=deckLight;ctx.fillRect(0,3*s,w,5*s);
  // The rig casts a quiet diagonal shadow without covering interaction marks.
  line(8.5,5.5,10.35,6.74,'#473e2e45',s*.11);line(6.2,5.7,12,6.9,'#473e2e22',s*.16);
  ctx.restore();
  hull();ctx.strokeStyle='#4e3c2b';ctx.lineWidth=s*.12;ctx.stroke();
  hull();ctx.strokeStyle='#c4a274';ctx.lineWidth=s*.035;ctx.stroke();
  for(const y of [3.10,7.90])for(let x=4;x<12;x+=.8){line(x,y-.10,x,y+.10,'#634a33',s*.09);line(x-.025,y-.08,x-.025,y+.08,'#dab98a',s*.023);}
  function coil(x,y,size=.25){
    ellipse(x+.04,y+.04,size*1.12,size*.72,'#463a2a30');
    for(let turn=5;turn>0;turn--){ctx.beginPath();ctx.ellipse(x*s,y*s,size*turn/5*s,size*.63*turn/5*s,-.18,0,Math.PI*2);ctx.strokeStyle=turn%2?'#d2ba88':'#88724e';ctx.lineWidth=s*.028;ctx.stroke();}
    ctx.strokeStyle='#c6ad7b';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo((x+size*.7)*s,y*s);ctx.bezierCurveTo((x+size*1.7)*s,(y+.1)*s,(x+size)*s,(y+.32)*s,(x+size*1.65)*s,(y+.27)*s);ctx.stroke();
  }
  function jar(x,y,size=.23,color='#ac7850'){
    ellipse(x+.07,y+.09,size*1.1,size*.66,'#44322636');ellipse(x,y,size,size*.75,'#6e4c35');
    const glaze=ctx.createLinearGradient((x-size)*s,0,(x+size)*s,0);glaze.addColorStop(0,'#d2a574');glaze.addColorStop(.4,color);glaze.addColorStop(1,'#825237');ellipse(x,y-.05,size*.91,size*.76,glaze);
    ellipse(x,y-.15,size*.45,size*.24,'#dfb782');ellipse(x,y-.15,size*.29,size*.14,'#493b2b');
    ctx.strokeStyle='#b78b5d';ctx.lineWidth=s*.035;for(const d of [-1,1]){ctx.beginPath();ctx.ellipse((x+d*size*.90)*s,(y-.08)*s,size*.18*s,size*.31*s,d*.3,0,Math.PI*2);ctx.stroke();}
  }
  function crate(x,y){
    ellipse(x+.05,y+.09,.37,.23,'#47372936');ctx.fillStyle='#745438';ctx.fillRect((x-.30)*s,(y-.18)*s,.60*s,.42*s);
    ctx.fillStyle='#ac8757';ctx.fillRect((x-.30)*s,(y-.24)*s,.60*s,.34*s);
    for(let n=0;n<4;n++)line(x-.29,y-.22+n*.08,x+.29,y-.22+n*.08,'#62472e87',1.5);
    for(const dx of [-.21,.21]){line(x+dx,y-.23,x+dx,y+.22,'#c7aa74',s*.045);line(x+dx+.025,y-.23,x+dx+.025,y+.22,'#6b5238',1);}
  }
  crate(6.55,7.64);crate(7.20,7.64);coil(9.95,7.48,.25);coil(8.40,3.30,.24);
  jar(4.30,7.35,.27);jar(4.78,7.57,.21,'#b8875c');jar(4.13,4.27,.19,'#a67d55');
  // Folded cloth and a secured parcel sit beside the navigation record.
  ctx.fillStyle='#cbb88d';ctx.fillRect(11.13*s,7.20*s,.59*s,.38*s);for(let n=0;n<7;n++)line(11.15,7.23+n*.05,11.70,7.23+n*.05,'#8e785b44',1);
  line(11.42,7.20,11.42,7.58,'#826143',s*.028);line(11.13,7.39,11.72,7.39,'#826143',s*.025);
  // Mast foot, shaft and stitched, gently gathered square sail.
  ellipse(8.56,5.62,.34,.23,'#4a382e3b');ctx.fillStyle='#654a31';ctx.fillRect(8.25*s,5.26*s,.50*s,.48*s);ctx.strokeStyle='#c3a06a';ctx.lineWidth=3;ctx.strokeRect(8.28*s,5.29*s,.44*s,.42*s);
  line(8.5,5.51,8.5,3.23,'#6d4f35',s*.11);line(8.47,5.48,8.47,3.25,'#b58d58',s*.035);
  for(const [x,y]of [[4.2,3.18],[11.8,3.18],[4.2,7.80],[11.8,7.80]]){line(8.5,3.32,x,y,'#67583e88',s*.022);line(8.48,3.30,x-.02,y-.02,'#d1bd8b99',s*.010);}
  line(5.54,3.31,11.43,3.31,'#64472f',s*.10);line(5.54,3.28,11.43,3.28,'#b68c56',s*.025);
  for(let panel=0;panel<8;panel++){
    const left=5.70+panel*.68,right=left+.68,bottom=4.15+.09*Math.sin(panel*.85);
    const cloth=ctx.createLinearGradient(0,3.35*s,0,bottom*s);cloth.addColorStop(0,panel%2?'#d6c7a4':'#dfd0ac');cloth.addColorStop(.65,'#c8b891');cloth.addColorStop(1,'#aa986f');
    const leftBottom=4.15+.09*Math.sin((panel-1)*.85);
    ctx.beginPath();ctx.moveTo(left*s,3.37*s);ctx.lineTo(right*s,3.37*s);ctx.lineTo(right*s,bottom*s);ctx.quadraticCurveTo((left+.34)*s,(bottom+.035)*s,left*s,leftBottom*s);ctx.closePath();ctx.fillStyle=cloth;ctx.fill();
    line(left+.035,3.40,left+.09,bottom-.04,'#89775466',1.2);line(left+.09,3.43,left+.14,bottom-.08,'#f0dfb54d',1);
    for(let stitch=0;stitch<5;stitch++)line(left+.02,3.50+stitch*.11,left+.065,3.50+stitch*.11,'#75684665',.9);
  }
  // A steering oar belongs at the stern; no later ship's wheel is introduced.
  line(3.13,5.85,3.55,6.97,'#79573a',s*.055);line(3.48,6.78,3.66,7.21,'#a78151',s*.17);
  ctx.restore();
}

