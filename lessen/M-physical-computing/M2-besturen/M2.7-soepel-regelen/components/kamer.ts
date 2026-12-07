/**
 * De nagebootste kamer van les M2.7. Dezelfde rekenregels en getallen als in
 * regelaar.py, zodat het deck en het Python-bestand dezelfde grafiek geven.
 * Elke stap is een minuut.
 */
export const DOEL = 20
export const BUITEN = 10
export const START = 15

export type Regelaar = (meting: number) => number

export interface Punt {
  minuut: number
  temperatuur: number
  /** Het vermogen dat de regelaar in deze minuut vroeg (0 tot 100). */
  gevraagd: number
}

export function begrens(v: number): number {
  return Math.max(0, Math.min(100, v))
}

export function aanUit(meting: number): number {
  return meting < DOEL ? 100 : 0
}

export function proportioneel(kp: number): Regelaar {
  return (meting) => begrens(kp * (DOEL - meting))
}

/** Minuut 0 is het beginpunt; daarna volgt elke minuut één punt. */
export function simuleer(regelaar: Regelaar, minuten = 60, start = START): Punt[] {
  let temperatuur = start
  let echt = 0
  const reeks: Punt[] = [{ minuut: 0, temperatuur, gevraagd: 0 }]
  for (let minuut = 1; minuut <= minuten; minuut++) {
    const gevraagd = regelaar(temperatuur)
    echt = echt + 0.1 * (gevraagd - echt)
    temperatuur = temperatuur + 0.01 * echt - 0.03 * (temperatuur - BUITEN)
    reeks.push({ minuut, temperatuur, gevraagd })
  }
  return reeks
}

export interface Cijfers {
  hoogste: number
  laagsteNa20: number
  eind: number
  omschakelingen: number
}

export function cijfers(reeks: Punt[]): Cijfers {
  // reeks[0] is minuut 0; regelaar.py werkt met minuut 1 als eerste element.
  const r = reeks.slice(1)
  const t = r.map((p) => p.temperatuur)
  let omschakelingen = 0
  for (let i = 1; i < r.length; i++) {
    if ((r[i].gevraagd === 0) !== (r[i - 1].gevraagd === 0)) omschakelingen++
  }
  return {
    hoogste: Math.max(...t),
    laagsteNa20: Math.min(...t.slice(20)),
    eind: t[t.length - 1],
    omschakelingen,
  }
}

export function komma(x: number, d = 1): string {
  return x.toFixed(d).replace('.', ',')
}
