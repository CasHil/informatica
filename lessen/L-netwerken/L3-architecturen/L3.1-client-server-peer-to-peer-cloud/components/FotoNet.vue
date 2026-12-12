<script setup lang="ts">
/**
 * Zes computers willen allemaal dezelfde vier foto's (A, B, C, D) hebben.
 * Twee indelingen: "ster" (alle foto's op één computer in het midden) en
 * "gelijk" (elke foto staat op twee computers, niemand heeft ze allemaal).
 * De docent klikt op een computer om hem uit te zetten en weer aan, en ziet:
 * welke computers nog foto's missen en hoeveel verzoeken de drukste krijgt.
 * Interactief: het beeld hangt aan de knoppen, niet aan het kliknummer.
 *
 *   <FotoNet />                       begint met de ster
 *   <FotoNet modus="gelijk" :uit="[0]" />
 */
import { computed, inject, ref, type Ref } from 'vue'

const props = withDefaults(defineProps<{
  modus?: 'ster' | 'gelijk'
  uit?: number[]
}>(), { modus: 'ster', uit: () => [] })

const modus = ref<'ster' | 'gelijk'>(props.modus)
const uit = ref<number[]>([...props.uit])

const FOTOS = ['A', 'B', 'C', 'D']
const houdt = {
  ster: ['ABCD', '', '', '', '', ''],
  gelijk: ['AD', 'B', 'C', 'A', 'B', 'CD'],
}

// Breedte van het podium: 960 in de dia's. Op een smalle telefoon krijgt de tekening de breedte van het podium.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value < 700)
const W = computed(() => (smal.value ? breedte.value - 40 : 880))
const CX = computed(() => W.value / 2)
const RX = computed(() => (smal.value ? (W.value - 135) / 2 : 320))

const plek = computed(() => {
  const p: { x: number; y: number }[] = []
  for (let i = 0; i < 6; i++) {
    if (modus.value === 'ster') {
      if (i === 0) p.push({ x: CX.value, y: 150 })
      else {
        const hoek = ((-90 + 72 * (i - 1)) * Math.PI) / 180
        p.push({ x: CX.value + RX.value * Math.cos(hoek), y: 150 + 105 * Math.sin(hoek) })
      }
    } else {
      const hoek = ((-90 + 60 * i) * Math.PI) / 180
      p.push({ x: CX.value + RX.value * Math.cos(hoek), y: 150 + 105 * Math.sin(hoek) })
    }
  }
  return p
})

const naam = (i: number) => (modus.value === 'ster' ? (i === 0 ? 'server' : `computer ${i + 1}`) : `computer ${i + 1}`)

// Elke werkende computer vraagt elke foto die hij mist aan de minst drukke werkende computer die hem heeft.
const uitslag = computed(() => {
  const h = houdt[modus.value]
  const last = [0, 0, 0, 0, 0, 0]
  const mist = [0, 0, 0, 0, 0, 0]
  for (let i = 0; i < 6; i++) {
    if (uit.value.includes(i)) continue
    for (const f of FOTOS) {
      if (h[i].includes(f)) continue
      let best = -1
      for (let j = 0; j < 6; j++) {
        if (uit.value.includes(j) || !h[j].includes(f)) continue
        if (best < 0 || last[j] < last[best]) best = j
      }
      if (best < 0) mist[i]++
      else last[best]++
    }
  }
  return { last, mist }
})

const lijnen = computed(() => {
  const l: [number, number][] = []
  if (modus.value === 'ster') for (let i = 1; i < 6; i++) l.push([0, i])
  else for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) l.push([i, j])
  return l
})

const zonderFoto = computed(() => uitslag.value.mist.filter(m => m > 0).length)
const drukste = computed(() => Math.max(...uitslag.value.last))
const werkend = computed(() => 6 - uit.value.length)

function wissel(i: number) {
  uit.value = uit.value.includes(i) ? uit.value.filter(x => x !== i) : [...uit.value, i]
}
function kies(m: 'ster' | 'gelijk') {
  modus.value = m
  uit.value = []
}
</script>

