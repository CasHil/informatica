<script setup lang="ts">
/**
 * Ijken met twee punten. Horizontaal de ruwe waarde van de sensor, verticaal de
 * graden. Klik 1: ijkpunt in ijswater. Klik 2: ijkpunt in warm water. Klik 3: de
 * rechte lijn door beide punten. Klik 4: een nieuwe meting (ruw 236) naar de lijn
 * en dan naar de graden. Het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const P1 = { ruw: 140, graden: 0 }
const P2 = { ruw: 268, graden: 40 }
const NIEUW = 236
const { $clicks } = useSlideContext()
const k = computed(() => $clicks.value ?? 0)

const B = 560
const H = 352
const L = 70
const O = 46
const RUW0 = 120
const RUW1 = 300
const G0 = 0
const G1 = 50
function x(r: number) { return L + ((r - RUW0) / (RUW1 - RUW0)) * (B - L - 20) }
function y(g: number) { return H - O - ((g - G0) / (G1 - G0)) * (H - O - 44) }
const nieuwGraden = computed(() => ((NIEUW - P1.ruw) * (P2.graden - P1.graden)) / (P2.ruw - P1.ruw))
const tx = [140, 268]
const ty = [0, 10, 20, 30, 40, 50]
</script>

<template>
  <div class="ij">
    <svg :viewBox="`0 0 ${B} ${H}`" class="ij-svg">
      <line :x1="L" :x2="B - 20" :y1="y(0)" :y2="y(0)" class="ij-as" />
      <line :x1="L" :x2="L" :y1="y(0)" :y2="y(50)" class="ij-as" />
      <g v-for="t in ty" :key="'y' + t">
        <line :x1="L - 6" :x2="L" :y1="y(t)" :y2="y(t)" class="ij-as" />
        <text :x="L - 12" :y="y(t) + 6" class="ij-tik ij-tik-y">{{ t }}</text>
      </g>
      <g v-for="t in tx" :key="'x' + t">
        <line :x1="x(t)" :x2="x(t)" :y1="y(0)" :y2="y(0) + 6" class="ij-as" />
        <text :x="x(t)" :y="y(0) + 28" class="ij-tik">{{ t }}</text>
      </g>
      <text :x="B - 20" :y="H - 2" class="ij-as-naam" style="text-anchor: end">ruwe waarde</text>
      <text x="8" y="14" class="ij-as-naam" style="text-anchor: start">graden</text>

      <line
        v-if="k >= 3"
        :x1="x(P1.ruw)" :y1="y(0)" :x2="x(292)" :y2="y(47.5)"
        class="ij-lijn"
      />
      <g v-if="k >= 4" class="ij-nieuw">
        <line :x1="x(NIEUW)" :x2="x(NIEUW)" :y1="y(0)" :y2="y(nieuwGraden)" />
        <line :x1="L" :x2="x(NIEUW)" :y1="y(nieuwGraden)" :y2="y(nieuwGraden)" />
        <circle :cx="x(NIEUW)" :cy="y(nieuwGraden)" r="9" />
        <text :x="x(NIEUW) + 8" :y="y(0) - 8" class="ij-tekst">{{ NIEUW }}</text>
        <text :x="L + 10" :y="y(nieuwGraden) - 10" class="ij-tekst">{{ nieuwGraden }} graden</text>
      </g>
      <g v-if="k >= 1">
        <circle :cx="x(P1.ruw)" :cy="y(P1.graden)" r="10" class="ij-punt" />
        <text :x="x(P1.ruw) + 56" :y="y(P1.graden) - 10" class="ij-tekst">ijswater, 0 graden</text>
      </g>
      <g v-if="k >= 2">
        <circle :cx="x(P2.ruw)" :cy="y(P2.graden)" r="10" class="ij-punt" />
        <text :x="x(P2.ruw) - 160" :y="y(P2.graden) - 16" class="ij-tekst">water, 40 graden</text>
      </g>
    </svg>
    <div class="ij-uitleg">
      <p v-if="k === 0">Je hebt een sensor. Hoe weet je welk getal bij welke temperatuur hoort?</p>
      <p v-else-if="k === 1">Ijkpunt 1: in ijswater geeft de sensor gemiddeld 140.</p>
      <p v-else-if="k === 2">Ijkpunt 2: in water van 40 graden geeft hij 268.</p>
      <p v-else-if="k === 3">Tussen de punten ligt een rechte lijn. Daarop lees je alles af.</p>
      <p v-else>De sensor geeft 236. Omhoog naar de lijn, dan opzij: <b>30 graden</b>.</p>
    </div>
  </div>
</template>

<style>
.ij { display: grid; grid-template-columns: 560px 1fr; gap: 28px; align-items: center; margin-top: 4px; }
.ij-svg { width: 100%; height: auto; display: block; }
.ij-as { stroke: var(--c-ink); stroke-width: 2; }
.ij-tik { font-size: 16px; text-anchor: middle; fill: var(--c-ink); }
.ij-tik-y { text-anchor: end; }
.ij-as-naam { font-size: 16px; text-anchor: middle; fill: var(--c-moss); font-weight: 700; }
.ij-punt { fill: var(--c-forest); }
.ij-lijn { stroke: var(--c-moss); stroke-width: 4; }
.ij-tekst { font-size: 18px; font-weight: 700; fill: var(--c-ink); }
.ij-nieuw line { stroke: var(--c-sunflower); stroke-width: 4; stroke-dasharray: 8 5; }
.ij-nieuw circle { fill: var(--c-sunflower); stroke: var(--c-forest); stroke-width: 2; }
.ij-uitleg p { font-size: var(--t-body); line-height: 1.3; margin: 0; }
@container dia (max-width: 700px) {
  .ij { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .ij-tik, .ij-as-naam { font-size: 21px; }
  .ij-tekst { font-size: 22px; }
}
</style>
