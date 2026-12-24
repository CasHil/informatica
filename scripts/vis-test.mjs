#!/usr/bin/env node
// Check the /visualisaties/ pages of some lessons without building the site: builds their explorer into
// a temporary folder, opens each visualisation in Chromium at the first and the last step
// (and with every "Probeer zelf" setting changed once), and reports browser errors, Vue
// warnings and empty renders. Screenshots go to dist/vis-test/<run>/shots/.
//   node scripts/vis-test.mjs B1.3,D1.5
//   node scripts/vis-test.mjs E1.2 --los Computer3D:4   one component of that lesson, without
//                                                       verkennen.json (name:steps), for building one
// Every page is also opened on a phone (375px wide, touch): the page must not scroll sideways,
// the stage must stay at 70% scale or more (so the slide needs to fit in about 475px), and no text
// may render smaller than 11px. --geen-telefoon skips this.
// Several runs can go at once: each uses its own folder.
import { createServer } from 'node:http'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, extname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { visVan } from './vis-data.mjs'
import { bouwVis } from './vis-bouw.mjs'
import { kiesChromium } from './chromium.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(join(root, 'package.json'))
const losArg = process.argv.indexOf('--los')
const los = losArg > 0 ? process.argv[losArg + 1] : null
// --kiek 3,7: also screenshot those steps (as <code>_<slug>_s3.png).
const kiekArg = process.argv.indexOf('--kiek')
const kiek = kiekArg > 0 ? process.argv[kiekArg + 1].split(',').map(Number) : []
const codes = (process.argv[2] ?? '').split(',').map((s) => s.trim()).filter(Boolean)
if (!codes.length) { console.error('gebruik: node scripts/vis-test.mjs B1.3,D1.5'); process.exit(2) }

const lessen = []
const loop = (d) => { for (const n of readdirSync(d).toSorted()) { const p = join(d, n); if (n !== 'node_modules' && statSync(p).isDirectory()) { if (existsSync(join(p, 'slides.md'))) lessen.push({ code: n.split('-')[0], map: p }); else loop(p) } } }
loop(join(root, 'lessen'))
const paginas = []
for (const c of codes) {
  const les = lessen.find((l) => l.code === c)
  if (!les) { console.error(`onbekende les ${c}`); process.exit(2) }
  if (los) {
    const [naam, stappen = '0'] = los.split(':')
    const eigen = join(les.map, 'components', `${naam}.vue`)
    paginas.push({ code: c, slug: naam.toLowerCase(), titel: naam, id: `${c}/${naam}`, bron: existsSync(eigen) ? eigen : join(root, 'addon', 'components', `${naam}.vue`), attrs: {}, stappen: Number(stappen), map: les.map })
    continue
  }
  try { paginas.push(...visVan(les, join(root, 'addon', 'components')).paginas) } catch (e) { console.error(String(e.message)); process.exit(1) }
}
if (!paginas.length) { console.log('geen verkennen.json met items in deze lessen'); process.exit(0) }

