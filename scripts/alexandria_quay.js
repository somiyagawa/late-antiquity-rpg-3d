// Details outside the traffic lanes. Kept together for distance culling.
const berth=mhRegMesh(),hemp=Ee('#b38d57'),pitch=Ee('#483326');
const line=(a,b,r,c)=>berth.seg(a,b,r,r,c,0,0,6);
for(const side of [-1,1]){
  const x=side*4.46;
  line([x,-.37,.19],[x,.253,.19],.063,pitch);
  line([x,.236,.19],[x,.28,.19],.079,wood);
  for(let j=0;j<3;j++)line([x,.145+j*.021,.19],[x,.166+j*.021,.19],.072,hemp);
  for(const offset of [0,.083]){
    const at=u=>[x*(1-u)+side*(2.53+offset)*u,.176+u*.217-.12*Math.sin(u*Math.PI),.19-2.17*u];
    for(let k=0;k<10;k++)line(at(k/10),at((k+1)/10),.008,offset?wood:hemp);
  }
  const coil=u=>[x+side*.29+Math.cos(u)*(.063+u*.003),.075,.216+Math.sin(u)*(.059+u*.003)];
  for(let k=0;k<64;k++)line(coil(k*.391),coil((k+1)*.391),.008,hemp);
}
for(const x of [-7,-2.4,1.7,7.61,11.3]){
  for(let i=0;i<3;i++){
    const u=x+i*.28;
    plank(berth,u,.159,.18,.26,.21,.24,i%2?light:wood);
    for(const h of [.081,.232])plank(berth,u,h,.18,.27,.022,.255,rim);
    for(const d of [-.105,.105])plank(berth,u+d,.158,.18,.023,.215,.268,hemp);
    line([u-.108,.093,.306],[u+.108,.22,.306],.016,light);
  }
}
// Emporion grain transfer. Fine tiles, relative to the dock mesh. The ship's
// .5 station gives (405, -.25 + 6.8*.064375, 277.8 + .911); the coping
// at z=279.5 stands .10/8 above the paving. Keep the walkway off the road.
const gangX=.12,landZ=-.84,deckZ=-1.91;
const rise=.128/(landZ-deckZ),walkY=z=>.079+(landZ-z)*rise;
const board=(x,w,z0,z1,dy,h,c)=>{
  const pts=Array.from({length:8},(_,i)=>{
    const z=i&4?z0:z1;
    return [x+(i&1?w:-w)*.5,walkY(z)+dy-(i&2?0:h),z];
  });
  for(const [a,b,d,e] of [[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[2,6,7,3],[0,1,5,4]]){
    berth.tri(pts[a],pts[b],pts[d],c,0);berth.tri(pts[a],pts[d],pts[e],c,0);
  }
};
for(const i of [-1,0,1]){
  board(gangX+i*.059,.058,landZ,deckZ,0,.016,Ee(['#9f683d','#be884f','#ad7642'][i+1]));
  if(i)board(gangX+i*.066,.022,landZ-.13,deckZ+.137,-.016,.026,pitch);
}
for(let i=0;i<16;i++){
  const z=landZ-.038-i*.066;
  board(gangX,.176,z,z-.009,.003,.004,light);
}
const flax=Ee('#e2c598'),twine=Ee('#86603d'),grain=Ee('#e4ab4e');
// Uneven, gathered mouths and a seam turning up the side of each bag.
function bundle(x,y,z,s,cloth){
  const rows=[[0,.032],[.025,.051],[.098,.048],[.137,.035],[.16,.011],[.178,.019]];
  const ring=rows.map(([h,r],j)=>Array.from({length:10},(_,k)=>{
    const a=k*Math.PI/5,rr=s*r*(1+Math.sin(4*a+j*.36)*(j<3?.04:.15));
    return [x+.09*s*h+rr*Math.cos(a),y+h*s,z+rr*.86*Math.sin(a)];
  }));
  for(let j=1;j<ring.length;j++){
    const a=ring[j-1],b=ring[j];
    for(let k=0;k<10;k++){
      const n=(k+1)%10;
      berth.tri(a[k],b[k],a[n],cloth,0);berth.tri(b[k],b[n],a[n],cloth,0);
    }
    line(a[2],b[2],.0016,twine);
  }
  for(let k=0;k<10;k++)berth.tri(ring[5][k],ring[5][(k+1)%10],[x+.016*s,y+.168*s,z],twine,0);
  line([x+.014*s,y+.153*s,z],[x+.015*s,y+.163*s,z],.016*s,twine);
}
for(let i=0;i<5;i++){
  bundle(.34+i*.11,.063,-.932,.89+.06*(i%3),i%2?hemp:flax);
  if(i<4)bundle(.391+i*.11,.063,-.834,.84+(i%3)*.08,i%2?flax:hemp);
}
// Measure on deck. No claim about the local unit or capacity.
const measureX=.16,measureZ=-1.974;
for(const [y,r,h,c] of [[.164,.068,.122,wood],[.173,.07,.009,pitch],[.267,.07,.01,pitch],[.285,.071,.008,light]]){
  berth.seg([measureX,y,measureZ],[measureX,y+h,measureZ],r,r,c,0,0,16);
}
berth.seg([measureX,.287,measureZ],[measureX,.302,measureZ],.066,.001,grain,0,0,16);
const dock=mesh(root,berth.geo());dock.position.set(405,.015,280.5);streetDetails.push(dock);

// One porter only at close range. Ct owns and releases him like other
// townsfolk. Keep the empty bag on the same shoulder on the way back.
const carrier={id:'c4377',townsfolk:true,x0:405,z0:280,len:1,look:{sex:'m',props:['sack']}};
const kernels=mhRegMesh(),mouth=new O();
for(let i=0;i<12;i++){
  const x=Math.sin(i*2.4)*.007,z=Math.cos(i*2.4)*.007,y=i/12;
  kernels.seg([x,y,z],[x,y+.082,z],.004,.002,i%3?grain:flax,0,0,4);
}
const pour=mesh(root,kernels.geo(),lit,false);
let loader=null,tipBag=0,emptyBag=0,exchange=0;
function loadGrain(v,time){
  loader=null;pour.visible=false;
  if(Math.hypot(v.x-405,v.y-280)>13)return;
  const t=time%13;
  const step=(a,b)=>mhStep(a,b,t);
  const out=step(.6,4.7),back=step(7.3,10.8);
  const run=.869,start=landZ-.091;
  const z=start-(out-back)*run;
  const x=405+gangX;
  loader=tt('crowd:emporionLoader','pattig',carrier,x,280.5+z);
  // Seven steps each way. Both feet are planted during the turns even
  // when a frame was skipped or the worker has just come into range.
  const gait=loader.spec.alexWalk;
  gait.step=run/(7*loader.root.scale.x*loader.spec.height);
  const stride=(280.5+start-loader.prev.z)/run;
  gait.phase=(.75+3.5*(t<7?stride:2-stride))%1;
  loader.setPosition(x,.015+walkY(z)+.003,280.5+z);
  loader.heading=loader.targetHeading=Math.PI*(1-step(6.48,7.25)+.5*step(10.85,11.5)+.5*step(12.49,13));
  exchange=step(11.41,11.95)-step(12.08,12.68);
  tipBag=step(4.72,5.33)-step(6.06,6.48);
  emptyBag=step(5.38,6.03)-step(11.91,12.3);
  pour.visible=t>=5.35&&t<6.04;
}
function settleGrain(){
  if(!loader)return;
  const {root,rig}=loader,bag=rig.torso.userData.grainBag;
  root.rotation.x=Math.atan(rise);
  // Counter the incline at the waist, bow towards the measure and keep
  // the supporting hand with the gathered end as the sack flattens.
  const bend=tipBag+exchange;
  rig.torso.rotation.x+=.66*bend-root.rotation.x*Math.cos(loader.heading);
  rig.head.rotation.x+=.26*bend;
  rig.arms[1].shoulder.rotation.x-=.87*bend;
  rig.arms[1].elbow.rotation.x-=.48*bend;
  if(bag){
    bag.scale.y=1-.72*emptyBag;
    bag.position.y=.348*(1-bag.scale.y);
    if(pour.visible){
      bag.localToWorld(mouth.set(-.106*(loader.spec.build||1)-.01,.348,.18));
      pour.position.set(mouth.x,.312,mouth.z);
      pour.scale.y=Math.max(.001,mouth.y-.312);
    }
  }
}

// A flock lower over the water than the engine's high, distant birds.
// Break a banked glide with short beats. The carpal joint trails the
// shoulder on the upstroke and the primaries fan out near the downstroke.
const gulls=new ei(),feather=Ee('#f7f6ea'),tip=Ee('#394554'),mantleGrey=Ee('#afbabc');
root.add(gulls);
const gullBody=mhRegMesh(),bill=Ee('#dfa028');
for(const [a,b,r,s] of [[-.071,-.029,.002,.015],[-.029,.005,.015,.017],[.005,.04,.017,.01],[.04,.054,.01,.012],[.054,.064,.012,.006]])
  gullBody.seg([0,Math.max(0,a)*.16,a],[0,Math.max(0,b)*.16,b],r,s,feather,0,0,7);
gullBody.seg([0,.008,.062],[0,.005,.083],.005,.001,bill,0,0,6);
for(const side of [-1,1]){
  gullBody.tri([0,0,-.032],[side*.022,.003,-.083],[0,.004,-.087],feather,0);
  gullBody.seg([side*.011,.012,.055],[side*.013,.012,.055],.002,.001,tip,0,0,4);
}
const birdCore=gullBody.geo(),wings=[];
for(const side of [-1,1]){
  const arm=mhRegMesh(),hand=mhRegMesh();
  const panel=(m,a,b,c,d,color)=>{m.tri(a,b,c,color,0);m.tri(c,b,d,color,0)};
  const wrist=side*.081;
  panel(arm,[side*.005,.002,.027],[side*.005,.005,-.033],[wrist,.012,.02],[wrist,.012,-.018],mantleGrey);
  panel(arm,[side*.005,.005,-.033],[side*.005,.002,-.043],[wrist,.012,-.018],[wrist,.009,-.027],feather);
  const wingtip=[side*.077,-.024,-.056];
  panel(hand,[0,0,.02],[0,-.003,-.027],[side*.047,-.011,-.004],[side*.029,-.012,-.039],mantleGrey);
  for(let i=0;i<5;i++){
    const b=[side*(.045-i*.005),-.012,-.003-i*.008],c=[side*(.04-i*.005),-.012,-.011-i*.008];
    const p=[wingtip[0]-side*i*.011,wingtip[1]+i*.002,wingtip[2]+i*.002];
    hand.tri(b,c,p,i<3?tip:feather,0);
  }
  wings.push([arm.geo(),hand.geo(),wrist]);
}
for(let k=0;k<9;k++){
  const bird=new ei();gulls.add(bird);bird.scale.setScalar(.86+(k%4)*.067);
  mesh(bird,birdCore,lit,false);
  for(const [inner,outer,x] of wings){
    const wing=mesh(bird,inner,lit,false);
    mesh(wing,outer,lit,false).position.set(x,.012,0);
  }
}
function fly(v,t){
  gulls.visible=v.y<322&&Math.abs(v.x-405)<54;
  if(!gulls.visible)return;
  gulls.children.forEach((bird,i)=>{
    const a=t*(.14+i*.007)+i*2.4;
    const phase=t*(10.9+i*.17)+i,amp=Math.max(0,Math.cos(t*.79+i));
    const rise=.26*Math.sin(a*3);
    bird.position.set(405+(10+i)*Math.sin(a),1.03+i*.23+rise-.019*amp*Math.sin(phase),269+5*Math.cos(a)+i*.4);
    bird.rotation.order='YXZ';
    bird.rotation.y=Math.atan2((10+i)*Math.cos(a),-5*Math.sin(a));
    bird.rotation.z=-.17-.13*Math.sin(a)**2;
    bird.rotation.x=-.089*Math.cos(3*a);
    for(let j=1;j<=2;j++){
      const sign=j===1?-1:1,wing=bird.children[j];
      wing.rotation.z=sign*(.06+amp*.51*Math.sin(phase));
      wing.children[0].rotation.z=sign*amp*(.25*Math.sin(phase-.86)-.14);
      wing.children[0].rotation.y=sign*amp*.24*Math.max(0,Math.cos(phase));
    }
  });
}
