import assert from 'node:assert/strict'
import { test } from 'node:test'
import { maakProefsite } from './proefsite.ts'

const blok = (vraag: string) => `## B1.1-1 (R, havo en vwo)\n\n${vraag}\n\n### Antwoord\n\n- (2) Een zoekboom.\n`

test('de site krijgt de toetspagina\u2019s, de bank en de toetsmaker, en stopt bij een fout', () => {
  const site = maakProefsite()
  site.zet('toetsen/oefentoetsen.json', '[]')
  site.zet('toetsen/figuren/boom.svg', '<svg/>')
  site.zet('toetsen/B.md', blok('![Een <boom>](figuren/boom.svg)\n\nWat is dit?'))
  assert.equal(site.bouw('--zonder-dia', '--zonder-pdf').status, 0)
  const geleverd = JSON.parse(site.lees('dist/site/toetsen/bank/B.json'))
  assert.match(geleverd.vragen[0].vraag, /<img class="figuur" src="\/toetsen\/figuren\/boom\.svg" alt="Een &lt;boom&gt;">/)
  assert.match(geleverd.vragen[0].antwoord, /<strong>2 punten:<\/strong> Een zoekboom/)
  assert.equal(geleverd.units.B1, 'Slim zoeken')
  assert.match(site.lees('dist/site/toetsen/maker.js'), /from '\.\/keuze\.js'/)
  for (const naam of ['kiezer', 'onderdelen', 'slepen']) assert.doesNotMatch(site.lees(`dist/site/toetsen/${naam}.js`), /interface |\.ts'/)
  assert.match(site.pagina('/toetsen/maken/'), /<option value="B">B Grondslagen<\/option>/)
  assert.match(site.pagina('/'), /href="\/toetsen\/"/)
  site.zet('toetsen/B.md', blok('![Weg](figuren/weg.svg)'))
  const kapot = site.bouw('--zonder-dia', '--zonder-pdf')
  assert.notEqual(kapot.status, 0)
  assert.match(kapot.log, /figuur weg\.svg bestaat niet/)
  site.weg()
})