const run = join(root, 'dist', 'vis-test', `${codes.slice(0, 3).join('_')}${codes.length > 3 ? '_enz' : ''}-${process.pid}`)
if (!process.env.HOUD) rmSync(run, { recursive: true, force: true })
const site = join(run, 'site')
const shots = join(root, 'dist', 'vis-test', 'shots')
mkdirSync(shots, { recursive: true })
const bundel = await bouwVis(paginas, join(site, 'visualisaties'), join(run, 'bron'))
for (const v of paginas) {
  const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>')
  const data = { id: v.id, stappen: v.stappen, stappenMax: v.stappenMax, instellingen: v.instellingen, onderschriften: v.onderschriften?.map(esc) }
  const p = join(site, 'visualisaties', v.code, v.slug)
  mkdirSync(p, { recursive: true })
  writeFileSync(join(p, 'index.html'), `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${bundel.css.map((c) => `<link rel="stylesheet" href="${c}">`).join('')}<script type="module" src="${bundel.js}"></script><style>body{margin:0;padding:16px;background:#fbf7ec;font-family:system-ui}main{max-width:1000px;margin:0 auto}</style></head><body><main><h1>${v.titel}</h1><div id="verkenner"></div><script type="application/json" id="vis-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script></main></body></html>`)
}

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff' }
const srv = createServer((q, r) => {
  let p = join(site, decodeURIComponent(q.url.split(/[?#]/)[0]))
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html')
  if (!p.startsWith(join(site, sep)) || !existsSync(p)) { r.writeHead(404); return r.end() }
  r.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' })
  r.end(readFileSync(p))
})
await new Promise((klaar) => srv.listen(0, '127.0.0.1', klaar))
const port = srv.address().port
const chromium = await kiesChromium(require)
const browser = await chromium.launch()
const CONTRAST = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'contrast.js'), 'utf8')
const contrastFouten = async (pg, waar) => (await pg.evaluate(CONTRAST)).map((c) => `contrast ${c.ratio}:1, nodig ${c.nodig}:1 (${waar}): "${c.tekst}" ${c.fg} op ${c.bg}, ${c.px}px, in ${c.doel}`)
// Text that overlaps other text, or is cut off by a box that clips it, and where the controls are
// (they must not move between steps: a moving button is a missed click).
const LAYOUT = () => {
  const d = document.querySelector('.vk-dia'); if (!d) return { botsing: [], af: [], y: 0 }
  const vakken = []
  const w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT)
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const t = n.textContent.trim(); if (!t) continue
    const el = n.parentElement; if (!el || el.closest('[data-bewust-slecht], .vk-meetplek')) continue
    const st = getComputedStyle(el); if (st.visibility === 'hidden' || st.display === 'none' || Number(st.opacity) < 0.15) continue
    let zicht = true
    for (let e = el; e && e !== d; e = e.parentElement) { const s2 = getComputedStyle(e); if (Number(s2.opacity) < 0.15 || s2.visibility === 'hidden' || s2.display === 'none') { zicht = false; break } }
    if (!zicht) continue
    const r = document.createRange(); r.selectNodeContents(n)
    // the glyphs, not the line box: big digits have tall line boxes that overlap without the ink touching
    for (const q of r.getClientRects()) if (q.width > 2 && q.height > 2) { const k = q.height * 0.2; vakken.push({ t: t.slice(0, 24), el, b: { left: q.left, right: q.right, top: q.top + k, bottom: q.bottom - k, width: q.width, height: q.height - 2 * k } }) }
  }
  const botsing = []
  for (let i = 0; i < vakken.length; i++) for (let j = i + 1; j < vakken.length; j++) {
    const a = vakken[i], c = vakken[j]
    if (a.el === c.el) continue
    // the same text on the same spot is a deliberate copy (a blurred layer, a ghost of a moving value)
    if (a.t === c.t && Math.abs(a.b.left - c.b.left) < 3 && Math.abs(a.b.top - c.b.top) < 3) continue
    const ox = Math.min(a.b.right, c.b.right) - Math.max(a.b.left, c.b.left)
    const oy = Math.min(a.b.bottom, c.b.bottom) - Math.max(a.b.top, c.b.top)
    if (ox <= 0 || oy <= 0) continue
    const klein = Math.min(a.b.width * a.b.height, c.b.width * c.b.height)
    if (ox * oy > 0.25 * klein) botsing.push(`"${a.t}" over "${c.t}"`)
  }
  const af = []
  for (const v of vakken) {
    for (let e = v.el.parentElement; e && e !== d.parentElement; e = e.parentElement) {
      const s2 = getComputedStyle(e)
      if (!/hidden|clip/.test(s2.overflow) || /auto|scroll/.test(s2.overflowX)) continue
      const r = e.getBoundingClientRect()
      const buiten = Math.max(r.left - v.b.left, v.b.right - r.right, r.top - v.b.top, v.b.bottom - r.bottom)
      if (buiten > Math.min(v.b.height, v.b.width) * 0.3) { af.push(`"${v.t}"`); break }
    }
  }
  const bal = document.querySelector('.vk-bediening')
  return { botsing: [...new Set(botsing)].slice(0, 4), af: [...new Set(af)].slice(0, 4), y: bal ? Math.round(bal.getBoundingClientRect().top + scrollY) : 0 }
}
const layoutFouten = (m, waar) => [
  ...(m.botsing.length ? [`tekst over tekst (${waar}): ${m.botsing.join(', ')}`] : []),
  ...(m.af.length ? [`tekst afgesneden (${waar}): ${m.af.join(', ')}`] : []),
]
let problemen = 0
// On a phone: what sticks out of a narrow stage, the scale, and the smallest text.
const TELEFOON = { viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' }
const MIN_SCHAAL = 0.7, MIN_PX = 11
const telefoonMeet = () => pg2.evaluate(([MIN_PX]) => {
  const d = document.querySelector('.vk-dia'); if (!d) return null
  const schaal = Number(d.dataset.schaal), breed = Number(d.dataset.breed)
  const pagina = document.documentElement.scrollWidth - innerWidth
  // smallest rendered text
  let klein = null
  for (const el of d.querySelectorAll('*')) {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue
    if (el.closest('[data-bewust-slecht]')) continue // a bad design shown on purpose
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue
    const st = getComputedStyle(el); if (st.visibility === 'hidden' || st.display === 'none' || Number(st.opacity) === 0) continue
    let px = parseFloat(st.fontSize) * schaal
    if (el instanceof SVGElement && el.getScreenCTM) { const m = el.getScreenCTM(); px = parseFloat(st.fontSize) * Math.hypot(m.a, m.b) }
    if (px < MIN_PX && (!klein || px < klein.px)) klein = { px: +px.toFixed(1), tekst: el.textContent.trim().slice(0, 30), cls: `${el.tagName.toLowerCase()}.${String(el.className.baseVal ?? el.className).split(' ')[0]}` }
  }
  // what makes the stage wide: set it to 475px and list the outermost elements that stick out
  const nu = d.style.width; d.style.width = '475px'
  const dr = d.getBoundingClientRect(), grens = dr.left + (475 - 20) * schaal
  const uit = []
  const inSchuif = (el) => { for (let e = el.parentElement; e && e !== d; e = e.parentElement) if (/auto|scroll|hidden/.test(getComputedStyle(e).overflowX)) return true; return false }
  for (const el of d.querySelectorAll('*')) {
    const r = el.getBoundingClientRect()
    if (r.width && r.right > grens + 1 && !inSchuif(el) && !(el.parentElement && el.parentElement !== d && el.parentElement.getBoundingClientRect().right > grens + 1)) uit.push(`${el.tagName.toLowerCase()}.${String(el.className.baseVal ?? el.className).split(' ')[0]} (${Math.round((r.right - dr.left) / schaal)}px)`)
  }
  d.style.width = nu
  // touch targets: what you can click or tap must be 24 by 24px or more on the screen (WCAG 2.5.8)
  const tik = []
  for (const el of d.querySelectorAll('button, a[href], input, select, textarea, summary, [role=button], [role=slider], [tabindex]:not([tabindex="-1"])')) {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height || el.disabled || el.closest('[data-bewust-slecht]')) continue
    // a tab stop that only makes a scroll panel reachable by keyboard is not something you tap
    if (el.matches('[tabindex]:not(button, a, input, select, textarea, summary, [role])') && getComputedStyle(el).cursor !== 'pointer') continue
    if (r.width < 24 || r.height < 24) tik.push(`${el.tagName.toLowerCase()}.${String(el.className.baseVal ?? el.className).split(' ')[0]} ${Math.round(r.width)}×${Math.round(r.height)}`)
  }
  return { schaal, breed, pagina, klein, uit: [...new Set(uit)].slice(0, 4), tik: [...new Set(tik)].slice(0, 4) }
}, [MIN_PX])
let pg2
async function telefoon(v, naam) {
  const ctx = await browser.newContext(TELEFOON)
  pg2 = await ctx.newPage()
  const uit = []
  try {
    await pg2.goto(`http://localhost:${port}/visualisaties/${v.code}/${v.slug}/`, { waitUntil: 'networkidle' })
    await pg2.waitForTimeout(400)
    // step 0, the --kiek steps, and the last step
    const stappen = v.stappen ? [...new Set([0, ...kiek.filter((k) => k < v.stappen), v.stappen])].toSorted((x, y) => x - y) : [0]
    let nu = 0
    for (const s of stappen) {
      if (s > nu) { for (let i = nu; i < s; i++) await pg2.keyboard.press('ArrowRight'); nu = s; await pg2.waitForTimeout(500) }
      const m = await telefoonMeet(); if (!m) continue
      if (m.pagina > 1) uit.push(`telefoon (stap ${s}): de pagina schuift ${m.pagina}px opzij`)
      if (m.schaal < MIN_SCHAAL) uit.push(`telefoon (stap ${s}): dia moet ${m.breed}px breed, schaal ${m.schaal.toFixed(2)} (nodig ${MIN_SCHAAL}, dus hoogstens ~475px). Steekt uit bij 475px: ${m.uit.join(', ') || '?'}`)
      if (m.tik.length) uit.push(`telefoon (stap ${s}): tikdoel kleiner dan 24×24px: ${m.tik.join(', ')}`)
      if (m.klein) uit.push(`telefoon (stap ${s}): tekst ${m.klein.px}px (minstens ${MIN_PX}px): "${m.klein.tekst}" in ${m.klein.cls}`)
      await pg2.screenshot({ path: join(shots, `${naam}_telefoon_${s}.png`), fullPage: true })
    }
  } finally { await ctx.close() }
  return [...new Set(uit)]
}
for (const v of paginas) {
  // --stil: prefers-reduced-motion, so animations jump to their end state (handy for 3D screenshots).
  const pg = await browser.newPage({ viewport: { width: 1100, height: 900 }, reducedMotion: process.argv.includes('--stil') ? 'reduce' : 'no-preference' })
  const fouten = []
  pg.on('console', (m) => { if (['error', 'warning'].includes(m.type())) fouten.push(m.text().slice(0, 300)) })
  pg.on('pageerror', (e) => fouten.push(`pageerror: ${e.message.slice(0, 300)}`))
  const naam = `${v.code}_${v.slug}`
  const opmerkingen = []
  if (v.onderschriften && v.onderschriften.length !== (v.stappen ?? 0) + 1) opmerkingen.push(`onderschriften: ${v.onderschriften.length} teksten, maar er zijn ${(v.stappen ?? 0) + 1} stappen (stap 0 telt mee)`)
  try {
    await pg.goto(`http://localhost:${port}/visualisaties/${v.code}/${v.slug}/`, { waitUntil: 'networkidle' })
    await pg.waitForTimeout(400)
    const meet = () => pg.evaluate(() => { const d = document.querySelector('.vk-dia'); const r = d?.getBoundingClientRect(); const tekst = (d?.innerText ?? '').trim(); const svg = d?.querySelectorAll('svg, canvas, img').length ?? 0; const brede = [...(d?.querySelectorAll('*') ?? [])].some((e) => e.scrollWidth > 980 && getComputedStyle(e).overflowX === 'visible'); return { h: r ? d.offsetHeight : 0, tekst: tekst.length, svg, brede } })
    const begin = await meet()
    if (!begin.h || (begin.tekst < 2 && !begin.svg)) opmerkingen.push('leeg beeld bij stap 0')
    if (begin.brede) opmerkingen.push('iets steekt rechts buiten de dia (breder dan 960px)')
    opmerkingen.push(...await contrastFouten(pg, 'stap 0'))
    opmerkingen.push(...layoutFouten(await pg.evaluate(LAYOUT), 'stap 0'))
    await pg.screenshot({ path: join(shots, `${naam}_0.png`), fullPage: true })
    if (v.stappen) {
      const y0 = (await pg.evaluate(LAYOUT)).y
      const sprongen = []
      for (let i = 1; i <= v.stappen; i++) {
        await pg.keyboard.press('ArrowRight')
        await pg.waitForTimeout(100)
        // let the step's animations finish first: cards flying past each other are not a bug
        await pg.evaluate(() => Promise.race([Promise.allSettled(document.getAnimations().filter((a) => a.effect?.getTiming?.().iterations !== Infinity).map((a) => a.finished)), new Promise((r) => setTimeout(r, 3000))]))
        await pg.waitForTimeout(150)
        const m = await pg.evaluate(LAYOUT)
        if (Math.abs(m.y - y0) > 2) sprongen.push(`${i}: ${m.y - y0 > 0 ? '+' : ''}${m.y - y0}px`)
        opmerkingen.push(...layoutFouten(m, `stap ${i}`))
        if (kiek.includes(i)) { await pg.screenshot({ path: join(shots, `${naam}_s${i}.png`), fullPage: true }) }
      }
      if (sprongen.length) opmerkingen.push(`bediening verspringt (stap ${sprongen.slice(0, 4).join(', ')})`)
      await pg.waitForTimeout(500)
      const eind = await meet()
      if (!eind.h || (eind.tekst < 2 && !eind.svg)) opmerkingen.push(`leeg beeld bij stap ${v.stappen}`)
      opmerkingen.push(...await contrastFouten(pg, `stap ${v.stappen}`))
      await pg.screenshot({ path: join(shots, `${naam}_eind.png`), fullPage: true })
    }
    // Change each setting once: numbers +1 (or to min), lists drop their last value.
    const velden = await pg.$$('.vk-veld input[type=number], .vk-veld input[type=text]')
    for (const veld of velden) {
      const w = await veld.inputValue()
      const nieuw = /^-?\d+(\.\d+)?$/.test(w.trim()) ? String(Number(w) + 1) : w.split(',').slice(0, -1).join(',') || w
      await veld.fill(nieuw)
      await veld.press('Enter')
      await pg.waitForTimeout(200)
    }
    if (velden.length) {
      if (v.stappen) for (let i = 0; i < (v.stappenMax ?? v.stappen); i++) await pg.keyboard.press('ArrowRight')
      await pg.waitForTimeout(300)
      const na = await meet()
      if (!na.h) opmerkingen.push('leeg beeld na het veranderen van de instellingen')
      const ongeldig = await pg.$$eval('.vk-veld [aria-invalid=true]', (e) => e.length)
      if (ongeldig) opmerkingen.push(`${ongeldig} instelling(en) weigeren een kleine wijziging (min/max te krap?)`)
      await pg.screenshot({ path: join(shots, `${naam}_zelf.png`), fullPage: true })
    }
  } catch (e) {
    opmerkingen.push(`kon niet laden: ${e.message}`)
  }
  if (!process.argv.includes('--geen-telefoon')) {
    try { opmerkingen.push(...await telefoon(v, naam)) } catch (e) { opmerkingen.push(`telefoon: kon niet laden: ${e.message}`) }
  }
  const alles = [...new Set(opmerkingen), ...fouten.filter((f) => !/favicon|Download the Vue Devtools|GL Driver Message|GPU stall/.test(f))]
  if (alles.length) problemen += 1
  console.log(`${alles.length ? 'FOUT' : 'ok  '} ${v.id}${alles.length ? `\n      ${alles.join('\n      ')}` : ''}`)
  await pg.close()
}
await browser.close()
srv.close()
if (!process.env.HOUD) rmSync(run, { recursive: true, force: true })
console.log(`${paginas.length} visualisaties, ${problemen} met problemen. Screenshots: ${shots}`)
process.exit(problemen ? 1 : 0)
