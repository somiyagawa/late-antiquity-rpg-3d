// Free third-person movement for the hosted walk view. Position between tiles
// is presentation only. Each tile crossed is still handed to movePlayer(), so
// gates, doors, debates, rewards and saves follow the original rules.
// Ambient bodies are physical obstacles, never saved map squares.
// Test the nearest point of the swept path. A person can always move out
// of pre-existing overlap, but cannot cut through to the far side.
function mhPeopleStep(p,dx,dy,others,r,allowed,guide=false){
  const len=Math.hypot(dx,dy);
  if(len<1e-9||!others?.length)return false;
  function hit(vx,vy){
    for(const o of others){
      if(o===p)continue;
      const x=o.x-p.x,y=(o.z??o.y)-p.y,R=r+(o.radius||r);
      if(Math.abs(x)>R+len||Math.abs(y)>R+len)continue;
      const dot=x*vx+y*vy;
      if(dot<=0)continue;
      const u=Math.min(1,dot/(vx*vx+vy*vy));
      if((x-u*vx)**2+(y-u*vy)**2<R*R-1e-10)return o;
    }
    return null;
  }
  const o=hit(dx,dy);
  if(!o)return false;
  function move(a,b){
    if(hit(a,b)||!allowed(p.x+a,p.y+b))return false;
    p.x+=a;p.y+=b;return true;
  }
  const x=o.x-p.x,y=(o.z??o.y)-p.y,d=Math.max(.0001,Math.hypot(x,y));
  const tx=y/d,ty=-x/d,t=tx*dx+ty*dy;
  // Glancing contact slides along the shoulder. An automatic route can
  // take a sidestep even when the two walkers meet exactly head on.
  if(Math.abs(t)>.13*len||guide){
    const v=(Math.abs(t)<.10*len?1:Math.sign(t))*Math.max(Math.abs(t),len*(guide?.81:.32));
    if(move(tx*v,ty*v)||guide&&move(-tx*v,-ty*v))return true;
  }
  const remain=Math.max(0,d-r-(o.radius||r)-.00001);
  if(remain>0)move(dx*remain/len,dy*remain/len);
  return true;
}
// Fixed bodies occupy their ground tile even before WebGL loads. Read
// indoor positions from the floor plan. Hens wander away from their origin.
function mhFixedAnimal(zone,x,y){
  if(zone.id==='palmyra')return x===2&&y===2;
  if(!zone.herd||!zone.id?.startsWith('alexandria_house_'))return false;
  for(const a of zone.herd){
    if(a.len===0&&x===a.x0&&y===a.z0&&
       (a.kind==='donkey'||a.kind==='cat'||(a.kind==='dog'&&a.lying)))return true;
  }
  return false;
}
const mhMove=(()=>{
  const store='mihr3d.controls.1';
  const cfg={lock:true,sens:1,invert:false,recentre:true};
  try{
    const s=JSON.parse(localStorage.getItem(store));
    for(const k of ['lock','invert','recentre'])if(typeof s?.[k]==='boolean')cfg[k]=s[k];
    if(Number.isFinite(s?.sens))cfg.sens=Math.max(.3,Math.min(2.5,s.sens));
  }catch{}
  const ja=()=>document.documentElement.lang.startsWith('ja'),tr=(a,b)=>ja()?a:b;
  const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const DIR={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
  const POLIS='alexandria_polis';
  const keys=new Set(),taps=new Set(),stick={x:0,y:0};
  // p: on the ground, in tiles. h: absolute height, only while off the ground.
  const p={x:0,y:0},v={x:0,y:0},d={x:0,y:0};
  let mode='ground',h=0,vz=0,lift=0,heading=0,zone=null,zoneId='',last=0,walk=null,script=null;
  let stroll=false,padRun=false,runLatch=false,jumpAt=-9,landed=-9,landHard=0,clock=0,lookAt=-9,push=0,edge=0;
  let insightUntil=-9,yawNow=0,trail=[],cue=null,cueAt=0,moving=false,peak=-Infinity;
  const free=()=>mode!=='ground';
  const scale=()=>zone?.fieldFigureScale||1;
  const inPolis=()=>zoneId===POLIS&&mhAlex.info.active;
  const inCart=()=>inPolis()&&mhAlex.info.cart;
  const controlling=()=>mhWalkView.active()&&diorama.mode==='three';
  const paused=()=>fieldPaused()||encounterPending||mhAlex.open||document.hidden||state.currentTab!=='field';

  // ---- input ------------------------------------------------------------
  function hold(dir){
    if(!controlling())return false;
    if(walk)cancel();
    keys.add(dir);taps.add(dir);mhWalkView.manual(true);
    // A button left in focus would take Space. Walking returns it to the field.
    if(document.activeElement?.matches?.('button,a,summary'))document.activeElement.blur();
    if(zoneId===POLIS)mhAlex.hold(dir);
    return true;
  }
  function release(dir){
    const used=keys.delete(dir);
    if(zoneId===POLIS)mhAlex.release(dir,true);
    if(used&&!keys.size)mhWalkView.manual(false);
    return used&&controlling();
  }
  function cancel(){if(walk){walk=null;updateSimpleFieldAction()}}
  // Leaves physically held keys alone, so a stride continues through a gate.
  function stop(){walk=null;stick.x=stick.y=0;push=edge=0;taps.clear()}
  function dropKeys(){keys.clear();stop();padRun=runLatch=false}
  function wish(yaw){
    let fw=+(keys.has('up')||taps.has('up'))-(keys.has('down')||taps.has('down'));
    let side=+(keys.has('right')||taps.has('right'))-(keys.has('left')||taps.has('left'));
    if(!fw&&!side){fw=-stick.y;side=stick.x}
    const n=Math.hypot(fw,side);if(n<.01)return null;
    const mag=Math.min(1,n);
    return {x:(Math.sin(yaw)*fw+Math.cos(yaw)*side)/n,y:(-Math.cos(yaw)*fw+Math.sin(yaw)*side)/n,mag};
  }
  const running=()=>padRun||runLatch||fieldStepMs()<=112;
  function pace(mag){
    const quick=fieldStepMs()<=90?1.14:1,s=scale();
    const [slow,jog,run]=zoneId===POLIS?[1.35,2.9,5.65]:[1.55,3.5,6.3].map(n=>n*(.45+.55*s));
    if(running()&&mag>.5)return run*quick;
    return stroll||mag<.6?Math.min(slow,.73*s)*Math.max(.55,Math.min(1,mag/.6)):jog;
  }
  // Exponential response: the same start, stop and turn at any frame rate.
  function steer(dt,want){
    const speed=want?pace(want.mag):0,tx=want?want.x*speed:0,ty=want?want.y*speed:0;
    const now=Math.hypot(v.x,v.y),air=lift>.01||mode==='air';
    const rate=air?2.4:!want?12:now>4&&(v.x*tx+v.y*ty)<.3*now*speed?6.5:speed>now?8.5:10;
    const k=1-Math.exp(-dt*rate);
    // Exact distance covered while the speed changes.
    d.x=tx*dt+(v.x-tx)*k/rate;d.y=ty*dt+(v.y-ty)*k/rate;
    v.x+=(tx-v.x)*k;v.y+=(ty-v.y)*k;
    if(!want&&Math.hypot(v.x,v.y)<.05)v.x=v.y=d.x=d.y=0;
    if(Math.hypot(v.x,v.y)>.12)heading=Math.atan2(v.x,v.y);
  }
  function moved(dx,dy,dt){
    // Contact with a wall removes the blocked part of the momentum.
    if(dt<=0)return;
    if(Math.hypot(dx-d.x,dy-d.y)>.02*Math.hypot(d.x,d.y)+1e-5){v.x=dx/dt;v.y=dy/dt}
  }

  // ---- ground -----------------------------------------------------------
  const cellNpc=(x,y)=>mhFixedAnimal(zone,x,y)||zone.npcs.some(n=>n.x===x&&n.y===y&&!(n.role==='chest'&&state.openedChests.includes(n.id)));
  function solid(x,y){return isBlockedTile(zone,x,y)}
  function settle(q){
    // Circle against the surrounding squares. People leave room to brush past,
    // but their square can never become the traveller's saved square.
    const cx=Math.round(q.x),cy=Math.round(q.y);
    for(let pass=0;pass<2;pass++)for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
      const x=cx+i,y=cy+j;if(!solid(x,y))continue;
      const r=cellNpc(x,y)&&!mhFixedAnimal(zone,x,y)?.06:.24;
      const nx=clamp(q.x,x-.5,x+.5),ny=clamp(q.y,y-.5,y+.5),dx=q.x-nx,dy=q.y-ny,d=Math.hypot(dx,dy);
      if(d>=r)continue;
      if(d<1e-6)return false;
      q.x=nx+dx/d*r;q.y=ny+dy/d*r;
    }
    return !solid(Math.round(q.x),Math.round(q.y));
  }
  function slide(dx,dy){
    const n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/.1));
    for(let i=0;i<n;i++){
      if(zone.__mhBodies?.length&&mhPeopleStep(p,dx/n,dy/n,zone.__mhBodies,.218*scale(),(x,y)=>{
        const q={x,y};return settle(q)&&q.x===x&&q.y===y;
      },!!walk))continue;
      const q={x:p.x+dx/n,y:p.y+dy/n};
      if(settle(q)){p.x=q.x;p.y=q.y;continue}
      const a={x:p.x+dx/n,y:p.y},b={x:p.x,y:p.y+dy/n};
      if(settle(a)){p.x=a.x;p.y=a.y}else if(settle(b)){p.x=b.x;p.y=b.y}else break;
    }
  }
  // Cross one tile at a time through the game's own step.
  function sync(){
    for(let i=0;i<6;i++){
      const tx=Math.round(p.x),ty=Math.round(p.y),dx=tx-state.px,dy=ty-state.py;
      if(!dx&&!dy)return true;
      const options=[];
      if(dx)options.push([dx>0?'right':'left',Math.sign(dx),0,Math.abs(p.x-state.px)]);
      if(dy)options.push([dy>0?'down':'up',0,Math.sign(dy),Math.abs(p.y-state.py)]);
      options.sort((a,b)=>b[3]-a[3]);
      const go=options.find(o=>!solid(state.px+o[1],state.py+o[2]));
      if(!go){p.x=state.px;p.y=state.py;return false}
      const bx=state.px,by=state.py,id=state.zoneId,end=walk&&walk.x===bx+go[1]&&walk.y===by+go[2];
      const point=end?walk.pointId:null;if(end)walk=null;
      movePlayer(go[0],!!end,point);
      if(state.zoneId!==id){zoneId='';return false}
      if(state.px===bx&&state.py===by){p.x=bx;p.y=by;return false}
      if(paused())return false;
    }
    return true;
  }
  function setFacing(){
    const x=Math.sin(heading),y=Math.cos(heading);
    state.pDir=Math.abs(x)>Math.abs(y)?x>0?'right':'left':y>0?'down':'up';
  }
  function follow(dt){
    const q=walk.path[walk.i],n=walk.path.length;
    if(walk.i===n-1&&(solid(q.x,q.y)||walk.pointId)&&Math.hypot(q.x-p.x,q.y-p.y)<1.25){
      const f=walk.path[n-2],id=walk.pointId;walk=null;v.x=v.y=0;
      heading=Math.atan2(q.x-p.x,q.y-p.y);
      movePlayer(q.x>f.x?'right':q.x<f.x?'left':q.y>f.y?'down':'up',true,id);
      setFacing();return null;
    }
    const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);
    walk.time+=dt;
    if(d<(walk.i===n-1?.14:.34)){walk.time=0;if(++walk.i>=n){walk=null;updateSimpleFieldAction();return null}return follow(dt)}
    if(walk.time>2.5){cancel();return null}
    return {x:dx/d,y:dy/d,mag:1};
  }
  function direct(tx,ty,pointId=null){
    if(free()){showToast(tr('先に地上へ降りてください（E）','Climb down first (E)'));return true}
    if(zoneId===POLIS)return mhAlex.direct(tx,ty,pointId);
    const path=guideWalkPath(zone,tx,ty);
    if(!path){showToast(tr('そこへは歩いて行けません','There is no path to that place'));updateSimpleFieldAction();return false}
    if(path.length===1){
      if(pointId||districtEntrance(zone,tx,ty)||zone.specialDoors?.some(d=>d.x===tx&&d.y===ty))interactWithTile(tx,ty,pointId);
      else interactInFront();
      return true;
    }
    walk={path,i:1,x:tx,y:ty,pointId,time:0};updateSimpleFieldAction();return true;
  }
  function pushing(dt,want){
    if(!want||want.mag<.5||walk){push=edge=0;return}
    const cx=Math.round(p.x+want.x*.42),cy=Math.round(p.y+want.y*.42);
    if((cx!==state.px||cy!==state.py)&&solid(cx,cy)&&Math.abs(cx-state.px)+Math.abs(cy-state.py)===1){
      const out=cx<0?'left':cx>=GRID_W?'right':cy<0?'up':cy>=GRID_H?'down':'';
      if(out){
        if(zone.exits?.[out]&&(edge+=dt)>.18){edge=0;movePlayer(out)}
        return;
      }
      // Lean on a doorway to enter. Bumping into a person does not start a talk.
      if(!cellNpc(cx,cy)&&interiorTarget(zone,cx,cy)){
        if((push+=dt)>.3){push=0;interactWithTile(cx,cy)}
        return;
      }
    }
    push=edge=0;
  }

  // ---- heights: jumping, vaulting, climbing ------------------------------
  const roofed=()=>!!zone.indoor&&!zone.openAir;
  const roof=(x,y)=>diorama.roof(x,y),ground=(x,y)=>diorama.ground(x,y);
  function water(x,y){return zone.grid[y]?.[x]==='~'}
  function reachable(x,y){
    if(solid(x,y)||gateDestination(zone,x,y))return false;
    if(zoneId===POLIS)return mhAlex.reach(x,y);
    return !!guideWalkPath(zone,x,y);
  }
  // What is in front, within arm's reach, on the line of travel.
  function probe(dx,dy){
    if(zone.isSeaVoyage||inCart())return null;
    const s=scale(),from=free()?h:ground(p.x,p.y),reach=zoneId===POLIS?.52:.98;
    let hit=-1;
    for(let d=.12;d<=reach;d+=.06){
      const x=Math.round(p.x+dx*d),y=Math.round(p.y+dy*d);
      if(x<0||y<0||x>=GRID_W||y>=GRID_H)return null;
      if(free()){const t=roof(p.x+dx*d,p.y+dy*d);if(solid(x,y)&&t!==null&&t>from+.28*s){hit=d;break}}
      else if(solid(x,y)){if(cellNpc(x,y))return null;hit=d;break}
    }
    if(hit<0)return null;
    const cell=d=>[Math.round(p.x+dx*d),Math.round(p.y+dy*d)];
    const first=cell(hit),gap=water(...first);
    let top=-Infinity;
    for(let d=hit+.05;d<=hit+.55*Math.max(.6,s);d+=.08)for(const w of [-.12,0,.12]){
      const x=p.x+dx*d-dy*w*s,y=p.y+dy*d+dx*w*s;
      if(!solid(Math.round(x),Math.round(y)))continue;
      const t=roof(x,y);if(t!==null)top=Math.max(top,t);
    }
    if(top===-Infinity){
      // Furniture drawn as separate props has no roof. Treat it as waist high.
      if(!gap&&!zone.furniture?.some(f=>f.x===first[0]&&f.y===first[1]))return null;
      top=from+(gap?0:.42*s);
    }
    const rise=top-from;
    if(!free()&&rise<=.8*s){
      for(let d=hit+.1;d<=hit+1.75;d+=.07){
        const [x,y]=cell(d);
        if(solid(x,y)){if(cellNpc(x,y))break;const t=roof(p.x+dx*d,p.y+dy*d);if(t!==null&&t>from+.85*s)break;continue}
        const q={x:p.x+dx*(d+.26),y:p.y+dy*(d+.26)};
        const c=[Math.round(q.x),Math.round(q.y)];
        if(solid(...c)||!settle(q)||!reachable(...c))break;
        if(zone.__mhBodies?.some(o=>Math.hypot(o.x-q.x,o.z-q.y)<.218*s+o.radius))break;
        return {kind:gap?'leap':'vault',x:q.x,y:q.y,h:ground(q.x,q.y),rise:Math.max(rise,.1*s),time:.34+.13*Math.hypot(q.x-p.x,q.y-p.y)};
      }
    }
    // A standing reach plus one jump. Keep clear of sheer high walls.
    if(gap||roofed()||rise<.3*s||rise>1.46*s||hit>.64*s+.05)return null;
    for(let d=hit+.2*s;d<=hit+1.1*s;d+=.08){
      const x=p.x+dx*d,y=p.y+dy*d,t=roof(x,y);
      if(t===null||!solid(Math.round(x),Math.round(y))||cellNpc(Math.round(x),Math.round(y)))continue;
      if(Math.abs(t-top)>.12*s||t-from<.3*s||t-from>1.46*s)continue;
      if(!supported(x,y,dx,dy,t,s))continue;
      // Refine the contact at the near edge, independent of landing depth.
      let lo=Math.max(0,hit-.06),hi=d;
      for(let j=0;j<7;j++){
        const mid=(lo+hi)/2,rx=p.x+dx*mid,ry=p.y+dy*mid,rt=roof(rx,ry);
        if(rt!=null&&Math.abs(rt-t)<.12*s&&solid(Math.round(rx),Math.round(ry)))hi=mid;
        else lo=mid;
      }
      if(hi>.7*s)continue;
      return {kind:'climb',x,y,h:t,edgeX:p.x+dx*hi,edgeY:p.y+dy*hi,rise:t-from};
    }
    return null;
  }
  function supported(x,y,dx,dy,t,s){
    // Require room for both sandals, including on diagonal approaches.
    for(const [f,w] of [[.13,0],[0,.105],[0,-.105],[-.075,0]]){
      const rx=x+(f*dx-w*dy)*s,ry=y+(f*dy+w*dx)*s;
      const i=Math.round(rx),j=Math.round(ry),top=roof(rx,ry);
      if(top==null||Math.abs(top-t)>.13*s||!solid(i,j)||water(i,j)||cellNpc(i,j))return false;
    }
    return true;
  }
  function ahead(dx,dy){
    // Only climb straight ahead. Side probes assist low vaults and gaps.
    for(const a of [0,.24,-.24]){
      const c=Math.cos(a),n=Math.sin(a),q=probe(dx*c-dy*n,dx*n+dy*c);
      if(q&&(!a||q.kind!=='climb'))return q;
    }
    return null;
  }
  function begin(a){
    walk=null;script={...a,x0:p.x,y0:p.y,h0:free()?h:ground(p.x,p.y),t:0};
    if(a.kind==='climb'){
      const s=scale(),r=(a.h-script.h0)/s,dist=Math.hypot(a.edgeX-p.x,a.edgeY-p.y);
      const back=Math.min(.205*s,dist),angle=Math.atan2(a.x-p.x,a.y-p.y);
      Object.assign(script,{wx:a.edgeX-Math.sin(angle)*back,wy:a.edgeY-Math.cos(angle)*back,
        time:.54+.42*r+.43*Math.max(0,r-1.01)+.24*dist/s,rise:r*s});
      jumpAt=-9;landed=-9;peak=-Infinity;
    }
    lift=vz=0;mode='script';
    heading=Math.atan2(a.x-p.x,a.y-p.y);if(a.kind==='climb')v.x=v.y=0;
    try{sfxStep()}catch{}
  }
  function jump(){
    if(!controlling()||paused()||inCart()||script)return false;
    document.getElementById('fieldDialogueBoxWrap')?.classList.add('hidden');
    if(mode==='air'||lift>0||vz>0){jumpAt=clock;return true}
    if(zoneId===POLIS&&mhAlex.walking)mhAlex.cancelWalk();
    const s=scale(),w=wish(yawNow),dx=w?w.x:Math.sin(heading),dy=w?w.y:Math.cos(heading);
    const a=w&&w.mag>=.18?ahead(dx,dy):null;
    if(a){begin(a);return true}
    walk=null;
    vz=Math.sqrt(2*15*s*(free()?.66:.46)*s);
    if(free())mode='air';
    try{sfxStep()}catch{}
    return true;
  }
  function touchDown(drop){
    landed=clock;landHard=clamp(drop/(3*scale()),0,1);
    if(landHard>.4){v.x*=.55;v.y*=.55}
    try{sfxStep()}catch{}
    if(clock-jumpAt<.16){jumpAt=-9;jump()}
  }
  // Return to the walkable map. Off the ground, the saved square is unchanged.
  function place(x,y){
    mode='ground';h=lift=vz=0;p.x=x;p.y=y;
    if(zoneId===POLIS)mhAlex.land(p);
    else{
      const c=[Math.round(x),Math.round(y)];
      if(solid(...c)){p.x=state.px;p.y=state.py}
      else if(c[0]!==state.px||c[1]!==state.py){
        followerPos={x:state.px,y:state.py};state.px=c[0];state.py=c[1];
        state.stepsTaken++;saveState();
      }
    }
    trail=[];updateProximityPromptUI();
  }
  function descend(){
    if(mode!=='perch'||script)return false;
    // Pick an adjacent street, preferring the direction the player faces.
    const s=scale();
    // Climbing back down at the starting lip returns to that foothold.
    const back=Math.atan2(state.px-p.x,state.py-p.y);
    let best=null,score=Infinity;
    for(let i=0;i<16;i++){
      const a=back+i*Math.PI/8,dx=Math.sin(a),dy=Math.cos(a);
      for(let d=.1;d<=Math.max(.93,1.08*s);d+=.065){
        const x=p.x+dx*d,y=p.y+dy*d,c=Math.round(x),r=Math.round(y);
        if(c<0||r<0||c>=GRID_W||r>=GRID_H)break;
        if(solid(c,r)){
          const top=roof(x,y);
          if(top==null||top>h+.14*s||water(c,r)||cellNpc(c,r))break;
          continue;
        }
        const q={x:x+dx*.18*s,y:y+dy*.18*s};
        if(!settle(q)||!reachable(Math.round(q.x),Math.round(q.y)))break;
        const g=ground(q.x,q.y),drop=(h-g)/s,cost=d+.18*(1-Math.cos(a-heading))-(Math.round(q.x)===state.px&&Math.round(q.y)===state.py?.63:0);
        if(drop>=-.12&&drop<2.2&&cost<score){
          best={kind:'drop',x:q.x,y:q.y,h:g,rise:.02*s,time:.22+Math.sqrt(2*Math.max(.04,drop)/15)};
          score=cost;
        }
        break;
      }
    }
    if(!best){showToast(tr('地面が見える縁に近づいてください','Move to an edge above clear ground'));return false}
    v.x=v.y=0;begin(best);
    return true;
  }
  function act(dt){
    const a=script;a.t+=dt;const u=clamp(a.t/a.time,0,1);
    if(a.kind==='climb'){
      // Gather, spring to a reachable lip, pull, plant a foot and stand.
      // All phases use elapsed time, including the final weight transfer.
      const s=scale(),r=a.rise/s,step=(l,b)=>{const k=clamp((u-l)/(b-l),0,1);return k*k*(3-2*k)};
      const approach=step(0,.29),over=step(.45,.93);
      const jump=Math.max(0,r-.957),flight=clamp((u-.12)/.24,0,1);
      const rest=r-jump,high=clamp((r-.38)/.5,0,1);
      const pull=step(.27+.065*high,.705),stand=step(.61,.955);
      p.x=a.x0+(a.wx-a.x0)*approach+(a.x-a.wx)*over;
      p.y=a.y0+(a.wy-a.y0)*approach+(a.y-a.wy)*over;
      h=a.h0+s*(jump*flight*(2-flight)+rest*(.56*pull+.44*stand));
    }else{
      const e=a.kind==='drop'?u*u*(3-2*u):u;
      p.x=a.x0+(a.x-a.x0)*e;p.y=a.y0+(a.y-a.y0)*e;
      const top=Math.max(a.h0,a.h,a.h0+a.rise)+.16*scale();
      h=a.h0+(a.h-a.h0)*u*u+4*u*(1-u)*(top-Math.max(a.h0,a.h));
    }
    if(u<1)return;
    script=null;
    if(a.kind==='climb'){mode='perch';h=a.h;v.x=v.y=0;landed=-9;landHard=0;updateSimpleFieldAction()}
    else{const {x,y}=v;place(a.x,a.y);if(a.kind!=='drop'){v.x=x;v.y=y}touchDown(a.kind==='drop'?Math.max(0,a.h0-a.h):0)}
  }
  function arrive(){
    const {x,y}=v,q={x:p.x,y:p.y};if(zoneId!==POLIS)settle(q);
    place(q.x,q.y);v.x=x;v.y=y;
  }
  function floorAt(x,y){
    const a=Math.round(x),b=Math.round(y);
    if(a<0||b<0||a>=GRID_W||b>=GRID_H)return null;
    if(!solid(a,b))return gateDestination(zone,a,b)?null:ground(x,y);
    if(cellNpc(a,b)||water(a,b))return null;
    return roof(x,y);
  }
  function perched(dt,want){
    const s=scale();steer(dt,want);
    const n=Math.max(1,Math.ceil(Math.hypot(d.x,d.y)/(.09*s))),bx=p.x,by=p.y;
    const enter=(x,y)=>{
      const f=floorAt(x,y);if(f===null)return false;
      if(f>h+(mode==='air'?.12:.28)*s){
        // Do not magnetise the player to a passing wall on descent.
        if(mode==='air'&&want?.mag>=.18&&vz>=0&&f-h>=.3*s&&f-h<1.02*s&&solid(Math.round(x),Math.round(y))){
          const dx=want.x,dy=want.y,rx=x+dx*.22*s,ry=y+dy*.22*s;
          if((x-p.x)*dx+(y-p.y)*dy>0&&supported(rx,ry,dx,dy,f,s)){
            const t=roof(rx,ry);
            if(t!=null&&Math.abs(t-f)<.08*s&&t-h>=.3*s&&t-h<=1.05*s)
              begin({kind:'climb',x:rx,y:ry,h:t,edgeX:x,edgeY:y,rise:t-h});
          }
        }
        return false;
      }
      // Do not walk off a height by accident. Run, jump, or press the button.
      if(mode==='perch'&&h-f>1.1*s&&!running())return false;
      if(!solid(Math.round(x),Math.round(y))&&!reachable(Math.round(x),Math.round(y)))return false;
      return true;
    };
    for(let i=0;i<n&&!script;i++){
      const dx=d.x/n,dy=d.y/n;
      if(enter(p.x+dx,p.y+dy)){p.x+=dx;p.y+=dy}
      else if(!script&&enter(p.x+dx,p.y))p.x+=dx;
      else if(!script&&enter(p.x,p.y+dy))p.y+=dy;
      else break;
    }
    if(script)return;
    moved(p.x-bx,p.y-by,dt);
    const f=floorAt(p.x,p.y)??h;
    if(mode==='perch'){
      if(h-f>.3*s){mode='air';vz=0;peak=h}
      else{
        h+=(f-h)*(1-Math.exp(-dt*18));
        // Down a slope or a low step: back on the street.
        if(!solid(Math.round(p.x),Math.round(p.y))&&h-f<.12*s)arrive();
      }
    }
    if(mode==='air'){
      h+=(vz-7.5*s*dt)*dt;vz-=15*s*dt;peak=Math.max(peak,h);
      if(vz<=0&&h<=f){
        const drop=peak-f;h=f;vz=0;peak=-Infinity;
        if(solid(Math.round(p.x),Math.round(p.y)))mode='perch';
        else arrive();
        touchDown(drop);
      }
    }
  }

  // ---- one frame ---------------------------------------------------------
  function reset(z){
    zone=z;zoneId=z.id;p.x=state.px;p.y=state.py;v.x=v.y=0;mode='ground';h=lift=vz=0;
    script=walk=cue=null;trail=[];peak=-Infinity;insightUntil=jumpAt=landed=cueAt=-9;landHard=0;
    const d=DIR[state.pDir]||[0,1];heading=Math.atan2(d[0],d[1]);
  }
  function recentre(dt,want){
    if(!cfg.recentre||!want||clock-lookAt<2.2||free()&&script)return;
    const speed=Math.hypot(v.x,v.y);if(speed<.5)return;
    const diff=wrap(Math.atan2(v.x,-v.y)-yawNow);
    if(Math.abs(diff)>2.35)return;
    diorama.look(diff*(1-Math.exp(-dt*(running()?1.5:.9))),0);
  }
  function footTrail(dt,speed){
    const s=scale(),head=trail[trail.length-1];
    if(free())return trail.length?trail[0]:null;
    if(!head||Math.hypot(head.x-p.x,head.y-p.y)>.12*s)trail.push({x:p.x,y:p.y});
    let left=1.15*s,x=p.x,y=p.y;
    for(let i=trail.length-1;i>=0;i--){
      const q=trail[i],d=Math.hypot(q.x-x,q.y-y);
      if(d>=left){const k=left/d;if(i>0)trail.splice(0,i-1);return {x:x+(q.x-x)*k,y:y+(q.y-y)*k,speed:Math.max(speed*1.25,1.6*s)}}
      left-=d;x=q.x;y=q.y;
    }
    return null;
  }
  function frame(z,yaw,street){
    if(!controlling()){if(free())place(state.px,state.py);zoneId='';release_lock(true);return null}
    const now=performance.now(),dt=clamp((now-last)/1000,0,.1);last=now;yawNow=yaw;zone=z;
    if(zoneId!==z.id)reset(z);
    const halted=paused();let auto=0;
    if(!halted)clock+=dt;
    lockTick(halted);
    if(street?.cart){
      if(free())mode='ground';
      p.x=street.x;p.y=street.y;heading=street.heading;hud(halted);
      return {cart:true,looking:clock-lookAt<1.6,insight:clock<insightUntil};
    }
    if(zoneId===POLIS){
      // On foot in the main city the street mesh owns ground contact.
      if(!free()&&street){
        auto=mhAlex.walking&&dt>0?Math.min(6,Math.hypot(street.x-p.x,street.y-p.y)/dt):0;
        if(auto)heading=street.heading;
        p.x=street.x;p.y=street.y;
      }
    }else if(!free()&&(Math.round(p.x)!==state.px||Math.round(p.y)!==state.py))reset(z);
    if(!halted){
      let want=wish(yaw);
      if(want&&walk)cancel();
      if(script)act(dt);
      else if(free())perched(dt,want);
      else{
        if(zoneId!==POLIS){
          if(walk)want=follow(dt);
          if(zoneId===state.zoneId&&!paused()){
            steer(dt,want);
            const x=p.x,y=p.y;
            if(d.x||d.y){slide(d.x,d.y);moved(p.x-x,p.y-y,dt)}
            if(sync())pushing(dt,want);
          }
          if(state.zoneId!==z.id){taps.clear();zoneId='';return null}
          if(moving||want)setFacing();
        }
        if(vz||lift>0){
          lift+=(vz-7.5*scale()*dt)*dt;vz-=15*scale()*dt;
          if(lift<=0){lift=vz=0;touchDown(0)}
        }
      }
      mhWalkView.manual(!!want||!!walk);
      moving=!!want;recentre(dt,want);taps.clear();
    }
    const speed=halted?0:Math.max(auto,Math.hypot(v.x,v.y));
    hud(halted);
    return {x:p.x,z:p.y,floor:free()?h:null,lift,heading,speed,
      run:running(),mode:script?script.kind:mode==='air'||lift>.015*scale()?'air':mode,
      u:script?clamp(script.t/script.time,0,1):0,vz,land:clock-landed,hard:landHard,
      rise:(script?.rise||0)/scale(),lipX:script?.edgeX,lipZ:script?.edgeY,lipY:script?.h,
      insight:clock<insightUntil,shoulder:zone.id==='temple_medinet_habu'?0:1,
      follower:footTrail(dt,speed)};
  }
  // Called by the main city's street loop in place of its fixed walking speed.
  function stride(dt,yaw){
    if(free()||script)return null;
    steer(dt,wish(yaw));
    return d.x||d.y?{dx:d.x,dy:d.y,heading}:null;
  }

  // ---- looking -----------------------------------------------------------
  function look(dx,dy){lookAt=clock;diorama.look(dx,cfg.invert?-dy:dy)}
  let locked=false,wanted=false,ours=false,refusedLock=false,retry=0,retryAt=0;
  const surface=()=>document.getElementById('worldMarks');
  function lock(){
    if(!cfg.lock||refusedLock||locked)return;
    try{surface().requestPointerLock?.()?.catch?.(()=>{})}catch{refusedLock=true}
  }
  function release_lock(keep=false){
    if(!keep)wanted=false;
    if(locked){ours=true;document.exitPointerLock?.()}
  }
  function lockTick(halted){
    if(locked&&halted)release_lock(true);
    // Take the mouse back after a talk or a menu that released it.
    else if(!locked&&wanted&&!halted&&clock>retryAt&&document.hasFocus()){
      retryAt=clock+.5;if(++retry>6)wanted=false;else lock();
    }
  }
  // Frames stop behind a menu, so the release cannot wait for the next one.
  setInterval(()=>{if(locked&&(!controlling()||paused()))release_lock(true)},90);
  document.addEventListener('pointerlockchange',()=>{
    locked=document.pointerLockElement===surface()&&!!surface();
    if(locked){wanted=true;retry=0}else{if(!ours)wanted=false;ours=false}
    document.getElementById('viewField').classList.toggle('mhLocked',locked);
  });
  document.addEventListener('mousemove',e=>{
    if(!locked||Math.abs(e.movementX)>320||Math.abs(e.movementY)>320)return;
    look(e.movementX*.0023*cfg.sens,e.movementY*.0019*cfg.sens);
  });
  // The first click takes the mouse. Later clicks act on what is in front.
  window.addEventListener('pointerdown',e=>{
    if(e.target?.id!=='worldMarks'||e.pointerType!=='mouse'||!controlling()||paused())return;
    if(!locked){
      if(!cfg.lock||refusedLock||e.button!==0||!surface().requestPointerLock)return;
      ensureAudio();e.preventDefault();e.stopImmediatePropagation();document.activeElement?.blur?.();lock();return;
    }
    e.preventDefault();e.stopImmediatePropagation();
    if(e.button===0&&!diorama.pickCentre()&&['interact','close','descend'].includes(fieldPrimaryDescriptor().kind))interactInFront();
    if(e.button===2)insight();
  },true);
  window.addEventListener('blur',dropKeys);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)dropKeys()});

  function insight(){
    if(!controlling()||paused())return false;
    insightUntil=clock<insightUntil?-9:clock+7;
    if(insightUntil>0&&state.soundEnabled)try{playNotes([392,588],.05,.4)}catch{}
    return true;
  }
  function key(e){
    const k=e.key.toLowerCase();
    if(!controlling()||paused())return false;
    if(k===' '){if(!e.repeat)jump();return true}
    if(k==='q'){if(!e.repeat)insight();return true}
    if(k==='e'){if(!e.repeat&&fieldPrimaryDescriptor().kind!=='walk')interactInFront();return true}
    if(k==='c'){if(!e.repeat)stroll=!stroll;return true}
    if(k==='['||k===']'){lookAt=clock;if(!e.repeat)diorama.look(k==='['?-Math.PI/4:Math.PI/4,0);return true}
    return false;
  }
  let padTime=0;
  function pad(g,pressed,edgeOf){
    if(!controlling())return false;
    const now=performance.now(),dt=Math.min(.05,(now-padTime)/1000);padTime=now;
    const dead=(x,y)=>{const n=Math.hypot(x,y);return n<.17?[0,0]:[x/n*Math.min(1,(n-.17)/.78),y/n*Math.min(1,(n-.17)/.78)]};
    let [x,y]=dead(g.axes[0]||0,g.axes[1]||0);
    if(pressed[12]||pressed[13]||pressed[14]||pressed[15]){x=+pressed[15]-pressed[14];y=+pressed[13]-pressed[12]}
    stick.x=x;stick.y=y;if((x||y)&&walk)cancel();
    if(paused())return true;
    padRun=(g.buttons[7]?.value||0)>.35;
    if(edgeOf(10))runLatch=!runLatch;
    if(!x&&!y)runLatch=false;
    const [a,b]=dead(g.axes[2]||0,g.axes[3]||0);
    if(a||b)look(a*Math.abs(a)**.6*3.4*dt*cfg.sens,b*Math.abs(b)**.6*2.1*dt*cfg.sens);
    if(edgeOf(2))jump();
    if(edgeOf(3))insight();
    if(edgeOf(11)){lookAt=clock;diorama.look(wrap(Math.PI-heading-yawNow),0)}
    if(edgeOf(6))diorama.control('lens-zoomcycle');
    return true;
  }

  // The nearest thing in the direction faced, diagonals included.
  function reach(){
    if(!controlling()||!zoneId||zoneId!==state.zoneId||inCart())return null;
    if(free())return [];
    const cells=[];
    for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
      const x=state.px+i,y=state.py+j,dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy);
      if(i&&j&&solid(x,state.py)&&solid(state.px,y))continue;
      if(d>1.5)continue;
      const facing=d<.3?0:Math.abs(wrap(Math.atan2(dx,dy)-heading));
      if(i&&j&&facing>1.2)continue;
      cells.push([x,y,d+facing*.55]);
    }
    return cells.sort((a,b)=>a[2]-b[2]).map(c=>[c[0],c[1]]);
  }

  // ---- on-screen guidance and touch controls -----------------------------
  let prompt,pad_,knob,buttons,hudAt=0,shown='';
  function mount(){
    const field=document.getElementById('viewField');if(!field)return;
    const css=document.createElement('style');css.textContent=MH_MOVE_CSS;document.head.append(css);
    const raw=(tag,id)=>{const n=document.createElement(tag);n.id=id;n.setAttribute('data-no-i18n','');n.setAttribute('data-no-furigana','');return n};
    prompt=raw('div','mhPrompt');prompt.setAttribute('aria-hidden','true');
    prompt.innerHTML='<p id="mhAct"><kbd></kbd><b></b><span></span></p><p id="mhMoveCue"><kbd></kbd><b></b></p>';
    pad_=raw('div','mhStick');pad_.setAttribute('role','application');knob=document.createElement('i');pad_.append(knob);
    buttons=raw('div','mhTouch');
    buttons.innerHTML='<button type="button" data-do="insight"></button><button type="button" data-do="run" aria-pressed="false"></button><button type="button" data-do="jump"></button>';
    field.append(prompt,pad_,buttons);
    let id=null;
    const at=e=>{
      const r=pad_.getBoundingClientRect(),q=r.width/2;
      let x=(e.clientX-r.left-q)/(q*.78),y=(e.clientY-r.top-q)/(q*.78);const n=Math.hypot(x,y);
      if(n>1){x/=n;y/=n}
      stick.x=n<.14?0:x;stick.y=n<.14?0:y;knob.style.transform=`translate(${x*q*.6}px,${y*q*.6}px)`;
      if(zoneId===POLIS)mhAlex.pad(stick.x,stick.y,[]);
    };
    const off=e=>{if(e.pointerId!==id)return;id=null;stick.x=stick.y=0;knob.style.transform='';if(zoneId===POLIS)mhAlex.pad(0,0,[])};
    pad_.addEventListener('pointerdown',e=>{if(id!==null)return;id=e.pointerId;e.preventDefault();e.stopPropagation();ensureAudio();cancel();pad_.setPointerCapture?.(id);at(e)});
    pad_.addEventListener('pointermove',e=>{if(e.pointerId===id)at(e)});
    for(const n of ['pointerup','pointercancel','lostpointercapture'])pad_.addEventListener(n,off);
    buttons.addEventListener('pointerdown',e=>{
      const b=e.target.closest('button');if(!b)return;e.preventDefault();e.stopPropagation();ensureAudio();
      if(b.dataset.do==='jump')jump();
      if(b.dataset.do==='insight')insight();
      if(b.dataset.do==='run'){runLatch=!runLatch;b.setAttribute('aria-pressed',String(runLatch))}
    });
    buttons.addEventListener('click',e=>{
      // Keyboard and assistive activation, which send no pointer event.
      const b=e.target.closest('button');if(!b||e.detail)return;
      if(b.dataset.do==='jump')jump();else if(b.dataset.do==='insight')insight();
      else{runLatch=!runLatch;b.setAttribute('aria-pressed',String(runLatch))}
    });
    // Q and E are no longer camera keys in this view.
    for(const [a,t] of [['lens-left','視点を左へ回す'],['lens-right','視点を右へ回す']]){
      const b=field.querySelector(`.fieldCamBar [data-action="${a}"]`);if(b)b.title=t;
    }
    settings();
  }
  function settings(){
    const status=document.getElementById('gfxTimeSelect')?.closest('.campDetailBody')||document.getElementById('saveStatus')?.parentNode;
    if(!status||document.getElementById('mhControls'))return;
    const box=document.createElement('div');box.id='mhControls';
    box.setAttribute('data-no-i18n','');box.setAttribute('data-no-furigana','');
    const paint=()=>{
      const on=b=>b?'ON':'OFF';
      box.innerHTML=`<p class="campHelp"><b>${tr('徒歩視点の操作','Walk view controls')}</b><br>${help()}</p>
      <div class="campSettingButtons"><button type="button" role="switch" data-c="lock" aria-checked="${cfg.lock}">${tr('マウスで見回す（クリックで開始、Escで解除）','Mouse look (click to start, Esc to release)')}　${on(cfg.lock)}</button>
      <button type="button" role="switch" data-c="invert" aria-checked="${cfg.invert}">${tr('上下反転','Invert vertical look')}　${on(cfg.invert)}</button>
      <button type="button" role="switch" data-c="recentre" aria-checked="${cfg.recentre}">${tr('移動中に視点を背後へ戻す','Recentre behind while moving')}　${on(cfg.recentre)}</button></div>
      <label class="campHelp">${tr('視点の速さ','Look speed')} <input type="range" min="0.3" max="2.5" step="0.1" value="${cfg.sens}"> <output>${cfg.sens.toFixed(1)}</output></label>`;
    };
    const save=()=>{try{localStorage.setItem(store,JSON.stringify(cfg))}catch{}};
    box.addEventListener('click',e=>{
      const k=e.target.closest('[data-c]')?.dataset.c;if(!k)return;
      cfg[k]=!cfg[k];refusedLock=false;save();paint();box.querySelector(`[data-c="${k}"]`).focus();
    });
    box.addEventListener('input',e=>{cfg.sens=+e.target.value;box.querySelector('output').textContent=cfg.sens.toFixed(1);save()});
    status.append(box);paint();
    new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }
  const help=()=>tr(
    'WASD：移動　マウス：見回す　Shift：走る　C：歩く／小走り　Space：その場で跳ぶ　移動しながらSpace：乗り越える・縁に登る　E／F／左クリック：話す・調べる・降りる　Q／右クリック：周囲を見きわめる　[ ]：視点を45度回す<br>ゲームパッド：左スティック 移動、右スティック 見回す、RT 走る、A 話す・調べる、X 跳ぶ・登る、Y 見きわめる、LT 距離、R3 背後から見る',
    'WASD: move · Mouse: look · Shift: sprint · C: walk / jog · Space to jump · Move + Space to vault or climb · E / F / left click: talk, examine, climb down · Q / right click: survey · [ ]: turn 45°<br>Gamepad: left stick move, right stick look, RT sprint, A interact, X jump / climb, Y survey, LT distance, R3 recentre');
  function hud(halted){
    if(!prompt)mount();if(!prompt)return;
    const now=performance.now();if(now-hudAt<110)return;hudAt=now;
    const field=document.getElementById('viewField');
    field.classList.toggle('mhInsight',clock<insightUntil&&!halted);
    field.classList.toggle('mhFree',!halted);
    const set=(n,s)=>{if(n.textContent!==s)n.textContent=s};
    const w=wish(yawNow);
    if(halted||script||inCart()||mode==='air'||lift||!w||w.mag<.18){cue=null;cueAt=-9}
    else if(clock-cueAt>.1){cueAt=clock;cue=ahead(w.x,w.y)?.kind||null}
    const labels={insight:tr('見る','Survey'),run:tr('走る','Run'),jump:cue?tr(cue==='climb'?'登る':'越える',cue==='climb'?'Climb':'Over'):tr('跳ぶ','Jump')};
    for(const b of buttons.children)set(b,labels[b.dataset.do]);
    buttons.children[1].setAttribute('aria-pressed',String(runLatch));
    pad_.setAttribute('aria-label',tr('移動スティック','Movement stick'));
    const a=halted?null:fieldPrimaryDescriptor(),[act,go]=prompt.children;
    // The facing changes without crossing a tile. Keep the main button in step.
    const now2=a?a.kind+a.verb+a.target:'';if(a&&now2!==shown){shown=now2;updateSimpleFieldAction()}
    const show=a&&!script&&['interact','descend'].includes(a.kind);
    act.hidden=!show;
    if(show){set(act.children[0],'E');set(act.children[1],a.kind==='descend'||ja()?a.verb:verb(a.verb));set(act.children[2],label(a.target))}
    go.hidden=!cue||!!script;
    if(cue){set(go.children[0],'Space');set(go.children[1],cue==='climb'?tr('登る','Climb'):cue==='leap'?tr('跳び越える','Leap across'):tr('乗り越える','Vault'))}
  }
  const verb=s=>({'話す':'Talk','調べる':'Examine','開ける':'Open','入る':'Enter'}[s]||s);
  const label=s=>{try{return ja()||typeof I18N==='undefined'?s:I18N.t(s)||s}catch{return s}};

  // Walking route to the current objective for the map. Small plans only.
  let gps={k:'',path:null};
  function route(z,q){
    if(!q||z.id===POLIS||GRID_W*GRID_H>40000)return null;
    const k=[z.id,state.px,state.py,q.x,q.y].join();
    if(gps.k!==k)gps={k,path:guideWalkPath(z,q.x,q.y)};
    return gps.path;
  }
  // Name the nearest people, records and doors while surveying.
  function survey(z,markers,f){
    const name=(x,y)=>z.npcs.find(n=>n.x===x&&n.y===y&&n.role!=='chest')?.name||(z.landmarks||[]).find(n=>n.x===x&&n.y===y)?.label||
      (z.districtDoors||[]).find(n=>n.x===x&&n.y===y)?.label||(z.specialDoors||[]).find(n=>n.x===x&&n.y===y)?.label;
    markers.map(m=>[m,Math.hypot(m.x-f.x,m.z-f.z)]).sort((a,b)=>a[1]-b[1]).slice(0,9)
      .forEach(([m])=>{const n=name(m.x,m.z);if(n)m.label=label(String(n).replace(/（.*?）/g,''))});
  }

  return {frame,stride,moved,route,survey,touched(){lookAt=clock},hold,release,stop,jump,insight,key,pad,reach,direct,descend,look,help,
    get controlling(){return controlling()&&zoneId===state.zoneId},
    get walking(){return !!walk},get strolling(){return !running()&&(stroll||Math.hypot(v.x,v.y)<.9*scale())},get perched(){return free()},get onLedge(){return mode==='perch'},get running(){return running()},
    get info(){return {x:p.x,y:p.y,vx:v.x,vy:v.y,h,lift,mode,script:script?.kind||null,heading,locked,cue,cfg,walk:!!walk}}};
})();
const MH_MOVE_CSS=`
#mhPrompt{position:absolute;left:50%;bottom:17%;z-index:26;transform:translateX(-50%);display:none;flex-direction:column;align-items:center;gap:7px;pointer-events:none;font:600 15px/1.3 system-ui,sans-serif;color:#fff8e6}
#viewField.mhFree.field3d #mhPrompt{display:flex}
#mhPrompt p{margin:0;display:flex;align-items:center;gap:8px;background:#0c1c1fe0;border-radius:5px;padding:6px 13px 6px 7px;max-width:min(76vw,520px)}
#mhPrompt p[hidden]{display:none}
#mhPrompt kbd{font:700 13px/1 system-ui,sans-serif;color:#14201f;background:#fff3d2;border-radius:4px;padding:6px 8px;min-width:12px;text-align:center}
#mhPrompt b{white-space:nowrap;color:#ffdf9a}
#mhPrompt span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#viewField:has(#fieldDialogueBoxWrap:not(.hidden)) #mhPrompt{display:none!important}
#diorama{transition:filter .35s}
#viewField.mhInsight #diorama{filter:saturate(.35) brightness(.72) contrast(1.08)!important}
#viewField.mhLocked :is(.fieldUtilityBar,.fieldCamBar,#touchActions,#polisTools){opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}
#viewField.mhFree.field3d #mhStick,#viewField.mhFree.field3d #mhTouch{display:none}
#mhStick,#mhTouch{display:none;position:absolute;z-index:27;touch-action:none;user-select:none;-webkit-user-select:none}
#mhStick{left:18px;bottom:calc(20px + env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;border:2px solid #f2dfb1b0;background:#0c1c1f73}
#mhStick i{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px;border-radius:50%;background:#f3e2b9d9;box-shadow:0 2px 10px #0008}
#mhTouch{right:14px;bottom:calc(146px + env(safe-area-inset-bottom));gap:9px}
#mhTouch button{width:58px;height:58px;border-radius:50%;border:2px solid #f2dfb1b0;background:#0c1c1fc7;color:#fff4d8;font:700 13px/1.1 system-ui,sans-serif;padding:0}
#mhTouch button[aria-pressed=true]{background:#e8c57e;color:#1a211d}
#mhTouch button:active{background:#3e6a6b;color:#fff}
@media(hover:none) and (pointer:coarse){
 #viewField.mhFree.field3d #mhStick{display:block}
 #viewField.mhFree.field3d #mhTouch{display:flex}
 #viewField.mhFree.field3d.padOpen #mhStick{display:none}
 #viewField.mhFree.field3d #fieldPadToggle{display:none}
 #viewField.mhFree.field3d #mhWalkHud,#viewField.polis3d.mhFree.field3d #mhWalkHud{bottom:calc(166px + env(safe-area-inset-bottom));left:14px}
 #viewField.mhFree.field3d #mhWalkHud button{width:84px;height:84px}
 #viewField.polis3d.mhFree.field3d #polisTools{left:14px;bottom:calc(262px + env(safe-area-inset-bottom));flex-direction:column;align-items:stretch}
 #mhPrompt{bottom:auto;top:46%}
 #mhPrompt kbd{display:none}#mhPrompt p{padding-left:13px}
 #mhMoveCue{display:none!important}
}
@media(hover:none) and (pointer:coarse) and (max-height:480px){
 #viewField.polis3d.mhFree.field3d #polisTools{left:166px;bottom:calc(14px + env(safe-area-inset-bottom));flex-direction:row}
}
@media(prefers-reduced-motion:reduce){#diorama{transition:none}}
#mhControls{margin-top:14px;border-top:1px solid #8e9b633c;padding-top:10px}
#mhControls input{accent-color:#d9b86f;vertical-align:middle;width:150px}
`;
