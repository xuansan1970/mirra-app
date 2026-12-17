import{r as W,j as b,a as rr}from"./vendor-react-CycvGi9z.js";import{B as Gr,S as qr,a as Yr,T as Vr,b as Kr,c as Zr,d as Qr,e as Jr,t as lo,f as ei,g as ti,h as ai,i as ir,j as si,_ as ni,F as oi,k as ri,l as ii,m as li,n as ci,s as ui,o as di,p as hi,I as fi,q as pi}from"./vendor-uisdk-rZThUK3Q.js";const mi=["TopLeft","TopRight","BottomRight","BottomLeft"];function co(t,e,a){const o=t.borderRadius;if(o&&!o.includes("%")&&!o.includes(" ")&&!o.includes("/"))return Math.min(parseFloat(o)||0,e/2,a/2);const s=t.borderTopLeftRadius;return!s.includes("%")&&!s.includes(" ")&&s===t.borderTopRightRadius&&s===t.borderBottomRightRadius&&s===t.borderBottomLeftRadius?Math.min(parseFloat(s)||0,e/2,a/2):mi.map(n=>{const[r="0",i=r]=t[`border${n}Radius`].split(" ");return{x:Math.max(0,rs(r,e)),y:Math.max(0,rs(i,a))}})}const lr=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),gi=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(a=>({x:Math.max(0,a.x-e),y:Math.max(0,a.y-e)})),Rs=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Va(t,e){const a=[];let o=0,s=0;for(let n=0;n<t.length;n++){const r=t[n];r==="("?o++:r===")"?o--:r===e&&o===0&&(a.push(t.slice(s,n)),s=n+1)}return a.push(t.slice(s)),a.map(n=>n.trim()).filter(Boolean)}const rs=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function is(t,e){if(!t)return e/2;const a=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return a?e*Number(a[1])/100+(a[2]==="-"?-1:1)*Number(a[3]):/^-?[\d.]/.test(t)?rs(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function $n(t,e,a){let[o,s,n,r]=Va(t," ");return r?[o==="right"?e-is(s,e):is(s,e),n==="bottom"?a-is(r,a):is(r,a)]:((o==="top"||o==="bottom"||s==="left"||s==="right")&&([o,s]=[s,o]),[is(o,e),is(s,a)])}const uo=new WeakMap;function hs(t,e=""){const a=uo.get(t);if(a&&a.key===e)return a.ok;let o=!1;try{const s=document.createElement("canvas");s.width=s.height=1;const n=s.getContext("2d",{willReadFrequently:!0});n&&(n.drawImage(t,0,0,1,1),n.getImageData(0,0,1,1),o=!0)}catch{}return uo.set(t,{key:e,ok:o}),o}const on=new WeakMap;function Nn(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let a=on.get(t);if(!a){const o=a=new Set;on.set(t,o),t.addEventListener("load",()=>{on.delete(t),o.forEach(s=>s())},{once:!0})}return a.add(e),!1}const xi=t=>{try{const e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Ls=new Map;function cr(t){let e=Ls.get(t);return e||(Ls.size>200&&Ls.clear(),e=new Image,xi(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Ls.set(t,e)),e}function ho(t,e,a,o,s,n,r){const i=r.objectFit;let l=s.w,u=s.h;if(i!=="fill"){const v=Math.min(s.w/a,s.h/o),B=i==="cover"?Math.max(s.w/a,s.h/o):i==="none"?1:i==="scale-down"?Math.min(1,v):v;l=a*B,u=o*B}const[d,f]=$n(r.objectPosition,s.w-l,s.h-u),w=lr(n)||l>s.w+.5||u>s.h+.5;w&&(t.save(),t.beginPath(),t.roundRect(s.x,s.y,s.w,s.h,n),t.clip()),t.drawImage(e,s.x+d,s.y+f,l,u),w&&t.restore()}const fo=new WeakMap;let po=!1;function vi(t,e,a,o,s,n){if(po)return;const r=`${a}|${n}|${Math.round(o.w)}x${Math.round(o.h)}`;let i=fo.get(e);if(!i||i.key!==r){const l=e.cloneNode(!0),u=[e,...e.querySelectorAll("*")],d=[l,...l.querySelectorAll("*")];u.forEach((w,v)=>{const B=getComputedStyle(w),z=d[v];z.removeAttribute("class"),z.style.fill=B.fill,z.style.stroke=B.stroke,z.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(o.w)),l.setAttribute("height",String(o.h)),l.style.color=a;const f=new Image;f.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,i={key:r,image:f},fo.set(e,i)}Nn(i.image,s)&&(hs(i.image)?t.drawImage(i.image,o.x,o.y,o.w,o.h):po=!0)}function mo(t,e){const a=[];for(const o of t){const s=Va(o," "),n=[];for(;s.length&&/^-?[\d.]+(%|px)$/.test(s[s.length-1]);)n.unshift(s.pop());if(!s.length)continue;const r=s.join(" ").replace(/currentcolor/gi,e);n.length||a.push({color:r,at:null,px:!1});for(const i of n)a.push({color:r,at:parseFloat(i),px:i.endsWith("px")})}return a.length>1?a:null}function ur(t,e){var B;const a=/^url\((['"]?)(.*)\1\)$/.exec(t);if(a)return{kind:"url",src:a[2]};const o=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!o)return null;const s=!!o[1],n=Va(o[3],","),r=n[0]??"",i=r.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=i===""&&r!=="";if(o[2]==="linear"){let z=Math.PI,F="",E=l;if(/^to\s/.test(i)){const p=/top/.test(i)?"t":/bottom/.test(i)?"b":"",g=/left/.test(i)?"l":/right/.test(i)?"r":"";p&&g?F=p+g:z={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[p||g]??Math.PI,E=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(i)){const p=parseFloat(i);z=i.endsWith("turn")?p*Math.PI*2:i.endsWith("grad")?p*Math.PI/200:i.endsWith("rad")?p:p*Math.PI/180,E=!0}const L=mo(E?n.slice(1):n,e);return L&&{kind:"linear",repeating:s,stops:L,angle:z,corner:F}}const u=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(i),[d="",f="center"]=u?i.split(/\s*\bat\s+/):[],w=d.match(/-?[\d.]+(px|%)/g)??[],v=mo(u?n.slice(1):n,e);return v&&{kind:"radial",repeating:s,stops:v,circle:/circle/.test(d)||w.length===1,extent:((B=/(closest|farthest)-(side|corner)/.exec(d))==null?void 0:B[0])??"farthest-corner",size:w,at:f}}const Ps=new Map;function bi(t){const e=t.backgroundImage,a=/currentcolor/i.test(e)?`${e}|${t.color}`:e;let o=Ps.get(a);return o||(Ps.size>300&&Ps.clear(),o=Va(e,",").map(s=>ur(s,t.color)),Ps.set(a,o)),o}function go(t){const e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;const a=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return a?`${a[1]} / 0)`:t}function xo(t,e,a,o=1){const s=t.map(d=>d.at===null?null:d.px?d.at/Math.max(e,1e-6):d.at/100);s[0]===null&&(s[0]=0),s[s.length-1]===null&&(s[s.length-1]=1);for(let d=1;d<s.length;d++){if(s[d]===null){let f=d;for(;s[f]===null;)f++;const w=s[d-1],v=Math.max(s[f],w);for(let B=d;B<f;B++)s[B]=w+(v-w)*(B-d+1)/(f-d+1)}s[d]=Math.max(s[d],s[d-1])}let n=[];t.forEach((d,f)=>{const w=s[f],v=t[f-1],B=t[f+1],z=!Rs(d.color),F=z&&!!v&&Rs(v.color),E=z&&!!B&&Rs(B.color);F&&n.push([w,go(v.color)]),E&&n.push([w,go(B.color)]),!F&&!E&&n.push([w,d.color])});let r=n[0][0],i=n[n.length-1][0];const l=i-r;if(a&&l>1e-4){const d=Math.floor(-r/l),f=Math.ceil((o-r)/l)-d;if(f>200)return null;const w=n;n=[];for(let v=d;v<d+f;v++)for(const[B,z]of w)n.push([B+v*l,z]);r+=d*l,i=r+f*l}const u=Math.max(i-r,.02/Math.max(e,1e-6));return{from:r,to:r+u,stops:n.map(([d,f])=>[Math.min(1,Math.max(0,(d-r)/u)),f])}}function dr(t,e,a,o){if(e.kind==="linear"){let B=e.angle;if(e.corner){const S=Math.atan2(o,a);B={tr:S,br:Math.PI-S,bl:Math.PI+S,tl:-S}[e.corner]??S}const z=Math.sin(B),F=Math.cos(B),E=Math.abs(a*z)+Math.abs(o*F),L=xo(e.stops,E,e.repeating);if(!L)return;const p=S=>a/2+z*E*(S-.5),g=S=>o/2-F*E*(S-.5),_=t.createLinearGradient(p(L.from),g(L.from),p(L.to),g(L.to));for(const[S,V]of L.stops)_.addColorStop(S,V);t.fillStyle=_,t.fillRect(0,0,a,o);return}const[s,n]=$n(e.at,a,o),r=[Math.abs(s),Math.abs(a-s)],i=[Math.abs(n),Math.abs(o-n)],l=e.extent.startsWith("closest")?Math.min:Math.max;let u=l(...r),d=l(...i);if(e.size.length?(u=rs(e.size[0],a),d=e.size[1]?rs(e.size[1],o):u):e.circle?u=d=e.extent.endsWith("corner")?Math.hypot(u,d):l(u,d):e.extent.endsWith("corner")&&(u*=Math.SQRT2,d*=Math.SQRT2),u<.01||d<.01)return;const f=xo(e.stops,u,e.repeating,Math.hypot(Math.max(...r)/u,Math.max(...i)/d));if(!f)return;const w=Math.max(0,u*f.from),v=t.createRadialGradient(0,0,w,0,0,Math.max(u*f.to,w+.001));for(const[B,z]of f.stops)v.addColorStop(B,z);t.save(),t.translate(s,n),t.scale(1,d/u),t.fillStyle=v,t.fillRect(-s,-n*u/d,a,o*u/d),t.restore()}function wi(t,e,a,o,s){const n=bi(e),r=Va(e.backgroundSize,","),i=Va(e.backgroundPosition,","),l=Va(e.backgroundRepeat,",");for(let u=n.length-1;u>=0;u--){const d=n[u];if(!d)continue;let f=null,w=a.w,v=a.h;if(d.kind==="url"){if(f=cr(d.src),!Nn(f,s)||!hs(f))continue;w=f.naturalWidth,v=f.naturalHeight}const B=r[u%r.length]??"auto";if(B==="cover"||B==="contain"){const R=(B==="cover"?Math.max:Math.min)(a.w/w,a.h/v);w*=R,v*=R}else{const[R="auto",M="auto"]=Va(B," "),$=w/v;R!=="auto"&&(w=rs(R,a.w)),M!=="auto"&&(v=rs(M,a.h)),f&&R!=="auto"&&M==="auto"&&(v=w/$),f&&R==="auto"&&M!=="auto"&&(w=v*$)}if(!(w>=.5&&v>=.5))continue;const[z,F]=$n(i[u%i.length]??"0% 0%",a.w-w,a.h-v),E=l[u%l.length]??"repeat",[L,p=L]=E.split(" "),g=E!=="repeat-y"&&L!=="no-repeat",_=E!=="repeat-x"&&p!=="no-repeat",S=a.x+z,V=a.y+F,K=g?Math.floor((o.x-S)/w):0,re=g?Math.floor((o.x+o.w-S-.01)/w):0,te=_?Math.floor((o.y-V)/v):0,x=_?Math.floor((o.y+o.h-V-.01)/v):0;if(!((re-K+1)*(x-te+1)>400))try{for(let R=te;R<=x;R++)for(let M=K;M<=re;M++)t.save(),t.translate(S+M*w,V+R*v),f?t.drawImage(f,0,0,w,v):dr(t,d,w,v),t.restore()}catch{t.restore()}}}function yi(t,e,a,o,s,n,r,i){const l=e.textContent??"";let u=l.replace(/\s+/g," ").trim();if(!u)return;i.selectNodeContents(e);const d=[...i.getClientRects()].filter(p=>p.width>.5);if(!d.some(r))return;const f=a.textTransform;f==="uppercase"?u=u.toLocaleUpperCase(n):f==="lowercase"?u=u.toLocaleLowerCase(n):f==="capitalize"&&(u=u.replace(/(^|\s)(\S)/g,(p,g,_)=>g+_.toUpperCase()));const w=a.direction==="rtl";t.font=`${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=a.letterSpacing==="normal"?"0px":a.letterSpacing),t.direction=w?"rtl":"ltr",t.textAlign="left",t.fillStyle=a.color,t.textBaseline="alphabetic";const v=t.measureText("Hgİş"),B=v.fontBoundingBoxAscent,z=v.fontBoundingBoxDescent,F=t.measureText(" ").width,E=u.split(" ");let L=0;d.forEach((p,g)=>{let _="";if(g===d.length-1)_=E.slice(L).join(" ");else for(;L<E.length;){const K=_?`${_} ${E[L]}`:E[L];if(_&&t.measureText(K).width>p.width+1)break;_=K,L++}if(!_||!r(p))return;const S=g===0&&!w&&/^\s/.test(l)&&p.width-t.measureText(_).width>F*.5?F:0,V=p.top-s+(p.height-(B+z))/2+B;t.fillText(_,p.left-o+S,V)})}let Ya;function Mi(t,e,a,o){const s=t.getTransform(),n=s.a,r=s.d,i=Math.max(0,Math.floor(e.x*n+s.e)),l=Math.max(0,Math.floor(e.y*r+s.f)),u=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*n+s.e))-i,d=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*r+s.f))-l;if(u<1||d<1)return;const f=Math.ceil(o*n*3);Ya??(Ya=document.createElement("canvas")),Ya.width=u+2*f,Ya.height=d+2*f;const w=Ya.getContext("2d");w&&(w.imageSmoothingEnabled=!1,w.drawImage(t.canvas,i,l,u,d,f,f,u,d),w.drawImage(Ya,f,f,1,d,0,f,f,d),w.drawImage(Ya,f+u-1,f,1,d,f+u,f,f,d),w.drawImage(Ya,0,f,u+2*f,1,0,0,u+2*f,f),w.drawImage(Ya,0,f+d-1,u+2*f,1,0,f+d,u+2*f,f),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,a),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(i,l,u,d),t.filter=`blur(${o*n}px)`,t.drawImage(Ya,i-f,l-f),t.restore())}function Ei(t,e){const a=t.maskImage||t.webkitMaskImage;if(!a||a==="none"||!a.includes("gradient(")||Va(a,",").length!==1)return null;const o=t.maskSize||"auto",s=t.maskPosition||"0% 0%";if(o!=="auto"&&o!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(s))return null;const r=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(a)?e.w:e.h,i=a.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(u,d,f,w)=>`${r*Number(d)/100+(f==="-"?-1:1)*Number(w)}px`);if(i.includes("calc("))return null;const l=ur(i,t.color);return l&&l.kind!=="url"?l:null}const rn=[];let bs=0;function Si(t,e,a,o){const s=t.getTransform(),n=Math.max(0,Math.floor(e.x*s.a+s.e)),r=Math.max(0,Math.floor(e.y*s.d+s.f)),i=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s.a+s.e))-n,l=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*s.d+s.f))-r;if(i<1||l<1)return;const u=rn[bs]??(rn[bs]=[document.createElement("canvas"),document.createElement("canvas")]),d=u.map(v=>(v.width=i,v.height=l,v.getContext("2d"))),[f,w]=d;if(!f||!w)return void o();f.drawImage(t.canvas,n,r,i,l,0,0,i,l),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),bs++;try{o()}finally{bs--,t.restore()}w.drawImage(t.canvas,n,r,i,l,0,0,i,l);try{for(const[v,B]of[[f,"destination-out"],[w,"destination-in"]])v.globalCompositeOperation=B,v.setTransform(s.a,0,0,s.d,s.e-n+e.x*s.a,s.f-r+e.y*s.d),dr(v,a,e.w,e.h),v.setTransform(1,0,0,1,0,0),v.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(n,r,i,l),t.drawImage(u[0],n,r),t.globalCompositeOperation="lighter",t.drawImage(u[1],n,r),t.restore()}function Ri(t,e){const a=t.position!=="static",o=(a||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return o?[o<0?0:3,o]:[a||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function Ti(t,e){if(!t||t==="none")return null;const a=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(a){const z=new Path2D;return z.addPath(new Path2D(a[1]),new DOMMatrix().translate(e.x,e.y)),z}const o=/^inset\((.*)\)$/s.exec(t);if(!o)return null;const[s,n=""]=o[1].split(/\s+round\s+/),r=(z,F)=>z.endsWith("%")?parseFloat(z)/100*F:parseFloat(z)||0,i=s.trim().split(/\s+/),l=r(i[0],e.h),u=r(i[1]??i[0],e.w),d=r(i[2]??i[0],e.h),f=r(i[3]??i[1]??i[0],e.w),w=Math.max(0,e.w-f-u),v=Math.max(0,e.h-l-d),B=new Path2D;return B.roundRect(e.x+f,e.y+l,w,v,Math.min(n?r(n.trim().split(/\s+/)[0],Math.min(w,v)):0,w/2,v/2)),B}const ki=["Top","Right","Bottom","Left"],ls=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],vo=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1;let ws;function Ci(t){if((ws==null?void 0:ws.of)===t)return ws.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return ws={of:t,is:e},e}function gs(t,e,a){const{origin:o,region:s,pinnedIn:n,skip:r,onStale:i,cacheKey:l=document.documentElement.className,found:u}=a,d=o.left,f=o.top,w=[],v=p=>!s||p.right>s.left&&p.left<s.right&&p.bottom>s.top&&p.top<s.bottom,B=Ci(document.documentElement.lang),z=document.createRange(),F=(p,g,_=!1,S=getComputedStyle(p),V)=>{if(r!=null&&r(p))return;const K=S.display;if(K==="none"||S.visibility==="hidden")return;const re=g*Number(S.opacity);if(re<.01)return;const te=_||p===e?"":S.position;if(te==="fixed"||te==="sticky"){w.push({element:p,opacity:g}),u==null||u.pinned.push(p);return}const x=()=>{const C=/flex|grid/.test(K),X=[];if(S.contentVisibility==="hidden")return;const A=p instanceof HTMLDetailsElement&&!p.open?p.querySelector(":scope > summary"):void 0;for(const D of p.childNodes){if(A!==void 0&&D!==A)continue;if(!(D instanceof Element)){X.push({node:D,childStyle:null,layer:1,z:0});continue}const I=getComputedStyle(D);let U;const ke=I.position;if(ke!=="fixed"&&ke!=="sticky"&&I.display!=="contents"&&(U=D.getBoundingClientRect(),vo(U)||!v(U)))continue;const[G,Q]=Ri(I,C);X.push({node:D,childStyle:I,layer:G,z:Q,rect:U})}X.sort((D,I)=>D.layer-I.layer||D.z-I.z);for(const{node:D,childStyle:I,rect:U}of X)I?F(D,re,!1,I,U):D.nodeType===Node.TEXT_NODE&&(t.globalAlpha=re,yi(t,D,S,d,f,B,v,z))};if(K==="contents"){x();return}const R=V??p.getBoundingClientRect();if(vo(R)||!v(R))return;if(u){if(_)u.touched=!0;else if(!u.loose){const C=p.style;u.loose=S.animationName!=="none"||S.backgroundImage!=="none"&&S.backgroundAttachment.includes("fixed")||!!C&&!!(C.transform||C.translate||C.rotate||C.scale)}}const M={x:R.left-d,y:R.top-f,w:R.width,h:R.height},$=Ti(S.clipPath,M);$&&(t.save(),t.clip($));try{const C=Ei(S,M);C?Si(t,M,C,()=>L(p,S,R,M,re,x,K==="inline")):L(p,S,R,M,re,x,K==="inline")}finally{$&&t.restore()}},E=(p,g,_)=>{const S=p.backgroundClip!=="text",V=S?p.backgroundColor:"";if(S&&Rs(V)&&(t.beginPath(),t.roundRect(g.x,g.y,g.w,g.h,_()),t.fillStyle=V,t.fill()),S&&p.backgroundImage!=="none"){const K={...g};s&&(K.x=Math.max(g.x,s.left-d),K.y=Math.max(g.y,s.top-f),K.w=Math.min(g.x+g.w,s.right-d)-K.x,K.h=Math.min(g.y+g.h,s.bottom-f)-K.y);const re=p.backgroundAttachment.includes("fixed")?{x:-d,y:-f,w:innerWidth,h:innerHeight}:g;t.save(),t.beginPath(),t.roundRect(g.x,g.y,g.w,g.h,_()),t.clip(),wi(t,p,re,K,i),t.restore()}if(p.borderWidth!=="0px"){const K=ki.map(X=>({width:parseFloat(p[`border${X}Width`])||0,line:p[`border${X}Style`],color:p[`border${X}Color`]})),[re,te,x,R]=K.map(X=>X.width),M=K.every(X=>X.width===re&&X.line===K[0].line&&X.color===K[0].color),$=[[g.x,g.y],[g.x+g.w,g.y],[g.x+g.w,g.y+g.h],[g.x,g.y+g.h]],C=[[g.x+R,g.y+re],[g.x+g.w-te,g.y+re],[g.x+g.w-te,g.y+g.h-x],[g.x+R,g.y+g.h-x]];K.forEach(({width:X,line:A,color:D},I)=>{if(!(!(X>0)||A==="none"||!Rs(D)||M&&I>0)){if(t.save(),t.beginPath(),M)t.roundRect(g.x+X/2,g.y+X/2,g.w-X,g.h-X,gi(_(),X/2));else{const[U,ke,G,Q]=[$[I],$[(I+1)%4],C[(I+1)%4],C[I]];lr(_())&&(t.roundRect(g.x,g.y,g.w,g.h,_()),t.clip(),t.beginPath());for(const[Ge,ce]of[ls(U,Q),ls(ke,G),ls(G,ke),ls(Q,U)])t.lineTo(Ge,ce);t.clip(),t.beginPath();const Be=[(U[0]+Q[0])/2,(U[1]+Q[1])/2],Le=[(ke[0]+G[0])/2,(ke[1]+G[1])/2];t.moveTo(...ls(Be,Le)),t.lineTo(...ls(Le,Be))}t.lineWidth=X,t.strokeStyle=D,t.setLineDash(A==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},L=(p,g,_,S,V,K,re)=>{let te;const x=()=>te??(te=co(g,_.width,_.height)),R=/blur\(([\d.]+)px\)/.exec(g.backdropFilter);R&&Mi(t,S,x(),Number(R[1])),t.globalAlpha=V;const M=re?p.getClientRects():void 0;if(M&&M.length>1){const C=(g.boxDecorationBreak||g.getPropertyValue("-webkit-box-decoration-break"))==="clone",X=g.direction==="rtl";let A=0;for(const I of M)A+=I.width;let D=0;for(const I of M){const U={x:I.left-d,y:I.top-f,w:I.width,h:I.height};t.save(),t.beginPath(),t.rect(U.x,U.y,U.w,U.h),t.clip(),C||(U.x-=X?A-D-I.width:D,U.w=A),D+=I.width;let ke;E(g,U,()=>ke??(ke=co(g,U.w,U.h))),t.restore()}}else E(g,S,x);if(p instanceof SVGSVGElement){vi(t,p,g.color,S,i,l);return}if(p instanceof HTMLCanvasElement){p.width&&p.height&&hs(p)&&t.drawImage(p,S.x,S.y,S.w,S.h);return}if(p instanceof HTMLImageElement){const C=p.currentSrc||p.src;if(!C)return;const X=p.complete&&p.naturalWidth&&hs(p,C)?p:cr(C);Nn(X,i)&&hs(X,C)&&ho(t,X,X.naturalWidth,X.naturalHeight,S,x(),g);return}if(p instanceof HTMLVideoElement){p.readyState>=2&&p.videoWidth&&hs(p,p.currentSrc)&&ho(t,p,p.videoWidth,p.videoHeight,S,x(),g);return}const $=p!==e&&g.overflow!=="visible"&&p!==document.body&&p!==document.documentElement;$&&(t.save(),t.beginPath(),t.roundRect(S.x,S.y,S.w,S.h,x()),t.clip()),K(),$&&t.restore()};F(e,1);for(let p=0;p<w.length;p++){if(n){const g=w[p].element.getBoundingClientRect();if(!(g.right>n.left&&g.left<n.right&&g.bottom>n.top&&g.top<n.bottom))continue}F(w[p].element,w[p].opacity,!0)}t.globalAlpha=1}function Dn(t,e,a,o,s){gs(t,e,{...s,origin:a,region:{left:a.left-o,top:a.top-o,right:a.left+a.width+o,bottom:a.top+a.height+o}})}function ft(t,e,{omega:a,zeta:o},s){const n=t.x-e;if(o>.9995){const l=t.v+a*n,u=Math.exp(-a*s);t.x=e+(n+l*s)*u,t.v=(t.v-a*l*s)*u}else{const l=a*Math.sqrt(1-o*o),u=(t.v+o*a*n)/l,d=Math.exp(-o*a*s),f=Math.cos(l*s),w=Math.sin(l*s),v=(n*f+u*w)*d;t.x=e+v,t.v=d*l*(u*f-n*w)-o*a*v}const r=Math.max(1,Math.abs(e)),i=Math.abs(t.x-e)<5e-4*r&&Math.abs(t.v)<.005*r;return i&&(t.x=e,t.v=0),!i}const Ts={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},lt={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Cn={...Ts,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Ai={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10};({...Ts});({...Cn});const qt={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Kt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},_t={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Za={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function hr(t){return Math.min(Math.max(Za.reach*t,Za.reachMin),Math.max(Za.reachMin,Za.reachMax))}const Ua={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Xs=new WeakSet,fr=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function bo(t,e,a=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*a/e+1)):0}const Ze=(t,e,a)=>t+(e-t)*a,ne=(t,e=0,a=1)=>Math.max(e,Math.min(a,t)),Fa=(t,e,a)=>{const o=ne((a-t)/(e-t));return o*o*(3-2*o)},ss=(t,e,a)=>[Ze(t[0],e[0],a),Ze(t[1],e[1],a),Ze(t[2],e[2],a)],Fi=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,Li=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function xs(t){for(let e=t;e;e=e.parentElement){const a=getComputedStyle(e).backgroundColor;if(Li(a))return a}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}const Ss=120,wo=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Pi=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Bi=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,_i=`#version 300 es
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
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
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
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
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
`;function $i(){const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;const a=(c,h)=>{const y=e.createShader(c);return y?(e.shaderSource(y,h),e.compileShader(y),y):null},o=a(e.VERTEX_SHADER,Pi),s=a(e.FRAGMENT_SHADER,_i),n=e.createProgram();if(!o||!s||!n)return null;if(e.attachShader(n,o),e.attachShader(n,s),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS)){for(const c of[o,s])e.getShaderParameter(c,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(c));return null}e.useProgram(n),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const r=e.getAttribLocation(n,"a");e.enableVertexAttribArray(r),e.vertexAttribPointer(r,2,e.FLOAT,!1,0,0);const i=()=>{const c=document.createElement("canvas");return{canvas:c,ctx:c.getContext("2d")}},l=c=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,c?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},u=c=>{const h=e.createTexture();return e.bindTexture(e.TEXTURE_2D,h),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),l(c),c&&e.generateMipmap(e.TEXTURE_2D),h},d=i(),f=(c,h,y,T)=>c.tex&&c.w===h&&c.h===y?(e.bindTexture(e.TEXTURE_2D,c.tex),!1):(c.tex&&e.deleteTexture(c.tex),c.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,c.tex),l(T),e.texStorage2D(e.TEXTURE_2D,T?Math.floor(Math.log2(Math.max(h,y)))+1:1,e.RGBA8,h,y),c.w=h,c.h=y,!0),w=(c,h,y,T)=>{const q=h.width,P=h.height;if(f(c,q,P,y)&&(T=null),T&&d.ctx){const m=Math.min(q,Math.max(d.canvas.width,T.w)),k=Math.min(P,Math.max(d.canvas.height,T.h));(d.canvas.width!==m||d.canvas.height!==k)&&(d.canvas.width=m,d.canvas.height=k),T={x:Math.min(T.x,q-m),y:Math.min(T.y,P-k),w:m,h:k};const he=d.ctx;he.globalCompositeOperation="copy",he.imageSmoothingEnabled=!1,he.drawImage(h,T.x,T.y,T.w,T.h,0,0,T.w,T.h),e.texSubImage2D(e.TEXTURE_2D,0,T.x,P-T.y-T.h,e.RGBA,e.UNSIGNED_BYTE,d.canvas)}else T=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,h);return y&&e.generateMipmap(e.TEXTURE_2D),T??null},v=i(),B=i();if(!v.ctx||!B.ctx)return null;const z=12,F=new Map;let E=0;const L=(c,h)=>{const y=i();return y.canvas.width=c,y.canvas.height=h,y},p=(c,h,y,T)=>{const q=`${c}x${h}|${y}x${T}`;let P=F.get(q);if(!P){if(F.size>=z){let m="",k=1/0;for(const[N,ee]of F)ee.used<k&&([m,k]=[N,ee.used]);const he=F.get(m);for(const N of he?[he.back,he.front]:[])N&&(N.canvas.width=N.canvas.height=0);F.delete(m)}F.set(q,P={back:L(c,h),front:null,used:0})}return y&&!P.front&&(P.front=L(y,T)),P.used=++E,P},g={most:2},_=(c,h)=>{var q,P;const y=c.refraction;if(!y||(q=c.blob)!=null&&q.material||ne(y.blurMix??1)<1)return 0;const T=Math.max(0,y.blur??0)*Math.min(1,Math.max(.05,((P=c.tune)==null?void 0:P.frostEdge)??1))*h;return T>0?ne(Math.floor(Math.log2(T*.8)-.5),0,g.most):0},S=new Map,V=i();if(!V.ctx)return null;const K=[],re=new Map,te=.5,x=new Set,R=.25,M=2,$=document.createElement("canvas"),C=$.getContext("2d",{willReadFrequently:!0}),X=c=>{if(!C)return null;const h=Math.max(1,Math.round(c.width*R)),y=Math.max(1,Math.round(c.height*R));return($.width<h||$.height<y)&&($.width=Math.max($.width,h),$.height=Math.max($.height,y)),C.globalCompositeOperation="copy",C.imageSmoothingQuality="high",C.drawImage(c,0,0,c.width,c.height,0,0,h,y),C.getImageData(0,0,h,y).data},A=(c,h)=>{if(c.length!==h.length)return!0;for(let y=0;y<c.length;y++)if(Math.abs(c[y]-h[y])>M)return!0;return!1};let D;const I=()=>{if(D!==void 0)return D;D=null;const c=a(e.FRAGMENT_SHADER,Bi),h=e.createProgram(),y=e.createFramebuffer();return!c||!h||!y||(e.attachShader(h,o),e.attachShader(h,c),e.bindAttribLocation(h,r,"a"),e.linkProgram(h),!e.getProgramParameter(h,e.LINK_STATUS))?null:(e.useProgram(h),e.uniform1i(e.getUniformLocation(h,"uWas"),4),e.uniform1i(e.getUniformLocation(h,"uNext"),5),e.useProgram(n),D={program:h,at:e.getUniformLocation(h,"uMix"),fbo:y,sure:!1})},U=c=>{[c.pic,c.next]=[c.next,c.pic],c.since=0},ke=(c,h,y,T)=>{const q=I();if(!q)return U(c);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,c.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,c.next.tex),e.activeTexture(e.TEXTURE2),f(c.pic,c.w,c.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,q.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,c.pic.tex,0),!q.sure&&(q.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),D=null,U(c);e.viewport(0,0,c.w,c.h),e.useProgram(q.program),e.uniform4f(q.at,c.dx,c.dy,h,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(n),e.viewport(0,0,y,T),e.generateMipmap(e.TEXTURE_2D)},G=400,Q=2e3;let Be=!1,Le=!1;const Ge={back:u(!0),front:u(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Ge.front),e.activeTexture(e.TEXTURE0);const ce=120,oe={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(n,"uBack"),0),e.uniform1i(e.getUniformLocation(n,"uFront"),1),e.uniform1i(e.getUniformLocation(n,"uAround"),2);const le={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(n,"uFrostPic"),3);const Me=e.getUniformLocation(n,"uFrostPass");let Ae=0;const Ee={tex:null,fbo:null,w:0,h:0,broken:!1},ut=(c,h)=>{if(Ee.broken)return!1;if(Ee.tex&&Ee.w>=c&&Ee.h>=h)return!0;const y=Math.max(Ee.w,c),T=Math.max(Ee.h,h);return Ee.tex&&e.deleteTexture(Ee.tex),Ee.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Ee.tex),l(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,y,T),Ee.fbo??(Ee.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,Ee.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ee.tex,0),Ee.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),Ee.w=y,Ee.h=T,!Ee.broken},Z=new Map,xt=c=>(Z.has(c)||Z.set(c,e.getUniformLocation(n,c)),Z.get(c)??null),tt=[],yt=[],vt=[],J=(c,h,y,T,q)=>{yt.push(c),vt.push(y===void 0?1:T===void 0?2:q===void 0?3:4),tt.push(h,y??0,T??0,q??0)},Qe=new Map,ze=()=>{for(let c=0;c<yt.length;c++){const h=c*4,y=tt[h],T=tt[h+1],q=tt[h+2],P=tt[h+3];let m=Qe.get(yt[c]);if(m&&m[0]===y&&m[1]===T&&m[2]===q&&m[3]===P)continue;m?[m[0],m[1],m[2],m[3]]=[y,T,q,P]:Qe.set(yt[c],m=[y,T,q,P]);const k=xt(yt[c]);vt[c]===1?e.uniform1f(k,y):vt[c]===2?e.uniform2f(k,y,T):vt[c]===3?e.uniform3f(k,y,T,q):e.uniform4f(k,y,T,q,P)}},aa=new WeakMap,dt=new Set,at=window.matchMedia("(prefers-reduced-motion: reduce)");let qe=!1;const Mt=document.createElement("canvas");Mt.width=Mt.height=1;const Je=Mt.getContext("2d",{willReadFrequently:!0}),Tt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Y=new Map,ue=c=>{if(!Je)return[1,1,1,1];const h=Tt.test(c)&&!/currentcolor/i.test(c),y=h?Y.get(c):void 0;if(y)return[y[0],y[1],y[2],y[3]];const T=document.createElement("span");T.style.color=c,document.body.appendChild(T);const q=getComputedStyle(T).color;T.remove(),Je.clearRect(0,0,1,1),Je.fillStyle=q,Je.fillRect(0,0,1,1);const[P,m,k,he]=Je.getImageData(0,0,1,1).data;return h&&(Y.size>400&&Y.clear(),Y.set(c,[P/255,m/255,k/255,he/255])),[P/255,m/255,k/255,he/255]},j={x:0,y:0,active:!1,moved:!1,mix:0},ie={x:0,y:0,over:null,id:-1},me=new Map;let Ve=!1;const Re=c=>c.canvas.parentElement,Et=c=>!!c.blob&&Math.abs(ie.x-(c.sx-c.bodyX+c.blob.x))<=c.blob.hx&&Math.abs(ie.y-(c.sy+c.blob.y))<=c.blob.hy,ct=(c,h)=>{if((Math.abs(ie.x-h.sx)>h.hx||Math.abs(ie.y-h.sy)>h.hy)&&!Et(h))return!1;if(h.free)return!0;const y=Re(c);return!!y&&ie.over instanceof Node&&y.contains(ie.over)&&!y.matches(':disabled, [data-disabled], [aria-disabled="true"]')},we=c=>{const h=Re(c);for(const[y,T]of me){const q=Re(y);if(y!==c&&!T.free&&y.visible&&h&&q&&q!==h&&h.contains(q)&&ct(y,T))return!1}return!0},We=(c,h,y)=>{const T=me.get(c);if(!T)return!1;const q=T.press||T.key,P=q?qt.press:0;if(y){const m=T.glow.x!==P;return T.glow.x=P,T.glow.v=0,m}return ft(T.glow,P,q?{omega:2*Math.PI/Math.max(qt.rise,.01),zeta:ne(1-qt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(qt.fade,.01),zeta:1},h)},$e=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",fe=new Map,pe=(c,h=!1)=>{if(h)return{...pe(c),...Ai};if(c<=0)return Ts;if(c>=1)return Cn;const y={...Ts};for(const T of Object.keys(y))y[T]=Ze(Ts[T],Cn[T],c);return y},_e=(c,h,y,T,q,P=!1,m=!1)=>{const k=Re(c);if(!k)return null;let he=fe.get(c);he||fe.set(c,he={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});const N=k.getBoundingClientRect();he.glow.x<.08&&(he.spread.x=he.spread.v=0),he.x=h===void 0?0:ne(h-(N.left+N.width/2),-N.width/2,N.width/2),he.y=y===void 0?0:ne(y-(N.top+N.height/2),-N.height/2,N.height/2),he.choice=!!T,he.halo=P,he.brief=m,he.height=(T??q??k).offsetHeight,he.small=T?0:1-Fa(2,2.4,(q??k).offsetWidth/Math.max(he.height,1));const ee=pe(he.small,he.brief);return he.level=Math.min(Math.max(he.glow.x,0)+(T?ee.select:1),ee.stack),he.hold=ee.hold,ht(),he},be=(c,h,y)=>{const T=fe.get(c);if(!T)return!1;if(y){const N=T.glow.x!==0;return T.glow.x=T.glow.v=T.spread.x=T.spread.v=T.hold=0,N}const q=T.by!==-1||T.key||T.hold>0,P=T.hold>0;T.hold=Math.max(0,T.hold-h);const m=pe(T.small,T.brief),k=ft(T.glow,q?T.level:0,{omega:q?m.riseSpeed:m.fadeSpeed,zeta:1},h),he=ft(T.spread,q||T.glow.x>.004?1:0,{omega:m.spreadSpeed,zeta:1},h);return P||k||he&&T.glow.x>.004},Se=c=>{const h=fe.get(c);if(!h||h.glow.x<=.004)return;const y=pe(h.small,h.brief),T=Math.max(.5,c.grow??1),q=ne(h.spread.x),P=h.choice?y.selectReach+y.selectSpread*q:y.reach+y.spread*q;return{x:h.x/T,y:h.y/T,r:h.height*P,amount:Math.max(0,h.glow.x)*y.amount,blob:1,halo:h.halo?{around:"body",amount:y.halo}:void 0}},Pe=new Map,je=c=>{let h=Pe.get(c);return h||Pe.set(c,h={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),h},Xe=(c,h)=>{const y=c.getBoundingClientRect();return{x:y.left+y.width/2-h.x.x,y:y.top+y.height/2-h.y.x}},Ut=(c,h)=>{h.by=null,c.held=!1},Qt=(c,h,y)=>{const T=Pe.get(c);if(!T&&c.grow===void 0)return!1;const q=Re(c);if(!q)return!1;const P=T??je(c);P.by&&c.pull!==!0&&Ut(c,P);let m=1,k=1,he=!1;if(y)P.x.x=P.x.v=P.y.x=P.y.v=P.driftX=P.driftY=0;else if(P.by||P.x.x!==0||P.y.x!==0||P.x.v!==0||P.y.v!==0||P.driftX!==0||P.driftY!==0){const Te=Math.max(q.offsetWidth,1),Fe=Math.max(q.offsetHeight,1),He=Math.max(Te,Fe),Ne=He<=_t.smallUntil;let De=0,Ie=0;const ye=P.by;if(ye){const Oe=Xe(q,P),Ye=Ne?ye.nowX-ye.x-(Oe.x-ye.cx):ye.nowX-ne(ye.nowX,Oe.x-Te/2,Oe.x+Te/2),Rt=Ne?ye.nowY-ye.y-(Oe.y-ye.cy):ye.nowY-ne(ye.nowY,Oe.y-Fe/2,Oe.y+Fe/2),pa=Ne?_t.smallReach+_t.smallReachPerPx*He:Math.min(_t.reachMax,_t.reach+_t.reachPerPx*He);De=bo(Ye,pa,_t.resistance),Ie=bo(Rt,pa,_t.resistance),h>0&&(P.driftX+=((Oe.x-ye.lastX)/h-P.driftX)*Math.min(1,h*_t.driftIn),P.driftY+=((Oe.y-ye.lastY)/h-P.driftY)*Math.min(1,h*_t.driftIn)),ye.lastX=Oe.x,ye.lastY=Oe.y}else P.driftX=Math.abs(P.driftX)<1?0:P.driftX*Math.exp(-h*_t.driftOut),P.driftY=Math.abs(P.driftY)<1?0:P.driftY*Math.exp(-h*_t.driftOut);const mt=ye?{omega:2*Math.PI/(_t.follow+_t.followPerPx*ye.size),zeta:1}:{omega:2*Math.PI/_t.release,zeta:1-_t.releaseBounce},Ce=ft(P.x,De,mt,h),nt=ft(P.y,Ie,mt,h),gt=Ne?_t.smallStretchMax:_t.stretchMax,et=(Oe,Ye,Rt)=>Math.min(gt,_t.stretch*Math.abs(Oe.x)/Ye+_t.stretchPerSpeed*Math.abs(Oe.v)+_t.stretchPerDrift*Math.abs(Rt)),Ct=et(P.x,Te,P.driftX),Pt=et(P.y,Fe,P.driftY);m=(1+Ct)/Math.sqrt(1+Pt),k=(1+Pt)/Math.sqrt(1+Ct),he=!!ye||Ce||nt||P.driftX!==0||P.driftY!==0}const N=Math.abs(P.x.x)>.01||Math.abs(P.y.x)>.01,ee=`${P.x.x.toFixed(3)}px`,H=`${P.y.x.toFixed(3)}px`,O=N?P.own?`calc(${P.own[0]} + ${ee}) calc(${P.own[1]??"0px"} + ${H})`:`${ee} ${H}`:"",ae=c.grow??1,de=Math.abs(m-1)<1e-4&&Math.abs(k-1)<1e-4,xe=de?ae===1?"":ae.toFixed(4):`${(ae*m).toFixed(5)} ${(ae*k).toFixed(5)}`;(O!==P.moved||xe!==P.scaled)&&(he=!0),O!==P.moved&&(q.style.translate=P.moved=O),xe!==P.scaled&&(q.style.scale=P.scaled=xe);const ve=c.pulled??(c.pulled={x:0,y:0,sx:1,sy:1});return ve.x=N?P.x.x:0,ve.y=N?P.y.x:0,ve.sx=de?1:m,ve.sy=de?1:k,he},Dt=c=>{const h=j.x-c.screenX,y=j.y-c.screenY,T=Math.hypot(h,y),q=c.cursorLight?j.mix:0;return{aim:q>0&&T>.5?Math.round(Math.atan2(y,h)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:q}},da=(c,h)=>{const y=h.pointerLight!==!1?ne(c.glow.x):0;if(y<=0)return null;const T=.2126*h.surface[0]+.7152*h.surface[1]+.0722*h.surface[2],q=c.onBlob&&c.blob?Math.max(c.blob.hx,c.blob.hy):Math.max(h.hx,h.hy),P=ne(qt.size*2*q,qt.sizeMin,Math.max(qt.sizeMin,qt.sizeMax));return[c.x,c.y,P,y*ne(Ze(qt.strengthDark,qt.strength,Fa(.25,.6,T)))]},Ue=4,$t=Array.from({length:Ue},(c,h)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(y=>`${y}[${h}]`)),Nt=Array.from({length:Ue},(c,h)=>`uNearPair[${h}]`),rt=$t[0].length*4+2,kt=c=>{var h;return c.refraction?c.strength*Math.max(0,((h=c.tune)==null?void 0:h.mirror)??1)*ne((1-c.refraction.frost)/.4):0},Ht=c=>{const h=c.reflection?ne(c.reflection.height*lt.reach,lt.reachMin,Math.max(lt.reachMin,lt.reachMax)):0;return{deep:Math.max(.01,lt.depth)*Math.max(1,Math.min(c.hx,c.hy,h||1/0)),reach:kt(c)>0&&c.reflection?h:0,soft:Math.max(0,lt.soft)*h}},St=new Map;let ha=new Set,la=!1;const xa=(c,h)=>{const y=Re(c);if(!y||!h||h.width<2||h.height<2)return null;const T=h.scale&&h.scale>0?h.scale:1,q=Math.max(0,Math.min(h.radius,h.hx-.5,h.hy-.5)),P=h.refraction?(h.band??0)*h.unit:0;return{v:c,m:h,host:y,g:T,sx:h.screenX,sy:h.screenY,x:h.screenX+h.bodyX*T,y:h.screenY,hx:Math.max(h.hx,.5*h.unit)*T,hy:Math.max(h.hy,.5*h.unit)*T,r:q*T,fr:Math.min(Math.max(q,P),Math.max(0,Math.min(h.hx,h.hy)-.5))*T,rest:Ss*h.unit*T,du:h.unit*T}},va=c=>Number.parseInt(getComputedStyle(c).zIndex)||0,Yt=(c,h,y,T,q)=>{const P=1/c.du,m=h.m,k=m.refraction,he=m.border?Math.max(0,m.borderWidth??1):0,N=m.border??m.color;q.push((h.x-c.sx)*P,(h.y-c.sy)*P,h.hx*P,h.hy*P),q.push(h.r*P,h.fr*P,Math.max(y*P,.001),Math.max(m.bevel,2)*h.du*P),q.push(m.color[0],m.color[1],m.color[2],k?ne(k.frost):0),q.push(N[0],N[1],N[2],he>0?ne(m.borderAlpha??1):0),q.push(((k==null?void 0:k.refract)??0)*h.du*P,k?1:0,he*h.g*P,Dt(m).aim),q.push(m.shadow*m.strength,m.shadowSoftness*h.du*P,m.shadowOffset*h.du*P,h.du*P);const ee=Ht(m),H=kt(c.m);q.push(ee.deep*h.g*P,ee.reach*h.g*P,ee.soft*h.g*P,H>0?kt(m)/H:0);const O=m.glow??Se(h.v);O?q.push((h.sx+O.x*h.g-c.sx)*P,(h.sy+O.y*h.g-c.sy)*P,O.r*h.g*P,Math.max(0,O.amount)):q.push(0,0,1,0);const ae=me.get(h.v),de=ae?da(ae,m):null;de?q.push((h.sx+de[0]*h.g-c.sx)*P,(h.sy+de[1]*h.g-c.sy)*P,de[2]*h.g*P,de[3]):q.push(0,0,1,0);const[xe,ve]=[va(c.host),va(h.host)];q.push((xe!==ve?ve>xe:c.host.compareDocumentPosition(h.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,T)},sa=c=>{const h=[],y=new Set;for(const m of dt){if(m.button!==!0||!m.visible)continue;y.add(m);let k=c.get(m);k===void 0&&c.set(m,k=m.lens(!1));const he=xa(m,k);he&&h.push(he)}ha=y;const T=new Set,q=new Set,P=new Set;for(const m of h){const k=[];for(const O of h){if(O===m||m.host.contains(O.host)||O.host.contains(m.host))continue;const ae=hr(Math.min(m.rest,O.rest));if(ae<=0)continue;const de=Math.max(Math.abs(O.x-m.x)-m.hx-O.hx,Math.abs(O.y-m.y)-m.hy-O.hy),xe=ae*(1-Fa(.5,1,de/ae));xe>.05&&k.push({b:O,gap:de,k:xe,join:(1-Fa(ae/4,ae/2,de))*ne(Za.light)})}k.sort((O,ae)=>O.gap-ae.gap);const he=[],N=[];for(const{b:O,k:ae,join:de}of k.slice(0,Ue))Yt(m,O,ae,de,he),N.push(O.host);const ee=St.get(m.v);(((ee==null?void 0:ee.length)??0)!==he.length||he.some((O,ae)=>O!==ee[ae]))&&T.add(m.v),he.length?(St.set(m.v,he),P.add(m.v)):St.delete(m.v);const H=m.v.near??[];(H.length!==N.length||N.some(O=>!H.includes(O)))&&(m.v.near=N.length?N:void 0,q.add(m.v))}for(const m of[...St.keys()])P.has(m)||(St.delete(m),T.add(m));return{changed:T,regrouped:q}},ba={grain:32,most:.85},La=(c,h,y,T,q,P)=>{var He,Ne;const m=h.refraction;if(!(m!=null&&m.part)||P||(m.blur??0)>0||(m.radial??0)>0||m.bezel&&m.bezel.depth>0||m.magnify<=-1||h.blob||h.droplet&&h.droplet.r>0||(He=h.droplets)!=null&&He.length||c.button===!0&&Za.on&&((Ne=St.get(c))!=null&&Ne.length))return null;const k=h.unit,he=m.magnify>=0?1:1/(1+m.magnify),N=Math.max(h.hx,k/2)+2,ee=Math.max(h.hy,k/2)+2,H=Math.abs(m.refract)*(1+.35*Math.abs(m.dispersion))*k,O=Math.max(m.blurCenter,m.blurEdge)+Math.log2(Math.max(k*y/2.27,.001)),ae=2**(Math.ceil(Math.max(O,0))+2)+4,de=(De,Ie,ye)=>{const mt=Math.max(0,Math.floor(ne(De*y,0,ye)-ae)),Ce=Math.min(ye,Math.ceil(ne(Ie*y,0,ye)+ae)),nt=Math.min(ye,Math.ceil((Ce-mt)/ba.grain)*ba.grain);return[Math.max(0,Math.min(mt,ye-nt)),nt]},[xe,ve]=de(h.cx+Math.min(0,he*(h.bodyX-N))-H,h.cx+Math.max(0,he*(h.bodyX+N))+H,T),[Te,Fe]=de(h.cy-he*ee-H,h.cy+he*ee+H,q);return ve*Fe<ba.most*T*q?{x:xe,y:Te,w:ve,h:Fe}:null},Pa=(c,h)=>!c||!!h&&c.x<=h.x&&c.y<=h.y&&c.x+c.w>=h.x+h.w&&c.y+c.h>=h.y+h.h,pt={pad:3,most:.85},Wt=(c,h,y,T,q,P)=>{var He;if(q||P||c.blob||c.droplet&&c.droplet.r>0||(He=c.droplets)!=null&&He.length)return null;const m=c.unit,k=Math.max(c.hx/m,.5),he=Math.max(c.hy/m,.5);let N=k,ee=he,H=he;if(c.shadow*c.strength>0){const Ne=c.shadowSoftness,De=c.shadowOffset;if(!(Ne>0)||!Number.isFinite(De))return null;N=k+1.5*Ne,ee=he+Math.max(0,Ne-De,1.5*Ne-1.6*De),H=he+Math.max(0,Ne+De,1.5*Ne+1.6*De)}const O=m*h,ae=(c.cx+c.bodyX)/m,de=c.cy/m,xe=Math.max(0,Math.floor((ae-N)*O)-pt.pad),ve=Math.min(y,Math.ceil((ae+N)*O)+pt.pad),Te=Math.max(0,Math.floor((de-ee)*O)-pt.pad),Fe=Math.min(T,Math.ceil((de+H)*O)+pt.pad);return ve>xe&&Fe>Te&&(ve-xe)*(Fe-Te)<pt.most*y*T?{x:xe,y:Te,w:ve-xe,h:Fe-Te}:null},wa=(c,h,y,T,q=!1,P=!1)=>{var Gn,qn,Yn,Vn,Kn,Zn,Qn,Jn,eo,to,ao,so,no,oo;const m=T!==void 0?T:c.lens(h);let k=aa.get(c);if(k||aa.set(c,k={sent:[],box:""}),!m||m.width<2||m.height<2){c.ctx.clearRect(0,0,c.canvas.width,c.canvas.height),k.sent.length=0;return}const he=`${m.left}|${m.top}|${m.width}|${m.height}`;if(he!==k.box){k.box=he;const se=c.canvas.style;se.left=`${m.left}px`,se.top=`${m.top}px`,se.width=`${m.width}px`,se.height=`${m.height}px`}const N=Math.min(window.devicePixelRatio||1,2),ee=Math.max(2,Math.round(m.width*N)),H=Math.max(2,Math.round(m.height*N));(c.canvas.width!==ee||c.canvas.height!==H)&&(c.canvas.width=ee,c.canvas.height=H,k.sent.length=0);const O=m.unit,ae=m.refraction;let de=!0,xe,ve;const Te=!!ae&&ae.paint.length>1,Fe=_(m,N),He=ae!=null&&ae.part?La(c,m,N,ee,H,Fe):null;if(ae){xe=S.get(c),xe||S.set(c,xe={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});const se=performance.now(),ra=xe.w===ee&&xe.h===H&&xe.skip===Fe,ta=Pa(xe.held,He);j.active&&Math.abs(j.x-m.screenX)<=m.width/2+oe.reach&&Math.abs(j.y-m.screenY)<=m.height/2+oe.reach&&(xe.near=se);const ma=P&&se-xe.near>oe.after;if(de=!y&&ra&&ta&&(q||ma||se-xe.at<ce),!de){const $a=Fe?Math.max(2,Math.ceil(ee/2**Fe)):ee,Na=Fe?Math.max(2,Math.ceil(H/2**Fe)):H,Xt=p($a,Na,Te?ee:0,Te?H:0);Xt.back.ctx.setTransform(1,0,0,1,0,0),Xt.back.ctx.clearRect(0,0,$a,Na),Fe?Xt.back.ctx.setTransform($a/m.width,0,0,Na/m.height,0,0):Xt.back.ctx.setTransform(N,0,0,N,0,0),Te&&Xt.front&&(Xt.front.ctx.setTransform(1,0,0,1,0,0),Xt.front.ctx.clearRect(0,0,ee,H),Xt.front.ctx.setTransform(N,0,0,N,0,0)),de=ae.paint(Xt.back.ctx,(Xt.front??B).ctx)===!1&&ra&&ta,de||(ve=Xt,xe.w=ee,xe.h=H,xe.skip=Fe,xe.at=se)}}tt.length=yt.length=vt.length=0;const Ne=ae?ne((1-ae.frost)/.4):0,De=m.strength*Math.max(0,((Gn=m.tune)==null?void 0:Gn.mirror)??1)*Ne,Ie=De>.001?m.reflection:void 0;if(h&&m.reflection&&!Ie){const se=re.get(c);se&&(se.due=!0)}let ye,mt=!1,Ce,nt=-1;if(Ie){let se=re.get(c);se||(I(),re.set(c,se={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Ce=se;const ra=se,ta=ne(Ie.height*lt.reach,lt.reachMin,Math.max(lt.reachMin,lt.reachMax)),ma=Math.max(2,Math.ceil((m.width+2*ta)*te)),$a=Math.max(2,Math.ceil((m.height+2*ta)*te)),Na=performance.now();if((h||Ie.live&&y||se.w!==ma||se.h!==$a||se.reach!==ta)&&(se.due=!0),!(se.due&&se.w&&c.around==="moving"&&!Ie.live)){if(se.due&&se.w&&Be&&!Ie.live&&Na-se.at<Q)se.busy=!0;else if(se.due&&se.w&&Na-se.at<G)se.timer||(se.timer=window.setTimeout(()=>{ra.timer=0,re.get(c)===ra&&(c.repaint=!0,ht())},G-(Na-se.at)));else if(se.due){se.due=!1,(V.canvas.width!==ma||V.canvas.height!==$a)&&(V.canvas.width=ma,V.canvas.height=$a);const Xt=V.ctx;Xt.setTransform(1,0,0,1,0,0),Xt.clearRect(0,0,ma,$a),Xt.setTransform(te,0,0,te,ta*te,ta*te),Ie.paint(Xt,ta),ye=se,se.since&&Na-se.since>=se.over&&U(se);const ro=Math.max(0,Ie.live?Math.min(lt.fade,G):lt.fade),io=se.pic.tex!==null&&se.w===ma&&se.h===$a&&se.reach===ta,nn=ro>0?X(V.canvas):null;io&&nn&&se.glance&&A(nn,se.glance)&&I()?(mt=!0,se.since=Na,se.over=ro,se.even=!!Ie.live,se.dx=(m.left-se.left)*te/ma,se.dy=-(m.top-se.top)*te/$a):io||(se.since=0),se.glance=nn,se.w=ma,se.h=$a,se.at=Na,se.left=m.left,se.top=m.top,se.reach=ta,K.push(se),de=!1}}if(se.since){de=!1;const Xt=(Na-se.since)/se.over;nt=Xt>=1?1:se.even?Xt:.5-.5*Math.cos(Math.PI*Xt),Xt<1&&x.add(c)}J("uAroundBox",(se.left-m.left-se.reach)/O,(se.top-m.top-se.reach)/O,se.w/te/O,se.h/te/O),J("uAroundScale",te*O),J("uReach",ta/O)}else J("uAroundBox",0,0,1,1),J("uAroundScale",1),J("uReach",0);J("uTextured",ae?1:0),J("uRefract",(ae==null?void 0:ae.refract)??0),J("uMag",(ae==null?void 0:ae.magnify)??0),J("uDisp",(ae==null?void 0:ae.dispersion)??0),J("uBlurCenter",(ae==null?void 0:ae.blurCenter)??0),J("uBlurEdge",(ae==null?void 0:ae.blurEdge)??0),J("uBlurShift",Math.log2(Math.max(O*N/2.27,.001))),J("uFrost",(ae==null?void 0:ae.frost)??0),J("uBackSkip",Fe),J("uFrostBlur",Math.max(0,(ae==null?void 0:ae.blur)??0)/O),J("uFrostMix",ne((ae==null?void 0:ae.blurMix)??1));const gt=Math.max(0,(ae==null?void 0:ae.radial)??0);J("uRadial",gt*window.innerWidth/O,gt*window.innerHeight/O);const et=ae!=null&&ae.bezel&&ae.bezel.depth>0?ae.bezel:void 0;J("uBezel",et?et.depth/O:0,et?et.bend/O:0,et?ne(et.zoom??1,.25,8):1,et?Math.max(0,et.split??0):0),J("uBezelShine",et?ne(et.shine??0):0),J("uCssPx",1/O),J("uSize",ee,H),J("uRoom",Math.max(0,((qn=m.room)==null?void 0:qn.x)??0)*N,Math.max(0,((Yn=m.room)==null?void 0:Yn.top)??0)*N),J("uUnit",O*N),J("uDevicePx",1/(O*N)),J("uCenter",m.cx/O,m.cy/O),J("uHalf",Math.max(m.hx/O,.5),Math.max(m.hy/O,.5));const Ct=Math.max(0,Math.min(m.radius,m.hx-.5,m.hy-.5)/O);J("uRadius",Ct);const Pt=ae?et?et.depth/O:m.band??0:0;J("uBand",Pt);const Oe=se=>Math.min(Math.max(se,Pt),Math.max(0,(Math.min(m.hx,m.hy)-.5)/O));J("uFieldRadius",Oe(Ct));const[Ye,Rt,pa,ea]=m.corners?m.corners.map(se=>Math.max(0,Math.min(se,m.hx-.5,m.hy-.5)/O)):[Ct,Ct,Ct,Ct];J("uCorners",Ye,Rt,pa,ea),J("uFieldCorners",Oe(Ye),Oe(Rt),Oe(pa),Oe(ea)),J("uBodyX",m.bodyX/O),J("uDrop",(((Vn=m.droplet)==null?void 0:Vn.x)??0)/O,(((Kn=m.droplet)==null?void 0:Kn.r)??0)/O,(((Zn=m.droplet)==null?void 0:Zn.k)??0)/O);const ca=m.droplets,Oa=ca?Math.min(wo.length,ca.length):0;J("uDropCount",Oa);for(let se=0;se<Oa;se++)J(wo[se],ca[se].x/O,ca[se].y/O,ca[se].r/O,ca[se].k/O);const ge=m.blob;J("uBlob",((ge==null?void 0:ge.x)??0)/O,((ge==null?void 0:ge.y)??0)/O,((ge==null?void 0:ge.hx)??0)/O,((ge==null?void 0:ge.hy)??0)/O),J("uBlobShape",((ge==null?void 0:ge.r)??0)/O,((ge==null?void 0:ge.k)??0)/O),J("uBlobNeck",(((Qn=ge==null?void 0:ge.neck)==null?void 0:Qn.x)??0)/O,(((Jn=ge==null?void 0:ge.neck)==null?void 0:Jn.w)??0)/O),J("uBlobFade",((eo=ge==null?void 0:ge.fade)==null?void 0:eo.amount)??0,((to=ge==null?void 0:ge.fade)==null?void 0:to.reach)??.5);const Ke=ge==null?void 0:ge.material;J("uBlobMat",ne((Ke==null?void 0:Ke.frost)??0),Math.max(0,(Ke==null?void 0:Ke.blur)??0)/O,Math.max(.05,(Ke==null?void 0:Ke.bendCurve)??1.6),.35*Math.max(.05,(Ke==null?void 0:Ke.bendDepth)??1)),J("uBlobLine",Math.max(0,(Ke==null?void 0:Ke.borderWidth)??0)/O,ne((Ke==null?void 0:Ke.borderAlpha)??0),Ke?1:0,ne((Ke==null?void 0:Ke.borderShade)??1));const oa=(Ke==null?void 0:Ke.color)??m.color;J("uBlobLook",oa[0],oa[1],oa[2],Math.max(0,(Ke==null?void 0:Ke.saturation)??((ao=m.tune)==null?void 0:ao.saturation)??1)),J("uBevel",Math.max(m.bevel,2));const jt=m.tune??{};J("uRim",.55*m.strength*(jt.rim??1)),J("uCaustic",.08*m.strength*(jt.caustic??1)),J("uInner",.1*m.strength*(jt.inner??1)),J("uTopRefl",.3*m.strength*(jt.reflection??1)),J("uTopBase",.02*m.strength*(jt.reflection??1)),J("uRimWidth",Math.max(.05,jt.rimWidth??1)),J("uFresnel",.02*(jt.fresnel??1));const _a=m.reflection?ne(m.reflection.height*lt.reach,lt.reachMin,Math.max(lt.reachMin,lt.reachMax)):0,Sa=Math.max(.01,lt.depth)*Math.max(1,Math.min(m.hx,m.hy,_a||1/0))/O;J("uMirror",ne(lt.line)*De,lt.band*De,Sa,ne(lt.dim)),J("uSoft",Math.max(0,lt.soft)*_a/O);const bt=Math.max(lt.near+lt.mid+lt.far,.001);J("uSeen",lt.near/bt,lt.mid/bt,lt.far/bt,Math.max(0,lt.gain)),J("uBounce",Math.max(0,lt.bounce),ne(lt.tint)*Ne),J("uFall",Math.max(.05,lt.fall)),J("uUnder",Math.max(0,lt.under),Math.max(lt.under+.001,lt.underFull)),J("uBendCurve",Math.max(.05,jt.bendCurve??1.6)),J("uEdgeBand",.35*Math.max(.05,jt.bendDepth??1)),J("uSaturation",Math.max(0,jt.saturation??1)),J("uFrostEdge",Math.max(.05,jt.frostEdge??1)),J("uShadow",m.shadow*m.strength),J("uShadowSoft",m.shadowSoftness),J("uShadowOffset",m.shadowOffset),J("uShadowFlush",m.shadowFlush?1:0),J("uSurface",...m.surface),J("uColor",...m.color),J("uEdgeClear",m.edgeClear),J("uBorder",...m.border??m.color);const zt=m.outline&&m.outline.alpha>0?Math.max(0,m.outline.width):0;J("uBorderWidth",m.border?(Math.max(0,m.borderWidth??1)+zt)/O:0),J("uOutline",...((so=m.outline)==null?void 0:so.color)??m.color,zt?ne(m.outline.alpha):0),J("uOutlineWidth",zt/O),J("uBorderAlpha",ne(m.borderAlpha??1));const{aim:ga,mix:Zt}=Dt(m);J("uLightDir",Math.cos(ga),Math.sin(ga)),J("uLightMix",Zt);const it=m.glow??Se(c);J("uGlow",((it==null?void 0:it.x)??0)/O,((it==null?void 0:it.y)??0)/O,((it==null?void 0:it.r)??0)/O,Math.max(0,(it==null?void 0:it.amount)??0)),J("uGlowHalo",it!=null&&it.halo?it.halo.around==="blob"&&ge?2:1:0,ne(((no=it==null?void 0:it.halo)==null?void 0:no.amount)??0)),J("uGlowBlob",ne((it==null?void 0:it.blob)??1));let ot=me.get(c);const Bt=m.lightOf&&m.lightOf!==c?me.get(m.lightOf):void 0;if(Bt)ot={...Bt,x:Bt.x+Bt.sx-Bt.bodyX-m.screenX,y:Bt.y+Bt.sy-m.screenY};else if(m.pointerLight!==!1){if(!ot){const ra=Re(c);ot={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!ra&&getComputedStyle(ra).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},me.set(c,ot)}ot.sx=m.screenX+m.bodyX,ot.sy=m.screenY,ot.hx=m.hx,ot.hy=m.hy,ot.bodyX=m.bodyX,ot.blob=ge?{x:ge.x,y:ge.y,hx:ge.hx,hy:ge.hy}:null;const se=ot.press||ie.id!==-1&&ct(c,ot)&&we(c);se!==ot.press&&(Ve=!0,se&&(ot.x=ie.x-m.screenX,ot.y=ie.y-m.screenY,ot.onBlob=Et(ot)&&(Math.abs(ie.x-ot.sx)>ot.hx||Math.abs(ie.y-ot.sy)>ot.hy))),ot.press=se}const It=ot?da(ot,m):null;It?J("uLight",It[0]/O,It[1]/O,It[2]/O,It[3]):J("uLight",0,0,1,0);const wt=c.button===!0&&Za.on?St.get(c):void 0,Ja=wt?Math.min(Ue,wt.length/rt):0;J("uNearCount",Ja),Ja&&J("uNearFade",Math.max(.01,Za.lightFade));for(let se=0;se<Ja;se++){const ra=$t[se];for(let ta=0;ta<ra.length;ta++){const ma=se*rt+ta*4;J(ra[ta],wt[ma],wt[ma+1],wt[ma+2],wt[ma+3])}J(Nt[se],wt[se*rt+rt-2],wt[se*rt+rt-1])}if(de&&k.sent.length===tt.length&&tt.every((se,ra)=>se===k.sent[ra]))return;k.sent=tt.slice(),(t.width<ee||t.height<H)&&(t.width=Math.max(t.width,ee),t.height=Math.max(t.height,H)),e.viewport(0,0,ee,H),e.activeTexture(e.TEXTURE0),xe&&ve?xe.held=w(xe.back,ve.back.canvas,!0,He):e.bindTexture(e.TEXTURE_2D,(xe==null?void 0:xe.back.tex)??Ge.back),e.activeTexture(e.TEXTURE1),xe&&(ve!=null&&ve.front)&&Te?w(xe.front,ve.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,Te&&(xe==null?void 0:xe.front.tex)||Ge.front),ye&&mt?([ye.pic,ye.was]=[ye.was,ye.pic],e.activeTexture(e.TEXTURE5),w(ye.next,V.canvas,!0)):ye&&(e.activeTexture(ye.since?e.TEXTURE5:e.TEXTURE2),w(ye.since?ye.next:ye.pic,V.canvas,!0)),Ce!=null&&Ce.since&&(nt>=1?U(Ce):ke(Ce,nt,ee,H)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,(Ce==null?void 0:Ce.pic.tex)||Ge.back),ze();const jn=ae&&!(ge!=null&&ge.material)?Math.max(0,ae.blur??0)*Math.min(1,Math.max(.05,jt.frostEdge??1))*N:0,qa=jn>=le.sigma&&4*m.hx*m.hy*N*N>=le.area?Math.min(le.most,Math.floor(jn/le.texel)):0,Xn=qa>=2?Math.ceil(ee/qa)+1:0,Hn=qa>=2?Math.ceil(H/qa)+1:0;if(qa>=2&&ut(Xn,Hn)){const se=1/(qa*Ee.w),ra=1/(qa*Ee.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Ge.front),e.bindFramebuffer(e.FRAMEBUFFER,Ee.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Xn,Hn),e.uniform4f(Me,1,qa,se,ra),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,ee,H),e.bindTexture(e.TEXTURE_2D,Ee.tex),e.uniform4f(Me,2,qa,se,ra),Ae=2}else Ae&&(e.uniform4f(Me,0,1,0,0),Ae=0);const ua=Wt(m,N,ee,H,Ja,!!(it!=null&&it.halo));ua&&(e.enable(e.SCISSOR_TEST),e.scissor(ua.x,H-ua.y-ua.h,ua.w,ua.h)),e.drawArrays(e.TRIANGLES,0,3),c.ctx.clearRect(0,0,ee,H),ua?(e.disable(e.SCISSOR_TEST),c.ctx.drawImage(t,ua.x,t.height-H+ua.y,ua.w,ua.h,ua.x,ua.y,ua.w,ua.h)):c.ctx.drawImage(t,0,t.height-H,ee,H,0,0,ee,H),(oo=c.drawn)==null||oo.call(c)},ya=new Set,st=c=>{let h=!1;for(const y of[...ya])y(c)?h=!0:ya.delete(y);return h};let Wa=!1,Ma=0;const Ka=c=>{const h=Ma?Math.min((c-Ma)/1e3,.03333333333333333):.016666666666666666;Ma=c,Wa=st(h),Wa?requestAnimationFrame(Ka):Ma=0},ja=()=>{Wa||!ya.size||(Wa=!0,requestAnimationFrame(Ka))};let Ea=0,fa=0;const Xa=c=>{if(Ea=0,qe)return;const h=fa?Math.min((c-fa)/1e3,1/30):1/60;fa=c;const y=at.matches,T=j.active&&!y?1:0,q=j.mix;j.mix+=(T-j.mix)*Math.min(1,h*6),Math.abs(j.mix-T)<.002&&(j.mix=T);const P=j.moved||j.mix!==q;j.moved=!1;let m=j.mix!==T;Be=Le||m,st(h)&&(m=Be=!0);const k=[];let he=!1,N=!1,ee=la;la=!1;for(const H of dt){const O=H.step(h,y),ae=Qt(H,h,y),de=O||ae,xe=We(H,h,y),ve=be(H,h,y),Te=xe||ve;(de||Te)&&(m=Be=!0);const Fe=H.button===!0;Fe&&H.visible!==ha.has(H)&&(ee=!0);let He=x.delete(H);if(!H.visible)continue;const Ne=H.repaint===!0;if(H.around==="changed"){const De=re.get(H);De&&he?N=!0:(H.around=void 0,De&&(he=He=De.due=!0))}if(de||Te||H.dirty||Ne||P||He){const De=!(de||Te||H.dirty||Ne||P),Ie=H.dirty;H.dirty=!1,H.repaint=!1;const ye=!(de||Te||Ie||Ne);Fe?k.push({v:H,refresh:Ie,repaint:de||Ie||Ne,kept:De,lightOnly:ye}):wa(H,Ie,de||Ie||Ne,void 0,De,ye)}}if(k.length||ee){const H=new Map;for(const de of k)H.set(de.v,de.v.lens(de.refresh));const{changed:O,regrouped:ae}=sa(H);for(const de of k)wa(de.v,de.refresh,de.repaint||ae.has(de.v),H.get(de.v),de.kept,de.lightOnly&&!O.has(de.v)&&!ae.has(de.v));for(const de of O)de.visible&&!k.some(xe=>xe.v===de)&&wa(de,!1,ae.has(de),H.get(de))}if(Ve&&(m=!0),Ve=!1,m)for(const H of K)H.busy=!0;if(K.length=0,Le=m,m)ht();else{Ea||(fa=0);let H=!1;for(const[O,ae]of re)ae.busy&&(ae.busy=!1,ae.due=!0,ae.at=0,O.repaint=!0,H=!0);H&&ht()}(x.size||N)&&ht()},ht=()=>{!Ea&&!qe&&(Ea=requestAnimationFrame(Xa))},Ia=()=>{for(const c of dt)c.dirty=!0;ht()},Ft=120,Lt={at:0,timer:0,boxes:new Set,beside:new Set},na=()=>{const c=Ft-(performance.now()-Lt.at);if(c>1){Lt.timer=window.setTimeout(na,c);return}Lt.timer=0,Lt.boxes.clear();let h=!1;for(const y of Lt.beside)dt.has(y)&&(y.around="changed",h=!0);Lt.beside.clear(),h&&ht()};window.addEventListener("scroll",c=>{const h=c.target instanceof Element?c.target:null;if(!(!h||!re.size)){if(!Lt.boxes.has(h)){Lt.boxes.add(h);let y;for(const[T,q]of re){if(!T.visible||!q.w||Lt.beside.has(T)||h.contains(T.canvas))continue;y??(y=h.getBoundingClientRect());const P=T.canvas.getBoundingClientRect();y.right>P.left-q.reach&&y.left<P.right+q.reach&&y.bottom>P.top-q.reach&&y.top<P.bottom+q.reach&&(Lt.beside.add(T),T.around="moving")}}Lt.at=c.timeStamp,Lt.timer||(Lt.timer=window.setTimeout(na,Ft))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",c=>{c.pointerType==="mouse"&&(j.x=c.clientX,j.y=c.clientY,j.active=!0,j.moved=!0,ht())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{j.active=!1,j.moved=!0,ht()}),window.addEventListener("pointerdown",c=>{var P;if(c.button!==0||at.matches||!(c.target instanceof Node)||Xs.has(c))return;let h=null,y=null;for(const m of dt){const k=Re(m);if(!(m.pull!==!0||!k||!k.contains(c.target)||k.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if((P=Pe.get(m))!=null&&P.by)return;(!y||y.contains(k))&&(h=m,y=k)}}if(!h||!y)return;const T=je(h);if(!T.moved){const m=getComputedStyle(y).translate;T.own=!m||m==="none"?null:m.split(" ")}const q=Xe(y,T);T.by={id:c.pointerId,x:c.clientX,y:c.clientY,nowX:c.clientX,nowY:c.clientY,cx:q.x,cy:q.y,lastX:q.x,lastY:q.y,size:Math.max(y.offsetWidth,y.offsetHeight)},T.driftX=T.driftY=0,h.held=!0,ht()},{passive:!0,capture:!0}),window.addEventListener("pointermove",c=>{var h;for(const y of Pe.values())((h=y.by)==null?void 0:h.id)===c.pointerId&&(y.by.nowX=c.clientX,y.by.nowY=c.clientY,ht())},{passive:!0,capture:!0});const Vt=c=>{var h;for(const[y,T]of Pe)((h=T.by)==null?void 0:h.id)===c.pointerId&&(Ut(y,T),ht())};window.addEventListener("pointerup",Vt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Vt,{passive:!0,capture:!0});const Jt=()=>{j.moved=!0,ht()};window.addEventListener("pointermove",c=>{c.pointerId===ie.id&&(ie.x=c.clientX,ie.y=c.clientY,ie.over=c.target,Jt())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",c=>{c.button!==0||Xs.has(c)||(ie.x=c.clientX,ie.y=c.clientY,ie.over=c.target,ie.id=c.pointerId,Jt())},{passive:!0,capture:!0});const Gt=c=>{if(c.pointerId===ie.id){ie.id=-1;for(const h of me.values())h.press=!1;Jt()}};window.addEventListener("pointerup",Gt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Gt,{passive:!0,capture:!0}),window.addEventListener("pointerdown",c=>{if(c.button!==0||Xs.has(c)||!(c.target instanceof Node))return;const h=c.target instanceof Element?c.target.closest($e):null,y=h&&!h.matches('[data-disabled], [aria-disabled="true"]')?h:null;let T=null,q=null;for(const m of dt){const k=Re(m);!k||k.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(m.button===!0?!(m.pressArea??k).contains(c.target):!y||m.choices===!1||!m.visible||!k.contains(y))||(!q||q.contains(k))&&(T=m,q=k)}const P=T&&_e(T,c.clientX,c.clientY,T.button===!0?void 0:y??void 0);P&&(P.by=c.pointerId)},{passive:!0,capture:!0});const Ha=c=>{for(const h of fe.values())h.by===c.pointerId&&(h.by=-1,ht())};window.addEventListener("pointerup",Ha,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ha,{passive:!0,capture:!0});const Ga=c=>{if(c.key!==" "&&c.key!=="Enter")return;const h=c.type==="keydown";if(h&&c.repeat)return;if(!h){for(const k of fe.values())k.key=!1;return ht()}const y=document.activeElement;if(!y)return;const T=y.closest($e),q=T&&!T.matches('[data-disabled], [aria-disabled="true"]')?T:null;let P=null,m=null;for(const k of dt){const he=Re(k);if(!(!he||he.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(k.button===!0){if(!y.contains(k.canvas))continue;const N=_e(k);N&&(N.key=!0)}else q&&k.choices!==!1&&k.visible&&he.contains(q)&&(!m||m.contains(he))&&(P=k,m=he)}if(P&&q){const k=q.getBoundingClientRect(),he=_e(P,k.left+k.width/2,k.top+k.height/2,q);he&&(he.key=!0)}ht()};window.addEventListener("keydown",Ga,!0),window.addEventListener("keyup",Ga,!0),window.addEventListener("focusout",()=>{for(const c of fe.values())c.key=!1;ht()},!0);const Ba=c=>{if(c.key!==" "&&c.key!=="Enter")return;const h=c.type==="keydown";if(h&&c.repeat)return;const y=document.activeElement;for(const[T,q]of me){const P=h&&!q.free&&!!y&&y.contains(T.canvas);P&&!q.key&&!q.press&&(q.x=q.bodyX,q.y=0),q.key=P}ht()};return window.addEventListener("keydown",Ba,!0),window.addEventListener("keyup",Ba,!0),window.addEventListener("focusout",()=>{for(const c of me.values())c.key=!1;ht()},!0),new MutationObserver(Ia).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Ia).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Ia),window.addEventListener("resize",Ia,{passive:!0}),t.addEventListener("webglcontextlost",()=>{qe=!0;for(const c of dt)c.lost(),c.ctx.clearRect(0,0,c.canvas.width,c.canvas.height);for(const[c,h]of Pe){const y=Re(c);c.held=!1,y&&h.moved&&(y.style.translate=""),y&&h.scaled&&(y.style.scale="")}Pe.clear(),ja(),Hs=void 0}),{add:c=>{dt.add(c),la=!0,ht()},remove:c=>{dt.delete(c),me.delete(c),fe.delete(c),c.button===!0&&(la=!0,ht()),St.delete(c),ha.delete(c),c.near=void 0;const h=Pe.get(c);if(h){Pe.delete(c),c.held=!1;const q=Re(c);q&&h.moved&&(q.style.translate=""),q&&h.scaled&&(q.style.scale="")}const y=re.get(c);y&&(re.delete(c),x.delete(c),clearTimeout(y.timer),e.deleteTexture(y.pic.tex),e.deleteTexture(y.was.tex),e.deleteTexture(y.next.tex));const T=S.get(c);T&&(S.delete(c),e.deleteTexture(T.back.tex),e.deleteTexture(T.front.tex))},wake:ht,light:(c,h)=>{c.button===!0||h!=null&&h.press?_e(c,void 0,void 0,void 0,h==null?void 0:h.on,(h==null?void 0:h.press)===!0&&c.button!==!0,h==null?void 0:h.brief):_e(c,void 0,void 0,(h==null?void 0:h.on)??Re(c)??void 0,void 0,!1,h==null?void 0:h.brief)},lit:c=>{var h,y;return(((h=fe.get(c))==null?void 0:h.glow.x)??0)>.004||(((y=me.get(c))==null?void 0:y.glow.x)??0)>.004},drive:c=>(ya.add(c),qe?ja():ht(),()=>void ya.delete(c)),resolveColor:ue}}let Hs;function Qa(){return typeof window>"u"?null:(Hs===void 0&&(Hs=$i()),Hs)}const yo=1.08,Ni=1.04,Mo=.08,Di=6,zi=.25,Eo=new WeakMap,So=.16,Ro=.15,Bs={x:24,y:20},ys={amount:.5,in:30,out:5,even:4,back:12},Gs={after:120,apart:50};let To=0,pr=0;function Ii(t,e){const a=()=>{const o=Math.max(To,pr+Gs.after)-performance.now();if(o>0)return t(window.setTimeout(a,o));To=performance.now()+Gs.apart,t(0),e()};t(window.setTimeout(a,Gs.after))}const ln=24,cn=128,Oi=`
${fr}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function An(t,e){if(Object.is(t,e))return!0;if(Array.isArray(t)&&Array.isArray(e))return t.length===e.length&&t.every((s,n)=>An(s,e[n]));if(!W.isValidElement(t)||!W.isValidElement(e)||t.type!==e.type||t.key!==e.key)return!1;const a=t.props,o=e.props;for(const s of new Set([...Object.keys(a),...Object.keys(o)])){const n=a[s],r=o[s];if(s==="children"){if(!An(n,r))return!1}else if((s==="icon"||(n===null||typeof n!="object")&&typeof n!="function"||(r===null||typeof r!="object")&&typeof r!="function")&&!Object.is(n,r)&&!(typeof n=="function"&&typeof r=="function"))return!1}return!0}function ks({children:t}){const[e,a]=W.useState({look:t,turn:0}),o=Array.isArray(t);if(!o&&!An(e.look,t)&&a({look:t,turn:e.turn+1}),o)return b.jsx(b.Fragment,{children:t.map((s,n)=>b.jsx(ks,{children:s},n))});if(e.turn===0||t===null||t===void 0||typeof t=="boolean")return b.jsx(b.Fragment,{children:t});if(typeof t=="string"||typeof t=="number"){const s=String(t);return b.jsxs(b.Fragment,{children:[b.jsx("span",{"aria-hidden":!0,children:Array.from(s,(n,r)=>b.jsx("span",{"data-glass-letter":"",style:{"--glass-c":r},children:n},r))},e.turn),b.jsx("span",{className:"sr-only",children:s})]})}return b.jsx("span",{"data-glass-in":"",style:{display:"inline-flex"},children:t},e.turn)}const Cs="duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none";function mr({word:t,shown:e,keep:a=!1,children:o}){const s=W.useRef(null),n=W.useRef(null),[r,i]=W.useState();if(W.useLayoutEffect(()=>{const d=s.current,f=n.current;if(!d)return;const w=()=>{const B=parseFloat(getComputedStyle(d).width),z=f?parseFloat(getComputedStyle(f).width):0;B>0&&(z>0||!f)&&i(F=>F&&F.word===B&&F.icon===z?F:{word:B,icon:z})};w();const v=new ResizeObserver(w);return v.observe(d),f&&v.observe(f),()=>v.disconnect()},[a]),a){const d=`max(var(--glass-open, 0), ${e?1:0})`;return b.jsxs("span",{className:"inline-flex items-center",children:[o,b.jsx("span",{"aria-hidden":!e,className:`block overflow-hidden [interpolate-size:numeric-only] transition-[width,opacity] ${Cs}`,style:r?{width:`calc(${r.word}px * ${d})`,opacity:d}:{maxWidth:`calc(999px * ${d})`,opacity:d},children:b.jsx("span",{ref:s,className:"block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap",children:t})})]})}const l=r||e?"":"w-0",u=`col-start-1 row-start-1 transition-opacity ${Cs}`;return b.jsxs("span",{className:`relative grid items-center overflow-hidden [interpolate-size:numeric-only] transition-[width] ${Cs}`,style:{width:r&&(e?r.word:r.icon)},children:[b.jsx("span",{"aria-hidden":!e,className:`block ${u} ${l}`,style:{opacity:e?1:0},children:b.jsx("span",{ref:s,className:"block w-max whitespace-nowrap",children:t})}),b.jsx("span",{ref:n,"aria-hidden":e,className:`flex w-max items-center justify-self-start ${u}`,style:{opacity:e?0:1},children:o})]})}const un=new WeakSet;function Ui(t){const e=Qa();if(!e||un.has(t))return;un.add(t);const a=new Map;let o=0;e.drive(s=>{let n=!1;const r=t.querySelectorAll("[data-glass-host]");for(const i of t.matches("[data-glass-host]")?[t,...r]:r){const l=i.getBoundingClientRect(),u=`${l.left.toFixed(2)}|${l.top.toFixed(2)}|${l.width.toFixed(2)}|${l.height.toFixed(2)}`;u!==a.get(i)&&(a.set(i,u),i.dispatchEvent(new Event("glass-measure")),n=!0)}return o=n?0:o+s,o<.25&&t.isConnected?!0:(un.delete(t),!1)})}function sn(){return b.jsx("style",{href:"liquid-glass",precedence:"default",children:Oi})}function vs({material:t="clear",droplet:e="none",tint:a=.6,blur:o=0,backdrop:s,live:n=!1,slack:r=0,except:i,trigger:l,disabled:u=!1,swell:d=!0,pulse:f,pulseHold:w,pull:v=!0,restHeight:B,optics:z}){const F=W.useRef(null),E=W.useRef(e);E.current=e;const L=Math.max(0,typeof r=="number"?r:r.x??0),p=Math.max(0,typeof r=="number"?r:r.y??0),g=typeof r=="object"&&!!r.fixedWidth,_=W.useRef({tint:a,blur:o,optics:z,restHeight:B});_.current={tint:a,blur:o,optics:z,restHeight:B};const S=W.useRef(null);W.useEffect(()=>{var R;return(R=S.current)==null?void 0:R.call(S)},[e,a,o,z,B]);const V=W.useRef(null),K=W.useRef(w);K.current=w;const re=W.useRef(null),te=W.useRef(e);W.useEffect(()=>{var M;const R=te.current;te.current=e,R!==e&&R!=="none"&&e!=="none"&&((M=re.current)==null||M.call(re))},[e]);const x=W.useRef(f);return W.useEffect(()=>{var R;Object.is(x.current,f)||(x.current=f,(R=V.current)==null||R.call(V))},[f]),W.useEffect(()=>{const R=F.current,M=R==null?void 0:R.parentElement,$=R==null?void 0:R.getContext("2d"),C=u?null:Qa();if(!R||!M||!$||!C)return;const X=t==="clear";let A=0,D=0,I=!1,U=null,ke=null,G=[1,1,1],Q=[[1,1,1],[1,1,1]],Be=null,Le=1,Ge=null,ce=!1,oe=1,le=!1,Me=!1,Ae=!1,Ee=!1,ut=!1;const Z={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},xt={x:0,v:0},tt={x:0,v:0},yt={x:0,v:0},vt={x:1,v:0},J={x:0,v:0};let Qe=[];const ze=[],aa=(Ue,$t,Nt,rt)=>{const kt=`${$t.toFixed(1)}|${Nt.toFixed(3)}|${rt.toFixed(3)}`;if(ze[Ue]===kt)return;ze[Ue]=kt;const Ht=Qe[Ue].el.style;Ht.setProperty("--glass-drop-x",`${$t.toFixed(1)}px`),Ht.setProperty("--glass-drop-size",Nt.toFixed(3)),Ht.setProperty("--glass-drop-out",rt.toFixed(3))};let dt=0,at=0,qe=0,Mt=0;const Je=[];let Tt=0,Y=0,ue=0,j=!1;const ie=()=>{j=!1,Ee?(tt.v+=Bs.x,yt.v+=Bs.y):ue=So};let me=0,Ve=0,Re="",Et="",ct="";const we=Ue=>{Re!==Ue&&(Re=Ue,Ue?M.style.setProperty("--glass-bend",Ue):M.style.removeProperty("--glass-bend"))},We=()=>1+2*Di/Math.max(A,1),$e={canvas:R,ctx:$,dirty:!0,visible:!1,button:d,pull:v&&d,grow:1,step:(Ue,$t)=>{if($t){xt.x=tt.x=yt.x=xt.v=tt.v=yt.v=0,J.x=I&&E.current==="apart"?1:0,J.v=0;for(const pt of Je)pt.x=J.x,pt.v=0;return Tt=J.x?0:1,Ve=Ee?1:0,Y=ue=me=0,j=!1,we(""),vt.x=1,$e.grow=1,oe!==1&&($e.dirty=!0),oe=1,!1}const Nt=Y>0;Y=Math.max(0,Y-Ue);const rt=ue>0;ue=Math.max(0,ue-Ue);const kt=Ee||Nt||rt?1:0,Ht=Ae||d&&$e.held===!0||Nt,St=Ht?Math.min(yo,We()):kt?Math.min(Ni,We()):1,ha=ft(xt,Ht?1:0,Kt.press,Ue),la=ft(tt,kt,Kt.hoverX,Ue),xa=ft(yt,kt,Kt.hoverY,Ue),va=ft(vt,St,Kt.press,Ue),Yt=E.current==="apart"&&$e.visible&&!Ae,sa=Qe.length>0;let ba=I?ft(J,Yt?1:0,sa?Yt?Kt.budBody:Kt.budIn:Yt?Kt.dropletOut:Kt.dropletIn,Ue):!1;Mt=sa&&Yt?Mt+Ue:0;for(let pt=0;pt<Qe.length;pt++){const Wt=Yt&&Mt>=Ua.wait+(pt?Ua.lead+(pt-1)*Ua.stagger:0);(ft(Je[pt]??(Je[pt]={x:0,v:0}),Wt?1:0,Wt?Kt.budOut:Kt.budIn,Ue)||Yt&&!Wt)&&(ba=!0)}Tt=ne(Tt+(Yt?-1:1)*Ue*12),j&&(Yt||J.x<Ro)&&ie(),me=ne(me+((Nt?1:0)-me)*Math.min(1,Ue*(Nt?ys.in:ys.out))),!Nt&&me<.004&&(me=0),Ve=ne(Ve+(kt-Ve)*Math.min(1,Ue*(kt>Ve?ys.even:ys.back)));const La=me*ys.amount*2*Mo;we(me?`${(1+La*(tt.x-Ve)*D/Math.max(A,1)).toFixed(4)} ${(1+La*(yt.x-Ve)).toFixed(4)}`:""),$e.grow=vt.x;const Pa=1-oe>.004;return oe=Pa?oe+(1-oe)*Math.min(1,Ue*14):1,ha||la||xa||va||ba||Nt||rt||j||me>0||Pa||X&&n&&$e.visible},lens:Ue=>{var O,ae,de,xe;if(Ue){A=M.offsetWidth,D=M.offsetHeight;const ve=getComputedStyle(M),Te=Ce=>Ce.endsWith("%")?Math.min(A,D)*parseFloat(Ce)/100:parseFloat(Ce)||0,Fe=Te(ve.borderTopLeftRadius);U=Fe>=Math.min(A,D)/2-.5?null:Fe;const He=[Fe,Te(ve.borderTopRightRadius),Te(ve.borderBottomRightRadius),Te(ve.borderBottomLeftRadius)];ke=U!==null&&He.some(Ce=>Math.abs(Ce-Fe)>.01)?He:null;const Ne=I,De=E.current==="none"?[]:[...M.children].filter(Ce=>Ce.hasAttribute("data-glass-drop"));I=De.length>0;const Ie=De.length===1?De[0].dataset.glassDrop:"",ye=Ie==="above"||Ie==="beside";Qe=De.length>1||ye?De.map(Ce=>({x:Ce.offsetLeft+M.clientLeft+Ce.offsetWidth/2-A/2,y:Ce.offsetTop+M.clientTop+Ce.offsetHeight/2-D/2,r:Ce.offsetWidth/2,el:Ce})).sort((Ce,nt)=>Ce.x-nt.x).slice(0,4):[],ze.length=0,dt=Qe.length>1?Math.max(0,A/2-(Qe[0].x-Qe[0].r-Math.max(0,Qe[1].x-Qe[1].r-Qe[0].x-Qe[0].r))):0,at=Ie==="above"?Math.max(0,-D/2-(Qe[0].y-Qe[0].r)):0,qe=Ie!=="beside"?0:Qe[0].x<0?-Math.max(0,-A/2-(Qe[0].x-Qe[0].r)):Math.max(0,Qe[0].x+Qe[0].r-A/2),I!==Ne&&C.wake();const mt=C.resolveColor(xs(M.parentElement));if(G=[mt[0],mt[1],mt[2]],X){const Ce=_.current.optics,nt=.2126*G[0]+.7152*G[1]+.0722*G[2],gt=(Ce==null?void 0:Ce.tintColor)||getComputedStyle(M).getPropertyValue("--glass-tint").trim()||(nt>.5?"":((O=Ce==null?void 0:Ce.dark)==null?void 0:O.tintColor)??""),et=gt?C.resolveColor(gt):null,Ct=et?[et[0],et[1],et[2]]:nt>.5?[1,1,1]:[0,0,0],Pt=.2126*Ct[0]+.7152*Ct[1]+.0722*Ct[2]>.5?"light":"dark";M.dataset.glassTone!==Pt&&(M.dataset.glassTone=Pt),ce=Pt==="dark",Q=[Ct,Ct];const Oe=ce?{...Ce,...Ce==null?void 0:Ce.dark}:Ce,Ye=Oe!=null&&Oe.borderColor&&(Oe.borderAlpha??0)>0?C.resolveColor(Oe.borderColor):null;Be=Ye?[[Ye[0],Ye[1],Ye[2]],[Ye[0],Ye[1],Ye[2]]]:null,Le=Ye?ne(((Oe==null?void 0:Oe.borderAlpha)??0)*Ye[3]):1;const Rt=((Oe==null?void 0:Oe.outlineAlpha)??0)>0?C.resolveColor((Oe==null?void 0:Oe.outlineColor)||"#000000"):null;Ge=Rt?{color:[Rt[0],Rt[1],Rt[2]],alpha:ne(((Oe==null?void 0:Oe.outlineAlpha)??0)*Rt[3])}:null,oe=1,Me=!0}else{const Ce="glassReady"in M.dataset,nt=M.style.transition;M.style.transition="none",Ce&&delete M.dataset.glassReady;const gt=getComputedStyle(M),et=C.resolveColor(gt.backgroundColor),Ct=gt.borderTopStyle==="solid"&&parseFloat(gt.borderTopWidth)||0,Pt=C.resolveColor(gt.borderTopColor),Oe=gt.backgroundImage!=="none"||gt.borderTopStyle!=="solid"&&gt.borderTopStyle!=="none";Ce&&(M.dataset.glassReady="",getComputedStyle(M).backgroundColor),M.style.transition=nt;const Ye=ss(G,[et[0],et[1],et[2]],et[3]),Rt=Ct>0&&Pt[3]>.02?ss(Ye,[Pt[0],Pt[1],Pt[2]],Pt[3]):null;le=Oe||et[3]<.02&&!Rt;const pa=Me?ss(Q[0],Q[1],oe):Ye,ea=Me&&Be?ss(Be[0],Be[1],oe):Rt??Ye,ca=Me&&(pa.some((Oa,ge)=>Math.abs(Oa-Ye[ge])>.004)||!!Be!=!!Rt);Q=[pa,Ye],Be=Rt?[ea,Rt]:null,oe=ca?0:1,Me=!0,ca&&C.wake()}}if(A<2||D<2)return null;if(le)return ut&&(ut=!1,delete M.dataset.glassReady),null;const $t=ne(xt.x,-.12,1.15),Nt=Math.max(.5,vt.x),rt=Ze(1,Math.min(yo,We()),$t)/Nt,kt=D*Mo/Nt,Ht=Qe.length>0,St=I?ne(J.x,0,Ht?1.2:1.06):0,ha=Ht?dt*St:D*(1+zi)*St,la=at*(1-St),xa=Math.abs(qe)*(1-St),va=Math.sign(qe),Yt=Math.max(1,_.current.restHeight??D),sa=D/2*rt+kt*yt.x,ba=(A/2-D/2)*rt+kt*Ze(tt.x-yt.x,tt.x*.5,Fa(0,.15,St)),La=Ht?Math.ceil((Qe[Qe.length-1].x-(A/2-dt))*Ua.overshoot)+2:0,Pa=Math.max(A/2*rt+kt*tt.x,!Ht&&St>.001?ba+sa:0),pt=((ae=$e.pulled)==null?void 0:ae.sx)??1,Wt=((de=$e.pulled)==null?void 0:de.sy)??1,wa=pt===1&&Wt===1?0:Math.max(A,D)<=_t.smallUntil?_t.smallStretchMax:_t.stretchMax,ya=d?Math.ceil(hr(D)/4)+3:0,st=_.current.optics,Wa=((st==null?void 0:st.shadow)??1)>0,Ma=(d?34:34*.6)*Math.max(.05,(st==null?void 0:st.shadowSoftness)??1)*1.5,Ka=((d?22:22*.5)*Math.max(0,(st==null?void 0:st.shadowOffset)??1)*1.6+Ma)/Ss,ja=Wa&&((st==null?void 0:st.shadowSoftness)??1)>1?Math.ceil(Yt*Ma/Ss)+8:0,Ea=(st==null?void 0:st.bendMode)!=="bezel"?0:st.bendDepth===void 0?Math.min(.3*Math.min(A,D),36):ne(st.bendDepth)*Math.min(A,D)/2,fa=Ea>0?{depth:Ea,bend:((st==null?void 0:st.refraction)??2)*.5*Ea,zoom:st==null?void 0:st.zoom,split:.2*Math.max(0,(st==null?void 0:st.dispersion)??.6),shine:st==null?void 0:st.rimShine}:void 0,Xa=fa&&fa.bend<0?Math.ceil(-fa.bend)+2:0,ht=ve=>Math.max(8,Math.ceil(Pa*(1+ve)-A/2+2),ya,La,ja,Xa,qe?Math.ceil(Math.abs(qe))+10:0),Ia=ve=>Math.max(10,Math.ceil(sa*(1+ve)-D/2+2),ya,Math.ceil(ja/3),Xa,at?Math.ceil(at)+10:0),Ft=ht(wa),Lt=Ia(wa),na=Math.max(Wa?Math.round(Yt*Math.max(.8,Ka+.08)+4)+(ja?8:0):Lt,Xa),Vt=Lt+(L>0||p>0?(ln-(Math.ceil(D)+Lt+na)%ln)%ln:0),Jt=wa?{x:Ft-ht(0),top:Lt-Ia(0)}:void 0,Gt=L>0&&!g?(cn-(Math.ceil(A)+2*Ft)%cn)%cn:0,Ha=`${Ft+A/2}px ${Vt+D/2}px`,Ga=pt===1&&Wt===1?"":`${(1/pt).toFixed(6)} ${(1/Wt).toFixed(6)}`;(Ga!==Et||Ga&&Ha!==ct)&&(R.style.transformOrigin=ct=Ha,R.style.scale=Et=Ga);const Ba=M.getBoundingClientRect(),c=ne(xt.x),h=Yt/Ss,y=Ze(Ss*.42,62,c),T=U===null?999:U*(sa/(D/2)),q=ke?ke.map(ve=>ve*(sa/(D/2))):void 0,{tint:P,blur:m,optics:k}=_.current,he=Math.max(ne((k==null?void 0:k.light)??1,0,3),1e-4),N=D*.34*Wt*Fa(0,.15,St)*(1-Fa(.8,1,St)),ee=Math.hypot(sa*Wt,ha*rt*pt/2)-sa*Wt,H=Ht?Qe.flatMap((ve,Te)=>{var Ie;const Fe=Math.min(((Ie=Je[Te])==null?void 0:Ie.x)??0,1+Ua.overshoot),He=Ze(Ua.seed,1,Fa(0,Math.min(1,Ua.grown+Te*Ua.grownStep),Fe)),Ne=Ze(Ze(Qe[0].x,ve.x,ne(Ua.from)),ve.x,Fe);if(aa(Te,Ne-ve.x,He,ne(Fe)),Fe<=.001)return[];const De=Yt*Ua.softness*Fa(0,.15,Fe)*(1-Fa(.8,1,Fe));return[{x:Ne,y:ve.y+la/2,r:ve.r*He,k:De*(1-.6*Tt)}]}):void 0;return{left:-Ft-M.clientLeft,top:-Vt-M.clientTop,width:A+2*Ft+Gt,height:D+Vt+na,room:Jt,unit:h,cx:Ft+A/2,cy:Vt+D/2-la/2,hx:((A/2-ha/2)*rt+kt*tt.x)*pt+xa/2,hy:sa*Wt+la/2,radius:T,corners:q,bodyX:-ha/2*rt*pt+va*xa/2,droplets:H,droplet:!Ht&&St>.001?{x:ba*pt,r:sa*Wt,k:Ze(N,Math.min(N,4*ee),Tt)}:void 0,bevel:(U===null?y:Math.min(y,T/h*1.2))*Math.max(.05,(k==null?void 0:k.bevel)??1),band:U===null||I?void 0:y*.35*Math.max(.05,(k==null?void 0:k.bendDepth)??1),shadow:.12*Ze(.55,1,c)*Math.max(0,(k==null?void 0:k.shadow)??1)/he,shadowSoftness:34*Ze(.6,1,c)*Math.max(.05,(k==null?void 0:k.shadowSoftness)??1),shadowOffset:22*Ze(.5,1,c)*Math.max(0,(k==null?void 0:k.shadowOffset)??1),shadowFlush:k==null?void 0:k.shadowFlush,strength:he,tune:k&&{rim:k.rim,rimWidth:k.rimWidth,fresnel:k.fresnel,inner:k.inner,reflection:k.reflection,caustic:k.caustic,mirror:k.mirror,bendCurve:k.bendCurve,bendDepth:k.bendDepth,saturation:k.saturation,frostEdge:k.frostEdge},color:ss(Q[0],Q[1],oe),border:Be?ss(Be[0],Be[1],oe):void 0,borderAlpha:X?Le:void 0,borderWidth:X?k==null?void 0:k.borderWidth:void 0,outline:X&&Ge?{...Ge,width:Math.max(0,(k==null?void 0:k.outlineWidth)??1)}:void 0,surface:G,edgeClear:.2,cursorLight:(k==null?void 0:k.cursorLight)??!0,pointerLight:!0,reflection:X?{height:Yt,live:n,paint:(ve,Te)=>{const Fe=M.getBoundingClientRect(),He={left:Fe.left+(Fe.width-A)/2-Ft,top:Fe.top+(Fe.height-D)/2-Vt,width:A+2*Ft+Gt,height:D+Vt+na};Dn(ve,(s?M.closest(s):null)??document.body,He,Te,{skip:Ne=>Ne===M||Ne.hasAttribute("data-glass-skip")||!!i&&Ne.matches(i),onStale:pe})}}:void 0,refraction:X?{paint:ve=>{ve.translate(Ft,Vt);const Te=Fi(G),Fe=Te!==Z.fill;Z.fill=Te,ve.fillStyle=Te,ve.fillRect(-Ft,-Vt,A+2*Ft+Gt,D+Vt+na);const He=(s?M.closest(s):null)??document.body,Ne=M.getBoundingClientRect(),De=Ne.left+(Ne.width-A)/2,Ie=Ne.top+(Ne.height-D)/2,ye=ve.canvas,mt=`${ye.width}:${ye.height}:${Math.round(De*2)}:${Math.round(Ie*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Ce=performance.now();Z.ctx||(Z.ctx=Z.canvas.getContext("2d"));const nt={left:De-Ft,top:Ie-Vt,right:De+A+Ft,bottom:Ie+D+na},gt=De-Z.lx+scrollX-Z.sx,et=Ie-Z.ly+scrollY-Z.sy,Ct=Z.pinned.filter(bt=>{const zt=bt.getBoundingClientRect();return zt.width>0&&zt.height>0&&zt.right>nt.left&&zt.left<nt.right&&zt.bottom>nt.top&&zt.top<nt.bottom}),Pt=scrollX===Z.sx&&scrollY===Z.sy?Ct.every(bt=>Z.painted.includes(bt)):Z.rigid&&!Ct.length&&!Z.pins.some(bt=>bt.right>gt-Ft&&bt.left<gt+A+Ft&&bt.bottom>et-Vt&&bt.top<et+D+na),Oe=!n&&Pt&&Z.size===`${ye.width}:${ye.height}`&&Math.abs(gt)<.05&&Math.abs(et)<.05,Ye=ve.getTransform(),Rt=mt!==Z.key,pa=!n&&Z.ex+Z.ey>0&&Pt&&Ye.a===Z.a&&Ye.d===Z.d&&gt-Ft>Z.box.left-.05&&et-Vt>Z.box.top-.05&&gt+A+Ft<Z.box.right+.05&&et+D+na<Z.box.bottom+.05,ea=Z.scrolled;Z.scrolled=!1,Z.near!==$e.near&&(Z.near=$e.near,Z.stale=!0);const ca=Ce-Z.at>(n?12:120),Oa=Oe&&ea,ge=!!Z.ctx&&(Z.stale||(pa?Fe:Rt&&!Oe||ca&&!Oa));if(clearTimeout(Z.timer),Z.timer=0,Z.ctx&&ge){Z.stale=!1,Z.key=mt,Z.at=Ce,Z.size=`${ye.width}:${ye.height}`,Z.lx=De,Z.ly=Ie,Z.sx=scrollX,Z.sy=scrollY;const bt=n?0:L,zt=n?0:p,ga=Math.round(bt*Ye.a),Zt=Math.round(zt*Ye.d);Z.ex=ga,Z.ey=Zt,Z.a=Ye.a,Z.d=Ye.d,Z.e=Ye.e,Z.f=Ye.f,Z.box={left:-Ft-bt,top:-Vt-zt,right:A+Ft+bt,bottom:D+na+zt};const it={left:nt.left-bt,top:nt.top-zt,right:nt.right+bt,bottom:nt.bottom+zt};(Z.canvas.width!==ye.width+2*ga||Z.canvas.height!==ye.height+2*Zt)&&(Z.canvas.width=ye.width+2*ga,Z.canvas.height=ye.height+2*Zt);const ot=Z.ctx;ot.setTransform(1,0,0,1,0,0),ot.clearRect(0,0,Z.canvas.width,Z.canvas.height),ot.setTransform(Ye.a,Ye.b,Ye.c,Ye.d,Ye.e+ga,Ye.f+Zt);const Bt={pinned:[],touched:!1,loose:!1};gs(ot,He,{origin:{left:De,top:Ie},region:it,pinnedIn:nt,skip:It=>{var wt;return It===M||It.hasAttribute("data-glass-skip")||!!((wt=$e.near)!=null&&wt.includes(It))||!!i&&It.matches(i)},onStale:()=>{Z.stale=!0,$e.dirty=!0,C.wake()},found:Bt}),Z.pinned=Bt.pinned,Z.rigid=!Bt.loose,Z.painted=[],Z.pins=[];for(const It of Bt.touched?Bt.pinned:[]){const wt=It.getBoundingClientRect();wt.width>0&&wt.height>0&&wt.right>nt.left&&wt.left<nt.right&&wt.bottom>nt.top&&wt.top<nt.bottom&&(Z.painted.push(It),Z.pins.push({left:wt.left-De,top:wt.top-Ie,right:wt.right-De,bottom:wt.bottom-Ie}))}}ve.save(),ve.setTransform(1,0,0,1,0,0);const Ke=pa&&!ge,oa=Ke?-Math.round(Z.ex+Z.a*gt+Z.e-Ye.e):-Z.ex,jt=Ke?-Math.round(Z.ey+Z.d*et+Z.f-Ye.f):-Z.ey;ve.drawImage(Z.canvas,oa,jt),ve.restore(),(Ke?!Oe||!ea&&Ce-Z.at>Gs.after:Oa&&ca&&!ge)&&Ii(bt=>Z.timer=bt,()=>{Z.stale=!0,$e.repaint=!0,C.wake()});const _a=`${ye.width}:${ye.height}:${oa}:${jt}`,Sa=_a!==Z.read;return Z.read=_a,Ke&&Sa&&(pr=Ce),ge||Fe||Sa},refract:Ze(44,37,c)*Math.max(0,(k==null?void 0:k.refraction)??1),magnify:Math.max(0,(k==null?void 0:k.magnify)??0),dispersion:Math.max(0,(k==null?void 0:k.dispersion)??.12),blurCenter:Math.max(0,(k==null?void 0:k.clearBlur)??.35),blurEdge:Math.max(0,(k==null?void 0:k.clearBlurEdge)??2.2),frost:ne(ce?((xe=k==null?void 0:k.dark)==null?void 0:xe.tint)??P:P),blur:m,blurMix:k==null?void 0:k.frostMix,radial:(k==null?void 0:k.bendMode)==="radial"?.065*Math.max(0,(k==null?void 0:k.refraction)??1):void 0,bezel:fa}:void 0,screenX:Ba.left+Ba.width/2,screenY:Ba.top+Ba.height/2,scale:Ba.width/Math.max(A*pt,.001)}},drawn:()=>{ut||(ut=!0,M.dataset.glassReady="")},lost:()=>{delete M.dataset.glassReady,$e.grow=1}},fe=()=>M.matches(":disabled, [aria-disabled='true']"),pe=()=>{$e.dirty=!0,C.wake()};S.current=pe,re.current=()=>{!d||M.matches(":disabled")||(I&&E.current==="merged"&&J.x>=Ro?j=!0:ie(),pe())},V.current=()=>{!d||M.matches(":disabled")||(Ee&&(tt.v+=Bs.x,yt.v+=Bs.y),Y=Math.max(0,K.current??So),C.light($e),pe())},Eo.set(M,()=>{C.light($e),pe()});const _e=()=>Eo.delete(M),be=()=>{!d||fe()||(Ae=!0,C.wake())},Se=()=>{Ae=!1,C.wake()},Pe=Ue=>{!d||Ue.pointerType!=="mouse"||fe()||(Ee=!0,pe())},je=()=>{Ae=!1,Ee=!1,pe()},Xe=(l?M.closest(l):null)??M;Xe!==M&&($e.pressArea=Xe),Xe.addEventListener("pointerdown",be),Xe.addEventListener("pointerup",Se),Xe.addEventListener("pointercancel",Se),Xe.addEventListener("pointerenter",Pe),Xe.addEventListener("pointerleave",je);const Ut=new IntersectionObserver(([Ue])=>{$e.visible=Ue.isIntersecting,pe()});Ut.observe(M);const Qt=new ResizeObserver(pe);Qt.observe(M),M.addEventListener("glass-measure",pe);const Dt=new MutationObserver(pe);Dt.observe(M,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});const da=Ue=>{const $t=Ue.target instanceof Element?Ue.target:null;if(!$t)Z.scrolled=!0;else if($t.contains(M))Z.stale=!0;else{const Nt=$t.getBoundingClientRect(),rt=R.getBoundingClientRect();if(!(Nt.right>rt.left&&Nt.left<rt.right&&Nt.bottom>rt.top&&Nt.top<rt.bottom))return}$e.repaint=!0,C.wake()};return X&&addEventListener("scroll",da,{passive:!0,capture:!0}),C.add($e),()=>{C.remove($e),clearTimeout(Z.timer),$.clearRect(0,0,R.width,R.height),Ut.disconnect(),Qt.disconnect(),M.removeEventListener("glass-measure",pe),Dt.disconnect(),removeEventListener("scroll",da,{capture:!0}),Xe.removeEventListener("pointerdown",be),Xe.removeEventListener("pointerup",Se),Xe.removeEventListener("pointercancel",Se),Xe.removeEventListener("pointerenter",Pe),Xe.removeEventListener("pointerleave",je),delete M.dataset.glassReady,delete M.dataset.glassTone,M.style.removeProperty("--glass-bend");for(const Ue of Qe)for(const $t of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Ue.el.style.removeProperty($t);R.style.scale="",S.current=null,V.current=null,re.current=null,_e()}},[t,s,n,L,p,g,i,l,u,d,v]),b.jsxs(b.Fragment,{children:[b.jsx(sn,{}),b.jsx("canvas",{ref:F,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}const Wi={sm:"h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",md:"h-10 gap-2 px-5 text-sm [&_svg]:size-4",lg:"h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",xl:"h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"},ji={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function ko({children:t,material:e="clear",size:a="md",icon:o,iconPosition:s="end",tint:n,pull:r=!0,asChild:i=!1,tempo:l,className:u="",type:d="button",...f}){const w=i?`${W.Children.only(t).props.className??""} ${u}`:u,B=`inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(w)?"":"rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${Wi[a]} ${ji[e]}`,z=F=>b.jsxs(b.Fragment,{children:[b.jsx(vs,{material:e,tint:n,pull:r}),o&&s==="start"&&b.jsx(ks,{children:o}),b.jsx(ks,{children:F}),o&&s==="end"&&b.jsx(ks,{children:o})]});if(i){const F=W.Children.only(t);return W.cloneElement(F,{...f,"data-glass-host":"","data-glass-tempo":l,className:`${B} ${F.props.className??""} ${u}`},z(F.props.children))}return b.jsx(Gr,{"data-glass-host":"","data-glass-tempo":l,type:d,className:`${B} ${u}`,...f,children:z(t)})}const At={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Xi=120,Hi=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Gi=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,_s=.19;function qi(t,e,a,o){const s=i=>i*t*Math.exp(-i/a)+e*Math.exp(-2*i/a);if(t*a/Math.E+e*Math.exp(-96/a)<_s)return 0;if(s(o)>=_s)return o;let n=Math.min(a,o);if(s(n)<_s)return n;let r=o;for(let i=0;i<24;i++){const l=(n+r)/2;s(l)>=_s?n=l:r=l}return r}let cs;function gr(){if(cs!==void 0)return cs;cs=null;const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),a=document.createElement("canvas"),o=a.getContext("2d");if(!e||!o)return null;const s=(d,f)=>{const w=e.createShader(d);return w?(e.shaderSource(w,f),e.compileShader(w),w):null},n=s(e.VERTEX_SHADER,Hi),r=s(e.FRAGMENT_SHADER,Gi),i=e.createProgram();if(!n||!r||!i)return null;if(e.attachShader(i,n),e.attachShader(i,r),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)){for(const d of[n,r])e.getShaderParameter(d,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(d));return null}e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const l=e.getAttribLocation(i,"aPos");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(i,"uPage"),0);const u={};for(const d of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])u[d]=e.getUniformLocation(i,d);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{Ca==null||Ca.end(),cs=null}),cs={canvas:t,gl:e,at:u,tex:null,tw:0,th:0,picture:a,ctx:o},cs}let Ca=null;const dn=t=>t*t*(3-2*t);function xr(t,e,a,o){if(!vr())return null;const s=Qa(),n=gr();if(!s||!n)return null;const{canvas:r,gl:i,at:l,picture:u,ctx:d}=n,f=Math.max(120,e.span??At.span),w=f*At.reach,v=Math.max(0,Math.floor(t.x-w)),B=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-w)),z=Math.min(innerWidth,Math.ceil(t.x+w)),F=Math.min(innerHeight,Math.ceil(t.y+w)),E=z-v,L=F-B;if(E<8||L<8)return null;const p=Math.min(2,devicePixelRatio||1),g=(Ca==null?void 0:Ca.gather)??0;Ca==null||Ca.end();const _=ce=>{var oe;return ce.hasAttribute("data-glass-skip")||!!((oe=e.skip)!=null&&oe.call(e,ce))};let S=!1;const V=()=>{S=!1,d.setTransform(p,0,0,p,0,0),d.fillStyle=xs(document.body),d.fillRect(0,0,E,L),gs(d,document.body,{origin:{left:v,top:B},region:{left:v,top:B,right:z,bottom:F},skip:_,onStale:()=>void(S=!0)}),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,u),i.generateMipmap(i.TEXTURE_2D)},K=()=>document.getAnimations().some(ce=>{var Me;if(ce.playState!=="running")return!1;const oe=(Me=ce.effect)==null?void 0:Me.target;if(!oe)return!1;for(let Ae=oe;Ae;Ae=Ae.parentElement)if(_(Ae))return!1;const le=oe.getBoundingClientRect();return le.width>0&&le.height>0&&le.right>v&&le.left<z&&le.bottom>B&&le.top<F});u.width=Math.round(E*p),u.height=Math.round(L*p),r.width=u.width,r.height=u.height,r.style.left=`${v}px`,r.style.top=`${B}px`,r.style.width=`${E}px`,r.style.height=`${L}px`,i.viewport(0,0,r.width,r.height),i.activeTexture(i.TEXTURE0),!n.tex||n.tw!==u.width||n.th!==u.height?(n.tex&&i.deleteTexture(n.tex),n.tex=i.createTexture(),i.bindTexture(i.TEXTURE_2D,n.tex),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texStorage2D(i.TEXTURE_2D,Math.floor(Math.log2(Math.max(u.width,u.height)))+1,i.RGBA8,u.width,u.height),n.tw=u.width,n.th=u.height):i.bindTexture(i.TEXTURE_2D,n.tex),V();let re=performance.now();const te=ne(f/600,.25,1),x=.5*w/Math.sqrt(At.tight);i.uniform2f(l.uRes,E,L),i.uniform1f(l.uDpr,p),i.uniform2f(l.uO,t.x-v,t.y-B),i.uniform1f(l.uSpan,f),i.uniform1f(l.uReach,w),i.uniform1f(l.uScale,te),i.uniform1f(l.uWidth,x);const R=At.pull,M=At.falloff*f,$=(e.haze??At.haze)*te;i.uniform2f(l.uLean,R,At.falloff),i.uniform4f(l.uWave,e.haze??At.haze,At.crest,At.trough,At.wake),i.uniform1f(l.uSplit,At.split);const C=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,X=Math.max(0,e.soft??0);let A="";const D=()=>{var Me;const ce=(Me=e.keep)==null?void 0:Me.getBoundingClientRect(),oe=ce?`${ce.left},${ce.top},${ce.width},${ce.height}`:"";if(!ce||oe===A)return;A=oe,i.uniform4f(l.uKeep,ce.left+ce.width/2-v,ce.top+ce.height/2-B,ce.width/2,ce.height/2),i.uniform1f(l.uKeepR,Math.min(ce.width/2,ce.height/2,C));const le=e.keep instanceof HTMLElement&&e.keep.offsetWidth?ce.width/e.keep.offsetWidth:1;i.uniform1f(l.uKeepSoft,X*le)};i.uniform4f(l.uKeep,0,0,0,0),i.uniform1f(l.uKeepR,0),i.uniform1f(l.uKeepSoft,0),D();const I=performance.now();let U=!1,ke=()=>{};const G=()=>{U||(U=!0,ke(),removeEventListener("scroll",Q,{capture:!0}),removeEventListener("resize",G),r.remove(),Ca===Be&&(Ca=null))},Q=()=>{o!=null&&o()||G()},Be={end:G,gather:g};Ca=Be;let Le=!0;const Ge=()=>{var xt;if(U)return!1;const ce=performance.now();o!=null&&o()||(S?V():ce-re>=Xi&&(re=ce,K()&&V())),(xt=e.keep)!=null&&xt.isConnected&&!(o!=null&&o())&&D();const oe=a(ce-I,g,w);if(!oe)return G(),!1;Be.gather=oe.gather;const le=oe.ring>0?w:qi(Math.abs(oe.gather)*R,Math.abs(oe.haze)*$,M,w);if(le<=0)return Le||(Le=!0,i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),!0;Le=!1,i.uniform1f(l.uGather,oe.gather),i.uniform1f(l.uHaze,oe.haze),i.uniform1f(l.uFront,oe.front),i.uniform1f(l.uRing,oe.ring),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT);const Me=Math.max(0,Math.floor((t.x-v-le-1)*p)),Ae=Math.min(r.width,Math.ceil((t.x-v+le+1)*p)),Ee=Math.max(0,Math.floor((t.y-B-le-1)*p)),ut=Math.min(r.height,Math.ceil((t.y-B+le+1)*p)),Z=Ae-Me<r.width||ut-Ee<r.height;return Z&&(i.enable(i.SCISSOR_TEST),i.scissor(Me,r.height-ut,Math.max(0,Ae-Me),Math.max(0,ut-Ee))),i.drawArrays(i.TRIANGLES,0,3),Z&&i.disable(i.SCISSOR_TEST),!0};return addEventListener("scroll",Q,{capture:!0,passive:!0}),addEventListener("resize",G),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),document.body.appendChild(r),ke=s.drive(Ge),{end:G,canvas:r}}function vr(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!Qa()&&!!gr()}function Yi(t,e={}){let a=1;const o=xr(t,e,(s,n,r)=>{if(s<At.in){const w=s/At.in;return a=n+(1-n)*dn(w)*w,{gather:a,haze:a,front:0,ring:0}}const i=s-At.in,l=ne(i/At.run);if(l>=1)return null;const u=a*Math.max(0,1-i/At.release)**2,d=(At.peek+(1-At.peek)*(1-(1-l)**2.4))*r,f=(1-l)**1.2*dn(ne(i/At.ramp))*dn(ne(i/At.ringIn));return{gather:u,haze:u,front:d,ring:f}});return o&&o.end}const Co=2;function Vi(t,e={}){let a=0,o=0,s=0,n=0,r=!1;const i=xr(t,e,(l,u,d)=>({gather:a,haze:o,front:s*d,ring:n}),()=>r);return i&&{lean:(l,u=l)=>{a=ne(l,0,Co),o=ne(u)},ripple:(l,u)=>{s=ne(l),n=ne(u,0,Co)},still:()=>void(r=!0),end:i.end,canvas:i.canvas}}const Fs={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}},br={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function Ki(t){for(const e in Fs)if(Fs[e]===t)return br[e];return t}const us={colour:.6,blur:.35,trail:.5};function Zi(t){const e={...t};return e.strength*=us.colour,e.rimStrength*=us.colour,e.hairlineOpacity*=us.colour,e.gatherGlow*=us.colour,e.blur*=us.blur,e.blurBehind*=us.trail,(t.palette===Fs.mono||t.palette===br.mono)&&(e.hairlineOpacity=0),e.palette=Ki(t.palette),e}function Qi(t){const e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:Fs.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:Fs.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function wr(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function zn(t,e,a,o){const s=(n,r,i)=>{const l=1-n;return 3*l*l*n*r+3*l*n*n*i+n*n*n};return n=>{if(n<=0)return 0;if(n>=1)return 1;let r=0,i=1;for(let l=0;l<24;l++){const u=(r+i)/2;s(u,t,a)<n?r=u:i=u}return s((r+i)/2,e,o)}}const yr=zn(.22,1,.36,1);let Ms=[.22,1,.36,1],Ao=yr;function Ji(t){const e=t.easeX1??.22,a=t.easeY1??1,o=t.easeX2??.36,s=t.easeY2??1;return e===.22&&a===1&&o===.36&&s===1?yr:((e!==Ms[0]||a!==Ms[1]||o!==Ms[2]||s!==Ms[3])&&(Ms=[e,a,o,s],Ao=zn(Math.min(Math.max(e,0),1),a,Math.min(Math.max(o,0),1),s)),Ao)}const Fo=zn(.42,0,.58,1),ia=(t,e,a)=>{const o=Math.min(Math.max((a-t)/(e-t),0),1);return o*o*(3-2*o)};function Mr(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}const Qs=60,el=1.4,tl=.22,al=.5,sl=100,nl=.45,ol=.2,rl=.55;function il(t,e,a,o,s,n,r){const i=wr(s),l=Math.min(Math.max(t,0),1)*i,u=l-s.anticipation,d=ia(0,Math.max(s.anticipation,.001),l),f=Math.min(Math.max(u/s.travel,0),1),w=Ji(s)(f),v=s.type==="center",B=s.type==="horizontal",z=v?1:el,F=e.x+e.w/2,E=e.y+e.h/2,L=Math.min(e.w,e.h)/2,p=B?e.h:e.w,g=v?0:Math.max(0,p/2-L),_=B?Math.PI/2:0,S=Math.cos(_),V=Math.sin(_);let K=0;const re=K*p/2*s.orientation,te=K*s.orientation*nl,x=_+te,R=ia(0,.45,w),M=Math.cos(x),$=Math.sin(x);let C=0;for(let Le=0;Le<4;Le++){const Ge=(Le&1?a:0)-F-re*S,ce=(Le&2?o:0)-E-re*V;C=Math.max(C,Math.hypot((M*Ge+$*ce)*z,-$*Ge+M*ce))}const X=C+(s.swell+Qs)*z,A=1-ia(ol,rl,f),D=L+Math.max(s.launchGap,0),I=u<0?D+s.inhale*(1-d):D+(X+sl-D)*w,U=Math.min(al*Math.max(s.gatherGlow,0),1),ke=L-s.rimSoftness,G=C+(s.rimSoftness+s.swell)*z,Q=r??Mr(),Be=ia(0,.1,w);return Q.ox=F+re*Be*S,Q.oy=E+re*Be*V,Q.tilt=_+te*Be,Q.spine=g*(1-R),Q.radius=I,Q.moved=w,Q.squash=1+(z-1)*ia(0,.5,w),Q.time=l,Q.energy=ia(0,.05,f)*A,Q.swell=s.swell*ia(0,.3,w),Q.width=a,Q.height=o,Q.gravity=s.pull*d*(1-ia(0,tl,u)),Q.glow=u<0?U*d:(U+(1-U)*ia(0,.07,f))*A,Q.clearRadius=ke+(G-ke)*Fo((u-s.linger)/Math.max(s.rimFade,.01)),Q.hairClearRadius=ke+(G-ke)*Fo((u-s.linger-s.hairlineLinger)/Math.max(s.hairlineFade,.01)),Q.rim=s.rimStrength*ia(0,.1,f)*(1-ia(.9,1,l/i)),Q.sparkle=ia(0,Math.max(s.anticipation,.001)*.35,l),Q.flying=Math.max(u,0),Q.launched=u>0,Q.hasCleared=I>X,Q.ring=v,Q.sideways=B,Q.hold=v?L:0,Q}const fs=7,ll=new Float32Array(fs*3),hn=(t,e,a)=>{const o=Math.sin(t*e+a)*43758.5453;return o-Math.floor(o)};function cl(t,e,a,o,s){const n=Math.max(e/2-o,0),r=Math.max(a/2-o,0),i=4*(n+r+.5*Math.PI*o),l=ll;for(let u=0;u<fs;u++){const d=hn(u,12.9898,1.3),f=hn(u,78.233,4.1),w=hn(u,39.425,2.7),v=i*(u+.35*d)/fs+t*(-22+44*f)*(1+2*s),B=i/fs*(.2+.25*w),z=(.25+.3*s)*Math.sin(t*(1.1+1.2*d)*(1+s)+u*2.4);l[u*3]=v,l[u*3+1]=B,l[u*3+2]=(.2+2.6*f)*(1+z)}return l}const ul=.22,dl=.3,$s=(t,e,a)=>{const o=Math.sin(t*12.9898+e*78.233+a*37.719)*43758.5453;return o-Math.floor(o)};function hl(t){const e=[];for(let a=0;a<Math.round(t.particleCount);a++){const o=a+1,s=r=>o*r%1,n=s(.5497004779);e.push({index:o,column:(s(.7548776662)*2-1)*.92,heading:s(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(s(.8191725134)),drift:15+50*s(.6710436067),sway:3+11*s(.4142135624),swayRate:2.5+3.5*s(.7320508076),twinkleRate:8+12*s(.2360679775),phase:s(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*s(.6457513111)),size:t.particleSize*(.55+.45*n*n),brightness:.3+.7*s(.6055512755),hop:.16+.14*s(.1231056256),hopOffset:s(.472135955)})}return e}function fl(t,e,a,o,s={x:0,y:0,a:0}){const n=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),r=t.brightness*(.7+.3*n),i=Math.min(Math.max(o.particleSpread,0),1),l=a.x+a.w/2,u=a.y+a.h/2;if(!e.launched){const p=e.time/t.hop+t.hopOffset,g=Math.floor(p),_=p-g,S=ia(0,.25,_)*(1-ia(.55,1,_)),V=1-ia(o.anticipation*.75,o.anticipation,e.time),K=e.sparkle*S*V*r*o.gatherDots;if(e.ring){const Q=$s(t.index,g,1)*2*Math.PI,Be=Math.min(a.w,a.h)/2+o.particleGap+o.particleFlight,Ge=Be+Math.max(o.particleReach-Be,0)*$s(t.index,g,2)-o.particleFlight*_*_;return s.x=l+Math.cos(Q)*Ge,s.y=u+Math.sin(Q)*Ge,s.a=K,s}const re=(e.sideways?a.h:a.w)/2,te=(e.sideways?a.w:a.h)/2,x=($s(t.index,g,1)*2-1)*(re+24),R=o.particleGap+o.particleFlight,M=R+Math.max(o.particleReach-R,0)*$s(t.index,g,2),$=Math.min(a.w,a.h)/2,C=te+M,X=Math.min(Math.max(x,-re+$),re-$),A=e.sideways?l+C:l+x,D=e.sideways?u+x:u-C,I=(e.sideways?l+te:l+X)-A,U=(e.sideways?u+X:u-te)-D,ke=Math.max(Math.hypot(I,U),1),G=o.particleFlight*_*_;return s.x=A+I/ke*G,s.y=D+U/ke*G,s.a=K,s}const f=(1-ia(t.life*.55,t.life,e.flying))*r,w=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){const p=Math.min(a.w,a.h)/2,g=p+((e.radius-p)*t.pace+t.drift*e.flying)*i,_=Math.cos(t.heading),S=Math.sin(t.heading);return s.x=e.ox+_*g-S*w,s.y=e.oy+S*g+_*w,s.a=f,s}const v=Math.min(a.w,a.h)/2,B=1+ul*e.moved*t.pace*i,z=t.column*(e.sideways?a.h:a.w)/2*B+w,F=(v+(e.radius-v)*t.pace*i)*(1-dl*t.column*t.column)+t.drift*e.flying*i,E=Math.cos(e.tilt),L=Math.sin(e.tilt);return s.x=e.ox+E*z+L*F,s.y=e.oy+L*z-E*F,s.a=f,s}function fn(t){const e=l=>{const u=l/255;return u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)},[a,o,s]=[e(t[0]),e(t[1]),e(t[2])],n=Math.cbrt(.4122214708*a+.5363325363*o+.0514459929*s),r=Math.cbrt(.2119034982*a+.6806995451*o+.1073969566*s),i=Math.cbrt(.0883024619*a+.2817188376*o+.6299787005*s);return[.2104542553*n+.793617785*r-.0040720468*i,1.9779984951*n-2.428592205*r+.4505937099*i,.0259040371*n+.7827717662*r-.808675766*i]}const pn=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,pl=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,ml=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,gl=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[${fs}];
out vec4 outColor;

const float coverZone = ${Qs.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${fs}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,xl=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,vl=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function Lo(t,e,a){const o=t.createShader(e);if(t.shaderSource(o,a),t.compileShader(o),!t.getShaderParameter(o,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(o)}`);return o}function Ns(t,e,a){const o=t.createProgram();if(t.attachShader(o,Lo(t,t.VERTEX_SHADER,e)),t.attachShader(o,Lo(t,t.FRAGMENT_SHADER,a)),t.bindAttribLocation(o,0,"aPos"),t.bindAttribLocation(o,0,"aDot"),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(o)||"link");const s=new Map;return{p:o,loc:r=>(s.has(r)||s.set(r,t.getUniformLocation(o,r)),s.get(r))}}const bl=["uC0","uC1","uC2","uR0","uR1","uR2"],es=7;function Po(t){const e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}class wl{constructor(e,a={}){this.canvas=e,this.screens={content:null,revealed:null},this.blank=null,this.sizePt={w:1,h:1},this.farBlur=-1,this.field=new Float32Array(19),this.dotsSize=0,this.pal=new Float32Array(27),this.palKey=null,this.ahead=new Float32Array(3),this.behind=new Float32Array(3),this.scratches=new Map,this.alpha=!!a.alpha;const o=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!o,this.gl=o,!o){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Ns(o,pn,gl),this.blur=Ns(o,pn,pl),this.copy=Ns(o,pn,ml),this.dot=Ns(o,xl,vl),this.quad=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.quad),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),this.dots=o.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,a,o,s=!1){const n=this.gl,r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o?n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,o):n.texImage2D(n.TEXTURE_2D,0,n.RGBA,e,a,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,s?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),s&&n.generateMipmap(n.TEXTURE_2D),r}target(e,a){const o=this.gl,s=this.texture(e,a),n=o.createFramebuffer();return o.bindFramebuffer(o.FRAMEBUFFER,n),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,s,0),{tex:s,fb:n,w:e,h:a}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){const a=this.gl;a.useProgram(e.p),a.bindBuffer(a.ARRAY_BUFFER,this.quad),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a.drawArrays(a.TRIANGLE_STRIP,0,4)}blurred(e,a,o,s,n){const r=this.gl,i=a/this.sizePt.w,l=s*i,u=Math.max(1,Math.round(l/5)),d=Math.max(1,Math.round(a/u)),f=Math.max(1,Math.round(o/u));let w=n;(!w||w.w!==d||w.h!==f)&&(this.drop(w),w=this.target(d,f));const v=this.scratch(d,f);r.viewport(0,0,d,f),r.bindFramebuffer(r.FRAMEBUFFER,w.fb),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,e),r.useProgram(this.copy.p),r.uniform1i(this.copy.loc("uTex"),0),r.uniform1f(this.copy.loc("uLod"),Math.log2(u)),this.quadDraw(this.copy);const B=l/u;return r.useProgram(this.blur.p),r.uniform1i(this.blur.loc("uTex"),0),r.uniform1f(this.blur.loc("uSigma"),Math.max(B,.01)),r.bindFramebuffer(r.FRAMEBUFFER,v.fb),r.bindTexture(r.TEXTURE_2D,w.tex),r.uniform2f(this.blur.loc("uStep"),1/d,0),this.quadDraw(this.blur),r.bindFramebuffer(r.FRAMEBUFFER,w.fb),r.bindTexture(r.TEXTURE_2D,v.tex),r.uniform2f(this.blur.loc("uStep"),0,1/f),this.quadDraw(this.blur),r.bindFramebuffer(r.FRAMEBUFFER,null),w}scratch(e,a){const o=`${e}x${a}`;let s=this.scratches.get(o);return s||(s=this.target(e,a),this.scratches.set(o,s)),s}setScreen(e,a,o,s,n="content"){if(!this.ok)return;const r=this.gl,{w:i,h:l}=Po(e);this.sizePt.w=a,this.sizePt.h=o;let u=this.screens[n];u&&(u.w!==i||u.h!==l)&&(this.dropScreen(u),u=null),u?(r.bindTexture(r.TEXTURE_2D,u.sharp),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e),r.generateMipmap(r.TEXTURE_2D)):u={sharp:this.texture(i,l,e,!0),near:null,far:null,w:i,h:l},u.near=this.blurred(u.sharp,u.w,u.h,es,u.near),u.far=this.blurred(u.sharp,u.w,u.h,Math.max(s,es),u.far),this.screens[n]=u,this.farBlur=s}setSize(e,a){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(a,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,a,o,s){if(!this.ok)return;const n=this.screens[e];if(!n)return;const{w:r,h:i}=Po(a);if(o<0||s<0||o+r>n.w||s+i>n.h)return;const l=this.gl;l.bindTexture(l.TEXTURE_2D,n.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,o,s,l.RGBA,l.UNSIGNED_BYTE,a),l.generateMipmap(l.TEXTURE_2D)}reblur(e){if(!this.ok)return;const a=this.screens[e];a&&(a.near=this.blurred(a.sharp,a.w,a.h,es,a.near),a.far=this.blurred(a.sharp,a.w,a.h,Math.max(this.farBlur,es),a.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(const a of[this.screens.content,this.screens.revealed])a&&(a.far=this.blurred(a.sharp,a.w,a.h,Math.max(e,es),a.far))}}clear(){if(!this.ok)return;const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){const e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,a,o,s,n={}){if(!this.ok)return;const r=this.screens.content;if(!r&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}const i=n.same?r:this.screens.revealed??r,l=this.gl,u=this.canvas.width,d=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,u,d),l.disable(l.BLEND);const f=this.main;l.useProgram(f.p);const w=r?null:this.blankTexture();for(let g=0;g<6;g++){const _=g<3?r:i,S=_?g%3===0?_.sharp:g%3===1?_.near.tex:_.far.tex:w;l.activeTexture(l.TEXTURE0+g),l.bindTexture(l.TEXTURE_2D,S),l.uniform1i(f.loc(bl[g]),g)}l.uniform2f(f.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(f.loc("uPx"),u,d);const v=!!e;if(l.uniform1i(f.loc("uLive"),v?1:0),!e){l.uniform1i(f.loc("uRevealed"),0),this.quadDraw(f);return}const B=r?Math.min(Math.max(n.gain??1,0),1):0,z=e.energy*B,F=e.gravity*B,E=this.field;E[0]=e.ox,E[1]=e.oy,E[2]=e.spine,E[3]=e.radius,E[4]=e.squash,E[5]=e.time,E[6]=z,E[7]=e.swell,E[8]=e.width,E[9]=e.height,E[10]=F,E[11]=e.glow,E[12]=e.clearRadius,E[13]=e.rim,E[14]=e.tilt,E[15]=e.ring?1:0,E[16]=e.hold,E[17]=e.launched?1:0,E[18]=e.hairClearRadius,l.uniform1fv(f.loc("uF"),E);const L=z>0;l.uniform1i(f.loc("uContent"),e.hasCleared?0:1),l.uniform1i(f.loc("uRevealed"),e.launched?1:0),l.uniform1i(f.loc("uLens"),L||F>0?1:0),l.uniform1i(f.loc("uSame"),n.same||i===r?1:0),l.uniform1i(f.loc("uRound"),n.round?1:0),l.uniform1f(f.loc("uFloor"),Math.min(Math.max(n.floor??(this.alpha?0:1),0),1)),l.uniform1f(f.loc("uRelease"),Math.max(n.release??0,0)),l.uniform1f(f.loc("uAmplitude"),a.amplitude),l.uniform1f(f.loc("uLensWidth"),a.lensWidth),l.uniform1f(f.loc("uAberration"),a.aberration),l.uniform1f(f.loc("uBlur"),L?Math.max(a.blur,es):0),l.uniform1f(f.loc("uBlurAhead"),a.blurAhead),l.uniform1f(f.loc("uBlurBehind"),a.blurBehind),l.uniform1f(f.loc("uNear"),es);const p=Math.min(a.palette.colors.length,9);if(this.palKey!==a.palette){this.palKey=a.palette;for(let g=0;g<p;g++)this.pal.set(fn(a.palette.colors[g]),g*3);this.ahead.set(fn(a.palette.ahead)),this.behind.set(fn(a.palette.behind))}if(l.uniform3fv(f.loc("uPal"),this.pal),l.uniform1i(f.loc("uPalCount"),Math.max(p,1)),l.uniform3fv(f.loc("uAhead"),this.ahead),l.uniform3fv(f.loc("uBehind"),this.behind),l.uniform1f(f.loc("uLead"),a.lead),l.uniform1f(f.loc("uTail"),a.tail),l.uniform1f(f.loc("uStrength"),a.strength),l.uniform1f(f.loc("uRimWidth"),a.rimWidth),l.uniform1f(f.loc("uRimSoftness"),a.rimSoftness),l.uniform1f(f.loc("uCorner"),a.cornerRadius),l.uniform1f(f.loc("uUneven"),a.rimUnevenness),l.uniform1f(f.loc("uPulse"),a.rimPulse),l.uniform1f(f.loc("uHairW"),a.hairlineWidth),l.uniform1f(f.loc("uHairO"),a.hairlineOpacity),l.uniform1f(f.loc("uHairWhite"),a.hairlineWhite),l.uniform1f(f.loc("uLight"),n.light?1:0),l.uniform3fv(f.loc("uLumps"),o),this.quadDraw(f),s&&s.count>0){const g=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(g.p),l.uniform2f(g.loc("uSize"),this.sizePt.w,this.sizePt.h);const _=u/this.sizePt.w;l.uniform1f(g.loc("uScale"),_),l.uniform1f(g.loc("uLight"),n.light?1:0),l.uniform1f(g.loc("uPoint"),Math.ceil((a.particleSize+1)*_)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<s.data.length&&(l.bufferData(l.ARRAY_BUFFER,s.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=s.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,s.data,0,s.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,s.count),l.disable(l.BLEND)}}prime(e,a,o,s,n={}){if(!this.ok)return;const r=this.gl;r.enable(r.SCISSOR_TEST),r.scissor(0,0,1,1),this.render(e,a,o,s,n),r.disable(r.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;const e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(const a of this.scratches.values())this.drop(a);this.scratches.clear();for(const a of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(a.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}}const yl=["top","bottom","left","right","center"],Er={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},Ml=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,Sr=200,Js=["pointerdown","wheel","keydown"],El=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,Sl=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`;let ds;function Rl(){if(ds!==void 0)return ds;ds=null;const t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!e)return null;const a=(l,u)=>{const d=e.createShader(l);return d?(e.shaderSource(d,u),e.compileShader(d),d):null},o=a(e.VERTEX_SHADER,El),s=a(e.FRAGMENT_SHADER,Sl),n=e.createProgram();if(!o||!s||!n)return null;if(e.attachShader(n,o),e.attachShader(n,s),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(s)),null;e.useProgram(n),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const r=e.getAttribLocation(n,"a");e.enableVertexAttribArray(r),e.vertexAttribPointer(r,2,e.FLOAT,!1,0,0);const i={};for(const l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])i[l]=e.getUniformLocation(n,l);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),ds=void 0}),Rr(),ds={canvas:t,gl:e,at:i,hue:Math.random()*.4,born:performance.now()},ds}function Rr(){if(document.querySelector("style[data-sweep-css]"))return;const t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=Ml,document.head.appendChild(t)}function en(t){const e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT);let a=e.nextNode();for(;a;){let o=!0;if(!t.has(a)&&!a.hasAttribute("data-glass-gather")&&!a.hasAttribute("data-sweep-band")){const s=getComputedStyle(a),n=s.getPropertyValue("view-transition-name");n&&n!=="none"&&(a.setAttribute("data-sweep-unnamed",""),t.add(a)),o=s.display!=="none"}a=o?e.nextNode():Tl(e)}}function Tl(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function Tr(t){for(const e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}let Es;const kl=393*852,Cl=9e6,Al={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Fl(){if(Es!==void 0)return Es;Es=null;const t=document.createElement("canvas"),e=new wl(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";const a=()=>{const s=document.createElement("canvas");return s.setAttribute("aria-hidden","true"),s.setAttribute("data-glass-skip",""),s.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",s},o={canvas:t,renderer:e,pictures:[a(),a()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(const s of o.pictures)s.remove();Es=void 0}),Rr();try{const s=document.createElement("style");s.setAttribute("data-sweep-cut",""),document.head.appendChild(s);const n=s.sheet;n&&(n.insertRule("html[data-sweep]::view-transition-old(root) {}",0),n.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),o.cut=[n.cssRules[0],n.cssRules[1]])}catch{}return Es=o,o}const Ll=t=>{const[e,a,o]=Cr(t);return[e*255,a*255,o*255]},Ds=(t,e,a)=>[t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a,t[2]+(e[2]-t[2])*a];function Pl(t,e){if(t){const[o,s,n,r]=[0,1,2,3].map(i=>Ll(t[i%t.length]));return{colors:[s,n,o,r,s,Ds(n,r,.5),Ds(s,o,.5)],ahead:r,behind:o}}const a=o=>[0,1,2].map(s=>ne(e.a[s]+e.b[s]*Math.cos(2*Math.PI*(e.c[s]*o+e.d[s])))*255);return{colors:[0,1,2,3,4,5,6].map(o=>a(o/7)),ahead:Ds(a(.2),[255,255,255],.45),behind:Ds(a(.7),[0,0,0],.3)}}let ts=null;function Bl(t){if(!ts){const n=document.createElement("canvas");n.width=n.height=1,ts=n.getContext("2d",{willReadFrequently:!0})}if(!ts)return!1;ts.clearRect(0,0,1,1),ts.fillStyle=t,ts.fillRect(0,0,1,1);const[e,a,o]=ts.getImageData(0,0,1,1).data,s=n=>(n/=255)<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4);return .2126*s(e)+.7152*s(a)+.0722*s(o)>.3}function _l({point:t,keep:e,under:a,span:o,above:s,work:n,change:r,S:i,from:l,colors:u,taken:d,engine:f,w}){os=!0;const v=e instanceof HTMLElement?e:null,B=v!=null&&v.contains(document.activeElement)?document.activeElement:null;v&&(v.inert=!0);const z=()=>{!v||!v.inert||(v.inert=!1,B!=null&&B.isConnected&&document.activeElement===document.body&&B.focus({preventScroll:!0}))},{canvas:F,renderer:E,pictures:L}=w,p=document.documentElement,g=innerWidth,_=innerHeight,S=d!=null&&d.lean.canvas.isConnected?d:null,V=!S;let K=S?S.lean:V?null:Fr(t,o,e,s);const re=(S==null?void 0:S.gather)??0,te=(S==null?void 0:S.haze)??0,x=Lr(e,t,i.sink,re),R=()=>i.beat>0?ps(i.beat):void 0,M=l==="center",$=M?"center":l==="left"||l==="right"?"horizontal":"vertical",C=l==="right",X=l==="top",A=ne(Math.sqrt(g*_/kl),.6,2.2),D=g/A,I=_/A,U=Qi($),ke=U;for(const[fe,pe]of Object.entries({...M&&!V?Al:null,...i.wave}))typeof pe=="number"&&Number.isFinite(pe)&&(ke[fe]=pe);U.palette=Pl(u,i.palette),U.cornerRadius=0,U.hairlineWidth/=Math.sqrt(A),U.particleSize/=Math.sqrt(A);const G=Bl(xs(document.body)),Q=G?Zi(U):U,Be=wr(Q),Le=hl(Q),Ge={data:new Float32Array(Le.length*3),count:0},ce=Mr(),oe={x:0,y:0,a:0},le=M&&(a!=null&&a.isConnected)?a.getBoundingClientRect():null,Me=C?g-t.x:t.x,Ae=X?_-t.y:t.y;let Ee;if(M)Ee=le&&le.width>0?{x:le.left,y:le.top,w:le.width,h:le.height}:{x:Me-29*A,y:Ae-29*A,w:58*A,h:58*A};else if($==="horizontal"){const fe=_-48*A;Ee={x:-20*A,y:(_-fe)/2,w:40*A,h:fe}}else{const fe=g-48*A;Ee={x:(g-fe)/2,y:_-20*A,w:fe,h:40*A}}const ut={x:Ee.x/A,y:Ee.y/A,w:Ee.w/A,h:Ee.h/A},Z=Math.min(2,devicePixelRatio||1,Math.sqrt(Cl/(g*_))),xt=Math.max(1,Math.round(g*Z)),tt=Math.max(1,Math.round(_*Z)),yt=fe=>fe.hasAttribute("data-glass-skip")||fe===e,vt=(fe,pe)=>{const _e=L[fe];_e.isConnected||document.body.appendChild(_e),(_e.width!==xt||_e.height!==tt)&&(_e.width=xt,_e.height=tt);const be=_e.getContext("2d");return be?(be.setTransform(C?-Z:Z,0,0,X?-Z:Z,C?xt:0,X?tt:0),be.globalAlpha=1,be.fillStyle=xs(document.body),be.fillRect(0,0,g,_),gs(be,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:g,bottom:_},skip:yt}),E.setScreen(_e,D,I,Q.blur,pe),!0):!1};F.width=xt,F.height=tt,F.style.width=`${g}px`,F.style.height=`${_}px`,F.style.transform=C||X?`scale(${C?-1:1}, ${X?-1:1})`:"",E.clear();const J=(fe=0,pe=0)=>{const _e=ce.radius-Qs;if(_e<=0)return"none";const be=[],Se=(Xe,Ut)=>be.push(`${(Xe-fe).toFixed(1)}px ${(Ut-pe).toFixed(1)}px`);for(const[Xe,Ut]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])Se(Xe*g,Ut*_);const Pe=Math.cos(ce.tilt),je=Math.sin(ce.tilt);for(let Xe=0;Xe<=56;Xe++){const Ut=Xe/56*Math.PI*2,Qt=((Math.cos(Ut)>=0?ce.spine:-ce.spine)+_e*Math.cos(Ut))/ce.squash,Dt=_e*Math.sin(Ut),da=(ce.ox+Pe*Qt-je*Dt)*A,Ue=(ce.oy+je*Qt+Pe*Dt)*A;Se(C?g-da:da,X?_-Ue:Ue)}return`polygon(evenodd, ${be.join(", ")})`},Qe=Qs+Q.swell+12;let ze="waiting";const aa=performance.now();let dt=0,at=0,qe=0,Mt=1,Je={gather:re,haze:te},Tt=!1,Y=null,ue=null;const j=new Set,ie=()=>{for(const fe of w.cut??[])fe.style.clipPath=""},me=()=>{const fe=!!Y&&!ce.hasCleared;Y==null||Y.skipTransition(),K==null||K.end(),K=null,z(),fe&&Tt&&(Tt=!1,vt(1,"content"))},Ve=fe=>{me(),fe instanceof PointerEvent&&fe.isPrimary&&fe.button===0&&Ar(fe)},Re=()=>{Y=null,ue==null||ue.cancel(),ue=null,ie();for(const fe of Js)removeEventListener(fe,Ve,!0);p.removeAttribute("data-sweep"),Tr(j),e==null||e.removeAttribute("data-sweep-kept"),ze==="run"&&me()},Et=()=>{qe=performance.now(),Mt=Je.gather,ze="run"},ct=fe=>fe.catch(()=>{}).then(()=>{me(),Tt=!1,vt(0,"content"),requestAnimationFrame(Et)}),we=()=>{ze="turn",K==null||K.still(),vt(0,"content"),document.body.appendChild(F),en(j),p.setAttribute("data-sweep",""),le&&(e==null||e.setAttribute("data-sweep-kept",""));let fe=Promise.resolve(),pe=!1;const _e=document.startViewTransition(async()=>{fe=Promise.resolve().then(r),pe=!await Promise.race([fe.then(()=>!0,()=>!0),ps(Sr).then(()=>!1)]),pe||(Tt=vt(1,"revealed"),en(j))});Y=_e,_e.finished.catch(()=>{}).then(Re),_e.ready.then(()=>{if(pe){_e.skipTransition(),ct(fe);return}if(le)try{ue=p.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),ue.pause()}catch{}for(const be of Js)addEventListener(be,Ve,{capture:!0,passive:!0});Et()},()=>void ct(fe))},We=()=>{K==null||K.end(),K=null,x.end(),Y==null||Y.skipTransition(),ie(),E.lost||E.clear(),F.remove(),os=!1,z()};Promise.all([n,ps(V?0:i.gather)]).then(R).then(()=>{dt=performance.now(),at=Je.gather,ze="snap"},We);const $e=le?Math.max(...[le.left,le.right].flatMap(fe=>[le.top,le.bottom].map(pe=>Math.hypot(fe-(le.left+le.width/2),pe-(le.top+le.height/2))))):0;return f.drive(()=>{if(!os)return!1;const fe=performance.now();let{gather:pe,haze:_e}=Je;if(V&&ze==="snap")return we(),!0;if(V&&ze==="waiting")return!0;if(ze==="waiting"||ze==="snap"){const be=ne((fe-aa)/(i.gather+i.beat));if(pe=re+Math.max(0,i.hold-re)*Aa(be)*be,_e=te,ze==="snap"){const Se=Math.max(i.strike,at),Pe=Se>0?i.snap*(1-at/Se):0,je=Pe>0?ne((fe-dt)/Pe):1;if(pe=at+(Se-at)*kr(je),_e=te+(1-te)*Aa(je),je>=1)return Je={gather:pe,haze:_e},K==null||K.lean(pe,_e),x.to(pe),we(),!0}}else if(ze==="run"){if(E.lost)return We(),!1;const be=fe-qe,Se=ne(be/(Be*1e3)),Pe=Math.max(0,1-Math.max(0,be-Q.anticipation*1e3)/Math.max(1,i.letGo))**2;if(pe=Mt*Pe,_e=Math.min(1,Mt)*Pe,Se>=1)return We(),!1;if(il(Se,ut,D,I,Q,null,ce),Y){if(ce.hasCleared)me();else if(w.cut){w.cut[0].style.clipPath=J();const Xe=K==null?void 0:K.canvas.getBoundingClientRect();w.cut[1].style.clipPath=Xe?J(Xe.left,Xe.top):""}ue&&(ue.currentTime=Aa(ne((ce.radius*A-$e-24)/(.3*_)))*1e3)}let je=0;for(const Xe of Le)fl(Xe,ce,ut,Q,oe),!(oe.a<=.002)&&(Ge.data[je*3]=oe.x,Ge.data[je*3+1]=oe.y,Ge.data[je*3+2]=Math.floor(Xe.size*10)+Math.min(oe.a,.999),je++);Ge.count=je,E.setSize(D,I),E.setBlur(Q.blur),E.render(ce,Q,cl(Se*Be,D,I,0,Q.rimPulse),Ge,{floor:0,gain:1,round:!0,same:!Tt,light:G,release:Tt?Qe:0})}return Je={gather:pe,haze:_e},K==null||K.lean(pe,_e),x.to(pe),!0}),!0}const Aa=t=>t*t*(3-2*t),kr=t=>1-(1-t)**3,Cr=t=>{const e=t.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(a>>16)/255,(a>>8&255)/255,(a&255)/255]},ps=t=>new Promise(e=>setTimeout(e,t));function Ar(t){const e=s=>{var r;if(o(),s.target!==document.documentElement)return;const n=document.elementFromPoint(t.clientX,t.clientY);!(n instanceof HTMLElement)||n===document.documentElement||(s.stopImmediatePropagation(),(r=n.closest("a[href], button, input, select, textarea, summary, [tabindex]"))==null||r.focus({preventScroll:!0}),n.click())},a=setTimeout(()=>o(),1500),o=()=>{clearTimeout(a),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function $l({zone:t,along:e,lag:a,center:o,sideways:s,far:n}){var F;const l=a+t,u=Math.ceil((l+t+1.5*e)/4),d=u*4,f=document.createElement("canvas");f.width=s?u:96,f.height=s?96:u;const w=f.getContext("2d");if(!w)return null;const v=w.createImageData(f.width,f.height);for(let E=0;E<96;E++){const L=ne(((E+.5)/96-o)/.5,-1,1),p=l-a*L*L;for(let g=0;g<u;g++){const _=ne(((g+.5)*4-p+t)/(2*t)),S=n?u-1-g:g;v.data[(s?E*f.width+S:S*f.width+E)*4+3]=Math.round(255*_*_*(3-2*_))}}w.putImageData(v,0,0);const B=f.toDataURL("image/png"),z=new Image;return z.src=B,(F=z.decode)==null||F.call(z).catch(()=>{}),{url:B,length:d,crest:l,read:z}}let os=!1;const Nl=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Fr=(t,e,a,o)=>Vi(t,{span:e??Math.min(innerWidth,innerHeight),keep:a,soft:Dl(a),above:o,skip:a&&(s=>s===a)}),Dl=t=>{if(!(t!=null&&t.hasAttribute("data-sweep-keep")))return 0;const e=getComputedStyle(t);return Math.max(0,Math.min(parseFloat(e.paddingTop),parseFloat(e.paddingRight),parseFloat(e.paddingBottom),parseFloat(e.paddingLeft))||0)};function Lr(t,e,a,o){const s=a>0&&t instanceof HTMLElement?t:null;if(!s)return{to:i=>{},end:()=>{}};const n=s.getBoundingClientRect(),r={origin:s.style.transformOrigin,transform:s.style.transform};return s.style.transformOrigin=`${e.x-n.left}px ${e.y-n.top}px`,{to:i=>void(s.style.transform=`scale(${(1/(1+a*At.pull*Math.max(0,i-o))).toFixed(4)})`),end:()=>{s.style.transformOrigin=r.origin,s.style.transform=r.transform}}}let Bo=null;function zl({at:t,keep:e,under:a=e,span:o,above:s,tune:n,work:r,change:i,...l}){const u={...Er,...n},d=l.from??u.from,f=l.colors!==void 0?l.colors:u.colors,w=Bo;Bo=null;const v=Nl()&&!os?Qa():null,B=v&&u.look==="wave"?Fl():null;if(v&&B)return _l({point:t,keep:e,under:a,span:o,above:s,work:r,change:i,S:u,from:d,colors:f!=null&&f.length?f:null,taken:w,engine:v,w:B});const z=v&&Rl();if(!v||!z)return w==null||w.lean.end(),!1;os=!0;const F=e instanceof HTMLElement?e:null,E=F!=null&&F.contains(document.activeElement)?document.activeElement:null;F&&(F.inert=!0);const{canvas:L,gl:p,at:g}=z,_=document.documentElement,S=innerWidth,V=innerHeight,K=Math.min(2,devicePixelRatio||1),re=w!=null&&w.lean.canvas.isConnected?w:null;let te=re?re.lean:Fr(t,o,e,s);const x=(re==null?void 0:re.gather)??0,R=(re==null?void 0:re.haze)??0,M=Lr(e,t,u.sink,x),$=()=>u.beat>0?ps(u.beat):void 0,C=f!=null&&f.length?f:null,X=d==="center",A=d==="left"||d==="right",D=d==="bottom"||d==="right",I=u.wake>0&&!!C,U=Math.max(.2,u.linger),ke=I?U:Math.max(.2,Math.sqrt(4.6/u.tight)),G=Math.hypot(Math.max(t.x,S-t.x),Math.max(t.y,V-t.y))/V,Q=X?{start:0,end:G+ke}:{start:-.2,end:1+ke+u.curve},Be=ne(A?t.y/V:t.x/S),Le=(we,We)=>{const $e=D?1-We:We;return A?[$e*S,we*V]:[we*S,$e*V]},Ge=(we,We=0,$e=0)=>{const fe=Q.start+(Q.end-Q.start)*we,pe=[],_e=(be,Se)=>pe.push(`${(be-We).toFixed(1)}px ${(Se-$e).toFixed(1)}px`);if(X){const be=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(const[Se,Pe]of be)_e(Se*S,Pe*V);for(let Se=0;Se<=48;Se++){const Pe=Se/48*Math.PI*2;_e(t.x+Math.cos(Pe)*fe*V,t.y+Math.sin(Pe)*fe*V)}return`polygon(evenodd, ${pe.join(", ")})`}for(let be=0;be<=32;be++){const Se=-.02+1.04*be/32,Pe=ne((Se-Be)/.5,-1,1);_e(...Le(Se,fe-u.curve*Pe*Pe))}return _e(...Le(1.02,fe+3)),_e(...Le(-.02,fe+3)),`polygon(${pe.join(", ")})`},ce=A?S:V,oe=X?0:Math.max(0,u.soft)*.5*ce/Math.sqrt(u.tight),le=oe>0?$l({zone:oe,along:ce,lag:u.curve*ce,center:Be,sideways:A,far:D}):null,Me=((X?G:1+u.curve+oe/ce)-Q.start)/(Q.end-Q.start);L.width=Math.round(S*K),L.height=Math.round(V*K),L.style.width=`${S}px`,L.style.height=`${V}px`,p.viewport(0,0,L.width,L.height),p.uniform2f(g.uRes,L.width,L.height),p.uniform1f(g.uTight,u.tight),p.uniform2f(g.uTravel,Q.start,Q.end),p.uniform1f(g.uHue,z.hue),p.uniform1f(g.uBrightness,_.getAttribute("data-theme")==="dark"?u.dim:u.brightness),p.uniform1f(g.uSwell,u.swell),p.uniform1f(g.uCurve,u.curve),p.uniform1f(g.uCenter,Be),p.uniform1f(g.uFrom,yl.indexOf(d)),p.uniform2f(g.uOrigin,t.x*K,t.y*K),p.uniform1f(g.uEdge,u.edge*K),p.uniform1f(g.uTones,u.tones),p.uniform1f(g.uWake,u.wake*K),p.uniform1f(g.uLine,Math.max(.5,u.line)*K),p.uniform1f(g.uDots,u.dots),p.uniform1f(g.uDpr,K),p.uniform1f(g.uLinger,U);const Ae=X&&a?a.getBoundingClientRect():null,Ee=()=>{const we=a!=null&&a.isConnected?a.getBoundingClientRect():null;if(!a||!we||we.width<=0)return;const We=Math.min(we.width/2,we.height/2,parseFloat(getComputedStyle(a).borderTopLeftRadius)||0);p.uniform4f(g.uUnder,(we.left+we.width/2)*K,(we.top+we.height/2)*K,we.width/2*K,we.height/2*K),p.uniform1f(g.uUnderR,We*K)};p.uniform4f(g.uUnder,0,0,0,0),Ae&&Ee();const ut=Ae?Math.max(Math.hypot(Ae.left-t.x,Ae.top-t.y),Math.hypot(Ae.right-t.x,Ae.top-t.y),Math.hypot(Ae.left-t.x,Ae.bottom-t.y),Math.hypot(Ae.right-t.x,Ae.bottom-t.y)):0,Z=[(ut+24)/(Q.end*V),(ut+24)/(Q.end*V)+.3/Q.end].map(we=>ne(we,0,.98)),xt=we=>1-Aa(ne((we-Z[0])/Math.max(.001,Z[1]-Z[0])));if(p.uniform1f(g.uStops,C?1:0),C)for(let we=0;we<4;we++)p.uniform3f(g[`uC${we}`],...Cr(C[we%C.length]));const{a:tt,b:yt,c:vt,d:J}=u.palette;p.uniform3f(g.uPalA,tt[0],tt[1],tt[2]),p.uniform3f(g.uPalB,yt[0],yt[1],yt[2]),p.uniform3f(g.uPalC,vt[0],vt[1],vt[2]),p.uniform3f(g.uPalD,J[0],J[1],J[2]),p.clearColor(0,0,0,0),p.clear(p.COLOR_BUFFER_BIT),document.body.appendChild(L);const Qe=u.hold>=u.strike;let ze="waiting";const aa=performance.now();let dt=0,at=0,qe=0,Mt=1,Je=1,Tt={gather:x,haze:R,progress:0,strength:0},Y=null,ue=[];const j=new Set,ie=()=>{Y==null||Y.skipTransition(),te==null||te.end(),te=null},me=we=>{ie(),we instanceof PointerEvent&&we.isPrimary&&we.button===0&&Ar(we)},Ve=()=>{Y=null;for(const we of ue)we.cancel();ue=[];for(const we of Js)removeEventListener(we,me,!0);_.removeAttribute("data-sweep"),Tr(j),e==null||e.removeAttribute("data-sweep-kept"),ze==="run"&&ie()},Re=()=>{qe=performance.now(),Mt=Tt.strength,Je=Tt.gather,ze="run"},Et=()=>{ze="turn",te==null||te.still(),en(j),_.setAttribute("data-sweep",""),Ae&&(e==null||e.setAttribute("data-sweep-kept",""));let we=Promise.resolve(),We=!1;const $e=document.startViewTransition(async()=>{we=Promise.resolve().then(i),We=!await Promise.race([we.then(()=>!0,()=>!0),ps(Sr).then(()=>!1)]),We||en(j)});Y=$e,$e.finished.catch(()=>{}).then(Ve),$e.ready.then(()=>{if(We){$e.skipTransition(),we.catch(()=>{}).then(()=>{ie(),requestAnimationFrame(Re)});return}const fe=(Se,Pe=0,je=0)=>{try{const Xe=_.animate({clipPath:[Ge(0,Pe,je),Ge(1,Pe,je)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:Se});Xe.pause(),ue.push(Xe)}catch{}},pe=(Se,Pe=0,je=0)=>{if(!le)return!1;try{const Xe=da=>{const Ue=(Q.start+(Q.end-Q.start)*da)*ce-le.crest,$t=D?ce-Ue-le.length:Ue;return A?`${($t-Pe).toFixed(1)}px ${-je}px`:`${-Pe}px ${($t-je).toFixed(1)}px`},Ut=A?`${le.length}px ${V}px`:`${S}px ${le.length}px`,Qt=`url("${le.url}")`,Dt=_.animate({maskImage:[Qt,Qt],maskSize:[Ut,Ut],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Xe(0),Xe(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:Se});return Dt.pause(),ue.push(Dt),!0}catch{return!1}},_e=(Se,Pe=0,je=0)=>void(pe(Se,Pe,je)||fe(Se,Pe,je));_e("::view-transition-old(root)");const be=te==null?void 0:te.canvas.getBoundingClientRect();if(be&&_e("::view-transition-new(sweep-lean)",be.left,be.top),Ae)try{const Se=_.animate({opacity:[1,1,0,0],offset:[0,Z[0],Z[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});Se.pause(),ue.push(Se)}catch{}for(const Se of Js)addEventListener(Se,me,{capture:!0,passive:!0});Re()},()=>we.catch(()=>{}).then(()=>{ie(),Re()}))},ct=()=>{te==null||te.end(),te=null,M.end(),Y==null||Y.skipTransition(),L.remove(),os=!1,F&&(F.inert=!1,E!=null&&E.isConnected&&document.activeElement===document.body&&E.focus({preventScroll:!0}))};return Promise.all([r,ps(u.gather)]).then($).then(()=>{dt=performance.now(),at=Tt.gather,ze="snap"},ct),v.drive(()=>{if(!os)return!1;const we=performance.now();let{gather:We,haze:$e,progress:fe,strength:pe}=Tt,_e={along:0,ring:0};if(ze==="waiting"||ze==="snap"){const be=ne((we-aa)/(u.gather+u.beat));if(We=x+Math.max(0,u.hold-x)*Aa(be)*be,$e=Qe?Math.max(R,Math.min(1,We)):R,pe=(Qe?1:.55)*Aa(be),fe=u.peek*Aa(be),ze==="snap"){const Se=Math.max(u.strike,at),Pe=Se>0?u.snap*(1-at/Se):0,je=Pe>0?ne((we-dt)/Pe):1;We=at+(Se-at)*kr(je),$e=R+(1-R)*Aa(je),pe=Math.max(pe,Aa(je)),je>=1&&Et()}}else if(ze==="run"){const be=we-qe,Se=ne(be/u.run),Pe=Math.max(0,1-be/u.release)**2;We=Je*Pe,$e=Math.min(1,Je)*Pe;const je=u.rippleRun>0?ne(be/u.rippleRun):1;_e={along:At.peek+(1-At.peek)*(1-(1-je)**2.4),ring:u.ripple*(1-je)**1.2*Aa(ne(be/u.ramp))},fe=u.peek+(1-u.peek)*(1-(1-Se)**2.4),pe=(I?1-Aa(ne((Se-.7)/.3)):(1-Se)**1.2)*(Mt+(1-Mt)*Aa(ne(be/u.ramp)));for(const Xe of ue)Xe.currentTime=ne(fe)*1e3;if(Y&&fe>=Me&&ie(),Se>=1)return ct(),!1}return Tt={gather:We,haze:$e,progress:fe,strength:pe},te==null||te.lean(We,$e),M.to(We),te==null||te.ripple(_e.along,_e.ring),p.uniform1f(g.uTime,(we-z.born)/1e3),p.uniform1f(g.uProgress,fe),p.uniform1f(g.uAlpha,ne(pe*u.alpha,0,1.5)),p.uniform1f(g.uUnderA,ze==="run"?xt(fe):1),p.uniform1f(g.uDusk,ne(u.dusk)*ne(We)),Ae&&Ee(),p.clear(p.COLOR_BUFFER_BIT),p.drawArrays(p.TRIANGLE_STRIP,0,4),!0}),!0}function Il(t,e=Er.from){const a=t.getBoundingClientRect(),o=e==="center"&&t.matches('[role="slider"]'),s={x:o?a.right-a.height/2:a.left+a.width/2,y:a.top+a.height/2};let n=0;for(const d of document.querySelectorAll("[data-sweep-above]"))n=Math.max(n,d.getBoundingClientRect().bottom);const r=n<s.y?n:0,i=e==="top"?{x:s.x,y:r}:e==="bottom"?{x:s.x,y:innerHeight}:e==="left"?{x:0,y:s.y}:e==="right"?{x:innerWidth,y:s.y}:s,l=e==="center"&&n<s.y?(s.y-n)/At.reach:1/0,u=o&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:i,keep:t.closest("[data-sweep-keep]")??t,under:u,span:Math.min(innerWidth,innerHeight,l),above:r,from:e}}const Ol={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},Ul={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},_o={duration:.25,gap:.01},Wl=.25,jl=.54,Xl=.6,Hl=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,zs=t=>`linear-gradient(${t},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,Gl={maskImage:`${zs("to right")},${zs("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${zs("to right")},${zs("to bottom")}`,WebkitMaskComposite:"source-in"},$o={scale:"var(--glass-bend, 1)"},mn="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",In={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},ql=()=>b.jsxs("svg",{...In,strokeWidth:"2",children:[b.jsx("path",{d:"M4 12h14"}),b.jsx("path",{d:"m11 5 7 7-7 7"})]}),Yl=()=>b.jsx("svg",{...In,strokeWidth:"2.5","data-glass-spin":"",children:b.jsx("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),Vl=()=>b.jsx("svg",{...In,strokeWidth:"2.5",children:b.jsx("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function rd({children:t,onAction:e,onActionError:a,pendingLabel:o,successLabel:s,errorLabel:n,resetAfter:r=0,resetKey:i,icon:l,sweep:u=!1,material:d="clear",size:f="md",tint:w,disabled:v=!1,className:B="",type:z="button",...F}){const E=Ol[f],[L,p]=W.useState("idle"),[g,_]=W.useState(!1),[S,V]=W.useState(!1),[K,re]=W.useState(),[te,x]=W.useState(0),R=W.useRef(null),M=W.useRef(!0),$=L==="pending"?o??t:L==="success"?s??t:g?n??t:t;W.useEffect(()=>{const G=R.current;if(!G)return;const Q=new ResizeObserver(()=>re(G.offsetWidth));return Q.observe(G),()=>Q.disconnect()},[]),W.useEffect(()=>(M.current=!0,()=>{M.current=!1}),[]),W.useEffect(()=>{if(L!=="success"||!r)return;const G=setTimeout(()=>p("idle"),r);return()=>clearTimeout(G)},[L,r]);const C=W.useRef(0),X=W.useRef(i);W.useEffect(()=>{Object.is(X.current,i)||(X.current=i,C.current++,p("idle"),_(!1))},[i]);const A=G=>{if(L!=="idle"||v)return;const Q=++C.current,Be=()=>M.current&&Q===C.current;V(!0),_(!1),p("pending");const Le=new Promise(Ae=>Ae(e())),Ge=()=>{Be()&&(p("success"),x(Ae=>Ae+1))},ce=Ae=>{Be()&&(p("idle"),_(!0)),a==null||a(Ae)},oe=u===!0?{}:u||null;if(!oe)return void Le.then(Ge,ce);const le=()=>{if(!Be())return;let Ae;return rr.flushSync(()=>{var Ee;Ge(),Ae=(Ee=oe.change)==null?void 0:Ee.call(oe)}),Ae},Me=Il(G,oe.from);d==="clear"&&(Me.under=null),zl({...Me,colors:oe.colors,tune:oe.tune,work:Le,change:le})?Le.catch(ce):Le.then(le,ce)},D=S?{"data-glass-in":""}:{},I=typeof $=="string",U=S?I?_o.duration+_o.gap*Math.max(0,Array.from($).length-1):Wl:0,ke=Math.max(U,S?jl:0)+Xl;return b.jsxs("button",{type:z,"data-glass-host":"","data-glass-tempo":"quick","data-state":L,"aria-busy":L==="pending","aria-disabled":L!=="idle"||void 0,disabled:v,onClick:G=>A(G.currentTarget),style:{paddingRight:E.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${E.host} ${Ul[d]} ${B}`,...F,children:[b.jsx(vs,{material:d,tint:w,droplet:L==="idle"?"apart":"merged",pulse:te,pulseHold:ke}),b.jsx("style",{href:"liquid-glass-letters",precedence:"default",children:Hl}),b.jsxs("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${mn}`,style:{width:K,...Gl,...$o},children:[b.jsx("span",{ref:R,className:"invisible absolute",children:$}),I?b.jsx("span",{children:Array.from($,(G,Q)=>b.jsx("span",{...S?{"data-glass-letter":""}:{},style:{"--glass-c":Q},children:G},Q))},L):b.jsx("span",{...D,children:$},L)]}),b.jsx("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${mn}`,style:{width:L==="idle"?E.apart-E.merged:0}}),L==="idle"&&b.jsx("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:E.cap}}),b.jsx("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${mn} ${E.drop}`,style:{...$o,translate:L==="idle"?void 0:"-3px"},children:b.jsx("span",{className:"flex",...D,children:L==="pending"?b.jsx(Yl,{}):L==="success"?b.jsx(Vl,{}):l??b.jsx(ql,{})},L)}),b.jsx("span",{className:"sr-only",children:t}),b.jsx("span",{role:"status",className:"sr-only",children:L==="pending"?o??"":L==="success"?s??"":g?n??"":""})]})}const Fn=80,Is=Fn*1.35/120,Kl=.12,Zl=.35,Ql=100,Jl=80;function No(t,e,a){const o=getComputedStyle(t).borderTopLeftRadius;return o.endsWith("%")?Math.min(e,a)*parseFloat(o)/100:parseFloat(o)||0}const Do=new WeakMap;function zo(t,e,a,o,s,n,r,i){let l=Do.get(e);l||Do.set(e,l=new Map);let u=l.get(a);if(!u){const d=e.cloneNode(!0);d.removeAttribute("class"),d.setAttribute("xmlns","http://www.w3.org/2000/svg"),d.setAttribute("width",String(n)),d.setAttribute("height",String(r)),d.style.color=a,u=new Image,u.onload=i,u.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(d))}`,l.set(a,u)}u.complete&&u.naturalWidth&&t.drawImage(u,o,s,n,r)}const Io=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function ec(t,e,a,o,s,n){const r=a.getBoundingClientRect();let i;try{i=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}const l=u=>{var B;if(u instanceof HTMLCanvasElement||u.hasAttribute("data-glass-highlight"))return;const d=getComputedStyle(u);if(d.display==="none"||d.visibility==="hidden")return;const f=u.getBoundingClientRect(),w=f.left-r.left,v=f.top-r.top;if(u instanceof SVGSVGElement){if(f.width<1||f.height<1)return;zo(t,u,s(d.color),w,v,f.width,f.height,n),zo(e,u,o,w,v,f.width,f.height,n);return}if(d.display!=="contents"&&f.width>1&&f.height>1){const z=Math.min(parseFloat(d.borderTopLeftRadius)||0,f.width/2,f.height/2);Io(d.backgroundColor)&&(t.beginPath(),t.roundRect(w,v,f.width,f.height,z),t.fillStyle=d.backgroundColor,t.fill());const F=parseFloat(d.borderTopWidth)||0;F>0&&d.borderTopStyle!=="none"&&Io(d.borderTopColor)&&(t.beginPath(),t.roundRect(w+F/2,v+F/2,f.width-F,f.height-F,Math.max(0,z-F/2)),t.lineWidth=F,t.strokeStyle=d.borderTopColor,t.stroke())}for(const z of u.childNodes)if(z instanceof Element)l(z);else if(z.nodeType===Node.TEXT_NODE&&((B=z.textContent)!=null&&B.trim())){const F=document.createRange();F.selectNodeContents(z);const E=F.getBoundingClientRect();if(E.width<1)continue;const L=z.textContent.trim(),p=d.textTransform==="uppercase"?L.toLocaleUpperCase(i):d.textTransform==="lowercase"?L.toLocaleLowerCase(i):L;for(const[g,_]of[[t,s(d.color)],[e,o]]){g.font=`${d.fontStyle} ${d.fontWeight} ${d.fontSize} ${d.fontFamily}`,g.letterSpacing=d.letterSpacing==="normal"?"0px":d.letterSpacing,g.textAlign="left",g.textBaseline="alphabetic";const S=g.measureText(p);g.fillStyle=_,g.fillText(p,E.left-r.left,E.top-r.top+(E.height-S.fontBoundingBoxAscent-S.fontBoundingBoxDescent)/2+S.fontBoundingBoxAscent)}}};l(a)}function tc({value:t,orientation:e,disabled:a=!1}){const o=W.useRef(null),s=W.useRef(null);return W.useEffect(()=>{const n=o.current,r=n==null?void 0:n.parentElement,i=n==null?void 0:n.getContext("2d"),l=a?null:Qa();if(!n||!r||!i||!l)return;const u=window.matchMedia("(prefers-reduced-motion: reduce)");let d=null,f=!1,w=!1,v=!1,B=-1,z=!1,F=null,E=null,L=!1,p=!1,g=0,_=0,S=null,V=[0,0,0],K=[1,1,1],re="white",te=[1,1,1];const x=Y=>{const[ue,j,ie]=Y.map(me=>me<=.04045?me/12.92:((me+.055)/1.055)**2.4);return .2126*ue+.7152*j+.0722*ie},R=Y=>{const ue=l.resolveColor(Y),j=x([0,1,2].map(me=>Ze(te[me],ue[me],ue[3]))),ie=x(te);return(Math.max(j,ie)+.05)/(Math.min(j,ie)+.05)},M=Y=>R(re)>=R(Y)?re:Y,$={x:0,v:0},C={x:0,v:0},X={x:0,v:0},A={x:0,v:0},D={x:0,v:0},I={x:0,v:0},U={x:1,v:0},ke=Y=>{$.x=Y.x,C.x=Y.y,X.x=Y.w,A.x=Y.h,D.x=Y.r??Math.min(Y.w,Y.h)/2,$.v=C.v=X.v=A.v=D.v=0},G=()=>[...r.querySelectorAll('[role="radio"], [role="tab"]')].map(Y=>{const ue=r.getBoundingClientRect(),j=Y.getBoundingClientRect();return{el:Y,x:j.left-ue.left+j.width/2,y:j.top-ue.top+j.height/2,w:j.width,h:j.height}}),Q=Y=>Y.length>=2&&Math.min(...Y.map(ue=>ue.x+ue.w/2))>Math.max(...Y.map(ue=>ue.x-ue.w/2))&&Math.max(...Y.map(ue=>ue.y))-Math.min(...Y.map(ue=>ue.y))>.5,Be=()=>{if(e==="vertical"||e==="horizontal")w=e==="vertical";else{const Y=r.getAttribute("aria-orientation")??r.getAttribute("data-orientation");w=Y==="vertical"||Y==="horizontal"?Y==="vertical":Q(G())}r.style.touchAction=w?"pan-x":"pan-y"},Le=(Y,ue,j,ie,me)=>{if(w){const Re=j.map(Et=>Et.y);return{x:ie.x,y:ne(ue,Math.min(...Re),Math.max(...Re)),w:ie.w,h:ie.h,r:me}}const Ve=j.map(Re=>Re.x);return{x:ne(Y,Math.min(...Ve),Math.max(...Ve)),y:ie.y,w:ie.w,h:ie.h,r:me}},Ge=(Y,ue,j=G())=>{const ie=w&&Q(j);let me=null,Ve=1/0;for(const Re of j){const Et=w?Math.abs(Re.y-ue)+(ie?0:Math.max(0,Math.abs(Re.x-Y)-Re.w/2)*4):Math.abs(Re.x-Y)+Math.abs(Re.y-ue)*4;Et<Ve&&(Ve=Et,me=Re)}return me},ce=()=>{f=!1,I.x=I.v=0,L=p=!1,U.x=1,U.v=0,S==null||S.cancel(),S=null,d&&ke(d),delete r.dataset.glassMoving,delete r.dataset.glassTraveling,Me.dirty=!0,setTimeout(()=>{var ue;const Y=(ue=r.querySelector("[data-glass-highlight]"))==null?void 0:ue.parentElement;!f&&Y&&(re=getComputedStyle(Y).color)},400)};let oe=!1;const le=()=>{f||!d||(ke(d),f=!0)},Me={canvas:n,ctx:i,dirty:!1,visible:!1,step:(Y,ue)=>{if(!f||!d)return!1;if(ue)return ce(),!1;let j=d;const ie=F!==null||E!==null;if(ie){const be=G(),Se=F??$.x,Pe=E??C.x,je=Ge(Se,Pe,be);je&&be.length&&(j=Le(Se,Pe,be,je,d.r))}else L&&(j={x:$.x,y:C.x,w:X.x,h:A.x,r:d.r});const me=ie?Kt.drag:Kt.slide,Ve=ft($,j.x,me,Y),Re=ft(C,j.y,me,Y),Et=ft(X,j.w,me,Y),ct=ft(A,j.h,me,Y),we=j.r!==null&&ft(D,j.r,me,Y),We=!ie&&Math.hypot($.x-j.x,C.x-j.y)>(w?d.h:d.w)*.06;oe&&!We&&!v&&!L&&!p&&l.light(Me,{brief:!0}),oe=We;const $e=v||We||L;!$e||p?delete r.dataset.glassTraveling:"glassMoving"in r.dataset&&(r.dataset.glassTraveling="");const fe=ft(I,$e?1:0,Kt.press,Y),pe=ft(U,p?0:1,Kt.press,Y);if(p&&U.x<.02)return ce(),!1;const _e=Ve||Re||Et||ct||fe||we||pe;return!_e&&!v&&!L&&!l.lit(Me)&&ce(),_e},lens:()=>{if(!f||!d)return null;const Y=ne(U.x,0,1.15);if(Y<.02)return null;const ue=ne(I.x,-.12,1.15),j=ne(I.x),ie=1-j,me=16,Ve=Math.max(d.h,A.x),Re=Math.round(Ve*.3+6),Et=Math.round(Ve*1.1+8),ct=r.getBoundingClientRect(),we=A.x/Fn*Y,We=1+Zl*ue,$e=X.x/2*(1+Kl*ue)*Y,fe=A.x/2*We*Y,pe=Ze(Fn*.42,62*Is,j),_e=d.r===null,be=_e?999:Math.min(D.x*We*Y,$e,fe);return{left:-me,top:-Re,width:r.offsetWidth+2*me,height:r.offsetHeight+Re+Et,unit:we,cx:me+$.x,cy:Re+C.x,hx:$e,hy:fe,radius:be,bodyX:0,bevel:_e?pe:Math.min(pe,be/we*1.2),band:_e?void 0:pe*.35,shadow:.12*Ze(.55,1,j),shadowSoftness:34*Is*Ze(.6,1,j),shadowOffset:22*Is*Ze(.5,1,j),strength:j,color:V,surface:K,edgeClear:0,refraction:{paint:(Se,Pe)=>{Se.translate(me,Re),Pe.translate(me,Re),ec(Se,Pe,r,re,M,()=>{Me.dirty=!0,l.wake()})},refract:Ze(6,37,j)*Is*Ze(.06,1,j),magnify:.12*j,dispersion:.12*j,blurCenter:Ze(.35,4,ie),blurEdge:Ze(2.2,4,ie),frost:ie},cursorLight:!0,pointerLight:!0,reflection:{height:Ve,paint:(Se,Pe)=>{Dn(Se,document.body,{left:ct.left-me,top:ct.top-Re,width:r.offsetWidth+2*me,height:r.offsetHeight+Re+Et},Pe,{skip:je=>je===n||je.hasAttribute("data-glass-skip"),onStale:()=>{Me.dirty=!0,l.wake()}})}},screenX:ct.left+$.x,screenY:ct.top+C.x}},drawn:()=>{!f||"glassMoving"in r.dataset||(r.dataset.glassMoving="",r.dataset.glassTraveling="")},lost:()=>{clearTimeout(g),clearTimeout(_),v=!1,B=-1,F=E=null,ce()}},Ae=()=>{const Y=r.querySelector("[data-glass-highlight]"),ue=Y==null?void 0:Y.parentElement;if(!Y||!ue)return null;const j=r.getBoundingClientRect(),ie=ue.getBoundingClientRect();if(ie.width<2||ie.height<2)return null;const me=l.resolveColor(getComputedStyle(Y).backgroundColor);V=[me[0],me[1],me[2]];const Ve=l.resolveColor(xs(r.parentElement));K=[Ve[0],Ve[1],Ve[2]];const Re=l.resolveColor(getComputedStyle(r).backgroundColor);te=[Ze(Ve[0],Re[0],Re[3]),Ze(Ve[1],Re[1],Re[3]),Ze(Ve[2],Re[2],Re[3])];const Et=getComputedStyle(ue);f||(re=Et.color);let ct=No(Y,ie.width,ie.height);(Et.overflowX!=="visible"||Et.overflowY!=="visible")&&(ct=Math.max(ct,No(ue,ie.width,ie.height)));const we=ie.width,We=ie.height;return{x:ie.left-j.left+we/2,y:ie.top-j.top+We/2,w:we,h:We,r:ct>=Math.min(we,We)/2-.5?null:ct}},Ee=Y=>{const ue=re,j=d,ie=Ae();if(!(ie&&j&&Math.abs(ie.x-j.x)<.5&&Math.abs(ie.y-j.y)<.5&&Math.abs(ie.w-j.w)<.5&&Math.abs(ie.h-j.h)<.5&&ie.r===j.r)){if(L&&(L=p=!1,clearTimeout(_),S==null||S.cancel(),S=null),!Y||z||!ie||!j||!Me.visible||u.matches){d=ie,f&&!v&&ce();return}re=ue,le(),d=ie,l.wake()}};s.current=Ee,Ee(!1);let ut=0,Z=0,xt=!1;const tt=Y=>Y.clientX-r.getBoundingClientRect().left,yt=Y=>Y.clientY-r.getBoundingClientRect().top,vt=()=>{if(g=0,!v||f||!d||!Me.visible)return;const Y=G();if(!Y.length)return;const ue=F??ut,j=E??Z,ie=Ge(ue,j,Y);if(!ie)return;ke(Le(ue,j,Y,ie,d.r)),U.x=U.v=0,I.x=1,I.v=0,L=f=!0,F=ue,E=j;const me=r.querySelector("[data-glass-highlight]");S=(me==null?void 0:me.animate([{opacity:getComputedStyle(me).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"}))??null,l.wake()},J=()=>{_=0,!(!L||v)&&(p=!0,S==null||S.reverse(),l.wake())},Qe=Y=>{if(Y.pointerId!==B)return;const ue=tt(Y),j=yt(Y);!xt&&Math.abs(w?j-Z:ue-ut)<4||(xt=!0,w?E=j:F=ue,g&&(clearTimeout(g),vt()),l.wake())},ze=Y=>{if(Y.pointerId===B){if(B=-1,removeEventListener("pointermove",Qe),removeEventListener("pointerup",ze),removeEventListener("pointercancel",ze),clearTimeout(g),g=0,v=!1,xt&&(F!==null||E!==null)&&Y.type==="pointerup"){const ue=Ge(F??$.x,E??C.x);ue&&!ue.el.querySelector("[data-glass-highlight]")?(ue.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),ue.el.click()):L=!1}L&&(Y.type==="pointercancel"?J():_=window.setTimeout(J,Jl)),F=E=null,l.wake()}},aa=Y=>{if(z=!1,Y.button!==0||B!==-1||u.matches||!d||!Me.visible)return;const ue=Y.target instanceof Element?Y.target.closest('[role="radio"], [role="tab"]'):null;if(!ue)return;clearTimeout(g),clearTimeout(_),p&&ce(),Be(),v=!0,B=Y.pointerId,xt=!1,ut=tt(Y),Z=yt(Y),!f&&!ue.querySelector("[data-glass-highlight]")&&!ue.matches(':disabled, [aria-disabled="true"], [data-disabled]')?g=window.setTimeout(vt,Ql):le(),addEventListener("pointermove",Qe),addEventListener("pointerup",ze),addEventListener("pointercancel",ze),l.wake()},dt=()=>{z=!0},at=Y=>{B!==-1&&Y.preventDefault()};r.addEventListener("pointerdown",aa),r.addEventListener("keydown",dt,{capture:!0}),r.addEventListener("dragstart",at);const qe=r.style.touchAction;Be();const Mt=new MutationObserver(()=>Be());Mt.observe(r,{attributes:!0,attributeFilter:["aria-orientation","data-orientation"]});const Je=new IntersectionObserver(([Y])=>{Me.visible=Y.isIntersecting});Je.observe(r);const Tt=new ResizeObserver(()=>{Be(),f||Ee(!1)});return Tt.observe(r),l.add(Me),()=>{l.remove(Me),i.clearRect(0,0,n.width,n.height),Je.disconnect(),Tt.disconnect(),Mt.disconnect(),r.removeEventListener("pointerdown",aa),r.removeEventListener("keydown",dt,{capture:!0}),r.removeEventListener("dragstart",at),removeEventListener("pointermove",Qe),removeEventListener("pointerup",ze),removeEventListener("pointercancel",ze),clearTimeout(g),clearTimeout(_),S==null||S.cancel(),r.style.touchAction=qe,s.current=null,delete r.dataset.glassMoving,delete r.dataset.glassTraveling}},[a,e]),W.useEffect(()=>{var n;(n=s.current)==null||n.call(s,!0)},[t]),b.jsxs(b.Fragment,{children:[b.jsx(sn,{}),b.jsx("canvas",{ref:o,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}const ac={sm:"h-7 px-3 text-xs gap-1.5 [&_svg]:size-3.5",md:"h-8 px-3.5 text-[13px] gap-1.5 [&_svg]:size-4",lg:"h-10 px-4 text-sm gap-2 [&_svg]:size-4"},sc={sm:"rounded-[18px]",md:"rounded-[20px]",lg:"rounded-[24px]"};function id({options:t,value:e,onValueChange:a,orientation:o="horizontal",name:s,size:n="md",highlightClassName:r="bg-white dark:bg-neutral-700",className:i="",...l}){const u=o==="vertical",d=/(^|\s)!?rounded-/.test(i)?"":u?sc[n]:"rounded-full";return b.jsxs(qr,{"aria-label":l["aria-label"],value:e,onValueChange:f=>{f!==null&&a(f)},orientation:o,name:s,"data-glass-host":"",className:`relative isolate inline-flex ${u?"flex-col items-stretch":"items-center"} gap-1 ${d} bg-black/[0.05] p-1 dark:bg-white/[0.08] ${i}`,children:[b.jsx(tc,{value:e,orientation:o}),t.map(f=>{const w=f.value===e;return b.jsxs(Yr,{value:f.value,"aria-label":f["aria-label"],className:`relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 outline-none [[data-glass-moving]_&]:transition-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] [&_svg]:shrink-0 ${ac[n]} ${w?"text-neutral-900 dark:text-white [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400":"text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"}`,children:[w&&b.jsx("span",{"aria-hidden":!0,"data-glass-highlight":"",className:`absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0 ${r}`}),f.icon&&b.jsx("span",{className:"relative z-20 flex",children:f.icon}),f.label!==void 0&&f.label!==null&&f.label!==""&&b.jsx("span",{className:"relative z-20",children:f.label})]},f.value)})]})}const Ln=80,Os={speed:.6,from:.5,window:80},Us=Ln*1.35/120,Oo=.12,nc=.2,oc=.12,rc={omega:17,zeta:.8},ic=.2,lc=.74,cc=.043,uc=1.35,dc=.8,hc={omega:24,zeta:.32},fc=.78,gn=16,pc=.75,mc=1.15,gc=.2,xc=.6,vc="transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]",bc=.8,wc=6,Ws="inset(8px 0 round 999px)",yc=.9,Mc=4200,qs={seconds:2,spread:2,reach:75},Ec=t=>{const e=`linear-gradient(90deg,#0000,#000,#0000) center / ${2*qs.spread*t}px 100% no-repeat`;return{mask:e,WebkitMask:e}},Sc=.6,Rc={omega:18,zeta:1},xn={omega:40,zeta:1},Tc={omega:20,zeta:1},kc={omega:30,zeta:1},Uo=.25,Wo=4,Cc=.75,Ac=.09,jo=.12,Fc=29,Lc=18.7,Pc=.99,Bc={omega:13.4,zeta:1},_c={omega:22,zeta:.75},$c={sm:{host:"h-10 text-[13px] [&_svg]:size-4",thumb:"size-8",fill:"h-12 w-8",label:"left-10",copy:"left-9 h-10"},md:{host:"h-12 text-sm [&_svg]:size-[18px]",thumb:"size-10",fill:"h-14 w-10",label:"left-12",copy:"left-11 h-12"},lg:{host:"h-14 text-[15px] [&_svg]:size-5",thumb:"size-12",fill:"h-16 w-12",label:"left-14",copy:"left-[52px] h-14"},xl:{host:"h-24 text-[20px] [&_svg]:size-8",thumb:"size-[88px]",fill:"h-[104px] w-[88px]",label:"left-24",copy:"left-[92px] h-24"}},Pn={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round"},Nc=[9.5,5.5,16,12,9.5,18.5],Dc=[4.5,12.75,10.5,18.75,19.5,5.25],vn=t=>{const e=Nc.map((a,o)=>+Ze(a,Dc[o],t).toFixed(2));return`M${e[0]} ${e[1]}L${e[2]} ${e[3]}L${e[4]} ${e[5]}`},zc=()=>b.jsx("svg",{...Pn,strokeWidth:"2.5","data-glass-spin":"",children:b.jsx("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})});function ld({children:t,onConfirm:e,onConfirmError:a,pendingLabel:o,successLabel:s,errorLabel:n,threshold:r=.9,resetAfter:i=0,hint:l=!0,shimmer:u=!0,icon:d,size:f="md",fillClassName:w="bg-[#3291FF] text-white",fill:v=!0,mirror:B=!1,disabled:z=!1,className:F=""}){const E=$c[f],[L,p]=W.useState("idle"),[g,_]=W.useState(!1),[S,V]=W.useState(!1),K=W.useRef(null),re=W.useRef(null),te=W.useRef(null),x=W.useRef(!0),R=W.useRef(""),M=G=>{var Q;p("idle"),_(G),(Q=te.current)==null||Q.unlock()},$=async()=>{V(!0),_(!1),p("pending");try{await e(),x.current&&p("success")}catch(G){x.current&&M(!0),a==null||a(G)}},C=g?n??t:t,X=u&&!g&&!z,A=W.useRef({run:$,threshold:r,hint:l,disabled:z,state:L,fill:v,mirror:B,shimmers:X});A.current={run:$,threshold:r,hint:l,disabled:z,state:L,fill:v,mirror:B,shimmers:X},W.useEffect(()=>(x.current=!0,()=>{x.current=!1}),[]),W.useLayoutEffect(()=>{var G;return(G=te.current)==null?void 0:G.wake()},[L,X,z]),W.useEffect(()=>{if(L!=="success"||!i)return;const G=setTimeout(()=>M(!1),i);return()=>clearTimeout(G)},[L,i]),W.useEffect(()=>{var he;const G=K.current,Q=re.current,Be=Q==null?void 0:Q.getContext("2d");if(!G||!Q||!Be)return;const Le=N=>G.querySelector(`[data-glass-slide="${N}"]`),Ge=Le("track"),ce=Le("bed"),oe=Le("label"),le=Le("fill"),Me=Le("copy"),Ae=Le("status"),Ee=Le("thumb"),ut=Le("disc"),Z=Le("done"),xt=Le("mark"),tt=Le("glyph"),yt=Le("spinner"),vt=Le("check");if(!Ge||!ce||!oe||!le||!Me||!Ae||!Ee||!ut||!Z||!xt||!yt||!vt)return;const J=xt.querySelector('[data-glass-slide="ink"]'),Qe=vt.querySelector("path");let ze=Qa();const aa=window.matchMedia("(prefers-reduced-motion: reduce)");let dt=0,at=0,qe=0,Mt=0,Je=1,Tt=[1,1,1],Y=[.2,.57,1],ue=[1,1,1],j="none",ie=A.current.state!=="idle",me=ie,Ve=!1,Re=0,Et=0,ct=-1,we=[],We=0,$e=0,fe=!1,pe=!1,_e="";const be={x:0,v:0},Se={x:0,v:0};let Pe=1,je=1,Xe=0;const Ut={x:0,v:0};let Qt=8,Dt=8,da=!1,Ue="",$t=!1,Nt=!1;const rt={x:0,v:0},kt={x:ie?1:0,v:0},Ht={x:0,v:0},St={x:0,v:0},ha={x:0,v:0},la={x:0,v:0},xa={x:0,v:0},va={x:0,v:0};let Yt=A.current.state==="success",sa="",ba=!1,La=!1,Pa=[];const pt=()=>{const N=Le("band"),ee=N==null?void 0:N.firstElementChild,H=!!N&&!!ee&&A.current.shimmers&&Gt.visible&&!ba&&!aa.matches;if(H===La||(La=H,Pa.forEach(xe=>xe.cancel()),Pa=[],!H||!N||!ee))return;const O=`translateX(${qs.reach}%)`,ae="translateX(-75%)",de={duration:qs.seconds*1e3,iterations:1/0};Pa=[N.animate({transform:[ae,O]},de),ee.animate({transform:[O,ae]},de)]};let Wt=null,wa=null,ya="";const st=()=>void(ya=""),Wa=(N,ee)=>{const H=La?Le("band"):null,O=H==null?void 0:H.firstElementChild;if(!H||!O)return;const ae=O.getBoundingClientRect(),de=H.getBoundingClientRect(),xe=Math.ceil(ae.width),ve=Math.ceil(ae.height),Te=(Wt??(Wt=document.createElement("canvas"))).getContext("2d"),Fe=(wa??(wa=document.createElement("canvas"))).getContext("2d");if(!Te||!Fe||!xe||!ve)return;const He=Math.min(2,window.devicePixelRatio||1);Wt.width=Math.ceil(xe*He),Wt.height=Math.ceil(ve*He);const Ne=getComputedStyle(O),De=`${xe}|${ve}|${He}|${O.textContent}|${Ne.color}|${Ne.font}|${Ne.letterSpacing}|${Ne.textTransform}|${Ne.direction}|${document.documentElement.lang}`;De!==ya&&(ya=De,wa.width=Wt.width,wa.height=Wt.height,Fe.setTransform(He,0,0,He,0,0),gs(Fe,O,{origin:ae})),Te.drawImage(wa,0,0),Te.setTransform(He,0,0,He,0,0);const Ie=de.left+de.width/2-ae.left,ye=qs.spread*(O.textContent??"").length,mt=Te.createLinearGradient(Ie-ye,0,Ie+ye,0);if(mt.addColorStop(0,"rgba(0,0,0,0)"),mt.addColorStop(.5,"#000"),mt.addColorStop(1,"rgba(0,0,0,0)"),Te.globalCompositeOperation="destination-in",Te.fillStyle=mt,Te.fillRect(0,0,xe,ve),N.save(),Ue!=="hidden"){const Ce=le.getBoundingClientRect().right-ee.left;N.beginPath(),N.rect(Ce,-1e4,2e4,2e4),N.clip()}N.globalAlpha=Number(oe.style.opacity||1),N.drawImage(Wt,ae.left-ee.left,ae.top-ee.top,xe,ve),N.restore()},Ma=()=>{if(dt=G.offsetWidth,at=G.offsetHeight,qe=Ee.offsetWidth,Mt=(at-qe)/2,Je=Math.max(1,dt-at),Qt=Math.max(0,-ce.offsetTop),Dt=Math.max(0,Mt-le.offsetTop),G.style.setProperty("--glass-slide-ink",getComputedStyle(le).color),Me.style.width=`${dt-at}px`,me&&j==="none"&&(be.x=Se.x=Je),ze){const N=ze.resolveColor(getComputedStyle(ut).backgroundColor);Tt=[N[0],N[1],N[2]];const ee=ze.resolveColor(getComputedStyle(Z).backgroundColor);Y=[ee[0],ee[1],ee[2]];const H=ze.resolveColor(xs(G.parentElement));ue=[H[0],H[1],H[2]]}},Ka=()=>{const N=ne(be.x/Je),ee=ne(kt.x),H=ee*Je,O=qe/2,ae=j==="drag"?0:Math.max(0,-be.x),de=Math.min(gc,mc*ae/qe),xe=Math.max(be.x,-(Mt+O*de));Xe=xe;const ve=Math.min(0,Xe+O*de),Te=Math.max(0,Se.x-H-ve),Fe=Math.max(0,Xe-H-ve),He=Fe-Te,Ne=12*N,De=ne(Math.abs(be.v)/(22*qe)),Ie=Math.min(gn,pc*Math.min(Mt,Math.max(0,-xe))),ye=Math.min(gn,fc*Math.max(0,xe-Je));Pe=(1+nc*De)*(1-de)*(1+jo*xa.x),je=(1-oc*De)*(1+xc*de)*(1+jo*va.x),ut.style.scale=Math.abs(Pe-1)>.004||Math.abs(je-1)>.004?`${Pe.toFixed(3)} ${je.toFixed(3)}`:"";const mt=String(+((1-.7*N)*(1-Fa(0,1/3,ee))).toFixed(3)),Ce=Math.max(0,Ut.x)*cc*at*(1+dc*De),nt=uc*qe/2;Ee.style.translate=`${Xe.toFixed(2)}px`,Ge.style.left=`${(H-Ie).toFixed(2)}px`,Ge.style.right=`${(-ye).toFixed(2)}px`,le.style.translate=`${(H+ve).toFixed(2)}px`,le.style.width=`${(Math.max(Te,Fe)+qe).toFixed(2)}px`;const gt=Ce*bc;if(He>.5||gt>.02){const ge=Te+O,Ke=Fe+O,oa=Bt=>gt*Math.exp(-(((Bt-Ke)/nt)**2)),jt=Math.max(1,Math.round((ge-O)/6));let _a="",Sa="";for(let Bt=0;Bt<=jt;Bt++){const It=O+(ge-O)*Bt/jt,wt=oa(It);_a+=`L${It.toFixed(1)} ${(Dt-wt).toFixed(2)}`,Sa=`L${It.toFixed(1)} ${(Dt+qe+wt).toFixed(2)}${Sa}`}let bt=ge,zt="",ga="";if(He>.5){const Bt=Math.min(ic*He,lc*O),It=(ge+He/2).toFixed(1),wt=(Dt+Bt).toFixed(2),Ja=(Dt+qe-Bt).toFixed(2);zt=`C${It} ${wt} ${It} ${wt} ${Ke.toFixed(1)} ${(Dt-oa(Ke)).toFixed(2)}`,ga=`C${It} ${Ja} ${It} ${Ja} ${ge.toFixed(1)} ${(Dt+qe+oa(ge)).toFixed(2)}`,bt=Ke}const Zt=oa(O),it=oa(bt),ot=Bt=>`A${O} ${(O+Bt).toFixed(2)} 0 0 1 `;le.style.clipPath=`path('M${O} ${(Dt-Zt).toFixed(2)}${_a}${zt}${ot(it)}${bt.toFixed(1)} ${(Dt+qe+it).toFixed(2)}${ga}${Sa}${ot(Zt)}${O} ${(Dt-Zt).toFixed(2)}Z')`,da=!0}else da&&(le.style.clipPath=Ws,da=!1);const et=Math.max(Te,Fe)-.5,Ct=A.current.fill?Ze(pe?ne(rt.x):0,1,ne(et/wc)):0,Pt=Ct<.01?"hidden":Ct>.99?"":String(+Ct.toFixed(3));Pt!==Ue&&(Ue=Pt,le.style.visibility=Pt==="hidden"?"hidden":"",le.style.opacity=Pt==="hidden"?"":Pt);const Oe=dt-H+Ie+ye;if(Ce>.02&&Oe-at>1){const ge=at/2,Ke=Mt+Xe+qe/2-H+Ie,oa=Zt=>Ce*Math.exp(-(((Zt-Ke)/nt)**2)),jt=Math.max(2,Math.round((Oe-at)/6));let _a="",Sa="";for(let Zt=0;Zt<=jt;Zt++){const it=ge+(Oe-at)*Zt/jt,ot=oa(it);_a+=`L${it.toFixed(1)} ${(Qt-ot).toFixed(2)}`,Sa=`L${it.toFixed(1)} ${(Qt+at+ot).toFixed(2)}${Sa}`}const bt=oa(ge),zt=oa(Oe-ge),ga=Zt=>`A${ge} ${(ge+Zt).toFixed(2)} 0 0 1 `;ce.style.clipPath=`path('M${ge} ${(Qt-bt).toFixed(2)}${_a}${ga(zt)}${(Oe-ge).toFixed(1)} ${(Qt+at+zt).toFixed(2)}${Sa}${ga(bt)}${ge} ${(Qt-bt).toFixed(2)}Z')`,Nt=!0}else Nt&&(ce.style.clipPath=Ws,Nt=!1);oe.style.translate=`${Ne.toFixed(2)}px`,oe.style.opacity=mt,ba=+mt<.01,Me.style.translate=`${(Ne-H-ve).toFixed(2)}px`,Me.style.opacity=mt,Ae.style.opacity=String(+Fa(.5,1,ee).toFixed(3));const Ye=+ne(Ht.x).toFixed(3),Rt=+ne(St.x).toFixed(3),pa=+ne(ha.x).toFixed(3),ea=+ne(la.x).toFixed(3),ca=`${Ye} ${Rt} ${pa} ${ea} ${pe}`;if(ca!==sa){if(sa=ca,Z.style.opacity=pe?"0":String(+Math.sqrt(Rt).toFixed(3)),ce.style.opacity=Rt>0?String(+(1-Rt).toFixed(3)):"",ut.style.opacity=Rt>0&&!pe?String(+(1-Rt).toFixed(3)):"",xt.style.opacity=String(+((1-Ye)*(1-ea)).toFixed(3)),yt.style.opacity=String(Ye),vt.style.opacity=String(+((1-Ye)*ea).toFixed(3)),J&&Qe){const ge=vn(pa);J.setAttribute("d",ge),Qe.setAttribute("d",ge)}else if(tt){const ge=ea>0&&ea<1;tt.style.scale=ge?String(+Ze(1,Uo,ea).toFixed(3)):"",tt.style.filter=ge?`blur(${+(Wo*ea).toFixed(2)}px)`:"",vt.style.scale=ge?String(+Ze(Uo,1,ea).toFixed(3)):"",vt.style.filter=ge?`blur(${+(Wo*(1-ea)).toFixed(2)}px)`:""}}const Oa=String(Math.round(N*100));Oa!==_e&&G.setAttribute("aria-valuenow",_e=Oa)},ja=()=>{pe&&(pe=!1,rt.x=rt.v=0,delete G.dataset.glassMoving,delete G.dataset.glassTraveling,Gt.dirty=!0)},Ea=()=>{pe||!ze||!Gt.visible||aa.matches||(Ma(),pe=!0)},fa=()=>{ie=!0,j="none",G.style.cursor=""};let Xa=null,ht=!1;const Ia=(N,ee)=>(Xa=ht&&pe?G.getBoundingClientRect():null,ht=Ft(N,ee),ht),Ft=(N,ee)=>{let H=ie?Je:0;j==="drag"?H=Re<0?Mt*Re/(qe/2-Re):Math.min(Re,Je):j==="keys"?H=$e*Je:j==="hold"&&(We=ee?1:Math.min(1,We+N/yc),H=We*Je,We>=1&&fa());let O=!1;if(ee)be.x=Se.x=H,be.v=Se.v=Ut.x=Ut.v=0,ja();else{const ye=j==="drag"||j==="hold";j!=="none"&&($t=!1);const mt=ft(be,H,ye?Kt.drag:$t?_c:Kt.slide,N);mt||($t=!1);const Ce=pe&&(ye||Math.abs(be.x-H)>qe*.06),nt=pe&&ft(rt,Ce?1:0,Kt.press,N);if(pe){const Ct=ie&&j==="none"&&!A.current.fill&&rt.x>.5;!Ce&&!Ct?delete G.dataset.glassTraveling:"glassMoving"in G.dataset&&(G.dataset.glassTraveling="")}const gt=ft(Se,be.x,rc,N),et=ft(Ut,ye?1:0,hc,N);O=mt||nt||gt||et}ie&&!me&&!Ve&&Math.abs(be.x-Je)<=qe*.06&&(me=!0,fe=!0,A.current.run());const ae=me?1:0;let de=!1;ee?(kt.x=ae,kt.v=0):de=ft(kt,ae,Bc,N);let xe=!1;Ve&&kt.x<=Ac&&(Ve=ie=!1,xe=$t=!0);const ve=A.current.state,Te=ve==="success"&&j==="none"&&kt.x>Pc;Te&&!Yt&&!ee&&(xa.v+=Fc,va.v+=Lc,ze==null||ze.light(Gt,{on:ut,press:!0,brief:!0})),Yt=Te;const Fe=ve==="pending"&&kt.x>Sc?1:0,He=Te||ve!=="success"&&St.x>.5&&kt.x>Cc?1:0,Ne=Te?1:0;let De=!1;if(ee)Ht.x=Fe,St.x=la.x=He,ha.x=Ne,xa.x=va.x=0,Ht.v=St.v=ha.v=la.v=xa.v=va.v=0;else{const ye=ft(Ht,Fe,Fe?Rc:xn,N),mt=ft(St,He,xn,N),Ce=ft(ha,Ne,Tc,N),nt=ft(la,He,J?xn:kc,N),gt=ft(xa,0,Kt.hoverX,N),et=ft(va,0,Kt.hoverY,N);De=ye||mt||Ce||nt||gt||et}Ka(),pt();const Ie=La&&pe&&rt.x>.05;return O||de||De||xe||Ie||j==="hold"&&!ee};let Lt=0,na=0;const Vt=N=>{Lt=0;const ee=na?Math.min((N-na)/1e3,1/30):1/60;na=N,Ia(ee,aa.matches)?Lt=requestAnimationFrame(Vt):na=0},Jt=()=>{ze?ze.wake():Lt||(Lt=requestAnimationFrame(Vt))},Gt={canvas:Q,ctx:Be,dirty:!1,visible:!1,step:Ia,lens:N=>{if(!pe||!ze)return null;N&&(Ma(),st());const ee=ne(rt.x,-.12,1.15),H=ne(rt.x),O=1-H,ae=A.current.state!=="idle"?72:0,de=Math.round(qe*.75+12)+gn+ae,xe=Math.round(qe*.3+6)+ae,ve=Math.round(qe*1.1+8)+ae,Te=Xa??G.getBoundingClientRect();Xa=null;const Fe=Mt+Xe+qe/2,He=ze;return{left:-de,top:-xe,width:dt+2*de,height:at+xe+ve,unit:qe/Ln,cx:de+Fe,cy:xe+at/2,hx:qe/2*(1+Oo*ee)*Pe,hy:qe/2*(1+Oo*ee)*je,radius:999,bodyX:0,bevel:Ze(Ln*.42,62*Us,H),shadow:.12*Ze(.55,1,H),shadowSoftness:34*Us*Ze(.6,1,H),shadowOffset:22*Us*Ze(.5,1,H),strength:1,color:ss(Tt,Y,ne(St.x)),surface:ue,edgeClear:0,refraction:{paint:Ne=>{Ne.translate(de,xe),gs(Ne,G,{origin:Te,skip:De=>De===Q||De===Ee||De.dataset.glassSlide==="band",onStale:()=>{Gt.dirty=!0,He.wake()}}),Wa(Ne,Te)},refract:Ze(6,37,H)*Us*Ze(.06,1,H),magnify:.12*H,dispersion:.12*H,blurCenter:Ze(.35,4,O),blurEdge:Ze(2.2,4,O),frost:O,part:!0},cursorLight:!0,pointerLight:!0,reflection:A.current.mirror?{height:qe,paint:(Ne,De)=>{Dn(Ne,document.body,{left:Te.left-de,top:Te.top-xe,width:dt+2*de,height:at+xe+ve},De,{skip:Ie=>Ie===Q||Ie===Ee||Ie.hasAttribute("data-glass-skip"),onStale:()=>{Gt.dirty=!0,He.wake()}})}}:void 0,screenX:Te.left+Fe,screenY:Te.top+at/2}},drawn:()=>{!pe||"glassMoving"in G.dataset||(G.dataset.glassMoving="",(j!=="none"||rt.x>.05)&&(G.dataset.glassTraveling=""))},lost:()=>{ze=null,ja(),Jt()}},Ha=()=>!ie&&!A.current.disabled&&A.current.state==="idle",Ga=N=>N.clientX-G.getBoundingClientRect().left,Ba=N=>{if(j!=="drag"||N.pointerId!==ct)return;Re=Ga(N)-Et;const ee=N.timeStamp;for(we.push({x:Re,t:ee});we.length>2&&ee-we[0].t>Os.window;)we.shift();Re>=Je&&fa(),Jt()},c=N=>{if(j!=="drag"||N.pointerId!==ct)return;ct=-1,G.style.cursor="";const ee=ne(Re,0,Je)/Je,H=we[0],O=H&&N.timeStamp-H.t>0&&N.timeStamp-H.t<=Os.window*2?(Re-H.x)/(N.timeStamp-H.t):0;we=[],N.type==="pointerup"&&(ee>=A.current.threshold||ee>=Os.from&&O>=Os.speed)?fa():j="none",Jt()},h=N=>{if(N.button!==0||j==="drag"||!Ha())return;const ee=Ga(N),H=Mt+be.x;if(!(ee<H-10||ee>H+qe+10)){fe=!0,j="drag",ct=N.pointerId,Et=ee-be.x,Re=be.x,we=[{x:be.x,t:N.timeStamp}];try{G.setPointerCapture(N.pointerId)}catch{}G.style.cursor="grabbing",Ea(),Jt()}},y=N=>{if(!Ha())return;const ee=N.key,H=ee==="ArrowRight"||ee==="ArrowUp"?.1:ee==="ArrowLeft"||ee==="ArrowDown"?-.1:ee==="PageUp"?.25:ee==="PageDown"?-.25:0,O=ee===" "||ee==="Enter";!H&&!O&&ee!=="Home"&&ee!=="End"||(N.preventDefault(),!(j==="drag"||O&&N.repeat)&&(fe=!0,O?(j="hold",We=ne(be.x/Je)):($e=ee==="Home"?0:ee==="End"?1:ne((j==="keys"?$e:0)+H),j="keys",$e>=.999?fa():$e<=.001&&(j="none")),Ea(),Jt()))},T=()=>{j!=="hold"&&j!=="keys"||(j="none",Jt())},q=N=>{j==="hold"&&(N.key===" "||N.key==="Enter")&&T()};te.current={unlock:()=>{ie&&(me=!1,Ve=!0,j="none",Jt())},wake:()=>{A.current.disabled&&!me&&!Ve&&(ct!==-1&&G.hasPointerCapture(ct)&&G.releasePointerCapture(ct),ct=-1,we=[],G.style.cursor="",j="none",ie=!1),pt(),Jt()}},G.addEventListener("pointerdown",h),G.addEventListener("pointermove",Ba),G.addEventListener("pointerup",c),G.addEventListener("pointercancel",c),G.addEventListener("keydown",y),G.addEventListener("keyup",q),G.addEventListener("blur",T);const P=new IntersectionObserver(([N])=>{Gt.visible=N.isIntersecting,Gt.visible&&(Ea(),Gt.dirty=!0,Jt()),pt()});P.observe(G);const m=new ResizeObserver(()=>{Ma(),Ka(),pe&&(Gt.dirty=!0),Jt()});m.observe(G),(he=document.fonts)==null||he.addEventListener("loadingdone",st);const k=setInterval(()=>{fe||!A.current.hint||!Ha()||j!=="none"||!Gt.visible||aa.matches||document.hidden||(be.v=8*qe,Jt())},Mc);return Ma(),Ka(),ze==null||ze.add(Gt),()=>{var N;ze==null||ze.remove(Gt),cancelAnimationFrame(Lt),clearInterval(k),Pa.forEach(ee=>ee.cancel()),Be.clearRect(0,0,Q.width,Q.height),P.disconnect(),m.disconnect(),(N=document.fonts)==null||N.removeEventListener("loadingdone",st),G.removeEventListener("pointerdown",h),G.removeEventListener("pointermove",Ba),G.removeEventListener("pointerup",c),G.removeEventListener("pointercancel",c),G.removeEventListener("keydown",y),G.removeEventListener("keyup",q),G.removeEventListener("blur",T),G.style.cursor="",delete G.dataset.glassMoving,delete G.dataset.glassTraveling,G.style.removeProperty("--glass-slide-ink"),te.current=null}},[]);const D=S?{"data-glass-in":""}:{},I=L==="pending"?o??"":L==="success"?s??"":"";I&&(R.current=I);const U="absolute flex items-center justify-center overflow-hidden px-2",ke="absolute inset-0 flex items-center justify-center opacity-0";return b.jsxs("div",{ref:K,role:"slider",tabIndex:z?-1:0,"aria-label":t,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":L==="idle"?0:100,"aria-valuetext":I||void 0,"aria-busy":L==="pending","aria-disabled":z||L!=="idle"||void 0,"data-glass-host":"","data-state":L,"data-disabled":z?"":void 0,className:`relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${E.host} ${F}`,children:[b.jsx(sn,{}),b.jsx("canvas",{ref:re,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}}),b.jsxs("span",{"aria-hidden":!0,"data-glass-slide":"track",className:"absolute inset-y-0 right-0 left-0",children:[b.jsx("span",{"data-glass-slide":"bed",className:"absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",style:{clipPath:Ws}}),b.jsx("span",{"data-glass-slide":"done",className:`absolute inset-0 rounded-full opacity-0 ${w}`}),b.jsx("span",{"data-glass-slide":"status",className:"absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",children:b.jsx("span",{...D,children:R.current},R.current)})]}),b.jsx("span",{"aria-hidden":!0,"data-glass-slide":"label",className:`${U} inset-y-0 right-0 ${E.label} ${g?"text-red-600 dark:text-red-400":""}`,children:X?b.jsxs("span",{className:"relative",children:[b.jsx("span",{className:"motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",children:C}),b.jsx("span",{"data-glass-slide":"band",className:"absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",style:Ec(C.length),children:b.jsx("span",{className:"absolute inset-0 [transform:translateX(75%)]",children:C})})]}):C}),b.jsx("span",{"aria-hidden":!0,"data-glass-slide":"fill",className:`absolute -top-1 left-1 overflow-hidden rounded-full ${E.fill} ${w}`,style:{clipPath:Ws},children:b.jsx("span",{"data-glass-slide":"copy",className:`${U} top-1 ${E.copy}`,children:C})}),b.jsxs("span",{"aria-hidden":!0,"data-glass-slide":"thumb",className:`absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${v?"[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]":"dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${E.thumb}`,children:[b.jsx("span",{"data-glass-slide":"disc",className:"absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"}),b.jsx("span",{"data-glass-slide":"mark",className:`relative flex ${B?vc:""}`,children:b.jsx("span",{"data-glass-slide":"glyph",className:"flex",children:d??b.jsx("svg",{...Pn,strokeWidth:"2.25",children:b.jsx("path",{"data-glass-slide":"ink",d:vn(0)})})})}),b.jsx("span",{"data-glass-slide":"spinner",className:ke,children:b.jsx(zc,{})}),b.jsx("span",{"data-glass-slide":"check",className:`${ke} text-[color:var(--glass-slide-ink)]`,children:b.jsx("svg",{...Pn,strokeWidth:d?2.5:2.25,children:b.jsx("path",{d:vn(1)})})})]}),b.jsx("span",{role:"status",className:"sr-only",children:I||(g?n??"":"")})]})}const Ic={bendMode:"radial",borderColor:"#000000",borderAlpha:0,borderWidth:.95,outlineColor:"#000000",outlineAlpha:0,outlineWidth:.1,frostMix:1,frostEdge:1,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0},Oc="0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)",Xo=.85,as={tintColor:"#282828",tint:.62,borderColor:"#ffffff",borderAlpha:.45,outlineColor:"#000000",outlineAlpha:.17},Uc=3,Wc={clear:"border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function cd({children:t,material:e="clear",tint:a,blur:o=Uc,live:s=!1,optics:n,className:r="",style:i,...l}){const u=/(^|\s)!?rounded-/.test(r)?"":"rounded-[28px]",d={"--glass-card-tint":`${Math.min(1,Math.max(0,a??Xo))*100}%`,"--glass-card-tint-dark":`${Math.min(1,Math.max(0,a??as.tint))*100}%`,"--glass-card-blur":`${Math.max(0,o)}px`},f=W.useMemo(()=>({...Ic,...n,dark:{tintColor:as.tintColor,tint:a??as.tint,borderColor:(n==null?void 0:n.borderColor)??as.borderColor,borderAlpha:(n==null?void 0:n.borderAlpha)??as.borderAlpha,outlineColor:(n==null?void 0:n.outlineColor)??as.outlineColor,outlineAlpha:(n==null?void 0:n.outlineAlpha)??as.outlineAlpha,...n==null?void 0:n.dark}}),[n,a]);return b.jsxs("div",{"data-glass-host":"",className:`${u} ${Wc[e]} ${r}`,style:{...d,...i},...l,children:[b.jsx(vs,{material:e,tint:a??Xo,blur:o,live:s,swell:!1,optics:f}),b.jsx("span",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 rounded-[inherit]",style:{zIndex:-2,boxShadow:Oc}}),t]})}const jc=7,Xc=["--glass-ride-x","--glass-ride-y","--glass-zoom","--glass-clip","--glass-soft"],bn={duration:.4,gap:.01,blur:10},Hc=`
${fr}
${[...Xc,"--glass-list-lit"].map(t=>`@property ${t}{syntax:'*';inherits:false}`).join(`
`)}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - min(var(--glass-i,0),${jc}) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
[data-glass-popup] :is([role=option],[role=menuitem],[data-glass-item])[data-disabled]{--glass-base:.4}
[data-glass-popup][data-glass-arriving] :is([role=listbox],[role=menu],[data-glass-list]){overflow:hidden}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:opacity .16s ease}
[data-glass-popup][data-glass-off]:is([data-starting-style],[data-ending-style]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:0}
[data-glass-anchor]>:not(canvas){translate:0 var(--glass-sway-y,0px);scale:var(--glass-sway-sx,1) var(--glass-sway-sy,1);filter:var(--glass-lit,none)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){translate:var(--glass-ride-x,0px) var(--glass-ride-y,0px);scale:var(--glass-zoom,1);clip-path:var(--glass-clip,none);filter:var(--glass-list-lit,) var(--glass-soft,)}
[data-glass-anchor][data-glass-morphing]>:not(canvas){filter:var(--glass-lit,) blur(var(--glass-label-blur,0px)) opacity(var(--glass-label,1))}
[data-glass-hold]{position:absolute;width:0;height:0;opacity:1;pointer-events:none}
[data-glass-card-shadow]{position:absolute;inset:0;z-index:-2;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 20px 48px oklch(0 0 0 / .105),0 3px 10px oklch(0 0 0 / .045)}
[data-glass-popup][data-glass-tone=dark]>[data-glass-card-shadow]{box-shadow:0 22px 55px oklch(0 0 0 / .34)}
[data-glass-popup][data-glass-off]>[data-glass-card-shadow]{opacity:1!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${bn.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${bn.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${bn.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`,Gc=W.createContext(null),qc={position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0};function Yc({popup:t}){const e=W.useRef(null);return W.useEffect(()=>t.setTrigger(e.current),[t]),b.jsxs(b.Fragment,{children:[b.jsx(sn,{}),b.jsx("style",{href:"liquid-glass-popup",precedence:"default",children:Hc}),b.jsx("canvas",{ref:e,"aria-hidden":!0,style:qc})]})}const On=W.createContext({size:"md",vertical:!1}),tn=W.createContext(!1);function Ho({children:t,orientation:e,disabled:a,loop:o,...s}){return W.useContext(tn)?b.jsx(Zr,{disabled:a,...s,children:t}):b.jsx(Qr,{orientation:e,disabled:a,loop:o,...s,children:b.jsx(tn.Provider,{value:!0,children:t})})}const Go={sm:{pad:"p-0.5",stacked:"rounded-[16px]"},md:{pad:"p-1",stacked:"rounded-[20px]"},lg:{pad:"p-1",stacked:"rounded-[24px]"}},Vc={sm:"h-3.5",md:"h-4",lg:"h-5"},Kc={sm:"h-7 min-w-7 gap-1.5 px-3 text-[13px] [&_svg]:size-3.5",md:"h-8 min-w-8 gap-2 px-3.5 text-sm [&_svg]:size-4",lg:"h-10 min-w-10 gap-2 px-4.5 text-[15px] [&_svg]:size-[18px]"},Zc={sm:12,md:14,lg:18},Qc={sm:6,md:8,lg:8},Jc=1200,eu={shadowOffset:.35,shadowSoftness:.35},tu="bg-white text-neutral-900",au={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function su({children:t,orientation:e="horizontal",size:a="md",material:o="tinted",tint:s,disabled:n,loop:r,tempo:i,className:l="",...u}){const d=e==="vertical",f=W.useContext(Gc);if(W.Children.toArray(t).some(B=>W.isValidElement(B)&&B.type===su))return b.jsx(Ho,{orientation:e,disabled:n,loop:r,"data-glass-tempo":i,className:`inline-flex shrink-0 gap-2 ${d?"flex-col items-stretch":"items-center"} ${l}`,...u,children:t});const w=o==="tinted"&&!/(^|\s)!?bg-/.test(l)?tu:"",v=/(^|\s)!?rounded-/.test(l)?"":d?Go[a].stacked:"rounded-full";return b.jsxs(Ho,{orientation:e,disabled:n,loop:r,"data-glass-host":"","data-glass-tempo":i,"data-glass-fill":f&&o==="tinted"?"":void 0,className:`inline-flex shrink-0 ${d?"flex-col items-stretch":"items-center"} ${v} ${Go[a].pad} font-semibold whitespace-nowrap select-none ${au[o]} ${w} ${l}`,...u,children:[f?b.jsx(Yc,{popup:f}):b.jsx(vs,{material:o,tint:s,optics:d?eu:void 0}),b.jsx(On.Provider,{value:{size:a,vertical:d},children:t})]})}function ud({children:t,asChild:e=!1,reveal:a,className:o="",type:s="button",...n}){const{size:r}=W.useContext(On),i=W.useContext(tn),l=`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full ${Kc[r]} outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:shrink-0`,[u,d]=W.useState(!1),f=W.useRef(0);W.useEffect(()=>()=>clearTimeout(f.current),[]);const w=a!==void 0&&!e,v=(V,K,re=0)=>{clearTimeout(f.current);const te=()=>{d(K),Ui(V.closest('[role="toolbar"]')??V.closest("[data-glass-host]")??V)};re?f.current=window.setTimeout(te,re):te()},{onPointerEnter:B,onPointerLeave:z,onFocus:F,onBlur:E,style:L,...p}=n,g=w?{"aria-label":a,...p,style:{"--glass-gap":`${Qc[r]}px`,...L,paddingInline:`calc(${Zc[r]}px * max(var(--glass-open, 0), ${u?1:0}))`},onPointerEnter:V=>(B==null||B(V),v(V.currentTarget,!0)),onPointerLeave:V=>(z==null||z(V),v(V.currentTarget,!1,V.pointerType==="touch"?Jc:0)),onFocus:V=>(F==null||F(V),V.currentTarget.matches(":focus-visible")&&v(V.currentTarget,!0)),onBlur:V=>(E==null||E(V),v(V.currentTarget,!1))}:n,_=w?`transition-[padding] ${Cs}`:"",S=w?b.jsx(mr,{word:a,shown:u,keep:!0,children:t}):b.jsx(ks,{children:t});if(i)return b.jsx(Vr,{render:e?W.Children.only(t):void 0,type:s,className:`${l} ${_} ${o}`,...g,children:e?void 0:S});if(e){const V=W.Children.only(t);return W.cloneElement(V,{...n,className:`${l} ${V.props.className??""} ${o}`})}return b.jsx("button",{type:s,className:`${l} ${_} ${o}`,...g,children:S})}function dd({className:t=""}){const{size:e,vertical:a}=W.useContext(On),o=W.useContext(tn),s=b.jsx("span",{role:"separator","aria-orientation":a?"horizontal":"vertical",className:`shrink-0 bg-current opacity-20 ${a?"mx-2.5 my-0.5 h-px":`mx-0.5 ${Vc[e]} w-px`} ${t}`});return o?b.jsx(Kr,{render:s}):s}const Ot={stepDur:130,stagger:90,ease:[.35,-.02,.43,1],sideScale:.7,sideOffset:.52,sideOpacity:.17,centerScale:.9,centerBlur:.042,anticDur:100,anticScale:.94,anticLift:.125,landDur:740,landPeak:1.03},nu=t=>Math.max(.067*t,.171*t-2.1),Ys=50*Math.PI/180,ou=120,Pr=1.8,ru=.6,iu=.29,lu=200,cu=`
.t-reel{--reel-cell:1.2em;display:inline-flex;align-items:center;height:var(--reel-cell);font-variant-numeric:tabular-nums;white-space:pre}
.t-reel-col{position:relative;display:inline-block;height:var(--reel-cell);line-height:var(--reel-cell)}
.t-reel-sizer{visibility:hidden}
.t-reel-digit{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;will-change:transform,filter,opacity}
.t-reel-sep{display:inline-block;height:var(--reel-cell);line-height:var(--reel-cell)}
@media (prefers-reduced-motion:reduce){.t-reel-digit{filter:none!important}}
`;function uu([t,e,a,o]){const s=(n,r,i)=>3*n*i*(1-i)*(1-i)+3*r*i*i*(1-i)+i*i*i;return n=>{if(n<=0)return 0;if(n>=1)return 1;let r=0,i=1,l=n;for(let u=0;u<20;u++)s(t,a,l)<n?r=l:i=l,l=(r+i)/2;return s(e,o,l)}}const du=uu(Ot.ease);function qo(t){return t=Math.max(0,Math.min(1,t)),t*t*(3-2*t)}function Br(t){return t>=1?0:Math.exp(-3*t)*Math.cos(3*Math.PI*t)*(1-t)}const hu=(()=>{let t=0;for(let e=1;e<400;e++)t=Math.min(t,Br(e/400));return-t})(),fu=t=>t>="0"&&t<="9";function pu(t,e){t.replaceChildren();const a=[];for(const o of e){if(!fu(o)){const i=document.createElement("span");i.className="t-reel-sep",i.textContent=o,t.appendChild(i);continue}const s=document.createElement("span");s.className="t-reel-col";const n=document.createElement("span");n.className="t-reel-sizer",n.textContent="0",s.appendChild(n);const r=[];for(let i=0;i<10;i++){const l=document.createElement("span");l.className="t-reel-digit",l.textContent=String(i),s.appendChild(l),r.push(l)}t.appendChild(s),a.push({cells:r,digit:+o,pos:+o,from:+o,total:0,dir:1,start:0,carried:!1,done:!0})}return a}function Vs(t,e){t.pos=e,t.cells.forEach((a,o)=>{a.style.transform="none",a.style.filter="none",a.style.zIndex="",a.style.opacity=o===e?"1":"0"})}function _r(t,e){const a=Math.min(t*Ys,Math.PI/2),o=(Math.cos(a)-Math.cos(Ys))/(1-Math.cos(Ys));return{angle:a,scale:Ot.sideScale+(e-Ot.sideScale)*o,back:t<=1?1+(Ot.sideOpacity-1)*t:Ot.sideOpacity*(1-(t-1)/(Pr-1))}}function mu(t,e,a,o,s,n){const r=s.offset/Math.sin(Ys);t.cells.forEach((i,l)=>{let u=((l-e)%10+10)%10;u>5&&(u-=10);const d=Math.abs(u);if(d>=Pr){i.style.opacity="0";return}const f=_r(d,o);let w=(u<0?1:-1)*r*Math.sin(f.angle);const v=(s.centerBlur+(s.sideBlur-s.centerBlur)*Math.min(d,1))*a,B=Math.max(0,Math.min(1,(d-.3)/.5));let z=f.back*(1-(1-a)*B),F=f.scale,E=100-Math.round(d*10);n&&l===t.digit&&(w=w*n.arrive+n.lift,F=n.scale,z=n.opacity,E=200),i.style.transform=`translateY(${w.toFixed(2)}px) scale(${F.toFixed(4)})`,i.style.filter=v>.01?`blur(${v.toFixed(2)}px)`:"none",i.style.opacity=z.toFixed(3),i.style.zIndex=String(E)})}function wn(t,e,a){if(t.done)return!1;const o=e-t.start;if(o<=0)return!0;const s=t.total>0?o/(t.total*Ot.stepDur):1,n=t.total*(1-(t.carried?Math.min(1,s):du(s))),r=t.from+t.dir*(t.total-n);t.pos=r;const i=t.carried?1:Math.min(1,o/ou);t.landAt===void 0&&n<ru&&(t.landAt=e);const l=t.landAt===void 0?-1:e-t.landAt;if(l>=Ot.anticDur+Ot.landDur)return Vs(t,t.digit),t.done=!0,!1;const u=1+(Ot.centerScale-1)*i;let d=i,f=null;if(l>=0){t.landFrom||(t.landFrom=_r(n,u));const w=1-qo(l/(Ot.anticDur+Ot.landDur*iu));if(l<Ot.anticDur){const v=qo(l/Ot.anticDur);f={scale:t.landFrom.scale+(Ot.anticScale-t.landFrom.scale)*v,lift:-a.anticLift*v,opacity:t.landFrom.back+(1-t.landFrom.back)*v,arrive:w}}else{const v=l-Ot.anticDur,B=v/Ot.landDur,z=Br(B);f={scale:B<1/6?1+(Ot.anticScale-1)*z:1-(Ot.landPeak-1)*z/hu,lift:-a.anticLift*z,opacity:1,arrive:w},d=1-Math.min(1,v/lu)}}return mu(t,r,d,u,a,f),!0}function gu({value:t,follow:e=!1,locales:a,format:o,className:s}){const n=new Intl.NumberFormat(a,o).format(t),r=W.useRef(null),i=W.useRef(n).current,l=W.useRef({text:n,value:t,cols:null,raf:0});return W.useEffect(()=>{const u=r.current;if(!u)return;const d=l.current;if(d.cols&&n===d.text){d.value=t;return}cancelAnimationFrame(d.raf);const f=d.cols,w=pu(u,n),v=e&&t<d.value?-1:1,B=d.text.replace(/\D/g,"");if(d.cols=w,d.text=n,d.value=t,!f||matchMedia("(prefers-reduced-motion: reduce)").matches){w.forEach(p=>Vs(p,p.digit));return}const z=parseFloat(getComputedStyle(u).fontSize)||16,F={offset:Ot.sideOffset*z,sideBlur:nu(z),centerBlur:Ot.centerBlur*z,anticLift:Ot.anticLift*z},E=performance.now();w.forEach((p,g)=>{const _=w.length-1-g,S=f[f.length-1-_];if(p.carried=!!S&&!S.done,S&&p.carried&&S.digit===p.digit&&S.start<=E){Object.assign(p,{from:S.from,total:S.total,dir:S.dir,start:S.start,carried:S.carried,landAt:S.landAt,landFrom:S.landFrom,done:!1}),wn(p,E,F);return}p.from=p.carried?(S.pos%10+10)%10:+(B[B.length-1-_]??0),p.dir=v,p.total=((p.digit-p.from)*v%10+10)%10,p.carried&&p.total>9.5&&(p.dir=-v,p.total=10-p.total),p.start=p.carried?E:E+g*Ot.stagger,p.done=!p.carried&&p.from===p.digit,p.done?Vs(p,p.digit):p.carried?wn(p,E+.01,F):Vs(p,p.from)});const L=()=>{const p=performance.now();let g=!1;for(const _ of w)wn(_,p,F)&&(g=!0);g&&(d.raf=requestAnimationFrame(L))};L()},[n,t,e]),W.useEffect(()=>()=>cancelAnimationFrame(l.current.raf),[]),b.jsxs("span",{className:s,children:[b.jsx("style",{href:"glass-counter",precedence:"default",children:cu}),b.jsx("span",{ref:r,"aria-hidden":!0,className:"t-reel",suppressHydrationWarning:!0,children:i}),b.jsx("span",{className:"sr-only",children:n})]})}const xu=.6,$r=10.25,vu={bendMode:"radial",borderColor:"#000000",borderAlpha:.08,borderWidth:.3,frostMix:.89,frostEdge:1.15,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0},bu={tintColor:"#000000",borderColor:"#ffffff",borderAlpha:.79},wu={x:96,y:240,fixedWidth:!0},yn=10,Bn=44,Ks=Bn+10,za={x:40,rampX:143,rampTop:120,rampBottom:0,layers:4,peak:2};function yu(t,e){const a=Math.max(1,Math.round(za.layers)),o=a*(a+1)*(2*a+1)/6,s=Math.max(0,t*za.peak);return Array.from({length:a},(n,r)=>{const i=(d,f,w=0)=>`${(Math.max(0,d)*f/a-w).toFixed(1)}px`,l=`linear-gradient(to right, transparent ${i(za.rampX,r,e.left)}, #000 ${i(za.rampX,r+1,e.left)}, #000 calc(100% - ${i(za.rampX,r+1,e.right)}), transparent calc(100% - ${i(za.rampX,r,e.right)}))`,u=`linear-gradient(to bottom, transparent ${i(za.rampTop,r)}, #000 ${i(za.rampTop,r+1)}, #000 calc(100% - ${i(za.rampBottom,r+1)}), transparent calc(100% - ${i(za.rampBottom,r)}))`;return{blur:`blur(${(s*(r+1)/Math.sqrt(o)).toFixed(2)}px)`,mask:`${l}, ${u}`}})}const js={wait:.5,from:.8,mass:1,stiffness:256,damping:19.2,haze:40},Mn={time:.15,blur:10,scale:1.03},Yo=48;function Mu({mass:t,stiffness:e,damping:a}){const o=Math.sqrt(Math.max(1,e)/Math.max(.05,t)),s=Math.max(.05,a/(2*Math.sqrt(Math.max(1,e)*Math.max(.05,t)))),n=Math.min(3,Math.max(.15,Math.log(500)/(Math.min(s,1)*o))),r=u=>{if(s<1){const d=o*Math.sqrt(1-s*s);return 1-Math.exp(-s*o*u)*(Math.cos(d*u)+s*o/d*Math.sin(d*u))}return 1-Math.exp(-o*u)*(1+o*u)},i=24,l=Array.from({length:i+1},(u,d)=>d===i?1:Number(r(n*d/i).toFixed(3)));return{time:n,easing:`linear(${l.join(",")})`}}const Eu="border border-black/8 bg-white/(--glass-toast-tint) text-neutral-900 backdrop-blur-(--glass-toast-blur) backdrop-saturate-150 dark:border-white/8 dark:bg-black/(--glass-toast-tint) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",Su="absolute inset-x-0 origin-bottom z-[calc(100-var(--glass-toast-index,var(--toast-index)))] h-[calc(var(--glass-toast-open)*var(--toast-height)+(1-var(--glass-toast-open))*var(--toast-front-height))] data-[front]:h-(--toast-height) [translate:var(--toast-swipe-x,0px)_calc(var(--y)+var(--toast-swipe-y,0px))] [scale:calc(1-(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*0.05)]",Ru="top-0 [--y:calc(var(--glass-toast-open)*(var(--glass-toast-offset,var(--toast-offset))+var(--glass-toast-index,var(--toast-index))*var(--glass-toast-gap)+var(--glass-toast-head))+(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*10px)]",Tu="bottom-0 [--glass-toast-after:max(0,var(--glass-toast-count,var(--toast-count))-1-var(--glass-toast-index,var(--toast-index)))] [--y:calc(-1*(var(--glass-toast-open)*(var(--glass-toast-stack,var(--toast-stack-height))-var(--glass-toast-offset,var(--toast-offset))-var(--toast-height,0px)+var(--glass-toast-after)*var(--glass-toast-gap))+(1-var(--glass-toast-open))*var(--glass-toast-after)*10px))]",ku="[transition:translate_.45s_cubic-bezier(.22,1,.36,1),scale_.45s_cubic-bezier(.22,1,.36,1),height_.45s_cubic-bezier(.22,1,.36,1),opacity_.25s_ease-out] data-[arriving]:[transition:opacity_.2s_ease-out_var(--glass-toast-wait),scale_var(--glass-toast-time,.6s)_var(--glass-toast-spring,linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1))_var(--glass-toast-wait),translate_.45s_cubic-bezier(.22,1,.36,1),height_.45s_cubic-bezier(.22,1,.36,1)] data-[starting-style]:opacity-0 data-[starting-style]:[transition:none] data-[starting-style]:data-[front]:[scale:var(--glass-toast-from,0.8)] data-[ending-style]:opacity-0 motion-safe:data-[ending-style]:[scale:calc((1-(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*0.05)*var(--glass-toast-leave-scale,1.03))] data-[ending-style]:[transition:opacity_var(--glass-toast-leave,.15s)_ease-out,scale_var(--glass-toast-leave,.15s)_ease-out,translate_.3s_cubic-bezier(.32,.72,0,1)] data-[ending-style]:data-[swipe-direction=left]:[translate:-110%_var(--y)] data-[ending-style]:data-[swipe-direction=right]:[translate:110%_var(--y)] data-[ending-style]:data-[swipe-direction=up]:[translate:0_calc(var(--y)-100%)] data-[ending-style]:data-[swipe-direction=down]:[translate:0_calc(var(--y)+100%)] data-[swiping]:[transition:none] motion-reduce:[transition-property:opacity]! motion-reduce:[transition-delay:0s]!",Nr="inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-[13px] font-semibold whitespace-nowrap outline-none transition-[background-color,scale,opacity] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 data-[pending]:opacity-60",Un=W.createContext(null);function Cu(){const t=W.useRef(new Set),e=W.useRef(new WeakMap),a=W.useRef({running:!1,still:0,release:null});return W.useEffect(()=>()=>{var o,s;return(s=(o=a.current).release)==null?void 0:s.call(o)},[]),o=>{o&&t.current.add(o);const s=a.current;if(s.still=0,s.running)return;const n=Qa();n&&(s.running=!0,s.release=n.drive(r=>{let i=!1;for(const l of t.current){if(!l.isConnected){t.current.delete(l);continue}const u=l.getBoundingClientRect(),d=`${u.left.toFixed(2)}|${u.top.toFixed(2)}|${u.width.toFixed(2)}|${u.height.toFixed(2)}`;d!==e.current.get(l)&&(e.current.set(l,d),l.dispatchEvent(new Event("glass-measure")),i=!0)}return s.still=i?0:s.still+r,s.running=s.still<.25,s.running}))}}const En=new Set;function Au(t,e){W.useEffect(()=>{const a={toaster:t,place:e};En.add(a);let o=new Set(t.toasts().map(n=>n.id));const s=t.subscribe(()=>{const n=t.toasts().map(i=>i.id),r=n.some(i=>!o.has(i));if(o=new Set(n),!!r)for(const i of En)i.place!==e&&i.toaster!==t&&i.toaster.toasts().length&&i.toaster.dismiss()});return()=>{s(),En.delete(a)}},[t,e])}function hd({children:t,gather:e=!0,offset:a=16,title:o,labels:s,tint:n=xu,blur:r=$r,optics:i,className:l="",side:u="top",align:d="end",expanded:f=!1,toaster:w,...v}){const B=Cu();Au(w??lo,`${u} ${d}`);const[z,F]=W.useState(!1),[E,L]=W.useState(null),[p,g]=W.useState(0),[_,S]=W.useState(0),V=f||z&&p>1,K=W.useRef({stack:0,count:1});W.useEffect(()=>{const U=E==null?void 0:E.querySelector('[data-slot="toast-list"]');if(!E||!U)return;const ke=()=>{const Q=U.querySelectorAll(":scope > :not([data-ending-style])").length;g(U.children.length),S(Q);const Be=parseFloat(E.style.getPropertyValue("--toast-stack-height"));Q>1&&Be>0&&Number(E.style.getPropertyValue("--toast-count"))===Q&&(K.current={stack:Be,count:Q})};ke();const G=new MutationObserver(ke);return G.observe(U,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-ending-style"]}),G.observe(E,{attributes:!0,attributeFilter:["style"]}),()=>G.disconnect()},[E]),W.useEffect(()=>{p<2&&F(!1)},[p]);const[re,te]=W.useState(!1);W.useEffect(()=>{if(p>1)return te(!0);const U=window.setTimeout(()=>te(!1),320);return()=>clearTimeout(U)},[p]);const x=W.useMemo(()=>({tint:n,blur:r,side:u,gather:e,moved:B,seen:L,optics:{...vu,...i,dark:{...bu,...i!=null&&i.borderColor?{borderColor:i.borderColor}:null,...(i==null?void 0:i.borderAlpha)!==void 0?{borderAlpha:i.borderAlpha}:null,...i==null?void 0:i.dark}}}),[n,r,u,e,i]),R=W.useRef({x:0,y:0}),M=U=>{V||p<2||U.target.closest("button, a, input, textarea, select")||Math.hypot(U.clientX-R.current.x,U.clientY-R.current.y)>6||F(!0)},$=U=>{!V&&p>1&&U.target.matches(":focus-visible")&&F(!0)},C=V&&p>1,X=C&&_>1,A=u==="bottom"?X?`calc(-1 * (var(--toast-stack-height, 0px) + (var(--toast-count, 1) - 1) * ${yn}px + ${Ks-Bn}px))`:`${-(K.current.stack+(K.current.count-1)*yn+Ks-Bn)}px`:void 0,D=`${Math.max(0,a)}px`,I={inset:"auto",[u]:u==="top"?`calc(env(safe-area-inset-top, 0px) + ${D})`:`calc(var(--keyboard-inset, 0px) + env(safe-area-inset-bottom, 0px) + ${D})`,...d==="center"?{left:"50%",translate:"-50% 0"}:d==="start"?{insetInlineStart:`calc(env(safe-area-inset-left, 0px) + ${D})`}:{insetInlineEnd:`calc(env(safe-area-inset-right, 0px) + ${D})`},"--glass-toast-gap":`${yn}px`,"--glass-toast-open":V?1:0,"--glass-toast-head":C?`${Ks}px`:"0px","--glass-toast-behind":V?"visible":"hidden","--glass-toast-tint":`${Math.min(1,Math.max(0,n))*100}%`,"--glass-toast-blur":`${Math.max(0,r)}px`};return b.jsxs(Un.Provider,{value:x,children:[b.jsx(Jr,{"data-glass-skip":"","data-listed":V?"":void 0,toaster:w,side:u,align:d,expanded:V,style:I,onPointerDown:U=>R.current={x:U.clientX,y:U.clientY},onClick:M,onFocus:$,className:`group/toaster m-0 h-(--toast-front-height) [contain:layout] [-webkit-tap-highlight-color:transparent] [interpolate-size:numeric-only] w-[min(22.5rem,calc(100vw-2rem))] overflow-visible border-0 bg-transparent p-0 text-inherit data-[listed]:h-[calc(var(--toast-stack-height)+(var(--toast-count)-1)*var(--glass-toast-gap)+var(--glass-toast-head))] ${l}`,...v,children:t??(U=>b.jsxs(Lu,{children:[b.jsxs("div",{className:"flex min-w-0 flex-1 flex-col gap-0.5 py-0.5",children:[b.jsx(zr,{}),b.jsx(Ir,{})]}),U.cancel&&b.jsx(Bu,{action:U.cancel.onCancel,children:U.cancel.label}),b.jsx(Or,{})]}))}),E&&(p>1||re)&&rr.createPortal(b.jsx(Fu,{shown:X,side:u,lift:A,title:o,less:f?void 0:(s==null?void 0:s.less)??"Show less",clear:(s==null?void 0:s.clear)??"Clear",moved:B,onLess:()=>F(!1),onClear:()=>(w??lo).dismiss()}),E)]})}const Dr=W.createContext(!1);function Vo({word:t,at:e,children:a}){return b.jsx(mr,{word:t,shown:W.useContext(Dr)===(e==="reach"),children:a})}function Fu({shown:t,side:e,lift:a,title:o,less:s,clear:n,moved:r,onLess:i,onClear:l}){const u=W.useRef(null),d=W.useContext(Un),f=(d==null?void 0:d.blur)??$r,w=Math.max(0,za.x),[v,B]=W.useState({left:0,right:0});W.useLayoutEffect(()=>{const _=u.current;if(!_)return;const S=()=>{const V=_.getBoundingClientRect(),K=Math.max(0,Math.ceil(w-V.left)),re=Math.max(0,Math.ceil(w-(document.documentElement.clientWidth-V.right)));B(te=>te.left===K&&te.right===re?te:{left:K,right:re})};return S(),window.addEventListener("resize",S),()=>window.removeEventListener("resize",S)},[w]);const z=yu(f,v),[F,E]=W.useState(!1);W.useEffect(()=>{const _=u.current;if(!_)return;const S=()=>_.querySelectorAll("[data-glass-host]").forEach(r);return S(),_.addEventListener("transitionrun",S),()=>_.removeEventListener("transitionrun",S)},[r]),W.useEffect(()=>{t||E(!1)},[t]);const L={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.5,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,className:"pointer-events-none size-3"},p=`gap-0! transition-[padding] ${Cs}`,g=`transition-opacity duration-300 ease-out ${t?"opacity-100":"opacity-0"}`;return b.jsxs("div",{ref:u,inert:!t,className:`absolute inset-x-0 h-11 transition-[translate] duration-300 ease-out motion-reduce:transition-none ${e==="top"?"top-0":"bottom-0"} ${t?"":`pointer-events-none ${a?"":"translate-y-2"}`}`,style:a?{translate:`0 calc(${a} + ${t?0:8}px)`}:void 0,children:[b.jsx("span",{"aria-hidden":!0,className:"pointer-events-none absolute",style:{top:-50,bottom:-40,left:v.left-w,right:v.right-w},children:z.map((_,S)=>b.jsx("span",{className:`absolute inset-0 ${g}`,style:{backdropFilter:_.blur,WebkitBackdropFilter:_.blur,maskImage:_.mask,WebkitMaskImage:_.mask,maskComposite:"intersect",WebkitMaskComposite:"source-in"}},S))}),b.jsxs("div",{className:`relative flex h-full items-center gap-2 pr-1.5 pl-4 group-has-[[data-glass-toast][data-glass-tone=dark]]/toaster:text-white group-has-[[data-glass-toast][data-glass-tone=light]]/toaster:text-neutral-900 ${g}`,children:[b.jsx("span",{className:"min-w-0 flex-1 truncate text-[15px] font-semibold",children:o}),b.jsxs(Dr.Provider,{value:F,children:[s!==void 0&&b.jsx(ko,{size:"sm",tint:1,pull:!1,"aria-label":s,onClick:i,className:`${p} ${F?"px-2.5!":"px-3.5!"}`,children:b.jsx(Vo,{word:s,at:"rest",children:b.jsx("svg",{...L,children:b.jsx("path",{d:e==="top"?"M6 15l6-6 6 6":"M6 9l6 6 6-6"})})})}),b.jsx(ko,{size:"sm",tint:1,pull:!1,"aria-label":n,onClick:l,onPointerEnter:()=>E(!0),onPointerLeave:()=>E(!1),onFocus:_=>_.target.matches(":focus-visible")&&E(!0),onBlur:()=>E(!1),className:`${p} ${F?"px-3.5!":"px-2.5!"}`,children:b.jsx(Vo,{word:n,at:"reach",children:b.jsx("svg",{...L,children:b.jsx("path",{d:"M6 6l12 12M18 6L6 18"})})})})]})]})]})}function Lu({children:t,icon:e,className:a="",...o}){const s=W.useContext(Un);if(!s)throw new Error("GlassToast must be used inside <GlassToaster>.");const n=W.useRef(null),[r,i]=W.useState(!0),{side:l,gather:u,moved:d,seen:f}=s;W.useEffect(()=>{var te;const v=(te=n.current)==null?void 0:te.parentElement;if(!v)return;d(v);const B=()=>d(v),z=x=>x.buttons&&d(v);v.addEventListener("transitionrun",B),v.addEventListener("pointerdown",B),v.addEventListener("pointermove",z);const F=v.closest('[data-slot="toast-region"]');let E={index:"",offset:"",count:"",stack:""},L=0;const p=()=>{L=0,!v.hasAttribute("data-ending-style")&&(E={index:v.style.getPropertyValue("--toast-index"),offset:v.style.getPropertyValue("--toast-offset"),count:(F==null?void 0:F.style.getPropertyValue("--toast-count"))??"",stack:(F==null?void 0:F.style.getPropertyValue("--toast-stack-height"))??""})},g=new MutationObserver(()=>{if(!v.hasAttribute("data-ending-style"))return void(L||(L=requestAnimationFrame(p)));!E.index||v.style.getPropertyValue("--glass-toast-index")||(v.style.setProperty("--glass-toast-index",E.index),v.style.setProperty("--glass-toast-offset",E.offset||"0px"),E.count&&v.style.setProperty("--glass-toast-count",E.count),E.stack&&v.style.setProperty("--glass-toast-stack",E.stack))});g.observe(v,{attributes:!0,attributeFilter:["style","data-ending-style"]}),F&&g.observe(F,{attributes:!0,attributeFilter:["style"]}),p(),F&&f(F);const _=u&&!!F&&v.hasAttribute("data-front")&&!v.hasAttribute("data-ending-style")&&vr(),S=window.setTimeout(()=>{if(!_||!F||!v.isConnected||v.hasAttribute("data-ending-style"))return;const x=F.getBoundingClientRect(),R=v.offsetHeight,M=Math.max(0,(Number(F.style.getPropertyValue("--toast-count"))||1)-1),$=l==="top"?x.top+R/2:F.hasAttribute("data-listed")?x.top+Ks+R/2:x.bottom-M*10-R/2;Yi({x:x.left+x.width/2,y:$},{skip:C=>C===F,haze:js.haze})},Yo),V=_?Yo+Math.round(At.in*js.wait):0,K=Mu(js);v.style.setProperty("--glass-toast-wait",`${V}ms`),v.style.setProperty("--glass-toast-from",String(js.from)),v.style.setProperty("--glass-toast-time",`${K.time.toFixed(3)}s`),v.style.setProperty("--glass-toast-spring",K.easing),v.style.setProperty("--glass-toast-leave",`${Mn.time}s`),v.style.setProperty("--glass-toast-leave-blur",`${Mn.blur}px`),v.style.setProperty("--glass-toast-leave-scale",String(Mn.scale));const re=window.setTimeout(()=>i(!1),V+K.time*1e3+50);return()=>{clearTimeout(re),clearTimeout(S),cancelAnimationFrame(L),g.disconnect(),v.removeEventListener("transitionrun",B),v.removeEventListener("pointerdown",B),v.removeEventListener("pointermove",z)}},[]);const w=/(^|\s)!?rounded-/.test(a)?"":"rounded-[22px]";return b.jsxs(ei,{"data-glass-host":"","data-glass-toast":"","data-arriving":r?"":void 0,className:`group/toast ${l==="top"?Ru:Tu} ${Su} ${ku} ${w} ${Eu} text-sm outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] ${a}`,...o,children:[b.jsx(vs,{material:"clear",tint:s.tint,blur:s.blur,swell:!1,slack:wu,optics:s.optics}),b.jsx("span",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_10px_30px_rgb(0_0_0/0.1)]",style:{zIndex:-2}}),b.jsx("div",{ref:n,className:"flex h-full items-center gap-3 overflow-hidden rounded-[inherit] py-3 pr-3 pl-4 transition-opacity duration-200 group-[:not([data-front])]/toast:opacity-(--glass-toast-open) group-[:not([data-front])]/toast:[transition-delay:calc((1-var(--glass-toast-open))*300ms)] motion-safe:group-data-[ending-style]/toast:[filter:blur(var(--glass-toast-leave-blur,10px))] motion-safe:group-data-[ending-style]/toast:[transition:filter_var(--glass-toast-leave,.15s)_linear(0.2,0.55,0.8,0.93,1)]",children:b.jsx(Pu,{icon:e,children:t})}),b.jsx(_u,{})]})}function Pu({icon:t,children:e}){return b.jsxs(b.Fragment,{children:[t===void 0?b.jsx($u,{}):t,e??b.jsxs(b.Fragment,{children:[b.jsxs("div",{className:"flex min-w-0 flex-1 flex-col gap-0.5 py-0.5",children:[b.jsx(zr,{}),b.jsx(Ir,{})]}),b.jsx(Or,{})]})]})}function zr({className:t="",...e}){return b.jsx(ti,{className:`leading-snug font-semibold ${t}`,...e})}function Ir({className:t="",...e}){return b.jsx(ai,{className:`leading-snug opacity-70 ${t}`,...e})}function Or({className:t="",...e}){return b.jsx(si,{"data-glass-pick":"",className:`${Nr} bg-current/10 hover:bg-current/15 ${t}`,...e})}function Bu({className:t="",...e}){return b.jsx(ir,{"data-glass-pick":"",className:`${Nr} -mx-1.5 px-2.5 opacity-70 hover:opacity-100 ${t}`,...e})}function _u(){return b.jsx(ir,{"aria-label":"Close",className:"absolute -top-1.5 -left-1.5 z-[1] grid size-5.5 cursor-pointer place-items-center rounded-full bg-white text-neutral-600 opacity-0 shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] outline-none transition-[opacity,scale] duration-150 group-hover/toast:opacity-100 group-focus-visible/toast:opacity-100 group-has-[:focus-visible]/toast:opacity-100 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.92] motion-reduce:active:scale-100 group-[:not([data-front])]/toast:[visibility:var(--glass-toast-behind)] group-data-[ending-style]/toast:invisible! group-data-[glass-tone=dark]/toast:bg-neutral-800 group-data-[glass-tone=dark]/toast:text-neutral-300 group-data-[glass-tone=dark]/toast:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] group-data-[glass-tone=dark]/toast:hover:text-white [@media(hover:none)]:opacity-100",children:b.jsx("svg",{"aria-hidden":!0,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.75,strokeLinecap:"round",className:"pointer-events-none size-2.5",children:b.jsx("path",{d:"M6 6l12 12M18 6L6 18"})})})}function $u(){const t="hidden size-5 shrink-0",e={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0};return b.jsxs(b.Fragment,{children:[b.jsxs("svg",{...e,className:`${t} group-data-[type=success]/toast:block`,children:[b.jsx("circle",{cx:"12",cy:"12",r:"9",opacity:"0.35"}),b.jsx("path",{"data-glass-draw":"",d:"M8 12.5l2.75 2.75L16 9.5"})]}),b.jsxs("svg",{...e,className:`${t} group-data-[type=info]/toast:block`,children:[b.jsx("circle",{cx:"12",cy:"12",r:"9",opacity:"0.35"}),b.jsx("path",{d:"M12 11v5.5M12 7.75v.01"})]}),b.jsxs("svg",{...e,className:`${t} group-data-[type=warning]/toast:block`,children:[b.jsx("path",{d:"M12 4.5l8.5 14.5h-17z",opacity:"0.35"}),b.jsx("path",{d:"M12 10.5v3.75M12 16.9v.01"})]}),b.jsxs("svg",{...e,className:`${t} group-data-[type=error]/toast:block`,children:[b.jsx("circle",{cx:"12",cy:"12",r:"9",opacity:"0.35"}),b.jsx("path",{d:"M9 9l6 6M15 9l-6 6"})]}),b.jsxs("svg",{...e,"data-glass-spin":"",className:`${t} group-data-[type=loading]/toast:block`,children:[b.jsx("circle",{cx:"12",cy:"12",r:"9",opacity:"0.2"}),b.jsx("path",{d:"M21 12a9 9 0 0 0-9-9"})]})]})}function Ko(t,e,a,o,s,n){const r=Math.max(0,Math.min(n,o/2,s/2));t.beginPath(),t.roundRect(e,a,Math.max(o,0),Math.max(s,0),r)}function Ur(t,e){const{x:a,y:o,length:s,height:n,fillEnd:r}=e;Ko(t,a,o-n/2,s,n,n/2),t.fillStyle=e.track,t.fill();const i=Math.max(a+n,r);r<=a||(e.fillOpacity??1)<=0||(t.save(),t.globalAlpha=e.fillOpacity??1,Ko(t,a,o-n/2,i-a,n,n/2),t.fillStyle=e.accent,t.fill(),t.restore())}function Wr(t,e){return{...t,refraction:t.refraction*e,restRefraction:t.restRefraction*e,bevelWidth:t.bevelWidth*e,shadowSoftness:t.shadowSoftness*e,shadowOffset:t.shadowOffset*e}}function As(t,e,a,o,s){const n=t.x-e;if(o>.9995){const i=t.v+a*n,l=Math.exp(-a*s);t.x=e+(n+i*s)*l,t.v=(t.v-a*i*s)*l}else{const i=a*Math.sqrt(1-o*o),l=(t.v+o*a*n)/i,u=Math.exp(-o*a*s),d=Math.cos(i*s),f=Math.sin(i*s),w=(n*d+l*f)*u;t.x=e+w,t.v=u*i*(l*d-n*f)-o*a*w}const r=Math.abs(t.x-e)<5e-4*Math.max(1,Math.abs(e))&&Math.abs(t.v)<.005;return r&&(t.x=e,t.v=0),!r}const an={omega:16,zeta:.6},Ra=(t,e,a)=>t+(e-t)*a,ms=t=>Math.max(0,Math.min(1,t)),Wn={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function jr(t,e,a,o,s=Wn){const n=Math.max(-.12,Math.min(1.15,t)),r=ms(t),i=Ra(e.w/2,a.w/2,n),l=Ra(e.h/2,a.h/2,n),u=o*(1-r),d=1-u;return{hx:i,hy:l,radius:Math.min(Ra(e.h/2,s.cornerRadius,r),Math.min(i,l)-1),bevel:Math.max(Ra(e.h*.42,s.bevelWidth,r),2),refract:Ra(s.restRefraction,s.refraction,r)*Ra(.06,1,d),mag:s.magnification*r,disp:s.dispersion*d,blurCenter:Ra(s.blurCenter,s.frostBlur,u),blurEdge:Ra(s.blurEdge,s.frostBlur,u),frost:u,rim:s.rimIntensity*Ra(.04,1,d),caustic:s.causticStrength*d,inner:s.innerShading*d,topRefl:s.topReflection*d,shadowOpacity:s.shadowOpacity*Ra(.55,1,r)*d,shadowSoftness:s.shadowSoftness*Ra(.6,1,r),shadowOffset:s.shadowOffset*Ra(.5,1,r)}}function Xr(t){const e=W.useRef(null),a=W.useRef(t);a.current=t;const o=W.useRef(null);W.useEffect(()=>{const r=e.current;if(!r)return;let i=!1;return ni(async()=>{const{getGlassRuntime:l}=await Promise.resolve().then(()=>Zu);return{getGlassRuntime:l}},void 0,import.meta.url).then(({getGlassRuntime:l})=>l()).then(l=>l.createView(r,()=>a.current)).then(l=>{i?l.dispose():o.current=l}).catch(l=>console.warn("Liquid glass renderer unavailable",l)),()=>{var l;i=!0,(l=o.current)==null||l.dispose(),o.current=null}},[]),W.useEffect(()=>{var r;(r=o.current)==null||r.invalidate()});const s=W.useCallback(()=>{var r;return(r=o.current)==null?void 0:r.invalidate()},[]),n=W.useCallback(()=>{var r;return((r=o.current)==null?void 0:r.stats())??{renders:0,ms:0}},[]);return{canvasRef:e,invalidate:s,stats:n}}const Nu={sun:{circles:[[12,12,4]],paths:["M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"]},moon:{paths:["M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"]},plus:{paths:["M12 5v14M5 12h14"]},minus:{paths:["M5 12h14"]},check:{paths:["m5 12.5 4.5 4.5L19 7.5"]},close:{paths:["M6 6l12 12M18 6 6 18"]},search:{circles:[[11,11,6.5]],paths:["m16 16 4.5 4.5"]},"arrow-right":{paths:["M4.5 12h15M13.5 6l6 6-6 6"]},"chevron-down":{paths:["m6 9 6 6 6-6"]},settings:{circles:[[12,12,3]],paths:["M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"]},bell:{paths:["M18 8.5a6 6 0 1 0-12 0c0 7-3 8.5-3 8.5h18s-3-1.5-3-8.5Z","M13.7 20.5a2 2 0 0 1-3.4 0"]},volume:{paths:["M11 5 6 9H2.5v6H6l5 4V5Z","M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"]},sparkle:{paths:["M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z"]}};function Zo({name:t="sparkle",size:e=15,strokeWidth:a=2,className:o}){var n;const s=Nu[t];return b.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:a,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",className:o,children:[(n=s.circles)==null?void 0:n.map(([r,i,l])=>b.jsx("circle",{cx:r,cy:i,r:l},`${r}-${i}-${l}`)),s.paths.map(r=>b.jsx("path",{d:r},r))]})}function Hr(t,e){const[a,o]=W.useState(t);return W.useEffect(()=>o(t),[t]),[a,n=>{o(n),e==null||e(n)}]}const Du="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]";function zu(){const t=W.useRef(null),[e,a]=W.useState({width:0,height:0});return W.useEffect(()=>{const o=t.current;if(!o)return;const s=()=>a({width:o.offsetWidth,height:o.offsetHeight});s();const n=new ResizeObserver(s);return n.observe(o),()=>n.disconnect()},[]),[t,e]}const Qo=32,Zs={w:245,h:120},_n={w:132,h:68},Iu=22,Ou=_n.h/Zs.h,Ta={x:80,top:80,bottom:220},Sn={sm:8,md:12,lg:18,xl:26};function fd({value:t=50,onChange:e,min:a=0,max:o=100,step:s=1,label:n="Volume",name:r,theme:i,color:l,size:u="md",startIcon:d="none",endIcon:f="none",showValue:w=!0,restFrost:v=1,lensScale:B=1,refraction:z=37,dispersion:F=.12,rimIntensity:E=.55,magnification:L=0,motionStretch:p=3,motionSmoothing:g=30,pressSpeed:_=an.omega,pressBounce:S=1-an.zeta}){const[V,K]=Hr(t,e),[re,{width:te}]=zu(),x=Sn[u]/Qo,R=Math.max(te/x,1),M=_n.h*x+8,$=o>a?ms((V-a)/(o-a)):0,C=W.useRef({value:{x:$,v:0},press:{x:0,v:0},stretch:0,pressed:!1}),X=W.useRef(null),A=Math.min(1,Math.max(Ou,B))||1,D={...Wn,refraction:z,dispersion:F,rimIntensity:E,magnification:L},I=A===1?D:Wr(D,A),U=A===1?Zs:{w:Zs.w*A,h:Zs.h*A},ke=()=>{const oe=C.current,le=jr(oe.press.x,_n,U,v,I),Me=ms(oe.press.x),Ae=le.hx*(1-.44*Me);return{lens:le,x:Math.min(R-Ae,Math.max(Ae,oe.value.x*R-Iu*A*Me))}},{canvasRef:G}=Xr({width:te+Ta.x*2*x,height:(Ta.top+Ta.bottom)*x,unit:x,cursorLight:!0,step(oe,le){const Me=C.current,Ae=Me.pressed?1:0;if(le)return Me.value={x:$,v:0},Me.press={x:Ae,v:0},Me.stretch=0,!1;const Ee=As(Me.value,$,Math.max(g,.01),1,oe),ut=Me.value.v*R,Z=Math.max(-.04,Math.min(.04,ut*3e-5*p));Me.stretch+=(Z-Me.stretch)*Math.min(1,oe*18);const xt=Math.min(1,Math.max(.05,1-S)),tt=As(Me.press,Ae,Math.max(_,.01),xt,oe);return Ee||tt||Math.abs(Me.stretch)>1e-4},draw(oe,le,Me){const Ae=C.current;Ur(oe,{x:Ta.x*x,y:Ta.top*x,length:te,height:Qo*x,fillEnd:(Ta.x+Ae.value.x*R)*x,track:Me.track,accent:l??Me.accent});const{lens:Ee,x:ut}=ke();return{...Ee,x:Ta.x+ut,y:Ta.top,stretchX:1+Math.abs(Ae.stretch),stretchY:1-Math.abs(Ae.stretch)*.45,shiftX:Ae.stretch*-60,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}}),Q=oe=>{const le=a+ms(oe)*(o-a);K(ui(le,{min:a,max:o,step:s}).value)},Be=oe=>oe.clientX-oe.currentTarget.getBoundingClientRect().left,Le=oe=>{if(oe.button!==0||X.current)return;oe.currentTarget.setPointerCapture(oe.pointerId),C.current.pressed=!0;const le=Be(oe),{lens:Me,x:Ae}=ke();let Ee=$;Math.abs(le/x-Ae)>Me.hx+8&&(Ee=le/te,Q(Ee)),X.current={id:oe.pointerId,startX:le,startFraction:Ee,before:V,moved:!1},oe.preventDefault()},Ge=oe=>{const le=X.current;if(!le||oe.pointerId!==le.id)return;const Me=Be(oe)-le.startX;Math.abs(Me)>3&&(le.moved=!0),Q(le.startFraction+Me/te)},ce=oe=>{const le=X.current;le&&oe.pointerId!==le.id||(le&&oe.type==="pointercancel"&&!le.moved&&K(le.before),X.current=null,C.current.pressed=!1)};return b.jsxs(oi,{"data-theme":i,className:"flex w-full max-w-md flex-col gap-2",children:[(n||w)&&b.jsxs("div",{className:"flex items-center justify-between px-1 text-[13px] font-medium",children:[b.jsx(ri,{className:"text-neutral-900 dark:text-white",children:n}),w&&b.jsx(gu,{value:V,format:{maximumFractionDigits:20},follow:!0,className:"text-neutral-500"})]}),b.jsxs(ii,{value:V,onValueChange:oe=>K(oe),min:a,max:o,step:s,largeStep:(o-a)/10,name:r,className:"flex items-center gap-4 text-neutral-500",children:[d!=="none"&&b.jsx(Zo,{name:d,size:Math.max(14,Sn[u]+4),className:"relative z-10"}),b.jsxs(li,{ref:re,onPointerDown:Le,onPointerMove:Ge,onPointerUp:ce,onPointerCancel:ce,className:"relative flex-1 cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full select-none active:cursor-grabbing has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[#3291FF]",style:{height:M},children:[b.jsx("canvas",{ref:G,"aria-hidden":"true",className:"pointer-events-none absolute",style:{left:-80*x,top:M/2-Ta.top*x,width:te+Ta.x*2*x,height:(Ta.top+Ta.bottom)*x}}),b.jsx(ci,{className:"pointer-events-none size-px"})]}),f!=="none"&&b.jsx(Zo,{name:f,size:Math.max(14,Sn[u]+4),className:"relative z-10"})]})]})}const ka={w:137,h:60},ns={w:81,h:51},Jo=(ka.h-ns.h)/2,Da={x:60,top:50,bottom:130},Uu={sm:22,md:28,lg:36},Rn={speed:.11,window:80};function pd({checked:t=!1,onChange:e,label:a="Notifications",description:o,theme:s,color:n,size:r="md",labelSide:i="right",disabled:l=!1,name:u,lensScale:d=1.55,refraction:f=26,knobBounce:w=.3}){const v=W.useId(),[B,z]=Hr(t,e),F=Uu[r]/ka.h,E=ka.w*F,L=ka.h*F,p=ka.w-ns.w-Jo*2,g=W.useRef({pos:{x:B?1:0,v:0},press:{x:0,v:0},pressed:!1,dragPos:null}),_=W.useRef(null),S=W.useRef(!1),{canvasRef:V}=Xr({width:(ka.w+Da.x*2)*F,height:(ka.h+Da.top+Da.bottom)*F,unit:F,cursorLight:!0,step(M,$){const C=g.current,X=C.dragPos??(B?1:0);if($)return C.pos={x:X,v:0},C.press={x:C.pressed?1:0,v:0},!1;const A=C.dragPos===null&&Math.abs(C.pos.x-X)>.08,D=C.dragPos!==null?As(C.pos,X,40,1,M):As(C.pos,X,15,1-w,M),I=As(C.press,C.pressed||A?1:0,an.omega,an.zeta,M);return D||I},draw(M,$,C){const X=g.current;Ur(M,{x:Da.x*F,y:(Da.top+ka.h/2)*F,length:E,height:L,fillEnd:(Da.x+ka.w)*F,track:C.track,accent:n??C.accent,fillOpacity:ms(X.pos.x)});const A=ns.h*d/120,D={...Wr(Wn,A),refraction:f,cornerRadius:999};return{...jr(X.press.x,ns,{w:ns.w*d,h:ns.h*d},1,D),x:Da.x+Jo+ns.w/2+X.pos.x*p,y:Da.top+ka.h/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}}),K=M=>M.clientX-M.currentTarget.getBoundingClientRect().left,re=M=>{l||M.button!==0||_.current||(M.currentTarget.setPointerCapture(M.pointerId),g.current.pressed=!0,_.current={id:M.pointerId,startX:K(M),startPos:B?1:0,moved:!1,trail:[{x:K(M),t:M.timeStamp}]})},te=M=>{const $=_.current;if(!$||M.pointerId!==$.id)return;for($.trail.push({x:K(M),t:M.timeStamp});$.trail.length>2&&M.timeStamp-$.trail[0].t>Rn.window;)$.trail.shift();const C=K(M)-$.startX;!$.moved&&Math.abs(C)<3||($.moved=!0,g.current.dragPos=ms($.startPos+C/(p*F)))},x=M=>{const $=_.current;if($&&M.pointerId!==$.id)return;_.current=null;const C=g.current;if(C.pressed=!1,!$)return;if(M.type==="pointercancel"){C.dragPos=null;return}const X=$.trail[0],A=M.timeStamp-X.t,D=A>0&&A<=Rn.window*2?(K(M)-X.x)/A:0,I=$.moved?Math.abs(D)>=Rn.speed?D>0:(C.dragPos??0)>.5:!B;C.dragPos=null,S.current=!0,z(I)},R=b.jsx(di,{id:v,checked:B,onCheckedChange:(M,$)=>{if(!S.current)return z(M);S.current=!1,$.cancel()},disabled:l,name:u,onPointerDown:re,onPointerMove:te,onPointerUp:x,onPointerCancel:x,className:`relative shrink-0 cursor-pointer touch-none rounded-full disabled:cursor-not-allowed disabled:opacity-40 ${Du}`,style:{width:E,height:L},children:b.jsx("canvas",{ref:V,"aria-hidden":"true",className:"pointer-events-none absolute",style:{left:-60*F,top:-50*F,width:(ka.w+Da.x*2)*F,height:(ka.h+Da.top+Da.bottom)*F}})});return a?b.jsxs("div",{"data-theme":s,className:`inline-flex items-center gap-3 ${i==="left"?"flex-row-reverse":""}`,children:[R,b.jsxs("label",{htmlFor:v,className:"relative flex cursor-pointer flex-col select-none",children:[b.jsx("span",{className:"text-[13px] font-medium text-neutral-900 dark:text-white",children:a}),o&&b.jsx("span",{className:"text-[12px] text-neutral-500",children:o})]})]}):b.jsx("span",{"data-theme":s,className:"inline-flex",children:R})}const Wu={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function ju(t){const e=t.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,"$&$&"):e.slice(0,6),16);return[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]}const Xu=2.27;function Hu(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}const Gu=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),qu=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Yu=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
  vec2 uSize;
  float uUnit;
  vec2 uCenter;
  vec2 uStretch;
  vec2 uHalf;
  float uRadius;
  float uBevel;
  float uRefract;
  vec2 uShift;
  float uMag;
  float uDisp;
  float uBlurC;
  float uBlurE;
  float uBlurShift;
  vec3 uSurface;
  float uTopRefl;
  vec3 uFrostCenter;
  vec3 uFrostEdge;
  float uFrost;
  float uInner;
  vec2 uLightDir;
  float uLightMix;
  float uDevicePx;
  float uRim;
  float uCaustic;
  vec4 uLight;
  float uLensOn;
  float uFgHide;
  float uShSoft;
  float uShOff;
  float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfSlope;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
  px = ( vec2( vUv.x, ( 1.0 - vUv.y ) ) * uSize );
  p = ( px / vec2( uUnit ) );
  st = vec2( vUv.x, vUv.y );
  stBack = st;
  baseTexel = texture( uBack, stBack );
  base = baseTexel;

  // The lens: this pixel from its centre, and how far outside its edge (negative inside)
  local = ( ( p - uCenter ) / uStretch );
  q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );

  // Surface normal from the bevel height field (0 at the rim, 1 across the flat middle)
  qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
  qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
  depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
  edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
  qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  // On the diagonal of a box's flat middle a step to either side leaves the distance as it was:
  // the slope is ( 0, 0 ), and normalize() of that is not a number, which some GPUs draw as a
  // stray pixel. There the glass is flat, so it faces nowhere. Every other pixel is as it was.
  sdfSlope = vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) );
  sdfDir = ( dot( sdfSlope, sdfSlope ) > 0.0 ) ? normalize( sdfSlope ) : vec2( 0.0 );

  // Refraction with chromatic dispersion; the layers are read where nothing was drawn as the
  // surface the control sits on
  refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
  origin = ( uCenter + uShift );
  magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
  atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
  uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  disp = ( uDisp * 0.35 );
  atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
  uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stR = uvR;
  lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
  texelR = textureLod( uBack, stR, lod );
  uvGreen = uvG;
  stG = uvGreen;
  texelG = textureLod( uBack, stG, lod );
  atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
  uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stB = uvB;
  texelB = textureLod( uBack, stB, lod );
  glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );

  // Top reflection
  nx = ( local.x / uHalf.x );
  glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );

  // Frosted resting state
  glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );

  // Inner shading
  up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
  left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
  right = clamp( sdfDir.x, 0.0, 1.0 );
  down = clamp( sdfDir.y, 0.0, 1.0 );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( abs( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );

  // Rim light + fresnel. With a pointer on the page the rim faces the cursor instead: a bright
  // lit side and a faint cool bounce on the far side, so the highlight drifts a little as the
  // cursor moves. Only lean the fixed studio lighting toward the cursor (0.4): a full swing
  // reads as fake.
  lightCos = dot( sdfDir, uLightDir );
  facing = clamp( lightCos, 0.0, 1.0 );
  rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
  away = clamp( ( - lightCos ), 0.0, 1.0 );
  lean = ( uLightMix * 0.4 );
  rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
  rimW = max( ( uDevicePx * 1.1 ), 1.0 );
  glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( abs( ( local.y / 30.0 ) ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );

  // Caustic
  glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );

  // Pointer light (LIGHT in engine.ts): white laid over the glass, strongest under the
  // pointer and falling off evenly to nothing at its radius.
  glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );

  // The edge of the lens, one pixel soft
  aa = max( fwidth( dist ), 0.0001 );
  mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );

  // Foreground layer on top (optionally hidden inside the clear lens)
  stFg = vec2( vUv.x, vUv.y );
  stFront = stFg;
  fgTexel = texture( uFront, stFront );
  fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );

  // Glass drop shadow (tight + ambient), kept close to the glass and faded at the canvas border
  qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
  qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
  keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );

  // Outside the lens the backdrop under its shadow, inside it the glass, and the foreground over both
  col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
  outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`,er=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function tr(){const t=document.createElement("canvas");return t.width=2,t.height=2,t}function ar(t){var a;const e=(a=t.closest("[data-theme]"))==null?void 0:a.getAttribute("data-theme");return e?e==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function Tn(t,e){const[a,o,s]=ju(e);t[0]=a,t[1]=o,t[2]=s}async function Vu(){const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)throw new Error("WebGL2 is not available");const a=e;let o=0,s=0,n,r=new Float32Array(0),i=!1;function l(){const x=(A,D)=>{const I=a.createShader(A);return a.shaderSource(I,D),a.compileShader(I),I},R=x(a.VERTEX_SHADER,qu),M=x(a.FRAGMENT_SHADER,Yu),$=a.createProgram();if(a.attachShader($,R),a.attachShader($,M),a.bindAttribLocation($,0,"aPos"),a.bindAttribLocation($,1,"aUv"),a.linkProgram($),!a.getProgramParameter($,a.LINK_STATUS)){if(a.isContextLost())return!1;for(const A of[R,M])a.getShaderParameter(A,a.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",a.getShaderInfoLog(A));throw new Error("The glass shader did not link")}a.useProgram($),a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,Gu,a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,16,0),a.enableVertexAttribArray(1),a.vertexAttribPointer(1,2,a.FLOAT,!1,16,8);const C=a.getUniformBlockIndex($,"Lens");a.uniformBlockBinding($,C,0);const X=a.getActiveUniforms($,a.getUniformIndices($,[...er]),a.UNIFORM_OFFSET);return n=Object.fromEntries(er.map((A,D)=>[A,X[D]/4])),r=new Float32Array(a.getActiveUniformBlockParameter($,C,a.UNIFORM_BLOCK_DATA_SIZE)/4),a.bindBufferBase(a.UNIFORM_BUFFER,0,a.createBuffer()),a.bufferData(a.UNIFORM_BUFFER,r.byteLength,a.DYNAMIC_DRAW),a.uniform1i(a.getUniformLocation($,"uBack"),0),a.uniform1i(a.getUniformLocation($,"uFront"),1),a.disable(a.BLEND),a.disable(a.DEPTH_TEST),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!0),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.NONE),!0}i=l();function u(x,R,M,$){return a.activeTexture(a.TEXTURE0+R),x?a.bindTexture(a.TEXTURE_2D,x):(x=a.createTexture(),a.bindTexture(a.TEXTURE_2D,x),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,$?a.LINEAR_MIPMAP_LINEAR:a.LINEAR)),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,M),$&&a.generateMipmap(a.TEXTURE_2D),x}const d=new Set,f=window.matchMedia("(prefers-reduced-motion: reduce)");let w=0;const v=()=>{w||(w=requestAnimationFrame(te))};t.addEventListener("webglcontextlost",x=>{x.preventDefault(),i=!1}),t.addEventListener("webglcontextrestored",()=>{for(const x of d)x.bgTex=x.fgTex=null,x.dirty=!0;o=t.width,s=t.height,i=l(),v()});const B=new IntersectionObserver(x=>{for(const R of x)for(const M of d)M.canvas===R.target&&(M.visible=R.isIntersecting,M.visible&&(M.dirty=!0));v()}),z=()=>{d.forEach(x=>x.dirty=!0),v()};new MutationObserver(z).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(z).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function F(x,R){const M=Math.min(window.devicePixelRatio||1,2),$=Math.max(2,Math.round(R.width*M)),C=Math.max(2,Math.round(R.height*M));if(!($===x.devW&&C===x.devH&&M===x.dpr)){x.devW=$,x.devH=C,x.dpr=M,x.canvas.width=$,x.canvas.height=C;for(const X of[x.bgCanvas,x.fgCanvas])X.width=$,X.height=C}}const E={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",x=>{E.x=x.clientX,E.y=x.clientY,E.active=!0,E.moved=!0,v()},{passive:!0}),window.addEventListener("scroll",()=>{E.moved=!0,v()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{E.active=!1,E.moved=!0,v()});for(const x of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(x,v,{passive:!0,capture:!0});const L={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",x=>{x.pointerId===L.id&&(L.x=x.clientX,L.y=x.clientY,L.over=x.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",x=>{x.button!==0||Xs.has(x)||(L.x=x.clientX,L.y=x.clientY,L.over=x.target,L.id=x.pointerId)},{passive:!0,capture:!0});const p=x=>{if(x.pointerId===L.id){L.id=-1;for(const R of d)R.light.press=!1}};window.addEventListener("pointerup",p,{passive:!0,capture:!0}),window.addEventListener("pointercancel",p,{passive:!0,capture:!0});const g=x=>{if(x.key!==" "&&x.key!=="Enter")return;const R=x.type==="keydown";if(R&&x.repeat)return;const M=document.activeElement;for(const $ of d){const C=$.canvas.parentElement,X=R&&!!M&&!!C&&(C.contains(M)||M.contains(C));X&&!$.light.key&&!$.light.press&&($.light.x=$.light.y=0),$.light.key=X}v()};window.addEventListener("keydown",g,!0),window.addEventListener("keyup",g,!0),window.addEventListener("focusout",()=>{for(const x of d)x.light.key=!1;v()},!0);function _(x,R,M,$){const C=x.light,X=x.u.light;if(x.lensHx>0&&L.id!==-1&&!C.press){const Le=x.canvas.getBoundingClientRect(),Ge=Le.left+x.lensX*R.unit,ce=Le.top+x.lensY*R.unit,oe=x.canvas.parentElement;Math.abs(L.x-Ge)<=x.lensHx*R.unit&&Math.abs(L.y-ce)<=x.lensHy*R.unit&&!!oe&&L.over instanceof Node&&oe.contains(L.over)&&!oe.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(C.press=!0,C.x=L.x-Ge,C.y=L.y-ce)}const A=C.press||C.key,D=A?qt.press:0;let I=!1;$?(C.glow.x=D,C.glow.v=0):I=ft(C.glow,D,A?{omega:2*Math.PI/Math.max(qt.rise,.01),zeta:Math.min(1,Math.max(.05,1-qt.riseBounce))}:{omega:2*Math.PI/Math.max(qt.fade,.01),zeta:1},M);const U=Math.min(1,Math.max(0,C.glow.x)),ke=ar(x.canvas)==="dark"?qt.strengthDark:qt.strength,G=Math.min(Math.max(qt.sizeMin,qt.sizeMax),Math.max(qt.sizeMin,qt.size*2*Math.max(x.lensHx,x.lensHy)*R.unit)),Q=U>0?[C.x/R.unit,C.y/R.unit,G/R.unit,U*Math.min(1,Math.max(0,ke))]:[0,0,1,0],Be=Q[0]!==X[0]||Q[1]!==X[1]||Q[2]!==X[2]||Q[3]!==X[3];if(Be)for(let Le=0;Le<4;Le++)X[Le]=Q[Le];return{changed:Be,moving:I}}function S(x,R){const M=x.canvas.getBoundingClientRect(),$=E.x-(M.left+x.lensX*R.unit),C=E.y-(M.top+x.lensY*R.unit),A=Math.hypot($,C)>.5?Math.round(Math.atan2(C,$)*(360/Math.PI)):x.aim,D=R.cursorLight?E.mix:0,I=D===x.u.lightMix&&(D===0||A===x.aim);return A!==x.aim&&(x.aim=A,x.u.lightDir[0]=Math.cos(A*Math.PI/360),x.u.lightDir[1]=Math.sin(A*Math.PI/360)),x.u.lightMix=D,!I}function V(x){if(!i||!x.bgTex||!x.fgTex)return;(o<x.devW||s<x.devH)&&(o=t.width=Math.max(o,x.devW),s=t.height=Math.max(s,x.devH)),a.viewport(0,s-x.devH,x.devW,x.devH),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,x.bgTex),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,x.fgTex);const R=x.u;r.set(R.size,n.uSize),r[n.uUnit]=R.unit,r[n.uDevicePx]=R.devicePx,r[n.uBlurShift]=R.blurShift,r.set(R.center,n.uCenter),r.set(R.half,n.uHalf),r[n.uRadius]=R.radius,r[n.uBevel]=R.bevel,r[n.uRefract]=R.refract,r[n.uMag]=R.mag,r[n.uDisp]=R.disp,r[n.uBlurC]=R.blurC,r[n.uBlurE]=R.blurE,r[n.uFrost]=R.frost,r[n.uRim]=R.rim,r[n.uCaustic]=R.caustic,r[n.uInner]=R.inner,r[n.uTopRefl]=R.topRefl,r[n.uShOp]=R.shOp,r[n.uShSoft]=R.shSoft,r[n.uShOff]=R.shOff,r.set(R.stretch,n.uStretch),r.set(R.shift,n.uShift),r.set(R.frostCenter,n.uFrostCenter),r.set(R.frostEdge,n.uFrostEdge),r.set(R.surface,n.uSurface),r[n.uLensOn]=R.lensOn,r.set(R.lightDir,n.uLightDir),r[n.uLightMix]=R.lightMix,r.set(R.light,n.uLight),r[n.uFgHide]=R.fgHide,a.bufferSubData(a.UNIFORM_BUFFER,0,r),a.drawArrays(a.TRIANGLES,0,6),x.ctx.clearRect(0,0,x.devW,x.devH),x.ctx.drawImage(t,0,0,x.devW,x.devH,0,0,x.devW,x.devH)}function K(x,R){const M=performance.now(),$=x.spec();F(x,$);const C=ar(x.canvas),X=Wu[C],A=x.bgCanvas.getContext("2d"),D=x.fgCanvas.getContext("2d");for(const ke of[A,D])ke.setTransform(1,0,0,1,0,0),ke.clearRect(0,0,x.devW,x.devH),ke.setTransform(x.dpr,0,0,x.dpr,0,0);const I=$.draw(A,D,X,C);i&&(x.bgTex=u(x.bgTex,0,x.bgCanvas,!0),x.fgTex=u(x.fgTex,1,x.fgCanvas,!1));const U=x.u;U.size[0]=x.devW,U.size[1]=x.devH,U.unit=$.unit*x.dpr,U.devicePx=1/($.unit*x.dpr),U.blurShift=Math.log2(Math.max($.unit*x.dpr/Xu,.001)),U.center[0]=I.x,U.center[1]=I.y,U.half[0]=Math.max(I.hx,.5),U.half[1]=Math.max(I.hy,.5),U.radius=Math.max(0,Math.min(I.radius,Math.min(I.hx,I.hy)-.5)),U.bevel=Math.max(I.bevel,1),U.refract=I.refract,U.mag=I.mag,U.disp=I.disp,U.blurC=I.blurCenter,U.blurE=I.blurEdge,U.frost=I.frost,U.rim=I.rim,U.caustic=I.caustic,U.inner=I.inner,U.topRefl=I.topRefl,U.shOp=I.shadowOpacity,U.shSoft=I.shadowSoftness,U.shOff=I.shadowOffset,U.stretch[0]=I.stretchX,U.stretch[1]=I.stretchY,U.shift[0]=I.shiftX,U.shift[1]=0,Tn(U.frostCenter,I.frostCenter??X.frostCenter),Tn(U.frostEdge,I.frostEdge??X.frostEdge),(R||!x.surface)&&(x.surface=getComputedStyle(x.canvas).getPropertyValue("--glass-surface").trim()||X.surface),Tn(U.surface,x.surface.startsWith("#")?x.surface:X.surface),U.lensOn=I.visible===!1?0:1,U.fgHide=$.fgUnderLens??0,x.lensX=I.x,x.lensY=I.y,x.lensHx=I.visible===!1?0:I.hx*I.stretchX,x.lensHy=I.visible===!1?0:I.hy*I.stretchY,S(x,$),V(x),x.renders++,x.renderMs+=performance.now()-M}let re=0;function te(x){var A;w=0;const R=re?Math.min((x-re)/1e3,1/30):1/60;re=x;const M=E.active?1:0,$=E.mix;E.mix=f.matches?M:E.mix+(M-E.mix)*Math.min(1,R*6),Math.abs(E.mix-M)<.002&&(E.mix=M);const C=E.moved||E.mix!==$;E.moved=!1;let X=E.mix!==M;for(const D of d){const I=D.spec(),U=((A=I.step)==null?void 0:A.call(I,R,f.matches))??!1;if(U&&(X=!0),!D.visible)continue;const ke=_(D,I,R,f.matches);if(ke.moving&&(X=!0),U||D.dirty||I.alwaysRender){const G=D.dirty;D.dirty=!1,K(D,G),I.alwaysRender&&(X=!0)}else if(C&&D.devW>0){const G=D.spec();(G.cursorLight&&S(D,G)||ke.changed)&&V(D)}else ke.changed&&D.devW>0&&V(D)}X?w=requestAnimationFrame(te):re=0}return v(),{async createView(x,R){const M={canvas:x,ctx:x.getContext("2d",{willReadFrequently:!1}),spec:R,bgCanvas:tr(),fgCanvas:tr(),bgTex:null,fgTex:null,u:Hu(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return d.add(M),B.observe(x),F(M,R()),v(),{invalidate:()=>{M.dirty=!0,v()},stats:()=>({renders:M.renders,ms:M.renderMs}),dispose:()=>{d.delete(M),B.unobserve(x),a.deleteTexture(M.bgTex),a.deleteTexture(M.fgTex)}}}}}let sr=null;function Ku(){return sr??(sr=Vu()),sr}const Zu=Object.freeze(Object.defineProperty({__proto__:null,getGlassRuntime:Ku},Symbol.toStringTag,{value:"Module"})),Qu={sm:{h:32,pad:12,text:"text-[16px] sm:text-[13px]",icon:"[&_svg]:size-3.5"},md:{h:40,pad:16,text:"text-[16px] sm:text-sm",icon:"[&_svg]:size-4"},lg:{h:48,pad:18,text:"text-[16px]",icon:"[&_svg]:size-[18px]"}},Ju=1.25,nr={outlineColor:"#000000",outlineAlpha:.13,outlineWidth:.85,inner:.25,reflection:.25,caustic:.25,rim:.75,mirror:.25,saturation:2,shadow:1.74,shadowSoftness:4.17,shadowOffset:1.82,shadowFlush:!0},ed={clear:"border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},or="ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",kn={x:[0,-2,2,-2,2,0],ms:200,ease:"cubic-bezier(.42,0,1,1)"},td=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function ad(t){const e=document.timeline.currentTime;return e!==null&&(t.startTime=e),t}const sd=()=>b.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.25,strokeLinecap:"round","aria-hidden":!0,children:b.jsx("path",{d:"M7 7l10 10M17 7 7 17"})});function md({size:t="md",start:e,end:a,clearable:o=!0,clearLabel:s="Clear",shake:n=!0,material:r="clear",tint:i=.74,blur:l=3.5,optics:u,className:d="",inputClassName:f="",controller:w,value:v,defaultValue:B,onValueChange:z,disabled:F,readOnly:E,...L}){const p=Qu[t],g=W.useMemo(()=>({...nr,...u,dark:{...nr.dark,...u==null?void 0:u.dark}}),[u]),[_]=W.useState(hi),S=w??_,[V,K]=W.useState(()=>(B??"")!==""),te=o&&(v!==void 0?v!=="":V)&&!F&&!E,x=$=>{S.clear({reason:"clear-press",event:$.nativeEvent}),S.focus()},R=W.useRef(null);W.useEffect(()=>{const $=R.current,C=$==null?void 0:$.querySelector("input"),X=($==null?void 0:$.closest('[data-slot="field"]'))??$;if(!X||!C||!n)return;let A;const D=()=>{td()||(A==null?void 0:A.playState)==="running"&&Number(A.currentTime??0)<60||(A==null||A.cancel(),A=ad(X.animate(kn.x.map(ke=>({transform:`translateX(${ke}px)`,easing:kn.ease})),{duration:kn.ms})))};let I=C.getAttribute("aria-invalid")==="true";const U=new MutationObserver(()=>{const ke=C.getAttribute("aria-invalid")==="true";ke&&!I&&D(),I=ke});return U.observe(C,{attributes:!0,attributeFilter:["aria-invalid"]}),C.addEventListener("invalid",D),()=>{U.disconnect(),C.removeEventListener("invalid",D),A==null||A.cancel()}},[n]);const M=/(^|\s)!?(w-|max-w-full)/.test(d)?"":"w-72 max-w-full";return b.jsxs(fi,{ref:R,"data-glass-host":"",style:{height:p.h,paddingLeft:p.pad,paddingRight:p.pad},className:`group/glass relative inline-flex shrink-0 cursor-text items-center gap-2 rounded-full has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-40 ${p.text} ${p.icon} ${M} ${ed[r]} ${d}`,children:[b.jsx(vs,{material:r,tint:i,blur:l,swell:!1,droplet:o?te?"apart":"merged":"none",optics:g}),e&&b.jsx("span",{className:"flex shrink-0 items-center whitespace-nowrap opacity-60 select-none",children:e}),b.jsx(pi,{controller:S,value:v,defaultValue:B,disabled:F,readOnly:E,onValueChange:($,C)=>{z==null||z($,C),queueMicrotask(()=>K(S.getValue()!==""))},className:`h-full min-w-0 flex-1 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${f}`,...L}),a&&b.jsx("span",{className:"flex shrink-0 items-center whitespace-nowrap opacity-60 select-none",children:a}),o&&b.jsxs(b.Fragment,{children:[b.jsx("span",{"aria-hidden":!0,className:`-ml-2 shrink-0 transition-[width] duration-300 ${or}`,style:{width:te?p.h*Ju-p.pad/2:0}}),b.jsx("button",{type:"button","data-glass-drop":"","aria-label":s,"aria-hidden":!te||void 0,tabIndex:te?0:-1,onClick:x,style:{width:p.h,height:p.h},className:`absolute top-1/2 -translate-y-1/2 ${r==="clear"?"-right-px":"right-0"} grid cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] ${te?"":"pointer-events-none"}`,children:b.jsx("span",{"aria-hidden":!0,className:`grid place-items-center transition-[opacity,scale,filter] ${or} ${te?"scale-100 opacity-70 blur-none delay-150 duration-300":"scale-[.4] opacity-0 blur-[6px] duration-150 motion-reduce:scale-100 motion-reduce:blur-none"}`,children:b.jsx(sd,{})})})]})]})}export{ko as G,fd as R,pd as S,rd as a,id as b,cd as c,gu as d,ld as e,su as f,ud as g,dd as h,hd as i,md as j};
