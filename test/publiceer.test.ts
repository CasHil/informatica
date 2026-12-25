import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { appendFileSync, chmodSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, join } from 'node:path'
import { test, type TestContext } from 'node:test'

const REPO = join(import.meta.dirname, '..')

const schrijfOp = (naam: string, code = '') => `#!/usr/bin/env node
const { appendFileSync, existsSync } = require('node:fs')
const args = process.argv.slice(2)
appendFileSync(process.env.LOGBOEK, ['${naam}', ...args].join(' ') + '\\n')
if (existsSync(process.env.LOGBOEK + '.stuk-${naam}')) process.exit(1)
${code}`

const NPX = schrijfOp('npx', `
if (args.includes('list')) console.log(existsSync(process.env.LOGBOEK + '.nieuw') ? '│ ander-informatica │' : '│ informatica │ informatica.pages.dev │')
if (args.includes('deploy') && existsSync(process.env.LOGBOEK + '.stuk-deploy')) process.exit(1)
if (args.includes('staging')) console.log('Deployed to https://staging.informatica-3jf.pages.dev')`)

function proef(t: TestContext) {
  const map = mkdtempSync(join(tmpdir(), 'publiceer-'))
  t.after(() => { rmSync(map, { recursive: true, force: true }) })
  const root = join(map, 'repo')
  const bin = join(map, 'bin')
  const logboek = join(map, 'logboek')
  for (const d of ['scripts', 'lint']) mkdirSync(join(root, d), { recursive: true })
  mkdirSync(bin)
  for (const f of ['scripts/publiceer.mjs', 'scripts/paden.mjs', 'lint/staging.mjs', 'lint/retry.mjs', 'site.json']) cpSync(join(REPO, f), join(root, f))
  for (const f of ['scripts/site.mjs', 'lint/site-check.mjs', 'lint/site-compare.mjs']) writeFileSync(join(root, f), `import { createRequire } from 'node:module'\nconst require = createRequire(import.meta.url)\n${schrijfOp(f.replaceAll(/.*\/|\.mjs/g, '')).replace(/^.*\n/, '')}`)
  writeFileSync(join(root, '.gitignore'), 'dist/\n')
  mkdirSync(join(root, 'dist'))
  for (const [naam, code] of [['npx', NPX], ['pnpm', schrijfOp('pnpm')]] as const) {
    writeFileSync(join(bin, naam), code)
    chmodSync(join(bin, naam), 0o755)
  }
  const git = (...args: string[]) => {
    const r = spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.org', '-c', 'commit.gpgsign=false', ...args], { cwd: root, encoding: 'utf8' })
    assert.equal(r.status, 0, r.stderr)
    return r.stdout.trim()
  }
  const legVast = (...extra: string[]) => { git('add', '-A'); git('commit', '-qm', 'x', ...extra) }
  git('init', '-qb', 'main')
  legVast()
  git('init', '-q', '--bare', join(map, 'origin'))
  git('remote', 'add', 'origin', join(map, 'origin'))
  git('push', '-q', 'origin', 'main')
  return {
    root, git, legVast,
    maakStuk: (naam: string) => { appendFileSync(`${logboek}.${naam}`, '') },
    draai: (...args: string[]) => {
      writeFileSync(logboek, '')
      const r = spawnSync(process.execPath, [join(root, 'scripts/publiceer.mjs'), ...args], { encoding: 'utf8', env: { ...process.env, LOGBOEK: logboek, PATH: `${bin}${delimiter}${process.env.PATH}` } })
      return { status: r.status, log: r.stdout + r.stderr, stappen: readFileSync(logboek, 'utf8').trim().split('\n').filter(Boolean) }
    },
  }
}

