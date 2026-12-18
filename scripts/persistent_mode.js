// Per-journey continuation. Archive only plain data in the existing primary,
// backup and portable saves. Never serialise geometry, DOM or pressed keys.
const mhPersist=(()=>{
  let live={enabled:true},pending=null,nextCheck=0,lastStamp='';
  const finite=(n,lo,hi)=>Number.isFinite(n)&&n>=lo&&n<=hi;
  function clean(input,zone){
    if(input?.version!==1)return {enabled:true};
    const enabled=input.enabled!==false,p=input.camera;
    const camera=enabled&&p?.zone===zone&&finite(p.yaw,-Math.PI,Math.PI)
      &&finite(p.pitch,.04,.63)&&finite(p.distance,1.9,5.8)
      ?{zone,yaw:p.yaw,pitch:p.pitch,distance:p.distance}:null;
    return {enabled,version:1,title:input.title===true,camera,
      walk:typeof input.walk==='boolean'?input.walk:null,
      street:enabled?mhAlex.readTrip(input.street):null,
      profile:mhAlex.readProfile(input.profile)};
  }
  function adopt(){
    // Called once for a real load, never by validation of backups or previews.
    mhAlex.leave(false);
    live=state.persistentPlay||{enabled:true};
    pending=live.camera||null;nextCheck=0;lastStamp='';
    if(live.profile)mhAlex.profileFrom(live.profile);
    if(live.enabled&&typeof live.walk==='boolean')mhWalkView.set(live.walk);
    refresh();
  }
  function snapshot(){
    const active=mhAlex.trip();
    return {version:1,enabled:live.enabled,title:!!live.title,walk:mhWalkView.preference,
      profile:mhAlex.profileData(),street:live.enabled?(active||live.street||null):null,
      camera:live.enabled&&live.camera?.zone===state.zoneId?live.camera:null};
  }
  function travel(zone){
    if(zone===state.zoneId)return;
    mhAlex.leave();
    pending=live.camera=null;
  }
  function takePose(zone){
    if(!pending||!mhWalkView.active()||pending.zone!==zone)return null;
    const pose=pending;pending=null;return pose;
  }
  function tick(pose){
    if(!live.enabled||document.hidden||state.currentTab!=='field')return;
    if(pose?.zone===state.zoneId)live.camera=pose;
    // Periodic safety net for standing still during a timed job, camera moves
    // and sub-tile motion. Tile changes and pagehide already save directly.
    const now=performance.now();
    if(now<nextCheck||storageFutureGuard||!state.storyStarted)return;
    nextCheck=now+3000;
    const stamp=JSON.stringify(snapshot());
    if(stamp!==lastStamp){lastStamp=stamp;saveState()}
  }
  const tr=(ja,en)=>document.documentElement.lang.startsWith('ja')?ja:en;
  function refresh(){
    const toggle=document.getElementById('mhPersistentToggle');
    if(!toggle)return;
    toggle.setAttribute('aria-checked',String(live.enabled));
    toggle.textContent=tr('継続モード','Persistent mode')+'　'+(live.enabled?'ON':'OFF');
    toggle.style.borderColor=live.enabled?'#dbb771':'';
    toggle.disabled=storageFutureGuard;
    document.getElementById('mhPersistentHelp').textContent=live.enabled?
      tr('次回は同じブラウザで前回の続きから再開します。アレクサンドリアの依頼は街を離れると一時停止します。','Resume here on this browser. Alexandria jobs pause while you are away from the city.'):
      tr('次回はタイトル画面から始まります。物語は自動保存されますが、進行中の街の依頼や視点は復元されません。','Start at the title. Story progress still saves. Active street jobs and camera angles will not resume.');
    const save=document.getElementById('mhSaveNow');
    save.textContent=tr('今すぐ保存','Save now');save.disabled=storageFutureGuard;
  }
  function init(){
    const status=document.getElementById('saveStatus');if(!status||document.getElementById('mhPersistentToggle'))return;
    const box=document.createElement('div');
    box.setAttribute('data-no-i18n','');box.setAttribute('data-no-furigana','');
    box.innerHTML='<div class="campSettingButtons"><button type="button" role="switch" aria-describedby="mhPersistentHelp" id="mhPersistentToggle"></button><button type="button" id="mhSaveNow"></button></div><p id="mhPersistentHelp" class="campHelp"></p>';
    status.before(box);
    box.querySelector('#mhPersistentToggle').onclick=()=>{
      live.enabled=!live.enabled;
      if(!live.enabled)pending=live.street=live.camera=null;
      saveState();refresh();
    };
    box.querySelector('#mhSaveNow').onclick=()=>{
      saveState();
      if(storageReady&&!storageFutureGuard)status.textContent=tr('保存しました　','Saved　')+new Date().toLocaleTimeString();
    };
    new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    refresh();
  }
  return {adopt,snapshot,clean,tick,travel,takePose,init,
    park(data){live.street=live.enabled?data:null},
    unpack(){const s=live.street;live.street=null;return live.enabled?s:null},
    title(value){if(!!live.title!==value){live.title=value;saveState()}},
    auto(){return live.enabled&&!live.title&&storageReady&&!storageFutureGuard&&journeyInProgress()&&!needsStarterChoice()},
    get enabled(){return live.enabled}};
})();
