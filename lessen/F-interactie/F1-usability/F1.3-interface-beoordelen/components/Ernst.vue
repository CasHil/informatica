<script setup lang="ts">
/**
 * De ernst van een probleem bepalen met drie vragen: hoe vaak, hoe erg, te omzeilen? Het eindcijfer
 * (1 tot 4) licht op een schaal op. Het beeld hangt alleen af van het kliknummer.
 *
 *   modus="voordoen"  per probleem vijf toestanden: probleem, hoe vaak, hoe erg, omzeilen, cijfer
 *                     (vier klikken, plus een klik naar het volgende probleem). `ids="[0,1]"`: clicks 9.
 *   modus="oefen"     per probleem twee toestanden: de klas kiest, dan het antwoord. `ids="[2,4,3]"`: clicks 5.
 *
 * Zet `clicks:` op de slide gelijk aan (aantal problemen x toestanden) min 1.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{ modus: 'voordoen' | 'oefen'; ids: number[] }>()

const gevallen = [
  { tekst: 'Een app verwijdert je account bij één tik. Er is geen vraag vooraf en je krijgt niets terug.', vaak: 'Zelden: alleen bij een verkeerde tik', erg: 'Al je gegevens zijn weg', omzeil: 'Nee, niets te herstellen', ernst: 4 },
  { tekst: 'Op elk scherm staat de datum in een iets ander lettertype.', vaak: 'Altijd, bij iedereen', erg: 'Niemand raakt in de war', omzeil: 'Niet nodig', ernst: 1 },
  { tekst: 'De knop Terug heet op het ene scherm Terug en op het andere Vorige. Hij staat op dezelfde plek.', vaak: 'Elke keer', erg: 'Je vindt hem toch', omzeil: 'Niet nodig', ernst: 1 },
  { tekst: 'Het schoolrooster laadt acht seconden. Elke leerling ziet dat elke dag. Daarna werkt alles.', vaak: 'Elke dag, bij iedereen', erg: 'Vervelend en traag', omzeil: 'Je wacht, dan lukt het', ernst: 2 },
  { tekst: 'Een afspraak-app laat je een dag kiezen waarop de praktijk dicht is. Je merkt het pas bij de balie.', vaak: 'Af en toe', erg: 'Je afspraak is mislukt', omzeil: 'Je moet opnieuw plannen', ernst: 3 },
]
const woorden = ['Cosmetisch', 'Klein', 'Groot', 'Ramp']

const stappen = computed(() => (props.modus === 'voordoen' ? 5 : 2))
const { $clicks } = useSlideContext()
const klik = computed(() => Math.max(0, $clicks.value ?? 0))
const nr = computed(() => Math.min(props.ids.length - 1, Math.floor(klik.value / stappen.value)))
const stap = computed(() => (Math.floor(klik.value / stappen.value) >= props.ids.length ? stappen.value - 1 : klik.value % stappen.value))
const g = computed(() => gevallen[props.ids[nr.value]])
const uit = computed(() => (props.modus === 'voordoen' ? stap.value >= 4 : stap.value >= 1))
const rij = (i: number) => (props.modus === 'voordoen' ? stap.value >= i : stap.value >= 1)
</script>

<template>
  <div :key="nr" class="er">
    <p class="er-tekst">{{ g.tekst }}</p>
    <div class="er-vragen">
      <div class="er-rij" :class="{ 'is-zichtbaar': rij(1) }"><b>Hoe vaak?</b><span>{{ g.vaak }}</span></div>
      <div class="er-rij" :class="{ 'is-zichtbaar': rij(2) }"><b>Hoe erg?</b><span>{{ g.erg }}</span></div>
      <div class="er-rij" :class="{ 'is-zichtbaar': rij(3) }"><b>Te omzeilen?</b><span>{{ g.omzeil }}</span></div>
    </div>
    <div class="er-schaal">
      <div v-for="(w, i) in woorden" :key="i" class="er-vak" :class="{ 'is-kies': uit && g.ernst === i + 1 }"><b>{{ i + 1 }}</b><span>{{ w }}</span></div>
    </div>
  </div>
</template>

<style>
.er { display: flex; flex-direction: column; gap: 18px; }
.slidev-layout p.er-tekst { font-size: 28px; font-weight: 700; line-height: 1.25; margin: 0; max-width: 780px; min-height: 100px; }
.er-vragen { display: flex; flex-direction: column; gap: 8px; min-height: 130px; }
.er-rij { display: grid; grid-template-columns: 200px 1fr; font-size: 24px; opacity: 0; transform: translateY(-6px); transition: opacity 0.3s, transform 0.3s; }
.er-rij.is-zichtbaar { opacity: 1; transform: none; }
.er-rij b { color: var(--c-forest); }
.er-schaal { display: flex; gap: 12px; }
.er-vak { width: 190px; padding: 10px 14px; border: 3px solid var(--c-sage); border-radius: var(--r-sm); display: flex; gap: 12px; align-items: baseline; font-size: 22px; color: var(--c-moss); transition: background 0.3s; }
.er-vak b { font-size: 34px; font-weight: 900; }
.er-vak.is-kies { background: var(--c-sunflower); border-color: var(--c-sunflower); color: var(--c-ink); font-weight: 700; }
@media (prefers-reduced-motion: reduce) { .er-rij, .er-vak { transition: none; } }
@container dia (max-width: 700px) {
  .slidev-layout p.er-tekst { font-size: 24px; min-height: 120px; }
  .er-rij { grid-template-columns: 150px 1fr; font-size: 22px; }
  .er-schaal { flex-wrap: wrap; }
  .er-vak { width: calc(50% - 6px); box-sizing: border-box; }
}
</style>