test('publiceren: bouwen, controleren, naar staging, en pas met --promote live', (t) => {
  const p = proef(t)
  const eerst = p.draai('--promote')
  assert.equal(eerst.status, 1)
  assert.match(eerst.log, /nothing staged/)
  assert.deepEqual(eerst.stappen, [])
  const run = p.draai()
  assert.equal(run.status, 0, run.log)
  assert.match(run.log, /Op staging: https:\/\/staging\.informatica-3jf\.pages\.dev\. Er is nog niets live/)
  assert.deepEqual(run.stappen.map((s) => s.split(' ').slice(0, 5).join(' ').replace(p.root, '')), ['site', 'pnpm install --frozen-lockfile --silent', 'site-check /dist/site --decks /dia/ --known', 'npx --yes wrangler@4 pages project', 'npx --yes wrangler@4 pages deploy', 'site-compare /dist/site https://staging.informatica-3jf.pages.dev https://informatica.cashil.dev --skip'])
  assert.ok(run.stappen[2]?.endsWith(`--known ${join(p.root, 'scripts/dia-overloop.json')} --passed ${join(p.root, 'dist/dia-ok.json')}`))
  assert.ok(run.stappen[5]?.endsWith('--skip /dia/'))
  assert.ok(!run.stappen.join().includes('--branch main'))
  const live = p.draai('--promote')
  assert.equal(live.status, 0, live.log)
  assert.match(live.log, /Live: https:\/\/informatica\.cashil\.dev/)
  assert.deepEqual(live.stappen, [`npx --yes wrangler@4 pages deploy ${join(p.root, 'dist/site')} --project-name informatica --branch main --commit-hash ${p.git('rev-parse', 'HEAD')} --commit-message informatica ${p.git('rev-parse', 'HEAD').slice(0, 7)} --commit-dirty false`])
})

test('publiceren kan alleen vanaf een schone main die gelijkloopt met origin', (t) => {
  const p = proef(t)
  const weigert = (reden: RegExp) => {
    const run = p.draai()
    assert.equal(run.status, 1)
    assert.match(run.log, reden)
    assert.deepEqual(run.stappen, [])
  }
  writeFileSync(join(p.root, 'los.md'), 'x')
  weigert(/niet-gecommitte wijzigingen.*\n\?\? los\.md/)
  p.legVast()
  weigert(/loopt niet gelijk met origin\/main/)
  p.git('checkout', '-qb', 'proef')
  weigert(/alleen vanaf main \(nu: proef\)/)
  assert.equal(p.draai('--droog').status, 0)
})

test('een mislukte bouw, controle of installatie stopt voordat er iets wordt geüpload', (t) => {
  for (const [stap, reden] of [['site', /bouwen mislukt/], ['site-check', /sitecontrole mislukt/], ['pnpm', /installeren mislukt/]] as const) {
    const p = proef(t)
    p.maakStuk(`stuk-${stap}`)
    const run = p.draai()
    assert.equal(run.status, 1)
    assert.match(run.log, reden)
    assert.equal(run.stappen.at(-1)?.split(' ')[0], stap)
  }
})

test('--droog uploadt niets, --voorbeeld alleen naar een voorbeeldadres', (t) => {
  const p = proef(t)
  assert.deepEqual(p.draai('--droog').stappen.filter((s) => s.startsWith('npx')), [])
  p.maakStuk('nieuw')
  const run = p.draai('--voorbeeld')
  assert.equal(run.status, 0, run.log)
  assert.match(run.stappen.at(-2) ?? '', /pages project create informatica --production-branch main --force$/)
  assert.match(run.stappen.at(-1) ?? '', /pages deploy \S+ --project-name informatica --branch voorbeeld --commit-hash [0-9a-f]{40} --commit-message informatica [0-9a-f]{7} --commit-dirty false$/)
  assert.equal(existsSync(join(p.root, 'dist/staged.json')), false)
})

test('zonder werkende wrangler stopt het met wat je moet doen', (t) => {
  const p = proef(t)
  p.maakStuk('stuk-npx')
  const run = p.draai()
  assert.equal(run.status, 1)
  assert.match(run.log, /wrangler werkt niet \(eerst: npx wrangler login\)/)
  assert.equal(run.stappen.length, 4)
})

test('een upload die mislukt is niet gepubliceerd, op staging, live en als voorbeeld', (t) => {
  const p = proef(t)
  assert.equal(p.draai().status, 0)
  p.maakStuk('stuk-deploy')
  for (const [args, reden] of [[['--promote'], /uploading to production failed/], [[], /uploading to staging failed/]] as const) {
    const run = p.draai(...args)
    assert.equal(run.status, 1)
    assert.match(run.log, reden)
    assert.doesNotMatch(run.log, /^(Live|Op staging):/m)
  }
  assert.equal(p.draai('--voorbeeld').status, 1)
})
