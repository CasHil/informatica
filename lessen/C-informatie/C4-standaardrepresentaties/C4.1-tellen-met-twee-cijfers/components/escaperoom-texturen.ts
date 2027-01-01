/** Alles wat in de escaperoom getekend is: het schoolbord, het briefje, bordjes, vloer en uitzicht. */
import * as THREE from 'three'

export const KLEUR = { indigo: '#0a1d47', nacht: '#040a1c', moss: '#42506f', lavendel: '#d3dae6', cream: '#ffffff', zon: '#a9d8f5' }

type Teken = (g: CanvasRenderingContext2D, b: number, h: number) => void
export interface Prent { map: THREE.CanvasTexture; teken: (t: Teken) => void }

/** Een textuur van b bij h pixels die je later opnieuw kunt tekenen. */
export function prent(b: number, h: number, teken: Teken): Prent {
  const doek = document.createElement('canvas')
  doek.width = b
  doek.height = h
  const g = doek.getContext('2d')
  const map = new THREE.CanvasTexture(doek)
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 8
  const zelf = (t: Teken) => { if (g) { t(g, b, h); map.needsUpdate = true } }
  zelf(teken)
  return { map, teken: zelf }
}

const vul = (g: CanvasRenderingContext2D, kleur: string, vak: [number, number, number, number], rond = 0) => {
  g.fillStyle = kleur
  g.beginPath()
  g.roundRect(...vak, rond)
  g.fill()
}

export function schrijf(g: CanvasRenderingContext2D, tekst: string, plek: [number, number], stijl: { font: string; kleur: string }) {
  g.font = stijl.font
  g.fillStyle = stijl.kleur
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillText(tekst, ...plek)
}

const TITEL = '"Gabarito Variable", "Gabarito Variable", sans-serif'

// Dots like on a playing card, in rows and columns: 1, 2, 4, 8 or 16.
const ROOSTER: Record<number, [number, number]> = { 16: [4, 4], 8: [2, 4], 4: [2, 2], 2: [1, 2], 1: [1, 1] }

function kaart(g: CanvasRenderingContext2D, waarde: number, x: number) {
  const [kol, rij] = ROOSTER[waarde]
  g.strokeStyle = KLEUR.cream
  g.lineWidth = 6
  g.beginPath()
  g.roundRect(x, 190, 160, 230, 18)
  g.stroke()
  g.fillStyle = KLEUR.zon
  for (let i = 0; i < waarde; i++) {
    g.beginPath()
    g.arc(x + 80 + ((i % kol) - (kol - 1) / 2) * 34, 305 + (Math.floor(i / kol) - (rij - 1) / 2) * 46, 12, 0, Math.PI * 2)
    g.fill()
  }
}

export const schoolbord = () => prent(1024, 580, (g, b, h) => {
  vul(g, '#0a1d47', [0, 0, b, h])
  // Wiped chalk.
  g.strokeStyle = 'rgb(255 255 255 / 0.035)'
  g.lineWidth = 60
  for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(40, 60 + i * 85); g.quadraticCurveTo(b / 2, 20 + i * 90, b - 40, 80 + i * 80); g.stroke() }
  schrijf(g, 'Hoeveel stippen?', [b / 2, 95], { font: `800 72px ${TITEL}`, kleur: KLEUR.cream })
  ;[16, 8, 4, 2, 1].forEach((w, i) => kaart(g, w, 52 + i * 190))
  schrijf(g, 'open = 1      dicht = 0', [b / 2, 500], { font: '700 52px "Gabarito Variable", sans-serif', kleur: KLEUR.cream })
})

export const briefje = () => prent(512, 512, (g, b, h) => {
  vul(g, KLEUR.zon, [0, 0, b, h])
  vul(g, 'rgb(10 29 71 / 0.08)', [0, 0, b, 60])
  const regels = ['Deur in het slot', 'gevallen? Zet het', 'nummer van dit', 'lokaal in bits.', 'Aan is 1, uit is 0.']
  regels.forEach((r, i) => schrijf(g, r, [b / 2, 118 + i * 66], { font: '700 50px "Gabarito Variable", sans-serif', kleur: KLEUR.indigo }))
  schrijf(g, 'De conciërge', [b / 2, 462], { font: 'italic 600 38px "Gabarito Variable", sans-serif', kleur: KLEUR.indigo })
})

