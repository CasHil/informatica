<script setup lang="ts">
/**
 * Een bal valt 1 seconde. De simulatie rekent in stappen: eerst valt de bal snelheid keer
 * stap meter verder, daarna wordt de snelheid 9,8 keer stap groter. Kies een stapgrootte;
 * de punten laten zien waar de bal na elke stap is, de lichte lijn is het echte antwoord
 * (4,9 meter na 1 seconde). Het beeld hangt niet aan het kliknummer: bedien het in het
 * venster dat de klas ziet. De klas voorspelt eerst.
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
  stappen?: number[]
  g?: number
}>(), {
  stappen: () => [1, 2, 4, 10, 100],
  g: 9.8,
})

// Begin zonder keuze, zodat de klas eerst kan voorspellen.
const gekozen = ref(-1)
const n = computed(() => (gekozen.value < 0 ? 0 : props.stappen[gekozen.value]))
const dt = computed(() => (n.value ? 1 / n.value : 0))
const punten = computed(() => {
  const uit: { t: number; y: number }[] = []
  if (!n.value) return uit
  uit.push({ t: 0, y: 0 })
  let plaats = 0
  let snelheid = 0
  for (let i = 0; i < n.value; i++) {
    plaats = plaats + snelheid * dt.value
    snelheid = snelheid + props.g * dt.value
    uit.push({ t: (i + 1) * dt.value, y: plaats })
  }
  return uit
})
const eind = computed(() => (punten.value.length ? punten.value[punten.value.length - 1].y : 0))
const echt = 0.5 * props.g

const B = 520, H = 300, L = 44, T = 14
const X = (t: number) => L + t * (B - L - 14)
const Y = (y: number) => T + (1 - y / 5.5) * (H - T - 34)
const lijn = computed(() => punten.value.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' '))
const echteLijn = Array.from({ length: 41 }, (_, i) => {
  const t = i / 40
  return `${i ? 'L' : 'M'}${X(t).toFixed(1)},${Y(0.5 * 9.8 * t * t).toFixed(1)}`
}).join(' ')
const fmt = (x: number) => (Math.round(x * 100) / 100).toString().replace('.', ',')
const stapTekst = computed(() => (n.value ? fmt(dt.value) : '?'))
</script>

<template>
  <div class="sg">
    <div class="sg-links">
      <p class="sg-kop">Aantal stappen in 1 seconde</p>
      <div class="sg-knoppen">
        <button
          v-for="(s, i) in stappen" :key="s"
          class="les-knop" :class="{ 'is-stil': i !== gekozen }"
          @click.stop="gekozen = i"
        >{{ s }}</button>
      </div>
      <p class="sg-kop">Stap: {{ stapTekst }} seconde</p>
      <p class="sg-uitslag">{{ n ? fmt(eind) + ' m' : '? m' }}</p>
      <p class="les-bijschrift">Valafstand na 1 seconde. Echt: {{ fmt(echt) }} m.</p>
    </div>
    <svg :viewBox="`0 0 ${B} ${H}`" class="sg-grafiek" role="img" aria-label="Gevallen afstand in de tijd">
      <g v-for="y in [0, 1, 2, 3, 4, 5]" :key="y">
        <line :x1="L" :x2="B - 14" :y1="Y(y)" :y2="Y(y)" class="sg-raster" />
        <text :x="L - 8" :y="Y(y) + 6" class="sg-as" text-anchor="end">{{ y }}</text>
      </g>
      <g v-for="t in [0, 0.5, 1]" :key="t">
        <text :x="X(t)" :y="H - 12" class="sg-as" text-anchor="middle">{{ fmt(t) }}</text>
      </g>
      <text :x="(L + B) / 2" :y="H + 6" class="sg-as" text-anchor="middle">seconden</text>
      <path :d="echteLijn" class="sg-echt" />
      <path v-if="n" :d="lijn" class="sg-lijn" />
      <template v-if="n && n <= 20">
        <circle v-for="(p, i) in punten" :key="i" :cx="X(p.t)" :cy="Y(p.y)" r="6" class="sg-punt" />
      </template>
    </svg>
  </div>
</template>

<style>
.sg { display: grid; grid-template-columns: 280px 1fr; gap: var(--s-gap); align-items: start; margin-top: 4px; }
.slidev-layout p.sg-kop { font-size: 20px; font-weight: 700; margin: 10px 0 6px; color: var(--c-moss); }
.sg-knoppen { display: flex; flex-wrap: wrap; gap: 6px; }
.sg-knoppen .les-knop { padding: 6px 12px; }
.slidev-layout p.sg-uitslag { font-size: 84px; font-weight: 900; line-height: 1; color: var(--c-forest); margin: 12px 0 0; font-variant-numeric: tabular-nums; }
.sg-grafiek { width: 100%; height: auto; overflow: visible; }
.sg-raster { stroke: var(--c-sage); stroke-width: 1; }
.sg-as { font-size: 16px; fill: var(--c-moss); font-family: var(--f-sans); }
.sg-echt { fill: none; stroke: var(--c-sunflower); stroke-width: 6; stroke-linecap: round; }
.sg-lijn { fill: none; stroke: var(--c-forest); stroke-width: 3; stroke-linejoin: round; }
.sg-punt { fill: var(--c-forest); }
@container dia (max-width: 700px) {
.sg { grid-template-columns: 1fr; }
.sg .les-knop { min-height: 36px; }
}
@container dia (max-width: 700px) {
.sg-as { font-size: 20px; }
}
</style>
