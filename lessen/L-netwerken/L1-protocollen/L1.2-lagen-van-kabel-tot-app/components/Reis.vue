<script setup lang="ts">
/**
 * De reis van een pakketje met vier koppen (verbinding, internet, transport en het bericht zelf)
 * van de laptop van Sam via twee routers naar de server. Klik 0: bij de laptop. Klik 1 en 2: na een
 * router; de kop verbinding is telkens nieuw, de rest blijft gelijk. Klik 3: bij de server, nog heel.
 * Klik 4 tot en met 7: de server pakt de koppen uit, buitenste eerst. Het beeld hangt alleen af van het
 * kliknummer. Zet `clicks: 7` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 0 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(7, Math.max(0, ($clicks.value ?? 0) - props.at)))

const knopen = ['Laptop van Sam', 'Router thuis', 'Router aanbieder', 'Server']
const plek = computed(() => Math.min(stap.value, 3))
const sprongen = ['laptop-Sam naar router-thuis', 'router-thuis naar router-aanbieder', 'router-aanbieder naar server', 'router-aanbieder naar server']

const rijen = [
  { naam: 'Verbinding', tekst: () => `Van en naar: ${sprongen[plek.value]}` },
  { naam: 'Internet', tekst: () => 'Van 192.0.2.10, aan 198.51.100.7' },
  { naam: 'Transport', tekst: () => 'Poort 50312 naar poort 80, stuk 1 van 3' },
  { naam: 'Toepassing', tekst: () => 'GET /over.html' },
]
// Een rij is weg als de server haar heeft gelezen en uitgepakt: verbinding na klik 5, internet na 6, transport na 7.
const weg = (i: number) => i < 3 && stap.value >= 5 + i
// Een rij licht op als de plek haar nu leest: routers lezen verbinding en internet, de server leest van buiten naar binnen.
const leest = (i: number) => (stap.value >= 1 && stap.value <= 2 ? i <= 1 : stap.value >= 4 && i === stap.value - 4)
const nieuw = (i: number) => i === 0 && stap.value >= 1 && stap.value <= 2

const tekst = [
  'Sam stuurt het pakketje weg. Het heeft vier lagen.',
  'Router thuis leest alleen verbinding en internet. De kop verbinding is nieuw.',
  'Weer een router: weer een nieuwe kop verbinding. De rest is gelijk.',
  'Bij de server is het pakketje nog heel.',
  'De server begint buiten: verbinding leest zijn kop.',
  'Verbinding haalt zijn kop weg. Internet leest de zijne.',
  'Internet haalt zijn kop weg. Transport leest: poort 80 is het webprogramma.',
  'Alleen het bericht blijft over, voor het webprogramma.',
]
</script>

<template>
  <div class="rs">
    <div class="rs-pad">
      <template v-for="(k, i) in knopen" :key="i">
        <div v-if="i > 0" class="rs-lijn" />
        <div class="rs-knoop" :class="{ 'is-hier': plek === i }">{{ k }}</div>
      </template>
    </div>
    <div class="rs-stapel">
      <div
        v-for="(r, i) in rijen"
        :key="i"
        class="rs-rij"
        :class="{ 'is-weg': weg(i), 'is-leest': leest(i), 'is-nieuw': nieuw(i) }"
      >
        <span class="rs-naam">{{ r.naam }}</span>
        <span class="rs-tekst">{{ r.tekst() }}</span>
        <span v-if="nieuw(i)" class="rs-vlag">nieuw</span>
      </div>
    </div>
    <p class="rs-onder">{{ tekst[stap] }}</p>
  </div>
</template>

<style>
.rs { margin-top: 8px; }
.rs-pad { display: flex; align-items: center; }
.rs-knoop {
  font-size: 20px;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-sage);
  color: var(--c-forest);
  transition: background-color 0.3s ease, color 0.3s ease;
}
.rs-knoop.is-hier { background: var(--c-forest); color: var(--c-cream); box-shadow: none; }
.rs-lijn { flex: 1; height: 3px; background: var(--c-sage); min-width: 20px; }
.rs-stapel { margin-top: 18px; display: flex; flex-direction: column; gap: 8px; }
.rs-rij {
  display: grid;
  grid-template-columns: 150px 1fr 90px;
  align-items: center;
  height: 50px;
  padding: 0 14px;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  transition: opacity 0.3s ease, background-color 0.3s ease;
}
.rs-rij.is-leest { background: var(--c-sunflower); }
.rs-rij.is-weg { opacity: 0; }
.rs-naam { font-size: 22px; font-weight: 900; color: var(--c-forest); }
.rs-tekst { font-family: var(--f-mono); font-size: 20px; }
.rs-vlag { font-size: 18px; font-weight: 900; color: var(--c-cream); background: var(--c-forest); border-radius: var(--r-sm); padding: 2px 10px; text-align: center; }
.slidev-layout .rs-onder { margin-top: 14px; font-size: 24px; font-weight: 700; min-height: 36px; }
</style>
