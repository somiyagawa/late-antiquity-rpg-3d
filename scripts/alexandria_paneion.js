// Alexandria's groves. Species, spacing and hand-watered earth basins are
// conjectural. Local units are 1.85 m, at the scale of the district maps.
// Keep the base on the existing paving, with no edits to paths or story RNG.
function axGroveTree(e,h,x,y,s,isPalm,seed,compact=false){
  const {sin,cos,PI}=Math, tau=2*PI, {St,we}=h, leaf=we.foliage;
  let state=(seed^0x4fc17)>>>0;
  const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const tint=(c,v)=>c.map(n=>n*v);
  const base=[x,.013,y], below=[x,-6,y];
  const move=(v,a,r,dy=0)=>[v[0]+cos(a)*r*s,v[1]+dy*s,v[2]+sin(a)*r*s];
  const lerp=(p,q,t)=>p.map((n,i)=>n+(q[i]-n)*t);
  const bark=St(isPalm?'#795237':'#726051'), straw=St('#ba8d52');
  // Tapered branch in its own axial plane, even for near-horizontal wood.
  function stem(p,q,r,t,c,n=5){
    const a=Math.atan2(q[2]-p[2],q[0]-p[0]);
    const tilt=Math.atan2(q[1]-p[1],Math.hypot(q[2]-p[2],q[0]-p[0]));
    const ring=(v,w,k)=>{
      const d=tau*k/n, u=w*cos(d);
      return move(move(v,a,-u*sin(tilt),u*cos(tilt)),a+PI/2,w*sin(d));
    };
    const mid=lerp(p,q,.5);
    for(let i=0;i<n;i++)e.quad(ring(p,r,i),ring(p,r,i+1),ring(q,t,i+1),ring(q,t,i),
      tint(c,.84+.21*(i%2)),we.wood,mid);
  }
  const phase=rand()*tau;
  // Dark soil inside an uneven tamped lip. Break up the edge with low
  // tussocks and a few pale chips where the rim has crumbled.
  const earth=St(rand()<.55?'#765238':'#946343'),lip=St('#b08356'),chip=St('#d5b48b');
  const middle=move(base,0,0,.017);
  const ridge=Array.from({length:14},(_,j)=>{
    const a=phase+j*tau/14, r=.385+.034*rand(), height=.055+.052*rand();
    return [move(base,a,r-.09,.026),move(base,a,r,height),move(base,a,r+.052,-.003)];
  });
  const blades=['#899651','#718243','#b4a556','#4a6634'].map(St);
  for(let j=0;j<ridge.length;j++){
    const [a,b,c]=ridge[j],[d,f,g]=ridge[(j+1)%ridge.length];
    e.tri(middle,a,d,tint(earth,.88+rand()*.14),we.earth,below);
    e.quad(a,b,f,d,tint(earth,1.18),we.earth,below);
    e.quad(b,c,g,f,tint(lip,.9+.10*rand()),we.earth,below);
    if(j%4===1){
      const p=lerp(b,c,.46), k=move(p,phase,.043,.032);
      e.tri(b,lerp(b,f,.35),k,chip,we.rock,below);
      e.tri(k,lerp(b,f,.35),c,tint(chip,.82),we.rock,below);
    }
    if(rand()<.55)continue;
    const foot=lerp(a,d,.52);
    for(let i=0;i<(compact?3:7);i++){
      const ang=phase+2.4*i+j,L=.08+.163*rand(),w=.012+.013*rand();
      const mid=move(foot,ang,L*.20,L*.66), tip=move(foot,ang,L*.54,L*(.6+rand()*.51));
      const side=move(mid,ang+PI/2,w);
      e.tri(foot,side,mid,blades[i%4],leaf,below);
      e.tri(mid,side,tip,tint(blades[i%4],1.13),leaf,below);
    }
  }

  if(isPalm){
    const height=3.24+1.53*rand(),lean=.14+.23*rand();
    const axis=t=>move(base,phase,lean*t*t,height*t);
    // Scars of old leaf bases rise in alternating courses on a bowed stem.
    for(let i=0;i<14;i++){
      const t=i/14,p=axis(t),q=axis(t+1/14),r=.131+.038*(1-t)**6;
      stem(p,q,r,r*.98,bark,7);
      for(let j=0;j<7;j++){
        const a=phase+j*tau/7+i*.45,m=lerp(p,q,.52);
        const l=move(m,a-.47,r), right=move(m,a+.47,r);
        e.tri(l,move(p,a,r*.99),right,tint(bark,1.07),we.wood,m);
        e.tri(l,right,move(q,a,r*1.17),tint(straw,.65+.30*rand()),we.wood,m);
      }
    }
    // Younger, upright fronds inside the arch of the older leaves.
    const top=axis(1), greens=['#998048','#536537','#62803e','#85974b'].map(St);
    for(let i=0;i<19;i++){
      const u=i/19, angle=i*2.4+phase+.17*rand(),length=1.63+.53*rand();
      const col=greens[i<2?0:i<8?1:i<15?2:3];
      const rib=t=>move(top,angle,length*t*(1-.77*u*u-.15*t),
        -.14*(1-u)+length*t*(.26+.76*u-(.85-.42*u)*t));
      for(let j=0;j<6;j++){
        const from=j/6,to=(j+1)/6;
        const edge=t=>move(rib(t),angle+PI/2,.047-.042*t);
        e.quad(rib(from),edge(from),edge(to),rib(to),tint(col,1.22),leaf,below);
      }
      for(let j=0;j<12;j++)for(const side of [-1,1]){
        const t=.08+.067*j+.017*rand(), reach=.07+(.19+.075*rand())*sin(t*PI);
        const start=rib(t), next=rib(t+.071);
        const fold=move(rib(t+.08),angle+side*PI/2,.58*reach,.045);
        const tip=move(rib(t+.16),angle+side*PI/2,reach,reach*(-.5+.44*rand()));
        e.tri(start,next,fold,tint(col,.8+.36*rand()),leaf,below);
        e.tri(fold,next,tip,tint(col,.92+.31*rand()),leaf,below);
      }
    }
    return;
  }

  // A divided grey trunk, squat at the base, carrying staggered fans of
  // boughs. Dark, irregular leaf masses under sprays of sunlit leaves.
  const knee=move(base,phase,.085,.64),fork=move(knee,phase+1.3,.075,.41+.31*rand());
  stem(base,knee,.22,.147,bark,9);
  stem(knee,fork,.16,.128,bark,9);
  for(let i=0;i<5;i++)stem(move(base,phase+i*1.26,.304),lerp(base,knee,.77),.077,.061,bark,4);
  const greens=['#4b6a39','#62793a','#819348','#95a656','#6f8844'].map(St);
  const high=1.34+.55*rand();
  for(let i=0;i<(compact?6:7);i++){
    const a=phase+i*2.4+.41*rand(), r=i===(compact?5:6)?.18:1+.63*rand();
    const elbow=move(fork,a,r*.44,.52+rand()*.21);
    const tip=move(elbow,a+.38*rand(),r*.54,high*(i===(compact?5:6)?.93:.29+.45*rand()));
    stem(fork,elbow,.094,.063,bark);
    stem(elbow,tip,.068,.028,bark);
    for(let j=0;j<(compact?2:3);j++){
      const angle=a+(j-(compact?.5:1))*1.8;
      const end=move(tip,angle,.35+.2*rand(),.28+.28*rand());
      stem(tip,end,.037,.014,bark,4);
      const shade=move(end,angle,.018,-.27), sun=move(end,angle,-.09,.38+.2*rand());
      const rim=Array.from({length:7},(_,k)=>move(end,angle+tau*k/7,.5+.26*rand(),rand()*.29-.13));
      for(let k=0;k<7;k++){
        const p=rim[k],q=rim[(k+1)%7];
        e.tri(shade,p,q,tint(greens[0],.64+.25*rand()),leaf,end);
        e.tri(sun,p,q,tint(greens[1],.78+.23*rand()),leaf,end);
        for(let l=0;l<(compact?1:3);l++){
          const o=lerp(lerp(p,q,rand()),l===0?shade:sun,rand()*.91);
          const b=angle+tau*(k+rand())/7,L=.16+.20*rand(),w=L*(.23+.21*rand());
          const mid=move(o,b,.48*L,.10);
          const outer=move(o,b,L,L*(l===0?-.32:.75*rand()));
          const col=greens[l===0?k%2:2+(k+j+l)%3];
          e.tri(o,move(mid,b+PI/2,w),outer,col,leaf,end);
          e.tri(o,outer,move(mid,b-PI/2,w),tint(col,.84),leaf,end);
        }
      }
    }
  }
}
