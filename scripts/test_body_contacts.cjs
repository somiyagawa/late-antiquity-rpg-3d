// Exercise the shipping contact solver without mutating a player's save.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(require('node:path').join(__dirname,'..',p),'utf8');
const game=read('public/assets/modules/game.js'),engine=read('public/assets/modules/mihr3d-engine.js');
const slice=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const env={};
vm.runInNewContext('const yt=(v,a,b)=>Math.max(a,Math.min(b,v)),mhStep=(a,b,v)=>{const t=yt((v-a)/(b-a),0,1);return t*t*(3-2*t)};'+
  slice(engine,'function mhStreetRoute(', '// Ankle height is measured')+
  slice(game,'function mhPeopleStep(', 'const mhMove=')+
  slice(game,'function mhStreetNetwork(', 'const mhAlex=')+
  'this.test={mhStreetStep,mhStreetRoute,mhMakeRoom,mhStreetNetwork}',env);
const {mhStreetStep:accept,mhStreetRoute:route,mhMakeRoom:steer,mhStreetNetwork:network}=env.test;
for(const s of [.45,1]){
 const zone={fieldFigureScale:s,grid:Array(10).fill('............'),npcs:[],furniture:[]};
 const frame={npcs:[],street:{wagons:[]}},player={x:10,z:8};
 const net=network(zone);
 const radius=.218*s;
 for(const hz of [10,20,60,120]){
   const dt=1/hz,p={x:2,y:4};
   zone.__mhBodies=[{x:4,z:4,radius}];
   for(let i=0;i<hz;i++)net.slide(p,5.65*dt,0);
   assert.ok(Math.abs(p.x-(4-2*radius))<.001,'head-on stop');
   let actors=[0,1].map(i=>({p:{x0:i?8:2,x1:i?2:8,z0:4,z1:4,len:6,v:.85*s,ph:0},actor:{pos:{x:i?8:2,z:4},streetTime:0}}));
   for(let n=0;n<hz*6/s;n++){
     const bodies=actors.map(({actor:{pos:{x,z}}})=>({x,z,x0:x,z0:z,radius}));
     for(const [j,{actor,p}] of actors.entries()){
       const clock=actor.streetTime+dt,r=route(p,clock),slot=bodies[j];
       steer(r,p,actor,zone,player,frame,bodies,dt,slot);
       const q={route:r,actor,p,slot,clock};
       assert.ok(accept(q,bodies,zone,frame,dt,s));
       assert.ok(Math.hypot(r.x-actor.pos.x,r.z-actor.pos.z)<1.53*s*dt+.0001,'bounded stride');
       actor.pos={x:r.x,z:r.z};actor.laneShift=r.shift;actor.streetTime=q.clock;
     }
     const [a,b]=bodies;
     assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>=2*radius-1e-6,'intersection '+s+'/'+hz);
   }
   assert.ok(actors[0].actor.pos.x>6&&actors[1].actor.pos.x<4,'head-on passing '+s+'/'+hz);
   const slot={x:3,z:4,x0:3,z0:4,radius};
   const wall={bodyFits:(x,z)=>Math.abs(z-4)<.0001};
   const q={p:{len:1,v:1},actor:{pos:{x:3,z:4},streetTime:1},slot,route:{x:3.5,z:4,heading:Math.PI/2},clock:1+dt};
   accept(q,[slot,{x:3+2*radius,z:4,x0:3+2*radius,z0:4,radius}],zone,wall,dt,s);
   assert.equal(slot.x,3);assert.equal(q.route.pace,0);assert.equal(q.clock,1);
 }
}
console.log('Human contact, passing and narrow-street queues OK.');
