import assert from 'node:assert/strict'
import { test } from 'node:test'
import { leesAttributen, zelfstandig } from '../scripts/vis-data.mjs'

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
