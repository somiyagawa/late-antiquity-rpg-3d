// Roman-Egyptian wooden writing tablets are well attested in the 2nd–3rd c.
// The particular diptych, wax colour and Isidora's use of it are a plausible
// visualization of her unchanged fictional role as a night recorder.
if(spec.pharosNightRecorder){
  const wood='#6f4a2f',edge='#3f2b20',wax='#4b4135',cord='#9b774d';
  const tablet=G(),b=bn();
  tablet.name='pharos-night-diptych';
  tablet.position.set(.004,-.192,.026);
  tablet.rotation.set(.02,0,-.11);
  arms[0].elbow.add(tablet);
  for(const x of [-.044,.044]){
    b.add(nn(.078,.122,.008),wood,{p:[x,0,0]});
    b.add(nn(.062,.102,.003),wax,{p:[x,0,.006]});
    for(const y of [-.054,.054])b.add(nn(.078,.005,.004),edge,{p:[x,y,.010]});
  }
  for(const y of [-.043,.043])b.add(Ki(.0023,.0023,.025,6),cord,
    {p:[0,y,.004],r:[Math.PI/2,0,0]});
  addBn(tablet,b);

  const stylus=G(),s=bn();
  stylus.name='pharos-night-stylus';
  stylus.position.set(.006,-.204,.018);
  stylus.rotation.set(0,0,-.17);
  arms[1].elbow.add(stylus);
  s.add(Ki(.0032,.0020,.108,6),'#756b5e',{r:[0,0,Math.PI/2]});
  s.add(Ki(.0045,.0032,.018,6),'#8c8275',{p:[-.060,0,0],r:[0,0,Math.PI/2]});
  addBn(stylus,s);
  torso.userData.nightTablet=tablet;
  torso.userData.nightStylus=stylus;
}
