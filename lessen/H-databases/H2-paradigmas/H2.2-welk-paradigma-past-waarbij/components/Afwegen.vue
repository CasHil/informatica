<script setup lang="ts">
/**
 * Dezelfde boeken als tabellen (links) en als documenten (rechts), en wat een vraag kost.
 * scenario "wijzig": Eva Lind krijgt een andere naam. Klik 1: de plekken lichten op.
 *   Klik 2: het aantal plekken per vorm.
 * scenario "lees": de hele pagina van Code en koffie tonen. Klik 1: de rijen en het
 *   document dat je nodig hebt lichten op. Klik 2: het aantal tabellen en documenten.
 * Het beeld hangt alleen af van het kliknummer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ scenario?: 'wijzig' | 'lees' }>(), { scenario: 'wijzig' })
const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const wijzig = computed(() => props.scenario === 'wijzig')

// Tabellen. Elke rij: [cellen, licht op bij wijzig, licht op bij lees]
const auteurs = [
  { c: ['1', 'Eva Lind'], w: true, l: false },
  { c: ['2', 'Tim Aarts'], w: false, l: true },
  { c: ['3', 'Lisa Mol'], w: false, l: true },
]
const boeken = [
  { c: ['1', 'Het stille meer'], w: false, l: false },
  { c: ['2', 'Code en koffie'], w: false, l: true },
  { c: ['3', 'Sterrenkijken'], w: false, l: false },
]
const koppel = [
  { c: ['1', '1'], w: false, l: false },
  { c: ['2', '2'], w: false, l: true },
  { c: ['2', '3'], w: false, l: true },
  { c: ['3', '1'], w: false, l: false },
]
const reviews = [
  { c: ['1', 'Sam', '4'], w: false, l: false },
  { c: ['1', 'Daan', '5'], w: false, l: false },
  { c: ['2', 'Noor', '5'], w: false, l: true },
  { c: ['2', 'Yara', '3'], w: false, l: true },
  { c: ['3', 'Milan', '4'], w: false, l: false },
]

// Documenten: elk regel kan oplichten
const docs = [
  { titel: 'Het stille meer', regels: [{ t: 'auteurs: [Eva Lind]', w: true }, { t: 'reviews: Sam 4, Daan 5', w: false }] },
  { titel: 'Code en koffie', regels: [{ t: 'auteurs: [Tim Aarts, Lisa Mol]', w: false }, { t: 'reviews: Noor 5, Yara 3', w: false }] },
  { titel: 'Sterrenkijken', regels: [{ t: 'auteurs: [Eva Lind]', w: true }, { t: 'reviews: Milan 4', w: false }] },
]

const tabellenWijzig = computed(() => (wijzig.value ? [{ naam: 'auteurs', kop: ['id', 'naam'], rijen: auteurs }] : [
  { naam: 'auteurs', kop: ['id', 'naam'], rijen: auteurs },
  { naam: 'boeken', kop: ['id', 'titel'], rijen: boeken },
  { naam: 'boek_auteur', kop: ['boek', 'auteur'], rijen: koppel },
  { naam: 'reviews', kop: ['boek', 'lezer', 'punten'], rijen: reviews },
]))

function aan(r: { w: boolean; l: boolean }) {
  return klik.value >= 1 && (wijzig.value ? r.w : r.l)
}
function docAan(i: number, regelW: boolean) {
  if (klik.value < 1) return false
  return wijzig.value ? regelW : i === 1
}
const links = computed(() => (wijzig.value ? '1 plek' : '4 tabellen'))
const rechts = computed(() => (wijzig.value ? '2 plekken' : '1 document'))
</script>

<template>
  <div class="af">
    <div class="af-helft">
      <div class="af-titel">Tabellen</div>
      <div class="af-tabellen" :class="{ 'is-een': wijzig }">
        <table v-for="t in tabellenWijzig" :key="t.naam" class="af-tabel">
          <caption>{{ t.naam }}</caption>
          <thead><tr><th v-for="k in t.kop" :key="k">{{ k }}</th></tr></thead>
          <tbody>
            <tr v-for="(r, i) in t.rijen" :key="i" :class="{ 'is-aan': aan(r) }">
              <td v-for="(c, j) in r.c" :key="j">{{ c }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="af-teller" :class="{ 'is-zichtbaar': klik >= 2 }"><b>{{ links }}</b></div>
    </div>
    <div class="af-helft">
      <div class="af-titel">Documenten</div>
      <div class="af-docs">
        <div v-for="(d, i) in docs" :key="d.titel" class="af-doc">
          <div class="af-doc-titel">titel: {{ d.titel }}</div>
          <div
            v-for="r in d.regels"
            :key="r.t"
            :class="{ 'is-aan': docAan(i, r.w), 'is-hele': !wijzig && docAan(i, r.w) }"
          >{{ r.t }}</div>
        </div>
      </div>
      <div class="af-teller" :class="{ 'is-zichtbaar': klik >= 2 }"><b>{{ rechts }}</b></div>
    </div>
  </div>
</template>

<style>
.af { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 6px; }
.af-titel { font-weight: 800; color: var(--c-forest); font-size: 20px; margin-bottom: 4px; }
.af-tabellen { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 16px; align-items: start; }
.af-tabellen.is-een { grid-template-columns: 1fr; }
.af-tabel { font-size: 15px; border-collapse: collapse; width: 100%; }
.af-tabel caption { text-align: left; font-family: var(--f-mono); font-size: 14px; font-weight: 700; color: var(--c-forest); padding-bottom: 2px; }
.af-tabel th { text-align: left; font-weight: 700; font-size: 14px; line-height: 1.25; padding: 0 8px 0 4px; border-bottom: 2px solid var(--c-forest); }
.af-tabel td { font-size: 14px; line-height: 1.25; padding: 0 8px 0 4px; border-bottom: 1px solid #c2c3c7; }
.af-tabellen.is-een .af-tabel th, .af-tabellen.is-een .af-tabel td { font-size: 18px; padding-top: 2px; padding-bottom: 2px; }
.af-tabel tr.is-aan td { background: var(--c-sunflower); }
.af-docs { display: grid; gap: 8px; }
.af-doc {
  font-family: var(--f-mono); font-size: 15px; line-height: 1.5;
  background: var(--c-track); border-radius: var(--r-sm); padding: 6px 12px;
  border-left: 6px solid var(--c-forest);
}
.af-doc-titel { font-weight: 700; }
.af-doc .is-aan { background: var(--c-sunflower); border-radius: 4px; }
.af-teller { margin-top: 8px; font-size: 34px; color: var(--c-forest); opacity: 0; transition: opacity 0.3s ease; min-height: 1.3em; }
.af-teller.is-zichtbaar { opacity: 1; }
.af-teller b { font-weight: 900; }
@container dia (max-width: 700px) {
  .af { grid-template-columns: 1fr; gap: 14px; }
  .af-titel { font-size: 20px; }
  .af-tabellen { grid-template-columns: 1fr; }
  .af-tabel caption { font-size: 16px; }
  .af-tabel th, .af-tabel td, .af-tabellen.is-een .af-tabel th, .af-tabellen.is-een .af-tabel td { font-size: 16px; padding: 2px 8px 2px 4px; }
  .af-doc { font-size: 16px; }
}
</style>
