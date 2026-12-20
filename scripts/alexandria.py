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
  ('function stopHoldMove(dir) {','function stopHoldMove(dir,cancelled=false) {if(mhAlex.release(dir,cancelled))return;'),
  before('const path = guideWalkPath(zone, tx, ty);','if(mhAlex.controlling)return mhAlex.direct(tx,ty,pointId);'),
  ("if(queuedWalkTimer)return {verb:'立ち止まる'", "if(queuedWalkTimer||mhAlex.walking)return {verb:'立ち止まる'"),
  ("if(!e.repeat)interactInFront();", """if(!e.repeat&&!mhAlex.open){
              if(mhAlex.controlling&&e.key.toLowerCase()==='f'&&
                 !['interact','close','stop'].includes(fieldPrimaryDescriptor().kind))return;
              interactInFront();
            }"""),
  ("if(!pad){previous=[];", "if(!pad){if(previous.length)mhAlex.pad();previous=[];"),
  # The native street dialog is created lazily. Use the same focus, repeat
  # and activation logic as the other dialogs, with B / Start to dismiss.
  ("const modal=['prologueRoot',", "const modal=mhAlex.open?document.getElementById('polisBoard'):['prologueRoot',"),
  ("if(screen==='conversationModal'){if(activeConversation?.history)", "if(screen==='polisBoard')root.close();else if(screen==='conversationModal'){if(activeConversation?.history)"),
  ("if(step)movePlayer(diorama.direction(dir));", """const streetPad=mhAlex.pad(horizontal,vertical,pressed);
      if(!streetPad&&step)movePlayer(diorama.direction(dir));"""),
  # Let system shortcuts and IME input pass. Never suppress keyup: a
  # movement key held before the modifier still needs to be released.
  before("if(e.key==='Escape'&&e.repeat){e.preventDefault();return;}", """if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;"""),
  # Switching renderers must not cancel a pending battle. Stop both movement
  # loops, parking the cart before the plan/legacy view bypasses mhAlex.step.
  before("function haltNavigation(){releaseFieldControls();", """function mhStopViewInput(park){
 const refresh=!!queuedWalkTimer||mhAlex.info.active;
 releaseFieldControls();
 if(queuedWalkTimer){clearInterval(queuedWalkTimer);queuedWalkTimer=null}
 if(park)mhAlex.leave();
 if(refresh)updateSimpleFieldAction();
}"""),
  ("enabled=!!next; sprint=false;manual=false;", "enabled=!!next; sprint=false;manual=false;mhStopViewInput(!enabled);"),
  ("if (action === 'lens-style') { legacyDiorama.control(action);", "if (action === 'lens-style') { mhStopViewInput(true); legacyDiorama.control(action);"),
  before("try { engine.dispose(); } catch (e) { }","mhStopViewInput(true);"),
  ('if(ev.isPrimary===false)return;', 'if(ev.isPrimary===false&&!mhAlex.controlling)return;'),
  ('const dir = dBtn.dataset.dir;', 'const dir = dBtn.dataset.dir;let heldPointer=null;'),
  ('dBtn.setPointerCapture?.(ev.pointerId);', 'if(heldPointer!==null)return;heldPointer=ev.pointerId;dBtn.setPointerCapture?.(ev.pointerId);'),
  ('dBtn.addEventListener(evName, () => stopHoldMove(dir));', '''dBtn.addEventListener(evName, ev => {
            if(heldPointer!==ev.pointerId)return;
            heldPointer=null;stopHoldMove(dir,ev.type!=='pointerup');
          });'''),
  ("if(e.isPrimary===false||e.button>0||state.currentTab!=='field'", "if(e.isPrimary===false){pointer=null;return}if(e.button>0||state.currentTab!=='field'"),
  ('Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)>12)', 'Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)>10)'),
  ('start.id!==e.pointerId||start.moved)return;const p=point(e);','start.id!==e.pointerId||start.moved||Math.hypot(e.clientX-start.x,e.clientY-start.y)>10)return;const p=point(e);'),
  # The polis uses district doors and has no tile exits. Avoid scanning half a
  # million cells for each objective and interaction prompt while in motion.
  before('for(let y=0;y<GRID_H;y++)for(let x=0;x<GRID_W;x++){\n  const e=gateDestination(zone,x,y);if(!e)continue;', 'if(Object.keys(zone.exits||{}).length)'),
  before("if(e.key==='Shift'){if(!fieldPaused())mhWalkView.sprint(true);return;}", """if(!e.repeat&&mhAlex.command(e.key.toLowerCase())){e.preventDefault();return;}"""),
  ('if(objective){\n      const dx=X(objective.x)', 'mhAlex.draw(ctx,X,Y);\n    if(objective&&!mhAlex.guiding){\n      const dx=X(objective.x)'),
  ('const k=Math.max(1,Math.min(4,Math.ceil((zone.renderScale||1)/2))), cells=15*k, unit=240/cells;', "const polis=zone.id==='alexandria_polis',k=polis?1:Math.max(1,Math.min(4,Math.ceil((zone.renderScale||1)/2))), cells=polis?39:15*k, unit=240/cells;"),
  ("'室内の史料を調べる':zone.isDistrictRoom?", """(zone.id==='alexandria_polis'?(document.documentElement.lang.startsWith('ja')?'街の史料を調べる':'Explore city records'):'室内の史料を調べる'):zone.isDistrictRoom?""")
 ],
 'mihr3d-engine.js': [
  # Camera drags include right clicks, unlike the primary-button tap
  # handler. Reconcile missed releases before processing mouse hover.
  ('e.addEventListener("pointermove",F=>{let ie=Ji.get(F.pointerId);',
   '''e.addEventListener("pointermove",F=>{
    if(F.pointerType==="mouse"&&F.buttons===0&&Ji.has(F.pointerId))ha(F);
    let ie=Ji.get(F.pointerId);'''),
  ('e.addEventListener("pointercancel",ha),e.addEventListener("pointerleave",()=>{t.onHover&&t.onHover(null)})',
   '''e.addEventListener("pointercancel",ha),e.addEventListener("lostpointercapture",ha),
   e.addEventListener("pointerleave",F=>{if(!e.hasPointerCapture?.(F.pointerId))ha(F);t.onHover&&t.onHover(null)})'''),
  ('c.uNear.value.set(.8,2.2),Re.indoor','ge.street?c.uNear.value.set(.045,.17):c.uNear.value.set(.8,2.2),Re.indoor'),
  ('let it=tt("crowd:"+p.id,p.key,p,x,z);it.animK=p.k||1;', '''if(ge.street&&mhWalkOccludes({x,z},Q))continue;let it=tt("crowd:"+p.id,p.key,p,x,z);it.animK=p.k||1;'''),
  ('return along>0 && along<length && side<.36*(It?.fieldFigureScale||1);','return (It?.id==="alexandria_polis"?along>-.14:along>0) && along<length && side<(C.cart?.69:.47)*(It?.fieldFigureScale||1);'),
  ('const dy=Math.sin(pitch)*desired+scale*.42;', 'const dy=Math.sin(pitch)*desired+scale*.42+(C.cart?.30:0);'),
  ('let Oe=gs(Re.pos.x,Re.pos.y+.1,Re.pos.z),Se=gs(Re.pos.x,Re.pos.y+.95,Re.pos.z);',
   '''const size=It?.id==="alexandria_polis"?(It.fieldFigureScale||1):1;
   let Oe=gs(Re.pos.x,Re.pos.y+.1*size,Re.pos.z),Se=gs(Re.pos.x,Re.pos.y+.95*size,Re.pos.z);'''),
  ('let ct=Math.max(14,Math.abs(Oe[1]-Se[1])*.32)', 'let ct=Math.max(size<1?10:14,Math.abs(Oe[1]-Se[1])*.32)'),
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
  ('for(let ve of Ct.values())ve.update(ee,De,o.position);','polisFleet?.prepare(ge.street,gt);for(let ve of Ct.values())ve.update(ee,De,o.position);polisFleet?.seat(ge.street,gt);'),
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
