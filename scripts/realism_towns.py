"""Reversible hosted-only sky, wall and ground surfaces for the towns.

Runs last. Only the drawing of surfaces changes: plaster loss, cracks, pebbles
and drifted sand are generic weathering, not evidence for a given place.
"""

HELPERS = r"""
// Scattered pebbles: height, tone, presence.
vec3 mhStones(vec2 p, float amount) {
  vec2 c = floor(p), f = p - c; vec3 r = vec3(0.);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = vec2(float(i), float(j)), id = c + o;
    if (mh_hash12(id) > amount) continue;
    vec2 k = o + .2 + .6 * vec2(mh_hash12(id + 3.1), mh_hash12(id + 8.3)) - f;
    float t = 6.2832 * mh_hash12(id + 5.5), a = cos(t), b = sin(t);
    k = vec2(a * k.x + b * k.y, (a * k.y - b * k.x) * (1.15 + .8 * mh_hash12(id + 1.9)));
    float s = mix(.09, .36, mh_hash12(id + 12.7) * mh_hash12(id + 2.2));
    float h = 1. - dot(k, k) / (s * s);
    if (h > r.x) r = vec3(h, mh_hash12(id + 6.6), 1.);
  }
  return r;
}
// Shrinkage cracks in dried mud: the borders of irregular cells.
float mhCracks(vec2 p, float px) {
  p += .34 * vec2(mh_noise(p * 2.3), mh_noise(p * 2.3 + 9.1)) + .07 * vec2(mh_noise(p * 11.), mh_noise(p * 11. + 4.));
  vec2 c = floor(p), f = p - c; float d1 = 9., d2 = 9.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = vec2(float(i), float(j));
    float d = length(o + vec2(mh_hash12(c + o), mh_hash12(c + o + 17.3)) - f);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
  }
  return (1. - smoothstep(.0, .022 + px * 1.5, d2 - d1)) * (1. - smoothstep(.015, .06, px));
}
"""

MUD_OLD_A = """    vec2 b = plane * vec2(5.8, 17.6); b.x += mod(floor(b.y), 2.) * .5;
    vec2 t = fract(b); float edge = min(min(t.x, 1. - t.x) * 3., min(t.y, 1. - t.y));
    float brick = mh_hash12(floor(b));
    float lodB = 1. - smoothstep(.25, .8, max(fwidth(b.x), fwidth(b.y)));
    float fyG = vWPos.y - uGroundY;
    float keep = mh_noise(plane * 1.7) * .75 + mh_noise(plane * 7.) * .3 - (1. - smoothstep(.05, .9, fyG)) * .22;
    float plaster = smoothstep(.36, .52, keep);
    float joint = (1. - smoothstep(.06, .16, edge)) * (1. - plaster) * lodB;
    vec3 mud = base * (.8 + .2 * brick * lodB + .1 * (1. - lodB));
    float streak = smoothstep(.55, .95, mh_noise(vec2(plane.x * 11., plane.y * .9)));
    float trowel = mh_noise(plane * vec2(3., 9.));
    vec3 pl = base * (1.03 + .07 * (trowel - .5)) * (1. - .13 * streak);
    pl *= 1. - .18 * smoothstep(.36, .44, keep) * (1. - smoothstep(.44, .56, keep));
    base = top ? base * (.92 + .1 * weather) : mix(mix(mud, mud * .62, joint), pl, plaster);
    mhHeight = top ? weather : (plaster * (.7 + .1 * trowel) + (1. - plaster) * (1. - joint) * .45); mhBump = top ? .006 : .014; mhRough = .96;
"""
MUD_NEW_A = """    float pxw = max(length(dFdx(plane)), length(dFdy(plane))), nearW = 1. - smoothstep(.004, .02, pxw);
    vec2 b = plane * vec2(5.8, 17.6);
    b += (vec2(mh_noise(plane * 9.), mh_noise(plane * vec2(4., 9.) + 6.)) - .5) * vec2(.10, .34);
    b.x += mod(floor(b.y), 2.) * .5 + .16 * mh_hash12(vec2(floor(b.y), 3.));
    vec2 t = fract(b); float edge = min(min(t.x, 1. - t.x) * 3., min(t.y, 1. - t.y)) + (mh_noise(plane * 47.) - .5) * .13;
    float brick = mh_hash12(floor(b));
    float lodB = 1. - smoothstep(.25, .8, max(fwidth(b.x), fwidth(b.y)));
    float fyG = vWPos.y - uGroundY;
    // The render breaks off along a ragged edge and stands proud of the bricks.
    float keep = mh_noise(plane * 1.7) * .75 + mh_noise(plane * 7.) * .3 - (1. - smoothstep(.05, .9, fyG)) * .22 + (mh_noise(plane * 27.) - .5) * .11;
    float soft = pxw * 1.6, plaster = smoothstep(.405 - soft, .435 + soft, keep);
    float joint = (1. - smoothstep(.05, .17, edge)) * (1. - plaster) * lodB;
    float crumb = mh_noise(plane * 39.) * .6 + mh_noise(plane * 97.) * .4;
    vec3 mud = base * vec3(.90, .84, .76) * (.78 + .26 * brick * lodB + .13 * (1. - lodB) + .22 * (crumb - .5) * nearW);
    float streak = smoothstep(.60, .95, mh_noise(vec2(plane.x * 17. + 1.5 * mh_noise(plane * 2.), plane.y * .9)));
    // Strokes of the hand and the float, chopped straw, later patching.
    float turn = 6.2832 * mh_noise(plane * .9 + 2.); vec2 sw = vec2(cos(turn) * plane.x + sin(turn) * plane.y, cos(turn) * plane.y - sin(turn) * plane.x);
    float trowel = mh_noise(sw * vec2(3.2, 15.)) * .6 + mh_noise(plane * 5.3) * .4;
    float straw = smoothstep(.80, .92, mh_noise(sw.yx * vec2(120., 17.))) * nearW;
    float mend = smoothstep(.60, .64, mh_noise(plane * .85 + 51.));
    float crack = mhCracks(plane * 1.55, pxw * 1.55) * smoothstep(.42, .66, mh_noise(plane * .7 + 17.));
    vec3 pl = base * (1.03 + .17 * (trowel - .5) + .10 * (crumb - .5) * nearW) * (1. - .15 * streak);
    pl *= mix(vec3(1.), vec3(.90, .885, .87), mend); pl += pl * straw * .20;
    pl *= 1. - .50 * crack;
    // Shade under the broken edge.
    mud *= 1. - .34 * smoothstep(.33, .405, keep);
    base = top ? base * (.90 + .1 * weather + .12 * (crumb - .5)) : mix(mix(mud, mud * .60, joint), pl, plaster);
    mhHeight = top ? weather + .3 * crumb : (plaster * (.90 + .07 * trowel - .34 * crack + .16 * crumb) + (1. - plaster) * ((1. - joint) * .42 + .16 * crumb)); mhBump = top ? .006 : .021; mhRough = .97;
"""

