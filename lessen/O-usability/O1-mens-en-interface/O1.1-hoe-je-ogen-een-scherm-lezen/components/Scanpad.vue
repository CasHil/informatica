<script setup lang="ts">
/**
 * Voordoen: de voorspelde blik over de productpagina, één stip per klik.
 * De toestand is een pure functie van $clicks: stip k staat er als k <= $clicks.
 * Het is een voorspelling uit het model, geen meting met een oogvolger.
 * Zet `clicks: 6` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import Webwinkel from './Webwinkel.vue'

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(6, $clicks.value ?? 0))

const punten = [
  { x: 410, y: 241 }, // knop
  { x: 350, y: 80 },  // titel
  { x: 350, y: 134 }, // prijs
  { x: 190, y: 180 }, // foto
  { x: 350, y: 179 }, // levering
]
const gedachten = [
  '',
  'Geel valt op: de enige knop met die kleur.',
  'Het grootste woord op de pagina.',
  'Dik gedrukt, vlak onder de titel.',
  'Een groot vlak met een vorm erin.',
  'Klein, maar het staat bij de knop.',
  'Daar kijkt niemand naar: het kleine lettertje en het menu.',
]
const lijn = computed(() => punten.slice(0, Math.min(k.value, 5)).map(p => `${p.x},${p.y}`).join(' '))
</script>

<template>
  <div class="scan">
    <div class="scan-pagina">
      <Webwinkel beter />
      <svg class="scan-laag" viewBox="0 0 800 340" width="800" height="340">
        <polyline v-if="k >= 2" :points="lijn" fill="none" stroke="var(--c-ink)" stroke-width="3" stroke-dasharray="7 6" />
        <g v-if="k >= 6">
          <rect x="378" y="304" width="190" height="28" rx="6" fill="none" stroke="var(--c-ink)" stroke-width="3" stroke-dasharray="5 4" />
          <rect x="560" y="2" width="236" height="30" rx="6" fill="none" stroke="var(--c-ink)" stroke-width="3" stroke-dasharray="5 4" />
        </g>
      </svg>
      <template v-for="(p, i) in punten" :key="i">
        <span v-if="k >= i + 1" class="scan-stip" :style="{ left: p.x - 19 + 'px', top: p.y - 19 + 'px' }">{{ i + 1 }}</span>
      </template>
    </div>
    <p class="scan-tekst">{{ gedachten[k] || 'Wat valt het eerst op?' }}</p>
  </div>
</template>

<style>
.scan-pagina { position: relative; width: 800px; height: 340px; }
.scan-stip { position: absolute; width: 38px; height: 38px; border-radius: 50%; background: var(--c-forest); color: var(--c-cream); font-size: 22px; font-weight: 800; line-height: 38px; text-align: center; box-shadow: 0 0 0 3px var(--c-cream); pointer-events: none; }
.scan-laag { position: absolute; left: 0; top: 0; pointer-events: none; }
.slidev-layout p.scan-tekst { font-size: var(--t-body); font-weight: 700; margin: 12px 0 0; min-height: 34px; }
</style>
