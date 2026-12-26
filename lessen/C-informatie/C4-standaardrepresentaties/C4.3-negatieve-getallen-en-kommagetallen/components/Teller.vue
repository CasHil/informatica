<script setup lang="ts">
/**
 * Een teller van acht bits die rondloopt. Elke klik telt één af (of op) vanaf `start`.
 * Onder elkaar staan alle standen tot nu toe: de bits, het getal als gewoon getal (0 tot en met 255)
 * en, vanaf klik `labelAt`, het getal met min-teken (twee-complement, -128 tot en met 127).
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Teller :start="0" richting="af" :label-at="5" />      clicks: 6 (ontdekken)
 *   <Teller :start="125" richting="op" :label-at="0" />     clicks: 4 (bereik)
 * Zet `clicks:` op de slide gelijk aan het aantal rijen min 1.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  start?: number
  richting?: 'af' | 'op'
  labelAt?: number
  at?: number
  rijen?: number
}>(), { start: 0, richting: 'af', labelAt: 5, at: 1, rijen: 6 })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.rijen - 1))
const stand = (c: number) => (((props.start + (props.richting === 'op' ? c : -c)) % 256) + 256) % 256
const met = (v: number) => (v >= 128 ? v - 256 : v)
const lijst = computed(() => Array.from({ length: stap.value + 1 }, (_, c) => {
  const v = stand(c)
  return { bits: v.toString(2).padStart(8, '0'), gewoon: v, teken: met(v) }
}))
const toonTeken = computed(() => stap.value >= props.labelAt)
</script>

<template>
  <div class="tl">
    <div class="tl-kop">
      <span>bits</span><span>gewoon</span><span :class="{ 'is-uit': !toonTeken }">met min-teken</span>
    </div>
    <div
      v-for="(r, i) in lijst"
      :key="i"
      class="tl-rij"
      :class="{ 'is-nu': i === stap }"
    >
      <code class="tl-bits">{{ r.bits }}</code>
      <span class="tl-gewoon">{{ r.gewoon }}</span>
      <span class="tl-teken" :class="{ 'is-aan': toonTeken }">{{ r.teken }}</span>
    </div>
  </div>
</template>

<style>
.tl { margin-top: 8px; }
.tl-kop, .tl-rij { display: grid; grid-template-columns: 330px 150px 1fr; align-items: center; column-gap: 12px; }
.tl-kop { font-size: 20px; color: var(--c-moss); margin-bottom: 2px; }
.tl-kop .is-uit { opacity: 0; }
.tl-rij { height: 50px; border-radius: var(--r-sm); padding: 0 8px; margin-left: -8px; }
.tl-rij.is-nu { background: var(--c-sage); }
.slidev-layout .tl-bits { font-family: var(--f-mono); font-size: 40px; font-weight: 700; background: none; padding: 0; letter-spacing: 0.04em; }
.tl-gewoon { font-family: var(--f-mono); font-size: 32px; color: var(--c-moss); }
.tl-teken { font-family: var(--f-mono); font-size: 36px; font-weight: 900; line-height: 1.15; opacity: 0; transition: opacity 0.3s ease; justify-self: start; padding: 0 12px; border-radius: var(--r-sm); }
.tl-teken.is-aan { opacity: 1; background: var(--c-sunflower); color: var(--c-ink); }
@container dia (max-width: 700px) {
  .tl-kop, .tl-rij { grid-template-columns: 190px 90px 1fr; column-gap: 8px; }
  .tl-kop { font-size: 18px; }
  .slidev-layout .tl-bits { font-size: 28px; }
  .tl-gewoon { font-size: 26px; }
  .tl-teken { font-size: 26px; padding: 0 8px; }
}
</style>
