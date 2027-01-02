// Exercise the actual open boat generator, mooring controls and Three.js rig.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(require('node:path').join(__dirname,'..',p),'utf8');
const game=read('public/assets/modules/game.js'),engine=read('public/assets/modules/mihr3d-engine.js');
for(const part of ['action','dressing'])assert.ok(game.includes(read('scripts/piraeus_'+part+'.js')));
assert.ok(engine.includes(read('scripts/piraeus_boats.js')));
const window={__mh3dMesh:true,__field3dActive:true};
vm.runInNewContext(engine.replace('window.Mihr3D={','window.test={mhPierBoats,ei,on,O};window.Mihr3D={'),
  {window,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {mhPierBoats,ei,on,O}=window.test;
const state={px:7,py:9,pDir:'left'},zone={id:'w_piraeus'};
const ctx={window,state,zone,document:{documentElement:{lang:'ja'}},sceneDetails:()=>[{kind:'boat',x:4.4},{kind:'boat',x:12.7}],
  cone(){},quad(a,b,c,d){for(const v of [a,b,c,a,c,d])ctx.triangles.push(...v,0,1,0,.5,.4,.3,41)},withMaterial(k,fn){fn()},triangles:[],material:5,rgb:()=>[.2,.3,.4]};
const start=game.indexOf('const MW=(()=>'),end=game.indexOf('return W;',start);
vm.runInNewContext(game.slice(start,end)+'return W;})();\n'+read('scripts/piraeus_action.js')+
  read('scripts/piraeus_dressing.js')+'\ndetailDressing(zone,{});',ctx);
const group=new ei(),sink=[],material=new on({vertexColors:true}),deck=ctx.triangles.pierDeck;
assert.equal(ctx.triangles.length,0);
const tick=mhPierBoats(group,deck,-.025,material,sink);
const [west,rope,east,line]=group.children;
assert.equal(group.children.length,4);
const count=group.children.reduce((n,m)=>n+(m.geometry.index||m.geometry.attributes.position).count/3,0);
assert.ok(count<2650);
const action=ctx.mhPierAction;
for(const dir of ['up','down']){
  state.pDir=dir;assert.equal(action(zone),undefined);
}
state.pDir='left';state.py=8;assert.equal(action(zone),undefined);state.py=9;
window.__field3dActive=false;assert.equal(action(zone),undefined);window.__field3dActive=true;
assert.equal(action(zone).verb,'綱を引く');
const vec=new O();
function check(hull,cord,side){
  hull.updateMatrixWorld(true);
  const data=cord.geometry.attributes.position;
  vec.set(-side*1.25,.61,0).applyMatrix4(hull.matrixWorld);
  const tip=new O().fromBufferAttribute(data,48);
  assert.ok(vec.distanceTo(tip)<.018);
  for(const n of data.array)assert.ok(Number.isFinite(n));
  const verts=hull.geometry.attributes.position;
  for(let i=0;i<verts.count;i++){
    vec.fromBufferAttribute(verts,i).applyMatrix4(hull.matrixWorld);
    assert.ok(side*(vec.x-7)>.5&&vec.z>8.5&&vec.z<10.5,'clear pier and quay');
  }
}
for(const hz of [10,30,60]){
  state.pDir='left';action(zone).haul();
  for(let i=0;i<=hz*4;i++){
    tick(i?1/hz:0,i/hz);
    if(i%5===0){check(west,rope,-1);check(east,line,1)}
    if(i===hz){
      assert.ok(west.position.x>5.04&&east.position.x>9.1);
      action(zone).haul(); // no stacking
    }
  }
  assert.ok(west.position.x<4.91);
}
state.pDir='right';ctx.document.documentElement.lang='en';assert.equal(action(zone).verb,'Haul line');
action(zone).haul();tick(1,0);assert.ok(east.position.x<8.95);
if(process.env.BENCH){
 const times=[];
 for(let n=0;n<7;n++){
   const t=performance.now();
   for(let i=0;i<10000;i++)tick(1/60,i/60);
   times.push((performance.now()-t)/10);
 }
 console.log(times.sort((a,b)=>a-b));
}
for(const obj of sink)obj.dispose();
assert.equal(action(zone),undefined);
console.log('Piraeus: both lines, clearance, return, controls and disposal OK',count);
