/*mh-real*/
  // ---- Lifelike vessels, street furniture and trees for the 3D field (2026-12-08) --------------------------------
  // The street scenes were set with objects built of a few flat-sided cones and boxes. For the 3D engine
  // (window.__mh3dMesh) they are made here as turned, bent and woven shapes with their own normals: vessels thrown
  // on the wheel, coiled baskets, cloth that sags, ropes that hang, palms with pinnate fronds, trees with limbs and
  // leaves. The flat/2D renderer keeps its light models. Measures are in metres (mt() turns them into tiles).
  // Forms that follow a published type:
  // - Egyptian wine amphora AE 3 ("bitronconique"): long tapering body, ribbed neck, small ear handles, solid spike;
  //   Nile silt or Mareotic clay, reddish brown (Alexandria Amphora Study Centre; Roman Amphorae: a digital resource).
  //   The height used here, 0.86 m, lies within the complete examples (a late one measures 91 cm).
  // - Torpedo jar of Sasanian Mesopotamia: a handleless tube with a pointed base, lined with bitumen (about 1 m).
  // Everything else (storage and water jars, cooking pots, jugs, bowls, baskets, ovens, wells, stalls) gives the
  // general type of the period; sizes are estimates by eye, not measured from particular finds.
  const MR=(()=>{
    const M={zone:null},m=v=>v/1.85,TAU=Math.PI*2;
    const col=c=>typeof c==='string'?rgb(c):c;
    const shade=(c,k)=>{c=col(c);return [c[0]*k,c[1]*k,c[2]*k];};
    const hex=c=>typeof c==='string'?c:'#'+c.map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('');
    const mixc=(a,b,t)=>{a=col(a);b=col(b);return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];};
    const rng=seed=>{let s=(Math.floor(Math.abs(seed)*9973.1)^0x9e3779b9)>>>0||1;return ()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};};
    const hash=(a,b=0)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v);};
    const theme=()=>(M.zone&&M.zone.theme)||'';
    const isMeso=()=>/mesopotamia/.test(theme()),isEgypt=()=>/egypt|alexandria|redsea/.test(theme());
    // One triangle with a normal at each corner. The winding is set so that its front is the side the normals face.
    function tri(a,b,c,na,nb,nc,ca,cb,cc){
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
      const gx=uy*vz-uz*vy,gy=uz*vx-ux*vz,gz=ux*vy-uy*vx;
      if(gx*gx+gy*gy+gz*gz<1e-20)return;
      if(gx*(na[0]+nb[0]+nc[0])+gy*(na[1]+nb[1]+nc[1])+gz*(na[2]+nb[2]+nc[2])<0){let t=b;b=c;c=t;t=nb;nb=nc;nc=t;t=cb;cb=cc;cc=t;}
      triangles.push(a[0],a[1],a[2],na[0],na[1],na[2],ca[0],ca[1],ca[2],material,b[0],b[1],b[2],nb[0],nb[1],nb[2],cb[0],cb[1],cb[2],material,c[0],c[1],c[2],nc[0],nc[1],nc[2],cc[0],cc[1],cc[2],material);
    }
    const flat=(a,b,c,color,up)=>{ // a flat triangle; `up` chooses the side when given
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
      let n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];const L=Math.hypot(n[0],n[1],n[2])||1;n=[n[0]/L,n[1]/L,n[2]/L];
      if(up&&n[0]*up[0]+n[1]*up[1]+n[2]*up[2]<0)n=[-n[0],-n[1],-n[2]];
      const k=col(color);tri(a,b,c,n,n,n,k,k,k);
    };
    // Move, turn and tilt everything made since `start` about the point (x, y, z): tilt by `roll` towards the heading `yaw`.
    function xf(start,o){
      const cy=Math.cos(o.yaw||0),sy=Math.sin(o.yaw||0),cr=Math.cos(o.roll||0),sr=Math.sin(o.roll||0),s=o.s||1,ox=o.x||0,oy=o.y||0,oz=o.z||0;
      const R=(x,y,z)=>{const x1=x*cr-y*sr,y1=x*sr+y*cr;return [x1*cy+z*sy,y1,-x1*sy+z*cy];};
      for(let i=start;i<triangles.length;i+=10){
        const p=R((triangles[i]-ox)*s,(triangles[i+1]-oy)*s,(triangles[i+2]-oz)*s),n=R(triangles[i+3],triangles[i+4],triangles[i+5]);
        triangles[i]=ox+p[0]+(o.dx||0);triangles[i+1]=oy+p[1]+(o.dy||0);triangles[i+2]=oz+p[2]+(o.dz||0);triangles[i+3]=n[0];triangles[i+4]=n[1];triangles[i+5]=n[2];
      }
    }
    // A shape turned about a vertical axis. prof: [radius, height] from the foot upwards (it may run back down an inside).
    // color: a colour or (segment, height, side) => colour. Edges sharper than about 55 degrees stay edges.
    function turn(cx,cy,cz,prof,color,o={}){
      const n=o.n||18,sx=o.sx||1,sz=o.sz||1,wob=o.wob||0,ph=o.phase||0,K=prof.length,i0=o.i0||0,i1=o.i1??n,sn=[];
      for(let k=0;k<K-1;k++){const dr=prof[k+1][0]-prof[k][0],dy=prof[k+1][1]-prof[k][1],L=Math.hypot(dr,dy)||1;sn.push([dy/L,-dr/L]);}
      const vn=(k,side)=>{const a=sn[Math.max(0,k-1)],b=sn[Math.min(K-2,k)];if(a[0]*b[0]+a[1]*b[1]>.55){const L=Math.hypot(a[0]+b[0],a[1]+b[1])||1;return [(a[0]+b[0])/L,(a[1]+b[1])/L];}return sn[side];};
      const pt=(k,i)=>{const th=ph+i*TAU/n,w=1+wob*(Math.sin(th*2+k*1.7+ph*5)+.6*Math.sin(th*3-k*.9+ph*3)),r=prof[k][0]*w;return [cx+Math.cos(th)*r*sx,cy+prof[k][1],cz+Math.sin(th)*r*sz];};
      const nr=(q,i)=>{const th=ph+i*TAU/n,x=Math.cos(th)*q[0]/sx,z=Math.sin(th)*q[0]/sz,L=Math.hypot(x,q[1],z)||1;return [x/L,q[1]/L,z/L];};
      for(let k=0;k<K-1;k++){
        const n0=vn(k,k),n1=vn(k+1,k),ym=(prof[k][1]+prof[k+1][1])/2,fixed=typeof color!=='function'?col(color):null;
        for(let i=i0;i<i1;i++){
          const c=fixed||col(color(k,ym,i)),a=pt(k,i),b=pt(k,i+1),d=pt(k+1,i),e=pt(k+1,i+1),na=nr(n0,i),nb=nr(n0,i+1),nd=nr(n1,i),ne=nr(n1,i+1);
          tri(a,b,e,na,nb,ne,c,c,c);tri(a,e,d,na,ne,nd,c,c,c);
        }
      }
    }
    // A round rod along a path. rad: one radius or one per point; color: a colour or point => colour.
    function tube(pts,rad,color,o={}){
      const n=o.n||7,K=pts.length,R=k=>typeof rad==='number'?rad:rad[Math.min(k,rad.length-1)],rings=[],norms=[],tans=[];let prev=null;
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
      if(o.cap!==false)for(const [k,sg] of [[0,-1],[K-1,1]]){const t=tans[k].map(v=>v*sg),c=shade(C(k),o.capShade||.8);for(let i=1;i<n-1;i++)tri(rings[k][0],rings[k][i],rings[k][i+1],t,t,t,c,c,c);}
    }
    // An egg: radii rx, ry, rz; `lump` makes it uneven (a sack, a heap, a loaf); lat0/lat1 cut it (0 = equator, 1 = top).
    function ball(cx,cy,cz,rx,ry,rz,color,o={}){
      const n=o.n||10,rows=o.rows||6,l0=(o.lat0??-1)*Math.PI/2,l1=(o.lat1??1)*Math.PI/2,lump=o.lump||0,sd=o.seed||0,P=[],N=[];
      for(let j=0;j<=rows;j++){const la=l0+(l1-l0)*j/rows,cl=Math.cos(la),sl=Math.sin(la),rp=[],rn=[];
        for(let i=0;i<n;i++){const th=i*TAU/n,k=1+lump*(Math.sin(th*3+la*4+sd)+Math.sin(th*5-la*3+sd*2.3))*.5,x=Math.cos(th)*cl,z=Math.sin(th)*cl;
          rp.push([cx+x*rx*k,cy+sl*ry*k,cz+z*rz*k]);const nx=x/rx,ny=sl/ry,nz=z/rz,L=Math.hypot(nx,ny,nz)||1;rn.push([nx/L,ny/L,nz/L]);}
        P.push(rp);N.push(rn);}
      const C=(j,i)=>col(typeof color==='function'?color(j/rows,i):color);
      for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const k=(i+1)%n,c=C(j,i);tri(P[j][i],P[j][k],P[j+1][k],N[j][i],N[j][k],N[j+1][k],c,c,c);tri(P[j][i],P[j+1][k],P[j+1][i],N[j][i],N[j+1][k],N[j+1][i],c,c,c);}
    }
    // A sheet through a grid of points P[row][col], seen from both sides: cloth, matting, a sail.
    function sheet(P,color,o={}){
      const J=P.length,I=P[0].length,N=[];
      for(let j=0;j<J;j++){N.push([]);for(let i=0;i<I;i++){
        const a=P[j][Math.max(0,i-1)],b=P[j][Math.min(I-1,i+1)],c=P[Math.max(0,j-1)][i],d=P[Math.min(J-1,j+1)][i];
        const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-c[0],vy=d[1]-c[1],vz=d[2]-c[2];let n=[vy*uz-vz*uy,vz*ux-vx*uz,vx*uy-vy*ux];const L=Math.hypot(n[0],n[1],n[2])||1;N[j].push([n[0]/L,n[1]/L,n[2]/L]);}}
      const C=(j,i)=>col(typeof color==='function'?color(j,i):color),neg=v=>[-v[0],-v[1],-v[2]];
      for(let j=0;j<J-1;j++)for(let i=0;i<I-1;i++){
        const c=C(j,i),a=P[j][i],b=P[j][i+1],d=P[j+1][i],e=P[j+1][i+1],na=N[j][i],nb=N[j][i+1],nd=N[j+1][i],ne=N[j+1][i+1];
        tri(a,b,e,na,nb,ne,c,c,c);tri(a,e,d,na,ne,nd,c,c,c);
        if(!o.one){const k=o.back?col(o.back):shade(c,.86);tri(a,b,e,neg(na),neg(nb),neg(ne),k,k,k);tri(a,e,d,neg(na),neg(ne),neg(nd),k,k,k);}
      }
    }
    // Surfaces of the engine's wall shader. Never use 7 (earth) or 2 (paving) for objects here: the engine takes level
    // faces of those two kinds for the ground and raises the terrain to them.
    const K_CLAY=20,K_CLOTH=21,K_FIBRE=22,K_PALM=23,K_BARK=24;
    // ---- Vessels ---------------------------------------------------------------------------------------------------
    // prof: outer profile [radius, height] in metres. mouth: how far one sees into it. handles: [fromHeight, toHeight,
    // reach, thickness]. ribs: [from, to] heights between which the wall is ribbed. inside: colour of the inside.
    const POTS={
      jar:{prof:[[.075,0],[.1,.02],[.165,.12],[.2,.24],[.195,.34],[.15,.43],[.095,.485],[.085,.52],[.1,.545],[.105,.55]],mouth:.1},
      water:{prof:[[.03,0],[.1,.04],[.17,.13],[.2,.26],[.19,.38],[.14,.47],[.08,.52],[.075,.57],[.095,.6]],mouth:.1,stand:true},
      amphoraAE3:{prof:[[.012,0],[.02,.05],[.03,.09],[.07,.2],[.105,.36],[.115,.5],[.105,.6],[.075,.67],[.052,.71],[.045,.725],[.049,.74],[.045,.755],[.049,.77],[.045,.785],[.048,.8],[.05,.835],[.062,.85],[.062,.86]],mouth:.07,handles:[[.8,.69,.04,.009]],lean:true},
      amphora:{prof:[[.02,0],[.035,.06],[.09,.18],[.15,.35],[.16,.5],[.13,.62],[.07,.69],[.05,.73],[.048,.82],[.06,.85],[.065,.86]],mouth:.07,handles:[[.82,.6,.07,.014]],lean:true},
      torpedo:{prof:[[.012,0],[.04,.06],[.08,.2],[.1,.4],[.1,.75],[.095,.88],[.07,.95],[.055,.975],[.063,.99],[.066,1]],mouth:.05,inside:'#15120f',lean:true},
      cookpot:{prof:[[.05,0],[.12,.03],[.15,.09],[.14,.16],[.11,.195],[.115,.212],[.125,.22]],mouth:.12,handles:[[.21,.13,.03,.009]],soot:true},
      jug:{prof:[[.045,0],[.05,.01],[.09,.07],[.1,.13],[.08,.2],[.04,.24],[.035,.28],[.048,.3]],mouth:.04,handles:[[.29,.15,.05,.009]],one:true},
      bowl:{prof:[[.05,0],[.055,.012],[.11,.05],[.14,.085]],inner:[[.132,.082],[.1,.045],[0,.028]]},
      dish:{prof:[[.07,0],[.075,.01],[.15,.03],[.165,.045]],inner:[[.158,.043],[.12,.026],[0,.02]]}
    };
    function vessel(x,y,z,kind,clay,o={}){
      const sh=POTS[kind],s=o.s||1,st=triangles.length,c=col(clay),K=sh.prof.length,rim=sh.prof[K-1],H=rim[1],ph=o.phase??hash(x,z)*TAU;
      const inner=sh.inner||[[rim[0]-.012,H-.004],[Math.max(.012,rim[0]-.022),H-(sh.mouth||.06)],[0,H-(sh.mouth||.06)]];
      const prof=sh.prof.concat(inner).map(([r,h])=>[m(r)*s,m(h)*s]),glazed=c[1]>c[0],dark=sh.inside?col(sh.inside):shade(c,sh.inner?.8:.25);
      withMaterial(glazed?0:K_CLAY,()=>{
        turn(x,y,z,prof,(k,hy)=>{if(k>=K)return dark;const t=hy/(m(H)*s);return shade(c,sh.soot||o.soot?.5+.5*Math.min(1,t*1.7):.88+.14*t);},{n:o.n||(rim[0]*s>.09?18:12),wob:o.wob??(glazed?0:.014),phase:ph});
        for(const [h0,h1,reach,th] of sh.handles||[]){
          const rAt=h=>{for(let k=1;k<K;k++)if(sh.prof[k][1]>=h){const a=sh.prof[k-1],b=sh.prof[k],t=(h-a[1])/((b[1]-a[1])||1);return a[0]+(b[0]-a[0])*t;}return rim[0];};
          for(let side=0;side<(sh.one?1:2);side++){const a=ph+side*Math.PI,ca=Math.cos(a),sa=Math.sin(a),r0=rAt(h0)-.004,r1=rAt(h1)-.004,pts=[];
            for(let i=0;i<=6;i++){const t=i/6,rr=(1-t)*(1-t)*r0+2*t*(1-t)*(Math.max(r0,r1)+reach*1.6)+t*t*r1,hh=(1-t)*(1-t)*h0+2*t*(1-t)*(h0+(h1-h0)*.25+.01)+t*t*h1;pts.push([x+ca*m(rr)*s,y+m(hh)*s,z+sa*m(rr)*s]);}
            tube(pts,m(th)*s,shade(c,.95),{n:6,flat:1.5,cap:false});}
        }
      });
      if(sh.stand&&!o.noStand)withMaterial(K_CLAY,()=>turn(x,y,z,[[.12,0],[.135,.03],[.125,.065],[.1,.07],[.09,.03]].map(([r,h])=>[m(r)*s,m(h)*s]),shade(c,.8),{n:14}));
      if(o.lift)xf(st,{dy:o.lift});
      if(o.tilt)xf(st,{x,y,z,roll:-o.tilt,yaw:o.yaw||0});
      return m(H)*s;
    }
    // A jar of the old model: size 1 was a vessel of 0.55 m. The form follows the size, the place and the country.
    M.jar=(x,y,z,size,clay)=>{
      const h=hash(x*1.37+size,z*2.11),g=hash(z*5.3,x*.77),onGround=y<.06;
      if(size>=1.4){ // transport jars lean, their spikes pushed into the earth
        const kind=isMeso()?'torpedo':isEgypt()?'amphoraAE3':'amphora',s=size*.555/(kind==='torpedo'?1:.86)*.98;
        if(onGround)withMaterial(K_CLAY,()=>ball(x,y,z,m(.16),m(.05),m(.16),'#a8946f',{lat0:0,n:10,rows:3,lump:.08,seed:h*9}));
        vessel(x,y+(onGround?-m(.03):0),z,kind,isMeso()?'#bfae8b':clay,{s,tilt:.12+.14*h,yaw:g*TAU});return;
      }
      if(size>=.95){vessel(x,y,z,h>.62&&onGround?'water':'jar',clay,{s:size*(h>.62&&onGround?.92:1)});return;}
      if(size>=.6){const kind=h<.34?'jug':h<.67?'cookpot':'jar';vessel(x,y,z,kind,clay,{s:kind==='jar'?size:kind==='jug'?size*1.5:size*1.7});return;}
      const kind=h<.3?'bowl':h<.55?'jug':h<.8?'cookpot':'jar';vessel(x,y,z,kind,clay,{s:kind==='jar'?size:kind==='bowl'?size*1.6+.3:size*1.5+.2,n:12});
    };
    M.vessel=vessel;
    // A coiled basket of palm fibre; `fill` is what lies in it: [colour, heap height in m, lumpiness].
    function basket(x,y,z,s,o={}){
      const r0=o.r0||.15,r1=o.r1||.2,H=o.h||.22,coils=o.coils||8,prof=[],c=col(o.color||'#b39a68');
      for(let i=0;i<coils;i++){const t=i/coils,r=r0+(r1-r0)*t;prof.push([r,t*H],[r+.008,(t+.5/coils)*H]);}
      prof.push([r1,H],[r1+.006,H+.008],[r1-.012,H+.004],[r1-.02,H-.03],[0,H-.03]);
      withMaterial(K_FIBRE,()=>{
        turn(x,y,z,prof.map(([r,h])=>[m(r)*s,m(h)*s]),(k,hy,i)=>k>=coils*2+2?shade(c,.45):shade(c,(k%4<2?1:.9)*(o.stripe&&Math.floor(k/2)%3===1?.72:1)),{n:16,wob:.02,phase:hash(x,z)*6});
        if(o.handles)for(const a of [0,Math.PI]){const pts=[];for(let i=0;i<=6;i++){const t=i/6,an=a+(t-.5)*.7;pts.push([x+Math.cos(an)*m(r1+.004)*s,y+m(H+Math.sin(t*Math.PI)*.07)*s,z+Math.sin(an)*m(r1+.004)*s]);}tube(pts,m(.008)*s,shade(c,.85),{n:4,cap:false});}
      });
      if(o.fill){const [fc,fh,fl]=o.fill;withMaterial(o.fillKind??K_CLAY,()=>ball(x,y+m(H-.035)*s,z,m(r1-.018)*s,m(fh)*s,m(r1-.018)*s,fc,{lat0:0,n:12,rows:3,lump:fl||.05,seed:x*7+z}));}
    }
    M.basket=basket;
    const sack=(x,y,z,s,c='#b39f78',seed=0)=>withMaterial(K_CLOTH,()=>{ball(x,y+m(.2)*s,z,m(.19)*s,m(.22)*s,m(.16)*s,c,{n:10,rows:6,lump:.07,seed});turn(x,y+m(.38)*s,z,[[.05,0],[.03,.04],[.06,.1],[.05,.11],[0,.1]].map(([r,h])=>[m(r)*s,m(h)*s]),shade(c,.92),{n:8,wob:.06});});
    const loaf=(x,y,z,s=1,seed=0)=>withMaterial(K_CLAY,()=>ball(x,y+m(.02)*s,z,m(.1)*s,m(.022)*s,m(.1)*s,(t,i)=>shade('#c59c62',.85+.25*t),{n:10,rows:4,lump:.03,seed}));
    // A bread oven of clay (tannur): a beehive with an open top and a stoke hole at the foot, sooted where the smoke goes.
    M.oven=(x,z,s=1,y=.01)=>{
      const c=col('#a8825e'),prof=[[.36,0],[.385,.08],[.375,.42],[.3,.6],[.19,.7],[.165,.725],[.145,.715],[.15,.5],[0,.5]].map(([r,h])=>[m(r)*s,m(h)*s]),n=20;
      withMaterial(K_CLAY,()=>{
        turn(x,y,z,prof,(k,hy,i)=>{if(k>=6)return shade(c,.16);const front=Math.abs(i-n/4)<2.2,t=hy/(m(.72)*s);return shade(c,(.82+.14*t)*(k>=4?.5:1)*(front&&t<.55?.62:1));},{n,wob:.012});
        // the stoke hole and the ash raked out of it
        const a0=TAU/4-.34,a1=TAU/4+.34,R=m(.39)*s;for(let i=0;i<6;i++){const a=a0+(a1-a0)*i/6,b=a0+(a1-a0)*(i+1)/6,ha=m(.2*Math.sin((i/6)*Math.PI)**.6+.02)*s,hb=m(.2*Math.sin(((i+1)/6)*Math.PI)**.6+.02)*s;
          const p=[x+Math.cos(a)*R,y+m(.01),z+Math.sin(a)*R],q=[x+Math.cos(b)*R,y+m(.01),z+Math.sin(b)*R];flat(p,q,[q[0],y+hb,q[2]],'#1b1612',[0,0,1]);flat(p,[q[0],y+hb,q[2]],[p[0],y+ha,p[2]],'#1b1612',[0,0,1]);}
      });
      withMaterial(K_CLAY,()=>ball(x+m(.05)*s,y,z+m(.55)*s,m(.22)*s,m(.05)*s,m(.16)*s,'#77706a',{lat0:0,n:10,rows:3,lump:.12,seed:x}));
    };
    // A well: a ring of stones about the shaft, two forked posts, a beam, the rope and a leather bucket.
    M.well=(x,z,s=1,stone='#b3a184',y=.01)=>{
      withMaterial(4,()=>turn(x,y,z,[[.68,0],[.7,.08],[.66,.52],[.6,.6],[.5,.6],[.46,.56],[.45,.2],[0,.2]].map(([r,h])=>[m(r)*s,m(h)*s]),(k,hy,i)=>k>=6?'#1d2a28':shade(stone,.86+.2*hash(i,k)),{n:18,wob:.02}));
      withMaterial(K_BARK,()=>{for(const sd of [-1,1]){const bx=x+sd*m(.78)*s;tube([[bx,y,z],[bx+sd*m(.02)*s,y+m(.9)*s,z+m(.02)*s],[bx-sd*m(.01)*s,y+m(1.75)*s,z]],[m(.06)*s,m(.05)*s,m(.045)*s],'#6e5a42',{n:7});
          tube([[bx-sd*m(.01)*s,y+m(1.72)*s,z],[bx-sd*m(.01)*s,y+m(1.95)*s,z+m(.1)*s]],m(.03)*s,'#6e5a42',{n:5});tube([[bx-sd*m(.01)*s,y+m(1.72)*s,z],[bx-sd*m(.01)*s,y+m(1.95)*s,z-m(.1)*s]],m(.03)*s,'#6e5a42',{n:5});}
        tube([[x-m(.92)*s,y+m(1.8)*s,z],[x,y+m(1.83)*s,z],[x+m(.92)*s,y+m(1.8)*s,z]],m(.045)*s,'#77634a',{n:7});});
      withMaterial(K_FIBRE,()=>{const pts=[];for(let i=0;i<=8;i++){const t=i/8;pts.push([x+m(.1)*s+m(.34)*s*t*t,y+m(1.83-1.1*t)*s,z+m(.05*Math.sin(t*3))*s]);}tube(pts,m(.012)*s,'#a89468',{n:4,cap:false});
        for(let i=0;i<5;i++){const a0=i*1.3;const ring=[];for(let j=0;j<=8;j++){const a=a0+j*TAU/8;ring.push([x+m(.1)*s+Math.cos(a)*m(.05)*s,y+m(1.83)*s+Math.sin(a)*m(.05)*s,z+m(-.06+i*.03)*s]);}tube(ring,m(.012)*s,'#a89468',{n:4,cap:false});}});
      withMaterial(K_CLOTH,()=>turn(x+m(.44)*s,y+m(.6)*s,z,[[.09,0],[.11,.02],[.125,.2],[.13,.22],[.118,.215],[.105,.05],[0,.05]].map(([r,h])=>[m(r)*s,m(h)*s]),(k)=>k>=4?'#2e241b':'#5f4633',{n:12,wob:.03}));
    };
    // A coil of rope.
    M.rope=(x,z,s=1,y=.02)=>withMaterial(K_FIBRE,()=>{for(let c=0;c<5;c++){const R=m(.36-c*.055)*s,pts=[];for(let j=0;j<=14;j++){const a=j*TAU/14+c;pts.push([x+Math.cos(a)*R,y+m(.025+c*.028)*s,z+Math.sin(a)*R]);}tube(pts,m(.022)*s,k=>k%2?'#a3946e':'#96865f',{n:5,cap:false});}});
    // A reed mat lying on the ground, one corner curled.
    M.mat=(x,z,w,d,y=.022,c='#ad976b')=>withMaterial(K_FIBRE,()=>{const P=[];for(let j=0;j<=10;j++){P.push([]);for(let i=0;i<=8;i++){const u=i/8-.5,v=j/10-.5,curl=Math.max(0,u+v-.62);P[j].push([x+u*w,y+.003*Math.sin(u*17+v*5)+curl*curl*.28,z+v*d]);}}
      sheet(P,(j,i)=>shade(c,j%2?1.06:.84));});
    // A length of cloth hanging from a line or a pole: (x0..x1 along the line, top y, length), with folds.
    const hung=(x0,z0,x1,z1,top,len,c,seed=0)=>withMaterial(K_CLOTH,()=>{const P=[],dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz)||1,nx=-dz/L,nz=dx/L;
      for(let j=0;j<=7;j++){P.push([]);const v=j/7;for(let i=0;i<=8;i++){const u=i/8,f=Math.sin(u*9+seed)*.014*(.3+v)+Math.sin(u*4+seed*2)*.012*v;P[j].push([x0+dx*u+nx*f,top-len*v*(1+.03*Math.sin(u*7+seed)),z0+dz*u+nz*f]);}}
      sheet(P,c);});
    // An awning: cloth from a high edge to a low one, sagging between; stripes along its width.
    const awning=(xa,xb,za,zb,ya,yb,c1,c2,stripes=6)=>withMaterial(K_CLOTH,()=>{const P=[],I=stripes*2,J=6;for(let j=0;j<=J;j++){P.push([]);const v=j/J;for(let i=0;i<=I;i++){const u=i/I,sag=m(.09)*Math.sin(v*Math.PI)*(.55+.45*Math.sin(u*Math.PI))+m(.03)*Math.sin(u*Math.PI)*v;P[j].push([xa+(xb-xa)*u,ya+(yb-ya)*v-sag,za+(zb-za)*v]);}}
      sheet(P,(j,i)=>Math.floor(i/2)%2?c1:c2);});
    const pole=(x,z,h,r=.03,y=0,lean=0,c='#6b5236')=>withMaterial(K_BARK,()=>tube([[x,y,z],[x+lean*.4,y+h*.5,z+lean*.2],[x+lean,y+h,z]],[m(r),m(r*.9),m(r*.8)],c,{n:6}));
    M.pole=pole;M.awning=awning;M.hung=hung;M.sack=sack;M.loaf=loaf;
    // A market stall: four poles, a striped awning, a table on trestles and its goods.
    M.stall=(x,z,w,d,tone,goods,seed=0)=>{
      const top=m(2.15),low=m(1.8),ty=m(.78),r=rng(seed+x*3.3+z*5.1);
      for(const sx of [-1,1])for(const sz of [-1,1])pole(x+sx*w*.47,z+sz*d*.5,sz<0?top:low,.028,0,(r()-.5)*.02);
      awning(x-w*.56,x+w*.56,z-d*.62,z+d*.7,top+m(.02),low-m(.04),tone,'#e3d6b6',6);
      withMaterial(5,()=>{box(x,ty,z,w,m(.045),d*.82,'#7a6448');for(let i=0;i<3;i++)box(x-w*.5+(i+.5)*w/3,ty+m(.045),z,w/3-.006,.002,d*.82,i%2?'#806a4c':'#74603f');
        for(const sx of [-1,1])for(const sz of [-1,1])box(x+sx*w*.4,0,z+sz*d*.3,m(.06),ty,m(.06),'#6b5236');box(x,ty*.35,z-d*.3,w*.8,m(.05),m(.04),'#6b5236');});
      const gy=ty+m(.047);
      if(goods===0){ // fruit, pulses and bread in baskets
        const fills=[['#5b2f1c',.07,.1],['#c79a3e',.05,.03],['#a5542e',.05,.03],['#7d6a3c',.06,.08],['#d8c9a0',.05,.02]];
        for(let i=0;i<4;i++)basket(x-w*.36+i*w*.24,gy,z-d*.05+(i%2?.03:-.03),.62+.12*r(),{fill:fills[(i+Math.floor(r()*5))%5],h:.13,r0:.14,r1:.19,coils:5});
        for(let i=0;i<3;i++)loaf(x-w*.3+i*.07,gy+i*m(.03),z+d*.28,.9,i);
      }else if(goods===1){ // the potter's wares
        const kinds=['jug','bowl','cookpot','jug','dish','bowl'];for(let i=0;i<6;i++)vessel(x-w*.4+i*w*.16,gy,z+(i%2?.06:-.06),kinds[i],['#a06a48','#b0764f','#8d5c40','#b98a62'][i%4],{s:.85+.3*r(),n:12});
        vessel(x-w*.62,0,z+d*.1,'jar',['#9b6746','#a9744e'][Math.floor(r()*2)],{s:.95});
      }else{ // cloth in folded lengths, one piece hung out
        const cs=['#a8483a','#d8c9a4','#56707a','#8a6d3a','#7d3b32','#c7a46c','#3f5b6e'];
        for(let i=0;i<4;i++){const n=2+Math.floor(r()*3);for(let k=0;k<n;k++)withMaterial(K_CLOTH,()=>ball(x-w*.36+i*w*.24,gy+m(.022+k*.04),z+(r()-.5)*.03,m(.15),m(.024),m(.21),cs[(i*2+k+Math.floor(seed))%7],{n:8,rows:4,lump:.03,seed:i+k}));}
        hung(x-w*.5,z+d*.71,x-w*.05,z+d*.71,low-m(.05),m(.75),cs[(Math.floor(seed)+3)%7],seed);
      }
      sack(x+w*.6,0,z-d*.1,.9,'#b39f78',seed);
    };
    // Washing on a line between two poles.
    M.washing=(x,z,w,cols,seed=0)=>{
      const h=m(1.9);pole(x-w/2,z,h,.022,0,-.012);pole(x+w/2,z,h,.022,0,.012);
      const line=u=>[x-w/2+w*u,h-m(.04)-m(.1)*Math.sin(u*Math.PI),z];
      withMaterial(K_FIBRE,()=>tube(Array.from({length:11},(_,i)=>line(i/10)),m(.007),'#8a7a58',{n:4,cap:false}));
      for(let i=0;i<3;i++){const u0=.1+i*.29,u1=u0+.2+.04*hash(seed,i),a=line(u0),b=line(u1);hung(a[0],z,b[0],z,Math.min(a[1],b[1])+m(.01),m(.55+.5*hash(i,seed)),cols[i%cols.length],seed+i*2.1);}
    };
    // ---- Trees -----------------------------------------------------------------------------------------------------
    // Date palm: a ringed trunk under the scars of old leaf bases, a crown of pinnate fronds from upright young ones to
    // hanging old ones, and bunches of dates. H is the height of the trunk in tiles.
    M.palm=(x,z,H,seed=0)=>{
      const r=rng(seed*13.7+x*3.1+z*7.7),lean=(r()-.5)*.9,dir=r()*TAU,bx=Math.cos(dir),bz=Math.sin(dir),K=16,pts=[],rad=[];
      for(let k=0;k<=K;k++){const t=k/K,off=lean*H*.14*t*t;pts.push([x+bx*off,H*t,z+bz*off]);rad.push(m(.19)*(1.18-.3*t+(k===0?.3:k===1?.1:0)+(t>.82?(t-.82)*1.6:0))*(1+.035*Math.sin(k*2.3+seed)));}
      withMaterial(K_PALM,()=>tube(pts,rad,k=>shade('#84705a',.86+.2*hash(k,seed)),{n:10,cap:false}));
      const top=pts[K],cx=top[0],cz=top[2],cy=top[1]+m(.25),nf=28+Math.floor(r()*8);
      withMaterial(8,()=>{
        ball(cx,cy-m(.05),cz,m(.3),m(.42),m(.3),'#7c7350',{n:8,rows:4,lump:.08,seed});
        for(let i=0;i<nf+5;i++){
          const dead=i>=nf,tier=dead?1.15+.1*r():Math.pow(i/nf,.9),az=i*2.39996+r()*.4,el=1.38-1.85*tier+(r()-.5)*.16,L=m(dead?2.3+r()*.6:(2.7+1.2*r())*(.7+.3*Math.sin(Math.min(1,tier)*Math.PI*.9+.2)));
          const g=dead?['#a08f63','#8f7d55'][i%2]:tier<.2?'#8a9c5d':['#63784a','#6d8250','#586e45','#738856'][i%4],ca=Math.cos(az),sa=Math.sin(az),S=11,bend=(dead?.5:.55+1.05*tier)/S,st=[];
          let px=cx+ca*m(.12),py=cy+m(.1),pz=cz+sa*m(.12),th=el;
          for(let s=0;s<=S;s++){st.push([px,py,pz,th]);th-=bend*(.5+1.2*s/S);const step=L/S;px+=ca*Math.cos(th)*step;pz+=sa*Math.cos(th)*step;py+=Math.sin(th)*step;}
          tube(st.map(q=>[q[0],q[1],q[2]]),st.map((q,s)=>m(.03)*(1-.75*s/S)),shade(g,.8),{n:3,cap:false});
          for(let s=1;s<=S;s++)for(let h2=0;h2<2;h2++){ // two leaflets on each side between the stations
            const t=(s-1+(h2+.5)/2)/S,a=st[s-1],b=st[s],u=(h2+.5)/2,q=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u],thq=a[3]+(b[3]-a[3])*u;
            if(t<.1)continue;const ll=m(.5)*(.35+.75*Math.sin(Math.pow(t,.75)*Math.PI))*(dead?.8:1),fw=[ca*Math.cos(thq),Math.sin(thq),sa*Math.cos(thq)],hw=L/S*.22;
            for(const sd of [-1,1]){const lift=dead?-.55:.42-.5*tier-.25*t,ox=-sa*sd,oz=ca*sd,tip=[q[0]+(ox*.86+fw[0]*.5)*ll,q[1]+(lift+fw[1]*.5)*ll,q[2]+(oz*.86+fw[2]*.5)*ll];
              flat([q[0]-fw[0]*hw,q[1]-fw[1]*hw,q[2]-fw[2]*hw],[q[0]+fw[0]*hw,q[1]+fw[1]*hw,q[2]+fw[2]*hw],tip,shade(g,.86+.28*hash(s+i*7,sd+h2)),[0,1,0]);}
          }
        }
        // bunches of dates on arching stalks
        for(let i=0,nb=2+Math.floor(r()*4);i<nb;i++){const az=r()*TAU,ca=Math.cos(az),sa=Math.sin(az),pts2=[];for(let s=0;s<=5;s++){const t=s/5;pts2.push([cx+ca*m(.15+.55*t),cy-m(.1)+m(.3*t-.75*t*t),cz+sa*m(.15+.55*t)]);}
          tube(pts2,m(.018),'#c79a3e',{n:4,cap:false});const e=pts2[5];ball(e[0],e[1]-m(.2),e[2],m(.13),m(.24),m(.13),i%2?'#8a4a23':'#b9812c',{n:7,rows:5,lump:.16,seed:i});}
      });
    };
    // Broad-leaved and fine-leaved trees: a trunk, limbs, and leaf sprays set about the ends of the limbs.
    const TREES={/*mh-regional-trees*/
      cypress:{spire:1,trunk:.5,girth:.2,spread:1.3,rise:7.5,leaf:['#2f4a30','#375236','#2a422c','#3d5a3a'],card:.2,n:800,bark:'#6a5a4a'},
      poplar:{spire:1,trunk:1.7,girth:.2,spread:2.3,rise:6.2,leaf:['#8a9a5c','#9aa86a','#7d9052'],card:.17,n:700,bark:'#b9b3a2'},
      juniper:{spire:2,trunk:.8,girth:.22,spread:2.8,rise:4.6,leaf:['#44583a','#4d6140','#3c5034'],card:.19,n:760,bark:'#7a6a58'},
      cedar:{spire:3,trunk:1.4,girth:.3,spread:4.8,rise:6.6,leaf:['#3a5238','#44603f','#324a34'],card:.2,n:900,bark:'#6a584a'},
      stonepine:{trunk:4.4,girth:.24,spread:3.6,rise:1.3,leaf:['#3f5a34','#4a663a','#375030'],card:.15,n:900,bark:'#8a5f48',limbs:6,flatTop:1},
      pine:{trunk:2.8,girth:.2,spread:2.6,rise:2.6,leaf:['#4a6238','#55703f','#40583a'],card:.14,n:820,bark:'#7a5c48',limbs:5},
      oak:{trunk:1.8,girth:.3,spread:3.2,rise:2.6,leaf:['#48623a','#547040','#3f5834','#5d7846'],card:.15,n:900,bark:'#5e5346',limbs:6},
      plane:{trunk:3.0,girth:.34,spread:4.2,rise:4.0,leaf:['#6f8f4a','#7d9a52','#628244'],card:.2,n:1000,bark:'#b3ab98',limbs:6},
      fig:{trunk:2.2,girth:.4,spread:4.4,rise:3.4,leaf:['#4f6b3a','#5f7a46','#6b8650','#44603a'],card:.17,n:1000,bark:'#8a7a63',limbs:7},
      fruit:{trunk:1.1,girth:.14,spread:2.0,rise:1.8,leaf:['#5f8040','#6d8c48','#587a3c'],card:.12,n:600,bark:'#6c5a48',limbs:5},
/*mh-regional-trees-end*/
      sycamore:{trunk:2.0,girth:.24,spread:3.0,rise:3.0,leaf:['#4f6b3a','#5f7a46','#6b8650','#44603a'],card:.15,n:900,bark:'#8a7a63',limbs:6},
      olive:{trunk:1.3,girth:.2,spread:2.1,rise:2.4,leaf:['#7d8a63','#8a9670','#a3ad8a','#6c7a56'],card:.11,n:820,bark:'#6f6656',limbs:5,twist:1},
      tamarisk:{trunk:1.1,girth:.13,spread:1.7,rise:3.0,leaf:['#7b8460','#8a936d','#6d7755','#96a07c'],card:.18,n:600,bark:'#6a5a44',limbs:5,weep:1},
      acacia:{trunk:2.1,girth:.18,spread:3.2,rise:1.5,leaf:['#66784a','#73844f','#5b6c43'],card:.11,n:820,bark:'#5e5142',limbs:6,flatTop:1}
    };
    M.tree=(x,z,kind,seed=0,s=1)=>{
      const T=TREES[kind]||TREES.sycamore,r=rng(seed*7.7+x*5.3+z*9.1),th=m(T.trunk)*s,ends=[];/*mh-regional-spire*/
      if(T.spire){ // a straight stem with the leaves about it: a column (cypress, poplar), a cone (juniper), tiers (cedar)
        const H=m(T.rise)*s,b0=m(T.trunk)*s,R0=m(T.spread)*s*.5,cone=T.spire>1;
        withMaterial(K_BARK,()=>tube([[x,0,z],[x,b0*.6,z],[x,b0+H*.92,z]],[m(T.girth)*s*1.2,m(T.girth)*s,m(T.girth)*s*.15],k=>shade(T.bark,.88+.05*k),{n:7,cap:false}));
        withMaterial(8,()=>{for(let i=0;i<T.n;i++){
          const t=cone?Math.pow(r(),1.45):r(),a=r()*TAU,prof=T.spire===1?Math.pow(Math.sin(Math.PI*Math.min(1,t*.93+.07)),.55):T.spire===2?(1-t)*.96+.04:((1-t)*.9+.06)*(.55+.45*Math.abs(Math.sin(t*Math.PI*3.5)));
          const rr=R0*prof*(.55+.45*Math.sqrt(r())),nx=Math.cos(a),nz=Math.sin(a),p=[x+nx*rr,b0+H*t,z+nz*rr],c=m(T.card)*s*(.7+.6*r()),g=shade(T.leaf[i%T.leaf.length],.76+.4*r());
          const A=[p[0]+nz*c*.5,p[1],p[2]-nx*c*.5],B=[p[0]-nz*c*.5,p[1]+(r()-.5)*c*.3,p[2]+nx*c*.5],D=cone?[p[0]+nx*c*.95,p[1]-c*.28,p[2]+nz*c*.95]:[p[0]+nx*c*.15,p[1]+c*1.3,p[2]+nz*c*.15];
          flat(A,B,D,g,[nx,.4,nz]);flat(A,[p[0]-nx*c*.2,p[1]-c*(cone?-.3:.5),p[2]-nz*c*.2],B,shade(g,.88),[nx,.4,nz]);
        }});
        return;
      }
/*mh-regional-spire-end*/
      const lx=(r()-.5)*.12*s,lz=(r()-.5)*.12*s,head=[x+lx,th,z+lz];
      withMaterial(K_BARK,()=>{
        tube([[x,0,z],[x+lx*.1,th*.12,z+lz*.1],[x+lx*.3+(T.twist?.03:0),th*.5,z+lz*.3],[x+lx*.8,th*.85,z+lz*.8],head],[m(T.girth)*s*1.5,m(T.girth)*s*1.08,m(T.girth)*s,m(T.girth)*s*.9,m(T.girth)*s*.85],k=>shade(T.bark,.88+.05*k),{n:9,cap:false});
        for(let i=0;i<T.limbs;i++){
          const az=i*TAU/T.limbs+r()*.7,ca=Math.cos(az),sa=Math.sin(az),out=m(T.spread)*s*(.42+.2*r()),up=m(T.rise)*s*(T.flatTop?.75+.1*r():.35+.4*r());
          const mid=[head[0]+ca*out*.5,th+up*.6,head[2]+sa*out*.5],end=[head[0]+ca*out,th+up,head[2]+sa*out];
          tube([head,mid,end],[m(T.girth)*s*.55,m(T.girth)*s*.34,m(T.girth)*s*.16],shade(T.bark,.95),{n:6,cap:false});ends.push(end);
          for(let j=0;j<2;j++){const a2=az+(j?.8:-.8)+r()*.3,e2=[mid[0]+Math.cos(a2)*out*.55,mid[1]+up*(T.flatTop?.42:.3+.3*r()),mid[2]+Math.sin(a2)*out*.55];tube([mid,e2],[m(T.girth)*s*.26,m(T.girth)*s*.1],shade(T.bark,.9),{n:5,cap:false});ends.push(e2);}
        }
        ends.push([head[0],th+m(T.rise)*s*(T.flatTop?.85:1),head[2]]);
      });
      withMaterial(8,()=>{
        const R=m(T.spread)*s*.3,c0=[head[0],th+m(T.rise)*s*.5,head[2]];
        for(let i=0;i<T.n;i++){
          const e=ends[i%ends.length];let a=r()*TAU,b=Math.acos(2*r()-1),rr=R*Math.cbrt(r())*(T.flatTop?1.25:1);
          const p=[e[0]+Math.sin(b)*Math.cos(a)*rr,e[1]+Math.cos(b)*rr*(T.flatTop?.28:.8),e[2]+Math.sin(b)*Math.sin(a)*rr];
          let nx=p[0]-c0[0],ny=p[1]-c0[1]+R*.6,nz=p[2]-c0[2];const L=Math.hypot(nx,ny,nz)||1;nx/=L;ny/=L;nz/=L;
          const c=m(T.card)*s*(.7+.6*r()),t1=[-nz,0,nx],tl=Math.hypot(t1[0],t1[2])||1;t1[0]/=tl;t1[2]/=tl;
          const t2=T.weep?[nx*.25,-1,nz*.25]:[ny*t1[2],nz*t1[0]-nx*t1[2],-ny*t1[0]],w=T.weep?.32:1,g=shade(T.leaf[i%T.leaf.length],.82+.36*r());
          const A=[p[0]-t1[0]*c*.5*w,p[1],p[2]-t1[2]*c*.5*w],B=[p[0]+t1[0]*c*.5*w,p[1]+(r()-.5)*c*.3,p[2]+t1[2]*c*.5*w],C=[p[0]+t2[0]*c*(T.weep?1.5:.9)+nx*c*.2,p[1]+t2[1]*c*(T.weep?1.5:.9),p[2]+t2[2]*c*(T.weep?1.5:.9)+nz*c*.2],D=[p[0]-t2[0]*c*.5,p[1]-t2[1]*c*.5,p[2]-t2[2]*c*.5];
          flat(A,B,C,g,[nx,ny,nz]);if(!T.weep)flat(A,D,B,shade(g,.9),[nx,ny,nz]);
        }
      });
    };
    // A wooden chest of planks with battens and rope handles (w, h, d in tiles).
    M.chest=(x,z,w=.58,h=.43,d=.53,y=.025)=>{
      withMaterial(5,()=>{const n=5;for(let i=0;i<n;i++){const c=['#8b7250','#84694a','#917855','#7f6647','#8a7050'][i];box(x-w/2+(i+.5)*w/n,y,z,w/n-.004,h,d,c);box(x-w/2+(i+.5)*w/n,y+h,z,w/n-.006,m(.04),d+.02,hex(shade(c,1.12)));}
        for(const sz of [-1,1])for(const yy of [.06,h-.08])box(x,y+yy,z+sz*(d/2+.006),w+.012,m(.07),.012,'#6b563b');for(const sx of [-1,1])box(x+sx*(w/2-.03),y,z+d/2+.008,m(.07),h,.012,'#6b563b');});
      withMaterial(K_FIBRE,()=>{for(const sx of [-1,1]){const pts=[];for(let i=0;i<=6;i++){const t=i/6;pts.push([x+sx*(w/2+.006+.03*Math.sin(t*Math.PI)),y+h*.62-.05*Math.sin(t*Math.PI),z-.09+.18*t]);}tube(pts,m(.014),'#a3946e',{n:4,cap:false});}});
    };
    // A shallow basketry tray with flat loaves of bread.
    M.tray=(x,z,y=.025,s=1)=>{withMaterial(K_FIBRE,()=>turn(x,y,z,[[.3,0],[.42,.03],[.46,.09],[.45,.1],[.4,.045],[0,.035]].map(([r,h])=>[m(r)*s,m(h)*s]),(k)=>k>=3?'#9c8656':'#b39a68',{n:18,wob:.012}));
      for(let i=0;i<5;i++){const a=i*TAU/5;loaf(x+Math.cos(a)*m(.2)*s,y+m(.04)*s,z+Math.sin(a)*m(.2)*s,1.25*s,i);}loaf(x,y+m(.075)*s,z,1.25*s,7);};
    // The furnishings of the street scenes (detailProp): true when the object has been made here.
    M.prop=(f,p)=>{
      const x=f.x,z=f.y,s=f.scale||1,by=f.baseY||0,st=triangles.length,id=String(f.id||''),clay=id.includes('dura_glazedjar')?'#6d9174':'#ac7752',h=hash(x*3.1,z*1.7);
      if(f.kind==='pottery'){M.jar(x,.025,z,1.1,clay);M.jar(x+.23,.02,z+.18,.58,'#c0966a');if(h>.5)vessel(x-.2,.02,z+.2,'bowl','#b5714a',{s:1.3});}
      else if(f.kind==='amphora'){M.jar(x,.025,z,1.55,clay);M.jar(x-.19,.025,z+.07,1.5,shade(col(clay),.94));M.jar(x+.23,.02,z+.18,.58,'#c0966a');}
      else if(f.kind==='tray')M.tray(x,z);
      else if(f.kind==='basket'){basket(x,.025,z,1.7,{handles:true,stripe:true,fill:h>.5?['#c9b06a',.05,.03]:['#5b2f1c',.08,.1]});basket(x+.3,.025,z+.14,.9,{fill:['#a5542e',.05,.03]});}
      else if(f.kind==='oven')M.oven(x,z,1.4,.02);
      else if(f.kind==='rope')M.rope(x,z,1.1);
      else if(f.kind==='well')M.well(x,z,1.05,p.stone,.02);
      else if(f.kind==='reedmat')M.mat(x,z,.77,.9);
      else if(f.kind==='crate'){M.chest(x,z);if(h>.4)sack(x+.42,.02,z+.1,.9,'#b39f78',h*9);}
      else return false;
      if(s!==1||by)for(let j=st;j<triangles.length;j+=10){triangles[j]=x+(triangles[j]-x)*s;triangles[j+1]=triangles[j+1]*s+by;triangles[j+2]=z+(triangles[j+2]-z)*s;}
      return true;
    };
    M.canopy=(x,y,z,w,d,tone)=>{const st=triangles.length;M.stall(x,z,w,d*.55,tone,1,x+z);if(y>.03)xf(st,{dy:y});};
    // Street life of the city maps (townLife), the same places as before: stalls, ovens and water jars at the doors,
    // washing, animals (handed to the engine, which moves them) and the shade trees of the country.
    M.townLife=(zone,p)=>{
      const th=zone.theme||'',egypt=/egypt|alexandria|redsea/.test(th)||['egypt','alexandria'].includes(p.mode),levant=/levant/.test(th),meso=/mesopotamia/.test(th),desert=/desert|arabia/.test(th)||p.mode==='oasis';
      let s=[...zone.id].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
      const taken=new Set([...(zone.landmarks||[]),...(zone.npcs||[]),...(zone.districtDoors||[]),...(zone.specialDoors||[]),zone.innDoor,zone.houseDoor].filter(Boolean).map(q=>q.x+','+q.y));
      const at=(x,y)=>zone.grid[y]?.[x]||'',isHouse=c=>'#BMHC'.includes(c)&&c!=='',free=c=>'.SG'.includes(c)&&c!=='';
      const fronts=[],opens=[],greens=[];
      for(let y=1;y<10;y++)for(let x=1;x<15;x++){
        const c=at(x,y);if(!free(c)||taken.has(x+','+y))continue;
        if(isHouse(at(x,y-1)))fronts.push({x,y});else if(c==='G')greens.push({x,y});else opens.push({x,y});
      }
      const pick=(list)=>list.length?list.splice(Math.floor(rnd()*list.length),1)[0]:null;
      const cloth=egypt?['#c9b48a','#9c4f3a','#ecdfc4','#4f6f7a']:meso?['#7d3b32','#c7a46c','#3f5b6e','#e2d3b4']:['#a8483a','#d8c9a4','#56707a','#8a6d3a'];
      const spots=window.__mhAnimalSpots&&window.__mhAnimalSpots[zone.id],put=(x,z,kind,dir,extra)=>{if(spots)spots.push({x,z,kind,dir,s:m(1),...extra});};
      const byPath=fronts.slice().sort((a,b)=>Math.abs(a.x-7.5)-Math.abs(b.x-7.5)+(rnd()-.5)*3);
      for(let k=0;k<Math.min(3,byPath.length);k++){const f=byPath[k];fronts.splice(fronts.indexOf(f),1);M.stall(f.x,f.y-.18,.84,.44,cloth[k%cloth.length],k%3,k+s%7);}
      for(let k=0;k<Math.min(4,fronts.length);k++){
        const f=pick(fronts);if(!f)break;const x=f.x+(rnd()<.5?-.32:.32),z=f.y-.3;
        if(k%2===0){M.oven(x,z,.8);withMaterial(K_BARK,()=>{for(let i=0;i<5;i++)tube([[x+.2,m(.03+i*.03),z-.1+i*.012],[x+.2+(i%2?.03:-.02),m(.05+i*.03),z+.16]],m(.014),'#6b5a44',{n:4});});}
        else{vessel(x,.01,z,'water','#a06a48',{s:1.05});vessel(x+.17,.01,z+.09,'jug','#b08661',{s:1.1});vessel(x+.02,m(.63),z,'bowl','#b5714a',{s:.75,n:12});}
      }
      for(let k=0;k<Math.min(2,fronts.length);k++){const f=pick(fronts);if(!f)break;M.washing(f.x,f.y-.36,.86,[cloth[k%4],cloth[(k+1)%4],cloth[(k+2)%4]],k+s%5);}
      const nAn=Math.min(opens.length,desert||meso||levant?3:2);
      for(let k=0;k<nAn;k++){const o=pick(opens);if(!o)break;const ax=o.x+(rnd()<.5?-.3:.3),az=o.y+(rnd()<.5?-.28:.28),camel=(desert||meso||zone.id==='palmyra')&&k===0,dir=rnd()<.5?1:-1;
        if(spots)put(ax,az,camel?'camel':'donkey',dir);
        else withMaterial(6,()=>box(ax,0,az,.4,.5,.2,'#8a7d6e'));}
      if(opens.length&&!meso){const o=pick(opens);for(let i=0;i<3;i++)put(o.x-.25+i*.22,o.y+.3-(i%2)*.12,i===1?'goat':'sheep',i%2?1:-1);}
      for(let k=0;k<Math.min(3,greens.length);k++){
        const g=pick(greens);if(!g)break;const x=g.x+(rnd()<.5?-.28:.28),z=g.y+(rnd()<.5?-.28:.28);
        M.tree(x,z,(window.MH_REGION&&window.MH_REGION.gridTree(zone,k+s%11))||(levant?'olive':meso?'tamarisk':desert?'acacia':'sycamore'),k+s%11);
      }
      // Small creatures of a street: hens scratching by a door, a dog in the shade, in Egypt a cat.
      const near=(list,n)=>list.slice(0,n),yards=fronts.length?near(fronts,2):near(opens,1);
      for(const f of yards){const hx=f.x+(rnd()-.5)*.5,hz=f.y-.05+rnd()*.25;for(let i=0;i<3;i++)put(hx+(rnd()-.5)*.35,hz+(rnd()-.5)*.25,'hen',rnd()<.5?1:-1,{yaw:rnd()*TAU,cock:i===0&&rnd()<.5});}
      if(opens.length){const o=pick(opens);put(o.x+(rnd()-.5)*.5,o.y+(rnd()-.5)*.4,'dog',rnd()<.5?1:-1,{yaw:rnd()*TAU,lying:rnd()<.6});}
      if(egypt){const f=fronts[fronts.length-1]||opens[opens.length-1];if(f)put(f.x+.34,f.y-.33,'cat',1,{yaw:rnd()*TAU,sitting:true});}
    };
    // ---- House fittings -----------------------------------------------------------------------------------------
    // A door leaf of upright planks held by two battens, standing in the doorway (shut, ajar or nearly open).
    M.door=(dx,base,front,dw,dh,seed)=>withMaterial(5,()=>{
      const f=seed<.3?1:seed<.75?.52:.2,lw=dw*f,x0=dx-dw/2,np=Math.max(1,Math.round(4*f));
      for(let i=0;i<np;i++)box(x0+(i+.5)*lw/np,base+.03,front+.02,lw/np-.004,dh*.96,.014,['#6a5a44','#5f503c','#716049','#665640'][i%4]);
      for(const yy of [.2,.72])box(x0+lw/2,base+dh*yy,front+.029,lw-.01,m(.09),.008,'#584a37');
      if(f>.9)box(x0+lw*.86,base+dh*.48,front+.034,m(.05),m(.18),.008,'#3f372c'); // the bolt
    });
    // A rounded mud coping along the top of a parapet (cx, cz centre; w, d outer size; y its top).
    const coping=(cx,y,cz,w,d,kind,c)=>withMaterial(kind,()=>{const t=.035,hx=w/2-t,hz=d/2-t,pts=[[cx-hx,y,cz-hz],[cx+hx,y,cz-hz],[cx+hx,y,cz+hz],[cx-hx,y,cz+hz]];
      for(let i=0;i<4;i++){const a=pts[i],b=pts[(i+1)%4],n=6,q=[];for(let k=0;k<=n;k++){const u=k/n;q.push([a[0]+(b[0]-a[0])*u,a[1]+.006*Math.sin(u*9+i*2+cx*5),a[2]+(b[2]-a[2])*u]);}tube(q,t*1.08,c,{n:6,cap:true,capShade:1});}});
    // What a mud-brick house carries besides its walls: round beam ends, the door, a rain spout with its stain,
    // soft copings, a bench by the door, now and then a ladder to the roof and bedding on it.
    M.houseExtras=h=>{
      const {x,z,base,seed,col:wc,p,w,d,n,terrace,ud,uz,roofY,front,kind,mud,alex,G,U,par,dw,dh,dx,big,wide,taper}=h,r=rng(seed*91.7+x*3.3+z*7.1),fz=terrace?uz+ud/2:front;
      M.door(dx,base,front,dw,dh,seed);
      if(mud){
        withMaterial(K_BARK,()=>{const k=big?7:4;for(let s=1;s<=n;s++){const top=s>1&&terrace,by=base+G+U*(s-1)-.045,ww=top?w*.975:w,zz=top?fz:front;
          for(let i=0;i<k;i++){const bx=x-ww/2+.1+i*(ww-.2)/(k-1)+(r()-.5)*.02;tube([[bx,by,zz-.03],[bx,by-.004,zz+.06+r()*.035]],m(.05+.018*r()),'#7a6650',{n:7,capShade:.7});}}});
        coping(x,roofY+par+.012,uz,w*.975*taper,ud*taper,kind,p.roof);
        if(terrace)coping(x,base+G+par+.012,z,w*.985,d*.985,kind,p.roof);
        // a spout of half a palm log throws the rain clear of the wall; below it the wall is stained
        const sx=x+w*(r()<.5?-.38:.4),sy=(terrace?base+G:roofY)+.03,sz=terrace?front:fz;
        withMaterial(K_BARK,()=>tube([[sx,sy,sz-.05],[sx,sy-.012,sz+.2]],m(.06),'#6e5a42',{n:6,flat:.55}));
        withMaterial(kind,()=>{for(let i=0;i<5;i++){const u=i/5,wd=.05*(1-u*.5);quad([sx-wd/2,sy-.05-u*.5,sz+.0035],[sx+wd/2,sy-.05-u*.5,sz+.0035],[sx+wd*.4,sy-.05-(u+.2)*.5,sz+.0035],[sx-wd*.4,sy-.05-(u+.2)*.5,sz+.0035],wc,.86+.1*u);}});
        if(seed<=.62&&r()<.6)withMaterial(kind,()=>{const bx=x+w*.25,bw=Math.min(.5,w*.42);box(bx,base,front+.085,bw,m(.4),.15,wc);box(bx,base+m(.4),front+.085,bw+.01,.008,.16,p.roof);});
        if(!alex&&r()<.3){const lx=x+w*.44,top=(terrace?base+G:roofY)+par,ft=front+.3;
          withMaterial(K_BARK,()=>{for(const sd of [-1,1])tube([[lx+sd*.045,base,ft],[lx+sd*.04,top+.12,front+.02]],m(.028),'#6b5236',{n:5});
            const nr=Math.floor((top-base)/m(.32));for(let i=1;i<=nr;i++){const u=i/(nr+1),yy=base+(top+.12-base)*u,zz=ft+(front+.02-ft)*u;tube([[lx-.05,yy,zz],[lx+.05,yy,zz]],m(.018),'#7a6448',{n:4});}});}
        if(r()<.45){const ry=(terrace?base+G:roofY)+.014,jz=terrace?z+ud/2+(d-ud)*.3:uz;M.mat(x-.2*wide,jz,.3,.45,ry,'#b09a6e');withMaterial(K_CLOTH,()=>ball(x-.2*wide,ry+m(.06),jz-.17,m(.2),m(.07),m(.1),'#9c4f3a',{n:8,rows:4,lump:.05,seed}));}
      }
    };
    // The reading table that marks a source to be read: a table of planks on a reed mat, with a roll laid open, a
    // closed roll, a writing tablet and an inkpot. The sheets are blank: no invented text is shown.
    M.desk=(x,z)=>{
      M.mat(x,z,.9,.88,.014,'#a8946b');
      const ty=.43;
      withMaterial(5,()=>{for(const sx of [-1,1])for(const sz of [-1,1])tube([[x+sx*.31,.014,z+sz*.19],[x+sx*.3,ty,z+sz*.18]],[m(.045),m(.035)],'#7d6040',{n:6});
        for(const sz of [-1,1])box(x,ty*.42,z+sz*.185,.6,m(.045),m(.03),'#73583a');for(const sx of [-1,1])box(x+sx*.305,ty*.42,z,m(.03),m(.045),.36,'#73583a');
        for(let i=0;i<3;i++)box(x,ty,z-.17+i*.17,.76,m(.04),.165,['#a98253','#9e784c','#b08a5a'][i]);});
      const top=ty+m(.04)+.002,pap='#e6cf9c';
      withMaterial(K_CLOTH,()=>{const P=[];for(let j=0;j<=1;j++){P.push([]);for(let i=0;i<=8;i++){const u=i/8;P[j].push([x-.27+u*.3,top+.003+.004*Math.sin(u*Math.PI),z-.12+j*.24]);}}sheet(P,pap,{back:'#d9c08a'});
        for(const ex of [-.275,.035])tube([[x+ex,top+.014,z-.125],[x+ex,top+.014,z+.125]],.014,(k)=>pap,{n:8,capShade:.8});
        tube([[x+.13,top+.016,z-.13],[x+.2,top+.016,z+.1]],.016,'#dcc18c',{n:8,capShade:.75});});
      withMaterial(5,()=>{box(x+.27,top,z+.08,.14,.012,.2,'#6b4f33');box(x+.27,top+.012,z+.08,.115,.003,.175,'#2e2a26');});
      vessel(x+.3,top,z-.13,'cookpot','#5a4a3c',{s:.3,n:10,wob:0});
      withMaterial(K_BARK,()=>tube([[x+.2,top+.008,z-.17],[x+.33,top+.03,z-.1]],.004,'#b59b62',{n:4}));
      return .69;
    };
    // The makers above, for the architecture that follows (real-buildings.js).
    M._={tri,flat,xf,turn,tube,ball,sheet,col,shade,hex,rng,hash,m,TAU,K_CLAY,K_CLOTH,K_FIBRE,K_PALM,K_BARK};
    return M;
  })();
/*mh-real-end*/
