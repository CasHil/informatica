<script setup lang="ts">
/**
 * Een kamer van 12 graden moet 20 graden worden. Wat doet de temperatuur bij
 * instelling 20 en bij instelling 30 met een gewone aan-uit-thermostaat?
 * Vereenvoudigd: de ketel zet 4 graden per uur erbij tot de instelling is gehaald.
 * Stappen (klikken, zet `clicks: 4` op de slide):
 *  0 de lege grafiek
 *  1 wat veel mensen verwachten bij instelling 30 (stippellijn)
 *  2 wat er gebeurt bij instelling 20
 *  3 wat er gebeurt bij instelling 30
 *  4 het moment waarop beide 20 graden halen
 * Het beeld hangt alleen af van het kliknummer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))

// Grafiek: 0 tot 5 uur, 10 tot 32 graden.
const B = 640
const H = 300
const L = 70
const x = (u: number) => L + (u / 5) * (B - L - 20)
const y = (g: number) => H - 30 - ((g - 10) / 22) * (H - 50)

const START = 12
const TEMPO = 4
const pad20 = `M ${x(0)} ${y(START)} L ${x(2)} ${y(20)} L ${x(5)} ${y(20)}`
const pad30 = `M ${x(0)} ${y(START)} L ${x(4.5)} ${y(30)} L ${x(5)} ${y(30)}`
const verwacht = `M ${x(0)} ${y(START)} L ${x(1)} ${y(20)} L ${x(1.5)} ${y(24)}`
const eindT = START + TEMPO * 4.5
</script>

<template>
  <div class="th">
    <svg :viewBox="`0 0 ${B} ${H + 24}`" class="th-svg" role="img" aria-label="Temperatuur van de kamer in de tijd">
      <line :x1="L" :y1="y(10)" :x2="B - 20" :y2="y(10)" class="th-as" />
      <line :x1="L" :y1="y(10)" :x2="L" :y2="y(32)" class="th-as" />
      <line :x1="L" :y1="y(20)" :x2="B - 20" :y2="y(20)" class="th-doel" />
      <text :x="L - 10" :y="y(20) + 6" class="th-tekst" text-anchor="end">20</text>
      <text :x="L - 10" :y="y(12) + 6" class="th-tekst" text-anchor="end">12</text>
      <text :x="L - 10" :y="y(30) + 6" class="th-tekst" text-anchor="end">30</text>
      <text v-for="u in [0, 1, 2, 3, 4, 5]" :key="u" :x="x(u)" :y="H - 6" class="th-tekst" text-anchor="middle">{{ u }}</text>
      <text :x="x(2.5)" :y="H + 18" class="th-tekst" text-anchor="middle">tijd in uren</text>
      <text :x="L + 6" :y="y(32) + 4" class="th-tekst">graden</text>

      <path v-if="stap >= 1" :d="verwacht" class="th-verwacht" />
      <text v-if="stap >= 1 && stap < 3" :x="x(1.6)" :y="y(24) - 6" class="th-tekst-s">wat je verwachtte bij 30</text>
      <path v-if="stap >= 2" :d="pad20" class="th-lijn20" />
      <path v-if="stap >= 3" :d="pad30" class="th-lijn30" />
      <circle v-if="stap >= 4" :cx="x(2)" :cy="y(20)" r="9" class="th-punt" />
    </svg>
    <div class="th-legenda">
      <p v-if="stap >= 2" class="th-rij"><span class="th-sw th-sw20" /> instelling 20</p>
      <p v-if="stap >= 3" class="th-rij"><span class="th-sw th-sw30" /> instelling 30</p>
      <p v-if="stap >= 4" class="th-uit">Na 2 uur is de kamer bij allebei 20 graden: <b>even snel</b>. Bij 30 gaat de ketel door: na 4,5 uur is het {{ eindT }} graden.</p>
      <p v-else class="th-uit">Kamer: 12 graden. Je wilt 20.</p>
    </div>
  </div>
</template>

<style>
.th { display: grid; grid-template-columns: 640px 1fr; gap: var(--s-gap); align-items: start; margin-top: 0; }
.th-svg { width: 640px; height: 324px; }
.th-as { stroke: var(--c-forest); stroke-width: 3; }
.th-doel { stroke: var(--c-sage); stroke-width: 2; stroke-dasharray: 6 6; }
.th-tekst { font-size: 17px; fill: var(--c-moss); font-family: var(--f-sans); }
.th-tekst-s { font-size: 16px; fill: var(--c-ink); font-family: var(--f-sans); }
.th-verwacht { fill: none; stroke: var(--c-sunflower); stroke-width: 4; stroke-dasharray: 8 7; }
.th-lijn20 { fill: none; stroke: var(--c-forest); stroke-width: 9; stroke-linecap: round; stroke-linejoin: round; }
.th-lijn30 { fill: none; stroke: var(--c-sunflower); stroke-width: 4; stroke-linecap: round; }
.th-punt { fill: none; stroke: var(--c-ink); stroke-width: 3; }
.th-rij { display: flex; align-items: center; gap: 10px; font-size: 22px; margin: 0 0 8px; }
.th-sw { display: inline-block; width: 28px; height: 8px; border-radius: 4px; }
.th-sw20 { background: var(--c-forest); }
.th-sw30 { background: var(--c-sunflower); }
.slidev-layout p.th-uit { font-size: 24px; margin: 14px 0 0; }
@container dia (max-width: 700px) {
  .th { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .th-svg { width: 100%; height: auto; }
  .th-tekst, .th-tekst-s { font-size: 24px; }
  .slidev-layout p.th-uit { font-size: 22px; }
}
</style>
