/* RisinuVFX — no dependencies, no third-party requests before a preview is opened. */
(()=>{
'use strict';
const d=document, root=d.documentElement, motion=matchMedia('(prefers-reduced-motion: reduce)');
root.classList.add('js');
const menu=d.querySelector('.menu'), nav=d.querySelector('#nav');
menu.hidden=false;
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
d.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
d.addEventListener('click',e=>{if(!e.target.closest('.nav'))closeMenu()});
matchMedia('(min-width: 581px)').addEventListener('change',closeMenu);
const reveals=[...d.querySelectorAll('.reveal')];
let revealObserver;
if('IntersectionObserver' in window && !motion.matches){
  revealObserver=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.remove('pending');revealObserver.unobserve(e.target)}}},{threshold:.08});
  for(const el of reveals){if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pending');revealObserver.observe(el)}}
}
// Keep content visible on direct deep links and when keyboard focus enters it.
d.addEventListener('focusin',e=>{const el=e.target.closest('.pending');if(el){el.classList.remove('pending');revealObserver?.unobserve(el)}});
motion.addEventListener('change',()=>{if(motion.matches){revealObserver?.disconnect();reveals.forEach(e=>e.classList.remove('pending'))}});
const art=d.querySelector('.hero-art'), tracks=d.querySelector('.tracks');
const resizeTrack=()=>tracks.style.setProperty('--track-width',`${tracks.clientWidth-2}px`);
resizeTrack();if('ResizeObserver' in window)new ResizeObserver(resizeTrack).observe(tracks);else addEventListener('resize',resizeTrack,{passive:true});
if('IntersectionObserver' in window)new IntersectionObserver(entries=>art.classList.toggle('is-visible',entries[0].isIntersecting),{threshold:.1}).observe(art);else art.classList.add('is-visible');
const progress=d.querySelector('.reading-progress');let ticking=false;
function updateProgress(){const max=root.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,scrollY/max)):0})`;ticking=false}
function requestProgress(){if(!ticking){ticking=true;requestAnimationFrame(updateProgress)}}
addEventListener('scroll',requestProgress,{passive:true});addEventListener('resize',requestProgress,{passive:true});requestProgress();
const links=[...nav.querySelectorAll('a')];
if('IntersectionObserver' in window){const sections=links.map(a=>d.querySelector(a.hash));const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){links.forEach(a=>{if(a.hash===`#${e.target.id}`)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}},{rootMargin:'-16% 0px -60% 0px'});sections.forEach(s=>observer.observe(s));new IntersectionObserver(entries=>{if(entries[0].isIntersecting)links.forEach(a=>a.removeAttribute('aria-current'))},{rootMargin:'-20% 0px -45% 0px'}).observe(d.querySelector('#home'))}
const filters=[...d.querySelectorAll('.filter')], cards=[...d.querySelectorAll('.work')], grid=d.querySelector('.works'), count=d.querySelector('#result-count');
filters.forEach(btn=>btn.addEventListener('click',()=>{const active=btn.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));let n=0;cards.forEach(card=>{const show=active==='all'||card.dataset.platform===active;card.hidden=!show;card.classList.remove('pending');revealObserver?.unobserve(card);if(show)n++});grid.classList.toggle('is-filtered',active!=='all');grid.dataset.active=active;count.textContent=`${String(n).padStart(2,'0')} ${n===1?'RELEASE':'RELEASES'}`;requestProgress()}));
const dialog=d.querySelector('#player'),slot=d.querySelector('#player-slot'),title=d.querySelector('#player-title'),original=d.querySelector('#original-post');let opener;
function openPreview(btn){if(!/^\d{19}$/.test(btn.dataset.video))return;if(typeof dialog.showModal!=='function'){window.open(btn.dataset.url,'_blank','noopener,noreferrer');return}opener=btn;title.textContent=btn.dataset.title;original.href=btn.dataset.url;const frame=d.createElement('iframe');frame.title=`${btn.dataset.title} — TikTok video player`;frame.allow='fullscreen; autoplay; encrypted-media; picture-in-picture';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';frame.src=`https://www.tiktok.com/player/v1/${btn.dataset.video}?autoplay=0&description=0&music_info=0&rel=0`;slot.replaceChildren(frame);dialog.showModal();d.body.classList.add('modal-open');dialog.querySelector('.close').focus()}
d.querySelectorAll('button.preview').forEach(btn=>btn.addEventListener('click',()=>openPreview(btn)));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener('close',()=>{slot.replaceChildren();d.body.classList.remove('modal-open');opener?.focus()});
})();
