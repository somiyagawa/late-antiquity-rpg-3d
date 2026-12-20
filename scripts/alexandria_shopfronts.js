// Generated during the actual lot pass, including its skipped landmarks
// and doors. These are positions for the renderer, never a new walk grid.
const axPlanted=[];
function axGardenEdge(x,z,key,sides){
  const open=sides.filter(([a,b])=>street(x+a,z+b));
  if(!open.length)return false;
  const [nx,nz]=open[key%open.length];
  axPlanted.push(['kitchen',5*x+2,5*z+2,Math.atan2(nx,nz),1]);
  return true;
}

// A red-brown AE3, set in a socket in a timber rack. Keep the spike
// below the board. Paired lugs and a separate, dark mouth at the lip.
function axJar(at,box,u,v,s){
  const clay=St('#b55d39'),soot=St('#231d1b');
  const ring=(j,y,r)=>at(u+r*s*Math.cos(j*Math.PI/4),.20+y*s,v+r*s*Math.sin(j*Math.PI/4));
  const profile=[[0,.028],[.34,.176],[.69,.154],[.81,.063],[.93,.061],[.957,.084]];
  for(let j=0;j<8;j++){
    for(let i=1;i<profile.length;i++){
      const a=profile[i-1],b=profile[i];
      e.quad(ring(j,...a),ring(j+1,...a),ring(j+1,...b),ring(j,...b),
             i===5?tile:clay,h.we.pottery,at(u,.2+.5*s,v));
    }
    e.tri(ring(j,.957,.079),ring(j+1,.957,.079),at(u,.2+.95*s,v),soot,PL,at(u,0,v));
  }
  for(const d of [-1,1]){
    box(u+d*.14*s,.20+.72*s,v,.032*s,.168*s,.04*s,clay);
    box(u+d*.099*s,.20+.87*s,v,.11*s,.028*s,.04*s,clay);
  }
}

