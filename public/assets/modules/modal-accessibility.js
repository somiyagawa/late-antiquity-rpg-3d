

// Modal isolation is applied to DOM branches, so the active dialog itself is
// never made inert even when it lives inside the game console.
(()=>{
 const ids=['starterChoiceModal','prologueModal','campMenuModal','voiceSettingsModal','resetConfirmModal','evidenceModal','importModal','innModal','conversationModal','discoveryModal','readerModal','battleDetailModal','landmarkGalleryModal','prologueRoot'];
 const blocked=new Map(),returns=new Map();
 let dialogs=[],shown=new Set(),stack=[],active=null,syncing=false,lastFocused=document.activeElement;
 const visible=el=>!!el&&el.isConnected&&!el.hidden&&!el.classList.contains('hidden')&&el.getClientRects().length>0;
 const focusable=el=>visible(el)&&!el.disabled&&!el.closest('[inert]')&&el.getAttribute('aria-hidden')!=='true';
 function controls(dialog){return [...dialog.querySelectorAll('button,a[href],input,select,textarea,summary,[tabindex]')].filter(el=>focusable(el)&&el.tabIndex>=0);}
 function focusWithin(dialog){
  if(!dialog)return;
  const items=controls(dialog),preferred=dialog.querySelector('#conversationTextButton,#plNext'),target=preferred&&focusable(preferred)?preferred:items[0]||dialog;
  if(!items.length&&!dialog.hasAttribute('tabindex'))dialog.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});
 }
 function desiredBlocks(dialog){
  const desired=new Set();let branch=dialog;
  while(branch&&branch!==document.body){
   const parent=branch.parentElement;if(!parent)break;
   for(const sibling of parent.children)if(sibling!==branch&&sibling.id!=='toastBanner'&&!['SCRIPT','STYLE','LINK','META'].includes(sibling.tagName))desired.add(sibling);
   branch=parent;
  }
  return desired;
 }
 function isolate(dialog){
  const desired=dialog?desiredBlocks(dialog):new Set();
  for(const [el,prior]of blocked)if(!desired.has(el)){
   if(prior===null)el.removeAttribute('inert');else el.setAttribute('inert',prior);
   blocked.delete(el);
  }
  for(const el of desired)if(!blocked.has(el)){
   blocked.set(el,el.getAttribute('inert'));el.setAttribute('inert','');
  }
 }
 function sync(){
  if(syncing)return active;syncing=true;
  try{
   const nextShown=new Set(dialogs.filter(visible)),previous=active;
   for(const dialog of dialogs)if(nextShown.has(dialog)&&!shown.has(dialog)){
    stack=stack.filter(x=>x!==dialog);stack.push(dialog);
    const current=document.activeElement;
    // Existing open handlers sometimes move focus before visibility is observed.
    returns.set(dialog,current&&current!==document.body&&!dialog.contains(current)?current:lastFocused&&lastFocused!==document.body&&!dialog.contains(lastFocused)?lastFocused:null);
   }
   stack=stack.filter(x=>nextShown.has(x));shown=nextShown;active=stack[stack.length-1]||null;
   isolate(active);
   if(active){
    if(!active.contains(document.activeElement)||!focusable(document.activeElement)){
     const target=previous!==active?returns.get(previous):null;
     if(target&&active.contains(target)&&focusable(target))target.focus({preventScroll:true});else focusWithin(active);
    }
   }else if(previous){
    const target=returns.get(previous);
    if(target&&focusable(target))target.focus({preventScroll:true});
    else if(previous.contains(document.activeElement)||!focusable(document.activeElement)){
     const home=document.getElementById('navFieldBtn');if(home&&focusable(home))home.focus({preventScroll:true});
    }
   }
   for(const dialog of returns.keys())if(!shown.has(dialog)&&dialog!==previous)returns.delete(dialog);
  }finally{syncing=false;}
  return active;
 }
 function start(){
  dialogs=ids.map(id=>document.getElementById(id)).filter(Boolean);
  const observer=new MutationObserver(sync);
  for(const dialog of dialogs)observer.observe(dialog,{attributes:true,attributeFilter:['class','hidden','style']});
  document.addEventListener('keydown',event=>{
   if(event.key!=='Tab')return;
   const dialog=document.activeElement?.closest('dialog[open]')||sync();if(!dialog)return;
   const items=controls(dialog),current=document.activeElement,index=items.indexOf(current);
   if(!items.length){event.preventDefault();event.stopPropagation();focusWithin(dialog);return;}
   if(index<0||(event.shiftKey&&index===0)||(!event.shiftKey&&index===items.length-1)){
    event.preventDefault();event.stopPropagation();items[event.shiftKey?items.length-1:0].focus({preventScroll:true});
   }
  },true);
  document.addEventListener('focusin',event=>{
   if(syncing){lastFocused=event.target;return;}const dialog=sync();if(dialog&&!dialog.contains(event.target))focusWithin(dialog);lastFocused=document.activeElement;
  },true);
  sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();


