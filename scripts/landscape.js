// Third-century field details. These builders share the existing monument batch,
// world scale and shadow pass. All dimensions inside a facade are in metres.
// For evidence, assumptions and exclusions see docs/landscape-3c.md.
function mhKaranisHome(mesh, cx, base, cz, row, column) {
  const seed = row * 19 + column * 83 + 31, rand = mhRng(seed);
  const tint = (c, f) => c.map(x => x * f);
  const clay = Ee(['#b39972', '#ae906d', '#a48361', '#bc9e77', '#b09169'][seed % 5], .90 + .16 * rand());
  const earth = 11, timber = 12, brown = Ee('#705034'), deep = Ee('#291e16');
  const H = 5.88 + (seed % 3) * 1.27 + rand() * .36;
  const floors = H < 6.5 ? 2 : 3, level = H / floors;
  const half = 4.5, top = base + l(H);
  const center = [cx, base + l(H / 2), cz];
  // The four faces meet on the old 9 m square footprint. Cut out actual recesses
  // and close them at depth, keeping the original non-enterable boundary.
  for (let face = 0; face < 4; face++) {
    const dx = [0, 1, 0, -1][face], dz = [1, 0, -1, 0][face];
    const p = (u, h, d = 0) => [cx + l(dz * u + dx * (half + d)), base + l(h), cz + l(dx * -u + dz * (half + d))];
    const box = (u, h, d, w, ht, dep, c, mat = timber) => {
      const a = p(u, h, d);
      mesh.box(...a, l(dx ? dep : w), l(dx ? w : dep), l(ht), c, mat);
    };
    const sheet = (x, y, X, Y, d, color, mat) => {
      if (Y > y && X > x) mesh.quad(p(x,y,d), p(X,y,d), p(X,Y,d), p(x,Y,d), color, center, mat);
    };
    const hole = (x, y, w, h, door) => {
      const X = x + w, Y = y + h, d = door ? -.23 : -.33;
      const lining = [p(x,y), p(X,y), p(X,Y), p(x,Y)], back = lining.map((_, k) => p(k===1 || k===2 ? X : x, k>1 ? Y : y, d));
      // The reveals face INTO the opening. Use one interior reference per side.
      for (let j = 0; j < 4; j++) {
        const k = (j + 1) % 4;
        const ref = p(x + w * [.5,1.5,.5,-.5][j], y + h * [-.5,.5,1.5,.5][j], d / 2);
        mesh.quad(lining[j], lining[k], back[k], back[j], tint(clay,[.95,.63,.42,.69][j]), ref, earth);
      }
      sheet(x,y,X,Y,d,door ? Ee('#57402e') : Ee('#181511'),U.dark);
      const mid = x + w/2, frame = tint(brown, .84 + rand() * .28);
      for (const side of [x+.04,X-.04]) box(side, y, -.06, .08,h,.14,frame);
      box(mid, Y-.075, -.04, w+.21,.095,.18,tint(frame,1.14));
      box(mid, y, -.045, w+.07,.065,.2,frame);
      if (door) {
        // A few joined panel doors and simpler planked leaves.
        const panels = (seed % 4 === 1);
        for (let n = 0; n < (panels ? 2 : 5); n++) {
          const count = panels ? 2 : 5, size = (w-.16)/count, left = x+.08 + n*size;
          sheet(left+.008,y+.06,left+size-.008,Y-.08,d+.012,tint(frame,.78+.25*rand()),timber);
        }
        if (panels) {
          for (const a of [x+.12,mid,X-.12]) box(a,y+.055,d+.05,.075,h-.12,.08,frame);
          for (const a of [.09,.48,1.25,1.8]) box(mid,y+a,d+.048,w-.14,.09,.07,tint(frame,1.12));
        }
        box(mid,y-.02,.06,w+.3,.09,.22,Ee('#ab9875'),U.rubble);
      } else {
        const vertical = rand() > .4;
        for (const f of [.33,.66]) {
          const u = vertical ? x+w*f : mid;
          const v = vertical ? y+.04 : y+h*f;
          box(u,v,-.097,vertical ? .043 : w-.1,vertical ? h-.08 : .042,.05,frame);
        }
      }
    };
    // Vary the height and alignment of construction lifts, rough repairs and
    // upper windows. The openings sit high, tucked under the next floor.
    const entrance = face === 0 ? (rand()-.5)*1.8 : null;
    for (let storey = 0; storey < floors; storey++) {
      const y = storey*level, Y = y+level, c = tint(clay,.95+rand()*.1);
      const openings = [];
      if (entrance !== null && storey===0) openings.push([entrance-.56,.03,1.12,1.99,true]);
      if (face !== 2 || storey > 0) {
        for (const side of [-1,1]) {
          if (rand() < (face === 0 ? .14 : .42)) continue;
          const h = .37 + rand()*.22, w = .51 + rand()*.37;
          openings.push([side*(2.4+rand()*.65)-w/2,Y-.34-h-rand()*.18,w,h,false]);
        }
      }
      let left = -half;
      for (const [x,v,w,h,door] of openings.sort((a,b)=>a[0]-b[0])) {
        sheet(left,y,x,Y,0,c,earth);
        sheet(x,y,x+w,v,0,c,earth);
        sheet(x,v+h,x+w,Y,0,c,earth);
        hole(x,v,w,h,door);
        left = x+w;
      }
      sheet(left,y,half,Y,0,c,earth);
    }
    // Branch ends visible only where the mud covering is worn away.
    if (face % 2 === seed % 2) {
      const start = -3.9 + rand()*4.4;
      for (let j = 0; j < 8; j++) {
        const w = .105 + .063*rand();
        box(start+j*.275,H-.24+rand()*.048,.018,w,w,.07+.14*rand(),tint(brown,.72+.4*rand()));
      }
    }
    box(0,H,-.16,face%2 ? 8.36 : 9,.23+rand()*.13,.32,tint(clay,1.06),earth);
  }
  mesh.quad([cx-l(half),top,cz-l(half)], [cx+l(half),top,cz-l(half)], [cx+l(half),top,cz+l(half)], [cx-l(half),top,cz+l(half)], tint(clay,1.12),center,U.rubble);
  if (seed % 4 === 0) {
    const x = cx + l(2), z = cz - l(2.3);
    mesh.box(x,top,z,l(2.5),l(2.8),l(2.14),tint(clay,.94),earth,clay);
    Fh(mesh,x,top,z+l(1.415),l(.81),l(1.79),deep);
  }
  // A small upper-level dovecote near the granary. Pots belong on the inner walls.
  if (column === 0 && row === 1) {
    const x = cx+l(1.75), z = cz-l(1.9);
    for (const side of [-1,1]) {
      mesh.box(x+side*l(1.3),top,z,l(.38),l(2.98),l(2.06),clay,earth);
      mesh.box(x,top,z+side*l(1.3),l(2.22),l(.38),l(2.06),clay,earth);
    }
    for (let j=0;j<4;j++) for (let k=0;k<5;k++) {
      const y=top+l(.28+j*.43), a=x+l((k-2)*.41);
      const rim=(r,d)=>Nh(l(r),9).map(([u,v])=>[a+u,y+v,z-l(d)]);
      const ref=[a,y,z-l(1.23)], mouth=rim(.113,1.033);
      mesh.stitch(rim(.162,1.12),rim(.15,1.03),Ee('#a46846'),ref,U.rubble);
      mesh.stitch(rim(.15,1.03),mouth,Ee('#c88659'),ref,U.rubble);
      for(let b=1;b<8;b++) mesh.tri(mouth[0],mouth[b],mouth[b+1],deep,ref,U.dark);
    }
  }
}

// Phoenix dactylifera. Give nearby fronds separate pinnae, but use notched
// folded surfaces across the 230 m reach. Young crowns sit lower in each stand.
function mhDateStand(m, x, y, z, seed, height, close) {
  const R = mhRng(seed), trunk = Ee('#786244'), dry = Ee('#99815b');
  const H=l(height), radius=l(.16+.036*R()), angle=R()*6.28;
  const off=H*(.025+.068*R()), axis=t=>[x+Math.cos(angle)*off*t*t, y+H*t, z+Math.sin(angle)*off*t*t];
  const segments = close ? 13 : 3, sides=close?9:5;
  let last;
  for(let n=0;n<=segments;n++){
    const a=axis(n/segments), r=radius*(n===0?1.6:n===segments?1.75:n%2?1:1.11);
    const ring=Nh(r,sides).map(([u,v])=>[a[0]+u,a[1],a[2]+v]);
    if(n) m.stitch(last,ring,trunk.map(t=>t*(n%2?.9:1.1)),a,12);
    last=ring;
  }
  const [cx,cy,cz]=axis(1), count=close?26:16;
  for(let k=0;k<count;k++){
    const f=k/count, a=k*2.399963+angle+(R()-.5)*.37, u=Math.cos(a), v=Math.sin(a);
    const dead=f>.86, hue=dead?dry:Ee(['#697c49','#587144','#859359','#4f6742'][k%4]);
    const length=l(3.35+R()*1.5)*(dead?.79:1), spread=.4+Math.min(.6,1.5*f);
    const at=(s,b=0,d=0)=>{
      const h=length*((1.1-1.46*f)*s-(.34+.4*f)*s*s);
      return [cx+length*u*spread*s-v*b,cy+h+d,cz+length*v*spread*s+u*b];
    };
    const N=close?9:4, ref=[cx,cy-length*2,cz];
    const leaves=mhRng(seed*41+k*17);
    for(let j=0;j<N;j++){
      const s=j/N, t=(j+1)/N;
      if(!close) {
        // A single curved strip per distant frond instead of a doubled ridge.
        const w=q=>l(.44)*(.08+Math.sin(q*Math.PI)*.92);
        m.quad(at(s,-w(s)),at(t,-w(t)),at(t,w(t)),at(s,w(s)),hue,ref,U.dark);
        continue;
      }
      const width=q=>l(.066-.055*q);
      for(const side of [-1,1]){
        const c=hue.map(a=>a*(side>0?1.06:.79));
        m.quad(at(s),at(t),at(t,side*width(t),-width(t)*.36),at(s,side*width(s),-width(s)*.36),c,ref,U.dark);
      }
    }
    if(!close) continue;
    // Basal petiole, narrow obliquely attached pinnae, then a terminal V.
    // Keep 120 pinnae on each nearby green frond. Group blades further inland.
    const countPerSide = dead ? 20 : (z>-10 && z<16 ? 60 : 36);
    for(const side of [-1,1]) for(let j=0;j<countPerSide;j++){
      const q=(j+.18+leaves()*.56)/countPerSide;
      const s=.294+q*.66, phase=Math.sin(Math.PI*q);
      const reach=l((.18+.485*phase)*(.81+.28*leaves()))*(dead?.72:1);
      const halfStep=.5*(.82+leaves()*.36)*.66/countPerSide;
      const gap=side*(.76-.43*q*q)*reach;
      const rise=reach*(.4-.54*f-.12*q+.33*(leaves()-.5));
      const tip=at(s+reach*(.48+.24*q)/length,gap,rise);
      const col=hue.map(ch=>ch*(.74+.4*leaves()+(side===1?.09:0)));
      m.tri(at(s-halfStep),at(s+halfStep),tip,col,ref,U.dark);
    }
    for(const side of [-1,1])
      m.tri(at(.954),at(1),at(1.046,side*l(.07),l(.035)),hue,ref,U.dark);
  }
}

function mhTigrisShore(m,t,x0,W) {
  const R=mhRng(245), wet=Ee('#78634c'), clay=Ee('#af9470'), top=Ee('#b79d77');
  const river=t-l(1.2), x1=x0+W, below=[x0,t-8,5];
  // Keep a single water surface and the old boat datum. Suspended silt changes
  // the water colour gradually as the banks get shallower.
  const bands=[0,1.3,3.8,9,W-10,W-3,W];
  const colors=['#837c5f','#71775b','#576e60','#456964','#496b66','#686f56','#837957'].map(h=>Ee(h));
  for(let j=1;j<bands.length;j++){
    const a=x0+bands[j-1], b=x0+bands[j], pos=m.c.length;
    m.quad([a,river,-120],[b,river,-120],[b,river,130],[a,river,130],colors[j],below,U.sea);
    for(let k=pos;k<m.c.length;k+=3) if(m.p[k]===a) for(let ch=0;ch<3;ch++) m.c[k+ch]=colors[j-1][ch];
  }
  // Low irregular silt banks. Slopes extend below water so shoreline edges
  // never float. The dry lip stays at the level of the existing shore.
  for(const side of [1,-1]){
    let prev;
    for(let j=0;j<=125;j++){
      const z=-120+2*j, bank=side===1?x0:x1, edge=side===1&&z>=-4&&z<=12;
      const w=edge?.38+.08*R():.55+1.1*R()+.34*Math.sin(.37*z);
      const pt=(a,h)=>[bank+a*side,t+l(h),z];
      const row=[pt(side===1?-1.5:-2,0),pt(.10,0),pt(w*.75,-.76),pt(w,-1.11),pt(w+.38,-1.56)];
      if(prev) for(let k=0;k<4;k++) m.quad(prev[k],row[k],row[k+1],prev[k+1],(k<2?clay:wet).map(q=>q*(.95+.1*R())),below,U.rubble);
      prev=row;
    }
  }
  // The jetty retains its old extents. Stringers, cross planks, piles and rope
  // collars are a plausible reconstruction, not a claim for an excavated pier.
  for(const z of [4,6]){
    m.box(x0+2.4,t-l(.25),z,5.2,l(.28),l(.44),Ee('#543d2a'),12);
    for(const x of [x0+.6,x0+2.4,x0+4.4]){
      m.cylinder(x,t-l(1.96),z,l(.185),l(.161),l(2.74),9,Ee('#694b33'),0,12,Ee('#987959'));
      for(let j=0;j<3;j++) m.cylinder(x,t+l(.43+.058*j),z,l(.181),l(.18),l(.048),9,Ee('#b1996e'),0,U.rubble);
    }
  }
  for(let j=0;j<37;j++) {
    const x=x0-.2+(j+.5)*5.2/37;
    m.box(x,t+l(.165),5+(R()-.5)*.044,5.2/37-.006,2.37+R()*.05,l(.167+.013*R()),Ee('#927052',.75+.42*R()),12);
  }
  // Reed clumps with tapered leaves and loose panicles. Keep the boat approach
  // clear and vary the edge, including alternating pockets of open water.
  for(const [z0,width] of [[-17,4],[-9,3],[-4,1.8],[-.45,1.4],[10.9,1.9],[15.8,4.5],[23,3.4]]) {
    for(let n=0;n<width*13;n++){
      const z=z0+(R()-.5)*width, x=x0+.36+R()*.67, a=R()*6.28;
      const dir=Math.cos(a), side=Math.sin(a), lean=.09+R()*.25, h=l(1.35+R()*1.95);
      const stalk=Ee(['#7b8243','#899050','#566d40','#b09a62'][n%4],.76+.4*R());
      const p=(q,d=0,b=0)=>[x+dir*(lean*q*q+d)-side*b,river-.19+h*q,z+side*(lean*q*q+d)+dir*b];
      const ref=[x,river-4,z];
      m.quad(p(0,0,-.015),p(0,0,.015),p(1,0,.006),p(1,0,-.006),stalk,ref,U.dark);
      for(let j=0;j<5;j++){
        const s=.29+.123*j, d=(j%2?1:-1)*(.14+R()*.23), b=.027+R()*.02;
        const A=p(s), B=p(s+.13,d*.51,b), C=p(s+.13,d*.51,-b), D=p(s+.08+R()*.13,d);
        m.tri(A,B,C,stalk,ref,U.dark); m.tri(B,C,D,stalk.map(k=>k*1.15),ref,U.dark);
      }
      if(n%4===0) m.tri(p(.91,0,-.04),p(.95,0,.044),p(1.14,.045),Ee('#b69c6e'),ref,U.dark);
    }
  }
  // Complete the far bank and the near margin beyond the playable board.
  m.box(x1+22,t-.12,5,40,250,l(1.55),top,U.rubble);
  for(const [z0,z1] of [[-120,-1.4],[11.5,130]]) m.box(x0-7,t-.46,(z0+z1)*.5,11,z1-z0,.46,top,U.rubble);
  for(const z of [-104,-83,-42,-28,-16,-6,4,24,47,60,91,116]){
    for(let n=0;n<3;n++) mhDateStand(m,x1+3+4*n+R()*2,t+.58,z+R()*7,Math.floor(1e4*R()),6+R()*9,false);
  }
  for(const [x,z,h] of [[10,-5.8,10],[6,-6.3,7],[8,-11,12],[9,15,9],[5,16,13],[10,19,7.5],[6,22,10]]) {
    mhDateStand(m,x,t-.03,z,Math.floor(R()*1e4),h,true);
  }
}

// C123 is a guide to the form, not a plan of every granary. The vaulted rooms
// face the central court. The vents are depicted as dark openings.
function mhGranaryRange(m, x, y, z, width, depth, side) {
  const cross = !side, span = cross ? width : depth, len = cross ? depth : width;
  const bays = Math.round(span/l(2.6)), half = span/bays/2, spring=y+l(2.01), rise=l(1.07);
  const c = Ee('#a78961'), shadow = Ee('#34281d');
  m.box(x,y,z,width,depth,spring-y,c,11);
  const p=(u,h,w)=>cross?[x+u,h,z+w]:[x-side*w,h,z+u];
  for(let k=0;k<bays;k++) {
    const a=half*(2*k+1)-span/2, tint=c.map(v=>v*(.93+.1*Jt(k,6)));
    const cap=s=>spring+rise*Math.sqrt(Math.max(0,1-s*s));
    const outside = p(a,spring-.12,0);
    for(let b=0;b<16;b++){
      const u=b/8-1, v=u+.125, L=a+half*u, R=a+half*v;
      const high=cap(u), next=cap(v);
      m.quad(p(L,high,-len/2),p(R,next,-len/2),p(R,next,len/2),p(L,high,len/2),tint,outside,11);
      for(const face of [-1,1]){
        const d=face*len/2;
        m.quad(p(L,spring,d),p(R,spring,d),p(R,next,d),p(L,high,d),tint,outside,11);
        if (b===7) {
          const w=l(.19), h=spring+l(.47), f=d+face*l(.016);
          m.quad(p(a-w,h,f),p(a+w,h,f),p(a+w,h+l(.3),f),p(a-w,h+l(.3),f),shadow,outside,U.dark);
        }
      }
    }
    const s=l(.41), d=len/2+l(.014);
    m.quad(p(a-s,y,d),p(a+s,y,d),p(a+s,y+l(1.63),d),p(a-s,y+l(1.63),d),shadow,outside,U.dark);
  }
}

