// Visualisations for the public site: which components each lesson's slides use, with the
// props and click count of that slide, merged with the lesson's `verkennen.json` (the student
// text, written per lesson). Used by scripts/site.mjs and scripts/vis-bouw.mjs.
//
// verkennen.json is a list; each entry is one page on /vis/<code>/<slug>/:
//   {
//     "component": "BinairSpoor",       // a .vue in the lesson's components/ or in addon/components/
//     "dia": 7,                          // optional: slide number (1-based) whose props/clicks to use;
//                                        //   default: the first slide that uses the component
//     "slug": "binair-zoeken-stap-voor-stap",
//     "titel": "Binair zoeken",          // the topic only: at most 40 characters, no ? : !
//     "intro": "Markdown: the idea from scratch, what the student sees, what to do first.",
//     "begrippen": [                     // optional: terms the page needs, explained from zero
//       { "term": "Gesorteerd", "uitleg": "Markdown: op volgorde van klein naar groot." }
//     ],
//     "onderschriften": [                // optional: what happens at each step, shown under the
//       "Markdown for step 0", "step 1"  //   picture; exactly stappen + 1 entries (step 0 included)
//     ],
//     "props": { "doel": 37 },           // optional: props instead of (or on top of) the slide's
//     "stappen": 8,                      // optional: number of steps; default: the slide's clicks
//     "instellingen": {                  // optional: props the student may change, with a label
//       "doel": { "label": "Het getal dat je zoekt", "uitleg": "Kies een getal uit de rij." }
//     },
//     "opdrachten": [                    // things to try, each with what they should notice
//       { "vraag": "Markdown", "antwoord": "Markdown" }
//     ],
//     "kern": "Markdown: the one idea in one or two sentences."
//   }
// An empty list means: this lesson has no visualisation worth its own page.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'

export const NIET_VISUEEL = new Set(['Keuze', 'Timer', 'Route'])

const isYaml = (b) => b.every((r) => r.trim() === '' || /^[\w-]+:\s?.*$/.test(r) || /^\s+/.test(r)) && b.some((r) => /^[\w-]+:/.test(r))

