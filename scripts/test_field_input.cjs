// Exercise the actual generated handlers without a controller or WebGL.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const read=name=>fs.readFileSync(path.join(__dirname,'../public/assets/modules',name),'utf8');
const game=read('game.js'),engine=read('mihr3d-engine.js');
function part(source,a,b){
 const i=source.indexOf(a),j=source.indexOf(b,i+a.length);
 assert.ok(i>=0&&j>i,'missing input handler: '+a);
 return source.slice(i,j);
}

// The controller can select a destination and leave the native map dialog.
// No direction or action may leak to the field beneath it.
{
 const pad={mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false}))};
 const document={getElementById:k=>k==='polisBoard'?board:null};
 let tick,now=0,clicked=0,closed=0;
 const button=y=>({focus(){document.activeElement=this},matches:()=>true,getClientRects:()=>[1],
    getBoundingClientRect:()=>({x:0,y,width:20,height:20}),click(){clicked++}});
 const controls=[button(0),button(25)];
 const board={id:'polisBoard',getClientRects:()=>[1],querySelector:()=>controls[0],
    querySelectorAll:()=>controls,contains:b=>controls.includes(b),close(){closed++}};
 const ctx={document,state:{currentTab:'field'},navigator:{getGamepads:()=>[pad]},mhAlex:{open:true,pad:()=>false},
    requestAnimationFrame(fn){tick=fn},movePlayer:assert.fail,interactInFront:assert.fail};
 vm.runInNewContext(part(game,'function startController()', 'function escapeHTML(s)')+';startController()',ctx);
 function press(i){pad.buttons[i].pressed=true;tick(now+=16);pad.buttons[i].pressed=false;tick(now+=16)}
 tick(now);press(13);assert.equal(document.activeElement,controls[1]);
 press(0);assert.equal(clicked,1);press(1);assert.equal(closed,1);press(9);assert.equal(closed,2);
}

// A browser shortcut must not mount, walk, talk or switch cameras. Keyup
// after a modifier is still delivered, and plain Shift+W still runs.
{
 const handlers={},events=[],off=()=>false;
 const ctx={window:{__field3dActive:true,addEventListener(k,f){handlers[k]=f}},state:{currentTab:'field'},
   document:{getElementById:()=>({classList:{contains:()=>true}})},starterChoiceKey:off,opening:{key:off},
   battlePopupKey:off,readerKey:off,discoveryKey:off,conversationKey:off,fieldPaused:off,
   mhAlex:{command(k){if(k!=='r')return false;events.push(k);return true}},
   mhMove:{controlling:true,key:()=>false},
   mhWalkView:{sprint:v=>events.push(v),active:()=>true,set:()=>events.push('camera')},
   startHoldMove:d=>events.push(d),stopHoldMove:d=>events.push('-'+d),interactInFront:()=>events.push('talk')};
 vm.runInNewContext(part(game,'const keyToDir = {','window.addEventListener("blur"'),ctx);
 const key=(key,mods={},type='keydown')=>handlers[type]({key,target:{tagName:'DIV'},preventDefault(){},...mods});
 for(const m of ['metaKey','altKey','ctrlKey','isComposing','defaultPrevented'])
   for(const k of ['r','w','v','f'])key(k,{[m]:true});
 assert.deepEqual(events,[]);
 key('Shift');key('W',{shiftKey:true});key('W',{ctrlKey:true},'keyup');key('Shift',{},'keyup');key('r');key('f');
 assert.deepEqual(events,[true,'up','-up',false,'r','talk']);
}

// Plan/overview changes release old movement and refresh after parking, but
// they are not travel actions and must not consume a pending encounter.
{
 const events=[],ctx={queuedWalkTimer:77,encounterPending:true,encounterGeneration:8,
   releaseFieldControls:()=>events.push('stop'),clearInterval:id=>events.push(id),
   mhAlex:{info:{active:true},leave:()=>events.push('leave')},updateSimpleFieldAction:()=>events.push('refresh'),
   legacyDiorama:{control:()=>events.push('plan')},lastStyle:'old'};
 const controls=part(game,'  function control(action) {','  function direction(dir) {');
 const view=part(game,'const mhWalkView = (() => {','// Decorative visitors');
 vm.runInNewContext(part(game,'function mhStopViewInput(', 'function haltNavigation(')+view+controls+';control("lens-style")',ctx);
 assert.equal(ctx.queuedWalkTimer,null);assert.deepEqual(events,['stop',77,'leave','refresh','plan']);
 events.length=0;ctx.queuedWalkTimer=78;vm.runInNewContext('mhWalkView.set(false,false)',ctx);
 assert.deepEqual(events,['stop',78,'leave','refresh']);assert.equal(ctx.queuedWalkTimer,null);
 assert.equal(ctx.encounterGeneration,8);assert.equal(ctx.encounterPending,true);
}

// Mouse released outside the canvas and cancelled pointers cannot keep
// rotating the camera. A captured drag that crosses an edge stays active.
{
 const listeners={},C={walk:true,pitchT:.18,yawT:0};let captured=false;
 const ctx={C,e:{addEventListener(k,f){listeners[k]=f},hasPointerCapture:()=>captured},te:{active:false},t:{},
   yt:(x,a,b)=>Math.min(b,Math.max(x,a)),Fn(){}};
 vm.runInNewContext(part(engine,'let Ji=new Map,si=null,Nn=0;', 'e.addEventListener("wheel"').replace(/,\s*$/,';'),ctx);
 const send=(k,x,buttons=2)=>listeners[k]({clientX:x,clientY:4,pointerId:1,button:2,buttons,pointerType:'mouse'});
 for(const end of ['pointerleave','lostpointercapture','pointercancel','pointerup']){
   send('pointerdown',0);send(end,2);send('pointermove',80);assert.equal(C.yawT,0,end);
 }
 send('pointerdown',0);send('pointermove',80,0);assert.equal(C.yawT,0);
 captured=true;send('pointerdown',0);send('pointerleave',3);send('pointermove',90);assert.ok(C.yawT<0);
}
console.log('Field controls · gamepad dialog, shortcuts, view switching and camera release OK.');
