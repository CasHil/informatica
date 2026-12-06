// Gegevens voor <GrammaticaAutomaat> en <AutomaatTekening>. De toestanden heten hier
// zoals de hulpsymbolen van de grammatica: S, A, B (en T bij de even-a-automaat).

// a+b+ : S → aA, A → aA, A → bB, B → bB, B → ε
export const aPlusBPlus = {
  begin: 'S',
  breed: 470,
  hoog: 215,
  toestanden: [
    { naam: 'S', x: 90, y: 120 },
    { naam: 'A', x: 235, y: 120 },
    { naam: 'B', x: 380, y: 120, eind: true },
  ],
  overgangen: [
    { van: 'S', naar: 'A', symbolen: 'a' },
    { van: 'A', naar: 'A', symbolen: 'a' },
    { van: 'A', naar: 'B', symbolen: 'b' },
    { van: 'B', naar: 'B', symbolen: 'b' },
  ],
}
export const regelsAPlusBPlus = [
  { tekst: 'S → aA', pijl: 0 },
  { tekst: 'A → aA', pijl: 1 },
  { tekst: 'A → bB', pijl: 2 },
  { tekst: 'B → bB', pijl: 3 },
  { tekst: 'B → ε', eind: 'B' },
]

// Even aantal a's: S → aT, T → aS, T → bT, S → bS, S → ε
export const evenA = {
  begin: 'S',
  breed: 470,
  hoog: 215,
  toestanden: [
    { naam: 'S', x: 120, y: 120, eind: true },
    { naam: 'T', x: 350, y: 120 },
  ],
  overgangen: [
    { van: 'S', naar: 'T', symbolen: 'a' },
    { van: 'T', naar: 'S', symbolen: 'a' },
    { van: 'S', naar: 'S', symbolen: 'b' },
    { van: 'T', naar: 'T', symbolen: 'b' },
  ],
}
export const regelsEvenA = [
  { tekst: 'S → aT', pijl: 0 },
  { tekst: 'T → aS', pijl: 1 },
  { tekst: 'T → bT', pijl: 3 },
  { tekst: 'S → bS', pijl: 2 },
  { tekst: 'S → ε', eind: 'S' },
]

// Een aanzet voor de omzettabel: A → aB, A → ε en het startsymbool (270 breed).
export const pijlRegel = {
  begin: 'X',
  breed: 270,
  hoog: 130,
  toestanden: [{ naam: 'A', x: 95, y: 70 }, { naam: 'B', x: 205, y: 70 }],
  overgangen: [{ van: 'A', naar: 'B', symbolen: 'a' }],
}
export const eindRegel = {
  begin: 'X',
  breed: 270,
  hoog: 130,
  toestanden: [{ naam: 'A', x: 135, y: 70, eind: true }],
  overgangen: [],
}
export const startRegel = {
  begin: 'S',
  breed: 270,
  hoog: 130,
  toestanden: [{ naam: 'S', x: 135, y: 70 }],
  overgangen: [],
}
