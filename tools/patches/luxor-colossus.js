function carveLuxorColossus(mesh,cx,floor,cz,height,standing){
  // Ramesses II before the pylon of Luxor: two seated colossi beside the gate (grey granodiorite), four standing ones
  // along the towers (red granite). Proportions on the grid of the Egyptian canon (a standing figure 18 squares to the
  // hairline, a seated one 14); height = base to the tip of the double crown (about 15.5 m for the seated pair).
  const P=standing?{body:Ee('#a8806c'),light:Ee('#b48c77'),dark:Ee('#946f60')}:{body:Ee('#7c7772'),light:Ee('#8b8680'),dark:Ee('#66615d')};
  const project=([x,y,z])=>[cx+x*height,floor+y*height,cz+z*height];
  const shape=templeStoneCarver(mesh,true,project,U.dark),S=mhSculptor(mesh,project,U.dark);
  const base=standing?.05:.06,u=(1-base)/(standing?23.56:19.56);   // one grid square; the crown ends 7.1 squares above the chin
  const Y=n=>base+n*u;                                              // height of the n-th square above the soles
  if(standing){
    shape.brick(0,0,.4*u,7.2*u,base,9*u,P.dark);
    shape.brick(0,base,-2.0*u,3.4*u,Y(17.2)-base,1.6*u,P.dark);                                           // back pillar
    mhStandingKing(S,Y,u,P,{crown:'double',beard:true,rough:.02*u*height});
    shape.brick(0,base,-.8*u,.9*u,Y(7.2)-base,2.4*u,P.dark);                                              // the stone left between the legs
    return;
  }
  // ---- seated
  shape.brick(0,0,.9*u,7.6*u,base,9.4*u,P.dark);
  shape.brick(0,base,-.78*u,6.7*u,Y(5.35)-base,4.45*u,P.dark);                                             // the block throne
  shape.brick(0,Y(5.35),-2.75*u,6.7*u,u*2.6,.5*u,P.dark);                                                  // its low back
  mhSeatedKing(S,S,Y,u,P,{crown:'double',beard:true,shape,rough:.02*u*height});
  mhSmallQueen(S,-u*2.95,2.3*u,Y,u,P,{rough:.02*u*height});                                                                     // the queen, knee-high beside the right leg
  // the union of the Two Lands on the sides of the throne
  for(const s of [-1,1]) mhReliefFace(mesh,'sematawy',cz-.78*u*height,floor+(base+u*.3)*height,cx+s*3.36*u*height,cx+s*3.36*u*height,4.2*u*height,4.2*u*height,(Y(5.25)-base-u*.3)*height,{seed:41+s,wear:.4,site:'ルクソール神殿'},s,'x',[.03,.03,.97,.97]);
}
// ---------------------------------------------------------------------------------------------------------------
// Carving in the round. A statue is built from skins: grids of points with their own smooth normals and shades,
// written straight into the outdoor mesh, so that a face is one continuous surface in which the eyes, the nose and
// the mouth are modelled as on stone, not parts stuck on.
function mhSculptor(mesh,project,kind){
  const hash=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s);};
  const noise=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),f=t=>t*t*(3-2*t),a=f(x-X),b=f(y-Y),c=f(z-Z),L=(p,q,t)=>p+(q-p)*t;
    return L(L(L(hash(X,Y,Z),hash(X+1,Y,Z),a),L(hash(X,Y+1,Z),hash(X+1,Y+1,Z),a),b),L(L(hash(X,Y,Z+1),hash(X+1,Y,Z+1),a),L(hash(X,Y+1,Z+1),hash(X+1,Y+1,Z+1),a),b),c);};
  // grid[j][i] = a point in the measure of the statue. o.inside: a point within the volume; o.tone[j][i]: shade of a
  // vertex; o.cell(j,i): colour of a whole cell (stripes); o.rough: depth of weathering in metres; o.open: the
  // columns do not close on themselves; o.cap0, o.cap1: close the first / last row with a flat face.
  function skin(grid,color,o={}){
    const J=grid.length,I=grid[0].length,wrap=!o.open;
    let W=grid.map(r=>r.map(project));
    const at=(G,j,i)=>G[j<0?0:j>=J?J-1:j][wrap?(i+I)%I:i<0?0:i>=I?I-1:i];
    const normals=G=>G.map((r,j)=>r.map((p,i)=>{const a=at(G,j,i+1),b=at(G,j,i-1),c=at(G,j+1,i),d=at(G,j-1,i),ux=a[0]-b[0],uy=a[1]-b[1],uz=a[2]-b[2],vx=c[0]-d[0],vy=c[1]-d[1],vz=c[2]-d[2];
      const n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx],len=Math.hypot(n[0],n[1],n[2])||1;return [n[0]/len,n[1]/len,n[2]/len];}));
    let N=normals(W);
    const ins=project(o.inside);let sum=0;
    for(let j=0;j<J;j++)for(let i=0;i<I;i++){const p=W[j][i],n=N[j][i];sum+=n[0]*(p[0]-ins[0])+n[1]*(p[1]-ins[1])+n[2]*(p[2]-ins[2]);}
    const sg=sum<0?-1:1;
    if(o.rough){const k=o.grain||1.1;W=W.map((r,j)=>r.map((p,i)=>{const n=N[j][i],d=sg*o.rough*(noise(p[0]*k,p[1]*k,p[2]*k)+.5*noise(p[0]*k*2.7,p[1]*k*2.7,p[2]*k*2.7)-.75);return [p[0]+n[0]*d,p[1]+n[1]*d,p[2]+n[2]*d];}));N=normals(W);}
    const put=(j,i,c)=>{const p=W[j][i],n=N[j][i],t=(o.tone?o.tone[j][i]:1)*(.95+.1*noise(p[0]*1.9,p[1]*1.9,p[2]*1.9));
      mesh.p.push(p[0],p[1],p[2]);mesh.n.push(n[0]*sg,n[1]*sg,n[2]*sg);mesh.c.push(c[0]*t,c[1]*t,c[2]*t);mesh.k.push(kind);};
    for(let j=0;j<J-1;j++)for(let i=0;i<(wrap?I:I-1);i++){
      const k=wrap?(i+1)%I:i+1,c=o.cell?o.cell(j,i):color,A=W[j][i],B=W[j][k],C=W[j+1][k],n=N[j][i];
      const g=((B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]))*n[0]+((B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2]))*n[1]+((B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]))*n[2];
      const q=[[j,i],[j,k],[j+1,k],[j+1,i]];
      for(const v of g*sg>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])put(q[v][0],q[v][1],c);
    }
    for(const j of [o.cap0?0:-1,o.cap1?J-1:-1])if(j>=0){const r=W[j],m=r.reduce((a,p)=>[a[0]+p[0]/I,a[1]+p[1]/I,a[2]+p[2]/I],[0,0,0]);for(let i=0;i<I;i++)mesh.tri(m,r[i],r[(i+1)%I],color,ins,kind);}
  }
  // A limb or a trunk: sections along an axis, their measures joined by a smooth curve.
  // keys: [t, c0, c1, ra, rb, rb2, q]. axis 'y' (upright): c0 = x, c1 = z, ra across, rb to the front, rb2 to the back.
  // axis 'z' (lying forward): c0 = x, c1 = y, ra across, rb upward, rb2 downward. q squares the section (1 = an ellipse).
  // o.relief(a, t, angle) -> {d: outward, f: to the front (or upward), t: along the axis, tone} models the surface.
  function loft(axis,keys,color,o={}){
    const f=mhCurve(keys),t0=keys[0][0],t1=keys[keys.length-1][0],n=o.rows||16,ts=o.ts||Array.from({length:n+1},(_,j)=>t0+(t1-t0)*j/n);
    const m=o.sides||24,angles=o.angles||Array.from({length:m},(_,i)=>i*2*Math.PI/m),grid=[],tone=[];
    for(const t of ts){const v=f(t),c0=v[1],c1=v[2],ra=v[3],rb=v[4],rb2=v.length>5?v[5]:rb,q=v.length>6?v[6]:(o.q??.88),row=[],tr=[];
      for(const th of angles){const s=Math.sin(th),c=Math.cos(th),da=ra*Math.sign(s)*Math.pow(Math.abs(s),q),db=(c>=0?rb:rb2)*Math.sign(c)*Math.pow(Math.abs(c),q);
        let a=c0+da,b=c1+db,tt=t,tn=1;
        if(o.relief){const r=o.relief(a,t,th,b);if(r){const len=Math.hypot(da,db)||1;a+=(r.d||0)*da/len;b+=(r.d||0)*db/len+(r.f||0);tt+=r.t||0;if(r.tone!==undefined)tn=r.tone;}}
        row.push(axis==='y'?[a,tt,b]:[a,b,tt]);tr.push(tn);}
      grid.push(row);tone.push(tr);}
    const mid=f((t0+t1)/2);
    skin(grid,color,{tone,inside:axis==='y'?[mid[1],mid[0],mid[2]]:[mid[1],mid[2],mid[0]],...o});
  }
  return {skin,loft,noise};
}
// Station values joined by a smooth curve (a cubic through the keys).
function mhCurve(keys){
  return t=>{let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;
    const a=keys[Math.max(0,i-1)],b=keys[i],c=keys[i+1],d=keys[Math.min(keys.length-1,i+2)],h=c[0]-b[0],s=Math.max(0,Math.min(1,(t-b[0])/h)),s2=s*s,s3=s2*s;
    return b.map((v,k)=>{if(!k)return t;const m0=(c[k]-a[k])/((c[0]-a[0])||1)*h,m1=(d[k]-b[k])/((d[0]-b[0])||1)*h;return (2*s3-3*s2+1)*v+(s3-2*s2+s)*m0+(-2*s3+3*s2)*c[k]+(s3-s2)*m1;});};
}
// Colossi are heavier than the canon drawn on a wall: mhStout thickens the sections of a limb.
const mhStout=(keys,k)=>keys.map(q=>q.map((v,i)=>i>=3&&i<=5?v*k:v));
const mhBell=(v,c,s)=>Math.exp(-((v-c)/s)*((v-c)/s)),mhStep=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
// The face, as depth over the plane of the face: X across, Y upward from the chin, both in head measures (the
// brow band lies at Y = 2). k = 1: fresh carving; smaller: weathered. Returns [depth, shade].
function mhFaceRelief(X,Y,k){
  const g=mhBell,ss=mhStep,ax=Math.abs(X),eyeY=1.3,ex=.47,arc=Math.sqrt(Math.max(0,1-((ax-ex)/.3)*((ax-ex)/.3)));
  const lidT=eyeY+.12*arc,lidB=eyeY-.08*arc,inEye=ss(.16,.21,ax)*(1-ss(.73,.78,ax));
  const browY=1.57+.05*Math.sin(Math.PI*Math.max(0,Math.min(1,(ax-.1)/.85)));
  const noseT=Math.max(0,Math.min(1,(1.46-Y)/.58)),noseOn=ss(.8,.87,Y)*(1-ss(1.42,1.54,Y));
  const my=.56+.012*(ax/.3)*(ax/.3),lipU=1-ss(.2,.34,ax),lipL=1-ss(.16,.3,ax),line=1-ss(.24,.36,ax);
  let d=0,shade=0;
  d+=.04*g(Y,browY+.04,.05)*ss(.08,.16,ax)*(1-ss(.86,.98,ax));                    // brows
  d-=.055*g(ax,ex,.3)*g(Y,eyeY,.16);                                              // the hollows of the eyes
  d+=.07*g(ax,ex,.23)*g(Y,eyeY+.01,.11);                                               // the eyeballs
  d+=.034*g(Y,lidT,.022)*inEye+.018*g(Y,lidB,.02)*inEye;                          // the lids
  d+=.02*g(Y,eyeY+.03,.035)*ss(.72,.78,ax)*(1-ss(.96,1.04,ax));                    // the cosmetic line toward the temple
  d+=(.05+.27*Math.pow(noseT,1.25))*g(X,0,.1+.09*noseT)*noseOn;                   // the nose
  d+=.085*g(ax,.19,.085)*g(Y,.9,.07);                                             // its wings
  d+=.05*g(X,0,.45)*g(Y,.56,.2);                                                  // the mound of the mouth
  d+=.07*g(Y,my+.052,.042)*lipU+.085*g(Y,my-.06,.05)*lipL-.04*g(Y,my,.015)*line;   // the lips and the line between them
  d+=.1*g(X,0,.3)*g(Y,.17,.15)-.03*g(X,0,.25)*g(Y,.36,.05);                       // the chin and the hollow above it
  d+=.06*g(ax,.58,.32)*g(Y,.8,.32)-.012*g(X,0,.04)*g(Y,.71,.07);                   // the cheeks; the furrow under the nose
  shade=.1*g(ax,ex,.3)*g(Y,eyeY+.06,.1)+.15*g(Y,my,.02)*line+.16*g(X,0,.2)*g(Y,.8,.045)+.08*g(X,0,.3)*g(Y,.37,.05)+.14*g(Y,lidT,.02)*inEye+.08*g(Y,lidB,.02)*inEye;
  return [d*k,1-shade*k];
}
// Head of a king: the face, the ears, the head-cloth (its wings on the shoulders, the band over the brow, the lappets
// on the chest, the cobra), the beard, and the double crown where o.crown says so. cy = under the chin, zc = the axis
// of the trunk; chest(x,y) = the front of the chest. o.face false: no features (the rebuilt colossus of Memnon);
// o.wear 0..1: how far the features have weathered away. Returns the top.
function mhColossusHead(S,cy,zc,u,P,o={},chest=()=>zc+u){
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),hu=u,zh=zc+hu*.2,fresh=1-(o.wear||0)*.8,L=P.body,D=mix(P.body,P.dark,.45*fresh),cloth=mix(P.body,P.dark,.08),stripe=mix(P.body,P.dark,.5*fresh);
  const k=o.face===false?0:1-(o.wear||0),rough=o.rough||0;
  S.loft('y',[[cy-u*.75,0,zc+u*.02,u*.72,u*.72,u*.72],[cy+hu*.1,0,zh-hu*.12,u*.6,u*.62,u*.66],[cy+hu*.7,0,zh-hu*.08,u*.6,u*.6,u*.66]],L,{rows:6,sides:20,rough});   // neck
  // the face: rows close together where the features are, columns close together across the front
  const ts=[];for(let y=0;y<2.75;y+=(y>.28&&y<1.0)||(y>1.12&&y<1.64)?.03:y<1.8?.065:.24)ts.push(cy+hu*y);ts.push(cy+hu*2.75);
  const angles=[];for(let a=-180;a<180;a+=Math.abs(a)<54?3:Math.abs(a)<102?6:20)angles.push(a*Math.PI/180);
  S.loft('y',[[cy,0,zh,hu*.26,hu*.5,hu*.9],[cy+hu*.12,0,zh,hu*.5,hu*.78,hu*1.0],[cy+hu*.35,0,zh,hu*.74,hu*.9,hu*1.0],[cy+hu*.6,0,zh,hu*.88,hu*.93,hu*1.0],[cy+hu*.9,0,zh,hu*.97,hu*.95,hu*1.0],
    [cy+hu*1.3,0,zh,hu*1.0,hu*.91,hu*1.0],[cy+hu*1.55,0,zh,hu*.98,hu*.97,hu*1.0],[cy+hu*1.9,0,zh,hu*.93,hu*.95,hu*1.0],[cy+hu*2.3,0,zh,hu*.88,hu*.9,hu*.95],[cy+hu*2.75,0,zh,hu*.5,hu*.5,hu*.5]],L,
    {ts,angles,q:1,rough,relief:(a,t,th)=>{const c=Math.cos(th);if(c<=0||!k)return null;const [d,tone]=mhFaceRelief(a/hu,(t-cy)/hu,k),w=mhStep(0,.45,c);return {f:d*hu*w,tone:1-(1-tone)*w};}});
  for(const s of [-1,1]) S.loft('y',[[cy+hu*1.0,s*hu*1.0,zh+hu*.16,hu*.04,hu*.07,hu*.07],[cy+hu*1.12,s*hu*1.03,zh+hu*.17,hu*.07,hu*.15,hu*.15],[cy+hu*1.36,s*hu*1.08,zh+hu*.16,hu*.1,hu*.22,hu*.22],[cy+hu*1.58,s*hu*1.08,zh+hu*.14,hu*.08,hu*.19,hu*.19],[cy+hu*1.72,s*hu*1.04,zh+hu*.12,hu*.03,hu*.07,hu*.07]],L,
    {rows:10,sides:12,rough:rough*.3,relief:(a,t,th)=>{const hollow=mhBell(t,cy+hu*1.36,hu*.16)*mhStep(.3,.9,Math.cos(th));return {f:-.05*hu*hollow,tone:1-.22*hollow};}});   // ears, standing before the cloth
  // the head-cloth: one skin from the shoulders over the crown of the head; in front it lies behind the face and the
  // ears up to the brow, where its band comes forward round the forehead. Each row is a stripe.
  const cell=j=>j===17||j===18?L:j%2?stripe:cloth;
  S.loft('y',[[cy-hu*.62,0,zh-hu*.2,hu*2.3,hu*.22,hu*.75,.55],[cy+hu*.3,0,zh-hu*.2,hu*2.12,hu*.24,hu*.85,.55],[cy+hu*1.2,0,zh-hu*.16,hu*1.78,hu*.26,hu*.95,.6],[cy+hu*1.7,0,zh-hu*.12,hu*1.44,hu*.3,hu*1.02,.7],
    [cy+hu*1.76,0,zh-hu*.1,hu*1.38,hu*1.1,hu*1.03,.8],[cy+hu*1.84,0,zh-hu*.1,hu*1.33,hu*1.1,hu*1.04,.82],[cy+hu*2.05,0,zh-hu*.1,hu*1.22,hu*1.1,hu*1.05,.85],[cy+hu*2.5,0,zh-hu*.1,hu*1.06,hu*1.02,hu*1.02,.9],[cy+hu*2.85,0,zh-hu*.1,hu*.8,hu*.8,hu*.8,.95],[cy+hu*2.98,0,zh-hu*.1,hu*.4,hu*.4,hu*.4,1]],cloth,
    {ts:[...Array.from({length:17},(_,j)=>cy+hu*(-.62+j*2.3/16)),cy+hu*1.76,cy+hu*1.9,cy+hu*2.05,cy+hu*2.25,cy+hu*2.5,cy+hu*2.7,cy+hu*2.85,cy+hu*2.98],sides:34,rough,cell,cap1:true,cap0:true});
  // the lappets that fall from behind the ears onto the chest
  for(const s of [-1,1]){const x=s*hu*1.02,keys=[];for(let j=0;j<=10;j++){const y=cy-hu*.3-j*hu*.25,onChest=mhStep(cy-hu*.2,cy-hu*.9,y);keys.push([y,x-s*hu*.14*onChest,Math.max(zh-hu*.02,chest(x-s*hu*.14*onChest,y)-hu*.02),hu*.4,hu*.07,hu*.07,.5]);}
    keys.reverse();S.loft('y',keys,cloth,{rows:10,sides:14,rough:rough*.3,cell:(j)=>j%2?stripe:cloth,cap0:true});}
  // the cobra over the brow
  S.loft('y',[[cy+hu*1.78,0,zh+hu*1.02,hu*.07,hu*.06,hu*.06],[cy+hu*1.98,0,zh+hu*1.06,hu*.13,hu*.07,hu*.06],[cy+hu*2.2,0,zh+hu*1.1,hu*.19,hu*.08,hu*.06],[cy+hu*2.4,0,zh+hu*1.1,hu*.14,hu*.1,hu*.07],[cy+hu*2.52,0,zh+hu*1.14,hu*.07,hu*.1,hu*.07],[cy+hu*2.6,0,zh+hu*1.16,hu*.03,hu*.04,hu*.03]],L,{rows:10,sides:10,rough:rough*.5});
  if(o.beard) S.loft('y',[[cy-hu*1.75,0,zh+hu*.74,hu*.27,hu*.2,hu*.2],[cy-hu*1.6,0,zh+hu*.74,hu*.3,hu*.22,hu*.22],[cy-hu*.6,0,zh+hu*.72,hu*.25,hu*.2,hu*.2],[cy+hu*.1,0,zh+hu*.66,hu*.22,hu*.18,hu*.18]],D,{rows:12,sides:12,q:.7,rough,cell:j=>j%2?D:P.body,cap0:true});
  if(o.crown!=='double') return cy+hu*2.98;
  // the double crown: the red crown with its tall back, the white crown rising out of it
  S.loft('y',[[cy+hu*2.7,0,zh-hu*.1,hu*1.1,hu*1.12,hu*1.12],[cy+hu*3.5,0,zh-hu*.16,hu*1.26,hu*1.26,hu*1.26],[cy+hu*4.25,0,zh-hu*.22,hu*1.4,hu*1.38,hu*1.38]],P.body,{rows:8,sides:28,q:1,rough,cap1:true});
  S.loft('y',[[cy+hu*3.9,0,zh-hu*1.32,hu*.5,hu*.26,hu*.26],[cy+hu*5.6,0,zh-hu*1.58,hu*.42,hu*.22,hu*.22],[cy+hu*6.95,0,zh-hu*1.74,hu*.28,hu*.14,hu*.14]],P.body,{rows:8,sides:12,q:.8,rough,cap1:true});
  S.loft('y',[[cy+hu*4.05,0,zh-hu*.06,hu*.98,hu*.98,hu*.98],[cy+hu*5.1,0,zh-hu*.1,hu*.94,hu*.94,hu*.94],[cy+hu*6.0,0,zh-hu*.14,hu*.74,hu*.74,hu*.74],[cy+hu*6.6,0,zh-hu*.15,hu*.46,hu*.46,hu*.46],[cy+hu*6.86,0,zh-hu*.15,hu*.5,hu*.5,hu*.5],[cy+hu*7.08,0,zh-hu*.15,hu*.24,hu*.24,hu*.24]],P.body,{rows:16,sides:24,q:1,rough,cap1:true});
  return cy+hu*7.1;
}
// The trunk from the waist to the root of the neck (y0 = the level of the belt), with the breast, the furrow down the
// middle and the navel modelled on its front. Returns chest(x,y): the front surface, for what lies on it.
function mhColossusTrunk(S,y0,zs,u,P,o={}){
  const keys=[[y0-.7*u,0,zs,1.72*u,1.08*u,1.0*u],[y0,0,zs,1.6*u,1.1*u,1.0*u],[y0+u,0,zs,1.58*u,1.13*u,1.0*u],[y0+2.1*u,0,zs,1.78*u,1.17*u,1.03*u],[y0+3.1*u,0,zs,2.04*u,1.22*u,1.07*u],
    [y0+3.9*u,0,zs,2.15*u,1.08*u,1.05*u],[y0+4.5*u,0,zs,2.1*u,.92*u,.98*u],[y0+4.85*u,0,zs,1.5*u,.78*u,.88*u],[y0+5.15*u,0,zs+.03*u,.72*u,.66*u,.7*u]];
  const g=mhBell,ss=mhStep,k=1-(o.wear||0)*.7;
  const front=(x,t)=>{const X=x/u,Yn=(t-y0)/u,ax=Math.abs(X),furrow=g(X,0,.09)*ss(.6,1.1,Yn)*(1-ss(3.6,4.0,Yn)),navel=g(X,0,.1)*g(Yn,.65,.1),under=g(Yn,2.6,.13)*g(ax,.95,.8);
    return {f:k*u*(.1*g(ax,.98,.72)*g(Yn,3.2,.5)-.03*under-.035*furrow-.07*navel+.05*g(X,0,.8)*g(Yn,1.05,.55)+.03*g(Yn,4.42+.05*ax,.08)*ss(.15,.3,ax)*(1-ss(1.7,2.0,ax))),tone:1-k*(.1*furrow+.3*navel+.08*under)};};
  S.loft('y',keys,P.body,{rows:26,sides:36,q:.8,rough:o.rough,relief:(a,t,th)=>Math.cos(th)>0?front(a,t):null});
  S.loft('y',[[y0-.08*u,0,zs,1.64*u,1.15*u,1.04*u],[y0+.24*u,0,zs,1.62*u,1.16*u,1.04*u]],P.body.map((v,i)=>v+(P.dark[i]-v)*.45),{rows:2,sides:36,q:.8,rough:o.rough,relief:(a,t,th)=>Math.cos(th)>0?{f:.05*u*g(a/u,0,.32)*g((t-y0)/u,.08,.12)}:null});   // the belt and its clasp
  const f=mhCurve(keys);
  return (x,y)=>{const v=f(Math.max(keys[0][0],Math.min(keys[keys.length-1][0],y))),r=Math.min(.999,Math.abs(x)/v[3]);return zs+v[4]*Math.pow(Math.max(0,1-Math.pow(r,2/.8)),.4)+front(x,y).f;};
}
// A foot standing flat: x = its middle, z0 = the axis of the leg above it, s = which foot (the great toe lies inward).
// The foot runs to the ball; the five toes are carved one by one, shorter toward the outside.
function mhColossusFoot(S,x,s,z0,y,u,color,o={}){
  const rough=(o.rough||0)*.4;
  S.loft('z',[[z0-.7*u,x,y,.56*u,1.0*u,.02*u],[z0+.1*u,x,y,.63*u,.95*u,.02*u],[z0+.9*u,x,y,.74*u,.64*u,.02*u],[z0+1.5*u,x,y,.83*u,.44*u,.02*u],[z0+1.95*u,x,y,.84*u,.28*u,.02*u]],color,{rows:14,sides:24,q:.75,rough,cap1:true});
  [[.6,.22,2.95,.25],[.22,.16,2.86,.2],[-.09,.15,2.72,.18],[-.38,.14,2.54,.16],[-.64,.12,2.32,.14]].forEach(([v,w,tip,h])=>{const tx=x-s*v*u,za=z0+1.5*u,len=(tip-1.5)*u;
    S.loft('z',[[za,tx,y,w*u,h*u,.02*u],[za+len*.6,tx,y,w*u,h*u*.92,.02*u],[za+len*.9,tx,y,w*u*.92,h*u*.72,.02*u],[za+len,tx,y,w*u*.55,h*u*.3,.02*u]],color,{rows:6,sides:10,q:.85,rough,cap1:true});});
}
// A lower leg from the ankle to the top of the knee: the edge of the shin, the kneecap, the swell of the calf.
// keys may be given for a whole standing leg.
function mhColossusLeg(S,x,z0,Y,u,color,o={}){
  const g=mhBell,ss=mhStep;
  const keys=o.keys||[[Y(.5),x,z0-.1*u,.5*u,.6*u,.6*u],[Y(1.3),x,z0-.06*u,.5*u,.62*u,.62*u],[Y(2.4),x,z0-.04*u,.62*u,.72*u,.82*u],[Y(3.5),x,z0-.03*u,.74*u,.78*u,.98*u],[Y(4.6),x,z0,.72*u,.8*u,.9*u],
    [Y(5.3),x,z0+.04*u,.7*u,.84*u,.8*u],[Y(5.8),x,z0+.08*u,.8*u,.93*u,.8*u],[Y(6.18),x,z0+.04*u,.84*u,.86*u,.8*u],[Y(6.42),x,z0-.15*u,.8*u,.5*u,.8*u]];
  const stout=mhStout(keys,1.15),cx=mhCurve(stout);
  S.loft('y',stout,color,{rows:o.rows||22,sides:24,q:.9,rough:o.rough,relief:(a,t,th)=>{const c=Math.cos(th);if(c<=0)return null;const v=(a-cx(t)[1])/(.86*u),n=(t-Y(0))/u;
    return {f:u*(.07*g(v,0,.25)*ss(1.1,1.8,n)*(1-ss(4.6,5.2,n))+.12*g(v,0,.55)*g(n,5.82,.3)-.04*g(Math.abs(v),.62,.25)*g(n,5.3,.26)),d:.05*u*g(n,.95,.2)*ss(.5,.9,Math.abs(Math.sin(th)))};}});
}
// A hand laid flat: wrist at z0, the fingers forward; x = its middle, y = what it lies on, s = which hand.
// The back of the hand runs to the knuckles; the four fingers lie side by side, the thumb along the inside.
function mhColossusHand(S,x,s,z0,y,u,color,o={}){
  const rough=(o.rough||0)*.3;
  S.loft('z',[[z0-.1*u,x+s*.26*u,y+.26*u,.45*u,.34*u,.22*u],[z0+.4*u,x+s*.14*u,y+.12*u,.56*u,.32*u,.1*u],[z0+.95*u,x+s*.03*u,y+.08*u,.63*u,.26*u,.07*u],[z0+1.15*u,x,y+.07*u,.62*u,.19*u,.06*u]],color,{rows:10,sides:22,q:.8,rough,cap1:true});
  [[-.465,.155,.82],[-.155,.16,.9],[.155,.155,.84],[.46,.14,.66]].forEach(([v,w,len])=>{const fx=x+s*v*u,za=z0+1.0*u;
    S.loft('z',[[za,fx,y+.1*u,w*u,.13*u,.1*u],[za+len*u*.55,fx,y+.09*u,w*u,.125*u,.09*u],[za+len*u*.9,fx,y+.07*u,w*u*.9,.1*u,.07*u],[za+len*u,fx,y+.05*u,w*u*.5,.04*u,.04*u]],color,{rows:6,sides:10,q:.85,rough,cap1:true});});
  const tx=x-s*.72*u;
  S.loft('z',[[z0+.3*u,tx+s*.12*u,y+.12*u,.16*u,.15*u,.1*u],[z0+.9*u,tx,y+.08*u,.15*u,.13*u,.08*u],[z0+1.3*u,tx,y+.06*u,.13*u,.1*u,.06*u],[z0+1.45*u,tx,y+.05*u,.07*u,.04*u,.04*u]],color,{rows:8,sides:10,q:.85,rough,cap1:true});
}
// The body of a seated king on the grid of the canon: soles 0, seat 5.3, knees 6, belt 7.3, elbows 8.3, shoulders 12,
// chin 12.4, hairline 13.9; six squares across the shoulders with the arms. The lower legs stand upright before the
// throne, the forearms lie along the thighs, the hands rest flat near the knees. low carves what is below the waist,
// top what is above (the northern colossus of Memnon is rebuilt from the waist up). P = {body, light, dark},
// o.upper = colours of the top, o.wear = weathering 0..1, o.face false = a head without features. Returns the top.
function mhSeatedKing(low,top,Y,u,P,o={}){
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),T=o.upper||P,zs=-1.06*u,zl=1.92*u,wear=o.wear||0,rough=o.rough||0,R={rough,wear};
  for(const s of [-1,1]){
    const x=s*u*1.32;
    mhColossusFoot(low,x,s,zl,Y(.02),u,P.body,R);
    mhColossusLeg(low,x,zl,Y,u,P.body,R);
    // upper arm: the round of the shoulder above, the elbow below
    top.loft('y',mhStout([[Y(7.98),s*2.5*u,zs+.02*u,.2*u,.24*u,.24*u],[Y(8.2),s*2.5*u,zs+.02*u,.4*u,.47*u,.5*u],[Y(8.8),s*2.5*u,zs+.01*u,.44*u,.54*u,.56*u],[Y(10.2),s*2.52*u,zs,.5*u,.64*u,.62*u],[Y(11.1),s*2.5*u,zs,.55*u,.72*u,.68*u],
      [Y(11.6),s*2.44*u,zs,.56*u,.7*u,.68*u],[Y(11.9),s*2.3*u,zs,.5*u,.62*u,.62*u],[Y(12.08),s*2.08*u,zs,.36*u,.46*u,.46*u],[Y(12.18),s*1.85*u,zs,.2*u,.3*u,.3*u]],1.12),T.body,{rows:20,sides:18,q:.95,rough});
    // forearm along the thigh, the hand flat before it
    low.loft('z',mhStout([[zs-.5*u,s*2.5*u,Y(8.45),.26*u,.28*u,.28*u],[zs-.24*u,s*2.5*u,Y(8.45),.44*u,.46*u,.44*u],[zs+.5*u,s*2.42*u,Y(8.12),.46*u,.46*u,.44*u],[zs+1.3*u,s*2.16*u,Y(7.5),.42*u,.38*u,.38*u],[zs+1.98*u,s*1.92*u,Y(6.84),.4*u,.28*u,.26*u]],1.12),P.body,{rows:16,sides:20,q:.95,rough});
    mhColossusHand(low,s*1.66*u,s,zs+1.9*u,Y(6.52),u,P.body,R);
    top.loft('y',[[Y(8.0),s*1.95*u,zs-.2*u,.45*u,.36*u],[Y(11.2),s*2.0*u,zs-.2*u,.42*u,.36*u]],T.dark,{rows:1,sides:8,q:.35});                           // the stone left between the arm and the body
  }
  if(o.shape) o.shape.brick(0,Y(0),zl-.1*u,1.2*u,Y(5.9)-Y(0),.9*u,P.dark);                                  // the stone left between the legs
  // the lap: the kilt drawn over the thighs, a hollow between them
  low.loft('z',[[zs-.95*u,0,Y(5.95),1.7*u,.7*u,.6*u],[zs,0,Y(5.92),2.1*u,.62*u,.57*u],[zs+1.1*u,0,Y(5.9),2.34*u,.56*u,.55*u],[zl-.9*u,0,Y(5.9),2.32*u,.55*u,.55*u],[zl+.25*u,0,Y(5.88),2.26*u,.52*u,.53*u]],mix(P.body,P.dark,.25),
    {rows:10,sides:32,q:.5,rough,cap1:true,relief:(a,t,th)=>Math.cos(th)>.2?{f:u*(.11*mhBell(Math.abs(a)/u,1.32,.7)-.06*mhBell(a/u,0,.4)*(1-mhStep(zl-1.2*u,zl+.1*u,t)))}:null});
  // the pleated tab of the royal kilt, hanging between the knees
  low.loft('y',[[Y(4.3),0,zl+.42*u,.36*u,.1*u,.1*u],[Y(5.4),0,zl+.4*u,.44*u,.11*u,.11*u],[Y(6.46),0,zl+.22*u,.52*u,.12*u,.4*u]],P.dark,{rows:12,sides:12,q:.4,rough,cap1:true,cell:j=>j%2?mix(P.body,P.dark,.15+.4*(1-wear)):mix(P.body,P.dark,.15),cap0:true});
  const chest=mhColossusTrunk(top,Y(7.3),zs,u,T,R);
  return mhColossusHead(top,Y(12.45),zs,u,T,{...o,rough},chest);
}
// A king striding, the left leg forward, the arms at the sides and the fists closed on a roll: soles 0, knees 6,
// belt 11.3, shoulders 16, chin 16.4, hairline 17.9.
function mhStandingKing(S,Y,u,P,o={}){
  const zs=-.3*u,rough=o.rough||0,R={rough};
  for(const s of [-1,1]){
    const x=s*1.1*u,z0=s===1?1.5*u:-.6*u;                                                                 // the left leg advanced
    mhColossusFoot(S,x,s,z0,Y(.02),u,P.body,R);
    mhColossusLeg(S,x,z0,Y,u,P.body,{rough,rows:28,keys:[[Y(.5),x,z0-.1*u,.5*u,.6*u,.6*u],[Y(1.3),x,z0-.06*u,.5*u,.62*u,.62*u],[Y(2.4),x,z0-.04*u,.62*u,.72*u,.82*u],[Y(3.5),x,z0-.03*u,.74*u,.78*u,.98*u],[Y(4.6),x,z0,.72*u,.8*u,.9*u],
      [Y(5.3),x,z0+.04*u,.7*u,.84*u,.8*u],[Y(5.8),x,z0+.08*u,.8*u,.95*u,.8*u],[Y(6.4),x,z0+.04*u,.84*u,.92*u,.88*u],[Y(7.8),x,z0*.7+.02*u,.95*u,1.02*u,1.05*u],[Y(9.3),x*.96,z0*.35,1.02*u,1.1*u,1.12*u]]});
    // arm: shoulder, elbow, wrist, and the fist closed on the roll
    S.loft('y',mhStout([[Y(9.1),s*2.56*u,zs+.5*u,.36*u,.42*u,.42*u],[Y(10.2),s*2.58*u,zs+.42*u,.46*u,.56*u,.52*u],[Y(11.6),s*2.56*u,zs+.2*u,.5*u,.6*u,.58*u],[Y(12.3),s*2.54*u,zs+.1*u,.47*u,.58*u,.58*u],[Y(14.2),s*2.5*u,zs,.5*u,.64*u,.62*u],
      [Y(15.1),s*2.46*u,zs,.55*u,.72*u,.68*u],[Y(15.6),s*2.4*u,zs,.56*u,.7*u,.68*u],[Y(15.9),s*2.26*u,zs,.5*u,.62*u,.62*u],[Y(16.08),s*2.05*u,zs,.36*u,.46*u,.46*u],[Y(16.18),s*1.85*u,zs,.2*u,.3*u,.3*u]],1.12),P.body,{rows:26,sides:18,q:.95,rough});
    S.loft('y',mhStout([[Y(7.9),s*2.56*u,zs+.55*u,.26*u,.34*u,.34*u],[Y(8.12),s*2.56*u,zs+.55*u,.46*u,.6*u,.56*u],[Y(8.7),s*2.56*u,zs+.55*u,.5*u,.64*u,.6*u],[Y(9.25),s*2.56*u,zs+.5*u,.38*u,.46*u,.46*u]],1.1),P.body,
      {rows:10,sides:20,q:.85,rough,relief:(a,t,th)=>Math.cos(th)>0?{f:-.05*u*(mhBell((t-Y(7.9))/u,.45,.05)+mhBell((t-Y(7.9))/u,.72,.05)+mhBell((t-Y(7.9))/u,1.0,.05))*mhStep(0,.5,Math.cos(th))}:null});
    S.loft('y',[[Y(8.6),s*1.95*u,zs-.15*u,.55*u,.3*u],[Y(15.2),s*2.0*u,zs-.2*u,.45*u,.34*u]],P.dark,{rows:1,sides:8,q:.35});                               // the stone left between the arm and the body
    S.loft('z',[[zs-.25*u,s*2.56*u,Y(8.45),.2*u,.2*u,.2*u],[zs+1.45*u,s*2.56*u,Y(8.45),.2*u,.2*u,.2*u]],P.body,{rows:1,sides:12,q:1,cap0:true,cap1:true});
  }
  // the kilt with its stiff front panel
  S.loft('y',[[Y(6.9),0,.45*u,2.4*u,1.9*u,1.6*u],[Y(9.4),0,.2*u,2.25*u,1.65*u,1.5*u],[Y(10.9),0,zs+.1*u,1.9*u,1.32*u,1.2*u],[Y(11.35),0,zs,1.66*u,1.14*u,1.04*u]],P.body.map((v,i)=>v+(P.dark[i]-v)*.25),{rows:14,sides:36,q:.8,rough,cap0:true});
  S.loft('y',[[Y(6.8),0,2.42*u,.74*u,.12*u,.3*u],[Y(9.0),0,1.94*u,.56*u,.12*u,.3*u],[Y(11.1),0,zs+1.22*u,.3*u,.1*u,.3*u]],P.dark,{rows:14,sides:12,q:.4,rough,cell:j=>j%2?P.body.map((v,i)=>v+(P.dark[i]-v)*.55):P.body.map((v,i)=>v+(P.dark[i]-v)*.15),cap0:true});
  const chest=mhColossusTrunk(S,Y(11.3),zs,u,P,R);
  return mhColossusHead(S,Y(16.45),zs,u,P,{...o,rough},chest);
}
// A queen at the king's leg: sheath dress, the heavy wig, the tall plumes; knee-high to the king.
function mhSmallQueen(S,qx,qz,Y,u,P,o={}){
  const Q=P.body,rough=o.rough||0;
  S.loft('y',[[Y(.45),qx,qz,u*.42,u*.36],[Y(1.6),qx,qz,u*.36,u*.32],[Y(2.9),qx,qz,u*.46,u*.38],[Y(3.5),qx,qz,u*.4,u*.34],[Y(4.1),qx,qz,u*.5,u*.36],[Y(4.45),qx,qz,u*.3,u*.28]],Q,{rows:16,sides:16,q:.9,rough});
  S.loft('y',[[Y(4.4),qx,qz,u*.24,u*.24],[Y(4.75),qx,qz+u*.03,u*.3,u*.32],[Y(5.2),qx,qz+u*.02,u*.28,u*.3],[Y(5.32),qx,qz,u*.12,u*.12]],Q,{rows:8,sides:14,q:.95,rough});
  S.loft('y',[[Y(3.9),qx,qz-u*.08,u*.5,u*.3],[Y(4.8),qx,qz-u*.06,u*.46,u*.36],[Y(5.3),qx,qz,u*.36,u*.36],[Y(5.42),qx,qz,u*.2,u*.2]],P.body.map((v,i)=>v+(P.dark[i]-v)*.4),{rows:8,sides:14,q:.8,rough});
  if(o.plumes!==false) S.loft('y',[[Y(5.3),qx,qz,u*.3,u*.14],[Y(6.0),qx,qz,u*.34,u*.12],[Y(6.5),qx,qz,u*.2,u*.1]],Q,{rows:6,sides:12,q:.8,rough,cap1:true});
}
