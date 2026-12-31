<script setup lang="ts">
/**
 * Van een vloeiend sensorsignaal naar hele getallen. Een sensor geeft een spanning van 0 tot 3,3 volt
 * die elke waarde kan hebben. De microbit meet die spanning op vaste momenten (bemonsteren) en
 * rondt elke meting af op het dichtstbijzijnde van 1024 niveaus (0 tot en met 1023): een stapje is
 * dus ongeveer 3,2 millivolt. Stap 0 tot 5 laten dat achtereenvolgens zien, stap 3 zoomt in op één meting.
 * Het beeld hangt alleen af van het kliknummer. Met de knoppen kies je ook een grove omzetter met
 * maar 3 bits (8 niveaus), waar je de afronding met het blote oog ziet.
 *
 *   <AnaloogNaarDigitaal />      zet `clicks: 5` op de slide
 *   Props: bits (10 is standaard), monsters (aantal metingen), zoom (welke meting in de uitvergroting)
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ bits?: number; monsters?: number; zoom?: number; at?: number }>(),
  { bits: 10, monsters: 12, zoom: 4, at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 5
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const gekozen = ref<number | null>(null)
const bits = computed(() => gekozen.value ?? props.bits)
const MAXC = computed(() => 2 ** bits.value - 1)
const VMAX = 3.3

/** Het echte, vloeiende signaal in volt. */
const signaal = (t: number) => 1.65 + 1.12 * Math.sin(2 * Math.PI * (t * 1.15 + 0.1)) + 0.33 * Math.sin(2 * Math.PI * t * 3.1)
const code = (v: number) => Math.round((v / VMAX) * MAXC.value)
const spanning = (c: number) => (c / MAXC.value) * VMAX

