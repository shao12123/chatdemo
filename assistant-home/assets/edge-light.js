// Grow the rim from both contacts, then move a highlight over the stationary grid.
window.createEdgeLight = function (mount, reduced) {
  const canvas = document.createElement('canvas');
  canvas.className = 'edge-light';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  const inset = 1.25, reach = 18, gravity = 460, fallSpace = 36;
  const settings={intensity:75,width:60,range:96,flow:100,guard:55};
  let phase=0, cursor=0, tuning=false;
  // Only the local preview can load the controls. No UI on Pages.
  if(['localhost','127.0.0.1','[::1]'].includes(location.hostname) &&
     new URLSearchParams(location.search).has('edgeDebug')){
    import('./edge-debug.js').then(({bindControls})=>bindControls(settings,active=>{
      tuning=active;
      if(running && reduced.matches)paint(performance.now());
    }));
  }

  // Ordered thresholds keep the edges of moving patches stable across frames.
  function bayer8(x,y){
    let rank=0;
    for(let bit=0;bit<3;bit++){
      rank=4*rank+2*(((x^y)>>bit)&1)+((y>>bit)&1);
    }
    return (rank+.5)/64;
  }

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
  const spread = 1.65, growTime = .22, pitch = 3.2;
  const origins = [];
  const lapSeconds=5, lead=.055, brightLength=.13, tailLength=.30;
  let clearedAt=Infinity;
  const blendTime=.65;
  let lap=0, leadIn=0, launch=0, blend=0, gathering=0;
  let revealDuration, scattering=false;
  const {columns,rows,fps,data}=window.edgePattern;
  const stride=columns*rows;
  const packed=atob(data);
  const samples=new Float32Array(packed.length*4);
  for(let i=0;i<samples.length;i++){
    samples[i]=((packed.charCodeAt(i>>2) >> (2*(i%4))) & 3)/3;
  }
  // Overlap the last half second with the opening frames for a seamless loop.
  const overlap=Math.round(fps/2), frames=samples.length/stride-overlap;
  for(let i=0;i<overlap*stride;i++){
    const weight=Math.floor(i/stride)/overlap;
    samples[i]=samples[i]*weight+samples[frames*stride+i]*(1-weight);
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
    canvas.style.height = 'calc(100% + '+fallSpace+'px)';
    canvas.height = Math.round((h+fallSpace)*ratio);
    ctx.setTransform(canvas.width/w,0,0,canvas.height/(h+fallSpace),0,0);
    // Keep the grid on the panel and leave room below it for released dots.
    clip = new Path2D();
    const corner=Math.max(0,r-inset);
    clip.roundRect(inset,inset,w-2*inset,h+fallSpace-inset,[corner,corner,0,0]);
    const dark = document.documentElement.matches('.dark, .theme-dark');
    const ribbon=dark ? null : AsciiLight.ribbonInk(false).css;
    const a = w-2*r, b = h-2*r, arc = Math.PI*r/2, length = 2*(a+b)+4*arc;
    // The peak sits one lead length behind the first faint dots.
    launch=(a+arc/2)/length+lead;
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
      if(d<inset+.85 || d>inset+rows*pitch)continue;
      const p=offset/length;
      const row=Math.round((d-inset)/pitch-.5);
      if(row>=rows || (row>1 && nearControl(x,y,8)))continue;
      // Resample alternate columns separately to retain the staggered gaps
      // when fitting the recorded grid to a wider or narrower input.
      const parity=(i+j)&1;
      const col=2*Math.round((p*columns-parity)/2)+parity;
      const sample=row*columns+(col+columns)%columns;
      const normalX=x-Math.max(r,Math.min(w-r,x));
      const normalY=y-Math.max(r,Math.min(h-r,y));
      const norm=Math.hypot(normalX,normalY)||1;
      // A stable tone per cell prevents flicker as each patch passes.
      const tone=(i*.754877666+j*.569840291)%1;
      const gray=Math.round(96+146*tone);
      const ink=dark ? `rgb(${gray},${gray},${gray})` : ribbon;
      const inkAlpha=dark ? 1 : 1-.46*tone;
      const depth=Math.max(0,-18*Math.log(Math.exp(-x/18)+Math.exp((x-w)/18)
        +Math.exp(-y/18)+Math.exp((y-h)/18)));
      const protection=nearControl(x,y,20) || (y<20 && x<240) ? row/3 : 0;
      dots.push({x,y,p,ink,inkAlpha,sample,seed:random(),row,opacity:0,
        depth,protection,threshold:bayer8(i,j),hover:0,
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
    // Align the moving crest with the upper-right corner at the end of the
    // transition. Only adjust its starting offset while it is still hidden.
    if(!blend)leadIn=(revealDuration+blendTime)/lapSeconds;
  }

  function nearControl(x,y,padding){
    return controls.some(b=>Math.abs(x-b.x)<b.w+padding && Math.abs(y-b.y)<b.h+padding);
  }

  function repel(dot,dx,dy,distance,t,opacity,y){
    const influence=smooth(1-distance/reach);
    const force=98*influence*(.78+.44*dot.seed);
    let vx=force*dx/(distance||1),vy=force*dy/(distance||1);
    // Keep the lateral kick, but never launch the lower rim upwards.
    const inward=vx*dot.inwardX+vy*dot.inwardY;
    const kick=Math.max(0,(30+35*dot.seed)*influence-inward);
    vx+=dot.inwardX*kick;
    vy+=dot.inwardY*kick;
    if(dot.inwardY<0)vy=0;
    else if(scattering)vy=Math.max(0,vy);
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
    const bottom=dot.inwardY<0;
    const limit=bottom ? height+fallSpace : height-inset;
    const fadeOut=(1-smooth(age/drop.life))*smooth((limit-py)/(bottom ? fallSpace : 12));
    const px=dot.x+drop.vx*drag;
    if(!nearControl(px,py,3))square(px,py,dot.ink,dot.size,drop.opacity*fadeOut);
    return true;
  }

  // Evaluate the layers only at dot centres. The panel between them stays solid.
  function shade(dot,recorded,dt){
    const {x,y,depth,row}=dot;
    const dx=pointer ? x-pointer.x : Infinity;
    const dy=pointer ? y-pointer.y : Infinity;
    const target=tuning ? 1 : Math.exp(-(dx*dx+dy*dy)/(settings.range**2));
    const tau=target>dot.hover ? .16 : .32;
    dot.hover+=(target-dot.hover)*(reduced.matches ? 1 : 1-Math.exp(-dt/tau));

    const {sin,cos,exp,max,min}=Math;
    const slow=sin(.009*x+3*phase)*cos(.007*y-2*phase+.6);
    const front=6*sin(.017*x-7*phase+1.3)+4*sin(.021*y+9*phase);
    const band=exp(-max(0,depth-2-front)/(settings.width*.16))*
      (.6+.4*sin(.008*x+.005*y+5*phase));
    const glints=.75*(.5+.5*sin(.012*x-.006*y-8*phase+.7))**2
      +.5*(.5+.5*sin(.014*y+.004*x+6*phase+2))**2;
    const shine=glints*exp(-max(0,depth-2-3*sin(.03*x+13*phase)
      -2*sin(.034*y-11*phase))/(settings.width*.09));
    const level=.55*band+.9*shine+.42*dot.hover-.16-.09*row;
    const patch=smooth((level-dot.threshold+.12)/.24);
    const guard=1-dot.protection*settings.guard/100;
    // Let clusters open and close locally, independently of the brightness wave.
    const cluster=.5+.31*sin(.031*x+.041*y-4*phase)
      +.19*cos(.063*x-.048*y+7*phase);
    const coverage=.5+.58*cluster-.075*row+.13*dot.hover;
    const density=smooth((coverage-dot.seed+.13)/.26);
    const weight=recorded*(.54+.12*slow+.24*band+.24*shine+.18*dot.hover);
    const extra=patch*(.34+.22*dot.hover)*(1-recorded);
    let light=(weight+extra)*density;
    if(blend>0){
      // p measures clockwise arc length, including the four rounded corners.
      // Wrap the distance behind the head so the tail crosses p=0 seamlessly.
      const behind=(launch+lap-leadIn-dot.p+2)%1;
      // Each row joins at a slightly different point. Keep a continuous
      // spine at the rim while the inner rows break into moving patches.
      const ripple=sin(.082*x+.072*y-12*phase+.6*row);
      const width=brightLength+.018*slow;
      const distance=behind-lead;
      const core=smooth((distance+lead)/lead)*(1-smooth(distance/width));
      const tail=1-smooth((distance-width)/tailLength);
      const wake=smooth((distance+lead)/lead)*tail;
      const activity=.55*cluster+.25*recorded+.20*(.5+.5*ripple);
      const fill=smooth((.94*core+.33*wake+.48*activity-.24*row-dot.seed+.06)/.28);
      const peak=core*(.68+.24*activity+.08*ripple);
      const streak=wake*(.22+.27*activity);
      const highlight=(peak+(1-peak)*streak)*fill;
      // Sparse traces fade in place. Avoid a continuous outline between passes.
      const trace=smooth((.11+.15*cluster-.055*row-dot.seed)/.07);
      const base=trace*(.05+.10*min(1,light));
      const orbit=base+(1-base)*highlight+.24*dot.hover*light;
      light+=(orbit-light)*blend;
    }
    const value=light*guard*settings.intensity/75;
    return min(value,.78)+.21*(1-exp(-max(0,value-.78)/.21));
  }

  function paint(now) {
    frame=0;
    if(!running || document.hidden)return;
    if(!reduced.matches)frame=requestAnimationFrame(paint);
    if(now-last<1000/60-1 && !reduced.matches)return;
    const dt=reduced.matches || !Number.isFinite(last) ? 0 : Math.min(.1,(now-last)/1000);
    last=now;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.save();
    ctx.clip(clip);
    const t=reduced.matches ? revealDuration : Math.max(0,(now-start)/1000);
    if(scattering){
      let visible=false;
      for(const dot of dots){
        if(dot.drop && drawDrop(dot,t))visible=true;
      }
      ctx.restore();
      if(!visible)hide();
      return;
    }
    // Integrate velocity so changing flow never jumps to another frame.
    const cycle=2*Math.PI;
    const elapsed=dt*settings.flow/100;
    // Visibility follows the reveal, but motion runs from the first frame.
    const orbitAge=Math.max(0,Math.min(t-revealDuration,(now-clearedAt)/1000));
    const ready=smooth((t-revealDuration)/.25);
    blend=reduced.matches ? 0 : Math.max(gathering*ready,smooth(orbitAge/blendTime));
    lap=(lap+elapsed/lapSeconds)%1;
    phase=(phase+cycle*elapsed/33.6)%cycle;
    cursor=(cursor+elapsed*fps)%frames;
    const current=Math.floor(cursor), next=(current+1)%frames;
    const mix=smooth(cursor-current);
    for(const dot of dots){
      const {x,y,seed,ink,sample}=dot;
      if(t<dot.arrival)continue;
      const growth=smooth((t-dot.arrival)/growTime);

      const from=samples[current*stride+sample];
      const to=samples[next*stride+sample];
      const level=shade(dot,from+(to-from)*mix,dt);
      const opacity=level*dot.inkAlpha;
      const size=(1.14+.18*seed+.48*level)*growth;
      dot.size=size;
      const dx=pointer ? x-pointer.x : Infinity;
      const dy=pointer ? y-pointer.y : Infinity;
      const near=pointer && !reduced.matches && dx*dx+dy*dy<reach*reach;
      if(near && !dot.drop && t>=dot.refill && opacity>.08){
        repel(dot,dx,dy,Math.hypot(dx,dy),t,opacity,y);
      }
      if(dot.drop){
        if(drawDrop(dot,t))continue;
        dot.drop=null;
        dot.refill=t+.12;
      }
      if(near && dot.refill)dot.refill=t+.12;
      const refill=dot.refill ? smooth((t-dot.refill)/.48) : 1;
      dot.opacity=opacity*refill;
      dot.currentY=y;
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
    gathering=lap=blend=cursor=phase=0;
    layout();
    resize.observe(panel);
    running=true;last=-Infinity;start=performance.now();
    mount.classList.add('edge-lit');
    paint(start);
  }

  return {
    gather(progress){
      if(running && !scattering)gathering=progress;
    },
    backgroundCleared(){
      if(clearedAt===Infinity)clearedAt=performance.now();
    },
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
    disperse(){
      if(!running || scattering)return;
      if(reduced.matches){hide();return;}
      // Preserve every visible dot, including the orbiting highlight, and
      // advance by elapsed time even when the wall jumps to the last row.
      scattering=true;
      pointer=null;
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
    },
    hide
  };
};
