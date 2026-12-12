<script setup lang="ts">
/**
 * Waarom XOR een tweede laag nodig heeft, in 3D. De vier invoeren liggen op de grond (x1, x2).
 * Eén neuron trekt één rechte scheiding: hoe je hem ook draait, hoogstens 3 van de 4 goed.
 * Het verborgen neuron EN (w = [1, 1], b = −1, zoals in NetwerkSpoor xor) geeft elk punt een
 * derde getal h; alleen (1, 1) gaat omhoog. Nu scheidt één plat vlak de punten wel:
 * uitvoer 1 als x1 + x2 − 2·h − 0,5 > 0.
 *
 * Klikken (zet `clicks: 3` op de slide):
 *  0  de vier punten op de grond
 *  1  een rechte scheiding draait rond: nooit 4 van de 4
 *  2  het verborgen neuron EN tilt (1, 1) op
 *  3  het vlak x1 + x2 − 2·h − 0,5 = 0 scheidt alle vier goed
 * Met de schuifjes zet je zelf de gewichten en de bias; de tabel telt hoeveel er goed zijn.
 */
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch, inject, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
// Speed of the explorer on /vis/ pages (always 1 in the deck); `klok()` is time in ms at that speed.
const tempo = inject<Ref<number>>(Symbol.for('vis-snelheid'), ref(1))
let klokTijd = 0
let klokVorige = performance.now()
const klok = () => { const nu = performance.now(); klokTijd += (nu - klokVorige) * tempo.value; klokVorige = nu; return klokTijd }

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const PUNTEN: [number, number][] = [[0, 0], [0, 1], [1, 0], [1, 1]]
const doelVan = ([a, b]: [number, number]) => (a + b === 1 ? 1 : 0)
const en = ([a, b]: [number, number]) => (a + b - 1 > 0 ? 1 : 0)

interface Gewichten { w1: number; w2: number; wh: number; b: number }
const LIJNEN: Gewichten[] = [
  { w1: 1, w2: 1, wh: 0, b: -0.5 },
  { w1: 1, w2: -1, wh: 0, b: -0.5 },
  { w1: -1, w2: -1, wh: 0, b: 1.5 },
  { w1: -1, w2: 1, wh: 0, b: -0.5 },
]
const VLAK: Gewichten = { w1: 1, w2: 1, wh: -2, b: -0.5 }
const VERHAAL = [
  'XOR is 1 als precies één van de twee invoeren 1 is (geel). Kun je één rechte lijn trekken met de gele punten aan de ene kant en de donkere aan de andere?',
  'Eén neuron trekt één rechte lijn: aan de ene kant 1, aan de andere kant 0. Hoe je hem ook draait, hoogstens 3 van de 4 punten zijn goed.',
  'Het verborgen neuron EN geeft elk punt een derde getal h. Alleen bij (1, 1) is EN gelijk aan 1, dus dat punt gaat omhoog.',
  'Nu kan één plat vlak ze scheiden: uitvoer 1 als x1 + x2 − 2·h − 0,5 groter is dan 0. Alle vier goed.',
]

const g = reactive<Gewichten>({ ...LIJNEN[0] })
const eigen = ref(false)
const metH = ref(false)
watch(stap, (s) => {
  eigen.value = false
  metH.value = s >= 2
  Object.assign(g, s === 3 ? VLAK : LIJNEN[0])
}, { immediate: true })
const zelf = () => { eigen.value = true }

const hVan = (p: [number, number]) => (metH.value ? en(p) : 0)
const rijen = computed(() => PUNTEN.map((p) => {
  const h = hVan(p)
  const som = g.w1 * p[0] + g.w2 * p[1] + g.wh * h + g.b
  const uit = som > 0 ? 1 : 0
  return { p, h, som, uit, doel: doelVan(p), goed: uit === doelVan(p) }
}))
const goed = computed(() => rijen.value.filter((r) => r.goed).length)
const nl = (v: number) => (Math.round(v * 100) / 100).toString().replace('.', ',').replace('-', '−')
const tekst = computed(() => eigen.value
  ? (goed.value === 4 ? 'Alle vier goed: jouw vlak scheidt XOR.' : `${goed.value} van de 4 goed. ${metH.value ? 'Draai aan de gewichten tot het vlak de gele punten afscheidt.' : 'Zonder h lukt 4 van de 4 niet. Zet h aan.'}`)
  : VERHAAL[stap.value])

