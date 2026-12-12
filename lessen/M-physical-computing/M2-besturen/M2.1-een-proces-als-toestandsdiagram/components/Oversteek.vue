<script setup lang="ts">
/**
 * Een voetgangerslicht met een knop, in acht stappen (klik 0 tot en met 7).
 * Links de lichten zoals ze nu staan, rechts wat er tot nu toe gebeurd is.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * `toonToestand` laat in de lichtkolom ook de naam van de toestand zien
 * (in de ontdekking nog niet: die naam moet de klas zelf vinden).
 *
 * Zet `clicks: 7` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

withDefaults(defineProps<{ toonToestand?: boolean }>(), { toonToestand: false })

interface Stap {
  t: number
  gebeurtenis: string
  auto: 'G' | 'O' | 'R'
  voet: 'G' | 'R'
  toestand: string
  gevolg: string
}
const stappen: Stap[] = [
  { t: 0, gebeurtenis: 'Begin', auto: 'G', voet: 'R', toestand: 'groen', gevolg: 'autolicht groen' },
  { t: 3, gebeurtenis: 'Knop ingedrukt', auto: 'O', voet: 'R', toestand: 'oranje', gevolg: 'autolicht oranje' },
  { t: 5, gebeurtenis: '2 seconden voorbij', auto: 'R', voet: 'G', toestand: 'oversteken', gevolg: 'auto rood, voetganger groen' },
  { t: 7, gebeurtenis: 'Knop ingedrukt', auto: 'R', voet: 'G', toestand: 'oversteken', gevolg: 'niets' },
  { t: 10, gebeurtenis: '5 seconden voorbij', auto: 'G', voet: 'R', toestand: 'herstel', gevolg: 'auto groen, voetganger rood' },
  { t: 11, gebeurtenis: 'Knop ingedrukt', auto: 'G', voet: 'R', toestand: 'herstel', gevolg: 'niets' },
  { t: 14, gebeurtenis: '4 seconden voorbij', auto: 'G', voet: 'R', toestand: 'groen', gevolg: 'niets te zien' },
  { t: 15, gebeurtenis: 'Knop ingedrukt', auto: 'O', voet: 'R', toestand: 'oranje', gevolg: 'autolicht oranje' },
]
const { $clicks } = useSlideContext()
const k = computed(() => Math.min(stappen.length - 1, Math.max(0, $clicks.value ?? 0)))
const nu = computed(() => stappen[k.value])
const log = computed(() => stappen.slice(0, k.value + 1))
const NAAM: Record<string, string> = { R: 'rood', O: 'oranje', G: 'groen' }
// Een lamp is aan als hij de kleur van de toestand heeft; uit is een lege cirkel.
function aan(kleur: string, stand: string) { return kleur === stand }
</script>

<template>
  <div class="ov">
    <div class="ov-lichten">
      <div class="ov-paal">
        <span class="ov-naam">auto</span>
        <span v-for="c in ['R', 'O', 'G']" :key="c" class="ov-regel"><span class="ov-lamp" :class="{ 'is-aan': aan(c, nu.auto) }" />{{ NAAM[c] }}</span>
      </div>
      <div class="ov-paal">
        <span class="ov-naam">voetganger</span>
        <span v-for="c in ['R', 'G']" :key="c" class="ov-regel"><span class="ov-lamp" :class="{ 'is-aan': aan(c, nu.voet) }" />{{ NAAM[c] }}</span>
      </div>
      <div v-if="toonToestand" class="ov-toestand">toestand: <b>{{ nu.toestand }}</b></div>
    </div>
    <div class="ov-log">
      <div class="ov-kop"><span>tijd</span><span>gebeurtenis</span><span>wat het systeem doet</span></div>
      <div
        v-for="(s, i) in log"
        :key="i"
        class="ov-rij"
        :class="{ 'is-nu': i === k, 'is-niets': s.gevolg === 'niets' || s.gevolg === 'niets te zien' }"
      >
        <span>{{ s.t }} s</span>
        <span>{{ s.gebeurtenis }}</span>
        <span>{{ s.gevolg }}</span>
      </div>
    </div>
  </div>
</template>

<style>
.ov { display: grid; grid-template-columns: 250px 1fr; gap: 28px; margin-top: 6px; align-items: start; }
.ov-lichten { display: flex; flex-direction: column; gap: 14px; }
.ov-paal {
  display: flex; flex-direction: column; align-items: flex-start; gap: 8px;
  background: var(--c-forest); padding: 10px 14px 14px; border-radius: 14px;
}
.ov-naam { color: var(--c-cream); font-size: 16px; font-weight: 700; }
.ov-lamp { width: 30px; height: 30px; flex: none; border-radius: 50%; border: 3px solid var(--c-moss); background: transparent; transition: background-color 0.3s ease; }
.ov-lamp.is-aan { background: var(--c-sunflower); border-color: var(--c-sunflower); }
.ov-regel { display: flex; align-items: center; gap: 10px; color: var(--c-cream); font-size: 18px; width: 130px; }
.ov-toestand { width: 100%; font-size: 22px; }
.ov-kop, .ov-rij { display: grid; grid-template-columns: 70px 190px 1fr; gap: 10px; font-size: 20px; padding: 5px 8px; }
.ov-kop { font-size: 16px; font-weight: 700; color: var(--c-moss); border-bottom: 2px solid var(--c-ink); }
.ov-rij { border-bottom: 1px solid var(--c-sage); font-variant-numeric: tabular-nums; }
.ov-rij.is-nu { background: var(--c-sage); font-weight: 700; }
.ov-rij.is-niets span:last-child { color: var(--c-moss); font-style: italic; }
@container dia (max-width: 700px) {
  .ov { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .ov-lichten { flex-direction: row; flex-wrap: wrap; align-items: flex-start; }
  .ov-toestand { width: auto; align-self: center; }
  .ov-kop, .ov-rij { grid-template-columns: 56px minmax(0, 1fr) minmax(0, 1fr); font-size: 18px; gap: 8px; padding: 5px 4px; }
  .ov-kop { font-size: 16px; }
}
</style>