// Reconstruct a low round basket hull with a dark exterior, coiled rim and
// woven cargo baskets. No crew figures are placed on these moored boats.
function mhBasketBoat(m,x,t,z,d) {
  const r=l(d)/2, y=t-l(1.2), q=Ee('#382d23'), mat=Ee('#97744e');
  const rim=(size,h)=>Nh(size*r,24).map(([u,v])=>[x+u,y+l(h),z+v]);
  const ctr=[x,y+l(.46),z];
  for(const [a,b,c,e] of [[.71,0,.94,.28],[.94,.28,1,.78],[1,.78,.96,.93]]) {
    m.stitch(rim(a,b),rim(c,e),q,ctr,U.dark);
  }
  // The inner wall and floor catch the sky.
  const floor=rim(.78,.3);
  for(let j=1;j<23;j++) m.tri(floor[0],floor[j],floor[j+1],Ee('#594129'),[x,y-1,z],U.dark);
  m.stitch(floor,rim(.91,.94),Ee('#755437'),ctr,U.dark);
  for(let j=0;j<3;j++) m.stitch(rim(.97,.8+.055*j),rim(.985,.845+.055*j),mat,ctr,12);
  m.stitch(rim(.99,.96),rim(.91,.94),mat,ctr,12);
  for(const side of [-1,1]){
    const u=x+r*side*.29, v=z+side*r*.11, bottom=y+l(.3), h=side===1?.65:.78;
    m.cylinder(u,bottom,v,l(.28),l(.36),l(h),12,Ee('#ae8351'),0,12,Ee('#62472b'));
    for(let j=0;j<4;j++){
      m.cylinder(u,bottom+l(h*(j+.74)/4),v,l(.31+j*.02),l(.31+j*.02),l(.032),12,mat,0,12);
    }
  }
}

// Query-only overlay. Leave the ordinary game loop, settings and saves alone.
function mhFieldMeter(canvas){
  if(new URLSearchParams(location.search).get('fps')!=='1')return null;
  const badge=document.createElement('div');
  badge.style.cssText='position:fixed;top:max(4px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:2147483646;padding:3px 8px;border-radius:5px;background:#13251fee;color:#ffedbf;font:12px/1.5 monospace;white-space:nowrap;pointer-events:none';
  badge.setAttribute('aria-hidden','true');
  document.body.append(badge);
  let start=0,count=0,timer;
  function reset(){
    start=count=0;badge.hidden=true;
    clearTimeout(timer);
  }
  reset();
  document.addEventListener('visibilitychange',reset);
  return {
    frame(){
      if(document.hidden)return;
      const now=performance.now();
      if(!start){start=now;return;}
      count++;
      if(now-start<1000)return;
      badge.textContent=(count*1000/(now-start)).toFixed(1)+' FPS · '+canvas.width+'×'+canvas.height;
      badge.hidden=false;
      count=0;start=now;
      clearTimeout(timer);timer=setTimeout(reset,2500);
    },
    dispose(){reset();document.removeEventListener('visibilitychange',reset);badge.remove();}
  };
}

// Only read pixels immediately after an explicit inspection draw, never in
// the timing loop. Sky is CSS and the clear colour has zero alpha.
function mhFrameVisible(gl){
  const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
  if(!w||!h||gl.isContextLost())return false;
  const line=new Uint8Array(w*4);
  let hits=0,min=765,max=0;
  for(const y of [.28,.49,.65]){
    gl.readPixels(0,Math.floor(h*y),w,1,gl.RGBA,gl.UNSIGNED_BYTE,line);
    for(let i=0;i<line.length;i+=4){
      if(line[i+3]<128)continue;
      const sum=line[i]+line[i+1]+line[i+2];
      min=Math.min(min,sum);max=Math.max(max,sum);hits++;
    }
  }
  return gl.getError()===gl.NO_ERROR && hits>Math.min(32,w/3) && max-min>12;
}

// A small read-only field viewer. No story modules, audio or save APIs.
function mhLandscapeView(canvas,software=false) {
  const cpu=software?mhSoftwareView(canvas):null;
  const r=cpu?null:new Ac({canvas,antialias:true,alpha:true}), scene=new Gn();
  const cam=new Ai(48,1,.035,430), uniforms=jp(), mat=Jp(uniforms);
  const sun=new Qr(0xffe1b5,3.55), sky=new Ya(0xe0f2ff,0xc5ac87,1.28);
  if(r){
    r.setClearColor(0,0); r.outputColorSpace=Et; r.toneMapping=Sn;
    r.shadowMap.enabled=true; r.shadowMap.type=Ks; r.shadowMap.autoUpdate=false;
  }
  scene.fog=new Nr(0xe4ddc8,22,196);
  sun.castShadow=true; sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:1,far:110});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias=-.00018; sun.shadow.normalBias=.011;
  scene.add(sun,sun.target,sky);
  let mesh, site, lastW, lastH, pedestrians;
  const target=new O();
  function draw(yaw,elevation,distance,time) {
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!mesh||!w||!h) return;
    if(w!==lastW||h!==lastH) {
      lastW=w;lastH=h;
      if(cpu){
        const scale=Math.min(1,760/w,460/h);
        canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
      }else{
        r.setPixelRatio(Math.min(1.7,window.devicePixelRatio||1));
        r.setSize(w,h,false);
      }
      cam.aspect=w/h;
      cam.fov=cam.aspect<1?66:48;cam.updateProjectionMatrix();
      if(r)r.getDrawingBufferSize(uniforms.uRes.value);
    }
    cam.position.setFromSphericalCoords(distance,Math.PI/2-elevation,yaw).add(target);
    if(pedestrians){pedestrians.update(time);if(r)r.shadowMap.needsUpdate=true;}
    cam.lookAt(target);uniforms.uTime.value=time;
    if(cpu)cpu.render(scene,cam,sun);
    else r.render(scene,cam);
    return true;
  }
  function focus(id,xyz,lowSun) {
    if(site!==id) {
      const data=new Nc();
      if(id==='karanis') mhKaranisSite(data,0);
      else if(id==='alexandria'||id==='alexwalk')mhCanopic(data);
      else if(id==='pharos'||id==='emporium'||id==='porters'||id==='pamoun')mhHarbourStudy(data,id);
      else if(id==='syene')mhSyeneView(data);
      else if(id==='zeugma')mhZeugmaView(data);
      else if(id==='edessa'){
        mhEdessaShops(data,0);
        // Only the isolated viewer needs a substitute for the game's
        // existing two river rows and the ground beyond the diorama.
        const earth=Ee('#b79f78');
        data.box(35,-.84,-93.5,280,200,.8,earth,U.rubble);
        data.box(35,-.84,108.5,280,200,.8,earth,U.rubble);
        data.quad([-105,-.06,6.5],[175,-.06,6.5],[175,-.06,8.5],[-105,-.06,8.5],
          Ee('#527975'),[35,-4,7.5],U.sea);
      } else if(id==='nisibis'){
        mhNisibisBank(data,0);
        data.box(0,-.89,0,480,440,.8,Ee('#b8a07b'),U.rubble);
      } else if(id==='hatra'){
        mhHatraIwans(data,0);
        data.box(0,-.825,0,480,440,.8,Ee('#b39f7f'),U.rubble);
      } else if(id==='veh'){
        mhVehArdashirSite(data,0);
        data.box(0,-.825,0,480,440,.8,Ee('#ac9571'),U.rubble);
      } else {
        mhTigrisLandingSite(data,0);
        // The playable ground is in another batch. Supply the missing land
        // behind the quay only for this isolated inspection view.
        data.box(-8,-.8,5,40,250,.776,Ee('#ac9776'),U.rubble);
      }
      if(mesh){scene.remove(mesh);mesh.geometry.dispose();}
      mesh=new Gt(data.geometry(),mat);
      mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
      if(pedestrians){scene.remove(pedestrians.group);pedestrians.dispose();pedestrians=null;}
      if(id==='alexwalk'||id==='porters'||id==='pamoun'){
        pedestrians=id==='pamoun'?mhPamounStudy():mhAlexStreetStudy(id==='porters');
        scene.add(pedestrians.group);
      }
      site=id;
    }
    // Keep the full arc inside the shadow map in the wide view.
    const offshore=id==='pharos'||id==='emporium';
    scene.fog.near=offshore?88:22;scene.fog.far=offshore?343:196;
    const span=id==='syene'?10:id==='pharos'?73:id==='emporium'?55:id==='alexwalk'||id==='porters'||id==='pamoun' ? 9 : id==='alexandria' ? 34 : id==='zeugma' ? (xyz[1]<.5 ? 6 : 39) : id==='edessa' && xyz[1]<.5 ? 3 : id==='hatra' ? 24 : id==='veh' && xyz[0]<-30 ? 29 : 17;
    Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,far:offshore?320:110});
    sun.shadow.camera.updateProjectionMatrix();
    target.set(...xyz);sun.target.position.copy(target);
    const dir=uniforms.uSunDir.value;
    // East-facing halls: morning sun can reach the reliefs, evening sun is behind the roof.
    if(id==='hatra')dir.set(-2.6,lowSun?2:4,lowSun?-5:6).normalize();
    else dir.set(lowSun?-4:4,lowSun?2:6,id==='emporium'?-5:5).normalize();
    sun.position.copy(target).addScaledVector(dir,offshore?148:51);
    sun.color.setHex(lowSun?0xffc387:0xffe1b5);
    sun.intensity=lowSun?3.25:3.55;sky.intensity=lowSun?.98:1.28;
    if(r)r.shadowMap.needsUpdate=true;
  }
  return {focus,draw,inspect:()=>cpu?cpu.inspect():mhFrameVisible(r.getContext())};
}

// SW quarter, Veh-Ardashir. See docs/landscape-3c.md for phasing.
// Only the assemblage is attested. Layout, profiles and colours are interpretative.
function mhVehYards(m,t) {
  const R=mhRng(26011), tau=2*Math.PI, y=t+.061;
  const tint=(c,f)=>c.map(x=>x*f);
  const ground=Ee('#b49a74'), soil=Ee('#856e51'), brick=Ee('#af7855'), dark=Ee('#281d17');
  // Low earthen apron, within the existing levelled footprint.
  m.frustum(2,t-.065,-19.6,31.4,13.6,29.4,12.4,.126,soil,U.rubble,ground,U.rubble);
  const point=(x,z,r,h,a)=>[x+l(r)*Math.cos(a),y+l(h),z+l(r)*Math.sin(a)];
  function patch(x,z,rx,rz,h,c){
    const mid=[x,y+l(h),z], ring=[];
    for(let j=0;j<17;j++){
      const a=tau*j/17, s=.84+.27*R();
      ring.push([x+l(rx*s)*Math.cos(a),mid[1],z+l(rz*s)*Math.sin(a)]);
    }
    for(let j=0;j<17;j++)m.tri(mid,ring[j],ring[(j+1)%17],c,[x,t-1,z],U.rubble);
  }
  // Revolve a profile around the vertical axis, continuing inside the lip.
  function clayBody(x,z,profile,c,n=22,scale=1){
    const radii=Array.from({length:n},()=>.98+.04*R());
    let last;
    for(const [r,h,light] of profile){
      const row=radii.map((w,k)=>point(x,z,scale*r*w,h*scale,tau*k/n));
      if(last)for(let k=0;k<n;k++){
        const j=(k+1)%n;
        m.quad(last[k],row[k],row[j],last[j],tint(c,light*(.94+.12*R())),null,U.rubble);
      }
      last=row;
    }
  }
  function well(x,z){
    patch(x,z,1.73,1.56,.009,Ee('#9d835f'));
    patch(x,z,1.3,1.14,.017,Ee('#76644d'));
    const count=16, h=.16;
    for(let course=0;course<4;course++)for(let j=0;j<count;j++){
      const a=tau*(j+.5*(course%2))/count, b=a+tau/count-.009;
      const lo=h*course,hi=lo+h-(course===3?.035*R():.004);
      const w=.94+.037*R(), inner=.62+.019*R();
      const shade=Ee(['#ab825b','#a47951','#bc9366','#ad8764'][Math.floor(4*R())],.8+.08*course);
      const quadAt=height=>[point(x,z,w,height,a),point(x,z,w,height,b),point(x,z,inner,height,b),point(x,z,inner,height,a)];
      const low=quadAt(lo), high=quadAt(hi),ref=point(x,z,.79,(hi+lo)/2,(a+b)/2);
      for(let k=0;k<4;k++){
        const next=(k+1)%4;
        m.quad(low[k],low[next],high[next],high[k],tint(shade,k===2?.38:k?.78:1),ref,U.rubble);
      }
      m.quad(...high,tint(shade,1.15),ref,U.rubble);
    }
    m.cylinder(x,y+l(.018),z,l(.67),l(.67),l(.01),32,dark,0,U.dark,dark);
    clayBody(x,z,[[.65,.59,1],[.65,.46,.35],[.65,.03,.12],[0,.03,.07]],soil,32);
  }
  function oven(x,z,s){
    patch(x,z,1.24*s,1.02*s,.01,Ee('#917455'));
    patch(x+l(.66*s),z-l(.23*s),.87*s,.5*s,.025,Ee('#746758'));
    clayBody(x,z,[[.76,0,1],[.73,.16,.71],[.65,.64,.95],[.49,1.02,1],[.418,1.09,.84],
      [.423,1.13,.64],[.325,1.13,.46],[.316,1.05,.28],[.42,.83,.14],[.51,.2,.055],[0,.2,.09]],Ee('#af6944'),24,s);
    for(let j=0;j<15;j++){
      const [u,v,w]=point(x,z,(.75+.45*R())*s,.025,5.7+R());
      m.cylinder(u,v,w,l(.018+R()*.052),l(.013),l(.018+.05*R()),5,j%3?dark:Ee('#b2a08b'),j,U.rubble);
    }
  }
  function vessel(x,z,s,red){
    clayBody(x,z,[[.127,0,1],[.126,.06,.74],[.24,.24,.9],[.267,.4,1],[.226,.53,1.08],
      [.109,.635,1],[.095,.716,.88],[.121,.726,.87],[.121,.754,1],[.079,.756,1.2],
      [.077,.71,.35],[.081,.60,.11],[0,.60,.07]],red?brick:Ee('#cd9b68'),18,s);
  }
  function drain(x,z,dir){
    let last;
    for(let j=0;j<=21;j++){
      const mid=x+dir*l(.19*Math.sin(j*.31)+j*.053),v=z-l(.76+j*.38);
      const u=.143+.043*R(), h=.154-.003*j+.034*R();
      const row=[[-.62,0],[-.34,h],[-u,h*.91],[-u*.83,.026],[u*.83,.026],[u,h*.92],[.32,h],[.6,0]]
        .map(([a,b])=>[mid+l(a),y+l(b),v]);
      if(last)for(let k=0;k<7;k++){
        const c=k===3?Ee('#574a3a'):(k===2||k===4)?soil:(k===1||k===5)?brick:ground;
        m.quad(last[k],row[k],row[k+1],last[k+1],tint(c,.85+.19*R()),[mid,y-2,v],U.rubble);
      }
      last=row;
    }
    patch(last[3][0],last[3][2],.57,.56,.008,soil);
  }
  for(const [x,z,d] of [[-5.2,-17.6,-1],[4.35,-15.85,1],[12.4,-19.1,1]]){
    well(x,z);drain(x,z,d);
    vessel(x+.65,z-.32,1.23,false);vessel(x+.84,z-.11,.91,true);
    oven(x-1.87,z+.63,.95+R()*.13);
    if(d<0)oven(x-2.89,z+.86,.77);
    for(let j=0;j<38;j++){
      const a=tau*R(),[u,v,w]=point(x,z,1.26+R()*2.63,.01,a);
      const size=l(.028+.077*R());
      m.cylinder(u,v,w,size,size*.62,size*.36,5,j%4?soil:brick,a,U.rubble);
    }
  }
}