// Op een smal scherm (alleen op /vis/) krijgt het 3D-beeld de breedte van de kolom; in de les blijft het 520 x 400.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const BREED = computed(() => (breedte.value < 700 ? Math.min(520, Math.max(260, breedte.value - 24)) : 520))
const HOOG = computed(() => (breedte.value < 700 ? Math.round(BREED.value * 0.78) : 400))
const doek = ref<HTMLDivElement>()
const S = 2.6
const wereld = (x1: number, h: number, x2: number, v = new THREE.Vector3()) => v.set((x1 - 0.5) * S, (h - 0.5) * S, -(x2 - 0.5) * S)
const puntLabels = ref(PUNTEN.map(() => ({ x: 0, y: 0 })))
const ASSEN = [
  { t: 'x1', p: [1.5, 0, 0.12] as const },
  { t: 'x2', p: [-0.15, 0, 1.5] as const },
  { t: 'h = EN', p: [-0.08, 1.4, -0.08] as const },
]
const asLabels = ref(ASSEN.map(() => ({ x: 0, y: 0 })))

let renderer: THREE.WebGLRenderer | undefined
let controls: OrbitControls | undefined
let frame = 0
let io: IntersectionObserver | undefined
let zichtbaar = true
const opruimen: (() => void)[] = []

