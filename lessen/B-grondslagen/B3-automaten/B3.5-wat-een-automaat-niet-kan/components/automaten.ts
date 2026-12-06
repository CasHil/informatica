// Automaten van deze les, als gegevens voor <AutomaatTekening>.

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

// Hoogstens twee a's: een vaste, kleine grens.
export const hoogstensTweeA = {
  begin: 'q0',
  breed: 848,
  hoog: 230,
  toestanden: [
    { naam: 'q0', x: 150, y: 120, eind: true },
    { naam: 'q1', x: 424, y: 120, eind: true },
    { naam: 'q2', x: 698, y: 120, eind: true },
  ],
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q2', symbolen: 'a' },
    { van: 'q0', naar: 'q0', symbolen: 'b' },
    { van: 'q1', naar: 'q1', symbolen: 'b' },
    { van: 'q2', naar: 'q2', symbolen: 'b' },
  ],
}
