"""Reversible hosted-only surface, sky and daylight refinements.

Geometry, plans, wall texts and colours documented in the game stay as they
are. Weathering, folds and leaves are generic, not evidence for a given place.
"""

LEAF = r"""
// Overlapping small leaves on the broad planes of a crown.
float mhLeaves(vec2 uv, out float tone){
  float cover=0.;tone=0.;
  vec2 cell=floor(uv),f=uv-cell;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 o=vec2(float(i),float(j)),id=cell+o;
    float a=mh_hash12(id),b=mh_hash12(id+7.7);
    vec2 d=f-o-vec2(a,b);
    float t=6.2832*mh_hash12(id+3.1),c=cos(t),s=sin(t);
    d=vec2(c*d.x+s*d.y,(c*d.y-s*d.x)*2.1);
    if(dot(d,d)<.46&&a>tone){cover=1.;tone=a;}
  }
  return cover;
}
"""

# Inserted before the surface colour is written. Fades before it can shimmer.
GRAIN = r"""  // Fine grain near the eye, broad weathering across a whole wall.
  if (k > 1.5 && k < 9.5 && (k < 7.5 || k > 8.5)) {
    float px = max(length(dFdx(plane)), length(dFdy(plane)));
    float close = 1. - smoothstep(.003, .022, px);
    float g1 = mh_noise(plane * 61. + 4.7), g2 = mh_noise(plane * 173. + 9.1);
    float grain = g1 * .55 + g2 * .45;
    float broad = mh_fbm(plane * .37 + 23.7);
    base *= 1. + (grain - .5) * .30 * close + (broad - .5) * .30;
    base = mix(base, base * vec3(1.05, .985, .90), smoothstep(.5, .8, mh_noise(plane * .83 + 31.)) * .55);
    if (abs(n.y) < .5) {
      // Rain marks from the top, hand and splash marks near the ground.
      float run = mh_noise(vec2(plane.x * 5.3 + 3., plane.y * .31 + 8.));
      base *= 1. - .16 * smoothstep(.58, .9, run);
      float splash = 1. - smoothstep(.02, .30 + .22 * g1, vWPos.y - uGroundY);
      base = mix(base, base * vec3(.70, .63, .55), splash * .5);
    }
    mhHeight += (grain - .5) * .30 * close; mhBump = max(mhBump, .0032);
  }
"""

FIGURE_COLOUR = r"""#include <color_fragment>
  // Hanging cloth: folds run down the body and deepen towards the hem.
  float mhR = length(mhLP.xz), mhCloth = smoothstep(.084, .108, mhR);
  float mhPx = length(fwidth(mhLP));
  float mhDeep = mix(.55, 1., smoothstep(.05, -.34, mhLP.y));
  vec2 mhF = vec2(mhLP.x * 27. + mhLP.y * 2.1, mhLP.z * 27. - mhLP.y * 1.6);
  float mhFold = (mh_noise(mhF) * .66 + mh_noise(mhF * 2.1 + 5.3) * .34) * mhCloth * mhDeep;
  float mhThread = (sin(mhLP.y * 1500.) * .5 + sin((mhLP.x + mhLP.z) * 1500.) * .5) * (1. - smoothstep(.0004, .0016, mhPx));
  diffuseColor.rgb *= mix(1., .80 + .40 * mhFold + .045 * mhThread, mhCloth);
  diffuseColor.rgb *= 1. + (mh_noise(mhLP.xy * 9. + mhLP.z * 7.) - .5) * .10;
  // Skin lets a little warm light through. Hair and cloth do not.
  vec3 mhC = diffuseColor.rgb;
  float mhSkin = (1. - mhCloth) * step(mhC.g * 1.18, mhC.r) * step(mhC.b * 1.10, mhC.g) * smoothstep(.10, .22, mhC.r) * (1. - smoothstep(.62, .8, mhC.r));"""

