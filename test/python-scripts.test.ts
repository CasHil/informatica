import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

// status.py and herkomst.py find the repo from their own location, so each test copies them
// into a small fake repo and runs them there.
const SCRIPTS = join(import.meta.dirname, '..', 'scripts')

function repo(les: string) {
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
  const { root, map } = repo('# Les\n')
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
  const { root, map } = repo('| **Duur** | 50 minuten |\n| **Gemaakt door** | gebouwd: A; nagekeken: B |\n')
  try {
    assert.match(py(root, 'herkomst.py'), /^B1\.3\s+gebouwd: A; nagekeken: B$/m)
    py(root, 'herkomst.py', 'B1.3', '--nagekeken', 'C')
    assert.match(readFileSync(join(map, 'lesplan.md'), 'utf8'), /\| \*\*Gemaakt door\*\* \| gebouwd: A; nagekeken: C \|/)
  } finally { rmSync(root, { recursive: true }) }
})

test('herkomst.py: voegt de rij toe na Duur, met "nog niet" als er niemand nakeek', () => {
  const { root, map } = repo('| **Duur** | 50 minuten |\n| **Vorige les** | x |\n')
  try {
    py(root, 'herkomst.py', 'B1.3', '--gebouwd', 'A')
    assert.equal(readFileSync(join(map, 'lesplan.md'), 'utf8'),
      '| **Duur** | 50 minuten |\n| **Gemaakt door** | gebouwd: A; nagekeken: nog niet |\n| **Vorige les** | x |\n')
  } finally { rmSync(root, { recursive: true }) }
})
