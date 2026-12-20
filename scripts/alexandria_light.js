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
  const route={value:null};
  wrap(materials.world,'lime',s=>{
    s.uniforms.axRoad=route;
    s.fragmentShader='uniform highp sampler2D axRoad;\n'+s.fragmentShader;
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
        // Field coordinates in 8 m cells. Only the street surface receives
        // a second network of joints. Copings and cut slabs have real edges.
        vec2 p=plane;
        bool deck=abs(vWPos.y-.065)<.0015 && k<2.5;
        bool pharos=p.y<279.5 && p.x<448.;
        bool wharf=abs(p.x-407.)<14.1 && p.y<281. && p.y>279.31;
        bool avenue=abs(p.y-402.)<2.51 && abs(p.x-437.)<37.5;
        bool quayRoad=p.y>285. && p.y<399.5 && abs(p.x-407.)<2.5;
        bool alongX=avenue || wharf || abs(p.y-297.)<2.5 || abs(p.y-332.)<2.5;
        vec2 road=alongX?p-vec2(437.,avenue?402.:wharf?280.:p.y<310.?297.:332.)
                         :p.yx-vec2(352.,407.);
        float lane=3.;
        if(p.y>16. && p.y<292. && p.x>272. && p.x<412.)
          lane=texture2D(axRoad,(p-vec2(272.,16.))/vec2(140.,276.)).r*3.;
        bool mole=pharos && p.y>=159.5 && abs(p.x-279.5-(p.y-164.5)*4./11.)<11.;
        float fromRoad=pharos?lane:abs(road.y);
        float axis=pharos?1.02:avenue?.875:quayRoad?.63:.81;
        // Wind carries sand over the shoulders at different rates. Keep the
        // centreline steady through the curves instead of painting stripes.
        float tooth=mh_noise(p*31.7+.28*coarse);
        float drift=mh_noise(p*vec2(.42,.28)+.095*tooth);
        float crown=fromRoad-axis;
        if(pharos)crown+=.135*(patina-.5)+.18*(drift-.5)+.055*(tooth-.5);
        float transition=max(.012,min(.16,px*.68));
        float paved=1.-smoothstep(-transition,transition,crown);
        if(!(avenue||quayRoad||pharos||alongX))paved=.48;
        if(wharf)paved=0.;
        float lod=1.-smoothstep(.023,.115,px);
        float fine=1.-smoothstep(.002,.012,px);
        float grit=mh_noise((p-vec2(340.,246.))*311.)*fine+.5*(1.-fine);
        float fines=mix(.5,grain,nearTex);
        float dune=mh_noise(p*.51+.17*patina);
        float gritBed=.45*patina+.27*coarse+.19*tooth+.09*fines;
        float chips=smoothstep(.66,.92,.58*fines+.42*grit)*nearTex;
        float flecks=smoothstep(.67,.85,.45*tooth+.33*fines+.22*grit);
        // Dark polygonal street blocks, rectangular limestone on pedestrian
        // margins. Use the second nearest stone to soften each broken arris.
        float joint=1.,tone=.5,split=0.,relief=1.;
        if(lod>0. && deck && (!pharos || lane<1.46)){
          vec2 q=road*vec2(5.4,7.35);
          if(paved>.01 || pharos){
            q=(pharos?p-vec2(315.,148.):road)*vec2(10.8,12.4);
            q+=vec2(.16*sin(q.y*.72),.18*sin(q.x*.83))+.083*(tooth-.5);
            vec2 cell=floor(q),f=fract(q),local=vec2(0.);
            float first=8.,second=8.;
            for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
              vec2 offset=vec2(float(i),float(j)),id=offset+cell;
              float seed=mh_hash12(id);
              vec2 delta=offset+.16+.68*vec2(seed,mh_hash12(id.yx+31.16))-f;
              float d=dot(delta,delta);
              if(d<first){
                second=first;first=d;tone=seed;local=delta;
              }else second=min(second,d);
            }
            joint=.48*(second-first);
            // Occasional smaller replacement pieces and hairline fractures.
            float line=abs(dot(local,vec2(.81,tone*2.-1.))+.069*(tooth-.5)+.14);
            split=step(.88,tone)*(1.-smoothstep(.003,.018+px*6.,line))*nearTex;
          }else{
            q+=.075*vec2(tooth-.5,coarse-.5);
            q.x+=2.8*mh_hash12(vec2(floor(q.y),6.8))+.16*sin(q.x*1.9);
            vec2 g=min(fract(q),1.-fract(q))*vec2(1.36,1.);
            joint=min(g.x,g.y)-.34*max(0.,.13-g.x-g.y);
            tone=mh_hash12(floor(q));
          }
          joint-=.023*(fines-.44)+.027*(tooth-.5)+.039*chips;
          relief=smoothstep(.004,.107,joint);
        }
        float aa=min(.17,px*mix(3.2,5.5,paved));
        float seam=(1.-smoothstep(.002,.032+aa,joint))*.035/(.035+aa)*lod;
        float bevel=(1.-relief)*lod;
        float stone=(tone-.5)*lod;
        float pale=smoothstep(.19,.85,patina*.68+dune*.32);
        vec3 flags=vec3(.57,.478,.341)+stone*vec3(.14,.143,.148);
        vec3 basalt=mix(vec3(.164,.163,.16),vec3(.337,.302,.246),pale)
                   +stone*vec3(.164,.152,.134);
        vec3 dust=mix(vec3(.33,.23,.142),vec3(.71,.55,.34),dune*.56+gritBed*.44);
        float wind=mh_noise(p*vec2(1.95,.71)+patina*.77);
        float silt=smoothstep(.43,.72,.41*gritBed+.36*wind+.23*dune);
        float runoff=1.-smoothstep(.003,.041+transition,abs(crown-.021));
        float lip=1.-smoothstep(.045,.089+transition,abs(crown-.139));
        float margin=smoothstep(.015,.37,crown);
        float scrub=smoothstep(-.34,.26,crown+.18*(coarse-.5));
        float sand=clamp(.09+silt*(.49+.31*scrub)+.12*seam+.16*scrub,0.,1.);
        float sweep=mh_noise(road*vec2(.7,4.1)+.11*coarse);
        float laneCentre=pharos?.47:axis*.54+.049*sin(road.x*.86)+.067*(sweep-.5);
        float line=abs(abs(fromRoad-laneCentre)-.094);
        float polished=(1.-smoothstep(.006,.038+transition,line))*smoothstep(.25,.71,sweep+.12*patina)*paved;
        vec3 rock=mix(flags,basalt,paved);
        if(pharos){
          // A scuffed, compacted crossing with pale battered shoulders.
          rock=mix(flags,vec3(.341,.278,.186)+stone*.16,paved);
          float scuff=smoothstep(.30,.66,.61*wind+.39*drift);
          lip*=.47*scuff;
          float seaEdge=mole?smoothstep(5.4,10.6,abs(p.x-279.5-(p.y-164.5)*4./11.)+1.6*(drift-.52)):0.;
          float swale=mh_noise(vec2((p.x-.364*p.y)*1.41,p.y*.39)+.33*patina);
          float scree=smoothstep(.34,.73,.41*swale+.24*coarse+.35*tooth)*seaEdge;
          dust*=.92+.22*drift+.23*(swale-.5)-.14*seaEdge;
          dust=mix(dust,vec3(.235,.191,.145)+.21*fines,scree*.8);
          chips+=.34*scree;
          sand=max(sand,.22+.27*wind+.58*margin);
          sand*=1.-.23*lip;
          runoff*=.47;
        }else if(!(avenue||quayRoad||alongX)){
          lip=0.;runoff=0.;sand*=.67;
        }
        if(wharf){lip=0.;runoff=0.;sand*=.64;}
        float masonry=deck?1.:0.;
        rock=mix(diffuseColor.rgb*.81,rock,masonry);
        float kerb=lip*masonry;
        float cut=runoff*masonry;
        float value=1.+.29*(coarse-.5)+.16*(tooth-.5)+.28*(fines-.5)+.29*(grit-.5);
        dust*=value-.27*chips+.28*flecks;
        base=mix(rock,vec3(.565,.479,.324)+stone*.12,kerb);
        base*=value*(1.-.52*seam-.22*bevel-.36*split-.21*chips+.15*flecks);
        base=mix(base,dust,min(1.,sand))*(1.-.43*cut-.17*polished+.06*kerb);
        mhHeight=(.51*relief-.19*split+.176*stone)*(1.-sand)+.23*kerb-.36*cut
                 +.19*coarse+.16*tooth+.096*fines+.05*grit-.115*chips+.074*flecks;
        mhBump=.0036;mhRough=.72+.15*sand-.21*polished+.09*(patina-.5);
        if(avenue && abs(road.x)<12.5){
          float shaft=length(vec2(abs(mod(road.x,1.25)-.625),abs(road.y)-2.2));
          float arcade=smoothstep(2.52,2.95,abs(road.x+5.));
          base*=1.-arcade*(.23*smoothstep(1.61,2.49,abs(road.y))
                     +.46*(1.-smoothstep(.11,.33,shaft)));
          if(abs(road.y)>1.71875 && k<2.5)
            base*=.62+.38*smoothstep(.066,.068,vWPos.y);
        }
        if(mole || wharf){
          float waterline=mole?10.98-abs(p.x-279.5-(p.y-164.5)*4./11.):p.y-279.37;
          float wet=1.-smoothstep(.01,.65,waterline+.32*(tooth-.45)+.52*(patina-.45));
          float salt=1.-smoothstep(.0,.133,abs(waterline-.46+.26*(coarse-.4)));
          base*=1.-.37*wet+.13*salt;mhRough-=.23*wet;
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
    route.value?.dispose();route.value=null;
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
      float toe=abs(fp.x-279.5-(fp.y-164.5)*4./11.)-11.29;
      float bank=smoothstep(159.5,162.,fp.y)*(1.-smoothstep(277.,279.5,fp.y))*(1.-smoothstep(1.,6.,toe));
      shore=mix(shore,1.-smoothstep(-.15,1.6,toe+.14*ripple),bank);
      float froth=bank*(1.-smoothstep(.06,.27,abs(toe+.24*ripple)));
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
      sea=mix(sea,vec3(.74,.92,.87),crest*lod*(.12+.57*edge+.13*shore+.63*froth));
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
    if(active&&!route.value)route.value=mhPharosDistance();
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
