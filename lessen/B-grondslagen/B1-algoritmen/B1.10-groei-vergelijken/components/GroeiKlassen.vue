<script setup lang="ts">
/**
 * De groeiklassen O(1), O(log n), O(n), O(n²) en O(2ⁿ) als krommen (stap 1 tot en met 5), en
 * waarom constanten wegvallen: 3n² + 50n tegen n² (stap 6) en de verhouding van die twee die bij
 * grote n bijna 3 wordt (stap 7). Het beeld hangt alleen af van het kliknummer.
 *
 *   <GroeiKlassen />        zet `clicks: 7` op de slide
 */
import { computed, inject, ref, type Ref, useId } from 'vue'
import { useStap } from '../../../../../addon/gedeeld/stap'

const knipId = `gk-clip-${useId()}`

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const STAPPEN = 7
const stap = useStap(props, () => STAPPEN)

interface Kromme { naam: string; kleur: string; f: (n: number) => number }
const klassen: Kromme[] = [
  { naam: 'O(1)', kleur: '#8a8f87', f: () => 1 },
  { naam: 'O(log n)', kleur: '#4a4880', f: n => Math.log2(n) },
  { naam: 'O(n)', kleur: '#1f1d52', f: n => n },
  { naam: 'O(n²)', kleur: '#f2b705', f: n => n * n },
  { naam: 'O(2ⁿ)', kleur: '#d62828', f: n => 2 ** n },
]
const MET_CONSTANTE = (n: number) => 3 * n * n + 50 * n
const KWADRAAT = (n: number) => n * n

const B = 520
const H = 250
const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
// Smal scherm: de grafiek is smaller dan de tekening, dus de letters groeien mee (op 960 breed: de oude maten).
const L = computed(() => (stageBreedte.value < 700 ? 66 : 44))
const asPx = computed(() => Math.max(12, Math.ceil(16.5 / Math.min(1, (stageBreedte.value - 40) / B))))
const T = 10
const nMax = computed(() => (stap.value >= 6 ? 40 : 12))
const yMax = computed(() => (stap.value >= 6 ? 7000 : 64))
const x = (n: number) => L.value + (n / nMax.value) * (B - L.value - 10)
const y = (w: number) => T + (1 - Math.min(w, yMax.value * 1.5) / yMax.value) * (H - T - 22)
function pad(f: (n: number) => number): string {
  const delen = 160
  const punten: string[] = []
  for (let i = 0; i <= delen; i++) {
    const n = 1 + (i / delen) * (nMax.value - 1)
    punten.push(`${x(n).toFixed(1)},${y(f(n)).toFixed(1)}`)
  }
  return `M ${punten.join(' L ')}`
}
const zichtbaar = computed(() => (stap.value >= 6 ? [] : klassen.slice(0, stap.value)))
const yMarks = computed(() => (stap.value >= 6 ? [0, 2000, 4000, 6000] : [0, 16, 32, 48, 64]))
const xMarks = computed(() => (stap.value >= 6 ? [0, 10, 20, 30, 40] : [0, 3, 6, 9, 12]))

const NS = [1, 10, 100, 1000, 10000]
const rijen = NS.map(n => ({ n, a: MET_CONSTANTE(n), b: KWADRAAT(n), r: MET_CONSTANTE(n) / KWADRAAT(n) }))
const getal = (v: number) => v.toLocaleString('nl-NL')
const komma = (v: number) => v.toFixed(2).replace('.', ',')

const tekst = computed(() => {
  switch (stap.value) {
    case 0: return 'Een algoritme heeft meer of minder stappen nodig naarmate de invoer groter wordt. Op de horizontale as staat n, de grootte van de invoer. Op de verticale as het aantal stappen. We zetten vijf soorten groei in de grafiek.'
    case 1: return 'O(1): constant. Het aantal stappen blijft gelijk, hoe groot n ook is. Bijvoorbeeld het eerste element van een lijst pakken.'
    case 2: return 'O(log n): logaritmisch. Bij elke verdubbeling van n komt er één stap bij. Dat is binair zoeken: de kromme stijgt nauwelijks.'
    case 3: return 'O(n): lineair. Twee keer zoveel invoer is twee keer zoveel stappen, zoals bij lineair zoeken. Een rechte lijn.'
    case 4: return 'O(n²): kwadratisch. Twee keer zoveel invoer is vier keer zoveel stappen, zoals bij sorteren met twee lussen in elkaar. De kromme schiet snel omhoog.'
    case 5: return 'O(2ⁿ): exponentieel. Elke keer dat n met 1 toeneemt, verdubbelen de stappen. Al bij n = 7 is dat meer dan 100 stappen: de kromme verlaat de grafiek bijna meteen.'
    case 6: return 'Waarom schrijf je O(n²) en niet O(3n² + 50n)? Hier staan beide krommen: 3n² + 50n en n². Ze lijken op elkaar: dezelfde vorm, de bovenste ligt gewoon hoger.'
    default: return `Deel het aantal stappen van 3n² + 50n door n². Bij n = 10 is dat ${komma(rijen[1].r)}, bij n = 10.000 al ${komma(rijen[4].r)}: bijna 3, en het blijft daar. Alleen de constante 3 blijft over en die telt niet mee, dus beide zijn O(n²).`
  }
})
</script>

