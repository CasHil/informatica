<script setup lang="ts">
/**
 * Drie plaatjes naast elkaar (A, B en C) met het aantal bits voor en na run-length.
 * Zet `clicks: 1` op de slide. Klik 0: de plaatjes en 288 bits. Klik 1: het aantal bits na run-length.
 *
 *   <PlaatVergelijk :platen="['vlak', 'dambord', 'huis']" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { BITS_PER_GETAL, BREEDTE, HOOGTE, aantalGetallen, platen as alle } from './platen'

const props = withDefaults(defineProps<{ platen?: string[] }>(), { platen: () => ['vlak', 'dambord', 'huis'] })
const { $clicks } = useSlideContext()
const onthuld = computed(() => ($clicks.value ?? 0) >= 1)
const letters = 'ABC'
const items = computed(() => props.platen.map((p, i) => {
  const na = aantalGetallen(alle[p]) * BITS_PER_GETAL
  return { letter: letters[i], rijen: alle[p], voor: BREEDTE * HOOGTE, na }
}))
</script>

<template>
  <div class="pv">
    <div v-for="p in items" :key="p.letter" class="pv-kolom">
      <div class="pv-plaat" :style="{ gridTemplateColumns: `repeat(${BREEDTE}, var(--pv-px, 10px))` }">
        <template v-for="(rij, r) in p.rijen" :key="r">
          <span v-for="(teken, c) in rij" :key="r + '-' + c" class="pv-pixel" :class="{ 'is-zwart': teken === '#' }" />
        </template>
      </div>
      <p class="pv-letter">{{ p.letter }}</p>
      <p class="pv-bits">{{ p.voor }} bits</p>
      <p class="pv-na" :class="{ 'is-uit': !onthuld, 'is-groter': p.na > p.voor }">{{ p.na }} bits</p>
    </div>
  </div>
</template>

<style>
.pv { display: flex; gap: 30px; margin-top: 10px; }
.pv-kolom { width: 250px; }
.pv-plaat { display: grid; gap: 1px; background: var(--c-sage); padding: 1px; width: max-content; }
.pv-pixel { width: 10px; height: 10px; background: var(--c-cream); }
.pv-pixel.is-zwart { background: var(--c-forest-deep); }
.pv-kolom p { margin: 4px 0 0; }
.pv-letter { font-size: 34px; font-weight: 900; color: var(--c-forest); }
.pv-bits { font-family: var(--f-mono); font-size: 22px; color: var(--c-moss); }
.pv-na { font-family: var(--f-mono); font-size: 28px; font-weight: 700; transition: opacity 0.3s ease; border-radius: var(--r-sm); width: max-content; padding: 0 8px; }
.pv-na.is-uit { opacity: 0; }
.pv-na.is-groter { background: var(--c-sunflower); color: var(--c-ink); }
@container dia (max-width: 700px) {
  .pv { gap: 10px; }
  .pv-kolom { width: auto; flex: 1 1 0; min-width: 0; }
  .pv-plaat { --pv-px: minmax(0, 1fr); width: 100%; }
  .pv-pixel { width: auto; height: auto; aspect-ratio: 1; }
  .pv-letter { font-size: 28px; }
  .pv-bits { font-size: 20px; }
  .pv-na { font-size: 20px; padding: 0 4px; }
}
</style>
