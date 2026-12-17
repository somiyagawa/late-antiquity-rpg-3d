// Hosted optional third-person mode. Uses the game's existing tile, quest,
// conversation and collision state, not a parallel save or a teleport.
const mhWalkView = (() => {
  let enabled = true, sprint = false, manual = false;
  try { enabled = localStorage.getItem('mihr3d.walkView') !== '0'; } catch {}
  let root, toggle, map, hint, last = -Infinity, objectiveZone = '', objectivePoint = null;
  const labels = () => {
    const lang = document.documentElement.lang || 'ja';
    if (lang.startsWith('ja')) return ['徒歩視点','徒歩視点を切り替え（V）','周辺地図を開く','WASD / 矢印: 移動　Shift: 走る　F: 話す　ドラッグ: 見回す','目標','走行中'];
    return ['Walk view','Toggle third-person walk view (V)','Open local guide','WASD / arrows: move · Shift: run · F: interact · drag: look','Objective','Running'];
  };
  function init() {
    if(root)return;
    const field=document.getElementById('viewField'), bar=field.querySelector('.fieldCamBar');
    if(!bar)return;
    toggle=document.createElement('button'); toggle.id='mhWalkToggle'; toggle.type='button';
    toggle.addEventListener('click', () => {set(!enabled); toggle.blur();});
    bar.append(toggle);
    root=document.createElement('div'); root.id='mhWalkHud'; root.hidden=true;
    map=document.createElement('button'); map.type='button';
    const canvas=document.createElement('canvas'); canvas.width=240;canvas.height=240;
    canvas.setAttribute('aria-hidden','true'); map.append(canvas);
    map.addEventListener('click',()=>{ if(!fieldPaused()) openLocalGuide(); });
    hint=document.createElement('span'); hint.className='mhWalkHint';
    root.append(map,hint);field.append(root);
    const css=document.createElement('style'); css.textContent=`
      #mhWalkToggle{font-size:12px!important;white-space:nowrap;color:#ead7a4!important}
      #mhWalkToggle[aria-pressed=true]{background:#26485a!important;border:1px solid #d4bd83!important}
      #mhWalkHud{position:absolute;bottom:22px;left:22px;z-index:23;display:flex;flex-direction:column;align-items:flex-start;gap:7px;pointer-events:none}
      #mhWalkHud[hidden],#viewField:not(.field3d) #mhWalkHud,#viewField.padOpen #mhWalkHud,#viewField.needsRest #mhWalkHud,#viewField:has(#fieldDialogueBoxWrap:not(.hidden)) #mhWalkHud{display:none!important}
      #mhWalkHud button{border:2px solid #e2cda6b0;border-radius:50%;width:148px;height:148px;overflow:hidden;padding:0;background:#112228;box-shadow:0 5px 24px #0009;pointer-events:auto;cursor:pointer}
      #mhWalkHud button:focus-visible{outline:3px solid #fff5d3;outline-offset:3px}
      #mhWalkHud canvas{display:block;width:100%;height:100%}
      .mhWalkHint{color:#f4ead2;font:11px/1.3 system-ui,sans-serif;background:#102023d9;padding:6px 9px;border-radius:6px;max-width:310px}
      @media(max-width:850px){#mhWalkHud{bottom:18px;left:12px}#mhWalkHud button{width:100px;height:100px}.mhWalkHint{display:none}#mhWalkToggle{font-size:10px!important}}
      @media(pointer:coarse){#mhWalkHud{bottom:78px;left:12px}}
      @media(max-height:480px){#mhWalkHud{display:none!important}}
    `;document.head.append(css);
  }
  function set(next) {
    enabled=!!next; sprint=false;manual=false;
    try {localStorage.setItem('mihr3d.walkView',enabled?'1':'0');} catch {}
    last=-Infinity;
    if(root) { root.hidden=!enabled; toggle.setAttribute('aria-pressed',String(enabled)); }
  }
  function active(){return enabled&&window.__field3dActive&&state.currentTab==='field'&&!document.hidden;}
  function tick(zone, yaw) {
    init(); if(!root)return;
    const on=enabled&&window.__field3dActive&&state.currentTab==='field';
    root.hidden=!on; toggle.setAttribute('aria-pressed',String(enabled));
    const l=labels();
    if(toggle.textContent!==l[0]){toggle.textContent=l[0];toggle.title=l[1];toggle.setAttribute('aria-label',l[1]);map.title=l[2];map.setAttribute('aria-label',l[2]);}
    if(!on)return;
    const now=performance.now();
    if(now-last<120)return;last=now;
    const pos=visualPlayer, px=Number.isFinite(pos.x)?pos.x:state.px, py=Number.isFinite(pos.y)?pos.y:state.py;
    const canvas=map.firstElementChild, ctx=canvas.getContext('2d'), C=120;
    if(!ctx)return;
    const k=Math.max(1,Math.min(4,Math.ceil((zone.renderScale||1)/2))), cells=15*k, unit=240/cells;
    const x0=px-cells/2, y0=py-cells/2;
    const X=x=>C+(x-px)*unit, Y=y=>C+(y-py)*unit;
    ctx.fillStyle='#142a30';ctx.fillRect(0,0,240,240);
    for(let y=Math.max(0,Math.floor(y0/k)*k);y<Math.min(zone.grid.length,Math.ceil(y0+cells)+1);y+=k){
      for(let x=Math.max(0,Math.floor(x0/k)*k);x<Math.min(zone.grid[y].length,Math.ceil(x0+cells)+1);x+=k){
        const ch=zone.grid[y][x];
        ctx.fillStyle=ch==='~'?'#385f71':ch==='='?'#b59970':'FRW#BCTHML'.includes(ch)?'#574f46':'^v<>'.includes(ch)?'#9bb49c':'SG'.includes(ch)?'#687a5b':'#b5a485';
        ctx.fillRect(X(x-.5),Y(y-.5),unit*k+.5,unit*k+.5);
      }
    }
    const objective=objectiveZone===zone.id?objectivePoint:null;
    const dot=(x,y,color,r)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(X(x),Y(y),r,0,Math.PI*2);ctx.fill();};
    for(const p of zone.npcs||[])if(p.role!=='chest')dot(p.x,p.y,'#2c6578',3);
    for(const p of zone.landmarks||[])dot(p.x,p.y,'#efcf90',3);
    for(const p of zone.districtDoors||[])dot(p.x,p.y,'#b6e3ca',4);
    if(objective){
      const dx=X(objective.x)-C,dy=Y(objective.y)-C,dist=Math.hypot(dx,dy),f=Math.min(1,96/Math.max(1,dist));
      const tx=C+dx*f,ty=C+dy*f;
      ctx.strokeStyle='#fff2a4';ctx.lineWidth=2;ctx.setLineDash([4,5]);ctx.beginPath();ctx.moveTo(C,C);ctx.lineTo(tx,ty);ctx.stroke();ctx.setLineDash([]);
      ctx.save();ctx.translate(tx,ty);ctx.rotate(Math.PI/4);ctx.fillStyle='#f5c85b';ctx.strokeStyle='#302719';ctx.fillRect(-5,-5,10,10);ctx.strokeRect(-5,-5,10,10);ctx.restore();
    }
    ctx.save();ctx.translate(C,C);ctx.rotate(({up:0,right:Math.PI/2,down:Math.PI,left:-Math.PI/2})[state.pDir]||0);
    ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(8,8);ctx.lineTo(0,4);ctx.lineTo(-8,8);ctx.closePath();ctx.fillStyle='#fff8e1';ctx.strokeStyle='#172727';ctx.lineWidth=2;ctx.fill();ctx.stroke();ctx.restore();
    // Grid orientation is shown by the camera cone; geodetic north is not asserted.
    ctx.save();ctx.translate(C,C);ctx.rotate(Number.isFinite(yaw)?yaw:0);ctx.strokeStyle='#ffffff66';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-18,-27);ctx.lineTo(0,-42);ctx.lineTo(18,-27);ctx.stroke();ctx.restore();
    const text=(sprint&&manual?l[5]+'  ·  ':'')+l[3];if(hint.textContent!==text)hint.textContent=text;
  }
  return {active,tick,set,objective(id,point){objectiveZone=id;objectivePoint=point;},get enabled(){return enabled},get running(){return active()&&sprint&&manual},sprint(v){sprint=!!v},manual(v){manual=!!v}};
})();

