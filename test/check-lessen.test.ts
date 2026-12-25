import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { after, test } from 'node:test'

const REPO = join(import.meta.dirname, '..')
const root = mkdtempSync(join(tmpdir(), 'check-lessen-'))
after(() => { rmSync(root, { recursive: true, force: true }) })

const LES = 'lessen/B-grondslagen/B1-algoritmen/B1.1-tellen'
const TWEE = 'lessen/B-grondslagen/B1-algoritmen/B1.2-delen'
const zin = (begin: string) => `${begin} ${'met kaartjes op tafel tellen de leerlingen samen verder '.repeat(4)}tot het klopt.`

const lesplan = (code: string, term: string) => `# Lesplan ${code}

${zin(`Les ${code} begint hier`)}

| | |
| --- | --- |
| **Code** | ${code} |
| **Eindtermen** | B1 (herkennen) |
| **Niveau** | havo en vwo |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude; nagekeken: Claude |

## Leerdoelen

[Werkblad](werkblad.md) en [web](https://example.org/).

## Lesverloop in één oogopslag
## Voorkennis activeren
## Uitleg in kleine stappen

| Begrip | Vaste term | In één zin |
| --- | --- | --- |
| iets | ${term} | Uitleg. |

## Voordoen (hardop denken)
## Begeleide inoefening en controle van begrip
## Zelfstandig werken
## Afsluiting (exit-ticket)
## Differentiatie havo/vwo
## Misconcepties

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Tellen begint bij 1 | a | b | c | [Onderzoek](https://example.org/x) |

## Materiaal
`

const SLIDES = `---
theme: ../../../../slidev-brand/theme
addons:
  - ../../../addon
---
# Een

<!-- Vertel. -->

---
clicks: 1
---
# Twee

<Keuze />

<!-- Vraag. -->
`

const verkennen = [{ component: 'Spoor', slug: 'spoor', titel: 'Tellen', intro: 'Kijk.', opdrachten: [{ vraag: 'Wat zie je?' }] }]

const bestanden: Record<string, string> = {
  'curriculum.md': '| B1.1 | Tellen | B1 | hv |\n| B1.2 | Delen | B1 | hv |\n',
  'scripts/intro-basis.json': '{"lessen": [], "domeinen": []}',
  'scripts/voorkennis-basis.json': '{}',
  'slidev-brand/theme/x': '',
  'addon/components/Spoor.vue': '<template/>',
  'lessen/B-grondslagen/domein.md': `# B\n\n${zin('In dit domein')}\n\n## Voor je begint\n\nNiets.\n\n## B1\n\nTellen.\n`,
}
for (const [map, code, term] of [[LES, 'B1.1', 'telraam'], [TWEE, 'B1.2', 'quotiënt']] as const) {
  bestanden[`${map}/lesplan.md`] = lesplan(code, term)
  bestanden[`${map}/slides.md`] = SLIDES
  bestanden[`${map}/werkblad.md`] = '# Werkblad\n'
  bestanden[`${map}/antwoorden.md`] = '# Antwoorden\n'
}
bestanden[`${LES}/verkennen.json`] = JSON.stringify(verkennen, null, 1)

const zet = (pad: string, tekst: string) => {
  mkdirSync(dirname(join(root, pad)), { recursive: true })
  writeFileSync(join(root, pad), tekst)
}
for (const [pad, tekst] of Object.entries(bestanden)) zet(pad, tekst)
for (const f of ['scripts/check_lessen.py', 'scripts/voorkennis.py', 'scripts/alledaags.txt', 'eindtermen.json']) cpSync(join(REPO, f), join(root, f))

const controleer = () => spawnSync('python3', ['-B', join(root, 'scripts/check_lessen.py')], { encoding: 'utf8' })

function problemenNa(pad: string, wijzig: (tekst: string) => string) {
  const voor = readFileSync(join(root, pad), 'utf8')
  const na = wijzig(voor)
  assert.notEqual(na, voor, `${pad}: er verandert niets`)
  zet(pad, na)
  try {
    const r = controleer()
    assert.equal(r.status, 1, `${pad}: de controle hoort te falen`)
    return r.stdout.trim().split('\n').slice(1).map((regel) => regel.trim())
  } finally { zet(pad, voor) }
}

const vervang = (van: string | RegExp, door: string) => (tekst: string) => tekst.replace(van, door)
const erbij = (extra: string) => (tekst: string) => tekst + extra
const vis = (velden: object) => () => JSON.stringify([{ ...verkennen[0], ...velden }], null, 1)

