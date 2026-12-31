<script setup lang="ts">
/**
 * Opmerkingen bij code, zoals bij een beoordeling: links de code met regelnummers,
 * rechts de opmerkingen. Per klik komt er een opmerking bij, licht de regel op waar
 * hij over gaat, wordt een opmerking ontleed in zijn delen (waar, wat ik merkte,
 * voorstel) of krijgt hij een besluit van de maker. Het beeld hangt alleen af van
 * het kliknummer. Onder de opmerkingen staat de zin die de docent zegt.
 *
 *   const opmerkingen = [
 *     { kop: 'A', regels: [], delen: [{ t: 'Ziet er goed uit!' }] },
 *     { kop: 'C', regels: [4, 5], delen: [
 *       { t: 'Regel 4 en 5:', d: 'waar' },
 *       { t: 'ik moest de hele lus lezen.', d: 'merk' },
 *       { t: 'Misschien gespaard?', d: 'voorstel' } ] },
 *   ]
 *   const stappen = [
 *     { toon: 1, zeg: '...' },
 *     { toon: 2, licht: 1, zeg: '...' },
 *     { toon: 2, licht: 1, ontleed: [1], besluit: { 1: 'overnemen' }, zeg: '...' },
 *   ]
 *   <Opmerkingen :code="code" :opmerkingen="opmerkingen" :stappen="stappen" />
 *
 * Zet `clicks:` op de slide gelijk aan het aantal stappen. Klik 0 toont alleen de code.
 * - `toon`: hoeveel opmerkingen zichtbaar zijn. `licht`: de opmerking die oplicht;
 *   haar `regels` worden geel in de code.
 * - `ontleed`: opmerkingen waarvan de delen met een `d` een naam krijgen.
 * - `besluit`: per opmerking een korte tekst van de maker (overnemen, navragen ...).
 * - `vast`: geef een stapnummer (vanaf 1) om dat beeld zonder klikken te tonen.
 * Eigenschappen `maat` (lettergrootte van de code) en `kolommen` (verdeling).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Deel = { t: string; d?: 'waar' | 'merk' | 'voorstel' }
interface Opmerking { kop: string; regels: number[]; delen: Deel[] }
interface Stap {
  toon: number
  licht?: number
  ontleed?: number[]
  besluit?: Record<number, string>
  zeg?: string
}

const props = withDefaults(defineProps<{
  code: string
  opmerkingen: Opmerking[]
  stappen: Stap[]
  at?: number
  vast?: number
  maat?: number
  kolommen?: string
}>(), { at: 1, maat: 15, kolommen: 'minmax(0, 1fr) minmax(0, 1.15fr)' })
// the code column is never narrower than its longest line (otherwise the end of a line is cut off)
const codeKolom = computed(() => props.kolommen.replace(/^minmax\(0,/, 'minmax(min-content,'))

const { $clicks } = useSlideContext()
const nr = computed(() => props.vast !== undefined
  ? props.vast
  : Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.stappen.length))
const stap = computed<Stap>(() => (nr.value ? props.stappen[nr.value - 1] : { toon: 0 }))
const regels = computed(() => props.code.replace(/\n$/, '').split('\n'))
const geel = computed(() => {
  const i = stap.value.licht
  return new Set(i === undefined ? [] : props.opmerkingen[i].regels)
})
const naam = { waar: 'waar', merk: 'wat ik merkte', voorstel: 'voorstel' }
</script>

<template>
  <div class="om" :style="{ 'grid-template-columns': codeKolom, '--om-maat': `${maat}px` }">
    <div class="om-code">
      <div v-for="(r, i) in regels" :key="i" class="om-regel" :class="{ 'is-geel': geel.has(i + 1) }">
        <span class="om-nr">{{ i + 1 }}</span><span>{{ r }}&nbsp;</span>
      </div>
    </div>
    <div class="om-lijst">
      <div
        v-for="(o, i) in opmerkingen"
        :key="i"
        class="om-opm"
        :class="{ 'is-weg': i >= stap.toon, 'is-licht': stap.licht === i }"
      >
        <div class="om-kop">{{ o.kop }}</div>
        <div class="om-tekst">
          <template v-for="(d, j) in o.delen" :key="j">
            <span
              v-if="d.d && stap.ontleed?.includes(i)"
              class="om-deel"
            ><span class="om-naam">{{ naam[d.d] }}</span>{{ d.t }}</span>
            <span v-else>{{ d.t }}</span>{{ ' ' }}
          </template>
        </div>
        <div v-if="stap.besluit?.[i]" class="om-besluit">{{ stap.besluit[i] }}</div>
      </div>
      <p class="om-zeg">{{ stap.zeg ?? '&nbsp;' }}</p>
    </div>
  </div>
</template>

<style>
.om { display: grid; gap: 12px 26px; align-items: start; margin-top: 4px; }
.om-code {
  font-family: var(--f-mono);
  font-size: var(--om-maat);
  line-height: 1.32;
  background: var(--c-track);
  border-radius: var(--r-sm);
  padding: 10px 12px 10px 0;
  overflow: hidden;
}
.om-regel { display: flex; white-space: pre; transition: background-color 0.3s ease; }
.om-regel.is-geel { background: var(--c-sunflower); font-weight: 700; }
.om-nr { width: 2.3em; text-align: right; padding-right: 0.7em; color: var(--c-forest); flex: none; }
.om-lijst { display: flex; flex-direction: column; gap: 10px; }
.om-opm {
  padding: 2px 0 2px 12px;
  border-left: 3px solid var(--c-sage);
  transition: opacity 0.3s ease, border-color 0.3s ease;
}
.om-opm.is-weg { display: none; }
.om-opm.is-licht { border-left-color: var(--c-forest); }
.om-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); }
.om-tekst { font-size: 18px; line-height: 1.32; }
.om-deel {
  background: var(--c-sunflower);
  color: var(--c-ink);
  border-radius: 3px;
  padding: 0 3px;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
.om-naam {
  font-size: 14px;
  font-weight: 700;
  color: var(--c-forest);
  margin-right: 5px;
}
.om-besluit { font-size: 18px; font-weight: 700; color: var(--c-forest); margin-top: 2px; }
.slidev-layout p.om-zeg {
  font-size: 19px;
  color: var(--c-moss);
  line-height: 1.3;
  min-height: 2.6em;
  margin: 0;
  max-width: none;
}
</style>

<style>
@container dia (max-width: 700px) {
  .om { grid-template-columns: minmax(0, 1fr) !important; }
  .om-code { font-size: max(16px, var(--om-maat)); overflow-x: auto; }
  .om-regel { width: max-content; min-width: 100%; box-sizing: border-box; }
  .om-naam { font-size: 16px; }
}
</style>
