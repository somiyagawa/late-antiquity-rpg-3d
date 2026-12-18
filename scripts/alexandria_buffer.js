// The city emits ten floats per vertex. Keep the same final Float32
// values without growing a city-sized JS double array and copying it.
if(i.id==='alexandria_polis'){
  const chunks=[],size=600000;
  let page=null,used=0;
  e.a={push(x,y,z,nx,ny,nz,r,g,b,k){
    if(!page||used===size){page=new Float32Array(size);chunks.push(page);used=0}
    page[used++]=x;page[used++]=y;page[used++]=z;
    page[used++]=nx;page[used++]=ny;page[used++]=nz;
    page[used++]=r;page[used++]=g;page[used++]=b;page[used++]=k;
  }};
  e.data=()=>{
    const data=new Float32Array(Math.max(0,chunks.length-1)*size+used);
    chunks.forEach((p,n)=>data.set(p===page?p.subarray(0,used):p,n*size));
    chunks.length=0;page=null;used=0;
    return data;
  };
}
