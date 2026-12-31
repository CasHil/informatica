<script setup lang="ts">
/**
 * Hoeveel getallen sorteert een algoritme in één seconde (10^9 stappen)? Zeven proeven, één per klik:
 * selection sort (n(n - 1) / 2 vergelijkingen) bij n = 10 000, 100 000 en 44 000, merge sort
 * (ongeveer n x log2 n vergelijkingen) bij n = 1 000 000, 10 000 000, 100 000 000 en 30 000 000.
 * De balken staan op een logaritmische as (elk streepje is tien keer zoveel); de gele lijn is de grens van 1 seconde.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 7` op de slide.
 *
 * Rekenwerk: 10 000 -> 49 995 000 (past); 100 000 -> 4 999 950 000 (past niet); 44 000 -> 967 978 000 (past).
 * Merge sort: 1e6 -> 19,9 miljoen; 1e7 -> 232 miljoen; 1e8 -> 2,66 miljard (past niet); 3e7 -> 745 miljoen (past).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const klik = computed(() => Math.min(7, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))

const BUDGET = 1e9
const sel = (n: number) => (n * (n - 1)) / 2
const mer = (n: number) => n * Math.log2(n)
const proeven = [
  { g: 0, n: 10_000, f: sel },
  { g: 0, n: 100_000, f: sel },
  { g: 0, n: 44_000, f: sel },
  { g: 1, n: 1_000_000, f: mer },
  { g: 1, n: 10_000_000, f: mer },
  { g: 1, n: 100_000_000, f: mer },
  { g: 1, n: 30_000_000, f: mer },
]
const groepen = [
  { kop: 'A', naam: 'selection sort', rij: [0, 1, 2] },
  { kop: 'B', naam: 'merge sort', rij: [3, 4, 5, 6] },
]

const nl = new Intl.NumberFormat('nl-NL')
const sp = (x: number) => nl.format(Math.round(x)).replace(/\./g, ' ')
function stappen(x: number): string {
  if (x >= 1e9) return `${(x / 1e9).toFixed(1).replace('.', ',')} miljard`
  if (x >= 1e6) return `${Math.round(x / 1e6)} miljoen`
  return sp(x)
}
const BREED = 330
const L0 = 6
const L1 = 10.2
const breed = (x: number) => Math.max(1.2, ((Math.log10(x) - L0) / (L1 - L0)) * 100)
const dag = ((9 - L0) / (L1 - L0)) * 100

const rijen = computed(() => proeven.map((p, i) => {
  const s = p.f(p.n)
  return { ...p, s, zicht: klik.value > i, nu: klik.value === i + 1, past: s <= BUDGET }
}))
</script>

<template>
  <div class="pn">
    <div v-for="gr in groepen" :key="gr.kop" class="pn-groep">
      <p class="pn-kop"><b>{{ gr.kop }}</b> {{ gr.naam }}</p>
      <div v-for="i in gr.rij" :key="i" class="pn-rij" :class="{ 'is-zicht': rijen[i].zicht, 'is-nu': rijen[i].nu }">
        <span class="pn-n">n = {{ sp(rijen[i].n) }}</span>
        <span class="pn-as">
          <span class="pn-lijn" :style="{ left: dag + '%' }" />
          <span class="pn-balk" :class="{ 'is-over': !rijen[i].past }" :style="{ width: breed(rijen[i].s) + '%' }" />
        </span>
        <span class="pn-st">{{ stappen(rijen[i].s) }}</span>
        <span class="pn-oordeel" :class="{ 'is-over': !rijen[i].past }">{{ rijen[i].past ? 'past' : 'past niet' }}</span>
      </div>
    </div>
    <p class="pn-leg">Blauwe lijn: 1 seconde, 10⁹ stappen. Elk streepje op de as is tien keer zoveel.</p>
  </div>
</template>

<style>
.pn { margin-top: 0; }
.pn-groep { margin-bottom: 10px; }
.slidev-layout p.pn-kop { font-size: 26px; margin: 0 0 2px; color: var(--c-forest); }
.pn-kop b { font-weight: 900; margin-right: 10px; }
.pn-rij { display: grid; grid-template-columns: 250px 340px 140px 120px; align-items: center; height: 36px; opacity: 0; transition: opacity 0.3s ease; }
.pn-rij.is-zicht { opacity: 1; }
.pn-n { font-family: var(--f-mono); font-size: 22px; font-weight: 700; }
.pn-as { background: linear-gradient(to right, var(--c-forest) 1px, transparent 1px) 0 0 / 23.81% 100%; position: relative; width: 332px; height: 22px; display: block; border-left: 2px solid var(--c-forest); }
.pn-lijn { position: absolute; top: -6px; bottom: -6px; width: 3px; background: var(--c-sunflower); }
.pn-balk { position: absolute; left: 0; top: 3px; height: 16px; background: var(--c-moss); border-radius: 0 3px 3px 0; }
.pn-balk.is-over { background: var(--c-forest-deep); }
.pn-st { font-size: 22px; font-weight: 700; text-align: right; padding-right: 12px; font-variant-numeric: tabular-nums; }
.pn-oordeel { font-size: 22px; font-weight: 900; color: var(--c-moss); }
.pn-oordeel.is-over { color: var(--c-ink); }
.pn-rij.is-nu .pn-oordeel { background: var(--c-sunflower); border-radius: var(--r-sm); padding: 0 8px; width: fit-content; color: var(--c-ink); }
.slidev-layout p.pn-leg { font-size: var(--t-caption); color: var(--c-moss); margin-top: 6px; }
@container dia (max-width: 700px) {
  .pn-rij { grid-template-columns: 1fr auto auto; height: auto; padding: 2px 0 8px; }
  .pn-n { font-size: 18px; }
  .pn-st, .pn-oordeel { font-size: 18px; }
  .pn-st { padding: 0 8px; }
  .pn-as { grid-row: 2; grid-column: 1 / -1; width: auto; margin-top: 6px; }
  .slidev-layout p.pn-kop { font-size: 22px; }
  .slidev-layout p.pn-leg { font-size: 16px; }
}
</style>
