// Shared field meshes, in the same local metres and joint axes as mhAnimalParts.
// The crease behind the shoulder, flank, sloping croup and chest have distinct
// cross sections. The distal legs narrow above the fetlocks and widen at the hoof.
const mhBurro={...MH_ANIMALS.donkey,
  trunk:[[1.01,-.703,.065,.105,.099],[1.03,-.62,.182,.183,.19],[1.03,-.49,.225,.207,.235],[1.015,-.315,.215,.189,.232],[1.015,-.19,.232,.165,.282],[1.01,.04,.251,.162,.315],[1.02,.235,.238,.175,.31],[1.04,.335,.22,.191,.31],[1.038,.458,.225,.185,.301],[.994,.605,.161,.159,.235],[.982,.682,.091,.095,.122]],
  neck:[[.027,-.084,.17,.195,.212],[.096,.073,.148,.178,.185],[.206,.192,.118,.163,.148],[.304,.284,.097,.136,.124],[.406,.371,.086,.112,.091],[.455,.423,.075,.075,.066]],
  head:[[.028,-.074,.05,.067,.066],[.022,.006,.094,.099,.113],[.001,.096,.095,.085,.125],[-.058,.171,.078,.067,.087],[-.129,.248,.067,.062,.073],[-.18,.304,.059,.061,.065],[-.215,.352,.066,.067,.067],[-.25,.393,.069,.052,.056],[-.27,.406,.055,.04,.042],[-.289,.418,.012,.012,.014]],
  jaw:[[-.06,.023,.069,.038,.07],[-.118,.123,.059,.043,.047],[-.178,.226,.043,.025,.039],[-.254,.321,.042,.023,.035],[-.273,.355,.025,.015,.017]],
  fore:[.132,.805,.428],foreUp:[[.182,.006,.079,.084,.099],[.09,.022,.1,.128,.12],[-.018,-.009,.081,.086,.113],[-.127,-.016,.056,.052,.077],[-.265,.018,.042,.04,.051],[-.342,.049,.037,.037,.043],[-.394,.057,.045,.042,.048]],
  foreLow:[[.023,0,.036,.031,.032],[-.008,0,.045,.046,.044],[-.065,-.007,.033,.033,.04],[-.204,-.033,.025,.029,.039],[-.301,-.05,.032,.037,.046],[-.353,-.054,.029,.033,.032],[-.388,-.037,.033,.036,.035],[-.403,-.031,.041,.044,.038],[-.434,-.027,.045,.06,.04],[-.445,-.027,.045,.061,.042]],
  hind:[.132,.907,-.485],hindUp:[[.179,.005,.084,.107,.144],[.068,-.004,.102,.153,.152],[-.08,.015,.096,.157,.128],[-.199,.076,.074,.091,.117],[-.322,-.035,.054,.061,.073],[-.423,-.103,.038,.048,.051],[-.459,-.116,.043,.051,.049]],
  hindLow:[[.021,-.002,.038,.036,.045],[-.016,-.005,.046,.049,.049],[-.085,.014,.033,.038,.041],[-.252,.038,.026,.031,.037],[-.352,.048,.031,.036,.047],[-.399,.062,.03,.032,.034],[-.421,.086,.036,.041,.038],[-.439,.097,.043,.045,.041],[-.467,.104,.046,.059,.042],[-.477,.104,.046,.062,.042]]
};
// A rolled edge, two courses of reed binding, wound handles and a striped blanket.
// Cart animals have a breast band and girth instead of laden panniers.
function mhBurroTack(S,draught,variant){
  const leather=Ee('#553125'),reed=Ee('#b98547'),wax=Ee('#e7bf7c'),edge=Ee('#693b1d');
  const dye=Ee(['#77382a','#315457','#965125','#776137'][variant%4]);
  function wrap(z,w,x,y,r,c){
    S.loft('z',[[z-w/2,0,y,x,r,r],[z+w/2,0,y,x,r,r]],c,{sides:16,rows:1,q:.92});
  }
  if(draught){
    wrap(.147,.082,.253,1.007,.326,leather);
    wrap(.163,.01,.256,1.007,.329,wax);
    const band=[[.902,0,.458,.266,.234,.098],[.975,0,.458,.27,.24,.099],[.992,0,.458,.27,.24,.099]];
    S.loft('y',band,leather,{sides:18,rows:3,q:.76,cell:j=>j===2?wax:leather});
    for(const s of [-1,1])mhTube(S,s*.263,[[.918,.415,.024,.032,.023],[.968,.412,.02,.035,.024],[1.018,.405,.016,.027,.02]],wax,{rows:3,sides:6});
    return;
  }
  S.loft('y',[[1.122,0,-.021,.298,.285,.283],[1.176,0,-.018,.296,.274,.271],[1.209,0,-.015,.231,.255,.245],[1.227,0,-.014,.137,.239,.219]],dye,{rows:9,sides:14,q:.7,cap1:true,cell:j=>j===3||j===5?wax:dye});
  for(const s of [-1,1]){
    const x=.32*s;
    S.loft('y',[[.779,x,-.021,.086,.158,.157],[.834,x,-.021,.115,.194,.19],[1.076,x,-.016,.134,.242,.236],[1.103,x,-.016,.138,.245,.239],[1.126,x,-.016,.129,.236,.23]],
      reed,{rows:14,sides:14,q:.75,cap0:true,cell:(j,i)=>j===1||j===10||j===13?edge:j===12?wax:vi(reed,wax,((i+j)%2)*.28),
        relief:(a,y,t)=>({d:.0027*Math.sin(y*128+Math.sin(7*t)),tone:.93+.13*Math.sin(7*t+y*126)})});
    S.loft('y',[[1.101,x,-.016,.128,.234,.226],[1.132,x,-.014,.112,.207,.2],[1.146,x,-.016,.061,.146,.15]],Ee('#966438'),{sides:12,rows:3,q:.79,cap1:true});
    for(const offset of [-.14,.12]){
      S.loft('z',[[offset-.012,x,.968,.138,.189,.199],[offset+.012,x,.968,.138,.189,.199]],leather,{sides:12,rows:1,q:.63});
    }
  }
}
// Concentric rings projected on the side of the skull. The lid surrounds
// a dark cornea. The muzzle uses the same construction with an inset centre.
function mhFurDetails(parts,kind,A,coat,pale,dark,part,rest){
  const sculpt=name=>mhSculptor(parts[name].mesh,p=>p,0);
  const ass=kind==='donkey',camel=kind==='camel',cat=kind==='cat',dog=kind==='dog',bird=kind==='hen';
  const soot=Ee('#261c17'),ink=Ee('#0e0b09'),lip=Ee('#50352b'),horn=Ee(A.hoof);
  const buff=(key,map)=>{
    const {p,c}=parts[key].mesh;
    for(let i=0;i<p.length;i+=3){
      const x=p[i],y=p[i+1],z=p[i+2],a=map(x,y,z);
      if(!a)continue;
      const [tone,wash,w]=a;
      for(let k=0;k<3;k++)c[i+k]=(wash?c[i+k]*(1-w)+wash[k]*w:c[i+k])*tone;
    }
  };
  const fade=mhStep,spot=mhBell;
  if(ass||camel){
    buff('body',(x,y,z)=>{
      if(Math.abs(x)>(ass?.255:.39))return;
      const belly=1-fade(ass?.743:1.04,ass?.958:1.43,y);
      const cross=ass?spot(z,.326,.048)*fade(.924,1.124,y):0;
      return [(1-.59*cross)*(1+.048*Math.sin(z*43+x*7+y*4)),pale,.46*belly];
    });
    buff('neck',(x,y,z)=>[1-.18*spot(y,.03,.053),pale,.2*fade(.03,.14,z-y*.95)]);
    buff('head',(x,y,z)=>{
      const white=ass?fade(.227,.343,z)+spot(z,.106,.064)*spot(y,.023,.046)*.61:0;
      return [1-.19*spot(z,.202,.043),pale,Math.min(.87,white)];
    });
    buff('jaw',(x,y,z)=>[.86,pale,fade(.13,.24,z)*.76]);
  }
  if(!bird){
    const S=sculpt('head'),curve=mhCurve(A.head.map((v,i)=>[i,...v]));
    function inset(s,t,bias,R,W,iris,rim,nostril=false){
      const [_,y,z,rx,up]=curve(t),b=curve(t+.01),a=curve(t-.01),l=Math.hypot(b[1]-a[1],b[2]-a[2]);
      const u=(b[1]-a[1])/l,v=(b[2]-a[2])/l,c=Math.sqrt(1-bias*bias);
      const X=s*rx*c,Y=y+v*up*bias,Z=z-u*up*bias;
      const p=(h,w,d)=>[X+s*(d*c-bias*h),Y+v*(h*c+d*bias)+u*w,Z-u*(h*c+d*bias)+v*w];
      const ring=(a,h)=>Array.from({length:10},(_,i)=>{
        const r=.62831853*i;
        return p(Math.sin(r)*a*R,Math.cos(r)*a*W,h*R);
      });
      const mat=nostril?[rim,lip,soot,ink]:[rim,soot,iris,ink];
      const grid=(nostril?[[1.36,-.72],[1.13,.085],[.94,.15],[.7,.06],[.013,.04]]:[[1.56,-.71],[1.12,.06],[.91,.31],[.61,.46],[.027,.51]]).map(([a,h])=>ring(a,h));
      S.skin(grid,ink,{inside:p(0,0,-3*R),cell:j=>mat[j],cap1:true});
      if(!nostril){
        const m=parts.head.mesh;
        m.tri(p(.34*R,-.22*W,.52*R),p(.65*R,-.17*W,.49*R),p(.44*R,.08*W,.52*R),Ee('#e6decb'),[0,y,z],0);
      }
    }
    for(const s of [-1,1]){
      const scale=ass?1:camel?1.16:cat?.79:dog?.73:.75;
      inset(s,cat?1.69:dog?1.50:ass?2.07:1.355,cat?.41:.265,.0148*scale,.021*scale,Ee(cat?'#94a156':'#624126'),dark);
      if(ass||camel)inset(s,ass?6.77:3.21,.53,.0135,.025,ink,pale,true);
      if(dog||cat){
        const [y,z]=A.head.at(-1);
        mhTube(S,s*.006,[[y+.007,z-.01,.011,.012,.005],[y+.008,z+.003,.011,.01,.008],[y+.002,z+.008,.007,.004,.004]],
          cat?Ee('#9f5d4d'):soot,{rows:4,sides:6});
      }
    }
  }
  if(ass){
    // Thin upright, cupped ears, independently pivoted at the poll.
    for(const s of [-1,1])part(s<0?'pinnaL':'pinnaR','head',[s*.051,.073,-.011],S=>{
      S.loft('y',[[0,0,0,.017,.017,.017],[.046,s*.016,-.007,.028,.019,.021],[.123,s*.042,-.027,.039,.018,.021],[.198,s*.069,-.038,.031,.015,.015],[.249,s*.084,-.049,.005,.005,.004]],
        coat,{rows:9,sides:12,q:.88,cap1:true,cell:(j,i)=>j>7?soot:i===0||i===11?Ee('#86584c'):i===1||i===10?pale:dark,
          relief:(x,y,t)=>({f:-.021*Math.pow(Math.max(0,Math.cos(t)),10)*Math.sin(12.55*y)})});
    });
    // The upright mane is a broken ridge following the nape, with short tufts.
    const N=sculpt('neck');
    for(let i=0;i<28;i++){
      const t=i/27,y=.156+t*.349,z=-.054+.365*t,tip=.014+.009*Math.sin(i*4.1);
      mhTube(N,.003*Math.sin(i*9),[[y,z,.019,.018,.021],[y+.074,z-.022,.018,.019,.018],[y+.088+tip,z-.031,.007,.006,.006]],i%3?dark:vi(dark,soot,.58),{sides:5,rows:3,cap0:false});
    }
    // Leather noseband and cheekpieces. The trailing ends swing with the head.
    const S=sculpt('head'),hide=Ee('#613722'),buckle=Ee('#cb964e');
    mhTube(S,0,[[-.15,.269,.071,.07,.093],[-.171,.29,.072,.07,.089]],hide,{sides:14,rows:2,cap0:false,cap1:false});
    for(const s of [-1,1]){
      const cheek=[[.054,s*.071,-.021],[.003,s*.099,.02],[-.049,s*.092,.083],[-.107,s*.079,.183],[-.172,s*.066,.278]];
      const pts=cheek.map(([y,x,z])=>[y,x,z,.006,.017,.017]);
      S.loft('y',pts.reverse(),hide,{sides:6,rows:8,q:.61});
      mhTube(S,s*.079,[[-.117,.183,.009,.013,.013],[-.1,.185,.01,.014,.014]],buckle,{sides:6,rows:1});
    }
  }
  if(!rest&&(ass||camel))for(const side of ['L','R'])for(const leg of ['fore','hind']){
    const key=leg+side,end=A[leg+'Low'].at(-1)[0];
    buff(key,(x,y,z)=>[1-.17*spot(y,-.02,.055)-.083*spot(y+z*.8,-.075,.029),pale,.188*fade(.2,.37,-y)]);
    buff(key+'2',(x,y,z)=>{
      const h=y-end;
      if(h<.066)return [1-.36*spot(h,.058,.011),horn,fade(.069,.04,h)];
      return [1-.15*spot(h,.136,.029),pale,.19+.29*fade(.35,.16,h)];
    });
  }
  if(dog||cat||kind==='goat'||kind==='sheep'){
    const h=A.trunk[2][0],d=A.trunk[2][4];
    buff('body',(x,y,z)=>[1-.13*spot(z,.13,.07),pale,.46*fade(h,h-d*.8,y)]);
    buff('head',(x,y,z)=>[1-.19*spot(y,.038,.013),pale,.43*fade(.03,cat?.048:.128,z)]);
  }
  if(bird){
    for(const s of [-1,1]){
      const S=sculpt('body');
      mhTube(S,s*.063,[[.252,-.134,.001,.007,.005],[.235,-.048,.031,.05,.046],[.244,.037,.037,.043,.041],[.253,.07,.021,.021,.014]],
        dark,{rows:9,sides:8,tone:(sn,t)=>1+.42*Math.sin(t*17)+.12*sn});
    }
  }
}
// A four-beat walk with diagonal pairs gathering as the pace quickens.
// A fixed hoof advances backwards relative to the moving chest during stance.
// Solve each upper/lower joint pair in the sagittal plane; opposite bend
// signs keep the carpus forward and the hock behind. Keep the hoof on the
// street when the cart is waiting instead of freezing a suspended leg.
function mhBurroGait(r,a,t,u,speed){
  const sin=Math.sin,pi=Math.PI;
  for(const s of [-1,1]){
    const flick=Math.pow(Math.max(0,sin(t*1.91+a.phase*4+s*1.76)),31);
    r[s<0?'pinnaL':'pinnaR']=[-.06-.38*flick+.081*sin(t*1.4+a.phase+s),s*(.13+.28*sin(t*.82+s+a.phase)),-s*(.055+.13*flick)];
  }
  const cycle=1.177,dist=u/.55,dt=Math.min(.15,t-(a.lastStrideAt??t));
  if(dt>0){
    const step=dist-a.lastDistance,velocity=Math.abs(step)/dt;
    a.stride+=(Math.sign(step)*Math.min(3.9*dt,Math.abs(step)))/cycle;
    a.pace+=(Math.min(velocity,4)-a.pace)*(1-Math.exp(-dt*13));
  }else if(!Number.isFinite(a.stride)){a.stride=dist/cycle;a.pace=0}
  a.lastStrideAt=t;a.lastDistance=dist;
  const w=speed?mhStep(.04,.61,a.pace):0, fast=mhStep(1.73,3.1,a.pace),stance=.55-.11*fast;
  const rock=sin(a.stride*4*pi)*w;
  r.neck[0]+=.053*rock;r.head[0]-=.03*rock;
  for(const [name,s,off] of [['foreL',1,0],['foreR',1,.5],['hindL',-1,.24+.26*fast],['hindR',-1,.74+.26*fast]]){
    const k=s>0?'fore':'hind',height=mhBurro[k][1];
    const [ky,kz]=mhBurro[k+'Up'].at(-1),[fy,fz]=mhBurro[k+'Low'].at(-1);
    const upper=Math.hypot(ky,kz),lower=Math.hypot(fy,fz);
    const phase=a.stride+off-Math.floor(a.stride+off),touch=phase<stance;
    const q=touch?phase/stance:(phase-stance)/(1-stance);
    const z=(touch?.5-q:-.5+q*q*(3-2*q))*cycle*stance*w;
    const raise=touch?0:sin(q*pi)**2*w*(.115+fast*.085);
    // Re-solve after projecting the heel or toe onto the ground. Each
    // segment pivots in place; the character mesh itself is never stretched.
    let h=height-raise,span,a1,a2;
    const cosine=(a,b)=>Math.acos(Math.min(1,Math.max(-1,(span*span+a*a-b*b)/(2*span*a))));
    for(let n=0;n<3;n++){
      span=Math.min(upper+lower-.0001,Math.hypot(h,z));
      const theta=Math.atan2(-z,h);
      a1=theta-s*cosine(upper,lower)-Math.atan2(-kz,-ky);
      a2=theta+s*cosine(lower,upper)-Math.atan2(-fz,-fy);
      const pressure=Math.sin(a2);
      h=height-raise-Math.abs(pressure)*(pressure<0?.041:.061);
    }
    r[name]=[a1,0,0];r[name+'2']=[a2-a1,0,0];
  }
}

