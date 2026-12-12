<script setup lang="ts">
/**
 * Twee algoritmen voor dezelfde taak: X doet 1000 · n stappen (lineair, grote vaste factor), Y doet n² stappen
 * (kwadratisch). Elke klik toont de volgende n (10, 100, 1000, 10 000, 1 000 000) met het aantal stappen van
 * beide en wie het minst nodig heeft. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 *
 * Rekenwerk: n = 10: 10 000 tegen 100 (Y); n = 100: 100 000 tegen 10 000 (Y); n = 1000: 10^6 tegen 10^6 (gelijk);
 * n = 10 000: 10^7 tegen 10^8 (X); n = 10^6: 10^9 tegen 10^12 (X).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(5, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const NS = [10, 100, 1000, 10_000, 1_000_000]
const nl = new Intl.NumberFormat('nl-NL')
const sp = (x: number) => nl.format(x).replace(/\./g, ' ')
const rijen = computed(() => NS.map((n, i) => {
  const x = 1000 * n
  const y = n * n
  return { n, x, y, zicht: klik.value > i, nu: klik.value === i + 1, wint: x === y ? 'gelijk' : x < y ? 'X' : 'Y' }
}))
</script>

<template>
  <div class="kr">
    <div class="kr-rij kr-kop"><span>n</span><span>X: 1000 · n</span><span>Y: n²</span><span>minste stappen</span></div>
    <div v-for="r in rijen" :key="r.n" class="kr-rij" :class="{ 'is-zicht': r.zicht, 'is-nu': r.nu }">
      <span>{{ sp(r.n) }}</span>
      <span :class="{ 'is-wint': r.wint === 'X' }">{{ sp(r.x) }}</span>
      <span :class="{ 'is-wint': r.wint === 'Y' }">{{ sp(r.y) }}</span>
      <span class="kr-wie">{{ r.wint === 'gelijk' ? 'even veel' : r.wint }}</span>
    </div>
  </div>
</template>

<style>
.kr { margin-top: 8px; }
.kr-rij { display: grid; grid-template-columns: 170px 230px 280px 1fr; align-items: center; height: 54px; font-size: 28px; font-variant-numeric: tabular-nums; border-bottom: 1px solid var(--c-sage); }
.kr-rij:not(.kr-kop) span { opacity: 0; transition: opacity 0.3s ease; }
.kr-rij.is-zicht:not(.kr-kop) span { opacity: 1; }
.kr-kop { font-size: 22px; font-weight: 700; color: var(--c-moss); border-bottom: 2px solid var(--c-forest); height: 40px; }
.kr-rij:not(.kr-kop) span.is-wint { font-weight: 900; background: var(--c-sage); border-radius: var(--r-sm); padding: 2px 10px; width: fit-content; }
.kr-rij.is-nu .kr-wie { background: var(--c-sunflower); border-radius: var(--r-sm); padding: 2px 10px; width: fit-content; font-weight: 900; }
.kr-wie { font-weight: 900; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .kr-rij { grid-template-columns: auto auto auto 1fr; column-gap: 10px; font-size: 18px; height: 44px; }
  .kr-kop { font-size: 16px; height: 48px; }
  .kr-rij:not(.kr-kop) span.is-wint, .kr-rij.is-nu .kr-wie { padding: 2px 4px; }
}
</style>
