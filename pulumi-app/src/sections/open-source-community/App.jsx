import React, {useEffect, useRef} from 'react';
import cards from './cards.json';
import mobileCards from './mobile-cards.json';

// The testimonial content stays separate from the carousel, so cards can be edited freely.
function Carousel({items, initial=0, delay=3000, label}) {
  const viewport=useRef(null), track=useRef(null), control=useRef({});
  useEffect(()=>{
    const state=control.current; let width=0,index=items.length+initial,timer,drag=null,hovered=false,moving=false;
    const paint=(duration=0)=>{track.current.style.transitionDuration=duration+'ms';track.current.style.transform=`translate3d(${-index*width}px,0,0)`};
    const resize=()=>{width=viewport.current.clientWidth/(innerWidth>=1024?3:innerWidth>=768?2:1);paint()};
    const schedule=(wait)=>{clearTimeout(timer);timer=setTimeout(()=>{if(hovered)return;index++;moving=true;paint(8000);timer=setTimeout(()=>{moving=false;if(index>=items.length*2){index-=items.length;paint()}if(!hovered)schedule(3000)},8000)},wait)};
    state.start=e=>{if(e.button!==0)return;const current=new DOMMatrixReadOnly(getComputedStyle(track.current).transform).m41;clearTimeout(timer);moving=false;track.current.style.transitionDuration='0ms';track.current.style.transform=`translate3d(${current}px,0,0)`;drag={x:e.clientX,current,target:index,moved:false};viewport.current.setPointerCapture(e.pointerId)};
    state.move=e=>{if(!drag)return;const dx=e.clientX-drag.x;drag.moved ||= Math.abs(dx)>4;track.current.style.transform=`translate3d(${drag.current+dx}px,0,0)`};
    state.end=e=>{if(!drag)return;let moved=drag.moved;const dx=e.clientX-drag.x;index=drag.target+(Math.abs(dx)>20?-Math.sign(dx)*Math.ceil(Math.abs(dx)/width):0);index=Math.max(0,Math.min(items.length*3-3,index));paint(300);timer=setTimeout(()=>{if(index>=items.length*2){index-=items.length;paint()}if(index<items.length){index+=items.length;paint()}},300);drag=null;state.preventClick=moved;if(!hovered)schedule(3000)};
    state.enter=()=>{hovered=true;if(!moving)clearTimeout(timer)};state.leave=()=>{hovered=false;if(!moving&&!drag)schedule(3000)};resize();schedule(delay);window.addEventListener('resize',resize);return()=>{clearTimeout(timer);window.removeEventListener('resize',resize)};
  },[items,initial,delay]);
  const repeated=[...items,...items,...items,...items];
  return <div ref={viewport} className="carousel-row" aria-label={label} onPointerEnter={e=>{if(e.pointerType==='mouse')control.current.enter()}} onPointerLeave={e=>{if(e.pointerType==='mouse')control.current.leave()}} onPointerDown={e=>control.current.start(e)} onPointerMove={e=>control.current.move(e)} onPointerUp={e=>control.current.end(e)} onPointerCancel={e=>control.current.end(e)} onClickCapture={e=>{if(control.current.preventClick){e.preventDefault();control.current.preventClick=false}}}>
    <div className="carousel-track" ref={track}>{repeated.map((card,i)=><div className="slide" key={i}><article className="social-card"><p>{card.text}</p><div className="author"><img src={'https://assets.21st.dev/42nd/studio/8323e20ff9a76ed459a076c1609b4f183eab2f2f64797c6bcf74694aa6fd9bd4/assets/'+card.img.split('/').pop()} alt={card.author} draggable="false"/><a href={card.href} target="_blank" rel="noopener noreferrer" onPointerDown={e=>e.stopPropagation()}>{card.author}</a></div></article></div>)}</div>
  </div>;
}
const top=cards.slice(0,4), bottom=cards.slice(4,8);
export default function App(){return <main className="section-frame"><section id="community"><header className="community-header"><h2>Open source. Built by engineers for engineers.</h2><p>Join the Pulumi community, and let’s build together.</p><div className="cta-wrap"><a className="slack-link" href="https://slack.pulumi.com/">Join us on Slack <svg viewBox="0 0 256 256" aria-hidden="true"><path d="M216.49 136.49l-72 72a12 12 0 0 1-17-17L179 140H40a12 12 0 0 1 0-24h139l-51.5-51.5a12 12 0 0 1 17-17l72 72a12 12 0 0 1-.01 16.99Z"/></svg></a></div></header><div className="carousel-rows mobile-rows"><Carousel items={mobileCards} label="Community testimonials"/></div><div className="carousel-rows desktop-rows"><Carousel items={top} label="Community testimonials"/><Carousel items={bottom} initial={1} delay={11000} label="More community testimonials"/></div></section></main>}
