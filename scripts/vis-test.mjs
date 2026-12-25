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
import { createRequire, stripTypeScriptTypes } from 'node:module'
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
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>')
for (const v of paginas) {
  const data = { id: v.id, stappen: v.stappen, stappenMax: v.stappenMax, instellingen: v.instellingen, onderschriften: v.onderschriften?.map(esc) }
  const p = join(site, 'visualisaties', v.code, v.slug)
  mkdirSync(p, { recursive: true })
  writeFileSync(join(p, 'index.html'), `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${bundel.css.map((c) => `<link rel="stylesheet" href="${c}">`).join('')}<script type="module" src="${bundel.js}"></script><style>body{margin:0;padding:16px;background:#fbf7ec;font-family:system-ui}main{max-width:1000px;margin:0 auto}</style></head><body><main><h1>${v.titel}</h1><div id="verkenner"></div><script type="application/json" id="vis-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script></main></body></html>`)
}

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff' }
function bestandVan(pad) {
  if (!pad.startsWith(join(site, sep))) return null
  const bestand = existsSync(pad) && statSync(pad).isDirectory() ? join(pad, 'index.html') : pad
  return existsSync(bestand) ? bestand : null
}
const srv = createServer((q, r) => {
  const p = bestandVan(join(site, decodeURIComponent(q.url.split(/[?#]/)[0])))
  if (!p) { r.writeHead(404); return r.end() }
  r.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' })
  r.end(readFileSync(p))
})
await new Promise((klaar) => srv.listen(0, '127.0.0.1', klaar))
const port = srv.address().port
const chromium = await kiesChromium(require)
const browser = await chromium.launch()
const hier = dirname(fileURLToPath(import.meta.url))
const CONTRAST = readFileSync(join(hier, 'contrast.js'), 'utf8')
const METING = stripTypeScriptTypes(readFileSync(join(hier, 'vis-meting.ts'), 'utf8'))
const contrastFouten = async (pg, waar) => (await pg.evaluate(CONTRAST)).map((c) => `contrast ${c.ratio}:1, nodig ${c.nodig}:1 (${waar}): "${c.tekst}" ${c.fg} op ${c.bg}, ${c.px}px, in ${c.doel}`)
const layoutFouten = (m, waar) => [
  ...(m.botsing.length ? [`tekst over tekst (${waar}): ${m.botsing.join(', ')}`] : []),
  ...(m.afgesneden.length ? [`tekst afgesneden (${waar}): ${m.afgesneden.join(', ')}`] : []),
]
const meetIndeling = (pg) => pg.evaluate(() => window.visMeting.indeling())
const adresVan = (v) => `http://localhost:${port}/visualisaties/${v.code}/${v.slug}/`

async function open(pg, v) {
  await pg.addInitScript({ content: METING })
  await pg.goto(adresVan(v), { waitUntil: 'networkidle' })
  await pg.waitForTimeout(400)
}

async function druk(pg, keer) {
  for (let i = 0; i < keer; i++) await pg.keyboard.press('ArrowRight')
}

const TELEFOON = { viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' }
const MIN_SCHAAL = 0.7
const MIN_PX = 11

const telefoonFouten = (m) => [
  m.pagina > 1 && `de pagina schuift ${m.pagina}px opzij`,
  m.schaal < MIN_SCHAAL && `dia moet ${m.breed}px breed, schaal ${m.schaal.toFixed(2)} (nodig ${MIN_SCHAAL}, dus hoogstens ~475px). Steekt uit bij 475px: ${m.uit.join(', ') || '?'}`,
  m.tik.length > 0 && `tikdoel kleiner dan 24×24px: ${m.tik.join(', ')}`,
  m.klein && `tekst ${m.klein.px}px (minstens ${MIN_PX}px): "${m.klein.tekst}" in ${m.klein.cls}`,
].filter(Boolean)

const telefoonStappen = (v) => (v.stappen
  ? [...new Set([0, ...kiek.filter((k) => k < v.stappen), v.stappen])].toSorted((x, y) => x - y)
  : [0])

async function telefoon(v, naam) {
  const ctx = await browser.newContext(TELEFOON)
  const pg = await ctx.newPage()
  const uit = []
  try {
    await open(pg, v)
    let nu = 0
    for (const s of telefoonStappen(v)) {
      if (s > nu) {
        await druk(pg, s - nu)
        nu = s
        await pg.waitForTimeout(500)
      }
      const m = await pg.evaluate((minPx) => window.visMeting.telefoon(minPx), MIN_PX)
      if (!m) continue
      uit.push(...telefoonFouten(m).map((fout) => `telefoon (stap ${s}): ${fout}`))
      await pg.screenshot({ path: join(shots, `${naam}_telefoon_${s}.png`), fullPage: true })
    }
  } finally { await ctx.close() }
  return [...new Set(uit)]
}

const meetBeeld = (pg) => pg.evaluate(() => {
  const d = document.querySelector('.vk-dia')
  if (!d) return { hoogte: 0, isLeeg: true, isTeBreed: false }
  return {
    hoogte: d.offsetHeight,
    isLeeg: !d.offsetHeight || (d.innerText.trim().length < 2 && !d.querySelector('svg, canvas, img')),
    isTeBreed: [...d.querySelectorAll('*')].some((e) => e.scrollWidth > 980 && getComputedStyle(e).overflowX === 'visible'),
  }
})

const wachtOpAnimaties = (pg) => pg.evaluate(() => {
  const eindig = document.getAnimations().filter((a) => a.effect?.getTiming?.().iterations !== Infinity)
  return Promise.race([Promise.allSettled(eindig.map((a) => a.finished)), new Promise((r) => setTimeout(r, 3000))])
})

async function toetsBegin(pg, naam) {
  const beeld = await meetBeeld(pg)
  const uit = []
  if (beeld.isLeeg) uit.push('leeg beeld bij stap 0')
  if (beeld.isTeBreed) uit.push('iets steekt rechts buiten de dia (breder dan 960px)')
  uit.push(...await contrastFouten(pg, 'stap 0'), ...layoutFouten(await meetIndeling(pg), 'stap 0'))
  await pg.screenshot({ path: join(shots, `${naam}_0.png`), fullPage: true })
  return uit
}

async function toetsStappen(pg, v, naam) {
  const y0 = (await meetIndeling(pg)).y
  const uit = []
  const sprongen = []
  for (let i = 1; i <= v.stappen; i++) {
    await druk(pg, 1)
    await pg.waitForTimeout(100)
    await wachtOpAnimaties(pg)
    await pg.waitForTimeout(150)
    const m = await meetIndeling(pg)
    if (Math.abs(m.y - y0) > 2) sprongen.push(`${i}: ${m.y - y0 > 0 ? '+' : ''}${m.y - y0}px`)
    uit.push(...layoutFouten(m, `stap ${i}`))
    if (kiek.includes(i)) await pg.screenshot({ path: join(shots, `${naam}_s${i}.png`), fullPage: true })
  }
  if (sprongen.length) uit.push(`bediening verspringt (stap ${sprongen.slice(0, 4).join(', ')})`)
  await pg.waitForTimeout(500)
  if ((await meetBeeld(pg)).isLeeg) uit.push(`leeg beeld bij stap ${v.stappen}`)
  uit.push(...await contrastFouten(pg, `stap ${v.stappen}`))
  await pg.screenshot({ path: join(shots, `${naam}_eind.png`), fullPage: true })
  return uit
}

const kleineWijziging = (w) => (/^-?\d+(\.\d+)?$/.test(w.trim()) ? String(Number(w) + 1) : w.split(',').slice(0, -1).join(',') || w)

async function toetsInstellingen(pg, v, naam) {
  const velden = await pg.$$('.vk-veld input[type=number], .vk-veld input[type=text]')
  if (!velden.length) return []
  for (const veld of velden) {
    await veld.fill(kleineWijziging(await veld.inputValue()))
    await veld.press('Enter')
    await pg.waitForTimeout(200)
  }
  if (v.stappen) await druk(pg, v.stappenMax ?? v.stappen)
  await pg.waitForTimeout(300)
  const uit = []
  if (!(await meetBeeld(pg)).hoogte) uit.push('leeg beeld na het veranderen van de instellingen')
  const ongeldig = await pg.$$eval('.vk-veld [aria-invalid=true]', (e) => e.length)
  if (ongeldig) uit.push(`${ongeldig} instelling(en) weigeren een kleine wijziging (min/max te krap?)`)
  await pg.screenshot({ path: join(shots, `${naam}_zelf.png`), fullPage: true })
  return uit
}

function onderschriftFouten(v) {
  const nodig = (v.stappen ?? 0) + 1
  if (!v.onderschriften || v.onderschriften.length === nodig) return []
  return [`onderschriften: ${v.onderschriften.length} teksten, maar er zijn ${nodig} stappen (stap 0 telt mee)`]
}

async function toetsPagina(v) {
  const stil = process.argv.includes('--stil')
  const pg = await browser.newPage({ viewport: { width: 1100, height: 900 }, reducedMotion: stil ? 'reduce' : 'no-preference' })
  const fouten = []
  pg.on('console', (m) => { if (['error', 'warning'].includes(m.type())) fouten.push(m.text().slice(0, 300)) })
  pg.on('pageerror', (e) => fouten.push(`pageerror: ${e.message.slice(0, 300)}`))
  const naam = `${v.code}_${v.slug}`
  const opmerkingen = onderschriftFouten(v)
  try {
    await open(pg, v)
    opmerkingen.push(...await toetsBegin(pg, naam))
    if (v.stappen) opmerkingen.push(...await toetsStappen(pg, v, naam))
    opmerkingen.push(...await toetsInstellingen(pg, v, naam))
  } catch (e) {
    opmerkingen.push(`kon niet laden: ${e.message}`)
  }
  if (!process.argv.includes('--geen-telefoon')) {
    try { opmerkingen.push(...await telefoon(v, naam)) } catch (e) { opmerkingen.push(`telefoon: kon niet laden: ${e.message}`) }
  }
  await pg.close()
  return [...new Set(opmerkingen), ...fouten.filter((f) => !/favicon|Download the Vue Devtools|GL Driver Message|GPU stall/.test(f))]
}

let problemen = 0
for (const v of paginas) {
  const alles = await toetsPagina(v)
  if (alles.length) problemen += 1
  console.log(`${alles.length ? 'FOUT' : 'ok  '} ${v.id}${alles.length ? `\n      ${alles.join('\n      ')}` : ''}`)
}
await browser.close()
srv.close()
if (!process.env.HOUD) rmSync(run, { recursive: true, force: true })
console.log(`${paginas.length} visualisaties, ${problemen} met problemen. Screenshots: ${shots}`)
process.exit(problemen ? 1 : 0)
