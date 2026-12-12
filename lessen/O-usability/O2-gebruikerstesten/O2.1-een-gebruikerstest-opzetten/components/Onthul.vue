<script setup lang="ts">
/**
 * Een tabel waarvan elke klik de volgende rij toont. De ruimte blijft gereserveerd,
 * zodat er niets verspringt. Zet `clicks:` op het aantal rijen.
 *
 *   <Onthul :kop="['Wie', 'Aanpassing']" :rijen="[['zien', 'contrast']]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  kop: string[]
  rijen: string[][]
  at?: number
  /** Kolombreedtes in px, zelfde aantal als kop. */
  breed?: number[]
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
const kolommen = computed(() => (props.breed ?? props.kop.map(() => 1)).map((b) => (props.breed ? `${b}px` : '1fr')).join(' '))
</script>

<template>
  <div class="oh" :style="{ '--oh-kol': kolommen }">
    <div class="oh-rij oh-kop"><span v-for="k in kop" :key="k">{{ k }}</span></div>
    <div v-for="(r, i) in rijen" :key="i" class="oh-rij" :class="{ 'is-open': stap > i }">
      <span v-for="(c, j) in r" :key="j" :class="{ 'is-eerste': j === 0 }">{{ c }}</span>
    </div>
  </div>
</template>

<style>
.oh { margin-top: 18px; }
.oh-rij { display: grid; grid-template-columns: var(--oh-kol); gap: 24px; padding: 12px 0; font-size: 24px; border-bottom: 1px solid var(--c-sage); }
.oh-rij:not(.oh-kop) { opacity: 0; transition: opacity 0.3s; }
.oh-rij.is-open { opacity: 1; }
.oh-kop { font-weight: 700; color: var(--c-forest); border-bottom: 2px solid var(--c-forest); }
.oh-rij .is-eerste { font-weight: 700; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .oh-rij { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 12px; font-size: 20px; }
}
</style>
