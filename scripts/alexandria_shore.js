// Shade along the two signposted approaches, from the avenue and the quay.
for(const [x,z] of [[435,403.6],[413,400.44],[404,403.54],[441,400.52],[405.42,384],
  [408.55,374],[405.49,365],[408.55,350],[405.39,333],[408.59,314],[405.46,299],
  [390.64,396],[394.54,383],[390.64,372],[394.56,356],[390.64,345],[394.56,336],
  [383,334.6],[370,330.64],[357,334.58],[342,330.64],[332,334.57],
  [325.64,319],[329.61,307],[400,284],[393,295.37],[382,299.52],[368,295.41],
  [358,299.54],[347,295.43],[334,299.51],[321,295.44],[316.6,287],[326.6,279]]){
  if(It.grid[Math.round(z)]?.[Math.round(x)]!=='.')continue;
  const k=Math.floor(x+z);
  placeCoast(x===435||x===413||k%4===1?'fig':k%3?'young':'olive',x,z,k,.91);
  placeCoast('planter',x+.49,z+.49,k*.9,.83);
}
// Rock aprons follow actual land/water boundaries, never bridging a channel.
// The middle remains clear for walkers, animals and carts.
for(let z=161;z<280;z+=3){
  const row=It.grid[z],mid=279.5+(z-164.5)*4/11;
  if(row?.[Math.round(mid)]!=='.')continue;
  for(const d of [-1,1]){
    let x=Math.round(mid);
    while(row[x+d]==='.'&&Math.abs(x-mid)<18)x+=d;
    if(row[x+d]!=='~')continue;
    const a=-d*Math.PI/2;
    placeCoast('reef',mid+11.16*d,z,a,.92+.27*Math.sin(z));
    x=mid+4.1*d;
    if(z%5!==0)placeCoast('strand',x+.19*d,z+.43,a,1.1+(z%4)*.28);
    if(z%15===2)placeCoast('nets',x+.13*d,z-.18,a);
  }
}
for(const [x,z,a] of [[320,269,0],[310,243,1],[299,213,0],[290,183,2],[275,161,0],
                       [282,145,1],[288,106,0],[301,78,0],[317,55,3],[335,41,0],[362,38,2]]){
  if(It.grid[z]?.[x]==='.')market(x,z,a*Math.PI/2,a%2?4:3);
}
// Irregular groups, taller on the sheltered side of the island. Give the
// bends in the route a different silhouette from either direction.
for(const [x,z] of [[326,280],[313,285],[319,255],[303,211],[291,181],
  [278,155],[287,150],[282,138],[291,134],[276,125],[288,118],[282,105],[296,104],
  [280,97],[286,90],[291,81],[299,72],[306,79],[315,73],[317,64],[311,59],
  [317,52],[324,46],[323,41],[333,43],[343,38],[351,33],[366,33],[379,33],[405,32]]){
  const a=x*2.4+z;
  placeCoast('date',x,z,a,1+.13*Math.sin(a));
  if(z<159||z>269)placeCoast('olive',x+.92,z+.7,a,.69+.21*Math.cos(a));
  placeCoast('strand',x-.3,z+.53,a,1.32);
}
for(const [x,z,a] of [[286,152,3],[282,130,1],[286,113,3],[282,87,1],[298,73,0],[315,67,1],[321,49,3],[330,38,0],[345,41,2],[357,38,2],[374,38,2],[388,38,2],[404,27,3]]){
  placeCoast('nets',x,z,a*Math.PI/2);
  placeCoast('planter',x+.73,z+.7,a);
}
for(let x=351;x<394;x+=3){
  placeCoast('reef',x,39.74,Math.PI,1.14);
  placeCoast('strand',x,39,0,1.62);
}
// Sheltered pockets around the work yards. Leave gaps between tufts
// and leave the path through the middle of each group open.
for(const [x,z] of [[282,149],[286,141],[282,132],[286,126],[281,115],[286,108],[282,99],
  [287,95],[282,81],[291,73],[302,77],[314,73],[317,57],[322,44],[341,38],[369,37]]){
  placeCoast('olive',x,z,z*.8,.76);
  placeCoast('date',x+.74,z-.62,x,1.23);
  placeCoast('strand',x-.56,z+.31,z,2.12);
  placeCoast('strand',x+.78,z+.22,x,1.68);
  placeCoast('strand',x-.26,z-.65,x+z,1.22);
}
