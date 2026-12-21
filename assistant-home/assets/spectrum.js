// Scheme 4: animate light travelling through a fixed grid of characters.
(() => {
  const main=document.querySelector('.main');
  const layer=()=>document.createElement('canvas');
  const canvas=layer(), atlas=layer();
  // Sample the flow grid for glyph brightness only.
  const field={width:664,height:374};
  canvas.className='home-galaxy home-spectrum';
  canvas.hidden=true;
  canvas.setAttribute('aria-hidden','true');
  main.insertBefore(canvas,main.querySelector('.home'));
  const ctx=canvas.getContext('2d'), pen=atlas.getContext('2d');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const {min,max,sin,cos,round,abs}=Math;
  const ramp=' .:;i S SXX88##',letters='MOREAI',chars=ramp+letters+'$';
  const cycle=7.5, peak=3.05;
  // Scale distance and time equally so the crests stay at the same speed.
  const waveDensity=.5,flowSpeed=.7;
  let active=false,frame=0,last=0,time=0;
  // Match the hands' breakup interval (7.94s to 10.5s) without their return.
  const {scatterAt,duration:scatterDuration}=window.asciiBreakup;
  let scatterColumns=null;
  let scatterTime=null;
  let w,h,dark,starX,starY,orbitScale,size,span,rowStep,cells=[];
  const smooth=x=>(x=min(1,max(0,x)),x*x*(3-2*x));
  const origin=182,travel=2.65,hold=3.86,softness=.27;
  let powerMap,progress,trough,coreScale;
  // The reference only supplies colour and silhouette. Motion remains
  // parameterized by the existing pair of elliptical trajectories.
  const emission=new Uint8Array(480*270*3);
  const encoded=atob(window.spectrumLight);
  for(let i=0,j=0;i<encoded.length;){
    const red=encoded.charCodeAt(i++);
    if(!red){j+=3*encoded.charCodeAt(i++);continue;}
    emission[j++]=red-1;
    emission[j++]=encoded.charCodeAt(i++);
    emission[j++]=encoded.charCodeAt(i++);
  }
  // Remove the fixed -60° spike from the source once. Interpolate between
  // its two sides so the bands crossing underneath keep their own timing.
  const planeAngle=Math.PI/6;
  for(let y=0;y<270;y++){
    const center=239.2-(y-135)*Math.tan(planeAngle);
    const left=Math.floor(center-2),right=Math.ceil(center+2);
    for(let x=left+1;x<right;x++){
      const t=(x-left)/(right-left);
      for(let k=0;k<3;k++){
        const base=y*480*3+k,i=base+3*x;
        const fill=emission[base+3*left]*(1-t)+emission[base+3*right]*t;
        emission[i]=min(emission[i],round(fill));
      }
    }
  }
  // Suppress the two shallow rays baked into the source, too.
  const crossRays=[[.18,155,1.2],[-.32,113,.85]];
  for(const [angle,length] of crossRays){
    const reach=Math.ceil(length*.56*cos(angle));
    for(let dx=-reach;dx<=reach;dx++){
      const center=134.6+dx*Math.tan(angle);
      const top=Math.floor(center-1.6),bottom=Math.ceil(center+1.6);
      for(let y=top+1;y<bottom;y++){
        const t=(y-top)/(bottom-top);
        for(let k=0;k<3;k++){
          const x=3*(240+dx)+k,i=y*1440+x;
          const fill=emission[top*1440+x]*(1-t)+emission[bottom*1440+x]*t;
          emission[i]=min(emission[i],round(fill));
        }
      }
    }
  }
  function sample(x,y,k){
    const u=Math.floor(x),v=Math.floor(y),dx=x-u,dy=y-v;
    const i=3*(v*480+u)+k;
    return (1-dy)*((1-dx)*emission[i]+dx*emission[i+3])
          +dy*((1-dx)*emission[i+1440]+dx*emission[i+1443]);
  }
  function startWeight(u,v){
    const reach=abs(u)+(u*v<0 ? .66 : .38)*abs(v);
    // Let the width change along the sweep, well before it reaches the turn.
    return smooth((reach-100)/158);
  }
  // Normalize one half of the symmetric kernel for each ribbon shoulder.
  function falloff(sigma){
    const weights=Array.from({length:17},(_,i)=>Math.exp(-.5*(2*i/sigma)**2));
    const total=2*weights.reduce((a,b)=>a+b)-weights[0];
    return weights.map(w=>w/total);
  }
  const innerWeights=falloff(6),outerWeights=falloff(14);
  function prepareFlow(){
    const width=field.width,r=width/2;
    coreScale=r/240;
    powerMap=new Float32Array(width*field.height);
    progress=new Float32Array(powerMap.length);
    trough=new Float32Array(powerMap.length);
    const sy=min(coreScale,1.015);
    // Trace each turn in poster coordinates. Store one arc-length clock per
    // pixel for both the entering and trailing edges, including the reflections.
    const distances=new Float32Array(powerMap.length).fill(Infinity);
    function curve(knots,sx,sy,steps){
      let [x,y]=knots[0],length=0;
      const points=[];
      for(const [ax,ay,bx,by,ex,ey] of knots.slice(1)){
        const ox=x,oy=y;
        for(let k=1;k<=steps;k++){
          const t=k/steps,s=1-t;
          const u=ox*s**3+3*ax*s*s*t+3*bx*s*t*t+ex*t**3;
          const v=oy*s**3+3*ay*s*s*t+3*by*s*t*t+ey*t**3;
          length+=Math.hypot((u-x)*sx,(v-y)*sy);
          points.push({x:u*sx,y:v*sy,length});
          x=u;y=v;
        }
      }
      return {points,length};
    }
    function trace(begin,end,knots){
      const {points,length}=curve(knots,coreScale,sy,180);
      for(const p of points){
        const f=begin+(end-begin)*p.length/length;
        for(let y=max(-135,round(p.y)-35);y<=min(135,round(p.y)+35);y++){
          for(let x=max(1-r,round(p.x)-42);x<=min(r-1,round(p.x)+42);x++){
            const id=(origin+y)*width+r+x;
            const d=((x-p.x)/coreScale)**2+((y-p.y)/sy)**2;
            if(d>=distances[id])continue;
            const opposite=(origin-y)*width+r-x;
            distances[id]=distances[opposite]=d;
            progress[id]=progress[opposite]=f;
          }
        }
      }
    }
    trace(0,.23,[[-80,143],[-150,98,-203,52,-251,-9]]);
    trace(.20,.59,[[-241,-130],[-159,-134,25,-37,93,24],[110,40,114,60,99,64]]);
    trace(.59,.84,[[99,64],[60,71,-69,-7,-66,-39]]);
    trace(.84,1,[[-66,-39],[-61,-64,15,-3,24,8],[31,18,8,6,0,0]]);
    trace(.42,.67,[[138,79],[141,43,74,-19,8,-51],[-81,-96,-141,-75,-134,-45]]);
    trace(.67,.92,[[-134,-45],[-117,-9,-46,35,12,52],[67,69,73,20,0,0]]);
    for(let j=0;j<field.height;j++)for(let i=0;i<width;i++){
      const id=j*width+i,u=(i-r)/coreScale,v=(j-origin)/sy;
      if(v<=-135||v>=178)continue;
      // Continue the ribbon beyond the bottom of the source texture.
      // Follow its local tangent and reuse the upstream motion coordinates.
      const tail=u<0&&v>117;
      const offset=tail?v-117:0;
      const x=min(478.999,u+240-1.36*offset-.004*offset*offset);
      const y=tail?252:min(268.999,v+135);
      if(x<0)continue;
      if(tail||v>132){
        const upstream=(origin+round((tail?117:132)*sy))*width+round(r+(x-240)*coreScale);
        distances[id]=distances[upstream];
        progress[id]=tail?max(0,progress[upstream]-.0012*offset):progress[upstream];
      }
      const red=sample(x,y,0),green=sample(x,y,1),blue=sample(x,y,2);
      const peak=max(red,green,blue);
      if(peak<5&&progress[id]>.45)continue;
      // Feather the four outer starts without widening the central turns.
      const feather=startWeight(u,v);
      const edge=v<0?smooth((135+v)/(u>0?21:3+2*feather)):
        tail?smooth((178-v)/36)*smooth((-u-10)/40):
        smooth((135+26*smooth((u-150)/60)-v)/(3+29*smooth((u-150)/60)));
      // Preserve bright magenta highlights while keeping the blue rear arcs dim.
      const light=.52*red+.36*green+.12*blue;
      powerMap[id]=min(1.08,light/155)*edge*smooth((peak-7)/22);
      // The main sweep passes close to a returning reflection. Keep its
      // original path coordinate through that overlap.
      if(u*v>0){
        const a=abs(u),b=abs(v);
        const center=40+.61*a-.00099*a*a;
        const fade=8+5*smooth((a-24)/36);
        const blend=smooth(a/16)*smooth((8+fade-abs(b-center))/fade);
        progress[id]+=blend*(.20+.35*(240-a)/340-progress[id]);
      }
      const f=progress[id];
      const outer=1-smooth((f-.28)/.17);
      if(distances[id]===Infinity){
        powerMap[id]=0;continue;
      }
      if(outer||feather){
        // Widen the luminous shoulders as a crest passes. In the trough,
        // the edges recede first while the centreline stays visible.
        const normal=u*v<0?[-.66,.75]:[-.33,.94];
        const shoulder=offset=>{
          const sx=max(0,min(478.99,x+offset*normal[0]));
          const sy=max(0,min(268.99,y+offset*normal[1]));
          return (.52*sample(sx,sy,0)+.36*sample(sx,sy,1)+.12*sample(sx,sy,2))/155;
        };
        const local=powerMap[id];
        const near=max(shoulder(-2.6),shoulder(2.6));
        const wide=near*edge;
        let profile=local+outer*(.16*local+.32*max(0,wide-local));
        if(feather){
          // Two falloff scales like scheme 5, applied to glyph values only.
          // Sample symmetrically across the ribbon, keeping its core in place.
          // Contract the sampling footprint itself, keeping the ridge in place.
          const spread=.32+.68*feather;
          let mid=0,fringe=0;
          for(let tap=0;tap<innerWeights.length;tap++){
            const k=tap*2*spread;
            const value=k ? shoulder(-k)+shoulder(k) : shoulder(0);
            mid+=value*innerWeights[tap];
            fringe+=value*outerWeights[tap];
          }
          const gradient=.48*local+edge*(.78*mid+.65*fringe);
          profile+=feather*(2-feather)*(gradient-profile);
        }
        powerMap[id]=min(1.2,profile);
        const side=smooth((Math.sqrt(distances[id])-1.8)/(u*v<0?14:5));
        const floor=(.46-outer*(.08+.18*side))*local/max(.001,powerMap[id]);
        trough[id]=floor+feather*(.56-floor);
      }else trough[id]=.46;
      if(Math.hypot(u,v)<4)progress[id]=1;
    }
    // Average along the curved outer ridges so local changes in the source
    // width do not show up as steps. Leave the central turns untouched.
    const profileMap=distances;
    profileMap.set(powerMap);
    for(let j=0;j<field.height;j++)for(let i=0;i<width;i++){
      const u=(i-r)/coreScale,v=(j-origin)/sy;
      const weight=startWeight(u,v);
      if(!weight||v<=-135||v>=178)continue;
      const id=j*width+i;
      const slope=u*v<0 ? -.82 : .61-.00198*abs(u);
      const curvature=u*v<0 ? 0 : -.00099*Math.sign(u);
      let sum=0,total=0;
      for(let k=-32;k<=32;k+=4){
        const x=i+round(k*coreScale);
        const y=j+round(k*sy*(slope+curvature*k));
        if(x<0||x>=width||y<0||y>=field.height)continue;
        const w=outerWeights[abs(k)/2];
        sum+=w*profileMap[y*width+x];
        total+=w;
      }
      powerMap[id]+=.8*smooth(weight*3)*(sum/total-profileMap[id]);
    }
    // The lower-right sweep narrows along its centreline. Set the width
    // independently of the travelling highlights so its shoulders taper together.
    for(let i=round(r+88*coreScale);i<width;i++){
      const u=(i-r)/coreScale;
      const blend=smooth((u-88)/32)*smooth((238-u)/38);
      const t=smooth((u-72)/166);
      const center=117+.32*(u-160)-.0011*(u-160)**2;
      const sigma=3.6+7*t;
      for(let j=round(72*sy);j<=round(162*sy);j++){
        const id=(origin+j)*width+i;
        const v=j/sy,d=(v-center)/sigma;
        const weight=blend*smooth((v-72)/15);
        const profile=(.78*Math.exp(-.5*d*d)+.32*Math.exp(-.16*d*d))*smooth((162-v)/15);
        powerMap[id]+=.88*weight*(profile-powerMap[id]);
        progress[id]+=weight*(.20+.35*(240-u)/340-progress[id]);
        trough[id]+=weight*(.38+.18*t-trough[id]);
      }
    }
    // Keep the centre clear of the innermost ellipse.
    for(let y=-26;y<=26;y++)for(let x=-57;x<=57;x++){
      const u=x/coreScale,v=y/sy;
      const radius=Math.hypot(u/30,(v-.39*u)/9.4);
      powerMap[(origin+y)*width+r+x]*=smooth((radius-1)/.23);
    }
    // Remove only the outer filament of the right-hand pair. The gap
    // widens at the bend, so taper the cut on the side facing the inner arc.
    for(let x=0;x<=145*coreScale;x++){
      const u=x/coreScale;
      const ridge=-63+.473*u+.00253*u*u;
      const extent=smooth((u-1)/15)*smooth((145-u)/16);
      const inside=min(15,3.4+.055*u+.21*max(0,u-85));
      for(let y=Math.floor((ridge-16)*sy);y<=(ridge+inside)*sy;y++){
        const d=y/sy-ridge;
        const weight=smooth((d+16)/7)*smooth((inside-d)/(inside*.53));
        powerMap[(origin+y)*width+r+x]*=1-extent*weight;
      }
    }
    // Clear the two faint rear arcs in the source before drawing the
    // foreground turns. Feather the cut where it meets the diagonal sweep.
    const rearRadius=22;
    function clearRearArc(knots){
      const {points}=curve(knots,1,1,100);
      for(const {x,y} of points){
        const left=round((x-rearRadius)*coreScale),right=round((x+rearRadius)*coreScale);
        for(let j=round((y-rearRadius)*sy);j<=round((y+rearRadius)*sy);j++){
          const dy2=(j/sy-y)**2;
          for(let i=left;i<=right;i++){
            const id=(origin+j)*width+r+i;
            if(!powerMap[id])continue;
            const u=i/coreScale,d2=(u-x)**2+dy2;
            if(d2>=rearRadius**2)continue;
            const gap=40+.61*abs(u)-.00099*u*u-Math.sign(x)*j/sy;
            const keep=1-smooth((rearRadius-Math.sqrt(d2))/5)*smooth((gap-6)/11);
            powerMap[id]=min(powerMap[id],keep*rearSource[id]);
          }
        }
      }
    }
    // Reuse the projection buffer so overlapping samples apply the cut only once.
    const rearSource=distances;
    rearSource.set(powerMap);
    clearRearArc([[-117,-95],[-139,-92,-148,-68,-148,-39],
      [-148,16,-92,61,-8,99]]);
    clearRearArc([[8,-99],[90,-60,146,-26,146,33],
      [142,63,132,89,115,95]]);
    // Fit each elliptical turn to both source strands at u=30. Match
    // their positions and slopes, retaining the horizontal tip position.
    function fitTurn(tip,inY,inSlope){
      const outY=36.25,outSlope=.5;
      const tilt=(inSlope+outSlope)/2;
      const half=(outY-inY)/2,span=tip-30;
      // The squared half-width of an ellipse is a quadratic in u.
      const rx=(span+1/(1/span+(outSlope-inSlope)/half))/2;
      const cx=tip-rx,ry=half/Math.sqrt(1-((30-cx)/rx)**2);
      return {cx,rx,ry,tilt,mid:(outY+inY)/2};
    }
    const left=fitTurn(123,-45.83,.608),right=fitTurn(113,-39.805,.683);
    for(let j=-96;j<=96;j++)for(let i=-220;i<=220;i++){
      const side=i<0?-1:1;
      const u=abs(i)/coreScale,v=side*j/sy;
      if(u<=12)continue;
      const {cx,rx,ry,tilt,mid}=side<0?left:right;
      const along=(u-cx)/rx,normal=(v-mid-tilt*(u-30))/ry;
      const start=normal<0?24:12;
      if(u<=start)continue;
      const a=Math.atan2(normal,along);
      const q=Math.hypot(along,normal);
      const distance=(q-1)/Math.hypot((cos(a)/rx-tilt*sin(a)/ry)/coreScale,sin(a)/ry/sy);
      const gap=40+.61*u-.00099*u*u-v;
      const protect=smooth((gap-5)/9);
      const edge=abs(distance);
      const blend=protect*smooth((u-start)/20)*smooth((29-edge)/14);
      if(!blend)continue;
      const id=(origin+j)*width+r+i;
      const gain=(side<0?.89:1.02)*(1-.48*(a+1.13)/2.56);
      const band=gain*(.74*Math.exp(-(distance**2)/8)+.26*Math.exp(-(distance**2)/45));
      const mix=blend*smooth((u-start)/32);
      powerMap[id]+=(band-powerMap[id])*mix;
      // Share a continuous clock across the full width of both joins.
      const time=.62+.065*a;
      progress[id]+=(time-progress[id])*blend;
      trough[id]+=(.5-trough[id])*mix;
    }
    // Smooth small changes in projection at turns while respecting the
    // dark gaps between separate strands.
    const original=progress.slice();
    for(let id=0;id<progress.length;id++){
      if(!powerMap[id]||original[id]===1)continue;
      let value=0,weight=0;
      for(let dy=-6;dy<=6;dy+=2)for(let dx=-8;dx<=8;dx+=2){
        const n=id+dx+width*dy;
        if(!powerMap[n]||original[n]===1||abs(original[n]-original[id])>.28)continue;
        const w=powerMap[n]/(1+.03*(dx*dx+dy*dy));
        value+=w*original[n];weight+=w;
      }
      if(weight)progress[id]=value/weight;
    }
  }
  function timing(id){
    const f=progress[id];
    const phase=waveDensity*(31*f+26*max(0,f-.55)**2)+2.7*min(1,f/.39);
    return {phase,arrive:travel*f,floor:trough[id]};
  }
  function bezier(u,a,b){
    const v=1-u;
    return 3*u*v*(a*v+b*u)+u*u*u;
  }
  // Cubic Bézier (.12, .015, .75, .60) keeps the initial slope with a gentler finish.
  // Use the same acceleration for the leading and trailing edges.
  function easeIn(t){
    if(t<=0||t>=1)return min(1,max(0,t));
    // Solve x(u) for elapsed time before sampling y(u).
    let lo=0,hi=1;
    for(let i=0;i<20;i++){
      const u=(lo+hi)/2;
      const x=bezier(u,.12,.75);
      if(x<t)lo=u;
      else hi=u;
    }
    const u=(lo+hi)/2;
    return bezier(u,.015,.60);
  }
  const sweepDuration=travel+softness;
  function sweep(t){
    return sweepDuration*easeIn(t/sweepDuration);
  }
  function coverage(head,tail,{arrive:at,feather,edge}){
    const width=softness+.14*(1-smooth((at/travel-.22)/.14));
    if(!feather)return smooth((head-at)/width)-smooth((tail-at)/width);
    // As in scheme 5, the softer edges arrive later and withdraw first.
    const enter=smooth((head-at-.25*edge)/(width+(.52-width)*feather));
    const leave=smooth((tail-at+.38*edge*min(1,at/.38))/(width+(.56-width)*feather));
    return enter*(1-leave);
  }
  function build(){
    if(!active||!main.querySelector('.home-composer'))return;
    w=main.clientWidth;h=main.clientHeight;
    if(!w||!h)return;
    dark=document.documentElement.matches('.dark,.theme-dark');
    const ratio=min(devicePixelRatio,2);
    canvas.width=round(w*ratio);canvas.height=round(h*ratio);
    ctx.scale(ratio,ratio);
    if(scatterTime!==null && (reduce.matches || scatterTime>=scatterDuration)){
      scatterTime=scatterDuration;
      window.renderComposerLens?.(canvas);
      return;
    }
    const dy=max(4.8,min(8,w/184,h/146)),dx=dy*.7;
    rowStep=dy;
    size=Math.ceil(dy*ratio*1.5);span=size/ratio;
    atlas.width=size*chars.length;atlas.height=size;
    pen.font='500 '+dy*ratio+'px Menlo,monospace';
    pen.textAlign='center';pen.textBaseline='middle';
    const ink=AsciiLight.ribbonInk(dark);
    pen.fillStyle=ink.css;
    for(let i=1;i<chars.length;i++)pen.fillText(chars[i],(i+.5)*size,size*.52);


    let seed=871;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    cells=[];
    scatterColumns=null;
    const title=main.querySelector('.home-title');
    const heading=document.createRange();
    heading.selectNodeContents(title);
    const titleHalf=heading.getBoundingClientRect().width/2;
    const titleY=parseFloat(getComputedStyle(title).top)+20;
    // Use the same home position as the scroll controller, excluding suggestions.
    const shell=main.querySelector('.home-composer');
    const dock=main.querySelector('.home-composer-mount');
    const top=min(w<720?176:264,max(80,h-dock.offsetHeight-173));
    starX=w/2;
    starY=top+shell.offsetHeight/2;
    const rowY=top+shell.offsetHeight+27;
    // Freeze the original 1920 × 929 composition. The viewport only
    // changes the uniform magnification, never the shape of the orbit.
    const wallTop=min(h,max(h-132,top+dock.offsetHeight+85));
    orbitScale=max(w/field.width,starY/135,(wallTop-starY)/175);
    if(!powerMap)prepareFlow();
    // Light ink needs a slightly wider shoulder on the pale background.
    const radius=dark?1:2;
    for(let j=0;j<h/dy;j++)for(let i=0;i<w/dx;i++){
      const x=(i+.5)*dx,y=(j+.5)*dy;
      const q=rand(),letter=ramp.length+Math.floor(rand()*letters.length);
      // Advance past the two former decoration samples to preserve the ribbon pattern.
      if(q<.008){rand();rand();}
      const u=(x-starX)/orbitScale,v=(y-starY)/orbitScale;
      // Widen the diagonal ends around their existing ridges. Sample the
      // same profile for brightness and motion, leaving the glyph grid fixed.
      const along=abs(u)/coreScale;
      let sampleY=v;
      if(u*v>0 && along>100){
        const ridge=Math.sign(v)*(117+.32*(along-160)-.0011*(along-160)**2)*min(coreScale,1.015);
        const width=1+.16*smooth((along-100)/65)*smooth((abs(v)-70)/22);
        sampleY=ridge+(v-ridge)/width;
      }
      const col=Math.floor(u+field.width/2),row=Math.floor(sampleY+origin);
      if(col<0||col>=field.width||row<0||row>=field.height)continue;
      const index=row*field.width+col;
      const center=powerMap[index];
      let power=center,source=index;
      for(let oy=-radius;oy<=radius;oy++)for(let ox=-radius;ox<=radius;ox++){
        if((!ox&&!oy) || col+ox<0 || col+ox>=field.width || row+oy<0 || row+oy>=field.height)continue;
        const n=index+oy*field.width+ox;
        const weight=dark ? (ox&&oy ? .71 : 1) : min(1,1.4/Math.sqrt(ox*ox+oy*oy));
        const candidate=center+(powerMap[n]-center)*weight;
        if(candidate>power){
          power=candidate;
          source=n;
        }
      }
      const feather=startWeight(u/coreScale,v/min(coreScale,1.015));
      if(power<.065-.031*feather)continue;
      const edge=feather*(1-smooth(power/.82));
      // Keep the intermediate characters visible before fading to punctuation.
      power+=feather*(power**.81-power);
      const clear=smooth(Math.hypot(max(0,abs(x-starX)-titleHalf+3)/20,max(0,abs(y-titleY)-10)/13));
      const controls=smooth(max((abs(x-starX)-300)/50,(abs(y-rowY)-13)/20));
      const strength=power*(.68+.52*q+feather*(.26-.4*q))*(.36+.64*clear)*(.55+.45*controls);
      cells.push({x,y,letter,strength,q,feather,edge,...timing(center<.065 ? source : index)});
    }
    paint(reduce.matches?peak:time%cycle);request();
  }
  // Match scheme 5's live luminance ramp. Stagger the thresholds per cell
  // without modulating the ribbon opacity or changing the highlight speed.
  function glyphAt(c,light,phase){
    const offset=(c.q-.5)*1.65+.82*sin(phase+c.q*2*Math.PI)*(1-.75*c.feather);
    const level=min(ramp.length-1,max(1,round(1+light*13+offset)));
    return level===5||level===7?c.letter:level;
  }
  function stamp(c,light,phase,opacity=1){
    const glyph=glyphAt(c,light,phase);
    const alpha=min(1,light*1.17);
    const softAlpha=(.045+.92*light)*smooth(light/.085);
    ctx.globalAlpha=(alpha+c.feather*(softAlpha-alpha))*(dark?1:.88)*opacity;
    ctx.drawImage(atlas,glyph*size,0,size,size,c.x-span/2,c.y-span/2,span,span);
  }
  function wave(c,clock){
    const crest=.5+.5*cos(c.phase-clock*16);
    return c.floor+(1-c.floor)*crest*crest;
  }
  // Anchor each scatter column to the visible ribbon ridges at focus time.
  // Only the breakup travels with the reference, never the hand silhouette.
  function mapBreakup(head,tail,clock){
    const first=scatterAt(0),columns=new Map();
    for(const c of cells){
      const light=min(1,coverage(head,tail,c)*c.strength*wave(c,clock));
      if(light<.055)continue;
      if(!columns.has(c.x))columns.set(c.x,[]);
      columns.get(c.x).push({y:c.y,light});
    }
    const result=[];
    for(const [x,points] of columns){
      const right=x>w/2;
      const col=right?5+79*(2*x/w-1):80*2*x/w;
      let total=0,moment=0;
      for(let row=0;row<55;row++){
        const value=first.read(right,col,row);
        total+=value;moment+=row*value;
      }
      if(!total)continue;
      const anchor=round(moment/total);
      const ridges=[];
      for(const point of points.sort((a,b)=>b.light-a.light)){
        if(ridges.every(r=>abs(point.y-r.y)>rowStep*20))ridges.push(point);
      }
      result.push({x,right,col,anchor,ridges});
    }
    return result;
  }
  function paintBreakup(frame){
    for(const {x,right,col,anchor,ridges} of scatterColumns){
      for(let row=0;row<55;row++){
        const sample=frame.read(right,col,row);
        if(!sample)continue;
        for(const ridge of ridges){
          const y=ridge.y+(row-anchor)*rowStep;
          if(y<0||y>=h)continue;
          let value=sample*ridge.light;
          if(value<.055)continue;
          if(!dark)value=value**.86;
          const level=min(14,max(1,round(1+value*13)));
          const glyph=level===5||level===7?chars.length-1:level;
          ctx.globalAlpha=(.045+.88*value)*frame.opacity*frame.blend*(dark?1:.96);
          ctx.drawImage(atlas,glyph*size,0,size,size,x-span/2,y-span/2,span,span);
        }
      }
    }
  }
  function paint(t){
    ctx.clearRect(0,0,w,h);
    if(scatterTime>=scatterDuration){
      window.renderComposerLens?.(canvas);
      return;
    }
    const head=sweep(t),tail=sweep(t-hold);
    const clock=flowSpeed*waveDensity*t*2*Math.PI/cycle;
    const breakup=scatterTime===null?null:scatterAt(scatterTime);
    const glyphPhase=t*2*Math.PI*10/cycle;
    if(!breakup||breakup.blend<1){
      for(const c of cells){
        const envelope=coverage(head,tail,c);
        if(!envelope)continue;
        stamp(c,min(1,envelope*c.strength*wave(c,clock)),glyphPhase,breakup?1-breakup.blend:1);
      }
    }
    if(breakup){
      if(!scatterColumns)scatterColumns=mapBreakup(head,tail,clock);
      paintBreakup(breakup);
    }
    ctx.globalAlpha=1;window.renderComposerLens?.(canvas);
  }
  function request(){
    if(active&&scatterTime!==scatterDuration&&!reduce.matches&&!document.hidden&&!frame)frame=requestAnimationFrame(draw);
  }
  function draw(now){
    frame=0;
    if(scatterTime===scatterDuration || reduce.matches)return;
    if(now-last>=16){
      const dt=(now-last)/1000;
      if(scatterTime===null)time=(time+dt)%cycle;
      else scatterTime=min(scatterDuration,scatterTime+dt);
      last=now;paint(time%cycle);
    }
    request();
  }
  const mount=main.querySelector('.home-composer-mount');
  const editor='.home-panel textarea';
  mount.addEventListener('focusin',e=>{
    if(!active||!e.target.matches(editor)||scatterTime!==null)return;
    scatterTime=reduce.matches?scatterDuration:0;
    last=performance.now();
    if(reduce.matches)paint(peak);
    else request();
  });
  mount.addEventListener('focusout',e=>{
    if(!active||!e.target.matches(editor)||scatterTime===null)return;
    // Re-enter from the beginning even if focus left during the breakup.
    scatterTime=null;
    time=0;
    last=performance.now();
    build();
  });
  const resize=new ResizeObserver(build);
  resize.observe(main);
  customElements.whenDefined('mai-composer').then(()=>{
    const shell=main.querySelector('.home-composer');
    if(shell)resize.observe(shell);
    resize.observe(main.querySelector('.home-composer-mount'));
  });
  new MutationObserver(build).observe(document.documentElement,{attributeFilter:['class']});
  reduce.addEventListener('change',build);
  document.addEventListener('visibilitychange',()=>{last=performance.now();request();});
  window.homeSpectrum={setActive(on){
    active=on;canvas.hidden=!on;cancelAnimationFrame(frame);frame=0;
    scatterColumns=null;
    if(!on){cells=[];powerMap=progress=trough=null;canvas.width=canvas.height=0;return;}
    scatterTime=mount.querySelector(editor+':focus') ? scatterDuration : null;
    time=0;last=performance.now();
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build,{once:true});
    build();
  }};
})();
