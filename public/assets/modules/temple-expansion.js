
/* Four visitable temple precincts. Archaeological traits inform the models;
 * these compact grids are neither surveyed plans nor exact reconstructions of 414.
 * Run after the regional and library worlds, before loading saved games.
 */
const TEMPLE_EXPANSION = (() => {
  const scope = '建築の特徴は各調査資料を参照しています。通路、縮尺、上部構造、調査地点、小物と人の配置は探索用の補完で、発掘平面や3世紀の状態の完全復元ではありません。挿絵は関連地域の想像画で、この神殿の実測復元画ではありません。';
  const sources = {
    khonsu: {title:'University of California, Digital Karnak — Khonsu Temple（参照日2026年11月29日）',url:'https://digitalkarnak.ucsc.edu/khonsu-temple/'},
    habu: {title:'ARCE Conservation Archives — Small Temple of Amun（保存調査1996–2006年、参照日2026年11月29日）',url:'https://archives.arce.org/collections/small-temple-of-amun'},
    habuLate: {title:'Uvo Hölscher, The Excavation of Medinet Habu V: Post-Ramessid Remains, OIP 66（1954年）',url:'https://isac.uchicago.edu/publications/post-ramessid-remains-excavation-medinet-habu-volume-5'},
    philae: {title:'Holger Kockelmann, Philae, UCLA Encyclopedia of Egyptology（2012年4月24日）',url:'https://escholarship.org/uc/item/1456t8bn'},
    dime: {title:'University of Salento — Soknopaiou Nesos Project, site guide（参照日2026年11月29日）',url:'https://www.snproject.org/guidebook_en.html'},
    dime2012: {title:'Mario Capasso・Paola Davoli, Soknopaiou Nesos: Report of the Directors（2012年度発掘）',url:'https://www.museopapirologico.eu/sok_re12.htm'}
  };
  const sites = [
    {
      id:'temple_karnak_khonsu',parent:'thebes',city:'thebes',title:'カルナク・コンス神殿',
      sub:'東岸の神域南西部 · 柱廊と聖舟室',entry:'コンス神殿への参道',source:'khonsu',
      period:'新王国第20王朝以降の建築／3世紀の祭祀状況は確定しない',
      status:'ラムセス3世期の中核と後代の増改築を参照します。3世紀の祭儀・神職の配置を確定できないため、ここでは古い建築を訪ねる場面として表しています。',
      surveyedCourt:'khonsu', grid:["################","###.##....##.###","#..............#","#..O..O..O..O..#","#..O..O..O..O..#","#.O.O......O.O.#","#..............#","#.O.O......O.O.#","#.O.O......O.O.#","#..............#","########v#######"],
      objects:[[4,5,'column','中庭の柱'],[11,5,'column','中庭の柱'],[4,7,'column','中庭の柱'],[11,7,'column','中庭の柱'],[6,8,'lamp','旅人の灯明'],[10,8,'jar','旅人の水甕']],
      records:[
        [3,2,'relief','神域の南西に建つ神殿','コンス神殿はカルナク神域の南西部にあり、南を向く。現存する建物の中核はラムセス3世期に始まり、後代の王や神官による装飾・増築が重なった。','新王国第20王朝以降'],
        [12,2,'naos','聖舟を納める部屋','神像を納める部屋群とは別に、聖舟のための部屋が設けられていた。ここに示す空の祠は、聖域の奥行きを表す模式模型であり、実在の聖舟・神像を再現していない。','新王国時代の中核と後代の建築'],
        [3,6,'column','光の入る列柱の中庭','塔門の先には屋根のない中庭があり、閉じた蕾形のパピルス柱が二重に囲む。中庭から奥へ進む小さな斜路も確認される。本区画では柱の数と距離を縮約した。','神殿の建築配置を参照'],
        [12,6,'relief','再使用された石材','聖舟室にはアメンヘテプ3世期の再使用材が見つかっている。もとは西岸の同王の葬祭殿から来た可能性もあり、石の年代と、この場所での使用年代は一致するとは限らない。','第18王朝の石材／後世の再使用']
      ],
      people:[
        ['stonecutter','石工のパホム','alchemist_zosimos','柱の陰が動くと、さっき見えなかった石の継ぎ目が見えるんだ。',[
          ['ずっと眺めているの？','仕事の癖でね。手を入れる前に、まず見る。今日は道具を置いて来たから、落ち着いて眺められるよ。'],
          ['一緒に見てもいい？','もちろん。こちら側なら通る人の邪魔にならない。君はどこに目が向いた？']]],
        ['basketmaker','籠を直すタエシス','oasis_healer','帰りの荷を詰め直しているの。底が少し緩んでしまって。',[
          ['何を手伝おう？','その紐の端を押さえてくれる？　そこが動かなければ、すぐに終わるわ。'],
          ['ここで休むのが好き？','影が広いからね。でも帰り道を明るいうちに歩けるよう、長居はしないつもり。']]]
      ]
    },
    {
      id:'temple_medinet_habu',parent:'v13_thebes_west',city:'thebes',title:'メディネト・ハブのアメン小神殿',
      sub:'西岸 · 古い聖所と後代の増築',entry:'アメン小神殿の区画',source:'habu',
      period:'第18王朝の中核〜ローマ期の増築／3世紀の用途には未確定部分',
      status:'新王国時代の小神殿に、クシュ・プトレマイオス・ローマ期の建築が重なります。後期ローマ・コプト期の周辺居住は、各時期の層を区別して紹介します。3世紀の祭祀や住民配置を断定した復元ではありません。',
      surveyedCourt:'habu', grid:["################","#....#....#....#","##..###..###..##","#....#....#....#","###.###..###.###","#.....O...O....#","#..............#","#.....O...O....#","#..............#","#..............#","########v#######"],
      objects:[[6,5,'column','前室の角柱'],[10,5,'column','前室の角柱'],[6,7,'column','前庭の角柱'],[10,7,'column','前庭の角柱'],[13,8,'jar','休憩用の水甕'],[2,8,'lamp','小さな灯明']],
      records:[
        [3,2,'naos','大きな神域の中の小神殿','小神殿の中核はハトシェプストとトトメス3世の時代に造られた。後にラムセス3世が大きな葬祭神殿域を設けた際にも、この先行する聖所は囲壁内に組み込まれた。','新王国第18・第20王朝'],
        [12,2,'relief','六つの奥室と彩色','中核にある六つの奥室では、彩色浮彫と銘文が記録・保存されている。壁面の彫り直しも研究対象となる。ゲームでは実物の図像や文字列を創作せず、調べる石板として示した。','第18王朝／近現代の記録・保存調査'],
        [3,6,'column','時代を重ねた入口','クシュ王朝の入口、その後のプトレマイオス期の塔門、ローマ期の前庭と柱廊が、古い聖所の前方に付加された。一度に完成した建物ではなく、複数の建築段階を持つ。','第25王朝〜ローマ期'],
        [12,6,'scrolls','神殿域のその後を読む','メディネト・ハブには後期ローマ・コプト期の建物や居住の層もある。古い神殿建築が残ることと、昔の祭祀が同じ形で続くことは別の問題である。本作の訪問者は創作人物。','後期ローマ・コプト期／発掘報告1954年','habuLate']
      ],
      people:[
        ['neighbor','西岸を歩くプサテ','pattig','川へ戻るところだよ。足が少し疲れて、ここで休んでいる。',[
          ['道連れを待っている？','いや、一人だよ。でも船着き場に着けば、知った顔がいるはずさ。'],
          ['東岸へ戻る道は？','まず南の出口から西岸の道へ。そこで川へ向かえばいい。ここから直接東岸へ歩けるわけではないからね。']]],
        ['weaver','糸をまとめるテクラ','oasis_healer','糸が絡まると、急いだ分だけ時間がかかる。今日はゆっくりほどくことにしたわ。',[
          ['ずいぶん細い糸だね。','手元を明るい所に寄せれば、見やすくなるの。暗い所では違う仕事をするわ。'],
          ['旅先でも仕事をするの？','少しだけ。帰ってから全部するより、この待ち時間にできることを片づけておきたくて。']]]
      ]
    },
    {
      id:'temple_philae_isis',parent:'elephantine',city:'elephantine',title:'フィラエ・イシス神殿',
      sub:'第一急湍の島 · 前庭から塔門の奥へ',entry:'川旅でフィラエの神域へ',source:'philae',
      period:'プトレマイオス・ローマ期の建築／3世紀にも続く祭祀',
      status:'フィラエはエレファンティネとは別の、第一急湍にある島です。ここへの入口は南への川旅を縮約した接続です。3世紀にもイシス祭祀は続いていましたが、ある日の儀礼や神職配置までは復元していません。4〜5世紀の記録は、物語より後の比較資料として区別します。',
      openCourt:true,grid:['################','#..............#','#..............#','#..............#','#..............#','#..............#','#..............#','#..............#','#..............#','#..............#','########v#######'],
      objects:[[6,6,'altar','模式的な石の台'],[10,8,'jar','旅人の水甕']],
      records:[
        [3,2,'naos','イシスの大きな神殿','イシス大神殿の主要部分は前3〜前2世紀に造られ、プトレマイオス2世以降の装飾が残る。ローマ期にも神域は整えられた。時代の異なる部分を、一度の建設と考えないことが大切。','前3〜前2世紀の主要建築／ローマ期の増築'],
        [12,2,'relief','後の時代の銘文（394年）','ハドリアヌス門には394年8月24日の日付を持つ、現存する最後の年代付きヒエログリフ銘文がある。物語より百年以上後の記録で、3世紀中葉の文字使用を直接示すものではない。島の人々全員の読み書き能力を示すものでもない。','紀元394年8月24日（後代の比較資料）'],
        [6,5,'column','長い前庭の列柱','西側の前庭列柱はローマ期の建築で、約77メートルに32本の柱が並ぶ。ここでは歩きやすい長さと本数に縮約している。対岸や他の島との距離も実寸ではない。','ローマ期の前庭列柱'],
        [11,8,'scrolls','のちまで続く祭祀','フィラエのイシス祭祀は3世紀にも続き、5世紀の史料にも祭司や祭祀が現れる。伝統的な崇拝が長く残ったフィラエを、すべてのエジプト神殿の一律な状況として扱うことはできない。年代の異なる記録は区別して読む。','3世紀の祭祀／4〜5世紀の銘文は後代の比較資料']
      ],
      people:[
        ['boatwoman','船を待つタサイス','oasis_healer','荷物の紐は結び直した？　舟の上でほどけると困るから。',[
          ['川旅には慣れているの？','同じ場所でも、その日の水を見てから決めるよ。待つ時は待つ。それも旅のうちさ。'],
          ['戻る時はどこへ？','南の出口が帰りの船への道になっている。戻ればエレファンティネ側の河岸だよ。']]],
        ['pilgrim','旅の参詣者オヌフリオス','palmyra_noble','やっと荷を下ろせた。ここまで一緒だった人たちを、向こうで待っている。',[
          ['遠くから来たの？','道の途中で、何度か人の助けを借りたよ。帰ったらその話を家族に聞かせたい。'],
          ['少し座って話そうか。','ありがとう。旅の終わりより、途中で交わした言葉の方をよく覚えているものだね。']]]
      ]
    },
    {
      id:'temple_dime_soknopaios',parent:'fayum',city:'fayum',title:'ディメ・ソクノパイオス神殿跡',
      sub:'湖の北の砂漠 · 参道と古い聖域',entry:'湖の北へ・ディメの神殿跡',source:'dime',
      period:'プトレマイオス・ローマ期／集落は3世紀中頃に放棄',
      status:'ディメはファイユーム中心都市のすぐ隣ではなく、湖の北の砂漠にある遺跡です。移動は縮約しています。パピルス資料から、集落は3世紀中頃に放棄されたと考えられており、物語の年代はちょうどその時期にあたります。常住神官団の規模は設定せず、人の減った神域に旅人が立ち寄る場面として扱います。のちの後期ローマ・ビザンツ期の訪問や居住は区別して紹介します。',
      grid:['################','#..............#','#..............#','#..............#','###..##..##..###','#..............#','#..............#','#..#........#..#','#..............#','#..............#','########v#######'],
      objects:[[5,6,'columnbase','残る柱の基部'],[11,6,'columnbase','残る柱の基部'],[3,5,'stoneblock','崩れた石材'],[12,5,'stoneblock','崩れた石材'],[3,8,'pottery','地表を示す模式的な土器'],[12,8,'jar','隊商の水甕']],
      records:[
        [3,2,'threshold','南から北へ延びる石敷参道','ソクノパイオスの神殿へは、南から北へ、高く築かれた石敷の参道が延びた。もとの長さは約400メートル。ここでは短い歩行路に縮め、方位と神域へのつながりを示している。','プトレマイオス・ローマ期の参道'],
        [12,2,'naos','古い神殿と北側の増築','プトレマイオス期の古い神殿は、ローマ期には、さらに北の新しい石造神殿へ進む入口として使われた。北側の神殿は前1〜後1世紀に建設され、黄色い石灰岩が用いられた。','前1〜後1世紀を含む複数の建築段階'],
        [5,5,'basin','獅子頭の排水口という発見','2012年度の発掘では、石灰岩製で獅子頭をかたどった二つの排水口が報告された。水を逃がす建築部材も神殿を知る手掛かりとなる。この水盤は調査カードの目印で、発見物の形や3世紀の位置を再現したものではない。','古代の建築部材／2012年度発掘','dime2012'],
        [12,6,'scrolls','人のいなくなった町、その後','集落は3世紀中頃に放棄され、砂と建物の崩壊に覆われた。ただし、後期ローマ・ビザンツ期にも人々が訪れ、神殿域を使った痕跡がある。「放棄」を、以後まったく誰も来なかったという意味にしない。','3世紀中頃の放棄／後期ローマ・ビザンツ期の利用']
      ],
      people:[
        ['traveller','陰で休むマルコス','alchemist_zosimos','ここで少し休んで、連れと出発する。古い壁が風を和らげてくれるね。',[
          ['この町で暮らしているの？','いや、旅の途中で寄っただけだよ。人の気配があっても、町が昔のまま続いているとは限らないね。'],
          ['戻る道を確かめたい。','南の出口から来た道へ戻れる。ここは湖の北の砂漠だ。出発前に、連れと行き先を確かめておこう。']]],
        ['watercarrier','水を分けるパムン','pattig','飲む分を先に分けておこう。歩き出してから荷を開くのは大変だから。',[
          ['荷物は重い？','帰りは少し軽くなるはずさ。でも、最後の分まで使い切らないようにしているよ。'],
          ['故郷に帰ったら何をしたい？','まず靴を脱いで座りたい。それから、留守の間の何でもない話を聞きたいな。']]]
      ]
    }
  ];
  // Contemporary voices can discuss earlier monuments and beliefs. Modern
  // excavation results and events after 414 remain in dated discovery cards.
  const culturalTopics = {
    stonecutter:['石材の年代は、全部同じ？','この神殿にも、もっと古い王の時代の石が使われている。石を切った時と、ここへ据えた時は、同じとは限らないんだ。'],
    basketmaker:['コンスはどんな神？','アメンとムトの子とされる神だよ。この神域では、神の名前だけでなく、神々の結びつきも語り継がれてきたんだね。'],
    neighbor:['この小神殿と大きな神殿は同じ時代？','小神殿の古い部分は、ハトシェプストとトトメス3世の時代のものだという。ラムセス3世の大きな神域より先に、ここには聖所があったんだ。'],
    weaver:['奥の部屋には何があるの？','六つの奥室には、彩色された浮彫がある。文字だけでなく色も使って、神々への供物の場面を表しているの。石の建物でも、色を忘れてはいけないね。'],
    boatwoman:['ここはエレファンティネと同じ島？','別の島だよ。フィラエは第一急湍の島で、イシスとオシリスに関わる大切な土地として知られている。岸の名前を確かめてから舟を頼むといい。'],
    pilgrim:['この大神殿は、いつからあるの？','主な建物はプトレマイオス朝の時代から重ねられてきたものだよ。その後も列柱や装飾が加わった。いま目の前にあるものにも、ずいぶん長い時間が詰まっているね。'],
    traveller:['町が静かなのはなぜ？','ここは以前の町がそのまま続いている所ではないんだ。古い集落はもう使われなくなったが、旅人が立ち寄ることはある。私もその一人だよ。'],
    watercarrier:['この長い石の道は、どこへ続く？','南から北へ、神殿の方へ延びる参道だね。周りより高く、石が敷かれている。歩く時は、残っている所と崩れた縁をよく見分けよう。']
  };
  const report={maps:[],characters:[],records:[]};
  let initialized=false;
  function addObject(zone,x,y,type,label,extra={}) {
    if(zone.furniture.some(item=>item.x===x&&item.y===y))throw Error('Temple object overlap: '+zone.id);
    zone.furniture.push({id:zone.id+'_object_'+x+'_'+y,x,y,type,label,
      ...(['columnbase','stoneblock','threshold','pottery'].includes(type)?{detailKind:type}:{}),...extra});
  }
  function addPerson(zone,person,index,source) {
    const [key,name,sprite,opening,topics]=person,id=zone.id+'_person_'+key,sceneId=id+'_scene';
    const position=townsfolkFindPosition(zone,index);
    DIALOGUE_SCENES[sceneId]={opening,closing:'また会えたら、旅の続きを聞かせて。',
      choices:[...topics,culturalTopics[key]].map(([label,reply],i)=>({id:'topic_'+i,label,reply,trust:1}))};
    zone.npcs.push({id,name,sprite,role:'talk',...position,line:opening,voice:'Orus',dialogueSceneId:sceneId,townsfolk:true,
      townsfolkProfile:{id:sceneId,name,sprite,role:'神域で出会う人・会話のみ',period:'3世紀中葉を舞台にした創作人物',
        stance:'旅の途中に、仕事や暮らしの話をする人。',intro:'名前、容貌、職業、来訪、会話は本作の創作です。実在の神職・碑文の発言を再現した人物ではありません。',
        scope:zone.historyNote,sources:[source]}});
    report.characters.push(id);
  }
  function init() {
    if(initialized)return;
    for(const def of sites) {
      const parent=resolveGameZone(def.parent),source=sources[def.source];
      if(!parent)throw Error('Temple route parent missing: '+def.parent);
      const zone={id:def.id,indoor:true,interiorKind:'temple',templeExpansion:true,parentCity:def.city,cityNodeId:def.city,parentZone:def.parent,
        title:def.title,shortTitle:def.title,sub:def.sub,hint:'◇の付いた四つの場所を調べ、人々に話しかけてみよう。南の出口から来た道へ戻れます。',
        historyNote:def.status+' '+scope,badgeType:def.id.includes('dime')?'神殿跡':'神殿の探索',theme:parent.theme,
        grid:regionGrid(def.grid),landmarks:[],furniture:[],npcs:[],exits:{},wildEncounters:[]};
      if(def.openCourt){
        zone.openAir=true;
        const grid=zone.grid.map(row=>[...row]);
        for(const z of [2,3,4,5,6,7,8,9])grid[z][2]='O';
        for(const z of [4,5,6,7,8])grid[z][13]='O';
        zone.grid=grid.map(row=>row.join(''));
      }
      if(def.surveyedCourt){
        zone.surveyedCourt=def.surveyedCourt;
        zone.arch3d='hall';
        zone.archStyle='egypt';
        zone.camPitch=.50;zone.camDist=13.4;zone.camYaw=-.04;
        zone.wallH=def.surveyedCourt==='khonsu'?2.85:2.52;
      }
      for(const item of def.objects)addObject(zone,...item);
      def.records.forEach(([x,y,type,title,description,period,sourceKey],index)=>{
        const ref=sources[sourceKey]||source,id=def.id+'_record_'+index;
        const lore={id,title,description,cityId:def.city,place:def.title,period,kind:'神域の調査',
          sourceTitle:ref.title,sourceUrl:ref.url,evidence:def.status+' '+scope,
          nextStep:'◇を調べると記録帳に残ります。人物との会話で戦闘は始まりません。帰りは南の出口へ。'};
        addObject(zone,x,y,type,title,{id,lore});report.records.push(id);
      });
      INTERIOR_ZONES[zone.id]=zone;
      const door=districtFindEntrance(parent);
      parent.districtDoors||=[];
      parent.districtDoors.push({...door,target:zone.id,title:def.entry,label:def.entry+'へ進む',templeRoute:true});
      zone.exits.down={target:parent.id,...door};
      def.people.forEach((person,index)=>addPerson(zone,person,index,source));
      report.maps.push(zone.id);
    }
    initialized=true;
  }
  return {init,sites,sources,report};
})();
function initTempleExpansionWorld(){TEMPLE_EXPANSION.init();}