// Local metres. Use the actual lowest vertex of each lower limb rather
// than the rig's ankle (which can sit well above the sole).
const mhFootProfiles=new Map();
function mhMeasurePaws(kind,parts){
  if(kind==='donkey'||mhFootProfiles.has(kind)||!parts.hindL2)return;
  const profile={};
  for(const leg of ['fore','hind']){
    const v=parts[leg+'L2']?.mesh.p;
    if(!v)continue;
    const heights=new Float32Array(65);
    for(let i=0;i<=64;i++){
      const c=Math.cos((i-32)/16),s=Math.sin((i-32)/16);
      let min=Infinity;
      for(let n=1;n<v.length;n+=3)min=Math.min(min,c*v[n]-s*v[n+1]);
      heights[i]=min;
    }
    profile[leg]=heights;
  }
  mhFootProfiles.set(kind,profile);
}
const mhBeasts={
  // stride, stance fraction, offset from fore to hind contact, half-width, trunk offsets
  camel:  [1.76,.62,.065,.43,[-.66,.04,.75,1.37]],
  donkey: [1.177,.55,.24,.39,[-.42,.14,.69]],
  goat:   [.71,.64,.28,.225,[-.22,.11,.412]],
  sheep:  [.61,.66,.27,.258,[-.21,.15,.39]],
  hen:    [.222,.63,0,.135,[0]],
  dog:    [.654,.59,.34,.18,[-.19,.09,.34]],
  cat:    [.42,.63,.25,.16,[0]]
};
function mhPawGait(r,a,u,pace){
  const kind=a.kind,A=MH_ANIMALS[kind],table=mhFootProfiles.get(kind);
  if(a.rest||!table||!mhBeasts[kind])return 0;
  const [cycle,duty,delay]=mhBeasts[kind];
  const travel=u/.55,theta=travel/cycle+a.phase*.119;
  const trot=kind==='dog'?mhStep(.93,1.7,a.mps||0):0;
  const stance=duty-.09*trot,offset=delay+(.5-delay)*trot;
  const weight=mhStep(0,.76,pace),beat=Math.sin(theta*6.283185);
  if(kind==='camel'){
    r.neck[2]+=.049*beat*weight;r.head[2]-=.035*beat*weight;
    r.neck[0]+=.040*weight*Math.sin(theta*12.56637);
  }
  if(kind==='dog')r.head[0]+=.052*weight*Math.sin(theta*12.56637);
  // Place the toe under the body in stance, then carry it forward on an arc.
  let min=Infinity;
  for(const leg of ['fore','hind']){
    const tab=table[leg];if(!tab)continue;
    const [ky,kz]=A[leg+'Up'].at(-1),[fy,fz]=A[leg+'Low'].at(-1);
    const H=A[leg][1],L=Math.hypot(ky,kz),B=Math.hypot(fy,fz);
    const foot=angle=>{
      const x=Math.max(0,Math.min(63.9999,32+16*angle)),i=x|0;
      return tab[i]+(x-i)*(tab[i+1]-tab[i]);
    };
    const forward=leg==='fore',flex=forward?1:-1;
    for(const side of ['L','R']){
      const n=leg+side,p=(theta+(side==='L'?0:.5)+(forward?0:offset))%1;
      const v=Math.max(0,(p-stance)/(1-stance)),swing=Math.sin(v*Math.PI)**2;
      const z=weight*cycle*(stance/2-p+v*v*(3-2*v));
      const clearance=weight*swing*H*(kind==='hen'?.23:.145+.06*trot);
      let down=H-clearance-.019*H-.55*z*z/H,alpha=0,beta=0;
      for(let j=0;j<3;j++){
        const D=Math.min(L+B-.00001,Math.max(.006,Math.hypot(down,z))),target=-Math.atan2(z,down);
        alpha=target-flex*Math.acos(yt((D*D+L*L-B*B)/(2*D*L),-1,1))-Math.atan2(-kz,-ky);
        beta=target+flex*Math.acos(yt((D*D+B*B-L*L)/(2*D*B),-1,1))-Math.atan2(-fz,-fy);
        down=H-clearance-.019*H-.55*z*z/H+foot(beta)-fy*Math.cos(beta)+fz*Math.sin(beta);
      }
      r[n]=[alpha,0,0];r[n+'2']=[beta-alpha,0,0];
      min=Math.min(min,H+ky*Math.cos(alpha)-kz*Math.sin(alpha)+foot(beta));
    }
  }
  return Number.isFinite(min)?-min:0;
}

