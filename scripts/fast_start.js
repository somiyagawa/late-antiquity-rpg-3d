// Show the title first. The 3D city is prepared behind it in short steps, and
// a plain notice covers the field if the player is quicker than the machine.
const mhStart=(()=>{
  let veil=null,since=0,warming=false,done=false,n=0;
  const cover=()=>!document.getElementById('prologueModal').classList.contains('hidden');
  const behind=()=>cover()||!!document.querySelector('#prologueRoot:not(.hidden),#starterChoiceModal:not(.hidden)');
  const ready=()=>diorama.settled();
  function show(){
    if(veil)return;
    const ja=document.documentElement.lang.startsWith('ja');
    veil=document.createElement('div');veil.id='mhStartVeil';veil.setAttribute('role','status');
    veil.setAttribute('data-no-i18n','');veil.setAttribute('data-no-furigana','');
    veil.textContent=ja?'街を準備しています…':'Preparing the city…';
    veil.style.cssText='position:absolute;inset:0;z-index:40;display:grid;place-items:center;background:#0d1b1d;color:#ffe9b8;font:600 18px/1.6 system-ui,sans-serif;letter-spacing:.08em';
    document.getElementById('viewField').append(veil);
  }
  // Called by the field loop. False: let the notice reach the screen first.
  function tick(){
    if(done)return true;
    if(ready()){done=true;veil?.remove();veil=null;return true}
    show();since=since||performance.now();
    return ++n>2;
  }
  function warm(){
    if(warming||done)return;warming=true;
    let count=0;
    const step=()=>{
      if(done||!behind()||document.hidden||state.currentTab!=='field'){warming=false;return}
      try{drawOverworld()}catch(e){console.warn('[start]',e);warming=false;return}
      if(ready()&&!diorama.pending()||++count>400){window.PEOPLE_PORTRAITS?.prefetch?.();warming=false;return}
      setTimeout(step,diorama.settled()?40:24);
    };
    step();
  }
  // Leave the first moments to the title itself.
  const soon=()=>setTimeout(()=>(window.requestIdleCallback||(f=>f()))(warm,{timeout:1500}),350);
  if(document.readyState==='complete')soon();else window.addEventListener('load',soon,{once:true});
  return {tick,cover,get done(){return done},get hidden(){return warming&&behind()}};
})();
