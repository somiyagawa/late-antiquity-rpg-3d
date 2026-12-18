const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'), read=p=>fs.readFileSync(path.join(root,p),'utf8');
const manifest=JSON.parse(read('build-manifest.json'));
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
for(const name of ['game.js','mihr3d-engine.js']){
 const s=read('public/assets/modules/'+name);new vm.Script(s);
 assert.equal(sha(s),manifest.modules[name].hosted_sha256);
 assert.ok(read('public/index.html').includes(name+'?v='+sha(s).slice(0,12)));
}
const src=read('scripts/open_world_camera.js');
class Vec{constructor(x=0,y=0,z=0){this.set(x,y,z)}set(x,y,z){Object.assign(this,{x,y,z});return this}copy(p){return this.set(p.x,p.y,p.z)}}
const C={pitchT:.18,yaw:0,walkDist:3.3,walkBoom:1,focus:new Vec,look:new Vec};
const It={fieldFigureScale:1,grid:Array.from({length:20},()=>'.'.repeat(20))};
const o={position:new Vec,fov:34,near:.08,updateProjectionMatrix(){},lookAt(target){this.target=target}};
const context={C,It,o,Ie:[],Gc:()=>false,H:()=>0,qe:{heightAt:()=>0},dn:{},Jn:{update(){}},On:{},yt:(v,a,b)=>Math.max(a,Math.min(b,v)),Math};
vm.createContext(context);vm.runInContext(src,context);
const p=new Vec(8,0,8);
context.mhWalkCamera(1/60,p,1280,720);
assert.ok(o.position.z>10&&o.position.y<2.5&&o.target.z<8,'camera behind and looking forward');
assert.equal(o.fov,63);
const ordinaryDistance=C.dist;
It.grid[9]='........#...........';
context.mhWalkCamera(1/60,p,1280,720);
assert.ok(C.dist<ordinaryDistance&&o.position.z<9,'wall makes camera move inward');
It.grid[9]='.'.repeat(20);
for(let i=0;i<120;i++)context.mhWalkCamera(1/60,p,1280,720);
assert.ok(C.dist>ordinaryDistance*.98,'camera extends smoothly once clear');
C.yaw=Math.PI/2;context.mhWalkCamera(1/60,p,720,1280);
assert.ok(o.position.x<8&&o.target.x>8);
assert.equal(o.fov,69);
assert.ok([o.position.x,o.position.y,o.position.z,C.dist].every(Number.isFinite));
console.log('Third-person camera, nearby wall, recovery, orbit, portrait aspect, hosted syntax and hashes passed.');
const crowdContext={localStorage:{getItem:()=>null}};
vm.createContext(crowdContext);
vm.runInContext(read('scripts/open_world_hud.js'),crowdContext);
const bath={id:'w_carthage_thermae',grid:[
 '..............~~','...F..........~~','...FF......~~.~~','...FF......~~.~~',
 '...FFF.....~~.~~','...FF......~~.~~','...F.......~~.~~','..............~~',
 '..............~~','..............~~','RRRRRRRvRRRRRR~~'
]};
crowdContext.mhBathVisitors(bath);
assert.ok(bath.crowd.length>=4);
const once=bath.crowd;
crowdContext.mhBathVisitors(bath);
assert.equal(bath.crowd,once,'no repeated visitor spawning');
for(const p of bath.crowd){
 for(let j=0;j<=16;j++){
  const t=j/16,x=Math.round(p.x0+(p.x1-p.x0)*t),z=Math.round(p.z0+(p.z1-p.z0)*t);
  assert.ok(!'FRW#~BCTHML'.includes(bath.grid[z][x]));
 }
 assert.ok(p.len>=0&&p.v>0&&p.townsfolk);
}
console.log('Bathhouse visitor paths remain within the walkable grid; no duplicate spawning.');
context.te={active:false};context.me={e:0};
o.position.set(8,1.4,11);
assert.equal(context.mhWalkOccludes(new Vec(8,0,9),p),true);
assert.equal(context.mhWalkOccludes(new Vec(9,0,9),p),false);
assert.equal(context.mhWalkOccludes(new Vec(8,0,7),p),false);
context.te.active=true;
assert.equal(context.mhWalkOccludes(new Vec(8,0,9),p),false);
assert.ok(read('public/landscape.html').includes('mihr3d-engine.js?v='+manifest.modules['mihr3d-engine.js'].hosted_sha256.slice(0,12)));
assert.equal(sha(read('public/index.html')),manifest.index_sha256);
console.log('Companion occlusion, landmark visibility and shared engine reference passed.');

