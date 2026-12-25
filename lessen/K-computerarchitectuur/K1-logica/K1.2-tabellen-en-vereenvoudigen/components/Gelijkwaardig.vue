<script setup lang="ts">
/**
 * K1.2: formules vergelijken met een waarheidstabel. Drie voorbeelden om uit te kiezen:
 * twee formules die rij voor rij gelijk zijn (De Morgan), een formule die altijd 1 geeft
 * (tautologie) en een formule die altijd 0 geeft (contradictie). Stap 0 is de lege tabel,
 * stap 1 tot en met het aantal rijen vult een rij, de laatste stap geeft het oordeel.
 * De knoppen kiezen het voorbeeld; het beeld hangt verder alleen af van het kliknummer.
 *
 *   <Gelijkwaardig />   zet `clicks: 5` op de slide (voorbeeld 'morgan') of `clicks: 3`
 */
import { computed, ref } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ voorbeeld?: 'morgan' | 'altijd' | 'nooit'; at?: number }>(), { voorbeeld: 'morgan', at: 1 })
const { $clicks } = useSlideContext()
const gekozen = ref<'morgan' | 'altijd' | 'nooit'>(props.voorbeeld)

interface Voorbeeld {
  naam: string
  invoer: string[]
  formules: { tekst: string; f: (v: number[]) => number }[]
}
const non = (x: number) => (x ? 0 : 1)
const VOORBEELDEN: Record<string, Voorbeeld> = {
  morgan: {
    naam: 'Twee formules vergelijken',
    invoer: ['A', 'B'],
    formules: [
      { tekst: 'NOT (A AND B)', f: ([a, b]) => non(a & b) },
      { tekst: '(NOT A) OR (NOT B)', f: ([a, b]) => non(a) | non(b) },
    ],
  },
  altijd: {
    naam: 'Altijd 1',
    invoer: ['A'],
    formules: [{ tekst: 'A OR (NOT A)', f: ([a]) => a | non(a) }],
  },
  nooit: {
    naam: 'Altijd 0',
    invoer: ['A'],
    formules: [{ tekst: 'A AND (NOT A)', f: ([a]) => a & non(a) }],
  },
}
const vb = computed(() => VOORBEELDEN[gekozen.value])
const rijen = computed(() => {
  const n = vb.value.invoer.length
  return Array.from({ length: 2 ** n }, (_, r) => {
    const v = vb.value.invoer.map((_naam, i) => (r >> (n - 1 - i)) & 1)
    return { v, u: vb.value.formules.map((f) => f.f(v)) }
  })
})
const STAPPEN = computed(() => rijen.value.length + 1)
const stap = computed(() => Math.min(STAPPEN.value, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const zichtbaar = computed(() => Math.min(stap.value, rijen.value.length))
const eind = computed(() => stap.value === STAPPEN.value)

const gelijk = computed(() => rijen.value.every((r) => r.u.every((x) => x === r.u[0])))
const allesEen = computed(() => rijen.value.every((r) => r.u.every((x) => x === 1)))
const allesNul = computed(() => rijen.value.every((r) => r.u.every((x) => x === 0)))

const uitlegBijStap = (n: number) => {
  const { invoer, formules } = vb.value
  if (n === 0 && formules.length === 2) return 'Links staan alle standen van A en B. Rechts staan twee formules. Voor elke stand reken je beide formules uit. Zijn de twee kolommen op elke rij gelijk?'
  if (n === 0) return `Links staan alle standen van ${invoer.join(' en ')}. Rechts staat één formule. Voor elke stand reken je hem uit en kijk je wat er in de kolom komt.`
  const { v, u } = rijen.value[n - 1]
  const stand = invoer.map((naam, i) => `${naam} = ${v[i]}`).join(' en ')
  if (u.length === 1) return `Bij ${stand} geeft de formule ${u[0]}.`
  return `Bij ${stand} geeft de eerste formule ${u[0]} en de tweede ${u[1]}. ${u[0] === u[1] ? 'Gelijk.' : 'Niet gelijk.'}`
}

const besluit = () => {
  if (vb.value.formules.length === 2) {
    return gelijk.value
      ? 'Op elke rij zijn de twee uitkomsten gelijk. De formules zien er verschillend uit, maar doen hetzelfde: ze zijn gelijk. Dit is de wet van De Morgan.'
      : 'Er is een rij waar de uitkomsten verschillen, dus deze formules zijn niet gelijk.'
  }
  if (allesEen.value) return 'Op elke rij is de uitkomst 1, wat A ook is. Zo\'n formule heet een tautologie: hij is altijd waar.'
  if (allesNul.value) return 'Op elke rij is de uitkomst 0, wat A ook is. Zo\'n formule heet een contradictie: hij is nooit waar.'
  return ''
}

const tekst = computed(() => (eind.value ? besluit() : uitlegBijStap(stap.value)))
</script>

<template>
  <div class="gw">
    <div class="gw-keuze" role="group" aria-label="Voorbeeld">
      <button v-for="(v, k) in VOORBEELDEN" :key="k" type="button" :class="{ 'is-aan': gekozen === k }" @click="gekozen = k as any">{{ v.naam }}</button>
    </div>
    <table class="gw-tabel">
      <thead>
        <tr>
          <th v-for="n in vb.invoer" :key="n" class="gw-in">{{ n }}</th>
          <th v-for="f in vb.formules" :key="f.tekst" class="gw-f"><code>{{ f.tekst }}</code></th>
          <th v-if="vb.formules.length === 2" class="gw-gelijk">Gelijk?</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(r, i) in rijen" :key="i" :class="{ 'is-nu': stap === i + 1 }">
          <td v-for="(x, j) in r.v" :key="j" class="gw-in">{{ x }}</td>
          <td v-for="(u, j) in r.u" :key="j" class="gw-u" :class="{ 'is-een': i < zichtbaar && u === 1 }">{{ i < zichtbaar ? u : '' }}</td>
          <td v-if="vb.formules.length === 2" class="gw-gelijk" :class="{ 'is-nee': i < zichtbaar && r.u[0] !== r.u[1] }">{{ i < zichtbaar ? (r.u[0] === r.u[1] ? '✓' : '✗') : '' }}</td>
        </tr>
      </tbody>
    </table>
    <p class="gw-tekst">{{ tekst }}</p>
  </div>
</template>

<style scoped>
.gw { width: 880px; max-width: 100%; }
.gw-keuze { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
.gw-keuze button { font: inherit; font-size: 16px; font-weight: 700; padding: 6px 14px; border-radius: 999px; border: 2px solid var(--c-forest, #1f1d52); background: transparent; color: var(--c-forest, #1f1d52); cursor: pointer; }
.gw-keuze button.is-aan { background: var(--c-forest, #1f1d52); color: #fbf7ec; }
.gw-tabel { border-collapse: separate; border-spacing: 4px; font-size: 22px; }
.gw-tabel th { font-size: 18px; padding: 4px 12px; text-align: center; color: var(--c-forest, #1f1d52); }
.gw-tabel td { height: 44px; min-width: 56px; text-align: center; border-radius: 8px; font: 800 24px/1 ui-monospace, Menlo, monospace; background: rgb(214 211 232 / 0.35); padding: 0 12px; }
.gw-tabel td.gw-u { min-width: 190px; background: transparent; border: 2px dashed rgb(31 29 82 / 0.2); transition: background 300ms ease; }
.gw-tabel td.gw-u.is-een { background: var(--c-sage, #d6d3e8); border-style: solid; border-color: transparent; }
.gw-tabel td.gw-gelijk { background: transparent; color: #2e7d32; }
.gw-tabel td.gw-gelijk.is-nee { color: #d62828; }
.gw-tabel tr.is-nu td { box-shadow: 0 0 0 3px #d62828; }
.gw-tabel code { font-size: 17px; font-weight: 700; }
.gw-tekst { margin: 10px 0 0; font-size: 20px; line-height: 1.4; min-height: 4.2em; }
@media (max-width: 640px) { .gw-tabel td.gw-u { min-width: 90px; } .gw-tabel td { font-size: 18px; padding: 0 6px; } .gw-tabel code { font-size: 13px; } .gw-tekst { font-size: 17px; } }
@container dia (max-width: 700px) {
  .gw { width: 100%; }
  .gw-keuze button { min-height: 36px; }
  .gw-tabel { border-spacing: 3px; }
  .gw-tabel td { font-size: 20px; padding: 0 6px; min-width: 40px; }
  .gw-tabel td.gw-u { min-width: 56px; }
  .gw-tabel th { padding: 4px 6px; }
  .gw-tabel code { font-size: 16px; white-space: normal; }
  .gw-tekst { font-size: 18px; }
}
</style>
