<script setup lang="ts">
/**
 * Game of Life met de tijd als derde richting: elke generatie is een laagje blokjes, de oudste
 * onderop, de nieuwste bovenop (geel). Een patroon wordt zo een vorm in de ruimte: een knipper
 * een zuil die heen en weer wisselt, een blok een rechte zuil, een zweefvliegtuig een schuine trap.
 * Regels van Conway met een dode rand, zoals LifeSpoor.
 *
 * Klikken (zet `clicks: 3` op de slide): knipper, zweefvliegtuig, blok, R-pentomino.
 * Daarna kun je zelf cellen aan- en uitzetten in het kleine rooster en de stapel opnieuw laten groeien.
 */
import { computed, ref, watch } from 'vue'
import * as THREE from 'three'
import { useStap } from '../../../../../addon/gedeeld/stap'
import { useKlok, useToneel, opDoek } from '../../../../../addon/gedeeld/drieD'
import { volgende } from './life'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const stap = useStap(props, 3)

const N = 14
const G = 30
interface Patroon { naam: string; cellen: [number, number][]; tekst: string }
const PATRONEN: Patroon[] = [
  { naam: 'knipper', cellen: [[6, 5], [6, 6], [6, 7]], tekst: 'Een knipper wisselt tussen liggend en staand. Elke laag is een generatie, de oudste onderop. De stapel wordt een zuil die steeds hetzelfde herhaalt.' },
  { naam: 'zweefvliegtuig', cellen: [[6, 7], [7, 8], [8, 6], [8, 7], [8, 8]], tekst: 'Het zweefvliegtuig heeft na 4 generaties weer dezelfde vorm, één cel schuin verder. Daarom helt de stapel: een schuine trap. In de hoek loopt hij vast en wordt hij een blok.' },
  { naam: 'blok', cellen: [[6, 6], [6, 7], [7, 6], [7, 7]], tekst: 'Een blok verandert nooit: elke levende cel heeft precies 3 buren en geen dode cel heeft er 3. De stapel is een rechte zuil.' },
  { naam: 'R-pentomino', cellen: [[5, 7], [5, 8], [6, 6], [6, 7], [7, 7]], tekst: 'Vijf cellen, en toch groeit er een chaos die alle kanten op gaat. Wat er gebeurt, weet je pas als je het uitrekent.' },
]

const start = ref<Set<number>>(new Set())
const eigen = ref(false)
watch(stap, (s) => {
  eigen.value = false
  start.value = new Set(PATRONEN[s].cellen.map(([r, k]) => r * N + k))
}, { immediate: true })
const generaties = computed(() => {
  const gs = [start.value]
  for (let i = 1; i < G; i++) gs.push(volgende(gs[i - 1], { rijen: N, kolommen: N }))
  return gs
})
const zichtbaar = ref(0) // number of layers shown (grows over time)
const klok = useKlok()
let groeiStart = klok()
watch(generaties, () => { groeiStart = klok(); zichtbaar.value = 1 }, { immediate: true })
const bovenste = computed(() => generaties.value[Math.max(0, Math.min(G, zichtbaar.value) - 1)])
const levend = computed(() => bovenste.value.size)
const tekst = computed(() => eigen.value ? 'Jouw patroon. Klik op een cel om hem aan of uit te zetten. De stapel groeit opnieuw.' : PATRONEN[stap.value].tekst)

function wissel(i: number) {
  const s = new Set(start.value)
  if (s.has(i)) s.delete(i)
  else s.add(i)
  eigen.value = true
  start.value = s
}
function leeg() { eigen.value = true; start.value = new Set() }
function kies(e: Event) {
  const i = Number((e.target as HTMLSelectElement).value)
  eigen.value = true
  start.value = new Set(PATRONEN[i].cellen.map(([r, k]) => r * N + k))
}
const opnieuw = () => { groeiStart = klok(); zichtbaar.value = 1 }

const BREED = 520
const HOOG = 400
const doek = ref<HTMLDivElement>()
const L = 0.28 // layer height
const tijdLabels = ref([{ x: 0, y: 0, t: 'generatie 0' }, { x: 0, y: 0, t: 'nu' }])

function bouwVloer(scene: THREE.Scene) {
  const vloer = new THREE.Mesh(new THREE.PlaneGeometry(N, N), new THREE.MeshStandardMaterial({ color: 0xe2e2e4, roughness: 1 }))
  vloer.rotation.x = -Math.PI / 2
  vloer.position.y = -0.02
  scene.add(vloer)
  const raster = new THREE.GridHelper(N, N, 0xa9abb0, 0xc2c3c7)
  scene.add(raster)
  const tijdAs = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-N / 2, 0, -N / 2), G * L + 1, 0x141517, 0.3, 0.18)
  scene.add(tijdAs)
  return tijdAs
}

