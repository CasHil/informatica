export const SOORTEN = ['R', 'T1', 'T2', 'I'] as const
export type Soort = (typeof SOORTEN)[number]
export type Niveau = 'havo' | 'vwo'
export type Verdeling = Record<Soort, number>

export interface Vraag {
  id: string
  les: string
  soort: Soort
  niveaus: Niveau[]
  punten: number
}

export const MINUTEN_PER_PUNT = 1.5

export const RICHTLIJN: Record<Niveau, Verdeling> = {
  havo: { R: 10, T1: 40, T2: 30, I: 20 },
  vwo: { R: 10, T1: 20, T2: 40, I: 30 },
}

export const unitVan = (les: string): string => les.split('.')[0] ?? les

export const totaal = (vragen: readonly Vraag[]): number => vragen.reduce((som, v) => som + v.punten, 0)

export const minutenVoor = (punten: number): number => Math.round((punten * MINUTEN_PER_PUNT) / 5) * 5

export const puntenVoor = (minuten: number): number => Math.round(minuten / MINUTEN_PER_PUNT)

export function puntenPerSoort(vragen: readonly Vraag[]): Verdeling {
  const per: Verdeling = { R: 0, T1: 0, T2: 0, I: 0 }
  for (const v of vragen) per[v.soort] += v.punten
  return per
}

export function verdelingVan(vragen: readonly Vraag[]): Verdeling {
  const som = totaal(vragen) || 1
  const per = puntenPerSoort(vragen)
  return { R: (per.R / som) * 100, T1: (per.T1 / som) * 100, T2: (per.T2 / som) * 100, I: (per.I / som) * 100 }
}

export function toevalMet(begin: number): () => number {
  let stand = begin >>> 0
  return () => {
    stand = (stand + 0x6d2b79f5) >>> 0
    let t = stand
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface Wens {
  niveau: Niveau
  punten: number
  verdeling: Verdeling
}

const aantalMet = (gekozen: readonly Vraag[], sleutel: (v: Vraag) => string, vraag: Vraag): number =>
  gekozen.filter((v) => sleutel(v) === sleutel(vraag)).length

function minstGetoetst(kandidaten: readonly Vraag[], gekozen: readonly Vraag[], toeval: () => number): Vraag | undefined {
  return kandidaten
    .map((vraag) => ({ vraag, les: aantalMet(gekozen, (v) => v.les, vraag), unit: aantalMet(gekozen, (v) => unitVan(v.les), vraag), lot: toeval() }))
    .toSorted((a, b) => a.les - b.les || a.unit - b.unit || a.lot - b.lot)[0]?.vraag
}

export function kiesVragen<V extends Vraag>(bank: readonly V[], wens: Wens, toeval: () => number): V[] {
  const over = new Map(bank.filter((v) => v.niveaus.includes(wens.niveau)).map((v) => [v.id, v]))
  const gekozen: V[] = []
  const tekort = (soort: Soort) => (wens.verdeling[soort] / 100) * wens.punten - puntenPerSoort(gekozen)[soort]
  for (;;) {
    const ruimte = wens.punten - totaal(gekozen)
    const passend = [...over.values()].filter((v) => v.punten <= ruimte && tekort(v.soort) > 0)
    const soort = SOORTEN.filter((s) => passend.some((v) => v.soort === s)).toSorted((a, b) => tekort(b) - tekort(a))[0]
    const volgende = soort && minstGetoetst(passend.filter((v) => v.soort === soort), gekozen, toeval)
    if (!volgende) break
    gekozen.push(over.get(volgende.id) as V)
    over.delete(volgende.id)
  }
  return opVolgorde(gekozen, bank)
}

export function opVolgorde<V extends Vraag>(gekozen: readonly V[], bank: readonly V[]): V[] {
  const plek = new Map(bank.map((v, i) => [v.id, i]))
  return gekozen.toSorted((a, b) => (plek.get(a.id) ?? 0) - (plek.get(b.id) ?? 0))
}

export function voegIn<V extends Vraag>(gekozen: readonly V[], nieuw: V, bank: readonly V[]): V[] {
  const plek = new Map(bank.map((v, i) => [v.id, i]))
  const plekVan = (v: V) => plek.get(v.id) ?? 0
  const na = gekozen.findLastIndex((v) => plekVan(v) < plekVan(nieuw))
  return gekozen.toSpliced(na + 1, 0, nieuw)
}

export function verplaats<V>(lijst: readonly V[], van: number, naar: number): V[] {
  return lijst.flatMap((v, i) => (i === van ? [] : [v])).toSpliced(naar, 0, ...lijst.slice(van, van + 1))
}

export function vrijeVragen<V extends Vraag>(bank: readonly V[], gekozen: readonly V[], niveau: Niveau): V[] {
  const bezet = new Set(gekozen.map((v) => v.id))
  return bank.filter((v) => !bezet.has(v.id) && v.niveaus.includes(niveau))
}

export function lijktOp<V extends Vraag>(oud: V, vrij: readonly V[]): V[] {
  const afstand = (v: V) => (v.soort === oud.soort ? 0 : 8) + (unitVan(v.les) === unitVan(oud.les) ? 0 : 4) + (v.les === oud.les ? 0 : 2) + Math.abs(v.punten - oud.punten) / 6
  return vrij.toSorted((a, b) => afstand(a) - afstand(b))
}

export const SPELING = 8

export function advies(gekozen: readonly Vraag[], niveau: Niveau): string {
  const deel = verdelingVan(gekozen)
  const verschil = (s: Soort) => deel[s] - RICHTLIJN[niveau][s]
  const meer = SOORTEN.filter((s) => verschil(s) < -SPELING)
  const minder = SOORTEN.filter((s) => verschil(s) > SPELING)
  if (!gekozen.length) return 'Voeg een vraag toe om te beginnen.'
  if (!meer.length && !minder.length) return 'De verdeling past bij de richtlijn.'
  const delen = [...(meer.length ? [`meer ${meer.join(' en ')}`] : []), ...(minder.length ? [`minder ${minder.join(' en ')}`] : [])]
  return `Dichter bij de richtlijn: ${delen.join(', ')}.`
}
