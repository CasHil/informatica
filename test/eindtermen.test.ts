import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { eindtermenLijst, eindtermenVanLes, introVanLesplan, leesDomein, linkLessen, voorkennisLijst } from '../scripts/eindtermen.ts'

const bron = JSON.parse(readFileSync(new URL('../eindtermen.json', import.meta.url), 'utf8')).eindtermen

const bestaat = (c: string) => c !== 'B9.9'

test('every eindterm has a name, a text and its own page at SLO', () => {
  assert.equal(Object.keys(bron).length, 57)
  for (const [code, t] of Object.entries<{ naam: string, tekst: string, url: string }>(bron)) {
    assert.match(t.tekst, /De kandidaat kan/, code)
    assert.match(t.url, /^https:\/\/www\.slo\.nl\/.*\/examenprogramma\/.+\/$/, code)
    assert.ok(t.naam, code)
  }
})

test('the eindtermen of a lesson are split outside brackets', () => {
  assert.deepEqual(eindtermenVanLes('B1 (herkennen (kort), onderzoeken; meten), D2 (code lezen)'), [
    { code: 'B1', les: 'herkennen (kort), onderzoeken; meten' }, { code: 'D2', les: 'code lezen' },
  ])
  assert.deepEqual(eindtermenVanLes('P1 Analyse (effect), P2 (vorm). In het examenprogramma heet het "P"').map((e) => e.code), ['P1', 'P2'])
  assert.deepEqual(eindtermenVanLes('H1 (model), met C2 en C5 als voorkennis').map((e) => e.code), ['H1'])
  assert.deepEqual(eindtermenVanLes('N1 (risico) en N2 (maatregel)').map((e) => e.code), ['N1', 'N2'])
  assert.deepEqual(eindtermenVanLes('B1 (net als bij D2, B3), D2 &amp; meer (lezen)'), [{ code: 'B1', les: 'net als bij D2, B3' }, { code: 'D2', les: 'lezen' }])
  assert.deepEqual(eindtermenVanLes('B1, D2'), [{ code: 'B1', les: '' }, { code: 'D2', les: '' }])
  assert.deepEqual(eindtermenVanLes('nog kiezen: B1'), [])
  assert.deepEqual(eindtermenVanLes('L3 (delen), met een eerste blik op L4 (inbraak)').map((e) => e.code), ['L3', 'L4'])
})

test('an eindterm links to SLO, and an unknown one stops the build', () => {
  assert.match(eindtermenLijst('B4 (regels)', bron), /<a href="https:\/\/www\.slo\.nl\/[^"]*subdomein-b4\/" rel="noopener">B4 Grammatica's<\/a><span>regels<\/span>/)
  assert.equal(eindtermenLijst('A1', { A1: { naam: 'Meten & <weten>', tekst: '', url: 'u' } }), '<ul class="termen-les"><li><a href="u" rel="noopener">A1 Meten &amp; &lt;weten&gt;</a></li></ul>')
  assert.throws(() => eindtermenLijst('B9 (iets)', bron), /B9/)
})

test('prior knowledge becomes a list; later sentences stay whole', () => {
  assert.equal(voorkennisLijst('lijsten (D1.13), <code>f(a), b</code> (D1.7); en lussen (D1.8). Vwo: klassen (D1.26), recursie (D1.28)'),
    '<ul><li>lijsten (D1.13)</li><li><code>f(a), b</code> (D1.7)</li><li>lussen (D1.8)</li><li>Vwo: klassen (D1.26), recursie (D1.28)</li></ul>')
  assert.equal(voorkennisLijst('rij (index, a), <a href="/x;,">lus</a> (D1.8)'), '<ul><li>rij (index, a)</li><li><a href="/x;,">lus</a> (D1.8)</li></ul>')
  assert.equal(voorkennisLijst('geen'), 'geen')
  assert.equal(voorkennisLijst('lijsten (D1.13).'), 'lijsten (D1.13).')
})

test('lesson codes become links, not inside links or code, and only when the lesson exists', () => {
  assert.equal(linkLessen('B1.2, <code>B1.2</code>, <a href="/x/">B1.2</a>, B9.9, UX1.10', bestaat),
    '<a href="/les/B1.2/">B1.2</a>, <code>B1.2</code>, <a href="/x/">B1.2</a>, B9.9, <a href="/les/UX1.10/">UX1.10</a>')
})

test('the introduction stands between the title and the table', () => {
  assert.equal(introVanLesplan('# Les\n\nEen verhaal.\n\n| | |\n| --- | --- |\n\nLater.\n\n## Leerdoelen\n'), 'Een verhaal.')
  assert.equal(introVanLesplan('# Les\n\nEen # en a | b ## c.\n\n| | |\n'), 'Een # en a | b ## c.')
  assert.equal(introVanLesplan('Geen titel.\n\n| | |\n'), '')
  assert.equal(introVanLesplan('# Les\n\n| | |\n\nLater.\n\n## Leerdoelen\n'), '')
})

test('domein.md is read per part', () => {
  const d = leesDomein('# B: Naam\n\nIntro.\n\n## Voor je begint\n\n- a\n\n## B1\n\nEen.\n')
  assert.equal(d.intro, 'Intro.')
  assert.deepEqual([...d.delen], [['Voor je begint', '- a'], ['B1', 'Een.']])
  assert.deepEqual(leesDomein('# B\n\nOver ## en # x.\n\n##  B1 \n\nEen.\nTwee.\n'), { intro: 'Over ## en # x.', delen: new Map([['B1', 'Een.\nTwee.']]) })
})
