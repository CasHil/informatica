<script setup lang="ts">
/**
 * K2.1: een schakeling van poorten. Drie standen:
 *  - 'bouw': de onderdelen verschijnen per klik (waarden zijn niet te zien);
 *  - 'reken': alles staat er, de waarden op de draden verschijnen per klik;
 *  - 'speel': alles staat er en de schakelaars zijn aan te klikken (niet aan het kliknummer gebonden).
 * Het beeld hangt in 'bouw' en 'reken' alleen af van het kliknummer.
 *
 *   <Schakeling modus="reken" :invoer="{ A: 0, B: 1, C: 1 }"
 *     :poorten="[{ id: 'g1', soort: 'OR', in: ['A', 'B'] }, ...]" uit="g3"
 *     :stappen="[['A','B','C'], ['g1'], ['g2'], ['g3']]" :zeg="['...', '...']" />
 *
 * - `invoer`: de schakelaars en hun beginwaarde (de volgorde bepaalt de plaats van boven naar onder).
 * - `poorten`: id, soort (AND, OR, NOT, NAND) en `in` (id's van schakelaars of andere poorten).
 * - `uit`: id van het onderdeel dat de lamp voedt.
 * - `stappen`: per klik de id's die erbij komen (klik 0 = stappen[0]). Zet `clicks:` op stappen.length - 1.
 * - `zeg`: optionele tekst per klik onder de tekening.
 */
