// Run on the shipped engine. Optionally pass a field export as in test_alexandria_streets.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const part=n=>read('scripts/alexandria_'+n+'.js');
const engine=read('public/assets/modules/mihr3d-engine.js'),sites=read('public/assets/modules/monument-sites.js');
for(const k of ['shore','causeway','buffer','gardens','palm'])assert.ok(engine.includes(part(k)));
for(const k of ['canopies','island'])assert.ok(sites.includes(part(k)));
const window={};
vm.runInNewContext(engine.replace('window.Mihr3D={','window.coast={mhIslandDetail,mhPharosGardenStudy,Nc};window.Mihr3D={'),
  {window,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {mhIslandDetail,mhPharosGardenStudy,Nc}=window.coast;
for(const kind of ['date','olive','young','strand','planter','house','nets','reef']){
  const a=mhIslandDetail(kind,3);
  assert.ok(a.P.length>300&&a.P.length<4000*9,kind);
  assert.equal(a.C.length,a.P.length);assert.equal(a.S.length*3,a.P.length);
  assert.ok([a.P,a.S,a.C].every(v=>v.every(Number.isFinite)));
  assert.deepEqual(a.P,mhIslandDetail(kind,3).P);
  if(['date','young','olive'].includes(kind))assert.ok(Math.max(...a.S)>.2);
  console.log(kind,a.P.length/9);
}
const study=new Nc();mhPharosGardenStudy(study);
assert.ok(study.k.length/3<80000&&study.p.every(Number.isFinite));
const e={};vm.runInNewContext(part('buffer'),{e,i:{id:'alexandria_polis'}});
for(let i=0;i<=60000;i++)e.a.push(i,0,-i,.1,.2,.3,.4,.5,.6,7);
const raw=e.data();assert.equal(raw.length,600010);assert.equal(raw[600000],60000);assert.equal(raw[600005],Math.fround(.3));
const rows=JSON.parse(sites.match(/const DATA = (\{"rows":.*?"heptastadion".*\});/)[1]).rows;
const z=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2])):{
  grid:rows.flatMap((s,y)=>Array(5).fill([...s].map((c,x)=>(y>=4&&y<=6&&x>=77&&x<=79?'L':c==='#'?'.':c).repeat(5)).join(''))),furniture:[],npcs:[]};
z.npcs=z.npcs.map(q=>Array.isArray(q)?{x:q[0],y:q[1]}:q);
z.landmarks??=[];z.districtDoors??=z.doors||[];
if(z.lots)z.pharosYards=z.lots;
else vm.runInNewContext(part('island'),{z});
assert.equal(z.pharosYards.length,25);
const n=vm.runInNewContext(part('streets').split('const mhAlex=')[0]+';mhStreetNetwork')(z);
const props=[];
vm.runInNewContext(part('shore'),{It:z,placeCoast:(...a)=>props.push(a),market:(...a)=>props.push(['stall',...a])});
for(const [k,x,y] of props){
  if(k!=='reef')assert.equal(z.grid[Math.round(y)][Math.round(x)],'.',k+' '+x+','+y);
}
for(const start of [{x:437,y:402},{x:407,y:287}]){
  const route=n.path(n.flood({x:402,y:22}),start);
  assert.ok(route.length>500&&route.every(q=>n.open(q.x,q.y)));
  for(const [k,x,y] of props){
    // Without the expanded wall grid only the sea side of the gate is exact.
    if(k==='strand'||k==='reef'||(!process.argv[2]&&y>=280))continue;
    assert.ok(route.every(q=>Math.hypot(x-q.x,y-q.y)>.33),k+' over path at '+x+','+y);
  }
  console.log('Pharos path',route.length);
}
