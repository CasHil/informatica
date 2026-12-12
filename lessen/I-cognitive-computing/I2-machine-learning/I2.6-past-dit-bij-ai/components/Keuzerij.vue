<script setup lang="ts">
/**
 * Rijen met een vraag links en een antwoord dat per klik verschijnt, met de reden eronder.
 * De klas schrijft eerst een antwoord op, dan klikt de docent. Het beeld hangt alleen af
 * van het kliknummer. Zet `clicks:` op de slide gelijk aan het aantal rijen.
 *
 *   <Keuzerij :rijen="[{ vraag: '...', uit: 'regels', bij: 'omdat ...' }]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

defineProps<{ rijen: { vraag: string; uit: string; bij?: string }[]; breed?: number }>()
const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, $clicks.value ?? 0))
</script>

<template>
  <div class="kr">
    <div v-for="(r, i) in rijen" :key="i" class="kr-rij" :class="{ 'is-open': stap > i, 'is-nu': stap === i + 1 }">
      <span class="kr-nr">{{ i + 1 }}</span>
      <span class="kr-vraag" :style="{ width: `${breed ?? 400}px` }">{{ r.vraag }}</span>
      <span class="kr-uit"><b v-if="stap > i">{{ r.uit }}</b></span>
      <span class="kr-bij">{{ stap > i ? r.bij : '' }}</span>
    </div>
  </div>
</template>

<style>
.kr { display: flex; flex-direction: column; gap: 10px; margin-top: 18px; }
.kr-rij { display: flex; align-items: center; gap: 14px; min-height: 52px; font-size: 24px; }
.kr-nr { width: 28px; font-weight: 900; color: var(--c-moss); }
.kr-vraag { flex: 0 0 auto; font-weight: 700; line-height: 1.15; }
.kr-uit { flex: 0 0 200px; }
.kr-uit b { display: inline-block; background: var(--c-sage); color: var(--c-forest); border-radius: var(--r-sm); padding: 2px 12px; }
.kr-rij.is-nu .kr-uit b { background: var(--c-sunflower); color: var(--c-ink); }
.kr-bij { font-size: 20px; color: var(--c-moss); line-height: 1.15; }
@container dia (max-width: 700px) {
  .kr-rij { flex-wrap: wrap; gap: 4px 14px; padding-bottom: 6px; }
  .kr-vraag { width: auto !important; flex: 0 0 calc(100% - 44px); }
  .kr-uit { flex: 0 0 auto; margin-left: 42px; }
  .kr-uit:empty, .kr-bij:empty { display: none; }
  .kr-bij { flex: 1 1 180px; }
}
</style>