// Seleucia, northern agora. Local metres east and south from the open
// orchestra. The separate, late Sasanian tower is deliberately absent.
function mhSeleuciaRuins(m,t,earth){
  const R=mhRng(27019), tint=(c,f)=>c.map(v=>v*f);
  const X=x=>-44+l(x), Z=z=>22+l(z), Y=h=>t+l(h);
  const clay=Ee('#986d4c'), silt=Ee('#c3a67c'), soil=Ee('#8d6f51');
  const P=(x,h,z)=>[X(x),Y(h),Z(z)];
  // Wind-softened drifts and small fans of fallen brick. Vary the heights
  // around the shoulder, keeping the feet buried in the common ground.
  function drift(x,z,w,d,h,c,n=9){
    const foot=[], rim=[], below=P(x,-1,z), peak=P(x-w*.09,h,z+d*.06);
    for(let k=0;k<n;k++){
      const a=k*2*Math.PI/n, r=.8+.31*R(), u=w*r*Math.cos(a), v=d*r*Math.sin(a);
      foot.push(P(x+u,-.09,z+v));
      rim.push(P(x+u*.54,h*(.46+.43*R()),z+v*.52));
    }
    for(let k=0;k<n;k++){
      const j=(k+1)%n;
      m.quad(foot[k],foot[j],rim[j],rim[k],c,below,U.rubble);
      m.tri(rim[k],rim[j],peak,tint(c,.97+.06*R()),below,U.rubble);
    }
  }
  // Distinct lower, middle and upper breaks in one continuous earthen
  // section. A few sheer cuts reveal the core beneath slumped deposits.
  const section=[[6,-.12],[12,.52],[15,.92],[15.55,2.2],[19,2.55],
    [21,3.04],[21.35,4.74],[25,5.2],[27,5.66],[27.6,8.9],
    [31,9.2],[33,8.32],[34,4.53],[37,2.06],[40,-.15]];
  const N=96, rows=[];
  for(let j=0;j<=N;j++){
    const a=(j/N-.5)*3.52, edge=Math.min(1,j/10,(N-j)/12);
    const notch=(k,w)=>Math.max(0,1-Math.abs(j*64/N-k)/w);
    const remain=edge*(.94-.45*notch(17,5)-.66*notch(43,6)-.34*notch(29,3)+.06*Math.sin(j*.47));
    const shift=1.16*Math.sin(j*.53)+R()*.85;
    rows.push(section.map(([r,h],k)=>{
      // The inner two scarps are often almost buried; gullies do
      // not run concentrically with the surviving outer crest.
      const buried=k<4?notch(10,7)+notch(33,12)+notch(55,9):
        k<7?notch(17,9)+notch(39,7)+notch(58,6):notch(27,6)+notch(48,6);
      const radius=r+shift+R()*.26+((k===2||k===5||k===8)?-1.55*buried:0);
      const height=j===0||j===N ? -.13 : h<0 ? h : h*remain*(.86+.25*R())*(1-.49*buried)+.05;
      return P(Math.sin(a)*radius,height,-Math.cos(a)*radius);
    }));
  }
  for(let j=0;j<N;j++){
    const f=rows[j],g=rows[j+1];
    for(let k=0;k<section.length-1;k++){
      const cut=k===2||k===5||k===8||k===11;
      const exposed=cut && (f[k+1][1]-f[k][1])>l(.8);
      const c=exposed?clay:k===0||k>11?silt:earth;
      // Increasing angle followed by increasing radius faces upwards.
      m.quad(f[k],g[k],g[k+1],f[k+1],tint(c,.88+.16*R()),null,exposed?U.brick:U.rubble);
    }
  }
  // Loose clods on the crest and discontinuous rectangular stubs,
  // rooted below the surface so they cannot hang free of the slope.
  for(let j=6;j<N-6;j++){
    if(j%14>8 || R()<.27)continue;
    const [x,h,z]=rows[j][9];
    const a=(j/N-.5)*3.52, c=Math.cos(a),s=Math.sin(a);
    const face=(w,d)=>qi(l(w),l(d)).map(([u,v])=>[u*c-v*s,u*s+v*c]);
    m.ring(x,Y(-.1),z,face(1.75,2),face(1.26,1.54),h-t+l(.35+1.45*R()),
      tint(clay,.92+R()*.21),{mat:U.brick,capCol:earth,capMat:U.rubble});
  }
  for(let j=0;j<62;j++){
    const a=R()*3.32-1.66,r=17+R()*10;
    drift(Math.sin(a)*r,-Math.cos(a)*r,2+R()*4,2+R()*4,1.38+R()*3.74,
      tint(earth,.77+.35*R()),7);
  }
  // A broken stair against the SW return, not a complete seating rake.
  drift(-24,6,9,6,1.64,earth);
  for(let k=0;k<9;k++){
    const w=2.65-R()*.5;
    m.box(X(-23.5+R()*.22),Y(-.08),Z(10.7-k*.46),l(w),l(.48),l(.3+k*.21),clay,U.brick,earth);
  }
  // The plaza remains open. No continuous paved floor or standing stoa.
  for(let k=0;k<35;k++){
    const x=R()*74-37,z=R()*41+3;
    drift(x,z,2+R()*9,1+R()*3,.06+R()*.18,tint(earth,.8+.35*R()));
  }
  for(let k=0;k<38;k++){
    const a=R()*3.55-1.775, r=9+R()*8;
    const x=Math.sin(a)*r,z=-Math.cos(a)*r;
    drift(x,z,2+R()*4,2+R()*3,.45+R()*1.64,tint(earth,.78+.33*R()));
  }
  // Broken room walls with a battered foot and irregular courses. Keep
  // the former square clear between the side ranges; reduce distant detail.
  function wall(x,z,dx,dz,h,near){
    const n=near?8:4, w=.82+.53*R();
    for(let k=0;k<n;k++){
      if(R()<.16)continue;
      const p=(k+.5)/n,u=x+p*dx,v=z+p*dz;
      const a=dx?Math.abs(dx)/n+.08:w, b=dz?Math.abs(dz)/n+.08:w;
      const rise=h*(.2+.57*R()+.23*Math.cos(p*4));
      m.frustum(X(u),Y(-.14),Z(v),l(a+.35),l(b+.35),l(a),l(b),
        l(Math.max(.22,rise+.14)),tint(clay,.9+.22*R()),U.brick,earth,U.rubble);
      if(near && k%3===0)drift(u,v,2.3,2.4,.25+.6*R(),soil);
    }
  }
  for(let col=0;col<6;col++)for(let row=0;row<4;row++){
    const x=36-62*col, z=15+row*35, near=col<2 && row<2;
    if(col===0 && row<2){
      // Low returns along the two sides of the former agora.
      for(const side of [-1,1]){
        wall(side*34,z,0,27,2.6,near);
        for(const off of [0,8,23])wall(side*34,z+off,side*13,0,1.8,near);
      }
      continue;
    }
    for(const side of [0,1]){
      wall(x-54,z+side*27,54,0,.9+R()*1.8,near);
      wall(x-side*54,z,0,27,.7+R()*2,near);
    }
    wall(x-19,z,0,13,1.8,near);
    wall(x-19,z+13,19,0,1.3,near);
  }
  // Fallen fragments concentrate along the foot of the scarps and wings.
  for(let k=0;k<210;k++){
    const a=R()*3.9-1.95,r=6+R()*8,w=.14+R()*.58;
    const x=k<130?Math.sin(a)*r:(k%2?1:-1)*(20+R()*14);
    const z=k<130?-Math.cos(a)*r:6+R()*12;
    drift(x,z,w,.68*w,w*(.43+.53*R()),tint(clay,.74+.65*R()),5);
  }
}

// Hatra. The same local +z facade is rotated east by the game. Dimensions
// inherit the site plan. Counts of stones and carved details are interpretive.
function mhHatraVaults(m,cx,y,width,height,depth,openings,stone,ochre,pale,shade,dark){
  const rand=mhRng(241+depth), tint=(c,k)=>c.map(v=>v*k);
  const P=(x,h,z)=>[cx+l(x),y+l(h),l(z)];
  function box(x,h,z,w,b,d,c,top=c){
    m.box(...P(x,h,z),l(w),l(d),l(b),c,U.ashlar,top);
  }
  function pier(lo,hi){
    box((lo+hi)/2,0,-depth/2,hi-lo,height,depth,stone,ochre);
  }
  function voussoir(A,r,a,b,rim,key){
    // Separate tapered voussoirs: recessed joints and a bevel catching light.
    const out=.22+rand()*.045;
    const ring=(inset,z)=>{
      const gap=(.011+inset)/r;
      const inner=r+inset, outer=r+rim-inset+(key ? .12 : 0);
      return [A(a+gap,inner,z),A(b-gap,inner,z),A(b-gap,outer,z),A(a+gap,outer,z)];
    };
    const core=A((a+b)/2,r+rim*.5,.07), col=tint(pale,.81+.19*rand());
    const base=ring(0,-.012),lip=ring(0,out),face=ring(.045,out+.054);
    for(let f=0;f<4;f++){
      const n=(f+1)%4;
      m.quad(base[f],base[n],lip[n],lip[f],ochre,core,U.rubble);
      m.quad(lip[f],lip[n],face[n],face[f],col,core,U.rubble);
    }
    m.quad(...face,col,core,U.rubble);
  }
  let edge=-width/2;
  // Carry the terrace into each hall. The old rear walls and column
  // positions remain at the same depth and the walking mesh is unchanged.
  box(0,-.58,-depth/2,width,.58,depth,ochre,ochre);
  for(const [x,w,h] of openings){
    const r=w/2, great=w>10, count=great?35:w>6?23:15;
    const back=great?28.5:w>6?20:11;
    pier(edge,x-r);
    edge=x+r;
    const A=(a,rho,z)=>P(x+Math.cos(a)*rho,h+Math.sin(a)*rho,z);
    const centre=P(x,h,-depth/2);
    for(let k=0;k<count;k++){
      const a=Math.PI*k/count,b=Math.PI*(k+1)/count;
      const u=A(a,r,0),v=A(b,r,0), U0=A(a,r,-depth),V0=A(b,r,-depth);
      const top=(p,z)=>[p[0],y+l(height),l(z)];
      m.quad(u,v,top(v,0),top(u,0),stone,centre,U.ashlar);
      m.quad(U0,V0,top(V0,-depth),top(U0,-depth),stone,centre,U.ashlar);
      // Soffit normals point into the hall. The vault darkens with depth.
      let left=u,right=v;
      for(let j=1;j<=6;j++){
        const z=-depth*j/6, p=A(a,r,z),q=A(b,r,z);
        m.quad(left,right,q,p,tint(stone,.78-j*.072),A((a+b)/2,2*r,z),U.ashlar);
        left=p;right=q;
      }
      voussoir(A,r,a,b,great?1.06:.62,k===(count-1)/2);
    }
    box(x,0,-back,w, h+r,1.5,shade);
    if(w<6){
      mhArchPatch(m,cx+l(x),y,l(.03),3.4,height*.46,height*.56,dark);
      const upper=(a,rho,z)=>P(x+Math.cos(a)*rho,height*.56+Math.sin(a)*rho,z);
      for(let k=0;k<11;k++)voussoir(upper,1.7,Math.PI*k/11,Math.PI*(k+1)/11,.42,k===5);
    }
    if(!great)continue;
    Fh(m,...P(x,.01,-back+.76),l(2.6),l(5.2),dark);
    // Projecting door frame and a broken rhythm of mouldings at the spring.
    for(const s of [-1,1]){
      box(x+s*1.56,0,-back+.84,.5,5.26,.26,ochre);
      for(const [dh,b,d,c] of [[-.6,.25,.36,ochre],[-.35,.18,.52,pale],[-.17,.17,.74,stone]]){
        box(x+s*(r-d*.45),h+dh,-13.86,d,b,27.72,c);
      }
      for(const z of [-5.2,-13.6,-22]){
        box(x+s*(r-.12),0,z,.28,h-.6,1.2,stone);
        box(x+s*(r-.22),0,z,.48,.62,1.58,ochre);
        box(x+s*(r-.21),h-1.09,z,.46,.49,1.54,pale);
      }
    }
    box(x,5.23,-back+.89,3.9,.56,.38,pale);
    box(x,5.79,-back+.92,4.26,.22,.5,stone);
    if(x<0){
      // Bell GB/3/1/18/1/7: heads clustered high on a pilaster.
      const wall=x+r, z=-5.2, level=h-2.45;
      box(wall-.22,level-.74,z,.55,1.48,3.82,ochre);
      box(wall-.33,level-.93,z,.73,.19,4.03,pale);
      box(wall-.32,level+.74,z,.71,.21,4.12,pale);
      for(let j=-1;j<=1;j++)mhHatraMask(m,P(wall-.49,level,z+j*1.24),j,stone);
    }
  }
  pier(edge,width/2);
  // Shallow projecting rings tied to the existing shafts and capitals.
  if(depth===30)for(const dx of [-38.05,-28.3,-10,-1.25,2.75,11.5,29.8,38.8]){
    for(const [base,z,r] of [[1.3,.1,.72],[height*.47+.7,.05,.58]]){
      let h=base;
      for(const [a,b,rise,c] of [[1.24,1.28,.12,ochre],[1.28,1.09,.13,pale],
        [1.09,1.04,.12,ochre],[1.04,1.16,.085,stone],[1.16,1,.105,pale]]){
        m.cylinder(...P(dx,h,z),l(r*a),l(r*b),l(rise),16,c,0,U.rubble);
        h+=rise;
      }
    }
  }
}

// A low relief cut on a single slab. The grid gives continuous surfaces
// from brow to nose and lips without detached eyes or painted features.
function mhHatraMask(m,[x,y,z],style,col){
  const steps=48, fade=(a,b)=>Math.exp(-a*a-b*b);
  let last;
  for(let j=0;j<=steps;j++){
    const v=j*2/steps-1,row=[];
    for(let k=0;k<=steps;k++){
      const u=k*2/steps-1, a=Math.abs(u), cheek=a-.305;
      const r=Math.hypot(u*(1.31-.16*v+style*.045),v*1.07);
      const edge=Math.max(0,1-r*r);
      let depth=.251*edge/Math.sqrt(.055+edge);
      depth+=.052*fade(cheek/.235,(v+.135)/.21);
      depth+=.059*fade(cheek/.28,(v-.275+.38*cheek)/.067);
      depth-=.065*fade(cheek/.22,(v-.122)/.108);
      depth+=.06*fade(cheek/.155,(v-.123)/.046);
      depth+=.128*fade(u/.094,(v+.01)/.31)+.106*fade(u/.142,(v+.176)/.082);
      depth-=.03*fade((a-.104)/.04,(v+.216)/.042);
      const lip=v+.414+u*u*.44+.022*style;
      depth+=.047*fade(u/.218,lip/.099)-.054*fade(u/.215,lip/.024);
      depth+=.052*fade(u/.25,(v+.66)/.139);
      if(v>.15)depth+=.088*fade((r-.828)/.153,0)*(.72+.28*Math.cos(Math.atan2(v,u)*16));
      const border=Math.min(1,(1-Math.max(a,Math.abs(v)))*16);
      row.push([x-l((.046+depth)*border),y+l(v*.69),z+l(u*.592)]);
    }
    if(last)for(let k=0;k<steps;k++){
      m.quad(last[k],last[k+1],row[k+1],row[k],col,null,U.rubble);
    }
    last=row;
  }
}


// East bank at Syene. The gridded district has water in columns 0..2
// except at z=5. Leave the crossing, the shore walk and the exits clear.
// Heights are relative to the existing river surface, not survey altitudes.
function mhSyeneBank(m,t){
  const rand=mhRng(170348), shade=(c,f)=>c.map(n=>n*f);
  const rock=['#b17a65','#bd8872','#a37063','#8e7168','#a68679'].map(c=>Ee(c));
  const grains=['#dfad91','#623f39','#c1b4a6','#3e3636','#987069'].map(c=>Ee(c));
  const wet=Ee('#513d37'), below=[0,t-15,5];
  // The fractures cut several blocks at a common oblique angle. A darker
  // skirt follows the waterline independently of each block's height.
  function block(x,z,w,d,h,lean,detail){
    const base=mhPick(rand,rock), centre=[x,t+h*.3,z];
    const shape=[[-.98,-.4],[-.64,-.91],[.2,-1],[.9,-.67],[1,.24],[.76,.88],[-.09,1],[-.82,.68]];
    const rim=shape.map(([u,v])=>[u*(.92+.1*rand()),v*(.93+.08*rand()),rand()]);
    const tilt=.23*rand()-.075,split=rand()*.29,facet=rand()>.57;
    const levels=detail?[[-.32,.84],[.018,1],[.14,.96],[.62+split,.89],[.93,facet?.79:.61],[1,facet?.57:.27]]:[[-.65,.91],[.52,1],[1,.52]];
    let prev;
    function face(a,b,c,color){
      m.tri(a,b,c,color,centre,U.granite);
      if(!detail||a[1]<t+.06)return;
      // Flecks lie on the sloping face, lifted just clear of its plane.
      const n=m.n.slice(-3);
      for(let k=0;k<6;k++){
        const u=.12+rand()*.6,v=.06+rand()*(.79-u),r=.018+rand()*.043;
        const at=(p,q)=>a.map((y,j)=>y+p*(b[j]-y)+q*(c[j]-y)+.0015*n[j]);
        m.tri(at(u-r,v),at(u+r,v-.013),at(u,v+r),mhPick(rand,grains),centre,U.granite);
      }
    }
    for(let k=0;k<levels.length;k++){
      const [rise,scale]=levels[k];
      const ring=rim.map(([u,v,j])=>{
        const y=detail&&k<3 ? rise*(k===2?.76+j*.38:1) : h*rise*(.96+.09*j+tilt*u+(split-.15)*v);
        return [x+w*(scale*(u+v*.14)+lean*rise-.08*v*v),t+y,z+d*v*scale];
      });
      if(prev)for(let a=0;a<8;a++){
        const b=(a+1)%8,c=shade(detail&&k<=2?wet:base,.82+rand()*.21+k*.024);
        face(prev[a],prev[b],ring[b],c);face(prev[a],ring[b],ring[a],c);
      }
      prev=ring;
    }
    for(let i=1;i<7;i++)face(prev[0],prev[i],prev[i+1],shade(base,1.12));
  }
  for(const [x,z,w,d,h,s] of [
    [1.69,1.36,.54,.76,1.04,.18],[.72,1.24,.53,.56,.59,-.12],
    [1.82,2.62,.48,.74,.78,.12],[.79,2.21,.51,.58,.39,.06],
    [1.52,3.39,.69,.42,.37,-.05],[.13,2.47,.26,.34,.22,.02],
    [1.59,6.83,.68,.58,.51,.09],[.74,7.56,.65,.75,.76,.08],
    [1.83,7.84,.44,.62,1.11,.11],[1.48,8.99,.7,.49,.87,.04],
    [.55,8.94,.4,.51,.46,-.06]
  ])block(x,z,w,d,h,s,true);
  for(const side of [-1,1]){
    // Shallow lenses of alluvium between projections of the bedrock.
    const silt=Ee('#9a7355');
    let last;
    for(let j=0;j<=31;j++){
      const z=5+side*(1.12+j*.108),edge=1.43+.48*Math.cos(j*.34)+.14*rand();
      const row=[[edge,t-.04,z],[edge+.28,t+.051*rand(),z],[2.42,t+.078,z]];
      if(last)for(let i=0;i<2;i++)m.quad(last[i],row[i],row[i+1],last[i+1],
        shade(silt,.82+rand()*.19),below,U.rubble);
      last=row;
    }
    for(let i=0;i<58;i++){
      const r=.027+rand()**3*.085;
      block(.13+rand()*2.09,5+side*(1.28+3.16*rand()),r,r*.82,r*.86,0,false);
    }
    for(let j=0;j<58;j++){
      const x=-.36+rand()*.79,z=5+side*(1.45+rand()*2.76);
      m.tri([x,t+.007,z],[x+.05,t+.007,z+.003],[x+.08,t+.007,z+.035+rand()*.16],
        shade(Ee('#98bab1'),.62+rand()*.37),below,U.sea);
    }
  }
}

