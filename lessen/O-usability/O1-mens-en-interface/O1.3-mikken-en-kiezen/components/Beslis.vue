<script setup lang="ts">
/**
 * Voordoen: twee ontwerpen voor een knop "Opslaan", met de wet van Fitts uitgerekend.
 * Ontwerp A: D = 60 mm, W = 40 mm. Ontwerp B: D = 150 mm, W = 15 mm.
 * Klik 1: de twee doelen op schaal. Klik 2: D : W. Klik 3: moeilijkheid ID = log2(D/W + 1).
 * Klik 4: voorbeeldtijd MT = 0,1 + 0,12 * ID. Klik 5: de vergelijking.
 * Pure functie van $clicks. Zet `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(5, $clicks.value ?? 0))
const A = 0.1
const B = 0.12
const ontwerpen = [
  { naam: 'A', d: 60, w: 40 },
  { naam: 'B', d: 150, w: 15 },
].map(o => {
  const r = o.d / o.w
  const id = Math.log2(r + 1)
  return { ...o, r, id, mt: A + B * id }
})
const f = (x: number, n = 2) => x.toFixed(n).replace('.', ',')
const schaal = 2.8
</script>

<template>
  <div class="bes">
    <div v-for="o in ontwerpen" :key="o.naam" class="bes-rij">
      <span class="bes-naam">{{ o.naam }}</span>
      <div class="bes-baan">
        <span class="bes-start" />
        <template v-if="k >= 1">
          <span class="bes-doel" :style="{ left: (45 + o.d * schaal - (o.w * schaal) / 2) / 5.2 + '%', width: (o.w * schaal) / 5.2 + '%' }" />
        </template>
      </div>
      <div class="bes-cijfers">
        <p v-if="k >= 1">D = {{ o.d }} mm, W = {{ o.w }} mm</p>
        <p v-if="k >= 2">D : W = {{ f(o.r, 1) }}</p>
        <p v-if="k >= 3">ID = log2({{ f(o.r + 1, 1) }}) = {{ f(o.id) }}</p>
        <p v-if="k >= 4"><b>tijd MT = {{ f(o.mt) }} s</b></p>
      </div>
    </div>
    <p class="bes-slot">{{ k >= 5 ? 'B kost ongeveer twee keer zoveel tijd als A.' : (k === 0 ? 'De muis staat links. Welke knop raakt hij sneller?' : ' ') }}</p>
  </div>
</template>

<style>
.bes { display: flex; flex-direction: column; gap: 14px; width: 860px; }
.bes-rij { display: grid; grid-template-columns: 36px 520px 1fr; gap: 14px; align-items: center; }
.bes-naam { font-size: 30px; font-weight: 800; color: var(--c-forest); }
.bes-baan { position: relative; height: 56px; background: var(--c-track); border-radius: var(--r-sm); }
.bes-start { position: absolute; left: 33px; top: 16px; width: 24px; height: 24px; border-radius: 50%; background: var(--c-moss); }
.bes-doel { position: absolute; top: 0; height: 56px; background: var(--c-sunflower); animation: bes-in 0.35s ease-out both; }
.bes-cijfers { min-height: 110px; }
.slidev-layout .bes-cijfers p { margin: 0 0 2px; font-size: 20px; line-height: 1.25; }
.slidev-layout p.bes-slot { font-size: var(--t-body); font-weight: 700; margin: 6px 0 0; min-height: 34px; }
@keyframes bes-in { from { opacity: 0; transform: scaleX(0.5); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .bes-doel { animation: none; } }
@container dia (max-width: 700px) {
  .bes { width: 100%; }
  .bes-rij { grid-template-columns: 36px minmax(0, 1fr); row-gap: 6px; }
  .bes-cijfers { grid-column: 2; min-height: 0; }
  .bes-cijfers p { min-height: 0; }
  .slidev-layout p.bes-slot { font-size: 22px; }
}
</style>
