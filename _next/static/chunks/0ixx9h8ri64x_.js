(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,53215,e=>{"use strict";var t=e.i(843476),o=e.i(271645),a=e.i(408560),n=e.i(190072);let i=null,r={w:1400,h:389};e.s(["default",0,function({scrollYProgress:e,isDesktop:l}){let s=(0,o.useRef)(null);return(0,o.useEffect)(()=>{let t,o,d,c,u,v,m,p=s.current;if(!p)return;let h=document.createElement("canvas");h.style.position="absolute",h.style.inset="0",h.style.width="100%",h.style.height="100%",h.style.display="block",h.style.pointerEvents="none",p.prepend(h);let f={alpha:!0,antialias:!0,powerPreference:"high-performance"},w=h.getContext("webgl2",f)||h.getContext("webgl",f);if(!w){h.parentNode&&h.parentNode.removeChild(h);return}try{t=new a.f({canvas:h,context:w,alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{h.parentNode&&h.parentNode.removeChild(h);return}let g=window.innerWidth<768?1.25:2,b=Math.min(window.devicePixelRatio||1,g);t.setPixelRatio(b);let x=0,y=!1;if(i)m=S();else{let e=new Image;e.onload=()=>{y||(m=S(e))},e.onerror=()=>{y||(m=S(e))},e.src="/wordmark-white.png?v=astgd"}function S(a){let s=i,m=r.w,f=r.h;if(!s&&a){m=a?.naturalWidth||1400,f=a?.naturalHeight||389;let e=document.createElement("canvas");e.width=m,e.height=f;let t=e.getContext("2d",{willReadFrequently:!0});if(!t)return;t.drawImage(a,0,0,m,f);let o=t.getImageData(0,0,m,f).data;s=[];for(let e=0;e<f;e+=2)for(let t=0;t<m;t+=2){let a=o[(e*m+t)*4+3];if(a>=155&&Math.random()<a/255*.78){let o=t+(Math.random()-.5)*.35,n=e+(Math.random()-.5)*.35;s.push([o,n,a/255])}}i=s,r={w:m,h:f}}let w=s?s.length:0;if(!s||0===w)return;let g=new n.zm(35,1,.1,50);g.position.z=6.4;let y=2*Math.tan(35*Math.PI/360)*g.position.z,S=new Float32Array(3*w),M=new Float32Array(3*w),C=new Float32Array(w),P=new Float32Array(w);for(let e=0;e<w;e++){let t=1.5+2*Math.random(),o=Math.random()*Math.PI*2,a=Math.acos(2*Math.random()-1);M[3*e]=t*Math.sin(a)*Math.cos(o),M[3*e+1]=t*Math.sin(a)*Math.sin(o)+(Math.random()-.3)*1,M[3*e+2]=t*Math.cos(a)-.6,C[e]=Math.random()}let A=new n.ld;A.setAttribute("position",new n.f5(S,3)),A.setAttribute("aRandom",new n.f5(M,3)),A.setAttribute("aSeed",new n.f5(C,1)),A.setAttribute("aWeight",new n.f5(P,1));let z=()=>{if(!p)return;let e=p.clientWidth,o=p.clientHeight;if(0===e||0===o)return;t.setSize(e,o,!1),g.aspect=e/o,g.updateProjectionMatrix();let a=y*g.aspect,n=!!(l||window.innerWidth>=1024),i=Math.min(9.6,a*(n?.74:.85)),r=i/(1400/389),d=-y/2+(n?.3*r:.44*r+.18);for(let e=0;e<s.length;e++){let t=s[e][0],o=s[e][1],a=s[e][2];S[3*e]=i/m*(t-m/2)+0,S[3*e+1]=-(r/f*(o-f/2))+d,S[3*e+2]=0,P[e]=a}A.attributes.position.needsUpdate=!0,A.attributes.aWeight.needsUpdate=!0};z(),c=new ResizeObserver(e=>{for(let t of e){let{width:e,height:o}=t.contentRect;e>0&&o>0&&z()}}),p&&c.observe(p);let D={uP:{value:0},uScatter:{value:1},uDissolve:{value:0},uT:{value:0},uMouse:{value:new n.wq(0,0)},uHover:{value:0},uPix:{value:b}},T=new n.Zg({uniforms:D,transparent:!0,depthWrite:!1,blending:n.tq,vertexShader:`
          attribute vec3 aRandom;
          attribute float aSeed;
          attribute float aWeight;
          uniform float uP, uT, uScatter, uDissolve, uPix, uHover;
          uniform vec2 uMouse;
          varying float vA;
          varying vec3 vC;

          void main() {
            // Refined, visible progressive assembly wave: distinct left-to-right cadence across 'probey' wordmark
            float xNorm = clamp(position.x / 10.5 + 0.5, 0.0, 1.0);
            float arrivalOrder = xNorm * 0.14 + aSeed * 0.10;
            float d = clamp((uP - arrivalOrder) / 0.15, 0.0, 1.0);
            // Smooth cubic ease for landing
            d = d * d * (3.0 - 2.0 * d);

            // Interpolate from floating cosmic embers to exact letterform plane
            vec3 p = mix(aRandom, position, d);

            // Scroll Disappearing Scatter:
            // Disperses outwards with quadratic falloff so letter silhouettes form briskly
            vec3 scatterDir = normalize(aRandom + vec3(0.0, 1.3, 0.0));
            p += scatterDir * (uScatter * uScatter) * (1.2 + aSeed * 1.6);

            // Ultra-subtle thermal luminance shimmer without spatial blurring
            // Kept under 0.001 world units so letter contours stay pin-sharp!
            float t1 = uT * 1.3 + aSeed * 35.0;
            p.xy += vec2(sin(t1), cos(t1 * 0.85)) * (0.0009 * d);

            // Interactive On-Hover Cursor Repulsion, Vortex Curl & 3D Tactile Wave
            vec2 dm = p.xy - uMouse;
            float dist = length(dm);
            float radius = 1.35;
            float normDist = clamp(dist / radius, 0.0, 1.0);
            float influence = (1.0 - smoothstep(0.0, 1.0, normDist)) * d * uHover;

            // 1. Fluid radial repulsion away from pointer
            vec2 dir = normalize(dm + vec2(1e-4, 1e-4));
            p.xy += dir * influence * 0.42;

            // 2. Delicate rotational vortex curl around cursor
            vec2 curl = vec2(-dir.y, dir.x) * (sin(dist * 6.0 - uT * 12.0) * 0.5 + 0.5) * influence * 0.18;
            p.xy += curl;

            // Note: Z-axis movement removed on hover so the text and logo stay strictly planar without Z-index/depth shifts!

            vec4 mv = modelViewMatrix * vec4(p, 1.0);

            // Organic Scintillation: independent twinkle
            float twinkle = sin(uT * (2.2 + aSeed * 4.2) + aSeed * 50.0) * 0.5 + 0.5;

            // Refined, high-visibility particle point size (sharp definition without blur)
            float baseSize = 1.8 + aSeed * 2.0;
            float sizePulse = 0.90 + 0.28 * twinkle;
            gl_PointSize = (baseSize * sizePulse + influence * 2.2) * uPix * (6.0 / max(1.0, -mv.z));
            gl_Position = projectionMatrix * mv;

            // Vibrant, rich alpha luminosity
            float scatterFade = 1.0 - smoothstep(0.0, 0.9, uScatter);
            vA = (0.55 + 0.45 * d) * uDissolve * scatterFade * (0.85 + 0.30 * twinkle + influence * 0.45) * aWeight;

            // Multi-stop Photorealistic Ember Color Spectrum (vibrant molten gold, warm amber & incandescent spark)
            float temp = clamp(aSeed * 0.65 + twinkle * 0.25 + influence * 0.45, 0.0, 1.0);
            vec3 colAmber   = vec3(1.0, 0.50, 0.16); // rich radiant amber
            vec3 colGold    = vec3(1.0, 0.78, 0.32); // warm liquid gold
            vec3 colTopaz   = vec3(1.0, 0.92, 0.56); // brilliant golden topaz
            vec3 colDiamond = vec3(1.0, 0.99, 0.96); // incandescent white-hot spark

            vec3 col = mix(colAmber, colGold, smoothstep(0.0, 0.45, temp));
            col = mix(col, colTopaz, smoothstep(0.45, 0.82, temp));
            col = mix(col, colDiamond, max(step(0.72, aSeed) * 0.85, influence * 0.75));

            vC = col;
          }
        `,fragmentShader:`
          varying float vA;
          varying vec3 vC;

          void main() {
            vec2 coord = gl_PointCoord - vec2(0.5);
            float r = length(coord);
            if (r > 0.5) discard;

            // High-Definition Radiance Falloff:
            // 1. Incandescent white-hot center core spark
            float core = exp(-r * r * 38.0);
            // 2. Radiant molten golden corona
            float corona = exp(-r * 8.5);

            float energy = core * 1.30 + corona * 0.80;
            float alpha = clamp(energy * vA * 1.35, 0.0, 1.0);

            // Incandescent white-hot center blooming with warm liquid amber mantle
            vec3 finalColor = vC * (corona * 1.1 + 0.15) + vec3(1.0, 0.98, 0.95) * core * 1.6;

            gl_FragColor = vec4(finalColor, alpha);
          }
        `}),R=new n.sy(A,T),F=new Float32Array(1650),k=new Float32Array(550);for(let e=0;e<550;e++)F[3*e]=(Math.random()-.5)*16,F[3*e+1]=(Math.random()-.5)*10,F[3*e+2]=(Math.random()-.5)*6-2,k[e]=Math.random();let E=new n.ld;E.setAttribute("position",new n.f5(F,3)),E.setAttribute("aSeed",new n.f5(k,1));let H={uT:{value:0},uPix:{value:b},uMouse:D.uMouse,uHover:D.uHover,uDissolve:D.uDissolve},N=new n.Zg({uniforms:H,transparent:!0,depthWrite:!1,blending:n.tq,vertexShader:`
          attribute float aSeed;
          uniform float uT, uPix, uHover, uDissolve;
          uniform vec2 uMouse;
          varying float vAlpha;
          varying vec3 vColor;

          void main() {
            vec3 p = position;
            // Gentle ambient convection drift
            p.y += mod(uT * (0.04 + aSeed * 0.05) + aSeed * 10.0, 10.0) - 5.0;
            p.x += sin(uT * 0.4 + aSeed * 20.0) * 0.15;

            // Interactive cursor breeze through dust (planar drift, zero Z movement)
            vec2 dm = p.xy - uMouse;
            float dist = length(dm);
            float inf = (1.0 - smoothstep(0.0, 2.0, dist)) * uHover;
            p.xy += normalize(dm + vec2(1e-4, 1e-4)) * inf * 0.65;

            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            float bSize = (2.0 + aSeed * 4.2);
            gl_PointSize = (bSize + inf * 2.2) * uPix * (6.0 / max(1.0, -mv.z));
            gl_Position = projectionMatrix * mv;

            float pulse = sin(uT * (1.5 + aSeed * 2.0) + aSeed * 30.0) * 0.5 + 0.5;
            vAlpha = (0.2 + 0.32 * pulse + inf * 0.3) * uDissolve;

            // Warm golden-peach bokeh color
            vColor = mix(vec3(1.0, 0.52, 0.18), vec3(1.0, 0.82, 0.45), aSeed);
          }
        `,fragmentShader:`
          varying float vAlpha;
          varying vec3 vColor;

          void main() {
            vec2 coord = gl_PointCoord - vec2(0.5);
            float r = length(coord);
            if (r > 0.5) discard;
            float glow = exp(-r * r * 16.0);
            gl_FragColor = vec4(vColor, glow * vAlpha);
          }
        `}),I=new n.sy(E,N),W=new n.P6;W.add(R),W.add(I);let q=0,L=0,O=new n.wq(0,0),_=new n.wq(0,0);o=e=>{if(!p)return;let t=p.getBoundingClientRect(),o="touches"in e&&e.touches[0]?e.touches[0]:null,a=o?o.clientX:"clientX"in e?e.clientX:void 0,n=o?o.clientY:"clientY"in e?e.clientY:void 0;if(void 0!==a&&void 0!==n)if(a>=t.left&&a<=t.right&&n>=t.top-50&&n<=t.bottom+50){let e=(a-t.left)/t.width*2-1,o=-((n-t.top)/t.height*2-1),i=y*g.aspect;O.set(e*i/2,o*y/2),q=1}else q=0},d=()=>{q=0},window.addEventListener("pointermove",o,{passive:!0}),window.addEventListener("touchmove",o,{passive:!0}),window.addEventListener("pointerleave",d),window.addEventListener("touchend",d);let j=0,U=0,Z=1,V=1,B=0,G=0,K=!1,X=null,Y=()=>{K||(K=!0,X=performance.now())},J=()=>{K&&(K=!1,X=null,j=0,Z=1,B=0)};e&&(v=e.on("change",e=>{e>=.35?Y():e<=.15&&J()}),(e.get?e.get():0)>=.35&&Y()),u=new IntersectionObserver(t=>{for(let o of t)o.isIntersecting?Y():e||J()},{threshold:[.05,.25,.6]}),p&&u.observe(p);let Q=performance.now(),$=e=>{if(x=requestAnimationFrame($),document.hidden)return;let o=((e||performance.now())-Q)/1e3;D.uT.value=o,H.uT.value=o;let a=e||performance.now();if(K&&null!==X){let e=Math.min(1,Math.max(0,(a-X)/900));j=e*e*(3-2*e),Z=Math.max(0,1-1.5*e),B=Math.min(1,2*e)}U+=(j-U)*.25,V+=(Z-V)*.25,G+=(B-G)*.25,D.uP.value=U,D.uScatter.value=V,D.uDissolve.value=G,L+=(q-L)*.4,D.uHover.value=L,H.uHover.value=L,_.lerp(O,.48),D.uMouse.value.copy(_),R.rotation.set(0,0,0),I.rotation.y=.015*o,I.rotation.x=0,t.render(W,g)};return $(performance.now()),()=>{cancelAnimationFrame(x),c&&c.disconnect(),u&&u.disconnect(),v&&v(),o&&(window.removeEventListener("pointermove",o),window.removeEventListener("touchmove",o)),d&&(window.removeEventListener("pointerleave",d),window.removeEventListener("touchend",d)),A.dispose(),T.dispose(),E.dispose(),N.dispose(),t.dispose(),t.forceContextLoss(),h.parentNode&&h.parentNode.removeChild(h)}}return()=>{y=!0,m?m():(t.dispose(),t.forceContextLoss(),h.parentNode&&h.parentNode.removeChild(h))}},[e,l]),(0,t.jsx)("div",{ref:s,className:"absolute top-0 lg:top-[55px] inset-x-0 bottom-0 overflow-hidden select-none pointer-events-none z-0","aria-hidden":"true",children:(0,t.jsx)("div",{className:"absolute inset-0 pointer-events-none",style:{background:"radial-gradient(85% 70% at 50% 72%, rgba(255, 145, 30, 0.22), transparent 70%), radial-gradient(45% 45% at 50% 30%, rgba(255, 179, 71, 0.08), transparent 65%)"}})})}])},158558,function(e){e.n(e.i(53215))}]);