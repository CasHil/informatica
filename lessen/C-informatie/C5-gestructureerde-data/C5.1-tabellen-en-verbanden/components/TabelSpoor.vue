<script setup lang="ts">
/**
 * Een tabel waarop je stap voor stap ziet welke rijen en kolommen een vraag kiest.
 * Eén klik per stap. Het beeld hangt alleen af van het kliknummer: klik 0 is stappen[0],
 * klik 1 is stappen[1], enzovoort. Elke stap beschrijft de hele stand (niets wordt overgeërfd),
 * dus vooruit, terug en springen geven hetzelfde beeld. Zet `clicks:` op de slide op
 * stappen.length - 1.
 *
 *   <TabelSpoor
 *     :tabel="leerlingen"
 *     :sql="['SELECT voornaam, klas', 'FROM leerlingen', `WHERE woonplaats = 'Zeist'`]"
 *     :stappen="[
 *       {},
 *       { regel: [1] },
 *       { regel: [2], rij: [0, 4, 7] },
 *       { regel: [0], rij: [0, 4, 7], kol: ['voornaam', 'klas'] },
 *       { regel: [0], rij: [0, 4, 7], kol: ['voornaam', 'klas'], uit: { kolommen: [...], rijen: [...] } },
 *     ]" />
 *
 * Een stap kent:
 * - `regel`: nummers (vanaf 0) van de regels van de zoekopdracht die oplichten.
 * - `rij`: nummers (vanaf 0, in de volgorde van de tabel) van de gekozen rijen. De rest wordt grijs.
 * - `kol`: namen van de gekozen kolommen. De rest wordt grijs.
 * - `volgorde`: de rijnummers in de volgorde waarin ze getoond worden (sorteren; rijen schuiven).
 * - `groep`: een kolomnaam; rijen met dezelfde waarde krijgen dezelfde kleur (groeperen).
 * - `sql`: vervangt voor deze stap de regels van de zoekopdracht (bijvoorbeeld AND in plaats van OR).
 * - `uit`: het resultaat: { kolommen, rijen }, rechtsonder getoond.
 * - `zeg`: een korte zin die onder de tabel staat.
 *
 * Verder: `toon` (alleen deze kolommen tonen), `blokken` (de rijen verdelen over naast elkaar
 * staande blokken, bij lange tabellen) en `code` (laat de rijen ook zien als Python-dictionaries,
 * zoals in D1.17; dezelfde rijen en kolommen lichten daar ook op).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Cel = string | number
interface Tabel { naam: string; kolommen: string[]; rijen: Cel[][] }
interface Uit { kolommen: string[]; rijen: Cel[][] }
interface Stap {
  regel?: number[]
  rij?: number[]
  kol?: string[]
  volgorde?: number[]
  groep?: string
  sql?: string[]
  uit?: Uit
  zeg?: string
}

const props = withDefaults(defineProps<{
  tabel: Tabel
  sql?: string[]
  stappen?: Stap[]
  toon?: string[]
  blokken?: number
  code?: boolean
}>(), { sql: () => [], stappen: () => [{}], blokken: 1, code: false })

const { $clicks } = useSlideContext()
const stap = computed<Stap>(() => {
  const i = Math.min(Math.max(0, $clicks.value ?? 0), props.stappen.length - 1)
  return props.stappen[i] ?? {}
})

const sqlRegels = computed(() => stap.value.sql ?? props.sql)
const kolommen = computed(() => props.toon ?? props.tabel.kolommen)
const kolIndex = (naam: string) => props.tabel.kolommen.indexOf(naam)
const volgorde = computed(() => stap.value.volgorde ?? props.tabel.rijen.map((_, i) => i))
const gekozenRij = (r: number) => !stap.value.rij || stap.value.rij.includes(r)
const gekozenKol = (k: string) => !stap.value.kol || stap.value.kol.includes(k)
const eenKeuze = computed(() => !!stap.value.rij || !!stap.value.kol)

function celKlasse(r: number, k: string) {
  if (!eenKeuze.value) return ''
  const rij = gekozenRij(r)
  const kol = gekozenKol(k)
  if (rij && kol) return stap.value.rij && stap.value.kol ? 'is-cel' : stap.value.rij ? 'is-cel' : 'is-kolom'
  return 'is-uit'
}
const isGetal = (v: Cel) => typeof v === 'number' || /^-?\d+(\.\d+)?$/.test(String(v))

// Groepen krijgen een kleur in de volgorde waarin ze voorkomen.
const groepKleur = computed(() => {
  const g = stap.value.groep
  if (!g) return {} as Record<string, number>
  const ix = kolIndex(g)
  const uit: Record<string, number> = {}
  for (const r of volgorde.value) {
    const w = String(props.tabel.rijen[r][ix])
    if (!(w in uit)) uit[w] = Object.keys(uit).length
  }
  return uit
})
const groepVan = (r: number) => {
  const g = stap.value.groep
  if (!g) return -1
  return groepKleur.value[String(props.tabel.rijen[r][kolIndex(g)])] ?? -1
}

const blokRijen = computed(() => {
  const n = Math.max(1, props.blokken)
  const per = Math.ceil(volgorde.value.length / n)
  return Array.from({ length: n }, (_, b) => volgorde.value.slice(b * per, (b + 1) * per))
})

function pyWaarde(v: Cel) {
  return isGetal(v) ? String(v) : `"${v}"`
}
</script>

<template>
  <div class="ts" :class="{ 'ts-code': code }">
    <div class="ts-boven">
      <pre v-if="code" class="ts-py"><span class="ts-py-rij">[</span><template v-for="r in volgorde" :key="r"><span class="ts-py-rij" :class="{ 'is-rij': stap.rij?.includes(r) && !stap.kol, 'is-uit': stap.rij && !stap.rij.includes(r) }">  {<template v-for="(k, j) in tabel.kolommen" :key="k">{{ j ? ', ' : '' }}<span class="ts-py-paar" :class="{ 'is-paar': stap.kol?.includes(k) && gekozenRij(r), 'is-uit': !!stap.kol && !stap.kol.includes(k) }">"{{ k }}": {{ pyWaarde(tabel.rijen[r][j]) }}</span></template>},</span></template><span class="ts-py-rij">]</span></pre>
      <div class="ts-blokken">
        <table v-for="(blok, b) in blokRijen" :key="b" class="ts-tabel">
          <thead>
            <tr>
              <th v-for="k in kolommen" :key="k" :class="{ 'is-kolom': stap.kol?.includes(k), 'is-uit': stap.kol && !stap.kol.includes(k) }">{{ k }}</th>
            </tr>
          </thead>
          <TransitionGroup tag="tbody" name="ts-schuif">
            <tr v-for="r in blok" :key="r" :class="['ts-g' + groepVan(r), { 'is-groep': groepVan(r) >= 0 }]">
              <td v-for="k in kolommen" :key="k" :class="[celKlasse(r, k), { 'is-getal': isGetal(tabel.rijen[r][kolIndex(k)]) }]">
                {{ tabel.rijen[r][kolIndex(k)] }}
              </td>
            </tr>
          </TransitionGroup>
        </table>
      </div>
    </div>
    <div class="ts-onder" :class="{ 'is-leeg': !sqlRegels.length && !stap.uit }">
      <div v-if="sqlRegels.length" class="ts-sql">
        <div v-for="(r, i) in sqlRegels" :key="i" class="ts-regel" :class="{ 'is-aan': stap.regel?.includes(i) }">{{ r }}</div>
      </div>
      <div v-if="stap.uit" class="ts-uit">
        <table class="ts-tabel ts-resultaat">
          <thead><tr><th v-for="k in stap.uit.kolommen" :key="k">{{ k }}</th></tr></thead>
          <tbody>
            <tr v-for="(r, i) in stap.uit.rijen" :key="i">
              <td v-for="(v, j) in r" :key="j" :class="{ 'is-getal': isGetal(v) }">{{ v }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <p v-if="stap.zeg" class="ts-zeg">{{ stap.zeg }}</p>
  </div>
</template>

<style>
.ts { margin-top: 6px; }
.ts-boven { display: flex; gap: 24px; align-items: flex-start; }
.ts-code .ts-boven { gap: 20px; }
.ts-blokken { display: flex; gap: 28px; align-items: flex-start; }
.slidev-layout table.ts-tabel {
  margin-top: 0;
  font-size: 18px;
  line-height: 1.15;
  border-collapse: separate;
  border-spacing: 0;
}
.slidev-layout table.ts-tabel th,
.slidev-layout table.ts-tabel td {
  padding: 4px 14px 4px 10px;
  border-bottom: 1px solid var(--c-sage);
  transition: background-color 0.3s, opacity 0.3s;
  white-space: nowrap;
}
.slidev-layout table.ts-tabel th { background: var(--c-cream); font-size: 17px; }
.slidev-layout table.ts-tabel td.is-getal { text-align: right; }
.ts-blokken table.ts-tabel th,
.ts-blokken table.ts-tabel td { font-size: 16px; padding: 2px 10px 2px 8px; }
.slidev-layout table.ts-tabel th.is-kolom { background: var(--c-sage); }
.slidev-layout table.ts-tabel th.is-uit { color: #625F55; font-weight: 400; border-bottom: 1px dashed #625F55; }
.slidev-layout table.ts-tabel td.is-cel { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout table.ts-tabel td.is-kolom { background: var(--c-sage); }
.slidev-layout table.ts-tabel td.is-uit { color: #625F55; border-bottom: 1px dashed #625F55; }
.slidev-layout table.ts-tabel tr.is-groep td { color: var(--c-ink); }
.slidev-layout table.ts-tabel tr.ts-g0 td { background: var(--c-sunflower); }
.slidev-layout table.ts-tabel tr.ts-g1 td { background: var(--c-sage); }
.slidev-layout table.ts-tabel tr.ts-g2 td { background: var(--c-moss); color: var(--c-cream); }
.slidev-layout table.ts-tabel tr.ts-g3 td { background: var(--c-forest); color: var(--c-cream); }
.ts-schuif-move { transition: transform 0.6s cubic-bezier(0.33, 1, 0.68, 1); }

.ts-py {
  margin: 0;
  font-family: var(--f-mono);
  font-size: 15px;
  line-height: 1.5;
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 8px 12px;
  white-space: pre;
  flex: none;
}
.slidev-layout pre.ts-py { font-size: 15px !important; line-height: 1.5 !important; padding: 8px 12px !important; }
.ts-py-rij { display: block; border-radius: 3px; transition: opacity 0.3s, background-color 0.3s; }
.ts-py-rij.is-rij { background: var(--c-sunflower); }
.ts-py-rij.is-uit { color: #625F55; }
.ts-py-paar { transition: opacity 0.3s, background-color 0.3s; }
.ts-py-paar.is-paar { background: var(--c-sunflower); font-weight: 700; }
.ts-py-paar.is-uit { color: #625F55; text-decoration: line-through; }

.ts-onder { display: flex; gap: 40px; align-items: flex-start; margin-top: 18px; min-height: 0; }
.ts-onder.is-leeg { display: none; }
.ts-sql {
  font-family: var(--f-mono);
  font-size: 20px;
  line-height: 1.45;
  flex: none;
}
.ts-regel { padding: 0 8px; border-radius: 4px; transition: background-color 0.3s; white-space: pre; }
.ts-regel.is-aan { background: var(--c-sunflower); font-weight: 700; }
.ts-uit { flex: none; }
.slidev-layout table.ts-resultaat th { background: var(--c-forest); color: var(--c-cream); border-bottom: 0; }
.slidev-layout table.ts-resultaat td { background: #EDE5D0; }
.slidev-layout p.ts-zeg { font-size: var(--t-caption); color: var(--c-moss); margin: 8px 0 0; }
@media (prefers-reduced-motion: reduce) {
  .ts-schuif-move { transition: none; }
}
@container dia (max-width: 700px) {
  .ts-boven, .ts-code .ts-boven { flex-direction: column; gap: 12px; max-width: 100%; }
  .ts-blokken { flex-direction: column; gap: 12px; max-width: 100%; overflow-x: auto; }
  .slidev-layout table.ts-tabel { font-size: 16px; }
  .slidev-layout table.ts-tabel th, .slidev-layout table.ts-tabel td { padding: 3px 8px 3px 6px; font-size: 16px; }
  .slidev-layout pre.ts-py { font-size: 16px !important; max-width: 100%; overflow-x: auto; box-sizing: border-box; }
  .ts-onder { flex-direction: column; gap: 12px; margin-top: 12px; max-width: 100%; }
  .ts-sql { font-size: 18px; max-width: 100%; overflow-x: auto; }
  .ts-uit { max-width: 100%; overflow-x: auto; }
}
</style>
