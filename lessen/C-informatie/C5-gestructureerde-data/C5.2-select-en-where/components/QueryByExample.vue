<script setup lang="ts">
/**
 * Query by Example: een vraag stellen door een formulier in te vullen in plaats van SQL te typen.
 * Boven elke kolom van de tabel leerlingen staat een vinkje (laat deze kolom zien) en een vak voor een
 * voorwaarde (een voorbeeldwaarde zoals Zeist, of een vergelijking zoals > 3). Ernaast staat de SQL
 * die bij het formulier hoort; de rijen die overblijven lichten op, de rest wordt grijs. Je kunt
 * zelf invullen; de klikken laten vijf voorbeelden zien. Zet `clicks: 4` op de slide.
 *
 *   <QueryByExample />
 *
 * Wat je in een voorwaardevak mag typen: een waarde (dan geldt =), of een vergelijkingsteken
 * (=, <>, <, <=, >, >=) gevolgd door een waarde. Voorwaarden in verschillende kolommen gelden samen (AND).
 */
import { computed, ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client'
import { leerlingen } from '../schooldata'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))

const kolommen: string[] = leerlingen.kolommen
const rijen = leerlingen.rijen as (string | number)[][]
const alle = () => Object.fromEntries(kolommen.map(k => [k, true])) as Record<string, boolean>

interface Voorbeeld { toon: Record<string, boolean>; crit: Record<string, string>; zeg: string }
const enkel = (...namen: string[]) => Object.fromEntries(kolommen.map(k => [k, namen.includes(k)])) as Record<string, boolean>
const VOORBEELDEN: Voorbeeld[] = [
  { toon: alle(), crit: {}, zeg: 'Het formulier is leeg: alle kolommen worden getoond en er is geen voorwaarde. De SQL kiest daarom alle kolommen en alle rijen (SELECT *). Typ zelf een voorwaarde onder een kolom.' },
  { toon: alle(), crit: { woonplaats: 'Zeist' }, zeg: 'Onder woonplaats staat Zeist. Het formulier maakt daar WHERE woonplaats = \'Zeist\' van: alleen de rijen met die waarde blijven over, de rest wordt grijs.' },
  { toon: alle(), crit: { woonplaats: 'Zeist', klas: '4H' }, zeg: 'Een tweede voorwaarde, in een andere kolom. Een rij telt alleen mee als hij aan beide voldoet. In SQL wordt dat AND.' },
  { toon: enkel('voornaam'), crit: { woonplaats: 'Zeist', klas: '4H' }, zeg: 'Alleen het vinkje onder voornaam staat nog aan. Zo kiest SQL alleen die kolom: SELECT voornaam. De voorwaarden werken ook voor kolommen die je niet laat zien.' },
  { toon: enkel('voornaam'), crit: { woonplaats: 'Zeist', klas: '4H', leerling_id: '> 3' }, zeg: 'Met een vergelijkingsteken voor een getal vraag je meer dan een gelijke waarde: > 3 wordt leerling_id > 3. Getallen staan in SQL zonder aanhalingstekens, tekst tussen aanhalingstekens.' },
]

const toon = ref<Record<string, boolean>>({ ...VOORBEELDEN[0].toon })
const crit = ref<Record<string, string>>({ ...VOORBEELDEN[0].crit })
const bewerkt = ref(false)
function laad(i: number) {
  toon.value = { ...VOORBEELDEN[i].toon }
  crit.value = Object.fromEntries(kolommen.map(k => [k, VOORBEELDEN[i].crit[k] ?? '']))
  bewerkt.value = false
}
laad(stap.value)
watch(stap, laad)

const isGetal = (t: string) => /^-?\d+(\.\d+)?$/.test(t)
interface Voorwaarde { kol: string; op: string; waarde: string }
function lees(kol: string, tekst: string): Voorwaarde | null {
  const t = (tekst ?? '').trim()
  if (!t) return null
  const m = t.match(/^(<=|>=|<>|!=|=|<|>)\s*(.*)$/)
  const op = m ? (m[1] === '!=' ? '<>' : m[1]) : '='
  const waarde = (m ? m[2] : t).trim().replace(/^'(.*)'$/, '$1')
  return waarde ? { kol, op, waarde } : null
}
const voorwaarden = computed(() => kolommen.map(k => lees(k, crit.value[k])).filter((v): v is Voorwaarde => v !== null))

