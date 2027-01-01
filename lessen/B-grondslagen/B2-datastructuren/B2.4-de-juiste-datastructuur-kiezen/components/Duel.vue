<script setup lang="ts">
/**
 * Eén klus, drie structuren (rij, keten, boom): wie heeft de minste stappen nodig?
 * `scenario`: nummer in kosten.ts (0 telefoonboek, 1 afspeellijst, 2 laatst geopend, 3 nieuwsfeed).
 * Zonder `rekenen`: klik 1 toont de totalen en de winnaar (zet `clicks: 1`).
 * Met `rekenen`: één klik per deel van de som, daarna de totalen en de winnaar
 * (zet `clicks:` op het aantal bewerkingen plus 2).
 * Het beeld hangt alleen af van het kliknummer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { bewerkingen, scenarios, structuren, totalen, winnaar, fmt } from './kosten'
import { vind } from '../../../../../addon/gedeeld/vind'

const props = withDefaults(defineProps<{ scenario: number; rekenen?: boolean; at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const s = computed(() => scenarios[props.scenario])
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
const regels = computed(() => s.value.mix.map(m => ({
  ...m, b: vind(bewerkingen, b => b.id === m.bew),
})))
const tot = computed(() => totalen(s.value))
const win = computed(() => winnaar(tot.value))
const nOps = computed(() => s.value.mix.length)
const toonTotaal = computed(() => (props.rekenen ? stap.value > nOps.value : stap.value >= 1))
const toonWinnaar = computed(() => (props.rekenen ? stap.value > nOps.value + 1 : stap.value >= 1))
function term(i: number, j: number): string {
  const r = regels.value[i]
  const k = r.b.kosten[j]
  return k === null ? 'kan niet' : `${fmt(r.aantal)} × ${fmt(k)} = ${fmt(r.aantal * k)}`
}
</script>

<template>
  <div class="dl">
    <div class="dl-taak">
      <span class="dl-titel">{{ s.titel }}</span>
      <span v-for="r in regels" :key="r.bew" class="dl-deel">{{ fmt(r.aantal) }} × {{ r.b.kort }}</span>
    </div>
    <div class="dl-kolommen">
      <div
        v-for="(naam, j) in structuren"
        :key="naam"
        class="dl-kolom"
        :class="{ 'is-winnaar': toonWinnaar && win === j, 'is-uit': toonTotaal && tot[j] === null }"
      >
        <div class="dl-naam">{{ naam }}</div>
        <template v-if="rekenen">
          <div
            v-for="(r, i) in regels"
            :key="r.bew"
            class="dl-term"
            :class="{ 'is-zichtbaar': stap > i }"
          >{{ (tot[j] === null && i > 0) ? '' : term(i, j) }}</div>
        </template>
        <div class="dl-totaal" :class="{ 'is-zichtbaar': toonTotaal }">
          {{ tot[j] === null ? (rekenen ? '' : 'kan niet') : fmt(tot[j] as number) }}
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.dl { margin-top: 6px; }
.dl-taak { display: flex; flex-wrap: wrap; gap: 8px 14px; align-items: baseline; margin-bottom: 18px; }
.dl-titel { font-size: 28px; font-weight: 700; color: var(--c-forest); margin-right: 8px; }
.dl-deel {
  font-size: 22px;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  padding: 4px 12px;
}
.dl-kolommen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.dl-kolom {
  background: var(--c-track);
  border-radius: var(--r-sm);
  padding: 14px 16px 18px;
  min-height: 190px;
  transition: background-color 0.3s ease;
}
.dl-kolom.is-winnaar { background: var(--c-sunflower); }
.dl-naam { font-size: 24px; font-weight: 700; margin-bottom: 10px; }
.dl-term {
  font-size: 18px;
  font-variant-numeric: tabular-nums;
  opacity: 0;
  min-height: 1.5em;
  transition: opacity 0.3s ease;
}
.dl-term.is-zichtbaar { opacity: 1; }
.dl-totaal {
  font-size: 30px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  margin-top: 14px;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.dl-totaal.is-zichtbaar { opacity: 1; }
.dl-kolom.is-uit .dl-totaal { font-size: 24px; font-weight: 400; color: var(--c-moss); }
@container dia (max-width: 700px) {
  .dl-kolommen { grid-template-columns: 1fr; gap: 10px; }
  .dl-kolom { min-height: 0; padding: 10px 14px 12px; }
  .dl-naam { margin-bottom: 4px; }
  .dl-totaal { margin-top: 6px; }
  .dl-titel { font-size: 24px; }
}
</style>
