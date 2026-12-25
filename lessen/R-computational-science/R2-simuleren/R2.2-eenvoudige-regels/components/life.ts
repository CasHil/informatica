interface Raster { rijen: number; kolommen: number }

const STAPPEN = [-1, 0, 1]
const RONDOM = STAPPEN.flatMap(dr => STAPPEN.map(dk => [dr, dk])).filter(([dr, dk]) => dr || dk)

function buren(cel: number, { rijen, kolommen }: Raster): number[] {
  const r = Math.floor(cel / kolommen)
  const k = cel % kolommen
  return RONDOM.map(([dr, dk]) => [r + dr, k + dk])
    .filter(([br, bk]) => br >= 0 && br < rijen && bk >= 0 && bk < kolommen)
    .map(([br, bk]) => br * kolommen + bk)
}

export function volgende(levend: Set<number>, raster: Raster): Set<number> {
  const uit = new Set<number>()
  for (let cel = 0; cel < raster.rijen * raster.kolommen; cel++) {
    const n = buren(cel, raster).filter(b => levend.has(b)).length
    if (n === 3 || (n === 2 && levend.has(cel))) uit.add(cel)
  }
  return uit
}
