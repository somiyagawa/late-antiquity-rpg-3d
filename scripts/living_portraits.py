"""Reversible replacement of the lofted head in the field's existing rig."""
from pathlib import Path

# Preserve the original source exactly for standalone round trips.
_ROWS = """  const headTs = []; for (let y = 0; y < 2.82; y += y > 1.12 && y < 1.66 ? .034 : (y > .2 && y < .95) ? .045 : y < 1.9 ? .09 : .2) headTs.push(cy + hu * y); headTs.push(cy + hu * 2.82);
  const headAng = []; for (let a = -180; a < 180; a += Math.abs(a) < 46 ? 3.5 : Math.abs(a) < 100 ? 9 : 22) headAng.push(a * Math.PI / 180);
"""
_HEAD = """    const L = mhLoft(hk, headTs, headAng, {relief: (th, t, a) => {
      const c = Math.cos(th), X = a / hu, Y = (t - cy) / hu, w = mhStep(0, .45, c);
      let dd = c > 0 ? mhLivingFace(X, Y, !f) * hu * w * faceK : 0;
      if(spec.polisPortrait && c>0){
        const seed=Number(spec.seed)||0;
        dd+=hu*w*c*(.047*Math.sin(seed*7.3)*mhBell(X,0,.16)*mhBell(Y,1.01,.31)
                 +.034*Math.cos(seed*1.9)*mhBell(Math.abs(X),.53,.22)*mhBell(Y,1.12,.26));
      }
      const hc = hairCov(th, Y);
      if (hc) dd += hc * (hs === 'curly' ? .006 + .003 * Math.sin(th * 25) * Math.sin(Y * 22) : .0045) * mhStep(hairline(th), hairline(th) + .15, Y);
      const bc = beardCov(th, X, Y);
      if (bc) dd += bc * beardT * (1 + .3 * Math.sin(X * 30 + Y * 14));
      return dd;
    }});
    // the colours of the face, point by point: eyes (lids, white, iris), brows, lips, nostrils, a little colour on the
    // cheeks; the hair and the beard with soft edges (a short beard lets the skin show through)
    const eyeC = lin('#2a1b12'), white = lin('#c9bca8'), lash = lin('#1a120c'), lipC = mix(skin, lin('#8a4038'), .34);
    const warm = mix(skin, lin('#a4503e'), .12), shade = dim(skin, .78);
    const faceCol = (th, X, Y) => {
      const c = Math.cos(th), ax = Math.abs(X);
      let col = skin;
      if (c > .2) {
        const front = mhStep(.2, .4, c);
        col = mix(col, warm, front * mhBell(ax, .6, .2) * mhBell(Y, .95, .22));                     // the cheeks
        col = mix(col, shade, front * .35 * mhBell(ax, .45, .2) * mhBell(Y, 1.4, .08));             // the fold of the upper lid
        col = mix(col, shade, front * .6 * mhBell(ax, .1, .045) * mhBell(Y, .79, .03));             // the nostrils
        // the lips, and the line between them
        const lh = .075 * Math.sqrt(Math.max(0, 1 - (ax / .26) * (ax / .26)));
        col = mix(col, lipC, front * mhStep(-.012, .012, lh - Math.abs(Y - .515 - .012 * Math.sign(Y - .515))));
        col = mix(col, shade, front * .7 * mhBell(Y, .515, .012) * mhStep(.29, .2, ax));
        // the eye: an almond between the lids, the inner corner low; the iris under the upper lid; the lashes
        const u = (ax - .45) / .19, au = Math.abs(u);
        if (au < 1.3) {
          const k = Math.max(0, 1 - u * u), yU = 1.3 + .1 * Math.pow(k, .7) + .012 * u, yL = 1.3 - .05 * Math.pow(k, .85) + .006 * u;
          const inEye = mhStep(0, .016, Math.min(yU - Y, Y - yL)) * mhStep(1, .88, au);
          const iris = mhStep(.08, .062, Math.hypot(ax - .45, Y - 1.31));
          col = mix(col, mix(white, eyeC, iris), front * inEye);
          col = mix(col, lash, front * .85 * mhBell(Y - yU, .004, .016) * mhStep(1.12, .9, au));
        }
        // the brows: thick at the inner end, thinning outward (kept on a shaven head)
        if (spec.hair) {
          const bY = 1.56 + .04 * Math.sin(Math.PI * Math.max(0, Math.min(1, (ax - .1) / .85))), bw2 = .052 - .02 * mhStep(.2, .8, ax);
          col = mix(col, dim(hair, .8), front * mhBell(Y, bY, bw2) * mhStep(.1, .17, ax) * mhStep(.88, .72, ax));
        }
      }
      const bc = beardCov(th, X, Y);
      if (bc) col = mix(col, beardC, bc * (beard === 'short' ? .78 : .96));
      const hc = hairCov(th, Y);
      if(spec.polisPortrait && hc){
          const curl=Math.sin(37*th+Y*7+1.5*Math.sin(Y*13+th*5));
          col=mix(col,dim(hair,1+.39*curl+.22*Math.cos(Y*22-th*5)),hc);
        }else if (hc) col = mix(col, hair, hc);
      return col;
    };
    mhSheet(parts.head, L.grid, {axis: () => [0, cy + hu * 1.3, zh], vcol: (j, i) => {
      const m = L.meta[j][i];
      return faceCol(m[0], m[1] / hu, (m[2] - cy) / hu);
    }, tone: (j, i) => { const Y = (L.meta[j][i][2] - cy) / hu, c = Math.cos(L.meta[j][i][0]); return c < -.2 ? .96 : 1 - .1 * mhBell(Y, .02, .15); }});
"""


