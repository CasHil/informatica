<script setup lang="ts">
/**
 * Een situatie hardop ontleden: bovenaan de situatie, eronder rijen die elk met één klik
 * verschijnen (een vraag links, het antwoord rechts). Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal rijen.
 *
 *   <Ontleed situatie="..." :rijen="[{ vraag: 'Welke gegevens?', antwoord: '17 graden' }]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{
  situatie: string
  rijen: { vraag: string; antwoord: string }[]
  at?: number
}>()
const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - (props.at ?? 1) + 1))
</script>

<template>
  <div class="on">
    <p class="on-situatie">{{ situatie }}</p>
    <div v-for="(r, i) in rijen" :key="i" class="on-rij" :class="{ 'is-open': stap > i, 'is-nu': stap === i + 1 }">
      <div class="on-vraag">{{ r.vraag }}</div>
      <div class="on-antw">{{ stap > i ? r.antwoord : '' }}</div>
    </div>
  </div>
</template>

<style>
.slidev-layout p.on-situatie { font-size: 26px; font-weight: 700; margin: 6px 0 22px; color: var(--c-forest); }
.on-rij { display: grid; grid-template-columns: 330px 1fr; gap: 24px; padding: 10px 0; border-bottom: 1px solid var(--c-sage); min-height: 52px; }
.on-vraag { font-size: 22px; color: var(--c-moss); }
.on-rij.is-nu .on-vraag { color: var(--c-forest); font-weight: 700; }
.on-antw { font-size: 24px; font-weight: 700; }
.on-rij.is-nu .on-antw { animation: on-in 0.3s ease both; }
@keyframes on-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .on-rij.is-nu .on-antw { animation: none; } }
@container dia (max-width: 700px) { .on-rij { grid-template-columns: 1fr; gap: 4px; } .on-antw { min-width: 0; } }
</style>
