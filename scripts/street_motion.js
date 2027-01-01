// Street locomotion. Use the same simulation clock even if a figure was culled.
// Integrate a trapezoidal speed profile, with two short steps for the turn.
function mhStreetRoute(p, time) {
  if (!(p.len > 0 && p.v > 0)) return {x:p.x0,z:p.z0,pace:0,heading:p.h||0};
  const cruise=p.len/p.v, ramp=Math.min(.62,cruise*.3);
  const pause=.93+.77*(.5+.5*Math.sin(p.ph*29.6));
  const moving=cruise+ramp, leg=moving+pause;
  const phase=(time/leg+p.ph)%2, back=phase>=1;
  const t=(phase%1)*leg, left=Math.max(0,moving-t);
  const travel=t<ramp?t*t/(2*ramp):t<cruise?t-.5*ramp:cruise-left*left/(2*ramp);
  const u=back?1-travel/cruise:travel/cruise;
  const dx=p.x1-p.x0, dz=p.z1-p.z0;
  const turn=mhStep(.10,.86,(t-moving)/pause);
  const spin=p.ph<1?1:-1;
  return {x:p.x0+u*dx,z:p.z0+u*dz,pace:Math.min(1,t/ramp,left/ramp),
    heading:Math.atan2(dx,dz)+(back?Math.PI:0)+spin*Math.PI*turn,
    pivot:Math.sin(Math.PI*turn)**2,turn};
}

// Only the visible walking figures yield. Measure predicted clearance in
// the route frame, so a head-on pair passes on opposite sides. A small
// steering memory keeps the same side until the obstacle is behind them.
// Solve one short stride against both last and accepted positions. Keep
// the original route clock local to each figure while it queues.
function mhStreetStep(item,reserved,zone,frame,dt,s){
  const {actor,route:r,p,slot}=item,rad=slot.radius;
  const start=actor?.pos||r,ox=start.x,oz=start.z;
  function floor(x,z){
    if(frame.bodyFits)return frame.bodyFits(x,z,rad*.78);
    const k=rad*.71;
    for(const a of [-k,k])for(const b of [-k,k]){
      const tile=zone.grid[Math.round(z+b)]?.[Math.round(x+a)];
      if(!tile||"FRW#~BCTHML".includes(tile))return false;
    }
    return !zone.furniture?.some(q=>Math.abs(q.x-x)<.45+k&&Math.abs(q.y-z)<.45+k);
  }
  function clear(x,z){
    for(const other of reserved){
      if(other===slot)continue;
      const R=rad+other.radius,dx=x-other.x,dz=z-other.z;
      if(dx*dx+dz*dz<R*R-1e-9)return false;
      if(!actor)continue;
      const ax=ox-other.x0,az=oz-other.z0,vx=dx-ax,vz=dz-az;
      const dot=ax*vx+az*vz;
      if(dot>=0)continue;
      const t=Math.min(1,-dot/(vx*vx+vz*vz));
      if((ax+t*vx)**2+(az+t*vz)**2<R*R-1e-9)return false;
    }
    return true;
  }
  function place(x,z){
    if(!clear(x,z)||!floor(x,z))return false;
    slot.x=x;slot.z=z;return true;
  }
  if(!actor){
    // Never materialise inside an existing figure when entering view.
    if(!clear(r.x,r.z)){
      if(p.trade)return false;
      let found=false;
      for(let n=0;n<16&&!found;n++){
        const a=n*2.39996,dist=(.47+.021*n)*s;
        found=place(r.x+dist*Math.sin(a),r.z+dist*Math.cos(a));
      }
      if(!found)return false;
    }
  }else{
    const dx=r.x-ox,dz=r.z-oz,len=Math.hypot(dx,dz);
    const stride=Math.min(len,dt*(Math.max(p.v||0,.42*s)+.67*s));
    const ux=dx/Math.max(.00001,len),uz=dz/Math.max(.00001,len);
    let moved=false;
    if(stride>1e-7){
      const side=actor.yieldSide||1;
      for(const turn of [0,.57,-.57,1.10,-1.10,1.55,-1.55]){
        const a=turn*side,c=Math.cos(a),b=Math.sin(a),step=stride*(turn?.79:1);
        if(place(ox+step*(ux*c+uz*b),oz+step*(uz*c-ux*b))){
          if(turn)actor.yieldSide=Math.sign(a);
          moved=true;break;
        }
      }
    }
    const distance=Math.hypot(slot.x-ox,slot.z-oz);
    if(p.len){
      const lag=Math.hypot(slot.x-r.x,slot.z-r.z);
      if(!moved&&len>1e-5||lag>.29*s)item.clock=actor.streetTime??item.clock;
      const pace=Math.min(1,distance/Math.max(.00001,dt*(p.v||s)));
      r.pace=pace;
      if(distance>1e-5&&!r.pivot){
        const yaw=Math.atan2(slot.x-ox,slot.z-oz);
        r.heading+=yt(Math.atan2(Math.sin(yaw-r.heading),Math.cos(yaw-r.heading)),-.77,.77);
      }
    }
  }
  r.x=slot.x;r.z=slot.z;
  return true;
}
function mhMakeRoom(route, p, actor, zone, player, frame, others, dt, self) {
  const dx=(p.x1-p.x0)/p.len, dz=(p.z1-p.z0)/p.len;
  const direction=Math.sin(route.heading)*dx+Math.cos(route.heading)*dz>=0?1:-1;
  const old=actor?.laneShift||0;
  let goal=0, pressure=0;
  function avoid(x,z,r) {
    const ax=x-route.x,az=z-route.z;
    if(Math.abs(ax)>1.65||Math.abs(az)>1.65)return;
    const ahead=direction*(ax*dx+az*dz), across=ax*dz-az*dx;
    if(ahead < -r*1.3 || ahead>r*2.7 || Math.abs(across)>=r)return;
    const weight=1-mhStep(.42,1,Math.abs(ahead)/(ahead<0?1.3*r:2.7*r));
    const side=Math.abs(across)<.055?(Math.abs(old)>.025?Math.sign(old):direction):-Math.sign(across);
    const needed=(r-Math.abs(across))*weight;
    if(needed>pressure){pressure=needed;goal=side*needed}
  }
  const scale=zone.fieldFigureScale||.45;
  const f=frame.free;
  avoid(player.x,player.z,frame.street?.cart?.57:.77*scale);
  if(f?.speed>0){
    const ahead=Math.min(.86*scale,.21*f.speed);
    avoid(player.x+Math.sin(f.heading)*ahead,player.z+Math.cos(f.heading)*ahead,.73*scale);
  }
  for(const q of frame.street?.wagons||[])avoid(q.x,q.y,.53);
  for(const q of frame.npcs)avoid(q.x,q.z,.63*scale);
  for(const q of others)if(q!==self)avoid(q.x,q.z,.56*scale);
  const offset=old+(goal-old)*(1-Math.exp(-dt*(goal?5.4:2.7)));
  const safe=k=>zone.grid[Math.round(route.z-dx*k)]?.[Math.round(route.x+dz*k)]==='.';
  let shift=offset;
  // Check the entire short move, both sides of a tile corner included.
  for(let n=0;n<4&&(!safe(shift)||!safe(.5*shift));n++)shift*=.5;
  if(!safe(shift)||!safe(.5*shift))shift=0;
  route.x+=dz*shift;route.z-=dx*shift;
  route.shift=shift;
  // Turn the shoulders into a sidestep without spinning the feet sideways.
  if(route.pace>.35)route.heading+=direction*yt((shift-old)/Math.max(dt,.012),-.34,.34);
}

