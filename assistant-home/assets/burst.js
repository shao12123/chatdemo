// Scheme 1: the reference steers the light field and character distribution.
// The camera and particle trajectories are shared with the star field.
window.asciiBurst=(()=>{
  const cols=196,rows=105,width=1176,height=630;
  // This is a brightness mask for the character grid, never a visible bitmap.
  const mask=document.createElement('canvas');
  let ready=false;
  function prepare(stars,dust){
    if(ready)return;
    const data=Uint8Array.from(atob(window.burstData),c=>c.charCodeAt(0));
    mask.width=cols;mask.height=rows;
    const ctx=mask.getContext('2d'),image=ctx.createImageData(cols,rows);
    const mass=new Float64Array(cols*rows);
    let total=0,state=5075;
    const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<mass.length;i++){
      const j=i*4;
      const luma=(.32*data[j]+.53*data[j+1]+.15*data[j+2])/255;
      const signal=.76*luma+.24*data[j+3]/255;
      const row=Math.floor(i/cols);
      const edge=Math.min(1,(row+.5)/6,(rows-row-.5)/6);
      image.data[j+3]=255*signal*edge;
      total+=signal**1.45;
      mass[i]=total;
    }
    ctx.putImageData(image,0,0);
    for(const p of [...stars,...dust]){
      if(p.foreground)continue;
      const target=random()*total;
      let lo=0,hi=mass.length-1;
      while(lo<hi){
        const mid=(lo+hi)>>>1;
        if(mass[mid]<=target)lo=mid+1;
        else hi=mid;
      }
      p.burstX=(lo%cols+random())*6-width/2;
      p.burstY=(Math.floor(lo/cols)+random())*6-height/2;
    }
    ready=true;
  }
  function paint(ctx,x,y,scale,amount){
    if(!amount)return;
    ctx.save();
    ctx.globalAlpha=.64*amount;
    ctx.drawImage(mask,x-width*scale/2,y-height*scale/2,width*scale,height*scale);
    ctx.restore();
  }
  return {prepare,paint,width,height};
})();
