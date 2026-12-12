<script setup lang="ts">
/**
 * Een bewust slecht formulier (aanmelden voor een excursie), dat de docent met een leerling invult.
 * Wat er misgaat: de datum heeft een verborgen notatie (dd/mm/jjjj), na Verzenden gebeurt drie
 * seconden niets, de foutmelding zegt niets ("Fout 17") en maakt alle velden leeg, en Wissen
 * wist alles zonder vraag. Het onderdeel hangt niet aan het kliknummer.
 */
import { computed, onBeforeUnmount, ref } from 'vue'

const naam = ref('')
const datum = ref('')
const klas = ref('')
const melding = ref('')
const goed = ref(false)
const wacht = ref(false)
const tip = ref(false)
let id: ReturnType<typeof setTimeout> | undefined

const geldig = computed(() => naam.value.trim() !== '' && /^\d{2}\/\d{2}\/\d{4}$/.test(datum.value))

function verzend() {
  if (wacht.value) return
  melding.value = ''
  wacht.value = true
  id = setTimeout(() => {
    wacht.value = false
    if (geldig.value) {
      goed.value = true
      melding.value = 'Aangemeld.'
    } else {
      goed.value = false
      melding.value = 'Fout 17'
      naam.value = ''
      datum.value = ''
      klas.value = ''
    }
  }, 3000)
}
function wis() {
  naam.value = ''
  datum.value = ''
  klas.value = ''
  melding.value = ''
}
function opnieuw() {
  if (id) clearTimeout(id)
  wacht.value = false
  goed.value = false
  tip.value = false
  wis()
}
onBeforeUnmount(() => { if (id) clearTimeout(id) })
</script>

<template>
  <div class="vf">
    <form class="vf-scherm" @submit.prevent="verzend">
      <p class="vf-titel">Excursie: aanmelden</p>
      <label>Naam<input v-model="naam" type="text" /></label>
      <label>Geboortedatum<input v-model="datum" type="text" /></label>
      <label>Klas<input v-model="klas" type="text" /></label>
      <div class="vf-knoppen">
        <button type="submit" class="vf-knop">Verzenden</button>
        <button type="button" class="vf-knop" @click="wis">Wissen</button>
      </div>
      <p class="vf-melding" :class="{ 'is-goed': goed }">{{ melding }}&nbsp;</p>
    </form>
    <div class="vf-docent">
      <button class="les-knop is-stil" @click.stop="opnieuw">Opnieuw beginnen</button>
      <button class="les-knop is-stil" @click.stop="tip = !tip">Toon de verborgen regel</button>
      <p v-if="tip" class="les-bijschrift">Naam ingevuld en datum als dd/mm/jjjj, bijvoorbeeld 03/05/2010.</p>
    </div>
  </div>
</template>

<style>
.vf { display: flex; flex-direction: column; gap: 12px; }
.vf-scherm {
  width: 560px;
  padding: 18px 26px 10px;
  border: 3px solid var(--c-sage);
  border-radius: var(--r-sm);
  background: #fff;
  color: var(--c-ink);
}
.slidev-layout .vf-titel { font-size: 24px; font-weight: 700; margin: 0 0 8px; }
.vf-scherm label {
  display: grid;
  grid-template-columns: 190px 1fr;
  align-items: center;
  gap: 12px;
  font-size: 22px;
  margin-bottom: 8px;
}
.vf-scherm input {
  font: inherit;
  font-size: 22px;
  padding: 3px 8px;
  border: 2px solid var(--c-sage);
  border-radius: 4px;
  color: var(--c-ink);
  background: #fff;
}
.vf-knoppen { display: flex; gap: 10px; margin-top: 10px; }
.vf-knop {
  font: inherit;
  font-size: 22px;
  font-weight: 700;
  padding: 6px 22px;
  color: var(--c-cream);
  background: var(--c-forest);
  border: 0;
  border-radius: var(--r-sm);
  cursor: pointer;
}
.slidev-layout .vf-melding { font-size: 24px; font-weight: 900; color: var(--c-ink); margin: 8px 0 0; min-height: 34px; }
.slidev-layout .vf-melding.is-goed { color: var(--c-moss); }
.vf-docent { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.vf-docent .les-knop { font-size: 18px; padding: 4px 10px; }
.vf-docent .les-bijschrift { margin: 0; }
@container dia (max-width: 700px) {
  .vf-scherm { width: auto; padding: 14px 14px 8px; }
  .vf-scherm label { grid-template-columns: 1fr; gap: 4px; }
  .vf-scherm input { min-height: 38px; box-sizing: border-box; }
  .vf-knop { min-height: 38px; }
  .vf-docent .les-knop { min-height: 36px; font-size: 18px; }
}
</style>
