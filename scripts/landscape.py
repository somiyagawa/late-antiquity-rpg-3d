"""Reversible presentation layer for the hosted field engine.
The immutable standalone digest still covers the complete archival release.
"""
from pathlib import Path

ANCHOR = b'function mhKaranisSite(i, t) {'
START = b'/* landscape-3c:begin */\n'
END = b'/* landscape-3c:end */\n'
CHANGES = (
    ('window.Mihr3D={appendPetraFacade,', 'window.Mihr3D={createLandscape:mhLandscapeView,appendPetraFacade,'),
    ("""    i.box(gx + dx, t, gz + dz, w, d, l(3.2), mud2, U.brick, mud);
    const n = Math.round(Math.max(w, d) / l(2.6));
    for (let k = 0; k < n; k++) { const along = w > d, px = along ? gx + dx - w / 2 + (k + .5) * w / n : gx + dx, pz = along ? gz + dz : gz + dz - d / 2 + (k + .5) * d / n;
      i.cylinder(px, t + l(3.2), pz, l(1.15), l(.3), l(1.1), 8, mud, 0, U.brick); }""",
     """    mhGranaryRange(i, gx + dx, t - .3 + l(1) - .008, gz + dz, w, d, Math.sign(dx));"""),
    ('mhQuffa(i, x, t, z, d);', 'mhBasketBoat(i, x, t, z, d);'),
    ('"mh-monument-4"', '"mh-monument-5"'),
    ("""    const hx = [-2, 7.5, 15.5, 22][c], hz = -4 - r * 6, h = l(6 + ((r * 3 + c) % 3) * 2.5);
    i.box(hx, t, hz, l(9), l(9), h, (r + c) % 2 ? mud : mud2, U.brick, mud);
    Fh(i, hx, t + .01, hz + l(4.52), l(1.2), l(2), dark);
    if ((r + c) % 3 === 0) { i.cylinder(hx + l(2), t + h, hz, l(1.6), l(1.2), l(2.6), 10, Ee('#c2a47c'), 0, U.brick); } // dovecote""",
     """    mhKaranisHome(i, [-2, 7.5, 15.5, 22][c], t - .3 + l(1) - .008, -4 - r * 6, r, c);"""),
    ("""  const brick = Ee('#b5946d'), brick2 = Ee('#9c7d59'), wood = Ee('#6e4e30'), reed = Ee('#5c6f3e');
  mhRiver(i, t, x0, x0 + W, -120, 130);""",
     """  const brick = Ee('#b5946d'), brick2 = Ee('#9c7d59'), wood = Ee('#6e4e30');
  mhTigrisShore(i, t, x0, W);"""),
    ("""  // Sturdy timber landing jetty projecting into the Tigris
  i.box(x0 + 2.4, t + l(.12), 5.0, 5.2, 2.4, l(.22), wood, U.ashlar);
  for (const px of [x0 + .6, x0 + 2.4, x0 + 4.4]) for (const pz of [4.0, 6.0]) i.cylinder(px, t - l(1.8), pz, l(.18), l(.16), l(2.15), 6, wood, 0, U.ashlar);
  // Riverbank reed clusters along shallow water edge
  for (let rz = -14; rz <= 22; rz += 2.2) {
    if (Math.abs(rz - 5) < 2.2) continue;
    const j = Jt(rz, 3);
    i.cylinder(x0 + .45 + j * .6, t - l(.4), rz, l(.35), l(.12), l(1.6 + j * .8), 6, reed, rz, U.rubble);
  }""",
     """  // The pier and bank vegetation are part of mhTigrisShore."""),
    ("""  const far = x0 + W + 2, bank = Ee('#b49e7c');
  i.box(far + 20, t - .05, 5, 40, 250, l(1.5), bank, U.rubble);
  for (let k = 0; k < 24; k++) { const j = Jt(k, 4), px = far + 3 + j * 25, pz = -110 + k * 10;
    i.cylinder(px, t, pz, l(.28), l(.22), l(11 + j * 4), 6, Ee('#6b5236'), 0, U.ashlar); i.cylinder(px, t + l(10 + j * 4), pz, l(3.4), l(.3), l(2.4), 9, Ee('#5f6d3d'), j, U.rubble); }""",
     """  // The palm stands are batched with the banks."""),
    ("""        } else if (kind == 7) { mhR = .45; } // bronze""",
     """        } else if (kind == 11) { // worn mud render over shallow curved brick courses
          vec2 bed = uv;
          bed.y += .076 * cos(uv.x * .69) + .013 * mh_noise(uv * 1.42);
          ms = mhMasonry(bed, .113, .332, .014, 4.);
          float grain = mh_noise(uv * 16.6);
          float plaster = smoothstep(.34, .68, mh_fbm(uv * .68) + .065 * grain);
          float joint = ms.x * (1. - .92 * plaster);
          diffuseColor.rgb *= (.82 + .21 * plaster + .13 * grain + ms.y * .13) * (1. - joint * .42);
          mhH = mix(ms.z * .53, .3 * grain, plaster) + .15 * grain;
          mhR = .99; mhB = .019;
        } else if (kind == 12) { // timber. Align the grain with jetty planks on top faces.
          vec2 board = abs(Nw.y) > .78 ? P.xz : uv;
          float streak = mh_noise(vec2(board.x * 25. + mh_noise(board * 3.), board.y * 1.75));
          diffuseColor.rgb *= .76 + .44 * streak;
          mhH = streak; mhR = .92; mhB = .006;
        } else if (kind == 7) { mhR = .45; } // bronze"""),
)


