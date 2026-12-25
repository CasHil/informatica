<script setup lang="ts">
/**
 * Dezelfde vier noten als notenschrift en als geluidsgolf. Het notenschrift beschrijft wat je moet
 * spelen (toonhoogte en lengte), zoals een vectortekening vormen beschrijft. Een opname bewaart het
 * geluid zelf als samples, zoals een bitmap pixels bewaart. Eén klik per stap; de component zegt zelf
 * in een zin wat er gebeurt. Zet `clicks: 4` op de slide. De knop Luister speelt de noten af.
 *
 *   <NotenGolf />
 *
 * Stap 0: het notenschrift. Stap 1: de golf die de noten maken. Stap 2: de golf als samples.
 * Stap 3: wat elke manier bewaart en wat ze kwijtraken. Stap 4: hoeveel ruimte ze innemen.
 * De tijd in de tekening is sterk samengeperst: de verhouding tussen de toonhoogtes klopt.
 */
import { computed, inject, onBeforeUnmount, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))
const snelheid = inject<Ref<number>>(Symbol.for('vis-snelheid'), ref(1))

// Vier noten op een notenbalk met de G-sleutel: C4, E4, G4 en C5. `y` is de plek op de balk.
const NOTEN = [
  { naam: 'C', hoogte: 261.63, dur: 0.5, y: 70, stem: 'op', rond: false },
  { naam: 'E', hoogte: 329.63, dur: 0.5, y: 60, stem: 'op', rond: false },
  { naam: 'G', hoogte: 392.0, dur: 0.5, y: 50, stem: 'op', rond: false },
  { naam: 'C', hoogte: 523.25, dur: 1.0, y: 35, stem: 'neer', rond: true },
]
const totaal = NOTEN.reduce((s, n) => s + n.dur, 0)
const X0 = 84, BREED = 500
const start = NOTEN.map((_, i) => NOTEN.slice(0, i).reduce((s, n) => s + n.dur, 0))
const xVan = (t: number) => X0 + (t / totaal) * BREED

// Golf: elke noot is een sinus; de tijd is samengeperst (SCHAAL bepaalt hoeveel trillingen er in de tekening passen).
const SCHAAL = 30
const GOLF_Y = 150, AMP = 24
function golfY(t: number) {
  let i = NOTEN.length - 1
  for (let k = 0; k < NOTEN.length; k++) if (t < start[k] + NOTEN[k].dur) { i = k; break }
  return GOLF_Y - AMP * Math.sin(2 * Math.PI * (NOTEN[i].hoogte / SCHAAL) * (t - start[i]))
}
const golfPad = computed(() => {
  const pts: string[] = []
  const stappen = BREED * 2
  for (let s = 0; s <= stappen; s++) {
    const t = (s / stappen) * totaal
    pts.push(`${xVan(t).toFixed(1)},${golfY(t).toFixed(1)}`)
  }
  return pts.join(' ')
})
const stippen = computed(() => {
  const uit: { x: number; y: number }[] = []
  for (let x = X0; x <= X0 + BREED; x += 4) {
    const t = ((x - X0) / BREED) * totaal
    uit.push({ x, y: golfY(Math.min(t, totaal - 1e-6)) })
  }
  return uit
})

const nl = new Intl.NumberFormat('nl-NL')
const SAMPLES_PER_SEC = 44100
const BYTES_PER_SAMPLE = 2
const gegevens = NOTEN.length * 2
const samples = totaal * SAMPLES_PER_SEC
const opnameBytes = samples * BYTES_PER_SAMPLE
const lengte = (d: number) => (d === 1 ? 'half' : 'kwart')