function bouwStapel(scene: THREE.Scene) {
  const MAX = N * N * G
  const blok = new THREE.InstancedMesh(new THREE.BoxGeometry(0.92, L * 0.86, 0.92), new THREE.MeshStandardMaterial({ roughness: 0.6 }), MAX)
  blok.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  scene.add(blok)
  const oud = new THREE.Color(0xd9e4d3)
  const jong = new THREE.Color(0x141517)
  const nu = new THREE.Color(0x7f95ff)
  const c = new THREE.Color()
  const m4 = new THREE.Matrix4()
  const stapel = (lagen: number) => {
    const gs = generaties.value
    let i = 0
    for (let gnr = 0; gnr < lagen; gnr++) {
      const t = lagen > 1 ? gnr / (lagen - 1) : 1
      if (gnr === lagen - 1) c.copy(nu)
      else c.copy(oud).lerp(jong, t)
      for (const cel of gs[gnr]) {
        const r = Math.floor(cel / N)
        const k = cel % N
        m4.makeTranslation(k - N / 2 + 0.5, gnr * L + L / 2, r - N / 2 + 0.5)
        blok.setMatrixAt(i, m4)
        blok.setColorAt(i, c)
        i++
      }
    }
    blok.count = i
    blok.instanceMatrix.needsUpdate = true
    if (blok.instanceColor) blok.instanceColor.needsUpdate = true
  }
  return { blok, stapel }
}

