<script setup lang="ts">
/**
 * De lus `while t < 1.0: t = t + 0.1` stap voor stap. Een tijdlijn van 0 tot 1,1:
 * per klik komt er een stap bij. De waarden komen uit dezelfde dubbele precisie
 * als in Python. Zet `clicks: 11` op de slide.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })

const waarden = computed(() => {
  const w = [0]
  let t = 0
  while (t < 1.0) {
    t = t + 0.1
    w.push(t)
  }
  return w
})

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(waarden.value.length - 1, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const t = computed(() => waarden.value[k.value])
const doorgaan = computed(() => t.value < 1.0)
const klaar = computed(() => !doorgaan.value)

// On a narrow stage (/vis/ on a phone) the timeline is drawn narrower so its text stays readable.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const B = computed(() => (breedte.value < 700 ? 420 : 840))
const L = 30
const R = 40
function x(w: number) { return L + (w / 1.1) * (B.value - L - R) }
function tekst(w: number) { return String(w).replace('.', ',') }
const bijna = computed(() => k.value === 10)
const opmerking = computed(() => {
  if (k.value === 0) return 'Begin: t is 0,0. Is 0,0 kleiner dan 1,0? Ja, dus de eerste ronde.'
  if (bijna.value) return 'Bijna 1, maar nog net kleiner dan 1,0. De lus draait nog een keer.'
  if (klaar.value) return `Nu pas stopt de lus: ${k.value} stappen, niet 10.`
  return 'Kleiner dan 1,0: nog een ronde.'
})
</script>

<template>
  <div class="tl">
    <svg :viewBox="`0 0 ${B} 120`" class="tl-svg" role="img" aria-label="Tijdlijn van t">
      <line :x1="x(0)" :y1="70" :x2="x(1.1)" :y2="70" class="tl-as" />
      <g v-for="m in [0, 0.5, 1.0]" :key="m">
        <line :x1="x(m)" :y1="60" :x2="x(m)" :y2="80" class="tl-tik" :class="{ 'is-een': m === 1.0 }" />
        <text :x="x(m)" :y="102" class="tl-tekst" text-anchor="middle">{{ tekst(m).includes(',') ? tekst(m) : m + ',0' }}</text>
      </g>
      <circle
        v-for="(w, i) in waarden"
        :key="i"
        :cx="x(w)"
        :cy="70"
        :r="i === k ? 11 : 7"
        class="tl-punt"
        :class="{ 'is-nu': i === k, 'is-bijna': i === 10 && k >= 10, 'is-weg': i > k }"
      />
      <text :x="x(1.0)" :y="36" class="tl-grens" text-anchor="middle">grens 1,0</text>
    </svg>
    <div class="tl-paneel" :class="{ 'is-bijna': bijna, 'is-klaar': klaar }">
      <div class="tl-regel"><span class="tl-etiket">stap</span><b>{{ k }}</b></div>
      <div class="tl-regel"><span class="tl-etiket">t</span><b class="tl-mono">{{ t }}</b></div>
      <div class="tl-regel"><span class="tl-etiket">t &lt; 1.0</span><b class="tl-mono">{{ doorgaan ? 'True' : 'False' }}</b></div>
    </div>
    <p class="tl-zin">{{ opmerking }}</p>
  </div>
</template>

<style>
.tl { margin-top: 6px; }
.tl-svg { width: 840px; height: 120px; display: block; }
.tl-as { stroke: var(--c-moss); stroke-width: 3; }
.tl-tik { stroke: var(--c-moss); stroke-width: 3; }
.tl-tik.is-een { stroke: var(--c-forest); stroke-width: 5; }
.tl-tekst { font-size: 18px; fill: var(--c-moss); }
.tl-grens { font-size: 18px; font-weight: 700; fill: var(--c-forest); }
.tl-punt { fill: var(--c-moss); transition: opacity 0.3s ease, r 0.3s ease; }
.tl-punt.is-weg { opacity: 0; }
.tl-punt.is-nu { fill: var(--c-forest); }
.tl-punt.is-bijna { fill: var(--c-sunflower); stroke: var(--c-forest); stroke-width: 2; }
.tl-paneel {
  display: flex;
  gap: 40px;
  align-items: baseline;
  padding: 10px 16px;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  width: fit-content;
  transition: background-color 0.3s ease;
}
.tl-paneel.is-bijna { background: var(--c-sunflower); }
.tl-paneel.is-klaar { background: var(--c-forest); color: var(--c-cream); }
.tl-regel { display: flex; gap: 10px; align-items: baseline; font-size: 24px; }
.tl-etiket { font-size: 18px; font-style: italic; }
.tl-mono { font-family: var(--f-mono); font-size: 22px; }
.slidev-layout p.tl-zin { margin-top: 10px; min-height: 1.4em; }
@container dia (max-width: 700px) {
.tl-svg { width: 100%; height: auto; }
.tl-paneel { flex-wrap: wrap; gap: 6px 24px; }
}
</style>
