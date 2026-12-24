<script setup lang="ts">
/**
 * Een kaart met negen steden en één of meer routes. Alleen tekenwerk: de ouder bepaalt wat er staat.
 *
 *   <Kaart :routes="[{ route: ['A', 'C', 'B'], soort: 'vast', open: true }]" huidig="B" :bezocht="['A', 'C']" />
 *
 * - `routes`: lijst van { route, soort, open }. `soort`: 'vast' (donker), 'oud' (zacht, gestippeld),
 *   'kruis' (geel, dik: deze kant gaat eruit), 'nieuw' (geel, dik: deze kant is nieuw), 'stip' (kandidaat).
 *   Zonder `open` wordt de ronde gesloten (laatste stad terug naar de eerste).
 *   Een route mag ook uit losse kanten bestaan: { kanten: [['A', 'C'], ...], soort }.
 * - `huidig`: de stad waar je nu staat (donker gevuld). `bezocht`: steden die al aan de beurt waren (zacht gevuld).
 * - `klik`: geef de id van een stad door aan de ouder (voor een interactieve kaart).
 */
import { computed } from 'vue'
import { steden } from './data'

interface Lijn { route?: string[]; kanten?: [string, string][]; soort: 'vast' | 'oud' | 'kruis' | 'nieuw' | 'stip'; open?: boolean }

const props = withDefaults(defineProps<{
  routes?: Lijn[]
  huidig?: string
  bezocht?: string[]
  breedte?: number
  klikbaar?: boolean
}>(), { routes: () => [], bezocht: () => [], breedte: 560, klikbaar: false })

const emit = defineEmits<{ (e: 'klik', id: string): void }>()

const W = 600
const H = 400
const sx = (x: number) => 50 + (x - 1) * 55
const sy = (y: number) => 40 + (7 - y) * 55
const plek = computed(() => Object.fromEntries(steden.map(s => [s.id, { x: sx(s.x), y: sy(s.y) }])))

const lijnen = computed(() => {
  const uit: { x1: number; y1: number; x2: number; y2: number; soort: string; sleutel: string }[] = []
  props.routes.forEach((r, ri) => {
    const paren: [string, string][] = r.kanten ? r.kanten : []
    if (r.route) {
      const n = r.route.length
      const tot = r.open ? n - 1 : n
      for (let i = 0; i < tot; i++) paren.push([r.route[i], r.route[(i + 1) % n]])
    }
    paren.forEach(([a, b], i) => {
      uit.push({ x1: plek.value[a].x, y1: plek.value[a].y, x2: plek.value[b].x, y2: plek.value[b].y, soort: r.soort, sleutel: `${ri}-${i}` })
    })
  })
  // Zachte en gele lijnen onder de donkere.
  const volgorde: Record<string, number> = { oud: 0, stip: 0, kruis: 1, nieuw: 1, vast: 2 }
  return uit.toSorted((a, b) => volgorde[a.soort] - volgorde[b.soort])
})
</script>

<template>
  <svg class="kt" :viewBox="`0 0 ${W} ${H}`" :width="breedte" :height="(breedte * H) / W">
    <line v-for="l in lijnen" :key="l.sleutel" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" class="kt-lijn" :class="`is-${l.soort}`" />
    <g
      v-for="s in steden"
      :key="s.id"
      class="kt-stad"
      :class="{ 'is-huidig': huidig === s.id, 'is-bezocht': bezocht.includes(s.id), 'is-klik': klikbaar }"
      :transform="`translate(${plek[s.id].x} ${plek[s.id].y})`"
      @click.stop="klikbaar && emit('klik', s.id)"
    >
      <circle r="21" />
      <text y="1" text-anchor="middle" dominant-baseline="middle">{{ s.id }}</text>
    </g>
  </svg>
</template>

<style>
.kt { display: block; }
.kt-lijn { stroke-linecap: round; transition: stroke 0.25s ease; }
.kt-lijn.is-vast { stroke: var(--c-forest); stroke-width: 5; }
.kt-lijn.is-oud { stroke: var(--c-sage); stroke-width: 5; stroke-dasharray: 3 9; }
.kt-lijn.is-stip { stroke: var(--c-moss); stroke-width: 3; stroke-dasharray: 3 9; }
.kt-lijn.is-kruis { stroke: var(--c-sunflower); stroke-width: 11; }
.kt-lijn.is-nieuw { stroke: var(--c-sunflower); stroke-width: 11; }
.kt-stad circle { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 3; transition: fill 0.25s ease; }
.kt-stad text { font-family: var(--f-sans); font-size: 20px; font-weight: 900; fill: var(--c-ink); }
.kt-stad.is-bezocht circle { fill: var(--c-sage); }
.kt-stad.is-huidig circle { fill: var(--c-forest); }
.kt-stad.is-huidig text { fill: var(--c-cream); }
.kt-stad.is-klik { cursor: pointer; }
@container dia (max-width: 700px) {
  .kt { max-width: 100%; height: auto; }
  .kt-stad circle { r: 24px; }
  .kt-stad text { font-size: 24px; }
}
@media (prefers-reduced-motion: reduce) { .kt-lijn, .kt-stad circle { transition: none; } }
</style>
