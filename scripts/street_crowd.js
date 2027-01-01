/*mh-crowd*/Re.__mhAt=Q;
if(Re.crowd?.length){
  const R=Re.crowdR||30,cap=Math.round((Re.crowdMax||40)*($e==="low"?.5:$e==="high"?1.3:1));
  const candidates=[],placed=[];
  for(const p of Re.crowd){
    // Reject distant segments without evaluating thousands of schedules.
    if(Math.max(Math.abs(p.cx-Q.x),Math.abs(p.cz-Q.z))>R*1.25+p.len*.5)continue;
    const actor=Ct.get("crowd:"+p.id), route=mhStreetRoute(p,De);
    let d=Math.max(Math.abs(route.x-Q.x),Math.abs(route.z-Q.z))*(actor?.8:1);
    if(p.trade&&d<4)d*=.33;
    if(d<=R)candidates.push({p,d,route,actor});
  }
  candidates.sort((a,b)=>a.d-b.d);
  const visible=candidates.slice(0,cap);
  for(const {p,route} of visible)if(!p.len)placed.push(route);
  for(const {p,d,route,actor} of visible){
    const id="crowd:"+p.id;
    if(ge.street&&p.len>0&&d<9)mhMakeRoom(route,p,actor,Re,Q,ge,placed,ee);
    if(p.len)placed.push(route);
    if(ge.street&&mhWalkOccludes(route,Q))continue;
    if(mhLater(id))continue;
    const {x,z}=route,it=tt(id,p.key,p,x,z);
    it.animK=p.k||1;
    it.laneShift=route.shift||0;
    it.routeMotion=p.len?route:null;
    it.targetHeading=route.heading;
    if(!actor)it.heading=route.heading;
    it.setPosition(x,H(x,z),z);it.lookTarget=null;
  }
}