// Look up at passers-by; release the gaze gradually after they move on.
// A resting animal retains its folded-leg mesh even when awake.
function mhAnimalNotice(a,t,dt,x,z,yaw,metre,street){
  const K=a.kind,dog=K==='dog',hen=K==='hen',small=hen||dog||K==='cat';
  let target=null,best=(small?3.65:3.0)*metre;
  const focus=(o,weight)=>{
    if(!o||o.beast===a||o.beast)return;
    const dx=o.x-x,dz=o.z-z,d=Math.hypot(dx,dz);
    if(d<.003||d*weight>=best)return;
    const angle=Math.atan2(Math.sin(Math.atan2(dx,dz)-yaw),Math.cos(Math.atan2(dx,dz)-yaw));
    if(Math.abs(angle)>2.61&&d>metre)return;
    best=d*weight;target={angle,d};
  };
  focus(street?.hero,.78);
  if(street)for(const body of street.people)if(!body.vehicle)focus(body,1.37);
  // The bakery pack animal can turn its neck, but has no walking route.
  // Use the unturned muzzle so withdrawing cannot retrigger the gesture.
  const donkey=K==='donkey'&&a.sp?.len===0;
  if((K==='camel'&&a.rest)||donkey){
    const h=street?.hero;
    let near=0;
    if(h){
      const X=(h.x-x)/metre,Z=(h.z-z)/metre,s=Math.sin(yaw),c=Math.cos(yaw);
      const side=X*c-Z*s,forward=X*s+Z*c;
      near=donkey?1-mhStep(.63,1.23,Math.hypot(side,forward-1.34)):
        1-mhStep(.74,1.51,Math.hypot(side,forward-2.2));
      if(near>0&&(Math.abs(side)>.15||!a.shySide))a.shySide=side>0?-1:1;
    }
    const prior=a.drawBack||0;
    a.drawBack=prior+(near-prior)*(1-Math.exp(-dt*(near>prior?8:2.6)));
    const turn=(a.shySide||0)*a.drawBack;
    a.turnAside=(a.turnAside||0)+(turn-(a.turnAside||0))*(1-Math.exp(-dt*6));
  }
  const gain=(1-Math.exp(-dt*(target?5.3:1.8)));
  let attention=target?1-mhStep(1.05,small?3.65:3,best/metre):0;
  if(a.asleep)attention*=mhStep(.02,.62,attention);
  const scan=.73+.27*Math.cos(t*(.93+.035*a.phase)+a.phase*3);
  a.alert=(a.alert||0)+(attention*scan-(a.alert||0))*gain;
  const look=target?yt(target.angle,-1.19,1.19):0;
  a.watch=(a.watch||0)+(look-(a.watch||0))*gain;
  if(target&&attention>.36)a.noticeUntil=t+1.35+.25*Math.sin(a.phase);
  const awake=(a.noticeUntil||0)>t;
  a.wake=(a.wake||0)+(+awake-(a.wake||0))*(1-Math.exp(-dt*(awake?4:1.6)));
}
function mhAnimalAttention(a,r,t,speed){
  const K=a.kind,p=a.phase,w=a.alert||0,big=K==='camel'||K==='donkey';
  const awake=a.asleep?(a.wake||0):1,watch=(a.watch||0)*w;
  if(K==='dog'&&a.asleep){
    r.neck[0]+=(.03-r.neck[0])*awake;r.head[0]*=1-awake;
  }
  r.neck[1]=r.neck[1]*(1-.75*w)+.43*watch;
  r.head[1]=r.head[1]*(1-.86*w)+.50*watch;
  if(K==='dog'||K==='cat'){
    const cat=K==='cat';
    r.neck[0]-=(cat?.21:.17)*w;r.head[0]-=.16*w;
    r.head[2]+=(cat?.08:.185)*w*Math.sin(1.6*t+p);
    if(cat)r.tail[1]+=.54*Math.sin(4.6*t+p)*w;
    else r.tail[2]=awake*(.52*r.tail[2]+(.48*w+.15*speed)*Math.sin((9+p*.27)*t+p));
  }else if(big){
    r.neck[0]-=.095*w;
    if(K==='donkey'){
      r.pinnaL[1]+=.47*watch;r.pinnaR[1]+=.47*watch;
      r.pinnaL[0]-=.13*w;r.pinnaR[0]-=.13*w;
      if(a.drawBack>0){
        // Ears orient first. Keep the ear facing the visitor more upright
        // while the poll lifts and the muzzle turns to the opposite side.
        const k=a.drawBack,side=a.turnAside,free=1-k;
        r.pinnaL[0]=free*r.pinnaL[0]+.33*k-.23*side;
        r.pinnaR[0]=free*r.pinnaR[0]+.33*k+.23*side;
        r.pinnaL[1]-=.58*side;r.pinnaR[1]-=.58*side;
        r.neck[0]=free*r.neck[0]-.23*k;
        r.neck[1]=free*r.neck[1]+.46*side;
        r.head[0]=free*r.head[0]+.34*k;
        r.head[1]=free*r.head[1]+.48*side;
        r.jaw[0]*=free;r.jaw[2]*=free;
      }
    }
    r.jaw[0]*=1-.8*w;
    if(K==='camel'&&a.rest&&a.drawBack>0){
      const k=a.drawBack,side=a.turnAside,drift=1-.84*k;
      r.neck[0]=r.neck[0]*drift-.35*k;
      r.neck[1]=r.neck[1]*drift+.41*side;
      r.head[0]=r.head[0]*drift+.45*k;
      r.head[1]=r.head[1]*drift+.56*side;
      r.jaw[0]*=drift;r.jaw[2]*=drift;
    }
  }else if(K==='hen'){
    if(t<a.retreatUntil){
      r.neck[0]=-.11;
      r.head[0]=.08;
    }
    r.head[0]-=.23*w;
    r.neck[0]+=.091*speed*Math.sin((a.walkU||0)*51+p);
  }
}