function klopt(rij: (string | number)[], v: Voorwaarde) {
  const cel = rij[kolommen.indexOf(v.kol)]
  const getal = isGetal(v.waarde) && isGetal(String(cel))
  const a = getal ? Number(cel) : String(cel)
  const b = getal ? Number(v.waarde) : v.waarde
  switch (v.op) {
    case '=': return a === b
    case '<>': return a !== b
    case '<': return a < b
    case '<=': return a <= b
    case '>': return a > b
    default: return a >= b
  }
}
const overblijft = computed(() => rijen.map(r => voorwaarden.value.every(v => klopt(r, v))))
const aantal = computed(() => overblijft.value.filter(Boolean).length)

const getoond = computed(() => kolommen.filter(k => toon.value[k]))
const sql = computed(() => {
  const regels = [
    `SELECT ${getoond.value.length === 0 ? '...' : getoond.value.length === kolommen.length ? '*' : getoond.value.join(', ')}`,
    `FROM ${leerlingen.naam}`,
  ]
  voorwaarden.value.forEach((v, i) => {
    const w = isGetal(v.waarde) ? v.waarde : `'${v.waarde}'`
    regels.push(`${i === 0 ? 'WHERE' : '  AND'} ${v.kol} ${v.op} ${w}`)
  })
  return regels
})

const zeg = computed(() => {
  if (!bewerkt.value) return VOORBEELDEN[stap.value].zeg
  if (getoond.value.length === 0) return 'Zet minstens één kolom aan, anders weet SQL niet wat hij moet laten zien.'
  const n = voorwaarden.value.length
  const rijtekst = `${aantal.value} van de ${rijen.length} rijen ${aantal.value === 1 ? 'blijft' : 'blijven'} over`
  if (n === 0) return `Er is geen voorwaarde, dus alle rijen tellen mee. ${rijtekst}.`
  return `${n === 1 ? 'Eén voorwaarde' : `${n} voorwaarden`}${n > 1 ? ', allemaal tegelijk (AND)' : ''}: ${rijtekst}.`
})

const is = (v: string | number) => typeof v === 'number'
const wis = () => { toon.value = alle(); crit.value = Object.fromEntries(kolommen.map(k => [k, ''])); bewerkt.value = true }
</script>

<template>
  <div class="qbe">
    <div class="qbe-boven">
      <div class="qbe-schuif">
      <table class="qbe-tabel">
        <thead>
          <tr>
            <th class="qbe-kop" />
            <th v-for="k in kolommen" :key="k" :class="{ 'is-uit': !toon[k] }">{{ k }}</th>
          </tr>
          <tr class="qbe-vorm">
            <th class="qbe-kop">Laat zien</th>
            <td v-for="k in kolommen" :key="k">
              <input v-model="toon[k]" type="checkbox" :aria-label="`Laat ${k} zien`" @click.stop @change="bewerkt = true">
            </td>
          </tr>
          <tr class="qbe-vorm">
            <th class="qbe-kop">Voorwaarde</th>
            <td v-for="k in kolommen" :key="k">
              <input v-model="crit[k]" class="qbe-vak" type="text" autocomplete="off" spellcheck="false" :aria-label="`Voorwaarde voor ${k}`" @click.stop @keydown.stop @input="bewerkt = true">
            </td>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(r, i) in rijen" :key="i" :class="{ 'is-weg': !overblijft[i] }">
            <td class="qbe-kop" />
            <td v-for="(c, j) in r" :key="j" :class="{ 'is-getal': is(c), 'is-uit': !toon[kolommen[j]] }">{{ c }}</td>
          </tr>
        </tbody>
      </table>
      </div>

      <div class="qbe-rechts">
        <p class="qbe-label">De SQL die erbij hoort</p>
        <div class="qbe-sql">
          <div v-for="(r, i) in sql" :key="i" class="qbe-regel">{{ r }}</div>
        </div>
        <p class="qbe-aantal"><b>{{ aantal }}</b> {{ aantal === 1 ? 'rij' : 'rijen' }} in het resultaat</p>
        <button class="les-knop is-stil" @click.stop="wis">Wis formulier</button>
      </div>
    </div>
    <p class="qbe-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.qbe { margin-top: 4px; }
