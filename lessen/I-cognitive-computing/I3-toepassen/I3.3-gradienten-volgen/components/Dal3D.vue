<script setup lang="ts">
/**
 * Het foutlandschap van de lijn cijfer = a · uren + b in 3D. Elke plek op de grond is een keuze
 * voor a en b, de hoogte is de fout (dezelfde acht leerlingen als in AfdalenSpoor). De bol daalt
 * met gradiëntdaling: helling meten in de richting van a en van b, en een stapje omlaag.
 *
 * Klikken (zet `clicks: 3` op de slide):
 *  0  het landschap, de bol op a = 0 en b = 2,7 (fout 103,52, net als in de les)
 *  1  b vast op 2,7: de gele kromme uit de les; de bol rolt naar a ≈ 0,70
 *  2  a en b allebei, vanaf a = 0,1 en b = 0: snel het dal in, dan langzaam over de bodem
 *  3  stapgrootte 0,005: de bol springt over het dal heen en komt steeds hoger
 * Daarna kun je zelf de bol neerzetten (klik op het landschap), de stapgrootte kiezen en laten rollen.
 */
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch, inject, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
// Speed of the explorer on /vis/ pages (always 1 in the deck).
const tempo = inject<Ref<number>>(Symbol.for('vis-snelheid'), ref(1))

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const UREN = [1, 2, 3, 4, 5, 6, 7, 8]
const CIJFERS = [3.5, 4.5, 4.0, 6.0, 6.5, 6.0, 8.0, 8.5]
const fout = (a: number, b: number) => UREN.reduce((s, x, i) => s + (a * x + b - CIJFERS[i]) ** 2, 0)
const helling = (a: number, b: number) => {
  let da = 0
  let db = 0
  UREN.forEach((x, i) => { const r = a * x + b - CIJFERS[i]; da += 2 * r * x; db += 2 * r })
  return [da, db]
}
// The lowest point (least squares): a ≈ 0,70, b ≈ 2,71, fout ≈ 2,15.
const MIN_A = 29.5 / 42
const MIN_B = (47 - 36 * MIN_A) / 8

const A0 = -0.25, A1 = 1.75, B0 = -1.5, B1 = 6.5
const binnen = (a: number, b: number) => a >= A0 && a <= A1 && b >= B0 && b <= B1

function pad(start: [number, number], mu: number, n: number, vast: boolean) {
  const p: [number, number][] = [start]
  let [a, b] = start
  for (let k = 0; k < n; k++) {
    const [da, db] = helling(a, b)
    a -= mu * da
    if (!vast) b -= mu * db
    p.push([a, b])
    if (!binnen(a, b)) break
  }
  return p
}

interface Rol { start: [number, number]; mu: number; n: number; vast: boolean; sec: number; tekst: string }
const VERHAAL: Rol[] = [
  { start: [0, 2.7], mu: 0, n: 0, vast: true, sec: 1, tekst: 'Elke plek op de grond is een keuze voor a en b. De hoogte is de fout van die lijn: hoe lager, hoe beter de lijn past.' },
  { start: [0, 2.7], mu: 0.002, n: 40, vast: true, sec: 2.5, tekst: 'b staat vast op 2,7: alleen a verandert, en dat is de gele kromme (een snee door het landschap). De bol rolt omlaag tot a ≈ 0,70.' },
  { start: [0.1, 0], mu: 0.002, n: 800, vast: false, sec: 6, tekst: 'Nu draaien a en b allebei, vanaf a = 0,1 en b = 0. De bol valt snel het dal in en kruipt dan langzaam over de bodem naar het laagste punt.' },
  { start: [0, 2.7], mu: 0.005, n: 30, vast: false, sec: 4, tekst: 'Stapgrootte 0,005 is te groot: de bol springt over het dal heen en komt bij elke stap hoger uit, tot buiten beeld.' },
]

const STAPGROOTTES = [0.0005, 0.002, 0.004, 0.005]
const eigen = reactive({ actief: false, mu: 0.002, vast: false, start: [0, 2.7] as [number, number] })
const route = ref<[number, number][]>([[0, 2.7]])
const plekNu = ref(0) // index in route (may be fractional while rolling)
let snelheid = 1

function rol(p: [number, number][], sec: number) {
  route.value = p
  plekNu.value = 0
  snelheid = Math.max(0.05, (p.length - 1) / (sec * 60))
}
watch(stap, (s) => {
  eigen.actief = false
  const v = VERHAAL[s]
  rol(pad(v.start, v.mu, v.n, v.vast), v.sec)
}, { immediate: true })

