// Automaten van deze les, als gegevens voor <AutomaatTekening> en <AutomaatSpoor>.
import { opEenRij } from '../../../../../addon/gedeeld/automaten'

// a+b+ : eerst één of meer a's, dan één of meer b's. De automaat van de ophaalvraag.
export const aPlusBPlus = {
  begin: 'q0',
  breed: 848,
  hoog: 215,
  toestanden: opEenRij(115, [150, 424, 698], ['q2']),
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
  toestanden: opEenRij(115, [110, 310, 510, 710], ['q2', 'q3']),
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
  toestanden: opEenRij(100, [95, 205], ['q0', 'q1']),
  overgangen: [{ van: 'q0', naar: 'q1', symbolen: 'a' }],
}
export const aSter = {
  begin: 'q0',
  breed: 270,
  hoog: 150,
  toestanden: opEenRij(100, [135], ['q0']),
  overgangen: [{ van: 'q0', naar: 'q0', symbolen: 'a' }],
}
export const aPlus = {
  begin: 'q0',
  breed: 270,
  hoog: 150,
  toestanden: opEenRij(100, [95, 205], ['q1']),
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q1', symbolen: 'a' },
  ],
}
