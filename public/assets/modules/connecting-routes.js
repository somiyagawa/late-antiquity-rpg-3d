
/* V15: connected land and sea journeys. Geographic corridors are evidence-based;
 * this five-map itinerary, people, transit times and fares are fictional.
 * Register after the city/temple expansions, before saved positions are loaded.
 */
const CONNECTING_ROUTES = (() => {
  const ids=['v15_euphrates_path','v15_syrian_crossroads','v15_gaza_port','v15_sinai_road','v15_med_ship'];
  const refs={
    palmyra:{title:'French Ministry of Culture — Palmyra, A caravan city',url:'https://archeologie.culture.gouv.fr/palmyre/en/caravan-city'},
    tracks:{title:'Silver et al. (2015), Ancient tracks and roads between Palmyra and the Euphrates',url:'https://isprs-annals.copernicus.org/articles/II-5-W3/279/2015/'},
    gaza:{title:'Palestinian nomination — Anthedon Harbour, UNESCO Tentative List',url:'https://whc.unesco.org/en/tentativelists/5719/'},
    sinai:{title:'Pau Figueras, The North Sinai Road in the Graeco-Roman Period',url:'https://scriptaclassica.org/index.php/sci/article/download/4651/4135'},
    atlas:{title:'B. Isaac, Barrington Atlas, Map 70: Pelusium–Ierusalem',url:'https://assets.press.princeton.edu/B_ATLAS/BATL070_.pdf'},
    rigging:{title:'Julian Whitewright (2007), Roman Rigging Material from Myos Hormos',url:'https://doi.org/10.1111/j.1095-9270.2007.00150.x'}
  };
  const scope='3世紀中葉の物語で歩く創作の旅程です。広い地域を数画面に縮約し、アッダーらの実証された旅程、当時の通行保証、定期航路・所要日数を示しません。人物・会話・休憩所・小物の配置も創作です。';
  const report={maps:[],characters:[],records:[],connections:[]};let ready=false;
  function zone(id,title,sub,parent,rows,theme='desert'){
    const z=makeRegionZone(id,title,sub,rows,theme);
    Object.assign(z,{parentCity:parent,cityNodeId:parent,isDistrict:true,connectingRoute:true,badgeType:'旅路・自由探索',archaeologyRevision:15,archaeologyCaption:'地域を結ぶ模式的な旅路 · 旅程は創作',localMap:{revision:15,northUp:true,note:'都市間の長い距離を縮約した地理学習用の図。',limit:scope,features:[]}});
    OVERWORLD_ZONES[id]=z;report.maps.push(id);return z;
  }
  function record(z,key,x,y,title,description,source,period,prop,artworkKey){
    const id=z.id+'_'+key;
    regionRecord(z,id,x,y,title,description,source,period,'detail',{propKind:prop,detailScale:.82,connectingRouteRecord:true,artworkKey,evidenceText:scope+' 挿絵は関連する営み・景観の想像画で、この地点の測量復元ではありません。'});
    z.localMap.features.push(title);report.records.push(id);
  }
  function person(z,key,name,sprite,at,opening,choices){
    const p=regionPerson(z,z.id+'_'+key,name,sprite,at,opening,choices);p.connectingRoutePerson=true;report.characters.push(p.id);return p;
  }
  function connect(origin,route,title,direction){regionConnect(origin,route,title,direction);report.connections.push([origin,route]);}
  function build(){
    const euphrates=zone(ids[0],'ユーフラテス方面の街道','クテシフォンからパルミラへ、複数の行程をたどる','ctesiphon',[
      'RRRRRRRRRRRRRRRR','R~~~~~~~~~~~~~~R','R~UUUUUUUUUUUUUR','R..............R','R...##.....GG..R','<::::::::::::::>','R...##.....GG..R','R..............R','R..GG..........R','R..............R','RRRRRRRRRRRRRRRR'],'mesopotamia');
    euphrates.hint='西の出口はパルミラ、東の出口はクテシフォン。道中の記録と旅人に話しかけられます。街道は長い行程の縮約です。移動メニューからも往復できます。';
    euphrates.detailProps=[{kind:'amphora',x:3.2,y:3.4,scale:.55},{kind:'crate',x:12.5,y:7.7,scale:.6},{kind:'reedmat',x:6.8,y:8.3,scale:.65}];
    record(euphrates,'rivers',3,3,'二つの大河を区別する','クテシフォンはティグリス川側に位置します。ここではそこからユーフラテス流域を経て西へ向かう複数の行程を縮約しています。画面の川がクテシフォンのすぐ隣のユーフラテス川だという意味ではありません。',refs.palmyra,'河川と都市の位置関係／旅程は創作','reedmat','papyrus_records');
    record(euphrates,'tracks',10,7,'砂漠に残る道の痕跡','パルミラとユーフラテスの間では、衛星画像と現地調査を組み合わせて古道や水利用施設が記録されています。一つの直線道路だけを想定せず、地形と水場に沿う複数の経路を考えます。',refs.tracks,'主にローマ期の地表調査資料','crate','wadi_hammamat');
    record(euphrates,'stages',12,3,'隊商の往来と時代差','パルミラの隊商交易は1〜3世紀に繁栄しました。3世紀中葉の物語はその末期にあたりますが、最盛期の交易網の規模を一律に当てはめてはいません。この道の旅人と荷物は、異なる地域を比べるための創作です。',refs.palmyra,'1〜3世紀の交易資料／旅人と荷は創作','amphora','palmyra_bel');
    person(euphrates,'caravanner','隊商の荷役人 バルシャ','oasis_healer',[6,4],'紐を締め直したら出発だ。西へ行くなら、まずパルミラで道を聞くといい。',[
      ['西の道を聞く','西の出口を抜ければパルミラへ。そこからシリアの街道を南西にたどると、ガザの港で陸路と海路を選べる。'],
      ['パルミラの交易について聞く','昔、パルミラの商人はティグリスやユーフラテスの都市にも拠点を持っていた。だが、昔の繁栄と今の往来は同じではない。古い道を知ることと、今日の道を確かめることは別なんだ。'],
      ['クテシフォンへ戻る','東の出口だ。途中で道を変えてもかまわない。この旅路はいつでも引き返せる。']]);
    person(euphrates,'waterkeeper','水甕を見守る ダダ','oasis_healer',[9,8],'水は残っている？　ここで荷をほどいて、ひと息ついていくといい。',[
      ['川について聞く','故郷の川と旅先の川は、流れも岸の景色も違う。二つの大河を同じ川だと思わないでね。'],
      ['水甕を見せてもらう','縁に欠けがないか、ふたがきちんと合うかを確かめているの。大事な水だから。'],
      ['旅人の様子を聞く','荷物の話ばかりする人も、家族の話ばかりする人もいる。あなたの話も、帰りに聞かせて。']]);

    const syria=zone(ids[1],'シリアの隊商街道','パルミラからダマスクス方面を経てガザへ','palmyra',[
      'RRRRRRRRRRRRRRRR','R...GG....RR...R','R...GG....RR...R','R..............R','R...##.........R','<::::::::::::::>','R...##...##....R','R........##....R','R..GG..........R','R..............R','RRRRRRRRRRRRRRRR']);
    syria.hint='西側の出口はガザの港、東側の出口はパルミラ。ダマスクス方面と南レヴァントを経る長い行程を一画面に縮約しています。';
    syria.detailProps=[{kind:'crate',x:2.8,y:7.2,scale:.55},{kind:'amphora',x:12.5,y:3.5,scale:.6},{kind:'reedmat',x:7,y:8.2,scale:.65}];
    record(syria,'networks',6,3,'一本の道ではなく道路網','パルミラはユーフラテス流域とレヴァントを結ぶ位置にありました。ゲームでは複数の道路をつないでガザへ向かいます。画面に描いた分岐や休憩所の位置を、実測された古道そのものとはしません。',refs.palmyra,'古代の交通地理／接続する旅程は創作','crate','wadi_hammamat');
    record(syria,'crossing',12,7,'南レヴァントへ向かう','この行程はパルミラから南西へ向かい、ダマスクス方面を経て、ガザの地域へ至る地理的な接続です。途中の全都市・峠・検問を再現しておらず、実在人物の旅程を証明するものでもありません。',refs.atlas,'地域の位置関係を用いた探索路','reedmat','papyrus_records');
    record(syria,'dura',3,8,'古い道と物語の旅','古道の地表調査は、異なる時代の痕跡を読み分ける仕事でもあります。2〜3世紀に利用された道路や施設の存在は確かめられても、物語の旅人が通った道筋や日程までは確定しません。画面の休憩所と旅人は創作です。',refs.tracks,'2〜3世紀の古道資料と創作の旅を区別','amphora','wadi_hammamat');
    person(syria,'guide','道案内人 マルタ','oasis_healer',[7,6],'南西へ向かう荷は、こちらへ。ガザまで行けば、陸を歩くか船に乗るかを選べるよ。',[
      ['陸路を選びたい','ガザから北シナイの道へ。西へ進むとエジプトのペルシウムに着く。港で道を確かめよう。'],
      ['海路を選びたい','ガザのマイウマ側の船着場へ。船の甲板からアレクサンドリアに渡れるよ。往復できるから、急いで決めなくてもいい。'],
      ['パルミラへ引き返す','東側の出口へ。パルミラからさらに東の街道をたどればクテシフォンへ戻れる。']]);
    person(syria,'mender','袋を縫う テオドロス','oasis_healer',[11,4],'袋の底がほつれてしまってね。荷が軽いと思ったら、穀粒が落ちていたんだ。',[
      ['袋を押さえて手伝う','助かる。そこを押さえてくれれば、針が通しやすい。旅先で貸してもらう手はありがたいね。'],
      ['どんな品が遠くから来る？','パルミラの昔の交易では、遠いインド洋の品や絹まで運ばれたという。ひとりの商人が端から端まで運んだとは限らない。荷は人から人へ引き継がれるものだからね。'],
      ['別れを告げる','良い旅を。出発する前に、あなたの荷の底も見ておくといい。']]);

    const gaza=zone(ids[2],'ガザ・マイウマの船着場','陸路と海路を選ぶ、南レヴァントの港','v15_gaza_port',[
      'RRRRRRRRRRRRRRRR','~~~U......##...R','~~~U..GG..##...R','~~~U..GG.......R','~~~U...........R','~~~===:::::::::R','~~~U...........R','~~~U..##.......R','~~~U..##...GG..R','~~~U...........R','RRRRRRRRRRRRRRRR'],'egypt');
    gaza.hint='道標か移動メニューから選べます。シリアの街道はメソポタミアへ、北シナイの陸路はペルシウムへ、船はアレクサンドリアへ。どの道も往復できます。';
    registerExplorationSite({id:gaza.id,name:'ガザ・マイウマ',ancientName:'Gaza / Maiouma',region:'南レヴァント',lat:31.52,lng:34.44,mapLabel:'ガザ・マイウマ',mapDx:16,mapDy:23,mapNote:'内陸のガザと海岸のマイウマを区別。船着場の形・旅程は創作。',historyDesc:'ガザ本体は内陸、マイウマは海岸側の港町です。この画面では港の一角を想像して構成し、ガザ全市や港湾の測量平面を復元していません。陸路で北シナイへ、海路でエジプトへ進めます。',...refs.gaza},gaza,{...CITY_VISUAL_PROFILES.alexandria,mode:'port',earth:'#b8ae91',wall:'#b7a485',roof:'#cab997',stone:'#c2b49b',terrain:'limestone'});
    gaza.archaeologyRevision=15;
    gaza.detailProps=[{kind:'rope',x:4.3,y:4.2,scale:.7},{kind:'amphora',x:5.4,y:7.2,scale:.6},{kind:'crate',x:12.5,y:7.2,scale:.65}];
    record(gaza,'ports',5,3,'ガザと二つの海港','内陸のガザと、海側のマイウマ・アンテドンは区別して考えます。ここはマイウマの船着場を想像した探索空間で、アンテドンの発掘平面をそのまま移したものではありません。',refs.gaza,'ローマ期〜古代末期の港湾地域','rope','myos_hormos');
    record(gaza,'cargo',12,6,'荷を引き継ぐ港','陸の荷を海の荷へ。積み替える場所、待つ場所、荷の控えを読む場所を分けています。この荷置場と書付の文面はゲーム用の創作で、発掘された倉庫配置や実物の荷札ではありません。',refs.gaza,'港湾の資料を参照した創作の仕事場','crate','papyrus_records');
    record(gaza,'choice',10,3,'エジプトへの二つの道','陸路は北シナイを経てペルシウムへ。海路は東地中海からアレクサンドリアへ。マップの航路線は地域のつながりを示すもので、古代船の航跡・寄港順・定期便を確定する線ではありません。',refs.atlas,'地理的な接続／乗船場面は創作','reedmat','myos_hormos');
    person(gaza,'porter','港の荷運び人 イサキオス','oasis_healer',[8,6],'荷を渡してから一休みだ。陸を歩いてきたのなら、潮の匂いが新鮮だろう。',[
      ['エジプトへ歩いて行く','北シナイの陸路の道標へ。道を西へ進めば、ペルシウムの街に入れる。'],
      ['船に乗りたい','「東地中海の船へ」の道標を選んで。甲板の西側からアレクサンドリア、東側からこの船着場へ帰れるよ。'],
      ['メソポタミアへ戻る','シリアの隊商街道を選び、パルミラへ。そこからユーフラテス方面の街道に入り、クテシフォンを目指すんだ。']]);
    person(gaza,'seller','パンを分ける マリア','oasis_healer',[12,8],'船が来る前に、焼きたてを家へ届けるところ。あなたはどちらから来たの？',[
      ['東から来たと話す','長い道だったでしょう。荷を置いて、海を眺める時間もあるといいね。'],
      ['パンの包みについて聞く','家ごとに分けているの。小さい包みは隣のおばあさんへ。冷める前に届けてくるね。'],
      ['港の日常を聞く','忙しい日も静かな日もあるわ。今日は家の用事を済ませてから、家族を迎えに来るつもり。']]);

    const sinai=zone(ids[3],'北シナイの海岸街道','ガザからリノコルラ方面を経てペルシウムへ','pelusium',[
      '~~~~~~~~~~~~~~~~','~~~~~~UUUU~~~~~~','UUUUUU....UUUUUU','R..............R','R..GG..........R','<::::::::::::::>','R........GG....R','R....##..GG....R','R....##........R','R..............R','RRRRRRRRRRRRRRRR']);
    sinai.hint='西の出口はエジプトのペルシウム、東の出口はガザの船着場。地中海沿岸の砂丘・潟湖と長い道を縮約した画面です。';
    sinai.detailProps=[{kind:'amphora',x:3.4,y:7.3,scale:.6},{kind:'reedmat',x:7.8,y:8.5,scale:.7},{kind:'crate',x:12.7,y:4.1,scale:.55}];
    record(sinai,'coast',4,3,'海岸・砂丘・潟湖','北シナイには砂丘と塩性の湿地・潟湖が広がります。海岸沿いの道を、どこまでも均一に舗装された街道とは描きません。水辺の位置と道幅はこの画面のための縮約です。',refs.sinai,'ヘレニズム・ローマ期の道路研究','amphora','wadi_hammamat');
    record(sinai,'stations',11,7,'途中の町をつないで進む','ガザから西へ進む旅は、ラフィア、リノコルラ方面を経てペルシウムへ向かう北シナイの地理と結びつきます。画面では途中の多数の行程を省略し、宿駅の数・距離・稼働年代を断定していません。',refs.sinai,'沿岸の諸都市と道路の比較','reedmat','papyrus_records');
    record(sinai,'uncertainty',13,3,'道が見えない場所','砂に埋もれた道路や少ない里程標から、全区間の線形を確定することは困難です。地図の点線は参考となる地域間の接続で、発掘済みの道路を連続して写したものではありません。',refs.atlas,'考古学的な道路復元の限界','crate','wadi_hammamat');
    person(sinai,'traveller','布を運ぶ サラ','oasis_healer',[7,4],'風で包みがほどけないよう、もう一度結んでいるの。ペルシウムへ行くなら、同じ方向ね。',[
      ['ペルシウムへの道を聞く','西の出口へ進んで。町に入ったら、河口と海の違いを確かめるのも面白いわ。'],
      ['布の包みを押さえる','ありがとう。これで砂を払いやすくなる。着いてから開く人が困らないようにしたいの。'],
      ['ガザへ引き返す','東の出口よ。港から船に乗る道もあるから、次は海からエジプトへ入ってみてもいいね。']]);
    person(sinai,'walker','旅人 ヨセフ','oasis_healer',[9,8],'遠くの道を一度に考えると疲れる。私は次の休み場所までを考えることにしている。',[
      ['歩く速さについて聞く','荷の重さも、連れの調子も違う。いつも同じ日数で着けるとは思わない方がいい。'],
      ['海辺の道は古いの？','エジプトと東の国々を結ぶ道には長い歴史がある。ペルシウム、リノコルラ、ラフィアのような町をたどっていくんだ。同じ地方でも、時代が違えば使われる道も変わる。'],
      ['別れを告げる','良い旅を。迷ったら移動メニューで行き先を確かめられるよ。']]);

    const ship=zone(ids[4],'東地中海を渡る船','マイウマからアレクサンドリアへ','alexandria',[
      '~~~~~~~~~~~~~~~~','~~~~~~~~~~~~~~~~','~~~~~~~~~~~~~~~~','~~~~========~~~~','~~~==========~~~','~~<=====F====>~~','~~~==========~~~','~~~~========~~~~','~~~~~~~~~~~~~~~~','~~~~~~~~~~~~~~~~','~~~~~~~~~~~~~~~~'],'egypt');
    ship.isSeaVoyage=true;ship.badgeType='旅路・東地中海航海';ship.localMap.northUp=false;
    ship.hint='甲板の西側の出口からアレクサンドリアへ、東側の出口からガザ・マイウマへ帰港できます。往復無料はゲームの制度で、航路・船体・船員は創作です。';
    ship.detailProps=[{kind:'rope',x:10,y:6.7,scale:.7},{kind:'crate',x:5.4,y:6.7,scale:.65},{kind:'amphora',x:12,y:4.3,scale:.55}];
    record(ship,'sail',8,3,'横帆と索具を読む','ローマ期の帆装を考える比較資料として、紅海のミュオス・ホルモスから出土した索具研究を参照しています。出土地の異なる資料を、この地中海の船の発掘品とは呼びません。船体と甲板は創作です。',refs.rigging,'前1世紀末〜後3世紀の港湾資料を比較','rope','redsea_rigging');
    record(ship,'passage',4,7,'海上の旅と風待ち','この海路はガザの海岸とアレクサンドリアをつなぐ遊びの行程です。古代の固定ダイヤ、必ず直航する船便、アッダーら特定の宣教師の乗船を再現していません。船上からどちらの港にも戻れます。',refs.gaza,'港湾地域の比較／航海と旅費は創作','reedmat','redsea_voyage');
    record(ship,'arrival',11,7,'海からエジプトへ入る','アレクサンドリアは地中海に開く港です。紅海の港とは別の海域にあります。この船から紅海へ直接移動する運河は設けず、エジプト内の道を経て別の紅海航海へ向かう構成です。',refs.atlas,'エジプトと東地中海の位置関係','amphora','pharos');
    person(ship,'sailor','船員 レオン','oasis_healer',[11,5],'帆の下を通るときは、綱につまずかないように。港へ着くまで、好きなところで海を見ていていい。',[
      ['アレクサンドリアへ向かう','甲板の西側の出口を選んで。灯台のある街へ着いたら、港から市内を探索できる。'],
      ['マイウマへ戻る','東側の出口からガザの船着場へ戻れるよ。そこから陸路に乗り換えることもできる。'],
      ['横帆の仕組みを教えて','横木から帆を広げ、綱を使って帆をたくし上げる。船具には滑車や環など、目立たない道具も必要なんだ。甲板の帆装の記録で、その仕組みを確かめてみて。']]);
    person(ship,'passenger','手紙を携えた アンナ','oasis_healer',[5,4],'家族へ持っていく手紙があるの。潮で濡らさないよう、ずっと包みに入れている。',[
      ['手紙の宛先を聞く','アレクサンドリアの家族よ。着いたら、まず無事を知らせて、それから一緒に食事をしたい。'],
      ['旅の思い出を話す','道中で聞いた言葉は、地図には書けないものね。あなたの話を聞くと、陸の旅もしてみたくなる。'],
      ['静かに海を眺める','少し黙って、同じ方を眺めましょう。船の音がよく聞こえるから。']]);

    // Every entrance has an explicit reverse exit. Existing campaign exits stay intact.
    connect('ctesiphon',euphrates.id,'西へ・ユーフラテス方面の街道','right');
    connect('palmyra',euphrates.id,'東へ・クテシフォンへの街道','left');
    connect('palmyra',syria.id,'南西へ・ガザへの隊商街道','right');
    connect(gaza.id,syria.id,'北東へ・パルミラへの街道','left');
    connect(gaza.id,sinai.id,'陸路・北シナイからペルシウムへ','right');
    connect('pelusium',sinai.id,'東へ・北シナイからガザへ','left');
    connect(gaza.id,ship.id,'海路・アレクサンドリアへの船','right');
    connect('alexandria',ship.id,'海路・ガザのマイウマへ','left');
    REGION_ROADS.push(
      {label:'メソポタミア〜パルミラの陸路（地理的接続・旅程は創作）',coords:[[44.58,33.09],[43.3,33.63],[40.8,34.3],[38.27,34.55]]},
      {label:'パルミラ〜ガザの陸路（複数の行程を縮約）',coords:[[38.27,34.55],[36.3,33.51],[35.55,32.7],[34.8,32.1],[34.44,31.52]]},
      {label:'ガザ〜北シナイ〜ペルシウムの陸路（模式）',coords:[[34.44,31.52],[34.25,31.29],[33.8,31.13],[33.4,31.13],[32.54,31.04]]},
      {label:'東地中海の航海（航跡・寄港順は創作）',coords:[[34.44,31.52],[33.7,31.65],[32.6,31.65],[31.4,31.55],[29.9,31.2]]}
    );
  }
  function init(){
    if(ready)return;if(!OVERWORLD_ZONES.palmyra||!OVERWORLD_ZONES.alexandria)throw Error('Connecting routes require the initialized world.');
    build();ready=true;
    const previous=discoveryLandmarkData;
    discoveryLandmarkData=function(record,zone){const data=previous.apply(this,arguments);if(record.connectingRouteRecord){data.artworkKey=record.artworkKey;data.kind='旅路の発見';data.nextStep=zone.hint;}return data;};
  }
  return {init,ids,refs,scope,report};
})();
function initConnectingRoutesWorld(){CONNECTING_ROUTES.init();}

