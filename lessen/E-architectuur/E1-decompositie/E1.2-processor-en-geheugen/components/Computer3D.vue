<script setup lang="ts">
/**
 * De binnenkant van een computer in 3D: een moederbord met de processor, twee repen
 * werkgeheugen en een SSD als opslag. Draai het bord met de muis (slepen), zoom met scrollen,
 * klik op een onderdeel (of op de knoppen) voor wat het doet.
 *
 * Het verhaal volgt StroomUit, één klik per stap (zet `clicks: 4` op de slide):
 * 1 Word start: een kopie gaat van de opslag naar het werkgeheugen. 2 Het verslag gaat open.
 * 3 Je typt: processor en werkgeheugen praten over de bus. 4 De stroom valt uit: het
 * werkgeheugen is leeg, de opslag niet. Het beeld hangt alleen af van het kliknummer.
 */
import { computed, onBeforeUnmount, onMounted, ref, watch, inject, type Ref } from 'vue'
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
const n = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 4))

const tekst = computed(() => [
  'Alles staat in de opslag. Het werkgeheugen is leeg.',
  'Je start Word: een kopie van Word gaat naar het werkgeheugen.',
  'Je opent je verslag: een kopie gaat naar het werkgeheugen.',
  'Je typt een nieuwe alinea. De processor en het werkgeheugen praten de hele tijd.',
  'De stroom valt uit. Het werkgeheugen is leeg, de opslag heeft alles nog.',
][n.value])
const opslag = ['Word', 'verslag (oude versie)']
const werk = computed(() => {
  if (n.value === 0 || n.value === 4) return []
  const w = ['Word (kopie)']
  if (n.value >= 2) w.push(n.value >= 3 ? 'verslag met nieuwe alinea' : 'verslag (kopie)')
  return w
})

type Deel = 'processor' | 'werkgeheugen' | 'opslag'
const UITLEG: Record<Deel, { naam: string; tekst: string; stroom: string }> = {
  processor: {
    naam: 'Processor',
    tekst: 'Rekent en voert de opdrachten uit. Hij onthoudt zelf bijna niets: wat hij nodig heeft, vraagt hij aan het werkgeheugen met een adres.',
    stroom: 'Stroom uit: wat hij aan het doen was, is weg.',
  },
  werkgeheugen: {
    naam: 'Werkgeheugen',
    tekst: 'Bewaart wat nu open staat: programma\'s en bestanden waar je mee werkt. Snel, maar klein.',
    stroom: 'Stroom uit: alles weg.',
  },
  opslag: {
    naam: 'Opslag (SSD)',
    tekst: 'Bewaart al je bestanden en programma\'s. Groot, maar langzamer dan het werkgeheugen.',
    stroom: 'Stroom uit: alles blijft bewaard.',
  },
}
const gekozen = ref<Deel | null>(null)
const uit = ref(false)
const kies = (d: Deel) => { gekozen.value = gekozen.value === d ? null : d }

const BREED = 880
const HOOG = 400
// Actual size of the canvas: 880 x 400 in the deck, the width of the stage on a phone.
let W = BREED
let H = HOOG
const doek = ref<HTMLDivElement>()
const labels = ref<Record<Deel, { x: number; y: number; zicht: boolean }>>({
  processor: { x: 0, y: 0, zicht: false },
  werkgeheugen: { x: 0, y: 0, zicht: false },
  opslag: { x: 0, y: 0, zicht: false },
})

const KLEUR = {
  bord: 0x1f1d52, bordDiep: 0x15133a, moss: 0x4a4880, sage: 0xd6d3e8, cream: 0xfbf7ec,
  ink: 0x1f1d52, zon: 0xf2b705, metaal: 0xc9d3c4,
}

let renderer: THREE.WebGLRenderer | undefined
let controls: OrbitControls | undefined
let frame = 0
let zichtbaar = true
let io: IntersectionObserver | undefined
const opruimen: (() => void)[] = []

