// Streets, the Heptastadion and the island use the same draw pool. Distant
// roofs persist past the point where fine leaves and cords disappear.
const coastKit=new Map(),coastObjects=[],breeze={value:0};
const leaves=new on({vertexColors:true,roughness:.87,side:oi});
resources.push(leaves);
leaves.onBeforeCompile=shader=>{
  shader.uniforms.coastTime=breeze;
  shader.vertexShader='attribute float sway; uniform float coastTime;\n'+shader.vertexShader.replace(
    '#include <begin_vertex>',`#include <begin_vertex>
    float gust=coastTime*1.81+modelMatrix[3].x*2.7+position.y*.54+position.z*.65;
    transformed.x+=sway*(.056*sin(gust)+.014*sin(gust*3.1));
    transformed.z+=sway*.031*cos(gust*.92);`);
};
function placeCoast(kind,x,z,angle=0,size=1){
  const seed=Math.abs(Math.round(x*13+z*37))%5,key=kind+seed;
  if(!coastKit.has(key))coastKit.set(key,mhIslandDetail(kind,seed).geo());
  const green=['olive','date','strand','planter','young'].includes(kind);
  const prop=mesh(root,coastKit.get(key),green?leaves:lit,kind!=='reef');
  prop.position.set(x,.065,z);prop.rotation.y=angle;prop.scale.setScalar(.242*size);
  const range={house:128,date:68,olive:52,reef:46,nets:32,strand:19}[kind]||31;
  coastObjects.push({prop,range,kind});
}
function showCoast(v,time){
  breeze.value=time;
  for(const {prop,range,kind} of coastObjects){
    const dx=prop.position.x-v.x,dz=prop.position.z-v.y;
    prop.visible=dx*dx+dz*dz<range*range;
    if(prop.visible&&kind!=='reef')prop.castShadow=dx*dx+dz*dz<144;
  }
}
for(const [x,z,f] of It.pharosYards||[])placeCoast('house',x,z,f*Math.PI/2);
