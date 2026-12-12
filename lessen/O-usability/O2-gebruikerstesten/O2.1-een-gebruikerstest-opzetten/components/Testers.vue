<script setup lang="ts">
/**
 * Twintig bibliotheekleden als stippen; wie kies je als tester?
 * Het beeld hangt alleen af van het kliknummer:
 *   0 alle leden, 1 vijf klasgenoten, 2 vijf leden uit de doelgroep (60 jaar en ouder).
 * Zet `clicks: 2` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(2, Math.max(0, $clicks.value ?? 0)))

// groep: 0 = 60 jaar en ouder, 1 = 30 tot 60, 2 = onder de 30
const leden = [0, 2, 1, 0, 1, 2, 0, 1, 0, 2, 1, 0, 0, 1, 2, 0, 1, 0, 2, 1]
const klas = [1, 5, 9, 14, 18]
const doel = [0, 3, 6, 8, 11]
const gekozen = computed(() => (stap.value === 1 ? klas : stap.value === 2 ? doel : []))
const uitleg = [
  'De leden van de bibliotheek, op leeftijd.',
  'Vijf klasgenoten: allemaal onder de 30.',
  'Vijf leden van 60 jaar en ouder: dit is de doelgroep.',
]
</script>

<template>
  <div class="te">
    <div class="te-raster">
      <i
        v-for="(g, i) in leden"
        :key="i"
        class="te-stip"
        :class="['g' + g, { 'is-gekozen': gekozen.includes(i), 'is-dim': stap > 0 && !gekozen.includes(i) }]"
      />
    </div>
    <div class="te-leg">
      <p><i class="te-stip g0" /> 60 jaar en ouder (de doelgroep)</p>
      <p><i class="te-stip g1" /> 30 tot 60 jaar</p>
      <p><i class="te-stip g2" /> onder de 30</p>
    </div>
    <p class="te-zin">{{ uitleg[stap] }}</p>
  </div>
</template>

<style>
.te { display: grid; grid-template-columns: 420px 1fr; gap: 0 48px; margin-top: 12px; align-items: start; }
.te-raster { display: grid; grid-template-columns: repeat(5, 64px); gap: 14px; }
.te-stip { width: 64px; height: 64px; border-radius: 50%; display: inline-block; transition: transform 0.3s; }
.te-stip.g0 { background: var(--c-forest); }
.te-stip.g1 { background: var(--c-moss); }
.te-stip.g2 { background: var(--c-sage); }
.te-stip.is-dim { transform: scale(0.55); }
.te-stip.is-gekozen { box-shadow: 0 0 0 5px var(--c-cream), 0 0 0 9px var(--c-sunflower); }
.te-leg p { display: flex; align-items: center; gap: 12px; font-size: 24px; margin: 0 0 14px; }
.te-leg .te-stip { width: 26px; height: 26px; flex: none; }
.te-zin { grid-column: 1 / 3; font-size: 28px; font-weight: 700; color: var(--c-forest); margin-top: 24px; }
@container dia (max-width: 700px) {
  .te { grid-template-columns: minmax(0, 1fr); gap: 16px 0; }
  .te-raster { grid-template-columns: repeat(5, 56px); gap: 12px; }
  .te-stip { width: 56px; height: 56px; }
  .te-leg p { font-size: 22px; }
  .te-zin { grid-column: 1; font-size: 24px; margin-top: 8px; }
}
</style>
