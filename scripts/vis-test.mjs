#!/usr/bin/env node
// Check the /vis/ pages of some lessons without building the site: builds their explorer into
// a temporary folder, opens each visualisation in Chromium at the first and the last step
// (and with every "Probeer zelf" setting changed once), and reports browser errors, Vue
// warnings and empty renders. Screenshots go to dist/vis-test/<run>/shots/.
//   node scripts/vis-test.mjs B1.3,D1.5
//   node scripts/vis-test.mjs E1.2 --los Computer3D:4   one component of that lesson, without
//                                                       verkennen.json (name:steps), for building one
// Several runs can go at once: each uses its own folder.
import { createServer } from 'node:http'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { visVan } from './vis-data.mjs'
import { bouwVis } from './vis-bouw.mjs'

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
const loop = (d) => { for (const n of readdirSync(d).sort()) { const p = join(d, n); if (n !== 'node_modules' && statSync(p).isDirectory()) { if (existsSync(join(p, 'slides.md'))) lessen.push({ code: n.split('-')[0], map: p }); else loop(p) } } }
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
rmSync(run, { recursive: true, force: true })
const site = join(run, 'site')
const shots = join(root, 'dist', 'vis-test', 'shots')
mkdirSync(shots, { recursive: true })
const bundel = await bouwVis(paginas, join(site, 'vis'), join(run, 'bron'))
for (const v of paginas) {
  const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>')
  const data = { id: v.id, stappen: v.stappen, stappenMax: v.stappenMax, instellingen: v.instellingen, onderschriften: v.onderschriften?.map(esc) }
  const p = join(site, 'vis', v.code, v.slug)
  mkdirSync(p, { recursive: true })
  writeFileSync(join(p, 'index.html'), `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${bundel.css.map((c) => `<link rel="stylesheet" href="${c}">`).join('')}<script type="module" src="${bundel.js}"></script><style>body{margin:0;padding:24px;background:#fbf7ec;font-family:system-ui}main{max-width:1000px;margin:0 auto}</style></head><body><main><h1>${v.titel}</h1><div id="verkenner"></div><script type="application/json" id="vis-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script></main></body></html>`)
}

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff' }
const srv = createServer((q, r) => {
  let p = join(site, decodeURIComponent(q.url.split(/[?#]/)[0]))
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html')
  if (!existsSync(p)) { r.writeHead(404); return r.end() }
  r.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' })
  r.end(readFileSync(p))
}).listen(0)
const port = srv.address().port
const { chromium } = require('playwright-chromium')
const browser = await chromium.launch()
const CONTRAST = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'contrast.js'), 'utf8')
const contrastFouten = async (pg, waar) => (await pg.evaluate(CONTRAST)).map((c) => `contrast ${c.ratio}:1, nodig ${c.nodig}:1 (${waar}): "${c.tekst}" ${c.fg} op ${c.bg}, ${c.px}px, in ${c.doel}`)
let problemen = 0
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
    await pg.goto(`http://localhost:${port}/vis/${v.code}/${v.slug}/`, { waitUntil: 'networkidle' })
    await pg.waitForTimeout(400)
    const meet = () => pg.evaluate(() => { const d = document.querySelector('.vk-dia'); const r = d?.getBoundingClientRect(); const tekst = (d?.innerText ?? '').trim(); const svg = d?.querySelectorAll('svg, canvas, img').length ?? 0; const brede = [...(d?.querySelectorAll('*') ?? [])].some((e) => e.scrollWidth > 980 && getComputedStyle(e).overflowX === 'visible'); return { h: r ? d.offsetHeight : 0, tekst: tekst.length, svg, brede } })
    const begin = await meet()
    if (!begin.h || (begin.tekst < 2 && !begin.svg)) opmerkingen.push('leeg beeld bij stap 0')
    if (begin.brede) opmerkingen.push('iets steekt rechts buiten de dia (breder dan 960px)')
    opmerkingen.push(...await contrastFouten(pg, 'stap 0'))
    await pg.screenshot({ path: join(shots, `${naam}_0.png`), fullPage: true })
    if (v.stappen) {
      for (let i = 1; i <= v.stappen; i++) {
        await pg.keyboard.press('ArrowRight')
        if (kiek.includes(i)) { await pg.waitForTimeout(400); await pg.screenshot({ path: join(shots, `${naam}_s${i}.png`), fullPage: true }) }
      }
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
  const alles = [...opmerkingen, ...fouten.filter((f) => !/favicon|Download the Vue Devtools|GL Driver Message|GPU stall/.test(f))]
  if (alles.length) problemen += 1
  console.log(`${alles.length ? 'FOUT' : 'ok  '} ${v.id}${alles.length ? `\n      ${alles.join('\n      ')}` : ''}`)
  await pg.close()
}
await browser.close()
srv.close()
rmSync(run, { recursive: true, force: true })
console.log(`${paginas.length} visualisaties, ${problemen} met problemen. Screenshots: ${shots}`)
process.exit(problemen ? 1 : 0)
