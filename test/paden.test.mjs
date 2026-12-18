import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { LINT, THEMA, onopgeslagen } from '../scripts/paden.mjs'

test('het diathema is de slidev-brand-submodule', () => {
  assert.ok(existsSync(join(THEMA, 'package.json')))
  assert.ok(existsSync(join(THEMA, 'layouts')))
})

test('de sitecontrole komt uit de lint-map van deze repo', () => {
  assert.ok(existsSync(join(LINT, 'site-check.mjs')))
})

test('onopgeslagen noemt een nieuw bestand in porcelain-vorm', () => {
  const map = mkdtempSync(join(tmpdir(), 'informatica-'))
  try {
    spawnSync('git', ['init', '--quiet'], { cwd: map })
    writeFileSync(join(map, 'nieuw.txt'), 'x')
    assert.equal(onopgeslagen(map), '?? nieuw.txt')
  } finally {
    rmSync(map, { recursive: true })
  }
})