// The playable district supplies its own ground, water, paths and houses.
// Only the inspection cutaway needs a continuation of the eastern shore.
function mhSyeneView(m){
  mhSyeneBank(m,0);
  const rand=mhRng(525),sand=Ee('#cda471'),mud=Ee('#997052'),base=[3,-4,0];
  const wash=['#366565','#427574','#568784','#77a297','#878462'].map(c=>Ee(c));
  const lanes=[-58,-9,...Array.from({length:32},(_,k)=>-6+k*.3)];
  let prev,bank;
  for(let j=0;j<=180;j++){
    const z=j*.42-34;
    const row=lanes.map((x,i)=>[x+(i===0?0:rand()*.16),0,z+.11*rand()]);
    if(prev)for(let a=0;a<row.length-1;a++){
      const mix=Math.min(3.99,Math.max(0,(row[a][0]+5)*.493+rand()*.125-.073));
      const n=Math.floor(mix),f=mix-n;
      const c=wash[n].map((v,i)=>(v*(1-f)+wash[n+1][i]*f)*(.971+rand()*.052));
      const offset=Math.min(1,Math.hypot(row[a][0]-.72,(z-1.98)*.64)*.76);
      m.quad(prev[a],prev[a+1],row[a+1],row[a],c.map(v=>v*(.55+.45*offset)),base,U.sea);
    }
    const edge=2.07+.24*Math.sin(z*.81)+.11*rand();
    const slope=[[edge-.46,-.025,z],[edge,.062,z],[2.52,.168,z],[3.22,.143,z]];
    if(bank)for(let k=0;k<3;k++)m.quad(bank[k],bank[k+1],slope[k+1],slope[k],
      [mud,Ee('#b58c61'),sand][k].map(x=>x*(.93+.08*rand())),base,U.rubble);
    bank=slope;
    prev=row;
    for(let k=0;k<13;k++){
      const x=2.2-9*rand();
      m.tri([x,.003,z],[x+.04,.003,z],[x+.06,.003,z+rand()*.27],
        wash[k%4].map(v=>v*1.48),base,U.sea);
    }
  }
  m.box(21,-.9,4,36.35,76,1.04,sand,U.rubble);
  for(let j=-7;j<=7;j++){
    const remote=9.5+rand()*4;
    m.box(remote,.135,5+j*4.6,4.9,4.6,2.02+rand()*3.03,Ee(j%2?'#bf9269':'#cfa47a'),U.brick);
    if(!j)continue;
    const z=5+j*4.55,x=5.7+rand()*1.6,h=1.9+rand()*1.3;
    const plaster=Ee(['#b68765','#d5ae80','#c79a72','#a87a56'][Math.abs(j)%4]);
    m.box(x,.14,z,3,4.18,h,plaster,U.brick);
    m.box(x,.14,z,3.04,4.21,.21,mud,U.rubble);
    m.box(x-1.44,h+.21,z,.14,4.19,.25,plaster,U.brick);
    for(let k=0;k<9;k++)m.box(x-1.55,h+.047,z-1.89+.47*k,.19,.094,.094,Ee('#62432b'),U.dark);
    for(let k=0;k<2;k++)m.box(x-1.56,.14,z-.84+(k?1:-1)*.359,.12,.09,1.31,mud,U.brick);
    for(let k=0;k<7;k++)m.box(x-1.556,.14,z-1.116+.092*k,.052,.087,1.235,
      Ee(k%2?'#61442f':'#70503a'),U.dark);
    for(let k=0;k<2;k++)m.box(x-1.597,.48+.65*k,z-.84,.04,.64,.068,Ee('#503926'),U.dark);
    for(let k=0;k<13;k++){
      const col=rand()<.5?'#a77d60':'#bd8960';
      m.box(x-1.517,.36+.082*Math.floor(k/5),z+.31+.205*(k%5)-.095*(Math.floor(k/5)%2),
        .039,.194,.079,Ee(col),U.brick);
    }
    m.box(x,h+.14,z,3.16,4.3,.13,sand,U.rubble);
    m.box(x-1.517,.14,z-.84,.04,.65,1.27,Ee('#49362b'),U.dark);
    m.box(x-1.556,1.41,z-.84,.12,.96,.078,Ee('#76533b'),U.dark);
    for(let k=0;k<3;k++)m.box(x-1.54,h-.26,z+.33+k*.43,.09,.22,.34,Ee('#483731'),U.rubble);
  }
}

// Nisibis, late spring. A possible reach east of the settlement, not a
// surveyed course. World tiles (1.85 m); the playable board ends at x=15.
function mhNisibisBank(m,t){
  const rand=mhRng(2440), tint=(c,v)=>c.map(a=>a*v), tau=Math.PI*2;
  const silt=Ee('#8e7559'), dry=Ee('#bca47d'), soil=Ee('#987950');
  const below=[35,t-25,0], wave=z=>35+1.62*Math.sin(z*.117)+.67*Math.sin(z*.29);
  const half=z=>3.16+.53*Math.sin(.18*z+2)+.24*Math.cos(.43*z)+.11*Math.sin(z*2.71)+.07*Math.cos(z*5.6);
  const shore=(z,s)=>wave(z)+s*half(z);
  const water=['#8d8765','#657f6c','#396c6a','#356160','#507567','#948961'].map(c=>Ee(c));
  // Each cross section shares its waterline with the two bank meshes.
  // The bar grows opposite the steeper cut, changing sides at the bends.
  let prev;
  for(let j=0;j<=320;j++){
    const z=-75+j*.5;
    if(Math.abs(z)>30 && j%4)continue;
    const mid=wave(z), w=half(z);
    const stream=[-1,-.79,-.38,.23,.76,1].map(q=>[mid+w*q,t,z]);
    const banks=[-1,1].map(s=>{
      const bar=.5-.48*s*Math.sin(z*.117), x=shore(z,s);
      const p=(d,h)=>[x+s*d,t+h,z];
      return [p(0,0),p(.18+bar*.42+.13*Math.sin(z*3),.08),p(.37+bar*1.22+.11*Math.sin(z*2),.12+.092*rand()),
        p(.65+bar*1.6+.16*Math.sin(z*2),.48-.25*bar+.09*rand()),p(1.4+bar*1.4+.19*Math.sin(z*2.3),.53+.105*rand()),
        [s<0?25:45,t+.49,z],[s<0?23:47,t-.17,z]];
    });
    if(prev){
      for(let k=0;k<5;k++){
        const start=m.c.length;
        m.quad(prev.stream[k],prev.stream[k+1],stream[k+1],stream[k],water[k],below,U.sea);
        for(let n=start;n<m.c.length;n+=3){
          if(m.p[n]===prev.stream[k+1][0]||m.p[n]===stream[k+1][0])
            for(let c=0;c<3;c++)m.c[n+c]=water[k+1][c];
        }
      }
      banks.forEach((b,i)=>{
        const a=prev.banks[i];
        for(let k=0;k<b.length-1;k++){
          const base=k===0?silt:k===2?soil:k===4?Ee('#a19a58'):dry;
          m.quad(a[k],b[k],b[k+1],a[k+1],tint(base,.95+.09*rand()),
            [a[k][0],t-6,z],U.rubble);
        }
      });
    }
    prev={stream,banks};
  }
  // Pebble lenses, broken reed clumps and long, fine glints on the current.
  for(let k=0;k<350;k++){
    const z=rand()*51-23,s=Math.sin(z*.117)>0?-1:1;
    const x=shore(z,s)+s*(.12+rand()*1.25),r=.028+rand()**3*.15;
    m.cylinder(x,t+.015,z,r,r*.51,.17+r*.65,5,tint(dry,.46+rand()*.64),rand()*tau,U.rubble);
  }
  for(let k=0;k<74;k++){
    const s=k%2?1:-1,z=rand()*78-36, c=Ee(k%3?'#73823c':'#909345');
    for(let j=0;j<14;j++){
      const v=z+rand()-.5,x=shore(v,s)+s*(rand()*.78-.12),a=tau*rand();
      const h=.3+.75*rand(), dx=.24*Math.cos(a),dz=.24*Math.sin(a);
      const u=[x,t-.055,v],p=[x+dx*.28,t+h*.78,v+dz*.28],q=[x+dx,t+h,v+dz];
      const b=[p[0]-dz*.15,p[1],p[2]+dx*.15],col=tint(c,.68+.54*rand());
      m.tri(u,p,b,col,null,U.rubble);m.tri(b,p,u,col,null,U.rubble);
      m.tri(p,q,b,col,null,U.rubble);m.tri(b,q,p,col,null,U.rubble);
    }
  }
  for(let j=0;j<150;j++){
    const z=rand()*44-20,d=rand()*4-2,len=.1+rand()*.54;
    m.tri([wave(z)+d,t+.006,z],[wave(z)+d+.026,t+.006,z+.12],
      [wave(z+len)+d,t+.006,z+len],Ee('#8ba699'),below,U.sea);
  }
  // Rain-fed parcels with irregular earth baulks and narrow bands of grain.
  const straw=['#c4aa55','#a69f49','#ba9a4b','#999743'].map(c=>Ee(c));
  m.frustum(59,t-.18,4,38,147,32,142,.61,soil,U.rubble,soil,U.rubble);
  for(let row=0;row<10;row++)for(let col=0;col<3;col++){
    const x=44+col*10,z=-64+row*14+rand()*.69;
    const c=straw[Math.floor(rand()*4)], height=.16+.13*rand();
    m.frustum(x+4.7,t+.42,z+6.46,9.46,13.14,9.21,12.95,height,c,U.rubble,c,U.rubble);
    for(let j=0;j<23;j++){
      const u=x+.33+j*.394;
      m.quad([u,t+.42+height,z+.12],[u+.12,t+.448+height,z+.12],
        [u+.06,t+.448+height,z+12.8],[u-.12,t+.42+height,z+12.8],
        tint(c,.76+.39*rand()),below,U.rubble);
    }
    if(col===0 && Math.abs(z)<27)for(let k=0;k<510;k++){
      const u=x+.17+rand()*1.5,v=z+.24+rand()*12.46,y=t+.41+height;
      const p=[u,y,v],q=[u+.044,y,v+.047],r=[u+.05,y+.05+.17*rand(),v+.024];
      const color=tint(c,.9+.45*rand());
      m.tri(p,q,r,color,null,U.rubble);m.tri(r,q,p,color,null,U.rubble);
    }
  }
  // Reuse the regional vegetation silhouettes in one static batch.
  const trees=['poplar','oak'].map((kind,k)=>mhRegTree(kind,243+k));
  function tree(x,z,h,kind){
    const g=trees[kind],p=g.attributes.position.array,c=g.attributes.color.array;
    const point=k=>[x+h*p[k],t+.4+h*p[k+1],z+h*p[k+2]];
    for(let k=0;k<p.length;k+=9){
      const a=point(k),b=point(k+3),d=point(k+6),color=[c[k],c[k+1],c[k+2]];
      m.tri(a,b,d,color,null,U.rubble);m.tri(d,b,a,color,null,U.rubble);
    }
  }
  for(const z of [-21,-19,-8,6,8,23])tree(42.6+rand(),z,3.2+rand()*1.5,0);
  for(const z of [-6,15,32])tree(27,z,3.4+rand()*1.2,0);
  for(const z of [-8,20])tree(63,z,3.1+rand(),1);
  trees.forEach(g=>g.dispose());
  // Compressed outskirts. Unnamed domestic yards, no later church or bridge.
  for(const z of [-25,-13,20]){
    const wall=Ee('#baa079'), render=Ee('#d8be94'), wood=Ee('#70523b');
    for(const [x,v,w,d,h] of [[26,z,2.8,5,2.43],[26.4,z+3.8,3.6,2.6,1.94]]){
      m.box(x,t-.16,v,w,d,.96,soil,U.ashlar);
      m.box(x,t+.8,v,w,d,h-.3,wall,11);
      m.box(x,t+.5+h,v,w+.14,d+.16,.13,render,U.rubble);
      for(let j=0;j<d-.25;j+=.47)m.box(x+w/2,t+.395+h,v-d/2+.25+j,.28,.108,.104,wood,12);
      for(const s of [-1,1])m.box(x,t+.63+h,v+s*(d/2-.06),w,.12,.24,wall,11);
      const front=x+w/2;
      m.box(front,t+.5,v,.042,.7,1.2,Ee('#49392b'),U.dark);
      m.box(front,t+1.7,v,.14,.94,.13,wood,12);
      for(const s of [-1,1])m.box(front,t+1.81,v+s*d*.34,.05,.36,.33,Ee('#584636'),U.dark);
    }
  }
  // Compressed northern foothills, with the valley open upstream.
  for(let layer=0;layer<3;layer++){
    let last;
    for(let j=-50;j<=50;j++){
      const x=35+j*3.4,d=Math.abs(x-35+layer*5),z=-65-layer*11;
      const h=(6+layer*3+2*Math.sin(j*.35)+rand()*1.6)*Math.min(1,d/22);
      const row=[[x,t-.35,z+8],[x,t+h*.38,z+3+rand()*2],[x,t+h,z-3],[x,t-.4,z-11]];
      if(last)for(let k=0;k<3;k++)m.quad(last[k],row[k],row[k+1],last[k+1],
        tint(Ee(['#99855e','#958a74','#918b80'][layer]),.84+.16*rand()),[x,t-30,z],U.rubble);
      last=row;
    }
  }
  // Dry tufts bunch on the high lip. Damp hollows stay greener.
  for(let j=0;j<170;j++){
    const z=rand()*32-18,s=j%3===0?1:-1;
    const x=shore(z,s)+s*(2.9+rand()*2.52),size=.08+.31*rand();
    const c=Ee(j%3?'#7c813d':'#b49f58');
    for(let k=0;k<10;k++){
      const a=rand()*tau,dx=Math.cos(a),dz=Math.sin(a),r=rand()*.24;
      const p=[x+dx*r,t+.41,z+dz*r],q=[p[0]+dz*.052,t+.51,p[2]-dx*.052];
      const tip=[p[0]+size*.62*dx,t+.6+size*rand(),p[2]+size*.62*dz];
      const leaf=tint(c,.62+.67*rand());
      m.tri(p,q,tip,leaf,null,U.rubble);m.tri(q,p,tip,leaf,null,U.rubble);
    }
  }
  // Gravel fans emerging along the waterline.
  for(let j=0;j<38;j++){
    const z=rand()*26-14,s=j%2?1:-1, x=shore(z,s)+s*(rand()*.77-.08);
    for(let k=0;k<10;k++){
      const u=x+rand()*.41-.2,v=z+rand()*1.3-.65,r=.023+rand()**2*.105;
      const cap=[u,t+.018+r*.65,v],c=tint(dry,.54+.6*rand());
      const rim=Array.from({length:5},(_,n)=>[u+1.32*r*Math.sin(n*tau/5),t-.014,v+r*Math.cos(n*tau/5)]);
      for(let n=0;n<5;n++)m.tri(rim[n],rim[(n+1)%5],cap,c,[u,t-.2,v],U.rubble);
    }
  }
  return {height:5,prim:null};
}