onMounted(() => {
  const el = doek.value
  if (!el) return
  const stil = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  } catch {
    el.dataset.geenWebgl = '1'
    return
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  const meet0 = () => { const w = Math.round(el.clientWidth) || BREED; const h = Math.round(el.clientHeight) || HOOG; return [w, h] }
  ;[W, H] = meet0()
  renderer.setSize(W, H)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.outputColorSpace = THREE.SRGBColorSpace
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, W / H, 0.1, 100)
  camera.position.set(7.9, 10.6, 12.4)
  controls = new OrbitControls(camera, renderer.domElement)
  controls.target.set(0.2, 0, 0.6)
  controls.enableDamping = !stil
  controls.dampingFactor = 0.08
  controls.minDistance = 7
  controls.maxDistance = 24
  controls.maxPolarAngle = Math.PI * 0.47
  controls.enablePan = false
  controls.update()
  // Keep the same horizontal view on a narrow canvas: widen the vertical field of view.
  const pasAan = () => {
    camera.aspect = W / H
    const breed = Math.max(1, (BREED / HOOG) / camera.aspect)
    camera.fov = (2 * Math.atan(Math.tan((34 * Math.PI) / 360) * breed) * 180) / Math.PI
    camera.updateProjectionMatrix()
  }
  pasAan()
  const ro = new ResizeObserver(() => {
    const [w, h] = meet0()
    if (w === W && h === H) return
    W = w; H = h
    renderer!.setSize(W, H)
    pasAan()
  })
  ro.observe(el)
  opruimen.push(() => ro.disconnect())

  // ---------- light ----------
  const hemi = new THREE.HemisphereLight(0xfff8e8, 0x1f1d52, 1.1)
  scene.add(hemi)
  const zon = new THREE.DirectionalLight(0xffffff, 2.2)
  zon.position.set(6, 12, 5)
  zon.castShadow = true
  zon.shadow.mapSize.set(1024, 1024)
  zon.shadow.camera.left = -9; zon.shadow.camera.right = 9
  zon.shadow.camera.top = 9; zon.shadow.camera.bottom = -9
  zon.shadow.radius = 4
  scene.add(zon)

  // ---------- helpers ----------
  const mat = (kleur: number, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color: kleur, roughness: 0.7, metalness: 0.05, ...extra })
  const blok = (b: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(b, h, d), m)
    mesh.position.set(x, y, z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    return mesh
  }
  const tekstTextuur = (regels: string[], kleur: string, achter: string, b = 256, h = 256) => {
    const c = document.createElement('canvas')
    c.width = b; c.height = h
    const g = c.getContext('2d')!
    g.fillStyle = achter; g.fillRect(0, 0, b, h)
    g.fillStyle = kleur; g.textAlign = 'center'; g.textBaseline = 'middle'
    regels.forEach((r, i) => {
      g.font = `${i === 0 ? 800 : 600} ${i === 0 ? h * 0.26 : h * 0.11}px Figtree, system-ui, sans-serif`
      g.fillText(r, b / 2, h * (regels.length === 1 ? 0.5 : 0.42 + i * 0.26))
    })
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 4
    return t
  }

  // ---------- motherboard ----------
  const bord = new THREE.Group()
  scene.add(bord)
  const pcb = blok(12, 0.16, 8.6, mat(KLEUR.bord, { roughness: 0.55 }), 0, 0, 0)
  bord.add(pcb)
  // Copper traces in a soft sage, and the bus between processor and memory as a bright band.
  const spoorMat = mat(KLEUR.moss, { roughness: 0.4, metalness: 0.3 })
  const rnd = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647) })()
  for (let i = 0; i < 46; i++) {
    const lang = 0.8 + rnd() * 3
    const horizontaal = rnd() > 0.5
    const x = -5.5 + rnd() * 11
    const z = -3.9 + rnd() * 7.8
    const hx = horizontaal ? lang / 2 : 0.02
    const hz = horizontaal ? 0.02 : lang / 2
    const s = blok(horizontaal ? lang : 0.035, 0.01, horizontaal ? 0.035 : lang, spoorMat, Math.max(-5.85 + hx, Math.min(5.85 - hx, x)), 0.085, Math.max(-4.15 + hz, Math.min(4.15 - hz, z)))
    s.castShadow = false
    bord.add(s)
  }
  const busMat = mat(KLEUR.sage, { roughness: 0.3, metalness: 0.4, emissive: KLEUR.zon, emissiveIntensity: 0 })
  for (let i = 0; i < 7; i++) {
    const s = blok(2.7, 0.012, 0.05, busMat, 0.35, 0.088, -1.4 + i * 0.22)
    s.castShadow = false
    bord.add(s)
  }
  const ssdBusMat = mat(KLEUR.sage, { roughness: 0.3, metalness: 0.4, emissive: KLEUR.zon, emissiveIntensity: 0 })
  for (let i = 0; i < 4; i++) {
    const s = blok(0.05, 0.012, 1.9, ssdBusMat, -2.2 + i * 0.2, 0.088, 1.45)
    s.castShadow = false
    bord.add(s)
  }

  // Small parts that make it read as a real board: capacitors, VRM heatsinks, I/O block, 24-pin.
  const capMat = mat(KLEUR.ink, { roughness: 0.35, metalness: 0.5 })
  const capTop = mat(KLEUR.metaal, { roughness: 0.3, metalness: 0.9 })
  for (let i = 0; i < 9; i++) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.42, 20), capMat)
    cap.position.set(-3.6 + (i % 3) * 0.34, 0.29, -3.1 + Math.floor(i / 3) * 0.34)
    cap.castShadow = true
    bord.add(cap)
    const dop = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.02, 20), capTop)
    dop.position.set(cap.position.x, 0.51, cap.position.z)
    bord.add(dop)
  }
  const koelMat = mat(KLEUR.metaal, { roughness: 0.35, metalness: 0.85 })
  for (let i = 0; i < 2; i++) {
    const vin = new THREE.Group()
    for (let f = 0; f < 7; f++) vin.add(blok(0.06, 0.55, 2.2, koelMat, f * 0.13, 0, 0))
    vin.position.set(i === 0 ? -4.4 : -1.85, 0.36, i === 0 ? -0.6 : -3.0)
    if (i === 1) vin.rotation.y = Math.PI / 2
    bord.add(vin)
  }
  bord.add(blok(1.3, 1.1, 3.4, mat(KLEUR.ink, { roughness: 0.5, metalness: 0.6 }), -5.3, 0.63, -1.6))
  const pin24 = blok(0.55, 0.45, 2.1, mat(KLEUR.cream, { roughness: 0.6 }), 5.45, 0.3, -0.4)
  bord.add(pin24)
  // Power LED: on until the power fails.
  const ledMat = new THREE.MeshStandardMaterial({ color: KLEUR.zon, emissive: KLEUR.zon, emissiveIntensity: 1.6 })
  bord.add(blok(0.14, 0.08, 0.14, ledMat, 5.3, 0.12, 3.8))

  // ---------- processor ----------
  const cpu = new THREE.Group()
  cpu.position.set(-1.6, 0.08, -0.4)
  cpu.add(blok(2.5, 0.14, 2.5, mat(0x2a2f2b, { roughness: 0.6 }), 0, 0.07, 0))
  cpu.add(blok(2.0, 0.1, 2.0, mat(KLEUR.moss, { roughness: 0.5 }), 0, 0.19, 0))
  const ihs = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.16, 1.62), [
    mat(KLEUR.metaal, { roughness: 0.32, metalness: 0.9 }), mat(KLEUR.metaal, { roughness: 0.32, metalness: 0.9 }),
    new THREE.MeshStandardMaterial({ map: tekstTextuur(['CPU', 'processor'], '#1F1D52', '#C9D3C4'), roughness: 0.35, metalness: 0.6 }),
    mat(KLEUR.metaal), mat(KLEUR.metaal, { roughness: 0.32, metalness: 0.9 }), mat(KLEUR.metaal, { roughness: 0.32, metalness: 0.9 }),
  ])
  ihs.position.y = 0.32
  ihs.castShadow = true
  cpu.add(ihs)
  // Socket lever.
  cpu.add(blok(0.06, 0.08, 2.4, mat(KLEUR.metaal, { metalness: 0.9, roughness: 0.3 }), 1.4, 0.12, 0))
  bord.add(cpu)

  // ---------- memory (two DIMMs) ----------
  const ram = new THREE.Group()
  ram.position.set(2.05, 0.08, -0.4)
  const chipsRam: THREE.MeshStandardMaterial[] = []
  for (let r = 0; r < 2; r++) {
    const x = r * 0.62
    ram.add(blok(0.34, 0.34, 5.4, mat(KLEUR.ink, { roughness: 0.5 }), x, 0.17, 0))
    ram.add(blok(0.06, 0.12, 0.3, mat(KLEUR.cream), x, 0.36, 2.72))
    const reep = new THREE.Group()
    reep.position.set(x, 1.05, 0)
    reep.add(blok(0.08, 1.25, 5.1, mat(KLEUR.moss, { roughness: 0.5 }), 0, 0, 0))
    reep.add(blok(0.085, 0.12, 4.9, mat(KLEUR.zon, { metalness: 0.9, roughness: 0.25 }), 0, -0.58, 0))
    for (const kant of [-1, 1]) {
      for (let c = 0; c < 8; c++) {
        const m = new THREE.MeshStandardMaterial({ color: 0x23282a, roughness: 0.45, metalness: 0.2, emissive: KLEUR.zon, emissiveIntensity: 0 })
        chipsRam.push(m)
        const chip = blok(0.05, 0.46, 0.5, m, kant * 0.06, 0.12, -2.15 + c * 0.615)
        reep.add(chip)
      }
    }
    const sticker = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.38), new THREE.MeshStandardMaterial({ map: tekstTextuur(['RAM'], '#1F1D52', '#FBF7EC', 256, 64), roughness: 0.8 }))
    sticker.position.set(0.091, 0.42, 1.1)
    sticker.rotation.y = Math.PI / 2
    reep.add(sticker)
    ram.add(reep)
  }
  bord.add(ram)

  // ---------- storage (M.2 SSD) ----------
  const ssd = new THREE.Group()
  ssd.position.set(-1.9, 0.08, 2.75)
  ssd.add(blok(0.5, 0.2, 1.0, mat(KLEUR.ink, { roughness: 0.5 }), -1.85, 0.1, 0))
  ssd.add(blok(3.6, 0.07, 0.9, mat(KLEUR.moss, { roughness: 0.5 }), 0.1, 0.16, 0))
  const chipsSsd: THREE.MeshStandardMaterial[] = []
  for (let c = 0; c < 3; c++) {
    const m = new THREE.MeshStandardMaterial({ color: 0x23282a, roughness: 0.45, metalness: 0.2, emissive: KLEUR.zon, emissiveIntensity: 0.35 })
    chipsSsd.push(m)
    ssd.add(blok(c === 0 ? 0.7 : 0.9, 0.07, 0.72, m, -1.05 + c * 1.05, 0.23, 0))
  }
  const ssdSticker = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.6), new THREE.MeshStandardMaterial({ map: tekstTextuur(['SSD', 'opslag'], '#1F1D52', '#FBF7EC', 256, 160), roughness: 0.8 }))
  ssdSticker.rotation.x = -Math.PI / 2
  ssdSticker.position.set(1.45, 0.205, 0)
  ssd.add(ssdSticker)
  ssd.add(blok(0.18, 0.12, 0.18, mat(KLEUR.metaal, { metalness: 0.9, roughness: 0.3 }), 2.0, 0.12, 0))
  bord.add(ssd)

  // ---------- picking ----------
  const delen: [Deel, THREE.Object3D][] = [['processor', cpu], ['werkgeheugen', ram], ['opslag', ssd]]
  const ankers: Record<Deel, THREE.Vector3> = {
    processor: new THREE.Vector3(-1.6, 0.9, -0.4),
    werkgeheugen: new THREE.Vector3(2.36, 2.1, -0.4),
    opslag: new THREE.Vector3(-1.9, 0.2, 3.3),
  }
  const ray = new THREE.Raycaster()
  const muis = new THREE.Vector2()
  const raak = (e: PointerEvent): Deel | null => {
    const r = renderer!.domElement.getBoundingClientRect()
    muis.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(muis, camera)
    for (const hit of ray.intersectObjects(delen.map(([, o]) => o), true)) {
      let o: THREE.Object3D | null = hit.object
      while (o) { const d = delen.find(([, g]) => g === o); if (d) return d[0]; o = o.parent }
    }
    return null
  }
  let neer = { x: 0, y: 0 }
  const onDown = (e: PointerEvent) => { neer = { x: e.clientX, y: e.clientY } }
  const onUp = (e: PointerEvent) => {
    if (Math.hypot(e.clientX - neer.x, e.clientY - neer.y) > 5) return
    const d = raak(e)
    if (d) kies(d)
  }
  const onMove = (e: PointerEvent) => { renderer!.domElement.style.cursor = raak(e) ? 'pointer' : 'grab' }
  renderer.domElement.addEventListener('pointerdown', onDown)
  renderer.domElement.addEventListener('pointerup', onUp)
  renderer.domElement.addEventListener('pointermove', onMove)
  opruimen.push(() => {
    renderer?.domElement.removeEventListener('pointerdown', onDown)
    renderer?.domElement.removeEventListener('pointerup', onUp)
    renderer?.domElement.removeEventListener('pointermove', onMove)
  })

  // ---------- data packets ----------
  const pakMat = new THREE.MeshStandardMaterial({ color: KLEUR.zon, emissive: KLEUR.zon, emissiveIntensity: 1.4, roughness: 0.3 })
  const pakGeo = new THREE.SphereGeometry(0.11, 16, 12)
  const pakken = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(pakGeo, pakMat); m.visible = false; scene.add(m); return m })
  const vanSsd = new THREE.CatmullRomCurve3([new THREE.Vector3(-1.9, 0.45, 2.75), new THREE.Vector3(-0.2, 1.4, 1.8), new THREE.Vector3(2.36, 1.95, 0.6)])
  const cpuRam = new THREE.CatmullRomCurve3([new THREE.Vector3(-1.3, 0.55, -0.6), new THREE.Vector3(0.4, 0.9, -0.9), new THREE.Vector3(2.0, 1.5, -0.6)])

  // ---------- state per step ----------
  let doelGloed = 0 // how many RAM chips are lit
  let gloed = 0
  const toon = (stap: number) => {
    doelGloed = stap === 0 || stap === 4 ? 0 : stap === 1 ? 12 : stap === 2 ? 22 : 32
    const aan = stap !== 4
    ledMat.emissiveIntensity = aan ? 1.6 : 0
    hemi.intensity = aan ? 1.1 : 0.35
    zon.intensity = aan ? 2.2 : 0.45
    uit.value = !aan
    chipsSsd.forEach((m) => { m.emissiveIntensity = aan ? 0.35 : 0 })
    busMat.emissiveIntensity = stap === 3 ? 0.9 : 0
    ssdBusMat.emissiveIntensity = stap === 1 || stap === 2 ? 0.9 : 0
    if (stil) gloed = doelGloed
  }
  toon(n.value)
  const stop = watch(n, toon)
  opruimen.push(stop)

  // ---------- loop ----------
  const begin = klok()
  const v = new THREE.Vector3()
  const loop = () => {
    frame = requestAnimationFrame(loop)
    if (!zichtbaar) return
    const t = (klok() - begin) / 1000
    controls!.update()
    gloed += (doelGloed - gloed) * (stil ? 1 : 0.06)
    chipsRam.forEach((m, i) => { m.emissiveIntensity = i < Math.round(gloed) ? 0.55 : 0 })
    const stap = n.value
    pakken.forEach((p, i) => {
      const pad = stap === 1 || stap === 2 ? vanSsd : stap === 3 ? cpuRam : null
      p.visible = !!pad
      if (!pad) return
      let f = stil ? (i + 0.5) / pakken.length : ((t * 0.35 + i / pakken.length) % 1)
      if (stap === 3 && i % 2) f = 1 - f // both ways: addresses out, contents back
      pad.getPointAt(f, p.position)
    })
    for (const d of Object.keys(ankers) as Deel[]) {
      v.copy(ankers[d]).project(camera)
      labels.value[d] = { x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, zicht: v.z < 1 }
    }
    renderer!.render(scene, camera)
  }
  loop()
  io = new IntersectionObserver(([e]) => { zichtbaar = e.isIntersecting })
  io.observe(el)

  opruimen.push(() => {
    scene.traverse((o) => {
      const m = o as THREE.Mesh
      m.geometry?.dispose?.()
      const ms = Array.isArray(m.material) ? m.material : m.material ? [m.material] : []
      ms.forEach((x) => { (x as THREE.MeshStandardMaterial).map?.dispose(); x.dispose() })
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
  <div class="c3">
    <div ref="doek" class="c3-doek" :class="{ 'is-uit': uit }">
      <div v-for="d in (['processor', 'werkgeheugen', 'opslag'] as const)" :key="d" class="c3-label" :class="{ 'is-gekozen': gekozen === d, 'is-onder': d === 'opslag' }"
        :style="{ left: `${labels[d].x}px`, top: `${labels[d].y}px`, opacity: labels[d].zicht ? 1 : 0 }">
        <b>{{ UITLEG[d].naam }}</b>
        <template v-if="d === 'werkgeheugen'">
          <span v-for="x in werk" :key="x" class="c3-ding" :class="{ 'is-nieuw': x.includes('nieuwe') }">{{ x }}</span>
          <span v-if="n === 4" class="c3-leeg">leeg</span>
        </template>
        <template v-if="d === 'opslag'">
          <span v-for="x in opslag" :key="x" class="c3-ding">{{ x }}</span>
        </template>
      </div>
      <p class="c3-hulp">Sleep om te draaien, scroll om te zoomen, klik op een onderdeel.</p>
    </div>
    <div class="c3-onder">
      <div class="c3-knoppen">
        <button v-for="d in (['processor', 'werkgeheugen', 'opslag'] as const)" :key="d" class="les-knop" :class="{ 'is-stil': gekozen !== d }" @click.stop="kies(d)">{{ UITLEG[d].naam }}</button>
      </div>
      <p v-if="gekozen" class="c3-uitleg"><b>{{ UITLEG[gekozen].naam }}.</b> {{ UITLEG[gekozen].tekst }} <em>{{ UITLEG[gekozen].stroom }}</em></p>
      <p v-else class="c3-tekst">{{ tekst }}</p>
    </div>
  </div>
</template>

<style>
.c3 { width: 880px; margin-top: 4px; }
.c3-doek { position: relative; width: 880px; height: 400px; border-radius: var(--r-sm); overflow: hidden;
  background: radial-gradient(ellipse at 50% 35%, #fbf8ef 0%, var(--c-cream) 55%, #e9e1cc 100%); }
.c3-doek canvas { display: block; cursor: grab; touch-action: none; }
.c3-doek canvas:active { cursor: grabbing; }
.c3-doek[data-geen-webgl]::after { content: 'Je browser kan dit 3D-beeld niet tonen.'; position: absolute; inset: 0; display: grid; place-items: center; font-size: 22px; color: var(--c-moss); }
.c3-label { position: absolute; transform: translate(-50%, -100%); pointer-events: none; display: flex; flex-direction: column; align-items: center; gap: 4px;
  transition: opacity 0.2s ease; }
.c3-label.is-onder { transform: translate(-50%, 8px); flex-direction: column-reverse; }
.c3-doek.is-uit { background: radial-gradient(ellipse at 50% 35%, #5b6258 0%, #3a403a 60%, #262a26 100%); }
.c3-doek.is-uit .c3-hulp { color: var(--c-sage); }
.c3-doek { transition: background 0.6s ease; }
.c3-label b { background: var(--c-forest); color: var(--c-cream); font-size: 17px; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap; box-shadow: 0 2px 6px rgb(0 0 0 / 0.18); }
.c3-label.is-gekozen b { background: var(--c-sunflower); color: var(--c-ink); }
.c3-ding { background: var(--c-cream); color: var(--c-forest); border: 2px solid var(--c-forest); font-size: 15px; font-weight: 700; padding: 1px 8px; border-radius: 6px; white-space: nowrap; }
.c3-ding.is-nieuw { background: var(--c-sunflower); border-color: var(--c-sunflower); color: var(--c-ink); }
.c3-leeg { font-size: 15px; font-weight: 700; color: var(--c-moss); background: var(--c-cream); padding: 1px 8px; border-radius: 6px; }
.c3-hulp { position: absolute; left: 14px; bottom: 8px; margin: 0; font-size: 14px; color: var(--c-moss); pointer-events: none; }
.c3-onder { display: flex; gap: 20px; align-items: flex-start; margin-top: 14px; }
.c3-knoppen { display: flex; flex-direction: column; gap: 8px; flex: none; }
.c3-knoppen .les-knop { min-width: 170px; }
.slidev-layout p.c3-tekst, .slidev-layout p.c3-uitleg { margin: 0; font-size: 22px; line-height: 1.35; max-width: none; }
.c3-uitleg em { font-style: normal; font-weight: 700; color: var(--c-moss); }
@container dia (max-width: 700px) {
  .c3 { width: 100%; }
  .c3-doek { width: 100%; height: 340px; }
  .c3-doek canvas { position: absolute; inset: 0; width: 100% !important; height: 100% !important; }
  .c3-label b { font-size: 16px; padding: 2px 8px; }
  .c3-ding, .c3-leeg { font-size: 16px; padding: 0 6px; }
  .c3-hulp { font-size: 16px; left: 10px; right: 10px; bottom: 6px; line-height: 1.2; }
  .c3-onder { flex-direction: column; gap: 12px; }
  .c3-knoppen { flex-direction: row; flex-wrap: wrap; }
  .c3-knoppen .les-knop { min-width: 0; padding: 10px 14px; }
}
</style>
