"""Layer continuing play on top of the hosted field and existing save slot."""
from pathlib import Path


def persistent(name, body, restore=False):
    if name == 'game.js':
        src = Path(__file__).with_suffix('.js').read_text()
        hook = 'const mhWalkView = (() => {'
        edits = [
            ("battleFrameData, info: () => engine ?", "battleFrameData, retire(){const old=engine;engine=null;try{old?.dispose()}catch{}}, info: () => engine ?"),
            ("window.addEventListener('pagehide',()=>{haltNavigation();saveState();});",
             "window.addEventListener('pagehide',e=>{haltNavigation();saveState();if(!e.persisted)diorama.retire()});"),
            (hook,src+'\n'+hook),
            ('get enabled(){return enabled},get running()', 'get enabled(){return enabled},get preference(){return enabled||overview},get running()'),
            ('const street=mhAlex.step(zone,engine.yaw());', 'const pose=mhPersist.takePose(zone.id),street=mhAlex.step(zone,pose?.yaw??engine.yaw());'),
            ('zone, street, zoneKey: fieldZoneKey(zone),', 'zone, street, pose, zoneKey: fieldZoneKey(zone),'),
            ('const ok = engine.render(); sync(); mhWalkView.tick', 'const ok = engine.render(); sync(); mhPersist.tick(engine.walkPose?.()); mhWalkView.tick'),
            ('      prepareInteriorTransition(target);\n      state.zoneId = zoneId;', '      mhPersist.travel(zoneId);\n      prepareInteriorTransition(target);\n      state.zoneId = zoneId;'),
            ('const copy={...state,schemaVersion:SAVE_SCHEMA,', 'const copy={...state,persistentPlay:mhPersist.snapshot(),schemaVersion:SAVE_SCHEMA,'),
            ('st.battle=raw.schemaVersion===SAVE_SCHEMA?', 'st.persistentPlay=mhPersist.clean(raw.persistentPlay,st.zoneId);\n st.battle=raw.schemaVersion===SAVE_SCHEMA?'),
            ('const raw=JSON.parse(text);normaliseSave(raw);delete raw.userGeminiKey;', 'const raw=JSON.parse(text),w=GRID_W,h=GRID_H;try{normaliseSave(raw)}finally{GRID_W=w;GRID_H=h}delete raw.userGeminiKey;'),
            ('pendingImport=normaliseSave(raw);', 'try{pendingImport=normaliseSave(raw)}finally{mhGridFor(getCurrentZone())}'),
            ('state=pendingImport;pendingImport=null;', 'state=pendingImport;pendingImport=null;mhPersist.adopt();'),
            ('          state = createInitialState();\n          saveState();', '          state = createInitialState();\n          mhPersist.adopt();saveState();'),
            ('      const resumeAtBoot=!!state.battle;', '''      mhPersist.adopt();
      const resumeAtBoot=!!state.battle&&state.currentTab==="battle", continuePlay=mhPersist.auto();'''),
            ('      opening.init();\n      startController();', '''      opening.init();
      mhPersist.init();
      if(continuePlay)opening.finish();
      startController();'''),
            ('          opening.showCover();\n        } else if (action === "switch-tab")', '          opening.showCover();mhPersist.title(true);\n        } else if (action === "switch-tab")'),
            ('function enterJourneyNow(){','function enterJourneyNow(){\n      mhPersist.title(false);')
        ]
    elif name == 'mihr3d-engine.js':
        edits = [
          ('yaw:()=>C.yaw,probe:', '''yaw:()=>C.yaw,walkPose:()=>C.walk&&!te.active&&!ri&&me.e<.01?{
            zone:It?.id,yaw:Math.atan2(Math.sin(C.yawT),Math.cos(C.yawT)),pitch:yt(C.pitchT,.04,.63),distance:yt(C.walkDist||3.6,1.9,5.8)
          }:null,probe:'''),
          ('}C.cart=!!ge.street?.cart;', '''}
 if(C.walk&&ge.pose&&ge.pose.zone===Re.id){
   C.yaw=C.yawT=ge.pose.yaw;C.pitch=C.pitchT=ge.pose.pitch;C.walkDist=ge.pose.distance;C.walkBoom=1;
 }
 C.cart=!!ge.street?.cart;''')
        ]
    else:
        return body
    for a,b in reversed(edits) if restore else edits:
        old,new=(b,a) if restore else (a,b)
        if body.count(old.encode())!=1:
            raise ValueError((name,old[:82],body.count(old.encode())))
        body=body.replace(old.encode(),new.encode(),1)
    return body
