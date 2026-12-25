export const CELLEN = 20
const GRENS = 9999
const MAX_STAPPEN = 500

export interface Toestand {
  teller: number
  a: number
  cellen: number[]
  uitvoer: number[]
  gestopt: boolean
  instr: string
  getal: number | null
  van: number | null
  nieuw: 'a' | 'cel' | 'teller' | 'uitvoer' | null
  cel: number | null
  tekst: string
  fout: string
}

interface Instructie {
  code: number
  naam: string
  hekje?: boolean
  doe: (t: Toestand, n: number) => string
}

const geenCel = (n: number) => `Cel ${n} bestaat niet (0 tot en met ${CELLEN - 1}).`

function zetA(t: Toestand, n: number, x: number) {
  if (Number.isNaN(x)) t.fout = geenCel(n)
  else if (Math.abs(x) > GRENS) t.fout = `A wordt ${x}: te groot (hoogstens ${GRENS}).`
  else { t.a = x; t.nieuw = 'a'; t.cel = null }
  return `A wordt ${t.a}.`
}
const metCel = (reken: (a: number, w: number) => number) => (t: Toestand, n: number) => {
  t.cel = n
  return zetA(t, n, reken(t.a, n < CELLEN ? t.cellen[n] : NaN))
}
const metGetal = (reken: (a: number, w: number) => number) => (t: Toestand, n: number) => zetA(t, n, reken(t.a, n))

function bewaar(t: Toestand, n: number) {
  if (n >= CELLEN) { t.fout = geenCel(n); return '' }
  t.cellen[n] = t.a; t.nieuw = 'cel'; t.cel = n
  return `cel ${n} wordt ${t.a}.`
}
function spring(t: Toestand, n: number) {
  t.teller = n; t.nieuw = 'teller'
  return `de teller wordt ${n}.`
}
function springBijNul(t: Toestand, n: number) {
  if (n >= CELLEN) { t.fout = geenCel(n); return '' }
  if (t.a !== 0) return `A is ${t.a}, niet 0. De teller gaat gewoon naar ${t.teller}.`
  return `A is 0, dus ${spring(t, n)}`
}
function toon(t: Toestand, n: number) {
  if (n >= CELLEN) { t.fout = geenCel(n); return '' }
  t.uitvoer.push(t.cellen[n]); t.nieuw = 'uitvoer'; t.cel = n
  return `${t.cellen[n]} komt op het scherm.`
}

const INSTRUCTIES: Instructie[] = [
  { code: 1, naam: 'LAAD', doe: metCel((_, w) => w) },
  { code: 2, naam: 'TEL', doe: metCel((a, w) => a + w) },
  { code: 3, naam: 'AFTREK', doe: metCel((a, w) => a - w) },
  { code: 4, naam: 'BEWAAR', doe: bewaar },
  { code: 5, naam: 'SPRING', doe: spring },
  { code: 6, naam: 'LAAD', hekje: true, doe: metGetal((_, w) => w) },
  { code: 7, naam: 'TEL', hekje: true, doe: metGetal((a, w) => a + w) },
  { code: 8, naam: 'AFTREK', hekje: true, doe: metGetal((a, w) => a - w) },
  { code: 9, naam: 'TOON', doe: toon },
]
const SPRING0: Instructie = { code: 10, naam: 'SPRING0', doe: springBijNul }

export function nieuw(code: number[], data: Record<number, number> = {}): Toestand {
  const cellen = Array(CELLEN).fill(0)
  code.forEach((w, i) => { cellen[i] = w })
  for (const [c, w] of Object.entries(data)) cellen[Number(c)] = w
  return { teller: 0, a: 0, cellen, uitvoer: [], gestopt: false, instr: '', getal: null, van: null, nieuw: null, cel: null, tekst: 'Het programma staat in het geheugen. De teller staat op 0.', fout: '' }
}

function getalVan(regel: string | number, vertaalRegel: (regel: string) => string | number) {
  if (typeof regel === 'number') return regel
  const tekst = regel.split(';')[0].trim()
  return tekst ? vertaalRegel(tekst) : null
}

function maakMotor(instructies: Instructie[]) {
  const vind = (w: number) => (w > 0 && w <= GRENS ? instructies.find((x) => x.code === Math.floor(w / 100)) : undefined)

  function leesbaar(w: number): string {
    if (w === 0) return 'STOP'
    const x = vind(w)
    return x ? `${x.naam} ${x.hekje ? '#' : ''}${w % 100}` : ''
  }

  function vertaalRegel(tekst: string): number | string {
    const [woord, operand, ...rest] = tekst.split(/\s+/)
    const naam = woord.toUpperCase()
    if (naam === 'STOP' && operand === undefined) return 0
    if (operand === undefined || rest.length) return `${naam} heeft één getal of celnummer nodig.`
    const hekje = operand.startsWith('#')
    const cijfers = hekje ? operand.slice(1) : operand
    if (!/^\d+$/.test(cijfers)) return `"${operand}" is geen getal.`
    const n = Number(cijfers)
    if (n > 99) return `de operand ${n} past niet (0 tot en met 99).`
    const x = instructies.find((i) => i.naam === naam && !!i.hekje === hekje)
    return x ? x.code * 100 + n : `onbekende instructie ${naam}${hekje ? ' met #' : ''}.`
  }

  function vertaal(regels: (string | number)[]): { code: number[]; fout: string } {
    const code: number[] = []
    for (const [i, r] of regels.entries()) {
      const w = getalVan(r, vertaalRegel)
      if (w === null) continue
      if (typeof w === 'string') return { code, fout: `Regel ${i + 1}: ${w}` }
      code.push(w)
    }
    return { code, fout: code.length > CELLEN ? `Het programma is te lang voor ${CELLEN} cellen.` : '' }
  }

  function stap(s: Toestand): Toestand {
    if (s.gestopt || s.fout) return s
    const t: Toestand = { ...s, cellen: [...s.cellen], uitvoer: [...s.uitvoer], nieuw: null, cel: null, fout: '' }
    if (t.teller < 0 || t.teller >= CELLEN) return { ...t, fout: `De teller staat op ${t.teller}: dat is geen cel.` }
    const w = t.cellen[t.teller]
    const instr = leesbaar(w)
    if (!instr) {
      const fout = `Cel ${t.teller} bevat ${w}: dat is geen instructie.`
      return { ...t, fout, tekst: fout }
    }
    Object.assign(t, { van: t.teller, instr, getal: w, teller: t.teller + 1 })
    if (w === 0) return { ...t, gestopt: true, tekst: 'STOP: de machine houdt op.' }
    const gebeurt = vind(w)?.doe(t, w % 100)
    t.tekst = t.fout || `${instr}: ${gebeurt}`
    return t
  }

  function sporen(code: number[], data: Record<number, number> = {}): Toestand[] {
    const uit = [nieuw(code, data)]
    let laatste = uit[0]
    while (!laatste.gestopt && !laatste.fout && uit.length <= MAX_STAPPEN) {
      laatste = stap(laatste)
      uit.push(laatste)
    }
    return uit
  }

  return { leesbaar, vertaal, stap, sporen }
}

export const motor = maakMotor(INSTRUCTIES)
export const motorMetSpring0 = maakMotor([...INSTRUCTIES, SPRING0])
