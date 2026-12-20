"""Reversible presentation layer for the hosted field engine.
The immutable standalone digest still covers the complete archival release.
"""
from pathlib import Path

ANCHOR = b'function mhKaranisSite(i, t) {'
START = b'/* landscape-3c:begin */\n'
END = b'/* landscape-3c:end */\n'
CHANGES = (
    ("for(let p of i.archExtras||[])",
     "if(i.id==='dendera_hall'&&i.trueScale)mhDenderaScreens(e,i);if(i.id==='karnak_hypostyle'&&i.trueScale)mhKarnakNorth(e);for(let p of i.archExtras||[])"),
    ('a.background=Un,M.visible=!1,_.update(De,1,o.position)',
     "a.background=C.walk&&mhInscribedInterior(It)?hi.setRGB(...ne.horizon).multiplyScalar(.76):Un,M.visible=C.walk&&It.id==='karnak_hypostyle',M.visible&&M.position.copy(o.position),_.update(De,1,o.position)"),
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


# The close-detail helper is also embedded in the archival standalone.  Read
# the complete Saqqara block from its maintained source so archaeological
# corrections remain reversible without duplicating hundreds of lines here.
def _saqqara_close_detail():
    source = (Path(__file__).parents[1] / 'tools' / 'patches' / 'real-sites-3d.js').read_text()
    start = source.index('  // 2. SAQQARA SOUTH COURT:')
    end = source.index('  // 3. GIZA PLATEAU:', start)
    return source[start:end]


# No new terrain masks, walkable tiles, picks or collision primitives.
SAQQARA_EDITS = (
    ('function zp(i,e,t,n,s,r,a){let o=[[e-s/2,n-r/2],[e+s/2,n-r/2],[e+s/2,n+r/2],[e-s/2,n+r/2]],c=Ee("#c2ad88"),h=Ee("#d6c8a6");for(let f=0;f<4;f++){let[d,u]=o[f],[g,m]=o[(f+1)%4],M=Math.hypot(g-d,m-u),v=Math.ceil(M/l(14)),p=(g-d)/M,x=(m-u)/M,b=-x,S=p;for(let A=0;A<v;A++){let E=A/v*M,y=(A+1)/v*M,w=d+p*(E+y)/2,R=u+x*(E+y)/2,T=Di(w*.05+f,R*.05,3),_=a?a(w,R):t,L=T>.72,B=l(L?4.5+2*T:2.2+3.2*T),I=l(L?5:13),G=l(L?3.6:4),W=(y-E)*.52,V=[[-W*p-I/2*b,-W*x-I/2*S],[W*p-I/2*b,W*x-I/2*S],[W*p+I/2*b,W*x+I/2*S],[-W*p+I/2*b,-W*x+I/2*S]],Y=V.map(([z,k])=>{let X=G/I,K=z*p+k*x,ce=z*b+k*S;return[K*p+ce*X*b,K*x+ce*X*S]});i.ring(w,_-l(1),R,V,Y,B+l(1),L?h:c,{mat:L?U.casing:U.rubble,capMat:U.rubble})}}}',
     'function zp(m,x,t,z,w,d,sample){mhDjoserPrecinct(m,x,t,z-l(18),sample)}'),
    (_saqqara_close_detail(),
     '  // The south court is part of the single Djoser enclosure at full scale.\n\n'),
    ('        } else if (kind == 4) { // mud brick',
     '        } else if (kind == 15) { // small, closely fitted Djoser casing\n          ms = mhMasonry(uv,.265,.58,.007,7.);\n          float buff = mh_noise(uv * 1.64);\n          float chips = mh_noise(uv * 12.1);\n          float sand = .5 * wnoise + .34 * buff + .16 * chips;\n          diffuseColor.rgb *= (.86 + .22 * sand + .14 * ms.y) * (1. - .23 * ms.x);\n          mhH = ms.z * .72 + chips * .15; mhR = .88; mhB = .009;\n        } else if (kind == 4) { // mud brick'),
)

TEMPLE_EDITS = (
    # Two interpretive paintings in the barque room, not the study images.
    ("const mat=new on({map,roughness:.96,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.18});",
     "const mat=new on({map,roughness:.94});\n      mhTemplePlateFinish(mat,'edfu');"),
    # The existing pedestal ends at .552 and the keel begins at .85.
    ("  const cx=7,cz=5,base=.85,mid=[cx,base+.21,cz],under=we.wood || we.ashlar;",
     """  const cx=7,cz=5,base=.85,mid=[cx,base+.21,cz],under=we.wood || we.ashlar;
  mesh.box(cx,.55,cz,.56,.185,.52,St('#94816a'),we.ashlar);
  mesh.box(cx,.735,cz,.67,.055,.59,St('#ad9978'),we.ashlar);
  for (const dz of [-.19,.19]) {
    mesh.box(cx,.79,cz+dz,.57,.06,.10,wood,under);
    for (const dx of [-.205,.205])
      mesh.box(cx+dx,.85,cz+dz,.088,.15,.10,wood,under);
  }"""),
    # In narrow chambers the old 2.2-unit camera fade perforated slabs
    # at arm's length. Keep the player cutaway and the overhead view.
    ('Re.indoor){let ve=o.position.x-7.5,it=o.position.z-5,',
     'Re.indoor){if(mhInscribedInterior(Re)){c.uInterior.value=C.walk||Re.noCut?0:1;if(C.walk)c.uNear.value.set(.14,.46)}let ve=o.position.x-7.5,it=o.position.z-5,'),
    # The close-view tilt blur used to hide the upper registers and captions.
    ('C.swoop<.05&&te.b<.05&&!(It&&It.id===It.cityNodeId',
     'C.swoop<.05&&te.b<.05&&!mhInscribedInterior(It)&&!It?.sanctuaryPaint&&!(It&&It.id===It.cityNodeId'),
    ('d.groundColor.setRGB(.12,.09,.06),d.intensity=.55,a.fog=null',
     'd.groundColor.setRGB(.12,.09,.06),d.intensity=.55,mhStoneBounce(It,ne,f,d),a.fog=null'),
    ("  const mesh = new Gt(g, mat); mesh.name = 'plate-' + r.opt.key;",
     "  mhTemplePlateFinish(mat,'ink');\n  const mesh = new Gt(g, mat); mesh.name = 'plate-' + r.opt.key;"),
    ('if(!i.indoor)mhRealSiteDetails(e,c);let RB=[]',
     'if(!i.indoor){mhRealSiteDetails(e,c);if(e==="v13_thebes_west")mhQurnaField(c)}let RB=[]'),
    ('        } else if (kind == 3) { // rubble, sand and debris',
     """        } else if (kind == 17) { // Theban cut rock with a plaster skin
          float grain = mh_noise(uv * 44.) - .5;
          float stain = mh_fbm(uv * 2.4 + vec2(wnoise,0.)) - .5;
          float pits = smoothstep(.71,.88,mh_noise(uv * 17.) + stain * .25);
          diffuseColor.rgb *= 1. + .22 * stain + .105 * grain - .09 * pits;
          mhH = .08 * grain + .13 * stain - .22 * pits; mhR = .94; mhB = .004;
        } else if (kind == 3) { // rubble, sand and debris"""),
    ('q=>Jy(q,0,u,0,MH_WEST_TEMPLES.habu)', 'q=>mhWestTemple(q,u,"habu")'),
    ('q=>Jy(q,0,u,0,MH_WEST_TEMPLES.ramesseum)', 'q=>mhWestTemple(q,u,"ramesseum")'),
    ('if(s.colonnade){let v=s.colonnade,p=l(v.L),x=l(v.colH)',
     'if(s.westCourt)g-=l(s.westCourt);if(s.colonnade){let v=s.colonnade,p=l(v.L),x=l(v.colH)'),
    ("    if (r.kind === 'plate') { mhMountPlate(r, ground, made); continue; }",
     "    if (r.kind === 'thebes') { mhWestImage(r,ground); continue; }\n"
     "    if (r.kind === 'plate') { mhMountPlate(r, ground, made); continue; }"),
    ('i.frustum(B,t,A,L,b,V,Y,W,r,U.ashlar,a)',
     's.luxorKings?mhLuxorTower(i,B,t,A,L,b,V,Y,W,r,a,R===0):i.frustum(B,t,A,L,b,V,Y,W,r,U.ashlar,a)'),
    ('...(v.flags?{grooves:[[.215,.285],[.715,.785]],groovesTop:.97}:{})',
     '...(s.luxorKings?{grooves:mhLuxorChannels(R===0),groovesTop:.9}:v.flags?{grooves:[[.215,.285],[.715,.785]],groovesTop:.97}:{})'),
    ('!I&&v.flags)for(let z of[-.25,.25])M.push',
     '!I&&v.flags&&!s.luxorKings)for(let z of[-.25,.25])M.push'),
    ('if(s.luxorKings){carveLuxorColossus(i,e+l(v.dx),t,n+l(v.dz),l(v.h),v.standing);continue;}',
     'if(s.luxorKings){mhLuxorKing(i,e,t,n,v);continue;}'),
    ('    mhColossusHand(low,s*1.66*u,s,zs+1.9*u,Y(6.52),u,P.body,R);',
     '    if(o.rightFist && s<0) mhLuxorFist(low,Y,u,P,rough);\n'
     '    else mhColossusHand(low,s*1.66*u,s,zs+1.9*u,Y(6.52),u,P.body,R);'),
    ('const [d,tone]=mhFaceRelief(a/hu,(t-cy)/hu,k)',
     'const [d,tone]=(o.faceRelief||mhFaceRelief)(a/hu,(t-cy)/hu,k)'),
    ('        } else if (kind == 2) { // granite',
     """        } else if (kind == 16) { // Luxor monoliths, no masonry joints
          vec3 weight = Nw * Nw;
          float grain = dot(weight, vec3(mh_noise(P.yz * 84.), mh_noise(P.zx * 84.), mh_noise(P.xy * 84.))) - .5;
          float detail = 1. - smoothstep(.009, .038, length(fwidth(P)));
          float veins = mh_noise(P.xy * 2.8 + P.z * vec2(1.8, -2.3)) - .5;
          diffuseColor.rgb *= 1. + .16 * veins + .49 * grain * detail;
          mhH = .18 * grain * detail + .06 * veins; mhR = .57 + .15 * veins; mhB = .003;
        } else if (kind == 2) { // granite"""),
    ('const MH_CUSTOM_TEMPLES = {philae: mhPhilaeTemple};',
     'const MH_CUSTOM_TEMPLES = {philae: mhPhilaeTemple,komombo:mhKomOmboTemple,elephantine:mhElephantineKhnum,dendera:mhDenderaPrecinct,gebelein:mhGebeleinRidge,abydos:mhAbydosPrecinct,coptos:mhCoptosPrecinct,tebtunis:mhTebtunisPrecinct,crocodilopolis:mhCrocodilopolisPrecinct,soknopaiou:mhSoknopaiouNesos};'),
    ('mhCoptosTemple(d,u,-l(190),5.5-l(70))',
     'mhCoptosPrecinct(d,-l(190),u,5.5-l(70),MH_TEMPLE_VIEWS.coptos)'),
    ('コプトスのミンとイシスの神殿（大きさは推定、距離は縮約）',
     'コプトスのミン・イシス複合神域（河岸距離と失われた高さは推定）'),
    ('mhTebtunisSite(d,u)',
     'mhTebtunisPrecinct(d,7.5,u,3.2,MH_TEMPLE_VIEWS.tebtunis)'),
    ('return i.id==="elephantine_khnum"?[t(2.2-e(76),2.2+e(4)+.3,4.5-e(23),4.5+e(23),e(17))]:',
     'return i.id==="elephantine_khnum"?[t(2.2-e(120),2.2+e(5),4.5-e(18),4.5+e(18),e(18))]:'),

    ('function mhPhilaeTemple(i, e, t, n, s) {\n  const D = MH_PHILAE,',
     'function mhPhilaeTemple(i, e, t, n, s) {\n  mhPhilaeIsland(i,e,t,n,s);\n  const D = MH_PHILAE,'),

    ('function ra(i,e,t,n,s,r,a,o,c){\nif(i.templeOverview',
     'function ra(i,e,t,n,s,r,a,o,c){\nif(c==="edfu-composite")return mhEdfuCourtColumn(i,e,t,n,s,r,a,o);\nif(i.templeOverview'),
    ("ra(i,e+side*l(3.9+col*4.15),t,g-l(1.8),A,S,r,o,'open');",
     "ra(i,e+side*l(3.9+col*4.15),t,g-l(1.8),A,S,r,o,'edfu-composite');"),
    ('const axis=front-depth/2, clear=l(4.9), jamb=(opening-clear)/2, doorH=l(14.3), bridgeTop=l(21);',
     'const axis=front-depth/2, clear=l(5.34), jamb=(opening-clear)/2, doorH=l(14.21), bridgeTop=l(21.46);'),
    ("    // Higher sockets mark the attachment points above the four mast channels.\n    for(const [a,b] of slots){\n      const u=(a+b)/2,w=.024;\n      mesh.quad(point(u-w,.935,-.025),point(u+w,.935,-.025),point(u+w,.958,-.025),point(u-w,.958,-.025),Ee('#514638'),inside,U.dark);\n    }",
     "    // Two large clamp openings rise above each of the four mast channels.\n    // The masts themselves are omitted: the survey concludes that their planned\n    // installation probably never took place. Smaller apertures stand for the\n    // documented lighting and ventilation system; their exact shutters are lost.\n    for(const [a,b] of slots){\n      const u=(a+b)/2,w=.026;\n      for(const [lo,hi] of [[.704,.733],[.935,.962]])\n        mesh.quad(point(u-w,lo,-.028),point(u+w,lo,-.028),point(u+w,hi,-.028),point(u-w,hi,-.028),Ee('#443a30'),inside,U.dark);\n    }\n    const vents=sign<0?[[.16,.62],[.29,.79],[.69,.66],[.91,.82]]:[[.09,.82],[.31,.66],[.71,.79],[.84,.62]];\n    for(const [u,v] of vents){const w=.013,h=.011;\n      mesh.quad(point(u-w,v-h,-.031),point(u+w,v-h,-.031),point(u+w,v+h,-.031),point(u-w,v+h,-.031),Ee('#54493b'),inside,U.dark);\n    }"),
    ('  mesh.under(cx,floor+doorH,axis,clear,depth*.93,shade,U.ashlar);\n  cornice(cx,floor+bridgeTop,axis,opening+l(2.1),depth*.94);',
     '  mesh.under(cx,floor+doorH,axis,clear,depth*.93,shade,U.ashlar);\n  // Surveyed bridge construction used c. six-metre stone beams. Separate\n  // soffit courses make their bearing direction visible from the passage.\n  const beamN=7,beamD=depth*.82/beamN;\n  for(let k=0;k<beamN;k++)mesh.box(cx,floor+doorH,axis-depth*.41+(k+.5)*beamD,clear+l(.34),beamD-l(.06),l(.82),k%2?stone:edge,U.ashlar);\n  cornice(cx,floor+bridgeTop,axis,opening+l(2.1),depth*.94);'),

    ('else if(b==="O")v(x,p,i.columnH||u);',
     'else if(b==="O"){if(i.id!=="esna_hypostyle")v(x,p,i.columnH||u);}'),
    ("if(i.id==='dendera_hall')denderaPaintedBay(e,i.columnH||u);",
     "if(i.id==='esna_hypostyle')mhEsnaInterior(i,e,{xi,St,we});if(i.id==='dendera_hall')denderaPaintedBay(e,i.columnH||u);"),

    ('try{return Jy0(i,e,t,n,s)}finally{mhReliefSite=mhPrevSite}',
     'try{const start=i.p.length,out=Jy0(i,e,t,n,s);mhTempleFinish(i,start,t,s.name);return out}finally{mhReliefSite=mhPrevSite}'),
    ('mountTemplePhotos(F,jt),mountDuraMural',
     'mhTempleInside(F,jt,ut.terrain),mountTemplePhotos(F, jt),mountDuraMural'),
    ('        } else if (kind == 6) { // bedrock strata (Sphinx)',
     '        } else if (kind == 13 || kind == 14) { // temple masonry\n          ms = mhMasonry(uv, .83, 1.67, .012, 5.);\n          float grain = mh_noise(uv * 13.5);\n          float wash = smoothstep(.26, .73, mh_noise(uv * .82) + .18 * wnoise);\n          float joint = ms.x * mix(.29, .07, wash);\n          float bed = 0.;\n          if (kind == 13) {\n            vec2 plane = vec2(uv.x * .48, uv.y * 5.4 + uv.x * (.35 + .6 * ms.y));\n            bed = (mh_noise(plane + 2.1 * wnoise) - .5) * (1. - smoothstep(.3, 1.6, fwidth(plane.y)));\n          }\n          diffuseColor.rgb *= vec3(1.) + vec3(.12,.085,.046) * (ms.y + bed);\n          diffuseColor.rgb *= (.875 + .11 * wnoise + .095 * wash + .045 * grain) * (1. - joint);\n          mhH = ms.z * (.54 - .38 * wash) + .12 * grain + .17 * bed;\n          mhR = .89; mhB = .012;\n        } else if (kind == 6) { // exposed bedrock'),
    ('function Ny(i,e,t,n){let s=Ee("#c9ae84"),r=Ee("#cdb48c"),a=[[-36,3.5,4],[-34,7.5,9.5],[-29,9.2,11.6],[-22,8.8,11.4],[-12,8.6,11.8],[-2,8.8,12.2],[5,8.6,13],[9,7.8,13.6],[12,6.6,12.4],[14.5,4.6,9.2],[15.2,2.5,4]],o=a[0],c=Fy(i,e,t,n,a,s,U.bedrock);((u,g)=>{let M=[];for(let v=0;v<=14;v++){let p=Math.PI*v/14,x=Math.cos(p),b=Math.sin(p);M.push([e+l(u[0]),t+l(u[2])*Math.pow(b,.45),n+l(u[1])*Math.sign(x)*Math.pow(Math.abs(x),.55)])}for(let v=0;v<14;v++)i.tri(M[v],M[v+1],g,s,[e,t+l(4),n],U.bedrock)})(o,[e+l(o[0]-1),t+l(2),n]);for(let u=0;u<c.length-1;u++)i.tri(c[u],c[u+1],[e+l(15.8),t+l(2),n],s,[e,t+l(4),n],U.bedrock);for(let u of[-1,1]){let g=n+u*l(5.4);i.frustum(e+l(25),t,g,l(24),l(4.6),l(23),l(3.9),l(3.4),s,U.bedrock,s,U.bedrock),i.frustum(e+l(36.2),t,g,l(2.6),l(4.8),l(1.6),l(4.2),l(2.4),s.map(m=>m*.96),U.bedrock,s,U.bedrock)}for(let u of[-1,1])i.frustum(e-l(25),t,n+u*l(8.6),l(13),l(3.2),l(10),l(2.2),l(6.5),s.map(g=>g*.97),U.bedrock,s,U.bedrock);let f=e+l(12.4),d=t+l(12.6);return i.frustum(f,d,n,l(6.2),l(10.4),l(5.4),l(6.2),l(5.2),r,U.bedrock,r,U.bedrock),i.frustum(f+l(.4),d+l(5.2),n,l(5.4),l(6.2),l(4.2),l(4.6),l(2.3),r,U.bedrock,r,U.bedrock),i.frustum(f+l(2.9),d+l(.6),n,l(1.6),l(4.2),l(1.2),l(4.3),l(5.6),r.map(u=>u*1.03),U.bedrock,r,U.bedrock),i.box(f+l(3.65),d+l(2.4),n,l(.6),l(1.2),l(1.6),r.map(u=>u*.8),U.bedrock),i.frustum(f-l(.4),t+l(11),n,l(6.5),l(7.2),l(6),l(6.6),l(2.2),s,U.bedrock,s,U.bedrock),{height:l(20.2),prim:{cx:e,cz:n,ax:l(26),az:l(9),y0:t,h:l(13),tx:l(24),tz:l(7)}}}',
     'function Ny(i,e,t,n){mhSphinxApron(i,e,t,n);return mhGizaSphinx(i,e,t,n)}'),
    ('function mhRealSiteDetails(zoneId, addMon) {\n  const stone =',
     "function mhRealSiteDetails(zoneId, addMon) {\n  if (zoneId === 'elephantine_khnum') {\n    addMon({build:(mesh,base)=>mhElephantineKhnum(mesh,2.2,base,4.5,{stone:'#d2b88d',stone2:'#b99b72',capital:'#d9c39a'}),x:2.2-l(60),z:4.5,name:'エレファンティネのクヌム神殿（約120×35 m）',view:true,main:true,r:l(64),height:l(15),foot:[l(61),l(18)],footAt:[2.2-l(60),4.5],footY:-.04});\n    return;\n  }\n  if (zoneId === 'giza_sphinx') {\n    // Match the compact terrace mesh in drawSphinxTerrace, not the plateau's scale.\n    addMon({x:9.76, z:4.13, ground:true, build:m=>mhDreamStela(m,9.76,0,4.13,.14)});\n    return;\n  }\n  const stone ="),
    ('aa(m,u,M,g,230.3,146.6)',
     'mhCasedPyramid(m,u,M,g,230.3,146.6)'),
    ('aa(m,u,M,g,215.3,143.5,{granite:2.2})',
     'mhCasedPyramid(m,u,M,g,215.3,143.5,{granite:2.2})'),
    ('aa(m,u,M,g,103.4,65.5,{granite:16})',
     'mhCasedPyramid(m,u,M,g,103.4,65.5,{granite:16})'),
    ('Oh(W,e,n,Y,z)});T.push(G)',
     'Oh(W,e,n,Y*.43,z*.6)});T.push(G)'),
    ('i.stitch(T[_],T[_+1],c.map(L=>L*(.93+y%2*.05+Jt(y,_)*.06)),g,U.core)',
     'mhDjoserCourses(i,T[_],T[_+1],c,g,y,_)'),
    ("  mhEgyptGate(i, gx, t, gz, 15, 12.5, 8, 4.6, 8.6, st, st2, true);\n  const from = i.c.length;\n  for (const s of [-1, 1]) carveLuxorColossus(i, gx + s * l(10), t, gz + l(8), l(D.south), true);\n  mhLimestone(i, from);                                                                       // the colossus found in 1820 is of limestone\n  mhSphinx(i, gx - l(19), t, gz + l(19), D.sphinx, 1, false, '#ebe3cf');\n  i.box(gx, t - .03, gz + l(22), l(8), l(36), .09, Ee('#c9bb9a'), U.ashlar);\n",
     '  const gateStart=i.p.length;\n  mhEgyptGate(i, gx, t, gz, 15, 12.5, 8.7, 4.6, 8.6, st, st2, true);\n  mhTempleFinish(i,gateStart,t,"メンフィスのプタハ神殿");\n  mhPtahSouth(i, gx, t, gz, D.south);\n  mhSphinx(i, gx - l(19), t, gz + l(19), D.sphinx, 1, false, \'#ebe3cf\');\n'),
    ("  // the head-cloth: one skin from the shoulders over the crown of the head; in front it lies behind the face and the\n  // ears up to the brow, where its band comes forward round the forehead. Each row is a stripe.\n  const cell=j=>j===17||j===18?L:j%2?stripe:cloth;\n  S.loft('y',[[cy-hu*.62,0,zh-hu*.2,hu*2.3,hu*.22,hu*.75,.55],[cy+hu*.3,0,zh-hu*.2,hu*2.12,hu*.24,hu*.85,.55],[cy+hu*1.2,0,zh-hu*.16,hu*1.78,hu*.26,hu*.95,.6],[cy+hu*1.7,0,zh-hu*.12,hu*1.44,hu*.3,hu*1.02,.7],\n    [cy+hu*1.76,0,zh-hu*.1,hu*1.38,hu*1.1,hu*1.03,.8],[cy+hu*1.84,0,zh-hu*.1,hu*1.33,hu*1.1,hu*1.04,.82],[cy+hu*2.05,0,zh-hu*.1,hu*1.22,hu*1.1,hu*1.05,.85],[cy+hu*2.5,0,zh-hu*.1,hu*1.06,hu*1.02,hu*1.02,.9],[cy+hu*2.85,0,zh-hu*.1,hu*.8,hu*.8,hu*.8,.95],[cy+hu*2.98,0,zh-hu*.1,hu*.4,hu*.4,hu*.4,1]],cloth,\n    {ts:[...Array.from({length:17},(_,j)=>cy+hu*(-.62+j*2.3/16)),cy+hu*1.76,cy+hu*1.9,cy+hu*2.05,cy+hu*2.25,cy+hu*2.5,cy+hu*2.7,cy+hu*2.85,cy+hu*2.98],sides:34,rough,cell,cap1:true,cap0:true});\n  // the lappets that fall from behind the ears onto the chest\n  for(const s of [-1,1]){const x=s*hu*1.02,keys=[];for(let j=0;j<=10;j++){const y=cy-hu*.3-j*hu*.25,onChest=mhStep(cy-hu*.2,cy-hu*.9,y);keys.push([y,x-s*hu*.14*onChest,Math.max(zh-hu*.02,chest(x-s*hu*.14*onChest,y)-hu*.02),hu*.4,hu*.07,hu*.07,.5]);}\n    keys.reverse();S.loft('y',keys,cloth,{rows:10,sides:14,rough:rough*.3,cell:(j)=>j%2?stripe:cloth,cap0:true});}\n",
     "  if (o.crown==='ptahHedjet') mhPtahHedjet(S,cy,zh,u,L,rough);\n  else {\n    // the head-cloth: one skin from the shoulders over the crown of the head; in front it lies behind the face and the\n    // ears up to the brow, where its band comes forward round the forehead. Each row is a stripe.\n    const cell=j=>j===17||j===18?L:j%2?stripe:cloth;\n    S.loft('y',[[cy-hu*.62,0,zh-hu*.2,hu*2.3,hu*.22,hu*.75,.55],[cy+hu*.3,0,zh-hu*.2,hu*2.12,hu*.24,hu*.85,.55],[cy+hu*1.2,0,zh-hu*.16,hu*1.78,hu*.26,hu*.95,.6],[cy+hu*1.7,0,zh-hu*.12,hu*1.44,hu*.3,hu*1.02,.7],\n      [cy+hu*1.76,0,zh-hu*.1,hu*1.38,hu*1.1,hu*1.03,.8],[cy+hu*1.84,0,zh-hu*.1,hu*1.33,hu*1.1,hu*1.04,.82],[cy+hu*2.05,0,zh-hu*.1,hu*1.22,hu*1.1,hu*1.05,.85],[cy+hu*2.5,0,zh-hu*.1,hu*1.06,hu*1.02,hu*1.02,.9],[cy+hu*2.85,0,zh-hu*.1,hu*.8,hu*.8,hu*.8,.95],[cy+hu*2.98,0,zh-hu*.1,hu*.4,hu*.4,hu*.4,1]],cloth,\n      {ts:[...Array.from({length:17},(_,j)=>cy+hu*(-.62+j*2.3/16)),cy+hu*1.76,cy+hu*1.9,cy+hu*2.05,cy+hu*2.25,cy+hu*2.5,cy+hu*2.7,cy+hu*2.85,cy+hu*2.98],sides:34,rough,cell,cap1:true,cap0:true});\n    // the lappets that fall from behind the ears onto the chest\n    for(const s of [-1,1]){const x=s*hu*1.02,keys=[];for(let j=0;j<=10;j++){const y=cy-hu*.3-j*hu*.25,onChest=mhStep(cy-hu*.2,cy-hu*.9,y);keys.push([y,x-s*hu*.14*onChest,Math.max(zh-hu*.02,chest(x-s*hu*.14*onChest,y)-hu*.02),hu*.4,hu*.07,hu*.07,.5]);}\n      keys.reverse();S.loft('y',keys,cloth,{rows:10,sides:14,rough:rough*.3,cell:(j)=>j%2?stripe:cloth,cap0:true});}\n  }\n"),
    ('(e==="babylon"||e==="babylon_fort")&&(s.push({kind:"halfx",x0:-118})',
     'if(e==="babylon")c({build:mhBabylonQuay,x:2.25,z:5,ground:!0});(e==="babylon"||e==="babylon_fort")&&(s.push({kind:"halfx",x0: -118})'),
    ('for(let se of G.items)se.foot&&V.push({kind:"rect",x:se.footAt?',
     'if(e.id==="babylon"&&Number.isFinite(v))for(const item of G.items)if(item.build===mhBabylonQuay)item.fixedY=v;for(let se of G.items)se.foot &&V.push({kind:"rect",x:se.footAt?'),
    ("  const marble = Ee('#e7e1d3'), marble2 = Ee('#d6cdb9'), gran = Ee('#8d928c'), capc = Ee('#e9dfc6'), dark = Ee('#2b2520'), roof = Ee('#a0694c');",
     "  const templeStart = i.p.length;\n  const marble = Ee('#e7e1d3'), marble2 = Ee('#d6cdb9'), gran = Ee('#8d928c'), capc = Ee('#e9dfc6'), dark = Ee('#2b2520'), roof = Ee('#a0694c');"),
    ('  i.box((x0 + front) / 2, ent + l(1.9), zc, Lx + l(.7), Wz + l(.7), l(.3), marble2, U.ashlar);',
     "  i.box((x0 + front) / 2, ent + l(1.9), zc, Lx + l(.7), Wz + l(.7), l(.3), marble2, U.ashlar);\n  mhTempleFinish(i, templeStart, t, 'アレクサンドリアのセラペイオン');"),
    ('  i.box(0, t, zc, W, L, H, st, U.ashlar, st2); ks(i, 0, t + H, zc, W, L, st2);',
     '  const templeStart = i.p.length;\n  i.box(0, t, zc, W, L, H, st, U.ashlar, st2); ks(i, 0, t + H, zc, W, L, st2);'),
    ('  ks(i, 0, t + ch + l(1.2), (zf + zb) / 2 - l(.6), l(15.2), l(8.6), st2);',
     "  ks(i, 0, t + ch + l(1.2), (zf + zb) / 2 - l(.6), l(15.2), l(8.6), st2);\n  mhTempleFinish(i, templeStart, t, 'ヒビスのアメン神殿');"),
    ('  const [cw, cd] = D.court, [tw, tl, th] = D.temple, tx = cx - l(24), tz = cz - l(12), zf = tz + l(tl / 2);',
     '  const templeStart = i.p.length;\n  const [cw, cd] = D.court, [tw, tl, th] = D.temple, tx = cx - l(24), tz = cz - l(12), zf = tz + l(tl / 2);'),
    ("  i.box(tx, Y - .02, zf + l(cd / 2), l(cw), l(cd), .06, Ee('#d3c4a2'), U.ashlar);",
     "  i.box(tx, Y - .02, zf + l(cd / 2), l(cw), l(cd), .06, Ee('#d3c4a2'), U.ashlar);\n  mhTempleFinish(i, templeStart, Y, 'シーワのアグルミ');"),
    ("  mhXf(i, x, z, 3.837, q => mhPeripteral(q, 0, t + hill, 0, {W: 24, L: 42, colH: 14, nx: 6, nz: 11, order: 'corinthian', podium: 3, steps: 10, col: '#e6dcc4', cella: {W: 14, L: 27, dz: -3, porch: 5.5, front: 2}}));",
     "  const templeStart = i.p.length;\n  mhXf(i, x, z, 3.837, q => mhPeripteral(q, 0, t + hill, 0, {W: 24, L: 42, colH: 14, nx: 6, nz: 11, order: 'corinthian', podium: 3, steps: 10, col: '#e6dcc4', cella: {W: 14, L: 27, dz: -3, porch: 5.5, front: 2}}));\n  mhTempleFinish(i, templeStart, t + hill, 'アレクサンドリアのセラペイオン');"),
    ('  i.box(x, t, z0 - len - l(2), l(16), l(5), l(9), stone, U.ashlar); Fh(i, x, t + .01, z0 - len + l(.52), l(4.5), l(6), dark); // the temple gateway at the far end',
     "  const templeStart = i.p.length;\n  i.box(x, t, z0 - len - l(2), l(16), l(5), l(9), stone, U.ashlar); Fh(i, x, t + .01, z0 - len + l(.52), l(4.5), l(6), dark); // the temple gateway at the far end\n  mhTempleFinish(i, templeStart, t, 'テブトゥニスの神殿門');"),
    ('  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) i.cylinder(x + a * l(2.6), t, kz + b * l(2.2), l(.5), l(.45), l(4.6), 12, stone, 0, U.ashlar);',
     '  const kioskStart = i.p.length;\n  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) i.cylinder(x + a * l(2.6), t, kz + b * l(2.2), l(.5), l(.45), l(4.6), 12, stone, 0, U.ashlar);'),
    ('  i.box(x, t + l(4.6), kz, l(7), l(6), l(.8), stone, U.ashlar);',
     "  i.box(x, t + l(4.6), kz, l(7), l(6), l(.8), stone, U.ashlar);\n  mhTempleFinish(i, kioskStart, t, 'ナルムティスのキオスク');"),
    ('  i.box(x, t, gz + l(.5), l(13), l(7), l(10), stone, U.ashlar); Fh(i, x, t + .01, gz + l(4.02), l(4), l(7), dark);',
     '  const templeStart = i.p.length;\n  i.box(x, t, gz + l(.5), l(13), l(7), l(10), stone, U.ashlar); Fh(i, x, t + .01, gz + l(4.02), l(4), l(7), dark);'),
    ("  i.box(x, t, vz - l(26), l(14), l(30), l(6), Ee('#cdb991'), U.ashlar);",
     "  i.box(x, t, vz - l(26), l(14), l(30), l(6), Ee('#cdb991'), U.ashlar);\n  mhTempleFinish(i, templeStart, t, 'ナルムティスの神殿');"),
    ('  mhGreekTemple(i, 2.5, t, -9, 11, 20, 7, 4);                                                // Apollo (Milesians)',
     "  const firstTemple = i.p.length;\n  mhGreekTemple(i, 2.5, t, -9, 11, 20, 7, 4);                                                // Apollo (Milesians)\n  mhTempleFinish(i, firstTemple, t, 'ナウクラティスの神域');"),
    ("  mhGreekTemple(i, 15, t, -42, 12, 22, 7.5, 4, '#e8e0cf');                                    // Hera (Samians)",
     "  const secondTemple = i.p.length;\n  mhGreekTemple(i, 15, t, -42, 12, 22, 7.5, 4, '#e8e0cf');                                    // Hera (Samians)\n  mhTempleFinish(i, secondTemple, t, 'ナウクラティスの神域');"),
    ('  const tx = 7.5, tz = cz + l(4.2), fw = l(8.4), fh = l(7);',
     '  const templeStart = i.p.length;\n  const tx = 7.5, tz = cz + l(4.2), fw = l(8.4), fh = l(7);'),
    ('  for (const s of [-1, 1]) i.box(-8, t + l(4.6), rz + s * l(3.6), l(60), l(.8), l(.6), lime, U.ashlar);',
     "  for (const s of [-1, 1]) i.box(-8, t + l(4.6), rz + s * l(3.6), l(60), l(.8), l(.6), lime, U.ashlar);\n  mhTempleFinish(i, templeStart, t, 'アコリスの神域');"),
    ('  const W = l(115), L = l(57);',
     '  const templeStart = i.p.length;\n  const W = l(115), L = l(57);'),
    ('    ks(i, x, t + l(P.H - 1.8), tz - l(4) - l(step / 2), l(P.front), l(step + P.d + .6), lime2);\n  }',
     "    ks(i, x, t + l(P.H - 1.8), tz - l(4) - l(step / 2), l(P.front), l(step + P.d + .6), lime2);\n  }\n  mhTempleFinish(i, templeStart, t, 'ヘルモポリスのトト神殿');"),
    ('  i.box(14, t + l(4), -12, l(10), l(16), l(7), stone, U.ashlar); Fh(i, 14, t + l(4), -12 + l(8) + .02, l(2.5), l(4.5), dark); // Ptolemaic temple (estimated)',
     "  const templeStart = i.p.length;\n  i.box(14, t + l(4), -12, l(10), l(16), l(7), stone, U.ashlar); Fh(i, 14, t + l(4), -12 + l(8) + .02, l(2.5), l(4.5), dark); // Ptolemaic temple (estimated)\n  mhTempleFinish(i, templeStart, t + l(4), 'ヒエラコンポリスの神殿');"),
    ('  for (let k = 0; k < 12; k++) { const j = Jt(k, 7); i.box(tx - l(28) + (k % 4) * l(18), t + l(2.5), tz - l(40) + (k / 4 | 0) * l(30), l(14), l(2.5), l(2 + j * 5), k % 2 ? lime : lime2, U.ashlar); }',
     '  const templeStart = i.p.length;\n  for (let k = 0; k < 12; k++) { const j = Jt(k, 7); i.box(tx - l(28) + (k % 4) * l(18), t + l(2.5), tz - l(40) + (k / 4 | 0) * l(30), l(14), l(2.5), l(2 + j * 5), k % 2 ? lime : lime2, U.ashlar); }'),
    ('  for (let k = 0; k < 10; k++) { const j = Jt(k, 4); i.cylinder(tx - l(20) + (k % 5) * l(10), t + l(2.5), tz + l(30) + (k / 5 | 0) * l(10), l(1.2), l(1.2), l(1 + j * 4), 12, lime, 0, U.ashlar); }',
     "  for (let k = 0; k < 10; k++) { const j = Jt(k, 4); i.cylinder(tx - l(20) + (k % 5) * l(10), t + l(2.5), tz + l(30) + (k / 5 | 0) * l(10), l(1.2), l(1.2), l(1 + j * 4), 12, lime, 0, U.ashlar); }\n  mhTempleFinish(i, templeStart, t + l(2.5), 'ヘリオポリスの神殿跡');"),
    ('  const sx = 24, sz = -32;                                                            // South Temple, facade east',
     '  const templeStart = i.p.length;\n  const sx = 24, sz = -32;                                                            // South Temple, facade east'),
    ("  for (const s of [-1, 1]) i.frustum(nx + s * l(4.5), t, nz + l(10), l(6), l(3), l(5), l(2.4), l(7), Ee('#cbbd9c'), U.ashlar);",
     "  for (const s of [-1, 1]) i.frustum(nx + s * l(4.5), t, nz + l(10), l(6), l(3), l(5), l(2.4), l(7), Ee('#cbbd9c'), U.ashlar);\n  mhTempleFinish(i, templeStart, t, 'カラニスの南北神殿');"),
    ("""  const templeStart = i.p.length;
  const sx = 24, sz = -32;                                                            // South Temple, facade east
  i.box(sx - l(6), t, sz, l(20), l(14), l(6), lime, U.ashlar);
  i.frustum(sx + l(6), t, sz, l(3), l(16), l(2.4), l(14), l(8), lime, U.ashlar);
  Fh2(i, sx + l(7.5), t, sz, l(2.4), l(4.5), dark);
  for (let k = 0; k < 4; k++) for (const s of [-1, 1]) i.cylinder(sx + l(10 + k * 3.5), t, sz + s * l(5), l(.45), l(.4), l(5), 10, lime, 0, U.ashlar);
/*mh-karanis-walk*/
  i.box(sx + l(20), t - .3 + l(1) - .01, sz, l(16), l(3), l(.06), Ee('#d2c3a0'), U.ashlar); // the paved walk to the court (Gazda 2004, 34), on the mound
/*mh-karanis-walk-end*/  const nx = -10, nz = -40;                                                           // North Temple with pylon, neglected
  i.box(nx, t, nz, l(12), l(18), l(5.5), Ee('#cbbd9c'), U.ashlar);
  for (const s of [-1, 1]) i.frustum(nx + s * l(4.5), t, nz + l(10), l(6), l(3), l(5), l(2.4), l(7), Ee('#cbbd9c'), U.ashlar);
  mhTempleFinish(i, templeStart, t, 'カラニスの南北神殿');
  for (let k = 0; k < 5; k++) i.box(nx - l(4) + k * l(2), t, nz + l(13 + Jt(k, 2) * 2), l(1.4), l(1), l(.6), Ee('#d2b98e'), U.rubble); // drifting sand""",
     """  mhKaranisTemples(i, t);"""),
    ('  const cz = -30, W = l(103), D = l(80);',
     '  const templeStart = i.p.length;\n  const cz = -30, W = l(103), D = l(80);'),
    ('  i.box(7.5, t + l(10), tz + l(24.5), l(30), l(8), l(1.4), lime, U.ashlar);',
     "  i.box(7.5, t + l(10), tz + l(24.5), l(30), l(8), l(1.4), lime, U.ashlar);\n  mhTempleFinish(i, templeStart, t, 'カノポスのセラペイオン');"),
    ('  mhGreekTemple(i, 2, t, -14, 14, 26, 9, 6);                                   // Zeus (estimated)',
     '  const templeStart = i.p.length;\n  mhGreekTemple(i, 2, t, -14, 14, 26, 9, 6);                                   // Zeus (estimated)'),
    ("  mhGreekTemple(i, 13, t, -24, 11, 20, 7.5, 4, '#e8dfcc');                     // Dionysos (estimated)",
     "  mhGreekTemple(i, 13, t, -24, 11, 20, 7.5, 4, '#e8dfcc');                     // Dionysos (estimated)\n  mhTempleFinish(i, templeStart, t, 'プトレマイスの神域');"),
    ('  const tx = 14, tz = -12;                                                    // Serapis temple on a podium with stairs',
     '  const templeStart = i.p.length;\n  const tx = 14, tz = -12;                                                    // Serapis temple on a podium with stairs'),
    ('  i.box(tx, t + l(7.2), tz + l(3), l(11), l(5), l(.9), lime, U.ashlar);',
     "  i.box(tx, t + l(7.2), tz + l(3), l(11), l(5), l(.9), lime, U.ashlar);\n  mhTempleFinish(i, templeStart, t, 'モンス・ポルフュリテスのセラピス神殿');"),
    ('  const x=cx-.65,z=cz-.4, w=l(7),d=l(13),h=l(4.0),t=.36;',
     '  const templeStart = mesh.p.length;\n  const x=cx-.65,z=cz-.4, w=l(7),d=l(13),h=l(4.0),t=.36;'),
    ('  for(const k of [-1,1])mesh.box(x+k*(w/2+.75),summit,z+.65,1.07,3.4,.42,rock,U.rubble);',
     "  mhTempleFinish(mesh, templeStart, summit, 'シーワのアグルミ');\n  for(const k of [-1,1])mesh.box(x+k*(w/2+.75),summit,z+.65,1.07,3.4,.42,rock,U.rubble);"),
    ('        // West Colonnade (6 sandstone papyrus columns + architrave + parapet along west quay)',
     '        const templeStart = i.p.length;\n        // West Colonnade (6 sandstone papyrus columns + architrave + parapet along west quay)'),
    ('        // First Cataract smooth dark-granite boulders jutting from the Nile',
     "        mhTempleFinish(i, templeStart, t, 'フィラエの列柱廊とキオスク');\n        // First Cataract smooth dark-granite boulders jutting from the Nile"),
)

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


PHAROS_GATE = (
    ('i.frustum(e,m,n,p,p,x,x,v,c,U.ashlar,h);',
     'r.door?mhPharosShell(i,e,m,n,p,x,v,c,h,t+l(a.door.sill)):i.frustum(e,m,n,p,p,x,x,v,c,U.ashlar,h);'),
    ('g(e+Y,W,n+V,0,1,z,k),g(e-Y,W,n-V',
     'if(!(r.door&&B>=2&&B<=4&&Math.abs(Y)<l(4)))g(e+Y,W,n+V,0,1,z,k);g(e-Y,W,n-V'),
    ('if(r.door){let B=a.door,I=t+l(B.sill),G=(I-m)/v,W=(p+(x-p)*G)/2,V=n+W;i.quad([e-l(B.w/2),I,V+.03],[e+l(B.w/2),I,V+.03],[e+l(B.w/2),I+l(B.h),V+.03],[e-l(B.w/2),I+l(B.h),V+.03],f,[e,I,n],U.dark),i.box(e-l(B.w/2+.35),I,V+l(.2),l(.7),l(.5),l(B.h+.2),h,U.ashlar),i.box(e+l(B.w/2+.35),I,V+l(.2),l(.7),l(.5),l(B.h+.2),h,U.ashlar),i.box(e,I+l(B.h),V+l(.25),l(B.w+1.9),l(.6),l(.9),h,U.ashlar,c)}',
     '/* South entrance built by mhPharosShell. */'),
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
        # Accept the immediately preceding hosted registry so a modular
        # release can be advanced without reconstructing the 500 MB archive.
        for registry in (
            b'const MH_CUSTOM_TEMPLES = {philae: mhPhilaeTemple,komombo:mhKomOmboTemple,elephantine:mhElephantineKhnum,dendera:mhDenderaPrecinct,gebelein:mhGebeleinRidge,abydos:mhAbydosPrecinct,coptos:mhCoptosPrecinct,tebtunis:mhTebtunisPrecinct,crocodilopolis:mhCrocodilopolisPrecinct,soknopaiou:mhSoknopaiouNesos};',
            b'const MH_CUSTOM_TEMPLES = {philae: mhPhilaeTemple,komombo:mhKomOmboTemple,elephantine:mhElephantineKhnum,dendera:mhDenderaPrecinct,gebelein:mhGebeleinRidge,abydos:mhAbydosPrecinct,coptos:mhCoptosPrecinct,tebtunis:mhTebtunisPrecinct,crocodilopolis:mhCrocodilopolisPrecinct};',
            b'const MH_CUSTOM_TEMPLES = {philae: mhPhilaeTemple,komombo:mhKomOmboTemple,elephantine:mhElephantineKhnum,dendera:mhDenderaPrecinct,gebelein:mhGebeleinRidge,abydos:mhAbydosPrecinct,coptos:mhCoptosPrecinct,tebtunis:mhTebtunisPrecinct};',
            b'const MH_CUSTOM_TEMPLES = {philae: mhPhilaeTemple,komombo:mhKomOmboTemple,elephantine:mhElephantineKhnum,dendera:mhDenderaPrecinct,gebelein:mhGebeleinRidge,abydos:mhAbydosPrecinct,coptos:mhCoptosPrecinct};',
            b'const MH_CUSTOM_TEMPLES = {philae: mhPhilaeTemple,komombo:mhKomOmboTemple,elephantine:mhElephantineKhnum,dendera:mhDenderaPrecinct,gebelein:mhGebeleinRidge,abydos:mhAbydosPrecinct};'):
            body = body.replace(registry, b'const MH_CUSTOM_TEMPLES = {philae: mhPhilaeTemple};')
        body = body.replace("function mhRealSiteDetails(zoneId, addMon) {\n  if (zoneId === 'giza_sphinx') {\n    // Match the compact terrace mesh in drawSphinxTerrace, not the plateau's scale.\n    addMon({x:9.76, z:4.13, ground:true, build:m=>mhDreamStela(m,9.76,0,4.13,.14)});\n    return;\n  }\n  const stone =".encode(), 'function mhRealSiteDetails(zoneId, addMon) {\n  const stone ='.encode())
        body = body.replace(b'templeStoneCarver,portFront:mhPortFront});if(i.id==="alexandria_polis")',
                            b'templeStoneCarver});if(i.id==="alexandria_polis")')
    changes = CHANGES + PHAROS_GATE
    if not restore or SAQQARA_EDITS[0][1].encode() in body:
        changes += SAQQARA_EDITS
    if not restore or VEH_YARD[0].encode() not in body:
        changes += (VEH_YARD,)
    # Some temple hooks add lines beside an intact, unique source line.
    # Detect this revision by its wrapper, then require every edit to match.
    if not restore or b'mhTempleFinish(i,start,t,s.name)' in body:
        changes += TEMPLE_EDITS
    for change in (*SYENE, *FIELD_METER, *SELEUCIA, HATRA, NISIBIS, EDESSA, ZEUGMA, ALEXANDRIA, *ALEX_PEOPLE, *PAMOUN):
        if not restore or change[0].encode() not in body:
            changes += (change,)
    ordered = reversed(changes) if restore else changes
    for old, new in ordered:
        if restore and old.encode() in body and new.encode() not in body:
            continue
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
