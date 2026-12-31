<script setup lang="ts">
/**
 * De regelkring van een kamer met verwarming, in vijf klikken:
 * 1 de kamer (het proces), 2 de sensor die meet, 3 de regelaar die beslist (met het doel),
 * 4 de actuator die bijstuurt, 5 de terugkoppeling: wat de kring doet verandert wat de sensor meet.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks: 5` op de slide.
 */
import { computed, inject, ref, type Ref, useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const pijlSmalId = `kr-pijl-s-${useId()}`
const pijlId = `kr-pijl-${useId()}`

const { $clicks } = useSlideContext()
const k = computed(() => $clicks.value ?? 0)
const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const smal = computed(() => stageB.value < 700)
</script>

<template>
  <div class="kr">
    <svg v-if="smal" viewBox="0 0 435 450" class="kr-svg">
      <defs>
        <marker :id="pijlSmalId" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--c-ink)" />
        </marker>
      </defs>
      <g class="kr-pijl-lijn">
        <line v-if="k >= 3" x1="105" y1="98" x2="105" y2="128" :marker-end="`url(#${pijlSmalId})`" />
        <line v-if="k >= 4" x1="202" y1="172" x2="233" y2="172" :marker-end="`url(#${pijlSmalId})`" />
        <line v-if="k >= 4" x1="330" y1="216" x2="330" y2="266" :marker-end="`url(#${pijlSmalId})`" />
        <line v-if="k >= 2" x1="233" y1="310" x2="202" y2="310" :marker-end="`url(#${pijlSmalId})`" />
        <line v-if="k >= 3" x1="105" y1="266" x2="105" y2="216" :marker-end="`url(#${pijlSmalId})`" />
      </g>
      <g v-if="k >= 3" class="kr-doel">
        <rect x="10" y="10" width="190" height="88" rx="8" />
        <text x="105" y="48" class="kr-naam">doel: 20</text>
        <text x="105" y="76" class="kr-sub">wat we willen</text>
      </g>
      <g v-if="k >= 3" class="kr-doos">
        <rect x="10" y="130" width="190" height="88" rx="8" />
        <text x="105" y="168" class="kr-naam">regelaar</text>
        <text x="105" y="196" class="kr-sub">beslissen</text>
      </g>
      <g v-if="k >= 4" class="kr-doos">
        <rect x="235" y="130" width="190" height="88" rx="8" />
        <text x="330" y="168" class="kr-naam">verwarming</text>
        <text x="330" y="196" class="kr-sub">actuator: bijsturen</text>
      </g>
      <g v-if="k >= 1" class="kr-doos kr-proces">
        <rect x="235" y="268" width="190" height="88" rx="8" />
        <text x="330" y="306" class="kr-naam">kamer</text>
        <text x="330" y="334" class="kr-sub">het proces</text>
      </g>
      <g v-if="k >= 2" class="kr-doos">
        <rect x="10" y="268" width="190" height="88" rx="8" />
        <text x="105" y="306" class="kr-naam">thermometer</text>
        <text x="105" y="334" class="kr-sub">sensor: meten</text>
      </g>
      <text v-if="k >= 5" x="217" y="390" class="kr-terug"><tspan x="217">De kring is rond: wat de</tspan><tspan x="217" dy="22">verwarming doet, meet de</tspan><tspan x="217" dy="22">sensor weer.</tspan></text>
    </svg>
    <svg v-else viewBox="0 0 800 330" class="kr-svg">
      <defs>
        <marker :id="pijlId" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--c-ink)" />
        </marker>
      </defs>
      <g class="kr-pijl-lijn">
        <line v-if="k >= 3" x1="232" y1="64" x2="302" y2="64" :marker-end="`url(#${pijlId})`" />
        <line v-if="k >= 4" x1="497" y1="64" x2="567" y2="64" :marker-end="`url(#${pijlId})`" />
        <line v-if="k >= 4" x1="660" y1="110" x2="660" y2="168" :marker-end="`url(#${pijlId})`" />
        <line v-if="k >= 2" x1="567" y1="226" x2="497" y2="226" :marker-end="`url(#${pijlId})`" />
        <line v-if="k >= 3" x1="400" y1="170" x2="400" y2="112" :marker-end="`url(#${pijlId})`" />
      </g>
      <g v-if="k >= 1" class="kr-doos kr-proces">
        <rect x="570" y="172" width="180" height="108" rx="8" />
        <text x="660" y="214" class="kr-naam">kamer</text>
        <text x="660" y="242" class="kr-sub">het proces</text>
      </g>
      <g v-if="k >= 2" class="kr-doos">
        <rect x="305" y="172" width="190" height="108" rx="8" />
        <text x="400" y="214" class="kr-naam">thermometer</text>
        <text x="400" y="242" class="kr-sub">sensor: meten</text>
      </g>
      <g v-if="k >= 3" class="kr-doel">
        <rect x="50" y="20" width="180" height="88" rx="8" />
        <text x="140" y="58" class="kr-naam">doel: 20</text>
        <text x="140" y="86" class="kr-sub">wat we willen</text>
      </g>
      <g v-if="k >= 3" class="kr-doos">
        <rect x="305" y="20" width="190" height="88" rx="8" />
        <text x="400" y="58" class="kr-naam">regelaar</text>
        <text x="400" y="86" class="kr-sub">beslissen</text>
      </g>
      <g v-if="k >= 4" class="kr-doos">
        <rect x="572" y="20" width="180" height="88" rx="8" />
        <text x="662" y="58" class="kr-naam">verwarming</text>
        <text x="662" y="86" class="kr-sub">actuator: bijsturen</text>
      </g>
      <text v-if="k >= 5" x="400" y="318" class="kr-terug">De kring is rond: wat de verwarming doet, meet de sensor weer.</text>
    </svg>
  </div>
</template>

<style>
.kr { margin-top: 0; }
.kr-svg { width: 100%; height: auto; display: block; }
.kr-doos rect { fill: var(--c-sage); stroke: var(--c-forest); stroke-width: 3; }
.kr-proces rect { fill: var(--c-forest); }
.kr-proces .kr-naam, .kr-proces .kr-sub { fill: var(--c-cream); }
.kr-doel rect { fill: var(--c-sunflower); stroke: var(--c-forest); stroke-width: 3; }
.kr-naam { text-anchor: middle; font-size: 22px; font-weight: 700; fill: var(--c-ink); }
.kr-sub { text-anchor: middle; font-size: 17px; fill: var(--c-forest); font-weight: 700; }
.kr-doel .kr-sub { fill: var(--c-ink); }
.kr-pijl-lijn line, .kr-pijl-lijn path { stroke: var(--c-ink); stroke-width: 3; fill: none; }
.kr-terug { text-anchor: middle; font-size: 18px; font-weight: 700; fill: var(--c-ink); }
</style>
