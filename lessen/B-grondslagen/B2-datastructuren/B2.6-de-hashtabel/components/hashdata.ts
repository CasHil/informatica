/** Gegevens van B2.6: tien namen, tien vakjes (emmers), drie regels om een naam naar een vakje te sturen. */
export const namen = ['Jesse', 'Iris', 'Sam', 'Eva', 'Finn', 'Lieke', 'Sem', 'Roos', 'Luuk', 'Daan']

export function codes(naam: string): number[] {
  return [...naam].map(l => l.charCodeAt(0))
}
export function som(naam: string): number {
  return codes(naam).reduce((a, b) => a + b, 0)
}
/** De hashfunctie van de les: som van de lettercodes, rest bij delen door de grootte. */
export function hash(naam: string, grootte: number): number {
  return som(naam) % grootte
}

export interface Regel { titel: string; uitleg: string; vakje: (naam: string) => number }

export const regels: Regel[] = [
  { titel: 'Aantal letters', uitleg: 'Het vakje is het aantal letters van de naam.', vakje: n => n.length % 10 },
  {
    titel: 'Eerste letter',
    uitleg: 'Het nummer van de eerste letter in het alfabet; neem het laatste cijfer.',
    vakje: n => (n.toLowerCase().charCodeAt(0) - 96) % 10,
  },
  { titel: 'Som van de lettercodes', uitleg: 'Alle lettercodes opgeteld; neem het laatste cijfer.', vakje: n => som(n) % 10 },
]

/** Per vakje de namen die erin komen, in volgorde van de lijst. */
export function indeling(regel: Regel, lijst: string[] = namen): string[][] {
  const v: string[][] = Array.from({ length: 10 }, () => [])
  for (const n of lijst) v[regel.vakje(n)].push(n)
  return v
}

/** Gemiddeld aantal vergelijkingen om een naam te vinden: in een vakje met k namen 1, 2, ..., k. */
export function gemiddeld(v: string[][]): number {
  let totaal = 0
  let aantal = 0
  for (const e of v) {
    for (let i = 0; i < e.length; i++) {
      totaal += i + 1
      aantal++
    }
  }
  return totaal / aantal
}

export function komma(x: number): string {
  return x.toFixed(1).replace('.', ',')
}
