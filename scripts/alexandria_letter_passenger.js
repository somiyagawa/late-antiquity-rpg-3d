// Anna is an existing fictional passenger on v15_med_ship.  A folded letter
// is carried inside a plain textile wrap: folding, fibre ties, exterior
// addresses and sealing are documented for Roman Egyptian letters; the
// protective cloth, its colour and the exact carrying pose are reconstruction.
if(spec.letterPassenger){
  const packet=G(),b=bn();
  packet.name='anna-wrapped-letter';
  packet.position.set(.002,.008,.132);
  packet.rotation.set(-.045,0,.018);
  torso.add(packet);
  const cloth='#cbbd9e',fold='#a89577',cord='#866544',seal='#92513d';
  b.add(nn(.142,.098,.022),cloth,{p:[0,.004,0]});
  // Irregular folded edges keep the parcel from reading as a modern envelope.
  b.add(nn(.138,.009,.025),fold,{p:[0,.052,.001]});
  b.add(nn(.010,.092,.025),fold,{p:[-.071,.002,.001]});
  // Two papyrus-fibre ties cross the wrapper. No invented address is shown.
  b.add(nn(.006,.112,.027),cord,{p:[.016,.004,.003]});
  b.add(nn(.157,.006,.027),cord,{p:[0,-.011,.003]});
  b.add(Ki(.015,.015,.007,12),seal,{p:[.016,-.011,.020],r:[Math.PI/2,0,0]});
  addBn(packet,b);
  torso.userData.letterPacket=packet;
}