// Two street-facing, independent rooms after Kom el-Dikka, House FA, phase I.
// The plan, trading activities and colours here are conjectural. Metres above
// the paving in the 40 m plan. Nothing here registers an entrance or collider.
function axShopBlock(x,z,kind,key){
  const avenue=(z===79||z===81)&&x>=84&&x<=90;
  const portRoad=(x===80||x===82)&&z>=64&&z<=78;
  if(!(avenue||portRoad)||kind==='garden'||kind==='yard')return false;
  const nx=portRoad?81-x:0,nz=avenue?80-z:0;
  if(!street(x+nx,z+nz))return false;
  const at=(u,y,v)=>[x+((nz?u:0)+nx*(18+v))/40,.013+y/40,z+((nx?u:0)+nz*(18+v))/40];
  const cloth=PL+.25, wood=h.we.wood, tints=['#953f2e','#456764','#d19b54','#774033','#48526b'].map(St);
  const chalk=St('#e2d2b4'), reveal=St('#a08a6e'), oak=St('#774a32'), umber=St('#402c24');
  const dim=St('#443a32'), soot=St('#231d1b'), flax=St('#e4c999');
  function box(u,y,v,w,height,d,c,mat=M){
    const p=at(u,y,v);
    e.box(p[0],p[1],p[2],(nz?w:d)/40,height/40,(nz?d:w)/40,c,mat);
  }
  const pane=(u,y,v,w,height,c,mat=PL)=>e.quad(at(u-w/2,y,v),at(u+w/2,y,v),
    at(u+w/2,y+height,v),at(u-w/2,y+height,v),c,mat,at(u,y,v-.2));
  // A high, sheltered shade on brackets. Each strip follows the same bowed
  // profile, including a folded return underneath, with a free woven hem.
  function awning(u,w,dye,seed){
    const point=(j,t,hem=0)=>{
      const f=j/16, sag=Math.sin(Math.PI*f), fold=Math.cos(5.13*j+seed);
      return at(u+(f-.5)*w,3.61-.66*t-.18*sag-.19*Math.sin(t*Math.PI)+t*.048*fold-hem,
                .09+1.62*t+hem*(.17+.21*fold));
    };
    for(const d of [-1,1]){
      box(u+d*w/2,3.57,.17,.11,.12,.46,oak,wood);
      box(u+d*w/2,2.68,.18,.10,.18,.44,oak,wood);
      const a=u+d*w/2;
      for(const face of [-1,1]){
        const brace=(t,b)=>at(a+face*.04,2.77+.13*t+b,.28+1.47*t);
        e.quad(brace(0,-.04),brace(1,-.04),brace(1,.04),brace(0,.04),oak,wood,at(a,2.8,1));
      }
    }
    box(u,2.87,1.71,w+.19,.08,.08,umber,wood);
    for(let j=0;j<16;j++){
      const c=j%8===1||j%8===6?flax:dye;
      for(let l=0;l<3;l++){
        const p=point(j,l/3),q=point(j+1,l/3),r=point(j+1,(l+1)/3),s=point(j,(l+1)/3);
        for(const b of [-3,8])e.quad(p,q,r,s,c,cloth,at(u,b,.8));
      }
      e.quad(point(j,1),point(j+1,1),point(j+1,1,.24),point(j,1,.24),c,cloth,at(u,2,0));
    }
  }
  const houses=kind==='row'?3:2, width=36/houses;
  for(let i=0;i<houses;i++){
    const seed=key+i*127, u=(i+.5)*width-18, w=width-.095;
    const dye=tints[seed%5], paint=fac[seed%6], trim=hash(seed,21)>.5?oak:St('#425653');
    const stories=kind==='tall'?3+(hash(seed,15)>.51):2+(hash(seed,14)>.55);
    const roof=4.05+(stories-1)*3.35+hash(seed,3)*.55;
    const bay=u+(i%2?1:-1)*(width*.5-4.45), porch=u+(i%2?-1:1)*(width*.5-2.5);
    // A vine against one entrance, clear of both the door and the stalls.
    // Match the architecture (40 m in five cells) rather than figure scale.
    if(i===key%houses || (houses===2 && seed%4===0)){
      const [gx,,gz]=at(porch,0,0);
      axPlanted.push(['pergola',5*gx+2,5*gz+2,Math.atan2(nx,nz),.125/.242]);
    }
    // Keep a courtyard between the front and rear wings. Independently
    // stepped roof lines and a stair head stop the silhouette at each lot.
    box(u,-.52,-30,w,roof-2.4,12,paint);
    box(u,-.52,-9.95,w,roof+.52,12.1,paint);
    box(u,3.38,-1.95,w,roof-3.38,3.9,paint,PL);
    box(u,-.52,-20,w,.57,8,roofC,PL);
    for(const d of [-1,1]){
      box(u+d*(w/2-1.4),-.52,-20,2.8,4.3,8,fac[(seed+2)%6]);
      box(u+d*(w/2-.15),roof,-8,.30,.45,16,paint);
    }
    box(u,roof,-.16,w,.46,.32,paint,PL);
    box(u,3.67,.045,w,.14,.245,reveal);
    box(u,3.81,.11,w,.16,.37,chalk);
    box(u,roof+.46,-.16,w+.07,.105,.42,chalk);
    box(u,roof-.29,.045,w,.17,.36,reveal);
    box(u,roof-.14,.085,w,.16,.46,chalk);
    const teeth=Math.floor(w/.79);
    for(let j=0;j<teeth;j++)box(u+((j+.5)/teeth-.5)*w,roof-.48,.092,.24,.20,.35,chalk);
    box(porch,roof,-7.7,3.64,2.39,4.1,fac[(seed+1)%6]);
    box(porch,roof+2.39,-7.7,3.83,.19,4.4,stone);
    pane(porch,roof,-5.63,1.16,1.93,umber);
    // Three openings with continuous masonry between them. 0.55 m thick
    // front. The pair of shops have 2.30 m clear width and 3.35 m depth.
    const cuts=[[bay-1.44,1.15],[bay+1.44,1.15],[porch,.88]].sort((a,b)=>a[0]-b[0]);
    let last=u-w/2;
    const pier=end=>{
      const mid=(end+last)/2, span=end-last;
      box(mid,-.52,-1.95,span,3.90,3.9,paint,PL);
      pane(mid,0,.012,span,1.01,dye);
      pane(mid,1.02,.012,span,.072,chalk);
      pane(mid,.0,.018,span,.19,reveal,M);
    };
    for(const [a,r] of cuts){
      pier(a-r);last=a+r;
      const home=a===porch, sill=home?.37:.11;
      const top=home?3.18:2.93;
      box(a,top,-1.95,r*2,3.38-top,3.9,paint,PL);
      pane(a,top-.04,.028,r*2+.28,.19,reveal,M);
      box(a,top+.13,.045,r*2+.52,.103,.29,chalk);
      // Inner planes catch skylight from the open street. Avoid a bright,
      // full-depth opening when local shadows are disabled.
      pane(a,0,-3.88,r*2,top,dim);
      pane(a,sill,-3.86,r*1.4,top*.75,soot);
      box(a,-.52,-1.95,r*2,sill+.52,3.9,reveal);
      e.quad(at(a-r,top,0),at(a+r,top,0),at(a+r,top,-3.9),at(a-r,top,-3.9),dim,PL,at(a,4,0));
      for(const d of [-1,1]){
        const edge=a+d*r;
        box(edge-d*.125,sill,-.275,.25,top-sill,.55,stone);
        box(edge-d*.125,sill,.02,.325,.23,.18,chalk);
        box(edge-d*.125,top-.22,.01,.30,.22,.16,chalk);
      }
      if(home){
        for(let j=0;j<3;j++)box(a,0,.16+j*.33,2.08+j*.09,(3-j)*sill/3,.33,stone);
        for(let j=-3;j<=3;j++)pane(a+j*.178,sill,-.57,.174,top-sill,j%3?trim:oak,wood);
        for(const y of [.62,2.51])pane(a,y,-.55,1.26,.114,umber,wood);
        continue;
      }
      box(a,0,.09,1.87,.11,.21,chalk);
      const d=a<bay?-1:1;
      // Stacked shutters, a counter, different occupations on either side.
      for(let j=0;j<3;j++)box(a+d*(.834-j*.061),sill,-.74-j*.11,.117,2.57,.22,trim,wood);
      if(d<0){
        box(a,.11,-.97,1.7,.35,.62,oak,wood);
        box(a,.37,-.645,1.78,.09,.065,umber,wood);
        for(let j=-1;j<=1;j++)axJar(at,box,a+j*.47,-.94,.92+hash(seed,j)*.23);
      }else{
        box(a,.11,-1.14,1.62,.76,.69,umber,wood);
        box(a,.87,-1.14,1.75,.09,.79,flax,wood);
        for(let j=0;j<5;j++)box(a-.24,.96+j*.093,-1.07,.93-.035*j,.09,.6,j%2?flax:dye,PL);
        pane(a+.41,1.45,-1.82,.72,1.45,trim);
        for(const j of [1.48,1.57])pane(a+.41,j,-1.8,.72,.043,flax);
      }
    }
    pier(u+w/2);
    if(i===0||hash(seed,33)>.52)awning(bay,6.38,dye,seed);
    else box(bay,3.31,.23,6.1,.16,.58,oak,wood);
    // Offset shutter pairs on the upper storeys, with deep projecting sills.
    const count=Math.floor(w/3);
    for(let l=1;l<stories;l++)for(let j=0;j<count;j++){
      const a=u+((j+.5)/count-.5)*w, y=4.64+3.35*(l-1);
      const open=hash(seed+j,37*l)>.39;
      pane(a,y,.018,1.14,1.56,soot);
      box(a,y-.14,.098,1.52,.145,.39,stone);
      pane(a,y+1.56,.04,1.37,.135,reveal);
      for(const d of [-1,1]){
        const b=a+d*(open?.878:.278);
        pane(b,y+.02,.068,.54,1.52,trim,wood);
        for(const h of [.18,1.29])pane(b,y+h,.085,.54,.09,umber,wood);
      }
    }
    // Side streets at a corner retain their entrances and upper windows.
    for(const d of [-1,1]){
      if((d<0?i!==0:i!==houses-1)||!street(x+d*Math.abs(nz),z+d*Math.abs(nx)))continue;
      const p=at(u+d*w/2,0,-8);
      face(p[0],p[2],d*Math.abs(nz),d*Math.abs(nx),.192,roof/40,seed,false,at(u,1,-8),null);
    }
    if(street(x-nx,z-nz)){
      const p=at(u,0,-36);
      face(p[0],p[2],-nx,-nz,w/80,(roof-2.4)/40,seed+1,false,at(u,1,-30),null);
    }
  }
  return true;
}