// Stage width on /vis/ (960 in the deck). Narrow: the chart fills the width and the zoom box goes under it.
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => stageBreedte.value < 700)
const B = computed(() => (smal.value ? Math.max(300, stageBreedte.value - 40) : 540))
const H = 300, L = 46, T = 14, R = 12, ONDER = 28
const ZH = computed(() => (smal.value ? 230 : H))
const X = (t: number) => L + t * (B.value - L - R)
const Y = (v: number) => T + (1 - v / VMAX) * (H - T - ONDER)
const lijn = computed(() => Array.from({ length: 121 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 120).toFixed(1)},${Y(signaal(i / 120)).toFixed(1)}`).join(' '))

const monsters = computed(() => Array.from({ length: props.monsters }, (_, i) => {
  const t = (i + 0.5) / props.monsters
  const v = signaal(t)
  const c = code(v)
  return { i, t, v, c, vr: spanning(c) }
}))
/** Niveaulijnen: alleen tekenen als ze ver genoeg uit elkaar liggen. */
const niveaus = computed(() => (bits.value <= 5 ? Array.from({ length: MAXC.value + 1 }, (_, c) => c) : []))
const trap = computed(() => monsters.value.map((m, i) => {
  const t0 = i / props.monsters, t1 = (i + 1) / props.monsters
  return `M${X(t0).toFixed(1)},${Y(m.vr).toFixed(1)}H${X(t1).toFixed(1)}`
}).join(' '))

const fmt = (x: number, d = 2) => new Intl.NumberFormat('nl-NL', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: false }).format(x)
const stapMV = computed(() => (VMAX / MAXC.value) * 1000)
const zm = computed(() => monsters.value[Math.min(props.zoom, props.monsters - 1)])

// De uitvergroting rechts: drie niveaus rond de gemeten waarde.
const ZB = computed(() => (smal.value ? B.value : 250))
const vbB = computed(() => (smal.value ? B.value : B.value + 20 + ZB.value))
const vbH = computed(() => (smal.value && stap.value === 3 ? H + 10 + ZH.value : H))
const zoomXY = computed(() => (smal.value ? `translate(0 ${H + 10})` : `translate(${B.value + 20} 0)`))
const zoomRij = computed(() => {
  const c = zm.value.c
  const lijst = [c + 1, c, c - 1]
  const lo = spanning(c - 1.4), hi = spanning(c + 1.4)
  const top = smal.value ? 54 : 24
  const y = (v: number) => top + (1 - (v - lo) / (hi - lo)) * (ZH.value - top - 40)
  return { lijst, y, lo, hi }
})

const tekst = computed(() => {
  const s = stap.value
  const m = zm.value
  if (s === 0) return 'De sensor geeft een spanning van 0 tot 3,3 volt. Die spanning verandert vloeiend: ze kan elke waarde tussen 0 en 3,3 hebben, ook 2,3047 volt. Een computer kan alleen hele getallen opslaan.'
  if (s === 1) return `Stap 1: de microbit meet niet voortdurend, maar op ${props.monsters} vaste momenten. Dat heet bemonsteren. Wat er tussen twee metingen gebeurt, ziet hij niet.`
  if (s === 2) return `Stap 2: elke meting wordt afgerond op een van ${MAXC.value + 1} niveaus, genummerd 0 tot en met ${MAXC.value}. De rode punten staan daardoor op een trap, niet meer op de echte lijn.${bits.value > 5 ? ' Bij 1024 niveaus zijn de trapjes te klein om te zien: kijk op de volgende stap.' : ''}`
  if (s === 3) return `Stap 3: een meting uitvergroot. De sensor gaf ${fmt(m.v, 4)} volt. De dichtstbijzijnde niveaus zijn ${m.c} (${fmt(spanning(m.c), 4)} volt) en ${m.v > m.vr ? m.c + 1 : m.c - 1}. Afronden geeft ${m.c}. Het verschil tussen twee niveaus, de stapgrootte, is ${fmt(stapMV.value)} millivolt.`
  if (s === 4) return `Stap 4: dit is wat het programma krijgt: alleen hele getallen, ${props.monsters} stuks, in plaats van een vloeiende lijn. Het programma ziet nooit de volt, alleen het niveau.`
  return `Het bereik van ${fmt(VMAX, 1)} volt is verdeeld in ${MAXC.value} stapjes van ${fmt(stapMV.value)} millivolt. Meer bits geven kleinere stapjes en dus een nauwkeurigere meting, maar nooit een perfecte.`
})
</script>

<template>
  <div class="ad">
    <div class="ad-keuze">
      <span>Omzetter met</span>
      <button v-for="b in [3, 10]" :key="b" :class="{ 'is-gekozen': bits === b }" @click="gekozen = b">{{ b }} bits ({{ 2 ** b }} niveaus)</button>
    </div>
    <svg :viewBox="`0 0 ${vbB} ${vbH}`" class="ad-svg" role="img" aria-label="Sensorsignaal en de afgeronde metingen">
      <!-- assen -->
      <g class="ad-as">
        <template v-for="v in [0, 1, 2, 3]" :key="v">
          <line :x1="L" :x2="B - R" :y1="Y(v)" :y2="Y(v)" class="ad-raster" />
          <text :x="L - 6" :y="Y(v) + 5" text-anchor="end">{{ v }} V</text>
        </template>
        <text :x="(L + B - R) / 2" :y="H - 4" text-anchor="middle">tijd</text>
      </g>
      <template v-if="stap >= 2 && niveaus.length">
        <line v-for="c in niveaus" :key="c" :x1="L" :x2="B - R" :y1="Y(spanning(c))" :y2="Y(spanning(c))" class="ad-niveau" />
      </template>
      <path :d="lijn" class="ad-lijn" :class="{ 'is-zwak': stap >= 2 }" />
      <template v-if="stap >= 1">
        <g v-for="m in monsters" :key="m.i">
          <line :x1="X(m.t)" :x2="X(m.t)" :y1="Y(0)" :y2="Y(m.v)" class="ad-streep" />
          <circle :cx="X(m.t)" :cy="Y(m.v)" r="5" class="ad-punt" :class="{ 'is-zwak': stap >= 2 }" />
        </g>
      </template>
      <template v-if="stap >= 2">
        <path :d="trap" class="ad-trap" />
        <circle v-for="m in monsters" :key="`r${m.i}`" :cx="X(m.t)" :cy="Y(m.vr)" r="5.5" class="ad-rond" :class="{ 'is-zoom': stap === 3 && m.i === zm.i }" />
      </template>
      <!-- uitvergroting -->
      <g v-if="stap === 3" :transform="zoomXY">
        <rect x="0" y="6" :width="ZB" :height="ZH - 12" class="ad-zoomkader" rx="8" />
        <text x="12" y="28" class="ad-zoomtitel">uitvergroot: meting {{ zm.i + 1 }}</text>
        <g v-for="c in zoomRij.lijst" :key="c">
          <line x1="12" :x2="ZB - 12" :y1="zoomRij.y(spanning(c))" :y2="zoomRij.y(spanning(c))" class="ad-zoomniveau" :class="{ 'is-gekozen': c === zm.c }" />
          <text x="14" :y="zoomRij.y(spanning(c)) - 6" class="ad-zoomtekst">niveau {{ c }}</text>
          <text :x="ZB - 14" :y="zoomRij.y(spanning(c)) - 6" text-anchor="end" class="ad-zoomtekst">{{ fmt(spanning(c) * 1000, 1) }} mV</text>
        </g>
        <line x1="150" x2="150" :y1="zoomRij.y(zm.v)" :y2="zoomRij.y(zm.vr)" class="ad-zoomafrond" />
        <circle cx="150" :cy="zoomRij.y(zm.v)" r="6" class="ad-punt" />
        <text x="14" :y="zoomRij.y(zm.v) + 22" class="ad-zoomtekst">echt: {{ fmt(zm.v * 1000, 1) }} mV</text>
        <circle cx="150" :cy="zoomRij.y(zm.vr)" r="6" class="ad-rond" />
      </g>
    </svg>
    <div v-if="stap >= 4" class="ad-rij" aria-label="De hele getallen die het programma krijgt">
      <span v-for="m in monsters" :key="m.i">{{ m.c }}</span>
    </div>
    <p class="ad-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.ad { width: 848px; max-width: 100%; margin-top: 4px; }
.ad-keuze { display: flex; align-items: center; gap: 8px; font-size: 17px; margin-bottom: 4px; }
.ad-keuze button { font: inherit; font-size: 16px; padding: 4px 12px; border-radius: 999px; border: 2px solid var(--c-forest); background: transparent; color: var(--c-forest); cursor: pointer; }
.ad-keuze button.is-gekozen { background: var(--c-forest); color: var(--c-cream); }
.ad-svg { width: 100%; height: auto; display: block; }
.ad-as text { font-size: 15px; fill: color-mix(in srgb, var(--c-ink) 65%, transparent); }
.ad-raster { stroke: color-mix(in srgb, var(--c-ink) 12%, transparent); stroke-width: 1; }
.ad-niveau { stroke: rgb(214 40 40 / 0.35); stroke-width: 1; stroke-dasharray: 3 3; }
.ad-lijn { fill: none; stroke: var(--c-forest); stroke-width: 3.5; }
.ad-lijn.is-zwak { opacity: 0.35; }
.ad-streep { stroke: color-mix(in srgb, var(--c-ink) 25%, transparent); stroke-width: 1.5; stroke-dasharray: 3 3; }
.ad-punt { fill: var(--c-forest); }
.ad-punt.is-zwak { opacity: 0.45; }
.ad-trap { fill: none; stroke: #d62828; stroke-width: 3; }
.ad-rond { fill: #d62828; stroke: var(--c-cream); stroke-width: 1.5; }
.ad-rond.is-zoom { stroke: var(--c-sunflower); stroke-width: 4; }
.ad-zoomkader { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 2; }
.ad-zoomtitel { font-size: 16px; font-weight: 700; fill: var(--c-forest); }
.ad-zoomniveau { stroke: color-mix(in srgb, var(--c-ink) 35%, transparent); stroke-width: 2; }
.ad-zoomniveau.is-gekozen { stroke: #d62828; stroke-width: 3; }
.ad-zoomtekst { font-size: 14px; fill: var(--c-ink); }
.ad-zoomafrond { stroke: var(--c-sunflower); stroke-width: 3; stroke-dasharray: 4 3; }
.ad-rij { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px; }
.ad-rij span { font-family: var(--f-mono); font-size: 18px; font-weight: 700; background: var(--c-forest); color: var(--c-cream); border-radius: 6px; padding: 3px 9px; }
.ad-tekst { margin: 10px 0 0; font-size: 19px; line-height: 1.4; min-height: 4.3em; }
@container dia (max-width: 700px) {
  .ad-keuze { flex-wrap: wrap; }
  .ad-keuze button { padding: 8px 14px; min-height: 34px; }
  .ad-as text, .ad-zoomtitel, .ad-zoomtekst { font-size: 16px; }
  .ad-tekst { font-size: 18px; min-height: 0; }
}
</style>
