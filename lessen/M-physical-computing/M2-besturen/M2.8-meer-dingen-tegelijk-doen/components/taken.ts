/**
 * Dezelfde vier programma's als in materiaal/taken_1_slaap.py tot taken_4_toestand.py,
 * rekenkundig nagedaan, zodat het deck dezelfde tijdlijn laat zien als het rapport van de
 * simulatie. Alle tijden zijn milliseconden.
 */
export const EINDE = 7000
export const DRUKKEN: [number, number][] = [[2203, 3200], [4105, 4200], [5207, 6400]]
export const NOODSTOP_BINNEN = 100
export const METING_DUUR = 20

export type Variant = 1 | 2 | 3 | 4

export interface Blok { van: number; tot: number; soort: 'slaap' | 'wacht' | 'meting' }
export interface Reactie { begin: number; eind: number; gezien: number | null; na: number | null }
export interface Loop {
  lamp: number[]          // momenten waarop de lamp omwisselt
  blokken: Blok[]         // wat het programma doet zonder te kijken
  metingBezig: [number, number][]   // variant 4: sensor aan het meten, programma kijkt intussen verder
  reacties: Reactie[]
}

class Klaar extends Error {}

class Machine {
  nu = 0
  pixel = 0
  lamp: number[] = []
  blokken: Blok[] = []
  metingBezig: [number, number][] = []
  stops: number[] = []

  slaap(ms: number, soort: Blok['soort'] | null = null) {
    const van = this.nu
    this.nu += ms
    if (soort) this.blokken.push({ van, tot: Math.min(this.nu, EINDE), soort })
    if (this.nu >= EINDE) throw new Klaar()
  }

  zetPixel(waarde: number) {
    if (waarde === this.pixel) return
    this.pixel = waarde
    this.lamp.push(this.nu)
  }

  leesSensor() {
    this.slaap(METING_DUUR, 'meting')
  }

  noodstop() {
    if (DRUKKEN.some(([b, e]) => b <= this.nu && this.nu < e)) this.stops.push(this.nu)
  }
}

function slapend(m: Machine) {
  for (;;) {
    m.zetPixel(9); m.slaap(500, 'slaap')
    m.zetPixel(0); m.slaap(500, 'slaap')
    m.noodstop()
  }
}

function kijkend(m: Machine, meet: (t: number) => void) {
  let laatste = 0
  let aan = false
  for (;;) {
    const t = m.nu
    if (t - laatste >= 500) { aan = !aan; m.zetPixel(aan ? 9 : 0); laatste = t }
    meet(t)
    m.noodstop()
    m.slaap(10)
  }
}

function meetStilstaand(m: Machine, opwarmen: number) {
  let laatste = 0
  return (t: number) => {
    if (t - laatste < 2000) return
    if (opwarmen) m.slaap(opwarmen, 'wacht')
    m.leesSensor()
    laatste = t
  }
}

function meetMetToestand(m: Machine) {
  let laatste = 0
  let start: number | null = null
  return (t: number) => {
    if (start === null && t - laatste >= 2000) start = t
    if (start === null || t - start < 750) return
    m.leesSensor()
    m.metingBezig.push([start, m.nu])
    laatste = start
    start = null
  }
}

const PROGRAMMAS: Record<Variant, (m: Machine) => void> = {
  1: slapend,
  2: m => kijkend(m, meetStilstaand(m, 0)),
  3: m => kijkend(m, meetStilstaand(m, 750)),
  4: m => kijkend(m, meetMetToestand(m)),
}

export function loop(v: Variant): Loop {
  const m = new Machine()
  try {
    PROGRAMMAS[v](m)
  } catch (e) {
    if (!(e instanceof Klaar)) throw e
  }
  const { lamp, blokken, metingBezig, stops } = m
  const reacties = DRUKKEN.map(([begin, eind]) => {
    const g = stops.find((t) => begin <= t && t < eind)
    return { begin, eind, gezien: g ?? null, na: g === undefined ? null : g - begin }
  })
  return { lamp, blokken, metingBezig, reacties }
}