SCATTER_COLOUR = r"""#include <color_fragment>
  {
    // Distant houses, boats and animals, in their own coordinates.
    vec3 q = mhSP; vec3 mhN = normalize(cross(dFdx(q), dFdy(q)));
    vec2 pl = abs(mhN.y) > .6 ? q.xz : (abs(mhN.x) > .6 ? q.zy : q.xy);
    float fine = 1. - smoothstep(.01, .06, length(fwidth(q)));
    float grain = mh_noise(pl * 41.) * .6 + mh_noise(pl * 113.) * .4;
    float wash = mh_fbm(pl * .7 + 11.3);
    float green = step(max(diffuseColor.r, diffuseColor.b) * 1.05, diffuseColor.g);
    float run = abs(mhN.y) < .5 ? smoothstep(.55, .9, mh_noise(vec2(pl.x * 4.1, pl.y * .4))) : 0.;
    vec3 c = diffuseColor.rgb;
    c *= 1. + (grain - .5) * .24 * fine + (wash - .5) * .34 - .15 * run * (1. - green);
    // Painted pastel blocks read as toys: bring plaster towards earth.
    float grey = dot(c, vec3(.3, .59, .11));
    c = mix(c, vec3(1.10, .97, .80) * grey, .42 * (1. - green) * smoothstep(.2, .4, grey));
    diffuseColor.rgb = c;
  }"""


def js(text):
    """Text placed inside an existing template literal."""
    assert '`' not in text and '${' not in text and '\\' not in text
    return text


LEAVES = """// Leaf shapes on top of the original crown material, which stays unchanged.
{
  const crown=leaves.onBeforeCompile;
  leaves.onBeforeCompile=shader=>{
    crown(shader);
    shader.vertexShader='varying vec3 vLeafP;varying float vLeafS;\\n'+shader.vertexShader.replace('float gust=','vLeafP=position;vLeafS=sway;\\n    float gust=');
    shader.fragmentShader='varying vec3 vLeafP;varying float vLeafS;\\n'+shader.fragmentShader.replace('#include <common>',()=>'#include <common>\\n'+wn+MH_LEAF)
    .replace('#include <color_fragment>',()=>`#include <color_fragment>
  if(vLeafS>.02 && diffuseColor.g>max(diffuseColor.r,diffuseColor.b)*1.05){
    vec3 fn=normalize(cross(dFdx(vLeafP),dFdy(vLeafP)));
    vec2 uv=(abs(fn.y)>.55?vLeafP.xz:abs(fn.x)>.55?vLeafP.zy:vLeafP.xy)*5.2;
    float px=max(length(dFdx(uv)),length(dFdy(uv))),tone;
    float near=1.-smoothstep(.45,1.1,px);
    float cover=mhLeaves(uv+fn.xz*3.,tone);
    if(cover<.5&&near>mh_hash12(floor(gl_FragCoord.xy)))discard;
    float t=mix(.5,tone,near);
    diffuseColor.rgb*=mix(vec3(.62,.70,.50),vec3(1.42,1.30,.92),t);
  }`);
  };
}
"""
LAMPS = 'const lamps=[],lights=Array.from({length:3},()=>{'

