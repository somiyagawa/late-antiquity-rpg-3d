// Check the hosted street projection without changing the source maps or saves.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const src=fs.readFileSync(path.join(__dirname,'alexandria_links.js'),'utf8');
const id='alexandria_polis',districts=['alexandria','district_alexandria_harbour','alexandria_q_brucheion','v13_alex_bookmarket'];
const roads=['road_libya_coast','w_piraeus','road_delta_west','lake_delta_north'];
const city={id,spawn:{x:437,y:402},grid:Array(585).fill('.'.repeat(870)),furniture:[{x:441,y:401}],
  npcs:[{id:'guide',x:441,y:402}],landmarks:[],
  districtDoors:[...districts,...roads].map((target,i)=>({target,x:10+i,y:10,spawn:{x:i,y:1}}))};
const maps={[id]:city,inn_alexandria:{},house_alexandria:{},v15_med_ship:{}};
for(const [i,name] of districts.entries()){
  const items=(key,n)=>Array.from({length:n},(_,j)=>({id:name+key+j,x:j,y:1}));
  maps[name]={id:name,npcs:items('npc',[6,2,2,3][i]),landmarks:items('record',[6,3,2,3][i])};
}
maps.district_alexandria_harbour.districtDoors=[{target:'v15_med_ship',label:'海路・ガザのマイウマへへ進む'}];
const before=JSON.stringify(maps);
const {field,arrival,exits,plan}=vm.runInNewContext(src+'\nmhCityLinks',{INTERIOR_ZONES:maps,resolveGameZone:k=>maps[k]});
const z=field(city);
const shipDoor=z.districtDoors.find(d=>d.target==='v15_med_ship');
assert.deepEqual([shipDoor.x,shipDoor.y,shipDoor.label],[416,283,'海路・ガザのマイウマへ']);
assert.equal(field(city),z);assert.equal(field(maps.alexandria),maps.alexandria);
assert.equal(z.npcs.length,14);assert.equal(z.landmarks.length,14);
assert.equal(z.districtDoors.length,7);assert.equal(z.grid,city.grid);
const used=new Set();
for(const p of [...z.npcs,...z.landmarks,...z.furniture,...z.districtDoors]){
  const k=p.x+','+p.y;
  assert.ok(!used.has(k));used.add(k);
}
for(const name of districts){
  const a=arrival(name,'outside');
  assert.equal(a.zoneId,id);assert.ok(!used.has(a.x+','+a.y));
  for(const key of ['npcs','landmarks'])for(const old of maps[name][key]){
    const q=z[key].find(n=>n.id===old.id);
    assert.equal(q.streetSource,name);
  }
}
for(const d of z.districtDoors){
  const a=arrival('alexandria',d.target);
  assert.equal(Math.abs(a.x-d.x)+Math.abs(a.y-d.y),1);
}
assert.equal(arrival('inn_alexandria',id),null);
assert.deepEqual(Object.values(exits(z)).map(e=>e.target),roads);
let count=0;
plan({save(){},restore(){},translate(){},rotate(){},fillRect(){count++}},z,
     {width:900,height:600,scale:.5,offsetX:-17000,offsetY:-15800},80);
assert.ok(count>500&&count<2000);
assert.equal(JSON.stringify(maps),before);
console.log('Alexandria returns, conversations, records, city exits and local plan OK');
