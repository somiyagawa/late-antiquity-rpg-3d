const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const a=fs.readFileSync(require('node:path').join(__dirname,'../public/assets/modules/mihr3d-engine.js'),'utf8').replace('window.Mihr3D={','window.test={mhMoveBeast,mhBeastSlots,mhAnimalNotice,mhStreetTalk,mhAnimalParts,mhAnimalPose,MH_ANIMALS,Vc,P0,mhDressSpec,mhBearingSpec,mhAlexPedestrian,O};window.Mihr3D={')
const w={};
vm.runInNewContext(a,{window:w,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {mhAnimalParts,mhAnimalPose,MH_ANIMALS}=w.test;


const {mhMoveBeast,mhBeastSlots,mhAnimalNotice,mhStreetTalk,O}=w.test;
const hero={x:5,z:4,radius:.11},S=.243;
const street={hero,people:[hero]};
for(const kind of ['donkey','dog','camel'])for(const hz of [10,30,60])for(const narrow of [false,true]){
 const h={position:new O(),scale:{x:S},rotation:{y:0}};
 const a={kind,walks:true,hold:h,root:{position:new O(),rotation:{y:0}},phase:2,
   sp:{x0:2,x1:8,z0:4,z1:4,len:6,v:.48,ph:0,s:S}};
 const zone={__mhStreetFrame:{hero,people:[hero],bodyFits:(x,z)=>!narrow||Math.abs(z-4)<.03}};
 let far=0,back=false,meters=0,stopped=0;
 for(let i=0;i<hz*37;i++){
   const x=h.position.x,z=h.position.z,yaw=h.rotation.y;
   mhMoveBeast(a,i/hz,zone,S,0);
   const slots=mhBeastSlots(a);
   zone.__mhStreetFrame.people=[hero,...slots];
   assert.ok(a.started);
   for(const q of slots)assert.ok(Math.hypot(q.x-5,q.z-4)>=q.radius+hero.radius-1e-7,kind+' overlap');
   if(i){
     const d=Math.hypot(h.position.x-x,h.position.z-z);
     meters+=d/S;
     assert.ok(a.walkU/.55>=meters-.00001&&a.walkU/.55-meters<.02,kind+' stride '+(a.walkU/.55-meters));
     if(!d&&!a.walkPace)stopped++;
     assert.ok(Math.abs(h.rotation.y-yaw)*hz<5.8,kind+' turn');
   }
   far=Math.max(far,h.position.x);if(far>7.9&&h.position.x<4)back=true;
 }
 assert.ok(narrow?far<5&&far>3&&stopped>hz:back&&stopped>0,kind+' route '+hz+' '+far+' '+narrow);
}
// The fixed feeding spots are shared by the tile and continuous controls.
// Approach from both sides, wait, then withdraw and allow pecking to resume.
mhAnimalParts('hen',{variant:0});
for(const hz of [10,30,60])for(const sign of [-1,1]){
  const m=1/1.85, h={position:new O(2.5,0,3.5),scale:{x:m},rotation:{y:0}};
  const hen={kind:'hen',hold:h,phase:.24,root:{position:new O(),rotation:{y:0}},
    sp:{x0:2.5,z0:3.5,len:0,h:0}};
  const visitor={x:2.5+.5*sign,z:4,radius:.218};
  const f={hero:visitor,people:[visitor,...mhBeastSlots(hen)]};
  const room={id:'alexandria_house_fisher',__mhStreetFrame:f};
  let peck=false,walk=false;
  for(let i=0;i<11*hz;i++){
    const t=i/hz,x=h.position.x,z=h.position.z;
    if(i===hz*3)visitor.x=7;
    mhMoveBeast(hen,t,room,m,0);
    mhAnimalNotice(hen,t,1/hz,h.position.x,h.position.z,h.rotation.y,m,f);
    const pose=mhAnimalPose(hen,t),q=mhBeastSlots(hen)[0];
    assert.deepEqual([pose.dx,pose.dz,pose.yaw],[0,0,0]);
    assert.ok(Math.hypot(q.x-x,q.z-z)<=m*.70/hz+1e-8);
    assert.ok(Math.hypot(q.x-2.5,q.z-3.5)<.165);
    assert.ok(Math.abs(q.x-Math.round(q.x))>q.radius+visitor.radius);
    assert.ok(Math.abs(q.z-Math.round(q.z))>q.radius+visitor.radius);
    if(t>0&&t<3&&hen.walkPace>.5)walk=true;
    if(i===hz*2){
      assert.ok((2.5-q.x)*sign>.1&&q.z<3.4);
      assert.ok(pose.rot.neck[0]<0);
    }
    if(t>5&&pose.rot.neck[0]>.65)peck=true;
  }
  assert.ok(peck&&walk);
  const q=hen.slots[0];
  f.people.push({x:q.x,z:q.z,radius:.22});
  // A pre-existing overlap must not pin the bird in place.
  visitor.x=2.5-.5*sign;
  for(let i=11*hz;i<13*hz;i++)mhMoveBeast(hen,i/hz,room,m,0);
  assert.ok((q.x-h.position.x)*sign<0);
}
// A resting dog wakes, watches a passer-by and settles down again.
const dog={kind:'dog',phase:1,rest:true,asleep:true};
for(let t=0;t<60;t++)mhAnimalNotice(dog,t/30,1/30,4.93,3.8,0,S,street);
assert.ok(dog.wake>.9&&dog.alert>.42&&dog.watch>0);
for(let t=60;t<270;t++)mhAnimalNotice(dog,t/30,1/30,4.93,3.8,0,S,null);
assert.ok(dog.wake<.01&&dog.alert<.01);
const pair=[0,1].map(i=>({p:{len:0},it:{idleSeed:i,pos:{x:i*.67,z:0}},slot:{x:i*.67,z:0},route:{heading:i?-Math.PI/2:Math.PI/2}}));
const spoke=new Set();
for(let i=0;i<300;i++){
 mhStreetTalk(pair,i/30,1/30,[],.45);
 assert.ok(pair.every(q=>q.it.inCircle&&q.it.lookTarget!==q.it.pos));
 assert.ok(pair.filter(q=>q.it.talk>.3).length<2);
 pair.forEach((q,k)=>{if(q.it.talk>.75)spoke.add(k)});
}
assert.equal(spoke.size,2);
// Measure lowest feet on the actual meshes, not only the centre pivot.
for(const kind of Object.keys(MH_ANIMALS)){
 if(MH_ANIMALS[kind].sits){
   const cat={kind,phase:.2,rest:true,watch:.85,alert:.84};
   const pose=mhAnimalPose(cat,.7);
   assert.ok(pose.dx===0&&pose.dz===0&&pose.rot.head[1]>.15);
   continue;
 }
 const parts=mhAnimalParts(kind),a={kind,phase:.61,walkPace:.95,mps:1.4};
 let err=0;
 for(let i=0;i<96;i++){
   a.walkU=i*.55*1.4/60;
   const {rot,lift}=mhAnimalPose(a,i/60);
   let low=Infinity;
   for(const n of ['foreL','foreR','hindL','hindR']){
     if(!parts[n])continue;
     const pitch=rot[n][0],angle=pitch+rot[n+'2'][0],p=parts[n+'2'].mesh.p;
     const [,ky,kz]=parts[n+'2'].at;
     const height=lift+parts[n].at[1]+ky*Math.cos(pitch)-kz*Math.sin(pitch);
     const c=Math.cos(angle),s=Math.sin(angle);
     for(let j=1;j<p.length;j+=3)low=Math.min(low,height+p[j]*c-p[j+1]*s);
   }
   err=Math.max(err,Math.abs(low));
 }
 assert.ok(err<.005,kind+' contact '+err);
}
console.log('Animal clearance, contact, attention, turns and group conversation OK');

// Run the actual hosted cart logic, including the pedestrian in its path.
const game=fs.readFileSync(require('node:path').join(__dirname,'../public/assets/modules/game.js'),'utf8');
const start=game.indexOf(' function onRoad(dt){');
const source=game.slice(start,game.indexOf(' let dirty=false,gait=0',start));
for(const hz of [10,30,60]){
  const v={id:1,x:2,y:4,left:2,right:8,h:Math.PI/2,s:1,speed:0,roll:0};
  const city={__mhBodies:[{x:5,z:4,radius:.11}]},p={x:5,y:6};
  const road=new Function('city','p','cart','traffic','guards','dist',source+';return onRoad')(
    city,p,false,[v],[],(a,b)=>Math.hypot(a.x-b.x,a.y-b.y));
  for(let j=0;j<hz*5;j++)road(1/hz);
  assert.ok(v.x<=3.981&&v.x>=3.97&&v.speed===0);
  const wheels=v.roll;
  road(1/hz);assert.equal(v.roll,wheels);
  city.__mhBodies.length=0;
  let turned=false;
  for(let j=0;j<hz*10;j++){
    const last=v.x,angle=v.h,roll=v.roll;
    road(1/hz);
    assert.ok(Math.abs(v.h-angle)*hz<2.3);
    assert.ok(Math.abs(Math.abs(v.x-last)-(v.roll-roll))<1e-6);
    if(v.s<0&&v.x<6)turned=true;
  }
  assert.ok(turned);
}
console.log('Cart braking, turn and wheel travel OK');

// The folded camel turns away from the visitor without moving its legs.
// Keep the previous side through small changes close to the midline.
for(const hz of [10,30,60])for(const sign of [-1,1]){
 const a={kind:'camel',rest:true,lift:-1,phase:.72};
 const hero={x:sign*.48,z:2.2};
 let i=0;
 function frame(){
   const t=++i/hz;
   mhAnimalNotice(a,t,1/hz,0,0,0,1,{hero,people:[]});
   const pose=mhAnimalPose(a,t);assert.equal(pose.lift,-1);
   return pose.rot;
 }
 for(let j=0;j<hz;j++)frame();
 const r=frame();
 assert.ok(r.neck[0]<-.29&&sign*r.head[1]<-.42);
 for(let j=0;j<hz;j++){hero.x=j%2?.05:-.05;assert.ok(sign*frame().head[1]<-.4)}
 hero.z=4;
 for(let j=0;j<2*hz;j++)frame();
 assert.ok(a.drawBack<.01&&Math.abs(a.turnAside)<.02);
 hero.x=-sign*.48;hero.z=2.2;
 for(let j=0;j<hz;j++)frame();
 assert.ok(sign*frame().head[1]>.42);
}
console.log('Resting dromedary: side choice, centre stability, recovery and re-approach OK');

// A visitor near the muzzle, to either side or along the centre line.
// Changing the facing of the whole rig must rotate the response with it.
for(const hz of [10,30,60])for(const yaw of [0,1.57])for(const side of [-1,1]){
 const a={kind:'donkey',phase:.31,sp:{len:0}},visitor={};
 let t=0;
 function frame(x,z){
   visitor.x=S*(x*Math.cos(yaw)+z*Math.sin(yaw));
   visitor.z=S*(z*Math.cos(yaw)-x*Math.sin(yaw));
   t+=1/hz;
   mhAnimalNotice(a,t,1/hz,0,0,yaw,S,{hero:visitor,people:[]});
   return mhAnimalPose(a,t).rot;
 }
 for(let i=0;i<hz;i++)frame(side*.28,1.76);
 const r=frame(0,1.85);
 assert.ok(r.neck[0]<-.20&&side*r.neck[1]<-.42&&side*r.head[1]<-.44);
 assert.ok((r.pinnaL[0]-r.pinnaR[0])*side>.21);
 for(let i=0;i<hz;i++)assert.ok(side*frame(i%2?.04:-.04,1.85).head[1]<-.41);
 for(let i=0;i<2*hz;i++)frame(0,-1.85);
 assert.ok(a.drawBack<.01&&Math.abs(a.turnAside)<.02);
 a.sp.len=4; a.walks=true;
 for(let i=0;i<hz;i++)frame(0,1.85);
 assert.ok(a.drawBack<.01);
}
console.log('Pack donkey: approach, ears, withdrawal, recovery, walking exclusion OK');
