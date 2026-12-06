// De automaten van deze les, als gegevens voor <AutomaatTekening> en <AutomaatSpoor>.
// "groot" past op een hele slide (848 breed), "klein" naast code (430 breed).

// Eindigt op ab: begin q0, eind q2.
export const eindigtOpAb = {
  begin: 'q0',
  breed: 848,
  hoog: 250,
  toestanden: [
    { naam: 'q0', x: 150, y: 115 },
    { naam: 'q1', x: 424, y: 115 },
    { naam: 'q2', x: 698, y: 115, eind: true },
  ],
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q0', naar: 'q0', symbolen: 'b' },
    { van: 'q1', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q2', symbolen: 'b' },
    { van: 'q2', naar: 'q1', symbolen: 'a' },
    { van: 'q2', naar: 'q0', symbolen: 'b', buig: -78 },
  ],
}

export const eindigtOpAbKlein = {
  begin: 'q0',
  breed: 430,
  hoog: 235,
  toestanden: [
    { naam: 'q0', x: 90, y: 105 },
    { naam: 'q1', x: 230, y: 105 },
    { naam: 'q2', x: 370, y: 105, eind: true },
  ],
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q0', naar: 'q0', symbolen: 'b' },
    { van: 'q1', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q2', symbolen: 'b', buig: 20 },
    { van: 'q2', naar: 'q1', symbolen: 'a', buig: 20 },
    { van: 'q2', naar: 'q0', symbolen: 'b', buig: -78 },
  ],
}

// Precies "ab": een pijl ontbreekt bij de meeste symbolen.
export const preciesAb = {
  begin: 'q0',
  breed: 848,
  hoog: 200,
  toestanden: [
    { naam: 'q0', x: 150, y: 90 },
    { naam: 'q1', x: 424, y: 90 },
    { naam: 'q2', x: 698, y: 90, eind: true },
  ],
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q2', symbolen: 'b' },
  ],
}

export const preciesAbKlein = {
  begin: 'q0',
  breed: 430,
  hoog: 140,
  toestanden: [
    { naam: 'q0', x: 90, y: 70 },
    { naam: 'q1', x: 230, y: 70 },
    { naam: 'q2', x: 370, y: 70, eind: true },
  ],
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q2', symbolen: 'b' },
  ],
}

// Even aantal a's: begin en eind q0.
export const evenA = {
  begin: 'q0',
  breed: 848,
  hoog: 230,
  toestanden: [
    { naam: 'q0', x: 250, y: 120, eind: true },
    { naam: 'q1', x: 598, y: 120 },
  ],
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q0', symbolen: 'a' },
    { van: 'q0', naar: 'q0', symbolen: 'b' },
    { van: 'q1', naar: 'q1', symbolen: 'b' },
  ],
}

export const tabelEindigtOpAb = {
  q0: { a: 'q1', b: 'q0' },
  q1: { a: 'q1', b: 'q2' },
  q2: { a: 'q1', b: 'q0' },
}
export const tabelPreciesAb = {
  q0: { a: 'q1' },
  q1: { b: 'q2' },
  q2: {},
}

export const evenAKlein = {
  begin: 'q0',
  breed: 430,
  hoog: 190,
  toestanden: [
    { naam: 'q0', x: 120, y: 110, eind: true },
    { naam: 'q1', x: 330, y: 110 },
  ],
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q0', symbolen: 'a' },
    { van: 'q0', naar: 'q0', symbolen: 'b' },
    { van: 'q1', naar: 'q1', symbolen: 'b' },
  ],
}
export const tabelEvenA = {
  q0: { a: 'q1', b: 'q0' },
  q1: { a: 'q0', b: 'q1' },
}
