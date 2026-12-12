// Zwart-wit plaatjes van 24 bij 12 pixels voor C4.6. "#" is zwart, "." is wit.
// Een rij wordt gelezen als stukken die steeds van kleur wisselen, beginnend met wit (het eerste stuk mag 0 zijn).

export const BREEDTE = 24
export const HOOGTE = 12
export const BITS_PER_GETAL = 5 // een stuk is hoogstens 24 lang, en 2 ** 5 = 32

export const platen: Record<string, string[]> = {
  huis: [
    '........................',
    '...........##...........',
    '..........####..........',
    '.........######.........',
    '........########........',
    '.......##########.......',
    '......############......',
    '......############......',
    '......####....####......',
    '......####....####......',
    '......####....####......',
    '########################',
  ],
  dambord: Array.from({ length: 12 }, (_, r) => (r % 2 === 0 ? '#.' : '.#').repeat(12)),
  vlak: [
    '........................',
    '........................',
    ...Array.from({ length: 8 }, () => '..####################..'),
    '........................',
    '........................',
  ],
}

/** De stukken van één rij, beginnend met wit. */
export function stukken(rij: string): number[] {
  const uit: number[] = []
  let kleur = '.'
  let lengte = 0
  for (const teken of rij) {
    if (teken === kleur) lengte++
    else {
      uit.push(lengte)
      kleur = teken
      lengte = 1
    }
  }
  uit.push(lengte)
  return uit
}

export const aantalGetallen = (plaat: string[]) => plaat.reduce((som, r) => som + stukken(r).length, 0)
