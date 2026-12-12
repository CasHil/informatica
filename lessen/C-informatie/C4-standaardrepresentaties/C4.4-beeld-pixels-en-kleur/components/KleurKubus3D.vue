<script setup lang="ts">
/**
 * Elke kleur is een punt in een kubus: rood, groen en blauw zijn de drie assen, elk van 0 tot
 * en met 255 (één byte). Met de schuifjes zet je het punt neer; het vlak toont de kleur en de
 * drie bytes. Draai de kubus met de muis. De hoeken zijn de kleuren uit Menglicht; de lijn van
 * zwart naar wit zijn de grijstinten (R = G = B).
 *
 * Met klikken (zet `clicks: 4` op de slide) springt het punt naar rood, geel (rood + groen),
 * wit en zwart, net als in Menglicht. Daarna kun je zelf verder schuiven.
 */
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const STAPPEN: { rgb: [number, number, number]; tekst: string }[] = [
  { rgb: [242, 183, 5], tekst: 'Schuif aan rood, groen en blauw. Waar in de kubus komt je kleur terecht?' },
  { rgb: [255, 0, 0], tekst: 'Alleen rood, helemaal aan: 255, 0, 0. Een hoek van de kubus.' },
  { rgb: [255, 255, 0], tekst: 'Rood en groen allebei aan: geel. De hoek tussen de rode en de groene as.' },
  { rgb: [255, 255, 255], tekst: 'Alle drie aan: wit. De hoek die het verst van zwart af ligt.' },
  { rgb: [0, 0, 0], tekst: 'Geen licht: zwart, 0, 0, 0. Het begin van alle drie de assen.' },
]
const kleur = reactive({ r: 242, g: 183, b: 5 })
const zet = ([r, g, b]: [number, number, number]) => { kleur.r = r; kleur.g = g; kleur.b = b }
watch(stap, (s) => zet(STAPPEN[s].rgb), { immediate: true })
const hex = computed(() => `#${[kleur.r, kleur.g, kleur.b].map((x) => x.toString(16).padStart(2, '0').toUpperCase()).join('')}`)
const css = computed(() => `rgb(${kleur.r}, ${kleur.g}, ${kleur.b})`)
const licht = computed(() => 0.299 * kleur.r + 0.587 * kleur.g + 0.114 * kleur.b > 140)
const HOEKEN: { naam: string; rgb: [number, number, number] }[] = [
  { naam: 'zwart', rgb: [0, 0, 0] }, { naam: 'rood', rgb: [255, 0, 0] }, { naam: 'groen', rgb: [0, 255, 0] },
  { naam: 'blauw', rgb: [0, 0, 255] }, { naam: 'geel', rgb: [255, 255, 0] }, { naam: 'cyaan', rgb: [0, 255, 255] },
  { naam: 'magenta', rgb: [255, 0, 255] }, { naam: 'wit', rgb: [255, 255, 255] },
]
const naam = computed(() => HOEKEN.find((h) => h.rgb[0] === kleur.r && h.rgb[1] === kleur.g && h.rgb[2] === kleur.b)?.naam
  ?? (kleur.r === kleur.g && kleur.g === kleur.b ? 'grijs' : null))
const tekst = computed(() => STAPPEN[stap.value].tekst)

let BREED = 520
let HOOG = 400
const doek = ref<HTMLDivElement>()
const labels = ref(HOEKEN.map(() => ({ x: 0, y: 0, z: 0 })))
const assen = ref([{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }])
// label widths in px (15px bold): measured once after mounting, estimated until then
const labelBreed = HOEKEN.map((h) => h.naam.length * 9 + 12)
const labelEls = ref<HTMLElement[]>([])

let renderer: THREE.WebGLRenderer | undefined
let controls: OrbitControls | undefined
let frame = 0
let io: IntersectionObserver | undefined
let zichtbaar = true
const opruimen: (() => void)[] = []

// RGB (0..255) to a point in the cube: red along x, green along y (up), blue along z.
const S = 3
const plek = (r: number, g: number, b: number, v = new THREE.Vector3()) => v.set((r / 255 - 0.5) * S, (g / 255 - 0.5) * S, (b / 255 - 0.5) * S)

