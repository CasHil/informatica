<script setup lang="ts">
/**
 * Waarom je niet alle lijsten kunt testen: lijsten met getallen van 1 tot en met 10.
 * Elke klik laat een rij zien: 5, 10 en 20 getallen. Eén getal erbij is tien keer zoveel lijsten.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 *
 * Rekenwerk: 10^5 = 100 000; 10^10; 10^20. Jij: 1 test per seconde. Computer: 1 miljoen per seconde.
 * 10^5 s = 27,8 uur; 10^10 s = 317 jaar; 10^20 s = 3,2 biljoen jaar (1 jaar = 3,156 * 10^7 s).
 * Computer: 0,1 s; 10^4 s = 2,8 uur; 10^14 s = 3,2 miljoen jaar.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(3, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const rijen = [
  { n: '5 getallen', lijsten: '100 000', jij: '28 uur', computer: '0,1 seconde' },
  { n: '10 getallen', lijsten: '10 miljard', jij: '317 jaar', computer: 'bijna 3 uur' },
  { n: '20 getallen', lijsten: 'een 1 met 20 nullen', jij: '3 biljoen jaar', computer: '3 miljoen jaar' },
]
</script>

<template>
  <div class="al">
    <table class="al-tabel">
      <thead>
        <tr>
          <th>lengte van de lijst</th>
          <th>aantal lijsten</th>
          <th>jij: 1 test per seconde</th>
          <th>computer: 1 miljoen per seconde</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(r, i) in rijen" :key="i" class="al-rij" :class="{ 'is-aan': klik > i }">
          <td>{{ r.n }}</td>
          <td>{{ r.lijsten }}</td>
          <td>{{ r.jij }}</td>
          <td>{{ r.computer }}</td>
        </tr>
      </tbody>
    </table>
    <p class="les-bijschrift">Getallen van 1 tot en met 10. Eén getal erbij is tien keer zoveel lijsten.</p>
  </div>
</template>

<style>
.al { margin-top: 8px; }
.slidev-layout table.al-tabel { font-size: 24px; margin-top: 10px; }
.al-tabel th { font-size: 19px; vertical-align: bottom; }
.al-tabel td { padding-top: 14px; padding-bottom: 14px; font-variant-numeric: tabular-nums; }
.al-rij { opacity: 0; transition: opacity 0.4s ease; }
.al-rij.is-aan { opacity: 1; }
.al-rij:last-child.is-aan td { font-weight: 700; color: var(--c-forest); }
</style>
