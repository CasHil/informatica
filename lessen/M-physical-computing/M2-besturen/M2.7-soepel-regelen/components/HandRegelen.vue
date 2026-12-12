<script setup lang="ts">
/**
 * Ontdekopdracht: de klas is de regelaar. De kamer start op 15 graden. Elke ronde kiest de klas
 * een vermogen voor de verwarming; dat vermogen geldt dan 3 minuten. Na tien rondes (30 minuten)
 * staat er een score. De docent bedient de knoppen in het venster dat de klas ziet.
 */
import { computed, ref } from 'vue'
import { BUITEN, DOEL, START, komma } from './kamer'

const keuzes = [0, 25, 50, 75, 100]
const RONDES = 10, STAP = 3

// Eén punt per minuut; `gekozen` is het vermogen per ronde.
const gekozen = ref<number[]>([])

const reeks = computed(() => {
  let t = START, echt = 0
  const punten = [{ m: 0, t }]
  let m = 0
  for (const p of gekozen.value) {
    for (let i = 0; i < STAP; i++) {
      m++
      echt = echt + 0.1 * (p - echt)
      t = t + 0.01 * echt - 0.03 * (t - BUITEN)
      punten.push({ m, t })
    }
  }
  return punten
})
const klaar = computed(() => gekozen.value.length >= RONDES)
const nu = computed(() => reeks.value[reeks.value.length - 1])
// Score: gemiddelde afwijking van het doel over de laatste 15 minuten.
const afwijking = computed(() => {
  const laatste = reeks.value.slice(-15)
  return laatste.reduce((s, p) => s + Math.abs(p.t - DOEL), 0) / laatste.length
})

function kies(p: number) {
  if (klaar.value) return
  gekozen.value = [...gekozen.value, p]
}
function terug() { gekozen.value = gekozen.value.slice(0, -1) }
function opnieuw() { gekozen.value = [] }

const B = 560, H = 270, L = 48, T0 = 10
const X = (m: number) => L + (m / 30) * (B - L - 10)
const Y = (t: number) => T0 + ((24 - t) / 10) * (H - T0 - 26)
const lijn = computed(() => reeks.value.map((p, i) => `${i ? 'L' : 'M'}${X(p.m).toFixed(1)},${Y(p.t).toFixed(1)}`).join(' '))
</script>

<template>
  <div class="hr">
    <div class="hr-links">
      <svg :viewBox="`0 0 ${B} ${H + 18}`" class="hr-svg">
        <template v-for="t in [14, 16, 18, 20, 22, 24]" :key="t">
          <line :x1="L" :x2="B - 10" :y1="Y(t)" :y2="Y(t)" class="hr-raster" />
          <text :x="L - 8" :y="Y(t) + 5" text-anchor="end" class="hr-as">{{ t }}</text>
        </template>
        <template v-for="m in [0, 10, 20, 30]" :key="m">
          <text :x="X(m)" :y="H - 4" text-anchor="middle" class="hr-as">{{ m }}</text>
        </template>
        <text :x="B - 10" :y="H + 14" text-anchor="end" class="hr-as">minuten</text>
        <line :x1="L" :x2="B - 10" :y1="Y(DOEL)" :y2="Y(DOEL)" class="hr-doel" />
        <path :d="lijn" class="hr-lijn" />
        <circle :cx="X(nu.m)" :cy="Y(nu.t)" r="6" class="hr-punt" />
      </svg>
      <div class="hr-rij">
        <span v-for="(p, i) in gekozen" :key="i" class="hr-chip">{{ p }}</span>
        <span v-if="!gekozen.length" class="hr-leeg">Nog geen vermogen gekozen</span>
      </div>
    </div>
    <div class="hr-rechts">
      <div class="hr-info">
        <b>{{ komma(nu.t) }} °C</b>
        <span>na {{ nu.m }} minuten</span>
      </div>
      <p class="hr-vraag">Kies het vermogen voor de volgende drie minuten</p>
      <div class="hr-knoppen">
        <button v-for="p in keuzes" :key="p" class="les-knop" :disabled="klaar" @click="kies(p)">{{ p }}%</button>
      </div>
      <div class="hr-knoppen">
        <button class="les-knop is-stil" :disabled="!gekozen.length" @click="terug">Terug</button>
        <button class="les-knop is-stil" @click="opnieuw">Opnieuw</button>
      </div>
      <p v-if="klaar" class="hr-score">In de laatste 15 minuten wijk je gemiddeld {{ komma(afwijking) }} graden van het doel af.</p>
    </div>
  </div>
</template>

<style>
.hr { display: flex; gap: 28px; margin-top: 8px; align-items: flex-start; }
.hr-links { flex: none; width: 560px; }
.hr-svg { width: 560px; }
.hr-as { font-size: 14px; fill: var(--c-moss); font-family: var(--f-sans); }
.hr-raster { stroke: var(--c-sage); stroke-width: 1; }
.hr-doel { stroke: var(--c-forest); stroke-width: 2; stroke-dasharray: 8 6; }
.hr-lijn { fill: none; stroke: var(--c-forest); stroke-width: 4; stroke-linejoin: round; }
.hr-punt { fill: var(--c-sunflower); stroke: var(--c-forest); stroke-width: 2; }
.hr-rij { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; min-height: 32px; }
.hr-chip { background: var(--c-sage); color: var(--c-forest); border-radius: var(--r-sm); padding: 0 8px; font-weight: 700; font-size: 18px; }
.hr-leeg { color: var(--c-moss); font-size: 18px; }
.hr-rechts { display: flex; flex-direction: column; gap: 14px; }
.hr-info b { display: block; font-size: 52px; line-height: 1; color: var(--c-forest); }
.hr-info span { font-size: 18px; color: var(--c-moss); }
.hr-vraag { font-size: 20px; margin: 0; }
.hr-knoppen { display: flex; flex-wrap: wrap; gap: 8px; }
.hr-score { font-size: 20px; font-weight: 700; margin: 0; background: var(--c-sunflower); padding: 4px 10px; border-radius: var(--r-sm); color: var(--c-ink); }
@container dia (max-width: 700px) {
  .hr { flex-direction: column; align-items: stretch; gap: 12px; }
  .hr-links { width: auto; }
  .hr-svg { width: 100%; }
  .hr-as { font-size: 22px; }
  .hr-knoppen .les-knop { min-height: 40px; }
}
</style>
