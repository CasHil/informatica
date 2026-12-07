/**
 * Een kopie van de Slagboom uit sim_microbit.py, in stappen van 10 ms, voor de tijdlijn op de slide.
 * Het programma is: kijk of er een auto staat, zet de boom open of dicht, wacht `ronde` ms.
 * De uitkomsten zijn gelijk aan die van de Python-simulatie (zie het lesplan, Materiaal).
 */
export interface Auto {
  aankomst: number
  weg: number | null   // moment waarop de auto begint door te rijden
  klaar: number | null // moment waarop hij voorbij is
}
export interface Uitslag {
  kijkt: number[]
  hoek: [number, number][]
  autos: Auto[]
}

export function simuleer(ronde: number, aankomst: number[], einde: number): Uitslag {
  const stap = 10
  let nu = 0
  let hoek = 0
  let bevel = 0
  let doorrijdend = 0
  const wachtrij: Auto[] = []
  const komt = [...aankomst]
  const autos: Auto[] = aankomst.map(a => ({ aankomst: a, weg: null, klaar: null }))
  const nog = [...autos]
  let rijdt: Auto | null = null
  const kijkt: number[] = []
  const lijn: [number, number][] = [[0, 0]]

  const kijk = () => {
    kijkt.push(nu)
    bevel = wachtrij.length > 0 || doorrijdend > 0 ? 1 : 0
  }
  kijk()
  while (nu < einde) {
    nu += stap
    const doel = bevel ? 90 : 0
    const beweeg = 45 * stap / 1000
    if (hoek < doel) hoek = Math.min(doel, hoek + beweeg)
    else if (hoek > doel) hoek = Math.max(doel, hoek - beweeg)
    while (komt.length && komt[0] <= nu) {
      komt.shift()
      wachtrij.push(nog.shift()!)
    }
    if (doorrijdend > 0) {
      if (hoek < 90) {
        doorrijdend = 0
      } else {
        doorrijdend -= stap
        if (doorrijdend <= 0 && rijdt) rijdt.klaar = nu
      }
    } else if (wachtrij.length && hoek >= 90) {
      rijdt = wachtrij.shift()!
      rijdt.weg = nu
      doorrijdend = 3000
    }
    if (nu % 50 === 0) lijn.push([nu, hoek])
    if (nu % ronde === 0) kijk()
  }
  return { kijkt, hoek: lijn, autos }
}