onMounted(() => {
  const el = doek.value
  if (!el) return
  const stil = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { el.dataset.geenWebgl = '1'; return }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(BREED.value, HOOG.value)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.localClippingEnabled = true
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, BREED.value / HOOG.value, 0.1, 100)
  camera.position.set(3.6, 3.9, 7.6)
  watch([BREED, HOOG], () => {
    renderer?.setSize(BREED.value, HOOG.value)
    camera.aspect = BREED.value / HOOG.value
    camera.updateProjectionMatrix()
  })
  controls = new OrbitControls(camera, renderer.domElement)
  controls.target.set(0.15, -0.25, 0)
  controls.enableDamping = !stil
  controls.enablePan = false
  controls.minDistance = 4
  controls.maxDistance = 16
  controls.update()
  scene.add(new THREE.HemisphereLight(0xfffdf6, 0x8a7f66, 1.5))
  const zon = new THREE.DirectionalLight(0xffffff, 1.4)
  zon.position.set(3, 6, 4)
  scene.add(zon)

  // Floor square (h = 0) with a light grid, and the outline of the unit cube.
  const vloer = new THREE.Mesh(new THREE.PlaneGeometry(S * 1.5, S * 1.5), new THREE.MeshStandardMaterial({ color: 0xebe3cf, roughness: 1, side: THREE.DoubleSide }))
  vloer.rotation.x = -Math.PI / 2
  vloer.position.y = -0.5 * S - 0.2
  scene.add(vloer)
  const raster = new THREE.GridHelper(S * 1.5, 6, 0x9a9178, 0xc9c0a8)
  raster.position.y = -0.5 * S - 0.198
  scene.add(raster)
  const kubus = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(S, S, S)), new THREE.LineDashedMaterial({ color: 0x1b1f1c, dashSize: 0.08, gapSize: 0.07, transparent: true, opacity: 0.35 }))
  kubus.computeLineDistances()
  scene.add(kubus)
  const nul = wereld(0, 0, 0)
  const pijlen = [wereld(1.35, 0, 0), wereld(0, 0, 1.35), wereld(0, 1.3, 0)].map((eind, i) => {
    const d = eind.clone().sub(nul)
    const p = new THREE.ArrowHelper(d.clone().normalize(), nul, d.length(), i === 2 ? 0x3f6a4b : 0x1b1f1c, 0.16, 0.1)
    scene.add(p)
    return p
  })
  const hAs = pijlen[2]

  // The four points: yellow = XOR 1, dark = XOR 0. A red ring when the neuron gets it wrong.
  const bollen = PUNTEN.map((p) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.17, 32, 20), new THREE.MeshStandardMaterial({ color: doelVan(p) ? 0xf2b705 : 0x1b1f1c, roughness: 0.4 }))
    const fout = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.035, 10, 40), new THREE.MeshBasicMaterial({ color: 0xd62828 }))
    const stok = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineDashedMaterial({ color: 0x3f6a4b, dashSize: 0.07, gapSize: 0.05 }))
    scene.add(m, fout, stok)
    return { m, fout, stok, h: 0 }
  })

  // The separating plane w1·x1 + w2·x2 + wh·h + b = 0, clipped to the cube.
  const h2 = S / 2 + 0.001
  const klem = [
    new THREE.Plane(new THREE.Vector3(1, 0, 0), h2), new THREE.Plane(new THREE.Vector3(-1, 0, 0), h2),
    new THREE.Plane(new THREE.Vector3(0, 1, 0), h2 + 0.0), new THREE.Plane(new THREE.Vector3(0, -1, 0), h2),
    new THREE.Plane(new THREE.Vector3(0, 0, 1), h2), new THREE.Plane(new THREE.Vector3(0, 0, -1), h2),
  ]
  const vlakMat = new THREE.MeshStandardMaterial({ color: 0x3f6a4b, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false, clippingPlanes: klem, roughness: 0.6 })
  const vlak = new THREE.Mesh(new THREE.PlaneGeometry(S * 4, S * 4), vlakMat)
  scene.add(vlak)
  const randMat = new THREE.LineBasicMaterial({ color: 0x1e3a2b, clippingPlanes: klem })
  const vlakRand = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(S * 4, S * 4, 16, 16)), randMat)
  vlak.add(vlakRand)

  // Weights in world terms: world = ((x1 − .5)S, (h − .5)S, −(x2 − .5)S).
  const nu = { ...g }
  const n = new THREE.Vector3()
  const q = new THREE.Quaternion()
  const z = new THREE.Vector3(0, 0, 1)
  const v = new THREE.Vector3()
  let t0 = klok()
  watch(stap, () => { t0 = klok() })

  const loop = () => {
    frame = requestAnimationFrame(loop)
    if (!zichtbaar) return
    controls!.update()
    // Step 1: the straight separation turns between four tries.
    if (!eigen.value && stap.value === 1 && !stil) {
      const t = (klok() - t0) / 1600
      const i = Math.floor(t) % LIJNEN.length
      const f = Math.min(1, (t % 1) * 2.2)
      const a = LIJNEN[i]
      const b = LIJNEN[(i + 1) % LIJNEN.length]
      const e = f < 0.55 ? 0 : (f - 0.55) / 0.45
      g.w1 = a.w1 + (b.w1 - a.w1) * e; g.w2 = a.w2 + (b.w2 - a.w2) * e; g.b = a.b + (b.b - a.b) * e; g.wh = 0
    }
    const k = stil ? 1 : 0.15
    nu.w1 += (g.w1 - nu.w1) * k; nu.w2 += (g.w2 - nu.w2) * k; nu.wh += (g.wh - nu.wh) * k; nu.b += (g.b - nu.b) * k
    // Plane: w1·x1 + w2·x2 + wh·h + b = 0 → normal in world (w1, wh, −w2) / S, through a point on it.
    n.set(nu.w1, nu.wh, -nu.w2)
    const len = n.length()
    if (len < 1e-3) vlak.visible = false
    else {
      vlak.visible = stap.value >= 1 || eigen.value
      n.divideScalar(len)
      // Signed value at the cube centre (x1 = x2 = h = 0,5), turned into a world distance.
      const midden = nu.w1 * 0.5 + nu.w2 * 0.5 + nu.wh * 0.5 + nu.b
      const d = (-midden / len) * S
      vlak.position.copy(n).multiplyScalar(d)
      q.setFromUnitVectors(z, n)
      vlak.quaternion.copy(q)
    }
    bollen.forEach((b, i) => {
      const doelH = hVan(PUNTEN[i])
      b.h += (doelH - b.h) * (stil ? 1 : 0.08)
      wereld(PUNTEN[i][0], b.h, PUNTEN[i][1], b.m.position)
      b.fout.position.copy(b.m.position)
      b.fout.quaternion.copy(camera.quaternion)
      b.fout.visible = (stap.value >= 1 || eigen.value) && !rijen.value[i].goed
      const at = b.stok.geometry.getAttribute('position') as THREE.BufferAttribute
      wereld(PUNTEN[i][0], 0, PUNTEN[i][1], v)
      at.setXYZ(0, v.x, v.y, v.z)
      at.setXYZ(1, b.m.position.x, b.m.position.y, b.m.position.z)
      at.needsUpdate = true
      b.stok.computeLineDistances()
      b.stok.visible = b.h > 0.02
      v.copy(b.m.position).project(camera)
      puntLabels.value[i] = { x: (v.x * 0.5 + 0.5) * BREED.value, y: (-v.y * 0.5 + 0.5) * HOOG.value }
    })
    hAs.visible = metH.value
    ASSEN.forEach((a, i) => {
      wereld(a.p[0], a.p[1], a.p[2], v).project(camera)
      asLabels.value[i] = { x: (v.x * 0.5 + 0.5) * BREED.value, y: (-v.y * 0.5 + 0.5) * HOOG.value }
    })
    renderer!.render(scene, camera)
  }
  loop()
  io = new IntersectionObserver(([e]) => { zichtbaar = e.isIntersecting })
  io.observe(el)
  opruimen.push(() => {
    pijlen.forEach((p) => p.dispose())
    scene.traverse((o) => {
      const m = o as THREE.Mesh
      m.geometry?.dispose?.()
      const ms = Array.isArray(m.material) ? m.material : m.material ? [m.material] : []
      ms.forEach((x) => x.dispose())
    })
  })
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  io?.disconnect()
  opruimen.forEach((f) => f())
  controls?.dispose()
  renderer?.dispose()
  renderer?.domElement.remove()
})
</script>

