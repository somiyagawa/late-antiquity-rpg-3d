  // The grid of the polis is far larger than the old room mesh. Build a small
  // patch in *walking* coordinates and reuse it across steps and quarter turns.
  // Only the legacy WebGL 1 and canvas paths call update() here.
  let polisPatch='',polisRadius=0;
  function polisGround(zone,key){
    const x0=Math.round(cx/4)*4,z0=Math.round(cz/4)*4;
    polisRadius=Math.ceil(Math.hypot(width/2,height/(2*sp))/scale)+2;
    const radius=polisRadius+2;
    const wide=!closeView||radius>15;
    const patch=[x0,z0,radius,wide].join(',');
    if(zoneKey===key&&patch===polisPatch)return;
    triangles=[];material=0;
    const grid=zone.grid,coarse=zone.renderGrid,K=zone.renderScale;
    const at=(x,z)=>grid[z]?.[x]||'~';
    const block=(x,z)=>at(x,z)==='L'&&coarse[Math.floor(z/K)]?.[Math.floor(x/K)]==='L';
    const mix=(x,z)=>((Math.imul(x,73856093)^Math.imul(z,19349663))>>>0)%137;
    const top=(x,z,w,d,y,c)=>quad([x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2],c);
    const dirs=[[1,0],[0,1],[-1,0],[0,-1]];
    const marble=['#d8c4a1','#d2bc97','#dfcaa7','#cfb893','#d7bf99','#d7c5a7'];
    const cloth=['#985034','#bb8f52','#3e7a77','#966046','#707e65'];
    const plaster=['#fff1d4','#f7e0af','#f8ecd4','#efd1ab','#e6c090'];
    const wood='#80502e',cream='#ffedbd',dark='#432e20';
    // Match the main field's diagonal mole. The grid still defines travel,
    // but both visible banks run continuously between the two landings.
    const moleX=z=>279.5+(z-164.5)*4/11;
    const bank=11.25;
    for(let z=Math.max(160,z0-radius);z<=Math.min(279,z0+radius);z++){
      const center=moleX(z);
      if(Math.abs(center-x0)>radius+bank+1)continue;
      for(const side of [-1,1]){
        // Adjacent cross sections share their vertices, including where
        // the small patches are rebuilt on either side of a camera step.
        const k=mix(z,side);
        const strip=(a,b,y0,y1,c,shade=1)=>{
          if(Math.abs(center+side*(a+b)/2-x0)>radius+1+(b-a)/2)return;
          const p=(u,y,d)=>[moleX(z+d)+side*u,y,z+d];
          quad(p(a,y0,.5*side),p(b,y1,.5*side),p(b,y1,-.5*side),p(a,y0,-.5*side),c,shade);
        };
        material=2;
        strip(0,.95,.005,.002,'#b59770',.99+k%4*.008);
        if(!wide)strip(.083,.123,.0056,.0056,'#a88861',.98+k%6*.014);
        strip(.95,1.16,.002,.005,marble[k%6]);
        strip(1.16,3.4,.005,.004,'#d1b487',.98+k%5*.01);
        strip(3.4,6,.004,.002,'#ceb38e',.97+k%6*.012);
        material=4;
        strip(6,8.7,.002,-.018,'#b59874',.95+k%7*.017);
        strip(8.7,10.7,-.018,-.055,'#a48d72',.92+k%9*.02);
        strip(10.7,bank,-.055,-.105,'#716e61',.9+k%8*.026);
        if(k%4!==0)strip(bank,bank+.05+(k%8)*.016,-.102,-.104,'#a7cec0');
      }
    }
    function frontage(x,z,dx,dz,h,k){
      // Work in a local street front facing the adjacent open cell.
      const p=(u,v,d=0)=>[x+dz*u+dx*(.5+d),v,z-dx*u+dz*(.5+d)];
      const panel=(a,b,lo,hi,c,d=0)=>quad(p(a,lo,d),p(b,lo,d),p(b,hi,d),p(a,hi,d),c);
      const rail=(u,v,d,w,t,b,c)=>{
        const a=u-w/2,end=u+w/2;
        panel(a,end,v,v+t,c,d+b/2);
        if(!wide)quad(p(a,v+t,d+b/2),p(end,v+t,d+b/2),p(end,v+t),p(a,v+t),c);
      };
      const tone=cloth[k%5],finish=plaster[k%5];
      const old=material;
      if(wide){
        // Avoid modelling window reveals and lintels at overview scale.
        panel(-.5,-.14,0,.49,finish);
        panel(.14,.5,0,.49,finish);
        panel(-.14,.14,0,.49,dark);
        panel(-.5,.5,.49,h,finish);
        rail(0,.44,.01,.50,.05,.07,tone);
        rail(0,h-.033,.01,1,.03,.06,cream);
        return;
      }
      for(const s of [-1,1]){
        if(rendererMode==='software')material=13;
        const u=.25*s,door=s===1&&k%3;
        const sill=door ? .04 : .17,lintel=.45;
        const a=u-.102,b=u+.102;
        panel(u-.25,a,0,.09,tone);panel(b,u+.25,0,.09,tone);
        panel(u-.25,a,.09,.50,finish);
        panel(b,u+.25,.09,.50,finish);
        panel(a,b,lintel,.50,finish);
        panel(a,b,0,sill,door?dark:finish);
        panel(a,b,sill,lintel,door?wood:dark,.006);
        rail(u,lintel,.013,.255,.027,.055,cream);
        rail(u,sill-.023,.027,.246,.023,.076,cream);
        if(!door)rail(u,.17,.01,.014,.28,.02,wood);
        material=old;
        if(h>.74){
          panel(u-.25,u+.25,.50,.61,finish);
          panel(u-.25,a,.61,.81,finish);
          panel(b,u+.25,.61,.81,finish);
          panel(a,b,.61,.81,dark);
          panel(u-.25,u+.25,.81,h,finish);
          panel(a-.074,a,.61,.81,tone,.006);
          panel(b,b+.074,.61,.81,tone,.006);
          rail(u,.58,.02,.277,.03,.059,cream);
        }
      }
      rail(0,h-.035,.002,1,.045,.061,cream);
      if(k%3!==0){
        for(let i=0;i<8;i++){
          const u=i*.107-.428,v=u+.107,c=i%4===0?cream:tone;
          quad(p(u,.417,.26),p(v,.417,.26),p(v,.515),p(u,.515),c);
          panel(u,v,.38,.417,c,.26);
        }
      }
    }
    for(let z=z0-radius;z<=z0+radius;z++)for(let x=x0-radius;x<=x0+radius;x++){
      const ch=at(x,z),k=mix(x,z);
      if(z>=160&&z<280&&ch==='.'&&Math.abs(x-moleX(z))<bank)continue;
      if(ch==='~'){
        material=1;
        top(x,z,1.002,1.002,-.105,['#377b85','#3d858c','#408990','#40818b'][k%4]);
        top(x+(k%7-3)*.08,z+(k%5-2)*.13,.14+(k%7)*.038,.014,-.099,'#85b8af');
        continue;
      }
      if(ch==='#'){
        material=4;box(x,0,z,1,.91,1,'#e2c59c');box(x,.91,z,1.02,.065,1.02,cream);
        continue;
      }
      if(block(x,z)){
        material=6;
        const h=(mix(Math.floor(x/2),Math.floor(z/2))%3===0 ? .54 : .91);
        top(x,z,1,1,h,marble[k%6]);
        for(const [dx,dz] of dirs){
          const a=x+dx,b=z+dz;
          if(!block(a,b))frontage(x,z,dx,dz,h,k);
          else if(h>.75&&mix(Math.floor(a/2),Math.floor(b/2))%3===0){
            const X=x+dx*.5,Z=z+dz*.5;
            quad([X-dz*.5,.54,Z+dx*.5],[X+dz*.5,.54,Z-dx*.5],[X+dz*.5,h,Z-dx*.5],[X-dz*.5,h,Z+dx*.5],cream);
          }
        }
        continue;
      }
      material=2;
      top(x,z,1.003,1.003,-.012,'#957e60');
      if(wide){
        top(x,z+.25,.987,.49,.005,marble[k%6]);
        top(x,z-.25,.987,.49,.005,marble[mix(x,z+1)%6]);
      }else{
        for(let i=0;i<3;i++){
          const w=.4+(mix(x+i,z)%6)*.04;
          for(const sign of [-1,1]){
            const len=sign<0?w:1-w;
            const tone=mix(x*2+sign,z*3+i)%6;
            const shadow=(i===0&&block(x,z-1))||(sign<0&&block(x-1,z));
            top(x+sign*(1-len)/2,z+(i-1)/3,len-.008,.325,.005,shadow?['#ac9980','#b8a289','#a6957c'][tone%3]:marble[tone]);
          }
        }
      }
      for(const [dx,dz] of dirs)if(at(x+dx,z+dz)==='~'){
        if((z===159&&dz===1||z===280&&dz===-1)&&Math.abs(x-moleX(z+dz*.5))<bank)continue;
        material=4;
        box(x+dx*.434,-.155,z+dz*.434,dx ? .134 : 1,.182,dz ? .134 : 1,cream);
        if(k%4===0)cone(x+dx*.475,-.144,z+dz*.475,.057,.064,.28,wood,7);
      }
      if(ch==='L'){
        // One-cell roadside stalls in the finer collision grid.
        material=5;
        for(const i of [-1,1])for(const j of [-1,1])box(x+i*.307,0,z+j*.225,.027,.504,.027,wood);
        box(x,.022,z,.57,.17,.385,wood);box(x,.192,z,.635,.029,.411,'#b58653');
        if(!wide)for(let i=-1;i<=1;i++)cone(x+i*.16,.22,z,.071,.046,.094,i?cream:'#ab5731',7);
        for(let i=0;i<7;i++){
          const X=x-.385+i*.11,c=i%3===0?cream:cloth[k%5];
          quad([X,.482,z+.29],[X+.11,.482,z+.29],[X+.11,.57,z-.29],[X,.57,z-.29],c);
        }
      }
    }
    material=4;
    for(const f of zone.furniture)if(Math.abs(f.x-x0)<=radius&&Math.abs(f.y-z0)<=radius){
      box(f.x,0,f.y,.48,.067,.35,'#c29869');
      box(f.x,.067,f.y,.35,.23,.18,cream);
      box(f.x,.297,f.y,.404,.04,.244,'#ddc6a1');
    }
    // Moored hulls share the plan coordinates, headings and lengths of the
    // main renderer. The low-cost mesh has no moving ships or sail animation.
    for(const ship of zone.fleet){
      if(ship.path)continue;
      const X=ship.x*K+(K-1)/2,Z=ship.z*K+(K-1)/2,L=ship.len*K;
      if(Math.abs(X-x0)>radius+L||Math.abs(Z-z0)>radius+L)continue;
      const ca=Math.cos(ship.h||0),sa=Math.sin(ship.h||0);
      const p=(a,y,b)=>[X+L*(a*ca+b*sa),-.106+L*y,Z+L*(b*ca-a*sa)];
      material=rendererMode==='software'?13:4;
      const slice=t=>{
        const w=.113*Math.sqrt(1-.99*t*t),d=.085+.054*t**4;
        return sign=>[p(t*.45,-.005,sign*w*.67),p(t*.49,d-.018,sign*w),p(t*.5,d,sign*w),p(t*.5,d,0)];
      };
      for(let i=0;i<14;i++){
        const a=slice(i/7-1),b=slice((i+1)/7-1);
        for(const sign of [-1,1]){
          const u=sign>0?a(sign):b(sign),v=sign>0?b(sign):a(sign);
          for(let k=0;k<3;k++)quad(u[k],v[k],v[k+1],u[k+1],[ship.col||wood,cream,i%2?'#b18255':'#c3996a'][k]);
        }
      }
      if(ship.sail==='none')continue;
      const beam=(u,v,w,c)=>{
        const [ax,ay,az]=u,[bx,by,bz]=v;
        box((ax+bx)/2,ay,(az+bz)/2,Math.abs(ax-bx)+w*L,by-ay+w*L,Math.abs(az-bz)+w*L,c);
      };
      if(ship.kind==='grain'||ship.kind==='merchant'){
        // Low aft shelter, deck hatch and transverse coamings.
        beam(p(-.36,.093,-.063),p(-.223,.163,.063),.004,wood);
        beam(p(-.366,.167,-.07),p(-.216,.17,.07),.006,cream);
        beam(p(.108,.086,-.063),p(.3,.095,.063),.005,dark);
        for(let i=0;i<5;i++)beam(p(.123+i*.04,.099,-.059),p(.123+i*.04,.10,.059),.013,wood);
      }
      beam(p(.015,.082,0),p(.015,.53,0),.013,wood);
      beam(p(.015,.443,-.244),p(.015,.443,.244),.009,dark);
      for(let i=-4;i<4;i++)beam(p(.015,.411,i*.058),p(.015,.428,i*.058+.054),.003,i%2?'#fff2cc':'#f0d99c');
      for(const sign of [-1,1])for(const side of [-1,1]){
        const a=p(.015,.49,0),b=p(.015,.49,.003),c=p(sign*.39,.104,side*.062),d=p(sign*.39,.104,side*.065);
        quad(a,b,d,c,dark);quad(b,a,c,d,dark);
      }
    }
    commitGround();zoneKey=key;polisPatch=patch;
  }
