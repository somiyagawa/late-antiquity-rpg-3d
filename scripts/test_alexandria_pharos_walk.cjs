// Run with Node. An optional browser export supplies the full collision grid.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const tower={x:402,y:22},square={x:437,y:402},quay={x:407,y:287};
function loadCity(){
  if(process.argv[2])return JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
  // Same five-tile enlargement as the shore test, with the tower gate.
  const sites=read('../public/assets/modules/monument-sites.js');
  const rows=JSON.parse(sites.match(/const DATA = (\{"rows":.*?"heptastadion".*\});/)[1]).rows;
  const grid=rows.flatMap((s,y)=>Array(5).fill([...s].map((c,x)=>
    (y>=4&&y<=6&&x>=77&&x<=79?'L':c==='#'?'.':c).repeat(5)).join('')));
  const z={grid,npcs:[],furniture:[{x:307,y:227}],landmarks:[],districtDoors:[tower]};
  vm.runInNewContext(read('alexandria_island.js'),{z});
  return z;
}
const city=loadCity();
city.npcs=city.npcs.map(q=>Array.isArray(q)?{x:q[0],y:q[1]}:q);
city.districtDoors??=city.doors||[tower];
const state={zoneId:'alexandria_polis'},afterFrame=[],interactions=[];
const context={state,performance,document:{getElementById(){},documentElement:{lang:'en'}},localStorage:{getItem(){}},
  mhWalkView:{active:()=>true,manual(){}},fieldStepMs:()=>172,fieldPaused:()=>false,encounterPending:false,
  updateSimpleFieldAction(){},sfxStep(){},followerPos:{},dialogueStepCounter:0,
  queueMicrotask:fn=>afterFrame.push(fn),interactWithTile:(...args)=>interactions.push(args)};
const expose=`return {init(z){city=z;net=mhStreetNetwork(z);active=true;board={open:false};return net},
  move(q){reset();stop();Object.assign(p,q);state.px=Math.round(q.x);state.py=Math.round(q.y)},
  get route(){return route},get walk(){return walk?.path},drive,target,step,hold,release`;
vm.runInNewContext(read('alexandria_streets.js').replace('return {step,hold,release',expose)+';this.alex=mhAlex',context);
const alex=context.alex,n=alex.init(city);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function checkLine(points){
  let middle=0;
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],c=points[i+1],d=distance(a,b);
    if(b.y>280)continue;
    assert.ok(d>0&&d<1.55,'regularly spaced markers');
    for(let j=0;j<=12;j++){
      const x=a.x+(b.x-a.x)*j/12,y=a.y+(b.y-a.y)*j/12;
      assert.ok(n.open(x,y)&&n.clear(x,y,.15),'blocked at '+x+','+y);
    }
    if(b.y>182&&b.y<256){
      assert.ok(Math.abs(b.x-279.5-(b.y-164.5)*4/11)<.005,'left the centre of the causeway');
      middle++;
    }
    if(!c||c.y>280||a.y>280)continue;
    const dot=(b.x-a.x)*(c.x-b.x)+(b.y-a.y)*(c.y-b.y);
    assert.ok(dot>.6*d*distance(b,c),'abrupt turn at '+b.x+','+b.y);
  }
  assert.ok(middle>74,'whole crossing covered');
}
checkLine(context.mhPharosCourse());
for(const start of [square,quay,{x:315,y:280},{x:325,y:275}]){
  for(const [a,b] of [[start,tower],[tower,start]]){
    alex.move(a);assert.ok(alex.target(b));
    const grid=n.path(n.flood(b),a);
    assert.ok(grid.every((q,i)=>!i||distance(q,grid[i-1])===1),'tile graph unchanged');
    checkLine(alex.route);
    assert.equal(distance(alex.route.at(-1),b),0);
    const tiles=n.approach(a,b.x,b.y,city.districtDoors.some(q=>distance(q,b)===0));
    assert.ok(tiles.every((q,i)=>!i||distance(q,tiles[i-1])===1),'tap search kept its integer path');
    assert.ok(alex.direct(b.x,b.y,b===tower?'tower':undefined));
    checkLine(alex.walk);
    assert.equal(distance(alex.walk.at(-1),tiles.at(-1)),0);
  }
}
// A resumed position must join the guide without snapping to a cell centre.
const here={x:299.5,y:219.5};
for(const dest of [tower,square]){
  alex.move(here);assert.ok(alex.target(dest));
  assert.equal(distance(alex.route[0],here),0);
  const lines=[];
  alex.draw({save(){},beginPath(){},moveTo(){},lineTo(x,y){lines.push({x,y})},stroke(){},restore(){}},x=>x,y=>y);
  assert.equal(lines.length,59);
  assert.ok(lines.every((q,k)=>distance(q,alex.route[k+1])===0));
  assert.ok(alex.direct(dest.x,dest.y));
  alex.drive(.125,0);assert.ok(distance(alex.info,here)<=2.95*.125+1e-8);
  alex.hold('left');assert.ok(!alex.walking);alex.release('left',true);
}
// Tap at both refresh rates. Check physical displacement, the deferred
// interaction and a return trip which no longer starts on the tower tile.
for(const hz of [8,60]){
  alex.move(square);
  for(const dest of [tower,square]){
    assert.ok(alex.direct(dest.x,dest.y,dest===tower?'tower':undefined));
    const end=alex.walk.at(-1);
    for(let k=0;alex.walking&&k<300*hz;k++){
      const before=alex.info;
      alex.drive(1/hz,0);
      assert.ok(distance(before,alex.info)<=2.95/hz+1e-7,'no skipped walk');
    }
    assert.ok(!alex.walking&&distance(alex.info,end)<1e-6);
    assert.equal(afterFrame.length,dest===tower?1:0);
    if(dest===tower){
      assert.equal(Math.abs(state.px-402)+Math.abs(state.py-22),1);
      afterFrame.pop()();assert.deepEqual(interactions.pop(),[402,22,'tower']);
    }
  }
}
// Keep the original grid walk if the centre becomes unsafe. In particular
// a signposted turn must never lead the player through a different door.
for(const key of ['furniture','npcs','districtDoors','specialDoors']){
  const obstacle=key==='specialDoors'?{x:312,y:252}:{x:300,y:221};
  const q=context.mhStreetNetwork({...city,[key]:[...(city[key]||[]),obstacle]});
  const route=q.approach(square,402,22,true);
  assert.ok(route);
  assert.equal(q.pharos(route,square),route,key);
}
const street=n.approach(square,quay.x,quay.y,true);
assert.ok(street);assert.equal(n.pharos(street,square),street);
console.log('Alexandria · Pharos centre line, both approaches and directions, markers, 8/60 Hz walks, doors and clearance OK.');
