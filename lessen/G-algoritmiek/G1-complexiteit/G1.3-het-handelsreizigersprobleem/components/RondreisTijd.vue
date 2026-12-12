<script setup lang="ts">
/**
 * Hoe lang duurt alles proberen? Rondreizen (n - 1)! / 2 bij 5, 10, 15, 20, 25 en 30 steden, met de tijd
 * op een computer die 10^9 rondreizen per seconde bekijkt. Elke klik toont de volgende rij. Rijen die langer
 * duren dan een dag zijn donker. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 6` op de slide.
 *
 * Rekenwerk: n = 5: 12; n = 10: 181 440 (0,18 ms); n = 15: 43 589 145 600 (44 s); n = 20: 6,08 x 10^16
 * (704 dagen, 1,9 jaar); n = 25: 3,1 x 10^23 (9,8 miljoen jaar); n = 30: 4,4 x 10^30 (1,4 x 10^14 jaar,
 * ruim 10 000 keer de leeftijd van het heelal van 13,8 miljard jaar).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(6, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const NS = [5, 10, 15, 20, 25, 30]
const DAG = 86400
const JAAR = 31_557_600
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const sup = (k: number) => String(k).split('').map((c) => SUP[Number(c)]).join('')
const nl = new Intl.NumberFormat('nl-NL')
const nl2 = new Intl.NumberFormat('nl-NL', { maximumSignificantDigits: 3 })
const g = (x: number) => nl2.format(x).replace(/\./g, '')

function fac(n: number): number { let p = 1; for (let i = 2; i <= n; i++) p *= i; return p }
function routes(n: number): string {
  const r = fac(n - 1) / 2
  if (r < 1e12) return nl.format(r).replace(/\./g, ' ')
  const e = Math.floor(Math.log10(r))
  return `${(r / 10 ** e).toFixed(1).replace('.', ',')} · 10${sup(e)}`
}
function tijd(s: number): string {
  if (s < 1e-6) return `${g(s * 1e9)} nanoseconden`
  if (s < 1e-3) return `${g(s * 1e6)} microseconden`
  if (s < 1) return `${g(s * 1e3)} milliseconden`
  if (s < 120) return `${g(s)} seconden`
  if (s < 7200) return `${g(s / 60)} minuten`
  if (s < 2 * DAG) return `${g(s / 3600)} uur`
  if (s < 2 * JAAR) return `${g(s / DAG)} dagen`
  const j = s / JAAR
  if (j < 1e6) return `${g(j)} jaar`
  if (j < 1e9) return `${g(j / 1e6)} miljoen jaar`
  if (j < 1e12) return `${g(j / 1e9)} miljard jaar`
  return `${nl.format(Math.round(j / 13.8e9 / 100) * 100).replace(/\./g, ' ')} keer de leeftijd van het heelal`
}
const rijen = computed(() => NS.map((n, i) => {
  const s = fac(n - 1) / 2 / 1e9
  return { n, aantal: routes(n), tijd: tijd(s), lang: s > DAG, zicht: klik.value > i, nu: klik.value === i + 1 }
}))
</script>

<template>
  <div class="rt">
    <div class="rt-rij rt-kop"><span>steden</span><span>rondreizen</span><span>tijd bij 10⁹ per seconde</span></div>
    <div v-for="r in rijen" :key="r.n" class="rt-rij" :class="{ 'is-zicht': r.zicht, 'is-nu': r.nu, 'is-lang': r.lang }">
      <span class="rt-n">{{ r.n }}</span>
      <span>{{ r.aantal }}</span>
      <span class="rt-tijd">{{ r.tijd }}</span>
    </div>
    <p class="rt-leg">Een dag is de grens van haalbaar. De donkere rijen duren langer dan een dag.</p>
  </div>
</template>

<style>
.rt { margin-top: 6px; }
.rt-rij { display: grid; grid-template-columns: 110px 300px 1fr; align-items: center; height: 52px; font-size: 24px; font-variant-numeric: tabular-nums; border-bottom: 1px solid var(--c-sage); }
.rt-kop { height: 38px; font-size: 22px; font-weight: 700; color: var(--c-moss); border-bottom: 2px solid var(--c-forest); }
.rt-rij:not(.rt-kop) span { opacity: 0; transition: opacity 0.3s ease; }
.rt-rij.is-zicht:not(.rt-kop) span { opacity: 1; }
.rt-n { font-weight: 900; color: var(--c-forest); }
.rt-tijd { font-weight: 700; }
.rt-rij.is-lang .rt-tijd { color: var(--c-ink); background: var(--c-forest-deep); color: var(--c-cream); border-radius: var(--r-sm); padding: 2px 10px; width: fit-content; }
.rt-rij.is-nu .rt-n { background: var(--c-sunflower); border-radius: var(--r-sm); padding: 0 12px; width: fit-content; }
.slidev-layout p.rt-leg { font-size: var(--t-caption); color: var(--c-moss); margin-top: 8px; }
@container dia (max-width: 700px) {
  .rt-rij { grid-template-columns: auto auto 1fr; column-gap: 14px; font-size: 18px; height: auto; min-height: 44px; padding: 4px 0; }
  .rt-kop { font-size: 16px; min-height: 38px; }
  .rt-rij.is-lang .rt-tijd { padding: 2px 6px; }
  .rt-rij.is-nu .rt-n { padding: 0 6px; }
  .slidev-layout p.rt-leg { font-size: 16px; }
}
</style>
