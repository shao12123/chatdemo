// A single, non-interactive viewport layer lets the wave leave the composer.
(() => {
  const composer = document.querySelector('#home-composer');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const {prepareAtlas, glyphAt, ramp, letters} = AsciiLight;
  let frame, layer, press;

  function stop() {
    cancelAnimationFrame(frame);
    press?.cancel();
    layer?.remove();
    layer = press = null;
  }

  composer.addEventListener('submit', event => {
    const button = composer.querySelector('.home-send');
    if (!event.detail?.value?.trim() || !button || button.disabled || reduced.matches) return;
    stop();
    const box = button.getBoundingClientRect();
    const x0 = box.left + box.width / 2, y0 = box.top + box.height / 2;
    const w = innerWidth, h = innerHeight;
    const limit = Math.hypot(Math.max(x0,w-x0), Math.max(y0,h-y0));
    const ratio = Math.min(devicePixelRatio, 2);
    const dark = document.documentElement.matches('.dark,.theme-dark');
    const atlas = document.createElement('canvas');
    const dy = Math.max(6, AsciiLight.rowHeight(w,h)), dx = dy*.72;
    const size = prepareAtlas(atlas,dy,ratio,dark), span = size/ratio;
    layer = document.createElement('canvas');
    layer.className = 'send-wave';
    layer.setAttribute('aria-hidden','true');
    layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999;width:100%;height:100%';
    layer.width = Math.round(w*ratio);
    layer.height = Math.round(h*ratio);
    const ctx = layer.getContext('2d');
    ctx.scale(ratio,ratio);
    document.body.append(layer);

    const gather = 240, travel = Math.min(1350, 780 + limit*.34);
    const band = Math.min(108, Math.max(56,limit*.078));
    const start = performance.now();
    press = button.animate([{scale:'1'}, {scale:'.83',offset:.48},
      {scale:'1.09',offset:.7}, {scale:'1'}], {duration:460,easing:'ease-in-out'});
    const cell = {feather:0};
    function draw(now) {
      const elapsed = Math.max(0,now-start);
      if (elapsed >= gather+travel) return stop();
      const pull = Math.min(1,elapsed/gather);
      const p = Math.max(0,(elapsed-gather)/travel);
      const radius = box.width/2 + (1-pull)**2*54 + (limit+band)*p*(1.18-.18*p);
      const width = Math.min(band,18+radius*.17);
      const alpha = Math.sin(pull*Math.PI/2)**2 * Math.min(1,(1-p)*6);
      const inner = Math.max(0,radius-width), outer = radius+width*.44;
      ctx.clearRect(0,0,w,h);
      // Intersect each text row with the annulus, skipping its empty interior.
      for (let j=Math.ceil(Math.max(-outer,-y0)/dy); j*dy<=Math.min(outer,h-y0); j++) {
        const y=j*dy;
        const end=Math.sqrt(Math.max(0,outer*outer-y*y));
        const skip=Math.ceil(Math.sqrt(Math.max(0,inner*inner-y*y))/dx);
        for (let i=Math.ceil(Math.max(-end,-x0)/dx); i*dx<=Math.min(end,w-x0); i++) {
          if (Math.abs(i)<skip) {i=skip-1; continue;}
          const x=i*dx, distance=Math.hypot(x,y);
          if (!distance) continue;
          // Fixed per-cell grain keeps the leading edge coherent between frames.
          const q=(Math.imul(i,1597334677)^Math.imul(j,3812015801))>>>0;
          cell.q=q/4294967296;
          const offset=(distance-radius)/width + (cell.q-.5)*.072;
          const crest=Math.exp(-74*offset*offset);
          const tail=Math.max(0,1-Math.abs(offset)*(offset>0 ? 3 : 1));
          const light=Math.min(1, (.82*crest+.34*tail*tail) * (.56+.64*cell.q));
          if (light<.06) continue;
          cell.letter=ramp.length+(q+Math.floor(elapsed/95))%letters.length;
          const mark=glyphAt(cell,light,elapsed*.009);
          const shift=(5*Math.min(1,p*16)-4*(1-pull))*crest/distance;
          ctx.globalAlpha=alpha*light*(dark ? .84 : .74);
          ctx.drawImage(atlas,mark*size,0,size,size,x0+x*(1+shift)-span/2,y0+y*(1+shift)-span/2,span,span);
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
