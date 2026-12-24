import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { KOP, MENU, MENU_DICHT, MENU_OPEN, PORTFOLIO, kopDeel } from '../scripts/kop.mjs'

// The behaviour in a browser (390px, desktop, 320px, without JavaScript) is tested in
// lint/test/phone-menu.test.mjs; these tests pin the markup that behaviour relies on.

test('de kop heeft een echte menuknop die het menu aanstuurt, dicht bij het laden', () => {
  assert.match(KOP, /<button class="menu-knop" type="button" aria-expanded="false" aria-controls="kop-nav">/)
  assert.match(KOP, /<nav class="kop-nav" id="kop-nav" aria-label="Site">/)
  assert.ok(KOP.indexOf('<button') < KOP.indexOf('<nav'), 'de knop staat voor de links, zodat Tab van de knop naar de links gaat')
  assert.match(KOP, new RegExp(`<span class="menu-label">${MENU_DICHT}</span>`))
})

test('de knop zegt Menu en open Sluiten', () => {
  assert.equal(MENU_DICHT, 'Menu')
  assert.equal(MENU_OPEN, 'Sluiten')
  assert.ok(MENU.includes(`open?'${MENU_OPEN}':'${MENU_DICHT}'`))
})

test('het menuscript staat direct na de kop en sluit met Escape', () => {
  assert.ok(KOP.endsWith(`</header>\n<script>${MENU}</script>`))
  assert.ok(MENU.includes("e.key==='Escape'"))
  assert.ok(MENU.includes('knop.focus()'))
  assert.ok(MENU.includes("addEventListener('pageshow'"))
  assert.ok(MENU.includes("kop.classList.add('kop-js')"))
})

test('alle delen van de site staan in de kop; het portfolio alleen vanaf 800px, niet in het telefoonmenu', () => {
  assert.equal(PORTFOLIO, 'https://cashil.dev/?lang=nl')
  for (const href of ['/', '/visualisaties/', '/lesmodel/']) assert.ok(KOP.includes(`<a data-kop href="${href}">`), href)
  assert.ok(KOP.includes(`<a class="kop-breed" href="${PORTFOLIO}" hreflang="nl">Portfolio<span class="extern" aria-hidden="true">↗</span></a>`))
})

test('op een telefoon toont geen regel het portfolio weer in het menu', async () => {
  const { readFile } = await import('node:fs/promises')
  const css = await readFile(new URL('../scripts/site.css', import.meta.url), 'utf8')
  assert.deepEqual(css.match(/[^\n]*\.kop-breed[^\n]*/g), ['  .kop-breed { display: none !important; }'])
})

test('de volgende pagina laat het tabblad alleen glijden als de kop in beeld is', () => {
  const luisteraars = {}
  const kop = { bottom: 58, getBoundingClientRect: () => ({ bottom: kop.bottom }), querySelector: () => knop, querySelectorAll: () => [], classList: { add() {}, toggle() {}, contains: () => false }, addEventListener() {} }
  const knop = { querySelector: () => ({}), setAttribute() {}, addEventListener() {} }
  runInNewContext(MENU, { document: { currentScript: { previousElementSibling: kop } }, addEventListener: (naam, doe) => { luisteraars[naam] = doe } })
  for (const naam of ['pageswap', 'pagereveal']) {
    let gestopt = 0
    const viewTransition = { skipTransition: () => { gestopt += 1 } }
    kop.bottom = 58
    luisteraars[naam]({ viewTransition })
    assert.equal(gestopt, 0, naam)
    kop.bottom = 0
    luisteraars[naam]({ viewTransition })
    assert.equal(gestopt, 1, naam)
    luisteraars[naam]({ viewTransition: null })
  }
})

test('de kop markeert bij elke pagina het deel waar hij bij hoort', () => {
  for (const pad of ['/', '/les/B1.3/', '/les/B1.3/werkblad/', '/domein/B/']) assert.equal(kopDeel(pad), '/', pad)
  for (const pad of ['/visualisaties/', '/visualisaties/B1.3/']) assert.equal(kopDeel(pad), '/visualisaties/', pad)
  for (const pad of ['/lesmodel/', '/lesmodel/norm/']) assert.equal(kopDeel(pad), '/lesmodel/', pad)
  for (const pad of ['/bronnen/', '/dia/B1.3/', '/vis/']) assert.equal(kopDeel(pad), '', pad)
})