<template>
  <div class="fn">
    <div class="fn-knoppen">
      <button class="les-knop" :class="{ 'is-stil': modus !== 'ster' }" @click.stop="kies('ster')">Alles op één computer</button>
      <button class="les-knop" :class="{ 'is-stil': modus !== 'gelijk' }" @click.stop="kies('gelijk')">Elk een stuk, elke foto twee keer</button>
      <button class="les-knop is-stil" :disabled="uit.length === 0" @click.stop="uit = []">Alles weer aan</button>
    </div>
    <svg class="fn-svg" :viewBox="`0 0 ${W} 300`" role="img" aria-label="Zes computers en vier foto's">
      <line
        v-for="([a, b], k) in lijnen" :key="k"
        :x1="plek[a].x" :y1="plek[a].y" :x2="plek[b].x" :y2="plek[b].y"
        class="fn-lijn" :class="{ 'is-dood': uit.includes(a) || uit.includes(b) }"
      />
      <g
        v-for="i in 6" :key="i"
        class="fn-node" :class="{ 'is-uit': uit.includes(i - 1), 'is-leeg': uitslag.mist[i - 1] > 0 }"
        :style="{ transform: `translate(${plek[i - 1].x - 52}px, ${plek[i - 1].y - 30}px)` }"
        @click.stop="wissel(i - 1)"
      >
        <rect width="104" height="60" rx="8" class="fn-kader" />
        <text x="52" y="22" text-anchor="middle" class="fn-naam">{{ naam(i - 1) }}</text>
        <text x="52" y="47" text-anchor="middle" class="fn-fotos">{{ houdt[modus][i - 1].split('').join(' ') || '-' }}</text>
        <g v-if="!uit.includes(i - 1) && uitslag.last[i - 1] > 0" :transform="'translate(108, -2)'">
          <circle r="15" class="fn-last" />
          <text y="6" text-anchor="middle" class="fn-lastgetal">{{ uitslag.last[i - 1] }}</text>
        </g>
        <path v-if="uit.includes(i - 1)" d="M10 8 L94 52 M94 8 L10 52" class="fn-kruis" />
      </g>
    </svg>
    <p class="fn-uitslag">
      <span class="fn-groot">{{ zonderFoto }}</span> van {{ werkend }} werkende computers missen foto's. Drukste: <span class="fn-groot">{{ drukste }}</span> verzoeken.
    </p>
  </div>
</template>

<style>
.fn { margin-top: 0; }
.fn-knoppen { display: flex; gap: 10px; margin-bottom: 4px; }
.fn-knoppen .les-knop { padding: 6px 12px; font-size: 18px; }
.fn-svg { width: 100%; height: 285px; display: block; }
.fn-lijn { stroke: var(--c-moss); stroke-width: 2; }
.fn-lijn.is-dood { stroke-dasharray: 4 6; stroke: #5F5D84; }
.fn-node { cursor: pointer; transition: transform 0.5s cubic-bezier(0.33, 1, 0.68, 1); }
.fn-kader { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 3; }
.fn-node.is-leeg .fn-kader { fill: var(--c-sunflower); }
.fn-node.is-uit .fn-kader { fill: var(--c-sage); stroke: var(--c-moss); stroke-dasharray: 6 4; }
.fn-node.is-uit .fn-naam { text-decoration: line-through; }
.fn-naam { font-size: 17px; font-weight: 700; fill: var(--c-ink); }
.fn-fotos { font-size: 22px; font-weight: 900; fill: var(--c-forest); letter-spacing: 0.05em; }
.fn-kruis { stroke: var(--c-ink); stroke-width: 5; stroke-linecap: round; }
.fn-last { fill: var(--c-forest); }
.fn-lastgetal { font-size: 18px; font-weight: 900; fill: var(--c-cream); }
.slidev-layout p.fn-uitslag { font-size: 22px; margin: 4px 0 0; }
.fn-groot { font-weight: 900; font-size: 30px; color: var(--c-forest); }
@media (prefers-reduced-motion: reduce) { .fn-node { transition: none; } }
@container dia (max-width: 700px) {
  .fn-knoppen { flex-wrap: wrap; }
  .fn-knoppen .les-knop { min-height: 36px; }
  .fn-svg { height: auto; }
  .fn-naam { font-size: 16px; }
}
</style>