// Edessa after the flood of 201. No new channel or collision mesh.
// The Chronicle describes a clearance, not the plan of a workshop.
function mhEdessaShops(m,t){
  const R=mhRng(201513), tint=(c,f)=>c.map(v=>v*f);
  const dust=Ee('#bda47d'), stone=Ee('#b09a7a'), chalk=Ee('#d6c5a4');
  const wood=Ee('#765039'), beam=Ee('#593d2a'), dim=Ee('#352b26');
  const box=(x,h,z,w,b,d,c,k=11,cap=c)=>m.box(x,t+h,z,w,d,b,c,k,cap);
  // Broad beaten bank. Each course follows the previous edge down
  // to the existing north waterline (row 7 begins at z=6.5).
  m.frustum(36,t-.32,-2.25,23,13.9,22,13.5,.46,stone,U.rubble,dust,U.rubble);
  let prev;
  const rim=x=>6.48+.11*Math.sin(x*1.8)+.046*Math.sin(x*5);
  for(let j=0;j<=132;j++){
    const x=25+j/6,z=rim(x), y=t+.14;
    const row=[[x,y,4.5],[x,y-.042,5.27+.09*Math.sin(x)],
      [x,y-.064-R()*.047,z-.42-R()*.14],[x,t-.016,z-.14],[x,t-.22,z+.13]];
    if(prev)for(let k=0;k<4;k++){
      const color=[dust,Ee('#af9771'),stone,Ee('#79664f')][k];
      m.quad(prev[k],prev[k+1],row[k+1],row[k],tint(color,.96+.06*R()),null,U.rubble);
    }
    prev=row;
  }
  for(let j=0;j<270;j++){
    const x=25.25+21.5*R(),z=rim(x)-R()*.5,r=.018+.075*R()**2;
    m.cylinder(x,t-.125,z,r,r*.62,.123+r,6,tint(stone,.68+.49*R()),R(),U.rubble);
  }
  // Narrow plastered fronts, real recessed doorways and high vents.
  // Local coordinates use the existing game scale of 1.85 m per tile.
  function room(x,z,w,h,colour,open){
    const face=Ee(colour), d=3.22, front=z+.12, u=x-w/2,v=x+w/2;
    box(x,.14,z-d/2,w,.21,d+.52,stone,U.ashlar,chalk);
    box(x,.35,z-d+.1,w,h-.35,.2,face);
    for(const side of [-1,1])box(x+side*(w/2-.09),.35,z-d/2,.18,h-.35,d,face);
    const door=x-.39, left=door-.38,right=door+.38;
    for(const [a,b] of [[u,left],[right,v]]){
      box((a+b)/2,.35,z,b-a,.33,.26,stone,U.ashlar);
      box((a+b)/2,.68,z,b-a,h-.68,.24,face);
    }
    box(door,1.54,z,.76,h-1.54,.24,face);
    box(door,1.48,front,.99,.115,.18,beam,12);
    box(door,.14,front+.25,1.13,.098,.35,stone,U.ashlar,chalk);
    box(door,.234,front+.1,1,.122,.32,chalk,U.ashlar);
    for(const a of [left,right])box(a,.35,front,.067,1.15,.108,wood,12);
    box(door,.35,z-.52,.98,1.28,.06,dim,U.dark);
    for(let k=0;k<6;k++){
      const a=open?right+.11+k*.119:left+.061+k*.128;
      box(a,.36,front+(open?.092:-.16),.115,1.105,.043,tint(wood,.78+R()*.38),12);
    }
    for(const b of [.53,1.25])box(open?right+.41:door,b,front+(open?.121:-.13),.72,.061,.04,beam,12);
    for(const a of [x-.77,x+.67]){
      box(a,h-.54,front,.32,.25,.018,dim,U.dark);
      box(a,h-.575,front,.42,.042,.147,chalk,U.ashlar);
      for(const dx of [-.075,.075])box(a+dx,h-.54,front+.022,.022,.25,.022,beam,12);
    }
    box(x,h,z-d/2,w+.12,.145,d+.47,stone,11,dust);
    for(let a=u+.17;a<v-.1;a+=.36)box(a,h-.064,front+.04,.087,.082,.34,beam,12);
    box(x,h+.145,z+.095,w,.23,.16,face);
    for(const a of [u+.05,v-.05])box(a,h+.145,z-d/2,.1,.22,d,face);
    // Timber shade with alternating sun and shadow beneath a reed cover.
    if(!open)return;
    for(const a of [u+.23,v-.23]){
      box(a,.14,z+1.53,.21,.2,.21,stone,U.ashlar);
      m.cylinder(a,t+.34,z+1.53,.063,.046,1.26,9,wood,0,12);
    }
    box(x,1.59,z+1.53,w,.097,.102,wood,12);
    for(let a=u+.12;a<v;a+=.42)box(a,1.69,z+.93,.076,.07,1.67,beam,12);
    for(let j=0;j<43;j++){
      const b=z+.18+j*.037;
      if(j%16===0)continue;
      box(x,1.76,b,w-.04-R()*.13,.026,.033,tint(dust,.72+.21*R()),12);
    }
  }
  for(const args of [[27.25,.42,3.5,2.26,'#b69573',true],[31.15,.3,4.05,2.83,'#c8ae88',false],
    [35.1,.5,3.65,2.34,'#d0b899',true],[39.65,.05,3.63,2.18,'#ad8b64',false],
    [43.65,.48,4.2,2.77,'#c0a482',true]])room(...args);
  for(let j=0;j<7;j++){
    const x=26.8+2.97*j,h=2.5+R()*1.74;
    box(x,.14,-6.22,2.82,h,3.5,tint(stone,.81+R()*.39));
    box(x,h+.14,-6.22,2.94,.178,3.64,chalk);
    for(const dx of [-.61,.61])box(x+dx,h-.52,-4.46,.33,.39,.05,dim,U.dark);
  }
  // Small wares and an open mouth with dark interior, in the sheltered strip.
  function jar(x,z,s){
    const clay=tint(Ee('#ac6744'),.78+.35*R());
    const profile=[[0,.093],[.043,.109],[.22,.174],[.32,.15],[.396,.08],
      [.43,.073],[.44,.089],[.463,.089],[.463,.062],[.39,.057]];
    let last;
    for(const [h,r] of profile){
      const row=Array.from({length:18},(_,k)=>[x+s*r*Math.cos(k*Math.PI/9),t+.14+h*s,z+s*r*Math.sin(k*Math.PI/9)]);
      if(last)for(let k=0;k<18;k++){
        const n=(k+1)%18;
        m.quad(last[k],row[k],row[n],last[n],r<.065?dim:clay,null,U.rubble);
      }
      last=row;
    }
    m.cylinder(x,t+.38*s+.14,z,.058*s,.058*s,.01*s,18,dim,0,U.dark);
  }
  for(const [x,z,s] of [[33.74,1.42,1.23],[34.02,1.68,.75],[36.45,1.39,1.41],
    [43.01,1.51,.94],[29.38,1.07,1.52],[35.91,2.48,.64]])jar(x,z,s);
  // Imagined geometric work in progress. No inscription or borrowed tomb image.
  const tones=['#e3d3b2','#413732','#a45336','#be8d50'].map(c=>Ee(c));
  box(35,.14,2.73,.91,.056,.604,stone,U.rubble);
  box(35,.196,2.73,.866,.012,.561,Ee('#938574'),U.rubble);
  const unit=.015;
  for(let j=0;j<36;j++)for(let i=0;i<56;i++){
    if(i+j*.62>57+2.9*Math.sin(j*.51)+R()*1.4)continue;
    const border=Math.min(i,55-i,j,35-j);
    const ring=Math.abs((i+12)%20-9.5)+Math.abs(j-17.5);
    const k=border===1||border===4?1:border<5?0:
      ring<2?3:ring<5?2:ring<7?0:ring<8.5?1:0;
    const x=35+(i-27.5)*unit,z=2.73+(j-17.5)*unit;
    box(x+R()*.001,.207,z+R()*.001,.0135,.008+.0025*R(),.0135,tint(tones[k],.86+.24*R()),U.rubble);
  }
  for(let j=0;j<4;j++){
    const x=34.45+j*.304,z=2.25;
    box(x,.14,z,.275,.024,.191,wood,12);
    for(const s of [-1,1]){
      box(x+s*.132,.164,z,.011,.055,.19,beam,12);
      box(x,.164,z+s*.09,.26,.055,.012,wood,12);
    }
    for(let k=0;k<90;k++){
      const a=x+R()*.224-.112,b=z+R()*.143-.071;
      box(a,.164,b,.021,.017+.037*R(),.02,tint(tones[j],.8+.34*R()),U.rubble);
    }
  }
  // Shallow worn tracks taper out in the open strip. Irregular low
  // facets meet the apron instead of layering transparent decals.
  function scuff(x,z,w,d,h,c){
    const ring=Array.from({length:11},(_,j)=>{
      const a=2*Math.PI*j/11,r=.71+R()*.29;
      return [x+w*r*Math.sin(a),t+.139,z+d*r*Math.cos(a)];
    });
    for(let j=0;j<11;j++)m.tri(ring[j],ring[(j+1)%11],[x,t+.14+h,z],c,[x,t-.1,z],U.rubble);
  }
  for(const x of [26.86,30.76,34.71,39.26,43.26]){
    for(let j=0;j<24;j++){
      const z=1.1+R()*2.89;
      scuff(x+R()*.65-.32+(x===34.71?-.38*(z-1):0),z,
        .14+.28*R(),.24+.26*R(),.004+R()*.005,tint(dust,.89+.16*R()));
    }
  }
  for(let j=0;j<135;j++){
    const x=33.69+R()*2.53,z=2+R()*1.39;
    if(x>34.25 && x<35.53 && z<3.07)continue;
    const r=.004+R()**2*.012;
    scuff(x,z,r*1.4,r,r,tint(tones[j%4],.74+R()*.28));
  }
  return {height:4.6,prim:null};
}

// Zeugma. Two pontoons at board scale. The separate study view repeats
// the same hull and framing across a wider, still schematic channel.
function mhZeugmaSpan(m,t){
  mhZeugmaBoats(m,t,2,1);
  return {height:.22,prim:null};
}
function mhZeugmaBoats(m,t,count,pitch){
  const R=mhRng(5150), oak=Ee('#876044'), wet=Ee('#503a2e'), edge=Ee('#b08a5e');
  const tint=(c,f)=>c.map(v=>v*f), len=count*pitch, start=9.5-len/2;
  const plank=(x,y,z,w,d,h,col)=>m.box(x,t+y,z,w,d,h,col,12);
  for(let j=0;j<count;j++){
    const x=start+(j+.5)*pitch, col=tint(oak,.78+R()*.31);
    // Narrower upstream ends. Build inside and outside separately, plus
    // the exposed thickness of the gunwale, at each hull station.
    let prev;
    for(let k=0;k<=12;k++){
      const u=k/6-1,z=5+u*1.64, rise=Math.max(0,Math.abs(u)-.37)**2*.41;
      const w=.336*(1-.94*u**4)*(1+.13*u);
      const section=[[0,-.276],[w*.76,-.18],[w,-.067],[w,rise],
        [w*.88,rise],[w*.68,-.125],[0,-.135]];
      const row=section.map(([a,b])=>[x+a,t+b,z]);
      if(prev)for(const sign of [-1,1]){
        const side=([a,b,c])=>[x+(a-x)*sign,b,c];
        for(let i=0;i<6;i++){
          const ref=[x,t-.066,z];
          if(i>=4)ref[0]=x+sign;
          if(i===5)ref[1]=t+1;
          m.quad(side(prev[i]),side(row[i]),side(row[i+1]),side(prev[i+1]),
            [wet,wet,col,edge,oak,wet][i],ref,12);
        }
      }
      prev=row;
    }
    for(const s of [-1,1]){
      plank(x,.001,5+s*1.64,.047,.036,.176,oak);
      plank(x,-.012,5+s*.94,.574,.095,.038,col);
      // The river shader is continuous, so a floor covers it inside each hull.
      for(let n=0;n<7;n++){
        const u=(.54+n*.16)/1.64, end=u+.051;
        plank(x,-.061,5+s*u*1.64,.526*(1-.94*end**4)*(1+s*.13*u),.156,.02,tint(wet,.91+R()*.28));
      }
      for(const a of [-1,1]){
        plank(x+a*.289,-.11,5+s*.71,.042,.042,.171,wet);
        for(let r=0;r<3;r++)m.cylinder(x+a*.289,t+.007+r*.013,5+s*.71,.036,.036,.01,7,edge,0,12);
      }
    }
  }
  for(const side of [-1,1]){
    plank(9.5,-.016,5+side*.396,len+.12,.112,.037,wet);
    plank(9.5,-.025,5+side*(pitch===1?.46:.532),len+.12,.055,.047,oak);
  }
  const n=Math.round((len+.24)/.147),d=(len+.24)/n;
  for(let j=0;j<n;j++){
    const x=start-.12+(j+.5)*d;
    plank(x,.021,5,d-.004,(pitch===1?.94:1.15)+R()*.053,.022+R()*.003,tint(edge,.80+R()*.28));
    for(const s of [-1,1])m.cylinder(x,.046+t,5+s*.4,.012,.012,.003,6,wet,0,12);
  }
}

// Exposed limestone and cut benches on the western side. Keep the
// roofline fragmentary: the route is not keyed to a specific sack date.
function mhZeugmaWest(m,t){
  const R=mhRng(252253), tint=(c,f)=>c.map(v=>v*f);
  const rock=Ee('#bda782'), soil=Ee('#b49162'), lime=Ee('#dac9a6');
  const dark=Ee('#49392c'), earth=Ee('#b58d69');
  const box=(x,y,z,w,d,h,c,k=U.ashlar)=>m.box(x,t+y,z,w,d,h,c,k);
  let prev;
  for(let j=0;j<=84;j++){
    const z=j*.81-29, row=[];
    for(let i=0;i<=22;i++){
      const a=i/22, f=Math.min(1,(22-i)*.23,(42-Math.abs(j-42))*.16);
      const cut=Math.sin(z*.26+a*4)+.38*Math.sin(z*.84-a*7);
      const h=f*(Math.max(0,a-.1)*19+Math.min(1,a*2)*(cut*2+R()*.78));
      row.push([-11-i*2,t+Math.max(0,h)-.095,z]);
      if(i&&prev)m.quad(prev[i-1],prev[i],row[i],row[i-1],
        tint(cut>.41?rock:soil,.88+R()*.19),[row[i][0],t-55,z],U.bedrock);
    }
    prev=row;
  }
  for(let level=0;level<3;level++){
    const x=-14-level*5.25, y=1.06+level*3.08;
    for(let lot=0;lot<8;lot++){
      const z=-16.5+lot*6.1+level*.48, b=y+.42*R();
      // A break through the terraces leaves the approach legible.
      if(lot===3 || (level===2 && (lot===1||lot===6)))continue;
      for(let r=0;r<=level*3+1;r++){
        m.frustum(x-2.72,t+b-(r+1)*1.01,z,5.53+R()*.49,6.14,5.49+R()*.24,6.12,1.013,
          tint(rock,.79+.22*R()),U.bedrock,soil,U.rubble);
      }
      const front=x-.34-.97*R(), h=.45+R()*1.63;
      if(lot===5 && level===1)continue;
      box(front-2.08,b,z,4.26,5.34,.08,lime);
      for(const s of [-1,1]){
        box(front-2,b+.08,z+s*2.53,4.14,.22,.84,rock,U.rubble);
        box(front-2,b+.92,z+s*2.53,4.14,.22,h,earth,11);
        // Piers with small rubble infill, not continuous ashlar courses.
        for(const dz of [.63,2.42])for(let k=0;k<4;k++)
          box(front,b+.08+k*.22,z+s*dz,.34,.32,.214,tint(lime,.82+R()*.19));
        const rows=level?3:6,cols=level?3:5;
        for(let k=0;k<rows;k++)for(let r=0;r<cols;r++)
          box(front+R()*.041-.057,b+.08+k*.87/rows,z+s*(.79+1.47*(r+.5)/cols),.293,1.46/cols,.86/rows,
            tint(rock,.74+.4*R()),U.rubble);
        box(front,b+.96,z+s*1.525,.26,2.11,h,tint(earth,.94+R()*.15),11);
        if(h>1)box(front+.132,b+h+.26,z+s*1.6,.018,.34,.36,dark,U.dark);
      }
      box(front-4,b+.08,z,.21,5,.88+h,earth,11);
      if(h>1){
        box(front,b+1.24,z,.26,.96,h-.28,earth,11);
        box(front,b+1.18,z,.33,1.26,.108,dark,12);
      }
      if(h>1 && R()<.72)box(front-2,b+.96+h,z,4.71,5.42,.129,tint(soil,1.12),U.rubble);
      else for(let k=0;k<14;k++){
        const r=.07+R()*.17;
        m.cylinder(front-.8+R()*1.39,b+t+.082,z+R()*.83-.41,r,r*.71,r*.83,5,rock,R(),U.rubble);
      }
    }
  }
  // A broken apron of weathered limestone at the base of the cut.
  for(let j=0;j<130;j++){
    const z=R()*47-18,r=.038+R()**3*.29;
    if(Math.abs(z-3)<2.15)continue;
    m.cylinder(-13.97+R()**2*2.47,t-.066,z,r,r*.68,.079+r*.77,5,tint(rock,.71+R()*.43),R(),U.bedrock);
  }
  return {height:18,prim:null};
}

// Low, dry alluvium on the opposite bank. Uneven strips of stubble,
// with a clear path leading east. No mirror image of the western town.
function mhZeugmaEast(m,t){
  const R=mhRng(721), straw=Ee('#c6a25d');
  for(let i=0;i<6;i++)for(const s of [-1,1]){
    const x=33.5+i*6.8,z=5+s*17.2;
    m.frustum(x,t-.12,z,6.8,31,6.53,30.4,.18+R()*.047,Ee('#957349'),U.rubble,
      Ee(i%3===0?'#af905b':'#bea16b'),U.rubble);
    for(let j=0;j<120;j++){
      const u=x+(j%10-4.5)*.63+R()*.12,v=z+R()*29-14.5;
      for(const a of [-1,1])m.tri([u-.041,t+.054,v],[u+.041,t+.054,v+.05*a],
        [u+.092*a,t+.159+R()*.126,v+.086],straw,[u,t-.8,v],U.rubble);
    }
  }
  return {height:.3,prim:null};
}

