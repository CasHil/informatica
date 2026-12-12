<script setup lang="ts">
/**
 * De boekpagina van het verzonnen hotel "Duinroos" op de site Reisbeer. Links de
 * pagina, rechts de drie vragen van de test. Klik 1 tot en met 3 onthult een vraag
 * met het antwoord, klik 4 onthult dat de haast niet klopt. Het beeld hangt alleen
 * af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const vragen = [
  { v: 'Wat wil de site?', a: 'Dat ik nu boek.' },
  { v: 'Wat wil ik?', a: 'Rustig vergelijken.' },
  { v: 'Werkt het ontwerp mij tegen?', a: 'Ja: haast.' },
]
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
</script>

<template>
  <div class="hk">
    <div class="hk-pagina">
      <p class="hk-naam">Hotel Duinroos</p>
      <p class="hk-prijs">€ 89 per nacht</p>
      <p class="hk-druk">Nog maar 1 kamer!</p>
      <p class="hk-druk">14 mensen kijken mee</p>
      <p class="hk-klok">Boek binnen 04:59</p>
      <p class="hk-knop">Boek nu</p>
    </div>
    <div class="hk-test">
      <div v-for="(q, i) in vragen" :key="i" class="hk-vraag" :class="{ 'is-open': klik > i }">
        <p class="hk-v">{{ q.v }}</p>
        <p class="hk-a">{{ q.a }}</p>
      </div>
      <div class="hk-waar" :class="{ 'is-open': klik >= 4 }">
        <p class="hk-v">Klopt het?</p>
        <p class="hk-a">Laad de pagina opnieuw: de klok staat weer op 04:59.</p>
      </div>
    </div>
  </div>
</template>

<style>
.hk {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: var(--s-gap);
  margin-top: 6px;
}
.hk-pagina {
  border: 3px solid var(--c-forest);
  border-radius: 18px;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  height: 330px;
  box-sizing: border-box;
}
.slidev-layout .hk-pagina p { margin: 0; line-height: 1.2; }
.slidev-layout p.hk-naam { font-size: 26px; font-weight: 700; color: var(--c-forest); }
.slidev-layout p.hk-prijs { font-size: 22px; }
.slidev-layout p.hk-druk { font-size: 22px; font-weight: 700; color: var(--c-moss); }
.slidev-layout p.hk-klok { font-size: 30px; font-weight: 900; color: var(--c-forest); font-variant-numeric: tabular-nums; margin-top: 6px; }
.slidev-layout p.hk-knop {
  margin-top: auto;
  background: var(--c-forest);
  color: var(--c-cream);
  font-weight: 700;
  font-size: 24px;
  text-align: center;
  border-radius: var(--r-sm);
  padding: 8px;
}
.hk-test { display: flex; flex-direction: column; gap: 10px; }
.hk-vraag, .hk-waar {
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s, transform 0.3s;
}
.hk-vraag.is-open, .hk-waar.is-open { opacity: 1; transform: none; }
.slidev-layout .hk-test p { margin: 0; }
.slidev-layout p.hk-v { font-size: 22px; font-weight: 700; color: var(--c-forest); }
.slidev-layout p.hk-a { font-size: 24px; }
.hk-waar { margin-top: 8px; }
.hk-waar .hk-a { background: var(--c-sunflower); color: var(--c-ink); display: inline-block; padding: 2px 10px; border-radius: var(--r-sm); }
@media (prefers-reduced-motion: reduce) {
  .hk-vraag, .hk-waar { transition: none; }
}
@container dia (max-width: 700px) {
.hk { grid-template-columns: 1fr; }
.hk-pagina { height: auto; min-height: 330px; }
}
</style>
