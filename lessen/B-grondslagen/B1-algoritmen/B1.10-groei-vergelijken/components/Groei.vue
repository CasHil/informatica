<script setup lang="ts">
/**
 * De groeiladder: n, n², n³ en 2ⁿ tegen n, voor n van 0 tot 20, y-as vast tot 10 000.
 * Klik 1 tot en met 4 tekent elke lijn; klik 5 markeert n = 10, waar 2ⁿ (1024) de lijn van n³ (1000)
 * inhaalt. 2ⁿ schiet bij n = 13,3 uit de grafiek. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 5` op de slide.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(5, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const B = 520
const H = 270
const XMAX = 20
const YMAX = 10000
// Smal scherm: de grafiek krimpt mee met het scherm en de letters groeien mee, zodat ze leesbaar blijven (op 960 breed: de oude maten).
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const links = computed(() => (stageBreedte.value < 700 ? 80 : 64))
const totB = computed(() => B + links.value + 20)
const wPx = computed(() => Math.min(totB.value, stageBreedte.value - 40))
const tekstPx = computed(() => Math.max(18, Math.ceil(16.5 / (wPx.value / totB.value))))
const x = (n: number) => (n / XMAX) * B
const y = (v: number) => H - (Math.min(v, YMAX) / YMAX) * H

function pad(f: (n: number) => number, tot: number) {
  const punten: string[] = []
  for (let n = 0; n <= tot + 0.001; n += 0.1) punten.push(`${x(n).toFixed(1)},${y(f(n)).toFixed(1)}`)
  return `M${punten.join(' L')}`
}
const lijnen = {
  lineair: pad(n => n, XMAX),
  kwadraat: pad(n => n * n, XMAX),
  derde: pad(n => n ** 3, XMAX),
  exp: pad(n => 2 ** n, 13.3),
}
const xs = [0, 5, 10, 15, 20]
const ys = [0, 2500, 5000, 7500, 10000]
</script>

<template>
  <div class="gr">
    <svg :width="wPx" :height="wPx * (H + 78) / totB" :viewBox="`0 0 ${totB} ${H + 78}`" class="gr-svg" :style="{ '--gr-as': tekstPx + 'px' }">
      <g :transform="`translate(${links}, 20)`">
        <text x="-10" y="-8" class="gr-as" text-anchor="start">stappen</text>
        <line v-for="v in ys" :key="`h${v}`" :x1="0" :x2="B" :y1="y(v)" :y2="y(v)" class="gr-raster" />
        <text v-for="v in ys" :key="`ty${v}`" :x="-10" :y="y(v) + 6" class="gr-as" text-anchor="end">{{ v }}</text>
        <text v-for="v in xs" :key="`tx${v}`" :x="x(v)" :y="H + 26" class="gr-as" text-anchor="middle">{{ v }}</text>
        <text :x="B" :y="H + 52" class="gr-as" text-anchor="end">n</text>
        <path :d="lijnen.lineair" pathLength="1" class="gr-lijn is-lineair" :class="{ 'is-aan': klik >= 1 }" />
        <path :d="lijnen.kwadraat" pathLength="1" class="gr-lijn is-kwadraat" :class="{ 'is-aan': klik >= 2 }" />
        <path :d="lijnen.derde" pathLength="1" class="gr-lijn is-derde" :class="{ 'is-aan': klik >= 3 }" />
        <path :d="lijnen.exp" pathLength="1" class="gr-lijn is-exp" :class="{ 'is-aan': klik >= 4 }" />
        <g class="gr-punt" :class="{ 'is-aan': klik >= 5 }">
          <line :x1="x(10)" :x2="x(10)" :y1="y(1024)" :y2="H" class="gr-streep" />
          <circle :cx="x(10)" :cy="y(1024)" r="7" class="gr-cirkel" />
        </g>
      </g>
    </svg>
    <div class="gr-legenda">
      <p :class="{ 'is-aan': klik >= 4 }"><span class="gr-kleur is-exp" />2ⁿ</p>
      <p :class="{ 'is-aan': klik >= 3 }"><span class="gr-kleur is-derde" />n³</p>
      <p :class="{ 'is-aan': klik >= 2 }"><span class="gr-kleur is-kwadraat" />n²</p>
      <p :class="{ 'is-aan': klik >= 1 }"><span class="gr-kleur is-lineair" />n</p>
      <p class="gr-noot" :class="{ 'is-aan': klik >= 5 }">Bij n = 10 haalt 2ⁿ (1024) n³ (1000) in.</p>
    </div>
  </div>
</template>

<style>
.gr { display: grid; grid-template-columns: 604px 1fr; gap: 16px; align-items: start; margin-top: 2px; }
.gr-raster { stroke: var(--c-sage); stroke-width: 1; }
.gr-as { font-size: var(--gr-as, 18px); fill: var(--c-moss); font-family: var(--f-sans); }
.gr-lijn {
  fill: none;
  stroke-width: 4;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 1s cubic-bezier(0.33, 1, 0.68, 1);
}
.gr-lijn.is-aan { stroke-dashoffset: 0; }
.gr-lijn.is-lineair { stroke: var(--c-sage); stroke-width: 5; }
.gr-lijn.is-kwadraat { stroke: var(--c-moss); }
.gr-lijn.is-derde { stroke: var(--c-forest); }
.gr-lijn.is-exp { stroke: var(--c-sunflower); stroke-width: 6; }
.gr-punt { opacity: 0; transition: opacity 0.4s ease; }
.gr-punt.is-aan { opacity: 1; }
.gr-streep { stroke: var(--c-ink); stroke-width: 2; stroke-dasharray: 4 6; }
.gr-cirkel { fill: var(--c-cream); stroke: var(--c-ink); stroke-width: 3; }
.gr-legenda p { font-size: 24px; margin: 0 0 12px; opacity: 0; transition: opacity 0.35s ease; }
.gr-legenda p.is-aan { opacity: 1; }
.gr-kleur { display: inline-block; width: 26px; height: 6px; border-radius: 3px; margin-right: 10px; vertical-align: middle; }
.gr-kleur.is-lineair { background: var(--c-sage); }
.gr-kleur.is-kwadraat { background: var(--c-moss); }
.gr-kleur.is-derde { background: var(--c-forest); }
.gr-kleur.is-exp { background: var(--c-sunflower); }
.gr-legenda p.gr-noot { font-size: 20px; margin-top: 22px; }
@container dia (max-width: 700px) {
  .gr { grid-template-columns: 1fr; }
}
</style>