def portraits(name, body, restore=False):
    if name != 'mihr3d-engine.js':
        return body
    head = Path(__file__).with_suffix('.js').read_text()
    tag = 'J=new Vc(Me,h.figure,{x:ne,z:Ae,y:H(ne,Ae)'
    old_ear = 'if (!covered) mhSheet(parts.head, E.grid, {axis: E.axis, color: dim(skin, .95)});'
    new_ear = """if(!covered) mhSheet(parts.head,E.grid,{axis:E.axis,vcol:(j,i)=>{
        const bowl=mhBell(j,3,1.5)*mhBell(i,s===1?2:8,1.3);
        return dim(skin,.94-.51*bowl);
      }});"""
    quay = 'if(ee.id==="alexandria_polis"&&Me.id==="district_alexandria_resident")'
    dialogue = """if(C.walk&&ee.id==="alexandria_polis"&&Me.id!=="district_alexandria_resident"&&Re>.4){
          // Stay inside the space between speakers. The field lens adds
          // .45 to the look height and reserves the bottom for the text.
          const d=Math.min(.55,Math.max(.4,Re*.65));
          me.focus.set(Me.x,H(Me.x,Me.z)-.11,Me.z);
          me.dist=Math.hypot(d,.52);
          me.pitch=Math.atan2(.52,d);
          me.yaw=Math.atan2(He,-ge)+.30;
        }"""
    expression=Path(__file__).with_name('living_expression.js').read_text()
    face='function mhLivingFace(X, Y, male) {'
    bind='toMesh(head, parts.head);'
    pose="let M=this.talk;"
    edits = [
        (face,expression+'\n'+face),
        (bind,bind+"""
  const portraitMesh=meshes[meshes.length-1];
  let expression=null;
  head.userData.speak=(t,amount,phase)=>{
    if(!expression&&amount>.015)expression=mhExpression(portraitMesh,hu,cy,skin);
    if(expression)expression(t,amount,phase);
  };"""),
        (pose,pose+"o.head.userData.speak?.(t,M,this.idleSeed);"),
        (quay, dialogue+quay),
        ('(it.spec.quayHand||it.spec.deckHand)&&ge.talkingId===ve.id',
         '(it.spec.quayHand||it.spec.deckHand||Re.id==="alexandria_polis")&&ge.talkingId===ve.id'),
        (_ROWS, "  // Adaptive sampling is selected on the head surface below.\n"),
        (_HEAD, head),
        ("* mhStep(lipsH - .01, lipsH + .025, Math.abs(Y - .52));",
         "* (ax>.29?1:mhStep(lipsH - .01, lipsH + .025, Math.abs(Y - .52)));"),
        (old_ear,new_ear),
        (tag,"""if(It?.id==="alexandria_polis"&&ee?.id==="town_alexandria_dockworker"){
          // Match the greying curls, weathered brow and dark wool trim in his dialogue portrait.
          Object.assign(Me,{seniorPorter:true,hair:"#504037",beardCol:"#6e5c50",beard:"short",tunic:"#b29a7a",trim:"#59483d"});
        }"""+'Me.nearPortrait=!ee?.townsfolk&&!(typeof F==="string"&&F.startsWith("crowd:"));'+tag),
    ]
    for old,new in reversed(edits) if restore else edits:
        a,b=(new,old) if restore else (old,new)
        if body.count(a.encode()) != 1:
            raise ValueError((name,a[:70],body.count(a.encode())))
        body=body.replace(a.encode(),b.encode(),1)
    return body
