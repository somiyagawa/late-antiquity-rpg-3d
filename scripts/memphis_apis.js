// Memphis, south court. Strabo 17.1.31: black coat, white forehead and a few
// small white areas, occasional display in the court. Their shape, the animal's
// proportions and its response to visitors are artistic choices. Continuity in
// Adda's time is uncertain (Marković, JEA, doi:10.1177/0307513319856863).
// Keep the older fallback and the two occupied cells in the site template.
function mhApisCourt(group, site, mat, sink) {
  const root=new ei();
  root.name='memphis-apis';
  root.position.set(site.x,site.y,site.z);
  root.scale.setScalar(.5); // two metres per cell, local +Z faces west
  root.rotation.y=-Math.PI/2;
  const hide=Ee('#292323'), dark=Ee('#191719'), soft=Ee('#39302e');
  const white=Ee('#eee3ce'), horn=Ee('#c1a883'), tip=Ee('#604b39'), hoof=Ee('#211b18');
  function part(parent,name,x,y,z,draw){
    const m=new Nc(),S=mhSculptor(m,p=>p,0);
    draw(S,m);
    const g=new Vt();
    for(const [key,data] of [['position',m.p],['normal',m.n],['color',m.c]])
      g.setAttribute(key,new pt(data,3));
    g.setAttribute('sway',new pt(new Float32Array(m.p.length/3),1));
    g.computeBoundingSphere();
    sink.push(g);
    const mesh=new Gt(g,mat);
    mesh.name=name;mesh.castShadow=mesh.receiveShadow=true;
    mesh.position.set(x,y,z);parent.add(mesh);
    return mesh;
  }
  function oval(S,x,y,z,w,h,d,c){
    S.loft('y',[[y-h,x,z,.002,.002],[y-h*.64,x,z,w*.78,d*.78],
      [y,x,z,w,d],[y+h*.64,x,z,w*.78,d*.78],[y+h,x,z,.002,.002]],c,{rows:6,sides:10,q:1});
  }
  part(root,'barrel',0,0,0,(S,m)=>{
    mhTube(S,0,[[1.08,-1.02,.12,.17,.18],[1.08,-.89,.311,.31,.31],
      [1.095,-.68,.364,.34,.38],[1.05,-.42,.32,.33,.36],
      [1.045,-.12,.39,.34,.466],[1.069,.21,.408,.34,.48],
      [1.124,.51,.371,.37,.49],[1.13,.68,.31,.316,.39],
      [1.14,.81,.192,.18,.26]],hide,{rows:26,sides:20,rough:.003,grain:14});
    // The pale patch belongs to the coat, without a raised white slab.
    for(let i=0;i<m.p.length;i+=3){
      const x=m.p[i],y=m.p[i+1],z=m.p[i+2];
      if(x>=-.26)continue;
      const edge=((y-1.06)/.113)**2+((z+.22+.36*(y-1.06))/.151)**2;
      const pale=1-mhStep(.42,1.39,edge);
      for(let k=0;k<3;k++)m.c[i+k]+=(white[k]-m.c[i+k])*pale;
    }
    for(const d of [-1,1])for(const fore of [true,false]){
      const x=d*(fore?.227:.242),z=(fore?.543:-.71)+d*(fore?.044:-.067);
      // Cannon bone, carpus or hock, then the broad shoulder or hindquarter.
      S.loft('y',[[.084,x,z,.057,.065],[.16,x,z-.02,.061,.072],
        [.31,x,z-.035,.046,.056],[.457,x,z-(fore?0:.117),.074,.087],
        [.62,x,z+(fore?-.055:.02),.093,.12],[.84,x,z+(fore?-.05:.073),.144,.216],
        [1.045,x*.86,z,.18,.249],[1.26,x*.74,z,.106,.123]],hide,{rows:17,sides:10});
      for(const split of [-1,1]){
        const u=x+split*.036;
        S.loft('y',[[0,u,z+.026,.033,.092],[.035,u,z+.025,.035,.094],
          [.093,u,z,.031,.065],[.121,u,z-.012,.024,.048]],hoof,{rows:4,sides:8,q:.65,cap0:true,cap1:true});
      }
    }
  });
  const head=part(root,'neck and head',0,1.19,.64,(S,m)=>{
    mhTube(S,0,[[0,-.24,.31,.29,.395],[.021,.02,.284,.31,.364],
      [.053,.252,.216,.245,.272],[.09,.451,.176,.174,.19]],hide,{rows:12,sides:14});
    // Thin folded dewlap under the throat.
    mhTube(S,0,[[-.235,-.03,.069,.10,.16],[-.31,.145,.05,.13,.20],
      [-.224,.32,.048,.164,.13],[-.072,.472,.049,.113,.105]],soft,{rows:10,sides:8});
    const start=m.p.length;
    mhTube(S,0,[[.08,.34,.15,.132,.18],[.116,.479,.197,.19,.223],
      [.05,.609,.179,.169,.155],[-.085,.738,.126,.115,.107],
      [-.182,.833,.125,.091,.082]],hide,{rows:16,sides:18});
    for(let i=start;i<m.p.length;i+=3){
      const x=m.p[i],y=m.p[i+1],z=m.p[i+2];
      if(z>.54&&y>.036&&Math.abs(x)<.019+.33*y&&z>.72-.69*y)
        for(let k=0;k<3;k++)m.c[i+k]=white[k];
    }
    oval(S,0,-.187,.838,.146,.103,.127,Ee('#544442'));
    for(const d of [-1,1]){
      oval(S,d*.073,-.166,.94,.033,.024,.023,dark);
      oval(S,d*.163,.095,.619,.041,.034,.049,soft);
      oval(S,d*.183,.093,.636,.024,.022,.028,Ee('#120e0b'));
      oval(S,d*.201,.10,.647,.005,.005,.005,white);
      S.loft('y',[[.174,d*.107,.468,.078,.086],[.279,d*.194,.46,.064,.069],
        [.354,d*.279,.48,.043,.048],[.435,d*.325,.533,.025,.028],
        [.512,d*.316,.598,.003,.003]],horn,{rows:10,sides:9,cell:j=>j>6?tip:horn});
    }
  });
  const jaw=part(head,'jaw',0,-.066,.558,S=>{
    mhTube(S,0,[[0,0,.123,.08,.08],[-.095,.107,.115,.064,.081],
      [-.198,.236,.096,.054,.055],[-.217,.306,.068,.033,.038]],soft,{rows:8,sides:10});
  });
  const ears=[-1,1].map(d=>part(head,'ear',d*.137,.086,.462,S=>{
    // Section through a cupped pinna, from the lower rim around the
    // inner face and back across the dark outer surface. Local +Z is forward.
    const inner=Ee('#714d40'),rim=Ee('#48332c');
    const section=[[-1,.18],[-.83,.51],[-.5,.04],[0,-.16],[.5,.04],
      [.83,.51],[1,.18],[.72,-.27],[0,-.5],[-.72,-.27]];
    const rings=[[-.014,.029],[.025,.038],[.065,.06],[.108,.072],
      [.15,.068],[.19,.052],[.225,.033],[.247,.015],[.256,.002]];
    const grid=rings.map(([u,r])=>section.map(([v,w])=>
      [d*u,.18*u+r*v,.35*u+r*w]));
    S.skin(grid,hide,{inside:[d*.108,.019,.012],cap1:true,
      cell:(j,i)=>i>5?hide:i===0||i===5||j===0||j>5?rim:inner});
  }));
  const tail=part(root,'tail',0,1.284,-.92,S=>{
    mhTube(S,0,[[0,0,.042,.046,.044],[-.205,-.121,.029,.031,.03],
      [-.48,-.154,.024,.025,.022],[-.82,-.136,.015,.016,.018]],soft,{rows:10,sides:7});
    oval(S,0,-.875,-.128,.051,.15,.044,dark);
  });
  // Bend the lower tail and switch from their rest coordinates. Keep the
  // existing mesh, its shadow and normals together, including the tuft.
  const attr=tail.geometry.attributes;
  const rest=attr.position.array.slice(),norm=attr.normal.array.slice();
  const pivot=-.35;
  // Allow for lateral displacement beyond the straight tail's sphere.
  tail.geometry.boundingSphere.radius+=.38;
  let lastBend=0;
  function bendSwitch(angle){
    if(angle===lastBend||(angle!==0&&Math.abs(angle-lastBend)<.004))return;
    lastBend=angle;
    const c=Math.cos(angle),s=Math.sin(angle);
    const pos=attr.position.array,n=attr.normal.array;
    for(let i=0;i<rest.length;i+=3){
      const y=rest[i+1]-pivot;
      if(y>=0)continue;
      pos[i]=rest[i]*c-y*s;
      pos[i+1]=pivot+rest[i]*s+y*c;
      n[i]=norm[i]*c-norm[i+1]*s;
      n[i+1]=norm[i]*s+norm[i+1]*c;
    }
    attr.position.needsUpdate=attr.normal.needsUpdate=true;
  }
  group.add(root);
  let look=0,wake=0,lastF=Infinity,lastS=Infinity,still=0;
  const listen=[0,0];
  // Share the forehead position with spectators without a scene traversal.
  const focus=new O(site.x-.64,site.y+.66,site.z);
  function update(player,dt,t){
    const forward=site.x-player.x,side=player.z-site.z;
    const distance=Math.hypot(forward-.44,side);
    if(distance>18){
      root.visible=false;look=wake=listen[0]=listen[1]=0;lastF=Infinity;
      return;
    }
    root.visible=true;
    // Accumulate sub-step movement, ignoring tiny camera/position jitter.
    const h=Math.min(dt,.125);
    if(Math.hypot(forward-lastF,side-lastS)>.055){
      lastF=forward;lastS=side;still=0;
    }else still=Math.min(5,still+h);
    // Let the head settle if a visitor waits quietly. A fresh step
    // restores attention through the same neck lag, never a pose jump.
    const alert=1-.87*mhStep(1.5,4.5,still);
    const near=alert*(1-mhStep(1.05,3.5,distance))*mhStep(-.75,.25,forward);
    const gain=1-Math.exp(-h*4);
    // The nearer ear leads a short glance. No side is chosen directly
    // behind the animal, and a motionless visitor soon loses its attention.
    const flank=mhStep(.22,.82,Math.abs(side))*(1-mhStep(1.46,1.96,distance));
    const hearing=listen[1]-listen[0];
    const glance=hearing*mhStep(.3,.85,Math.abs(hearing))*flank*(1-near);
    const tracking=near*yt(Math.atan2(side,Math.max(.18,forward-.31)),-.64,.64);
    wake+=(near+.44*Math.abs(glance)-wake)*gain;
    // Release the glance as the visitor passes beyond the hindquarters.
    const release=mhStep(.65,1.25,-forward);
    look+=(tracking+.46*glance-look)*(1-Math.exp(-h*(4+5*release)));
    // Approx. 70 chews/min as a modern comparison (Atif et al. 2025).
    // Use one cycle for opening and lateral travel, a quarter turn apart.
    const phase=t*(Math.PI*70/30),chew=.5+.5*Math.cos(phase);
    const motion=1-.85*wake;
    const sweep=Math.max(0,Math.sin(t*.86))**14;
    head.rotation.set(.18-.26*wake+.043*Math.sin(t*1.21),look+.044*Math.sin(t*.79),.042*look);
    focus.set(0,.145,.625).applyQuaternion(head.quaternion).add(head.position)
      .multiplyScalar(root.scale.x).applyQuaternion(root.quaternion).add(root.position);
    jaw.rotation.set(.063*chew*motion,.028*Math.sin(phase)*motion,0);
    // Asymmetric ear postures are observed in modern cattle (de Oliveira
    // and Keeling, 2018, fig. 1, PMCID PMC5931453). Following a passer-by
    // and the timing here are imagined, not evidence about the sacred bull.
    const behind=(1-mhStep(-.62,.32,forward))*(1-mhStep(2,3,distance))
      *(1-mhStep(.32,1.65,still));
    const orient=mhStep(-.6,.6,side);
    for(let i=0;i<2;i++){
      const d=i?1:-1,prick=.22*wake+.19*d*look;
      const target=behind*(i?orient:1-orient);
      const turn=listen[i]+(target-listen[i])*(1-Math.exp(-h*(target>listen[i]?11:5)));
      listen[i]=turn;
      const flick=.32*Math.max(0,Math.sin(t*2.4+i*3))**22;
      ears[i].rotation.set(-.28*turn,d*(1.07*turn-prick),
        d*(prick-.19+.27*turn+flick*(1-turn)));
    }
    const slow=.09*Math.sin(t*1.14),swing=.39*sweep*Math.sin(t*5.3);
    tail.rotation.z=slow+swing;
    // A loose tip follows the root through a reversal. Use elapsed time
    // rather than frame history so a return from culling cannot snap it.
    const lag=t-.13;
    const follow=.55*Math.max(0,Math.sin(lag*.86))**14*Math.sin(lag*5.3);
    bendSwitch((follow-swing-.3*slow)*(1-mhStep(5,8,distance)));
  }
  update.focus=focus;
  return update;
}

