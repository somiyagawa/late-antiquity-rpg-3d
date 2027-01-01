// node scripts/test_solo_journey.cjs
// Exercise the shipped save upgrade and the title handoff with no browser or network.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name => fs.readFileSync(path.join(__dirname, '..', 'public', name), 'utf8');
const index = read('index.html');
const game = read('assets/modules/game.js');
function portion(first, last) {
  const i = game.indexOf(first), j = game.indexOf(last, i + 1);
  assert.ok(i >= 0 && j > i, 'Missing game section ' + first);
  return game.slice(i, j);
}
const lines = game.split('\n');
const line = key => lines.find(s => s.includes(key));
const code = [
  line('const MOVES_DB ='), line('const DEX_SPECIES ='), line('const NODES ='),
  portion('const CITY_QUESTION_BANK', 'function pickCityBossQuestions'),
  portion('function buildMember(', 'let state = createInitialState();'), line('function numberIn('),
  portion('function enterJourneyNow()', 'const opening ='),
  'const QUESTION_INDEX = Object.fromEntries(NODES.flatMap(n=>n.questions.map(q=>[q.id,q])));',
  '({ createInitialState, migrateJourney, enterJourneyNow, journeyInProgress, journeyMaxSophia, DEX_SPECIES, QUESTION_INDEX })'
].join('\n');
const context = {
  document:{getElementById(id) {
    assert.ok(index.includes('id="' + id + '"'), 'Missing launch control ' + id);
    return {classList:{add(name) { assert.equal(name,'hidden'); }}};
  }},
  mhPersist:{title(){}}, saveState(){}, setFieldDialogue(){}, updateAmbientBgm(){}, updateSimpleFieldAction(){}
};
const g = vm.runInNewContext(code, context);
context.state = g.createInitialState();
assert.equal(g.journeyInProgress(),false);
g.enterJourneyNow();
assert.equal(g.journeyInProgress(),true);
assert.doesNotMatch(index,/starterChoice|pappos|パッ?ポス/i);
assert.doesNotMatch(JSON.stringify(g.DEX_SPECIES),/pappos|パッ?ポス/i);
const q = g.QUESTION_INDEX['lycopolis-q6'];
for (const color of ['red','green','blue']) {
  const id = 'starter_' + color + '_pappos';
  const data = g.createInitialState();
  data.party.unshift({speciesId:id, lv:8, exp:27, hp:24});
  data.party.push({speciesId:'pappos_thomas',lv:22,hp:61});
  data.battle = {wildSpeciesId:'pappos_thomas',
    questions:[{id:q.id, choices:['アッダー','パッティーグ','トマス','パポス'],answer:3}]};
  const upgraded = g.migrateJourney(data);
  assert.equal(data.party[0].speciesId,id);
  assert.equal(upgraded.party[0].speciesId,'mar_adda');
  assert.equal(upgraded.party[0].lv,8);
  assert.equal(upgraded.party[0].exp,27);
  assert.equal(upgraded.party.at(-1).hp,61);
  assert.equal(upgraded.party.at(-1).speciesId,upgraded.battle.wildSpeciesId);
  assert.equal(upgraded.battle.questions[0].choices[3],q.choices[q.answer]);
  assert.equal(g.migrateJourney(upgraded).party[0].exp,27);
  assert.equal(g.migrateJourney({...data,party:data.party.slice(0,1)}).party[0].speciesId,'mar_adda');
}
console.log('Title handoff and legacy journeys passed');