<template>
  <div class="gk">
    <div class="gk-boven">
      <svg :viewBox="`0 0 ${B} ${H}`" class="gk-svg" :style="{ '--gk-as': asPx + 'px', '--gk-n': Math.max(14, asPx) + 'px' }" role="img" aria-label="Grafiek van het aantal stappen tegen n">
        <defs><clipPath :id="knipId"><rect :x="L" :y="T" :width="B - L - 4" :height="H - T - 22" /></clipPath></defs>
        <g class="gk-as">
          <line :x1="L" :y1="H - 22" :x2="B - 4" :y2="H - 22" />
          <line :x1="L" :y1="T" :x2="L" :y2="H - 22" />
          <template v-for="m in yMarks" :key="`y${m}`">
            <line :x1="L" :y1="y(m)" :x2="B - 4" :y2="y(m)" class="gk-raster" />
            <text :x="L - 6" :y="y(m) + 4" text-anchor="end">{{ m }}</text>
          </template>
          <text v-for="m in xMarks" :key="`x${m}`" :x="x(m)" :y="H - 6" text-anchor="middle">{{ m }}</text>
          <text :x="B - 8" :y="H - 28" text-anchor="end" class="gk-n">n</text>
        </g>
        <g :clip-path="`url(#${knipId})`">
          <path v-for="k in zichtbaar" :key="k.naam" :d="pad(k.f)" fill="none" :stroke="k.kleur" stroke-width="3.5" stroke-linecap="round" />
          <template v-if="stap >= 6">
            <path :d="pad(MET_CONSTANTE)" fill="none" stroke="#d62828" stroke-width="3.5" />
            <path :d="pad(KWADRAAT)" fill="none" stroke="var(--c-sunflower)" stroke-width="3.5" />
          </template>
        </g>
      </svg>
      <div class="gk-legenda" v-if="stap < 6">
        <span v-for="k in klassen" :key="k.naam" class="gk-item" :class="{ 'is-uit': !zichtbaar.includes(k) }"><i :style="{ background: k.kleur }" />{{ k.naam }}</span>
      </div>
      <div class="gk-legenda" v-else>
        <span class="gk-item"><i style="background: #d62828" />3n² + 50n</span>
        <span class="gk-item"><i style="background: var(--c-sunflower)" />n²</span>
      </div>
    </div>
    <table v-if="stap >= 7" class="gk-tabel">
      <thead><tr><th>n</th><th>3n² + 50n</th><th>n²</th><th>verhouding</th></tr></thead>
      <tbody>
        <tr v-for="r in rijen" :key="r.n"><td>{{ getal(r.n) }}</td><td>{{ getal(r.a) }}</td><td>{{ getal(r.b) }}</td><td><b>{{ komma(r.r) }}</b></td></tr>
      </tbody>
    </table>
    <p class="gk-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.gk { width: 100%; max-width: 880px; }
.gk-boven { display: grid; grid-template-columns: 1fr 150px; gap: 12px; align-items: center; }
.gk-svg { width: 100%; height: auto; max-height: 260px; }
.gk-as line { stroke: color-mix(in srgb, var(--c-ink) 50%, transparent); stroke-width: 1.5; }
.gk-as .gk-raster { stroke: color-mix(in srgb, var(--c-ink) 10%, transparent); }
.gk-as text { font-size: var(--gk-as, 12px); fill: color-mix(in srgb, var(--c-ink) 70%, transparent); }
.gk-as .gk-n { font-weight: 800; font-size: var(--gk-n, 14px); }
.gk-legenda { display: grid; gap: 6px; font-size: 18px; font-weight: 700; }
.gk-item { display: flex; align-items: center; gap: 8px; transition: opacity 300ms ease; }
.gk-item.is-uit { color: var(--c-muted); text-decoration: line-through; }
.gk-item.is-uit i { opacity: 0.35; }
.gk-legenda i { width: 22px; height: 6px; border-radius: 3px; display: inline-block; }
.gk-tabel { border-collapse: collapse; margin: 6px 0 0; font-size: 16px; font-variant-numeric: tabular-nums; }
.gk-tabel th, .gk-tabel td { padding: 3px 14px; text-align: right; border-bottom: 1px solid color-mix(in srgb, var(--c-ink) 12%, transparent); }
.gk-tekst { margin: 8px 0 0; font-size: 19px; line-height: 1.4; min-height: 4.2em; }
@container dia (max-width: 700px) { .gk-boven { grid-template-columns: 1fr; } .gk-svg { max-height: none; } .gk-legenda { grid-template-columns: repeat(2, auto); justify-content: start; gap: 6px 24px; } }
@media (prefers-reduced-motion: reduce) { .gk-item { transition: none; } }
@media (max-width: 640px) { .gk-boven { grid-template-columns: 1fr; } .gk-tekst { font-size: 17px; } }
</style>
