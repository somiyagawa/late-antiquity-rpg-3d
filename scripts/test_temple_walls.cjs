// node --max-old-space-size=256 scripts/test_temple_walls.cjs
// Exercise the shipped hall builder, meshes, record IDs, UVs and disposal.
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {createHash} = require('node:crypto');
const vm = require('node:vm');
const read = p => readFileSync(p,'utf8');
const moduleText = name => read('public/assets/modules/'+name+'.js');
const tag = 'window.Mihr3D={';
const window = {};
const ctx = {window,console,performance,URL,atob,btoa,TextEncoder,TextDecoder,AbortController};
const testExports = 'window.qa={we,mhWestURL,Nc,mhDreamStela,mhReliefSiteOf,mhInteriorSurfaces,mhReliefLabel,MH_THEBES,S0,d0,jp,$p,Gn,Gt,mhTempleInside,mhWallCoordinates,MH_RECORDED_WALLS,Tt,on,mhTemplePlateFinish};';
const lightExports = 'window.lighting={mhTempleHalls,mhTempleCellae,mhStoneBounce,n0};';
vm.runInNewContext(moduleText('mihr3d-engine').replace(tag,testExports+lightExports+tag),ctx);
const {mhTempleHalls,mhTempleCellae,mhStoneBounce,n0}=window.lighting;
function lights(id,hour){
  const rgb=()=>({setRGB(r,g,b){this.rgb=[r,g,b]}});
  const key={color:rgb()},hemi={color:rgb(),groundColor:rgb()};
  mhStoneBounce({id},n0(hour),key,hemi);
  return {key,hemi};
}
const halls=new Set(['dendera_hall','karnak_hypostyle','temple_medinet_habu',
                     ...mhTempleHalls,...mhTempleCellae]);
const egypt=read('docs/egypt-map-index.md');
assert.equal(halls.size,27);
for (const id of halls) {
  assert.ok(egypt.includes('| `'+id+'` |'),id);
  const day=lights(id,12), dusk=lights(id,17.7), night=lights(id,22.3);
  assert.ok(day.key.color.rgb[2]>dusk.key.color.rgb[2],id);
  assert.ok(day.key.intensity>night.key.intensity && night.key.intensity>.65,id);
  assert.ok(night.hemi.intensity>.45 && night.hemi.color.rgb[2]>night.hemi.color.rgb[0],id);
}
assert.ok(lights('edfu_barque_sanctuary',12).key.intensity<lights('edfu_pronaos',12).key.intensity);
for(const id of ['alexandria_polis','dendera_roof_kiosk','unknown'])
  assert.equal(lights(id,12).key.intensity,undefined);
const {S0,d0,jp,$p,Gn,Gt,mhTempleInside,mhWallCoordinates,MH_RECORDED_WALLS} = window.qa;
// The two terrain scales share the east-facing, unmirrored plate.
const {Nc,mhDreamStela,mhReliefSiteOf} = window.qa;
for(const scale of [.14,1/1.85]) {
  const mesh = new Nc();
  mhDreamStela(mesh,1,2,3,scale);
  const panel = mesh.mhReliefs.find(o => o.opt.key==='ld68');
  const [a,b,,d] = panel.corners;
  assert.ok(a[0]>1 && a[2]>b[2] && d[1]>a[1]);
  assert.ok(Math.abs(panel.w/panel.h - 1275/1540)<1e-7);
}
assert.ok(mhReliefSiteOf({zone:'unknown'}).mute);
const plateFile = window.qa.mhWestURL('ld68');
assert.equal(createHash('sha256').update(readFileSync('public/'+plateFile)).digest('hex'),
  '782dc4945fb5d46ed495b38f4445e20a799b43dcd1ea8b9788a6a3d9a1b3ab32');
