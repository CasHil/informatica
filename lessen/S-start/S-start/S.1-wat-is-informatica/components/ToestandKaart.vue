<script setup lang="ts">
/**
 * De kaart van alle toestanden van wolf, geit en kool, één klik per denkstap.
 * Een toestand is "wie staat links | wie staat rechts" (B boer, W wolf, G geit, K kool).
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <ToestandKaart />            de kaart groeit vanaf het begin (voordoen): clicks: 5
 *   <ToestandKaart volledig />   de hele kaart, daarna de twee kortste routes: clicks: 3
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ volledig?: boolean; at?: number }>(), { volledig: false, at: 1 })

interface Knoop { id: string; tekst: string; kolom: number; rij: number; fout?: boolean }
const knopen: Knoop[] = [
  { id: 's', tekst: 'BWGK | -', kolom: 0, rij: 0 },
  { id: 'a', tekst: 'WK | BG', kolom: 1, rij: 0 },
  { id: 'b', tekst: 'BWK | G', kolom: 2, rij: 0 },
  { id: 'c1', tekst: 'K | BWG', kolom: 3, rij: -1 },
  { id: 'c2', tekst: 'W | BGK', kolom: 3, rij: 1 },
  { id: 'd1', tekst: 'BGK | W', kolom: 4, rij: -1 },
  { id: 'd2', tekst: 'BWG | K', kolom: 4, rij: 1 },
  { id: 'e', tekst: 'G | BWK', kolom: 5, rij: 0 },
  { id: 'f', tekst: 'BG | WK', kolom: 6, rij: 0 },
  { id: 'g', tekst: '- | BWGK', kolom: 7, rij: 0 },
  // De drie overtochten vanaf het begin die niet veilig zijn (alleen bij het voordoen).
  { id: 'x1', tekst: 'WGK | B', kolom: 1, rij: -1, fout: true },
  { id: 'x2', tekst: 'GK | BW', kolom: 1, rij: 1, fout: true },
  { id: 'x3', tekst: 'WG | BK', kolom: 0, rij: 1, fout: true },
]
const lijnen: [string, string][] = [
  ['s', 'a'], ['a', 'b'], ['b', 'c1'], ['b', 'c2'], ['c1', 'd1'], ['c2', 'd2'],
  ['d1', 'e'], ['d2', 'e'], ['e', 'f'], ['f', 'g'], ['s', 'x1'], ['s', 'x2'], ['s', 'x3'],
]
const routeBoven = ['s', 'a', 'b', 'c1', 'd1', 'e', 'f', 'g']
const routeOnder = ['s', 'a', 'b', 'c2', 'd2', 'e', 'f', 'g']

interface Beeld {
  zichtbaar: string[]
  /** Overtochten die zijn afgekeurd: doorgestreept en vaag. */
  afgekeurd: boolean
  route: string[]
  vraag: string | null
  gedachte: string
}
const opbouw: Beeld[] = [
  { zichtbaar: ['s'], afgekeurd: false, route: [], vraag: null,
    gedachte: 'Het begin: iedereen staat links. Ik schrijf BWGK | -.' },
  { zichtbaar: ['s', 'a', 'x1', 'x2', 'x3'], afgekeurd: false, route: [], vraag: null,
    gedachte: 'De boer vaart alleen, of met de wolf, de geit of de kool. Dat zijn vier overtochten.' },
  { zichtbaar: ['s', 'a', 'x1', 'x2', 'x3'], afgekeurd: true, route: [], vraag: null,
    gedachte: 'Bij drie ervan wordt er links iets opgegeten. Alleen de geit meenemen is veilig.' },
  { zichtbaar: ['s', 'a', 'x1', 'x2', 'x3', 'b'], afgekeurd: true, route: [], vraag: null,
    gedachte: 'Vaar ik met de geit terug, dan ben ik weer bij het begin. Alleen terugvaren geeft iets nieuws: BWK | G.' },
  { zichtbaar: ['s', 'a', 'x1', 'x2', 'x3', 'b', 'c1', 'c2'], afgekeurd: true, route: [], vraag: null,
    gedachte: 'Nu kan de wolf mee of de kool mee. Twee nieuwe toestanden: de kaart splitst.' },
  { zichtbaar: ['s', 'a', 'x1', 'x2', 'x3', 'b', 'c1', 'c2'], afgekeurd: true, route: [], vraag: 'c1',
    gedachte: 'Hoe gaat het verder vanaf K | BWG? Welke overtochten zijn daar veilig?' },
]
const heel = ['s', 'a', 'b', 'c1', 'c2', 'd1', 'd2', 'e', 'f', 'g']
const lezen: Beeld[] = [
  { zichtbaar: heel, afgekeurd: true, route: [], vraag: null,
    gedachte: 'De hele kaart: 10 toestanden. Elke lijn is één overtocht, heen of terug.' },
  { zichtbaar: heel, afgekeurd: true, route: routeBoven, vraag: null,
    gedachte: 'Een route van begin naar eind is een oplossing. Deze heeft 7 overtochten.' },
  { zichtbaar: heel, afgekeurd: true, route: routeOnder, vraag: null,
    gedachte: 'Er is nog een route van 7 overtochten. Meer korte routes zijn er niet.' },
  { zichtbaar: heel, afgekeurd: true, route: [], vraag: null,
    gedachte: 'Korter dan 7 kan niet: elke route van begin naar eind gaat over minstens 7 lijnen.' },
]

const { $clicks } = useSlideContext()
const beelden = computed(() => (props.volledig ? lezen : opbouw))
const beeld = computed(() =>
  beelden.value[Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), beelden.value.length - 1)])

