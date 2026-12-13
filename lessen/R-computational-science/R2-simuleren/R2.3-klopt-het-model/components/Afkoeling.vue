<script setup lang="ts">
/**
 * Een kop thee koelt af: de metingen (met een programma gemaakt, zie het lesplan) als punten, en daarbij
 * een of meer modellen als lijn. Het beeld hangt alleen af van het kliknummer: stappen[klik]
 * zegt wat er te zien is. Zet `clicks:` op de slide gelijk aan stappen.length - 1.
 *
 *   <Afkoeling :stappen="[{ punten: 'alle' }, { punten: 'alle', modellen: [{ k: 0.02, kleur: 'bos' }] }]" />
 *
 * Een stap kan hebben:
 * - punten: 'geen' | 'alle' | 'afstellen' (eerste zeven, de rest licht) | 'toets' (beide groepen, andere kleur)
 * - modellen: [{ k, kleur: 'bos' | 'zon' }]
 * - gaten: k van het model waarvan de afwijkingen als streepjes worden getekend
 * - getallen: true zet het verschil (model min meting) bij elk streepje
 * - afw: true toont onder de grafiek de gemiddelde afwijking van elk model
 * - afwDeel: 'afstellen' | 'toets' | 'alle' (welke punten meetellen, standaard alle)
 * - glas: true gebruikt de metingen van het glas in plaats van de mok
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Stap {
  punten?: 'geen' | 'alle' | 'afstellen' | 'toets'
  modellen?: { k: number; kleur: 'bos' | 'zon' }[]
  gaten?: number
  getallen?: boolean
  afw?: boolean
  afwDeel?: 'alle' | 'afstellen' | 'toets'
  glas?: boolean
}
const props = defineProps<{ stappen: Stap[] }>()
const { $clicks } = useSlideContext()

const KAMER = 20
const BEGIN = 90
const minuten = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60]
const mok = [90.0, 80.0, 72.0, 65.5, 60.0, 55.0, 51.0, 46.5, 43.5, 41.5, 38.5, 36.5, 33.5]
const glas = [90.0, 77.0, 67.0, 58.5, 51.5, 45.5, 41.5, 37.5, 34.0, 31.5, 29.0, 27.0, 26.0]

function model(k: number): number[] {
  let temp = BEGIN
  const lijst = [temp]
  for (let m = 1; m <= 60; m++) {
    temp = temp - k * (temp - KAMER)
    lijst.push(temp)
  }
  return lijst
}

const stap = computed<Stap>(() => props.stappen[Math.min(Math.max($clicks.value ?? 0, 0), props.stappen.length - 1)] ?? {})
const metingen = computed(() => (stap.value.glas ? glas : mok))

// tekenvlak
const vb = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => vb.value < 700)
// Narrow stage (/vis/ on a phone): a narrower drawing, so the text keeps its size.
const B = computed(() => (smal.value ? 430 : 780))
const H = 340, L = 56, R = 16, T = 26, O = 52
const x = (t: number) => L + (t / 60) * (B.value - L - R)
const y = (g: number) => T + ((100 - g) / 80) * (H - T - O)
const lijn = (k: number) => model(k).map((g, t) => `${x(t).toFixed(1)},${y(g).toFixed(1)}`).join(' ')
const nl = (g: number, d = 1) => g.toFixed(d).replace('.', ',')

const kleur = (naam: string) => (naam === 'zon' ? 'var(--c-sunflower)' : 'var(--c-forest)')

function gemAfw(k: number, deel: string | undefined) {
  const m = model(k)
  const idx = minuten.map((_, i) => i).filter((i) => (deel === 'afstellen' ? i < 7 : deel === 'toets' ? i >= 7 : true))
  let tot = 0
  for (const i of idx) tot += Math.abs(m[minuten[i]] - metingen.value[i])
  return tot / idx.length
}

const gaten = computed(() => {
  if (stap.value.gaten === undefined) return []
  const m = model(stap.value.gaten)
  return minuten.map((t, i) => ({ t, model: m[t], meting: metingen.value[i], verschil: m[t] - metingen.value[i] }))
})
const puntKleur = (i: number) => {
  const p = stap.value.punten
  if (p === 'afstellen') return i < 7 ? 'var(--c-ink)' : 'var(--c-sage)'
  if (p === 'toets') return i < 7 ? 'var(--c-sage)' : 'var(--c-ink)'
  return 'var(--c-ink)'
}
const yTikken = [20, 40, 60, 80, 100]
const xTikken = [0, 10, 20, 30, 40, 50, 60]
</script>

<template>
  <div class="afk">
    <svg :viewBox="`0 0 ${B} ${H}`" class="afk-svg" role="img" aria-label="Metingen van een afkoelende kop thee met een of meer modellen">
      <g class="afk-as">
        <line v-for="g in yTikken" :key="'yl' + g" :x1="L" :x2="B - R" :y1="y(g)" :y2="y(g)" />
        <text v-for="g in yTikken" :key="'yt' + g" :x="L - 8" :y="y(g) + 6" text-anchor="end">{{ g }}</text>
        <text v-for="t in xTikken" :key="'xt' + t" :x="x(t)" :y="H - O + 24" text-anchor="middle">{{ t }}</text>
        <text :x="B - R" :y="H - 6" text-anchor="end" class="afk-aslabel">minuten</text>
        <text :x="L - 8" :y="14" class="afk-aslabel">graden Celsius</text>
      </g>
      <line :x1="L" :x2="B - R" :y1="y(KAMER)" :y2="y(KAMER)" class="afk-kamer" />
      <text :x="L + 8" :y="y(KAMER) - 8" class="afk-aslabel">kamer: 20</text>

      <g v-for="(m, i) in stap.modellen ?? []" :key="'m' + m.k">
        <polyline :points="lijn(m.k)" fill="none" :stroke="kleur(m.kleur)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      </g>

      <g v-for="(g, i) in gaten" :key="'g' + i">
        <line :x1="x(g.t)" :x2="x(g.t)" :y1="y(g.model)" :y2="y(g.meting)" class="afk-gat" />
        <text
          v-if="stap.getallen && g.t > 0"
          :x="x(g.t)" :y="Math.min(y(g.model), y(g.meting)) - 10"
          text-anchor="middle" class="afk-getal"
        >{{ g.verschil > 0 ? '+' : '' }}{{ nl(g.verschil) }}</text>
      </g>

      <g v-if="stap.punten && stap.punten !== 'geen'">
        <circle v-for="(t, i) in minuten" :key="'p' + i" :cx="x(t)" :cy="y(metingen[i])" r="7" :fill="puntKleur(i)" />
      </g>
      <line v-if="stap.punten === 'afstellen' || stap.punten === 'toets'" :x1="(x(30) + x(35)) / 2" :x2="(x(30) + x(35)) / 2" :y1="T" :y2="H - O" class="afk-grens" />
    </svg>

    <div v-if="stap.afw && stap.modellen" class="afk-afw">
      <div v-for="m in stap.modellen" :key="'a' + m.k" class="afk-afwrij">
        <span class="afk-streep" :style="{ background: kleur(m.kleur) }" />
        <span>factor {{ nl(m.k, 3) }}</span>
        <b>gemiddelde afwijking {{ nl(gemAfw(m.k, stap.afwDeel)) }} graden</b>
      </div>
    </div>
  </div>
</template>

<style>
.afk { margin-top: 6px; }
.afk-svg { width: 100%; max-height: 340px; display: block; }
.afk-as line { stroke: var(--c-sage); stroke-width: 1.5; }
.afk-as text { font-size: 17px; fill: var(--c-moss); font-family: var(--f-sans); }
.afk-as .afk-aslabel, .afk-aslabel { font-size: 16px; fill: var(--c-moss); font-family: var(--f-sans); }
.afk-kamer { stroke: var(--c-moss); stroke-width: 2; stroke-dasharray: 6 6; }
.afk-gat { stroke: var(--c-moss); stroke-width: 4; stroke-linecap: round; opacity: 0.75; }
.afk-getal { font-size: 16px; font-weight: 700; fill: var(--c-ink); font-family: var(--f-sans); }
.afk-grens { stroke: var(--c-moss); stroke-width: 2; stroke-dasharray: 4 6; }
.afk-afw { display: flex; flex-direction: column; gap: 6px; margin-top: 4px; font-size: 22px; }
.afk-afwrij { display: flex; align-items: center; gap: 14px; }
.afk-streep { display: inline-block; width: 38px; height: 6px; border-radius: 3px; }
@container dia (max-width: 700px) {
.afk-afwrij { flex-wrap: wrap; gap: 4px 14px; }
.afk-afw { font-size: 18px; }
}
</style>
