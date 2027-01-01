<script setup lang="ts">
/**
 * De micro:bit in 3D, voor en achter. Eén klik per groep, zoals MicrobitBord (zet `clicks: 3`):
 * 1 de sensoren (knoppen, licht, temperatuur, beweging en kompas), 2 de actuatoren (lampjes,
 * luidspreker), 3 de pinnen. Het bord draait zelf om als een onderdeel achterop zit.
 *
 * "Kantel zelf": sleep het bord scheef en lees af wat de bewegingssensor meet, net als
 * accelerometer.get_x(), get_y() en get_z() in Python (in milli-g; plat op tafel is z = -1024).
 */
import { computed, ref, inject, watch, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import * as THREE from 'three'
import { useKlok, useToneel, opDoek } from '../../../../../addon/gedeeld/drieD'
const klok = useKlok()

const { $clicks } = useSlideContext()
const s = computed(() => Math.min(3, Math.max(0, $clicks.value ?? 0)))

type Groep = 'sensor' | 'actuator' | 'pin'
interface Onderdeel { naam: string; groep: Groep; achter: boolean; plek: [number, number, number] }
// Board units: 5 wide (x), 4 high (y); z > 0 is the front.
const ONDERDELEN: Onderdeel[] = [
  { naam: 'knop A', groep: 'sensor', achter: false, plek: [-2.05, 0.35, 0.2] },
  { naam: 'knop B', groep: 'sensor', achter: false, plek: [2.05, 0.35, 0.2] },
  { naam: 'licht (de lampjes)', groep: 'sensor', achter: false, plek: [0, 1.25, 0.2] },
  { naam: 'temperatuur (in de processor)', groep: 'sensor', achter: true, plek: [0.55, 0.45, -0.2] },
  { naam: 'beweging en kompas', groep: 'sensor', achter: true, plek: [-1.35, -0.2, -0.2] },
  { naam: '25 lampjes', groep: 'actuator', achter: false, plek: [0, 1.25, 0.2] },
  { naam: 'luidspreker', groep: 'actuator', achter: true, plek: [1.75, 0.95, -0.2] },
  { naam: 'pinnen 0, 1 en 2', groep: 'pin', achter: false, plek: [-1.0, -1.75, 0.15] },
  { naam: 'stroom: 3V en GND', groep: 'pin', achter: false, plek: [1.5, -1.75, 0.15] },
]
const GROEP_NAAM: Record<Groep, string> = { sensor: 'Sensoren: meten de wereld', actuator: 'Actuatoren: doen iets in de wereld', pin: 'Pinnen: hier sluit je meer sensoren en actuatoren aan' }
const groepNu = computed<Groep | null>(() => (['sensor', 'actuator', 'pin'] as const)[s.value - 1] ?? null)
const kantel = ref(false)
const meet = ref({ x: 0, y: 0, z: -1024 })
const tekst = computed(() => kantel.value
  ? 'Sleep het bord scheef. De bewegingssensor meet waar de zwaartekracht naartoe trekt.'
  : groepNu.value ? GROEP_NAAM[groepNu.value] : 'De micro:bit: een kleine computer met sensoren en actuatoren aan boord.')

// Stage width on /vis/ (960 in the deck): the canvas is 880 wide there, and shrinks with a narrow stage.
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const maatBreed = () => Math.min(880, Math.max(280, stageBreedte.value - 40))
const maatHoog = () => (maatBreed() >= 880 ? 380 : Math.round(Math.min(380, Math.max(300, maatBreed() * 0.85))))
const BREED = ref(maatBreed())
const HOOG = ref(maatHoog())
const doek = ref<HTMLDivElement>()
const labels = ref(ONDERDELEN.map(() => ({ x: 0, y: 0, zicht: 0 })))

function textuur(teken: (g: CanvasRenderingContext2D) => void, b = 256, h = 256) {
  const c = document.createElement('canvas')
  c.width = b; c.height = h
  const g = c.getContext('2d')
  if (!g) throw new Error('Deze browser kan geen tekst op een vlak tekenen')
  teken(g)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

const mat = (kleur: number, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color: kleur, roughness: 0.55, metalness: 0.1, ...extra })
const plaats = <T extends THREE.Object3D>(o: T, x: number, y: number, z: number) => { o.position.set(x, y, z); return o }
const klem = (v: number, laagste: number, hoogste: number) => Math.max(laagste, Math.min(hoogste, v))
const HART = ['01010', '11111', '11111', '01110', '00100']

function letters(woord: string, font: string, b = 256, h = 256) {
  return textuur((g) => {
    g.fillStyle = '#ffffff'; g.font = `${font} "Gabarito Variable", system-ui`; g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(woord, b / 2, h / 2)
  }, b, h)
}

function bouwPrint(bord: THREE.Group) {
  const vorm = new THREE.Shape()
  const W = 2.5, H = 2.0, R = 0.35
  vorm.moveTo(-W + R, -H); vorm.lineTo(W - R, -H); vorm.quadraticCurveTo(W, -H, W, -H + R)
  vorm.lineTo(W, H - R); vorm.quadraticCurveTo(W, H, W - R, H); vorm.lineTo(-W + R, H)
  vorm.quadraticCurveTo(-W, H, -W, H - R); vorm.lineTo(-W, -H + R); vorm.quadraticCurveTo(-W, -H, -W + R, -H)
  for (const [x, r] of [[-2.0, 0.19], [-1.0, 0.19], [0, 0.19], [1.0, 0.19], [2.0, 0.19]] as [number, number][]) {
    const gat = new THREE.Path(); gat.absarc(x, -1.62, r, 0, Math.PI * 2, true); vorm.holes.push(gat)
  }
  const pcbGeo = new THREE.ExtrudeGeometry(vorm, { depth: 0.12, bevelEnabled: false })
  pcbGeo.translate(0, 0, -0.06)
  bord.add(new THREE.Mesh(pcbGeo, mat(0x0a3d45, { roughness: 0.6 })))
}

function bouwRandcontacten(bord: THREE.Group, goud: THREE.MeshStandardMaterial) {
  for (let i = 0; i < 18; i++) {
    const x = -2.3 + i * 0.27
    if ([-2.0, -1.0, 0, 1.0, 2.0].some((p) => Math.abs(p - x) < 0.38)) continue
    for (const kant of [1, -1]) bord.add(plaats(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 0.01), goud), x, -1.78, kant * 0.065))
  }
}

