<script setup lang="ts">
/**
 * Het hardop denken van de docent bij één systeem, in drie vragen en een oordeel.
 * Per klik komt een vraag met het antwoord, de laatste klik toont het oordeel.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks:` op de slide
 * gelijk aan het aantal stappen plus één.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{
  systeem: string
  stappen: { vraag: string; antwoord: string }[]
  oordeel: string
}>()

const { $clicks } = useSlideContext()
const stap = computed(() => $clicks.value ?? 0)
</script>

<template>
  <div class="on">
    <p class="on-systeem">{{ systeem }}</p>
    <div v-for="(s, i) in stappen" :key="i" class="on-rij" :class="{ 'is-open': stap > i }">
      <b class="on-vraag">{{ s.vraag }}</b>
      <span class="on-antw">{{ s.antwoord }}</span>
    </div>
    <p class="on-oordeel" :class="{ 'is-open': stap > stappen.length }"><span class="on-mark">{{ oordeel }}</span></p>
  </div>
</template>

<style>
.on { margin-top: 12px; }
.slidev-layout p.on-systeem { font-size: 26px; font-weight: 700; color: var(--c-moss); margin: 0 0 14px; }
.on-rij {
  display: grid;
  grid-template-columns: 250px 1fr;
  column-gap: 20px;
  align-items: center;
  margin-bottom: 14px;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.on-rij.is-open { opacity: 1; transform: none; }
.on-vraag { font-size: 24px; color: var(--c-cream); background: var(--c-forest); border-radius: var(--r-sm); padding: 10px 14px; }
.on-antw { font-size: 23px; line-height: 1.25; background: var(--c-sage); border-radius: var(--r-sm); padding: 10px 14px; }
.slidev-layout p.on-oordeel { margin-top: 22px; font-size: 28px; font-weight: 700; opacity: 0; transition: opacity 0.4s ease; }
.slidev-layout p.on-oordeel.is-open { opacity: 1; }
.on-mark { background: var(--c-sunflower); color: var(--c-ink); border-radius: var(--r-sm); padding: 2px 12px; }
</style>
