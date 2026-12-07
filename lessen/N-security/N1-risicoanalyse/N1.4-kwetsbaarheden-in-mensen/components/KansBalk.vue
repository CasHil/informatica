<script setup lang="ts">
/**
 * Hoe groot is de kans dat minstens één van n mensen een misser maakt, als elk persoon
 * met kans p een misser maakt? Elke klik toont de volgende rij; elke rij is één bedrijfsgrootte.
 * De donkere balk is "niemand maakt een misser" ((1 - p)^n), de gele balk is "minstens één".
 * Het beeld hangt alleen van het kliknummer af. Zet `clicks:` op het aantal rijen min 1 (hier 6).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  kans?: number
  groottes?: number[]
}>(), { kans: 0.05, groottes: () => [1, 2, 5, 10, 20, 50, 100] })

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const rijen = computed(() =>
  props.groottes.map((n, i) => {
    const niemand = (1 - props.kans) ** n
    return { n, niemand, minstens: 1 - niemand, open: i <= klik.value, nu: i === klik.value }
  }),
)
const pct = (x: number) => `${(x * 100).toLocaleString('nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`
</script>

<template>
  <div class="kb">
    <p class="kb-uitleg">Elke persoon maakt een misser met kans {{ (kans * 100).toLocaleString('nl-NL') }}%.</p>
    <div v-for="r in rijen" :key="r.n" class="kb-rij" :class="{ 'is-open': r.open, 'is-nu': r.nu }">
      <span class="kb-n">{{ r.n }} {{ r.n === 1 ? 'persoon' : 'mensen' }}</span>
      <div class="kb-spoor">
        <div class="kb-niemand" :style="{ width: r.open ? `${r.niemand * 100}%` : '100%' }" />
        <div class="kb-minstens" :style="{ width: r.open ? `${r.minstens * 100}%` : '0%' }" />
      </div>
      <span class="kb-pct">{{ r.open ? pct(r.minstens) : '' }}</span>
    </div>
    <p class="kb-legenda"><span class="kb-vl kb-vl-donker" /> niemand maakt een misser <span class="kb-vl kb-vl-geel" /> minstens één misser</p>
  </div>
</template>

<style>
.kb { margin-top: 4px; }
.slidev-layout p.kb-uitleg { font-size: var(--t-caption); color: var(--c-moss); margin: 0 0 8px; }
.kb-rij { display: grid; grid-template-columns: 150px 1fr 90px; align-items: center; gap: 14px; margin: 7px 0; }
.kb-n { font-size: 22px; font-weight: 700; }
.kb-spoor { display: flex; height: 30px; border-radius: 4px; overflow: hidden; background: var(--c-sage); }
.kb-niemand { background: var(--c-forest); transition: width 0.5s cubic-bezier(0.33, 1, 0.68, 1); }
.kb-minstens { background: var(--c-sunflower); transition: width 0.5s cubic-bezier(0.33, 1, 0.68, 1); }
.kb-rij:not(.is-open) .kb-niemand { background: var(--c-sage); }
.kb-pct { font-size: 22px; font-weight: 900; font-variant-numeric: tabular-nums; text-align: right; }
.slidev-layout p.kb-legenda { font-size: var(--t-caption); margin-top: 8px; }
.kb-vl { display: inline-block; width: 16px; height: 16px; border-radius: 3px; vertical-align: -2px; margin-left: 14px; }
.kb-vl-donker { background: var(--c-forest); margin-left: 0; }
.kb-vl-geel { background: var(--c-sunflower); }
@media (prefers-reduced-motion: reduce) { .kb-niemand, .kb-minstens { transition: none; } }
</style>
