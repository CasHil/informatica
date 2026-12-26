<script setup lang="ts">
/**
 * Het model van één proces op één blad: links het toestandsdiagram, rechts de regelkring.
 * Het voorbeeld is een koelkastdeur die een alarm geeft als hij te lang openstaat.
 * Klik 1: de toestanden. Klik 2: de overgangen met hun voorwaarden. Klik 3: de regelkring.
 * Klik 4: de verstoring en de deadline. Het beeld hangt alleen af van het kliknummer.
 *
 *   <Modelblad />        zet `clicks: 4` op de slide
 */
import { computed, inject, ref, type Ref, useId } from 'vue'
import { useStap } from '../../../../../addon/gedeeld/stap'

const puntId = `pk-${useId()}`

const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const smal = computed(() => stageB.value < 700)
const stap = useStap({ at: 1 }, 4)
const zeg = computed(() => [
  'Een koelkastdeur. De sensor ziet of hij open is. Staat hij 60 s open, dan klinkt binnen 1 s het alarm.',
  'Eerst de toestanden: waar kan het systeem zijn? Dicht, open, alarm.',
  'Dan de overgangen. Op elke pijl staat een voorwaarde die de sensor kan zien.',
  'De regelkring: sensor, regelaar, actuator, proces. De regelaar is jouw programma.',
  'Een verstoring komt van buiten. De deadline hoort bij de overgang: alarm binnen 1 s.',
][stap.value])
</script>

<template>
  <div class="mb">
    <svg :viewBox="smal ? '0 0 435 570' : '0 0 880 260'" class="mb-svg">
      <!-- toestandsdiagram -->
      <g :transform="smal ? 'translate(17 0)' : undefined">
      <g v-if="stap >= 1">
        <circle cx="70" cy="90" r="46" class="mb-toe" />
        <text x="70" y="96" class="mb-t" text-anchor="middle">dicht</text>
        <circle cx="330" cy="90" r="46" class="mb-toe" />
        <text x="330" y="96" class="mb-t" text-anchor="middle">open</text>
        <circle cx="200" cy="208" r="42" class="mb-toe is-alarm" />
        <text x="200" y="214" class="mb-t" text-anchor="middle">alarm</text>
      </g>
      <g v-if="stap >= 2">
        <path d="M118 74 L280 74" class="mb-pijl" :marker-end="`url(#${puntId})`" />
        <path d="M282 106 L120 106" class="mb-pijl" :marker-end="`url(#${puntId})`" />
        <path d="M304 128 L228 176" class="mb-pijl" :marker-end="`url(#${puntId})`" />
        <path d="M170 178 L96 130" class="mb-pijl" :marker-end="`url(#${puntId})`" />
        <text x="200" y="64" class="mb-v" text-anchor="middle">deur gaat open</text>
        <text x="200" y="130" class="mb-v" text-anchor="middle">deur gaat dicht</text>
        <text x="304" y="180" class="mb-v">60 s open</text>
        <text x="14" y="176" class="mb-v">deur gaat dicht</text>
      </g>
      </g>
      <!-- regelkring -->
      <g :transform="smal ? 'translate(-440 280)' : undefined">
      <g v-if="stap >= 3">
        <rect x="490" y="30" width="130" height="50" class="mb-doos" />
        <text x="555" y="61" class="mb-t" text-anchor="middle">sensor</text>
        <rect x="690" y="30" width="180" height="50" class="mb-doos is-regelaar" />
        <text x="780" y="61" class="mb-t" text-anchor="middle">programma</text>
        <rect x="690" y="150" width="180" height="50" class="mb-doos" />
        <text x="780" y="181" class="mb-t" text-anchor="middle">actuator: zoemer</text>
        <rect x="490" y="150" width="130" height="50" class="mb-doos" />
        <text x="555" y="181" class="mb-t" text-anchor="middle">proces: deur</text>
        <path d="M622 55 L688 55" class="mb-pijl" :marker-end="`url(#${puntId})`" />
        <path d="M780 82 L780 148" class="mb-pijl" :marker-end="`url(#${puntId})`" />
        <path d="M690 175 L622 175" class="mb-pijl" :marker-end="`url(#${puntId})`" />
        <path d="M555 148 L555 82" class="mb-pijl" :marker-end="`url(#${puntId})`" />
      </g>
      <g v-if="stap >= 4">
        <text x="440" :y="smal ? 272 : 246" class="mb-v">verstoring: de deur blijft open</text>
        <path :d="smal ? 'M530 252 L545 204' : 'M530 226 L545 204'" class="mb-pijl is-geel" :marker-end="`url(#${puntId})`" />
        <rect x="690" y="216" width="180" height="30" class="mb-deadline" />
        <text x="780" y="237" class="mb-v" text-anchor="middle" style="fill: var(--c-ink)">alarm binnen 1 s</text>
      </g>
      </g>
      <defs>
        <marker :id="puntId" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" class="mb-kop" />
        </marker>
      </defs>
    </svg>
    <p class="mb-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.mb-svg { width: 100%; display: block; margin-top: 4px; }
.mb-toe { fill: var(--c-sage); }
.mb-toe.is-alarm { fill: var(--c-sunflower); }
.mb-doos { fill: var(--c-sage); }
.mb-doos.is-regelaar { fill: var(--c-forest); }
.mb-doos.is-regelaar + text { fill: var(--c-cream); }
.mb-t { font-size: 20px; font-weight: 700; fill: var(--c-ink); }
.mb-v { font-size: 17px; font-weight: 700; fill: var(--c-moss); }
.mb-pijl { fill: none; stroke: var(--c-forest); stroke-width: 3; }
.mb-pijl.is-geel { stroke: var(--c-moss); stroke-dasharray: 6 5; }
.mb-kop { fill: var(--c-forest); }
.mb-deadline { fill: var(--c-sunflower); }
.slidev-layout p.mb-zeg { font-size: 21px; margin: 6px 0 0; max-width: none; min-height: 2.6em; }
@container dia (max-width: 700px) {
  .slidev-layout p.mb-zeg { font-size: 20px; }
}
</style>