const reader = read('public/inscriptions.html');
assert.ok(reader.includes('temple-photos.js?v='+createHash('sha256').update(moduleText('temple-photos')).digest('hex').slice(0,12)));
// No mirrored or hand-set band may substitute for the published photograph.
assert.doesNotMatch(reader,/amun-.*svg|Interpretive drawing/);
assert.ok(reader.includes("[162,115,")&&reader.includes("[163,116,"));
const {mhInteriorSurfaces,mhReliefLabel,MH_THEBES} = window.qa;
assert.equal(mhReliefLabel(null,[]),0);
window.TEMPLE_PHOTO_SURFACES={sample:{wall:['w'],column:['c'],ceiling:['top']}};
for(const trueScale of [true,false]){
 const f=mhInteriorSurfaces({id:'sample',trueScale,indoor:true,interiorKind:'temple'});
 assert.ok(!f.wall&&!f.column&&f.ceiling[0]==='top');
}
delete window.TEMPLE_PHOTO_SURFACES;
const copies=[
  ['habu',211,'4e0afb8d64cdb3bd3d4fd84fddc836fbaa75dfd2347353d9aad7764d914faecb'],
  ['habuancestors',213,'28bad9657f85ba687255f88377c70b06b653b81f83024c11ea0627c98c3fbc00'],
  ['habubirds',212,'efd80a04b0cb02196648bfc052a93a643c54b62854f33277907cfb39fa9a46b9'],
  ['habulibation',212,'efd80a04b0cb02196648bfc052a93a643c54b62854f33277907cfb39fa9a46b9'],
];
for(const [id,page,hash] of copies){
  const src=window.qa.mhWestURL(id);
  assert.equal(src,'./assets/inscriptions/ld-iii-'+page+'.jpg');
  assert.equal(createHash('sha256').update(readFileSync('public/'+src)).digest('hex'),hash);
  const [x,y,w,h]=MH_THEBES[id].crop;
  assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=1&&y+h<=1);
}
const sites = moduleText('monument-sites');
const naos = JSON.parse(sites.match(/const DATA = (\{"naos":.*\});/)[1]).naos;
const karnak = JSON.parse(sites.match(/const DATA = (\{"luxor":.*\});/)[1]).karnakA;
assert.ok(sites.includes('grid: DATA.naos.slice(), trueScale: true, nileScreens: true,'));
const photoSource = moduleText('temple-photos');
vm.runInNewContext(photoSource.replace('  addCredits();',''),ctx);
const {wallPlate,wallSource,records} = window.TEMPLE_PHOTOS;
for (const {record} of records().flatMap(site=>site.photos)) {
  if (!record?.includes('_plate_')) continue;
  const [zone,key]=record.split('_plate_');
  const inPlace=MH_RECORDED_WALLS[zone]?.some(p=>p[0]===key);
  assert.match(wallSource(record,false), inPlace ? /記録図/ : /比較資料/,record);
  assert.match(wallSource(record,true), inPlace ? /Recorded here|North exterior wall/ : /Reference only/,record);
}
assert.match(wallSource('dendera_hall_plate_C_lintel',true,true),/Comparison/);
assert.match(wallSource('dendera_hall_plate_C_lintel',false),/第34図/);
assert.equal(wallSource('unrelated',false),'');
assert.ok(reader.includes('wallSource?.(item.record,en)'));
assert.equal(wallPlate('dendera_hall','K_north_a'),undefined);
assert.equal(wallPlate('karnak_hypostyle','E_back'),undefined);
const index = read('public/index.html');
for(const name of ['temple-photos','mihr3d-engine','monument-sites','i18n-en']){
  const digest = createHash('sha256').update(moduleText(name)).digest('hex');
  assert.equal(JSON.parse(read('build-manifest.json')).modules[name+'.js'].hosted_sha256,digest);
  assert.ok(index.includes(name+'.js?v='+digest.slice(0,12)));
}
const shared = {arch3d:'hall', archStyle:'egypt', indoor:true, interiorKind:'temple', trueScale:true};
const dendera = {...shared, id:'dendera_hall', grid:naos, wallH:3.4, columnH:4.2,
  colR:.48, colRByRow:{33:.6,36:.6,39:.6,42:.6}, nileScreens:true};
