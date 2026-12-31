<script setup lang="ts">
/**
 * Hoe groot wordt de afwijking als je 0,1 steeds opnieuw optelt? Zes rijen
 * (10, 100, ... 1 miljoen keer). Elke klik toont de uitkomst van de volgende rij.
 * De waarden worden hier met dezelfde dubbele precisie uitgerekend als in Python.
 *
 *   <FoutSpoor />            alleen optellen: de som en de afwijking
 *   <FoutSpoor vergelijk />  optellen naast "aantal keer 0,1"; de rechterkolom komt per klik
 *
 * Zet `clicks: 6` op de slide. Het beeld hangt alleen af van het kliknummer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ vergelijk?: boolean; at?: number }>(), { vergelijk: false, at: 1 })

const AANTALLEN = [10, 100, 1000, 10000, 100000, 1000000]

const rijen = computed(() => AANTALLEN.map((n) => {
  let som = 0
  for (let i = 0; i < n; i++) som = som + 0.1
  const verwacht = n / 10
  return { n, som, fout: Math.abs(som - verwacht), keer: n * 0.1, foutKeer: Math.abs(n * 0.1 - verwacht) }
}))

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))

function groep(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}
function tekst(w: number) {
  return String(w).replace('.', ',')
}
function exp(f: number) {
  if (f === 0) return { m: '0', e: '' }
  const [m, e] = f.toExponential(1).split('e')
  return { m: `${m.replace('.', ',')} · 10`, e: String(parseInt(e, 10)).replace('-', '−') }
}
/** Staaflengte op een logschaal van 10^-17 tot 10^-5. */
function breedte(f: number) {
  if (f === 0) return '0%'
  const l = Math.log10(f)
  return `${Math.min(100, Math.max(4, ((l + 17) / 12) * 100))}%`
}
</script>

<template>
  <div class="fs" :class="{ 'is-vergelijk': vergelijk }">
    <div class="fs-kop">
      <span>aantal keer 0,1</span>
      <span v-if="!vergelijk">uitkomst in Python</span>
      <span>{{ vergelijk ? 'optellen: afwijking' : 'afwijking van het juiste getal' }}</span>
      <span v-if="vergelijk">vermenigvuldigen: afwijking</span>
    </div>
    <div v-for="(r, i) in rijen" :key="r.n" class="fs-rij" :class="{ 'is-open': vergelijk || stap > i, 'is-nu': stap === i + 1 }">
      <span class="fs-n">{{ groep(r.n) }}</span>
      <span v-if="!vergelijk" class="fs-som">
        <span class="fs-vraag">?</span><b class="fs-waarde">{{ r.som }}</b>
      </span>
      <span class="fs-fout">
        <span class="fs-balk"><span class="fs-vul" :style="{ width: stap > i || vergelijk ? breedte(r.fout) : '0%' }" /></span>
        <span class="fs-getal" :class="{ 'is-aan': stap > i || vergelijk }">{{ exp(r.fout).m }}<sup>{{ exp(r.fout).e }}</sup></span>
      </span>
      <span v-if="vergelijk" class="fs-fout fs-keer" :class="{ 'is-open': stap > i }">
        <span class="fs-balk"><span class="fs-vul fs-vul-keer" :style="{ width: stap > i ? breedte(r.foutKeer) : '0%' }" /></span>
        <span class="fs-getal" :class="{ 'is-aan': stap > i }">{{ exp(r.foutKeer).m }}<sup>{{ exp(r.foutKeer).e }}</sup></span>
      </span>
    </div>
  </div>
</template>

<style>
.fs { margin-top: 8px; display: flex; flex-direction: column; gap: 10px; }
.fs-kop, .fs-rij {
  display: grid;
  grid-template-columns: 150px 380px 1fr;
  column-gap: 16px;
  align-items: center;
}
.fs.is-vergelijk .fs-kop, .fs.is-vergelijk .fs-rij { grid-template-columns: 150px 1fr 1fr; }
.fs-kop { font-size: 18px; color: var(--c-moss); font-weight: 700; }
.fs-rij { min-height: 44px; }
.fs-n { font-size: 24px; font-weight: 700; color: var(--c-muted); transition: color 0.4s ease; font-variant-numeric: tabular-nums; }
.fs-som { font-family: var(--f-mono); font-size: 22px; color: var(--c-ink); position: relative; min-height: 30px; }
.fs-vraag { position: absolute; left: 0; font-weight: 700; color: var(--c-moss); transition: opacity 0.3s ease; }
.fs-waarde { opacity: 0; transition: opacity 0.4s ease; font-weight: 700; }
.fs-rij.is-open .fs-n { color: var(--c-forest); }
.fs-rij.is-open .fs-vraag { opacity: 0; }
.fs-rij.is-open .fs-waarde { opacity: 1; }
.fs-fout { display: flex; align-items: center; gap: 10px; }
.fs-balk { flex: 1; height: 20px; background: var(--c-sage); border-radius: var(--r-sm); overflow: hidden; display: block; max-width: 200px; }
.fs-vul { display: block; height: 100%; background: var(--c-moss); border-radius: var(--r-sm); transition: width 0.6s cubic-bezier(0.65, 0, 0.35, 1); }
.fs-vul-keer { background: var(--c-sunflower); }
.fs:not(.is-vergelijk) .fs-rij.is-nu .fs-vul { background: var(--c-sunflower); }
.fs-getal { font-size: 22px; font-weight: 700; color: var(--c-forest); min-width: 110px; opacity: 0; transition: opacity 0.4s ease; font-variant-numeric: tabular-nums; }
.fs-getal.is-aan { opacity: 1; }
.fs-getal sup { font-size: 0.65em; }
@container dia (max-width: 700px) {
.fs-kop, .fs-rij { grid-template-columns: 110px 1fr; column-gap: 10px; row-gap: 4px; }
.fs-kop > :nth-child(3), .fs-rij > :nth-child(3) { grid-column: 2; }
.fs.is-vergelijk .fs-kop, .fs.is-vergelijk .fs-rij { grid-template-columns: 80px 1fr 1fr; }
.fs.is-vergelijk .fs-kop > :nth-child(3), .fs.is-vergelijk .fs-rij > :nth-child(3) { grid-column: auto; }
.fs.is-vergelijk .fs-fout { flex-direction: column-reverse; align-items: stretch; gap: 2px; }
.fs-getal { min-width: 0; }
.fs-getal sup { font-size: 16px; }
.fs-som { font-size: 20px; }
.fs-n { font-size: 22px; }
}
</style>
