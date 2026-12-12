<script setup lang="ts">
/**
 * Zes problemen op een stapel, drie paradigma's als kolommen. Eerst kiest de klas
 * (klik 0: alle kaarten liggen op de stapel). Elke klik legt de volgende kaart in
 * zijn kolom en toont daaronder waarom. Kaarten waar twee paradigma's kunnen,
 * zeggen dat erbij. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 6` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Kaart { tekst: string; kolom: 0 | 1 | 2; waarom: string; ook?: string }

const kaarten: Kaart[] = [
  { tekst: 'Meetwaarden filteren, omrekenen en middelen', kolom: 1, waarom: 'Gegevens gaan door een reeks bewerkingen. Er is niets om te onthouden.' },
  { tekst: 'Spel met monsters die elk levens hebben', kolom: 2, waarom: 'Elk monster houdt zijn eigen toestand bij, en er komen soorten bij.' },
  { tekst: 'Script dat drie bestanden stap voor stap kopieert', kolom: 0, waarom: 'Een vaste volgorde van stappen, een korte klus.' },
  { tekst: 'Webwinkel met klanten en bestellingen', kolom: 2, waarom: 'Een bestelling heeft een status die verandert. Het zijn dingen met een toestand.', ook: 'imperatief kan ook' },
  { tekst: 'Controleren of afspraken elkaar overlappen', kolom: 1, waarom: 'Een berekening op gegevens, zonder toestand om bij te houden.', ook: 'imperatief kan ook' },
  { tekst: 'Raadspel met een lus tot het lukt', kolom: 0, waarom: 'Stappen en een teller. Klein genoeg voor een lus.' },
]
const kolommen = ['Imperatief', 'Functioneel', 'Objectgeoriënteerd']

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(kaarten.length, Math.max(0, $clicks.value ?? 0)))
const stapel = computed(() => kaarten.slice(k.value))
const laatste = computed(() => (k.value > 0 ? kaarten[k.value - 1] : null))
const inKolom = (n: number) => kaarten.slice(0, k.value).filter(c => c.kolom === n)
</script>

<template>
  <div class="sr">
    <div class="sr-stapel">
      <span v-for="c in stapel" :key="c.tekst" class="sr-chip">{{ c.tekst }}</span>
    </div>
    <div class="sr-kolommen">
      <div v-for="(naam, n) in kolommen" :key="naam" class="sr-kol">
        <h3>{{ naam }}</h3>
        <div v-for="c in inKolom(n)" :key="c.tekst" class="sr-kaart" :class="{ 'is-nu': c === laatste }">
          {{ c.tekst }}<small v-if="c.ook"> ({{ c.ook }})</small>
        </div>
      </div>
    </div>
    <p class="sr-waarom" :class="{ 'is-aan': !!laatste }">
      <b>Waarom?</b> {{ laatste ? laatste.waarom : '' }}
    </p>
  </div>
</template>

<style>
.sr { display: flex; flex-direction: column; gap: 10px; }
.sr-stapel { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; min-height: 110px; align-content: start; }
.sr-chip {
  font-size: 17px; line-height: 1.2; padding: 7px 9px; border-radius: var(--r-sm);
  background: var(--c-sage); color: var(--c-ink);
}
.sr-kolommen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.sr-kol { border-radius: var(--r-sm); padding: 6px 10px 10px; min-height: 190px; box-shadow: inset 0 0 0 2px var(--c-sage); }
.sr-kol h3 { font-size: 24px; margin: 0 0 6px; color: var(--c-forest); }
.sr-kaart {
  font-size: 17px; line-height: 1.2; padding: 7px 9px; margin-bottom: 6px;
  border-radius: var(--r-sm); background: var(--c-sage); color: var(--c-ink);
  animation: sr-in 0.35s ease both;
}
.sr-kaart small { font-size: 15px; color: var(--c-forest); }
.sr-kaart.is-nu { background: var(--c-sunflower); }
.slidev-layout p.sr-waarom {
  font-size: 21px; line-height: 1.25; margin: 0; padding: 7px 12px; min-height: 36px;
  border-radius: var(--r-sm); opacity: 0; transition: opacity 0.3s ease;
  background: var(--c-forest); color: var(--c-cream);
}
.slidev-layout p.sr-waarom.is-aan { opacity: 1; }
@container dia (max-width: 700px) {
  .sr-stapel { grid-template-columns: repeat(2, 1fr); min-height: 0; }
  .sr-kolommen { grid-template-columns: minmax(0, 1fr); gap: 10px; }
  .sr-kol { min-height: 0; }
  .sr-kaart small { font-size: 16px; }
  .slidev-layout p.sr-waarom { font-size: 18px; }
}
@keyframes sr-in { from { opacity: 0; transform: translateY(-14px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .sr-kaart { animation: none; } .sr-waarom { transition: none; } }
</style>
