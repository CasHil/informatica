<script setup lang="ts">
/**
 * Een SPARQL-vraag stap voor stap: patroon voor patroon, met de tabel van bindingen en de
 * feiten uit de bronnen die bij dat patroon passen. Het beeld hangt alleen af van het kliknummer.
 *
 *   <PatroonSpoor :patronen="[['?club','ex:ligtIn','ex:utrecht'], ['?leerling','ex:speeltBij','?club']]" />
 *
 * Klik 0: alleen de patronen (voorspel eerst). Klik n (vanaf `at`): de eerste n patronen zijn toegepast.
 * `markeer`: vanaf die klik krijgt de variabele (in alle patronen en in de tabel) een rand.
 * `kolommen`: welke variabelen de tabel toont (standaard alle tot nu toe).
 * Zet `clicks:` op de slide gelijk aan het aantal patronen (plus één bij `markeer` na het laatste patroon).
 * De feiten staan in data.ts (de .ttl-bestanden in de lesmap).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { na, variabelen, type Patroon } from './rekenen'

const props = withDefaults(defineProps<{
  patronen: Patroon[]
  at?: number
  markeer?: { var: string; vanaf: number }
  kolommen?: string[]
}>(), { at: 1 })

const { $clicks } = useSlideContext()
const k = computed(() => Math.max(0, Math.min(props.patronen.length, ($clicks.value ?? 0) - props.at + 1)))
const res = computed(() => na(props.patronen, k.value))
const kol = computed(() => props.kolommen ?? variabelen(props.patronen, k.value))
const mark = computed(() => (props.markeer && ($clicks.value ?? 0) >= props.markeer.vanaf ? props.markeer.var : ''))
const kort = (x: string) => x.replace(/^ex:/, '')
const soort = (x: string) => (x.startsWith('?') ? 'v' : x.startsWith('"') || /^\d+$/.test(x) ? 'w' : 'a')
</script>

<template>
  <div class="ps">
    <div class="ps-links">
      <div class="ps-kop">Patronen</div>
      <div
        v-for="(p, i) in patronen" :key="i" class="ps-patroon"
        :class="{ 'is-nu': i === k - 1, 'is-later': i >= k && k > 0, 'is-klaar': i < k - 1 }"
      >
        <span v-for="(x, j) in p" :key="j" class="ps-chip" :class="[`ps-${soort(x)}`, { 'is-mark': x === mark }]">{{ x }}</span>
      </div>
      <div class="ps-kop ps-kop2">Rijen na {{ k }} van {{ patronen.length }} patronen</div>
      <table v-if="k > 0 && kol.length" class="ps-tabel">
        <thead><tr><th v-for="c in kol" :key="c" :class="{ 'is-mark': c === mark }">{{ c }}</th></tr></thead>
        <tbody>
          <tr v-for="(b, i) in res.bind" :key="i">
            <td v-for="c in kol" :key="c" :class="{ 'is-mark': c === mark }">{{ b[c] ? kort(b[c]) : '' }}</td>
          </tr>
          <tr v-if="!res.bind.length"><td :colspan="kol.length" class="ps-leeg">geen rijen</td></tr>
        </tbody>
      </table>
      <p v-else class="ps-leeg">Nog niets toegepast.</p>
    </div>
    <div class="ps-rechts">
      <div class="ps-kop">{{ k > 0 ? `Feiten die bij patroon ${k} passen` : 'Feiten uit de bronnen' }}</div>
      <template v-if="k > 0">
        <div v-for="(t, i) in res.gebruikt" :key="i" class="ps-feit">
          <span class="ps-bron">{{ t[0] }}</span><span>{{ kort(t[1]) }} {{ kort(t[2]) }} {{ kort(t[3]) }}</span>
        </div>
        <p v-if="!res.gebruikt.length" class="ps-leeg">geen</p>
      </template>
      <p v-else class="ps-leeg">Drie bronnen: school, club, gemeente.</p>
    </div>
  </div>
</template>

<style>
.ps { display: grid; grid-template-columns: 500px 1fr; gap: 20px; margin-top: 0; }
.ps-kop { font-size: 18px; color: var(--c-moss); font-weight: 700; margin-bottom: 6px; }
.ps-kop2 { margin-top: 8px; }
.ps-patroon { display: flex; gap: 6px; margin-bottom: 3px; padding: 2px 4px; border-left: 5px solid transparent; transition: opacity .2s; }
.ps-patroon.is-nu { border-left-color: var(--c-forest); }
.ps-patroon.is-later { color: var(--c-muted); border-left-style: dashed; border-left-color: var(--c-muted); }
.ps-chip { font-family: var(--f-mono); font-size: 18px; padding: 1px 9px; border-radius: 6px; white-space: nowrap; }
.ps-v { background: var(--c-sunflower); color: var(--c-ink); }
.ps-a { background: var(--c-sage); color: var(--c-ink); }
.ps-w { background: var(--c-cream); color: var(--c-ink); border: 1.5px solid var(--c-forest); }
.ps-chip.is-mark { outline: 3px solid var(--c-forest); outline-offset: 2px; }
.ps-tabel { border-collapse: collapse; font-family: var(--f-mono); font-size: 18px; }
.ps-tabel th { text-align: left; padding: 0 14px 0 6px; background: var(--c-forest); color: var(--c-cream); font-weight: 400; }
.ps-tabel td { padding: 0 14px 0 6px; border-bottom: 1px solid var(--c-sage); }
.ps-tabel th.is-mark { outline: 3px solid var(--c-sunflower); outline-offset: -3px; }
.ps-tabel td.is-mark { background: var(--c-sunflower); }
.ps-leeg { font-size: 18px; color: var(--c-moss); margin: 4px 0; }
.ps-feit { font-family: var(--f-mono); font-size: 18px; padding: 1px 6px; margin-bottom: 3px; background: var(--c-sage); border-radius: 6px; display: flex; gap: 10px; animation: ps-in .3s ease both; }
.ps-bron { color: var(--c-forest); min-width: 70px; font-family: var(--f-sans); }
@container dia (max-width: 700px) {
  .ps { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .ps-kop, .ps-leeg { font-size: 16px; }
  .ps-patroon { flex-wrap: wrap; }
  .ps-chip, .ps-tabel, .ps-feit { font-size: 16px; }
  .ps-chip { padding: 1px 6px; }
  .ps-tabel { width: 100%; }
  .ps-tabel th, .ps-tabel td { padding: 0 6px 0 4px; overflow-wrap: anywhere; }
  .ps-feit { flex-wrap: wrap; gap: 2px 8px; overflow-wrap: anywhere; }
  .ps-bron { min-width: 0; }
}
@keyframes ps-in { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .ps-feit { animation: none; } }
</style>
