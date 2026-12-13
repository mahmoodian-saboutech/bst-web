var Yt=Object.defineProperty;var Vt=(t,e,a)=>e in t?Yt(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var ge=(t,e,a)=>Vt(t,typeof e!="symbol"?e+"":e,a);import{r as me,j as d,u as Zt,p as ct,L as Qt}from"./app-DLzd4nIS.js";import{g as bt,s as vt,d as _t,c as W,G as Dt,r as Jt,u as ea,a as ta,S as aa,C as Pe,I as Ie,M as wt,p as nt,b as na,e as ra,f as ia,h as oa,i as sa,j as la}from"./Shell-BFadrN7_.js";const ue={span:420,reach:1.15,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},ca=120,ua=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ha=`#version 300 es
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
}`,rt=.19;function da(t,e,a,o){const n=s=>s*t*Math.exp(-s/a)+e*Math.exp(-2*s/a);if(t*a/Math.E+e*Math.exp(-96/a)<rt)return 0;if(n(o)>=rt)return o;let r=Math.min(a,o);if(n(r)<rt)return r;let c=o;for(let s=0;s<24;s++){const i=(r+c)/2;n(i)>=rt?r=i:c=i}return c}let ze;function Ut(){if(ze!==void 0)return ze;ze=null;const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),a=document.createElement("canvas"),o=a.getContext("2d");if(!e||!o)return null;const n=(g,u)=>{const p=e.createShader(g);return p?(e.shaderSource(p,u),e.compileShader(p),p):null},r=n(e.VERTEX_SHADER,ua),c=n(e.FRAGMENT_SHADER,ha),s=e.createProgram();if(!r||!c||!s)return null;if(e.attachShader(s,r),e.attachShader(s,c),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){for(const g of[r,c])e.getShaderParameter(g,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(g));return null}e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const i=e.getAttribLocation(s,"aPos");e.enableVertexAttribArray(i),e.vertexAttribPointer(i,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(s,"uPage"),0);const l={};for(const g of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])l[g]=e.getUniformLocation(s,g);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{xe==null||xe.end(),ze=null}),ze={canvas:t,gl:e,at:l,tex:null,tw:0,th:0,picture:a,ctx:o},ze}let xe=null;function fa(t,e,a,o){if(!ma())return null;const n=bt(),r=Ut();if(!n||!r)return null;const{canvas:c,gl:s,at:i,picture:l,ctx:g}=r,u=Math.max(120,e.span??ue.span),p=u*ue.reach,y=Math.max(0,Math.floor(t.x-p)),D=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-p)),z=Math.min(innerWidth,Math.ceil(t.x+p)),U=Math.min(innerHeight,Math.ceil(t.y+p)),x=z-y,R=U-D;if(x<8||R<8)return null;const f=Math.min(2,devicePixelRatio||1),h=(xe==null?void 0:xe.gather)??0;xe==null||xe.end();const v=w=>{var L;return w.hasAttribute("data-glass-skip")||!!((L=e.skip)!=null&&L.call(e,w))};let M=!1;const N=()=>{M=!1,g.setTransform(f,0,0,f,0,0),g.fillStyle=vt(document.body),g.fillRect(0,0,x,R),_t(g,document.body,{origin:{left:y,top:D},region:{left:y,top:D,right:z,bottom:U},skip:v,onStale:()=>void(M=!0)}),s.texSubImage2D(s.TEXTURE_2D,0,0,0,s.RGBA,s.UNSIGNED_BYTE,l),s.generateMipmap(s.TEXTURE_2D)},T=()=>document.getAnimations().some(w=>{var le;if(w.playState!=="running")return!1;const L=(le=w.effect)==null?void 0:le.target;if(!L)return!1;for(let B=L;B;B=B.parentElement)if(v(B))return!1;const S=L.getBoundingClientRect();return S.width>0&&S.height>0&&S.right>y&&S.left<z&&S.bottom>D&&S.top<U});l.width=Math.round(x*f),l.height=Math.round(R*f),c.width=l.width,c.height=l.height,c.style.left=`${y}px`,c.style.top=`${D}px`,c.style.width=`${x}px`,c.style.height=`${R}px`,s.viewport(0,0,c.width,c.height),s.activeTexture(s.TEXTURE0),!r.tex||r.tw!==l.width||r.th!==l.height?(r.tex&&s.deleteTexture(r.tex),r.tex=s.createTexture(),s.bindTexture(s.TEXTURE_2D,r.tex),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texStorage2D(s.TEXTURE_2D,Math.floor(Math.log2(Math.max(l.width,l.height)))+1,s.RGBA8,l.width,l.height),r.tw=l.width,r.th=l.height):s.bindTexture(s.TEXTURE_2D,r.tex),N();let G=performance.now();const F=W(u/600,.25,1),ee=.5*p/Math.sqrt(ue.tight);s.uniform2f(i.uRes,x,R),s.uniform1f(i.uDpr,f),s.uniform2f(i.uO,t.x-y,t.y-D),s.uniform1f(i.uSpan,u),s.uniform1f(i.uReach,p),s.uniform1f(i.uScale,F),s.uniform1f(i.uWidth,ee);const ae=ue.pull,ne=ue.falloff*u,re=(e.haze??ue.haze)*F;s.uniform2f(i.uLean,ae,ue.falloff),s.uniform4f(i.uWave,e.haze??ue.haze,ue.crest,ue.trough,ue.wake),s.uniform1f(i.uSplit,ue.split);const $=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0,q=Math.max(0,e.soft??0);let k="";const Y=()=>{var le;const w=(le=e.keep)==null?void 0:le.getBoundingClientRect(),L=w?`${w.left},${w.top},${w.width},${w.height}`:"";if(!w||L===k)return;k=L,s.uniform4f(i.uKeep,w.left+w.width/2-y,w.top+w.height/2-D,w.width/2,w.height/2),s.uniform1f(i.uKeepR,Math.min(w.width/2,w.height/2,$));const S=e.keep instanceof HTMLElement&&e.keep.offsetWidth?w.width/e.keep.offsetWidth:1;s.uniform1f(i.uKeepSoft,q*S)};s.uniform4f(i.uKeep,0,0,0,0),s.uniform1f(i.uKeepR,0),s.uniform1f(i.uKeepSoft,0),Y();const ie=performance.now();let H=!1,oe=()=>{};const j=()=>{H||(H=!0,oe(),removeEventListener("scroll",m,{capture:!0}),removeEventListener("resize",j),c.remove(),xe===Z&&(xe=null))},m=()=>{o!=null&&o()||j()},Z={end:j,gather:h};xe=Z;let V=!0;const te=()=>{var ye;if(H)return!1;const w=performance.now();o!=null&&o()||(M?N():w-G>=ca&&(G=w,T()&&N())),(ye=e.keep)!=null&&ye.isConnected&&!(o!=null&&o())&&Y();const L=a(w-ie,h,p);if(!L)return j(),!1;Z.gather=L.gather;const S=L.ring>0?p:da(Math.abs(L.gather)*ae,Math.abs(L.haze)*re,ne,p);if(S<=0)return V||(V=!0,s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT)),!0;V=!1,s.uniform1f(i.uGather,L.gather),s.uniform1f(i.uHaze,L.haze),s.uniform1f(i.uFront,L.front),s.uniform1f(i.uRing,L.ring),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT);const le=Math.max(0,Math.floor((t.x-y-S-1)*f)),B=Math.min(c.width,Math.ceil((t.x-y+S+1)*f)),ce=Math.max(0,Math.floor((t.y-D-S-1)*f)),Re=Math.min(c.height,Math.ceil((t.y-D+S+1)*f)),de=B-le<c.width||Re-ce<c.height;return de&&(s.enable(s.SCISSOR_TEST),s.scissor(le,c.height-Re,Math.max(0,B-le),Math.max(0,Re-ce))),s.drawArrays(s.TRIANGLES,0,3),de&&s.disable(s.SCISSOR_TEST),!0};return addEventListener("scroll",m,{capture:!0,passive:!0}),addEventListener("resize",j),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),document.body.appendChild(c),oe=n.drive(te),{end:j,canvas:c}}function ma(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!bt()&&!!Ut()}const Tt=2;function pa(t,e={}){let a=0,o=0,n=0,r=0,c=!1;const s=fa(t,e,(i,l,g)=>({gather:a,haze:o,front:n*g,ring:r}),()=>c);return s&&{lean:(i,l=i)=>{a=W(i,0,Tt),o=W(l)},ripple:(i,l)=>{n=W(i),r=W(l,0,Tt)},still:()=>void(c=!0),end:s.end,canvas:s.canvas}}const Qe={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}},zt={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function ga(t){for(const e in Qe)if(Qe[e]===t)return zt[e];return t}const Be={colour:.6,blur:.35,trail:.5};function xa(t){const e={...t};return e.strength*=Be.colour,e.rimStrength*=Be.colour,e.hairlineOpacity*=Be.colour,e.gatherGlow*=Be.colour,e.blur*=Be.blur,e.blurBehind*=Be.trail,(t.palette===Qe.mono||t.palette===zt.mono)&&(e.hairlineOpacity=0),e.palette=ga(t.palette),e}function va(t){const e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:Qe.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:Qe.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Bt(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function Rt(t,e,a,o){const n=(r,c,s)=>{const i=1-r;return 3*i*i*r*c+3*i*r*r*s+r*r*r};return r=>{if(r<=0)return 0;if(r>=1)return 1;let c=0,s=1;for(let i=0;i<24;i++){const l=(c+s)/2;n(l,t,a)<r?c=l:s=l}return n((c+s)/2,e,o)}}const Nt=Rt(.22,1,.36,1);let Ve=[.22,1,.36,1],St=Nt;function wa(t){const e=t.easeX1??.22,a=t.easeY1??1,o=t.easeX2??.36,n=t.easeY2??1;return e===.22&&a===1&&o===.36&&n===1?Nt:((e!==Ve[0]||a!==Ve[1]||o!==Ve[2]||n!==Ve[3])&&(Ve=[e,a,o,n],St=Rt(Math.min(Math.max(e,0),1),a,Math.min(Math.max(o,0),1),n)),St)}const At=Rt(.42,0,.58,1),he=(t,e,a)=>{const o=Math.min(Math.max((a-t)/(e-t),0),1);return o*o*(3-2*o)};function It(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}const ut=60,ba=1.4,Ra=.22,ya=.5,Ea=100,Ta=.45,Sa=.2,Aa=.55;function Ma(t,e,a,o,n,r,c){const s=Bt(n),i=Math.min(Math.max(t,0),1)*s,l=i-n.anticipation,g=he(0,Math.max(n.anticipation,.001),i),u=Math.min(Math.max(l/n.travel,0),1),p=wa(n)(u),y=n.type==="center",D=n.type==="horizontal",z=y?1:ba,U=e.x+e.w/2,x=e.y+e.h/2,R=Math.min(e.w,e.h)/2,f=D?e.h:e.w,h=y?0:Math.max(0,f/2-R),v=D?Math.PI/2:0,M=Math.cos(v),N=Math.sin(v);let T=0;const G=T*f/2*n.orientation,F=T*n.orientation*Ta,ee=v+F,ae=he(0,.45,p),ne=Math.cos(ee),re=Math.sin(ee);let $=0;for(let V=0;V<4;V++){const te=(V&1?a:0)-U-G*M,w=(V&2?o:0)-x-G*N;$=Math.max($,Math.hypot((ne*te+re*w)*z,-re*te+ne*w))}const q=$+(n.swell+ut)*z,k=1-he(Sa,Aa,u),Y=R+Math.max(n.launchGap,0),ie=l<0?Y+n.inhale*(1-g):Y+(q+Ea-Y)*p,H=Math.min(ya*Math.max(n.gatherGlow,0),1),oe=R-n.rimSoftness,j=$+(n.rimSoftness+n.swell)*z,m=c??It(),Z=he(0,.1,p);return m.ox=U+G*Z*M,m.oy=x+G*Z*N,m.tilt=v+F*Z,m.spine=h*(1-ae),m.radius=ie,m.moved=p,m.squash=1+(z-1)*he(0,.5,p),m.time=i,m.energy=he(0,.05,u)*k,m.swell=n.swell*he(0,.3,p),m.width=a,m.height=o,m.gravity=n.pull*g*(1-he(0,Ra,l)),m.glow=l<0?H*g:(H+(1-H)*he(0,.07,u))*k,m.clearRadius=oe+(j-oe)*At((l-n.linger)/Math.max(n.rimFade,.01)),m.hairClearRadius=oe+(j-oe)*At((l-n.linger-n.hairlineLinger)/Math.max(n.hairlineFade,.01)),m.rim=n.rimStrength*he(0,.1,u)*(1-he(.9,1,i/s)),m.sparkle=he(0,Math.max(n.anticipation,.001)*.35,i),m.flying=Math.max(l,0),m.launched=l>0,m.hasCleared=ie>q,m.ring=y,m.sideways=D,m.hold=y?R:0,m}const je=7,Ca=new Float32Array(je*3),mt=(t,e,a)=>{const o=Math.sin(t*e+a)*43758.5453;return o-Math.floor(o)};function ka(t,e,a,o,n){const r=Math.max(e/2-o,0),c=Math.max(a/2-o,0),s=4*(r+c+.5*Math.PI*o),i=Ca;for(let l=0;l<je;l++){const g=mt(l,12.9898,1.3),u=mt(l,78.233,4.1),p=mt(l,39.425,2.7),y=s*(l+.35*g)/je+t*(-22+44*u)*(1+2*n),D=s/je*(.2+.25*p),z=(.25+.3*n)*Math.sin(t*(1.1+1.2*g)*(1+n)+l*2.4);i[l*3]=y,i[l*3+1]=D,i[l*3+2]=(.2+2.6*u)*(1+z)}return i}const Pa=.22,Fa=.3,it=(t,e,a)=>{const o=Math.sin(t*12.9898+e*78.233+a*37.719)*43758.5453;return o-Math.floor(o)};function La(t){const e=[];for(let a=0;a<Math.round(t.particleCount);a++){const o=a+1,n=c=>o*c%1,r=n(.5497004779);e.push({index:o,column:(n(.7548776662)*2-1)*.92,heading:n(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(n(.8191725134)),drift:15+50*n(.6710436067),sway:3+11*n(.4142135624),swayRate:2.5+3.5*n(.7320508076),twinkleRate:8+12*n(.2360679775),phase:n(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*n(.6457513111)),size:t.particleSize*(.55+.45*r*r),brightness:.3+.7*n(.6055512755),hop:.16+.14*n(.1231056256),hopOffset:n(.472135955)})}return e}function _a(t,e,a,o,n={x:0,y:0,a:0}){const r=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),c=t.brightness*(.7+.3*r),s=Math.min(Math.max(o.particleSpread,0),1),i=a.x+a.w/2,l=a.y+a.h/2;if(!e.launched){const f=e.time/t.hop+t.hopOffset,h=Math.floor(f),v=f-h,M=he(0,.25,v)*(1-he(.55,1,v)),N=1-he(o.anticipation*.75,o.anticipation,e.time),T=e.sparkle*M*N*c*o.gatherDots;if(e.ring){const m=it(t.index,h,1)*2*Math.PI,Z=Math.min(a.w,a.h)/2+o.particleGap+o.particleFlight,te=Z+Math.max(o.particleReach-Z,0)*it(t.index,h,2)-o.particleFlight*v*v;return n.x=i+Math.cos(m)*te,n.y=l+Math.sin(m)*te,n.a=T,n}const G=(e.sideways?a.h:a.w)/2,F=(e.sideways?a.w:a.h)/2,ee=(it(t.index,h,1)*2-1)*(G+24),ae=o.particleGap+o.particleFlight,ne=ae+Math.max(o.particleReach-ae,0)*it(t.index,h,2),re=Math.min(a.w,a.h)/2,$=F+ne,q=Math.min(Math.max(ee,-G+re),G-re),k=e.sideways?i+$:i+ee,Y=e.sideways?l+ee:l-$,ie=(e.sideways?i+F:i+q)-k,H=(e.sideways?l+q:l-F)-Y,oe=Math.max(Math.hypot(ie,H),1),j=o.particleFlight*v*v;return n.x=k+ie/oe*j,n.y=Y+H/oe*j,n.a=T,n}const u=(1-he(t.life*.55,t.life,e.flying))*c,p=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){const f=Math.min(a.w,a.h)/2,h=f+((e.radius-f)*t.pace+t.drift*e.flying)*s,v=Math.cos(t.heading),M=Math.sin(t.heading);return n.x=e.ox+v*h-M*p,n.y=e.oy+M*h+v*p,n.a=u,n}const y=Math.min(a.w,a.h)/2,D=1+Pa*e.moved*t.pace*s,z=t.column*(e.sideways?a.h:a.w)/2*D+p,U=(y+(e.radius-y)*t.pace*s)*(1-Fa*t.column*t.column)+t.drift*e.flying*s,x=Math.cos(e.tilt),R=Math.sin(e.tilt);return n.x=e.ox+x*z+R*U,n.y=e.oy+R*z-x*U,n.a=u,n}function pt(t){const e=i=>{const l=i/255;return l<=.04045?l/12.92:Math.pow((l+.055)/1.055,2.4)},[a,o,n]=[e(t[0]),e(t[1]),e(t[2])],r=Math.cbrt(.4122214708*a+.5363325363*o+.0514459929*n),c=Math.cbrt(.2119034982*a+.6806995451*o+.1073969566*n),s=Math.cbrt(.0883024619*a+.2817188376*o+.6299787005*n);return[.2104542553*r+.793617785*c-.0040720468*s,1.9779984951*r-2.428592205*c+.4505937099*s,.0259040371*r+.7827717662*c-.808675766*s]}const gt=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Da=`#version 300 es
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
}`,Ua=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,za=`#version 300 es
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
uniform vec3 uLumps[${je}];
out vec4 outColor;

const float coverZone = ${ut.toFixed(1)};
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
  for (int i = 0; i < ${je}; i++) {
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
}`,Ba=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Na=`#version 300 es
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
}`;function Mt(t,e,a){const o=t.createShader(e);if(t.shaderSource(o,a),t.compileShader(o),!t.getShaderParameter(o,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(o)}`);return o}function ot(t,e,a){const o=t.createProgram();if(t.attachShader(o,Mt(t,t.VERTEX_SHADER,e)),t.attachShader(o,Mt(t,t.FRAGMENT_SHADER,a)),t.bindAttribLocation(o,0,"aPos"),t.bindAttribLocation(o,0,"aDot"),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(o)||"link");const n=new Map;return{p:o,loc:c=>(n.has(c)||n.set(c,t.getUniformLocation(o,c)),n.get(c))}}const Ia=["uC0","uC1","uC2","uR0","uR1","uR2"],Fe=7;function Ct(t){const e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}class ja{constructor(e,a={}){ge(this,"screens",{content:null,revealed:null});ge(this,"blank",null);ge(this,"sizePt",{w:1,h:1});ge(this,"farBlur",-1);ge(this,"field",new Float32Array(19));ge(this,"dotsSize",0);ge(this,"pal",new Float32Array(27));ge(this,"palKey",null);ge(this,"ahead",new Float32Array(3));ge(this,"behind",new Float32Array(3));ge(this,"scratches",new Map);this.canvas=e,this.alpha=!!a.alpha;const o=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!o,this.gl=o,!o){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=ot(o,gt,za),this.blur=ot(o,gt,Da),this.copy=ot(o,gt,Ua),this.dot=ot(o,Ba,Na),this.quad=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.quad),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),this.dots=o.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,a,o,n=!1){const r=this.gl,c=r.createTexture();return r.bindTexture(r.TEXTURE_2D,c),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o?r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,o):r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e,a,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,n?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),n&&r.generateMipmap(r.TEXTURE_2D),c}target(e,a){const o=this.gl,n=this.texture(e,a),r=o.createFramebuffer();return o.bindFramebuffer(o.FRAMEBUFFER,r),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,n,0),{tex:n,fb:r,w:e,h:a}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){const a=this.gl;a.useProgram(e.p),a.bindBuffer(a.ARRAY_BUFFER,this.quad),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a.drawArrays(a.TRIANGLE_STRIP,0,4)}blurred(e,a,o,n,r){const c=this.gl,s=a/this.sizePt.w,i=n*s,l=Math.max(1,Math.round(i/5)),g=Math.max(1,Math.round(a/l)),u=Math.max(1,Math.round(o/l));let p=r;(!p||p.w!==g||p.h!==u)&&(this.drop(p),p=this.target(g,u));const y=this.scratch(g,u);c.viewport(0,0,g,u),c.bindFramebuffer(c.FRAMEBUFFER,p.fb),c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,e),c.useProgram(this.copy.p),c.uniform1i(this.copy.loc("uTex"),0),c.uniform1f(this.copy.loc("uLod"),Math.log2(l)),this.quadDraw(this.copy);const D=i/l;return c.useProgram(this.blur.p),c.uniform1i(this.blur.loc("uTex"),0),c.uniform1f(this.blur.loc("uSigma"),Math.max(D,.01)),c.bindFramebuffer(c.FRAMEBUFFER,y.fb),c.bindTexture(c.TEXTURE_2D,p.tex),c.uniform2f(this.blur.loc("uStep"),1/g,0),this.quadDraw(this.blur),c.bindFramebuffer(c.FRAMEBUFFER,p.fb),c.bindTexture(c.TEXTURE_2D,y.tex),c.uniform2f(this.blur.loc("uStep"),0,1/u),this.quadDraw(this.blur),c.bindFramebuffer(c.FRAMEBUFFER,null),p}scratch(e,a){const o=`${e}x${a}`;let n=this.scratches.get(o);return n||(n=this.target(e,a),this.scratches.set(o,n)),n}setScreen(e,a,o,n,r="content"){if(!this.ok)return;const c=this.gl,{w:s,h:i}=Ct(e);this.sizePt.w=a,this.sizePt.h=o;let l=this.screens[r];l&&(l.w!==s||l.h!==i)&&(this.dropScreen(l),l=null),l?(c.bindTexture(c.TEXTURE_2D,l.sharp),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,e),c.generateMipmap(c.TEXTURE_2D)):l={sharp:this.texture(s,i,e,!0),near:null,far:null,w:s,h:i},l.near=this.blurred(l.sharp,l.w,l.h,Fe,l.near),l.far=this.blurred(l.sharp,l.w,l.h,Math.max(n,Fe),l.far),this.screens[r]=l,this.farBlur=n}setSize(e,a){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(a,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,a,o,n){if(!this.ok)return;const r=this.screens[e];if(!r)return;const{w:c,h:s}=Ct(a);if(o<0||n<0||o+c>r.w||n+s>r.h)return;const i=this.gl;i.bindTexture(i.TEXTURE_2D,r.sharp),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.texSubImage2D(i.TEXTURE_2D,0,o,n,i.RGBA,i.UNSIGNED_BYTE,a),i.generateMipmap(i.TEXTURE_2D)}reblur(e){if(!this.ok)return;const a=this.screens[e];a&&(a.near=this.blurred(a.sharp,a.w,a.h,Fe,a.near),a.far=this.blurred(a.sharp,a.w,a.h,Math.max(this.farBlur,Fe),a.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(const a of[this.screens.content,this.screens.revealed])a&&(a.far=this.blurred(a.sharp,a.w,a.h,Math.max(e,Fe),a.far))}}clear(){if(!this.ok)return;const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){const e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,a,o,n,r={}){if(!this.ok)return;const c=this.screens.content;if(!c&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}const s=r.same?c:this.screens.revealed??c,i=this.gl,l=this.canvas.width,g=this.canvas.height;i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,l,g),i.disable(i.BLEND);const u=this.main;i.useProgram(u.p);const p=c?null:this.blankTexture();for(let h=0;h<6;h++){const v=h<3?c:s,M=v?h%3===0?v.sharp:h%3===1?v.near.tex:v.far.tex:p;i.activeTexture(i.TEXTURE0+h),i.bindTexture(i.TEXTURE_2D,M),i.uniform1i(u.loc(Ia[h]),h)}i.uniform2f(u.loc("uSize"),this.sizePt.w,this.sizePt.h),i.uniform2f(u.loc("uPx"),l,g);const y=!!e;if(i.uniform1i(u.loc("uLive"),y?1:0),!e){i.uniform1i(u.loc("uRevealed"),0),this.quadDraw(u);return}const D=c?Math.min(Math.max(r.gain??1,0),1):0,z=e.energy*D,U=e.gravity*D,x=this.field;x[0]=e.ox,x[1]=e.oy,x[2]=e.spine,x[3]=e.radius,x[4]=e.squash,x[5]=e.time,x[6]=z,x[7]=e.swell,x[8]=e.width,x[9]=e.height,x[10]=U,x[11]=e.glow,x[12]=e.clearRadius,x[13]=e.rim,x[14]=e.tilt,x[15]=e.ring?1:0,x[16]=e.hold,x[17]=e.launched?1:0,x[18]=e.hairClearRadius,i.uniform1fv(u.loc("uF"),x);const R=z>0;i.uniform1i(u.loc("uContent"),e.hasCleared?0:1),i.uniform1i(u.loc("uRevealed"),e.launched?1:0),i.uniform1i(u.loc("uLens"),R||U>0?1:0),i.uniform1i(u.loc("uSame"),r.same||s===c?1:0),i.uniform1i(u.loc("uRound"),r.round?1:0),i.uniform1f(u.loc("uFloor"),Math.min(Math.max(r.floor??(this.alpha?0:1),0),1)),i.uniform1f(u.loc("uRelease"),Math.max(r.release??0,0)),i.uniform1f(u.loc("uAmplitude"),a.amplitude),i.uniform1f(u.loc("uLensWidth"),a.lensWidth),i.uniform1f(u.loc("uAberration"),a.aberration),i.uniform1f(u.loc("uBlur"),R?Math.max(a.blur,Fe):0),i.uniform1f(u.loc("uBlurAhead"),a.blurAhead),i.uniform1f(u.loc("uBlurBehind"),a.blurBehind),i.uniform1f(u.loc("uNear"),Fe);const f=Math.min(a.palette.colors.length,9);if(this.palKey!==a.palette){this.palKey=a.palette;for(let h=0;h<f;h++)this.pal.set(pt(a.palette.colors[h]),h*3);this.ahead.set(pt(a.palette.ahead)),this.behind.set(pt(a.palette.behind))}if(i.uniform3fv(u.loc("uPal"),this.pal),i.uniform1i(u.loc("uPalCount"),Math.max(f,1)),i.uniform3fv(u.loc("uAhead"),this.ahead),i.uniform3fv(u.loc("uBehind"),this.behind),i.uniform1f(u.loc("uLead"),a.lead),i.uniform1f(u.loc("uTail"),a.tail),i.uniform1f(u.loc("uStrength"),a.strength),i.uniform1f(u.loc("uRimWidth"),a.rimWidth),i.uniform1f(u.loc("uRimSoftness"),a.rimSoftness),i.uniform1f(u.loc("uCorner"),a.cornerRadius),i.uniform1f(u.loc("uUneven"),a.rimUnevenness),i.uniform1f(u.loc("uPulse"),a.rimPulse),i.uniform1f(u.loc("uHairW"),a.hairlineWidth),i.uniform1f(u.loc("uHairO"),a.hairlineOpacity),i.uniform1f(u.loc("uHairWhite"),a.hairlineWhite),i.uniform1f(u.loc("uLight"),r.light?1:0),i.uniform3fv(u.loc("uLumps"),o),this.quadDraw(u),n&&n.count>0){const h=this.dot;i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),i.useProgram(h.p),i.uniform2f(h.loc("uSize"),this.sizePt.w,this.sizePt.h);const v=l/this.sizePt.w;i.uniform1f(h.loc("uScale"),v),i.uniform1f(h.loc("uLight"),r.light?1:0),i.uniform1f(h.loc("uPoint"),Math.ceil((a.particleSize+1)*v)+2),i.bindBuffer(i.ARRAY_BUFFER,this.dots),this.dotsSize<n.data.length&&(i.bufferData(i.ARRAY_BUFFER,n.data.byteLength,i.DYNAMIC_DRAW),this.dotsSize=n.data.length),i.bufferSubData(i.ARRAY_BUFFER,0,n.data,0,n.count*3),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,0,0),i.drawArrays(i.POINTS,0,n.count),i.disable(i.BLEND)}}prime(e,a,o,n,r={}){if(!this.ok)return;const c=this.gl;c.enable(c.SCISSOR_TEST),c.scissor(0,0,1,1),this.render(e,a,o,n,r),c.disable(c.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;const e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(const a of this.scratches.values())this.drop(a);this.scratches.clear();for(const a of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(a.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}}const Oa=["top","bottom","left","right","center"],jt={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},Wa=`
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
`,Ot=200,ht=["pointerdown","wheel","keydown"],Ga=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,$a=`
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
}`;let Ne;function qa(){if(Ne!==void 0)return Ne;Ne=null;const t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!e)return null;const a=(i,l)=>{const g=e.createShader(i);return g?(e.shaderSource(g,l),e.compileShader(g),g):null},o=a(e.VERTEX_SHADER,Ga),n=a(e.FRAGMENT_SHADER,$a),r=e.createProgram();if(!o||!n||!r)return null;if(e.attachShader(r,o),e.attachShader(r,n),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(n)),null;e.useProgram(r),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const c=e.getAttribLocation(r,"a");e.enableVertexAttribArray(c),e.vertexAttribPointer(c,2,e.FLOAT,!1,0,0);const s={};for(const i of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])s[i]=e.getUniformLocation(r,i);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),Ne=void 0}),Wt(),Ne={canvas:t,gl:e,at:s,hue:Math.random()*.4,born:performance.now()},Ne}function Wt(){if(document.querySelector("style[data-sweep-css]"))return;const t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=Wa,document.head.appendChild(t)}function dt(t){const e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT);let a=e.nextNode();for(;a;){let o=!0;if(!t.has(a)&&!a.hasAttribute("data-glass-gather")&&!a.hasAttribute("data-sweep-band")){const n=getComputedStyle(a),r=n.getPropertyValue("view-transition-name");r&&r!=="none"&&(a.setAttribute("data-sweep-unnamed",""),t.add(a)),o=n.display!=="none"}a=o?e.nextNode():Ha(e)}}function Ha(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function Gt(t){for(const e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}let Ze;const Xa=393*852,Ka=9e6,Ya={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Va(){if(Ze!==void 0)return Ze;Ze=null;const t=document.createElement("canvas"),e=new ja(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";const a=()=>{const n=document.createElement("canvas");return n.setAttribute("aria-hidden","true"),n.setAttribute("data-glass-skip",""),n.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",n},o={canvas:t,renderer:e,pictures:[a(),a()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(const n of o.pictures)n.remove();Ze=void 0}),Wt();try{const n=document.createElement("style");n.setAttribute("data-sweep-cut",""),document.head.appendChild(n);const r=n.sheet;r&&(r.insertRule("html[data-sweep]::view-transition-old(root) {}",0),r.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),o.cut=[r.cssRules[0],r.cssRules[1]])}catch{}return Ze=o,o}const Za=t=>{const[e,a,o]=qt(t);return[e*255,a*255,o*255]},st=(t,e,a)=>[t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a,t[2]+(e[2]-t[2])*a];function Qa(t,e){if(t){const[o,n,r,c]=[0,1,2,3].map(s=>Za(t[s%t.length]));return{colors:[n,r,o,c,n,st(r,c,.5),st(n,o,.5)],ahead:c,behind:o}}const a=o=>[0,1,2].map(n=>W(e.a[n]+e.b[n]*Math.cos(2*Math.PI*(e.c[n]*o+e.d[n])))*255);return{colors:[0,1,2,3,4,5,6].map(o=>a(o/7)),ahead:st(a(.2),[255,255,255],.45),behind:st(a(.7),[0,0,0],.3)}}let Le=null;function Ja(t){if(!Le){const r=document.createElement("canvas");r.width=r.height=1,Le=r.getContext("2d",{willReadFrequently:!0})}if(!Le)return!1;Le.clearRect(0,0,1,1),Le.fillStyle=t,Le.fillRect(0,0,1,1);const[e,a,o]=Le.getImageData(0,0,1,1).data,n=r=>(r/=255)<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4);return .2126*n(e)+.7152*n(a)+.0722*n(o)>.3}function en({point:t,keep:e,under:a,span:o,above:n,work:r,change:c,S:s,from:i,colors:l,taken:g,engine:u,w:p}){De=!0;const y=e instanceof HTMLElement?e:null,D=y!=null&&y.contains(document.activeElement)?document.activeElement:null;y&&(y.inert=!0);const z=()=>{!y||!y.inert||(y.inert=!1,D!=null&&D.isConnected&&document.activeElement===document.body&&D.focus({preventScroll:!0}))},{canvas:U,renderer:x,pictures:R}=p,f=document.documentElement,h=innerWidth,v=innerHeight,M=g!=null&&g.lean.canvas.isConnected?g:null,N=!M;let T=M?M.lean:N?null:Xt(t,o,e,n);const G=(M==null?void 0:M.gather)??0,F=(M==null?void 0:M.haze)??0,ee=Kt(e,t,s.sink,G),ae=()=>s.beat>0?Oe(s.beat):void 0,ne=i==="center",re=ne?"center":i==="left"||i==="right"?"horizontal":"vertical",$=i==="right",q=i==="top",k=W(Math.sqrt(h*v/Xa),.6,2.2),Y=h/k,ie=v/k,H=va(re),oe=H;for(const[b,_]of Object.entries({...ne&&!N?Ya:null,...s.wave}))typeof _=="number"&&Number.isFinite(_)&&(oe[b]=_);H.palette=Qa(l,s.palette),H.cornerRadius=0,H.hairlineWidth/=Math.sqrt(k),H.particleSize/=Math.sqrt(k);const j=Ja(vt(document.body)),m=j?xa(H):H,Z=Bt(m),V=La(m),te={data:new Float32Array(V.length*3),count:0},w=It(),L={x:0,y:0,a:0},S=ne&&(a!=null&&a.isConnected)?a.getBoundingClientRect():null,le=$?h-t.x:t.x,B=q?v-t.y:t.y;let ce;if(ne)ce=S&&S.width>0?{x:S.left,y:S.top,w:S.width,h:S.height}:{x:le-29*k,y:B-29*k,w:58*k,h:58*k};else if(re==="horizontal"){const b=v-48*k;ce={x:-20*k,y:(v-b)/2,w:40*k,h:b}}else{const b=h-48*k;ce={x:(h-b)/2,y:v-20*k,w:b,h:40*k}}const Re={x:ce.x/k,y:ce.y/k,w:ce.w/k,h:ce.h/k},de=Math.min(2,devicePixelRatio||1,Math.sqrt(Ka/(h*v))),ye=Math.max(1,Math.round(h*de)),Te=Math.max(1,Math.round(v*de)),We=b=>b.hasAttribute("data-glass-skip")||b===e,Se=(b,_)=>{const P=R[b];P.isConnected||document.body.appendChild(P),(P.width!==ye||P.height!==Te)&&(P.width=ye,P.height=Te);const C=P.getContext("2d");return C?(C.setTransform($?-de:de,0,0,q?-de:de,$?ye:0,q?Te:0),C.globalAlpha=1,C.fillStyle=vt(document.body),C.fillRect(0,0,h,v),_t(C,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:h,bottom:v},skip:We}),x.setScreen(P,Y,ie,m.blur,_),!0):!1};U.width=ye,U.height=Te,U.style.width=`${h}px`,U.style.height=`${v}px`,U.style.transform=$||q?`scale(${$?-1:1}, ${q?-1:1})`:"",x.clear();const Ue=(b=0,_=0)=>{const P=w.radius-ut;if(P<=0)return"none";const C=[],A=(K,be)=>C.push(`${(K-b).toFixed(1)}px ${(be-_).toFixed(1)}px`);for(const[K,be]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])A(K*h,be*v);const I=Math.cos(w.tilt),O=Math.sin(w.tilt);for(let K=0;K<=56;K++){const be=K/56*Math.PI*2,Xe=((Math.cos(be)>=0?w.spine:-w.spine)+P*Math.cos(be))/w.squash,Ke=P*Math.sin(be),at=(w.ox+I*Xe-O*Ke)*k,Ye=(w.oy+O*Xe+I*Ke)*k;A($?h-at:at,q?v-Ye:Ye)}return`polygon(evenodd, ${C.join(", ")})`},Je=ut+m.swell+12;let Q="waiting";const ft=performance.now();let Ge=0,we=0,$e=0,Me=1,Ee={gather:G,haze:F},pe=!1,J=null,fe=null;const Ce=new Set,Ae=()=>{for(const b of p.cut??[])b.style.clipPath=""},ke=()=>{const b=!!J&&!w.hasCleared;J==null||J.skipTransition(),T==null||T.end(),T=null,z(),b&&pe&&(pe=!1,Se(1,"content"))},et=b=>{ke(),b instanceof PointerEvent&&b.isPrimary&&b.button===0&&Ht(b)},qe=()=>{J=null,fe==null||fe.cancel(),fe=null,Ae();for(const b of ht)removeEventListener(b,et,!0);f.removeAttribute("data-sweep"),Gt(Ce),e==null||e.removeAttribute("data-sweep-kept"),Q==="run"&&ke()},tt=()=>{$e=performance.now(),Me=Ee.gather,Q="run"},He=b=>b.catch(()=>{}).then(()=>{ke(),pe=!1,Se(0,"content"),requestAnimationFrame(tt)}),E=()=>{Q="turn",T==null||T.still(),Se(0,"content"),document.body.appendChild(U),dt(Ce),f.setAttribute("data-sweep",""),S&&(e==null||e.setAttribute("data-sweep-kept",""));let b=Promise.resolve(),_=!1;const P=document.startViewTransition(async()=>{b=Promise.resolve().then(c),_=!await Promise.race([b.then(()=>!0,()=>!0),Oe(Ot).then(()=>!1)]),_||(pe=Se(1,"revealed"),dt(Ce))});J=P,P.finished.catch(()=>{}).then(qe),P.ready.then(()=>{if(_){P.skipTransition(),He(b);return}if(S)try{fe=f.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),fe.pause()}catch{}for(const C of ht)addEventListener(C,et,{capture:!0,passive:!0});tt()},()=>void He(b))},X=()=>{T==null||T.end(),T=null,ee.end(),J==null||J.skipTransition(),Ae(),x.lost||x.clear(),U.remove(),De=!1,z()};Promise.all([r,Oe(N?0:s.gather)]).then(ae).then(()=>{Ge=performance.now(),we=Ee.gather,Q="snap"},X);const se=S?Math.max(...[S.left,S.right].flatMap(b=>[S.top,S.bottom].map(_=>Math.hypot(b-(S.left+S.width/2),_-(S.top+S.height/2))))):0;return u.drive(()=>{if(!De)return!1;const b=performance.now();let{gather:_,haze:P}=Ee;if(N&&Q==="snap")return E(),!0;if(N&&Q==="waiting")return!0;if(Q==="waiting"||Q==="snap"){const C=W((b-ft)/(s.gather+s.beat));if(_=G+Math.max(0,s.hold-G)*ve(C)*C,P=F,Q==="snap"){const A=Math.max(s.strike,we),I=A>0?s.snap*(1-we/A):0,O=I>0?W((b-Ge)/I):1;if(_=we+(A-we)*$t(O),P=F+(1-F)*ve(O),O>=1)return Ee={gather:_,haze:P},T==null||T.lean(_,P),ee.to(_),E(),!0}}else if(Q==="run"){if(x.lost)return X(),!1;const C=b-$e,A=W(C/(Z*1e3)),I=Math.max(0,1-Math.max(0,C-m.anticipation*1e3)/Math.max(1,s.letGo))**2;if(_=Me*I,P=Math.min(1,Me)*I,A>=1)return X(),!1;if(Ma(A,Re,Y,ie,m,null,w),J){if(w.hasCleared)ke();else if(p.cut){p.cut[0].style.clipPath=Ue();const K=T==null?void 0:T.canvas.getBoundingClientRect();p.cut[1].style.clipPath=K?Ue(K.left,K.top):""}fe&&(fe.currentTime=ve(W((w.radius*k-se-24)/(.3*v)))*1e3)}let O=0;for(const K of V)_a(K,w,Re,m,L),!(L.a<=.002)&&(te.data[O*3]=L.x,te.data[O*3+1]=L.y,te.data[O*3+2]=Math.floor(K.size*10)+Math.min(L.a,.999),O++);te.count=O,x.setSize(Y,ie),x.setBlur(m.blur),x.render(w,m,ka(A*Z,Y,ie,0,m.rimPulse),te,{floor:0,gain:1,round:!0,same:!pe,light:j,release:pe?Je:0})}return Ee={gather:_,haze:P},T==null||T.lean(_,P),ee.to(_),!0}),!0}const ve=t=>t*t*(3-2*t),$t=t=>1-(1-t)**3,qt=t=>{const e=t.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(a>>16)/255,(a>>8&255)/255,(a&255)/255]},Oe=t=>new Promise(e=>setTimeout(e,t));function Ht(t){const e=n=>{var c;if(o(),n.target!==document.documentElement)return;const r=document.elementFromPoint(t.clientX,t.clientY);!(r instanceof HTMLElement)||r===document.documentElement||(n.stopImmediatePropagation(),(c=r.closest("a[href], button, input, select, textarea, summary, [tabindex]"))==null||c.focus({preventScroll:!0}),r.click())},a=setTimeout(()=>o(),1500),o=()=>{clearTimeout(a),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function tn({zone:t,along:e,lag:a,center:o,sideways:n,far:r}){var U;const i=a+t,l=Math.ceil((i+t+1.5*e)/4),g=l*4,u=document.createElement("canvas");u.width=n?l:96,u.height=n?96:l;const p=u.getContext("2d");if(!p)return null;const y=p.createImageData(u.width,u.height);for(let x=0;x<96;x++){const R=W(((x+.5)/96-o)/.5,-1,1),f=i-a*R*R;for(let h=0;h<l;h++){const v=W(((h+.5)*4-f+t)/(2*t)),M=r?l-1-h:h;y.data[(n?x*u.width+M:M*u.width+x)*4+3]=Math.round(255*v*v*(3-2*v))}}p.putImageData(y,0,0);const D=u.toDataURL("image/png"),z=new Image;return z.src=D,(U=z.decode)==null||U.call(z).catch(()=>{}),{url:D,length:g,crest:i,read:z}}let De=!1;const an=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Xt=(t,e,a,o)=>pa(t,{span:e??Math.min(innerWidth,innerHeight),keep:a,soft:nn(a),above:o,skip:a&&(n=>n===a)}),nn=t=>{if(!(t!=null&&t.hasAttribute("data-sweep-keep")))return 0;const e=getComputedStyle(t);return Math.max(0,Math.min(parseFloat(e.paddingTop),parseFloat(e.paddingRight),parseFloat(e.paddingBottom),parseFloat(e.paddingLeft))||0)};function Kt(t,e,a,o){const n=a>0&&t instanceof HTMLElement?t:null;if(!n)return{to:s=>{},end:()=>{}};const r=n.getBoundingClientRect(),c={origin:n.style.transformOrigin,transform:n.style.transform};return n.style.transformOrigin=`${e.x-r.left}px ${e.y-r.top}px`,{to:s=>void(n.style.transform=`scale(${(1/(1+a*ue.pull*Math.max(0,s-o))).toFixed(4)})`),end:()=>{n.style.transformOrigin=c.origin,n.style.transform=c.transform}}}let kt=null;function rn({at:t,keep:e,under:a=e,span:o,above:n,tune:r,work:c,change:s,...i}){const l={...jt,...r},g=i.from??l.from,u=i.colors!==void 0?i.colors:l.colors,p=kt;kt=null;const y=an()&&!De?bt():null,D=y&&l.look==="wave"?Va():null;if(y&&D)return en({point:t,keep:e,under:a,span:o,above:n,work:c,change:s,S:l,from:g,colors:u!=null&&u.length?u:null,taken:p,engine:y,w:D});const z=y&&qa();if(!y||!z)return p==null||p.lean.end(),!1;De=!0;const U=e instanceof HTMLElement?e:null,x=U!=null&&U.contains(document.activeElement)?document.activeElement:null;U&&(U.inert=!0);const{canvas:R,gl:f,at:h}=z,v=document.documentElement,M=innerWidth,N=innerHeight,T=Math.min(2,devicePixelRatio||1),G=p!=null&&p.lean.canvas.isConnected?p:null;let F=G?G.lean:Xt(t,o,e,n);const ee=(G==null?void 0:G.gather)??0,ae=(G==null?void 0:G.haze)??0,ne=Kt(e,t,l.sink,ee),re=()=>l.beat>0?Oe(l.beat):void 0,$=u!=null&&u.length?u:null,q=g==="center",k=g==="left"||g==="right",Y=g==="bottom"||g==="right",ie=l.wake>0&&!!$,H=Math.max(.2,l.linger),oe=ie?H:Math.max(.2,Math.sqrt(4.6/l.tight)),j=Math.hypot(Math.max(t.x,M-t.x),Math.max(t.y,N-t.y))/N,m=q?{start:0,end:j+oe}:{start:-.2,end:1+oe+l.curve},Z=W(k?t.y/N:t.x/M),V=(E,X)=>{const se=Y?1-X:X;return k?[se*M,E*N]:[E*M,se*N]},te=(E,X=0,se=0)=>{const b=m.start+(m.end-m.start)*E,_=[],P=(C,A)=>_.push(`${(C-X).toFixed(1)}px ${(A-se).toFixed(1)}px`);if(q){const C=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(const[A,I]of C)P(A*M,I*N);for(let A=0;A<=48;A++){const I=A/48*Math.PI*2;P(t.x+Math.cos(I)*b*N,t.y+Math.sin(I)*b*N)}return`polygon(evenodd, ${_.join(", ")})`}for(let C=0;C<=32;C++){const A=-.02+1.04*C/32,I=W((A-Z)/.5,-1,1);P(...V(A,b-l.curve*I*I))}return P(...V(1.02,b+3)),P(...V(-.02,b+3)),`polygon(${_.join(", ")})`},w=k?M:N,L=q?0:Math.max(0,l.soft)*.5*w/Math.sqrt(l.tight),S=L>0?tn({zone:L,along:w,lag:l.curve*w,center:Z,sideways:k,far:Y}):null,le=((q?j:1+l.curve+L/w)-m.start)/(m.end-m.start);R.width=Math.round(M*T),R.height=Math.round(N*T),R.style.width=`${M}px`,R.style.height=`${N}px`,f.viewport(0,0,R.width,R.height),f.uniform2f(h.uRes,R.width,R.height),f.uniform1f(h.uTight,l.tight),f.uniform2f(h.uTravel,m.start,m.end),f.uniform1f(h.uHue,z.hue),f.uniform1f(h.uBrightness,v.getAttribute("data-theme")==="dark"?l.dim:l.brightness),f.uniform1f(h.uSwell,l.swell),f.uniform1f(h.uCurve,l.curve),f.uniform1f(h.uCenter,Z),f.uniform1f(h.uFrom,Oa.indexOf(g)),f.uniform2f(h.uOrigin,t.x*T,t.y*T),f.uniform1f(h.uEdge,l.edge*T),f.uniform1f(h.uTones,l.tones),f.uniform1f(h.uWake,l.wake*T),f.uniform1f(h.uLine,Math.max(.5,l.line)*T),f.uniform1f(h.uDots,l.dots),f.uniform1f(h.uDpr,T),f.uniform1f(h.uLinger,H);const B=q&&a?a.getBoundingClientRect():null,ce=()=>{const E=a!=null&&a.isConnected?a.getBoundingClientRect():null;if(!a||!E||E.width<=0)return;const X=Math.min(E.width/2,E.height/2,parseFloat(getComputedStyle(a).borderTopLeftRadius)||0);f.uniform4f(h.uUnder,(E.left+E.width/2)*T,(E.top+E.height/2)*T,E.width/2*T,E.height/2*T),f.uniform1f(h.uUnderR,X*T)};f.uniform4f(h.uUnder,0,0,0,0),B&&ce();const Re=B?Math.max(Math.hypot(B.left-t.x,B.top-t.y),Math.hypot(B.right-t.x,B.top-t.y),Math.hypot(B.left-t.x,B.bottom-t.y),Math.hypot(B.right-t.x,B.bottom-t.y)):0,de=[(Re+24)/(m.end*N),(Re+24)/(m.end*N)+.3/m.end].map(E=>W(E,0,.98)),ye=E=>1-ve(W((E-de[0])/Math.max(.001,de[1]-de[0])));if(f.uniform1f(h.uStops,$?1:0),$)for(let E=0;E<4;E++)f.uniform3f(h[`uC${E}`],...qt($[E%$.length]));const{a:Te,b:We,c:Se,d:Ue}=l.palette;f.uniform3f(h.uPalA,Te[0],Te[1],Te[2]),f.uniform3f(h.uPalB,We[0],We[1],We[2]),f.uniform3f(h.uPalC,Se[0],Se[1],Se[2]),f.uniform3f(h.uPalD,Ue[0],Ue[1],Ue[2]),f.clearColor(0,0,0,0),f.clear(f.COLOR_BUFFER_BIT),document.body.appendChild(R);const Je=l.hold>=l.strike;let Q="waiting";const ft=performance.now();let Ge=0,we=0,$e=0,Me=1,Ee=1,pe={gather:ee,haze:ae,progress:0,strength:0},J=null,fe=[];const Ce=new Set,Ae=()=>{J==null||J.skipTransition(),F==null||F.end(),F=null},ke=E=>{Ae(),E instanceof PointerEvent&&E.isPrimary&&E.button===0&&Ht(E)},et=()=>{J=null;for(const E of fe)E.cancel();fe=[];for(const E of ht)removeEventListener(E,ke,!0);v.removeAttribute("data-sweep"),Gt(Ce),e==null||e.removeAttribute("data-sweep-kept"),Q==="run"&&Ae()},qe=()=>{$e=performance.now(),Me=pe.strength,Ee=pe.gather,Q="run"},tt=()=>{Q="turn",F==null||F.still(),dt(Ce),v.setAttribute("data-sweep",""),B&&(e==null||e.setAttribute("data-sweep-kept",""));let E=Promise.resolve(),X=!1;const se=document.startViewTransition(async()=>{E=Promise.resolve().then(s),X=!await Promise.race([E.then(()=>!0,()=>!0),Oe(Ot).then(()=>!1)]),X||dt(Ce)});J=se,se.finished.catch(()=>{}).then(et),se.ready.then(()=>{if(X){se.skipTransition(),E.catch(()=>{}).then(()=>{Ae(),requestAnimationFrame(qe)});return}const b=(A,I=0,O=0)=>{try{const K=v.animate({clipPath:[te(0,I,O),te(1,I,O)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:A});K.pause(),fe.push(K)}catch{}},_=(A,I=0,O=0)=>{if(!S)return!1;try{const K=at=>{const Ye=(m.start+(m.end-m.start)*at)*w-S.crest,Et=Y?w-Ye-S.length:Ye;return k?`${(Et-I).toFixed(1)}px ${-O}px`:`${-I}px ${(Et-O).toFixed(1)}px`},be=k?`${S.length}px ${N}px`:`${M}px ${S.length}px`,Xe=`url("${S.url}")`,Ke=v.animate({maskImage:[Xe,Xe],maskSize:[be,be],maskRepeat:["no-repeat","no-repeat"],maskPosition:[K(0),K(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:A});return Ke.pause(),fe.push(Ke),!0}catch{return!1}},P=(A,I=0,O=0)=>void(_(A,I,O)||b(A,I,O));P("::view-transition-old(root)");const C=F==null?void 0:F.canvas.getBoundingClientRect();if(C&&P("::view-transition-new(sweep-lean)",C.left,C.top),B)try{const A=v.animate({opacity:[1,1,0,0],offset:[0,de[0],de[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});A.pause(),fe.push(A)}catch{}for(const A of ht)addEventListener(A,ke,{capture:!0,passive:!0});qe()},()=>E.catch(()=>{}).then(()=>{Ae(),qe()}))},He=()=>{F==null||F.end(),F=null,ne.end(),J==null||J.skipTransition(),R.remove(),De=!1,U&&(U.inert=!1,x!=null&&x.isConnected&&document.activeElement===document.body&&x.focus({preventScroll:!0}))};return Promise.all([c,Oe(l.gather)]).then(re).then(()=>{Ge=performance.now(),we=pe.gather,Q="snap"},He),y.drive(()=>{if(!De)return!1;const E=performance.now();let{gather:X,haze:se,progress:b,strength:_}=pe,P={along:0,ring:0};if(Q==="waiting"||Q==="snap"){const C=W((E-ft)/(l.gather+l.beat));if(X=ee+Math.max(0,l.hold-ee)*ve(C)*C,se=Je?Math.max(ae,Math.min(1,X)):ae,_=(Je?1:.55)*ve(C),b=l.peek*ve(C),Q==="snap"){const A=Math.max(l.strike,we),I=A>0?l.snap*(1-we/A):0,O=I>0?W((E-Ge)/I):1;X=we+(A-we)*$t(O),se=ae+(1-ae)*ve(O),_=Math.max(_,ve(O)),O>=1&&tt()}}else if(Q==="run"){const C=E-$e,A=W(C/l.run),I=Math.max(0,1-C/l.release)**2;X=Ee*I,se=Math.min(1,Ee)*I;const O=l.rippleRun>0?W(C/l.rippleRun):1;P={along:ue.peek+(1-ue.peek)*(1-(1-O)**2.4),ring:l.ripple*(1-O)**1.2*ve(W(C/l.ramp))},b=l.peek+(1-l.peek)*(1-(1-A)**2.4),_=(ie?1-ve(W((A-.7)/.3)):(1-A)**1.2)*(Me+(1-Me)*ve(W(C/l.ramp)));for(const K of fe)K.currentTime=W(b)*1e3;if(J&&b>=le&&Ae(),A>=1)return He(),!1}return pe={gather:X,haze:se,progress:b,strength:_},F==null||F.lean(X,se),ne.to(X),F==null||F.ripple(P.along,P.ring),f.uniform1f(h.uTime,(E-z.born)/1e3),f.uniform1f(h.uProgress,b),f.uniform1f(h.uAlpha,W(_*l.alpha,0,1.5)),f.uniform1f(h.uUnderA,Q==="run"?ye(b):1),f.uniform1f(h.uDusk,W(l.dusk)*W(X)),B&&ce(),f.clear(f.COLOR_BUFFER_BIT),f.drawArrays(f.TRIANGLE_STRIP,0,4),!0}),!0}function on(t,e=jt.from){const a=t.getBoundingClientRect(),o=e==="center"&&t.matches('[role="slider"]'),n={x:o?a.right-a.height/2:a.left+a.width/2,y:a.top+a.height/2};let r=0;for(const g of document.querySelectorAll("[data-sweep-above]"))r=Math.max(r,g.getBoundingClientRect().bottom);const c=r<n.y?r:0,s=e==="top"?{x:n.x,y:c}:e==="bottom"?{x:n.x,y:innerHeight}:e==="left"?{x:0,y:n.y}:e==="right"?{x:innerWidth,y:n.y}:n,i=e==="center"&&r<n.y?(n.y-r)/ue.reach:1/0,l=o&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:s,keep:t.closest("[data-sweep-keep]")??t,under:l,span:Math.min(innerWidth,innerHeight,i),above:c,from:e}}const sn={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},ln={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},Pt={duration:.25,gap:.01},cn=.25,un=.54,hn=.6,dn=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,lt=t=>`linear-gradient(${t},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,fn={maskImage:`${lt("to right")},${lt("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${lt("to right")},${lt("to bottom")}`,WebkitMaskComposite:"source-in"},Ft={scale:"var(--glass-bend, 1)"},xt="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",yt={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},mn=()=>d.jsxs("svg",{...yt,strokeWidth:"2",children:[d.jsx("path",{d:"M4 12h14"}),d.jsx("path",{d:"m11 5 7 7-7 7"})]}),pn=()=>d.jsx("svg",{...yt,strokeWidth:"2.5","data-glass-spin":"",children:d.jsx("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),gn=()=>d.jsx("svg",{...yt,strokeWidth:"2.5",children:d.jsx("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function xn({children:t,onAction:e,onActionError:a,pendingLabel:o,successLabel:n,errorLabel:r,resetAfter:c=0,resetKey:s,icon:i,sweep:l=!1,material:g="clear",size:u="md",tint:p,disabled:y=!1,className:D="",type:z="button",...U}){const x=sn[u],[R,f]=me.useState("idle"),[h,v]=me.useState(!1),[M,N]=me.useState(!1),[T,G]=me.useState(),[F,ee]=me.useState(0),ae=me.useRef(null),ne=me.useRef(!0),re=R==="pending"?o??t:R==="success"?n??t:h?r??t:t;me.useEffect(()=>{const j=ae.current;if(!j)return;const m=new ResizeObserver(()=>G(j.offsetWidth));return m.observe(j),()=>m.disconnect()},[]),me.useEffect(()=>(ne.current=!0,()=>{ne.current=!1}),[]),me.useEffect(()=>{if(R!=="success"||!c)return;const j=setTimeout(()=>f("idle"),c);return()=>clearTimeout(j)},[R,c]);const $=me.useRef(0),q=me.useRef(s);me.useEffect(()=>{Object.is(q.current,s)||(q.current=s,$.current++,f("idle"),v(!1))},[s]);const k=j=>{if(R!=="idle"||y)return;const m=++$.current,Z=()=>ne.current&&m===$.current;N(!0),v(!1),f("pending");const V=new Promise(B=>B(e())),te=()=>{Z()&&(f("success"),ee(B=>B+1))},w=B=>{Z()&&(f("idle"),v(!0)),a==null||a(B)},L=l===!0?{}:l||null;if(!L)return void V.then(te,w);const S=()=>{let B;return Jt.flushSync(()=>{var ce;te(),B=(ce=L.change)==null?void 0:ce.call(L)}),B},le=on(j,L.from);g==="clear"&&(le.under=null),rn({...le,colors:L.colors,tune:L.tune,work:V,change:S})?V.catch(w):V.then(S,w)},Y=M?{"data-glass-in":""}:{},ie=typeof re=="string",H=M?ie?Pt.duration+Pt.gap*Math.max(0,Array.from(re).length-1):cn:0,oe=Math.max(H,M?un:0)+hn;return d.jsxs("button",{type:z,"data-glass-host":"","data-glass-tempo":"quick","data-state":R,"aria-busy":R==="pending","aria-disabled":R!=="idle"||void 0,disabled:y,onClick:j=>k(j.currentTarget),style:{paddingRight:x.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${x.host} ${ln[g]} ${D}`,...U,children:[d.jsx(Dt,{material:g,tint:p,droplet:R==="idle"?"apart":"merged",pulse:F,pulseHold:oe}),d.jsx("style",{href:"liquid-glass-letters",precedence:"default",children:dn}),d.jsxs("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${xt}`,style:{width:T,...fn,...Ft},children:[d.jsx("span",{ref:ae,className:"invisible absolute",children:re}),ie?d.jsx("span",{children:Array.from(re,(j,m)=>d.jsx("span",{...M?{"data-glass-letter":""}:{},style:{"--glass-c":m},children:j},m))},R):d.jsx("span",{...Y,children:re},R)]}),d.jsx("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${xt}`,style:{width:R==="idle"?x.apart-x.merged:0}}),R==="idle"&&d.jsx("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:x.cap}}),d.jsx("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${xt} ${x.drop}`,style:{...Ft,translate:R==="idle"?void 0:"-3px"},children:d.jsx("span",{className:"flex",...Y,children:R==="pending"?d.jsx(pn,{}):R==="success"?d.jsx(gn,{}):i??d.jsx(mn,{})},R)}),d.jsx("span",{className:"sr-only",children:t}),d.jsx("span",{role:"status",className:"sr-only",children:R==="pending"?o??"":R==="success"?n??"":h?r??"":""})]})}const vn={bendMode:"radial",borderColor:"#000000",borderAlpha:0,borderWidth:.95,outlineColor:"#000000",outlineAlpha:0,outlineWidth:.1,frostMix:1,frostEdge:1,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0},wn="0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)",Lt=.85,_e={tintColor:"#282828",tint:.62,borderColor:"#ffffff",borderAlpha:.45,outlineColor:"#000000",outlineAlpha:.17},bn=3,Rn={clear:"border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""};function yn({children:t,material:e="clear",tint:a,blur:o=bn,live:n=!1,optics:r,className:c="",style:s,...i}){const l=/(^|\s)!?rounded-/.test(c)?"":"rounded-[28px]",g={"--glass-card-tint":`${Math.min(1,Math.max(0,a??Lt))*100}%`,"--glass-card-tint-dark":`${Math.min(1,Math.max(0,a??_e.tint))*100}%`,"--glass-card-blur":`${Math.max(0,o)}px`},u=me.useMemo(()=>({...vn,...r,dark:{tintColor:_e.tintColor,tint:a??_e.tint,borderColor:(r==null?void 0:r.borderColor)??_e.borderColor,borderAlpha:(r==null?void 0:r.borderAlpha)??_e.borderAlpha,outlineColor:(r==null?void 0:r.outlineColor)??_e.outlineColor,outlineAlpha:(r==null?void 0:r.outlineAlpha)??_e.outlineAlpha,...r==null?void 0:r.dark}}),[r,a]);return d.jsxs("div",{"data-glass-host":"",className:`${l} ${Rn[e]} ${c}`,style:{...g,...s},...i,children:[d.jsx(Dt,{material:e,tint:a??Lt,blur:o,live:n,swell:!1,optics:u}),d.jsx("span",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 rounded-[inherit]",style:{zIndex:-2,boxShadow:wn}}),t]})}function Cn(){const t=Zt(),e=ea(),a=ta(),o=e.done===0?"شروع درس":e.done===e.total?"برو به جمع‌بندی":`ادامه: ${a.title}`;return me.useEffect(()=>{a!=null&&a.href&&ct(a.href),ct("/lesson/why")},[a==null?void 0:a.href]),d.jsxs(aa,{title:"درخت جست‌وجوی دودویی",children:[d.jsxs("div",{className:"flex items-center gap-4 py-4",children:[d.jsx("img",{src:"img/aut-logo.svg",alt:"نشان دانشگاه صنعتی امیرکبیر",className:"logo-mark logo-mark-lg shrink-0"}),d.jsxs("div",{children:[d.jsx("p",{className:"text-sm font-medium text-pine",children:Pe.school}),d.jsx("h1",{className:"mt-2 text-3xl font-bold leading-snug",children:Pe.topic}),d.jsxs("p",{className:"mt-2 text-lg",children:["درس ",Pe.title]})]})]}),d.jsx("p",{className:"mt-4 leading-8",children:"دنبال یک نام در دفترچه‌ای مرتب، لازم نیست همهٔ صفحه‌ها را ورق بزنی؛ هر مقایسه نصف باقی‌مانده را کنار می‌گذارد. درخت جست‌وجوی دودویی همین میان‌بر را برای داده می‌سازد. در این مسیر خودت روی درخت تصمیم می‌گیری: از کدام شاخه بروی، کلید تازه کجا بنشیند، و چرا اگر عددها را مرتب وارد کنی این میان‌بر به یک زنجیرهٔ کند تبدیل می‌شود. آخر کار هم یک درخت را با دست می‌سازی، هم می‌بینی چرا ورود تصادفی معمولاً درخت را کوتاه نگه می‌دارد."}),d.jsx("dl",{className:"mt-6 divide-y divide-white/40 overflow-hidden rounded-[28px] border border-white/50 bg-white/55 backdrop-blur-sm",children:[["سازندگان",Pe.makers],["استاد",Pe.professor],["درس",Pe.title],["دانشکده",Pe.school]].map(([n,r])=>d.jsxs("div",{className:"grid gap-1 px-4 py-3 sm:grid-cols-[7rem_1fr]",children:[d.jsx("dt",{className:"text-sm text-ink/60",children:n}),d.jsx("dd",{className:"font-semibold",children:r})]},n))}),d.jsxs("section",{className:"mt-8",children:[d.jsxs("h2",{className:"flex items-center gap-2 text-xl font-bold",children:[d.jsx(Ie,{name:"book-open",className:"icon icon-title"}),"چه چیزهایی را خودت انجام می‌دهی"]}),d.jsx("ul",{className:"icon-list mt-3 space-y-2 leading-8",children:[["list-tree","تشخیص می‌دهی یک درخت، درخت جست‌وجو هست یا نه؛ حتی وقتی فقط یک نوه جایش غلط است."],["search","جست‌وجو، کمینه، بیشینه، درج و هر سه حالت حذف را قدم‌به‌قدم روی شکل تصمیم می‌گیری."],["gauge","می‌بینی چرا این عمل‌ها در بهترین حالت $\\Theta(\\lg n)$ و در بدترین حالت $\\Theta(n)$ اند، و چرا دادهٔ مرتب درخت را به یک زنجیره تبدیل می‌کند."],["dices","یک نمونهٔ تصادفی می‌سازی و بعد دلیل لگاریتمی بودن میانگین ارتفاع را چک می‌کنی."],["clipboard-check","چند کاربرد واقعی را می‌بینی: فرهنگ مرتب، فهرست یک بازه، و پیدا کردن کلید بعدی. بعد یک اسکلت ثابت را پر می‌کنی و آزمون کوتاه می‌گیری."]].map(([n,r])=>d.jsxs("li",{className:"icon-line",children:[d.jsx(Ie,{name:n}),d.jsx(wt,{as:"span",children:r})]},n))})]}),d.jsxs(yn,{live:!0,className:"mt-8 w-full p-5",children:[d.jsxs("div",{className:"flex items-center justify-between gap-4",children:[d.jsxs("h2",{className:"flex items-center gap-2 text-xl font-bold",children:[d.jsx(Ie,{name:"flag",className:"icon icon-title"}),"روش بازی"]}),d.jsx("div",{className:"progress-orb shrink-0",role:"img","aria-label":"درصد یادگیری",style:{"--p":String(e.percent)},children:d.jsxs("span",{children:[nt(e.percent),"٪"]})})]}),d.jsxs("ol",{className:"mt-3 list-decimal space-y-2 pr-5 leading-8 text-ink/80",children:[d.jsx("li",{children:"هر صفحه را بخوان و تمرین همان صفحه را روی درخت انجام بده."}),d.jsx("li",{children:"اگر تمرین را بدون غلط تمام کنی، آن صفحه «یاد گرفته» می‌شود."}),d.jsx("li",{children:"«بعدی» همیشه در دسترس است. روی نقشه، صفحهٔ تمام‌شده «یاد گرفته» است و صفحهٔ ناتمام «باز»."}),d.jsx("li",{children:"«قبلی» تو را به صفحهٔ قبل برمی‌گرداند تا تمرین ناتمام را دوباره انجام بدهی."})]}),d.jsxs("div",{className:"mt-5 flex flex-wrap items-center gap-2",children:[d.jsx(xn,{material:"tinted",size:"lg",className:"bg-pine text-white",pendingLabel:"در حال رفتن",successLabel:"رفتیم",resetAfter:600,onAction:async()=>{t(a.href)},children:o}),d.jsx(na,{size:"md",tint:.35,onClick:()=>ra(),children:"پاک کردن پیشرفت"})]}),d.jsxs("p",{className:"mt-3 text-sm text-ink/70",children:[nt(e.percent),"٪ مطالب را بدون خطا یاد گرفته‌ای؛ ",nt(e.done)," صفحه از"," ",nt(e.total),"."]})]}),d.jsxs("section",{className:"mt-8",children:[d.jsxs("h2",{className:"flex items-center gap-2 text-xl font-bold",children:[d.jsx(Ie,{name:"map",className:"icon icon-title"}),"نقشهٔ صفحه‌ها"]}),d.jsx("div",{className:"mt-2 grid gap-2",children:d.jsx(En,{})})]})]})}function En(){let t="";const e=[];return ia.forEach((a,o)=>{a.chapter!==t&&(t=a.chapter,e.push(d.jsxs("h3",{className:"mt-6 flex items-center gap-2 text-sm font-semibold text-pine",children:[d.jsx(Ie,{name:oa[t]||"book-open"}),t]},`ch-${t}`))),e.push(d.jsx(Tn,{stage:a,index:o},a.id))}),e}function Tn({stage:t,index:e}){const a=sa(t),o=t.topic?a?"یاد گرفته":"باز":"آزاد",n=t.topic?a?"status-ok":"status-mid":"status-new";return d.jsxs(Qt,{to:t.href,onMouseEnter:()=>ct(t.href),onFocus:()=>ct(t.href),className:"flex items-start gap-3 rounded-[24px] border border-white/50 bg-white/55 px-4 py-3 backdrop-blur-sm transition hover:border-pine/40",children:[d.jsx("span",{className:"mt-0.5 w-8 shrink-0 text-sm font-semibold text-ink/50",children:e+1}),d.jsxs("span",{className:"min-w-0 flex-1",children:[d.jsxs("span",{className:"flex items-center justify-between gap-3",children:[d.jsxs("span",{className:"stage-title flex items-center gap-2 font-semibold",children:[d.jsx(Ie,{name:la[t.id]||"book-open"}),d.jsx(wt,{as:"span",children:t.title})]}),d.jsx("span",{className:`${n} shrink-0 rounded-full px-2 py-1 text-xs`,children:o})]}),d.jsx(wt,{as:"span",className:"mt-1 block text-sm leading-7 text-ink/70",children:t.blurb})]})]})}export{Cn as default};
