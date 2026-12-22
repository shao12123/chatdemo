// Reveal a fixed dot matrix in both directions, then breathe in place.
window.createEdgeLight = function (mount, reduced) {
  const canvas = document.createElement('canvas');
  canvas.className = 'edge-light';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  const pad = 12;
  const spread = 1.5, fadeIn = .52, period = 4.2;
  const smooth = n => (n = Math.max(0, Math.min(1, n)), n * n * (3 - 2 * n));
  let panel, dots, start, origin, frame, last, dark, fade, running = false;

  function layout() {
    const w = panel.offsetWidth, h = panel.offsetHeight;
    const r = Math.min(parseFloat(getComputedStyle(panel).borderTopLeftRadius) || 20, w/2, h/2);
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round((w+2*pad)*ratio);
    canvas.height = Math.round((h+2*pad)*ratio);
    ctx.setTransform(ratio,0,0,ratio,pad*ratio,pad*ratio);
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
    // Pre-render the glow so drawing the pulse doesn't require a per-frame blur.
    const halo=document.createElement('canvas');
    halo.width=32*32;halo.height=32;
    const brush=halo.getContext('2d');
    for(let i=0;i<32;i++){
      const x=i*32+16, g=brush.createRadialGradient(x,16,0,x,16,16);
      g.addColorStop(0,ink[i*8]);g.addColorStop(1,'transparent');
      brush.fillStyle=g;brush.fillRect(i*32,0,32,32);
    }
    const nx=Math.ceil(w/3.4),ny=Math.ceil(h/3.4);
    let seed=173;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    dots=[];
    for(let j=-2;j<ny+2;j++)for(let i=-2;i<nx+2;i++){
      const x=(i+.5)*w/nx,y=(j+.5)*h/ny;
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
      if(d < -6 || d>16)continue;
      const p=offset/length,index=Math.floor(p*255);
      dots.push({x,y,p,d,ink:ink[index],halo,sx:(index>>3)*32,noise:random(),phase:random()*6.283});
    }
  }

  function paint(now) {
    frame=0;
    if(!running || document.hidden)return;
    if(!reduced.matches)frame=requestAnimationFrame(paint);
    if(now-last<1000/40 && !reduced.matches)return;
    last=now;
    ctx.clearRect(-pad,-pad,canvas.width,canvas.height);
    const t=reduced.matches ? spread+fadeIn : Math.max(0,(now-start)/1000);
    // One shared clock for the entire frame. No advancing phase along the rim.
    const elapsed=Math.max(0,t-spread-fadeIn);
    const breath=.5+.5*Math.cos(2*Math.PI*elapsed/period);
    const intensity=.48+.42*breath;
    for(const dot of dots){
      const {p,d,x,y,phase,noise}=dot;
      const delta=Math.abs(p-origin);
      const distance=2*Math.min(delta,1-delta);
      const reveal=smooth((t-distance*spread)/fadeIn);
      if(!reveal)continue;
      const strength=reveal*intensity;
      if(d>=0 && d<3.5){
        ctx.globalAlpha=strength*(dark ? .105 : .075);
        ctx.drawImage(dot.halo,dot.sx,0,32,32,x-17,y-17,34,34);
      }
      // A continuous core remains at the dimmest point. Only peripheral dots recede.
      const depth=d<0 ? -d*2.4 : d;
      const density=Math.exp(-((depth/(4.3+2.4*breath+1.1*Math.sin(76*p)))**2));
      const alpha=smooth((density*(.78+.21*breath)-noise+.1*Math.sin(phase))/.32);
      const coverage=Math.max(alpha,.62*smooth((3.6-depth)/2));
      if(!coverage)continue;
      const size=1.25+.75*coverage+.38*breath;
      ctx.globalAlpha=strength*coverage*(.84+.15*Math.sin(phase));
      ctx.fillStyle=dot.ink;
      ctx.fillRect(x-size/2,y-size/2,size,size);
      if(dark && d>=0 && d<8){
        ctx.globalAlpha*=(.25+.47*breath)*density;
        ctx.fillStyle='#fff';
        ctx.fillRect(x-size*.38,y-size*.38,size*.76,size*.76);
      }
    }
  }

  const resize=new ResizeObserver(()=>{if(running){layout();if(reduced.matches)paint(start);}});
  new MutationObserver(()=>{if(running){layout();if(reduced.matches)paint(start);}})
    .observe(document.documentElement,{attributeFilter:['class']});
  document.addEventListener('visibilitychange',()=>{if(running&&!frame)paint(performance.now());});
  reduced.addEventListener('change',()=>{if(running){cancelAnimationFrame(frame);paint(performance.now());}});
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
      frame=0;dots=null;canvas.remove();mount.classList.remove('edge-lit');
    }
  };
};
