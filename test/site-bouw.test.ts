import assert from 'node:assert/strict'
import { rmSync } from 'node:fs'
import { join } from 'node:path'
import { test, type TestContext } from 'node:test'
import { maakProefsite } from './proefsite.ts'

const NEPBROWSER = `const { writeFileSync } = require('node:fs')
const pagina = () => {
  let regel; let inhoud
  const vraag = (url) => new Promise((klaar) => regel({ request: () => ({ url: () => url }), fulfill: (r) => klaar(r.status + ' ' + r.contentType + ' ' + r.body), abort: () => klaar('geblokkeerd') }))
  return {
    route: async (patroon, r) => { regel = r },
    goto: async (url) => { inhoud = [url, await vraag(url), await vraag(new URL('/fonts/gabarito-400-900.woff2', url).href), await vraag('https://elders.example/x'), await vraag(new URL('/weg.png', url).href)].join('\\n') },
    evaluate: async () => {}, close: async () => {},
    pdf: async (o) => writeFileSync(o.path, inhoud + o.footerTemplate),
  }
}
module.exports = { chromium: { launch: async () => ({ newPage: async () => pagina(), close: async () => {} }) } }`

const B11 = 'lessen/B-grondslagen/B1-slim-zoeken/B1.1-tellen'

function proef(t: TestContext) {
  const site = maakProefsite()
  t.after(site.weg)
  return site
}

test('dia\'s: het lettertype dat niet gedeeld mag worden is vervangen, en de les zelf verandert niet', (t) => {
  const site = proef(t)
  const voor = site.lees(`${B11}/slides.md`)
  for (const map of ['dia', 'les']) site.zet(`dist/site/${map}/B9.9/index.html`, 'een les die niet meer bestaat')
  const run = site.bouw('--zonder-pdf')
  assert.equal(run.status, 0, run.log)
  assert.match(run.log, /decks: 7 te bouwen, 0 ongewijzigd/)
  for (const map of ['dia', 'les']) assert.equal(site.bestaat(`dist/site/${map}/B9.9`), false)
  assert.match(site.pagina('/dia/B1.1/'), /^<!doctype html>\/dia\/B1\.1\/---[\s\S]*NOG NIET GECONTROLEERD: jaartal/)
  assert.equal(site.pagina('/dia/B1.1/assets/deck.css'), '@font-face{font-family:"Nunito";src:url(./../../../fonts/nunito-700.woff2) format("woff2")}')
  assert.equal(site.pagina('/dia/B1.1/assets/deck.js'), 'const f="Nunito"')
  assert.equal(site.pagina('/fonts/nunito-700.woff2'), 'nunito 700')
  assert.equal(site.bestaat('dist/site/dia/B1.1/assets/museo-sans-rounded-700-Ab1.otf'), false)
  assert.equal(site.bestaat('dist/site/dia/B1.1/_redirects'), false)
  assert.equal(site.lees(`${B11}/slides.md`), voor)
  assert.equal(site.bestaat(`${B11}/.site-slides.md`), false)
})

