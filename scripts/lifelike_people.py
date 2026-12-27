"""Reversible hosted-only refinement of the people: faces, hair, shoulders, cloth.

Runs after the realism layer. Dress, ornaments and colours stay as they were
chosen; faces, hair strands and folds are generic, not portraits of anyone.
"""
from pathlib import Path


def _read(name):
    return Path(__file__).with_name(name).read_text()


def _glsl(name):
    text = _read(name).rstrip('\n')
    assert '`' not in text and '${' not in text and '\\' not in text
    return text


_OLD_HEAD = _read('living_portraits.js')
_OLD_HEAD = _OLD_HEAD[_OLD_HEAD.index("    const white=lin('#c2afa0')"):]

HELPERS = """
float mhG1(float v, float c, float s) { float q = (v - c) / s; return exp(-q * q); }
// A drawn line that keeps its weight when it is thinner than a pixel.
float mhLine(float d, float w, float px) { float e = sqrt(w * w + px * px * .35); return exp(-d * d / (e * e)) * w / e; }
"""


def edits():
    old_ear_a = "    // the ears\n    for (const s of [-1, 1]) {"
    # The ear loop up to the ear-rings, which stay.
    ear_old = """    // the ears
    for (const s of [-1, 1]) {
      const ek = [[cy + hu * .98, s * hu * .9, zh - hu * .05, hu * .05, hu * .08, hu * .08], [cy + hu * 1.12, s * hu * .95, zh - hu * .06, hu * .08, hu * .16, hu * .16], [cy + hu * 1.38, s * hu * .99, zh - hu * .1, hu * .1, hu * .2, hu * .2], [cy + hu * 1.6, s * hu * .98, zh - hu * .12, hu * .08, hu * .16, hu * .16], [cy + hu * 1.72, s * hu * .93, zh - hu * .12, hu * .03, hu * .06, hu * .06]];
      const E = mhLoft(ek, mhRange(ek[0][0], ek[4][0], 6), mhRing(10), {relief: (th, t) => -.04 * hu * mhBell(t, cy + hu * 1.36, hu * .18) * Math.max(0, Math.cos(th - s * 1.2))});
      const covered = (spec.head === 'veil' || (hasHair && (hs === 'long' || (f && hs === 'bun'))));
      if(!covered) mhSheet(parts.head,E.grid,{axis:E.axis,vcol:(j,i)=>{
        const bowl=mhBell(j,3,1.5)*mhBell(i,s===1?2:8,1.3);
        return dim(skin,.94-.51*bowl);
      }});
"""
    veil_old = """      const vk = [[cy - hu * 1.6, 0, zh - hu * .3, hu * 1.75, hu * 1.1, hu * 1.6, .85], [cy - hu * .4, 0, zh - hu * .1, hu * 1.25, hu * 1.12, hu * 1.55, .9], [cy + hu * .9, 0, zh, hu * 1.06, hu * 1.06, hu * 1.52, .92],
        [cy + hu * 1.9, 0, zh, hu * 1.04, hu * 1.06, hu * 1.52, .92], [cy + hu * 2.5, 0, zh, hu * .9, hu * .92, hu * 1.3, .92], [cy + hu * 2.98, 0, zh, hu * .2, hu * .2, hu * .3, .95]];
      const ts = mhRange(vk[0][0], vk[5][0], 16), ang = mhRing(36);
      const VL = mhLoft(vk, ts, ang, {relief: (th, t) => .0025 * Math.sin(th * 11) * Math.max(0, (cy + hu - t) / (hu * 2))});
      mhSheet(H, VL.grid, {axis: () => [0, cy + hu * 1.2, zh], cell: (j, i) => {
        const th = ang[i] + Math.PI / 36, Y = ((ts[j] + ts[j + 1]) / 2 - cy) / hu, c = Math.cos(th);
        if (c > .55 && Y > -.25 && Y < 2.35) return null;    // the face stays open
        if (c > .72 && Y <= -.25) return null;
        return (j % 5 === 0 && c > .3) ? dim(hc, .9) : hc;
      }});
"""
    fig = '#include <color_fragment>\n  // Hanging cloth: folds run down the body'
    return [
        # Per-vertex data for the face shader, only on the meshes that use it.
        ('M.c.push(c[0] * t, c[1] * t, c[2] * t); };',
         'M.c.push(c[0] * t, c[1] * t, c[2] * t); if (M.f) M.f.push(...(o.face ? o.face(j, i) : o.fur ? [0, 0, 0, 4, 1, 0, 1, 0, ...o.fur] : MH_PLAIN)); };'),
        ('function mhLivingFace(X, Y, male) {', _read('lifelike_types.js') + 'function mhLivingFace(X, Y, male) {'),
        ('zh = -.004, faceK = f ? .82 : 1;', 'zh = -.004, faceK = f ? .82 : 1, FT = mhFaceType(spec, lin);'),
        ('Math.cos(th))))[1] + (f ? .04 : 0));', 'Math.cos(th))))[1] + (f ? .04 : 0) + mhHairline(FT, Math.abs(Math.atan2(Math.sin(th), Math.cos(th))), f && spec.head !== "veil"));'),
        ("const hairAt=(th,Y)=>", "const under=['cap','helmet','kolah','turban','modius'].includes(spec.head)?.3:1;   // pressed flat by a cap\n    const hairAt=(th,Y)=>"),
        ('if(h)relief+=(1-b)*h*(curl?', 'if(h)relief+=(1-b)*h*under*(curl?'),
        ("const dk = hk.filter(q => q[0] > cy + hu * 1.4)", "const dk = hk.filter(q => q[0] > cy + hu * 1.4 && q[0] < cy + hu * 2.5)"),
        ("dk.push([cy + hu * (2.84 + rise), 0, zh - hu * (o.back || 0), hu * .12, hu * .12, hu * .12, .95]);", "for (const [y, r, b] of [[2.58, .66, 1.02], [2.74, .40, .62], [2.82, .17, .26], [2.84, .02, .03]]) dk.push([cy + hu * (y + rise), 0, zh - hu * (o.back || 0) - hu * .06, hu * r * k, hu * r * k, hu * b * k, .97]);"),
        ("dome(.06, 1.13, hc, {from: f ? 1.7 : 2.0,", "dome(.10, 1.13, hc, {from: f ? 1.7 : 2.0,"),
        ("mhTubeAlong(parts.head, [[s * hu * 1.0, cy + hu * .92, zh - hu * .02], [s * hu * 1.02, cy + hu * .7, zh - hu * .02]]", "mhTubeAlong(parts.head, [[s * hu * (.90 + .03 * FT.wid), cy + hu * .90, zh - hu * .10], [s * hu * (.92 + .03 * FT.wid), cy + hu * .69, zh - hu * .10]]"),
        ("      mhTubeAlong(H, mhRange(.05, 1.4, 8).map(a => [0, cy + hu * (2.78 - .1 * a * a), zh + hu * (1.0 - a)]), .0012, dim(skin, .9), 4);\n", "      // The parting shows in the hairline, not as a raised line.\n"),
        ("spec.alexWalk&&st==='palla'?2.05:1.3)", "spec.alexWalk&&st==='palla'?2.05:1.75)"),
        ('function mhSheet(M, G, o) {', 'const MH_PLAIN = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];\nfunction mhSheet(M, G, o) {'),
        ("    const m = new T.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; group.add(m); meshes.push(m);\n  };\n",
         """    if (M.f) {
      const n = M.p.length / 3, A = new Float32Array(n * 4), B = new Float32Array(n * 4), H = new Float32Array(n * 3);
      for (let k = 0; k < n; k++) { const q = k * 11; for (let j = 0; j < 4; j++) { A[k * 4 + j] = M.f[q + j]; B[k * 4 + j] = M.f[q + 4 + j]; } for (let j = 0; j < 3; j++) H[k * 3 + j] = M.f[q + 8 + j]; }
      g.setAttribute('mhF', new T.Attribute(A, 4)); g.setAttribute('mhG', new T.Attribute(B, 4)); g.setAttribute('mhH', new T.Attribute(H, 3)); M.f = null;
    } else if (M.limb) g.setAttribute('mhF', new T.Attribute(new Float32Array(M.p.length / 3 * 4), 4));   // not a hanging cloth
    const m = new T.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; group.add(m); meshes.push(m);
  };
"""),
        ('const parts = {torso: mk(), skirt: mk(), neck: mk(), head: mk()}, armU = [mk(), mk()], armL = [mk(), mk()], legU = [mk(), mk()], legL = [mk(), mk()];',
         'const parts = {torso: mk(), skirt: mk(), neck: mk(), head: mk()}, armU = [mk(), mk()], armL = [mk(), mk()], legU = [mk(), mk()], legL = [mk(), mk()];\n  parts.head.f = []; for (const M of [...legU, ...legL]) M.limb = true;'),
        ("  for(let i=1;i<foot.p.length;i+=3)foot.p[i]+=.239;", "  foot.limb=data.limb;\n  for(let i=1;i<foot.p.length;i+=3)foot.p[i]+=.239;"),
        # Speaking: the lids close in the shader, the jaw still moves.
        ("lid:eye*(1.298-y)*unit*.83,", "lid:eye*(1.298-y)*unit*.12,shut:eye?1:0,"),
        ("  const {position,color}=mesh.geometry.attributes;\n  const v=position.array,c=color.array,points=[];",
         "  const {position,color,mhG}=mesh.geometry.attributes;\n  const v=position.array,c=color.array,points=[];"),
        ("      const i=p.i,a=blink*p.eye,", "      if(mhG&&p.shut)mhG.array[p.i/3*4+3]=blink;\n      const i=p.i,a=blink*p.eye,"),
        ("    position.needsUpdate=color.needsUpdate=true;\n  };", "    position.needsUpdate=color.needsUpdate=true;if(mhG)mhG.needsUpdate=true;\n  };"),
        # Skull: a round crown instead of a point.
        ("[cy + hu * 2.66, 0, zh, hu * .56, hu * .54, hu * .86], [cy + hu * 2.82, 0, zh, hu * .1, hu * .1, hu * .14]]",
         "[cy + hu * 2.6, 0, zh - hu * .04, hu * .60, hu * .60, hu * .93], [cy + hu * 2.74, 0, zh - hu * .08, hu * .36, hu * .38, hu * .58], [cy + hu * 2.805, 0, zh - hu * .1, hu * .16, hu * .17, hu * .25], [cy + hu * 2.82, 0, zh - hu * .1, hu * .02, hu * .02, hu * .03]]"),
        (_OLD_HEAD, _read('lifelike_head.js')),
        (ear_old, _read('lifelike_ears.js')),
        (veil_old, _read('lifelike_veil.js')),
        ("if (hd === 'veil') {", "const slipV = variation0(spec);\n    if (hd === 'veil') {"),
        ("const mhRange = (a, b, n) =>", "const variation0 = spec => ((Number(spec.seed) || 0) % 97) * .37;\nconst mhRange = (a, b, n) =>"),
        # Hair that hung through the veil.
        ("if (hasHair && hs === 'long') {", "if (hasHair && hs === 'long' && spec.head !== 'veil') {"),
        ("if (hasHair && hs === 'bun' && !(spec.alexWalk && spec.head==='veil')) {", "if (hasHair && hs === 'bun' && spec.head !== 'veil') {"),
        ("cell: (j, i) => Math.cos(mhRing(20)[i]) > .2 ? null : hair});", "fur: hair, cell: (j, i) => Math.cos(mhRing(20)[i]) > .2 ? null : hair});"),
        ("mhSheet(H, BL.grid, {axis: BL.axis, color: hair});", "mhSheet(H, BL.grid, {axis: BL.axis, color: hair, fur: hair});"),
        ("mhSheet(H, BL.grid, {axis: BL.axis, color: beardC});", "mhSheet(H, BL.grid, {axis: BL.axis, color: beardC, fur: beardC});"),
        # The shader itself.
        ('n.vertexShader="varying vec3 mhLP;\\n"+n.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\\nmhLP=position;"),n.fragmentShader="varying vec3 mhLP;\\n"+n.fragmentShader',
         'n.vertexShader="varying vec3 mhLP;attribute vec4 mhF,mhG;attribute vec3 mhH;varying vec4 mhFv,mhGv;varying vec3 mhHv;\\n"+n.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\\nmhLP=position;mhFv=mhF;mhGv=mhG;mhHv=mhH;"),n.fragmentShader="varying vec3 mhLP;varying vec4 mhFv,mhGv;varying vec3 mhHv;\\n"+n.fragmentShader.replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\\nroughnessFactor=mix(roughnessFactor,.10,clamp(mhGloss,0.,1.));")'),
        ('uniform vec2 uRes;\n`+wn:"")', 'uniform vec2 uRes;\n`+wn+`' + HELPERS + '`:"")'),
        (fig, _glsl('lifelike_face.glsl') + fig[len('#include <color_fragment>'):]),
        ("mhCloth = smoothstep(.084, .108, mhR);", "mhCloth = smoothstep(.084, .108, mhR) * step(.5, mhFv.w) * step(mhFv.w, 1.5);"),
        ("step(mhC.b * 1.10, mhC.g) *", "step(mhC.b * 1.10, mhC.g) * (1. - mhFur) *"),
        # The drawn weave turned into a chequer at some distances.
        ("  float mhThread = (sin(mhLP.y * 1500.) * .5 + sin((mhLP.x + mhLP.z) * 1500.) * .5) * (1. - smoothstep(.0004, .0016, mhPx));\n  diffuseColor.rgb *= mix(1., .80 + .40 * mhFold + .045 * mhThread, mhCloth);",
         "  diffuseColor.rgb *= mix(1., .80 + .40 * mhFold, mhCloth);"),
        ("mhFold*smoothstep(.02,.004,mhPx),.030);", "mhFold*smoothstep(.02,.004,mhPx),.030);\nif(mhFv.w>1.5)normal=mh_bump(-vViewPosition,normal,mhFurH*smoothstep(.0035,.0006,mhPx),.0055);"),
    ] + body_edits()


