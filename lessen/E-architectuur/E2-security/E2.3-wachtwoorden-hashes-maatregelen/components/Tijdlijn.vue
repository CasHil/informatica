<script setup lang="ts">
/**
 * Een virus op een schoolcomputer als tijdlijn, met de vier soorten maatregelen op hun eigen moment:
 * preventie (vooraf), detectie (opmerken), repressie (stoppen en beperken) en correctie (herstellen).
 * Een rode lijn toont de schade die oploopt, stil blijft staan en weer verdwijnt.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Tijdlijn />            zet `clicks: 4` op de slide
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 4
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => breedte.value <= 700)
const X = computed(() => (smal.value
  ? { prev: 40, inc: 110, det: 170, rep: 270, cor: 350, eind: 420 }
  : { prev: 100, inc: 215, det: 330, rep: 560, cor: 770, eind: 860 }))
const BR = computed(() => (smal.value ? 436 : 880))
const BASIS = 150
const HOOG = 90
const y = (n: number) => BASIS - (n / 100) * HOOG

interface Maat { naam: string; moment: string; voorbeeld: string; doel: string; x: number; klasse: string; vanaf: number }
const MATEN = computed<Maat[]>(() => [
  { naam: 'Preventie', moment: 'vooraf', voorbeeld: 'Updates installeren en geen onbekende usb-sticks gebruiken.', doel: 'Voorkomen dat het gebeurt.', x: X.value.prev, klasse: 'is-prev', vanaf: 1 },
  { naam: 'Detectie', moment: 'bij het opmerken', voorbeeld: 'De virusscanner geeft alarm.', doel: 'Merken dat het gebeurt.', x: X.value.det, klasse: 'is-det', vanaf: 2 },
  { naam: 'Repressie', moment: 'bij het stoppen', voorbeeld: 'De computer van het netwerk halen.', doel: 'De schade stoppen en beperken.', x: X.value.rep, klasse: 'is-rep', vanaf: 3 },
  { naam: 'Correctie', moment: 'achteraf', voorbeeld: 'Een back-up terugzetten.', doel: 'De schade herstellen.', x: X.value.cor, klasse: 'is-cor', vanaf: 4 },
])

const TEKSTEN = [
  'Deze tijdlijn volgt een virus op een schoolcomputer. Het komt binnen via een onbekende usb-stick. Een maatregel kan op vier momenten werken.',
  'Preventie werkt vooraf: updates installeren en geen onbekende usb-sticks gebruiken. Het doel is voorkomen dat het gebeurt.',
  'Het virus is binnen en de schade loopt op. Detectie merkt het op: de virusscanner geeft alarm. Het alarm zelf repareert niets.',
  'Repressie stopt het virus en beperkt de schade: haal de computer van het netwerk. De schade loopt niet verder op, maar is er nog.',
  'Correctie herstelt de schade: zet een back-up terug. Pas dan is de schade weg. Samen vormen de vier soorten één keten.',
]
const tekst = computed(() => TEKSTEN[stap.value])

const sporen = computed(() => [
  { van: 2, punten: `${X.value.inc},${y(0)} ${X.value.det},${y(45)} ${X.value.rep},${y(80)}` },
  { van: 3, punten: `${X.value.rep},${y(80)} ${X.value.cor},${y(80)}` },
  { van: 4, punten: `${X.value.cor},${y(80)} ${X.value.eind},${y(0)}` },
])
const kaartX = (m: Maat) => Math.max(0, Math.min(880 - 205, m.x - 102))
</script>

<template>
  <div class="tl">
    <div class="tl-veld">
      <svg class="tl-svg" :viewBox="`0 0 ${BR} 200`" :width="smal ? undefined : 880" :height="smal ? undefined : 200" aria-hidden="true">
        <line :x1="0" :y1="BASIS" :x2="BR" :y2="BASIS" class="tl-as" />
        <text x="4" y="20" class="tl-label">schade</text>
        <text :x="BR - 4" y="170" text-anchor="end" class="tl-label">tijd</text>
        <polyline v-for="s in sporen" :key="s.van" :points="s.punten" class="tl-schade" :class="{ 'is-aan': stap >= s.van }" />
        <line :x1="X.inc" :y1="BASIS - 100" :x2="X.inc" :y2="BASIS + 14" class="tl-inc" />
        <text :x="X.inc + 6" :y="BASIS - 90" class="tl-inctekst">virus komt binnen</text>
        <g v-for="m in MATEN" :key="m.naam" :class="['tl-punt', m.klasse, { 'is-aan': stap >= m.vanaf, 'is-nu': stap === m.vanaf }]">
          <circle :cx="m.x" :cy="BASIS" r="9" />
        </g>
      </svg>
      <div
        v-for="m in MATEN" :key="m.naam"
        class="tl-kaart" :class="[m.klasse, { 'is-aan': stap >= m.vanaf, 'is-nu': stap === m.vanaf }]"
        :style="{ left: `${kaartX(m)}px` }"
      >
        <b>{{ m.naam }}</b><i>{{ m.moment }}</i>
        <span>{{ m.voorbeeld }}</span>
        <em>{{ m.doel }}</em>
      </div>
    </div>
    <p class="tl-tekst">{{ tekst }}</p>
  </div>
</template>

<style>
.tl { width: 880px; margin-top: 2px; }
.tl-veld { position: relative; height: 304px; }
.tl-svg { position: absolute; left: 0; top: 0; overflow: visible; }
.tl-as { stroke: color-mix(in srgb, var(--c-ink) 50%, transparent); stroke-width: 3; }
.tl-label { font-size: 15px; fill: var(--c-muted); }
.tl-schade { fill: none; stroke: #d62828; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; opacity: 0; transition: opacity 500ms ease; }
.tl-schade.is-aan { opacity: 1; }
.tl-inc { stroke: #d62828; stroke-width: 3; stroke-dasharray: 6 5; }
.tl-inctekst { font-size: 15px; font-weight: 700; fill: #a4262c; }
.tl-punt circle { fill: color-mix(in srgb, var(--c-ink) 15%, transparent); transition: fill 400ms ease; }
.tl-punt.is-prev.is-aan circle { fill: var(--c-sunflower); }
.tl-punt.is-det.is-aan circle { fill: var(--c-sage); }
.tl-punt.is-rep.is-aan circle { fill: var(--c-moss); }
.tl-punt.is-cor.is-aan circle { fill: var(--c-ink); }
.tl-punt.is-nu circle { stroke: #d62828; stroke-width: 3; }
.tl-kaart { position: absolute; top: 176px; width: 205px; box-sizing: border-box; border-radius: var(--r-sm); padding: 7px 10px; display: flex; flex-direction: column; line-height: 1.2; opacity: 0; transition: opacity 400ms ease, box-shadow 300ms ease; }
.tl-kaart.is-aan { opacity: 1; }
.tl-kaart.is-nu { box-shadow: 0 0 0 3px #fffdf6, 0 0 0 6px #d62828; }
.tl-kaart.is-prev { background: var(--c-sunflower); color: var(--c-ink); }
.tl-kaart.is-det { background: var(--c-sage); color: var(--c-ink); }
.tl-kaart.is-rep { background: var(--c-moss); color: var(--c-cream); }
.tl-kaart.is-cor { background: var(--c-ink); color: var(--c-cream); }
.tl-kaart b { font-size: 19px; font-weight: 800; }
.tl-kaart i { font-size: 14px; font-style: normal; margin-bottom: 3px; }
.tl-kaart span { font-size: 15px; }
.tl-kaart em { font-size: 14px; font-style: normal; font-weight: 700; margin-top: 3px; }
.slidev-layout p.tl-tekst { margin: 6px 0 0; font-size: 20px; line-height: 1.4; min-height: 3.6em; }
@media (prefers-reduced-motion: reduce) { .tl-schade, .tl-kaart, .tl-punt circle { transition: none; } }
@container dia (max-width: 700px) {
  .tl { width: 100%; }
  .tl-veld { height: auto; }
  .tl-svg { position: static; width: 100%; height: auto; display: block; }
  .tl-label, .tl-inctekst { font-size: 16px; }
  .tl-kaart { position: static; width: 100%; margin-top: 8px; left: auto !important; }
  .tl-kaart b { font-size: 20px; }
  .tl-kaart i, .tl-kaart span, .tl-kaart em { font-size: 16px; }
}
</style>