// The Amun ambulatory uses the two existing posts, with no new obstacle.
const portal=read('scripts/amun_portal.js');
assert.ok(read('public/assets/modules/game.js').includes(portal));
let tris=0;
function check(...points){
 for(const [x,y,z] of points){
  assert.ok([x,y,z].every(Number.isFinite));
  assert.ok(x>5.3&&x<10.7&&z>=6.6&&z<7.8);
  if(y<2.35)assert.ok(Math.abs(x-6)<.5||Math.abs(x-10)<.5);
 }
}
vm.runInNewContext(portal+"\namunEastPortal('#cab090')",{
 face(a,b,c){check(a,b,c);tris++},
 quad(a,b,c,d){check(a,b,c,d);tris+=2},
 box(x,y,z,w,h,d){check([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2]);tris+=12}
});
assert.ok(tris>0&&tris<1600);
It.id='pharos_court';
C.yaw=0;
context.mhWalkCamera(.05,new Vec(8,0,9),1024,680);
assert.ok(o.target.y>2.1&&Math.abs(o.fov-72)<.001,'look up to the lintel');
C.yaw=Math.PI;
context.mhWalkCamera(.05,new Vec(8,0,9),1024,680);
assert.ok(o.target.y<.6&&o.fov===63,'ordinary view down the ramp');
C.yaw=0;
context.mhWalkCamera(.05,new Vec(8,0,1),1024,680);
assert.ok(o.target.y<.6&&o.fov===63,'return to normal at the threshold');
It.id='temple_medinet_habu';
C.yaw=0;
context.mhWalkCamera(.05,new Vec(8,0,9),1024,680);
assert.ok(o.target.y>1.4);
for(const x of [7,8]){
  context.mhWalkCamera(.05,new Vec(x,0,6),1024,680);
  assert.ok(o.target.y>1.1 && o.target.y<1.4);
}
C.yaw=Math.PI;
context.mhWalkCamera(.05,new Vec(8,0,6),1024,680);
assert.ok(o.target.y<.6);
C.yaw=0;
context.mhWalkCamera(.05,new Vec(8,0,4),1024,680);
assert.ok(o.target.y<.6);
for(const x of [6,9]){
  It.grid[4]='###.###..###.###';
  C.yaw=0;
  context.mhWalkCamera(.05,new Vec(x,0,3),1024,680);
  assert.ok(o.position.y>1.45 && o.position.z<3.5 && o.target.y>1.6);
  C.yaw=Math.PI;
  context.mhWalkCamera(.05,new Vec(x,0,3),1024,680);
  assert.ok(o.target.y<.6);
}
for(const x of [1,2,3]){
  C.yaw=Math.PI;
  context.mhWalkCamera(.05,new Vec(x,0,3),1024,680);
  assert.equal(o.fov,x===3?63:98);
  if(x!==3)assert.ok(o.position.z>=2.61&&o.target.y>1.6);
}
for(const x of [3,6]){
  C.yaw=Math.sign(5-x)*Math.PI/2;
  context.mhWalkCamera(.05,new Vec(x,0,3),1024,680);
  assert.equal(o.fov,x===3?63:99);
  assert.ok(Math.abs(o.position.x-x)<=.411&&o.target.y>(x===3?1.65:1.5));
  C.yaw=-C.yaw;
  context.mhWalkCamera(.05,new Vec(x,0,3),1024,680);
  assert.equal(o.fov,63);
}
It.grid[0]='################';
for(const x of [6,7,8,9]){
  C.yaw=Math.PI;
  context.mhWalkCamera(.05,new Vec(x,0,1),1024,680);
  assert.ok(o.position.z>.5 && o.target.y>(x===6||x===9?1.35:2) && o.target.z>1.5);
  C.yaw=0;
  context.mhWalkCamera(.05,new Vec(x,0,1),1024,680);
  assert.ok(o.target.y>1.3&&o.target.z<1&&o.position.z<=1.401);
  C.yaw=Math.PI/2;
  context.mhWalkCamera(.05,new Vec(x,0,1),1024,680);
  if(x===9)assert.ok(o.target.y>1.25&&o.target.x>9.47&&o.position.x>=8.739);
  else assert.ok(o.target.y<.6);
  C.yaw=-Math.PI/2;
  context.mhWalkCamera(.05,new Vec(x,0,1),1024,680);
  if(x===6)assert.ok(o.target.y>1.25&&o.target.x<5.53&&o.position.x<=6.261);
  else assert.ok(o.target.y<.6);
}
for(const x of [11,12,13,14]){
  C.yaw=-Math.PI/2;
  context.mhWalkCamera(.05,new Vec(x,0,1),1024,680);
  if(x===11)assert.ok(o.target.y>1.25&&o.target.x<10.53&&o.position.x<=11.261);
  else assert.ok(o.target.y<.6);
  C.yaw=Math.PI/2;
  context.mhWalkCamera(.05,new Vec(x,0,1),1024,680);
  if(x===14)assert.ok(o.target.y>1.25&&o.target.x>14.47&&o.position.x>=13.739);
  else assert.ok(o.target.y<.6);
}
for(const x of [11,12,13,14]){
  C.yaw=Math.PI;
  context.mhWalkCamera(.05,new Vec(x,0,1),1024,680);
  assert.equal(o.fov,x===11||x===14?98:63);
  if(x===11||x===14)assert.ok(o.position.z>.60&&o.target.y>1.6&&o.target.z>1.47);
  else assert.ok(o.target.y<.6);
  C.yaw=0;
  context.mhWalkCamera(.05,new Vec(x,0,1),1024,680);
  assert.ok(o.target.y>1.3&&o.target.z<1&&o.position.z<=1.401);
  context.mhWalkCamera(.05,new Vec(x,0,3),1024,680);
  assert.ok(o.target.y<.6);
}
console.log('Amun portal',tris,'triangles, aisle and walk framing OK');
