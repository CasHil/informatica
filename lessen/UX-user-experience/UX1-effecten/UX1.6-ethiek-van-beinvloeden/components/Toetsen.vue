<script setup lang="ts">
/**
 * De drie toetsen op een ontwerp (of op twee naast elkaar). Elke klik onthult één toets, daarna het
 * oordeel, daarna (als er een herontwerp is) het herontwerp. Het beeld hangt alleen af van het
 * kliknummer. Zet `clicks:` op de slide gelijk aan het aantal toetsen in `toon`, plus 1 voor het
 * oordeel, plus 1 voor het herontwerp.
 *
 *   <Toetsen :toon="[0, 1]" :ontwerpen="[{ naam: 'Autoplay', beschrijving: '...', toets: [{ ok: true, tekst: '...' }, ...] }]" />
 *
 * `toets` heeft altijd drie elementen (hardop, mijn doel, uitweg); `toon` kiest welke rijen meedoen.
 * `kort` maakt het compact. `oordeel` toont een regel onder de rijen. `herontwerp` komt in een kader als laatste klik.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Cel = { ok: boolean; tekst: string }
type Ontwerp = {
  naam: string
  beschrijving: string
  toets: Cel[]
  oordeel?: string
  herontwerp?: string
}

const props = withDefaults(defineProps<{
  ontwerpen: Ontwerp[]
  toon?: number[]
  /** Geen vraagzin onder de toetsnaam en geen kopregel: voor een slide met veel rijen. */
  kort?: boolean
}>(), { toon: () => [0, 1, 2], kort: false })

const TOETSEN = [
  { naam: 'Hardop', vraag: 'Werkt het nog als de maker het hardop zegt?' },
  { naam: 'Mijn doel', vraag: 'Helpt het mij iets te halen wat ik zelf wil?' },
  { naam: 'Uitweg', vraag: 'Is nee zeggen even makkelijk als ja?' },
]

const { $clicks } = useSlideContext()
const c = computed(() => $clicks.value ?? 0)
const n = computed(() => props.toon.length)
const heeftOordeel = computed(() => props.ontwerpen.some(o => o.oordeel))
const heeftHer = computed(() => props.ontwerpen.some(o => o.herontwerp))
const toonOordeel = computed(() => heeftOordeel.value && c.value >= n.value + 1)
const toonHer = computed(() => heeftHer.value && c.value >= n.value + (heeftOordeel.value ? 2 : 1))
const kolommen = computed(() => `250px repeat(${props.ontwerpen.length}, 1fr)`)
</script>

<template>
  <div class="tt" :style="{ '--tt-kol': kolommen }">
    <div v-if="!kort" class="tt-rij tt-kop">
      <span />
      <div v-for="(o, i) in ontwerpen" :key="i" class="tt-ontwerp">
        <b>{{ o.naam }}</b>
        <span>{{ o.beschrijving }}</span>
      </div>
    </div>
    <template v-for="(t, r) in toon" :key="t">
      <div v-if="c >= r + 1" class="tt-rij tt-toets" :class="{ 'is-nu': c === r + 1 }">
        <div class="tt-label">
          <b>{{ t + 1 }}. {{ TOETSEN[t].naam }}</b>
          <span v-if="!kort">{{ TOETSEN[t].vraag }}</span>
        </div>
        <div v-for="(o, i) in ontwerpen" :key="i" class="tt-cel" :class="o.toets[t].ok ? 'is-ok' : 'is-zakt'">
          <span class="tt-teken">{{ o.toets[t].ok ? '✓' : '✗' }}</span>
          <span>{{ o.toets[t].tekst }}</span>
        </div>
      </div>
    </template>
    <div v-if="toonOordeel" class="tt-rij tt-oordeel">
      <span class="tt-label"><b>Oordeel</b></span>
      <b v-for="(o, i) in ontwerpen" :key="i" class="tt-cel-oordeel">{{ o.oordeel }}</b>
    </div>
    <div v-if="toonHer" class="tt-rij tt-her">
      <span class="tt-label"><b>Herontwerp</b></span>
      <span v-for="(o, i) in ontwerpen" :key="i" class="tt-cel-her">{{ o.herontwerp }}</span>
    </div>
  </div>
</template>

<style>
.tt { display: flex; flex-direction: column; gap: 10px; margin-top: 4px; }
.tt-rij { display: grid; grid-template-columns: var(--tt-kol); gap: 14px; align-items: stretch; animation: tt-in 0.35s ease both; }
.tt-kop { animation: none; align-items: end; }
.tt-ontwerp { display: flex; flex-direction: column; gap: 2px; }
.tt-ontwerp b { font-size: 24px; color: var(--c-forest); line-height: 1.1; }
.tt-ontwerp span { font-size: 18px; color: var(--c-moss); line-height: 1.2; }
.tt-toets { background: var(--c-track); border-radius: var(--r-sm); padding: 8px 12px; }
.tt-toets.is-nu { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.tt-label { display: flex; flex-direction: column; gap: 2px; }
.tt-label b { font-size: 20px; color: var(--c-forest); }
.tt-label span { font-size: 15px; line-height: 1.2; color: var(--c-moss); }
.tt-cel { display: flex; gap: 10px; align-items: center; font-size: 19px; line-height: 1.2; }
.tt-teken { flex: none; width: 34px; height: 34px; line-height: 34px; text-align: center; border-radius: 50%; font-weight: 900; font-size: 20px; }
.tt-cel.is-ok .tt-teken { background: var(--c-forest); color: var(--c-cream); }
.tt-cel.is-zakt .tt-teken { background: var(--c-sunflower); color: var(--c-forest-deep); }
.tt-oordeel { align-items: center; }
.tt-cel-oordeel { font-size: 26px; color: var(--c-forest); background: var(--c-sunflower); padding: 6px 14px; border-radius: var(--r-sm); }
.tt-her { align-items: start; }
.tt-cel-her { font-size: 19px; line-height: 1.25; box-shadow: inset 0 0 0 3px var(--c-forest); border-radius: var(--r-sm); padding: 8px 12px; }
@keyframes tt-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .tt-rij { animation: none; } }
@container dia (max-width: 700px) {
.tt-label span { font-size: 16px; }
}
</style>
