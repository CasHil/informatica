export interface Toestand { naam: string; x: number; y: number; eind?: boolean }
export interface Overgang { van: string; naar: string; symbolen: string; buig?: number; lus?: 'boven' | 'onder' }
export interface Automaat { begin: string; toestanden: Toestand[]; overgangen: Overgang[]; breed?: number; hoog?: number }

export function opEenRij(y: number, xs: number[], eind: string[]): Toestand[] {
  return xs.map((x, i) => {
    const naam = `q${i}`
    return { naam, x, y, eind: eind.includes(naam) }
  })
}

export const evenA: Automaat = {
  begin: 'q0',
  breed: 848,
  hoog: 230,
  toestanden: opEenRij(120, [250, 598], ['q0']),
  overgangen: [
    { van: 'q0', naar: 'q1', symbolen: 'a' },
    { van: 'q1', naar: 'q0', symbolen: 'a' },
    { van: 'q0', naar: 'q0', symbolen: 'b' },
    { van: 'q1', naar: 'q1', symbolen: 'b' },
  ],
}
