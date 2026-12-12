<script setup lang="ts">
/**
 * Groeigrafiek: het aantal vergelijkingen (ergste geval) tegen n, van 0 tot 1000,
 * met beide assen vast. Klik 1: binair zoeken. Klik 2: lineair zoeken.
 * Klik 3: selection sort, die vanaf n = 46 boven de grafiek uitschiet (990 bij 45, 1035 bij 46).
 * Klik 4: de waarden bij n = 1000. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const B = 520
const H = 280
const max = 1000
// Smal scherm: de grafiek krimpt mee met het scherm en de letters groeien mee, zodat ze leesbaar blijven (op 960 breed: de oude maten).
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const links = computed(() => (stageBreedte.value < 700 ? 80 : 60))
const totB = computed(() => B + links.value + 24)
const wPx = computed(() => Math.min(totB.value, stageBreedte.value - 40))
const tekstPx = computed(() => Math.max(18, Math.ceil(16.5 / (wPx.value / totB.value))))
const x = (n: number) => (n / max) * B
const y = (v: number) => H - (Math.min(v, max) / max) * H

function pad(f: (n: number) => number, tot: number) {
  const punten: string[] = []
  for (let n = 1; n <= tot; n += 1) punten.push(`${x(n).toFixed(1)},${y(f(n)).toFixed(1)}`)
  return `M${punten.join(' L')}`
}
const binair = pad(n => Math.floor(Math.log2(n)) + 1, 1000)
const lineair = pad(n => n, 1000)
/** n(n − 1)/2 is 990 bij n = 45; daarna valt de lijn buiten de grafiek. */
const kwadratisch = pad(n => (n * (n - 1)) / 2, 46)

const assen = [0, 250, 500, 750, 1000]
</script>

<template>
  <div class="gg">
    <svg :width="wPx" :height="wPx * (H + 80) / totB" :viewBox="`0 0 ${totB} ${H + 80}`" class="gg-svg" :style="{ '--gg-as': tekstPx + 'px' }">
      <g :transform="`translate(${links}, 30)`">
        <text :x="-10" :y="-14" class="gg-as" text-anchor="start">vergelijkingen</text>
        <line v-for="v in assen" :key="`h${v}`" :x1="0" :x2="B" :y1="y(v)" :y2="y(v)" class="gg-raster" />
        <text v-for="v in assen" :key="`ty${v}`" :x="-10" :y="y(v) + 6" class="gg-as" text-anchor="end">{{ v }}</text>
        <text v-for="v in assen" :key="`tx${v}`" :x="x(v)" :y="H + 26" class="gg-as" text-anchor="middle">{{ v }}</text>
        <text :x="B" :y="H + 48" class="gg-as" text-anchor="end">n (aantal getallen)</text>
        <path :d="binair" pathLength="1" class="gg-lijn is-binair" :class="{ 'is-aan': klik >= 1 }" />
        <path :d="lineair" pathLength="1" class="gg-lijn is-lineair" :class="{ 'is-aan': klik >= 2 }" />
        <path :d="kwadratisch" pathLength="1" class="gg-lijn is-kwadratisch" :class="{ 'is-aan': klik >= 3 }" />
      </g>
    </svg>
    <div class="gg-legenda">
      <p :class="{ 'is-aan': klik >= 3 }"><span class="gg-streep is-kwadratisch" />selection sort<br><span class="gg-klein">bij n = 46 al boven de 1000</span></p>
      <p :class="{ 'is-aan': klik >= 2 }"><span class="gg-streep is-lineair" />lineair zoeken</p>
      <p :class="{ 'is-aan': klik >= 1 }"><span class="gg-streep is-binair" />binair zoeken</p>
      <p class="gg-1000" :class="{ 'is-aan': klik >= 4 }">Bij n = 1000: <strong>10</strong>, <strong>1000</strong> en <strong>499 500</strong>. Dat laatste is 500 keer zo hoog als deze grafiek.</p>
    </div>
  </div>
</template>

<style>
.gg { display: grid; grid-template-columns: 604px 1fr; gap: 16px; align-items: start; margin-top: 4px; }
.gg-raster { stroke: var(--c-sage); stroke-width: 1; }
.gg-as { font-size: var(--gg-as, 18px); fill: var(--c-moss); font-family: var(--f-sans); }
.gg-lijn {
  fill: none;
  stroke-width: 4;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 1.2s cubic-bezier(0.33, 1, 0.68, 1);
}
.gg-lijn.is-aan { stroke-dashoffset: 0; }
.gg-lijn.is-binair { stroke: var(--c-moss); }
.gg-lijn.is-lineair { stroke: var(--c-forest); }
.gg-lijn.is-kwadratisch { stroke: var(--c-sunflower); stroke-width: 5; }
.gg-legenda p {
  font-size: 20px;
  line-height: 1.25;
  margin: 0 0 14px;
  opacity: 0;
  transition: opacity 0.35s ease;
}
.gg-legenda p.is-aan { opacity: 1; }
.gg-streep { display: inline-block; width: 26px; height: 5px; border-radius: 3px; margin-right: 8px; vertical-align: middle; }
.gg-streep.is-binair { background: var(--c-moss); }
.gg-streep.is-lineair { background: var(--c-forest); }
.gg-streep.is-kwadratisch { background: var(--c-sunflower); }
.gg-klein { display: block; font-size: 18px; color: var(--c-moss); padding-left: 34px; }
.gg-legenda p.gg-1000 { margin-top: 26px; }
@container dia (max-width: 700px) {
  .gg { grid-template-columns: 1fr; }
}
</style>
