<script setup lang="ts">
/**
 * Dezelfde val, drie keer uitgerekend met een andere tijdstap, naast het exacte antwoord.
 * Een bal valt 2 seconden. Exact: 0,5 maal 9,8 maal 2 maal 2 is 19,6 meter. De computer rekent in
 * stappen van 1, 0,1 en 0,01 seconde: eerst verplaatst hij de bal met de snelheid van dat
 * moment, daarna wordt de snelheid groter. Elke stap tekent een extra lijn; de laatste stappen
 * zetten fout en rekenwerk naast elkaar. Alle getallen worden in het onderdeel uitgerekend.
 *
 *   <TijdstapFout />      zet `clicks: 4` op de slide
 *   Props: duur (seconden), stappen (tijdstappen die worden vergeleken)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ duur?: number; stappen?: number[]; g?: number; at?: number }>(),
  { duur: 2, stappen: () => [1, 0.1, 0.01], g: 9.8, at: 1 })
const { $clicks } = useSlideContext()
const STAPPEN = 4
const stap = computed(() => Math.min(STAPPEN, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const exact = computed(() => 0.5 * props.g * props.duur * props.duur)
const runs = computed(() => props.stappen.map((dt) => {
  const n = Math.round(props.duur / dt)
  const punten = [{ t: 0, y: 0 }]
  let y = 0, v = 0
  for (let i = 0; i < n; i++) {
    y += v * dt
    v += props.g * dt
    punten.push({ t: (i + 1) * dt, y })
  }
  const eind = punten[punten.length - 1].y
  return { dt, n, punten, eind, fout: exact.value - eind }
}))

const B = 520, H = 300, L = 56, T = 14, R = 14
const X = (t: number) => L + (t / props.duur) * (B - L - R)
const Y = (y: number) => T + (1 - y / (exact.value * 1.05)) * (H - T - 36)
const KLEUREN = ['#d62828', '#54575e', '#141517']
const echteLijn = computed(() => Array.from({ length: 61 }, (_, i) => {
  const t = (i / 60) * props.duur
  return `${i ? 'L' : 'M'}${X(t).toFixed(1)},${Y(0.5 * props.g * t * t).toFixed(1)}`
}).join(' '))
const pad = (r: { punten: { t: number; y: number }[] }) => {
  const p = r.punten.length > 60 ? r.punten.filter((_, i) => i % Math.ceil(r.punten.length / 60) === 0 || i === r.punten.length - 1) : r.punten
  return p.map((q, i) => `${i ? 'L' : 'M'}${X(q.t).toFixed(1)},${Y(q.y).toFixed(1)}`).join(' ')
}

const fmt = (x: number, d = 2) => new Intl.NumberFormat('nl-NL', { minimumFractionDigits: d, maximumFractionDigits: d }).format(x)
const fmtDt = (x: number) => new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 3 }).format(x)
const maxFout = computed(() => Math.max(...runs.value.map((r) => r.fout)))

const tekst = computed(() => {
  const s = stap.value
  const r = runs.value
  if (s === 0) return `Een bal valt ${props.duur} seconden. De blauwe lijn is het exacte antwoord: ${fmt(exact.value, 1)} meter. De computer kan de lijn niet in één keer uitrekenen. Hij rekent in tijdstappen: kleine stukjes tijd waarin hij de snelheid als constant ziet.`
  if (s <= 3) {
    const k = r[s - 1]
    const extra = s === 1 ? ' De computer rekent er maar een paar keer, dus de lijn is een grove trap.' : s === 2 ? ' Elke stap is tien keer zo klein, dus de lijn volgt de blauwe veel beter.' : ' Nog tien keer kleiner, en de lijn ligt bijna op de blauwe.'
    return `Tijdstap ${fmtDt(k.dt)} s: ${k.n} berekeningen. De bal is volgens de computer ${fmt(k.eind, 2)} m gevallen, ${fmt(k.fout, 2)} m te weinig.${extra}`
  }
  return `Elke keer een tijdstap die tien keer zo klein is: de fout wordt ongeveer tien keer zo klein (${fmt(r[0].fout, 2)} m, ${fmt(r[1].fout, 2)} m, ${fmt(r[2].fout, 3)} m), maar de computer moet tien keer zoveel rekenen (${r[0].n}, ${r[1].n}, ${r[2].n} berekeningen). Nauwkeuriger kost dus tijd.`
})
</script>

<template>
  <div class="tf">
    <div class="tf-rij">
      <svg :viewBox="`0 0 ${B} ${H}`" class="tf-svg" role="img" aria-label="Val van een bal: exact en met drie tijdstappen">
        <g class="tf-as">
          <template v-for="m in [0, 5, 10, 15, 20]" :key="m">
            <line :x1="L" :x2="B - R" :y1="Y(m)" :y2="Y(m)" class="tf-raster" />
            <text :x="L - 6" :y="Y(m) + 5" text-anchor="end">{{ m }} m</text>
          </template>
          <text v-for="t in [0, 1, 2]" :key="t" :x="X(t)" :y="H - 14" text-anchor="middle">{{ t }} s</text>
        </g>
        <path :d="echteLijn" class="tf-echt" />
        <template v-for="(r, i) in runs" :key="r.dt">
          <path v-if="stap >= i + 1" :d="pad(r)" class="tf-lijn" :style="{ stroke: KLEUREN[i], opacity: stap === 4 || stap === i + 1 ? 1 : 0.35 }" />
        </template>
        <text :x="X(props.duur) - 6" :y="Y(exact) - 8" text-anchor="end" class="tf-label">exact: {{ fmt(exact, 1) }} m</text>
      </svg>
      <div v-if="stap >= 1" class="tf-tabel">
        <div class="tf-kop"><span>tijdstap</span><span>berekeningen</span><span>fout</span></div>
        <div v-for="(r, i) in runs" :key="r.dt" v-show="stap >= i + 1" class="tf-regel" :class="{ 'is-nu': stap === i + 1 }">
          <span><i :style="{ background: KLEUREN[i] }" />{{ fmtDt(r.dt) }} s</span>
          <span>{{ r.n }}</span>
          <span>{{ fmt(r.fout, r.fout < 0.5 ? 3 : 2) }} m<em v-if="stap >= 4"><b :style="{ width: `${(r.fout / maxFout) * 100}%`, background: KLEUREN[i] }" /></em></span>
        </div>
      </div>
    </div>
    <p class="tf-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.tf { width: 860px; max-width: 100%; margin-top: 4px; }
.tf-rij { display: flex; gap: 14px; align-items: flex-start; }
.tf-svg { width: 520px; flex: none; max-width: 100%; }
.tf-as text { font-size: 15px; fill: color-mix(in srgb, var(--c-ink) 65%, transparent); }
.tf-raster { stroke: color-mix(in srgb, var(--c-ink) 10%, transparent); stroke-width: 1; }
.tf-echt { fill: none; stroke: var(--c-sunflower); stroke-width: 6; opacity: 0.9; }
.tf-lijn { fill: none; stroke-width: 3; transition: opacity 0.3s ease; }
.tf-label { font-size: 16px; font-weight: 700; fill: var(--c-ink); }
.tf-tabel { flex: 1; min-width: 0; font-size: 17px; margin-top: 14px; }
.tf-kop, .tf-regel { display: grid; grid-template-columns: 1.1fr 1fr 1.3fr; gap: 6px; padding: 6px 8px; align-items: center; }
.tf-kop { font-size: 14px; font-weight: 700; color: var(--c-moss); }
.tf-regel { background: var(--c-sage); border-radius: var(--r-sm); margin-top: 6px; color: var(--c-ink); }
.tf-regel.is-nu { background: var(--c-sunflower); }
.tf-regel i { display: inline-block; width: 12px; height: 12px; border-radius: 50%; margin-right: 6px; }
.tf-regel em { display: block; height: 8px; margin-top: 3px; }
.tf-regel em b { display: block; height: 100%; border-radius: 4px; }
.tf-tekst { margin: 10px 0 0; font-size: 19px; line-height: 1.4; min-height: 4.3em; }
@media (max-width: 700px) { .tf-rij { flex-direction: column; } }
@container dia (max-width: 700px) {
.tf-svg { width: 100%; }
.tf-as text { font-size: 18px; }
.tf-label { font-size: 18px; }
.tf-kop { font-size: 16px; }
}
@container dia (max-width: 700px) {
.tf-label { font-size: 21px; }
}
@container dia (max-width: 700px) {
.tf-as text { font-size: 19px; }
}
</style>
