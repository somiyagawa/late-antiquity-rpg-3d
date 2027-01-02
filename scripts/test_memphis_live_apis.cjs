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
city.dispose();
assert.equal(disposed,meshes.length);
console.log('Memphis Apis: entrance, attention, clearance, return and disposal OK',meshes.length,triangles);
