// Run against the generated field engine, without a browser or save file.
const assert=require('node:assert/strict');
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const engine=read('public/assets/modules/mihr3d-engine.js');
const sites=read('public/assets/modules/monument-sites.js');
const portraits=read('public/assets/modules/people-portraits.js');
const window={};
const source=engine.replace('window.Mihr3D={','{const Xe={y:.72},te={b:0};'+read('scripts/alexandria_light.js')+
  '\nwindow.test={mhMoleBed,mhHasMole,mhMoleCell,mhMoleX,Xh,mhPharosCourse,mhPharosDistance,mhShipMesh,mhPolisFinish,mhPharosTerraceDetails,mhPharosLanternDetails,jp,$p,i0,Zh,Vh,e0,je,a0,n0,o0,O,ei,Gt,Vt,In};}window.Mihr3D={');
vm.runInNewContext(source,{window,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {mhShipMesh,mhPolisFinish,mhPharosTerraceDetails,mhPharosLanternDetails,jp,$p,i0,Zh,Vh,e0,je,a0,n0,o0,O,ei,Gt,Vt,In}=window.test;
const ship={len:1.36,sail:'furled',kind:'grain',col:'#2f4a66'};
const base=mhShipMesh(ship),detail=mhShipMesh({...ship,isis:true});
assert.ok(detail.p.length>base.p.length*2);
assert.ok(detail.p.length<10000*9);
for(const key of ['p','c','n']){
  assert.equal(detail[key].length,detail.p.length);
  assert.ok(detail[key].every(Number.isFinite));
}
const constants=jp();constants.uRim={value:.32};
const materials={world:$p(constants),water:i0(constants),figure:Zh(constants),scatter:Vh(constants),scatterDouble:Vh(constants,{doubleSide:true}),foliage:e0(constants)};
const lights=mhPolisFinish(materials,constants);
const shaders={};
for(const [name,m] of Object.entries(materials)){
  const chunk='#include <common>\n#include <begin_vertex>\n#include <project_vertex>\n#include <color_fragment>\n#include <normal_fragment_maps>\n#include <roughnessmap_fragment>\n#include <emissivemap_fragment>\n#include <opaque_fragment>';
  const shader={uniforms:{},vertexShader:chunk,fragmentShader:chunk};
  m.onBeforeCompile(shader,{});
  assert.equal(shader.uniforms.axEnabled.value,0);
  assert.match(shader.fragmentShader,/isnan\(outgoingLight\)/);
  shaders[name]=shader;
}
assert.match(shaders.water.fragmentShader,/float hull=/);
assert.match(shaders.water.fragmentShader,/g\*=\.12/);
assert.match(shaders.world.fragmentShader,/float seam=/);
assert.match(shaders.figure.fragmentShader,/float weave=/);
assert.match(shaders.figure.vertexShader,/axLocal=position/);
assert.equal(shaders.world.uniforms.axEnabled,shaders.water.uniforms.axEnabled);
assert.equal(shaders.world.uniforms.axEnabled,shaders.figure.uniforms.axEnabled);
const sun={color:new je()},hemi={color:new je(),groundColor:new je(),intensity:1};
const scene={fog:{color:new je()}},sky=a0();
for(const hour of [8.4,17.4,22]){
  const state=n0(hour);
  o0(sky,state,new O(0,1,0),0,.35);
  lights({id:'alexandria_polis',__mhAt:{z:285}},scene,sky,sun,hemi,state,true);
  assert.equal(shaders.figure.uniforms.axEnabled.value,1);
  assert.ok(shaders.water.uniforms.axSky.value.toArray().every(Number.isFinite));
  assert.equal(scene.fog.far,460);
}
assert.match(shaders.water.fragmentShader,/axMarine/);
const group=new ei(),hull=new Gt(new Vt(),new In());
hull.name='ships';hull.position.y=2;group.add(hull);
const frame={__mhAt:{z:282}},eye={position:{y:1}};
let pass=0,buffer=null;
const renderer={
  shadowMap:{autoUpdate:true},getClearColor(){},getClearAlpha(){return 1},
  getRenderTarget(){return buffer},setRenderTarget(t){buffer=t},setClearColor(){},clear(){},
  render(s,c){
    pass++;assert.equal(c,eye);assert.equal(buffer.width,320);
    s.updateMatrixWorld(true);
    assert.equal(s.children[0].children[0].matrixWorld.elements[13],-2.5);
  }
};
lights.reflect(frame,group,eye,renderer,1024);
assert.equal(pass,1);assert.equal(buffer,null);assert.equal(renderer.shadowMap.autoUpdate,true);
const water=shaders.water.uniforms;
assert.ok(water.axMarine.value.isTexture);assert.equal(water.axReflect.value,1);
lights.reflect({__mhAt:{z:400}},group,eye,renderer,1024);
assert.equal(pass,1);assert.equal(water.axReflect.value,0);
lights.release();assert.equal(water.axMarine.value,null);
lights({id:'elsewhere'});
lights.reflect(frame,group,eye,renderer,1024);assert.equal(pass,1);
assert.equal(shaders.figure.uniforms.axEnabled.value,0);
assert.equal(constants.uRim.value,.32);
assert.ok(sites.includes('floorY: .065,'));
assert.ok(sites.includes('renderScale: 5, fieldFigureScale: .45'));
assert.ok(engine.includes('e.box(x,S-.012,p,1.002,.025,1.002,A,we.paving)'));
assert.ok(engine.includes('function mhPharosWindow(m,x,z,level=2)'));
assert.ok(engine.includes('mhPharosWindow(e,g,u,s)'));
assert.ok(engine.includes('mhPharosWindowSky(s)'));
assert.ok(engine.includes('[[[3.45,6.55],1.71],[[9.45,12.55],-1.25]]'));
assert.ok(!engine.includes('else if(m==="W"){a(g,u);let M='));
assert.ok(engine.includes('i.arch3d==="pharos-terrace"?(pM(i,e),mhPharosTerraceDetails(e,i)):'));
assert.ok(engine.includes('i.arch3d==="pharos-gallery"?(mM(i,e),mhPharosLanternDetails(e,i)):'));
const terraceCalls=[];
const terraceMesh={};
for(const kind of ['box','cylinder','quad','tri','prism'])terraceMesh[kind]=(...args)=>terraceCalls.push([kind,args]);
mhPharosTerraceDetails(terraceMesh,{id:'pharos_terrace'});
assert.equal(terraceCalls.filter(([k])=>k==='prism').length,2);
assert.equal(terraceCalls.filter(([k])=>k==='cylinder').length,8);
assert.equal(terraceCalls.filter(([k])=>k==='tri').length,40);
assert.ok(terraceCalls.filter(([k])=>k==='quad').length>=36);
for(const [,args] of terraceCalls)for(const value of args){
  if(typeof value==='number')assert.ok(Number.isFinite(value));
  if(Array.isArray(value)&&value.every(v=>typeof v==='number'))assert.ok(value.every(Number.isFinite));
}
const lanternCalls=[],lanternMesh={};
for(const kind of ['box','cylinder','quad','tri','prism'])lanternMesh[kind]=(...args)=>lanternCalls.push([kind,args]);
mhPharosLanternDetails(lanternMesh,{id:'pharos_lantern'});
assert.equal(lanternCalls.filter(([k])=>k==='prism').length,3);
assert.equal(lanternCalls.filter(([k])=>k==='tri').length,10);
assert.equal(lanternCalls.filter(([k])=>k==='box').length,4);
assert.equal(lanternCalls.filter(([k])=>k==='quad').length,106);
for(const [,args] of lanternCalls)for(const value of args){
  if(typeof value==='number')assert.ok(Number.isFinite(value));
  if(Array.isArray(value)&&value.every(v=>typeof v==='number'))assert.ok(value.every(Number.isFinite));
}
assert.equal((.025-.012)*5,.065);
console.log('Alexandria ship',detail.p.length/9,'triangles, field shader hooks and pavement height OK');
// Run the actual dock builder and the porter's rig without mounting a city.
const traffic=engine.slice(engine.indexOf('function mhTrafficRig()'),engine.indexOf('const streetDetails=[];'));
// Reuse the actual local costume override. Load only the resident, then
// check that the loop hangs straight as the speaker gestures and turns.
const costume=engine.slice(engine.indexOf('if(It?.id==="alexandria_polis"&&ee?.id==="district_alexandria_resident")'),
                          engine.indexOf('J=new Vc(Me,h.figure,{x:ne,z:Ae,y:H(ne,Ae)'));
const handWindow={};
vm.runInNewContext(engine.replace('window.Mihr3D={',`{
  const It={id:'alexandria_polis',parentCity:'alexandria',theme:'alexandria'};
  const ee={id:'district_alexandria_resident',look:{sex:'m'},key:'greek_philosopher'};
  const Me=mhDressSpec(P0(ee.key,ee,'egypt'),It,ee,false);
  mhBearingSpec(Me,It,ee,ee.key,false);
  ${costume}
  window.hand=new Vc(Me,new on(),{x:410,z:284});
}window.Mihr3D={`),{window:handWindow,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const hand=handWindow.hand,loop=hand.rig.arms[1].elbow.userData.coil;
assert.equal(hand.spec.quayHand,true);
assert.equal(loop.children.length,1);
for(let i=0;i<=60;i++){
  hand.talk=i/60;
  hand.targetHeading=i*.04;
  hand.update(.05,i/20);
  hand.root.updateMatrixWorld(true);
  const v=loop.matrixWorld.elements;
  assert.ok(v.every(Number.isFinite)&&v[5]>0&&Math.hypot(v[4],v[6])<.001);
}
// The named dockworker is distinct from the anonymous sack carriers.  He
// steadies a transport amphora at rest and grounds it before speaking.
const porterWindow={};
vm.runInNewContext(engine.replace('window.Mihr3D={',`{
  const It={id:'alexandria_polis',parentCity:'alexandria',theme:'alexandria'};
  const ee={id:'town_alexandria_dockworker',look:{sex:'m'},key:'palmyra_noble'};
  const Me=mhDressSpec(P0(ee.key,ee,'egypt'),It,ee,false);
  mhBearingSpec(Me,It,ee,ee.key,false);
  ${costume}
  window.porter=new Vc(Me,new on(),{x:402,z:297});
}window.Mihr3D={`),{window:porterWindow,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const porter=porterWindow.porter,amphora=porter.rig.torso.userData.amphoraLoad;
assert.equal(porter.spec.amphoraPorter,true);
assert.equal(porter.spec.len,'knee');
assert.equal(amphora.name,'dockworker-amphora');
porter.talk=0;porter.update(.05,1);porter.root.updateMatrixWorld(true);
const shoulderY=amphora.position.y;
assert.ok(shoulderY>.2&&Math.abs(amphora.rotation.z)>1);
porter.talk=1;porter.update(.05,2);porter.root.updateMatrixWorld(true);
assert.ok(amphora.position.y<-.3&&amphora.position.y>-.33);
assert.ok(shoulderY-amphora.position.y>.5);
assert.ok(Math.abs(amphora.rotation.z)<1e-6);
assert.ok(amphora.matrixWorld.elements.every(Number.isFinite));
assert.ok(engine.includes('Me.id==="town_alexandria_dockworker"'));
// The apprentice no longer presents a modern-looking bound volume. He
// cradles three closed rolls with blank hanging labels, leaving one hand free.
const bookWindow={};
vm.runInNewContext(engine.replace('window.Mihr3D={',`{
  const It={id:'alexandria_polis',parentCity:'alexandria',theme:'alexandria'};
  const ee={id:'town_alexandria_bookseller',name:'書物を扱う見習い',townsfolk:true,look:{sex:'m'},key:'greek_philosopher'};
  const Me=mhDressSpec(P0(ee.key,ee,'egypt'),It,ee,false);
  mhBearingSpec(Me,It,ee,ee.key,false);
  ${costume}
  window.apprentice=new Vc(Me,new on(),{x:407,z:352});
}window.Mihr3D={`),{window:bookWindow,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const apprentice=bookWindow.apprentice,bundle=apprentice.rig.torso.userData.bookBundle;
assert.equal(apprentice.spec.bookApprentice,true);
assert.equal(apprentice.spec.beard,'none');
assert.equal(apprentice.spec.len,'knee');
assert.deepEqual(Array.from(apprentice.spec.props),[]);
assert.equal(bundle.name,'bookseller-labelled-rolls');
assert.equal(bundle.children.length,1);
for(let i=0;i<=60;i++){
  apprentice.talk=i/60;
  apprentice.targetHeading=i*.035;
  apprentice.update(.05,i/20);
  apprentice.root.updateMatrixWorld(true);
  assert.ok(bundle.matrixWorld.elements.every(Number.isFinite));
  assert.ok(apprentice.rig.arms[1].elbow.rotation.x<-1.7);
}
assert.ok(engine.includes('Me.id==="town_alexandria_bookseller"'));
assert.ok(engine.includes('function bookCorner()'));
// Anna's existing ship dialogue now has a distinct, historically bounded
// parcel instead of the stock basket/scroll props. Both hands retain it.
const annaWindow={};
vm.runInNewContext(engine.replace('window.Mihr3D={',`{
  const It={id:'v15_med_ship',parentCity:'alexandria',theme:'egypt'};
  const ee={id:'v15_med_ship_passenger',name:'手紙を携えた アンナ',role:'talk',look:{sex:'f'},key:'oasis_healer'};
  const Me=mhDressSpec(P0(ee.key,ee,'egypt'),It,ee,false);
  mhBearingSpec(Me,It,ee,ee.key,false);
  ${costume}
  window.anna=new Vc(Me,new on(),{x:5,z:4});
}window.Mihr3D={`),{window:annaWindow,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const anna=annaWindow.anna,letter=anna.rig.torso.userData.letterPacket;
assert.equal(anna.spec.letterPassenger,true);
assert.equal(anna.spec.len,'ankle');
assert.equal(anna.spec.hairStyle,'bun');
assert.deepEqual(Array.from(anna.spec.props),[]);
assert.equal(letter.name,'anna-wrapped-letter');
assert.equal(letter.children.length,1);
for(let i=0;i<=60;i++){
  anna.talk=i/60;anna.targetHeading=i*.03;anna.update(.05,i/20);
  anna.root.updateMatrixWorld(true);
  assert.ok(letter.matrixWorld.elements.every(Number.isFinite));
  assert.ok(anna.rig.arms[0].elbow.rotation.x<-1.7);
  assert.ok(anna.rig.arms[1].elbow.rotation.x<-1.5);
}
assert.ok(engine.includes('Me.id==="v15_med_ship_passenger"'));
assert.ok(engine.includes('Anna')||engine.includes('anna-wrapped-letter'));
// The returning Alexandrian resident is no longer the stock male miller.
// She carries one long household melon and presents the smaller gift while
// the residential threshold remains behind the dedicated dialogue camera.
const neighbourWindow={};
vm.runInNewContext(engine.replace('window.Mihr3D={',`{
  const It={id:'alexandria_polis',parentCity:'alexandria',theme:'alexandria'};
  const ee={id:'town_alexandria_neighbour',name:'夕食の支度に戻る住人',townsfolk:true,look:{sex:'f'},key:'oasis_healer'};
  const Me=mhDressSpec(P0(ee.key,ee,'egypt'),It,ee,false);
  mhBearingSpec(Me,It,ee,ee.key,false);
  ${costume}
  window.neighbour=new Vc(Me,new on(),{x:347,z:382});
}window.Mihr3D={`),{window:neighbourWindow,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const neighbour=neighbourWindow.neighbour,meal=neighbour.rig.torso.userData.mealBasket,gift=neighbour.rig.torso.userData.giftMelon;
assert.equal(neighbour.spec.alexNeighbour,true);
assert.equal(neighbour.spec.sex,'f');
assert.equal(neighbour.spec.len,'ankle');
assert.deepEqual(Array.from(neighbour.spec.props),[]);
assert.equal(meal.name,'neighbour-evening-basket');
assert.equal(gift.name,'neighbour-small-melon');
for(let i=0;i<=60;i++){
  neighbour.talk=i/60;neighbour.targetHeading=i*.028;neighbour.update(.05,i/20);
  neighbour.root.updateMatrixWorld(true);
  assert.ok(meal.matrixWorld.elements.every(Number.isFinite));
  assert.ok(gift.matrixWorld.elements.every(Number.isFinite));
  assert.ok(neighbour.rig.arms[0].elbow.rotation.x<-1.6);
  assert.ok(neighbour.rig.arms[1].elbow.rotation.x<-1.1);
}
assert.ok(engine.includes('Me.id==="town_alexandria_neighbour"'));
assert.ok(engine.includes('function neighbourFrontage()'));
assert.match(portraits,/town_alexandria_neighbour:'householder'/);
// The two remaining Pharos second-storey speakers have separate working
// poses. Neilos shades his eyes at the opening; Isidora keeps a reusable
// diptych and stylus in hand without changing either dialogue or trial ID.
const pharosWindow={};
vm.runInNewContext(engine.replace('window.Mihr3D={',`{
  const make=(id,key,sex)=>{
    const It={id:'pharos_f2',parentCity:'alexandria',theme:'alexandria',indoor:true};
    const ee={id,name:id,role:id==='npc_site_isidora'?'trainer':'talk',look:{sex},key};
    let Me=mhDressSpec(P0(key,ee,'egypt'),It,ee,false);
    mhBearingSpec(Me,It,ee,key,false);
    ${costume}
    return new Vc(Me,new on(),{x:id==='npc_site_isidora'?5:8,z:id==='npc_site_isidora'?2:7});
  };
  window.neilos=make('pharos_f2_sailor','palmyra_noble','m');
  window.isidora=make('npc_site_isidora','oasis_healer','f');
}window.Mihr3D={`),{window:pharosWindow,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const neilos=pharosWindow.neilos,isidora=pharosWindow.isidora;
assert.equal(neilos.spec.pharosWindowLookout,true);
assert.equal(neilos.spec.len,'knee');
assert.equal(isidora.spec.pharosNightRecorder,true);
assert.equal(isidora.spec.sex,'f');
assert.equal(isidora.spec.len,'ankle');
assert.deepEqual(Array.from(isidora.spec.props),[]);
const nightTablet=isidora.rig.torso.userData.nightTablet;
const nightStylus=isidora.rig.torso.userData.nightStylus;
assert.equal(nightTablet.name,'pharos-night-diptych');
assert.equal(nightStylus.name,'pharos-night-stylus');
for(let i=0;i<=60;i++){
  const k=i/60;
  neilos.talk=k;neilos.targetHeading=i*.025;neilos.update(.05,i/20);
  isidora.talk=k;isidora.targetHeading=-i*.022;isidora.update(.05,i/20);
  neilos.root.updateMatrixWorld(true);isidora.root.updateMatrixWorld(true);
  assert.ok(neilos.root.matrixWorld.elements.every(Number.isFinite));
  assert.ok(nightTablet.matrixWorld.elements.every(Number.isFinite));
  assert.ok(nightStylus.matrixWorld.elements.every(Number.isFinite));
  assert.ok(isidora.rig.arms[0].elbow.rotation.x<-1.7);
}
assert.ok(engine.includes('Me.id==="pharos_f2_sailor"||Me.id==="npc_site_isidora"'));
const merchant={kind:'merchant',len:.92,sail:'furled',col:'#226063'};
const east=mhShipMesh({...merchant,boarding:true});
assert.ok(east.p.length>mhShipMesh(merchant).p.length);
assert.ok(east.p.length<4000*9);
for(const key of ['p','c','n'])assert.ok(east[key].every(Number.isFinite));
const landing=read('scripts/alexandria_landing.js');
assert.ok(engine.includes(landing));
assert.ok(sites.includes("id:'emporionEast'"));
const stageWindow={};
vm.runInNewContext(engine.replace('window.Mihr3D={',
  '{const Y=new ei();'+traffic+'const streetDetails=[];'+landing+
  'return streetDetails[0];}window.stage=mhTrafficRig();}window.Mihr3D={'),
  {window:stageWindow,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const stage=stageWindow.stage;
assert.ok(stage.geometry.attributes.position.array.every(Number.isFinite));
stage.geometry.computeBoundingBox();
const bounds=stage.geometry.boundingBox;
assert.ok(bounds.max.z+stage.position.z<=279.55);
assert.ok(bounds.min.z+stage.position.z<278.22);
assert.ok(stage.geometry.attributes.position.count<3000*3);
console.log('Landing and merchant triangles',stage.geometry.attributes.position.count/3,east.p.length/9);
const berth=engine.slice(engine.indexOf('const berth=mhRegMesh()'),engine.indexOf('// A flock lower'));
assert.ok(engine.includes(read('scripts/alexandria_quay.js')));
const fixture=`
const Y=new ei(),city={id:'alexandria_polis',parentCity:'alexandria',theme:'alexandria'};
let fig;
function tt(id,key,p,x,z){
  if(!fig){
    p.key=key;
    const s=mhDressSpec(P0(key,p,'egypt'),city,p,false);
    mhBearingSpec(s,city,p,key,false);mhAlexPedestrian(s,p);
    fig=new Vc(s,new on(),{x,z});fig.root.scale.setScalar(.45);
  }
  return fig;
}
${traffic}
const streetDetails=[];
${berth}
return {loadGrain,settleGrain,dock,pour,walkY,measureX,measureZ,getFig:()=>loader};
}
window.berth=mhTrafficRig();
`;
const dockWindow={};
vm.runInNewContext(engine.replace('window.Mihr3D={','{'+fixture+'}window.Mihr3D={'),
  {window:dockWindow,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const quay=dockWindow.berth,geo=quay.dock.geometry;
assert.ok(geo.attributes.position.array.every(Number.isFinite));
console.log('Quay triangles',geo.attributes.position.count/3);
for(let i=0;i<=260;i++){
  const t=i/20;
  quay.loadGrain({x:405,y:281},t);
  const fig=quay.getFig();
  fig.update(.05,t);
  quay.settleGrain();
  const bag=fig.rig.torso.userData.grainBag;
  assert.ok(bag);
  assert.ok(Math.abs(fig.pos.y-.018-quay.walkY(fig.pos.z-280.5))<1e-6);
  assert.ok(fig.pos.z>=278.69&&fig.pos.z<=279.57);
  if(t===5||t===12)assert.ok(Math.abs(Math.cos(fig.spec.alexWalk.phase*2*Math.PI))<1e-6);
  if(t===2)assert.equal(bag.scale.y,1);
  if(t===9)assert.ok(bag.scale.y<.3);
  if(t===5.65)assert.ok(quay.pour.visible);
  if(quay.pour.visible){
    const {x,z}=quay.pour.position;
    assert.ok(Math.hypot(x-405-quay.measureX,z-280.5-quay.measureZ)<.065);
    assert.ok(quay.pour.scale.y>.10);
  }
}
assert.ok(geo.attributes.position.count/3<5500);
quay.loadGrain({x:437,y:402},0);
assert.equal(quay.getFig(),null);
assert.equal(quay.pour.visible,false);

// Check the release geometry, the shared route, and the real texture under
// the full path, including the two landing bends and the last yard.
const {mhMoleBed,mhHasMole,mhMoleCell,mhMoleX,Xh,mhPharosCourse,mhPharosDistance}=window.test;
const bed=new Xh();
mhMoleBed(bed);
const packed=bed.data();
assert.ok(packed.length/30<6500&&packed.every(Number.isFinite));
assert.deepEqual(Array.from(packed.slice(0,60)).filter((_,i)=>i%10===4),[1,1,1,1,1,1]);
const dry=JSON.parse(read('tools/alexandria/polis.json')).rows;
assert.ok(mhHasMole(dry));
assert.ok(!mhHasMole(dry.slice(0,55)));
let cells=0;
for(let z=32;z<56;z++)for(let x=54;x<67;x++){
  if(dry[z][x]!=='.'||(x===54&&z===55))continue; // western mainland corner
  assert.ok(mhMoleCell(x,z));
  for(const dx of [-.5,4.5])for(const dz of [-.5,4.5])
    assert.ok(Math.abs(5*x+dx-mhMoleX(5*z+dz))<=10.94);
  cells++;
}
assert.equal(cells,72);
const distanceMap=mhPharosDistance();
const {width,height,data}=distanceMap.image;
assert.equal(data.length,width*height);
assert.ok(shaders.world.fragmentShader.includes('texture2D(axRoad'));
for(const {x,y} of mhPharosCourse()){
  const u=Math.floor((x-272)*4),v=Math.floor((y-16)*4);
  assert.ok(data[v*width+u]<16,'road adjacent to every guide point');
}
distanceMap.dispose();
console.log('Pharos',cells,'cells covered by one deck,',packed.length/30,'triangles, course OK');
