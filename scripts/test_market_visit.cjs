// Exercise the actual articulated figures in the city at field scale.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(require('node:path').join(__dirname,p),'utf8');
const engine=read('../public/assets/modules/mihr3d-engine.js');
for(const part of ['alexandria_stock','alexandria_vendor','street_crowd']){
  assert.ok(engine.includes(read(part+'.js')));
}
assert.ok(engine.includes("if(Re.id==='alexandria_polis')mhMarketVisit("));
assert.ok(engine.includes('mhMarketVisit(visible,cart?null:hero,dt,reserved,gt.heading)'));
const window={};
vm.runInNewContext(engine.replace('window.Mihr3D={',
  'window.test={Vc,P0,mhDressSpec,mhBearingSpec,mhAlexPedestrian,mhMarketVisit,O};window.Mihr3D={'),
  {window,atob,btoa,console,TextEncoder,TextDecoder,URL,performance});
const {Vc,P0,mhDressSpec,mhBearingSpec,mhAlexPedestrian,mhMarketVisit,O}=window.test;
const city={id:'alexandria_polis',parentCity:'alexandria',theme:'alexandria'};
function checkSeller(id,trade,sex,heading){
  const p={id:'c'+id,key:'pattig',name:'',townsfolk:true,len:0,trade,look:{sex,props:[]}};
  const s=mhDressSpec(P0(p.key,p,'egypt'),city,p,false);
  mhBearingSpec(s,city,p,p.key,false);
  mhAlexPedestrian(s,p);
  s.polisPortrait=true;
  const f=new Vc(s,null,{heading});
  f.root.scale.setScalar(.45);
  const stock=f.rig.torso.userData.stock;
  assert.equal(stock.name,'market-'+trade);
  const mesh=stock.children[0];
  const q={it:f,p,slot:{x:407,z:287},route:{heading}};
  const hero={x:0,z:0};
  const place=(u,v)=>{hero.x=407+Math.sin(heading)*v+Math.cos(heading)*u;
    hero.z=287+Math.cos(heading)*v-Math.sin(heading)*u};
  if(trade==='papyrus')assert.ok(mesh.geometry.attributes.position.count<=840);
  function smooth(lo,hi,x){
    const u=Math.max(0,Math.min(1,(x-lo)/(hi-lo)));
    return u*u*(3-2*u);
  }
  let error=0;
  function checkGrip(){
    for(const arm of f.rig.arms){
      const d=arm.side,glass=trade==='glass';
      const x=glass?(d<0?.065:.031):trade==='jars'?.1015*(s.seed&8?1:18/19)+.014:
        trade==='papyrus'?.116+.038*(f.marketSpread||0)*smooth(.34,.93,smooth(0,1,f.marketBlend||0)):.116;
      const y=trade==='cloth'?.131:trade==='papyrus'?.08:trade==='fish'?.031:glass?(d<0?.036:.098):.068;
      const palm=new O(0,-.193,0).applyMatrix4(arm.elbow.matrixWorld);
      const hold=new O(d*(trade==='cloth'?.104+.012/stock.scale.x:x),y,0).applyMatrix4(stock.matrixWorld);
      error=Math.max(error,hold.distanceTo(palm));
    }
  }
  for(const hz of [10,30,60]){
    const dt=1/hz;
    for(let i=0;i<=hz*7;i++){
      const t=i*dt;
      place(t<1?t-.5:t<3?.34:t<4?.34-.68*(t-3):-.34,t<5?1:-1);
      mhMarketVisit([q],hero,dt);
      f.update(dt,t);f.root.updateMatrixWorld(true);
      assert.equal(stock.children[0],mesh);
      if(i===hz/2)assert.ok(f.marketLook>.8);
      if(t<1.32)assert.equal(f.marketBlend,0);
      if(i===hz*3||i===Math.round(hz*4.8)){
        assert.equal(f.marketBlend,1);
        assert.ok(stock.position.y>.6);
        const side=t<4?1:-1;
        assert.ok(side*f.rig.head.rotation.y>.15);
        assert.ok(side*stock.rotation.y>.13);
      }
      if(i===hz*7)assert.equal(f.marketBlend,0);
      checkGrip();
    }
  }
  assert.ok(error<1e-6,'lost grip '+id+' '+trade+' '+error);
  const peer={...q,it:{root:{visible:true}},slot:{x:407+.24*Math.cos(heading),z:287-.24*Math.sin(heading)}};
  place(.20,1);
  for(let i=0;i<20;i++)mhMarketVisit([q,peer],hero,.1);
  assert.equal(peer.it.marketBlend,1);
  assert.equal(f.marketBlend,0);
  for(let i=0;i<20;i++)mhMarketVisit([peer],null,.1);
  assert.equal(peer.it.marketBlend,0);
  peer.it.root.visible=false;
  for(let i=0;i<20;i++)mhMarketVisit([peer],hero,.1);
  assert.equal(peer.it.marketBlend,0);
  // Obstacles use the same footprint records as the walk solver.
  q.slot.radius=hero.radius=.218*.45;
  const middle={radius:.0981},people=[hero,q.slot,middle];
  function block(u,v){
    middle.x=q.slot.x+Math.sin(heading)*v+Math.cos(heading)*u;
    middle.z=q.slot.z+Math.cos(heading)*v-Math.sin(heading)*u;
  }
  if(trade==='papyrus'){
    const pos=mesh.geometry.attributes.position;
    const original=Float32Array.from(pos.array);
    assert.equal(stock.children.length,1);
    const width=()=>{
      let max=0;
      for(let i=0;i<pos.count;i++)max=Math.max(max,Math.abs(pos.getX(i)));
      return 2*max;
    };
    const closed=width();
    const bound=mesh.geometry.boundingSphere;
    for(const hz of [10,30,60]){
      let t=0;
      function display(seconds,depth,side=0){
        place(side,depth);
        for(let i=0;i<Math.round(seconds*hz);i++){
          const prev=f.marketSpread||0;
          mhMarketVisit([q],hero,1/hz,people);
          f.update(1/hz,t+=1/hz);f.root.updateMatrixWorld(true);
          checkGrip();
          assert.equal(stock.children[0],mesh);
          assert.equal(mesh.geometry.attributes.position,pos);
          assert.ok(Math.abs(f.marketSpread-prev)<5/hz);
        }
      }
      block(.5,.69);
      display(2,1.238);
      assert.ok(Math.abs(stock.position.y-.688)<1e-6,'keep the roll below the face');
      assert.equal(width(),closed);
      display(1,1.05);
      assert.ok(width()>closed+.03&&width()<closed+.06);
      display(3,.89);
      assert.ok(Math.abs(width()-closed-.076)<1e-6);
      // Both hollow rolls travel without changing diameter. Nothing sticks
      // out of the original culling sphere, even at full extension.
      const point=new O();
      for(let i=0;i<pos.count;i++){
        const x=original[i*3];
        const expected=Math.abs(x)>.087?x+.038*Math.sign(x):x*.141/.103;
        assert.ok(Math.abs(pos.getX(i)-expected)<1e-6);
        assert.equal(pos.getY(i),original[i*3+1]);
        assert.equal(pos.getZ(i),original[i*3+2]);
        assert.ok(bound.containsPoint(point.fromBufferAttribute(pos,i)));
      }
      const version=pos.version;
      display(.6,.89,.46);
      display(.6,.89,-.46);
      assert.equal(pos.version,version,'no upload while fully open');
      block(0,.69);display(2,.89);
      assert.ok(f.marketBlocked&&f.marketBlend===0);
      assert.equal(width(),closed);
      block(.5,.69);display(2,.89);
      assert.ok(width()>closed+.07);
      display(3,1.238);
      assert.equal(width(),closed);
      display(2,-1);
    }
  }
  if(trade==='baskets'||trade==='jars'){
    const bowl=trade==='jars',tooled=!!(s.seed&8),pitch=bowl?.70:.82;
    assert.equal(stock.children.length,1);
    const xyz=mesh.geometry.attributes.position;
    assert.ok(xyz.count<=912*3);
    const tops=new Set(),bounds=new O();
    for(let i=0;i<xyz.count;i++){
      const x=xyz.getX(i),y=xyz.getY(i),z=xyz.getZ(i);
      assert.ok(y>=0);
      bounds.max(new O(Math.abs(x),y,Math.abs(z)));
      if(Math.abs(y-.133)<1e-6)tops.add(Math.round(x*10000));
    }
    if(bowl){
      const r=.109*(tooled?1:18/19);
      assert.ok(bounds.distanceTo(new O(r,.102,r))<1e-7);
      assert.equal(xyz.count,(tooled?840:720)*3);
      const colors=mesh.geometry.attributes.color;
      const row=y=>new Set(Array.from({length:xyz.count},(_,i)=>i)
        .filter(i=>Math.abs(xyz.getY(i)-y)<1e-6).map(i=>colors.getX(i))).size;
      assert.equal(row(.048),tooled?3:0);
      assert.equal(row(.056),tooled?3:0);
    }else{
      assert.ok(bounds.distanceTo(new O(.1,.14,.1*11.5/30))<1e-7);
      assert.equal([...tops].sort((a,b)=>a-b).join(','),'-325,-275,275,325');
    }
    block(.5,.65);
    for(const hz of [10,30,60]){
      let t=0;
      const pivot=new O(),up=new O();
      function present(seconds,v,u=0){
        place(u,v);
        for(let i=0;i<Math.round(seconds*hz);i++){
          const prev=stock.rotation.x;
          mhMarketVisit([q],hero,1/hz,people);
          f.update(1/hz,t+=1/hz);f.root.updateMatrixWorld(true);
          checkGrip();
          assert.equal(stock.children[0],mesh);
          assert.ok(Math.abs(stock.rotation.x-prev)<(bowl?8:6)/hz);
          const m=stock.matrixWorld.elements;
          // Lower bound on world height over the entire local bounding box.
          assert.ok(m[13]-bounds.x*Math.abs(m[1])-bounds.z*Math.abs(m[9])>=.18875-1e-6);
          if(f.marketBlend===1){
            pivot.set(0,.068,0).applyQuaternion(stock.quaternion).add(stock.position);
            assert.ok(Math.abs(pivot.y-.722)<1e-6&&Math.abs(pivot.z-.282)<1e-6);
          }
        }
      }
      present(2,1.238);assert.equal(stock.rotation.x,0);
      for(const side of [-1,1]){
        present(1,.89);assert.ok(stock.rotation.x>pitch);
        present(1,.89,.45*side);
        up.set(0,1,0).applyQuaternion(stock.quaternion);
        if(bowl)assert.ok(stock.rotation.x< -pitch&&up.x*side< -.14&&up.z< -.55);
        else assert.ok(up.x*side>.15&&up.z>.65);
      }
      present(1,1.238);assert.ok(Math.abs(stock.rotation.x)<.01);
      present(1,.89);block(0,.69);present(2,.89);
      assert.ok(f.marketBlocked&&f.marketBlend===0&&stock.rotation.x===0);
      block(.5,.69);present(2,.89);
      assert.ok(stock.rotation.x>pitch);
      present(2,-1);
    }
  }
  if(trade==='fish'){
    assert.equal(stock.children.length,1);
    const xyz=mesh.geometry.attributes.position;
    assert.ok(xyz.count<=708*3);
    // Five boards and two rails precede the batched fish.
    const contact=new Set();
    for(let i=7*36;i<xyz.count;i++){
      const x=xyz.getX(i),y=xyz.getY(i),z=xyz.getZ(i);
      assert.ok(Math.abs(x)<.094&&Math.abs(z)<.085&&y>=.014-1e-7&&y<.041);
      if(Math.abs(y-.014)<1e-7)contact.add(Math.round(z/.055));
    }
    assert.equal(contact.size,3);
    block(.5,.65);
    for(const hz of [10,30,60]){
      let t=0;
      function inspect(seconds,v,u=0){
        place(u,v);
        for(let i=0;i<Math.round(hz*seconds);i++){
          const reach=f.marketReach||0;
          mhMarketVisit([q],hero,1/hz,people);
          f.update(1/hz,t+=1/hz);f.root.updateMatrixWorld(true);
          checkGrip();
          assert.ok(Math.abs(f.marketReach-reach)<=5/hz);
          assert.equal(stock.children[0],mesh);
          assert.equal(stock.rotation.x,0);
          assert.equal(stock.rotation.z,0);
          assert.ok(new O().applyMatrix4(stock.matrixWorld).y>=.18875-1e-6);
        }
      }
      inspect(2,1.238);
      const start=stock.position.clone();
      inspect(1,.89);
      assert.ok(stock.position.z>start.z+.035&&stock.position.y>start.y+.045);
      inspect(1,.89,.48);inspect(1,.89,-.48);
      inspect(1,1.238);
      assert.ok(Math.hypot(stock.position.y-start.y,stock.position.z-start.z)<.001);
      inspect(1,.89);
      block(0,.68);inspect(2,.89);
      assert.ok(f.marketBlocked&&f.marketReach<.001&&f.marketBlend===0);
      block(.5,.68);inspect(2,.89);
      assert.ok(f.marketReach>.99);
      inspect(2,-1);
    }
  }
  if(trade==='fruit'){
    assert.equal(stock.children.length,1);
    const xyz=mesh.geometry.attributes.position;
    assert.ok(xyz.count<=1584*3);
    for(let i=0;i<xyz.count;i++){
      assert.ok(Math.hypot(xyz.getX(i),xyz.getZ(i))<.102);
      assert.ok(xyz.getY(i)>=0&&xyz.getY(i)<.114);
    }
    const colours=mesh.geometry.attributes.color;
    const shades=new Set();
    for(let i=0;i<xyz.count;i++)if(xyz.getY(i)>.08)shades.add(colours.getY(i));
    assert.ok(shades.size>25,'missing fruit blush');
    block(1,.65);
    for(const hz of [10,30,60]){
      let t=0;
      function visit(seconds,v,u=0){
        place(u,v);
        for(let i=0;i<hz*seconds;i++){
          const reach=f.marketReach||0;
          mhMarketVisit([q],hero,1/hz,people);
          f.update(1/hz,t+=1/hz);f.root.updateMatrixWorld(true);
          checkGrip();
          assert.ok(Math.abs(f.marketReach-reach)<=5/hz);
          assert.equal(stock.children[0],mesh);
          assert.equal(stock.rotation.x,0);
          assert.equal(stock.rotation.z,0);
          assert.ok(new O().applyMatrix4(stock.matrixWorld).y>=.18875-1e-6);
        }
      }
      visit(2,1.238);
      const start=stock.position.clone();
      visit(1,.89);
      assert.ok(stock.position.z>start.z+.04&&stock.position.y>start.y+.033);
      visit(1,.89,.52);
      assert.ok(stock.rotation.y>.54&&stock.position.z<start.z);
      visit(1,.89,-.52);
      assert.ok(stock.rotation.y<-.54);
      visit(1,1.238);
      assert.ok(Math.hypot(stock.position.y-start.y,stock.position.z-start.z)<.001);
      visit(1,.89);
      block(0,.68);visit(2,.89);
      assert.ok(f.marketBlocked&&f.marketReach<.001&&f.marketBlend===0);
      block(1,.68);visit(2,.89);
      assert.ok(f.marketReach>.99);
      visit(2,-1);
    }
  }
  if(trade==='cloth'){
    const {position:xyz,color}=mesh.geometry.attributes;
    assert.equal(stock.children.length,1);
    assert.equal(xyz.count,(id===10426?288:256)*3);
    const version=xyz.version;
    const colours=new Set(),hem=new Map();
    for(let i=0;i<xyz.count;i++){
      colours.add([color.getX(i),color.getY(i),color.getZ(i)].join(','));
      const x=xyz.getX(i),y=xyz.getY(i),z=xyz.getZ(i);
      if(y<.01)hem.set(x,new O(x,y,z));
    }
    assert.equal(colours.size,id===10426?8:2);
    const points=[...hem.values()].sort((a,b)=>a.x-b.x);
    assert.equal(points.length,17);
    assert.equal(points[0].z,0);assert.equal(points[16].z,0);
    const sample=new O();
    block(.5,.65);
    for(const hz of [10,30,60]){
      let clock=0;
      function present(seconds,front,side=0){
        place(side,front);
        for(let i=0;i<Math.round(seconds*hz);i++){
          const prev=stock.scale.x;
          mhMarketVisit([q],hero,1/hz,people);
          f.update(1/hz,clock+=1/hz);f.root.updateMatrixWorld(true);
          assert.equal(stock.children[0],mesh);
          assert.ok(Math.abs(stock.scale.x-prev)<3/hz);
          checkGrip();
          for(let j=0;j<points.length;j++){
            const a=points[j],b=points[j-1];
            sample.copy(a).applyMatrix4(mesh.matrixWorld);
            assert.ok(sample.y>=.18875-1e-6,'hem through counter');
            if(!b)continue;
            const span=Math.hypot((a.x-b.x)*stock.scale.x,(a.z-b.z)*stock.scale.z);
            assert.ok(Math.abs(span-Math.hypot(.013,.014))<1e-7,'cloth stretched');
          }
        }
      }
      present(2,1.238);assert.ok(Math.abs(stock.scale.x-1)<1e-6);
      present(1,.89);assert.ok(stock.scale.x>1.34&&stock.scale.z<.56);
      for(const side of [.4,-.4]){
        present(.1,.89,side);
        assert.ok(Math.abs(stock.rotation.z)<.12,'passing glance');
        present(1.6,.89,side);
        assert.ok(stock.rotation.z*Math.sign(side)>.23,'lift the near corner');
        const m=mesh.matrixWorld.elements;
        assert.ok(Math.hypot(m[4],m[6])<.001,'let the hem hang vertically');
        assert.ok(Math.abs(Math.hypot(m[4],m[5],m[6])-s.height*.45)<1e-6);
        assert.equal(xyz.version,version);
        present(1.4,.89);
        assert.ok(Math.abs(stock.rotation.z)<.02,'lower at centre');
      }
      present(1,.89,.4);present(1,.89,-.4);
      present(1,1.238);assert.ok(stock.scale.x<1.01&&f.marketBlend===1);
      present(1,.89);block(0,.65);present(1.8,.89);
      assert.ok(f.marketBlocked&&stock.scale.x===1);
      block(.5,.65);present(2,.89);assert.ok(stock.scale.x>1.34);
      present(2,-1);assert.equal(stock.scale.x,1);
    }
  }
  if(trade==='glass'){
    const xyz=mesh.geometry.attributes.position;
    assert.equal(stock.children.length,1);
    assert.ok(xyz.count<=752*3);
    let low=Infinity,high=0,radius=0;
    const foot=[];
    for(let i=0;i<xyz.count;i++){
      const x=xyz.getX(i),y=xyz.getY(i),z=xyz.getZ(i);
      low=Math.min(low,y);high=Math.max(high,y);radius=Math.max(radius,Math.hypot(x,z));
      if(y<.01)foot.push(new O(x,y,z));
    }
    assert.equal(low,0);
    assert.ok(Math.abs(high/(2*radius)-22.2/17.8)<.001);
    assert.ok(foot.every(p=>p.y>0||Math.hypot(p.x,p.z)>.021));
    const sample=new O();
    for(const hz of [10,30,60]){
      let clock=0;
      function inspect(seconds,depth,side=0){
        place(side,depth);
        for(let i=0;i<Math.round(seconds*hz);i++){
          const prev=f.marketTip||0;
          mhMarketVisit([q],hero,1/hz,people);
          f.update(1/hz,clock+=1/hz);f.root.updateMatrixWorld(true);
          assert.ok(Math.abs(f.marketTip-prev)<=5/hz);
          checkGrip();
          for(const point of foot){
            sample.copy(point).applyMatrix4(stock.matrixWorld);
            assert.ok(sample.y>=.18875-1e-6,'flask through counter');
          }
        }
      }
      block(.5,.74);
      inspect(2,1.238);
      assert.ok(Math.abs(stock.rotation.x)<.02);
      inspect(1,.89);
      assert.ok(stock.rotation.x>.40);
      for(const side of [.36,-.36]){
        inspect(.2,.89,side);
        assert.ok(stock.rotation.x>.40,'passing the side should not turn the flask');
        inspect(1.2,.89,side);
        assert.ok(stock.rotation.x< -1.4&&side*stock.rotation.y>0,'show recessed base');
        inspect(.6,.89,.22*Math.sign(side));
        assert.ok(stock.rotation.x< -1.4,'keep the base visible during a small adjustment');
        inspect(1,.89);
        assert.ok(stock.rotation.x>.40,'return to mouth');
      }
      inspect(1.5,.89,.36);
      inspect(1,1.238);
      assert.ok(f.marketBlend===1&&Math.abs(stock.rotation.x)<.02);
      inspect(1.5,.89,-.36);
      assert.ok(stock.rotation.x< -1.4);
      block(0,.68);inspect(1.8,.89);
      assert.equal(f.marketRoll,0);
      assert.ok(f.marketBlocked&&f.marketTip<.001&&Math.abs(stock.rotation.x)<.001);
      block(.5,.68);inspect(2,.89);
      assert.ok(stock.rotation.x>.40);
      inspect(2,-1);
    }
  }
  place(0,1.24);
  for(const hz of [10,30,60]){
    function hold(seconds){
      for(let i=0;i<Math.round(seconds*hz);i++){
        mhMarketVisit([q],hero,1/hz,people);
        f.update(1/hz,i/hz);f.root.updateMatrixWorld(true);
        checkGrip();
      }
    }
    block(0,.78);hold(2);
    assert.ok(f.marketBlocked&&!f.marketFocus&&!f.marketShowing);
    assert.equal(f.marketBlend,0);
    assert.ok(Math.abs(stock.position.y*f.root.scale.x*s.height-.18875)<.00001);
    block(.3,.78);hold(.3);
    assert.equal(f.marketBlend,0);
    hold(1.5);
    assert.equal(f.marketBlend,1);
    // A short crossing draws the sample in without putting it down.
    const out=stock.position.z;
    block(0,.95);hold(.2);
    assert.ok(f.marketBlocked&&!f.marketFocus&&f.marketShowing);
    assert.equal(f.marketBlend,1);
    assert.ok(stock.position.z<out-.035);
    block(.4,.95);hold(.4);
    assert.ok(f.marketFocus&&f.marketShowing&&f.marketDraw===0);
    assert.ok(Math.abs(stock.position.z-out)<.001);
    // Leaving during the pause must not make the seller reach after us.
    block(0,.95);hold(.2);
    place(0,1.7);hold(.1);
    assert.ok(!f.marketShowing&&f.marketBlend<1);
    hold(1.5);
    assert.ok(f.marketDraw===0&&f.marketBlend===0);
    place(0,1.24);block(.4,.95);hold(2);
    // The same crossing lasting longer ends the visit.
    block(0,.95);hold(1.7);
    assert.ok(!f.marketShowing&&f.marketBlend===0);
    block(.4,.95);hold(2);
    // The cart behind a pedestrian must win regardless of list order.
    block(0,.95);
    const pole={...middle,radius:.13,vehicle:0};
    people.push(pole);hold(.1);
    assert.ok(f.marketBlocked&&!f.marketShowing&&f.marketBlend<1);
    people.pop();block(.4,.95);hold(2);
    // A wheel at this offset blocks the display, a walker does not.
    block(.17,.78);hold(.2);
    assert.equal(f.marketBlend,1);
    middle.radius=.19;hold(1.6);
    assert.equal(f.marketBlend,0);
    block(0,1.6);hold(2);
    assert.equal(f.marketBlend,1);
    block(0,-.35);hold(.5);
    assert.ok(f.marketFocus);
    middle.radius=.0981;
    place(0,-1);hold(1.5);place(0,1.24);
  }
  // The visitor stays on the same spot, first with their back turned.
  // Use the idle display phase as a worst case for putting stock down.
  block(1,.75);
  place(0,.89);
  for(const hz of [10,30,60]){
    const dt=1/hz;
    let t=0;
    function face(angle,seconds){
      for(let i=0;i<Math.round(seconds*hz);i++){
        mhMarketVisit([q],hero,dt,people,heading+angle);
        f.update(dt,t+=dt);f.root.updateMatrixWorld(true);
        checkGrip();
      }
    }
    face(0,2);
    assert.ok(!f.marketFocus&&!f.marketShowing&&f.marketBlend===0);
    face(Math.PI,.3);
    assert.ok(f.marketFocus&&!f.marketShowing);
    face(Math.PI,1.5);
    assert.equal(f.marketBlend,1);
    face(0,.1);
    assert.ok(f.marketShowing);
    face(Math.PI/2,.7);
    face(-Math.PI/2,.7);
    assert.equal(f.marketBlend,1);
    face(0,.4);
    assert.ok(!f.marketShowing&&f.marketBlend>0&&f.marketBlend<1);
    face(1.2,1.5);
    assert.ok(!f.marketFocus&&f.marketBlend===0&&f.marketCover>.999);
    assert.ok(Math.abs(stock.position.y*f.root.scale.x*s.height-.18875)<.0001);
    face(Math.PI,1.8);
    assert.equal(f.marketBlend,1);
    place(0,-1);face(Math.PI,1.6);
    assert.ok(f.marketCover>.999&&f.marketBlend===0);
    face(Math.PI,2);
    assert.ok(f.marketCover<.001);
    place(0,.89);
  }
  assert.ok(error<1e-6,'lost grip while interrupted '+id+' '+trade+' '+error);
  f.dispose();
}
checkSeller(10424,'jars','m',-Math.PI/2);
checkSeller(10426,'cloth','m',-Math.PI/2);
checkSeller(10428,'fish','f',Math.PI/2);
checkSeller(10461,'glass','m',-Math.PI);
checkSeller(10462,'cloth','f',0);
checkSeller(10485,'papyrus','m',Math.PI/2);
checkSeller(10488,'glass','f',Math.PI/2);
checkSeller(10501,'fish','m',Math.PI/2);
checkSeller(10512,'jars','f',Math.PI/2);
checkSeller(10518,'baskets','m',Math.PI/2);
checkSeller(10524,'glass','f',Math.PI/2);
checkSeller(10754,'fruit','m',-Math.PI);
checkSeller(10755,'jars','f',0);
checkSeller(10757,'papyrus','m',-Math.PI);
checkSeller(10758,'jars','m',0);
checkSeller(10760,'papyrus','f',0);
console.log('Market: 16 sellers, cloth edge lift and gravity, brief pedestrian pause, wagon priority, flask mouth and recessed base, turn away and return, level fruit basket and turn, papyrus unrolling, bowl finishes and reverse tilt, basket partitions and tilt, fish contact and reach, occlusion, resumption, glance, pause, sidestep, disengage and two-hand grip at 10/30/60 Hz OK');
