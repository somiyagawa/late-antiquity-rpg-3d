
/* Fictional residents, painted for this game. These are not ancient portraits.
 * Only conversation artwork changes: world models, encounters and save IDs stay intact.
 * Each atlas has four equal columns and two rows, in row-major order.
 */
(() => {
  'use strict';
  const ATLAS = './assets/illustrations/9cc141e2fe2c27d25461169f982cb0e7e2707505e2a625f03195789961bd00f0.png';
  const ATLAS_B = './assets/illustrations/941a7d1ab750d68e9ff1b192d33736b7d9acf7e7ee58bdf48213ac1e3d858b0a.png';
  const ATLAS_SOURCES = Object.freeze([ATLAS,ATLAS_B]);
  const FRAMES = Object.freeze({scribe:0,weaver:1,sailor:2,vendor:3,baker:4,gardener:5,student:6,innkeeper:7,
    potter:8,stoneworker:9,basketweaver:10,miller:11,boatwoman:12,pilgrim:13,inkmaker:14,householder:15});
  const EXPLICIT = Object.freeze({
    sarapion:'scribe',theodora:'inkmaker',didymos:'scribe',demetria:'vendor',petros:'student',
    maria:'inkmaker',isidoros:'scribe',tase:null,heron:'student',dion:'scribe',helene:'gardener',
    leon:'student',ammonios:'scribe',eudokia:'miller',philoxenos:'scribe',sara:'weaver',
    apollonios:'scribe',kleo:'vendor',makarios:'sailor',dorotheos:'scribe',anna:'innkeeper',
    markos:null,narseh:'sailor',denag:'vendor',yohannan:'scribe',pamon:'sailor',taesis:'weaver',
    victor:'scribe',horion:null,tapis:'basketweaver',paulos:null,v13_ardashir:'sailor',
    v13_athanasia:'inkmaker',v13_apion:'sailor',v13_thermouthis:'gardener',
    town_kirkuk_host:'householder',town_dura_neighbour:'householder',town_aila_household:'householder',
    town_palmyra_banquet:'miller',town_alexandria_neighbour:'householder',
    town_memphis_potter:'potter',town_aila_kiln:'potter',
    town_palmyra_stoneworker:'stoneworker',town_wadi_hammamat_stone:'stoneworker',
    temple_medinet_habu_person_neighbor:'householder',
    temple_dime_soknopaios_person_traveller:'pilgrim'
  });
  function roleFor(npc) {
    if(!npc || npc.historicalBoss || ['trainer','gym','chest'].includes(npc.role) ||
       ['npc_mani','npc_pattig'].includes(npc.id)) return null;
    if(!npc.townsfolk && !['innkeeper','househost','healer'].includes(npc.role) && npc.id!=='npc_alex_sailor') return null;
    const named=String(npc.id||'').replace(/^v13_person_/, '');
    if(Object.prototype.hasOwnProperty.call(EXPLICIT,named))return EXPLICIT[named];
    if(npc.role==='innkeeper')return 'innkeeper';
    const label=String(npc.id||'')+' '+String(npc.name||'');
    // Dedicated images precede broader trade words. Do not assign a male sailor
    // to a boatwoman or bread to a pottery-kiln worker. Specific names above also
    // keep a reader, visitor or person looking at a stone from becoming a craftsperson.
    if(/boatwoman|女性の船頭/.test(label))return 'boatwoman';
    if(/stoneworker|stonecutter|石工|石を整える|石を見比べる職人/.test(label))return 'stoneworker';
    if(/potter(?!y)|陶工|陶器職人/.test(label))return 'potter';
    if(/basketmaker|basketweaver|籠を編|籠を直|収穫籠/.test(label))return 'basketweaver';
    if(/pilgrim|参詣者/.test(label))return 'pilgrim';
    if(/sail|ferry|fisher|dock|boat|netmend|rope|船|水夫|漁|渡し|波止場|縄/.test(label))return 'sailor';
    if(/weav|basket|糸|織|編|繕/.test(label))return 'weaver';
    if(/baker|bread|パン/.test(label))return 'baker';
    if(/garden|farmer|果樹|水路|庭|畑/.test(label))return 'gardener';
    if(/student|apprentice|school|書物.*見習|荷札.*見習|練習|学ぶ|若者/.test(label))return 'student';
    if(/scribe|clerk|reader|letter|bookseller|書|読|便り|荷札/.test(label))return 'scribe';
    if(/seller|market|caravan|lamp|商|市/.test(label))return 'vendor';
    return null;
  }
  const atlases=ATLAS_SOURCES.map(src=>({src,image:new Image(),ready:false}));
  function atlasIndexFor(role){return Object.prototype.hasOwnProperty.call(FRAMES,role)?Math.floor(FRAMES[role]/8):-1;}
  function readyFor(role){return atlases[atlasIndexFor(role)]?.ready===true;}
  const originalDescriptor = window.conversationNpcDescriptor;
  window.conversationNpcDescriptor = function(npc,zone) {
    const descriptor=originalDescriptor.apply(this,arguments);
    const role=roleFor(npc);
    return descriptor&&role?{...descriptor,residentPortrait:role}:descriptor;
  };
  const originalDraw = window.conversationDrawPortrait;
  window.conversationDrawPortrait = function() {
    const descriptor=typeof activeConversation!=='undefined'?activeConversation?.descriptor:null;
    const canvas=document.getElementById('conversationPortrait');
    const role=descriptor?.residentPortrait,index=atlasIndexFor(role),entry=atlases[index];
    if(canvas){
      canvas.setAttribute('aria-label',(descriptor?.name||'人物')+'の創作肖像');
      if(entry?.ready&&role){canvas.dataset.residentPortrait=role;canvas.dataset.residentPortraitAtlas=String(index);}
      else{delete canvas.dataset.residentPortrait;delete canvas.dataset.residentPortraitAtlas;}
    }
    // The two sheets load independently. A missing second sheet never disables
    // the first one, and either sheet safely falls back to the original portrait.
    if(role)entry?.load();
    if(!entry?.ready||!role||!canvas)return originalDraw.apply(this,arguments);
    const ctx=canvas.getContext('2d');if(!ctx)return originalDraw.apply(this,arguments);
    const atlas=entry.image,frame=FRAMES[role]%8,col=frame%4,row=Math.floor(frame/4);
    const sw=atlas.naturalWidth/4,sh=atlas.naturalHeight/2;
    const w=canvas.width=560,h=canvas.height=780;
    // Source rectangles remain within one cell, including on narrow screens.
    const scale=Math.max(w/sw,h/sh),cw=w/scale,ch=h/scale;
    ctx.clearRect(0,0,w,h);
    ctx.drawImage(atlas,col*sw+(sw-cw)/2,row*sh+(sh-ch)/2,cw,ch,0,0,w,h);
  };
  function refreshActive(){if(typeof activeConversation!=='undefined'&&activeConversation)window.conversationDrawPortrait();}
  for(const entry of atlases){
    entry.image.onload=()=>{entry.ready=entry.image.naturalWidth>0&&entry.image.naturalHeight>0;refreshActive();};
    entry.image.onerror=()=>{entry.ready=false;refreshActive();};
    entry.load=()=>{if(entry.asked)return;entry.asked=true;entry.image.src=entry.src.replace(/illustrations\/([0-9a-f]{8})[0-9a-f]+\.png$/,'portraits/$1.webp')};
  }
  // Base character imagery may finish later: redraw through the current role
  // selector so a late event cannot replace an already selected resident portrait.
  document.addEventListener('characters-ready',()=>window.conversationDrawPortrait());
  window.PEOPLE_PORTRAITS=Object.freeze({prefetch(){for(const entry of atlases)entry.load()},atlas:ATLAS,atlases:ATLAS_SOURCES,frames:FRAMES,roleFor,readyFor,
    loadedAtlas:role=>readyFor(role)?atlases[atlasIndexFor(role)].image:null,
    atlasFor:role=>ATLAS_SOURCES[atlasIndexFor(role)]||null,get ready(){return atlases[0].ready;}});
})();

