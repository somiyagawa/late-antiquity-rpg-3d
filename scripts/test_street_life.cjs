// Exercise the hosted rig and schedules without a renderer or a player's save.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=file=>fs.readFileSync(require('node:path').join(__dirname,'..',file),'utf8');
const engine=read('public/assets/modules/mihr3d-engine.js'),window={};
vm.runInNewContext(engine.replace('window.Mihr3D={',
  'window.t={Vc,P0,mhDressSpec,mhBearingSpec,mhAlexPedestrian,mhStreetRoute,mhMakeRoom,O};window.Mihr3D={'),
  {window,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {Vc,P0,mhDressSpec,mhBearingSpec,mhAlexPedestrian,mhStreetRoute:route,mhMakeRoom:avoid,O}=window.t;
const city={id:'alexandria_polis',theme:'alexandria',parentCity:'alexandria',grid:Array(8).fill('..........')};
const p={id:'c4377',x0:1,z0:2,x1:7,z1:2,cx:4,cz:2,len:6,ph:0,v:.24,key:'pattig',townsfolk:true,look:{sex:'m',props:[]}};
for(const hz of [15,30,60,120]){
  const s=mhDressSpec(P0(p.key,p,'egypt'),city,p,false);
  mhBearingSpec(s,city,p,p.key,false);mhAlexPedestrian(s,p);s.polisPortrait=true;
  const f=new Vc(s,null,{x:1,z:2,heading:Math.PI/2});
  f.root.scale.setScalar(.45);
  let paused=false,turn=false,back=false,last=route(p,0);
  for(let i=1;i<=hz*32;i++){
    const r=route(p,i/hz);
    assert.ok(r.x>=1-1e-6&&r.x<=7+1e-6&&Math.abs(r.x-last.x)<=p.v/hz+1e-7);
    paused||=r.pace===0;turn||=r.pivot>.8;back||=r.x<last.x;
    f.routeMotion=r;f.targetHeading=r.heading;f.setPosition(r.x,0,r.z);
    f.update(1/hz,i/hz);
    if(r.pace===0)assert.ok(Math.abs(f.rig.body.position.x)<1e-7);
    last=r;
  }
  assert.ok(paused&&turn&&back);f.dispose();
}
const frame={street:{wagons:[]},npcs:[]};
let shift=0;
for(let i=0;i<75;i++){
  const r=route(p,12.81);
  avoid(r,p,{laneShift:shift},city,{x:4,z:2},frame,[],1/60);
  assert.ok(Math.abs(shift-r.shift)<.04);shift=r.shift;
}
assert.ok(Math.abs(shift)>.32);
const player=mhDressSpec(P0('adda',null,'egypt'),city,null,true);
mhBearingSpec(player,city,null,'adda',true);
player.walkJoints=player.nearPortrait=true;
const f=new Vc(player,null,{heading:0});f.root.scale.setScalar(.45);
let prior=null,contacts=0;
for(let i=0;i<360;i++){
  f.setPosition(0,0,i*.73*.45/60);f.update(1/60,i/60);f.root.updateMatrixWorld(true);
  const foot=f.rig.legs[1].knee.userData.ankle;
  const toe=new O(0,-.04,.122).applyMatrix4(foot.matrixWorld);
  assert.ok(Number.isFinite(toe.y)&&toe.y>-.001);
  if(i>90&&f.stepPhase<.53){
    if(prior){assert.ok(toe.distanceTo(prior)<1e-5);contacts++}
    prior=toe;
  }else prior=null;
}
assert.ok(contacts>60);f.dispose();
console.log('Street turns, clearance and player sandal contact OK.');
