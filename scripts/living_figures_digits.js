// The four fingers branch at the knuckles. The medial side is towards
// the thigh. The loaded hand turns inwards round its existing handle.
const held=!!spec.alexWalk?.trade||(spec.props||[]).some(q=>(s<0?
  ['scroll','staff','pole','vitis','broom','flask','lamp','chisel']:
  ['codex','basket','jar','sprig','cloth','net','rope']).includes(q))||
  (s>0&&(spec.quayHand||spec.deckHand||spec.alexWalk?.load))||
  (s<0&&(spec.alexWalk?.porter||spec.amphoraPorter));
const handK=bw*(f?.90:1);
for(let digit=0;digit<4;digit++){
  const gap=[.0161,.00495,-.0062,-.016][digit]*handK;
  const length=[.045,.049,.046,.036][digit]*(f?.94:1);
  const radius=[.00565,.0059,.0055,.0047][digit]*handK;
  const bend=held?2.45:.38+.125*digit+.1*Math.sin(phase);
  const base=-.193+(digit===3?.003:0),axis=[],rows=[];
  let x=.0001,y=base;
  for(let j=0;j<5;j++){
    const turn=bend*[.025,.145,.57,.91,1][j];
    const dy=length*[0,.34,.32,.255,.085][j];
    x-=s*dy*Math.sin(turn);y-=dy*Math.cos(turn);
    const z=.003+gap*(1+.024*j)+(held?.0024:.00045)*j;
    axis.push([x,y,z]);
    const r=radius*[1.04,1,.91,.78,.10][j];
    rows.push(mhRing(5).map(a=>{
      const dx=r*Math.cos(a);
      return [x+dx*Math.cos(turn),y-s*dx*Math.sin(turn),z+r*Math.sin(a)];
    }));
  }
  mhSheet(Lw,rows,{axis:j=>axis[j],color:skin,tone:(j,i)=>{
    const outer=s*Math.cos(i*Math.PI*.4);
    return .94+.12*outer-.16*Math.abs(Math.sin(i*Math.PI*.4))+(j===3?.08:0);
  }});
}
