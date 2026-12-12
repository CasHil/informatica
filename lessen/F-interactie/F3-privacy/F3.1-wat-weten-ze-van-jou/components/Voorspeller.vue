<script setup lang="ts">
/**
 * Kleine gegevens over één verzonnen klant (Mila) die samen een voorspelling geven
 * die geen van de gegevens alleen geeft. De voorspelling is: gaat Mila binnenkort
 * kamperen? Elk gegeven maakt dat een beetje waarschijnlijker. De kansen zijn verzonnen
 * en worden hier berekend: begin bij een gewone kans en vermenigvuldig de kansverhouding
 * (odds) met de factor van elk gegeven.
 *
 * Klik 0: alleen de gewone kans. Klik 1 tot en met 4: een gegeven erbij.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))

const begin = 0.05
interface Gegeven { tekst: string; factor: number }
const gegevens: Gegeven[] = [
  { tekst: 'Kocht een tent', factor: 4 },
  { tekst: 'Zocht het weer in de Ardennen', factor: 6 },
  { tekst: 'Bekeek fietsroutes', factor: 2 },
  { tekst: 'Kocht muggenspray', factor: 3 },
]

const kans = (odds: number) => odds / (1 + odds)
const procent = (k: number) => Math.round(k * 100)
const beginOdds = begin / (1 - begin)
const alleen = gegevens.map((g) => procent(kans(beginOdds * g.factor)))
const samen = computed(() => {
  let o = beginOdds
  for (let i = 0; i < stap.value; i++) o *= gegevens[i].factor
  return procent(kans(o))
})

const zin = computed(() => {
  if (stap.value === 0) return `Van alle klanten gaat ${procent(begin)}% binnenkort kamperen. Dat is de gewone kans, zonder iets over Mila te weten. Klik op Volgende: er komt steeds een gegeven over Mila bij.`
  const g = gegevens[stap.value - 1]
  const a = alleen[stap.value - 1]
  if (stap.value < 4) return `${g.tekst}. Alleen zegt dit weinig: de kans wordt ${a}%. Samen met wat je al weet is de kans nu ${samen.value}%.`
  return `${g.tekst}. Alleen is dat ${a}%, maar samen met de rest is de kans ${samen.value}%. Geen gegeven alleen zegt dit; samen wel. Een webwinkel kan nu reclame voor slaapzakken laten zien.`
})
</script>

<template>
  <div class="vs">
    <div class="vs-links">
      <div class="vs-titel">Mila (verzonnen)</div>
      <div class="vs-rij vs-kop"><span>Gegeven</span><span>Alleen</span></div>
      <div v-for="(g, i) in gegevens.slice(0, stap)" :key="g.tekst" class="vs-rij">
        <span>{{ g.tekst }}</span><span class="vs-alleen">{{ alleen[i] }}%</span>
      </div>
      <div v-if="stap === 0" class="vs-leeg">Nog geen gegevens over Mila</div>
    </div>
    <div class="vs-rechts">
      <div class="vs-titel">Kans op: binnenkort kamperen</div>
      <div class="vs-balk"><div class="vs-vul" :style="{ width: samen + '%' }" /></div>
      <div class="vs-getal">{{ samen }}%</div>
      <div v-if="stap >= 4" class="vs-uit">Voorspelling: Mila gaat waarschijnlijk kamperen. Reclame voor slaapzakken en een reisverzekering past nu.</div>
    </div>
    <p class="vs-zin">{{ zin }}</p>
  </div>
</template>

<style scoped>
.vs { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; font-size: 18px; }
.vs-titel { font-weight: 900; color: var(--c-forest); font-size: 20px; margin-bottom: 4px; }
.vs-links, .vs-rechts { background: #EDE5D0; border-radius: var(--r-sm); padding: 10px 14px; min-height: 190px; }
.vs-rij { display: flex; justify-content: space-between; border-top: 1px solid var(--c-sage); padding: 3px 0; animation: vs-in 0.3s ease both; }
.vs-kop { color: var(--c-moss); font-weight: 700; border-top: 0; animation: none; }
.vs-alleen { font-weight: 700; color: var(--c-moss); }
.vs-leeg { color: var(--c-moss); }
.vs-balk { height: 26px; background: var(--c-cream); border: 2px solid var(--c-forest); border-radius: 6px; overflow: hidden; }
.vs-vul { height: 100%; background: var(--c-forest); transition: width 0.6s ease; }
.vs-getal { font-size: 40px; font-weight: 900; color: var(--c-forest); }
.vs-uit { background: var(--c-sunflower); color: var(--c-ink); font-weight: 700; border-radius: 4px; padding: 4px 8px; animation: vs-in 0.3s ease both; }
.vs-zin { grid-column: 1 / 3; margin: 0; font-size: 18px; color: var(--c-forest); font-weight: 700; }
@keyframes vs-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .vs-rij, .vs-uit { animation: none; } .vs-vul { transition: none; } }
</style>