test('goede lessen komen erdoor', () => {
  const r = controleer()
  assert.equal(r.stdout, 'ok: 2 les(sen) gecontroleerd\n')
  assert.equal(r.status, 0, r.stderr)
})

const GEVALLEN: [string, string, (tekst: string) => string, RegExp][] = [
  ['lesplan.md', 'een kop die ontbreekt', vervang('## Voorkennis activeren\n', ''), /mist de kop '## Voorkennis activeren'/],
  ['lesplan.md', 'koppen in een andere volgorde', vervang(/(## Zelfstandig werken\n)(## Afsluiting \(exit-ticket\)\n)/, '$2$1'), /kop '## Afsluiting \(exit-ticket\)' staat niet op de vaste plek/],
  ['lesplan.md', 'een rij die ontbreekt', vervang(/\| \*\*Duur.*\n/, ''), /mist de rij 'Duur'/],
  ['lesplan.md', 'een andere code', vervang('| B1.1 |', '| B1.3 |'), /code in de koptabel is anders/],
  ['lesplan.md', 'een eindterm die niet bestaat', vervang('B1 (herkennen)', 'B1 (herkennen), B9 (x)'), /eindterm B9, die staat niet/],
  ['lesplan.md', 'een ander niveau dan in curriculum.md', vervang('| havo en vwo |', '| alleen vwo |'), /niveau is 'hv' in curriculum\.md, maar 'alleen vwo'/],
  ['lesplan.md', 'een kapotte link', vervang('](werkblad.md)', '](weg.md#a)'), /lesplan\.md:15: link naar 'weg\.md#a' bestaat niet/],
  ['lesplan.md', 'een te korte inleiding', vervang(/met kaartjes.*verder /, ''), /inleiding heeft 7 woorden, dat moeten er 30 tot 90 zijn/],
  ['lesplan.md', 'een inleiding met een lijst', vervang('Les B1.1 begint', '- Les B1.1 begint'), /zonder lijst, tabel of kop/],
  ['lesplan.md', 'een inleiding die begint als een andere', vervang('Les B1.1 begint', 'Les B1.2 begint'), /B1\.2-delen: de inleiding begint net als die van B1\.1-tellen/],
  ['lesplan.md', 'een misconceptie zonder bron', vervang('[Onderzoek](https://example.org/x)', 'Onderzoek'), /'Tellen begint bij 1' heeft geen bron met link/],
  ['lesplan.md', 'een hypothese als bron', vervang('| a | b |', '| hypothese | b |'), /'hypothese' is geen bron/],
  ['lesplan.md', 'andere kolommen bij misconcepties', vervang('| Herstellen |', '| Repareren |'), /kolommen moeten Misconceptie \| Herkennen/],
  ['lesplan.md', 'geen misconcepties', vervang(/\| Misconceptie[\s\S]*?\n\n/, ''), /geen tabel en geen zin dat er geen onderzoek is/],
  ['slides.md', 'een pad naar het thema dat niet bestaat', vervang('slidev-brand/theme', 'thema'), /pad bij 'theme:' bestaat niet/],
  ['slides.md', 'een pad naar de addon dat niet bestaat', vervang('../../../addon', '../../addon'), /pad bij 'addons:' bestaat niet/],
  ['slides.md', 'een slide-overgang', vervang('addons:', 'transition: slide-left\naddons:'), /'transition:' in de headmatter/],
  ['slides.md', 'een dia zonder notities', vervang('<!-- Vraag. -->', ''), /slide 2 heeft geen sprekersnotities/],
  ['slides.md', 'een keuzevraag zonder clicks', vervang('clicks: 1', 'layout: default'), /slide 2 gebruikt <Keuze> zonder 'clicks:'/],
  ['slides.md', 'een oude kleur', erbij('<p style="color:#1e3a2b">x</p>'), /slides\.md: oud bosgroen/],
  ['slides.md', 'iets van binnenuit in de notities', vervang('Vraag.', 'Zie\nhet deck.'), /slides\.md \(notities\):18: interne verwijzing 'deck'/],
  ['werkblad.md', 'een bestand uit de repository', erbij('\nZie lesplan.md.\n'), /werkblad\.md:3: interne verwijzing 'lesplan\.md'/],
  ['werkblad.md', 'een woord dat pas later wordt uitgelegd', erbij('\nReken het quotiënt uit.\n'), /B1\.1: 'quotiënt' wordt pas in B1\.2 uitgelegd/],
  ['antwoorden.md', 'hoe de les gemaakt is', erbij('\nVraag het Casper.\n'), /antwoorden\.md:3: interne verwijzing 'Casper'/],
  ['verkennen.json', 'geen lijst', () => '{}', /moet een lijst zijn/],
  ['verkennen.json', 'een onbekend veld', vis({ kleur: 'geel' }), /onbekend veld 'kleur'/],
  ['verkennen.json', 'een onderdeel dat niet bestaat', vis({ component: 'Weg' }), /component 'Weg' bestaat niet/],
  ['verkennen.json', 'een ongeldig adres', vis({ slug: 'Een Spoor' }), /slug 'Een Spoor' ontbreekt, is ongeldig of dubbel/],
  ['verkennen.json', 'twee keer hetzelfde adres', () => JSON.stringify([...verkennen, ...verkennen], null, 1), /item 2: slug 'spoor' .* dubbel/],
  ['verkennen.json', 'geen intro', vis({ intro: ' ' }), /item 1 mist 'intro'/],
  ['verkennen.json', 'een vraag als titel', vis({ titel: 'Hoe tel je?' }), /titel 'Hoe tel je\?' is geen kort onderwerp/],
  ['verkennen.json', 'een te lange titel', vis({ titel: 't'.repeat(41) }), /hoogstens 40 tekens/],
  ['verkennen.json', 'een begrip zonder uitleg', vis({ begrippen: [{ term: 'rij' }] }), /begrippen moet een lijst/],
  ['verkennen.json', 'een leeg onderschrift', vis({ onderschriften: ['a', ''] }), /onderschriften moet een lijst van teksten/],
  ['verkennen.json', 'geen opdrachten', vis({ opdrachten: [] }), /mist opdrachten met een 'vraag'/],
  ['verkennen.json', 'een instelling die geen naam is', vis({ instellingen: { 'doel-1': {} } }), /instelling 'doel-1' is geen propnaam/],
]

for (const [bestand, wat, wijzig, melding] of GEVALLEN) {
  test(`${bestand}: ${wat} wordt gemeld, en verder niets`, () => {
    const problemen = problemenNa(`${LES}/${bestand}`, wijzig)
    assert.equal(problemen.length, 1, problemen.join('\n'))
    assert.match(problemen[0] ?? '', melding)
  })
}

test('curriculum.md, domein.md, de addon en de lijst met inleidingen worden ook gecontroleerd', () => {
  assert.match(problemenNa('curriculum.md', vervang(/.*B1\.2.*\n/, '')).join(), /lescode B1\.2 staat niet in curriculum\.md/)
  assert.match(problemenNa('curriculum.md', (t) => t.replaceAll('| hv |', '| v |')).join(), /B1 heeft alleen vwo-lessen/)
  assert.match(problemenNa('curriculum.md', erbij('[x](weg.md)\n')).join(), /curriculum\.md:3: link naar 'weg\.md'/)
  assert.match(problemenNa('lessen/B-grondslagen/domein.md', vervang(/## B1[\s\S]*/, '')).join(), /domein\.md mist '## B1' met tekst/)
  assert.match(problemenNa('addon/components/Spoor.vue', erbij('#3F6A4B')).join(), /addon\/components\/Spoor\.vue: oud bosgroen/)
  assert.match(problemenNa('scripts/intro-basis.json', () => '{"lessen": ["B1.1", "Z9.9"], "domeinen": []}').join('\n'), /haal 'B1\.1' uit scripts\/intro-basis\.json\n.*'Z9\.9' bestaat niet/)
})

test('wat wel mag: code met bestandsnamen, onderzoek dat er niet is, en een woord op de lijst', () => {
  const goed = (pad: string, wijzig: (tekst: string) => string) => {
    const voor = readFileSync(join(root, pad), 'utf8')
    zet(pad, wijzig(voor))
    const r = controleer()
    zet(pad, voor)
    assert.equal(r.status, 0, r.stdout)
  }
  goed(`${LES}/werkblad.md`, erbij('\n```html\n[x](weg.md) stijl.css\n```\n'))
  goed(`${LES}/werkblad.md`, erbij('\nClaude Shannon telde ook.\n'))
  goed(`${LES}/lesplan.md`, vervang(/\| Misconceptie[\s\S]*?\n\n/, 'Voor deze les is geen onderzoek naar misconcepties gevonden.\n\n'))
  zet('scripts/voorkennis-basis.json', '{"B1.1": ["quotiënt"]}')
  goed(`${LES}/werkblad.md`, erbij('\nReken het quotiënt uit.\n'))
})
