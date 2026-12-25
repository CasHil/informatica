// Vormen van de poorten, getekend in een vak van 60 breed en 56 hoog (oorsprong linksboven).
export type Soort = 'AND' | 'OR' | 'NOT' | 'NAND'

export const BREED = 62
export const HOOG = 56

export const vorm: Record<Soort, string> = {
  AND: 'M0,0 H30 A28,28 0 0 1 30,56 H0 Z',
  NAND: 'M0,0 H30 A28,28 0 0 1 30,56 H0 Z',
  OR: 'M0,0 Q30,0 56,28 Q30,56 0,56 Q14,28 0,0 Z',
  NOT: 'M0,0 L52,28 L0,56 Z',
}

/** Heeft de poort een rondje (ontkenning) aan de uitgang? */
export const rondje = (s: Soort) => s === 'NOT' || s === 'NAND'

/** x van de uitgang (rechterpunt), met rondje erbij. */
export const uitX = (s: Soort) => (s === 'NOT' ? 60 : s === 'NAND' ? 62 : 56)

/** y van de ingangen, relatief aan de bovenkant. */
export const ingangY = (s: Soort, n: number) => (s === 'NOT' ? [28] : n === 2 ? [14, 42] : [28])

const REGEL: Record<Soort, (v: number[]) => unknown> = {
  AND: ([a, b]) => a && b,
  NAND: ([a, b]) => !(a && b),
  OR: ([a, b]) => a || b,
  NOT: ([a]) => !a,
}

export const waarde = (s: Soort, v: number[]) => (REGEL[s](v) ? 1 : 0)
