<script setup lang="ts">
/**
 * Teken de run voor een zelfgekozen KP (of aan/uit) en toon de drie getallen die tellen.
 * De docent kiest in het venster dat de klas ziet. Geen klikken nodig.
 */
import { computed, ref } from 'vue'
import { aanUit, proportioneel, simuleer, cijfers, komma, DOEL } from './kamer'

const kiezen = ['aan/uit', 5, 10, 20, 40, 100, 400] as const
const keuze = ref<(typeof kiezen)[number]>(40)
const reeks = computed(() => simuleer(keuze.value === 'aan/uit' ? aanUit : proportioneel(keuze.value as number)))
const stats = computed(() => cijfers(reeks.value))
const fout = computed(() => DOEL - stats.value.eind)

const B = 620, H = 270, L = 48, T0 = 10
const X = (m: number) => L + (m / 60) * (B - L - 10)
const Y = (t: number) => T0 + ((24 - t) / 10) * (H - T0 - 26)
const lijn = computed(() => reeks.value.map((p, i) => `${i ? 'L' : 'M'}${X(p.minuut).toFixed(1)},${Y(p.temperatuur).toFixed(1)}`).join(' '))
</script>

<template>
  <div class="kd">
    <div class="kd-links">
      <div class="kd-knoppen">
        <span class="kd-label">KP</span>
        <button v-for="k in kiezen" :key="k" class="les-knop" :class="{ 'is-stil': k !== keuze }" @click="keuze = k">{{ k }}</button>
      </div>
      <svg :viewBox="`0 0 ${B} ${H + 18}`" class="kd-svg">
        <template v-for="t in [14, 16, 18, 20, 22, 24]" :key="t">
          <line :x1="L" :x2="B - 10" :y1="Y(t)" :y2="Y(t)" class="kd-raster" />
          <text :x="L - 8" :y="Y(t) + 5" text-anchor="end" class="kd-as">{{ t }}</text>
        </template>
        <text :x="B - 10" :y="H + 14" text-anchor="end" class="kd-as">minuten</text>
        <template v-for="m in [0, 15, 30, 45, 60]" :key="m">
          <text :x="X(m)" :y="H - 4" text-anchor="middle" class="kd-as">{{ m }}</text>
        </template>
        <line :x1="L" :x2="B - 10" :y1="Y(DOEL)" :y2="Y(DOEL)" class="kd-doel" />
        <path :d="lijn" class="kd-lijn" />
      </svg>
    </div>
    <div class="kd-cijfers">
      <div><b>{{ komma(stats.hoogste) }}</b><span>hoogste temperatuur</span></div>
      <div><b>{{ komma(stats.laagsteNa20) }}</b><span>laagste na minuut 20</span></div>
      <div><b>{{ komma(fout) }}</b><span>afwijking na 60 minuten</span></div>
    </div>
  </div>
</template>

<style>
.kd { display: flex; gap: 26px; margin-top: 6px; align-items: center; }
.kd-links { flex: none; width: 620px; }
.kd-svg { width: 620px; }
.kd-knoppen { display: flex; gap: 8px; align-items: center; margin-bottom: 6px; flex-wrap: wrap; }
.kd-label { font-weight: 700; color: var(--c-forest); font-size: 20px; }
.kd-as { font-size: 14px; fill: var(--c-moss); font-family: var(--f-sans); }
.kd-raster { stroke: var(--c-sage); stroke-width: 1; }
.kd-doel { stroke: var(--c-forest); stroke-width: 2; stroke-dasharray: 8 6; }
.kd-lijn { fill: none; stroke: var(--c-forest); stroke-width: 4; stroke-linejoin: round; }
.kd-cijfers { display: flex; flex-direction: column; gap: 14px; }
.kd-cijfers div { display: flex; flex-direction: column; }
.kd-cijfers b { font-size: 40px; line-height: 1; color: var(--c-forest); }
.kd-cijfers span { font-size: 17px; color: var(--c-moss); }
@container dia (max-width: 700px) {
  .kd { flex-direction: column; align-items: stretch; gap: 12px; }
  .kd-links { width: auto; }
  .kd-svg { width: 100%; }
  .kd-as { font-size: 23px; }
  .kd-knoppen .les-knop { min-height: 40px; }
  .kd-cijfers { flex-direction: row; flex-wrap: wrap; gap: 8px 24px; }
}
</style>