function bouwPinnen(bord: THREE.Group, goud: THREE.MeshStandardMaterial) {
  const pinMats: THREE.MeshStandardMaterial[] = []
  for (const [x, naam] of [[-2.0, '0'], [-1.0, '1'], [0, '2'], [1.0, '3V'], [2.0, 'GND']] as [number, string][]) {
    for (const kant of [1, -1]) {
      const m = goud.clone()
      pinMats.push(m)
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.19, 0.33, 32), m)
      ring.position.set(x, -1.62, kant * 0.062)
      if (kant < 0) ring.rotation.y = Math.PI
      bord.add(ring)
    }
    const label = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.24), new THREE.MeshBasicMaterial({ map: letters(naam, '800 150px', 256, 128), transparent: true }))
    label.position.set(x, -1.12, 0.065)
    bord.add(label)
  }
  bouwRandcontacten(bord, goud)
  return pinMats
}

function bouwLampjes(bord: THREE.Group) {
  const ledMats: THREE.MeshStandardMaterial[] = []
  for (let r = 0; r < 5; r++) for (let k = 0; k < 5; k++) {
    const m = new THREE.MeshStandardMaterial({ color: 0x5a2a1a, emissive: 0xff5a1f, emissiveIntensity: HART[r][k] === '1' ? 1.6 : 0, roughness: 0.4 })
    ledMats.push(m)
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 0.06), m)
    led.position.set(-0.84 + k * 0.42, 1.67 - r * 0.42, 0.09)
    bord.add(led)
  }
  return ledMats
}

function bouwKnoppen(bord: THREE.Group) {
  const knopMats: THREE.MeshStandardMaterial[] = []
  for (const [x, letter] of [[-2.05, 'A'], [2.05, 'B']] as [number, string][]) {
    bord.add(plaats(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.16), mat(0x2a2f2b)), x, 0.35, 0.1))
    const m = mat(0x111111, { roughness: 0.35 })
    knopMats.push(m)
    const kap = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.14, 28), m)
    kap.rotation.x = Math.PI / 2
    kap.position.set(x, 0.35, 0.22)
    bord.add(kap)
    const l = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.35), new THREE.MeshBasicMaterial({ map: letters(letter, '900 200px'), transparent: true }))
    l.position.set(x, 0.9, 0.065)
    bord.add(l)
  }
  return knopMats
}

function bouwLogo(bord: THREE.Group, goud: THREE.Material) {
  const logo = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 12, 32), goud)
  logo.scale.set(1.6, 1, 1)
  logo.position.set(0, 1.86 + 0.06, 0.07)
  bord.add(logo)
}

