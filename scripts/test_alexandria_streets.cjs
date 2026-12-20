// Run with Node. Optional JSON argument is a browser export of the polis
// grid and its furniture/npc coordinates. No story save is required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'alexandria_streets.js'),'utf8');
let time=0,saved=null;
const state={zoneId:'alexandria_polis',px:437,py:402,currentTab:'field',stepsTaken:0};
const c={state,performance:{now:()=>time},window:{},document:{documentElement:{lang:'ja'},getElementById:()=>null},
 localStorage:{getItem:()=>null,setItem:(k,s)=>saved=JSON.parse(s)},mhWalkView:{active:()=>true,enabled:true,manual(){}},
 fieldPaused:()=>false,haltNavigation:()=>a.stop(),encounterPending:false,queuedWalkTimer:null,fieldStepMs:()=>172,updateFieldWayfinding(){},updateProximityPromptUI(){},saveState(){},sfxStep(){},dialogueStepCounter:0,followerPos:{}};
vm.createContext(c);
const extra='return {test:{begin,progress,reset,toggleCart,drive,restoreTrip,enterMap(z){city=z;net=mhStreetNetwork(z);active=true;p.x=437;p.y=402;latestYaw=-Math.PI/2;board={open:false};traffic=makeTraffic()},move(x,y){p.x=x;p.y=y;state.px=Math.round(x);state.py=Math.round(y)},get road(){return net},get path(){return route},get guards(){return guards},get sites(){return sites},get jobs(){return jobs}},step,hold,release';
vm.runInContext(src.replace('return {step,hold,release',extra)+'\nthis.a=mhAlex',c);
const a=c.a,t=a.test;
const map=c.mhStreetNetwork({grid:['########','#..L...#','#..L...#','#..L...#','#......#','########'],npcs:[],furniture:[]});
const p={x:1,y:1},r={x:6,y:1};
assert.equal(map.path(map.flood(r),p).length,12);
assert.ok(!map.sight(p,r));map.slide(p,5,0);assert.ok(p.x<2.5&&p.x>2);
map.slide(p,2,3);assert.ok(p.y>3.5);
const city=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2],'utf8')):{grid:Array(585).fill('.'.repeat(870)),npcs:[],furniture:[]};
city.furniture??=[];city.npcs=city.npcs.map(q=>Array.isArray(q)?{x:q[0],y:q[1]}:q);
t.enterMap(city);
const f=t.road.flood({x:437,y:402});
for(const q of t.sites){
 const finish=t.road.nearest(q.x,q.y,f);
 assert.ok(finish&&Math.hypot(finish.x-q.x,finish.y-q.y)<5,q.en);
 const route=t.road.path(f,finish);
 assert.ok(route.length&&route.every(q=>t.road.open(q.x,q.y)));
 assert.equal(route.at(-1).x,437);assert.equal(route.at(-1).y,402);
}
a.hold('up');a.hold('right');t.drive(.1,0);a.release('up');a.release('right');
assert.ok(a.info.x>437&&a.info.x<437.5&&a.info.y<402&&a.info.y>401.5);
t.move(437,402);t.toggleCart();assert.ok(a.info.cart);
a.hold('up');for(let j=0;j<18;j++)t.drive(.05,-Math.PI/2);a.release('up');
assert.ok(a.info.x<434);a.hold('left');t.drive(.03,0);a.release('left');assert.notEqual(a.info.heading,1.5*Math.PI);
t.toggleCart();
function completeLeg(){
 const path=t.path.slice();assert.ok(path.length);
 for(const q of path)assert.ok(t.road.open(q.x,q.y));
 const end=path.at(-1);t.move(end.x,end.y);t.progress(path.length/6);
}
t.move(437,402);t.begin(0);completeLeg();assert.equal(a.info.stage,1);completeLeg();
assert.equal(saved.cash,35);assert.ok(saved.best[0]>0);
t.begin(1);completeLeg();assert.ok(a.info.guards>0);
for(let i=0;i<120&&a.info.job!==null;i++)t.progress(.05);
assert.equal(a.info.job,null,'standing still leads to capture');assert.equal(a.info.cash,35);
t.begin(1);completeLeg();t.move(437,402);
for(let i=0;i<63;i++)t.progress(.1);
assert.equal(a.info.guards,0);completeLeg();assert.equal(a.info.cash,100);
t.begin(2);assert.ok(a.info.cart);for(let k=0;k<4;k++)completeLeg();
assert.equal(saved.cash,190);assert.equal(a.info.job,null);
t.begin(0);t.progress(a.info.limit+1);assert.equal(a.info.job,null);assert.equal(a.info.cash,190);
console.log('Alexandria · road network, collision, steering, 12 destinations, three contracts, capture, escape, timer and purse OK.');

