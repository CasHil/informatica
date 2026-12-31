<script setup lang="ts">
/**
 * Twee modellen leren van dezelfde acht leerlingen: Noor (een lijn) en Daan (een onthouder
 * die voor elke nieuwe leerling het cijfer van de dichtstbijzijnde bekende leerling geeft).
 * Eerst de fout op de leerlingen waarvan ze leerden, dan de fout op vier nieuwe leerlingen.
 * Het beeld hangt alleen af van het kliknummer. `clicks: 5`:
 * 1 Noors lijn, 2 Daans onthouder, 3 vier nieuwe leerlingen, 4 hun voorspellingen, 5 de fouten.
 */
import { computed } from 'vue'
import { useStap } from '../../../../../addon/gedeeld/stap'
import { CIJFERS, tekenvlak, UREN } from '../../../../../addon/gedeeld/leerlingen'

const props = withDefaults(defineProps<{
  uren?: number[]
  cijfers?: number[]
  nieuwUren?: number[]
  nieuwCijfers?: number[]
  a?: number
  b?: number
  at?: number
}>(), {
  uren: () => UREN,
  cijfers: () => CIJFERS,
  nieuwUren: () => [1.8, 3.4, 4.6, 6.4],
  nieuwCijfers: () => [3.0, 6.0, 6.5, 6.5],
  a: 0.7,
  b: 2.7,
  at: 1,
})

const stap = useStap(props, 5)

const lijn = (x: number) => props.a * x + props.b
function onthoud(x: number) {
  let best = 0
  for (let i = 0; i < props.uren.length; i++) {
    if (Math.abs(props.uren[i] - x) < Math.abs(props.uren[best] - x)) best = i
  }
  return props.cijfers[best]
}
const gem = (xs: number[], ys: number[], m: (x: number) => number) =>
  xs.reduce((s, x, i) => s + (m(x) - ys[i]) ** 2, 0) / xs.length
const noorTrain = computed(() => gem(props.uren, props.cijfers, lijn))
const daanTrain = computed(() => gem(props.uren, props.cijfers, onthoud))
const noorNieuw = computed(() => gem(props.nieuwUren, props.nieuwCijfers, lijn))
const daanNieuw = computed(() => gem(props.nieuwUren, props.nieuwCijfers, onthoud))
const nl = (v: number) => v.toFixed(1).replace('.', ',')

/** Daans trapjes: tussen twee bekende leerlingen springt het cijfer in het midden. */
const trap = computed(() => {
  const d: string[] = []
  const n = props.uren.length
  for (let i = 0; i < n; i++) {
    const van = i === 0 ? 0 : (props.uren[i - 1] + props.uren[i]) / 2
    const tot = i === n - 1 ? 9 : (props.uren[i] + props.uren[i + 1]) / 2
    d.push(`${i === 0 ? 'M' : 'L'}${px(van)},${py(props.cijfers[i])} L${px(tot)},${py(props.cijfers[i])}`)
  }
  return d.join(' ')
})

const { W, H, L, R, px, py } = tekenvlak(460)
</script>