# The earliest hosted layer predates this edit. Accept its exact original
# yard during reverse builds, but still reject partly changed sources.
VEH_YARD = ("""  const mud = Ee('#a08866'), mud2 = Ee('#8e7757'), ruin = Ee('#b49e7c');
  for (let k = 0; k < 9; k++) { const j = Jt(k, 3); // inside the wall: open ground with wells, ovens and a few houses
    const hx = -4 + k * 2.6, hz = -16 - j * 10;
    if (k % 3 === 0) i.box(hx, t, hz, l(10), l(10), l(3.5 + j * 2), k % 2 ? mud : mud2, U.brick, mud);
    else { i.cylinder(hx, t, hz, l(1.1), l(1.1), l(.7), 10, mud2, 0, U.brick); i.cylinder(hx + l(3), t, hz + l(2), l(.9), l(.5), l(1.3), 8, Ee('#8a5a3c'), 0, U.brick); }
  }""",
            """  const ruin = Ee('#b49e7c');
  mhVehYards(i,t);""")


# Preserve the exact input of older releases for restore.
SELEUCIA = (
    ("""    i.box(x + ca * ht, t + h - l(.55), z + sa2 * ht, l(.55), seg * .94, l(.45), trim, U.brick);""",
     """    // Follow the tangent of each curtain. Axis-aligned strips projected into the air.
    const band = qi(seg * .94, l(.55)).map(([u,v]) => [-sa2*u + ca*v, ca*u + sa2*v]);
    i.ring(x + ca * ht, t + h - l(.55), z + sa2 * ht, band, band, l(.45), trim, {mat: U.brick});"""),
    ("""// its south-western quarter still open ground with wells and ovens in this period. Seleucia, abandoned around
// AD 200: a ruined grid city of about 550 ha with the theatre mound of Tell 'Umar (94 x 79 m, 13 m high).""",
     """// its south-western quarter still open ground with wells and ovens in this period.
// Seleucia: gradual decay around the northern agora. See docs/landscape-3c.md."""),
    ("""  // Seleucia: the grid of streets with ruined blocks, roofless and half buried
  for (let a = 0; a < 6; a++) for (let b = 0; b < 4; b++) {
    const bx = -10 - a * l(80), bz = -4 + b * l(40), j = Jt(a * 7 + b, 9);
    for (const [dx, dz, w, d] of [[0, -l(15), l(70), l(1.2)], [0, l(15), l(70), l(1.2)], [-l(35), 0, l(1.2), l(30)], [l(35), 0, l(1.2), l(30)]])
      if (Jt(a + b * 3 + dx, 5) > .25) i.box(bx + dx, t - .05, bz + dz, w, d, l(.6 + j * 1.8), ruin, U.rubble);
  }
  // Tell 'Umar: the theatre mound, its cavea open to the east
  const ux = -44, uz = 4;
  i.frustum(ux, t - .05, uz, l(94), l(79), l(40), l(30), l(13), Ee('#b9a17b'), U.rubble, Ee('#c2aa83'), U.rubble);
  for (let r = 0; r < 8; r++) for (let a = 0; a < 10; a++) { const a0 = -Math.PI / 2 + Math.PI * a / 10, a1 = -Math.PI / 2 + Math.PI * (a + 1) / 10, rad = l(10 + r * 2.5), y = t + l(2 + r * 1.3);
    i.quad([ux + Math.cos(a0) * rad, y, uz + Math.sin(a0) * rad], [ux + Math.cos(a1) * rad, y, uz + Math.sin(a1) * rad], [ux + Math.cos(a1) * (rad + l(2.5)), y + l(.05), uz + Math.sin(a1) * (rad + l(2.5))], [ux + Math.cos(a0) * (rad + l(2.5)), y + l(.05), uz + Math.sin(a0) * (rad + l(2.5))], Ee('#cbb48e'), [ux, y - 5, uz], U.rubble); }""",
     """  mhSeleuciaRuins(i,t,ruin);"""),
)


