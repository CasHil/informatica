<script setup lang="ts">
/**
 * Drie geheime algoritmen en hun aantal stappen bij n = 10, 20, 40 en 80.
 * Klik 1: de kolom n = 160 (eerst voorspellen). Klik 2: wat verdubbelen doet.
 * Klik 3: welk algoritme het is. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 3` op de slide.
 *
 * De getallen zijn het ergste geval: lineair zoeken n, binair zoeken
 * ⌊log₂ n⌋ + 1, selection sort n(n − 1)/2. Nagerekend in Python.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })

const ns = [10, 20, 40, 80, 160]
const rijen = [
  { letter: 'A', waarden: [45, 190, 780, 3160, 12720], doet: '× 4', naam: 'selection sort' },
  { letter: 'B', waarden: [10, 20, 40, 80, 160], doet: '× 2', naam: 'lineair zoeken' },
  { letter: 'C', waarden: [4, 5, 6, 7, 8], doet: '+ 1', naam: 'binair zoeken' },
]
const getal = { format: (w: number) => String(w).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') }

const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
</script>

<template>
  <table class="vt">
    <thead>
      <tr>
        <th>n</th>
        <th v-for="(n, k) in ns" :key="n" :class="{ 'is-nieuw': k === 4 }">{{ n }}</th>
        <th class="vt-smal">verdubbel n</th>
        <th>algoritme</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="r in rijen" :key="r.letter">
        <td class="vt-letter">{{ r.letter }}</td>
        <td v-for="(w, k) in r.waarden" :key="k" :class="{ 'is-nieuw': k === 4 }">
          <span v-if="k < 4 || klik >= 1">{{ getal.format(w) }}</span>
          <span v-else class="vt-vraag">?</span>
        </td>
        <td><span class="vt-doet" :class="{ 'is-aan': klik >= 2 }">{{ r.doet }}</span></td>
        <td><span class="vt-naam" :class="{ 'is-aan': klik >= 3 }">{{ r.naam }}</span></td>
      </tr>
    </tbody>
  </table>
</template>

<style>
.slidev-layout table.vt { font-size: 24px; margin-top: 22px; font-variant-numeric: tabular-nums; }
.slidev-layout table.vt th,
.slidev-layout table.vt td { padding: 10px 22px 10px 0; text-align: right; }
.slidev-layout table.vt th:first-child,
.slidev-layout table.vt td:first-child,
.slidev-layout table.vt td:last-child,
.slidev-layout table.vt th:last-child { text-align: left; }
.vt-letter { font-weight: 900; color: var(--c-forest); }
.slidev-layout table.vt th.is-nieuw,
.slidev-layout table.vt td.is-nieuw { min-width: 118px; }
.slidev-layout table.vt .is-nieuw { color: var(--c-forest); font-weight: 700; }
.vt-vraag { color: var(--c-moss); font-weight: 900; }
.vt-doet, .vt-naam { opacity: 0; transition: opacity 0.35s ease; }
.vt-doet { font-weight: 900; color: var(--c-forest); }
.vt-doet.is-aan, .vt-naam.is-aan { opacity: 1; }
.slidev-layout table.vt .vt-smal { white-space: nowrap; }
@container dia (max-width: 700px) {
  .slidev-layout table.vt { font-size: 18px; margin-top: 12px; }
  .slidev-layout table.vt th,
  .slidev-layout table.vt td { padding: 8px 8px 8px 0; }
  .slidev-layout table.vt th.is-nieuw,
  .slidev-layout table.vt td.is-nieuw { min-width: 0; }
  .slidev-layout table.vt .vt-smal { white-space: normal; }
}
</style>
