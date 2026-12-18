// Run with Node. Optional JSON argument is a browser export of the polis
// grid and its furniture/npc coordinates. No story save is required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'alexandria_streets.js'),'utf8');
let time=0,saved=null;
const state={zoneId:'alexandria_polis',px:437,py:402,currentTab:'field',stepsTaken:0};
const c={state,performance:{now:()=>time},window:{},document:{documentElement:{lang:'ja'},getElementById:()=>null},
 localStorage:{getItem:()=>null,setItem:(k,s)=>saved=JSON.parse(s)},mhWalkView:{active:()=>true,enabled:true,manual(){}},
 fieldPaused:()=>false,encounterPending:false,queuedWalkTimer:null,fieldStepMs:()=>172,updateFieldWayfinding(){},updateProximityPromptUI(){},saveState(){},sfxStep(){},dialogueStepCounter:0,followerPos:{}};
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
