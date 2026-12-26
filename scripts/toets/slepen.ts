const DREMPEL = 5
const RAND = 110

interface Sleep {
  rij: HTMLElement
  rijen: HTMLElement[]
  van: number
  naar: number
  y: number
  bezig: boolean
}

const middenVan = (rij: HTMLElement): number => rij.offsetTop + rij.offsetHeight / 2

function teken(lijst: HTMLElement, s: Sleep): void {
  const midden = Math.min(Math.max(s.y - lijst.getBoundingClientRect().top, 0), lijst.offsetHeight)
  const hoogte = s.rij.offsetHeight
  s.naar = s.rijen.filter((r) => r !== s.rij && middenVan(r) < midden).length
  s.rijen.forEach((r, i) => {
    const plek = i > s.van ? i - 1 : i
    const plaatsmaken = Number(plek >= s.naar && i < s.van) - Number(plek < s.naar && i > s.van)
    r.style.transform = `translateY(${r === s.rij ? midden - middenVan(r) : plaatsmaken * hoogte}px)`
  })
}

export function sleepbaar(lijst: HTMLElement, klaar: (van: number, naar: number) => void): void {
  let sleep: Sleep | undefined

  const rol = (): void => {
    if (!sleep?.bezig) return
    const boven = RAND - sleep.y
    const onder = sleep.y - (innerHeight - RAND)
    const snelheid = boven > 0 ? -boven : Math.max(onder, 0)
    if (snelheid) {
      scrollBy({ top: snelheid / 6, behavior: 'instant' })
      teken(lijst, sleep)
    }
    requestAnimationFrame(rol)
  }

  const start = (s: Sleep): void => {
    s.bezig = true
    lijst.classList.add('slepen')
    s.rij.classList.add('vast')
    scrollBy({ top: lijst.getBoundingClientRect().top + middenVan(s.rij) - s.y, behavior: 'instant' })
    teken(lijst, s)
    requestAnimationFrame(rol)
  }

  const stop = (bewaar: boolean): void => {
    const s = sleep
    sleep = undefined
    if (!s?.bezig) return
    lijst.classList.remove('slepen')
    s.rij.classList.remove('vast')
    for (const r of s.rijen) r.style.transform = ''
    if (bewaar && s.naar !== s.van) klaar(s.van, s.naar)
    scrollBy({ top: lijst.getBoundingClientRect().top + s.rij.offsetTop + s.rij.offsetHeight / 2 - s.y, behavior: 'instant' })
  }

  lijst.addEventListener('pointerdown', (e) => {
    const greep = (e.target as HTMLElement).closest<HTMLElement>('.greep')
    const rij = greep?.closest('li')
    if (!greep || !rij || e.button !== 0) return
    const rijen = [...lijst.children] as HTMLElement[]
    const van = rijen.indexOf(rij)
    greep.setPointerCapture(e.pointerId)
    sleep = { rij, rijen, van, naar: van, y: e.clientY, bezig: false }
  })
  lijst.addEventListener('pointermove', (e) => {
    if (!sleep) return
    const ver = Math.abs(e.clientY - sleep.y) > DREMPEL
    if (!sleep.bezig && !ver) return
    sleep.y = e.clientY
    if (sleep.bezig) teken(lijst, sleep)
    else start(sleep)
  })
  lijst.addEventListener('pointerup', () => stop(true))
  lijst.addEventListener('pointercancel', () => stop(false))
  addEventListener('keydown', (e) => { if (e.key === 'Escape') stop(false) })
}