function splitsOpSchot(regels) {
  const blokken = [[]]
  let fence = false
  for (const r of regels) {
    if (/^\s*(```|~~~)/.test(r)) fence = !fence
    if (!fence && r.trim() === '---') blokken.push([])
    else blokken.at(-1).push(r)
  }
  return blokken
}

const leesFrontmatter = (blok) => Object.fromEntries(blok
  .map((r) => r.match(/^([\w-]+):\s*(.*)$/))
  .filter(Boolean)
  .map((m) => [m[1], m[2].trim()]))

// Slidev's separators: https://sli.dev/guide/syntax#slide-separators
export function splitDia(bron) {
  const [, , eerste = [], ...rest] = splitsOpSchot(bron.split('\n'))
  const dias = [{ frontmatter: {}, tekst: eerste.join('\n') }]
  while (rest.length) {
    const blok = rest.shift()
    const heeftKop = isYaml(blok) && rest.length > 0
    dias.push({ frontmatter: heeftKop ? leesFrontmatter(blok) : {}, tekst: (heeftKop ? rest.shift() : blok).join('\n') })
  }
  return dias.map((d, k) => ({ ...d, nummer: k + 1 }))
}

const kamel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase())

// Attributes of a component tag as { naam: { expr } | { tekst } }.
const ENTITEITEN = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' }
const ontsnap = (t) => t === undefined ? t : t.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (h, e) =>
  e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : (ENTITEITEN[e] ?? h))

export function leesAttributen(attrs) {
  const uit = {}
  const re = /(:|v-bind:)?([\w-]+)(?:\s*=\s*("([^"]*)"|'([^']*)'))?/g
  let m
  while ((m = re.exec(attrs))) {
    const naam = kamel(m[2])
    // Vue decodes HTML entities in attribute values; so do we (Vue templates write &gt; and &quot; there).
    const waarde = ontsnap(m[4] ?? m[5])
    if (m[1]) uit[naam] = { expr: waarde ?? 'true' }
    else uit[naam] = waarde === undefined ? { expr: 'true' } : { tekst: waarde }
  }
  return uit
}

// Can every attribute be evaluated without the slide's <script setup>? $clicks is allowed.
export function zelfstandig(attrs) {
  for (const a of Object.values(attrs)) {
    if (!a.expr) continue
    try {
      // eslint-disable-next-line no-new-func
      new Function('$clicks', `"use strict"; return (${a.expr})`)(0)
    } catch {
      return false
    }
  }
  return true
}

function componentenVan(les) {
  const map = join(les.map, 'components')
  const eigen = existsSync(map) ? readdirSync(map).filter((n) => n.endsWith('.vue')).map((n) => basename(n, '.vue')) : []
  return eigen
}

function leesDia(dia, map) {
  const script = [...dia.tekst.matchAll(/<script setup[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n')
  const tekst = dia.tekst.replace(/<!--[\s\S]*?-->/g, '').replace(/<script[\s\S]*?<\/script>/g, '')
  return {
    script,
    tekst,
    kop: tekst.match(/^#\s+(.+)$/m)?.[1].trim() ?? '',
    geimporteerd: new Map([...script.matchAll(/import\s+(\w+)\s+from\s+['"]([^'"]+\.vue)['"]/g)].map((m) => [m[1], join(map, m[2])])),
    dia: dia.nummer,
    klikken: dia.frontmatter.clicks ? Number(dia.frontmatter.clicks) : null,
  }
}

function gebruikInDia({ script, tekst, kop, geimporteerd, dia, klikken }, { eigen, addonNamen, map }) {
  const isBekend = (naam) => !NIET_VISUEEL.has(naam) && (eigen.has(naam) || geimporteerd.has(naam) || addonNamen.has(naam))
  return [...tekst.matchAll(/<([A-Z][A-Za-z0-9]*)\b((?:[^>"']|"[^"]*"|'[^']*')*?)\/?>/g)].filter((m) => isBekend(m[1])).map((m) => {
    const naam = m[1]
    const attrs = leesAttributen(m[2])
    const kanZonderScript = zelfstandig(attrs)
    return {
      component: naam,
      bron: eigen.has(naam) ? join(map, 'components', `${naam}.vue`) : geimporteerd.get(naam) ?? null,
      klasse: tekst.slice(0, m.index).match(/<div class="([^"]+)">\s*$/)?.[1] ?? '',
      dia,
      kop,
      klikken,
      attrs,
      script: kanZonderScript ? '' : script,
      map,
      zelfstandig: kanZonderScript || !!script,
    }
  })
}

// Every use of a (lesson or addon) component in the lesson's slides.
export function gebruik(les, addonNamen) {
  const bekend = { eigen: new Set(componentenVan(les)), addonNamen, map: les.map }
  return splitDia(readFileSync(join(les.map, 'slides.md'), 'utf8')).flatMap((dia) => gebruikInDia(leesDia(dia, les.map), bekend))
}

export function leesVerkennen(les) {
  const p = join(les.map, 'verkennen.json')
  if (!existsSync(p)) return null
  return JSON.parse(readFileSync(p, 'utf8'))
}

const GEEN_GEBRUIK = { bron: null, attrs: {}, klikken: null, script: '', klasse: '' }

function bronVan({ component }, gebruikt, { les, addonNamen, addonMap }) {
  const map = addonNamen.has(component) ? addonMap : join(les.map, 'components')
  const bron = gebruikt.bron ?? join(map, `${component}.vue`)
  if (!existsSync(bron)) throw new Error(`${les.code} verkennen.json: component ${component} bestaat niet`)
  return bron
}

const alsUitdrukking = (props = {}) => Object.fromEntries(Object.entries(props).map(([k, w]) => [k, { expr: JSON.stringify(w) }]))

// The pages for one lesson: verkennen.json entries joined with their slide use.
export function visVan(les, addonMap) {
  const addonNamen = new Set(readdirSync(addonMap).filter((n) => n.endsWith('.vue')).map((n) => basename(n, '.vue')))
  const alle = gebruik(les, addonNamen)
  const paginas = (leesVerkennen(les) ?? []).map((v) => {
    const g = alle.find((x) => x.component === v.component && (!v.dia || x.dia === v.dia)) ?? GEEN_GEBRUIK
    return {
      ...v,
      code: les.code,
      bron: bronVan(v, g, { les, addonNamen, addonMap }),
      attrs: { ...(g.zelfstandig ? g.attrs : {}), ...alsUitdrukking(v.props) },
      stappen: v.stappen ?? g.klikken ?? 0,
      script: g.script,
      klasse: g.klasse,
      map: les.map,
      id: `${les.code}/${v.slug}`,
    }
  })
  return { gebruik: alle, paginas }
}
