<script setup lang="ts">
/**
 * Van pad naar SELECT: onder een rij tabellen groeit de SQL, één regel per klik.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   klik 0     het pad staat er, de SQL is nog leeg
 *   klik 1..n  de n-de regel van `regels` verschijnt; de tabellen die daarbij horen lichten op
 *   klik n+1   (alleen met `uit`) de uitkomst staat eronder
 *
 * Zet `clicks:` op de slide op regels.length (+ 1 met `uit`).
 *
 *   <PadSql :tabellen="['leerlingen', 'bestellingen', 'broodjes']"
 *           :regels="[{ sql: 'FROM bestellingen', actief: [1], zeg: '...' }, ...]"
 *           :uit="{ kolommen: ['naam', 'broodje'], rijen: [['Sam', 'kaas']] }" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Regel { sql: string; actief: number[]; zeg: string; plek?: number }
interface Uit { kolommen: string[]; rijen: (string | number)[][] }
const props = defineProps<{ tabellen: string[]; regels: Regel[]; uit?: Uit }>()
const { $clicks } = useSlideContext()
const klik = computed(() => $clicks.value ?? 0)
const nu = computed(() => Math.min(klik.value, props.regels.length))
// De regels komen in de volgorde van het denken; `plek` zegt waar ze in de SQL staan (SELECT staat bovenaan).
const zichtbaar = computed(() =>
  props.regels.map((r, i) => ({ ...r, i, plek: r.plek ?? i })).slice(0, nu.value).toSorted((a, b) => a.plek - b.plek))
const actief = computed(() => (nu.value > 0 ? props.regels[nu.value - 1].actief : []))
const zeg = computed(() => (nu.value > 0 ? props.regels[nu.value - 1].zeg : 'Vraag: welke leerling bestelde welk broodje?'))
const toonUit = computed(() => !!props.uit && klik.value > props.regels.length)
</script>

<template>
  <div class="ps">
    <div class="ps-pad">
      <template v-for="(t, i) in tabellen" :key="t">
        <span class="ps-tab" :class="{ 'is-actief': actief.includes(i) }">{{ t }}</span>
        <span v-if="i < tabellen.length - 1" class="ps-pijl">→</span>
      </template>
    </div>
    <div class="ps-onder">
      <pre class="ps-sql"><code><template v-for="(r, i) in zichtbaar" :key="r.i"><span class="ps-regel" :class="{ 'is-nu': r.i === nu - 1 }">{{ r.sql }}</span></template><span v-if="!zichtbaar.length" class="ps-leeg">&nbsp;</span></code></pre>
      <table v-if="toonUit && uit" class="ps-uit">
        <thead><tr><th v-for="k in uit.kolommen" :key="k">{{ k }}</th></tr></thead>
        <tbody><tr v-for="(r, i) in uit.rijen" :key="i"><td v-for="(c, j) in r" :key="j">{{ c }}</td></tr></tbody>
      </table>
    </div>
    <p class="ps-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.ps { margin-top: 4px; }
.ps-pad { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.ps-tab { font-family: var(--f-mono); font-weight: 700; font-size: 22px; padding: 6px 14px; border: 2px solid var(--c-forest); border-radius: 6px; background: var(--c-cream); transition: background-color 0.3s; }
.ps-tab.is-actief { background: var(--c-sunflower); }
.ps-pijl { color: var(--c-moss); font-size: 18px; }
.ps-onder { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 24px; align-items: start; }
.ps-sql { margin: 0; background: var(--c-track); border-radius: 6px; padding: 12px 16px; min-height: 150px; overflow: hidden; }
.ps-sql code { font-family: var(--f-mono); font-size: 20px; line-height: 1.5; white-space: pre; display: block; }
.ps-regel { display: block; padding: 0 4px; border-radius: 3px; }
.ps-regel.is-nu { background: var(--c-sunflower); font-weight: 700; }
.slidev-layout table.ps-uit { font-size: 20px; margin: 0; border-collapse: separate; border-spacing: 0; }
.slidev-layout table.ps-uit th { background: var(--c-sage); font-family: var(--f-mono); padding: 3px 12px 3px 8px; text-align: left; }
.slidev-layout table.ps-uit td { padding: 3px 12px 3px 8px; border-bottom: 1px solid var(--c-sage); }
.slidev-layout p.ps-zeg { font-size: 22px; color: var(--c-moss); margin: 14px 0 0; min-height: 30px; }
@container dia (max-width: 700px) {
  .ps-pad { flex-wrap: wrap; gap: 8px; }
  .ps-tab { font-size: 18px; padding: 4px 10px; }
  .ps-pijl { font-size: 16px; }
  .ps-onder { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .ps-sql { min-height: 0; padding: 10px 12px; }
  .ps-sql code { font-size: 16px; white-space: pre-wrap; overflow-wrap: anywhere; }
  .slidev-layout table.ps-uit { font-size: 16px; }
  .slidev-layout table.ps-uit th, .slidev-layout table.ps-uit td { padding: 3px 8px 3px 6px; }
  .slidev-layout p.ps-zeg { font-size: 20px; }
}
</style>