export const lokaalbord = (lokaal: number): Teken => (g, b, h) => {
  vul(g, KLEUR.cream, [0, 0, b, h])
  schrijf(g, 'Lokaal', [b / 2, 62], { font: '700 54px "Gabarito Variable", sans-serif', kleur: KLEUR.moss })
  schrijf(g, String(lokaal), [b / 2, 172], { font: `800 170px ${TITEL}`, kleur: KLEUR.indigo })
}

export const scherm = (tekst: string): Teken => (g, b, h) => {
  vul(g, KLEUR.nacht, [0, 0, b, h])
  schrijf(g, tekst, [b / 2, h / 2 + 4], { font: `800 76px ${TITEL}`, kleur: KLEUR.zon })
}

export const cijfer = (bit: '0' | '1') => prent(128, 128, (g, b, h) => {
  vul(g, bit === '1' ? KLEUR.zon : '#1f3056', [0, 0, b, h])
  schrijf(g, bit, [b / 2, h / 2 + 6], { font: `800 104px ${TITEL}`, kleur: bit === '1' ? KLEUR.indigo : KLEUR.lavendel })
})

export const woord = (tekst: string, kleur: string, achter: string) => prent(512, 128, (g, b, h) => {
  vul(g, achter, [0, 0, b, h])
  schrijf(g, tekst, [b / 2, h / 2 + 5], { font: `800 84px ${TITEL}`, kleur })
})

export function vloer(): THREE.CanvasTexture {
  const { map } = prent(1024, 1024, (g, b, h) => {
    vul(g, '#8a6a4c', [0, 0, b, h])
    for (let k = 0; k < 8; k++) for (let r = 0; r < 3; r++) {
      const toon = 34 + ((k * 7 + r * 5) % 6) * 2.4
      const y = ((r * 341 + (k % 2) * 170) % 1024)
      vul(g, `hsl(27 34% ${toon}%)`, [k * 128 + 2, y + 2, 124, 337], 4)
      if (y + 341 > h) vul(g, `hsl(27 34% ${toon}%)`, [k * 128 + 2, y + 2 - h, 124, 337], 4)
    }
  })
  map.wrapS = THREE.RepeatWrapping
  map.wrapT = THREE.RepeatWrapping
  map.repeat.set(2, 2)
  return map
}

export const uitzicht = () => prent(768, 560, (g, b, h) => {
  const lucht = g.createLinearGradient(0, 0, 0, h)
  lucht.addColorStop(0, '#0a1d47')
  lucht.addColorStop(1, '#3f6fa3')
  g.fillStyle = lucht
  g.fillRect(0, 0, b, h)
  g.fillStyle = KLEUR.cream
  for (let i = 0; i < 46; i++) { g.beginPath(); g.arc((i * i * 37 + i * 211) % b, (i * i * 53 + i * 97) % 330, 1.2 + (i % 3) * 0.7, 0, Math.PI * 2); g.fill() }
  const gloed = g.createRadialGradient(560, 140, 40, 560, 140, 170)
  gloed.addColorStop(0, 'rgb(255 255 255 / 0.5)')
  gloed.addColorStop(1, 'rgb(255 255 255 / 0)')
  g.fillStyle = gloed
  g.fillRect(0, 0, b, h)
  g.fillStyle = KLEUR.cream
  g.beginPath(); g.arc(560, 140, 48, 0, Math.PI * 2); g.fill()
  // Rooftops with a few lit windows.
  for (let i = 0; i < 9; i++) {
    const top = 370 + ((i * 53) % 90)
    vul(g, '#040a1c', [i * 90 - 10, top, 92, h - top])
    for (let k = 0; k < 6; k++) if ((i + k * 2) % 5 === 0) vul(g, KLEUR.zon, [i * 90 + 8 + (k % 3) * 24, top + 24 + Math.floor(k / 3) * 38, 12, 18])
  }
})