<template>
  <div class="x3">
    <div ref="doek" class="x3-doek" :style="{ width: `${BREED}px`, height: `${HOOG}px` }">
      <span v-for="(p, i) in PUNTEN" :key="i" class="x3-punt" :style="{ left: `${puntLabels[i].x}px`, top: `${puntLabels[i].y}px` }">({{ p[0] }}, {{ p[1] }})</span>
      <span v-for="(a, i) in ASSEN" v-show="i < 2 || metH" :key="a.t" class="x3-as" :style="{ left: `${asLabels[i].x}px`, top: `${asLabels[i].y}px` }">{{ a.t }}</span>
      <p class="x3-hulp">Sleep om te draaien.</p>
    </div>
    <div class="x3-paneel">
      <table class="x3-tabel">
        <thead><tr><th>x1</th><th>x2</th><th>h</th><th>som</th><th>uit</th><th>XOR</th><th /></tr></thead>
        <tbody>
          <tr v-for="(r, i) in rijen" :key="i" :class="{ 'is-fout': !r.goed && (stap >= 1 || eigen) }">
            <td>{{ r.p[0] }}</td><td>{{ r.p[1] }}</td><td>{{ metH ? r.h : '–' }}</td><td>{{ nl(r.som) }}</td><td>{{ r.uit }}</td><td>{{ r.doel }}</td>
            <td>{{ stap >= 1 || eigen ? (r.goed ? '✓' : '✗') : '' }}</td>
          </tr>
        </tbody>
      </table>
      <p class="x3-goed"><b>{{ goed }}</b> van de 4 goed</p>
      <div class="x3-schuiven">
        <label v-for="k in (['w1', 'w2', 'wh', 'b'] as const)" v-show="k !== 'wh' || metH" :key="k">
          <span>{{ k === 'wh' ? 'w bij h' : k }}</span>
          <input v-model.number="g[k]" type="range" min="-3" max="3" step="0.5" @input="zelf" @click.stop @keydown.stop>
          <output>{{ nl(g[k]) }}</output>
        </label>
        <label class="x3-vink"><input v-model="metH" type="checkbox" @change="zelf" @click.stop @keydown.stop> derde getal h = EN(x1, x2)</label>
      </div>
      <p class="x3-tekst">{{ tekst }}</p>
    </div>
  </div>
