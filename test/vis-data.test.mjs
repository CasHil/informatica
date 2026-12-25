import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { leesAttributen, splitDia, visVan, zelfstandig } from '../scripts/vis-data.mjs'

test('attributen: tekst, expressie, losse vlag en HTML-entiteiten', () => {
  assert.deepEqual(leesAttributen(`titel="a &gt; b" :stap="$clicks + 1" v-bind:max='3' toon`), {
    titel: { tekst: 'a > b' },
    stap: { expr: '$clicks + 1' },
    max: { expr: '3' },
    toon: { expr: 'true' },
  })
})

test('zelfstandig: alleen als elke expressie zonder het script van de dia werkt', () => {
  assert.equal(zelfstandig({ a: { expr: '$clicks * 2' }, b: { tekst: 'x' } }), true)
  assert.equal(zelfstandig({ a: { expr: 'onbekendeVariabele' } }), false)
})

const DEK = `---
theme: x
---
# Een

\`\`\`yaml
---
clicks: 9
---
\`\`\`

<!-- <Spoor /> -->

---
clicks: 3
layout: default
---

# Twee

<div class="breed">
<Spoor :doel="$clicks + 1" naam-van="a &amp; b" />
</div>

---

# Drie

<script setup>
import Elders from '../B1.2-delen/components/Elders.vue'
const rij = [1, 2]
</script>

<Elders :rij="rij" />
<Keuze />
<Onbekend />

---
clicks: 5
---

<Spoor :doel="7" />
`

test('splitDia: dia\'s met hun nummer en instellingen, en een streep in code is geen nieuwe dia', () => {
  const dias = splitDia(DEK)
  assert.deepEqual(dias.map((d) => [d.nummer, d.frontmatter, d.tekst.match(/^# (.*)$/m)?.[1]]), [
    [1, {}, 'Een'], [2, { clicks: '3', layout: 'default' }, 'Twee'], [3, {}, 'Drie'], [4, { clicks: '5' }, undefined],
  ])
  assert.match(dias[0].tekst, /clicks: 9/)
})

test('visVan: een pagina krijgt de gegevens van zijn dia, of van verkennen.json als die iets anders zegt', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'vis-data-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const map = join(root, 'B1.1-tellen')
  const zet = (pad, tekst) => { mkdirSync(dirname(join(root, pad)), { recursive: true }); writeFileSync(join(root, pad), tekst) }
  for (const pad of ['addon/Teller.vue', 'addon/Keuze.vue', 'B1.1-tellen/components/Spoor.vue', 'B1.2-delen/components/Elders.vue']) zet(pad, '')
  zet('B1.1-tellen/slides.md', DEK)
  const vis = (...paginas) => {
    zet('B1.1-tellen/verkennen.json', JSON.stringify(paginas))
    return visVan({ code: 'B1.1', map }, join(root, 'addon')).paginas
  }
  const [eerste, vierde, elders, los] = vis(
    { component: 'Spoor', slug: 'a' },
    { component: 'Spoor', slug: 'b', dia: 4, stappen: 2, props: { doel: 8 } },
    { component: 'Elders', slug: 'c' },
    { component: 'Teller', slug: 'd' },
  )
  assert.deepEqual(eerste, {
    component: 'Spoor', slug: 'a', code: 'B1.1', id: 'B1.1/a', map, bron: join(map, 'components/Spoor.vue'),
    attrs: { doel: { expr: '$clicks + 1' }, naamVan: { tekst: 'a & b' } }, stappen: 3, script: '', klasse: 'breed',
  })
  assert.deepEqual([vierde.attrs, vierde.stappen, vierde.klasse], [{ doel: { expr: '8' } }, 2, ''])
  assert.deepEqual([elders.bron, elders.attrs, elders.stappen], [join(root, 'B1.2-delen/components/Elders.vue'), { rij: { expr: 'rij' } }, 0])
  assert.match(elders.script, /const rij = \[1, 2\]/)
  assert.deepEqual([los.bron, los.attrs, los.stappen], [join(root, 'addon/Teller.vue'), {}, 0])
  assert.deepEqual(visVan({ code: 'B1.1', map }, join(root, 'addon')).gebruik.map((g) => [g.component, g.dia, g.kop]), [['Spoor', 2, 'Twee'], ['Elders', 3, 'Drie'], ['Spoor', 4, '']])
  assert.throws(() => vis({ component: 'Weg', slug: 'x' }), /B1\.1 verkennen\.json: component Weg bestaat niet/)
})
