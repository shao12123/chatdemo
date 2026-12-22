// Reveal a fixed dot matrix in both directions, then breathe in place.
window.createEdgeLight = function (mount, reduced) {
  const canvas = document.createElement('canvas');
  canvas.className = 'edge-light';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  const inset = 1.25, reach = 42, gravity = 460;
  let pointer = null, clip, height;
  function trackPointer(event) {
    if (!running || reduced.matches || event.pointerType === 'touch') return;
    const rect = panel.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    pointer = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height ? {x,y} : null;
  }
  mount.addEventListener('pointermove', trackPointer, {passive:true});
  mount.addEventListener('pointerleave', () => {pointer=null;});
  window.addEventListener('blur', () => {pointer=null;});
  const spread = 1.5, fadeIn = .52, period = 4.2;
  const smooth = n => (n = Math.max(0, Math.min(1, n)), n * n * (3 - 2 * n));
  let panel, dots, start, origin, frame, last, dark, fade, running = false;

  function layout() {
    const {width:w, height:h} = panel.getBoundingClientRect();
    height=h;
    const r = Math.min(parseFloat(getComputedStyle(panel).borderTopLeftRadius) || 20, w/2, h/2);
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(w*ratio);
    canvas.height = Math.round(h*ratio);
    ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
    // Clip every pass, including free particles, to the inner edge of the stroke.
    clip = new Path2D();
    clip.roundRect(inset,inset,w-2*inset,h-2*inset,Math.max(0,r-inset));
    dark = document.documentElement.matches('.dark, .theme-dark');
    const a = w-2*r, b = h-2*r, arc = Math.PI*r/2, length = 2*(a+b)+4*arc;
    const colors = dark
      ? ['#61fbe9','#89aaff','#fc77da','#ffae68','#fa86df','#a087ff','#52dafa','#91ff99','#61fbe9']
      : ['#009f98','#4470ec','#db3ab1','#ef772f','#db46aa','#8858ee','#008acf','#17a766','#009f98'];
    const palette = document.createElement('canvas').getContext('2d');
    palette.canvas.width=256;
    const gradient = palette.createLinearGradient(0,0,256,0);
    [0,.07,.22,.38,.46,.55,.73,.94,1].forEach((p,i)=>gradient.addColorStop(p,colors[i]));
    palette.fillStyle=gradient;
    palette.fillRect(0,0,256,1);
    const pixels=palette.getImageData(0,0,256,1).data;
    const ink = Array.from({length:256},(_,i)=>'rgb('+pixels.slice(4*i,4*i+3).join(',')+')');
    const nx=Math.round((w-2*inset)/3.4),ny=Math.round((h-2*inset)/3.4);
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
      if(d<inset+.85 || d>17)continue;
      const p=offset/length,index=Math.floor(p*255);
      const row=Math.max(0,(d-inset)/3.4-.5);
      const noise=random();
      // Fixed thresholds avoid flicker. Only scattered first-row dots survive the trough.
      const thickness=3.6+.65*Math.sin(p*44)+.5*Math.sin(p*89);
      const sparse=row<.5 && noise<.24;
      const threshold=sparse ? -.22 : .12+(row+.9*noise)/thickness*.82;
      if(threshold>1.06)continue;
      const normalX=x-Math.max(r,Math.min(w-r,x));
      const normalY=y-Math.max(r,Math.min(h-r,y));
      const norm=Math.hypot(normalX,normalY)||1;
      dots.push({x,y,p,ink:ink[index],threshold,seed:random(),row,
        inwardX:-normalX/norm,inwardY:-normalY/norm,drop:null,refill:0});
    }
  }

  function repel(dot,dx,dy,distance,t,opacity,y){
    const force=(55+115*(1-distance/reach))*(.78+.44*dot.seed);
    let vx=force*dx/(distance||1),vy=force*dy/(distance||1);
    // Redirect the outward component into the panel so even the bottom row can fall.
    const inward=vx*dot.inwardX+vy*dot.inwardY;
    const kick=Math.max(0,45+48*dot.seed-inward);
    vx+=dot.inwardX*kick;
    vy+=dot.inwardY*kick;
    dot.drop={at:t,vx,vy,y,opacity,life:.48+.36*dot.seed};
  }

  function square(x,y,ink,size,alpha){
    if(alpha<.01)return;
    ctx.globalAlpha=alpha;
    ctx.fillStyle=ink;
    ctx.fillRect(x-size/2,y-size/2,size,size);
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
    const t=reduced.matches ? spread+fadeIn : Math.max(0,(now-start)/1000);
    // One shared clock for the entire frame. No advancing phase along the rim.
    const elapsed=Math.max(0,t-spread-fadeIn);
    const cycle=Math.floor(elapsed/period);
    const phase=elapsed/period-cycle;
    const breath=.5+.5*Math.cos(2*Math.PI*phase);
    for(const dot of dots){
      const {p,x,y,seed,row,threshold}=dot;
      const delta=Math.abs(p-origin);
      const distance=2*Math.min(delta,1-delta);
      const reveal=smooth((t-distance*spread)/fadeIn);
      if(!reveal)continue;

      // A few receding dots stay pinned at their original cells before slowly slipping.
      const residue=(seed+cycle*.381966)%1;
      let level=breath,slip=0;
      if(phase<.5 && row>.5 && residue<.21){
        const delay=.24+residue*2.5;
        const held=Math.max(0,phase*period-delay);
        const delayed=.5+.5*Math.cos(2*Math.PI*held/period);
        const release=smooth((phase-.36)/.14);
        level+=(delayed-breath)*(1-release);
        slip=5*smooth((threshold-breath)/.38)**2;
      }
      const opacity=reveal*(.66+.3*seed)*smooth((level-threshold+.09)/.18);
      const dx=pointer ? x-pointer.x : Infinity;
      const dy=pointer ? y+slip-pointer.y : Infinity;
      const near=pointer && !reduced.matches && dx*dx+dy*dy<reach*reach;
      if(near && !dot.drop && t>=dot.refill && opacity>.08){
        repel(dot,dx,dy,Math.hypot(dx,dy),t,opacity,y+slip);
      }
      if(dot.drop){
        const drop=dot.drop,age=t-drop.at;
        if(age<drop.life){
          const drag=(1-Math.exp(-2.4*age))/2.4;
          const py=drop.y+drop.vy*age+gravity*age*age/2;
          const fadeOut=(1-smooth(age/drop.life))*smooth((height-py)/12+1-smooth(age/.15));
          square(x+drop.vx*drag,py,
                 dot.ink,2.2,drop.opacity*fadeOut);
          continue;
        }
        dot.drop=null;
        dot.refill=t+.12;
      }
      if(near && dot.refill)dot.refill=t+.12;
      const refill=dot.refill ? smooth((t-dot.refill)/.32) : 1;
      square(x,y+slip,dot.ink,2.05+.32*seed,opacity*refill);
    }
    ctx.restore();
  }

  const resize=new ResizeObserver(()=>{if(running){layout();if(reduced.matches)paint(start);}});
  new MutationObserver(()=>{if(running){layout();if(reduced.matches)paint(start);}})
    .observe(document.documentElement,{attributeFilter:['class']});
  document.addEventListener('visibilitychange',()=>{if(running&&!frame)paint(performance.now());});
  reduced.addEventListener('change',()=>{
    if(!running)return;
    pointer=null;
    cancelAnimationFrame(frame);
    layout();
    paint(performance.now());
  });
  return {
    show(x,y){
      fade?.cancel();
      fade=null;
      if(running)return;
      panel=mount.querySelector('.home-panel');
      panel.append(canvas);
      layout();
      resize.observe(panel);
      const px=x*panel.offsetWidth/100,py=y*panel.offsetHeight/100;
      let nearest=Infinity;
      for(const dot of dots){
        const distance=(dot.x-px)**2+(dot.y-py)**2;
        if(distance<nearest){nearest=distance;origin=dot.p;}
      }
      running=true;last=-Infinity;start=performance.now();
      mount.classList.add('edge-lit');
      paint(start);
    },
    hide(immediate=true){
      if(!immediate && running && !fade && !reduced.matches){
        fade=canvas.animate([{opacity:1},{opacity:0}],{duration:220,easing:'ease-out',fill:'forwards'});
        fade.onfinish=()=>{if(fade?.playState==='finished')this.hide();};
        return;
      }
      fade?.cancel();
      fade=null;
      running=false;resize.disconnect();cancelAnimationFrame(frame);
      frame=0;pointer=null;dots=null;canvas.remove();mount.classList.remove('edge-lit');
    }
  };
};
