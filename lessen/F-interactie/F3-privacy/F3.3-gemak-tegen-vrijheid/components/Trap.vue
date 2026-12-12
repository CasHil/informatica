<script setup lang="ts">
/**
 * De slimme deur van het Lindehof (verzonnen) in vijf treden. Klik 0 toont trede 1,
 * elke klik voegt een trede toe: wat de school wint en wat de leerling inlevert.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const c = computed(() => $clicks.value ?? 0)

const treden = [
  { t: 'Camera bij de ingang. Beelden na 24 uur gewist.', w: 'bewijs bij een incident', k: 'je wordt gefilmd' },
  { t: 'De camera herkent je gezicht. De deur gaat vanzelf open.', w: 'geen pasje meer', k: 'je gezicht staat in een bestand' },
  { t: 'Het systeem noteert je aankomst. Ouders krijgen een bericht bij te laat.', w: 'minder spijbelen', k: 'elke minuut telt' },
  { t: 'Camera’s in de gangen volgen waar je loopt.', w: 'overzicht bij een ontruiming', k: 'ze zien met wie je loopt' },
  { t: 'Het systeem leest ook je gezicht: gestrest of verveeld?', w: 'hulp voor wie het zwaar heeft', k: 'ze oordelen over je gevoel' },
]
</script>

<template>
  <div class="tp">
    <div class="tp-kop"><span /><span /><span>School wint</span><span>Jij levert in</span></div>
    <template v-for="(x, i) in treden" :key="i">
      <div v-if="c >= i" class="tp-rij" :class="{ 'is-nu': c === i }">
        <span class="tp-nr">{{ i + 1 }}</span>
        <span class="tp-t">{{ x.t }}</span>
        <span class="tp-w">{{ x.w }}</span>
        <span class="tp-k">{{ x.k }}</span>
      </div>
    </template>
  </div>
</template>

<style>
.tp { display: flex; flex-direction: column; gap: 8px; }
.tp-kop, .tp-rij { display: grid; grid-template-columns: 42px 1fr 210px 230px; gap: 12px; align-items: center; }
.tp-kop { font-size: 16px; font-weight: 900; color: var(--c-moss); }
.tp-rij { background: #F3EDDD; border-radius: var(--r-sm); padding: 8px 14px; animation: tp-in 0.35s ease both; }
.tp-rij.is-nu { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.tp-nr { font-weight: 900; font-size: 30px; color: var(--c-forest); }
.tp-t { font-size: 20px; line-height: 1.2; }
.tp-w { font-size: 17px; color: var(--c-moss); font-weight: 700; line-height: 1.2; }
.tp-k { font-size: 17px; color: var(--c-forest); font-weight: 700; line-height: 1.2; }
@keyframes tp-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .tp-rij { animation: none; } }
@container dia (max-width: 700px) {
  .tp-kop { display: none; }
  .tp-rij { grid-template-columns: 38px 1fr; gap: 4px 10px; }
  .tp-w, .tp-k { grid-column: 2; font-size: 18px; }
  .tp-w::before { content: 'School wint: '; font-weight: 900; }
  .tp-k::before { content: 'Jij levert in: '; font-weight: 900; }
}
</style>
