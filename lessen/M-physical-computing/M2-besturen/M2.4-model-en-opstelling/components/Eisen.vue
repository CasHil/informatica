<script setup lang="ts">
/**
 * Twee thermostaten in dezelfde kamer. Een wens ("lekker warm") zegt niet welke beter is.
 * Een meetbare eis wel. Klik 0: twee grafieken en de wens. Klik 1: eis 1 (temperatuur binnen
 * de marge): beide goed. Klik 2: eis 2 (hoogstens 40 keer schakelen): B valt af.
 * De gegevens komen uit de Kamer in scenarios.py (zie eisenData.ts). Het beeld hangt alleen af van het kliknummer.
 *
 *   <Eisen />        zet `clicks: 2` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { A, B, SCHAKELINGEN, BUITEN } from './eisenData'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 2))

const W = 420
const H = 190
const l = 40
const r = 10
const t = 12
const b = 26
const X = (i: number) => l + (i / (A.length - 1)) * (W - l - r)
const Y = (g: number) => t + ((22 - g) / 5) * (H - t - b)
const lijn = (d: number[]) => d.map((g, i) => `${X(i).toFixed(1)},${Y(g).toFixed(1)}`).join(' ')
const grafieken = [
  { naam: 'Thermostaat A', d: A, k: SCHAKELINGEN.A, buiten: BUITEN.A },
  { naam: 'Thermostaat B', d: B, k: SCHAKELINGEN.B, buiten: BUITEN.B },
]
const zeg = computed(() => [
  'Wens: de kamer moet lekker warm zijn. Welke is beter? Schrijf A of B.',
  'Eis 1: na 60 s hoogstens 2 s buiten 19 tot 21 graden. Beide zijn goed. De wens zag het verschil niet.',
  'Eis 2: de verwarming schakelt hoogstens 40 keer in 300 s. Nu zie je het verschil.',
][stap.value])
</script>

<template>
  <div class="ei">
    <div class="ei-rij">
      <div v-for="g in grafieken" :key="g.naam" class="ei-kolom">
        <div class="ei-naam">{{ g.naam }}</div>
        <svg :viewBox="`0 0 ${W} ${H}`" class="ei-svg">
          <rect :x="X(30)" :y="Y(21)" :width="W - r - X(30)" :height="Y(19) - Y(21)" class="ei-marge" />
          <line :x1="l" :x2="W - r" :y1="Y(18)" :y2="Y(18)" class="ei-as" />
          <text v-for="gr in [18, 20, 22]" :key="gr" :x="l - 6" :y="Y(gr) + 5" class="ei-lab" text-anchor="end">{{ gr }}</text>
          <text :x="l" :y="H - 6" class="ei-lab">0 s</text>
          <text :x="W - r" :y="H - 6" class="ei-lab" text-anchor="end">300 s</text>
          <polyline :points="lijn(g.d)" class="ei-lijn" />
        </svg>
        <div class="ei-uitslag">
          <span v-if="stap >= 1" class="ei-punt is-goed">eis 1: goed ({{ g.buiten }} s buiten)</span>
          <span v-else class="ei-punt">&nbsp;</span>
          <span v-if="stap >= 2" class="ei-punt" :class="g.k <= 40 ? 'is-goed' : 'is-fout'">
            eis 2: {{ g.k <= 40 ? 'goed' : 'fout' }} ({{ g.k }} keer)
          </span>
          <span v-else class="ei-punt">&nbsp;</span>
        </div>
      </div>
    </div>
    <p class="ei-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.ei-rij { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 4px; }
.ei-naam { font-size: 20px; font-weight: 700; color: var(--c-forest); }
.ei-svg { width: 100%; display: block; }
.ei-marge { fill: var(--c-sage); opacity: 0.55; }
.ei-as { stroke: var(--c-sage); stroke-width: 2; }
.ei-lab { font-size: 13px; fill: var(--c-moss); }
.ei-lijn { fill: none; stroke: var(--c-forest); stroke-width: 2; }
.ei-uitslag { display: flex; flex-direction: column; gap: 4px; margin-top: 4px; }
.ei-punt { font-size: 19px; font-weight: 700; color: var(--c-moss); padding: 1px 8px; border-radius: 4px; width: fit-content; }
.ei-punt.is-goed { background: var(--c-sage); color: var(--c-forest-deep, var(--c-forest)); }
.ei-punt.is-fout { background: var(--c-sunflower); color: var(--c-ink); }
.slidev-layout p.ei-zeg { font-size: 21px; margin: 10px 0 0; max-width: none; min-height: 2.6em; }
@container dia (max-width: 700px) {
  .ei-rij { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .ei-lab { font-size: 16px; }
  .slidev-layout p.ei-zeg { font-size: 20px; }
}
</style>
