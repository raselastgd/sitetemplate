// A small, editable SVG timeline. Times are seconds from the start of a cycle.
export function animateHero(root){
 const svg=root.querySelector('svg'), all=s=>[...svg.querySelectorAll(s)], one=s=>svg.querySelector(s);
 const attr=(e,a)=>{if(e)for(const[k,v]of Object.entries(a))e.setAttribute(k,v)}, opacity=(e,n)=>{if(e)e.style.opacity=n}, show=(s,n)=>all(s).forEach(e=>opacity(e,n));
 const clamp=n=>Math.max(0,Math.min(1,n)), progress=(t,a,d)=>clamp((t-a)/d), ease=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;
 const tiles=all('[data-tile]'), logos=tiles.map(e=>e.querySelector('[data-tile-logo]')), glyph=one('[data-glyph-f]');
 const staticGlyph=one('[data-glyph-static]');if(staticGlyph)staticGlyph.remove();
 const panelLang=one('[data-panel-lang]'); let langIcon=null;
 let selected=0,language='typescript',cycle=-1,raf,start=performance.now(),elapsed=0,last=start;
 const weighted=arr=>{let r=Math.random()*arr.reduce((a,b)=>a+b,0);return arr.findIndex(n=>(r-=n)<0)};
 const langs=['typescript','python','go','csharp','java','hcl','yaml'];
 function reset(){logos.forEach((l,i)=>{if(l)tiles[i].append(l)});selected=weighted([66,15,8,3.5,3.5,4]);language=langs[weighted([40,30,10,10,1,7,2])];logos[selected]&&glyph.append(logos[selected]);if(langIcon)langIcon.remove();langIcon=one(`[data-lang-logo][data-language="${language}"]`).cloneNode(true);panelLang.append(langIcon);}
 let inView=true;const observer=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting},{threshold:.05});observer.observe(root);
 const originalLogoBoxes=logos.map(e=>e.getBBox());
 const rectTween=(s,from,to,k)=>{all(s).forEach(e=>attr(e,Object.fromEntries(Object.keys(to).map(n=>[n,(from[n]??16)+(to[n]-(from[n]??16))*k]))))};
 function frame(now){let dt=Math.min(now-last,80);last=now;if(!document.hidden&&inView)elapsed+=dt;let t=elapsed/1000%29.5,c=Math.floor(elapsed/29500);if(c!==cycle){cycle=c;reset()}
 const fade=1-progress(t,28.9,.6);root.style.opacity=fade;
 const morph=ease(progress(t,3.65,.7)),closing=ease(progress(t,10.1,.8)),termClosing=ease(progress(t,16.3,.8));
 tiles.forEach((e,i)=>{opacity(e,progress(t,[.12,0,.18,.24,.06,.3][i],.35)*(1-progress(t,3.5,.35)));e.setAttribute('transform',`translate(${originalLogoBoxes[i].x+originalLogoBoxes[i].width/2} ${originalLogoBoxes[i].y+originalLogoBoxes[i].height/2}) scale(${.9+.1*progress(t,0,.35)}) translate(${-originalLogoBoxes[i].x-originalLogoBoxes[i].width/2} ${-originalLogoBoxes[i].y-originalLogoBoxes[i].height/2})`)});
 logos.forEach((l,i)=>{if(l)l.querySelectorAll('path').forEach(p=>p.setAttribute('fill',t>2&&i!==selected?'#9077F3':'#5A30C5'))});
 // Selected logo starts in its tile, then rises above the editor and diagram.
 let b=originalLogoBoxes[selected],gx=371.5-b.x-b.width/2,gy=136.89-b.y-b.height;
 opacity(one('[data-glyph]'),1);attr(one('[data-glyph]'),{transform:`translate(${gx*morph} ${(gy*morph-30*ease(progress(t,11.11,.35))-40*ease(progress(t,17.25,.5))) - (1-Math.cos(t*Math.PI/1.5))})`});
 opacity(logos[selected],progress(t,0,.35));
 const prompt=one('[data-prompt]');opacity(prompt,progress(t,.5,.3)*(1-progress(t,3.5,.4)));
 attr(one('[data-prompt-clip]'),{width:307.86*progress(t,.75,1.04)});one('[data-prompt-text]').style.visibility='visible';attr(one('[data-prompt-caret]'),{x:214+307.86*progress(t,.75,1.04)});opacity(one('[data-prompt-caret]'),t<1.8?1:Math.floor(t/.45)%2);
 all('[data-lang-short]').forEach((e,i)=>e.textContent=['TS','PY','GO','C#','JAVA','HCL','YAML'][i]);
 show('[data-lang-row]',progress(t,.45,.4)*(1-progress(t,3.65,.25)));all('[data-lang-short]').forEach((e,i)=>{attr(e,{x:225+i*45.2});opacity(e,1);e.setAttribute('fill',t>2.45&&langs[i]!==language?'#9077F3':'#5A30C5')});show('[data-lang-full],[data-lang-icons]',0);
 const li=langs.indexOf(language),expanded=progress(t,2.45,.4),full=['TYPESCRIPT','PYTHON','GO','C#','JAVA','HCL','YAML'][li];
 const lengths=langs.map((l,i)=>(i===li?full.length+2:all('[data-lang-short]')[i].textContent.length)*6.7),total=lengths.reduce((a,b)=>a+b,0)+18.6*6;
 let cursor=203+Math.max(10,(338-total)/2),chosenX=0;
 all('[data-lang-short]').forEach((e,i)=>{const x=cursor; if(i===li){chosenX=x;e.textContent=expanded>.5?full:['TS','PY','GO','C#','JAVA','HCL','YAML'][i]}else e.textContent=['TS','PY','GO','C#','JAVA','HCL','YAML'][i];attr(e,{x:(225+i*45.2)*(1-expanded)+(x+(i===li?14:0))*expanded});cursor+=lengths[i]+18.6});
 attr(one('[data-lang-ring]'),{x:chosenX-10,width:lengths[li]+20});show('[data-lang-ring]',expanded);
 opacity(panelLang,progress(t,2.55,.25)*(1-progress(t,10.1,.3)));if(langIcon){langIcon.querySelectorAll('path').forEach(e=>e.setAttribute('fill',t>3.8?'#DEDBFF':'#5A30C5'));const lb=langIcon.getBBox(),p=ease(progress(t,3.65,.7)),k=(7+8*p)/Math.max(lb.width,lb.height),x=(chosenX+3.5)*(1-p)+615.5*p,y=426*(1-p)+172.5*p;attr(langIcon,{transform:`translate(${x} ${y}) scale(${k}) translate(${-lb.x-lb.width/2} ${-lb.y-lb.height/2})`})}
 
 const tile=tiles[selected].querySelector('rect').getBBox();
 let panel={x:112,y:157,width:520,height:257,rx:16};
 rectTween('[data-a-fill],[data-a-stroke]',tile,panel,morph);
 if(t<3.65)attr(one('[data-a-stroke]'),{x:tile.x+.5,y:tile.y+.5,width:tile.width-1,height:tile.height-1,rx:15.5});
 if(closing>0)attr(one('[data-a-fill]'),{y:Math.min(157+330*closing,414),height:Math.max(0,257-330*closing)});attr(one('#hal-clip-editor [data-panel-window]'),{y:Math.min(157+330*closing,414),height:Math.max(0,257-330*closing)});show('[data-a-fill]',progress(t,3.5,.1));attr(one('[data-a-fill]'),{fill:'#231F33','fill-opacity':1});show('[data-a-stroke]',progress(t,1.95,.35)*(1-progress(t,6.3,.25)));
 attr(one('[data-a-outer]'),{x:104.5,y:149.5+330*closing,width:535,height:(272+38*ease(progress(t,6.35,.45)))*(1-closing)+42*closing,rx:21});if(t<3.65)attr(one('[data-a-outer]'),{x:tile.x-6,y:tile.y-6,width:tile.width+12.8,height:tile.height+12.8,rx:19.5});show('[data-a-outer]',progress(t,2.1,.3));
 show('[data-editor-clip]',t>=4.4?1-closing:0);show('[data-editor-lang]',0);show(`[data-editor-lang="${language}"]`,1);
 const lines=all(`[data-editor-lang="${language}"] [data-code-line]`), clips=all(`[data-lc="${language}"]`),typed=progress(t,4.45,1.5)*lines.length;
 lines.forEach((e,i)=>{e.style.visibility=typed>i?'visible':'hidden';attr(clips[i],{width:(typed>=i+1?Number(e.dataset.chars):Math.floor(clamp(typed-i)*Number(e.dataset.chars)/6)*6)*7.44141+2})});
 show('[data-caret]',t>=4.44&&t<6.3?Math.floor(t/.45)%2:0);let ln=Math.min(lines.length-1,Math.floor(typed));if(clips[ln])attr(one('[data-caret]'),{x:122+(Number(clips[ln].getAttribute('width'))||0),y:clips[ln].getAttribute('y')});
 show('[data-ci-row]',progress(t,6.75,.35));show('[data-badge-tests]',progress(t,9.35,.4));attr(one('[data-ci-row]'),{transform:`translate(0 ${-62*(1-closing)})`});attr(one('[data-badge-tests]'),{transform:`translate(0 ${-62*(1-closing)})`});
 show('[data-ci-pr]',t<9?1:0);show('[data-ci-merge]',t>=9?1:0);all('[data-ci-spin]').forEach((e,i)=>opacity(e,t>=6.9&&t<7.5+.35*i?1:0));all('[data-ci-check]').forEach((e,i)=>opacity(e,progress(t,7.55+.35*i,.35)));
 const terminalVisible=progress(t,10.95,.7); const ty=Math.min(157+272*termClosing,414),th=Math.max(0,257-272*termClosing);attr(one('#hal-clip-term [data-panel-window]'),{y:ty,height:th});attr(one('[data-b-fill]'),{y:ty,height:th});attr(one('[data-b-stroke]'),{y:ty+.5,height:Math.max(0,th-1)});
 show('[data-b-fill],[data-b-stroke],[data-term-clip]',terminalVisible);show('[data-b-outer]',progress(t,10.95,.7));attr(one('[data-b-outer]'),{x:104.5,y:149.5+272*termClosing,width:535,height:319*(1-termClosing)+42*termClosing,rx:21});show('[data-tab]',terminalVisible*(1-termClosing));attr(one('[data-tab]'),{transform:'translate(0 0)'});
 all('[data-term-line]').forEach((e,i)=>opacity(e,progress(t,11.5+i*.028,.04)));attr(one('[data-term-scroll]'),{transform:`translate(0 ${-898*ease(progress(t,13.3,1.7))})`});
 show('[data-policy-row]',progress(t,11.95,.3));show('[data-badge-policy]',progress(t,15.4,.4));all('[data-pol-file]').forEach((e,i)=>attr(e,{fill:t>12.95+i*.45?'#21C45D':'#1F1B21'}));all('[data-pol-check]').forEach((e,i)=>attr(e,{fill:t>12.95+i*.45?'#1C7D41':'#F49709'}));
 const plate=progress(t,17.2,.6);show('[data-diagram]',plate);show('[data-plate]',plate);show('[data-plate-detail]',progress(t,17.35,.4));opacity(one('[data-plate-fill]'),.775+.225*Math.cos(t*Math.PI/2));
 all('[data-cube]').forEach((e,i)=>{const p=ease(progress(t,17.8+.15*Number(e.dataset.order),.65));opacity(e,p);attr(e,{transform:`translate(0 ${-2*(1-Math.cos(t*Math.PI/(2.4+i*.2)+i))})`});attr(e.querySelector('[data-cube-top]'),{transform:`translate(0 ${84.752*(1-p)})`});e.querySelectorAll('[data-cube-edge]').forEach(edge=>{const bb=edge.getBBox();attr(edge,{transform:`translate(0 ${bb.y+bb.height}) scale(1 ${Math.max(.001,p)}) translate(0 ${-bb.y-bb.height})`})});opacity(e.querySelector('[data-cube-label]'),p)});
 raf=requestAnimationFrame(frame);
 }
 raf=requestAnimationFrame(frame);return()=>{cancelAnimationFrame(raf);observer.disconnect()};
}
