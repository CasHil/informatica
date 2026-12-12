<script setup lang="ts">
/**
 * De oefenmachine van E1.3 met twintig cellen en instructies als getallen (K3).
 * Eén klik = één instructie helemaal uitgevoerd. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal stappen (STOP meegeteld).
 *
 *   <Machine :programma="['LAAD 10','TEL 10','BEWAAR 11','STOP']" :data="{ 10: 4 }" />
 *
 * Props:
 *  - programma: tekstregels ('TEL #5') of getallen (209), vanaf cel 0
 *  - data: beginwaarden van cellen, bijvoorbeeld { 10: 4 }
 *  - toon: 'tekst' (LAAD 8), 'code' (108) of 'beide' (getal met de tekst eronder)
 *  - onthul: vanaf deze klik gaat 'code' over in 'beide' (voor het raadspel met de getallen)
 *  - modus: 'spoor' (standaard) of 'kaal' (alleen het geheugen, geen processor)
 *  - at: klik waarop de eerste stap valt (standaard 1)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { CELLEN, leesbaar, sporen, vertaal } from './motor'

const props = withDefaults(defineProps<{
  programma: (string | number)[]
  data?: Record<number, number>
  toon?: 'tekst' | 'code' | 'beide'
  onthul?: number
  modus?: 'spoor' | 'kaal'
  at?: number
}>(), { data: () => ({}), toon: 'tekst', modus: 'spoor', at: 1 })

const { $clicks } = useSlideContext()
const alle = computed(() => sporen(vertaal(props.programma).code, props.data))
const lengte = computed(() => vertaal(props.programma).code.length)
const n = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), alle.value.length - 1))
const nu = computed(() => props.modus === 'kaal' ? alle.value[0] : alle.value[n.value])
const stand = computed(() => (props.onthul !== undefined && ($clicks.value ?? 0) >= props.onthul) ? 'beide' : props.toon)

function delen(i: number): { groot: string; klein: string } {
  const w = nu.value.cellen[i]
  const isOpdracht = i < lengte.value
  if (!isOpdracht) return { groot: String(w), klein: '' }
  const t = leesbaar(w)
  if (stand.value === 'code') return { groot: String(w), klein: '' }
  if (stand.value === 'beide') return { groot: String(w), klein: t }
  const [naam, ...rest] = t.split(' ')
  return { groot: naam, klein: rest.join(' ') }
}
</script>

<template>
  <div class="km">
    <div v-if="modus === 'spoor'" class="km-proc">
      <div class="km-blok" :class="{ 'is-nieuw': nu.nieuw === 'teller' }"><i>teller</i><span>{{ nu.teller }}</span></div>
      <div class="km-blok km-breed"><i>instructie</i><span class="km-ir">{{ nu.instr }}</span></div>
      <div class="km-blok" :class="{ 'is-nieuw': nu.nieuw === 'a' }"><i>A</i><span>{{ nu.a }}</span></div>
      <div class="km-blok" :class="{ 'is-nieuw': nu.nieuw === 'uitvoer' }"><i>scherm</i><span class="km-scherm">{{ nu.uitvoer.join(' ') }}</span></div>
    </div>
    <div class="km-rij" :class="{ 'is-zonder': modus === 'kaal' }">
      <div v-for="i in CELLEN" :key="i" class="km-kolom">
        <div
          class="km-cel"
          :class="{
            'is-opdracht': i - 1 < lengte,
            'is-van': modus === 'spoor' && nu.van === i - 1 && nu.instr !== '',
            'is-cel': modus === 'spoor' && nu.cel === i - 1,
            'is-gevuld': modus === 'spoor' && nu.nieuw === 'cel' && nu.cel === i - 1,
            'is-teller': modus === 'spoor' && nu.teller === i - 1 && !nu.gestopt,
          }"
        >
          <b>{{ delen(i - 1).groot }}</b><small>{{ delen(i - 1).klein }}</small>
        </div>
        <div class="km-adres">{{ i - 1 }}</div>
      </div>
    </div>
    <p v-if="modus === 'spoor'" class="km-tekst">{{ nu.tekst }}</p>
  </div>
</template>

<style>
.km { width: 880px; margin-top: 4px; }
.km-proc { display: flex; gap: 14px; align-items: center; background: var(--c-forest); border-radius: var(--r-sm); padding: 8px 14px; }
.km-blok { display: flex; align-items: center; gap: 8px; color: var(--c-cream); }
.km-blok i { font-style: normal; font-weight: 700; font-size: 18px; color: var(--c-sage); }
.km-blok span { min-width: 52px; height: 42px; display: flex; align-items: center; justify-content: center; background: var(--c-cream); color: var(--c-ink); border-radius: var(--r-sm); font-size: 24px; font-weight: 700; padding: 0 8px; transition: background-color 0.3s ease; }
.km-blok.is-nieuw span { background: var(--c-sunflower); }
.km-breed { flex: 1; }
.km-breed span.km-ir { min-width: 170px; font-family: var(--f-mono); justify-content: flex-start; font-size: 22px; }
.km-blok span.km-scherm { min-width: 80px; font-size: 22px; }
.km-rij { display: grid; grid-template-columns: repeat(10, 1fr); gap: 6px; margin-top: 14px; }
.km-rij.is-zonder { margin-top: 0; }
.km-kolom { display: flex; flex-direction: column; align-items: center; }
.km-cel { box-sizing: border-box; width: 100%; height: 62px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: var(--c-sage); border-radius: var(--r-sm); color: var(--c-ink); font-family: var(--f-mono); transition: background-color 0.3s ease; line-height: 1.15; }
.km-cel b { font-size: 19px; }
.km-cel small { font-size: 13px; min-height: 17px; }
.km-cel.is-opdracht { background: var(--c-forest); color: var(--c-cream); }
.km-cel.is-van { box-shadow: 0 0 0 4px var(--c-sunflower); }
.km-cel.is-cel { box-shadow: 0 0 0 4px var(--c-sunflower); }
.km-cel.is-gevuld { background: var(--c-sunflower); color: var(--c-ink); }
.km-cel.is-teller:not(.is-van) { box-shadow: 0 0 0 3px var(--c-moss); }
.km-adres { font-size: 16px; font-weight: 700; color: var(--c-moss); margin-top: 2px; margin-bottom: 6px; }
.slidev-layout p.km-tekst { font-size: 24px; margin-top: 2px; min-height: 1.5em; }
@container dia (max-width: 700px) {
  .km { width: 100%; }
  .km-proc { flex-wrap: wrap; gap: 8px 14px; }
  .km-breed { flex: 1 1 100%; }
  .km-breed span.km-ir { flex: 1; min-width: 0; }
  .km-rij { grid-template-columns: repeat(5, 1fr); gap: 4px; }
  .km-cel small { font-size: 16px; }
}
</style>
