<script setup lang="ts">
/**
 * Leren als zoeken: de computer probeert voor a = 0, 0,1, 0,2 ... alle waarden van b
 * en onthoudt de beste lijn tot nu toe. Eén klik per a. Het beeld hangt alleen af van
 * het kliknummer. Zet `clicks:` op de slide gelijk aan het aantal stappen (standaard 9:
 * acht keer een nieuwe a, daarna het eindresultaat).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  uren?: number[]
  cijfers?: number[]
  at?: number
}>(), {
  uren: () => [1, 2, 3, 4, 5, 6, 7, 8],
  cijfers: () => [3.5, 4.5, 4.0, 6.0, 6.5, 6.0, 8.0, 8.5],
  at: 1,
})

const { $clicks } = useSlideContext()

function fout(a: number, b: number) {
  let totaal = 0
  for (let i = 0; i < props.uren.length; i++) totaal += (a * props.uren[i] + b - props.cijfers[i]) ** 2
  return totaal
}

interface Stand { a: number; b: number; f: number; geprobeerd: number }
/** Stand na elke a (0 tot en met 2,0): de beste lijn tot nu toe. */
const standen = computed<Stand[]>(() => {
  const uit: Stand[] = []
  let beste = { a: 0, b: 0, f: Infinity }
  let geprobeerd = 0
  for (let a10 = 0; a10 <= 20; a10++) {
    for (let b10 = 0; b10 <= 60; b10++) {
      const a = a10 / 10
      const b = b10 / 10
      const f = fout(a, b)
      geprobeerd++
      if (f < beste.f) beste = { a, b, f }
    }
    uit.push({ ...beste, geprobeerd })
  }
  return uit
})

const MAX = 9
/** Stap 0: alleen de eerste lijn (a = 0, b = 0). Stap 1 tot 8: na a = 0 ... 0,7. Stap 9: na alle 1281. */
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), MAX))
const huidig = computed(() => {
  if (stap.value === 0) return { a: 0, b: 0, f: fout(0, 0), geprobeerd: 1 }
  if (stap.value === MAX) return standen.value[standen.value.length - 1]
  return standen.value[stap.value - 1]
})
const vorige = computed(() => {
  const lijst: Stand[] = []
  for (let s = 1; s < stap.value && s < MAX; s++) lijst.push(standen.value[s - 1])
  return lijst
})

const nl = (v: number, d = 1) => v.toFixed(d).replace('.', ',')
const nlGroot = (v: number) => (v >= 10000 ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(v))

const gedachte = computed(() => {
  const s = stap.value
  if (s === 0) return 'Begin: a = 0 en b = 0. Een vlakke lijn onderaan, de fout is enorm.'
  if (s === MAX) return `Klaar na ${nlGroot(huidig.value.geprobeerd)} lijnen. Voor a groter dan 0,7 vond de computer niets beters.`
  const a = standen.value[s - 1].a
  return `Alle b voor a = ${nl(a)} geprobeerd. De beste lijn tot nu toe: b = ${nl(huidig.value.b)}.`
})

const W = 440
const H = 300
const L = 36
const R = 10
const T = 10
const B = 34
const px = (x: number) => L + (x / 9) * (W - L - R)
const py = (y: number) => H - B - (y / 10) * (H - T - B)
const clipId = 'zs-clip-' + Math.random().toString(36).slice(2)
</script>

<template>
  <div class="zs">
    <svg :viewBox="`0 0 ${W} ${H}`" class="zs-plot" role="img" aria-label="Punten en de beste lijn tot nu toe">
      <line :x1="L" :y1="py(0)" :x2="W - R" :y2="py(0)" class="zs-as" />
      <line :x1="L" :y1="py(0)" :x2="L" :y2="py(10)" class="zs-as" />
      <text v-for="t in [0, 5, 10]" :key="'y' + t" :x="L - 6" :y="py(t) + 5" class="zs-tik" text-anchor="end">{{ t }}</text>
      <text v-for="t in [1, 2, 3, 4, 5, 6, 7, 8]" :key="'x' + t" :x="px(t)" :y="py(0) + 20" class="zs-tik" text-anchor="middle">{{ t }}</text>
      <clipPath :id="clipId"><rect :x="L" :y="py(10)" :width="W - L - R" :height="py(0) - py(10)" /></clipPath>
      <g :clip-path="`url(#${clipId})`">
        <line v-for="(v, i) in vorige" :key="'v' + i"
          :x1="px(0)" :y1="py(v.b)" :x2="px(9)" :y2="py(v.a * 9 + v.b)" class="zs-oud" />
        <line :x1="px(0)" :y1="py(huidig.b)" :x2="px(9)" :y2="py(huidig.a * 9 + huidig.b)"
          class="zs-lijn" :class="{ 'is-klaar': stap === MAX }" />
      </g>
      <circle v-for="(x, i) in uren" :key="'p' + i" :cx="px(x)" :cy="py(cijfers[i])" r="6" class="zs-punt" />
    </svg>
    <div class="zs-tel">
      <div class="zs-rij"><span>geprobeerd</span><b>{{ nlGroot(huidig.geprobeerd) }}</b></div>
      <div class="zs-rij"><span>beste a</span><b>{{ nl(huidig.a) }}</b></div>
      <div class="zs-rij"><span>beste b</span><b>{{ nl(huidig.b) }}</b></div>
      <div class="zs-rij is-fout"><span>kleinste fout</span><b>{{ nl(huidig.f, 2) }}</b></div>
    </div>
    <p class="zs-gedachte">{{ gedachte }}</p>
  </div>
</template>

<style>
.zs { display: grid; grid-template-columns: 440px 1fr; gap: 12px 28px; align-items: start; }
.zs-plot { width: 440px; height: auto; }
.zs-as { stroke: var(--c-moss); stroke-width: 2; }
.zs-tik { fill: var(--c-moss); font-size: 14px; font-family: var(--f-sans); }
.zs-oud { stroke: var(--c-sage); stroke-width: 3; }
.zs-lijn { stroke: var(--c-forest); stroke-width: 5; stroke-linecap: round; }
.zs-lijn.is-klaar { stroke: var(--c-moss); }
.zs-punt { fill: var(--c-sunflower); stroke: var(--c-ink); stroke-width: 2; }
.zs-tel { display: flex; flex-direction: column; gap: 10px; font-size: 24px; padding-top: 12px; }
.zs-rij { display: flex; justify-content: space-between; border-bottom: 1px solid var(--c-sage); padding-bottom: 4px; max-width: 330px; }
.zs-rij b { font-variant-numeric: tabular-nums; color: var(--c-forest); }
.zs-rij.is-fout b { background: var(--c-sunflower); color: var(--c-ink); padding: 0 10px; border-radius: var(--r-sm); }
.slidev-layout p.zs-gedachte { grid-column: 1 / -1; font-size: 22px; min-height: 2.6em; margin: 0; }
@container dia (max-width: 700px) {
  .zs { grid-template-columns: 1fr; }
  .zs-plot { width: 100%; }
  .zs-tik { font-size: 17px; }
  .zs-rij { max-width: none; }
}
</style>
