<script setup lang="ts">
/**
 * Ontwerp een chip: kies kernen en kloksnelheid, het apparaat bepaalt hoeveel vermogen mag,
 * de taak bepaalt hoeveel van het werk verdeeld kan worden. De docent bedient dit onderdeel
 * in het venster dat de klas ziet (geen klikken in de presentatie).
 *
 * Het model is bewust eenvoudig:
 *   tijd     = 100 / klok x ((1 - p) + p / kernen)      (de wet van Amdahl: een deel blijft na elkaar)
 *   vermogen = 0,25 x kernen x klok^3                    (in watt; de klok kost veel meer dan lineair)
 * p is het deel van het werk dat je over kernen kunt verdelen. Eén kern op 1 GHz doet de taak in 100.
 *
 *   <ChipKiezer />                       begint met telefoon en een goed te verdelen taak
 *   <ChipKiezer apparaat="laptop" taak="na-elkaar" />
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ apparaat?: string; taak?: string }>(), { apparaat: 'telefoon', taak: 'verdeelbaar' })

const APPARATEN = [
  { id: 'horloge', naam: 'horloge', watt: 0.5 },
  { id: 'telefoon', naam: 'telefoon', watt: 5 },
  { id: 'laptop', naam: 'laptop', watt: 30 },
  { id: 'server', naam: 'server', watt: 250 },
]
const TAKEN = [
  { id: 'na-elkaar', naam: 'bijna alles na elkaar', p: 0.1 },
  { id: 'half', naam: 'half om half', p: 0.5 },
  { id: 'verdeelbaar', naam: 'goed te verdelen', p: 0.9 },
]
const KERNEN = [1, 2, 4, 8, 16, 32, 64]
const KLOKKEN = [1, 2, 3, 4]

const apparaat = ref(APPARATEN.find(a => a.id === props.apparaat) ?? APPARATEN[1])
const taak = ref(TAKEN.find(t => t.id === props.taak) ?? TAKEN[2])
const kernen = ref(1)
const klok = ref(1)
const beste = ref(false)

const tijd = (n: number, f: number, p: number) => (100 / f) * ((1 - p) + p / n)
const vermogen = (n: number, f: number) => 0.25 * n * f ** 3
const nu = computed(() => ({ t: tijd(kernen.value, klok.value, taak.value.p), w: vermogen(kernen.value, klok.value) }))
const past = computed(() => nu.value.w <= apparaat.value.watt + 1e-9)
const lijst = computed(() => {
  const alle: { n: number; f: number; t: number; w: number }[] = []
  for (const n of KERNEN) for (const f of KLOKKEN) {
    const w = vermogen(n, f)
    if (w <= apparaat.value.watt + 1e-9) alle.push({ n, f, t: tijd(n, f, taak.value.p), w })
  }
  return alle.toSorted((a, b) => a.t - b.t).slice(0, 3)
})
const fmt = (x: number) => (x >= 10 ? x.toFixed(0) : x >= 1 ? x.toFixed(1) : x.toFixed(2)).replace('.', ',')
const breedteT = computed(() => `${Math.min(100, nu.value.t)}%`)
const breedteW = computed(() => `${Math.min(100, (nu.value.w / apparaat.value.watt) * 100)}%`)
</script>

<template>
  <div class="ck">
    <div class="ck-links">
      <div class="ck-groep"><i>apparaat</i>
        <button v-for="a in APPARATEN" :key="a.id" class="les-knop" :class="{ 'is-stil': a.id !== apparaat.id }" @click="apparaat = a; beste = false">{{ a.naam }}</button>
      </div>
      <div class="ck-groep"><i>taak</i>
        <button v-for="t in TAKEN" :key="t.id" class="les-knop" :class="{ 'is-stil': t.id !== taak.id }" @click="taak = t; beste = false">{{ t.naam }}</button>
      </div>
      <div class="ck-groep"><i>kernen</i>
        <button v-for="n in KERNEN" :key="n" class="les-knop" :class="{ 'is-stil': n !== kernen }" @click="kernen = n">{{ n }}</button>
      </div>
      <div class="ck-groep"><i>klok (GHz)</i>
        <button v-for="f in KLOKKEN" :key="f" class="les-knop" :class="{ 'is-stil': f !== klok }" @click="klok = f">{{ f }}</button>
      </div>
    </div>
    <div class="ck-rechts">
      <div class="ck-balk"><i>tijd (korter is beter)</i><div class="ck-baan"><div class="ck-vul ck-tijd" :style="{ width: breedteT }" /></div><b>{{ fmt(nu.t) }}</b></div>
      <div class="ck-balk"><i>vermogen van {{ fmt(apparaat.watt) }} W</i><div class="ck-baan"><div class="ck-vul" :class="past ? 'ck-ok' : 'ck-heet'" :style="{ width: breedteW }" /></div><b>{{ fmt(nu.w) }} W</b></div>
      <p class="ck-uitslag" :class="{ 'is-heet': !past }">{{ past ? 'Past binnen het vermogen.' : 'Te heet voor dit apparaat.' }}</p>
      <button class="les-knop is-stil" @click="beste = !beste">{{ beste ? 'Verberg' : 'Toon de beste drie' }}</button>
      <table v-if="beste" class="ck-tabel">
        <tr v-for="(r, i) in lijst" :key="i"><td>{{ i + 1 }}</td><td>{{ r.n }} kernen</td><td>{{ r.f }} GHz</td><td>tijd {{ fmt(r.t) }}</td></tr>
      </table>
    </div>
  </div>
</template>

<style>
.ck { display: flex; gap: 26px; width: 880px; margin-top: 8px; }
.ck-links { width: 400px; display: flex; flex-direction: column; gap: 10px; }
.ck-groep { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.ck-groep i { font-style: normal; font-weight: 700; font-size: 18px; color: var(--c-moss); width: 100%; }
.ck-groep .les-knop { font-size: 18px; padding: 5px 12px; }
.ck-rechts { flex: 1; display: flex; flex-direction: column; gap: 8px; }
.ck-balk i { font-style: normal; font-size: 18px; color: var(--c-moss); font-weight: 700; display: block; }
.ck-balk { display: grid; grid-template-columns: 1fr 110px; align-items: center; gap: 0 10px; }
.ck-balk i { grid-column: 1 / 3; }
.ck-baan { height: 26px; background: var(--c-sage); border-radius: var(--r-sm); overflow: hidden; }
.ck-vul { height: 100%; transition: width 0.4s ease; background: var(--c-forest); }
.ck-vul.ck-ok { background: var(--c-moss); }
.ck-vul.ck-heet { background: var(--c-sunflower); }
.ck-balk b { font-size: 22px; white-space: nowrap; }
.slidev-layout p.ck-uitslag { font-size: 22px; margin: 2px 0; }
.slidev-layout p.ck-uitslag.is-heet { background: var(--c-sunflower); border-radius: var(--r-sm); padding: 2px 8px; }
.ck-tabel { font-size: 20px !important; margin-top: 4px !important; }
.ck-tabel td { padding: 3px 14px 3px 0 !important; }
@container dia (max-width: 700px) {
  .ck { flex-direction: column; width: 100%; gap: 14px; }
  .ck-links { width: 100%; }
  .ck-groep .les-knop { min-height: 36px; }
  .ck-rechts .les-knop { min-height: 36px; align-self: flex-start; }
  .ck-balk { grid-template-columns: 1fr 90px; }
}
</style>