SAND_OLD = """    float grit = smoothstep(.975, .995, mh_hash12(floor(plane * 23.)));
    base = mix(base, base * .62, grit * .5);
    mhHeight = sand + grit; mhBump = .006; mhRough = 1.;
"""
SAND_NEW = """    float pxg = max(length(dFdx(plane)), length(dFdy(plane))), nearG = 1. - smoothstep(.006, .034, pxg);
    float grit = 0., trod = 0.;
    if (top && nearG > .01) {
      // Pebbles in drifts, and earth scuffed by feet and hooves.
      float drift = smoothstep(.40, .74, mh_noise(plane * .9 + 27.));
      vec3 s1 = mhStones(plane * 5.5, .10 + .34 * drift), s2 = mhStones(plane * 19. + 3.7, .18 + .52 * drift);
      vec3 st = s1.x > .02 ? s1 : s2 * vec3(.55, 1., 1.);
      float lit = smoothstep(0., .55, st.x);
      base *= 1. - .20 * smoothstep(-.9, 0., s1.x) * step(s1.x, .02) * s1.z * nearG;
      base = mix(base, base * mix(vec3(.70, .68, .66), vec3(1.20, 1.15, 1.06), st.y) * (.72 + .36 * lit), step(.02, st.x) * nearG);
      grit = clamp(st.x, 0., 1.) * 1.7 * nearG;
      trod = mh_noise(plane * 6.1 + 1.6 * mh_noise(plane * 2.2)) * .7 + mh_noise(plane * 13.) * .3;
      base *= 1. + (trod - .5) * .17 * nearG;
    }
    mhHeight = sand * .8 + trod * 1.5 + grit; mhBump = .0095; mhRough = 1.;
"""