const north = {...shared, id:'karnak_hypostyle', grid:karnak.rows, wallH:4.6, columnH:4.4, mergeWalls:true};

function compile(material){
  const {Tt}=window.qa;
  const shader={vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag,uniforms:{}};
  material.onBeforeCompile(shader);
  return shader;
}
for(const [medium,ld] of [['paper',211],['paper',212],['paper'],['ink'],['paint'],['edfu']]){
  const material=new window.qa.on();
  window.qa.mhTemplePlateFinish(material,medium,ld);
  const {fragmentShader:frag,vertexShader:vert}=compile(material);
  assert.match(vert,/vPlatePos =/);
  assert.ok(frag.indexOf('float plateHeight')>frag.indexOf('#include <map_fragment>'));
  assert.match(frag,/mh_bump\(-vViewPosition, normal, plateHeight/);
  if(medium==='paper'){
    assert.ok(material.transparent && !material.depthWrite);
    assert.match(frag,/diffuseColor.a \*= traceInk/);
  }
  if(medium==='edfu'){
    assert.ok(material.transparent && !material.depthWrite && !material.emissiveMap);
    assert.match(frag,/diffuseColor.a \*= ink/);
    assert.ok(frag.indexOf('float gilding')>0 && frag.indexOf('float gilding')<frag.indexOf('metalnessFactor = .32*gilding'));
    assert.match(moduleText('mihr3d-engine'),/mhTemplePlateFinish\(mat,'edfu'\)/);
  }
  material.dispose();
}

function check(zone, expected) {
  const original = JSON.stringify(zone);
  const packed = S0(zone);
  const geometry = d0(packed,Array.from({length:packed.length/30},(_,i) => i*30));
  const panels = MH_RECORDED_WALLS[zone.id];
  if(zone===dendera){
    const lintel=panels.find(p=>p[0]==='C_lintel');
    assert.equal(zone.grid[22][11],'.');
    assert.ok(lintel[5]>1.5 && lintel[4]===-1);
    assert.deepEqual(Array.from(lintel[9],r=>[...r]),[[18,0,1198,425],[19,477,1199,424]]);
    assert.ok(lintel[1]+lintel[6]/2<panels.find(p=>p[0]==='C_entr_r')[1]-2.76/2);
  }
  const tomb=zone.interiorKind==='tomb';
  const {uv,hits} = mhWallCoordinates(geometry,panels,tomb?window.qa.we.rock:window.qa.we.ashlar);
  assert.deepEqual([...hits],expected);
  const used = new Set();
  const {position,normal} = geometry.attributes;
  panels.forEach(([key,x,z,nx,nz,bottom,width,height,[a,b,w,h]],i) => {
    const src = tomb?window.qa.mhWestURL(key):wallPlate(zone.id,key);
    const sha = tomb?{kv2:'1ee5403422e3fec9713845a9c0620b12d3ed51ebbd9ac54a431a2755a9f636b3',
      kv6:'95b658c067bbed934eca4962c2516585c5ec8ec63a9da8dcb281774225812d78'}[key]:
      src.match(/illustrations\/([0-9a-f]{64})\.webp$/)[1];
    assert.equal(createHash('sha256').update(readFileSync('public/'+src)).digest('hex'),sha);
    for(let s=a;s<a+w;s++) for(let t=b;t<b+h;t++){
      assert.ok(s>=0 && s<8 && t>=0 && t<(zone===north?4:8));
      assert.ok(!used.has(s+','+t),'overlapping atlas cells');
      used.add(s+','+t);
    }
    let left=Infinity,right=-Infinity,low=Infinity,high=-Infinity;
    for(let j=0;j<position.count;j++) if (uv[3*j+2]===i+1) {
      // Project the UVs back into world space. This catches mirrored glyphs,
      // clipped registers, displaced screens and wrong-facing walls.
      const u = uv[3*j], v = uv[3*j+1];
      assert.ok(Math.abs(normal.getX(j)-nx)+Math.abs(normal.getZ(j)-nz)<.001);
      assert.ok(Math.abs(position.getX(j)-(x+(u-.5)*width*nz))<.001);
      assert.ok(Math.abs(position.getZ(j)-(z-(u-.5)*width*nx))<.001);
      assert.ok(Math.abs(position.getY(j)-(bottom+v*height))<.001);
      left=Math.min(u,left);right=Math.max(u,right);low=Math.min(v,low);high=Math.max(v,high);
    }
    assert.ok(left<=0 && right>=1 && low<=0 && high>=1, key+' must fit on the stone');
  });
  const mesh = new Gt(geometry,$p(jp()));
  mesh.name='architecture';
  const group = new Gn();
  group.add(mesh);
  let cleaned=0;
  const ground = {group, dispose:()=>{ cleaned++;geometry.dispose(); }};
  const base = mesh.material;
  ctx.document={createElement:()=>({getContext:()=>({fillRect(){}})})};
  ctx.location={protocol:'https:'};
  ctx.createImageBitmap=()=>assert.fail('must not decode after leaving a room');
  let signal;
  ctx.fetch=(_src, init)=>new Promise((_,reject)=>{
    signal=init.signal;
    signal.addEventListener('abort',()=>reject(Error('left the hall')));
  });
  mhTempleInside({...zone,trueScale:false},ground);
  assert.equal(signal,undefined);
  mhTempleInside(zone,ground);
  assert.equal(signal.aborted,false);
  assert.equal(mesh.material,base);
  ground.dispose();
  assert.equal(signal.aborted,true);
  assert.equal(cleaned,1);
  assert.equal(JSON.stringify(zone),original);
  console.log(zone.id, panels.length,'panels,',hits.reduce((a,b)=>a+b),'wall triangles OK');
}
check(dendera,[2,2,2,2,8,4,6,6,8,8,6,6,4,4,12,12,2]);
check(north,[2,2]);
const tombData=JSON.parse(sites.match(/const DATA = (\{"naos":.*\});/)[1]);
for(const [id,data,hits] of [['kv2_rameses_iv',tombData.kv2,4],['kv6_rameses_ix',tombData.kv6,8]]){
  check({...shared,id,interiorKind:'tomb',archStyle:'tomb',siteFloor:true,isDistrictRoom:true,
    parentZone:'kings_valley',grid:data.rows,siteHeights:data.heights,wallH:2.4,columnH:1.9},[hits]);
}

// Also finish loading and compile both variants against the shipped shader.
// A neutral patch of the engraved paper must leave the original stone alone.
async function finish(zone,green){
  const packed=S0(zone);
  const geometry=d0(packed,Array.from({length:packed.length/30},(_,i)=>i*30));
  const mesh=new Gt(geometry,$p(jp())), group=new Gn();
  mesh.name='architecture';
  group.add(mesh);
  const ground={group,dispose:()=>geometry.dispose()};
  const draw={fillRect(){},drawImage(){}};
  ctx.document={createElement:()=>({getContext:()=>draw})};
  ctx.createImageBitmap=async()=>({width:1300,height:1800});
  ctx.fetch=async()=>({ok:true,blob:async()=>null});
  mhTempleInside(zone,ground);
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(mesh.material.name,'recorded-temple-reliefs');
  assert.equal(parseInt(draw.fillStyle.slice(3,5),16),green);
  const {fragmentShader:frag}=compile(mesh.material);
  assert.match(frag,/mhHeight \+= reliefWeight/);
  assert.match(frag,zone===dendera?/float spill/:/float gateLight/);
  assert.ok(frag.indexOf('mhHeight += reliefWeight')<frag.indexOf('mh_bump(-vViewPosition'));
  const neutral=Number(frag.match(/traceDelta = ([\d.]+) - record\.g/)[1]);
  assert.ok(Math.abs(neutral-((green/255+.055)/1.055)**2.4)<.000001);
  assert.doesNotMatch(frag,/diffuseColor.rgb \*= mix\(vec3\(1.\), record/);
  ground.dispose();
}
finish(dendera,196).then(()=>finish(north,138)).catch(error=>{console.error(error);process.exitCode=1;});
