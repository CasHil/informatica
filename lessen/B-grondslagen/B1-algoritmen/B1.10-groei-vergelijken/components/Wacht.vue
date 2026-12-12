<script setup lang="ts">
/**
 * Hoe groot mag n zijn? Een computer doet 1 miljard stappen per seconde; een algoritme doet
 * n, n², n³ of 2ⁿ stappen. Elke klik toont één rij: de grootste n die in 1 seconde past.
 * Met `snel` staat daarnaast de grootste n voor een computer die 1000 keer zo snel is,
 * en wat dat oplevert (× 1000, × 32, × 10, + 10). Met `snel` staan de eerste twee kolommen er al
 * (de klas kent ze van de vorige slide) en toont elke klik alleen de nieuwe cellen van één rij.
 * Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 *
 * Rekenwerk (1 s = 10^9 stappen, 1000 keer sneller = 10^12): n: 10^9 en 10^12; n²: 31 622 en 10^6
 * (factor 31,6); n³: 1000 en 10 000; 2ⁿ: 2²⁹ = 536 870 912 ≤ 10^9 < 2³⁰, dus 29; 2³⁹ ≤ 10^12 < 2⁴⁰, dus 39.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ snel?: boolean; at?: number }>(), { snel: false, at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const rijen = [
  { naam: 'n', een: '1 miljard', snel: '1 biljoen', verschil: '× 1000' },
  { naam: 'n²', een: '31 622', snel: '1 miljoen', verschil: '× 32' },
  { naam: 'n³', een: '1000', snel: '10 000', verschil: '× 10' },
  { naam: '2ⁿ', een: '29', snel: '39', verschil: '+ 10' },
]
</script>

<template>
  <div class="wt">
    <table class="wt-tabel">
      <thead>
        <tr>
          <th>stappen</th>
          <th>grootste n in 1 seconde</th>
          <template v-if="snel">
            <th>1000 keer sneller</th>
            <th>winst</th>
          </template>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(r, i) in rijen" :key="r.naam" class="wt-rij" :class="{ 'is-aan': klik > i, 'is-exp': i === 3, 'is-vervolg': snel }">
          <td class="wt-naam wt-oud">{{ r.naam }}</td>
          <td class="wt-oud">{{ r.een }}</td>
          <template v-if="snel">
            <td>{{ r.snel }}</td>
            <td class="wt-winst">{{ r.verschil }}</td>
          </template>
        </tr>
      </tbody>
    </table>
    <p class="les-bijschrift">Een computer die 1 miljard stappen per seconde doet.</p>
  </div>
</template>

<style>
.wt { margin-top: 4px; }
.slidev-layout table.wt-tabel { font-size: 30px; margin-top: 12px; }
.wt-tabel th { font-size: 22px; vertical-align: bottom; padding-right: 36px; }
.wt-tabel td { padding-top: 12px; padding-bottom: 12px; padding-right: 36px; font-variant-numeric: tabular-nums; }
.wt-rij td { opacity: 0; transition: opacity 0.4s ease; }
.wt-rij.is-aan td, .wt-rij.is-vervolg td.wt-oud { opacity: 1; }
.wt-naam { font-weight: 900; color: var(--c-forest); }
.wt-winst { font-weight: 900; }
.wt-rij.is-exp.is-aan .wt-winst { background: var(--c-sunflower); border-radius: var(--r-sm); padding-left: 10px; }
@container dia (max-width: 700px) {
  .slidev-layout table.wt-tabel { font-size: 24px; }
  .wt-tabel th { font-size: 18px; padding-right: 14px; }
  .wt-tabel td { padding-right: 14px; }
}
</style>
