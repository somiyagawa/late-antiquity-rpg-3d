// Add the load only after the two arm joints exist. The left forearm carries
// a shallow plaited basket; the right hand presents the smaller chate/snake
// melon described by the unchanged item-gift dialogue.
if(spec.alexNeighbour){
  const weave='#aa824d',dark='#6d4d2f',rim='#c39b62',fruit='#a9a54f',stem='#61713c';
  const basket=G(),b=bn();
  basket.name='neighbour-evening-basket';
  basket.position.set(-.005,-.196,.032);
  basket.rotation.set(.03,0,-.10);
  arms[0].elbow.add(basket);
  b.add(En([[0,0],[.086,.004],[.105,.055],[.112,.105],[.107,.119]],14),weave,{p:[0,-.015,0]});
  for(let i=0;i<5;i++)b.add(Ki(.0024,.0024,.205,5),i%2?dark:rim,
    {p:[0,.028+i*.018,0],r:[0,0,Math.PI/2]});
  for(const x of [-.088,.088]){
    b.add(Ki(.006,.006,.145,6),dark,{p:[x,.118,0]});
  }
  b.add(Ki(.006,.006,.178,6),dark,{p:[0,.186,0],r:[0,0,Math.PI/2]});
  // One longer household fruit remains in the basket. Long-fruited forms of
  // C. melo are safer than a modern netted cantaloupe silhouette.
  b.add(Ki(.033,.040,.142,12),fruit,{p:[-.014,.123,.018],r:[0,0,Math.PI/2]});
  b.add(Ki(.006,.006,.021,6),stem,{p:[-.087,.123,.018],r:[0,0,Math.PI/2]});
  addBn(basket,b);
  const gift=G(),g=bn();
  gift.name='neighbour-small-melon';
  gift.position.set(.001,-.206,.025);
  gift.rotation.set(.05,0,.08);
  arms[1].elbow.add(gift);
  g.add(Ki(.029,.035,.112,12),'#b6ad52',{r:[0,0,Math.PI/2]});
  g.add(Ki(.005,.005,.018,6),stem,{p:[-.064,0,0],r:[0,0,Math.PI/2]});
  addBn(gift,g);
  torso.userData.mealBasket=basket;
  torso.userData.giftMelon=gift;
}
