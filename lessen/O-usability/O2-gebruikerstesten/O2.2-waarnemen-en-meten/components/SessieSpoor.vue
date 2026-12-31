<script setup lang="ts">
/**
 * Een testsessie als lijst van gebeurtenissen met tijd, één gebeurtenis per klik.
 * Het beeld hangt alleen af van het kliknummer (0 tot en met het aantal gebeurtenissen,
 * en één klik meer in de modus 'ontdek').
 *
 * modus 'ontdek': na de laatste gebeurtenis laat één extra klik twee waarnemers zien met
 *   elk hun eigen regel voor begin en fout: A telt vanaf het uitreiken van de kaart en
 *   telt ook Terug als fout; B telt vanaf het neerleggen van de kaart en telt alleen
 *   een foute keuze.
 * modus 'telblad': rechts het telblad (start, stop, tijd, gelukt, fouten), ingevuld met
 *   regel B, zodra de gebeurtenis er is.
 *
 * Soorten: kaart (taakkaart uitgereikt), start (kaart neergelegd), actie, fout (foute keuze),
 * terug (tik op Terug), zegt (hardop gezegd), stop (scherm toont dat het gelukt is).
 * Zet `clicks:` op het aantal gebeurtenissen (plus 1 in de modus 'ontdek').
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { vind } from '../../../../../addon/gedeeld/vind'

type Gebeurtenis = { t: number; tekst: string; soort: 'kaart' | 'start' | 'actie' | 'fout' | 'terug' | 'zegt' | 'stop' }

const props = withDefaults(defineProps<{
  gebeurtenissen: Gebeurtenis[]
  modus?: 'ontdek' | 'telblad'
  /** Grens in seconden voor "gelukt". */
  grens?: number
  naam?: string
}>(), { modus: 'ontdek', grens: 120, naam: 'Iris' })

const { $clicks } = useSlideContext()
const n = computed(() => props.gebeurtenissen.length)
const stap = computed(() => Math.max(0, $clicks.value ?? 0))
const zichtbaar = computed(() => props.gebeurtenissen.slice(0, Math.min(stap.value, n.value)))
const nu = computed(() => (zichtbaar.value.length ? zichtbaar.value[zichtbaar.value.length - 1].t : 0))

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

const start = computed(() => zichtbaar.value.find((g) => g.soort === 'start'))
const stop = computed(() => zichtbaar.value.find((g) => g.soort === 'stop'))
const fouten = computed(() => zichtbaar.value.filter((g) => g.soort === 'fout').length)
const tijd = computed(() => (start.value && stop.value ? stop.value.t - start.value.t : null))

const alle = computed(() => props.gebeurtenissen)
function waarnemer(vanaf: 'kaart' | 'start', tellTerug: boolean) {
  const b = vind(alle.value, (g) => g.soort === vanaf)
  const e = vind(alle.value, (g) => g.soort === 'stop')
  const f = alle.value.filter((g) => g.soort === 'fout' || (tellTerug && g.soort === 'terug')).length
  const s = e.t - b.t
  return { tijd: s, gelukt: s <= props.grens, fouten: f }
}
const A = computed(() => waarnemer('kaart', true))
const B = computed(() => waarnemer('start', false))
const toonTwee = computed(() => props.modus === 'ontdek' && stap.value > n.value)
</script>

<template>
  <div class="ss">
    <ol class="ss-lijst">
      <li
        v-for="(g, i) in gebeurtenissen"
        :key="i"
        :class="[`soort-${g.soort}`, { 'is-open': i < Math.min(stap, n), 'is-nu': i === stap - 1 }]"
      >
        <b>{{ fmt(g.t) }}</b>
        <span>{{ g.tekst }}</span>
      </li>
    </ol>
    <div class="ss-rechts">
      <p class="ss-klok">{{ fmt(nu) }}</p>
      <p class="les-bijschrift">{{ naam }}, tijd sinds de taakkaart. Grens: {{ grens }} s</p>
      <p v-if="modus === 'ontdek' && !toonTwee" class="ss-vraag">Schrijf op: wanneer start en stop jij de klok? Hoeveel fouten tel je?</p>
      <table v-if="modus === 'telblad'" class="ss-telblad">
        <tbody>
          <tr><th>Start</th><td>{{ start ? fmt(start.t) : '' }}</td></tr>
          <tr><th>Stop</th><td>{{ stop ? fmt(stop.t) : '' }}</td></tr>
          <tr><th>Tijd</th><td>{{ tijd !== null ? tijd + ' s' : '' }}</td></tr>
          <tr><th>Gelukt</th><td>{{ tijd !== null ? (tijd <= grens ? 'ja' : 'nee') : '' }}</td></tr>
          <tr><th>Fouten</th><td>{{ stap > 0 ? fouten : '' }}</td></tr>
        </tbody>
      </table>
      <table v-if="toonTwee" class="ss-twee">
        <thead><tr><th>Waarnemer</th><th>A</th><th>B</th></tr></thead>
        <tbody>
          <tr><th>Tijd</th><td>{{ A.tijd }} s</td><td>{{ B.tijd }} s</td></tr>
          <tr><th>Gelukt</th><td>{{ A.gelukt ? 'ja' : 'nee' }}</td><td>{{ B.gelukt ? 'ja' : 'nee' }}</td></tr>
          <tr><th>Fouten</th><td>{{ A.fouten }}</td><td>{{ B.fouten }}</td></tr>
        </tbody>
      </table>
      <p v-if="toonTwee" class="les-bijschrift ss-klein">A: vanaf het uitreiken van de kaart, Terug telt als fout. B: vanaf het neerleggen, alleen foute keuzes.</p>
    </div>
  </div>
</template>

<style>
.ss { display: grid; grid-template-columns: 520px 1fr; gap: 28px; margin-top: 4px; align-items: start; }
.slidev-layout ol.ss-lijst { list-style: none; padding: 0; margin: 0; }
.slidev-layout ol.ss-lijst > li { display: grid; grid-template-columns: 64px 1fr; gap: 10px; margin: 0; padding: 3px 0; font-size: 20px; line-height: 1.2; opacity: 0; transition: opacity 0.25s; }
.slidev-layout ol.ss-lijst > li.is-open { opacity: 1; color: var(--c-muted); }
.slidev-layout ol.ss-lijst > li.is-nu { opacity: 1; font-weight: 700; }
.ss-lijst b { color: var(--c-forest); font-variant-numeric: tabular-nums; }
.ss-lijst .soort-fout span { color: var(--c-ink); text-decoration: underline; text-decoration-color: var(--c-sunflower); text-decoration-thickness: 3px; }
.ss-klein { font-size: 18px; margin-top: 6px; }
.ss-vraag { font-size: 22px; font-weight: 700; margin-top: 16px; }
.ss-klok { font-size: 64px; font-weight: 900; line-height: 1; color: var(--c-forest); margin: 0; font-variant-numeric: tabular-nums; }
.slidev-layout table.ss-telblad, .slidev-layout table.ss-twee { font-size: 20px; margin-top: 8px; }
.ss-telblad th, .ss-twee th { font-weight: 700; white-space: nowrap; }
.ss-telblad td { min-width: 90px; font-weight: 700; color: var(--c-forest); }
.ss-twee td { font-weight: 700; color: var(--c-forest); }
@container dia (max-width: 700px) {
  .ss { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .slidev-layout ol.ss-lijst > li { grid-template-columns: 56px minmax(0, 1fr); }
  .ss-klok { font-size: 56px; }
}
</style>