// A save after pickup must not award the fee twice or reset the clock.
t.move(437,402);t.begin(0);completeLeg();t.move(430.14,402);
const packed=JSON.parse(JSON.stringify(a.trip()));
assert.equal(packed.stage,1);assert.ok(packed.cart);
t.toggleCart();t.reset();t.move(430,402);
assert.ok(t.restoreTrip(a.readTrip(packed)));
assert.equal(a.info.stage,1);assert.ok(a.info.cart);
assert.equal(a.trip().time,packed.time);assert.equal(a.info.x,430.14);
completeLeg();assert.equal(a.info.cash,225);assert.equal(a.trip().job,undefined);
assert.equal(a.readTrip({...packed,heading:NaN}),null);
assert.equal(a.readTrip({...packed,x:900}),null);
assert.equal(a.readTrip({...packed,time:packed.limit}).job,undefined);
assert.equal(a.readTrip({...packed,stage:-1}).job,undefined);
t.begin(1);completeLeg();
const chase=JSON.parse(JSON.stringify(a.trip()));
assert.ok(chase.hunted&&chase.guards.length);
t.reset();assert.ok(t.restoreTrip(a.readTrip(chase)));
assert.equal(a.info.guards,chase.guards.length);
assert.equal(a.trip().time,chase.time);
console.log('Alexandria · persistent cart, delivery, pursuit and invalid checkpoints OK.');

// Check the physical footprint independently from the integer route graph.
const block=c.mhStreetNetwork({grid:Array(7).fill('.......'),furniture:[{x:5,y:4}],
 npcs:[{x:3,y:3},{x:1,y:1,role:'chest'}],districtDoors:[{x:3,y:5}]});
assert.ok(!block.open(3,3)&&!block.clear(3,3)&&block.clear(3,3.4));
assert.ok(!block.clear(5,4.4)&&!block.clear(1,1.4));
const headOn={x:2,y:3},glancing={x:2,y:3.12};
block.slide(headOn,2,0);block.slide(glancing,2,0);
assert.ok(headOn.x<2.82&&headOn.x>2.7&&glancing.x>3.7);
assert.ok(!block.approach({x:1,y:5},5,5,false).some(q=>q.x===3&&q.y===5));
assert.equal(block.approach({x:1,y:3},3,3,true).at(-1).x,2);
for(const {x,y,role} of city.npcs){
 if(role==='chest')continue;
 for(const side of [-.4,.4])for(const vertical of [true,false]){
   const q=vertical?{x:x+side,y:y-1}:{x:x-1,y:y+side};
   assert.ok(t.road.slide(q,vertical?0:2,vertical?2:0)>1.99,'pass '+x+','+y);
 }
}

// Same test fixture with or without the exported map, including a nearby
// person and an unobstructed avenue for comparing frame rates.
const fixture={grid:Array(585).fill('.'.repeat(870)),furniture:[],npcs:[{x:407,y:352}],
 bookStall:{x:409.34,y:352.38,scale:.242}};
const interactions=[],afterFrame=[];
Object.assign(c,{interactWithTile:(...args)=>interactions.push(args),updateSimpleFieldAction(){},
 queueMicrotask:fn=>afterFrame.push(fn)});
