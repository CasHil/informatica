<script setup lang="ts">
/**
 * Dezelfde sensor, drie manieren van meten. Elke rij is twaalf keer uitgevoerd:
 * een enkele meting, het gemiddelde van 4 metingen en het gemiddelde van 16.
 * Elke klik toont de volgende rij. De getallen zijn de eerste twaalf uitkomsten van
 * materiaal/meten.py (zelfde sensor, zelfde zaadje), dus het beeld hangt alleen van het kliknummer af.
 *
 * Zet `clicks: 3` op de slide.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const rijen = [
  { naam: '1 meting', tijd: '10 ms', w: [202, 203, 203, 203, 206, 200, 203, 203, 202, 204, 204, 210] },
  { naam: 'gemiddelde van 4', tijd: '40 ms', w: [204.5, 205.2, 204.5, 204.5, 202.2, 204.2, 201.5, 203.2, 203.2, 206.0, 204.2, 204.2] },
  { naam: 'gemiddelde van 16', tijd: '160 ms', w: [203.9, 202.3, 203.6, 203.6, 203.8, 203.5, 204.5, 203.6, 203.4, 203.8, 204.7, 204.0] },
]
const ECHT = 204
const VAN = 199
const TOT = 211

const { $clicks } = useSlideContext()
const klikken = computed(() => $clicks.value ?? 0)

const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const B = computed(() => (stageBreedte.value < 700 ? Math.max(300, stageBreedte.value - 40) : 700))
const L = 20
const R = computed(() => B.value - 20)
function x(w: number) {
  return L + ((w - VAN) / (TOT - VAN)) * (R.value - L)
}
function spreiding(w: number[]) {
  return Math.round((Math.max(...w) - Math.min(...w)) * 10) / 10
}
function komma(n: number) {
  return String(n).replace('.', ',')
}
const ticks = Array.from({ length: TOT - VAN + 1 }, (_, i) => VAN + i)
</script>

<template>
  <div class="md">
    <div v-for="(r, i) in rijen" :key="i" class="md-rij" :class="{ 'is-aan': klikken > i, 'is-nu': klikken === i + 1 }">
      <div class="md-naam">
        <b>{{ r.naam }}</b>
        <span>{{ r.tijd }}</span>
      </div>
      <svg :viewBox="`0 0 ${B} 70`" class="md-svg">
        <line :x1="L" :x2="R" y1="48" y2="48" class="md-as" />
        <line :x1="x(ECHT)" :x2="x(ECHT)" y1="4" y2="54" class="md-echt" />
        <circle v-for="(w, j) in r.w" :key="j" :cx="x(w)" cy="30" r="9" class="md-stip" />
      </svg>
      <div class="md-spreiding">spreiding <b>{{ komma(spreiding(r.w)) }}</b></div>
    </div>
    <svg :viewBox="`0 0 ${B} 30`" class="md-svg md-schaal">
      <g v-for="t in ticks" :key="t">
        <text :x="x(t)" y="22" class="md-tik">{{ t }}</text>
      </g>
    </svg>
  </div>
</template>

<style>
.md { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }
.md-rij {
  display: grid;
  grid-template-columns: 200px 1fr 130px;
  align-items: center;
  column-gap: 12px;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.md-rij.is-aan { opacity: 1; transform: none; }
.md-naam { display: flex; flex-direction: column; font-size: 22px; line-height: 1.15; }
.md-naam span { font-size: var(--t-caption); color: var(--c-moss); }
.md-svg { width: 100%; height: auto; display: block; }
.md-as { stroke: var(--c-ink); stroke-width: 2; }
.md-echt { stroke: var(--c-sunflower); stroke-width: 4; stroke-dasharray: 6 4; }
.md-stip { fill: var(--c-forest); fill-opacity: 0.55; stroke: var(--c-forest); stroke-width: 1.5; }
.md-rij.is-nu .md-stip { fill-opacity: 0.85; }
.md-spreiding { font-size: 22px; }
.md-spreiding b { font-size: 32px; font-variant-numeric: tabular-nums; }
.md-schaal { margin-left: 212px; width: calc(100% - 342px); }
.md-tik { font-size: 15px; text-anchor: middle; fill: var(--c-ink); }
@container dia (max-width: 700px) {
  .md-rij { grid-template-columns: 1fr auto; row-gap: 0; }
  .md-naam { grid-column: 1; grid-row: 1; }
  .md-spreiding { grid-column: 2; grid-row: 1; text-align: right; }
  .md-svg { grid-column: 1 / -1; grid-row: 2; }
  .md-schaal { margin-left: 0; width: 100%; }
  .md-tik { font-size: 16px; }
}
</style>
