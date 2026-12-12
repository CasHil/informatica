<script setup lang="ts">
/**
 * Een speelgoedfeed. De docent kiest wat de feed optimaliseert (kijktijd of de
 * interesses die de gebruiker koos); elke klik is een ronde van tien berichten
 * en de klas kijkt hoe de feed verschuift. Het beeld hangt alleen af van het
 * kliknummer, het gekozen doel en de gekozen interesses, dus terugklikken en
 * springen geven hetzelfde beeld. Het model staat in feedModel.js en is
 * bewust eenvoudig: het laat zien wat een doel doet, niet hoe een echt
 * platform werkt.
 *
 * Zet `clicks:` op de slide gelijk aan het aantal rondes (standaard 8).
 *
 *   <Feed doel="tijd" />
 */
import { computed, ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { ONDERWERPEN, simuleer } from './feedModel.js'

const props = withDefaults(defineProps<{
  doel?: 'tijd' | 'interesses'
  /** Aantal rondes dat de slide laat zien (gelijk aan `clicks:`). */
  rondes?: number
}>(), { doel: 'tijd', rondes: 8 })

const gekozenDoel = ref<'tijd' | 'interesses'>(props.doel)
const interesses = ref<string[]>(['Muziek', 'Koken'])

const { $clicks } = useSlideContext()
const ronde = computed(() => Math.min(props.rondes, Math.max(0, $clicks.value ?? 0)))
const reeks = computed(() => simuleer(gekozenDoel.value, interesses.value, props.rondes))
const nu = computed(() => reeks.value[ronde.value])

function wissel(naam: string) {
  const i = interesses.value.indexOf(naam)
  if (i >= 0) {
    if (interesses.value.length > 1) interesses.value = interesses.value.filter(n => n !== naam)
  }
  else if (interesses.value.length < 3) {
    interesses.value = [...interesses.value, naam]
  }
}

const proc = (x: number) => `${Math.round(x * 100)}%`
const sec = (x: number) => `${Math.round(x)} s`

/** Punten voor een kleine lijngrafiek van de tot nu toe gespeelde rondes. */
function lijn(waarde: (i: number) => number, max: number) {
  const b = 300
  const h = 54
  return reeks.value.slice(0, ronde.value + 1)
    .map((_, i) => `${(i / props.rondes) * b},${h - (waarde(i) / max) * h}`)
    .join(' ')
}
</script>

<template>
  <div class="fd">
    <div class="fd-bedien">
      <button class="les-knop" :class="{ 'is-stil': gekozenDoel !== 'tijd' }" @click.stop="gekozenDoel = 'tijd'">
        Doel: zo lang mogelijk kijken
      </button>
      <button class="les-knop" :class="{ 'is-stil': gekozenDoel !== 'interesses' }" @click.stop="gekozenDoel = 'interesses'">
        Doel: wat jij koos
      </button>
    </div>
    <div class="fd-kolommen">
      <div class="fd-links">
        <p class="fd-kop">Ronde {{ ronde }}: deel van je feed</p>
        <div v-for="(o, i) in ONDERWERPEN" :key="o.naam" class="fd-rij">
          <button
            class="fd-naam"
            :class="{ 'is-gekozen': interesses.includes(o.naam) }"
            @click.stop="wissel(o.naam)"
          >
            {{ o.naam }}
          </button>
          <div class="fd-spoor">
            <div
              class="fd-balk"
              :class="{ 'is-gekozen': interesses.includes(o.naam) }"
              :style="{ width: `${nu.aandeel[i] * 100}%` }"
            />
          </div>
          <span class="fd-pct">{{ proc(nu.aandeel[i]) }}</span>
        </div>
        <p class="les-bijschrift">Donker is een interesse die jij koos. Tik op een naam om te wisselen.</p>
      </div>
      <div class="fd-rechts">
        <div class="fd-meter">
          <p class="fd-getal">{{ proc(nu.pas) }}</p>
          <p class="fd-label">van je feed past bij je keuze</p>
          <svg viewBox="0 0 300 58" class="fd-lijn"><polyline :points="lijn(i => reeks[i].pas, 1)" /></svg>
        </div>
        <div class="fd-meter">
          <p class="fd-getal">{{ sec(nu.tijd) }}</p>
          <p class="fd-label">kijktijd per bericht</p>
          <svg viewBox="0 0 300 58" class="fd-lijn"><polyline :points="lijn(i => reeks[i].tijd, 30)" /></svg>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.fd { margin-top: 4px; }
.fd-bedien { display: flex; gap: 10px; margin-bottom: 12px; }
.fd-kolommen { display: grid; grid-template-columns: 1fr 330px; gap: var(--s-gap); }
.slidev-layout p.fd-kop { font-size: 22px; font-weight: 700; margin: 0 0 8px; }
.fd-rij { display: grid; grid-template-columns: 110px 1fr 56px; align-items: center; gap: 10px; margin-bottom: 8px; }
.fd-naam {
  font-family: var(--f-sans);
  font-size: 20px;
  font-weight: 700;
  text-align: left;
  color: var(--c-moss);
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
}
.fd-naam.is-gekozen { color: var(--c-forest); }
.fd-spoor { height: 26px; }
.fd-balk { height: 100%; background: var(--c-sage); border-radius: 3px; transition: width 0.7s cubic-bezier(0.33, 1, 0.68, 1); min-width: 2px; }
.fd-balk.is-gekozen { background: var(--c-forest); }
.fd-pct { font-size: 20px; font-weight: 700; text-align: right; font-variant-numeric: tabular-nums; }
.fd-meter { margin-bottom: 8px; }
.slidev-layout p.fd-getal { font-size: 72px; font-weight: 900; line-height: 0.95; color: var(--c-forest); margin: 0; font-variant-numeric: tabular-nums; }
.slidev-layout p.fd-label { font-size: 20px; font-weight: 700; margin: 4px 0 4px; line-height: 1.2; }
.fd-lijn { width: 100%; height: 44px; overflow: visible; }
.fd-lijn polyline { fill: none; stroke: var(--c-forest); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
@media (prefers-reduced-motion: reduce) { .fd-balk { transition: none; } }
@container dia (max-width: 700px) {
  .fd-bedien { flex-direction: column; }
  .fd-kolommen { grid-template-columns: 1fr; gap: 14px; }
  .fd-rij { grid-template-columns: 96px 1fr 52px; }
  .fd-naam { min-height: 36px; font-size: 18px; }
  .fd-pct { font-size: 18px; }
  .slidev-layout p.fd-getal { font-size: 56px; }
  .fd .les-bijschrift { font-size: 16px; }
}
</style>
