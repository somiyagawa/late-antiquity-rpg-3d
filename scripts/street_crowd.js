/*mh-crowd*/Re.__mhAt=Q;
if(Re.crowd?.length||Re.__mhHerd||ge.street?.wagons?.length){
  const R=Re.crowdR||30,cap=Math.round((Re.crowdMax||40)*($e==="low"?.5:$e==="high"?1.3:1));
  const candidates=[],reserved=[],s=Re.fieldFigureScale||1,dt=Math.min(.125,ee);
  const bodies=Re.__mhBodies=[];
  const add=(x,z,radius)=>{const o={x,z,x0:x,z0:z,radius};reserved.push(o);return o};
  const cart=ge.street?.cart;
  const grounded=mhF?.floor==null||(mhF.floor-H(Q.x,Q.z))<.91*s;
  const hero=grounded?add(Q.x,Q.z,cart?.21:.218*s):null;
  if(cart)for(const d of [.35,.68])add(Q.x+Math.sin(ge.street.heading)*d,Q.z+Math.cos(ge.street.heading)*d,.15);
  for(const g of ge.street?.guards||[])add(g.x,g.y,.22*s);
  for(const w of ge.street?.wagons||[]){
    for(const [d,r] of [[0,.19],[.37,.14],[.66,.13]]){
      const a=add(w.x+d*Math.sin(w.h),w.y+d*Math.cos(w.h),r);
      a.vehicle=w.id;bodies.push(a);
    }
  }
  for(const n of ge.npcs)add(n.x,n.z,.225*s);
  Re.__mhStreetFrame={hero,people:reserved,bodyFits:ge.bodyFits};
  for(const a of Re.__mhHerd?.values()||[]){
    if(a.walks&&!a.started)continue;
    for(const slot of mhBeastSlots(a)){
      slot.x0=slot.x;slot.z0=slot.z;
      reserved.push(slot);bodies.push(slot);
    }
  }
  for(const p of Re.crowd||[]){
    if(Math.max(Math.abs(p.cx-Q.x),Math.abs(p.cz-Q.z))>R*1.25+p.len*.5)continue;
    const actor=Ct.get("crowd:"+p.id),clock=actor?.streetTime!=null?actor.streetTime+dt:De;
    const route=mhStreetRoute(p,clock),pos=actor?.pos||route;
    let d=Math.max(Math.abs(pos.x-Q.x),Math.abs(pos.z-Q.z))*(actor?.8:1);
    if(p.trade&&d<4)d*=.33;
    if(d<=R)candidates.push({p,d,route,actor,clock});
  }
  const visible=candidates.sort((a,b)=>a.d-b.d).slice(0,cap);
  // Existing bodies reserve their space before the first pedestrian moves.
  visible.sort((a,b)=>Number(!!b.actor)-Number(!!a.actor)||Number(!!a.p.len)-Number(!!b.p.len)||String(a.p.id).localeCompare(String(b.p.id)));
  for(const q of visible)if(q.actor){
    const pos=q.actor.pos;q.slot=add(pos.x,pos.z,.218*s);
  }
  for(const q of visible){
    const {p,route,actor}=q,id="crowd:"+p.id;
    if(mhLater(id))continue;
    if(!q.slot)q.slot=add(route.x,route.z,.218*s);
    if(p.len>0){
      mhMakeRoom(route,p,actor,Re,grounded?Q:{x:Infinity,z:Infinity},ge,reserved,q.actor?dt:0,q.slot);
    }
    if(!mhStreetStep(q,reserved,Re,ge,dt,s)){
      reserved.pop();continue;
    }
    const {x,z}=route,it=tt(id,p.key,p,x,z);
    q.it=it;it.streetTime=q.clock;
    it.animK=p.k||1;it.laneShift=route.shift||0;
    it.routeMotion=p.len?route:null;
    it.targetHeading=route.heading;
    if(!actor)it.heading=route.heading;
    it.setPosition(x,H(x,z),z);it.lookTarget=null;
    it.root.visible=!(ge.street&&Math.hypot(x-Q.x,z-Q.z)>.63*s&&mhWalkOccludes(route,Q));
    bodies.push(q.slot);
  }
  mhStreetTalk(visible,De,dt,reserved,s);
  if(qe?.apis)mhApisVisitors(visible,qe.apis.focus,hero,reserved,dt);
  if(Re.id==='alexandria_polis')mhMarketVisit(visible,cart?null:hero,dt,reserved,gt.heading);
}else if(Re.__mhBodies){Re.__mhBodies=null;Re.__mhStreetFrame=null;}
