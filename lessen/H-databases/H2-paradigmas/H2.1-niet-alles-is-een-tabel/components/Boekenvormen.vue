<script setup lang="ts">
/**
 * Dezelfde drie boeken in één tabel en als drie documenten.
 * Klik 0: de tabel. Klik 1: de lege vakjes lichten op en worden geteld.
 * Klik 2: de tabel maakt plaats voor drie documenten zonder een leeg vakje.
 * Het beeld hangt alleen af van het kliknummer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)

const kolommen = ['titel', 'soort', 'auteur 1', 'auteur 2', "pagina's", 'MB', 'jaar']
const rijen = [
  ['Het stille meer', 'roman', 'Eva Lind', '', '312', '', '2019'],
  ['Code en koffie', 'non-fictie', 'Tim Aarts', 'Lisa Mol', '240', '', '2021'],
  ['Sterrenkijken', 'e-boek', 'Eva Lind', '', '', '4,2', '2022'],
]
const aantalLeeg = rijen.flat().filter((c) => c === '').length

const documenten = [
  ['titel: Het stille meer', 'soort: roman', 'auteurs: [Eva Lind]', "pagina's: 312", 'jaar: 2019'],
  ['titel: Code en koffie', 'soort: non-fictie', 'auteurs: [Tim Aarts, Lisa Mol]', "pagina's: 240", 'jaar: 2021'],
  ['titel: Sterrenkijken', 'soort: e-boek', 'auteurs: [Eva Lind]', 'MB: 4,2', 'jaar: 2022'],
]
</script>

<template>
  <div class="bv">
    <div v-if="klik < 2" class="bv-tabel">
      <table>
        <thead>
          <tr><th v-for="k in kolommen" :key="k">{{ k }}</th></tr>
        </thead>
        <tbody>
          <tr v-for="(r, i) in rijen" :key="i">
            <td
              v-for="(c, j) in r"
              :key="j"
              :class="{ 'is-leeg': c === '' && klik >= 1 }"
            >{{ c }}</td>
          </tr>
        </tbody>
      </table>
      <p class="bv-teller" :class="{ 'is-zichtbaar': klik >= 1 }">
        <b>{{ aantalLeeg }}</b> lege vakjes
      </p>
    </div>
    <div v-else class="bv-docs">
      <div v-for="(d, i) in documenten" :key="i" class="bv-doc">
        <div v-for="(regel, j) in d" :key="j">{{ regel }}</div>
      </div>
      <p class="bv-teller is-zichtbaar"><b>0</b> lege vakjes</p>
    </div>
  </div>
</template>

<style>
.bv { margin-top: 18px; }
.bv table { width: 100%; font-size: 20px; }
.bv th, .bv td { padding: 10px 14px 10px 0; }
.bv td { height: 1.4em; }
.bv td.is-leeg {
  background: var(--c-sunflower);
  border-radius: var(--r-sm);
}
.bv-teller {
  margin: 22px 0 0;
  font-size: var(--t-heading);
  color: var(--c-forest);
  opacity: 0;
  transition: opacity 0.3s ease;
}
.bv-teller.is-zichtbaar { opacity: 1; }
.bv-teller b { font-size: 64px; font-weight: 900; margin-right: 8px; }
.bv-docs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.bv-docs .bv-teller { grid-column: 1 / -1; }
.bv-doc {
  font-family: var(--f-mono);
  font-size: 17px;
  line-height: 1.6;
  background: var(--c-track);
  border-radius: var(--r-sm);
  padding: 16px 18px;
  border-left: 6px solid var(--c-forest);
}
.bv-doc div:first-child { font-weight: 700; }
@container dia (max-width: 700px) {
  .bv { margin-top: 8px; }
  .bv table { font-size: 17px; }
  .bv th, .bv td { padding: 6px 8px 6px 0; }
  .bv-teller { margin-top: 12px; }
  .bv-teller b { font-size: 48px; }
  .bv-docs { grid-template-columns: 1fr; gap: 10px; }
  .bv-doc { font-size: 16px; line-height: 1.4; padding: 10px 14px; }
}
</style>
