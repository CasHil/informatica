<script setup lang="ts">
/**
 * Drie wensen en de regel code die erbij hoort. Elke klik toont de volgende regel;
 * de laatste klik kleurt in elke regel de drie vaste delen: bibliotheek, punt, functie.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Wensen />   clicks: 4
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stand = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))

const wensen = [
  { wens: 'Kies één naam uit de lijst', voor: 'winnaar = ', bieb: 'random', functie: 'choice', erin: '(namen)' },
  { wens: 'Reken de wortel van 50 uit', voor: 'print(', bieb: 'math', functie: 'sqrt', erin: '(50))' },
  { wens: 'Schud de lijst met namen', voor: '', bieb: 'random', functie: 'shuffle', erin: '(namen)' },
]
</script>

<template>
  <div class="we">
    <div v-for="(w, i) in wensen" :key="i" class="we-rij" :class="{ 'is-open': stand > i, 'is-patroon': stand === 4 }">
      <span class="we-wens">{{ w.wens }}</span>
      <span class="we-code"><span class="we-vraag">?</span><code>{{ w.voor }}<b class="we-bieb">{{ w.bieb }}</b>.<b class="we-functie">{{ w.functie }}</b>{{ w.erin }}</code></span>
    </div>
    <p class="we-bij" :class="{ 'is-aan': stand === 4 }">
      <b class="we-bieb">bibliotheek</b> . <b class="we-functie">functie</b> ( wat erin gaat )
    </p>
  </div>
</template>

<style>
.we { display: flex; flex-direction: column; gap: 18px; margin-top: 26px; }
.we-rij { display: grid; grid-template-columns: 1fr 1.3fr; column-gap: 28px; align-items: center; }
.we-wens { font-size: 26px; }
.we-code { position: relative; height: 56px; }
.we-code > * {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-radius: var(--r-sm);
  transition: opacity 0.3s ease;
}
.we-vraag { font-size: 28px; font-weight: 900; color: var(--c-moss); box-shadow: inset 0 0 0 2px var(--c-sage); }
.slidev-layout .we-code code {
  font-family: var(--f-mono);
  font-size: 23px;
  background: var(--c-track);
  color: var(--c-ink);
  opacity: 0;
  white-space: pre;
}
.we-rij.is-open .we-vraag { opacity: 0; }
.slidev-layout .we-rij.is-open code { opacity: 1; }
.we b { font-weight: 400; border-radius: 3px; transition: background-color 0.3s ease, color 0.3s ease; }
.we-rij.is-patroon b, .we-bij b { font-weight: 700; padding: 0 3px; }
.we-rij.is-patroon .we-bieb, .we-bij .we-bieb { background: var(--c-forest); color: var(--c-cream); }
.we-rij.is-patroon .we-functie, .we-bij .we-functie { background: var(--c-sunflower); color: var(--c-ink); }
.slidev-layout p.we-bij {
  font-family: var(--f-mono);
  font-size: 24px;
  margin: 10px 0 0;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.slidev-layout p.we-bij.is-aan { opacity: 1; }
@container dia (max-width: 700px) {
  .we { gap: 14px; }
  .we-rij { grid-template-columns: minmax(0, 1fr); row-gap: 6px; }
  .we-wens { font-size: 22px; }
  .we-code > * { padding: 0 10px; overflow-x: auto; }
  .slidev-layout .we-code code { font-size: 19px; }
  .slidev-layout p.we-bij { font-size: 20px; }
}
</style>
