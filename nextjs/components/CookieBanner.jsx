'use client';
import {useEffect} from 'react';
export default function CookieBanner(){useEffect(()=>{(()=>{
let choice='';try{choice=(document.cookie.match(/(?:^|;\s*)epochwoven_privacy=(essential|media)(?:;|$)/)||[])[1]||''}catch{}
const banner=document.getElementById('cookie-banner');
function apply(){
 document.querySelectorAll('[data-external-video]').forEach(box=>{
 const allowed=choice==='media';const gate=box.querySelector('.media-gate');const existing=box.querySelector('iframe,video');
 if(gate)gate.hidden=allowed;
 if(!allowed){if(existing)existing.remove();return}
 if(existing)return;
 const url=box.dataset.externalVideo;
 try{const u=new URL(url);if(!['https:','http:'].includes(u.protocol))return;
 if(box.dataset.videoType==='youtube'&&u.hostname==='www.youtube-nocookie.com'){const e=document.createElement('iframe');e.src=u.href;e.title='YouTube video';e.loading='lazy';e.allow='encrypted-media; picture-in-picture; fullscreen';e.allowFullscreen=true;e.referrerPolicy='strict-origin-when-cross-origin';box.append(e)}
 else if(box.dataset.videoType==='direct'){const e=document.createElement('video');e.src=u.href;e.controls=true;e.preload='none';e.playsInline=true;box.append(e)}
 }catch{}
 });
 if(banner)banner.hidden=!!choice;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-cookie-choice],[data-cookie-settings]');if(!b)return;
 if(b.hasAttribute('data-cookie-settings')){if(banner){banner.hidden=false;banner.querySelector('button')?.focus()}return}
 choice=b.dataset.cookieChoice;if(choice!=='essential'&&choice!=='media')return;
 try{document.cookie='epochwoven_privacy='+choice+'; Max-Age=15552000; Path=/; SameSite=Lax; Secure'}catch{}
 apply();
});
apply();
})();},[]);return <aside id="cookie-banner" className="cookie-banner" aria-label="Cookie preferences" hidden><div className="cookie-copy"><span className="eyebrow">Your privacy</span><h2>Cookies &amp; privacy</h2><p>We use a necessary cookie to remember your choice and cookieless Cloudflare analytics on the live site. Optional external videos may use their own cookies. <a href="/privacy/">Privacy policy</a>.</p></div><div className="cookie-actions"><button type="button" className="cookie-choice" data-cookie-choice="essential">Essential only</button><button type="button" className="cookie-choice cookie-accept" data-cookie-choice="media">Allow external media</button></div></aside>}
