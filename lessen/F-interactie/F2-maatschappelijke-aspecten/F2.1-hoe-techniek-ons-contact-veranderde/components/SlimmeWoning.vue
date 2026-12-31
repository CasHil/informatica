<script setup lang="ts">
/**
 * Een huis met apparaten die verbonden zijn met internet (internet of things).
 * Klik 0: een leeg huis. Klik 1 tot en met 5: een apparaat erbij, met wat het doorgeeft.
 * Klik 6: samen vormen de gegevens een beeld van het huishouden.
 * Klik 7: wie de gegevens kan zien. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 7` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(7, Math.max(0, $clicks.value ?? 0)))

interface Apparaat { naam: string; kamer: string; geeft: string }
const apparaten: Apparaat[] = [
  { naam: 'Slimme thermostaat', kamer: 'Gang', geeft: 'wanneer er iemand thuis is en hoe warm je het wilt' },
  { naam: 'Deurbel met camera', kamer: 'Voordeur', geeft: 'wie er aanbelt en beeld van de straat' },
  { naam: 'Slimme speaker', kamer: 'Woonkamer', geeft: 'wat je zegt en vraagt' },
  { naam: 'Robotstofzuiger', kamer: 'Hele huis', geeft: 'een plattegrond van je huis' },
  { naam: 'Slaapband', kamer: 'Slaapkamer', geeft: 'hoe laat je slaapt en je hartslag' },
]
const kamers = ['Voordeur', 'Gang', 'Woonkamer', 'Slaapkamer']
const aanwezig = computed(() => apparaten.slice(0, Math.min(5, stap.value)))
const inKamer = (k: string) => aanwezig.value.filter((a) => a.kamer === k)

const ontvangers = [
  { wie: 'Jij zelf', wat: 'in de app, om te kiezen' },
  { wie: 'Je gezin', wat: 'als zij ook de app hebben' },
  { wie: 'Het bedrijf achter het apparaat', wat: 'op zijn servers, voor service en om te leren' },
  { wie: 'Anderen', wat: 'bij een lek of als iemand binnendringt' },
]

const zin = computed(() => {
  if (stap.value === 0) return 'Een huis zonder verbonden apparaten. Klik op Volgende: er komt steeds een apparaat bij dat gegevens naar internet stuurt.'
  if (stap.value <= 5) { const a = apparaten[stap.value - 1]; return `${a.naam}: stuurt door ${a.geeft}. Het apparaat doet zijn werk, en het gegeven gaat ook het huis uit.` }
  if (stap.value === 6) return 'Samen zeggen de gegevens veel meer dan apart: wanneer je thuis bent, hoe je huis eruitziet, wat je zegt en hoe je slaapt. Dat is het persoonlijke leven binnen je eigen muren.'
  return 'Wie kan dit zien? Jij kiest wat je aanzet, maar wie het verder ziet, hangt af van de instellingen, het bedrijf en de beveiliging.'
})
</script>

<template>
  <div class="sw">
    <div class="sw-boven">
      <div class="sw-huis">
        <div v-for="k in kamers" :key="k" class="sw-kamer">
          <span class="sw-knaam">{{ k }}</span>
          <span v-for="a in inKamer(k)" :key="a.naam" class="sw-app">{{ a.naam }}</span>
        </div>
        <div v-if="stap >= 4" class="sw-app sw-rob">Robotstofzuiger (hele huis)</div>
      </div>
      <div class="sw-pijl" :class="{ 'is-aan': stap >= 1 }">naar het internet</div>
      <div class="sw-data">
        <div class="sw-titel">{{ stap >= 7 ? 'Wie kan het zien?' : 'Wat het huis doorgeeft' }}</div>
        <div v-for="a in (stap >= 7 ? [] : aanwezig)" :key="a.naam" class="sw-rij"><b>{{ a.naam }}</b> {{ a.geeft }}</div>
        <div v-if="stap >= 6" class="sw-beeld">Samen: wanneer je thuis bent, hoe je woont, wat je zegt, hoe je slaapt</div>
        <div v-if="stap >= 7" class="sw-ont">
          <div v-for="o in ontvangers" :key="o.wie"><b>{{ o.wie }}</b> {{ o.wat }}</div>
        </div>
      </div>
    </div>
    <p class="sw-zin">{{ zin }}</p>
  </div>
</template>

<style scoped>
.sw { font-size: 15px; }
.sw-boven { display: grid; grid-template-columns: 330px 70px 1fr; gap: 10px; align-items: start; }
.sw-huis { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; border: 3px solid var(--c-forest); border-radius: 8px; padding: 6px; min-height: 150px; }
.sw-kamer { background: var(--c-track); border-radius: 4px; padding: 2px 6px; min-height: 56px; display: flex; flex-direction: column; gap: 3px; }
.sw-knaam { font-weight: 900; color: var(--c-forest); }
.sw-app { background: var(--c-forest); color: var(--c-cream); border-radius: 4px; padding: 1px 6px; animation: sw-in 0.3s ease both; font-size: 14px; }
.sw-rob { grid-column: 1 / 3; text-align: center; background: var(--c-moss); }
.sw-pijl { align-self: center; text-align: center; font-size: 14px; color: var(--c-muted); }
.sw-pijl.is-aan { color: var(--c-forest); font-weight: 700; }
.sw-data { background: var(--c-track); border-radius: var(--r-sm); padding: 6px 12px; min-height: 150px; }
.sw-titel { font-weight: 900; color: var(--c-forest); font-size: 18px; margin-bottom: 3px; }
.sw b { font-weight: 900; color: var(--c-forest); }
.sw-rij { border-top: 1px solid var(--c-sage); padding: 2px 0; animation: sw-in 0.3s ease both; }
.sw-beeld { background: var(--c-sunflower); color: var(--c-ink); font-weight: 700; border-radius: 4px; padding: 3px 8px; margin-top: 5px; animation: sw-in 0.3s ease both; }
.sw-ont { margin-top: 4px; font-size: 14px; border-top: 2px solid var(--c-forest); padding-top: 3px; animation: sw-in 0.3s ease both; }
.sw-zin { margin-top: 4px; font-size: 17px; color: var(--c-forest); font-weight: 700; }
@keyframes sw-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .sw-app, .sw-rij, .sw-beeld, .sw-ont { animation: none; } }
@container dia (max-width: 700px) {
  .sw { font-size: 16px; }
  .sw-boven { grid-template-columns: 1fr; gap: 8px; }
  .sw-app, .sw-ont, .sw-pijl { font-size: 16px; }
  .sw-pijl::after { content: ' ↓'; }
  .sw-zin { font-size: 18px; }
}
</style>
