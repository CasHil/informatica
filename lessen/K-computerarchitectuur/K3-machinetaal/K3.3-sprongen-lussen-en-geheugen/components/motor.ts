/**
 * De rekenmotor van de oefenmachine (kopie van K3.1, zelfde regels als machine.py in K3.2 en K3.3):
 * 20 cellen, accumulator A, teller. Instructie = opcode * 100 + operand.
 * 0 STOP, 1 LAAD n, 2 TEL n, 3 AFTREK n, 4 BEWAAR n, 5 SPRING n,
 * 6 LAAD #w, 7 TEL #w, 8 AFTREK #w, 9 TOON n.
 * Nieuw in K3.3: 10 SPRING0 n (als A nul is wordt de teller n; A verandert niet), dus SPRING0 8 is 1008.
 */
export const CELLEN = 20
export const GRENS = 9999
export const MAX_STAPPEN = 500

const CEL: Record<string, number> = { LAAD: 1, TEL: 2, AFTREK: 3, BEWAAR: 4, SPRING: 5, TOON: 9 }
const GETAL: Record<string, number> = { LAAD: 6, TEL: 7, AFTREK: 8 }
/** Instructies die bij de kaart van K3.1 zijn bijgekomen (zoals EXTRA in machine.py). */
const EXTRA: Record<string, number> = { SPRING0: 10 }

export interface Toestand {
  teller: number
  a: number
  cellen: number[]
  uitvoer: number[]
  gestopt: boolean
  /** Instructie die in deze stap is uitgevoerd, leesbaar. */
  instr: string
  /** Het getal van die instructie, zoals het in het geheugen stond. */
  getal: number | null
  /** Cel waar de instructie vandaan kwam. */
  van: number | null
  /** Wat er in deze stap veranderde. */
  nieuw: 'a' | 'cel' | 'teller' | 'uitvoer' | null
  /** Cel waar in deze stap iets mee gebeurde. */
  cel: number | null
  tekst: string
  fout: string
}

export function leesbaar(w: number): string {
  if (w === 0) return 'STOP'
  if (!(w > 0 && w <= GRENS)) return ''
  const opc = Math.floor(w / 100)
  const n = w % 100
  for (const [naam, c] of Object.entries(CEL)) if (c === opc) return `${naam} ${n}`
  for (const [naam, c] of Object.entries(EXTRA)) if (c === opc) return `${naam} ${n}`
  for (const [naam, c] of Object.entries(GETAL)) if (c === opc) return `${naam} #${n}`
  return ''
}

/** Tekstregels (of getallen) naar machinecode. Geeft een foutmelding terug als het niet lukt. */
export function vertaal(regels: (string | number)[]): { code: number[]; fout: string } {
  const code: number[] = []
  for (let i = 0; i < regels.length; i++) {
    const r = regels[i]
    if (typeof r === 'number') { code.push(r); continue }
    const t = r.split(';')[0].trim()
    if (!t) continue
    const d = t.split(/\s+/)
    const naam = d[0].toUpperCase()
    if (naam === 'STOP' && d.length === 1) { code.push(0); continue }
    if (d.length !== 2) return { code, fout: `Regel ${i + 1}: ${naam} heeft één getal of celnummer nodig.` }
    let op = d[1]
    const getal = op.startsWith('#')
    if (getal) op = op.slice(1)
    if (!/^\d+$/.test(op)) return { code, fout: `Regel ${i + 1}: "${d[1]}" is geen getal.` }
    const n = Number(op)
    if (n > 99) return { code, fout: `Regel ${i + 1}: de operand ${n} past niet (0 tot en met 99).` }
    const opc = getal ? GETAL[naam] : (CEL[naam] ?? EXTRA[naam])
    if (opc === undefined) return { code, fout: `Regel ${i + 1}: onbekende instructie ${naam}${getal ? ' met #' : ''}.` }
    code.push(opc * 100 + n)
  }
  if (code.length > CELLEN) return { code, fout: `Het programma is te lang voor ${CELLEN} cellen.` }
  return { code, fout: '' }
}

