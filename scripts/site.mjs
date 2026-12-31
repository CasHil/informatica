#!/usr/bin/env node
// Build the public lesson site into dist/site/ (deploy with scripts/publiceer.mjs).
//   node scripts/site.mjs                 all lessons; decks are rebuilt only when a lesson,
//                                         the addon, the theme or the options changed
//   node scripts/site.mjs --alleen B1.3,D1.5   only these lessons (for a quick look)
//   node scripts/site.mjs --zonder-dia    skip the Slidev decks
//   node scripts/site.mjs --zonder-pdf    skip the worksheet PDFs
//   node scripts/site.mjs --opnieuw       ignore the deck cache
//   node scripts/site.mjs --taken 4       number of deck builds at once
// Options live in site.json: answer keys on/off, how `nakijken:` notes show, the font
// and the licence. Lessons are read, never changed; each deck is built from a temporary
// copy `.site-slides.md` next to its slides.md so relative theme and addon paths still work.
import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { cpus } from 'node:os'
import { basename, dirname, extname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { visVan } from './vis-data.mjs'
import { bouwVis } from './vis-bouw.mjs'
import { kiesChromium } from './chromium.mjs'
import { THEMA } from './paden.mjs'
import { KOP, PORTFOLIO, PRIVACY, kopDeel } from './kop.mjs'
import { ditLeerJe, hintsBijOpdrachten, koppelInhoud, koppelTijdlijn, metFeiten, stapelTabellen, splitsVraag, vouwDeel, zonderTags } from './lesopbouw.ts'
import { leesToetsen } from './toets/bank.ts'
import { bouwToetsen, toetsLijst, toetsPaden } from './toets/paginas.ts'
import { eindtermenLijst, eindtermenVanLes, introVanLesplan, leesDomein, linkLessen, voorkennisLijst } from './eindtermen.ts'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(join(root, 'package.json'))
const MarkdownIt = require('markdown-it')
const config = JSON.parse(readFileSync(join(root, 'site.json'), 'utf8'))
// The eindtermen in SLO's own words, each with the page they come from.
const slo = JSON.parse(readFileSync(join(root, 'eindtermen.json'), 'utf8'))
const uit = join(root, 'dist', 'site')
const cachePad = join(root, 'dist', 'site-cache.json')
const theme = THEMA
const addon = join(root, 'addon')
// Bump when the deck build or its post-processing changes, so cached decks are rebuilt.
const DIA_VERSIE = 3

const args = process.argv.slice(2)
const optie = (naam) => {
  const i = args.indexOf(naam)
  return i >= 0 ? args[i + 1] : undefined
}
const alleen = optie('--alleen')?.split(',').map((s) => s.trim()).filter(Boolean)
const zonderDia = args.includes('--zonder-dia')
const zonderPdf = args.includes('--zonder-pdf')
const opnieuw = args.includes('--opnieuw')
const taken = Number(optie('--taken')) || Math.max(1, Math.min(6, Math.floor(cpus().length / 2)))

// One updating line on a terminal, a line per 25 items in a log.
const voortgang = (klaar, start) => {
  const tekst = `  ${klaar} klaar, ${Math.round((Date.now() - start) / 1000)} s`
  if (process.stdout.isTTY) process.stdout.write(`\r${tekst}`)
  else if (klaar % 25 === 0) console.log(tekst)
}
const posixPad = (p) => p.split(sep).join('/')
const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// ---------- lessons and the curriculum map ----------

function vindLessen(dir, lijst = []) {
  for (const naam of readdirSync(dir).toSorted()) {
    const pad = join(dir, naam)
    if (naam === 'node_modules' || !statSync(pad).isDirectory()) continue
    if (existsSync(join(pad, 'slides.md'))) lijst.push({ code: naam.split('-')[0], map: pad })
    else vindLessen(pad, lijst)
  }
  return lijst
}

const lessen = vindLessen(join(root, 'lessen'))
const perCode = new Map(lessen.map((l) => [l.code, l]))
const perMap = new Map(lessen.map((l) => [l.map, l]))

// "B1-algoritmen" -> "B1 Algoritmen": the unit name comes from the lesson's parent folder.
function unitVan(les) {
  const [code, ...rest] = basename(dirname(les.map)).split('-')
  const naam = rest.join(' ')
  return { code, naam: naam ? naam[0].toUpperCase() + naam.slice(1) : '' }
}

// Domains of curriculum.md in order: kern (### headings), then keuzethema's (#### headings
// under "### Groep 1" and "### Groep 2"). A domain's slug and letter come from its lesson
// codes, so "P: User experience" (codes UX) does not collide with the eindproject P.
function groepNa(diepte, kop, groep) {
  if (diepte === '##') {
    if (/kernprogramma/i.test(kop)) return 'kern'
    return /keuzethema/i.test(kop) ? 'keuze' : null
  }
  const nummer = kop.match(/^Groep (\d)/)?.[1]
  return groep && nummer ? `keuze${nummer}` : groep
}

function domeinUitKop(kop, groep) {
  const m = kop.match(/^[A-Z]+: (.*?)(?: \((.*)\))?$/)
  return m && { naam: m[1], groep, intro: [], rijen: [] }
}

function voegRegelToe(domein, regel) {
  if (!domein) return
  const cellen = regel.split('|').slice(1, -1).map((c) => c.trim())
  if (cellen.length >= 3 && perCode.has(cellen[0])) {
    domein.rijen.push({ code: cellen[0], titel: cellen[1].replace(/^\[(.*)\]\(.*\)$/, '$1'), niveau: cellen.at(-1) })
  } else if (!regel.startsWith('|') && !domein.rijen.length) domein.intro.push(regel)
}

function leesDomeinen(tekst) {
  const domeinen = []
  let groep = null
  let domein = null
  for (const regel of tekst.split('\n')) {
    const [, diepte, kop] = regel.match(/^(#{2,4}) (.*)$/) ?? []
    if (!diepte) {
      voegRegelToe(domein, regel)
      continue
    }
    const nieuweGroep = groepNa(diepte, kop, groep)
    const isGroepKop = diepte === '##' || /^Groep \d/.test(kop)
    domein = groep && !isGroepKop ? domeinUitKop(kop, groep) : null
    groep = nieuweGroep
    if (domein) domeinen.push(domein)
  }
  return domeinen.filter((d) => d.rijen.length)
}

function leesCurriculum() {
  return leesDomeinen(readFileSync(join(root, 'curriculum.md'), 'utf8')).map((d) => {
    const letter = d.rijen[0].code.match(/^[A-Z]+/)[0]
    // lessen/<domein>/domein.md: the written introduction, what to arrange first, a line per unit.
    const bestand = join(perCode.get(d.rijen[0].code).map, '..', '..', 'domein.md')
    const start = existsSync(bestand) ? leesDomein(readFileSync(bestand, 'utf8')) : null
    return { ...d, letter, slug: letter.toLowerCase(), intro: d.intro.join('\n').trim(), bestand, start }
  })
}

const domeinen = leesCurriculum()
const volgorde = []
const info = new Map()
for (const d of domeinen) {
  for (const r of d.rijen) {
    if (info.has(r.code)) continue
    volgorde.push(r.code)
    info.set(r.code, { ...r, domein: d, unit: unitVan(perCode.get(r.code)) })
  }
}
const zonderDomein = lessen.filter((l) => !info.has(l.code)).map((l) => l.code)
if (zonderDomein.length) console.warn(`lessen die niet in curriculum.md staan (niet op de site): ${zonderDomein.join(', ')}`)
const opSite = lessen.filter((l) => info.has(l.code))
// Visualisations with their own page (/visualisaties/<code>/<slug>/), from each lesson's verkennen.json.
const visPerLes = new Map(opSite.map((l) => [l.code, visVan(l, join(root, 'addon', 'components')).paginas]))
const visAlle = volgorde.flatMap((c) => visPerLes.get(c) ?? [])
const visPad = (v) => `/visualisaties/${v.code}/${v.slug}/`
const niveauTekst = (n) => ({ hv: 'havo en vwo', h: 'havo', v: 'vwo' })[n] ?? n
const toetsMap = join(root, 'toetsen')
const niveausVanLes = new Map([...info].map(([code, i]) => [code, [i.niveau.split(' ')[0].includes('h') && 'havo', i.niveau.split(' ')[0].includes('v') && 'vwo'].filter(Boolean)]))
const toetsdomeinen = leesToetsen(toetsMap, domeinen.map((d) => ({ ...d, units: Object.fromEntries(d.rijen.map((r) => [info.get(r.code).unit.code, info.get(r.code).unit.naam])) })), niveausVanLes)

const telNiveau = (rijen, letter) => rijen.filter((r) => r.niveau.split(' ')[0].includes(letter)).length

// ---------- `nakijken:` notes ----------

// A note is "nakijken:" as a label. "Let op bij het nakijken:" (marking student work) and a
// quoted "nakijken:" (lessons that teach students to mark doubt) are not notes.
const NAKIJKEN = /\*\*nakijken:\*\*|(?<!het |kan |["'“‘])\bnakijken:/g
// In Q4.2 students learn to write "nakijken:" themselves: those are the exercise, not claims.
const OEFENING = new Set(['Q4.2'])
function nakijkenHtml(md, code) {
  if (config.nakijken !== 'markeer' || OEFENING.has(code)) return md
  return md.replace(NAKIJKEN, '<span class="nakijken">nog niet gecontroleerd:</span>')
}
function nakijkenNotities(md, code) {
  if (config.nakijken !== 'markeer' || OEFENING.has(code)) return md
  return md.replace(NAKIJKEN, 'NOG NIET GECONTROLEERD:')
}
const telNakijken = (md, code) => (OEFENING.has(code) ? 0 : (md.match(NAKIJKEN) || []).length)

// ---------- Markdown to HTML, with links rewritten to site paths ----------

const TOEGESTAAN = new Set(['sup', 'sub', 'br', 'b', 'i', 'em', 'strong', 'span', 'div', 'p', 'a',
  'details', 'summary', 'kbd', 'small', 'u', 'img', 'table', 'thead', 'tbody', 'tr', 'td', 'th',
  'ul', 'ol', 'li', 'code', 'pre', 'mark', 'hr'])
const md = new MarkdownIt({ html: true, linkify: false, typographer: false })
const veiligeHtml = (html) => html.replace(/<\/?([a-zA-Z][\w-]*)[^>]*>/g, (tag, naam) =>
  TOEGESTAAN.has(naam.toLowerCase()) && !/\son\w+=/i.test(tag) ? tag : esc(tag))
md.renderer.rules.html_inline = (t, i) => veiligeHtml(t[i].content)
md.renderer.rules.html_block = (t, i) => veiligeHtml(t[i].content)
// Wide tables and code scroll sideways; tabindex lets keyboard users scroll them too (WCAG 2.1.1).
md.renderer.rules.table_open = () => '<div class="tabel" tabindex="0" role="region" aria-label="Tabel, schuif opzij voor de rest"><table>\n'
const standaardFence = md.renderer.rules.fence
md.renderer.rules.fence = (...fence) => standaardFence(...fence).replace(/^<pre/, '<pre tabindex="0"')
md.renderer.rules.table_close = () => '</table></div>\n'
const standaardLink = md.renderer.rules.link_open ?? ((t, i, o, ...rest) => rest[1].renderToken(t, i, o))
md.renderer.rules.link_open = (tokens, i, opties, ...rest) => {
  const [env] = rest
  const href = tokens[i].attrGet('href')
  const doel = siteLink(href, env)
  env.stapel.push(doel === null)
  if (doel === null) return ''
  tokens[i].attrSet('href', doel)
  if (/^https?:/.test(doel)) tokens[i].attrSet('rel', 'noopener')
  return standaardLink(tokens, i, opties, ...rest)
}
md.renderer.rules.link_close = (tokens, i, opties, ...[env, self]) =>
  (env.stapel.pop() ? '' : self.renderToken(tokens, i, opties))
md.renderer.rules.image = (tokens, i, opties, ...[env, self]) => {
  const doel = siteLink(tokens[i].attrGet('src'), env)
  if (doel === null) return esc(tokens[i].content)
  tokens[i].attrSet('src', doel)
  tokens[i].attrSet('loading', 'lazy')
  return self.renderToken(tokens, i, opties)
}

const kopieer = new Map() // site path -> source file
const pdfs = [] // lesson codes with a worksheet
const ontbrekend = []

const VASTE_PAGINAS = { 'curriculum.md': '/#domeinen', 'zo-werken-de-lessen.md': '/lesmodel/', 'bronnen.md': '/bronnen/', 'README.md': '/' }

function lesBij(pad) {
  let map = pad
  while (map.startsWith(join(root, 'lessen')) && !perMap.has(map)) map = dirname(map)
  return perMap.get(map)
}

const lesPaginaPaden = (code) => ({
  '': `/les/${code}/`, 'lesplan.md': `/les/${code}/`, 'werkblad.md': `/les/${code}/werkblad/`,
  'slides.md': `/dia/${code}/`,
  'antwoorden.md': config.antwoorden ? `/les/${code}/antwoorden/` : null,
})

function sitePadVan(doel, herkomst) {
  const rel = posixPad(relative(root, doel))
  if (VASTE_PAGINAS[rel]) return VASTE_PAGINAS[rel]
  const les = rel.startsWith('lessen/') ? lesBij(doel) : null
  if (!les) return null
  const binnen = posixPad(relative(les.map, doel))
  const paden = lesPaginaPaden(les.code)
  if (binnen in paden) return paden[binnen]
  if (binnen.startsWith('components/') || binnen.endsWith('.vue')) return null
  if (!existsSync(doel) || statSync(doel).isDirectory()) {
    ontbrekend.push(herkomst)
    return null
  }
  const sitePad = `/les/${les.code}/${binnen}`
  kopieer.set(sitePad, doel)
  return sitePad
}

// Map a link in a Markdown file to a site path; null drops the link and keeps its text.
function siteLink(href, env) {
  if (!href || /^(https?:|mailto:|#)/.test(href)) return href
  if (/^[a-z]+:/i.test(href)) return null
  const [pad, fragment] = href.split('#')
  const doel = resolve(dirname(env.bestand), decodeURI(pad))
  if (!doel.startsWith(root + sep)) return null
  const sitePad = sitePadVan(doel, `${posixPad(relative(root, env.bestand))}: ${href}`)
  return sitePad === null || !fragment || sitePad.includes('#') ? sitePad : `${sitePad}#${fragment}`
}

// Casper's own `[open: ...]` markers are notes to himself, not for readers.
const zonderOpen = (tekst) => tekst.replace(/\s*\*\*\[open:[^\]]*\]\*\*/g, '').replace(/\s*\[open:[^\]]*\]/g, '')
const render = (tekst, bestand, code) => md.render(nakijkenHtml(zonderOpen(tekst), code), { bestand, stapel: [] })

// ---------- page shell ----------

const CSS_VERSIE = createHash('sha256').update(readFileSync(join(root, 'scripts', 'site.css'))).update(readFileSync(fileURLToPath(import.meta.url))).digest('hex').slice(0, 8)
const lic = config.licentie
const licentieZin = `Gedeeld onder <a rel="license" href="${esc(lic.url)}">${esc(lic.naam)}</a>: gebruiken, aanpassen en delen mag, met naamsvermelding${/NC/.test(lic.naam) ? ', niet commercieel' : ''}${/SA/.test(lic.naam) ? ' en onder dezelfde licentie' : ''}.`

// The tab bar of a lesson works like the navigation on cashil.dev: a sunflower pill slides to
// the tab you pick, 560ms per tab on cubic-bezier(0.32, 0.72, 0, 1) (see .pil in site.css),
// and the part changes in place, with its own URL and title. Back and forward work too.
// Nothing moves on first load. With reduced motion the pill jumps.
const TABS = `(()=>{
const kies=(nav,deel,url,push)=>{const tabs=[...nav.querySelectorAll('a[data-deel]')];const k=tabs.findIndex((a)=>a.dataset.deel===deel);if(k<0)return false
const van=nav.dataset.pos!==undefined?+nav.dataset.pos:+nav.style.getPropertyValue('--at')
nav.style.setProperty('--move-time',Math.round(220+340*Math.min(1,Math.abs(k-van)))+'ms')
nav.style.setProperty('--pos',k);nav.dataset.pos=k
tabs.forEach((a,j)=>{if(j===k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
document.querySelectorAll('.deel[data-deel]').forEach((d)=>{d.hidden=d.dataset.deel!==deel})
document.title=tabs[k].dataset.titel;document.body.className=deel
if(push)history.pushState({deel},'',url);return true}
addEventListener('click',(e)=>{const a=e.target.closest&&e.target.closest('.tabs a[data-deel]')
if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
if(a.getAttribute('aria-current')==='page'){e.preventDefault();return}
if(kies(a.closest('.tabs'),a.dataset.deel,a.href,true))e.preventDefault()})
addEventListener('popstate',()=>{const nav=document.querySelector('.tabs');if(!nav)return
const a=[...nav.querySelectorAll('a[data-deel]')].find((x)=>new URL(x.href).pathname===location.pathname);if(a)kies(nav,a.dataset.deel,a.href,false)})
const toonDoel=()=>{const doel=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(!doel)return
const vouw=doel.closest('details')||doel.querySelector(':scope > details');if(vouw&&!vouw.open){vouw.open=true;doel.scrollIntoView()}}
addEventListener('hashchange',toonDoel);addEventListener('DOMContentLoaded',toonDoel)
addEventListener('click',(e)=>{const a=e.target.closest&&e.target.closest('.lesplan-raam a[href^="#"]');if(a&&a.hash===location.hash)toonDoel()})
const dicht=()=>document.querySelectorAll('.lp-vouw:not([open])');let voorPrint=[]
addEventListener('beforeprint',()=>{voorPrint=[...dicht()];voorPrint.forEach((d)=>{d.open=true})})
addEventListener('afterprint',()=>voorPrint.forEach((d)=>{d.open=false}))
addEventListener('DOMContentLoaded',()=>{const inh=document.querySelector('.inhoud');if(inh&&'IntersectionObserver' in window){const links=new Map([...inh.querySelectorAll('a')].map((a)=>[a.hash.slice(1),a]))
const zicht=new Set();const io=new IntersectionObserver((es)=>{es.forEach((e)=>e.isIntersecting?zicht.add(e.target.id):zicht.delete(e.target.id))
const eerste=[...links.keys()].find((id)=>zicht.has(id));if(eerste)links.forEach((a,id)=>{if(id===eerste)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})},{rootMargin:'0px 0px -55% 0px'})
document.querySelectorAll('.lp-deel').forEach((d)=>io.observe(d))}})
})()`

function pagina({ titel, inhoud, klasse = '', beschrijving = '', kopExtra = '' }) {
  return `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titel)}</title>
${beschrijving ? `<meta name="description" content="${esc(beschrijving)}">\n` : ''}<link rel="preload" href="/fonts/bricolage-grotesque-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css?v=${CSS_VERSIE}">
<script>${TABS}</script>
${kopExtra}</head>
<body class="${klasse}">
${KOP}
<main>
${inhoud}
</main>
<footer class="voet">
<p>Lessen van <a href="${PORTFOLIO}" hreflang="nl">Casper Hildebrand</a>. ${licentieZin} <a href="${PRIVACY}" hreflang="nl">Privacy</a>.</p>
</footer>
</body>
</html>
`
}

function schrijf(sitePad, html) {
  const deel = kopDeel(sitePad)
  html = html.replace(/<a data-kop href="([^"]+)">/g, (_, href) => `<a href="${href}"${href === deel ? ' aria-current="page"' : ''}>`)
  const doel = join(uit, ...sitePad.split('/').filter(Boolean), sitePad.endsWith('/') ? 'index.html' : '')
  mkdirSync(dirname(doel), { recursive: true })
  writeFileSync(doel, html)
}

const anker = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const lessenTekst = (n) => `${n} ${n === 1 ? 'les' : 'lessen'}`
function aantallen(rijen) {
  const h = telNiveau(rijen, 'h')
  const v = telNiveau(rijen, 'v')
  return h === v ? `${lessenTekst(rijen.length)}, havo en vwo` : `havo ${h} lessen, vwo ${v}`
}
const leerdoelVan = (code) => {
  const pad = join(perCode.get(code).map, 'werkblad.md')
  return existsSync(pad) ? ditLeerJe(readFileSync(pad, 'utf8')) : ''
}
const leerRegel = (code) => {
  const zin = leerdoelVan(code)
  return zin && `<small>${md.renderInline(zin, { stapel: [] })}</small>`
}
const lesRij = (r) => `<li><a href="/les/${r.code}/"><span class="code">${esc(r.code)}</span><span class="naam">${esc(r.titel)}${leerRegel(r.code)}</span>${r.niveau.startsWith('hv') ? '' : `<span class="niveau">${esc(niveauTekst(r.niveau.split(' ')[0]))}</span>`}</a></li>`

// ---------- lesson plan and worksheet layout ----------

// A lesson plan is read by a teacher in a hurry, a worksheet by a student. Both are plain
// Markdown in the repo; here they get the structure that makes them scannable:
// - lesplan: the header table becomes a facts card (Code and Gemaakt door left out: the panel
//   and the repo already say them), every ## part becomes a section with a contents list,
//   the "Lesverloop" table becomes a timeline, and a lead-in "**Slide 8, 6 minuten.**" becomes
//   two chips.
// - werkblad: every ## Opdracht becomes a card, and "**a.**" at the start of a paragraph a
//   letter badge.
const cellen = (rij) => [...rij.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((m) => m[1].trim())
const rijen = (tabel) => [...tabel.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) => cellen(m[1]))

function feitenKaart(html) {
  return html.replace(/<div class="tabel"[^>]*><table>\s*<thead>\s*<tr>\s*<th><\/th>\s*<th><\/th>\s*<\/tr>\s*<\/thead>([\s\S]*?)<\/table><\/div>/, (_, body) => {
    const weg = new Set(['Code', 'Gemaakt door', 'Domein', 'Duur'])
    const items = rijen(body).filter(([k]) => k && !weg.has(zonderTags(k)))
      .map(([k, v]) => {
        const naam = zonderTags(k)
        if (naam === 'Eindtermen') return `<div class="breed"><dt>Eindtermen bij SLO</dt><dd>${eindtermenLijst(v, slo.eindtermen)}</dd></div>`
        const waarde = linkLessen(naam === 'Voorkennis' ? voorkennisLijst(v) : v, (c) => info.has(c))
        return `<div${naam === 'Voorkennis' || naam === 'Niveau' ? ' class="breed"' : ''}><dt>${naam}</dt><dd>${waarde}</dd></div>`
      }).join('')
    return `<dl class="feitenkaart">${items}</dl>`
  })
}

function tijdlijn(html) {
  return html.replace(/<div class="tabel"[^>]*><table>\s*<thead>\s*<tr>\s*<th>Tijd<\/th>([\s\S]*?)<\/table><\/div>/, (heel) => {
    const [kop, ...rest] = rijen(heel)
    const kol = (naam) => kop.findIndex((k) => new RegExp(naam, 'i').test(zonderTags(k)))
    const [fase, slide, docent, leerling] = [kol('^fase'), kol('^slide'), kol('docent'), kol('leerling')]
    if (fase < 0 || docent < 0) return heel
    const items = rest.map((r) => `<li><span class="tijd">${r[0]}</span><div class="stap"><p class="fase">${r[fase]}${slide >= 0 && r[slide] ? ` <span class="chip">${/\d\D+\d/.test(r[slide]) ? 'slides' : 'slide'} ${r[slide]}</span>` : ''}</p><p><span class="wie">Docent</span> ${r[docent]}</p>${leerling >= 0 ? `<p><span class="wie">Leerling</span> ${r[leerling]}</p>` : ''}</div></li>`).join('')
    return `<ol class="tijdlijn">${items}</ol><p class="waarom"><a href="/lesmodel/">Waarom deze volgorde?</a></p>`
  })
}

const chipsMoment = (html) => html.replace(/<p><strong>(Slides? [^<,]+?)(?:, (\d+(?:[,.]\d+)?) minuten?)?\.<\/strong>\s*/g,
  (_, slide, min) => `<p class="moment"><span class="chip">${slide.replace(/^Slide (?=\d+(?:,| en| tot) )/, 'Slides ')}</span>${min ? `<span class="chip zacht">${min} min</span>` : ''} `)

function secties(html, klasse, vouw = (deel) => deel) {
  const delen = html.split(/(?=<h2>)/)
  const voor = delen[0].startsWith('<h2>') ? '' : delen.shift()
  // A teacher gathers the material before the lesson, so it comes right after the goals.
  const materiaal = delen.findIndex((d) => d.startsWith('<h2>Materiaal</h2>'))
  if (materiaal > 1) delen.splice(1, 0, ...delen.splice(materiaal, 1))
  const gebruikt = new Set()
  const lijst = []
  const body = delen.map((d) => {
    const titel = zonderTags(d.match(/<h2>([\s\S]*?)<\/h2>/)[1])
    let id = anker(titel) || 'deel'
    while (gebruikt.has(id)) id += '-2'
    gebruikt.add(id)
    lijst.push([id, titel])
    return `<section class="${klasse}" id="${esc(id)}" aria-labelledby="${esc(id)}-kop">${vouw(d.replace('<h2>', `<h2 id="${esc(id)}-kop">`), id)}</section>`
  }).join('\n')
  return { voor, body, lijst }
}

function lesplanHtml(html) {
  const { voor, body, lijst } = secties(chipsMoment(stapelTabellen(tijdlijn(feitenKaart(html)))), 'lp-deel', vouwDeel)
  const inhoud = `<nav class="inhoud" aria-label="Inhoud van het lesplan"><p>In dit lesplan</p><ol>${lijst.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></nav>`
  return `<div class="lesplan-raam">${inhoud}<div class="lp-kolom">${metFeiten(voor, koppelTijdlijn(body))}</div></div>`
}

function werkbladHtml(html, code) {
  const letters = html.replace(/<p><strong>([a-h])\.<\/strong>\s*/g, '<p class="deelvraag"><span class="letterbol" aria-label="Vraag $1">$1</span> ')
  const { voor, body } = secties(letters, 'wb-opdracht')
  return hintsBijOpdrachten(voor + body, `${code} werkblad.md`)
}

// ---------- lesson pages ----------

const werkbladPdf = (code) => `/les/${code}/werkblad-${code}.pdf`

const GEEN_DOWNLOAD = new Set(['verkennen.json', 'style.css'])

function nakijkMelding(n) {
  if (!n || config.nakijken !== 'markeer') return ''
  return `<p class="melding">Op deze pagina ${n === 1 ? 'staat één bewering' : `staan ${n} beweringen`} die nog niet met een bron ${n === 1 ? 'is' : 'zijn'} gecontroleerd. Ze zijn <span class="nakijken">gemarkeerd</span>.</p>`
}

function bestandenLijst(code, bestanden) {
  if (!bestanden.length) return ''
  return `<section class="bestanden"><h2>Bestanden bij deze les</h2><ul class="lijst">${bestanden.map((f) => `<li><a href="/les/${code}/${encodeURI(f)}" download><span class="naam">${esc(f)}</span></a></li>`).join('')}</ul></section>`
}

function lesPaginas(les) {
  const { code, map } = les
  const i = info.get(code)
  const plek = volgorde.indexOf(code)
  const vorige = volgorde[plek - 1]
  const volgende = volgorde[plek + 1]
  const delen = [
    ['lesplan', 'Lesplan', 'lesplan.md', `/les/${code}/`],
    ['werkblad', 'Werkblad', 'werkblad.md', `/les/${code}/werkblad/`],
    ...(config.antwoorden ? [['antwoorden', 'Antwoorden', 'antwoorden.md', `/les/${code}/antwoorden/`]] : []),
  ].filter(([, , bestand]) => existsSync(join(map, bestand)))
  const extra = readdirSync(map).filter((n) => statSync(join(map, n)).isFile() && !/\.(md|vue|ts)$/.test(n) && !GEEN_DOWNLOAD.has(n) && !n.startsWith('.'))
  for (const n of extra) kopieer.set(`/les/${code}/${n}`, join(map, n))
  const heeftWerkblad = delen.some(([s]) => s === 'werkblad')
  const vis = visPerLes.get(code) ?? []
  if (heeftWerkblad) pdfs.push(code)
  // The introduction of the lesson plan opens the page, above the tabs.
  const intro = introVanLesplan(readFileSync(join(map, 'lesplan.md'), 'utf8'))
  const lead = intro ? `<div class="lead">${render(intro, join(map, 'lesplan.md'), code)}</div>\n` : ''

  const titelVan = (label) => `${code} ${i.titel}: ${label.toLowerCase()} | ${config.titel}`
  // Every page of a lesson holds all its parts; the tab bar switches between them in place, so
  // the pill can slide as on cashil.dev. Without JavaScript the tabs are plain links.
  const opmaak = { lesplan: lesplanHtml, werkblad: werkbladHtml, antwoorden: (html) => koppelInhoud(html, anker) }
  const delenHtml = delen.map(([sleutel, , bestand]) => {
    const tekst = readFileSync(join(map, bestand), 'utf8').replace(intro, '')
    const melding = nakijkMelding(telNakijken(tekst, code))
    const bestanden = sleutel === 'lesplan' ? bestandenLijst(code, extra) : ''
    const rtti = sleutel === 'antwoorden' && /\((R|T1|T2|I)\)/.test(tekst)
      ? '<p class="melding">Achter elke opdracht staat het niveau (RTTI): <b>R</b> reproductie, <b>T1</b> toepassen zoals geoefend, <b>T2</b> toepassen in een nieuwe situatie, <b>I</b> inzicht.</p>' : ''
    return [sleutel, `${melding}${rtti}
<article class="tekst ${sleutel}-tekst">
${opmaak[sleutel](render(tekst, join(map, bestand), code), code)}
</article>
${bestanden}`]
  })
  const buur = (c, rel) => (c ? `<a href="/les/${c}/" rel="${rel}"><small>${rel === 'prev' ? 'Vorige les' : 'Volgende les'}</small><span class="code">${esc(c)}</span> ${esc(info.get(c).titel)}</a>` : '<span></span>')

  delen.forEach(([sleutel, label, , sitePad], hier) => {
    const tabs = delen.map(([s, l, , p]) => `<a href="${p}" data-deel="${s}" data-titel="${esc(titelVan(l))}"${s === sleutel ? ' aria-current="page"' : ''}>${l}</a>`).join('')
    const labels = delen.map(([, l]) => `<span>${l}</span>`).join('')
    const inhoud = `<section class="paneel les">
<p class="pad"><a href="/domein/${i.domein.slug}/">${esc(i.domein.letter)} ${esc(i.domein.naam)}</a> <span aria-hidden="true">/</span> ${esc(i.unit.code)} ${esc(i.unit.naam)}</p>
<h1><span class="code">${esc(code)}</span> ${esc(i.titel)}</h1>
<p class="feiten">${esc(niveauTekst(i.niveau.split(' ')[0]))}, 50 minuten</p>
<div class="acties"><a class="knop vol" href="/dia/${code}/">Dia's openen</a>${heeftWerkblad ? `<a class="knop rand" href="${werkbladPdf(code)}" download>Werkblad als pdf</a>` : ''}</div>
${lead}
${vis.length ? `<div class="zelf"><p>Zelf proberen</p><ul>${vis.map((v) => `<li><a href="${visPad(v)}">${esc(v.titel)}</a></li>`).join('')}</ul></div>` : ''}
</section>
<nav class="tabs" aria-label="Onderdelen van de les" style="--count:${delen.length};--at:${hier}"><div class="tabs-rij">${tabs}</div><div class="pil" aria-hidden="true"><div class="pil-labels">${labels}</div></div></nav>
${delenHtml.map(([s, html]) => `<div class="deel" data-deel="${s}"${s === sleutel ? '' : ' hidden'}>
${html}
</div>`).join('\n')}
<nav class="buren" aria-label="Andere lessen">${buur(vorige, 'prev')}${buur(volgende, 'next')}</nav>`
    schrijf(sitePad, pagina({
      titel: titelVan(label),
      beschrijving: `${label} bij les ${code} ${i.titel}, informatica ${niveauTekst(i.niveau.split(' ')[0])}. ${leerdoelVan(code)}`.trim(),
      klasse: sleutel,
      inhoud,
    }))
  })
}

// ---------- home, domains, lesmodel and bronnen ----------

function domeinRij(d) {
  return `<li><a href="/domein/${d.slug}/"><span class="letter">${esc(d.letter)}</span><span class="naam">${esc(d.naam)}<small>${aantallen(d.rijen)}</small></span></a></li>`
}

// Search on the home page. Every word must occur in code, title, unit or domain (accents and
// case ignored). A code match ranks first, then a title match. Enter opens the first result.
const ZOEK_LES = `(() => {
  const vorm = document.querySelector('.zoek-les'); if (!vorm) return
  const veld = document.getElementById('les-zoek')
  const uit = document.getElementById('zoek-uit'), lijst = uit.querySelector('ul'), tel = document.getElementById('les-tel')
  const rest = document.getElementById('domeinen')
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '')
  const lessen = JSON.parse(document.getElementById('les-data').textContent).map(([c, t, h, n]) => ({ c, t, n, h: norm(h), tn: norm(t), cn: norm(c) }))
  const MAX = 30
  let eerste = null
  vorm.hidden = false
  const zoek = () => {
    const q = norm(veld.value.trim())
    const woorden = q.split(/\\s+/).filter(Boolean)
    if (!woorden.length) { uit.hidden = true; rest.hidden = false; eerste = null; return }
    const score = (l) => (l.cn === q ? 0 : l.cn.startsWith(q) ? 1 : l.tn.includes(q) ? 2 : 3)
    const hits = lessen.filter((l) => woorden.every((w) => l.h.includes(w))).sort((a, b) => score(a) - score(b))
    eerste = hits[0] ?? null
    const deel = (klasse, tekst) => Object.assign(document.createElement('span'), { className: klasse, textContent: tekst })
    lijst.replaceChildren(...hits.slice(0, MAX).map((l) => {
      const a = Object.assign(document.createElement('a'), { href: '/les/' + l.c + '/' })
      a.append(deel('code', l.c), deel('naam', l.t), ...(l.n ? [deel('niveau', l.n)] : []))
      const li = document.createElement('li'); li.append(a); return li
    }))
    tel.textContent = hits.length === 0 ? 'Geen les gevonden. Probeer een ander woord of een code als B1.3.' : hits.length === 1 ? 'Eén les.' : hits.length > MAX ? hits.length + ' lessen; de eerste ' + MAX + ' staan hier. Typ verder om minder te zien.' : hits.length + ' lessen.'
    uit.hidden = false; rest.hidden = true
  }
  veld.addEventListener('input', zoek)
  // On a phone the keyboard covers half the screen: bring the field to the top so the matches show below it.
  veld.addEventListener('focus', () => { if (innerWidth < 640) vorm.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) })
  vorm.addEventListener('submit', (e) => { e.preventDefault(); if (eerste) location.href = '/les/' + eerste.c + '/' })
  if (veld.value) zoek()
})()`

// The eindtermen of a domain. The lesson codes UX belong to domain P of the examenprogramma, the
// eindproject (P) to domain A, and the start lessons name their own.
function eindtermenVanDomein(d) {
  if (d.slug === 's') return [...new Set(d.rijen.flatMap((r) => eindtermenVanLes(readFileSync(join(perCode.get(r.code).map, 'lesplan.md'), 'utf8').match(/^\| \*\*Eindtermen\*\* \| (.*) \|$/m)[1]).map((e) => e.code)))]
  const letter = { UX: 'P', P: 'A' }[d.letter] ?? d.letter
  return Object.keys(slo.eindtermen).filter((c) => c[0] === letter)
}

function domeinStart(d) {
  const vooraf = d.start?.delen.get('Voor je begint')
  const termen = eindtermenVanDomein(d).map((c) => {
    const t = slo.eindtermen[c]
    return `<li><span class="letter">${c}</span><div><h3>${esc(t.naam)}</h3>${md.render(t.tekst, { stapel: [] })}<p><a href="${t.url}" rel="noopener">${c} bij SLO</a></p></div></li>`
  }).join('')
  return { vooraf: vooraf ? `<section class="blok vooraf"><h2>Voor je begint</h2>${linkLessen(render(vooraf, d.bestand), (c) => info.has(c))}</section>\n` : '', eindtermen: `<section class="blok"><h2>Eindtermen</h2>
<p class="onder">Letterlijk uit de <a href="${slo.bron}" rel="noopener">handreiking schoolexamen van SLO</a>, geraadpleegd op ${esc(slo.geraadpleegd)}.</p>
<ul class="eindtermen">${termen}</ul></section>` }
}

const plaatsVan = (d) => (d.letter === 'S' && d.groep === 'kern' ? 0 : 1)
const groepOpLetter = (groep) => domeinen.filter((d) => d.groep === groep)
  .toSorted((a, b) => plaatsVan(a) - plaatsVan(b) || a.letter.localeCompare(b.letter, 'nl'))

function vasteTermen(code) {
  const bestand = join(perCode.get(code).map, 'lesplan.md')
  if (!existsSync(bestand)) return ''
  const regels = readFileSync(bestand, 'utf8').split('\n')
  const kop = regels.findIndex((r) => /^\|\s*Begrip\s*\|\s*Vaste term/.test(r))
  if (kop < 0) return ''
  const naKop = regels.slice(kop + 2)
  const einde = naKop.findIndex((r) => !r.startsWith('|'))
  return naKop.slice(0, einde < 0 ? undefined : einde).map((r) => r.split('|')[2] ?? '').join(' ').replace(/[`*]/g, '')
}

function zoekRegel(c) {
  const i = info.get(c)
  const vis = (visPerLes.get(c) ?? []).map((v) => v.titel).join(' ')
  return [c, i.titel, `${c} ${i.titel} ${i.unit.naam} ${i.domein.naam} ${vasteTermen(c)} ${vis}`.replace(/\s+/g, ' '), i.niveau.startsWith('hv') ? '' : niveauTekst(i.niveau.split(' ')[0])]
}

const vakjesRij = ([van, tot], rij) => Array.from({ length: 16 }, (_, i) => `<rect x="${i * 24}" y="${rij * 48}" width="20" height="40" rx="2"${i >= van && i < tot ? ' class="over"' : ''}/>`).join('')
const HALVERING = `<svg class="halveer" viewBox="-1 -1 382 234" role="img" aria-label="Zoeken door te halveren: van zestien vakjes blijven er acht over, dan vier, twee en één.">${[[0, 16], [8, 16], [8, 12], [10, 12], [10, 11]].map(vakjesRij).join('')}</svg>`

function voorpagina() {
  const inhoud = `<section class="paneel opening">
${HALVERING}
<h1>${esc(config.held.titel)}</h1>
</section>
<section class="held">
<div class="held-tekst">
<p class="lead">${volgorde.length} lessen van 50 minuten voor havo en vwo, elk met dia's, een lesplan, een werkblad${config.antwoorden ? ' en de antwoorden' : ''}. ${esc(config.held.lead)}</p>
<form class="zoek-les" role="search" hidden><label for="les-zoek">Zoek een les</label><span class="zoek-veld"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="les-zoek" type="search" placeholder="Onderwerp of code" autocomplete="off" enterkeyhint="go" aria-describedby="les-tel"></span></form>
</div>
<div class="ingangen"><p class="ingangen-kop">Of begin hier</p><a class="ingang" href="/les/${volgorde[0]}/"><span class="ingang-titel">De eerste les</span><span class="ingang-tekst">${esc(volgorde[0])} ${esc(info.get(volgorde[0]).titel)}</span><span class="ingang-pijl" aria-hidden="true"></span></a>${visAlle.length ? `<a class="ingang" href="/visualisaties/"><span class="ingang-titel">Zelf proberen</span><span class="ingang-tekst">${visAlle.length} visualisaties om mee te spelen</span><span class="ingang-pijl" aria-hidden="true"></span></a>` : ''}${toetsdomeinen.length ? '<a class="ingang" href="/toetsen/"><span class="ingang-titel">Toetsen</span><span class="ingang-tekst">Oefentoetsen, of stel er zelf een samen</span><span class="ingang-pijl" aria-hidden="true"></span></a>' : ''}<a class="ingang" href="/lesmodel/"><span class="ingang-titel">Zo werken de lessen</span><span class="ingang-tekst">Het lesmodel en waarom het werkt</span><span class="ingang-pijl" aria-hidden="true"></span></a></div>
</section>
<section id="zoek-uit" class="blok" hidden><h2>Gevonden</h2><p id="les-tel" class="onder" aria-live="polite"></p><ul class="lijst"></ul></section>
<div id="domeinen" class="domeinen-blok">
<section class="blok">
<h2>Kernprogramma</h2>
<p class="onder">Verplicht voor iedereen, volgens de handreiking schoolexamen van SLO.</p>
<ul class="domeinen">${groepOpLetter('kern').map(domeinRij).join('')}</ul>
</section>
<section class="blok">
<h2>Keuzethema's</h2>
<p class="onder">Havo kiest er twee, één uit elke groep. Vwo kiest er vier, met minstens één uit elke groep.</p>
<h3>Groep 1</h3>
<ul class="domeinen">${groepOpLetter('keuze1').map(domeinRij).join('')}</ul>
<h3>Groep 2</h3>
<ul class="domeinen">${groepOpLetter('keuze2').map(domeinRij).join('')}</ul>
</section>
</div>
<script type="application/json" id="les-data">${JSON.stringify(volgorde.map(zoekRegel)).replace(/</g, '\\u003c')}</script>
<script>${ZOEK_LES}</script>
<section class="blok over">
<h2>Over deze lessen</h2>
<p>Elke les duurt 50 minuten en volgt hetzelfde <a href="/lesmodel/">lesmodel</a>: leerlingen ontdekken eerst zelf het idee, daarna volgt uitleg in kleine stappen, met controle van begrip op wisbordjes. Het lesplan zegt per fase wat je doet en wat een fout antwoord betekent.</p>
<p>De lessen zijn gemaakt met hulp van AI. Bij elke misconceptie in een lesplan staat het onderzoek waar ze vandaan komt.${config.antwoorden ? '' : ' De antwoorden staan niet op deze site, zodat je de werkbladen ook als huiswerk kunt geven.'} Werkvormen van anderen, zoals Informatica Unplugged, staan bij <a href="/bronnen/">Bronnen</a>.</p>
<p>In de dia's ga je met het pijltje naar rechts naar de volgende stap. Met <kbd>o</kbd> zie je alle dia's, en de presentatorweergave met notities open je via het menu linksonder.</p>
</section>`
  schrijf('/', pagina({ titel: `${config.titel}: alle lessen`, beschrijving: `${volgorde.length} lessen informatica voor havo en vwo, met dia's, lesplannen en werkbladen.`, klasse: 'home', inhoud }))
}

function domeinPagina(d) {
  const units = []
  for (const r of d.rijen) {
    const u = info.get(r.code).unit
    if (!units.length || units.at(-1).code !== u.code) units.push({ ...u, rijen: [] })
    units.at(-1).rijen.push(r)
  }
  const { vooraf, eindtermen } = domeinStart(d)
  const intro = d.intro && !d.start ? `<div class="tekst intro">${render(d.intro, join(root, 'curriculum.md'))}</div>` : ''
  const inhoud = `<section class="paneel">
<p class="pad"><a href="/">Alle domeinen</a></p>
<h1><span class="code">${esc(d.letter)}</span> ${esc(d.naam)}</h1>
<p class="feiten">${d.groep === 'kern' ? 'Kernprogramma' : `Keuzethema, groep ${d.groep.slice(-1)}`}, ${aantallen(d.rijen)}</p>
${d.start ? `<div class="lead">${render(d.start.intro, d.bestand)}</div>` : ''}
</section>
${intro}
${vooraf}
${units.map((u) => `<section class="blok"><h2>${esc(u.code)} ${esc(u.naam)}</h2>${d.start?.delen.has(u.code) ? `<div class="unit-intro">${render(d.start.delen.get(u.code), d.bestand)}</div>` : ''}<ul class="lijst">${u.rijen.map(lesRij).join('')}</ul></section>`).join('\n')}
${toetsLijst(toetsdomeinen.find((t) => t.slug === d.slug), 'Toetsen')}
${eindtermen}`
  schrijf(`/domein/${d.slug}/`, pagina({ titel: `${d.letter} ${d.naam} | ${config.titel}`, beschrijving: `Lessen informatica, domein ${d.letter} ${d.naam}: ${aantallen(d.rijen)}.`, klasse: 'domein', inhoud }))
}

// /lesmodel/ explains to teachers why a lesson is built the way it is; the norm that lesson
// writers follow (lesmodel.md) is internal and not published. The first heading and paragraph
// of the explanation go into the panel.
function lesmodelPagina() {
  const bestand = join(root, 'zo-werken-de-lessen.md')
  // The figure is our own SVG (scripts/lesgolf.svg); Markdown only lets safe tags through.
  const golf = `<figure class="golf"><div class="golf-raam" tabindex="0" role="region" aria-label="Figuur: de semantische golf van een les">${readFileSync(join(root, 'scripts', 'lesgolf.svg'), 'utf8').trim()}</div><figcaption>De semantische golf van een les: steeds van een voorbeeld naar de regel en weer terug.</figcaption></figure>`
  const html = render(readFileSync(bestand, 'utf8'), bestand).replace('<p>[figuur: lesgolf]</p>', golf)
  const [, kop, lead, rest] = html.match(/^<h1>([\s\S]*?)<\/h1>\s*<p>([\s\S]*?)<\/p>([\s\S]*)$/)
  schrijf('/lesmodel/', pagina({
    titel: `Zo werken de lessen | ${config.titel}`,
    beschrijving: 'Waarom elke les informatica dezelfde opbouw heeft: semantische golf, conceptcheckvragen, PRIMM, scaffolding en flow.',
    klasse: 'lesmodel',
    inhoud: `<section class="paneel"><p class="pad"><a href="/">Alle lessen</a></p><h1>${kop}</h1><p class="lead">${lead}</p></section>\n<article class="tekst uitleg">${rest}</article>`,
  }))
}

function bronnenPagina() {
  const bestand = join(root, 'bronnen.md')
  schrijf('/bronnen/', pagina({ titel: `Bronnen | ${config.titel}`, inhoud: `<article class="tekst los">${stapelTabellen(render(readFileSync(bestand, 'utf8'), bestand))}</article>` }))
}

function nietGevondenPagina() {
  schrijf('/404.html', pagina({ titel: `Niet gevonden | ${config.titel}`, inhoud: '<section class="paneel"><h1>Deze pagina bestaat niet</h1><div class="acties"><a class="knop vol" href="/">Naar alle lessen</a></div></section>' }))
}

// ---------- fonts, CSS and headers ----------

// The site uses cashil.dev's type (Bricolage Grotesque for headings, Figtree for text).
// Decks and visualisations use the same type through addon/styles/merk.css. The slidev-brand
// theme still bundles Museo Sans Rounded, which may not be shared: its files are swapped for the
// free Nunito (OFL, unused by the lessons), and the build fails if a Museo file slips through.
const SITE_FONTS = [
  ['Bricolage Grotesque', 800, '@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff2'],
  ['Figtree', 400, '@fontsource/figtree/files/figtree-latin-400-normal.woff2'],
  ['Figtree', 600, '@fontsource/figtree/files/figtree-latin-600-normal.woff2'],
  ['Figtree', 700, '@fontsource/figtree/files/figtree-latin-700-normal.woff2'],
]
const diaFont = { familie: 'Nunito', bestand: (g) => require.resolve(`@fontsource/nunito/files/nunito-latin-${g}-normal.woff2`) }

function stijl() {
  mkdirSync(join(uit, 'fonts'), { recursive: true })
  const faces = SITE_FONTS.map(([familie, g, mod]) => {
    const naam = `${anker(familie)}-${g}.woff2`
    copyFileSync(require.resolve(mod), join(uit, 'fonts', naam))
    return `@font-face{font-family:"${familie}";font-weight:${g};font-display:swap;src:url(/fonts/${naam}) format("woff2")}`
  })
  for (const g of [300, 700, 900]) copyFileSync(diaFont.bestand(g), join(uit, 'fonts', `${anker(diaFont.familie)}-${g}.woff2`))
  writeFileSync(join(uit, 'site.css'), `${faces.join('\n')}\n${readFileSync(join(root, 'scripts', 'site.css'), 'utf8')}`)
  // The visualisations lived at /vis/ until 12 December 2026; old links keep working.
  writeFileSync(join(uit, '_redirects'), '/vis /visualisaties/ 301\n/vis/* /visualisaties/:splat 301\n/lesmodel/norm/ /lesmodel/ 301\n')
  writeFileSync(join(uit, '_headers'), `/dia/*/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n`)
  writeFileSync(join(uit, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${config.domein}/sitemap.xml\n`)
  const urls = ['/', '/lesmodel/', '/bronnen/', ...toetsPaden(toetsdomeinen), ...domeinen.map((d) => `/domein/${d.slug}/`), ...volgorde.flatMap((c) => [`/les/${c}/`, `/les/${c}/werkblad/`]), ...(visAlle.length ? ['/visualisaties/', ...visAlle.map(visPad)] : [])]
  writeFileSync(join(uit, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${config.domein}${u}</loc></url>`).join('\n')}\n</urlset>\n`)
}

// ---------- decks ----------

function hashMap(dir, h) {
  for (const naam of readdirSync(dir).toSorted()) {
    if (naam === 'node_modules' || naam === '.slidev' || naam === '.site-slides.md' || naam === 'dist') continue
    const pad = join(dir, naam)
    if (statSync(pad).isDirectory()) hashMap(pad, h)
    else h.update(posixPad(relative(root, pad))).update(readFileSync(pad))
  }
  return h
}
const gedeeld = hashMap(addon, hashMap(theme, createHash('sha256')))
  .update(readFileSync(join(root, 'package-lock.json')))
  .update(JSON.stringify({ DIA_VERSIE, n: config.nakijken }))
  .digest('hex')
const diaHash = (les) => hashMap(les.map, createHash('sha256').update(gedeeld)).digest('hex')

function bouwDia(les) {
  const tijdelijk = join(les.map, '.site-slides.md')
  writeFileSync(tijdelijk, nakijkenNotities(readFileSync(join(les.map, 'slides.md'), 'utf8'), les.code))
  const doel = join(uit, 'dia', les.code)
  rmSync(doel, { recursive: true, force: true })
  return new Promise((klaar) => {
    const p = spawn(process.execPath, [join(root, 'scripts', 'site-dia.mjs'), tijdelijk, doel, `/dia/${les.code}/`], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] })
    let log = ''
    p.stdout.on('data', (d) => { log += d })
    p.stderr.on('data', (d) => { log += d })
    p.on('close', (status) => {
      rmSync(tijdelijk, { force: true })
      if (status === 0) {
        rmSync(join(doel, '_redirects'), { force: true })
        vervangFont(doel)
      }
      klaar({ ok: status === 0, log })
    })
  })
}

const nieuwPad = (o) => `../../../fonts/${anker(diaFont.familie)}-${o.match(/^museo-sans-rounded-(\d+)-/)[1]}.woff2`
const metNieuweNaam = (tekst) => tekst.replaceAll('Museo Sans Rounded', diaFont.familie)

// Swap the theme's Museo Sans Rounded files in a built deck for the configured font.
function vervangFont(doel) {
  const assets = join(doel, 'assets')
  const bestanden = readdirSync(assets)
  const oud = bestanden.filter((n) => /^museo-sans-rounded-\d+-.*\.otf$/.test(n))
  const herschrijf = (soort, vervang) => {
    for (const n of bestanden.filter((naam) => naam.endsWith(soort))) {
      const was = readFileSync(join(assets, n), 'utf8')
      const wordt = vervang(was)
      if (wordt !== was) writeFileSync(join(assets, n), wordt)
    }
  }
  herschrijf('.css', (css) => {
    if (!oud.some((o) => css.includes(o)) && !css.includes('Museo Sans Rounded')) return css
    const metPaden = oud.reduce((tekst, o) => tekst.replaceAll(o, nieuwPad(o)), css)
    return metNieuweNaam(metPaden.replace(/format\(["']?opentype["']?\)/g, 'format("woff2")'))
  })
  // The theme's font name also sits in the deck config in the JavaScript bundle.
  herschrijf('.js', metNieuweNaam)
  for (const o of oud) rmSync(join(assets, o))
}

async function bouwDias(selectie) {
  const alles = existsSync(cachePad) ? JSON.parse(readFileSync(cachePad, 'utf8')) : {}
  const cache = opnieuw ? {} : (alles.dia ?? {})
  alles.dia = cache
  const werk = []
  for (const les of selectie) {
    const h = diaHash(les)
    if (cache[les.code] === h && existsSync(join(uit, 'dia', les.code, 'index.html'))) continue
    werk.push({ les, h })
  }
  console.log(`decks: ${werk.length} te bouwen, ${selectie.length - werk.length} ongewijzigd (${taken} tegelijk)`)
  const fouten = []
  let klaar = 0
  const start = Date.now()
  async function werker() {
    while (werk.length) {
      const { les, h } = werk.shift()
      const r = await bouwDia(les)
      klaar += 1
      if (r.ok) cache[les.code] = h
      else {
        delete cache[les.code]
        fouten.push(les.code)
        console.error(`\n${les.code} mislukt:\n${r.log.split('\n').slice(-25).join('\n')}`)
      }
      voortgang(klaar, start)
      writeFileSync(cachePad, JSON.stringify(alles, null, 1))
    }
  }
  await Promise.all(Array.from({ length: taken }, werker))
  if (klaar && process.stdout.isTTY) process.stdout.write('\n')
  return fouten
}

// ---------- worksheet PDFs ----------

// Print every worksheet page to /les/<code>/werkblad-<code>.pdf with Chromium. The page is
// opened at its real address (site.json "domein") and every request to that address is
// answered from dist/site, so links in the PDF point to the live site and fonts load
// offline. PDFs are cached in dist/site-pdf/ by a hash of the page's HTML.
const PDF_MAP = join(root, 'dist', 'site-pdf')
const pdfBestand = (code) => join(PDF_MAP, `${code}.pdf`)
const leesCache = () => (existsSync(cachePad) ? JSON.parse(readFileSync(cachePad, 'utf8')) : {})
const SOORTEN = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' }

function pdfHash(code) {
  const html = readFileSync(join(uit, 'les', code, 'werkblad', 'index.html'))
  return createHash('sha256').update(html).update(readFileSync(join(uit, 'site.css'))).update(config.domein).digest('hex')
}

function bedienUitMap(route) {
  let pad = join(uit, ...decodeURI(new URL(route.request().url()).pathname).split('/').filter(Boolean))
  if (existsSync(pad) && statSync(pad).isDirectory()) pad = join(pad, 'index.html')
  if (!pad.startsWith(uit) || !existsSync(pad)) return route.fulfill({ status: 404, body: '' })
  return route.fulfill({ status: 200, contentType: SOORTEN[extname(pad)] ?? 'application/octet-stream', body: readFileSync(pad) })
}

const pdfVoet = (code) => `<div style="font: 8px Figtree, sans-serif; color: #66696f; width: 100%; padding: 0 14mm; display: flex; justify-content: space-between;"><span>${esc(code)} ${esc(info.get(code).titel)} · ${esc(config.domein.replace(/^https?:\/\//, ''))} · ${esc(lic.naam)}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`

async function printWerkblad(page, basis, code) {
  await page.goto(`${basis}/les/${code}/werkblad/`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({
    path: pdfBestand(code), format: 'A4', printBackground: true, displayHeaderFooter: true,
    headerTemplate: '<span></span>', footerTemplate: pdfVoet(code),
    margin: { top: '14mm', bottom: '16mm', left: '14mm', right: '14mm' },
  })
}

async function printWerkbladen(werk, cache) {
  const basis = config.domein.replace(/\/$/, '')
  const browser = await (await kiesChromium(require)).launch()
  const start = Date.now()
  let klaar = 0
  async function werker() {
    const page = await browser.newPage()
    // Only the site itself is served; anything else (there should be nothing) is blocked.
    await page.route('**/*', (route) => (route.request().url().startsWith(`${basis}/`) ? bedienUitMap(route) : route.abort()))
    while (werk.length) {
      const { code, h } = werk.shift()
      await printWerkblad(page, basis, code)
      cache[code] = h
      klaar += 1
      voortgang(klaar, start)
    }
    await page.close()
  }
  await Promise.all(Array.from({ length: taken }, werker))
  if (process.stdout.isTTY) process.stdout.write('\n')
  await browser.close()
}

async function maakPdfs() {
  mkdirSync(PDF_MAP, { recursive: true })
  const cache = leesCache().pdf ?? {}
  const werk = pdfs.map((code) => ({ code, h: pdfHash(code) }))
    .filter(({ code, h }) => opnieuw || cache[code] !== h || !existsSync(pdfBestand(code)))
  console.log(`pdf's: ${werk.length} te maken, ${pdfs.length - werk.length} ongewijzigd`)
  if (werk.length) {
    await printWerkbladen(werk, cache)
    writeFileSync(cachePad, JSON.stringify({ ...leesCache(), pdf: cache }, null, 1))
  }
  for (const code of pdfs) copyFileSync(pdfBestand(code), join(uit, ...werkbladPdf(code).split('/').filter(Boolean)))
}

// ---------- visualisations ----------

function visHash() {
  const h = createHash('sha256').update(String(DIA_VERSIE))
  hashMap(join(root, 'scripts', 'vis'), h)
  h.update(readFileSync(join(root, 'scripts', 'vis-bouw.mjs')))
  hashMap(addon, h)
  hashMap(theme, h)
  for (const v of visAlle) h.update(v.id).update(JSON.stringify(v.attrs)).update(readFileSync(v.bron))
  for (const map of visAlle.map((v) => dirname(v.bron))) {
    for (const n of readdirSync(map).filter((naam) => /\.(ts|js|json|vue)$/.test(naam))) h.update(readFileSync(join(map, n)))
  }
  return h.digest('hex')
}

async function visBundel(cacheMap) {
  const hash = visHash()
  const meta = join(root, 'dist', 'vis-uit.json')
  const vorige = existsSync(meta) ? JSON.parse(readFileSync(meta, 'utf8')) : null
  if (!opnieuw && vorige?.hash === hash && existsSync(cacheMap)) return vorige
  const start = Date.now()
  console.log(`visualisaties: ${visAlle.length} bouwen`)
  const bundel = { hash, ...(await bouwVis(visAlle, cacheMap)) }
  writeFileSync(meta, JSON.stringify(bundel))
  console.log(`visualisaties: klaar in ${Math.round((Date.now() - start) / 1000)} s`)
  return bundel
}

const visMd = (v) => ({ bestand: join(perCode.get(v.code).map, 'verkennen.json'), stapel: [] })
const visBlok = (t, v) => md.render(zonderOpen(t ?? ''), visMd(v))
const visRegel = (t, v) => md.renderInline(zonderOpen(t ?? ''), visMd(v))
const visBuur = (w, rel) => (w ? `<a href="${visPad(w)}" rel="${rel}"><small>${rel === 'prev' ? 'Vorige' : 'Volgende'}</small>${esc(w.titel)}</a>` : '<span></span>')

function visKop(v, les) {
  const { vraag, rest: intro } = splitsVraag(v.intro ?? '')
  return `<section class="paneel vis-kop">
<p class="pad"><a href="/visualisaties/">Zelf proberen</a> <span aria-hidden="true">/</span> <a href="/les/${v.code}/">${esc(v.code)} ${esc(les.titel)}</a></p>
<h1>${esc(v.titel)}</h1>
${vraag ? `<p class="vis-vraag">${visRegel(vraag, v)}</p>` : ''}
${intro ? `<div class="lead">${visBlok(intro, v)}</div>` : ''}
</section>`
}

function visPagina(v, { vorige, volgende, kopExtra }) {
  const i = info.get(v.code)
  const data = { id: v.id, stappen: v.stappen, stappenMax: v.stappenMax, instellingen: v.instellingen, onderschriften: v.onderschriften?.map((t) => visRegel(t, v)) }
  const begrippen = (v.begrippen ?? []).map((b) => `<div><dt>${visRegel(b.term, v)}</dt><dd>${visRegel(b.uitleg, v)}</dd></div>`).join('')
  const opdrachten = (v.opdrachten ?? []).map((o) => `<li><div class="vraag">${visRegel(o.vraag, v)}</div>${o.antwoord ? `<details><summary>Wat zie je?</summary><div>${visRegel(o.antwoord, v)}</div></details>` : ''}</li>`).join('')
  const inhoud = `${visKop(v, i)}
${begrippen ? `<details class="vis-begrippen"><summary><span class="titel">Wat je moet weten</span><span class="termen">${(v.begrippen ?? []).map((b) => `<span>${visRegel(b.term, v)}</span>`).join('')}</span></summary><dl>${begrippen}</dl></details>` : ''}
<div id="verkenner" class="verkenner"><noscript><p class="melding">Voor deze visualisatie heb je JavaScript nodig.</p></noscript></div>
<script type="application/json" id="vis-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
${opdrachten ? `<section class="blok vis-opdrachten"><h2>Probeer dit</h2><ol>${opdrachten}</ol></section>` : ''}
${v.kern ? `<section class="blok vis-kern"><h2>Waar het om gaat</h2>${visBlok(v.kern, v)}</section>` : ''}
<p class="vis-bron">Uit les <a href="/les/${v.code}/">${esc(v.code)} ${esc(i.titel)}</a>. <a href="/dia/${v.code}/${v.dia ? `#/${v.dia}` : ''}">Bekijk in de dia's</a>.</p>
<nav class="buren" aria-label="Andere visualisaties">${visBuur(vorige, 'prev')}${visBuur(volgende, 'next')}</nav>`
  schrijf(visPad(v), pagina({
    titel: `${v.titel} | ${config.titel}`,
    beschrijving: `Interactieve visualisatie bij les ${v.code} ${i.titel}, informatica ${niveauTekst(i.niveau.split(' ')[0])}.`,
    klasse: 'vis',
    inhoud,
    kopExtra,
  }))
}

const metVis = (d) => d.rijen.map((r) => r.code).filter((c) => info.get(c).domein === d && (visPerLes.get(c) ?? []).length)
const metVisualisaties = (groep) => groepOpLetter(groep).filter((d) => metVis(d).length)
const visItem = (v, metCode) => {
  const { vraag } = splitsVraag(v.intro ?? '')
  return `<li data-zoek="${esc([v.titel, v.code, info.get(v.code).titel, vraag].filter(Boolean).join(' ').toLowerCase())}"><a href="${visPad(v)}"><span class="naam">${esc(v.titel)}${metCode ? ` <span class="code">${esc(v.code)}</span>` : ''}${vraag ? `<small>${visRegel(vraag, v)}</small>` : ''}</span></a></li>`
}

function visDomein(d) {
  const cs = metVis(d)
  const n = cs.reduce((t, c) => t + visPerLes.get(c).length, 0)
  return `<details class="vis-domein" id="domein-${d.slug}"><summary><span class="letter">${esc(d.letter)}</span><span class="naam">${esc(d.naam)}<small>${n} ${n === 1 ? 'visualisatie' : 'visualisaties'}</small></span></summary>${cs.map((c) => `<div class="vis-les"><h4><a href="/les/${c}/"><span class="code">${esc(c)}</span> ${esc(info.get(c).titel)}</a></h4><ul class="lijst">${visPerLes.get(c).map((v) => visItem(v, false)).join('')}</ul></div>`).join('')}</details>`
}

const ZOEK_VIS = `(() => {
  const veld = document.getElementById('vis-zoek'); if (!veld) return
  const domeinen = [...document.querySelectorAll('.vis-domein')]
  const geen = document.getElementById('vis-geen')
  const open = new Map(domeinen.map((d) => [d, d.open]))
  veld.addEventListener('input', () => {
    const q = veld.value.trim().toLowerCase()
    let totaal = 0
    for (const d of domeinen) {
      let n = 0
      for (const li of d.querySelectorAll('li[data-zoek]')) { const ja = !q || li.dataset.zoek.includes(q); li.hidden = !ja; if (ja) n++ }
      for (const les of d.querySelectorAll('.vis-les')) les.hidden = !!q && !les.querySelector('li:not([hidden])')
      d.hidden = !!q && n === 0
      d.open = q ? n > 0 : open.get(d)
      totaal += n
    }
    geen.hidden = !q || totaal > 0
  })
})()`

function visOverzicht() {
  const drieD = visAlle.filter((v) => v.component.endsWith('3D'))
  const inhoud = `<section class="paneel">
<p class="pad"><a href="/">Alle lessen</a></p>
<h1>Zelf proberen</h1>
</section>
<div class="vis-zoek"><label for="vis-zoek">Zoek een onderwerp</label><input id="vis-zoek" type="search" placeholder="Binair zoeken, pixels, firewall" autocomplete="off"><p id="vis-geen" hidden>Niets gevonden. Probeer een ander woord.</p></div>
${drieD.length ? `<section class="blok vis-3d" id="in-3d"><h2>In 3D</h2><ul class="lijst">${drieD.map((v) => visItem(v, true)).join('')}</ul></section>` : ''}
<section class="blok"><h2>Kernprogramma</h2>${metVisualisaties('kern').map(visDomein).join('')}</section>
<section class="blok"><h2>Keuzethema's</h2><h3>Groep 1</h3>${metVisualisaties('keuze1').map(visDomein).join('')}<h3>Groep 2</h3>${metVisualisaties('keuze2').map(visDomein).join('')}</section>
<script>${ZOEK_VIS}</script>`
  schrijf('/visualisaties/', pagina({ titel: `Zelf proberen | ${config.titel}`, beschrijving: `${visAlle.length} interactieve visualisaties uit de lessen informatica voor havo en vwo.`, klasse: 'vis-index', inhoud }))
}

// Each visualisation gets a page with the explorer (scripts/vis/) and its student text. The
// JavaScript is cached in dist/vis-uit and only rebuilt when a component, the explorer or the
// list of pages changed.
async function visPaginas() {
  const cacheMap = join(root, 'dist', 'vis-uit')
  const bundel = await visBundel(cacheMap)
  cpSync(cacheMap, join(uit, 'visualisaties'), { recursive: true })
  const kopExtra = `${bundel.css.map((c) => `<link rel="stylesheet" href="${c}">`).join('\n')}\n<script type="module" src="${bundel.js}"></script>\n`
  visAlle.forEach((v, k) => visPagina(v, { vorige: visAlle[k - 1], volgende: visAlle[k + 1], kopExtra }))
  visOverzicht()
}

// ---------- checks ----------

// Every internal href and src in the generated pages must point at a file in dist/site.
function controleerLinks() {
  const fout = []
  for (const p of htmlPaginas(uit)) {
    for (const [, url] of readFileSync(p, 'utf8').matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      if (!bestaatDoel(url)) fout.push(`${posixPad(relative(uit, p))} -> ${url}`)
    }
  }
  return fout
}

function htmlPaginas(map) {
  return readdirSync(map).flatMap((n) => {
    const p = join(map, n)
    if (statSync(p).isDirectory()) return map === join(uit, 'dia') ? [] : htmlPaginas(p)
    return n.endsWith('.html') ? [p] : []
  })
}

function bestaatDoel(url) {
  const pad = join(uit, ...url.split('/').filter(Boolean).map(decodeURI))
  if (url.endsWith('/')) return existsSync(join(pad, 'index.html')) || (zonderDia && url.startsWith('/dia/'))
  return existsSync(pad) || (zonderPdf && url.endsWith('.pdf'))
}

// ---------- main ----------

const selectie = alleen ? alleen.map((c) => perCode.get(c) ?? (console.error(`onbekende les ${c}`), process.exit(1))) : lessen
mkdirSync(uit, { recursive: true })
for (const n of readdirSync(uit)) if (n !== 'dia') rmSync(join(uit, n), { recursive: true, force: true })
if (!alleen && existsSync(join(uit, 'dia'))) {
  for (const n of readdirSync(join(uit, 'dia'))) if (!perCode.has(n)) rmSync(join(uit, 'dia', n), { recursive: true, force: true })
}

stijl()
voorpagina()
for (const d of domeinen) domeinPagina(d)
lesmodelPagina()
bronnenPagina()
bouwToetsen(toetsMap, toetsdomeinen, { uit, titel: config.titel, render: (tekst) => render(tekst, join(toetsMap, 'B.md')), pagina, schrijf })
nietGevondenPagina()
for (const les of opSite) lesPaginas(les)
if (visAlle.length) await visPaginas()
for (const [sitePad, bron] of kopieer) {
  const doel = join(uit, ...sitePad.split('/').filter(Boolean))
  mkdirSync(dirname(doel), { recursive: true })
  copyFileSync(bron, doel)
}
console.log(`pagina's: ${opSite.length} lessen, ${domeinen.length} domeinen, ${kopieer.size} bestanden`)

if (!zonderPdf) await maakPdfs()
const fouten = zonderDia ? [] : await bouwDias(selectie)
const kapot = controleerLinks().filter((r) => !alleen || !/-> \/dia\//.test(r))
let telling = 0
const tel = (d) => { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) tel(p); else telling += 1 } }
tel(uit)
console.log(`site: ${telling} bestanden in ${posixPad(relative(root, uit))}`)
const museo = []
const zoekMuseo = (d) => {
  for (const n of readdirSync(d)) {
    const p = join(d, n)
    if (statSync(p).isDirectory()) zoekMuseo(p)
    else if (/museo/i.test(n) || (/\.(css|js|html)$/.test(n) && /museo/i.test(readFileSync(p, 'utf8')))) museo.push(posixPad(relative(uit, p)))
  }
}
zoekMuseo(uit)
if (museo.length) console.error(`Museo Sans Rounded mag niet gedeeld worden, maar staat nog in:\n  ${museo.slice(0, 20).join('\n  ')}`)
if (ontbrekend.length) console.warn(`links naar bestanden die niet bestaan (weggelaten):\n  ${ontbrekend.join('\n  ')}`)
if (kapot.length) console.error(`kapotte links:\n  ${kapot.slice(0, 40).join('\n  ')}${kapot.length > 40 ? `\n  ... en ${kapot.length - 40} meer` : ''}`)
if (telling > 20000) console.error('meer dan 20.000 bestanden: Cloudflare Pages (gratis) weigert de upload')
if (fouten.length) console.error(`decks mislukt: ${fouten.join(', ')}`)
process.exit(fouten.length || kapot.length || museo.length || telling > 20000 ? 1 : 0)
