// Automaten van deze les, als gegevens voor <AutomaatTekening>.
import { opEenRij } from '../../../../../addon/gedeeld/automaten'

export { evenA } from '../../../../../addon/gedeeld/automaten'

// Hoogstens twee a's: een vaste, kleine grens.
export const hoogstensTweeA = {
  begin: 'q0',
  breed: 848,
  hoog: 230,
  toestanden: opEenRij(120, [150, 424, 698], ['q0', 'q1', 'q2']),
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q2', symbolen: 'a' },
    { van: 'q0', naar: 'q0', symbolen: 'b' },
    { van: 'q1', naar: 'q1', symbolen: 'b' },
    { van: 'q2', naar: 'q2', symbolen: 'b' },
  ],
}