// Decorative visitors, not new historical characters or interactive quests.
function mhBathVisitors(zone){
  if(zone.id!=='w_carthage_thermae'||zone.crowd)return;
  const paths=[[7.25,2.1,7.25,5.8],[8.22,5.9,8.22,2.0],[10.15,1.2,10.15,6.9],[6.95,7.2,8.9,7.2],[7.0,1.3,7.0,1.3],[8.7,6.7,8.7,6.7],[10.4,6.7,10.4,6.7],[10.3,1.4,10.3,1.4]];
  zone.crowd=paths.filter(([x,z,a,b])=>Array.from({length:17},(_,i)=>i/16).every(f=>{const t=zone.grid[Math.round(z+(b-z)*f)]?.[Math.round(x+(a-x)*f)];return t&&!"FRW#~BCTHML".includes(t)})).map(([x0,z0,x1,z1],i)=>({id:'bath-visitor-'+i,key:'pattig',name:'',townsfolk:true,look:{sex:'m',props:[]},x0,z0,x1,z1,cx:(x0+x1)/2,cz:(z0+z1)/2,len:Math.hypot(x1-x0,z1-z0),v:.36+i%3*.06,ph:i*.47,h:i*.8,k:1}));
  zone.crowdR=12;zone.crowdMax=12;
}
