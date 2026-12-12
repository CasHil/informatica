<script setup lang="ts">
/**
 * Vijf rekentaken met afhankelijkheden, uitgevoerd door één kern en door twee kernen.
 * Klik 1: één kern, 5 tijdvakken. Klik 2: twee kernen, 3 tijdvakken. Klik 3: de langste keten (A, C, E) licht op.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => $clicks.value ?? 0)
const taken = [
  ['A', '2 + 3', ''],
  ['B', '4 + 5', ''],
  ['C', 'A + B', 'wacht op A en B'],
  ['D', '6 × 2', ''],
  ['E', 'C + D', 'wacht op C en D'],
]
const een = ['A', 'B', 'C', 'D', 'E']
const twee = [['A', 'C', 'E', '-', '-'], ['B', 'D', '', '-', '-']]
const keten = ['A', 'C', 'E']
const nu = (t: string) => (k.value >= 3 && keten.includes(t) ? 'is-keten' : '')
</script>

<template>
  <div class="kn">
    <div class="kn-taken">
      <div v-for="t in taken" :key="t[0]" class="kn-taak"><b>{{ t[0] }}</b><code>{{ t[1] }}</code><i>{{ t[2] }}</i></div>
    </div>
    <div class="kn-lanen">
      <div class="kn-lane" :class="{ 'is-uit': k < 1 }">
        <span class="kn-naam">één kern</span>
        <div v-for="(t, i) in een" :key="i" class="kn-vak" :class="nu(t)">{{ t }}</div>
        <span class="kn-tijd">5 vakken</span>
      </div>
      <template v-for="(lane, j) in twee" :key="j">
        <div class="kn-lane" :class="{ 'is-uit': k < 2 }">
          <span class="kn-naam">{{ j === 0 ? 'twee kernen' : '' }}</span>
          <div v-for="(t, i) in lane" :key="i" class="kn-vak" :class="[nu(t), { 'is-leeg': t === '', 'is-pad': t === '-' }]">{{ t === '-' ? '' : t }}</div>
          <span class="kn-tijd">{{ j === 0 ? '3 vakken' : '' }}</span>
        </div>
      </template>
    </div>
    <p class="kn-tekst">{{ k >= 3 ? 'A, C en E hangen aan elkaar: C heeft A nodig en E heeft C nodig. Minder dan 3 vakken kan nooit, ook niet met honderd kernen.' : k >= 2 ? 'Twee kernen: A en B tegelijk, daarna C en D tegelijk, daarna E. Samen 3 vakken.' : k >= 1 ? 'Eén kern doet de taken achter elkaar: A, B, C, D en E. Dat zijn 5 vakken.' : 'Vijf taken. C heeft de uitkomsten van A en B nodig, E heeft die van C en D nodig.' }}</p>
  </div>
</template>

<style>
.kn { width: 848px; margin-top: 0; }
.kn-taken { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
.kn-taak { background: var(--c-sage); border-radius: var(--r-sm); padding: 6px 10px; display: grid; gap: 0; }
.kn-taak b { font-size: 22px; color: var(--c-forest); }
.slidev-layout .kn-taak code { font-size: 22px; background: transparent; padding: 0; font-weight: 700; }
.kn-taak i { font-style: normal; font-size: 15px; color: var(--c-forest); min-height: 1.2em; }
.kn-lanen { display: grid; gap: 6px; margin-top: 16px; }
.kn-lane { display: grid; grid-template-columns: 150px repeat(5, 90px) 1fr; gap: 8px; align-items: center; transition: opacity 0.3s ease; }
.kn-lane.is-uit { opacity: 0; }
.kn-naam { font-weight: 700; font-size: 20px; color: var(--c-forest); }
.kn-tijd { font-size: 20px; font-weight: 700; color: var(--c-moss); }
.kn-vak { height: 40px; border-radius: var(--r-sm); background: var(--c-forest); color: var(--c-cream); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 22px; }
.kn-vak.is-pad { visibility: hidden; }
.kn-vak.is-leeg { background: transparent; box-shadow: inset 0 0 0 2px var(--c-sage); }
.kn-vak.is-keten { background: var(--c-sunflower); color: var(--c-ink); }
.slidev-layout p.kn-tekst { font-size: var(--t-body); margin-top: 14px; min-height: 1.6em; }
@container dia (max-width: 700px) {
  .kn { width: 100%; }
  .kn-taken { grid-template-columns: repeat(3, 1fr); }
  .kn-taak i { font-size: 16px; }
  .kn-lane { grid-template-columns: repeat(5, 1fr); gap: 6px; }
  .kn-naam, .kn-tijd { grid-column: 1 / -1; }
  .kn-naam:empty, .kn-tijd:empty { display: none; }
}
</style>