// Strabo, Geography 17.1.31 mentions visitors seeing Apis in the court.
// The following exchange is imagined, not a reconstruction of a ritual.
// Keep attention on the actual animal. One spectator acknowledges a visitor
// who pauses alongside, then directs their gaze back to the animal.
function mhApisVisitors(visible,focus,hero,people,dt){
  for(const q of visible){
    const f=q.it;
    if(!f||!q.p.watchApis)continue;
    f.lookTarget=focus;
    if(q.p.watchApis!=='show')continue;
    const v=f.apisVisit||(f.apisVisit={x:0,z:0,still:0,elapsed:0,away:0,
      pointing:0,nod:0,eye:new O()});
    const x=q.slot.x,z=q.slot.z,heading=q.route.heading;
    const dx=hero?hero.x-x:0,dz=hero?hero.z-z:0,d=Math.hypot(dx,dz);
    const front=dx*Math.sin(heading)+dz*Math.cos(heading);
    const beside=hero&&d<1.85&&front>-.36*d;
    if(beside){
      if(Math.hypot(hero.x-v.x,hero.z-v.z)>.085){
        v.x=hero.x;v.z=hero.z;v.still=0;
      }else v.still+=dt;
      if(!v.elapsed&&v.still>=.42)v.elapsed=dt;
      v.away=0;
    }else{
      v.still=0;
      if(!hero||d>2.45||front<-.7*d)v.away+=dt;
      else v.away=0;
      if(v.away>.55)v.elapsed=0;
    }
    const t=v.elapsed;
    if(t>0)v.elapsed=Math.min(3,t+dt);
    if(beside&&t>0&&t<.65)f.lookTarget=v.eye.set(hero.x,f.pos.y+.9,hero.z);
    v.nod=beside&&t>0&&t<.6?Math.sin(t*Math.PI/.6)**2:0;
    // Fold the arm before a bystander enters its reach, even mid-gesture.
    let room=1;
    if(t>0||v.pointing>0)for(const p of people){
      if(p===q.slot)continue;
      const gap=Math.hypot(p.x-x,p.z-z)-p.radius;
      room=Math.min(room,mhStep(.50,.72,gap));
    }
    const lift=beside?mhStep(.62,1.18,t)*(1-mhStep(1.78,2.55,t)):0;
    v.pointing=Math.min(room,v.pointing+(lift-v.pointing)*(1-Math.exp(-dt*12)));
    if(v.pointing<.0001)v.pointing=0;
  }
}
function mhApisGesture(f,o){
  const v=f.apisVisit,k=v.pointing;
  o.head.rotation.x+=.105*v.nod;
  if(!k)return;
  o.torso.rotation.x+=.043*k;
  // Keep the other forearm under the mantle. Lead with a bent elbow,
  // then extend the bare hand just below shoulder level.
  for(const a of o.arms)if(a.side===1){
    const bend=.37*Math.sin(Math.PI*k);
    a.shoulder.rotation.x+=(-1.17-a.shoulder.rotation.x)*k;
    a.shoulder.rotation.z+=.085*k;
    a.elbow.rotation.x+=(-.32-a.elbow.rotation.x)*k-bend;
    a.elbow.rotation.z-=.18*k;
  }
}