onMounted(() => {
  const el = doek.value
  if (!el) return
  const stil = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { el.dataset.geenWebgl = '1'; return }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  // On /vis/ the canvas can be narrower than 520px; in the deck this stays 520 x 400.
  BREED = el.clientWidth || BREED
  HOOG = el.clientHeight || HOOG
  renderer.setSize(BREED, HOOG)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(32, BREED / HOOG, 0.1, 100)
  const pasaan = () => {
    const b = el.clientWidth
    const h = el.clientHeight
    if (!b || !h || (b === BREED && h === HOOG)) return
    BREED = b
    HOOG = h
    renderer!.setSize(BREED, HOOG)
    camera.aspect = BREED / HOOG
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(pasaan)
  ro.observe(el)
  opruimen.push(() => ro.disconnect())
  camera.position.set(8.1, 3.9, 5.0)
  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = !stil
  controls.enablePan = false
  controls.minDistance = 5
  controls.maxDistance = 16
  controls.update()

  // The cube: its surface coloured by position, so every face shows a slice of colour space.
  const geo = new THREE.BoxGeometry(S, S, S, 24, 24, 24)
  const pos = geo.getAttribute('position')
  const kleuren = new Float32Array(pos.count * 3)
  const c = new THREE.Color()
  for (let i = 0; i < pos.count; i++) {
    c.setRGB(pos.getX(i) / S + 0.5, pos.getY(i) / S + 0.5, pos.getZ(i) / S + 0.5, THREE.SRGBColorSpace)
    kleuren.set([c.r, c.g, c.b], i * 3)
  }
  geo.setAttribute('color', new THREE.BufferAttribute(kleuren, 3))
  const kubusMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide })
  const kubus = new THREE.Mesh(geo, kubusMat)
  scene.add(kubus)
  const randen = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(S, S, S)), new THREE.LineBasicMaterial({ color: 0x1b1f1c, transparent: true, opacity: 0.45 }))
  scene.add(randen)

  // Corner dots in their own colour.
  for (const h of HOEKEN) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(h.rgb[0] / 255, h.rgb[1] / 255, h.rgb[2] / 255, THREE.SRGBColorSpace) }))
    plek(...h.rgb, m.position)
    scene.add(m)
    const rand = new THREE.Mesh(new THREE.SphereGeometry(0.105, 20, 14), new THREE.MeshBasicMaterial({ color: 0x1b1f1c, side: THREE.BackSide }))
    rand.position.copy(m.position)
    scene.add(rand)
  }
  // Grey diagonal from black to white.
  const grijs = new THREE.Line(new THREE.BufferGeometry().setFromPoints([plek(0, 0, 0), plek(255, 255, 255)]), new THREE.LineDashedMaterial({ color: 0x1b1f1c, dashSize: 0.12, gapSize: 0.08, transparent: true, opacity: 0.6 }))
  grijs.computeLineDistances()
  scene.add(grijs)
  // Axes from black: thick red, green and blue arrows.
  const nul = plek(0, 0, 0)
  const pijlen = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)].map((d, i) => {
    const p = new THREE.ArrowHelper(d, nul, S + 0.55, [0xd62828, 0x1f9d3a, 0x2350d8][i], 0.22, 0.13)
    scene.add(p)
    return p
  })
  const asEind = [plek(255, 0, 0).add(new THREE.Vector3(0.75, 0, 0)), plek(0, 255, 0).add(new THREE.Vector3(0, 0.75, 0)), plek(0, 0, 255).add(new THREE.Vector3(0, 0, 0.75))]

  // The colour point, with dashed lines down to each axis so you can read off the three values.
  const punt = new THREE.Mesh(new THREE.SphereGeometry(0.16, 32, 20), new THREE.MeshBasicMaterial({ color: 0xffffff }))
  const puntRand = new THREE.Mesh(new THREE.SphereGeometry(0.19, 32, 20), new THREE.MeshBasicMaterial({ color: 0x1b1f1c, side: THREE.BackSide }))
  scene.add(punt, puntRand)
  const hulpGeo = new THREE.BufferGeometry()
  hulpGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(18), 3))
  const hulp = new THREE.LineSegments(hulpGeo, new THREE.LineDashedMaterial({ color: 0x1b1f1c, dashSize: 0.08, gapSize: 0.06 }))
  scene.add(hulp)

  const doelPlek = new THREE.Vector3()
  const nu = new THREE.Vector3()
  plek(kleur.r, kleur.g, kleur.b, nu)
  const v = new THREE.Vector3()
  const loop = () => {
    frame = requestAnimationFrame(loop)
    if (!zichtbaar) return
    controls!.update()
    plek(kleur.r, kleur.g, kleur.b, doelPlek)
    nu.lerp(doelPlek, stil ? 1 : 0.18)
    punt.position.copy(nu)
    puntRand.position.copy(nu)
    ;(punt.material as THREE.MeshBasicMaterial).color.setRGB(kleur.r / 255, kleur.g / 255, kleur.b / 255, THREE.SRGBColorSpace)
    // From the point straight to the red, green and blue axis lines.
    const a = hulpGeo.getAttribute('position') as THREE.BufferAttribute
    const h = S / 2
    a.setXYZ(0, nu.x, nu.y, nu.z); a.setXYZ(1, nu.x, -h, -h)
    a.setXYZ(2, nu.x, nu.y, nu.z); a.setXYZ(3, -h, nu.y, -h)
    a.setXYZ(4, nu.x, nu.y, nu.z); a.setXYZ(5, -h, -h, nu.z)
    a.needsUpdate = true
    hulp.computeLineDistances()
    // Labels: each corner name sits just outside the cube (pushed away from the cube's centre on
    // screen), then overlapping names and axis letters are nudged apart and kept inside the canvas.
    const scherm = (p: THREE.Vector3) => { v.copy(p).project(camera); return { x: (v.x * 0.5 + 0.5) * BREED, y: (-v.y * 0.5 + 0.5) * HOOG, z: v.z } }
    const midden = scherm(new THREE.Vector3(0, 0, 0))
    const as = asEind.map(scherm)
    const vakken = HOEKEN.map((hk, i) => {
      const p = scherm(plek(...hk.rgb, new THREE.Vector3()))
      const dx = p.x - midden.x, dy = p.y - midden.y, d = Math.hypot(dx, dy) || 1
      const b = labelBreed[i], hgt = 22
      // centre of the label, 16px beyond the dot along the line from the centre
      return { x: p.x + (dx / d) * (16 + b / 2 * Math.abs(dx / d)), y: p.y + (dy / d) * (16 + hgt / 2 * Math.abs(dy / d)), b, h: hgt, z: p.z }
    })
    const vast = as.map((a) => ({ x: a.x, y: a.y, b: 22, h: 26 }))
    for (let ronde = 0; ronde < 6; ronde++) {
      for (let i = 0; i < vakken.length; i++) {
        const a = vakken[i]
        for (const o of [...vakken.slice(i + 1), ...vast]) {
          const ox = (a.b + o.b) / 2 + 4 - Math.abs(a.x - o.x)
          const oy = (a.h + o.h) / 2 + 2 - Math.abs(a.y - o.y)
          if (ox <= 0 || oy <= 0) continue
          // push apart along the axis that needs the smaller move
          const isVast = !vakken.includes(o as any)
          if (oy < ox) { const s = (a.y < o.y ? -1 : 1) * oy; a.y += isVast ? s : s / 2; if (!isVast) (o as any).y -= s / 2 }
          else { const s = (a.x < o.x ? -1 : 1) * ox; a.x += isVast ? s : s / 2; if (!isVast) (o as any).x -= s / 2 }
        }
        a.x = Math.min(BREED - a.b / 2 - 4, Math.max(a.b / 2 + 4, a.x))
        a.y = Math.min(HOOG - a.h / 2 - 4, Math.max(a.h / 2 + 4, a.y))
      }
    }
    labels.value = vakken.map((a) => ({ x: a.x, y: a.y, z: a.z }))
    assen.value = as.map((a) => ({ x: Math.min(BREED - 14, Math.max(14, a.x)), y: Math.min(HOOG - 14, Math.max(14, a.y)) }))
    renderer!.render(scene, camera)
  }
  requestAnimationFrame(() => labelEls.value.forEach((l, i) => { if (l?.offsetWidth) labelBreed[i] = l.offsetWidth }))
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
  <div class="kk">
    <div ref="doek" class="kk-doek">
      <span v-for="(h, i) in HOEKEN" :key="h.naam" ref="labelEls" class="kk-hoek" :class="{ 'is-nu': h.naam === naam }" :style="{ left: `${labels[i].x}px`, top: `${labels[i].y}px`, zIndex: labels[i].z < 0.5 ? 2 : 1 }">{{ h.naam }}</span>
      <span v-for="(a, i) in assen" :key="i" class="kk-as" :class="['is-r', 'is-g', 'is-b'][i]" :style="{ left: `${a.x}px`, top: `${a.y}px` }">{{ ['R', 'G', 'B'][i] }}</span>
    </div>
    <p class="kk-hulp">Sleep om de kubus te draaien.</p>
    <div class="kk-paneel">
      <div class="kk-vlak" :style="{ background: css, color: licht ? '#1B1F1C' : '#F5EFE0' }">
        <b>{{ hex }}</b>
        <span v-if="naam">{{ naam }}</span>
      </div>
      <label v-for="k in (['r', 'g', 'b'] as const)" :key="k" class="kk-schuif" :class="`is-${k}`">
        <span class="kk-naam">{{ { r: 'rood', g: 'groen', b: 'blauw' }[k] }}</span>
        <input v-model.number="kleur[k]" type="range" min="0" max="255" step="1" @click.stop @keydown.stop>
        <output>{{ kleur[k] }}</output>
      </label>
      <p class="kk-bytes">3 bytes: <code>{{ kleur.r }}</code> <code>{{ kleur.g }}</code> <code>{{ kleur.b }}</code></p>
      <p class="kk-tekst">{{ tekst }}</p>
    </div>
  </div>
