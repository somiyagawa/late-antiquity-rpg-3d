// Run the shipped Memphis scene and its Three.js transforms without a GPU.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(require('node:path').join(__dirname,'..',f),'utf8');
const engine=read('public/assets/modules/mihr3d-engine.js');
const sites=read('public/assets/modules/monument-sites.js');
const window={}, INTERIOR_ZONES={};
const env={window,INTERIOR_ZONES,OVERWORLD_ZONES:{},lore:(z,id,x,y)=>z.furniture.push({id,x,y}),
  talker:(z,id,name,sprite,[x,y])=>z.npcs.push({id,x,y}),
  challenger:({id},z,[x,y])=>z.npcs.push({id,x,y})};
vm.runInNewContext(sites.slice(sites.indexOf('/*mh-memphis-ptah*/'),sites.indexOf('/*mh-memphis-ptah-end*/')),env);
const zone=INTERIOR_ZONES.memphis_ptah_south;
vm.runInNewContext(engine.replace('window.Mihr3D={','window.test={S0,m0,O,on};window.Mihr3D={'),
  {window,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {S0,m0,O,on}=window.test;
const data=S0(zone);
const mat=new on({vertexColors:true});
const city=m0({zone,data,mats:{world:mat,monument:mat,scatter:mat,foliage:mat},quality:'low'});

assert.ok(engine.includes(read('scripts/memphis_apis.js')));
assert.ok(engine.includes('qe?.apis?.(Q,ee,De)'));
const bull=city.group.getObjectByName('memphis-apis');
const head=bull.getObjectByName('neck and head'),ear=head.getObjectByName('ear');
const jaw=head.getObjectByName('jaw'),tail=bull.getObjectByName('tail');
const step=city.info.apis;
assert.equal(zone.grid[38].slice(82,84),'LL');
// Reach the viewing area from the town entrance without crossing any prop or NPC.
const blocked=new Set([...zone.npcs,...zone.furniture].map(p=>p.x+','+p.y));
const queue=[[zone.spawn.x,zone.spawn.y]],seen=new Set();
for(const [x,y] of queue){
  const key=x+','+y;
  if(seen.has(key)||blocked.has(key)||zone.grid[y]?.[x]!=='.')continue;
  seen.add(key);
  queue.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]);
}
for(const z of [37,38,39])assert.ok(seen.has('81,'+z));
const meshes=[];
let triangles=0,disposed=0;
bull.traverse(q=>{
  if(!q.isMesh)return;
  meshes.push(q);
  const g=q.geometry,n=g.attributes.position.count;
  for(const attr of ['normal','color','sway'])assert.equal(g.attributes[attr].count,n);
  g.addEventListener('dispose',()=>disposed++);
  triangles+=n/3;
});
assert.ok(meshes.length<=6&&triangles<6500);
const point=new O();
function checkBounds(){
  bull.updateMatrixWorld(true);
  let low=Infinity;
  for(const mesh of meshes){
    const p=mesh.geometry.attributes.position;
    for(let i=0;i<p.count;i++){
      point.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);
      assert.ok(point.x>=81.5&&point.x<=83.5&&Math.abs(point.z-38)<=.5);
      low=Math.min(low,point.y);
    }
  }
  assert.ok(Math.abs(low-.03)<1e-6);
}
for(const hz of [10,30,60]){
  const approach=(x,z,t)=>{
    for(let i=1;i<=hz;i++)step({x,z},1/hz,t+i/hz);
    checkBounds();
  };
  step({x:63,z:61},1/hz,0);
  assert.equal(bull.visible,false);
  approach(77,38,0);
  assert.ok(bull.visible&&head.rotation.x>.15);
  const relaxed=ear.rotation.z,chew=jaw.rotation.x,swish=tail.rotation.z;
  approach(81,38,1);
  assert.ok(head.rotation.x<0&&ear.rotation.z<relaxed-.1);
  assert.ok(jaw.rotation.x!==chew&&tail.rotation.z!==swish);
  approach(81,37,2);
  assert.ok(head.rotation.y<-.4);
  approach(81,39,3);
  assert.ok(head.rotation.y>.4);
  approach(77,38,4);
  assert.ok(Math.abs(head.rotation.y)<.07&&head.rotation.x>.12);
}
const ears=head.children.filter(m=>m.name==='ear');
assert.equal(ears.length,2);
for(const m of ears){
  const attr=m.geometry.attributes;
  for(let i=0;i<attr.normal.count;i++){
    assert.ok(point.fromBufferAttribute(attr.normal,i).length()>.99);
  }
}
for(const hz of [10,30,60]){
  let t=0;
  function hold(x,z,seconds){
    for(let i=0;i<Math.round(hz*seconds);i++){
      t+=1/hz;
      step({x,z},1/hz,t);
    }
    checkBounds();
  }
  // Wait on either side, then take a step across the bull's sightline.
  // Small position jitter must not keep the neck locked on the visitor.
  for(const side of [-1,1]){
    const z=38+side;
    hold(81,z,1);
    assert.ok(side*head.rotation.y>.4);
    const high=step.focus.y;
    for(let i=0;i<5*hz;i++)hold(81+(i%2?.01:-.01),z,1/hz);
    assert.ok(Math.abs(head.rotation.y)<.14&&head.rotation.x>.09);
    assert.ok(step.focus.y<high-.04);
    let peaks=0,prev=jaw.rotation.x,lateral=0;
    for(let i=0;i<6*hz;i++){
      step({x:81,z},1/hz,t+=1/hz);
      if(prev<.03&&jaw.rotation.x>=.03)peaks++;
      prev=jaw.rotation.x;
      lateral=Math.max(lateral,Math.abs(jaw.rotation.y));
    }
    assert.equal(peaks,7);
    assert.ok(lateral>.022);
    const relaxed=head.rotation.y;
    hold(81,38-side,1/hz);
    assert.ok(Math.abs(head.rotation.y-relaxed)<.27);
    hold(81,38-side,.9);
    assert.ok(side*head.rotation.y<-.4&&Math.abs(jaw.rotation.y)<.01);
    hold(81,38-side,5);
    step({x:63,z:61},1/hz,t);
    hold(81,38-side,1);
    assert.ok(side*head.rotation.y<-.4,'fresh attention after culling');
  }
  // Approach from each rear quarter. The ear leads the head, which
  // settles without tracking a visitor in the blind spot.
  for(const side of [-1,1]){
    const ear=ears[side>0?1:0],z=38+side;
    step({x:51,z:38},1/hz,t);
    hold(83,z,.1);
    assert.ok(side*ear.rotation.y>.53&&Math.abs(head.rotation.y)<.12);
    hold(83,z,.6);
    assert.ok(side*head.rotation.y>.31);
    hold(83,z,2);
    assert.ok(Math.abs(head.rotation.y)<.07);
    hold(83.35,z,.7);
    assert.ok(side*head.rotation.y>.23);
    hold(84,38,1);
    assert.ok(Math.abs(head.rotation.y)<.08);
  }
  // Walk round the rear on either side, pause, then take a further step.
  for(const side of [-1,1]){
    const near=ears[side>0?1:0],far=ears[side>0?0:1];
    const z=38+side;
    assert.ok(seen.has('84,'+z));
    hold(80,z,1);
    for(let i=1;i<=hz*2;i++){
      t+=1/hz;
      step({x:80+2*i/hz,z},1/hz,t);
      if(i%Math.ceil(hz/5)===0)checkBounds();
    }
    assert.ok(near.rotation.y*side>.85&&Math.abs(far.rotation.y)<.03);
    assert.ok(Math.abs(head.rotation.y)<.17);
    hold(84,z,2.6);
    assert.ok(Math.abs(near.rotation.y)<.01);
    hold(83.99,z,.4);
    assert.ok(Math.abs(near.rotation.y)<.01);
    hold(83.65,z,.3);
    assert.ok(near.rotation.y*side>.93);
    hold(84,38,.6);
    assert.ok(Math.abs(ears[0].rotation.y+ears[1].rotation.y)<.06);
    step({x:63,z:61},1/hz,t);
    assert.equal(bull.visible,false);
    hold(81,38,.5);
    assert.ok(near.rotation.y*side<-.15);
  }
}
// Compare a full swish with the undeformed tail at the same time.
// Mesh coordinates above the bend stay fixed, with no cumulative drift.
const {position:P,normal:N}=tail.geometry.attributes;
step({x:72,z:38},.1,0);
const rest=P.array.slice(),t0=1.86;
step({x:81,z:38},.1,t0);
const bent=P.array.slice();
let displacement=0;
for(let i=0;i<rest.length;i+=3){
  if(rest[i+1]>=-.35)assert.equal(rest[i],bent[i]);
  displacement=Math.max(displacement,Math.abs(rest[i]-bent[i]));
  assert.ok(Math.abs(Math.hypot(N.array[i],N.array[i+1],N.array[i+2])-1)<.002);
}
assert.ok(displacement>.12&&displacement<.37,displacement);
for(let i=0;i<80;i++)step({x:81,z:38},.05,i*.05);
step({x:72,z:38},.1,4);
assert.deepEqual(P.array,rest);
step({x:81,z:38},.1,t0);
assert.deepEqual(P.array,bent);
city.dispose();
assert.equal(disposed,meshes.length);
console.log('Memphis Apis: entrance, settling, chewing, renewed attention, clearance, return and disposal OK',meshes.length,triangles);