function laatRollen() {
  eigen.actief = true
  rol(pad(eigen.start, eigen.mu, 2000, eigen.vast), eigen.mu <= 0.0005 ? 8 : 6)
}

const k = computed(() => Math.floor(plekNu.value))
const nu = computed(() => route.value[Math.min(k.value, route.value.length - 1)])
const nl = (v: number, d = 2) => v.toFixed(d).replace('.', ',').replace('-', '−')
const foutNu = computed(() => fout(nu.value[0], nu.value[1]))
const buiten = computed(() => !binnen(nu.value[0], nu.value[1]))
const tekst = computed(() => eigen.actief
  ? `Stapgrootte ${nl(eigen.mu, 4).replace(/0+$/, '')}${eigen.vast ? ', b vast' : ''}. Kijk hoe de bol de bodem zoekt.`
  : VERHAAL[stap.value].tekst)
const toonSnee = computed(() => !eigen.actief && stap.value === 1)
const toonMin = computed(() => eigen.actief || stap.value >= 2)

// The small data plot: the eight pupils and the current line.
const PW = 300, PH = 190, PL = 30, PB = 26, PT = 8, PR = 8
const dx = (x: number) => PL + (x / 9) * (PW - PL - PR)
const dy = (y: number) => PH - PB - (y / 10) * (PH - PT - PB)
const lijn = computed(() => {
  const [a, b] = nu.value
  return { x1: dx(0), y1: dy(b), x2: dx(9), y2: dy(a * 9 + b) }
})

// 3D world: a along x, b along z (into the screen), fout upwards (cut off at 400).
const W = 8, D = 6.4, H = 3.2, FMAX = 400
const wx = (a: number) => ((a - A0) / (A1 - A0) - 0.5) * W
const wz = (b: number) => -((b - B0) / (B1 - B0) - 0.5) * D
const wy = (f: number) => (Math.min(f, FMAX) / FMAX) * H
const ax = (x: number) => (x / W + 0.5) * (A1 - A0) + A0
const bz = (z: number) => (-z / D + 0.5) * (B1 - B0) + B0

