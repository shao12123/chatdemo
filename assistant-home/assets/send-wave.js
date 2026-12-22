// Centre sweep timing: https://liquidglass.onemorethink.dev/docs/sweep
// The live home layer supplies the lens. Only the light is drawn as ASCII.
(() => {
  const composer = document.querySelector('#home-composer');
  const main = composer.closest('.main');
  const home = main.querySelector('.home');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const {prepareAtlas, glyphAt, ramp, letters} = AsciiLight;
  const {min,max,sin,cos,exp,hypot} = Math;
  const smooth = x => (x=min(1,max(0,x)), x*x*(3-2*x));
  let frame, layer, lens;

  // Solve the reference travel curve cubic-bezier(.22,1,.36,1).
  function advance(x) {
    let lo=0, hi=1;
    for (let i=0;i<16;i++) {
      const t=(lo+hi)/2, s=1-t;
      if (t*(.66*s*s+1.08*t*s+t*t)<x) lo=t;
      else hi=t;
    }
    return 1-(1-lo)**3;
  }

  // A coarse vector map is interpolated by the browser. Red and green are
  // source offsets, blue blends a little softness only into the moving crest.
  function createLens(w,h) {
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('aria-hidden','true');
    svg.style.cssText='position:absolute;width:0;height:0;pointer-events:none';
    svg.innerHTML=`<filter id="send-lens" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feImage width="100%" height="100%" preserveAspectRatio="none" result="field"/>
      <feDisplacementMap in="SourceGraphic" in2="field" xChannelSelector="R" yChannelSelector="G" scale="44" result="bent"/>
      <feColorMatrix in="field" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.32 0 0" result="focus"/>
      <feGaussianBlur in="bent" stdDeviation="1.6"/>
      <feComposite in2="focus" operator="in"/>
      <feComposite in2="bent" operator="over"/>
    </filter>`;
    main.append(svg);
    const image=svg.querySelector('feImage');
    const map=document.createElement('canvas');
    const cols=map.width=Math.ceil(w/12), rows=map.height=Math.ceil(h/12);
    const ctx=map.getContext('2d'), field=ctx.createImageData(cols,rows);
    const saved=home.style.filter;
    return {
      update(x0,y0,radius,pull,energy,k,bend) {
        let i=0;
        for(let row=0;row<rows;row++) for(let col=0;col<cols;col++) {
          const x=(col+.5)*w/cols-x0, y=(row+.5)*h/rows-y0;
          const r=max(1,hypot(x,y)), d=(r-radius+bend(Math.atan2(y,x)))/k;
          const lift=energy*exp(-((d/(d>0?76:135))**2));
          const shift=(pull*exp(-r/(900*k))-lift*18)*smooth(r/48)/r;
          field.data[i++]=127.5+255*x*shift/44;
          field.data[i++]=127.5+255*y*shift/44;
          field.data[i++]=255*energy*exp(-((d/(d>0?54:144))**2));
          field.data[i++]=255;
        }
        ctx.putImageData(field,0,0);
        image.setAttribute('href',map.toDataURL());
        home.style.filter='url(#send-lens)';
      },
      remove() {home.style.filter=saved; svg.remove();}
    };
  }

  function stop() {
    cancelAnimationFrame(frame);
    lens?.remove();
    if(layer)main.dispatchEvent(new CustomEvent('send-front'));
    layer?.remove();
    layer=lens=null;
  }

  composer.addEventListener('submit', event => {
    const button=composer.querySelector('.home-send');
    if (!event.detail?.value?.trim() || !button || button.disabled || reduced.matches) return;
    stop();
    const box=button.getBoundingClientRect(), bounds=main.getBoundingClientRect();
    const x0=box.left-bounds.left+box.width/2, y0=box.top-bounds.top+box.height/2;
    const w=main.clientWidth, h=main.clientHeight;
    const limit=hypot(max(x0,w-x0),max(y0,h-y0));
    const k=min(2.2,max(.6,Math.sqrt(w*h/(393*852))));
    const ratio=min(devicePixelRatio,2);
    const dark=document.documentElement.matches('.dark,.theme-dark');
    const atlas=document.createElement('canvas');
    const dy=max(6,AsciiLight.rowHeight(w,h)), dx=dy*.72;
    const size=prepareAtlas(atlas,dy,ratio,dark), span=size/ratio;
    layer=document.createElement('canvas');
    layer.className='send-wave';
    layer.setAttribute('aria-hidden','true');
    layer.style.cssText='position:absolute;inset:0;pointer-events:none;width:100%;height:100%';
    layer.width=Math.round(w*ratio);
    layer.height=Math.round(h*ratio);
    const ctx=layer.getContext('2d');
    ctx.scale(ratio,ratio);
    home.before(layer);
    lens=createLens(w,h);

    // Only distance from the moving front controls the wave, even at the viewport edge.
    // Fade the background under text that has no opaque surface of its own.
    const labels=Array.from(home.querySelectorAll('.home-title,.home-section,.home-community'), el=>{
      const range=document.createRange();
      range.selectNodeContents(el);
      const rect=range.getBoundingClientRect();
      return {x:rect.left-bounds.left+rect.width/2, y:rect.top-bounds.top+rect.height/2,
        halfW:rect.width/2, halfH:rect.height/2};
    });
    const grid=[];
    for(let y=dy/2;y<h;y+=dy) for(let x=dx/2;x<w;x+=dx) {
      const r=hypot(x-x0,y-y0), angle=Math.atan2(y-y0,x-x0);
      const q=Math.random();
      let opacity=1;
      for (const label of labels) {
        const gap=max(Math.abs(x-label.x)-label.halfW, Math.abs(y-label.y)-label.halfH);
        opacity=min(opacity,.17+.83*smooth(gap/32));
      }
      const cell={x,y,r,angle,q,opacity,feather:0,letter:ramp.length+Math.floor(q*letters.length)};
      grid.push(cell);
    }
    // Sample a closed contour once per frame for the lens, ribbons and ink.
    const contour=new Float32Array(512);
    const radians=2*Math.PI/contour.length;
    function bend(angle) {
      const index=(angle+Math.PI)/radians;
      const i=Math.floor(index), f=index-i;
      return contour[i%contour.length]*(1-f)+contour[(i+1)%contour.length]*f;
    }
    const start=performance.now();
    function draw(now) {
      const t=max(0,(now-start)/1000), age=t-.25;
      const p=max(0,age/3.43);
      if (p>=.55) return stop();
      const travel=advance(p);
      const radius=box.width/2+(limit+173*k-box.width/2)*travel+33.6*k*(1-smooth(t/.25));
      const pull=14.4*smooth(t/.25)*(1-smooth(age/.22));
      const settle=1-smooth((p-.2)/.35);
      const energy=smooth(p/.05)*settle;
      // A broad swell carries smaller, uneven crests. Drive their phase by
      // distance so they slow with the front instead of spinning in place.
      const swell=min(66*k,radius*.19)*smooth(travel/.27);
      const phase=travel*3.6;
      for(let i=0;i<contour.length;i++){
        const a=i*radians-Math.PI;
        const current=a+.075*sin(4*a-phase)+.04*sin(7*a+phase);
        const rolling=.30*sin(3*a+phase)+.30*sin(7*current-phase*1.2);
        const ripple=.25*sin(13*current+phase*1.2)+.15*cos(22*a-phase*1.7);
        contour[i]=swell*(rolling+ripple);
      }
      lens.update(x0,y0,radius,pull,energy,k,bend);
      if (age>0) {
        main.dispatchEvent(new CustomEvent('send-front',{detail:{x0,y0,radius,k,bend}}));
        ctx.clearRect(0,0,w,h);
        const glow=smooth(p/.07)*settle;
        for (const c of grid) {
          const {x,y,r,angle,q}=c;
          if (r<radius-230*k-swell || r>radius+100*k+swell) continue;
          const d=(r-radius+bend(angle))/k;
          const lobe=.95+.32*sin(4*angle+2*t);
          const band=d>0 ? smooth(1-d/78) : max(0,1+d/(180*lobe))**2.3;
          const front=glow*band*.78;
          const spark=q>.997 && d>10 && d<100 ? sin((d-10)*Math.PI/90)*energy : 0;
          const light=min(1,(front+spark)*(.58+.54*q));
          if (light<.045) continue;
          const mark=glyphAt(c,light,t*7);
          ctx.globalAlpha=c.opacity*light*(dark ? .8 : .56);
          ctx.drawImage(atlas,mark*size,0,size,size,x-span/2,y-span/2,span,span);
        }
      }
      frame=requestAnimationFrame(draw);
    }
    frame=requestAnimationFrame(draw);
  });

  reduced.addEventListener('change',stop);
  window.addEventListener('resize',stop);
  document.addEventListener('visibilitychange',stop);
})();
