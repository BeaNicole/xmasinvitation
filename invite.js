(()=>{
const GIF='/cards/invitation-intro.gif',POSTER='/cards/invitation.webp',FRONT='/cards/golden-fawn.webp';
const REVEAL=2000; // intro vanishes by itself 2s after it starts, then fades slowly into the card
const $=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
// Preload the invitation: the WebGL card paints it onto the inside page (see patched chunk)
if(!window.__invImg){const i=new Image();window.__invP=new Promise(r=>{i.onload=i.onerror=()=>r()});i.src=POSTER;window.__invImg=i}
document.documentElement.classList.add('inv-wait');
let blob=null,timers=[];
const load=()=>blob||(blob=fetch(GIF).then(r=>r.blob()).catch(()=>null));
const later=(f,ms)=>timers.push(setTimeout(f,ms));

const ov=$('div','inv-ov','<img class="inv-gif" alt="" draggable="false">');
ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Christmas party invitation intro');
const gif=ov.querySelector('.inv-gif');
let state='wait';
function reveal(){if(state==='out')return;state='out';timers.forEach(clearTimeout);document.documentElement.classList.remove('inv-wait');ov.classList.add('out');setTimeout(()=>{gif.removeAttribute('src');ov.remove()},2600)}
async function start(){
  if(state!=='wait')return;state='go';
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){later(reveal,400);return}
  const b=await load();const u=b?URL.createObjectURL(b):GIF+'?t='+Date.now();
  gif.onerror=()=>{gif.onerror=null;gif.src=GIF};
  gif.src=u;await gif.decode().catch(()=>{});
  if(state!=='go')return;
  gif.style.opacity=1;later(reveal,REVEAL);
}
ov.addEventListener('click',reveal); // tap during the intro to skip
window.addEventListener('keydown',e=>{if(state==='out')return;if(e.key===' '||e.key==='Enter'||e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();reveal()}},true);

// No-WebGL fallback
const webglOK=()=>{try{const c=document.createElement('canvas');const g=c.getContext('webgl2')||c.getContext('webgl');if(!g)return false;const x=g.getExtension('WEBGL_lose_context');x&&x.loseContext();return true}catch(e){return false}};
function fallback(){
  if(document.querySelector('.fb'))return;
  document.documentElement.classList.add('fb-on');
  const fb=$('div','fb','<div class="fb-card"><div class="fb-right"><img class="fb-poster" alt="You\'re invited to the Christmas Party 2026, Dec 19, 2PM to 7PM, Ysabelle Bldg., Belfast Ave." src="'+POSTER+'"></div>'+
    '<div class="fb-cover"><div class="fb-face"><img alt="Sweet Dreams, a painted Christmas card of a sleeping fawn" src="'+FRONT+'"><i class="fb-g fb-sun"></i><i class="fb-g fb-lamp"></i></div><div class="fb-face fb-back"></div></div></div><p class="fb-hint">Tap the card to open</p>');
  document.body.append(fb);
  const face=fb.querySelector('.fb-face');for(let k=0;k<12;k++){const f=$('i','fb-g fb-fly');f.style.cssText='left:'+(29+Math.random()*57)+'%;top:'+(47+Math.random()*27)+'%;--x:'+((Math.random()-.5)*.1).toFixed(3)+';--y:'+((Math.random()-.7)*.1).toFixed(3)+';--d:'+(4+Math.random()*4).toFixed(1)+'s;--s:-'+(Math.random()*6).toFixed(1)+'s';face.append(f)}
  const card=fb.querySelector('.fb-card');
  card.addEventListener('click',()=>{const o=card.classList.toggle('open');fb.classList.toggle('is-open',o)});
}
const boot=()=>{document.body.append(ov);start();
  if(!webglOK())fallback();else setTimeout(()=>{if(document.querySelector('.fc-fail'))fallback()},2500)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
