import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ditLeerJe, hintsBijOpdrachten, koppelInhoud, koppelTijdlijn, metFeiten, splitsVraag, stapelTabellen, vouwDeel } from '../scripts/lesopbouw.ts'

const opdracht = (id: string, kop: string, tekst = '') => `<section class="wb-opdracht" id="${id}"><h2 id="${id}-kop">${kop}</h2>${tekst}</section>`
const hints = (...punten: string[]) => `<section class="wb-opdracht" id="hints"><h2 id="hints-kop">Hints</h2><ul>${punten.map((p) => `<li>${p}</li>`).join('')}</ul></section>`
const werkblad = (html: string) => html.slice(0, html.indexOf('hints-papier'))

test('ditLeerJe: de zin na de vaste kop, of niets', () => {
  assert.equal(ditLeerJe('Naam: … Klas: …\n\n**Dit leer je.** Je zoekt snel.\n\n## Opdracht 1'), 'Je zoekt snel.')
  assert.equal(ditLeerJe('# Werkblad\n\nDit leer je niet.'), '')
})

test('hints: elke hint staat dicht onder zijn eigen opdracht en blijft op papier achteraan', () => {
  const uit = hintsBijOpdrachten(
    opdracht('opdracht-1', 'Opdracht 1: raad') + opdracht('opdracht-10', 'Opdracht 10: reken')
      + hints('<strong>Opdracht 10, hint 1.</strong> Kijk links.', '<strong>Opdracht 1b, hint 2.</strong> Tel eerst.'), 'x')
  const [een = '', tien = ''] = werkblad(uit).split('id="opdracht-10"')
  assert.match(een, /<summary>Hint 2 bij b<\/summary><p>Tel eerst\.<\/p>/)
  assert.doesNotMatch(een, /Kijk links/)
  assert.match(tien, /<summary>Hint 1<\/summary><p>Kijk links\.<\/p>/)
  assert.match(uit, /class="hints-papier wb-opdracht" id="hints"/)
})

test('hints: ook bij een stap in de tekst, een tussenkop en de opdracht die (extra) heet', () => {
  const blad = opdracht('practicum', 'Practicum', '<p><strong>Stap 1.</strong> Kies.</p><p><strong>Stap 2.</strong> Bouw.</p><h3>Fase 3: test</h3><p>Test.</p>')
    + opdracht('opdracht-4', 'Opdracht 4: verder denken (extra)')
  const uit = werkblad(hintsBijOpdrachten(blad + hints(
    '<strong>Stap 1, hint 1.</strong> A.', '<strong>Fase 3, hint 1.</strong> B.', '<strong>Extra, hint 1.</strong> C.'), 'x'))
  assert.match(uit, /Kies\.<\/p><div class="hints"[^>]*aria-label="Hints bij Stap 1"/)
  assert.match(uit, /<p>Test\.<\/p><div class="hints"[^>]*aria-label="Hints bij Fase 3"/)
  assert.match(uit, /\(extra\)<\/h2><div class="hints"/)
})

test('hints: niet in een kader na de stap, en niet achter een extra stuk van hetzelfde deel', () => {
  const stap = hintsBijOpdrachten(`<section><p><strong>Stap 1.</strong> Kies.</p><blockquote><p>Tip</p></blockquote></section>${hints('<strong>Stap 1, hint 1.</strong> Begin klein.')}`, 'x')
  assert.match(werkblad(stap), /Kies\.<\/p><div class="hints"[\s\S]*<blockquote>/)
  const deel = hintsBijOpdrachten(opdracht('a', 'Deel A', '<p>Doe</p><h3>Extra: oud</h3><p>Kijk</p>') + opdracht('e', 'Extra: terug') + hints('<strong>Deel A, hint 1.</strong> Een.', '<strong>Extra, hint 1.</strong> Twee.'), 'x')
  assert.match(werkblad(deel), /Doe<\/p><div class="hints"[\s\S]*Een\.[\s\S]*Extra: oud[\s\S]*Extra: terug[\s\S]*Twee\./)
})

