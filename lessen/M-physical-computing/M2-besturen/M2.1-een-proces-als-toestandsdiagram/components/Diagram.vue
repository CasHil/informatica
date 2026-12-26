<script setup lang="ts">
/**
 * Het toestandsdiagram van het voetgangerslicht, in vijf klikken:
 * 1 de vier toestanden, 2 wat het systeem in elke toestand doet (de acties),
 * 3 de pijlen met hun gebeurtenis, 4 het beginpijltje, 5 wat er niet staat (de knop doet dan niets).
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks: 5` op de slide.
 */
import { computed, inject, ref, type Ref, useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const pijlSmalId = `dg-pijl-s-${useId()}`
const pijlId = `dg-pijl-${useId()}`

const { $clicks } = useSlideContext()
const k = computed(() => $clicks.value ?? 0)

const T = [
  { naam: 'groen', actie: 'auto groen', x: 120, y: 90 },
  { naam: 'oranje', actie: 'auto oranje', x: 390, y: 90 },
  { naam: 'oversteken', actie: 'voetganger groen', x: 670, y: 90 },
  { naam: 'herstel', actie: 'auto groen', x: 390, y: 250 },
]
const R = 74
const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const smal = computed(() => stageB.value < 700)
// Narrow: a 2 by 2 cycle, same order (groen, oranje, oversteken, herstel).
const TS = [
  { x: 90, y: 105 }, { x: 345, y: 105 }, { x: 345, y: 295 }, { x: 90, y: 295 },
]
const RS = 72
</script>

<template>
  <div class="dg">
    <svg v-if="smal" viewBox="0 0 435 390" class="dg-svg">
      <defs>
        <marker :id="pijlSmalId" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#1F1D52" />
        </marker>
      </defs>
      <g v-if="k >= 3" class="dg-pijlen">
        <line x1="165" y1="105" x2="268" y2="105" :marker-end="`url(#${pijlSmalId})`" />
        <text x="217" y="92" class="dg-etiket">knop</text>
        <line x1="345" y1="181" x2="345" y2="219" :marker-end="`url(#${pijlSmalId})`" />
        <text x="358" y="205" class="dg-etiket" style="text-anchor: start">na 2 s</text>
        <line x1="268" y1="295" x2="165" y2="295" :marker-end="`url(#${pijlSmalId})`" />
        <text x="217" y="282" class="dg-etiket">na 5 s</text>
        <line x1="90" y1="219" x2="90" y2="181" :marker-end="`url(#${pijlSmalId})`" />
        <text x="103" y="205" class="dg-etiket" style="text-anchor: start">na 4 s</text>
      </g>
      <g v-if="k >= 4" class="dg-pijlen">
        <line x1="14" y1="30" x2="40" y2="52" :marker-end="`url(#${pijlSmalId})`" />
        <text x="6" y="22" class="dg-etiket" style="text-anchor: start">begin</text>
      </g>
      <g v-for="(t, i) in T" :key="t.naam" class="dg-toestand">
        <circle :cx="TS[i].x" :cy="TS[i].y" :r="RS" />
        <text :x="TS[i].x" :y="TS[i].y - (k >= 2 ? 10 : -7)" class="dg-naam">{{ t.naam }}</text>
        <text v-if="k >= 2" :x="TS[i].x" :y="TS[i].y + 14" class="dg-actie">{{ t.actie.split(' ')[0] }}</text>
        <text v-if="k >= 2" :x="TS[i].x" :y="TS[i].y + 33" class="dg-actie">{{ t.actie.split(' ')[1] }}</text>
      </g>
    </svg>
    <svg v-else viewBox="0 0 800 330" class="dg-svg">
      <defs>
        <marker :id="pijlId" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#1F1D52" />
        </marker>
      </defs>
      <!-- pijlen -->
      <g v-if="k >= 3" class="dg-pijlen">
        <line x1="196" y1="90" x2="314" y2="90" :marker-end="`url(#${pijlId})`" />
        <text x="255" y="76" class="dg-etiket">knop</text>
        <line x1="466" y1="90" x2="594" y2="90" :marker-end="`url(#${pijlId})`" />
        <text x="530" y="76" class="dg-etiket">na 2 s</text>
        <path d="M 650 152 Q 600 240 466 250" :marker-end="`url(#${pijlId})`" />
        <text x="612" y="228" class="dg-etiket">na 5 s</text>
        <path d="M 314 250 Q 150 250 126 166" :marker-end="`url(#${pijlId})`" />
        <text x="210" y="284" class="dg-etiket">na 4 s</text>
      </g>
      <g v-if="k >= 4" class="dg-pijlen">
        <line x1="22" y1="34" x2="62" y2="58" :marker-end="`url(#${pijlId})`" />
        <text x="8" y="22" class="dg-etiket" style="text-anchor: start">begin</text>
      </g>
      <!-- toestanden -->
      <g v-for="t in T" :key="t.naam" class="dg-toestand">
        <circle :cx="t.x" :cy="t.y" :r="R" />
        <text :x="t.x" :y="t.y - (k >= 2 ? 10 : -7)" class="dg-naam">{{ t.naam }}</text>
        <text v-if="k >= 2" :x="t.x" :y="t.y + 14" class="dg-actie">{{ t.actie.split(' ')[0] }}</text>
        <text v-if="k >= 2" :x="t.x" :y="t.y + 33" class="dg-actie">{{ t.actie.split(' ')[1] }}</text>
      </g>
    </svg>
    <p v-if="k >= 5" class="dg-tekst">Geen pijl voor de knop? Dan doet de knop niets en het systeem blijft waar het is.</p>
  </div>
</template>

<style>
.dg { margin-top: 0; }
.dg-svg { width: 100%; height: auto; display: block; }
.dg-toestand circle { fill: var(--c-sage); stroke: var(--c-forest); stroke-width: 3; }
.dg-naam { text-anchor: middle; font-size: 22px; font-weight: 700; fill: var(--c-ink); }
.dg-actie { text-anchor: middle; font-size: 17px; fill: var(--c-moss); font-weight: 700; }
.dg-pijlen line, .dg-pijlen path { stroke: var(--c-ink); stroke-width: 3; fill: none; }
.dg-etiket { text-anchor: middle; font-size: 20px; font-weight: 700; fill: var(--c-ink); }
.dg-tekst { margin: 4px 0 0; font-size: var(--t-body); }
@container dia (max-width: 700px) {
  .dg-naam { font-size: 22px; }
  .dg-actie { font-size: 18px; }
  .dg-etiket { font-size: 20px; }
}
</style>