// Op een smal scherm (alleen op /vis/) krijgt het 3D-beeld de breedte van de kolom; in de les blijft het 560 x 400.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const BREED = computed(() => (breedte.value < 700 ? Math.min(560, Math.max(260, breedte.value - 24)) : 560))
const HOOG = computed(() => (breedte.value < 700 ? Math.round(BREED.value * 0.714) : 400))
const doek = ref<HTMLDivElement>()
const ASLABELS = [
  ...[0, 0.5, 1, 1.5].map((a) => ({ t: nl(a, a % 1 ? 1 : 0), p: [wx(a), 0, D / 2 + 0.35] as const })),
  ...[0, 2, 4, 6].map((b) => ({ t: String(b), p: [W / 2 + 0.35, 0, wz(b)] as const })),
  { t: 'a', p: [0, 0, D / 2 + 0.95] as const, kop: true },
  { t: 'b', p: [W / 2 + 0.95, 0, 0] as const, kop: true },
  { t: 'fout', p: [-W / 2, H + 0.45, -D / 2] as const, kop: true },
]
const labels = ref(ASLABELS.map(() => ({ x: 0, y: 0 })))
const minLabel = ref({ x: 0, y: 0 })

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
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, BREED.value / HOOG.value, 0.1, 100)
  camera.position.set(6.6, 9.4, 12.2)
  watch([BREED, HOOG], () => {
    renderer?.setSize(BREED.value, HOOG.value)
    camera.aspect = BREED.value / HOOG.value
    camera.updateProjectionMatrix()
  })
  controls = new OrbitControls(camera, renderer.domElement)
  controls.target.set(0, 0.4, 0.3)
  controls.enableDamping = !stil
  controls.enablePan = false
  controls.minDistance = 6
  controls.maxDistance = 22
  controls.maxPolarAngle = Math.PI * 0.49
  controls.update()

  scene.add(new THREE.HemisphereLight(0xfffdf6, 0x8a7f66, 1.6))
  const zon = new THREE.DirectionalLight(0xffffff, 1.6)
  zon.position.set(4, 9, 6)
  scene.add(zon)

  // The surface, coloured from deep green (low error) to sunflower and cream (high).
  const N = 140
  const geo = new THREE.PlaneGeometry(W, D, N, N)
  geo.rotateX(-Math.PI / 2)
  const pos = geo.getAttribute('position') as THREE.BufferAttribute
  const kleuren = new Float32Array(pos.count * 3)
  const laag = new THREE.Color(0x1f1d52)
  const mid = new THREE.Color(0x6f9a6a)
  const hoog = new THREE.Color(0xf2b705)
  const top = new THREE.Color(0xfbf7ec)
  const c = new THREE.Color()
  for (let i = 0; i < pos.count; i++) {
    const f = fout(ax(pos.getX(i)), bz(pos.getZ(i)))
    pos.setY(i, wy(f))
    const t = Math.min(f, FMAX) / FMAX
    const s = Math.sqrt(t)
    if (f >= FMAX) c.copy(top)
    else if (s < 0.4) c.copy(laag).lerp(mid, s / 0.4)
    else c.copy(mid).lerp(hoog, (s - 0.4) / 0.6)
    kleuren.set([c.r, c.g, c.b], i * 3)
  }
  geo.setAttribute('color', new THREE.BufferAttribute(kleuren, 3))
  geo.computeVertexNormals()
  const land = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide }))
  scene.add(land)

  // Grid lines that follow the surface, so you can read a and b off it.
  const rasterMat = new THREE.LineBasicMaterial({ color: 0x1f1d52, transparent: true, opacity: 0.22 })
  const lijnOver = (punten: [number, number][], mat: THREE.Material, extra = 0.012) => {
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(punten.map(([a, b]) => new THREE.Vector3(wx(a), wy(fout(a, b)) + extra, wz(b)))), mat)
    scene.add(l)
    return l
  }
  for (let a = 0; a <= 1.5 + 1e-9; a += 0.25) lijnOver(Array.from({ length: 81 }, (_, i) => [a, B0 + (i / 80) * (B1 - B0)]), rasterMat)
  for (let b = -1; b <= 6 + 1e-9; b += 1) lijnOver(Array.from({ length: 81 }, (_, i) => [A0 + (i / 80) * (A1 - A0), b]), rasterMat)
  // Floor frame and the vertical axis.
  const vloer = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(W, 0.001, D)), new THREE.LineBasicMaterial({ color: 0x1f1d52, transparent: true, opacity: 0.35 }))
  scene.add(vloer)
  const foutAs = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-W / 2, 0, -D / 2), H + 0.3, 0x1f1d52, 0.2, 0.12)
  scene.add(foutAs)

  // The slice b = 2,7: the curve from the lesson.
  const sneeMat = new THREE.LineBasicMaterial({ color: 0xf2b705 })
  const snee = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 81 }, (_, i) => {
      const a = A0 + (i / 80) * (A1 - A0)
      return new THREE.Vector3(wx(a), wy(fout(a, 2.7)) + 0.03, wz(2.7))
    })), 160, 0.035, 8, false),
    new THREE.MeshBasicMaterial({ color: 0xf2b705 }),
  )
  scene.add(snee)
  sneeMat.dispose()

  // The lowest point.
  const minPlek = new THREE.Vector3(wx(MIN_A), wy(fout(MIN_A, MIN_B)), wz(MIN_B))
  const vlag = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.24, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }))
  vlag.rotation.x = -Math.PI / 2
  vlag.position.copy(minPlek).add(new THREE.Vector3(0, 0.03, 0))
  scene.add(vlag)

  // The ball and its trail.
  const bol = new THREE.Mesh(new THREE.SphereGeometry(0.17, 32, 20), new THREE.MeshStandardMaterial({ color: 0xd62828, roughness: 0.35, metalness: 0.1, emissive: 0x5a0d0d }))
  scene.add(bol)
  const MAXP = 2100
  const spoorGeo = new THREE.BufferGeometry()
  spoorGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAXP * 3), 3))
  const spoor = new THREE.Line(spoorGeo, new THREE.LineBasicMaterial({ color: 0x1f1d52 }))
  scene.add(spoor)
  const stippen = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshBasicMaterial({ color: 0x1f1d52 }), 60)
  scene.add(stippen)
  let getekend: [number, number][] | null = null
  const zetSpoor = (p: [number, number][]) => {
    const at = spoorGeo.getAttribute('position') as THREE.BufferAttribute
    p.slice(0, MAXP).forEach(([a, b], i) => at.setXYZ(i, wx(Math.max(A0, Math.min(A1, a))), wy(fout(a, b)) + 0.05, wz(Math.max(B0, Math.min(B1, b)))))
    at.needsUpdate = true
    getekend = p
  }
  const m4 = new THREE.Matrix4()

  // Click (without dragging) on the surface to put the ball there.
  const ray = new THREE.Raycaster()
  let neer: { x: number; y: number } | null = null
  const onDown = (e: PointerEvent) => { neer = { x: e.clientX, y: e.clientY } }
  const onUp = (e: PointerEvent) => {
    if (!neer || Math.hypot(e.clientX - neer.x, e.clientY - neer.y) > 5) return
    const r = renderer!.domElement.getBoundingClientRect()
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera)
    const hit = ray.intersectObject(land)[0]
    if (!hit) return
    eigen.actief = true
    eigen.start = [Math.round(ax(hit.point.x) * 100) / 100, Math.round(bz(hit.point.z) * 100) / 100]
    route.value = [eigen.start]
    plekNu.value = 0
  }
  renderer.domElement.addEventListener('pointerdown', onDown)
  renderer.domElement.addEventListener('pointerup', onUp)
  opruimen.push(() => {
    renderer?.domElement.removeEventListener('pointerdown', onDown)
    renderer?.domElement.removeEventListener('pointerup', onUp)
  })

  const v = new THREE.Vector3()
  const loop = () => {
    frame = requestAnimationFrame(loop)
    if (!zichtbaar) return
    controls!.update()
    const p = route.value
    if (p !== getekend) zetSpoor(p)
    const eind = p.length - 1
    if (plekNu.value < eind) plekNu.value = stil ? eind : Math.min(eind, plekNu.value + snelheid * tempo.value)
    // Smooth the ball between two steps.
    const i = Math.min(Math.floor(plekNu.value), eind)
    const j = Math.min(i + 1, eind)
    const t = plekNu.value - i
    const a = p[i][0] + (p[j][0] - p[i][0]) * t
    const b = p[i][1] + (p[j][1] - p[i][1]) * t
    bol.visible = binnen(a, b) && fout(a, b) < FMAX
    bol.position.set(wx(a), wy(fout(a, b)) + 0.17, wz(b))
    spoorGeo.setDrawRange(0, i + 1)
    // Dots on each step when there are few (so you see the jumps).
    const nStip = p.length <= 60 ? i + 1 : 0
    stippen.count = nStip
    for (let s = 0; s < nStip; s++) {
      const [sa, sb] = p[s]
      m4.makeTranslation(wx(Math.max(A0, Math.min(A1, sa))), wy(fout(sa, sb)) + 0.05, wz(Math.max(B0, Math.min(B1, sb))))
      stippen.setMatrixAt(s, m4)
    }
    stippen.instanceMatrix.needsUpdate = true
    snee.visible = toonSnee.value
    vlag.visible = toonMin.value
    ASLABELS.forEach((l, n) => {
      v.set(l.p[0], l.p[1], l.p[2]).project(camera)
      labels.value[n] = { x: (v.x * 0.5 + 0.5) * BREED.value, y: (-v.y * 0.5 + 0.5) * HOOG.value }
    })
    v.copy(minPlek).project(camera)
    minLabel.value = { x: (v.x * 0.5 + 0.5) * BREED.value, y: (-v.y * 0.5 + 0.5) * HOOG.value }
    renderer!.render(scene, camera)
  }
  loop()
  io = new IntersectionObserver(([e]) => { zichtbaar = e.isIntersecting })
  io.observe(el)
  opruimen.push(() => {
    foutAs.dispose()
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
  <div class="dl">
    <div class="dl-links">
    <div ref="doek" class="dl-doek" :style="{ width: `${BREED}px`, height: `${HOOG}px` }">
      <span v-for="(l, i) in ASLABELS" :key="i" class="dl-as" :class="{ 'is-kop': l.kop }" :style="{ left: `${labels[i].x}px`, top: `${labels[i].y}px` }">{{ l.t }}</span>
      <span v-if="toonMin" class="dl-min" :style="{ left: `${minLabel.x}px`, top: `${minLabel.y}px` }">laagste punt</span>
      <p v-if="buiten" class="dl-buiten">buiten beeld</p>
    </div>
    <p class="dl-hulp">Sleep om te draaien · tik op het landschap om de bol neer te zetten</p>
    </div>
    <div class="dl-paneel">
      <p class="dl-kopje">De lijn bij deze a en b</p>
      <svg :viewBox="`0 0 ${PW} ${PH}`" class="dl-plot" role="img" aria-label="De acht leerlingen en de lijn die bij de bol hoort">
        <line :x1="PL" :y1="dy(0)" :x2="PW - PR" :y2="dy(0)" class="dl-as-lijn" />
        <line :x1="PL" :y1="dy(0)" :x2="PL" :y2="dy(10)" class="dl-as-lijn" />
        <text v-for="t in [0, 4, 8]" :key="`x${t}`" :x="dx(t)" :y="dy(0) + 18" text-anchor="middle" class="dl-tik">{{ t }}</text>
        <text v-for="t in [0, 5, 10]" :key="`y${t}`" :x="PL - 6" :y="dy(t) + 5" text-anchor="end" class="dl-tik">{{ t }}</text>
        <text :x="PW - PR" :y="dy(0) - 6" text-anchor="end" class="dl-tik">uren</text>
        <text :x="PL + 6" :y="PT + 12" class="dl-tik">cijfer</text>
        <line v-for="(x, i) in UREN" :key="`r${i}`" :x1="dx(x)" :y1="dy(CIJFERS[i])" :x2="dx(x)" :y2="dy(Math.max(-1, Math.min(11, nu[0] * x + nu[1])))" class="dl-rest" />
        <line v-bind="lijn" class="dl-lijn" />
        <circle v-for="(x, i) in UREN" :key="i" :cx="dx(x)" :cy="dy(CIJFERS[i])" r="5" class="dl-punt" />
      </svg>
      <div class="dl-meting">
        <span class="dl-fout">fout <b>{{ foutNu > 9999 ? 'enorm' : nl(foutNu) }}</b></span>
        <span>a = <b>{{ nl(nu[0]) }}</b> · b = <b>{{ nl(nu[1]) }}</b> · stap <b>{{ Math.min(k, route.length - 1) }}</b></span>
      </div>
      <p class="dl-tekst">{{ tekst }}</p>
      <fieldset class="dl-zelf" @click.stop @keydown.stop>
        <legend>Zelf proberen</legend>
        <div class="dl-rij">
          <span class="dl-label" aria-hidden="true">Stapgrootte</span>
          <div class="dl-keuze" role="group" aria-label="Stapgrootte">
            <button v-for="m in STAPGROOTTES" :key="m" type="button" :aria-pressed="eigen.mu === m" @click="eigen.mu = m">{{ String(m).replace('.', ',') }}</button>
          </div>
        </div>
        <div class="dl-rij">
          <button type="button" class="dl-schakel" role="switch" :aria-checked="eigen.vast" @click="eigen.vast = !eigen.vast"><span aria-hidden="true" />b vast</button>
          <button type="button" class="les-knop" @click="eigen.start = [nu[0], nu[1]]; laatRollen()">Laat rollen</button>
        </div>
      </fieldset>
    </div>
  </div>
</template>

<style>
.dl { display: grid; grid-template-columns: 560px 1fr; gap: 22px; width: 882px; margin-top: 4px; align-items: start; }
.dl-links { display: flex; flex-direction: column; gap: 6px; }
.dl-doek { position: relative; width: 560px; height: 400px; border-radius: var(--r-sm); overflow: hidden; background: radial-gradient(ellipse at 50% 35%, #fffdf6 0%, var(--c-cream) 70%, #ebe3cf 100%); }
.dl-doek canvas { display: block; cursor: grab; touch-action: none; }
.dl-doek canvas:active { cursor: grabbing; }
.dl-doek[data-geen-webgl]::after { content: 'Je browser kan dit 3D-beeld niet tonen.'; position: absolute; inset: 0; display: grid; place-items: center; font-size: 20px; color: var(--c-moss); }
.dl-as { position: absolute; transform: translate(-50%, -50%); font-size: 14px; font-weight: 700; color: var(--c-ink); pointer-events: none; }
.dl-as.is-kop { font-size: 19px; font-weight: 900; font-style: italic; }
.dl-min { position: absolute; transform: translate(-50%, -190%); font-size: 14px; font-weight: 700; color: var(--c-ink); background: rgb(255 255 255 / 0.85); padding: 0 6px; border-radius: 6px; pointer-events: none; white-space: nowrap; }
.dl-buiten { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); margin: 0; font-size: 18px; font-weight: 700; color: #d62828; background: rgb(255 255 255 / 0.85); padding: 2px 10px; border-radius: 8px; }
.slidev-layout p.dl-hulp { margin: 0; font-size: 14px; line-height: 1.3; color: var(--c-moss); text-align: center; }
.dl-paneel { display: flex; flex-direction: column; gap: 10px; }
.slidev-layout p.dl-kopje { margin: 0 0 -4px; font-size: 14px; font-weight: 700; color: var(--c-moss); }
.dl-plot { width: 300px; height: 190px; background: #fffdf6; border-radius: var(--r-sm); }
.dl-as-lijn { stroke: var(--c-ink); stroke-width: 1.5; }
.dl-tik { font-size: 12px; fill: var(--c-moss); }
.dl-rest { stroke: #d62828; stroke-width: 1.5; stroke-dasharray: 3 3; }
.dl-lijn { stroke: var(--c-ink); stroke-width: 3; stroke-linecap: round; }
.dl-punt { fill: var(--c-sunflower, #f2b705); stroke: var(--c-ink); stroke-width: 1.5; }
.dl-meting { display: flex; flex-direction: column; gap: 0; font-size: 15px; color: var(--c-moss); font-variant-numeric: tabular-nums; }
.dl-meting b { font-family: var(--f-mono); color: var(--c-ink); }
.dl-meting .dl-fout { font-size: 22px; font-weight: 700; color: var(--c-ink); }
.slidev-layout p.dl-tekst { margin: 0; font-size: 17px; line-height: 1.35; min-height: 4.05em; }
.dl-zelf { margin: 0; padding: 10px 12px 12px; border: 0; border-radius: var(--r-sm); background: #f3eddd; display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.dl-zelf legend { float: left; width: 100%; padding: 0; margin: 0 0 2px; font-size: 13px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: var(--c-moss); }
.dl-rij { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; }
.dl-label { font-size: 15px; font-weight: 600; }
.dl-keuze { display: inline-flex; padding: 3px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1px #e6dec9; }
.dl-keuze button { font: 600 14px/1 var(--f-sans, inherit); font-variant-numeric: tabular-nums; min-height: 30px; padding: 0 9px; border: 0; border-radius: 999px; background: transparent; color: var(--c-ink); cursor: pointer; transition: background-color 150ms, color 150ms; }
.dl-keuze button[aria-pressed=true] { background: var(--c-ink); color: #fbf7ec; }
.dl-schakel { display: inline-flex; align-items: center; gap: 8px; font: 600 15px/1 var(--f-sans, inherit); padding: 0; border: 0; background: none; color: var(--c-ink); cursor: pointer; min-height: 32px; }
.dl-schakel span { position: relative; width: 36px; height: 22px; border-radius: 999px; background: #d6d3e8; transition: background-color 150ms; }
.dl-schakel span::after { content: ''; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: #fff; box-shadow: 0 1px 2px rgb(31 29 82 / 0.3); transition: transform 200ms cubic-bezier(0.32, 0.72, 0, 1); }
.dl-schakel[aria-checked=true] span { background: var(--c-ink); }
.dl-schakel[aria-checked=true] span::after { transform: translateX(14px); }
.dl-zelf .les-knop { margin-left: auto; }
.dl-keuze button:focus-visible, .dl-schakel:focus-visible { outline: 3px solid #f2b705; outline-offset: 2px; }
@container dia (max-width: 700px) {
  .dl { grid-template-columns: 1fr; width: 100%; gap: 14px; }
  .dl-as, .dl-min { font-size: 16px; }
  .dl-as.is-kop { font-size: 19px; }
  .slidev-layout p.dl-hulp, .slidev-layout p.dl-kopje { font-size: 17px; }
  .dl-plot { width: 100%; max-width: 400px; height: auto; }
  .dl-tik { font-size: 15px; }
  .dl-meting { font-size: 19px; }
  .dl-meting .dl-fout { font-size: 28px; }
  .slidev-layout p.dl-tekst { font-size: 20px; min-height: 0; }
  .dl-zelf { padding: 14px 16px 16px; gap: 14px; }
  .dl-zelf legend { font-size: 16px; }
  .dl-label, .dl-schakel { font-size: 19px; }
  .dl-keuze { width: 100%; }
  .dl-keuze button { flex: 1; font-size: 18px; min-height: 48px; }
  .dl-schakel { min-height: 48px; gap: 12px; }
  .dl-schakel span { width: 48px; height: 28px; }
  .dl-schakel span::after { width: 22px; height: 22px; }
  .dl-schakel[aria-checked=true] span::after { transform: translateX(20px); }
  .dl-zelf .les-knop { min-height: 48px; font-size: 19px; padding: 0 22px; }
}
</style>
