import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import {
  advies, kiesVragen, lijktOp, minutenVoor, puntenVoor, RICHTLIJN, SOORTEN, toevalMet, totaal, verdelingVan, verplaats, voegIn, vrijeVragen,
  type Niveau, type Soort, type Vraag,
} from '../scripts/toets/keuze.ts'
import { leesToetsen } from '../scripts/toets/bank.ts'
import { bankFouten, leesVragen, overlapFouten, toetsFouten } from '../scripts/toets/vragen.ts'

const root = join(import.meta.dirname, '..')
const lessen = new Map<string, Niveau[]>([['B1.3', ['havo', 'vwo']], ['B1.10', ['vwo']]])
const blok = (kop: string, vraag = 'Wat is dit?', antwoord = '- (2) Een zoekboom.') => `## ${kop}\n\n${vraag}\n\n### Antwoord\n\n${antwoord}\n`
const fouten = (...tekst: string[]) => bankFouten(leesVragen(`# Vragen\n\n${tekst.join('\n')}`), lessen)

const bank: Vraag[] = Array.from({ length: 80 }, (_, i) => ({
  id: `B${1 + (i % 4)}.${1 + (i % 10)}-${i}`, les: `B${1 + (i % 4)}.${1 + (i % 10)}`,
  soort: SOORTEN[Math.floor(i / 4) % 4] ?? 'R', niveaus: i % 5 ? ['havo', 'vwo'] : ['vwo'], punten: 1 + (i % 3),
}))
const wens = { niveau: 'havo' as const, punten: 30, verdeling: RICHTLIJN.havo }

test('een vraag telt de punten van het antwoordmodel op', () => {
  const [v] = leesVragen(blok('B1.3-2 (T1, havo en vwo)', 'Zoek 59.', '- (1) Ronde 1.\n- (2) Ronde 2 en 3.'))
  assert.deepEqual([v?.id, v?.les, v?.soort, v?.niveaus, v?.punten], ['B1.3-2', 'B1.3', 'T1', ['havo', 'vwo'], 3])
})

test('een kop zonder RTTI-niveau stopt met een voorbeeld', () => {
  assert.throws(() => leesVragen(blok('B1.3-2 (T3, havo)')), /Schrijf "## B1\.3-2 \(T1, havo en vwo\)"/)
})

test('de bank meldt elke fout bij de vraag', () => {
  assert.deepEqual(fouten(blok('B1.3-1 (R, havo)')), [])
  assert.match(fouten(blok('B9.9-1 (R, havo)')).join(), /les B9\.9 bestaat niet/)
  assert.match(fouten(blok('B1.10-1 (R, havo en vwo)')).join(), /niet voor havo/)
  assert.match(fouten(blok('B1.3-1 (R, havo)', undefined, 'Een zoekboom.')).join(), /hier 0/)
  assert.match(fouten(blok('B1.3-1 (R, havo)'), blok('B1.3-1 (I, vwo)')).join(), /twee keer/)
})

test('een vraag verwijst niet naar iets wat niet bij de toets ligt', () => {
  assert.match(fouten(blok('B1.3-1 (T1, havo)', 'Gebruik de instructiekaart. Wat doet 112?')).join(), /B1\.3-1: "instructiekaart" ligt niet bij de toets/)
})

test('een meerkeuzevraag heeft drie keuzes en één goed antwoord', () => {
  const keuzes = '- A. Een\n- B. Twee\n- C. Drie'
  assert.deepEqual(fouten(blok('B1.3-1 (R, havo)', keuzes, '- (1) B')), [])
  assert.match(fouten(blok('B1.3-1 (R, havo)', keuzes, '- (1) B\n- (1) C')).join(), /precies één/)
  assert.match(fouten(blok('B1.3-1 (R, havo)', '- A. Een\n- B. Twee', '- (1) B')).join(), /minstens drie/)
  assert.match(fouten(blok('B1.3-1 (R, havo)', `${keuzes}\n- D. Alle bovenstaande`, '- (1) D')).join(), /verklapt/)
})

test('een toets vult de punten en volgt de richtlijn, voor elk begin', () => {
  for (let begin = 1; begin <= 50; begin += 1) {
    const toets = kiesVragen(bank, wens, toevalMet(begin))
    const deel = verdelingVan(toets)
    assert.ok(totaal(toets) >= 28 && totaal(toets) <= 30)
    for (const s of SOORTEN) assert.ok(Math.abs(deel[s] - RICHTLIJN.havo[s]) <= 10, `${begin}: ${s} ${deel[s]}`)
    assert.ok(toets.every((v) => v.niveaus.includes('havo')))
    assert.equal(new Set(toets.map((v) => v.id)).size, toets.length)
  }
})

test('een te kleine bank geeft een korte toets', () => {
  assert.deepEqual(kiesVragen([], wens, toevalMet(1)), [])
  assert.ok(kiesVragen(bank.slice(0, 6), wens, toevalMet(1)).length <= 6)
})

