<script setup lang="ts">
/**
 * GROUP BY met een rekenfunctie: de cijfers staan per vak in een groep, en elke functie vouwt een
 * groep samen tot één getal. De stappen: 0 de groepen, 1 COUNT, 2 AVG, 3 MIN, 4 MAX. Bij MIN en MAX
 * licht het cijfer op dat wint. Het beeld hangt alleen af van het kliknummer, dus zet `clicks: 4`
 * op de slide. Alle uitkomsten worden berekend uit de cijfers (vak_id en cijfer uit schooldb.sql
 * van C5.1), niet getypt.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))

const vakken: [number, string][] = [[1, 'Wiskunde'], [2, 'Engels'], [3, 'Informatica']]
// vak_id en cijfer van de 24 rijen in cijfers, in de volgorde van de tabel.
const rijen: [number, number][] = [
  [1, 6.5], [2, 7.0], [3, 8.0], [1, 8.5], [2, 9.0], [3, 7.5], [1, 4.5], [2, 6.0], [3, 7.0], [1, 7.5],
  [3, 9.5], [1, 5.0], [2, 5.5], [3, 6.5], [1, 9.0], [2, 8.0], [2, 4.0], [3, 6.0], [1, 7.5], [1, 6.0],
  [1, 5.5], [1, 8.0], [3, 8.5], [3, 5.0],
]
const nl = (x: number, d = 1) => x.toFixed(d).replace('.', ',')

type Fn = 'COUNT' | 'AVG' | 'MIN' | 'MAX'
const FUNCTIES: (Fn | null)[] = [null, 'COUNT', 'AVG', 'MIN', 'MAX']
const fn = computed(() => FUNCTIES[stap.value])

const groepen = vakken.map(([id, naam]) => {
  const cijfers = rijen.filter(r => r[0] === id).map(r => r[1])
  return { id, naam, cijfers }
})
const uitkomst = (c: number[], f: Fn) =>
  f === 'COUNT' ? String(c.length)
    : f === 'AVG' ? nl(c.reduce((a, b) => a + b, 0) / c.length)
    : nl(f === 'MIN' ? Math.min(...c) : Math.max(...c))
const wint = (c: number[], i: number) => {
  if (fn.value === 'MIN') return c[i] === Math.min(...c)
  if (fn.value === 'MAX') return c[i] === Math.max(...c)
  return false
}

const sql = computed(() => {
  const f = fn.value
  const kol = f === 'AVG' ? 'ROUND(AVG(cijfer), 1)' : f ? `${f}(cijfer)` : 'cijfer'
  return f ? [`SELECT vak_id, ${kol}`, 'FROM cijfers', 'GROUP BY vak_id'] : ['SELECT vak_id, cijfer', 'FROM cijfers']
})

const zin = computed(() => {
  const g = groepen
  const lijst = (f: Fn) => g.map(x => `${x.naam} ${uitkomst(x.cijfers, f)}`).join(', ')
  switch (stap.value) {
    case 0: return `Dit zijn de ${rijen.length} cijfers, verdeeld over drie groepen: één groep per vak. Binnen een groep staan er meerdere cijfers. Een rekenfunctie maakt van zo'n groep één getal.`
    case 1: return `COUNT telt hoeveel cijfers er in elke groep zitten: ${lijst('COUNT')}. Alle cijfers zelf verdwijnen: per groep blijft één getal over.`
    case 2: return `AVG telt de cijfers van een groep op en deelt door het aantal: het gemiddelde. ${lijst('AVG')}. ROUND(…, 1) rondt af op één decimaal.`
    case 3: return `MIN pakt het kleinste cijfer van elke groep: ${lijst('MIN')}. Het winnende cijfer licht op; de rest van de groep valt weg.`
    default: return `MAX pakt het grootste cijfer van elke groep: ${lijst('MAX')}. Dezelfde groepen, een andere functie, een ander getal.`
  }
})
</script>

<template>
  <div class="gr">
    <div class="gr-sql">
      <div v-for="(r, i) in sql" :key="i">{{ r }}</div>
    </div>
    <div class="gr-groepen">
      <div v-for="g in groepen" :key="g.id" class="gr-groep">
        <div class="gr-naam">vak {{ g.id }}: {{ g.naam }}</div>
        <div class="gr-chips" :class="{ 'is-samen': fn === 'COUNT' || fn === 'AVG' }">
          <span v-for="(c, i) in g.cijfers" :key="i" class="gr-chip"
            :class="{ 'is-wint': wint(g.cijfers, i), 'is-weg': fn && !wint(g.cijfers, i) && (fn === 'MIN' || fn === 'MAX') }">{{ nl(c) }}</span>
        </div>
        <div class="gr-uit" :class="{ 'is-aan': !!fn }">
          <template v-if="fn">
            <span class="gr-fn">{{ fn }}</span>
            <span class="gr-getal">{{ uitkomst(g.cijfers, fn) }}</span>
          </template>
          <span v-else class="gr-leeg">&nbsp;</span>
        </div>
      </div>
    </div>
    <p class="gr-zin">{{ zin }}</p>
  </div>
</template>

<style scoped>
.gr { display: flex; flex-direction: column; gap: 12px; }
.gr-sql { font-family: var(--f-mono, monospace); font-size: 16px; color: var(--c-forest); background: #fffaf0; border: 1px solid var(--c-rule); border-radius: 8px; padding: 8px 12px; line-height: 1.4; }
.gr-groepen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; align-items: start; }
.gr-groep { background: #fff; border: 1px solid var(--c-rule); border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 8px; }
.gr-naam { font-weight: 700; color: var(--c-forest); font-size: 16px; }
.gr-chips { display: flex; flex-wrap: wrap; gap: 5px; min-height: 108px; align-content: flex-start; }
.gr-chip { background: var(--c-sage); color: var(--c-forest-deep); border-radius: 6px; padding: 2px 7px; border: 1px solid transparent; font-size: 15px; font-variant-numeric: tabular-nums; transition: color 0.4s, background 0.3s; }
.gr-chips.is-samen .gr-chip { background: transparent; color: var(--c-muted); border: 1px dashed var(--c-muted); }
.gr-chip.is-wint { background: var(--c-sunflower); color: var(--c-ink); font-weight: 700; }
.gr-chip.is-weg { background: transparent; color: var(--c-muted); border: 1px dashed var(--c-muted); text-decoration: line-through; }
.gr-uit { min-height: 56px; display: flex; align-items: baseline; gap: 10px; border-top: 2px solid var(--c-sage); padding-top: 6px; }
.gr-fn { font-family: var(--f-mono, monospace); font-size: 15px; color: var(--c-moss); font-weight: 700; }
.gr-getal { font-size: 34px; font-weight: 800; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.gr-zin { margin: 0; font-size: 18px; line-height: 1.4; min-height: 4.2em; color: var(--c-ink); }
@media (max-width: 640px) { .gr-groepen { grid-template-columns: 1fr; } .gr-chips { min-height: 0; } }
@media (prefers-reduced-motion: reduce) { .gr-chip { transition: none; } }
@container dia (max-width: 700px) { .gr-groepen { grid-template-columns: minmax(0, 1fr); } .gr-chips { min-height: 0; } .gr-chip, .gr-fn { font-size: 16px; } }
</style>
