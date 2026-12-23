import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

const SCRIPTS = join(import.meta.dirname, '..', 'scripts')

function tempRepoWithCopiedScripts(les: string) {
  const root = mkdtempSync(join(tmpdir(), 'inf-'))
  mkdirSync(join(root, 'scripts'))
  for (const f of ['status.py', 'herkomst.py']) cpSync(join(SCRIPTS, f), join(root, 'scripts', f))
  const map = join(root, 'lessen', 'B-x', 'B1-y', 'B1.3-binair-zoeken')
  mkdirSync(map, { recursive: true })
  writeFileSync(join(map, 'lesplan.md'), les)
  return { root, map }
}
const py = (root: string, script: string, ...args: string[]) =>
  execFileSync('python3', [join(root, 'scripts', script), ...args], { encoding: 'utf8' })

test('status.py: linkt alleen gebouwde lessen en laat de rest staan', () => {
  const { root, map } = tempRepoWithCopiedScripts('# Les\n')
  writeFileSync(join(map, 'slides.md'), '---\n---\n')
  writeFileSync(join(root, 'curriculum.md'), '| B1.3 | Binair zoeken | B1 | hv |\n| B1.4 | Sorteren | B1 | hv |\n')
  try {
    assert.match(py(root, 'status.py'), /1 lessen gebouwd, 1 regel\(s\) bijgewerkt/)
    const na = readFileSync(join(root, 'curriculum.md'), 'utf8')
    assert.match(na, /^\| B1\.3 \| \[Binair zoeken\]\(lessen\/B-x\/B1-y\/B1\.3-binair-zoeken\/lesplan\.md\) \| B1 \| hv \|$/m)
    assert.match(na, /^\| B1\.4 \| Sorteren \| B1 \| hv \|$/m)
    assert.match(py(root, 'status.py'), /0 regel\(s\) bijgewerkt/, 'een tweede run verandert niets')
  } finally { rmSync(root, { recursive: true }) }
})

test('herkomst.py: zet gebouwd en nagekeken, en past alleen aan wat is meegegeven', () => {
  const { root, map } = tempRepoWithCopiedScripts('| **Duur** | 50 minuten |\n| **Gemaakt door** | gebouwd: A; nagekeken: B |\n')
  try {
    assert.match(py(root, 'herkomst.py'), /^B1\.3\s+gebouwd: A; nagekeken: B$/m)
    py(root, 'herkomst.py', 'B1.3', '--nagekeken', 'C')
    assert.match(readFileSync(join(map, 'lesplan.md'), 'utf8'), /\| \*\*Gemaakt door\*\* \| gebouwd: A; nagekeken: C \|/)
  } finally { rmSync(root, { recursive: true }) }
})

test('herkomst.py: voegt de rij toe na Duur, met "nog niet" als er niemand nakeek', () => {
  const { root, map } = tempRepoWithCopiedScripts('| **Duur** | 50 minuten |\n| **Vorige les** | x |\n')
  try {
    py(root, 'herkomst.py', 'B1.3', '--gebouwd', 'A')
    assert.equal(readFileSync(join(map, 'lesplan.md'), 'utf8'),
      '| **Duur** | 50 minuten |\n| **Gemaakt door** | gebouwd: A; nagekeken: nog niet |\n| **Vorige les** | x |\n')
  } finally { rmSync(root, { recursive: true }) }
})

function voorkennis(code: string, ...args: string[]) {
  const lader = [
    'import importlib.util, sys, json',
    `spec = importlib.util.spec_from_file_location("voorkennis", ${JSON.stringify(join(SCRIPTS, 'voorkennis.py'))})`,
    'm = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)',
    code,
  ].join('\n')
  return execFileSync('python3', ['-I', '-c', lader, ...args], { encoding: 'utf8' }).trim()
}

test('voorkennis.py: kern in vaste volgorde, keuzethema’s erna, getallen numeriek', () => {
  const uit = JSON.parse(voorkennis('print(json.dumps(m.volgorde(["P1.1","B1.10","B1.9","Z2.1","D1.2","S.1","Q3.1","C1.1"])))'))
  assert.deepEqual(uit, [['S.1', 'D1.2', 'C1.1', 'B1.9', 'B1.10', 'P1.1'], ['Q3.1', 'Z2.1']])
})

test('voorkennis.py: varianten geeft term en afkorting, laat alledaagse en korte woorden weg', () => {
  const uit = JSON.parse(voorkennis('print(json.dumps(sorted(m.varianten("Structured Query Language (SQL)"))))'))
  assert.deepEqual(uit, ['sql', 'structured query language'].map((v) => (v === 'sql' ? 'SQL' : v)).toSorted())
  assert.deepEqual(JSON.parse(voorkennis('print(json.dumps(sorted(m.varianten("`NULL`"))))')), ['NULL'])
  assert.deepEqual(JSON.parse(voorkennis('print(json.dumps(sorted(m.varianten("a"))))')), [])
})

test('voorkennis.py: termen_van leest de Begrippen-tabel en leerling_tekst laat notities en code weg', () => {
  const { root, map } = tempRepoWithCopiedScripts(
    '| Begrip | Vaste term | In één zin |\n| --- | --- | --- |\n| zoeken | binair zoeken | Halveer steeds. |\n| leeg | | x |\n',
  )
  writeFileSync(join(map, 'werkblad.md'), 'Werkblad `verborgen` tekst')
  writeFileSync(join(map, 'slides.md'), '---\ntitle: kop\n---\nZichtbaar\n```py\ncode\n```\n<!-- notitie -->\n<Keuze />')
  try {
    const uit = JSON.parse(voorkennis(`p = __import__("pathlib").Path(sys.argv[1])
print(json.dumps([m.termen_van(p), m.leerling_tekst(p)]))`, map))
    assert.deepEqual(uit[0], [{ term: 'binair zoeken', begrip: 'zoeken', zin: 'Halveer steeds.' }])
    assert.match(uit[1], /Werkblad\s+tekst/)
    assert.match(uit[1], /Zichtbaar/)
    for (const weg of ['verborgen', 'notitie', 'title', 'code', 'Keuze']) assert.doesNotMatch(uit[1], new RegExp(weg))
  } finally { rmSync(root, { recursive: true }) }
})
