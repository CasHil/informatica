<script setup lang="ts">
/**
 * Een vage testvraag wordt in drie klikken een vraag die je kunt beantwoorden.
 * Het beeld hangt alleen af van het kliknummer (0 tot en met 3). Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, $clicks.value ?? 0)))

const delen = [
  { tekst: 'Kunnen leden vanaf 60 jaar', label: 'wie en wat', vanaf: 1 },
  { tekst: 'zonder hulp een boek laten vasthouden', label: 'welke taak', vanaf: 1 },
  { tekst: 'binnen 2 minuten', label: 'wanneer gelukt', vanaf: 2 },
  { tekst: '(4 van de 5 testers)', label: 'hoeveel', vanaf: 3 },
]
</script>

<template>
  <div class="vt">
    <p v-if="stap === 0" class="vt-vaag">Is de app goed?</p>
    <div v-else class="vt-zin">
      <span v-for="d in delen" :key="d.tekst" class="vt-deel" :class="{ 'is-open': stap >= d.vanaf, 'is-nu': stap === d.vanaf }">
        <b>{{ d.tekst }}</b>
        <small>{{ d.label }}</small>
      </span>
    </div>
    <p class="vt-vraag">
      {{ ['Wat is goed? Hoe zie je dat?', 'Nu weet je wie en welke taak.', 'Nu weet je wanneer het gelukt is.', 'Nu weet je ook hoeveel testers het moeten halen.'][stap] }}
    </p>
  </div>
</template>

<style>
.vt { margin-top: 24px; }
.vt-vaag { font-size: 54px; font-weight: 700; color: var(--c-moss); margin: 40px 0; }
.vt-zin { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 20px 0; font-size: 34px; line-height: 1.2; }
.vt-deel { display: flex; flex-direction: column; opacity: 0; transition: opacity 0.3s; }
.vt-deel.is-open { opacity: 1; }
.vt-deel small { font-size: 18px; color: var(--c-moss); font-weight: 700; }
.vt-deel.is-nu b { background: var(--c-sunflower); padding: 0 6px; border-radius: 4px; }
.vt-vraag { font-size: 26px; color: var(--c-forest); font-weight: 700; margin-top: 30px; }
</style>