<template>
  <div class="mv">
    <svg :viewBox="`0 0 ${W} ${H}`" class="mv-plot" role="img" aria-label="Acht bekende leerlingen, een lijn, een onthouder en vier nieuwe leerlingen">
      <line :x1="L" :y1="py(0)" :x2="W - R" :y2="py(0)" class="mv-as" />
      <line :x1="L" :y1="py(0)" :x2="L" :y2="py(10)" class="mv-as" />
      <text v-for="t in [0, 5, 10]" :key="'y' + t" :x="L - 6" :y="py(t) + 5" class="mv-tik" text-anchor="end">{{ t }}</text>
      <text v-for="t in [1, 2, 3, 4, 5, 6, 7, 8]" :key="'x' + t" :x="px(t)" :y="py(0) + 20" class="mv-tik" text-anchor="middle">{{ t }}</text>
      <text :x="(L + W - R) / 2" :y="H - 1" class="mv-tik" text-anchor="middle">uren geoefend</text>
      <text :x="10" :y="py(7.5)" class="mv-tik" text-anchor="middle" :transform="`rotate(-90 10 ${py(7.5)})`">cijfer</text>
      <path v-if="stap >= 2" :d="trap" class="mv-daan" />
      <line v-if="stap >= 1" :x1="px(0)" :y1="py(lijn(0))" :x2="px(9)" :y2="py(lijn(9))" class="mv-noor" />
      <template v-if="stap >= 4">
        <g v-for="(x, i) in nieuwUren" :key="'f' + i">
          <line :x1="px(x) - 5" :x2="px(x) - 5" :y1="py(nieuwCijfers[i])" :y2="py(lijn(x))" class="mv-fout is-noor" />
          <line :x1="px(x) + 5" :x2="px(x) + 5" :y1="py(nieuwCijfers[i])" :y2="py(onthoud(x))" class="mv-fout is-daan" />
        </g>
      </template>
      <circle v-for="(x, i) in uren" :key="'p' + i" :cx="px(x)" :cy="py(cijfers[i])" r="6" class="mv-punt" />
      <template v-if="stap >= 3">
        <circle v-for="(x, i) in nieuwUren" :key="'n' + i" :cx="px(x)" :cy="py(nieuwCijfers[i])" r="7" class="mv-nieuw" />
      </template>
    </svg>
    <div class="mv-zij">
      <div class="mv-kop"><span /><span>bekend</span><span>nieuw</span></div>
      <div class="mv-rij is-noor" :class="{ 'is-uit': stap < 1 }">
        <span>Noor (lijn)</span>
        <b>{{ stap >= 1 ? nl(noorTrain) : '' }}</b>
        <b :class="{ 'is-leeg': stap < 5 }">{{ stap >= 5 ? nl(noorNieuw) : '' }}</b>
      </div>
      <div class="mv-rij is-daan" :class="{ 'is-uit': stap < 2 }">
        <span>Daan (onthouder)</span>
        <b>{{ stap >= 2 ? nl(daanTrain) : '' }}</b>
        <b :class="{ 'is-leeg': stap < 5 }">{{ stap >= 5 ? nl(daanNieuw) : '' }}</b>
      </div>
      <p class="les-bijschrift">Gemiddeld kwadraat per leerling.</p>
      <p class="mv-uitleg">{{ ['Acht leerlingen: uren geoefend en het cijfer dat ze haalden.', 'Noor trekt de beste lijn.', 'Daan onthoudt elk cijfer: hij zit er overal precies op.', 'Vier nieuwe leerlingen (open cirkels).', 'Elk model voorspelt een cijfer voor hen. De streepjes tonen hoe ver het naast het echte cijfer zit.', 'De gemiddelde fout op de nieuwe leerlingen.'][stap] }}</p>
    </div>
  </div>
</template>

<style>
.mv { display: grid; grid-template-columns: 460px 1fr; gap: 12px 28px; align-items: start; }
.mv-plot { overflow: visible; width: 460px; height: auto; }
.mv-as { stroke: var(--c-moss); stroke-width: 2; }
.mv-tik { fill: var(--c-moss); font-size: 14px; font-family: var(--f-sans); }
.mv-noor { stroke: var(--c-forest); stroke-width: 5; stroke-linecap: round; }
.mv-daan { stroke: var(--c-moss); stroke-width: 4; fill: none; stroke-dasharray: 2 0; opacity: 0.9; }
.mv-punt { fill: var(--c-sunflower); stroke: var(--c-ink); stroke-width: 2; }
.mv-nieuw { fill: var(--c-cream); stroke: var(--c-ink); stroke-width: 3; }
.mv-fout { stroke-width: 4; stroke-linecap: round; }
.mv-fout.is-noor { stroke: var(--c-forest); }
.mv-fout.is-daan { stroke: var(--c-moss); stroke-dasharray: 4 3; }
.mv-zij { font-size: 22px; padding-top: 8px; }
.mv-kop, .mv-rij { display: grid; grid-template-columns: 1fr 78px 78px; gap: 6px; align-items: center; border-bottom: 1px solid var(--c-sage); padding: 4px 0; }
.mv-kop { font-size: 16px; color: var(--c-moss); border-bottom: 2px solid var(--c-forest); }
.mv-rij b { font-variant-numeric: tabular-nums; text-align: center; color: var(--c-forest); min-height: 1.4em; }
.mv-rij.is-uit { border-bottom: 1px dashed var(--c-muted); }
.mv-rij.is-uit span, .mv-rij.is-uit b { color: var(--c-muted); font-weight: 400; }
.mv-rij.is-noor span { color: var(--c-forest); font-weight: 700; }
.mv-rij.is-daan span { color: var(--c-moss); font-weight: 700; }
.slidev-layout p.mv-uitleg { font-size: 22px; margin-top: 12px; min-height: 3em; }
@container dia (max-width: 700px) {
  .mv { grid-template-columns: 1fr; }
  .mv-plot { width: 100%; }
  .mv-tik { font-size: 17px; }
}
</style>