// Reserve a chain of discs along the body, in the same tile space as the
// people. The head of a camel reaches much farther than the centre of mass.
function mhBeastSlots(a){
  const def=mhBeasts[a.kind],m=a.hold.scale.x;
  const slots=a.slots??=def[4].map(()=>({beast:true,radius:def[3]*m}));
  const v=a.hold.position,s=Math.sin(a.hold.rotation.y),c=Math.cos(a.hold.rotation.y);
  const b=a.root.position;
  const x=v.x+b.x*m*c+b.z*m*s,z=v.z+b.z*m*c-b.x*m*s;
  const yaw=a.hold.rotation.y+a.root.rotation.y;
  for(let i=0;i<slots.length;i++){
    const q=slots[i],d=def[4][i]*m;
    q.x=x+Math.sin(yaw)*d;q.z=z+Math.cos(yaw)*d;
  }
  return slots;
}
// Indoor fowl forage between four walkable tile centres. Even before the
// first rendered frame, a cardinal step or a restored save clears the bird.
// The same moving disc is used for continuous walking and for pedestrians.
function mhForage(a,t,frame){
  const h=a.hold,v=h.position,p=a.sp,m=h.scale.x;
  const dt=yt(t-(a.forageAt??t),0,.15);
  a.forageAt=t;
  a.walkU??=0;
  a.walkPace=a.mps=0;
  if(!dt)return;
  const hero=frame?.hero,dx=hero?p.x0-hero.x:0,dz=hero?p.z0-hero.z:0;
  const d=hero?Math.hypot(dx,dz):Infinity;
  if(d<1.18){
    // Stop pecking before moving. Keep the last bearing if the visitor
    // passes through the centre of the patch during a free walk.
    if(!(a.retreatUntil>t))a.stepAt=t+.09;
    if(d>.04)a.escape=Math.atan2(dx,dz);
    a.retreatUntil=t+.68;
  }
  const wary=t<a.retreatUntil;
  if(wary&&t<a.stepAt)return;
  const feeding=Math.floor((t+a.phase)*.32);
  const bearing=wary?(a.escape??p.h):a.phase+feeding*2.4;
  const reach=wary?.164:.083;
  const X=p.x0+reach*Math.sin(bearing)-v.x,Z=p.z0+reach*Math.cos(bearing)-v.z;
  const dist=Math.hypot(X,Z);
  if(dist<.006)return;
  const turn=Math.atan2(X,Z)-h.rotation.y;
  const error=Math.atan2(Math.sin(turn),Math.cos(turn));
  const step=yt(error,-dt*6,dt*6);
  h.rotation.y+=step;
  const pace=wary?.70:.32;
  const advance=Math.min(dist,dt*pace*m)*Math.max(0,Math.cos(error-step));
  const x=v.x+X*advance/dist,z=v.z+Z*advance/dist;
  // A bystander can block the retreat. Do not take a step into them,
  // but allow movement away from a pre-existing overlap.
  for(const o of frame?.people||[]){
    if(a.slots?.includes(o))continue;
    const r=o.radius+.135*m,after=(x-o.x)**2+(z-o.z)**2;
    if(after<r*r&&after<=(v.x-o.x)**2+(v.z-o.z)**2)return;
  }
  v.x=x;v.z=z;
  a.mps=advance/(dt*m);
  // The inside foot pivots while the outside foot steps through the turn.
  const pivot=.04*Math.abs(step);
  a.walkU+=.55*(advance/m+pivot);
  a.walkPace=Math.min(1,(a.mps+pivot/dt)/pace);
}

