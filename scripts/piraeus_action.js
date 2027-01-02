// The south landing uses the existing open boat model. Its two drawing
// coordinates lie on or beside the paved quay when interpreted as 3D centres.
// Keep this transient handle off the zone and out of saved games.
const mhPierControls=new WeakMap();
function mhPierAction(zone){
  if(zone.id!=='w_piraeus'||!window.__field3dActive||state.px!==7||state.py!==9)return;
  const side=state.pDir==='left'?-1:state.pDir==='right'?1:0;
  const deck=mhPierControls.get(zone);
  if(!side||!deck?.pull)return;
  const ja=document.documentElement.lang.startsWith('ja');
  return {kind:'interact',verb:ja?'綱を引く':'Haul line',
    target:ja?(side<0?'西の小舟':'東の小舟'):(side<0?'West boat':'East boat'),
    point:{x:7+side,y:9},haul:()=>deck.pull(side)};
}
