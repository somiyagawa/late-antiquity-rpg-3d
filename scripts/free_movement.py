"""Reversible hosted-only free movement, shoulder camera and climbing layer."""
from pathlib import Path

HERE = Path(__file__).parent
GAME = (HERE / 'free_movement.js').read_text(encoding='utf-8')
ENGINE = (HERE / 'free_movement_engine.js').read_text(encoding='utf-8')

STEP = 'function fieldStepMs(){return mhWalkView.running?112'
STREET = "street=mhAlex.step(zone,pose?.yaw??engine.yaw());"
WALK = """     const dx=Math.sin(yaw)*fw+Math.cos(yaw)*side,dy=-Math.cos(yaw)*fw+Math.sin(yaw)*side;
     const speed=fieldStepMs()<=112?5.65:2.25,k=dt*speed/Math.hypot(dx,dy);
     heading=Math.atan2(dx,dy);
     net.slide(p,dx*k,dy*k);
   }else return;"""

EDITS = {
    'game.js': [
        (STEP, GAME + '\n' + STEP),
        # One position for the camera, the figure and the tile rules.
        (STREET, STREET + "const mhWas=state.zoneId,free=mhMove.frame(zone,pose?.yaw??engine.yaw(),street);\n    if(state.zoneId!==mhWas)return frameData();"),
        ('player: { x: street?.x??state.px, z: street?.y??state.py,', 'player: { x: free?.x??street?.x??state.px, z: free?.z??street?.y??state.py,'),
        ('comp ? { x: followerPos.x, z: followerPos.y, key: comp.sprite }', 'comp ? { x: free?.follower?.x??followerPos.x, z: free?.follower?.y??followerPos.y, key: comp.sprite }'),
        ('zone, street, pose, zoneKey: fieldZoneKey(zone),', 'zone, street, free, pose, zoneKey: fieldZoneKey(zone),'),
        ("    const comp = getStarterCompanion();\n    const conv =", "    if(free?.insight)mhMove.survey(zone,markers,{x:free.x??street.x,z:free.z??street.y});\n    const comp = getStarterCompanion();\n    const conv ="),
        ('let hover = null;\n    if (hoverTile && hoverTile.x >= 0', 'let hover = null;\n    if (!mhMove.info.locked && hoverTile && hoverTile.x >= 0'),
        ("onHover: (tile) => { hoverTile = tile; },", "onHover: (tile) => { hoverTile = tile; },\n        onLook: () => mhMove.touched(),"),
        ("  return { render, control, direction, orbit,", """  function pickCentre() {
    const painting = window.__field3dActive && engine?.pickCentre?.();
    if (painting) landmarkGallery.open(painting);
    return !!painting;
  }
  return { look: (x, y) => engine?.look?.(x, y), roof: (x, z) => engine?.roof?.(x, z) ?? null, ground: (x, z) => engine?.ground?.(x, z) ?? 0, pickCentre,
    render, control, direction, orbit,"""),
        # Tap to walk and the guide's "walk there" use the same stride.
        ('if(mhAlex.controlling)return mhAlex.direct(tx,ty,pointId);', 'if(mhMove.perched||mhMove.controlling&&!mhAlex.controlling)return mhMove.direct(tx,ty,pointId);\n      if(mhAlex.controlling)return mhAlex.direct(tx,ty,pointId);'),
        ('const checkOrder = [\n        [state.px + facing[0]', 'const checkOrder = mhMove.reach() || [\n        [state.px + facing[0]'),
        (" if(queuedWalkTimer||mhAlex.walking)return {verb:", " if(mhMove.perched)return document.documentElement.lang.startsWith('ja')?{verb:'降りる',target:'地上へ',kind:'descend'}:{verb:'Climb down',target:'To the ground',kind:'descend'};\n if(queuedWalkTimer||mhAlex.walking||mhMove.walking)return {verb:"),
        (" else if(action.kind==='stop')haltNavigation();", " else if(action.kind==='descend')mhMove.descend();\n else if(action.kind==='stop')haltNavigation();"),
        # Input.
        ('releaseFieldControls=()=>{mhAlex.stop();', 'releaseFieldControls=()=>{mhMove.stop();mhAlex.stop();'),
        ('if(mhAlex.hold(dir))return;', 'if(mhMove.hold(dir)||mhAlex.hold(dir))return;'),
        ('{if(mhAlex.release(dir,cancelled))return;', '{if(mhMove.release(dir)||mhAlex.release(dir,cancelled))return;'),
        ("if(state.currentTab==='field'&&!fieldPaused()&&['q','e']", "if(state.currentTab==='field'&&!mhMove.controlling&&!fieldPaused()&&['q','e']"),
        ('if(!e.repeat&&mhAlex.command(e.key.toLowerCase()))', 'if(mhMove.key(e)){e.preventDefault();return;}\nif(!e.repeat&&mhAlex.command(e.key.toLowerCase()))'),
        ("!['interact','close','stop'].includes(fieldPrimaryDescriptor().kind)", "!['interact','close','stop','descend'].includes(fieldPrimaryDescriptor().kind)"),
        ('const streetPad=mhAlex.pad(horizontal,vertical,pressed);', 'const freePad=mhMove.pad(pad,pressed,edge),streetPad=mhAlex.pad(horizontal,vertical,pressed)||freePad;'),
        ('{const rx=pad.axes[2]||0,ry=pad.axes[3]||0;', 'if(!freePad){const rx=pad.axes[2]||0,ry=pad.axes[3]||0;'),
        # The main city keeps its street mesh, cart and jobs.
        (' function drive(dt,yaw){\n', ' function drive(dt,yaw){\n   if(mhMove.perched)return;\n'),
        ('   else if(fw||side){\n' + WALK, """   else{
     const q=mhMove.stride(dt,yaw);if(!q)return;
     const bx=p.x,by=p.y;heading=q.heading;net.slide(p,q.dx,q.dy);
     mhMove.moved(p.x-bx,p.y-by,dt);
   }"""),
        ('seen=d<13&&net.sight(g,p);', 'seen=!mhMove.perched&&d<13&&net.sight(g,p);'),
        ('if(dist(p,g)<.53&&net.sight(p,g))', 'if(!mhMove.perched&&dist(p,g)<.53&&net.sight(p,g))'),
        ("   if(c==='j')showBoard();", "   if(c==='r'&&mhMove.perched)return true;\n   if(c==='j')showBoard();"),
        (' return {step,hold,release,stop,command,', """ let landing=null,landingFrom=-1;
 function reach(x,y){
   if(!net?.open(x,y))return false;
   const k=net.key(p.x,p.y);
   if(k!==landingFrom){landing=net.flood(p,90,landing||undefined);landingFrom=k}
   return landing[net.key(x,y)]>0;
 }
 function land(q){
   const n=net.clear(q.x,q.y)?q:net.nearest(q.x,q.y);if(!n)return;
   p.x=q.x=n.x;p.y=q.y=n.y;velocity=0;
   const k=net.key(p.x,p.y),x=k%net.W,y=Math.floor(k/net.W);
   if(state.px!==x||state.py!==y){followerPos={x:state.px,y:state.py};state.px=x;state.py=y;state.stepsTaken++}
   dirty=true;
 }
 return {step,reach,land,hold,release,stop,command,"""),
        ("tr('WASD 移動　Shift 走る　F 話す','WASD Move · Shift Run · F Talk')", "(matchMedia('(hover:none) and (pointer:coarse)').matches?tr('画面をなぞって見回す','Swipe to look'):tr('Shift 走る　Space 跳ぶ・登る　E 話す','Shift Run · Space Jump / Climb · E Talk'))"),
        # Map: turns with the view and follows the walkable route.
        ("'WASD / 矢印: 移動　Shift: 走る　F: 話す　ドラッグ: 見回す'", "'WASD: 移動　マウス: 見回す（クリックで開始）　Shift: 走る　Space: 跳ぶ・登る　E: 話す　Q: 見きわめる'"),
        ("'WASD / arrows: move · Shift: run · F: interact · drag: look'", "'WASD: move · Mouse: look (click to start) · Shift: run · Space: jump / climb · E: interact · Q: survey'"),
        ("ctx.fillStyle='#142a30';ctx.fillRect(0,0,240,240);", "ctx.fillStyle='#142a30';ctx.fillRect(0,0,240,240);\n    const turn=Number.isFinite(yaw)?yaw:0;ctx.save();ctx.translate(C,C);ctx.rotate(-turn);ctx.translate(-C,-C);"),
        ("ctx.setLineDash([4,5]);ctx.beginPath();ctx.moveTo(C,C);ctx.lineTo(tx,ty);ctx.stroke();ctx.setLineDash([]);", """ctx.beginPath();ctx.moveTo(C,C);
      const way=mhMove.route(zone,objective);
      if(way){for(const q of way.slice(1))ctx.lineTo(X(q.x),Y(q.y));ctx.lineJoin='round';ctx.lineWidth=7;ctx.strokeStyle='#3e3828';ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle='#ffdb64';ctx.stroke()}
      else{ctx.setLineDash([4,5]);ctx.lineTo(tx,ty);ctx.stroke();ctx.setLineDash([])}"""),
        ("ctx.rotate(({up:0,right:Math.PI/2,down:Math.PI,left:-Math.PI/2})[state.pDir]||0);\n    ctx.beginPath();ctx.moveTo(0,-11)", "ctx.rotate(mhMove.controlling?Math.PI-mhMove.info.heading:({up:0,right:Math.PI/2,down:Math.PI,left:-Math.PI/2})[state.pDir]||0);\n    ctx.beginPath();ctx.moveTo(0,-11)"),
        ("ctx.lineTo(18,-27);ctx.stroke();ctx.restore();", "ctx.lineTo(18,-27);ctx.stroke();ctx.restore();ctx.restore();"),
    ],
    'mihr3d-engine.js': [
        ('// Third-person camera: fixed at character height', ENGINE + '\n// Third-person camera: fixed at character height'),
        ('const pitch=yt(C.pitchT,.04,.63), yaw=C.yaw;', 'const pitch=yt(C.pitchT,C.free?-.40:.04,C.free?1.02:.63), yaw=C.yaw;'),
        ('*factor*(C.cart?1.32:1);', '*factor*(C.cart?1.32:1)*(1+.09*(C.kick||0));'),
        ("if(ch&&'FRW#BCTHML'.includes(ch)&&y<H(x,z)+scale*1.35)return true;", "if(C.shoulder&&ch&&(C.perch||It.id!=='alexandria_polis'&&'FRW#BCTHML'.includes(ch))){const t=mhRoofAt(x,z);if(t!==null&&y<t+scale*.12)return true}\n    if(!C.perch&&ch&&'FRW#BCTHML'.includes(ch)&&y<H(x,z)+scale*1.35)return true;"),
        ('  o.position.set(targetX+dx*d,headY+dy*d,targetZ+dz*d);', """  // Over the right shoulder. Tuck in behind the head beside a wall.
  let side=C.shoulder?scale*.34*C.shoulder:0;
  if(side)for(const f of [.35,.8])if(blocked(targetX+dx*d*f+Math.cos(yaw)*side*1.7,headY+dy*d*f,targetZ+dz*d*f+Math.sin(yaw)*side*1.7)){side=0;break}
  C.side=(C.side||0)+(side*Math.min(1,d*1.4)-(C.side||0))*(1-Math.exp(-dt*6));
  const sx=Math.cos(yaw)*C.side,sz=Math.sin(yaw)*C.side;
  o.position.set(targetX+dx*d+sx,headY+dy*d,targetZ+dz*d+sz);"""),
        ('C.look.set(targetX+Math.sin(yaw)*scale*.65,headY-scale*.22,targetZ-Math.cos(yaw)*scale*.65);', 'C.look.set(targetX+Math.sin(yaw)*scale*.65+sx,headY-scale*.22+scale*2.4*Math.max(0,-pitch),targetZ-Math.cos(yaw)*scale*.65+sz);'),
        ('+(fromN?0:99-normalFov)*vestibule;', '+(fromN?0:99-normalFov)*vestibule+7*(C.kick||0);'),
        ('C.yaw=Zn(C.yaw,C.yawT,1-Math.exp(-F*9))', 'C.yaw=Zn(C.yaw,C.yawT,1-Math.exp(-F*(C.walk&&C.free?30:9)))'),
        ('si.active&&(C.yawT-=(F.clientX-si.x)*.0068,', 'si.active&&(C.walk&&C.free)?(t.onLook&&t.onLook(),mhLook((F.clientX-si.x)*.0056,(F.clientY-si.y)*.0042)):si.active&&(C.yawT-=(F.clientX-si.x)*.0068,'),
        ('if(ge.street?.follow)C.yawT=Math.PI-ge.street.heading;', """if(ge.street?.follow&&!ge.free?.looking)C.yawT=Zn(C.yawT,Math.PI-ge.street.heading,1-Math.exp(-ee*6));
 const mhF=ge.free&&!ge.free.cart?ge.free:null;
 C.free=!!ge.free;C.shoulder=mhF?mhF.shoulder:0;C.perch=mhF?.floor!=null;
 C.kick=(C.kick||0)+((mhF&&mhF.run&&mhF.speed>2.2?1:0)-(C.kick||0))*(1-Math.exp(-ee*3.5));"""),
        ('ge.street?.manual?1e5:Se)', 'ge.street?.manual||mhF?1e5:Se)'),
        ('let Ce=H(Q.x,Q.z);Q.y+=(Ce-Q.y)*(Q.init?1-Math.exp(-ee*18):1)', 'let Ce=mhF?.floor??H(Q.x,Q.z);Q.y+=(Ce-Q.y)*(Q.init&&!C.perch?1-Math.exp(-ee*18):1)'),
        ('gt.setPosition(Q.x,Q.y,Q.z),ct||(gt.targetHeading=PM[ge.player.dir]??gt.targetHeading)', 'gt.setPosition(Q.x,Q.y+(mhF?mhF.lift:0),Q.z),ct&&!mhF||(gt.targetHeading=mhF?mhF.heading:PM[ge.player.dir]??gt.targetHeading)'),
        ('Rt(xe,ge.follower.x,ge.follower.z,ee,Se*.98)', 'Rt(xe,ge.follower.x,ge.follower.z,ee,mhF?.follower?.speed||Se*.98)'),
        ('polisFleet?.seat(ge.street,gt);', 'polisFleet?.seat(ge.street,gt);mhF?mhFreePose(gt,mhF,ee):gt.root.rotation.z=0;'),
        ('vs.set(Q.x,Q.y,Q.z),at(', 'vs.set(Q.x,Q.y+(mhF?mhF.lift*.45:0),Q.z),at('),
        ('if(ge.street&&Math.hypot(ve.x-Q.x,ve.z-Q.z)>6)continue;', 'if(ge.street&&Math.hypot(ve.x-Q.x,ve.z-Q.z)>(ge.free?.insight?60:6))continue;'),
        ('hit:{tx:ve.x,tz:ve.z}})}', 'hit:{tx:ve.x,tz:ve.z}});if(ve.label)K.label(qt[0],qt[1]-46*ji,ve.label)}'),
        ('if(!ge.paused&&!ge.street){let ve=gs(', 'if(!ge.paused&&!ge.street&&!mhF){let ve=gs('),
        ('function $(F){if(C.walk', 'function $(F){if(F==="lens-zoomcycle"){if(C.walk)C.walkDist=C.walkDist>4.4?2.3:C.walkDist>3?5.2:3.6;return}if(C.walk'),
        ('yaw:()=>C.yaw,walkPose:', 'yaw:()=>C.yaw,look:mhLook,roof:mhRoofAt,ground:(x,z)=>H(x,z),pickCentre(){const r=e.getBoundingClientRect();return pickFieldPainting(r.left+r.width/2,r.top+r.height/2)},walkPose:'),
    ],
}


def free_movement(name, body, restore=False):
    pairs = EDITS.get(name, [])
    for old, new in reversed(pairs) if restore else pairs:
        old, new = old.encode(), new.encode()
        if restore:
            if body.count(new) == 0 and body.count(old) == 1:
                continue
            old, new = new, old
        if body.count(old) != 1:
            raise ValueError(f'Free-movement edit did not match uniquely: {name}: {old[:110]!r} ({body.count(old)})')
        body = body.replace(old, new, 1)
    return body
