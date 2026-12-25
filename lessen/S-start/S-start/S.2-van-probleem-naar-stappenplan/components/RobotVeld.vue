<script lang="ts">
/**
 * Het raster met de robot. Dit onderdeel tekent alleen; RobotSpoor (klik voor klik)
 * en RobotDemo (knoppen) rekenen met `loop` uit waar de robot staat.
 * Kolommen heten A, B, C ... van links naar rechts, rijen 1, 2, 3 ... van onder naar boven.
 */
export type Opdracht = 'vooruit' | 'draai links' | 'draai rechts'
export interface Stand {
  kolom: number
  rij: number
  /** 0 omhoog, 1 naar rechts, 2 omlaag, 3 naar links. */
  richting: number
  /** Opgetelde draaihoek in graden, zodat de robot altijd de korte kant op draait. */
  hoek: number
  /** De robot wilde van het raster af en is gestopt. */
  botsing: boolean
}
export const kijkWoord = ['omhoog', 'naar rechts', 'omlaag', 'naar links']

/** "C1" en "omhoog" worden een Stand. */
export function leesStand(vak: string, kijkt = 'omhoog'): Stand {
  const richting = Math.max(0, ['omhoog', 'rechts', 'omlaag', 'links'].indexOf(kijkt))
  return { kolom: vak.charCodeAt(0) - 65, rij: Number(vak.slice(1)) - 1, richting, hoek: richting * 90, botsing: false }
}
export function vakNaam(s: { kolom: number; rij: number }) {
  return `${String.fromCharCode(65 + s.kolom)}${s.rij + 1}`
}
/** Alle standen: voor de eerste opdracht, en na elke opdracht. Na een botsing verandert er niets meer. */
export function loop(start: Stand, opdrachten: string[], breedte = 5, hoogte = 5): Stand[] {
  const uit: Stand[] = [start]
  for (const opdracht of opdrachten) uit.push(voerUit(uit[uit.length - 1], opdracht, breedte, hoogte))
  return uit
}

function voerUit(s: Stand, opdracht: string, breedte: number, hoogte: number): Stand {
  if (s.botsing) return s
  if (opdracht === 'draai links') return { ...s, richting: (s.richting + 3) % 4, hoek: s.hoek - 90 }
  if (opdracht === 'draai rechts') return { ...s, richting: (s.richting + 1) % 4, hoek: s.hoek + 90 }
  const kolom = s.kolom + [0, 1, 0, -1][s.richting]
  const rij = s.rij + [1, 0, -1, 0][s.richting]
  const eraf = kolom < 0 || rij < 0 || kolom >= breedte || rij >= hoogte
  return eraf ? { ...s, botsing: true } : { ...s, kolom, rij }
}
</script>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  stand: Stand
  /** De standen tot nu toe; hieruit volgt het spoor. */
  spoor?: Stand[]
  start?: Stand | null
  doel?: { kolom: number; rij: number } | null
  breedte?: number
  hoogte?: number
  cel?: number
  /** Draai pas nadat de robot is aangekomen (voor een hele ronde per klik). */
  naElkaar?: boolean
}>(), { spoor: () => [], start: null, doel: null, breedte: 5, hoogte: 5, cel: 54, naElkaar: false })

const rand = 26
const w = computed(() => props.breedte * props.cel + rand)
const h = computed(() => props.hoogte * props.cel + rand)
function cx(kolom: number) { return rand + (kolom + 0.5) * props.cel }
function cy(rij: number) { return (props.hoogte - rij - 0.5) * props.cel }
const lijn = computed(() => props.spoor.map(s => `${cx(s.kolom)},${cy(s.rij)}`).join(' '))
</script>

<template>
  <svg class="veld" :viewBox="`0 0 ${w} ${h}`" :style="{ width: `${w}px`, height: `${h}px` }">
    <template v-for="r in hoogte" :key="`r${r}`">
      <text class="veld-naam" :x="rand - 10" :y="cy(r - 1) + 6" text-anchor="end">{{ r }}</text>
      <rect
        v-for="k in breedte"
        :key="`k${k}`"
        class="veld-vak"
        :x="cx(k - 1) - cel / 2 + 2" :y="cy(r - 1) - cel / 2 + 2" :width="cel - 4" :height="cel - 4" rx="5"
      />
    </template>
    <text v-for="k in breedte" :key="`n${k}`" class="veld-naam" :x="cx(k - 1)" :y="h - 5" text-anchor="middle">
      {{ String.fromCharCode(64 + k) }}
    </text>
    <g v-if="doel" class="veld-doel">
      <rect :x="cx(doel.kolom) - cel / 2 + 2" :y="cy(doel.rij) - cel / 2 + 2" :width="cel - 4" :height="cel - 4" rx="5" />
      <path :d="`M ${cx(doel.kolom) - 8} ${cy(doel.rij) + 15} v -30 l 20 8 l -20 8`" />
    </g>
    <circle v-if="start" class="veld-start" :cx="cx(start.kolom)" :cy="cy(start.rij)" r="7" />
    <polyline class="veld-spoor" :points="lijn" />
    <g class="veld-plek" :class="{ 'is-na-elkaar': naElkaar }" :style="{ transform: `translate(${cx(stand.kolom)}px, ${cy(stand.rij)}px)` }">
      <g class="veld-draai" :style="{ transform: `rotate(${stand.hoek}deg)` }">
        <polygon class="veld-robot" :class="{ 'is-botsing': stand.botsing }" points="0,-19 15,15 0,7 -15,15" />
      </g>
    </g>
  </svg>
</template>

<style>
.veld { display: block; flex: none; overflow: visible; }
.veld-vak { fill: none; stroke: var(--c-sage); stroke-width: 2; }
.veld-naam {
  font-family: var(--f-sans);
  font-size: 17px;
  font-weight: 700;
  fill: var(--c-moss);
}
.veld-doel rect { fill: var(--c-sunflower); }
.veld-doel path { fill: var(--c-forest); stroke: var(--c-forest); stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; }
.veld-start { fill: var(--c-sage); }
.veld-spoor {
  fill: none;
  stroke: var(--c-sage);
  stroke-width: 8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.veld-plek { transition: transform 0.5s cubic-bezier(0.65, 0, 0.35, 1); }
.veld-draai { transition: transform 0.4s ease; }
.veld-plek.is-na-elkaar .veld-draai { transition-delay: 0.5s; }
.veld-robot { fill: var(--c-forest); stroke: var(--c-forest); stroke-width: 3; stroke-linejoin: round; }
.veld-robot.is-botsing { stroke: var(--c-sunflower); stroke-width: 5; }
</style>
