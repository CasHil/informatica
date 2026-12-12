<script setup lang="ts">
/**
 * Een rooster is een kleurprobleem: toetsen worden knopen, een leerling die twee toetsen
 * maakt geeft een kant, een tijdslot is een kleur. Vier stappen, één per klik.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import KleurGraaf from './KleurGraaf.vue'
import { toetsen, toetsKanten, toetsKleur, leerlingen } from './data'

const { $clicks } = useSlideContext()
const c = computed(() => Math.min(3, $clicks.value ?? 0))
const alleen = computed(() => (c.value >= 1 ? toetsen.map(t => t.id) : []))
const tekst = ['Wie maakt welke toetsen?', 'Elke toets wordt een knoop.', 'Twee toetsen van dezelfde leerling krijgen een kant.', 'Een tijdslot is een kleur. Drie tijdsloten zijn genoeg.']
</script>

<template>
  <div class="rk">
    <table class="rk-tabel">
      <tbody>
        <tr v-for="l in leerlingen" :key="l.naam"><td>{{ l.naam }}</td><td>{{ l.toetsen }}</td></tr>
      </tbody>
    </table>
    <div>
      <KleurGraaf
        :knopen="toetsen"
        :kanten="toetsKanten"
        :zichtbaar="alleen"
        :kanten-zichtbaar="c >= 2 ? toetsKanten.length : 0"
        :kleur="c >= 3 ? toetsKleur : {}"
        :breedte="460"
        :hoogte="340"
      />
      <p class="ks-zeg les-bijschrift">{{ tekst[c] }}</p>
    </div>
  </div>
</template>

<style>
.rk { display: grid; grid-template-columns: 300px 1fr; gap: 24px; align-items: start; }
.slidev-layout table.rk-tabel { font-size: 24px; margin-top: 6px; }
.slidev-layout p.ks-zeg { font-size: 24px; color: var(--c-ink); margin-top: 6px; }
@container dia (max-width: 700px) {
  .rk { grid-template-columns: 1fr; gap: 8px; }
  .slidev-layout table.rk-tabel { font-size: 20px; }
  .slidev-layout p.ks-zeg { font-size: 20px; }
}
</style>
