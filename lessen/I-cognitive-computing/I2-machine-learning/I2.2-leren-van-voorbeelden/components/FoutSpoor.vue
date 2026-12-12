<script setup lang="ts">
/**
 * De fout van één lijn uitrekenen, één klik per denkstap: eerst de punten, dan de
 * lijn, dan per punt de voorspelling, het verschil en het kwadraat, en ten slotte
 * de som. Het beeld hangt alleen af van het kliknummer.
 *
 * Zet `clicks:` op de slide gelijk aan het aantal punten + 2 (standaard 10).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  uren?: number[]
  cijfers?: number[]
  a?: number
  b?: number
  at?: number
}>(), {
  uren: () => [1, 2, 3, 4, 5, 6, 7, 8],
  cijfers: () => [3.5, 4.5, 4.0, 6.0, 6.5, 6.0, 8.0, 8.5],
  a: 0.5,
  b: 3,
  at: 1,
})

const { $clicks } = useSlideContext()
const n = computed(() => props.uren.length)
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), n.value + 2))
/** Aantal punten waarvan de rij al zichtbaar is. */
const zichtbaar = computed(() => Math.max(0, stap.value - 1))

const nl = (v: number, d = 2) => {
  const s = v.toFixed(d)
  return s.replace('.', ',')
}
const rijen = computed(() => props.uren.map((x, i) => {
  const voorspeld = props.a * x + props.b
  const verschil = voorspeld - props.cijfers[i]
  return { x, voorspeld, echt: props.cijfers[i], verschil, kwadraat: verschil ** 2 }
}))
const totaal = computed(() => rijen.value.reduce((s, r) => s + r.kwadraat, 0))
const somTotNu = computed(() => rijen.value.slice(0, zichtbaar.value).reduce((s, r) => s + r.kwadraat, 0))
const klaar = computed(() => stap.value === n.value + 2)

const gedachte = computed(() => {
  const s = stap.value
  if (s === 0) return 'Acht leerlingen: uren geoefend en het cijfer dat ze haalden.'
  if (s === 1) return `Het model: a = ${nl(props.a, 1)} en b = ${nl(props.b, 1)}. Voor 1 uur voorspelt de lijn ${nl(rijen.value[0].voorspeld, 1)}.`
  if (klaar.value) return `Alle kwadraten bij elkaar: ${nl(totaal.value, 1)}. Dat is de fout van deze lijn.`
  const r = rijen.value[s - 2]
  const wat = r.verschil === 0 ? 'precies goed' : r.verschil < 0 ? 'de lijn zit te laag' : 'de lijn zit te hoog'
  return `${r.x} uur: lijn ${nl(r.voorspeld, 1)}, echt ${nl(r.echt, 1)}, verschil ${nl(r.verschil, 1)} (${wat}). Kwadraat: ${nl(r.kwadraat)}.`
})

// Tekenvlak.
const W = 420
const H = 300
const L = 36
const R = 10
const T = 10
const B = 34
const px = (x: number) => L + (x / 9) * (W - L - R)
const py = (y: number) => H - B - (y / 10) * (H - T - B)
</script>

