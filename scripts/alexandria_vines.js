// Figure-scale garden beds and grapevines in the playable polis. A separate
// metre conversion fits the smaller relief of the shop-house doorways.
// Keep the trellis rigid. The existing leaf shader moves only the free ends.
function mhPolisPlanting(m,R,kind,seed){
  const {sin,cos,PI}=Math;
  const tint=(c,f)=>c.map(v=>f*v), mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const oak=Nt('#684125'),cane=Nt('#ba8147'),twine=Nt('#dbb876'),chip=Nt('#e6cd9f'),
    clay=Nt('#b86744'),soot=Nt('#392217'),soil=Nt('#89664c'),wet=Nt('#523f30');
  const leaf=['#477035','#6c8e3e','#789f41','#8ea344','#396332','#a6b44f'].map(Nt);
  const pole=(a,b,r,t,col=oak,n=5)=>m.seg(a,b,r,t,col,0,0,n);
  function slab(x,y,z,w,h,d,col){
    const c=k=>[x+(k&1?w:-w)/2,y+(k&2?h:0),z+(k&4?d:-d)/2];
    for(const [a,b,f,g] of [[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[2,6,7,3],[0,1,5,4]]){
      m.tri(c(a),c(b),c(f),col,0);
      m.tri(c(a),c(f),c(g),col,0);
    }
  }
  function vessel(x,y,z,s,open){
    // A dark inner surface, a turned lip and two irregular slip bands.
    const p=h=>[x,y+h*s,z];
    const rings=open?[[0,.15],[.38,.31],[.52,.24],[.63,.11],[.78,.10],[.82,.135]]:
      [[0,.235],[.54,.374],[.606,.378],[.67,.415],[.72,.409]];
    for(let j=1;j<rings.length;j++){
      const [h,r]=rings[j-1],[v,w]=rings[j];
      pole(p(h),p(v),r*s,w*s,j===2?chip:clay,10);
    }
    const [h,r]=rings.at(-1);
    pole(p(h),p(h-.065),r*s,r*.88*s,tint(clay,.62),10);
    pole(p(h-.063),p(h-.073),r*.91*s,0,soot,10);
    if(open)for(const d of [-1,1]){
      const elbow=[x+d*.33*s,y+.72*s,z];
      pole([x+d*.105*s,y+.75*s,z],elbow,.025*s,.034*s,clay);
      pole(elbow,[x+d*.23*s,y+.43*s,z],.034*s,.028*s,clay);
    }
  }
  // A folded, lobed blade. Alternating underside tones break up the silhouette.
  function blade(o,a,L,dip,col){
    const u=cos(a),v=sin(a);
    const at=(t,b,lift)=>[o[0]+L*(t*u-b*v),o[1]+L*(lift-t*dip),o[2]+L*(t*v+b*u)];
    const mid=at(.55,0,.14),tip=at(1,0,-.08);
    for(const d of [-1,1]){
      const elbow=at(.44,.49*d,.04), notch=at(.58,.23*d,.07);
      const c=tint(col,d===1?.90:1.1);
      m.tri(o,elbow,mid,c,0,.27,.15);
      m.tri(elbow,notch,mid,c,.27,.24,.15);
      m.tri(mid,notch,tip,tint(c,1.09),.15,.24,.42);
    }
  }
  function vine(x,z,height,w,deep,wall){
    const left=x-w/2,right=x+w/2;
    for(const X of [left,right]){
      if(wall)vessel(X,0,z+.39,1,false);
      const post=[X,height,z+deep-.11];
      pole([X,0,post[2]],post,.074,.056,cane,7);
      pole([X,height-.7,post[2]],[X,height,z+.36],.044,.045);
      pole([X,height-.09,z+.04],post,.069,.069);
      pole([X,height-.157,post[2]],post,.084,.078,twine,7);
      const trunk=[X,wall?.60:0,z+.39], k=[X+.085,height*.63,z+.24];
      pole(trunk,k,.061,.043);pole(k,[X,height,z+.34],.043,.036);
    }
    for(const b of [.09,deep-.09])
      slab(x,height-.045,z+b,w+.4,.12,.12,oak);
    for(let i=0;i<=8;i++){
      const X=left+i*w/8;
      pole([X,height+.075,z+.04],[X,height+.1,z+deep],.041,.026,cane,4);
    }
    for(let j=0;j<7;j++){
      const d=j%2===0?1:-1,L=w*(.61+R()*.37),f=(j+.45)/7;
      const at=t=>[x+d*(t*L-w/2),height+.13+.095*sin(t*6+j),
        z+.33+(deep-.43)*f*Math.min(t*3,1)+.09*sin(11*t)];
      for(let k=0;k<9;k++){
        const p=at(k/9), q=at((k+1)/9);
        pole(p,q,.033-.022*k/9,.03-.02*k/9,k<3?oak:leaf[0],3);
        for(const b of [-1,1]){
          const a=(1.3+R()*1.31)*b+.4*sin(j+k);
          blade(mix(p,q,R()),a,(wall?.31:.42)+.17*R(),R()*.83-.39,leaf[Math.floor(R()*6)]);
        }
      }
    }
    // A few shoots turn down over the outer beam.
    for(let j=0;j<6;j++){
      const X=left+w*(j+.2+.47*R())/6, len=.29+.71*R();
      const pt=t=>[X+.15*sin(4*t+j),height+.14-t*len,z+deep-.19+.34*sin(t*2.34)];
      for(let k=0;k<6;k++){
        const p=pt(k/6);
        pole(p,pt((k+1)/6),.017,.013,leaf[0],3);
        blade(p,k%2?.3+R():2+R(),.16+R()*.105,.68,leaf[(k+j)%5]);
      }
    }
  }
  if(kind==='pergola'){
    vine(0,0,3.06+.13*R(),3.08,1.54,true);
    return;
  }
  if(kind==='workshop'){
    // Self-supporting shade along a yard wall. The horizontal reed mat
    // bends between the two bearers. Leave the opposite side of the door bare.
    const width=5.06+R()*1.65,half=width/2;
    const linen=Nt(['#82462b','#476451','#73473e','#55616b','#936035'][seed]);
    for(const d of [-1,1]){
      const u=d*half;
      for(const b of [.29,1.68]){
        slab(u,0,b,.32,.21,.31,chip);
        pole([u,.21,b],[u,3.15-b*.22,b],.082,.071,oak,7);
        pole([u,2.44-b*.22,b],[u-d*.66,3.06-b*.22,b],.047,.047,cane);
      }
      pole([u,3.054,.08],[u,2.64,1.89],.076,.076);
      slab(u*.68,.02,.95,.24,.61,.79,chip);
    }
    for(const b of [.29,1.68])slab(0,3.04-b*.22,b,width+.37,.11,.132,oak);
    for(let j=0;j<34;j++){
      const u=width*((j+.5)/34-.5), sag=.115*cos(u*PI/width);
      const c=tint(j%9<2?linen:twine,.69+R()*.34);
      const point=(v,d)=>[u+d*width/68,3.257-v*.432-sag-.08*sin(v*PI),.124+1.74*v];
      for(let i=0;i<5;i++){
        const p=point(i/5,-1),q=point(i/5,1),r=point((i+1)/5,1),s=point((i+1)/5,-1);
        m.tri(p,q,s,c,0);m.tri(s,q,r,c,0);
      }
      const p=point(1,-1),q=point(1,1);
      const lower=a=>[a[0],a[1]-.23-.025*R(),1.89];
      const l=lower(p),r=lower(q);
      m.tri(p,l,q,c,0,.16,0);m.tri(l,r,q,c,.16,.16,0);
    }
    for(let i=0;i<4;i++)slab(0,.63,.57+.245*i,width-.55,.093,.231,tint(oak,1+i*.09));
    for(let i=0;i<5;i++){
      const u=(i-2)*.82;
      vessel(u,.724,.95+.18*R(),.73+.51*R(),i%3!==seed%3);
    }
    for(const d of [-1,1]){
      const u=d*(half+.91);
      vessel(u,0,.95,1.72,false);
      for(let j=0;j<17;j++){
        const a=j*2.4, p=[u,.99,.95],h=.34+.91*R();
        const tip=[u+.61*cos(a),1.12+h,.95+.46*sin(a)];
        pole(p,tip,.023,.009,leaf[0],3);
        for(let k=0;k<5;k++)blade(mix(p,tip,.38+k*.15),a+k*2.4,.33,.08-.5*R(),leaf[(k+j)%5]);
      }
    }
    return;
  }
  // Local +z faces a real street. The entire planting stays inside its
  // original 5 by 5 blocked plot. Vary planting density and wall finish.
  const lime=Nt(['#c39969','#d4b07f','#d9ba89','#c79f76','#cbab81'][seed]);
  const x=seed%2?4.6:-4.6;
  if(kind==='orchard'){
    slab(0,0,0,19.1,.032,19.1,tint(soil,1.25));
    for(const d of [-1,1]){
      slab(9.35*d,.02,0,.39,.72,19.1,lime);
      slab(0,.02,9.35*d,18.5,.72,.39,lime);
    }
    return;
  }
  // Slightly worn crossing tracks and darker, damp basins. Triangulate
  // continuous ground rather than overlaying coplanar colour patches.
  const side=25, grid=[];
  for(let j=0;j<=side;j++)for(let i=0;i<=side;i++){
    const at=k=>19*(k/side-.5)+(k&&k<side?.48*(R()-.5):0);
    const u=at(i),v=at(j);
    grid.push([u,.014+.018*R(),v]);
    if(!i||!j)continue;
    const n=grid.length-1, p=grid[n-side-2], q=grid[n-side-1],r=grid[n-1],t=grid[n];
    const a=(p[0]+u)/2,b=(p[2]+v)/2;
    const track=Math.min(Math.abs(a+.24*sin(b)),Math.abs(b-2.45+.13*cos(a)));
    const color=tint(soil,1.02+.24*R()+.68*Math.max(0,1-track*.94));
    m.tri(p,r,t,color,0);m.tri(p,t,q,tint(color,.96+.08*R()),0);
  }
  function earthBasin(a,b,r){
    const point=(i,t,h)=>[a+cos(i*PI/10)*r*t,h,b+sin(i*PI/10)*r*t];
    for(let i=0;i<20;i++){
      const p=point(i,.87,.053),q=point(i+1,.87,.053);
      const l=point(i,1,.17),v=point(i+1,1,.17), c=tint(soil,1.04+.32*R());
      m.tri([a,.047,b],q,p,tint(wet,.95+R()*.12),0);
      m.tri(p,q,l,soil,0);m.tri(l,q,v,soil,0);
      m.tri(l,v,point(i,1.12,0),c,0);
      m.tri(v,point(i+1,1.12,0),point(i,1.12,0),c,0);
    }
  }
  earthBasin(-4.2,-3.9,1.74);earthBasin(4.3,-.42,1.51);
  if(seed===1||seed===3)earthBasin(4,-5.42,1.25);
  // Clumps of taller greens against the inner wall, with gaps left to
  // walk between plots. Use a separate seed for the smaller leaf sprays.
  const scatter=mhRng(173+seed*79);
  function hedge(u,v,s){
    for(let j=0;j<9;j++){
      const a=j*2.4,r=s*(.26+.61*scatter());
      const t=[u+r*cos(a),s*(.66+scatter()*.91),v+r*sin(a)];
      const base=[u,.017,v];
      pole(base,t,.034*s,.014*s,leaf[0],3);
      for(let k=0;k<9;k++){
        const p=mix(base,t,.27+.09*k),b=a+2.4*k;
        const q=[p[0]+s*.38*cos(b),p[1]+s*(.17+.22*scatter()),p[2]+s*.38*sin(b)];
        const C=leaf[(k+j+seed)%5],w=.116*s;
        for(const d of [-1,1]){
          const mid=mix(p,q,.48);
          mid[0]+=d*w*sin(b);mid[1]+=.059*s;mid[2]-=d*w*cos(b);
          m.tri(p,mid,q,tint(C,d>0?.93:1.12),0,.13,.29);
        }
      }
    }
  }
  for(let i=0;i<12;i++){
    if((i+seed)%7===0)continue;
    hedge(-7.48+i*1.35,-7.89+.4*scatter(),.68+.56*scatter());
  }
  for(const d of [-1,1])for(let i=0;i<5;i++){
    if((i+seed+d)%5!==0)hedge(d*(7.83+.34*scatter()),-5.93+i*1.74,.78+.43*scatter());
  }
  for(const d of [-1,1]){
    slab(9.35*d,-.015,0,.39,.645,19.1,lime);
    slab(0,-.015,9.35*d,18.4,.645,.39,lime);
    for(let j=0;j<14;j++){
      const a=(j-6.5)*1.34;
      slab(a,.63,9.35*d,1.323,.109+R()*.029,.52,tint(chip,.86+R()*.18));
      slab(9.35*d,.63,a,.52,.115,1.325,tint(chip,.84+R()*.2));
      for(let row=0;row<2;row++){
        const c=tint(lime,.72+.31*scatter());
        const start=Math.max(-9.52,a-.67+(row?.31:-.31));
        const end=Math.min(9.52,a+.67+(row?.31:-.31));
        const b=(start+end)/2;
        slab(9.545*d,.015+.305*row,b,.041,.294,end-start-.02,c);
        if(d<0)slab(b,.015+.305*row,9.545*d,end-start-.02,.294,.041,c);
      }
    }
  }
  for(let i=0;i<22;i++){
    const u=(i-10.5)*.83;
    slab(u,.034,9.557,.813,.24+R()*.095,.06,tint(lime,.54+.28*R()));
  }
  // Papyri attest commercial gardens mainly OUTSIDE towns. Keep the
  // vegetable rows to one variant. Others are dry or shaded sitting courts.
  if(seed===0||seed===3)vine(x,6.06,2.52+R()*.42,5.8,2.73,false);
  function seat(u,z){
    for(const d of [-1,1])slab(u+d*1.35,.016,z,.42,.43,.74,lime);
    slab(u,.446,z,3.74,.14,.81,chip);
    for(let j=0;j<4;j++)slab(u-1.5+j,.029,z-.94,.988,.028,.95,tint(lime,.92+R()*.13));
  }
  if(seed!==3)seat(-x,6.19);
  if(seed===1||seed===4)seat(x,4.79);
  if(seed===2){
    for(let j=0;j<5;j++){
      const a=x+(j-2)*1.52;
      vessel(a,.018,5.75,.92+R()*.53,true);
      hedge(a,7.66,.83+R()*.29);
    }
  }
  vessel(x*.27,.034,8.42,1.32,true);
  vessel(x*.27+.67,.034,8.14,.93,true);
  if(seed!==3)return;
  // Wetted furrows lie lower than the dry shoulders of the beds. The
  // broad leaves and narrow blades suggest greens and onions (BGU IV 1120).
  const greens=['#66813e','#698b52','#889b43','#8eac62','#a7b55d'].map(Nt);
  for(let j=0;j<5;j++){
    const Z=3.98+j*1.08;
    slab(-x,.034,Z,7,.17,.83,tint(soil,.93+.17*R()));
    slab(-x,.036,Z-.46,7,.038,.23,wet);
    for(let k=0;k<10;k++){
      const o=[-x+(k-4.5)*.663+.13*R(),.198,Z+.13*R()];
      const L=.46+R()*.27;
      for(let b=0;b<7;b++){
        const a=2.4*b+k, r=.165+.28*R(), h=L*(.71+.43*R()),w=j%3===0?.028:.124;
        const p=[o[0]+r*cos(a),o[1]+h,o[2]+r*sin(a)],side=d=>
          [o[0]+r*.43*cos(a)+d*w*sin(a),o[1]+h*.69,o[2]+r*.43*sin(a)-d*w*cos(a)];
        m.tri(o,side(-1),side(1),greens[(b+j)%5],0,.08,.08);
        m.tri(side(-1),p,side(1),greens[(k+j)%5],.08,.31,.08);
      }
    }
  }
}

// Fig-like spreading habit, low fork, grey bark. Generate the same branches
// and crown in both levels of detail. Only the near mesh has leaf sprays.
function mhAlexFig(m,x,z,s,key,far=false){
  const R=mhRng(77689+key*641),sprig=mhRng(5501+key*137);
  const {sin,cos,PI}=Math, tint=(c,v)=>c.map(k=>k*v);
  const bark=Nt('#72604a'),light=Nt('#937959');
  const greens=['#29462b','#396136','#597b37','#829946','#93a854'].map(Nt);
  const reach=(p,a,r,y)=>[p[0]+r*s*cos(a),p[1]+y*s,p[2]+r*s*sin(a)];
  const wood=(p,q,r,t,c,n=5)=>m.seg(p,q,r*s,t*s,c,0,0,n);
  const phase=R()*6.28, base=[x,0,z],knee=reach(base,phase,.16,1.47);
  const fork=reach(knee,phase+.82,.21,.81+R()*.36);
  wood(base,knee,.37,.23,bark,8);wood(knee,fork,.26,.21,light,8);
  if(!far)for(let i=0;i<7;i++){
    const a=phase+.8976*i;
    wood(reach(base,a,.62,.016),reach(knee,a,.14,-.27),.107,.058,bark);
  }
  // A canopy of unequal lobes, deeper green below. Light catches the
  // folded outer leaves, while the branch network stays out of the wind.
  for(let j=0;j<9;j++){
    const a=phase+2.4*j+.38*R(), r=j===8?.27:1.48+R()*1.25;
    const elbow=reach(fork,a,.55*r,.56+.48*R());
    const tip=reach(elbow,a+.45,.44*r,j===8?2.26:.47+R()*1.39);
    wood(fork,elbow,.152,.093,bark,far?3:5);
    wood(elbow,tip,.102,.048,light,far?3:5);
    for(let k=0;k<3;k++){
      const b=a+k*2.1, o=reach(tip,b,.68+.39*R(),R()*.69);
      const lo=reach(o,b,-.03,-.58),hi=reach(o,b,-.14,.71+R()*.43);
      wood(tip,o,.052,.019,light,3);
      const rim=Array.from({length:8},(_,i)=>reach(o,b+i*PI/4,.63+.53*R(),R()*.49-.27));
      for(let i=0;i<8;i++){
        const p=rim[i],q=rim[(i+1)%8];
        m.tri(p,q,lo,tint(greens[i%2],.9+.23*R()),.12,.12,.02);
        m.tri(p,hi,q,tint(greens[2],.86+.35*R()),.12,.17,.12);
        if(far)continue;
        for(let l=0;l<5;l++){
          const u=b+(i+sprig())*PI/4, v=l===0?lo:hi,t=.65*sprig();
          const axis=p.map((n,k)=>n+(v[k]-n)*t);
          const L=.21+.39*sprig(),mid=reach(axis,u,.48*L,.116);
          const w=.14*L+.062, end=reach(axis,u,L,l===0?-.26:sprig()*.42-.08);
          const tone=greens[l===0?1:2+Math.floor(sprig()*3)];
          m.tri(axis,reach(mid,u+PI/2,w,0),end,tone,.09,.2,.46);
          m.tri(axis,end,reach(mid,u-PI/2,w,0),tint(tone,.84),.09,.46,.24);
        }
      }
    }
  }
}
