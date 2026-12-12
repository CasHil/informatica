<script setup lang="ts">
/**
 * SQL stap voor stap: links de opdrachten die tot nu toe getypt zijn (de laatste is geel),
 * rechts de tabellen van de database zoals ze er na die opdracht uitzien, onder de code een
 * uitkomst of een foutmelding. Eén klik per stap. Het beeld hangt alleen af van het kliknummer:
 * klik 0 is stappen[0], enzovoort. Elke stap beschrijft de hele stand van de tabellen.
 * Zet `clicks:` op de slide op stappen.length - 1.
 *
 *   <SqlSpoor :stappen="stappen" />
 *
 * Een stap kent:
 * - `sql`: de nieuwe opdracht in deze stap (weglaten: geen nieuwe opdracht).
 * - `fout`: de foutmelding die de opdracht geeft (de opdracht telt dan niet mee in de tabellen).
 * - `uit`: { kolommen, rijen } het resultaat van een SELECT.
 * - `tabellen`: [{ naam, kolommen: [{ naam, type, sleutel? }], rijen, nieuw?, vers? }].
 *   `nieuw`: de tabel is net gemaakt (kop geel). `vers`: rijnummers (vanaf 0) die net zijn toegevoegd.
 * - `zeg`: een korte zin onder het beeld.
 * `een`: alles in één kolom (voor een brede uitkomst).
 * `uitkomsten`: onder elke opdracht staat of hij gelukt is (Gedaan.) of welke fout hij gaf.
 * De stappen worden gemaakt door een klein Python-programma dat de SQL echt uitvoert.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Cel = string | number | null
interface Kol { naam: string; type: string; sleutel?: boolean }
interface Tab { naam: string; kolommen: Kol[]; rijen: Cel[][]; nieuw?: boolean; vers?: number[] }
interface Stap {
  sql?: string
  fout?: string
  uit?: { kolommen: string[]; rijen: Cel[][] }
  tabellen: Tab[]
  zeg?: string
}

const props = defineProps<{ stappen: Stap[]; een?: boolean; uitkomsten?: boolean }>()
const { $clicks } = useSlideContext()
const nu = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), props.stappen.length - 1))
const stap = computed(() => props.stappen[nu.value])
const opdrachten = computed(() =>
  props.stappen.slice(0, nu.value + 1).map((s, i) => ({ sql: s.sql, fout: s.fout, i })).filter(o => o.sql))
const laatste = computed(() => opdrachten.value.length ? opdrachten.value[opdrachten.value.length - 1].i : -1)
const isGetal = (v: Cel) => typeof v === 'number'
</script>

<template>
  <div class="ss" :class="{ 'is-een': een }">
    <div class="ss-code">
      <pre v-if="opdrachten.length"><code><template v-for="o in opdrachten" :key="o.i"><span class="ss-opdr" :class="{ 'is-nu': o.i === laatste }">{{ o.sql }}</span><span v-if="uitkomsten" class="ss-res" :class="o.fout ? 'is-fout' : 'is-ok'">{{ o.fout ? 'Fout: ' + o.fout : 'Gedaan.' }}</span>
</template></code></pre>
      <p v-else class="ss-leeg">Nog niets getypt.</p>
      <p v-if="stap.fout && !uitkomsten" class="ss-fout">Fout: {{ stap.fout }}</p>
      <table v-if="stap.uit" class="ss-tab ss-uit">
        <thead><tr><th v-for="k in stap.uit.kolommen" :key="k">{{ k }}</th></tr></thead>
        <tbody>
          <tr v-for="(r, i) in stap.uit.rijen" :key="i">
            <td v-for="(c, j) in r" :key="j" :class="{ 'is-getal': isGetal(c) }">{{ c }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="ss-db">
      <p v-if="!stap.tabellen.length && !een" class="ss-leeg">De database is leeg.</p>
      <table v-for="t in stap.tabellen" :key="t.naam" class="ss-tab" :class="{ 'is-nieuw': t.nieuw }">
        <caption>{{ t.naam }}</caption>
        <thead>
          <tr><th v-for="k in t.kolommen" :key="k.naam" :class="{ 'is-sleutel': k.sleutel }">{{ k.naam }}</th></tr>
          <tr class="ss-type"><th v-for="k in t.kolommen" :key="k.naam">{{ k.type }}</th></tr>
        </thead>
        <tbody>
          <tr v-for="(r, i) in t.rijen" :key="i" :class="{ 'is-vers': t.vers?.includes(i) }">
            <td v-for="(c, j) in r" :key="j" :class="{ 'is-getal': isGetal(c) }">{{ c }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-if="stap.zeg" class="ss-zeg">{{ stap.zeg }}</p>
  </div>
</template>

<style>
.ss { display: grid; grid-template-columns: 1.4fr 1fr; gap: 14px 24px; margin-top: 8px; align-items: start; }
.ss.is-een { grid-template-columns: 1fr; gap: 6px; }
.ss.is-een .ss-code code { font-size: 15px; line-height: 1.25; }
.ss-res { display: block; margin: -2px 0 8px 4px; padding: 0 6px; font-weight: 700; font-size: 16px; }
.ss-res.is-ok { color: var(--c-moss); }
.ss-res.is-fout { background: var(--c-forest); color: var(--c-cream); display: inline-block; border-radius: 3px; }
.slidev-layout .ss.is-een table.ss-uit { font-size: 15px; margin-top: 6px; }
.slidev-layout .ss.is-een table.ss-uit th, .slidev-layout .ss.is-een table.ss-uit td { padding: 1px 8px 1px 5px; }
.ss-code pre { margin: 0; background: transparent; padding: 0; }
.ss-code code { font-family: var(--f-mono); font-size: 16px; line-height: 1.3; white-space: pre-wrap; display: block; }
.ss-opdr { display: block; margin-bottom: 4px; padding: 1px 4px; border-radius: 3px; color: var(--c-moss); }
.ss-opdr.is-nu { background: var(--c-sunflower); color: var(--c-ink); font-weight: 700; }
.slidev-layout p.ss-leeg { color: var(--c-moss); margin: 0; font-size: var(--t-caption); }
.slidev-layout p.ss-fout { font-family: var(--f-mono); font-size: 18px; font-weight: 700; margin: 8px 0 0; padding: 4px 8px; background: var(--c-forest); color: var(--c-cream); border-radius: 3px; }
.ss-db { display: flex; flex-direction: column; gap: 10px; }
.slidev-layout table.ss-tab { margin: 6px 0 0; font-size: 18px; line-height: 1.1; border-collapse: separate; border-spacing: 0; }
.slidev-layout table.ss-tab caption { caption-side: top; text-align: left; font-family: var(--f-mono); font-weight: 700; font-size: 19px; color: var(--c-forest); padding: 0 0 2px; }
.slidev-layout table.ss-tab th, .slidev-layout table.ss-tab td { padding: 2px 9px 2px 6px; border-bottom: 1px solid var(--c-sage); white-space: nowrap; transition: background-color 0.3s; }
.slidev-layout table.ss-tab th { background: var(--c-cream); font-family: var(--f-mono); }
.slidev-layout table.ss-tab th.is-sleutel { text-decoration: underline; text-underline-offset: 3px; }
.slidev-layout table.ss-tab tr.ss-type th { font-weight: 400; font-size: 14px; color: var(--c-moss); }
.slidev-layout table.ss-tab.is-nieuw th { background: var(--c-sunflower); }
.slidev-layout table.ss-tab tr.is-vers td { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout table.ss-tab td.is-getal { text-align: right; }
.slidev-layout table.ss-uit { margin-top: 10px; }
.slidev-layout table.ss-uit th { background: var(--c-sage); }
.slidev-layout p.ss-zeg { grid-column: 1 / -1; font-size: var(--t-caption); color: var(--c-moss); margin: 4px 0 0; }
@container dia (max-width: 700px) {
  .ss { grid-template-columns: 1fr; gap: 10px; }
  .ss-code code, .ss.is-een .ss-code code { font-size: 16px; }
  .slidev-layout table.ss-tab { font-size: 16px; }
  .slidev-layout table.ss-tab caption { font-size: 17px; }
  .slidev-layout table.ss-tab th, .slidev-layout table.ss-tab td { padding: 2px 6px 2px 4px; white-space: normal; overflow-wrap: anywhere; }
  .slidev-layout table.ss-tab tr.ss-type th { font-size: 16px; }
  .slidev-layout .ss.is-een table.ss-uit { font-size: 16px; }
  .slidev-layout p.ss-fout { font-size: 16px; }
  .ss-res { font-size: 16px; }
}
</style>
