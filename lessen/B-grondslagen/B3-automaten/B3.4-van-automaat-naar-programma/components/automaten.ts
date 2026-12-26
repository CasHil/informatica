// De automaten van deze les, als gegevens voor <AutomaatTekening> en <AutomaatSpoor>.
// "groot" past op een hele slide (848 breed), "klein" naast code (430 breed).
import { evenA, opEenRij } from '../../../../../addon/gedeeld/automaten'

export { evenA } from '../../../../../addon/gedeeld/automaten'

// Eindigt op ab: begin q0, eind q2.
export const eindigtOpAb = {
  begin: 'q0',
  breed: 848,
  hoog: 250,
  toestanden: opEenRij(115, [150, 424, 698], ['q2']),
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q0', naar: 'q0', symbolen: 'b' },
    { van: 'q1', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q2', symbolen: 'b' },
    { van: 'q2', naar: 'q1', symbolen: 'a' },
    { van: 'q2', naar: 'q0', symbolen: 'b', buig: -100 },
  ],
}

export const eindigtOpAbKlein = {
  begin: 'q0',
  breed: 430,
  hoog: 235,
  toestanden: opEenRij(105, [90, 230, 370], ['q2']),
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
  toestanden: opEenRij(90, [150, 424, 698], ['q2']),
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q2', symbolen: 'b' },
  ],
}

export const preciesAbKlein = {
  begin: 'q0',
  breed: 430,
  hoog: 140,
  toestanden: opEenRij(70, [90, 230, 370], ['q2']),
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q2', symbolen: 'b' },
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

export const evenAKlein = { ...evenA, breed: 430, hoog: 190, toestanden: opEenRij(110, [120, 330], ['q0']) }
export const tabelEvenA = {
  q0: { a: 'q1', b: 'q0' },
  q1: { a: 'q0', b: 'q1' },
}