// The Canopic colonnade already carries striped cloth in mhCanopic.
// Give the port stalls their own sagging panels, crossbars and bindings.
// This replaces only the taut sheet, above the same four existing uprights.
function axHarbourCanopy(s,k,at){
  const trim=St('#e1c38d'), wood=St('#644331');
  const dye=St(['#2d696a','#954730','#9b712f','#5b4756'][(s.fx+2*s.fy)%4]);
  const along=!!s.dy;
  const point=(j,t,drop=0)=>{
    const f=j/24, ripple=Math.sin(j*.88+k*.79);
    const [x,z]=at((f-.5)*.173,-.065+.14*t-.002*drop*ripple);
    // The fabric is taut over the two beams. Sag is deepest between
    // them and at the hanging edge, never below the timber at a post.
    const arch=Math.max(0,Math.sin(Math.PI*(.14*t-.02)/.11));
    const sag=.0045*arch+.002*(1-t)**12;
    return [x,.124+.009*t-sag*Math.sin(f*Math.PI)
      +.0007*ripple-drop*(.006+.0012*Math.sin(j*2.6)),z];
  };
  for(const [v,y] of [[-.045,.121],[.065,.128]]){
    const [x,z]=at(0,v);
    e.box(x,y,z,along?.164:.004,.004,along?.004:.164,wood,h.we.wood);
    for(const side of [-1,1]){
      const [x,z]=at(side*.075,v);
      for(const j of [0,1])e.box(x,y-.004+.002*j,z,.0074,.001,.0074,trim,PL);
    }
  }
  const [x,z]=at(0,0);
  for(let j=0;j<24;j++){
    const c=j%8===1||j%8===6?trim:dye;
    for(let l=0;l<4;l++){
      const a=l/4,b=a+.25;
      for(const h of [-1,1])e.quad(point(j,a),point(j+1,a),point(j+1,b),point(j,b),c,PL+.25,[x,h,z]);
    }
    e.quad(point(j,0),point(j+1,0),point(j+1,0,1),point(j,0,1),c,PL+.25,[x,.09,z]);
  }
}

