import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test, type TestContext } from 'node:test'

const deck = (slides: string[]) => `<!doctype html><title>slidev</title><body style="margin:0"><script>
const slides = ${JSON.stringify(slides)}
const show = () => {
  const n = Number(location.hash.match(/\\d+/)[0])
  document.body.innerHTML = n > slides.length ? '' : '<div class="slidev-slide-content" style="position:relative;width:1280px;height:720px"><div class="slidev-page-' + n + '">' + slides[n - 1] + '</div></div>'
}
addEventListener('hashchange', show)
show()
</script>`

const FITS = '<p>fits</p>'
const wide = (px: number) => `<div style="width:${1280 + px}px">too wide</div>`

function site(t: TestContext, files: Record<string, string>) {
  const root = mkdtempSync(join(tmpdir(), 'site-check-'))
  t.after(() => { rmSync(root, { recursive: true, force: true }) })
  const put = (name: string, text: string) => {
    mkdirSync(dirname(join(root, name)), { recursive: true })
    writeFileSync(join(root, name), text)
  }
  for (const [name, text] of Object.entries(files)) put(`site/${name}`, text)
  const check = (...args: string[]) => new Promise<{ status: number | null, log: string }>((done) => {
    const run = spawn(process.execPath, [join(import.meta.dirname, '../site-check.mjs'), join(root, 'site'), '--offline', ...args])
    let log = ''
    for (const stream of [run.stdout, run.stderr]) stream.on('data', (d: Buffer) => { log += d.toString() })
    run.on('close', (status) => { done({ status, log }) })
  })
  return { root, put, check }
}

test('a page, file or image that does not exist fails the check, and names the page that links to it', async (t) => {
  const { check } = site(t, {
    'index.html': '<a href="/a/">a</a><a href="mailto:x@example.org">m</a><a href="#top">t</a><a href="https://example.org/">x</a>',
    'a/index.html': '<a href="../b/?q=1&amp;r=2#deel">b</a><img src="weg.png"><a href="/les.pdf">pdf</a><a href="/c">c</a>',
    'b/index.html': '<a href="/niet-hier/">weg</a><a href="/../../etc/hosts">buiten</a>',
    'c.html': 'ok',
    'les.pdf': 'pdf',
    'los/index.html': '<a href="/ook-niet/">nobody links here</a>',
  })
  const { status, log } = await check()
  assert.equal(status, 1)
  assert.deepEqual(log.match(/^dead link: .*$/gm), [
    'dead link: /a/ -> /a/weg.png (no such file)',
    'dead link: /b/ -> /niet-hier/ (no such file)',
    'dead link: /b/ -> /etc/hosts (no such file)',
  ])
})

test('a site without dead links passes', async (t) => {
  const { status, log } = await site(t, { 'index.html': '<a href="/a%20b/">a</a>', 'a b/index.html': '<a href="/">home</a>' }).check()
  assert.equal(status, 0, log)
  assert.match(log, /2 pages, 0 external links \(not checked\)/)
})

test('decks: a slide that sticks out and a deck that shows nothing fail; what passed is not opened again', async (t) => {
  const decks = { good: deck([FITS, FITS]), wide: deck([FITS, FITS, wide(40)]), known: deck([wide(30)]), worse: deck([wide(31)]), blank: deck([]) }
  const { root, put, check } = site(t, {
    'index.html': Object.keys(decks).map((name) => `<a href="/dia/${name}/">${name}</a>`).join(''),
    ...Object.fromEntries(Object.entries(decks).map(([name, html]) => [`dia/${name}/index.html`, html])),
  })
  put('known.json', JSON.stringify({ '/dia/known/#/1': 30, '/dia/worse/#/1': 30 }))
  const args = ['--decks', '/dia/', '--known', join(root, 'known.json'), '--passed', join(root, 'passed.json')]
  const { status, log } = await check(...args)
  assert.equal(status, 1)
  assert.deepEqual(log.match(/^slide overflow: .*$/gm), [
    'slide overflow: /dia/blank/#/1: the deck shows no slide',
    'slide overflow: /dia/wide/#/3: "too wide" sticks out 40 px',
    'slide overflow: /dia/worse/#/1: "too wide" sticks out 31 px (known: 30 px)',
  ])
  assert.ok(existsSync(join(root, 'passed.json')))
  assert.deepEqual(Object.keys(JSON.parse(readFileSync(join(root, 'passed.json'), 'utf8'))).toSorted(), ['/dia/good/', '/dia/known/'])

  for (const name of ['wide', 'worse', 'blank']) put(`site/dia/${name}/index.html`, 'no deck any more')
  const again = await check(...args)
  assert.equal(again.status, 0, again.log)
  assert.match(again.log, /opening 0 of 2 decks, the rest already passed/)
})
