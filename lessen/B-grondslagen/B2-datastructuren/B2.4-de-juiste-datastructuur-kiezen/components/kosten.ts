import { vind } from '../../../../../addon/gedeeld/vind'

/**
 * De kostentabel van B2.4: stappen per bewerking bij n = 10 000 elementen. null = kan niet.
 * Geteld met de telregels van B2.1 en B2.3: voorin invoegen in een rij is n opschuiven en 1 neerzetten,
 * in een keten een nieuwe knoop en de kop aanpassen. De boom is een zoekboom in balans:
 * 14 niveaus bij 10 000 knopen, zoeken hoogstens 14 stappen, toevoegen 14 bekijken en 1 maken.
 * Ergste geval voor rij en keten. Tupel en record staan er niet in: ze bewaren een vast,
 * klein aantal velden (een veld opvragen is 1 stap, toevoegen kan niet).
 */
export const N = 10000
export const structuren = ['Rij', 'Keten', 'Boom']

export interface Bewerking { id: string; naam: string; kort: string; kosten: (number | null)[] }

export const bewerkingen: Bewerking[] = [
  { id: 'zoek', naam: 'Zoeken op waarde', kort: 'zoeken', kosten: [10000, 10000, 14] },
  { id: 'plek', naam: 'Opvragen op index', kort: 'opvragen op index', kosten: [1, 10000, null] },
  { id: 'toev', naam: 'Toevoegen, plek maakt niet uit', kort: 'toevoegen', kosten: [1, 2, 15] },
  { id: 'voor', naam: 'Voorin invoegen', kort: 'voorin invoegen', kosten: [10001, 2, null] },
]

export interface Scenario { titel: string; mix: { bew: string; aantal: number }[] }

export const scenarios: Scenario[] = [
  { titel: 'Telefoonboek', mix: [{ bew: 'zoek', aantal: 1000 }, { bew: 'toev', aantal: 10 }] },
  { titel: 'Afspeellijst', mix: [{ bew: 'plek', aantal: 5000 }, { bew: 'toev', aantal: 10 }] },
  { titel: 'Laatst geopend, nieuwste voorin', mix: [{ bew: 'voor', aantal: 10000 }] },
  { titel: 'Nieuwsfeed, nieuwste bovenaan', mix: [{ bew: 'voor', aantal: 1000 }, { bew: 'plek', aantal: 200 }] },
]

const NBSP = ' '
/** 10000000 wordt "10 000 000" met harde spaties; onder 10 000 geen spatie (5010), zoals in de tekst van de les. */
export function fmt(n: number): string {
  if (n < 10000) return String(n)
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP)
}

/** Totaal aantal stappen per structuur voor een scenario, null als een bewerking niet kan. */
export function totalen(s: Scenario): (number | null)[] {
  return structuren.map((_, i) => {
    let som = 0
    for (const m of s.mix) {
      const k = vind(bewerkingen, b => b.id === m.bew).kosten[i]
      if (k === null) return null
      som += k * m.aantal
    }
    return som
  })
}

export function winnaar(t: (number | null)[]): number {
  let best = -1
  t.forEach((v, i) => {
    if (v !== null && (best < 0 || v < (t[best] as number))) best = i
  })
  return best
}