test('antwoorden: een link in de inhoud komt uit bij de kop', () => {
  const uit = koppelInhoud('<a href="#het-gesprek">gesprek</a><h2>Het gesprek</h2><h2>Los</h2>', (tekst) => tekst.toLowerCase().replaceAll(' ', '-'))
  assert.equal(uit, '<a href="#antwoord-het-gesprek">gesprek</a><h2 id="antwoord-het-gesprek">Het gesprek</h2><h2>Los</h2>')
})

test('hints: zonder plek staan ze samen onderaan, en een verkeerd geschreven hint stopt de bouw', () => {
  const uit = hintsBijOpdrachten(opdracht('opdracht-1', 'Opdracht 1') + hints('<strong>Planblad, hint 1.</strong> Begin klein.'), 'x')
  assert.match(uit, /hints-los[\s\S]*<summary>Planblad, hint 1<\/summary>/)
  assert.throws(() => hintsBijOpdrachten(hints('Opdracht 1: kijk goed.'), 'B1.1 werkblad.md'), /B1\.1 werkblad\.md: 1 hint/)
  assert.equal(hintsBijOpdrachten('<p>geen hints</p>', 'x'), '<p>geen hints</p>')
})

const deel = (id: string) => `<section class="lp-deel" id="${id}">${vouwDeel(`<h2 id="${id}-kop">${id}</h2><p>tekst</p>`, id)}</section>`

test('lesplan: alleen leerdoelen, materiaal en lesverloop staan open, de feiten staan bij de rest', () => {
  const uit = metFeiten('<h1>Lesplan</h1><p>B1</p>', deel('leerdoelen') + deel('materiaal') + deel('lesverloop-in-een-oogopslag') + deel('uitleg'))
  assert.equal(uit.match(/<details/g)?.length, 2)
  assert.ok(uit.startsWith('<h1>Lesplan</h1><section class="lp-deel" id="leerdoelen">'))
  assert.ok(uit.indexOf('Eindtermen en voorkennis') > uit.indexOf('lesverloop'))
  assert.ok(uit.indexOf('Eindtermen en voorkennis') < uit.indexOf('id="uitleg"'))
})

const tabel = (cel: string) => `<div class="tabel"><table><tr><th>Tijd</th><th>Docent</th><th>Leerling</th></tr><tr><td>${cel}</td><td>${cel}</td><td></td></tr></table></div>`

test('tabellen: zinnen worden op de telefoon een blok per rij, korte cellen niet', () => {
  const lang = stapelTabellen(tabel('Vraagt wat er op het scherm komt'))
  assert.match(lang, /class="tabel stapel"/)
  assert.match(lang, /<td data-kop="Docent"><div>Vraagt/)
  assert.match(lang, /<td data-kop="Leerling"><\/td>/)
  assert.equal(stapelTabellen(tabel('12')), tabel('12'))
})

test('tijdlijn: een slide in het lesverloop wijst naar zijn uitleg, als die er is', () => {
  const uit = koppelTijdlijn('<ol class="tijdlijn"><li><p class="fase">Raden <span class="chip">slide 3</span></p></li><li><p class="fase">Uitleg <span class="chip">slide 8</span></p></li></ol><p class="moment"><span class="chip">Slide 8</span> Leg uit.</p>')
  assert.match(uit, /Uitleg <a class="chip" href="#slide-8">slide 8<\/a>/)
  assert.match(uit, /<p class="moment" id="slide-8">/)
  assert.match(uit, /Raden <span class="chip">slide 3<\/span>/)
})

test('intro van een visualisatie: de eerste vraag apart, ook met een punt in de code', () => {
  assert.deepEqual(splitsVraag('Hoeveel vakjes? Klik op Start.'), { vraag: 'Hoeveel vakjes?', rest: 'Klik op Start.' })
  assert.equal(splitsVraag('Verandert `naam.upper()` de tekst? Kijk.').vraag, 'Verandert `naam.upper()` de tekst?')
  assert.deepEqual(splitsVraag('Kijk goed. Wat zie je? Klik.'), { vraag: '', rest: 'Kijk goed. Wat zie je? Klik.' })
})
