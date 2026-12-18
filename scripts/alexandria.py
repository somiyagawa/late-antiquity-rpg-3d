"""Reversible Alexandria street module on top of the walk-view release."""
from pathlib import Path
BASE = Path(__file__).parent
STREET = (BASE / 'alexandria_streets.js').read_text()
CART = (BASE / 'alexandria_traffic.js').read_text()

def before(anchor, source):
    return anchor, source + '\n' + anchor

EDITS = {
 'game.js': [
  before('const next=getFieldObjective(zone).point;\n return next?', '''if(zone.id==='alexandria_polis'&&mhAlex.guiding)return {verb:document.documentElement.lang.startsWith('ja')?'地図・依頼':'Map & jobs',target:'J',kind:'streets'};'''),
  before("else if(action.kind==='walk')followFieldObjective();","else if(action.kind==='streets')mhAlex.command('j');"),
  before('function fieldStepMs(){return mhWalkView.running?',STREET),
  ('const zone = getCurrentZone();mhBathVisitors(zone);','const zone = getCurrentZone();mhBathVisitors(zone);const street=mhAlex.step(zone,engine.yaw());'),
  ('zone, zoneKey: fieldZoneKey(zone),\n      player:','zone, street, zoneKey: fieldZoneKey(zone),\n      player:'),
  ("player: { x: state.px, z: state.py, dir: state.pDir, key: 'adda' }", "player: { x: street?.x??state.px, z: street?.y??state.py, dir: state.pDir, key: 'adda' }"),
  ('releaseFieldControls=()=>{mhWalkView.manual(false);','releaseFieldControls=()=>{mhAlex.stop();mhWalkView.manual(false);'),
  before('if (!activeMoveDirs.includes(dir)) activeMoveDirs.unshift(dir);','if(mhAlex.hold(dir))return;'),
  ('function stopHoldMove(dir) {','function stopHoldMove(dir) {mhAlex.release(dir);'),
  before("if(e.key==='Shift'){if(!fieldPaused())mhWalkView.sprint(true);return;}", """if(!e.repeat&&mhAlex.command(e.key.toLowerCase())){e.preventDefault();return;}"""),
  ('if(objective){\n      const dx=X(objective.x)', 'mhAlex.draw(ctx,X,Y);\n    if(objective&&!mhAlex.guiding){\n      const dx=X(objective.x)'),
  ('const k=Math.max(1,Math.min(4,Math.ceil((zone.renderScale||1)/2))), cells=15*k, unit=240/cells;', "const polis=zone.id==='alexandria_polis',k=polis?1:Math.max(1,Math.min(4,Math.ceil((zone.renderScale||1)/2))), cells=polis?39:15*k, unit=240/cells;"),
  ("'室内の史料を調べる':zone.isDistrictRoom?", """(zone.id==='alexandria_polis'?(document.documentElement.lang.startsWith('ja')?'街の史料を調べる':'Explore city records'):'室内の史料を調べる'):zone.isDistrictRoom?""")
 ],
 'mihr3d-engine.js': [
  ('c.uNear.value.set(.8,2.2),Re.indoor','ge.street?c.uNear.value.set(.045,.17):c.uNear.value.set(.8,2.2),Re.indoor'),
  ('let it=tt("crowd:"+p.id,p.key,p,x,z);it.animK=p.k||1;', '''if(ge.street&&mhWalkOccludes({x,z},Q))continue;let it=tt("crowd:"+p.id,p.key,p,x,z);it.animK=p.k||1;'''),
  ('return along>0 && along<length && side<.36*(It?.fieldFigureScale||1);','return (It?.id==="alexandria_polis"?along>-.14:along>0) && along<length && side<(C.cart?.69:.47)*(It?.fieldFigureScale||1);'),
  ('const dy=Math.sin(pitch)*desired+scale*.42;', 'const dy=Math.sin(pitch)*desired+scale*.42+(C.cart?.30:0);'),
  ('o.position.set(targetX+dx*d,headY+dy*d,targetZ+dz*d);','const shoulder=C.cart?.31:0;o.position.set(targetX+(dx+shoulder*Math.cos(yaw))*d,headY+dy*d,targetZ+(dz+shoulder*Math.sin(yaw))*d);'),
  ('u=d0(t,f.main),g=new Gt(u,s.world);if(g.castShadow=!0,g.receiveShadow=!0,g.name="architecture",c.add(g),h.push(u),f.foliage.length)', '''u=e.id==='alexandria_polis'?null:d0(t,f.main),g=u?new Gt(u,s.world):null;
 if(!g){
   // Block-sized batches let the main camera and shadow pass cull different
   // streets. Each triangle is stored once and retains its original vertices.
   const batches=new Map();
   for(const j of f.main){
     const key=Math.floor(t[j]/10)+1000*Math.floor(t[j+2]/10);
     if(!batches.has(key))batches.set(key,[]);
     batches.get(key).push(j);
   }
   for(const part of batches.values()){
     const geo=d0(t,part),piece=new Gt(geo,s.world);piece.name='architecture';
     piece.castShadow=piece.receiveShadow=true;c.add(piece);h.push(geo);
   }
 }else{g.castShadow=g.receiveShadow=true;g.name='architecture';c.add(g);h.push(u)}
 if(f.foliage.length)'''),
  before('function Be(){for(let F of Ct.values())',CART),
  ('function Be(){for(let F of Ct.values())','function Be(){polisFleet?.dispose();polisFleet=null;for(let F of Ct.values())'),
  ('C.yaw=C.yawT;}\n else{C.pitchT=.56;}',"""if(ge.street&&ge.player.x===437&&ge.player.z===402){C.yawT=-Math.PI/2;C.pitch=C.pitchT=.105}
 C.yaw=C.yawT;}
 else{C.pitchT=.56;}"""),
  ('let Oe=(!!Re.indoor||Re.id===\'w_tuna_galleries\')',"""C.cart=!!ge.street?.cart;if(ge.street?.follow)C.yawT=Math.PI-ge.street.heading;
 let Oe=(!!Re.indoor||Re.id==='w_tuna_galleries')"""),
  ('ct=Rt(Q,ge.player.x,ge.player.z,ee,Se);','ct=Rt(Q,ge.player.x,ge.player.z,ee,ge.street?.manual?1e5:Se);'),
  ('let it=tt("crowd:"+p.id,p.key,p,x,z);',"""if(ge.street){
    const near=(a,b)=>{const dx=x-a,dz=z-b,l=Math.hypot(dx,dz),r=C.cart?.54:.34;
      if(l<r&&l>.001){const m=(r-l)/l;if(Re.grid[Math.round(z+dz*m)]?.[Math.round(x+dx*m)]==='.') {x+=dx*m;z+=dz*m}}};
    near(Q.x,Q.z);for(const wagon of ge.street.wagons)near(wagon.x,wagon.y);
   }let it=tt("crowd:"+p.id,p.key,p,x,z);"""),
  before('for(let[ve,it]of Ct)it.seen||','if(ge.street&&!polisFleet)polisFleet=mhTrafficRig();polisFleet?.update(ge.street,De);'),
  ('for(let ve of Ct.values())ve.update(ee,De,o.position);','for(let ve of Ct.values())ve.update(ee,De,o.position);polisFleet?.seat(ge.street,gt);'),
  ('for(let ve of ge.markers){let it=','for(let ve of ge.markers){if(ge.street&&Math.hypot(ve.x-Q.x,ve.z-Q.z)>6)continue;let it='),
  ('if(!ge.paused){let ve=gs(Q.x,Q.y+gt.rig.height','if(!ge.paused&&!ge.street){let ve=gs(Q.x,Q.y+gt.rig.height'),
  ('const desired=scale*yt(C.walkDist||3.6,1.9,5.8)*factor;', 'const desired=scale*yt(C.walkDist||3.6,1.9,5.8)*factor*(C.cart?1.32:1);'),
  ('const headY=pos.y+scale*.78, targetX=pos.x, targetZ=pos.z;', 'const headY=pos.y+scale*.78+(C.cart?.21:0), targetX=pos.x, targetZ=pos.z;'),
 ]
}
def streets(name, body, restore=False):
    edits=EDITS.get(name,[])
    for a,b in (reversed(edits) if restore else edits):
        if restore:a,b=b,a
        a,b=a.encode(),b.encode()
        if body.count(a)!=1:raise ValueError(f'{name}: {body.count(a)} anchors for {a[:85]!r}')
        body=body.replace(a,b,1)
    return body
