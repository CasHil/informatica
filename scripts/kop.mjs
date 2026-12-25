// Casper's portfolio, in Dutch (cashil.dev reads ?lang=nl).
export const PORTFOLIO = 'https://cashil.dev/?lang=nl'
export const PRIVACY = 'https://cashil.dev/privacy?lang=nl'

export const MENU_DICHT = 'Menu'
export const MENU_OPEN = 'Sluiten'

export const MENU = `(()=>{const kop=document.currentScript.previousElementSibling
const knop=kop.querySelector('.menu-knop');const label=knop.querySelector('.menu-label')
const zet=(open)=>{kop.classList.toggle('open',open);knop.setAttribute('aria-expanded',String(open));label.textContent=open?'${MENU_OPEN}':'${MENU_DICHT}'}
kop.classList.add('kop-js')
knop.addEventListener('click',()=>zet(!kop.classList.contains('open')))
const namen=[...kop.querySelectorAll('.kop-nav a:has(.menu-naam)')]
const hier=()=>namen.find((a)=>a.hasAttribute('aria-current'));let start
const wijs=(deel)=>{for(const a of namen){a.toggleAttribute('data-getikt',a===deel&&a!==start);a.removeAttribute('aria-current')}deel?.setAttribute('aria-current','page')}
kop.querySelector('.kop-nav').addEventListener('click',(e)=>{const a=e.target.closest('a:has(.menu-naam)');if(!kop.classList.contains('open')||!a||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;start??=hier()??null;wijs(a)})
kop.addEventListener('focusout',(e)=>{if(e.relatedTarget&&!kop.contains(e.relatedTarget))zet(false)})
for(const wissel of ['pageswap','pagereveal'])addEventListener(wissel,(e)=>{if(kop.getBoundingClientRect().bottom<=0)e.viewTransition?.skipTransition()})
addEventListener('pageshow',()=>{zet(false);if(start!==undefined)wijs(start)})
addEventListener('keydown',(e)=>{if(e.key==='Escape'&&kop.classList.contains('open')){zet(false);knop.focus()}})
})()`

export const KOP = `<header class="kop"><a class="merk" href="/">Informatica<span class="merk-sub">havo en vwo</span></a><button class="menu-knop" type="button" aria-expanded="false" aria-controls="kop-nav"><span class="menu-label">${MENU_DICHT}</span><span class="menu-icoon" aria-hidden="true"><span></span><span></span></span></button><nav class="kop-nav" id="kop-nav" aria-label="Site"><a data-kop href="/"><span class="menu-naam">Lessen</span></a><a data-kop href="/visualisaties/"><span class="menu-naam">Zelf proberen</span></a><a data-kop href="/lesmodel/"><span class="menu-naam">Lesmodel</span></a><a class="kop-breed" href="${PORTFOLIO}" hreflang="nl">Portfolio<span class="extern" aria-hidden="true">↗</span></a></nav></header>
<script>${MENU}</script>`

export const kopDeel = (pad) => ['/visualisaties/', '/lesmodel/'].find((d) => pad.startsWith(d)) ?? (pad === '/' || pad.startsWith('/les/') || pad.startsWith('/domein/') ? '/' : '')