function mhZeugmaView(m){
  mhZeugmaWest(m,0);mhZeugmaEast(m,0);
  const R=mhRng(253), sand=Ee('#b49c71'), gravel=Ee('#8e795f');
  for(const s of [-1,1]){
    m.box(9.5+s*79.9,-1,5,120,210,.966,sand,U.rubble);
    let prev;
    for(let j=0;j<=320;j++){
      const z=j*.65-99,x=9.5+s*(19+Math.min(1,Math.abs(z-5)*.16)*(.53*Math.sin(z*.82)+.32*R()));
      const row=[[9.5+s*20.3,-.026,z],[x,.012,z],[x-s*.55,-.15,z]];
      if(prev)for(let k=0;k<2;k++)m.quad(prev[k],row[k],row[k+1],prev[k+1],
        k?gravel:sand,[x,-8,z],U.rubble);
      prev=row;
    }
  }
  m.quad([-11,-.075,-99],[-11,-.075,109],[30,-.075,109],[30,-.075,-99],
    Ee('#457775'),null,U.sea);
  // Short streaks of reflected light around the bows.
  const glint=Ee('#7faaa1');
  for(let j=0;j<19;j++)for(let k=0;k<18;k++){
    const a=k%2?1:-1,x=-8.5+j*2,z=3.2+R()*1.13,u=x+a*(.14+.4*(z-3.2)+R()*.23);
    m.tri([u,-.071,z],[u+.054*a,-.071,z+.05],[u+.12*a,-.071,z+.34*R()],
      glint,[x,-1,z],U.sea);
  }
  mhZeugmaBoats(m,0,19,2);
}

// Canopic Street, around the opening position (437,402). The city renderer
// batches in 40 m units and sRGB. The inspection viewer takes metres and linear RGB.
function mhCanopicField(batch,zone){
  const m=new Nc();
  mhCanopic(m,zone);
  const kinds={2:we.rock,3:we.paving,5:we.ashlar,8:we.plaster,11:we.plaster,12:we.wood};
  for(let i=0,j=0;i<m.k.length;i++,j+=3){
    batch.a.push(87+m.p[j]/40,.013+m.p[j+1]/40,80+m.p[j+2]/40,
      m.n[j],m.n[j+1],m.n[j+2],m.c[j],m.c[j+1],m.c[j+2],kinds[m.k[i]]);
  }
}
function mhCanopic(m,zone){
  const C=zone?St:Nt, R=mhRng(25887), shade=(c,f)=>c.map(x=>x*f);
  const cream=C('#ede3cd'), sand=C('#cdbfa6'), joint=C('#92816b'), red=C('#984d38');
  const oak=C('#815136'), dark=C('#392a23'), chalk=C('#f3ecdc'), stone=C('#c9bda6');
  const box=(...a)=>m.box(...a);
  if(!zone){
    box(0,-.45,0,440,190,.45,stone,U.rubble);
    box(0,0,0,200,40,.008,joint,U.rubble);
    for(const side of [-1,1])for(const end of [-1,1]){
      box(end*175,0,side*30,70,16,12,sand,11);
      box(end*175,7.48,side*18.8,70,4,1.2,cream);
      for(let i=145;i<210;i+=10)m.cylinder(end*i,0,17.6*side,.7,.62,7.48,8,joint);
    }
  }
  // Offset courses. Break the joints and vary the tone at individual slab scale.
  // No solid curbs or replacements of the walkable surface in the collision grid.
  for(let row=-16;row<16;row++){
    const z=row*1.25, h=.033, ref=[0,-1,z];
    let a=-100,b=a;
    while(a<100){
      const edge=a+1.38+R()*1.22, end=edge>99.55?100:edge;
      const d=end===100?end:end+.24*(R()-.5);
      const buff=shade(row<-11||row>=11?sand:stone,.91+R()*.15);
      const p=[a+.021,h,z+.019], q=[end-.021,h,z+.019];
      const r=[d-.021,h,z+1.231], s=[b+.021,h,z+1.231];
      if(end-a>.38 && R()<.18){
        const cut=.07+.21*R(), u=[d-cut,h,r[2]], v=[d-.021,h,r[2]-cut];
        m.quad(p,q,v,u,buff,ref,U.rubble);m.tri(p,u,s,buff,ref,U.rubble);
      }else m.quad(p,q,r,s,buff,ref,U.rubble);
      a=end;b=d;
    }
  }
  // The isolated camera has no save state. Sample five stall positions
  // from the polis initializer. In play always consult the live grid.
  const stalls=new Set(['84,-1,1','84,1,-1','87,-1,-1','87,1,1','89,-1,-1']);
  // Preserve interruptions at cross streets. Work over the existing column
  // cores and roof, leaving distant stretches to the original city batch.
  for(let cell=84;cell<=90;cell++)for(const side of [-1,1]){
    if(zone?zone.grid[80+side]?.[cell]!=='L':cell===86)continue;
    const X=40*(cell-87), Z=side*17.6, near=Math.abs(X)<=40;
    const shaft=C((cell+side)%3===0?'#8e8d89':'#ae7162');
    const facia=(z,y,w,h,c)=>box(X,y,side*z,40,w,h,c);
    if(!zone){
      facia(18.8,7.48,4,1.2,sand);
      // Surroundings supplied by monument-sites in play.
      for(let j=-15;j<=15;j+=10){
        const x=X+j,H=10+(Math.abs(cell*3+(j+15)/10*2+side)%5)*1.48;
        const plaster=C(['#d8bc96','#d8c8b0','#e5d7b4'][(cell+j+side+18)%3]);
        box(x,0,side*30,10,16,H,plaster,11);
        box(x,H,side*30,10,16.5,.29,cream);
        box(x,0,side*21.95,10,.16,1.1,red,11);
        box(x,0,side*21.8,4,.25,3.6,dark,8);
        box(x,3.6,side*21.8,4.6,.48,.26,oak,12);
        for(const a of [-1,1]){
          box(x+a*2.04,0,side*21.68,.21,.36,3.6,sand);
          for(let k=0;k<(a===1?4:2);k++)
            box(x+a*(1.76-.46*k),0,side*21.58,.43,.16,3.55,shade(oak,.91+.04*k),12);
          for(const y of [.42,2.96])box(x+a*(a===1?1.07:1.53),y,side*21.47,a===1?1.78:.86,.1,.15,dark,12);
        }
        for(let y=5;y<H-1.5;y+=3.45)for(const u of [-3,0,3]){
          box(x+u,y,side*21.91,1.22,.22,1.53,dark,8);
          box(x+u,y-.17,side*21.8,1.51,.52,.18,cream);
          box(x+u-.31,y,side*21.74,.6,.15,1.52,oak,12);
        }
      }
    }
    facia(18.8,7.44,4.18,.25,cream);
    m.under(X,7.438,side*18.8,40,4.18,joint);
    facia(16.71,7.69,.23,.55,sand);
    facia(16.57,7.84,.07,.106,red);
    facia(16.67,8.24,.5,.15,cream);
    facia(18.64,8.63,4.96,.24,cream);
    facia(18.64,8.87,4.85,.105,C('#b67252'));
    if(near)for(let j=-19.75;j<20;j+=.5)box(X+j,8.39,side*16.55,.27,.48,.24,cream);
    for(const u of [-15,-5,5,15]){
      const x=X+u, n=near?16:10;
      const drum=(y,b,t,h,c,k=U.ashlar)=>m.cylinder(x,y,Z,b,t,h,n,c,0,k);
      box(x,.035,Z,1.96,1.96,.29,sand);
      drum(.325,.94,.86,.16,cream);
      drum(.485,.8,.74,.12,joint);
      drum(.605,.83,.71,.15,cream);
      drum(.755,.706,.608,5.44,shade(shaft,.95+R()*.09),U.granite);
      drum(6.195,.7,.73,.15,cream);
      drum(6.345,.685,1.09,.535,chalk);
      box(x,6.88,Z,1.97,1.97,.255,sand);
      box(x,7.135,Z,2.18,2.18,.305,cream);
      if(near)for(let j=0;j<12;j++){
        const a=j*Math.PI/6;
        const leaf=(r,y,t)=>[x+r*Math.cos(a+t),y,Z+r*Math.sin(a+t)];
        const o=leaf(.56,6.63,0), tip=leaf(1.135,6.88,0), root=leaf(.72,6.38,0);
        for(const sign of [-1,1])m.tri(root,leaf(1.013,6.71,sign*.2),tip,sign>0?cream:sand,o,U.ashlar);
      }
    }
    for(const u of [-1,1]){
      // L on the fine grid only. Never install a counter on a path or a doorway.
      if(zone?zone.__src?.grid?.[402+2*side]?.[5*cell+2+u]!=='L':!stalls.has([cell,side,u].join(',')))continue;
      const x=X+u*8, fabric=C(['#963f32','#386866','#a6682b'][(cell+side*2+u)%3]);
      if(!zone){
        box(x,0,16*side,6,2.8,1.08,oak,12);
        for(const a of [-3,3])for(const d of [14.2,18.6])box(x+a,0,side*d,.17,.17,d===14.2?4:4.69,oak,12);
        for(let j=-2;j<=2;j++){
          const c=j%2?red:C('#bd784a');
          m.cylinder(x+j,1.08,16*side,.19,.39,.57,10,c);
          m.cylinder(x+j,1.65,16*side,.39,.16,.21,10,c);
          m.cylinder(x+j,1.86,16*side,.14,.17,.23,10,c,0,U.ashlar,dark);
          for(const a of [-1,1]){
            box(x+j+a*.32,1.68,16*side,.061,.072,.3,c);
            box(x+j+a*.24,1.965,16*side,.211,.072,.067,c);
          }
        }
      }
      for(let j=-2.75;j<3;j+=.5)box(x+j,.06,14.56*side,.477,.13,.94,shade(oak,.8+R()*.28),12);
      box(x,1,14.51*side,6.12,.21,.09,sand);
      for(const d of [14.2,18.6]){
        const h=d===14.2?3.94:4.59;
        box(x,h,d*side,6.44,.15,.17,oak,12);
        for(const a of [-3,3])box(x+a,h+.1,d*side,.15,.15,.18,oak,12);
      }
      // Loose woven edge below the old taut canopy, striped across the warp.
      const pt=(j,d)=>[x-3.51+j*.39,4.01+.72*d+.13*(1-Math.sin(j*Math.PI/18)),side*(13.32+5.72*d)];
      for(let j=0;j<18;j++){
        const c=j%6===1||j%6===4?cream:fabric;
        const a=pt(j,0), b=pt(j+1,0);
        const hem=(p,i)=>[p[0],p[1]-.31-.04*Math.sin(i*4),p[2]+side*.04];
        m.quad(a,b,pt(j+1,1),pt(j,1),c,[x,-1,0],11);
        m.quad(a,b,hem(b,j+1),hem(a,j),c,[x,3.8,side*17],11);
      }
    }
  }
}

// Alexandria's anonymous street figures. No mutation of NPC definitions or saves.
function mhAlexPedestrian(spec,p){
  const seed=spec.seed>>>0, d=spec.dress;
  if(!d)return spec;
  const load=spec.props?.find(k=>k==='basket'||k==='jar');
  if(p.townsfolk){
    // Keep undecorated tunics too. Narrow stripes rather than assigning
    // medallions from undated/later comparanda to these passers-by.
    d.orb=null;
    if(d.clavi){
      d.clavi.w=.009+(seed%4)*.002;
      if(seed%3===0){
        spec.tunic='#e7deca';
        d.clavi.color='#aa5857';
        if(d.cuff)d.cuff=d.clavi.color;
      }
    }
  }
  const moving=p.len>0;
  // Same seven coarse cells as the Emporion crowd generator. The route
  // origin is in fine cells (5 per block), and stays fixed across turns.
  const porter=!!(p.townsfolk && spec.props?.length===1 && spec.props[0]==='sack'
    && Math.abs(p.x0-407)<37.5 && Math.abs(p.z0-287)<37.5);
  if(porter){
    spec.mantle=null;spec.sling=false;
    d.sleeve='short';d.cuff=null;d.belt=true;
    if(spec.head==='veil')spec.head='none';
  }
  spec.alexWalk={moving,load,porter,ankles:moving,phase:(seed%997)/997,
    step:(spec.len==='knee'?.334:spec.len==='mid'?.30:.255)*(.95+.012*(seed%9))*(porter?.88:load?.93:1)};
  return spec;
}
// One mesh, just like the old back bundle. The full end hangs behind the
// shoulder. Gathered folds lead forward to a tie just above the palm.
function mhShoulderSack(b,shX,seed){
  const cloth=['#b08956','#d2b686','#c2a077'][seed%3];
  const sack=En([[0,-.253],[.062,-.248],[.094,-.213],[.102,-.152],[.092,-.09],
    [.081,-.03],[.076,.023],[.069,.073],[.046,.114],[.019,.145],[.016,.159],
    [.029,.188],[.024,.19],[.009,.172],[0,.172]],16);
  const pos=sack.attributes.position;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getY(i),h=-pos.getZ(i),back=Math.max(0,-z/.253);
    const a=Math.atan2(h,x),fold=1+(.035+.12*mhStep(.07,.18,z))*Math.sin(7*a+z*9);
    pos.setXYZ(i,-shX-.038+.04*back+.028*mhStep(.05,.15,z)+x*fold,
      .361-.119*back*back-.013*mhStep(.05,.15,z)+h*fold*.89,z);
  }
  sack.computeVertexNormals();
  b.add(sack,cloth);
  for(const z of [.148,.155])b.add(ms(.018,.0034,5,12),'#764628',{p:[-shX-.01,.348,z]});
  const seam=[[-.236,.249,.084],[-.15,.32,.101],[-.03,.356,.081],[.064,.358,.072],[.131,.35,.033]];
  const pts=seam.map(([z,y,r])=>new O(-shX-.038-r+.04*Math.max(0,-z/.253)+.028*mhStep(.05,.15,z),y,z));
  b.add(new Wr(new qs(pts),12,.0028,4,false),'#917045');
  return b;
}
// Neck is fixed to the torso. Merge it to offset the cost of moving ankles.
function mhAlexDrape(parts,spec){
  // Ease below the belt only. Expanding the entire skirt opens a gap at the waist.
  if(spec.alexWalk.moving){
    const short=spec.len==='knee', skirt=parts.skirt.p;
    for(let j=0;j<skirt.length;j+=3){
      const ease=mhStep(-.03,short?-.23:-.30,skirt[j+1]);
      skirt[j+2]=skirt[j+2]*(1+ease*.34)+ease*(short?.044:.024);
    }
  }
  const a=parts.neck,b=parts.torso;
  for(let i=0;i<a.p.length;i+=3){
    b.p.push(a.p[i],a.p[i+1]+.29,a.p[i+2]-.006);
    b.n.push(a.n[i],a.n[i+1],a.n[i+2]);
    b.c.push(a.c[i],a.c[i+1],a.c[i+2]);
  }
  a.p.length=0;
}
function mhAlexLowerLeg(data,knee,mesh){
  if(!data.footStart){mesh(knee,data);return;}
  const foot={}, ankle=new ei();
  for(const k of ['p','c','n'])foot[k]=data[k].splice(data.footStart);
  for(let i=1;i<foot.p.length;i+=3)foot.p[i]+=.239;
  ankle.position.y=-.239;
  knee.add(ankle);knee.userData.ankle=ankle;
  mesh(knee,data);mesh(ankle,foot);
}
function mhAlexLoad(elbow,b,kind,add){
  const grip=new ei();
  grip.position.set(.002,-.211,.012);elbow.add(grip);elbow.userData.grip=grip;
  const curve=(pts,r,col)=>b.add(new Wr(new qs(pts.map(p=>new O(...p))),12,r,5,false),col);
  if(kind==='basket'){
    // Plaited palm leaf, open mouth, raised lip and staggered dyed strips.
    const straw='#c9a267', reed='#9c713d';
    b.add(En([[0,-.168],[.06,-.168],[.096,-.073],[.09,-.073],[.056,-.16],[0,-.16]],16),straw);
    for(const [y,r] of [[-.073,.094],[-.085,.092],[-.157,.064]])
      b.add(ms(r,.0035,4,16),reed,{p:[0,y,0],r:[Math.PI/2,0,0]});
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8;
      b.add(En([[.071,-.142],[.083,-.111],[.091,-.091]],1,a,.31),i%2?'#905234':'#67432c');
    }
    curve([[0,-.096,-.085],[0,-.024,-.058],[0,0,0],[0,-.024,.058],[0,-.096,.085]],.006,reed);
  }else{
    // A loop through the fingers, hollow neck and a defined foot ring.
    const clay='#af6040';
    b.add(En([[0,-.119],[.032,-.119],[.033,-.111],[.047,-.088],[.05,-.059],
      [.046,-.038],[.02,-.018],[.017,.007],[.022,.01],[.022,.016],[.014,.016],[.012,-.022]],14),clay,{p:[.049,0,0]});
    b.add(Ki(.013,.013,.003,10),'#47291f',{p:[.049,-.021,0]});
    curve([[.033,.005,0],[.003,.011,0],[-.004,-.012,0],[.005,-.039,0]],.006,clay);
    for(const [y,r] of [[-.108,.035],[-.043,.048],[-.036,.045]])
      b.add(ms(r,.002,4,14),'#ce8660',{p:[.049,y,0],r:[Math.PI/2,0,0]});
  }
  add(grip,b);
}
// Local units: hip to knee .241, knee to ankle .239, ankle to ground .040.
// Advance by actual distance, independent of frame rate and the legacy animK.
// During support the foot travels backward by exactly the root's displacement.
function mhAlexPose(fig,travel,time){
  const s=fig.spec,w=s.alexWalk,o=fig.rig;
  const phase=w.phase=(w.phase+travel/(2*w.step*fig.root.scale.x*s.height))%1;
  const theta=phase*Math.PI*2, beat=Math.cos(theta), transfer=Math.sin(theta);
  const sway=Math.sin(time*.84+fig.idleSeed), moving=w.moving;
  if(moving){
    o.body.position.y=.516-.028*beat*beat;
    o.body.position.x=.012*transfer;
    o.body.rotation.set(0,0,0);
    o.torso.rotation.x=s.props?.includes('sack')?.115:.042;
    o.torso.rotation.y=.086*beat;
    o.torso.rotation.z=-.024*transfer+(w.load?.025:0);
    // Bring the folds forward over the raised knee, especially on a short tunic.
    const short=s.len==='knee';
    o.skirt.rotation.x=-(short?.055:.022)+.018*transfer;
    o.skirt.rotation.y=-.065*beat;
    o.skirt.scale.set(1,1,1+.094*beat*beat);
    for(const l of o.legs){
      const u=(phase+(l.side<0?.5:0))%1, swing=Math.max(0,2*u-1);
      const lift=Math.sin(Math.PI*swing)**2;
      const z=w.step*(u<.5?.5-2*u:swing*swing*(3-2*swing)-.5);
      const h=o.body.position.y-.04-.048*lift;
      const a=.241,b=.239;
      const bend=Math.acos(yt((h*h+z*z-a*a-b*b)/(2*a*b),-1,1));
      const pitch=-Math.atan2(z,h)-Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend));
      l.hip.rotation.set(pitch,0,0);
      l.knee.rotation.x=bend;
      const ankle=l.knee.userData.ankle;
      if(ankle)ankle.rotation.x=-pitch-bend+.18*lift;
    }
    for(const a of o.arms){
      if(a.side<0 && (s.sling||mhGait(fig).load))continue;
      const wrap=a.side>0&&s.mantle;
      a.shoulder.rotation.x=beat*a.side*(wrap?.13:.32);
      a.elbow.rotation.x=wrap?-.54:-.29+.095*transfer*a.side;
    }
    o.head.rotation.y=.14*Math.sin(.81*time+fig.idleSeed)-o.torso.rotation.y*.75;
    o.head.rotation.x=.018*Math.sin(2*theta)+.024*sway;
  }else{
    o.head.rotation.x+=.045*Math.sin(time*2.24+fig.idleSeed);
    o.torso.rotation.y=.06*sway;
  }
  if(w.porter){
    const arm=o.arms[0];
    // Both joints share the torso transform with the sack, including at rest.
    arm.shoulder.rotation.set(-.74,0,-.056);
    arm.elbow.rotation.set(-2.23,0,-.003);
    o.torso.rotation.x=.174+.013*(moving?beat*beat:sway);
    o.torso.rotation.y*=.48;
    o.torso.rotation.z=-.072+(moving?-.016*transfer:.008*sway);
    o.head.rotation.z=-.105;
    o.head.rotation.x=-.09+.055*sway;
    if(moving){
      o.arms[1].shoulder.rotation.set(.23*beat,0,.17);
      o.head.rotation.y=.095+.116*sway;
    }
  }
  if(w.load){
    const arm=o.arms[1],grip=arm.elbow.userData.grip;
    if(!grip)return;
    arm.shoulder.rotation.set(moving?.08*beat:0,0,.31);
    arm.elbow.rotation.set(-.32,0,.038);
    // Cancel the whole upstream pitch/roll, keeping the handle in the hand.
    grip.quaternion.copy(o.body.quaternion).multiply(o.torso.quaternion)
      .multiply(arm.shoulder.quaternion).multiply(arm.elbow.quaternion).invert();
    grip.rotateX(moving?.055*transfer:.018*sway);
  }
}

