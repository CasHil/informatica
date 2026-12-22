<script setup lang="ts">
/**
 * De vier onderdelen van een Turingmachine, één per klik: band, kop, toestand en regels.
 * Het onderdeel dat nu wordt uitgelegd is geel omlijnd; de zin eronder zegt wat het doet.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 *
 *   <Onderdelen />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const k = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const band = ['_', '1', '1', '+', '1', '_', '_']
const kopOp = 3
const regels = [
  ['q0', '1', '1', '→', 'q0'],
  ['q0', '+', '1', '→', 'q1'],
  ['q1', '1', '1', '→', 'q1'],
]
const zinnen = [
  'Dit is een Turingmachine, een denkbeeldige rekenmachine. Hij heeft vier onderdelen.',
  'De band: een rij vakjes, elk met één symbool of leeg (_). Hij is aan twee kanten oneindig lang.',
  'De kop: staat op één vakje. Hij leest dat vakje, schrijft erin, en stapt één vakje naar links of rechts.',
  'De toestand: een naam, zoals q0. De machine weet alleen in welke toestand hij zit.',
  'De regels: bij elke toestand en elk symbool hoort hoogstens één regel. Is er geen regel, dan kan de machine niet verder.',
]
</script>

<template>
  <div class="od">
    <div class="od-band" :class="{ 'is-nu': k === 1 }">
      <div v-for="(s, i) in band" :key="i" class="od-vak" :class="{ 'is-leeg': s === '_' }">{{ s }}</div>
    </div>
    <div class="od-kopregel">
      <div class="od-kop" :class="{ 'is-nu': k === 2 }" :style="{ left: `${((kopOp + 0.5) / band.length) * 100}%` }">
        <span class="od-pijl" />
        <span class="od-toestand" :class="{ 'is-nu': k === 3 }">q0</span>
      </div>
    </div>
    <table class="od-regels" :class="{ 'is-nu': k === 4 }">
      <thead><tr><th>toestand</th><th>leest</th><th>schrijft</th><th>ga</th><th>nieuwe toestand</th></tr></thead>
      <tbody>
        <tr v-for="(r, i) in regels" :key="i"><td v-for="(c, j) in r" :key="j">{{ c }}</td></tr>
      </tbody>
    </table>
    <p class="od-zin">{{ zinnen[k] }}</p>
  </div>
</template>

<style>
.od { margin-top: 8px; }
.od-band { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; padding: 6px; border-radius: var(--r-sm); box-shadow: 0 0 0 0 var(--c-sunflower); transition: box-shadow 0.3s ease; }
.od-band.is-nu { box-shadow: 0 0 0 5px var(--c-sunflower); }
.od-vak { height: 58px; display: flex; align-items: center; justify-content: center; font-family: var(--f-mono); font-size: 30px; font-weight: 700; color: var(--c-ink); background: var(--c-sage); border-radius: var(--r-sm); }
.od-vak.is-leeg { background: transparent; color: #5f5d84; box-shadow: inset 0 0 0 2px #5f5d84; }
.od-kopregel { position: relative; height: 74px; }
.od-kop { position: absolute; top: 0; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; padding: 4px 10px; border-radius: var(--r-sm); box-shadow: 0 0 0 0 var(--c-sunflower); transition: box-shadow 0.3s ease; }
.od-kop.is-nu { box-shadow: 0 0 0 5px var(--c-sunflower); }
.od-pijl { width: 0; height: 0; border-left: 9px solid transparent; border-right: 9px solid transparent; border-bottom: 13px solid var(--c-forest); }
.od-toestand { margin-top: 2px; font-family: var(--f-mono); font-size: 22px; font-weight: 700; color: var(--c-cream); background: var(--c-forest); border-radius: var(--r-sm); padding: 2px 12px; box-shadow: 0 0 0 0 var(--c-sunflower); transition: box-shadow 0.3s ease; }
.od-toestand.is-nu { box-shadow: 0 0 0 5px var(--c-sunflower); }
.slidev-layout table.od-regels { font-size: 19px; margin-top: 2px; border-radius: var(--r-sm); box-shadow: 0 0 0 0 var(--c-sunflower); transition: box-shadow 0.3s ease; }
.slidev-layout table.od-regels.is-nu { box-shadow: 0 0 0 5px var(--c-sunflower); }
.od-regels th { font-size: 15px; font-weight: 700; color: var(--c-moss); padding: 2px 14px 4px 6px; }
.od-regels td { font-family: var(--f-mono); padding: 3px 14px 3px 6px; border-bottom: 1px solid var(--c-sage); }
.slidev-layout p.od-zin { font-size: 24px; margin-top: 14px; min-height: 2.6em; max-width: 860px; }
@container dia (max-width: 700px) {
  .od-regels th { font-size: 16px; padding-right: 8px; }
  .od-regels td { padding-right: 8px; }
}
@media (prefers-reduced-motion: reduce) { .od-band, .od-kop, .od-toestand, .od-regels { transition: none; } }
</style>
