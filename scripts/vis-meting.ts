interface Tekstvak { tekst: string; el: Element; links: number; rechts: number; boven: number; onder: number }

const BEWUST_SLECHT = '[data-bewust-slecht]'
const TIKBAAR = 'button, a[href], input, select, textarea, summary, [role=button], [role=slider], [tabindex]:not([tabindex="-1"])'
const ALLEEN_TABSTOP = '[tabindex]:not(button, a, input, select, textarea, summary, [role])'
const SMALLE_DIA = 475
const MARGE = 20

const eersteVier = (teksten: string[]) => [...new Set(teksten)].slice(0, 4)

function naamVan(el: Element): string {
  const klasse = el instanceof SVGElement ? el.className.baseVal : el.className
  return `${el.tagName.toLowerCase()}.${String(klasse).split(' ')[0]}`
}

function oudersTot(el: Element | null, einde: Element | null): Element[] {
  const rij: Element[] = []
  for (let e = el; e && e !== einde; e = e.parentElement) rij.push(e)
  return rij
}

function isOnzichtbaar(el: Element): boolean {
  const s = getComputedStyle(el)
  return Number(s.opacity) < 0.15 || s.visibility === 'hidden' || s.display === 'none'
}

function tekstknopen(dia: Element): Text[] {
  const loper = document.createTreeWalker(dia, NodeFilter.SHOW_TEXT)
  const uit: Text[] = []
  for (let n = loper.nextNode(); n; n = loper.nextNode()) uit.push(n as Text)
  return uit
}

function vakkenVan(knoop: Text, dia: Element): Tekstvak[] {
  const tekst = knoop.data.trim()
  const el = knoop.parentElement
  if (!tekst || !el || el.closest(`${BEWUST_SLECHT}, .vk-meetplek`)) return []
  if (isOnzichtbaar(el) || oudersTot(el, dia).some(isOnzichtbaar)) return []
  const bereik = document.createRange()
  bereik.selectNodeContents(knoop)
  return [...bereik.getClientRects()].filter((q) => q.width > 2 && q.height > 2).map((q) => {
    const witBovenLetter = q.height * 0.2
    return { tekst: tekst.slice(0, 24), el, links: q.left, rechts: q.right, boven: q.top + witBovenLetter, onder: q.bottom - witBovenLetter }
  })
}

const breedte = (v: Tekstvak) => v.rechts - v.links
const hoogte = (v: Tekstvak) => v.onder - v.boven

const isBewusteKopie = (a: Tekstvak, b: Tekstvak) =>
  a.tekst === b.tekst && Math.abs(a.links - b.links) < 3 && Math.abs(a.boven - b.boven) < 3

function botst(a: Tekstvak, b: Tekstvak): boolean {
  if (a.el === b.el || isBewusteKopie(a, b)) return false
  const overlapX = Math.min(a.rechts, b.rechts) - Math.max(a.links, b.links)
  const overlapY = Math.min(a.onder, b.onder) - Math.max(a.boven, b.boven)
  if (overlapX <= 0 || overlapY <= 0) return false
  return overlapX * overlapY > 0.25 * Math.min(breedte(a) * hoogte(a), breedte(b) * hoogte(b))
}

function knipt(ouder: Element, v: Tekstvak): boolean {
  const s = getComputedStyle(ouder)
  if (!/hidden|clip/.test(s.overflow) || /auto|scroll/.test(s.overflowX)) return false
  const r = ouder.getBoundingClientRect()
  const buiten = Math.max(r.left - v.links, v.rechts - r.right, r.top - v.boven, v.onder - r.bottom)
  return buiten > Math.min(hoogte(v), breedte(v)) * 0.3
}

function indeling() {
  const dia = document.querySelector('.vk-dia')
  if (!dia) return { botsing: [], afgesneden: [], y: 0 }
  const vakken = tekstknopen(dia).flatMap((n) => vakkenVan(n, dia))
  const botsing = vakken.flatMap((a, i) => vakken.slice(i + 1).filter((b) => botst(a, b)).map((b) => `"${a.tekst}" over "${b.tekst}"`))
  const afgesneden = vakken
    .filter((v) => oudersTot(v.el.parentElement, dia.parentElement).some((ouder) => knipt(ouder, v)))
    .map((v) => `"${v.tekst}"`)
  const bediening = document.querySelector('.vk-bediening')
  return {
    botsing: eersteVier(botsing),
    afgesneden: eersteVier(afgesneden),
    y: bediening ? Math.round(bediening.getBoundingClientRect().top + scrollY) : 0,
  }
}