HATRA = (
    """  mhArchWall(i, mc, y, l(-15), 82.1, H, 30, main, st, U.ashlar, st2);
  mhArchWall(i, nc, y, l(-11), 30.5, H2, 22, north, st, U.ashlar, st2);
  for (const [off, span, sp] of main) {                                                                // the back walls of the halls
    const deep = span > 10 ? 28.5 : 11;
    i.box(mc + l(off), y, l(-deep), l(span) + .05, l(1.5), l(sp + span / 2), shade, U.ashlar);
    if (span > 10) Fh(i, mc + l(off), y + .01, l(-deep + .76), l(2.6), l(5.2), dark);
    mhArchRim(i, mc + l(off), y, l(.12), span, sp, lite, span > 10 ? .62 : .4);
    if (span < 10) { mhArchPatch(i, mc + l(off), y, l(.03), 3.4, H * .46, H * .56, dark); mhArchRim(i, mc + l(off), y, l(.1), 3.4, H * .56, lite, .32); }
  }
  for (const [off, span, sp] of north) { i.box(nc + l(off), y, l(-20), l(span) + .05, l(1.5), l(sp + span / 2), shade, U.ashlar); mhArchRim(i, nc + l(off), y, l(.12), span, sp, lite, .5); }""",
    """  mhHatraVaults(i, mc, y, 82.1, H, 30, main, st, st2, lite, shade, dark);
  mhHatraVaults(i, nc, y, 30.5, H2, 22, north, st, st2, lite, shade, dark);"""
)


# The eastern apron starts at x=25; even the nine-tile terrain blend
# ends outside the last playable column (x=15). No beacon or new gate.
NISIBIS = (
    '/*mh-landmarks2*/e==="w_hatra"',
    '/*mh-landmarks2*/e==="w_nisibis"&&c({build:mhNisibisBank,x:52,z:5,ground:!0,'
    'foot:[27,86],footY:-.09});e==="w_hatra"',
)


# Keep the old river rows, bridge and both road exits. The eastern blend
# starts at x=16. The short south edge leaves the engine's channel open.
EDESSA = (
    'n.unshift(n.pop()));e==="w_jebel_barkal"',
    'n.unshift(n.pop()));e==="w_edessa"&&c({build:mhEdessaShops,x:36,z:-4,ground:!0,'
    'foot:[11,5.5],footY:-.04});e==="w_jebel_barkal"',
)


# The field has two water columns split by the existing east-west path.
# Flatten the remote banks only, never the board or the playable crossing.
ZEUGMA = (
    'n.unshift(n.pop()));e==="w_pergamon"',
    'n.unshift(n.pop()));e==="w_road_zeugma"&&('
    'c({build:mhZeugmaSpan,x:9.5,z:5,ground:!0}),'
    'c({build:mhZeugmaWest,x:-34,z:5,ground:!0,foot:[23,35],footY:-.05}),'
    'c({build:mhZeugmaEast,x:51,z:5,ground:!0,foot:[21,35],footY:-.05}));'
    'e==="w_pergamon"',
)


ALEXANDRIA = (
    'templeStoneCarver});if(i.id==="edfu_court")',
    'templeStoneCarver});if(i.id==="alexandria_polis")mhCanopicField(e,i);if(i.id==="edfu_court")',
)


