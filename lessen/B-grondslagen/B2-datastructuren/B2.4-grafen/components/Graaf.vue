<script setup lang="ts">
/**
 * Een graaf als tekening: knopen (cirkels met een naam) en kanten (lijnen).
 * Geen eigen klikken: de ouder bepaalt het beeld via de eigenschappen.
 *
 *   <Graaf :toestand="{ Sam: 'huidig', Noor: 'wacht' }" :ronde="{ Sam: 0 }" />
 *
 * - `toestand`: per knoop 'nieuw' (nog niet gezien), 'wacht' (in de wachtrij), 'huidig' of 'klaar'.
 * - `markeer`: namen van knopen die oplichten (zonder toestand), `kantenMarkeer`: kanten die oplichten.
 * - `ronde`: per knoop een getal dat als badge boven de knoop komt.
 * - `knopen` en `kanten`: eigen graaf in plaats van de vriendengroep.
 */
import { computed } from 'vue'
import { knopen as standaardKnopen, kanten as standaardKanten } from './graafdata'
import type { Knoop } from './graafdata'

const props = withDefaults(defineProps<{
  knopen?: Knoop[]
  kanten?: [string, string][]
  toestand?: Record<string, string>
  markeer?: string[]
  kantenMarkeer?: [string, string][]
  ronde?: Record<string, number>
  breedte?: number
  zonderNamen?: boolean
}>(), {
  knopen: () => standaardKnopen,
  kanten: () => standaardKanten,
  toestand: () => ({}),
  markeer: () => [],
  kantenMarkeer: () => [],
  ronde: () => ({}),
  breedte: 420,
  zonderNamen: false,
})

const plek = computed(() => {
  const m: Record<string, Knoop> = {}
  for (const k of props.knopen) m[k.naam] = k
  return m
})
const xs = computed(() => props.knopen.map(k => k.x))
const ys = computed(() => props.knopen.map(k => k.y))
const kijk = computed(() => {
  const x0 = Math.min(...xs.value) - 44
  const x1 = Math.max(...xs.value) + 44
  const y0 = Math.min(...ys.value) - 44
  const y1 = Math.max(...ys.value) + 44
  return { x0, y0, b: x1 - x0, h: y1 - y0 }
})
function isMarkeer(a: string, b: string) {
  return props.kantenMarkeer.some(([p, q]) => (p === a && q === b) || (p === b && q === a))
}
function klas(naam: string) {
  const t = props.toestand[naam] ?? ''
  return { [`is-${t}`]: t !== '', 'is-licht': props.markeer.includes(naam) }
}
</script>

<template>
  <svg
    class="graaf"
    :viewBox="`${kijk.x0} ${kijk.y0} ${kijk.b} ${kijk.h}`"
    :style="{ width: `${breedte}px` }"
  >
    <line
      v-for="([a, b], i) in kanten"
      :key="`k${i}`"
      class="graaf-kant"
      :class="{ 'is-licht': isMarkeer(a, b) }"
      :x1="plek[a].x" :y1="plek[a].y" :x2="plek[b].x" :y2="plek[b].y"
    />
    <g v-for="k in knopen" :key="k.naam" class="graaf-knoop" :class="klas(k.naam)">
      <circle :cx="k.x" :cy="k.y" r="31" />
      <text v-if="!zonderNamen" :x="k.x" :y="k.y + 6" text-anchor="middle">{{ k.naam }}</text>
      <g v-if="ronde[k.naam] !== undefined" class="graaf-badge">
        <circle :cx="k.x + 24" :cy="k.y - 24" r="12" />
        <text :x="k.x + 24" :y="k.y - 19" text-anchor="middle">{{ ronde[k.naam] }}</text>
      </g>
    </g>
  </svg>
</template>

<style>
.graaf { display: block; overflow: visible; }
.graaf-kant {
  stroke: var(--c-moss);
  stroke-width: 3;
  stroke-linecap: round;
  transition: stroke 0.3s ease;
}
.graaf-kant.is-licht { stroke: var(--c-sunflower); stroke-width: 6; }
.graaf-knoop circle { fill: var(--c-sage); transition: fill 0.3s ease; }
.graaf-knoop text {
  font-family: var(--f-sans);
  font-size: 17px;
  font-weight: 700;
  fill: var(--c-ink);
}
.graaf-knoop.is-licht circle { fill: var(--c-sunflower); }
.graaf-knoop.is-wacht circle { fill: var(--c-sunflower); }
.graaf-knoop.is-huidig circle { fill: var(--c-forest); }
.graaf-knoop.is-huidig text { fill: var(--c-cream); }
.graaf-knoop.is-klaar circle { fill: var(--c-moss); }
.graaf-knoop.is-klaar text { fill: var(--c-cream); }
.graaf-badge circle { fill: var(--c-ink); }
.graaf-badge text { fill: var(--c-cream); font-size: 14px; }
</style>
