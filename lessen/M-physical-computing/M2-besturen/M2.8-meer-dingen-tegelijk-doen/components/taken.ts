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

export function loop(v: Variant): Loop {
  let nu = 0
  let pixel = 0
  const lamp: number[] = []
  const blokken: Blok[] = []
  const metingBezig: [number, number][] = []
  const stops: number[] = []

  const sleep = (ms: number, soort: Blok['soort'] | null = null) => {
    const van = nu
    nu += ms
    if (soort) blokken.push({ van, tot: Math.min(nu, EINDE), soort })
    if (nu >= EINDE) throw new Klaar()
  }
  const pixelZet = (w: number) => { if (w !== pixel) { pixel = w; lamp.push(nu) } }
  const leesSensor = () => sleep(METING_DUUR, 'meting')
  const ingedrukt = () => DRUKKEN.some(([b, e]) => b <= nu && nu < e)
  const noodstop = () => { if (ingedrukt()) stops.push(nu) }

  try {
    if (v === 1) {
      for (;;) {
        pixelZet(9); sleep(500, 'slaap')
        pixelZet(0); sleep(500, 'slaap')
        noodstop()
      }
    } else {
      let laatsteK = 0, laatsteM = 0, aan = false
      let start = 0, bezig = false
      for (;;) {
        const t = nu
        if (t - laatsteK >= 500) { aan = !aan; pixelZet(aan ? 9 : 0); laatsteK = t }
        if (v === 2) {
          if (t - laatsteM >= 2000) { leesSensor(); laatsteM = t }
        } else if (v === 3) {
          if (t - laatsteM >= 2000) { sleep(750, 'wacht'); leesSensor(); laatsteM = t }
        } else {
          if (!bezig && t - laatsteM >= 2000) { start = t; bezig = true }
          if (bezig && t - start >= 750) {
            leesSensor(); bezig = false; laatsteM = start
            metingBezig.push([start, nu])
          }
        }
        noodstop()
        sleep(10)
      }
    }
  } catch (e) {
    if (!(e instanceof Klaar)) throw e
  }
  const reacties = DRUKKEN.map(([begin, eind]) => {
    const g = stops.find((t) => begin <= t && t < eind)
    return { begin, eind, gezien: g ?? null, na: g === undefined ? null : g - begin }
  })
  return { lamp, blokken, metingBezig, reacties }
}
