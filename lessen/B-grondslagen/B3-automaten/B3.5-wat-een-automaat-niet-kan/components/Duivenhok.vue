<script setup lang="ts">
/**
 * Waarom een eindige automaat a^n b^n niet kan: k toestanden, maar k + 1 voorvoegsels
 * (a^0, a^1, ..., a^k). Elke klik laat zien in welke toestand een voorvoegsel eindigt.
 * Bij het laatste voorvoegsel eindigen er twee in dezelfde toestand. De laatste klik
 * zet er een b-staart achter: dezelfde toestand geeft hetzelfde antwoord, en dat klopt
 * niet voor beide woorden. Het beeld hangt alleen af van het kliknummer.
 *
 *   <Duivenhok :k="3" :toewijzing="[0, 1, 2, 1]" />
 *
 * `toewijzing[i]` is de toestand (vanaf 0) waarin a^i eindigt; lengte k + 1, en minstens
 * twee gelijke getallen. Zet `clicks:` op k + 2.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  k?: number
  toewijzing?: number[]
  at?: number
}>(), { k: 3, toewijzing: () => [0, 1, 2, 1], at: 1 })

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.k + 2))
const geplaatst = computed(() => Math.min(stap.value, props.k + 1))
const onthul = computed(() => stap.value >= props.k + 2)

/** Eerste paar i < j met dezelfde toestand, binnen wat al geplaatst is. */
const paar = computed(() => {
  for (let j = 0; j < geplaatst.value; j++) {
    for (let i = 0; i < j; i++) {
      if (props.toewijzing[i] === props.toewijzing[j]) return [i, j] as [number, number]
    }
  }
  return null
})

// Smal scherm: de tekening is zo breed als het scherm (schaal 1), met smallere chips en ring dichterbij (op 960 breed: de oude maten).
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => stageBreedte.value < 700)
const W = computed(() => (smal.value ? stageBreedte.value - 40 : 848))
const chipX = computed(() => (smal.value ? 0 : 40))
const chipB = computed(() => (smal.value ? 130 : 186))
const ringX = computed(() => (smal.value ? 215 : 580))
const ringR = computed(() => (smal.value ? 28 : 32))
const tekstX = computed(() => (smal.value ? 262 : 640))
const rijY = (i: number) => 40 + i * 64
const toestandY = (s: number) => 40 + s * (((props.k) * 64) / Math.max(props.k - 1, 1))
const naam = (i: number) => (i === 0 ? 'leeg woord' : 'a'.repeat(i))
const w1 = computed(() => (paar.value ? 'a'.repeat(paar.value[0]) + 'b'.repeat(paar.value[0]) : ''))
const w2 = computed(() => (paar.value ? 'a'.repeat(paar.value[1]) + 'b'.repeat(paar.value[0]) : ''))
const tekst = computed(() => {
  if (onthul.value) return 'Dezelfde toestand, dezelfde b\'s erachter: één antwoord voor allebei. Dat kan niet kloppen.'
  if (paar.value) return `${props.k + 1} voorvoegsels, ${props.k} toestanden: twee eindigen in dezelfde toestand.`
  if (geplaatst.value === 0) return `Een automaat met ${props.k} toestanden leest de voorvoegsels a, aa, aaa, ...`
  return `In welke toestand eindigt ${naam(geplaatst.value - 1)}?`
})
const hoog = computed(() => 40 + props.k * 64 + 50)
</script>

<template>
  <div class="dh">
    <svg :viewBox="`0 0 ${W} ${hoog}`" :width="W" class="dh-svg">
      <g v-for="(s, i) in k + 1" :key="`l${i}`">
        <line
          v-if="i < geplaatst"
          :x1="chipX + chipB" :y1="rijY(i)" :x2="ringX - ringR" :y2="toestandY(toewijzing[i])"
          class="dh-lijn"
          :class="{ 'is-paar': paar && (i === paar[0] || i === paar[1]) }"
        />
      </g>
      <g v-for="(s, i) in k + 1" :key="`c${i}`">
        <rect :x="chipX" :y="rijY(i) - 22" :width="chipB" height="44" rx="6" class="dh-chip"
          :class="{ 'is-aan': i < geplaatst, 'is-paar': paar && (i === paar[0] || i === paar[1]) }" />
        <text :x="chipX + chipB / 2" :y="rijY(i)" text-anchor="middle" dominant-baseline="central" class="dh-chiptekst">{{ naam(i) }}</text>
      </g>
      <g v-for="(s, t) in k" :key="`s${t}`">
        <circle :cx="ringX" :cy="toestandY(t)" :r="ringR"
          class="dh-ring"
          :class="{ 'is-paar': paar && toewijzing[paar[0]] === t }" />
        <text :x="ringX" :y="toestandY(t)" text-anchor="middle" dominant-baseline="central" class="dh-naam">q{{ t }}</text>
      </g>
      <g v-if="onthul && paar">
        <text :x="tekstX" :y="toestandY(toewijzing[paar[0]]) - 22" class="dh-woord">{{ w1 }}</text>
        <text :x="tekstX" :y="toestandY(toewijzing[paar[0]]) + 2" class="dh-klein">hoort erbij</text>
        <text :x="tekstX" :y="toestandY(toewijzing[paar[0]]) + 34" class="dh-woord">{{ w2 }}</text>
        <text :x="tekstX" :y="toestandY(toewijzing[paar[0]]) + 58" class="dh-klein">hoort er niet bij</text>
      </g>
    </svg>
    <p class="dh-tekst">{{ tekst }}</p>
  </div>
</template>

<style>
.dh-svg { display: block; max-width: 100%; height: auto; overflow: visible; }
.dh-chip { fill: var(--c-cream); stroke: var(--c-moss); stroke-width: 2.5; transition: fill 0.3s ease; }
.dh-chip.is-aan { fill: var(--c-sage); }
.dh-chip.is-paar { fill: var(--c-sunflower); }
.dh-chiptekst { font-family: var(--f-mono); font-size: 24px; font-weight: 700; fill: var(--c-ink); }
.dh-lijn { stroke: var(--c-moss); stroke-width: 3; opacity: 0.7; }
.dh-lijn.is-paar { stroke: var(--c-sunflower); stroke-width: 7; opacity: 1; }
.dh-ring { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 3; }
.dh-ring.is-paar { fill: var(--c-sunflower); }
.dh-naam { font-family: var(--f-sans); font-size: 22px; font-weight: 700; fill: var(--c-ink); }
.dh-woord { font-family: var(--f-mono); font-size: 26px; font-weight: 700; fill: var(--c-forest); }
.dh-klein { font-family: var(--f-sans); font-size: 20px; fill: var(--c-moss); }
.slidev-layout p.dh-tekst { font-size: 22px; margin: 6px 0 0; color: var(--c-forest); font-weight: 700; min-height: 1.4em; }
@container dia (max-width: 700px) {
  .dh-chiptekst, .dh-klein { font-size: 16px; }
  .dh-woord, .dh-naam { font-size: 20px; }
}
</style>
