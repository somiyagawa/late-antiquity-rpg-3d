// Hook just the field materials. The landscape viewer and other cities keep
// their own lighting. No external textures or extra render pass are required.
function mhPolisFinish(materials,constants){
  const enabled={value:0},skyTint={value:new je()};
  const horizon=new je().setRGB(.39,.67,.84),zenith=new je().setRGB(.027,.21,.51);
  const diffuse=new je().setRGB(.58,.76,1.),bounce=new je().setRGB(.52,.33,.19);
  function wrap(material,id,compile){
    const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
    material.onBeforeCompile=function(shader,renderer){
      previous.call(this,shader,renderer);
      shader.uniforms.axEnabled=enabled;
      shader.uniforms.axSun=constants.uSunDir;
      shader.uniforms.axSky=skyTint;
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>',
        '#include <common>\nuniform float axEnabled;\nuniform vec3 axSun, axSky;\n');
      compile(shader);
      // Guard the HDR bloom chain from degenerate derivatives, which can
      // occur where very small triangles line up with the eye.
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      if(axEnabled>.5){
        if(any(isnan(outgoingLight))||any(isinf(outgoingLight)))outgoingLight=diffuseColor.rgb*.45;
        outgoingLight=clamp(outgoingLight,vec3(0.),vec3(16.));
      }
      #include <opaque_fragment>`);
    };
    material.customProgramCacheKey=()=>key+'-polis-'+id;
  }
  for(const k of ['scatter','scatterDouble','foliage'])wrap(materials[k],k,()=>{});
  wrap(materials.world,'lime',s=>{
    s.fragmentShader=s.fragmentShader.replace('diffuseColor.rgb = base;',`
    if(axEnabled>.5){
      // World-locked surface grain. High frequencies fade before subpixel scale.
      float px=max(length(dFdx(plane)),length(dFdy(plane)));
      float nearTex=1.-smoothstep(.008,.05,px);
      float grain=mh_noise(plane*81.);
      float coarse=mh_noise(plane*8.3);
      float patina=mh_noise(plane*1.25+coarse*.13);
      if(top && vWPos.y<.19 && k>1.5 && k<4.5){
        // Irregular, worn limestone flags. Avoid repeating the old square
        // paver grid underneath the joints, especially at grazing angles.
        vec2 t=plane*vec2(2.8,4.5);
        t+=.071*(vec2(coarse,mh_noise(plane.yx*10.))-.5);
        t.x+=mh_hash12(vec2(floor(t.y),6.8))*4.;
        vec2 block=floor(t),f=fract(t);
        float lod=1.-smoothstep(.045,.26,px);
        vec2 edge=min(f,1.-f)*vec2(1.6,1.);
        float corner=length(max(vec2(.09)-edge,vec2(0.)));
        float seam=1.-smoothstep(.006,.037+px*1.5,min(edge.x,edge.y)-max(0.,corner-.08)*.5);
        float stone=mh_hash12(block);
        float pores=smoothstep(.68,.9,grain)*nearTex;
        vec3 tone=mix(vec3(.88,.93,.96),vec3(1.10,1.,.86),stone);
        base=diffuseColor.rgb*mix(vec3(.91,.90,.87),tone*(.84+.16*stone),lod);
        base*=1.+.26*(patina-.5)+.19*(coarse-.5)+.23*(grain-.5)*nearTex;
        base*=1.-.45*seam*lod-.18*pores;
        mhHeight=(1.-seam)*lod*.42+nearTex*(.14*grain+.24*coarse-.21*pores);
        mhBump=.0045;mhRough=.71+.17*patina;
      }else if(abs(n.y)<.56 && ((k>1.5 && k<4.5)||abs(k-6.)<.5)){
        float lift=max(vWPos.y-.04,0.);
        float dirt=1.-smoothstep(.015,.25+patina*.18,lift);
        float run=mh_noise(plane*vec2(23.,1.9));
        float chips=smoothstep(.63,.8,coarse*.42+patina*.34+grain*.24)*nearTex;
        base*=vec3(1.03,.99,.945)*(.98+.19*(run-.5)+.18*(coarse-.5)+.28*nearTex*(grain-.5));
        base=mix(base,base*vec3(.61,.52,.42),chips+.52*dirt);
        mhHeight+=nearTex*(.075*grain-.14*chips);mhBump=min(.006,mhBump);
      }
    }
    diffuseColor.rgb=base;`);
  });
  wrap(materials.water,'sea',s=>{
    s.fragmentShader=s.fragmentShader.replace('diffuseColor.a = clamp(mix(.58',`
    if(axEnabled>.5){
      vec3 eye=normalize(cameraPosition-vWPos);
      float range=length(cameraPosition-vWPos);
      float shore=1.-smoothstep(0.,.36,depth);
      float bands=mh_noise(fp*vec2(1.35,3.)+vec2(-.17,.09)*uTime);
      float glint=mh_noise(fp*vec2(5.,18.)+vec2(.73,-.34)*uTime);
      float ripple=(bands-.5)*.78+(glint-.5)*.36*(1.-smoothstep(6.,36.,range));
      vec3 sea=mix(vec3(.004,.095,.136),vec3(.009,.29,.263),shore*.8+bands*.16);

      float fresnel=pow(1.-clamp(eye.y+.19*ripple,0.,1.),4.);
      sea=mix(sea,axSky*vec3(.24,.44,.54),fresnel*.53);
      // Estimate the silhouette reflected by the large berthed hull.
      vec2 q=fp-vec2(405.,277.8);
      float hull=1.-smoothstep(3.05,3.6,abs(q.x+.22*ripple));
      hull*=1.-smoothstep(.9,1.95,abs(q.y+.45*ripple));
      sea=mix(sea,vec3(.017,.046,.061),hull*.81);
      float whitecap=smoothstep(.57,.81,glint*.51+bands*.49);
      sea=mix(sea,vec3(.59,.76,.72),whitecap*shore*.42);
      diffuseColor.rgb=sea*(.93+.34*ripple);
      diffuseColor.a=.97;
    }else diffuseColor.a = clamp(mix(.58`).replace('roughnessFactor = mix(.045, .75, foam);',`
    roughnessFactor=axEnabled>.5?mix(.22,.5,smoothstep(6.,46.,length(cameraPosition-vWPos))):mix(.045,.75,foam);`)
    .replace('vec3 wn = normalize(vec3(-g.x, 1., -g.y));',`
    if(axEnabled>.5){
      float lod=1.-smoothstep(5.,45.,length(cameraPosition-vWPos));
      g*=.14+.49*lod;
      g+=vec2(.022,.034)*sin(dot(p,vec2(5.7,12.1))+uTime*1.3)*lod;
    }
    vec3 wn = normalize(vec3(-g.x, 1., -g.y));`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    if(axEnabled>.5){
      vec3 eye=normalize(cameraPosition-vWPos);
      vec3 ray=normalize(vec3(eye.x,-eye.y,eye.z));
      float spark=max(0.,dot(ray,-normalize(axSun)));
      float lift=1.-smoothstep(.06,.45,eye.y);
      totalEmissiveRadiance+=axSky*vec3(.011,.036,.059)*lift;
      totalEmissiveRadiance+=vec3(1.,.78,.48)*pow(spark,60.)*max(0.,fn-.48)*3.8*(1.-uNight);
    }`);
  });
  wrap(materials.figure,'linen',s=>{
    s.vertexShader='varying vec3 axLocal;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\naxLocal=position;');
    s.fragmentShader='varying vec3 axLocal;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    if(axEnabled>.5){
      vec2 st=vec2(atan(axLocal.x,axLocal.z+.0001),axLocal.y);
      float radius=length(axLocal.xz);
      float attenuation=1.-smoothstep(.006,.028,length(fwidth(axLocal)));
      float cloth=smoothstep(.054,.095,radius);
      float fold=sin(st.x*19.+st.y*5.+sin(st.x*6.-st.y*17.)*.9);
      float crease=pow(max(0.,.5+fold*.5),4.);
      float fibre=sin(st.x*154.)*sin(st.y*1350.);
      float weave=1.+(.075*fibre+.055*sin(st.y*268.))*attenuation;
      diffuseColor.rgb*=mix(1.,weave*(1.035-.25*crease+.04*sin(st.x*9.)),cloth);
      float lower=1.-smoothstep(-.46,-.23,st.y);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.85,.77,.69),lower*cloth);
    }`);
  });
  function lights(zone,scene,sky,sun,hemi,hour,walk){
    const active=zone?.id==='alexandria_polis';
    enabled.value=active?1:0;
    if(!active){constants.uRim.value=.32;return;}
    const day=1-hour.night,warmth=1-Math.min(1,Math.max(0,(Xe.y-.03)*1.8));
    const u=sky.uniforms;
    u.uHorizon.value.lerp(horizon,day*(1-warmth)*.86);
    u.uZenith.value.lerp(zenith,day*.93);
    u.uCloudCover.value=.78;u.uHaze.value*=.57;
    skyTint.value.copy(u.uHorizon.value);
    if(scene.fog&&walk&&!(te.b>.2)){
      scene.fog.near=7;scene.fog.far=zone.__mhAt?.z<300?460:116;
      scene.fog.color.copy(u.uHorizon.value).multiplyScalar(.81);
    }
    sun.color.r*=1+.07*day;sun.color.b*=1-.09*day;
    hemi.color.lerp(diffuse,day*.48);
    hemi.groundColor.lerp(bounce,day*.4);
    hemi.intensity*=1.14;
    constants.uRim.value=.19;
  }
  return lights;
}
