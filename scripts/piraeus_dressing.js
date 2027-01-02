  function detailDressing(zone,p){
    const props=sceneDetails(zone).filter(f=>!f.furnitureModel);
    if(zone.id!=='w_piraeus'||!window.__mh3dMesh){
      props.forEach(f=>detailProp(f,p));return;
    }
    const deck=triangles.pierDeck={hulls:[]};
    mhPierControls.set(zone,deck);
    for(const f of props){
      if(f.kind!=='boat'){detailProp(f,p);continue}
      const side=f.x<7?-1:1,x=7+.44*side;
      // Build around the waterline. Both stems point in toward the pier.
      const start=triangles.length;
      MW.boat(0,0,{len:4.6,water:0,flip:side>0,mast:side>0});
      // The harbour water is a continuous sheet. Fit a raised sole below
      // the thwarts so it does not appear to fill the open hull.
      withMaterial(41,()=>{
        const widths=[.076,.202,.273,.315,.335,.315,.273,.202,.076];
        for(let i=0;i<8;i++)for(let j=-2;j<2;j++){
          const a=(i-4)*.25,b=a+.25,w=widths[i]*.5,v=widths[i+1]*.5;
          quad([a,.106,j*w],[a,.106,(j+1)*w],[b,.106,(j+1)*v],[b,.106,j*v],
            j%2?'#946b41':'#805637');
        }
      });
      deck.hulls.push({side,data:new Float32Array(triangles.splice(start))});
      withMaterial(5,()=>{
        cone(x,-.09,9.16,.063,.052,.54,'#755036',8);
        cone(x,.44,9.16,.075,.075,.044,'#543622',8);
        for(let i=0;i<3;i++)cone(x,.33+i*.032,9.16,.064,.064,.029,'#c29c61',8);
      });
    }
  }
