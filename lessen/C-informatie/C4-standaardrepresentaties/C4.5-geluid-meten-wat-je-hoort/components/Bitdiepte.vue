<script setup lang="ts">
/**
 * Bitdiepte: elke meting wordt afgerond op een van 2 tot de macht n niveaus tussen -4 en 4.
 * Klik 0: alleen de golf. Klik 1 tot en met 4: 1, 2, 3 en 4 bits per meting (2, 4, 8 en 16 niveaus).
 * De trap is de rij afgeronde metingen; de golf blijft er zacht achter staan.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 *
 *   <Bitdiepte />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const n = computed(() => stap.value)
const niveaus = computed(() => (n.value ? 2 ** n.value : 0))
const golf = (t: number) => 4 * Math.sin((2 * Math.PI * t) / 8 + 0.6)

const W = 600
const H = 300
const x = (t: number) => 20 + (t / 16) * (W - 40)
const y = (v: number) => H / 2 - (v / 4) * (H / 2 - 24)
const echt = Array.from({ length: 161 }, (_, i) => `${x(i / 10).toFixed(1)},${y(golf(i / 10)).toFixed(1)}`).join(' ')
const afronden = (v: number, l: number) => {
  const nr = Math.round(((v + 4) / 8) * (l - 1))
  return -4 + (nr * 8) / (l - 1)
}
const lijnen = computed(() => {
  if (!n.value) return []
  return Array.from({ length: niveaus.value }, (_, i) => -4 + (i * 8) / (niveaus.value - 1))
})
const trap = computed(() => {
  if (!n.value) return ''
  const pts: string[] = []
  for (let t = 0; t <= 32; t++) {
    const tt = t / 2
    const v = afronden(golf(tt), niveaus.value)
    pts.push(`${x(tt).toFixed(1)},${y(v).toFixed(1)}`)
  }
  return pts.join(' ')
})
const punten = computed(() => (n.value ? Array.from({ length: 33 }, (_, t) => ({ t: t / 2, v: afronden(golf(t / 2), niveaus.value) })) : []))
</script>

<template>
  <div class="bd">
    <svg :viewBox="`0 0 ${W} ${H}`" class="bd-svg">
      <line v-for="(v, i) in lijnen" :key="i" :x1="20" :x2="W - 20" :y1="y(v)" :y2="y(v)" class="bd-niveau" />
      <polyline :points="echt" class="bd-echt" :class="{ 'is-zacht': n > 0 }" />
      <polyline v-if="n" :points="trap" class="bd-lijn" />
      <circle v-for="(p, i) in punten" :key="i" :cx="x(p.t)" :cy="y(p.v)" r="4" class="bd-punt" />
    </svg>
    <div class="bd-rechts">
      <p class="bd-groot">{{ n ? `${n} ${n === 1 ? 'bit' : 'bits'}` : '?' }}</p>
      <p class="les-bijschrift">{{ n ? `2 tot de macht ${n} = ${niveaus} niveaus` : 'per meting' }}</p>
    </div>
  </div>
</template>

<style>
.bd { display: flex; gap: 28px; align-items: center; margin-top: 4px; }
.bd-svg { width: 640px; height: 320px; flex: none; }
.bd-niveau { stroke: var(--c-sage); stroke-width: 2; }
.bd-echt { fill: none; stroke: var(--c-forest); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
.bd-echt.is-zacht { stroke: var(--c-sage); }
.bd-lijn { fill: none; stroke: var(--c-forest); stroke-width: 3; stroke-linejoin: round; }
.bd-punt { fill: var(--c-sunflower); stroke: var(--c-forest); stroke-width: 2; }
.slidev-layout p.bd-groot { font-size: 72px; font-weight: 900; line-height: 1; margin: 0 0 8px; color: var(--c-forest); }
.bd-rechts .les-bijschrift { font-size: 26px; color: var(--c-ink); margin: 0; }
@container dia (max-width: 700px) {
  .bd { flex-direction: column; align-items: stretch; gap: 10px; }
  .bd-svg { width: 100%; height: auto; aspect-ratio: 640 / 320; }
  .slidev-layout p.bd-groot { font-size: 56px; }
}
</style>
