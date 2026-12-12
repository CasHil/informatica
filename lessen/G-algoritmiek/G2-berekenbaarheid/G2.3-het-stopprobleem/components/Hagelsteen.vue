<script setup lang="ts">
/**
 * Het 3n+1-programma (Collatz) voor een startgetal: een lijn met alle getallen die het programma
 * achter elkaar krijgt, met het aantal stappen en het hoogste getal. Per klik komt het volgende
 * startgetal uit `starts`. Het beeld hangt alleen af van het kliknummer: terug en springen werken.
 * Zet `clicks:` op de slide gelijk aan het aantal startgetallen min 1.
 *
 *   <Hagelsteen :starts="[6, 7, 27]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ starts?: number[]; at?: number }>(), { starts: () => [6, 7, 27], at: 0 })
const { $clicks } = useSlideContext()
const nr = computed(() => Math.min(props.starts.length - 1, Math.max(0, ($clicks.value ?? 0) - props.at)))
const n0 = computed(() => props.starts[nr.value])

function reeks(n: number): number[] {
  const s = [n]
  while (n !== 1) {
    n = n % 2 === 0 ? n / 2 : 3 * n + 1
    s.push(n)
  }
  return s
}
const waarden = computed(() => reeks(n0.value))
const stappen = computed(() => waarden.value.length - 1)
const hoogste = computed(() => Math.max(...waarden.value))

// Vaste schaal per startgetal: x loopt over de stappen, y over 0 tot het hoogste getal.
const B = 860, H = 250, LM = 8, TM = 12, BM = 18
const punten = computed(() => {
  const w = waarden.value
  const dx = (B - LM - 8) / Math.max(1, w.length - 1)
  return w.map((v, i) => [LM + i * dx, TM + (H - TM - BM) * (1 - v / hoogste.value)] as const)
})
const pad = computed(() => punten.value.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' '))
const piek = computed(() => punten.value[waarden.value.indexOf(hoogste.value)])
const kort = computed(() => waarden.value.length <= 20)
</script>

<template>
  <div class="hg">
    <p class="hg-kop">Startgetal <strong>{{ n0 }}</strong>: <strong>{{ stappen }} stappen</strong>, hoogste getal <strong>{{ hoogste }}</strong></p>
    <svg :viewBox="`0 0 ${B} ${H}`" class="hg-svg">
      <line :x1="LM" :x2="B - 8" :y1="H - BM" :y2="H - BM" class="hg-as" />
      <path :key="n0" :d="pad" class="hg-lijn" />
      <g v-if="kort"><circle v-for="([x, y], i) in punten" :key="i" :cx="x" :cy="y" r="4" class="hg-punt" /></g>
      <circle :cx="piek[0]" :cy="piek[1]" r="7" class="hg-piek" />
    </svg>
    <p v-if="kort" class="hg-getallen">{{ waarden.join(', ') }}</p>
    <p v-else class="hg-getallen">Het gaat een tijd omhoog en omlaag, voordat het bij 1 komt.</p>
  </div>
</template>

<style>
.hg { margin-top: 6px; }
.slidev-layout p.hg-kop { font-size: 26px; margin: 0 0 4px; }
.hg-svg { width: 860px; height: 250px; display: block; }
.hg-as { stroke: var(--c-sage); stroke-width: 2; }
.hg-lijn { fill: none; stroke: var(--c-forest); stroke-width: 3; stroke-linejoin: round; stroke-dasharray: 3000; stroke-dashoffset: 3000; animation: hg-teken 1.2s ease-out forwards; }
.hg-punt { fill: var(--c-forest); }
.hg-piek { fill: var(--c-sunflower); stroke: var(--c-forest); stroke-width: 2; }
.slidev-layout p.hg-getallen { font-family: var(--f-mono); font-size: 20px; color: var(--c-moss); margin: 4px 0 0; min-height: 2.6em; max-width: 860px; }
@container dia (max-width: 700px) {
  .hg-svg { max-width: 100%; height: auto; }
  .slidev-layout p.hg-getallen { font-size: 18px; max-width: 100%; }
}
@keyframes hg-teken { to { stroke-dashoffset: 0; } }
</style>
