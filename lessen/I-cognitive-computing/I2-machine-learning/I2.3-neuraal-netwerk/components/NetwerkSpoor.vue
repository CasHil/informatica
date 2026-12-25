<script setup lang="ts">
/**
 * Een klein netwerk van neuronen stap voor stap uitrekenen, één klik per neuron.
 * Elk neuron telt invoer maal gewicht op, telt de bias erbij en geeft 1 als de som
 * groter is dan 0, anders 0. Het beeld hangt alleen af van het kliknummer.
 *
 *   <NetwerkSpoor soort="xor" :invoer="[1, 0]" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal neuronen: 1 voor `enkel`, 3 voor
 * `xor` en `gelijk`. Eigen netwerk: geef `lagen` (per laag een lijst neuronen met
 * gewichten `w` en bias `b`).
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Neuron { w: number[]; b: number }

const props = withDefaults(defineProps<{
  soort?: 'enkel' | 'xor' | 'gelijk'
  invoer?: number[]
  lagen?: Neuron[][]
  at?: number
}>(), { soort: 'xor', invoer: () => [1, 0], at: 1 })

const presets: Record<string, Neuron[][]> = {
  enkel: [[{ w: [1, 1], b: -1 }]],
  xor: [[{ w: [1, 1], b: 0 }, { w: [1, 1], b: -1 }], [{ w: [1, -1], b: 0 }]],
  gelijk: [[{ w: [1, 1], b: -1 }, { w: [-1, -1], b: 1 }], [{ w: [1, 1], b: 0 }]],
}
const net = computed<Neuron[][]>(() => props.lagen ?? presets[props.soort])

const { $clicks } = useSlideContext()
const totaal = computed(() => net.value.reduce((s, l) => s + l.length, 0))
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), totaal.value))

interface Knoop { laag: number; nr: number; naam: string; som: number; uit: number; volgnr: number; w: number[]; b: number; x: number[] }
function naamVan(laag: number, nr: number) {
  if (net.value.length === 1) return 'neuron'
  return laag === net.value.length - 1 ? 'uit' : `h${nr + 1}`
}
/** Alle neuronen, in de volgorde waarin ze worden uitgerekend. */
const knopen = computed<Knoop[]>(() => {
  const uit: Knoop[] = []
  let waarden = props.invoer.slice()
  for (const [laag, neuronen] of net.value.entries()) {
    const invoer = waarden
    const deze = neuronen.map(({ w, b }, nr) => {
      const som = w.reduce((s, gewicht, i) => s + gewicht * invoer[i], 0) + b
      return { laag, nr, naam: naamVan(laag, nr), som, uit: som > 0 ? 1 : 0, volgnr: uit.length + nr + 1, w, b, x: invoer }
    })
    uit.push(...deze)
    waarden = deze.map(k => k.uit)
  }
  return uit
})

const teken = (n: number) => (n < 0 ? `−${Math.abs(n)}` : String(n))
const haak = (n: number) => (n < 0 ? `(−${Math.abs(n)})` : String(n))

const gedachte = computed(() => {
  if (stap.value === 0) return `Invoer: x1 = ${props.invoer[0]} en x2 = ${props.invoer[1]}.`
  const k = knopen.value[stap.value - 1]
  const termen = k.w.map((w, i) => `${haak(w)} · ${k.x[i]}`).join(' + ')
  const slot = k.som > 0
    ? `${teken(k.som)} is groter dan 0, dus de uitvoer is 1.`
    : `${teken(k.som)} is niet groter dan 0, dus de uitvoer is 0.`
  return `${k.naam}: ${termen} + ${haak(k.b)} = ${teken(k.som)}. ${slot}`
})

// Tekenvlak.
const kolommen = computed(() => net.value.length + 1)
// Smal scherm: de kolommen komen dichter bij elkaar, zodat de tekening niet kleiner hoeft.
const breedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const D = computed(() => (breedte.value < 700 ? Math.max(120, Math.min(230, (breedte.value - 24 - 150) / Math.max(1, kolommen.value - 1))) : 230))
const W = computed(() => 150 + (kolommen.value - 1) * D.value)
const H = 270
const px = (kol: number) => 70 + kol * D.value
const aantalIn = computed(() => props.invoer.length)
function py(kol: number, nr: number) {
  const n = kol === 0 ? aantalIn.value : net.value[kol - 1].length
  return n === 1 ? 125 : 60 + nr * 130
}
const waarde = (k: Knoop) => (stap.value >= k.volgnr ? k.uit : null)
const huidigeKnoop = computed(() => (stap.value ? knopen.value[stap.value - 1] : null))

