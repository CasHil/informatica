import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

const REPO = join(import.meta.dirname, '..')

const NEPBOUW_VIS = `import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
export async function bouwVis(paginas, uit) {
  mkdirSync(join(uit, 'assets'), { recursive: true })
  writeFileSync(join(uit, 'assets', 'app.js'), 'go()')
  writeFileSync(join(uit, 'assets', 'app.css'), 'b{}')
  return { js: '/visualisaties/assets/app.js', css: ['/visualisaties/assets/app.css'] }
}`

const NEPBOUW_DIA = `import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
const [bron, uit, basis] = process.argv.slice(2)
const tekst = readFileSync(bron, 'utf8')
if (tekst.includes('STUK')) { console.error('dia kapot'); process.exit(1) }
mkdirSync(join(uit, 'assets'), { recursive: true })
writeFileSync(join(uit, 'index.html'), '<!doctype html>' + basis + tekst)
writeFileSync(join(uit, '_redirects'), '/* /index.html 200')
writeFileSync(join(uit, 'assets', 'museo-sans-rounded-700-Ab1.otf'), 'eigendom')
writeFileSync(join(uit, 'assets', 'deck.css'), '@font-face{font-family:"Museo Sans Rounded";src:url(./museo-sans-rounded-700-Ab1.otf) format("opentype")}')
writeFileSync(join(uit, 'assets', 'deck.js'), tekst.includes('LEK') ? 'const f="museo-sans"' : 'const f="Museo Sans Rounded"')`

const lesplan = (code: string, eindtermen: string, extra = '') => `# Lesplan ${code}: Titel

Inleiding van ${code} met [de map](../).

| | |
| --- | --- |
| **Code** | ${code} |
| **Eindtermen** | ${eindtermen} |
| **Niveau** | havo en vwo |
| **Voorkennis** | tellen (B1.1), lussen (Z9.9) |
| **Gemaakt door** | gebouwd: een model |

## Leerdoelen

Doel van ${code}.
${extra}`

const LES_B11 = `
**nakijken:** dit is een claim. **[open: vraag aan mezelf]** Zin erna [open: nog een].

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Start | 2 | Vraagt iets | Schrijft iets |
| 0:04 | Ontdekken | 3 tot 5 | Kijkt toe | Raadt |

## Uitleg

**Slide 8, 6 minuten.** Leg uit.

**Slides 9 en 10.** Leg meer uit.

**Slide 11 tot en met 13, 4 minuten.** Oefen samen.

## Uitleg

Nog eens. <script>alert(1)</script> <b onclick="x()">vet</b> H<sub>2</sub>O

[werkblad](werkblad.md#opdracht-1) [dia](slides.md) [antwoord](antwoorden.md) [volgende](../B1.2-twee/lesplan.md)
[python](zoek.py) [weg](bestaat-niet.py) [onderdeel](components/Spoor.vue) [bronnen](../../../../bronnen.md)
[buiten](../../../../../../etc/passwd) [script](javascript:alert) [web](https://example.org/) [repo](../../../../site.json)

## Begrippen

| Begrip | Vaste term | In één zin |
| --- | --- | --- |
| zoeken | \`binair zoeken\` | Halveren. |

## Materiaal

Kaartjes.
`

const VERKENNEN = [{
  component: 'Spoor', dia: 2, slug: 'spoor', titel: 'Zoeken </script>', intro: 'Kijk **goed**.', kern: 'Halveren helpt.',
  props: { doel: 37 }, onderschriften: ['Begin', 'Stap `1`'],
  begrippen: [{ term: 'Rij', uitleg: 'Vakjes.' }], opdrachten: [{ vraag: 'Wat nu?', antwoord: 'Dit.' }],
}, { component: 'Kubus3D', slug: 'kubus', titel: 'Kubus', intro: 'Draai.', opdrachten: [{ vraag: 'Draai?' }] }]

const CURRICULUM = `# Curriculum
## Kernprogramma
### B: Grondslagen (3 lessen)
Een zin over B.
| Code | Titel | Eindterm | Niveau |
| --- | --- | --- | --- |
| B1.1 | [Tellen & zo](lessen/x/lesplan.md) | B1 | hv |
| B1.2 | Twee | B1 | hv |
| B2.1 | Drie | B2 | v (alleen vwo) |
### A: Leeg
### S: Start (1 les)
| S.1 | Begin | A2 | hv |
## Keuzethema's
### Groep 1: G tot en met N
#### K: Computers
| K1.1 | Chips | K1 | hv |
### Groep 2: O tot en met R
#### P: User experience
| UX1.1 | Voelen | hv |
## Bouwvolgorde
| B1.1 | telt niet mee | B1 | hv |
`

