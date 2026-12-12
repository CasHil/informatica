<script setup lang="ts">
/**
 * Diffie-Hellman met kleine getallen (vwo): twee mensen komen een gedeeld getal overeen
 * terwijl een meeluisteraar alles hoort. Eén klik per stap; het beeld hangt alleen van het
 * kliknummer af. Zet `clicks: 5`. De getallen worden hier berekend, niet ingetypt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const p = 23
const g = 5
const a = 3
const b = 7
const macht = (x: number, e: number) => { let r = 1; for (let i = 0; i < e; i++) r = (r * x) % p; return r }
const A = macht(g, a)
const B = macht(g, b)
const sleutelNoor = macht(B, a)
const sleutelSam = macht(A, b)

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(5, $clicks.value ?? 0))
const zin = computed(() => [
  `Eerst spreken ze openlijk twee getallen af: p = ${p} en g = ${g}. Iedereen mag ze weten.`,
  `Noor kiest geheim ${a}, Sam kiest geheim ${b}. Die houden ze voor zich.`,
  `Noor rekent ${g}^${a} mod ${p} = ${A}. Sam rekent ${g}^${b} mod ${p} = ${B}.`,
  `Ze sturen ${A} en ${B} naar elkaar. De meeluisteraar ziet ze ook.`,
  `Noor rekent ${B}^${a} mod ${p} = ${sleutelNoor}. Sam rekent ${A}^${b} mod ${p} = ${sleutelSam}. Hetzelfde getal!`,
  `De meeluisteraar kent ${p}, ${g}, ${A} en ${B}, maar niet ${a} of ${b}. Met grote getallen lukt het niet om ze te vinden.`,
][stap.value])
</script>

<template>
  <div class="dh">
    <div class="dh-kol">
      <b>Noor</b>
      <span class="dh-vak" :class="{ 'is-aan': stap >= 1 }">geheim: {{ a }}</span>
      <span class="dh-vak" :class="{ 'is-aan': stap >= 2 }">rekent: {{ A }}</span>
      <span class="dh-vak is-sleutel" :class="{ 'is-aan': stap >= 4 }">sleutel: {{ sleutelNoor }}</span>
    </div>
    <div class="dh-kol is-mid">
      <b>openbaar</b>
      <span class="dh-vak" :class="{ 'is-aan': stap >= 0 }">p = {{ p }}, g = {{ g }}</span>
      <span class="dh-vak" :class="{ 'is-aan': stap >= 3 }">{{ A }} en {{ B }}</span>
      <span class="dh-vak is-leeg" :class="{ 'is-aan': stap >= 5 }">geen sleutel</span>
    </div>
    <div class="dh-kol">
      <b>Sam</b>
      <span class="dh-vak" :class="{ 'is-aan': stap >= 1 }">geheim: {{ b }}</span>
      <span class="dh-vak" :class="{ 'is-aan': stap >= 2 }">rekent: {{ B }}</span>
      <span class="dh-vak is-sleutel" :class="{ 'is-aan': stap >= 4 }">sleutel: {{ sleutelSam }}</span>
    </div>
  </div>
  <p class="dh-zin">{{ zin }}</p>
</template>

<style>
.dh { display: grid; grid-template-columns: 1fr 1.2fr 1fr; gap: 24px; width: 880px; margin-top: 8px; }
.dh-kol { display: flex; flex-direction: column; gap: 10px; }
.dh-kol > b { font-size: 26px; color: var(--c-forest); }
.dh-kol.is-mid > b { color: var(--c-moss); }
.dh-vak {
  height: 52px; display: flex; align-items: center; padding: 0 14px; font-family: var(--f-mono); font-size: 24px;
  font-weight: 700; background: var(--c-sage); border-radius: var(--r-sm); opacity: 0; transition: opacity 0.4s ease;
}
.dh-vak.is-aan { opacity: 1; }
.dh-vak.is-sleutel { background: var(--c-sunflower); }
.dh-vak.is-leeg { background: transparent; box-shadow: inset 0 0 0 2px var(--c-moss); }
.slidev-layout p.dh-zin { font-size: var(--t-body); min-height: 2.6em; max-width: 848px; margin-top: 14px; }
@container dia (max-width: 700px) {
  .dh { width: 100%; gap: 6px; }
  .dh-kol > b { font-size: 22px; }
  .dh-vak { font-size: 16px; padding: 0 6px; height: 56px; }
  .slidev-layout p.dh-zin { font-size: 22px; min-height: 5em; }
}
</style>
