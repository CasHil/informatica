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

const STAP = 10
const OPEN = 90
const GRADEN_PER_STAP = 45 * STAP / 1000
const DOORRIJDEN = 3000

const naarDoel = (hoek: number, doel: number) =>
  hoek < doel ? Math.min(doel, hoek + GRADEN_PER_STAP) : Math.max(doel, hoek - GRADEN_PER_STAP)

class Rij {
  autos: Auto[]
  wachtrij: Auto[] = []
  rijdt: Auto | null = null
  resterend = 0
  #volgende = 0

  constructor(autos: Auto[]) {
    this.autos = autos
  }

  get bezet() {
    return this.wachtrij.length > 0 || this.resterend > 0
  }

  laatAankomen(nu: number) {
    while (this.#volgende < this.autos.length && this.autos[this.#volgende].aankomst <= nu) {
      this.wachtrij.push(this.autos[this.#volgende++])
    }
  }

  rijdDoor(nu: number, hoek: number) {
    if (this.resterend > 0) {
      this.resterend = hoek < OPEN ? 0 : this.resterend - STAP
      if (hoek >= OPEN && this.resterend <= 0 && this.rijdt) this.rijdt.klaar = nu
      return
    }
    const eerste = hoek >= OPEN ? this.wachtrij.shift() : undefined
    if (!eerste) return
    eerste.weg = nu
    this.rijdt = eerste
    this.resterend = DOORRIJDEN
  }
}

export function simuleer(ronde: number, aankomst: number[], einde: number): Uitslag {
  const rij = new Rij(aankomst.map(a => ({ aankomst: a, weg: null, klaar: null })))
  const kijkt = [0]
  const lijn: [number, number][] = [[0, 0]]
  let hoek = 0
  let open = rij.bezet
  for (let nu = STAP; nu < einde + STAP; nu += STAP) {
    hoek = naarDoel(hoek, open ? OPEN : 0)
    rij.laatAankomen(nu)
    rij.rijdDoor(nu, hoek)
    if (nu % 50 === 0) lijn.push([nu, hoek])
    if (nu % ronde === 0) {
      kijkt.push(nu)
      open = rij.bezet
    }
  }
  return { kijkt, hoek: lijn, autos: rij.autos }
}
