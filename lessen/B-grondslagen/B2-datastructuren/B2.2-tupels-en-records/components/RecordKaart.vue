<script setup lang="ts">
/**
 * Van een tupel naar een record: dezelfde zes gegevens van een leerling, eerst zonder namen,
 * dan met veldnamen, dan met het datatype per veld, en tot slot als dictionary in Python.
 * In de laatste stap wisselen twee waarden van plaats: het tupel geeft dan het verkeerde
 * antwoord op `leerling[1]`, het record niet. Eén klik per stap.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <RecordKaart />        zet `clicks: 4` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { vind } from '../../../../../addon/gedeeld/vind'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })

type Waarde = string | number | boolean
interface Veld { naam: string; waarde: Waarde; type: string; python: string }

const VELDEN: Veld[] = [
  { naam: 'naam', waarde: 'Noor', type: 'tekst', python: 'str' },
  { naam: 'klas', waarde: '4a', type: 'tekst', python: 'str' },
  { naam: 'geboortedatum', waarde: '2010-03-14', type: 'tekst', python: 'str' },
  { naam: 'kluisnummer', waarde: 214, type: 'geheel getal', python: 'int' },
  { naam: 'gemiddelde', waarde: 7.4, type: 'kommagetal', python: 'float' },
  { naam: 'aanwezig', waarde: true, type: 'waar of onwaar', python: 'bool' },
]

/** Hoe Python een waarde opschrijft. */
function py(w: Waarde) {
  if (typeof w === 'string') return `"${w}"`
  if (typeof w === 'boolean') return w ? 'True' : 'False'
  return String(w)
}

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 4))

/** In stap 4 staan naam en klas omgekeerd in beide schrijfwijzen. */
const velden = computed<Veld[]>(() => {
  if (stap.value < 4) return VELDEN
  const v = [...VELDEN]
  ;[v[0], v[1]] = [v[1], v[0]]
  return v
})

/** Stap 4 laat alleen de eerste twee velden zien (die wisselden), de rest staat achter de puntjes. */
const tupelRegel = computed(() => stap.value === 4
  ? `leerling = (${velden.value.slice(0, 2).map((v) => py(v.waarde)).join(', ')}, ...)`
  : `leerling = (${velden.value.map((v) => py(v.waarde)).join(', ')})`)
const dictTekst = computed(() => {
  const regels = velden.value.map((v) => `    "${v.naam}": ${py(v.waarde)},`)
  return `leerling = {\n${(stap.value === 4 ? [...regels.slice(0, 2), '    ...'] : regels).join('\n')}\n}`
})

/** Wat `leerling[1]` en `leerling["klas"]` opleveren, uitgerekend uit de velden. */
const opIndex = computed(() => py(velden.value[1].waarde))
const opNaam = computed(() => py(vind(velden.value, (v) => v.naam === 'klas').waarde))

const toonNamen = computed(() => stap.value >= 1)
const toonTypen = computed(() => stap.value >= 2)

const zeg = computed(() => {
  switch (stap.value) {
    case 0: return 'Zes gegevens van één leerling, als tupel. Welke waarde is wat? Dat staat nergens: je moet de volgorde uit je hoofd weten.'
    case 1: return 'Elke waarde krijgt een naam: een veldnaam. Zo zie je meteen wat 214 is. Een groep waarden met veldnamen heet een record.'
    case 2: return 'Elk veld heeft ook een datatype: een tekst, een geheel getal, een kommagetal of waar of onwaar. In Python heten ze `str`, `int`, `float` en `bool`.'
    case 3: return 'In Python schrijf je een record als dictionary. De veldnamen zijn de sleutels, en je vraagt een veld op met zijn naam: `leerling["klas"]`.'
    default: return `Zet naam en klas in een andere volgorde. Het tupel geeft bij \`leerling[1]\` nu ${opIndex.value}: fout. Het record geeft bij \`leerling["klas"]\` nog steeds ${opNaam.value}.`
  }
})
const zegStukken = computed(() => zeg.value.split('`').map((t, i) => ({ t, code: i % 2 === 1 })))
</script>

<template>
  <div class="rk">
    <div class="rk-rij">
      <div v-for="(v, i) in velden" :key="v.naam" class="rk-veld" :class="{ 'is-klas': stap >= 3 && v.naam === 'klas' }">
        <div class="rk-naam" :class="{ 'is-weg': !toonNamen }">{{ toonNamen ? v.naam : '?' }}</div>
        <div class="rk-waarde">{{ py(v.waarde) }}</div>
        <div class="rk-type" :class="{ 'is-weg': !toonTypen }">{{ toonTypen ? v.type : '' }}</div>
        <div class="rk-index">{{ stap < 3 || stap === 4 ? i : '' }}</div>
      </div>
    </div>

    <div class="rk-codes">
      <div v-if="stap < 3 || stap === 4" class="rk-code" tabindex="0">
        <code>{{ tupelRegel }}</code>
        <code v-if="stap === 4" class="rk-uit is-fout">leerling[1]  →  {{ opIndex }}</code>
      </div>
      <div v-if="stap >= 3" class="rk-code" tabindex="0">
        <code class="rk-blok">{{ dictTekst }}</code>
        <code class="rk-uit">leerling["klas"]  →  {{ opNaam }}</code>
      </div>
    </div>

    <p class="rk-zeg"><template v-for="(s, i) in zegStukken" :key="i"><code v-if="s.code">{{ s.t }}</code><template v-else>{{ s.t }}</template></template></p>
  </div>
</template>

<style>
.rk { display: grid; gap: 8px; margin-top: 4px; }
.rk-rij { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }
.rk-veld { text-align: center; }
.rk-naam { font-size: 15px; font-weight: 700; color: var(--c-forest); min-height: 1.4em; }
.rk-naam.is-weg { color: var(--c-muted); font-style: italic; }
.rk-waarde {
  font-family: var(--f-mono);
  font-size: 16px;
  font-weight: 700;
  padding: 10px 2px;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  border: 3px solid transparent;
  white-space: nowrap;
  transition: background-color 0.25s ease;
}
.rk-veld.is-klas .rk-waarde { background: var(--c-sunflower); border-color: var(--c-ink); }
.rk-type { font-size: 13px; color: var(--c-moss); margin-top: 3px; min-height: 1.3em; }
.rk-index { font-size: 13px; color: var(--c-moss); min-height: 1.2em; }
.rk-codes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 24px; align-items: start; }
.rk-code { display: flex; flex-direction: column; gap: 4px; }
.rk-code:only-child { grid-column: 1 / -1; }
.slidev-layout .rk-code code { font-family: var(--f-mono); font-size: 15px !important; white-space: pre; }
.rk-blok { background: var(--c-track); border-radius: var(--r-sm); padding: 6px 10px; line-height: 1.3; }
.rk-uit { font-weight: 700; }
.rk-uit.is-fout { background: var(--c-sunflower); border-radius: var(--r-sm); padding: 2px 8px; align-self: flex-start; }
.slidev-layout p.rk-zeg { font-size: 20px; line-height: 1.3; min-height: 3.9em; margin: 4px 0 0; max-width: none; }
.rk-zeg code { font-family: var(--f-mono); font-size: 0.9em; }
@container dia (max-width: 700px) {
  .rk-rij { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 10px; }
  .rk-naam, .rk-type, .rk-index { font-size: 16px; }
  .slidev-layout .rk-code code { font-size: 16px !important; }
  .rk-codes { grid-template-columns: minmax(0, 1fr); }
  .rk-code { min-width: 0; overflow-x: auto; min-height: 36px; justify-content: center; }
}
</style>
