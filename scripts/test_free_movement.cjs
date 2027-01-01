// Free walking between tiles, without WebGL: the saved square must always be
// an open one, reached one step at a time, and climbing must lead back to it.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const src=read('scripts/free_movement.js'),game=read('public/assets/modules/game.js'),engine=read('public/assets/modules/mihr3d-engine.js');
assert.ok(game.includes(src),'published game carries this module');
assert.ok(engine.includes(read('scripts/free_movement_engine.js')),'published engine carries the poses');

let now=0;const steps=[];
const classes=()=>({contains:()=>true,add(){},toggle(){}});
const state={currentTab:'field',zoneId:'yard',px:2,py:5,pDir:'right',stepsTaken:0,openedChests:[],soundEnabled:false};
const zone={id:'yard',npcs:[{x:8,y:2,role:'talk',name:'x'}],landmarks:[],furniture:[],exits:{right:{target:'next',x:1,y:1}},grid:[
 '############','#..........#','#..........#','#....F.....#','#....F.....#','#....F.....#','#..........#','#....RR....#','#....RR....#','#..........>','############']};
const heights=(x,y)=>{const c=zone.grid[Math.round(y)]?.[Math.round(x)];return c==='F'?.5:c==='R'?1.4:null};
const c={Math,Number,JSON,Set,Map,Object,String,Array,performance:{now:()=>now},setInterval(){},matchMedia:()=>({matches:false}),
 document:{documentElement:{lang:'ja'},hidden:false,addEventListener(){},getElementById:()=>null,hasFocus:()=>true},
 window:{addEventListener(){}},localStorage:{getItem:()=>null,setItem(){}},navigator:{},
 state,GRID_W:12,GRID_H:11,encounterPending:false,followerPos:{x:0,y:0},
 fieldPaused:()=>false,fieldStepMs:()=>c.fast?112:172,showToast(){},sfxStep(){},saveState(){},updateSimpleFieldAction(){},updateProximityPromptUI(){},
 mhWalkView:{active:()=>true,manual(){}},mhAlex:{info:{active:false},open:false,hold(){},release(){},pad(){}},
 diorama:{mode:'three',roof:heights,ground:()=>0,look(){}},interiorTarget:()=>null,
 isBlockedTile:(z,x,y)=>x<0||y<0||x>=12||y>=11||'#FR~'.includes(z.grid[y][x])||z.npcs.some(n=>n.x===x&&n.y===y),
 gateDestination:(z,x,y)=>z.grid[y]?.[x]==='>'?z.exits.right:null,
 guideWalkPath:(z,x,y)=>[{x:state.px,y:state.py},{x,y}],
 movePlayer(dir){
   const [dx,dy]={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[dir];
   assert.equal(c.isBlockedTile(zone,state.px+dx,state.py+dy),false,'never step onto a closed square');
   state.px+=dx;state.py+=dy;state.stepsTaken++;steps.push(dir);
   if(zone.grid[state.py][state.px]==='>'){state.zoneId='next';state.px=state.py=1}
 }};
vm.createContext(c);vm.runInContext(src+'\nthis.m=mhMove',c);
const m=c.m;let yaw=Math.PI/2;
const run=(n,dt=16)=>{for(let i=0;i<n;i++){now+=dt;m.frame(zone,yaw,null);if(state.zoneId!=='yard')return;
  assert.ok(!c.isBlockedTile(zone,state.px,state.py));
  if(m.info.mode==='ground')assert.deepEqual([Math.round(m.info.x),Math.round(m.info.y)],[state.px,state.py])}};
const put=(x,y)=>{state.px=x;state.py=y;state.pDir='right';run(1)};

// Acceleration, a wall ahead, and a smooth stop short of the tile centre.
put(2,5);m.hold('up');run(4);const v1=m.info.vx;run(12);assert.ok(v1>0&&m.info.vx>v1);
run(60);assert.ok(Math.abs(m.info.x-4.26)<.02,'rests against the fence');m.release('up');run(30);assert.equal(m.info.vx,0);
// The same distance at 20 and 120 frames per second.
const range=dt=>{put(1,1);run(1);m.hold('up');for(let t=0;t<1000;t+=dt)run(1,dt);m.release('up');const x=m.info.x;run(60);return x};
assert.ok(Math.abs(range(50)-range(10))<.02,'frame-rate independent');
// Diagonal movement and sprinting.
put(1,1);m.hold('up');m.hold('right');run(30);assert.ok(m.info.x>1.5&&m.info.y>1.5);
assert.ok(Math.hypot(m.info.vx,m.info.vy)<3.6);c.fast=true;run(20);assert.ok(Math.hypot(m.info.vx,m.info.vy)>5);
c.fast=false;m.release('up');m.release('right');run(40);
// Vault the fence. A plain jump returns to the same place.
put(4,4);run(20);m.hold('up');assert.equal(m.jump(),true);m.release('up');assert.equal(m.info.script,'vault');run(60);
assert.equal(m.info.mode,'ground');assert.ok(state.px>=6,'landed on the far side');
put(2,2);m.jump();run(8);assert.ok(m.info.lift>.2);run(60);assert.equal(m.info.lift,0);assert.deepEqual([state.px,state.py],[2,2]);
// Idle jump does not pull the explorer onto an adjacent roof.
put(4,8);run(20);m.jump();assert.equal(m.info.script,null);run(70);assert.equal(m.info.mode,'ground');
// Climb a roof. The save stays on the ground until the way down.
put(4,8);run(20);m.hold('up');m.jump();m.release('up');assert.equal(m.info.script,'climb');run(120);
assert.equal(m.info.mode,'perch');assert.ok(Math.abs(m.info.h-1.4)<.05);assert.deepEqual([state.px,state.py],[4,8]);
m.hold('up');run(120);assert.equal(m.perched,true,'walking stops at the edge');
c.fast=true;run(120);m.release('up');c.fast=false;run(40);assert.equal(m.perched,false,'running leaves the roof');assert.ok(state.px>=7);
put(4,8);run(20);m.hold('up');m.jump();m.release('up');run(120);assert.equal(m.descend(),true);run(120);assert.deepEqual([m.info.mode,state.px,state.py],['ground',4,8]);
// An ambient pedestrian has no story tile but still has a body.
for(const dt of [100,50,16,8]){
  put(2,2);zone.__mhBodies=[{x:4,z:2,radius:.218}];run(20,dt);
  m.hold('up');run(Math.ceil(1600/dt),dt);m.release('up');
  assert.ok(m.info.x>3.4&&m.info.x<3.57,'no tunnelling at '+dt);
  zone.__mhBodies=[];run(30);
}
// People keep their square; a gate is taken by walking into it.
put(6,2);m.hold('up');run(120);m.release('up');assert.ok(m.info.x<7.46);run(30);
put(9,9);m.hold('up');run(120);assert.equal(state.zoneId,'next');
console.log('Free movement, vaulting, roofs, edges, gates and',steps.length,'tile steps OK');
