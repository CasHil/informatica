<script setup lang="ts">
/**
 * Een golf meten. Op het scherm staat een geluidsgolf van 16 tijdstappen (tijd horizontaal, hoogte
 * verticaal van -4 tot 4). Klik 0: alleen de golf. Klik 1: elke 4 stappen een meting (5 metingen).
 * Klik 2: elke 2 stappen (9). Klik 3: elke stap (17). De lijn verbindt alleen de metingen.
 * De hoogtes zijn afgerond op hele getallen, net als in de lijsten A, B en C van het werkblad.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 *
 *   <Bemonster />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const stapGrootte = [0, 4, 2, 1]
const naam = ['', 'A', 'B', 'C']
const golf = (t: number) => 4 * Math.sin((2 * Math.PI * t) / 8 + 0.6)

const W = 600
const H = 300
const x = (t: number) => 20 + (t / 16) * (W - 40)
const y = (v: number) => H / 2 - (v / 4) * (H / 2 - 24)
const echt = Array.from({ length: 161 }, (_, i) => `${x(i / 10).toFixed(1)},${y(golf(i / 10)).toFixed(1)}`).join(' ')
const metingen = computed(() => {
  const s = stapGrootte[stap.value]
  if (!s) return []
  const lijst = []
  for (let t = 0; t <= 16; t += s) lijst.push({ t, v: Math.round(golf(t)) })
  return lijst
})
const lijn = computed(() => metingen.value.map(m => `${x(m.t).toFixed(1)},${y(m.v).toFixed(1)}`).join(' '))
</script>

<template>
  <div class="bm">
    <svg :viewBox="`0 0 ${W} ${H}`" class="bm-svg">
      <line v-for="k in [-4, -2, 0, 2, 4]" :key="k" :x1="20" :x2="W - 20" :y1="y(k)" :y2="y(k)" class="bm-raster" :class="{ 'is-nul': k === 0 }" />
      <polyline :points="echt" class="bm-echt" :class="{ 'is-zacht': stap > 0 }" />
      <template v-if="stap > 0">
        <polyline :points="lijn" class="bm-lijn" />
        <g v-for="m in metingen" :key="m.t">
          <line :x1="x(m.t)" :x2="x(m.t)" :y1="y(0)" :y2="y(m.v)" class="bm-steel" />
          <circle :cx="x(m.t)" :cy="y(m.v)" r="6" class="bm-punt" />
        </g>
      </template>
    </svg>
    <div class="bm-rechts">
      <p class="bm-groot">{{ stap ? metingen.length : '?' }}</p>
      <p class="les-bijschrift">{{ stap ? `metingen, lijst ${naam[stap]}` : 'metingen' }}</p>
      <p v-if="stap" class="bm-sub">elke {{ stapGrootte[stap] }} {{ stapGrootte[stap] === 1 ? 'stap' : 'stappen' }}</p>
    </div>
  </div>
</template>

<style>
.bm { display: flex; gap: 28px; align-items: center; margin-top: 4px; }
.bm-svg { width: 640px; height: 320px; flex: none; }
.bm-raster { stroke: var(--c-sage); stroke-width: 2; }
.bm-raster.is-nul { stroke: var(--c-moss); }
.bm-echt { fill: none; stroke: var(--c-forest); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; transition: stroke 0.3s ease, opacity 0.3s ease; }
.bm-echt.is-zacht { stroke: var(--c-sage); }
.bm-lijn { fill: none; stroke: var(--c-forest); stroke-width: 3; stroke-linejoin: round; }
.bm-steel { stroke: var(--c-moss); stroke-width: 2; }
.bm-punt { fill: var(--c-sunflower); stroke: var(--c-forest); stroke-width: 3; }
.slidev-layout p.bm-groot { font-size: 96px; font-weight: 900; line-height: 0.9; margin: 0; color: var(--c-forest); }
.bm-rechts .les-bijschrift { font-size: 24px; color: var(--c-ink); margin: 6px 0 4px; }
.slidev-layout p.bm-sub { font-size: 24px; color: var(--c-moss); margin: 0; }
@container dia (max-width: 700px) {
  .bm { flex-direction: column; align-items: stretch; gap: 10px; }
  .bm-svg { width: 100%; height: auto; aspect-ratio: 640 / 320; }
  .slidev-layout p.bm-groot { font-size: 64px; }
}
</style>
