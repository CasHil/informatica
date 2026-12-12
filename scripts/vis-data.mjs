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

// Split a Slidev deck into slides: [{ nummer, frontmatter, tekst }]. A `---` line separates
// slides; a separator followed by `key: value` lines and another `---` is that slide's
// frontmatter. Code fences are skipped.
export function splitDia(bron) {
  const regels = bron.split('\n')
  const blokken = [[]]
  let fence = false
  for (const r of regels) {
    if (/^\s*(```|~~~)/.test(r)) fence = !fence
    if (!fence && r.trim() === '---') blokken.push([])
    else blokken.at(-1).push(r)
  }
  // blokken[0] is empty (file starts with ---), blokken[1] is the headmatter.
  const dias = []
  let i = 2
  const isYaml = (b) => b.length > 0 && b.every((r) => r.trim() === '' || /^[\w-]+:\s?.*$/.test(r) || /^\s+/.test(r)) && b.some((r) => /^[\w-]+:/.test(r))
  // The first slide's content follows the headmatter directly.
  dias.push({ frontmatter: {}, tekst: (blokken[2] ?? []).join('\n') })
  i = 3
  while (i < blokken.length) {
    let fm = {}
    if (isYaml(blokken[i]) && i + 1 < blokken.length) {
      for (const r of blokken[i]) {
        const m = r.match(/^([\w-]+):\s*(.*)$/)
        if (m) fm[m[1]] = m[2].trim()
      }
      i += 1
    }
    dias.push({ frontmatter: fm, tekst: (blokken[i] ?? []).join('\n') })
    i += 1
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

// Every use of a (lesson or addon) component in the lesson's slides.
export function gebruik(les, addonNamen) {
  const eigen = new Set(componentenVan(les))
  const bron = readFileSync(join(les.map, 'slides.md'), 'utf8')
  const uit = []
  for (const dia of splitDia(bron)) {
    const scripts = [...dia.tekst.matchAll(/<script setup[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1])
    const script = scripts.join('\n')
    const tekst = dia.tekst.replace(/<!--[\s\S]*?-->/g, '').replace(/<script[\s\S]*?<\/script>/g, '')
    const kop = (tekst.match(/^#\s+(.+)$/m) || [])[1]?.trim() ?? ''
    // Components the slide imports itself (for example from another lesson's components/).
    const geimporteerd = new Map([...script.matchAll(/import\s+(\w+)\s+from\s+['"]([^'"]+\.vue)['"]/g)].map((m) => [m[1], join(les.map, m[2])]))
    for (const m of tekst.matchAll(/<([A-Z][A-Za-z0-9]*)\b((?:[^>"']|"[^"]*"|'[^']*')*?)\/?>/g)) {
      const naam = m[1]
      if (NIET_VISUEEL.has(naam)) continue
      const bijLes = eigen.has(naam)
      const elders = geimporteerd.get(naam)
      if (!bijLes && !elders && !addonNamen.has(naam)) continue
      const attrs = leesAttributen(m[2])
      const omhulsel = tekst.slice(0, m.index).match(/<div class="([^"]+)">\s*$/)
      uit.push({
        component: naam,
        bron: bijLes ? join(les.map, 'components', `${naam}.vue`) : elders ?? null,
        klasse: omhulsel?.[1] ?? '',
        dia: dia.nummer,
        kop,
        klikken: dia.frontmatter.clicks ? Number(dia.frontmatter.clicks) : null,
        attrs,
        // The slide's own <script setup> (data for the props); compiled into the page's chunk.
        script: script && !zelfstandig(attrs) ? script : '',
        map: les.map,
        zelfstandig: zelfstandig(attrs) || !!script,
      })
    }
  }
  return uit
}

export function leesVerkennen(les) {
  const p = join(les.map, 'verkennen.json')
  if (!existsSync(p)) return null
  return JSON.parse(readFileSync(p, 'utf8'))
}

// The pages for one lesson: verkennen.json entries joined with their slide use.
export function visVan(les, addonMap) {
  const addonNamen = new Set(readdirSync(addonMap).filter((n) => n.endsWith('.vue')).map((n) => basename(n, '.vue')))
  const alle = gebruik(les, addonNamen)
  const lijst = leesVerkennen(les)
  if (!lijst) return { gebruik: alle, paginas: [] }
  const paginas = lijst.map((v) => {
    const g = alle.find((x) => x.component === v.component && (!v.dia || x.dia === v.dia))
    const bron = g?.bron ?? (addonNamen.has(v.component) ? join(addonMap, `${v.component}.vue`) : join(les.map, 'components', `${v.component}.vue`))
    if (!existsSync(bron)) throw new Error(`${les.code} verkennen.json: component ${v.component} bestaat niet`)
    const attrs = { ...(g?.zelfstandig ? g.attrs : {}) }
    for (const [k, w] of Object.entries(v.props ?? {})) attrs[k] = { expr: JSON.stringify(w) }
    const stappen = v.stappen ?? g?.klikken ?? 0
    return { ...v, code: les.code, bron, attrs, stappen, script: g?.script ?? '', klasse: g?.klasse ?? '', map: les.map, id: `${les.code}/${v.slug}` }
  })
  return { gebruik: alle, paginas }
}
