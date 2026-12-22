/**
 * De regels van het slot in de escaperoom, zonder 3D: welk lokaal je krijgt, wat de vijf
 * schakelaars samen waard zijn, wat de deur terugzegt en welke hints er zijn.
 * Tests: test/escaperoom.test.ts.
 */
export const WAARDEN = [16, 8, 4, 2, 1]

export const naarBits = (getal: number): boolean[] => WAARDEN.map((w) => Math.floor(getal / w) % 2 === 1)
export const naarGetal = (bits: boolean[]): number => bits.reduce((som, aan, i) => som + (aan ? WAARDEN[i] : 0), 0)
export const alsTekst = (bits: boolean[]): string => bits.map((aan) => (aan ? '1' : '0')).join('')

const achterstevoren = (bits: boolean[]) => bits.toReversed()

// A room number needs two to four ones and may not read the same from right to left, so a
// student who starts at the wrong end always finds out.
export const LOKALEN: number[] = Array.from({ length: 32 }, (_, n) => n).filter((n) => {
  const bits = naarBits(n)
  const enen = bits.filter(Boolean).length
  return enen >= 2 && enen <= 4 && alsTekst(bits) !== alsTekst(achterstevoren(bits))
})

/** Een lokaal uit de lijst: `gevraagd` als dat mag, anders op toeval (0 tot 1), nooit twee keer hetzelfde. */
export function kiesLokaal(toeval: number, gevraagd?: number, vorige?: number): number {
  if (gevraagd !== undefined && LOKALEN.includes(gevraagd)) return gevraagd
  const over = LOKALEN.filter((n) => n !== vorige)
  return over[Math.floor(toeval * over.length)]
}

export interface Oordeel { open: boolean; tekst: string }

export function probeer(bits: boolean[], lokaal: number): Oordeel {
  const getal = naarGetal(bits)
  if (getal === lokaal) return { open: true, tekst: `${alsTekst(bits)} is ${lokaal}. De deur gaat open.` }
  if (getal === 0) return { open: false, tekst: 'Alles staat uit. Samen is dat 0.' }
  if (alsTekst(achterstevoren(bits)) === alsTekst(naarBits(lokaal))) {
    return { open: false, tekst: `Dit is ${getal}. Je hebt de bits achterstevoren gezet: links zit de grootste waarde.` }
  }
  return { open: false, tekst: `Dit is ${getal}. Dat is te ${getal < lokaal ? 'weinig' : 'veel'}, de deur blijft dicht.` }
}

export function hints(lokaal: number): string[] {
  const eerste = lokaal >= 16
    ? `Past 16 in ${lokaal}? Ja, dus de linker schakelaar gaat aan. Er blijft ${lokaal - 16} over.`
    : `Past 16 in ${lokaal}? Nee, dus de linker schakelaar blijft uit. Ga verder met 8.`
  return [
    'Er plakt een briefje op het beeldscherm. Aan de rechtermuur hangt een bordje.',
    'Op het schoolbord zie je wat de schakelaars waard zijn: 16, 8, 4, 2 en 1.',
    eerste,
  ]
}

/** 22 = 16 + 4 + 2 */
export const alsSom = (getal: number): string => WAARDEN.filter((_, i) => naarBits(getal)[i]).join(' + ')
