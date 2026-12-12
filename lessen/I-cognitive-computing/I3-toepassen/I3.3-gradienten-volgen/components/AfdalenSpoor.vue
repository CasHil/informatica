<script setup lang="ts">
/**
 * Dalen over de foutkromme van één knop a (b staat vast op 2,7), één klik per stap.
 * Elke stap: de helling meten (fout bij a + 0,01 min fout bij a, gedeeld door 0,01, afgerond
 * op een geheel getal), de stap uitrekenen (min stapgrootte maal helling) en a bijstellen
 * (afgerond op twee decimalen, zoals de klas rekent). Het beeld hangt alleen af van het
 * kliknummer.
 *
 * Eén paneel met uitleg:   <AfdalenSpoor :stapgroottes="[0.002]" />       clicks: 4
 * Drie panelen naast elkaar: <AfdalenSpoor :stapgroottes="[0.0005, 0.002, 0.006]" :uitleg="false" />   clicks: 8
 * Zet `clicks:` op de slide gelijk aan `aantal` (standaard 4 bij één paneel, 8 bij meer).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  stapgroottes?: number[]
  aantal?: number
  uitleg?: boolean
  begin?: number
  at?: number
}>(), { stapgroottes: () => [0.002], aantal: 0, uitleg: true, begin: 0, at: 1 })

const UREN = [1, 2, 3, 4, 5, 6, 7, 8]
const CIJFERS = [3.5, 4.5, 4.0, 6.0, 6.5, 6.0, 8.0, 8.5]
const fout = (a: number) => UREN.reduce((s, x, i) => s + (a * x + 2.7 - CIJFERS[i]) ** 2, 0)
const r2 = (v: number) => Math.round(v * 100) / 100

const { $clicks } = useSlideContext()
const maxStap = computed(() => props.aantal || (props.stapgroottes.length > 1 ? 8 : 4))
const n = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), maxStap.value))

interface Rij { k: number; a: number; f: number; helling?: number; stap?: number }
const paden = computed(() => props.stapgroottes.map(mu => {
  const rijen: Rij[] = [{ k: 0, a: props.begin, f: fout(props.begin) }]
  let a = props.begin
  for (let k = 1; k <= maxStap.value; k++) {
    const helling = Math.round((fout(a + 0.01) - fout(a)) / 0.01)
    const stap = -mu * helling
    a = r2(a + stap)
    rijen.push({ k, a, f: fout(a), helling, stap })
  }
  return { mu, rijen }
}))

const nl = (v: number, d = 2) => v.toFixed(d).replace('.', ',').replace('-', '−')
const groot = (v: number) => (v > 9999 ? 'enorm' : nl(v))

const W = 300, H = 220, L = 34, R = 8, T = 8, B = 28
const AMIN = -0.5, AMAX = 2.5
const px = (a: number) => L + ((a - AMIN) / (AMAX - AMIN)) * (W - L - R)
const py = (f: number) => H - B - (Math.min(f, 400) / 400) * (H - T - B)
const kromme = (() => {
  const p: string[] = []
  for (let a = AMIN; a <= AMAX + 1e-9; a += 0.05) p.push(`${px(a)},${py(fout(a))}`)
  return p.join(' ')
})()
const binnen = (a: number) => a >= AMIN && a <= AMAX
</script>

<template>
  <div class="af" :class="{ 'is-drie': paden.length > 1 }">
    <div v-for="(pad, pi) in paden" :key="pi" class="af-paneel">
      <div v-if="paden.length > 1" class="af-kop">stapgrootte <b>{{ pad.mu.toString().replace('.', ',') }}</b></div>
      <svg :viewBox="`0 0 ${W} ${H}`" class="af-plot" role="img" aria-label="Foutkromme met de bol na elke stap">
        <line :x1="L" :y1="py(0)" :x2="W - R" :y2="py(0)" class="af-as" />
        <line :x1="px(AMIN)" :y1="py(0)" :x2="px(AMIN)" :y2="py(400)" class="af-as" />
        <text v-for="t in [0, 1, 2]" :key="t" :x="px(t)" :y="py(0) + 20" class="af-tik" text-anchor="middle">{{ t }}</text>
        <polyline :points="kromme" class="af-kromme" />
        <template v-for="r in pad.rijen.slice(0, n + 1)" :key="r.k">
          <circle
            v-if="binnen(r.a)"
            :cx="px(r.a)" :cy="py(r.f)" r="7"
            class="af-bol" :class="{ 'is-nu': r.k === n }"
          />
        </template>
        <text v-if="!binnen(pad.rijen[n].a)" :x="W / 2" :y="40" class="af-buiten" text-anchor="middle">buiten beeld</text>
      </svg>
      <div class="af-stand">
        <span>na {{ n }} {{ n === 1 ? 'stap' : 'stappen' }}: a = <b>{{ nl(pad.rijen[n].a) }}</b></span>
        <span>fout <b>{{ groot(pad.rijen[n].f) }}</b></span>
      </div>
    </div>
    <div v-if="uitleg && paden.length === 1" class="af-uitleg">
      <div v-if="n === 0" class="af-begin">We staan op a = 0. De fout is {{ nl(paden[0].rijen[0].f) }}. Hoe ver, en welke kant op?</div>
      <template v-else>
        <div class="af-regel"><span>stap {{ n }}: a is nu</span><b>{{ nl(paden[0].rijen[n - 1].a) }}</b></div>
        <div class="af-regel"><span>helling (twee metingen)</span><b>{{ String(paden[0].rijen[n].helling).replace('-', '−') }}</b></div>
        <div class="af-regel"><span>stap = min {{ paden[0].mu.toString().replace('.', ',') }} maal helling</span><b>{{ nl(paden[0].rijen[n].stap!, 3) }}</b></div>
        <div class="af-regel is-nieuw"><span>nieuwe a</span><b>{{ nl(paden[0].rijen[n].a) }}</b></div>
        <div class="af-regel"><span>fout bij nieuwe a</span><b>{{ nl(paden[0].rijen[n].f) }}</b></div>
      </template>
    </div>
  </div>
</template>

<style>
.af { display: grid; grid-template-columns: 330px 1fr; gap: 20px 40px; align-items: center; margin-top: 4px; }
.af.is-drie { grid-template-columns: repeat(3, 1fr); gap: 16px; }
.af-paneel { display: flex; flex-direction: column; gap: 4px; }
.af-kop { font-size: 22px; color: var(--c-forest); }
.af-kop b { background: var(--c-sunflower); color: var(--c-ink); border-radius: var(--r-sm); padding: 0 10px; }
.af-plot { width: 100%; height: auto; }
.af-as { stroke: var(--c-moss); stroke-width: 2; }
.af-tik { fill: var(--c-moss); font-size: 12px; font-family: var(--f-sans); }
.af-kromme { fill: none; stroke: var(--c-sage); stroke-width: 4; stroke-linecap: round; }
.af-bol { fill: var(--c-forest); opacity: 0.35; }
.af-bol.is-nu { fill: var(--c-sunflower); stroke: var(--c-ink); stroke-width: 2; opacity: 1; }
.af-buiten { fill: var(--c-forest); font-size: 16px; font-weight: 700; font-family: var(--f-sans); }
.af-stand { display: flex; justify-content: space-between; font-size: 18px; }
.af.is-drie .af-stand { flex-direction: column; font-size: 16px; min-height: 2.6em; }
.af-stand b { font-variant-numeric: tabular-nums; color: var(--c-forest); }
.af-uitleg { font-size: 23px; display: flex; flex-direction: column; gap: 8px; }
.af-regel { display: flex; justify-content: space-between; border-bottom: 1px solid var(--c-sage); padding-bottom: 3px; }
.af-regel b { font-variant-numeric: tabular-nums; color: var(--c-forest); }
.af-regel.is-nieuw b { background: var(--c-sunflower); color: var(--c-ink); padding: 0 12px; border-radius: var(--r-sm); }
.af-begin { font-size: 26px; }
@container dia (max-width: 700px) {
  .af, .af.is-drie { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .af-plot { max-width: 360px; }
  .af-tik { font-size: 14px; }
  .af.is-drie .af-stand { flex-direction: row; min-height: 0; font-size: 18px; }
}
</style>
