// The site header: the name on the left and the site navigation on the right. On a phone
// (up to 639px) the navigation folds into a Menu button that opens it as a panel under the
// header (Casper, 20 December 2026: the same phone menu on blog.cashil.dev, cashil.dev and
// here). Without JavaScript the button stays hidden and the links stay visible as a row.
// site.mjs marks the current part (aria-current) through the data-kop links.

// Casper's portfolio, in Dutch (cashil.dev reads ?lang=nl).
export const PORTFOLIO = 'https://cashil.dev/?lang=nl'

export const MENU_DICHT = 'Menu'
export const MENU_OPEN = 'Sluiten'

// Runs right after the header, before the page is painted, so the closed menu never flashes
// open. Escape closes it and puts focus back on the button; following a link closes it too.
export const MENU = `(()=>{const kop=document.currentScript.previousElementSibling
const knop=kop.querySelector('.menu-knop');const label=knop.querySelector('.menu-label')
const zet=(open)=>{kop.classList.toggle('open',open);knop.setAttribute('aria-expanded',String(open));label.textContent=open?'${MENU_OPEN}':'${MENU_DICHT}'}
kop.classList.add('kop-js')
knop.addEventListener('click',()=>zet(!kop.classList.contains('open')))
kop.querySelector('.kop-nav').addEventListener('click',(e)=>{if(e.target.closest('a'))zet(false)})
addEventListener('keydown',(e)=>{if(e.key==='Escape'&&kop.classList.contains('open')){zet(false);knop.focus()}})
})()`

export const KOP = `<header class="kop"><a class="merk" href="/">Informatica<span class="merk-sub">havo en vwo</span></a><button class="menu-knop" type="button" aria-expanded="false" aria-controls="kop-nav"><span class="menu-label">${MENU_DICHT}</span><span class="menu-icoon" aria-hidden="true"><span></span><span></span><span></span></span></button><nav class="kop-nav" id="kop-nav" aria-label="Site"><a data-kop href="/">Lessen</a><a data-kop href="/visualisaties/">Zelf proberen</a><a data-kop href="/lesmodel/">Lesmodel</a><a class="kop-breed" href="${PORTFOLIO}" hreflang="nl">Portfolio<span class="extern" aria-hidden="true">↗</span></a></nav></header>
<script>${MENU}</script>`
