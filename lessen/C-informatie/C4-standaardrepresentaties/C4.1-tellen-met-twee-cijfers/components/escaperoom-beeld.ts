/**
 * De camera, het tekenen en de plekken op het scherm waar je kunt klikken. Tekent alleen een nieuw
 * beeld als er iets beweegt, zodat een telefoon niet warm wordt van een stilstaande kamer.
 */
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { HENDEL_X, SCHAKELAAR, bouwKamer } from './escaperoom-kamer'
import { lokaalbord, scherm } from './escaperoom-texturen'

type Drie = [number, number, number]
export type Plek = 'briefje' | 'bord' | 'nummer' | 'slot'
export type Zicht = 'kamer' | Plek | 'buiten'

/** Een vlak in de kamer: het midden, de breedte en hoogte, en welke kant het op kijkt. */
interface Vlak { midden: Drie; maat: [number, number]; kijkt: Drie }
const VOOR: Drie = [0, 0, 1]
const PLEKKEN: Record<Plek, Vlak> = {
  briefje: { midden: [-2.3, 1.14, -2.35], maat: [0.6, 0.5], kijkt: VOOR },
  bord: { midden: [-3.54, 1.75, -1.25], maat: [2.2, 1.3], kijkt: [1, 0, 0] },
  nummer: { midden: [3.56, 2.1, -1.25], maat: [0.72, 0.5], kijkt: [-1, 0, 0] },
  slot: { midden: [1.4, 1.42, -2.88], maat: [1.32, 0.8], kijkt: VOOR },
}
// The door belongs to the lock: a tap on either brings you to the lock.
const DEUR_EN_SLOT: Vlak = { midden: [0.75, 1.15, -2.9], maat: [2.6, 2.2], kijkt: VOOR }
const KNOPPEN: Vlak[] = [
  ...Array.from({ length: 5 }, (_, i): Vlak => ({ midden: [SCHAKELAAR.x0 + i * SCHAKELAAR.afstand, 1.37, -2.82], maat: [0.15, 0.4], kijkt: VOOR })),
  { midden: [HENDEL_X, 1.42, -2.75], maat: [0.18, 0.5], kijkt: VOOR },
]
export const PLEK_NAMEN: Plek[] = ['bord', 'briefje', 'slot', 'nummer']

export interface Vak { links: number; boven: number; breed: number; hoog: number }
export interface Vakken { plekken: Record<Plek, Vak>; knoppen: Vak[] }

const OOG = new THREE.Vector3(0, 1.6, 2.75)
const MAX_DRAAI = 1.15

export class Beeld {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(58, 1, 0.05, 40)
  private k: ReturnType<typeof bouwKamer>
  private breed = 1
  private hoog = 1
  private zicht: Zicht = 'kamer'
  private draai = 0
  private kijk = new THREE.Vector3(0, 1.4, -3)
  private standen = [false, false, false, false, false]
  private open = 0
  private trek = 0
  private frame = 0
  private vorige = 0
  tempo = 1

