// Exercise the actual voyage generator before the engine batches its triangles.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const game=read('public/assets/modules/game.js');
assert.ok(game.includes(read('scripts/alexandria_deck.js')));
const routes=read('public/assets/modules/connecting-routes.js');
const grid=Array.from(routes.slice(routes.indexOf('const ship=zone(ids[4]'),routes.indexOf('ship.isSeaVoyage')).matchAll(/'([~=<>F]{16})'/g),m=>m[1]);
assert.equal(grid.length,11);
const body=game.slice(game.indexOf('const MW=(()=>'),game.indexOf('// ---- Roads',game.indexOf('const MW=(()=>')));
const env={};
vm.runInNewContext(`
let material=0,triangles=[];
function withMaterial(k,f){const saved=material;material=k;f();material=saved}
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
function box(){}
${body}
return W;})();
this.build=zone=>{triangles=[];if(!MW.voyage(zone))throw Error(zone.id);return triangles};
`,env);
const control=env.build({id:'test',grid}),deck=env.build({id:'v15_med_ship',grid});
const extra=deck.slice(control.length);
assert.ok(deck.every(Number.isFinite));
assert.ok(extra.length>0&&extra.length<3000*30);
let aft=0,bow=0;
for(let i=0;i<extra.length;i+=10){
  const x=extra[i];
  assert.ok(x<1.5||x>13.5,'Keep the exit tiles free');
  if(x<1.5)aft++;else bow++;
}
assert.ok(aft&&bow);
assert.equal(env.build({id:'test',grid}).length,control.length);
console.log('Deck additions',aft/3,bow/3,'triangles, both exits clear');

// Frame both speakers, including diagonal approaches, without changing other NPCs.
const engine=read('public/assets/modules/mihr3d-engine.js');
const start=engine.indexOf('if(ee.id==="alexandria_polis"&&Me.id==="district_alexandria_resident")');
assert.ok(start>0);
const lens=new vm.Script(engine.slice(start,engine.indexOf('if(ee.id==="alexandria_caesareum"&&Me.id===',start)));
for(const [Ae,J] of [[1024,650],[390,844]]){
  for(let i=0;i<8;i++){
    const He=Math.sin(i*Math.PI/4),ge=Math.cos(i*Math.PI/4);
    const me={focus:{}},Me={id:'district_alexandria_resident'};
    const context={He,ge,Ae,J,Re:1,me,Me,ee:{id:'alexandria_polis'},Q:{y:0},H:()=>0};
    lens.runInNewContext(context);
    assert.ok(Number.isFinite(me.focus.y)&&Number.isFinite(me.pitch));
    assert.ok(me.dist>=1.48&&me.dist<3.5);
    assert.ok(Math.abs(He*Math.cos(me.yaw)+ge*Math.sin(me.yaw))>.9);
    context.me={};Me.id='other';lens.runInNewContext(context);
    assert.deepEqual(context.me,{});
  }
}
// Anna's portrait lens keeps the wrapped letter in frame in landscape and
// narrow portrait layouts, regardless of the direction of approach.
for(const [Ae,J] of [[1024,650],[390,844]]){
  for(let i=0;i<8;i++){
    const He=Math.sin(i*Math.PI/4),ge=Math.cos(i*Math.PI/4);
    const me={focus:{set(x,y,z){this.x=x;this.y=y;this.z=z;}}};
    const Me={id:'v15_med_ship_passenger',x:5,z:4};
    const context={He,ge,Ae,J,Re:1,me,Me,ee:{id:'v15_med_ship'},H:()=>0};
    lens.runInNewContext(context);
    assert.ok(Number.isFinite(me.focus.y)&&Number.isFinite(me.pitch));
    assert.ok(me.dist>=1.5&&me.dist<3.6);
    assert.ok(Number.isFinite(me.yaw));
  }
}
