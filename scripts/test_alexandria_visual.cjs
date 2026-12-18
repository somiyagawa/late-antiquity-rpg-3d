// Run against the generated field engine, without a browser or save file.
const assert=require('node:assert/strict');
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const engine=read('public/assets/modules/mihr3d-engine.js');
const sites=read('public/assets/modules/monument-sites.js');
const window={};
const source=engine.replace('window.Mihr3D={','{const Xe={y:.72},te={b:0};'+read('scripts/alexandria_light.js')+
  '\nwindow.test={mhShipMesh,mhPolisFinish,jp,$p,i0,Zh,Vh,e0,je,a0,n0,o0,O,ei,Gt,Vt,In};}window.Mihr3D={');
vm.runInNewContext(source,{window,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {mhShipMesh,mhPolisFinish,jp,$p,i0,Zh,Vh,e0,je,a0,n0,o0,O,ei,Gt,Vt,In}=window.test;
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
assert.equal((.025-.012)*5,.065);
console.log('Alexandria ship',detail.p.length/9,'triangles, field shader hooks and pavement height OK');
// Run the actual dock builder and the porter's rig without mounting a city.
const traffic=engine.slice(engine.indexOf('function mhTrafficRig()'),engine.indexOf('const streetDetails=[];'));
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