// A small study using the same figures as the polis (metres in this viewer).
// Only the staging is special to this view. Two neighbours stop to talk.
function mhAlexStreetStudy(quay=false){
  const city={id:'alexandria_polis',parentCity:'alexandria',theme:'alexandria'};
  const cloth=new on({vertexColors:true,roughness:.9,side:oi}), group=new ei();
  const cast=(quay?[
    [4377,'m','sack',-1.1,3.8,.92,Math.PI/2],
    [4372,'m','sack',-3.35,4.88,.92,Math.PI/2],
    [5842,'f','basket',.92,2.38,-1.04,-Math.PI/2],
    [7998,'m',null,-5.64,1.97,0,1.16]
  ]:[
    [5842,'f','basket',-8.55,-10.1,1.02,1.57],
    [4464,'m','jar',-7.15,-11.4,-1.21,-1.57],
    [4081,'m',null,-11.5,-8.8,1.3,1.57],
    [7042,'m',null,-9.75,-12.3,0,1.33],
    [7278,'f','basket',-8.5,-12.1,0,-1.75]
  ]).map(([id,sex,item,x,z,v,heading])=>{
    const p={id:'c'+id,key:'pattig',name:'',townsfolk:true,len:v?14:0,look:{sex,props:item?[item]:[]}};
    if(quay){p.x0=407;p.z0=278;}
    const s=mhDressSpec(P0(p.key,p,'egypt'),city,p,false);
    mhBearingSpec(s,city,p,p.key,false);
    mhAlexPedestrian(s,p);
    const fig=new Vc(s,cloth,{x,y:.034,z,heading});
    fig.root.scale.setScalar(1.85);group.add(fig.root);
    return {fig,x,z,v,heading,phase:s.alexWalk.phase};
  });
  let last=0;
  function update(t){
    const dt=Math.max(0,Math.min(.1,t-last));last=t;
    for(const {fig,x,z,v,heading,phase} of cast){
      if(t===0){
        fig.spec.alexWalk.phase=phase;
        fig.heading=fig.targetHeading=heading;
        fig.prev.set(x,.034,z);
        fig.blend=fig.speed=0;
        fig.look.set(0,0);
      }
      const start=quay?-6.9:-15,span=quay?10.8:14;
      const u=((x-start+v*t)%(2*span)+2*span)%(2*span);
      fig.setPosition(start+Math.min(u,2*span-u),.034,z);
      fig.update(dt,t);
    }
  }
  return {group,update,dispose(){for(const {fig} of cast)fig.dispose();cloth.dispose();}};
}

// The Great Harbour. Metres, local +z south. The city grid stays intact.
function mhPortFront(batch){
  function at(build,x,z){
    const m=new Nc();
    build(m,St);
    const kinds={2:we.rock,3:we.paving,4:we.mudbrick,5:we.ashlar,7:we.rock,8:we.plaster,11:we.plaster,12:we.wood};
    for(let i=0,j=0;i<m.k.length;i++,j+=3)
      batch.a.push(x+m.p[j]/40,.013+m.p[j+1]/40,z+m.p[j+2]/40,
        m.n[j],m.n[j+1],m.n[j+2],m.c[j],m.c[j+1],m.c[j+2],kinds[m.k[i]]);
  }
  at(mhPharosExterior,78,5);
  at(mhEmporiumQuay,81,55.5);
}
function mhPharosExterior(m,C){
  const r=mhRng(132133), lime=C('#e6ddc6'), marble=C('#f7edd4'), core=C('#b6a583');
  const red=C('#9a6455'), bronze=C('#786445'), dark=C('#2c2824'), wood=C('#624335');
  const box=(...args)=>m.box(...args), shade=(c,v)=>c.map(x=>x*v);
  const drum=(y,a,b,h,n,c)=>m.cylinder(0,y,0,a,b,h,n,c,Math.PI/n);
  // Stone podium, battered faces and a deeply shadowed ashlar surround.
  box(0,0,0,42,42,1.15,core);
  box(0,1.15,0,39,39,.65,marble);
  box(0,1.8,0,33,33,1.2,core);
  const width=y=>15-.032*(y-3);
  for(let f=0;f<4;f++){
    const dx=[1,0,-1,0][f],dz=[0,1,0,-1][f];
    const pt=(u,y,d=0)=>[dx*u-dz*(width(y)+d),y,dz*u+dx*(width(y)+d)];
    const center=[0,0,0], panel=(a,b,c,d,col)=>m.quad(a,b,c,d,col,center,U.ashlar);
    for(let j=0;j<32;j++){
      const lo=3+j*1.61,hi=lo+1.61;
      let a=-1;
      while(a<.999){
        const b=Math.min(1,a+(.153+.056*r())*(a===-1&&j%2?.56:1));
        const y=lo+.019,t=hi-.019;
        panel(pt(a*width(y),y),pt(b*width(y),y),pt(b*width(t),t),pt(a*width(t),t),shade(lime,.944+r()*.066));
        a=b;
      }
      panel(pt(-width(hi),hi-.021,-.009),pt(width(hi),hi-.021,-.009),pt(width(hi),hi+.021,-.009),pt(-width(hi),hi+.021,-.009),core);
    }
    for(let j=0;j<7;j++)for(const x of [-8.6,-4.3,0,4.3,8.6]){
      if(!f&&Math.abs(x)<5&&j<3)continue;
      const y=8.1+j*6.44;
      const slab=(a,b,base,top,d,c)=>panel(pt(a,base,d),pt(b,base,d),pt(b,top,d),pt(a,top,d),c);
      slab(x-.97,x+.97,y-.28,y+2.95,.046,core);
      slab(x-.73,x+.73,y,y+2.7,.064,dark);
      slab(x-.73,x-.5,y,y+2.7,.08,shade(core,.69));
      slab(x-1.1,x+1.1,y+2.7,y+3.06,.12,marble);
      const p=pt(x,y-.26,.2);
      box(p[0],p[1],p[2],dx?2.13:.55,dx?.55:2.13,.26,marble);
    }
  }
  // A recessed wooden door between massive dressed jambs. Threshold y=11.
  box(0,10.6,15,11,3,.4,marble);
  box(0,11,14.79,7.5,.46,11.6,dark,U.dark);
  for(let i=0;i<12;i++)box((i-5.5)*.525,11,15.11,.495,.35,10.95,shade(wood,.83+r()*.22),12);
  for(const x of [-4.3,4.3])box(x,11,15.24,1.64,2.4,11.35,red,U.granite);
  for(const y of [12.2,16.1,20.4])box(0,y,15.34,6.38,.17,.28,bronze,U.bronze);
  box(0,22.35,15.24,11.4,2.44,1.65,red,U.granite);
  box(0,24,15.24,12.1,2.83,.47,marble);
  // Linked to the game's southern approach. The city footprint compresses
  // the length. The arch openings are empty all the way through the deck.
  const pitch=2.72, top=z=>11-(z-16)*10.89/(16*pitch);
  for(let j=0;j<16;j++){
    const z=16+j*pitch, next=z+pitch, h=top(next), spring=h-1.8;
    if(spring<.25){
      box(0,-.04,z+pitch/2,10.6,pitch,h+.05,core);
    }else{
      box(0,0,z+.21,10.6,.42,spring+.02,core);
    }
    const point=(x,i)=>{
      const a=Math.PI*i/10;
      return [x,Math.max(0,spring)+Math.max(0,Math.min(1.14,spring+.1))*Math.sin(a),z+1.57-1.15*Math.cos(a)];
    };
    for(const side of [-1,1]){
      const x=side*5.3, ref=[0,1,z];
      for(let k=0;k<10;k++){
        const a=point(x,k),b=point(x,k+1);
        if(spring<.25){a[1]=b[1]=h-.02;}
        m.quad(a,b,[x,top(b[2]),b[2]],[x,top(a[2]),a[2]],k%2?lime:shade(lime,.945),ref,U.ashlar);
        if(side===1&&spring>=.25)m.quad(a,point(-x,k),point(-x,k+1),b,core,[0,h,z],U.ashlar);
      }
      const base=Math.max(0,spring);
      m.quad([x,base,z],[x,base,z+.42],[x,top(z+.42),z+.42],[x,top(z),z],lime,ref,U.ashlar);
      box(side*5.06,h-.12,z+pitch/2,.48,pitch,1.22,marble);
    }
    for(let k=0;k<4;k++){
      const u=z+pitch*k/4;
      box(0,top(u)-.23,u+pitch/8,10.02,pitch/4,.27,k%2?shade(lime,.915):lime);
    }
  }
  for(const [y,w,h,c] of [[54.52,27.8,.5,core],[55.02,29,.85,lime],[55.87,30.4,.39,core],[56.26,31.4,.74,marble]]){
    box(0,y,0,w,w,h,c);m.under(0,y,0,w,w,core);
  }
  for(const s of [-1,1]){
    box(0,57,s*15,30,.6,1.05,lime);box(s*15,57,0,.6,29,1.05,lime);
  }
  // Eight faces, then a drum and an open lantern. Dimensions track the
  // playable terrace and gallery. No mirror, medieval mosque or modern beacon.
  drum(57,9.63,9.63,.94,8,marble);
  drum(57.94,8.88,8.28,25.06,8,lime);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);
    for(let j=0;j<4;j++){
      const y=60+j*5.72;
      const p=(x,t,d)=>[c*x+s*d,t,c*d-s*x],ref=[0,y,0];
      const stripe=(w,b,h,d,col)=>m.quad(p(-w,b,d),p(w,b,d),p(w,b+h,d),p(-w,b+h,d),col,ref,U.ashlar);
      const d=8.25-j*.125;
      stripe(.79,y,3.02,d,dark);stripe(1.13,y-.22,.25,d+.07,marble);
      stripe(1.04,y+3.02,.33,d+.07,core);
    }
  }
  drum(83,8.75,9.42,1.1,8,core);drum(84.1,9.54,9.54,.9,8,marble);
  drum(85,4.73,4.4,.87,24,core);drum(85.87,4.35,4.24,5.63,24,lime);
  drum(91.5,4.61,4.61,.5,24,marble);
  for(let j=0;j<10;j++){
    const a=j*.2*Math.PI,x=3.64*Math.sin(a),z=3.64*Math.cos(a);
    m.cylinder(x,92,z,.36,.29,4.2,9,marble);box(x,96,z,.86,.86,.4,core);
  }
  drum(96.4,4.85,4.85,.78,24,marble);drum(97.18,4.86,1.2,1.35,24,core);
  drum(98.53,1.22,1.22,.46,10,bronze);
  // Small silhouettes only. The identity and metal of the figure are uncertain.
  const effigy=(x,y,z,k)=>{
    const part=(h,a,b,t)=>m.cylinder(x,y+h*k,z,a*k,b*k,t*k,9,bronze,0,U.bronze);
    part(0,.72,.39,1.96);part(1.96,.41,.7,1.12);part(3.06,.27,.36,.54);part(3.6,.36,.21,.24);
    for(const s of [-1,1])box(x+s*.78*k,y+(s>0?2.72:2.32)*k,z,1.05*k,.32*k,.31*k,bronze,U.bronze);
  };
  effigy(0,99,0,1);
  m.cylinder(1.25,99,0,.082,.082,4.18,6,bronze,0,U.bronze);
  for(const x of [-14,14])for(const z of [-14,14]){
    box(x,57,z,2.25,2.25,1.25,core);effigy(x,58.25,z,.72);
  }
  // Retain the court from the previous model, opening its southern edge
  // at the approach. Coping and pilasters catch the late sun.
  for(const side of [-1,1]){
    for(const [x,z,w,d] of [[side*51,0,1.9,104],[side*29.5,51,44,1.9],[side*26,-51,52,1.9]]){
      box(x,0,z,w,d,3.5,core);box(x,3.5,z,w+.26,d+.26,.43,lime);
    }
    for(let i=-4;i<=4;i++){
      box(side*51,0,i*12.75,2.5,2.5,4.04,lime);
      box(side*51,4.04,i*12.75,2.82,2.82,.38,marble);
    }
    for(let i=0;i<=3;i++){
      const x=side*(8.5+i*10.6);
      box(x,0,51,2.51,2.7,4.07,lime);
      box(x,4.07,51,2.87,3,.38,marble);
    }
  }
  // Dark splash line and broken rock along the northern edge, outside the walk grid.
  for(let i=0;i<64;i++){
    const x=-59+i*1.86,z=-61-r()*5;
    m.cylinder(x,-3.42,z,3.3+r()*1.9,1.1+r()*1.4,2.45+r()*1.32,6,shade(core,.51+.28*r()),r(),U.granite);
  }
}

function mhEmporiumQuay(m,C){
  const R=mhRng(179), dark=C('#544536'), ash=C('#c7b493'), sand=C('#d4c6ac');
  const tint=(c,f)=>c.map(x=>x*f);
  // The straight margin immediately north of the Emporion door (407,287).
  // Keep all objects above paving within 1.4 m of the edge, before the first
  // walk centres at +4 m. The grain ship and sea sheet already exist in play.
  m.box(0,-3.55,-.26,224,.7,3.48,dark,U.ashlar);
  for(let row=0;row<5;row++){
    for(let x=-112;x<111.97;){
      const w=Math.min(112-x,1.9+R()*1.6);
      if(w>.05)m.box(x+w/2,-3.47+row*.69,-.36,.01+w-.045,.77+R()*.16,.666,
        tint(ash,(row===0?.52:row===1?.66:row===2?.77:.95)+R()*.07),U.ashlar);
      x+=w;
    }
  }
  for(let i=0;i<112;i++)m.box(-111+2*i,-.18,.33,1.97,2.62,.28,tint(sand,.88+R()*.15),U.ashlar);
  for(let row=0;row<8;row++){
    let x=-112;
    while(x<111.95){
      const b=Math.min(112,x+1.48+R()*1.25),z=1.66+row*1.22;
      m.quad([x,.032,z],[b-.038,.032,z],[b-.038,.032,z+1.18],[x,.032,z+1.18],
        tint(sand,.86+R()*.14),[x,-1,z],U.rubble);x=b;
    }
  }
  const timber=C('#755034'),rope=C('#b69568');
  for(let x=-104;x<112;x+=16){
    m.cylinder(x,.1,.29,.34,.27,1.02,10,timber,0,12);
    for(let j=0;j<4;j++)m.cylinder(x,.42+j*.069,.29,.358,.356,.055,10,rope,0,12);
    m.box(x,-2.93,-1.02,.39,.42,3.06,tint(timber,.73),12);
  }
  for(const start of [-82,-44,-21,3,46,74]){
    for(let j=0;j<7;j++){
      const x=start+j*.64,z=.42+R()*.53;
      const clay=C(['#bc724c','#b48962','#a95336'][Math.floor(R()*3)]);
      const part=(y,a,b,h,c=clay)=>m.cylinder(x,y,z,a,b,h,9,c);
      m.box(x,.1,z,.54,.56,.13,timber,12);
      part(.23,.13,.252,.56);part(.79,.252,.19,.24);part(1.03,.19,.086,.13);
      part(1.16,.086,.09,.26);part(1.42,.12,.12,.06);
      m.cylinder(x,1.477,z,.079,.079,.01,9,dark);
      for(const side of [-1,1]){
        m.box(x+side*.193,1,z,.052,.065,.36,clay);
        m.box(x+side*.144,1.31,z,.127,.065,.057,clay);
      }
    }
  }
}

