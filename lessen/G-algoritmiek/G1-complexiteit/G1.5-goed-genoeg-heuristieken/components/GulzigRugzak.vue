<script setup lang="ts">
/**
 * De gulzige regel bij de rugzak van G1.4: sorteer de voorwerpen op een regel en neem er steeds
 * een mee als het nog past. Eén klik per voorwerp. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 8` op de slide.
 *
 *   <GulzigRugzak regel="punten" />      meeste punten eerst
 *   <GulzigRugzak regel="perkilo" />     meeste punten per kilo eerst
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Ding { naam: string; kg: number; punten: number }
const spullen: Ding[] = [
  { naam: 'tent', kg: 4, punten: 9 }, { naam: 'slaapzak', kg: 3, punten: 7 },
  { naam: 'kookset', kg: 2, punten: 5 }, { naam: 'eten', kg: 3, punten: 8 },
  { naam: 'waterfles', kg: 2, punten: 6 }, { naam: 'regenjas', kg: 1, punten: 4 },
  { naam: 'camera', kg: 1, punten: 5 }, { naam: 'boek', kg: 2, punten: 3 },
]
const MAX = 10

const props = withDefaults(defineProps<{ regel?: 'punten' | 'perkilo'; at?: number }>(), { regel: 'punten', at: 1 })
const { $clicks } = useSlideContext()
const k = computed(() => Math.min(8, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const rij = computed(() => {
  const gesorteerd = [...spullen].sort((a, b) =>
    props.regel === 'punten' ? b.punten - a.punten || a.kg - b.kg : b.punten / b.kg - a.punten / a.kg)
  let gewicht = 0
  let waarde = 0
  return gesorteerd.map(d => {
    const erin = gewicht + d.kg <= MAX
    if (erin) { gewicht += d.kg; waarde += d.punten }
    return { ...d, erin, gewicht, waarde, maat: d.punten / d.kg }
  })
})
const nu = computed(() => (k.value > 0 ? rij.value[k.value - 1] : { gewicht: 0, waarde: 0 }))
const fmt = (x: number) => x.toFixed(2).replace('.', ',').replace(/,?0+$/, '')
</script>

<template>
  <div class="gr">
    <table class="gr-tabel">
      <thead><tr><th>voorwerp</th><th>kg</th><th>punten</th><th v-if="regel === 'perkilo'">per kilo</th><th>erin?</th></tr></thead>
      <tbody>
        <tr v-for="(d, i) in rij" :key="d.naam" :class="{ 'is-nu': i === k - 1 }">
          <template v-if="i < k">
            <td>{{ d.naam }}</td><td>{{ d.kg }}</td><td>{{ d.punten }}</td>
            <td v-if="regel === 'perkilo'">{{ fmt(d.maat) }}</td>
            <td>{{ d.erin ? 'ja' : 'past niet' }}</td>
          </template>
          <template v-else>
            <td>&nbsp;</td><td></td><td></td><td v-if="regel === 'perkilo'"></td><td></td>
          </template>
        </tr>
      </tbody>
    </table>
    <div class="gr-zij">
      <p class="gr-regel">Gewicht: <b>{{ nu.gewicht }}</b> van {{ MAX }} kg</p>
      <p class="gr-regel">Punten: <b>{{ nu.waarde }}</b></p>
      <p v-if="k === 8" class="les-bijschrift">De beste rugzak heeft 30 punten.</p>
    </div>
  </div>
</template>

<style>
.gr { display: grid; grid-template-columns: 500px 1fr; gap: 32px; margin-top: 4px; }
.slidev-layout table.gr-tabel { font-size: 22px; margin-top: 0; }
.gr-tabel td, .gr-tabel th { padding: 2px 16px 2px 4px; min-height: 30px; }
.gr-tabel tr.is-nu td { background: var(--c-sunflower); }
.slidev-layout p.gr-regel { font-size: 30px; margin: 6px 0; }
@container dia (max-width: 700px) {
  .gr { grid-template-columns: 1fr; gap: 8px; }
  .slidev-layout table.gr-tabel { font-size: 20px; }
  .gr-tabel td, .gr-tabel th { padding-right: 10px; }
  .slidev-layout p.gr-regel { font-size: 26px; }
}
</style>
