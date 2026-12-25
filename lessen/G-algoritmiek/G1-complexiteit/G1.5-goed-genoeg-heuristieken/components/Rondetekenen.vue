<script setup lang="ts">
/**
 * De docent tekent een ronde: klik de steden aan in de volgorde van de route. Je ziet de lengte groeien.
 * Na de negende stad sluit de ronde zich vanzelf. "Toon de beste" laat de kortste ronde van alle
 * 20 160 mogelijke zien. Geen kliknummer: bedien het in het venster dat de klas ziet.
 *
 *   <Rondetekenen />
 */
import { computed, ref } from 'vue'
import Kaart from './Kaart.vue'
import { steden, lengte, besteRoute } from './data'
import { vind } from '../../../../../addon/gedeeld/vind'

const route = ref<string[]>([])
const toon = ref<'' | 'beste'>('')
const pogingen = ref<number[]>([])

const klaar = computed(() => route.value.length === steden.length)
const getal = (x: number) => x.toFixed(1).replace('.', ',')
const nu = computed(() => {
  if (toon.value === 'beste') return lengte(besteRoute)
  if (route.value.length < 2) return 0
  if (klaar.value) return lengte(route.value)
  let t = 0
  for (let i = 0; i < route.value.length - 1; i++) {
    const a = vind(steden, s => s.id === route.value[i])
    const b = vind(steden, s => s.id === route.value[i + 1])
    t += Math.hypot(a.x - b.x, a.y - b.y)
  }
  return t
})
const lijnen = computed(() => {
  if (toon.value === 'beste') return [{ route: besteRoute, soort: 'vast' as const }]
  return [{ route: route.value, soort: 'vast' as const, open: !klaar.value }]
})
const beste = computed(() => (pogingen.value.length ? Math.min(...pogingen.value) : null))

function klik(id: string) {
  if (toon.value || klaar.value || route.value.includes(id)) return
  route.value = [...route.value, id]
  if (route.value.length === steden.length) pogingen.value = [...pogingen.value, lengte(route.value)]
}
function wis() { route.value = []; toon.value = '' }
function laatBeste() { toon.value = 'beste' }
function terug() { if (!toon.value && !klaar.value) route.value = route.value.slice(0, -1) }
</script>

<template>
  <div class="rt2">
    <Kaart :routes="lijnen" :huidig="toon ? '' : route[route.length - 1]" :bezocht="toon ? [] : route" klikbaar :breedte="540" @klik="klik" />
    <div class="rt2-zij">
      <p class="rt2-regel">Lengte: <b>{{ getal(nu) }}</b></p>
      <p class="les-bijschrift">{{ toon ? 'De kortste van alle 20 160 rondes.' : klaar ? 'De ronde is rond.' : `Steden gekozen: ${route.length} van ${steden.length}` }}</p>
      <p v-if="beste !== null" class="les-bijschrift">Beste van jullie pogingen: {{ getal(beste) }} ({{ pogingen.length }} {{ pogingen.length === 1 ? 'poging' : 'pogingen' }})</p>
      <div class="rt2-knoppen">
        <button class="les-knop is-stil" @click.stop="terug">Een terug</button>
        <button class="les-knop is-stil" @click.stop="wis">Opnieuw</button>
        <button class="les-knop" @click.stop="laatBeste">Toon de beste</button>
      </div>
    </div>
  </div>
</template>

<style>
.rt2 { display: grid; grid-template-columns: 540px 1fr; gap: 28px; align-items: start; margin-top: 4px; }
.slidev-layout p.rt2-regel { font-size: 30px; margin: 8px 0 0; }
.rt2-knoppen { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 14px; }
@container dia (max-width: 700px) {
  .rt2 { grid-template-columns: 1fr; gap: 8px; }
  .rt2 .les-knop { min-height: 36px; }
}
</style>