function bouwAchterkant(bord: THREE.Group) {
  const chip = (b: number, h: number, kleur: number) => new THREE.Mesh(new THREE.BoxGeometry(b, h, 0.08), mat(kleur, { roughness: 0.4 }))
  const cpuMat = mat(0x23282a, { roughness: 0.4, emissive: 0xa5d8e6, emissiveIntensity: 0 })
  bord.add(plaats(new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.08), cpuMat), 0.55, 0.45, -0.1))
  const bewMat = mat(0x23282a, { roughness: 0.4, emissive: 0xa5d8e6, emissiveIntensity: 0 })
  bord.add(plaats(new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 0.08), bewMat), -1.35, -0.2, -0.1))
  const spMat = mat(0x2a2f2b, { roughness: 0.5, emissive: 0xa5d8e6, emissiveIntensity: 0 })
  const speaker = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 36), spMat)
  speaker.rotation.x = Math.PI / 2
  speaker.position.set(1.75, 0.95, -0.12)
  bord.add(speaker)
  bord.add(plaats(chip(0.6, 0.3, 0xbcd0d4), 0, 1.85, -0.1))
  bord.add(plaats(chip(0.5, 0.3, 0xffffff), -1.6, 1.5, -0.1))
  for (let i = 0; i < 6; i++) bord.add(plaats(chip(0.14, 0.08, 0x3d5a60), -0.4 + i * 0.22, -0.65, -0.1))
  return { cpuMat, bewMat, spMat }
}

type Materialen = Record<'pinMats' | 'ledMats' | 'knopMats', THREE.MeshStandardMaterial[]> & Record<'cpuMat' | 'bewMat' | 'spMat', THREE.MeshStandardMaterial>

function laatGloeien(m: Materialen, t: number) {
  const groep = kantel.value ? null : groepNu.value
  const gloed = 0.6 + 0.25 * Math.sin(t * 4)
  const sensor = groep === 'sensor' ? gloed : 0
  const pin = groep === 'pin' ? gloed : 0
  for (const los of m.knopMats) { los.emissive.setHex(0xa5d8e6); los.emissiveIntensity = sensor }
  for (const los of m.pinMats) { los.emissive.setHex(0xa5d8e6); los.emissiveIntensity = pin }
  m.cpuMat.emissiveIntensity = sensor
  m.bewMat.emissiveIntensity = kantel.value ? gloed : sensor
  m.spMat.emissiveIntensity = groep === 'actuator' ? gloed : 0
  const lamp = groep === 'actuator' ? 2.2 + Math.sin(t * 4) * 0.6 : 1.6
  m.ledMats.forEach((los, i) => { los.emissiveIntensity = HART[Math.floor(i / 5)][i % 5] === '1' ? lamp : 0 })
}

function zetLabels(q: THREE.Quaternion, camera: THREE.Camera) {
  const achterNaarVoren = new THREE.Vector3(0, 0, 1).applyQuaternion(q).z <= 0
  const groep = kantel.value ? null : groepNu.value
  labels.value = ONDERDELEN.map((o) => {
    const { x, y } = opDoek(new THREE.Vector3(...o.plek).applyQuaternion(q), camera, BREED.value, HOOG.value)
    return { x, y, zicht: o.groep === groep && o.achter === achterNaarVoren ? 1 : 0 }
  })
}

function kijktAchter(groep: Groep | null, sinds: number) {
  const inGroep = ONDERDELEN.filter((o) => o.groep === groep)
  const beurtAchter = Math.floor(sinds / 4) % 2 === 1
  return inGroep.some((o) => o.achter) && (beurtAchter || inGroep.every((o) => o.achter))
}

