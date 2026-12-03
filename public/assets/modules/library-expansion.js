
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
function initLibraryExpansionWorld(){LIBRARY_EXPANSION.init();}

