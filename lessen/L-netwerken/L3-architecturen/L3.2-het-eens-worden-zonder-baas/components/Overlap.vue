<script setup lang="ts">
/**
 * Twee groepen knopen die allebei een meerderheid willen, zo ver mogelijk uit elkaar gezet.
 * Bij een drempel van 2 (van 5) passen ze naast elkaar: dubbel verkocht. Bij een drempel van 3
 * moeten ze een knoop delen, en die zegt maar één keer ja. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 *
 *   <Overlap />
 *
 * Alleen voor deze les: vijf knopen en de groottes 2 en 3 zijn vast.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const n = 5
interface Beeld { sam: number[]; noor: number[]; gedeeld: number[]; zeg: string }
const beelden: Beeld[] = [
  { sam: [], noor: [], gedeeld: [], zeg: 'Vijf knopen. Sam en Noor willen allebei ja\'s van een groep knopen.' },
  { sam: [0, 1], noor: [], gedeeld: [], zeg: 'Drempel 2. Sam heeft ja\'s van knoop 1 en 2.' },
  { sam: [0, 1], noor: [3, 4], gedeeld: [], zeg: 'Noor heeft ja\'s van knoop 4 en 5. Beide groepen passen naast elkaar: dubbel verkocht.' },
  { sam: [0, 1, 2], noor: [2, 3, 4], gedeeld: [], zeg: 'Drempel 3. Sam heeft 3 knopen nodig, Noor ook. Samen 6, maar er zijn maar 5. Zet ze zo ver mogelijk uit elkaar.' },
  { sam: [0, 1, 2], noor: [2, 3, 4], gedeeld: [2], zeg: 'Knoop 3 zit in allebei de groepen. Hij zegt maar één keer ja. Dus haalt maar één van de twee de drempel.' },
]

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), beelden.length - 1))
const beeld = computed(() => beelden[stap.value])
</script>

<template>
  <div class="ov">
    <div class="ov-rij ov-kop">
      <span class="ov-label" />
      <span v-for="i in n" :key="i" class="ov-nr">Knoop {{ i }}</span>
    </div>
    <div class="ov-rij">
      <span class="ov-label">Sam</span>
      <span v-for="i in n" :key="i" class="ov-cel is-sam" :class="{ 'is-in': beeld.sam.includes(i - 1), 'is-gedeeld': beeld.gedeeld.includes(i - 1) }" />
    </div>
    <div class="ov-rij">
      <span class="ov-label">Noor</span>
      <span v-for="i in n" :key="i" class="ov-cel is-noor" :class="{ 'is-in': beeld.noor.includes(i - 1), 'is-gedeeld': beeld.gedeeld.includes(i - 1) }" />
    </div>
    <p class="ov-zeg">{{ beeld.zeg }}</p>
  </div>
</template>

<style>
.ov { margin-top: 12px; width: 100%; }
.ov-rij { display: grid; grid-template-columns: 90px repeat(5, 1fr); gap: 8px; align-items: center; margin-bottom: 8px; }
.ov-label { font-size: 26px; font-weight: 900; color: var(--c-forest); }
.ov-nr { text-align: center; font-size: 20px; font-weight: 900; color: var(--c-moss); }
.ov-cel { height: 56px; border-radius: var(--r-sm); box-shadow: inset 0 0 0 2px var(--c-sage); transition: background-color 0.3s ease; }
.ov-cel.is-in.is-sam { background: var(--c-forest); box-shadow: none; }
.ov-cel.is-in.is-noor { background: var(--c-moss); box-shadow: none; }
.ov-cel.is-in.is-gedeeld { background: var(--c-sunflower); }
.ov-zeg { font-size: 24px; font-weight: 700; color: var(--c-forest); margin: 14px 0 0; min-height: 80px; line-height: 1.25; }
@container dia (max-width: 700px) {
  .ov-rij { grid-template-columns: 64px repeat(5, 1fr); gap: 4px; }
  .ov-label { font-size: 22px; }
  .ov-nr { font-size: 16px; }
  .ov-zeg { min-height: 0; }
}
</style>
