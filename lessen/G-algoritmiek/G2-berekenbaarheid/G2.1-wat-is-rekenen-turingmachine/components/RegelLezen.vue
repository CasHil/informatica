<script setup lang="ts">
/**
 * Eén regel lezen: vijf delen, elk met een naam, en daarna de hele regel in een zin.
 * Per klik licht één deel op. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 6` op de slide.
 *
 *   <RegelLezen />
 *   <RegelLezen :delen="['q1', '1', '1', '→', 'q1']" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ delen?: string[]; at?: number }>(), { delen: () => ['q1', '1', '1', '→', 'q1'], at: 1 })
const { $clicks } = useSlideContext()
const k = computed(() => Math.min(6, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const namen = ['toestand nu', 'kop leest', 'kop schrijft', 'kop gaat', 'toestand daarna']
const uitleg = [
  'Eerst: in welke toestand zit de machine?',
  'Dan: welk symbool staat onder de kop?',
  'Wat zet de kop in dat vakje?',
  'Naar rechts (→) of naar links (←)?',
  'En in welke toestand zit de machine daarna?',
]
const zin = computed(() => {
  const d = props.delen
  const richting = d[3] === '→' ? 'rechts' : 'links'
  return `In ${d[0]}, bij een ${d[1]}: schrijf ${d[2]}, ga naar ${richting}, ga naar ${d[4]}.`
})
</script>

<template>
  <div class="rl">
    <div class="rl-rij">
      <div v-for="(d, i) in delen" :key="i" class="rl-deel" :class="{ 'is-nu': k === i + 1, 'is-gedaan': k > i + 1 || k === 6 }">
        <span class="rl-teken">{{ d }}</span>
        <span class="rl-naam">{{ namen[i] }}</span>
      </div>
    </div>
    <p class="rl-zin">{{ k === 0 ? 'Elke regel heeft vijf delen.' : k === 6 ? zin : uitleg[k - 1] }}</p>
  </div>
</template>

<style>
.rl { margin-top: 24px; }
.rl-rij { display: flex; gap: 14px; }
.rl-deel { flex: 1; display: flex; flex-direction: column; align-items: center; padding: 14px 6px 10px; border-radius: var(--r-sm); background: transparent; box-shadow: inset 0 0 0 2px var(--c-sage); transition: background-color 0.3s ease; }
.rl-deel.is-gedaan { background: var(--c-sage); box-shadow: none; }
.rl-deel.is-gedaan .rl-naam { color: var(--c-forest); }
.rl-deel.is-nu { background: var(--c-sunflower); box-shadow: none; }
.rl-teken { font-family: var(--f-mono); font-size: 44px; font-weight: 700; color: var(--c-ink); }
.rl-naam { font-size: 18px; color: var(--c-moss); margin-top: 6px; text-align: center; }
.rl-deel.is-nu .rl-naam { color: var(--c-ink); }
.slidev-layout p.rl-zin { font-size: 28px; margin-top: 28px; min-height: 2.4em; }
@media (prefers-reduced-motion: reduce) { .rl-deel { transition: none; } }
</style>
