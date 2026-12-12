<script setup lang="ts">
/**
 * De plattegrond van een onbekend programma: per functie een functiekaart als rij
 * (naam, erin, eruit, roept aan). De rijen komen er per klik bij; één rij kan oplichten.
 * Daaronder een paneel met de uitvoer of met het stuk code waar je op inzoomt.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   const kaarten = [{ naam: 'totaal(groep)', erin: 'een lijst', eruit: 'een getal', roept: 'prijs' }]
 *   const stappen = [
 *     { toon: 0, paneel: { kop: 'Uitvoer', regels: ['Totaal: 9'] }, zeg: '...' },
 *     { toon: 1, licht: 0, paneel: { kop: 'Regel 13 tot 17', regels: ['13|def totaal(groep):'], wijs: 13 }, zeg: '...' },
 *   ]
 *   <Plattegrond :kaarten="kaarten" :stappen="stappen" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal stappen. Met `:alles="true"` staan
 * alle kaarten er al bij klik 0.
 * - `toon`: hoeveel kaarten zichtbaar zijn. `licht`: de index van de kaart die oplicht.
 * - `paneel.regels`: regels tekst; `12|` ervoor toont een regelnummer. `wijs`: het
 *   regelnummer dat geel wordt. Een regel die begint met `>` is een invoegplek.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Kaart { naam: string; erin: string; eruit: string; roept: string }
interface Paneel { kop: string; regels: string[]; wijs?: number }
interface Stap { toon?: number; licht?: number; paneel?: Paneel; zeg?: string }

const props = withDefaults(defineProps<{
  kaarten: Kaart[]
  stappen: Stap[]
  at?: number
  alles?: boolean
}>(), { at: 1, alles: false })

const { $clicks } = useSlideContext()
const stap = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length))
const huidig = computed(() => (stap.value ? props.stappen[stap.value - 1] : undefined))
const toon = computed(() => (props.alles ? props.kaarten.length : huidig.value?.toon ?? 0))
const regels = computed(() => (huidig.value?.paneel?.regels ?? []).map((ruw) => {
  if (ruw.startsWith('>')) return { nummer: '', tekst: ruw.slice(1), plek: true, wijs: false }
  const m = ruw.match(/^(\d+)\|(.*)$/)
  return {
    nummer: m ? m[1] : '',
    tekst: m ? m[2] : ruw,
    plek: false,
    wijs: !!m && Number(m[1]) === huidig.value?.paneel?.wijs,
  }
}))
</script>

<template>
  <div class="pg">
    <table class="pg-tabel">
      <thead>
        <tr><th>functie</th><th>erin</th><th>eruit</th><th>roept aan</th></tr>
      </thead>
      <tbody>
        <tr
          v-for="(k, i) in kaarten"
          :key="k.naam"
          :class="{ 'is-weg': i >= toon, 'is-licht': huidig?.licht === i }"
        >
          <td><code>{{ k.naam }}</code></td>
          <td>{{ k.erin }}</td>
          <td>{{ k.eruit }}</td>
          <td>{{ k.roept }}</td>
        </tr>
      </tbody>
    </table>
    <div class="pg-paneel" :class="{ 'is-leeg': !huidig?.paneel }">
      <div class="pg-kop">{{ huidig?.paneel?.kop ?? '&nbsp;' }}</div>
      <div
        v-for="(r, i) in regels"
        :key="`${stap}-${i}`"
        class="pg-regel"
        :class="{ 'is-wijs': r.wijs, 'is-plek': r.plek }"
      >
        <span class="pg-nr">{{ r.nummer }}</span><span>{{ r.tekst }}&nbsp;</span>
      </div>
    </div>
    <p class="pg-zeg">{{ huidig?.zeg ?? '&nbsp;' }}</p>
  </div>
</template>

<style>
.pg { display: flex; flex-direction: column; gap: 10px; margin-top: 0; }
.slidev-layout table.pg-tabel { width: 100%; margin-top: 0; font-size: 18px; border-collapse: collapse; }
.slidev-layout .pg-tabel th,
.slidev-layout .pg-tabel td {
  padding: 2px 14px 2px 8px;
  height: 29px;
  border-bottom: 1px solid var(--c-sage);
  transition: background-color 0.35s ease;
}
.slidev-layout .pg-tabel th { font-size: 16px; color: var(--c-moss); border-bottom: 2px solid var(--c-forest); }
.pg-tabel tr { transition: opacity 0.3s ease; }
.pg-tabel tr.is-weg { opacity: 0; }
.slidev-layout .pg-tabel tr.is-licht td { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout .pg-tabel code { font-family: var(--f-mono); font-size: 17px; font-weight: 700; background: none; padding: 0; }
.pg-paneel {
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 8px 0 10px;
  font-family: var(--f-mono);
  font-size: 15px;
  line-height: 1.4;
  min-height: 150px;
  transition: opacity 0.3s ease;
}
.pg-paneel.is-leeg { opacity: 0; }
.pg-kop { font-family: var(--f-sans); font-size: 15px; font-weight: 700; color: var(--c-moss); padding: 0 14px 2px; }
.pg-regel { display: flex; white-space: pre; padding-left: 4px; }
.pg-nr { width: 2.4em; text-align: right; padding-right: 0.8em; color: var(--c-forest); flex: none; }
.pg-regel.is-wijs { background: var(--c-sunflower); font-weight: 700; }
.pg-regel.is-plek { color: var(--c-forest); font-weight: 700; font-family: var(--f-sans); }
.pg-regel.is-plek > span:last-child { background: var(--c-sunflower); border-radius: 3px; padding: 0 6px; }
.slidev-layout p.pg-zeg {
  font-size: 20px;
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}
</style>

<style>
@container dia (max-width: 700px) {
  .slidev-layout table.pg-tabel { font-size: 16px; }
  .slidev-layout .pg-tabel th, .slidev-layout .pg-tabel td { padding: 2px 6px 2px 2px; height: auto; }
  .slidev-layout .pg-tabel code { font-size: 16px; overflow-wrap: anywhere; }
  .pg-paneel { font-size: 16px; overflow-x: auto; }
  .pg-kop { font-size: 16px; }
  .pg-regel { width: max-content; min-width: 100%; box-sizing: border-box; }
}
</style>
