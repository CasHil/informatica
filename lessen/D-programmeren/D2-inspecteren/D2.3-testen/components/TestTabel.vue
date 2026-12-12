<script setup lang="ts">
/**
 * Een testtabel opbouwen: links de eis, rechts de tabel. De rijen komen er per klik bij,
 * eerst met alleen invoer en verwacht. Pas daarna wordt het programma uitgevoerd en vult
 * de kolom gekregen zich. De code van de functie staat er expres niet bij: verwacht komt
 * uit de eis. Het beeld hangt alleen af van het kliknummer.
 *
 *   const rijen = [{ soort: 'gewoon', invoer: '8', verwacht: 'kind', gekregen: 'kind' }]
 *   const stappen = [
 *     { toon: 3, zeg: '...' },                 // de eerste drie rijen staan er
 *     { toon: 8, uitgevoerd: true, zeg: '...' }, // alle rijen, en gekregen is ingevuld
 *   ]
 *   <TestTabel :eis="['0 tot en met 11: kind']" :rijen="rijen" :stappen="stappen" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal stappen.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Rij { soort: string; invoer: string; verwacht: string; gekregen: string }
interface Stap { toon: number; uitgevoerd?: boolean; zeg?: string }

const props = withDefaults(defineProps<{
  eis: string[]
  rijen: Rij[]
  stappen: Stap[]
  at?: number
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length))
const huidig = computed(() => (stap.value ? props.stappen[stap.value - 1] : undefined))
const vorige = computed(() => (stap.value > 1 ? props.stappen[stap.value - 2] : undefined))
const toon = computed(() => huidig.value?.toon ?? 0)
const klaar = computed(() => !!huidig.value?.uitgevoerd)
</script>

<template>
  <div class="tt">
    <div class="tt-eis">
      <div class="tt-kop">De eis</div>
      <div v-for="e in eis" :key="e" class="tt-regel">{{ e }}</div>
    </div>
    <table class="tt-tabel">
      <thead>
        <tr><th>soort</th><th>invoer</th><th>verwacht</th><th>gekregen</th><th>klopt?</th></tr>
      </thead>
      <tbody>
        <tr
          v-for="(r, i) in rijen"
          :key="i"
          :class="{
            'is-weg': i >= toon,
            'is-nieuw': i < toon && i >= (vorige?.toon ?? 0) && !klaar,
            'is-fout': klaar && r.gekregen !== r.verwacht,
          }"
        >
          <td class="tt-soort">{{ r.soort }}</td>
          <td><code>{{ r.invoer }}</code></td>
          <td>{{ r.verwacht }}</td>
          <td><span class="tt-laat" :class="{ 'is-aan': klaar }">{{ r.gekregen }}</span></td>
          <td><span class="tt-laat" :class="{ 'is-aan': klaar }">{{ r.gekregen === r.verwacht ? 'ja' : 'nee' }}</span></td>
        </tr>
      </tbody>
    </table>
    <p class="tt-zeg">{{ huidig?.zeg ?? '&nbsp;' }}</p>
  </div>
</template>

<style>
.tt {
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
  gap: 12px 32px;
  align-items: start;
}
.tt-eis {
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 12px 16px;
  font-size: 18px;
  line-height: 1.5;
}
.tt-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); margin-bottom: 4px; }
.slidev-layout table.tt-tabel { width: 100%; margin-top: 0; font-size: 19px; border-collapse: collapse; }
.slidev-layout .tt-tabel th,
.slidev-layout .tt-tabel td {
  padding: 3px 12px 3px 6px;
  height: 31px;
  border-bottom: 1px solid var(--c-sage);
  transition: background-color 0.35s ease;
}
.slidev-layout .tt-tabel th { font-size: 17px; border-bottom: 2px solid var(--c-forest); }
.tt-tabel tr { transition: opacity 0.3s ease; }
.tt-tabel tr.is-weg { opacity: 0; }
.slidev-layout .tt-tabel tr.is-nieuw td { background: var(--c-sage); }
.slidev-layout .tt-tabel tr.is-fout td { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout .tt-tabel td.tt-soort { color: var(--c-moss); font-weight: 700; }
.slidev-layout .tt-tabel code { font-family: var(--f-mono); font-size: 19px; font-weight: 700; background: none; padding: 0; }
.tt-laat { opacity: 0; transition: opacity 0.3s ease; }
.tt-laat.is-aan { opacity: 1; }
.slidev-layout p.tt-zeg {
  grid-column: 1 / -1;
  font-size: 21px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}
</style>

<style>
@container dia (max-width: 700px) {
  .tt { grid-template-columns: minmax(0, 1fr); }
  .slidev-layout table.tt-tabel { font-size: 16px; }
  .slidev-layout .tt-tabel th { font-size: 16px; }
  .slidev-layout .tt-tabel th, .slidev-layout .tt-tabel td { padding: 3px 6px 3px 2px; height: auto; }
  .slidev-layout .tt-tabel code { font-size: 16px; overflow-wrap: anywhere; }
}
</style>
