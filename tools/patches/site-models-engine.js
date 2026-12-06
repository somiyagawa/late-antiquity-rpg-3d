// ---- Site models (Sketchfab CC BY / CC0 scans and reconstructions) ----
// window.SITE_MODELS = {models:{key: "./assets/models/key.glb" | base64}, placements:[...], credits:{...}}
// A placement either replaces a named procedural monument (placed on its anchor, its own height)
// or stands at tile coordinates {x,z}. The procedural monument stays visible until the model has
// loaded, so a missing or failed model never leaves a hole in the scene.
const mhSiteSide=new Map(), mhSiteCache=new Map();
function mhSitePlacements(zoneId){const S=typeof window<"u"&&window.SITE_MODELS;if(!S||!S.placements)return [];return S.placements.filter(p=>p.zone===zoneId&&S.models&&S.models[p.model]);}
const mhOcBase=Oc;
Oc=function(zone){
  const r=mhOcBase(zone),pl=mhSitePlacements(zone&&zone.id);
  if(typeof window<"u"&&r&&r.items&&zone)(window.__mhMonNames||(window.__mhMonNames={}))[zone.id]=r.items.filter(it=>it.name).map(it=>[it.name,+it.x.toFixed(2),+it.z.toFixed(2)]);
  if(!pl.length||!r||!r.items)return r;
  const recs=[];
  r.items=r.items.map(it=>{
    const p=pl.find(q=>q.replace&&q.replace===it.name);
    if(!p)return it;
    return {...it,build:(t,a,e)=>{const side=new Nc(),o=it.build(side,a,e)||{};recs.push({p,side,x:it.x,z:it.z,y:a,height:o.height||it.height||10});return o;}};
  });
  mhSiteSide.set(zone.id,{recs});
  return r;
};
function mhMat4Mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s;}return o;}
function mhTRS(n){
  if(n.matrix)return n.matrix.slice();
  const [x,y,z,w]=n.rotation||[0,0,0,1],[sx,sy,sz]=n.scale||[1,1,1],[tx,ty,tz]=n.translation||[0,0,0];
  return [(1-2*(y*y+z*z))*sx,(2*(x*y+z*w))*sx,(2*(x*z-y*w))*sx,0,(2*(x*y-z*w))*sy,(1-2*(x*x+z*z))*sy,(2*(y*z+x*w))*sy,0,(2*(x*z+y*w))*sz,(2*(y*z-x*w))*sz,(1-2*(x*x+y*y))*sz,0,tx,ty,tz,1];
}
async function mhParseGlb(buf){
  const dv=new DataView(buf);
  if(dv.getUint32(0,true)!==0x46546C67)throw new Error("not a GLB");
  let off=12,json=null,bin=null;
  while(off<buf.byteLength){const len=dv.getUint32(off,true),type=dv.getUint32(off+4,true),start=off+8;
    if(type===0x4E4F534A)json=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,start,len)));
    else if(type===0x004E4942)bin=buf.slice(start,start+len);
    off=start+len;}
  if(!json)throw new Error("GLB without JSON");
  const COMP={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},SIZE={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
  const views=json.bufferViews||[];
  function accessor(i){
    const a=json.accessors[i],T=COMP[a.componentType],n=SIZE[a.type],v=views[a.bufferView],out=new T(a.count*n);
    if(a.bufferView===void 0)return {array:out,size:n,normalized:!!a.normalized,acc:a};
    const base=(v.byteOffset||0)+(a.byteOffset||0),stride=v.byteStride||n*T.BYTES_PER_ELEMENT;
    if(stride===n*T.BYTES_PER_ELEMENT)out.set(new T(bin,base,a.count*n));
    else{const src=new DataView(bin);const get={5120:"getInt8",5121:"getUint8",5122:"getInt16",5123:"getUint16",5125:"getUint32",5126:"getFloat32"}[a.componentType];
      for(let e=0;e<a.count;e++)for(let c=0;c<n;c++)out[e*n+c]=src[get](base+e*stride+c*T.BYTES_PER_ELEMENT,true);}
    return {array:out,size:n,normalized:!!a.normalized,acc:a};
  }
  const images=await Promise.all((json.images||[]).map(async im=>{
    try{const v=views[im.bufferView],blob=new Blob([new Uint8Array(bin,v.byteOffset||0,v.byteLength)],{type:im.mimeType||"image/jpeg"});
      return await createImageBitmap(blob,{imageOrientation:"none",premultiplyAlpha:"none"});}catch(err){return null;}
  }));
  const texCache=new Map();
  function texture(i){
    if(i===void 0||!json.textures||!json.textures[i])return null;
    if(texCache.has(i))return texCache.get(i);
    const t=json.textures[i],src=t.extensions&&t.extensions.EXT_texture_webp?t.extensions.EXT_texture_webp.source:t.source,img=images[src];
    let tex=null;if(img){tex=new fi(img);tex.colorSpace=Et;tex.flipY=!1;tex.wrapS=tex.wrapT=1e3;tex.anisotropy=4;tex.needsUpdate=!0;}
    texCache.set(i,tex);return tex;
  }
  const matCache=new Map();
  function material(i){
    if(matCache.has(i))return matCache.get(i);
    const m=i===void 0?{}:json.materials[i],pb=m.pbrMetallicRoughness||{},f=pb.baseColorFactor||[1,1,1,1],map=texture(pb.baseColorTexture&&pb.baseColorTexture.index);
    const mat=new on({map,roughness:1,metalness:0,side:m.doubleSided?oi:Vi});
    mat.color.setRGB(f[0],f[1],f[2]);
    if(m.alphaMode==="MASK")mat.alphaTest=m.alphaCutoff??.5;
    matCache.set(i,mat);return mat;
  }
  const root=new ei,bounds=[1/0,1/0,1/0,-1/0,-1/0,-1/0],geoms=[],mats=new Set();let tris=0;
  function node(ni,parentM,parentObj){
    const n=json.nodes[ni],local=mhTRS(n),world=mhMat4Mul(parentM,local),obj=new ei;
    obj.matrixAutoUpdate=!1;obj.matrix.fromArray(local);parentObj.add(obj);
    if(n.mesh!==void 0)for(const pr of json.meshes[n.mesh].primitives){
      if(pr.mode!==void 0&&pr.mode!==4)continue;
      const g=new Vt,pos=accessor(pr.attributes.POSITION);
      g.setAttribute("position",new zt(pos.array,3,pos.normalized));
      if(pr.attributes.NORMAL!==void 0){const nm=accessor(pr.attributes.NORMAL);g.setAttribute("normal",new zt(nm.array,3,nm.normalized));}
      if(pr.attributes.TEXCOORD_0!==void 0){const uv=accessor(pr.attributes.TEXCOORD_0);g.setAttribute("uv",new zt(uv.array,2,uv.normalized));}
      if(pr.indices!==void 0){const ix=accessor(pr.indices);g.setIndex(new zt(ix.array,1));tris+=ix.array.length/3;}else tris+=pos.array.length/9;
      if(pr.attributes.NORMAL===void 0)g.computeVertexNormals();
      g.computeBoundingSphere();
      const mn=pos.acc.min,mx=pos.acc.max;
      if(mn&&mx)for(let c=0;c<8;c++){const p=[c&1?mx[0]:mn[0],c&2?mx[1]:mn[1],c&4?mx[2]:mn[2]];
        for(let k=0;k<3;k++){const v=world[k]*p[0]+world[4+k]*p[1]+world[8+k]*p[2]+world[12+k];bounds[k]=Math.min(bounds[k],v);bounds[3+k]=Math.max(bounds[3+k],v);}}
      const mat=material(pr.material),mesh=new Gt(g,mat);
      mesh.castShadow=!0;mesh.receiveShadow=!0;mesh.name="siteModel";obj.add(mesh);geoms.push(g);mats.add(mat);
    }
    for(const c of n.children||[])node(c,world,obj);
  }
  const sc=json.scenes?json.scenes[json.scene||0]:{nodes:(json.nodes||[]).map((_,k)=>k)};
  for(const ni of sc.nodes||[])node(ni,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],root);
  root.updateMatrixWorld(!0);
  return {root,bounds,tris,geoms,mats:[...mats]};
}
function mhSiteModel(key){
  if(mhSiteCache.has(key))return mhSiteCache.get(key);
  const src=window.SITE_MODELS.models[key];
  const url=/^(\.\/|https?:|data:)/.test(src)?src:"data:model/gltf-binary;base64,"+src;
  const job=fetch(url).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.arrayBuffer();}).then(mhParseGlb);
  job.catch(err=>{console.warn("[site models]",key,err&&err.message);mhSiteCache.delete(key);});
  mhSiteCache.set(key,job);return job;
}
function mountSiteModels(F,jt,mats){
  const pl=mhSitePlacements(F.id),sd=mhSiteSide.get(F.id);mhSiteSide.delete(F.id);
  if(!pl.length)return;
  const info=jt.info||{},hAt=(x,z)=>info.heightAt?info.heightAt(x,z):0;
  const status=window.__siteModelStatus||(window.__siteModelStatus={});
  for(const p of pl){
    const rec=p.replace?sd&&sd.recs.find(r=>r.p===p):null;
    if(p.replace&&!rec){status[F.id+":"+p.model]="no-anchor";continue;}
    let sideMesh=null;
    if(rec&&rec.side.p.length){sideMesh=new Gt(rec.side.geometry(),mats.monument);sideMesh.castShadow=!0;sideMesh.receiveShadow=!0;sideMesh.name="monuments";jt.group.add(sideMesh);}
    const ax=rec?rec.x+(p.dx||0):p.x,az=rec?rec.z+(p.dz||0):p.z,ay=(rec?rec.y:hAt(p.x,p.z))+(p.dy||0);
    const targetH=l(p.heightM||(rec?rec.height/By:10));
    status[F.id+":"+p.model]="loading";
    mhSiteModel(p.model).then(m=>{
      if(!jt.group.parent){return;}
      const b=m.bounds,h=Math.max(1e-6,b[4]-b[1]),s=p.scale?l(p.scale):targetH/h;
      const outer=new ei,inner=m.root.clone();
      inner.position.set(-(b[0]+b[3])/2*s,-b[1]*s,-(b[2]+b[5])/2*s);inner.scale.setScalar(s);
      outer.position.set(ax,ay,az);outer.rotation.y=(p.rotY||0)*Math.PI/180;outer.name="siteModel:"+p.model;
      outer.add(inner);jt.group.add(outer);
      status[F.id+":"+p.model]="shown";
      if(sideMesh&&!p.keepProcedural)sideMesh.visible=!1;
    }).catch(()=>{status[F.id+":"+p.model]="failed";});
  }
}
