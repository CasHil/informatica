<script setup lang="ts">
/**
 * Wat een gewone JOIN (inner join) weggooit: een rij zonder partner in de andere tabel komt niet in
 * het resultaat. Links de leerlingen, rechts de vakken, elk met het aantal rijen in `cijfers` dat
 * naar hen verwijst. Wie er 0 heeft, valt weg. De stappen: 0 de tabellen, 1 JOIN met leerlingen,
 * 2 JOIN met vakken, 3 LEFT JOIN houdt ze wel. Het beeld hangt alleen af van het kliknummer, dus
 * zet `clicks: 3` op de slide. De aantallen worden berekend uit de gegevens (gelijk aan
 * schooldb.sql in C5.1), niet getypt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(3, Math.max(0, $clicks.value ?? 0)))

const leerlingen: [number, string][] = [
  [1, 'Sam'], [2, 'Noor'], [3, 'Daan'], [4, 'Yara'], [5, 'Milan'], [6, 'Lotte'], [7, 'Ravi'], [8, 'Fenna'],
]
const vakken: [number, string][] = [[1, 'Wiskunde'], [2, 'Engels'], [3, 'Informatica'], [4, 'Biologie']]
// De kolommen leerling_id en vak_id van de 24 rijen in cijfers.
const cijfers: [number, number][] = [
  [1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3], [3, 1], [3, 2], [3, 3], [4, 1], [4, 3], [5, 1],
  [5, 2], [5, 3], [6, 1], [6, 2], [7, 2], [7, 3], [1, 1], [3, 1], [5, 1], [6, 1], [2, 3], [7, 3],
]

const aantalL = (id: number) => cijfers.filter(c => c[0] === id).length
const aantalV = (id: number) => cijfers.filter(c => c[1] === id).length
const zonderL = computed(() => leerlingen.filter(l => aantalL(l[0]) === 0))
const zonderV = computed(() => vakken.filter(v => aantalV(v[0]) === 0))
const metL = computed(() => leerlingen.length - zonderL.value.length)
const metV = computed(() => vakken.length - zonderV.value.length)

const zin = computed(() => {
  const n = cijfers.length
  if (stap.value === 0) {
    return `Links 8 leerlingen, rechts 4 vakken. In de tabel cijfers staan ${n} cijfers, elk met een leerling_id en een vak_id. Achter elke naam staat hoeveel cijfers er naar die naam verwijzen. Dat tellen gebeurt pas bij de volgende stap.`
  }
  if (stap.value === 1) {
    return `JOIN leerlingen met cijfers: elke leerling wordt aan zijn cijfers gekoppeld. ${zonderL.value[0][1]} heeft ${aantalL(zonderL.value[0][0])} cijfers en dus geen partner. Zij valt weg: van de ${leerlingen.length} leerlingen blijven er ${metL.value} over in het resultaat. Er verdwijnt geen cijfer, want elk cijfer hoort bij een leerling.`
  }
  if (stap.value === 2) {
    return `JOIN vakken met cijfers werkt hetzelfde. ${zonderV.value[0][1]} heeft ${aantalV(zonderV.value[0][0])} cijfers en valt weg: van de ${vakken.length} vakken blijven er ${metV.value} over. Een JOIN houdt alleen rijen die een partner hebben.`
  }
  return `LEFT JOIN houdt alle rijen van de linkertabel vast, ook ${zonderL.value[0][1]}, die geen cijfers heeft: bij haar staat in de kolommen van cijfers een lege waarde (NULL). Met een gewone JOIN was ze weg. Het aantal rijen in het resultaat is dan ${n + zonderL.value.length} in plaats van ${n}.`
})

const vervalt = (aantal: number) => stap.value >= 1 && aantal === 0
</script>

<template>
  <div class="jv">
    <div class="jv-tabellen">
      <div class="jv-tabel" :class="{ 'is-uit': stap === 2 }">
        <div class="jv-titel">leerlingen</div>
        <table>
          <thead><tr><th>leerling_id</th><th>voornaam</th><th>cijfers</th><th></th></tr></thead>
          <tbody>
            <tr v-for="l in leerlingen" :key="l[0]" :class="{ 'is-weg': stap === 1 && vervalt(aantalL(l[0])), 'is-leeg': stap === 3 && aantalL(l[0]) === 0 }">
              <td>{{ l[0] }}</td><td>{{ l[1] }}</td>
              <td class="jv-n">{{ stap >= 1 ? aantalL(l[0]) : '' }}</td>
              <td class="jv-tag">
                <template v-if="stap === 1 && vervalt(aantalL(l[0]))">valt weg</template>
                <template v-else-if="stap === 3 && aantalL(l[0]) === 0">blijft, met NULL</template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="jv-tabel" :class="{ 'is-uit': stap === 1 }">
        <div class="jv-titel">vakken</div>
        <table>
          <thead><tr><th>vak_id</th><th>naam</th><th>cijfers</th><th></th></tr></thead>
          <tbody>
            <tr v-for="v in vakken" :key="v[0]" :class="{ 'is-weg': stap === 2 && vervalt(aantalV(v[0])) }">
              <td>{{ v[0] }}</td><td>{{ v[1] }}</td>
              <td class="jv-n">{{ stap >= 2 ? aantalV(v[0]) : '' }}</td>
              <td class="jv-tag"><template v-if="stap === 2 && vervalt(aantalV(v[0]))">valt weg</template></td>
            </tr>
          </tbody>
        </table>
        <div class="jv-sql" v-if="stap > 0">
          <code v-if="stap === 1">FROM leerlingen JOIN cijfers</code>
          <code v-else-if="stap === 2">FROM vakken JOIN cijfers</code>
          <code v-else>FROM leerlingen LEFT JOIN cijfers</code>
        </div>
      </div>
    </div>
    <p class="jv-zin">{{ zin }}</p>
  </div>
</template>

<style scoped>
.jv { display: flex; flex-direction: column; gap: 10px; }
.jv-tabellen { display: grid; grid-template-columns: 1.3fr 1fr; gap: 20px; align-items: start; }
.jv-titel { font-family: var(--f-mono, monospace); font-weight: 700; font-size: 18px; color: var(--c-forest); margin-bottom: 2px; }
table { border-collapse: collapse; width: 100%; font-size: 16px; }
th { text-align: left; font-weight: 700; color: var(--c-moss); padding: 2px 8px; border-bottom: 2px solid var(--c-sage); }
td { padding: 3px 8px; border-bottom: 1px solid var(--c-rule); }
.jv-n { font-variant-numeric: tabular-nums; text-align: right; }
.jv-tag { font-size: 14px; font-weight: 700; color: #a8341f; white-space: nowrap; }
.jv-tabel { transition: opacity 0.3s; }
.jv-tabel.is-uit { opacity: 0.35; }
tr.is-weg td { background: #f6d6cd; text-decoration: line-through; text-decoration-color: #a8341f; }
tr.is-weg td.jv-tag { text-decoration: none; }
tr.is-leeg td { background: var(--c-sunflower); }
tr.is-leeg td.jv-tag { color: var(--c-ink); }
.jv-sql { margin-top: 8px; font-family: var(--f-mono, monospace); font-size: 15px; color: var(--c-forest); }
.jv-zin { margin: 0; font-size: 18px; line-height: 1.4; color: var(--c-ink); min-height: 4.2em; }
@media (max-width: 640px) { .jv-tabellen { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) { .jv-tabel { transition: none; } }
@container dia (max-width: 700px) {
  .jv-tabellen { grid-template-columns: minmax(0, 1fr); }
  .jv-tag { font-size: 16px; }
  .jv-sql { font-size: 16px; }
}
@container dia (max-width: 700px) { .jv-sql code { font-size: 16px; } }
</style>