export function nieuw(code: number[], data: Record<number, number> = {}): Toestand {
  const cellen = Array(CELLEN).fill(0)
  code.forEach((w, i) => { cellen[i] = w })
  for (const [c, w] of Object.entries(data)) cellen[Number(c)] = w
  return { teller: 0, a: 0, cellen, uitvoer: [], gestopt: false, instr: '', getal: null, van: null, nieuw: null, cel: null, tekst: 'Het programma staat in het geheugen. De teller staat op 0.', fout: '' }
}

/** Eén stap: haalt de instructie op de plek van de teller op en voert hem uit. */
export function stap(s: Toestand): Toestand {
  if (s.gestopt || s.fout) return s
  const t: Toestand = { ...s, cellen: [...s.cellen], uitvoer: [...s.uitvoer], nieuw: null, cel: null, fout: '' }
  if (t.teller < 0 || t.teller >= CELLEN) { t.fout = `De teller staat op ${t.teller}: dat is geen cel.`; return t }
  const w = t.cellen[t.teller]
  const txt = leesbaar(w)
  if (!txt) { t.fout = `Cel ${t.teller} bevat ${w}: dat is geen instructie.`; t.tekst = t.fout; return t }
  t.van = t.teller
  t.instr = txt
  t.getal = w
  t.teller += 1
  const opc = Math.floor(w / 100)
  const n = w % 100
  const lees = (c: number) => c < CELLEN ? t.cellen[c] : NaN
  const zetA = (x: number) => {
    if (Number.isNaN(x)) { t.fout = `Cel ${n} bestaat niet (0 tot en met ${CELLEN - 1}).`; return }
    if (Math.abs(x) > GRENS) { t.fout = `A wordt ${x}: te groot (hoogstens ${GRENS}).`; return }
    t.a = x; t.nieuw = 'a'; t.cel = null
  }
  if (w === 0) { t.gestopt = true; t.tekst = 'STOP: de machine houdt op.' }
  else if (opc === 1) { t.cel = n; zetA(lees(n)); t.tekst = `${txt}: A wordt ${t.a}.` }
  else if (opc === 2) { t.cel = n; zetA(t.a + lees(n)); t.tekst = `${txt}: A wordt ${t.a}.` }
  else if (opc === 3) { t.cel = n; zetA(t.a - lees(n)); t.tekst = `${txt}: A wordt ${t.a}.` }
  else if (opc === 4) {
    if (n >= CELLEN) t.fout = `Cel ${n} bestaat niet (0 tot en met ${CELLEN - 1}).`
    else { t.cellen[n] = t.a; t.nieuw = 'cel'; t.cel = n; t.tekst = `${txt}: cel ${n} wordt ${t.a}.` }
  }
  else if (opc === 5) { t.teller = n; t.nieuw = 'teller'; t.tekst = `${txt}: de teller wordt ${n}.` }
  else if (opc === 10) {
    if (n >= CELLEN) t.fout = `Cel ${n} bestaat niet (0 tot en met ${CELLEN - 1}).`
    else if (t.a === 0) { t.teller = n; t.nieuw = 'teller'; t.tekst = `${txt}: A is 0, dus de teller wordt ${n}.` }
    else t.tekst = `${txt}: A is ${t.a}, niet 0. De teller gaat gewoon naar ${t.teller}.`
  }
  else if (opc === 6) { zetA(n); t.tekst = `${txt}: A wordt ${n}.` }
  else if (opc === 7) { zetA(t.a + n); t.tekst = `${txt}: A wordt ${t.a}.` }
  else if (opc === 8) { zetA(t.a - n); t.tekst = `${txt}: A wordt ${t.a}.` }
  else if (opc === 9) {
    if (n >= CELLEN) t.fout = `Cel ${n} bestaat niet (0 tot en met ${CELLEN - 1}).`
    else { t.uitvoer.push(t.cellen[n]); t.nieuw = 'uitvoer'; t.cel = n; t.tekst = `${txt}: ${t.cellen[n]} komt op het scherm.` }
  }
  if (t.fout) t.tekst = t.fout
  return t
}

/** Alle toestanden van begin tot stop (of fout, of de stappengrens). */
export function sporen(code: number[], data: Record<number, number> = {}): Toestand[] {
  const uit = [nieuw(code, data)]
  while (!uit[uit.length - 1].gestopt && !uit[uit.length - 1].fout && uit.length <= MAX_STAPPEN) {
    uit.push(stap(uit[uit.length - 1]))
  }
  return uit
}
