// Gegevens voor de kleurplaten van G1.4. Zie ook figuren/ en het werkblad.
export const knopen = [
  { id: 'A', x: 60, y: 170 }, { id: 'B', x: 180, y: 60 }, { id: 'C', x: 180, y: 280 },
  { id: 'D', x: 310, y: 170 }, { id: 'E', x: 430, y: 60 }, { id: 'F', x: 430, y: 280 },
  { id: 'G', x: 560, y: 170 }, { id: 'H', x: 310, y: 300 },
]
export const kanten: [string, string][] = [
  ['B', 'E'], ['C', 'H'], ['B', 'D'], ['A', 'C'], ['A', 'H'], ['A', 'D'],
  ['A', 'B'], ['E', 'F'], ['D', 'F'], ['E', 'G'], ['D', 'E'], ['F', 'G'],
]
// Een goede kleuring, in de volgorde waarin de docent hem hardop opbouwt.
export const stappen = [
  { knoop: 'D', kleur: 1, zeg: 'Ik begin bij D: vier buren, dus een lastige knoop. D krijgt kleur 1.' },
  { knoop: 'A', kleur: 2, zeg: 'A is buur van D en mag dus geen 1 zijn. A krijgt 2.' },
  { knoop: 'B', kleur: 3, zeg: 'B ligt naast D (1) en A (2). Alleen 3 is over.' },
  { knoop: 'E', kleur: 2, zeg: 'E ligt naast D (1) en B (3). Alleen 2 is over.' },
  { knoop: 'F', kleur: 3, zeg: 'F ligt naast D (1) en E (2). Alleen 3 is over.' },
  { knoop: 'G', kleur: 1, zeg: 'G ligt naast E (2) en F (3). Alleen 1 is over.' },
  { knoop: 'C', kleur: 1, zeg: 'C ligt naast A (2). Kleur 1 of 3 mag. Ik neem 1.' },
  { knoop: 'H', kleur: 3, zeg: 'H ligt naast A (2) en C (1). Alleen 3 is over. Klaar: nul botsingen.' },
]

// Rooster: zes toetsen, tien kanten (een leerling maakt allebei).
export const toetsen = [
  { id: 'wi', x: 60, y: 170 }, { id: 'na', x: 180, y: 50 }, { id: 'sk', x: 250, y: 170 },
  { id: 'ec', x: 180, y: 290 }, { id: 'bi', x: 400, y: 60 }, { id: 'in', x: 400, y: 290 },
]
export const toetsKanten: [string, string][] = [
  ['wi', 'na'], ['wi', 'sk'], ['wi', 'ec'], ['na', 'sk'], ['na', 'bi'],
  ['sk', 'bi'], ['sk', 'ec'], ['bi', 'ec'], ['bi', 'in'], ['ec', 'in'],
]
export const toetsKleur: Record<string, number> = { wi: 1, bi: 1, na: 2, ec: 2, sk: 3, in: 3 }
export const leerlingen = [
  { naam: 'Sam', toetsen: 'wi, na, sk' },
  { naam: 'Noor', toetsen: 'wi, ec' },
  { naam: 'Daan', toetsen: 'na, bi' },
  { naam: 'Yara', toetsen: 'sk, bi, ec' },
  { naam: 'Lotte', toetsen: 'bi, in' },
  { naam: 'Finn', toetsen: 'ec, in' },
]
