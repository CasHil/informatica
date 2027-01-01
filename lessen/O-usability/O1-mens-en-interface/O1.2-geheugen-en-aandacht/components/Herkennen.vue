<script setup lang="ts">
/**
 * Herinneren tegenover herkennen. Stappen (knop "Volgende"):
 * 0 uitleg, 1 negen woorden zichtbaar (acht seconden), 2 weg: schrijf op wat je weet,
 * 3 lijst van achttien woorden: kruis aan wat erbij stond, 4 antwoord.
 * Een interactief onderdeel dat de docent bedient; geen kliknummer.
 */
import { computed, onBeforeUnmount, ref } from 'vue'

const gezien = ['Home', 'Zoeken', 'Berichten', 'Profiel', 'Instellingen', 'Help', 'Winkel', 'Agenda', 'Kaart']
const extra = ['Meldingen', 'Foto\'s', 'Muziek', 'Opslaan', 'Delen', 'Weer', 'Contacten', 'Bestellingen', 'Favorieten']
// Vaste mengvolgorde, zodat elke keer hetzelfde bord verschijnt.
const lijst = [
  'Muziek', 'Zoeken', 'Contacten', 'Kaart', 'Delen', 'Profiel',
  'Weer', 'Home', 'Bestellingen', 'Agenda', 'Opslaan', 'Help',
  'Foto\'s', 'Berichten', 'Meldingen', 'Winkel', 'Favorieten', 'Instellingen',
]
const stap = ref(0)
const rest = ref(0)
let id: ReturnType<typeof setInterval> | undefined

const knopTekst = computed(() => ['Start', 'Verberg nu', 'Toon de lijst', 'Toon antwoord', 'Opnieuw'][stap.value])
const kop = computed(() => [
  'Straks zie je negen woorden uit een menu.',
  'Onthoud ze. ' + rest.value + ' s',
  'Schrijf op wat je nog weet.',
  'Welke stonden erbij? Schrijf ze op.',
  'De negen woorden van het menu zijn gemarkeerd.',
][stap.value])

function volgende() {
  clearInterval(id)
  if (stap.value === 0) {
    stap.value = 1
    rest.value = 8
    id = setInterval(() => {
      rest.value--
      if (rest.value <= 0) { clearInterval(id); stap.value = 2 }
    }, 1000)
  } else if (stap.value === 4) {
    stap.value = 0
  } else {
    stap.value++
  }
}
onBeforeUnmount(() => clearInterval(id))
</script>

<template>
  <div class="herk">
    <div class="herk-rij">
      <button class="les-knop" @click.stop="volgende()">{{ knopTekst }}</button>
      <p class="herk-kop">{{ kop }}</p>
    </div>
    <div class="herk-bord">
      <ul v-if="stap === 1" class="herk-rooster herk-drie">
        <li v-for="w in gezien" :key="w">{{ w }}</li>
      </ul>
      <ul v-else-if="stap >= 3" class="herk-rooster">
        <li v-for="w in lijst" :key="w" :class="{ 'is-erbij': stap === 4 && gezien.includes(w) }">{{ w }}</li>
      </ul>
    </div>
  </div>
</template>

<style>
.herk { display: flex; flex-direction: column; gap: 12px; }
.herk-rij { display: flex; gap: 16px; align-items: center; }
.slidev-layout p.herk-kop { font-size: var(--t-body); font-weight: 700; margin: 0; }
.herk-bord { height: 280px; background: var(--c-track); border-radius: var(--r-sm); padding: 16px 24px; }
.slidev-layout ul.herk-rooster { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(6, 1fr); gap: 14px 16px; font-size: 24px; }
.slidev-layout ul.herk-rooster li { margin: 0; padding: 6px 4px; font-weight: 600; border-radius: 6px; }
.slidev-layout ul.herk-drie { grid-template-columns: repeat(3, 1fr); font-size: 34px; gap: 24px; }
.slidev-layout ul.herk-rooster li::marker { content: ''; }
.herk-rooster li.is-erbij { background: var(--c-sunflower); }
</style>