function volgKantelen(el3: HTMLCanvasElement) {
  const vingers = new Map<number, { x: number; y: number }>()
  let pinchAfstand = 0
  let sleept = false
  let vorige = { x: 0, y: 0 }
  const kijk = { kantel: new THREE.Euler(-Math.PI / 2, 0, 0), zoom: 1 }
  const afstand = () => { const [a, b] = [...vingers.values()]; return Math.hypot(a.x - b.x, a.y - b.y) }
  const onDown = (e: PointerEvent) => {
    if (!kantel.value) return
    vingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    el3.setPointerCapture(e.pointerId)
    if (vingers.size === 1) { sleept = true; vorige = { x: e.clientX, y: e.clientY } }
    else if (vingers.size === 2) { sleept = false; pinchAfstand = afstand() }
  }
  const knijp = () => {
    const d = afstand()
    if (pinchAfstand > 0 && d > 0) kijk.zoom = klem(kijk.zoom * (pinchAfstand / d), 0.6, 1.5)
    pinchAfstand = d
  }
  const sleep = (e: PointerEvent) => {
    const f = BREED.value / el3.getBoundingClientRect().width
    kijk.kantel.x = klem(kijk.kantel.x + (e.clientY - vorige.y) * f * 0.01, -Math.PI, 0)
    kijk.kantel.y = klem(kijk.kantel.y + (e.clientX - vorige.x) * f * 0.01, -1.2, 1.2)
    vorige = { x: e.clientX, y: e.clientY }
  }
  const onMove = (e: PointerEvent) => {
    if (!vingers.has(e.pointerId)) return
    vingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (vingers.size >= 2) knijp()
    else if (sleept) sleep(e)
  }
  const onUp = (e: PointerEvent) => {
    vingers.delete(e.pointerId)
    if (vingers.size === 1) { const [rest] = [...vingers.values()]; vorige = { ...rest }; sleept = true }
    else sleept = false
    pinchAfstand = 0
  }
  const onWiel = (e: WheelEvent) => { if (!kantel.value) return; e.preventDefault(); kijk.zoom = klem(kijk.zoom * (1 + Math.sign(e.deltaY) * 0.08), 0.6, 1.5) }
  el3.addEventListener('pointerdown', onDown)
  el3.addEventListener('pointermove', onMove)
  el3.addEventListener('pointerup', onUp)
  el3.addEventListener('pointercancel', onUp)
  el3.addEventListener('wheel', onWiel, { passive: false })
  const stop = () => {
    el3.removeEventListener('pointerdown', onDown)
    el3.removeEventListener('pointermove', onMove)
    el3.removeEventListener('pointerup', onUp)
    el3.removeEventListener('pointercancel', onUp)
    el3.removeEventListener('wheel', onWiel)
  }
  return { kijk, stop }
}

function zetLicht(scene: THREE.Scene) {
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3d5a60, 1.3))
  const zon = new THREE.DirectionalLight(0xffffff, 1.8)
  zon.position.set(3, 5, 8)
  scene.add(zon)
  const achterLicht = new THREE.DirectionalLight(0xffffff, 1.0)
  achterLicht.position.set(-3, 3, -8)
  scene.add(achterLicht)
}

useToneel(doek, ({ renderer, scene, stil, opruimen }) => {
  renderer.setSize(BREED.value, HOOG.value)

  const camera = new THREE.PerspectiveCamera(30, BREED.value / HOOG.value, 0.1, 100)
  camera.position.set(0, 0.6, 11)
  camera.lookAt(0, 0, 0)
  zetLicht(scene)

  const bord = new THREE.Group()
  scene.add(bord)
  bouwPrint(bord)
  const goud = mat(0xa5d8e6, { metalness: 0.85, roughness: 0.3 })
  const pinMats = bouwPinnen(bord, goud)
  const ledMats = bouwLampjes(bord)
  const knopMats = bouwKnoppen(bord)
  bouwLogo(bord, goud)
  const materialen = { pinMats, ledMats, knopMats, ...bouwAchterkant(bord) }
  const pijl = new THREE.ArrowHelper(new THREE.Vector3(0, -1, 0), new THREE.Vector3(3.6, 1.2, 0), 1.6, 0x3d5a60, 0.35, 0.22)
  pijl.visible = false
  scene.add(pijl)
  const pasMaatAan = () => {
    BREED.value = maatBreed(); HOOG.value = maatHoog()
    renderer.setSize(BREED.value, HOOG.value)
    camera.aspect = BREED.value / HOOG.value
    camera.updateProjectionMatrix()
  }
  opruimen.push(watch(stageBreedte, pasMaatAan))
  const { kijk, stop } = volgKantelen(renderer.domElement)
  opruimen.push(stop)

  const q = new THREE.Quaternion()
  const qDoel = new THREE.Quaternion()
  const g = new THREE.Vector3()
  const camDoel = new THREE.Vector3()
  const start = klok()
  let vorigeGroep: Groep | null = null
  let groepStart = 0
  const teken = () => {
    const t = (klok() - start) / 1000
    const groep = groepNu.value
    if (groep !== vorigeGroep) { vorigeGroep = groep; groepStart = t }
    const draai = kijktAchter(groep, t - groepStart) ? Math.PI * 0.78 : 0
    qDoel.setFromEuler(kantel.value ? kijk.kantel : new THREE.Euler(-0.18, draai, 0))
    q.slerp(qDoel, stil ? 1 : 0.12)
    bord.quaternion.copy(q)
    pijl.visible = kantel.value
    g.set(0, -1, 0).applyQuaternion(q.clone().invert())
    meet.value = { x: Math.round(g.x * 1024), y: Math.round(g.y * 1024), z: Math.round(g.z * 1024) }
    if (kantel.value) camDoel.set(0, 7.5, 7.5).multiplyScalar(kijk.zoom)
    else camDoel.set(0, 0.6, 11)
    camera.position.lerp(camDoel, stil ? 1 : 0.08)
    camera.lookAt(0, 0, 0)
    laatGloeien(materialen, t)
    zetLabels(q, camera)
    renderer.render(scene, camera)
  }
  opruimen.push(() => {
    pijl.dispose()
  })
  return teken
})
</script>

