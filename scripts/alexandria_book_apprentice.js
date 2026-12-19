// The fictional apprentice at the Mouseion corner carries a small group of
// papyrus book-rolls. Their hanging labels are intentionally blank: title
// tags are documented in Roman Egypt, but no title can be assigned to this
// invented Alexandrian stock. The right arm remains free for conversation.
if(spec.bookApprentice){
  const bundle=G(),b=bn();
  bundle.name='bookseller-labelled-rolls';
  bundle.position.set(.006,.006,.092);
  bundle.rotation.set(.10,0,-.045);
  torso.add(bundle);
  const papyrus=['#dfc998','#ead8a9','#d4b982'],edge='#8c6842',ink='#5b4030';
  for(let i=0;i<3;i++){
    const y=.052-i*.051,z=(i===1?.021:-.004),len=.176-i*.008;
    b.add(Ki(.018,.018,len,14),papyrus[i],{p:[-.006,y,z],r:[0,0,Math.PI/2]});
    for(const x of [-len/2,len/2])
      b.add(Ki(.021,.021,.006,14),edge,{p:[x-.006,y,z],r:[0,0,Math.PI/2]});
    // A cord and a hanging sillybos/pittakion. No simulated script.
    b.add(ms(.021,.0026,4,12),ink,{p:[.042,y,z],r:[Math.PI/2,0,0]});
    const tagX=.056+i*.014;
    b.add(nn(.018,.027,.0025),papyrus[(i+1)%3],{p:[tagX,y-.033,z+.004],r:[0,0,.08*(i-1)]});
    b.add(Ki(.0018,.0018,.026,5),ink,{p:[tagX,y-.014,z+.003]});
  }
  addBn(bundle,b);
  torso.userData.bookBundle=bundle;
}
