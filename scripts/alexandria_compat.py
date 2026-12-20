"""Keep the street map visible in both legacy rendering paths."""
from pathlib import Path


def compat(name, body, restore=False):
    if name != 'game.js':
        return body
    src = Path(__file__).with_name('alexandria_compat.js').read_text()
    edits = []

    def before(anchor, snippet):
        edits.append((anchor, snippet + anchor))

    before("    const originX=x,originZ=z,startVertex=triangles.length;", """    if(getCurrentZone().id==='alexandria_polis'&&rendererMode==='software'){
      // The software path has no shadow map. Anchor each pair of sandals to the paving.
      for(const [offset,r,y,c] of [[.071,.184,.007,'#a68e6f'],[0,.088,.008,'#75614f']]){
        const point=a=>[x+offset+r*Math.cos(a),y,z+offset+r*.68*Math.sin(a)];
        for(let i=0;i<10;i++)face([x+offset,y,z+offset],point((i+1)*Math.PI/5),point(i*Math.PI/5),c);
      }
    }
""")
    before('  function update(){\n    const zone=getCurrentZone(),t=performance.now();', src)
    edits.append(('    if(zoneKey!==groundKey){buildGround(zone);zoneKey=groundKey;}',
                  """    const polis=zone.id==='alexandria_polis';
    if(!polis&&zoneKey!==groundKey){buildGround(zone);zoneKey=groundKey;}"""))
    before("    if(follow&&zone.templeModel){", """    if(polis){
      // Both lens positions follow the actual city, not the 16 x 11 room centre.
      newX=visualPlayer.x;newZ=visualPlayer.y;
      scale=Math.max(scale,w/28,h/17);
      if(Math.hypot(lastFocusX-newX,lastFocusZ-newZ)>5){lastFocusX=newX;lastFocusZ=newZ;}
    }
""")
    before("    if(zone.id==='palmyra')cy+=follow?1.50:1.15;", """    if(polis){
      cy=.20;
      polisGround(zone,groundKey);
    }
""")
    before("      if(n.role==='chest'){box(n.x,.02,n.y,.4,.22,.28,'#8b5337');for", """      if(polis&&(Math.abs(n.x-cx)>polisRadius||Math.abs(n.y-cz)>polisRadius))continue;
""")
    before("      if(smallScreen)r=Math.max(r,10);const p=project(x,z,y);", """      if(polis){
        if(Math.abs(x-cx)>polisRadius||Math.abs(z-cz)>polisRadius)return;
        y*=zone.fieldFigureScale;
      }
""")
    before("for(let z=0;z<GRID_H;z++)for(let x=0;x<GRID_W;x++)if('^<>v'.includes(zone.grid[z][x]))marker", "if(!polis)")
    edits.append(('project(visualPlayer.x,visualPlayer.y,1.09+Math.sin(t*.003)*.035)', 'project(visualPlayer.x,visualPlayer.y,(polis ? .48 : 1.09)+Math.sin(t*.003)*.035)'))
    for a, b in (reversed(edits) if restore else edits):
        old, new = (b, a) if restore else (a, b)
        if restore and old.encode() not in body and new.encode() in body:
            continue
        if body.count(old.encode()) != 1:
            raise ValueError((name, old[:105], body.count(old.encode())))
        body = body.replace(old.encode(), new.encode())
    return body
