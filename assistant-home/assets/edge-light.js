// A continuous stroke follows the rounded rim at constant arc speed.
window.createEdgeLight = function(mount,reduced) {
  const canvas=document.createElement('canvas');
  canvas.className='edge-light';
  canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d');
  const fadeMs=560, inset=1.6, fallSpace=36, period=5000, reach=15;
  const smooth=t=>(t=Math.min(1,Math.max(0,t)),t*t*(3-2*t));
  let panel,ink,peakOpacity,colors,path,startedAt,width,height,points,controls,origin;
  let lastPaint=0,frame=0,running=false,scattering=false,pointer=null;

  function layout(){
    const box=panel.getBoundingClientRect();
    width=box.width;
    height=box.height;
    const ratio=Math.min(devicePixelRatio,2);
    canvas.width=Math.round(width*ratio);
    canvas.height=Math.round((height+fallSpace)*ratio);
    canvas.style.height='calc(100% + '+fallSpace+'px)';
    ctx.setTransform(ratio,0,0,ratio,0,0);
    const dark=document.documentElement.matches('.dark,.theme-dark');
    const tone=AsciiLight.ribbonInk(dark);
    peakOpacity=dark ? .92 : AsciiLight.lightRibbonOpacity;
    ink=tone.css;
    colors=Array.from({length:256},(_,i)=>'rgba('+tone.rgb.join(',')+','+i/255+')');
    controls=Array.from(panel.querySelectorAll('.home-plus,.home-credits,.home-speed,.home-send'),
      el=>el.getBoundingClientRect()).filter(r=>r.width&&r.height).map(r=>({
        left:r.left-box.left-3,right:r.right-box.left+3,top:r.top-box.top-3,bottom:r.bottom-box.top+3
      }));
    const r=Math.min(parseFloat(getComputedStyle(panel).borderTopLeftRadius)||20,width/2,height/2);
    const a=width-2*r,b=height-2*r,corner=r-inset;
    const arc=corner*Math.PI/2,length=2*(a+b)+4*arc;
    origin=a/(2*length);
    path=new Path2D();
    path.roundRect(inset,inset,width-2*inset,height-2*inset,corner);
    const count=Math.ceil(length/3.6);
    points=Array.from({length:count},(_,i)=>{
      const p=i/count;
      let d=p*length;
      const half=d>=length/2;
      if(half)d-=length/2;
      let x,y;
      if(d<a){x=r+d;y=inset;}
      else if(d<a+arc){
        const angle=(d-a)/corner;
        x=width-r+corner*Math.sin(angle);y=r-corner*Math.cos(angle);
      }else if(d<a+arc+b){x=width-inset;y=r+d-a-arc;}
      else{
        const angle=(d-a-arc-b)/corner;
        x=width-r+corner*Math.cos(angle);y=height-r+corner*Math.sin(angle);
      }
      if(half){x=width-x;y=height-y;}
      const size=1.55+.65*((i*.41421356)%1);
      const angle=Math.atan2(y-height/2,x-width/2)/(2*Math.PI)+.5;
      return {x,y,p,angle,size,seed:(i*.618033989)%1,alpha:0,hover:0,drop:null,refill:0};
    });
  }

  function release(point,now,delay,alpha=point.alpha){
    point.drop={at:now+delay,alpha,life:.34+.18*point.seed};
  }
  function drawDrop(point,now){
    const drop=point.drop,age=Math.max(0,(now-drop.at)/1000);
    if(age>=drop.life){
      point.drop=null;
      point.refill=now+420;
      return;
    }
    const x=point.x,y=point.y+230*age*age;
    if(controls.some(r=>x>r.left&&x<r.right&&y>r.top&&y<r.bottom))return;
    ctx.globalAlpha=drop.alpha*(1-smooth(age/drop.life))*smooth((height+fallSpace-y)/fallSpace);
    drawPoint(point,y);
  }
  function drawPoint({x,size},y){
    ctx.fillRect(x-size/2,y-size/2,size,size);
  }
  function paint(now){
    frame=0;
    if(!running || document.hidden)return;
    ctx.clearRect(0,0,width,height+fallSpace);
    ctx.fillStyle=ink;
    if(scattering){
      for(const point of points)if(point.drop)drawDrop(point,now);
      if(!points.some(p=>p.drop))return hide();
    }else{
      const decay=Math.exp(-Math.max(0,now-lastPaint)/95);
      lastPaint=now;
      const elapsed=Math.max(0,now-startedAt);
      // Pass the landing point halfway through the fade, already at full speed.
      const peak=origin+(reduced.matches?0:((elapsed-fadeMs/2)%period)/period);
      const gain=reduced.matches?1:smooth(elapsed/fadeMs);
      const gradient=ctx.createConicGradient(-Math.PI,width/2,height/2);
      for(const point of points){
        const behind=(peak-point.p+1.06)%1;
        const level=smooth(behind/.06)*(1-smooth((behind-.06)/.24));
        // The cursor lights both shoulders even when the travelling peak is elsewhere.
        const distance=pointer ? Math.hypot(point.x-pointer.x,point.y-pointer.y) : Infinity;
        const near=distance<reach;
        const shoulder=.72*smooth((reach*2-distance)/reach);
        point.hover=Math.max(shoulder,point.hover*decay);
        point.alpha=gain*peakOpacity*Math.max(level,point.hover)*smooth(1-(point.refill-now)/420);
        if(near && !point.drop && point.refill<=now){
          release(point,now,45*point.seed,peakOpacity*(.68+.32*point.seed));
        }
        if(point.drop){
          drawDrop(point,now);
          point.alpha=0;
        }
        if(near){
          point.refill=now+420;
          point.alpha=0;
        }
        gradient.addColorStop(point.angle,colors[Math.round(point.alpha*255)]);
      }
      ctx.globalAlpha=1;
      ctx.strokeStyle=gradient;
      ctx.lineWidth=1.5;
      ctx.stroke(path);
    }
    if(!reduced.matches)frame=requestAnimationFrame(paint);
  }

  function refresh(){
    if(!running || scattering)return;
    cancelAnimationFrame(frame);
    layout();
    paint(performance.now());
  }
  const resize=new ResizeObserver(refresh);
  new MutationObserver(refresh).observe(document.documentElement,{attributeFilter:['class']});
  // Include the outside of the rounded rim, beyond the mount's hit area.
  window.addEventListener('pointermove',event=>{
    if(!running || reduced.matches || scattering || event.pointerType==='touch')return;
    const rect=panel.getBoundingClientRect();
    const x=event.clientX-rect.left,y=event.clientY-rect.top;
    pointer=x>=-2*reach && x<=width+2*reach && y>=-2*reach && y<=height+2*reach ? {x,y} : null;
  },{passive:true,capture:true});
  document.documentElement.addEventListener('pointerleave',()=>{pointer=null;});
  window.addEventListener('blur',()=>{pointer=null;});
  document.addEventListener('visibilitychange',()=>{if(running&&!frame)paint(performance.now());});
  reduced.addEventListener('change',()=>scattering?hide():refresh());
  function hide(){
    running=scattering=false;
    resize.disconnect();
    cancelAnimationFrame(frame);
    frame=0;pointer=points=null;
    canvas.remove();
    mount.classList.remove('edge-lit');
  }
  return {
    resume(){
      if(running&&!scattering)return;
      hide();
      panel=mount.querySelector('.home-panel');
      panel.append(canvas);
      startedAt=performance.now();
      running=true;
      mount.classList.add('edge-lit');
      refresh();
      resize.observe(panel);
    },
    disperse(){
      if(!running||scattering)return;
      if(reduced.matches)return hide();
      scattering=true;
      pointer=null;
      const now=performance.now();
      for(const point of points){
        if(!point.drop && point.alpha>.01)release(point,now,120*point.seed);
      }
    },
    hide
  };
};
