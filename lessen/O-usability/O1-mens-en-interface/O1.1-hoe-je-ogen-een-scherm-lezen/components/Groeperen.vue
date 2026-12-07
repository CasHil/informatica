<script setup lang="ts">
/**
 * Nabijheid en gelijkheid met 24 stippen. De toestand is een pure functie van $clicks.
 * 0: even ver uit elkaar, geen groepen. 1: rijen dicht bij elkaar, ruime afstand
 * tussen de rijen. 2: kolommen. 3: weer even ver, maar de kolommen hebben om en om
 * een kleur. Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const s = computed(() => Math.min(3, $clicks.value ?? 0))

const kol = 6
const rij = 4
const stippen = Array.from({ length: kol * rij }, (_, i) => ({ k: i % kol, r: Math.floor(i / kol) }))
const gap = computed(() => {
  if (s.value === 1) return { x: 12, y: 54 }
  if (s.value === 2) return { x: 62, y: 12 }
  return { x: 30, y: 30 }
})
const bijschrift = ['Allemaal even ver uit elkaar.', 'Nabijheid: de stippen in een rij staan dichter bij elkaar.', 'Nabijheid: nu zie je kolommen.', 'Gelijkheid: even ver uit elkaar, maar de kleur bepaalt de groep.']
</script>

<template>
  <div class="groep">
    <div class="groep-raster" :style="{ columnGap: gap.x + 'px', rowGap: gap.y + 'px' }">
      <span
        v-for="(d, i) in stippen" :key="i" class="groep-stip"
        :class="{ 'is-geel': s === 3 && d.k % 2 === 1 }"
      />
    </div>
    <p class="les-bijschrift" style="font-size: 24px; color: var(--c-ink); margin-top: 28px">{{ bijschrift[s] }}</p>
  </div>
</template>

<style>
.groep-raster { display: grid; grid-template-columns: repeat(6, 34px); transition: column-gap 0.6s ease, row-gap 0.6s ease; width: max-content; }
.groep-stip { width: 34px; height: 34px; border-radius: 50%; background: var(--c-forest); transition: background 0.5s ease; }
.groep-stip.is-geel { background: var(--c-sunflower); }
@media (prefers-reduced-motion: reduce) { .groep-raster, .groep-stip { transition: none; } }
</style>
