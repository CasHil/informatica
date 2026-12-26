export const MIN_SCHAAL = 0.7
export const MIN_PX = 11

type Indeling = { botsing: string[], afgesneden: string[] }
type Telefoon = { pagina: number, schaal: number, breed: number, uit: string[], tik: string[], klein?: { px: number, tekst: string, cls: string } | null }
type Pagina = { stappen?: number, onderschriften?: string[] }

export const layoutFouten = (m: Indeling, waar: string) => [
  ...(m.botsing.length ? [`tekst over tekst (${waar}): ${m.botsing.join(', ')}`] : []),
  ...(m.afgesneden.length ? [`tekst afgesneden (${waar}): ${m.afgesneden.join(', ')}`] : []),
]

export const telefoonFouten = (m: Telefoon) => [
  m.pagina > 1 && `de pagina schuift ${m.pagina}px opzij`,
  m.schaal < MIN_SCHAAL && `dia moet ${m.breed}px breed, schaal ${m.schaal.toFixed(2)} (nodig ${MIN_SCHAAL}, dus hoogstens ~475px). Steekt uit bij 475px: ${m.uit.join(', ') || '?'}`,
  m.tik.length > 0 && `tikdoel kleiner dan 24×24px: ${m.tik.join(', ')}`,
  m.klein && `tekst ${m.klein.px}px (minstens ${MIN_PX}px): "${m.klein.tekst}" in ${m.klein.cls}`,
].filter(Boolean)

export const telefoonStappen = (v: Pagina, kiek: number[]) => {
  const { stappen } = v
  if (!stappen) return [0]
  return [...new Set([0, ...kiek.filter((k) => k < stappen), stappen])].toSorted((x, y) => x - y)
}

export const kleineWijziging = (w: string) => (/^-?\d+(\.\d+)?$/.test(w.trim()) ? String(Number(w) + 1) : w.split(',').slice(0, -1).join(',') || w)

export function onderschriftFouten(v: Pagina) {
  const nodig = (v.stappen ?? 0) + 1
  if (!v.onderschriften || v.onderschriften.length === nodig) return []
  return [`onderschriften: ${v.onderschriften.length} teksten, maar er zijn ${nodig} stappen (stap 0 telt mee)`]
}