function mhMoveBeast(a,t,zone,S,y0){
  if(a.kind==='hen'&&a.sp.len===0&&zone.id?.startsWith('alexandria_house_')){
    mhForage(a,t,zone.__mhStreetFrame);
    return;
  }
  const p=a.sp;
  if(!a.walks||!(p.len>0&&p.v>0))return;
  const h=a.hold,pos=h.position,m=p.s||S,V=p.v,L=p.len;
  const dx=(p.x1-p.x0)/L,dz=(p.z1-p.z0)/L,base=Math.atan2(dx,dz);
  const slots=a.slots||mhBeastSlots(a),offsets=mhBeasts[a.kind][4],frame=zone.__mhStreetFrame||{};
  const people=frame.people||[],initial=!a.started,dt=initial?0:yt(t-a.beastAt,0,.15);
  a.beastAt=t;
  function clear(x,z,yaw,spawn=false){
    const sn=Math.sin(yaw),cs=Math.cos(yaw);
    for(let i=0;i<slots.length;i++){
      const self=slots[i],r=self.radius,off=offsets[i]*m,X=x+sn*off,Z=z+cs*off;
      if(frame.bodyFits&&!frame.bodyFits(X,Z,r*.8))return false;
      for(const o of people){
        if(slots.includes(o))continue;
        const R=r+o.radius,ux=X-o.x,uz=Z-o.z;
        if(Math.abs(ux)>=R||Math.abs(uz)>=R)continue;
        const d=ux*ux+uz*uz;
        if(d<R*R&&(spawn||d<=(self.x-o.x)**2+(self.z-o.z)**2+1e-10))return false;
      }
    }
    return true;
  }
  if(initial){
    const phase=(t*V/L+(p.ph||0))%2;
    a.dir=phase<1?1:-1;a.speed=0;a.turn=0;a.wait=0;a.side=0;
    const d=(phase<1?phase:2-phase)*L,yaw=base+(a.dir<0?Math.PI:0);
    for(let k=0;k<18;k++){
      const q=yt(d+Math.ceil(k/2)*(k%2?1:-1)*.64*m,0,L);
      const x=p.x0+dx*q,z=p.z0+dz*q;
      if(!clear(x,z,yaw,true))continue;
      pos.set(x,y0,z);h.rotation.y=yaw;a.started=true;break;
    }
    h.visible=!!a.started;a.walkU=0;a.walkPace=a.mps=0;return;
  }
  if(!dt)return;
  let distance=0;
  const n=Math.ceil(dt/.04),step=dt/n;
  for(let j=0;j<n;j++){
    const x=pos.x,z=pos.z,yaw=h.rotation.y;
    if(a.wait>0){a.wait-=step;continue}
    if(a.turn){
      const turn=Math.min(1,a.turn+step/(a.kind==='dog'?.83:a.kind==='camel'?2.35:1.74));
      const angle=a.fromYaw+a.spin*Math.PI*turn*turn*(3-2*turn);
      if(!clear(x,z,angle)){
        if(a.turn<.04)a.spin*=-1;
        continue;
      }
      h.rotation.y=angle;a.turn=turn;
      if(turn>=1){a.turn=0;a.dir*=-1;a.wait=.15}
      continue;
    }
    const along=(x-p.x0)*dx+(z-p.z0)*dz,lat=(x-p.x0)*dz-(z-p.z0)*dx;
    const left=a.dir>0?L-along:along;
    if(left<.002){
      a.turn=1e-6;a.spin=Math.sin(a.phase)>0?1:-1;a.wait=.35+.54*(1+Math.sin(a.phase*3+t*.51));
      a.fromYaw=yaw;a.speed=0;continue;
    }
    const accel=1.85*V;
    a.speed=Math.min(V,a.speed+step*accel,Math.sqrt(2*accel*left));
    const len=Math.min(left,a.speed*step);
    let ok=false,biasToward=yt(-lat/(1.7*m),-.44,.44),pressure=0;
    const front=m*Math.max(0,...offsets);
    for(const o of people){
      if(slots.includes(o))continue;
      const X=o.x-x,Z=o.z-z,b=a.dir*(X*dx+Z*dz),cross=X*dz-Z*dx+lat;
      const R=slots[0].radius+o.radius+.16*m;
      if(b<-R||b>front+3*R||Math.abs(cross)>R)continue;
      const side=Math.abs(cross)<.10*m?(a.side||a.dir):-Math.sign(cross);
      const score=(1-Math.abs(cross)/R)*yt((front+3*R-b)/(1.6*R),0,1);
      if(score>pressure){
        pressure=score;biasToward=yt((cross+side*R-lat)/(.92*m),-.85,.85)*score;
        a.side=side;
      }
    }
    const sign=a.side||a.dir;
    for(const bias of [0,null,.72,-.72,1.25,-1.25]){
      const b=bias===null?0:bias?bias*sign:biasToward;
      const u=a.dir*Math.cos(b)*len,v=Math.sin(b)*len;
      const X=x+u*dx+v*dz,Z=z+u*dz-v*dx;
      if(Math.abs(lat+v)>1.45*m)continue;
      const aim=base+(a.dir<0?Math.PI:0)+.44*a.dir*b;
      const next=yaw+yt(Math.atan2(Math.sin(aim-yaw),Math.cos(aim-yaw)),-step*1.25,step*1.25);
      if(!clear(X,Z,next))continue;
      pos.set(X,y0,Z);h.rotation.y=next;distance+=Math.hypot(X-x,Z-z);
      if(bias)a.side=Math.sign(b);
      ok=true;break;
    }
    if(!ok){a.speed=0;a.wait=.09}
  }
  a.walkU+=.55*distance/m;a.mps=distance/(dt*m);a.walkPace=Math.min(1,distance/(dt*V));
}
function mhWatchPassers(a,t,street){
  const p=a.hold.position;
  mhAnimalNotice(a,t,yt(t-(a.noticeAt??t),0,.1),p.x,p.z,a.hold.rotation.y,a.hold.scale.x,street);
  a.noticeAt=t;
}
