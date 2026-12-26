<script setup lang="ts">
/**
 * Wat-als-demo voor de docent: kies hoeveel vissen we per jaar vangen en met hoeveel
 * vissen we beginnen. De lijn laat 20 jaar zien, uitgerekend met dezelfde stap als het
 * programma op de slide: nieuw = oud + groei * oud - vangst. De klas voorspelt eerst.
 * Het beeld hangt niet aan het kliknummer; bedien het in het venster dat de klas ziet.
 */
import { computed, ref, useId } from 'vue'

const knipId = `vwa-knip-${useId()}`

const props = withDefaults(defineProps<{
  vangsten?: number[]
  starts?: number[]
  groei?: number
}>(), {
  vangsten: () => [20, 29, 30, 31, 40],
  starts: () => [100, 150, 200],
  groei: 0.2,
})

const vangst = ref(40)
const start = ref(150)

const JAREN = 20
const MAX = 300
const reeks = computed(() => {
  const uit = [start.value]
  for (let j = 1; j <= JAREN; j++) {
    const v = uit[j - 1]
    uit.push(Math.max(0, v + props.groei * v - vangst.value))
  }
  return uit
})
const eind = computed(() => reeks.value[JAREN])
const leegVanaf = computed(() => reeks.value.findIndex((w, i) => i > 0 && w === 0))

const B = 560
const H = 300
const L = 48
const T = 12
const X = (j: number) => L + (j / JAREN) * (B - L - 10)
const Y = (w: number) => T + (1 - w / MAX) * (H - T - 30)
const pad = computed(() => reeks.value.map((w, j) => `${j ? 'L' : 'M'}${X(j).toFixed(1)},${Y(w).toFixed(1)}`).join(' '))
const buiten = computed(() => reeks.value.some(w => w > MAX))
const getal = new Intl.NumberFormat('nl-NL', { useGrouping: false })

const uitslag = computed(() => {
  if (leegVanaf.value > 0) return `Leeg na ${leegVanaf.value} jaar`
  return `Na ${JAREN} jaar: ${getal.format(Math.round(eind.value))} vissen`
})
</script>

<template>
  <div class="vwa">
    <div class="vwa-links">
      <p class="vwa-kop">Vangst per jaar</p>
      <div class="vwa-knoppen">
        <button
          v-for="v in vangsten" :key="v"
          class="les-knop" :class="{ 'is-stil': v !== vangst }"
          @click.stop="vangst = v"
        >{{ v }}</button>
      </div>
      <p class="vwa-kop">Begin</p>
      <div class="vwa-knoppen">
        <button
          v-for="s in starts" :key="s"
          class="les-knop" :class="{ 'is-stil': s !== start }"
          @click.stop="start = s"
        >{{ s }}</button>
      </div>
      <p class="vwa-uitslag">{{ uitslag }}</p>
      <p v-if="buiten" class="les-bijschrift">De lijn loopt boven het beeld uit.</p>
    </div>
    <svg :viewBox="`0 0 ${B} ${H}`" class="vwa-grafiek" role="img" aria-label="Aantal vissen per jaar">
      <g v-for="w in [0, 100, 200, 300]" :key="w">
        <line :x1="L" :x2="B - 10" :y1="Y(w)" :y2="Y(w)" class="vwa-raster" />
        <text :x="L - 8" :y="Y(w) + 6" class="vwa-as" text-anchor="end">{{ w }}</text>
      </g>
      <g v-for="j in [0, 5, 10, 15, 20]" :key="j">
        <text :x="X(j)" :y="H - 6" class="vwa-as" text-anchor="middle">{{ j }}</text>
      </g>
      <text :x="(L + B) / 2" :y="H + 16" class="vwa-as" text-anchor="middle">jaar</text>
      <clipPath :id="knipId"><rect :x="L - 6" :y="0" :width="B" :height="Y(0) + 6" /></clipPath>
      <path :d="pad" class="vwa-lijn" :clip-path="`url(#${knipId})`" />
      <template v-for="(w, j) in reeks" :key="j"><circle v-if="w <= MAX" :cx="X(j)" :cy="Y(w)" r="4" class="vwa-punt" /></template>
    </svg>
  </div>
</template>

<style>
.vwa {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: var(--s-gap);
  align-items: start;
  margin-top: 4px;
}
.slidev-layout p.vwa-kop { font-size: 20px; font-weight: 700; margin: 10px 0 6px; color: var(--c-moss); }
.vwa-knoppen { display: flex; flex-wrap: wrap; gap: 6px; }
.vwa-knoppen .les-knop { padding: 6px 12px; }
.slidev-layout p.vwa-uitslag {
  font-size: 30px;
  font-weight: 800;
  line-height: 1.15;
  color: var(--c-forest);
  margin: 26px 0 0;
}
.vwa-grafiek { width: 100%; height: auto; overflow: visible; }
.vwa-raster { stroke: var(--c-sage); stroke-width: 1; }
.vwa-as { font-size: 15px; fill: var(--c-moss); font-family: var(--f-sans); }
.vwa-lijn { fill: none; stroke: var(--c-forest); stroke-width: 3; stroke-linejoin: round; }
.vwa-punt { fill: var(--c-forest); }
@container dia (max-width: 700px) {
.vwa { grid-template-columns: 1fr; }
.vwa .les-knop { min-height: 36px; }
.vwa-as { font-size: 16px; }
}
@container dia (max-width: 700px) {
.vwa-as { font-size: 21px; }
}
</style>
