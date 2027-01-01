<script setup lang="ts">
/**
 * UPDATE en DELETE op twee tabellen die naar elkaar verwijzen: leden en uitleningen (lid_id in
 * uitleningen is een vreemde sleutel naar leden). Elke stap voert één opdracht uit op de uitkomst
 * van de vorige. Een DELETE van een lid waar nog een uitlening naar wijst, weigert de database;
 * die controle zit in de code hieronder, het is geen getypte uitkomst. Het beeld hangt alleen af
 * van het kliknummer (de opdrachten tot en met die stap worden opnieuw uitgevoerd). Zet
 * `clicks: 5` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(5, Math.max(0, $clicks.value ?? 0)))

interface Lid { id: number; naam: string }
interface Uitl { id: number; lid: number; boek: string }
interface Db { leden: Lid[]; uitl: Uitl[] }
interface Gevolg { db: Db; fout?: string; raakt: { leden: number[]; uitl: number[] }; blokkeert: number[]; aantal: number }

const begin: Db = {
  leden: [{ id: 1, naam: 'Sam' }, { id: 2, naam: 'Noor' }, { id: 3, naam: 'Daan' }],
  uitl: [{ id: 1, lid: 2, boek: 'Sterrenkunde' }, { id: 2, lid: 1, boek: 'Kookboek' }, { id: 3, lid: 2, boek: 'Atlas' }, { id: 4, lid: 3, boek: 'Schaken' }],
}

function verwijderLid(db: Db, id: number): Gevolg {
  const wijzers = db.uitl.filter(u => u.lid === id).map(u => u.id)
  if (wijzers.length) return { db, fout: 'FOREIGN KEY constraint failed', raakt: { leden: [id], uitl: [] }, blokkeert: wijzers, aantal: 0 }
  const raak = db.leden.filter(l => l.id === id).map(l => l.id)
  return { db: { ...db, leden: db.leden.filter(l => l.id !== id) }, raakt: { leden: raak, uitl: [] }, blokkeert: [], aantal: raak.length }
}
function verwijderUitl(db: Db, waar: (u: Uitl) => boolean): Gevolg {
  const raak = db.uitl.filter(waar).map(u => u.id)
  return { db: { ...db, uitl: db.uitl.filter(u => !waar(u)) }, raakt: { leden: [], uitl: raak }, blokkeert: [], aantal: raak.length }
}

const opdrachten: { sql: string[]; doe: (db: Db) => Gevolg }[] = [
  {
    sql: ['UPDATE leden', "SET naam = 'Noortje'", 'WHERE lid_id = 2;'],
    doe: (db) => {
      const raak = db.leden.filter(l => l.id === 2).map(l => l.id)
      return { db: { ...db, leden: db.leden.map(l => (l.id === 2 ? { ...l, naam: 'Noortje' } : l)) }, raakt: { leden: raak, uitl: [] }, blokkeert: [], aantal: raak.length }
    },
  },
  { sql: ['DELETE FROM uitleningen', 'WHERE uitlening_id = 4;'], doe: db => verwijderUitl(db, u => u.id === 4) },
  { sql: ['DELETE FROM leden', 'WHERE lid_id = 2;'], doe: db => verwijderLid(db, 2) },
  { sql: ['DELETE FROM uitleningen', 'WHERE lid_id = 2;'], doe: db => verwijderUitl(db, u => u.lid === 2) },
  { sql: ['DELETE FROM leden', 'WHERE lid_id = 2;'], doe: db => verwijderLid(db, 2) },
]

// De toestand voor en na de opdracht van deze stap, door alle opdrachten tot dan toe uit te voeren.
const voor = computed(() => opdrachten.slice(0, Math.max(0, stap.value - 1)).reduce((db, o) => o.doe(db).db, begin))
const NIETS = { raakt: { leden: [], uitl: [] }, blokkeert: [], aantal: 0 }
const gevolg = computed<Gevolg>(() => (stap.value ? opdrachten[stap.value - 1].doe(voor.value) : { ...NIETS, db: voor.value }))
const na = computed(() => gevolg.value.db)

const ledenRijen = computed(() => voor.value.leden.map(l => ({
  l: na.value.leden.find(x => x.id === l.id) ?? l,
  weg: !na.value.leden.some(x => x.id === l.id),
})))
const uitlRijen = computed(() => voor.value.uitl.map(u => ({ u, weg: !na.value.uitl.some(x => x.id === u.id) })))

const sql = computed(() => (stap.value ? opdrachten[stap.value - 1].sql : ['Nog geen opdracht uitgevoerd.']))
const noor = computed(() => voor.value.leden.find(l => l.id === 2)?.naam ?? '')
const nu = computed(() => na.value.leden.find(l => l.id === 2)?.naam ?? '')

const zin = computed(() => {
  const g = gevolg.value
  switch (stap.value) {
    case 0: return 'Twee tabellen: leden, en uitleningen met een lid_id dat naar leden verwijst. Elke stap voert één opdracht uit. UPDATE verandert gegevens die er al zijn, DELETE gooit rijen weg.'
    case 1: return `UPDATE verandert een waarde in bestaande rijen. SET zegt wat er verandert, WHERE zegt in welke rijen. Alleen lid 2 voldoet: ${noor.value} heet nu ${nu.value}. ${g.aantal} rij gewijzigd. Zonder WHERE zou elk lid die naam krijgen.`
    case 2: return `DELETE FROM gooit de rijen weg die bij WHERE passen. Uitlening 4 is weg: ${g.aantal} rij verwijderd. Niets wees naar deze uitlening, dus de database vindt het goed.`
    case 3: return `Je wilt lid 2 weggooien, maar uitlening ${g.blokkeert.join(' en ')} wijst naar dat lid. De database weigert (${g.fout}): anders bleven er uitleningen over van een lid dat niet meer bestaat. Er is niets veranderd.`
    case 4: return `Eerst weggooien wat naar lid 2 wijst. Uitlening ${g.raakt.uitl.join(' en ')} gaan weg: ${g.aantal} rijen verwijderd. Nu wijst er niets meer naar lid 2.`
    default: return `Dezelfde DELETE als twee stappen terug, nu zonder uitleningen die naar lid 2 wijzen. Het lukt: ${g.aantal} rij verwijderd. Eerst weg wat wijst, dan pas waar naar gewezen wordt.`
  }
})
</script>

<template>
  <div class="ws">
    <div class="ws-boven">
      <pre class="ws-sql" :class="{ 'is-fout': gevolg.fout }">{{ sql.join('\n') }}</pre>
      <div v-if="gevolg.fout" class="ws-melding is-fout">Fout: {{ gevolg.fout }}</div>
      <div v-else-if="stap" class="ws-melding">Gelukt: {{ gevolg.aantal }} {{ gevolg.aantal === 1 ? 'rij' : 'rijen' }} geraakt.</div>
      <div v-else class="ws-melding">&nbsp;</div>
    </div>
    <div class="ws-tabellen">
      <div class="ws-tabel">
        <div class="ws-titel">leden</div>
        <table>
          <thead><tr><th>lid_id</th><th>naam</th></tr></thead>
          <tbody>
            <tr v-for="r in ledenRijen" :key="r.l.id"
              :class="{ 'is-weg': r.weg, 'is-nieuw': !gevolg.fout && !r.weg && gevolg.raakt.leden.includes(r.l.id), 'is-geweigerd': gevolg.fout && gevolg.raakt.leden.includes(r.l.id) }">
              <td>{{ r.l.id }}</td><td>{{ r.l.naam }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="ws-tabel">
        <div class="ws-titel">uitleningen</div>
        <table>
          <thead><tr><th>uitlening_id</th><th>lid_id</th><th>boek</th></tr></thead>
          <tbody>
            <tr v-for="r in uitlRijen" :key="r.u.id" :class="{ 'is-weg': r.weg, 'is-blokkeert': gevolg.blokkeert.includes(r.u.id) }">
              <td>{{ r.u.id }}</td><td>{{ r.u.lid }}</td><td>{{ r.u.boek }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <p class="ws-zin">{{ zin }}</p>
  </div>
</template>

<style scoped>
.ws { display: flex; flex-direction: column; gap: 10px; }
.ws-boven { display: grid; grid-template-columns: 1.3fr 1fr; gap: 14px; align-items: start; }
.ws-sql { margin: 0; font-family: var(--f-mono, monospace); font-size: 16px; line-height: 1.4; background: #ffffff; border: 1px solid var(--c-rule); border-radius: 8px; padding: 8px 12px; color: var(--c-forest); min-height: 4.4em; white-space: pre-wrap; }
.ws-sql.is-fout { border-color: #a8341f; }
.ws-melding { font-weight: 700; font-size: 16px; color: var(--c-moss); padding-top: 8px; }
.ws-melding.is-fout { color: #a8341f; }
.ws-tabellen { display: grid; grid-template-columns: 1fr 1.5fr; gap: 20px; align-items: start; }
.ws-titel { font-family: var(--f-mono, monospace); font-weight: 700; font-size: 18px; color: var(--c-forest); }
table { border-collapse: collapse; width: 100%; font-size: 16px; }
th { text-align: left; font-weight: 700; color: var(--c-moss); padding: 2px 8px; border-bottom: 2px solid var(--c-sage); }
td { padding: 3px 8px; border-bottom: 1px solid var(--c-rule); }
tr.is-weg td { background: #f6d6cd; text-decoration: line-through; text-decoration-color: #a8341f; }
tr.is-nieuw td { background: var(--c-sunflower); font-weight: 700; }
tr.is-geweigerd td { background: #f6d6cd; font-weight: 700; }
tr.is-blokkeert td { background: #cfeaf1; font-weight: 700; }
.ws-zin { margin: 0; font-size: 18px; line-height: 1.4; min-height: 4.2em; color: var(--c-ink); }
@media (max-width: 640px) { .ws-boven, .ws-tabellen { grid-template-columns: 1fr; } }
</style>
