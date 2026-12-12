<script setup lang="ts">
/**
 * Een knop die wordt ingedrukt, en twee manieren om dat te merken. Bij polling kijkt het programma
 * om de zoveel tijd of de knop is ingedrukt; een druk die tussen twee keer kijken valt, mist het
 * programma of ziet het te laat. Bij een interrupt onderbreekt de hardware het programma op het
 * moment van de druk en draait meteen de bijbehorende functie. Het beeld hangt alleen af van het
 * kliknummer; wat gemist of laat is volgt uit de tijden hieronder.
 *
 *   <PollingInterrupt />      zet `clicks: 4` op de slide
 *   Props: pauze (seconden tussen twee keer kijken bij polling)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ pauze?: number; at?: number }>(), { pauze: 1, at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 4
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const EIND = 6
/** Wanneer de knop is ingedrukt: van, tot (seconden). */
const DRUKKEN = [
  { van: 1.3, tot: 1.5 },
  { van: 2.6, tot: 3.4 },
  { van: 4.2, tot: 4.3 },
]
const kijkmomenten = computed(() => {
  const uit: number[] = []
  for (let t = props.pauze; t <= EIND + 1e-9; t = Math.round((t + props.pauze) * 1000) / 1000) uit.push(t)
  return uit
})
/** Per druk: het eerste kijkmoment dat de knop nog ingedrukt is, of null als hij gemist is. */
const polling = computed(() => DRUKKEN.map((d) => {
  const k = kijkmomenten.value.find((t) => t >= d.van && t <= d.tot)
  return { ...d, gezien: k ?? null, laat: k === undefined ? null : Math.round((k - d.van) * 1000) }
}))
const gemist = computed(() => polling.value.filter((p) => p.gezien === null).length)
const fmt = (x: number) => new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 2 }).format(x)

const B = 860, L = 150, R = 14
const X = (t: number) => L + (t / EIND) * (B - L - R)
const RIJEN = { knop: 28, polling: 112, interrupt: 196 }

const tekst = computed(() => {
  const s = stap.value
  const g = gemist.value
  if (s === 0) return `Het programma moet de knop merken. Hierboven zie je wanneer de knop wordt ingedrukt: drie keer, de eerste en laatste maar heel kort. De tijdlijn loopt van 0 tot ${EIND} seconden.`
  if (s === 1) return `Polling: het programma doet iets anders en kijkt elke ${fmt(props.pauze)} s even of de knop is ingedrukt. Dat zijn de streepjes op de middelste rij. Tussen twee keer kijken ziet het programma niets.`
  if (s === 2) {
    const per = polling.value.map((p, i) => `druk ${i + 1}: ${p.gezien === null ? 'gemist, want de knop was al los toen het programma keek' : `gezien, maar pas ${p.laat} ms na het indrukken`}`)
    return `Resultaat van polling: ${per.join('; ')}.`
  }
  if (s === 3) return 'Interrupt: de hardware merkt de druk zelf op en onderbreekt het programma op dat moment. Het programma draait meteen de functie voor de knop, en gaat daarna verder waar het was. De onderste rij laat zien: elke druk, op het moment zelf.'
  return `Vergelijking: polling mist ${g} van de 3 drukken en reageert op de rest te laat. Een interrupt reageert op alle 3 binnen een paar duizendste seconde. Daarom gebruik je een interrupt voor iets dat nooit gemist mag worden, zoals een noodstop.`
})
</script>

