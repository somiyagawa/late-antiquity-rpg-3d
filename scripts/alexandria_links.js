// Older 16 by 11 city boards are still the authoritative source for record,
// person and debate IDs. Project them onto the walkable streets at runtime.
// Do not edit the source dictionaries used for historical and save validation.
const mhCityLinks=(()=>{
  const id='alexandria_polis',port='district_alexandria_harbour',palace='alexandria_q_brucheion',market='v13_alex_bookmarket';
  const districts=new Map([
    ['alexandria',{at:[437,402],people:[[441,401],[434,403],[428,401],[443,403],[450,401],[425,403]],records:[[433,401],[440,403],[444,401],[418,403],[453,403],[447,403]]}],
    [port,{at:[407,287],people:[[410,284],[402,285]],records:[[399,282],[405,283],[413,283]]}],
    [palace,{at:[522,252],people:[[521,249],[523,254]],records:[[521,256],[523,248]]}],
    [market,{at:[407,352],people:[[406,349],[408,355],[406,358]],records:[[406,354],[408,347],[408,360]]}]
  ]);
  let source,view;
  function field(z){
    if(z?.id!==id)return z;
    if(source===z)return view;
    const city=Object.defineProperties({},Object.getOwnPropertyDescriptors(z));
    city.npcs=z.npcs.slice();city.landmarks=z.landmarks.slice();
    // Rack and capsae against the east frontage, off the bookseller's tile.
    // Both the renderer and street collision use this same placement.
    city.bookStall={x:409.34,y:352.38,scale:.242};
    city.districtDoors=z.districtDoors.filter(d=>!districts.has(d.target));
    const key=(x,y)=>x+','+y;
    const used=new Set([...city.npcs,...city.landmarks,...city.districtDoors,...z.furniture,z.spawn].filter(Boolean).map(q=>key(q.x,q.y)));
    for(const {at} of districts.values())used.add(key(...at));
    // Keep new interactions off the centre line of the road and away from
    // existing furniture. Every person needs a free square to talk from.
    const place=([cx,cy])=>{
      const free=(x,y)=>z.grid[y]?.[x]==='.'&&!used.has(key(x,y));
      for(let r=0;r<=12;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){
        const x=cx+i,y=cy+j;
        if(!free(x,y)||!(free(x+1,y)||free(x-1,y)||free(x,y+1)||free(x,y-1)))continue;
        used.add(key(x,y));return {x,y};
      }
      throw Error('No free street at '+key(cx,cy));
    };
    for(const [zone,{people,records,at}] of districts){
      const old=resolveGameZone(zone);if(!old)continue;
      for(const [list,spots] of [['npcs',people],['landmarks',records]]){
        for(const [i,p] of (old[list]||[]).entries()){
          if(city[list].some(q=>q.id===p.id))continue;
          city[list].push({...p,...place(spots[i]||at),streetSource:zone});
        }
      }
    }
    const link=(target,at,title)=>{
      if(!resolveGameZone(target)||city.districtDoors.some(d=>d.target===target))return;
      const door=resolveGameZone(port)?.districtDoors?.find(d=>d.target===target);
      city.districtDoors.push({...door,target,...place(at),title:door?.title||title,label:target==='v15_med_ship'?title:(door?.label||title)});
    };
    link('v15_med_ship',[416,283],'海路・ガザのマイウマへ');
    link('inn_alexandria',[435,404],'旅人の宿');
    link('house_alexandria',[428,404],'書簡を預かる家');
    source=z;view=city;return city;
  }
  function arrival(target,from){
    const z=INTERIOR_ZONES[id];
    if(!districts.has(target)||!z?.spawn)return null;
    const city=field(z);
    // Prefer the matching actual doorway on re-entry, then the relevant
    // neighbourhood. An intentional city warp always lands on the avenue.
    const door=city.districtDoors.find(d=>d.target===from);
    let [x,y]=districts.get(target).at;
    if(door){x=door.x;y=door.y}
    if(target==='alexandria'&&districts.has(from)&&from!==target)[x,y]=districts.get(from).at;
    const open=(x,y)=>city.grid[y]?.[x]==='.'&&!city.npcs.some(n=>n.x===x&&n.y===y)&&!city.furniture.some(n=>n.x===x&&n.y===y);
    for(const [dx,dy] of (door?[[0,1],[0,-1],[1,0],[-1,0],[0,0]]:[[0,0],[0,1],[1,0],[0,-1],[-1,0]])){
      if(open(x+dx,y+dy))return {zoneId:id,x:x+dx,y:y+dy};
    }
    return {zoneId:id,x:z.spawn.x,y:z.spawn.y};
  }
  function exits(z){
    if(z.id!==id)return z.exits;
    const routes={};
    for(const [dir,target] of Object.entries({left:'road_libya_coast',up:'w_piraeus',right:'road_delta_west',down:'lake_delta_north'})){
      const door=z.districtDoors.find(d=>d.target===target);
      if(door&&door.spawn)routes[dir]={target,...door.spawn};
    }
    return routes;
  }
  // A return may be a ramp, a side exit or a door marked on the ground.
  // Keep the original transition functions so wardens and entry tiles apply.
  function returnPath(z){
    if(z.id===id||(!z.indoor&&!z.isDistrict))return {menu:true};
    const paths=[];
    for(const [dir,e] of Object.entries(z.exits||{})){
      if(e&&resolveGameZone(e.target))paths.push({dir,target:e.target});
    }
    const doors=(z.districtDoors||[]).filter(d=>resolveGameZone(d.target));
    for(const target of [z.siteGateFrom,z.parentZone,z.parentCity]){
      if(!target||target===z.id)continue;
      const ramp=paths.find(p=>p.target===target);
      if(ramp)return ramp;
      const door=doors.find(d=>d.target===target);
      if(door)return {door,target};
    }
    // Consecutive sections of the Theban avenue share the same distant parent.
    const back=doors.find(d=>d.target==='thebes_dromos_1'&&z.id==='thebes_dromos_2'||
                            d.target==='thebes_dromos_2'&&z.id==='thebes_dromos_3');
    if(back)return {door:back,target:back.target};
    if(paths.length===1)return paths[0];
    if(!paths.length&&doors.length&&doors.every(d=>d.target===doors[0].target))
      return {door:doors[0],target:doors[0].target};
    return paths.find(p=>p.dir==='down')||{menu:true};
  }
  function returnFromField(){
    const z=getCurrentZone(),path=returnPath(z);
    if(path.menu)return openTravelMenu();
    if(path.dir)return travelThroughExit(path.dir,z.id);
    useDoor(z,path.door);
  }
  function useDoor(z,d){
    if(z.id!==state.zoneId||!z.districtDoors?.includes(d))return;
    haltNavigation();
    document.getElementById('campMenuModal').classList.add('hidden');
    enterDistrictDoor(z,d.x,d.y);
    document.getElementById('fieldExitBtn').focus();
  }
  function doorChoices(z,wrap){
    // Region links are already appended by regions-expansion.js.
    if(Object.values(exits(z)||{}).some(Boolean)||!returnPath(z).menu)return;
    const seen=new Set();
    for(const d of z.districtDoors||[]){
      const to=resolveGameZone(d.target);
      if(!to||d.regionConnection||seen.has(d.target))continue;
      seen.add(d.target);
      const button=document.createElement('button');
      button.type='button';button.className='travelExitChoice';
      button.textContent=d.title||to.title;
      button.onclick=()=>useDoor(z,d);
      wrap.appendChild(button);
    }
  }
  // The small-room painter decorates every tile. For the 870-wide city
  // only visit the current viewport, using the same click transform.
  function plan(ctx,city,camera,size){
    const {offsetX,offsetY,width,height,scale}=camera,t=size*scale;
    const l=Math.max(0,Math.floor(-offsetX/t)),r=Math.min(city.grid[0].length,Math.ceil((width-offsetX)/t));
    const u=Math.max(0,Math.floor(-offsetY/t)),b=Math.min(city.grid.length,Math.ceil((height-offsetY)/t));
    const rect=(color,x,y,w,h)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
    ctx.save();
    for(let j=u;j<b;j++)for(let i=l;i<r;i++){
      const ch=city.grid[j][i],x=i*size,y=j*size,n=(i*37+j*13+i*j)%7;
      if(ch==='~'){
        rect('#377a88',x,y,size+1,size+1);
        rect('#68a29f',x+4+n*5,y+18+n*6,28,2);
      }else if(ch==='.'){
        rect('#c2a780',x,y,size+1,size+1);
        rect(n<3?'#e9d1aa':'#e1c79f',x+1,y+1,size-2,size-2);
        if(city.grid[j-1]?.[i]==='L')rect('#4633284d',x,y,size,13);
        if(city.grid[j][i-1]==='L')rect('#46332840',x,y,10,size);
      }else{
        rect('#764f3f',x,y,size+1,size+1);
        rect(ch==='#'?'#978374':n<3?'#b46d4c':'#ad6549',x+1,y+1,size-2,size-5);
        if(city.grid[j-1]?.[i]!==ch)rect('#f2d195',x,y,size,5);
        if(city.grid[j][i-1]!==ch)rect('#dab278',x,y,5,size);
      }
    }
    for(const {x,y} of city.furniture)if(x>=l&&x<r&&y>=u&&y<b)
      rect('#836242',x*size+10,y*size+12,size-20,size-21);
    for(const {x,y} of city.districtDoors){
      ctx.save();ctx.translate((x+.5)*size,(y+.5)*size);ctx.rotate(Math.PI/4);
      rect('#175056',-24,-24,48,48);rect('#ffdb83',-16,-16,32,32);ctx.restore();
    }
    ctx.restore();
  }
  return {field,arrival,exits,plan,returnPath,returnFromField,doorChoices};
})();
