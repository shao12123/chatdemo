// Scheme 1: the reference steers the light field and character distribution.
// The camera and particle trajectories are shared with the star field.
window.asciiBurst=(()=>{
  const cols=196,rows=105,width=1176,height=630;
  const color=document.createElement('canvas'),atlas=document.createElement('canvas');
  const glyphs=' .:codernt';
  const smooth=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
  let data,theme,step,tiles;
  function prepare(stars,dust){
    if(data)return;
    data=Uint8Array.from(atob(window.burstData),c=>c.charCodeAt(0));
    const mass=new Float64Array(cols*rows);
    let total=0,state=5075;
    const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<mass.length;i++){
      const j=i*4;
      total+=(data[j]+data[j+1]+data[j+2]+data[j+3])**1.65;
      mass[i]=total;
    }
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
  }
  function build(dark,ratio){
    theme=dark;
    color.width=cols;color.height=rows;
    const gas=color.getContext('2d'),map=gas.createImageData(cols,rows);
    for(let i=0;i<data.length;i+=4){
      const peak=Math.max(1,data[i],data[i+1],data[i+2]);
      const edge=smooth(Math.min(i/4/cols,rows-i/4/cols)/7);
      for(let k=0;k<3;k++){
        const hue=data[i+k]/peak;
        map.data[i+k]=dark?255*hue:190*hue-35;
      }
      map.data[i+3]=peak*edge*(dark?1:.72);
    }
    gas.putImageData(map,0,0);
    step=Math.ceil(ratio*13);
    atlas.width=glyphs.length*step;atlas.height=step;
    const pen=atlas.getContext('2d');
    pen.fillStyle=dark?'#fff9ef':'#071d42';
    pen.font='400 '+8.3*ratio+'px Menlo,monospace';
    pen.textAlign='center';pen.textBaseline='middle';
    for(let k=1;k<glyphs.length;k++)pen.fillText(glyphs[k],(k+.5)*step,step*.51);
    tiles=[];
    for(let y=4;y<height;y+=8.6)for(let x=3;x<width;x+=5.7){
      const i=4*(Math.floor(y/6)*cols+Math.floor(x/6));
      const l=(data[i]*.35+data[i+1]*.5+data[i+2]*.15)/255;
      const q=Math.abs(Math.sin(x*12.98+y*78.23)*43758.5453)%1;
      const strength=Math.min(1,Math.max(l*.74,data[i+3]/255)*(.6+.65*q))*smooth(Math.min(y,height-y)/45);
      if(strength<.04)continue;
      tiles.push({x:x-width/2,y:y-height/2,q,strength,
        phase:Math.hypot(x-width/2,y-height/2)*.038+q*1.6});
    }
  }
  function paint(ctx,dark,ratio,x,y,scale,amount,clock){
    if(!amount)return;
    if(theme!==dark||step!==Math.ceil(ratio*13))build(dark,ratio);
    ctx.save();
    ctx.translate(x,y);ctx.scale(scale,scale);
    ctx.globalAlpha=amount*(.97+.03*Math.cos(clock*1.5));
    ctx.drawImage(color,-width/2,-height/2,width,height);
    const span=step/ratio;
    for(const c of tiles){
      const light=c.strength*(.91+.12*Math.cos(c.phase-clock*2.7));
      const tick=Math.floor(clock*3+c.q*11);
      const index=light<.07?1:light<.15?2:light>.5&&c.q>.27?6:3+(tick%7);
      ctx.globalAlpha=Math.min(1,light*1.12)*amount;
      ctx.drawImage(atlas,index*step,0,step,step,c.x-span/2,c.y-span/2,span,span);
    }
    ctx.restore();
  }
  return {prepare,paint};
})();