test('dia\'s: alleen wat veranderde wordt opnieuw gebouwd; het thema raakt alles', (t) => {
  const site = proef(t)
  const gebouwd = (...args: string[]) => site.bouw('--zonder-pdf', '--alleen', 'B1.1, B1.2', ...args).log.match(/decks: (\d+) te bouwen/)?.[1]
  assert.equal(gebouwd(), '2')
  assert.equal(gebouwd(), '0')
  site.zet(`${B11}/slides.md`, '---\ntheme: x\n---\n# Nieuw\n')
  assert.equal(gebouwd(), '1')
  assert.match(site.pagina('/dia/B1.1/'), /# Nieuw/)
  rmSync(join(site.root, 'dist/site/dia/B1.2'), { recursive: true })
  assert.equal(gebouwd(), '1')
  site.zet('addon/components/Kubus3D.vue', '<template>nieuw</template>')
  assert.equal(gebouwd(), '2')
  site.zet('slidev-brand/theme/thema.css', 'a{color:red}')
  assert.equal(gebouwd(), '2')
  site.zet('package-lock.json', '{"nieuw":1}')
  assert.equal(gebouwd(), '2')
  assert.equal(gebouwd('--opnieuw'), '2')
})

test('een dia die niet bouwt laat de bouw mislukken, en de volgende keer opnieuw proberen', (t) => {
  const site = proef(t)
  const goed = site.lees(`${B11}/slides.md`)
  site.zet(`${B11}/slides.md`, 'STUK')
  for (let keer = 0; keer < 2; keer++) {
    const run = site.bouw('--zonder-pdf', '--alleen', 'B1.1')
    assert.equal(run.status, 1)
    assert.match(run.log, /B1\.1 mislukt:\ndia kapot/)
    assert.match(run.log, /decks mislukt: B1\.1/)
  }
  assert.equal(site.bestaat(`${B11}/.site-slides.md`), false)
  site.zet(`${B11}/slides.md`, goed)
  assert.equal(site.bouw('--zonder-pdf', '--alleen', 'B1.1').status, 0)
})

test('de bouw mislukt als het lettertype toch in een bestand staat', (t) => {
  const site = proef(t)
  site.zet(`${B11}/slides.md`, 'LEK')
  const run = site.bouw('--zonder-pdf', '--alleen', 'B1.1')
  assert.equal(run.status, 1)
  assert.match(run.log, /mag niet gedeeld worden.*\n {2}dia\/B1\.1\/assets\/deck\.js/)
})

test('de bouw mislukt op een kapotte link binnen de site', (t) => {
  const site = proef(t)
  site.zet('bronnen.md', '# Bronnen\n\n<a href="/les/B7.7/">weg</a> <img src="/weg.png">\n')
  const run = site.bouw('--zonder-dia', '--zonder-pdf')
  assert.equal(run.status, 1)
  assert.match(run.log, /kapotte links:\n {2}bronnen\/index\.html -> \/les\/B7\.7\/\n {2}bronnen\/index\.html -> \/weg\.png\n/)
})

test('een dia die er na het bouwen niet is, is een kapotte link', (t) => {
  const site = proef(t)
  site.zet('scripts/site-dia.mjs', site.lees('scripts/site-dia.mjs').replace("'index.html'", "'anders.html'"))
  assert.match(site.bouw('--zonder-pdf').log, /les\/B1\.1\/index\.html -> \/dia\/B1\.1\/\n/)
})

test('site.json zet antwoorden en markeringen uit: dan staan ze nergens op de site', (t) => {
  const site = proef(t)
  site.zet('site.json', site.lees('site.json').replace('"antwoorden": true', '"antwoorden": false').replace('"markeer"', '"laat staan"'))
  const run = site.bouw('--zonder-dia', '--zonder-pdf')
  assert.equal(run.status, 0, run.log)
  assert.equal(site.bestaat('dist/site/les/B1.1/antwoorden'), false)
  const les = site.pagina('/les/B1.1/')
  assert.doesNotMatch(les, /Opdracht 1 \(R\): 42|\/antwoorden\/|nog niet gecontroleerd/)
  assert.match(les, /<\/a> antwoord <a/)
  assert.doesNotMatch(site.pagina('/'), /en de antwoorden/)
})

test('in les Q4.2 is "nakijken:" de oefening zelf, in een andere les telt elke bewering mee', (t) => {
  const site = proef(t)
  const tekst = '\nnakijken: een.\n\nnakijken: twee.\n\nLet op bij het nakijken: kijk goed.\n'
  const q42 = 'lessen/UX-user/UX1-effect/Q4.2-bronnen'
  for (const f of ['lesplan.md', 'slides.md', 'werkblad.md']) site.zet(`${q42}/${f}`, site.lees(`lessen/UX-user/UX1-effect/UX1.1-voelen/${f}`) + tekst)
  site.zet('curriculum.md', site.lees('curriculum.md').replace('| UX1.1 |', '| Q4.2 | Bronnen | hv |\n| UX1.1 |'))
  site.zet(`${B11}/werkblad.md`, `# Werkblad\n${tekst}`)
  assert.equal(site.bouw('--zonder-pdf', '--alleen', 'Q4.2').status, 0)
  assert.doesNotMatch(site.pagina('/les/Q4.2/'), /nog niet gecontroleerd|class="melding"/)
  assert.match(site.pagina('/dia/Q4.2/'), /\nnakijken: een/)
  assert.match(site.pagina('/les/B1.1/werkblad/'), /staan 2 beweringen die nog niet met een bron zijn gecontroleerd/)
  assert.match(site.pagina('/les/B1.1/werkblad/'), /Let op bij het nakijken: kijk goed/)
})

test('een onbekende lescode of eindterm stopt de bouw', (t) => {
  const site = proef(t)
  assert.match(site.bouw('--alleen', 'B8.8').log, /onbekende les B8\.8/)
  const plan = 'lessen/B-grondslagen/B1-slim-zoeken/B1.2-twee/lesplan.md'
  site.zet(plan, site.lees(plan).replace('B1 (gebruiken)', 'B8 (gebruiken)'))
  const run = site.bouw('--zonder-dia', '--zonder-pdf')
  assert.equal(run.status, 1)
  assert.match(run.log, /eindterm B8 staat niet in eindtermen\.json/)
})

test('werkbladen: elke les krijgt een pdf van zijn eigen pagina, alleen opnieuw als die verandert', (t) => {
  const site = proef(t)
  site.zet('node_modules/playwright-chromium/index.js', NEPBROWSER)
  const run = site.bouw('--zonder-dia')
  assert.equal(run.status, 0, run.log)
  assert.match(run.log, /pdf's: 6 te maken, 0 ongewijzigd/)
  const pdf = site.pagina('/les/B1.1/werkblad-B1.1.pdf')
  assert.ok(pdf.startsWith('https://informatica.cashil.dev/les/B1.1/werkblad/\n200 text/html; charset=utf-8 <!doctype html>'))
  assert.match(pdf, /\n200 font\/woff2 gabarito\ngeblokkeerd\n404 /)
  assert.match(pdf, /<span>B1\.1 Tellen &amp; zo · informatica\.cashil\.dev · CC BY-NC-SA 4\.0<\/span>/)
  assert.match(site.bouw('--zonder-dia').log, /pdf's: 0 te maken, 6 ongewijzigd/)
  site.zet(`${B11}/werkblad.md`, '# Werkblad\n\n## Opdracht 1\n\nAnders.\n')
  assert.match(site.bouw('--zonder-dia').log, /pdf's: 1 te maken, 5 ongewijzigd/)
  assert.match(site.pagina('/les/B1.1/werkblad-B1.1.pdf'), /Anders\./)
})

test('visualisaties: opnieuw gebouwd als een onderdeel, de verkenner of een pagina verandert', (t) => {
  const site = proef(t)
  const bouwt = () => /visualisaties: 2 bouwen/.test(site.bouw('--zonder-dia', '--zonder-pdf').log)
  assert.equal(bouwt(), true)
  assert.equal(bouwt(), false)
  for (const pad of [`${B11}/components/Spoor.vue`, `${B11}/components/hulp.ts`, 'scripts/vis/main.ts', 'addon/components/Kubus3D.vue']) {
    site.zet(pad, 'anders')
    assert.equal(bouwt(), true, pad)
  }
  site.zet(`${B11}/verkennen.json`, site.lees(`${B11}/verkennen.json`).replace('"doel":37', '"doel":38'))
  assert.equal(bouwt(), true)
  site.zet(`${B11}/verkennen.json`, site.lees(`${B11}/verkennen.json`).replace('"Spoor"', '"Weg"'))
  assert.match(site.bouw('--zonder-dia', '--zonder-pdf').log, /B1\.1 verkennen\.json: component Weg bestaat niet/)
})