// Isolated views replace the city's existing fleet and water, never duplicate them in play.
function mhHarbourStudy(m,id){
  const light=id==='pharos', R=mhRng(1722);
  const clay=Nt('#bdab8c'), lime=Nt('#e1d4b9'), roof=Nt('#b3704e'), wood=Nt('#825536'), dark=Nt('#42392e');
  const wave=Nt('#427c83'),foam=Nt('#b7d9cf'),tint=(c,f)=>c.map(x=>x*f);
  const ship=(x,z,len,h,col,sail,grain=false)=>{
    const b=mhShipMesh({kind:grain?'grain':'merchant',len:len/40,col,sail,isis:grain,top:sail==='set'?'#a53729':null});
    const c=Math.cos(h),s=Math.sin(h);
    for(let i=0;i<b.p.length;i+=3){
      m.p.push(x+40*(c*b.p[i]+s*b.p[i+2]),-2.52+40*b.p[i+1],z+40*(c*b.p[i+2]-s*b.p[i]));
      m.n.push(c*b.n[i]+s*b.n[i+2],b.n[i+1],c*b.n[i+2]-s*b.n[i]);
      m.c.push(b.c[i],b.c[i+1],b.c[i+2]);m.k.push(12);
    }
  };
  // Low facets catch the sun. Long crests break into short strips by the shore.
  const water=(i,j)=>[i*7,-2.56+.12*Math.sin(i*.67+j*1.72)+.07*Math.cos(i*1.55-j),j*3.6];
  for(let i=-39;i<39;i++)for(let j=-75;j<(light?75:1);j++){
    m.quad(water(i,j),water(i+1,j),water(i+1,j+1),water(i,j+1),tint(wave,.95+.08*R()),[i*7,-8,j*3.6],U.sea);
  }
  if(light){
    mhPharosExterior(m,Nt);
    m.box(0,-3,0,120,120,3,clay);
    m.box(-146,-3,3,172,50,3,clay);
    for(let i=0;i<79;i++){
      const x=-63-i*2.15,z=29+4*Math.sin(i*.16);
      m.cylinder(x,-4,z,7+R()*4,2.2+R()*2.8,3.2+R()*1.65,6,tint(clay,.52+R()*.32),R(),U.granite);
    }
    for(let i=0;i<12;i++){
      const x=-71-i*13,z=-10+R()*18,h=3+R()*4;
      m.box(x,0,z,11,12,h,lime,11);m.box(x,h,z,11.6,12.6,.34,clay);
      m.box(x-2,0,z+6.01,1.6,.1,2.35,dark,12);
    }
    for(const side of [-1,1])for(let i=0;i<10;i++){
      const x=side*(12+i*3.75);
      m.cylinder(x,0,41,.52,.43,4,9,lime);
      m.box(x,4,41,1.31,1.31,.46,clay);
      m.box(x,4.46,45.8,3.75,11,.52,lime);
    }
    for(let i=0;i<138;i++){
      const x=R()*122-61,z=(i%2?1:-1)*(59+R()*5);
      m.cylinder(x,-3.9,z,4+R()*4,1+R()*2,2.5+R()*2,6,tint(clay,.48+.35*R()),R(),U.granite);
    }
    for(let j=0;j<68;j++)
      m.cylinder(60+R()*5,-3.58,1.85*j-61,4.8,1.9,2+R()*2.2,6,tint(clay,.46+R()*.38),R(),U.granite);
    for(let x=-50;x<55;x+=13){
      if(Math.abs(x)<23)continue;
      const h=3.4+R()*3;
      m.box(x,0,-26,11,15,h,lime,11);m.box(x,h,-26,11.5,15.5,.4,clay);
      m.box(x,0,-18.44,2.35,.17,3,dark,12);
    }
    ship(78,10,23,.21,'#814b37','furled');
    ship(-43,73,28,-.52,'#486574','set');
  }else{
    mhEmporiumQuay(m,Nt);
    m.box(0,-3.61,90,310,180,3.61,clay);
    // Warehouse comparator on the landward side. In the game these blocks
    // already have houses and gates, so do not place new walls across them.
    for(let i=-6;i<=6;i++){
      const x=i*17,y=8+Math.floor(R()*4),z=27+R()*3;
      m.box(x,0,z,16.88,24,y,tint(lime,.82+R()*.18),11);
      m.box(x,0,z-12.1,16.94,.27,1.27,clay);
      m.box(x,y,z,17,24.64,.45,roof);
      m.box(x,y+.45,z,16.75,24,.29,lime);
      for(const dx of [-4,4]){
        m.box(x+dx,0,z-12.26,5.02,.4,4.7,dark,U.dark);
        m.box(x+dx,4.7,z-12.34,5.68,.62,.44,wood,12);
        for(let j=0;j<6;j++)m.box(x+dx-2.21+.41*j,0,z-12.55,.39,.16,4.52,tint(wood,.83+R()*.2),12);
        for(const h of [.64,3.85])m.box(x+dx-1.15,h,z-12.66,2.56,.16,.21,dark,12);
      }
      for(let j=-6;j<=6;j+=3){
        m.box(x+j,y-2,z-12.04,1.4,.14,.87,dark,U.dark);
        m.box(x+j,y-2.15,z-12.18,1.64,.46,.18,lime);
      }
      // Small projecting loading shelters, open to the water.
      if(i%3!==0){
        for(const dx of [-7.6,0,7.6]){
          m.box(x+dx,0,z-17,.37,.37,5.16,wood,12);
          m.box(x+dx,0,z-17,.68,.68,.68,clay);
          m.box(x+dx,5,z-14.7,.34,5.62,.4,dark,12);
        }
        m.box(x,4.78,z-17.1,16.22,.39,.41,wood,12);
        for(let j=0;j<18;j++){
          const a=x-8.1+.9*j;
          m.box(a+.44,5.42,z-14.98,.884,5.9,.19,tint(roof,.83+R()*.27));
        }
      }
      const h=y+3+R()*7;
      for(const dx of [-5,-2.5,0,2.5,5])m.box(x+dx,h-2,z+13.96,.81,.2,1.17,dark,12);
      m.box(x,0,z+25,15,22,h,clay,11);m.box(x,h,z+25,16,23,.43,lime);
    }
    // Lines to the mooring posts in the cutaway only. The game ship moves.
    for(const [x,u] of [[-40,.22],[8,.78],[40,.78],[56,.22]]){
      const big=x<15,len=big?54.4:25;
      const b=big?-16+len*(u-.5):42-len*(u-.5);
      const height=-2.52+len*(.05+.07*(1-u)**3+.045*u**3);
      const end=(big?-13.6:-8.6)+len*.135*Math.sin(Math.PI*(.08+.92*u))**.55;
      for(let j=0;j<8;j++){
        const p=(t,dx,dy)=>[x+(b-x)*t+dx,.58+(height-.58)*t-.32*t*(1-t)+dy,.29+(end-.29)*t];
        const a=j/8,c=(j+1)/8;
        for(const side of [-1,1]){
          const d=.041*side;
          m.quad(p(a,d,-.04),p(c,d,-.04),p(c,d,.04),p(a,d,.04),wood,p(a,0,0),12);
          m.quad(p(a,-.04,d),p(c,-.04,d),p(c,.04,d),p(a,.04,d),wood,p(a,0,0),12);
        }
      }
    }
    ship(-16,-13.6,54.4,0,'#2f4a66','furled',true);
    ship(42,-8.6,25,Math.PI,'#9b4b39','furled');
    ship(-63,-64,21,.7,'#547786','set');
    ship(25,-94,36,-.27,'#a25739','set');
  }
  for(let i=0;i<580;i++){
    const x=R()*205-102,z=light?64+R()*96:-1.2-R()*101,w=R()*2.5+.45;
    m.tri([x,-2.358,z],[x+w,-2.358,z+.16],[x+.3*w,-2.358,z+.08+R()*.125],
      tint(foam,.65+R()*.31),[x,-5,z],U.sea);
  }
}

// Existing Caesareum conversation. Only the field figures change their
// bearing. Neither the grid directions nor the dialogue state are modified.
function mhPamounFrame(view,dx,dz,gap,aspect){
  // Look across the two figures. Keep clear of the south wall at z=7
  // and take the east side of the obelisk when approached along the quay.
  const horizontal=Math.abs(dx)>=Math.abs(dz);
  const distance=Math.max(2.05,(1.06+1.56*gap)/Math.max(.48,aspect));
  view.dist=distance;
  view.pitch=Math.atan2(.57,distance);
  view.yaw=horizontal ? Math.PI-Math.sign(dx)*.29 : -Math.PI/2+Math.sign(dz)*.12;
  // The engine raises its look point .45 at full blend above the dialogue midpoint.
  view.focus.y-=.022;
}

function mhPamounFace(adda,sailor){
  const dx=sailor.pos.x-adda.pos.x,dz=sailor.pos.z-adda.pos.z;
  if(dx*dx+dz*dz<.001)return;
  adda.targetHeading=Math.atan2(dx,dz);
  sailor.targetHeading=Math.atan2(-dx,-dz);
  // Vc measures its own eye at .90, independent of display scale.
  const rise=(sailor.pos.y-adda.pos.y)+.9*(sailor.spec.height-adda.spec.height)*adda.root.scale.y;
  adda.lookTarget={x:sailor.pos.x,y:adda.pos.y+.9+rise,z:sailor.pos.z};
  sailor.lookTarget={x:adda.pos.x,y:sailor.pos.y+.9-rise,z:adda.pos.z};
}

function mhPamounPose(sailor,adda,t){
  const [grip,free]=sailor.rig.arms;
  // A steady right forearm counters the pole's local 1.20 rad inclination.
  // Keep the pole planted even after the conversation closes.
  grip.shoulder.rotation.x=-.27;
  grip.shoulder.rotation.z=-.09;
  grip.elbow.rotation.x=-.93;
  grip.elbow.rotation.z=.09;
  const say=sailor.talk;
  if(!say)return;
  const phase=t*.94+sailor.idleSeed;
  const lift=(.5+.5*Math.sin(phase*2))**3;
  const reply=(.5+.5*Math.sin(phase*2-2.58))**6;
  free.shoulder.rotation.x-=say*(.11+.45*lift);
  free.shoulder.rotation.z+=say*(.08+.21*lift);
  free.elbow.rotation.x-=say*(.37+.79*lift);
  sailor.rig.head.rotation.y+=say*.085*Math.cos(phase);
  if(adda){
    adda.rig.head.rotation.x+=say*.104*reply;
    adda.rig.torso.rotation.x+=say*.036*reply;
  }
}

// Same cast as monument-sites.js, shown on the existing cutaway quay.
function mhPamounStudy(){
  const city={id:'alexandria_caesareum',parentCity:'alexandria',theme:'alexandria'};
  const cloth=new on({vertexColors:true,roughness:.9,side:oi}),group=new ei();
  const npc={id:'alexandria_caesareum_sailor',name:'出航を待つ船乗り パムーン（創作）',role:'talk',
    look:{sex:'m',skin:'#9a6a48',hair:'#2a1c12',hairStyle:'short',beard:'short',
      tunic:'#a8916a',len:'knee',belt:'#5a3e26',mantle:null,head:'none',props:['pole']}};
  function actor(key,p,x,heading){
    const s=mhDressSpec(P0(key,p,'egypt'),city,p,!p);
    mhBearingSpec(s,city,p,key,!p);
    const fig=new Vc(s,cloth,{x,y:.034,z:3.7,heading});
    fig.root.scale.setScalar(1.85);
    group.add(fig.root);
    return fig;
  }
  const adda=actor('adda',null,-.76,Math.PI/2),sailor=actor('pattig',npc,.76,-Math.PI/2);
  sailor.talk=1;
  mhPamounFace(adda,sailor);
  let last=0;
  function update(t){
    const dt=t===0?1:Math.max(0,Math.min(.1,t-last));last=t;
    adda.update(dt,t);
    sailor.update(dt,t);
    mhPamounPose(sailor,adda,t);
  }
  return {group,update,dispose(){adda.dispose();sailor.dispose();cloth.dispose();}};
}

// CPU path for the inspection viewer only. Rasterise the same landscape and
// articulated figures, without WebGL textures, post-processing or shadow maps.
function mhSoftwareView(canvas){
  const ctx=canvas.getContext('2d');
  if(!ctx)throw new Error('Canvas 2D unavailable');
  const light=new O(), normal=new O(), src=new Float64Array(9), screen=new Float64Array(12);
  let image,depth,w,h,painted=false;
  function triangle(i,j,k,r,g,b){
    const x=screen[i],y=screen[i+1],q=screen[i+2];
    const left=Math.max(0,Math.ceil(Math.min(x,screen[j],screen[k])));
    const right=Math.min(w-1,Math.floor(Math.max(x,screen[j],screen[k])));
    const top=Math.max(0,Math.ceil(Math.min(y,screen[j+1],screen[k+1])));
    const bottom=Math.min(h-1,Math.floor(Math.max(y,screen[j+1],screen[k+1])));
    if(left>right||top>bottom)return;
    const ax=screen[j]-x,ay=screen[j+1]-y,bx=screen[k]-x,by=screen[k+1]-y;
    const area=ax*by-bx*ay;
    if(Math.abs(area)<.001)return;
    const du=by/area,dv=-ay/area,uq=screen[j+2]-q,vq=screen[k+2]-q;
    const data=image.data;
    // Barycentric coordinates and reciprocal depth are linear in screen space.
    for(let row=top;row<=bottom;row++){
      let u=(left-x)*du-(row-y)*bx/area,v=(left-x)*dv+(row-y)*ax/area;
      for(let p=row*w+left,end=row*w+right;p<=end;p++,u+=du,v+=dv){
        if(u<0||v<0||u+v>1)continue;
        const z=q+u*uq+v*vq;
        if(z<=depth[p])continue;
        depth[p]=z;
        const t=p*4;
        data[t]=r;data[t+1]=g;data[t+2]=b;data[t+3]=255;
        painted=true;
      }
    }
  }
  function render(scene,cam,sun){
    w=canvas.width;h=canvas.height;
    if(!image||w!==image.width||h!==image.height){
      image=ctx.createImageData(w,h);
      depth=new Float32Array(w*h);
    }
    image.data.fill(0);depth.fill(1/cam.far);painted=false;
    scene.updateMatrixWorld(true);cam.updateMatrixWorld(true);
    light.subVectors(sun.position,sun.target.position).normalize();
    const near=cam.near,fx=w*.5*cam.projectionMatrix.elements[0],fy=h*.5*cam.projectionMatrix.elements[5];
    function emit(i,x,y,z){
      screen[i]=(w-1)*.5+fx*x/z;screen[i+1]=(h-1)*.5-fy*y/z;screen[i+2]=1/z;
    }
    scene.traverseVisible(mesh=>{
      if(!mesh.isMesh)return;
      const geo=mesh.geometry,attr=geo.attributes,idx=geo.index?.array;
      const pos=attr.position.array,col=attr.color.array,norm=attr.normal.array;
      const m=mesh.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse,mesh.matrixWorld).elements;
      const count=idx?idx.length:attr.position.count;
      for(let i=0;i<count;i+=3){
        for(let a=0;a<3;a++){
          const j=(idx?idx[i+a]:i+a)*3,x=pos[j],y=pos[j+1],z=pos[j+2];
          src[a*3]=m[0]*x+m[4]*y+m[8]*z+m[12];
          src[a*3+1]=m[1]*x+m[5]*y+m[9]*z+m[13];
          src[a*3+2]=-(m[2]*x+m[6]*y+m[10]*z+m[14]);
        }
        if(Math.max(src[2],src[5],src[8])<near)continue;
        // Clip land and water triangles that extend behind the camera.
        let size=0;
        for(let a=0,b=6;a<9;b=a,a+=3){
          const z=src[a+2],prev=src[b+2];
          if((z>=near)!==(prev>=near)){
            const f=(near-prev)/(z-prev);
            emit(size,src[b]+f*(src[a]-src[b]),src[b+1]+f*(src[a+1]-src[b+1]),near);
            size+=3;
          }
          if(z>=near){emit(size,src[a],src[a+1],z);size+=3;}
        }
        if(size===9&&(Math.max(screen[0],screen[3],screen[6])<0||Math.min(screen[0],screen[3],screen[6])>=w||
           Math.max(screen[1],screen[4],screen[7])<0||Math.min(screen[1],screen[4],screen[7])>=h))continue;
        const j=(idx?idx[i]:i)*3;
        normal.fromArray(norm,j).transformDirection(mesh.matrixWorld);
        const base=.39+.13*normal.y,lit=Math.max(0,normal.dot(light))*sun.intensity*.29;
        const d=Math.min(src[2],src[5],src[8]),fog=scene.fog;
        const haze=Math.min(.88,Math.max(0,(d-fog.near)/(fog.far-fog.near)));
        const r=255*Math.sqrt(col[j]*(base+lit*sun.color.r))*(1-haze)+228*haze;
        const g=255*Math.sqrt(col[j+1]*(base+lit*sun.color.g))*(1-haze)+221*haze;
        const b=255*Math.sqrt(col[j+2]*(base+.06+lit*sun.color.b))*(1-haze)+200*haze;
        triangle(0,3,6,r,g,b);
        if(size===12)triangle(0,6,9,r,g,b);
      }
    });
    ctx.putImageData(image,0,0);
  }
  return {render,inspect:()=>painted};
}