SLAB_OLD = """    vec2 b = plane * vec2(3.1, 4.3); b.x += mod(floor(b.y), 2.) * .5;
    vec2 t = fract(b); float edge = min(min(t.x, 1. - t.x), min(t.y, 1. - t.y));
    float stone = mh_hash12(floor(b));
    float joint = 1. - smoothstep(.018, .06, edge);
    base *= .80 + .28 * stone;
    base = mix(base, base * .52, joint);
    float wear = mh_noise(plane * 13.);
    mhHeight = (1. - joint) * (.65 + .35 * wear); mhBump = .014; mhRough = .84;
"""
SLAB_NEW = """    float pxs = max(length(dFdx(plane)), length(dFdy(plane))), nearS = 1. - smoothstep(.008, .045, pxs);
    vec2 b = plane * vec2(3.1, 4.3) + (vec2(mh_noise(plane * 1.9), mh_noise(plane * 1.9 + 7.)) - .5) * .16;
    b.x += mod(floor(b.y), 2.) * .5 + .34 * (mh_hash12(vec2(floor(b.y), 5.)) - .5);
    vec2 id = floor(b), t = fract(b);
    float edge = min(min(t.x, 1. - t.x) * 1.35, min(t.y, 1. - t.y)) + (mh_noise(plane * 21.) - .5) * .045;
    float stone = mh_hash12(id), wear = mh_noise(plane * 13.) * .55 + mh_noise(plane * 41.) * .45;
    float joint = (1. - smoothstep(.012, .045 + pxs * 2., edge)) * mix(.45, 1., nearS);
    float round = smoothstep(0., .16, edge);
    vec3 ground = base;
    base *= (.84 + .24 * stone) * mix(vec3(1.03, 1., .95), vec3(.97, 1., 1.03), mh_hash12(id + 9.1)) * (.90 + .10 * round) * (1. + .20 * (wear - .5) * nearS);
    // A few slabs have cracked through; sand has blown over others.
    float ca = 6.2832 * mh_hash12(id + 2.6); vec2 cp = t - .5;
    float split = (1. - smoothstep(.006, .022 + pxs * 2., abs(dot(cp, vec2(cos(ca), sin(ca))) + .10 * (mh_noise(plane * 9.) - .5)))) * step(.80, mh_hash12(id + 13.7)) * nearS;
    float gap = max(joint, split * .7);
    float sandy = top ? smoothstep(.50, .70, mh_fbm(plane * .62 + 3.3) + .20 * joint + .10 * (wear - .5)) : 0.;
    base = mix(base, base * .58, gap);
    base = mix(base, ground * vec3(1.07, .97, .83) * (.93 + .16 * (mh_noise(plane * 33.) - .5)), sandy * .82);
    mhHeight = mix((1. - gap) * (.62 + .24 * round + .20 * wear), .70 + .12 * wear, sandy * .85); mhBump = .017; mhRough = mix(.80, 1., sandy);
"""

SKY_OLD = """    vec2 uv = d.xz/(h+.12);
    vec2 drift = vec2(uTime*.006,uTime*.0022);
    float c = mh_fbm(uv*.9+drift)*.65+mh_fbm(uv*2.7-drift*1.7)*.35;
    float cover = smoothstep(.72-uCloudCover*.36,.98,c);
    cover *= smoothstep(.0,.22,h);
    vec3 lit = uCloudColor*(.78+.55*pow(sd,3.))+uSunColor*pow(sd,10.)*.6*sunVis;
    col = mix(col, lit*mix(1.,.55,uNight), cover*.82);
"""
SKY_NEW = """    // Broken cloud with a bright side towards the sun and a shaded base,
    // under a thin high veil drawn out by the wind.
    vec2 uv = d.xz/(h+.15);
    vec2 drift = vec2(uTime*.005,uTime*.0019), q = uv*.62+drift;
    vec2 w = vec2(mh_fbm(q*1.4+3.1),mh_fbm(q*1.4+11.7));
    float fine = mh_fbm(q*4.3+w*1.6);
    float n = mh_fbm(q+w*.85)*.74+fine*.26;
    float edge = .665-uCloudCover*.19;
    float cover = smoothstep(edge,edge+.13,n);
    vec2 toSun = normalize(uSunDir.xz+vec2(1e-4))*.13;
    float n2 = mh_fbm(q+toSun+w*.85)*.74+fine*.26;
    float side = clamp(.55+(n-n2)*4.2,0.,1.), deep = smoothstep(edge+.05,edge+.32,n);
    vec3 bright = mix(uCloudColor*1.12,uSunColor*.55+uCloudColor*.55,.45*sunVis);
    vec3 lit = mix(mix(uCloudColor,uHorizon,.55)*.74,bright,side)*(1.-.24*deep*(1.-side));
    lit += uSunColor*pow(sd,10.)*.5*sunVis*(1.-.6*deep);
    float veil = mh_fbm(vec2(uv.x*.34+uv.y*.22,uv.y*1.5-uv.x*.9)+w*.5+drift*.6);
    col = mix(col,uCloudColor*1.02,smoothstep(.50,.86,veil)*.34*smoothstep(.02,.30,h)*(1.-uNight*.8));
    col = mix(col, lit*mix(1.,.42,uNight), cover*.90*smoothstep(.015,.17,h));
"""

