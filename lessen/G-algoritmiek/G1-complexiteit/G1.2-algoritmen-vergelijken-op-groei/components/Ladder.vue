<script setup lang="ts">
/**
 * De groeiladder: zes groeiklassen naast elkaar bij n = 10, n = 100 en n = 1000. De balk is het aantal
 * cijfers van het aantal stappen (log10), dus elk streepje is tien keer zoveel. Klik 0: n = 10, klik 1: n = 100,
 * klik 2: n = 1000. Een balk die buiten beeld loopt krijgt een pijl en de tekst "aantal cijfers".
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 2` op de slide.
 *
 * Rekenwerk: n = 10: 3,3; 10; 33; 100; 1000; 1024. n = 100: 6,6; 100; 664; 10 000; 10^6; 1,27 x 10^30.
 * n = 1000: 10; 1000; 9966; 10^6; 10^9; 2^1000 heeft 302 cijfers (1,07 x 10^301).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(2, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const NS = [10, 100, 1000]
const n = computed(() => NS[klik.value])

const klassen = [
  { naam: 'log₂ n', log10: (x: number) => Math.log10(Math.log2(x)), tekst: (x: number) => fmt(Math.log2(x)) },
  { naam: 'n', log10: (x: number) => Math.log10(x), tekst: (x: number) => fmt(x) },
  { naam: 'n · log₂ n', log10: (x: number) => Math.log10(x * Math.log2(x)), tekst: (x: number) => fmt(x * Math.log2(x)) },
  { naam: 'n²', log10: (x: number) => 2 * Math.log10(x), tekst: (x: number) => fmt(x ** 2) },
  { naam: 'n³', log10: (x: number) => 3 * Math.log10(x), tekst: (x: number) => fmt(x ** 3) },
  { naam: '2ⁿ', log10: (x: number) => x * Math.log10(2), tekst: (x: number) => grote(x) },
]
const nl = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 0 })
function fmt(x: number): string {
  if (x >= 1e9) return `10${sup(Math.round(Math.log10(x)))}`
  return nl.format(x).replace(/\./g, ' ')
}
function grote(x: number): string {
  const l = x * Math.log10(2)
  if (l < 9) return nl.format(2 ** x).replace(/\./g, ' ')
  if (l < 100) return `1,3 · 10${sup(Math.floor(l))}`.replace('1,3', (10 ** (l - Math.floor(l))).toFixed(1).replace('.', ','))
  return `${Math.floor(l) + 1} cijfers`
}
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const sup = (k: number) => String(k).split('').map((c) => SUP[Number(c)]).join('')

const MAX = 16
const rijen = computed(() => klassen.map((k) => {
  const l = Math.max(0.3, k.log10(n.value))
  return { naam: k.naam, tekst: k.tekst(n.value), breed: Math.min(1, l / MAX) * 100, uit: l > MAX }
}))
</script>

<template>
  <div class="ld">
    <p class="ld-n">n = {{ n }}</p>
    <div v-for="r in rijen" :key="r.naam" class="ld-rij">
      <span class="ld-naam">{{ r.naam }}</span>
      <span class="ld-as">
        <span class="ld-balk" :class="{ 'is-uit': r.uit }" :style="{ width: r.breed + '%' }" />
      </span>
      <span class="ld-tekst">{{ r.tekst }}</span>
    </div>
    <p class="ld-leg">Lengte van de balk: het aantal cijfers van het aantal stappen.</p>
  </div>
</template>

<style>
.ld { margin-top: 0; }
.slidev-layout p.ld-n { font-size: 48px; font-weight: 900; line-height: 1; margin: 0 0 8px; color: var(--c-forest); }
.ld-rij { display: grid; grid-template-columns: 150px 580px 1fr; align-items: center; height: 46px; }
.ld-naam { font-size: 28px; font-weight: 900; color: var(--c-forest); }
.ld-as { background: linear-gradient(to right, var(--c-forest) 1px, transparent 1px) 0 0 / 6.25% 100%; position: relative; display: block; width: 562px; height: 26px; border-left: 2px solid var(--c-forest); }
.ld-balk { position: absolute; left: 0; top: 3px; height: 20px; background: var(--c-moss); border-radius: 0 3px 3px 0; transition: width 0.5s ease; }
.ld-balk.is-uit { background: var(--c-forest-deep); }
.ld-tekst { font-size: 24px; font-weight: 700; padding-left: 14px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.slidev-layout p.ld-leg { font-size: var(--t-caption); color: var(--c-moss); margin-top: 6px; }
@media (prefers-reduced-motion: reduce) { .ld-balk { transition: none; } }
@container dia (max-width: 700px) {
  .ld-rij { grid-template-columns: 96px 1fr; height: auto; row-gap: 0; margin-bottom: 6px; }
  .ld-as { width: auto; }
  .ld-naam { font-size: 24px; }
  .ld-tekst { grid-column: 2; font-size: 20px; padding-left: 0; }
  .slidev-layout p.ld-leg { font-size: 16px; }
}
</style>
