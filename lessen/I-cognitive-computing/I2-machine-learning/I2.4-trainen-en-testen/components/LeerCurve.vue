<script setup lang="ts">
/**
 * De fout van een getrainde lijn op de trainingsdata en op nieuwe data, voor steeds meer
 * trainingsvoorbeelden. Eén klik per aantal voorbeelden; het laatste klik laat de kloof zien.
 * De getallen zijn het gemiddelde van 30 keer trainen met telkens andere voorbeelden
 * (zie het Python-programma in werkblad opdracht 6). Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal rijen in `data` (standaard 6).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

/** [aantal voorbeelden, fout op training, fout op nieuw] */
const props = withDefaults(defineProps<{
  data?: [number, number, number][]
  at?: number
}>(), {
  data: () => [[2, 0.03, 1.41], [4, 0.14, 0.59], [8, 0.25, 0.4], [16, 0.3, 0.35], [32, 0.31, 0.33], [64, 0.33, 0.32]],
  at: 1,
})

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.data.length))
const n = computed(() => props.data.length)

const W = 560
const H = 300
const L = 56
const R = 20
const T = 14
const B = 50
const px = (i: number) => L + (i / (n.value - 1)) * (W - L - R)
const py = (v: number) => H - B - (v / 1.5) * (H - T - B)
const nl = (v: number) => v.toFixed(2).replace('.', ',')

const treinPad = computed(() => props.data.slice(0, stap.value).map((d, i) => `${i ? 'L' : 'M'}${px(i)},${py(d[1])}`).join(' '))
const nieuwPad = computed(() => props.data.slice(0, stap.value).map((d, i) => `${i ? 'L' : 'M'}${px(i)},${py(d[2])}`).join(' '))
const laatste = computed(() => (stap.value ? props.data[stap.value - 1] : null))
</script>

<template>
  <div class="lc">
    <svg :viewBox="`0 0 ${W} ${H}`" class="lc-plot" role="img" aria-label="De fout op trainingsdata en op nieuwe data voor steeds meer voorbeelden">
      <line :x1="L" :y1="py(0)" :x2="W - R" :y2="py(0)" class="lc-as" />
      <line :x1="L" :y1="py(0)" :x2="L" :y2="py(1.5)" class="lc-as" />
      <text v-for="t in [0, 0.5, 1, 1.5]" :key="'y' + t" :x="L - 8" :y="py(t) + 5" class="lc-tik" text-anchor="end">{{ String(t).replace('.', ',') }}</text>
      <text v-for="(d, i) in data" :key="'x' + i" :x="px(i)" :y="py(0) + 22" class="lc-tik" text-anchor="middle">{{ d[0] }}</text>
      <text :x="(L + W - R) / 2" :y="H - 6" class="lc-label" text-anchor="middle">aantal voorbeelden om op te trainen</text>
      <line :x1="L" :x2="W - R" :y1="py(0.33)" :y2="py(0.33)" class="lc-ruis" />
      <path v-if="stap" :d="nieuwPad" class="lc-nieuw" />
      <path v-if="stap" :d="treinPad" class="lc-train" />
      <g v-for="(d, i) in data.slice(0, stap)" :key="'p' + i">
        <circle :cx="px(i)" :cy="py(d[2])" r="7" class="lc-pn" />
        <circle :cx="px(i)" :cy="py(d[1])" r="7" class="lc-pt" />
      </g>
    </svg>
    <div class="lc-zij">
      <div class="lc-leg"><span class="lc-blok is-train" />bekende voorbeelden</div>
      <div class="lc-leg"><span class="lc-blok is-nieuw" />nieuwe voorbeelden</div>
      <div class="lc-leg"><span class="lc-blok is-ruis" />ondergrens: ruis (0,33)</div>
      <div v-if="laatste" class="lc-getal">
        {{ laatste[0] }} voorbeelden
        <b>{{ nl(laatste[1]) }}</b> tegen <b>{{ nl(laatste[2]) }}</b>
      </div>
      <p v-if="laatste" class="lc-kloof">Kloof: {{ nl(Math.abs(laatste[2] - laatste[1])) }}</p>
    </div>
  </div>
</template>

<style>
.lc { display: grid; grid-template-columns: 560px 1fr; gap: 12px 24px; align-items: start; }
.lc-plot { width: 560px; height: auto; }
.lc-as { stroke: var(--c-moss); stroke-width: 2; }
.lc-tik, .lc-label { fill: var(--c-moss); font-size: 15px; font-family: var(--f-sans); }
.lc-ruis { stroke: var(--c-moss); stroke-width: 2; stroke-dasharray: 5 5; }
.lc-train { stroke: var(--c-forest); stroke-width: 5; fill: none; stroke-linejoin: round; }
.lc-nieuw { stroke: var(--c-ink); stroke-width: 5; fill: none; stroke-dasharray: 9 6; stroke-linejoin: round; }
.lc-pt { fill: var(--c-sunflower); stroke: var(--c-ink); stroke-width: 2; }
.lc-pn { fill: var(--c-cream); stroke: var(--c-ink); stroke-width: 3; }
.lc-zij { font-size: 20px; display: flex; flex-direction: column; gap: 10px; padding-top: 8px; }
.lc-leg { display: flex; align-items: center; gap: 8px; }
.lc-blok { width: 26px; height: 0; border-top: 5px solid var(--c-forest); }
.lc-blok.is-nieuw { border-top: 5px dashed var(--c-ink); }
.lc-blok.is-ruis { border-top: 2px dashed var(--c-moss); }
.lc-getal { font-size: 22px; margin-top: 10px; }
.lc-getal b { font-size: 26px; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.slidev-layout p.lc-kloof { font-size: 26px; font-weight: 700; margin: 0; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .lc { grid-template-columns: 1fr; }
  .lc-plot { width: 100%; }
  .lc-tik, .lc-label { font-size: 20px; }
}
</style>
