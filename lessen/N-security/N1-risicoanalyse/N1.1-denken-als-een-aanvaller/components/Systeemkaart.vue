<script setup lang="ts">
/**
 * Een systeem als tekening: onderdelen (knopen) met verbindingen, en per klik komt er
 * een genummerde plek bij waar iets mis kan gaan, met een zin eronder.
 * Het beeld hangt alleen af van het kliknummer ($clicks): terug klikken en springen werken.
 * Zet `clicks:` op de slide gelijk aan het aantal punten.
 *
 *   <Systeemkaart :knopen="[...]" :lijnen="[['a','b']]" :punten="[{ bij: 'a', tekst: '...' }]" />
 *
 * - knopen: { id, naam, x, y, mens? }  (x en y in de tekening van 840 bij 300)
 * - lijnen: [id, id]
 * - punten: { bij: id of [id, id], tekst, soort? } ; het nummer staat bij het onderdeel of midden op de lijn
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { vind } from '../../../../../addon/gedeeld/vind'

interface Knoop { id: string; naam: string; x: number; y: number; mens?: boolean }
interface Punt { bij: string | [string, string]; tekst: string; label?: string }

const props = withDefaults(defineProps<{
  knopen: Knoop[]
  lijnen: [string, string][]
  punten: Punt[]
  at?: number
  /** Toon "n plekken" bij de tekst. */
  telt?: boolean
}>(), { at: 1, telt: true })

const { $clicks } = useSlideContext()
const n = computed(() => Math.min(props.punten.length, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

// Op een smalle telefoon (podium minder dan 700px) krijgt de tekening de breedte van het podium en blijven
// de letters op ware grootte; de onderdelen schuiven dichter naar elkaar. In de dia's is breedte 960: de oude tekening.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
const W = computed(() => (smal.value ? breedte.value - 40 : 840))
const B = computed(() => (smal.value ? 98 : 150))
const H = computed(() => (smal.value ? 40 : 50))
const kn = computed(() => props.knopen.map((k) => ({ ...k, x: smal.value ? Math.max(B.value / 2 + 2, (k.x * W.value) / 840) : k.x })))
const knoop = (id: string) => vind(kn.value, (k) => k.id === id)

const plaatsen = computed(() =>
  props.punten.map((p) => {
    if (typeof p.bij === 'string') {
      const k = knoop(p.bij)
      return { x: k.x + B.value / 2 - 6, y: k.y - H.value / 2 }
    }
    const a = knoop(p.bij[0])
    const b = knoop(p.bij[1])
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
  }),
)
const nu = computed(() => (n.value > 0 ? props.punten[n.value - 1] : null))
</script>

<template>
  <div class="sk">
    <svg :viewBox="`0 0 ${W} 300`" class="sk-svg" role="img" aria-label="Kaart van het systeem met onderdelen en verbindingen">
      <line
        v-for="(l, i) in lijnen"
        :key="'l' + i"
        :x1="knoop(l[0]).x" :y1="knoop(l[0]).y"
        :x2="knoop(l[1]).x" :y2="knoop(l[1]).y"
        class="sk-lijn"
      />
      <g v-for="k in kn" :key="k.id">
        <rect
          :x="k.x - B / 2" :y="k.y - H / 2" :width="B" :height="H" rx="6"
          class="sk-knoop" :class="{ 'is-mens': k.mens }"
        />
        <text :x="k.x" :y="k.y + 7" text-anchor="middle" class="sk-naam" :class="{ 'is-mens': k.mens }">{{ k.naam }}</text>
      </g>
      <g
        v-for="(p, i) in punten"
        :key="'p' + i"
        class="sk-punt"
        :class="{ 'is-open': n > i, 'is-nu': n === i + 1 }"
        :transform="`translate(${plaatsen[i].x} ${plaatsen[i].y})`"
      >
        <circle r="17" />
        <text y="7" text-anchor="middle">{{ p.label ?? i + 1 }}</text>
      </g>
    </svg>
    <p class="sk-tekst" :class="{ 'is-leeg': !nu }">
      <template v-if="nu"><b v-if="telt">{{ nu.label ?? n }}</b> {{ nu.tekst }}</template>
      <template v-else>&nbsp;</template>
    </p>
  </div>
</template>

<style>
.sk { margin-top: 4px; }
.sk-svg { width: 100%; height: auto; display: block; max-height: 330px; }
.sk-lijn { stroke: var(--c-moss); stroke-width: 3; }
.sk-knoop { fill: var(--c-forest); }
.sk-knoop.is-mens { fill: var(--c-sage); }
.sk-naam { font-family: var(--f-sans); font-size: 21px; font-weight: 700; fill: var(--c-cream); }
.sk-naam.is-mens { fill: var(--c-ink); }
.sk-punt { opacity: 0; transition: opacity 0.3s ease; }
.sk-punt circle { fill: var(--c-sunflower); stroke: var(--c-cream); stroke-width: 3; }
.sk-punt text { font-family: var(--f-sans); font-size: 20px; font-weight: 900; fill: var(--c-ink); }
.sk-punt.is-open { opacity: 1; }
.sk-punt.is-nu circle { stroke: var(--c-ink); stroke-width: 4; }
.sk-tekst { font-size: 26px; min-height: 2.6em; margin-top: 10px; line-height: 1.3; }
.sk-tekst b {
  display: inline-block; min-width: 1.5em; text-align: center; margin-right: 8px;
  background: var(--c-sunflower); border-radius: 50%; color: var(--c-ink);
}
@container dia (max-width: 700px) {
  .sk-naam { font-size: 16px; }
  .sk-punt text { font-size: 16px; }
}
</style>