<template>
  <div class="pi">
    <svg :viewBox="`0 0 ${B} 280`" class="pi-svg" role="img" aria-label="Tijdlijn: drukken op een knop, polling en interrupt">
      <g class="pi-as">
        <template v-for="s in EIND + 1" :key="s">
          <line :x1="X(s - 1)" :x2="X(s - 1)" y1="8" y2="232" class="pi-raster" />
          <text :x="X(s - 1)" y="256" text-anchor="middle">{{ s - 1 }}</text>
        </template>
        <text :x="(L + B - R) / 2" y="276" text-anchor="middle">tijd in seconden</text>
      </g>
      <text x="8" :y="RIJEN.knop + 28" class="pi-rij">Knop</text>
      <text x="8" :y="RIJEN.polling + 28" class="pi-rij">Polling</text>
      <text x="8" :y="RIJEN.interrupt + 28" class="pi-rij">Interrupt</text>
      <line :x1="L" :x2="B - R" :y1="RIJEN.polling + 24" :y2="RIJEN.polling + 24" class="pi-lijn" />
      <line :x1="L" :x2="B - R" :y1="RIJEN.interrupt + 24" :y2="RIJEN.interrupt + 24" class="pi-lijn" />
      <rect v-for="(d, i) in DRUKKEN" :key="`d${i}`" :x="X(d.van)" :y="RIJEN.knop" :width="Math.max(5, X(d.tot) - X(d.van))" height="28" class="pi-druk" rx="3" />
      <text v-for="(d, i) in DRUKKEN" :key="`n${i}`" :x="X(d.van)" :y="RIJEN.knop - 4" class="pi-nr">druk {{ i + 1 }}</text>
      <template v-if="stap >= 1">
        <line v-for="t in kijkmomenten" :key="t" :x1="X(t)" :x2="X(t)" :y1="RIJEN.polling + 8" :y2="RIJEN.polling + 40" class="pi-kijk" />
      </template>
      <template v-if="stap >= 2">
        <g v-for="(p, i) in polling" :key="`p${i}`">
          <template v-if="p.gezien === null">
            <text :x="X(p.van) + 3" :y="RIJEN.polling - 2" class="pi-mis">gemist</text>
          </template>
          <template v-else>
            <line :x1="X(p.van)" :x2="X(p.gezien)" :y1="RIJEN.polling + 24" :y2="RIJEN.polling + 24" class="pi-laat" />
            <circle :cx="X(p.gezien)" :cy="RIJEN.polling + 24" r="7" class="pi-ok" />
            <text :x="X(p.gezien) + 10" :y="RIJEN.polling - 2" class="pi-ok-tekst">gezien na {{ p.laat }} ms</text>
          </template>
        </g>
      </template>
      <template v-if="stap >= 3">
        <g v-for="(d, i) in DRUKKEN" :key="`i${i}`">
          <circle :cx="X(d.van)" :cy="RIJEN.interrupt + 24" r="8" class="pi-ok" />
          <text :x="X(d.van) + 12" :y="RIJEN.interrupt + 14" class="pi-ok-tekst">direct</text>
        </g>
      </template>
    </svg>
    <p class="pi-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.pi { width: 860px; max-width: 100%; margin-top: 4px; }
.pi-svg { width: 100%; height: auto; display: block; }
.pi-as text { font-size: 15px; fill: rgb(27 31 28 / 0.65); }
.pi-raster { stroke: rgb(27 31 28 / 0.1); stroke-width: 1; }
.pi-rij { font-size: 18px; font-weight: 800; fill: var(--c-forest); }
.pi-nr { font-size: 14px; fill: rgb(27 31 28 / 0.7); }
.pi-lijn { stroke: rgb(27 31 28 / 0.3); stroke-width: 2; }
.pi-druk { fill: var(--c-sunflower); stroke: var(--c-ink); stroke-width: 1.5; }
.pi-kijk { stroke: var(--c-forest); stroke-width: 3; }
.pi-laat { stroke: #d62828; stroke-width: 4; }
.pi-ok { fill: #3f6a4b; stroke: var(--c-cream); stroke-width: 2; }
.pi-ok-tekst { font-size: 15px; font-weight: 700; fill: #3f6a4b; }
.pi-mis { font-size: 17px; font-weight: 800; fill: #d62828; }
.pi-tekst { margin: 6px 0 0; font-size: 19px; line-height: 1.4; min-height: 4.3em; }
</style>