const lijnen = computed(() => {
  const uit: { x1: number; y1: number; x2: number; y2: number; w: number; mx: number; my: number; naar: number; nu: boolean; klaar: boolean }[] = []
  knopen.value.forEach((k) => {
    k.w.forEach((w, i) => {
      const x1 = px(k.laag)
      const y1 = py(k.laag, i)
      const x2 = px(k.laag + 1)
      const y2 = py(k.laag + 1, k.nr)
      uit.push({
        x1, y1, x2, y2, w, mx: x1 + (x2 - x1) * 0.32, my: y1 + (y2 - y1) * 0.32,
        naar: k.volgnr, nu: stap.value === k.volgnr, klaar: stap.value > k.volgnr,
      })
    })
  })
  return uit
})
</script>

<template>
  <div class="ns">
    <svg :viewBox="`0 0 ${W} ${H}`" class="ns-plot" :style="{ width: `${Math.round(W * (kolommen > 2 ? 1.2 : 1.3))}px` }" role="img" aria-label="Een netwerk van neuronen">
      <g v-for="(l, i) in lijnen" :key="'l' + i">
        <line :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" class="ns-lijn" :class="{ 'is-nu': l.nu, 'is-klaar': l.klaar }" />
      </g>
      <g v-for="(l, i) in lijnen" :key="'t' + i">
        <rect :x="l.mx - 17" :y="l.my - 13" width="34" height="24" rx="4" class="ns-bg" />
        <text :x="l.mx" :y="l.my + 5" text-anchor="middle" class="ns-gewicht" :class="{ 'is-nu': l.nu }">{{ teken(l.w) }}</text>
      </g>
      <g v-for="(x, i) in invoer" :key="'in' + i">
        <circle :cx="px(0)" :cy="py(0, i)" r="26" class="ns-knoop is-een-of-nul" :class="{ 'is-een': x === 1 }" />
        <text :x="px(0)" :y="py(0, i) + 8" text-anchor="middle" class="ns-waarde">{{ x }}</text>
        <text :x="px(0) - 40" :y="py(0, i) + 6" text-anchor="end" class="ns-naam">x{{ i + 1 }}</text>
      </g>
      <g v-for="k in knopen" :key="'k' + k.volgnr">
        <circle :cx="px(k.laag + 1)" :cy="py(k.laag + 1, k.nr)" r="26" class="ns-knoop"
          :class="{ 'is-open': waarde(k) === null, 'is-een': waarde(k) === 1, 'is-nu': stap === k.volgnr }" />
        <text :x="px(k.laag + 1)" :y="py(k.laag + 1, k.nr) + 8" text-anchor="middle" class="ns-waarde">{{ waarde(k) ?? '' }}</text>
        <text :x="px(k.laag + 1)" :y="py(k.laag + 1, k.nr) + 48" text-anchor="middle" class="ns-bias">b = {{ teken(k.b) }}</text>
        <text :x="px(k.laag + 1)" :y="py(k.laag + 1, k.nr) - 34" text-anchor="middle" class="ns-naam">{{ k.naam }}</text>
      </g>
    </svg>
    <p class="ns-gedachte">{{ gedachte }}</p>
  </div>
</template>

<style>
.ns { margin-top: 0; }
.ns-plot { height: auto; max-width: 100%; }
.ns-lijn { stroke: var(--c-moss); stroke-width: 2; stroke-dasharray: 5 5; opacity: 0.6; }
.ns-lijn.is-klaar { stroke-dasharray: none; opacity: 0.9; stroke: var(--c-sage); stroke-width: 3; }
.ns-lijn.is-nu { stroke: var(--c-forest); stroke-width: 4; stroke-dasharray: none; opacity: 1; }
.ns-bg { fill: var(--c-cream); }
.ns-gewicht { font-size: 19px; font-weight: 700; fill: var(--c-moss); font-family: var(--f-sans); }
.ns-gewicht.is-nu { fill: var(--c-forest); }
.ns-knoop { fill: var(--c-sage); stroke: var(--c-forest); stroke-width: 3; transition: fill 0.3s ease; }
.ns-knoop.is-open { fill: var(--c-cream); stroke-dasharray: 5 4; stroke: var(--c-moss); }
.ns-knoop.is-een { fill: var(--c-sunflower); }
.ns-knoop.is-nu { stroke-width: 6; }
.ns-waarde { font-size: 26px; font-weight: 900; fill: var(--c-ink); font-family: var(--f-sans); }
.ns-naam { font-size: 18px; font-weight: 700; fill: var(--c-forest); font-family: var(--f-sans); }
.ns-bias { font-size: 17px; fill: var(--c-moss); font-family: var(--f-sans); }
.slidev-layout p.ns-gedachte { font-size: 23px; min-height: 2.6em; margin: 4px 0 0; max-width: 848px; }
@container dia (max-width: 700px) {
  .ns-bias { font-size: 18px; }
  .slidev-layout p.ns-gedachte { font-size: 22px; }
}
</style>
