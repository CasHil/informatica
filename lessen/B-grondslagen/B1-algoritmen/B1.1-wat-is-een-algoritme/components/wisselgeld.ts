export const MUNTEN = [200, 100, 50, 20, 10, 5]

export interface Zet {
  soort: 'begin' | 'grootste' | 'geef' | 'volgende' | 'klaar'
  rest: number
  munt: number | null
  gegeven: number[]
  bekeken: string
}

export const muntnaam = (m: number) => (m >= 100 ? `${m / 100} euro` : `${m} cent`)

export function wissel(bedrag: number, munten: number[]) {
  const gegeven: number[] = []
  let rest = bedrag
  let i = 0
  const zetten: Zet[] = [
    { soort: 'begin', rest, munt: null, gegeven: [], bekeken: '' },
    { soort: 'grootste', rest, munt: 0, gegeven: [], bekeken: muntnaam(munten[0]) },
  ]
  while (rest > 0 && i < munten.length) {
    const munt = munten[i]
    const past = munt <= rest
    if (past) {
      gegeven.push(munt)
      rest -= munt
    } else i++
    zetten.push({
      soort: past ? 'geef' : 'volgende',
      rest,
      munt: i < munten.length ? i : null,
      gegeven: [...gegeven],
      bekeken: muntnaam(munt),
    })
  }
  return [...zetten, { soort: 'klaar', rest, munt: null, gegeven, bekeken: '' } satisfies Zet]
}
