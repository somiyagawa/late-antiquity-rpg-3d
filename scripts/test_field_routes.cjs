// Boot the published world in script order, without a renderer or browser storage.
// In particular, the monument and geography hooks alter the effective exits.
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, '..', 'public', file), 'utf8');
const element = {
  getContext: () => ({}), classList: {contains: () => false, add(){}, remove(){}},
  addEventListener(){}, querySelector: () => null, querySelectorAll: () => [],
  style: {}, dataset: {}, setAttribute(){}, appendChild(){}, append(){},
  insertAdjacentElement(){}, before(){}, after(){}, insertAdjacentHTML(){}
};
const document = {
  documentElement: {lang:'ja'}, body:element, head:element, getElementById: () => element,
  querySelector: () => null, querySelectorAll: () => [], addEventListener(){},
  createElement: () => ({...element})
};
class Observer { observe(){} }
const ctx = vm.createContext({
  localStorage:{getItem: () => null}, console, document, performance, location:{search:''},
  navigator:{language:'ja'}, requestAnimationFrame(){}, addEventListener(){}, setTimeout(){},
  setInterval(){}, URLSearchParams, matchMedia: () => ({matches:false}), Image:class {},
  MutationObserver:Observer, ResizeObserver:Observer
});
ctx.window = ctx.self = ctx;
const files = Array.from(read('index.html').matchAll(/([^ /"]+\.js)\?v=[a-f0-9]+/g), m => m[1]);
const game = read('assets/modules/game.js');
assert.ok(files.includes('game.js') && files.includes('history-conversations.js'));
for (const file of files.slice(files.indexOf('game.js'), files.indexOf('history-conversations.js')+1)) {
  if (['modal-accessibility.js', 'battle-feedback.js', 'temple-photos.js', 'battle-reactions.js'].includes(file)) continue;
  vm.runInContext(file === 'game.js' ? game : read('assets/modules/'+file), ctx, {filename:file});
}
const start = game.indexOf('initArchaeologicalUrbanPlans();initInteriorWorld();');
const end = game.indexOf('initLightMealWorld();', start);
assert.ok(start >= 0 && end > start);
vm.runInContext(game.slice(start, end+'initLightMealWorld();'.length), ctx);
// Capture the true-scale pass without allocating the city mesh. A static
// garden may replace the old trees only on land outside the walking grid.
{
  const polis=vm.runInContext('INTERIOR_ZONES.alexandria_polis',ctx);
  const hook=ctx.MH_TRUE_SCALE.alexandria_polis;
  const sink=new Proxy({},{get:()=>()=>{}});
  hook(sink,{}, {we:{},St:()=>[1,1,1],xi:(x,y,r,n)=>Array(n).fill([x,y])});
  assert.ok(!Object.hasOwn(polis,'axPlanted'));
  const counts={};
  for(const [kind,x,z,angle,size] of hook.axPlanted){
    counts[kind]=(counts[kind]||0)+1;
    assert.ok([x,z,angle,size].every(Number.isFinite));
    assert.ok(polis.districtDoors.every(d=>Math.hypot(x-d.x,z-d.y)>.5));
    if(kind==='kitchen')for(let j=z-2;j<=z+2;j++)for(let i=x-2;i<=x+2;i++)
      assert.notEqual(polis.grid[j][i],'.',kind+' '+i+','+j);
  }
  assert.deepEqual(counts,{kitchen:107,pergola:28,workshop:64});
  console.log('Alexandria plantings',counts);
}
const api = vm.runInContext(`({
  zones: Object.values({...OVERWORLD_ZONES,...INTERIOR_ZONES}).map(mhCityLinks.field),
  visit(z){state.zoneId=z.id; state.interiorReturn=null; prepareInteriorTransition(z)},
  findSafeZoneSpawn, archaeologicalSafePosition, gateDestination, resolveGameZone,
  districtEntrance, mhCityLinks, isBlockedTile
})`, ctx);
// A journey saved on the old camel tile must still have a safe entry.
{
  const z=api.resolveGameZone('palmyra');
  assert.ok(api.isBlockedTile(z,2,2));
  assert.ok(!api.archaeologicalSafePosition(z,2,2));
  for(const [x,y] of [[3,1],[3,2],[2,1],[1,2],[2,3]])assert.ok(!api.isBlockedTile(z,x,y));
}
// These animals are fixed in the interior plan even without a renderer.
{
  const rooms=api.zones.filter(z=>z.id.startsWith('alexandria_house_')&&z.herd);
  let count=0;
  for(const z of rooms)for(const a of z.herd){
    if(a.kind==='hen'||a.len)continue;
    assert.ok(api.isBlockedTile(z,a.x0,a.z0),z.id+' '+a.id);
    assert.ok(!api.archaeologicalSafePosition(z,a.x0,a.z0));
    count++;
  }
  assert.equal(count,13);
  assert.ok(!api.isBlockedTile(api.resolveGameZone('alexandria_house_birds'),10,6));
  assert.ok(!api.isBlockedTile(api.resolveGameZone('alexandria_house_insula'),2,9));
  const shop=api.resolveGameZone('alexandria_house_bakery');
  for(const [x,y] of [[11,6],[11,5],[11,4],[12,4],[12,3],[13,3],[14,3],[14,4],[14,5],[13,5]])
    assert.ok(!api.isBlockedTile(shop,x,y));
}
// Test the actual floor plans, including adjacent wall and doorway cells.
{
  const patches=[];
  for(const z of api.zones.filter(z=>z.id.startsWith('alexandria_house_'))){
    for(const a of z.herd||[]){
      if(a.kind!=='hen')continue;
      assert.equal(a.len,0);
      assert.equal(a.x0%1,.5);assert.equal(a.z0%1,.5);
      for(const x of [a.x0-.5,a.x0+.5])for(const y of [a.z0-.5,a.z0+.5]){
        assert.equal(z.grid[y][x],'.',z.id);
        assert.ok(!api.isBlockedTile(z,x,y),z.id+' '+x+','+y);
      }
      patches.push([z.id,a.x0,a.z0].join('/'));
    }
  }
  assert.equal(patches.length,7);
  assert.equal(new Set(patches).size,7);
}
const expected = {
  pharos_lantern:'pharos_terrace', pharos_terrace:'pharos_f2', pharos_f2:'pharos_f1',
  pharos_f1:'pharos_court', alexandria_mouseion_court:'alexandria_polis',
  alexandria_serapeum_cella:'alexandria_serapeum_court', alexandria_serapeum_court:'alexandria_polis',
  giza_sphinx:'giza_plateau', giza_plateau:'babylon', saqqara_court:'memphis_q_west',
  saqqara_serapeum_vaults:'saqqara_serapeum', memphis_ptah_south:'memphis'
};
// Geometry only: the end of a path may be a blocked interaction tile.
// Count a point as accessible when the player can stand on or beside it.
// District doors can also be arrival tiles; a gate always ends a walk.
function checkFloor(z, x, y) {
  const w = z.grid[0].length, h = z.grid.length;
  const seen = new Uint8Array(w*h), queue = new Int32Array(w*h);
  let end = 0;
  function visit(u,v) {
    if (u < 0 || u >= w || v < 0 || v >= h) return;
    const k = v*w + u;
    if (seen[k]) return;
    seen[k] = 1;
    if (!api.isBlockedTile(z,u,v) && !api.gateDestination(z,u,v)) queue[end++] = k;
  }
  visit(x,y);
  for (let i=0; i<end; i++) {
    const u = queue[i]%w, v = Math.floor(queue[i]/w);
    visit(u-1,v); visit(u+1,v); visit(u,v-1); visit(u,v+1);
  }
  const points = [...z.npcs, ...z.landmarks, ...(z.districtDoors || []),
    ...(z.furniture || []).filter(f => f.lore || f.task)];
  for (const p of points) {
    assert.ok(p.x>=0 && p.y>=0 && p.x<w && p.y<h && seen[p.y*w+p.x],
      'unreachable '+z.id+' / '+(p.id || p.target)+' at '+p.x+','+p.y);
  }
  return points.length;
}
const checked = new Set();
let menus = 0, points = 0;
for (const z of api.zones) {
  api.visit(z);
  const {x,y} = api.findSafeZoneSpawn(z);
  assert.ok(api.archaeologicalSafePosition(z,x,y) && !api.gateDestination(z,x,y),
    'unsafe fallback spawn in '+z.id+' at '+x+','+y);
  points += checkFloor(z,x,y);
  if (!(z.indoor || z.isDistrict) || z.id === 'alexandria_polis') continue;
  const route = api.mhCityLinks.returnPath(z);
  assert.ok(route, 'no return action in '+z.id);
  checked.add(z.id);
  if (expected[z.id]) assert.equal(route.target, expected[z.id], z.id);
  if (route.menu) {
    const exits = Object.values(api.mhCityLinks.exits(z) || {});
    const doors = z.districtDoors || [];
    const choices = [...exits,...doors].filter(d => d && api.resolveGameZone(d.target));
    assert.ok(choices.length > 0, 'empty travel menu in '+z.id);
    menus++;
  } else {
    assert.ok(api.resolveGameZone(route.target), 'missing destination in '+z.id);
    if (route.door) {
      const d = api.districtEntrance(z,route.door.x,route.door.y);
      assert.equal(d?.target, route.target, 'invalid doorway in '+z.id);
    } else {
      assert.ok(['up','down','left','right'].includes(route.dir), z.id);
      assert.equal(api.mhCityLinks.exits(z)[route.dir]?.target, route.target, z.id);
    }
  }
}
for (const id of Object.keys(expected)) assert.ok(checked.has(id), 'missing route test for '+id);
console.log('Field routes ·',api.zones.length,'safe spawns,',points,'reachable points,',checked.size,'return actions including',menus,'travel menus OK.');
