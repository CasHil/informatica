<script setup lang="ts">
/**
 * Een onzekere instelling geeft een band van uitkomsten. Algengroei met groei
 * 0,5 als beste schatting; je weet alleen dat groei tussen 0,45 en 0,55 ligt.
 *
 *   klik 0: de lijn voor 0,5
 *   klik 1: de lijn voor 0,45 (laagste groei)
 *   klik 2: de lijn voor 0,55 (hoogste groei)
 *   klik 3: de band ertussen en de uitkomst als bereik
 *
 * Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  stappen?: number
  start?: number
  maximum?: number
  laag?: number
  midden?: number
  hoog?: number
  at?: number
}>(), { stappen: 12, start: 10, maximum: 1000, laag: 0.45, midden: 0.5, hoog: 0.55, at: 1 })

function simuleer(groei: number): number[] {
  const rij = [props.start]
  let n = props.start
  for (let s = 0; s < props.stappen; s++) {
    n = n + groei * n * (1 - n / props.maximum)
    rij.push(n)
  }
  return rij
}
const rijLaag = computed(() => simuleer(props.laag))
const rijMid = computed(() => simuleer(props.midden))
const rijHoog = computed(() => simuleer(props.hoog))

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const B = 560
const H = 300
const L = 46
const T = 14
const R = 90
const bodem = 36
const yMax = computed(() => Math.max(...rijHoog.value) * 1.08)
function x(i: number) { return L + (i / props.stappen) * (B - L - R) }
function y(w: number) { return T + (1 - w / yMax.value) * (H - T - bodem) }
function pad(r: number[]) { return r.map((w, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(w).toFixed(1)}`).join(' ') }
const bandPad = computed(() => {
  const boven = rijHoog.value.map((w, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(w).toFixed(1)}`).join(' ')
  const onder = [...rijLaag.value].map((w, i) => `L${x(i).toFixed(1)},${y(w).toFixed(1)}`).toReversed().join(' ')
  return `${boven} ${onder} Z`
})
const eind = (r: number[]) => Math.round(r[props.stappen])
const zin = computed(() => {
  if (stap.value === 0) return `Met groei ${String(props.midden).replace('.', ',')}: ${eind(rijMid.value)} algen na ${props.stappen} dagen.`
  if (stap.value === 1) return `Met groei ${String(props.laag).replace('.', ',')}: ${eind(rijLaag.value)} algen.`
  if (stap.value === 2) return `Met groei ${String(props.hoog).replace('.', ',')}: ${eind(rijHoog.value)} algen.`
  return `Antwoord: tussen ${eind(rijLaag.value)} en ${eind(rijHoog.value)} algen.`
})
</script>

<template>
  <div class="band">
    <svg :viewBox="`0 0 ${B} ${H}`" class="band-svg" role="img" aria-label="Band van uitkomsten">
      <line :x1="L" :y1="T" :x2="L" :y2="H - bodem" class="band-as" />
      <line :x1="L" :y1="H - bodem" :x2="B - R + 10" :y2="H - bodem" class="band-as" />
      <text :x="L" :y="H - bodem + 24" class="band-tik" text-anchor="middle">0</text>
      <text :x="x(props.stappen)" :y="H - bodem + 24" class="band-tik" text-anchor="middle">{{ props.stappen }}</text>
      <text :x="(L + x(props.stappen)) / 2" :y="H - 4" class="band-tik" text-anchor="middle">dagen</text>
      <path :d="bandPad" class="band-vlak" :class="{ 'is-aan': stap >= 3 }" />
      <path :d="pad(rijLaag)" class="band-lijn band-rand" :class="{ 'is-aan': stap >= 1 }" />
      <path :d="pad(rijHoog)" class="band-lijn band-rand" :class="{ 'is-aan': stap >= 2 }" />
      <path :d="pad(rijMid)" class="band-lijn band-mid" />
      <text :x="x(props.stappen) + 8" :y="y(rijMid[props.stappen]) + 5" class="band-label">{{ eind(rijMid) }}</text>
      <text :x="x(props.stappen) + 8" :y="y(rijLaag[props.stappen]) + 18" class="band-label band-rand-label" :class="{ 'is-aan': stap >= 1 }">{{ eind(rijLaag) }}</text>
      <text :x="x(props.stappen) + 8" :y="y(rijHoog[props.stappen]) - 4" class="band-label band-rand-label" :class="{ 'is-aan': stap >= 2 }">{{ eind(rijHoog) }}</text>
    </svg>
    <p class="band-zin">{{ zin }}</p>
  </div>
</template>

<style>
.band { margin-top: 4px; }
.band-svg { width: 560px; height: 300px; display: block; }
.band-as { stroke: var(--c-moss); stroke-width: 2; }
.band-tik { font-size: 16px; fill: var(--c-moss); }
.band-lijn { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.band-mid { stroke: var(--c-forest); stroke-width: 5; }
.band-rand { stroke: var(--c-moss); stroke-width: 3; opacity: 0; transition: opacity 0.4s ease; }
.band-rand.is-aan { opacity: 1; }
.band-vlak { fill: var(--c-sunflower); opacity: 0; transition: opacity 0.5s ease; }
.band-vlak.is-aan { opacity: 0.55; }
.band-label { font-size: 18px; font-weight: 700; fill: var(--c-forest); font-variant-numeric: tabular-nums; }
.band-rand-label { opacity: 0; transition: opacity 0.4s ease; fill: var(--c-moss); }
.band-rand-label.is-aan { opacity: 1; }
.slidev-layout p.band-zin { margin-top: 6px; font-size: var(--t-body); min-height: 1.4em; }
@container dia (max-width: 700px) {
.band-svg { width: 100%; height: auto; }
.band-tik { font-size: 21px; }
.band-label { font-size: 22px; }
}
</style>
