<script setup lang="ts">
/**
 * Een luie pijplijn, één klik per getal. De klas ziet hoe `neem(reeks, 3)` steeds om het
 * volgende element vraagt en hoe elk getal door kwadraat en groter_dan_50 gaat, tot er genoeg
 * uitkomsten zijn. De teller laat zien hoe vaak kwadraat echt is aangeroepen.
 * Het beeld hangt alleen af van het kliknummer, dus terugstappen en direct springen werkt.
 *
 *   <PijplijnSpoor />                          standaard: grens 50, neem 3, bron range(1, 1 000 000)
 *   <PijplijnSpoor :grens="50" :neem="3" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal getallen dat nodig is (10 bij de standaard).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  grens?: number
  neem?: number
  /** Eerste getal van de bron (range(start, ...)). */
  start?: number
  /** Lengte van de bron, voor de vergelijking met alles uitrekenen. */
  bronLengte?: number
  at?: number
}>(), { grens: 50, neem: 3, start: 1, bronLengte: 1_000_000, at: 1 })

const { $clicks } = useSlideContext()

interface Rij { n: number; k: number; groter: boolean; nr: number | null }

const alle = computed<Rij[]>(() => {
  const uit: Rij[] = []
  let gevonden = 0
  for (let n = props.start; gevonden < props.neem; n++) {
    const k = n * n
    const groter = k > props.grens
    if (groter) gevonden++
    uit.push({ n, k, groter, nr: groter ? gevonden : null })
  }
  return uit
})

/** Het aantal klikken dat de slide nodig heeft. */
const aantalKlikken = computed(() => alle.value.length)
defineExpose({ aantalKlikken })

const zicht = computed(() => {
  const s = Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), alle.value.length)
  return alle.value.slice(0, s)
})
const uitkomst = computed(() => zicht.value.filter(r => r.groter).map(r => r.k))
const klaar = computed(() => zicht.value.length === alle.value.length)
const nu = computed(() => (zicht.value.length ? zicht.value[zicht.value.length - 1] : null))
const spatie = (g: number) => g.toLocaleString('nl-NL').replace(/\./g, ' ')
</script>

<template>
  <div class="pj">
    <div class="pj-tellers">
      <div class="pj-teller">
        <span class="pj-getal">{{ zicht.length }}</span>
        <span class="pj-naam">keer <code>kwadraat</code></span>
      </div>
      <div class="pj-teller">
        <span class="pj-getal">{{ zicht.length }}</span>
        <span class="pj-naam">keer <code>groter_dan_50</code></span>
      </div>
      <div class="pj-uit">
        <span class="pj-naam">uitkomst</span>
        <span class="pj-lijst">[{{ uitkomst.join(', ') }}]</span>
      </div>
    </div>
    <div class="pj-rijen" tabindex="0">
      <div class="pj-rij">
        <span class="pj-kop">uit range</span>
        <span v-for="r in zicht" :key="r.n" class="pj-cel" :class="{ 'is-door': r.groter, 'is-nu': nu && r.n === nu.n }">{{ r.n }}</span>
      </div>
      <div class="pj-rij">
        <span class="pj-kop">kwadraat</span>
        <span v-for="r in zicht" :key="r.n" class="pj-cel" :class="{ 'is-door': r.groter, 'is-nu': nu && r.n === nu.n }">{{ r.k }}</span>
      </div>
      <div class="pj-rij">
        <span class="pj-kop">&gt; {{ grens }}?</span>
        <span v-for="r in zicht" :key="r.n" class="pj-cel" :class="{ 'is-door': r.groter, 'is-nu': nu && r.n === nu.n }">{{ r.groter ? 'ja' : 'nee' }}</span>
      </div>
      <div class="pj-rij">
        <span class="pj-kop"></span>
        <span v-for="r in zicht" :key="r.n" class="pj-cel pj-next">{{ r.nr ? `next ${r.nr}` : '' }}</span>
      </div>
    </div>
    <div v-if="klaar" class="pj-vergelijk">
      Alles uitrekenen had {{ spatie(bronLengte - start) }} keer <code>kwadraat</code> gekost.
    </div>
  </div>
</template>

<style>
.pj { margin-top: 4px; display: flex; flex-direction: column; gap: 10px; }
.pj-tellers { display: flex; gap: 44px; align-items: flex-end; }
.pj-teller, .pj-uit { display: flex; flex-direction: column; }
.pj-getal { font-size: 48px; font-weight: 700; line-height: 1; color: var(--c-forest); }
.pj-naam { font-size: 19px; color: var(--c-moss); }
.pj-lijst { font-family: var(--f-mono); font-size: 28px; font-weight: 700; color: var(--c-ink); min-height: 34px; }
.pj-rijen { display: flex; flex-direction: column; gap: 3px; }
.pj-rij { display: flex; gap: 3px; align-items: center; min-height: 30px; }
.pj-kop { width: 110px; flex: none; font-size: 17px; font-weight: 700; color: var(--c-moss); }
.pj-cel {
  width: 66px; flex: none; text-align: center; font-family: var(--f-mono); font-size: 20px; line-height: 1;
  padding: 5px 0; border-radius: var(--r-sm); background: var(--c-track); animation: pj-in 0.25s ease;
}
.pj-cel.is-door { background: var(--c-sage); font-weight: 700; }
.pj-cel.is-nu { box-shadow: 0 0 0 3px var(--c-sunflower); }
.pj-cel.pj-next { background: none; font-family: var(--f-sans); font-size: 16px; font-weight: 700; color: var(--c-forest); padding: 0; }
.pj-vergelijk { font-size: 22px; font-weight: 700; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .pj-tellers { flex-wrap: wrap; gap: 8px 28px; }
  .pj-lijst { font-size: 22px; overflow-wrap: anywhere; }
  .pj-rijen { overflow-x: auto; }
  .pj-rij { width: max-content; }
  .pj-kop { width: 96px; font-size: 16px; }
  .pj-cel { width: 54px; font-size: 18px; }
  .pj-vergelijk { font-size: 20px; }
}
@keyframes pj-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
</style>