</template>

<style>
.kk { display: grid; grid-template-columns: 520px 1fr; grid-template-rows: auto auto; column-gap: 28px; row-gap: 6px; width: 880px; margin-top: 4px; align-items: start; }
.kk-doek { position: relative; width: 520px; height: 400px; border-radius: var(--r-sm); overflow: hidden; background: radial-gradient(ellipse at 50% 40%, #fffdf6 0%, var(--c-cream) 70%, #ebe3cf 100%); }
.kk-doek canvas { display: block; cursor: grab; touch-action: none; }
.kk-doek canvas:active { cursor: grabbing; }
.kk-doek[data-geen-webgl]::after { content: 'Je browser kan dit 3D-beeld niet tonen.'; position: absolute; inset: 0; display: grid; place-items: center; font-size: 20px; color: var(--c-moss); }
.kk-hoek { position: absolute; transform: translate(-50%, -50%); line-height: 22px; transition: background-color 0.2s ease, color 0.2s ease; font-size: 15px; font-weight: 700; color: var(--c-ink); background: rgb(245 239 224 / 0.85); padding: 0 6px; border-radius: 6px; pointer-events: none; white-space: nowrap; }
.kk-as { position: absolute; transform: translate(-50%, -50%); font-size: 20px; font-weight: 900; pointer-events: none; }
.kk-as.is-r { color: #d62828; } .kk-as.is-g { color: #1f9d3a; } .kk-as.is-b { color: #2350d8; }
.kk-hoek.is-nu { background: var(--c-ink); color: #f5efe0; }
.slidev-layout p.kk-hulp { grid-column: 1; grid-row: 2; margin: 0; font-size: 15px; color: var(--c-moss); }
.kk-paneel { grid-column: 2; grid-row: 1 / span 2; }
.kk-paneel { display: flex; flex-direction: column; gap: 12px; }
.kk-vlak { height: 110px; border-radius: var(--r-sm); display: flex; flex-direction: column; justify-content: center; align-items: center; box-shadow: inset 0 0 0 2px rgb(27 31 28 / 0.25); transition: background-color 0.2s ease; }
.kk-vlak b { font-family: var(--f-mono); font-size: 28px; font-weight: 700; }
.kk-vlak span { font-size: 18px; font-weight: 700; }
.kk-schuif { display: grid; grid-template-columns: 64px 1fr 44px; align-items: center; gap: 10px; font-size: 18px; }
.kk-schuif input { width: 100%; height: 28px; }
.kk-schuif.is-r input { accent-color: #d62828; } .kk-schuif.is-g input { accent-color: #1f9d3a; } .kk-schuif.is-b input { accent-color: #2350d8; }
.kk-schuif output { font-family: var(--f-mono); font-weight: 700; text-align: right; }
.kk-naam { font-weight: 700; }
.slidev-layout p.kk-bytes { margin: 0; font-size: 18px; }
.slidev-layout p.kk-tekst { margin: 0; font-size: 19px; line-height: 1.35; }
@container dia (max-width: 700px) {
  .kk { grid-template-columns: minmax(0, 1fr); width: 100%; gap: 14px; }
  .kk-doek { width: 100%; height: auto; aspect-ratio: 520 / 400; }
  .kk-hoek { font-size: 16px; }
  .slidev-layout p.kk-hulp { font-size: 16px; grid-row: auto; }
  .kk-paneel { grid-column: 1; grid-row: auto; }
  .kk-schuif input { height: 34px; }
}
</style>
