// Automaten van deze les, als gegevens voor <AutomaatTekening> en <AutomaatSpoor>.

// a+b+ : eerst één of meer a's, dan één of meer b's. De automaat van de ophaalvraag.
export const aPlusBPlus = {
  begin: 'q0',
  breed: 848,
  hoog: 215,
  toestanden: [
    { naam: 'q0', x: 150, y: 115 },
    { naam: 'q1', x: 424, y: 115 },
    { naam: 'q2', x: 698, y: 115, eind: true },
  ],
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q2', symbolen: 'b' },
    { van: 'q2', naar: 'q2', symbolen: 'b' },
  ],
}

// ba+!? : een b, één of meer a's, en eventueel een uitroepteken.
export const baPlus = {
  begin: 'q0',
  breed: 848,
  hoog: 215,
  toestanden: [
    { naam: 'q0', x: 110, y: 115 },
    { naam: 'q1', x: 310, y: 115 },
    { naam: 'q2', x: 510, y: 115, eind: true },
    { naam: 'q3', x: 710, y: 115, eind: true },
  ],
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'b' },
    { van: 'q1', naar: 'q2', symbolen: 'a' },
    { van: 'q2', naar: 'q2', symbolen: 'a' },
    { van: 'q2', naar: 'q3', symbolen: '!' },
  ],
}

// De drie "hoe vaak"-tekens als kleine automaat (270 breed).
export const aVraag = {
  begin: 'q0',
  breed: 270,
  hoog: 150,
  toestanden: [
    { naam: 'q0', x: 95, y: 100, eind: true },
    { naam: 'q1', x: 205, y: 100, eind: true },
  ],
  overgangen: [{ van: 'q0', naar: 'q1', symbolen: 'a' }],
}
export const aSter = {
  begin: 'q0',
  breed: 270,
  hoog: 150,
  toestanden: [{ naam: 'q0', x: 135, y: 100, eind: true }],
  overgangen: [{ van: 'q0', naar: 'q0', symbolen: 'a' }],
}
export const aPlus = {
  begin: 'q0',
  breed: 270,
  hoog: 150,
  toestanden: [
    { naam: 'q0', x: 95, y: 100 },
    { naam: 'q1', x: 205, y: 100, eind: true },
  ],
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q1', symbolen: 'a' },
  ],
}
