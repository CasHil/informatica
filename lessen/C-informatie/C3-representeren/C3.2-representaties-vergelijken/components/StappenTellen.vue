<script setup lang="ts">
/**
 * Hoeveel kaarten bekijkt de computer om één leerling te vinden? Twee balken: een lus langs alle kaarten
 * van een lijst van dictionaries (het ergste geval: de laatste kaart), en een opzoeking in een
 * dictionary. Elke klik gaat naar een grotere groep. De balk van de lus is steeds even lang gemaakt;
 * de andere balk is zijn deel daarvan. Het beeld hangt alleen af van het kliknummer. Zet `clicks: 3`.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const groepen = [
  { n: 4, naam: 'een groepje' },
  { n: 1000, naam: 'een school' },
  { n: 100_000, naam: 'een stad' },
  { n: 1_000_000, naam: 'een land' },
]
const { $clicks } = useSlideContext()
const g = computed(() => groepen[Math.min(groepen.length - 1, Math.max(0, $clicks.value ?? 0))])
const getal = new Intl.NumberFormat('nl-NL')
const dictBreedte = computed(() => `max(8px, ${(100 / g.value.n).toFixed(4)}%)`)
</script>

<template>
  <div class="st">
    <p class="st-groep">Je zoekt de laatste leerling uit <b>{{ g.naam }}</b>: {{ getal.format(g.n) }} leerlingen.</p>
    <div class="st-rij">
      <div class="st-naam">Lijst van dictionaries<br><span>een lus langs de kaarten</span></div>
      <div class="st-balkvak"><div class="st-balk st-lus" /></div>
      <div class="st-getal">{{ getal.format(g.n) }}</div>
    </div>
    <div class="st-rij">
      <div class="st-naam">Dictionary<br><span>de sleutel opzoeken</span></div>
      <div class="st-balkvak"><div class="st-balk st-dict" :style="{ width: dictBreedte }" /></div>
      <div class="st-getal">1</div>
    </div>
    <p class="les-bijschrift">Zoveel kaarten bekijkt de computer. De bovenste balk is steeds even lang getekend.</p>
  </div>
</template>

<style>
.slidev-layout p.st-groep { font-size: 24px; margin: 4px 0 26px; }
.st-rij { display: grid; grid-template-columns: 250px 1fr 190px; gap: 20px; align-items: center; margin-bottom: 26px; }
.st-naam { font-size: 22px; font-weight: 700; color: var(--c-forest); line-height: 1.2; }
.st-naam span { font-weight: 300; font-size: 18px; color: var(--c-moss); }
.st-balkvak { height: 44px; background: var(--c-track); border-radius: var(--r-sm); }
.st-balk { height: 100%; border-radius: var(--r-sm); transition: width 0.5s cubic-bezier(0.33, 1, 0.68, 1); }
.st-lus { width: 100%; background: var(--c-forest); }
.st-dict { background: var(--c-sunflower); }
.st-getal { font-size: 36px; font-weight: 900; color: var(--c-forest); font-variant-numeric: tabular-nums; text-align: right; }
@media (prefers-reduced-motion: reduce) { .st-balk { transition: none; } }
@container dia (max-width: 700px) { .st-rij { grid-template-columns: 1fr auto; gap: 6px 16px; } .st-naam { grid-column: 1; } .st-getal { grid-column: 2; grid-row: 1; font-size: 30px; } .st-balkvak { grid-column: 1 / -1; } .st-naam span { font-size: 16px; } }
</style>
