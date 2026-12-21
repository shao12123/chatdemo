// Scheme 1 transports both the fine light and the moving stars from the
// galaxy lanes to the reference rays. The same paths work in reverse.
window.asciiBurst=(()=>{
  const cols=196,rows=105,width=1176,height=630;
  const light=new Float32Array(cols*rows);
  const targets=[];
  function prepare(stars,dust){
    if(targets.length)return;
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
      targets.push({x:(lo%cols+random())*6-width/2,y:(Math.floor(lo/cols)+random())*6-height/2});
    }
    targets.sort((a,b)=>a.x-b.x);
  }

  // Match nearby departures to nearby destinations once per journey.
  // Keep some variation inside each group so the stars don't move in rows.
  function pair(stars,dust,bandY){
    const moving=[...stars,...dust].filter(p=>!p.foreground);
    for(const p of moving){
      p.rankX=p.flowX+.29*p.bend;
      p.rankY=p.flowY-bandY(p.flowX)+.35*p.bend;
    }
    moving.sort((a,b)=>a.rankX-b.rankX);
    for(let i=0;i<moving.length;i+=320){
      const group=moving.slice(i,i+320).sort((a,b)=>a.rankY-b.rankY);
      const ends=targets.slice(i,i+320).sort((a,b)=>a.y-b.y);
      for(let j=0;j<group.length;j++){
        group[j].burstX=ends[j].x;
        group[j].burstY=ends[j].y;
      }
    }
  }

  // Inverse sampling keeps the fine character field continuous as it uncoils.
  // Spread a compressed stream into rays, with a slightly later arrival at the tips.
  function project(columns,w,h,x,y,scale,t,bandY){
    const k=1-t;
    const span=w*k+width*scale*t;

    for(const column of columns){
      const u=(column.x-x)/span+.5;
      const phase=t-.48*t*k*Math.abs(u-.5);
      const depth=h*.32*(1-phase)+height*scale*phase;
      const arc=Math.sin((u-.5)*6.28)*h*.06*4*phase*(1-phase);
      const axis=(1-phase)*bandY(u)*h+phase*y+arc;
      column.u=u*cols-.5;
      column.detail=.64*phase;
      column.v=rows*.5-.5-axis*rows/depth;
      column.step=rows/depth;
    }
  }
  function intensity(column,y){
    const x=column.u,v=column.v+y*column.step;
    if(x<0||x>=cols-1||v<0||v>=rows-1)return 0;
    const i=Math.floor(x),j=Math.floor(v),p=j*cols+i,a=x-i,b=v-j;
    const top=light[p]*(1-a)+light[p+1]*a;
    const bottom=light[p+cols]*(1-a)+light[p+cols+1]*a;
    return column.detail*(top*(1-b)+bottom*b);
  }
  return {prepare,pair,project,intensity,width,height};
})();
