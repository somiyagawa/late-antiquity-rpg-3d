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