<template>
  <div class="fs">
    <div class="fs-links">
      <svg :viewBox="`0 0 ${W} ${H}`" class="fs-plot" role="img" aria-label="Punten met een lijn en de afstanden">
        <line :x1="L" :y1="py(0)" :x2="W - R" :y2="py(0)" class="fs-as" />
        <line :x1="L" :y1="py(0)" :x2="L" :y2="py(10)" class="fs-as" />
        <text v-for="t in [0, 5, 10]" :key="'y' + t" :x="L - 6" :y="py(t) + 5" class="fs-tik" text-anchor="end">{{ t }}</text>
        <text v-for="t in [1, 2, 3, 4, 5, 6, 7, 8]" :key="'x' + t" :x="px(t)" :y="py(0) + 20" class="fs-tik" text-anchor="middle">{{ t }}</text>
        <template v-if="stap >= 1">
          <line v-for="(r, i) in rijen.slice(0, zichtbaar)" :key="'d' + i"
            :x1="px(r.x)" :x2="px(r.x)" :y1="py(r.echt)" :y2="py(r.voorspeld)"
            class="fs-afstand" :class="{ 'is-nu': i === zichtbaar - 1 && !klaar }" />
        </template>
        <line v-if="stap >= 1" :x1="px(0)" :y1="py(b)" :x2="px(9)" :y2="py(a * 9 + b)" class="fs-lijn" />
        <circle v-for="(r, i) in rijen" :key="'p' + i" :cx="px(r.x)" :cy="py(r.echt)" r="6"
          class="fs-punt" :class="{ 'is-nu': stap >= 2 && i === zichtbaar - 1 && !klaar }" />
      </svg>
    </div>
    <div class="fs-rechts">
      <table class="fs-tabel">
        <thead>
          <tr><th>uur</th><th>lijn</th><th>echt</th><th>verschil</th><th>kwadraat</th></tr>
        </thead>
        <tbody>
          <tr v-for="(r, i) in rijen.slice(0, zichtbaar)" :key="i" :class="{ 'is-nu': i === zichtbaar - 1 && !klaar }">
            <td>{{ r.x }}</td>
            <td>{{ nl(r.voorspeld, 1) }}</td>
            <td>{{ nl(r.echt, 1) }}</td>
            <td>{{ nl(r.verschil, 1) }}</td>
            <td><b>{{ nl(r.kwadraat) }}</b></td>
          </tr>
        </tbody>
      </table>
      <div class="fs-som" :class="{ 'is-klaar': klaar }">
        {{ klaar ? 'fout' : 'tot nu toe' }}: <b>{{ nl(klaar ? totaal : somTotNu, 2) }}</b>
      </div>
    </div>
    <p class="fs-gedachte">{{ gedachte }}</p>
  </div>
</template>

<style>
.fs { display: grid; grid-template-columns: 420px 1fr; gap: 16px 24px; margin-top: 0; }
.fs-plot { width: 420px; height: auto; }
.fs-as { stroke: var(--c-moss); stroke-width: 2; }
.fs-tik { fill: var(--c-moss); font-size: 14px; font-family: var(--f-sans); }
.fs-lijn { stroke: var(--c-forest); stroke-width: 4; stroke-linecap: round; }
.fs-punt { fill: var(--c-sunflower); stroke: var(--c-ink); stroke-width: 2; transition: r 0.3s ease; }
.fs-punt.is-nu { r: 9; }
.fs-afstand { stroke: var(--c-moss); stroke-width: 3; stroke-dasharray: 5 4; }
.fs-afstand.is-nu { stroke: var(--c-ink); stroke-width: 5; stroke-dasharray: none; }
.fs-rechts { min-height: 290px; }
.slidev-layout table.fs-tabel { font-size: 18px; margin-top: 0; }
.fs-tabel th, .fs-tabel td { padding: 3px 14px 3px 0; font-variant-numeric: tabular-nums; }
.fs-tabel tr.is-nu td { background: var(--c-sage); }
.fs-som { font-size: 26px; color: var(--c-forest); margin-top: 8px; }
.fs-som.is-klaar { background: var(--c-sunflower); display: inline-block; padding: 2px 12px; border-radius: var(--r-sm); color: var(--c-ink); }
.slidev-layout p.fs-gedachte { grid-column: 1 / -1; font-size: 22px; min-height: 2.6em; margin: 0; }
@container dia (max-width: 700px) {
  .fs { grid-template-columns: 1fr; }
  .fs-plot { width: 100%; }
  .fs-tik { font-size: 17px; }
  .fs-rechts { min-height: 0; }
  .fs-tabel th, .fs-tabel td { padding-right: 8px; }
}
</style>