const zeg = computed(() => {
  switch (stap.value) {
    case 0:
      return `Dit is notenschrift: ${NOTEN.length} noten. Per noot staat er hoe hoog hij klinkt en hoe lang hij duurt. Er staat niet hoe het klinkt: dat beslist degene die speelt. Klik op Luister om de noten te horen.`
    case 1:
      return 'Speel je deze noten, dan trilt de lucht in een golf. Hoe hoger de toon, hoe sneller de golf op en neer gaat: de laatste noot, een octaaf hoger dan de eerste, trilt twee keer zo snel. De tijd staat hier sterk samengeperst.'
    case 2:
      return `Een opname beschrijft geen noten maar meet de golf: elke stip is een sample. De tekening heeft er maar een paar, een echte opname meet ${nl.format(SAMPLES_PER_SEC)} keer per seconde. Voor ${String(totaal).replace('.', ',')} seconden zijn dat ${nl.format(samples)} samples.`
    case 3:
      return 'Beide bewaren iets anders. Het notenschrift bewaart wat er gespeeld moet worden en laat de uitvoering vrij. De opname bewaart precies dit geluid, met alles erop en eraan, maar niet welke noten het zijn.'
    default:
      return `Het notenschrift is ${gegevens} gegevens, de opname ${nl.format(opnameBytes)} bytes. Daar staat tegenover dat een opname elk geluid kan bewaren, ook een hond die blaft.`
  }
})

// Luisteren: de noten als zuivere sinustonen met de Web Audio API.
const speelt = ref<number | null>(null)
let ctx: AudioContext | null = null
const timers: ReturnType<typeof setTimeout>[] = []
function stopAlles() {
  timers.splice(0).forEach(clearTimeout)
  speelt.value = null
  if (ctx) { ctx.close().catch(() => {}); ctx = null }
}
function speelNoot(geluid: AudioContext, i: number, v: number) {
  const n = NOTEN[i]
  const t0 = geluid.currentTime + 0.05 + start[i] / v
  const d = n.dur / v
  const osc = geluid.createOscillator()
  const g = geluid.createGain()
  osc.frequency.value = n.hoogte
  g.gain.setValueAtTime(0, t0)
  g.gain.linearRampToValueAtTime(0.25, t0 + 0.02)
  g.gain.setValueAtTime(0.25, t0 + d - 0.05)
  g.gain.linearRampToValueAtTime(0, t0 + d)
  osc.connect(g).connect(geluid.destination)
  osc.start(t0)
  osc.stop(t0 + d + 0.02)
  timers.push(setTimeout(() => { speelt.value = i }, (0.05 + start[i] / v) * 1000))
}
function luister() {
  stopAlles()
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const geluid = new AC()
    ctx = geluid
    const v = Math.max(0.25, snelheid.value || 1)
    NOTEN.forEach((_, i) => speelNoot(geluid, i, v))
    timers.push(setTimeout(stopAlles, (0.1 + totaal / v) * 1000))
  } catch {
    speelt.value = null
  }
}
onBeforeUnmount(stopAlles)
</script>