  constructor(plek: HTMLElement, lokaal: number, private stil: boolean, private meld: (v: Vakken) => void) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.1
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap
    this.renderer.shadowMap.autoUpdate = false
    this.renderer.shadowMap.needsUpdate = true
    plek.append(this.renderer.domElement)
    const pmrem = new THREE.PMREMGenerator(this.renderer)
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    this.scene.environmentIntensity = 0.28
    pmrem.dispose()
    this.k = bouwKamer(lokaal)
    this.k.schakelaars.forEach((s) => { s.as.rotation.x = 0.5 })
    this.scene.add(this.k.kamer)
    this.camera.position.copy(OOG)
  }

  get doek() { return this.renderer.domElement }

  maat(breed: number, hoog: number) {
    this.breed = breed
    this.hoog = hoog
    this.renderer.setSize(breed, hoog)
    this.camera.aspect = breed / hoog
    this.camera.updateProjectionMatrix()
    this.wek()
  }

  ga(zicht: Zicht) { this.zicht = zicht; this.wek() }

  /** Rondkijken: `dx` is hoever je sleept, in pixels. */
  sleep(dx: number) {
    if (this.zicht !== 'kamer') return
    const graad = 2 * Math.atan(Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.aspect)
    this.draai = THREE.MathUtils.clamp(this.draai - (dx / this.breed) * graad, -MAX_DRAAI, MAX_DRAAI)
    this.wek()
  }

  /** Draai naar een plek die met Tab gekozen is, zodat je ziet waar je bent. */
  kijkNaar(plek: Plek) {
    if (this.zicht !== 'kamer') return
    const [x, , z] = PLEKKEN[plek].midden
    this.draai = Math.atan2(x - OOG.x, OOG.z - z) * 0.8
    this.wek()
  }

  zetSchakelaar(i: number, aan: boolean) { this.standen[i] = aan; this.k.zetBit(i, aan); this.wek() }
  trekHendel() { this.trek = 1; this.wek() }
  toon(tekst: string) { this.k.melding.teken(scherm(tekst)); this.wek() }
  zetDeur(open: boolean) { this.open = open ? 1 : 0; this.wek() }
  zetLokaal(lokaal: number) { this.k.bord.teken(lokaalbord(lokaal)); this.wek() }

  /** Wijd om rond te kijken, een langere lens van dichtbij: dan vertekent het slot niet. */
  private get lens() {
    if (this.zicht !== 'kamer' && this.zicht !== 'buiten') return 34
    return this.breed < this.hoog * 1.2 ? 62 : 58
  }

  private doel(): { oog: THREE.Vector3; punt: THREE.Vector3 } {
    if (this.zicht === 'kamer') {
      return { oog: OOG, punt: new THREE.Vector3(Math.sin(this.draai), -0.05, -Math.cos(this.draai)).multiplyScalar(5).add(OOG) }
    }
    if (this.zicht === 'buiten') return { oog: new THREE.Vector3(0, 1.5, -1.1), punt: new THREE.Vector3(0, 1.35, -6) }
    const { midden, maat: [b, h], kijkt } = PLEKKEN[this.zicht]
    const half = Math.tan((this.lens * Math.PI) / 360)
    const ver = Math.max(h / half, b / (half * this.camera.aspect)) * 0.56
    const punt = new THREE.Vector3(...midden)
    return { oog: new THREE.Vector3(...kijkt).multiplyScalar(ver).add(punt), punt }
  }

  private wek() {
    if (this.frame) return
    this.vorige = performance.now()
    this.frame = requestAnimationFrame(this.stap)
  }

  /** Schuif een waarde een stukje op naar zijn doel; geeft terug hoeveel er nog over is. */
  private schuif(van: number, naar: number, deel: number) { return Math.abs(naar - van) < 0.0015 ? naar : van + (naar - van) * deel }

  private stap = (nu: number) => {
    const dt = Math.min(0.1, Math.max(0.001, (nu - this.vorige) / 1000)) * this.tempo
    this.vorige = nu
    const deel = (snel: number) => (this.stil ? 1 : 1 - Math.exp(-snel * dt))
    // Both every frame: a switch has to move while the camera is still on its way.
    const camera = this.beweegCamera(deel(this.zicht === 'buiten' ? 1.8 : 4.5))
    const dingen = this.beweegDingen(deel)
    this.renderer.render(this.scene, this.camera)
    this.meld(this.vakken())
    this.frame = camera || dingen ? requestAnimationFrame(this.stap) : 0
  }

  private beweegCamera(deel: number): boolean {
    const { oog, punt } = this.doel()
    const over = oog.distanceTo(this.camera.position) + punt.distanceTo(this.kijk) + Math.abs(this.lens - this.camera.fov) / 20
    this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, this.lens, over < 0.004 ? 1 : deel)
    this.camera.updateProjectionMatrix()
    this.camera.position.lerp(oog, over < 0.004 ? 1 : deel)
    this.kijk.lerp(punt, over < 0.004 ? 1 : deel)
    this.camera.lookAt(this.kijk)
    this.camera.updateMatrixWorld()
    return over >= 0.004
  }

  private beweegDingen(deel: (snel: number) => number): boolean {
    const { schakelaars, hendel, scharnier, gang, uitgang } = this.k
    let beweegt = false
    const draai = (as: THREE.Euler, kant: 'x' | 'y', naar: number, snel: number) => {
      const nieuw = this.schuif(as[kant], naar, deel(snel))
      if (nieuw !== as[kant]) { as[kant] = nieuw; beweegt = true }
    }
    schakelaars.forEach((s, i) => draai(s.as.rotation, 'x', this.standen[i] ? -0.5 : 0.5, 18))
    draai(hendel.rotation, 'x', this.trek ? 0.75 : -0.45, 11)
    // The handle springs back once it is all the way down.
    if (this.trek && hendel.rotation.x > 0.7) { this.trek = 0; beweegt = true }
    draai(scharnier.rotation, 'y', this.open * 1.75, 2.4)
    gang.intensity = 120 * Math.min(1, scharnier.rotation.y)
    uitgang.emissiveIntensity = 0.15 + 0.85 * this.open
    if (beweegt) this.renderer.shadowMap.needsUpdate = true
    return beweegt
  }

  /** Waar een vlak nu op het scherm staat, in pixels. Achter de camera: ver buiten beeld. */
  private vak({ midden, maat: [b, h], kijkt }: Vlak): Vak {
    const opzij = new THREE.Vector3(kijkt[2], 0, -kijkt[0])
    const hoeken = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => new THREE.Vector3(...midden).addScaledVector(opzij, (x * b) / 2).add(new THREE.Vector3(0, (y * h) / 2, 0)))
    const punten = hoeken.map((p) => p.project(this.camera))
    if (punten.some((p) => p.z > 1)) return { links: -999, boven: 0, breed: 44, hoog: 44 }
    const xs = punten.map((p) => (p.x * 0.5 + 0.5) * this.breed)
    const ys = punten.map((p) => (-p.y * 0.5 + 0.5) * this.hoog)
    const links = Math.min(...xs)
    const boven = Math.min(...ys)
    return { links, boven, breed: Math.max(...xs) - links, hoog: Math.max(...ys) - boven }
  }

  private vakken(): Vakken {
    return {
      plekken: { bord: this.vak(PLEKKEN.bord), briefje: this.vak(PLEKKEN.briefje), nummer: this.vak(PLEKKEN.nummer), slot: this.vak(DEUR_EN_SLOT) },
      knoppen: KNOPPEN.map((v) => this.vak(v)),
    }
  }

  weg() {
    cancelAnimationFrame(this.frame)
    this.scene.environment?.dispose()
    this.scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return
      o.geometry.dispose()
      const stof = o.material as THREE.MeshStandardMaterial
      stof.map?.dispose()
      stof.dispose()
    })
    this.renderer.dispose()
    this.renderer.domElement.remove()
  }
}
