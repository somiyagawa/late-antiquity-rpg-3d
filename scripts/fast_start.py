"""Reversible hosted-only changes that shorten the first load."""
from pathlib import Path

GAME = Path(__file__).with_suffix('.js').read_text(encoding='utf-8')
LOOP = '    function startOverworldLoop() {'

COMPILE = """// Submit the first city's shaders together and let the driver finish them off
// the main thread. Later places reuse the same programs.
const mhBoot={asked:false,wait:false,until:0,drawn:false,late:false,from:0,made:0,mesh:null,pose:null};
function mhCompiling(){
  if(!mhBoot.asked){
    mhBoot.asked=true;r.debug.checkShaderErrors=false;
    if(r.extensions.has('KHR_parallel_shader_compile')&&q.inputBuffer)try{
      const previous=r.getRenderTarget();
      r.setRenderTarget(q.inputBuffer);
      const done=r.compileAsync(a,o);
      r.setRenderTarget(previous);
      mhBoot.wait=true;mhBoot.until=performance.now()+15000;
      done.then(()=>{mhBoot.wait=false},()=>{mhBoot.wait=false});
    }catch(e){mhBoot.wait=false}
  }
  return mhBoot.wait&&performance.now()<mhBoot.until;
}
// People are modelled a few at a time. The nearest of the crowd come first.
function mhLater(id){
  if(Ct.has(id))return false;
  // Always add a few, or a slow machine would never fill the street.
  if(mhBoot.made<3||performance.now()-mhBoot.from<12){mhBoot.made++;return false}
  return mhBoot.late=true;
}
"""