const LESSEN: Record<string, [string, string]> = {
  'S-start/S-start/S.1-begin': ['S.1', 'A2 (kiezen)'],
  'B-grondslagen/B1-slim-zoeken/B1.1-tellen': ['B1.1', 'B1 (herkennen), D2 (lezen)'],
  'B-grondslagen/B1-slim-zoeken/B1.2-twee': ['B1.2', 'B1 (gebruiken)'],
  'B-grondslagen/B2-rijen/B2.1-drie': ['B2.1', 'B2 (kiezen)'],
  'K-computers/K1-chips/K1.1-chips': ['K1.1', 'K1 (uitleggen)'],
  'UX-user/UX1-effect/UX1.1-voelen': ['UX1.1', 'P1 (uitleggen)'],
}

export interface Proefsite {
  root: string
  zet: (pad: string, tekst: string) => void
  lees: (pad: string) => string
  pagina: (pad: string) => string
  bestaat: (pad: string) => boolean
  bouw: (...args: string[]) => { status: number | null, log: string }
  weg: () => void
}

export function maakProefsite(): Proefsite {
  const root = mkdtempSync(join(tmpdir(), 'proefsite-'))
  const zet = (pad: string, tekst: string) => {
    mkdirSync(dirname(join(root, pad)), { recursive: true })
    writeFileSync(join(root, pad), tekst)
  }
  const lees = (pad: string) => readFileSync(join(root, pad), 'utf8')
  for (const f of ['site.mjs', 'vis-data.mjs', 'paden.mjs', 'kop.mjs', 'chromium.mjs', 'eindtermen.ts', 'lesopbouw.ts', 'site.css', 'lesgolf.svg', 'toets']) cpSync(join(REPO, 'scripts', f), join(root, 'scripts', f), { recursive: true })
  for (const f of ['site.json', 'eindtermen.json', 'package.json']) cpSync(join(REPO, f), join(root, f))
  zet('scripts/vis-bouw.mjs', NEPBOUW_VIS)
  zet('scripts/site-dia.mjs', NEPBOUW_DIA)
  zet('scripts/vis/main.ts', '')
  zet('package-lock.json', '{}')
  zet('slidev-brand/theme/thema.css', 'a{}')
  zet('addon/components/Kubus3D.vue', '<template/>')
  zet('bronnen.md', '# Bronnen\n\n[Alle lessen](curriculum.md)\n')
  zet('zo-werken-de-lessen.md', '# Zo werken ze\n\nWaarom.\n\n[figuur: lesgolf]\n\nDaarna.\n')
  zet('curriculum.md', CURRICULUM)
  mkdirSync(join(root, 'node_modules'))
  symlinkSync(join(REPO, 'lint', 'node_modules', 'markdown-it'), join(root, 'node_modules', 'markdown-it'), 'junction')
  for (const [familie, diktes] of Object.entries({ 'bricolage-grotesque': [800], figtree: [400, 600, 700], nunito: [300, 700, 900] })) {
    for (const g of diktes) zet(`node_modules/@fontsource/${familie}/files/${familie}-latin-${g}-normal.woff2`, `${familie} ${g}`)
  }
  for (const [map, [code, eindtermen]] of Object.entries(LESSEN)) {
    zet(`lessen/${map}/lesplan.md`, lesplan(code, eindtermen, code === 'B1.1' ? LES_B11 : ''))
    zet(`lessen/${map}/slides.md`, `---\ntheme: x\n---\n# ${code}\n`)
    zet(`lessen/${map}/werkblad.md`, `# Werkblad\n\n## Opdracht 1\n\n**a.** Reken uit.\n`)
    zet(`lessen/${map}/antwoorden.md`, '# Antwoorden\n\nOpdracht 1 (R): 42\n')
  }
  const b11 = 'lessen/B-grondslagen/B1-slim-zoeken/B1.1-tellen'
  zet(`${b11}/slides.md`, '---\ntheme: x\n---\n# Een\n\nnakijken: jaartal\n\n---\nclicks: 4\n---\n# Twee\n\n<Spoor :doel="1" kleur="geel" />\n')
  zet(`${b11}/components/Spoor.vue`, '<template/>')
  zet(`${b11}/zoek.py`, 'print(1)')
  zet(`${b11}/verkennen.json`, JSON.stringify(VERKENNEN))
  zet('lessen/B-grondslagen/domein.md', '# B: Grondslagen\n\nIntro van B.\n\n## Voor je begint\n\nNeem B1.2 mee.\n\n## B1\n\nOver zoeken.\n')
  zet('lessen/Z-los/Z1-los/Z1.1-los/slides.md', '# Los\n')
  return {
    root, zet, lees,
    pagina: (pad) => lees(join('dist/site', pad, pad.endsWith('/') ? 'index.html' : '')),
    bestaat: (pad) => existsSync(join(root, pad)),
    bouw: (...args) => {
      const r = spawnSync(process.execPath, ['scripts/site.mjs', ...args], { cwd: root, encoding: 'utf8' })
      return { status: r.status, log: r.stdout + r.stderr }
    },
    weg: () => { rmSync(root, { recursive: true, force: true }) },
  }
}
