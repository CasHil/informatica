<script setup lang="ts">
/**
 * De oefenmachine van K3.1 (20 cellen, instructies als getallen) met SPRING0 erbij (K3.3).
 * Eén klik = één instructie helemaal uitgevoerd. Het beeld hangt alleen af van het kliknummer.
 *
 * Props:
 *  - programma: 'product' (4 keer 2 met een lus), 'gat' (zelfde, maar cel 1 is TEL #0 en doet niets),
 *               'bug' (BEWAAR 7 in plaats van BEWAAR 12), 'som' (3 + 2 + 1 met een lus)
 *  - modus: 'spoor' (standaard: één klik per instructie), 'ronde' (één klik per ronde van de lus),
 *           'kaal' (alleen het geheugen, geen processor)
 *  - toon: 'beide' (getal met de woorden eronder, standaard), 'code' of 'tekst'
 *  - zones: kleurt programma, vrije cellen en gegevens en toont de legenda
 *  - verberg: celnummers die leeg getoond worden tot `groepen` ze laat zien
 *  - groepen: klik k maakt groep k zichtbaar (alleen met `verberg`)
 *
 * Zet `clicks:` op de slide gelijk aan het aantal stappen: product 19, gat (ronde) 5, bug 8.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { CELLEN, leesbaar, sporen, vertaal } from './motor'
import type { Toestand } from './motor'

const props = withDefaults(defineProps<{
  programma?: 'product' | 'gat' | 'bug' | 'som'
  modus?: 'spoor' | 'ronde' | 'kaal'
  toon?: 'tekst' | 'code' | 'beide'
  zones?: boolean
  verberg?: number[]
  groepen?: number[][]
  at?: number
}>(), { programma: 'product', modus: 'spoor', toon: 'beide', zones: false, verberg: () => [], groepen: () => [], at: 1 })

const PRODUCT = ['LAAD 13', 'SPRING0 8', 'AFTREK 14', 'BEWAAR 13', 'LAAD 12', 'TEL 15', 'BEWAAR 12', 'SPRING 0', 'STOP']
const met = (wijzig: Record<number, string>) => PRODUCT.map((c, i) => (i in wijzig ? wijzig[i] : c))
const NAMEN_PRODUCT: Record<number, string> = { 12: 'uitkomst', 13: 'aantal', 14: 'een', 15: 'getal' }
const DATA_PRODUCT = { 12: 0, 13: 2, 14: 1, 15: 4 }
const PROGRAMMAS: Record<string, { code: string[]; data: Record<number, number>; namen: Record<number, string> }> = {
  product: { code: PRODUCT, data: DATA_PRODUCT, namen: NAMEN_PRODUCT },
  gat: { code: met({ 1: 'TEL #0' }), data: DATA_PRODUCT, namen: NAMEN_PRODUCT },
  bug: { code: met({ 6: 'BEWAAR 7' }), data: DATA_PRODUCT, namen: NAMEN_PRODUCT },
  som: {
    code: ['LAAD 13', 'SPRING0 8', 'TEL 12', 'BEWAAR 12', 'LAAD 13', 'AFTREK 14', 'BEWAAR 13', 'SPRING 0', 'STOP'],
    data: { 12: 0, 13: 3, 14: 1 },
    namen: { 12: 'som', 13: 'n', 14: 'een' },
  },
}

const { $clicks } = useSlideContext()
const def = computed(() => PROGRAMMAS[props.programma])
const code = computed(() => vertaal(def.value.code).code)
const lengte = computed(() => code.value.length)
const alle = computed(() => sporen(code.value, def.value.data))
const lijst = computed<Toestand[]>(() => {
  if (props.modus !== 'ronde') return alle.value
  const uit: Toestand[] = []
  alle.value.forEach((t, i) => {
    if (i === 0) uit.push(t)
    else if (t.instr === 'SPRING 0') {
      uit.push({ ...t, tekst: `Na ronde ${uit.length}: aantal ${t.cellen[13]}, uitkomst ${t.cellen[12]}.` })
    }
  })
  return uit
})
const klik = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))
const nu = computed(() => props.modus === 'kaal' ? alle.value[0] : lijst.value[Math.min(klik.value, lijst.value.length - 1)])

const zichtbaar = computed(() => {
  const z = new Set<number>()
  props.groepen.forEach((g, i) => { if (($clicks.value ?? 0) >= props.at + i) g.forEach(c => z.add(c)) })
  return z
})
const verborgen = (i: number) => props.verberg.includes(i) && !zichtbaar.value.has(i)

function delen(i: number): { groot: string; klein: string } {
  if (verborgen(i)) return { groot: '', klein: '' }
  const w = nu.value.cellen[i]
  const t = i < lengte.value ? leesbaar(w) : ''
  if (props.toon === 'code' || !t) return { groot: String(w), klein: '' }
  if (props.toon === 'beide') return { groot: String(w), klein: t }
  const [naam, ...rest] = t.split(' ')
  return { groot: naam, klein: rest.join(' ') }
}
const zone = (i: number) => (i < lengte.value ? 'is-programma' : i >= 12 && i <= 15 ? 'is-gegevens' : 'is-vrij')
</script>

<template>
  <div class="km">
    <div v-if="modus !== 'kaal'" class="km-proc">
      <div class="km-blok" :class="{ 'is-nieuw': nu.nieuw === 'teller' }"><i>teller</i><span>{{ nu.teller }}</span></div>
      <div class="km-blok km-breed"><i>instructie</i><span class="km-ir">{{ nu.getal !== null ? nu.getal + '  ' + nu.instr : '' }}</span></div>
      <div class="km-blok" :class="{ 'is-nieuw': nu.nieuw === 'a' }"><i>A</i><span>{{ nu.a }}</span></div>
    </div>
    <div class="km-rij" :class="{ 'is-zonder': modus === 'kaal' }">
      <div v-for="i in CELLEN" :key="i" class="km-kolom">
        <div
          class="km-cel"
          :class="[
            zones ? zone(i - 1) : (i - 1 < lengte ? 'is-opdracht' : ''),
            {
              'is-leeg': verborgen(i - 1),
              'is-van': modus !== 'kaal' && nu.van === i - 1 && nu.instr !== '',
              'is-cel': modus !== 'kaal' && nu.cel === i - 1,
              'is-gevuld': modus !== 'kaal' && nu.nieuw === 'cel' && nu.cel === i - 1,
              'is-teller': modus !== 'kaal' && nu.teller === i - 1 && !nu.gestopt && !nu.fout,
            },
          ]"
        >
          <b>{{ delen(i - 1).groot }}</b><small>{{ delen(i - 1).klein }}</small>
        </div>
        <div class="km-adres">{{ i - 1 }}</div>
        <div class="km-naam">{{ def.namen[i - 1] ?? '' }}</div>
      </div>
    </div>
    <p v-if="modus !== 'kaal'" class="km-tekst" :class="{ 'is-fout': nu.fout }">{{ nu.tekst }}</p>
    <p v-if="zones" class="les-bijschrift km-legenda">
      <span class="km-chip is-programma" /> programma
      <span class="km-chip is-vrij" /> vrij
      <span class="km-chip is-gegevens" /> gegevens
    </p>
  </div>
</template>

<style>
.km { width: 880px; margin-top: 4px; }
.km-proc { display: flex; gap: 14px; align-items: center; background: var(--c-forest); border-radius: var(--r-sm); padding: 8px 14px; }
.km-blok { display: flex; align-items: center; gap: 8px; color: var(--c-cream); }
.km-blok i { font-style: normal; font-weight: 700; font-size: 18px; color: var(--c-sage); }
.km-blok span { min-width: 52px; height: 42px; display: flex; align-items: center; justify-content: center; background: var(--c-cream); color: var(--c-ink); border-radius: var(--r-sm); font-size: 24px; font-weight: 700; padding: 0 8px; transition: background-color 0.3s ease; white-space: pre; }
.km-blok.is-nieuw span { background: var(--c-sunflower); }
.km-breed { flex: 1; }
.km-breed span.km-ir { min-width: 230px; font-family: var(--f-mono); justify-content: flex-start; font-size: 22px; }
.km-rij { display: grid; grid-template-columns: repeat(10, 1fr); gap: 2px 6px; margin-top: 10px; }
.km-rij.is-zonder { margin-top: 0; }
.km-kolom { display: flex; flex-direction: column; align-items: center; }
.km-cel { box-sizing: border-box; width: 100%; height: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: var(--c-sage); border-radius: var(--r-sm); color: var(--c-ink); font-family: var(--f-mono); transition: background-color 0.3s ease; line-height: 1.15; }
.km-cel b { font-size: 19px; }
.km-cel small { font-size: 14px; min-height: 16px; white-space: nowrap; }
.km-cel.is-opdracht, .km-cel.is-programma { background: var(--c-forest); color: var(--c-cream); }
.km-cel.is-gegevens { background: var(--c-sage); color: var(--c-ink); }
.km-cel.is-vrij { background: transparent; box-shadow: inset 0 0 0 2px var(--c-sage); }
.km-cel.is-leeg { background: transparent; box-shadow: inset 0 0 0 2px var(--c-sage); }
.km-cel.is-van, .km-cel.is-cel { box-shadow: 0 0 0 4px var(--c-sunflower); }
.km-cel.is-gevuld { background: var(--c-sunflower); color: var(--c-ink); }
.km-cel.is-teller:not(.is-van) { box-shadow: 0 0 0 3px var(--c-moss); }
.km-adres { font-size: 16px; font-weight: 700; color: var(--c-moss); margin-top: 2px; }
.km-naam { font-size: 15px; color: var(--c-moss); min-height: 18px; margin-bottom: 2px; }
.slidev-layout p.km-tekst { font-size: 24px; margin-top: 2px; min-height: 1.5em; }
.slidev-layout p.km-tekst.is-fout { font-weight: 700; color: var(--c-forest); }
.km-chip { display: inline-block; width: 22px; height: 22px; border-radius: 4px; vertical-align: middle; margin: 0 6px 0 18px; }
.km-chip.is-programma { background: var(--c-forest); }
.km-chip.is-vrij { box-shadow: inset 0 0 0 2px var(--c-sage); }
.km-chip.is-gegevens { background: var(--c-sage); }
.km-legenda { margin-top: 2px; }
@container dia (max-width: 700px) {
  .km { width: 100%; }
  .km-proc { flex-wrap: wrap; gap: 8px 14px; }
  .km-breed { flex: 1 1 100%; }
  .km-breed span.km-ir { flex: 1; min-width: 0; }
  .km-rij { grid-template-columns: repeat(5, 1fr); gap: 4px; }
  .km-cel small { font-size: 16px; }
  .km-naam { font-size: 16px; }
}
</style>
