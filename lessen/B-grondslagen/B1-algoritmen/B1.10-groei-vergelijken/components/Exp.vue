<script setup lang="ts">
/**
 * Een algoritme met 2ⁿ stappen, op een computer van 1 miljard stappen per seconde.
 * Elke klik toont de volgende n. Eén n erbij is twee keer zoveel. Het beeld hangt alleen af van
 * het kliknummer. Zet `clicks: 6` op de slide.
 *
 * Rekenwerk (stappen / 10^9 = seconden): 2³⁰ = 1,07 · 10⁹ (1,07 s, net niet meer binnen 1 seconde); 2³¹ (2,15 s); 2⁴⁰ = 1,10 · 10¹² (1100 s = 18 min);
 * 2⁵⁰ = 1,13 · 10¹⁵ (1,13 · 10⁶ s = 13 dagen); 2⁶⁰ = 1,15 · 10¹⁸ (1,15 · 10⁹ s = 36,5 jaar);
 * 2¹⁰⁰ = 1,27 · 10³⁰ (1,27 · 10²¹ s = 4,0 · 10¹³ jaar, ongeveer 2900 keer 13,8 miljard jaar).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(6, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const rijen = [
  { n: '30', stappen: '1,1 · 10⁹', tijd: '1,1 seconde' },
  { n: '31', stappen: '2,1 · 10⁹', tijd: '2,1 seconden' },
  { n: '40', stappen: '1,1 · 10¹²', tijd: '18 minuten' },
  { n: '50', stappen: '1,1 · 10¹⁵', tijd: '13 dagen' },
  { n: '60', stappen: '1,2 · 10¹⁸', tijd: '37 jaar' },
  { n: '100', stappen: '1,3 · 10³⁰', tijd: '4 · 10¹³ jaar' },
]
</script>

<template>
  <div class="ex">
    <table class="ex-tabel">
      <thead><tr><th>n</th><th>2ⁿ stappen</th><th>tijd</th></tr></thead>
      <tbody>
        <tr v-for="(r, i) in rijen" :key="r.n" class="ex-rij" :class="{ 'is-aan': klik > i, 'is-nu': klik === i + 1 }">
          <td class="ex-n">{{ r.n }}</td>
          <td>{{ r.stappen }}</td>
          <td class="ex-tijd">{{ r.tijd }}</td>
        </tr>
      </tbody>
    </table>
    <p class="les-bijschrift" :class="{ 'is-aan': klik >= 6 }">n = 100: bijna 3000 keer de leeftijd van het heelal.</p>
  </div>
</template>

<style>
.ex { margin-top: 4px; }
.slidev-layout table.ex-tabel { font-size: 26px; margin-top: 4px; }
.ex-tabel th { font-size: 22px; padding-right: 60px; }
.ex-tabel td { padding-top: 3px; padding-bottom: 3px; padding-right: 60px; font-variant-numeric: tabular-nums; }
.ex-rij { opacity: 0; transition: opacity 0.4s ease; }
.ex-rij.is-aan { opacity: 1; }
.ex-n { font-weight: 900; color: var(--c-forest); }
.ex-rij.is-nu .ex-tijd { background: var(--c-sunflower); border-radius: var(--r-sm); font-weight: 900; padding-left: 10px; }
.ex .les-bijschrift { opacity: 0; transition: opacity 0.4s ease; }
.ex .les-bijschrift.is-aan { opacity: 1; }
</style>
