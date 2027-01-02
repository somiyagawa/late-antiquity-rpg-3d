// node scripts/test_journey_films.cjs — no browser, network or audio required.
'use strict';
const assert = require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../public/assets/modules/prologue.js'),'utf8');
const hooks=fs.readFileSync(path.join(__dirname,'journey_films.js'),'utf8');
assert.ok(src.includes(hooks));
assert.ok(src.includes('open:films.intro, close:films.exit'));
assert.ok(src.includes('films.harbour()'));
const motion={matches:false}, played=[], tasks=[];
let reads=0, paused=false;
const state={zoneId:'alexandria_polis',currentTab:'field',prologuePage:''};
const ctx={state, SRC:{m2:{}}, matchMedia:()=>motion, fieldPaused:()=>paused,
  stopCurrentSpeech(){},stopAmbientBgm(){}, visible:()=>false, open:()=>{reads++},
  window:{enterZone(id){if(id!=='refused')state.zoneId=id;return 17}},
  document:{querySelector:()=>null}, getCurrentZone:()=>({cityNodeId:
    ['route_syria','v15_syrian_crossroads','road_via_nova','palmyra_q_bel','palmyra_bel_court'].includes(state.zoneId)
      ?'palmyra':state.zoneId}),
  queueMicrotask:f=>tasks.push(f), record:id=>played.push(id)};
// Substitute only the screen presentation to test the shipped travel decisions.
const stub=hooks.replace(/  function play\(id,done,manual=false\)\{[\s\S]*?  function intro\(/,
  '  function play(id){record(id)}\n  function intro(')+'\nthis.api=films;';
const enterZone=ctx.window.enterZone;
vm.runInNewContext(stub,ctx);
const travel=(id,speak=true)=>assert.equal(ctx.window.enterZone(id,1,2,speak),17);
const drain=()=>{while(tasks.length)tasks.shift()()};
ctx.api.intro({journey:true});
state.prologuePage='worlds';ctx.api.intro({journey:true});
ctx.api.intro();state.prologuePage='';
motion.matches=true;ctx.api.intro({journey:true});
travel('memphis');drain();motion.matches=false;
assert.equal(reads,3);assert.deepEqual(played,['tigris']);
travel('refused');travel('memphis');travel('redsea_ship',false);drain();
travel('memphis');travel('outside');drain();
paused=true;travel('redsea_ship');drain();paused=false;
assert.deepEqual(played,['tigris']);
state.currentTab='map';travel('memphis');state.currentTab='field';drain();
travel('redsea_ship');drain();travel('memphis');drain();travel('alexandria_polis');drain();
assert.deepEqual(played,['tigris','memphis','redsea_ship','alexandria']);
assert.ok(src.includes(fs.readFileSync(path.join(__dirname,'journey_palmyra.js'),'utf8')));
for(const road of ['route_syria','v15_syrian_crossroads','road_via_nova','v15_euphrates_path']){
  const target=road==='v15_euphrates_path'?'palmyra_q_bel':'palmyra';
  const old=played.length;
  ctx.window={enterZone};
  vm.runInNewContext(stub,{...ctx});
  travel('palmyra_bel_court',false);travel('palmyra_q_bel');drain();travel('palmyra');drain();
  travel(road,false);motion.matches=true;travel(target);drain();motion.matches=false;
  assert.equal(played.length,old);
  travel(road,false);travel(target);drain();travel(road,false);travel(target);drain();
  assert.deepEqual(played.slice(old),['palmyra']);
}
assert.ok(src.includes(fs.readFileSync(path.join(__dirname,'journey_dendera.js'),'utf8')));
const hall='dendera_hall', count=played.length;
travel('dendera_appearances',false);travel(hall);drain();
travel('dendera_temple',false);travel(hall,false);drain();
travel('dendera_temple',false);motion.matches=true;travel(hall);drain();motion.matches=false;
travel('dendera_temple',false);travel(hall);travel('outside',false);drain();
assert.equal(played.length,count);
for(let n=0;n<2;n++){travel('dendera_temple',false);travel(hall);drain();}
assert.deepEqual(played.slice(count),[hall]);
assert.ok(src.includes(fs.readFileSync(path.join(__dirname,'journey_tiber.js'),'utf8')));
const rome='w_rome', pier='w_piraeus', start=played.length;
travel('outside',false);travel(rome);drain();
travel(pier,false);travel(rome,false);drain();
travel(pier,false);motion.matches=true;travel(rome);drain();motion.matches=false;
travel(pier,false);travel(rome);travel('outside',false);drain();
travel(pier,false);paused=true;travel(rome);drain();paused=false;
assert.equal(played.length,start);
for(let n=0;n<2;n++){travel(pier,false);travel(rome);drain();}
assert.deepEqual(played.slice(start),[rome]);
assert.ok(src.includes(fs.readFileSync(path.join(__dirname,'journey_ephesus.js'),'utf8')));
const ephesus='w_ephesus', before=played.length;
for(const other of ['inn_w_ephesus','house_w_ephesus','outside']){
  travel(other,false);travel(ephesus);drain();
}
travel(pier,false);travel(ephesus,false);drain();
travel(pier,false);motion.matches=true;travel(ephesus);drain();motion.matches=false;
travel(pier,false);travel(ephesus);travel('outside',false);drain();
travel(pier,false);paused=true;travel(ephesus);drain();paused=false;
assert.equal(played.length,before);
for(let n=0;n<2;n++){travel(pier,false);travel(ephesus);drain();}
assert.deepEqual(played.slice(before),[ephesus]);
assert.ok(src.includes(fs.readFileSync(path.join(__dirname,'journey_piraeus.js'),'utf8')));
const port='alexandria_polis', inbound=played.length;
for(const other of ['w_athens',rome,ephesus,'outside']){
  travel(other,false);travel(pier);drain();
}
travel(port,false);travel(pier,false);drain();
travel(port,false);motion.matches=true;travel(pier);drain();motion.matches=false;
travel(port,false);travel(pier);travel('outside',false);drain();
travel(port,false);paused=true;travel(pier);drain();paused=false;
assert.equal(played.length,inbound);
for(const from of [port,'alexandria',port]){travel(from,false);travel(pier);drain();}
assert.deepEqual(played.slice(inbound),[pier]);
console.log('Journey films: opening, resume, reduced motion, map handoff, redirects, blocked and repeated visits OK.');
