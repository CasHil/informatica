<script setup lang="ts">
/**
 * De meting als toestandsdiagram met twee toestanden: rust en bezig. Bij elke klik gebeurt er
 * één stap van het programma; het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 */
import { computed, inject, ref, type Ref, useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const pijlSmalId = `mt-pijl-s-${useId()}`
const pijlId = `mt-pijl-${useId()}`

const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const smal = computed(() => stageB.value < 700)
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min($clicks.value ?? 0, 4))
// klik 0: rust; klik 1: pijl rust naar bezig licht op; klik 2: bezig; klik 3: pijl bezig naar rust licht op; klik 4: rust, meting binnen
const toestand = computed(() => (klik.value === 2 || klik.value === 3 ? 'bezig' : 'rust'))
const stap = computed(() => ([
  'Toestand rust. Elke ronde kijkt het programma op de klok.',
  '2000 ms voorbij: start de meting en onthoud het moment.',
  'Toestand bezig. Het programma kijkt intussen verder naar lamp en knop.',
  '750 ms voorbij: de sensor is klaar.',
  'Lees de meting en ga terug naar rust.',
][klik.value]))
</script>

<template>
  <div class="mt">
    <svg v-if="smal" viewBox="0 0 435 280" class="mt-svg" role="img" aria-label="Toestandsdiagram van de meting">
      <defs>
        <marker :id="pijlSmalId" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" class="mt-kop" />
        </marker>
      </defs>
      <circle cx="62" cy="140" r="52" class="mt-toestand" :class="{ 'is-nu': toestand === 'rust' }" />
      <text x="62" y="150" text-anchor="middle" class="mt-naam">rust</text>
      <circle cx="373" cy="140" r="52" class="mt-toestand" :class="{ 'is-nu': toestand === 'bezig' }" />
      <text x="373" y="150" text-anchor="middle" class="mt-naam">bezig</text>
      <path d="M95,100 C150,45 285,45 340,100" class="mt-pijl" :class="{ 'is-nu': klik === 1 }" :marker-end="`url(#${pijlSmalId})`" />
      <text x="217" y="34" text-anchor="middle" class="mt-label" :class="{ 'is-nu': klik === 1 }">2000 ms sinds de vorige start</text>
      <path d="M340,180 C285,235 150,235 95,180" class="mt-pijl" :class="{ 'is-nu': klik === 3 || klik === 4 }" :marker-end="`url(#${pijlSmalId})`" />
      <text x="217" y="268" text-anchor="middle" class="mt-label" :class="{ 'is-nu': klik === 3 || klik === 4 }">750 ms sinds de start</text>
    </svg>
    <svg v-else viewBox="0 0 760 250" class="mt-svg" role="img" aria-label="Toestandsdiagram van de meting">
      <defs>
        <marker :id="pijlId" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" class="mt-kop" />
        </marker>
      </defs>
      <circle cx="140" cy="125" r="70" class="mt-toestand" :class="{ 'is-nu': toestand === 'rust' }" />
      <text x="140" y="133" text-anchor="middle" class="mt-naam">rust</text>
      <circle cx="620" cy="125" r="70" class="mt-toestand" :class="{ 'is-nu': toestand === 'bezig' }" />
      <text x="620" y="133" text-anchor="middle" class="mt-naam">bezig</text>
      <path d="M205,95 C330,30 430,30 555,95" class="mt-pijl" :class="{ 'is-nu': klik === 1 }" :marker-end="`url(#${pijlId})`" />
      <text x="380" y="40" text-anchor="middle" class="mt-label" :class="{ 'is-nu': klik === 1 }">2000 ms sinds de vorige start</text>
      <path d="M555,155 C430,220 330,220 205,155" class="mt-pijl" :class="{ 'is-nu': klik === 3 || klik === 4 }" :marker-end="`url(#${pijlId})`" />
      <text x="380" y="232" text-anchor="middle" class="mt-label" :class="{ 'is-nu': klik === 3 || klik === 4 }">750 ms sinds de start</text>
    </svg>
    <p class="mt-zin">{{ stap }}</p>
  </div>
</template>

<style>
.mt-svg { width: 760px; }
.mt-toestand { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 3; }
.mt-toestand.is-nu { fill: var(--c-sunflower); }
.mt-naam { font-size: 34px; font-weight: 700; fill: var(--c-forest); font-family: var(--f-sans); }
.mt-pijl { fill: none; stroke: var(--c-sage); stroke-width: 3; }
.mt-pijl.is-nu { stroke: var(--c-forest); stroke-width: 4; }
.mt-kop { fill: var(--c-forest); }
.mt-label { font-size: 20px; fill: var(--c-moss); font-family: var(--f-sans); }
.mt-label.is-nu { fill: var(--c-forest); font-weight: 700; }
.mt-zin { font-size: 24px; margin-top: 4px; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .mt-svg { width: 100%; }
  .mt-naam { font-size: 26px; }
  .mt-label { font-size: 18px; }
}
</style>
