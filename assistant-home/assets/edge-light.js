// Reveal a fixed dot matrix in both directions, then breathe in place.
window.createEdgeLight = function (mount, reduced) {
  const canvas = document.createElement('canvas');
  canvas.className = 'edge-light';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  const inset = 1.25, reach = 18, gravity = 460;
  let pointer = null, clip, height, controls;
  function trackPointer(event) {
    if (!running || reduced.matches || event.pointerType === 'touch') return;
    const rect = panel.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    pointer = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height ? {x,y} : null;
  }
  mount.addEventListener('pointermove', trackPointer, {passive:true});
  mount.addEventListener('pointerleave', () => {pointer=null;});
  window.addEventListener('blur', () => {pointer=null;});
  const spread = 1.65, growTime = .22, pitch = 2.75;
  const origins = [];
  let revealDuration, scattering=false, scrollTime=0;
  const inhale=1.6, hold=.3, exhale=2.4, rest=.5;
  const period=inhale+hold+exhale+rest;
  let cycle, cycleStart, tempo, amplitude;
  function nextCycle(){
    cycle++;
    tempo=.9+Math.random()*.2;
    amplitude=.9+Math.random()*.2;
  }
  const smooth = n => (n = Math.max(0, Math.min(1, n)), n * n * (3 - 2 * n));
  let panel, dots, start, frame, last, running = false;

  function layout() {
    const {width:w, height:h,left,top} = panel.getBoundingClientRect();
    controls=Array.from(panel.querySelectorAll('.home-plus,.home-credits,.home-speed,.home-send'))
      .map(el=>el.getBoundingClientRect()).filter(b=>b.width && b.height)
      .map(b=>({x:b.left-left+b.width/2,y:b.top-top+b.height/2,w:b.width/2,h:b.height/2}));
    height=h;
    const r = Math.min(parseFloat(getComputedStyle(panel).borderTopLeftRadius) || 20, w/2, h/2);
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(w*ratio);
    canvas.height = Math.round(h*ratio);
    ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
    // Clip every pass, including free particles, to the inner edge of the stroke.
    clip = new Path2D();
    clip.roundRect(inset,inset,w-2*inset,h-2*inset,Math.max(0,r-inset));
    const dark = document.documentElement.matches('.dark, .theme-dark');
    const a = w-2*r, b = h-2*r, arc = Math.PI*r/2, length = 2*(a+b)+4*arc;
    const palette = dark ? ['#ffffff','#b8b8b8','#626262'] : ['#202020','#626262','#b5b5b5'];
    const nx=Math.round((w-2*inset)/pitch),ny=Math.round((h-2*inset)/pitch);
    let seed=173;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    dots=[];
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
      const x=inset+(i+.5)*(w-2*inset)/nx,y=inset+(j+.5)*(h-2*inset)/ny;
      const u=Math.min(x,w-x),v=Math.min(y,h-y);
      if(Math.min(u,v)>18)continue;
      let d,offset;
      if(u<r && v<r){
        d=r-Math.hypot(r-u,r-v);
        const angle=r*Math.atan2(r-u,r-v);
        if(y<h/2)offset=x<w/2 ? length-angle : a+angle;
        else offset=x<w/2 ? 2*a+b+2*arc+angle : a+b+2*arc-angle;
      }else if(u<v){
        d=u;offset=x<w/2 ? length-arc-(y-r) : a+arc+y-r;
      }else{
        d=v;offset=y<h/2 ? x-r : a+b+2*arc+w-r-x;
      }
      if(d<inset+.85 || d>11)continue;
      const p=offset/length;
      const row=Math.round((d-inset)/pitch-.5);
      const noise=random();
      // Keep two rows beside controls and a clear gutter before their hit areas.
      if(row>3 || (row>1 && nearControl(x,y,14)))continue;
      const sparse=row===0 && noise<.23;
      const angle=p*2*Math.PI;
      const patch=.5+.28*Math.sin(7*angle)+.22*Math.cos(13*angle);
      const threshold=sparse ? -.2 : row===0 ? .12+.34*noise
        : row===1 ? .42+.55*noise-.08*patch
        : row===2 ? .76+.37*noise-.11*patch : 1.01+.48*noise-.13*patch;
      if(threshold>1.18)continue;
      // Independent local offsets, without a travelling wave around the frame.
      const lag=.25+.095*Math.sin(4*angle)+.055*Math.cos(9*angle);
      const normalX=x-Math.max(r,Math.min(w-r,x));
      const normalY=y-Math.max(r,Math.min(h-r,y));
      const norm=Math.hypot(normalX,normalY)||1;
      const tint=(i*.754877666+j*.56984029)%1;
      const ink=palette[tint<.10 ? 0 : tint<.65 ? 1 : 2];
      dots.push({x,y,p,ink,threshold,seed:random(),row,lag,opacity:0,
        inwardX:-normalX/norm,inwardY:-normalY/norm,drop:null,refill:0});
    }
    updateArrivals();
  }

  function updateArrivals(){
    // Both fronts share the same pixels: the first arrival wins, never add their alpha.
    revealDuration=growTime;
    const width=panel.offsetWidth;
    for(const origin of origins){
      let nearest=Infinity;
      for(const dot of dots){
        const distance=(dot.x-origin.x*width)**2+(dot.y-origin.y*height)**2;
        if(distance<nearest){nearest=distance;origin.p=dot.p;}
      }
    }
    for(const dot of dots){
      dot.arrival=origins.length ? Infinity : 0;
      for(const origin of origins){
        const delta=Math.abs(dot.p-origin.p);
        const at=origin.at+2*spread*Math.min(delta,1-delta);
        dot.arrival=Math.min(dot.arrival,at);
      }
      // Let the rim sprout first. Stagger individual seeds before growing inwards.
      dot.arrival+=dot.row*.145+dot.seed*.115;
      revealDuration=Math.max(revealDuration,dot.arrival+growTime);
    }
  }

  function nearControl(x,y,padding){
    return controls.some(b=>Math.abs(x-b.x)<b.w+padding && Math.abs(y-b.y)<b.h+padding);
  }

  function repel(dot,dx,dy,distance,t,opacity,y){
    const influence=smooth(1-distance/reach);
    const force=98*influence*(.78+.44*dot.seed);
    let vx=force*dx/(distance||1),vy=force*dy/(distance||1);
    // Redirect the outward component into the panel so even the bottom row can fall.
    const inward=vx*dot.inwardX+vy*dot.inwardY;
    const kick=Math.max(0,(30+35*dot.seed)*influence-inward);
    vx+=dot.inwardX*kick;
    vy+=dot.inwardY*kick;
    dot.drop={at:t,vx,vy,y,opacity,life:.28+.22*dot.seed+.16*influence};
  }

  function square(x,y,ink,size,alpha){
    if(alpha<.01)return;
    ctx.globalAlpha=alpha;
    ctx.fillStyle=ink;
    ctx.fillRect(x-size/2,y-size/2,size,size);
  }

  function drawDrop(dot,t){
    const drop=dot.drop,age=t-drop.at;
    if(age>=drop.life)return false;
    if(age<0){
      square(dot.x,drop.y,dot.ink,dot.size,drop.opacity);
      return true;
    }
    const drag=(1-Math.exp(-2.4*age))/2.4;
    const py=drop.y+drop.vy*age+gravity*age*age/2;
    const fadeOut=(1-smooth(age/drop.life))*smooth((height-py)/12+1-smooth(age/.15));
    const px=dot.x+drop.vx*drag;
    if(!nearControl(px,py,3))square(px,py,dot.ink,1.9,drop.opacity*fadeOut);
    return true;
  }

  function paint(now) {
    frame=0;
    if(!running || document.hidden)return;
    if(!reduced.matches)frame=requestAnimationFrame(paint);
    if(now-last<1000/40 && !reduced.matches)return;
    last=now;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.save();
    ctx.clip(clip);
    const t=reduced.matches ? revealDuration : Math.max(0,(now-start)/1000);
    if(scattering){
      let visible=false;
      for(const dot of dots){
        if(dot.drop && drawDrop(dot,t+scrollTime))visible=true;
      }
      ctx.restore();
      if(!visible)hide();
      return;
    }
    // First reveal the whole rim, then exhale, rest, and inhale again.
    const elapsed=Math.max(0,t-revealDuration);
    while(elapsed-cycleStart>=period*tempo){
      cycleStart+=period*tempo;
      nextCycle();
    }
    const clock=(elapsed-cycleStart)/tempo;
    for(const dot of dots){
      const {x,y,seed,row,threshold,lag,ink}=dot;
      if(t<dot.arrival)continue;
      const growth=smooth((t-dot.arrival)/growTime);
      const size=.6+(1.3+.3*seed)*growth;

      // Hide the timing seam in the pause between inhaling and exhaling.
      const local=clock+.4-lag;
      const residue=(seed+cycle*.381966)%1;
      const delay=row>0 && residue<.11 ? .20+residue*3 : 0;
      const out=smooth((local-hold-delay-.08*seed)/exhale);
      const rise=smooth((local-hold-exhale-rest)/inhale);
      const breath=1-out+rise;
      const level=breath*(1+(amplitude-1)*4*breath*(1-breath));
      const opacity=(.67+.28*seed)*smooth((level-threshold+.115)/.23);
      const slip=delay && !rise ? 2.8*smooth((threshold-level+.20)/.32)**2*smooth(out/.3) : 0;
      const drift=reduced.matches || row===0 ? 0 : .38*breath*Math.sin(t*2.3+seed*6.28);
      const dx=pointer ? x-pointer.x : Infinity;
      const dy=pointer ? y+slip-pointer.y : Infinity;
      const near=pointer && !reduced.matches && dx*dx+dy*dy<reach*reach;
      if(near && !dot.drop && t>=dot.refill && opacity>.08){
        repel(dot,dx,dy,Math.hypot(dx,dy),t,opacity,y+slip);
      }
      if(dot.drop){
        if(drawDrop(dot,t))continue;
        dot.drop=null;
        dot.refill=t+.12;
      }
      if(near && dot.refill)dot.refill=t+.12;
      const refill=dot.refill ? smooth((t-dot.refill)/.48) : 1;
      dot.opacity=opacity*refill;
      dot.currentY=y+slip+drift;
      dot.size=size;
      square(x,dot.currentY,ink,size,dot.opacity);
    }
    ctx.restore();
  }

  const resize=new ResizeObserver(()=>{if(running && !scattering){layout();if(reduced.matches)paint(start);}});
  new MutationObserver(()=>{if(running && !scattering){layout();if(reduced.matches)paint(start);}})
    .observe(document.documentElement,{attributeFilter:['class']});
  document.addEventListener('visibilitychange',()=>{if(running&&!frame)paint(performance.now());});
  reduced.addEventListener('change',()=>{
    if(!running)return;
    if(scattering){hide();return;}
    pointer=null;
    cancelAnimationFrame(frame);
    layout();
    paint(performance.now());
  });
  function hide(){
    running=false;scattering=false;resize.disconnect();cancelAnimationFrame(frame);
    frame=0;pointer=null;dots=null;canvas.remove();mount.classList.remove('edge-lit');
  }

  function begin(){
    panel=mount.querySelector('.home-panel');
    panel.append(canvas);
    layout();
    resize.observe(panel);
    cycle=-1;cycleStart=0;nextCycle();
    running=true;last=-Infinity;start=performance.now();
    mount.classList.add('edge-lit');
    paint(start);
  }

  return {
    contact(x,y){
      if(running && origins.some(origin=>origin.y===y))return;
      origins.push({x,y,at:running ? (performance.now()-start)/1000 : 0});
      if(!running)begin();
      else updateArrivals();
    },
    resume(){
      if(running && !scattering)return;
      hide();
      // Reuse both original positions and their arrival offset. Early clicks
      // may have interrupted the ribbon before either edge was reached.
      if(!origins.some(o=>o.y===1))origins.push({x:.41,y:1,at:0});
      if(!origins.some(o=>o.y===0))origins.push({x:.79,y:0,at:.06});
      begin();
    },
    disperse(progress){
      if(!running)return;
      if(reduced.matches || progress>=1){hide();return;}
      if(!scattering){
        scattering=true;
        pointer=null;
        scrollTime=0;
        const t=(performance.now()-start)/1000;
        for(const dot of dots){
          if(dot.drop || dot.opacity<.01)continue;
          const delay=.12*dot.seed+(dot.seed<.11 ? .22 : 0);
          const tangent=(dot.seed-.5)*1.5;
          const dx=dot.inwardX-tangent*dot.inwardY;
          const dy=dot.inwardY+tangent*dot.inwardX;
          const distance=4+7*dot.seed;
          const scale=distance/Math.hypot(dx,dy);
          repel(dot,dx*scale,dy*scale,distance,t+delay,dot.opacity,dot.currentY);
        }
      }
      // Advance faster during a fling, but never reverse a falling particle.
      scrollTime=Math.max(scrollTime,progress*.95);
    },
    hide
  };
};