# No new terrain masks, walkable tiles, picks or collision primitives.
SYENE = (
    ('e==="elephantine"&&(r.push({kind:"west",x0:-300,',
     'e==="elephantine_q_syene"&&c({build:mhSyeneBank,x:1,z:5,ground:!0});'
     'e==="elephantine"&&(r.push({kind:"west",x0: -300,'),
    ('d.monPrims=[];let Ct=kh(G,(se,me)=>de(se,me));',
     'd.monPrims=[];if(e.id==="elephantine_q_syene"&&Number.isFinite(v))'
     'for(const item of G.items)if(item.build===mhSyeneBank)item.fixedY=v;'
     'let Ct=kh(G,(se,me)=>de(se,me));'),
)

# Optional field meter. Count the completed composite, not individual passes.
FIELD_METER = (
    ('r.setClearColor(723207,1);let a=new Gn,o=new Ai(34,1,.08,1600)',
     'r.setClearColor(723207,1);const fieldMeter=mhFieldMeter(i);let a=new Gn,o=new Ai(34,1,.08,1600)'),
    ('q.render(ee),K.resize(ne,Ae,Math.min(2,devicePixelRatio||1))',
     'q.render(ee),fieldMeter?.frame(),K.resize(ne,Ae,Math.min(2,devicePixelRatio||1))'),
    ('F.dispose()),r.dispose(),ce.remove()}return{render:Zc,',
     'F.dispose()),fieldMeter?.dispose(),r.dispose(),ce.remove()}return{render:Zc,'),
)

# Keep the original rig and gait for all other actors, including Addā.
ALEX_PEOPLE = (
    ("  if (props.includes('sack')) { const b = bn();",
     "  if (spec.alexWalk?.porter) addBn(torso,mhShoulderSack(bn(),shX,spec.seed));\n"
     "  else if (props.includes('sack')) { const b = bn();"),
    ('/*mh-bearing-spec-end*/J=new Vc(Me,',
     '/*mh-bearing-spec-end*/if(It?.id==="alexandria_polis"&&typeof F==="string"&&F.startsWith("crowd:"))mhAlexPedestrian(Me,ee);J=new Vc(Me,'),
    ('o.head.rotation.x=this.look.y+.04*c}setFlash(',
     'o.head.rotation.x=this.look.y+.04*c;if(this.spec.alexWalk)mhAlexPose(this,s,t)}setFlash('),
    ('    mhSheet(U, TL.grid, {axis: TL.axis, color: tr ? trousers : skin});',
     '    if(!spec.alexWalk)mhSheet(U,TL.grid,{axis: TL.axis, color: tr ? trousers : skin});'),
    ('      if (boots && t < -.13) return bootC;',
     "      if(spec.alexWalk && t >= (len==='ankle'?-.17:len==='mid'?-.11:-.032))return null;\n"
     "      if(boots && t < -.13)return bootC;"),
    ("      const armOut = shX + (f ? .024 : .028) * bw * (st === 'cape' ? 1.95 : 1.3);",
     "      const armOut=shX+(f?.024:.028)*bw*(st==='cape'?1.95:spec.alexWalk&&st==='palla'?2.05:1.3);"),
    ("    if (hasHair && hs === 'bun') {",
     "    if (hasHair && hs === 'bun' && !(spec.alexWalk && spec.head==='veil')) {"),
    ("        const w = (st === 'shawl' ? .3 : .34) - .16 * mhStep(.12, .2, t); return [w, 2 * Math.PI - w];",
     "        const w = (st === 'shawl' ? .3 : .34) - .16 * mhStep(.12, .2, t);\n"
     "        const open=spec.alexWalk&&st==='palla'?mhStep(.275,.08,t):0;\n"
     "        return [w+open*(spec.alexWalk?.load?1.55:1.25),2*Math.PI-w-open*1.26];"),
    ('    // the foot, in its sandal, shoe or boot',
     '    if(spec.alexWalk?.ankles)Lw.footStart=Lw.p.length; // pivot after the shin'),
    ('    toMesh(hp, legU[k]); toMesh(kn, legL[k]);',
     '    toMesh(hp, legU[k]); mhAlexLowerLeg(legL[k],kn,toMesh);'),
    ('  toMesh(torso, parts.torso); toMesh(skirt, parts.skirt);',
     '  if(spec.alexWalk)mhAlexDrape(parts,spec); toMesh(torso,parts.torso); toMesh(skirt,parts.skirt);'),
    ("      if (q.includes('basket')) b.add(En([[0, 0], [.06, .004]",
     "      if (spec.alexWalk?.load) mhAlexLoad(el,bn(),spec.alexWalk.load,addBn);\n"
     "      else if(q.includes('basket')) b.add(En([[0, 0], [.06, .004]"),
    ("      if (q.includes('jar')) b.add(En([[0, -.05]",
     "      if (!spec.alexWalk?.load && q.includes('jar')) b.add(En([[0, -.05]"),
)


