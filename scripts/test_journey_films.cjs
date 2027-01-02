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
  document:{querySelector:()=>null}, getCurrentZone:()=>({cityNodeId:state.zoneId}),
  queueMicrotask:f=>tasks.push(f), record:id=>played.push(id)};
// Substitute only the screen presentation to test the shipped travel decisions.
vm.runInNewContext(hooks.replace(/  function play\(id,done,manual=false\)\{[\s\S]*?  function intro\(/,
  '  function play(id){record(id)}\n  function intro(')+'\nthis.api=films;',ctx);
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
console.log('Journey films: opening, resume, reduced motion, map handoff, redirects, blocked and repeated visits OK.');
