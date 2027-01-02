// Run the hosted visitor poses against the Memphis map and the moving bull.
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
vm.runInNewContext(engine.replace('window.Mihr3D={','window.test={S0,m0,O,on,Vc,P0,mhDressSpec,mhBearingSpec,mhStreetRoute,mhStreetTalk,mhApisVisitors};window.Mihr3D={'),
  {window,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {S0,m0,O,on,Vc,P0,mhDressSpec,mhBearingSpec,mhStreetRoute,mhStreetTalk,mhApisVisitors}=window.test;
const data=S0(zone),mat=new on({vertexColors:true});
const city=m0({zone,data,mats:{world:mat,monument:mat,scatter:mat,foliage:mat},quality:'low'});
const focus=city.info.apis.focus;
for(const src of ['memphis_apis','street_act','street_crowd'])assert.ok(engine.includes(read('scripts/'+src+'.js')));
assert.ok(engine.includes("Me.nearPortrait=ee.watchApis==='show'"));
const observers=zone.crowd.filter(p=>p.watchApis);
const site=window.MH_TRUE_SCALE[zone.id].apis;
const visitors=observers.map(p=>{
  const route=mhStreetRoute(p,0),spec=mhDressSpec(P0(p.key,p,'egypt'),zone,p,false);
  mhBearingSpec(spec,zone,p,p.key,false);
  spec.polisPortrait=true;spec.nearPortrait=p.watchApis==='show';
  const it=new Vc(spec,null,{x:route.x,z:route.z,y:.03,heading:route.heading});
  return {p,route,it,slot:{x:route.x,z:route.z,radius:.218}};
});

const guide=visitors.find(q=>q.p.watchApis==='show'),f=guide.it;
const arm=f.rig.arms.find(a=>a.side===1);
const hero={x:77,z:36,radius:.218},people=[hero,...visitors.map(q=>q.slot)];
let time=0;
function step(dt){
  time+=dt;
  city.info.apis(hero,dt,time);
  mhStreetTalk(visitors,time,dt,people,1);
  mhApisVisitors(visitors,focus,hero,people,dt);
  for(const q of visitors)q.it.update(dt,time,hero);
  f.root.updateMatrixWorld(true);
}
function hand(){
  return arm.elbow.localToWorld(new O(0,-.193,0)).sub(f.pos);
}

assert.equal(visitors.length,3);
for(const {p,route} of visitors){
  assert.equal(p.len,0);
  const dx=site.x-route.x,dz=site.z-route.z;
  assert.ok((dx*Math.sin(route.heading)+dz*Math.cos(route.heading))/Math.hypot(dx,dz)>.999);
}
const face=f.rig.meshes.find(m=>m.geometry.attributes.mhAct);
assert.ok(face);
const pose=face.geometry.attributes.mhAct;
const anchor=f.pos.clone(),north=guide.slot.z-1;
for(const hz of [10,30,60]){
  const dt=1/hz;
  function stay(seconds,x,z){
    hero.x=x;hero.z=z;
    for(let i=0;i<Math.round(seconds*hz);i++)step(dt);
  }
  // No greeting from behind or while merely passing.
  stay(1,75,37);
  for(let i=0;i<3*hz;i++){
    hero.x=75+2*i/hz;hero.z=north;step(dt);
    assert.equal(f.apisVisit.pointing,0);
    assert.equal(f.lookTarget,focus);
  }
  stay(1,80,36);
  const v=pose.version;
  stay(.9,77,north);
  assert.ok(f.look.x>.70);
  assert.ok(f.apisVisit.nod>0);
  assert.ok(pose.version>v);
  assert.equal(f.apisVisit.pointing,0);
  stay(1,77,north);
  assert.equal(f.lookTarget,focus);
  assert.ok(f.apisVisit.pointing>.93);
  assert.ok(hand().x>.32&&hand().y>.59);
  assert.ok(f.pos.distanceTo(anchor)<1e-6);
  // A bystander steps into reach. Withdraw without turning the whole body.
  people.push({x:77.64,z:37,radius:.218});
  step(dt);
  assert.ok(hand().x<.17);
  people.pop();
  stay(2,77,north);
  assert.equal(f.apisVisit.pointing,0);
  for(let i=0;i<3*hz;i++){
    step(dt);assert.equal(f.apisVisit.pointing,0);
  }
  const before=focus.clone();
  stay(1,81,39);
  assert.ok(focus.distanceTo(before)>.08);
  for(const q of visitors)assert.equal(q.it.lookTarget,focus);
  stay(1.9,77,38);
  assert.ok(f.apisVisit.pointing>.93);
  stay(1,77,36.49);
  assert.equal(f.apisVisit.pointing,0);
  stay(1,74,37);
  assert.equal(f.apisVisit.elapsed,0);
}
for(const q of visitors)q.it.dispose();
city.dispose();
console.log('Memphis spectators: orientation, gaze, gesture, clearance and repeat visits OK');
