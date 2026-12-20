// Exercise the shipped compatibility renderer without a graphics driver.
// Pass an optional full city export to include the effective street furniture.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(path.join(__dirname,'..','public','assets','modules',n),'utf8');
const game=read('game.js');
const rows=JSON.parse(read('monument-sites.js').match(/const DATA = (\{"rows":.*?"heptastadion".*\});/)[1]).rows;
const plan=rows.map(row=>row.replace(/B/g,'L').replace(/#/g,'.'));
const zone=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2],'utf8')):{
  renderGrid:plan,renderScale:5,grid:plan.flatMap(row=>Array(5).fill([...row].map(c=>c.repeat(5)).join(''))),
  furniture:[],fleet:[{x:80.6,z:55.16,h:0,len:1.36,kind:'grain',sail:'furled'}]
};
function part(start,end){
  const a=game.indexOf(start),b=game.indexOf(end,a);
  assert.ok(a>=0&&b>a,start);
  return game.slice(a,b);
}
const city=vm.runInNewContext(`
  let cx,cz,scale,closeView,zoneKey='',groundCount,groundMesh,material=0,triangles=[];
  const rendererMode='software',width=1190,height=810,sp=.57287;
  ${part('  const colors = new Map();','  function dome(')}
  ${part('  function commitGround(){','  // Geometry adapted')}
  ${part('  let polisPatch=', '  function update(){')}
  (x,z,close=true,key='polis')=>{
    cx=x;cz=z;closeView=close;scale=close?126:57;polisGround(zone,key);
    return groundMesh;
  }
`,{zone,window:{}});
const street=city(437,402);
assert.strictEqual(city(437.25,402),street,'repeated steps in one patch should reuse the mesh');
assert.notStrictEqual(city(437,402,true,'reloaded'),street,'returning to the city must invalidate the old ground');
const overview=city(437,402,false),quay=city(405,280);
for(const [mesh,cx,cz] of [[street,437,402],[overview,437,402],[quay,405,280]]){
  assert.ok(mesh.length%30===0&&mesh.length>0&&mesh.every(Number.isFinite));
  assert.ok(mesh.length/30<25000,'too many triangles in one patch');
  let paving=false,roofs=false,water=false,mast=false;
  for(let i=0;i<mesh.length;i+=10){
    const dx=mesh[i]-cx,y=mesh[i+1],dz=mesh[i+2]-cz;
    assert.ok(Math.abs(dx)<30&&Math.abs(dz)<30,'wrong world origin or unbounded geometry');
    paving||=Math.hypot(dx,dz)<.76&&y>0&&y<.01;
    roofs||=y>.5;
    water||=mesh[i+9]===1;
    mast||=Math.hypot(dx,dz+2.2)<.3&&y>3;
  }
  assert.ok(paving&&roofs,'missing street or buildings');
  if(mesh===quay)assert.ok(water&&mast,'moored ship missing from its chart position');
}
// Both continuous shoulders must meet the sea in every row, even at
// former five-cell jumps and where the camera switches ground patches.
const rowsBefore=zone.grid.slice();
for(const cz of [172,196,220,244,268]){
  const causeway=city(279.5+(cz-164.5)*4/11,cz,false);
  assert.ok(causeway.every(Number.isFinite)&&causeway.length/30<25000);
  const sections=new Set();
  for(let i=0;i<causeway.length;i+=10){
    const z=causeway[i+2],y=causeway[i+1];
    if(z<159.5||z>279.5||Math.abs(z-cz)>12.5)continue;
    const offset=causeway[i]-279.5-(z-164.5)*4/11;
    if(causeway[i+9]===4&&Math.abs(y+.105)<1e-6){
      assert.ok(Math.abs(Math.abs(offset)-11.25)<.0001&&causeway[i+4]>0,'broken bank');
      sections.add([z,Math.sign(offset)].join());
    }
    if(causeway[i+9]===2&&Math.abs(offset)<.0001&&Math.abs(y-.005)<1e-6)
      sections.add([z,0].join());
  }
  for(let z=cz-12.5;z<=Math.min(cz+12.5,279.5);z++)for(const side of [-1,0,1])
    assert.ok(sections.has([z,side].join()),'missing mole section '+z+' / '+side);
}
assert.deepEqual(zone.grid,rowsBefore,'drawing the banks must leave the navigable grid alone');
console.log('Alexandria compatible field triangles',...[street,overview,quay].map(m=>m.length/30));
