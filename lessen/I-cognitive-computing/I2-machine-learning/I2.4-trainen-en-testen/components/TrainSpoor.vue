<script setup lang="ts">
/**
 * Trainen door stapjes bijstellen, één klik per gekozen ronde. In elke ronde wordt
 * een toevallig nieuwe stand van a en b geprobeerd (gestippelde lijn). Is de fout kleiner,
 * dan wordt de proef de nieuwe stand (de ronde is "gehouden"), anders blijft de oude staan.
 * De getallen komen uit het Python-programma op de slide (random.seed(1)), dus de klas
 * kan ze zelf narekenen. Het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks:` op de slide gelijk aan het aantal rondes in `rondes` (standaard 10).
 */
import { computed } from 'vue'
import { useStap } from '../../../../../addon/gedeeld/stap'
import { CIJFERS, tekenvlak, UREN } from '../../../../../addon/gedeeld/leerlingen'

/** [ronde, proef a, proef b, proef fout, gehouden?, a daarna, b daarna, beste fout daarna] */
type Ronde = [number, number, number, number, boolean, number, number, number]

const props = withDefaults(defineProps<{
  uren?: number[]
  cijfers?: number[]
  rondes?: Ronde[]
  at?: number
}>(), {
  uren: () => UREN,
  cijfers: () => CIJFERS,
  rondes: () => [
    [1, -0.073, 0.208, 314.99, false, 0, 0, 299.0],
    [2, 0.053, -0.147, 287.57, true, 0.053, -0.147, 287.57],
    [3, 0.052, -0.177, 290.81, false, 0.053, -0.147, 287.57],
    [4, 0.083, 0.026, 258.06, true, 0.083, 0.026, 258.06],
    [5, 0.002, -0.257, 322.74, false, 0.083, 0.026, 258.06],
    [12, 0.307, -0.234, 187.36, true, 0.307, -0.234, 187.36],
    [20, 0.403, -0.389, 164.21, false, 0.375, -0.2, 160.69],
    [50, 0.97, 1.304, 5.5, false, 0.958, 1.349, 5.27],
    [100, 0.695, 2.619, 2.29, false, 0.736, 2.619, 2.22],
    [200, 0.684, 2.76, 2.18, false, 0.702, 2.724, 2.16],
  ],
  at: 1,
})

const stap = useStap(props, () => props.rondes.length)
const nu = computed(() => (stap.value ? props.rondes[stap.value - 1] : null))
const huidig = computed(() => ({
  a: nu.value ? nu.value[5] : 0,
  b: nu.value ? nu.value[6] : 0,
  f: nu.value ? nu.value[7] : 299.0,
}))
/** De vorige stand (vóór deze ronde), om de lijn te laten "springen". */
const vorig = computed(() => {
  if (stap.value <= 1) return { a: 0, b: 0 }
  const r = props.rondes[stap.value - 2]
  return { a: r[5], b: r[6] }
})

const nl = (v: number, d = 1) => v.toFixed(d).replace('.', ',')

const gedachte = computed(() => {
  const r = nu.value
  if (!r) return 'Begin: a = 0 en b = 0. De fout is 299,0.'
  const f = nl(r[3], 2)
  const vorige = props.rondes[stap.value - 2]
  if (r[4]) {
    const tegen = vorige && vorige[0] === r[0] - 1 ? nl(vorige[7], 2) : 'de beste fout tot dan toe'
    return `Ronde ${r[0]}: de proef geeft ${f}, kleiner dan ${tegen}. Houden: dit is de nieuwe stand.`
  }
  return `Ronde ${r[0]}: de proef geeft ${f}, niet kleiner dan ${nl(r[7], 2)}. Weggooien: de oude stand blijft.`
})

const { W, H, L, R, px, py } = tekenvlak(440, 290)
const klem = (y: number) => Math.min(10, Math.max(0, y))
</script>