# The existing sailor carries his pole even outside the conversation.
# No other figure, NPC descriptor, collision volume or dialogue line changes.
PAMOUN = (
    ('function mhBearingSpec(c, zone, npc, key, preset) {\n  if (!c',
     'function mhBearingSpec(c, zone, npc, key, preset) {\n'
     '  if(c && zone?.id==="alexandria_caesareum" && npc?.id==="alexandria_caesareum_sailor")c.pamoun=true;\n  if (!c'),
    ("if (q.includes('pole')) b.add(Ki(.012, .014, 1.6, 7), '#7a5e3e', {p: [0, -.32, .09], r: [.42, 0, 0]});",
     "if (q.includes('pole')) b.add(Ki(.012, .014, 1.6, 7), '#7a5e3e', spec.pamoun ? "
     "{p: [0, -.109, .247], r: [1.2, 0, 0]} : {p: [0, -.32, .09], r: [.42, 0, 0]});"),
    ('me.id=Me.id}Me||(me.id=null)',
     'me.id=Me.id;if(ee.id==="alexandria_caesareum"&&Me.id==="alexandria_caesareum_sailor")'
     'mhPamounFrame(me,He,ge,Re,Ae/J)}Me||(me.id=null)'),
    ('for(let ve of Ct.values())ve.update(ee,De,o.position);if(ct&&!Oe&&',
     'const pamoun=Re.id==="alexandria_caesareum"&&Ct.get("npc:alexandria_caesareum_sailor"),'
     'atQuay=pamoun&&!te.active&&ge.talkingId==="alexandria_caesareum_sailor";'
     'if(atQuay)mhPamounFace(gt,pamoun);for(let ve of Ct.values())ve.update(ee,De,o.position);'
     'if(pamoun)mhPamounPose(pamoun,atQuay?gt:null,De);if(ct&&!Oe&&'),
)


def adapt_landscape(body, restore=False):
    if restore:
        if START not in body and END not in body:
            return body  # Releases built before this layer existed.
        if body.count(START) != 1 or body.count(END + ANCHOR) != 1:
            raise ValueError('Damaged landscape layer')
        a = body.index(START)
        b = body.index(END, a) + len(END)
        body = body[:a] + body[b:]
    elif START in body or END in body or body.count(ANCHOR) != 1:
        raise ValueError('Unexpected landscape anchor')
    if restore:
        body = body.replace(b'templeStoneCarver,portFront:mhPortFront});if(i.id==="alexandria_polis")',
                            b'templeStoneCarver});if(i.id==="alexandria_polis")')
    changes = CHANGES
    if not restore or VEH_YARD[0].encode() not in body:
        changes += (VEH_YARD,)
    for change in (*SYENE, *FIELD_METER, *SELEUCIA, HATRA, NISIBIS, EDESSA, ZEUGMA, ALEXANDRIA, *ALEX_PEOPLE, *PAMOUN):
        if not restore or change[0].encode() not in body:
            changes += (change,)
    for old, new in changes:
        before, after = (new, old) if restore else (old, new)
        if body.count(before.encode()) != 1:
            raise ValueError(f'Ambiguous field edit: {before[:60]!r}')
        body = body.replace(before.encode(), after.encode())
    if not restore:
        hook = b'templeStoneCarver});if(i.id==="alexandria_polis")'
        if body.count(hook) != 1:
            raise ValueError('Expected one city renderer')
        body = body.replace(hook, b'templeStoneCarver,portFront:mhPortFront});if(i.id==="alexandria_polis")')
        layer = Path(__file__).with_suffix('.js').read_bytes()
        body = body.replace(ANCHOR, START + layer + END + ANCHOR)
    return body
