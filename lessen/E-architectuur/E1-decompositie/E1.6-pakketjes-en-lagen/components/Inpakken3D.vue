<script setup lang="ts">
/**
 * Inpakken in 3D: het bericht als kaartje in het midden, elke netwerklaag een doorzichtige doos
 * eromheen met haar eigen etiket. Eén klik per laag, zoals Inpakken (zet `clicks: 4` op de slide):
 * 1 toepassing, 2 transport, 3 internet, 4 verbinding. Met "Uit elkaar" schuiven de dozen
 * uit elkaar, zodat je ziet dat elke laag alleen haar eigen etiket leest. Draai met de muis.
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 4))

const LAGEN = [
  { naam: 'Toepassing', etiket: 'om zeven uur', klus: 'De app maakt het bericht.' },
  { naam: 'Transport', etiket: 'Stuk 2 van 4', klus: 'Knipt in stukken en nummert ze.' },
  { naam: 'Internet', etiket: 'Aan: Yara · Van: Sam', klus: 'Zet Aan en Van erop.' },
  { naam: 'Verbinding', etiket: 'naar de volgende buur', klus: 'Brengt het naar de volgende buur.' },
]
const KLEUREN = [0xf2b705, 0xb8cfb0, 0x3f6a4b, 0x1e3a2b]
const uitElkaar = ref(false)
const tekst = computed(() => stap.value === 0
  ? 'Klik op Volgende: elke laag pakt het bericht in met haar eigen etiket.'
  : `${LAGEN[stap.value - 1].naam}: ${LAGEN[stap.value - 1].klus}`)

const BREED = 880
const HOOG = 390
const doek = ref<HTMLDivElement>()
const labels = ref(LAGEN.map(() => ({ x: 0, y: 0, zicht: 0 })))
// Together, the labels stand in a column on the right with a line to their own box.
const KOLOM_X = 585
const kolomY = (i: number) => 70 + (3 - i) * 62

let renderer: THREE.WebGLRenderer | undefined
let controls: OrbitControls | undefined
let frame = 0
let io: IntersectionObserver | undefined
let zichtbaar = true
const opruimen: (() => void)[] = []

function etiket(tekstje: string, kop: string, licht: boolean) {
  const c = document.createElement('canvas')
  c.width = 512; c.height = 160
  const g = c.getContext('2d')!
  g.fillStyle = licht ? '#F5EFE0' : '#12261B'
  g.beginPath(); g.roundRect(6, 6, 500, 148, 22); g.fill()
  g.fillStyle = licht ? '#1B1F1C' : '#F5EFE0'
  g.textAlign = 'center'
  g.font = '700 34px Nunito, system-ui, sans-serif'
  g.fillText(kop, 256, 58)
  g.font = '800 44px Nunito, system-ui, sans-serif'
  g.fillText(tekstje, 256, 118)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

onMounted(() => {
  const el = doek.value
  if (!el) return
  const stil = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { el.dataset.geenWebgl = '1'; return }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(BREED, HOOG)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, BREED / HOOG, 0.1, 100)
  camera.position.set(3.4, 2.7, 6.6)
  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = !stil
  controls.enablePan = false
  controls.minDistance = 6
  controls.maxDistance = 20
  controls.target.set(0, 0, 0)
  controls.update()
  scene.add(new THREE.HemisphereLight(0xfff8e8, 0x3f6a4b, 1.4))
  const zon = new THREE.DirectionalLight(0xffffff, 1.6)
  zon.position.set(4, 8, 6)
  scene.add(zon)

  // The message card at the centre, then four boxes, each bigger than the last.
  const lagen = LAGEN.map((laag, i) => {
    const groep = new THREE.Group()
    const maat = [new THREE.Vector3(1.5, 0.08, 1.0), new THREE.Vector3(2.1, 0.7, 1.45), new THREE.Vector3(2.75, 1.2, 1.95), new THREE.Vector3(3.45, 1.75, 2.5)][i]
    if (i === 0) {
      groep.add(new THREE.Mesh(new THREE.BoxGeometry(maat.x, maat.y, maat.z), new THREE.MeshStandardMaterial({ color: 0xf5efe0 })))
      const tekstvlak = new THREE.Mesh(new THREE.PlaneGeometry(maat.x * 0.96, maat.z * 0.6), new THREE.MeshStandardMaterial({ map: etiket(laag.etiket, 'bericht', true), roughness: 0.6 }))
      tekstvlak.rotation.x = -Math.PI / 2
      tekstvlak.position.y = maat.y / 2 + 0.002
      groep.add(tekstvlak)
    } else {
      const doos = new THREE.Mesh(new THREE.BoxGeometry(maat.x, maat.y, maat.z), new THREE.MeshStandardMaterial({ color: KLEUREN[i], transparent: true, opacity: 0.22, roughness: 0.3, depthWrite: false, side: THREE.DoubleSide }))
      groep.add(doos)
      groep.add(new THREE.LineSegments(new THREE.EdgesGeometry(doos.geometry), new THREE.LineBasicMaterial({ color: KLEUREN[i] === 0xb8cfb0 ? 0x3f6a4b : KLEUREN[i] })))
    }
    groep.scale.setScalar(0.001)
    scene.add(groep)
    return { groep, maat, schaal: 0.001 }
  })

  const v = new THREE.Vector3()
  const PLEK = [-5.2, -3.0, -0.2, 3.6]
  let afstand = camera.position.distanceTo(controls.target)
  let wasUit = uitElkaar.value
  let zoomt = 0
  const loop = () => {
    frame = requestAnimationFrame(loop)
    if (!zichtbaar) return
    if (wasUit !== uitElkaar.value) { wasUit = uitElkaar.value; zoomt = 50; afstand = uitElkaar.value ? 15 : 7.9 }
    if (zoomt > 0) {
      zoomt -= 1
      const nu = camera.position.distanceTo(controls!.target)
      camera.position.sub(controls!.target).setLength(stil ? afstand : nu + (afstand - nu) * 0.12).add(controls!.target)
    }
    controls!.update()
    lagen.forEach((l, i) => {
      const doel = stap.value >= i + 1 ? 1 : 0.001
      l.schaal += (doel - l.schaal) * (stil ? 1 : 0.12)
      l.groep.scale.setScalar(l.schaal)
      // Exploded view: each layer slides to its own place along x, the message far left.
      const doelX = uitElkaar.value ? PLEK[i] : 0
      l.groep.position.x += (doelX - l.groep.position.x) * (stil ? 1 : 0.1)
      // Together: each label at its own box's top-right-front corner. Apart: above each box.
      if (uitElkaar.value) v.set(l.groep.position.x, (l.maat.y / 2) * l.schaal + 0.3, 0)
      else v.set(l.groep.position.x + (l.maat.x / 2) * l.schaal, (l.maat.y / 2 - 0.12) * l.schaal, (l.maat.z / 2) * l.schaal)
      v.project(camera)
      labels.value[i] = { x: (v.x * 0.5 + 0.5) * BREED, y: (-v.y * 0.5 + 0.5) * HOOG, zicht: l.schaal > 0.6 && (i > 0 || uitElkaar.value) ? 1 : 0 }
    })
    renderer!.render(scene, camera)
  }
  loop()
  io = new IntersectionObserver(([e]) => { zichtbaar = e.isIntersecting })
  io.observe(el)
  opruimen.push(() => scene.traverse((o) => {
    const m = o as THREE.Mesh
    m.geometry?.dispose?.()
    const ms = Array.isArray(m.material) ? m.material : m.material ? [m.material] : []
    ms.forEach((x) => { (x as THREE.MeshStandardMaterial).map?.dispose(); x.dispose() })
  }))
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
  <div class="ip3">
    <div ref="doek" class="ip3-doek">
      <svg v-if="!uitElkaar" class="ip3-lijnen" :viewBox="`0 0 ${BREED} ${HOOG}`" :width="BREED" :height="HOOG" aria-hidden="true">
        <template v-for="(l, i) in LAGEN" :key="l.naam">
          <g v-if="i > 0" :style="{ opacity: labels[i].zicht }">
            <line :x1="KOLOM_X" :y1="kolomY(i)" :x2="labels[i].x" :y2="labels[i].y" />
            <circle :cx="labels[i].x" :cy="labels[i].y" r="4" />
          </g>
        </template>
      </svg>
      <span v-for="(l, i) in LAGEN" :key="l.naam" class="ip3-label" :class="{ 'is-samen': !uitElkaar }"
        :style="uitElkaar ? { left: `${labels[i].x}px`, top: `${labels[i].y}px`, opacity: labels[i].zicht } : { left: `${KOLOM_X}px`, top: `${kolomY(i)}px`, opacity: labels[i].zicht }"><b>{{ l.naam }}</b> {{ i === 0 ? '' : l.etiket }}</span>
      <p class="ip3-hulp">Sleep om te draaien.</p>
    </div>
    <div class="ip3-onder">
      <ol class="ip3-lijst">
        <li v-for="(l, i) in LAGEN" :key="l.naam" :class="{ 'is-aan': stap >= i + 1, 'is-nu': stap === i + 1 }"><b>{{ l.naam }}</b> {{ l.etiket }}</li>
      </ol>
      <div class="ip3-rechts">
        <button class="les-knop" :class="{ 'is-stil': !uitElkaar }" :disabled="stap < 2" @click.stop="uitElkaar = !uitElkaar">{{ uitElkaar ? 'Weer in elkaar' : 'Uit elkaar' }}</button>
        <p class="ip3-tekst">{{ tekst }}</p>
      </div>
    </div>
  </div>
</template>

<style>
.ip3 { width: 880px; margin-top: 4px; }
.ip3-doek { position: relative; width: 880px; height: 390px; border-radius: var(--r-sm); overflow: hidden; background: radial-gradient(ellipse at 50% 40%, #fffdf6 0%, var(--c-cream) 65%, #ebe3cf 100%); }
.ip3-doek canvas { display: block; cursor: grab; touch-action: none; }
.ip3-doek[data-geen-webgl]::after { content: 'Je browser kan dit 3D-beeld niet tonen.'; position: absolute; inset: 0; display: grid; place-items: center; font-size: 22px; color: var(--c-moss); }
.ip3-label.is-samen { transform: translate(0, -50%); }
.ip3-lijnen { position: absolute; inset: 0; pointer-events: none; }
.ip3-lijnen line { stroke: var(--c-forest); stroke-width: 2; }
.ip3-lijnen circle { fill: var(--c-forest); }
.ip3-label b { color: var(--c-sunflower); margin-right: 4px; }
.ip3-label { position: absolute; transform: translate(-50%, -100%); background: var(--c-forest); color: var(--c-cream); font-size: 16px; font-weight: 700; padding: 2px 10px; border-radius: 999px; pointer-events: none; transition: opacity 0.3s ease; white-space: nowrap; }
.ip3-hulp { position: absolute; left: 12px; bottom: 6px; margin: 0; font-size: 14px; color: var(--c-moss); pointer-events: none; }
.ip3-onder { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 12px; }
.ip3-lijst { margin: 0; padding-left: 1.3em; font-size: 18px; }
.ip3-lijst li { opacity: 0.35; transition: opacity 0.3s ease; margin: 2px 0; }
.ip3-lijst li.is-aan { opacity: 1; }
.ip3-lijst li.is-nu b { background: var(--c-sunflower); padding: 0 6px; border-radius: 4px; }
.ip3-rechts { display: flex; flex-direction: column; gap: 10px; align-items: flex-start; }
.slidev-layout p.ip3-tekst { margin: 0; font-size: 20px; line-height: 1.35; }
</style>