// Ankle height is measured from the sole. In support, pay out one unit of
// local foot travel per unit of root travel. The raised foot recovers with
// continuous velocity. At a jog there is a short unsupported interval.
// Capture each sandal at contact. Resolve small course changes in local
// space and relax the anchor as the heel lifts. A teleport invalidates it.
function mhPlant(fig,leg,u,swing,z,dx,k){
  const c=leg.support||(leg.support={live:false});
  const ca=Math.cos(fig.heading),sa=Math.sin(fig.heading),pos=fig.pos;
  const size=fig.root.scale.x*(fig.spec.height||1),x=leg.hip.position.x+dx;
  if(u<c.u||k<.12||swing>.32)c.live=false;
  c.u=u;
  if(!c.live&&swing===0&&k>=.12){
    c.x=pos.x+size*(x*ca+z*sa);c.z=pos.z+size*(z*ca-x*sa);
    c.yaw=fig.heading;c.live=true;
  }
  c.lateral=dx;c.forward=z;c.twist=0;
  if(c.live){
    const ax=(c.x-pos.x)/size,az=(c.z-pos.z)/size;
    const ex=ax*ca-az*sa-x,ez=ax*sa+az*ca-z,r=Math.hypot(ex,ez);
    if(r>.29){c.live=false;return c}
    const lock=mhStep(.12,.60,k)*(1-mhStep(0,.32,swing))*Math.min(1,.067/Math.max(.001,r))*(1-mhStep(.12,.29,r));
    c.lateral+=ex*lock;c.forward+=ez*lock;
    c.twist=yt(Math.sin(c.yaw-fig.heading),-.23,.23)*lock;
  }
  return c;
}
function mhAnkle(l,down,z,lateral,tip=0,twist=0){
  const roll=Math.atan2(lateral,down),h=Math.hypot(down,lateral);
  const a=.241,b=.239,bend=Math.acos(yt((h*h+z*z-a*a-b*b)/(2*a*b),-1,1));
  const pitch=-Math.atan2(z,h)-Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend));
  l.hip.rotation.set(pitch,0,roll,'ZXY');l.knee.rotation.x=bend;
  const foot=l.knee.userData.ankle;
  if(foot){
    foot.rotation.set(-pitch-bend,0,-roll,'XYZ');
    if(tip)foot.rotateX(tip);
    if(twist)foot.rotateY(twist);
  }
}
function mhFootfall(fig, distance, dt, run, amount) {
  const s=fig.spec,o=fig.rig, long=s.len!=='knee';
  const size=Math.max(.05,fig.root.scale.x*(s.height||1));
  const stride=(long?.635:.704)*mhGait(fig).stride+run*.44;
  const length=stride*Math.max(.17,amount);
  const advance=Math.min(Math.max(0,distance)/size,length*dt*(1.66+.56*run));
  const phase=fig.stepPhase=((fig.stepPhase??((s.seed||0)%101)/101)+advance/length)%1;
  const theta=phase*2*Math.PI, beat=Math.cos(theta), weight=Math.sin(theta);
  const k=amount, stance=.535-.168*run;
  const shift=(.017-.007*run)*weight*k;
  const reach=k*stride*(stance*.5-Math.min(stance,phase%.5));
  // A fully extended supporting leg is .48 units long. Cap the hip at
  // contact so that even a tall runner doesn't float above the paving.
  const ceiling=.04+Math.sqrt(.478**2-reach*reach-shift*shift);
  const pelvis=Math.min(ceiling,.517-k*(.006+.032*beat*beat+run*(.027-.04*beat*beat)));
  o.body.position.x=shift;o.body.position.y=pelvis;
  o.body.rotation.set(0,0,0);
  o.torso.rotation.y=k*(.081+.043*run)*(beat+.14*weight);
  o.torso.rotation.z-=shift*1.7;
  o.skirt.rotation.x=k*(-.032+.022*weight);
  o.skirt.scale.set(1+.06*k,1,1+(.17+.14*run)*k*Math.abs(beat));
  o.skirt.rotation.y=-k*.082*beat;
  o.skirt.rotation.z=shift;
  o.head.rotation.y-=o.torso.rotation.y*.77;
  o.head.rotation.z=-.64*o.torso.rotation.z;
  for(const l of o.legs){
    const u=(phase+(l.side<0?.5:0))%1;
    const swing=Math.max(0,(u-stance)/(1-stance));
    const lift=k*Math.sin(Math.PI*swing)**2;
    const tip=lift*(.14+(.43+.21*run)*Math.cos(Math.PI*swing));
    const ankle=.04*Math.cos(tip)+(tip>0?.122:-.038)*Math.sin(tip)+lift*(.034+run*(long?.049:.081));
    const z=k*stride*(stance*.5-u+swing*swing*(3-2*swing));
    const c=mhPlant(fig,l,u,swing,z,.009*l.side*lift,k);
    mhAnkle(l,pelvis-ankle,c.forward,c.lateral-shift,tip,c.twist);
  }
  for(const a of o.arms){
    const side=a.side, props=s.props||[];
    if(side<0&&(s.sling||mhGait(fig).load))continue;
    if(side<0&&props.includes('staff')){
      a.shoulder.rotation.set(.12+.04*beat*k,0,-.12);
      a.elbow.rotation.x=-1.14-.035*beat*k;
      continue;
    }
    const held=props.includes(side<0?'scroll':'codex'), wrapped=side>0&&s.mantle;
    const swing=side*(beat+.18*weight);
    const target=held?-.22+.06*swing:.08+(wrapped?.14:.31+run*.25)*swing;
    a.shoulder.rotation.x+=(target-a.shoulder.rotation.x)*k;
    const elbow=held?-.99:wrapped?-.54:-.26-.82*run+.13*swing;
    a.elbow.rotation.x+=(elbow-a.elbow.rotation.x)*k;
  }
}

// A change of support when idle, and a short nod on an occasional phrase.
// Never move a specialist's tools or reset a conversation's eye target.
function mhListen(fig,time,talk) {
  const o=fig.rig,seed=fig.idleSeed;
  const breath=Math.sin(time*(1.33+.055*(seed%5))+seed*3);
  const rest=Math.sin(time*.58+seed);
  const nod=mhStep(.48,.98,Math.sin(time*1.71+seed))*Math.sin(time*5.2+seed);
  o.torso.scale.y=1+.006*breath;
  o.head.rotation.x+=.011*breath+.062*talk*nod;
  o.head.rotation.z=.025*rest*(1-.7*talk);
  const follow=fig.look.x*.18;
  o.torso.rotation.y=.026*rest+.05*talk*nod+follow;
  o.head.rotation.y-=follow;
  o.torso.rotation.z+=.014*rest+.011*talk*nod;
  o.torso.rotation.x+=.009*breath+.023*talk;
  if(!talk&&fig.lookTarget)o.head.rotation.x+=.027*nod;
  o.skirt.rotation.z=.009*rest;
}
