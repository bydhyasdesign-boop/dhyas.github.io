/* Dhyas | V18 — Gatinho Cometa / Impacto de Fofura V3
 * Componente único, sem dependências. Não acessa Supabase, cupons ou dados.
 * A barra nativa só é ocultada depois de uma inicialização bem-sucedida.
 */
(()=>{
'use strict';
if(window.__dhyasCometaV18)return;
window.__dhyasCometaV18=true;
const SHADOW="<style>\n:host{all:initial;position:fixed;right:0;top:0;bottom:0;width:48px;display:block;z-index:58;pointer-events:none;font-family:system-ui,sans-serif;color:#85002f;contain:style}\n:host([hidden]){display:none!important}\n*,*::before,*::after{box-sizing:border-box}\n.rail{position:absolute;top:38px;bottom:38px;left:50%;width:22px;transform:translateX(-50%);cursor:pointer;pointer-events:auto;touch-action:none}\n.rail::before{content:\"\";position:absolute;top:0;bottom:0;left:10px;width:2px;background:#F7B3CC;border-radius:3px}\n.progress{pointer-events:none;position:absolute;top:0;left:10px;width:2px;background:#EA407F;border-radius:3px;height:0}\n.pet{position:absolute;display:block;top:0;left:50%;width:44px!important;height:44px!important;min-width:44px!important;max-width:44px!important;min-height:44px!important;max-height:44px!important;aspect-ratio:1/1;transform:translate(-50%,-50%);margin:0;padding:0;border:0;background:transparent;overflow:visible;cursor:grab;pointer-events:auto;touch-action:none}\n.pet:focus-visible{outline:2px solid #4D1F95;outline-offset:1px;border-radius:50%}.pet:active{cursor:grabbing}\n.pet svg{display:block;width:44px!important;height:44px!important;aspect-ratio:1/1;overflow:visible;filter:drop-shadow(0 3px 4px #EA407F30)}\n.idle-flame,.trail,.face,.ears,.orb,.sparkle{transition:opacity .32s,transform .35s,fill .3s;transform-box:view-box;transform-origin:50% 50%}\n.idle-flame{opacity:1;transform:rotate(-22deg)}.sparkle{opacity:1}.trail{opacity:0}.ears{opacity:1;transform:scale(.88);fill:#EA407F}.orb{fill:#EA407F}.face{opacity:0;transform:scale(.75)}\n.moving .idle-flame,.moving .sparkle{opacity:0;transform:scale(.65)}.moving .trail{opacity:1}.moving .ears{opacity:1;transform:scale(1);fill:#F9C6D9}.moving .orb{fill:#F9C6D9}.moving .face{opacity:1;transform:scale(1)}.down .trail{transform:rotate(180deg)}\n.burst{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:1}.particle{position:absolute;left:var(--x);top:var(--y);font-size:var(--size);color:var(--color);line-height:1;filter:drop-shadow(0 1px 2px white);animation:scatter var(--time) cubic-bezier(.16,.65,.3,1) forwards;opacity:0}\n@keyframes scatter{0%{opacity:0;transform:translate(-50%,-50%) scale(.1)}12%{opacity:1}60%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) rotate(var(--spin)) scale(.3)}}\n.pet.impact svg{animation:soft-land .55s cubic-bezier(.23,.8,.35,1)}\n/* O impacto é animado, mas o desenho permanece circular e proporcional. */\n@keyframes soft-land{0%,100%{transform:scale(1)}28%{transform:scale(1.12)}60%{transform:scale(.95)}}\n@media print{ :host{display:none!important} }\n</style><div class=\"rail\"><div class=\"progress\" aria-hidden=\"true\"></div><div class=\"pet\" role=\"scrollbar\" tabindex=\"-1\" aria-label=\"Gatinho Cometa — rolagem da página\" aria-orientation=\"vertical\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"0\"><svg viewBox=\"0 0 100 100\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\">\n<defs><linearGradient id=\"dhyas-tail\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#F28CB2\"/><stop offset=\"1\" stop-color=\"#F28CB2\" stop-opacity=\"0\"/></linearGradient></defs>\n<g class=\"idle-flame\" fill=\"#EA407F\">\n<path d=\"M27 64 Q14 44 34 26 L72 -12 L61 16 L88 -15 L77 24 L100 2 L81 45 Q73 65 57 71Z\"/>\n<path d=\"M31 49 Q27 39 44 23 L69 -3 L53 29 L92 0 L69 38 Q67 54 53 60Z\" fill=\"#FDECF2\"/>\n<path d=\"M36 47 L67 15 L57 39 L81 20 L61 53Z\" fill=\"#F079A5\"/>\n<path d=\"M81 -8 l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2z M92 36 l2 4 4 2 -4 2 -2 4 -2-4 -4-2 4-2z\" fill=\"#C989BB\"/>\n</g>\n<g class=\"trail\"><path d=\"M25 48 Q18 70 36 99 L46 88 L50 137 L59 88 L67 105 Q82 74 74 48Z\" fill=\"url(#dhyas-tail)\"/><path d=\"M15 100 l3 6 6 3 -6 3 -3 6 -3-6 -6-3 6-3z M84 88 l2 4 4 2 -4 2 -2 4 -2-4 -4-2 4-2z\" fill=\"#F5A0BF\"/><circle cx=\"38\" cy=\"127\" r=\"2\" fill=\"#F5A0BF\"/></g>\n<circle cx=\"50\" cy=\"50\" r=\"29\" class=\"orb\"/>\n<g class=\"ears\"><path d=\"M25 35 L22 13 Q23 8 28 12 L43 24 M58 24 L75 11 Q79 8 80 14 L77 35\"/></g>\n<g class=\"face\" fill=\"#242124\"><path d=\"M25 17 L36 25 L26 29Z M74 17 L64 25 L75 29Z\" fill=\"#F28CB2\"/><ellipse cx=\"38\" cy=\"47\" rx=\"5\" ry=\"7\"/><ellipse cx=\"62\" cy=\"47\" rx=\"5\" ry=\"7\"/><circle cx=\"36.5\" cy=\"44.5\" r=\"1.6\" fill=\"#fff\"/><circle cx=\"60.5\" cy=\"44.5\" r=\"1.6\" fill=\"#fff\"/><ellipse cx=\"29\" cy=\"58\" rx=\"6\" ry=\"4\" fill=\"#F5A0BF\"/><ellipse cx=\"71\" cy=\"58\" rx=\"6\" ry=\"4\" fill=\"#F5A0BF\"/><path d=\"M46 56 Q50 60 54 56 M50 59 Q46 65 42 61 M50 59 Q54 65 58 61\" fill=\"none\" stroke=\"#242124\" stroke-width=\"2\" stroke-linecap=\"round\"/></g>\n<g class=\"sparkle\" fill=\"#FDECF2\"><path d=\"M40 39 l2.2 5 5 2.2 -5 2.2 -2.2 5 -2.2-5 -5-2.2 5-2.2z M61 56 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5-4 -4-1.5 4-1.5z\"/><circle cx=\"58\" cy=\"39\" r=\"2\"/><circle cx=\"39\" cy=\"61\" r=\"1.5\"/></g>\n</svg></div></div><div class=\"burst\" aria-hidden=\"true\"></div>";
const GLOBAL="\nhtml.dhyas-cometa-active{scrollbar-width:none!important;padding-inline-end:48px!important;box-sizing:border-box!important}\nhtml.dhyas-cometa-active::-webkit-scrollbar{display:none!important}\nhtml.dhyas-cometa-active #accessTab{right:48px!important}\nhtml.dhyas-cometa-active #dh-wa-camaleao{right:56px!important}\nhtml.dhyas-cometa-active #access{right:48px!important}\n@media print{html.dhyas-cometa-active{padding-inline-end:0!important;scrollbar-width:auto!important}}\n@media(max-width:999px),(max-height:359px),(hover:none),(pointer:coarse),(prefers-reduced-motion:reduce),(forced-colors:active){html.dhyas-cometa-active{padding-inline-end:0!important;scrollbar-width:auto!important}html.dhyas-cometa-active::-webkit-scrollbar{display:revert!important}dhyas-cometa-scroll{display:none!important}}\n";
function init(){
 const root=document.documentElement,body=document.body;
 if(!body||!window.matchMedia||!Element.prototype.attachShadow)return;
 const eligible=matchMedia('(min-width: 1000px) and (min-height: 360px) and (hover: hover) and (pointer: fine)'),reduced=matchMedia('(prefers-reduced-motion: reduce)'),forced=matchMedia('(forced-colors: active)');
 let host,style,pet,rail,progress,layer,active=false,dead=false,landed=false,last=0,idleTimer=0,impactTimer=0,frame=0,drag=null,observer;
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const scrolling=()=>document.scrollingElement||root;
 const max=()=>Math.max(0,scrolling().scrollHeight-scrolling().clientHeight);
 const pos=()=>clamp(scrolling().scrollTop,0,max());
 function disable(){
  active=false;root.classList.remove('dhyas-cometa-active');
  if(host)host.hidden=true;
  if(pet){pet.tabIndex=-1;pet.classList.remove('moving','impact')}
  clearTimeout(idleTimer);clearTimeout(impactTimer);if(layer)layer.replaceChildren();drag=null;
 }
 function fail(err){dead=true;disable();if(observer)observer.disconnect();if(host)host.remove();if(style)style.remove();console.warn('[Dhyas Cometa] Barra nativa preservada.',err);}
 function guard(fn){return (...args)=>{if(dead)return;try{return fn(...args)}catch(e){fail(e)}}}
 function jump(v){window.scrollTo({top:clamp(v,0,max()),behavior:'instant'})}
 function burst(){
  if(!active||reduced.matches)return;pet.classList.remove('impact');void pet.offsetWidth;pet.classList.add('impact');
  clearTimeout(impactTimer);impactTimer=setTimeout(()=>pet.classList.remove('impact'),600);layer.replaceChildren();
  const r=pet.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,colors=['#EA407F','#EA407F','#C989BB','#F28CB2','#FE862D','#73CB8F','#4D1F95'];
  for(let i=0;i<28;i++){const p=document.createElement('span');p.className='particle';p.textContent=i%3===0?'♥':i%3===1?'✦':'✧';
   const angle=Math.PI+((i+.5)/28)*Math.PI,radius=42+Math.random()*112;
   p.style.cssText='--x:'+x+'px;--y:'+y+'px;--dx:'+(Math.cos(angle)*radius-28)+'px;--dy:'+Math.sin(angle)*radius+'px;--size:'+(10+Math.random()*14)+'px;--color:'+colors[i%colors.length]+';--spin:'+((Math.random()-.5)*150)+'deg;--time:'+(700+Math.random()*650)+'ms';
   p.addEventListener('animationend',()=>p.remove(),{once:true});layer.append(p);
  }
 }
 function update(movement=false){
  if(!active)return;const m=max(),y=pos(),ratio=m?y/m:0;
  pet.style.top=ratio*rail.clientHeight+'px';progress.style.height=ratio*100+'%';pet.setAttribute('aria-valuenow',String(Math.round(ratio*100)));pet.setAttribute('aria-valuetext',Math.round(ratio*100)+'% da página');
  if(ratio<.985)landed=false;
  if(movement&&Math.abs(y-last)>.1){const down=y>last;pet.classList.toggle('down',down);pet.classList.add('moving');clearTimeout(idleTimer);idleTimer=setTimeout(()=>pet.classList.remove('moving'),5000);
   if(down&&ratio>=.999&&!landed){landed=true;burst()}last=y;
  }else if(!movement){last=y}
 }
 function refresh(){
  const want=eligible.matches&&!reduced.matches&&!forced.matches&&!root.classList.contains('reduced')&&!root.classList.contains('focus-mode')&&max()>2;
  if(!want){if(active)disable();return;}
  if(!active){host.hidden=false;if(rail.clientHeight<=0){host.hidden=true;return}
    active=true;pet.tabIndex=0;last=pos();landed=pos()>=max()-.5;root.classList.add('dhyas-cometa-active');}
  update(false);
 }
 try{
  // Neutraliza somente o CSS compartilhado legado, incluindo cópias em cache.
  for(const link of document.querySelectorAll('link[rel~="stylesheet"][href]')){if(/(?:^|\/)dhyas-scrollbars\.css(?:[?#]|$)/i.test(link.getAttribute('href')))link.disabled=true;}
  host=document.createElement('dhyas-cometa-scroll');host.hidden=true;
  const shadow=host.attachShadow({mode:'open'});
  shadow.innerHTML=SHADOW;
  rail=shadow.querySelector('.rail');pet=shadow.querySelector('.pet');progress=shadow.querySelector('.progress');layer=shadow.querySelector('.burst');
  if(!body.id)body.id='dhyas-cometa-page';pet.setAttribute('aria-controls',body.id);
  style=document.createElement('style');style.id='dhyas-cometa-global-style';style.textContent=GLOBAL;
  document.head.append(style);body.append(host);
  const onScroll=guard(()=>{if(active&&!frame){frame=requestAnimationFrame(guard(()=>{frame=0;update(true)}))}});
  const onRefresh=guard(refresh);
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onRefresh,{passive:true});window.addEventListener('pageshow',onRefresh);window.addEventListener('load',onRefresh,{once:true});
  for(const q of [eligible,reduced,forced]){if(q.addEventListener)q.addEventListener('change',onRefresh);else if(q.addListener)q.addListener(onRefresh)}
  if('ResizeObserver' in window){observer=new ResizeObserver(onRefresh);observer.observe(body)}
  if('MutationObserver' in window)new MutationObserver(onRefresh).observe(root,{attributes:true,attributeFilter:['class']});
  pet.addEventListener('pointerdown',guard(e=>{if(!active||e.button!==0)return;e.preventDefault();e.stopPropagation();pet.focus({preventScroll:true});drag={id:e.pointerId,y:e.clientY,scroll:pos()};pet.setPointerCapture(e.pointerId)}));
  pet.addEventListener('pointermove',guard(e=>{if(drag&&e.pointerId===drag.id&&rail.clientHeight>0)jump(drag.scroll+(e.clientY-drag.y)*max()/rail.clientHeight)}));
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])pet.addEventListener(ev,()=>drag=null);
  rail.addEventListener('pointerdown',guard(e=>{if(!active||e.button!==0||pet.contains(e.target))return;e.preventDefault();const r=rail.getBoundingClientRect();jump((e.clientY-r.top)/Math.max(1,r.height)*max())}));
  pet.addEventListener('keydown',guard(e=>{const keys={ArrowDown:60,ArrowUp:-60,PageDown:innerHeight*.85,PageUp:-innerHeight*.85};if(e.key==='Home'||e.key==='End'){e.preventDefault();jump(e.key==='End'?max():0)}else if(Object.prototype.hasOwnProperty.call(keys,e.key)){e.preventDefault();jump(pos()+keys[e.key])}}));
  refresh();
 }catch(e){fail(e)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