</template>

<style>
.x3 { display: grid; grid-template-columns: 520px 1fr; gap: 22px; width: 882px; margin-top: 4px; align-items: start; }
.x3-doek { position: relative; width: 520px; height: 400px; border-radius: var(--r-sm); overflow: hidden; background: radial-gradient(ellipse at 50% 35%, #fffdf6 0%, var(--c-cream) 70%, #ebe3cf 100%); }
.x3-doek canvas { display: block; cursor: grab; touch-action: none; }
.x3-doek canvas:active { cursor: grabbing; }
.x3-doek[data-geen-webgl]::after { content: 'Je browser kan dit 3D-beeld niet tonen.'; position: absolute; inset: 0; display: grid; place-items: center; font-size: 20px; color: var(--c-moss); }
.x3-punt { position: absolute; transform: translate(-50%, -170%); font-family: var(--f-mono); font-size: 14px; font-weight: 700; color: var(--c-ink); background: rgb(255 253 246 / 0.85); padding: 0 5px; border-radius: 6px; pointer-events: none; white-space: nowrap; }
.x3-as { position: absolute; transform: translate(-50%, -50%); font-size: 17px; font-weight: 900; font-style: italic; color: var(--c-ink); pointer-events: none; white-space: nowrap; }
.x3-hulp { position: absolute; left: 10px; bottom: 6px; margin: 0; font-size: 14px; color: var(--c-moss); pointer-events: none; }
.x3-paneel { display: flex; flex-direction: column; gap: 8px; }
.x3-tabel { border-collapse: collapse; font-size: 16px; width: 100%; }
.x3-tabel th, .x3-tabel td { padding: 2px 6px; text-align: center; border-bottom: 1px solid rgb(27 31 28 / 0.15); }
.x3-tabel td { font-family: var(--f-mono); }
.x3-tabel tr.is-fout td { color: #d62828; font-weight: 700; }
.slidev-layout p.x3-goed { margin: 0; font-size: 18px; }
.x3-schuiven { display: flex; flex-direction: column; gap: 2px; }
.x3-schuiven label { display: grid; grid-template-columns: 70px 1fr 40px; align-items: center; gap: 8px; font-size: 16px; }
.x3-schuiven label span { font-weight: 700; }
.x3-schuiven input[type=range] { width: 100%; accent-color: var(--c-moss); }
.x3-schuiven output { font-family: var(--f-mono); text-align: right; }
.x3-schuiven .x3-vink { display: flex; gap: 6px; font-size: 15px; }
.slidev-layout p.x3-tekst { margin: 0; font-size: 17px; line-height: 1.35; }
@container dia (max-width: 700px) {
  .x3 { grid-template-columns: 1fr; width: 100%; gap: 12px; }
  .x3-punt { font-size: 16px; }
  .x3-hulp { font-size: 16px; }
  .x3-schuiven input[type=range] { height: 34px; margin: 0; }
  .x3-schuiven .x3-vink { font-size: 16px; align-items: center; gap: 10px; }
  .x3-schuiven .x3-vink input { width: 34px; height: 34px; margin: 0; }
  .slidev-layout p.x3-tekst { font-size: 20px; }
}
</style>
