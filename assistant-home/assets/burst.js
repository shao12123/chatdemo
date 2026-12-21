// Scheme 1 transports both the fine light and the moving stars from the
// galaxy lanes to the reference rays. The same paths work in reverse.
window.asciiBurst=(()=>{
  const cols=196,rows=105,width=1176,height=630;
  const light=new Float32Array(cols*rows);
  let ready=false;
  function prepare(stars,dust){
    if(ready)return;
    const data=Uint8Array.from(atob(window.burstData),c=>c.charCodeAt(0));
    const mass=new Float64Array(cols*rows);
    let total=0,state=5075;
    const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<mass.length;i++){
      const j=i*4;
      const luma=(.32*data[j]+.53*data[j+1]+.15*data[j+2])/255;
      const signal=.76*luma+.24*data[j+3]/255;
      const row=Math.floor(i/cols);
      light[i]=signal*Math.min(1,(row+.5)/6,(rows-row-.5)/6);
      total+=signal**1.45;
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
    ready=true;
  }

  function intensity(x,y){
    x=x/6+cols/2-.5;
    y=y/6+rows/2-.5;
    if(x<0||x>=cols-1||y<0||y>=rows-1)return 0;
    const i=Math.floor(x),j=Math.floor(y),p=j*cols+i,a=x-i,b=y-j;
    const top=light[p]*(1-a)+light[p+1]*a;
    const bottom=light[p+cols]*(1-a)+light[p+cols+1]*a;
    return .64*(top*(1-b)+bottom*b);
  }

  // Keep comparable stars in the same brightness group, then favour
  // nearby destinations without giving the whole galaxy one turning axis.
  function pair(grid,w,h){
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
    const rank=(a,b)=>a.x-b.x+w*.36*(a.q-b.q);
    for(let i=0;i<Math.min(from.length,to.length);i+=group){
      const limit=Math.min(i+group,from.length,to.length);
      const sources=from.slice(i,limit).sort(rank);
      const ends=to.slice(i,limit).sort(rank);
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
        bendX:-dy*normal,bendY:dx*normal,skew:(b.q-.5)*.72,
        source:i<from.length?a.start:0,target:i<to.length?b.end:0});
    }
    return paths;
  }
  return {prepare,pair,intensity,width,height};
})();