<template>
  <div class="mb3" :style="{ '--mb3-b': BREED + 'px', '--mb3-h': HOOG + 'px' }">
    <div ref="doek" class="mb3-doek" :class="{ 'is-kantel': kantel }">
      <span v-for="(o, i) in ONDERDELEN" :key="o.naam" class="mb3-label" :style="{ left: `${labels[i].x}px`, top: `${labels[i].y}px`, opacity: labels[i].zicht }">{{ o.naam }}</span>
      <div v-if="kantel" class="mb3-meting" aria-live="polite">
        <div v-for="k in (['x', 'y', 'z'] as const)" :key="k" class="mb3-as">
          <code>get_{{ k }}()</code>
          <b>{{ meet[k] }}</b>
          <span class="mb3-balk"><i :style="{ left: `${50 + Math.max(-50, Math.min(50, meet[k] / 1024 * 50))}%` }" /></span>
        </div>
        <p>zwaartekracht ↓</p>
      </div>
    </div>
    <div class="mb3-onder">
      <button class="les-knop" :class="{ 'is-stil': !kantel }" @click.stop="kantel = !kantel">{{ kantel ? 'Terug naar het verhaal' : 'Kantel zelf' }}</button>
      <p class="mb3-tekst">{{ tekst }}</p>
    </div>
  </div>
</template>

<style>
.mb3 { width: var(--mb3-b, 880px); margin-top: 4px; }
.mb3-doek { position: relative; width: var(--mb3-b, 880px); height: var(--mb3-h, 380px); border-radius: var(--r-sm); overflow: hidden; background: radial-gradient(ellipse at 50% 40%, #ffffff 0%, var(--c-cream) 65%, #d8e7ea 100%); }
.mb3-doek canvas { display: block; touch-action: pan-y; }
.mb3-doek.is-kantel canvas { cursor: grab; touch-action: none; }
.mb3-doek[data-geen-webgl]::after { content: 'Je browser kan dit 3D-beeld niet tonen.'; position: absolute; inset: 0; display: grid; place-items: center; font-size: 22px; color: var(--c-moss); }
.mb3-label { position: absolute; transform: translate(-50%, -140%); background: var(--c-forest); color: var(--c-cream); font-size: 16px; font-weight: 700; padding: 2px 10px; border-radius: 999px; pointer-events: none; transition: opacity 0.25s ease; white-space: nowrap; }
.mb3-meting { position: absolute; left: 18px; top: 18px; background: color-mix(in srgb, var(--c-cream) 92%, transparent); border-radius: var(--r-sm); padding: 10px 14px; display: flex; flex-direction: column; gap: 6px; min-width: 230px; box-shadow: 0 0 0 2px var(--c-sage); }
.mb3-as { display: grid; grid-template-columns: 82px 60px 1fr; align-items: center; gap: 8px; }
.mb3-as code { font-family: var(--f-mono); font-size: 16px; }
.mb3-as b { font-family: var(--f-mono); font-size: 18px; text-align: right; }
.mb3-balk { position: relative; height: 10px; border-radius: 5px; background: var(--c-sage); }
.mb3-balk i { position: absolute; top: -3px; width: 4px; height: 16px; margin-left: -2px; background: var(--c-forest); border-radius: 2px; }
.mb3-meting p { margin: 0; font-size: 15px; color: var(--c-moss); }
.mb3-onder { display: flex; gap: 18px; align-items: center; margin-top: 12px; }
.slidev-layout p.mb3-tekst { margin: 0; font-size: 21px; line-height: 1.35; }
@container dia (max-width: 700px) {
  .mb3-onder { flex-direction: column; align-items: flex-start; gap: 10px; }
  .slidev-layout p.mb3-tekst { font-size: 20px; }
  .mb3-meting { left: 8px; top: 8px; padding: 8px 10px; min-width: 0; }
  .mb3-as { grid-template-columns: 76px 52px 1fr; gap: 6px; }
  .mb3-meting p { font-size: 16px; }
  .mb3-label { font-size: 16px; padding: 2px 8px; }
}
</style>