t.reset();a.stop();if(a.info.cart)t.toggleCart();
t.enterMap(fixture);t.move(406,352);
assert.ok(t.road.clear(407.12,352.38)&&t.road.clear(409,352,.19));
assert.ok(!t.road.clear(409.23,352.38));
assert.ok(t.restoreTrip({x:406.68,y:352,heading:0}));
assert.equal(a.info.x,406.68);assert.equal(state.px,406);
a.pad(0,-1);t.drive(.125,Math.PI/2);a.pad();
assert.ok(a.info.x<406.82&&a.info.x>406.72);
assert.equal(state.px,406);
const near=a.trip();t.move(406,352);t.restoreTrip(a.readTrip(near));
assert.equal(a.info.x,near.x);
t.move(403,352);a.direct(407,352,'person:books');
t.drive(.05,0);assert.ok(a.walking&&a.info.x>403&&a.info.x<403.2);
a.hold('left');assert.ok(!a.walking);a.release('left',true);assert.equal(a.info.y,352);
a.direct(407,352,'person:books');
for(let i=0;i<60;i++)t.drive(.05,0);
assert.ok(!a.walking);assert.equal(state.px,406);assert.equal(afterFrame.length,1);
afterFrame.pop()();assert.deepEqual(interactions,[[407,352,'person:books']]);
t.move(437,402);t.toggleCart();a.direct(407,352);
assert.ok(a.info.cart&&!a.walking&&a.info.route>0);
assert.equal(Math.abs(a.info.target.x-407)+Math.abs(a.info.target.y-352),1);
t.begin(2);
const first=a.info.target;a.direct(425,402);
assert.ok(a.info.cart&&a.info.job===2&&a.info.target===first&&!a.walking);
t.reset();t.move(409,352);a.pad(0,-1);
for(let i=0;i<20;i++)t.drive(.125,0);
assert.ok(a.info.x>407.94&&a.info.x<408.05,'the animal stops before the speaker');
a.pad(0,1);t.drive(.125,0);assert.ok(a.info.x>408);
a.stop();
function steer(fps){
 t.move(437,402);t.restoreTrip({cart:true,x:437,y:402,heading:-Math.PI/2});
 a.pad(0,-1);for(let i=0;i<fps;i++)t.drive(1/fps,0);
 const x=a.info.x;a.pad();for(let i=0;i<fps;i++)t.drive(1/fps,0);
 assert.ok(x-a.info.x>.6&&x-a.info.x<.66);
 a.pad(1,-1);for(let i=0;i<fps;i++)t.drive(1/fps,0);a.stop();
 return a.info;
}
const fast=steer(60),slow=steer(8);
assert.ok(Math.hypot(fast.x-slow.x,fast.y-slow.y)<.01&&Math.abs(fast.heading-slow.heading)<.01);
console.log('Alexandria · physical clearance, saves, tap approach, race, cart braking, reversing and 8/60 Hz steering OK.');

// The express must credit the shop, not a diagonal selected by a ring scan.
if(a.info.cart)t.toggleCart();
for(const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0]]){
  t.move(407+dx*3,352+dy*3);t.begin(0);
  assert.equal(a.info.target.x,407+dx);
  assert.equal(a.info.target.y,352+dy);
  t.move(407+dx*2,352+dy*2);t.progress(.01);
  assert.equal(a.info.stage,0,'no pickup two tiles away');
  t.move(407+dx,352+dy);t.progress(.01);
  assert.equal(a.info.stage,1,'pickup on the adjacent tile');
}
t.move(407,356);t.begin(0);a.direct(407,352,'person:books');
for(let i=0;i<50;i++){t.drive(.05,0);t.progress(.05)}
assert.equal(a.info.stage,1);assert.equal(state.py,353);
afterFrame.pop()();assert.deepEqual(interactions.at(-1),[407,352,'person:books']);

// Rejecting R mid-race must not silently release W or apply the brakes.
t.move(437,402);t.begin(2);a.hold('up');
for(let i=0;i<60;i++)t.drive(1/60,0);
const before=a.info.x;
a.command('r');
for(let i=0;i<60;i++)t.drive(1/60,0);
assert.ok(a.info.cart&&a.info.job===2&&a.info.x<before-5);
a.stop();
console.log('Alexandria · four-sided handoff, tapping the bookseller and refused dismount at speed OK.');

// A 2.95 tile/s walk covers exactly 59 tiles in 20 s. A tiny positive
// remainder at the turn must not count as walking into a wall.
function checkWalk(q,hz){
  a.stop();t.move(437,402);
  const id=q.id||q.target;
  assert.ok(a.direct(q.x,q.y,id),id);
  for(let i=0;i<1200*hz&&a.walking;i++)t.drive(1/hz,0);
  assert.equal(afterFrame.length,1,'walk stopped before '+id+' at '+state.px+','+state.py+' ('+hz+' Hz)');
  afterFrame.pop()();
  assert.deepEqual(interactions.pop(),[q.x,q.y,id]);
  assert.ok(Math.abs(state.px-q.x)+Math.abs(state.py-q.y)<=1);
}
t.reset();if(a.info.cart)t.toggleCart();
for(const hz of [8,10,30,60])checkWalk({x:407,y:352,id:'person:books'},hz);
if(process.argv[2]){
  t.enterMap(city);
  const targets=[...city.npcs,...city.landmarks,...city.districtDoors];
  for(const hz of [8,10,30,60])for(const q of targets)checkWalk(q,hz);
  console.log('Alexandria · walked from Canopic Street to all',targets.length,'people, records and doors.');
}
