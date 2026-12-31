// WCAG AA text contrast (https://www.w3.org/TR/WCAG21/#contrast-minimum), evaluated in the page
// (page.evaluate(readFileSync(this file))). Returns the texts that fail. Used by vis-test.mjs and kiek.mjs.
'use strict'

const NOOIT_TEKST = new Set(['SCRIPT', 'STYLE', 'TITLE', 'OPTION', 'NOSCRIPT'])
const GEEN_EIS = '[disabled], [aria-disabled="true"], .slidev-nav, [data-bewust-slecht]'
const BUITEN_BEELD = '.sr-only, .slidev-icon-btn, .slidev-nav, #slidev-goto-dialog'
const SVG_VLAKKEN = new Set(['rect', 'circle', 'ellipse', 'path', 'polygon'])
const FOTO_ACHTIG = new Set(['IMG', 'CANVAS', 'VIDEO'])
const WIT = [255, 255, 255, 1]

function leesKleur(css) {
  const gemengd = css?.match(/color\(srgb ([^)]+)\)/)
  if (gemengd) {
    const [r, g, b, a = 1] = gemengd[1].split(/[ /]+/).map(Number)
    return [r * 255, g * 255, b * 255, a]
  }
  const m = css?.match(/rgba?\(([^)]+)\)/)
  if (!m) return null
  const [rood, groen, blauw, dekking = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number)
  return [rood, groen, blauw, dekking]
}

const vulKleur = (fill) => (/^(rgb|color)/.test(fill ?? '') ? leesKleur(fill) : null)

function metDekking(kleur, factor) {
  return kleur && [kleur[0], kleur[1], kleur[2], kleur[3] * factor]
}

const isDicht = (kleur) => !!kleur && kleur[3] >= 0.999
const isZichtbaar = (kleur) => !!kleur && kleur[3] > 0

function mengOver(boven, onder) {
  const a = boven[3]
  return [...[0, 1, 2].map((k) => boven[k] * a + onder[k] * (1 - a)), 1]
}

function lineair(kanaal) {
  const v = kanaal / 255
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}

const helderheid = (c) => 0.2126 * lineair(c[0]) + 0.7152 * lineair(c[1]) + 0.0722 * lineair(c[2])

