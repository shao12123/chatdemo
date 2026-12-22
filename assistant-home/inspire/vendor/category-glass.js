/*! Adapted from Liquid Glass UI (MIT), Bilal Abdullah Gürşen. See liquid-glass.LICENSE.txt. Source https://liquidglass.onemorethink.dev/r/tabs.json */
var CategoryGlass=(()=>{var yn=Object.defineProperty;var Oo=Object.getOwnPropertyDescriptor;var Io=Object.getOwnPropertyNames;var zo=Object.prototype.hasOwnProperty;var Uo=(n,e)=>{for(var u in e)yn(n,u,{get:e[u],enumerable:!0})},Xo=(n,e,u,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let l of Io(e))!zo.call(n,l)&&l!==u&&yn(n,l,{get:()=>e[l],enumerable:!(s=Oo(e,l))||s.enumerable});return n};var Wo=n=>Xo(yn({},"__esModule",{value:!0}),n);var wa={};Uo(wa,{attach:()=>ba});var _o=["TopLeft","TopRight","BottomRight","BottomLeft"];function to(n,e,u){let s=n.borderRadius;if(s&&!s.includes("%")&&!s.includes(" ")&&!s.includes("/"))return Math.min(parseFloat(s)||0,e/2,u/2);let l=n.borderTopLeftRadius;return!l.includes("%")&&!l.includes(" ")&&l===n.borderTopRightRadius&&l===n.borderBottomRightRadius&&l===n.borderBottomLeftRadius?Math.min(parseFloat(l)||0,e/2,u/2):_o.map(h=>{let[R="0",p=R]=n[`border${h}Radius`].split(" ");return{x:Math.max(0,St(R,e)),y:Math.max(0,St(p,u))}})}var co=n=>typeof n=="number"?n>0:n.some(e=>e.x>0&&e.y>0),Ho=(n,e)=>typeof n=="number"?Math.max(0,n-e):n.map(u=>({x:Math.max(0,u.x-e),y:Math.max(0,u.y-e)})),Yt=n=>!!n&&n!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(n)&&!/\/\s*0\)$/.test(n);function dt(n,e){let u=[],s=0,l=0;for(let h=0;h<n.length;h++){let R=n[h];R==="("?s++:R===")"?s--:R===e&&s===0&&(u.push(n.slice(l,h)),l=h+1)}return u.push(n.slice(l)),u.map(h=>h.trim()).filter(Boolean)}var St=(n,e)=>n.endsWith("%")?e*parseFloat(n)/100:parseFloat(n)||0;function Dt(n,e){if(!n)return e/2;let u=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(n);return u?e*Number(u[1])/100+(u[2]==="-"?-1:1)*Number(u[3]):/^-?[\d.]/.test(n)?St(n,e):n==="left"||n==="top"?0:n==="right"||n==="bottom"?e:e/2}function Tn(n,e,u){let[s,l,h,R]=dt(n," ");return R?[s==="right"?e-Dt(l,e):Dt(l,e),h==="bottom"?u-Dt(R,u):Dt(R,u)]:((s==="top"||s==="bottom"||l==="left"||l==="right")&&([s,l]=[l,s]),[Dt(s,e),Dt(l,u)])}var no=new WeakMap;function Nt(n,e=""){let u=no.get(n);if(u&&u.key===e)return u.ok;let s=!1;try{let l=document.createElement("canvas");l.width=l.height=1;let h=l.getContext("2d",{willReadFrequently:!0});h&&(h.drawImage(n,0,0,1,1),h.getImageData(0,0,1,1),s=!0)}catch{}return no.set(n,{key:e,ok:s}),s}var Mn=new WeakMap;function Rn(n,e){if(n.complete)return n.naturalWidth>0;if(!e)return!1;let u=Mn.get(n);if(!u){let s=u=new Set;Mn.set(n,s),n.addEventListener("load",()=>{Mn.delete(n),s.forEach(l=>l())},{once:!0})}return u.add(e),!1}var Vo=n=>{try{let e=new URL(n,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},sn=new Map;function ho(n){let e=sn.get(n);return e||(sn.size>200&&sn.clear(),e=new Image,Vo(n)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=n,sn.set(n,e)),e}function oo(n,e,u,s,l,h,R){let p=R.objectFit,v=l.w,b=l.h;if(p!=="fill"){let C=Math.min(l.w/u,l.h/s),F=p==="cover"?Math.max(l.w/u,l.h/s):p==="none"?1:p==="scale-down"?Math.min(1,C):C;v=u*F,b=s*F}let[d,g]=Tn(R.objectPosition,l.w-v,l.h-b),k=co(h)||v>l.w+.5||b>l.h+.5;k&&(n.save(),n.beginPath(),n.roundRect(l.x,l.y,l.w,l.h,h),n.clip()),n.drawImage(e,l.x+d,l.y+g,v,b),k&&n.restore()}var ao=new WeakMap,ro=!1;function $o(n,e,u,s,l,h){if(ro)return;let R=`${u}|${h}|${Math.round(s.w)}x${Math.round(s.h)}`,p=ao.get(e);if(!p||p.key!==R){let v=e.cloneNode(!0),b=[e,...e.querySelectorAll("*")],d=[v,...v.querySelectorAll("*")];b.forEach((k,C)=>{let F=getComputedStyle(k),G=d[C];G.removeAttribute("class"),G.style.fill=F.fill,G.style.stroke=F.stroke,G.style.animation="none"}),v.setAttribute("xmlns","http://www.w3.org/2000/svg"),v.setAttribute("width",String(s.w)),v.setAttribute("height",String(s.h)),v.style.color=u;let g=new Image;g.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(v))}`,p={key:R,image:g},ao.set(e,p)}Rn(p.image,l)&&(Nt(p.image)?n.drawImage(p.image,s.x,s.y,s.w,s.h):ro=!0)}function so(n,e){let u=[];for(let s of n){let l=dt(s," "),h=[];for(;l.length&&/^-?[\d.]+(%|px)$/.test(l[l.length-1]);)h.unshift(l.pop());if(!l.length)continue;let R=l.join(" ").replace(/currentcolor/gi,e);h.length||u.push({color:R,at:null,px:!1});for(let p of h)u.push({color:R,at:parseFloat(p),px:p.endsWith("px")})}return u.length>1?u:null}function fo(n,e){let u=/^url\((['"]?)(.*)\1\)$/.exec(n);if(u)return{kind:"url",src:u[2]};let s=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(n);if(!s)return null;let l=!!s[1],h=dt(s[3],","),R=h[0]??"",p=R.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),v=p===""&&R!=="";if(s[2]==="linear"){let F=Math.PI,G="",X=v;if(/^to\s/.test(p)){let _=/top/.test(p)?"t":/bottom/.test(p)?"b":"",x=/left/.test(p)?"l":/right/.test(p)?"r":"";_&&x?G=_+x:F={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[_||x]??Math.PI,X=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(p)){let _=parseFloat(p);F=p.endsWith("turn")?_*Math.PI*2:p.endsWith("grad")?_*Math.PI/200:p.endsWith("rad")?_:_*Math.PI/180,X=!0}let q=so(X?h.slice(1):h,e);return q&&{kind:"linear",repeating:l,stops:q,angle:F,corner:G}}let b=v||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(p),[d="",g="center"]=b?p.split(/\s*\bat\s+/):[],k=d.match(/-?[\d.]+(px|%)/g)??[],C=so(b?h.slice(1):h,e);return C&&{kind:"radial",repeating:l,stops:C,circle:/circle/.test(d)||k.length===1,extent:/(closest|farthest)-(side|corner)/.exec(d)?.[0]??"farthest-corner",size:k,at:g}}var ln=new Map;function Yo(n){let e=n.backgroundImage,u=/currentcolor/i.test(e)?`${e}|${n.color}`:e,s=ln.get(u);return s||(ln.size>300&&ln.clear(),s=dt(e,",").map(l=>fo(l,n.color)),ln.set(u,s)),s}function io(n){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(n);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let u=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(n);return u?`${u[1]} / 0)`:n}function lo(n,e,u,s=1){let l=n.map(d=>d.at===null?null:d.px?d.at/Math.max(e,1e-6):d.at/100);l[0]===null&&(l[0]=0),l[l.length-1]===null&&(l[l.length-1]=1);for(let d=1;d<l.length;d++){if(l[d]===null){let g=d;for(;l[g]===null;)g++;let k=l[d-1],C=Math.max(l[g],k);for(let F=d;F<g;F++)l[F]=k+(C-k)*(F-d+1)/(g-d+1)}l[d]=Math.max(l[d],l[d-1])}let h=[];n.forEach((d,g)=>{let k=l[g],C=n[g-1],F=n[g+1],G=!Yt(d.color),X=G&&!!C&&Yt(C.color),q=G&&!!F&&Yt(F.color);X&&h.push([k,io(C.color)]),q&&h.push([k,io(F.color)]),!X&&!q&&h.push([k,d.color])});let R=h[0][0],p=h[h.length-1][0],v=p-R;if(u&&v>1e-4){let d=Math.floor(-R/v),g=Math.ceil((s-R)/v)-d;if(g>200)return null;let k=h;h=[];for(let C=d;C<d+g;C++)for(let[F,G]of k)h.push([F+C*v,G]);R+=d*v,p=R+g*v}let b=Math.max(p-R,.02/Math.max(e,1e-6));return{from:R,to:R+b,stops:h.map(([d,g])=>[Math.min(1,Math.max(0,(d-R)/b)),g])}}function mo(n,e,u,s){if(e.kind==="linear"){let F=e.angle;if(e.corner){let P=Math.atan2(s,u);F={tr:P,br:Math.PI-P,bl:Math.PI+P,tl:-P}[e.corner]??P}let G=Math.sin(F),X=Math.cos(F),q=Math.abs(u*G)+Math.abs(s*X),_=lo(e.stops,q,e.repeating);if(!_)return;let x=P=>u/2+G*q*(P-.5),M=P=>s/2-X*q*(P-.5),j=n.createLinearGradient(x(_.from),M(_.from),x(_.to),M(_.to));for(let[P,re]of _.stops)j.addColorStop(P,re);n.fillStyle=j,n.fillRect(0,0,u,s);return}let[l,h]=Tn(e.at,u,s),R=[Math.abs(l),Math.abs(u-l)],p=[Math.abs(h),Math.abs(s-h)],v=e.extent.startsWith("closest")?Math.min:Math.max,b=v(...R),d=v(...p);if(e.size.length?(b=St(e.size[0],u),d=e.size[1]?St(e.size[1],s):b):e.circle?b=d=e.extent.endsWith("corner")?Math.hypot(b,d):v(b,d):e.extent.endsWith("corner")&&(b*=Math.SQRT2,d*=Math.SQRT2),b<.01||d<.01)return;let g=lo(e.stops,b,e.repeating,Math.hypot(Math.max(...R)/b,Math.max(...p)/d));if(!g)return;let k=Math.max(0,b*g.from),C=n.createRadialGradient(0,0,k,0,0,Math.max(b*g.to,k+.001));for(let[F,G]of g.stops)C.addColorStop(F,G);n.save(),n.translate(l,h),n.scale(1,d/b),n.fillStyle=C,n.fillRect(-l,-h*b/d,u,s*b/d),n.restore()}function qo(n,e,u,s,l){let h=Yo(e),R=dt(e.backgroundSize,","),p=dt(e.backgroundPosition,","),v=dt(e.backgroundRepeat,",");for(let b=h.length-1;b>=0;b--){let d=h[b];if(!d)continue;let g=null,k=u.w,C=u.h;if(d.kind==="url"){if(g=ho(d.src),!Rn(g,l)||!Nt(g))continue;k=g.naturalWidth,C=g.naturalHeight}let F=R[b%R.length]??"auto";if(F==="cover"||F==="contain"){let ne=(F==="cover"?Math.max:Math.min)(u.w/k,u.h/C);k*=ne,C*=ne}else{let[ne="auto",le="auto"]=dt(F," "),ae=k/C;ne!=="auto"&&(k=St(ne,u.w)),le!=="auto"&&(C=St(le,u.h)),g&&ne!=="auto"&&le==="auto"&&(C=k/ae),g&&ne==="auto"&&le!=="auto"&&(k=C*ae)}if(!(k>=.5&&C>=.5))continue;let[G,X]=Tn(p[b%p.length]??"0% 0%",u.w-k,u.h-C),q=v[b%v.length]??"repeat",[_,x=_]=q.split(" "),M=q!=="repeat-y"&&_!=="no-repeat",j=q!=="repeat-x"&&x!=="no-repeat",P=u.x+G,re=u.y+X,ee=M?Math.floor((s.x-P)/k):0,Q=M?Math.floor((s.x+s.w-P-.01)/k):0,se=j?Math.floor((s.y-re)/C):0,he=j?Math.floor((s.y+s.h-re-.01)/C):0;if(!((Q-ee+1)*(he-se+1)>400))try{for(let ne=se;ne<=he;ne++)for(let le=ee;le<=Q;le++)n.save(),n.translate(P+le*k,re+ne*C),g?n.drawImage(g,0,0,k,C):mo(n,d,k,C),n.restore()}catch{n.restore()}}}function jo(n,e,u,s,l,h,R,p){let v=e.textContent??"",b=v.replace(/\s+/g," ").trim();if(!b)return;p.selectNodeContents(e);let d=[...p.getClientRects()].filter(x=>x.width>.5);if(!d.some(R))return;let g=u.textTransform;g==="uppercase"?b=b.toLocaleUpperCase(h):g==="lowercase"?b=b.toLocaleLowerCase(h):g==="capitalize"&&(b=b.replace(/(^|\s)(\S)/g,(x,M,j)=>M+j.toUpperCase()));let k=u.direction==="rtl";n.font=`${u.fontStyle} ${u.fontWeight} ${u.fontSize} ${u.fontFamily}`,"letterSpacing"in n&&(n.letterSpacing=u.letterSpacing==="normal"?"0px":u.letterSpacing),n.direction=k?"rtl":"ltr",n.textAlign="left",n.fillStyle=u.color,n.textBaseline="alphabetic";let C=n.measureText("Hg\u0130\u015F"),F=C.fontBoundingBoxAscent,G=C.fontBoundingBoxDescent,X=n.measureText(" ").width,q=b.split(" "),_=0;d.forEach((x,M)=>{let j="";if(M===d.length-1)j=q.slice(_).join(" ");else for(;_<q.length;){let ee=j?`${j} ${q[_]}`:q[_];if(j&&n.measureText(ee).width>x.width+1)break;j=ee,_++}if(!j||!R(x))return;let P=M===0&&!k&&/^\s/.test(v)&&x.width-n.measureText(j).width>X*.5?X:0,re=x.top-l+(x.height-(F+G))/2+F;n.fillText(j,x.left-s+P,re)})}var rt;function Ko(n,e,u,s){let l=n.getTransform(),h=l.a,R=l.d,p=Math.max(0,Math.floor(e.x*h+l.e)),v=Math.max(0,Math.floor(e.y*R+l.f)),b=Math.min(n.canvas.width,Math.ceil((e.x+e.w)*h+l.e))-p,d=Math.min(n.canvas.height,Math.ceil((e.y+e.h)*R+l.f))-v;if(b<1||d<1)return;let g=Math.ceil(s*h*3);rt??(rt=document.createElement("canvas")),rt.width=b+2*g,rt.height=d+2*g;let k=rt.getContext("2d");k&&(k.imageSmoothingEnabled=!1,k.drawImage(n.canvas,p,v,b,d,g,g,b,d),k.drawImage(rt,g,g,1,d,0,g,g,d),k.drawImage(rt,g+b-1,g,1,d,g+b,g,g,d),k.drawImage(rt,0,g,b+2*g,1,0,0,b+2*g,g),k.drawImage(rt,0,g+d-1,b+2*g,1,0,g+d,b+2*g,g),n.save(),n.beginPath(),n.roundRect(e.x,e.y,e.w,e.h,u),n.clip(),n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.clearRect(p,v,b,d),n.filter=`blur(${s*h}px)`,n.drawImage(rt,p-g,v-g),n.restore())}function Jo(n,e){let u=n.maskImage||n.webkitMaskImage;if(!u||u==="none"||!u.includes("gradient(")||dt(u,",").length!==1)return null;let s=n.maskSize||"auto",l=n.maskPosition||"0% 0%";if(s!=="auto"&&s!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(l))return null;let R=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(u)?e.w:e.h,p=u.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(b,d,g,k)=>`${R*Number(d)/100+(g==="-"?-1:1)*Number(k)}px`);if(p.includes("calc("))return null;let v=fo(p,n.color);return v&&v.kind!=="url"?v:null}var Sn=[],$t=0;function Qo(n,e,u,s){let l=n.getTransform(),h=Math.max(0,Math.floor(e.x*l.a+l.e)),R=Math.max(0,Math.floor(e.y*l.d+l.f)),p=Math.min(n.canvas.width,Math.ceil((e.x+e.w)*l.a+l.e))-h,v=Math.min(n.canvas.height,Math.ceil((e.y+e.h)*l.d+l.f))-R;if(p<1||v<1)return;let b=Sn[$t]??(Sn[$t]=[document.createElement("canvas"),document.createElement("canvas")]),d=b.map(C=>(C.width=p,C.height=v,C.getContext("2d"))),[g,k]=d;if(!g||!k)return void s();g.drawImage(n.canvas,h,R,p,v,0,0,p,v),n.save(),n.beginPath(),n.rect(e.x,e.y,e.w,e.h),n.clip(),$t++;try{s()}finally{$t--,n.restore()}k.drawImage(n.canvas,h,R,p,v,0,0,p,v);try{for(let[C,F]of[[g,"destination-out"],[k,"destination-in"]])C.globalCompositeOperation=F,C.setTransform(l.a,0,0,l.d,l.e-h+e.x*l.a,l.f-R+e.y*l.d),mo(C,u,e.w,e.h),C.setTransform(1,0,0,1,0,0),C.globalCompositeOperation="source-over"}catch{return}n.save(),n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.filter="none",n.clearRect(h,R,p,v),n.drawImage(b[0],h,R),n.globalCompositeOperation="lighter",n.drawImage(b[1],h,R),n.restore()}function Zo(n,e){let u=n.position!=="static",s=(u||e)&&n.zIndex!=="auto"&&parseInt(n.zIndex,10)||0;return s?[s<0?0:3,s]:[u||n.opacity!=="1"||n.transform!=="none"||n.filter!=="none"||n.isolation==="isolate"||(n.backdropFilter||"none")!=="none"?2:1,0]}function ea(n,e){if(!n||n==="none")return null;let u=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(n);if(u){let G=new Path2D;return G.addPath(new Path2D(u[1]),new DOMMatrix().translate(e.x,e.y)),G}let s=/^inset\((.*)\)$/s.exec(n);if(!s)return null;let[l,h=""]=s[1].split(/\s+round\s+/),R=(G,X)=>G.endsWith("%")?parseFloat(G)/100*X:parseFloat(G)||0,p=l.trim().split(/\s+/),v=R(p[0],e.h),b=R(p[1]??p[0],e.w),d=R(p[2]??p[0],e.h),g=R(p[3]??p[1]??p[0],e.w),k=Math.max(0,e.w-g-b),C=Math.max(0,e.h-v-d),F=new Path2D;return F.roundRect(e.x+g,e.y+v,k,C,Math.min(h?R(h.trim().split(/\s+/)[0],Math.min(k,C)):0,k/2,C/2)),F}var ta=["Top","Right","Bottom","Left"],Pt=(n,e)=>[2*n[0]-e[0],2*n[1]-e[1]],uo=n=>n.width<=0||n.height<=0||n.width<=1&&n.height<=1,En;function na(n){if(En?.of===n)return En.is;let e;try{e=Intl.getCanonicalLocales(n)[0]}catch{}return En={of:n,is:e},e}function oa(n,e,u){let{origin:s,region:l,pinnedIn:h,skip:R,onStale:p,cacheKey:v=document.documentElement.className,found:b}=u,d=s.left,g=s.top,k=[],C=x=>!l||x.right>l.left&&x.left<l.right&&x.bottom>l.top&&x.top<l.bottom,F=na(document.documentElement.lang),G=document.createRange(),X=(x,M,j=!1,P=getComputedStyle(x),re)=>{if(R?.(x))return;let ee=P.display;if(ee==="none"||P.visibility==="hidden")return;let Q=M*Number(P.opacity);if(Q<.01)return;let se=j||x===e?"":P.position;if(se==="fixed"||se==="sticky"){k.push({element:x,opacity:M}),b?.pinned.push(x);return}let he=()=>{let J=/flex|grid/.test(ee),Y=[];if(P.contentVisibility==="hidden")return;let we=x instanceof HTMLDetailsElement&&!x.open?x.querySelector(":scope > summary"):void 0;for(let oe of x.childNodes){if(we!==void 0&&oe!==we)continue;if(!(oe instanceof Element)){Y.push({node:oe,childStyle:null,layer:1,z:0});continue}let K=getComputedStyle(oe),te,Be=K.position;if(Be!=="fixed"&&Be!=="sticky"&&K.display!=="contents"&&(te=oe.getBoundingClientRect(),uo(te)||!C(te)))continue;let[De,qe]=Zo(K,J);Y.push({node:oe,childStyle:K,layer:De,z:qe,rect:te})}Y.sort((oe,K)=>oe.layer-K.layer||oe.z-K.z);for(let{node:oe,childStyle:K,rect:te}of Y)K?X(oe,Q,!1,K,te):oe.nodeType===Node.TEXT_NODE&&(n.globalAlpha=Q,jo(n,oe,P,d,g,F,C,G))};if(ee==="contents"){he();return}let ne=re??x.getBoundingClientRect();if(uo(ne)||!C(ne))return;if(b){if(j)b.touched=!0;else if(!b.loose){let J=x.style;b.loose=P.animationName!=="none"||P.backgroundImage!=="none"&&P.backgroundAttachment.includes("fixed")||!!J&&!!(J.transform||J.translate||J.rotate||J.scale)}}let le={x:ne.left-d,y:ne.top-g,w:ne.width,h:ne.height},ae=ea(P.clipPath,le);ae&&(n.save(),n.clip(ae));try{let J=Jo(P,le);J?Qo(n,le,J,()=>_(x,P,ne,le,Q,he,ee==="inline")):_(x,P,ne,le,Q,he,ee==="inline")}finally{ae&&n.restore()}},q=(x,M,j)=>{let P=x.backgroundClip!=="text",re=P?x.backgroundColor:"";if(P&&Yt(re)&&(n.beginPath(),n.roundRect(M.x,M.y,M.w,M.h,j()),n.fillStyle=re,n.fill()),P&&x.backgroundImage!=="none"){let ee={...M};l&&(ee.x=Math.max(M.x,l.left-d),ee.y=Math.max(M.y,l.top-g),ee.w=Math.min(M.x+M.w,l.right-d)-ee.x,ee.h=Math.min(M.y+M.h,l.bottom-g)-ee.y);let Q=x.backgroundAttachment.includes("fixed")?{x:-d,y:-g,w:innerWidth,h:innerHeight}:M;n.save(),n.beginPath(),n.roundRect(M.x,M.y,M.w,M.h,j()),n.clip(),qo(n,x,Q,ee,p),n.restore()}if(x.borderWidth!=="0px"){let ee=ta.map(Y=>({width:parseFloat(x[`border${Y}Width`])||0,line:x[`border${Y}Style`],color:x[`border${Y}Color`]})),[Q,se,he,ne]=ee.map(Y=>Y.width),le=ee.every(Y=>Y.width===Q&&Y.line===ee[0].line&&Y.color===ee[0].color),ae=[[M.x,M.y],[M.x+M.w,M.y],[M.x+M.w,M.y+M.h],[M.x,M.y+M.h]],J=[[M.x+ne,M.y+Q],[M.x+M.w-se,M.y+Q],[M.x+M.w-se,M.y+M.h-he],[M.x+ne,M.y+M.h-he]];ee.forEach(({width:Y,line:we,color:oe},K)=>{if(!(!(Y>0)||we==="none"||!Yt(oe)||le&&K>0)){if(n.save(),n.beginPath(),le)n.roundRect(M.x+Y/2,M.y+Y/2,M.w-Y,M.h-Y,Ho(j(),Y/2));else{let[te,Be,De,qe]=[ae[K],ae[(K+1)%4],J[(K+1)%4],J[K]];co(j())&&(n.roundRect(M.x,M.y,M.w,M.h,j()),n.clip(),n.beginPath());for(let[je,et]of[Pt(te,qe),Pt(Be,De),Pt(De,Be),Pt(qe,te)])n.lineTo(je,et);n.clip(),n.beginPath();let _e=[(te[0]+qe[0])/2,(te[1]+qe[1])/2],ht=[(Be[0]+De[0])/2,(Be[1]+De[1])/2];n.moveTo(...Pt(_e,ht)),n.lineTo(...Pt(ht,_e))}n.lineWidth=Y,n.strokeStyle=oe,n.setLineDash(we==="dashed"?[4,3]:[]),n.stroke(),n.restore()}})}},_=(x,M,j,P,re,ee,Q)=>{let se,he=()=>se??(se=to(M,j.width,j.height)),ne=/blur\(([\d.]+)px\)/.exec(M.backdropFilter);ne&&Ko(n,P,he(),Number(ne[1])),n.globalAlpha=re;let le=Q?x.getClientRects():void 0;if(le&&le.length>1){let J=(M.boxDecorationBreak||M.getPropertyValue("-webkit-box-decoration-break"))==="clone",Y=M.direction==="rtl",we=0;for(let K of le)we+=K.width;let oe=0;for(let K of le){let te={x:K.left-d,y:K.top-g,w:K.width,h:K.height};n.save(),n.beginPath(),n.rect(te.x,te.y,te.w,te.h),n.clip(),J||(te.x-=Y?we-oe-K.width:oe,te.w=we),oe+=K.width;let Be;q(M,te,()=>Be??(Be=to(M,te.w,te.h))),n.restore()}}else q(M,P,he);if(x instanceof SVGSVGElement){$o(n,x,M.color,P,p,v);return}if(x instanceof HTMLCanvasElement){x.width&&x.height&&Nt(x)&&n.drawImage(x,P.x,P.y,P.w,P.h);return}if(x instanceof HTMLImageElement){let J=x.currentSrc||x.src;if(!J)return;let Y=x.complete&&x.naturalWidth&&Nt(x,J)?x:ho(J);Rn(Y,p)&&Nt(Y,J)&&oo(n,Y,Y.naturalWidth,Y.naturalHeight,P,he(),M);return}if(x instanceof HTMLVideoElement){x.readyState>=2&&x.videoWidth&&Nt(x,x.currentSrc)&&oo(n,x,x.videoWidth,x.videoHeight,P,he(),M);return}let ae=x!==e&&M.overflow!=="visible"&&x!==document.body&&x!==document.documentElement;ae&&(n.save(),n.beginPath(),n.roundRect(P.x,P.y,P.w,P.h,he()),n.clip()),ee(),ae&&n.restore()};X(e,1);for(let x=0;x<k.length;x++){if(h){let M=k[x].element.getBoundingClientRect();if(!(M.right>h.left&&M.left<h.right&&M.bottom>h.top&&M.top<h.bottom))continue}X(k[x].element,k[x].opacity,!0)}n.globalAlpha=1}function go(n,e,u,s,l){oa(n,e,{...l,origin:u,region:{left:u.left-s,top:u.top-s,right:u.left+u.width+s,bottom:u.top+u.height+s}})}function We(n,e,{omega:u,zeta:s},l){let h=n.x-e;if(s>.9995){let v=n.v+u*h,b=Math.exp(-u*l);n.x=e+(h+v*l)*b,n.v=(n.v-u*v*l)*b}else{let v=u*Math.sqrt(1-s*s),b=(n.v+s*u*h)/v,d=Math.exp(-s*u*l),g=Math.cos(v*l),k=Math.sin(v*l),C=(h*g+b*k)*d;n.x=e+C,n.v=d*v*(b*g-h*k)-s*u*C}let R=Math.max(1,Math.abs(e)),p=Math.abs(n.x-e)<5e-4*R&&Math.abs(n.v)<.005*R;return p&&(n.x=e,n.v=0),!p}var qt={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Z={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Cn={...qt,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},aa={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},po={...qt,stack:3.5,hold:.5},ya={...Cn,stack:po.stack,hold:po.hold},Fe={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},jt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},me={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},st={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function ra(n){return st.on?Math.min(Math.max(st.reach*n,st.reachMin),Math.max(st.reachMin,st.reachMax)):0}var kn=new WeakSet;function bo(n,e,u=.55){return e>0?Math.sign(n)*e*(1-1/(Math.abs(n)*u/e+1)):0}var Oe=(n,e,u)=>n+(e-n)*u,W=(n,e=0,u=1)=>Math.max(e,Math.min(u,n)),un=(n,e,u)=>{let s=W((u-n)/(e-n));return s*s*(3-2*s)};var sa=n=>!!n&&n!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(n)&&!/\/\s*0\)$/.test(n);function xo(n){for(let e=n;e;e=e.parentElement){let u=getComputedStyle(e).backgroundColor;if(sa(u))return u}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var ia=120,wo=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],la=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,ua=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,ca=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function da(){let n=document.createElement("canvas"),e=n.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let u=(t,o)=>{let r=e.createShader(t);return r?(e.shaderSource(r,o),e.compileShader(r),r):null},s=u(e.VERTEX_SHADER,la),l=u(e.FRAGMENT_SHADER,ca),h=e.createProgram();if(!s||!l||!h)return null;if(e.attachShader(h,s),e.attachShader(h,l),e.linkProgram(h),!e.getProgramParameter(h,e.LINK_STATUS)){for(let t of[s,l])e.getShaderParameter(t,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(t));return null}e.useProgram(h),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let R=e.getAttribLocation(h,"a");e.enableVertexAttribArray(R),e.vertexAttribPointer(R,2,e.FLOAT,!1,0,0);let p=()=>{let t=document.createElement("canvas");return{canvas:t,ctx:t.getContext("2d")}},v=t=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},b=t=>{let o=e.createTexture();return e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),v(t),t&&e.generateMipmap(e.TEXTURE_2D),o},d=p(),g=(t,o,r,i)=>t.tex&&t.w===o&&t.h===r?(e.bindTexture(e.TEXTURE_2D,t.tex),!1):(t.tex&&e.deleteTexture(t.tex),t.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,t.tex),v(i),e.texStorage2D(e.TEXTURE_2D,i?Math.floor(Math.log2(Math.max(o,r)))+1:1,e.RGBA8,o,r),t.w=o,t.h=r,!0),k=(t,o,r,i)=>{let m=o.width,c=o.height;if(g(t,m,c,r)&&(i=null),i&&d.ctx){let a=Math.min(m,Math.max(d.canvas.width,i.w)),E=Math.min(c,Math.max(d.canvas.height,i.h));(d.canvas.width!==a||d.canvas.height!==E)&&(d.canvas.width=a,d.canvas.height=E),i={x:Math.min(i.x,m-a),y:Math.min(i.y,c-E),w:a,h:E};let B=d.ctx;B.globalCompositeOperation="copy",B.imageSmoothingEnabled=!1,B.drawImage(o,i.x,i.y,i.w,i.h,0,0,i.w,i.h),e.texSubImage2D(e.TEXTURE_2D,0,i.x,c-i.y-i.h,e.RGBA,e.UNSIGNED_BYTE,d.canvas)}else i=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,o);return r&&e.generateMipmap(e.TEXTURE_2D),i??null},C=p(),F=p();if(!C.ctx||!F.ctx)return null;let G=12,X=new Map,q=0,_=(t,o)=>{let r=p();return r.canvas.width=t,r.canvas.height=o,r},x=(t,o,r,i)=>{let m=`${t}x${o}|${r}x${i}`,c=X.get(m);if(!c){if(X.size>=G){let a="",E=1/0;for(let[D,z]of X)z.used<E&&([a,E]=[D,z.used]);let B=X.get(a);for(let D of B?[B.back,B.front]:[])D&&(D.canvas.width=D.canvas.height=0);X.delete(a)}X.set(m,c={back:_(t,o),front:null,used:0})}return r&&!c.front&&(c.front=_(r,i)),c.used=++q,c},M={most:2},j=(t,o)=>{let r=t.refraction;if(!r||t.blob?.material||W(r.blurMix??1)<1)return 0;let i=Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,t.tune?.frostEdge??1))*o;return i>0?W(Math.floor(Math.log2(i*.8)-.5),0,M.most):0},P=new Map,re=p();if(!re.ctx)return null;let ee=[],Q=new Map,se=.5,he=new Set,ne=.25,le=2,ae=document.createElement("canvas"),J=ae.getContext("2d",{willReadFrequently:!0}),Y=t=>{if(!J)return null;let o=Math.max(1,Math.round(t.width*ne)),r=Math.max(1,Math.round(t.height*ne));return(ae.width<o||ae.height<r)&&(ae.width=Math.max(ae.width,o),ae.height=Math.max(ae.height,r)),J.globalCompositeOperation="copy",J.imageSmoothingQuality="high",J.drawImage(t,0,0,t.width,t.height,0,0,o,r),J.getImageData(0,0,o,r).data},we=(t,o)=>{if(t.length!==o.length)return!0;for(let r=0;r<t.length;r++)if(Math.abs(t[r]-o[r])>le)return!0;return!1},oe,K=()=>{if(oe!==void 0)return oe;oe=null;let t=u(e.FRAGMENT_SHADER,ua),o=e.createProgram(),r=e.createFramebuffer();return!t||!o||!r||(e.attachShader(o,s),e.attachShader(o,t),e.bindAttribLocation(o,R,"a"),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))?null:(e.useProgram(o),e.uniform1i(e.getUniformLocation(o,"uWas"),4),e.uniform1i(e.getUniformLocation(o,"uNext"),5),e.useProgram(h),oe={program:o,at:e.getUniformLocation(o,"uMix"),fbo:r,sure:!1})},te=t=>{[t.pic,t.next]=[t.next,t.pic],t.since=0},Be=(t,o,r,i)=>{let m=K();if(!m)return te(t);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,t.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,t.next.tex),e.activeTexture(e.TEXTURE2),g(t.pic,t.w,t.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,m.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.pic.tex,0),!m.sure&&(m.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),oe=null,te(t);e.viewport(0,0,t.w,t.h),e.useProgram(m.program),e.uniform4f(m.at,t.dx,t.dy,o,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(h),e.viewport(0,0,r,i),e.generateMipmap(e.TEXTURE_2D)},De=400,qe=2e3,_e=!1,ht=!1,je={back:b(!0),front:b(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,je.front),e.activeTexture(e.TEXTURE0);let et=120,Et={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(h,"uBack"),0),e.uniform1i(e.getUniformLocation(h,"uFront"),1),e.uniform1i(e.getUniformLocation(h,"uAround"),2);let xt={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(h,"uFrostPic"),3);let Pe=e.getUniformLocation(h,"uFrostPass"),Gt=0,ie={tex:null,fbo:null,w:0,h:0,broken:!1},Ot=(t,o)=>{if(ie.broken)return!1;if(ie.tex&&ie.w>=t&&ie.h>=o)return!0;let r=Math.max(ie.w,t),i=Math.max(ie.h,o);return ie.tex&&e.deleteTexture(ie.tex),ie.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ie.tex),v(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,r,i),ie.fbo??(ie.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,ie.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ie.tex,0),ie.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),ie.w=r,ie.h=i,!ie.broken},vt=new Map,Tt=t=>(vt.has(t)||vt.set(t,e.getUniformLocation(h,t)),vt.get(t)??null),He=[],it=[],ft=[],S=(t,o,r,i,m)=>{it.push(t),ft.push(r===void 0?1:i===void 0?2:m===void 0?3:4),He.push(o,r??0,i??0,m??0)},Rt=new Map,mt=()=>{for(let t=0;t<it.length;t++){let o=t*4,r=He[o],i=He[o+1],m=He[o+2],c=He[o+3],a=Rt.get(it[t]);if(a&&a[0]===r&&a[1]===i&&a[2]===m&&a[3]===c)continue;a?[a[0],a[1],a[2],a[3]]=[r,i,m,c]:Rt.set(it[t],a=[r,i,m,c]);let E=Tt(it[t]);ft[t]===1?e.uniform1f(E,r):ft[t]===2?e.uniform2f(E,r,i):ft[t]===3?e.uniform3f(E,r,i,m):e.uniform4f(E,r,i,m,c)}},It=new WeakMap,ze=new Set,zt=window.matchMedia("(prefers-reduced-motion: reduce)"),kt=!1,Ct=document.createElement("canvas");Ct.width=Ct.height=1;let gt=Ct.getContext("2d",{willReadFrequently:!0}),Kt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,y=new Map,O=t=>{if(!gt)return[1,1,1,1];let o=Kt.test(t)&&!/currentcolor/i.test(t),r=o?y.get(t):void 0;if(r)return[r[0],r[1],r[2],r[3]];let i=document.createElement("span");i.style.color=t,document.body.appendChild(i);let m=getComputedStyle(i).color;i.remove(),gt.clearRect(0,0,1,1),gt.fillStyle=m,gt.fillRect(0,0,1,1);let[c,a,E,B]=gt.getImageData(0,0,1,1).data;return o&&(y.size>400&&y.clear(),y.set(t,[c/255,a/255,E/255,B/255])),[c/255,a/255,E/255,B/255]},T={x:0,y:0,active:!1,moved:!1,mix:0},L={x:0,y:0,over:null,id:-1},I=new Map,be=!1,V=t=>t.canvas.parentElement,xe=t=>!!t.blob&&Math.abs(L.x-(t.sx-t.bodyX+t.blob.x))<=t.blob.hx&&Math.abs(L.y-(t.sy+t.blob.y))<=t.blob.hy,Le=(t,o)=>{if((Math.abs(L.x-o.sx)>o.hx||Math.abs(L.y-o.sy)>o.hy)&&!xe(o))return!1;if(o.free)return!0;let r=V(t);return!!r&&L.over instanceof Node&&r.contains(L.over)&&!r.matches(':disabled, [data-disabled], [aria-disabled="true"]')},tt=t=>{let o=V(t);for(let[r,i]of I){let m=V(r);if(r!==t&&!i.free&&r.visible&&o&&m&&m!==o&&o.contains(m)&&Le(r,i))return!1}return!0},Ue=(t,o,r)=>{let i=I.get(t);if(!i)return!1;let m=i.press||i.key,c=Fe.on&&m?Fe.press:0;if(r){let a=i.glow.x!==c;return i.glow.x=c,i.glow.v=0,a}return We(i.glow,c,m?{omega:2*Math.PI/Math.max(Fe.rise,.01),zeta:W(1-Fe.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Fe.fade,.01),zeta:1},o)},Ve=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Me=new Map,nt=(t,o=!1)=>{if(o)return{...nt(t),...aa};if(t<=0)return qt;if(t>=1)return Cn;let r={...qt};for(let i of Object.keys(r))r[i]=Oe(qt[i],Cn[i],t);return r},$e=(t,o,r,i,m,c=!1,a=!1)=>{let E=V(t);if(!E)return null;let B=Me.get(t);B||Me.set(t,B={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let D=E.getBoundingClientRect();B.glow.x<.08&&(B.spread.x=B.spread.v=0),B.x=o===void 0?0:W(o-(D.left+D.width/2),-D.width/2,D.width/2),B.y=r===void 0?0:W(r-(D.top+D.height/2),-D.height/2,D.height/2),B.choice=!!i,B.halo=c,B.brief=a,B.height=(i??m??E).offsetHeight,B.small=i?0:1-un(2,2.4,(m??E).offsetWidth/Math.max(B.height,1));let z=nt(B.small,B.brief);return B.level=Math.min(Math.max(B.glow.x,0)+(i?z.select:1),z.stack),B.hold=z.hold,fe(),B},pt=(t,o,r)=>{let i=Me.get(t);if(!i)return!1;if(r){let D=i.glow.x!==0;return i.glow.x=i.glow.v=i.spread.x=i.spread.v=i.hold=0,D}let m=i.by!==-1||i.key||i.hold>0,c=i.hold>0;i.hold=Math.max(0,i.hold-o);let a=nt(i.small,i.brief),E=We(i.glow,m?i.level:0,{omega:m?a.riseSpeed:a.fadeSpeed,zeta:1},o),B=We(i.spread,m||i.glow.x>.004?1:0,{omega:a.spreadSpeed,zeta:1},o);return c||E||B&&i.glow.x>.004},ot=t=>{let o=Me.get(t);if(!o||o.glow.x<=.004)return;let r=nt(o.small,o.brief),i=Math.max(.5,t.grow??1),m=W(o.spread.x),c=o.choice?r.selectReach+r.selectSpread*m:r.reach+r.spread*m;return{x:o.x/i,y:o.y/i,r:o.height*c,amount:Math.max(0,o.glow.x)*r.amount,blob:1,halo:o.halo?{around:"body",amount:r.halo}:void 0}},Se=new Map,bt=t=>{let o=Se.get(t);return o||Se.set(t,o={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),o},Ln=(t,o)=>{let r=t.getBoundingClientRect();return{x:r.left+r.width/2-o.x.x,y:r.top+r.height/2-o.y.x}},An=(t,o)=>{o.by=null,t.held=!1},To=(t,o,r)=>{let i=Se.get(t);if(!i&&t.grow===void 0)return!1;let m=V(t);if(!m)return!1;let c=i??bt(t);c.by&&(t.pull!==!0||!me.on)&&An(t,c);let a=1,E=1,B=!1;if(r)c.x.x=c.x.v=c.y.x=c.y.v=c.driftX=c.driftY=0;else if(c.by||c.x.x!==0||c.y.x!==0||c.x.v!==0||c.y.v!==0||c.driftX!==0||c.driftY!==0){let ve=Math.max(m.offsetWidth,1),ue=Math.max(m.offsetHeight,1),Ee=Math.max(ve,ue),Te=Ee<=me.smallUntil,Re=0,ge=0,$=c.by;if($){let ye=Ln(m,c),Lt=Te?$.nowX-$.x-(ye.x-$.cx):$.nowX-W($.nowX,ye.x-ve/2,ye.x+ve/2),At=Te?$.nowY-$.y-(ye.y-$.cy):$.nowY-W($.nowY,ye.y-ue/2,ye.y+ue/2),Ht=Te?me.smallReach+me.smallReachPerPx*Ee:Math.min(me.reachMax,me.reach+me.reachPerPx*Ee);Re=bo(Lt,Ht,me.resistance),ge=bo(At,Ht,me.resistance),o>0&&(c.driftX+=((ye.x-$.lastX)/o-c.driftX)*Math.min(1,o*me.driftIn),c.driftY+=((ye.y-$.lastY)/o-c.driftY)*Math.min(1,o*me.driftIn)),$.lastX=ye.x,$.lastY=ye.y}else c.driftX=Math.abs(c.driftX)<1?0:c.driftX*Math.exp(-o*me.driftOut),c.driftY=Math.abs(c.driftY)<1?0:c.driftY*Math.exp(-o*me.driftOut);let Je=$?{omega:2*Math.PI/(me.follow+me.followPerPx*$.size),zeta:1}:{omega:2*Math.PI/me.release,zeta:1-me.releaseBounce},yt=We(c.x,Re,Je,o),Wt=We(c.y,ge,Je,o),an=Te?me.smallStretchMax:me.stretchMax,Ne=(ye,Lt,At)=>Math.min(an,me.stretch*Math.abs(ye.x)/Lt+me.stretchPerSpeed*Math.abs(ye.v)+me.stretchPerDrift*Math.abs(At)),lt=Ne(c.x,ve,c.driftX),_t=Ne(c.y,ue,c.driftY);a=(1+lt)/Math.sqrt(1+_t),E=(1+_t)/Math.sqrt(1+lt),B=!!$||yt||Wt||c.driftX!==0||c.driftY!==0}let D=Math.abs(c.x.x)>.01||Math.abs(c.y.x)>.01,z=`${c.x.x.toFixed(3)}px`,U=`${c.y.x.toFixed(3)}px`,f=D?c.own?`calc(${c.own[0]} + ${z}) calc(${c.own[1]??"0px"} + ${U})`:`${z} ${U}`:"",N=t.grow??1,H=Math.abs(a-1)<1e-4&&Math.abs(E-1)<1e-4,A=H?N===1?"":N.toFixed(4):`${(N*a).toFixed(5)} ${(N*E).toFixed(5)}`;(f!==c.moved||A!==c.scaled)&&(B=!0),f!==c.moved&&(m.style.translate=c.moved=f),A!==c.scaled&&(m.style.scale=c.scaled=A);let ce=t.pulled??(t.pulled={x:0,y:0,sx:1,sy:1});return ce.x=D?c.x.x:0,ce.y=D?c.y.x:0,ce.sx=H?1:a,ce.sy=H?1:E,B},Fn=t=>{let o=T.x-t.screenX,r=T.y-t.screenY,i=Math.hypot(o,r),m=t.cursorLight?T.mix:0;return{aim:m>0&&i>.5?Math.round(Math.atan2(r,o)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:m}},Dn=(t,o)=>{let r=Fe.on&&o.pointerLight!==!1?W(t.glow.x):0;if(r<=0)return null;let i=.2126*o.surface[0]+.7152*o.surface[1]+.0722*o.surface[2],m=t.onBlob&&t.blob?Math.max(t.blob.hx,t.blob.hy):Math.max(o.hx,o.hy),c=W(Fe.size*2*m,Fe.sizeMin,Math.max(Fe.sizeMin,Fe.sizeMax));return[t.x,t.y,c,r*W(Oe(Fe.strengthDark,Fe.strength,un(.25,.6,i)))]},Jt=4,Pn=Array.from({length:Jt},(t,o)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(r=>`${r}[${o}]`)),Ro=Array.from({length:Jt},(t,o)=>`uNearPair[${o}]`),Bt=Pn[0].length*4+2,hn=t=>t.refraction?t.strength*Math.max(0,t.tune?.mirror??1)*W((1-t.refraction.frost)/.4):0,ko=t=>{let o=t.reflection?W(t.reflection.height*Z.reach,Z.reachMin,Math.max(Z.reachMin,Z.reachMax)):0;return{deep:Math.max(.01,Z.depth)*Math.max(1,Math.min(t.hx,t.hy,o||1/0)),reach:hn(t)>0&&t.reflection?o:0,soft:Math.max(0,Z.soft)*o}},Ke=new Map,fn=new Set,Qt=!1,Co=(t,o)=>{let r=V(t);if(!r||!o||o.width<2||o.height<2)return null;let i=o.scale&&o.scale>0?o.scale:1,m=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)),c=o.refraction?(o.band??0)*o.unit:0;return{v:t,m:o,host:r,g:i,sx:o.screenX,sy:o.screenY,x:o.screenX+o.bodyX*i,y:o.screenY,hx:Math.max(o.hx,.5*o.unit)*i,hy:Math.max(o.hy,.5*o.unit)*i,r:m*i,fr:Math.min(Math.max(m,c),Math.max(0,Math.min(o.hx,o.hy)-.5))*i,rest:ia*o.unit*i,du:o.unit*i}},Nn=t=>Number.parseInt(getComputedStyle(t).zIndex)||0,Bo=(t,o,r,i,m)=>{let c=1/t.du,a=o.m,E=a.refraction,B=a.border?Math.max(0,a.borderWidth??1):0,D=a.border??a.color;m.push((o.x-t.sx)*c,(o.y-t.sy)*c,o.hx*c,o.hy*c),m.push(o.r*c,o.fr*c,Math.max(r*c,.001),Math.max(a.bevel,2)*o.du*c),m.push(a.color[0],a.color[1],a.color[2],E?W(E.frost):0),m.push(D[0],D[1],D[2],B>0?W(a.borderAlpha??1):0),m.push((E?.refract??0)*o.du*c,E?1:0,B*o.g*c,Fn(a).aim),m.push(a.shadow*a.strength,a.shadowSoftness*o.du*c,a.shadowOffset*o.du*c,o.du*c);let z=ko(a),U=hn(t.m);m.push(z.deep*o.g*c,z.reach*o.g*c,z.soft*o.g*c,U>0?hn(a)/U:0);let f=a.glow??ot(o.v);f?m.push((o.sx+f.x*o.g-t.sx)*c,(o.sy+f.y*o.g-t.sy)*c,f.r*o.g*c,Math.max(0,f.amount)):m.push(0,0,1,0);let N=I.get(o.v),H=N?Dn(N,a):null;H?m.push((o.sx+H[0]*o.g-t.sx)*c,(o.sy+H[1]*o.g-t.sy)*c,H[2]*o.g*c,H[3]):m.push(0,0,1,0);let[A,ce]=[Nn(t.host),Nn(o.host)];m.push((A!==ce?ce>A:t.host.compareDocumentPosition(o.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,i)},Lo=t=>{let o=[],r=new Set;for(let a of ze){if(a.button!==!0||!a.visible)continue;r.add(a);let E=t.get(a);E===void 0&&t.set(a,E=a.lens(!1));let B=Co(a,E);B&&o.push(B)}fn=r;let i=new Set,m=new Set,c=new Set;for(let a of o){let E=[];for(let f of o){if(f===a||a.host.contains(f.host)||f.host.contains(a.host))continue;let N=ra(Math.min(a.rest,f.rest));if(N<=0)continue;let H=Math.max(Math.abs(f.x-a.x)-a.hx-f.hx,Math.abs(f.y-a.y)-a.hy-f.hy),A=N*(1-un(.5,1,H/N));A>.05&&E.push({b:f,gap:H,k:A,join:(1-un(N/4,N/2,H))*W(st.light)})}E.sort((f,N)=>f.gap-N.gap);let B=[],D=[];for(let{b:f,k:N,join:H}of E.slice(0,Jt))Bo(a,f,N,H,B),D.push(f.host);let z=Ke.get(a.v);((z?.length??0)!==B.length||B.some((f,N)=>f!==z[N]))&&i.add(a.v),B.length?(Ke.set(a.v,B),c.add(a.v)):Ke.delete(a.v);let U=a.v.near??[];(U.length!==D.length||D.some(f=>!U.includes(f)))&&(a.v.near=D.length?D:void 0,m.add(a.v))}for(let a of[...Ke.keys()])c.has(a)||(Ke.delete(a),i.add(a));return{changed:i,regrouped:m}},mn={grain:32,most:.85},Ao=(t,o,r,i,m,c)=>{let a=o.refraction;if(!a?.part||c||(a.blur??0)>0||(a.radial??0)>0||a.bezel&&a.bezel.depth>0||a.magnify<=-1||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length||t.button===!0&&st.on&&Ke.get(t)?.length)return null;let E=o.unit,B=a.magnify>=0?1:1/(1+a.magnify),D=Math.max(o.hx,E/2)+2,z=Math.max(o.hy,E/2)+2,U=Math.abs(a.refract)*(1+.35*Math.abs(a.dispersion))*E,f=Math.max(a.blurCenter,a.blurEdge)+Math.log2(Math.max(E*r/2.27,.001)),N=2**(Math.ceil(Math.max(f,0))+2)+4,H=(Ee,Te,Re)=>{let ge=Math.max(0,Math.floor(W(Ee*r,0,Re)-N)),$=Math.min(Re,Math.ceil(W(Te*r,0,Re)+N)),Je=Math.min(Re,Math.ceil(($-ge)/mn.grain)*mn.grain);return[Math.max(0,Math.min(ge,Re-Je)),Je]},[A,ce]=H(o.cx+Math.min(0,B*(o.bodyX-D))-U,o.cx+Math.max(0,B*(o.bodyX+D))+U,i),[ve,ue]=H(o.cy-B*z-U,o.cy+B*z+U,m);return ce*ue<mn.most*i*m?{x:A,y:ve,w:ce,h:ue}:null},Fo=(t,o)=>!t||!!o&&t.x<=o.x&&t.y<=o.y&&t.x+t.w>=o.x+o.w&&t.y+t.h>=o.y+o.h,Ut={pad:3,most:.85},Do=(t,o,r,i,m,c)=>{if(m||c||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length)return null;let a=t.unit,E=Math.max(t.hx/a,.5),B=Math.max(t.hy/a,.5),D=E,z=B,U=B;if(t.shadow*t.strength>0){let Ee=t.shadowSoftness,Te=t.shadowOffset;if(!(Ee>0)||!Number.isFinite(Te))return null;D=E+1.5*Ee,z=B+Math.max(0,Ee-Te,1.5*Ee-1.6*Te),U=B+Math.max(0,Ee+Te,1.5*Ee+1.6*Te)}let f=a*o,N=(t.cx+t.bodyX)/a,H=t.cy/a,A=Math.max(0,Math.floor((N-D)*f)-Ut.pad),ce=Math.min(r,Math.ceil((N+D)*f)+Ut.pad),ve=Math.max(0,Math.floor((H-z)*f)-Ut.pad),ue=Math.min(i,Math.ceil((H+U)*f)+Ut.pad);return ce>A&&ue>ve&&(ce-A)*(ue-ve)<Ut.most*r*i?{x:A,y:ve,w:ce-A,h:ue-ve}:null},gn=(t,o,r,i,m=!1,c=!1)=>{let a=i!==void 0?i:t.lens(o),E=It.get(t);if(E||It.set(t,E={sent:[],box:""}),!a||a.width<2||a.height<2){t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height),E.sent.length=0;return}let B=`${a.left}|${a.top}|${a.width}|${a.height}`;if(B!==E.box){E.box=B;let w=t.canvas.style;w.left=`${a.left}px`,w.top=`${a.top}px`,w.width=`${a.width}px`,w.height=`${a.height}px`}let D=Math.min(window.devicePixelRatio||1,2),z=Math.max(2,Math.round(a.width*D)),U=Math.max(2,Math.round(a.height*D));(t.canvas.width!==z||t.canvas.height!==U)&&(t.canvas.width=z,t.canvas.height=U,E.sent.length=0);let f=a.unit,N=a.refraction,H=!0,A,ce,ve=!!N&&N.paint.length>1,ue=j(a,D),Ee=N?.part?Ao(t,a,D,z,U,ue):null;if(N){A=P.get(t),A||P.set(t,A={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let w=performance.now(),Ae=A.w===z&&A.h===U&&A.skip===ue,Ce=Fo(A.held,Ee);T.active&&Math.abs(T.x-a.screenX)<=a.width/2+Et.reach&&Math.abs(T.y-a.screenY)<=a.height/2+Et.reach&&(A.near=w);let Ie=c&&w-A.near>Et.after;if(H=!r&&Ae&&Ce&&(m||Ie||w-A.at<et),!H){let Qe=ue?Math.max(2,Math.ceil(z/2**ue)):z,Ze=ue?Math.max(2,Math.ceil(U/2**ue)):U,pe=x(Qe,Ze,ve?z:0,ve?U:0);pe.back.ctx.setTransform(1,0,0,1,0,0),pe.back.ctx.clearRect(0,0,Qe,Ze),ue?pe.back.ctx.setTransform(Qe/a.width,0,0,Ze/a.height,0,0):pe.back.ctx.setTransform(D,0,0,D,0,0),ve&&pe.front&&(pe.front.ctx.setTransform(1,0,0,1,0,0),pe.front.ctx.clearRect(0,0,z,U),pe.front.ctx.setTransform(D,0,0,D,0,0)),H=N.paint(pe.back.ctx,(pe.front??F).ctx)===!1&&Ae&&Ce,H||(ce=pe,A.w=z,A.h=U,A.skip=ue,A.at=w)}}He.length=it.length=ft.length=0;let Te=N?W((1-N.frost)/.4):0,Re=a.strength*Math.max(0,a.tune?.mirror??1)*Te,ge=Re>.001?a.reflection:void 0;if(o&&a.reflection&&!ge){let w=Q.get(t);w&&(w.due=!0)}let $,Je=!1,yt,Wt=-1;if(ge){let w=Q.get(t);w||(Z.fade>0&&K(),Q.set(t,w={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),yt=w;let Ae=w,Ce=W(ge.height*Z.reach,Z.reachMin,Math.max(Z.reachMin,Z.reachMax)),Ie=Math.max(2,Math.ceil((a.width+2*Ce)*se)),Qe=Math.max(2,Math.ceil((a.height+2*Ce)*se)),Ze=performance.now();if((o||ge.live&&r||w.w!==Ie||w.h!==Qe||w.reach!==Ce)&&(w.due=!0),!(w.due&&w.w&&t.around==="moving"&&!ge.live)){if(w.due&&w.w&&_e&&!ge.live&&Ze-w.at<qe)w.busy=!0;else if(w.due&&w.w&&Ze-w.at<De)w.timer||(w.timer=window.setTimeout(()=>{Ae.timer=0,Q.get(t)===Ae&&(t.repaint=!0,fe())},De-(Ze-w.at)));else if(w.due){w.due=!1,(re.canvas.width!==Ie||re.canvas.height!==Qe)&&(re.canvas.width=Ie,re.canvas.height=Qe);let pe=re.ctx;pe.setTransform(1,0,0,1,0,0),pe.clearRect(0,0,Ie,Qe),pe.setTransform(se,0,0,se,Ce*se,Ce*se),ge.paint(pe,Ce),$=w,w.since&&Ze-w.since>=w.over&&te(w);let Zn=Math.max(0,ge.live?Math.min(Z.fade,De):Z.fade),eo=w.pic.tex!==null&&w.w===Ie&&w.h===Qe&&w.reach===Ce,vn=Zn>0?Y(re.canvas):null;eo&&vn&&w.glance&&we(vn,w.glance)&&K()?(Je=!0,w.since=Ze,w.over=Zn,w.even=!!ge.live,w.dx=(a.left-w.left)*se/Ie,w.dy=-(a.top-w.top)*se/Qe):eo||(w.since=0),w.glance=vn,w.w=Ie,w.h=Qe,w.at=Ze,w.left=a.left,w.top=a.top,w.reach=Ce,ee.push(w),H=!1}}if(w.since){H=!1;let pe=(Ze-w.since)/w.over;Wt=pe>=1?1:w.even?pe:.5-.5*Math.cos(Math.PI*pe),pe<1&&he.add(t)}S("uAroundBox",(w.left-a.left-w.reach)/f,(w.top-a.top-w.reach)/f,w.w/se/f,w.h/se/f),S("uAroundScale",se*f),S("uReach",Ce/f)}else S("uAroundBox",0,0,1,1),S("uAroundScale",1),S("uReach",0);S("uTextured",N?1:0),S("uRefract",N?.refract??0),S("uMag",N?.magnify??0),S("uDisp",N?.dispersion??0),S("uBlurCenter",N?.blurCenter??0),S("uBlurEdge",N?.blurEdge??0),S("uBlurShift",Math.log2(Math.max(f*D/2.27,.001))),S("uFrost",N?.frost??0),S("uBackSkip",ue),S("uFrostBlur",Math.max(0,N?.blur??0)/f),S("uFrostMix",W(N?.blurMix??1));let an=Math.max(0,N?.radial??0);S("uRadial",an*window.innerWidth/f,an*window.innerHeight/f);let Ne=N?.bezel&&N.bezel.depth>0?N.bezel:void 0;S("uBezel",Ne?Ne.depth/f:0,Ne?Ne.bend/f:0,Ne?W(Ne.zoom??1,.25,8):1,Ne?Math.max(0,Ne.split??0):0),S("uBezelShine",Ne?W(Ne.shine??0):0),S("uCssPx",1/f),S("uSize",z,U),S("uRoom",Math.max(0,a.room?.x??0)*D,Math.max(0,a.room?.top??0)*D),S("uUnit",f*D),S("uDevicePx",1/(f*D)),S("uCenter",a.cx/f,a.cy/f),S("uHalf",Math.max(a.hx/f,.5),Math.max(a.hy/f,.5));let lt=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)/f);S("uRadius",lt);let _t=N?Ne?Ne.depth/f:a.band??0:0;S("uBand",_t);let ye=w=>Math.min(Math.max(w,_t),Math.max(0,(Math.min(a.hx,a.hy)-.5)/f));S("uFieldRadius",ye(lt));let[Lt,At,Ht,$n]=a.corners?a.corners.map(w=>Math.max(0,Math.min(w,a.hx-.5,a.hy-.5)/f)):[lt,lt,lt,lt];S("uCorners",Lt,At,Ht,$n),S("uFieldCorners",ye(Lt),ye(At),ye(Ht),ye($n)),S("uBodyX",a.bodyX/f),S("uDrop",(a.droplet?.x??0)/f,(a.droplet?.r??0)/f,(a.droplet?.k??0)/f);let Ft=a.droplets,Yn=Ft?Math.min(wo.length,Ft.length):0;S("uDropCount",Yn);for(let w=0;w<Yn;w++)S(wo[w],Ft[w].x/f,Ft[w].y/f,Ft[w].r/f,Ft[w].k/f);let ke=a.blob;S("uBlob",(ke?.x??0)/f,(ke?.y??0)/f,(ke?.hx??0)/f,(ke?.hy??0)/f),S("uBlobShape",(ke?.r??0)/f,(ke?.k??0)/f),S("uBlobNeck",(ke?.neck?.x??0)/f,(ke?.neck?.w??0)/f),S("uBlobFade",ke?.fade?.amount??0,ke?.fade?.reach??.5);let at=ke?.material;S("uBlobMat",W(at?.frost??0),Math.max(0,at?.blur??0)/f,Math.max(.05,at?.bendCurve??1.6),.35*Math.max(.05,at?.bendDepth??1)),S("uBlobLine",Math.max(0,at?.borderWidth??0)/f,W(at?.borderAlpha??0),at?1:0,W(at?.borderShade??1));let bn=at?.color??a.color;S("uBlobLook",bn[0],bn[1],bn[2],Math.max(0,at?.saturation??a.tune?.saturation??1)),S("uBevel",Math.max(a.bevel,2));let Ye=a.tune??{};S("uRim",.55*a.strength*(Ye.rim??1)),S("uCaustic",.08*a.strength*(Ye.caustic??1)),S("uInner",.1*a.strength*(Ye.inner??1)),S("uTopRefl",.3*a.strength*(Ye.reflection??1)),S("uTopBase",.02*a.strength*(Ye.reflection??1)),S("uRimWidth",Math.max(.05,Ye.rimWidth??1)),S("uFresnel",.02*(Ye.fresnel??1));let qn=a.reflection?W(a.reflection.height*Z.reach,Z.reachMin,Math.max(Z.reachMin,Z.reachMax)):0,No=Math.max(.01,Z.depth)*Math.max(1,Math.min(a.hx,a.hy,qn||1/0))/f;S("uMirror",W(Z.line)*Re,Z.band*Re,No,W(Z.dim)),S("uSoft",Math.max(0,Z.soft)*qn/f);let wn=Math.max(Z.near+Z.mid+Z.far,.001);S("uSeen",Z.near/wn,Z.mid/wn,Z.far/wn,Math.max(0,Z.gain)),S("uBounce",Math.max(0,Z.bounce),W(Z.tint)*Te),S("uFall",Math.max(.05,Z.fall)),S("uUnder",Math.max(0,Z.under),Math.max(Z.under+.001,Z.underFull)),S("uBendCurve",Math.max(.05,Ye.bendCurve??1.6)),S("uEdgeBand",.35*Math.max(.05,Ye.bendDepth??1)),S("uSaturation",Math.max(0,Ye.saturation??1)),S("uFrostEdge",Math.max(.05,Ye.frostEdge??1)),S("uShadow",a.shadow*a.strength),S("uShadowSoft",a.shadowSoftness),S("uShadowOffset",a.shadowOffset),S("uShadowFlush",a.shadowFlush?1:0),S("uSurface",...a.surface),S("uColor",...a.color),S("uEdgeClear",a.edgeClear),S("uBorder",...a.border??a.color);let xn=a.outline&&a.outline.alpha>0?Math.max(0,a.outline.width):0;S("uBorderWidth",a.border?(Math.max(0,a.borderWidth??1)+xn)/f:0),S("uOutline",...a.outline?.color??a.color,xn?W(a.outline.alpha):0),S("uOutlineWidth",xn/f),S("uBorderAlpha",W(a.borderAlpha??1));let{aim:jn,mix:Go}=Fn(a);S("uLightDir",Math.cos(jn),Math.sin(jn)),S("uLightMix",Go);let ut=a.glow??ot(t);S("uGlow",(ut?.x??0)/f,(ut?.y??0)/f,(ut?.r??0)/f,Math.max(0,ut?.amount??0)),S("uGlowHalo",ut?.halo?ut.halo.around==="blob"&&ke?2:1:0,W(ut?.halo?.amount??0)),S("uGlowBlob",W(ut?.blob??1));let de=I.get(t),Mt=a.lightOf&&a.lightOf!==t?I.get(a.lightOf):void 0;if(Mt)de={...Mt,x:Mt.x+Mt.sx-Mt.bodyX-a.screenX,y:Mt.y+Mt.sy-a.screenY};else if(Fe.on&&a.pointerLight!==!1){if(!de){let Ae=V(t);de={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ae&&getComputedStyle(Ae).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},I.set(t,de)}de.sx=a.screenX+a.bodyX,de.sy=a.screenY,de.hx=a.hx,de.hy=a.hy,de.bodyX=a.bodyX,de.blob=ke?{x:ke.x,y:ke.y,hx:ke.hx,hy:ke.hy}:null;let w=de.press||L.id!==-1&&Le(t,de)&&tt(t);w!==de.press&&(be=!0,w&&(de.x=L.x-a.screenX,de.y=L.y-a.screenY,de.onBlob=xe(de)&&(Math.abs(L.x-de.sx)>de.hx||Math.abs(L.y-de.sy)>de.hy))),de.press=w}let Vt=de?Dn(de,a):null;Vt?S("uLight",Vt[0]/f,Vt[1]/f,Vt[2]/f,Vt[3]):S("uLight",0,0,1,0);let wt=t.button===!0&&st.on?Ke.get(t):void 0,rn=wt?Math.min(Jt,wt.length/Bt):0;S("uNearCount",rn),rn&&S("uNearFade",Math.max(.01,st.lightFade));for(let w=0;w<rn;w++){let Ae=Pn[w];for(let Ce=0;Ce<Ae.length;Ce++){let Ie=w*Bt+Ce*4;S(Ae[Ce],wt[Ie],wt[Ie+1],wt[Ie+2],wt[Ie+3])}S(Ro[w],wt[w*Bt+Bt-2],wt[w*Bt+Bt-1])}if(H&&E.sent.length===He.length&&He.every((w,Ae)=>w===E.sent[Ae]))return;E.sent=He.slice(),(n.width<z||n.height<U)&&(n.width=Math.max(n.width,z),n.height=Math.max(n.height,U)),e.viewport(0,0,z,U),e.activeTexture(e.TEXTURE0),A&&ce?A.held=k(A.back,ce.back.canvas,!0,Ee):e.bindTexture(e.TEXTURE_2D,A?.back.tex??je.back),e.activeTexture(e.TEXTURE1),A&&ce?.front&&ve?k(A.front,ce.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,ve&&A?.front.tex||je.front),$&&Je?([$.pic,$.was]=[$.was,$.pic],e.activeTexture(e.TEXTURE5),k($.next,re.canvas,!0)):$&&(e.activeTexture($.since?e.TEXTURE5:e.TEXTURE2),k($.since?$.next:$.pic,re.canvas,!0)),yt?.since&&(Wt>=1?te(yt):Be(yt,Wt,z,U)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,yt?.pic.tex||je.back),mt();let Kn=N&&!ke?.material?Math.max(0,N.blur??0)*Math.min(1,Math.max(.05,Ye.frostEdge??1))*D:0,ct=Kn>=xt.sigma&&4*a.hx*a.hy*D*D>=xt.area?Math.min(xt.most,Math.floor(Kn/xt.texel)):0,Jn=ct>=2?Math.ceil(z/ct)+1:0,Qn=ct>=2?Math.ceil(U/ct)+1:0;if(ct>=2&&Ot(Jn,Qn)){let w=1/(ct*ie.w),Ae=1/(ct*ie.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,je.front),e.bindFramebuffer(e.FRAMEBUFFER,ie.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Jn,Qn),e.uniform4f(Pe,1,ct,w,Ae),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,z,U),e.bindTexture(e.TEXTURE_2D,ie.tex),e.uniform4f(Pe,2,ct,w,Ae),Gt=2}else Gt&&(e.uniform4f(Pe,0,1,0,0),Gt=0);let Ge=Do(a,D,z,U,rn,!!ut?.halo);Ge&&(e.enable(e.SCISSOR_TEST),e.scissor(Ge.x,U-Ge.y-Ge.h,Ge.w,Ge.h)),e.drawArrays(e.TRIANGLES,0,3),t.ctx.clearRect(0,0,z,U),Ge?(e.disable(e.SCISSOR_TEST),t.ctx.drawImage(n,Ge.x,n.height-U+Ge.y,Ge.w,Ge.h,Ge.x,Ge.y,Ge.w,Ge.h)):t.ctx.drawImage(n,0,n.height-U,z,U,0,0,z,U),t.drawn?.()},Xt=new Set,Gn=t=>{let o=!1;for(let r of[...Xt])r(t)?o=!0:Xt.delete(r);return o},Zt=!1,en=0,On=t=>{let o=en?Math.min((t-en)/1e3,.03333333333333333):.016666666666666666;en=t,Zt=Gn(o),Zt?requestAnimationFrame(On):en=0},In=()=>{Zt||!Xt.size||(Zt=!0,requestAnimationFrame(On))},tn=0,nn=0,Po=t=>{if(tn=0,kt)return;let o=nn?Math.min((t-nn)/1e3,1/30):1/60;nn=t;let r=zt.matches,i=T.active&&!r?1:0,m=T.mix;T.mix+=(i-T.mix)*Math.min(1,o*6),Math.abs(T.mix-i)<.002&&(T.mix=i);let c=T.moved||T.mix!==m;T.moved=!1;let a=T.mix!==i;_e=ht||a,Gn(o)&&(a=_e=!0);let E=st.on;if(!E&&Ke.size){for(let f of Ke.keys())f.near=void 0,f.dirty=!0;Ke.clear()}let B=[],D=!1,z=!1,U=Qt;Qt=!1;for(let f of ze){let N=f.step(o,r),H=To(f,o,r),A=N||H,ce=Ue(f,o,r),ve=pt(f,o,r),ue=ce||ve;(A||ue)&&(a=_e=!0);let Ee=E&&f.button===!0;Ee&&f.visible!==fn.has(f)&&(U=!0);let Te=he.delete(f);if(!f.visible)continue;let Re=f.repaint===!0;if(f.around==="changed"){let ge=Q.get(f);ge&&D?z=!0:(f.around=void 0,ge&&(D=Te=ge.due=!0))}if(A||ue||f.dirty||Re||c||Te){let ge=!(A||ue||f.dirty||Re||c),$=f.dirty;f.dirty=!1,f.repaint=!1;let Je=!(A||ue||$||Re);Ee?B.push({v:f,refresh:$,repaint:A||$||Re,kept:ge,lightOnly:Je}):gn(f,$,A||$||Re,void 0,ge,Je)}}if(E&&(B.length||U)){let f=new Map;for(let A of B)f.set(A.v,A.v.lens(A.refresh));let{changed:N,regrouped:H}=Lo(f);for(let A of B)gn(A.v,A.refresh,A.repaint||H.has(A.v),f.get(A.v),A.kept,A.lightOnly&&!N.has(A.v)&&!H.has(A.v));for(let A of N)A.visible&&!B.some(ce=>ce.v===A)&&gn(A,!1,H.has(A),f.get(A))}if(be&&(a=!0),be=!1,a)for(let f of ee)f.busy=!0;if(ee.length=0,ht=a,a)fe();else{tn||(nn=0);let f=!1;for(let[N,H]of Q)H.busy&&(H.busy=!1,H.due=!0,H.at=0,N.repaint=!0,f=!0);f&&fe()}(he.size||z)&&fe()},fe=()=>{!tn&&!kt&&(tn=requestAnimationFrame(Po))},on=()=>{for(let t of ze)t.dirty=!0;fe()},zn=120,Xe={at:0,timer:0,boxes:new Set,beside:new Set},Un=()=>{let t=zn-(performance.now()-Xe.at);if(t>1){Xe.timer=window.setTimeout(Un,t);return}Xe.timer=0,Xe.boxes.clear();let o=!1;for(let r of Xe.beside)ze.has(r)&&(r.around="changed",o=!0);Xe.beside.clear(),o&&fe()};window.addEventListener("scroll",t=>{let o=t.target instanceof Element?t.target:null;if(!(!o||!Q.size)){if(!Xe.boxes.has(o)){Xe.boxes.add(o);let r;for(let[i,m]of Q){if(!i.visible||!m.w||Xe.beside.has(i)||o.contains(i.canvas))continue;r??(r=o.getBoundingClientRect());let c=i.canvas.getBoundingClientRect();r.right>c.left-m.reach&&r.left<c.right+m.reach&&r.bottom>c.top-m.reach&&r.top<c.bottom+m.reach&&(Xe.beside.add(i),i.around="moving")}}Xe.at=t.timeStamp,Xe.timer||(Xe.timer=window.setTimeout(Un,zn))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{t.pointerType==="mouse"&&(T.x=t.clientX,T.y=t.clientY,T.active=!0,T.moved=!0,fe())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{T.active=!1,T.moved=!0,fe()}),window.addEventListener("pointerdown",t=>{if(!me.on||t.button!==0||zt.matches||!(t.target instanceof Node)||kn.has(t))return;let o=null,r=null;for(let c of ze){let a=V(c);if(!(c.pull!==!0||!a||!a.contains(t.target)||a.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Se.get(c)?.by)return;(!r||r.contains(a))&&(o=c,r=a)}}if(!o||!r)return;let i=bt(o);if(!i.moved){let c=getComputedStyle(r).translate;i.own=!c||c==="none"?null:c.split(" ")}let m=Ln(r,i);i.by={id:t.pointerId,x:t.clientX,y:t.clientY,nowX:t.clientX,nowY:t.clientY,cx:m.x,cy:m.y,lastX:m.x,lastY:m.y,size:Math.max(r.offsetWidth,r.offsetHeight)},i.driftX=i.driftY=0,o.held=!0,fe()},{passive:!0,capture:!0}),window.addEventListener("pointermove",t=>{for(let o of Se.values())o.by?.id===t.pointerId&&(o.by.nowX=t.clientX,o.by.nowY=t.clientY,fe())},{passive:!0,capture:!0});let Xn=t=>{for(let[o,r]of Se)r.by?.id===t.pointerId&&(An(o,r),fe())};window.addEventListener("pointerup",Xn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Xn,{passive:!0,capture:!0});let pn=()=>{T.moved=!0,fe()};window.addEventListener("pointermove",t=>{!Fe.on||t.pointerId!==L.id||(L.x=t.clientX,L.y=t.clientY,L.over=t.target,pn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{!Fe.on||t.button!==0||kn.has(t)||(L.x=t.clientX,L.y=t.clientY,L.over=t.target,L.id=t.pointerId,pn())},{passive:!0,capture:!0});let Wn=t=>{if(t.pointerId===L.id){L.id=-1;for(let o of I.values())o.press=!1;pn()}};window.addEventListener("pointerup",Wn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Wn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",t=>{if(t.button!==0||kn.has(t)||!(t.target instanceof Node))return;let o=t.target instanceof Element?t.target.closest(Ve):null,r=o&&!o.matches('[data-disabled], [aria-disabled="true"]')?o:null,i=null,m=null;for(let a of ze){let E=V(a);!E||E.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(a.button===!0?!(a.pressArea??E).contains(t.target):!r||a.choices===!1||!a.visible||!E.contains(r))||(!m||m.contains(E))&&(i=a,m=E)}let c=i&&$e(i,t.clientX,t.clientY,i.button===!0?void 0:r??void 0);c&&(c.by=t.pointerId)},{passive:!0,capture:!0});let _n=t=>{for(let o of Me.values())o.by===t.pointerId&&(o.by=-1,fe())};window.addEventListener("pointerup",_n,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_n,{passive:!0,capture:!0});let Hn=t=>{if(t.key!==" "&&t.key!=="Enter")return;let o=t.type==="keydown";if(o&&t.repeat)return;if(!o){for(let E of Me.values())E.key=!1;return fe()}let r=document.activeElement;if(!r)return;let i=r.closest(Ve),m=i&&!i.matches('[data-disabled], [aria-disabled="true"]')?i:null,c=null,a=null;for(let E of ze){let B=V(E);if(!(!B||B.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(E.button===!0){if(!r.contains(E.canvas))continue;let D=$e(E);D&&(D.key=!0)}else m&&E.choices!==!1&&E.visible&&B.contains(m)&&(!a||a.contains(B))&&(c=E,a=B)}if(c&&m){let E=m.getBoundingClientRect(),B=$e(c,E.left+E.width/2,E.top+E.height/2,m);B&&(B.key=!0)}fe()};window.addEventListener("keydown",Hn,!0),window.addEventListener("keyup",Hn,!0),window.addEventListener("focusout",()=>{for(let t of Me.values())t.key=!1;fe()},!0);let Vn=t=>{if(t.key!==" "&&t.key!=="Enter")return;let o=t.type==="keydown";if(o&&(!Fe.on||t.repeat))return;let r=document.activeElement;for(let[i,m]of I){let c=o&&!m.free&&!!r&&r.contains(i.canvas);c&&!m.key&&!m.press&&(m.x=m.bodyX,m.y=0),m.key=c}fe()};return window.addEventListener("keydown",Vn,!0),window.addEventListener("keyup",Vn,!0),window.addEventListener("focusout",()=>{for(let t of I.values())t.key=!1;fe()},!0),new MutationObserver(on).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(on).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",on),window.addEventListener("resize",on,{passive:!0}),n.addEventListener("webglcontextlost",()=>{kt=!0;for(let t of ze)t.lost(),t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height);for(let[t,o]of Se){let r=V(t);t.held=!1,r&&o.moved&&(r.style.translate=""),r&&o.scaled&&(r.style.scale="")}Se.clear(),In(),cn=void 0}),{add:t=>{ze.add(t),Qt=!0,fe()},remove:t=>{ze.delete(t),I.delete(t),Me.delete(t),t.button===!0&&(Qt=!0,fe()),Ke.delete(t),fn.delete(t),t.near=void 0;let o=Se.get(t);if(o){Se.delete(t),t.held=!1;let m=V(t);m&&o.moved&&(m.style.translate=""),m&&o.scaled&&(m.style.scale="")}let r=Q.get(t);r&&(Q.delete(t),he.delete(t),clearTimeout(r.timer),e.deleteTexture(r.pic.tex),e.deleteTexture(r.was.tex),e.deleteTexture(r.next.tex));let i=P.get(t);i&&(P.delete(t),e.deleteTexture(i.back.tex),e.deleteTexture(i.front.tex))},wake:fe,light:(t,o)=>{t.button===!0||o?.press?$e(t,void 0,void 0,void 0,o?.on,o?.press===!0&&t.button!==!0,o?.brief):$e(t,void 0,void 0,o?.on??V(t)??void 0,void 0,!1,o?.brief)},lit:t=>(Me.get(t)?.glow.x??0)>.004||(I.get(t)?.glow.x??0)>.004,drive:t=>(Xt.add(t),kt?In():fe(),()=>{Xt.delete(t)}),resolveColor:O}}var cn;function vo(){return typeof window>"u"?null:(cn===void 0&&(cn=da()),cn)}var Bn=80,dn=Bn*1.35/120,ha=.12,fa=.35,ma=100,ga=80;function yo(n,e,u){let s=getComputedStyle(n).borderTopLeftRadius;return s.endsWith("%")?Math.min(e,u)*parseFloat(s)/100:parseFloat(s)||0}var Mo=new WeakMap;function So(n,e,u,s,l,h,R,p){let v=Mo.get(e);v||Mo.set(e,v=new Map);let b=v.get(u);if(!b){let d=e.cloneNode(!0);d.removeAttribute("class"),d.setAttribute("xmlns","http://www.w3.org/2000/svg"),d.setAttribute("width",String(h)),d.setAttribute("height",String(R)),d.style.color=u,b=new Image,b.onload=p,b.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(d))}`,v.set(u,b)}b.complete&&b.naturalWidth&&n.drawImage(b,s,l,h,R)}var Eo=n=>!!n&&n!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(n)&&!/\/\s*0\)$/.test(n);function pa(n,e,u,s,l,h){let R=u.getBoundingClientRect(),p;try{p=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let v=b=>{if(b instanceof HTMLCanvasElement||b.hasAttribute("data-glass-highlight"))return;let d=getComputedStyle(b);if(d.display==="none"||d.visibility==="hidden")return;let g=b.getBoundingClientRect(),k=g.left-R.left,C=g.top-R.top;if(b instanceof SVGSVGElement){if(g.width<1||g.height<1)return;So(n,b,l(d.color),k,C,g.width,g.height,h),So(e,b,s,k,C,g.width,g.height,h);return}if(d.display!=="contents"&&g.width>1&&g.height>1){let F=Math.min(parseFloat(d.borderTopLeftRadius)||0,g.width/2,g.height/2);Eo(d.backgroundColor)&&(n.beginPath(),n.roundRect(k,C,g.width,g.height,F),n.fillStyle=d.backgroundColor,n.fill());let G=parseFloat(d.borderTopWidth)||0;G>0&&d.borderTopStyle!=="none"&&Eo(d.borderTopColor)&&(n.beginPath(),n.roundRect(k+G/2,C+G/2,g.width-G,g.height-G,Math.max(0,F-G/2)),n.lineWidth=G,n.strokeStyle=d.borderTopColor,n.stroke())}for(let F of b.childNodes)if(F instanceof Element)v(F);else if(F.nodeType===Node.TEXT_NODE&&F.textContent?.trim()){let G=document.createRange();G.selectNodeContents(F);let X=G.getBoundingClientRect();if(X.width<1)continue;let q=F.textContent.trim(),_=d.textTransform==="uppercase"?q.toLocaleUpperCase(p):d.textTransform==="lowercase"?q.toLocaleLowerCase(p):q;for(let[x,M]of[[n,l(d.color)],[e,s]]){x.font=`${d.fontStyle} ${d.fontWeight} ${d.fontSize} ${d.fontFamily}`,x.letterSpacing=d.letterSpacing==="normal"?"0px":d.letterSpacing,x.textAlign="left",x.textBaseline="alphabetic";let j=x.measureText(_);x.fillStyle=M,x.fillText(_,X.left-R.left,X.top-R.top+(X.height-j.fontBoundingBoxAscent-j.fontBoundingBoxDescent)/2+j.fontBoundingBoxAscent)}}};v(u)}function ba(n){let e="horizontal",s=n?.parentElement,l=n?.getContext("2d"),h=vo();if(!n||!s||!l||!h)return;let R=window.matchMedia("(prefers-reduced-motion: reduce)"),p=null,v=!1,b=!1,d=!1,g=-1,k=!1,C=null,F=null,G=!1,X=!1,q=0,_=0,x=null,M=[0,0,0],j=[0,0,0],P=0,re=0,ee=[1,1,1],Q="white",se=[1,1,1],he=y=>{let[O,T,L]=y.map(I=>I<=.04045?I/12.92:((I+.055)/1.055)**2.4);return .2126*O+.7152*T+.0722*L},ne=y=>{let O=h.resolveColor(y),T=he([0,1,2].map(I=>Oe(se[I],O[I],O[3]))),L=he(se);return(Math.max(T,L)+.05)/(Math.min(T,L)+.05)},le=y=>ne(Q)>=ne(y)?Q:y,ae={x:0,v:0},J={x:0,v:0},Y={x:0,v:0},we={x:0,v:0},oe={x:0,v:0},K={x:0,v:0},te={x:1,v:0},Be=y=>{ae.x=y.x,J.x=y.y,Y.x=y.w,we.x=y.h,oe.x=y.r??Math.min(y.w,y.h)/2,ae.v=J.v=Y.v=we.v=oe.v=0},De=()=>[...s.querySelectorAll(".mai-chip-btn")].map(y=>{let O=s.getBoundingClientRect(),T=y.getBoundingClientRect();return{el:y,x:T.left-O.left+T.width/2,y:T.top-O.top+T.height/2,w:T.width,h:T.height}}),qe=y=>y.length>=2&&Math.min(...y.map(O=>O.x+O.w/2))>Math.max(...y.map(O=>O.x-O.w/2))&&Math.max(...y.map(O=>O.y))-Math.min(...y.map(O=>O.y))>.5,_e=()=>{if(e==="vertical"||e==="horizontal")b=e==="vertical";else{let y=s.getAttribute("aria-orientation")??s.getAttribute("data-orientation");b=y==="vertical"||y==="horizontal"?y==="vertical":qe(De())}s.style.touchAction=s.parentElement.clientWidth<s.offsetWidth?"auto":"pan-y"},ht=(y,O,T,L,I)=>{if(b){let V=T.map(xe=>xe.y);return{x:L.x,y:W(O,Math.min(...V),Math.max(...V)),w:L.w,h:L.h,r:I}}let be=T.map(V=>V.x);return{x:W(y,Math.min(...be),Math.max(...be)),y:L.y,w:L.w,h:L.h,r:I}},je=(y,O,T=De())=>{let L=b&&qe(T),I=null,be=1/0;for(let V of T){let xe=b?Math.abs(V.y-O)+(L?0:Math.max(0,Math.abs(V.x-y)-V.w/2)*4):Math.abs(V.x-y)+Math.abs(V.y-O)*4;xe<be&&(be=xe,I=V)}return I},et=()=>{v=!1,K.x=K.v=0,G=X=!1,te.x=1,te.v=0,x?.cancel(),x=null,p&&Be(p),delete s.dataset.glassMoving,delete s.dataset.glassTraveling,Pe.dirty=!0,setTimeout(()=>{let y=s.querySelector("[data-glass-highlight]")?.parentElement;!v&&y&&(Q=getComputedStyle(y).color)},400)},Et=!1,xt=()=>{v||!p||(Be(p),v=!0)},Pe={canvas:n,ctx:l,dirty:!1,visible:!1,step:(y,O)=>{if(!v||!p)return!1;if(O)return et(),!1;let T=p,L=C!==null||F!==null;if(L){let pt=De(),ot=C??ae.x,Se=F??J.x,bt=je(ot,Se,pt);bt&&pt.length&&(T=ht(ot,Se,pt,bt,p.r))}else G&&(T={x:ae.x,y:J.x,w:Y.x,h:we.x,r:p.r});let I=L?jt.drag:jt.slide,be=We(ae,T.x,I,y),V=We(J,T.y,I,y),xe=We(Y,T.w,I,y),Le=We(we,T.h,I,y),tt=T.r!==null&&We(oe,T.r,I,y),Ue=!L&&Math.hypot(ae.x-T.x,J.x-T.y)>(b?p.h:p.w)*.06;Et&&!Ue&&!d&&!G&&!X&&h.light(Pe,{brief:!0}),Et=Ue;let Ve=d||Ue||G;!Ve||X?delete s.dataset.glassTraveling:"glassMoving"in s.dataset&&(s.dataset.glassTraveling="");let Me=We(K,Ve?1:0,jt.press,y),nt=We(te,X?0:1,jt.press,y);if(X&&te.x<.02)return et(),!1;let $e=be||V||xe||Le||Me||tt||nt;return!$e&&!d&&!G&&!h.lit(Pe)&&et(),$e},lens:()=>{if(!v||!p)return null;let y=W(te.x,0,1.15);if(y<.02)return null;let O=W(K.x,-.12,1.15),T=W(K.x),L=1-T,I=16,be=Math.max(p.h,we.x),V=Math.round(be*.3+6),xe=Math.round(be*1.1+8),Le=s.getBoundingClientRect(),tt=we.x/Bn*y,Ue=1+fa*O,Ve=Y.x/2*(1+ha*O)*y,Me=we.x/2*Ue*y,nt=Oe(Bn*.42,62*dn,T),$e=p.r===null,pt=$e?999:Math.min(oe.x*Ue*y,Ve,Me);return{left:-I,top:-V,width:s.offsetWidth+2*I,height:s.offsetHeight+V+xe,unit:tt,cx:I+ae.x,cy:V+J.x,hx:Ve,hy:Me,radius:pt,bodyX:0,bevel:$e?nt:Math.min(nt,pt/tt*1.2),band:$e?void 0:nt*.35,shadow:.12*Oe(.55,1,T),shadowSoftness:34*dn*Oe(.6,1,T),shadowOffset:22*dn*Oe(.5,1,T),strength:T,color:M,surface:ee,edgeClear:0,border:j,borderAlpha:P,borderWidth:re,refraction:{paint:(ot,Se)=>{ot.translate(I,V),Se.translate(I,V),pa(ot,Se,s,Q,le,()=>{Pe.dirty=!0,h.wake()})},refract:Oe(6,37,T)*dn*Oe(.06,1,T),magnify:.12*T,dispersion:.12*T,blurCenter:Oe(.35,4,L),blurEdge:Oe(2.2,4,L),frost:L},cursorLight:!0,pointerLight:!0,reflection:{height:be,paint:(ot,Se)=>{go(ot,document.body,{left:Le.left-I,top:Le.top-V,width:s.offsetWidth+2*I,height:s.offsetHeight+V+xe},Se,{skip:bt=>bt===n||bt.hasAttribute("data-glass-skip"),onStale:()=>{Pe.dirty=!0,h.wake()}})}},screenX:Le.left+ae.x,screenY:Le.top+J.x}},drawn:()=>{!v||"glassMoving"in s.dataset||(s.dataset.glassMoving="",s.dataset.glassTraveling="")},lost:()=>{clearTimeout(q),clearTimeout(_),d=!1,g=-1,C=F=null,et()}},Gt=()=>{let y=s.querySelector("[data-glass-highlight]"),O=y?.parentElement;if(!y||!O)return null;let T=s.getBoundingClientRect(),L=O.getBoundingClientRect();if(L.width<2||L.height<2)return null;let I=getComputedStyle(y),be=h.resolveColor(I.borderTopColor);j=[be[0],be[1],be[2]],P=be[3],re=parseFloat(I.borderTopWidth)||0;let V=h.resolveColor(I.backgroundColor);M=[V[0],V[1],V[2]];let xe=h.resolveColor(xo(s.parentElement));ee=[xe[0],xe[1],xe[2]];let Le=h.resolveColor(getComputedStyle(s).backgroundColor);se=[Oe(xe[0],Le[0],Le[3]),Oe(xe[1],Le[1],Le[3]),Oe(xe[2],Le[2],Le[3])];let tt=getComputedStyle(O);v||(Q=tt.color);let Ue=yo(y,L.width,L.height);(tt.overflowX!=="visible"||tt.overflowY!=="visible")&&(Ue=Math.max(Ue,yo(O,L.width,L.height)));let Ve=L.width,Me=L.height;return{x:L.left-T.left+Ve/2,y:L.top-T.top+Me/2,w:Ve,h:Me,r:Ue>=Math.min(Ve,Me)/2-.5?null:Ue}},ie=y=>{let O=Q,T=p,L=Gt();if(!(L&&T&&Math.abs(L.x-T.x)<.5&&Math.abs(L.y-T.y)<.5&&Math.abs(L.w-T.w)<.5&&Math.abs(L.h-T.h)<.5&&L.r===T.r)){if(G&&(G=X=!1,clearTimeout(_),x?.cancel(),x=null),!y||k||!L||!T||!Pe.visible||R.matches){p=L,v&&!d&&et();return}Q=O,xt(),p=L,h.wake()}};ie(!1);let Ot=0,vt=0,Tt=!1,He=y=>y.clientX-s.getBoundingClientRect().left,it=y=>y.clientY-s.getBoundingClientRect().top,ft=()=>{if(q=0,!d||v||!p||!Pe.visible)return;let y=De();if(!y.length)return;let O=C??Ot,T=F??vt,L=je(O,T,y);if(!L)return;Be(ht(O,T,y,L,p.r)),te.x=te.v=0,K.x=1,K.v=0,G=v=!0,C=O,F=T;let I=s.querySelector("[data-glass-highlight]");x=I?.animate([{opacity:getComputedStyle(I).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,h.wake()},S=()=>{_=0,!(!G||d)&&(X=!0,x?.reverse(),h.wake())},Rt=y=>{if(y.pointerId!==g)return;let O=He(y),T=it(y);!Tt&&Math.abs(b?T-vt:O-Ot)<4||(Tt=!0,b?F=T:C=O,q&&(clearTimeout(q),ft()),h.wake())},mt=y=>{if(y.pointerId===g){if(g=-1,removeEventListener("pointermove",Rt),removeEventListener("pointerup",mt),removeEventListener("pointercancel",mt),clearTimeout(q),q=0,d=!1,Tt&&(C!==null||F!==null)&&y.type==="pointerup"){let O=je(C??ae.x,F??J.x);O&&!O.el.querySelector("[data-glass-highlight]")?(O.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),O.el.click()):G=!1}G&&(y.type==="pointercancel"?S():_=window.setTimeout(S,ga)),C=F=null,h.wake()}},It=y=>{if(k=!1,y.button!==0||g!==-1||R.matches||!p||!Pe.visible)return;let O=y.target instanceof Element?y.target.closest(".mai-chip-btn"):null;if(!O)return;clearTimeout(q),clearTimeout(_),X&&et(),_e(),d=!0,g=y.pointerId,Tt=!1,Ot=He(y),vt=it(y),!v&&!O.querySelector("[data-glass-highlight]")&&!O.matches(':disabled, [aria-disabled="true"], [data-disabled]')?q=window.setTimeout(ft,ma):xt(),addEventListener("pointermove",Rt),addEventListener("pointerup",mt),addEventListener("pointercancel",mt),h.wake()},ze=()=>{k=!0},zt=y=>{g!==-1&&y.preventDefault()};s.addEventListener("pointerdown",It),s.addEventListener("keydown",ze,{capture:!0}),s.addEventListener("dragstart",zt);let kt=s.style.touchAction;_e();let Ct=new MutationObserver(()=>_e());Ct.observe(s,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});let gt=new IntersectionObserver(([y])=>{Pe.visible=y.isIntersecting});gt.observe(s);let Kt=new ResizeObserver(()=>{_e(),v||ie(!1)});return Kt.observe(s),h.add(Pe),{sync:ie,dispose(){h.remove(Pe),l.clearRect(0,0,n.width,n.height),gt.disconnect(),Kt.disconnect(),Ct.disconnect(),s.removeEventListener("pointerdown",It),s.removeEventListener("keydown",ze,{capture:!0}),s.removeEventListener("dragstart",zt),removeEventListener("pointermove",Rt),removeEventListener("pointerup",mt),removeEventListener("pointercancel",mt),clearTimeout(q),clearTimeout(_),x?.cancel(),s.style.touchAction=kt,delete s.dataset.glassMoving,delete s.dataset.glassTraveling}}}return Wo(wa);})();