const los = (id: string, soort: Soort = 'T1', punten = 2): Vraag => ({ id, les: id.split('-')[0] ?? '', soort, niveaus: ['havo'], punten })
const ids = (vragen: readonly Vraag[]) => vragen.map((v) => v.id)

test('vrije vragen staan nog niet in de toets, en wat het meest lijkt staat vooraan', () => {
  const [oud, zelfdeLes, zelfdeUnit, ver, anderNiveau] = [los('B1.3-1'), los('B1.3-2'), los('B1.4-1'), los('B2.1-1'), los('B1.3-3', 'I')]
  assert.ok(oud && zelfdeLes && zelfdeUnit && ver && anderNiveau)
  const vrij = vrijeVragen([anderNiveau, ver, zelfdeUnit, oud, zelfdeLes], [oud], 'havo')
  assert.deepEqual(ids(lijktOp(oud, vrij)), ['B1.3-2', 'B1.4-1', 'B2.1-1', 'B1.3-3'])
  assert.deepEqual(vrijeVragen(vrij, [], 'vwo'), [])
})

test('een nieuwe vraag komt op de plek van de les, ook als de rest al versleept is', () => {
  const stof = ['B1.1-1', 'B1.2-1', 'B1.3-1', 'B1.4-1'].map((id) => los(id))
  const [een, twee, drie, vier] = stof
  assert.ok(een && twee && drie && vier)
  assert.deepEqual(ids(voegIn([een, vier], twee, stof)), ['B1.1-1', 'B1.2-1', 'B1.4-1'])
  assert.deepEqual(ids(voegIn([vier, een], drie, stof)), ['B1.4-1', 'B1.1-1', 'B1.3-1'])
  assert.deepEqual(ids(voegIn([], een, stof)), ['B1.1-1'])
})

test('verplaatsen houdt alle vragen', () => {
  assert.deepEqual(verplaats(['a', 'b', 'c', 'd'], 0, 2), ['b', 'c', 'a', 'd'])
  assert.deepEqual(verplaats(['a', 'b', 'c', 'd'], 3, 0), ['d', 'a', 'b', 'c'])
  assert.deepEqual(verplaats(['a', 'b'], 1, 1), ['a', 'b'])
})

test('het advies zegt welk niveau erbij of eraf moet', () => {
  const goed = [los('B1.1-1', 'R', 1), los('B1.1-2', 'T1', 4), los('B1.1-3', 'T2', 3), los('B1.1-4', 'I', 2)]
  assert.match(advies(goed, 'havo'), /past bij de richtlijn/)
  assert.equal(advies(goed.slice(0, 2), 'havo'), 'Dichter bij de richtlijn: meer T2 en I, minder R en T1.')
  assert.match(advies([], 'havo'), /Voeg een vraag toe/)
})

test('tijd en punten', () => {
  assert.equal(puntenVoor(45), 30)
  assert.equal(minutenVoor(30), 45)
})

test('een oefentoets die scheef of te kort is, wordt gemeld', () => {
  const vragen = leesVragen(blok('B1.3-1 (R, havo)'))
  const toets = { domein: 'B', niveau: 'havo' as const, nummer: 1, vragen: ['B1.3-1', 'B1.3-9'] }
  const gemeld = toetsFouten(toets, vragen).join()
  for (const deel of [/B1\.3-9 bestaat niet/, /2 punten, dat moet 28/, /R is 100%/]) assert.match(gemeld, deel)
  assert.match(overlapFouten([toets, { ...toets, nummer: 2 }]).join(), /B1\.3-1: staat in oefentoets 1 en 2/)
})

test('alle vragen en oefentoetsen in toetsen/ kloppen', () => {
  const regels = readFileSync(join(root, 'curriculum.md'), 'utf8').split('\n').map((r) => r.split('|').slice(1, -1).map((c) => c.trim()))
  const niveaus = new Map(regels.filter((c) => /^[A-Z]+\d?\.\d+$/.test(c[0] ?? '')).map((c) => {
    const letters = c.at(-1)?.split(' ')[0] ?? ''
    return [c[0] ?? '', (['havo', 'vwo'] as const).filter((n) => letters.includes(n.charAt(0)))]
  }))
  const domeinen = readdirSync(join(root, 'toetsen')).flatMap((b) => b.match(/^([A-Z]{1,2})\.md$/)?.[1] ?? [])
  const gelezen = leesToetsen(join(root, 'toetsen'), domeinen.map((letter) => ({ letter, naam: letter, slug: letter, units: {} })), niveaus)
  assert.ok(gelezen.length > 0)
  for (const d of gelezen) assert.equal(d.toetsen.length, 4, `domein ${d.letter} heeft geen vier oefentoetsen`)
})
