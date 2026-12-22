import assert from 'node:assert/strict'
import { test } from 'node:test'
import { LOKALEN, alsSom, alsTekst, hints, kiesLokaal, naarBits, naarGetal, probeer } from '../lessen/C-informatie/C4-standaardrepresentaties/C4.1-tellen-met-twee-cijfers/components/escaperoom-slot.ts'

const bits = (tekst: string) => [...tekst].map((t) => t === '1')

test('bits en getal: links zit de 16, en heen en terug geeft hetzelfde getal', () => {
  assert.equal(alsTekst(naarBits(22)), '10110')
  assert.equal(naarGetal(bits('01001')), 9)
  for (let n = 0; n < 32; n++) assert.equal(naarGetal(naarBits(n)), n)
})

test('elk lokaal heeft twee tot vier enen en is achterstevoren een ander getal', () => {
  assert.ok(LOKALEN.length >= 10)
  for (const n of LOKALEN) {
    const tekst = alsTekst(naarBits(n))
    const enen = [...tekst].filter((t) => t === '1').length
    assert.ok(enen >= 2 && enen <= 4, tekst)
    assert.notEqual(tekst, [...tekst].toReversed().join(''))
  }
})

test('kiesLokaal: een gevraagd lokaal mag alleen uit de lijst, en nooit twee keer hetzelfde', () => {
  assert.equal(kiesLokaal(0, 22), 22)
  assert.ok(LOKALEN.includes(kiesLokaal(0.5, 99)))
  assert.ok(LOKALEN.includes(kiesLokaal(0.5, Number.NaN)))
  for (const vorige of LOKALEN) for (const toeval of [0, 0.5, 0.999]) assert.notEqual(kiesLokaal(toeval, undefined, vorige), vorige)
})

test('de deur gaat alleen open met het lokaalnummer', () => {
  for (const lokaal of LOKALEN) for (let n = 0; n < 32; n++) assert.equal(probeer(naarBits(n), lokaal).open, n === lokaal)
})

test('een fout antwoord zegt welk getal er staat en wat ermee mis is', () => {
  assert.match(probeer(bits('00000'), 22).tekst, /Alles staat uit/)
  assert.match(probeer(bits('01101'), 22).tekst, /Dit is 13.*achterstevoren/)
  assert.match(probeer(bits('10100'), 22).tekst, /Dit is 20.*te weinig/)
  assert.match(probeer(bits('11110'), 22).tekst, /Dit is 30.*te veel/)
})

test('de laatste hint rekent met het lokaal van nu, en de som klopt', () => {
  assert.match(hints(22)[2], /Past 16 in 22\? Ja.*blijft 6 over/)
  assert.match(hints(9)[2], /Past 16 in 9\? Nee/)
  assert.equal(alsSom(22), '16 + 4 + 2')
})
