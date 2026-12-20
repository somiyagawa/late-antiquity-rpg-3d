// Exercise the actual hosted generators in all four street orientations.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const sites=read('public/assets/modules/monument-sites.js');
const src=read('scripts/alexandria_shopfronts.js');
assert.ok(sites.includes(src)&&sites.includes('if (!dr && axShopBlock(x,y,kind,k)) continue;'));
assert.ok(sites.includes('axMarketGoods(s,k,at);'));
const plan=JSON.parse(sites.match(/const DATA = (\{"rows":.*?"heptastadion".*\});/)[1]).rows;
let X,Z,limit,triangles,awnings,depths;
function reset(x,z,l){
  X=x;Z=z;limit=l;triangles=awnings=depths=0;
}
function point(x,y,z){
  assert.ok([x,y,z].every(Number.isFinite)&&y>=-1e-6&&y<.6);
  assert.ok(Math.max(Math.abs(x-X),Math.abs(z-Z))*40<=limit+1e-6,'encroachment on street');
}
const e={
  box(x,y,z,w,h,d,c,mat){
    assert.ok(w>0&&d>0&&h>0&&c&&Number.isFinite(mat));
    point(x-w/2,y,z-d/2);point(x+w/2,y+h,z+d/2);
    const close=(a,b)=>Math.abs(a*40-b)<1e-6;
    if(close(h,.63)&&((close(w,2.30)&&close(d,3.9))||(close(d,2.30)&&close(w,3.9))))depths++;
    triangles+=12;
  },
  quad(a,b,c,d,col,mat){
    for(const q of [a,b,c,d])point(...q);
    assert.ok(col&&Number.isFinite(mat));triangles+=2;
    if(mat===6.25)awnings++;
  },
  tri(a,b,c){for(const q of [a,b,c])point(...q);triangles++},
  prism([x,z,r,n],y,t){point(x-r,y,z-r);point(x+r,t,z+r);triangles+=4*n;}
};
const ctx=vm.createContext({
  e,xi:(...p)=>p,St:c=>c,h:{we:{wood:5,pottery:0}},M:4,PL:6,stone:'stone',tile:'tile',
  fac:Array(6).fill('lime'),roofC:'roof',hash:(i,j)=>Math.abs(Math.sin(i+j)),
  face(){},street:(x,z)=>plan[z]?.[x]==='.'
});
vm.runInContext(src,ctx);
let max=0;
for(const [x,z] of [[87,79],[87,81],[80,76],[82,76]]){
  for(const kind of ['court','tall','four','row']){
    reset(x,z,20);
    assert.ok(ctx.axShopBlock(x,z,kind,131*x+z));
    assert.equal(depths,kind==='row'?6:4);
    assert.ok(awnings>0&&triangles<8000);
    max=Math.max(max,triangles);
  }
  for(const kind of ['garden','yard'])assert.equal(ctx.axShopBlock(x,z,kind,0),false);
}
assert.equal(ctx.axShopBlock(81,80,'court',0),false);
for(const kind of ['jars','papyrus','glass','baskets','fruit','cloth','fish'])for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
  reset(0,0,4);
  ctx.axHarbourCanopy({dx,dy,fx:410,fy:291},4,(u,v)=>dx?[v*dx,u]:[u,v*dy]);
  assert.ok(awnings>0&&triangles<600);
  reset(0,0,3);
  ctx.axMarketGoods({kind,dx,dy},4,(u,v)=>dx?[v*dx,u]:[u,v*dy]);
  assert.ok(triangles>0&&triangles<3000);
}
console.log('Shop dimensions, projections, awnings and stall footprints OK · max',max,'triangles/block');