function heeftEigenTekst(el: Element): boolean {
  return [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim())
}

function heeftMaat(el: Element): boolean {
  const r = el.getBoundingClientRect()
  return r.width > 0 && r.height > 0
}

function isGetoond(el: Element): boolean {
  const s = getComputedStyle(el)
  return s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) !== 0
}

const isLeesbareTekst = (el: Element) => heeftEigenTekst(el) && !el.closest(BEWUST_SLECHT) && heeftMaat(el) && isGetoond(el)

function letterPx(el: Element, schaal: number): number {
  const m = el instanceof SVGGraphicsElement ? el.getScreenCTM() : null
  return parseFloat(getComputedStyle(el).fontSize) * (m ? Math.hypot(m.a, m.b) : schaal)
}

function kleinsteTekst(dia: Element, schaal: number, minPx: number) {
  let klein: { el: Element; px: number } | null = null
  for (const el of dia.querySelectorAll('*')) {
    if (!isLeesbareTekst(el)) continue
    const px = letterPx(el, schaal)
    if (px < (klein?.px ?? minPx)) klein = { el, px }
  }
  return klein && { px: +klein.px.toFixed(1), tekst: klein.el.textContent?.trim().slice(0, 30) ?? '', cls: naamVan(klein.el) }
}

function bijBreedte<T>(dia: HTMLElement, px: number, meet: () => T): T {
  const nu = dia.style.width
  dia.style.width = `${px}px`
  const uit = meet()
  dia.style.width = nu
  return uit
}

function uitstekend(dia: HTMLElement, schaal: number): string[] {
  const { left } = dia.getBoundingClientRect()
  const grens = left + (SMALLE_DIA - MARGE) * schaal
  const steektUit = (el: Element) => el.getBoundingClientRect().right > grens + 1
  const inSchuifvak = (el: Element) => oudersTot(el.parentElement, dia).some((e) => /auto|scroll|hidden/.test(getComputedStyle(e).overflowX))
  const ouderSteektUit = (el: Element) => !!el.parentElement && el.parentElement !== dia && steektUit(el.parentElement)
  return [...dia.querySelectorAll('*')]
    .filter((el) => el.getBoundingClientRect().width && steektUit(el) && !inSchuifvak(el) && !ouderSteektUit(el))
    .map((el) => `${naamVan(el)} (${Math.round((el.getBoundingClientRect().right - left) / schaal)}px)`)
}

function isTikdoel(el: Element): boolean {
  if (!heeftMaat(el) || el.matches(':disabled') || el.closest(BEWUST_SLECHT)) return false
  return !el.matches(ALLEEN_TABSTOP) || getComputedStyle(el).cursor === 'pointer'
}

function teKleineTikdoelen(dia: Element): string[] {
  return [...dia.querySelectorAll(TIKBAAR)].filter(isTikdoel)
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .filter(({ r }) => r.width < 24 || r.height < 24)
    .map(({ el, r }) => `${naamVan(el)} ${Math.round(r.width)}×${Math.round(r.height)}`)
}

function telefoon(minPx: number) {
  const dia = document.querySelector<HTMLElement>('.vk-dia')
  if (!dia) return null
  const schaal = Number(dia.dataset.schaal)
  return {
    schaal,
    breed: Number(dia.dataset.breed),
    pagina: document.documentElement.scrollWidth - innerWidth,
    klein: kleinsteTekst(dia, schaal, minPx),
    uit: eersteVier(bijBreedte(dia, SMALLE_DIA, () => uitstekend(dia, schaal))),
    tik: eersteVier(teKleineTikdoelen(dia)),
  }
}

Object.assign(window, { visMeting: { indeling, telefoon } })