useToneel(doek, ({ el, renderer, scene, stil, opruimen, draaibaar }) => {
  let bw = BREED
  let bh = HOOG
  renderer.setSize(bw, bh)

  const camera = new THREE.PerspectiveCamera(36, bw / bh, 0.1, 200)
  camera.position.set(14.5, 13, 17)
  const controls = draaibaar(camera)
  controls.target.set(0, 3.6, 0)
  controls.minDistance = 8
  controls.maxDistance = 45
  controls.update()
  scene.add(new THREE.HemisphereLight(0xffffff, 0x66696f, 1.5))
  const zon = new THREE.DirectionalLight(0xffffff, 1.5)
  zon.position.set(6, 14, 9)
  scene.add(zon)

  const tijdAs = bouwVloer(scene)
  const { blok, stapel } = bouwStapel(scene)
  let getekend = -1
  let bron: Set<number>[] | null = null

  const teken = () => {
    controls.update()
    const doel = stil ? G : Math.min(G, 1 + Math.floor((klok() - groeiStart) / 220))
    if (doel !== zichtbaar.value) zichtbaar.value = doel
    if (doel !== getekend || bron !== generaties.value) {
      stapel(doel)
      getekend = doel
      bron = generaties.value
    }
    const label = (y: number, generatie: number) => {
      const plek = opDoek(new THREE.Vector3(-N / 2 - 0.6, y, -N / 2), camera, bw, bh)
      return { x: plek.x, y: plek.y, t: `generatie ${generatie}` }
    }
    tijdLabels.value = [label(0.1, 0), label((doel - 0.5) * L, doel - 1)]
    renderer.render(scene, camera)
  }
  const pas = () => {
    const w = el.clientWidth || BREED
    const h = el.clientHeight || HOOG
    if (w === bw && h === bh) return
    bw = w
    bh = h
    renderer.setSize(w, h)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(pas)
  ro.observe(el)
  opruimen.push(() => ro.disconnect())
  opruimen.push(() => {
    tijdAs.dispose()
    blok.dispose()
  })
  return teken
})
</script>

<template>
  <div class="lt">
    <div ref="doek" class="lt-doek">
      <!-- 'generatie 0' steps aside while the stack is too low for both labels to fit -->
      <span v-for="(l, i) in tijdLabels" v-show="i === 1 || Math.abs(tijdLabels[0].y - tijdLabels[1].y) > 26" :key="i" class="lt-tijd" :class="{ 'is-nu': i === 1 }" :style="{ left: `${l.x}px`, top: `${l.y}px` }">{{ l.t }}</span>
      <p class="lt-hulp">Sleep om te draaien. Omhoog is later.</p>
    </div>
    <div class="lt-paneel">
      <div class="lt-rooster-vak">
      <div class="lt-rooster" :style="{ gridTemplateColumns: `repeat(${N}, 1fr)` }" role="group" aria-label="De generatie bovenop; klik om de startcellen te veranderen">
        <button
          v-for="i in N * N" :key="i"
          class="lt-cel" :class="{ 'is-start': start.has(i - 1), 'is-nu': bovenste.has(i - 1) }"
          :aria-label="`rij ${Math.floor((i - 1) / N)}, kolom ${(i - 1) % N}`"
          @click.stop="wissel(i - 1)"
        />
      </div>
      </div>
      <p class="lt-legenda"><span class="lt-stip is-nu" /> leeft nu (bovenop) <span class="lt-stip is-start" /> start</p>
      <p class="lt-meting">generatie <b>{{ Math.max(0, zichtbaar - 1) }}</b> · levende cellen <b>{{ levend }}</b></p>
      <div class="lt-knoppen">
        <select aria-label="Startpatroon" :value="eigen ? '' : stap" @change="kies" @click.stop @keydown.stop>
          <option value="" disabled>patroon…</option>
          <option v-for="(p, i) in PATRONEN" :key="p.naam" :value="i">{{ p.naam }}</option>
        </select>
        <button class="les-knop is-stil" @click.stop="leeg">Leeg</button>
        <button class="les-knop" @click.stop="opnieuw">Opnieuw groeien</button>
      </div>
      <p class="lt-tekst">{{ tekst }}</p>
    </div>
  </div>
</template>

<style>
.lt { display: grid; grid-template-columns: 520px 1fr; gap: 22px; width: 882px; margin-top: 4px; align-items: start; }
.lt-doek { position: relative; width: 520px; height: 400px; border-radius: var(--r-sm); overflow: hidden; background: radial-gradient(ellipse at 50% 35%, #ffffff 0%, var(--c-cream) 70%, #e2e2e4 100%); }
.lt-doek canvas { display: block; cursor: grab; touch-action: none; }
.lt-doek canvas:active { cursor: grabbing; }
.lt-doek[data-geen-webgl]::after { content: 'Je browser kan dit 3D-beeld niet tonen.'; position: absolute; inset: 0; display: grid; place-items: center; font-size: 20px; color: var(--c-moss); }
.lt-tijd { position: absolute; transform: translate(-100%, -50%); font-size: 13px; font-weight: 700; color: var(--c-moss); pointer-events: none; white-space: nowrap; padding-right: 4px; }
.lt-tijd.is-nu { color: var(--c-ink); background: color-mix(in srgb, var(--c-sunflower) 85%, transparent); border-radius: 6px; padding: 0 6px; }
.lt-hulp { position: absolute; left: 10px; bottom: 6px; margin: 0; font-size: 14px; color: var(--c-moss); pointer-events: none; }
.lt-paneel { display: flex; flex-direction: column; gap: 8px; }
.lt-rooster { display: grid; gap: 1px; width: 224px; background: #c2c3c7; border: 1px solid #c2c3c7; }
.lt-cel { aspect-ratio: 1; border: 0; padding: 0; background: #ffffff; cursor: pointer; }
.lt-cel.is-nu { background: var(--c-sunflower); }
.lt-cel.is-start { box-shadow: inset 0 0 0 2px var(--c-ink); }
.slidev-layout p.lt-legenda { margin: 0; font-size: 14px; display: flex; align-items: center; gap: 6px; }
.lt-stip { display: inline-block; width: 14px; height: 14px; background: #ffffff; border: 1px solid #c2c3c7; }
.lt-stip.is-nu { background: var(--c-sunflower); }
.lt-stip.is-start { box-shadow: inset 0 0 0 2px var(--c-ink); margin-left: 8px; }
.slidev-layout p.lt-meting { margin: 0; font-size: 17px; }
.lt-meting b { font-family: var(--f-mono); }
.lt-knoppen { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.lt-knoppen select { font: inherit; font-size: 16px; }
.slidev-layout p.lt-tekst { margin: 0; font-size: 17px; line-height: 1.35; }
@container dia (max-width: 700px) {
.lt { grid-template-columns: minmax(0, 1fr); width: 100%; }
.lt-doek { width: 100%; height: 340px; }
.lt-tijd { font-size: 16px; }
.lt-hulp { font-size: 16px; }
.lt-paneel { min-width: 0; }
.lt-rooster-vak { overflow-x: auto; }
.lt-rooster { width: 520px; }
.slidev-layout p.lt-legenda { font-size: 16px; }
.lt-knoppen select { min-height: 36px; }
.lt-knoppen .les-knop { min-height: 36px; }
}
</style>