LIME_OLD = """    float worn = smoothstep(.5, .8, mh_noise(plane * 2.6) + mh_noise(plane * 13.) * .16 + (1. - smoothstep(.05, .8, fyG)) * .18);
"""
LIME_NEW = """    float pxl = max(length(dFdx(plane)), length(dFdy(plane))), nearL = 1. - smoothstep(.004, .02, pxl);
    float worn = smoothstep(.60, .68, mh_noise(plane * 2.6) + (mh_noise(plane * 13.) - .5) * .22 + (mh_noise(plane * 37.) - .5) * .10 + (1. - smoothstep(.05, .8, fyG)) * .16);
    float sweep = mh_noise(vec2(plane.x * 4. + plane.y * 1.7, plane.y * 15. - plane.x * 5.)), speck = mh_noise(plane * 71.) * .5 + mh_noise(plane * 151.) * .5;
    float hair = top ? 0. : mhCracks(plane * 1.25 + 3., pxl * 1.25) * smoothstep(.46, .68, mh_noise(plane * .8 + 33.));
    base *= (1. + .13 * (sweep - .5) + .10 * (speck - .5) * nearL) * (1. - .42 * hair);
"""

FOLD_OLD = "  float mhFold = (mh_noise(mhF) * .66 + mh_noise(mhF * 2.1 + 5.3) * .34) * mhCloth * mhDeep;\n"
FOLD_NEW = """  float mhFold = (mh_noise(mhF) * .66 + mh_noise(mhF * 2.1 + 5.3) * .34) * mhCloth * mhDeep;
  {
    // The yarn close to, dust at the hem.
    float yarn = (mh_noise(mhLP.xy * vec2(420., 900.) + mhLP.z * 300.) + mh_noise(mhLP.xy * vec2(900., 380.) + mhLP.z * 300.) - 1.) * (1. - smoothstep(.0007, .0022, mhPx));
    diffuseColor.rgb *= 1. + .13 * yarn * mhCloth;
    float hem = smoothstep(-.30, -.46, mhLP.y + .05 * mh_noise(mhLP.xz * 31.)) * mhCloth;
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.80, .72, .61), hem * .7);
    // Dyed wool still returns a little of every colour, also in blue shade.
    diffuseColor.rgb = max(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.3, .59, .11))) * vec3(.36, .31, .27) * mhCloth);
  }
"""

