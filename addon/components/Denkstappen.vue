<script setup lang="ts">
/**
 * Hardop denken bij één geval: boven het geval, daaronder per klik een vraag met
 * het antwoord dat de docent denkt. De nieuwste stap staat in het licht.
 * Het beeld hangt alleen van het kliknummer af. Zet `clicks:` op het aantal stappen.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

defineProps<{
  geval: string
  stappen: { vraag: string; antwoord: string }[]
}>()

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
</script>

<template>
  <div class="ds">
    <p class="ds-geval">{{ geval }}</p>
    <div v-for="(s, i) in stappen" :key="i" class="ds-stap" :class="{ 'is-open': klik > i, 'is-nu': klik === i + 1 }">
      <span class="ds-vraag">{{ s.vraag }}</span>
      <span class="ds-antwoord">{{ s.antwoord }}</span>
    </div>
  </div>
</template>

<style>
.ds { margin-top: 6px; }
.slidev-layout p.ds-geval { font-size: 22px; font-weight: 700; background: var(--c-sage); border-radius: var(--r-sm); padding: 8px 16px; margin: 0 0 8px; max-width: 848px; }
.ds-stap { display: grid; grid-template-columns: 200px 1fr; gap: 16px; padding: 5px 0; opacity: 0; transition: opacity 0.35s; border-bottom: 1px solid var(--c-sage); }
.ds-stap.is-open { opacity: 1; color: var(--c-muted); border-bottom-style: dashed; }
.ds-stap.is-open .ds-vraag { color: var(--c-muted); }
.ds-stap.is-nu { opacity: 1; }
.ds-vraag { font-size: 20px; font-weight: 900; color: var(--c-forest); }
.ds-antwoord { font-size: 20px; line-height: 1.2; }
@media (prefers-reduced-motion: reduce) { .ds-stap { transition: none; } }
</style>
