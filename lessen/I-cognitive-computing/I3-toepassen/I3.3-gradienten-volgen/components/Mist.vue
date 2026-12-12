<script setup lang="ts">
/**
 * Ontdekspel: dalen in de mist. De fout hangt af van één knop a (b staat vast op 2,7), de
 * klas ziet de kromme niet. Per meting krijgt de klas de fout bij a en bij a + 0,01, en
 * daaruit de helling. Doel: met zo weinig mogelijk metingen de laagste fout vinden.
 * De docent typt de a die de klas kiest. Dit onderdeel hangt niet aan het kliknummer:
 * bedien het in het venster dat de klas ziet.
 */
import { computed, ref } from 'vue'

const UREN = [1, 2, 3, 4, 5, 6, 7, 8]
const CIJFERS = [3.5, 4.5, 4.0, 6.0, 6.5, 6.0, 8.0, 8.5]
const B = 2.7
const H = 0.01
const fout = (a: number, b = B) => UREN.reduce((s, x, i) => s + (a * x + b - CIJFERS[i]) ** 2, 0)

const props = defineProps<{ /** Metingen die al gedaan zijn (om een tussenstand te tonen). */ voor?: number[] }>()

const invoer = ref('0')
const metingen = ref<{ a: number; f: number; f2: number; helling: number }[]>(
  (props.voor ?? []).map(a => ({ a, f: fout(a), f2: fout(a + H), helling: Math.round((fout(a + H) - fout(a)) / H) })),
)
const toon = ref(false)
const melding = ref('')

const nl = (v: number, d = 2) => v.toFixed(d).replace('.', ',')

function meet() {
  const a = Number(String(invoer.value).replace(',', '.'))
  if (!Number.isFinite(a) || a < -0.5 || a > 2.5) {
    melding.value = 'Kies een a tussen −0,5 en 2,5.'
    return
  }
  melding.value = ''
  const f = fout(a)
  const f2 = fout(a + H)
  metingen.value = [...metingen.value, { a, f, f2, helling: Math.round((f2 - f) / H) }]
}
function opnieuw() {
  metingen.value = []
  toon.value = false
  melding.value = ''
  invoer.value = '0'
}
/** De laatste zeven metingen passen op de slide. */
const zichtbaar = computed(() => metingen.value.slice(-7))
const laagste = computed(() => metingen.value.reduce((m, r) => (m === null || r.f < m ? r.f : m), null as number | null))

const W = 440, HH = 250, L = 44, R = 12, T = 12, BT = 34
const px = (a: number) => L + ((a + 0.5) / 3) * (W - L - R)
const py = (f: number) => HH - BT - (Math.min(f, 400) / 400) * (HH - T - BT)
const kromme = computed(() => {
  const punten: string[] = []
  for (let a = -0.5; a <= 2.5001; a += 0.05) punten.push(`${px(a)},${py(fout(a))}`)
  return punten.join(' ')
})
</script>

<template>
  <div class="mist">
    <svg :viewBox="`0 0 ${W} ${HH}`" class="mist-plot" role="img" aria-label="Gemeten fouten bij verschillende waarden van a">
      <line :x1="L" :y1="py(0)" :x2="W - R" :y2="py(0)" class="mist-as" />
      <line :x1="px(-0.5)" :y1="py(0)" :x2="px(-0.5)" :y2="py(400)" class="mist-as" />
      <text v-for="t in [0, 1, 2]" :key="'x' + t" :x="px(t)" :y="py(0) + 22" class="mist-tik" text-anchor="middle">{{ t }}</text>
      <text v-for="t in [0, 200, 400]" :key="'y' + t" :x="L - 6" :y="py(t) + 5" class="mist-tik" text-anchor="end">{{ t }}</text>
      <text :x="W - R" :y="HH - 4" class="mist-tik" text-anchor="end">a</text>
      <polyline v-if="toon" :points="kromme" class="mist-kromme" />
      <circle v-for="(m, i) in metingen" :key="i" :cx="px(m.a)" :cy="py(m.f)" r="7" class="mist-punt" />
    </svg>
    <div class="mist-rechts">
      <div class="mist-kop">
        <span><strong>{{ metingen.length }}</strong> {{ metingen.length === 1 ? 'meting' : 'metingen' }}</span>
        <span v-if="laagste !== null">laagste fout <strong>{{ nl(laagste) }}</strong></span>
      </div>
      <table class="mist-tabel">
        <thead><tr><th>a</th><th>fout bij a</th><th>fout bij a + 0,01</th><th>helling</th></tr></thead>
        <tbody>
          <tr v-for="(m, i) in zichtbaar" :key="i" :class="{ 'is-nu': i === zichtbaar.length - 1 }">
            <td>{{ nl(m.a) }}</td><td>{{ nl(m.f) }}</td><td>{{ nl(m.f2) }}</td><td>{{ String(m.helling).replace('-', '\u2212') }}</td>
          </tr>
        </tbody>
      </table>
      <div class="mist-knoppen">
        <label class="mist-veld" @click.stop>a = <input v-model="invoer" class="mist-in" inputmode="decimal" @keydown.enter.stop="meet" @click.stop></label>
        <button class="les-knop" @click.stop="meet">Meet</button>
        <button class="les-knop is-stil" @click.stop="opnieuw">Opnieuw</button>
        <label class="mist-hulp" @click.stop><input v-model="toon" type="checkbox"> Toon het landschap</label>
      </div>
      <div v-if="melding" class="mist-melding">{{ melding }}</div>
    </div>
  </div>
</template>

<style>
.mist { display: grid; grid-template-columns: 440px 1fr; gap: 24px; align-items: start; }
.mist-plot { width: 440px; height: auto; }
.mist-as { stroke: var(--c-moss); stroke-width: 2; }
.mist-tik { fill: var(--c-moss); font-size: 14px; font-family: var(--f-sans); }
.mist-kromme { fill: none; stroke: var(--c-sage); stroke-width: 4; stroke-linecap: round; }
.mist-punt { fill: var(--c-sunflower); stroke: var(--c-ink); stroke-width: 2; }
.mist-kop { display: flex; justify-content: space-between; font-size: 20px; margin-bottom: 4px; }
.mist-kop strong { font-weight: 900; font-size: 34px; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.slidev-layout table.mist-tabel { font-size: 17px; margin-top: 0; width: 100%; }
.slidev-layout .mist-tabel th, .slidev-layout .mist-tabel td { padding: 3px 10px 3px 0; font-variant-numeric: tabular-nums; }
.mist-tabel tr.is-nu td { background: var(--c-sunflower); }
.mist-knoppen { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-top: 8px; }
.mist-veld { font-size: 22px; font-weight: 700; color: var(--c-forest); }
.mist-in { width: 80px; font-family: var(--f-sans); font-size: 22px; padding: 2px 8px; border: 2px solid var(--c-forest); border-radius: var(--r-sm); background: var(--c-cream); color: var(--c-ink); }
.mist-hulp { font-size: 18px; color: var(--c-forest); cursor: pointer; }
.mist-melding { margin-top: 8px; font-size: 18px; color: var(--c-forest); font-weight: 700; }
@container dia (max-width: 700px) {
  .mist { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .mist-plot { width: 100%; }
  .mist-tik { font-size: 16px; }
  .mist-in { padding: 6px 8px; width: 90px; }
  .mist-knoppen .les-knop { min-height: 38px; min-width: 44px; }
  .mist-hulp { display: flex; align-items: center; gap: 10px; }
  .mist-hulp input { width: 34px; height: 34px; margin: 0; }
}
</style>
