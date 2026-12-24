<script setup lang="ts">
/**
 * Een JOIN zoals een mens hem doet: voor elke rij van de ene tabel zoek je de rij van de andere
 * tabel met dezelfde sleutel. Links de onvoldoendes uit `cijfers` met daaronder het resultaat,
 * rechts `leerlingen` en `vakken`. Klik k pakt rij k van `cijfers`: de rij en zijn twee partners
 * worden geel en de gecombineerde rij komt in het resultaat. Het beeld hangt alleen af van het
 * kliknummer. Zet `clicks: 4` op de slide. De gegevens zijn gelijk aan schooldb.sql (C5.1).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { vind } from '../../../../../addon/gedeeld/vind'

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))

const cijfers = [
  { id: 7, leerling: 3, vak: 1, cijfer: '4,5' },
  { id: 12, leerling: 5, vak: 1, cijfer: '5,0' },
  { id: 17, leerling: 7, vak: 2, cijfer: '4,0' },
  { id: 24, leerling: 7, vak: 3, cijfer: '5,0' },
]
const leerlingen = [
  [1, 'Sam'], [2, 'Noor'], [3, 'Daan'], [4, 'Yara'], [5, 'Milan'], [6, 'Lotte'], [7, 'Ravi'], [8, 'Fenna'],
]
const vakken = [[1, 'Wiskunde'], [2, 'Engels'], [3, 'Informatica'], [4, 'Biologie']]

const naam = (id: number) => vind(leerlingen, l => l[0] === id)[1]
const vaknaam = (id: number) => vind(vakken, v => v[0] === id)[1]
const actief = computed(() => (k.value ? cijfers[k.value - 1] : null))
const resultaat = computed(() => cijfers.slice(0, k.value).map(c => ({
  voornaam: naam(c.leerling), vak: vaknaam(c.vak), cijfer: c.cijfer,
})))
</script>

<template>
  <div class="js">
    <div class="js-links">
      <div class="js-tabel">
        <div class="js-titel">cijfers</div>
        <table>
          <thead><tr><th>cijfer_id</th><th>leerling_id</th><th>vak_id</th><th>cijfer</th></tr></thead>
          <tbody>
            <tr v-for="(c, i) in cijfers" :key="c.id" :class="{ 'js-aan': k === i + 1, 'js-klaar': k > i + 1 }">
              <td>{{ c.id }}</td><td>{{ c.leerling }}</td><td>{{ c.vak }}</td><td>{{ c.cijfer }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="js-tabel">
        <div class="js-titel">resultaat</div>
        <table>
          <thead><tr><th>voornaam</th><th>naam</th><th>cijfer</th></tr></thead>
          <tbody>
            <tr v-for="(r, i) in resultaat" :key="i" :class="{ 'js-nieuw': i === resultaat.length - 1 }">
              <td>{{ r.voornaam }}</td><td>{{ r.vak }}</td><td>{{ r.cijfer }}</td>
            </tr>
            <tr v-if="!resultaat.length" class="js-leeg"><td colspan="3">nog leeg</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="js-tabel">
      <div class="js-titel">leerlingen</div>
      <table>
        <thead><tr><th>leerling_id</th><th>voornaam</th></tr></thead>
        <tbody>
          <tr v-for="l in leerlingen" :key="l[0]" :class="{ 'js-aan': actief && actief.leerling === l[0] }">
            <td>{{ l[0] }}</td><td>{{ l[1] }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="js-tabel">
      <div class="js-titel">vakken</div>
      <table>
        <thead><tr><th>vak_id</th><th>naam</th></tr></thead>
        <tbody>
          <tr v-for="v in vakken" :key="v[0]" :class="{ 'js-aan': actief && actief.vak === v[0] }">
            <td>{{ v[0] }}</td><td>{{ v[1] }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style>
.js { display: grid; grid-template-columns: 1.7fr 1fr 1fr; gap: 0 28px; margin-top: 4px; align-items: start; }
.js-links { display: flex; flex-direction: column; gap: 14px; }
.js-titel { font-family: var(--f-mono); font-weight: 700; font-size: 18px; color: var(--c-forest); }
.slidev-layout .js table { font-size: 18px; margin-top: 2px; }
.slidev-layout .js th, .slidev-layout .js td { padding: 2px 14px 2px 6px; line-height: 1.25; }
.slidev-layout .js tr.js-aan td { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout .js tr.js-klaar td { color: var(--c-moss); }
.slidev-layout .js tr.js-nieuw td { font-weight: 700; }
.slidev-layout .js tr.js-leeg td { color: var(--c-moss); }
@container dia (max-width: 700px) {
  .js { grid-template-columns: minmax(0, 1fr); gap: 12px 0; }
  .js-tabel { max-width: 100%; overflow-x: auto; }
}
</style>
