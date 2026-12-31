<script setup lang="ts">
/**
 * De slagboom op een tijdlijn. Twee auto's komen aan; het programma kijkt elke `ronde`
 * milliseconden of er een auto staat en zet de boom open of dicht.
 * Klik 0: de aankomsten en de deadline, nog geen programma (de klas voorspelt).
 * Klik 1: ronde 3000 ms. Klik 2: ronde 1000 ms. Klik 3: ronde 250 ms.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Tijdlijn />        zet `clicks: 3` op de slide
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { simuleer } from '../../../../../addon/gedeeld/slagboomSim'

const { $clicks } = useSlideContext()
const rondes = [3000, 3000, 1000, 250]
const stap = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), 3))
const ronde = computed(() => rondes[stap.value])
const toon = computed(() => stap.value >= 1)

const AANKOMST = [1300, 9500]
const EINDE = 18000
const DEADLINE = 3500
const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const x0 = 70
const breedte = computed(() => (stageB.value < 700 ? Math.max(260, stageB.value - 40 - x0 - 10) : 840))
const px = (ms: number) => x0 + (ms / EINDE) * breedte.value
const uitslag = computed(() => simuleer(ronde.value, AANKOMST, EINDE))
const hoekLijn = computed(() =>
  uitslag.value.hoek.map(([t, h]) => `${px(t).toFixed(1)},${(176 - h * 0.55).toFixed(1)}`).join(' '))
const autos = computed(() => uitslag.value.autos.map(a => {
  const wacht = (a.weg ?? 0) - a.aankomst
  return { ...a, wacht, laat: wacht > DEADLINE }
}))
const sec = (ms: number) => `${(ms / 1000).toFixed(1).replace('.', ',')} s`
const zeg = computed(() => {
  if (stap.value === 0) return 'Een auto mag hoogstens 3,5 s wachten, de boom opent in 2 s. Haalt elke auto dat bij sleep(3000)?'
  const laat = autos.value.filter(a => a.laat).length
  if (laat === 0) return `Elke ${ronde.value} ms een blik: alle auto's halen de deadline.`
  return `Elke ${ronde.value} ms een blik: ${laat === 2 ? 'beide auto\'s zijn' : 'een auto is'} te laat.`
})
</script>

<template>
  <div class="tl">
    <div class="tl-code">kijk, zet de boom open of dicht, dan: sleep(<b>{{ toon ? ronde : '?' }}</b>)</div>
    <svg :viewBox="`0 0 ${x0 + breedte + 10} 292`" class="tl-svg">
      <text x="0" y="34" class="tl-lab">kijkt</text>
      <text x="0" y="132" class="tl-lab">boom</text>
      <text x="0" y="238" class="tl-lab">auto's</text>
      <line :x1="x0" :x2="x0 + breedte" y1="52" y2="52" class="tl-as" />
      <line :x1="x0" :x2="x0 + breedte" y1="176" y2="176" class="tl-as" />
      <line :x1="x0" :x2="x0 + breedte" y1="270" y2="270" class="tl-as" />
      <template v-for="s in [0, 5, 10, 15]" :key="s">
        <text :x="px(s * 1000)" y="288" class="tl-sec" text-anchor="middle">{{ s }} s</text>
      </template>
      <g v-if="toon">
        <line
          v-for="t in uitslag.kijkt" :key="t" :x1="px(t)" :x2="px(t)" y1="20" y2="52" class="tl-kijk"
        />
        <polyline :points="hoekLijn" class="tl-hoek" />
      </g>
      <g v-for="(a, i) in autos" :key="i">
        <line :x1="px(a.aankomst)" :x2="px(a.aankomst)" y1="196" y2="270" class="tl-aankomst" />
        <text :x="px(a.aankomst) - 6" y="212" class="tl-lab" text-anchor="end">komt</text>
        <rect
          :x="px(a.aankomst + DEADLINE) - 3" y="196" width="6" height="30" class="tl-deadline"
        />
        <g v-if="toon && a.weg !== null">
          <rect
            :x="px(a.aankomst)" y="232" :width="px(a.weg) - px(a.aankomst)" height="26"
            class="tl-wacht" :class="{ 'is-laat': a.laat }"
          />
          <rect
            v-if="a.klaar !== null" :x="px(a.weg)" y="232" :width="px(a.klaar) - px(a.weg)" height="26"
            class="tl-rij"
          />
          <text :x="px(a.aankomst) + 4" y="251" class="tl-wachttekst">{{ sec(a.wacht) }}</text>
        </g>
      </g>
    </svg>
    <p class="tl-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.tl-code {
  font-family: var(--f-mono);
  font-size: 17px;
  line-height: 1.4;
  background: var(--c-track);
  border-radius: var(--r-sm);
  padding: 8px 14px;
  margin: 0 0 8px;
  white-space: nowrap;
}
.tl-code b { background: var(--c-sunflower); border-radius: 4px; padding: 0 0.25em; }
.tl-svg { width: 100%; display: block; }
.tl-lab { font-size: 15px; font-weight: 700; fill: var(--c-moss); }
.tl-sec { font-size: 14px; fill: var(--c-moss); }
.tl-as { stroke: var(--c-sage); stroke-width: 2; }
.tl-kijk { stroke: var(--c-forest); stroke-width: 2; }
.tl-hoek { fill: none; stroke: var(--c-forest); stroke-width: 3; }
.tl-aankomst { stroke: var(--c-moss); stroke-width: 2; stroke-dasharray: 5 4; }
.tl-deadline { fill: var(--c-sunflower); }
.tl-wacht { fill: var(--c-sage); }
.tl-wacht.is-laat { fill: var(--c-sunflower); }
.tl-rij { fill: var(--c-forest); }
.tl-wachttekst { font-size: 15px; font-weight: 700; fill: var(--c-ink); }
.slidev-layout p.tl-zeg { font-size: 21px; margin: 6px 0 0; max-width: none; min-height: 1.4em; }
@container dia (max-width: 700px) {
  .tl-code { white-space: normal; font-size: 16px; }
  .tl-lab, .tl-sec, .tl-wachttekst { font-size: 16px; }
  .slidev-layout p.tl-zeg { font-size: 20px; }
}
</style>
