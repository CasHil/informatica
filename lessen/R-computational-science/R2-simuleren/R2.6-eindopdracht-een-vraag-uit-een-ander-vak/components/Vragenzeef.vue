<script setup lang="ts">
/**
 * Een vage vraag wordt in drie stappen een vraag die je model kan beantwoorden. Elke klik toont
 * een scherpere versie en een oordeel. De nieuwste versie is gemarkeerd, eerdere zijn gedimd.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 *
 *   <Vragenzeef />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max($clicks.value ?? 0, 0), 3))

const versies = [
  { vraag: 'Wat gebeurt er met de konijnen als het eiland kleiner wordt?', oordeel: 'Te vaag: wat meet je?' },
  { vraag: 'Hoe snel groeit het aantal konijnen op een klein of een groot eiland?', oordeel: 'Beter, maar wat is snel?' },
  { vraag: 'Na hoeveel jaar is het eiland voor 90% vol, bij plaats 500, 1000 en 2000?', oordeel: 'Dit kan het model beantwoorden' },
  { vraag: 'Antwoord: 12, 13 en 15 jaar (groei 0,5, begin 20 konijnen)', oordeel: 'Met getallen en voorwaarden' },
]
</script>

<template>
  <div class="vz">
    <div v-for="(v, i) in versies" :key="i" class="vz-rij" :class="{ 'is-zichtbaar': stap >= i, 'is-nu': stap === i }">
      <span class="vz-vraag">{{ v.vraag }}</span>
      <span class="vz-oordeel">{{ v.oordeel }}</span>
    </div>
  </div>
</template>

<style>
.vz { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; }
.vz-rij {
  display: grid;
  grid-template-columns: 1fr 250px;
  align-items: baseline;
  gap: 24px;
  padding: 10px 16px;
  border-radius: var(--r-sm);
  opacity: 0;
  transition: opacity 0.25s ease;
}
.vz-rij.is-zichtbaar { opacity: 1; }
.vz-rij.is-zichtbaar .vz-vraag, .vz-rij.is-zichtbaar .vz-oordeel { color: var(--c-muted); }
.vz-rij.is-nu { background: var(--c-sage); }
.vz-rij.is-nu .vz-vraag { color: var(--c-ink); }
.vz-rij.is-nu .vz-oordeel { color: var(--c-forest); }
.vz-vraag { font-size: 25px; line-height: 1.25; }
.vz-oordeel { font-size: 21px; font-weight: 800; color: var(--c-forest); }
@media (prefers-reduced-motion: reduce) { .vz-rij { transition: none; } }
</style>
