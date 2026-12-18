// Exercise the save adapter without constructing a map or a WebGL context.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'persistent_mode.js'),'utf8');
let now=0,saves=0,trip=null,started=false,walk=true;
const ctx={performance:{now:()=>now},saveState(){saves++},storageReady:true,storageFutureGuard:false,
  journeyInProgress:()=>started,needsStarterChoice:()=>false,
  state:{zoneId:'alexandria_polis',currentTab:'field',storyStarted:true},
  document:{getElementById:()=>null,hidden:false},
  mhWalkView:{set(v){walk=v},active:()=>walk,get preference(){return walk}},
  mhAlex:{profileData:()=>null,trip:()=>trip,readTrip:x=>x,readProfile:()=>null,leave(keep){if(keep!==false)ctx.api.park(trip);trip=null}}};
vm.runInNewContext(source+'\nthis.api=mhPersist;',ctx);
const a=ctx.api,city=ctx.state.zoneId;
const pose={yaw:.72,pitch:.15,distance:3.3,zone:city};
function boot(input){
  ctx.state.persistentPlay=a.clean(input,ctx.state.zoneId);a.adopt();
}
boot(null);assert.equal(a.auto(),false);
started=true;assert.equal(a.auto(),true);
trip={job:0,stage:1};a.tick(pose);assert.equal(saves,1);
now=5000;a.tick(pose);assert.equal(saves,1);
trip.time=2;now+=5000;a.tick(pose);assert.equal(saves,2);
const saved=JSON.parse(JSON.stringify(a.snapshot()));
boot(saved);assert.ok(a.auto());
assert.equal(a.takePose('inn_alexandria'),null);
assert.equal(a.takePose(city).yaw,pose.yaw);assert.equal(a.takePose(city),null);
trip=a.unpack();assert.equal(trip.stage,1);assert.equal(a.unpack(),null);
a.travel('inn_alexandria');ctx.state.zoneId='inn_alexandria';
const inn=a.snapshot();assert.equal(inn.street.time,2);assert.equal(inn.camera,null);
boot(inn);assert.equal(a.unpack().stage,1);
ctx.state.zoneId=city;
boot({...saved,walk:false});assert.equal(walk,false);assert.equal(a.takePose(city),null);
boot({...saved,enabled:false});assert.equal(a.auto(),false);assert.equal(a.snapshot().street,null);
boot({...saved,title:true});assert.equal(a.auto(),false);a.title(false);assert.equal(a.auto(),true);
ctx.storageFutureGuard=true;assert.equal(a.auto(),false);
ctx.storageFutureGuard=false;ctx.storageReady=false;assert.equal(a.auto(),false);
assert.equal(a.clean({...saved,camera:{...pose,yaw:Infinity}},city).camera,null);
assert.equal(a.clean(saved,'inn_alexandria').camera,null);
console.log('Persistent mode · fresh, legacy, title, protected, opt-out, timed and indoor saves OK.');