<template>
  <div class="ng">
    <svg class="ng-svg" viewBox="0 0 620 185" role="img" aria-label="Vier noten als notenschrift, de golf en de samples">
      <!-- notenbalk -->
      <g stroke="#1F1D52" stroke-width="1">
        <line v-for="l in 5" :key="l" :x1="X0 - 70" :x2="X0 + BREED + 10" :y1="20 + (l - 1) * 10" :y2="20 + (l - 1) * 10" />
      </g>
      <text :x="X0 - 62" y="58" class="ng-sleutel" fill="#1F1D52">&#x1D11E;</text>
      <g v-for="(n, i) in NOTEN" :key="i" :class="{ 'is-speelt': speelt === i }">
        <line v-if="n.y === 70" :x1="xVan(start[i]) - 10" :x2="xVan(start[i]) + 10" y1="70" y2="70" stroke="#1F1D52" />
        <ellipse :cx="xVan(start[i]) + 4" :cy="n.y" rx="6.5" ry="5"
          :fill="n.rond ? '#FBF7EC' : (speelt === i ? '#F2B705' : '#1F1D52')" stroke="#1F1D52" stroke-width="1.8"
          :transform="`rotate(-20 ${xVan(start[i]) + 4} ${n.y})`" />
        <line v-if="n.stem === 'op'" :x1="xVan(start[i]) + 10" :x2="xVan(start[i]) + 10" :y1="n.y - 1" :y2="n.y - 32" stroke="#1F1D52" stroke-width="1.6" />
        <line v-else :x1="xVan(start[i]) - 2" :x2="xVan(start[i]) - 2" :y1="n.y + 1" :y2="n.y + 30" stroke="#1F1D52" stroke-width="1.6" />
        <text :x="xVan(start[i]) + 4" y="95" text-anchor="middle" class="ng-nm" fill="#1F1D52">{{ n.naam }}</text>
        <text :x="xVan(start[i]) + 4" y="108" text-anchor="middle" class="ng-dur" fill="#4A4880">{{ lengte(n.dur) }}</text>
      </g>

      <!-- golf -->
      <g v-if="stap >= 1">
        <g stroke="#D6D3E8" stroke-dasharray="3 3">
          <line v-for="(n, i) in NOTEN" :key="i" :x1="xVan(start[i])" :x2="xVan(start[i])" y1="100" y2="180" />
        </g>
        <line :x1="X0" :x2="X0 + BREED" :y1="GOLF_Y" :y2="GOLF_Y" stroke="#D6D3E8" />
        <polyline :points="golfPad" fill="none" stroke="#1F1D52" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g v-if="stap >= 2" fill="#F2B705" stroke="#1F1D52" stroke-width="0.8">
        <circle v-for="(p, i) in stippen" :key="i" :cx="p.x" :cy="p.y" r="2.6" />
      </g>
    </svg>

    <div class="ng-knoppen">
      <button class="les-knop" @click.stop="luister">{{ speelt === null ? 'Luister' : 'Speelt …' }}</button>
    </div>

    <div v-if="stap >= 3" class="ng-kaarten">
      <section class="ng-kaart">
        <h4>Notenschrift <span>(een beschrijving)</span></h4>
        <p><b>Bewaart:</b> welke noten, hoe hoog en hoe lang.</p>
        <p><b>Kwijt:</b> hoe het klinkt, door wie het gespeeld wordt, hoe zacht of hard.</p>
        <p v-if="stap >= 4" class="ng-grootte">{{ NOTEN.length }} noten × 2 gegevens = <b>{{ gegevens }} gegevens</b></p>
      </section>
      <section class="ng-kaart">
        <h4>Opname <span>(samples)</span></h4>
        <p><b>Bewaart:</b> precies dit geluid, met klankkleur en alles wat er te horen was.</p>
        <p><b>Kwijt:</b> welke noten het zijn; je kunt niet zomaar één noot veranderen.</p>
        <p v-if="stap >= 4" class="ng-grootte">{{ String(totaal).replace('.', ',') }} s × {{ nl.format(SAMPLES_PER_SEC) }} × {{ BYTES_PER_SAMPLE }} bytes = <b>{{ nl.format(opnameBytes) }} bytes</b></p>
      </section>
    </div>

    <p class="ng-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.ng { margin-top: 4px; }
.ng-svg { display: block; width: 100%; max-width: 540px; height: auto; }
svg.ng-svg text.ng-sleutel { font-size: 46px; font-family: serif; }
svg.ng-svg text.ng-nm { font-size: 13px; font-weight: 700; font-family: inherit; }
svg.ng-svg text.ng-dur { font-size: 10px; font-family: inherit; }
.ng-knoppen { margin: 0 0 4px; }
.ng-knoppen .les-knop { padding: 4px 16px; font-size: 16px; }
.ng-kaarten { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; }
.ng-kaart { background: #F3EDDD; border-radius: var(--r-sm); padding: 6px 12px 8px; }
.slidev-layout .ng-kaart h4 { margin: 0; font-size: 18px; font-weight: 800; color: var(--c-forest); }
.ng-kaart h4 span { font-weight: 500; font-size: 14px; color: var(--c-moss); }
.slidev-layout .ng-kaart p { font-size: 14px; margin: 3px 0 0; line-height: 1.25; }
.slidev-layout .ng-kaart p.ng-grootte { color: var(--c-moss); font-variant-numeric: tabular-nums; }
.slidev-layout p.ng-zeg { font-size: 16px; margin: 6px 0 0; line-height: 1.3; min-height: 3.6em; }
@container dia (max-width: 700px) {
  .ng-svg { max-width: 100%; }
  svg.ng-svg text.ng-nm { font-size: 23px; }
  svg.ng-svg text.ng-dur { font-size: 23px; transform: translateY(10px); }
  .ng-knoppen .les-knop { min-height: 34px; padding: 4px 20px; }
  .ng-kaart h4 span { font-size: 16px; }
  .slidev-layout .ng-kaart p { font-size: 16px; }
}
</style>
