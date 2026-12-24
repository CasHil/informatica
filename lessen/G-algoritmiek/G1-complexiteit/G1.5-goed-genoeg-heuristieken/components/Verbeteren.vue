<script setup lang="ts">
/**
 * Kruisingen weghalen: de gulzige route wordt in drie stappen korter, tot er geen kruising meer is.
 * Per ronde twee klikken: eerst de kruising laten zien, dan het stuk ertussen omkeren.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 6` op de slide.
 *
 *   <Verbeteren />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import Kaart from './Kaart.vue'
import { verbeterReeks, lengte } from './data'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const k = computed(() => Math.min(6, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const ronde = computed(() => Math.floor(k.value / 2))   // welke route staat er
const toonKruis = computed(() => k.value % 2 === 1)      // alleen de kruising laten zien

const sleutel = (a: string, b: string) => [a, b].toSorted().join('')
function randen(route: string[]): string[] {
  return route.map((s, i) => sleutel(s, route[(i + 1) % route.length]))
}
const route = computed(() => verbeterReeks[ronde.value].route)
const vorige = computed(() => (ronde.value > 0 ? verbeterReeks[ronde.value - 1].route : null))
const nieuweKanten = computed<[string, string][]>(() => {
  if (!vorige.value || toonKruis.value) return []
  const oud = new Set(randen(vorige.value))
  return route.value.map((s, i) => [s, route.value[(i + 1) % route.value.length]] as [string, string]).filter(([a, b]) => !oud.has(sleutel(a, b)))
})
const weggehaald = computed<[string, string][]>(() => {
  if (!vorige.value || toonKruis.value) return []
  const nu = new Set(randen(route.value))
  return vorige.value.map((s, i) => [s, vorige.value![(i + 1) % vorige.value!.length]] as [string, string]).filter(([a, b]) => !nu.has(sleutel(a, b)))
})
const lijnen = computed(() => {
  const l: { route?: string[]; kanten?: [string, string][]; soort: 'vast' | 'oud' | 'kruis' | 'nieuw' }[] = [{ route: route.value, soort: 'vast' }]
  if (toonKruis.value) l.push({ kanten: verbeterReeks[ronde.value].kruis, soort: 'kruis' })
  else if (nieuweKanten.value.length) {
    l.push({ kanten: nieuweKanten.value, soort: 'nieuw' })
    l.push({ kanten: weggehaald.value, soort: 'oud' })
  }
  return l
})
const getal = (x: number) => x.toFixed(1).replace('.', ',')
const zin = computed(() => {
  const kr = verbeterReeks[ronde.value].kruis
  if (k.value === 0) return 'De gulzige route. Zie je kruisingen?'
  if (toonKruis.value) return `${kr[0][0]}–${kr[0][1]} en ${kr[1][0]}–${kr[1][1]} kruisen. Haal die twee kanten weg.`
  if (k.value === 6) return 'Geen kruising meer. Klaar.'
  return 'Keer het stuk ertussen om: twee nieuwe kanten, een kortere route.'
})
</script>

<template>
  <div class="vb">
    <Kaart :routes="lijnen" :breedte="540" />
    <div class="vb-zij">
      <p class="vb-getal">{{ getal(lengte(route)) }}</p>
      <p class="les-bijschrift">lengte van de route</p>
      <p class="vb-zin">{{ zin }}</p>
    </div>
  </div>
</template>

<style>
.vb { display: grid; grid-template-columns: 540px 1fr; gap: 28px; align-items: start; margin-top: 4px; }
.slidev-layout p.vb-getal { font-size: 72px; font-weight: 900; line-height: 1; margin: 12px 0 0; color: var(--c-forest); }
.slidev-layout p.vb-zin { font-size: 24px; margin-top: 16px; min-height: 3.2em; }
@container dia (max-width: 700px) {
  .vb { grid-template-columns: 1fr; gap: 8px; }
}
</style>
