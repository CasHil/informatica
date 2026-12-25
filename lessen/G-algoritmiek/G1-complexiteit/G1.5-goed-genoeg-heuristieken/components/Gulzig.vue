<script setup lang="ts">
/**
 * De gulzige regel op de kaart: steeds naar de dichtstbijzijnde stad die je nog niet had.
 * Eén klik per stap. Rechts staan de afstanden waaruit gekozen werd, links de route tot nu toe.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 9` op de slide (8 keuzes en de terugweg).
 *
 *   <Gulzig />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import Kaart from './Kaart.vue'
import { gulzig, lengte, afstand, steden } from './data'
import { vind } from '../../../../../addon/gedeeld/vind'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const g = gulzig('A')
const k = computed(() => Math.min(9, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const gedaan = computed(() => g.route.slice(0, Math.min(k.value + 1, 9)))
const dicht = computed(() => k.value >= 9)
const keuze = computed(() => (k.value >= 1 && k.value <= 8 ? g.keuzes[k.value - 1] : null))
const tot = computed(() => {
  let t = 0
  for (let i = 0; i < gedaan.value.length - 1; i++) {
    const a = vind(steden, s => s.id === gedaan.value[i])
    const b = vind(steden, s => s.id === gedaan.value[i + 1])
    t += afstand(a, b)
  }
  if (dicht.value) t = lengte(g.route)
  return t
})
const getal = (x: number) => x.toFixed(1).replace('.', ',')
</script>

<template>
  <div class="gz">
    <Kaart
      :routes="[{ route: gedaan, soort: 'vast', open: !dicht }]"
      :huidig="gedaan[gedaan.length - 1]"
      :bezocht="gedaan.slice(0, -1)"
      :breedte="540"
    />
    <div class="gz-zij">
      <p v-if="k === 0" class="gz-zin">We beginnen in A.</p>
      <template v-else-if="keuze">
        <p class="gz-zin">Vanaf <b>{{ keuze.van }}</b>, nog te bezoeken:</p>
        <ul class="gz-lijst">
          <li v-for="(o, i) in keuze.opties" :key="o.id" :class="{ 'is-kies': i === 0 }">
            {{ o.id }}<span>{{ getal(o.d) }}</span>
          </li>
        </ul>
      </template>
      <p v-else class="gz-zin">Alles bezocht. De laatste stap is terug naar A.</p>
      <p class="les-bijschrift">Lengte tot nu toe: <b>{{ getal(tot) }}</b></p>
    </div>
  </div>
</template>

<style>
.gz { display: grid; grid-template-columns: 540px 1fr; gap: 28px; align-items: start; margin-top: 4px; }
.slidev-layout p.gz-zin { font-size: 24px; margin: 4px 0; }
.slidev-layout ul.gz-lijst { list-style: none; padding: 0; margin: 4px 0; }
.gz-lijst li { display: flex; justify-content: space-between; width: 190px; font-size: 20px; line-height: 1.2; padding: 0 8px; border-radius: var(--r-sm); font-variant-numeric: tabular-nums; }
.slidev-layout ul.gz-lijst > li::before { content: none; display: none; }
.slidev-layout ul.gz-lijst > li { padding-left: 8px; }
.gz-lijst li.is-kies { background: var(--c-sunflower); font-weight: 900; }
@container dia (max-width: 700px) {
  .gz { grid-template-columns: 1fr; gap: 8px; }
}
</style>
