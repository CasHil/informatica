<script setup lang="ts">
/**
 * Drie besluitlijnen van aanvraag tot besluit. De klas voorspelt per lijn of het besluit
 * uitsluitend geautomatiseerd is; elke klik toont het oordeel bij de volgende lijn.
 * Klik 4 toont de regel eronder. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const c = computed(() => $clicks.value ?? 0)

const lijnen = [
  { mens: 'Geen mens', uit: 'Ja', waarom: 'Het systeem beslist alleen' },
  { mens: 'Een medewerker klikt "akkoord" (3 seconden, geen dossier)', uit: 'Ja', waarom: 'Een stempel is geen beslissing' },
  { mens: 'Een medewerker leest het dossier en mag afwijken', uit: 'Nee', waarom: 'Een mens beslist echt mee' },
]
</script>

<template>
  <div class="bl">
    <div class="bl-kop"><span /><span>Systeem</span><span>Mens</span><span>Besluit</span><span>Uitsluitend geautomatiseerd?</span></div>
    <div v-for="(l, i) in lijnen" :key="i" class="bl-rij" :class="{ 'is-open': c > i, 'is-nu': c === i }">
      <span class="bl-nr">{{ i + 1 }}</span>
      <span class="bl-doos">score</span>
      <span class="bl-doos bl-mens" :class="{ 'is-leeg': i === 0 }">{{ l.mens }}</span>
      <span class="bl-doos">besluit</span>
      <span class="bl-oordeel">
        <template v-if="c > i"><b>{{ l.uit }}</b><i>{{ l.waarom }}</i></template>
        <template v-else>?</template>
      </span>
    </div>
    <div class="bl-regel" :class="{ 'is-open': c >= 4 }">
      <template v-if="c >= 4">AVG artikel 22: bij grote gevolgen heb je het recht dat niet alleen een systeem beslist.</template>
    </div>
  </div>
</template>

<style>
.bl { display: flex; flex-direction: column; gap: 8px; margin-top: 6px; }
.bl-kop, .bl-rij { display: grid; grid-template-columns: 30px 110px 290px 110px 1fr; gap: 10px; align-items: center; }
.bl-kop { font-size: 15px; font-weight: 700; color: var(--c-moss); text-align: center; }
.bl-rij { background: var(--c-track); border-radius: var(--r-sm); padding: 8px 12px; }
.bl-rij.is-nu { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.bl-nr { font-weight: 900; font-size: 26px; color: var(--c-forest); }
.bl-doos { border: 2px solid var(--c-forest); border-radius: 6px; padding: 6px 8px; font-size: 18px; text-align: center; line-height: 1.15; }
.bl-mens.is-leeg { border-style: dashed; border-color: var(--c-muted); color: var(--c-muted); }
.bl-oordeel { font-size: 20px; text-align: center; color: var(--c-moss); border: 2px dashed var(--c-muted); border-radius: 4px; padding: 3px 6px; min-height: 52px; display: flex; flex-direction: column; justify-content: center; }
.bl-rij.is-open .bl-oordeel { background: var(--c-forest); color: var(--c-cream); border: 2px solid var(--c-forest); animation: bl-in 0.3s ease both; }
.bl-oordeel b { font-weight: 900; font-size: 24px; line-height: 1.1; }
.bl-oordeel i { font-style: normal; font-size: 15px; line-height: 1.1; color: var(--c-cream); }
.bl-regel { min-height: 46px; font-size: 21px; font-weight: 700; color: var(--c-forest); }
.bl-regel.is-open { animation: bl-in 0.3s ease both; }
@keyframes bl-in { from { opacity: 0; transform: scale(0.97); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .bl-rij.is-open .bl-oordeel, .bl-regel.is-open { animation: none; } }
@container dia (max-width: 700px) {
.bl-kop, .bl-rij { grid-template-columns: 30px 1fr 2fr 1fr; gap: 8px; }
.bl-kop { font-size: 16px; }
.bl-kop span:last-child { grid-column: 2 / -1; text-align: left; }
.bl-rij .bl-oordeel { grid-column: 2 / -1; }
.bl-doos { font-size: 16px; padding: 4px; }
.bl-oordeel i { font-size: 16px; }
}
</style>