def body_edits():
    return [
        # ---- face: a rounded nose with wings, closed lips
        ("noseOn = ss(.74, .82, Y) * (1 - ss(1.4, 1.52, Y));\n  const my = .52;",
         "noseOn = ss(.70, .87, Y) * (1 - ss(1.38, 1.56, Y));\n  const my = .52;"),
        ("d += (.05 + .3 * Math.pow(noseT, 1.2)) * g(X, 0, .09 + .1 * noseT) * noseOn;               // the nose\n  d += .08 * g(ax, .17, .08) * g(Y, .82, .07);",
         "d += (.06 + .29 * Math.pow(noseT, 1.15)) * g(X, 0, .085 + .052 * noseT) * noseOn;           // the nose\n  d += .095 * g(ax, .155, .062) * g(Y, .848, .062);"),
        ("- .035 * g(Y, my, .016) * (1 - ss(.22, .34, ax));", "- .020 * g(Y, my, .022) * (1 - ss(.20, .32, ax));"),
        ("const beardT = beard === 'short' ? .0045 : beard === 'none' ? 0 : .01;", "const beardT = beard === 'short' ? .0021 : beard === 'none' ? 0 : .0068;"),
        ("[2.6, 1.02], [3.1416, .88]]);", "[2.6, .76], [3.1416, .55]]);"),
        # ---- neck: fuller at the nape and spreading into the shoulders
        ("[[-.03, 0, -.008, .038, .032, .036, .95], [.02, 0, -.004, .031, .026, .03, .95], [.06, 0, .002, .028, .024, .027, .95], [.09, 0, .006, .026, .022, .026, .95]]",
         "[[-.03, 0, -.008, .058, .034, .034, .9], [-.008, 0, -.007, .045, .031, .034, .92], [.012, 0, -.004, .034, .027, .032, .95], [.04, 0, 0, .030, .025, .033, .95], [.065, 0, .002, .029, .024, .036, .95], [.09, 0, .004, .029, .022, .040, .95]].map(q => q.map((v, k) => k === 3 ? v * (f ? .90 : 1) : v))"),
        ("const L = mhLoft(nk, mhRange(-.03, .09, 6), mhRing(14));", "const L = mhLoft(nk, mhRange(-.03, .09, 8), mhRing(16));"),
        ("tone: (j,i)=>1-.28*mhBell(j,4,1.6)*(.65+.35*Math.cos(L.meta[j][i][0]))-.18*mhBell(j,2,1)});",
         "tone: (j,i)=>{const c=Math.cos(L.meta[j][i][0]),a=Math.abs(L.meta[j][i][1]);return 1-.26*mhBell(j,6.4,2.2)*(.65+.35*c)-.16*mhBell(j,1,1)-(c>0?.12*mhBell(a,.004,.006)*mhBell(j,2.6,1.2)-.07*mhBell(a,.014-.0012*j,.004):0)}});"),
        # ---- shoulders: the caps of the arms sit under the slope of the garment
        ("          if(upperArm){\n", "          if(upperArm){\n            {const w=mhStep(-.035,.006,t);a[1]+=w*((t>0?-.42*t:0)-.0015-.40*s*a[0]);}\n"),
        ("[.272, 0, -.004, W(.12, .108), W(.054, .052), W(.056, .054), .72],\n    [.292, 0, -.006, W(.083, .076), W(.045, .044), W(.047, .046), .8],\n    [.305, 0, -.006, W(.044, .04), W(.036, .034), W(.04, .038), .92]];",
         "[.268, 0, -.004, W(.103, .092), W(.054, .052), W(.056, .054), .76],\n    [.283, 0, -.006, W(.091, .081), W(.046, .045), W(.049, .048), .8],\n    [.296, 0, -.006, W(.066, .060), W(.040, .038), W(.044, .042), .88],\n    [.308, 0, -.006, W(.043, .039), W(.034, .032), W(.040, .038), .94]];"),
        (".256, .272, .284, .294, .305];", ".256, .268, .276, .284, .291, .298, .308];"),
        # The tops of the caps face up: measured from inside the shoulder.
        ("    // upper arm: the limb, and the sleeve over it\n", "    const capAxis = L => (j, i) => { const q = L.axis(j, i); return q[1] > -.04 ? [q[0], q[1] - .04 - q[1] * .6, q[2]] : q; };\n    // upper arm: the limb, and the sleeve over it\n"),
        ("mhSheet(U, UL.grid, {axis: UL.axis,", "mhSheet(U, UL.grid, {axis: capAxis(UL),"),
        ("mhSheet(U, SL.grid, {axis: SL.axis,", "mhSheet(U, SL.grid, {axis: capAxis(SL),"),
        ("mhSheet(U, ML.grid, {axis: ML.axis,", "mhSheet(U, ML.grid, {axis: capAxis(ML),"),
        # a sleeve is wider than the arm in it, down to the elbow
        ("const UL = mhLoft(uk, [", "const UL = mhLoft(fabricLong ? uk.map(q => q.map((v, k) => k > 2 ? v * (1.12 + .10 * mhStep(-.03, -.18, q[0])) : v)) : uk, ["),
        ("a[0]*=1+.084*cap-.056*taper+.046*biceps-.066*hollow;\n            a[2]*=1+.103*cap+.12*biceps-.054*hollow;",
         "a[0]*=1+.084*cap-.056*taper+.046*biceps-(cloth?0:.066)*hollow;\n            a[2]*=1+.103*cap+.12*biceps-(cloth?0:.054)*hollow;"),
        ("  d += .06 * g(Y, my + .07, .04) * (1 - ss(.18, .32, ax)) + .07 * g(Y, my - .07, .05)", "  d += .047 * g(Y, my + .058, .045) * (1 - ss(.18, .32, ax)) + .054 * g(Y, my - .062, .055)"),
        # Folds follow the way round the body. The old lattice left level bars.
        ("  vec2 mhF = vec2(mhLP.x * 27. + mhLP.y * 2.1, mhLP.z * 27. - mhLP.y * 1.6);\n",
         "  vec2 mhF = mhLP.xz / max(mhR, .001) * 3.4 + .32 * vec2(sin(mhLP.y * 8. + mhLP.x * 9.), cos(mhLP.y * 6.5 - mhLP.z * 8.)) + 7.;\n"),
        # The city's linen: no level bars, and not on heads or feet.
        ("      float cloth=smoothstep(.054,.095,radius);", "      float cloth=smoothstep(.054,.095,radius)*step(.5,mhFv.w)*step(mhFv.w,1.5);"),
        ("float attenuation=1.-smoothstep(.006,.028,length(fwidth(axLocal)));", "float attenuation=1.-smoothstep(.0009,.0024,length(fwidth(axLocal)));"),
        ("float weave=1.+(.075*fibre+.055*sin(st.y*268.))*attenuation;", "float weave=1.+.075*fibre*attenuation;"),
        # ---- a turned neck edge and a belt that lies over the gathers
        ("  // the belt over the tunic, with the cloth drawn over it\n",
         """  if (!bare && !armor) {
    const nf = mhCurve(upper), edge = mhRing(24).map(th => { const v = mhSec(nf, .308), [a, b] = mhSection(v, th); return [a, .3075 - .004 * Math.max(0, Math.cos(th)), v.cz + b]; });
    edge.push(edge[0]); mhTubeAlong(parts.torso, edge, .0024, dim(d.neckBand ? lin(d.neckBand) : tunic, .93), 6);
  }
  // the belt over the tunic, with the cloth drawn over it
"""),
        ("const bk = [[.058, 0, 0, W(.09, .083), W(.065, .061), W(.065, .063), .9], [.08, 0, 0, W(.09, .083), W(.065, .061), W(.065, .063), .9]];\n    const L = mhLoft(bk, [.058, .08], mhRing(28));",
         "const bk = [.0565, .0585, .069, .0795, .0815].map((t, k) => { const e = [.90, 1, 1.012, 1, .90][k]; return [t, 0, 0, W(.0975, .089) * e, W(.0715, .067) * e, W(.0725, .069) * e, .9]; });\n    const L = mhLoft(bk, bk.map(q => q[0]), mhRing(28));"),
        ("[.05, 0, -.002, W(.096, .098), W(.068, .068), W(.074, .078), .9],\n    [.085, 0, 0, W(.09, .084), W(.064, .06), W(.066, .062), .9]]",
         "[.05, 0, -.002, W(.0935, .092), W(.067, .066), W(.071, .073), .9],\n    [.066, 0, -.001, W(.0885, .082), W(.063, .06), W(.065, .062), .9],\n    [.085, 0, 0, W(.080, .073), W(.056, .053), W(.056, .054), .9]]"),
        # deeper, uneven folds towards the hem
        ("return k * k * (.0085 * Math.sin(th * foldK + foldP + 1.4 * Math.sin(th * 3)) + .004 * Math.sin(th * 17 + 2.1)) + .0025 * k; };",
         "return k * k * (.0105 * Math.sin(th * foldK + foldP + 1.4 * Math.sin(th * 3)) + .0045 * Math.sin(th * 17 + 2.1)) + .0025 * k; };"),
        # ---- thighs stay inside the skirt
        ("[-.08, 0, 0, R * .94, R * .94, R * .98], [0, s * .004, -.006, R * 1.04, R, R * 1.12], [.05, s * .006, -.008, R * .96, R * .9, R * 1.05]];",
         "[-.08, -s * .002, 0, R * .88, R * .90, R * .94], [0, -s * .008, -.006, R * .76, R * .84, R * .92], [.05, -s * .012, -.008, R * .52, R * .6, R * .7]];"),
        # ---- roundels: concentric rings instead of a mosaic of squares
        ("function mhPatch(M, loft, th0, t0, dth, dt, colour, o = {}) {\n",
         "function mhPatch(M, loft, th0, t0, dth, dt, colour, o = {}) {\n  if (o.square !== undefined) return mhRoundel(M, loft, th0, t0, dth, dt, colour, o);\n"),
        ("// A small patch laid on a surface (a roundel, a square)", _read('lifelike_roundel.js') + "// A small patch laid on a surface (a roundel, a square)"),
        # ---- feet
        ("    if (shoe === 'sandal') {\n", _read('lifelike_toes.js') + "    if (shoe === 'sandal') {\n"),
        ("fy + .01, .028, .006, .008, .8], [.116, s * .003, fy + .008, .016, .004, .006, .8]];\n    const closed = shoe === 'shoe' || shoe === 'boot';",
         "fy + .01, .028, .006, .008, .8], [.116, s * .003, fy + .008, .016, .004, .006, .8]];\n    const closed = shoe === 'shoe' || shoe === 'boot';\n    if (!closed) { fkz[5] = [.094, s * .003, fy + .010, .029, .0075, .008, .85]; fkz[6] = [.103, s * .002, fy + .007, .022, .004, .005, .85]; }"),
        ("mhLoft(footKeys, mhRange(-.034, .116, 12), mhRing(12), {axis: 'z', relief: closed ? null : (th, t) => t > .095 ? .0012 * Math.sin(Math.sin(th) * 14) : 0});",
         "mhLoft(footKeys, mhRange(-.034, closed ? .116 : .103, 12), mhRing(12), {axis: 'z'});"),
    ]


def people(name, body, restore=False):
    if name != 'mihr3d-engine.js':
        return body
    pairs = edits()
    for old, new in reversed(pairs) if restore else pairs:
        a, b = (new.encode(), old.encode()) if restore else (old.encode(), new.encode())
        if restore and body.count(a) == 0 and body.count(b) == 1:
            continue
        if body.count(a) != 1:
            raise ValueError(f'People edit did not match uniquely: {a[:120]!r} ({body.count(a)})')
        body = body.replace(a, b, 1)
    return body