.qbe-boven { display: flex; flex-wrap: wrap; gap: 18px; align-items: flex-start; }
.slidev-layout table.qbe-tabel { margin: 0; font-size: 16px; line-height: 1.15; border-collapse: separate; border-spacing: 0; }
.slidev-layout table.qbe-tabel th,
.slidev-layout table.qbe-tabel td { padding: 3px 10px 3px 8px; border-bottom: 1px solid var(--c-sage); white-space: nowrap; transition: opacity 0.3s, background-color 0.3s; }
.slidev-layout table.qbe-tabel thead th { background: var(--c-cream); font-size: 15px; }
.slidev-layout table.qbe-tabel th.qbe-kop { font-size: 13px; font-weight: 700; color: var(--c-moss); text-align: left; padding-left: 0; }
.slidev-layout table.qbe-tabel td.qbe-kop { padding: 0 4px 0 0; border: 0; }
.slidev-layout table.qbe-tabel tr.qbe-vorm td { background: var(--c-track); text-align: center; }
.slidev-layout table.qbe-tabel td.is-getal { text-align: right; }
.slidev-layout table.qbe-tabel th.is-uit,
.slidev-layout table.qbe-tabel td.is-uit { color: var(--c-muted); font-weight: 400; border-bottom: 1px dashed var(--c-muted); }
.slidev-layout table.qbe-tabel tbody tr:not(.is-weg) td:not(.qbe-kop):not(.is-uit) { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout table.qbe-tabel tbody tr.is-weg td { color: var(--c-muted); text-decoration: line-through; border-bottom: 1px dashed var(--c-muted); }
.qbe-vak { width: 6.2em; font-family: var(--f-mono); font-size: 15px; padding: 2px 6px; border: 1.5px solid var(--c-forest); border-radius: 4px; background: var(--c-cream); color: var(--c-ink); }
.qbe-tabel input[type='checkbox'] { width: 18px; height: 18px; accent-color: var(--c-forest); }
.qbe-rechts { flex: 1 1 230px; min-width: 0; }
.slidev-layout p.qbe-label { font-size: 14px; font-weight: 700; color: var(--c-moss); margin: 0 0 4px; }
.qbe-sql { font-family: var(--f-mono); font-size: 17px; line-height: 1.45; background: var(--c-track); border-radius: var(--r-sm); padding: 8px 10px; }
.qbe-regel { white-space: pre; overflow-wrap: anywhere; }
.slidev-layout p.qbe-aantal { font-size: 16px; margin: 8px 0 6px; color: var(--c-forest); }
.slidev-layout p.qbe-zeg { font-size: 16px; margin: 10px 0 0; line-height: 1.3; min-height: 3.6em; }
@container dia (max-width: 700px) {
  .qbe-boven { flex-direction: column; gap: 12px; }
  .qbe-schuif { max-width: 100%; overflow-x: auto; }
  .slidev-layout table.qbe-tabel thead th { font-size: 16px; }
  .slidev-layout table.qbe-tabel th.qbe-kop { font-size: 16px; }
  .qbe-vak { font-size: 16px; height: 34px; box-sizing: border-box; }
  .qbe-tabel input[type="checkbox"] { width: 34px; height: 34px; }
  .slidev-layout p.qbe-label { font-size: 16px; }
  .qbe-rechts { flex: none; width: 100%; }
  .qbe-rechts .les-knop { min-height: 34px; }
}
</style>
