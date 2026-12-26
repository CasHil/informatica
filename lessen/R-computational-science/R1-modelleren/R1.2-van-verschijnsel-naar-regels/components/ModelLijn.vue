<script setup lang="ts">
/**
 * Wat-als-demo voor de docent: de punten zijn de metingen, de lijn is wat de modelregel
 * geeft bij de gekozen factor. Kies een factor en kijk of de lijn bij de punten past.
 * Het beeld hangt niet aan het kliknummer; bedien het in het venster dat de klas ziet.
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
  gemeten?: number[]
  factoren?: number[]
  kamer?: number
  stap?: number
}>(), {
  gemeten: () => [80, 74, 69, 64, 59, 55, 52, 48, 46, 43, 41, 39, 37],
  factoren: () => [0.05, 0.1, 0.2],
  kamer: 20,
  stap: 5,
})

const factor = ref(0.1)
const n = computed(() => props.gemeten.length - 1)
const model = computed(() => {
  const uit = [props.gemeten[0]]
  for (let i = 1; i <= n.value; i++) uit.push(uit[i - 1] - factor.value * (uit[i - 1] - props.kamer))
  return uit
})

const B = 560, H = 300, L = 48, T = 12
const lo = 10, hi = 90
const X = (i: number) => L + (i / n.value) * (B - L - 12)
const Y = (t: number) => T + (1 - (t - lo) / (hi - lo)) * (H - T - 34)
const pad = computed(() => model.value.map((t, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(t).toFixed(1)}`).join(' '))
const eind = computed(() => model.value[n.value])
const fmt = (x: number) => x.toString().replace('.', ',')
</script>

<template>
  <div class="ml">
    <div class="ml-links">
      <p class="ml-kop">factor</p>
      <div class="ml-knoppen">
        <button v-for="f in factoren" :key="f" class="les-knop" :class="{ 'is-stil': f !== factor }" @click.stop="factor = f">{{ fmt(f) }}</button>
      </div>
      <p class="ml-uitslag">Na {{ n * stap }} minuten:<br>{{ fmt(Math.round(eind)) }} graden</p>
      <p class="les-bijschrift">Gemeten: {{ gemeten[n] }} graden. Punten zijn metingen, de lijn is het model.</p>
    </div>
    <svg :viewBox="`0 0 ${B} ${H}`" class="ml-grafiek" role="img" aria-label="Metingen en model">
      <g v-for="t in [20, 40, 60, 80]" :key="t">
        <line :x1="L" :x2="B - 12" :y1="Y(t)" :y2="Y(t)" class="ml-raster" :class="{ 'is-kamer': t === kamer }" />
        <text :x="L - 8" :y="Y(t) + 6" class="ml-as" text-anchor="end">{{ t }}</text>
      </g>
      <g v-for="m in [0, 15, 30, 45, 60]" :key="m">
        <text :x="X(m / stap)" :y="H - 12" class="ml-as" text-anchor="middle">{{ m }}</text>
      </g>
      <text :x="(L + B) / 2" :y="H + 6" class="ml-as" text-anchor="middle">minuten</text>
      <path :d="pad" class="ml-lijn" />
      <circle v-for="(t, i) in gemeten" :key="i" :cx="X(i)" :cy="Y(t)" r="6" class="ml-punt" />
    </svg>
  </div>
</template>

<style>
.ml { display: grid; grid-template-columns: 260px 1fr; gap: var(--s-gap); align-items: start; margin-top: 4px; }
.slidev-layout p.ml-kop { font-size: 20px; font-weight: 700; margin: 10px 0 6px; color: var(--c-moss); }
.ml-knoppen { display: flex; flex-wrap: wrap; gap: 6px; }
.slidev-layout p.ml-uitslag { font-size: 30px; font-weight: 800; line-height: 1.15; color: var(--c-forest); margin: 26px 0 0; }
.ml-grafiek { width: 100%; height: auto; overflow: visible; }
.ml-raster { stroke: var(--c-sage); stroke-width: 1; }
.ml-raster.is-kamer { stroke: var(--c-moss); stroke-width: 2; stroke-dasharray: 6 5; }
.ml-as { font-size: 15px; fill: var(--c-moss); font-family: var(--f-sans); }
.ml-lijn { fill: none; stroke: var(--c-sunflower); stroke-width: 5; stroke-linejoin: round; }
.ml-punt { fill: var(--c-forest); }
@container dia (max-width: 700px) {
.ml { grid-template-columns: 1fr; }
.ml .les-knop { min-height: 36px; }
.ml-as { font-size: 16px; }
}
@container dia (max-width: 700px) {
.ml-as { font-size: 21px; }
}
</style>
