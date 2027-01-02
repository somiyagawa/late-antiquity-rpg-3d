"""Reversible hosted appearance layer, after the walk and street adapters."""
from pathlib import Path


def visual(name, body, restore=False):
    def snippet(s):
        return Path(__file__).with_name('alexandria_'+s+'.js').read_text()

    edits = []
    def before(anchor, content):
        edits.append((anchor, content + anchor))

    if name == 'game.js':
        before('    W.voyage=zone=>{',snippet('deck'))
        call='ship({L,B,D,T:nile?1.1:B*.27'
        before(call,'const hull=')
        before('      place(st,{s:1/1.85,yaw:alongX?', "      if(zone.id==='v15_med_ship')eastMedDeck(hull);\n")
    elif name == 'monument-sites.js':
        # Leave the only passage to the bird mosaic and both blind alleys
        # open when the indoor animals occupy their floor tiles.
        edits.extend([
            ("['cat', 10, 6, 2.2], ['dog', 12, 9, -1.2, {lying: true}]",
             "['cat', 9, 5, -.9], ['dog', 11, 9, 1.4, {lying: true}]"),
            ("['hen', 11, 1, -1], ['cat', 2, 9, -2.4]",
             "['hen', 11, 1, -1], ['cat', 1, 9, 1.4]")
        ])
        # Feeding patches between paths, each surrounded by four floor tiles.
        edits.extend([
            ("['hen', 12, 2, 0.5], ['hen', 13, 3, 2.5, {cock: true}], ['hen', 11, 1, -1]",
             "['hen', 11.5, 2.5, 0.5], ['hen', 13.5, 2.5, 2.5, {cock: true}], ['hen', 11.5, 1.5, -1]"),
            ("['hen', 9, 9, 1], ['hen', 10, 8, -0.5]",
             "['hen', 8.5, 8.5, 1], ['hen', 10.5, 8.5, -0.5]"),
            ("['hen', 13, 6, 0.3], ['hen', 14, 6, 2.2]",
             "['hen', 13.5, 5.5, 0.3], ['hen', 12.5, 3.5, 2.2]")
        ])
        before('        // ---- the crowd (2026-12-11): people who walk',snippet('island'))
        edits.append(("""          const tree = (x, z, s = 1) => { e.prism(xi(x, z, .025 * s, 5), 0, .12 * s, shade, M); e.prism(xi(x, z, .13 * s, 7), .1 * s, .26 * s, green, FO); };
          const palm = (x, z, s = 1) => { e.prism(xi(x, z, .018 * s, 5), 0, .3 * s, shade, M); for (let k = 0; k < 6; k++) { const a = k * 1.047; e.quad([x, .3 * s, z], [x + Math.cos(a) * .16 * s, .25 * s, z + Math.sin(a) * .16 * s], [x + Math.cos(a + .25) * .16 * s, .25 * s, z + Math.sin(a + .25) * .16 * s], [x, .3 * s, z], green, FO, [x, -1, z]); } };
""",snippet('canopies')))
        # vM lays each street slab from -.012 to .013, scaled by renderScale 5.
        edits.append(('floorY: .05,     // the height of the paving',
                      'floorY: .065,    // the height of the paving'))
        before('          z.fleet = fleet; z.fleetWater = -.05;',snippet('coasters'))
        # The first district hook and the other three share one lexical scope.
        before("        const MZ = 'alexandria_mouseion_court',", snippet('paneion'))
        edits.append(("""          // the garden: paths, the basin with water, trees and palms
          box(28, .01, 25, 1.6, .012, 30, path, PL); box(28, .01, 25, 32, .012, 1.6, path, PL);
          box(28, 0, 25, 5.2, .45, 5.2, stone); e.quad([25.7, .46, 22.7], [30.3, .46, 22.7], [30.3, .46, 27.3], [25.7, .46, 27.3], water, PL, [28, -1, 25]);
""", snippet('basin')))
        edits.append(('((x + y) % 8 ? tree : palm)(x, y, .9);',
                      'axGroveTree(e,h,x,y,.9,(x+y)%8===0,x+57*y);'))
        # x+y is always odd in the harbour grove. Choose the forms explicitly.
        edits.append(('((x + y) % 8 ? tree : palm)(x, y, .95);',
                      'axGroveTree(e,h,x,y,.88+.11*hash(x,y),hash(y,x)>.67,x+61*y);'))
        edits.append(('if (y !== 29 && y !== 34 && x !== 85) tree(x, y, .95);',
                      'if (y !== 29 && y !== 34 && x !== 85) axGroveTree(e,h,x,y,.83+.17*hash(x,y),false,x+116*y,true);'))
        edits.append(("""          for (const [x, y] of pnTrees) {   // the grove: pines and palms (estimate)
            if (hash(x, y) < .5) { e.prism(xi(x, y, .16, 6), 0, 1.4, wood, M); e.prism(xi(x, y, 1.1, 8), 1.2, 2.6, greens[0], FO); e.prism(xi(x, y, .8, 8), 2.6, 3.6, greens[1], FO); e.prism(xi(x, y, .4, 8), 3.6, 4.3, greens[2], FO); }
            else { e.prism(xi(x, y, .14, 6), 0, 3.6, wood, M); for (let k = 0; k < 7; k++) { const a = k * .9; e.quad([x, 3.6, y], [x + Math.cos(a) * 1.8, 3.0, y + Math.sin(a) * 1.8], [x + Math.cos(a + .3) * 1.8, 3.1, y + Math.sin(a + .3) * 1.8], [x, 3.6, y], greens[k % 2], FO, [x, 0, y]); } }
          }
""", "          for (const [x, y] of pnTrees) axGroveTree(e,h,x,y,1,hash(x,y)>=.5,x+53*y);\n"))
        before('          const SIDES = [[0, -1], [0, 1], [-1, 0], [1, 0]];', snippet('shopfronts'))
        before('          const SIDES = [[0, -1], [0, 1], [-1, 0], [1, 0]];',
               "          window.MH_TRUE_SCALE[ZID].axPlanted=axPlanted;\n")
        before("            if (kind === 'garden') { tree(x - .15, y - .1, .9 + r2 * .4);",
               "            if (!dr && axShopBlock(x,y,kind,k)) continue;\n")
        before("tree(x - .15, y - .1, .9 + r2 * .4);","if(axGardenEdge(x,y,k,SIDES)) continue; ")
        # Same criterion in the renderer and the list of anonymous sellers.
        before('        const STALLS = [];', """        const axMarketLane = s =>
          (Math.abs(s.fx-437)<18 && Math.abs(s.fy-402)<4) ||
          (Math.abs(s.fx-407)<4 && s.fy>276 && s.fy<398);
        const axWorks = s => axMarketLane(s) && ['jars','papyrus','glass','fruit','fish','baskets','cloth'].includes(s.kind);
""")
        edits.append(('sx = s.fx + s.dx * .4, sz = s.fy + s.dy * .4;',
                      'offset = axWorks(s) ? .238 : .4, sx = s.fx + s.dx * offset, sz = s.fy + s.dy * offset;'))
        # Keep all random draws and the original walkable-cell check, including
        # rejected customers. Separate pairs at the front of their own plot.
        before('            const nb = rnd() < .55 ?', """            if (axWorks(s)) {
              const seller = crowd[crowd.length-1];
              seller.trade = s.kind;
              seller.look.props = [];
            }
""")
        edits.append(("if (clear(bx, bz, bx, bz)) add(LOOK.town(rnd() < .6 ? [pick(['basket', 'jar', 'sack'])] : []), bx, bz, bx, bz, Math.atan2(s.dx, s.dy));",
                      """if (clear(bx, bz, bx, bz)) {
                const a = nb===2 ? (i ? .259 : -.259) : u*.59;
                const x = axWorks(s) ? s.fx - s.dx*.365 + ax*a : bx;
                const y = axWorks(s) ? s.fy - s.dy*.365 + ay*a : bz;
                add(LOOK.town(rnd() < .6 ? [pick(['basket', 'jar', 'sack'])] : []), x, y, x, y, Math.atan2(s.dx, s.dy));
              }"""))
        edits.append(('v > 0 ? .13 : .112, .006, poleC',
                      'axWorks(s)&&s.fy<400 ? (v>0 ? .132 : .125) : v > 0 ? .13 : .112, .006, poleC'))
        before('e.quad([a0x, .13, a0z],', 'if(axWorks(s)&&s.fy<400)axHarbourCanopy(s,k,at);\n              else ')
        before('              const gc = GOODS[s.kind] || GOODS.jars;', """              if (axWorks(s)) {
                axMarketGoods(s,k,at);
                continue;
              }
""")
        before('            if (shop) for (const u of half > .3 ? [-.5, .5] : [0]) {', snippet('facades'))
    elif name == 'people-portraits.js':
        # The dialogue and voice already identify this resident as a woman;
        # replace the stock male miller portrait with the household portrait.
        edits.append(("town_alexandria_neighbour:'miller'", "town_alexandria_neighbour:'householder'"))
    elif name == 'mihr3d-engine.js':
        course = snippet('streets').split('function mhStreetNetwork', 1)[0]
        before('function vM(i,e){', course + snippet('mole'))
        before('if(i.id==="alexandria_polis")mhCanopicField(e,i);',
               'const mole=i.id==="alexandria_polis"&&mhHasMole(i.grid);if(mole)mhMoleBed(e);')
        before('let b=s(x,p),S=r(x,p);if(!(b===" "||b==="M"))',
               'if(mole&&mhMoleCell(x,p)&&s(x,p)===".")continue;')
        before('function mhAlexPose(fig,travel,time){',snippet('stride')+snippet('vendor'))
        before('  spec.alexWalk={moving,load,porter,ankles:moving,phase:',"  const streetWalker=moving && /^c[0-9]+$/.test(p.id);\n")
        before("    step:(spec.len==='knee'?.334:", '    streetWalker,trade:p.trade,\n')
        before('if(moving){\n    o.body.position.y=.516-.028*beat*beat;',
               'if(s.polisPortrait && w.trade)return mhMarketPose(fig,time);\n  if(s.polisPortrait && w.streetWalker) mhAlexStride(fig,phase,beat,transfer,time,sway);\n  else ')
        before("  const load=spec.props?.find(k=>k==='basket'||k==='jar');",'''  if(p.trade){
    spec.props=[];spec.mantle=null;spec.sling=false;
    d.sleeve='short';d.belt=true;
  }
''')
        before('  const arms = [], legs = [];',snippet('stock'))
        edits.append(('heading:ee?(Me.seed%7-3)*.12:0}', 'heading:Me.alexWalk?.trade?ee.h:ee?(Me.seed%7-3)*.12:0}'))
        # Within four cells give the near seller precedence over walkers
        # whose *route centre* happens to be close. Keep the same crowd cap.
        before('d<=R&&cand.push([d,p])','if(p.trade&&d<4)d*=.33;')
        before('    facia(16.71,7.69,.23,.55,sand);',snippet('arcade'))
        before('  if (set) {   // the square sail',snippet('sails')+'  else ')
        edits.append(("s.top || '', s.isis ? 1 : 0].join('|')", "s.top || '', s.isis ? 1 : 0, !!s.empory, !!s.boarding].join('|')"))
        edits.append(('Me=J?yt(te.mon.r*1.7+10,30,280):C.close?15:24',
                      "Me=J?yt(te.mon.r*1.7+10,30,280):C.walk&&It?.id==='alexandria_polis'?(ut.shadow<=1024?6.5:10):C.close?15:24"))
        edits.append(('f.shadow.normalBias=J?Math.min(.35,.018*Me/15):.018,',
                      "f.shadow.normalBias=J?Math.min(.35,.018*Me/15):C.walk&&It?.id==='alexandria_polis'?.005:.018,"))
        edits.append(('Te.enabled=C.close&&C.swoop', "Te.enabled=!(C.walk&&It?.id==='alexandria_polis')&&C.close&&C.swoop"))
        before('if (o.top) { const tc = col(o.top)', snippet('ship'))
        before('function Be(){polisFleet?.dispose();', snippet('light')+'\nconst axLighting=mhPolisFinish(h,c);\n')
        before('polisFleet?.dispose();polisFleet=null;', 'axLighting.release();')
        before('if(Te&&(Te.enabled=', 'axLighting.reflect(It,jt?.group,o,r,ut.shadow);')
        before('c.uSunDir.value.copy(Xe);let J=te.b>.5','axLighting(It,a,g,f,d,ne,C.walk);')
        before('J=new Vc(Me,h.figure,{x:ne,z:Ae,y:H(ne,Ae)', 'if(It?.id==="alexandria_polis")Me.polisPortrait=true;')
        before('J=new Vc(Me,h.figure,{x:ne,z:Ae,y:H(ne,Ae)', '''if(It?.id==="pharos_court"&&ee?.id==="pharos_court_carrier"){
          Object.assign(Me,{len:"ankle",tunic:"#a86c49",belt:"#65402d",mantle:"#d7bd91",sling:false,props:[],head:"veil",
            alexWalk:{moving:false,load:"waterjar",porter:false,ankles:false,phase:.17,step:.25}});
          Object.assign(Me.dress||(Me.dress={}),{sleeve:"mid",foot:"sandal",belt:true});
        }''')
        before('J=new Vc(Me,h.figure,{x:ne,z:Ae,y:H(ne,Ae)', '''if(It?.id==="alexandria_polis"&&ee?.id==="district_alexandria_resident"){
          Object.assign(Me,{quayHand:true,len:"knee",tunic:"#d9c9a5",belt:"#6d412c",mantle:null,sling:false,props:[],head:"none",beard:"short"});
          Object.assign(Me.dress||(Me.dress={}),{sleeve:"short",foot:"sandal",belt:true});
        }''')
        before('J=new Vc(Me,h.figure,{x:ne,z:Ae,y:H(ne,Ae)', '''if(It?.id==="alexandria_polis"&&ee?.id==="town_alexandria_dockworker"){
          Object.assign(Me,{amphoraPorter:true,len:"knee",belt:"#5f3827",mantle:null,sling:false,props:[],head:"none"});
          Object.assign(Me.dress||(Me.dress={}),{sleeve:"short",foot:"sandal",belt:true});
        }''')
        before('J=new Vc(Me,h.figure,{x:ne,z:Ae,y:H(ne,Ae)', '''if(It?.id==="alexandria_polis"&&ee?.id==="town_alexandria_bookseller"){
          // A working apprentice, distinct from the stock elderly philosopher.
          Object.assign(Me,{bookApprentice:true,len:"knee",tunic:"#d5c39e",belt:"#705036",mantle:null,
            sling:false,props:[],head:"none",hair:"#3a291f",hairStyle:"curly",beard:"none"});
          Object.assign(Me.dress||(Me.dress={}),{sleeve:"elbow",foot:"sandal",belt:true});
        }''')
        before('J=new Vc(Me,h.figure,{x:ne,z:Ae,y:H(ne,Ae)', '''if(It?.id==="v15_med_ship"&&ee?.id==="v15_med_ship_passenger"){
          // Tunic and mantle follow late 2nd/early 3rd-c. Egyptian portraits;
          // the fictional passenger and the colours remain reconstruction.
          Object.assign(Me,{letterPassenger:true,len:"ankle",tunic:"#d7c5a2",belt:"#76513a",
            mantle:{style:"palla",color:"#76575b"},sling:false,props:[],head:"veil",headCol:"#76575b",
            hair:"#2c2119",hairStyle:"bun",beard:"none"});
          Object.assign(Me.dress||(Me.dress={}),{sleeve:"elbow",foot:"sandal",belt:true});
        }''')
        before('J=new Vc(Me,h.figure,{x:ne,z:Ae,y:H(ne,Ae)', '''if(It?.id==="alexandria_polis"&&ee?.id==="town_alexandria_neighbour"){
          // Existing voice and text describe a woman returning with an evening
          // meal. Keep the ID and item gift, but remove the stock male miller.
          Object.assign(Me,{alexNeighbour:true,sex:"f",len:"ankle",tunic:"#c9b58f",belt:"#765039",
            mantle:{style:"palla",color:"#765c4a"},sling:false,props:[],head:"veil",headCol:"#b7a27e",
            hair:"#30231c",hairStyle:"bun",beard:"none"});
          Object.assign(Me.dress||(Me.dress={}),{sleeve:"elbow",foot:"sandal",belt:true});
        }''')
        before('J=new Vc(Me,h.figure,{x:ne,z:Ae,y:H(ne,Ae)', '''if(It?.id==="pharos_f2"&&ee?.id==="pharos_f2_sailor"){
          // Neilos is a fictional lookout, not evidence for an official
          // lighthouse uniform.  Give him a practical Egyptian dockside
          // silhouette and reserve one arm for shielding his eyes.
          Object.assign(Me,{pharosWindowLookout:true,len:"knee",tunic:"#b9aa8e",belt:"#654331",
            mantle:null,sling:false,props:[],head:"none",hair:"#35271f",hairStyle:"curly",beard:"short"});
          Object.assign(Me.dress||(Me.dress={}),{sleeve:"short",foot:"sandal",belt:true});
        }if(It?.id==="pharos_f2"&&ee?.id==="npc_site_isidora"){
          // Isidora and her clothing colours are fictional.  The dark red
          // tunic and narrow trim use Roman-Egyptian portrait comparanda;
          // the wooden diptych below is based on 2nd–3rd-c. Egyptian finds.
          Object.assign(Me,{pharosNightRecorder:true,sex:"f",len:"ankle",tunic:"#7d4652",trim:"#3f2f45",
            belt:"#68453c",mantle:{style:"palla",color:"#9d8069"},sling:false,props:[],head:"none",
            hair:"#30231d",hairStyle:"bun",beard:"none"});
          Object.assign(Me.dress||(Me.dress={}),{sleeve:"elbow",foot:"sandal",belt:true});
        }''')
        before('  const arms = [], legs = [];',snippet('pharos_pair'))
        before('  const arms = [], legs = [];',snippet('neighbour'))
        before('  const arms = [], legs = [];',snippet('amphora_porter'))
        before('  const arms = [], legs = [];',snippet('book_apprentice'))
        before('  const arms = [], legs = [];',snippet('letter_passenger'))
        before('  for (const [k, s] of [[0, -1], [1, 1]]) {\n    const hp = G();',snippet('neighbour_load'))
        before('  for (const [k, s] of [[0, -1], [1, 1]]) {\n    const hp = G();',snippet('pharos_pair_load'))
        before('      if (spec.alexWalk?.load) mhAlexLoad(el,bn(),spec.alexWalk.load,addBn);', '''      if(spec.quayHand||spec.deckHand){
        const coil=G(),line=bn();
        coil.position.set(.003,-.205,.016);
        el.userData.coil=coil;
        el.add(coil);
        for(let j=-2;j<=2;j++)line.add(ms(.078,.006,6,20),j%2?'#b78349':'#ceab70',
          {p:[j*.012,-.099,0],s:[1,1.3,1],r:[0,Math.PI/2,0]});
        addBn(coil,line);
      }
''')
        before('if(this.spec.alexWalk)mhAlexPose(this,s,t)', '''if(this.spec.quayHand||this.spec.deckHand){
          const arm=o.arms[1],loop=arm.elbow.userData.coil;
          arm.shoulder.rotation.set(-.2,0,.26);
          arm.elbow.rotation.set(-.83+.07*Math.sin(t*1.6),0,0);
          if(loop)loop.quaternion.copy(o.body.quaternion).multiply(o.torso.quaternion)
            .multiply(arm.shoulder.quaternion).multiply(arm.elbow.quaternion).invert();
        }''')
        before('if(this.spec.alexWalk)mhAlexPose(this,s,t)', '''if(this.spec.amphoraPorter){
          const k=M*M*(3-2*M),carry=1-k,load=o.torso.userData.amphoraLoad;
          if(load){
            // Body pivot is .52 above ground; y=-.315 leaves the foot ring
            // just above the pavement rather than sinking the vessel.
            load.position.set(-.125-.095*k,.225-.540*k,.025+.095*k);
            load.rotation.set(-.13*carry,0,-1.08*carry);
          }
          const arm=o.arms[0];
          arm.shoulder.rotation.x=arm.shoulder.rotation.x*k-.72*carry;
          arm.shoulder.rotation.z=arm.shoulder.rotation.z*k-.10*carry;
          arm.elbow.rotation.x=arm.elbow.rotation.x*k-2.06*carry;
          o.torso.rotation.x=o.torso.rotation.x*k+.115*carry;
          o.torso.rotation.z=o.torso.rotation.z*k+.052*carry;
        }''')
        before('if(this.spec.alexWalk)mhAlexPose(this,s,t)', '''if(this.spec.bookApprentice){
          const arm=o.arms[1],bundle=o.torso.userData.bookBundle;
          // Cradle the rolls with one forearm; the other retains the normal
          // speaking gesture. Reduce the sway while he is being addressed.
          arm.shoulder.rotation.x=-.52+.05*Math.sin(t*1.1)*(1-M);
          arm.shoulder.rotation.z=.18;
          arm.elbow.rotation.x=-1.86+.07*Math.sin(t*.9)*(1-M);
          arm.elbow.rotation.z=-.12;
          if(bundle){
            bundle.position.y=.006-.012*M;
            bundle.rotation.x=.10-.04*M;
          }
          o.torso.rotation.x*=1-.55*M;
        }''')
        before('if(this.spec.alexWalk)mhAlexPose(this,s,t)', '''if(this.spec.letterPassenger){
          const left=o.arms[0],right=o.arms[1],packet=o.torso.userData.letterPacket;
          // The left forearm continuously cradles the letter. The right hand
          // opens only slightly during speech, retaining contact with the wrap.
          left.shoulder.rotation.set(-.48,0,-.20);
          left.elbow.rotation.set(-1.77,0,.08);
          right.shoulder.rotation.set(-.43+.11*M,0,.19+.05*M);
          right.elbow.rotation.set(-1.84+.22*M,0,-.08);
          if(packet){
            packet.position.y=.008-.006*M;
            packet.rotation.z=.018+.018*M;
          }
          o.torso.rotation.x*=1-.64*M;
          o.torso.rotation.z*=1-.72*M;
        }''')
        before('if(this.spec.alexWalk)mhAlexPose(this,s,t)', '''if(this.spec.alexNeighbour){
          const left=o.arms[0],right=o.arms[1],basket=o.torso.userData.mealBasket,gift=o.torso.userData.giftMelon;
          // The carried basket stays supported. During speech the gift hand
          // opens towards Adda without breaking wrist contact with the fruit.
          left.shoulder.rotation.set(-.47,0,-.23);
          left.elbow.rotation.set(-1.72,0,.10);
          right.shoulder.rotation.set(-.38-.22*M,0,.18+.08*M);
          right.elbow.rotation.set(-1.46+.22*M,0,-.06);
          if(basket){basket.position.y=-.196-.008*M;basket.rotation.z=-.10+.025*M;}
          if(gift){gift.position.z=.025+.012*M;gift.rotation.z=.08-.04*M;}
          o.torso.rotation.x*=1-.58*M;
          o.torso.rotation.z*=1-.72*M;
          o.head.rotation.y*=1-.65*M;
        }''')
        before('if(this.spec.alexWalk)mhAlexPose(this,s,t)', '''if(this.spec.pharosWindowLookout){
          const right=o.arms[1];
          // When idle he shields his eyes toward the opening.  Addressing
          // Adda lowers the elbow into a compact speaking gesture, while the
          // ordinary look target keeps eye contact with the player.
          right.shoulder.rotation.set(-1.12+.55*M,0,.18+.05*M);
          right.elbow.rotation.set(-1.42+.58*M,0,-.09);
          o.torso.rotation.x=-.055*(1-M)+o.torso.rotation.x*.35*M;
          o.torso.rotation.z*=.42;
        }if(this.spec.pharosNightRecorder){
          const left=o.arms[0],right=o.arms[1],tablet=o.torso.userData.nightTablet,stylus=o.torso.userData.nightStylus;
          // Keep the diptych supported through the conversation.  The stylus
          // rises slightly when she speaks rather than becoming a broad wave.
          left.shoulder.rotation.set(-.49,0,-.22);
          left.elbow.rotation.set(-1.78,0,.09);
          right.shoulder.rotation.set(-.52-.10*M,0,.18+.04*M);
          right.elbow.rotation.set(-1.63+.14*M,0,-.07);
          if(tablet){tablet.position.y=-.192-.005*M;tablet.rotation.z=-.11+.018*M;}
          if(stylus){stylus.position.z=.018+.009*M;stylus.rotation.z=-.17-.08*M;}
          o.torso.rotation.x*=1-.62*M;
          o.torso.rotation.z*=1-.74*M;
          o.head.rotation.y*=1-.60*M;
        }''')
        before('}/*mh-crowd*/Re.__mhAt=Q;', ''';if((it.spec.quayHand||it.spec.deckHand)&&ge.talkingId===ve.id&&ji>.01)
          mhPamounFace(gt,it);''')
        before('J=new Vc(Me,h.figure,{x:ne,z:Ae,y:H(ne,Ae)', '''if(It?.id==="v15_med_ship"&&ee?.id==="v15_med_ship_sailor"){
          Object.assign(Me,{deckHand:true,len:"knee",tunic:"#b35437",belt:"#673823",mantle:null,sling:false,props:[],head:"none"});
          Object.assign(Me.dress||(Me.dress={}),{sleeve:"short",foot:"sandal",belt:true});
        }''')
        before('if(ee.id==="alexandria_caesareum"&&Me.id===', '''if(ee.id==="alexandria_polis"&&Me.id==="district_alexandria_resident"){
          // The quay figures are .45 scale. The lens already adds .45 to
          // look height and shifts the image upward above the text panel.
          me.dist=Math.max(1.48,(Re+.48)/(.99*Math.max(.42,Ae/J)));
          me.focus.y=(Q.y+H(Me.x,Me.z))/2-.14;
          me.pitch=Math.atan2(.62,me.dist);
          // From the land side whenever possible, keeping the water behind.
          me.yaw=Math.abs(He)<.1?Math.sign(ge)*1.21:Math.atan2(ge*Math.sign(He),Math.abs(He))-.25*Math.sign(He);
        }''')
        before('if(ee.id==="alexandria_caesareum"&&Me.id===', '''if(ee.id==="alexandria_polis"&&Me.id==="town_alexandria_dockworker"){
          // Keep the grounded amphora, hands and face together above the text.
          me.dist=Math.max(1.62,(Re+.61)/(.92*Math.max(.42,Ae/J)));
          me.focus.set(Me.x,H(Me.x,Me.z)+.05,Me.z);
          me.pitch=Math.atan2(.58,me.dist);
          me.yaw=Math.atan2(He,-ge)+.42;
        }''')
        before('if(ee.id==="alexandria_caesareum"&&Me.id===', '''if(ee.id==="alexandria_polis"&&Me.id==="town_alexandria_bookseller"){
          // Keep his face, free speaking hand, roll labels and the low stock
          // at the Mouseion corner legible above either language's text box.
          me.dist=Math.max(1.46,(Re+.54)/(.95*Math.max(.42,Ae/J)));
          me.focus.set(Me.x,H(Me.x,Me.z)+.20,Me.z);
          me.pitch=Math.atan2(.50,me.dist);
          me.yaw=Math.atan2(He,-ge)+.34;
        }''')
        before('if(ee.id==="alexandria_caesareum"&&Me.id===', '''if(ee.id==="v15_med_ship"&&Me.id==="v15_med_ship_passenger"){
          // Keep Anna's face, both hands and wrapped letter above either text
          // panel while retaining a strip of rail and sea behind her.
          me.dist=Math.max(1.50,(Re+.55)/(.95*Math.max(.42,Ae/J)));
          me.focus.set(Me.x,H(Me.x,Me.z)+.20,Me.z);
          me.pitch=Math.atan2(.50,me.dist);
          me.yaw=Math.atan2(He,-ge)-.28;
        }''')
        before('if(ee.id==="alexandria_caesareum"&&Me.id===', '''if(ee.id==="alexandria_polis"&&Me.id==="town_alexandria_neighbour"){
          // Keep her face, the offered fruit, basket and residential threshold
          // above both Japanese and English dialogue panels.
          me.dist=Math.max(1.52,(Re+.58)/(.94*Math.max(.42,Ae/J)));
          me.focus.set(Me.x,H(Me.x,Me.z)+.16,Me.z);
          me.pitch=Math.atan2(.53,me.dist);
          me.yaw=Math.atan2(He,-ge)-.38;
        }''')
        before('if(ee.id==="alexandria_caesareum"&&Me.id===', '''if(ee.id==="pharos_f2"&&(Me.id==="pharos_f2_sailor"||Me.id==="npc_site_isidora")){
          // Keep face, hands, feet and the splayed window/light band above
          // either language's text panel.  The two offsets avoid shooting
          // through the central bearing mass.
          me.dist=Math.max(1.58,(Re+.62)/(.93*Math.max(.42,Ae/J)));
          me.focus.set(Me.x,H(Me.x,Me.z)+.16,Me.z);
          me.pitch=Math.atan2(.55,me.dist);
          me.yaw=Math.atan2(He,-ge)+(Me.id==="pharos_f2_sailor"?.34:-.32);
        }''')
        before('if(spec.alexWalk)mhAlexDrape(parts,spec); toMesh(torso,parts.torso);',snippet('people'))
        before('if (hc) col = mix(col, hair, hc);', '''if(spec.polisPortrait && hc){
          const curl=Math.sin(37*th+Y*7+1.5*Math.sin(Y*13+th*5));
          col=mix(col,dim(hair,1+.39*curl+.22*Math.cos(Y*22-th*5)),hc);
        }else ''')
        before('if(v?.cart)driverPose(gt,v.heading);','if(v)settleGrain();')
        sack='if (spec.alexWalk?.porter) addBn(torso,mhShoulderSack(bn(),shX,spec.seed));'
        edits.append((sack,'''if (spec.alexWalk?.porter) {
    addBn(torso,mhShoulderSack(bn(),shX,spec.seed));
    torso.userData.grainBag=meshes[meshes.length-1];
  }'''))
        traffic=snippet('traffic')
        before('return i.arch3d==="pharos-level"?dM(i,e)',snippet('buffer'))
        edits.append(('else if(m==="W"){a(g,u);let M=',
                      'else if(m==="W"){mhPharosWindow(e,g,u,s);let M='))
        edits.append(('[v-x*.2,.55,p-b*.2],[v+x*.2,.55,p+b*.2],[v+x*.2,1.85,p+b*.2],[v-x*.2,1.85,p-b*.2]',
                      '[v-x*.31,.55,p-b*.31],[v+x*.31,.55,p+b*.31],[v+x*.31,1.85,p+b*.31],[v-x*.31,1.85,p-b*.31]'))
        edits.append(('],M0,we.plaster,[g,1,u])',
                      '],mhPharosWindowSky(s),we.plaster,[g,1,u])'))
        edits.append(('return i.arch3d==="pharos-level"?dM(i,e):',
                      'return i.arch3d==="pharos-level"?(dM(i,e),mhPharosInterior(e,i)):'))
        edits.append(('i.arch3d==="pharos-terrace"?pM(i,e):',
                      'i.arch3d==="pharos-terrace"?(pM(i,e),mhPharosTerraceDetails(e,i)):'))
        edits.append(('i.arch3d==="pharos-gallery"?mM(i,e):',
                      'i.arch3d==="pharos-gallery"?(mM(i,e),mhPharosLanternDetails(e,i)):'))
        # Alexandria has a constant floor. y0 returns without changing any
        # vertices here, so the raster and render passes can share one array.
        before('ae&&(Me=ne.slice(),y0(F,ne,Ae))',"(F.id!=='alexandria_polis'||F.siteHeights)&&")
        before('if(J&&J.length){let Ce=new Float32Array(ne.length+J.length);', "if(F.id==='alexandria_polis'&&!ne.length&&J)ne=J;else ")
        before('le(ne),mhSetGround(c,ne,FR)', 'J=null;')
        before('function mhPortFront(batch){',snippet('vines')+snippet('gardens'))
        before("      else if(id==='pharos'||id==='emporium'", "      else if(id==='pharoswalk')mhPharosGardenStudy(data);\n")
        before('      m.box(x,0,z,11,12,h,lime,11);','      if(m.islandWalk&&i<2)continue;\n')
        before(' function market(x,z,angle,k){',snippet('causeway'))
        before(' function wheel(){',snippet('shore'))
        before('for(const obj of streetDetails)obj.visible=', 'showCoast(v,time);')
        start=traffic.index('     seg([0,0,0],[0,.51,0]')
        end=traffic.index('     jar(.8,.1,0,1.4,clay);',start)
        edits.append((traffic[start:end],snippet('palm')))
        before(' function market(x,z,angle,k){',snippet('lamps'))
        before('streetDetails.push(prop);','if(k%3!==2)lampAt(prop);')
        before(' function wheel(){',snippet('quay'))
        before(' function wheel(){',snippet('landing'))
        before(' function wheel(){',snippet('bookstall'))
        before(' function wheel(){',snippet('neighbour_frontage'))
        before('for(const obj of streetDetails)obj.visible=', 'fly(v,time);illuminate(v,time);loadGrain(v,time);')
        a='let dd = c > 0 ? mhLivingFace(X, Y, !f) * hu * w * faceK : 0;'
        edits.append((a,a+'''
      if(spec.polisPortrait && c>0){
        const seed=Number(spec.seed)||0;
        dd+=hu*w*c*(.047*Math.sin(seed*7.3)*mhBell(X,0,.16)*mhBell(Y,1.01,.31)
                 +.034*Math.cos(seed*1.9)*mhBell(Math.abs(X),.53,.22)*mhBell(Y,1.12,.26));
      }'''))
    else:
        return body
    for a,b in (reversed(edits) if restore else edits):
        old,new=(b,a) if restore else (a,b)
        # Older hosted releases do not yet contain newly introduced visual
        # hooks. In restore mode their untouched source anchor is valid.
        if restore and old.encode() not in body and new.encode() in body:
            continue
        if body.count(old.encode())!=1:
            raise ValueError((name,old[:105],body.count(old.encode())))
        body=body.replace(old.encode(),new.encode())
    return body