EDITS = {
    'mihr3d-engine.js': [
        ('// Upward surfaces around the traveller,', 'const MH_LEAF=`' + js(LEAF) + '`;\n// Upward surfaces around the traveller,'),
        # The dome kept the position of the last large map. Every smaller
        # town then lay outside it and had a black sky at eye level.
        ('M.visible=!0,It&&It.trueScale&&It.openAir&&M.position.copy(o.position)', 'M.visible=!0,M.position.copy(o.position)'),
        ('c.uNear.value.set(.8,2.2)', 'c.uNear.value.set(C.walk?.05:.8,C.walk?.30:2.2)'),
        # A tilted focus plane makes streets look like a tabletop model.
        ("Te.enabled=!(C.walk&&It?.id==='alexandria_polis')&&", 'Te.enabled=!C.walk&&'),
        ('offset:.3,darkness:.52', 'offset:.3,darkness:.20'),
        ('intensity:.62,luminanceThreshold:.78', 'intensity:.46,luminanceThreshold:.86'),
        ('axLighting(It,a,g,f,d,ne,C.walk);', """axLighting(It,a,g,f,d,ne,C.walk);
if(!ee&&C.walk&&It?.id!=='alexandria_polis'){
  // Clear dry air: a warmer sun, open shade filled by the sky and the ground.
  const day=1-ne.night;
  f.intensity*=1+.16*day;f.color.b*=1-.07*day;
  d.intensity*=1+.42*day;d.color.lerp(hi.setRGB(.55,.73,1),.38*day);d.groundColor.lerp(hi.setRGB(.60,.42,.25),.45*day);
  g.uniforms.uZenith.value.lerp(hi.setRGB(.030,.185,.50),.65*day);
  g.uniforms.uCloudCover.value=Math.max(g.uniforms.uCloudCover.value,.42);
  if(a.fog)a.fog.color.lerp(hi.setRGB(.60,.72,.84),.34*day);
  // Moonlit streets stay readable at eye level.
  f.intensity*=1+.9*ne.night;d.intensity*=1+1.6*ne.night;
}else if(!ee&&C.walk){const day=1-ne.night;f.intensity*=1+.14*day;d.intensity*=1+.18*day}
else if(ee&&C.walk&&It.id==='karnak_hypostyle'){
  // The first court lies open to the sky. Do not light it as a closed room.
  const day=1-ne.night;
  f.color.setRGB(1,.90,.75);f.intensity=.5+2.1*day;
  d.color.setRGB(.50,.64,.90);d.groundColor.setRGB(.44,.31,.19);d.intensity=.35+.75*day;
}"""),
        ('a.environmentIntensity=ee?.55:ne.env*.7', 'a.environmentIntensity=ee?.55:ne.env*(C.walk?.92:.7)'),
        ('C.close?15:24,He=f.shadow.camera', 'C.close?C.walk?11:15:24,He=f.shadow.camera'),
        # Floating motes read as snow at eye level.
        ('Je*(Oe?.55:.75)', 'Je*(Oe?.55:C.walk?.16:.75)'),
        ('  diffuseColor.rgb = base;\n}\n`;', js(GRAIN) + '  diffuseColor.rgb = base;\n}\n`;'),
        # Cloth and skin on every figure.
        ('n.uniforms.uRes=i.uRes),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>\nuniform float uRim;',
         'n.uniforms.uRes=i.uRes),!e&&i.uCut&&(n.vertexShader="varying vec3 mhLP;\\n"+n.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\\nmhLP=position;"),n.fragmentShader="varying vec3 mhLP;\\n"+n.fragmentShader.replace("#include <color_fragment>",()=>`'
         + js(FIGURE_COLOUR) + '`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>\nif(mhCloth>.01)normal=mh_bump(-vViewPosition,normal,mhFold*smoothstep(.02,.004,mhPx),.030);`)),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>\nuniform float uRim;'),
        ('totalEmissiveRadiance += uRimColor * rimF * uRim * diffuseColor.rgb;`)}', 'totalEmissiveRadiance += uRimColor * rimF * uRim * diffuseColor.rgb;${!e&&i.uCut?"totalEmissiveRadiance += diffuseColor.rgb*vec3(.14,.035,.015)*mhSkin*(.35+.65*rimF);":""}`)}'),
        # Houses beyond the walls, boats and animals.
        ('`+Gh+zc),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>\nuniform float uTime, uWind;\nattribute float sway;`).replace("#include <begin_vertex>",`#include <begin_vertex>',
         '`+Gh+zc).replace("#include <color_fragment>",()=>`' + js(SCATTER_COLOUR) + '`),n.fragmentShader="varying vec3 mhSP;\\n"+n.fragmentShader,n.vertexShader="varying vec3 mhSP;\\n"+n.vertexShader.replace("#include <common>",`#include <common>\nuniform float uTime, uWind;\nattribute float sway;`).replace("#include <begin_vertex>",`#include <begin_vertex>\n        mhSP = position;\n        #ifdef USE_INSTANCING\n          mhSP *= vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));\n        #endif'),
        (LAMPS, LEAVES + LAMPS),
    ],
}


def realism(name, body, restore=False):
    pairs = EDITS.get(name, [])
    for old, new in reversed(pairs) if restore else pairs:
        old, new = old.encode(), new.encode()
        if restore:
            if body.count(new) == 0 and body.count(old) == 1:
                continue
            old, new = new, old
        if body.count(old) != 1:
            raise ValueError(f'Realism edit did not match uniquely: {name}: {old[:120]!r} ({body.count(old)})')
        body = body.replace(old, new, 1)
    return body
