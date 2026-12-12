<script setup lang="ts">
/**
 * Een sensor ligt stil op tafel en meet tien keer. Elke klik laat twee nieuwe metingen
 * binnenkomen als stippen op een getallenlijn; de laatste klik zet een streep op het
 * gemiddelde. Het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks:` op de slide gelijk aan het aantal klikken (standaard 6: vijf keer twee
 * metingen, dan de streep).
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  waarden?: number[]
  /** Aantal metingen per klik. */
  per?: number
  van?: number
  tot?: number
  /** Alle metingen staan er al; klik 1 toont de spreiding (grootste min kleinste). */
  vast?: boolean
}>(), {
  vast: false,
  waarden: () => [204, 207, 202, 205, 203, 206, 201, 204, 206, 202],
  per: 2,
  van: 199,
  tot: 209,
})

const { $clicks } = useSlideContext()
const klikken = computed(() => $clicks.value ?? 0)
const aantalKlikken = computed(() => Math.ceil(props.waarden.length / props.per))
const zichtbaar = computed(() => props.vast ? props.waarden.length : Math.min(props.waarden.length, klikken.value * props.per))
const metingen = computed(() => props.waarden.slice(0, zichtbaar.value))
const streep = computed(() => !props.vast && klikken.value > aantalKlikken.value)
const haak = computed(() => props.vast && klikken.value >= 1)
const klein = computed(() => Math.min(...props.waarden))
const groot = computed(() => Math.max(...props.waarden))
const gemiddelde = computed(() => props.waarden.reduce((a, b) => a + b, 0) / props.waarden.length)

const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960)) // 960 in the deck
const B = computed(() => (stageBreedte.value < 700 ? Math.max(300, stageBreedte.value - 40) : 848))
const L = 30
const R = computed(() => B.value - 30)
function x(w: number) {
  return L + ((w - props.van) / (props.tot - props.van)) * (R.value - L)
}
const ticks = computed(() => {
  const uit: number[] = []
  for (let w = props.van; w <= props.tot; w++) uit.push(w)
  return uit
})
// Elke stip staat boven de vorige met dezelfde waarde.
const stippen = computed(() => {
  const geteld: Record<number, number> = {}
  return metingen.value.map((w, i) => {
    const n = geteld[w] ?? 0
    geteld[w] = n + 1
    return { w, n, nieuw: !props.vast && i >= zichtbaar.value - props.per }
  })
})
const AS = 250
const D = 34
</script>

<template>
  <div class="rm">
    <div class="rm-rij">
      <span
        v-for="(w, i) in metingen"
        :key="i"
        class="rm-chip"
        :class="{ 'is-nieuw': !vast && i >= zichtbaar - per }"
      >{{ w }}</span>
      <span v-if="!metingen.length" class="rm-leeg">Nog geen metingen</span>
    </div>
    <svg :viewBox="`0 0 ${B} 300`" class="rm-svg">
      <line :x1="L" :x2="R" :y1="AS" :y2="AS" class="rm-as" />
      <g v-for="t in ticks" :key="t">
        <line :x1="x(t)" :x2="x(t)" :y1="AS" :y2="AS + 8" class="rm-as" />
        <text :x="x(t)" :y="AS + 32" class="rm-tik">{{ t }}</text>
      </g>
      <circle
        v-for="(s, i) in stippen"
        :key="i"
        :cx="x(s.w)"
        :cy="AS - 20 - s.n * D"
        r="15"
        class="rm-stip"
        :class="{ 'is-nieuw': s.nieuw }"
      />
      <g v-if="haak" class="rm-haak">
        <line :x1="x(klein)" :x2="x(groot)" y1="22" y2="22" />
        <line :x1="x(klein)" :x2="x(klein)" y1="12" y2="32" />
        <line :x1="x(groot)" :x2="x(groot)" y1="12" y2="32" />
        <text :x="(x(klein) + x(groot)) / 2" y="62" class="rm-tekst" style="text-anchor: middle">spreiding {{ groot }} − {{ klein }} = {{ groot - klein }}</text>
      </g>
      <g v-if="streep" class="rm-streep">
        <line :x1="x(gemiddelde)" :x2="x(gemiddelde)" y1="20" :y2="AS" />
        <text :x="x(gemiddelde) + 10" y="34" class="rm-tekst">gemiddelde {{ String(gemiddelde).replace('.', ',') }}</text>
      </g>
    </svg>
  </div>
</template>

<style>
.rm { margin-top: 6px; }
.rm-rij {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-height: 46px;
  align-items: center;
}
.rm-chip {
  min-width: 54px;
  padding: 4px 10px;
  text-align: center;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  font-weight: 700;
  font-size: 22px;
  font-variant-numeric: tabular-nums;
}
.rm-chip.is-nieuw { background: var(--c-forest); color: var(--c-cream); }
.rm-leeg { font-size: var(--t-caption); color: var(--c-moss); }
.rm-svg { width: 100%; height: auto; display: block; margin-top: 6px; }
.rm-as { stroke: var(--c-ink); stroke-width: 2; }
.rm-tik { font-size: 18px; text-anchor: middle; fill: var(--c-ink); font-variant-numeric: tabular-nums; }
.rm-stip { fill: var(--c-sage); stroke: var(--c-forest); stroke-width: 2; }
.rm-stip.is-nieuw { fill: var(--c-forest); }
.rm-streep line { stroke: var(--c-sunflower); stroke-width: 5; stroke-dasharray: 10 6; }
.rm-haak line { stroke: var(--c-sunflower); stroke-width: 5; }
.rm-tekst { font-size: 22px; font-weight: 700; fill: var(--c-ink); }
@container dia (max-width: 700px) {
  .rm-tekst { font-size: 20px; }
}
</style>
