// Gegevens en rekenwerk voor G1.5: negen steden, de gulzige route, de beste route en het wegwerken van kruisingen.
// Alle getallen zijn met Python nagerekend (zie rondes.py in de lesmap).
export interface Stad { id: string; x: number; y: number }

// Coördinaten op een rooster van 1 tot 10 (breed) en 1 tot 7 (hoog).
export const steden: Stad[] = [
  { id: 'A', x: 6, y: 7 }, { id: 'B', x: 7, y: 3 }, { id: 'C', x: 7, y: 7 },
  { id: 'D', x: 3, y: 6 }, { id: 'E', x: 10, y: 3 }, { id: 'F', x: 5, y: 2 },
  { id: 'G', x: 10, y: 4 }, { id: 'H', x: 3, y: 5 }, { id: 'I', x: 2, y: 2 },
]

export function afstand(a: Stad, b: Stad): number {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

export function lengte(route: string[], lijst: Stad[] = steden): number {
  const v = (id: string) => lijst.find(s => s.id === id) as Stad
  let t = 0
  for (let i = 0; i < route.length; i++) t += afstand(v(route[i]), v(route[(i + 1) % route.length]))
  return t
}

/** De gulzige route vanaf `begin`: steeds naar de dichtstbijzijnde stad die je nog niet had. */
export function gulzig(begin = 'A', lijst: Stad[] = steden): { route: string[]; keuzes: { van: string; naar: string; opties: { id: string; d: number }[] }[] } {
  const route = [begin]
  const keuzes: { van: string; naar: string; opties: { id: string; d: number }[] }[] = []
  const over = lijst.filter(s => s.id !== begin).map(s => s.id)
  while (over.length > 0) {
    const van = lijst.find(s => s.id === route[route.length - 1]) as Stad
    const opties = over
      .map(id => ({ id, d: afstand(van, lijst.find(s => s.id === id) as Stad) }))
      .toSorted((a, b) => a.d - b.d)
    const naar = opties[0].id
    keuzes.push({ van: van.id, naar, opties })
    route.push(naar)
    over.splice(over.indexOf(naar), 1)
  }
  return { route, keuzes }
}

// De gulzige route vanaf A, de beste route (alle 20160 routes geprobeerd) en de route na elke kruising.
export const gulzigeRoute = ['A', 'C', 'B', 'F', 'I', 'H', 'D', 'G', 'E']
export const besteRoute = ['A', 'C', 'G', 'E', 'B', 'F', 'I', 'H', 'D']
export const verbeterReeks: { route: string[]; kruis: [string, string][] }[] = [
  { route: ['A', 'C', 'B', 'F', 'I', 'H', 'D', 'G', 'E'], kruis: [['C', 'B'], ['D', 'G']] },
  { route: ['A', 'C', 'D', 'H', 'I', 'F', 'B', 'G', 'E'], kruis: [['C', 'D'], ['E', 'A']] },
  { route: ['A', 'C', 'E', 'G', 'B', 'F', 'I', 'H', 'D'], kruis: [['C', 'E'], ['G', 'B']] },
  { route: ['A', 'C', 'G', 'E', 'B', 'F', 'I', 'H', 'D'], kruis: [] },
]

// Hoeveel van alle 20160 routes hebben welke lengte (klassen van 2, vanaf 20).
export const verdeling: number[] = [1, 3, 11, 38, 172, 406, 722, 1232, 1863, 2462, 2839, 3150, 2785, 2185, 1376, 658, 214, 38, 5, 0]
export const verdelingStart = 20
export const verdelingBreedte = 2
