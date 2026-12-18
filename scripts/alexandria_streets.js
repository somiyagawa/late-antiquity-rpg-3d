// Alexandria. The story keeps integer addresses. The street layer owns the
// continuous position, route fields, traffic and optional fictional jobs.
function mhStreetNetwork(zone){
  const rows=zone.grid,H=rows.length,W=rows[0].length,N=W*H;
  const road=new Uint8Array(N),queue=new Int32Array(N);
  for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k++)road[k]=+(rows[y][x]==='.');
  for(const p of [...zone.furniture,...zone.npcs])road[p.y*W+p.x]=0;
  const key=(x,y)=>Math.round(y)*W+Math.round(x);
  const open=(x,y)=>x>=-.49&&y>=-.49&&x<W-.51&&y<H-.51&&road[key(x,y)]===1;
  function nearest(x,y,field){
    x=Math.round(x);y=Math.round(y);
    for(let d=0;d<=40;d++)for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){
      if(Math.max(Math.abs(i),Math.abs(j))!==d)continue;
      const a=x+i,b=y+j;
      if(open(a,b)&&(!field||field[key(a,b)]>0))return {x:a,y:b};
    }
    return null;
  }
  const dirs=[-W,W,-1,1];
  function flood(p,limit=Infinity,dist=new Int32Array(N)){
    dist.fill(0);let end=1;
    const start=key(p.x,p.y);dist[start]=1;queue[0]=start;
    for(let i=0;i<end;i++){
      const n=queue[i],v=dist[n]+1;
      if(v>limit+1)break;
      for(let d=0;d<4;d++){
        const m=n+dirs[d];
        if(!road[m]||dist[m]||(d===2&&n%W===0)||(d===3&&m%W===0))continue;
        dist[m]=v;queue[end++]=m;
      }
    }
    return dist;
  }
  function path(field,p,cap=3000){
    let n=key(p.x,p.y),prev=0;const out=[];
    while(field[n]&&out.length<cap){
      out.push({x:n%W,y:Math.floor(n/W)});
      if(field[n]===1)break;
      const d=prev&&field[n+prev]===field[n]-1?prev:dirs.find(a=>field[n+a]===field[n]-1);
      if(!d)break;n+=d;prev=d;
    }
    return out;
  }
  function clear(x,y,r=.085){
    return open(x-r,y-r)&&open(x+r,y-r)&&open(x-r,y+r)&&open(x+r,y+r);
  }
  function sight(a,b){
    const count=Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)*4);
    for(let i=1;i<count;i++)if(!open(a.x+(b.x-a.x)*i/count,a.y+(b.y-a.y)*i/count))return false;
    return true;
  }
  // Small substeps keep running and steering out of buildings even at low fps.
  function slide(p,dx,dy,r=.085,extra=()=>true){
    const num=Math.ceil(Math.hypot(dx,dy)/.075);
    const x0=p.x,y0=p.y;
    for(let i=0;i<num;i++){
      const a=p.x+dx/num,b=p.y+dy/num;
      if(clear(a,p.y,r)&&extra(a,p.y))p.x=a;
      if(clear(p.x,b,r)&&extra(p.x,b))p.y=b;
    }
    return Math.hypot(p.x-x0,p.y-y0);
  }
  return {W,H,road,key,open,nearest,flood,path,clear,sight,slide};
}

