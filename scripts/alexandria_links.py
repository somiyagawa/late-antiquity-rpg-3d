"""Use a single field surface for Alexandria without changing the archive."""
from pathlib import Path


def continuity(name, body, restore=False):
    if name != 'game.js':
        return body
    links = Path(__file__).with_suffix('.js').read_text()
    init='    function getCurrentZone() {'
    entry='    function enterZone(zoneId, newX, newY, speakArrival = false) {'
    controls="if (['lens-zoom','lens-landmark','lens-reset','lens-style'].includes(action)) mhWalkView.set(false);"
    edits=[
        ("return {active,tick,set,objective(id,point)", "return {active,tick,set,resume(){if(overview){set(true,false);overview=false}},objective(id,point)"),
        ("scale=Math.max(width/(GRID_W*TILE),height/(GRID_H*TILE));", "scale=Math.max(width/(GRID_W*TILE),height/(GRID_H*TILE),state.zoneId==='alexandria_polis'?Math.min(.76,Math.max(.34,width/1800)):0);"),
        ("      drawCachedFieldPlan(ctx,zone);", "      if(zone.id==='alexandria_polis')mhCityLinks.plan(ctx,zone,camera,TILE);else drawCachedFieldPlan(ctx,zone);"),
        ("for(let y=0;y<GRID_H;y++)for(let x=0;x<GRID_W;x++){\n        const ch=zone.grid[y][x];if(!'^v<>'.includes(ch))continue;", "if(zone.id!=='alexandria_polis')for(let y=0;y<GRID_H;y++)for(let x=0;x<GRID_W;x++){\n        const ch=zone.grid[y][x];if(!'^v<>'.includes(ch))continue;"),
        ("button.setAttribute('aria-label',zone.isDistrictRoom?", "button.setAttribute('aria-label',zone.id==='alexandria_polis'?'街の出口と行き先を選ぶ':zone.isDistrictRoom?"),
        ('const exit=zone.exits[direction],target=exit&&resolveGameZone(exit.target);if(!target)continue;', 'const exit=mhCityLinks.exits(zone)[direction],target=exit&&resolveGameZone(exit.target);if(!target)continue;'),
        ('const exit=getCurrentZone().exits[direction];if(!exit||!resolveGameZone(exit.target))return;', 'const exit=mhCityLinks.exits(getCurrentZone())[direction];if(!exit||!resolveGameZone(exit.target))return;'),
        ('''if(action==="open-exit-menu"){if(getCurrentZone().indoor)travelThroughExit('down',state.zoneId);else if(getCurrentZone().isDistrict)travelThroughExit('down',state.zoneId);else openTravelMenu();return;}''',
         '''if(action==="open-exit-menu"){mhCityLinks.returnFromField();return;}'''),
        ('  b.appendChild(side);b.appendChild(destination);wrap.appendChild(b);\n }',
         '  b.appendChild(side);b.appendChild(destination);wrap.appendChild(b);\n }\n mhCityLinks.doorChoices(zone,wrap);'),
        ('if(zone.renderScale&&zone.spawn&&!isBlockedTile(zone,zone.spawn.x,zone.spawn.y))return {x:zone.spawn.x,y:zone.spawn.y};',
         '''if(zone.renderScale||zone.trueScale){
        const parent=resolveGameZone(zone.parentZone||zone.parentCity);
        const p=zone.spawn||parent?.districtDoors?.find(d=>d.target===zone.id&&d.spawn)?.spawn;
        if(p&&!isBlockedTile(zone,p.x,p.y)&&!gateDestination(zone,p.x,p.y))return {x:p.x,y:p.y};
      }'''),
        ('''      return { x: 4, y: 5 };
    }

    function drawHd2dSprite''',
         '''      // A large map may have only water or masonry near the old 16x11 origin.
      for(let y=0;y<GRID_H;y++)for(let x=0;x<GRID_W;x++){
        if(!isBlockedTile(zone,x,y)&&!gateDestination(zone,x,y))return {x,y};
      }
      throw new Error('No walkable spawn: '+zone.id);
    }

    function drawHd2dSprite'''),
        (init,links+'\n'+init),
        ('if (!mhGridDepth) mhGridFor(z);\n      return z;', 'if (!mhGridDepth) mhGridFor(z);\n      return mhCityLinks.field(z);'),
        (entry,entry+"""
      mhWalkView.resume();
      const streetEntry=mhCityLinks.arrival(zoneId,state.zoneId);
      if(streetEntry){
        if(!state.visitedZones.includes(zoneId))state.visitedZones.push(zoneId);
        zoneId=streetEntry.zoneId;newX=streetEntry.x;newY=streetEntry.y;
      }"""),
        ('function set(next) {\n    enabled=!!next;', 'let overview=false;\n  function set(next,remember=true) {\n    overview=!remember&&(enabled||overview);enabled=!!next;'),
        ("try {localStorage.setItem('mihr3d.walkView',enabled?", "if(remember)try {localStorage.setItem('mihr3d.walkView',enabled?"),
        (controls,"""if(action==='lens-reset')mhWalkView.set(true);
    if(action==='lens-zoom'||action==='lens-landmark')mhWalkView.set(false,false);"""),
        ("let engine = null, mode = '', walkTarget = null, lastZoneId = '';","let engine = null, mode = '', walkTarget = null, lastZoneId = '', failedField = '';"),
        ("if (mode === 'legacy') { window.__field3dActive = false; return legacyDiorama.render(); }","""if (mode==='legacy'&&failedField&&failedField!==state.zoneId){
      failedField='';mode='';lastStyle='';
    }
    if (mode === 'legacy') { window.__field3dActive = false; return legacyDiorama.render(); }"""),
        ("engine = null; mode = 'legacy'; window.__field3dActive = false; lastStyle = '';", "engine = null; mode = 'legacy'; failedField=state.zoneId; window.__field3dActive = false; lastStyle = '';"),
        ("if(button){button.textContent=zone.isDistrictRoom?'地区へ戻る'", "if(button){button.textContent=zone.id==='alexandria_polis'?'街を出る':zone.isDistrictRoom?'地区へ戻る'"),
    ]
    for a,b in reversed(edits) if restore else edits:
        old,new=(b,a) if restore else (a,b)
        if body.count(old.encode())!=1:
            raise ValueError((name,old[:72],body.count(old.encode())))
        body=body.replace(old.encode(),new.encode())
    return body
