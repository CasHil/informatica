<script setup lang="ts">
/**
 * Een plaatje van 8 bij 8 blokjes met vier kleuren, op drie manieren getoond:
 * het plaatje zelf, elke kleur vervangen door steeds dezelfde andere kleur,
 * en elke kleur verschoven met een getal dat per plek verschilt.
 * Klik 0: plaatje. Klik 1: vaste vervanging erbij. Klik 2: wisselende verschuiving erbij.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 2` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const HUIS = [
  '00011000', '00111100', '01111110', '11111111',
  '02222220', '02322320', '02322320', '02222220',
].map((r) => r.split('').map(Number))
// Verschuiving per plek (sleutelreeks), vast gekozen.
const SCHUIF = [
  [0, 3, 2, 0, 0, 1, 3, 2], [2, 0, 2, 3, 1, 3, 0, 1], [2, 0, 3, 2, 0, 2, 3, 2], [3, 0, 1, 2, 0, 0, 1, 2],
  [3, 1, 0, 2, 1, 3, 2, 2], [0, 0, 1, 0, 2, 2, 1, 3], [3, 1, 1, 1, 0, 1, 1, 0], [2, 2, 2, 3, 3, 2, 1, 3],
]
const KLEUR = ['var(--c-sage)', 'var(--c-forest)', 'var(--c-sunflower)', 'var(--c-moss)']

const vast = HUIS.map((r) => r.map((x) => (x + 2) % 4))
const wissel = HUIS.map((r, i) => r.map((x, j) => (x + SCHUIF[i][j]) % 4))

const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const beelden = [
  { naam: 'Het plaatje', raster: HUIS },
  { naam: 'Vaste vervanging', raster: vast },
  { naam: 'Verschuiving per plek', raster: wissel },
]
</script>

<template>
  <div class="bc">
    <div v-for="(b, k) in beelden" :key="k" class="bc-deel" :class="{ 'is-aan': klik >= k }">
      <div class="bc-raster">
        <div v-for="(rij, i) in b.raster" :key="i" class="bc-rij">
          <span v-for="(x, j) in rij" :key="j" class="bc-blok" :style="{ background: KLEUR[x] }" />
        </div>
      </div>
      <p class="bc-naam">{{ b.naam }}</p>
    </div>
  </div>
</template>

<style>
.bc { display: flex; gap: 40px; margin-top: 12px; }
.bc-deel { opacity: 0; transition: opacity 0.4s; }
.bc-deel.is-aan { opacity: 1; }
.bc-raster { display: flex; flex-direction: column; gap: 2px; }
.bc-rij { display: flex; gap: 2px; }
.bc-blok { width: 26px; height: 26px; border-radius: 3px; }
.slidev-layout p.bc-naam { font-size: var(--t-heading); font-weight: 700; margin-top: 12px; }
@media (prefers-reduced-motion: reduce) { .bc-deel { transition: none; } }
@container dia (max-width: 700px) {
  .bc { flex-direction: column; gap: 16px; }
  .bc-deel { display: flex; align-items: center; gap: 20px; }
  .bc-blok { width: 20px; height: 20px; }
  .slidev-layout p.bc-naam { margin-top: 0; }
}
</style>
