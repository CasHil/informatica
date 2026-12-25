<script setup lang="ts">
/**
 * Primaire sleutel en vreemde sleutel (foreign key) in een bibliotheek met twee tabellen: leden en
 * uitleningen. Elke stap zegt in één zin wat er te zien is. Stappen: 0 de tabellen, 1 de primaire
 * sleutel lid_id van leden, 2 de vreemde sleutel lid_id van uitleningen, 3 de eerste verwijzing
 * als lijn, 4 alle geldige verwijzingen, 5 een verwijzing naar een lid dat niet bestaat. Het beeld
 * hangt alleen af van het kliknummer. Zet `clicks: 5` op de slide.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { vind } from '../../../../../addon/gedeeld/vind'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(5, Math.max(0, $clicks.value ?? 0)))

const leden: [number, string][] = [[1, 'Sam'], [2, 'Noor'], [3, 'Daan']]
const uitleningen: [number, number, string][] = [[1, 2, 'Sterrenkunde'], [2, 1, 'Kookboek'], [3, 2, 'Atlas'], [4, 9, 'Schaken']]

const RH = 34
const KOP = 40
const TOP = 30
const yLid = (i: number) => TOP + KOP + i * RH + RH / 2
const yUit = (i: number) => TOP + KOP + i * RH + RH / 2
const hoogte = TOP + KOP + Math.max(leden.length, uitleningen.length) * RH + 10
const stageB = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const smal = computed(() => stageB.value < 700)
// Smalle telefoon: de kolommen schuiven naar elkaar toe, de tekst blijft even groot.
const X_LID = 0
const W_LID = computed(() => (smal.value ? 120 : 200))
const X_UIT = computed(() => (smal.value ? 150 : 330))
const W_UIT = computed(() => (smal.value ? 285 : 340))
const KAPOT = computed(() => (smal.value ? 26 : 60))
const C_NAAM = computed(() => (smal.value ? 68 : 100))
const C_LIDW = computed(() => (smal.value ? 58 : 90))
const C_UL = computed(() => (smal.value ? 118 : 112))
const C_BOEK = computed(() => (smal.value ? 182 : 200))
const C_LIDHL = computed(() => (smal.value ? 66 : 86))
const lidIndex = (id: number) => leden.findIndex(l => l[0] === id)

// Welke uitleningen hun lijn hebben op dit moment.
const lijnen = computed(() => uitleningen.map((u, i) => ({ u, i, lid: lidIndex(u[1]) })).filter((l) => {
  if (stap.value < 3) return false
  if (stap.value === 3) return l.i === 0
  if (stap.value === 4) return l.lid >= 0
  return true
}))
const actief = computed(() => (stap.value === 3 ? 0 : stap.value === 5 ? 3 : -1))
const kapot = (i: number) => stap.value === 5 && lidIndex(uitleningen[i][1]) < 0

const zin = computed(() => {
  const [u0] = uitleningen
  const lid0 = leden[lidIndex(u0[1])]
  switch (stap.value) {
    case 0: return 'Twee tabellen van een bibliotheek. In leden staat wie er lid is, in uitleningen wie welk boek heeft geleend. Een lid kan meerdere boeken lenen.'
    case 1: return `In leden heeft elk lid een eigen nummer: lid_id. Geen twee leden hebben hetzelfde nummer, dus een nummer wijst precies één lid aan. Zo'n kolom heet de primaire sleutel.`
    case 2: return `In uitleningen staat ook een kolom lid_id. Dat is geen nieuw lid: het is het nummer van het lid dat het boek leende. Zo'n kolom heet een vreemde sleutel (foreign key): hij verwijst naar de primaire sleutel van een andere tabel.`
    case 3: return `Uitlening ${u0[0]} heeft lid_id ${u0[1]}. De lijn gaat naar het lid met nummer ${u0[1]} in leden: ${lid0[1]}. Zo weet je wie ${u0[2]} leende, zonder de naam nog eens op te slaan.`
    case 4: {
      const naam = (i: number) => leden[lidIndex(uitleningen[i][1])][1]
      return `Uitlening 1, 2 en 3 wijzen naar een lid dat bestaat. Uitlening ${uitleningen[0][0]} en ${uitleningen[2][0]} wijzen allebei naar ${naam(0)}: meerdere uitleningen mogen naar hetzelfde lid wijzen, want ${naam(0)} mag meer boeken lenen. Uitlening ${uitleningen[1][0]} wijst naar ${naam(1)}.`
    }
    default: {
      const kapotte = vind(uitleningen, u => lidIndex(u[1]) < 0)
      return `Uitlening ${kapotte[0]} heeft lid_id ${kapotte[1]}, maar zo'n lid bestaat niet. De lijn komt nergens uit. Heb je de vreemde sleutel met REFERENCES aan de database verteld, dan weigert de database zo'n rij.`
    }
  }
})
</script>

<template>
  <div class="sl">
    <svg class="sl-svg" :viewBox="`0 0 ${X_UIT + W_UIT} ${hoogte}`" role="img" aria-label="Twee tabellen met lijnen van de vreemde sleutel naar de primaire sleutel">
      <!-- leden -->
      <text :x="X_LID + 4" y="20" class="sl-titel">leden</text>
      <rect :x="X_LID" :y="TOP" :width="W_LID" :height="KOP + leden.length * RH" class="sl-kader" rx="6" />
      <rect v-if="stap === 1" :x="X_LID + 2" :y="TOP + 2" :width="C_LIDW" :height="KOP + leden.length * RH - 4" class="sl-licht" rx="4" />
      <text :x="X_LID + 12" :y="TOP + 26" class="sl-kop">lid_id</text>
      <text :x="X_LID + C_NAAM" :y="TOP + 26" class="sl-kop">naam</text>
      <g v-for="(l, i) in leden" :key="l[0]">
        <rect v-if="lijnen.some(x => x.lid === i)" :x="X_LID + 2" :y="TOP + KOP + i * RH" :width="W_LID - 4" :height="RH" class="sl-rij" rx="4" />
        <text :x="X_LID + 12" :y="yLid(i) + 5" class="sl-cel">{{ l[0] }}</text>
        <text :x="X_LID + C_NAAM" :y="yLid(i) + 5" class="sl-cel">{{ l[1] }}</text>
      </g>
      <!-- uitleningen -->
      <text :x="X_UIT + 4" y="20" class="sl-titel">uitleningen</text>
      <rect :x="X_UIT" :y="TOP" :width="W_UIT" :height="KOP + uitleningen.length * RH" class="sl-kader" rx="6" />
      <rect v-if="stap === 2" :x="X_UIT + C_UL - 12" :y="TOP + 2" :width="C_LIDHL" :height="KOP + uitleningen.length * RH - 4" class="sl-licht" rx="4" />
      <text :x="X_UIT + 12" :y="TOP + 26" class="sl-kop">uitlening_id</text>
      <text :x="X_UIT + C_UL" :y="TOP + 26" class="sl-kop">lid_id</text>
      <text :x="X_UIT + C_BOEK" :y="TOP + 26" class="sl-kop">boek</text>
      <g v-for="(u, i) in uitleningen" :key="u[0]">
        <rect v-if="actief === i || (stap === 4 && lidIndex(u[1]) >= 0)" :x="X_UIT + 2" :y="TOP + KOP + i * RH" :width="W_UIT - 4" :height="RH" :class="kapot(i) ? 'sl-rij-kapot' : 'sl-rij'" rx="4" />
        <text :x="X_UIT + 12" :y="yUit(i) + 5" class="sl-cel">{{ u[0] }}</text>
        <text :x="X_UIT + C_UL" :y="yUit(i) + 5" class="sl-cel sl-vs">{{ u[1] }}</text>
        <text :x="X_UIT + C_BOEK" :y="yUit(i) + 5" class="sl-cel">{{ u[2] }}</text>
      </g>
      <!-- de lid_id-cel van elke uitlening met een lijn -->
      <rect v-for="l in lijnen" :key="'c' + l.i" :x="X_UIT + C_UL - 8" :y="TOP + KOP + l.i * RH + 3" :width="smal ? 52 : 62" :height="RH - 6" :class="l.lid >= 0 ? 'sl-cel-licht' : 'sl-cel-kapot'" rx="4" />
      <text v-for="l in lijnen" :key="'t' + l.i" :x="X_UIT + C_UL" :y="yUit(l.i) + 5" class="sl-cel sl-vs">{{ l.u[1] }}</text>
      <!-- lijnen -->
      <g v-for="l in lijnen" :key="l.i">
        <circle :cx="X_UIT" :cy="yUit(l.i)" r="4" :class="l.lid >= 0 ? 'sl-punt' : 'sl-punt sl-kapot-punt'" />
        <path v-if="l.lid >= 0" :d="`M ${X_UIT} ${yUit(l.i)} C ${X_UIT - 40} ${yUit(l.i)}, ${X_LID + W_LID + 40} ${yLid(l.lid)}, ${X_LID + W_LID} ${yLid(l.lid)}`" class="sl-lijn" />
        <g v-else>
          <path :d="`M ${X_UIT} ${yUit(l.i)} L ${X_UIT - KAPOT} ${yUit(l.i)}`" class="sl-lijn sl-kapot" />
          <text :x="X_UIT - KAPOT - 8" :y="yUit(l.i) + 6" class="sl-kruis">✗</text>
        </g>
      </g>
    </svg>
    <p class="sl-zin">{{ zin }}</p>
  </div>
</template>

<style scoped>
.sl { display: flex; flex-direction: column; gap: 8px; }
.sl-svg { width: 100%; height: auto; max-width: 700px; display: block; }
.sl-titel { font-family: var(--f-mono, monospace); font-weight: 700; font-size: 17px; fill: var(--c-forest); }
.sl-kader { fill: #fff; stroke: var(--c-sage); stroke-width: 1.5; }
.sl-kop { font-weight: 700; font-size: 14px; fill: var(--c-moss); }
.sl-cel { font-size: 16px; fill: var(--c-ink); }
.sl-licht { fill: var(--c-sunflower); opacity: 0.55; }
.sl-rij { fill: var(--c-sunflower); opacity: 0.4; }
.sl-cel-licht { fill: var(--c-sunflower); }
.sl-cel-kapot { fill: #e9a695; }
.sl-rij-kapot { fill: #f6d6cd; }
.sl-lijn { fill: none; stroke: var(--c-moss); stroke-width: 3; }
.sl-kapot { stroke: #a8341f; stroke-dasharray: 6 5; }
.sl-punt { fill: var(--c-moss); }
.sl-kapot-punt { fill: #a8341f; }
.sl-kruis { fill: #a8341f; font-size: 22px; font-weight: 700; }
.sl-zin { margin: 0; font-size: 18px; line-height: 1.4; min-height: 4.2em; color: var(--c-ink); }
@container dia (max-width: 700px) {
  .sl-titel, .sl-kop, .sl-cel { font-size: 16px; }
  .sl-kruis { font-size: 22px; }
}
</style>
