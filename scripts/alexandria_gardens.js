// Near-field vegetation and shore workshops. Metres at the walking figure's
// scale. Repeat a small number of seed variants, never the story RNG.
function mhIslandDetail(kind,seed){
  const m=mhRegMesh(),R=mhRng(221171+seed*709),{sin,cos,PI}=Math;
  const tint=(c,f)=>c.map(v=>v*f),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const wood=Nt('#92613e'),bark=Nt('#66503c'),straw=Nt('#d5ad65'),clay=Nt('#b35936'),
    dark=Nt('#443328'),salt=Nt('#e9d6af'),blue=Nt('#23737b'),red=Nt('#9d4128');
  const tri=(a,b,c,col,w=0)=>m.tri(a,b,c,col,0,w*.5,w);
  const quad=(a,b,c,d,col)=>{tri(a,b,c,col);tri(a,c,d,col)};
  const stem=(a,b,r,s,c,n=5)=>m.seg(a,b,r,s,c,0,0,n);
  if(kind==='kitchen'||kind==='orchard'){
    const far=kind==='orchard';
    mhAlexFig(m,-4.2,-3.9,.98+seed*.044,seed,far);
    mhAlexFig(m,4.3,-.42,.83+.046*(4-seed),seed+19,far);
    if(seed===1||seed===3)palm(4,.02,-5.42,6.92+.19*seed,far);
  }
  if(kind==='kitchen'||kind==='pergola'||kind==='orchard'||kind==='workshop'){
    mhPolisPlanting(m,R,kind,seed);
    return m;
  }
  function block(x,y,z,w,h,d,c){
    const corner=i=>[x+(i&1?w:-w)*.5,y+(i&2?h:0),z+(i&4?d:-d)*.5];
    for(const ids of [[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[2,6,7,3]])
      quad(...ids.map(corner),c);
  }
  function pot(x,z,r,h){
    const at=y=>[x,y,z];
    stem(at(0),at(h*.78),r*.59,r,clay,12);
    stem(at(.78*h),at(.95*h),r,r*.94,salt,12);
    stem(at(.95*h),at(h),r*1.04,r*1.04,red,12);
    stem(at(h),at(h-.018),r,0,dark,12);
  }
  function palm(x,y,z,H,far=false){
    const a=R()*6.28,lean=(R()*.13+.034)*H;
    const trunk=t=>[x+lean*sin(a)*t*t,y+H*t,z+lean*cos(a)*t*t];
    const r=.039*H;
    for(let i=0;i<13;i++){
      const t=i/13,w=r*(1.2-.38*t+.36*Math.pow(1-t,12));
      stem(trunk(t),trunk(t+1/13),w,w*.93,bark,8);
      for(let j=0;!far&&j<7;j++){
        const base=trunk(t),p=j*.898+i*.42;
        const at=(s,u,v)=>[base[0]+cos(p+s)*w*u,base[1]+v*w,base[2]+sin(p+s)*w*u];
        tri(at(-.45,1,.6),at(0,1.19,.04),at(.45,1,.6),tint(wood,.72+R()*.54));
        tri(at(-.45,1,.6),at(.45,1,.6),at(0,1.05,1.64),tint(wood,.82+R()*.5));
      }
    }
    // Younger spears stand upright. Outer fronds bow under their own
    // weight. Pinnae spring from alternate sides of a curved rachis.
    const top=trunk(1);
    for(let j=0;j<24;j++){
      const t=j/24,b=a+j*2.4+R()*.16,L=H*(.49+.16*sin(t*PI)+R()*.1);
      const c=Nt(j<3?'#af8a48':j<9?'#446239':j<18?'#5d813c':'#87994c');
      const at=(u,v=0)=>{
        const out=L*(u*(1.05-.78*t*t)-.37*u*u*(1-t)),side=v+.06*L*u*u;
        return [top[0]+cos(b)*out-sin(b)*side,top[1]-r*(1-t)+L*u*(.31+.83*t-u*(.98-.56*t)),top[2]+sin(b)*out+cos(b)*side];
      };
      if(far){
        for(let i=0;i<4;i++)for(const d of [-1,1]){
          const t=i/4;
          tri(at(t),at(t+.25),at(t+.24,d*L*.12),c,.36);
        }
        continue;
      }
      for(let i=0;i<7;i++)stem(at(i/7),at((i+1)/7),r*(.22-.026*i),r*(.19-.026*i),tint(c,1.32),3);
      for(let i=0;i<19;i++)for(const side of [-1,1]){
        const u=.055+i*.046+R()*.016,w=side*L*(.055+.14*sin(u*PI))*(.79+R()*.31);
        const p=at(u),q=at(u+.051),k=at(u+.068,w*.53),end=at(u+.134,w);
        k[1]+=.08*Math.abs(w);end[1]-=Math.abs(w)*(.15+.65*R());
        const col=tint(c,.75+R()*.62);
        m.tri(p,q,k,col,0,0,.13);m.tri(k,q,end,tint(col,1.13),.13,0,.6);
      }
    }
    for(let j=0;!far&&j<4;j++){
      const b=a+j*1.71,p=[top[0]+r*2.2*cos(b),top[1]-r*1.9,top[2]+r*2.2*sin(b)];
      stem(top,p,.028,.016,straw);
      for(let i=0;i<10;i++){
        const q=[p[0]+r*.58*cos(i*2.4),p[1]-R()*r,p[2]+r*.58*sin(i*2.4)];
        stem(q,[q[0],q[1]-.23,q[2]],.045,.011,i%2?clay:Nt('#cc8322'),4);
      }
    }
  }
  function bush(x,y,z,S,tree){
    const base=[x,y,z],fork=[x+.13*S,y+S*.84,z-.16*S];
    if(tree){stem(base,fork,.17*S,.107*S,bark,8);stem(base,[x-.09*S,y+.62*S,z],.13*S,.07*S,wood)}
    const colors=(tree?['#505e2f','#80904b','#98a768','#636f37']:['#304f34','#557335','#698342','#8e9f50']).map(Nt);
    for(let j=0;j<(tree?8:6);j++){
      const a=j*2.4+R()*.35,h=S*(.48+R()*.71),r=S*(.31+R()*.59);
      const from=tree?fork:base;
      const tip=[from[0]+r*cos(a),from[1]+h,from[2]+r*sin(a)];
      const joint=mix(from,tip,.54);joint[1]-=.13*S;
      stem(from,joint,S*.061,S*.038,bark);stem(joint,tip,S*.038,S*.013,wood);
      for(let k=0;k<6;k++){
        const b=a+k*2.4,l=S*(.18+R()*.24);
        const start=mix(joint,tip,.27+k*.14),end=[start[0]+cos(b)*l,start[1]+S*(.17+.28*R()),start[2]+sin(b)*l];
        stem(start,end,.017*S,.004*S,bark,3);
        for(let i=0;i<17;i++){
          const o=mix(start,end,R()),ang=i*2.4+b,L=S*(.1+.18*R()),w=L*(tree?.32:.19);
          const u=cos(ang),v=sin(ang),p=[o[0]+u*L,o[1]+L*(R()-.3),o[2]+v*L];
          const at=d=>[o[0]+.42*u*L+d*w*v,o[1]+w*.47,o[2]+.42*v*L-d*w*u];
          const c=colors[(i+j)%4];
          m.tri(o,at(1),p,c,0,.1,.26);m.tri(o,p,at(-1),tint(c,1.23),0,.26,.1);
        }
        if(!tree&&k>2)for(let i=0;i<5;i++){
          const petal=d=>[end[0]+.073*S*cos(d),end[1]+.04*S,end[2]+.073*S*sin(d)];
          tri(end,petal(i*1.257),petal((i+1)*1.257),i%2?Nt('#ed977a'):Nt('#d65a50'),.18);
        }
      }
    }
  }
  function strand(x,z,S){
    for(let j=0;j<9;j++){
      const u=x+S*(R()-.5)*2.2,v=z+S*(R()-.5)*.9;
      for(let i=0;i<21;i++){
        const a=i*2.4+R(),h=(.13+R()*.42)*S,w=S*.027;
        const mid=[u+cos(a)*.24*h,h*.78,v+sin(a)*.24*h];
        const tip=[u+cos(a)*h*.66+.16*h,h*(.74+R()*.59),v+sin(a)*.66*h];
        const c=Nt(['#9c9d58','#bca158','#788049','#586637'][i%4]);
        tri([u,0,v],[mid[0]+w,mid[1],mid[2]+w*sin(a)],mid,c,.15);
        tri(mid,[mid[0]+w,mid[1],mid[2]+w*sin(a)],tip,tint(c,1.16),.45);
      }
    }
  }
  if(kind==='date'){palm(0,0,0,4.95+R()*1.55);strand(0,0,.84)}
  if(kind==='fig'){
    stem([0,0,0],[0,.084,0],.95,.88,salt,12);
    stem([0,.084,0],[0,.087,0],.82,0,dark,12);
    mhAlexFig(m,0,0,.90,seed);
    strand(0,0,.63);
  }
  if(kind==='olive'){bush(0,0,0,1.85,true);strand(.4,0,.76)}
  if(kind==='planter'){pot(0,0,.47,.62);bush(0,.6,0,.86,false)}
  if(kind==='young'){pot(0,0,.53,.62);palm(0,.59,0,2.57+R()*.9)}
  if(kind==='strand')strand(0,0,1);
  if(kind==='reef'){
    for(let i=0;i<27;i++){
      const x=(i%9-4)*1.32+R()*.61,z=-Math.floor(i/9)*.91;
      const h=R()*.69-.11+z*.37,r=.59+R()*.74;
      const c=tint(salt,.41+R()*.48);
      const at=(j,t)=>[x+r*(t?.71:1.28)*cos(1.0472*j+i),t?h+.13*sin(j*2+i):-2.8,z+r*(t?.58:1.03)*sin(1.0472*j+i)];
      for(let j=0;j<6;j++){
        quad(at(j,0),at(j,1),at(j+1,1),at(j+1,0),tint(c,.76+R()*.32));
        tri(at(j,1),[x,h+.22,z],at(j+1,1),c);
      }
    }
  }
  if(kind==='nets'){
    for(const d of [-1,1]){
      stem([d*1.9,0,0],[d*2,2.5,0],.085,.057,wood,7);
      stem([d*1.9,0,-.81],[d*1.96,1.4,0],.054,.04,bark);
    }
    const pt=(t,u)=>[(t-.5)*(3.96-.57*u),2.34-.39*sin(t*PI)-u*(1.56+.17*sin(t*9)),.32*sin(PI*t)*sin(u*4)+u*.11];
    for(let i=0;i<20;i++){
      stem(pt(i/20,0),pt((i+1)/20,0),.028,.028,bark);
      if(i%2===0)stem(pt(i/20,0),pt(i/20+.038,0),.079,.073,i%3?straw:clay);
      for(let j=0;j<9;j++)for(let d=0;d<2;d++)
        stem(pt((i+d)/20,j/9),pt((i+1-d)/20,(j+1)/9),.009,.009,j%3?wood:bark,3);
    }
    for(let i=0;i<3;i++){
      const x=i*.59-1.18,z=.45+R()*.18,h=.39+R()*.25;
      for(let j=0;j<9;j++)stem([x,j*h/9,z],[x,(j+1)*h/9,z],.17+j*.013,.18+j*.013,j%2?wood:straw,10);
      stem([x,h,z],[x,h-.086,z],.26,.01,dark,10);
      for(let j=0;j<8;j++)stem([x+.18*cos(j*.785),0,z+.18*sin(j*.785)],[x+.285*cos(j*.785),h,z+.285*sin(j*.785)],.012,.012,bark,3);
    }
    const coil=t=>[1+.38*cos(t),.029+.0026*t,.73+.31*sin(t)];
    for(let i=0;i<78;i++)stem(coil(i*.39),coil((i+1)*.39),.023,.023,straw,4);
  }
  if(kind==='house'){
    const H=3.1+R()*1.36,c=tint(salt,.86+R()*.31),paint=seed%2?blue:red;
    block(0,0,-.55,7.76,H,6.7,c);
    block(0,.06,-.55,7.8,.58,6.74,tint(clay,.85));
    block(0,.67,-.55,7.81,.086,6.75,paint);
    block(0,H,-.55,8.05,.19,7,wood);
    block(0,H+.19,-.55,7.95,.25,6.9,c);
    if(seed%3)block(-1.45,H+.44,-1.6,3.45,1.27,3.26,tint(c,.85));
    for(let i=-5;i<=5;i++)block(i*.7,H-.16,2.83,.15,.18,.44,bark);
    for(const side of [-1,1]){
      for(let i=-1;i<2;i++){
        block(3.894*side,1.61,i*1.85-.51,.055,.88,.69,dark);
        block(3.91*side,1.53,i*1.85-.51,.13,.09,.92,wood);
      }
      block(side*2.49,1.36,2.82,1,1.07,.06,dark);
      for(let i=-2;i<=2;i++)block(side*2.49+i*.18,1.36,2.88,.06,1.07,.08,wood);
      block(side*2.49,1.25,2.91,1.27,.13,.28,salt);
    }
    block(0,0,2.84,1.57,2.36,.12,bark);
    for(let i=-3;i<=3;i++)block(.2*i,0,2.92,.18,2.25,.083,i%2?wood:tint(wood,.8));
    block(0,2.33,2.94,2.02,.19,.28,paint);
    for(const d of [-1,1])stem([d*3.2,0,3.87],[d*3.2,2.67,3.87],.078,.062,wood);
    const edge=(i,t)=>[(i-7)*.5,2.99-.39*t-.19*sin(PI*i/14),2.79+1.27*t];
    for(let i=0;i<14;i++){
      const a=edge(i,1),b=edge(i+1,1),d=i%3?paint:salt;
      quad(edge(i,0),a,b,edge(i+1,0),d);
      tri(a,b,[a[0]+.25,a[1]-.2,a[2]],tint(d,.84));
    }
    pot(-2.7,3.34,.42,.81);pot(-1.8,3.26,.28,.59);
  }
  return m;
}

// The field and the study share the same meshes. In the study the trees
// stand on the island's west approach at the scale of its buildings.
function mhPharosGardenStudy(m){
  m.islandWalk=true;mhHarbourStudy(m,'pharos');
  const add=(kind,x,z,s,seed)=>{
    const {P,C}=mhIslandDetail(kind,seed);
    for(let i=0;i<P.length;i+=9){
      const v=j=>[x+s*P[i+j],s*P[i+j+1],z+s*P[i+j+2]];
      const a=v(0),b=v(3),c=v(6),col=C.slice(i,i+3);
      m.tri(a,b,c,col,null,11);
    }
  };
  add('date',-77,14,1.53,2);add('date',-67,24,1.19,4);
  add('olive',-72,11,1.23,8);add('olive',-59,13,1.27,3);
  add('nets',-75,23,1.1,2);add('planter',-76,15,1.31,1);
  add('house',-78,6,1.19,2);add('house',-64,6,1.02,3);
  for(let i=0;i<12;i++)add('strand',-79+i*1.94,i%2?24:13,1.38,i);
}
