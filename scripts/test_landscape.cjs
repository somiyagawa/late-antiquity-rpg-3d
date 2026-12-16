// Run with Node from any directory. Exercises the shipped builders and viewer
// against the bundled math, scene and material classes. It needs no saved game.
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {createHash} = require('node:crypto');
const {join} = require('node:path');
const vm = require('node:vm');
const root = join(__dirname,'..');
const read = p => readFileSync(join(root,p),'utf8');
const hash = text => createHash('sha256').update(text).digest('hex');
const manifest = JSON.parse(read('build-manifest.json'));
const name = 'mihr3d-engine.js';
const engine = read('public/assets/modules/'+name);
const html = read('public/landscape.html');
assert.equal(hash(engine),manifest.modules[name].hosted_sha256);
assert.equal(hash(read('public/index.html')),manifest.index_sha256);
assert.ok(read('public/index.html').includes(name+'?v='+hash(engine).slice(0,12)));
assert.ok(html.includes(name+'?v='+hash(engine).slice(0,12)));
new vm.Script(html.split('<script>')[1].split('</script>')[0]);
const anchor = 'window.Mihr3D={';
assert.equal(engine.split(anchor).length,2);
const window = {};
const context = {window,atob,btoa,console,TextEncoder,TextDecoder,URL,performance};
const extract = 'window.test={mhKaranisSite,mhTigrisLandingSite,mhVehArdashirSite,mhSeleuciaRuins,mhCtesiphonWallSite,Nc,Jp,jp};';
vm.runInNewContext(engine.replace(anchor,extract+anchor),context);
const {mhKaranisSite,mhTigrisLandingSite,mhVehArdashirSite,mhSeleuciaRuins,mhCtesiphonWallSite,Nc,Jp,jp} = window.test;
for(const [id,build] of Object.entries({karanis:mhKaranisSite,v13_ctes_river:mhTigrisLandingSite,w_seleucia:mhVehArdashirSite,ctesiphon:mhCtesiphonWallSite})){
  const a=new Nc(), b=new Nc();
  build(a,0);build(b,0);
  for (const k of ['p','n','c','k']) {
    assert.equal(a[k].length,a.k.length*(k==='k'?1:3));
    assert.ok(a[k].every(Number.isFinite));
    assert.deepEqual(a[k],b[k]);
  }
  if(id==='w_seleucia'){
    assert.ok(a.k.includes(8) && a.k.includes(3));
    assert.ok(a.p.some((n,i)=>i%3===0 && n>-5.8 && n<-5 && a.p[i+1]>.35 && a.p[i+2]<-17));
  } else if(id==='ctesiphon'){
    assert.ok(a.k.includes(4));
  } else {
    assert.ok(a.k.includes(12));
    assert.ok(a.k.includes(id==='karanis'?11:10));
  }
  assert.ok(a.k.length/3<50000);
  const g=a.geometry();
  assert.ok(Number.isFinite(g.boundingSphere.radius));
  assert.equal(g.getAttribute('aMat').count,g.getAttribute('position').count);
  g.dispose();
  console.log(id,a.k.length/3,'triangles');
}
// The ruins must stay west of the walking board, clear of the curtain,
// with the surviving high core north of the low open orchestra.
const ruins=new Nc(), offset=new Nc();
mhSeleuciaRuins(ruins,0,[.5,.4,.3]);
mhSeleuciaRuins(offset,2,[.5,.4,.3]);
let high=0, low=0;
for(let i=0;i<ruins.p.length;i+=3){
  const x=ruins.p[i], y=ruins.p[i+1], z=ruins.p[i+2];
  assert.ok(x<-12 && z>-1);
  assert.ok(Math.abs(offset.p[i+1]-y-2)<1e-8);
  if(z<12 && y>3 && ruins.k[i/3]===4)high++;
  if(Math.hypot(x+44,z-22)<3){
    assert.ok(y<.6);
    low++;
  }
}
assert.ok(high>50 && low>0);
assert.ok(html.includes('data-key="seleucia"') && html.includes("seleucia:['veh'"));
const shader = {uniforms:{},vertexShader:'#include <common>',fragmentShader:'#include <common>\n#include <color_fragment>\n#include <map_fragment>'};
const mat=Jp(jp());
mat.onBeforeCompile(shader);
assert.ok(shader.fragmentShader.includes('kind == 11') && shader.fragmentShader.includes('kind == 12'));
mat.dispose();
let frames=0;
class Probe {
  constructor(){this.shadowMap={}}
  setClearColor(){} setPixelRatio(){} setSize(){}
  getDrawingBufferSize(v){v.set(900,600)}
  render(scene,camera){
    assert.ok(camera.position.toArray().every(Number.isFinite));
    assert.ok(scene.children.some(c=>c.geometry?.getAttribute('aMat')));
    frames++;
  }
}
context.Probe=Probe;context.window={};
const ctor='const r=new Ac({canvas,antialias:true,alpha:true}), scene=new Gn();';
assert.equal(engine.split(ctor).length,2);
vm.runInNewContext(engine.replace(ctor,ctor.replace('new Ac(','new Probe(')),context);
const view=context.window.Mihr3D.createLandscape({clientWidth:900,clientHeight:600});
for(const site of ['karanis','tigris','veh','karanis']){
  for(const low of [false,true]) {
    view.focus(site,[1,2,3],low);view.draw(.3,.2,8,0);
    if(site==='veh'){
      view.focus(site,[-45,1,20],low);view.draw(.8,.4,34,0);
    }
  }
}
assert.equal(frames,10);
console.log('Mesh, material injection, manifest and camera checks passed.');
