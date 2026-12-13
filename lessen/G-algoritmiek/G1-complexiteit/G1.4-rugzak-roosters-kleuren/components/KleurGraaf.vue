<script setup lang="ts">
/**
 * Een graaf kleuren: knopen (cirkels) en kanten (lijnen). Twee knopen met een kant
 * ertussen mogen niet dezelfde kleur hebben. Kanten waar dat wel zo is, worden dik.
 *
 * Twee manieren van gebruik:
 *  - vast beeld (de ouder bepaalt alles, bijvoorbeeld uit $clicks):
 *      <KleurGraaf :knopen="k" :kanten="e" :kleur="{ A: 1, B: 2 }" />
 *  - vrij (de docent klikt op een knoop: 0 = nog geen kleur, dan 1, 2, 3, terug naar 0):
 *      <KleurGraaf :knopen="k" :kanten="e" vrij />
 *
 * - `knopen`: [{ id, x, y }] met x en y in een vlak van `breedte` bij `hoogte`.
 * - `kanten`: [['A', 'B'], ...].
 * - `kleuren`: aantal kleuren bij het klikken (standaard 3). Kleur 1 is donkerblauw,
 *   2 zonnebloemgeel, 3 lichtpaars, 4 grijsblauw. Het kleurnummer staat ook bij de knoop.
 * - `kleur`: { knoop: kleurnummer } in vast beeld.
 * - `naam`: { knoop: tekst } als de tekst in de cirkel anders moet zijn dan de id.
 * - `zichtbaar`: ids van de knopen die getekend worden (standaard alle).
 * - `kantenZichtbaar`: aantal kanten dat getekend wordt (standaard alle).
 * - `markeer`: ids van knopen die een rand krijgen (de knoop die nu aan de beurt is).
 * - `toonBotsing`: false verbergt de dikke lijn bij een botsing (standaard true).
 * - `teller`: toon "Botsingen: n" onder de tekening.
 */
import { computed, ref } from 'vue'

interface Knoop { id: string; x: number; y: number }

const props = withDefaults(defineProps<{
  knopen: Knoop[]
  kanten: [string, string][]
  kleur?: Record<string, number>
  naam?: Record<string, string>
  zichtbaar?: string[]
  kantenZichtbaar?: number
  markeer?: string[]
  kleuren?: number
  vrij?: boolean
  teller?: boolean
  /** Dikke lijn bij een botsing (standaard aan); zet uit als de klas de botsing zelf moet vinden. */
  toonBotsing?: boolean
  breedte?: number
  hoogte?: number
  /** Afmetingen van het tekenvlak; kleiner of groter tonen kan met breedte en hoogte. */
  vbBreedte?: number
  vbHoogte?: number
}>(), {
  kleur: () => ({}),
  naam: () => ({}),
  markeer: () => [],
  kleuren: 3,
  vrij: false,
  teller: false,
  toonBotsing: true,
  breedte: 600,
  hoogte: 340,
  vbBreedte: undefined,
  vbHoogte: undefined,
})

const eigen = ref<Record<string, number>>({})
const huidig = computed(() => (props.vrij ? eigen.value : props.kleur))

const plek = computed(() => {
  const m: Record<string, Knoop> = {}
  for (const k of props.knopen) m[k.id] = k
  return m
})
const zien = computed(() => new Set(props.zichtbaar ?? props.knopen.map(k => k.id)))
const kantenGetekend = computed(() =>
  props.kanten
    .slice(0, props.kantenZichtbaar ?? props.kanten.length)
    .filter(([a, b]) => zien.value.has(a) && zien.value.has(b)))

function botst([a, b]: [string, string]) {
  const x = huidig.value[a] ?? 0
  const y = huidig.value[b] ?? 0
  return x > 0 && x === y
}
const botsingen = computed(() => kantenGetekend.value.filter(botst).length)

function klik(id: string) {
  if (!props.vrij) return
  eigen.value = { ...eigen.value, [id]: ((eigen.value[id] ?? 0) + 1) % (props.kleuren + 1) }
}
function wis() { eigen.value = {} }

const R = 24
</script>

<template>
  <div class="kg">
    <svg :viewBox="`0 0 ${vbBreedte ?? breedte} ${vbHoogte ?? hoogte}`" :width="breedte" :height="hoogte">
      <line
        v-for="(e, i) in kantenGetekend"
        :key="'k' + i"
        :x1="plek[e[0]].x" :y1="plek[e[0]].y"
        :x2="plek[e[1]].x" :y2="plek[e[1]].y"
        class="kg-kant"
        :class="{ 'is-botsing': toonBotsing && botst(e) }"
      />
      <g
        v-for="k in knopen.filter(k => zien.has(k.id))"
        :key="k.id"
        class="kg-knoop"
        :class="[`kleur-${huidig[k.id] ?? 0}`, { 'is-markeer': markeer.includes(k.id), 'is-klik': vrij }]"
        :transform="`translate(${k.x} ${k.y})`"
        @click.stop="klik(k.id)"
      >
        <circle :r="R" />
        <text class="kg-naam" y="1" text-anchor="middle" dominant-baseline="middle">{{ naam[k.id] ?? k.id }}</text>
        <text v-if="(huidig[k.id] ?? 0) > 0" class="kg-nr" :x="R - 2" :y="-R + 4" text-anchor="middle">{{ huidig[k.id] }}</text>
      </g>
    </svg>
    <div v-if="teller || vrij" class="kg-voet">
      <span>Botsingen: <b>{{ botsingen }}</b></span>
      <button v-if="vrij" class="les-knop is-stil" @click.stop="wis">Wis alle kleuren</button>
    </div>
  </div>
</template>

<style>
.kg svg { display: block; }
.kg-kant { stroke: var(--c-moss); stroke-width: 3; }
.kg-kant.is-botsing { stroke: var(--c-ink); stroke-width: 8; stroke-dasharray: 2 7; stroke-linecap: round; }
.kg-knoop circle { stroke: var(--c-forest); stroke-width: 3; transition: fill 0.25s ease; }
.kg-knoop.is-klik { cursor: pointer; }
.kg-knoop.is-markeer circle { stroke: var(--c-ink); stroke-width: 6; }
.kg-knoop.kleur-0 circle { fill: var(--c-cream); }
.kg-knoop.kleur-1 circle { fill: var(--c-forest); }
.kg-knoop.kleur-2 circle { fill: var(--c-sunflower); }
.kg-knoop.kleur-3 circle { fill: var(--c-sage); }
.kg-knoop.kleur-4 circle { fill: var(--c-moss); }
.kg-naam { font-family: var(--f-sans); font-size: 20px; font-weight: 900; fill: var(--c-ink); }
.kg-knoop.kleur-1 .kg-naam, .kg-knoop.kleur-4 .kg-naam { fill: var(--c-cream); }
.kg-nr { font-family: var(--f-sans); font-size: 18px; font-weight: 900; fill: var(--c-ink); }
.kg-voet { display: flex; gap: 24px; align-items: center; font-size: 22px; margin-top: 4px; }
@container dia (max-width: 700px) {
  .kg svg { max-width: 100%; height: auto; }
  .kg-naam { font-size: 24px; }
  .kg-nr { font-size: 22px; }
  .kg-voet { font-size: 20px; flex-wrap: wrap; gap: 8px 24px; }
  .kg-voet .les-knop { min-height: 36px; }
}
@media (prefers-reduced-motion: reduce) {
  .kg-knoop circle { transition: none; }
}
</style>
