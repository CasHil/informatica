<script setup lang="ts">
/**
 * Dezelfde slagboom-besturing op twee dagen. Per auto een balk: de wachttijd. De streep is de deadline van 3500 ms.
 * Klik 0: de twee dagen met de aankomsten, nog geen uitslag (de klas voorspelt, sleep 2000).
 * Klik 1: dag 1. Klik 2: dag 2: een auto wacht te lang. Klik 3: dezelfde twee dagen met sleep 1500.
 * De rekenkern (slagboomSim.ts) geeft dezelfde tijden als de Slagboom in scenarios.py.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <TweeDagen />        zet `clicks: 3` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { simuleer } from '../../../../../addon/gedeeld/slagboomSim'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 3))
const ronde = computed(() => (stap.value === 3 ? 1500 : 2000))
const DEADLINE = 3500
const dagen = [
  { naam: 'Dag 1, de oefenronde', aankomst: [3000, 12000, 21500], einde: 40000 },
  { naam: 'Dag 2, een andere dag', aankomst: [2600, 8400, 14900, 20300, 28100], einde: 50000 },
]
const uitslag = computed(() => dagen.map((d) => {
  const u = simuleer(ronde.value, d.aankomst, d.einde)
  return { ...d, wacht: u.autos.map(a => (a.weg ?? 0) - a.aankomst) }
}))
const toon = (i: number) => (stap.value === 3 ? true : stap.value >= i + 1)
const px = (ms: number) => (ms / 4500) * 330
const sec = (ms: number) => `${(ms / 1000).toFixed(1).replace('.', ',')} s`
const zeg = computed(() => [
  'Dezelfde besturing, twee dagen met andere aankomsttijden. Haalt hij allebei de deadline van 3,5 s?',
  'Dag 1: alle auto\'s binnen de deadline. De toets zegt: goed.',
  'Dag 2: de laatste auto wacht 3,9 s. Dezelfde besturing, een andere dag, en de eis valt.',
  'Beide dagen halen de deadline. Dat volgt uit een som: 3500 min 2000 (de boom heeft 2000 nodig) is 1500.',
][stap.value])
</script>

<template>
  <div class="td">
    <div class="td-rij">
      <div v-for="(d, di) in uitslag" :key="d.naam" class="td-dag">
        <div class="td-naam">{{ d.naam }}</div>
        <div v-for="(w, i) in d.wacht" :key="i" class="td-auto">
          <span class="td-nr">auto {{ i + 1 }}</span>
          <div class="td-spoor">
            <div
              v-if="toon(di)" class="td-balk" :class="{ 'is-laat': w > DEADLINE }" :style="{ width: `${px(w)}px` }"
            >{{ sec(w) }}</div>
            <div class="td-streep" :style="{ left: `${px(DEADLINE)}px` }" />
          </div>
        </div>
      </div>
    </div>
    <p class="td-zeg"><b>sleep({{ ronde }}):</b> {{ zeg }}</p>
  </div>
</template>

<style>
.td-rij { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 6px; }
.td-naam { font-size: 20px; font-weight: 700; color: var(--c-forest); margin-bottom: 8px; }
.td-auto { display: grid; grid-template-columns: 62px 1fr; align-items: center; margin-bottom: 8px; }
.td-nr { font-size: 16px; color: var(--c-moss); }
.td-spoor { position: relative; height: 30px; }
.td-balk {
  height: 30px; border-radius: 4px; background: var(--c-sage); font-size: 16px; font-weight: 700;
  display: flex; align-items: center; padding-left: 8px; color: var(--c-ink); white-space: nowrap;
}
.td-balk.is-laat { background: var(--c-sunflower); }
.td-streep { position: absolute; top: -4px; bottom: -4px; width: 0; border-left: 3px dashed var(--c-forest); }
.slidev-layout p.td-zeg { font-size: 21px; margin: 14px 0 0; max-width: none; min-height: 2.8em; }
@container dia (max-width: 700px) {
  .td-rij { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .slidev-layout p.td-zeg { font-size: 20px; }
}
</style>
