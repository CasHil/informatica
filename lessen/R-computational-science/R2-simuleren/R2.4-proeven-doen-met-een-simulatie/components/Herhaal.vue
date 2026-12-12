<script setup lang="ts">
/**
 * Hoe vaak is vaak genoeg? Elke rij is zes keer dezelfde proef (40 gevaccineerd, een andere seed),
 * elke stip het gemiddelde aantal mensen dat ziek is geweest. Klik 1: elke proef bestaat uit 5 runs.
 * Klik 2: 100 runs. Klik 3: 500 runs. De getallen komen uit `proef(40, n, seed=z)` met z van 1 tot en met 6.
 * Het beeld hangt alleen af van het kliknummer.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max($clicks.value ?? 0, 0), 3))

const rijen = [
  { naam: '5 runs', waarden: [27.6, 19.6, 17.6, 18.2, 28.0, 1.2] },
  { naam: '100 runs', waarden: [19.3, 15.0, 17.4, 19.8, 19.3, 21.7] },
  { naam: '500 runs', waarden: [20.3, 20.2, 20.6, 20.3, 20.3, 20.0] },
]
const vb = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => vb.value < 700)
const B = computed(() => (smal.value ? 430 : 780))
const L = computed(() => (smal.value ? 100 : 130))
const R = 30
const x = (g: number) => L.value + (g / 40) * (smal.value ? 250 : B.value - L.value - R - 70)
const nl = (g: number) => g.toFixed(1).replace('.', ',')
const bereik = (w: number[]) => `${nl(Math.min(...w))} tot ${nl(Math.max(...w))}`
</script>

<template>
  <div class="hh">
    <svg :viewBox="`0 0 ${B} 300`" class="hh-svg" role="img" aria-label="Gemiddelden van herhaalde proeven met 5, 100 en 500 runs">
      <g v-for="g in [0, 10, 20, 30, 40]" :key="g">
        <line :x1="x(g)" :x2="x(g)" y1="10" y2="250" class="hh-raster" />
        <text :x="x(g)" y="278" text-anchor="middle" class="hh-label">{{ g }}</text>
      </g>
      <text :x="B - R" y="298" text-anchor="end" class="hh-label">gemiddeld aantal ziek geweest</text>
      <g v-for="(r, i) in rijen" :key="i">
        <g v-if="stap > i">
          <text :x="L - 14" :y="62 + i * 80 + 6" text-anchor="end" class="hh-rij">{{ r.naam }}</text>
          <circle v-for="(w, j) in r.waarden" :key="j" :cx="x(w)" :cy="62 + i * 80" r="9" class="hh-stip" />
          <text :x="x(Math.max(...r.waarden)) + 22" :y="62 + i * 80 + 6" class="hh-bereik">{{ bereik(r.waarden) }}</text>
        </g>
      </g>
    </svg>
  </div>
</template>

<style>
.hh { margin-top: 6px; }
.hh-svg { width: 100%; max-height: 330px; display: block; }
.hh-raster { stroke: var(--c-sage); stroke-width: 1.5; }
.hh-label { font-size: 17px; fill: var(--c-moss); font-family: var(--f-sans); }
.hh-rij { font-size: 22px; font-weight: 700; fill: var(--c-ink); font-family: var(--f-sans); }
.hh-bereik { font-size: 19px; fill: var(--c-moss); font-family: var(--f-sans); }
.hh-stip { fill: var(--c-forest); fill-opacity: 0.85; }
</style>
