  // Street life for the city maps: market stalls with awnings and goods, bread ovens (tannur) and water jars at
  // house fronts, washing on lines, donkeys with panniers (camels in desert and Syrian towns), goats, and shade
  // trees of the region (sycamore fig in Egypt, olive in Syria and Palestine, tamarisk in Mesopotamia).
  // Objects stand off the tile centres and below the walk-height threshold, so the walkable ground is unchanged.
  function townLife(zone,p){
    if(zone.indoor||zone.isDistrict||zone.monumentSite||zone.isSeaVoyage||!zone.grid)return;
    const th=zone.theme||'',egypt=/egypt|alexandria|redsea/.test(th)||['egypt','alexandria'].includes(p.mode),levant=/levant/.test(th),meso=/mesopotamia/.test(th),desert=/desert|arabia/.test(th)||p.mode==='oasis';
    let s=[...zone.id].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
    const taken=new Set([...(zone.landmarks||[]),...(zone.npcs||[]),...(zone.districtDoors||[]),...(zone.specialDoors||[]),zone.innDoor,zone.houseDoor].filter(Boolean).map(q=>q.x+','+q.y));
    const at=(x,y)=>zone.grid[y]?.[x]||'',isHouse=c=>'#BMHC'.includes(c)&&c!=='',free=c=>'.SG'.includes(c)&&c!=='';
    const fronts=[],opens=[],greens=[];
    for(let y=1;y<10;y++)for(let x=1;x<15;x++){
      const c=at(x,y);if(!free(c)||taken.has(x+','+y))continue;
      if(isHouse(at(x,y-1)))fronts.push({x,y});else if(c==='G')greens.push({x,y});else opens.push({x,y});
    }
    const pick=(list)=>list.length?list.splice(Math.floor(rnd()*list.length),1)[0]:null;
    const cloth=egypt?['#c9b48a','#9c4f3a','#ecdfc4','#4f6f7a']:meso?['#7d3b32','#c7a46c','#3f5b6e','#e2d3b4']:['#a8483a','#d8c9a4','#56707a','#8a6d3a'];
    // market stalls (2–3) in front of houses nearest the main path
    const byPath=fronts.slice().sort((a,b)=>Math.abs(a.x-7.5)-Math.abs(b.x-7.5)+(rnd()-.5)*3);
    for(let k=0;k<Math.min(3,byPath.length);k++){
      const f=byPath[k];fronts.splice(fronts.indexOf(f),1);const x=f.x,z=f.y-.18,col=cloth[k%cloth.length];
      withMaterial(5,()=>{for(const dx of [-.38,.38])for(const dz of [-.22,.22])cone(x+dx,0,z+dz,.022,.02,mt(2.1),'#6b5236',6);
        box(x,mt(.8),z,.84,.05,.44,'#7a6448');for(const dx of [-.3,.3])box(x+dx,0,z+.18,.05,mt(.8),.05,'#6b5236');});
      withMaterial(6,()=>{for(let i=0;i<6;i++)quad([x-.43+i*.143,mt(2.1),z-.26],[x-.43+(i+1)*.143,mt(2.1),z-.26],[x-.43+(i+1)*.143,mt(1.85),z+.3],[x-.43+i*.143,mt(1.85),z+.3],i%2?col:'#e6d8b8');});
      withMaterial(0,()=>{const goods=k%3;for(let i=0;i<4;i++){const gx=x-.3+i*.2;
        if(goods===0)cone(gx,mt(.8)+.025,z,.08,.06,.07,'#8a6a3c',9),cone(gx,mt(.8)+.095,z,.06,.02,.05,i%2?'#a33f2c':'#c7a24a',8);
        else if(goods===1)jar(gx,mt(.8)+.025,z,.55,i%2?'#a06a48':'#8d5c40');
        else box(gx,mt(.8)+.025,z,.15,.06+.03*(i%2),.3,cloth[(i+1)%cloth.length]);}});
    }
    // bread ovens and water jars by doors
    for(let k=0;k<Math.min(4,fronts.length);k++){
      const f=pick(fronts);if(!f)break;const x=f.x+(rnd()<.5?-.32:.32),z=f.y-.3;
      withMaterial(0,()=>{if(k%2===0){cone(x,0,z,.17,.12,.32,'#9b6a48',12);cone(x,.32,z,.07,.07,.02,'#2b211b',10);}
        else{jar(x,.02,z,1.05,'#a06a48');jar(x+.16,.02,z+.08,.8,'#b08661');}});
    }
    // washing on a line between two poles
    for(let k=0;k<Math.min(2,fronts.length);k++){
      const f=pick(fronts);if(!f)break;const x=f.x,z=f.y-.36;
      withMaterial(5,()=>{for(const dx of [-.42,.42])cone(x+dx,0,z,.016,.014,mt(1.9),'#6b5236',6);box(x,mt(1.85),z,.86,.008,.008,'#5a4834');});
      withMaterial(6,()=>{for(let i=0;i<3;i++)box(x-.26+i*.26,mt(1.2),z,.18,mt(.62),.012,cloth[(i+k)%cloth.length]);});
    }
    // animals on open ground at the edges of tiles
    const animal=(x,z,camel,dir)=>withMaterial(6,()=>{
      const body=camel?'#b48a5c':'#8a7d6e',H=camel?mt(1.9):mt(1.0),L=camel?.62:.42;
      for(const a of [-1,1])for(const b of [-1,1])box(x+a*L*.32*dir,0,z+b*.07,.035,H*.62,.035,body);
      box(x,H*.62,z,L,H*.3,.2,body);
      if(camel){cone(x-.05*dir,H*.92,z,.09,.02,mt(.45),body,8);box(x+L*.55*dir,H*.75,z,.07,H*.45,.07,body);box(x+L*.7*dir,H*1.15,z,.18,.08,.09,body);}
      else{box(x+L*.55*dir,H*.75,z,.07,H*.35,.08,body);box(x+L*.68*dir,H*1.0,z,.18,.1,.1,body);for(const e of [-1,1])box(x+L*.62*dir,H*1.1,z+e*.03,.02,.1,.02,body);
        for(const e of [-1,1])box(x,H*.5,z+e*.16,.22,.2,.08,'#9a7a4c');}
    });
    const nAn=Math.min(opens.length,desert||meso||levant?3:2);
    for(let k=0;k<nAn;k++){const o=pick(opens);if(!o)break;animal(o.x+(rnd()<.5?-.3:.3),o.y+(rnd()<.5?-.28:.28),(desert||meso||zone.id==='palmyra')&&k===0,rnd()<.5?1:-1);}
    if(opens.length&&!meso){const o=pick(opens);for(let i=0;i<3;i++)withMaterial(6,()=>{const x=o.x-.25+i*.22,z=o.y+.3-(i%2)*.12,c=i===1?'#3a332c':'#d9cfbd';for(const a of [-1,1])for(const b of [-1,1])box(x+a*.06,0,z+b*.035,.02,.12,.02,c);box(x,.12,z,.17,.09,.09,c);box(x+.1,.17,z,.06,.06,.05,c);});}
    // shade trees of the region on green tiles
    for(let k=0;k<Math.min(3,greens.length);k++){
      const g=pick(greens);if(!g)break;const x=g.x+(rnd()<.5?-.28:.28),z=g.y+(rnd()<.5?-.28:.28);
      withMaterial(8,()=>{
        if(levant){cone(x,0,z,.07,.05,mt(1.6),'#6f6656',7);cone(x,mt(1.4),z,.36,.05,mt(1.7),'#7d8a63',9);cone(x+.1,mt(1.9),z+.05,.24,.04,mt(1.1),'#8a9670',8);} // olive
        else if(meso){cone(x,0,z,.05,.04,mt(1.4),'#6a5a44',6);cone(x,mt(1.1),z,.3,.08,mt(2.4),'#7b8460',9);} // tamarisk
        else{cone(x,0,z,.09,.07,mt(2.2),'#6c5a42',8);cone(x,mt(2),z,.5,.1,mt(2.2),'#5f7a46',10);cone(x-.12,mt(2.6),z+.1,.32,.06,mt(1.3),'#6b8650',9);} // sycamore fig
      });
    }
  }
