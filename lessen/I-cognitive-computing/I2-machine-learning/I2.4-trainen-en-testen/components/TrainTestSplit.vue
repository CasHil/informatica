<script setup lang="ts">
/**
 * Trainen en testen met een schuifbalk. Veertig leerlingen (uren geoefend, cijfer) liggen in
 * vaste, willekeurige volgorde. De schuif bepaalt hoeveel van hen als trainingsdata dienen:
 * een kromme lijn leert alleen van die punten (volle stippen) en wordt daarna getest op de rest
 * (open stippen). Onder de grafiek staat de gemiddelde fout op beide delen, berekend uit de
 * lijn en de punten. Met `graad` bepaal je hoe buigzaam de lijn is.
 *
 *   <TrainTestSplit />            geen klikken nodig
 *   <TrainTestSplit :graad="2" />
 */
import { computed, ref, useId } from 'vue'

const knipId = `tt-knip-${useId()}`
const schuifId = `tt-s-${useId()}`

const props = withDefaults(defineProps<{ graad?: number }>(), { graad: 6 })

// A fixed, repeatable "random" data set: the same 40 students every time.
let seed = 12345
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296 }
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd())
interface Punt { x: number; y: number }
const N = 40
const ALLE: Punt[] = []
for (let i = 0; i < N; i++) {
  const x = 10 * rnd()
  ALLE.push({ x, y: Math.min(10, Math.max(1, 3 + 6 * (1 - Math.exp(-0.45 * x)) + 0.9 * gauss())) })
}
for (let i = N - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ALLE[i], ALLE[j]] = [ALLE[j], ALLE[i]] }

type Stelsel = { A: number[][]; b: number[] }
const nullen = (n: number) => Array.from({ length: n }, () => 0)

function stelOp(punten: Punt[], n: number): Stelsel {
  const A = Array.from({ length: n }, () => nullen(n))
  const b = nullen(n)
  for (const p of punten) {
    const t = p.x / 5 - 1
    const f = Array.from({ length: n }, (_, k) => t ** k)
    f.forEach((fi, i) => {
      b[i] += fi * p.y
      f.forEach((fj, j) => { A[i][j] += fi * fj })
    })
  }
  for (let i = 0; i < n; i++) A[i][i] += 1e-4
  return { A, b }
}

function grootsteRij(A: number[][], c: number) {
  let m = c
  for (let r = c + 1; r < A.length; r++) if (Math.abs(A[r][c]) > Math.abs(A[m][c])) m = r
  return m
}

function veeg({ A, b }: Stelsel) {
  const n = b.length
  for (let c = 0; c < n; c++) {
    const m = grootsteRij(A, c)
    ;[A[c], A[m]] = [A[m], A[c]]; [b[c], b[m]] = [b[m], b[c]]
    for (let r = c + 1; r < n; r++) {
      const q = A[r][c] / A[c][c]
      for (let k = c; k < n; k++) A[r][k] -= q * A[c][k]
      b[r] -= q * b[c]
    }
  }
}

function pas(punten: Punt[], graad: number): number[] {
  const n = graad + 1
  const { A, b } = stelOp(punten, n)
  veeg({ A, b })
  const w = nullen(n)
  for (let i = n - 1; i >= 0; i--) {
    let s = b[i]
    for (let k = i + 1; k < n; k++) s -= A[i][k] * w[k]
    w[i] = s / A[i][i]
  }
  return w
}
const voorspel = (w: number[], x: number) => w.reduce((s, c, k) => s + c * (x / 5 - 1) ** k, 0)
const fout = (w: number[], p: Punt[]) => (p.length ? p.reduce((s, q) => s + (voorspel(w, q.x) - q.y) ** 2, 0) / p.length : NaN)

const procent = ref(50)
const nTrain = computed(() => Math.round((N * procent.value) / 100))
const train = computed(() => ALLE.slice(0, nTrain.value))
const test = computed(() => ALLE.slice(nTrain.value))
const graad = computed(() => Math.max(1, Math.min(8, Math.round(props.graad))))
const w = computed(() => pas(train.value, graad.value))
const foutTrain = computed(() => fout(w.value, train.value))
const foutTest = computed(() => fout(w.value, test.value))

const W = 560, H = 300, L = 44, R = 14, T = 10, B = 44
const px = (x: number) => L + (x / 10) * (W - L - R)
const py = (y: number) => H - B - (y / 10) * (H - T - B)
const lijn = computed(() => {
  const d: string[] = []
  for (let i = 0; i <= 80; i++) { const x = (i / 80) * 10; d.push(`${i ? 'L' : 'M'}${px(x).toFixed(1)},${py(voorspel(w.value, x)).toFixed(1)}`) }
  return d.join(' ')
})
const nl = (v: number) => v.toFixed(2).replace('.', ',')
const tekst = computed(() => {
  const a = `De lijn leert van ${nTrain.value} leerlingen (volle stippen) en wordt getest op ${test.value.length} andere (open stippen). `
  const f = `Fout op wat hij leerde: ${nl(foutTrain.value)}. Fout op nieuwe leerlingen: ${nl(foutTest.value)}. `
  const kloof = foutTest.value / foutTrain.value
  if (kloof > 2) return a + f + 'De lijn past veel beter op wat hij kent dan op wat nieuw is: hij heeft het toeval in die paar punten meegeleerd.'
  if (kloof > 1.3) return a + f + 'De fout op nieuwe leerlingen is merkbaar groter dan op de bekende. Een model scoort op zijn eigen voorbeelden altijd te mooi.'
  return a + f + 'De twee fouten liggen dicht bij elkaar: de lijn doet op nieuwe leerlingen ongeveer wat hij op de bekende deed.'
})
</script>

