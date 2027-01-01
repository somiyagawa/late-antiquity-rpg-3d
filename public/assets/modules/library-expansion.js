
/* V13. A walkable reading house, not a claim that the royal Library survived in 414.
 * The eight rooms share a parent tree. IDs and the old entrance remain save-compatible.
 */
const LIBRARY_EXPANSION = (() => {
  const art='./assets/illustrations/f541e6bb48b5ebb08673ba22041055aec7726c92862caba5ccfc377703adb611.webp';
  const scope='3世紀中葉を舞台にした創作の読書施設。ムセイオンとセラペイオンは3世紀にも存在が知られますが、王立図書館・ムセイオン・セラペイオンの所在地、平面、蔵書を復元したものではありません。';
  const refs={
    books:{title:'UCL Digital Egypt — Groups of books in Hellenistic Greek and Roman Egypt',url:'https://www.ucl.ac.uk/museums-static/digitalegypt/writing/library/greek.html'},
    serapeum:{title:'PAThs / Sacri Lapides Aegypti — Alexandria',url:'https://paths-erc.eu/sacri-lapides-aegypti/alexandria/'},
    architecture:{title:'McKenzie, Gibson & Reyes (2004), Reconstructing the Serapeum, JRS 94',url:'https://doi.org/10.2307/4135011'},
    letters:{title:'エウセビオス『教会史』7.32.6（A. C. McGiffert 英訳）',url:'https://www.newadvent.org/fathers/250107.htm'}
  };
  const rooms=[
    ['library_alexandria','総合閲覧室','alexandria','本をひらき、次の部屋へ。','hall'],
    ['library_rolls','巻物書庫','library_alexandria','棚の間を歩き、書名札を探す。','stacks'],
    ['library_scribes','写字室','library_rolls','筆と墨、書き直しの跡。','work'],
    ['library_translation','翻訳の間','library_alexandria','同じ文を、違う言葉で読む。','work'],
    ['library_mathematics','数学と天文の部屋','library_translation','図形と観測をめぐる対話。','study'],
    ['library_court','列柱の中庭','library_alexandria','水盤を囲み、ひと息つく。','court'],
    ['library_lecture','講義室','library_court','問いを持ち寄る、小さな講義。','lecture'],
    ['library_vault','保管室','library_court','書箱と受取書を照合する。','stacks']
  ];
  const report={maps:[],characters:[],records:[]};let ready=false;
  const recordData={
    library_rolls:[['巻物と書名札','巻物は外から本文の全体が見えません。この棚では書名札と控えを見比べます。札の文面や棚割りは創作です。'],['書物の流通','ローマ期のオクシュリュンコス文書には、書物の貸借・複写・入手に関する便りがあります。ここに同じ文書があったという設定ではなく、書物の流通を考える比較資料です。'],['保管と取り扱い','書物を読むことと、傷めずに戻すことは別の仕事です。棚、箱、灯明の配置は、このゲームの読書施設のために構成しています。']],
    library_scribes:[['写す手と確かめる目','この部屋では読み上げる人と写す人が組になって仕事をしています。人物、仕事の分担、書きかけの文は創作です。'],['巻物と冊子','古代末期の書物を、巻物だけで一律に描くことはできません。ここでは巻物と冊子を並べ、形の違いを読むための小道具にしています。'],['書き損じの練習板','いま書いた行を見直し、同じ語を二度写していないか確かめる。この練習文は古代文書の翻刻ではありません。']],
    library_translation:[['ギリシア語とエジプトの言葉','ギリシア語の文書文化とエジプトの長い筆記文化は重なり合っていました。この卓は言語間の違いを話し合う創作の場です。'],['翻訳の余白','意味が一つに決まらない語には、訳語の候補を残す。この文面・作業風景は創作で、特定の古代翻訳事業を復元していません。'],['読み手の違い','同じ文章でも、読者の経験によって気になる箇所は変わる。異なる訳を一方的に誤りとせず、根拠を尋ねるための学習場面です。']],
    library_mathematics:[['図を描く卓','ここにある図形は学習用の小道具です。アレクサンドリアの数学研究を想像する場所ですが、特定の学校や教室の発掘復元ではありません。'],['観測と計算','空を観察した記録と、その記録から導く説明を分けて考えます。器具の形・置き方・観測値は本作の創作です。'],['数を学ぶ人々','エウセビオス『教会史』7.32は、アレクサンドリア出身のアナトリオスが算術・幾何学・天文学に通じていたと伝えます。記録が残ることと、その教室や部屋が再現できることは同じではありません。']],
    library_court:[['光の入る中庭','列柱と開放空間は、読書や対話の場を描くために用いた建築的な着想です。この中庭の実在や図書館との接続を示す発掘資料があるわけではありません。'],['水盤と日陰','水盤、植栽、ベンチはゲーム内の休憩場所です。植えられた種類、給水経路、家具の配置は創作です。'],['別の時代を比べる','大図書館、セラペイオン、後期古代の読書活動を同じ一棟の歴史として描かないよう、資料の年代と場所を分けて読みます。']],
    library_lecture:[['聞く人の席','ひとりの話し手と、問いを返す聞き手。座席と講義内容は創作です。後の時代の講堂遺構を、そのまま3世紀の施設とはしていません。'],['異なる意見の控え','意見が一致しなくても、相手の言葉を正しく書き留められるでしょうか。これは本作の会話と記録のための課題です。'],['図書館の名と実像','王立図書館とセラペイオンに関わる蔵書は、区別して議論されます。規模、配置、消失の経緯には不確実性が残ります。']],
    library_vault:[['書箱を運ぶ','二世紀の書簡にはアレクサンドリアから船で書物の箱を届ける話が見えます。この部屋の箱・荷札は、その実物ではなく比較のための創作です。'],['受け取る前に','封があること、宛先があること、中身が控えに合うことは別々に確認します。この受取手順はゲームの依頼として構成しています。'],['残ったもの、失われたもの','箱が空でも、いつ誰が内容を移したのかは分かりません。空白を一つの劇的な物語だけで埋めないことが、資料を読む手掛かりになります。']]
  };
  function grid(kind){
    const rows=Array.from({length:11},(_,y)=>Array.from({length:16},(_,x)=>!x||x===15||!y||y===10?'#':'.'));
    rows[10][8]='v';
    if(kind==='work')for(let y=1;y<9;y++)if(y!==5&&y!==6)rows[y][8]='#';
    if(kind==='study')for(let x=2;x<14;x++)if(x<7||x>9)rows[4][x]='#';
    return rows.map(r=>r.join(''));
  }
  function furniture(z,x,y,type,label,extra={}){const f={id:z.id+'_object_'+x+'_'+y,x,y,type,label,...extra};z.furniture.push(f);return f;}
  function record(z,x,y,index,title,description,source=refs.books){
    const id=z.id+'_v13_record_'+index;
    const lore={id,title,description,cityId:'alexandria',place:z.title,period:'資料の年代を本文に表示／3世紀中葉を舞台にした創作施設',kind:'書庫の調査',sourceTitle:source.title,sourceUrl:source.url,evidence:scope,nextStep:'館内案内から、ほかの部屋への道を確かめられます。'};
    furniture(z,x,y,index%2?'desk':'shelf',title,{id,lore});report.records.push(id);
  }
  function furnish(z,kind){
    if(kind==='hall'){
      for(const [x,y]of [[2,4],[2,6],[13,3],[13,5]])furniture(z,x,y,'shelf','読むための巻物と冊子');
      for(const [x,y]of [[6,4],[9,4],[6,7],[9,7]]){furniture(z,x,y,'desk','閲覧の卓');furniture(z,x,y+1,'stool','読者の腰掛け');}
    }
    if(kind==='stacks')for(const x of [2,6,10,13])for(const y of [3,5,7])furniture(z,x,y,'shelf','巻物を収める木棚');
    if(kind==='hall'||kind==='court')for(const x of [4,11])for(const y of [3,6])furniture(z,x,y,'column','列柱');
    if(kind==='court'){furniture(z,8,4,'basin','中庭の水盤');furniture(z,2,6,'bench','日陰の腰掛け');furniture(z,13,6,'bench','日陰の腰掛け');}
    if(kind==='work')for(const [x,y]of [[3,4],[5,7],[11,4],[12,7]]){furniture(z,x,y,'table','作業の卓');furniture(z,x-1,y,'stool','小さな腰掛け');}
    if(kind==='study'){furniture(z,4,6,'table','図形の卓');furniture(z,11,6,'scrolls','観測を記す巻物');furniture(z,6,7,'stool','学習の腰掛け');}
    if(kind==='lecture')for(const x of [3,5,10,12])for(const y of [5,7])furniture(z,x,y,'stool','聞き手の席');
    for(const [x,y]of [[2,8],[13,8]])furniture(z,x,y,'lamp','壁際の灯明');
  }
  function connect(parent,child){
    const p=resolveGameZone(parent),c=resolveGameZone(child);
    const used=[...(p.furniture||[]),...(p.npcs||[]),...(p.districtDoors||[])];
    const at=p.libraryWing?[[2,1],[13,1],[13,7],[2,7]].map(([x,y])=>({x,y})).find(a=>!isBlockedTile(p,a.x,a.y)&&!used.some(b=>a.x===b.x&&a.y===b.y)):districtFindEntrance(p);
    if(!at)throw Error('No library doorway: '+parent);
    p.districtDoors||=[];p.districtDoors.push({...at,target:child,title:c.shortTitle,label:c.shortTitle+'へ進む'});
    c.exits.down={target:parent,...at};
  }
  function buildRooms(){
    const hall=INTERIOR_ZONES.library_alexandria;
    const kept=hall.furniture.filter(f=>f.lore); // original discovery IDs continue to exist
    for(const [id,title,parent,sub,kind]of rooms){
      const z=id===hall.id?hall:{id,indoor:true,interiorKind:'library',parentCity:'alexandria',cityNodeId:'alexandria',parentZone:parent,landmarks:[],npcs:[],furniture:[],exits:{},wildEncounters:[]};
      Object.assign(z,{title:'アレクサンドリア大図書館・'+title,shortTitle:title,sub:sub.replace(/。$/,''),hint:'館内を歩き、本と人々の話をたどろう。「館内案内」で行き先と依頼を確認できます。',historyNote:scope,badgeType:'大図書館',theme:'egypt',grid:grid(kind),libraryWing:true,libraryParent:parent});
      z.furniture=[];furnish(z,kind);
      if(id===hall.id){
        kept.forEach((f,i)=>{const [x,y]=[[3,2],[8,2],[12,2]][i];z.furniture.push({...f,x,y,lore:{...f.lore,evidence:scope,period:'古い宣教史・港湾史を読む比較資料'}});});
        hall.npcs=[];
      }else{recordData[id].forEach((r,i)=>{const at=[[3,2],[12,2],[10,8]][i];record(z,...at,i,...r,id==='library_mathematics'&&i===2?refs.letters:refs.books);});report.maps.push(id);}
      INTERIOR_ZONES[id]=z;
    }
    for(const [id,,parent]of rooms.slice(1))connect(parent,id);
    for(const d of OVERWORLD_ZONES.alexandria.specialDoors||[])if(d.target===hall.id){d.title='アレクサンドリア大図書館';d.label='大図書館に入る';}
    const questSpots=[['library_rolls',4,8,'書名札','書名札：「海辺の対話・下巻」。目録では箱十二とされている。'],['library_translation',11,8,'翻訳の控え','翻訳の控え：「海辺の対話・下巻」は筆写のため、保管室の箱七へ移した。'],['library_vault',12,8,'受取書','受取書：「箱七、海辺の対話・下巻、一巻。返却先は巻物書庫」。']];
    questSpots.forEach(([id,x,y,title,description],i)=>{const z=resolveGameZone(id);z.furniture=z.furniture.filter(f=>f.x!==x||f.y!==y);record(z,x,y,'quest_'+i,title,description+'（文書名・番号・文面はゲーム用の創作。）');});
  }
  const districtDefs=[
    ['v13_alex_bookmarket','alexandria','書物商の小路','書箱と紙束が行き交う小路','market',[
      ['書物を注文する','古代の文書には書物の複写や入手を相談する手紙があります。この小路の店構え、人物、在庫は創作です。'],['届いた書箱','港と書物の流通を結び付ける史料から着想した場面。ここに特定の書店街が発掘されたという表示ではありません。'],['読み継ぐための手入れ','巻物や冊子を広げ、傷みを調べる仕事場。道具と作業手順はゲームのための想像です。']]],
    ['v13_alex_serapeum','alexandria','セラペイオンの回廊','3世紀の神域と、のちの変化を分けて読む','sanctuary',[
      ['丘の上の神域','セラペイオンはプトレマイオス3世の時代に整えられ、ローマ期に再建されたセラピスの神域です。3世紀中葉の本編では、祭祀の続く神域として扱います。'],['のちの変化','391年の神殿破壊は、この物語より後の出来事です。後の時代の列柱の中庭の利用や変化を、3世紀の景観に持ち込まないようにします。'],['王立図書館とは別の場所','セラペイオンに関わる蔵書と王宮地区の図書館は区別が必要です。この地区から入るゲームの読書施設は、両者の実測復元ではありません。']]],
    ['v13_ctes_river','ctesiphon','ティグリスの荷揚げ場','船頭と荷運び人が行き交う河岸','river',[
      ['川と都市の位置','クテシフォンと対岸の都市を考える時、川の位置は重要です。ここは水際の日常を描く創作地区で、3世紀の岸線の測量復元ではありません。'],['荷を分ける場所','荷の重さだけでなく、持ち主と宛先を確かめる。荷札、貨物、受取の仕組みは物語用の構成です。'],['渡しを待つ日陰','河岸の往来を描く休憩場所。木陰や市場の配置は考古学的に確定した街区ではありません。']]],
    ['v13_thebes_west','thebes','テーベ西岸の道','川の向こう、古い神域を望む道','ruins',[
      ['東岸から西岸へ','ルクソールとカルナクのある東岸、西岸の墓域と葬祭神殿を区別します。この移動は距離を縮めた探索用の接続です。'],['長く残る建物','新王国以来の建築が、後代の景観の中に残ります。古い壁が見えることと、同じ祭祀が続くことは別の問題です。'],['道の途中の暮らし','この道の人物と荷物は3世紀中葉を舞台にした創作です。墓域を訪ねる人すべてを古代の神官として描いていません。']]],
    ['v13_fayum_gardens','fayum','水路沿いの果樹園','小橋と畑、作業小屋のある道','garden',[
      ['水を分ける','水路と盆地の生活を比べる地区です。水門、小橋、畑の境界はゲーム用の縮約で、実在する一区画の復元ではありません。'],['家と畑のあいだ','収穫、運搬、家の支度は別々の仕事です。ここではそれぞれに関わる架空の住民と話せます。'],['時代の異なる村を比べる','ファイユームの各遺跡は同時期・同じ規模の集落ではありません。出土資料の年代と、この創作の果樹園を区別して読みます。']]]
  ];
  function buildDistricts(){
    for(const [id,parent,title,sub,kind,records]of districtDefs){
      const out=OVERWORLD_ZONES[parent],rows=grid('hall').map(r=>r.replaceAll('#','R').split(''));
      if(kind==='river')for(let y=1;y<10;y++)for(let x=1;x<3;x++)rows[y][x]='~';
      if(kind==='garden')for(let x=1;x<15;x++)rows[4][x]=x===8?'=':'~';
      if(kind==='market')for(const x of [3,10])for(const y of [3,6]){rows[y][x]='#';rows[y][x+1]='#';}
      const z={...makeRegionZone(id,title,sub,rows.map(r=>r.join('')),out.theme),parentCity:parent,cityNodeId:parent,isDistrict:true,badgeType:'街のひと区画',hint:'人物に話しかけ、三つの調査地点を見つけよう。南の出口から戻れます。'};
      OVERWORLD_ZONES[id]=z;CITY_VISUAL_PROFILES[id]={...CITY_VISUAL_PROFILES[parent]};
      const source=parent==='alexandria'?(kind==='ruins'||kind==='sanctuary'?refs.serapeum:refs.books):parent==='thebes'?REGION_REFERENCES.thebes:parent==='fayum'?REGION_REFERENCES.fayum:{title:NODES[0].sourceTitle,url:NODES[0].sourceUrl};
      records.forEach(([t,d],i)=>{const [x,y]=[[4,2],[12,2],[12,8]][i];const key=id+'_record_'+i;regionRecord(z,key,x,y,t,d,source,'各資料の年代を区別／3世紀中葉を舞台にした創作探索地区');report.records.push(key);});
      z.detailProps=kind==='river'?[{kind:'boat',x:1.6,y:5,scale:.8},{kind:'rope',x:4,y:7,scale:.6},{kind:'crate',x:6,y:3,scale:.6}]:kind==='garden'?[{kind:'basket',x:5,y:7,scale:.7},{kind:'jar',x:10,y:6,scale:.6},{kind:'reedmat',x:3,y:6,scale:.7}]:kind==='sanctuary'?[{kind:'jar',x:6,y:3,scale:.7},{kind:'threshold',x:5,y:7,scale:.7},{kind:'basket',x:10,y:7,scale:.6}]:kind==='ruins'?[{kind:'columnbase',x:6,y:3,scale:.9},{kind:'stoneblock',x:9,y:7,scale:.8},{kind:'threshold',x:5,y:7,scale:.7}]:[{kind:'crate',x:6,y:3,scale:.7},{kind:'basket',x:12,y:6,scale:.6},{kind:'reedmat',x:5,y:8,scale:.7}];
      connect(parent,id);report.maps.push(id);
    }
  }
  // Fictional individuals with their own work, worries and reasons to talk.
  const people=[
    ['library_alexandria','sarapion','受付のサラピオン','sasanian_scholar','探している本があれば、一緒に控えを見ましょう。',[
      ['館内を案内してほしい。','巻物書庫は写字室へ、翻訳の間は数学の部屋へ続きます。中庭の奥には講義室と保管室があります。「館内案内」を開けば、途中の入口まで道を示せます。'],['困っていることはある？','「海辺の対話」の下巻が、目録の場所にないのです。書名札、翻訳の控え、受取書を比べたい。「館内案内・書庫の依頼」から引き受けてくれますか。']]],
    ['library_alexandria','theodora','読書に来たテオドラ','greek_philosopher','今日は読み終えるつもりでしたが、最初の頁に戻ってしまいました。',[
      ['気になるところがあった？','昨日はうなずいた文なのに、今日は引っかかる。自分の考えが変わったのか、読み落としたのか、確かめています。'],['隣に座ってもいい？','どうぞ。黙っていてもかまいません。あとで、一番気になった一行だけ教えてください。']]],
    ['library_rolls','didymos','棚係のディデュモス','pattig','その巻物は戻す前に札を外へ向けてください。助かります。',[
      ['場所を全部覚えている？','全部は無理です。覚えているつもりになる方が怖い。控えと札を、もう一度見ます。'],['下巻を探している。','書名札には箱十二とある。でも写字の依頼で動かしたはずだ。翻訳の間に控えがあるかもしれない。']]],
    ['library_rolls','demetria','書物を運ぶデメトリア','oasis_healer','重い巻物を上へ積むと、下の札が読めなくなるんです。',[
      ['荷を持とうか。','ありがとう。机までで十分。こちらの空いた場所へ、端をぶつけずに置いてください。'],['どの仕事が好き？','探していた人へ手渡す時です。読まずに返される本にも、次の読み手がいるといいですね。']]],
    ['library_scribes','petros','写字生ペトロス','alchemist_zosimos','同じ語を二度写した。さっきから、そこだけが目に入る。',[
      ['少し休もう。','うん。腕より目が疲れたらしい。中庭で遠くを見てから、もう一度読むよ。'],['誰かに読んでもらう？','頼もうかな。自分で書いた字は、頭の中の正しい文に見えてしまうんだ。']]],
    ['library_scribes','maria','墨を調えるマリア','oasis_healer','筆を強く押す前に、先を見てごらん。割れているよ。',[
      ['道具のせいだったんだ。','道具だけとも限らないけれどね。紙と墨と手の動き、ひとつずつ確かめよう。'],['仕事を覚えるには？','今日は短い一行を、読めるように書く。長く書くのは、その後でいい。']]],
    ['library_translation','isidoros','訳を比べるイシドロス','greek_philosopher','この語をどう訳すか、朝から二人で話している。',[
      ['まだ決まらない？','急いで決めれば簡単だ。でも、別の意味が消えてしまう。今日は候補を二つ残そうと思う。'],['書物の移動の控えは？','机の向こうだよ。筆写のために箱を替えた日、ここにも知らせが来た。']]],
    ['library_translation','tase','読み上げるタセ','oasis_healer','声に出すと、どこで息をつぐか迷う文があるね。',[
      ['一緒に読んでみよう。','ここで切ると、次の語が前の文につながらなくなる。少し長いけれど、続けてみようか。'],['違う言葉を学ぶのは難しい？','知っている言葉に似ている時ほど、早とちりするよ。聞き直すのを恥ずかしがらないようにしている。']]],
    ['library_mathematics','heron','図形を学ぶヘロン','sasanian_scholar','線を引き直したら、さっきの説明が通らなくなった。',[
      ['図が間違っていた？','それを調べている。見た目に頼っていたのかもしれない。少し大きく描いてみよう。'],['名前を聞いたことがある。','昔の学者と同じ名だね。私はまだ、今日の課題に困っているただの学び手だよ。']]],
    ['library_mathematics','dion','観測を記すディオン','alchemist_zosimos','見えなかった日は、空欄を残す。都合のよい数で埋めない。',[
      ['空欄では困らない？','困るよ。でも、見ていないものを書けば、あとで読む人がもっと困る。'],['今夜も見に行く？','雲を見てから決める。帰りが遅くなるので、家には先に知らせておこう。']]],
    ['library_court','helene','庭を世話するヘレネ','oasis_healer','水を撒いたばかりです。石の端は滑るから気をつけて。',[
      ['静かな場所だね。','昼には誰かが議論を始めるので、そうでもないよ。私は朝の、掃く音だけの時間が好き。'],['座っていてもいい？','もちろん。帰る時に、机の上の杯をこちらへ寄せてくれると助かる。']]],
    ['library_court','leon','旅の読者レオン','palmyra_noble','ここに来るまで、何を聞こうか考えていたのに、忘れてしまった。',[
      ['急がなくてもいい。','ありがとう。ひとつ思い出したら、そこから話すよ。君は何を探している？'],['故郷へ何を持ち帰る？','書き写せた文を少し。それと、ここで誰に助けられたか、忘れないようにしたい。']]],
    ['library_lecture','ammonios','問いを集めるアモニオス','pattig','話し手が来る前に、聞きたいことを集めている。',[
      ['初歩的な問いでも？','初歩的かどうかは、聞いてみないと分からない。短くても、皆が黙る問いはある。'],['答えが出なかったら？','誰が何を答え、何が残ったかを控えておく。次に来た人が、その先を考えられるから。']]],
    ['library_lecture','eudokia','席を整えるエウドキア','greek_philosopher','後ろの席からも声が聞こえるか、試してもらえる？',[
      ['ここから聞こえる？','よく聞こえる。机を少し寄せよう。姿が見えないと、話し始めるきっかけもつかみにくいからね。'],['今日の講義は？','同じ言葉でも意味が違う、という話。さっき席のことで行き違ったばかりなので、私にも身近な問題だよ。']]],
    ['library_vault','philoxenos','保管係フィロクセノス','pattig','箱を開く前に、宛先を読む。習慣にしておくと間違いが減る。',[
      ['下巻はここにある？','受取書と翻訳の控えが一致するなら、箱の番号を確かめてごらん。推測だけで持ち出さないでほしい。'],['一番忙しいのはいつ？','返却が重なった時だね。受け取る手より、控える手の方が遅いんだ。']]],
    ['library_vault','sara','封紐を直すサラ','oasis_healer','紐をきつく結びすぎた。ほどく人のことを考えないとね。',[
      ['切れば早いのでは？','そういう時もある。でも使えるものは残したい。少しだけ待って、端が見えてきた。'],['書物を読んでみたい？','ここで名前を見かけるうち、気になったものがある。今度、読書室で尋ねてみようと思う。']]],
    ['v13_alex_bookmarket','apollonios','書物商アポロニオス','palmyra_noble','探す本の名は分かるかい。最初の言葉だけでも手掛かりになる。',[
      ['題名を忘れてしまった。','覚えている話を聞かせて。題名が違って伝わることもあるから、急いで決めないようにしよう。'],['いつも本を読んでいる？','仕事の控えを読む時間の方が長いよ。店を閉めてから、やっと自分の本をひらく。']]],
    ['v13_alex_bookmarket','kleo','紙束を選ぶクレオ','oasis_healer','今日は練習用を探している。良いものを怖がって使えなくなるのも困るから。',[
      ['何を書くつもり？','遠くにいる姉への手紙。短くても、自分の言葉で書きたい。'],['伝えたいことは？','家の何でもない話かな。大きな知らせがないことも、知らせになると思う。']]],
    ['v13_alex_bookmarket','makarios','荷を届けるマカリオス','alchemist_zosimos','箱の数は合った。次は受取人の名前だ。',[
      ['図書館へ行くの？','その入口まで。中の部屋は受付で確かめるよ。大きくなったので、勝手に置くと探させてしまう。'],['重い荷は大変だね。','うん。今日は返り道の荷が少ないと聞いて、少し気が楽になった。']]],
    ['v13_alex_serapeum','dorotheos','柱廊を眺めるドロテオス','pattig','この神域の由来を話す人は多いけれど、話はそれぞれ違う。私は聞いた順に書き留めている。',[
      ['昔の姿が分かる？','王たちの時代の話も、再建の話も聞く。でも、目の前の柱と、聞いた話は分けておきたい。'],['長くここにいたの？','私は旅の途中だよ。住んでいた人の代わりに話すつもりはない。']]],
    ['v13_alex_serapeum','anna','回廊を通るアンナ','oasis_healer','家へ戻るところです。石の陰に落とし物がないか見ていました。',[
      ['何を探しているの？','小さな包み。見つからなければ、通った道をもう一度たどるつもり。'],['一緒に探そうか。','ありがとう。大きな石ばかり見ていたので、足元をもう一度見てみます。']]],
    ['v13_alex_serapeum','markos','道を掃くマルコス','palmyra_noble','見上げる人が多いので、足元は片づけておきたい。',[
      ['今も変わっていく場所なんだね。','そうだね。古い場所でも、人の用事は今日のものだ。'],['どこまで歩ける？','案内の道を使っておくれ。祭儀の場へ上がらなくても、眺められる場所はある。']]],
    ['v13_ctes_river','narseh','船頭ナルセー','palmyra_noble','荷を置く時は、船を押さえる人に声をかけてくれ。',[
      ['息を合わせるのが大切？','そう。言わなくても分かる、と思う時ほど失敗する。'],['遠くから来た人も乗る？','いろいろな言葉を聞くよ。行き先だけは何度でも確かめる。']]],
    ['v13_ctes_river','denag','籠を運ぶデーナグ','oasis_healer','二つ一緒に持つより、二度に分けた方が早かったね。',[
      ['私も持とうか。','それなら軽い方をお願い。重い方は底の持ち方に少し癖があるんだ。'],['帰ったら何をする？','まず座るよ。それから、今日渡せなかった品を帳面で確かめる。']]],
    ['v13_ctes_river','yohannan','荷札を書くヨハンナン','sasanian_scholar','同じ名の受取人が二人いた。家の場所も聞いておけばよかった。',[
      ['書き直すの？','追記する。前の控えを消すと、どう直したのか分からなくなるから。'],['一日じゅう書く仕事？','人の話を聞く方が長い日もある。書く前に分かっていないと、困るのは受け取る人だ。']]],
    ['v13_thebes_west','pamon','渡しを待つパモン','palmyra_noble','東岸へ戻るつもりだ。風が少し落ち着くのを待っている。',[
      ['向こうの神殿も見た？','東と西を行き来すると、距離の感じが変わるね。一枚の図だけでは忘れがちなことだ。'],['待つ間、話そう。','いいね。今日ここで一番気になったものは何だった？']]],
    ['v13_thebes_west','taesis','敷物を繕うタエシス','oasis_healer','端がほどけていた。荷を置く前に気づいてよかった。',[
      ['ずっと使っているの？','傷むたびに直しているよ。どこを直したか、家の人にはすぐ分かる。'],['私の外套もほつれている。','糸を引っ張らず、まず結び目を見よう。急ぐと穴が広がることがある。']]],
    ['v13_thebes_west','victor','道を記すウィクトル','sasanian_scholar','戻る時に迷わないよう、目印を控えている。',[
      ['遠くの山を目印に？','山だけでは道を取り違える。近くの分かれ道も一緒に覚えるよ。'],['地図を作っているの？','自分の旅の控えだよ。測った図ではないので、そのつもりで読んでほしい。']]],
    ['v13_fayum_gardens','horion','水路を見回るホリオン','pattig','水が来るのを待つだけでは、仕事は終わらないんだ。',[
      ['どこを見ているの？','岸が崩れていないか、通り道に物が落ちていないか。いつもの道ほど丁寧に見る。'],['手伝えることは？','あそこの籠を橋からどけてくれると助かる。人が通れるようにしておきたい。']]],
    ['v13_fayum_gardens','tapis','収穫籠を編むタピス','oasis_healer','持ち手は少し太くした。去年はそこから傷んだから。',[
      ['使う人に聞いたの？','そう。作った時にはよくても、使って初めて分かることがある。'],['今日は何個作る？','数だけを急がず、頼まれた分を丈夫に仕上げたい。']]],
    ['v13_fayum_gardens','paulos','小橋で休むパウロス','greek_philosopher','荷を届けて戻るところだ。橋を渡る前に、少しだけ休んでいる。',[
      ['疲れている？','思ったより暑くなったね。あと少しだからと、休まずに来てしまった。'],['旅人に道を教えてもらえる？','南へ戻れば元の街だ。迷ったら案内を開くと、小橋を通る道が分かるよ。']]],
    ['ctesiphon','v13_ardashir','旅支度のアルダシール','palmyra_noble','荷揚げ場まで行って、戻ったら出発する。',[
      ['河岸へはどう行く？','周辺案内の「ティグリスの荷揚げ場」を選ぶと歩けるよ。'],['何を待っている？','一緒に行く人の返事だ。荷物より、人数を先に確かめないとね。']]],
    ['alexandria','v13_athanasia','読書好きのアタナシア','greek_philosopher','大図書館へ行くなら、今日は中庭も歩いてみて。',[
      ['大きくなったの？','八つの区画を歩ける。私は写字室で話し込んで、講義室へ行きそびれた。'],['何を読んでいるの？','読み終えたところを、誰かに説明しようとしている。口にすると分からない所が見えてくるね。']]],
    ['thebes','v13_apion','渡しの案内人アピオン','pattig','西岸へも道を用意しているよ。帰り道を忘れずに。',[
      ['どこから行ける？','周辺案内で「テーベ西岸の道」を探してごらん。'],['何が見える？','古い神域を望む道と、そこで休む旅人たち。東岸と同じ場所だと思わず歩いてみて。']]],
    ['fayum','v13_thermouthis','果樹園帰りのテルムーティス','oasis_healer','小橋の向こうに知り合いがいる。まだ籠を編んでいるはず。',[
      ['果樹園へ行ってみたい。','周辺案内から「水路沿いの果樹園」を選べるよ。'],['何か持っていこうか。','話を聞く時間があれば十分。手は忙しくても、誰かと話したい日があるから。']]]
  ];
  function addPeople(){
    const counts={};for(const [zoneId,key,name,sprite,opening,topics]of people){
      const z=resolveGameZone(zoneId),id='v13_person_'+key,sceneId=id+'_scene',point=townsfolkFindPosition(z,counts[zoneId]||0);counts[zoneId]=(counts[zoneId]||0)+1;
      DIALOGUE_SCENES[sceneId]={opening,closing:'また会ったら、続きを聞かせて。',choices:topics.map(([label,reply],i)=>({id:'topic_'+i,label,reply,trust:1}))};
      const npc={id,name,sprite,role:'talk',...point,line:opening,voice:'Orus',dialogueSceneId:sceneId,townsfolk:true,
        townsfolkProfile:{id:sceneId,name,sprite,role:'会話のみの人物',period:'3世紀中葉を舞台にした創作人物',stance:'この土地で仕事をしたり、旅をしたりする人物です。',intro:'名前・人物像・職業・台詞・容貌は本作の創作です。同名の実在人物を再現したものではありません。',scope:z.libraryWing?scope:'個別の暮らしや街区の配置は創作です。土地の史料とは区別してください。',sources:z.libraryWing?[refs.books]:[]}};
      z.npcs.push(npc);report.characters.push({id,zoneId,sceneId,name});
    }
  }
  function quest(st=state){return st.libraryErrand||{accepted:false,completed:false};}
  const required=['library_rolls_v13_record_quest_0','library_translation_v13_record_quest_1','library_vault_v13_record_quest_2'];
  function canComplete(st=state){return required.every(id=>st.roomFinds.includes(id));}
  function actQuest(action){
    if(!getCurrentZone().libraryWing)return false;
    const q=state.libraryErrand||={accepted:false,completed:false};
    if(action==='accept')q.accepted=true;
    if(action==='complete'&&q.accepted&&!q.completed&&canComplete()){
      q.completed=true;state.wallet.aureus+=1;showToast('下巻の行方を照合した。アウレウス金貨＋1');
    }
    saveState();open();return true;
  }
  function nextDoor(destination){
    const start=state.zoneId;if(start===destination)return null;
    const queue=[[start,[]]],seen=new Set([start]);
    for(let i=0;i<queue.length;i++){
      const [id,path]=queue[i],z=resolveGameZone(id);if(!z)continue;
      const links=[...(z.districtDoors||[]).map(d=>({target:d.target,x:d.x,y:d.y})),...(z.libraryWing?[{target:z.libraryParent,x:8,y:10}]:[])];
      for(const link of links){if(seen.has(link.target)||!rooms.some(r=>r[0]===link.target))continue;const p=[...path,link];if(link.target===destination)return p[0];seen.add(link.target);queue.push([link.target,p]);}
    }return null;
  }
  function open(){
    const z=getCurrentZone();if(!z.libraryWing&&z.id!=='alexandria')return false;
    const q=quest(),have=required.filter(id=>state.roomFinds.includes(id)).length;
    document.getElementById('libraryGuideDocument').innerHTML=`<div class="libraryGuideHero"><img src="${studyImageFor('guide:'+(z.libraryWing?z.id:'library_alexandria'))||art}" alt="${escapeHTML((z.libraryWing?z.shortTitle:'総合閲覧室')+'の想像図')}"><div><p>3世紀のアレクサンドリアを舞台にした読書施設の想像図</p><h3>書物と人をたどる、八つの部屋。</h3><p>現在地：${escapeHTML(z.shortTitle||z.title)}</p></div></div><div class="libraryRoomList">${rooms.map(([id,title,parent,sub])=>`<button type="button" data-library-action="route" data-room="${id}" ${id===z.id?'disabled':''}><img class="libraryPlateThumbnail" src="${studyImageFor('guide:'+id)}" alt="" loading="lazy"><strong>${escapeHTML(title)}</strong><span>${id===z.id?'現在の部屋':escapeHTML(sub)}</span><small>${state.visitedZones.includes(id)?'訪問済み':'未訪問'}</small></button>`).join('')}</div><section class="libraryErrand"><p>書庫の依頼</p><h3>消えた下巻の行方</h3><p>${q.completed?'書名札・翻訳の控え・受取書が一致した。下巻は箱七に保管されていた。返却の手配も済み、サラピオンは安堵している。':'書名札は「箱十二」。けれど、そこに下巻がない。巻物書庫・翻訳の間・保管室の三つの書付を調べ、行方を照合しよう。'}</p><p>書付の確認 ${have} / 3</p>${q.completed?'<strong>依頼達成 · 報酬受取済み</strong>':!z.libraryWing?'<button type="button" data-library-action="route" data-room="library_alexandria">入館して書庫の依頼を確認</button>':!q.accepted?'<button type="button" data-library-action="accept">依頼を引き受ける</button>':`<button type="button" data-library-action="complete" ${canComplete()?'':'disabled'}>照合結果を届ける · 金貨1枚</button>`}<small>文書・依頼・謝礼は創作です。部屋の探索は依頼を受けなくてもできます。</small></section><details class="libraryHistory" data-reading-key="library-history"><summary>図書館の年代と、この施設の位置づけ</summary><p>${scope}「大図書館」は本作の施設名です。王立図書館の不確実な歴史を、図書館が3世紀まで同じ姿で存続したという物語には置き換えていません。セラペイオンの神殿破壊（391年）は、この物語より後の出来事です。</p><a href="${refs.books.url}" target="_blank" rel="noopener noreferrer">${refs.books.title}</a><br><a href="${refs.architecture.url}" target="_blank" rel="noopener noreferrer">${refs.architecture.title}</a></details>`;
    document.getElementById('campMenuModal').classList.add('hidden');openReader('library-guide');return true;
  }
  function route(id){
    if(!rooms.some(r=>r[0]===id))return false;
    if(state.zoneId==='alexandria'){
      const door=OVERWORLD_ZONES.alexandria.specialDoors.find(d=>d.target==='library_alexandria');if(!door)return false;
      closeReader(false);state.currentTab='field';walkTowardTile(door.x,door.y);return true;
    }
    if(!getCurrentZone().libraryWing)return false;
    const door=nextDoor(id);if(!door)return false;
    closeReader(false);document.getElementById('fieldDialogueBoxWrap').classList.add('hidden');
    showToast('まず「'+resolveGameZone(door.target).shortTitle+'」へ。次の入口は館内案内で確認できます。');walkTowardTile(door.x,door.y);return true;
  }
  function init(){
    if(ready)return;ready=true;buildRooms();buildDistricts();addPeople();
    const home=document.createElement('div');home.className='fixedDocumentStore';home.id='libraryGuideHome';
    const doc=document.createElement('article');doc.id='libraryGuideDocument';home.appendChild(doc);document.body.appendChild(home);
    READER_DOCUMENTS['library-guide']={id:doc.id,title:'大図書館 · 館内案内',reading:() => {
      const zone = getCurrentZone();
      return zone.libraryWing ? zone.id : 'library_alexandria';
    }};
    const button=document.createElement('button');button.id='libraryGuideBtn';button.type='button';button.dataset.libraryAction='open';button.textContent='大図書館 · 館内案内と書庫の依頼';button.classList.add('hidden');document.querySelector('.campNextActions')?.appendChild(button);
    const fieldButton=document.createElement('button');fieldButton.id='libraryFieldGuide';fieldButton.type='button';fieldButton.dataset.libraryAction='open';fieldButton.textContent='館内案内';fieldButton.setAttribute('aria-label','大図書館の部屋と依頼を見る');fieldButton.className='libraryFieldGuide hidden';document.getElementById('viewField').appendChild(fieldButton);
    const previous=renderFieldSidebars;renderFieldSidebars=function(){const r=previous.apply(this,arguments),z=getCurrentZone();button.classList.toggle('hidden',!z.libraryWing&&z.id!=='alexandria');fieldButton.classList.toggle('hidden',!z.libraryWing);return r;};
    const oldWayfinding=updateFieldWayfinding;updateFieldWayfinding=function(){const r=oldWayfinding.apply(this,arguments),z=getCurrentZone();if(z.libraryWing){const b=document.getElementById('fieldExitBtn');b.textContent=z.libraryParent==='alexandria'?'街へ戻る':'前の部屋へ';b.setAttribute('aria-label',b.textContent);}return r;};
    const previousNormalise=normaliseSave;normaliseSave=function(raw){const st=previousNormalise.apply(this,arguments);st.libraryErrand={accepted:raw.libraryErrand?.accepted===true,completed:raw.libraryErrand?.accepted===true&&raw.libraryErrand?.completed===true&&canComplete(st)};return st;};
    document.addEventListener('click',e=>{const b=e.target.closest('[data-library-action]');if(!b)return;e.preventDefault();const a=b.dataset.libraryAction;if(a==='open')open();else if(a==='route')route(b.dataset.room);else actQuest(a);});
  }
  return {init,rooms,report,required,open,route,nextDoor,actQuest,canComplete,art};
})();
/*mh-library-scroll-data*/
const LIBRARY_SCROLL_DATA = {"groups":{"epic":{"label":"叙事詩の棚","rolls":["iliad","odyssey","works","argonautica","phaenomena"]},"lyric":{"label":"抒情詩と短い詩の棚","rolls":["sappho","pindar","aetia","theocritus","posidippus"]},"drama":{"label":"悲劇と喜劇の棚","rolls":["persians","oedipus","medea","frogs","dyskolos"]},"history":{"label":"歴史の棚","rolls":["herodotus2","thucydides","manetho","diodorus1","appian"]},"philosophy":{"label":"哲学の棚","rolls":["phaedo","athpol","epictetus","philo","laertius"]},"translation":{"label":"翻訳された書の棚","rolls":["genesis","aristeas","sirach","suneye","nectanebo"]},"mathematics":{"label":"数学の棚","rolls":["elements","method","conics","pneumatica","arithmetica"]},"astronomy":{"label":"天文の棚","rolls":["aristarchus","measure","hipparchus","almagest","tetrabiblos"]},"christian":{"label":"キリスト教の書の棚","rolls":["john","thomas","irenaeus","stromata","principles"]},"grammar":{"label":"文法と校訂の書架","rolls":["zenodotus","pinakes","lexeis","hypomnemata","techne"]},"geography":{"label":"地理と旅の書架","rolls":["eratosthenes","strabo17","periplus","ptolemygeo","agatharchides"]},"medicine":{"label":"医学と自然の書架","rolls":["aphorisms","herophilus","materia","galen","plants"]},"egypt":{"label":"エジプトの神々と知恵の書架","rolls":["isis","chaeremon","poimandres","thoth","setne"]}},"rolls":{"iliad":{"g":"Ἰλιάς","i":"μῆνιν ἄειδε θεὰ Πηληϊάδεω Ἀχιλῆος","w":"Iliad","t":"ホメロス『イリアス』","p":"前8世紀ごろ成立","d":"トロイア戦争の終わり近く、アキレウスの怒りを歌う叙事詩。エジプトで見つかった文学のパピルスのなかで、ホメロス、とくに『イリアス』の写本はほかの作者を大きく引き離して多い。"},"odyssey":{"g":"Ὀδύσσεια","i":"ἄνδρα μοι ἔννεπε Μοῦσα πολύτροπον ὃς μάλα πολλά","w":"Odyssey","t":"ホメロス『オデュッセイア』","p":"前8〜7世紀ごろ成立","d":"トロイア陥落のあと、オデュッセウスが故郷イタケーへ帰り着くまでの十年を歌う。二つの叙事詩をそれぞれ二十四巻に分ける区分は、アレクサンドリアの学者に由来するとされることが多い。"},"works":{"g":"Ἔργα καὶ Ἡμέραι","i":"Μοῦσαι Πιερίηθεν ἀοιδῇσιν κλείουσαι","w":"Works and Days","t":"ヘシオドス『仕事と日』","p":"前700年ごろ","d":"弟ペルセスに語りかけて、正義と労働、農事の暦を説く教訓詩。パンドラの物語と、五つの種族の物語を含む。"},"argonautica":{"g":"Ἀργοναυτικά","i":"ἀρχόμενος σέο Φοῖβε παλαιγενέων κλέα φωτῶν","w":"Argonautica","t":"ロドスのアポロニオス『アルゴナウティカ』","p":"前3世紀","d":"金羊毛を求めるイアソンとアルゴー船の航海を四巻に歌う。作者はアレクサンドリアの図書館を預かった学者の一人と伝えられる。"},"phaenomena":{"g":"Φαινόμενα","i":"ἐκ Διὸς ἀρχώμεσθα τὸν οὐδέποτ᾽ ἄνδρες ἐῶμεν","w":"Aratus","t":"ソロイのアラトス『ファイノメナ（星辰譜）』","p":"前3世紀前半","d":"星座の並びと天気のしるしを六脚韻で述べた詩。古代に広く読まれ、ヒッパルコスが注解を書き、ラテン語にも繰り返し訳された。"},"sappho":{"g":"Σαπφοῦς μέλη","i":"ποικιλόθρον᾽ ἀθανάτ᾽ Ἀφρόδιτα","w":"Sappho","t":"サッフォーの歌","p":"前600年ごろ","d":"レスボス島の詩人の歌。アレクサンドリアの学者が巻に編んだが、中世には写本が伝わらなかった。いま読める詩行の多くは、エジプト出土のパピルスと後代の引用による。"},"pindar":{"g":"Ἐπίνικοι","i":"ἄριστον μὲν ὕδωρ ὁ δὲ χρυσὸς αἰθόμενον πῦρ","w":"Pindar","t":"ピンダロス『祝勝歌』","p":"前5世紀前半","d":"オリュンピアなど四つの競技祭の勝者をたたえる合唱歌。ピンダロスの作品を十七巻に分けたのは、ビュザンティオンのアリストファネスとされる。"},"aetia":{"g":"Αἴτια","i":"πολλάκι μοι Τελχῖνες ἐπιτρύζουσιν ἀοιδῇ","w":"Aetia (Callimachus)","t":"カリマコス『アイティア（縁起譚）』","p":"前3世紀","d":"祭りや習わしの由来を語る悲歌体の詩、四巻。キュレネ出身の作者はアレクサンドリアで活動した。断片でしか伝わらず、本文の多くはパピルスから復元された。書き出しの句にも補いがある。"},"theocritus":{"g":"Βουκολικά","i":"ἁδύ τι τὸ ψιθύρισμα καὶ ἁ πίτυς αἰπόλε τήνα","w":"Theocritus","t":"テオクリトス『牧歌』","p":"前3世紀前半","d":"牧人の歌くらべを描いて、牧歌という分野を開いた。シュラクサイの出身で、プトレマイオス2世をたたえる詩（第17歌）も残している。"},"posidippus":{"g":"Ἐπιγράμματα","w":"Milan Papyrus","t":"ポセイディッポスのエピグラム集","p":"前3世紀（写本は前3世紀末ごろ）","d":"ペラ出身の詩人の短い詩を、石、鳥占い、奉納といった主題ごとに並べた巻物。ミイラの覆い（カルトナージュ）に再利用されたパピルスから見つかり、2001年に公刊された。およそ百十篇、六百行ほどを含む。"},"persians":{"g":"Πέρσαι","i":"τάδε μὲν Περσῶν τῶν οἰχομένων","w":"The Persians","t":"アイスキュロス『ペルシア人』","p":"前472年上演","d":"サラミスの海戦の敗報がペルシアの宮廷に届く。現存する最古のギリシア悲劇で、同時代の出来事を題材にした点でも珍しい。"},"oedipus":{"g":"Οἰδίπους Τύραννος","i":"ὦ τέκνα Κάδμου τοῦ πάλαι νέα τροφή","w":"Oedipus Rex","t":"ソフォクレス『オイディプス王』","p":"前5世紀後半（上演年は不確か）","d":"テーバイの王が疫病の原因を探り、自分の素性にたどり着く。アリストテレス『詩学』が、悲劇の手本としてたびたび引く作品。"},"medea":{"g":"Μήδεια","i":"εἴθ᾽ ὤφελ᾽ Ἀργοῦς μὴ διαπτάσθαι σκάφος","w":"Medea (play)","t":"エウリピデス『メデイア』","p":"前431年上演","d":"イアソンに捨てられたコルキスの王女メデイアの復讐を描く。エウリピデスは、エジプト出土のパピルスでホメロスに次いでよく見つかる作者の一人である。"},"frogs":{"g":"Βάτραχοι","i":"εἴπω τι τῶν εἰωθότων ὦ δέσποτα","w":"The Frogs","t":"アリストファネス『蛙』","p":"前405年上演","d":"演劇の神ディオニュソスが冥界へ下り、アイスキュロスとエウリピデスの詩を秤にかける喜劇。詩人の優劣を論じる、最古級の文芸批評でもある。"},"dyskolos":{"g":"Δύσκολος","i":"τῆς Ἀττικῆς νομίζετ᾽ εἶναι τὸν τόπον","w":"Dyskolos","t":"メナンドロス『デュスコロス（気むずかし屋）』","p":"前316年上演","d":"人間嫌いの老人クネモンと、その娘に恋した若者の喜劇。メナンドロスの劇は中世に伝わらず、20世紀にエジプトのパピルスから戻ってきた。この劇をほぼ完全に伝えるのは、巻物ではなく3〜4世紀の冊子本である。"},"herodotus2":{"g":"Ἱστοριῶν β΄","i":"τελευτήσαντος δὲ Κύρου παρέλαβε τὴν βασιληίην Καμβύσης","w":"Histories (Herodotus)","t":"ヘロドトス『歴史』第2巻","p":"前5世紀後半","d":"第2巻はほぼ全体がエジプトの記述で、ナイルの増水、ミイラ作り、ピラミッドの伝承などを語る。著者自身の見聞と、神官から聞いた話が混じる。九巻への区分は後代のもの。"},"thucydides":{"g":"Ἱστορίαι","i":"Θουκυδίδης Ἀθηναῖος ξυνέγραψε τὸν πόλεμον τῶν Πελοποννησίων καὶ Ἀθηναίων","w":"History of the Peloponnesian War","t":"トゥキュディデス『戦史』","p":"前5世紀末","d":"アテナイとスパルタの戦争を、将軍として従軍した同時代人が記した。叙述は前411年の途中で途切れる。"},"manetho":{"g":"Αἰγυπτιακά","w":"Manetho","t":"マネトー『エジプト史（アイギュプティアカ）』","p":"前3世紀前半","d":"セベンニュトス出身のエジプト人神官が、ギリシア語で書いた自国の歴史、三巻。原本は失われ、ヨセフスの引用と、アフリカヌスやエウセビオスの年代記に残る王名表で知られる。王たちを三十の王朝に分ける区分はここに由来する。"},"diodorus1":{"g":"Βιβλιοθήκης ἱστορικῆς α΄","i":"τοῖς τὰς κοινὰς ἱστορίας πραγματευσαμένοις μεγάλας χάριτας ἀπονέμειν δίκαιον πάντας ἀνθρώπους","w":"Bibliotheca historica","t":"シケリアのディオドロス『歴史叢書』第1巻","p":"前1世紀","d":"全四十巻の世界史の第1巻はエジプトを扱う。著者は第180オリュンピア期（前60〜56年）にエジプトを訪れたと述べ、アブデラのヘカタイオスなど先行する書物にも多くを負っている。"},"appian":{"g":"Ῥωμαϊκά","w":"Appian","t":"アッピアノス『ローマ史』","p":"2世紀半ば","d":"アレクサンドリア出身の著者が、ローマの戦争を相手の民族や地域ごとにまとめた歴史。序文で、故郷で高い地位に就き、のちにローマで皇帝たちの前で弁護に立ったと自ら語る。"},"phaedo":{"g":"Φαίδων","i":"αὐτός ὦ Φαίδων παρεγένου Σωκράτει ἐκείνῃ τῇ ἡμέρᾳ","w":"Phaedo","t":"プラトン『パイドン』","p":"前4世紀前半","d":"処刑の日のソクラテスが、魂の不死について仲間と語り合う。ファイユームのグロブでは、ミイラの覆いから前3世紀の写本の断片が見つかっており、プラトンの写本として最古級である。"},"athpol":{"g":"Ἀθηναίων Πολιτεία","w":"Constitution of the Athenians (Aristotle)","t":"アリストテレス『アテナイ人の国制』","p":"前4世紀後半（写本は1世紀末〜2世紀初め）","d":"アテナイの国制の歴史と当時の仕組みを述べる。長く失われていたが、農場の会計簿の裏に書き写されたパピルスの巻物がエジプトで見つかり、1891年に公刊された。冒頭は欠けている。アリストテレス本人の作か、その学派の作かは議論がある。"},"epictetus":{"g":"Ἐγχειρίδιον","i":"τῶν ὄντων τὰ μέν ἐστιν ἐφ᾽ ἡμῖν τὰ δὲ οὐκ ἐφ᾽ ἡμῖν","w":"Enchiridion of Epictetus","t":"エピクテトス『提要（エンケイリディオン）』","p":"2世紀前半","d":"奴隷の身から解放されたストア派の哲学者の教えを、弟子のアッリアノスが短くまとめた手引き。自分の力の及ぶものと及ばないものを分けることから始まる。"},"philo":{"g":"Περὶ βίου θεωρητικοῦ","i":"Ἐσσαίων πέρι διαλεχθείς","w":"Therapeutae","t":"アレクサンドリアのフィロン『観想的生活について』","p":"1世紀前半","d":"アレクサンドリア近郊、マレオティス湖のほとりで、聖書の研究と祈りに暮らす「テラペウタイ」の共同体を描く。著者はアレクサンドリアのユダヤ人で、聖書をギリシア哲学の言葉で解釈した。"},"laertius":{"g":"Βίοι φιλοσόφων","w":"Lives and Opinions of Eminent Philosophers","t":"ディオゲネス・ラエルティオス『哲学者列伝』","p":"3世紀前半","d":"タレスからエピクロスまで、哲学者の生涯、逸話、学説を十巻に集めた書。エピクロスの手紙三通など、ほかでは失われた文書を引用して残している。著者その人については、ほとんど何もわからない。"},"genesis":{"g":"Γένεσις","i":"ἐν ἀρχῇ ἐποίησεν ὁ θεὸς τὸν οὐρανὸν καὶ τὴν γῆν","w":"Septuagint","t":"七十人訳聖書『創世記』","p":"前3世紀の翻訳","d":"ヘブライ語の律法（モーセ五書）のギリシア語訳は、前3世紀のアレクサンドリアで作られたと考えられている。「七十人訳」の名は、七十二人の訳者という伝承による。"},"aristeas":{"g":"Ἀριστέας Φιλοκράτει","i":"ἀξιολόγου διηγήσεως ὦ Φιλόκρατες","w":"Letter of Aristeas","t":"『アリステアスの手紙』","p":"前2世紀ごろ","d":"プトレマイオス2世が図書館のために律法の翻訳を命じ、エルサレムから招かれた七十二人がファロス島で訳し終えた、と語る。王の廷臣の手紙という体裁をとるが、後の時代のユダヤ人の作と考えられている。図書館を預かる人物としてファレロンのデメトリオスが登場する。"},"sirach":{"g":"Σοφία Ἰησοῦ υἱοῦ Σιράχ","i":"πολλῶν καὶ μεγάλων ἡμῖν διὰ τοῦ νόμου καὶ τῶν προφητῶν","w":"Sirach","t":"『シラ書』訳者の序文","p":"前2世紀後半","d":"著者の孫が、エウエルゲテス王の第38年（前132年）にエジプトへ来て、祖父のヘブライ語の書をギリシア語に訳したと記す。ヘブライ語で語られたことは、別の言葉に移すと同じ力を持たない、と訳者自身が断っている。"},"suneye":{"w":"Eye of Ra","t":"『太陽の眼の神話』ギリシア語訳","p":"2〜3世紀（ギリシア語訳の写本は3世紀）","d":"ヌビアへ去った女神テフヌトを、トト神が寓話を語り聞かせてエジプトへ連れ戻す。デモティック（民衆文字）で書かれたエジプト語の物語で、3世紀のパピルスにそのギリシア語訳が残る。エジプト語の文学がギリシア語に訳された、数少ない確かな例である。"},"nectanebo":{"w":"Nectanebo II","t":"『ネクタネボの夢』","p":"前2世紀の写本","d":"エジプト最後の土着の王ネクタネボが、夢で神々の会議を見る物語。メンフィスのセラペイオンに暮らしたアポロニオスという人物が書き写したギリシア語の断片で伝わり、近年、デモティックの原話の断片も確認された。"},"elements":{"g":"Στοιχεῖα","i":"σημεῖόν ἐστιν οὗ μέρος οὐθέν","w":"Euclid's Elements","t":"エウクレイデス『原論』","p":"前300年ごろ","d":"定義、公準、公理から出発して、幾何学と数論の命題を証明する十三巻の書。著者はプトレマイオス1世の時代にアレクサンドリアで教えたと伝えられる。"},"method":{"g":"Ἔφοδος","i":"Ἀρχιμήδης Ἐρατοσθένει εὖ πράττειν","w":"The Method of Mechanical Theorems","t":"アルキメデス『方法』","p":"前3世紀","d":"てこの釣り合いを使って面積や体積の見当をつける発見の手順を、アレクサンドリアのエラトステネスに宛てて説明した書簡。長く失われ、1906年に、祈祷書の下に消された文字（パリンプセスト）から読み取られた。"},"conics":{"g":"Κωνικά","i":"Ἀπολλώνιος Εὐδήμῳ χαίρειν","w":"Apollonius of Perga","t":"ペルゲのアポロニオス『円錐曲線論』","p":"前200年ごろ","d":"楕円、放物線、双曲線という名はこの書が定めた。全八巻のうち、ギリシア語で残るのは第4巻まで、第5〜7巻はアラビア語訳で伝わり、第8巻は失われた。序文によれば、著者はアレクサンドリアでこの研究に取りかかった。"},"pneumatica":{"g":"Πνευματικά","w":"Hero of Alexandria","t":"アレクサンドリアのヘロン『気体装置（プネウマティカ）』","p":"1世紀","d":"空気、水、蒸気の圧力で動く仕掛けを集めた書。蒸気で回る球、硬貨を入れると水が出る装置、火を焚くと開く神殿の扉などを記す。著者の年代は、別の著作にある62年の月食の記述から1世紀とされる。"},"arithmetica":{"g":"Ἀριθμητικά","i":"τὴν εὕρεσιν τῶν ἐν τοῖς ἀριθμοῖς προβλημάτων τιμιώτατέ μοι Διονύσιε","w":"Arithmetica","t":"ディオファントス『算術』","p":"3世紀ごろ（年代は不確か）","d":"数の問題を、未知数の記号を使って解く問題集。全十三巻のうち、ギリシア語で六巻、アラビア語訳で四巻が伝わる。アレクサンドリアの人とされるが年代は定まっておらず、アッダーの時代にこの書がすでにあったかどうかはわからない。"},"aristarchus":{"g":"Περὶ μεγεθῶν καὶ ἀποστημάτων","w":"On the Sizes and Distances (Aristarchus)","t":"サモスのアリスタルコス『太陽と月の大きさと距離について』","p":"前3世紀前半","d":"半月のときの角度から、太陽は月の18〜20倍遠いと幾何学で導く（実際は約390倍）。太陽を中心に地球が回るという彼の説は、この書ではなく、アルキメデス『砂粒を数える者』が伝える。"},"measure":{"g":"Περὶ τῆς ἀναμετρήσεως τῆς γῆς","w":"Eratosthenes","t":"エラトステネス『地球の測定について』","p":"前3世紀後半","d":"夏至の正午、シエネ（アスワン）では影ができず、アレクサンドリアでは影が円周の五十分の一の角度をなすことから、地球の周囲を二十五万スタディオンと見積もった。原著は失われ、手順はクレオメデスの要約で伝わる。"},"hipparchus":{"g":"Τῶν Ἀράτου καὶ Εὐδόξου Φαινομένων ἐξήγησις","w":"Hipparchus","t":"ヒッパルコス『アラトスとエウドクソスの「ファイノメナ」注解』","p":"前2世紀","d":"アラトスの詩が述べる星の位置を、自分の観測と比べて正した書。ヒッパルコスの著作で完全に残るのはこれだけである。歳差の発見など彼の主な業績は、プトレマイオスの『数学集成』を通じて知られる。"},"almagest":{"g":"Μαθηματικὴ Σύνταξις","w":"Almagest","t":"プトレマイオス『数学集成（アルマゲスト）』","p":"2世紀半ば","d":"地球を中心に、円の組み合わせで太陽、月、惑星の動きを計算する十三巻の天文学書。著者はアレクサンドリアで観測し、127年から141年までの自分の観測を記録している。「アルマゲスト」はアラビア語を経た後世の呼び名。"},"tetrabiblos":{"g":"Ἀποτελεσματικά","w":"Tetrabiblos","t":"プトレマイオス『テトラビブロス（四つの書）』","p":"2世紀半ば","d":"星の配置が気候や人の気質に及ぼす作用を論じる、占星術の書。著者は初めに、天体の位置の計算ほど確実な知識ではないと断っている。古代から近世まで、占星術の基本書として読まれた。"},"john":{"g":"Κατὰ Ἰωάννην","i":"ἐν ἀρχῇ ἦν ὁ λόγος καὶ ὁ λόγος ἦν πρὸς τὸν θεόν","w":"Rylands Library Papyrus P52","t":"『ヨハネによる福音書』","p":"1世紀末ごろ（エジプト出土の最古級の断片は2世紀）","d":"エジプトで見つかった小さな断片（ライランズ・パピルス457、P52）は、新約聖書の写本として最古級とされる。これは巻物ではなく冊子本（コデックス）の一葉で、初期のキリスト教徒は早くから冊子本を好んで用いた。この棚で巻物の形にしてあるのは、探索のための表現である。"},"thomas":{"w":"Gospel of Thomas","t":"『トマスによる福音書』ギリシア語断片","p":"3世紀の写本","d":"イエスの言葉を集めた書。オクシュリュンコスからギリシア語の断片が三つ出ており（P.Oxy. 1、654、655）、そのうち654は、土地の測量記録の巻物の裏に書かれている。全体は4世紀のコプト語訳（ナグ・ハマディ写本）で伝わる。"},"irenaeus":{"g":"Ἔλεγχος καὶ ἀνατροπή","w":"Against Heresies (Irenaeus)","t":"エイレナイオス『異端反駁』","p":"180年ごろ","d":"リヨンの司教が、ウァレンティノス派などの教えを紹介して批判した書。オクシュリュンコスからは200年ごろとされるギリシア語の巻物の断片（P.Oxy. 405）が出ており、書かれて間もなくエジプトで読まれていたことがわかる。ギリシア語の原文は大半が失われ、全体はラテン語訳で伝わる。"},"stromata":{"g":"Στρωματεῖς","w":"Stromata","t":"アレクサンドリアのクレメンス『ストロマテイス（綴織）』","p":"200年ごろ","d":"キリスト教の教えと、ギリシアの哲学や文学を突き合わせる覚え書き集。失われた多くの書物を引用している。第5巻では、エジプトの文字を、書簡用、神官用、聖刻の三つに分けて説明する。"},"principles":{"g":"Περὶ ἀρχῶν","w":"On the First Principles","t":"オリゲネス『諸原理について』","p":"220年代ごろ","d":"神、世界、魂、聖書の読み方を体系立てて論じた、キリスト教で最初期の試み。著者がアレクサンドリアで教えていた時期の作で、のちに彼はパレスチナのカイサリアへ移った。ギリシア語の原文は一部しか残らず、全体は4世紀末のルフィヌスのラテン語訳で伝わる。"},"zenodotus":{"g":"Διόρθωσις Ὁμήρου","w":"Zenodotus","t":"ゼノドトスのホメロス校訂本","p":"前3世紀前半","d":"エフェソスの出身で、図書館を最初に預かった学者とされる。複数の写本を比べてホメロスの本文を定め、疑わしい行の左に横線（オベロス）を付けた。校訂本そのものは残らず、後代の注記（スコリア）がその読みを伝える。"},"pinakes":{"g":"Πίνακες","w":"Pinakes","t":"カリマコス『ピナケス（書誌の表）』","p":"前3世紀","d":"「あらゆる分野で名を成した人々と、その著作の表」、全百二十巻。著者を分野ごとに分け、略伝、著作、書き出しの句、行数を記したとされる。図書館の蔵書をもとにした最初の大きな書誌で、断片しか残っていない。"},"lexeis":{"g":"Λέξεις","w":"Aristophanes of Byzantium","t":"ビュザンティオンのアリストファネス『語彙集（レクセイス）』","p":"前200年ごろ","d":"図書館を預かった学者の語彙研究で、古い語や方言の語を集めて説明した。詩の本文を整え、悲劇や喜劇に短い梗概を付けたことでも知られる。アクセント記号の考案も彼に帰されるが、確かな証拠は乏しい。"},"hypomnemata":{"g":"Ὑπομνήματα","w":"Aristarchus of Samothrace","t":"サモトラケのアリスタルコスの注解（ヒュポムネーマタ）","p":"前2世紀","d":"ホメロスの本文を一行ずつ検討した注解。校訂本の余白に記号を付け、その理由は別の巻物の注解に書いた。前145年ごろ、プトレマイオス8世のもとで学者たちが追われると、アレクサンドリアを去り、キュプロスで没したと伝えられる。"},"techne":{"g":"Τέχνη γραμματική","i":"γραμματική ἐστιν ἐμπειρία τῶν παρὰ ποιηταῖς τε καὶ συγγραφεῦσιν ὡς ἐπὶ τὸ πολὺ λεγομένων","w":"Art of Grammar","t":"ディオニュシオス・トラクス『文法術』","p":"前2世紀末〜前1世紀初め（現存の形の成立時期には議論がある）","d":"アリスタルコスの弟子の名で伝わる、ギリシア語文法の短い教科書。名詞、動詞など八つの品詞を立てる。書き出しにある文法の定義は彼のものと認められているが、品詞を論じる部分はもっと後に書かれたとする説がある。"},"eratosthenes":{"g":"Γεωγραφικά","w":"Eratosthenes","t":"エラトステネス『地理学（ゲオーグラフィカ）』","p":"前3世紀後半","d":"「地理学」という語を書名にした最初の書、三巻。緯線と経線にあたる線で、人の住む世界を区切って描こうとした。著者はキュレネの出身で、プトレマイオス3世に招かれて図書館を預かった。原著は失われ、ストラボンの引用と批判で内容が知られる。"},"strabo17":{"g":"Γεωγραφικῶν ιζ΄","w":"Geographica","t":"ストラボン『地理書』第17巻","p":"1世紀初め","d":"最後の巻はエジプトとリビアを扱う。著者は総督アエリウス・ガッルスに同行してナイルをさかのぼり、アレクサンドリアに長く滞在した。王宮の一部としてのムーセイオン、その散歩道とエクセドラ、学者たちの共同の食堂を記すのは、この巻の17.1.8である。"},"periplus":{"g":"Περίπλους τῆς Ἐρυθρᾶς θαλάσσης","i":"τῶν ἀποδεδειγμένων ὅρμων τῆς Ἐρυθρᾶς θαλάσσης","w":"Periplus of the Erythraean Sea","t":"『エリュトラー海案内記』","p":"1世紀半ば","d":"エジプトの紅海の港ミュオス・ホルモスとベレニケから、東アフリカ、アラビア、インドへ向かう航路と、港ごとの取引品を記す。著者は名を残していないが、エジプトに住み、ギリシア語を話す商人と考えられている。"},"ptolemygeo":{"g":"Γεωγραφικὴ ὑφήγησις","w":"Geography (Ptolemy)","t":"プトレマイオス『地理学』","p":"2世紀半ば","d":"球面を平面に描く図法を論じ、およそ八千の地点を経度と緯度で一覧にした、世界図を描くための手引き。経度の起点は、西の果ての「至福の島々」に置かれる。"},"agatharchides":{"g":"Περὶ τῆς Ἐρυθρᾶς θαλάσσης","w":"Agatharchides","t":"クニドスのアガタルキデス『エリュトラー海について』","p":"前2世紀","d":"紅海沿岸の民族と、ヌビアの金鉱で働かされる人々の過酷な労働を描く。著者はアレクサンドリアで活動した。原著は失われ、ディオドロスと、9世紀のフォティオスの抜粋で伝わる。"},"aphorisms":{"g":"Ἀφορισμοί","i":"ὁ βίος βραχύς ἡ δὲ τέχνη μακρή","w":"Hippocratic Corpus","t":"ヒッポクラテス『箴言』","p":"前5〜4世紀","d":"診断と養生の心得を短い文に並べた書。コス島のヒッポクラテスの名で伝わるおよそ六十篇の医学書（ヒッポクラテス集成）の一つで、集成はアレクサンドリアでまとめられたと考えられている。"},"herophilus":{"g":"Ἀνατομικά","w":"Herophilos","t":"ヘロフィロス『解剖について』","p":"前3世紀前半","d":"カルケドンの出身で、アレクサンドリアで人体の解剖を体系的に行った最初の医師とされる。脳を神経の中心とみて、神経と腱、動脈と静脈を区別し、脈拍を水時計で測った。著作はすべて失われ、ガレノスらの引用で知られる。"},"materia":{"g":"Περὶ ὕλης ἰατρικῆς","w":"De materia medica","t":"ディオスコリデス『薬物誌』","p":"1世紀半ば","d":"植物を中心に、動物、鉱物を含む薬の材料の見分け方と効能を記した五巻。キリキアのアナザルボス出身の著者は、各地を旅して自分で確かめたと序文に書く。千五百年にわたって薬物学の基本書であり続けた。"},"galen":{"g":"Περὶ τῶν ἰδίων βιβλίων","w":"Galen","t":"ガレノス『自著について』","p":"2世紀末","d":"ペルガモン出身の医師が、偽作と区別するために、自分の著作を分野ごとに挙げた目録。若いころアレクサンドリアで数年学んだ。192年のローマの火災で、倉に預けていた蔵書と自著の多くを失ったことも、別の著作で語っている。"},"plants":{"g":"Περὶ φυτῶν ἱστορία","w":"Historia Plantarum (Theophrastus book)","t":"テオフラストス『植物誌』","p":"前4世紀末","d":"アリストテレスの後継者が、植物を分類して記述した九巻。第4巻はエジプトの植物を扱い、パピルスについて、根は薪や道具に、茎は舟、帆、むしろ、綱、そして「書物」に用い、食べ物にもなると記す。"},"isis":{"g":"Περὶ Ἴσιδος καὶ Ὀσίριδος","i":"πάντα μέν ὦ Κλέα δεῖ τἀγαθὰ τοὺς νοῦν ἔχοντας αἰτεῖσθαι παρὰ τῶν θεῶν","w":"Moralia","t":"プルタルコス『イシスとオシリスについて』","p":"2世紀初め","d":"オシリスの死とイシスの探索の神話を、ギリシア語でもっとも詳しく伝える書。デルフォイの女性神官クレアに宛てて、神話を哲学的に読み解く。エジプト語の資料と合う点も多いが、ギリシア人の解釈を通した記述である。"},"chaeremon":{"g":"Αἰγυπτιακὴ ἱστορία","w":"Chaeremon of Alexandria","t":"カイレモン『エジプト史』","p":"1世紀","d":"アレクサンドリアで活動したエジプトの神官（聖なる書記）で、ストア派の哲学者。皇帝ネロの教師の一人とも伝えられる。聖刻文字（ヒエログリフ）を解説した書もあり、著作は失われたが、いくつかの文字の説明が後代の引用に残る。"},"poimandres":{"g":"Ποιμάνδρης","i":"ἐννοίας μοί ποτε γενομένης περὶ τῶν ὄντων","w":"Poimandres","t":"ヘルメス・トリスメギストス『ポイマンドレース』","p":"2〜3世紀ごろ","d":"エジプトの神トトと重ねられた「三倍偉大なヘルメス」の名で伝わる、ギリシア語の啓示の書の一つ。瞑想する語り手の前に「至高の知性」ポイマンドレースが現れ、世界と人間の成り立ちを見せる。"},"thoth":{"w":"Book of Thoth","t":"『トトの書』（デモティック）","p":"写本は1〜2世紀が中心","d":"「知を愛する者」と、トト神と考えられる師との対話。書記の技、聖なる文字、神殿の知識を論じる。ファイユームの神殿の町などから出た数十のデモティックの写本で知られ、2005年に初めてまとまった形で公刊された。"},"setne":{"w":"Khaemweset","t":"『セトネ・カエムワセトの物語』（デモティック）","p":"プトレマイオス朝〜ローマ期の写本","d":"ラメセス2世の王子カエムワセトを主人公とする物語群。第一の物語では、トト神が自ら書いた魔法の書を求めて、王子がメンフィスの墓に入る。デモティックで書かれ、第二の物語の写本はローマ期のものである。"},"timotheus":{"g":"Πέρσαι","w":"Timotheus of Miletus","t":"ティモテオス『ペルシア人』のパピルス","p":"前4世紀の写本","d":"ミレトスの詩人が、サラミスの海戦を歌った詩。メンフィスに近いアブシールの墓から1902年に見つかった巻物（ベルリン、P.Berol. 9875）は前4世紀に書かれ、ギリシア語の文学の写本として現存最古級である。詩行ごとに行を改めず、幅の広い欄に続けて書かれている。"},"hawara":{"g":"Ἰλιάδος β΄","i":"ἄλλοι μέν ῥα θεοί τε καὶ ἀνέρες ἱπποκορυσταί","w":"Homeric scholarship","t":"校訂記号のある『イリアス』第2巻","p":"2世紀の写本","d":"ファイユームのハワラの墓地で1888年に見つかった巻物（オックスフォード、ボドリアン図書館蔵）。大きく整った書体で『イリアス』第1・2巻の一部を伝え、余白にはアリスタルコス以来の校訂記号が書き込まれている。"},"timon":{"g":"Δειπνοσοφισταί","i":"πολλοὶ μὲν βόσκονται ἐν Αἰγύπτῳ πολυφύλῳ βιβλιακοὶ χαρακῖται ἀπείριτα δηριόωντες Μουσέων ἐν ταλάρῳ","q":1,"w":"Deipnosophistae","t":"アテナイオス『食卓の賢人たち』","p":"200年ごろ","d":"ナウクラティス出身の著者が、宴席の会話という形で膨大な書物を引用する。第1巻（22d）は、プリウスのティモンがムーセイオンの学者たちをからかった詩句を伝える。人の多いエジプトでは、書物に囲われた学者たちが大勢養われ、「ムーサたちの鳥籠」のなかで果てしなく言い争っている、というのである。開いた欄に見えるのはその詩句。"},"herodas":{"g":"Μιμίαμβοι","w":"Herodas","t":"ヘロンダス『ミミアンボイ』","p":"前3世紀（写本は1〜2世紀）","d":"町の暮らしを短い劇に仕立てた詩。1891年に公刊されたエジプト出土の巻物でよみがえった。第1歌では、老女がエジプトにある良いものを数え上げる。富、格闘場、権勢、穏やかな日々、名声、見世物、哲学者、黄金、若者、神なる姉弟の神域、良い王、そしてムーセイオン、葡萄酒。"},"theocritus15":{"g":"Συρακόσιαι ἢ Ἀδωνιάζουσαι","i":"ἔνδοι Πραξινόα","w":"Idyll XV","t":"テオクリトス『牧歌』第15歌「シュラクサイの女たち」","p":"前3世紀前半","d":"アレクサンドリアに住む二人の女が、人ごみの大通りを抜けて王宮へ行き、王妃アルシノエ2世が催すアドニス祭の飾りつけと歌を見物する。プトレマイオス2世の時代の都の雑踏を伝える、数少ない同時代の描写である。"},"chariton":{"g":"Τὰ περὶ Καλλιρόην","i":"Χαρίτων Ἀφροδισιεὺς Ἀθηναγόρου τοῦ ῥήτορος ὑπογραφεὺς πάθος ἐρωτικὸν ἐν Συρακούσαις γενόμενον διηγήσομαι","w":"Callirhoe (novel)","t":"カリトン『カリロエ』","p":"1世紀ごろ","d":"シュラクサイの娘カリロエと夫カイレアスが引き離され、再会するまでの恋愛小説。完全に残る古代ギリシアの小説としては最古とされる。エジプトからは2〜3世紀のパピルスの断片が出ており、当時この地で読まれていたことがわかる。"}}};
/*mh-library-scroll-data-end*/
/*mh-library-scrolls*/
// Papyrus rolls for the Library of Alexandria and the Mouseion (2026-12-07).
// MH_PAPYRUS builds the rolls, bookcases and reading tables for both scene builders: the furniture models
// of game.js and, in the engine, the bookcases ('S') and tables ('T') of the Mouseion halls. A builder hands
// over its own way of adding a four-cornered face: Q(a, b, c, d, colour, material, pointInside).
// The shapes follow what is known of ancient book storage in general (rolls laid flat in compartments with
// a title tag, the sillybos, hanging from the end); no shelving of the Alexandrian library survives.
window.MH_PAPYRUS = (() => {
  const PAP = ['#dcc79a', '#d3bb88', '#e3d2a8', '#cdb682', '#d8c292', '#c7ad78'];
  const END = ['#c9b282', '#bfa671', '#d2bf92', '#b9a06c', '#c5ae7c', '#b3995f'];
  const WOOD = '#6e4f33', WOOD2 = '#5a3f28', DARK = '#2a1e16', TAG = '#f0e7cf', INK = '#4a3a28', CORE = '#6b5330';
  function rnd(a) { return () => { let t = a += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function box(Q, cx, y, cz, w, h, d, col, mat) {
    const l = cx - w / 2, r = cx + w / 2, n = cz - d / 2, s = cz + d / 2, t = y + h, c = [cx, y + h / 2, cz];
    Q([l, t, s], [r, t, s], [r, t, n], [l, t, n], col, mat, c); Q([l, y, s], [r, y, s], [r, t, s], [l, t, s], col, mat, c);
    Q([r, y, n], [l, y, n], [l, t, n], [r, t, n], col, mat, c); Q([r, y, s], [r, y, n], [r, t, n], [r, t, s], col, mat, c);
    Q([l, y, n], [l, y, s], [l, t, s], [l, t, n], col, mat, c);
  }
  // Points of a ring of radius r around p, at right angles to the axis a (a unit vector, level or upright).
  function ring(p, a, r, n) {
    const up = Math.abs(a[1]) > .9, u = up ? [1, 0, 0] : [-a[2], 0, a[0]], v = up ? [0, 0, 1] : [0, 1, 0];
    return Array.from({length: n}, (_, k) => { const th = (k + .5) * 2 * Math.PI / n, c = Math.cos(th) * r, s = Math.sin(th) * r; return [p[0] + u[0] * c + v[0] * s, p[1] + u[1] * c + v[1] * s, p[2] + u[2] * c + v[2] * s]; });
  }
  const along = (p, a, t) => [p[0] + a[0] * t, p[1] + a[1] * t, p[2] + a[2] * t];
  function disc(Q, P, col, mat, inside) { for (let i = 1; i < P.length - 1; i += 2) Q(P[0], P[i], P[i + 1], P[Math.min(i + 2, P.length - 1)], col, mat, inside); }
  // A roll: p is the middle of the near end, a the direction of its axis. top: only the two faces on top (for rolls packed in a case).
  function roll(Q, p, a, len, r, col, o = {}) {
    const n = o.n || 6, mat = o.mat ?? 6, mid = along(p, a, len / 2), A = ring(p, a, r, n), B = ring(along(p, a, len), a, r, n), level = Math.abs(a[1]) < .5;
    for (let k = 0; k < n; k++) { if (o.top && level && Math.sin((k + 1) * 2 * Math.PI / n) < .5) continue; const j = (k + 1) % n; Q(A[k], A[j], B[j], B[k], col, mat, mid); }
    const end = o.end || col;
    if (o.cap0 !== false) { disc(Q, A, end, mat, mid); if (o.core !== false) disc(Q, ring(along(p, a, -.003), a, r * .5, n), CORE, mat, mid); }
    if (o.cap1) { disc(Q, B, end, mat, mid); if (o.core !== false) disc(Q, ring(along(p, a, len + .003), a, r * .5, n), CORE, mat, mid); }
  }
  // One open face of a bookcase: the middle of the face is (fx, fz) at floor height y0, (nx, nz) points out of it.
  function caseFace(Q, fx, y0, fz, nx, nz, w, h, seed) {
    const R = rnd(seed * 97 + 13), tx = -nz, tz = nx, back = [fx - nx, y0 + h / 2, fz - nz];
    const P = (s, y, out) => [fx + tx * s + nx * out, y, fz + tz * s + nz * out];
    const slab = (s0, s1, ya, yb, out, col, mat) => Q(P(s0, ya, out), P(s1, ya, out), P(s1, yb, out), P(s0, yb, out), col, mat, back);
    const bar = (s, y, ws, hs, col) => box(Q, fx + tx * s + nx * .03, y, fz + tz * s + nz * .03, Math.abs(tx) * ws + Math.abs(nx) * .06, hs, Math.abs(tz) * ws + Math.abs(nz) * .06, col, 5);
    const rows = h > 1.6 ? 4 : 3, bt = .035, y1 = y0 + .06, rh = (h - .1 - bt) / rows, bw = (w - bt * 3) / 2;
    slab(-w / 2 + bt, w / 2 - bt, y1, y0 + h - .04, .012, DARK, 5);
    for (let i = 0; i <= rows; i++) bar(0, y1 + i * rh, w, bt, WOOD2);
    for (const s of [-(w - bt) / 2, 0, (w - bt) / 2]) bar(s, y1, bt, rows * rh + bt, WOOD);
    const r = Math.min(bw / 8.6, (rh - bt) / 5.8), d = r * 2.06;
    for (let i = 0; i < rows; i++) for (const b of [-1, 1]) {
      if (R() < .05) continue;                                   // an empty compartment now and then
      const cx = b * (bw + bt) / 2, base = y1 + i * rh + bt, pick = R(), top = pick < .7 ? [-1, 0, 1] : pick < .85 ? [-1, 0] : pick < .95 ? [0, 1] : [];
      const layers = [[-1.5, -.5, .5, 1.5], top, top.length === 3 && R() < .35 ? [-.5, .5] : []];
      layers.forEach((layer, L) => layer.forEach(k => {
        const c = Math.floor(R() * PAP.length), s = cx + k * d, y = base + r + L * r * 1.74, out = .02 + R() * .03;
        roll(Q, P(s, y, out), [-nx, 0, -nz], .07, r, PAP[c], {top: true, end: END[c]});
        if (R() < .5) { const s0 = s + r * .05, s1 = s0 + .036, ya = y - r * .2 - .07, yb = y - r * .2; slab(s0, s1, ya, yb, .058, TAG, 6); slab(s0 + .006, s1 - .006, ya + .028, ya + .037, .0595, INK, 6); slab(s0 + .006, s1 - .012, ya + .044, ya + .052, .0595, INK, 6); }
      }));
    }
  }
  // What lies on a reading table whose top is at height y: an open roll with columns of writing, or a pile of rolls.
  function tableTop(Q, x, y, z, seed, open) {
    const R = rnd(seed * 131 + 7), c = Math.abs(seed) % PAP.length, col = PAP[c], under = [x, y - .3, z];
    if (open || seed % 3 !== 2) {
      const w = .4, d = .2, x0 = x - .08 - w / 2, yy = y + .012;
      Q([x0, yy, z - d / 2], [x0 + w, yy, z - d / 2], [x0 + w, yy, z + d / 2], [x0, yy, z + d / 2], col, 6, under);
      for (const e of [0, 1]) roll(Q, [x0 + e * w, y + .026, z - d / 2 - .004], [0, 0, 1], d + .008, .026, col, {cap1: true, end: END[c]});
      const cols = 3, cw = w * .22, gap = (w - .08 - cols * cw) / (cols - 1);
      for (let k = 0; k < cols; k++) for (let l = 0; l < 7; l++) {
        const lx = x0 + .04 + k * (cw + gap), lz = z - d / 2 + .026 + l * (d - .058) / 6, len = cw * (l === 6 && R() < .6 ? .55 : 1);
        Q([lx, yy + .003, lz], [lx + len, yy + .003, lz], [lx + len, yy + .003, lz + .006], [lx, yy + .003, lz + .006], INK, 6, under);
      }
      roll(Q, [x + .24, y + .028, z - .17], [0, 0, 1], .3, .028, PAP[(c + 2) % 6], {cap1: true, end: END[(c + 2) % 6]});
      if (R() < .6) roll(Q, [x + .305, y + .028, z - .13], [0, 0, 1], .27, .028, PAP[(c + 4) % 6], {cap1: true, end: END[(c + 4) % 6]});
      box(Q, x + .34, y, z + .23, .05, .035, .05, '#3b3028', 0); box(Q, x + .2, y, z + .25, .12, .006, .008, '#b79a5c', 5);
    } else {
      [[-.2, 0], [-.135, 0], [-.07, 0], [-.168, 1], [-.103, 1]].forEach(([dx, L], i) => roll(Q, [x + dx, y + .03 + L * .052, z - .2 + R() * .03], [0, 0, 1], .3 + R() * .06, .03, PAP[(c + i) % 6], {cap1: true, end: END[(c + i) % 6]}));
      box(Q, x + .2, y, z + .02, .2, .014, .13, WOOD2, 5); box(Q, x + .2, y + .014, z + .02, .17, .003, .1, '#3a3127', 5);   // a wax tablet
      box(Q, x + .3, y, z - .2, .05, .035, .05, '#3b3028', 0);
    }
  }
  // A capsa: a round box with upright rolls, their tags hanging over the rim.
  function capsa(Q, x, y, z, seed) {
    const R = rnd(seed * 71 + 5), rad = .17, h = .3, up = [0, 1, 0], hide = '#7b4a2b';
    roll(Q, [x, y, z], up, h, rad, hide, {n: 8, cap0: false, mat: 5});
    for (const t of [.05, h - .07]) roll(Q, [x, y + t, z], up, .028, rad + .006, '#55301c', {n: 8, cap0: false, mat: 5});
    disc(Q, ring([x, y + h - .05, z], up, rad * .94, 8), DARK, 5, [x, y, z]);
    [[0, 0], [.085, .01], [-.08, .03], [.02, .088], [-.03, -.086], [.07, -.07], [-.085, -.05]].forEach(([dx, dz], i) => {
      const c = Math.floor(R() * 6), top = h + .04 + R() * .07;
      roll(Q, [x + dx, y + top, z + dz], [0, -1, 0], .2, .04, PAP[c], {end: END[c]});
      if (i && R() < .6) { const ox = dx * 2.15, oz = dz * 2.15; Q([x + ox - .012, y + h - .07, z + oz], [x + ox + .012, y + h - .07, z + oz], [x + ox + .012, y + h + .005, z + oz], [x + ox - .012, y + h + .005, z + oz], TAG, 6, [x, y + h, z]); }
    });
  }
  // The furniture models of game.js: f.papyrus is 'rack', 'table', 'stand', 'capsa' or 'mark' (drawn by the engine).
  function furniture(quad, withMaterial, f, p) {
    const Q = (a, b, c, d, col, mat, inside) => {
      if (inside) {
        const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
        if ((uy * vz - uz * vy) * ((a[0] + c[0]) / 2 - inside[0]) + (uz * vx - ux * vz) * ((a[1] + c[1]) / 2 - inside[1]) + (ux * vy - uy * vx) * ((a[2] + c[2]) / 2 - inside[2]) < 0) { const t = b; b = d; d = t; }
      }
      withMaterial(mat, () => quad(a, b, c, d, col));
    };
    const x = f.x, z = f.y, seed = Math.round(f.x * 31 + f.y * 17) + String(f.id || '').length;
    if (f.papyrus === 'rack') {
      box(Q, x, .02, z, .86, 1.3, .38, WOOD, 5);
      caseFace(Q, x, .02, z + .19, 0, 1, .86, 1.3, seed); caseFace(Q, x, .02, z - .19, 0, -1, .86, 1.3, seed + 5);
      roll(Q, [x - .28, 1.35, z - .06], [1, 0, 0], .34, .03, PAP[seed % 6], {cap1: true, end: END[seed % 6]});
      roll(Q, [x - .05, 1.35, z + .05], [1, 0, 0], .3, .03, PAP[(seed + 3) % 6], {cap1: true, end: END[(seed + 3) % 6]});
    } else if (f.papyrus === 'table') {
      for (const a of [-.3, .3]) for (const b of [-.22, .22]) box(Q, x + a, .02, z + b, .06, .47, .06, '#72624a', 5);
      box(Q, x, .49, z, .84, .065, .65, '#9c8158', 5); tableTop(Q, x, .555, z, seed, true);
    } else if (f.papyrus === 'stand') {
      const stone = (p && p.stone) || '#cfc3ab';
      box(Q, x, .02, z, .7, .46, .46, stone, 4); box(Q, x, .48, z, .86, .06, .6, stone, 4); tableTop(Q, x, .54, z, seed, true);
    } else if (f.papyrus === 'capsa') capsa(Q, x, .02, z, seed);
    return true;
  }
  return {box, roll, caseFace, tableTop, capsa, furniture};
})();

// The rolls themselves: which shelf holds which rolls, what opening one shows and what it teaches.
const LIBRARY_SCROLLS = (() => {
  const D = LIBRARY_SCROLL_DATA, KIND = '巻物を読む';
  const NOTE = 'この巻物は、実在の著作を紹介する学習用の小道具です。題名と書き出しの句は伝存する本文にもとづきますが、この写本、棚の並び、書名札は創作で、3世紀半ばのアレクサンドリアにこの一巻があったことを示すものではありません。';
  // [zone, x, y, shelf]: bookcases whose rolls can be opened one by one. In the library the piece of furniture
  // already standing on that tile becomes the bookcase; in the Mouseion the bookcase is a wall tile ('S').
  const RACKS = [['library_alexandria', 2, 4, 'epic'], ['library_alexandria', 2, 6, 'lyric'], ['library_alexandria', 13, 3, 'drama'],
    ['library_rolls', 2, 3, 'history'], ['library_rolls', 6, 3, 'philosophy'], ['library_translation', 12, 7, 'translation'],
    ['library_mathematics', 4, 6, 'mathematics'], ['library_mathematics', 11, 6, 'astronomy'], ['library_vault', 2, 3, 'christian'],
    ['mouseion_stacks', 2, 4, 'grammar'], ['mouseion_stacks', 8, 6, 'geography'], ['mouseion_stacks', 12, 4, 'medicine'], ['mouseion_hall', 3, 1, 'egypt']];
  // [zone, x, y, roll]: a single roll lying open on a table.
  const OPEN = [['library_alexandria', 9, 4, 'chariton'], ['library_scribes', 3, 4, 'timotheus'], ['mouseion_scriptorium', 4, 3, 'hawara']];
  // [roll, tiles to try]: open rolls on stone tables along the walk of the Mouseion.
  const WALK = [['timon', [[5, 6], [6, 6]]], ['herodas', [[10, 6], [9, 6]]], ['theocritus15', [[8, 4], [9, 4]]]];
  const byLandmark = {};
  let ready = false, fromRack = null, baseOpen = null, doc = null;
  const el = id => document.getElementById(id);
  const isRead = id => state.readingHistory.includes('discovery:papyrus_' + id);
  // Greek as a bookhand of the Roman period writes it: capitals, no accents, lunate sigma; a book number gets a bar.
  const caps = s => s.normalize('NFD').replace(/[̀-ͯ᾽᾿'’.,;·]/g, '').toUpperCase().replace(/Σ/g, 'Ϲ').replace(/(\S)΄/g, '$1̅');
  function lines(s, n) { const t = caps(s).replace(/\s+/g, ''), out = []; for (let i = 0; i < t.length; i += n) out.push(t.slice(i, i + n)); return out; }
  function sheet(r) {
    const title = r.g ? `<b lang="grc">${escapeHTML(caps(r.g))}</b>` : '';
    const body = r.i ? lines(r.i, 15).map(l => `<span lang="grc">${escapeHTML(l)}</span>`).join('') : '';
    const cap = !r.g ? 'ギリシア語の題名が伝わらない書物です。' : r.q ? 'ギリシア語の題名と、本文に引かれた詩句。古代の巻物と同じように、大文字を語の切れ目なしに続けて書いています。' : r.i ? 'ギリシア語の題名と書き出し。古代の巻物と同じように、大文字を語の切れ目なしに続けて書いています。' : 'ギリシア語の題名。書き出しは伝わっていないか、ここでは示していません。';
    return `<figure class="papyrusOpen"><div class="papyrusSheet"><i class="papyrusRod"></i><div class="papyrusCol">${title}${body}${'<u></u>'.repeat(r.i ? 4 : 8)}</div><div class="papyrusCol papyrusColNext" aria-hidden="true">${'<u></u>'.repeat(11)}</div><i class="papyrusRod"></i></div><figcaption>${cap}</figcaption></figure>`;
  }
  function show(id, rack, from) {
    const r = D.rolls[id]; if (!r || !baseOpen) return false;
    const fresh = !isRead(id);
    if (typeof readerIsOpen === 'function' && readerIsOpen()) closeReader(false);
    baseOpen({id: 'papyrus_' + id, title: r.t, description: r.d, period: r.p, kind: KIND, place: (from && from.place) || getCurrentZone().title,
      sourceTitle: 'Wikipedia (EN): ' + r.w, sourceUrl: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(r.w.replace(/ /g, '_')), evidence: NOTE, reward: (from && from.reward) || '',
      nextStep: rack ? '閉じると棚に戻ります。ほかの巻物も開いてみましょう。' : 'ほかの巻物も探して、開いてみましょう。', newDiscovery: fresh, recorded: false});
    fromRack = rack || null;
    const diagram = el('discoveryDiagram'); diagram.innerHTML = sheet(r); diagram.classList.remove('hidden');
    el('discoveryStatus').textContent = fresh ? '初めて開いた巻物' : '前にも開いた巻物';
    el('discoveryJournalBtn')?.classList.add('hidden');
    // Keep the Greek roll in the diagram. Only remove the generic fallback
    // when this text has no illustration of its own.
    if(typeof landmarkGallery==='undefined'||!landmarkGallery.hasScene?.('papyrus_'+id)){
      if (typeof renderDiscoveryReconstruction === 'function') renderDiscoveryReconstruction({id: 'papyrus_none', title: '', kind: '会話から学ぶ文化と出来事'});
      el('discoveryReconstruction')?.classList.add('hidden');
    }
    if (fresh) {
      FIELD_RULES.addKnowledge(1, 0, null, false);
      const reward = el('discoveryReward'), mine = document.createElement('span'); mine.textContent = '初読 知識 +1 ／ 知識ポイント +1';
      if (from && from.reward) { const first = document.createElement('span'); first.textContent = from.reward; reward.replaceChildren(first, ' ／ ', mine); } else reward.replaceChildren(mine);
      reward.classList.remove('hidden'); saveState();
    }
    return true;
  }
  function openRack(gid) {
    const g = D.groups[gid]; if (!g || !doc) return false;
    const read = g.rolls.filter(isRead).length;
    doc.innerHTML = `<div class="papyrusRack"><p class="papyrusRackLead">書名札（シリュボス）を見て巻物を選ぶと、開いて読めます。</p><div class="papyrusRackShelf">${g.rolls.map(id => {
      const r = D.rolls[id], done = isRead(id);
      return `<button type="button" class="papyrusRoll${done ? ' isRead' : ''}" data-papyrus-open="${id}" data-papyrus-rack="${gid}"><i class="papyrusRollBody" aria-hidden="true"></i>${r.g ? `<span class="papyrusTag" lang="grc">${escapeHTML(caps(r.g))}</span>` : '<span></span>'}<strong>${escapeHTML(r.t)}</strong><small>${done ? '既読' : '未読'}</small></button>`;
    }).join('')}</div><p class="papyrusRackCount"><span>読んだ巻物</span> <b>${read} / ${g.rolls.length}</b></p><p class="papyrusRackNote">棚の巻物はどれも実在の著作です。巻物の形、書名札、棚の並びは探索のための創作です。</p></div>`;
    READER_DOCUMENTS['library-scrolls'].title = g.label;
    el('fieldDialogueBoxWrap')?.classList.add('hidden');
    openReader('library-scrolls');
    return true;
  }
  function furnish() {
    for (const id of LIBRARY_EXPANSION.rooms.map(r => r[0])) for (const f of resolveGameZone(id)?.furniture || []) if (f.type === 'shelf') f.papyrus = 'rack';
    const place = (zid, x, y, tile, type) => {
      const z = resolveGameZone(zid); if (!z) return null;
      let f = z.furniture.find(f => f.x === x && f.y === y); const wall = z.grid[y][x] === tile;
      if (!f && wall) { f = {id: z.id + '_papyrus_' + x + '_' + y, x, y}; z.furniture.push(f); }
      if (!f || f.lore) return null;
      f.type = type; f.papyrus = wall ? 'mark' : type === 'shelf' ? 'rack' : 'table'; return f;
    };
    for (const [zid, x, y, gid] of RACKS) { const f = D.groups[gid] && place(zid, x, y, 'S', 'shelf'); if (f) { f.label = D.groups[gid].label; f.scrollRack = gid; } }
    for (const [zid, x, y, id] of OPEN) { const f = D.rolls[id] && place(zid, x, y, 'T', 'scrolls'); if (f) { f.label = D.rolls[id].t; f.scrollId = id; } }
    const A = OVERWORLD_ZONES.alexandria_mouseion;
    if (A && typeof regionRecord === 'function') for (const [id, tiles] of WALK) {
      const r = D.rolls[id], at = tiles.find(([x, y]) => A.grid[y][x] === '.' && !A.landmarks.some(l => l.x === x && l.y === y) && !A.npcs.some(n => n.x === x && n.y === y));
      if (!r || !at) continue;
      const key = 'alexandria_mouseion_papyrus_' + id;
      regionRecord(A, key, at[0], at[1], r.t, r.d, {title: 'Wikipedia (EN): ' + r.w, url: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(r.w.replace(/ /g, '_'))}, r.p, 'detail', {propKind: 'papyrus_stand', detailScale: 1, monumentRecord: true, evidenceText: NOTE});
      byLandmark[key] = id;
    }
  }
  function hook() {
    baseOpen = openDiscoveryCard;
    openDiscoveryCard = function (data) {
      const id = data && byLandmark[data.id]; if (id) return show(id, null, data);
      el('discoveryJournalBtn')?.classList.remove('hidden'); fromRack = null;
      return baseOpen.apply(this, arguments);
    };
    const baseClose = closeDiscoveryCard;
    closeDiscoveryCard = function (restoreFocus) {
      const rack = fromRack; fromRack = null;
      const out = baseClose.apply(this, arguments);
      if (rack && restoreFocus !== false) openRack(rack);
      return out;
    };
    const baseTile = handleInteriorTile;
    handleInteriorTile = function (zone, x, y) {
      const f = zone && zone.indoor && (zone.furniture || []).find(f => f.x === x && f.y === y && (f.scrollRack || f.scrollId));
      if (!f) return baseTile.apply(this, arguments);
      if (typeof sfxSelect === 'function') sfxSelect();
      if (f.scrollRack) openRack(f.scrollRack); else show(f.scrollId);
      return true;
    };
    const basePoints = fieldGuidePoints;
    fieldGuidePoints = function (zone = getCurrentZone()) {
      const points = basePoints.apply(this, arguments);
      for (const f of zone.furniture || []) if (f.scrollRack || f.scrollId) {
        const ids = f.scrollRack ? D.groups[f.scrollRack].rolls : [f.scrollId];
        points.push({id: 'furniture:' + f.id, x: f.x, y: f.y, title: f.label, kind: 'record', done: ids.every(isRead), detail: f.scrollRack ? '巻物を開いて読む' : '開いた巻物を読む'});
      }
      return points;
    };
    document.addEventListener('click', e => { const b = e.target.closest('[data-papyrus-open]'); if (!b) return; e.preventDefault(); show(b.dataset.papyrusOpen, b.dataset.papyrusRack); });
  }
  const CSS = `
.papyrusOpen{margin:0}
.papyrusSheet{display:flex;align-items:stretch;justify-content:center;margin:0 auto;max-width:540px;filter:drop-shadow(0 6px 10px #0008)}
.papyrusRod{flex:0 0 24px;border-radius:12px/9px;background:linear-gradient(90deg,#8a6f40,#e6d4a6 36%,#cfb882 62%,#7b6134)}
.papyrusCol{flex:1 1 0;min-width:0;min-height:196px;padding:16px 14px 14px;display:flex;flex-direction:column;gap:3px;color:#2b2118;border-left:1px solid #b79f6c66;
 background-color:#dcc898;background-image:repeating-linear-gradient(0deg,#b99f6a26 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,#a98e5a2e 0 1px,transparent 1px 3px),linear-gradient(180deg,#e7d7ab,#d1ba85);
 font:600 15px/1.3 'New Athena Unicode','GFS Didot','Noto Serif',Georgia,'Times New Roman',serif;letter-spacing:.15em}
.papyrusCol b{margin-bottom:8px;font-weight:700;letter-spacing:.2em}
.papyrusCol span{white-space:nowrap;overflow:hidden}
.papyrusCol u{display:block;height:2px;margin:7px 0 6px;background:#3a2c1e4d;border-radius:1px;text-decoration:none}
.papyrusCol u:nth-of-type(3n){width:84%}
.papyrusCol u:last-child{width:44%}
.papyrusOpen figcaption{margin-top:11px;color:#b8ad92;font:400 12px/1.7 sans-serif;text-align:center}
.papyrusRack{padding:2px 0 10px}
.papyrusRackLead{margin:0 0 14px;color:#d4cab0;font:400 14px/1.7 sans-serif}
.papyrusRackShelf{display:grid;gap:0;padding:8px 12px;background:linear-gradient(180deg,#4b3523,#39271a);border:7px solid #2a1c12;box-shadow:inset 0 0 26px #000a}
.papyrusRoll{display:grid;grid-template-columns:92px minmax(0,auto) minmax(0,1fr) auto;align-items:center;gap:12px;width:100%;min-height:58px;padding:9px 8px;background:none;border:1px solid transparent;border-bottom:4px solid #24170e;color:#f0e7d2;text-align:left;cursor:pointer;font:inherit}
.papyrusRoll:last-child{border-bottom-color:transparent}
.papyrusRoll:hover,.papyrusRoll:focus-visible{background:#0000004d;border-color:#d9b96a;outline:none}
.papyrusRollBody{position:relative;display:block;height:30px;margin-right:8px;border-radius:5px 15px 15px 5px/5px 12px 12px 5px;background:linear-gradient(180deg,#f1e3b9,#dcc691 42%,#b99d63 86%,#8f7544);box-shadow:0 3px 5px #0009}
.papyrusRollBody::after{content:'';position:absolute;right:-7px;top:0;width:17px;height:100%;border-radius:50%;background:radial-gradient(ellipse at center,#6f5831 0 13%,#d2ba84 15% 30%,#a88c56 32% 44%,#d9c38f 46% 62%,#b0955d 64% 74%,#dcc793 76% 100%);box-shadow:0 0 0 1px #6f58317a}
.papyrusTag{position:relative;max-width:230px;padding:3px 9px;background:#efe6cc;color:#2b2118;box-shadow:0 1px 3px #0009;font:700 12px/1.35 'New Athena Unicode','GFS Didot','Noto Serif',Georgia,serif;letter-spacing:.13em}
.papyrusTag::before{content:'';position:absolute;left:-13px;top:50%;width:13px;height:1px;background:#d2bf90}
.papyrusRoll strong{font:500 15px/1.5 var(--serif,serif)}
.papyrusRoll small{font:400 12px/1 sans-serif;color:#e0c98a;white-space:nowrap}
.papyrusRoll.isRead small{color:#a9bd92}
.papyrusRoll.isRead .papyrusRollBody{filter:saturate(.75) brightness(.88)}
.papyrusRackCount{margin:14px 0 6px;color:#e3d7b7;font:400 14px/1.6 sans-serif}
.papyrusRackNote{margin:0;color:#aaa08a;font:400 12px/1.7 sans-serif}
@media (max-width:620px){.papyrusColNext{display:none}.papyrusRoll{grid-template-columns:54px minmax(0,1fr) auto}.papyrusRoll .papyrusTag{grid-column:2;justify-self:start;max-width:100%}.papyrusRoll strong{grid-column:2}.papyrusRoll small{grid-column:3;grid-row:1}.papyrusRollBody{grid-row:1/3}}
`;
  function init() {
    if (ready) return; ready = true;
    furnish();
    const style = document.createElement('style'); style.id = 'papyrusScrollStyle'; style.textContent = CSS; document.head.appendChild(style);
    const home = document.createElement('div'); home.className = 'fixedDocumentStore'; home.id = 'libraryScrollsHome';
    doc = document.createElement('article'); doc.id = 'libraryScrollsDocument'; home.appendChild(doc); document.body.appendChild(home);
    READER_DOCUMENTS['library-scrolls'] = {id: doc.id, title: '巻物の棚'};
    hook();
  }
  return {init, show, openRack, isRead, RACKS, OPEN, WALK, byLandmark};
})();
function initLibraryScrollsWorld() { LIBRARY_SCROLLS.init(); }
/*mh-library-scrolls-end*/
function initLibraryExpansionWorld(){LIBRARY_EXPANSION.init();}

