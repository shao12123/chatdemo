// Scheme 1: the reference steers the light field and character distribution.
// The camera and particle trajectories are shared with the star field.
window.asciiBurst=(()=>{
  const cols=544,rows=544,step=2,width=cols*step,height=rows*step;
  // This is a brightness mask for the character grid, never a visible bitmap.
  const mask=document.createElement('canvas');
  let ready=false;
  function prepare(stars,dust){
    if(ready)return;
    const data=Uint8Array.from(atob(window.burstData),c=>c.charCodeAt(0));
    // The midpoint of the two cores in the cropped 336 x 336 reference.
    function sample(x,y){
      x+=158;y+=176;
      if(x<0||x>=335||y<0||y>=335)return 0;
      const col=Math.floor(x),row=Math.floor(y),i=row*336+col;
      const a=x-col,b=y-row;
      return ((1-b)*(data[i]*(1-a)+data[i+1]*a)+b*(data[i+336]*(1-a)+data[i+337]*a))/255;
    }
    mask.width=cols;mask.height=rows;
    const ctx=mask.getContext('2d'),image=ctx.createImageData(cols,rows);
    const mass=new Float64Array(cols*rows);
    let total=0,state=5075;
    const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
    // Trace each of the reference's four-point stars in its rotated axes.
    // A quadratic between tips gives a smooth, concave edge in every quadrant.
    const cos=Math.cos(.50),sin=Math.sin(.50);
    const edge=new Float32Array(cols*rows).fill(Infinity);
    function trace(cx,cy,r){
      for(let i=0;i<mass.length;i++){
        const x=i%cols-cols/2-cx,y=Math.floor(i/cols)-rows/2-cy;
        const u=Math.abs(x*cos-y*sin),v=Math.abs(x*sin+y*cos);
        // Along the curve u-v = r*(1-2t). Project onto its local normal.
        const t=Math.max(0,Math.min(1,.5*(1+(v-u)/r)));
        const a=1-t;
        const du=u-r*(a*a+.21*a*t),dv=v-r*(t*t+.21*a*t);
        const nx=.105*a+.895*t,ny=.895*a+.105*t;
        const distance=u>r||v>r ? Math.hypot(du,dv) : (du*nx+dv*ny)/Math.hypot(nx,ny);
        edge[i]=Math.min(edge[i],distance);
      }
    }
    trace(46,-31,139);
    trace(-46,31,99);
    for(let i=0;i<mass.length;i++){
      const x=i%cols-cols/2,y=Math.floor(i/cols)-rows/2;
      // Keep the cores clear while extending the outer fade beyond the dense rim.
      const d=edge[i];
      const falloff=d/(d<0 ? 6.5 : 21);
      const rim=Math.exp(-falloff*falloff);
      const profile=d<0 ? rim : .75*rim+.25*Math.exp(-(d*d)/(34*34));
      const signal=profile*(.60+.22*sample(x,y));
      image.data[i*4+3]=255*signal;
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
      p.burstX=(lo%cols+random())*step-width/2;
      p.burstY=(Math.floor(lo/cols)+random())*step-height/2;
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

  // Keep comparable stars in the same brightness group, then favour
  // nearby destinations without giving the whole galaxy one turning axis.
  function pair(grid,w,h,burst){
    const from=[],to=[];
    for(const c of grid){
      if(c.start>.012)from.push(c);
      if(c.end>.012)to.push(c);
    }
    if(!from.length||!to.length)return [];
    from.sort((a,b)=>b.start-a.start);
    to.sort((a,b)=>b.end-a.end);
    const paths=[],count=Math.max(from.length,to.length);
    const group=Math.ceil(Math.min(from.length,to.length)/12);
    const rank=(a,b)=>a.x-b.x+w*(burst ? .095 : .36)*(a.q-b.q);
    for(let i=0;i<Math.min(from.length,to.length);i+=group){
      const limit=Math.min(i+group,from.length,to.length);
      const sources=from.slice(i,limit).sort(rank);
      const ends=to.slice(i,limit).sort(rank);
      // Match vertical neighbours within each column so nearby stars travel together.
      if(burst){
        const byHeight=(a,b)=>a.y-b.y+h*.065*(a.q-b.q);
        const size=Math.ceil(group/12);
        for(let k=0;k<sources.length;k+=size){
          for(const list of [sources,ends]){
            const slice=list.slice(k,k+size).sort(byHeight);
            for(let n=0;n<slice.length;n++)list[k+n]=slice[n];
          }
        }
      }
      for(let j=i;j<limit;j++){
        from[j]=sources[j-i];
        to[j]=ends[j-i];
      }
    }
    for(let i=0;i<count;i++){
      const a=from[i%from.length],b=to[i%to.length];
      const dx=b.x-a.x,dy=b.y-a.y;
      const distance=Math.hypot(dx,dy);
      const reach=Math.min(1,distance/Math.min(w,h));
      const seed=(a.q*57+b.q*13)%1;
      const local=Math.sin(a.x*.014+a.y*.009)*Math.cos(a.y*.022);
      // Longer journeys start sooner. Stagger the landing independently,
      // avoiding a single frame in which the last group locks into place.
      const delay=(.14+.065*local+.15*(seed-.5))*(1-.70*reach);
      const finish=1-(.015+.20*((b.q*29+a.q*7)%1))*(1-.8*reach);
      const bend=(local*.6+(seed-.5)*.8)*Math.min(42,distance*.12);
      const normal=bend/Math.max(1,distance);
      paths.push({a,b,dx,dy,delay,duration:finish-delay,
        bendX:-dy*normal,bendY:dx*normal,skew:(b.q-.5)*(burst ? .34 : .72),
        source:i<from.length?a.start:0,target:i<to.length?b.end:0});
    }
    return paths;
  }
  return {prepare,pair,paint,width,height};
})();
