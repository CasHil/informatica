<script setup lang="ts">
/**
 * De temperatuur van de nagebootste kamer (materiaal/kamer_wereld.py) over een uur, met
 * dezelfde rekenregels als in Python (start 15 graden, verwarming met traagheid, doel 20).
 * Het beeld hangt alleen af van het kliknummer.
 *
 * modus "ontdek" (clicks: 3): klik 1 een vast schema op een gewone dag (buiten 10 graden),
 *   klik 2 hetzelfde schema op een koude dag (buiten 4 graden), klik 3 de regelaar op de koude dag.
 * modus "slinger" (clicks: 3): klik 1 de aan/uit-regelaar op de gewone dag, klik 2 de hoogste
 *   temperatuur, klik 3 de momenten waarop de verwarming aan of uit gaat.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ modus?: 'ontdek' | 'slinger' }>(), { modus: 'ontdek' })
const { $clicks } = useSlideContext()
const k = computed(() => $clicks.value ?? 0)

const DOEL = 20
interface Punt { minuut: number; t: number; bevel: number }

function simuleer(buiten: number, regel: (minuut: number, t: number) => number): Punt[] {
  let t = 15
  let echt = 0
  const uit: Punt[] = [{ minuut: 0, t, bevel: 0 }]
  for (let m = 1; m <= 60; m++) {
    const bevel = regel(m, t)
    echt += 0.1 * (bevel - echt)
    t = t + 0.01 * echt - 0.03 * (t - buiten)
    uit.push({ minuut: m, t, bevel })
  }
  return uit
}
const schema = (m: number) => (m <= 8 ? 100 : 30)
const aanUit = (_m: number, t: number) => (t < DOEL ? 100 : 0)

const A = simuleer(10, schema)
const B = simuleer(4, schema)
const C = simuleer(4, aanUit)
const D = simuleer(10, aanUit)

const W = 600
const H = 346
const L = 56
const O = 64
const TMIN = 10
const TMAX = 24
function x(m: number) { return L + (m / 60) * (W - L - 12) }
function y(t: number) { return H - O - ((t - TMIN) / (TMAX - TMIN)) * (H - O - 14) }
function pad(reeks: Punt[]) { return reeks.map((p, i) => `${i ? 'L' : 'M'}${x(p.minuut).toFixed(1)} ${y(p.t).toFixed(1)}`).join(' ') }
const komma = (n: number) => n.toFixed(1).replace('.', ',')
const eind = (r: Punt[]) => komma(r[60].t)
const hoogste = computed(() => D.reduce((a, b) => (b.t > a.t ? b : a)))
const schakel = computed(() => D.filter((p, i) => i > 1 && (p.bevel === 0) !== (D[i - 1].bevel === 0)))
const ticksY = [10, 15, 20]
const ticksX = [0, 10, 20, 30, 40, 50, 60]
// De verwarming als aan/uit-strook onder de grafiek (alleen bij "slinger").
const strook = computed(() => {
  const uit: { x: number; b: number }[] = []
  let begin: number | null = null
  for (let i = 1; i <= 60; i++) {
    const aan = D[i].bevel > 0
    if (aan && begin === null) begin = i - 1
    if ((!aan || i === 60) && begin !== null) {
      uit.push({ x: x(begin), b: x(i - (aan ? 0 : 1)) - x(begin) })
      begin = null
    }
  }
  return uit
})
</script>

<template>
  <div class="kg">
    <svg :viewBox="`0 0 ${W} ${H}`" class="kg-svg">
      <line :x1="L" :x2="W - 12" :y1="y(DOEL)" :y2="y(DOEL)" class="kg-doel" />
      <text :x="L + 8" :y="y(DOEL) - 6" class="kg-doeltekst">doel 20</text>
      <line :x1="L" :x2="L" :y1="y(TMIN)" :y2="y(TMAX)" class="kg-as" />
      <line :x1="L" :x2="W - 12" :y1="y(TMIN)" :y2="y(TMIN)" class="kg-as" />
      <g v-for="t in ticksY" :key="'y' + t">
        <text :x="L - 8" :y="y(t) + 6" class="kg-tik kg-tik-y">{{ t }}</text>
      </g>
      <g v-for="m in ticksX" :key="'x' + m">
        <text :x="x(m)" :y="y(TMIN) + 22" class="kg-tik">{{ m }}</text>
      </g>
      <text :x="W - 12" :y="H - 4" class="kg-naam" style="text-anchor: end">minuten</text>
      <text x="4" y="12" class="kg-naam" style="text-anchor: start">graden</text>

      <template v-if="props.modus === 'ontdek'">
        <path v-if="k >= 1" :d="pad(A)" class="kg-lijn kg-a" />
        <path v-if="k >= 2" :d="pad(B)" class="kg-lijn kg-b" />
        <path v-if="k >= 3" :d="pad(C)" class="kg-lijn kg-c" />
      </template>
      <template v-else>
        <path v-if="k >= 1" :d="pad(D)" class="kg-lijn kg-c" />
        <g v-if="k >= 1">
          <rect v-for="(s, i) in strook" :key="i" :x="s.x" :y="H - 34" :width="s.b" height="12" class="kg-strook" />
          <text :x="L - 8" :y="H - 24" class="kg-tik kg-tik-y">aan</text>
        </g>
        <g v-if="k >= 2">
          <circle :cx="x(hoogste.minuut)" :cy="y(hoogste.t)" r="8" class="kg-punt" />
          <text :x="x(hoogste.minuut) + 14" :y="y(hoogste.t) - 6" class="kg-tekst">hoogste: {{ komma(hoogste.t) }}</text>
        </g>
        <g v-if="k >= 3">
          <circle v-for="(p, i) in schakel" :key="i" :cx="x(p.minuut)" :cy="y(p.t)" r="6" class="kg-schakel" />
        </g>
      </template>
    </svg>
    <div class="kg-uitleg">
      <template v-if="props.modus === 'ontdek'">
        <p v-if="k === 0">Kamer: 15 graden, doel 20 graden. Twee manieren om te verwarmen.</p>
        <p v-if="k >= 1" class="kg-a-tekst">Vast schema, gewone dag: na een uur <b>{{ eind(A) }}</b></p>
        <p v-if="k >= 2" class="kg-b-tekst">Hetzelfde schema, koude dag: na een uur <b>{{ eind(B) }}</b></p>
        <p v-if="k >= 3" class="kg-c-tekst">Meten en bijsturen, koude dag: na een uur <b>{{ eind(C) }}</b></p>
      </template>
      <template v-else>
        <p v-if="k === 0">Meten en aan/uit zetten, een uur lang.</p>
        <p v-if="k >= 1">Na een uur: <b>{{ eind(D) }}</b></p>
        <p v-if="k >= 2">Hoger dan het doel: <b>{{ komma(hoogste.t - DOEL) }}</b> graden te warm.</p>
        <p v-if="k >= 3">De verwarming is <b>{{ schakel.length }}</b> keer aan of uit gezet.</p>
      </template>
    </div>
  </div>
</template>

<style>
.kg { display: grid; grid-template-columns: 600px 1fr; gap: 20px; align-items: center; margin-top: 4px; }
.kg-svg { width: 100%; height: auto; display: block; }
.kg-as { stroke: var(--c-ink); stroke-width: 2; }
.kg-doel { stroke: var(--c-sunflower); stroke-width: 3; stroke-dasharray: 8 5; }
.kg-doeltekst { font-size: 15px; text-anchor: start; fill: var(--c-ink); font-weight: 700; }
.kg-tik { font-size: 15px; text-anchor: middle; fill: var(--c-ink); }
.kg-tik-y { text-anchor: end; }
.kg-naam { font-size: 15px; fill: var(--c-moss); font-weight: 700; }
.kg-lijn { fill: none; stroke-width: 4; stroke-linejoin: round; }
.kg-a { stroke: var(--c-moss); stroke-dasharray: 12 7; }
.kg-b { stroke: var(--c-sage); stroke-width: 5; }
.kg-c { stroke: var(--c-forest); }
.kg-strook { fill: var(--c-moss); }
.kg-punt { fill: var(--c-sunflower); stroke: var(--c-forest); stroke-width: 2; }
.kg-schakel { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 3; }
.kg-tekst { font-size: 16px; font-weight: 700; fill: var(--c-ink); }
.kg-uitleg p { margin: 0 0 14px; font-size: 21px; line-height: 1.25; }
.kg-uitleg b { font-size: 28px; }
.kg-a-tekst { border-left: 6px solid var(--c-moss); padding-left: 10px; }
.kg-b-tekst { border-left: 6px solid var(--c-sage); padding-left: 10px; }
.kg-c-tekst { border-left: 6px solid var(--c-forest); padding-left: 10px; }
@container dia (max-width: 700px) {
  .kg { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .kg-doeltekst, .kg-tik, .kg-naam, .kg-tekst { font-size: 22px; }
}
</style>