const mhAlex=(()=>{
 const id='alexandria_polis',storeKey='mihr.alex.streets.1';
 const tr=(ja,en)=>document.documentElement.lang.startsWith('ja')?ja:en;
 const pt=(x,y,ja,en)=>({x,y,ja,en}),label=p=>tr(p.ja,p.en),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const square=pt(437,402,'カノーポス通り','Canopic Street'),books=pt(407,352,'書物商の角','Booksellers'),
 quay=pt(407,287,'大港の波止場','Great Harbour'),inn=pt(387,299,'港の居酒屋','Harbour tavern'),
 loom=pt(342,455,'織工の家','Weaver’s house'),glass=pt(432,304,'ガラス工房','Glass workshop'),
 west=pt(347,382,'ラコティス','Rhakotis'),hill=pt(447,422,'パネイオン','Paneion'),
 bakery=pt(475,397,'パン屋','Bakery'),tower=pt(402,22,'ファロス大灯台','Pharos'),temple=pt(322,467,'セラペイオン','Serapeion');
 const sites=[square,quay,tower,temple,west,books,glass,bakery,inn,loom,hill,pt(412,367,'ムセイオン','Mouseion')];
 const jobs=[
   {ja:'大港の急使',en:'Harbour express',desc:['書物商から巻物を受け取り、出航前に大港へ届ける。','Collect the scroll from the bookseller and reach the quay before departure.'],places:[books,quay],prize:35,pace:2.45},
   {ja:'消えた積荷',en:'Lost cargo',desc:['工房で積荷を回収。追っ手の視界を外れて6秒逃げ、居酒屋へ。','Collect the cargo at the glassworks. Stay out of sight for 6 seconds, then reach the tavern.'],places:[glass,inn],prize:65,pace:1.75},
   {ja:'大通りの荷車競走',en:'Avenue circuit',desc:['荷車でパン屋、パネイオン、ラコティスを回り、大通りに戻る。','Drive past the bakery, Paneion and Rhakotis, then return to the avenue.'],places:[bakery,hill,west,square],prize:90,pace:3.65}
 ];
 const keys=new Set(),pressed=new Map(),p={x:0,y:0};
 let net,city,active=false,cart=false,heading=0,velocity=0,last=0,clock=0,job=null,goal=null,field=null,route=[],guards=[],hunted=false,hidden=0,spotted=false;
 let refresh=0,jobTime=0,limit=0,index=0,stage=0,trailKey=-1,pursuit=0,huntMap,paused=false;
 let hud,bar,board,readout,arrow,status,atlas,profile={cash:0,best:[],paint:0},toast='',until=0,latestYaw=0,traffic=[],motion=0;
 try{const s=JSON.parse(localStorage.getItem(storeKey));profile=readProfile(s)||profile}catch{}
 const save=()=>{try{localStorage.setItem(storeKey,JSON.stringify(profile))}catch{}};
 const usable=()=>state.zoneId===id&&mhWalkView.active();
 function note(s,t=4){toast=s;until=clock+t}
 function beep(win=false){
   if(!state.soundEnabled)return;
   try{if(win&&typeof sfxSelect==='function')sfxSelect();else sfxStep()}catch{}
 }
 // Generated hoof transients and an axle knock. The game's sound switch
 // controls these and the short warning pulse. Nothing plays on a timer.
 let beat=0,pulse=0;
 function hoof(){
   if(!state.soundEnabled)return;
   const ac=ensureAudio();if(!ac)return;
   const strike=(offset,freq,volume,decay)=>{
     const osc=ac.createOscillator(),g=ac.createGain(),at=ac.currentTime+offset;
     osc.type='triangle';osc.frequency.setValueAtTime(freq,at);
     osc.frequency.exponentialRampToValueAtTime(freq*.37,at+decay);
     g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(volume,at+.002);
     g.gain.exponentialRampToValueAtTime(.0001,at+decay);
     osc.connect(g);g.connect(ac.destination);osc.start(at);osc.stop(at+decay+.005);
   };
   strike(0,beat%2?320:244,.066,.075);strike(.038,505,.025,.048);
   if(++beat%4===0)strike(.011,134,.047,.115);
 }
 // The city is rebuilt from the current mesh and collision map. Only keep
 // enough information to replan the trip on the corrected street network.
 function readProfile(raw){
   if(!Number.isSafeInteger(raw?.cash)||raw.cash<0||!Array.isArray(raw.best))return null;
   return {cash:raw.cash,paint:Number.isInteger(raw.paint)&&raw.paint>=0&&raw.paint<4?raw.paint:0,
     best:raw.best.slice(0,jobs.length).map(n=>Number.isFinite(n)&&n>0&&n<=86400?n:null)};
 }
 function readTrip(raw){
   const point=s=>Number.isFinite(s?.x)&&Number.isFinite(s.y)&&s.x>=0&&s.x<870&&s.y>=0&&s.y<585?{x:s.x,y:s.y}:null;
   const at=point(raw);
   if(!at||!Number.isFinite(raw.heading))return null;
   const a={...at,cart:raw.cart===true,heading:Math.atan2(Math.sin(raw.heading),Math.cos(raw.heading))};
   if(raw.job==null){
     a.pin=point(raw.pin);
     if(a.pin&&Number.isInteger(raw.pin.site)&&sites[raw.pin.site])a.pin.site=raw.pin.site;
     return a;
   }
   if(!Number.isInteger(raw.job)||!jobs[raw.job]||!Number.isInteger(raw.stage)||
     !jobs[raw.job].places[raw.stage]||!Number.isInteger(raw.limit)||raw.limit<1||raw.limit>86400||
     !Number.isFinite(raw.time)||raw.time<0||raw.time>=raw.limit)return a;
   Object.assign(a,{job:raw.job,stage:raw.stage,limit:raw.limit,time:raw.time});
   if(a.job===1&&a.stage===1&&raw.hunted===true){
     a.hunted=true;a.hidden=Number.isFinite(raw.hidden)?Math.max(0,Math.min(6,raw.hidden)):0;
     a.guards=Array.isArray(raw.guards)?raw.guards.slice(0,3).flatMap(g=>{
       const q=point(g);return q?[{...q,alert:Number.isFinite(g.alert)?Math.max(0,Math.min(3,g.alert)):0}]:[];
     }):[];
   }
   return a;
 }
 function trip(){
   if(!active)return null;
   const data={x:p.x,y:p.y,heading,cart};
   if(job){
     Object.assign(data,{job:index,stage,time:jobTime,limit});
     if(hunted)Object.assign(data,{hunted,hidden,guards:guards.map(({x,y,alert})=>({x,y,alert}))});
   }else if(goal)data.pin={x:goal.x,y:goal.y,site:sites.findIndex(q=>q.en===goal.en)};
   return data;
 }
 function restoreTrip(s){
   if(!s)return false;
   const same=Math.round(s.x)===state.px&&Math.round(s.y)===state.py;
   if(same&&net.clear(s.x,s.y)){p.x=s.x;p.y=s.y}
   if(!net.open(p.x,p.y)){
     const near=net.nearest(p.x,p.y);if(!near)return false;
     Object.assign(p,near);state.px=p.x;state.py=p.y;
   }
   heading=s.heading;velocity=0;
   if(s.cart||s.job===2){
     const h=[heading,0,Math.PI,Math.PI/2,-Math.PI/2].find(h=>fits(p.x,p.y,h));
     if(h!==undefined){cart=true;heading=h}
     else if(s.job===2){
       note(tr('荷車を置ける道で競走を再開してください','Restart the race on a wider street'));return true;
     }
   }
   if(s.job!=null){
     index=s.job;job=jobs[index];stage=s.stage;jobTime=s.time;limit=s.limit;
     if(s.hunted){
       guards=same?s.guards.filter(g=>net.open(g.x,g.y)).map(g=>({...g,route:[]})):[];
       if(!guards.length)evade();
       else{hunted=true;pursuit=0;spotted=false;hidden=s.hidden}
     }else target(job.places[stage]);
   }else if(s.pin)target(sites[s.pin.site]||pt(s.pin.x,s.pin.y,'指定地点','Waypoint'));
   return true;
 }
 function reset(){job=null;field=goal=null;route=[];guards=[];hunted=spotted=false;hidden=0;trailKey=-1}
 function stop(){keys.clear();pressed.clear();velocity=0;mhWalkView.manual(false)}
 function enter(z,yaw){
   active=true;last=performance.now();p.x=state.px;p.y=state.py;
   heading=Math.PI-yaw;motion=0;refresh=0;
   if(z!==city||net?.rows!==z.grid){city=z;net=mhStreetNetwork(z);net.rows=z.grid;traffic=makeTraffic()}
   if(!restoreTrip(mhPersist.unpack())&&state.px===437&&state.py===402)state.pDir='left';
   if(!hud)mount();
   hud.hidden=false;document.getElementById('viewField').classList.add('polis3d');
 }
 function leave(keep=true){
   if(!active)return;
   if(keep)mhPersist.park(trip());
   dirty=false;until=0;stamp=0;stop();reset();cart=false;active=false;
   if(board?.open)board.close();
   hud.hidden=true;document.getElementById('viewField').classList.remove('polis3d','polisJob');
 }
 function pathRefresh(){
   if(!field)return;
   const k=net.key(p.x,p.y);
   if(k!==trailKey){route=net.path(field,p);trailKey=k}
 }
 function target(q){
   const a=net.nearest(q.x,q.y,net.flood(p));
   if(!a){reset();note(tr('そこまで通れる道がありません','No open street to this point'));return false}
   goal={...q,...a};field=net.flood(goal);trailKey=-1;pathRefresh();return true;
 }
 function finish(won){
   if(won){
     if(state.soundEnabled)playNotes([330,495,660,825],.09,.32);
     const time=+jobTime.toFixed(1);
     profile.best[index]=Math.min(profile.best[index]||Infinity,time);
     profile.cash+=job.prize;save();beep(true);
     note(label(job)+'  ·  '+tr('達成','Complete')+'  +'+job.prize+' ◈  /  '+time+'s  ·  '+tr('最速 ','Best ')+profile.best[index]+'s',7);
   }else note(tr('依頼失敗　J で再挑戦','Job failed · J to retry'),5);
   reset();
 }
 function begin(i){
   reset();stop();index=i;stage=0;job=jobs[i];jobTime=0;until=0;
   if(i===2&&!cart)toggleCart();
   if(!cart&&i===2){reset();return}

   let meters=0,from=p;
   for(const q of job.places){
     const f=net.flood(from),next=net.nearest(q.x,q.y,f);
     if(!next){reset();return}
     meters+=f[net.key(next.x,next.y)]-1;from=next;
   }
   limit=Math.ceil(meters/job.pace)+(i===1?48:23);
   target(job.places[0]);beep(true);
 }
 function evade(){
   hunted=true;hidden=0;spotted=true;pursuit=0;field=goal=null;route=[];
   const f=net.flood(p,16);
   for(const [dx,dy] of [[-6,0],[6,0],[0,7]]){
     let u=net.nearest(p.x+dx,p.y+dy,f);
     if(!u||dist(u,p)<3||guards.some(g=>dist(g,u)<2))continue;
     guards.push({...u,route:[],alert:3});
   }
   if(!guards.length){for(let n=0;n<f.length;n++)if(f[n]===8){guards.push({x:n%net.W,y:Math.floor(n/net.W),route:[],alert:3});break}}
   note(tr('積荷を回収！ 角を曲がって追っ手をまけ','Cargo secured! Break line of sight'),2);
 }
 function chase(dt){
   pursuit-=dt;spotted=false;
   const update=pursuit<=0;
   if(update){huntMap=net.flood(p,32,huntMap);pursuit=.42}
   for(const g of guards){
     const d=dist(g,p),seen=d<13&&net.sight(g,p);
     if(seen){spotted=true;g.alert=2.3}else g.alert-=dt;
     if(update&&g.alert>0)g.route=net.path(huntMap,g,32).slice(1);
     const aim=g.route[0]||(seen?p:null);
     if(aim){
       const length=dist(g,aim),k=Math.min(1,dt*(cart?5.4:3.6)/Math.max(.01,length));
       net.slide(g,(aim.x-g.x)*k,(aim.y-g.y)*k);
       if(length<.16)g.route.shift();
     }
     if(dist(p,g)<.53&&net.sight(p,g)){finish(false);return}
   }
   if(spotted&&state.soundEnabled&&clock>=pulse){
     playPluckedNote(110,0,.155,.04);playPluckedNote(147,.15,.12,.027);pulse=clock+1.2;
   }
   hidden=spotted?0:hidden+dt;
   if(hidden>=6){hunted=false;guards=[];target(job.places[1]);note(tr('追跡を振り切った！ 居酒屋へ','You lost them! Reach the tavern'),3)}
 }
 function progress(dt){
   if(job){jobTime+=dt;if(jobTime>=limit){finish(false);return}}
   if(hunted){chase(dt);return}
   if(!goal)return;
   pathRefresh();
   if(dist(p,goal)>(cart?1.5:1.18)||!net.sight(p,goal))return;
   if(!job){note(tr('到着　','Arrived · ')+label(goal));reset();return}
   if(++stage===job.places.length){finish(true);return}
   beep(true);
   if(index===1)evade();else{note(index===0?tr('巻物を受け取った','Scroll collected'):tr('関門通過','Checkpoint'),1.5);target(job.places[stage])}
 }
 function toggleCart(){
   if(cart&&job===jobs[2]){note(tr('競走中は荷車が必要です','Stay on the cart during the race'));return}
   stop();heading=Math.PI-latestYaw;
   if(!cart){
     const fit=[0,Math.PI/2,-Math.PI/2,Math.PI].find(a=>fits(p.x,p.y,heading+a));
     if(fit===undefined){note(tr('もう少し広い所で荷車を呼んでください','Find a wider space for your cart'));return}
     heading+=fit;
   }
   cart=!cart;beep(true);note(cart?tr('荷車　W 加速　S 制動・後退　A D 操舵','Cart · W accelerate · S brake / reverse · A D steer'):tr('荷車から降りた','On foot'),3);
 }
 const fits=(x,y,h)=>net.clear(x,y,.185)&&net.clear(x+Math.sin(h)*.46,y+Math.cos(h)*.46,.14)&&net.clear(x+Math.sin(h)*.76,y+Math.cos(h)*.76,.09);
 function makeTraffic(){
   const list=[];
   for(const y of [402,422,382,352,302,287,442,467,327,417,397]){
     for(let x=3;x<net.W-3;x++){
       if(!net.open(x,y))continue;let x0=x;
       while(x<net.W&&net.open(x,y))x++;
       if(x-x0<18)continue;
       const n=Math.ceil((x-x0)/34);
       for(let j=0;j<n;j++){
         const left=x0+2+(x-x0-4)*j/n,right=left+(x-x0-4)/n;
         list.push({left,right,x:left+(right-left)*((j*.61+y*.17)%1),y:y+.16,h:Math.PI/2,s:1,roll:0});
       }
     }
   }
   return list;
 }
 function onRoad(dt){
   const near=[];
   for(const v of traffic){
     const d=dist(v,p);if(d>24)continue;
     const yieldNow=d<1.7&&(p.x-v.x)*v.s>0&&Math.abs(p.y-v.y)<.6;
     if(!yieldNow){v.x+=dt*v.s*1.17;v.roll+=dt*1.17}
     if(v.x>v.right||v.x<v.left){v.x=Math.max(v.left,Math.min(v.right,v.x));v.s*=-1}
     v.h+=Math.atan2(Math.sin(v.s*Math.PI/2-v.h),Math.cos(v.s*Math.PI/2-v.h))*Math.min(1,dt*6);
     if(d<16)near.push(v);
   }
   return near.sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,2);
 }
 let dirty=false,gait=0,stamp=0;
 function flush(){
   if(!dirty)return;
   dirty=false;refresh=clock+.32;
   updateFieldWayfinding();updateProximityPromptUI();saveState();
 }
 function drive(dt,yaw){
   const fw=+keys.has('up')-keys.has('down'),side=+keys.has('right')-keys.has('left');
   const oldX=p.x,oldY=p.y;
   if(cart){
     const next=heading-side*dt*(Math.abs(velocity)>5?1.72:2.55)*(velocity<-.2?-1:1);
     if(fits(p.x,p.y,next))heading=next;
     const want=fw>0?(fieldStepMs()<=112?11:8.5):fw<0?-3.6:0;
     velocity+=Math.max(-dt*15,Math.min(dt*8,want-velocity));
     const dx=Math.sin(heading)*velocity*dt,dy=Math.cos(heading)*velocity*dt;
     const moved=net.slide(p,dx,dy,.185,(a,b)=>fits(a,b,heading));
     if(moved<Math.abs(velocity*dt)*.25)velocity=0;
     motion+=Math.sign(velocity)*moved;
   }else if(fw||side){
     const dx=Math.sin(yaw)*fw+Math.cos(yaw)*side,dy=-Math.cos(yaw)*fw+Math.sin(yaw)*side;
     const speed=fieldStepMs()<=112?5.65:2.95,k=dt*speed/Math.hypot(dx,dy);
     heading=Math.atan2(dx,dy);
     net.slide(p,dx*k,dy*k);
   }else return;
   const dx=Math.sin(heading),dy=Math.cos(heading);
   state.pDir=Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up';
   const x=Math.round(p.x),y=Math.round(p.y);
   const moved=Math.hypot(p.x-oldX,p.y-oldY);
   if(moved>0){
     gait+=moved;
     if(gait>(cart?.76:.55)){gait=0;if(cart)hoof();else sfxStep()}
     const dlg=document.getElementById('fieldDialogueBoxWrap');
     if(dlg&&!dlg.classList.contains('hidden')){dlg.classList.add('hidden');updateSimpleFieldAction()}
   }
   if(state.px!==x||state.py!==y){
     followerPos={x:state.px,y:state.py};state.px=x;state.py=y;
     state.stepsTaken++;dialogueStepCounter++;dirty=true;
   }
 }
 function step(z,yaw){
   if(z.id!==id||!mhWalkView.enabled||state.currentTab!=='field'){leave();return null}
   if(!active)enter(z,yaw);
   const now=performance.now();latestYaw=yaw;
   const dt=Math.max(0,Math.min(.125,(now-last)/1000));last=now;
   const blocked=board.open||fieldPaused()||document.hidden||encounterPending;
   if(blocked)stop();
   if(queuedWalkTimer||Math.round(p.x)!==state.px||Math.round(p.y)!==state.py){
     p.x=state.px;p.y=state.py;
     if(cart){cart=false;if(job===jobs[2])reset()}
   }
   if(!blocked){
     clock+=dt;
     if(!queuedWalkTimer){drive(dt,yaw);pressed.clear()}
     const prevJob=job,prevStage=stage,prevHunt=hunted,prevGoal=goal;
     progress(dt);
     if(job!==prevJob||stage!==prevStage||hunted!==prevHunt||goal!==prevGoal||dirty&&(clock>refresh||(!keys.size&&!velocity))){
       dirty=true;flush();
     }
   }
   const wagons=onRoad(blocked?0:dt);
   if(stamp<=clock||paused!==blocked){paused=blocked;stamp=clock+.08;paintHud()}
   return {x:p.x,y:p.y,cart,heading,follow:cart&&(keys.size>0||Math.abs(velocity)>.1),motion,guards,wagons,route,goal,paint:profile.paint,manual:!queuedWalkTimer};
 }
 function hold(dir){
   if(!active||!usable())return false;
   if(!board.open){keys.add(dir);pressed.set(dir,performance.now());mhWalkView.manual(true)}
   return true;
 }
 function release(dir){
   if(pressed.has(dir)&&usable()&&!board.open&&!fieldPaused()&&!document.hidden){
     drive(Math.min(.12,Math.max(.055,(performance.now()-pressed.get(dir))/1000)),latestYaw);
     pressed.clear();
   }
   keys.delete(dir);if(!keys.size)mhWalkView.manual(false)}
 function dismiss(){
   document.getElementById('fieldDialogueBoxWrap')?.classList.add('hidden');
   haltNavigation();stop();updateSimpleFieldAction();
 }
 function showBoard(){
   if(board.open){board.close();return}
   dismiss();layout();board.showModal();
 }
 function command(c){
   if(!active||!usable()||fieldPaused())return false;
   if(c==='j')showBoard();
   else if(c==='r'&&!board.open){dismiss();toggleCart();saveState()}
   else return false;
   paintHud();return true;
 }
 function place(){
   if(p.y<125)return tr('ファロス島','Pharos');
   if(p.y<252&&p.x<454)return tr('ヘプタスタディオン','Heptastadion');
   if(Math.abs(p.y-402)<5)return label(square);
   return label(sites.reduce((a,b)=>dist(p,a)<dist(p,b)?a:b));
 }
 function showMap(){
   const c=atlas.getContext('2d'),w=atlas.width=net.W,h=atlas.height=net.H,data=c.createImageData(w,h);
   for(let i=0;i<w*h;i++){
     const j=i*4,s=net.road[i]?0xceb884:city.grid[Math.floor(i/w)][i%w]==='~'?0x1b5361:0x394645;
     data.data[j]=s>>16;data.data[j+1]=s>>8&255;data.data[j+2]=s&255;data.data[j+3]=255;
   }
   c.putImageData(data,0,0);
   if(route.length){c.beginPath();for(const q of route)c.lineTo(q.x,q.y);c.strokeStyle='#ffe46c';c.lineWidth=5;c.stroke()}
   c.font='bold 20px system-ui';c.lineWidth=5;c.lineJoin='round';
   for(const q of [tower,temple,quay,bakery,west]){
     c.fillStyle='#fff8d4';c.strokeStyle='#10252a';c.strokeText(label(q),q.x+6,q.y+6);c.fillText(label(q),q.x+6,q.y+6);
   }
   for(const q of [...sites,goal,p].filter(Boolean)){
     c.beginPath();c.arc(q.x,q.y,q===p?9:q===goal?8:4,0,7);
     c.fillStyle=q===p?'#76ffe4':q===goal?'#f68c37':'#f3e6bc';c.strokeStyle='#142827';c.stroke();c.fill();
   }
 }
 function pin(q){
   if(job)return;
   reset();if(target(q))note(tr('道案内を開始','Route set'),1.2);board.close();saveState();
 }
 function layout(){
   const best=i=>profile.best[i]?'  ·  '+tr('最速 ','Best ')+profile.best[i]+'s':'';
   board.innerHTML=`<header><div><small>ALEXANDRIA　/　262</small><h2>${tr('街の地図と依頼','City map & jobs')}</h2></div><b>◈ ${profile.cash}</b><button data-close aria-label="${tr('閉じる','Close')}">×</button></header>
   <main><section><canvas id="alexAtlas"></canvas><p>${job?tr('依頼を中止すると別の行き先を選べます。','End your job to set a custom destination.'):tr('地図を押すと近くの通りまで案内します。','Select a point to route to the nearest street.')}</p>
   <div id="alexPins">${[quay,tower,temple,square,west,glass].map((q,i)=>`<button data-pin="${sites.indexOf(q)}" ${job?'disabled':''}>${label(q)}</button>`).join('')}</div></section>
   <section>${goal||job?`<button class="end" data-end>${job?tr('依頼を中止','End job'):tr('道案内を終了','Clear route')} ×</button>`:''}
   ${jobs.map((q,i)=>`<button class="contract" data-job="${i}" ${job?'disabled':''}><strong>${label(q)}<em>+ ${q.prize} ◈</em></strong>${tr(...q.desc)}<small>${tr('開始','Start')}${best(i)}　→</small></button>`).join('')}
   <button data-paint ${profile.cash<25?'disabled':''}>${tr('荷車を塗り替える','Repaint cart')}　25 ◈</button></section></main>
   <footer>${tr('創作の依頼です。継続モードでは依頼と荷車も保存。設定は旅の手帳の「セーブデータ」へ。','Fictional jobs. Persistent mode saves your current job and cart. See Save data in the journal.')}</footer>`;
   atlas=board.querySelector('canvas');showMap();
   atlas.onclick=e=>{
     const r=atlas.getBoundingClientRect();
     const a={x:(e.clientX-r.left)*net.W/r.width,y:(e.clientY-r.top)*net.H/r.height};
     const site=sites.find(q=>dist(q,a)<10);
     pin(site||pt(a.x,a.y,'指定地点','Waypoint'));
   };
   board.onclick=e=>{
     const b=e.target.closest('button');if(!b)return;const d=b.dataset;
     if('close'in d)board.close();
     if('job'in d&&!job){board.close();begin(+d.job)}
     if('pin'in d)pin(sites[+d.pin]);
     if('end'in d){reset();until=0;layout()}
     if('end'in d||'job'in d)saveState();
     if('paint'in d&&profile.cash>=25){profile.cash-=25;profile.paint=(profile.paint+1)%4;saveState();save();beep(true);board.close();note(tr('荷車の塗装を変更','Cart repainted'))}
   };
 }
 function mount(){
   const fieldEl=document.getElementById('viewField');
   hud=document.createElement('div');hud.id='polisHUD';
   hud.innerHTML='<div id="polisCue"><span>↑</span><div><strong></strong><small></small></div></div><div id="polisTools"><button></button><button></button></div>';
   board=document.createElement('dialog');board.id='polisBoard';
   for(const el of [hud,board]){el.setAttribute('data-no-i18n','');el.setAttribute('data-no-furigana','')}
   fieldEl.append(hud);document.body.append(board);
   bar=hud.querySelector('#polisTools');arrow=hud.querySelector('span');readout=hud.querySelector('strong');status=hud.querySelector('small');
   bar.firstElementChild.onclick=e=>{e.currentTarget.blur();command('j')};
   bar.lastElementChild.onclick=e=>{e.currentTarget.blur();command('r')};
   board.addEventListener('close',()=>{last=performance.now();document.activeElement?.blur();paintHud()});
   window.addEventListener('keydown',e=>{
     if(!board.open)return;
     if(['Escape','j','J'].includes(e.key)){e.preventDefault();board.close()}
     e.stopImmediatePropagation();
   },true);
   const css=document.createElement('style');css.textContent=MH_ALEX_CSS;document.head.append(css);
 }
 function paintHud(){
   if(!hud)return;
   const zoneEl=document.getElementById('viewField');
   const guided=!!goal||hunted;
   if(zoneEl.classList.contains('polisJob')!==guided){
     zoneEl.classList.toggle('polisJob',guided);updateSimpleFieldAction();
   }
   const u=(el,s)=>{if(el.textContent!==s)el.textContent=s};
   const turn=route[Math.min(3,route.length-1)]||goal;
   const bearing=turn?Math.atan2(turn.x-p.x,p.y-turn.y)-latestYaw:0;
   arrow.style.transform='rotate('+bearing+'rad)';u(arrow,hunted?'!':goal?'↑':'◆');
   const cue=arrow.parentNode;
   cue.className=hunted?'danger':'';
   const msg=until>clock?toast:'';
   u(readout,msg||(hunted?(spotted?tr('追跡中　路地へ逃げろ','Pursuit · break sight'):tr('身を隠せ ','Stay hidden ')+Math.ceil(6-hidden)+'s'):goal?label(goal)+'　'+Math.round(Math.max(0,route.length-1)*8)+' m':place()));
   const info=job?label(job)+'  '+(stage+1)+'/'+job.places.length+'  ·  '+Math.ceil(limit-jobTime)+'s':cart?tr('W 加速　S 制動　A D 操舵','W Go · S Brake · A D Steer'):tr('WASD 移動　Shift 走る　F 話す','WASD Move · Shift Run · F Talk');
   u(status,info+'   /   ◈ '+profile.cash);
   u(bar.firstElementChild,'J　'+tr('地図・依頼','Map & jobs'));
   u(bar.lastElementChild,'R　'+(cart?tr('降りる','On foot'):tr('荷車','Cart')));
 }
 function draw(ctx,X,Y){
   if(!active)return;
   if(route.length){
     ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(X(p.x),Y(p.y));
     for(const q of route.slice(1,60))ctx.lineTo(X(q.x),Y(q.y));
     ctx.lineWidth=8;ctx.strokeStyle='#3e3828';ctx.stroke();ctx.lineWidth=4.5;ctx.strokeStyle='#ffdb64';ctx.stroke();ctx.restore();
   }
   for(const q of guards){ctx.beginPath();ctx.arc(X(q.x),Y(q.y),7,0,Math.PI*2);ctx.fillStyle='#e9513a';ctx.fill();ctx.strokeStyle='#fff';ctx.stroke()}
 }
 return {step,hold,release,stop,command,draw,leave,trip,readTrip,readProfile,profileFrom(s){profile=readProfile(s)||profile},profileData:()=>readProfile(profile),get guiding(){return active&&!!(goal||hunted)},get open(){return !!board?.open},
 get info(){return {active,cart,heading,x:p.x,y:p.y,job:job?index:null,stage,time:jobTime,limit,target:goal,route:route.length,guards:guards.length,hidden,spotted,cash:profile.cash}}};
})();
const MH_ALEX_CSS=`
body:has(#conversationModal:not(.hidden)) #viewField.polis3d :is(.zoneHead,.fieldUtilityBar,.fieldCamBar,.fieldCompass,#polisHUD,#mhWalkHud,#proximityPromptPill,#zoneSignpost,#tileHoverBadge,#touchActions,#touchDpad){display:none!important}
#viewField.polis3d .zoneHead #localName,#viewField.polis3d .zoneHead #localCaption,#viewField.polis3d .mhWalkHint{display:none!important}
#viewField.polis3d .zoneHead{transform:translateY(59px)}
#viewField.polis3d .zoneHead>h2,#viewField.polis3d.polisJob .zoneHead{display:none!important}
#viewField.polis3d:not(.polisJob) .zoneHead>h2{font-size:0!important;line-height:0!important;height:0!important;margin:0!important}
#viewField.polis3d #mhWalkHud{bottom:68px}
#polisHUD{position:absolute;inset:0;z-index:24;pointer-events:none;font:13px/1.4 system-ui,sans-serif;color:#fff6e1}
#polisHUD[hidden]{display:none!important}
#polisCue,#polisTools{position:absolute;left:22px;display:flex;align-items:center;gap:9px}
#polisCue{top:19px;border-left:3px solid #efbf6c;background:linear-gradient(95deg,#0c2022f7,#10272beb);padding:8px 16px 8px 10px;box-shadow:0 4px 18px #10131338;max-width:min(48vw,425px)}
#polisCue span{display:grid;place-items:center;border:1px solid #e4be7b85;border-radius:50%;flex:none;width:30px;height:30px;color:#ffcf74;font-size:20px}
#polisCue.danger{background:#511e18ef;border-color:#ff9472}
#polisCue strong{font:600 16px Georgia,serif;letter-spacing:.05em}
#polisCue small{display:block;color:#eed4a0;font-size:11px;font-variant-numeric:tabular-nums;margin-top:2px}
#polisTools{bottom:19px;pointer-events:auto}
#polisTools button,#polisBoard button{border:1px solid #c8ae7c87;background:#13282afa;color:#ffedc1;font:600 13px/1.5 system-ui;min-height:36px;padding:7px 13px;cursor:pointer;border-radius:5px}
#polisTools button:first-child{background:#ebc586;color:#221c16}
#polisTools button:hover,#polisBoard button:not(:disabled):hover{background:#326267;color:white}
#viewField:has(#fieldDialogueBoxWrap:not(.hidden)) #polisTools{display:none}
#polisBoard{inset:0;margin:auto;position:fixed;color:#f6f0de;background:linear-gradient(130deg,#142c2f,#101b1d);border:1px solid #b09b71;padding:22px;width:min(860px,94vw);max-height:93dvh;overflow:auto;font:14px/1.5 system-ui;box-shadow:0 15px 90px #0009;border-radius:10px;box-sizing:border-box}
#polisBoard::backdrop{background:#071616b5;backdrop-filter:blur(4px)}
#polisBoard header,#polisBoard main{display:flex;align-items:center;gap:18px}
#polisBoard header{border-bottom:1px solid #d4bb813d;padding-bottom:12px;margin-bottom:16px}
#polisBoard header b{color:#f2c87e;margin-left:auto;font-size:18px}
#polisBoard h2{font:normal 25px Georgia,serif;margin:3px 0}
#polisBoard header small{color:#ebc883;letter-spacing:.26em}
#polisBoard main{align-items:start}
#polisBoard main section:first-child{flex:1.25}
#polisBoard main section:last-child{flex:1}
#alexAtlas{width:100%;height:auto;display:block;cursor:crosshair;border:1px solid #a68f66}
#polisBoard button.contract{display:block;width:100%;text-align:left;margin-bottom:9px;color:#e7e4d9;font-weight:400;background:#203537;padding:12px}
#polisBoard strong,#polisBoard button small{display:block;color:#f3cf8e;font-size:16px;margin-bottom:4px}
#polisBoard button small{font:600 12px system-ui;color:#88ded3;margin:5px 0 0}
#polisBoard em{float:right;font:normal 14px system-ui}
#polisBoard p,#polisBoard footer{color:#c5d4d1;font-size:12px;margin:11px 0}
#polisBoard footer{border-top:1px solid #d4bb813d;padding-top:12px;margin-bottom:0}
#polisBoard button:disabled{opacity:.56;cursor:default}
#polisBoard button.end{background:#883c28;margin-bottom:8px}
#alexPins{display:flex;flex-wrap:wrap;gap:5px}
@media(max-width:800px),(max-height:510px){
 #polisCue{top:10px;left:10px;padding:5px 8px;max-width:47vw}
 #polisCue strong{font-size:13px}#polisCue small{font-size:10px}
 #polisCue span{display:none}
 #polisTools{left:10px;gap:4px;bottom:12px}
 #polisTools button{padding:5px 7px;font-size:11px}
 #viewField.polis3d #mhWalkHud{left:12px;bottom:59px}
 #viewField.polis3d.padOpen #polisTools{bottom:46%}
 #viewField.polis3d .zoneHead{visibility:hidden}
}
@media(max-width:620px){
 #polisBoard{padding:13px}
 #polisBoard main{flex-direction:column;gap:10px}
 #polisBoard main section{width:100%}
 #polisBoard h2{font-size:20px}
 #polisBoard header{gap:6px}
 #polisBoard header small{letter-spacing:.15em}
}
`;