EDITS = [
    # The trunk of the body is narrow front to back, so its cloth was missed there.
    ("parts.head.f = []; for (const M of [...legU, ...legL]) M.limb = true;",
     "parts.head.f = []; for (const M of [...legU, ...legL]) M.limb = true; parts.torso.wear = (spec.dress || {}).style !== 'wrap'; parts.skirt.wear = true;"),
    ("    } else if (M.limb) g.setAttribute(", "    } else if (M.wear) { const F = new Float32Array(M.p.length / 3 * 4); for (let k = 0; k < F.length; k += 4) F[k] = F[k + 3] = 1; g.setAttribute('mhF', new T.Attribute(F, 4)); }\n    else if (M.limb) g.setAttribute("),
    ("mhCloth = smoothstep(.084, .108, mhR) * step(.5, mhFv.w) * step(mhFv.w, 1.5);", "mhCloth = max(smoothstep(.084, .108, mhR), step(.5, mhFv.x)) * step(.5, mhFv.w) * step(mhFv.w, 1.5);"),
    (LIME_OLD, LIME_NEW), (FOLD_OLD, FOLD_NEW),
    ('`+wn+(e.noCut?`#define MH_NO_CUT', '`+wn+MH_TOWN+(e.noCut?`#define MH_NO_CUT'),
    (';function po(i,e,t){for(let n of t)', ';const MH_TOWN=`' + HELPERS + '`;function po(i,e,t){for(let n of t)'),
    ('`+wn+Hh).replace("#include <lights_fragment_begin>",Tt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );\n\t\tdirectLight.color *= mhShade;`)).replace("#include <color_fragment>"',
     '`+wn+MH_TOWN+Hh).replace("#include <lights_fragment_begin>",Tt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );\n\t\tdirectLight.color *= mhShade;`)).replace("#include <color_fragment>"'),
    (MUD_OLD_A, MUD_NEW_A), (SAND_OLD, SAND_NEW), (SLAB_OLD, SLAB_NEW), (SKY_OLD, SKY_NEW),
    # Ashlar: joints filled with dust, not ruled in black.
    ("      base = mix(base, base * .58, joint);\n      base *= 1. - .1 * smoothstep(.55, .95, mh_noise(vec2(plane.x * 7., plane.y * .6)));",
     "      base = mix(base, base * mix(.86, .60, smoothstep(.35, .70, mh_noise(plane * 2.3 + 5.))), joint);\n      base *= 1. - .1 * smoothstep(.55, .95, mh_noise(vec2(plane.x * 7., plane.y * .6)));\n      base *= mix(vec3(1.), vec3(.86, .82, .78), smoothstep(.56, .82, mh_fbm(plane * .8 + 61.)) * .6);"),
    # Open country beyond the streets.
    ("        float tHeight = grit * .5 + rip * uRipple * .6 + large * .3;",
     """        float pxt = length(fwidth(p)), nearT = 1. - smoothstep(.01, .06, pxt), stH = 0.;
        diffuseColor.rgb *= .90 + .20 * mh_fbm(p * .35 + 8.);
        if (nearT > .01 && wet < .5) {
          float drift = smoothstep(.42, .75, mh_noise(p * .8 + 13.));
          vec3 s1 = mhStones(p * 4.6, .08 + .30 * drift), s2 = mhStones(p * 17. + 1.9, .14 + .50 * drift);
          vec3 st = s1.x > .02 ? s1 : s2 * vec3(.5, 1., 1.);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vec3(.68, .66, .64), vec3(1.18, 1.13, 1.05), st.y) * (.72 + .36 * smoothstep(0., .55, st.x)), step(.02, st.x) * nearT);
          stH = clamp(st.x, 0., 1.) * nearT;
        }
        float tHeight = grit * .5 + rip * uRipple * .6 + large * .3 + stH * .9;"""),
    # Distant houses: narrow stains and fallen render instead of broad grey bands.
    ("float run = abs(mhN.y) < .5 ? smoothstep(.55, .9, mh_noise(vec2(pl.x * 4.1, pl.y * .4))) : 0.;",
     "float upright = 1. - smoothstep(.03, .10, abs(mhN.y));\n    float run = abs(mhN.y) < .5 ? smoothstep(.62, .95, mh_noise(vec2(pl.x * 13. + 2. * mh_noise(pl), pl.y * .7))) : 0.;"),
    ("c *= 1. + (grain - .5) * .24 * fine + (wash - .5) * .34 - .15 * run * (1. - green);",
     "c *= 1. + (grain - .5) * .24 * fine + (wash - .5) * .26 - .13 * run * (1. - green);\n    float fallen = smoothstep(.565, .60, mh_noise(pl * 1.6 + 7.) * .7 + mh_noise(pl * 6.5) * .3) * upright * (1. - green);\n    float course = step(fract(pl.y * 13.), .16) * fine;\n    c = mix(c, c * vec3(.80, .73, .64) * (1. - .22 * course), fallen * .62);"),
    # Daylight in the towns: the same clear horizon as the city.
    ("  g.uniforms.uCloudCover.value=Math.max(g.uniforms.uCloudCover.value,.42);",
     "  g.uniforms.uCloudCover.value=Math.max(g.uniforms.uCloudCover.value,.66);\n  g.uniforms.uHorizon.value.lerp(hi.setRGB(.46,.70,.95),.86*day);g.uniforms.uCloudColor.value.lerp(hi.setRGB(.95,.95,.96),.6*day);g.uniforms.uHaze.value*=1-.5*day;d.intensity*=1+.14*day;"),
]


def towns(name, body, restore=False):
    if name != 'mihr3d-engine.js':
        return body
    for old, new in reversed(EDITS) if restore else EDITS:
        a, b = (new.encode(), old.encode()) if restore else (old.encode(), new.encode())
        if restore and body.count(a) == 0 and body.count(b) == 1:
            continue
        if body.count(a) != 1:
            raise ValueError(f'Town edit did not match uniquely: {a[:120]!r} ({body.count(a)})')
        body = body.replace(a, b, 1)
    return body
