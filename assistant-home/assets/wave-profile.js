// One polar profile for the travelling send wave and its stationary traces.
window.createWaveProfile = function(w,h,x0,y0,startRadius) {
  const {min,max,hypot,sin,cos}=Math;
  const smooth=x=>(x=min(1,max(0,x)),x*x*(3-2*x));
  const k=min(2.2,max(.6,Math.sqrt(w*h/(393*852))));
  const limit=hypot(max(x0,w-x0),max(y0,h-y0));
  const reach=limit+173*k-startRadius;
  // Sample a closed contour once per frame for the lens, ribbons and ink.
  const contour=new Float32Array(512);
  const radians=2*Math.PI/contour.length;
  function bend(angle) {
    const index=(angle+Math.PI)/radians;
    const i=Math.floor(index), f=index-i;
    return contour[i%contour.length]*(1-f)+contour[(i+1)%contour.length]*f;
  }
  function update(travel){
    const radius=startRadius+reach*travel;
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
    return swell;
  }
  return {k,limit,reach,bend,update};
};
