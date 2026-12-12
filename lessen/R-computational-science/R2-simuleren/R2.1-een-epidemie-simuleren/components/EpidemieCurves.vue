<script setup lang="ts">
/**
 * De epidemie uit het model, in vier klikken. De getallen komen uit echt Python:
 * random.seed(5) en twintig keer dezelfde run (100 mensen, 1 besmet, 4 ontmoetingen
 * per besmette per dag, 15% kans op besmetting, 20% kans op herstel per dag).
 *
 * Klik 0: lege assen (voorspel). Klik 1: run 1 met de drie toestanden.
 * Klik 2: de besmette per dag van run 1 tot en met 3. Klik 3: run 1 tot en met 8.
 * Klik 4: alle twintig runs, de mislukte in geel. Zet `clicks: 4` op de slide.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const D = {"V":[99,98,97,96,95,92,90,87,87,86,82,77,68,59,48,44,34,25,21,21,17,16,10,10,9,8,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],"B":[1,2,2,2,3,5,6,7,6,7,10,11,17,22,31,26,32,33,29,26,24,22,26,19,16,14,14,11,8,5,5,5,4,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"H":[0,0,1,2,2,3,4,6,7,7,8,12,15,19,21,30,34,42,50,53,59,62,64,71,75,78,81,84,87,90,90,90,91,92,93,94,95,95,95,95,95,95,95,95,95,95,95,95,95,95],"runs":[[1,2,2,2,3,5,6,7,6,7,10,11,17,22,31,26,32,33,29,26,24,22,26,19,16,14,14,11,8,5,5,5,4,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,2,3,3,2,3,3,4,5,7,9,9,9,11,15,20,23,27,35,33,32,32,31,30,26,20,17,16,15,12,10,11,9,8,6,5,5,3,2,1,0,0,0,0,0,0,0,0,0,0],[1,3,4,4,6,6,10,13,17,19,27,27,27,31,31,34,32,31,28,25,21,20,18,15,10,9,8,5,4,4,3,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,2,2,2,1,3,5,6,7,11,16,18,15,17,16,16,21,23,24,24,19,16,19,19,17,14,9,8,4,2,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,2,3,5,5,6,8,11,16,22,21,23,22,24,29,31,28,26,26,21,19,16,14,12,9,7,5,5,3,4,3,3,3,3,3,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0],[1,1,2,3,4,4,5,6,9,10,14,20,24,25,30,33,32,28,21,15,11,9,6,5,5,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0],[1,1,2,3,6,9,18,21,28,35,50,56,51,48,49,41,35,24,20,17,15,13,12,11,10,8,8,6,6,6,4,3,3,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,2,2,4,6,7,6,9,13,13,16,17,17,23,23,21,25,27,30,28,29,22,21,21,18,16,18,13,11,10,7,5,4,3,2,2,2,2,1,1,1,0,0,0,0,0,0,0,0,0],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,3,2,1,1,3,5,8,9,10,10,14,22,20,24,24,25,28,27,29,27,26,24,19,15,13,12,11,8,6,6,6,6,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0],[1,1,2,1,1,1,1,2,3,4,6,5,7,10,18,27,29,28,31,34,34,31,29,22,22,19,18,14,10,8,6,4,3,3,3,3,4,4,4,4,4,3,3,3,1,1,1,1,1,1],[1,2,3,2,2,2,3,4,5,6,8,11,16,19,21,21,21,22,27,28,25,20,18,17,15,16,14,13,11,9,8,9,8,8,6,6,4,3,3,3,3,3,3,2,2,2,2,2,2,2],[1,1,2,3,6,5,7,9,9,12,17,20,29,31,33,38,36,35,31,28,26,20,16,15,12,9,8,7,7,5,5,4,4,3,3,3,3,1,1,1,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,2,4,4,2,3,3,6,7,11,12,17,22,29,31,30,35,42,35,30,25,20,18,16,14,13,12,8,8,6,6,6,5,2,1,1,1,1,1,1,0,0,0,0,0,0],[1,1,1,1,2,4,8,10,16,24,25,30,28,31,28,28,23,27,23,25,20,17,20,13,13,10,8,7,5,6,5,4,4,3,3,3,2,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,2,2,3,5,7,4,7,8,10,14,17,19,22,19,17,17,23,26,23,27,30,26,26,21,17,15,12,8,8,6,5,5,2,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0],[1,3,8,13,19,28,33,39,43,42,42,39,33,29,24,18,16,15,13,11,11,8,5,4,4,3,2,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],"mislukt":[4,9,16,17]}

const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 4))
const AANTAL = 100
const DAGEN = D.V.length
// On a narrow stage (/vis/ on a phone) the plot is drawn narrower so its text stays readable.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const W = computed(() => (breedte.value < 700 ? 340 : 720))
const H = 270
const x = (d: number) => (d / (DAGEN - 1)) * W.value
const y = (p: number) => H - (p / AANTAL) * H
const lijn = (a: number[]) => a.map((p, d) => `${d === 0 ? 'M' : 'L'}${x(d).toFixed(1)},${y(p).toFixed(1)}`).join(' ')
const vlak = (onder: number[], boven: number[]) =>
  boven.map((p, d) => `${d === 0 ? 'M' : 'L'}${x(d).toFixed(1)},${y(p).toFixed(1)}`).join(' ') + ' ' +
  onder.map((p, d) => `L${x(DAGEN - 1 - d).toFixed(1)},${y(onder[DAGEN - 1 - d]).toFixed(1)}`).join(' ') + ' Z'

const nul = D.B.map(() => 0)
const stapelB = D.B
const stapelH = D.B.map((b: number, d: number) => b + D.H[d])
const stapelV = D.B.map((b: number, d: number) => b + D.H[d] + D.V[d])
const aantalRuns = computed(() => (klik.value === 2 ? 3 : klik.value === 3 ? 8 : klik.value === 4 ? 20 : 0))
const mislukt = computed(() => (klik.value === 4 ? D.mislukt : []))
</script>

<template>
  <div class="ec">
    <svg :viewBox="`-46 -12 ${W + 60} ${H + 62}`" class="ec-svg">
      <g class="ec-raster">
        <g v-for="p in [0, 50, 100]" :key="p">
          <line :x1="0" :x2="W" :y1="y(p)" :y2="y(p)" />
          <text :x="-8" :y="y(p) + 6" text-anchor="end">{{ p }}</text>
        </g>
        <text v-for="d in [0, 10, 20, 30, 40]" :key="d" :x="x(d)" :y="H + 26" text-anchor="middle">{{ d }}</text>
        <text :x="W / 2" :y="H + 46" text-anchor="middle">dag</text>
      </g>
      <g v-if="klik === 1">
        <path :d="vlak(stapelH, stapelV)" class="ec-v" />
        <path :d="vlak(stapelB, stapelH)" class="ec-h" />
        <path :d="vlak(nul, stapelB)" class="ec-b" />
      </g>
      <g v-if="klik >= 2">
        <path
          v-for="(r, i) in D.runs.slice(0, aantalRuns)"
          :key="i"
          :d="lijn(r)"
          class="ec-lijn"
          :class="{ 'is-mislukt': mislukt.includes(i) }"
        />
      </g>
    </svg>
    <p class="ec-tekst">
      <template v-if="klik === 0">Voorspel: hoe ziet de lijn van het aantal besmette mensen eruit?</template>
      <template v-else-if="klik === 1">
        <span class="ec-sleutel ec-sb" /> besmet <span class="ec-sleutel ec-sh" /> hersteld <span class="ec-sleutel ec-sv" /> nog gezond
      </template>
      <template v-else-if="klik < 4">Besmette mensen per dag, <strong>{{ aantalRuns }}</strong> keer dezelfde regels</template>
      <template v-else>
        Twintig runs. <span class="ec-sleutel ec-sb" /> Epidemie komt niet op gang: <strong>{{ D.mislukt.length }}</strong> van 20
      </template>
    </p>
  </div>
</template>

<style>
.ec { width: 800px; }
.ec-svg { width: 100%; display: block; }
.ec-raster line { stroke: var(--c-sage); stroke-width: 1; stroke-dasharray: 4 4; }
.ec-raster text { font-size: 15px; fill: var(--c-moss); font-family: var(--f-sans); }
.ec-b { fill: var(--c-sunflower); }
.ec-h { fill: var(--c-moss); }
.ec-v { fill: var(--c-sage); }
.ec-lijn { fill: none; stroke: var(--c-forest); stroke-width: 2.5; opacity: 0.55; }
.ec-lijn.is-mislukt { stroke: var(--c-sunflower); stroke-width: 5; opacity: 1; }
.slidev-layout p.ec-tekst { font-size: 22px; margin: 8px 0 0; }
.ec-sleutel { display: inline-block; width: 18px; height: 18px; border-radius: 3px; vertical-align: -2px; margin: 0 4px 0 14px; }
.ec-sb { background: var(--c-sunflower); }
.ec-sh { background: var(--c-moss); }
.ec-sv { background: var(--c-sage); }
@container dia (max-width: 700px) {
.ec { width: 100%; }
.ec-raster text { font-size: 16px; }
}
</style>
