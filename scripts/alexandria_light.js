// Hook just the field materials. The landscape viewer and other cities keep
// their own lighting. Reflections reuse existing ship geometry.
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
    // Only fabric vertices (plaster + .25). The top edge stays pinned.
    // The small displacement is local to the 40 m city batch.
    s.vertexShader=s.vertexShader.replace('#include <common>',
      '#include <common>\nuniform float axEnabled, axSeconds;\n')
    .replace('#include <begin_vertex>',`#include <begin_vertex>
      if(axEnabled>.5 && abs(kind-6.25)<.01){
        vec3 wp=(modelMatrix*vec4(position,1.)).xyz;
        float tip=1.-smoothstep(.39,.495,wp.y);
        float phase=dot(wp.xz,vec2(8.,6.))-axSeconds*2.2;
        transformed.y+=.00135*tip*(sin(phase)+.55*sin(2.13*phase+.82*axSeconds));
      }`);
    s.uniforms.axSeconds=constants.uTime;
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
        vec2 road=plane-vec2(437.,402.);
        bool avenue=abs(road.y)<2.51 && abs(road.x)<17.5 && k<2.5;
        bool verge=avenue && abs(road.y)>1.71875 && abs(road.x)<12.5;
        vec2 t=avenue?road*vec2(4.35,6.4):plane*vec2(2.8,4.5);
        if(avenue)t.x+=.20*sin(2.7*t.x+.9*floor(t.y));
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
        if(avenue){
          // The colonnade is interrupted by the cross street at cell 86.
          float lateral=abs(road.y), station=abs(mod(road.x,1.25)-.625);
          float arcade=smoothstep(2.52,2.95,abs(road.x+5.));
          float shaft=length(vec2(station,lateral-2.2));
          float shade=arcade*(.26*smoothstep(1.61,2.49,lateral)
                      +.47*(1.-smoothstep(.11,.32,shaft)));
          // The verge has real individual slabs over a shadowed mortar bed.
          if(verge){
            float flag=smoothstep(.066,.068,vWPos.y);
            base=diffuseColor.rgb*(.57+.39*flag+.17*(coarse-.5)+.14*(patina-.5));
            mhHeight=.24*coarse+.15*grain*nearTex;
          }
          // Passing wheels polish interrupted strips, while wind and feet
          // scatter soft ochre-coloured dust into cracks and around bases.
          float sweep=mh_noise(road*vec2(.68,3.4)+.12*coarse);
          float track=abs(abs(lateral-.78-.085*sin(.79*road.x)-.13*(sweep-.5))-.096);
          float worn=(1.-smoothstep(.009,.048+px,track))*smoothstep(.27,.72,sweep+.18*patina);
          float grit=smoothstep(.46,.76,.47*patina+.32*sweep+.21*coarse);
          float dust=grit*(.24+.46*smoothstep(.92,1.98,lateral))+.14*seam*lod;
          vec3 silt=vec3(.52,.348,.187)*(.80+.34*coarse+.26*(grain-.5)*nearTex);
          base=mix(base,silt,dust)*(1.-shade)*(.98+.18*(sweep-.5)-.17*worn);
          mhRough=clamp(.79+.11*dust-.26*worn-.12*sweep,.49,.98);
          mhHeight*=1.-.62*dust-.23*worn;
          mhBump=.0029;
        }
        // Wind-blown shell sand outside the travelled lane. Distances
        // are in field tiles, including the two bends towards the tower.
        if(vWPos.z<281. && vWPos.x<448. && abs(vWPos.y-.065)<.012){
          vec2 p=vWPos.xz;
          float north=abs(p.x-284.)+max(0.,75.-p.y);
          float bend=abs(p.y-75.)+max(0.,max(284.-p.x,p.x-319.));
          float east=abs(p.x-319.)+max(0.,max(40.-p.y,p.y-75.));
          float lane=abs(p.y-(40.-5.*smoothstep(346.,352.,p.x)))+max(0.,319.-p.x);
          float way=min(min(north,bend),min(east,lane));
          float shore=abs(p.x-277.-(p.y-160.)*.333);
          float dune=mh_noise(p*.38+patina*.21);
          float sand=smoothstep(.57,2.15,way+1.23*(patina-.52)+.8*(dune-.49));
          sand=mix(sand,.67*smoothstep(2.6,6.1,shore+patina),smoothstep(156.,166.,p.y));
          sand*=1.-smoothstep(272.,281.,p.y);
          float chip=smoothstep(.66,.86,coarse*.56+grain*.44)*nearTex;
          vec3 soil=mix(vec3(.32,.225,.126),vec3(.68,.545,.327),.66*dune+.34*patina);
          soil*=.85+.28*coarse+.28*(grain-.5)*nearTex-.39*chip;
          base=mix(base,soil,clamp(sand+.19*(patina-.35),0.,1.));
          mhHeight=mix(mhHeight,nearTex*(grain*.28+.38*coarse+.32*chip),sand);
          mhRough+=.09*sand;
        }
      }else if(abs(k-6.25)<.01){
        float fibre=sin(plane.x*327.)*sin(plane.y*295.)*nearTex;
        base=diffuseColor.rgb*(.93+.19*coarse+.16*fibre);
        mhBump=.00065;mhHeight=.15*fibre+.34*grain;mhRough=.95;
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
  // Render only the hulls, rigging and sails below the water plane. Reuse
  // the fleet buffers and the field camera, without a second city pass.
  const reflection={value:null},weight={value:0};
  let boats=null;
  lights.release=()=>{
    weight.value=0;reflection.value=null;
    if(!boats)return;
    boats.target.dispose();boats.paint.dispose();boats=null;
  };
  lights.reflect=(zone,group,camera,renderer,quality)=>{
    weight.value=0;
    if(!enabled.value||!group||!camera||!zone.__mhAt||te.b>.2)return;
    const distance=Math.abs(zone.__mhAt.z-279.5);
    if(distance>32||camera.position.y<-.18)return;
    if(!boats){
      const source=[];
      group.traverse(item=>{
        if(item.isMesh&&(item.name==='ships'||item.name==='ship'))source.push(item);
      });
      if(!source.length)return;
      const scene=new Gn(),paint=new In({vertexColors:true,side:oi,toneMapped:false});
      const mirror=new ei();mirror.scale.y=-1;mirror.position.y=-.50;scene.add(mirror);
      const copies=source.map(obj=>{
        const m=new Gt(obj.geometry,paint);
        m.matrixAutoUpdate=false;mirror.add(m);return m;
      });
      const w=quality>=4096?768:quality>=2048?512:320;
      const target=new Mt(w,Math.round(w*.6),{depthBuffer:true,stencilBuffer:false});
      target.texture.generateMipmaps=false;
      boats={source,scene,paint,copies,target,clear:new je()};
    }
    const {source,scene,paint,copies,target,clear}=boats;
    source.forEach((obj,i)=>{
      obj.updateWorldMatrix(true,false);
      copies[i].matrix.copy(obj.matrixWorld);
      copies[i].matrixWorldNeedsUpdate=true;
      copies[i].visible=obj.visible;
    });
    const old=renderer.getRenderTarget(),alpha=renderer.getClearAlpha(),shadows=renderer.shadowMap.autoUpdate;
    renderer.getClearColor(clear);
    try{
      renderer.shadowMap.autoUpdate=false;
      renderer.setRenderTarget(target);renderer.setClearColor(0,0);
      renderer.clear();renderer.render(scene,camera);
      reflection.value=target.texture;weight.value=Math.min(1,(32-distance)*.125);
    }finally{
      renderer.setRenderTarget(old);renderer.setClearColor(clear,alpha);
      renderer.shadowMap.autoUpdate=shadows;
    }
  };
  wrap(materials.water,'sea',s=>{
    s.uniforms.axMarine=reflection;s.uniforms.axReflect=weight;
    s.vertexShader='varying vec4 axClip;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\naxClip=gl_Position;');
    s.fragmentShader='uniform sampler2D axMarine;uniform float axReflect;varying vec4 axClip;\n'+s.fragmentShader.replace('diffuseColor.a = clamp(mix(.58',`
    if(axEnabled>.5){
      vec3 eye=normalize(cameraPosition-vWPos);
      float range=length(cameraPosition-vWPos);
      float shore=1.-smoothstep(0.,.36,depth);
      float lod=1.-smoothstep(4.,29.,range);
      vec2 drift=vec2(.16,-.1)*uTime;
      float roll=mh_noise(fp*vec2(1.3,4.6)+drift);
      float crossWave=mh_noise(fp*vec2(5.4,13.)-drift*2.4);
      float shortWave=mh_noise(fp*vec2(11.,32.)+drift*3.);
      float ripple=(roll-.5)*.73+((crossWave-.5)*.5+(shortWave-.5)*.25)*lod;
      float crest=smoothstep(.53,.81,roll*.42+crossWave*.39+shortWave*.19);
      float facing=clamp(eye.y+.26*ripple,0.,1.);
      float fresnel=pow(1.-facing,4.);
      float patches=mh_noise(fp*.34+vec2(3.,5.));
      vec3 sea=mix(vec3(.005,.071,.136),vec3(.014,.355,.279),clamp(shore*.51+patches*.61,0.,1.));
      sea*=.73+.44*roll+.52*ripple;
      vec3 skyColour=mix(axSky*vec3(.26,.43,.59),axSky*.72,smoothstep(18.,120.,range));
      sea=mix(sea,skyColour,.58*fresnel);
      vec2 q=fp-vec2(405.,277.8);
      float hull=1.-smoothstep(3.05,3.6,abs(q.x+.22*ripple));
      hull*=1.-smoothstep(.9,1.95,abs(q.y+.45*ripple));
      sea=mix(sea,vec3(.006,.044,.056),hull*.68);
      float edge=1.-smoothstep(.00,.21,abs(q.y-1.7+.084*ripple));
      sea=mix(sea,vec3(.74,.92,.87),crest*lod*(.12+.57*edge+.13*shore));
      diffuseColor.rgb=sea;diffuseColor.a=.985;
    }else diffuseColor.a = clamp(mix(.58`).replace('roughnessFactor = mix(.045, .75, foam);',`
    roughnessFactor=axEnabled>.5?mix(.143,.48,smoothstep(5.,48.,length(cameraPosition-vWPos))):mix(.045,.75,foam);`)
    .replace('vec3 wn = normalize(vec3(-g.x, 1., -g.y));',`
    if(axEnabled>.5){
      float lod=1.-smoothstep(4.,42.,length(cameraPosition-vWPos));
      g*=.12+.54*lod;
      g+=vec2(.023,.048)*sin(dot(p,vec2(4.7,14.7))+uTime*1.3)*lod;
    }
    vec3 wn = normalize(vec3(-g.x, 1., -g.y));`)
    .replace('#include <opaque_fragment>',`
    if(axEnabled>.5){
      vec3 eye=normalize(cameraPosition-vWPos);
      float range=length(cameraPosition-vWPos);
      float r=mh_noise(vWPos.xz*vec2(3.1,16.2)+vec2(uTime*.36,-uTime*.25));
      float d=mh_noise(vWPos.xz*vec2(7.,32.)-uTime*.37);
      float close=1.-smoothstep(8.,38.,range);
      if(axReflect>0. && axClip.w>0.){
        vec2 uv=axClip.xy/axClip.w*.5+.5;
        vec2 offset=vec2(.018*(d-.5),.093*(r-.5)+.032*(d-.5))*(.18+.82*close);
        uv=clamp(uv+offset,.001,.999);
        vec4 m=texture2D(axMarine,uv)*.6+texture2D(axMarine,uv+vec2(0.,.004))*.2+texture2D(axMarine,uv-vec2(0.,.004))*.2;
        float strength=axReflect*(.77-.21*d)*(.44+.56*close);
        vec3 reflected=m.rgb*vec3(.44,.58,.63)*(.22+.78*axSky);
        outgoingLight=outgoingLight*(1.-m.a*strength)+reflected*strength;
      }
      vec3 n=normalize(vec3(.28*(d-.5),1.,.55*(r-.5)));
      float sun=max(0.,dot(reflect(-eye,n),normalize(axSun)));
      vec3 amber=mix(vec3(1.,.50,.18),vec3(1.,.95,.84),smoothstep(.06,.66,axSun.y));
      outgoingLight+=amber*(1.-uNight)*(.24*pow(sun,22.)+4.*pow(sun,270.))*(.18+.82*close);
      outgoingLight+=axSky*vec3(.014,.047,.061)*(1.-smoothstep(.1,.59,eye.y));
    }
    #include <opaque_fragment>`);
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
