#!/usr/bin/env node
// Screenshot every slide of one lesson, at click 0 and at its last click, and report
// browser errors and Vue warnings. Starts its own dev server on a free port.
//   node scripts/kiek.mjs B1.3            -> dist/shots/B1.3/<slide>-<click>.png
//   node scripts/kiek.mjs B1.3 8:0,3,8    -> only these slide:click states (other PNGs are kept)
// Look at every PNG afterwards: a deck that builds can still look wrong.
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { createServer } from 'node:net'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(join(root, 'package.json'))
const [doel, ...wens] = process.argv.slice(2)

function vind(dir, code) {
  for (const naam of readdirSync(dir)) {
    const pad = join(dir, naam)
    if (!statSync(pad).isDirectory()) continue
    if (naam.startsWith(`${code}-`) && existsSync(join(pad, 'slides.md'))) return pad
    const dieper = vind(pad, code)
    if (dieper) return dieper
  }
}
const map = doel && vind(join(root, 'lessen'), doel)
if (!map) {
  console.error('gebruik: node scripts/kiek.mjs <lescode> [slide:klik,klik ...]')
  process.exit(1)
}
const code = basename(map).split('-')[0]

// Count slides and read each slide's `clicks:` the way Slidev splits the file.
function slides(text) {
  const lines = text.split('\n')
  const out = []
  let i = 0
  let fence = false
  let front = []
  if (lines[0]?.trim() === '---') {
    i = 1
    while (i < lines.length && lines[i].trim() !== '---') front.push(lines[i++])
    i++
  }
  let body = []
  const push = () => {
    const m = front.join('\n').match(/^clicks:\s*(\d+)/m)
    const code = body.join('\n').match(/```\w+\s*\{([^}]*\|[^}]*)\}/)
    const vclicks = (body.join('\n').match(/v-click/g) ?? []).length
    out.push({ clicks: m ? Number(m[1]) : code ? code[1].split('|').length - 1 : vclicks })
  }
  for (; i < lines.length; i++) {
    const line = lines[i]
    if (line.trimStart().startsWith('```')) fence = !fence
    if (!fence && line.trim() === '---') {
      push()
      front = []
      body = []
      let j = i + 1
      const blok = []
      while (j < lines.length && !['---', ''].includes(lines[j].trim())) blok.push(lines[j++])
      if (lines[j]?.trim() === '---' && blok.length && blok.every(b => /^[\w-]+:|^\s+/.test(b))) {
        front = blok
        i = j
      }
      continue
    }
    body.push(line)
  }
  push()
  return out
}

const lijst = slides(readFileSync(join(map, 'slides.md'), 'utf8'))
const staten = wens.length
  ? wens.flatMap((a) => {
      const [s, c = '0'] = a.split(':')
      return c.split(',').map(k => ({ s: Number(s), c: Number(k) }))
    })
  : lijst.flatMap((sl, n) => (sl.clicks ? [{ s: n + 1, c: 0 }, { s: n + 1, c: sl.clicks }] : [{ s: n + 1, c: 0 }]))

const port = await new Promise((ok) => {
  const srv = createServer()
  srv.listen(0, () => {
    const p = srv.address().port
    srv.close(() => ok(p))
  })
})
const server = spawn(join(root, 'node_modules', '.bin', 'slidev'), [join(map, 'slides.md'), '--port', String(port)], {
  cwd: root,
  stdio: ['ignore', 'pipe', 'pipe'],
})
// Ruim de server altijd op, en geef het na 8 minuten op: anders blijft een vastgelopen run eeuwig hangen.
const opruimen = () => { try { server.kill() } catch {} }
process.on('exit', opruimen)
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(sig, () => process.exit(130))
setTimeout(() => {
  console.log('kiek: na 8 minuten nog niet klaar, gestopt. Draai opnieuw.')
  process.exit(2)
}, 8 * 60_000).unref()
let log = ''
server.stdout.on('data', d => (log += d))
server.stderr.on('data', d => (log += d))
const base = `http://localhost:${port}`
for (let n = 0; n < 60; n++) {
  try {
    if ((await fetch(base)).ok) break
  }
  catch {}
  await new Promise(r => setTimeout(r, 500))
}

let chromium
try {
  ({ chromium } = require('playwright-chromium'))
  await (await chromium.launch()).close()
}
catch {
  ({ chromium } = createRequire(import.meta.url)('playwright'))
}
const out = join(root, 'dist', 'shots', code)
if (!wens.length) rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
let page = await browser.newPage({ viewport: { width: 960, height: 540 } })
page.setDefaultTimeout(30_000)
const fouten = []
const CONTRAST = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'contrast.js'), 'utf8')
const meld = (e) => {
  if (!/Wake Lock/.test(e.message)) fouten.push(`pageerror: ${e.message}`)
}
page.on('pageerror', meld)
// Een slide die niet binnen 30 seconden antwoordt, telt als fout; de run gaat door met de volgende.
const binnen = (p, ms = 30_000) => Promise.race([p, new Promise((_, nee) => setTimeout(() => nee(new Error('reageert niet binnen 30 s')), ms))])
for (const { s, c } of staten) {
  try {
    await binnen(page.goto(`${base}/${s}?clicks=${c}&embedded=true`, { waitUntil: 'networkidle' }), 45_000)
    await page.waitForTimeout(1400)
    const over = await binnen(page.evaluate(() => {
      const el = document.querySelector('.slidev-page:not([style*="display: none"]) .slidev-layout') ?? document.querySelector('.slidev-layout')
      return el ? el.scrollHeight - el.clientHeight : 0
    }))
    if (over > 4) fouten.push(`slide ${s} klik ${c}: inhoud loopt ${over}px onder de slide uit`)
    for (const f of await binnen(page.evaluate(CONTRAST))) fouten.push(`slide ${s} klik ${c}: contrast ${f.ratio}:1, nodig ${f.nodig}:1: "${f.tekst}" ${f.fg} op ${f.bg}, ${f.px}px, in ${f.doel}`)
    await binnen(page.screenshot({ path: join(out, `${String(s).padStart(2, '0')}-${c}.png`) }))
  }
  catch (e) {
    fouten.push(`slide ${s} klik ${c}: ${e.message.split('\n')[0]}`)
    page = await browser.newPage({ viewport: { width: 960, height: 540 } })
    page.setDefaultTimeout(30_000)
    page.on('pageerror', meld)
  }
}
await binnen(browser.close()).catch(() => {})
server.kill()

for (const regel of log.split('\n')) {
  if (/Failed to resolve component|Unknown layout|\[vite\].*error|Error:/i.test(regel) && !/Wake Lock/.test(regel))
    fouten.push(regel.trim().slice(0, 240))
}
console.log(`${lijst.length} slides, ${staten.length} schermafbeeldingen in ${out}`)
if (fouten.length) {
  console.log(`${fouten.length} probleem/problemen:`)
  for (const f of [...new Set(fouten)]) console.log(`  ${f}`)
  process.exit(1)
}
console.log('geen fouten in browser of server')
