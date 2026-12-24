import { DATA } from './data'

export type Binding = Record<string, string>
export type Patroon = string[]

const isVar = (x: string) => x.startsWith('?')

/** Pas een patroon toe op een triple, met de bindingen die er al zijn. */
function pas(patroon: Patroon, triple: string[], b: Binding): Binding | null {
  const nieuw: Binding = { ...b }
  for (let i = 0; i < 3; i++) {
    const p = patroon[i]
    const d = triple[i + 1]
    if (isVar(p)) {
      if (p in nieuw && nieuw[p] !== d) return null
      nieuw[p] = d
    } else if (p !== d) return null
  }
  return nieuw
}

/** De bindingen na de eerste k patronen, en de triples die bij patroon k meededen. */
export function na(patronen: Patroon[], k: number) {
  let bind: Binding[] = [{}]
  let gebruikt: string[][] = []
  for (let i = 0; i < k; i++) {
    const raak = bind.flatMap(b => DATA.flatMap((triple) => {
      const nieuw = pas(patronen[i], triple, b)
      return nieuw ? [{ triple, nieuw }] : []
    }))
    const gezien = new Set(raak.map(r => r.triple))
    gebruikt = DATA.filter(t => gezien.has(t))
    bind = raak.map(r => r.nieuw)
  }
  return { bind, gebruikt }
}

export function variabelen(patronen: Patroon[], k: number): string[] {
  const v: string[] = []
  for (const p of patronen.slice(0, k)) for (const x of p) if (isVar(x) && !v.includes(x)) v.push(x)
  return v
}
