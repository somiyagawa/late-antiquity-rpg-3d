"""Reversible hosted-only third-person camera/input/HUD upgrade."""
from pathlib import Path
HERE = Path(__file__).parent
CAMERA = (HERE / 'open_world_camera.js').read_text()
HUD = (HERE / 'open_world_hud.js').read_text()
BATHS = (HERE / 'open_world_baths.js').read_text()
EDITS = {
 'game.js': [
  ("  function drawEgyptianCourt(zone, profile) {", (HERE / 'amun_portal.js').read_text() + "  function drawEgyptianCourt(zone, profile) {"),
  ("        for(const x of [2.5,7.5,12.5])gateway(x,2.64,1.22,1.54,.28);",
   "        for(const x of [2.5,12.5])gateway(x,2.64,1.22,1.54,.28);\n        // Sanctuary of Amun. Two walkable cells beneath the west relief.\n        box(7.5,2.52*625/1110,2,2.04,2.52*485/1110,1,stone);"),
  ("        gateway(8,4.32,1.30,2.00,.36);", "        withMaterial(13,()=>amunEastPortal(stone));\n        // Back the carved Dyad Chamber lintel below the beam, clear of both floor cells.\n        box(7.5,2.49*612/880,4,2.04,2.49*268/880,1,stone);"),
  ("maniWhispers.setObjective(objective.point);", "maniWhispers.setObjective(objective.point); mhWalkView.objective(zone.id,objective.point);"),
  ("      for(const z of [-2.90,2.90])box(4.12,.016,z,2.18,.12,.21,ivory);", "      "+BATHS+"\n      for(const z of [-2.90,2.90])box(4.12,.016,z,2.18,.12,.21,ivory);"),
  ("function frameData() {\n    const zone = getCurrentZone();", "function frameData() {\n    const zone = getCurrentZone();mhBathVisitors(zone);"),
  ("function fieldStepMs(){return window.__field3dActive?172:150;}", HUD + "\nfunction fieldStepMs(){return mhWalkView.running?112:window.__field3dActive?172:150;}"),
  ("paused: fieldPaused(), stepMs: fieldStepMs()", "paused: fieldPaused(), stepMs: fieldStepMs(), walkCamera: mhWalkView.active()"),
  ("const ok = engine.render(); sync();", "const ok = engine.render(); sync(); mhWalkView.tick(getCurrentZone(),engine.yaw());"),
  ("if (action === 'lens-style') { legacyDiorama.control(action);", "if (['lens-zoom','lens-landmark','lens-reset','lens-style'].includes(action)) mhWalkView.set(false);\n    if (action === 'lens-style') { legacyDiorama.control(action);"),
  ("releaseFieldControls=()=>{activeMoveDirs.length=0;", "releaseFieldControls=()=>{mhWalkView.manual(false);mhWalkView.sprint(false);activeMoveDirs.length=0;"),
  ("if (!activeMoveDirs.includes(dir)) activeMoveDirs.unshift(dir);", "if (!activeMoveDirs.includes(dir)) activeMoveDirs.unshift(dir);\n        mhWalkView.manual(true);"),
  ("""holdMoveInterval = setInterval(() => {
            if (activeMoveDirs.length === 0 || state.currentTab !== "field" || document.hidden || fieldPaused()) {
              clearInterval(holdMoveInterval);
              holdMoveInterval = null;
              return;
            }
            movePlayer(diorama.direction(activeMoveDirs[0]));
          }, fieldStepMs());""", """const advanceHold=()=>{
            if (activeMoveDirs.length === 0 || state.currentTab !== "field" || document.hidden || fieldPaused()) {
              holdMoveInterval=null;mhWalkView.manual(false);mhWalkView.sprint(false);
              return;
            }
            movePlayer(diorama.direction(activeMoveDirs[0]));
            if(activeMoveDirs.length&&state.currentTab==="field"&&!fieldPaused())holdMoveInterval=setTimeout(advanceHold,fieldStepMs());
            else {holdMoveInterval=null;mhWalkView.manual(false);}
          };
          holdMoveInterval=setTimeout(advanceHold,fieldStepMs());"""),
  ("if (activeMoveDirs.length === 0 && holdMoveInterval) {", "if(activeMoveDirs.length===0)mhWalkView.manual(false);\n        if (activeMoveDirs.length === 0 && holdMoveInterval) {"),
  ("if (state.currentTab === \"field\") {\n          const d = keyToDir[e.key];", """if (state.currentTab === "field") {
          if(e.key==='Shift'){if(!fieldPaused())mhWalkView.sprint(true);return;}
          if(e.key.toLowerCase()==='v'&&window.__field3dActive&&!fieldPaused()){e.preventDefault();if(!e.repeat)mhWalkView.set(!mhWalkView.enabled);return;}
          const d = keyToDir[e.key];"""),
  ('e.key === "z" || e.key === "Z"', 'e.key === "z" || e.key === "Z" || (mhWalkView.active()&&e.key.toLowerCase()==="f")'),
  ('window.addEventListener("keyup", (e) => {\n        const d = keyToDir[e.key];', 'window.addEventListener("keyup", (e) => {\n        if(e.key==="Shift")mhWalkView.sprint(false);\n        const d = keyToDir[e.key];')
 ],
 'mihr3d-engine.js': [
  ('function $(F){if(F==="lens-left"', 'function $(F){if(C.walk&&!te.active&&(F==="zoom-in"||F==="zoom-out")){C.walkDist=yt((C.walkDist||3.6)*(F==="zoom-in"?.8:1.25),1.9,5.8);return}if(F==="lens-left"'),
  ('Nn>0&&(C.distT=yt(C.distT*Nn/Ae,4.2,20),C.close=!0)', 'Nn>0&&Ae>0&&(C.walk?C.walkDist=yt((C.walkDist||3.6)*Nn/Ae,1.9,5.8):(C.distT=yt(C.distT*Nn/Ae,4.2,20),C.close=!0))'),
  ('qt.startsWith("__follower")&&(ui.root.visible=!ve)', 'qt.startsWith("__follower")&&(ui.root.visible=!ve&&!(C.walk&&mhWalkOccludes(ui.root.position,Q)))'),
  ('function at(F,ie,ee,ne){', CAMERA+'\nfunction at(F,ie,ee,ne){'),
  ('C.pitch+=(C.pitchT-C.pitch)*Ae;let J=ee/ne', 'C.pitch+=(C.pitchT-C.pitch)*Ae;if(C.walk&&!te.active&&te.b<.01&&me.e<.01){mhWalkCamera(F,ie,ee,ne);return}let J=ee/ne'),
  ('let ge=t.frame(),Re=ge.zone;ge.zoneKey!==$t&&he(Re,ge.zoneKey);', '''let ge=t.frame(),Re=ge.zone;const mhChanged=ge.zoneKey!==$t;mhChanged&&he(Re,ge.zoneKey);
if(!!ge.walkCamera!==!!C.walk||(mhChanged&&ge.walkCamera)){
 C.walk=!!ge.walkCamera;C.walkBoom=1;C.swoop=0;C.lift=C.liftT=0;
 if(C.walk){te.active=false;te.b=0;C.close=true;C.walkDist=3.6;C.pitch=C.pitchT=.18;C.yawT=({up:0,right:Math.PI/2,down:Math.PI,left:-Math.PI/2})[ge.player.dir]??0;if(mhChanged&&Re.id==="temple_medinet_habu"&&ge.player.z>=8){C.yawT=0;C.pitch=C.pitchT=.055}C.yaw=C.yawT;}
 else{C.pitchT=.56;}
}'''),
  ('if(F.preventDefault(),te.active){', 'if(F.preventDefault(),C.walk&&!te.active){C.walkDist=yt((C.walkDist||3.6)*Math.exp(F.deltaY*.001),1.9,5.8);return}if(te.active){'),
  ('function Ge(F){let ie=["up","right","down","left"],ee=Math.round((C.yawT+.28)/(Math.PI/2));', 'function Ge(F){let ie=["up","right","down","left"],ee=Math.round((C.yawT+(C.walk?0:.28))/(Math.PI/2));'),
  ('Oe&&!Re.arch3d||Re.noCut||C.liftT>0||te.b>.05?0:1', 'C.walk||Oe&&!Re.arch3d||Re.noCut||C.liftT>0||te.b>.05?0:1'),
 ]
}
def adapt_open_world(name, body, restore=False):
    pairs=EDITS.get(name,[])
    if restore: pairs=reversed(pairs)
    for old,new in pairs:
        old,new=old.encode(),new.encode()
        if restore:
            if body.count(new)==0 and body.count(old)==1:continue
            old,new=new,old
        if body.count(old)!=1:
            raise ValueError(f'Open-world edit did not match uniquely: {name}: {old[:100]!r}')
        body=body.replace(old,new,1)
    return body