import { computed, inject, reactive, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { BREED, HOOG, ingangY, rondje, uitX, vorm, waarde, type Soort } from './poort'
import { vind } from '../../../../../addon/gedeeld/vind'

type Poort = { id: string; soort: Soort; in: string[] }
const props = withDefaults(defineProps<{
  modus: 'bouw' | 'reken' | 'speel'
  invoer: Record<string, number>
  poorten: Poort[]
  uit: string
  stappen?: string[][]
  zeg?: string[]
}>(), {})

const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
const { $clicks } = useSlideContext()
const k = computed(() => $clicks.value ?? 0)
const stand = reactive<Record<string, number>>({ ...props.invoer })

const ids = computed(() => Object.keys(props.invoer))
const waarden = computed(() => {
  const w: Record<string, number> = { ...stand }
  const doe = (p: Poort): number => {
    if (p.id in w) return w[p.id]
    const v = p.in.map(i => (i in w ? w[i] : doe(vind(props.poorten, q => q.id === i))))
    return (w[p.id] = waarde(p.soort, v))
  }
  props.poorten.forEach(doe)
  return w
})

// Plaatsing
const laag = computed(() => {
  const l: Record<string, number> = {}
  ids.value.forEach(i => (l[i] = 0))
  const doe = (p: Poort): number => {
    if (p.id in l) return l[p.id]
    return (l[p.id] = 1 + Math.max(...p.in.map(i => (i in l ? l[i] : doe(vind(props.poorten, q => q.id === i))))))
  }
  props.poorten.forEach(doe)
  return l
})
const maxLaag = computed(() => Math.max(...Object.values(laag.value)))
const H = computed(() => Math.max(170, ids.value.length * 62 + 30))
const yPos = computed(() => {
  const y: Record<string, number> = {}
  const n = ids.value.length
  ids.value.forEach((i, j) => (y[i] = 40 + (j * (H.value - 80)) / Math.max(1, n - 1)))
  const doe = (p: Poort): number => {
    if (p.id in y) return y[p.id]
    const ys = p.in.map(i => (i in y ? y[i] : doe(vind(props.poorten, q => q.id === i))))
    return (y[p.id] = ys.reduce((a, b) => a + b, 0) / ys.length)
  }
  props.poorten.forEach(doe)
  // Poorten in dezelfde laag mogen elkaar niet raken.
  for (let l = 1; l <= maxLaag.value; l++) {
    const rij = props.poorten.filter(p => laag.value[p.id] === l).toSorted((a, b) => y[a.id] - y[b.id])
    for (let i = 1; i < rij.length; i++) {
      if (y[rij[i].id] - y[rij[i - 1].id] < 70) y[rij[i].id] = y[rij[i - 1].id] + 70
    }
  }
  return y
})
const X0 = 70
const STAP = computed(() => (smal.value ? Math.max(80, Math.min(150, (breedte.value - 40 - X0 - 62 - 80) / maxLaag.value)) : 150))
const gx = (id: string) => X0 + laag.value[id] * STAP.value
const W = computed(() => X0 + maxLaag.value * STAP.value + 62 + (smal.value ? 80 : 130))
const lampX = computed(() => X0 + maxLaag.value * STAP.value + 62 + (smal.value ? 40 : 70))

/** Uitgangspunt van een onderdeel (waar de draad begint). */
function uitPunt(id: string): [number, number] {
  const p = props.poorten.find(q => q.id === id)
  if (!p) return [X0 - 20, yPos.value[id]]
  return [gx(id) + uitX(p.soort), yPos.value[id]]
}
const draden = computed(() => {
  const d: { van: string; naar: string; x1: number; y1: number; x2: number; y2: number }[] = []
  props.poorten.forEach(p => {
    const ys = ingangY(p.soort, p.in.length)
    p.in.forEach((i, j) => {
      const [x1, y1] = uitPunt(i)
      d.push({ van: i, naar: p.id, x1, y1, x2: gx(p.id), y2: yPos.value[p.id] - 28 + ys[j] })
    })
  })
  const [x1, y1] = uitPunt(props.uit)
  d.push({ van: props.uit, naar: 'lamp', x1, y1, x2: lampX.value - 26, y2: y1 })
  return d
})

// Zichtbaarheid en bekende waarden
const stapIds = (tot: number) => (props.stappen ?? []).slice(0, tot + 1).flat()
const zichtbaar = (id: string) => props.modus !== 'bouw' || stapIds(k.value).includes(id) || (id === 'lamp' && stapIds(k.value).includes(props.uit))
const bekend = (id: string) => props.modus === 'speel' || (props.modus === 'reken' && stapIds(k.value).includes(id))
const draadZichtbaar = (d: { van: string; naar: string }) => zichtbaar(d.van) && zichtbaar(d.naar)
const lampAan = computed(() => bekend(props.uit) && waarden.value[props.uit] === 1)

function wissel(i: string) {
  if (props.modus === 'speel') stand[i] = stand[i] ? 0 : 1
}
const tekst = computed(() => props.zeg?.[Math.min(k.value, (props.zeg?.length ?? 1) - 1)] ?? '')
const grootte = computed(() => ({ w: W.value, h: H.value }))
</script>

<template>
  <div class="sk">
    <svg :viewBox="`0 0 ${grootte.w} ${grootte.h}`" :style="{ width: `${Math.min(760, grootte.w * 1.15)}px` }">
      <!-- draden -->
      <template v-for="(d, i) in draden" :key="i">
        <path
          v-if="draadZichtbaar(d)"
          :d="`M${d.x1},${d.y1} C${d.x1 + 40},${d.y1} ${d.x2 - 40},${d.y2} ${d.x2},${d.y2}`"
          class="sk-draad" :class="{ 'is-1': bekend(d.van) && waarden[d.van] === 1, 'is-0': bekend(d.van) && waarden[d.van] === 0 }"
        />
      </template>
      <!-- schakelaars -->
      <g v-for="i in ids" v-show="zichtbaar(i)" :key="i" :transform="`translate(${X0 - 56},${yPos[i] - 18})`"
         :class="{ 'is-klik': modus === 'speel' }" @click="wissel(i)">
        <rect v-if="smal && modus === 'speel'" x="-4" y="-4" width="44" height="44" fill="transparent" />
        <rect width="36" height="36" rx="6" class="sk-schak" :class="{ 'is-1': stand[i] === 1 }" />
        <text x="18" y="25" class="sk-letter">{{ i }}</text>
        <line x1="36" y1="18" x2="56" y2="18" class="sk-draad" :class="{ 'is-1': stand[i] === 1, 'is-0': stand[i] === 0 }" />
        <text v-if="bekend(i) || modus !== 'bouw'" x="46" y="8" class="sk-waarde">{{ stand[i] }}</text>
      </g>
      <!-- poorten -->
      <g v-for="p in poorten" v-show="zichtbaar(p.id)" :key="p.id" :transform="`translate(${gx(p.id)},${yPos[p.id] - 28})`">
        <path :d="vorm[p.soort]" class="sk-vorm" />
        <circle v-if="rondje(p.soort)" :cx="p.soort === 'NOT' ? 55 : 57" cy="28" r="5" class="sk-vorm" />
        <text :x="p.soort === 'NOT' ? 3 : 22" y="33" :class="p.soort === 'NOT' ? 'sk-naam klein' : 'sk-naam'">{{ p.soort }}</text>
        <text v-if="bekend(p.id)" :x="uitX(p.soort) + 12" y="18" class="sk-waarde">{{ waarden[p.id] }}</text>
      </g>
      <!-- lamp -->
      <g v-show="zichtbaar('lamp')" :transform="`translate(${lampX},${yPos[uit]})`">
        <circle r="26" class="sk-lamp" :class="{ 'is-aan': lampAan }" />
        <text y="8" class="sk-lampwaarde">{{ bekend(uit) ? waarden[uit] : '' }}</text>
      </g>
    </svg>
    <div v-if="tekst" class="sk-zeg">{{ tekst }}</div>
  </div>
</template>

<style>
.sk svg { display: block; max-width: 100%; }
.sk-draad { fill: none; stroke: var(--c-sage); stroke-width: 4; stroke-linecap: round; }
.sk-draad.is-1 { stroke: var(--c-sunflower); stroke-width: 6; }
.sk-draad.is-0 { stroke: var(--c-moss); stroke-width: 3; }
.sk-vorm { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 3; }
.sk-naam { font-size: 15px; font-weight: 700; fill: var(--c-forest); font-family: var(--f-sans); }
.sk-naam.klein { font-size: 12px; }
.sk-waarde { font-size: 17px; font-weight: 700; fill: var(--c-ink); font-family: var(--f-sans); text-anchor: middle; }
.sk-schak { fill: var(--c-sage); stroke: var(--c-forest); stroke-width: 3; }
.sk-schak.is-1 { fill: var(--c-sunflower); }
.sk-letter { font-size: 20px; font-weight: 700; fill: var(--c-forest); text-anchor: middle; font-family: var(--f-sans); }
.is-klik { cursor: pointer; }
.sk-lamp { fill: var(--c-forest-deep); stroke: var(--c-moss); stroke-width: 3; transition: fill 0.2s ease; }
.sk-lamp.is-aan { fill: var(--c-sunflower); stroke: var(--c-forest); }
.sk-lampwaarde { font-size: 22px; font-weight: 700; text-anchor: middle; fill: var(--c-sage); font-family: var(--f-sans); }
.sk-lamp.is-aan + .sk-lampwaarde { fill: var(--c-ink); }
.sk-zeg { font-size: 24px; color: var(--c-ink); margin-top: 6px; min-height: 36px; }
@container dia (max-width: 700px) {
  .sk svg { width: 100% !important; height: auto; }
  .sk-naam { font-size: 18px; }
  .sk-naam.klein { font-size: 16px; }
  .sk-waarde { font-size: 20px; }
  .sk-zeg { font-size: 22px; }
}
</style>