// Smal scherm: de kaart staat rechtop (de kolommen worden rijen, drie banen naast elkaar), op 960 breed zoals altijd.
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => stageBreedte.value < 700)
const W = computed(() => (smal.value ? stageBreedte.value - 40 : 848))
const B = computed(() => (smal.value ? 124 : 96))
const H = computed(() => (smal.value ? 42 : 50))
const pasX = 107
const pasY = 76
const pasR = 56
const boven = 1
const hoogte = computed(() => (smal.value ? 8 * pasR : 3 * pasY))
function x(k: Knoop) { return smal.value ? W.value / 2 + k.rij * (W.value / 3) : k.kolom * pasX + 96 / 2 + 2 }
function y(k: Knoop) { return smal.value ? k.kolom * pasR + pasR / 2 : (k.rij + boven) * pasY + pasY / 2 }
const perId = Object.fromEntries(knopen.map(k => [k.id, k]))
function aan(id: string) { return beeld.value.zichtbaar.includes(id) }
function opRoute(a: string, b?: string) {
  const r = beeld.value.route
  if (!b) return r.includes(a)
  const i = r.indexOf(a)
  return i >= 0 && (r[i + 1] === b || r[i - 1] === b)
}
</script>

<template>
  <div class="kaart">
    <svg :viewBox="`0 0 ${W} ${hoogte}`" class="kaart-svg" :style="{ width: `${W}px`, height: `${hoogte}px` }">
      <line
        v-for="[a, b] in lijnen"
        :key="a + b"
        class="kaart-lijn"
        :class="{
          'is-aan': aan(a) && aan(b),
          'is-fout': perId[b].fout && beeld.afgekeurd,
          'is-route': opRoute(a, b),
          'is-stil': beeld.route.length > 0 && !opRoute(a, b),
        }"
        :x1="x(perId[a])" :y1="y(perId[a])" :x2="x(perId[b])" :y2="y(perId[b])"
      />
      <!-- Dekkende ondergrond: een lijn schijnt anders door een vage toestand en lijkt die door te strepen. -->
      <rect
        v-for="k in knopen"
        :key="`o${k.id}`"
        class="kaart-onder"
        :class="{ 'is-aan': aan(k.id) }"
        :x="x(k) - B / 2" :y="y(k) - H / 2" :width="B" :height="H" rx="6"
      />
      <g
        v-for="k in knopen"
        :key="k.id"
        class="kaart-knoop"
        :class="{
          'is-aan': aan(k.id),
          'is-fout': k.fout && beeld.afgekeurd,
          'is-route': opRoute(k.id),
          'is-stil': beeld.route.length > 0 && !opRoute(k.id),
          'is-vraag': beeld.vraag === k.id,
          'is-rand': k.id === 's' || k.id === 'g',
        }"
      >
        <rect :x="x(k) - B / 2" :y="y(k) - H / 2" :width="B" :height="H" rx="6" />
        <text :x="x(k)" :y="y(k) + 7" text-anchor="middle">{{ k.tekst }}</text>
        <line v-if="k.fout" class="kaart-streep" :x1="x(k) - B / 2 + 6" :y1="y(k)" :x2="x(k) + B / 2 - 6" :y2="y(k)" />
      </g>
    </svg>
    <p class="kaart-gedachte">{{ beeld.gedachte }}</p>
  </div>
</template>

<style>
.kaart { margin-top: -6px; }
.kaart-svg { display: block; width: 848px; overflow: visible; }
.kaart-lijn {
  stroke: var(--c-moss);
  stroke-width: 4;
  stroke-linecap: round;
  opacity: 0;
  transition: opacity 0.4s ease, stroke 0.3s ease, stroke-width 0.3s ease;
}
.kaart-lijn.is-aan { opacity: 1; }
.kaart-lijn.is-aan.is-fout { stroke: #625F55; stroke-dasharray: 2 9; }
.kaart-lijn.is-aan.is-stil { stroke: #625F55; stroke-dasharray: 10 8; }
.kaart-lijn.is-route { stroke: var(--c-sunflower); stroke-width: 9; }
.kaart-onder { fill: var(--c-cream); opacity: 0; }
.kaart-onder.is-aan { opacity: 1; }
.kaart-knoop { opacity: 0; transition: opacity 0.4s ease; }
.kaart-knoop.is-aan { opacity: 1; }
.kaart-knoop rect {
  fill: var(--c-sage);
  stroke: var(--c-sage);
  stroke-width: 3;
  transition: fill 0.3s ease, stroke 0.3s ease;
}
.kaart-knoop text {
  font-family: var(--f-sans);
  font-size: 19px;
  font-weight: 700;
  fill: var(--c-ink);
  font-variant-numeric: tabular-nums;
}
.kaart-knoop.is-rand rect { fill: var(--c-forest); stroke: var(--c-forest); }
.kaart-knoop.is-rand text { fill: var(--c-cream); }
.kaart-knoop.is-route rect { fill: var(--c-sunflower); stroke: var(--c-sunflower); }
.kaart-knoop.is-route text { fill: var(--c-ink); }
.kaart-knoop.is-vraag rect { stroke: var(--c-sunflower); stroke-width: 5; }
.kaart-knoop.is-aan.is-stil rect,
.kaart-knoop.is-aan.is-fout rect { fill: var(--c-cream); stroke: #625F55; stroke-dasharray: 6 4; stroke-width: 2; }
.kaart-knoop.is-aan.is-stil text,
.kaart-knoop.is-aan.is-fout text { fill: #625F55; }
.kaart-streep { stroke: var(--c-ink); stroke-width: 3; opacity: 0; transition: opacity 0.3s ease; }
.kaart-knoop.is-fout .kaart-streep { opacity: 1; }
.slidev-layout p.kaart-gedachte {
  font-size: var(--t-body);
  min-height: 2.7em;
  margin: 10px 0 0;
  max-width: 848px;
}
</style>
