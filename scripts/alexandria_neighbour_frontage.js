// A legible residential threshold behind town_alexandria_neighbour at
// up(69),up(76)=(347,382). Kom el-Dikka supports Roman domestic frontage and
// painted plaster in Alexandria; this exact doorway, colours and fittings are
// reconstruction and add no collision or room.
function neighbourFrontage(){
  const m=mhRegMesh(),plaster=Ee('#d8c8a7'),worn=Ee('#b59f7c'),socle=Ee('#855846');
  const wood=Ee('#62412d'),shadow=Ee('#211c18'),stone=Ee('#b9aa8d'),iron=Ee('#4d4740');
  plank(m,0,1.44,.12,4.10,2.88,.18,plaster);
  plank(m,0,.36,.225,4.12,.72,.035,socle);
  // Recessed opening, sill and two jambs. The left leaf is left partly open.
  plank(m,0,1.20,.222,1.33,2.36,.045,shadow);
  plank(m,-.82,1.20,.25,.26,2.46,.22,worn);
  plank(m,.82,1.20,.25,.26,2.46,.22,worn);
  plank(m,0,2.46,.25,1.90,.22,.22,worn);
  plank(m,0,.085,.55,1.88,.17,.72,stone);
  plank(m,-.44,1.19,.29,.54,2.18,.075,wood);
  for(let y=.28;y<2.15;y+=.31)plank(m,-.44,y,.334,.51,.025,.025,iron);
  // A shallow plaster loss and wear along the step; no invented inscription.
  plank(m,1.43,1.83,.224,.76,.47,.024,worn);
  plank(m,-1.46,.76,.224,.63,.31,.024,worn);
  const prop=mesh(root,m.geo());
  prop.name='alexandria-neighbour-frontage';
  prop.position.set(344.53,H(344.53,382),382);
  prop.rotation.y=Math.PI/2;
  prop.scale.setScalar(.242);
  streetDetails.push(prop);
}
neighbourFrontage();