// Use the stall's registered trade and orientation, without taking extra
// space in the lane. Plan dimensions are in metres, y above the counter.
function axMarketGoods(s,k,origin){
  const along=Math.abs(s.dy);
  const wood=h.we.wood, reed=St('#bd8b4f'), cord=St('#75502f'), shadow=St('#4a3626');
  const at=(u,y,v)=>{
    const [x,z]=origin(u/40,v/40);
    return [x,.04+y/40,z];
  };
  function box(u,y,v,w,height,d,c,mat=wood){
    const p=at(u,y,v);
    e.box(p[0],p[1],p[2],(along?w:d)/40,height/40,(along?d:w)/40,c,mat);
  }
  function band(u,y,v,lo,hi,height,c,mat=PL){
    const ring=(j,r,t)=>at(u+r*Math.cos(j*Math.PI/5),y+t,v+r*Math.sin(j*Math.PI/5));
    for(let j=0;j<10;j++)e.quad(ring(j,lo,0),ring(j+1,lo,0),ring(j+1,hi,height),ring(j,hi,height),
                               c,mat,at(u,y+.5*height,v));
  }
  function basket(u,v,r,height){
    band(u,0,v,r*.71,r,height,reed);
    for(const t of [.14,.48,.86,.98]){
      const rr=r*(.73+.29*t);
      band(u,height*t,v,rr,rr,.023,cord);
    }
    const p=at(u,height-.032,v);
    e.prism(xi(p[0],p[2],r/40,10),p[1]-.001,p[1],shadow,PL);
  }
  function rolls(u,v){
    basket(u,v,.24,.174);
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
      const x=u+.104*i, z=v+.104*j, y=.137+.043*hash(k+i,72+j), p=at(x,y,z);
      e.prism(xi(p[0],p[2],.049/40,8),p[1],p[1]+.28/40,i?St('#d7b37b'):St('#efd498'),PL);
      band(x,y+.15,z,.05,.05,.015,cord);
      e.prism(xi(p[0],p[2],.027/40,6),p[1]+.28/40,p[1]+.282/40,shadow,PL);
    }
  }
  {
    // The rear ledge takes the load between displays. Split boards and
    // woven cloth cover the heavy counter without widening its footprint.
    const front=s.fy>=400?1.64:1.43;
    const dye=St(s.kind==='papyrus'?'#7c3732':s.kind==='glass'?'#2b656e':'#844531');
    const stripe=St('#d9b674');
    box(0,0,1.065,1.49,.343,.61,cord);
    for(let j=-1;j<=1;j++)box(j*.493,.343,1.065,.487,.075,.624,reed);
    box(0,.418,1.065,1.49,.012,.63,dye,PL);
    for(let j=-1;j<=1;j++){
      if(!j&&s.kind==="papyrus")continue;
      const x=1.81*j;
      box(x,.002,-(front+.57)/2,1.12,.012,front-.57,dye,PL);
      const hem=(u,y,d=0)=>at(x+u,y,-front-d-.022*Math.cos(15*u));
      for(let i=0;i<10;i++){
        const a=-.56+i*.112,b=a+.112;
        const low=u=>-.65+.063*Math.sin(u*5+k)+.024*Math.cos(u*18);
        const c=i===1||i===8?stripe:dye;
        e.quad(hem(a,.016),hem(b,.016),hem(b,low(b)),hem(a,low(a)),c,PL,at(x,-.21,0));
        e.quad(hem(a,low(a)+.066,.006),hem(b,low(b)+.066,.006),hem(b,low(b)+.102,.006),hem(a,low(a)+.102,.006),
          stripe,PL,at(x,-.21,0));
      }
    }
  }
  // Racks fit inside the original counter. Leave the area behind it to the seller.
  if(s.kind==='jars'){
    for(const u of [-1.55,1.55]){
      box(u,0,-.24,1.84,.315,.63,cord);
      for(const d of [-1,1])box(u,.27,-.24+d*.32,1.91,.085,.065,reed);
      for(let j=-1;j<=1;j++)axJar(at,box,u+.51*j,-.24,.85+.21*hash(k+j,53));
    }
    basket(0,-.58,.39,.34);
    for(let i=-2;i<=2;i++){
      const u=i*.21;
      band(u,0,.44,.062,.113,.15,St('#b76441'),h.we.pottery);
      band(u,.15,.44,.116,.116,.027,tile,h.we.pottery);
    }
  }else if(s.kind==='papyrus'){
    for(const u of [-2.15,-.75,1.76])rolls(u,-.62);
    for(const u of [-1.58,.95]){
      box(u,0,-.02,.83,.42,.71,reed);
      for(const j of [-1,1])box(u+j*.26,0,-.02,.041,.43,.73,cord);
      box(u,.43,-.02,.89,.08,.77,cord);
    }
    for(let i=0;i<6;i++)box(.04,.012*i,-.74,.28,.011,1.14,St('#d3ae73'),PL);
    e.quad(at(-.10,.072,-1.31),at(.18,.072,-1.31),at(.18,-.39,-1.61),at(-.10,-.39,-1.61),
           St('#dbc08d'),PL,at(.04,-.1,0));
  }else if(s.kind==='cloth'){
    // Show a sample folded over a pile, with a contrasting woven band.
    // Karanis KM 11567 informs the colour pair, not the layout or width.
    const flax=St('#e6ce9f'), madder=St('#9d402b'), ochre=St('#d7a449');
    const dyes=[flax,madder,St('#4e616a'),St('#997451'),ochre];
    for(let j=0;j<5;j++){
      const u=(j-2)*1.08, n=3+Math.floor(hash(k,j)*4), height=n*.09;
      const base=(j+k)%5, dye=dyes[base];
      for(let i=0;i<n;i++){
        const x=u+.08*(hash(k+j,i)-.5),width=.88+.06*hash(i,k);
        box(x,i*.09,-.28,width,.09,.96,dyes[(base+i+1)%5],PL);
        box(x,i*.09+.027,-.764,width*.98,.019,.01,cord,PL);
      }
      // A rounded fold, then gravity draws the free end off the stack.
      const fold=(i,y,v)=>{
        const ripple=.032*Math.sin(1.38*i+j);
        return at(u+.045*(i-9),y+ripple*.31,v+ripple);
      };
      const path=[[height+.025,.22],[height+.025,-.76],[height,-.84],
                  [.176,-.86],[.144,-.86],[.084,-.86],[.032,-.86]];
      for(let i=0;i<18;i++)for(let q=1;q<path.length;q++){
        const a=path[q-1],b=path[q];
        const c=q===5?(i%2?ochre:madder):q===4||i===1||i===16?flax:dye;
        e.quad(fold(i,...a),fold(i+1,...a),fold(i+1,...b),fold(i,...b),c,PL,at(u,0,0));
      }
    }
  }else if(s.kind==='baskets'||s.kind==='fruit'){
    // Tapered palm baskets. Dyed diagonal plaits after KM 3364, with
    // a darker inner wall under the turned rim and a recessed floor.
    const red=St('#a44231'), pale=St('#ddb276'), dyes=[red,cord,pale,reed];
    function plait(u,v,r,h,key){
      const ring=(i,t,inset=0)=>{
        const a=(i+t*1.8)*Math.PI/6, radius=r*(.62+.38*t)-inset;
        return at(u+radius*Math.cos(a),h*t,v+radius*Math.sin(a));
      };
      const core=at(u,h*.5,v);
      for(let i=0;i<12;i++){
        for(let j=0;j<5;j++){
          const t=j/5,b=(j+1)/5;
          const c=j===0||j===4?reed:dyes[(i+key+(j>2?1:0))%4];
          e.quad(ring(i,t),ring(i+1,t),ring(i+1,b),ring(i,b),c,PL,core);
        }
        const inner=ring(i,1,.019), next=ring(i+1,1,.019);
        e.quad(ring(i,1),ring(i+1,1),next,inner,pale,PL,core);
        // Align the lower ring to the same radial planes as the rim.
        const base=ring(i+1.62,.1,.019),other=ring(i+2.62,.1,.019);
        e.quad(inner,next,other,base,cord,PL,ring(i+.5,1,-r));
        e.tri(base,other,at(u,h*.1,v),shadow,PL,at(u,0,v));
      }
    }
    if(s.kind==='baskets'){
      for(let i=0;i<6;i++)plait((i-2.5)*.91,-.67,.29+.13*hash(k,i),.24+.28*hash(i,k),i);
      for(let i=0;i<4;i++)plait((i-1.5)*1.31,.245,.49,.56+.29*hash(k,i+19),i+1);
    }else{
      // Seven fruit below, three above. Leave the crown of the calyx
      // open so the fruit can be read in silhouette from the street.
      const colours=[St('#a54126'),St('#be5029'),St('#c47332'),St('#a68a39')];
      for(let j=0;j<5;j++){
        const u=(j-2)*1.02,v=-.95+.08*hash(k,j);
        plait(u,v,.25,.178,j);
        const p=at(u,.136,v);
        e.prism(xi(p[0],p[2],.205/40,12),p[1]-.001,p[1],shadow,PL);
        for(let i=0;i<10;i++){
          const a=i*Math.PI/3+k, r=i===0?0:i<7?.124:.071;
          const angle=i<7?a:k+Math.PI/6+i*Math.PI*2/3;
          const x=u+Math.cos(angle)*r,z=v+Math.sin(angle)*r,y=i<7?.19:.287;
          const c=colours[Math.floor(hash(j+k,i)*4)],o=at(x,y,z);
          const ring=(b,r,h)=>at(x+r*Math.cos(b),y+h,z+r*Math.sin(b));
          for(let l=0;l<6;l++){
            const b=l*Math.PI/3, d=(l+1)*Math.PI/3;
            const m=ring(b,.061,-.016),n=ring(d,.061,-.016);
            const f=ring(b,.047,.036),g=ring(d,.047,.036);
            e.tri(at(x,y-.055,z),m,n,c,PL,o);
            e.quad(m,n,g,f,c,PL,o);
            e.tri(f,g,at(x,y+.052,z),c,PL,o);
            if(l%2)e.tri(ring(b,.013,.047),ring(d,.013,.047),ring(b+.5,.019,.072),red,PL,o);
          }
        }
      }
      for(const u of [-1.64,1.54])basket(u,.14,.42,.44);
    }
  }else if(s.kind==='fish'){
    // Whole fish lying on one side. The long axis runs down the board,
    // with a pale belly, darker dorsal edge and a forked, flattened tail.
    const belly=St('#dbd1b2'),silver=St('#9baead'),back=St('#485b61'),fin=St('#776557');
    const scales=[back,silver,belly,belly,silver,back];
    const section=[[-.28,.019,.009],[-.19,.072,.033],[-.06,.093,.045],
                   [.074,.067,.032],[.18,.019,.013]];
    for(let j=0;j<4;j++){
      const u=(j-1.5)*1.30;
      for(let i=-2;i<=2;i++)box(u+i*.23,0,-.66,.226,.115,1.04,i%2?cord:reed);
      for(const d of [-1,1])box(u+d*.58,0,-.66,.053,.15,1.08,cord);
      for(let i=0;i<5;i++){
        const x=u+(i-2)*.218, v=-.75+.18*hash(k+i,j),size=.78+.22*hash(k+j,i+41);
        const side=(j+i)%2?1:-1;
        const p=(z,w,h)=>at(x+size*(w+z*.08),.115+size*(.045*Math.sin(Math.PI/3)+h),v+size*z*side);
        const ring=([z,w,h],l)=>p(z,w*Math.cos(l*Math.PI/3),h*Math.sin(l*Math.PI/3));
        for(let l=0;l<6;l++){
          for(let t=1;t<section.length;t++){
            const a=section[t-1],b=section[t];
            e.quad(ring(a,l),ring(a,l+1),ring(b,l+1),ring(b,l),
                   scales[l],PL,p((a[0]+b[0])*.5,0,0));
          }
          e.tri(p(-.30,0,0),ring(section[0],l),ring(section[0],l+1),silver,PL,p(-.19,0,0));
          e.tri(p(.19,0,0),ring(section[4],l),ring(section[4],l+1),back,PL,p(.14,0,0));
        }
        e.tri(p(.17,.02,0),p(.17,-.02,0),p(.23,0,-.026),fin,PL,p(.2,0,-.1));
        for(const d of [-1,1])
          e.tri(p(.17,.02*d,0),p(.29,.082*d,-.033),p(.23,0,-.026),fin,PL,p(.2,0,-.1));
        e.tri(p(-.216,.012,.03),p(-.238,.02,.029),p(-.232,0,.03),shadow,PL,p(-.21,0,0));
      }
    }
    for(const u of [-2.06,1.82])basket(u,.43,.44,.38);
  }else{
    // Rounded green glass, short throat and turned lip. Opaque in the
    // static batch, with small reflected highlights on the raised rim.
    const lip=St('#b3d4b9');
    for(let j=-2;j<=2;j++){
      box(j,0,.04,.84,.18,.65,cord);
      for(let i=-1;i<=1;i++){
        const u=j+i*.238, v=-.14+.24*hash(k+i,93+j);
        const c=St(['#5d8a78','#91b29a','#698c7c'][i+1]);
        band(u,.18,v,.058,.089,.075,c,0);
        band(u,.255,v,.089,.078,.053,c,0);
        band(u,.308,v,.078,.027,.036,c,0);
        band(u,.344,v,.027,.027,.048,c,0);
        band(u,.392,v,.027,.039,.01,lip,0);
      }
    }
  }
}