<template>
  <div class="tt">
    <svg :viewBox="`0 0 ${W} ${H}`" class="tt-plot" role="img" aria-label="Punten van leerlingen met de lijn die van een deel ervan leerde">
      <defs><clipPath :id="knipId"><rect :x="L" :y="T" :width="W - L - R" :height="H - B - T" /></clipPath></defs>
      <line :x1="L" :y1="py(0)" :x2="W - R" :y2="py(0)" class="tt-as" />
      <line :x1="L" :y1="py(0)" :x2="L" :y2="py(10)" class="tt-as" />
      <text v-for="t in [0, 2, 4, 6, 8, 10]" :key="'y' + t" :x="L - 8" :y="py(t) + 5" class="tt-tik" text-anchor="end">{{ t }}</text>
      <text v-for="t in [0, 2, 4, 6, 8, 10]" :key="'x' + t" :x="px(t)" :y="py(0) + 20" class="tt-tik" text-anchor="middle">{{ t }}</text>
      <text :x="(L + W - R) / 2" :y="H - 6" class="tt-label" text-anchor="middle">uren geoefend per week</text>
      <text :x="12" :y="(T + H - B) / 2" class="tt-label" text-anchor="middle" :transform="`rotate(-90 12 ${(T + H - B) / 2})`">cijfer</text>
      <g :clip-path="`url(#${knipId})`">
        <path :d="lijn" class="tt-lijn" />
      </g>
      <circle v-for="(p, i) in test" :key="'t' + i" :cx="px(p.x)" :cy="py(p.y)" r="6" class="tt-test" />
      <circle v-for="(p, i) in train" :key="'r' + i" :cx="px(p.x)" :cy="py(p.y)" r="5.5" class="tt-train" />
    </svg>
    <div class="tt-schuif">
      <label :for="schuifId">Voor trainen: <strong>{{ procent }}%</strong> van de leerlingen ({{ nTrain }} van {{ N }}), voor testen {{ 100 - procent }}% ({{ N - nTrain }})</label>
      <input :id="schuifId" v-model.number="procent" type="range" min="10" max="90" step="10" @pointerdown.stop @click.stop>
    </div>
    <div class="tt-fouten">
      <div class="tt-fout is-train"><span>Fout op de trainingsdata</span><b>{{ nl(foutTrain) }}</b><i :style="{ width: `${Math.min(100, (foutTrain / 4) * 100)}%` }" /></div>
      <div class="tt-fout is-test"><span>Fout op de testdata</span><b>{{ nl(foutTest) }}</b><i :style="{ width: `${Math.min(100, (foutTest / 4) * 100)}%` }" /></div>
    </div>
    <p class="tt-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.tt { width: 100%; max-width: 880px; margin: 0 auto; font-family: var(--f-sans, system-ui, sans-serif); color: var(--c-ink); }
.tt-plot { width: 100%; max-width: 640px; display: block; margin: 0 auto; }
.tt-as { stroke: color-mix(in srgb, var(--c-ink) 45%, transparent); stroke-width: 1.5; }
.tt-tik { font-size: 12px; fill: color-mix(in srgb, var(--c-ink) 70%, transparent); }
.tt-label { font-size: 13px; fill: color-mix(in srgb, var(--c-ink) 80%, transparent); }
.tt-lijn { fill: none; stroke: #d62828; stroke-width: 3; }
.tt-train { fill: var(--c-forest); }
.tt-test { fill: none; stroke: #b07f00; stroke-width: 2.5; }
.tt-schuif { margin: 10px auto 0; max-width: 640px; }
.tt-schuif label { display: block; font-size: 15px; margin-bottom: 4px; }
.tt-schuif input { width: 100%; accent-color: var(--c-forest); }
.tt-fouten { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; max-width: 640px; margin: 10px auto 0; }
.tt-fout { position: relative; background: color-mix(in srgb, var(--c-ink) 5%, transparent); border-radius: 8px; padding: 6px 10px 12px; overflow: hidden; }
.tt-fout span { display: block; font-size: 13px; opacity: 0.8; }
.tt-fout b { font-size: 24px; font-variant-numeric: tabular-nums; }
.tt-fout i { position: absolute; left: 0; bottom: 0; height: 6px; transition: width 0.3s ease; }
.tt-fout.is-train i { background: var(--c-forest); }
.tt-fout.is-test i { background: #b07f00; }
.tt-tekst { margin: 12px auto 0; max-width: 640px; font-size: 16px; line-height: 1.45; min-height: 4.4em; }
@media (prefers-reduced-motion: reduce) { .tt-fout i { transition: none; } }
@container dia (max-width: 700px) {
  .tt-plot { max-width: none; }
  .tt-tik, .tt-label { font-size: 20px; }
  .tt-schuif label { font-size: 18px; }
  .tt-schuif input { height: 36px; margin: 0; }
  .tt-fout span { font-size: 16px; }
  .tt-tekst { font-size: 18px; }
}
</style>
