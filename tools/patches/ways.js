/*mh-way*/
  // ---- Ships and roads after the record (2026-12-08) -------------------------------------------------------------
  // For the 3D field (window.__mh3dMesh) the sea-going ships, the harbour boats and the roads between the towns are
  // built here. Measures are in metres in a ship's own frame (+X to the bow, +Y up, +Z to starboard) and are turned
  // into tiles (1 tile = 1.85 m) when the ship is set in the map. The flat/2D renderer keeps its light models.
  //
  // SHIPS. What is recorded, and what is estimated:
  // - Rig: one mast with a loose-footed square sail shortened by brails that run through rings sewn to the sail, and
  //   a small foresail (artemon) on a mast raked over the bow. Brail rings of wood and horn (27-90 mm, two holes),
  //   a deadeye with three holes (214 x 144 x 55 mm), sheaves, and cotton sailcloth strengthened with bands of
  //   webbing set upright, level or both come from Myos Hormos and Berenike, 1st century BC to 3rd century AD
  //   (Whitewright 2007, IJNA 36.2; Whitewright 2018, HEROM 6.2; Wild & Wild 2001, IJNA 30.2). The earliest firmly
  //   dated picture of a lateen/settee sail is of the 2nd century AD, and the square sail stays the usual rig of
  //   pictures into the 7th century (Whitewright, Sailing and Sailing Rigs in the Ancient Mediterranean): the ships
  //   here are square-rigged.
  // - Hull: planks joined edge to edge with pegged mortises and tenons (planks of teak or blackwood from Myos Hormos:
  //   Whitewright 2018). Two side rudders, one on each quarter, each in a protecting "wing"; a deck and a bulwark:
  //   Laurons 2, end of the 2nd century AD, about 15-16 x 5 m (Gassend, Liou & Ximenes 1984, Archaeonautica 4;
  //   Jezegou, Paul & Gassend 2020, Patrimoines du Sud 12). A large freighter: Madrague de Giens, about 40 x 9 m and
  //   400 t (1st century BC; Tchernia, Pomey & Hesnard 1978).
  // - Estimated here: the lines of each hull (a full "round ship" drawn round the deck the map lets one walk on, so
  //   the length and beam follow the map, not a wreck), the height of mast and yard, the number and run of stays,
  //   shrouds, lifts and braces, the goose-necked sternpost (after reliefs, simplified), the anchors, the towed boat,
  //   and every colour. No cabin stands on the after deck, so that the deck stays open to walk on.
  // - The river and harbour boats are a general small planked boat with a short mast and a furled square sail; no
  //   particular find is copied.
  //
  // ROADS. Each road between towns is drawn after its kind (the table ROADS below):
  // - strata: a paved carriageway with kerbs. Only the Via Nova Traiana, whose milestones say that Trajan "opened and
  //   paved" it (aperuit et stravit, CIL III 14149; AD 111-114). Its width here (about 6 m) and the pattern of the
  //   paving are estimates. Its milestones stand in a group, as they still do along the road.
  // - glareata: a metalled road of rammed gravel between kerb stones, about 12 Roman feet (3.6 m) wide, the common
  //   width of a public road in the country; one milestone (a plain column on a square foot, about 1.9 m; the form is
  //   the usual one, the sizes are estimates). Used for the public roads of the Roman provinces. That a given stretch
  //   was metalled is assumed, not recorded.
  // - cleared: the Roman roads of the Eastern Desert of Egypt. Not paved: the surface was cleared of stones, which
  //   were pushed to the edges into windrows, and cairns (mostly about 0.55-0.70 m across) line both sides; no
  //   milestones (Via Hadriana: Sidebotham & Zitterkopf 1997, BIFAO 97; Berenike roads: Sidebotham 1995, Expedition
  //   37.2). The cleared tracks were 9.7 to 30 m wide; here the cleared ground is as wide as the map leaves room
  //   (up to about 9 m).
  // - earth: the roads of the Nile valley and the Tigris plain, a trodden track of river silt (an estimate).
  // - trail: caravan and mountain tracks without built works, trodden ground only (an estimate).
  const MW=(()=>{
    const W={},m=v=>v/1.85,TAU=Math.PI*2;
    const col=c=>typeof c==='string'?rgb(c):c;
    const sh=(c,k)=>{c=col(c);return [c[0]*k,c[1]*k,c[2]*k];};
    const mixc=(a,b,t)=>{a=col(a);b=col(b);return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];};
    const hash=(a,b=0)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v);};
    const hex=c=>typeof c==='string'?c:'#'+c.map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('');
    // Surfaces of the engine's shader: 41/42 planking laid along x / z, 43 sailcloth, 44 paving stones, 45 metalling, 46 cordage.
    const K_SAIL=43,K_FLAG=44,K_GRAVEL=45,K_ROPE=46,K_WOOD=5,K_ROCK=9,K_MONO=13,K_EARTH=7;
    let K_PLANK=41;
    function tri(a,b,c,na,nb,nc,ca,cb,cc){
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
      const gx=uy*vz-uz*vy,gy=uz*vx-ux*vz,gz=ux*vy-uy*vx;
      if(gx*gx+gy*gy+gz*gz<1e-16)return;
      if(gx*(na[0]+nb[0]+nc[0])+gy*(na[1]+nb[1]+nc[1])+gz*(na[2]+nb[2]+nc[2])<0){let t=b;b=c;c=t;t=nb;nb=nc;nc=t;t=cb;cb=cc;cc=t;}
      triangles.push(a[0],a[1],a[2],na[0],na[1],na[2],ca[0],ca[1],ca[2],material,b[0],b[1],b[2],nb[0],nb[1],nb[2],cb[0],cb[1],cb[2],material,c[0],c[1],c[2],nc[0],nc[1],nc[2],cc[0],cc[1],cc[2],material);
    }
    function flat(a,b,c,color,up){
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
      let n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];const L=Math.hypot(n[0],n[1],n[2]);if(L<1e-9)return;n=[n[0]/L,n[1]/L,n[2]/L];
      if(up&&n[0]*up[0]+n[1]*up[1]+n[2]*up[2]<0)n=[-n[0],-n[1],-n[2]];
      const k=col(color);tri(a,b,c,n,n,n,k,k,k);
    }
    const quad4=(a,b,c,d,color,up)=>{flat(a,b,c,color,up);flat(a,c,d,color,up);};
    // A box between two corners; `skip` leaves out faces ('b' bottom, 't' top).
    function slab(x0,x1,y0,y1,z0,z1,color,skip=''){
      const c=col(color),d=sh(c,.82),e=sh(c,.9);
      if(!skip.includes('t'))quad4([x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],c,[0,1,0]);
      if(!skip.includes('b'))quad4([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],d,[0,-1,0]);
      quad4([x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],e,[0,0,-1]);quad4([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],e,[0,0,1]);
      quad4([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],d,[-1,0,0]);quad4([x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0],d,[1,0,0]);
    }
    // A round rod along a path. rad: one radius or one per point. o.flat squeezes it sideways.
    function tube(pts,rad,color,o={}){
      const n=o.n||6,K=pts.length,R=k=>typeof rad==='number'?rad:rad[Math.min(k,rad.length-1)],rings=[],norms=[],tans=[];let prev=o.u0||null;
      for(let k=0;k<K;k++){
        const a=pts[Math.max(0,k-1)],b=pts[Math.min(K-1,k+1)];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const L=Math.hypot(t[0],t[1],t[2])||1;t=[t[0]/L,t[1]/L,t[2]/L];
        let u=prev||(Math.abs(t[1])>.9?[1,0,0]:[0,1,0]);const d=u[0]*t[0]+u[1]*t[1]+u[2]*t[2];u=[u[0]-d*t[0],u[1]-d*t[1],u[2]-d*t[2]];const Lu=Math.hypot(u[0],u[1],u[2])||1;u=[u[0]/Lu,u[1]/Lu,u[2]/Lu];prev=u;
        const w=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]],ring=[],nn=[],r=R(k),fl=o.flat||1;
        for(let i=0;i<n;i++){const th=i*TAU/n,c=Math.cos(th),s=Math.sin(th);nn.push([c*u[0]+s*w[0],c*u[1]+s*w[1],c*u[2]+s*w[2]]);ring.push([pts[k][0]+(c*u[0]+s*w[0]*fl)*r,pts[k][1]+(c*u[1]+s*w[1]*fl)*r,pts[k][2]+(c*u[2]+s*w[2]*fl)*r]);}
        rings.push(ring);norms.push(nn);tans.push(t);
      }
      const C=k=>col(typeof color==='function'?color(k):color);
      for(let k=0;k<K-1;k++){const c0=C(k),c1=C(k+1);for(let i=0;i<n;i++){const j=(i+1)%n;
        tri(rings[k][i],rings[k][j],rings[k+1][j],norms[k][i],norms[k][j],norms[k+1][j],c0,c0,c1);tri(rings[k][i],rings[k+1][j],rings[k+1][i],norms[k][i],norms[k+1][j],norms[k+1][i],c0,c1,c1);}}
      if(o.cap!==false)for(const [k,sg] of [[0,-1],[K-1,1]]){const t=tans[k].map(v=>v*sg),c=sh(C(k),.8);for(let i=1;i<n-1;i++)tri(rings[k][0],rings[k][i],rings[k][i+1],t,t,t,c,c,c);}
    }
    const line=(a,b,r,color,sag=0)=>{ // a rope from a to b, hanging by `sag`
      r*=1.5;                                        // drawn stouter than life, or a rope would be thinner than a pixel
      if(!sag)return tube([a,b],r,color,{n:3,cap:false});
      const pts=[];for(let i=0;i<=6;i++){const t=i/6;pts.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-sag*4*t*(1-t),a[2]+(b[2]-a[2])*t]);}tube(pts,r,color,{n:3,cap:false});
    };
    // A smooth surface through the grid P[row][col]. o.out(p): which way it faces; o.two: seen from both sides.
    function surf(P,color,o={}){
      const J=P.length,I=P[0].length,N=[];
      for(let j=0;j<J;j++){N.push([]);for(let i=0;i<I;i++){
        const a=P[j][Math.max(0,i-1)],b=P[j][Math.min(I-1,i+1)],c=P[Math.max(0,j-1)][i],d=P[Math.min(J-1,j+1)][i];
        const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-c[0],vy=d[1]-c[1],vz=d[2]-c[2];let n=[vy*uz-vz*uy,vz*ux-vx*uz,vx*uy-vy*ux];
        let L=Math.hypot(n[0],n[1],n[2]);const h=o.out?o.out(P[j][i]):null;
        if(L<1e-9){n=h||[0,1,0];L=Math.hypot(n[0],n[1],n[2])||1;}
        n=[n[0]/L,n[1]/L,n[2]/L];if(h&&n[0]*h[0]+n[1]*h[1]+n[2]*h[2]<0)n=[-n[0],-n[1],-n[2]];N[j].push(n);}}
      const C=(j,i)=>col(typeof color==='function'?color(j,i):color),neg=v=>[-v[0],-v[1],-v[2]];
      for(let j=0;j<J-1;j++)for(let i=0;i<I-1;i++){
        const c=C(j,i),a=P[j][i],b=P[j][i+1],d=P[j+1][i],e=P[j+1][i+1],na=N[j][i],nb=N[j][i+1],nd=N[j+1][i],ne=N[j+1][i+1];
        tri(a,b,e,na,nb,ne,c,c,c);tri(a,e,d,na,ne,nd,c,c,c);
        if(o.two){const k=o.back?col(typeof o.back==='function'?o.back(j,i):o.back):sh(c,.85);tri(a,b,e,neg(na),neg(nb),neg(ne),k,k,k);tri(a,e,d,neg(na),neg(ne),neg(nd),k,k,k);}
      }
    }
    // A rounded lump (a field stone, a head) of radii rx, ry, rz.
    function lump(cx,cy,cz,rx,ry,rz,color,sd=0,n=6,rows=4){
      const P=[];for(let j=0;j<=rows;j++){const la=-Math.PI/2+Math.PI*j/rows,cl=Math.cos(la),sl=Math.sin(la),row=[];
        for(let i=0;i<=n;i++){const th=(i%n)*TAU/n,k=1+.22*(hash(sd+i*3.1,j*7.7+sd)-.5);row.push([cx+Math.cos(th)*cl*rx*k,cy+sl*ry*k,cz+Math.sin(th)*cl*rz*k]);}P.push(row);}
      const c=col(color);surf(P,(j,i)=>sh(c,.86+.28*hash(sd+j*5.3,i*2.9)),{out:p=>[p[0]-cx,p[1]-cy,p[2]-cz]});
    }
    // Scale by s, turn by yaw about the vertical and shift everything made since `start`.
    function place(start,o){
      const cy=Math.cos(o.yaw||0),sy=Math.sin(o.yaw||0),s=o.s||1;
      for(let i=start;i<triangles.length;i+=10){
        const x=triangles[i]*s,y=triangles[i+1]*s,z=triangles[i+2]*s,nx=triangles[i+3],nz=triangles[i+5];
        triangles[i]=x*cy+z*sy+(o.x||0);triangles[i+1]=y+(o.y||0);triangles[i+2]=-x*sy+z*cy+(o.z||0);triangles[i+3]=nx*cy+nz*sy;triangles[i+5]=-nx*sy+nz*cy;
      }
    }

    // ---- The hull ---------------------------------------------------------------------------------------------------
    // L length over all, B beam, D height of the deck (or of the gunwale of an open boat) above the water, T draught.
    // The plan is a superellipse of power n; the deck is level for |u| < flat and rises to bow and stern beyond.
    function form(o){
      const L=o.L,B=o.B,D=o.D,T=o.T,n=o.n||2.6,Lh=L/2,fu=o.flat??.55,bow=o.bowRise??1.4,stern=o.sternRise??2.3;
      const hb=u=>{const a=Math.min(1,Math.abs(u));return B/2*Math.pow(Math.max(0,1-Math.pow(a,n)),1/n);};
      const sheer=u=>{const a=Math.abs(u);if(a<=fu)return 0;const t=(a-fu)/(1-fu);return t*t*(u>0?bow:stern);};
      const keel=u=>{const a=Math.abs(u),d=-(D+T);return d+(sheer(u)-d)*Math.pow(a,u>0?(o.bowPow||5):(o.sternPow||4));};
      const sec=(u,s)=>{const b=hb(u),yk=keel(u),ys=sheer(u),p=2.5-1.1*u*u;return [b*(1-Math.pow(1-s,p)),yk+(ys-yk)*Math.pow(s,1.7)];};
      return {L,B,D,T,Lh,hb,sheer,keel,sec,fu};
    }
    // The planked shell, both sides. c: {pitch, low, high, wale}. open: an open boat, seen from inside as well.
    function shell(F,c,o={}){
      const NS=o.stations||40,S=o.rows||10,us=[];for(let j=0;j<=NS;j++)us.push(-Math.cos(Math.PI*j/NS));
      for(const side of [1,-1]){
        const P=us.map(u=>{const row=[];for(let i=0;i<=S;i++){const [z,y]=F.sec(u,i/S);row.push([u*F.Lh,y,side*z]);}return row;});
        const tone=(j,i)=>{const y=(P[j][i][1]+P[j][Math.min(S,i+1)][1])/2,k=.93+.12*hash(i*7.3,side);
          if(y<-F.D-.05)return sh(c.pitch,k);if(i>=S-1||i===S-3)return sh(c.wale,k);return sh(mixc(c.low,c.high,Math.min(1,Math.max(0,(y+F.D)/(F.D+.2)))),k);};
        withMaterial(K_PLANK,()=>surf(P,tone,{out:p=>[p[0]*.04,-.35,side],two:!!o.open,back:o.open?(j,i)=>sh(c.inside||c.high,.9+.1*hash(i,3)):null}));
        // wales: two thick strakes that stand proud of the planking
        for(const s of o.wales||[.93,.74])withMaterial(K_WOOD,()=>tube(us.filter(u=>Math.abs(u)<.985).map(u=>{const [z,y]=F.sec(u,s);return [u*F.Lh,y,side*(z+.03)];}),o.waleR||.07,c.wale,{n:4,flat:.55,cap:false,u0:[0,1,0]}));
      }
      return us;
    }
    // Stem and stern posts above the sheer: a plain stemhead, and a sternpost that ends in a goose's head looking aft.
    function posts(F,c,k=1){
      const ys=F.sheer(-1),yb=F.sheer(1),Lh=F.Lh;
      withMaterial(K_WOOD,()=>{
        tube([[-Lh+.3*k,ys-.8*k,0],[-Lh-.02*k,ys+.1*k,0],[-Lh-.16*k,ys+1.0*k,0],[-Lh+.06*k,ys+2.0*k,0],[-Lh+.55*k,ys+2.9*k,0],[-Lh+.72*k,ys+3.6*k,0],[-Lh+.45*k,ys+4.08*k,0],[-Lh+.02*k,ys+4.2*k,0]],[.21,.21,.19,.17,.15,.13,.12,.13].map(v=>v*k),c.wale,{n:7,flat:.7});
        lump(-Lh-.12*k,ys+4.17*k,0,.24*k,.15*k,.13*k,c.wale,3,7,4);                       // the head
        tube([[-Lh-.3*k,ys+4.13*k,0],[-Lh-.62*k,ys+4.05*k,0]],[.07*k,.03*k],'#b08a3c',{n:5});   // the bill
        tube([[Lh-.3*k,yb-.8*k,0],[Lh+.02*k,yb+.1*k,0],[Lh+.12*k,yb+.8*k,0],[Lh+.04*k,yb+1.5*k,0],[Lh-.2*k,yb+1.95*k,0]],[.2,.2,.18,.16,.14].map(v=>v*k),c.wale,{n:7,flat:.7});
        lump(Lh-.27*k,yb+2.02*k,0,.19*k,.17*k,.15*k,c.wale,5,7,4);
      });
    }

    // ---- A decked merchant ship ---------------------------------------------------------------------------------------
    // o: L, B, D, T, flat (share of the half length with a level deck), mastX (m forward of the middle), redsea, nile.
    function ship(o){
      const F=form(o),Lh=F.Lh,c=o.redsea?{pitch:'#2a2420',low:'#4b3526',high:'#7a5636',wale:'#3f2c1f',deck:'#a5825a',inside:'#8a6a46'}:
        {pitch:'#27221f',low:'#463427',high:'#80603f',wale:'#3a2a1f',deck:'#ac8d63',inside:'#8f744e'};
      const bw=o.bulwark??.95,tk=.16;
      const us=shell(F,c,{stations:44,rows:10});
      // bulwark, rail and deck
      for(const side of [1,-1]){
        const out=us.map(u=>{const b=F.hb(u),y=F.sheer(u);return [[u*Lh,y,side*b],[u*Lh,y+bw,side*b]];});
        const inn=us.map(u=>{const b=Math.max(0,F.hb(u)-tk),y=F.sheer(u);return [[u*Lh,y,side*b],[u*Lh,y+bw,side*b]];});
        const cap=us.map(u=>{const b=F.hb(u),y=F.sheer(u)+bw;return [[u*Lh,y,side*(b+.05)],[u*Lh,y,side*Math.max(0,b-tk-.05)]];});
        withMaterial(K_PLANK,()=>{surf(out,(j,i)=>sh(c.high,.95+.1*hash(j,side)),{out:()=>[0,0,side]});surf(inn,c.inside,{out:()=>[0,0,-side]});});
        withMaterial(K_WOOD,()=>surf(cap,c.wale,{out:()=>[0,1,0]}));
        // stanchions inside the bulwark
        withMaterial(K_WOOD,()=>{for(let x=-Lh*.82;x<Lh*.84;x+=1.25){const u=x/Lh,b=F.hb(u)-tk,y=F.sheer(u);if(b>.6)slab(x-.06,x+.06,y,y+bw,side>0?b-.1:-b,side>0?b:-b+.1,c.wale,'b');}});
      }
      const deck=us.map(u=>{const b=Math.max(0,F.hb(u)-tk),y=F.sheer(u),row=[];for(let i=0;i<=8;i++)row.push([u*Lh,y,-b+2*b*i/8]);return row;});
      withMaterial(K_PLANK,()=>surf(deck,c.deck,{out:()=>[0,1,0]}));
      posts(F,c,Math.min(1.25,Math.max(.8,o.L/30)));
      // a hatch amidships, its boards flush with the deck so that one can walk over it
      const hx=(o.mastX||0)+Math.min(5,Lh*.28);
      withMaterial(K_WOOD,()=>{slab(hx-1.3,hx+1.3,.0,.035,-1.05,1.05,'#8a6f4c','b');for(let i=0;i<6;i++)slab(hx-1.22+i*.41,hx-1.22+i*.41+.38,.035,.05,-.97,.97,i%2?'#9b7d55':'#a88a60','b');});
      rig(F,c,o);
      rudders(F,c,o);
      anchors(F,o);
      if(o.tow!==false)towed(F,c,o);
      return F;
    }
    // Mast, yard, the brailed sail, stays, shrouds with deadeyes, lifts, braces, sheets, and the artemon.
    function rig(F,c,o){
      const Lh=F.Lh,mx=o.mastX||0,Hm=o.mast||Math.min(21,.62*F.L),Ly=o.yard||Math.min(.62*F.L,2.15*F.B),hy=Hm*.87,rope='#b8a67c',dark='#6f5e42';
      const spar='#76583a';
      withMaterial(K_WOOD,()=>{
        tube([[mx,-.4,0],[mx,Hm*.5,0],[mx,Hm,0]],[.3,.26,.17],spar,{n:10});
        slab(mx-.45,mx+.45,0,.42,-.45,.45,'#6a4e35','b');                                  // mast partners on deck
        tube([[mx,Hm,0],[mx,Hm+.5,0]],[.2,.14],'#5f452f',{n:8});                             // masthead
        // the yard, of two spars fished together at the middle
        const yp=[];for(let i=0;i<=8;i++){const t=i/8-.5;yp.push([mx+.34,hy+.12*Math.cos(t*Math.PI)-.12,t*Ly]);}
        tube(yp,[.09,.12,.15,.17,.18,.17,.15,.12,.09],spar,{n:7});
      });
      withMaterial(K_ROPE,()=>{
        for(const h of [.18,.34,.5,.66])tube([[mx,Hm*h,0],[mx,Hm*h+.16,0]],.3-.13*h,rope,{n:10});   // wooldings
        for(const t of [-.07,0,.07])tube([[mx+.34,hy-.2,t*Ly],[mx+.34,hy+.2,t*Ly]],.2,rope,{n:7});  // lashings of the yard
      });
      // The sail: brailed up to about half its drop, so that the foot hangs in swags between the brails.
      const Ws=Ly*.93,drop=(hy-3.2)*(o.reef??.52),cols=24,rows=9,nb=6,sail=o.redsea?'#e6dcc2':'#ddd0b0',P=[];
      for(let j=0;j<=rows;j++){const v=j/rows,row=[];for(let i=0;i<=cols;i++){const t=i/cols,ph=t*nb,sw=Math.abs(Math.sin(ph*Math.PI));
        const y=hy-.2-v*(drop+(v>.999?0:0)+sw*1.15*v*v),belly=1.6*Math.sin(Math.PI*Math.min(1,v*1.05))*(.55+.45*Math.sin(t*Math.PI))+.25*sw*v;
        row.push([mx+.34+belly+.35*v,y,(t-.5)*Ws]);}P.push(row);}
      withMaterial(K_SAIL,()=>surf(P,(j,i)=>sh(sail,.94+.06*hash(Math.floor(i/2),1)),{out:()=>[1,0,0],two:true,back:sh(sail,.88)}));
      withMaterial(K_ROPE,()=>{
        // brails: up the fore side of the sail through the rings, over the yard and down to the deck abaft the mast
        for(let b=0;b<=nb;b++){const i=Math.round(b*cols/nb),foot=P[rows][i],head=P[0][i];
          tube([0,3,6,rows].map(j=>{const q=P[j][i];return [q[0]+.05,q[1],q[2]];}).reverse(),.018,dark,{n:3,cap:false});
          line([head[0]-.3,head[1]+.25,head[2]],[mx-2.2-.25*Math.abs(b-nb/2),.9,head[2]*.16],.018,dark,.5);}
        // bolt rope at the foot
        tube(P[rows].map(q=>[q[0],q[1]-.02,q[2]]),.035,rope,{n:4,cap:false});
        // forestays to the stemhead, the halyard and a backstay to the stern
        const top=[mx,Hm*.97,0],yb=F.sheer(1),ys=F.sheer(-1);
        for(const z of [-.12,.12])line([top[0],top[1],z],[Lh-.35,yb+1.2,z*.5],.035,rope);
        line(top,[-Lh+1.6,ys+1.0,0],.035,rope,.6);line([mx-.2,hy+.3,0],[-Lh*.72,F.sheer(-.72)+.95,.9],.03,rope,.5);
        // lifts from the masthead to the yard
        for(const t of [-.46,-.3,-.15,.15,.3,.46])line([mx+.1,Hm+.3,0],[mx+.34,hy+.05,t*Ly],.02,rope);
        // braces from the yardarms to the quarters, sheets from the clews
        for(const s of [-1,1]){const xq=-Lh*.62,b=F.hb(-.62);
          line([mx+.34,hy,s*Ly*.5],[xq,F.sheer(-.62)+.95,s*b],.022,rope,1.2);
          const cl=P[rows][s<0?0:cols];line(cl,[mx-4.5,F.sheer((mx-4.5)/Lh)+.95,s*(F.hb((mx-4.5)/Lh)-.1)],.026,rope,.8);
          // shrouds to deadeyes at the rail, all abaft the mast
          for(let k=0;k<4;k++){const x=mx-.6-k*1.05,u=x/Lh,bb=F.hb(u)-.05,yr=F.sheer(u)+.95;
            line([mx,Hm*.9,s*.2],[x,yr+.75,s*bb],.035,rope);line([x,yr+.75,s*bb],[x,yr-.2,s*(bb+.08)],.02,dark);}
        }
      });
      // deadeyes: oval blocks with three holes (the one from Myos Hormos measures 214 x 144 x 55 mm; drawn larger to be seen)
      withMaterial(K_WOOD,()=>{for(const s of [-1,1])for(let k=0;k<4;k++){const x=mx-.6-k*1.05,u=x/Lh,bb=F.hb(u)-.05,yr=F.sheer(u)+.95;
        for(const dy of [.75,.3])lump(x,yr+dy,s*bb,.07,.14,.1,'#3c2c20',k,6,3);}});
      // the artemon: a small square sail on a mast raked over the bow
      if(o.artemon!==false){
        const ax=Lh*.66,ay=F.sheer(.66),al=Math.min(11,F.L*.3),tip=[ax+al*.74,ay+al*.67,0],ya=al*.58,yw=Math.min(8,F.B*.78);
        withMaterial(K_WOOD,()=>{tube([[ax-.3,ay-.2,0],tip],[.2,.11],spar,{n:8});
          const yp=[];for(let i=0;i<=4;i++){const t=i/4-.5;yp.push([ax+ya*.74+.5,ay+ya*.67+.6,t*yw]);}tube(yp,[.06,.09,.1,.09,.06],spar,{n:6});});
        const A=[];for(let j=0;j<=4;j++){const v=j/4,row=[];for(let i=0;i<=8;i++){const t=i/8;row.push([ax+ya*.74+.55+.5*Math.sin(Math.PI*v)*Math.sin(Math.PI*t)+.25*v,ay+ya*.67+.5-v*al*.36,(t-.5)*yw*.92]);}A.push(row);}
        withMaterial(K_SAIL,()=>surf(A,sail,{out:()=>[1,0,0],two:true,back:sh(sail,.88)}));
        withMaterial(K_ROPE,()=>{line(tip,[mx,Hm*.8,0],.03,rope,.3);line([ax+ya*.74+.5,ay+ya*.67+.7,0],tip,.02,rope);
          for(const s of [-1,1]){line([ax+ya*.74+.5,ay+ya*.67+.6,s*yw*.5],[ax-2.5,F.sheer((ax-2.5)/Lh)+.95,s*F.hb((ax-2.5)/Lh)],.02,rope,.5);line(A[4][s<0?0:8],[ax-1.2,F.sheer((ax-1.2)/Lh)+.95,s*F.hb((ax-1.2)/Lh)],.02,rope,.3);}});
      }
    }
    // Two side rudders, each held in a wing built out from the quarter, with a tiller across the deck.
    function rudders(F,c,o){
      const Lh=F.Lh,u=-.7,x=u*Lh,b=F.hb(u),ys=F.sheer(u),len=Math.min(8.5,F.D+F.T+3.4),k=len/7.5;
      for(const s of [-1,1]){
        const top=[x+.9*k,ys+2.0,s*(b+.42)],foot=[x-1.5*k,ys+2.0-len,s*(b+.3)];
        withMaterial(K_WOOD,()=>{
          tube([top,[x+.1*k,ys+.4,s*(b+.4)],foot],[.09,.11,.08],'#5d452f',{n:6});
          // the blade
          const d=[foot[0]-top[0],foot[1]-top[1]],L=Math.hypot(d[0],d[1]),tx=d[0]/L,ty=d[1]/L,nx=-ty,ny=tx,z=s*(b+.34),B=[];
          for(const [t,w] of [[.5,.1],[.6,.42],[.75,.52],[.92,.46],[1.02,.2]]){const px=top[0]+tx*L*t,py=top[1]+ty*L*t;B.push([[px-nx*w,py-ny*w,z],[px+nx*w,py+ny*w,z]]);}
          surf(B,'#4a3828',{out:()=>[0,0,s],two:true});
          // the wing: two beams through the side and a box round the loom
          for(const dx of [-.55,.75])slab(x+dx*k-.09,x+dx*k+.09,ys+.25,ys+.45,s>0?b-.3:-b-.75,s>0?b+.75:-b+.3,c.wale);
          slab(x-.55*k,x+.75*k,ys+.2,ys+.5,s>0?b+.62:-b-.75,s>0?b+.75:-b-.62,c.wale);
          // the tiller (clavus)
          tube([top,[top[0]+.1,top[1]+.05,s*(b-1.5)]],[.06,.045],'#6f5338',{n:5});
        });
      }
    }
    // Two iron anchors with a stock, hung at the bows.
    function anchors(F,o){
      const u=.8,x=u*F.Lh,b=F.hb(u),y=F.sheer(u)+.55,iron='#3b3a3a';
      withMaterial(0,()=>{for(const s of [-1,1]){const z=s*(b+.16);
        tube([[x-1.1,y+.15,z],[x+1.1,y-.25,z]],.05,iron,{n:5});
        tube([[x+1.05,y+.25,z],[x+1.25,y-.28,z],[x+.8,y-.75,z]],.045,iron,{n:5});
        tube([[x-1.0,y+.13,z-.6*s*0-.55],[x-1.0,y+.13,z+.55]],.04,iron,{n:5});}});
    }
    // The ship's boat, towed astern.
    function towed(F,c,o){
      const st=triangles.length,G=form({L:5.2,B:1.7,D:.5,T:.35,n:2.3,flat:.3,bowRise:.3,sternRise:.3});
      shell(G,{pitch:'#2a2420',low:'#4a3828',high:'#7b5c3d',wale:'#3f2e21',inside:'#8f744e'},{stations:14,rows:5,open:true,wales:[.95],waleR:.04});
      withMaterial(K_WOOD,()=>{for(const x of [-1,0,1])slab(x-.1,x+.1,-.2,-.16,-G.hb(x/G.Lh)+.05,G.hb(x/G.Lh)-.05,'#8a6c48');});
      const dx=-F.Lh-7.5,dy=-F.D+.5;
      place(st,{x:dx,y:dy,z:.8});
      withMaterial(K_ROPE,()=>line([-F.Lh+.2,F.sheer(-1)+.3,.1],[dx+2.5,dy+.2,.8],.03,'#b8a67c',.6));
    }
    // ---- A small open boat of river and harbour: planked, double-ended, a short mast with the sail furled to its yard --
    function boat(o){
      const L=o.L||5.6,B=o.B||L*.3,G=form({L,B,D:o.D||.55,T:.4,n:2.3,flat:.25,bowRise:.38,sternRise:.5,bowPow:4,sternPow:4});
      const c={pitch:'#2a2420',low:'#46352a',high:'#7b5d3f',wale:'#3d2c20',inside:'#917651'};
      shell(G,c,{stations:16,rows:6,open:true,wales:[.96],waleR:.04});
      withMaterial(K_WOOD,()=>{
        for(const x of [-L*.28,-L*.05,L*.2]){const b=G.hb(x/G.Lh)-.04;slab(x-.11,x+.11,-.22,-.17,-b,b,'#8d6f4a');}   // thwarts
        const fl=[];for(const u of [-.7,-.35,0,.35,.7]){const b=G.hb(u)*.5;fl.push([[u*G.Lh,G.keel(u)+.22,-b],[u*G.Lh,G.keel(u)+.22,b]]);}surf(fl,'#84693f',{out:()=>[0,1,0]});
        tube([[-G.Lh+.05,G.sheer(-1)-.25,0],[-G.Lh-.05,G.sheer(-1)+.45,0]],[.07,.05],c.wale,{n:5});tube([[G.Lh-.05,G.sheer(1)-.25,0],[G.Lh+.06,G.sheer(1)+.4,0]],[.07,.05],c.wale,{n:5});
        // a steering oar over the quarter
        tube([[-L*.3,.5,B*.5+.08],[-L*.62,-.75,B*.5+.3]],[.035,.05],'#5d452f',{n:5});
        surf([[[-L*.56,-.5,B*.5+.26],[-L*.53,-.56,B*.5+.26]],[[-L*.68,-.95,B*.5+.3],[-L*.6,-1.08,B*.5+.3]]],'#4a3828',{out:()=>[0,0,1],two:true});
        if(o.mast!==false){const mx=L*.08,H=L*.72;
          tube([[mx,G.keel(.1)+.2,0],[mx,H,0]],[.07,.045],'#76583a',{n:7});
          const yp=[];for(let i=0;i<=4;i++)yp.push([mx+.1,H*.78,(i/4-.5)*L*.62]);tube(yp,[.03,.045,.05,.045,.03],'#76583a',{n:5});
        }
      });
      if(o.mast!==false){const mx=L*.08,H=L*.72;
        withMaterial(K_SAIL,()=>{const yp=[];for(let i=0;i<=6;i++)yp.push([mx+.13,H*.78-.1,(i/6-.5)*L*.56]);tube(yp,[.05,.085,.1,.105,.1,.085,.05],'#d9ccae',{n:6});});   // the furled sail
        withMaterial(K_ROPE,()=>{line([mx,H*.97,0],[G.Lh-.1,G.sheer(1)+.3,0],.014,'#b8a67c');line([mx,H*.97,0],[-G.Lh+.1,G.sheer(-1)+.35,0],.014,'#b8a67c');
          for(const t of [-.3,-.1,.1,.3])tube([[mx+.13,H*.78-.22,t*L*.56],[mx+.13,H*.78+.03,t*L*.56]],.11,'#8f7c58',{n:6,cap:false});});
      }
      return G;
    }

    // ---- Setting ships into the map ---------------------------------------------------------------------------------
    // A small boat afloat. x, z in tiles; len in metres; axis 'x' or 'z'; water = level of the water in tiles.
    W.boat=(x,z,o={})=>{
      const st=triangles.length,G=boat({L:o.len||5.6,mast:o.mast});
      place(st,{s:1/1.85,yaw:(o.axis==='z'?-Math.PI/2:0)+(o.flip?Math.PI:0),x,y:(o.water??-.03)+m(G.D),z});
    };
    // The ship of a voyage: drawn round the tiles of the deck one can walk on. Returns false if the map has no deck.
    W.voyage=zone=>{
      const pts=[];let mast=null;
      for(let z=0;z<zone.grid.length;z++)for(let x=0;x<zone.grid[z].length;x++){const ch=zone.grid[z][x];if(ch==='~')continue;pts.push([x,z]);if(ch==='F')mast=[x,z];}
      if(pts.length<8)return false;
      const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]),x0=Math.min(...xs)-.5,x1=Math.max(...xs)+.5,z0=Math.min(...zs)-.5,z1=Math.max(...zs)+.5;
      const alongX=(x1-x0)>=(z1-z0),cx=(x0+x1)/2,cz=(z0+z1)/2;
      // how far each tile reaches along and across the ship, from its middle
      const need=pts.map(([x,z])=>alongX?[Math.abs(x-cx)+.5,Math.abs(z-cz)+.5]:[Math.abs(z-cz)+.5,Math.abs(x-cx)+.5]);
      const hbT=Math.max(...need.map(q=>q[1]))+.28,n=2.6;let LhT=Math.max(...need.map(q=>q[0]))+1.6;
      for(const [a,b] of need){const f=Math.pow(Math.max(1e-3,1-Math.pow(b/hbT,n)),1/n);LhT=Math.max(LhT,a/f+.15);}
      LhT=Math.max(LhT,hbT*3.1);                                    // never beamier than about 1 : 3.1
      const L=LhT*2*1.85,B=hbT*2*1.85,walk=Math.max(...need.map(q=>q[0]))/LhT,nile=/delta|nile|lake/.test(zone.id);
      const redsea=/redsea|babelmandeb/.test(zone.id),D=nile?1.3:Math.min(2.6,Math.max(1.9,B*.25)),deckY=.05;
      const mastX=mast?((alongX?mast[0]-cx:mast[1]-cz))*1.85:0;
      K_PLANK=alongX?41:42;
      const st=triangles.length;
      ship({L,B,D,T:nile?1.1:B*.27,n,flat:Math.min(.8,walk+.02),mastX,redsea,artemon:!nile,bowRise:nile?.9:1.5,sternRise:nile?1.5:2.4,mast:nile?Math.min(15,.5*L):0,tow:!nile});
      place(st,{s:1/1.85,yaw:alongX?0:-Math.PI/2,x:cx,y:deckY,z:cz});
      K_PLANK=41;
      // the sea
      withMaterial(1,()=>box(7.5,deckY-m(D)-.1,5,90,.10,80,redsea?'#2f6f7c':nile?'#5d7f6a':'#33677a'));
      return true;
    };

    // ---- Roads ------------------------------------------------------------------------------------------------------
    // t: kind of road; w: width of the carriageway in metres; ms: number of milestones.
    const R=(t,w,ms)=>({t,w,ms});
    const ROADS={
      road_via_nova:R('strata',6,3),
      road_judaea:R('glareata',3.6,1),road_via_maris:R('glareata',3.6,1),w_road_phoenicia:R('glareata',3.6,1),w_road_ptolemais:R('glareata',3.6,1),
      w_road_lebanon:R('glareata',3.6,1),w_road_hauran:R('glareata',3.6,1),w_road_zeugma:R('glareata',3.6,1),w_road_resaena:R('glareata',3.6,1),
      w_road_syrian_gates:R('glareata',3.6,1),w_road_tyana:R('glareata',3.6,1),w_road_cappadocia:R('glareata',3.6,1),w_road_galatia:R('glareata',3.6,1),
      w_road_paphlagonia:R('glareata',3.6,1),w_road_nicaea:R('glareata',3.6,1),w_road_bithynia:R('glareata',3.6,1),w_road_mysia:R('glareata',3.6,1),
      w_road_aegean:R('glareata',3.6,1),w_road_ionia:R('glareata',3.6,1),w_road_caria:R('glareata',3.6,1),w_road_maeander:R('glareata',3.6,1),
      w_road_lycus:R('glareata',3.6,1),w_road_tripolitania:R('glareata',3.6,1),
      road_berenike_edfu:R('cleared'),road_redsea_coast:R('cleared'),
      road_koma:R('earth'),road_thebes_aswan:R('earth'),road_lyco_pano:R('earth'),road_illahun:R('earth'),road_fayum_south:R('earth'),road_delta_west:R('earth'),
      road_delta_east:R('earth'),road_babylon:R('earth'),road_cataract:R('earth'),road_tigris:R('earth'),w_road_lower_nubia:R('earth'),w_road_middle_nile:R('earth')
    };
    const spec=zone=>zone&&zone.connectingRoute&&!zone.isSeaVoyage&&zone.grid?(ROADS[zone.id]||R('trail')):null;
    const isPath=ch=>ch===':'||ch==='^'||ch==='v'||ch==='<'||ch==='>';
    let plan=null;
    function survey(zone){
      if(plan&&plan.zone===zone)return plan;
      const s=spec(zone),g=zone.grid,H=g.length,Wd=g[0].length,path=new Set(),busy=new Set(),clear=new Map();
      for(let z=0;z<H;z++)for(let x=0;x<Wd;x++)if(isPath(g[z][x]))path.add(x+','+z);
      for(const o of [...(zone.landmarks||[]),...(zone.npcs||[])])busy.add(o.x+','+o.y);
      // the road itself is the largest run of path tiles; shorter runs are side paths to a doorway
      const seen=new Set();let main=new Set();
      for(const k0 of path){if(seen.has(k0))continue;const comp=new Set([k0]),q=[k0];seen.add(k0);
        while(q.length){const [x,z]=q.pop().split(',').map(Number);for(const k of [(x+1)+','+z,(x-1)+','+z,x+','+(z+1),x+','+(z-1)])if(path.has(k)&&!seen.has(k)){seen.add(k);comp.add(k);q.push(k);}}
        if(comp.size>main.size)main=comp;}
      const edges=[];
      if(s.t==='cleared'){
        // The cleared ground: a band along each straight run, as wide as open ground allows (two tiles a side at most);
        // the stones cleared from it lie in a windrow along each edge.
        const ok=(x,z)=>x>=1&&z>=1&&x<=Wd-2&&z<=H-2&&(g[z][x]==='.'||g[z][x]==='U'),list=[...main].map(k=>k.split(',').map(Number));
        const dirOf=([x,z])=>{const v=path.has(x+','+(z-1))||path.has(x+','+(z+1)),h=path.has((x-1)+','+z)||path.has((x+1)+','+z);return v&&!h?'v':h&&!v?'h':'';};
        for(const d of ['v','h']){const run=list.filter(t=>dirOf(t)===d);if(!run.length)continue;
          for(const sg of [1,-1]){let K=0;
            for(const k of [1,2]){if(run.filter(([x,z])=>ok(d==='v'?x+sg*k:x,d==='v'?z:z+sg*k)).length>=run.length*.6)K=k;else break;}
            for(const [x,z] of run)for(let k=1;k<=K;k++){const xx=d==='v'?x+sg*k:x,zz=d==='v'?z:z+sg*k;if(ok(xx,zz))clear.set(xx+','+zz,k);else break;}
            edges.push({d,sg,K,run});}}
      }
      return plan={zone,s,path,main,busy,clear,edges,H,Wd};
    }
    // The ground of one tile of a road map. Returns true when it has been laid here.
    W.ground=(zone,x,z,ch,p)=>{
      const s=spec(zone);if(!s)return false;
      const P=survey(zone),key=x+','+z,on=P.path.has(key),earth=col(p.earth);
      if(!on&&!P.clear.has(key))return false;
      const spur=on&&!P.main.has(key);
      const tone=spur?mixc(earth,'#e9dcc0',.3):s.t==='cleared'?mixc(earth,'#efe2c4',on?.42:.3):s.t==='earth'?mixc(earth,'#7d6c54',.55):s.t==='trail'?mixc(earth,'#e9dcc0',.32):mixc(earth,'#b3a58a',.3);
      withMaterial(K_EARTH,()=>box(x,-.012,z,1.002,.025,1.002,hex(tone)));
      return true;
    };
    // Kerbs, paving, metalling, windrows, cairns and milestones of a road map.
    W.road=(zone,p)=>{
      const s=spec(zone);if(!s)return;
      const P=survey(zone),has=(x,z)=>P.main.has(x+','+z),tiles=[...P.main].map(k=>k.split(',').map(Number));
      const hw=m(s.w||0)/2,y0=.012,yt=.03;
      if(s.t==='strata'||s.t==='glareata'){
        const paved=s.t==='strata',stone=paved?'#b7ab97':'#a99c84',kerb=paved?'#c2b7a3':'#b3a791';
        for(const [x,z] of tiles){
          const N=has(x,z-1),S=has(x,z+1),E=has(x+1,z),Wt=has(x-1,z),v=N||S,h=E||Wt,both=v&&h;
          withMaterial(paved?K_FLAG:K_GRAVEL,()=>{
            if(v||!h)slab(x-hw,x+hw,y0,yt,z-(N?.5:both?hw:.5),z+(S?.5:both?hw:.5),stone,'b');
            if(h)slab(x-(Wt?.5:both?hw:.5),x+(E?.5:both?hw:.5),y0,yt,z-hw,z+hw,stone,'b');
          });
          // kerb stones along every open side
          withMaterial(K_ROCK,()=>{
            const run=(ax,fix,from,to,sgn)=>{for(let t=from,i=0;t<to-.01;i++){const len=(paved?.42:.3)+.12*hash(x*3.1+i,z*5.7+fix),e=Math.min(to,t+len);
              if(paved||hash(x+i*1.7,z+fix)>.3){const w=m(paved?.3:.22),hgt=yt+m(paved?.14:.08)*(.8+.4*hash(i,x+z)),a=fix+sgn*w*.1,b=fix+sgn*w;
                if(ax==='z')slab(Math.min(a,b),Math.max(a,b),y0,hgt,t+.01,e-.01,sh(kerb,.9+.2*hash(i,fix)),'b');else slab(t+.01,e-.01,y0,hgt,Math.min(a,b),Math.max(a,b),sh(kerb,.9+.2*hash(i,fix)),'b');}
              t=e;}};
            if(v||!h){const a=z-(N?.5:both?hw:.5),b=z+(S?.5:both?hw:.5);
              if(!Wt)run('z',x-hw,a,b,-1);else{run('z',x-hw,a,z-hw,-1);run('z',x-hw,z+hw,b,-1);}
              if(!E)run('z',x+hw,a,b,1);else{run('z',x+hw,a,z-hw,1);run('z',x+hw,z+hw,b,1);}}
            if(h){const a=x-(Wt?.5:both?hw:.5),b=x+(E?.5:both?hw:.5);
              if(!N)run('x',z-hw,a,b,-1);else{run('x',z-hw,a,x-hw,-1);run('x',z-hw,x+hw,b,-1);}
              if(!S)run('x',z+hw,a,b,1);else{run('x',z+hw,a,x-hw,1);run('x',z+hw,x+hw,b,1);}}
          });
        }
        // milestones: beside the road, where the ground is open
        let left=s.ms||0;
        for(const [x,z] of tiles){if(left<=0)break;if(z<2||z>P.H-3||x<2||x>P.Wd-3)continue;
          const v=has(x,z-1)||has(x,z+1),h=has(x-1,z)||has(x+1,z);if(v===h)continue;
          for(const sg of [1,-1]){const tx=v?x+sg*Math.ceil(hw+.4):x,tz=v?z:z+sg*Math.ceil(hw+.4);
            if(zone.grid[tz]?.[tx]!=='.'||P.busy.has(tx+','+tz)||P.busy.has((v?x+sg:x)+','+(v?z:z+sg)))continue;
            for(let k=0;k<left;k++){const off=hw+m(.75)+k*m(.25),al=(k-(left-1)/2)*m(1.15);milestone(v?x+sg*off:x+al,v?z+al:z+sg*off,1.9-.18*k,k);}
            left=0;break;}
        }
      }else if(s.t==='cleared'){
        // windrows of the stones cleared from the track, and cairns along both edges
        let n=0;
        for(const e of P.edges)for(const [x,z] of e.run){
          const ex=e.d==='v'?x+e.sg*(e.K+.5):x,ez=e.d==='v'?z:z+e.sg*(e.K+.5),ox=e.d==='v'?x+e.sg*e.K:x,oz=e.d==='v'?z:z+e.sg*e.K;
          const c=zone.grid[oz]?.[ox];if(e.K>0&&c!=='.'&&c!=='U')continue;
          const bx=e.d==='v'?x+e.sg*(e.K+1):x,bz=e.d==='v'?z:z+e.sg*(e.K+1),beyond=zone.grid[bz]?.[bx];
          if(beyond===undefined||isPath(beyond)||P.busy.has(bx+','+bz)&&e.K===0)continue;
          withMaterial(K_ROCK,()=>{for(let i=0;i<6;i++){const t=(i+.5)/6-.5+.05*(hash(x*7+i,z*3+e.sg)-.5),r=m(.08+.1*hash(i+x,z+e.sg*2)),j=(hash(i,x+z)-.5)*.14;
            lump(e.d==='v'?ex+j:ex+t,r*.5,e.d==='v'?ez+t:ez+j,r*1.25,r*.8,r,sh('#9a8b74',.8+.4*hash(i*2.3,x*z+e.sg)),i+x*5+z,5,3);}});
          if((n++)%3===1)cairn(e.d==='v'?ex+e.sg*.14:ex,e.d==='v'?ez:ez+e.sg*.14,n);
        }
      }
    };
    // A cairn of field stones, about 0.6 m across.
    function cairn(x,z,sd){
      withMaterial(K_ROCK,()=>{for(const [dx,dy,dz,r] of [[-.11,.07,-.06,.15],[.1,.07,-.08,.14],[0,.07,.11,.15],[.02,.2,0,.14],[-.03,.31,.02,.1]])
        lump(x+m(dx),m(dy),z+m(dz),m(r)*1.15,m(r)*.75,m(r),sh('#9c8e78',.8+.35*hash(sd,dx*9+dy)),sd+dx*7,6,3);});
    }
    // A milestone: a column on a square foot, cut from one block.
    function milestone(x,z,h,sd){
      withMaterial(K_MONO,()=>{const c=sh('#cdbfa4',.94+.1*hash(sd,2));
        slab(x-m(.3),x+m(.3),.0,m(.42),z-m(.3),z+m(.3),sh(c,.92),'b');
        const P=[];for(const [r,y] of [[.25,.42],[.245,.9],[.24,h-.06],[.21,h],[0,h]]){const row=[];for(let i=0;i<=12;i++){const a=i*TAU/12;row.push([x+m(Math.cos(a)*r),m(y),z+m(Math.sin(a)*r)]);}P.push(row);}
        surf(P,c,{out:p=>[p[0]-x,.2,p[2]-z]});});
    }
    return W;
  })();
/*mh-way-end*/
