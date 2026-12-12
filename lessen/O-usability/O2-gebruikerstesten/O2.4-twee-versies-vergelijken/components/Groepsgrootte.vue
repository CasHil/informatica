<script setup lang="ts">
/**
 * Hetzelfde verschil (60% tegenover 80%), steeds meer gebruikers per versie.
 * Elke klik voegt een rij toe. De balk is de toevalskans, berekend met de exacte
 * telling van alle mogelijke verdelingen (dat is wat de schudtest benadert).
 * Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const rijen = [
  { n: 10, a: 6, b: 8 },
  { n: 20, a: 12, b: 16 },
  { n: 50, a: 30, b: 40 },
  { n: 100, a: 60, b: 80 },
]

const lf: number[] = [0]
for (let i = 1; i <= 400; i++) lf.push(lf[i - 1] + Math.log(i))
const lcomb = (n: number, k: number) => lf[n] - lf[k] - lf[n - k]

function kans(n: number, a: number, b: number) {
  const s = a + b
  const tot = lcomb(2 * n, s)
  let som = 0
  for (let x = 0; x <= Math.min(n, s); x++) {
    const y = s - x
    if (y < 0 || y > n) continue
    if (y - x >= b - a) som += Math.exp(lcomb(n, x) + lcomb(n, y) - tot)
  }
  return som
}

const { $clicks } = useSlideContext()
const zichtbaar = computed(() => Math.min(rijen.length, Math.max(0, $clicks.value ?? 0) + 1))
const MAX = 0.35
const tekst = (p: number) => {
  const pr = p * 100
  return (pr < 1 ? pr.toFixed(2) : pr.toFixed(1)).replace('.', ',') + '%'
}
</script>

<template>
  <div class="gg">
    <div class="gg-as">
      <span class="gg-lijn" :style="{ left: `${(0.05 / MAX) * 100}%` }"><em>5%</em></span>
    </div>
    <div v-for="(r, i) in rijen" :key="r.n" class="gg-rij" :class="{ 'is-uit': i >= zichtbaar }">
      <p class="gg-naam"><b>{{ r.n }}</b> per versie: A {{ r.a }}, B {{ r.b }}</p>
      <div class="gg-balkvak">
        <span class="gg-balk" :class="{ 'is-goed': kans(r.n, r.a, r.b) <= 0.05 }" :style="{ width: `max(5px, ${(kans(r.n, r.a, r.b) / MAX) * 100}%)` }" />
        <b class="gg-getal">{{ tekst(kans(r.n, r.a, r.b)) }}</b>
      </div>
    </div>
  </div>
</template>

<style>
.gg { position: relative; margin-top: 8px; display: flex; flex-direction: column; gap: 14px; padding-top: 30px; }
.gg-as { position: absolute; top: 30px; bottom: 0; left: 360px; right: 0; pointer-events: none; }
.gg-lijn { position: absolute; top: -26px; bottom: 0; width: 0; border-left: 3px dashed var(--c-sunflower); }
.gg-lijn em { position: absolute; top: -4px; left: 6px; font-style: normal; font-weight: 700; font-size: 20px; color: var(--c-ink); }
.gg-rij { display: grid; grid-template-columns: 360px 1fr; align-items: center; opacity: 1; transition: opacity 0.3s; }
.gg-rij.is-uit { opacity: 0; }
.slidev-layout p.gg-naam { font-size: 22px; margin: 0; }
.gg-balkvak { display: flex; align-items: center; gap: 12px; }
.gg-balk { display: block; height: 40px; background: var(--c-sage); border-radius: 3px; transition: width 0.4s; }
.gg-balk.is-goed { background: var(--c-forest); }
.gg-getal { position: relative; background: var(--c-cream); padding: 0 6px; font-size: 30px; color: var(--c-forest); font-variant-numeric: tabular-nums; }
@media (prefers-reduced-motion: reduce) { .gg-rij, .gg-balk { transition: none; } }
@container dia (max-width: 700px) {
  .gg-as { left: 0; }
  .gg-rij { grid-template-columns: minmax(0, 1fr); row-gap: 2px; }
  .gg-getal { font-size: 26px; }
  .slidev-layout p.gg-naam { position: relative; z-index: 1; width: fit-content; background: var(--c-cream); padding-right: 6px; }
}
</style>