EDITS = {
    'game.js': [
        (LOOP, GAME + LOOP),
        ('        renderFieldSidebars();\n        drawOverworld();\n      } else if (tab === "battle")',
         '        renderFieldSidebars();\n        if(!mhStart.cover()&&mhStart.done)drawOverworld();\n      } else if (tab === "battle")'),
        ('{lastFrame=performance.now();drawOverworld();}', '{lastFrame=performance.now();if(mhStart.tick())drawOverworld();}'),
        ('        onLook: () => mhMove.touched(),', '        onLook: () => mhMove.touched(),\n        hidden: () => mhStart.hidden,'),
        ('  return { look: (x, y) =>', "  return { settled: () => mode === 'legacy' || state.fieldStyle === 'painted' || !!engine?.settled?.(), pending: () => !!engine?.pending?.(), look: (x, y) =>"),
    ],
    'mihr3d-engine.js': [
        ('function pickFieldPainting(clientX, clientY) {', COMPILE + 'function pickFieldPainting(clientX, clientY) {'),
        ('let gt=tt("__player",ge.player.key||"adda",null,Q.x,Q.z);', 'mhBoot.from=performance.now();mhBoot.late=false;mhBoot.made=0;let gt=tt("__player",ge.player.key||"adda",null,Q.x,Q.z);'),
        ('for(let ve of ge.npcs){let it=tt("npc:"', 'for(let ve of ge.npcs){if(mhLater("npc:"+ve.id))continue;let it=tt("npc:"'),
        ('let it=tt("crowd:"+p.id', 'if(mhLater("crowd:"+p.id))continue;let it=tt("crowd:"+p.id'),
        ("if(Te&&(Te.enabled=!(C.walk&&It?.id==='alexandria_polis')", "if(!mhBoot.drawn&&mhCompiling()||mhBoot.drawn&&t.hidden?.())return!0;mhBoot.drawn=true;if(Te&&(Te.enabled=!(C.walk&&It?.id==='alexandria_polis')"),
        # First city only: geometry, scene, people and shaders on separate frames.
        ('function Zc(){if(D||N)return!1;', 'function Zc(){if(D||N)return!1;if(mhBoot.wait&&!mhBoot.drawn&&!ri&&performance.now()<mhBoot.until)return!0;'),
        ('mhChanged&&he(Re,ge.zoneKey);', '''if(!mhBoot.drawn){
 // The saved camera is handed over once. Keep it until the scene exists.
 if(ge.pose)mhBoot.pose=ge.pose;else if(mhChanged)ge.pose=mhBoot.pose;
 if(mhChanged&&mhBoot.mesh?.[0]!==Re.id){
   mhBoot.mesh=[Re.id,S0(Re.renderGrid?{...Re,grid:Re.renderGrid,renderGrid:null,furniture:[],landmarks:[],npcs:[],districtDoors:[],specialDoors:[],__rs:Re.renderScale||1,__src:Re}:Re)];
   return!0;
 }
}
mhChanged&&he(Re,ge.zoneKey);'''),
        ('J=S0(FR);if(F.id===', 'J=mhBoot.mesh?.[0]===F.id?mhBoot.mesh[1]:S0(FR);mhBoot.mesh=null;if(F.id==='),
        (" let Oe=(!!Re.indoor||Re.id==='w_tuna_galleries')&&!Re.openAir", " if(mhChanged&&!mhBoot.drawn)return!0;\n let Oe=(!!Re.indoor||Re.id==='w_tuna_galleries')&&!Re.openAir"),
        ('yaw:()=>C.yaw,look:mhLook,', 'settled:()=>mhBoot.drawn,pending:()=>mhBoot.late,yaw:()=>C.yaw,look:mhLook,'),
    ],
    'monument-sites.js': [
        # The same flood fill on numbers instead of strings.
        ("""          const blk = new Set([...z.furniture, ...z.npcs].map(f => f.x + ',' + f.y)); if (extra) blk.add(extra);
          const seen = new Set([seed.join(',')]), q = [seed];
          for (let i = 0; i < q.length; i++) for (const [a, b] of nb) {
            const X = q[i][0] + a, Y = q[i][1] + b, k = X + ',' + Y;
            if (!seen.has(k) && walk(rows, X, Y) && !blk.has(k)) { seen.add(k); q.push([X, Y]); }
          }
          return seen;
""", """          const at = k => { const [x, y] = k.split(','); return +x >= 0 && +x < W && +y >= 0 && +y < H ? +y * W + +x : -1; };
          const shut = new Uint8Array(W * H), seen = new Uint8Array(W * H), q = new Int32Array(W * H);
          for (const f of [...z.furniture, ...z.npcs]) if (f.x >= 0 && f.x < W && f.y >= 0 && f.y < H) shut[f.y * W + f.x] = 1;
          if (extra) { const k = at(extra); if (k >= 0) shut[k] = 1; }
          let size = 1; q[0] = seed[1] * W + seed[0]; seen[q[0]] = 1;
          for (let i = 0; i < size; i++) {
            const c = q[i], x = c % W, y = (c - x) / W;
            for (const [a, b] of nb) {
              const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
              const k = Y * W + X;
              if (!seen[k] && !shut[k] && walk(rows, X, Y)) { seen[k] = 1; q[size++] = k; }
            }
          }
          return {size, has: k => { const c = at(k); return c >= 0 && seen[c] === 1; }};
"""),
    ],
    'people-portraits.js': [
        # Two 3 MB sheets were fetched before the title. Use small copies, later.
        ('    entry.image.src=entry.src;\n', "    entry.load=()=>{if(entry.asked)return;entry.asked=true;entry.image.src=entry.src.replace(/illustrations\\/([0-9a-f]{8})[0-9a-f]+\\.png$/,'portraits/$1.webp')};\n"),
        ('    if(!entry?.ready||!role||!canvas)return originalDraw', '    if(role)entry?.load();\n    if(!entry?.ready||!role||!canvas)return originalDraw'),
        ('window.PEOPLE_PORTRAITS=Object.freeze({', 'window.PEOPLE_PORTRAITS=Object.freeze({prefetch(){for(const entry of atlases)entry.load()},'),
    ],
}


def fast_start(name, body, restore=False):
    pairs = EDITS.get(name, [])
    for old, new in reversed(pairs) if restore else pairs:
        old, new = old.encode(), new.encode()
        if restore:
            if body.count(new) == 0 and body.count(old) == 1:
                continue
            old, new = new, old
        if body.count(old) != 1:
            raise ValueError(f'Fast-start edit did not match uniquely: {name}: {old[:110]!r} ({body.count(old)})')
        body = body.replace(old, new, 1)
    return body
