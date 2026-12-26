<script setup lang="ts">
/**
 * Metingen van een kopje thee, stap voor stap tot een regel. Links de grafiek met de
 * metingen en de kamertemperatuur, rechts een tabel waar per klik een kolom bijkomt:
 * 1 de daling per stap, 2 het verschil met de kamer, 3 daling gedeeld door verschil,
 * 4 de punten die de regel voorspelt (holle cirkels in de grafiek).
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  gemeten?: number[]
  stap?: number
  kamer?: number
  factor?: number
  at?: number
}>(), { gemeten: () => [80, 74, 69, 64, 59, 55], stap: 5, kamer: 20, factor: 0.1, at: 1 })

const { $clicks } = useSlideContext()
const k = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))

const rijen = computed(() => props.gemeten.slice(0, -1).map((t, i) => {
  const daling = t - props.gemeten[i + 1]
  const verschil = t - props.kamer
  return { van: t, naar: props.gemeten[i + 1], daling, verschil, deel: daling / verschil }
}))
const model = computed(() => {
  const uit = [props.gemeten[0]]
  for (let i = 1; i < props.gemeten.length; i++) uit.push(uit[i - 1] - props.factor * (uit[i - 1] - props.kamer))
  return uit
})

const B = 360, H = 300, L = 44, T = 14
const lo = 10, hi = 90
const n = computed(() => props.gemeten.length - 1)
const X = (i: number) => L + (i / n.value) * (B - L - 14)
const Y = (t: number) => T + (1 - (t - lo) / (hi - lo)) * (H - T - 34)
const fmt = (x: number) => (Math.round(x * 100) / 100).toString().replace('.', ',')
const fmt2 = (x: number) => x.toFixed(2).replace('.', ',')
</script>

<template>
  <div class="afk">
    <svg :viewBox="`0 0 ${B} ${H}`" class="afk-grafiek" role="img" aria-label="Temperatuur van de thee per stap">
      <g v-for="t in [20, 40, 60, 80]" :key="t">
        <line :x1="L" :x2="B - 14" :y1="Y(t)" :y2="Y(t)" class="afk-raster" :class="{ 'is-kamer': t === kamer }" />
        <text :x="L - 14" :y="Y(t) + 6" class="afk-as" text-anchor="end">{{ t }}</text>
      </g>
      <text :x="L + 6" :y="Y(kamer) - 6" class="afk-as">kamer</text>
      <g v-for="(t, i) in gemeten" :key="i">
        <text :x="X(i)" :y="H - 12" class="afk-as" text-anchor="middle">{{ i * stap }}</text>
      </g>
      <text :x="(L + B) / 2" :y="H + 6" class="afk-as" text-anchor="middle">minuten</text>
      <circle v-for="(t, i) in gemeten" :key="'g' + i" :cx="X(i)" :cy="Y(t)" r="6" class="afk-punt" />
      <circle v-for="(t, i) in model" :key="'m' + i" :cx="X(i)" :cy="Y(t)" r="10"
        class="afk-model" :class="{ 'is-aan': k >= 4 }" />
    </svg>
    <table class="afk-tabel">
      <thead>
        <tr>
          <th>stap</th>
          <th :class="{ 'is-uit': k < 1 }">daling</th>
          <th :class="{ 'is-uit': k < 2 }">verschil</th>
          <th :class="{ 'is-uit': k < 3 }">daling : verschil</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(r, i) in rijen" :key="i">
          <td>{{ r.van }} naar {{ r.naar }}</td>
          <td :class="{ 'is-uit': k < 1 }">{{ r.daling }}</td>
          <td :class="{ 'is-uit': k < 2 }">{{ r.verschil }}</td>
          <td :class="{ 'is-uit': k < 3, 'is-sleutel': k >= 3 }">{{ fmt2(r.deel) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.afk { display: grid; grid-template-columns: 340px 1fr; gap: var(--s-gap); align-items: start; margin-top: 4px; }
.afk-grafiek { width: 100%; max-height: 300px; height: auto; overflow: visible; }
.afk-raster { stroke: var(--c-sage); stroke-width: 1; }
.afk-raster.is-kamer { stroke: var(--c-moss); stroke-width: 2; stroke-dasharray: 6 5; }
.afk-as { font-size: 17px; fill: var(--c-moss); font-family: var(--f-sans); }
.afk-punt { fill: var(--c-forest); }
.afk-model { fill: none; stroke: var(--c-sunflower); stroke-width: 4; opacity: 0; transition: opacity 0.4s ease; }
.afk-model.is-aan { opacity: 1; }
.slidev-layout table.afk-tabel { font-size: 20px; margin-top: 6px; font-variant-numeric: tabular-nums; }
.afk-tabel th, .afk-tabel td { white-space: nowrap; padding-right: 12px; transition: opacity 0.35s ease; }
.afk-tabel .is-uit { opacity: 0; }
.afk-tabel td.is-sleutel { font-weight: 800; color: var(--c-forest); }
@media (prefers-reduced-motion: reduce) { .afk-model, .afk-tabel th, .afk-tabel td { transition: none; } }
@container dia (max-width: 700px) {
.afk { grid-template-columns: 1fr; }
.slidev-layout table.afk-tabel { font-size: 17px; }
.afk-tabel th, .afk-tabel td { padding-right: 8px; }
.afk-as { font-size: 16px; }
}
</style>