<template>
  <div class="ts">
    <svg :viewBox="`0 0 ${W} ${H}`" class="ts-plot" role="img" aria-label="Punten met de huidige lijn en de proeflijn">
      <line :x1="L" :y1="py(0)" :x2="W - R" :y2="py(0)" class="ts-as" />
      <line :x1="L" :y1="py(0)" :x2="L" :y2="py(10)" class="ts-as" />
      <text v-for="t in [0, 5, 10]" :key="'y' + t" :x="L - 6" :y="py(t) + 5" class="ts-tik" text-anchor="end">{{ t }}</text>
      <text v-for="t in [1, 2, 3, 4, 5, 6, 7, 8]" :key="'x' + t" :x="px(t)" :y="py(0) + 20" class="ts-tik" text-anchor="middle">{{ t }}</text>
      <text :x="(L + W - R) / 2" :y="H - 1" class="ts-tik" text-anchor="middle">uren geoefend</text>
      <text :x="10" :y="py(7.5)" class="ts-tik" text-anchor="middle" :transform="`rotate(-90 10 ${py(7.5)})`">cijfer</text>
      <line v-if="nu" :x1="px(0)" :y1="py(klem(nu[2]))" :x2="px(9)" :y2="py(klem(nu[1] * 9 + nu[2]))" class="ts-proef" :class="{ 'is-gehouden': nu[4] }" />
      <line :x1="px(0)" :y1="py(klem(huidig.b))" :x2="px(9)" :y2="py(klem(huidig.a * 9 + huidig.b))" class="ts-lijn" />
      <circle v-for="(x, i) in uren" :key="'p' + i" :cx="px(x)" :cy="py(cijfers[i])" r="6" class="ts-punt" />
    </svg>
    <div class="ts-tel">
      <div class="ts-rij"><span>ronde</span><b>{{ nu ? nu[0] : 0 }}</b></div>
      <div class="ts-rij"><span>a en b nu</span><b>{{ nl(huidig.a, 2) }} en {{ nl(huidig.b, 2) }}</b></div>
      <div class="ts-rij"><span>proef: fout</span><b>{{ nu ? nl(nu[3], 2) : '' }}</b></div>
      <div class="ts-rij is-fout"><span>beste totale fout</span><b>{{ nl(huidig.f, 2) }}</b></div>
    </div>
    <p class="ts-gedachte">{{ gedachte }}</p>
  </div>
</template>

<style>
.ts { display: grid; grid-template-columns: 440px 1fr; gap: 12px 28px; align-items: start; }
.ts-plot { overflow: visible; width: 440px; height: auto; }
.ts-as { stroke: var(--c-moss); stroke-width: 2; }
.ts-tik { fill: var(--c-moss); font-size: 14px; font-family: var(--f-sans); }
.ts-lijn { stroke: var(--c-forest); stroke-width: 5; stroke-linecap: round; }
.ts-proef { stroke: var(--c-ink); stroke-width: 3; stroke-dasharray: 7 6; opacity: 0.55; }
.ts-proef.is-gehouden { opacity: 0.9; }
.ts-punt { fill: var(--c-sunflower); stroke: var(--c-ink); stroke-width: 2; }
.ts-tel { display: flex; flex-direction: column; gap: 10px; font-size: 24px; padding-top: 12px; }
.ts-rij { display: flex; justify-content: space-between; border-bottom: 1px solid var(--c-sage); padding-bottom: 4px; max-width: 360px; }
.ts-rij b { font-variant-numeric: tabular-nums; color: var(--c-forest); }
.ts-rij.is-fout b { background: var(--c-sunflower); color: var(--c-ink); padding: 0 10px; border-radius: var(--r-sm); }
.slidev-layout p.ts-gedachte { grid-column: 1 / -1; font-size: 22px; min-height: 2.6em; margin: 0; }
@container dia (max-width: 700px) {
  .ts { grid-template-columns: 1fr; }
  .ts-plot { width: 100%; }
  .ts-tik { font-size: 17px; }
  .ts-rij { max-width: none; }
}
</style>
