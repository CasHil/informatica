/** De vriendengroep van B2.4: zeven knopen, acht kanten. Plekken in een tekening van 440 bij 320. */
export interface Knoop { naam: string; x: number; y: number }

export const knopen: Knoop[] = [
  { naam: 'Sam', x: 50, y: 160 },
  { naam: 'Noor', x: 150, y: 60 },
  { naam: 'Daan', x: 150, y: 262 },
  { naam: 'Yara', x: 300, y: 52 },
  { naam: 'Mees', x: 262, y: 170 },
  { naam: 'Lieke', x: 385, y: 150 },
  { naam: 'Tim', x: 395, y: 262 },
]

export const kanten: [string, string][] = [
  ['Sam', 'Noor'], ['Sam', 'Daan'], ['Noor', 'Yara'], ['Noor', 'Mees'],
  ['Daan', 'Mees'], ['Yara', 'Lieke'], ['Mees', 'Lieke'], ['Lieke', 'Tim'],
]

/** De buren per knoop, in de volgorde van de lijst `kanten`. */
export function buren(naam: string, k: [string, string][] = kanten): string[] {
  const uit: string[] = []
  for (const [a, b] of k) {
    if (a === naam) uit.push(b)
    else if (b === naam) uit.push(a)
  }
  return uit
}

/** Per knoop de ronde waarin het geheim hem bereikt (de afstand tot de start in kanten). */
export function ronden(start: string): Record<string, number> {
  const uit: Record<string, number> = { [start]: 0 }
  let nu = [start]
  while (nu.length > 0) {
    const volgende: string[] = []
    for (const k of nu) {
      for (const b of buren(k)) {
        if (uit[b] === undefined) {
          uit[b] = uit[k] + 1
          volgende.push(b)
        }
      }
    }
    nu = volgende
  }
  return uit
}