function verhouding(a, b) {
  const x = helderheid(a)
  const y = helderheid(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

const alsHex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')

function metOuders(el) {
  const rij = []
  for (let e = el; e?.nodeType === 1; e = e.parentElement) rij.push(e)
  return rij
}

const dekkingVan = (el) => metOuders(el).reduce((o, e) => o * Number(getComputedStyle(e).opacity), 1)

function isVerborgen(el) {
  return metOuders(el).some((e) => {
    const s = getComputedStyle(e)
    return s.display === 'none' || s.visibility === 'hidden'
  })
}

const naamVan = (el) => [el.tagName.toLowerCase(), ...[...el.classList].slice(0, 2)].join('.')
const padNaar = (el) => metOuders(el).slice(0, 4).toReversed().map(naamVan).join(' > ')

function heeftEigenTekst(el) {
  return !NOOIT_TEKST.has(el.tagName) && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 0)
}

function isAlleenVoorSchermlezer(el) {
  const st = getComputedStyle(el)
  return st.clip === 'rect(0px, 0px, 0px, 0px)' || st.clipPath === 'inset(50%)' || !!el.closest(BUITEN_BEELD)
}

function valtInBeeld(r) {
  return r.width >= 2 && r.height >= 2 && r.bottom >= 0 && r.right >= 0 && r.top <= innerHeight && r.left <= innerWidth
}

const teToetsen = (el) => heeftEigenTekst(el) && !isVerborgen(el) && !el.closest(GEEN_EIS)
  && valtInBeeld(el.getBoundingClientRect()) && !isAlleenVoorSchermlezer(el)

function tekstKleur(el) {
  const s = getComputedStyle(el)
  if (!(el instanceof SVGElement)) return metDekking(leesKleur(s.color), dekkingVan(el))
  return metDekking(vulKleur(s.fill) ?? leesKleur(s.color), dekkingVan(el) * Number(s.fillOpacity || 1))
}

function markeerLaag(e, pseudo) {
  const p = getComputedStyle(e, pseudo)
  if (!p.content || p.content === 'none' || p.display === 'none') return null
  const breed = e.getBoundingClientRect().width
  const schaal = breed / (e.offsetWidth || breed) || 1
  if (!(parseFloat(p.width) >= breed * 0.6 / schaal && parseFloat(p.height) >= 8)) return null
  const kleur = leesKleur(p.backgroundColor)
  return isZichtbaar(kleur) ? metDekking(kleur, dekkingVan(e) * Number(p.opacity)) : null
}

function lagenVan(e, s) {
  if (e instanceof SVGElement) {
    const vlak = SVG_VLAKKEN.has(e.tagName) ? vulKleur(s.fill) : null
    return [metDekking(vlak, Number(s.fillOpacity || 1) * dekkingVan(e))].filter(isZichtbaar)
  }
  const markering = ['::after', '::before'].map((pseudo) => markeerLaag(e, pseudo)).filter(Boolean)
  if (isDicht(markering.at(-1))) return markering
  return [...markering, ...[metDekking(leesKleur(s.backgroundColor), dekkingVan(e))].filter(isZichtbaar)]
}

function isOnmeetbaar(e, s) {
  if (s.mixBlendMode && s.mixBlendMode !== 'normal') return true
  if (e instanceof SVGElement) return false
  return FOTO_ACHTIG.has(e.tagName) || (!!s.backgroundImage && s.backgroundImage !== 'none' && !s.backgroundImage.includes('gradient'))
}

const binnen = (x, max) => Math.min(max - 1, Math.max(0, x))

function gestapeldBij(el) {
  const eersteRegel = el.getClientRects()[0] ?? el.getBoundingClientRect()
  const x = binnen(eersteRegel.left + Math.min(eersteRegel.width / 2, 12), innerWidth)
  const y = binnen(eersteRegel.top + eersteRegel.height / 2, innerHeight)
  const stapel = document.elementsFromPoint(x, y)
  return stapel.slice(Math.max(0, stapel.indexOf(el))).filter((e) => e === el || !el.contains(e))
}

function achtergrondVan(el) {
  const lagen = []
  for (const e of gestapeldBij(el)) {
    const s = getComputedStyle(e)
    if (isOnmeetbaar(e, s)) return null
    lagen.push(...lagenVan(e, s))
    if (isDicht(lagen.at(-1))) break
  }
  return lagen.toReversed().reduce((onder, laag) => mengOver(laag, onder), WIT)
}

function schaalVan(el) {
  if (el instanceof SVGElement && el.getScreenCTM) {
    const m = el.getScreenCTM()
    return m ? Math.hypot(m.a, m.b) : 1
  }
  return el.offsetHeight ? el.getBoundingClientRect().height / el.offsetHeight : 1
}

function toets(el) {
  const eigen = tekstKleur(el)
  if (!eigen || eigen[3] < 0.05) return []
  const bg = achtergrondVan(el)
  if (!bg) return []
  const s = getComputedStyle(el)
  const kleur = mengOver(eigen, bg)
  const ratio = verhouding(kleur, bg)
  const px = parseFloat(s.fontSize) * schaalVan(el)
  const isGroot = px >= 24 || (Number(s.fontWeight) >= 700 && px >= 18.66)
  const nodig = isGroot ? 3 : 4.5
  if (ratio + 0.005 >= nodig) return []
  return [{ tekst: el.textContent.trim().slice(0, 60), doel: padNaar(el), fg: alsHex(kleur), bg: alsHex(bg), ratio: +ratio.toFixed(2), nodig, px: +px.toFixed(1) }]
}

// elementsFromPoint skips elements with pointer-events: none, but they are painted.
// https://developer.mozilla.org/en-US/docs/Web/API/Document/elementsFromPoint
function metAllesAanwijsbaar(meet) {
  const stijl = document.createElement('style')
  stijl.textContent = '* { pointer-events: auto !important }'
  document.head.append(stijl)
  const uit = meet()
  stijl.remove()
  return uit
}

metAllesAanwijsbaar(() => [...document.querySelectorAll('body *')].filter(teToetsen).flatMap(toets))
