import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

// Run a snippet against scripts/nakijken.py (module `m`) and return its stdout as JSON.
const nakijken = (code: string): unknown => {
  const py = `import importlib.util, json
s = importlib.util.spec_from_file_location("nakijken", "scripts/nakijken.py")
m = importlib.util.module_from_spec(s); s.loader.exec_module(m)
${code}`
  const r = spawnSync('python3', ['-I', '-c', py], { encoding: 'utf8' })
  assert.equal(r.status, 0, r.stderr)
  return JSON.parse(r.stdout)
}

test('een nakijken-notitie telt, een gewone zin of een citaat niet', () => {
  const zinnen = [
    'nakijken: de wet is van 2018',
    'Let op bij het nakijken: kijk naar de naam',
    'je kan nakijken: dat mag',
    'schrijf "nakijken:" voor elke claim',
    'schrijf ‘nakijken:’ voor elke claim',
  ]
  const uit = nakijken(`print(json.dumps([bool(m.NOTE.search(z)) for z in ${JSON.stringify(zinnen)}]))`)
  assert.deepEqual(uit, [true, false, false, false, false])
})

test('de oefening Q4.2 en een domeinfilter bepalen welke lessen meetellen', () => {
  const map = mkdtempSync(join(tmpdir(), 'informatica-'))
  try {
    for (const les of ['B-x/B1-a/B1.1-een', 'Q-x/Q4-a/Q4.2-oefening', 'BB-x/BB1-a/BB1.1-twee']) {
      mkdirSync(join(map, 'lessen', les), { recursive: true })
      writeFileSync(join(map, 'lessen', les, 'lesplan.md'), 'regel\nnakijken: claim\n')
    }
    const uit = nakijken(`import pathlib
m.ROOT = pathlib.Path(${JSON.stringify(map)})
print(json.dumps([[n["id"] for n in m.notes()], [n["id"] for n in m.notes("B")]]))`)
    assert.deepEqual(uit, [
      ['B1.1/lesplan.md:2', 'BB1.1/lesplan.md:2'],
      ['B1.1/lesplan.md:2'],
    ])
  } finally {
    rmSync(map, { recursive: true })
  }
})
